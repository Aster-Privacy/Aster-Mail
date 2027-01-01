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
export const ru = {
  common: {
    get_help: "Получить помощь",
    error_page_body: "Попробуйте ещё раз. Если ошибка повторяется, проверьте страницу состояния сервиса.",
    error_page_missing: "Страница не найдена",
    safety_number_compare: "Сравнить коды безопасности",
    safety_number_section_title: "Шифрование",
    safety_number: "Код безопасности",
    safety_number_not_verified: "Не подтверждён",
    safety_number_verified: "Подтверждён",
    safety_number_status_changed: "Изменён",
    safety_number_changed: "Код безопасности изменился",
    safety_number_description:
      "Чтобы убедиться, что ваши зашифрованные письма может прочитать только {{name}}, сравните эти цифры с цифрами на устройстве {{name}} при личной встрече или во время звонка.",
    safety_number_changed_description:
      "Ключи шифрования {{name}} изменились. Ваши письма по-прежнему зашифрованы. Чтобы убедиться, что ключей {{name}} нет ни у кого другого, сравните коды безопасности ещё раз.",
    safety_number_unavailable:
      "Код безопасности сейчас недоступен. Повторите попытку позже.",
    safety_number_copy: "Копировать код",
    safety_number_mark_verified: "Отметить как подтверждённый",
    safety_number_clear: "Снять подтверждение",
    safety_number_record_unreadable:
      "Сохранённую проверку этого контакта не удаётся прочитать на этом устройстве. Удалите её и снова сравните код безопасности.",
    safety_number_save_failed: "Подтверждение не сохранено. Повторите попытку.",
    safety_number_check_again: "Проверьте снова",
    safety_number_unchecked_description:
      "Aster не может подтвердить ключ шифрования контакта {{name}} по вашей прошлой проверке. Чтобы {{name}} оставался проверенным, сравните номера безопасности ещё раз.",
    safety_number_unchecked_send_title: "Сначала сравнить номера безопасности?",
    safety_number_unchecked_send_description:
      "Aster не может подтвердить ключ шифрования контакта {{name}} по вашей прошлой проверке. Если отправить это сообщение без сравнения, {{name}} останется непроверенным и Aster спросит снова в следующий раз.",
    safety_number_send_once: "Отправить это сообщение",
    safety_number_unbound_remove:
      "Aster не может сопоставить текущий ключ шифрования {{name}} с аккаунтом, поэтому подтвердить его нельзя. Чтобы больше не получать запрос на сравнение, удалите подтверждение.",
    safety_number_unbound:
      "Вы пока не можете подтвердить этот код безопасности: ключи шифрования этого контакта не совпадают с его аккаунтом. Отправьте ему сообщение и повторите попытку.",
    couldnt_load: "Не удалось загрузить.",
    try_again_action: "Повторить",
    merge_primary_label: "Основной",
    merge_make_primary: "Сделать основным",
    merge_primary_description:
      "Основной контакт сохраняет свои данные и получает все адреса эл. почты. Остальные контакты попадут в корзину.",
    add_group: "Добавить группу",
    add_new_group: "Новая группа",
    add_to_group: "Добавить в группу",
    added_to_group: "Добавлено в группу",
    bulk_create_hint:
      "Добавляйте по одному контакту в строке. Чтобы сохранить адрес электронной почты вместе с именем, напишите адрес в угловых скобках.",
    bulk_create_placeholder: "Ada Lovelace <ada@example.com>",
    bulk_create_ready: "Готово к созданию: {{count}}",
    change_history: "История изменений",
    change_photo: "Изменить фото",
    clear_selection: "Снять выделение",
    compose_to_selection: "Написать выбранным",
    contact_change_undone: "Изменение отменено",
    contact_restored: "Контакт восстановлен",
    contacts_created: "Создано контактов: {{count}}",
    contacts_created_one: "Создан {{count}} контакт",
    contacts_exported: "Контакты экспортированы",
    contacts_merged: "Контакты объединены",
    contacts_moved_to_trash: "Контакты перемещены в корзину",
    contacts_updated_stat: "Обновлено",
    create_contact: "Создать контакт",
    create_multiple_contacts: "Создать несколько контактов",
    delete_contacts: "Удалить контакты",
    delete_group: "Удалить группу",
    discard: "Отменить",
    duplicates_found: "Найдены дубликаты",
    email_group: "Написать группе",
    failed_to_add_to_group: "Не удалось добавить контакт в группу.",
    failed_to_delete_group: "Не удалось удалить группу.",
    failed_to_load_groups: "Не удалось загрузить ваши группы.",
    failed_to_move_to_trash: "Не удалось переместить контакт в корзину.",
    frequent_contacts: "Частые",
    frequent_contacts_hint:
      "Контакты, которым вы пишете чаще всего, появляются здесь.",
    group_contact_count: "Контактов: {{count}}",
    group_contact_count_one: "{{count}} контакт",
    group_member_count: "Участников: {{count}}",
    group_member_count_one: "{{count}} участник",
    group_created: "Группа создана",
    group_deleted: "Группа удалена",
    open_group_label: "Открыть группу {{name}}, {{count}}",
    add_members: "Добавить участников",
    add_members_count: "Добавить ({{count}})",
    add_members_title: "Добавить участников в {{name}}",
    add_members_none_left: "Все контакты уже в этой группе.",
    edit_group: "Изменить группу",
    group_empty_add_hint:
      "Чтобы добавить контакты в эту группу, выберите «Добавить участников».",
    group_members_label: "Участники группы {{name}}",
    group_empty_title: "В этой группе нет контактов",
    group_name: "Название группы",
    groups: "Группы",
    import_add_to_group: "Добавить импортированные контакты в группу",
    import_no_group: "Без группы",
    import_search_placeholder: "Поиск контактов для импорта",
    import_selected_count: "Выбрано {{selected}} из {{total}}",
    manage_contacts: "Управление контактами",
    merge: "Объединить",
    merge_and_fix: "Объединить и исправить",
    no_contact_changes: "Изменений пока нет",
    no_contacts_in_trash: "Корзина пуста",
    no_duplicates_found: "Дубликатов для исправления нет",
    no_email: "Нет адреса электронной почты",
    no_frequent_contacts: "Частых контактов пока нет",
    no_groups_yet: "Групп пока нет",
    no_other_contacts: "Других контактов нет",
    no_published_key: "Опубликованного ключа нет",
    security_center: "Центр безопасности",
    other_contacts: "Другие",
    other_contacts_hint:
      "Адреса, сохраненные из ваших сообщений и пока без имени, появляются здесь.",
    print_contacts: "Печать контактов",
    review_duplicates: "Просмотреть дубликаты",
    review: "Просмотреть",
    add_to_favorites: "Добавить в избранное",
    remove_from_favorites: "Удалить из избранного",
    duplicates_found_hint:
      "Объедините их, чтобы у каждого человека был один контакт.",
    search_groups: "Поиск групп",
    select_contact: "Выбрать контакт",
    share_contact: "Поделиться контактом",
    some_contacts_not_created: "Некоторые контакты создать не удалось.",
    trash_days_left: "Осталось дней: {{count}}",
    trash_days_left_one: "Остался {{count}} день",
    undo_change: "Отменить изменение",
    delete_folder_account_password: "Пароль учётной записи",
    delete_folder_step_up_hint:
      "Эта папка защищена паролем. Введите пароль учётной записи, чтобы удалить её.",
    delete_folder_totp_code: "Код двухфакторной аутентификации",
    delete_folder_purge_option: "Безвозвратно уничтожить письма внутри",
    delete_folder_purge_warning:
      "Уничтоженные письма удаляются на всех устройствах, восстановить их нельзя.",
    delete_folder_purge_acknowledge:
      "Я понимаю, что эти письма восстановить нельзя.",
    delete_folder_purged_items:
      "Папка удалена, безвозвратно уничтожено писем: {count}.",
    delete_folder_purged_items_one:
      "Папка удалена, безвозвратно уничтожено {count} письмо.",
    delete_folder_deleted_no_purge:
      "Папка удалена. Письма внутри остаются в учётной записи.",
    delete_folder_password_required: "Введите пароль учётной записи.",
    delete_folder_totp_required: "Введите код двухфакторной аутентификации.",
    mail_key_upgrade_title: "Обновление сохранённой почты",
    mail_key_upgrade_running:
      "Aster Mail повторно шифрует ваши сохранённые сообщения текущими ключами. Не закрывайте это окно до завершения.",
    mail_key_upgrade_progress: "Проверено сообщений: {count}",
    mail_key_upgrade_progress_one: "Проверено сообщений: {count}",
    mail_key_upgrade_failed:
      "Aster Mail не удалось завершить обновление сохранённых сообщений. Ваша почта не изменилась. Проверьте подключение и повторите попытку.",
    mail_key_upgrade_retry: "Повторить",
    mail_key_upgrade_done_title: "Некоторые старые сообщения не открываются",
    mail_key_upgrade_skipped: "Пока не удалось обновить сообщений: {count}.",
    mail_key_upgrade_skipped_one:
      "Пока не удалось обновить сообщений: {count}.",
    mail_key_upgrade_unreadable:
      "Текущие ключи не могут открыть старые сообщения ({count}). Остальная почта работает как обычно, ничего не удалено. Чтобы открыть эти сообщения, восстановите данные с помощью кода восстановления, предыдущего пароля или файла ключа.",
    mail_key_upgrade_unreadable_one:
      "Текущие ключи не могут открыть {count} старое сообщение. Остальная почта работает как обычно, ничего не удалено. Чтобы открыть это сообщение, восстановите данные с помощью кода восстановления, предыдущего пароля или файла ключа.",
    mail_key_upgrade_unreadable_info_title:
      "Почему некоторые сообщения заблокированы",
    mail_key_upgrade_unreadable_info:
      "Aster Mail шифрует почту ключами, которые принадлежат вашему аккаунту. После смены пароля или восстановления аккаунта для старых сообщений может требоваться прежний ключ. Когда вы восстанавливаете данные, этот ключ добавляется снова. Если все сообщения открываются, это окно можно закрыть.",
    delete_folder_verification_failed:
      "Проверьте пароль и код, затем повторите попытку.",
    qr_code: "QR-код",
    profile_picture_removed: "Фото профиля удалено",
    failed_remove_profile_picture:
      "Не удалось удалить фото профиля. Попробуйте снова.",
    remove_photo: "Удалить фото",
    profile_picture_title: "Изменить фото профиля",
    profile_picture_gallery: "Выбрать из галереи",
    profile_picture_gallery_hint: "Выберите один из фонов Aster",
    profile_picture_upload: "Загрузить с устройства",
    profile_picture_upload_hint: "JPEG, PNG или WebP, до 5 МБ",
    profile_picture_gallery_failed:
      "Не удалось загрузить галерею. Проверьте подключение и повторите попытку.",
    profile_picture_categories: "Категории галереи",
    profile_picture_cat_all: "Все",
    profile_picture_cat_space: "Космос",
    profile_picture_cat_night_sky: "Ночное небо",
    profile_picture_cat_water: "Вода",
    profile_picture_cat_planets: "Планеты",
    profile_picture_cat_landscapes: "Пейзажи",
    profile_picture_cat_forest: "Лес",
    profile_picture_cat_cities: "Города",
    profile_picture_cat_aurora: "Северное сияние",
    profile_picture_cat_mountains: "Горы",
    profile_picture_cat_ocean: "Океан",
    profile_picture_cat_desert: "Пустыня",
    profile_picture_credit: "Фото: {{credit}}. Обрезано и масштабировано.",
    toggle_alias: "Включить или отключить этот псевдоним",
    enter_passphrase: "Введите кодовую фразу",
    app_name: "Aster Mail",
    loading_stuck: "Это занимает больше времени, чем обычно",
    boot_failed_title: "Не удалось загрузить Aster Mail",
    boot_failed_text: "Проверьте подключение и повторите попытку.",
    boot_clear_cache: "Очистить кэш и перезагрузить",
    reload_page: "Перезагрузить",
    loading: "Загрузка...",
    save: "Сохранить",
    cancel: "Отмена",
    delete: "Удалить",
    edit: "Редактировать",
    create: "Создать",
    search: "Поиск",
    close: "Закрыть",
    confirm: "Подтвердить",
    contact_support: "Связаться с поддержкой",
    back: "Назад",
    next: "Далее",
    previous: "Предыдущий",
    done: "Готово",
    yes: "Да",
    no: "Нет",
    ok: "ОК",
    retry: "Повторить",
    refresh: "Обновить",
    copy: "Копировать",
    copied: "Скопировано",
    inactive: "Неактивен",
    download: "Скачать",
    upload: "Загрузить",
    unsupported_image_type:
      "Этот тип файла не поддерживается. Сохраните изображение в формате PNG, JPEG, WebP или GIF и попробуйте снова.",
    csv_too_large:
      "В этом CSV больше 10 000 строк. Чтобы импортировать все строки, разделите его на несколько файлов меньшего размера и импортируйте каждый из них.",
    export: "Экспорт",
    import: "Импорт",
    select_all: "Выбрать все",
    deselect_all: "Снять выделение",
    no_results: "Результаты не найдены",
    show_more: "Показать больше",
    show_less: "Показать меньше",
    contacts: "Контакты",
    send_feedback_to_aster: "Отправить отзыв в Aster",
    folders: "Папки",
    add_to_folders: "Добавить в папки",
    more: "Ещё",
    less: "Меньше",
    mail: "Почта",
    labels: "Метки",
    no_folders_yet: "Папок пока нет",
    no_labels_yet: "Меток пока нет",
    label_unable_to_decrypt: "Не удалось расшифровать",
    aliases: "Псевдонимы",
    no_aliases_yet: "Псевдонимов пока нет",
    storage_used: "Использовано хранилища",
    storage_under_one_percent: "< 1 %",
    upgrade: "Улучшить",
    of: "из",
    page: "Страница",
    aster_mail: "Aster Mail",
    aster_domains: "Aster Domains",
    aster_apps: "Приложения Aster",
    app_name_mail: "Почта",
    app_name_calendar: "Календарь",
    app_current_tip: "{{app}} (Текущее)",
    app_description_mail: "Почта со сквозным шифрованием",
    app_you_are_here: "Вы здесь",
    app_description_calendar: "Календарь со сквозным шифрованием",
    app_description_domains: "Покупайте домены и управляйте ими",
    aster_account: "Мой аккаунт Aster",
    signs_in_as: "Адрес Aster: {{email}}",
    workspace_title: "Рабочая область {{name}} | Aster Mail",
    create_folder: "Создать папку",
    create_label: "Создать метку",
    more_folders: "Ещё {{count}} папок",
    more_labels: "Ещё {{count}} меток",
    saved: "Сохранено",
    settings_not_saved: "Не сохранено",
    saving: "Сохранение...",
    searching: "Поиск...",
    update: "Обновить",
    add: "Добавить",
    resend: "Отправить повторно",
    verified: "Подтверждён",
    not_verified: "Не подтверждён",
    reset_all_settings: "Сбросить все настройки",
    restore_defaults_description:
      "Восстановить все настройки до значений по умолчанию",
    reset_confirm_message:
      "Сбросить все настройки? Все ваши параметры вернутся к значениям по умолчанию.",
    all_settings_reset: "Все настройки сброшены до значений по умолчанию",
    delete_account: "Удалить аккаунт",
    erase_all_data: "Навсегда удалить все ваши данные и содержимое",
    display_name_visible:
      "Имя, которое увидят другие участники вашего пространства",
    inactivity_window: "Период неактивности",
    inactivity_window_description:
      "Бесплатные аккаунты, неактивные столько месяцев, удаляются безвозвратно. Предупреждения приходят во входящие Aster и на резервный адрес.",
    inactivity_window_info_title: "Как работает правило неактивности",
    inactivity_window_info_description:
      "Если в вашей учётной записи нет активности в течение заданного срока, она будет безвозвратно удалена вместе со всеми данными. Активностью считается вход с любого клиента: из веб-версии, настольного или мобильного приложения либо Bridge. Вы получите письма с предупреждением через {{first}}, {{second}} и {{final}} неактивности. Они приходят и в ваш почтовый ящик Aster, и на резервный адрес электронной почты. На платных подписчиков это правило не распространяется.",
    inactivity_window_step_up_description:
      "В целях безопасности подтвердите пароль, чтобы изменить период неактивности.",
    inactivity_window_months: "{{n}} мес.",
    inactivity_window_saved: "Период неактивности обновлён",
    recovery_email: "Адрес электронной почты для восстановления",
    recovery_email_description:
      "Этот адрес используется для восстановления вашего аккаунта",
    recovery_email_modal_description:
      "Этот адрес будет использован для восстановления вашего аккаунта в случае потери доступа.",
    recovery_email_readable_notice:
      "Чтобы отправлять на этот адрес письма для подтверждения и сброса пароля, Aster Mail хранит его читаемую копию на сервере.",
    enter_recovery_email: "Введите адрес для восстановления",
    enter_valid_email: "Введите корректный адрес электронной почты",
    failed_to_save:
      "Изменения не сохранились. Проверьте подключение и попробуйте ещё раз. Прежняя версия остаётся на месте.",
    verification_sent:
      "Письмо с подтверждением отправлено на {{email}}. Проверьте свою почту и нажмите на ссылку для подтверждения.",
    verification_email_sent: "Письмо с подтверждением отправлено",
    failed_verification_email:
      "Не удалось отправить письмо для подтверждения. Попробуйте ещё раз через минуту. Учётная запись остаётся без изменений.",
    profile_picture_updated: "Фото профиля обновлено",
    failed_save_profile_picture:
      "Новое фото профиля не сохранилось. Попробуйте снова. Показывается прежнее фото.",
    failed_upload_image: "Попробуйте снова.",
    valid_image_error:
      "Этот формат изображения не поддерживается. Используйте файл JPEG, PNG или WebP.",
    image_size_error:
      "Размер изображения превышает 5 МБ. Используйте изображение меньшего размера или сжатое изображение.",
    recovery_conflict:
      "Этот адрес уже защищает максимум 20 аккаунтов Aster. Используйте другой адрес.",
    copied_to_clipboard: "Скопировано в буфер обмена",
    address_copied_to_clipboard: "Адрес скопирован в буфер обмена",
    offline: "Не в сети",
    offline_features_limited:
      "Сейчас нет соединения. Часть функций не работает до восстановления связи.",
    back_online: "Снова в сети",
    dont_ask_again: "Не спрашивать снова",
    enable: "Включить",
    test: "Тест",
    preview: "Предпросмотр",
    general: "Общие",
    name: "Имя",
    description: "Описание",
    color: "Цвет",
    rename: "Переименовать",
    remove: "Удалить",
    apply: "Применить",
    manage: "Управление",
    undo: "Отменить",
    undo_all: "Отменить все ({count})",
    send_now: "Отправить сейчас",
    create_subfolder: "Создать подпапку",
    mute_notifications: "Отключить уведомления",
    unmute_notifications: "Включить уведомления",
    notifications_muted: "Уведомления отключены",
    remove_lock: "Снять блокировку",
    lock: "Заблокировать",
    folder_password_settings: "Настройки пароля",
    lock_all_folders: "Заблокировать все защищенные папки",
    lock_all_folders_description:
      "Блокирует все защищенные папки, которые сейчас разблокированы",
    folder_locked_notice: "Папка заблокирована",
    folders_locked_notice: "Защищенные папки заблокированы",
    change_color: "Изменить цвет",
    change_icon: "Изменить значок",
    more_information: "Подробнее",
    delete_folder: "Удалить папку",
    edit_reschedule: "Изменить и перенести",
    reschedule: "Перенести",
    send_time_updated: "Время отправки обновлено",
    cancel_scheduled: "Отменить отправку",
    unlock_folder: "Разблокировать папку",
    lock_folder: "Заблокировать папку",
    extra_protection_layer: "Пароль папки",
    lock_folder_description:
      "Для открытия папки понадобится этот пароль. Письма в ней зашифрованы так же, как и остальная почта.",
    unlock_folder_description:
      "Пароль папки будет удалён. Письма в ней останутся зашифрованы так же.",
    lock_extra_security: "Пароль можно удалить в любой момент.",
    rename_folder: "Переименовать папку",
    rename_folder_description: "Введите новое имя для этой папки",
    folder_name: "Имя папки",
    move_folder: "Переместить папку",
    move_folder_description: "Выберите новую родительскую папку",
    select_parent_folder: "Выбрать родительскую папку",
    top_level_no_parent: "Верхний уровень (без родителя)",
    parent_folder: "Родительская папка",
    create_sublabel: "Создать вложенную метку",
    move_label: "Переместить метку",
    move_label_description: "Выберите новую родительскую метку для этой метки",
    select_parent_label: "Выбрать родительскую метку",
    parent_label: "Родительская метка",
    no_parent_label: "Верхний уровень (без родительской метки)",
    failed_to_move_label: "Эта метка не перемещена. Попробуйте снова.",
    label_delete_keeps_sublabels:
      "Вложенные метки не удаляются. Они поднимаются на один уровень.",
    move_up: "Вверх",
    hide_from_sidebar: "Скрыть с боковой панели",
    show_in_sidebar: "Показать на боковой панели",
    hidden_from_sidebar: "Скрыт с боковой панели",
    alias_hidden_from_sidebar_toast: "Псевдоним скрыт с боковой панели",
    alias_shown_in_sidebar_toast: "Псевдоним показан на боковой панели",
    aliases_all_hidden_from_sidebar:
      "Все ваши псевдонимы скрыты с боковой панели.",
    labels_sorted_a_to_z: "Метки отсортированы от A до Z",
    move_down: "Вниз",
    sort_a_to_z: "Сортировать от А до Я",
    folders_sorted_a_to_z: "Папки отсортированы от А до Я",
    move_to: "Переместить в",
    change_folder_color: "Изменить цвет папки",
    select_a_color: "Выберите цвет",
    delete_folder_warning:
      "Папка будет удалена. Это действие нельзя отменить. Письма из неё останутся в учётной записи, но больше не будут относиться к этой папке.",
    delete_folder_subfolders: " Подпапки будут перемещены на верхний уровень.",
    delete_folder_confirm: "Вы уверены, что хотите удалить папку",
    collapse_all: "Свернуть все",
    expand_all: "Развернуть все",
    unsubscribed_successfully: "Отписка выполнена",
    unsubscribe_error_manual:
      "Не удалось отписаться автоматически. Чтобы отписаться на сайте отправителя, выберите «Открыть ссылку».",
    one_click_unsubscribe_available: "Доступна отписка в один клик",
    email_unsubscribe_available: "Доступна отписка по email",
    unsubscribe_link_available: "Доступна ссылка для отписки",
    folder_name_too_long:
      "Длина имени папки ограничена {{max}} символами. Используйте более короткое имя.",
    folder_already_exists:
      "Папка с таким именем уже есть. Выберите другое имя.",
    label_name_too_long:
      "Длина имени метки ограничена {{max}} символами. Используйте более короткое имя.",
    label_already_exists: "Метка с таким именем уже есть. Выберите другое имя.",
    saved_at_time: "Сохранено в {{ time }}",
    saved_on_date: "Сохранено {{ date }}",
    now: "Сейчас",
    new_message: "Новое сообщение",
    expand: "Развернуть",
    collapse: "Свернуть",
    minimize: "Свернуть",
    fullscreen: "Полный экран",
    exit_fullscreen: "Выйти из полного экрана",
    delete_draft: "Удалить черновик",
    remove_formatting: "Убрать форматирование",
    remove_formatting_warning:
      "При переходе в обычный текст всё форматирование этого черновика будет удалено, и восстановить его не получится. Другие черновики не затрагиваются.",
    seconds: "секунд",
    password_protected: "Защищено паролем",
    open_menu: "Открыть меню",
    collapse_sidebar: "Свернуть боковую панель",
    expand_sidebar: "Развернуть боковую панель",
    close_menu: "Закрыть меню",
    keyboard_shortcuts: "Сочетания клавиш",
    skip_to_content: "Перейти к основному содержимому",
    main_navigation: "Основная навигация",
    enable_shortcuts: "Включить сочетания клавиш",
    shortcuts_disabled_message:
      "Сочетания клавиш отключены. Чтобы пользоваться ими, включите их в разделе Настройки > Внешний вид > Доступность.",
    navigation: "Навигация",
    actions: "Действия",
    global: "Глобальные",
    search_emojis: "Поиск эмодзи...",
    skin_tone: "Тон кожи",
    skin_tone_default: "По умолчанию",
    skin_tone_light: "Светлый",
    skin_tone_medium_light: "Умеренно светлый",
    skin_tone_medium: "Средний",
    skin_tone_medium_dark: "Умеренно тёмный",
    skin_tone_dark: "Тёмный",
    wrap: "Свернуть",
    unwrap: "Развернуть",
    source_copied_to_clipboard: "Исходный код скопирован в буфер обмена",
    phone: "Телефон",
    company: "Компания",
    street: "Улица",
    city: "Город",
    state: "Область",
    country: "Страна",
    birthday: "День рождения",
    birthday_month: "Месяц",
    birthday_day: "День",
    birthday_year_optional: "Год (необязательно)",
    notes: "Заметки",
    hide_notes: "Скрыть заметки",
    sender_note_load_failed: "Не удалось загрузить заметку.",
    sender_note_save_failed: "Не удалось сохранить заметку.",
    favorite: "Избранное",
    favorited: "В избранном",
    added_to_favorites: "Добавлено в избранное",
    removed_from_favorites: "Удалено из избранного",
    favorites: "Избранные",
    has_email: "Есть электронная почта",
    has_phone: "Есть телефон",
    has_company: "Есть компания",
    recently_added: "Недавно добавленные",
    sort: "Сортировка",
    delete_contact: "Удалить контакт",
    delete_selected_contacts: "Удалить выбранные контакты",
    search_contacts: "Поиск контактов...",
    later_today: "Позже сегодня",
    tomorrow: "Завтра",
    this_weekend: "В эти выходные",
    next_week: "На следующей неделе",
    next_month: "В следующем месяце",
    tomorrow_morning: "Завтра утром",
    in_one_hour: "Через час",
    tonight: "Сегодня вечером",
    tomorrow_afternoon: "Завтра днём",
    monday_morning: "В понедельник утром",
    search_senders: "Поиск отправителей...",
    no_senders_found: "Отправители не найдены",
    no_emails_to_process: "Нет писем для обработки",
    archive_emails_from_sender: "Архивировать письма от отправителя",
    delete_emails_from_sender: "Удалить письма от отправителя",
    move_emails_from_sender: "Переместить письма от отправителя",
    compose_new_email: "Написать новое письмо",
    refresh_inbox: "Обновить входящие",
    inbox_refreshed: "Входящие обновлены",
    upgrade_plan: "Улучшить тариф",
    alias_limit_reached: "Достигнут лимит псевдонимов",
    delete_alias: "Удалить псевдоним",
    delete_domain: "Удалить домен",
    delete_address: "Удалить адрес",
    copy_address: "Копировать адрес",
    copy_value: "Копировать значение",
    enter_password_prompt: "Введите пароль",
    two_fa_code_placeholder: "6-значный код 2FA",
    export_private_key: "Экспортировать закрытый ключ",
    regenerate_recovery_codes: "Перегенерировать коды восстановления",
    search_index: "Индекс поиска",
    deleting: "Удаление...",
    search_forwarding_rules: "Поиск правил переадресации...",
    search_allowlist: "Поиск списка разрешённых...",
    search_blocked_senders: "Поиск заблокированных отправителей...",
    enter_email_to_block: "Введите адрес для блокировки...",
    am: "AM",
    pm: "PM",
    twitter: "Twitter",
    verifying: "Проверка...",
    continue: "Продолжить",
    processing: "Обработка...",
    action_cannot_be_undone: "Отменить это нельзя.",
    discard_changes_title: "Отменить изменения?",
    discard_changes_message:
      "Изменения не сохранены. Если закрыть сейчас, они будут потеряны.",
    select_placeholder: "Выберите...",
    processing_count: "Обработка {{completed}} из {{total}}...",
    add_to_contacts: "Добавить в контакты",
    work: "Рабочий",
    personal: "Личный",
    family: "Семья",
    other: "Другое",
    basic: "Основное",
    details: "Подробности",
    address: "Адрес",
    social: "Социальные сети",
    photo: "Фото",
    files: "Файлы",
    fields: "Поля",
    first_name: "Имя",
    last_name: "Фамилия",
    email: "Электронная почта",
    job_title: "Должность",
    postal_code: "Почтовый индекс",
    website: "Сайт",
    first_name_placeholder: "Иван",
    last_name_placeholder: "Иванов",
    middle_name: "Отчество",
    title: "Должность",
    name_suffix: "Суффикс имени",
    phonetic_first_name: "Фонетическое имя",
    phonetic_middle_name: "Фонетическое отчество",
    phonetic_last_name: "Фонетическая фамилия",
    nickname: "Никнейм",
    role: "Роль",
    department: "Отдел",
    comment: "Комментарий",
    pronouns: "Местоимения",
    dates: "Даты",
    related_people: "Связанные люди",
    related_person: "Связанный человек",
    event: "Событие",
    instant_messenger: "Мессенджер",
    social_networks: "Социальные сети",
    websites: "Сайты",
    instant_messengers: "Мессенджеры",
    add_more: "Добавить ещё",
    hide: "Скрыть",
    username: "Имя пользователя",
    identity: "Личность",
    communication: "Связь",
    web_security: "Веб и безопасность",
    type_home: "Домашний",
    type_work: "Рабочий",
    type_other: "Другой",
    type_personal: "Личный",
    type_custom: "Другой",
    custom_label: "Название",
    share_as_text: "Поделиться текстом",
    share_as_vcard: "Поделиться как vCard",
    importing_progress: "Импорт {{current}} из {{total}}",
    entry_type: "Тип",
    add_address: "Добавить адрес",
    type_mobile: "Мобильный",
    type_fax: "Факс",
    type_pager: "Пейджер",
    type_anniversary: "Годовщина",
    type_graduation: "Выпуск",
    type_wedding: "Свадьба",
    type_assistant: "Ассистент",
    type_manager: "Руководитель",
    type_spouse: "Супруг(а)",
    type_partner: "Партнёр",
    type_child: "Ребёнок",
    type_parent: "Родитель",
    type_sibling: "Брат/сестра",
    type_friend: "Друг",
    type_relative: "Родственник",
    type_mother: "Мать",
    type_father: "Отец",
    type_brother: "Брат",
    type_sister: "Сестра",
    relations: "Связи",
    add_relation: "Добавить связь",
    remove_relation: "Удалить связь",
    relation_type: "Тип связи",
    social_link_placeholder: "Ссылка или имя пользователя",
    type_twitter: "X (Twitter)",
    type_linkedin: "LinkedIn",
    type_github: "GitHub",
    type_instagram: "Instagram",
    type_facebook: "Facebook",
    type_mastodon: "Mastodon",
    type_bluesky: "Bluesky",
    type_private: "Личный",
    type_blog: "Блог",
    type_signal: "Signal",
    type_matrix: "Matrix",
    type_telegram: "Telegram",
    type_whatsapp: "WhatsApp",
    type_xmpp: "XMPP",
    email_placeholder: "email@example.com",
    phone_placeholder: "+7 999 123 4567",
    company_placeholder: "ООО Компания",
    job_title_placeholder: "Инженер-программист",
    notes_placeholder: "Добавить заметки об этом контакте...",
    address_placeholder: "ул. Пушкина, д. 10",
    city_placeholder: "Москва",
    state_placeholder: "Московская область",
    postal_code_placeholder: "101000",
    country_placeholder: "Россия",
    website_placeholder: "https://example.com",
    delete_contact_confirmation:
      "Удалить {{name}}? Это действие нельзя отменить.",
    delete_contacts_confirmation:
      "Вы уверены, что хотите удалить {{count}} контакт(ов)? Это действие нельзя отменить.",
    add_new_field_type: "Добавить новый тип поля",
    field_name_placeholder: "Название поля...",
    skip: "Пропустить",
    password_strength_weak: "Слабый",
    password_strength_fair: "Средний",
    password_strength_strong: "Надёжный",
    password_strength_very_secure: "Очень надёжный",
    password_strength_very_secure_tip:
      "Ваш пароль достаточно длинный и уникальный, чтобы его было трудно подобрать.",
    selected: "выбрано",
    are_you_sure: "Вы уверены?",
    go_back: "Вернуться",
    continue_anyway: "Всё равно продолжить",
    set_as_default: "Установить по умолчанию",
    billing_alert_body: "Платёж не прошёл. Доступ скоро будет ограничен.",
    billing_alert_body_days:
      "Платёж не прошёл. Доступ будет ограничен через {{days}} дн.",
    billing_alert_action: "Оплатить",
    billing_confirm_body:
      "Банк просит подтвердить следующий платёж. Подтвердите его, чтобы тариф оставался активным.",
    billing_confirm_action: "Подтвердить платёж",
    dismiss: "Отклонить",
    web_sandbox_off_title: "Веб-контент работает без системной песочницы",
    web_sandbox_off_body:
      "На этом компьютере Aster Mail не может запустить песочницу bubblewrap, поэтому веб-контент работает без нее. Чтобы снова включить ее, установите пакет bubblewrap, разрешите непривилегированные пространства имен пользователей и перезапустите Aster Mail.",
    load_content: "Загрузить",
    open_link: "Открыть ссылку",
    zoom_in: "Увеличить",
    zoom_out: "Уменьшить",
    zoom_to_fit: "По размеру окна",
    no_icon: "Без значка",
    icon_group_essentials: "Основные",
    icon_group_mail: "Почта",
    icon_group_money: "Деньги",
    icon_group_work: "Работа",
    icon_group_school: "Учёба",
    color_red: "Красный",
    color_orange: "Оранжевый",
    color_amber: "Янтарный",
    color_yellow: "Жёлтый",
    color_lime: "Лаймовый",
    color_green: "Зелёный",
    color_emerald: "Изумрудный",
    color_teal: "Бирюзовый",
    color_cyan: "Голубой",
    color_sky: "Небесный",
    color_blue: "Синий",
    color_indigo: "Индиго",
    color_violet: "Фиолетовый",
    color_purple: "Пурпурный",
    color_fuchsia: "Фуксия",
    color_pink: "Розовый",
    color_rose: "Чайная роза",
    color_custom: "Свой цвет",
    color_brightness: "Яркость",
    color_hex: "Цвет в формате HEX",
    color_hex_invalid: "Введите цвет в формате HEX, например #3b82f6",
    tag_icon_tag: "Метка",
    tag_icon_folder: "Папка",
    tag_icon_star: "Звезда",
    tag_icon_bookmark: "Закладка",
    tag_icon_flag: "Флажок",
    tag_icon_check: "Галочка",
    tag_icon_bell: "Колокольчик",
    tag_icon_heart: "Сердце",
    tag_icon_sparkles: "Искры",
    tag_icon_fire: "Огонь",
    tag_icon_bolt: "Молния",
    tag_icon_clock: "Часы",
    tag_icon_info: "Информация",
    tag_icon_warning: "Предупреждение",
    tag_icon_envelope: "Конверт",
    tag_icon_at: "Собака",
    tag_icon_chat: "Чат",
    tag_icon_send: "Отправить",
    tag_icon_draft: "Черновик",
    tag_icon_document: "Документ",
    tag_icon_archive: "Архив",
    tag_icon_trash: "Корзина",
    tag_icon_shield: "Щит",
    tag_icon_lock: "Замок",
    tag_icon_eye_slash: "Скрыто",
    tag_icon_currency: "Валюта",
    tag_icon_money: "Деньги",
    tag_icon_bank: "Банк",
    tag_icon_card: "Карта",
    tag_icon_wallet: "Кошелёк",
    tag_icon_receipt: "Чек",
    tag_icon_chart: "График",
    tag_icon_cart: "Корзина покупок",
    tag_icon_gift: "Подарок",
    tag_icon_ticket: "Билет",
    tag_icon_crypto: "Криптовалюта",
    tag_icon_briefcase: "Портфель",
    tag_icon_building: "Здание",
    tag_icon_user: "Человек",
    tag_icon_users: "Люди",
    tag_icon_calendar: "Календарь",
    tag_icon_clipboard: "Планшет",
    tag_icon_presentation: "Презентация",
    tag_icon_trophy: "Кубок",
    tag_icon_code: "Код",
    tag_icon_key: "Ключ",
    tag_icon_link: "Ссылка",
    tag_icon_graduation: "Шапочка выпускника",
    tag_icon_book: "Книга",
    tag_icon_pencil: "Карандаш",
    tag_icon_calculator: "Калькулятор",
    tag_icon_beaker: "Мензурка",
    tag_icon_language: "Язык",
    pronouns_placeholder: "она/её, он/его",
    tag_icon_package: "Посылка",
    tag_icon_home: "Дом",
    tag_icon_truck: "Грузовик",
    tag_icon_map_pin: "Метка на карте",
    tag_icon_camera: "Камера",
    tag_icon_music: "Музыка",
    tag_icon_cloud: "Облако",
    tag_icon_sun: "Солнце",
    tag_icon_moon: "Луна",
    tag_icon_globe: "Глобус",
    tag_icon_phone: "Телефон",
    tag_icon_news: "Новости",
    tag_icon_bulb: "Лампочка",
    tag_icon_tools: "Инструменты",
    tag_icon_ban: "Заблокировано",
    icon_group_everyday: "Повседневное",
    random: "Случайный",
    custom: "Пользовательский",
    standard: "Стандартный",
    host: "Хост",
    value: "Значение",
    priority: "Приоритет",
    instructions: "Инструкции",
    tip: "Совет",
    step_x_of_y: "Шаг {{current}} из {{total}}",
    not_detected: "Не обнаружено",
    navigate: "Навигация",
    commands_count: "{{count}} команд",
    commands_count_one: "{{count}} команда",
    commands_count_few: "{{count}} команды",
    no_commands_found: "Команды не найдены",
    type_command_or_search: "Введите команду или поисковый запрос...",
    failed_to_load_emails:
      "Почтовый ящик не загрузился. Потяните вниз, чтобы обновить, или попробуйте ещё раз. Почта на сервере в безопасности.",
    no_emails_match_criteria: "Нет писем, соответствующих этим критериям",
    failed_to_update_emails:
      "Изменения не сохранились. Попробуйте снова. Сами письма не изменились.",
    failed_to_archive_emails:
      "Архивирование не завершилось. Попробуйте снова. Письма по-прежнему во «Входящих».",
    failed_to_unarchive_emails:
      "Перемещение во «Входящие» не завершилось. Попробуйте снова. Письма по-прежнему в архиве.",
    keyboard_shortcut_label: "Сочетание клавиш: {shortcut}",
    something_went_wrong_try_again:
      "Что-то пошло не так. Попробуйте ещё раз через минуту.",
    something_went_wrong: "Произошла ошибка.",
    unexpected_error_refresh:
      "Что-то пошло не так. Обновите страницу, чтобы продолжить.",
    unsupported_browser: "Браузер не поддерживается.",
    unsupported_browser_detail: "Попробуйте другой браузер.",
    try_again: "Повторить попытку",
    view_status: "Посмотреть статус",
    error_details: "Подробности ошибки",
    unable_to_display_email: "Это письмо сейчас показать нельзя.",
    email_render_error:
      "Не удалось показать это письмо на этом устройстве. Попробуйте открыть его снова или просмотрите исходный код. Почтовый ящик не затронут.",
    unable_to_load_composer: "Окно письма не загрузилось.",
    composer_load_error:
      "Окно письма не загрузилось. Закройте это окно и откройте его снова. Черновик сохранён.",
    enter_field_value: "Введите {{field}}...",
    no_matching_labels: "Подходящих меток нет",
    and: "и",
    emails_marked_as_read: "{{count}} письм(о/а) отмечено как прочитанное",
    emails_archived: "{{count}} письм(о/а) архивировано",
    emails_moved_to_trash: "{{count}} письм(о/а) перемещено в корзину",
    emails_starred: "{{count}} письм(о/а) отмечено звёздочкой",
    emails_unstarred: "Звёздочка снята с писем: {{count}}",
    emails_permanently_deleted: "{{count}} письм(о/а) удалено навсегда",
    drafts_deleted: "{{count}} черновик(ов) удалено навсегда",
    spam_emails_moved_to_trash:
      "{{count}} спам-письм(о/а) перемещено в корзину",
    trash_already_empty: "Корзина уже пуста",
    remaining: "осталось",
    creating: "Создание...",
    adding: "Добавление...",
    checking: "Проверка...",
    host_name: "Имя хоста",
    dns_required: "Обязательно",
    dns_recommended: "Рекомендуется",
    dns_required_tip:
      "Эта запись нужна, чтобы почта на вашем домене работала. Добавьте её у своего DNS-провайдера, а затем выполните проверку.",
    dns_recommended_tip:
      "Необязательно. Эта запись улучшает доставку и безопасность, но почта работает и без неё.",
    dns_check_txt_tip:
      "Подтверждает, что домен принадлежит вам. Aster ищет эту запись, чтобы убедиться в этом.",
    dns_check_mx_tip:
      "Направляет входящую почту вашего домена в Aster. Без неё вы не сможете получать письма.",
    dns_check_spf_tip:
      "Перечисляет серверы, которым разрешено отправлять почту от имени вашего домена, чтобы письма реже попадали в спам.",
    dns_check_dkim_tip:
      "Добавляет подпись к исходящим письмам, чтобы получатели могли убедиться, что их не изменили.",
    dns_check_dmarc_tip:
      "Сообщает получателям, что делать с письмами, которые не прошли проверку SPF или DKIM.",
    dns_status_verified: "Подтверждено",
    dns_status_warning: "Ещё не настроено",
    dns_status_failed: "Запись отсутствует",
    dns_status_verified_note: "Aster нашёл эту запись, и она верна.",
    dns_status_warning_note:
      "Aster ещё не нашёл эту запись. Добавьте её у своего DNS-провайдера, а затем выполните проверку.",
    dns_status_failed_note:
      "Раньше эта запись работала, но сейчас Aster не может её найти. Добавьте её снова у своего DNS-провайдера.",
    dns_caveat_mx_replaces_existing:
      "Это заменит существующие записи MX. Удалите записи MX прежнего почтового провайдера, иначе новая почта не дойдёт до Aster.",
    dns_caveat_spf_single_record_other_senders:
      "У домена может быть только одна TXT-запись, начинающаяся с v=spf1. Если она уже есть, добавьте в неё {{include}}, а не создавайте вторую.",
    dns_caveat_dmarc_add_after_spf_dkim:
      "Добавьте это последним, после того как SPF и DKIM подтверждены. Слишком ранняя публикация может отправить вашу же почту в спам.",
    dns_caveat_dkim_long_value:
      "Это значение длиннее 255 символов. Некоторые DNS-хостинги, например Shopify, не принимают такие длинные значения. Если ваш его отклоняет, используйте более короткий ключ.",
    dkim_short_key_button: "Использовать более короткий ключ",
    dkim_short_key_confirm:
      "Aster заменит DKIM-ключ этого домена 1024-битным ключом, который умещается в 255 символов. Изменятся и имя, и значение записи, поэтому добавьте новую запись у DNS-хостинга и удалите старую.",
    dkim_short_key_confirm_button: "Заменить ключ",
    dkim_short_key_working: "Замена ключа",
    dkim_short_key_done:
      "Новый DKIM-ключ создан. Добавьте новую запись у DNS-хостинга.",
    dkim_short_key_done_auto:
      "Новый DKIM-ключ создан и опубликован в вашем DNS.",
    dkim_short_key_wait: "Подождите несколько секунд и повторите попытку.",
    dns_propagation_note:
      "Распространение DNS-изменений может занять до 48 часов",
    post: "Опубликовать",
    link_copied: "Ссылка скопирована в буфер обмена",
    invite_sent: "Приглашение отправлено",
    sent_copy_missing:
      "Письмо отправлено, но сохранить копию в папке «Отправленные» не удалось.",
    email_sent: "Письмо отправлено.",
    undo_send_already_sent: "Не удалось отменить. Письмо уже отправлено.",
    undo_send_failed: "Не удалось отменить. Попробуйте ещё раз.",
    draft_saved_as_copy:
      "Этот черновик изменился в другом месте, поэтому ваш текст сохранен в новом черновике.",
    draft_held_for_account:
      "Этот черновик принадлежит другому аккаунту. Вернитесь в этот аккаунт, чтобы сохранить его.",
    undo_send_other_account:
      "Чтобы отменить отправку, вернитесь в аккаунт, с которого было отправлено сообщение.",
    scheduled_edit_other_account:
      "Чтобы изменить это запланированное сообщение, вернитесь в аккаунт, который его запланировал.",
    undo_send_held_for_account:
      "Сообщение не отправлено. Оно снова откроется, когда вы вернетесь в аккаунт, в котором оно было написано.",
    send_now_other_account:
      "Чтобы отправить это сообщение сейчас, вернитесь в аккаунт, в котором оно было написано.",
    draft_account_unknown:
      "Aster не может определить, к какому аккаунту относится этот черновик, поэтому он не сохранён. Скопируйте сообщение, прежде чем закрыть его.",
    send_reopened_on_switch:
      "Сообщение не отправлено, потому что вы сменили аккаунт. Оно снова открыто, чтобы вы могли проверить и отправить его.",
    send_lost_on_switch:
      "Отправляемое сообщение было отменено при смене аккаунта, и Aster не удалось открыть его снова.",
    undo_send_opens_in_mailbox:
      "Ваше сообщение не отправлено. Aster снова откроет его, как только сможет.",
    send_kept_as_draft:
      "Ваше сообщение не отправлено, потому что переключение аккаунта еще не завершено. Оно остается открытым как черновик, и вы сможете отправить его через мгновение.",
    held_send_attachments_missing:
      "Сообщение снова открыто, но вложения сохранить не удалось. Добавьте их заново перед отправкой.",
    undo_send_account_unknown:
      "Сообщение не отправлено. Aster не может определить, к какому аккаунту оно относится, поэтому открыть его снова не удалось.",
    undo_send_failed_offline: "Не удалось отменить. Проверьте подключение.",
    undo_send_too_late: "Это письмо уже отправлено, его нельзя отозвать.",
    email_sent_successfully: "Письмо успешно отправлено",
    scheduled_email_cancelled: "Запланированное письмо отменено",
    scheduled_cancel_draft_failed:
      "Не удалось сохранить черновик, поэтому письмо по-прежнему запланировано. Повторите попытку.",
    scheduled_discard_warning:
      "Не удаётся сохранить черновик этого письма. Если отменить его без сохранения, текст восстановить не получится.",
    scheduled_cancel_without_saving: "Отменить без сохранения",
    scheduled_cancel_failed:
      "Это запланированное письмо не отменено. Повторите попытку.",
    scheduled_cancel_partial:
      "Некоторые запланированные письма не отменены. Повторите попытку.",
    email_snoozed: "Письмо отложено",
    email_unsnoozed: "Откладывание письма отменено",
    failed_to_snooze:
      "Это письмо не отложено. Попробуйте снова. Оно по-прежнему во «Входящих».",
    failed_to_unsnooze:
      "Это письмо не вернулось во «Входящие». Попробуйте снова.",
    conversation_moved_to_trash: "Разговор перемещён в корзину",
    conversation_archived: "Разговор архивирован",
    conversation_marked_as_spam: "Разговор отмечен как спам",
    failed_to_mark_as_spam:
      "Это письмо не перемещено в спам. Попробуйте снова.",
    failed_to_snooze_conversations:
      "Не удалось отложить беседы. Попробуйте снова.",
    marked_as_read_toast: "Отмечено как прочитанное",
    marked_as_unread_toast: "Отмечено как непрочитанное",
    email_permanently_deleted: "Письмо удалено навсегда",
    pinned_toast: "Закреплено",
    unpinned_toast: "Откреплено",
    starred_toast: "Отмечено звёздочкой",
    unstarred_toast: "Звёздочка снята",
    restored_from_trash: "Восстановлено из корзины",
    marked_as_not_spam: "Отмечено как не спам",
    moved_to_inbox_toast: "Перемещено во входящие",
    copied_successfully: "Успешно скопировано",
    unlock: "Разблокировать",
    regenerate: "Перегенерировать",
    recipient: "Получатель",
    sending_soon: "Скоро будет отправлено...",
    in_x_minutes: "Через {{count}} минут(у/ы)",
    never: "Никогда",
    just_now: "Только что",
    today: "Сегодня",
    yesterday: "Вчера",
    today_at_time: "Сегодня в {{time}}",
    yesterday_at_time: "Вчера в {{time}}",
    tomorrow_at_time: "Завтра в {{time}}",
    date_at_time: "{{date}} в {{time}}",
    in_parentheses: "({{text}})",
    snooze_expired: "Отложение этого письма завершилось.",
    minutes_remaining: "Осталось {{count}} мин.",
    hours_remaining: "Осталось {{count}} ч.",
    days_remaining: "Осталось {{count}} дн.",
    weeks_remaining: "Осталось {{count}} нед.",
    minutes_ago_short: "{{count}} мин назад",
    hours_ago_short: "{{count}} ч назад",
    days_ago_short: "{{count}} д назад",
    weeks_ago_short: "{{count}} нед назад",
    months_ago_short: "{{count}} мес назад",
    years_ago_short: "{{count}} г назад",
    x_days_ago: "{{count}} дн. назад",
    minutes_ago_long: "{{count}} мин. назад",
    hours_ago_long: "{{count}} ч. назад",
    days_ago_long: "{{count}} дн. назад",
    weeks_ago_long: "{{count}} нед. назад",
    months_ago_long: "{{count}} мес. назад",
    active: "Активный",
    paused: "Приостановлен",
    unnamed_contact: "Безымянный контакт",
    unnamed: "Без названия",
    same_email: "Совпадает электронная почта",
    same_phone: "Совпадает телефон",
    unknown: "Неизвестно",
    text_type: "Текст",
    date_type: "Дата",
    number_type: "Число",
    phone_type: "Телефон",
    email_type: "Электронная почта",
    failed_to_fetch_contacts:
      "Контакты не загрузились. Попробуйте снова. Сохранённые контакты в безопасности.",
    failed_to_delete_contact: "Этот контакт не удалён. Попробуйте снова.",
    contact_deleted: "Контакт удалён",
    contact_saved: "Контакт сохранён",
    contact_created: "Контакт создан",
    failed_to_create_contact: "Попробуйте снова.",
    failed_to_save_contact:
      "Изменения этого контакта не сохранились. Попробуйте снова. Прежняя версия осталась.",
    failed_to_delete_contacts: "Эти контакты не удалены. Попробуйте снова.",
    failed_to_update_favorites: "Избранное не обновилось. Попробуйте снова.",
    failed_to_read_file: "Не удалось прочитать этот файл. Попробуйте другой.",
    import_failed:
      "Импорт не завершился. Попробуйте снова. Ваши существующие данные не изменились.",
    scan_failed: "Сканирование не завершилось. Попробуйте снова.",
    failed_to_load_custom_fields:
      "Эти настраиваемые поля не загрузились. Попробуйте снова.",
    failed_to_create_field:
      "Это настраиваемое поле не сохранилось. Попробуйте снова.",
    delete_custom_field_title: "Удалить пользовательское поле?",
    delete_custom_field_message:
      "При удалении этого поля его значения также удаляются из всех контактов. Это действие нельзя отменить.",
    failed_to_delete_field:
      "Это настраиваемое поле не удалено. Попробуйте снова.",
    failed_to_save_value:
      "Изменение не сохранилось. Попробуйте снова. Прежнее значение осталось.",
    never_synced: "Никогда не синхронизировалось",
    last_sync_successful: "Последняя синхронизация успешна",
    last_sync_failed:
      "Последняя синхронизация не завершилась. Aster повторит попытку автоматически.",
    failed_to_forward:
      "Пересылка не отправлена. Попробуйте снова. Черновик сохранён.",
    failed_to_schedule:
      "Расписание не сохранилось. Попробуйте снова. Черновик в безопасности.",
    sync_failed:
      "Синхронизация не завершилась. Aster повторит попытку автоматически. Почта на обеих сторонах в безопасности.",
    clearing: "Очистка...",
    clear: "Очистить",
    clear_all: "Очистить всё",
    loading_more: "Загрузка ещё...",
    verify: "Проверить",
    add_domain: "Добавить домен",
    removed_from_folder: "Удалено из {{folder}}",
    moved_to_folder: "Перемещено в {{folder}}",
    removed_label: "Метка {{label}} удалена",
    added_label: "Метка {{label}} добавлена",
    spam_emails_permanently_deleted:
      "{{count}} спам-письм(о/а) удалено навсегда",
    trash_emptied: "Корзина очищена",
    spam_empty_failed:
      "Не удалось очистить папку «Спам». Попробуйте ещё раз через минуту. Ничего не удалено.",
    conversations_marked_as_spam_bulk:
      "{{count}} разговор(ов) отмечено как спам",
    conversations_restored_bulk: "{{count}} разговор(ов) восстановлено",
    failed_to_restore_conversations:
      "Не удалось восстановить беседы. Попробуйте снова.",
    conversations_snoozed_bulk: "{{count}} разговор(ов) отложено",
    conversations_marked_as_read_bulk:
      "{{count}} разговор(ов) отмечено как прочитанное",
    conversations_marked_as_unread_bulk:
      "{{count}} разговор(ов) отмечено как непрочитанное",
    conversations_removed_from_folder:
      "{{count}} разговор(ов) удалено из {{folder}}",
    conversations_moved_to_folder:
      "{{count}} разговор(ов) перемещено в {{folder}}",
    conversations_removed_label:
      "{{count}} разговор(ов): метка {{label}} удалена",
    conversations_added_label:
      "{{count}} разговор(ов): метка {{label}} добавлена",
    already_in_folder: "Уже в {{folder}}",
    cannot_move_from_view: "Из этого раздела нельзя переместить письма.",
    already_has_label: "Уже с меткой {{label}}",
    contact_details: "Данные контакта",
    history: "История",
    all_mail: "Все письма",
    import_contacts: "Импорт контактов",
    import_contacts_short: "Импорт",
    import_choose_file_desc:
      "Выберите файл для импорта контактов. Поддерживаемые форматы: vCard (.vcf) и CSV.",
    click_to_select_file: "Нажмите для выбора файла",
    or_drag_and_drop: "или перетащите файл",
    map_csv_columns: "Сопоставьте столбцы CSV с полями контактов:",
    import_complete: "Импорт завершён",
    contacts_imported_desc: "Ваши контакты были импортированы",
    importing: "Импортирование...",
    imported: "Импортировано",
    skipped: "Пропущено",
    failed: "Не удалось",
    disable: "Отключить",
    sync: "Синхронизация",
    unknown_time: "неизвестное время",
    relationship: "Отношения",
    no_contact_selected: "Контакт не выбран",
    select_contact_hint:
      "Выберите контакт из списка, чтобы просмотреть его данные",
    export_all: "Экспортировать всё",
    no_contacts: "Нет контактов",
    failed_to_load_contacts: "Контакты не загрузились.",
    mass_email_limited: "Добавлены только первые {{count}} адресов.",
    add_contacts_hint: "Добавьте контакты, чтобы начать",
    add_contact: "Добавить контакт",
    file_too_large:
      "Этот файл занимает {{size}} МБ, что превышает допустимый размер. Меньший обычно подходит.",
    delete_failed: "Попробуйте снова.",
    download_failed: "Загрузка не завершилась. Попробуйте снова.",
    download_complete: "Загрузка завершена",
    downloaded_file: "Файл {{file_name}} загружен",
    open_file: "Открыть",
    show_in_folder: "Показать в папке",
    show_in_finder: "Показать в Finder",
    download_open_failed:
      "Не удалось открыть этот файл. Возможно, он был перемещен или удален.",
    download_reveal_failed:
      "Не удалось показать этот файл. Возможно, он был перемещен или удален.",
    attachment_locked:
      "Это вложение нельзя открыть, потому что ключ шифрования недоступен на этом устройстве.",
    attachment_content_mismatch:
      "Это вложение не соответствует сообщению, с которым оно пришло, поэтому оно не было открыто.",
    attach_public_key: "Прикрепить открытый ключ",
    no_public_key_for_address: "Для этого адреса нет открытого ключа",
    public_key_not_attached:
      "Открытый ключ недоступен для этого адреса, поэтому он не прикреплён",
    scheduled_no_public_key:
      "Запланированные письма не содержат ваш открытый ключ",
    scheduled_no_priority: "Запланированные письма не содержат приоритет",
    scheduled_no_attachments:
      "Запланированные письма пока не могут содержать вложения. Отправьте сейчас или удалите файлы, чтобы запланировать.",
    scheduled_connected_account:
      "Отложенная отправка недоступна для подключенных аккаунтов. Отправьте это сообщение сейчас или выберите адрес Aster.",
    connected_account_no_protection:
      "Из подключенных аккаунтов нельзя отправлять зашифрованные, защищенные паролем или исчезающие письма. Чтобы отправить это сообщение, выберите адрес Aster или отключите эти параметры.",
    message_expiry_passed:
      "Срок действия этого письма уже истек. Выберите новое время или уберите срок, затем отправьте письмо еще раз.",
    draft_options_need_upgrade:
      "Ваш тариф не включает срок действия или пароль, заданные для этого черновика. Перед отправкой перейдите на другой тариф или уберите их.",
    reply_password_unsupported:
      "Быстрые ответы не поддерживают пароль для письма. Чтобы сохранить пароль, откройте этот ответ из черновиков. Чтобы отправить его здесь, уберите пароль.",
    message_changed_before_send:
      "Ваше письмо изменилось перед отправкой и не было отправлено. Проверьте его и повторите попытку.",
    quick_reply_options_unsupported:
      "Быстрые ответы не поддерживают пароль и срок действия письма. Чтобы сохранить их, откройте этот ответ из черновиков и отправьте его оттуда.",
    quick_reply_schedule_unsupported:
      "Быстрые ответы нельзя запланировать. Чтобы сохранить запланированное время, откройте этот ответ из черновиков и отправьте его оттуда.",
    draft_options_missing:
      "Пароль или срок действия этого черновика больше не задан. Черновик изменили на другом устройстве или в более старой версии приложения. Проверьте эти параметры перед отправкой.",
    draft_options_send_title: "Отправить без этих параметров?",
    draft_options_send_both:
      "Этот черновик был сохранён с паролем и сроком действия, но в этой копии их нет. Чтобы сохранить их, отмените отправку и задайте их снова.",
    draft_options_send_password:
      "Этот черновик был сохранён с паролем, но в этой копии его нет. Чтобы сохранить его, отмените отправку и задайте его снова.",
    draft_options_send_expiry:
      "Этот черновик был сохранён со сроком действия, но в этой копии его нет. Чтобы сохранить его, отмените отправку и задайте его снова.",
    draft_options_send_confirm: "Отправить без них",
    draft_files_missing:
      "Не удалось загрузить или сохранить некоторые файлы из этого черновика. Перед отправкой проверьте, что нужные файлы прикреплены.",
    draft_files_missing_named:
      "Не удалось загрузить или сохранить эти файлы: {{names}}. Перед отправкой проверьте, что нужные файлы прикреплены.",
    draft_files_missing_count:
      "Количество файлов, которые не удалось загрузить или сохранить: {{count}}. Перед отправкой проверьте, что нужные файлы прикреплены.",
    draft_files_send_title: "Отправить без недостающих файлов?",
    draft_files_options_send_title: "Отправить без этих параметров и файлов?",
    draft_files_send_confirm: "Отправить без них",
    draft_origin_notice: "Aster Mail не может подтвердить, что этот черновик написали вы. Перед отправкой проверьте получателей, текст письма и файлы.",
    draft_origin_send_title: "Отправить этот черновик?",
    draft_origin_send_message: "Aster Mail не может подтвердить, что этот черновик написали вы. Отправляйте его, только если узнаёте текст и каждый указанный здесь адрес.",
    draft_origin_send_confirm: "Отправить черновик",
    draft_origin_label: "Не подтверждён",
    scheduled_no_expiry:
      "Запланированные письма пока не поддерживают срок действия. Отправьте сейчас или уберите срок, чтобы запланировать отправку.",
    scheduled_too_far_ahead:
      "Запланированные письма можно отправить не более чем на 28 дней вперед. Выберите более раннее время.",
    scheduled_requires_encryption:
      "У вас включено обязательное шифрование, а запланированные письма на внешние адреса не защищены сквозным шифрованием. Отправьте это сообщение сейчас или отключите обязательное шифрование в настройках.",
    scheduled_no_pgp:
      "Запланированные письма на внешние адреса пока не могут использовать шифрование PGP. Отправьте это сообщение сейчас, чтобы зашифровать его.",
    expiry_no_pgp:
      "Письма со сроком действия на внешние адреса не могут использовать шифрование PGP. Чтобы зашифровать это сообщение с помощью PGP, удалите срок действия.",
    offline_password_protected_unavailable:
      "Нельзя поставить в очередь письма, защищенные паролем, когда вы не в сети. Когда подключение восстановится, отправьте сообщение.",
    offline_settings_unavailable:
      "Не удалось загрузить ваши настройки, поэтому сообщение не отправлено. Когда подключение восстановится, повторите попытку.",
    cannot_send_key_changed_offline:
      "Ключ шифрования получателя изменился, пока это сообщение ожидало отправки, поэтому оно не было отправлено.",
    failed_to_merge_contacts:
      "Объединение не завершилось. Попробуйте снова. Исходные контакты не изменились.",
    enter_valid_emails: "Введите корректные адреса электронной почты",
    enter_contact_details: "Введите данные контакта",
    select_valid_image:
      "Выберите изображение в формате JPEG, PNG, WebP или GIF",
    image_too_large:
      "Размер изображения превышает 10 МБ. Используйте изображение меньшего размера или сжатое изображение.",
    failed_to_upload_photo: "Попробуйте снова.",
    contact_photo: "Фото контакта",
    failed_to_delete_account: "Не удалось удалить аккаунт. Попробуйте ещё раз.",
    no_emails_older_than_30_days: "Нет писем старше 30 дней",
    no_newsletters_found: "Рассылки для архивирования не найдены",
    newsletters_archived: "{{count}} рассылок(а) архивировано",
    reported_as_phishing: "Отмечено как фишинг",
    pinned_to_top: "Закреплено вверху",
    emails_snoozed_until: "{{count}} письм(о/а) отложено до {{time}}",
    emails_from_senders_archived:
      "Архивировано писем от {{senders}}: {{count}}",
    emails_from_senders_deleted: "Удалено {{count}} письма от {{senders}}",
    emails_added_to_folder: "{{count}} письм(о/а) добавлено в {{folder}}",
    failed_to_snooze_emails:
      "Эти письма не отложены. Попробуйте снова. Они по-прежнему во «Входящих».",
    failed_to_copy: "Попробуйте снова.",
    error_copied_to_clipboard: "Ошибка скопирована в буфер обмена",
    failed_to_update_contact:
      "Изменения контакта не сохранились. Попробуйте снова. Прежняя версия осталась.",
    failed_to_block_sender:
      "Не удалось заблокировать этого отправителя. Попробуйте снова.",
    failed_to_rename_folder:
      "Эта папка не переименована. Попробуйте снова. Папка и её письма не изменились.",
    failed_to_change_folder_color: "Цвет папки не обновился. Попробуйте снова.",
    failed_to_delete_folder:
      "Эта папка не удалена. Попробуйте снова. Письма в ней в безопасности.",
    failed_to_move_folder: "Попробуйте снова.",
    failed_to_update_folder_encryption:
      "Настройка блокировки папки не изменилась. Попробуйте снова. Папка осталась прежней.",
    failed_to_rename_label: "Попробуйте снова.",
    failed_to_change_label_color: "Цвет метки не обновился. Попробуйте снова.",
    failed_to_change_label_icon: "Значок метки не обновился. Попробуйте снова.",
    failed_to_delete_label:
      "Эта метка не удалена. Попробуйте снова. Ваши письма не затронуты.",
    failed_to_create_label: "Попробуйте снова.",
    failed_to_create_folder_error: "Попробуйте снова.",
    folder_plan_limit_reached:
      "Вы достигли лимита папок в текущем тарифе. Обновите план, чтобы создать больше.",
    authenticate_to_send: "Авторизуйтесь для отправки письма",
    send_authentication_failed:
      "Аутентификация не завершена, поэтому это письмо не отправлено.",
    failed_to_send_reply:
      "Этот ответ не отправлен. Попробуйте снова. Черновик сохранён.",
    failed_to_delete_draft: "Попробуйте снова.",
    failed_to_update_rule:
      "Это правило не сохранилось. Попробуйте снова. Прежняя версия по-прежнему действует.",
    failed_to_send_verification:
      "Не удалось отправить письмо для подтверждения. Попробуйте ещё раз через минуту.",
    failed_to_load_email: "Это письмо не загрузилось.",
    failed_to_decrypt_email:
      "Не удалось открыть это письмо на этом устройстве. Обновите страницу. Если ошибка повторяется, выйдите из учётной записи и войдите снова.",
    failed_to_disable_2fa:
      "Не удалось отключить двухфакторную аутентификацию. Попробуйте снова. Ваш аккаунт по-прежнему защищён.",
    removed_from_contacts: "Удалено из контактов",
    added_to_contacts: "Добавлено в контакты",
    senders_emails_count: "{{senders}} ({{emails}})",
    no_read_emails_to_archive: "Нет прочитанных писем для архивирования",
    no_unread_emails: "Нет непрочитанных писем",
    email_copied: "Адрес скопирован",
    message_id_copied: "ID сообщения скопирован",
    draft_deleted: "Черновик удалён навсегда",
    no_recipients: "Нет получателей",
    sync_complete: "Синхронизация завершена",
    sync_timeout:
      "Синхронизация занимает дольше обычного и может ещё выполняться.",
    session_expired_login: "Этот сеанс завершён. Войдите снова в целях безопасности.",
    session_expired_refresh:
      "Сессия завершилась. Обновите страницу, чтобы войти снова. Данные в безопасности.",
    email_in_locked_folder:
      "Это письмо находится в заблокированной вами папке. Чтобы открыть его, разблокируйте папку.",
    no_vault_available:
      "Приватные ключи на этом устройстве не загружены. Чтобы разблокировать их, войдите снова. Ключи на сервере остаются нетронутыми.",
    offline_action_queued:
      "Сейчас нет соединения. Действие поставлено в очередь и выполнится сразу после восстановления связи.",
    failed_to_update: "Попробуйте снова.",
    failed_to_fetch_tags: "Попробуйте снова.",
    failed_to_fetch_folders: "Попробуйте снова.",
    failed_to_unlock_folder:
      "Не удалось разблокировать эту папку. Проверьте пароль и попробуйте снова. Содержимое папки в безопасности.",
    incorrect_password:
      "Неверный пароль. Попробуйте снова. Ваш аккаунт не заблокирован.",
    folder_no_password_protection:
      "У этой папки сейчас нет пароля, поэтому менять нечего.",
    password_already_set:
      "У этой папки уже есть пароль. Чтобы изменить его, используйте функцию «Сменить пароль».",
    folder_must_be_unlocked:
      "Чтобы изменить эту настройку, сначала разблокируйте папку.",
    cannot_remove_vault_password:
      "У папки Vault всегда есть собственный пароль, и эту защиту убрать нельзя.",
    failed_to_load_snoozed_emails:
      "Отложенные письма не загрузились. Попробуйте снова. Они в безопасности на сервере.",
    unexpected_error: "Что-то пошло не так. Попробуйте снова.",
    failed_to_load_drafts:
      "Черновики не загрузились. Попробуйте снова. Сохранённые черновики в безопасности.",
    failed_to_load_scheduled_emails:
      "Запланированные письма не загрузились. Попробуйте снова. Они всё равно будут отправлены вовремя.",
    value_too_long:
      "Значение превышает допустимую длину. Используйте более короткое значение.",
    please_enter_valid_domain:
      "Это недопустимый домен. Введите домен вида example.com.",
    please_enter_valid_email:
      "Это недопустимый адрес электронной почты. Введите адрес вида name@example.com.",
    email_local_part_too_long:
      "Часть адреса до @ слишком длинная. Используйте более короткий адрес.",
    forwarding_rule_updated: "Правило переадресации обновлено",
    forwarding_rule_created: "Правило переадресации создано",
    email_sent_via_external: "Письмо отправлено через внешний аккаунт.",
    encryption_keys_rotated: "Ключи шифрования обновлены",
    failed_to_retrieve_key:
      "Не удалось получить текущий ключ с сервера. Попробуйте ещё раз.",
    sending: "Отправка...",
    in_one_minute: "Через 1 мин",
    marketing: "Маркетинг",
    operation: "Операции",
    folder_label: "Папка",
    please_enter_valid_url:
      "Это недопустимый веб-адрес. Введите полную ссылку вида https://example.com.",
    contact_import_hint:
      "Достаточно названия компании или номера телефона. Перед импортом можно проверить каждый контакт.",
    contact_import_auto: "Автоматически",
    contact_import_skips:
      "Не найдены контактные данные в записях {{records}}. Проверьте соответствие полей или добавьте название компании либо номер телефона.",
    csv_file_empty: "В этом CSV нет строк. Попробуйте другой файл.",
    label_name_cannot_be_empty: "Введите имя метки.",
    folder_name_cannot_be_empty: "Введите имя папки.",
    please_enter_password: "Введите пароль, чтобы продолжить.",
    rotation_failed:
      "Обновление ключей не завершилось. Проверьте пароль и попробуйте снова. Старые ключи продолжают работать, данные в безопасности.",
    delete_account_error:
      "Не удалось удалить учётную запись. Попробуйте снова через минуту. Если проблема сохраняется, напишите на hello@aster.me.",
    encryption_vault_not_available:
      "Приватные ключи на этом устройстве заблокированы. Чтобы разблокировать их, войдите снова. Ключи на сервере остаются без изменений.",
    email_data_missing:
      "Не удалось загрузить содержимое этого письма. Откройте его снова из почтового ящика. Сам ящик остаётся без изменений.",
    message_temporarily_unavailable:
      "Это письмо временно недоступно. Повторите попытку через минуту.",
    show_older_messages: "Показать более ранние сообщения",
    attachment_temporarily_unavailable:
      "Это вложение временно недоступно. Повторите попытку через минуту.",
    unavailable_try_again: "Повторить попытку",
    later: "Позже",
    welcome_to_aster: "Добро пожаловать в Aster Mail",
    purchase_thank_you: "Спасибо за покупку. Ваша подписка теперь активна.",
    view_billing_settings: "Просмотр настроек оплаты",
    welcome_description:
      "Знакомство займёт около минуты и расскажет о четырёх функциях, которые помогут вам начать работу.",
    organize_with_folders: "Порядок с папками",
    organize_folders_description:
      "Перетащите письмо в папку, чтобы убрать его, или выделите несколько и переместите вместе. Чтобы создать папку, нажмите + рядом с разделом папок.",
    customize_settings_description:
      "В настройках вы добавляете псевдоним, подключаете свой домен и включаете двухфакторную аутентификацию.",
    youre_ready: "Всё готово",
    youre_ready_description:
      "Ваша почта хранится в зашифрованном виде, и ключи есть только у вас. Нажмите ? в любой момент, чтобы увидеть все сочетания клавиш.",
    skip_tour: "Пропустить обзор",
    get_started: "Начать",
    step: "Шаг",
    protected_in_transit: "Защищено при передаче",
    encryption_available: "Шифрование доступно",
    encryption_available_desc:
      "У этого получателя есть ключ на публичном сервере ключей, который Aster не может проверить. Чтобы зашифровать это письмо сквозным шифрованием, нажмите на замок.",
    click_to_encrypt:
      "Нажмите, чтобы зашифровать это сообщение сквозным шифрованием",
    click_to_disable_encryption:
      "Зашифровано - нажмите, чтобы отключить для этого сообщения",
    encryption_on_click_to_turn_off:
      "Для этого сообщения включено шифрование. Нажмите, чтобы отключить его.",
    encryption_status_unknown: "Статус шифрования недоступен",
    encryption_status_unknown_desc:
      "Не удалось проверить ключи этого получателя. Попробуйте ещё раз, чтобы узнать, можно ли зашифровать это сообщение сквозным шифрованием.",
    end_to_end_encrypted_label: "Сквозное шифрование",
    encrypted_in_transit_stored: "Зашифровано при передаче и хранении.",
    encrypted_in_transit_from_aster:
      "Это сообщение от Aster, поэтому при отправке его содержимое было известно Aster. Оно защищено при передаче, но не защищено сквозным шифрованием.",
    only_you_and_sender: "Только вы и отправитель можете прочитать это.",
    only_you_and_sender_details_from_server:
      "Только вы и отправитель можете прочитать это. Имя отправителя, получатели и дата получены с сервера и не защищены сквозным шифрованием.",
    encrypted_to_you_unconfirmed_sender:
      "Это сообщение зашифровано вашим открытым ключом. Личность отправителя не подтверждена.",
    only_you_can_read_contacts:
      "Только вы можете читать ваши контакты. Aster их не видит.",
    failed_to_send_email:
      "Это письмо не отправлено. Попробуйте снова. Черновик сохранён.",
    failed_to_send_external_email:
      "Это письмо не отправлено через связанный внешний аккаунт. Попробуйте снова. Черновик сохранён.",
    external_account_token_missing:
      "Чтобы отправлять письма через связанную внешнюю учётную запись, подключите её заново. Для этого откройте Настройки > Импорт и экспорт > Внешние аккаунты.",
    failed_to_send_via_external:
      "Не удалось отправить письмо через связанный внешний аккаунт. Попробуйте снова. Черновик сохранён.",
    offline_change_failed:
      "Не удалось сохранить изменение, сделанное без соединения.",
    storage_key_saved_chats_pending:
      "Не удалось перевести часть сохраненных данных чатов на новый ключ, поэтому Aster Mail по-прежнему принимает старый ключ. Aster Mail продолжает попытки.",
    storage_key_saved_items_pending:
      "Некоторые сохранённые элементы пока не удалось обновить, поэтому старый ключ остаётся в использовании. Попытка повторяется каждый день.",
    storage_key_update_pending:
      "Aster Mail не удалось завершить обновление ключа, который защищает ваши сохраненные данные. Изменения по-прежнему сохраняются, а Aster Mail продолжает попытки в фоновом режиме.",
    offline_send_failed:
      "Не удалось отправить письмо, написанное без соединения.",
    offline_send_in_drafts:
      "Письма на внешние адреса не могут одновременно иметь срок действия и использовать шифрование PGP. Это письмо снова в папке «Черновики». Перед отправкой проверьте срок действия и вариант шифрования.",
    offline_send_expired_in_drafts:
      "Срок действия этого письма истек. Письмо снова в папке «Черновики». Перед отправкой выберите новый срок действия или уберите его.",
    offline_email_queued:
      "Нет подключения к сети. Письмо будет отправлено, когда подключение восстановится.",
    failed_to_queue_offline:
      "Не удалось поставить это письмо в очередь на отправку. Попробуйте снова. Черновик сохранён.",
    password_needs_outside_recipients_only:
      "Защита паролем работает, только если все получатели пользуются другим почтовым сервисом. Чтобы добавить пользователей Aster, отключите защиту паролем или отправьте им отдельное письмо.",
    failed_to_schedule_email:
      "Расписание не сохранилось. Попробуйте снова. Черновик сохранён.",
    failed_to_restore_draft:
      "Не удалось восстановить этот черновик. Попробуйте открыть его снова. Другие черновики не затронуты.",
    failed_to_undo_spam:
      "Не удалось отменить это действие. Переместите письмо обратно вручную.",
    conversation_moved_to_trash_toast: "Разговор перемещён в корзину",
    failed_to_undo_trash:
      "Не удалось отменить это действие. Переместите письмо обратно вручную.",
    message_archived: "Сообщение архивировано",
    message_moved_to_trash: "Сообщение перемещено в корзину",
    message_marked_as_spam: "Сообщение отмечено как спам",
    undo_failed: "Попробуйте снова.",
    expired: "Истекло",
    expires_in: "Истекает через ",
    report_phishing: "Сообщить о фишинге",
    suspicious: "Подозрительно",
    dangerous: "Опасно",
    click_to_edit: "Нажмите для редактирования",
    write_your_message: "Напишите ваше сообщение...",
    write_your_reply: "Напишите ваш ответ...",
    switch_to_rich_text: "Переключить на форматированный текст",
    switch_to_plain_text: "Переключить на обычный текст",
    plain_text_label: "Обычный текст",
    font_size_label: "Размер шрифта",
    font_family_label: "Шрифт",
    font_family_default: "Шрифт по умолчанию",
    font_family_monospace: "Моноширинный",
    table_insert: "Вставить таблицу",
    table_options: "Параметры таблицы",
    table_rows: "Строки",
    table_columns: "Столбцы",
    table_show_borders: "Показывать границы",
    table_insert_row_above: "Вставить строку выше",
    table_insert_row_below: "Вставить строку ниже",
    table_insert_column_before: "Вставить столбец перед",
    table_insert_column_after: "Вставить столбец после",
    table_delete_row: "Удалить строку",
    table_delete_column: "Удалить столбец",
    table_delete: "Удалить таблицу",
    table_add_row: "Добавить строку",
    table_remove_row: "Убрать строку",
    table_add_column: "Добавить столбец",
    table_remove_column: "Убрать столбец",
    table_insert_confirm: "Вставить",
    enter_url_display_text: "Введите URL и необязательный отображаемый текст",
    emoji: "Эмодзи",
    recipients: "Получатели",
    encrypted_attachment: "Зашифрованное вложение",
    forward_attachments_changed:
      "Некоторые вложения не совпадают с файлами, отправленными с исходным письмом, поэтому они не включены в это письмо.",
    forward_attachments_locked:
      "У некоторых вложений нет ключа шифрования, поэтому они не включены в это письмо.",
    forward_attachments_unavailable:
      "Некоторые вложения не удалось добавить в это сообщение.",
    image: "Изображение",
    system_email_tip: "Это системное письмо от Aster",
    chip_folder_tip: "Папка: {{folder}}",
    chip_label_tip: "Метка: {{label}}",
    chip_domain_tip: "Отправлено на адрес в домене {{domain}}",
    system: "Система",
    failed_to_permanently_delete: "Эти элементы не удалены. Попробуйте снова.",
    failed_to_delete_emails: "Эти письма не удалены. Попробуйте снова.",
    failed_to_mark_as_read:
      "Эти письма по-прежнему отмечены как непрочитанные. Попробуйте снова.",
    failed_to_mark_as_unread:
      "Эти письма по-прежнему отмечены как прочитанные. Попробуйте снова.",
    n_conversations_archived: "{{ count }} разговоров архивировано",
    n_conversations_archived_one: "{{count}} беседа архивирована",
    n_conversations_archived_other: "{{count}} беседы архивированы",
    n_conversations_moved_to_trash:
      "{{ count }} разговоров перемещено в корзину",
    n_conversations_moved_to_trash_one: "{{count}} беседа перемещена в корзину",
    n_conversations_moved_to_trash_other:
      "{{count}} беседы перемещены в корзину",
    n_conversations_marked_as_spam: "{{ count }} разговоров отмечено как спам",
    n_conversations_marked_as_spam_one: "{{ count }} разговор отмечен как спам",
    n_conversations_marked_as_spam_few:
      "{{ count }} разговора отмечены как спам",
    external_only: "Только внешние",
    all_accounts: "Все аккаунты",
    failed_to_rotate_keys:
      "Обновление ключей не завершилось. Попробуйте снова. Старые ключи по-прежнему работают, а ваши данные в безопасности.",
    rotation_plan_required:
      "Ваш тариф не включает пользовательскую ротацию ключей. Перейдите на другой тариф, чтобы обновить ключи.",
    rotation_keys_rejected:
      "Aster не смог принять новые ключи. Перезагрузите приложение и повторите попытку.",
    rotation_server_unavailable:
      "Не удалось связаться с Aster. Проверьте подключение и повторите попытку.",
    rotation_key_generation_failed:
      "Устройству не удалось создать новые ключи. Закройте другие вкладки и повторите попытку.",
    rotation_identity_out_of_date:
      "Ключ идентификации вашей учетной записи устарел, поэтому обновление ключей не завершилось. Обновите приложение Aster на своих устройствах и повторите попытку. Если это не поможет, обратитесь в поддержку.",
    read: "Прочитано",
    or_conjunction: "или",
    press_label: "Нажмите",
    anywhere_to_open_shortcuts: "в любом месте, чтобы открыть это окно",
    showing_shortcuts_for: "Показаны сочетания клавиш для",
    emoji_smileys: "Смайлики",
    emoji_gestures: "Жесты",
    emoji_symbols: "Символы",
    emoji_animals: "Животные",
    emoji_food: "Еда",
    emoji_travel: "Путешествия",
    emoji_objects: "Объекты",
    emoji_activities: "Активности",
    emoji_flags: "Флаги",
    no_emojis_found: "Эмодзи не найдены",
    emoji_recent: "Недавние",
    item_copied: "{{ label }} скопировано",
    copied_item: "Скопировано {{ label }}",
    blocked_email: "Заблокировано {{ email }}",
    unblocked_email: "Разблокировано {{ email }}",
    removed_from_allowlist: "{{ email }} удалено из списка разрешённых",
    added_to_allowlist: "{{ email }} добавлено в список разрешённых",
    no_content: "Нет содержимого",
    unblocked_count_senders: "Разблокировано {{ count }} отправителей",
    unblocked_count_senders_one: "Разблокирован {{ count }} отправитель",
    unblocked_count_senders_few: "Разблокировано {{ count }} отправителя",
    removed_count_from_allowlist: "Удалено {{ count }} из списка разрешённых",
    failed_to_add_label: "Попробуйте снова.",
    failed_to_remove_label: "Попробуйте снова.",
    failed_to_move_email:
      "Это письмо не перемещено. Попробуйте снова. Письмо в безопасности на прежнем месте.",
    failed_to_add_labels: "Попробуйте снова.",
    failed_to_remove_labels: "Эти метки не удалены. Попробуйте снова.",
    failed_to_copy_to_clipboard:
      "В буфер обмена ничего не скопировано. Попробуйте снова.",
    add_note_placeholder: "Добавить заметку...",
    add_private_note_placeholder: "Добавить личную заметку...",
    search_anything: "Искать что угодно...",
    add_recipient: "Добавить получателя",
    enter_folder_name: "Введите название папки",
    search_labels: "Поиск меток",
    enter_label_name: "Введите название метки",
    leaving_aster_mail: "Выход из Aster Mail",
    link_dialog_title: "Открыть ссылку?",
    unsubscribe_dialog_title: "Открыть страницу отписки?",
    unsubscribe_dialog_body:
      "Эту страницу ведёт отправитель. Открыв её, вы сообщите отправителю, что ваш адрес активен, а страница может попросить подтверждение перед отпиской.",
    unsubscribe_dialog_open: "Открыть страницу",
    link_dialog_body:
      "Эта ссылка открывает веб-страницу за пределами Aster Mail.",
    link_dialog_lockdown_title: "В режиме блокировки ссылки не открываются",
    link_dialog_lockdown_body:
      "Режим блокировки не открывает ссылки, чтобы сайт не увидел ваш IP-адрес. Вместо этого вы можете скопировать адрес.",
    link_dialog_mail_title: "Открыть почтовое приложение?",
    link_dialog_mail_body:
      "Эта ссылка создаст новое письмо на этот адрес в почтовом приложении устройства.",
    link_dialog_blocked_title: "Эту ссылку нельзя открыть",
    link_dialog_blocked_body:
      "Aster Mail не открывает такие ссылки, потому что они могут запускать код или скрывать, куда ведут.",
    link_dialog_show_full: "Показать полный адрес",
    link_dialog_copy: "Копировать ссылку",
    link_dialog_warnings_label: "Проверьте перед открытием",
    link_dialog_warning_http:
      "Эта страница не использует защищённое соединение, поэтому другие пользователи сети могут видеть или изменять отправляемые данные.",
    link_dialog_warning_lookalike:
      "Этот адрес также может отображаться как {{host}}. В нём смешаны буквы разных алфавитов, из-за чего он может выглядеть как другой сайт.",
    link_dialog_warning_mismatch:
      "В тексте ссылки указано {{shown}}, но ссылка открывает {{site}}.",
    link_dialog_warning_ip:
      "Эта ссылка использует числовой адрес вместо названия сайта, поэтому сложнее понять, кому принадлежит страница.",
    link_dialog_full_address: "Полный адрес",
    unlock_aster_mail: "Разблокировать Aster Mail",
    aster_mail_locked: "Aster Mail заблокирован",
    merge_contacts: "Объединить контакты",
    contact_sync: "Синхронизация контактов",
    sync_confirm_title: "Синхронизировать контакты",
    sync_confirm_message:
      "Синхронизировать мобильные контакты с Aster? Новые контакты с вашего устройства будут импортированы.",
    sync_button: "Синхронизировать",
    server_url: "URL сервера",
    from_label: "От:",
    to_label: "Кому:",
    cc_label: "Копия:",
    bcc_label: "Скрытая копия:",
    received_on_label: "Получено на:",
    date_label: "Дата:",
    subject_label: "Тема:",
    send_at_label: "Отправить в:",
    received: "Получено",
    remove_from_contacts: "Удалить из контактов",
    messages_from_sender: "Сообщения от этого отправителя",
    app_lock: "Блокировка приложения",
    app_locked: "Aster Mail заблокирован",
    wrong_pin: "Неверный PIN",
    app_lock_locked_out: "Слишком много неверных попыток",
    app_lock_server_unreachable:
      "Сейчас Aster Mail не может проверить ваш PIN-код. Проверьте подключение или разблокируйте с помощью пароля.",
    app_lock_unlock_with_password: "Разблокировать паролем",
    app_lock_use_pin: "Использовать PIN-код",
    app_lock_enter_password: "Введите пароль",
    app_lock_wrong_password: "Неверный пароль. Попробуйте еще раз.",
    app_lock_try_again_later:
      "Слишком много попыток. Подождите немного и попробуйте снова.",
    app_lock_pin_reset:
      "Блокировка приложения на этом устройстве отключена. Если потребуется войти, используйте пароль, а затем задайте новый PIN-код в настройках.",
    app_lock_attempts_remaining: "Осталось {{count}} попытки",
    app_lock_try_again_in: "Повторите через {{s}}с",
    duress_confirm_title: "Вы уверены?",
    duress_confirm_subtitle: "Стереть локальные данные",
    duress_confirm_desc:
      "С этого устройства будут стёрты все локально сохранённые письма, ключи и данные сессии, а вы выйдете из аккаунта.",
    duress_confirm_detail:
      "Ваш аккаунт и зашифрованные данные останутся в сохранности на серверах Aster. Вы сможете войти снова в любой момент.",
    duress_confirm_proceed: "Стереть локальные данные",
    push_notifications: "Push-уведомления",
    enabled: "Включено",
    haptic_feedback: "Тактильная обратная связь",
    offline_queue: "Офлайн-очередь",
    pending_actions: "Ожидающие действия",
    create_new_label: "Создать новую метку",
    subtotal: "Промежуточный итог",
    shipping: "Доставка",
    tax: "Налог",
    discount: "Скидка",
    copy_source: "Копировать исходный код",
    forwarded_message: "Пересланное сообщение",
    forwarded_message_header: "---------- Пересланное сообщение ---------",
    display_name_example: "Иван Иванов",
    blocked_content_count: "Заблокированное содержимое ({{count}})",
    pick_snooze_time: "Выбрать время отложения",
    time_label: "Время:",
    select_date: "Выберите дату",
    choose_specific_expiration: "Выберите конкретный срок истечения",
    choose_specific_time: "Выберите конкретное время",
    to_me: "мне",
    decrypting: "Расшифровка...",
    tracking_pixels: "пиксели отслеживания",
    fonts: "шрифты",
    stylesheets: "таблицы стилей",
    font: "Шрифт",
    stylesheet: "Таблица стилей",
    tracking_pixel: "Пиксель отслеживания",
    image_blocked: "Изображение заблокировано",
    tracking_pixel_blocked: "Пиксель отслеживания заблокирован",
    tracking_pixels_count: "{{count}} пикселей отслеживания",
    tracking_pixels_count_one: "{{count}} пиксель отслеживания",
    tracking_pixels_count_few: "{{count}} пикселя отслеживания",
    tracking_pixels_count_many: "{{count}} пикселей отслеживания",
    tracking_pixels_count_other: "{{count}} пикселей отслеживания",
    me: "я",
    notification_banner_message:
      "Включите уведомления на рабочем столе, чтобы получать информацию о новых письмах",
    notification_banner_allow: "Разрешить",
    subscriptions: "Подписки",
    unsubscribed_count: "Отписки ({{count}})",
    one_click_unsubscribe: "Поддерживается отписка в один клик",
    no_unsubscribed_senders: "Нет отписанных отправителей",
    total: "Итого",
    learn_more: "Подробнее",
    buy_more_storage: "Купить больше хранилища",
    save_failed:
      "Изменения не сохранились. Проверьте подключение и попробуйте ещё раз. Прежняя версия остаётся на месте.",
    block: "Заблокировать",
    state_province: "Штат / Область",
    message_end_to_end_encrypted:
      "Это сообщение зашифровано сквозным шифрованием.",
    files_end_to_end_encrypted: "Эти файлы зашифрованы сквозным шифрованием.",
    duplicate_send_blocked:
      "Это письмо только что отправлено. Проверьте папку «Отправленные», прежде чем отправлять его снова.",
    empty_body_error: "Перед отправкой добавьте тему или текст сообщения.",
    subject_too_long:
      "Тема превышает лимит в 998 символов. Используйте более короткую тему.",
    notification_banner_no_thanks: "Нет, спасибо",
    locked_data_banner_message:
      "Часть ваших старых зашифрованных данных заблокирована.",
    locked_data_banner_action: "Восстановить данные",
    locked_data_banner_dismiss: "Скрыть",
    saved_contact_keys_title:
      "Aster Mail не может открыть сохранённые ключи контактов",
    saved_contact_keys_body:
      "Ключи, сохранённые для ваших контактов, по-прежнему находятся на этом устройстве, но при этом входе их не удаётся открыть. Пока они не откроются, ни один контакт не отображается как подтверждённый, и вы не можете отправлять сообщения контактам Aster.",
    saved_contact_keys_start_over_note:
      "Если вы начнёте заново, сохранённые ключи будут удалены с этого устройства, и вам придётся снова подтвердить контакты.",
    saved_contact_keys_keep: "Оставить ключи",
    saved_contact_keys_start_over: "Начать заново",
    saved_contact_keys_account: "Эти сохранённые ключи принадлежат {{email}}.",
    saved_contact_keys_retry_note:
      "Если вы их сохраните, Aster Mail попробует снова при следующем открытии.",
    saved_contact_keys_not_you_note:
      "Если вы не сбрасывали пароль, сохраните ключи. Если выйти из этого аккаунта, они будут удалены с этого устройства.",
    saved_contact_keys_remove_note:
      "Чтобы перестать использовать эти ключи, удалите этот аккаунт с этого устройства. При удалении аккаунта его сохранённые ключи удаляются.",
    external_account_health_banner_reauth:
      "Аккаунт {{email}} перестал синхронизироваться. Войдите снова, чтобы продолжить.",
    external_account_health_banner_failing:
      "Аккаунт {{email}} не синхронизировался больше суток.",
    external_account_health_banner_multiple:
      "Некоторые внешние аккаунты перестали синхронизироваться.",
    external_account_health_banner_action: "Проверить",
    external_account_health_banner_dismiss: "Скрыть",
    locked_mail_after_reset:
      "Это письмо зашифровано ключами, которые были у вас до сброса пароля. Чтобы прочитать его, восстановите старые данные с помощью старого пароля или старого кода восстановления.",
    recover_data_title: "Восстановить данные",
    recover_data_description:
      "Чтобы разблокировать данные, созданные до смены или сброса пароля, введите пароль, который вы использовали в то время.",
    recover_data_button: "Восстановить",
    recover_data_success: "Ваши старые данные разблокированы.",
    recover_data_no_match:
      "Этот пароль не разблокировал никаких данных. Попробуйте другой прежний пароль.",
    recover_data_current_password:
      "Это ваш текущий пароль. Введите пароль, который вы использовали до последней смены пароля.",
    recover_data_unrecoverable_note:
      "Восстановление работает только для данных, заблокированных сменой или сбросом пароля. Если вы никогда не меняли и не сбрасывали пароль, заблокированные элементы восстановить нельзя, и вы можете попросить отправителя прислать их снова.",
    recover_data_code_description:
      "Чтобы разблокировать почту, полученную до сброса пароля, введите один из кодов восстановления, сохраненных до сброса.",
    recover_data_code_no_match:
      "Этот код не разблокировал никаких данных. Введите код, сохраненный до сброса.",
    recover_data_partial:
      "Часть вашей прежней почты разблокирована. Чтобы разблокировать остальное, введите предыдущий пароль.",
    recover_data_password_partial:
      "Часть старых данных разблокирована. Чтобы разблокировать остальное, попробуйте другой прежний пароль, код восстановления или файл ключа.",
    recover_data_rate_limited:
      "Слишком много попыток. Подождите 30 минут и повторите попытку.",
    recover_data_failed:
      "Не удалось разблокировать часть данных. Проверьте подключение и повторите попытку.",
    recover_data_key_file_label: "Файл ключа",
    recover_data_key_file_description:
      "Чтобы разблокировать старые письма закрытым ключом, экспортированным из Aster, выберите файл .asc. Чтобы разблокировать и письма, зашифрованные PGP, введите пароль, который был у аккаунта при экспорте ключа.",
    recover_data_choose_file: "Выбрать файл",
    recover_data_key_file_password: "Пароль при экспорте (необязательно)",
    recover_data_key_file_invalid:
      "Этот файл не является экспортированным закрытым ключом. Выберите файл .asc, скачанный из Aster.",
    recover_data_key_file_wrong_password:
      "Этот пароль не разблокирует файл ключа. Введите пароль, который был у аккаунта при экспорте ключа.",
    recover_data_key_file_already: "Этот ключ уже есть в вашем аккаунте.",
    recover_data_key_file_success: "Файл ключа импортирован.",
    recover_data_key_file_success_locked:
      "Файл ключа импортирован. Чтобы разблокировать и письма, зашифрованные PGP, импортируйте его снова с паролем, который был у аккаунта при экспорте ключа.",
    payment_past_due_message:
      "Последний платеж не прошел. Обновите способ оплаты, чтобы сохранить тариф.",
    payment_past_due_message_days:
      "Последний платеж не прошел. Обновите способ оплаты в течение {{days}} дней, чтобы сохранить тариф.",
    payment_past_due_action: "Обновить оплату",
    pay_now: "Оплатить сейчас",
    payment_past_due_pay_message:
      "Последний платеж не прошел. Оплатите сейчас, чтобы сохранить {{plan}}.",
    payment_past_due_pay_message_days:
      "Последний платеж не прошел. Оплатите в течение {{days}} дн., чтобы сохранить {{plan}}.",
    ghost_label: "Призрак",
    ghost_mode_tooltip:
      "Отправлено через режим «Призрак». Ваш настоящий адрес был скрыт.",
    bounced_label: "Не доставлено",
    failed_label: "Не доставлено",
    scheduled_label: "Запланировано",
    error_label: "Ошибка",
    message_source: "Исходный код сообщения",
    message_not_found: "Сообщение не найдено",
    reply_label: "Ответить",
    forward_label: "Переслать",
    carbon_copy: "Копия",
    blind_carbon_copy: "Скрытая копия",
    terms_of_service: "Условия использования",
    privacy_policy: "Политика конфиденциальности",
    invite_encrypted_email:
      "Пригласите друзей попробовать зашифрованную электронную почту",
    password_set: "Пароль установлен",
    sending_as: "Отправка от имени",
    auto_expire_after: "Автоудаление через",
    n_days: "{{count}} дн.",
    change_password_label: "Изменить пароль",
    set_password_label: "Установить пароль",
    require_password_expiry:
      "Требовать пароль для просмотра этого письма после истечения срока.",
    enter_password_optional: "Введите пароль (необязательно)",
    developer_label: "Разработчик",
    developer_mode_enabled: "Режим разработчика включён",
    developer_mode_disabled: "Режим разработчика выключен",
    taps_to_developer_mode: "{{count}} нажатий до режима разработчика",
    service_workers_unregistered: "Service workers удалены",
    disable_developer_mode: "Отключить режим разработчика",
    storage_keys: "Ключи хранилища",
    no_contacts_found_device: "Контакты на устройстве не найдены",
    no_new_contacts_imported: "Новых контактов не импортировано",
    sender_blocked: "Отправитель заблокирован",
    snooze_label: "Отложить",
    linkedin: "LinkedIn",
    twitter_x: "Twitter/X",
    github: "GitHub",
    social_links: "Социальные сети",
    attachments_label: "Вложения",
    custom_fields_label: "Пользовательские поля",
    contact_1: "Контакт 1",
    contact_2: "Контакт 2",
    phone_colon: "Телефон:",
    address_colon: "Адрес:",
    icon_label: "Иконка",
    color_label: "Цвет",
    icon_optional: "Значок (необязательно)",
    label_preview: "Предпросмотр метки",
    verify_setup: "Проверить настройку",
    share_aster_mail_label: "Поделиться Aster Mail",
    more_actions: "Другие действия",
    compose_email_label: "Написать письмо",
    open_menu_label: "Открыть меню",
    edit_contact: "Редактировать контакт",
    new_contact: "Новый контакт",
    contact_needs_identity:
      "Добавьте имя, адрес электронной почты или номер телефона",
    empty: "Пусто",
    disabled: "Отключено",
    ghost_mode_title: "Режим «Призрак»",
    ghost_mode_description:
      "Отвечайте с одноразового псевдонима. Ваш настоящий адрес останется скрытым.",
    edit_folder: "Редактировать папку",
    edit_label: "Редактировать метку",
    communication_history: "История общения",
    no_email_history: "Истории переписки с этим контактом пока нет",
    load_more: "Загрузить ещё",
    selected_count: "Выбрано: {{ count }}",
    call: "Позвонить",
    email_section: "Эл. почта",
    phone_section: "Телефон",
    work_section: "Работа",
    birthday_section: "День рождения",
    address_section: "Адрес",
    social_section: "Соцсети",
    notes_section: "Заметки",
    name_section: "Имя",
    delete_confirm_phrase: "удалить мой аккаунт",
    legal_agree_prefix: "Создавая аккаунт, вы соглашаетесь с нашими",
    and_word: "и",
    external_link_warning:
      "Вы собираетесь покинуть Aster и перейти на внешний сайт. Открывайте эту ссылку, только если доверяете этому сайту.",
    dont_show_warning_again: "Больше не показывать это предупреждение",
    unknown_label: "Неизвестно",
    n_hours: "{{ count }} ч.",
    one_day: "1 день",
    vault_locked: "Хранилище заблокировано",
    unlock_vault_to_view: "Разблокируйте хранилище, чтобы просмотреть контакты",
    delete_contact_confirm:
      "Удалить этот контакт навсегда? Это действие нельзя отменить.",
    delete_contacts_confirm:
      "Удалить этот контакт навсегда? Это действие нельзя отменить.",
    this_contact: "этот контакт",
    all_done: "Готово",
    continue_label: "Продолжить",
    send_invite_via_email: "Отправить приглашение по email",
    copy_invite_link: "Скопировать ссылку-приглашение",
    share_on_social: "Поделиться в соцсетях",
    check_out_aster_mail:
      "Попробуйте Aster Mail, удобный способ управлять почтой.",
    n_lines: "{{ count }} строк",
    n_lines_one: "{{ count }} строка",
    n_lines_few: "{{ count }} строки",
    hide_details: "Скрыть детали",
    show_details: "Показать детали",
    not_phishing: "Не фишинг",
    auth_fail_banner_title: "Отправителя не удалось подтвердить.",
    auth_fail_banner_body:
      "Aster не удалось подтвердить, что письмо пришло с указанного адреса, и оно может быть подделкой. Прежде чем открывать ссылки или вложения, проверьте отправителя другим способом. Учётная запись при этом не затронута.",
    shipment_update: "Обновление по доставке",
    track_package: "Отследить посылку",
    tracking_number: "Номер отслеживания",
    estimated_delivery: "Ожидаемая доставка",
    view_blocked_content_details:
      "Просмотреть детали заблокированного содержимого",
    n_images: "{{ count }} изображений",
    n_items: "{{ count }} элементов",
    n_items_one: "{{ count }} элемент",
    n_items_few: "{{ count }} элемента",
    ctrl_click_to_open: "Ctrl+клик, чтобы открыть",
    user_id_label: "ID пользователя",
    platform_label: "Платформа",
    viewport_label: "Видимая область",
    screen_label: "Экран",
    user_agent_label: "User-Agent",
    cc_bcc_label: "Копия/СК",
    secured_by_aster_mail: "Защищено",
    press_shortcut_to_send: "Нажмите ⌘+Enter для отправки",
    session_expired_sign_in: "Этот сеанс завершён. Войдите снова в целях безопасности.",
    signed_out_inactivity:
      "Вы вышли из системы после периода бездействия для защиты учётной записи. Войдите снова, чтобы продолжить.",
    emails_snoozed: "Письма отложены",
    emails_will_reappear: "{{count}} письмо(а) снова появятся {{time}}",
    snoozing_emails: "Откладываем письма...",
    no_senders_with_multiple_emails: "Нет отправителей с несколькими письмами",
    count_emails: "{{count}} писем",
    snooze_until: "Отложить до",
    select_destination_folder: "Выберите папку назначения",
    no_folders_available: "Нет доступных папок",
    submitting: "Отправка...",
    suspended_alert: "Эта учётная запись использовалась с нарушением {terms}.",
    suspended_alert_terms: "Условий использования Aster",
    suspended_since_with_deletion:
      "Эта учётная запись недоступна с {date}. Начиная с {deletion_date}, она может быть удалена.",
    suspended_since: "Эта учётная запись недоступна с {date}.",
    suspended_reason_bulk_email:
      "С этого аккаунта отправлялись нежелательные массовые письма.",
    suspended_reason_impersonation:
      "Этот аккаунт использовался, чтобы выдавать себя за другого человека или компанию либо вводить людей в заблуждение.",
    suspended_reason_too_many_accounts:
      "Этот аккаунт превышает количество аккаунтов, разрешенное для одного человека.",
    suspended_title: "Эта учётная запись приостановлена",
    suspended_appeal_hint:
      "Если вы считаете, что это ошибка, вы можете подать апелляцию. Aster рассматривает каждую апелляцию и отвечает по электронной почте.",
    suspended_download_hint:
      "Вы по-прежнему можете скачать копию своих данных. Ваша почта расшифровывается только на этом устройстве, поэтому никто другой не сможет прочитать экспорт.",
    suspended_download: "Скачать свои данные",
    suspended_start_appeal: "Подать апелляцию",
    suspended_limited_access:
      "Пока эта учетная запись заблокирована, вы можете подать апелляцию, скачать свои данные или выйти.",
    settings_disabled_suspended:
      "Настройки отключены, пока учётная запись приостановлена. Чтобы подать апелляцию или узнать подробности, напишите на hello@aster.me.",
    new_email_body: "У вас новое письмо",
    new_emails_body_one: "У вас {{count}} новое письмо",
    new_emails_body: "У вас {{count}} новых писем",
    new_emails_body_other: "У вас {{count}} новых писем",
    create_ghost_alias: "Создать призрачный псевдоним",
    hide_real_address_expiry: "Скрыть ваш настоящий адрес (срок {{days}}д)",
    sender_group_primary: "Основной",
    sender_group_aliases: "Псевдонимы",
    sender_group_custom_domains: "Свои домены",
    sender_group_external: "Внешние аккаунты",
    sender_group_ghost: "Призрак",
    sender_search_or_type: "Найдите или введите новый адрес",
    sender_group_new_address: "Новый адрес",
    sender_invalid_typed_address:
      "Введите действительный адрес на домене {{domain}}",
    sender_type_alias: "Псевдоним",
    sender_type_domain: "Домен",
    sender_type_external: "Внешний",
    sender_type_ghost: "Призрак",
    recovery_email_label: "Email для восстановления",
    check_spam_folder_note:
      "Не получили письмо? Проверьте папку «Спам». Ссылка действует 24 часа.",
    job_title_at_company: "{{ job_title }} в {{ company }}",
    export_all_contacts: "Экспортировать все контакты",
    export_filtered_count: "Экспортировать отфильтрованные ({{ count }})",
    no_contacts_yet: "Контактов пока нет",
    add_contacts_quick_email_hint:
      "Добавьте контакты, чтобы быстро писать людям, с которыми часто общаетесь",
    no_contacts_match: "Нет контактов по запросу «{{ query }}»",
    contact_count_one: "{{count}} контакт",
    contact_count_other: "{{count}} контакта",
    n_of_n_contacts: "{{ filtered }} из {{ total }}",
    contact_groups: "Группы",
    new_group: "Новая группа",
    create_contact_group: "Создать группу",
    rename_contact_group: "Переименовать группу",
    delete_contact_group: "Удалить группу",
    contact_group_name: "Название группы",
    enter_contact_group_name: "Введите название группы",
    manage_contact_groups: "Управление группами",
    no_contact_groups_yet: "Групп пока нет",
    contact_group_name_too_long:
      "Название группы может содержать до {{ max }} символов.",
    contact_group_already_exists: "Группа с таким названием уже есть.",
    contact_group_limit_reached: "Вы можете создать до {{ max }} групп.",
    failed_to_fetch_contact_groups:
      "Не удалось загрузить группы. Повторите попытку.",
    failed_to_save_contact_group:
      "Не удалось сохранить группу. Повторите попытку.",
    failed_to_create_contact_group:
      "Не удалось создать группу. Повторите попытку.",
    failed_to_update_contact_groups: "Не удалось обновить состав группы.",
    contacts_added_to_group: "В группу добавлено контактов: {{count}}",
    contacts_added_to_group_one: "В группу добавлен {{count}} контакт",
    contacts_added_to_group_other: "В группу добавлено контактов: {{count}}",
    contacts_removed_from_group: "Из группы удалено контактов: {{count}}",
    contacts_removed_from_group_one: "Из группы удалён {{count}} контакт",
    contacts_removed_from_group_other: "Из группы удалено контактов: {{count}}",
    send_email: "Отправить email",
    folder_preview: "Предпросмотр папки",
    rename_label: "Переименовать метку",
    rename_label_description: "Введите новое имя для этой метки",
    change_label_color: "Изменить цвет метки",
    change_label_icon: "Изменить иконку метки",
    select_an_icon: "Выберите иконку",
    delete_label: "Удалить метку",
    label_permanently_deleted_warning:
      "Метка будет снята со всех писем, на которых она стоит. Это действие нельзя отменить. Сами письма останутся в учётной записи.",
    confirm_delete_label: "Вы уверены, что хотите удалить метку",
    add_another_email_count: "Добавить ещё email ({{current}}/{{max}})",
    n_messages_count: "{{count}} сообщений",
    n_messages_count_one: "{{count}} сообщение",
    n_messages_count_few: "{{count}} сообщения",
    n_messages_count_many: "{{count}} сообщений",
    n_messages_count_other: "{{count}} сообщения",
    unable_to_decrypt: "Открыть это сообщение не получилось",
    decrypt_session_expired_message:
      "Не удалось открыть это сообщение на этом устройстве. Обычно так бывает, когда сессия завершилась. Само сообщение и ключи на сервере остаются без изменений.",
    decrypt_try_sign_out:
      "Чтобы перезагрузить ключи, выйдите из учётной записи и войдите снова. Если сообщение всё равно не открывается, напишите на hello@aster.me.",
    files_protected_in_transit:
      "Эти файлы были защищены и зашифрованы при передаче.",
    file_unverified_desc:
      "Aster не может подтвердить, что этот файл не изменился после импорта.",
    files_outside_encrypted_label: "Вне зашифрованного сообщения",
    files_outside_encrypted:
      "Эти файлы не входят в зашифрованное сообщение. Открывайте их, только если доверяете отправителю.",
    allow_sender: "Добавить в список разрешённых",
    remove_from_allowlist_action: "Убрать из списка разрешённых",
    failed_to_allow_sender:
      "Не удалось добавить отправителя в список разрешённых. Попробуйте снова.",
    account_limit_reached:
      "Вы достигли лимита аккаунтов для этой сети. Если это ошибка, напишите на hello@aster.me.",
    account_suspended: "Ваш аккаунт заблокирован.",
    action_undone: "Действие отменено",
    add_display_name_placeholder: "Добавить отображаемое имя",
    adding_file_would_exceed_limit:
      "Добавление «{{name}}» превысит лимит вложений в {{size}}. Удалите файл или отправьте его в отдельном письме.",
    advanced_toolbar: "Расширенный",
    alias_avatar_removed: "Аватар псевдонима удалён",
    alias_avatar_updated: "Аватар псевдонима обновлён",
    alias_avatars_locked:
      "Пользовательские аватары доступны в платных тарифах. Обновите тарифный план, чтобы их включить.",
    alias_display_name_updated: "Отображаемое имя обновлено",
    all_short: "Все",
    and_n_more: "И ещё {{count}}...",
    auth_fail_tooltip_dkim:
      "Подпись отправителя отсутствует или не совпадает, поэтому Aster не может подтвердить, что сообщение не было изменено при передаче.",
    auth_fail_tooltip_dmarc:
      "Собственная политика этого домена предписывает отклонять подобные сообщения.",
    auth_fail_tooltip_intro:
      "Это сообщение не прошло следующие проверки отправителя:",
    auth_fail_tooltip_spf:
      "Сервер, отправивший это сообщение, не является авторизованным отправителем для домена в строке «От».",
    back_to_inbox: "Назад к входящим",
    blocked_items_count: "{{count}} элементов",
    change_alias_avatar: "Изменить фото профиля",
    click_to_add_value: "Нажмите для добавления значения...",
    contacts_deleted: "{{ count }} контакт(а/ов) удалено",
    contacts_starred: "{{ count }} контакт(а/ов) отмечено звёздочкой",
    contacts_unstarred: "Звёздочка снята с контактов: {{ count }}",
    conversations_starred_bulk: "{{count}} беседа(ы) отмечена звёздочкой",
    conversations_unstarred_bulk: "Звёздочка снята с бесед: {{count}}",
    conversations_moved_to_inbox_bulk:
      "{{count}} беседа(ы) перемещены во входящие",
    conversations_marked_as_not_spam_bulk:
      "{{count}} беседа(ы) отмечены как не спам",
    bulk_action_partially_applied:
      "Обновлено {{count}} из {{total}} бесед. Остальные не изменились.",
    bulk_action_truncated:
      "Эта операция охватила первые {{count}} писем. Запустите её снова, чтобы обработать остальные.",
    bulk_action_continues_in_background:
      "Остальные письма всё ещё обновляются в фоновом режиме.",
    custom_fields: "Пользовательские поля",
    device_revoked:
      "Это устройство было удалено из вашего аккаунта, и вы вышли из системы. Если это были не вы, немедленно измените пароль на astermail.org/security.",
    display_name_too_long:
      "Отображаемое имя превышает допустимую длину. Используйте более короткое имя.",
    draft_category: "Черновик",
    edit_display_name: "Изменить отображаемое имя",
    alias_note_updated: "Заметка обновлена",
    alias_websites_updated: "Сайты обновлены",
    failed_update_alias_websites:
      "Не удалось сохранить сайты. Попробуйте ещё раз.",
    alias_website_invalid:
      "Это не похоже на действительный адрес сайта. Попробуйте, например, example.com.",
    alias_websites_limit_reached: "Можно сохранить до 10 сайтов на псевдоним.",
    add_alias_website: "Добавить сайт",
    add_alias_website_placeholder:
      "Добавьте сайт, на котором вы зарегистрировались",
    alias_add_details: "Добавить детали",
    alias_websites_count: "{{count}} сайтов",
    remove_alias_website: "Удалить сайт",
    failed_update_alias_note: "Попробуйте снова.",
    alias_note_too_long:
      "Заметка превышает допустимую длину. Используйте более короткую заметку.",
    add_alias_note_placeholder: "Добавить заметку",
    edit_alias_note: "Изменить заметку",
    failed_save_profile_color:
      "Выбранный цвет не сохранился. Попробуйте снова.",
    failed_to_change_folder_password:
      "Пароль папки не изменился. Попробуйте снова. Старый пароль по-прежнему действует.",
    failed_to_read_named_file:
      "Не удалось прочитать «{{name}}». Попробуйте другой файл.",
    failed_to_remove_folder_password:
      "Не удалось удалить пароль папки. Попробуйте снова. Папка по-прежнему заблокирована.",
    failed_to_set_folder_password:
      "Пароль папки не сохранился. Попробуйте снова. Содержимое папки не изменилось.",
    failed_update_alias_avatar:
      "Аватар псевдонима не обновился. Попробуйте снова.",
    failed_update_alias_display_name:
      "Отображаемое имя не обновилось. Попробуйте снова.",
    file_already_attached: "«{{name}}» уже прикреплён к этому письму.",
    metadata_not_removed:
      "Не удалось удалить скрытые метаданные из {{names}}. Файл вложен без изменений.",
    file_exceeds_max_size:
      "«{{name}}» превышает лимит в {{size}} на один файл. Используйте файл меньшего размера или поделитесь ссылкой на него.",
    file_exceeds_max_size_upgradable:
      "«{{name}}» превышает лимит {{size}} на файл в вашем тарифе. Переход на более высокий тариф увеличит его до {{max_size}}.",
    folder_fallback: "папка",
    health_check_failed: "Диагностика не завершилась. Попробуйте снова.",
    image_load_failed:
      "Изображение не загрузилось. Попробуйте обновить страницу.",
    image_processing_failed:
      "Не удалось подготовить изображение. Попробуйте другой файл.",
    images_count: "{{count}} изображения",
    import_n_contacts: "Импортировать {{count}} контактов",
    import_one_contact: "Импортировать 1 контакт",
    label_fallback: "метка",
    label_system_archive: "Архив",
    label_system_drafts: "Черновики",
    label_system_inbox: "Входящие",
    label_system_sent: "Отправленные",
    label_system_spam: "Спам",
    label_system_trash: "Корзина",
    marking_as_read_count:
      "Отмечается как прочитанное {{completed}} из {{total}}...",
    message_will_be_sent_shortly:
      "Ваше сообщение будет отправлено в ближайшее время",
    more_aliases: "ещё {{count}} псевдонимов",
    n_contacts_imported: "{{ count }} контактов импортировано",
    n_contacts_imported_one: "{{ count }} контакт импортирован",
    n_contacts_imported_few: "{{ count }} контакта импортированы",
    n_more: "+{{count}} ещё",
    n_more_recipients: "+{{count}} ещё",
    no_custom_fields_yet: "Пользовательские поля ещё не определены",
    not_now: "Не сейчас",
    on_separator: "в",
    onboarding_checklist_domain_heading: "Используйте свой домен",
    onboarding_checklist_domain_badge: "Необязательно",
    onboarding_checklist_domain_get: "Купить свой домен",
    onboarding_checklist_domain_existing: "Использовать уже имеющийся домен",
    onboarding_checklist_hide_forever: "Скрыть список обучения навсегда",
    onboarding_checklist_shortcuts: "Сочетания клавиш",
    onboarding_checklist_open: "Показать список обучения",
    onboarding_checklist_close: "Закрыть список обучения",
    onboarding_checklist_task_done: "Выполнено",
    onboarding_checklist_first_email: "Отправьте первое письмо",
    recovery_reminder_title: "Добавьте способ вернуться в аккаунт",
    recovery_reminder_body:
      "Aster шифрует вашу почту вашим паролем, поэтому никто не сможет сбросить его за вас. Добавьте резервный адрес, чтобы сохранить доступ.",
    recovery_reminder_action: "Добавить резервный адрес",
    recovery_reminder_later: "Позже",
    recovery_reminder_dont_show_again: "Больше не показывать",
    recovery_email_reminder: "Напоминание о резервной почте",
    recovery_email_reminder_description:
      "Показывает напоминание на ваших устройствах, пока вы не добавите резервную почту.",
    two_factor_prompt_banner:
      "Защитите свой аккаунт с помощью двухфакторной аутентификации.",
    two_factor_prompt_action: "Включить",
    two_factor_prompt_later: "Не сейчас",
    recovery_codes_reminder_title: "Сохраните коды восстановления",
    recovery_codes_reminder_body:
      "Aster шифрует вашу почту вашим паролем, поэтому никто не сможет сбросить его за вас. Коды восстановления остаются единственным способом вернуться к зашифрованной почте.",
    recovery_codes_reminder_action: "Получить коды восстановления",
    recovery_codes_low_reminder_title:
      "У вас заканчиваются коды восстановления",
    recovery_codes_low_reminder_body:
      "Каждый код работает один раз, у вас осталось {{count}}. Получите новые коды, чтобы не потерять доступ.",
    recovery_codes_low_reminder_body_one:
      "Каждый код работает один раз, у вас остался {{count}}. Получите новые коды, чтобы не потерять доступ.",
    recovery_codes_low_reminder_action: "Получить новые коды",
    recovery_codes_refresh_title: "Получите новые коды восстановления",
    recovery_codes_refresh_body:
      "Ваши коды восстановления устарели. Получите новые коды и сохраните их в надёжном месте. После получения новых кодов старые перестанут работать.",
    recovery_phrase_migrate_title: "Перейдите на коды восстановления",
    recovery_phrase_migrate_body:
      "Фразы восстановления скоро перестанут работать. Получите коды восстановления сейчас, чтобы сохранить возможность восстановить аккаунт.",
    recovery_phrase_migrate_action: "Получить коды",
    plan_prompt_title: "У вас бесплатный тариф",
    plan_prompt_body:
      "Платные тарифы дают больше места, собственные домены и неограниченные псевдонимы.",
    plan_prompt_action: "Посмотреть тарифы",
    plan_prompt_dismiss: "Скрыть",
    onboarding_checklist_import_mail: "Импортируйте старую почту",
    onboarding_checklist_install_app: "Установите приложение",
    onboarding_checklist_recovery_method: "Добавьте способ восстановления",
    onboarding_checklist_title: "Начало работы",
    one_email: "1 письмо",
    pending_deletion_cancelling: "Отмена...",
    family_2fa_title: "Требуется двухфакторная аутентификация",
    family_2fa_body:
      "Ваш семейный тариф требует двухфакторной аутентификации. Включите её, чтобы продолжить пользоваться этой учётной записью.",
    family_2fa_action: "Включить двухфакторную аутентификацию",
    family_2fa_sign_out: "Выйти",
    pending_deletion_days:
      "Ваш аккаунт будет удалён через {{days}} дн. Отмените удаление, чтобы сохранить аккаунт и восстановить доступ к почте.",
    pending_deletion_body:
      "Ваш аккаунт запланирован к удалению. Отмените удаление, чтобы сохранить аккаунт и восстановить доступ к почте.",
    pending_deletion_sign_out: "Выйти",
    pending_deletion_error:
      "Не удалось восстановить аккаунт. Попробуйте снова.",
    pending_deletion_keep: "Сохранить мой аккаунт",
    pending_deletion_title: "Аккаунт запланирован к удалению",
    permission_denied:
      "У вас нет доступа к этому действию. Если это ошибка, обратитесь к администратору.",
    pin_preferred_sender: "Закрепить как предпочтительного отправителя",
    press_enter: "Enter",
    press_enter_to_view_all: "Нажмите Enter, чтобы увидеть все результаты",
    print_bcc: "Скр. копия:",
    print_cc: "Копия:",
    print_date: "Дата:",
    print_email_title: "Письмо",
    print_from: "От:",
    print_no_subject: "(Без темы)",
    print_to: "Кому:",
    profile: "Профиль",
    recovery_email_removed: "Резервный адрес удалён.",
    recovery_email_hidden: "Сохранён в этом аккаунте",
    recovery_email_delivery_description:
      "Чтобы получать на этот адрес письма о сбросе пароля и об аккаунте, Aster Mail должен хранить на сервере его читаемую копию.",
    recovery_email_delivery_allow: "Разрешить письма для восстановления",
    recovery_email_delivery_allowed:
      "Письма для восстановления включены для этого адреса.",
    recovery_email_delivery_failed:
      "Не удалось включить письма для восстановления. Повторите попытку.",
    recovery_pdf_account: "Аккаунт:",
    recovery_pdf_code_used_once:
      "Каждый код можно использовать только один раз.",
    recovery_pdf_footer: "Aster Mail - Сквозное шифрование",
    recovery_pdf_generated: "Создано:",
    recovery_pdf_important_warning: "Важно",
    recovery_pdf_keep_safe: "ХРАНИТЕ ЭТОТ ДОКУМЕНТ В БЕЗОПАСНОСТИ",
    recovery_pdf_no_digital:
      "НЕ храните в цифровом виде и не передавайте никому",
    recovery_pdf_store_secure:
      "Храните этот документ в безопасном месте (сейф, банковская ячейка)",
    recovery_pdf_title: "Коды восстановления Aster",
    recovery_pdf_unrecoverable:
      "Без этих кодов никто не сможет восстановить доступ к вашему аккаунту, если вы забудете пароль, и ваша зашифрованная почта будет безвозвратно утеряна.",
    recovery_pdf_used: "Использован",
    recovery_pdf_your_codes: "Ваши коды восстановления",
    recovery_text_code_used_on: "Код {{ number }} использован: ____________",
    recovery_text_keep_safe: "ХРАНИТЕ ЭТОТ ФАЙЛ В БЕЗОПАСНОСТИ",
    recovery_text_mark_used: "Отмечайте использованные коды:",
    recovery_text_no_share: "НЕ передавайте никому",
    recovery_text_store_secure: "Храните этот файл в безопасном месте",
    recovery_text_title: "КОДЫ ВОССТАНОВЛЕНИЯ Aster",
    recovery_text_unrecoverable:
      "Без этих кодов никто не сможет восстановить доступ к вашему аккаунту, если вы забудете пароль.",
    recovery_text_your_codes: "ВАШИ КОДЫ ВОССТАНОВЛЕНИЯ:",
    remove_alias_avatar: "Удалить фото профиля",
    remove_recovery_email: "Удалить резервный адрес",
    step_up_description:
      "В целях безопасности подтвердите пароль, чтобы продолжить.",
    step_up_error: "Неверный пароль или код подтверждения. Попробуйте ещё раз.",
    step_up_key_needs_browser:
      "Настольное приложение не может использовать ключи безопасности и ключи доступа. Чтобы внести это изменение, откройте Aster в браузере.",
    step_up_security_key_hint:
      "После ввода пароля вам нужно будет подтвердить личность с помощью ключа безопасности.",
    security_key_add_step_up_hint:
      "После ввода пароля подтвердите личность ключом безопасности, который уже добавлен в ваш аккаунт. Новый ключ вы добавите на следующем шаге.",
    security_key_add_ready:
      "Подключите ключ безопасности, который хотите добавить, затем выберите Продолжить.",
    security_key_confirmation_expired:
      "Срок действия подтверждения истёк. Подтвердите пароль ещё раз, чтобы продолжить.",
    security_key_error_canceled:
      "Запрос к ключу безопасности отменён. Повторите попытку, когда будете готовы.",
    security_key_error_timed_out:
      "Время ожидания ключа безопасности истекло. Повторите попытку и коснитесь ключа, когда браузер попросит об этом.",
    security_key_error_already_registered:
      "Этот ключ безопасности уже добавлен в ваш аккаунт. Используйте другой ключ.",
    security_key_error_not_supported:
      "Ключи безопасности недоступны в этом браузере или на этой странице. Попробуйте другой браузер.",
    security_key_error_needs_pin:
      "Этот ключ безопасности не может выполнить запрос. Если у ключа нет PIN-кода, задайте его и повторите попытку.",
    security_key_error_not_recognized:
      "Aster не удалось проверить ключ безопасности, который уже добавлен в ваш аккаунт. Подключите уже добавленный ключ, а не новый, и повторите попытку.",
    security_key_error_failed:
      "При работе с ключом безопасности произошла ошибка. Повторите попытку.",
    save_recovery_codes_dialog: "Сохранить коды восстановления",
    save_recovery_codes_title: "Коды восстановления Aster Mail",
    scanning_mailbox: "Сканирование почтового ящика...",
    scheduled_category: "Запланировано",
    search_failed_try_again:
      "Поиск не завершился. Попробуйте ещё раз через минуту.",
    search_load_failed_try_again:
      "Не удалось загрузить письма для поиска. Попробуйте снова. Ваша почта в безопасности.",
    select_label: "Выбрать",
    select_none: "Нет",
    select_read: "Прочитанные",
    select_starred: "Отмеченные",
    select_unread: "Непрочитанные",
    select_unstarred: "Без отметки",
    sender_invalid: "Подпись отправителя не совпала",
    sender_invalid_desc:
      "Это сообщение подписано, но подпись не совпадает с опубликованным ключом отправителя. Оно могло быть изменено или отправлено другим лицом. Прежде чем предпринимать что-либо важное, подтвердите это по другому каналу.",
    sender_invalid_short: "Подпись не совпадает",
    sender_no_keys: "Не удалось проверить личность отправителя",
    sender_no_keys_desc:
      "Не удалось найти данные об отправителе, поэтому Aster не может подтвердить, что сообщение от него. Будьте осторожны с конфиденциальной информацией в нём.",
    sender_unsigned: "Отправитель не подписал это письмо",
    sender_unsigned_desc:
      "Это сообщение не подписано, поэтому Aster не может подтвердить, что оно от этого отправителя. Будьте осторожны с конфиденциальной информацией в нём.",
    sender_signed: "Подписано",
    sender_signed_desc:
      "Это сообщение подписано опубликованным ключом отправителя. Aster не может подтвердить, что подпись охватывает тему, имя отправителя, получателей или дату.",
    sender_verified: "Отправитель подтверждён",
    sender_verified_desc:
      "Подпись этого сообщения совпадает с опубликованным ключом отправителя.",
    sending_in_seconds: "Отправка через {{seconds}} сек...",
    sending_in_one_second: "Отправка через 1 секунду...",
    simple_toolbar: "Простой",
    star_selected: "Отметить звёздочкой",
    stop: "Стоп",
    switch_to_advanced: "Перейти к расширенному",
    switch_to_simple: "Перейти к простому",
    time_days_short: "д",
    time_hours_short: "ч",
    time_minutes_short: "м",
    time_seconds_short: "с",
    to_recipient: "кому",
    trash_empty_failed:
      "Не удалось очистить корзину. Попробуйте ещё раз через минуту. Ничего не удалено.",
    uncategorized: "Без категории",
    unknown_error: "Что-то пошло не так. Попробуйте снова.",
    unknown_merchant: "Неизвестный продавец",
    unsaved_changes_title: "Отменить изменения?",
    unsaved_changes_body:
      "Введённые данные не сохранены. Если закрыть форму сейчас, они будут удалены.",
    unknown_sender: "Неизвестный",
    unlock_with_biometry: "Разблокировать: {{name}}",
    unpin_preferred_sender: "Открепить предпочтительного отправителя",
    use_biometry_to_unlock: "Для разблокировки используйте: {{name}}",
    wkd_encrypted_description:
      "Зашифровано с использованием опубликованного публичного ключа получателя.",
    x_of_y: "{{ current }} из {{ total }}",
    yourname_placeholder: "вашеимя",
    or: "или",
    help: "Справка",
    go_to_inbox: "Перейти во входящие",
    removing: "Удаление...",
    upgrade_tooltip: "Больше места, псевдонимов и собственных доменов",
    dns_host_leave_blank: "Оставьте пустым",
    dns_host_provider_hint:
      "{{provider}} использует такой формат для поля хоста. Скопируйте его точно.",
    dns_host_zone_hint:
      "Это имя хоста указано относительно {{zone}}, домена, в котором вы управляете записями DNS.",
    dns_full_record_name: "Полное имя записи",
    purchase_congrats_title: "Поздравляем",
    recipient_key_outdated: "Ключ получателя устарел",
    recipient_key_outdated_desc:
      "Опубликованный ключ этого получателя истёк или недействителен, поэтому сквозное шифрование невозможно. Письмо будет защищено только при передаче.",
    post_quantum_unavailable_title: "Отправить без постквантового шифрования?",
    post_quantum_send_anyway: "Всё равно отправить",
    key_trust_change_title: "Ключ шифрования изменился",
    key_trust_change_message:
      "Ключ шифрования для {{recipients}} изменился со времени последнего запроса. Перед отправкой сверьте новый отпечаток с получателем по другому каналу.",
    key_trust_change_detail: "{{email}}: было {{prior}}, стало {{current}}.",
    key_trust_unreadable_message:
      "Сохранённый ключ шифрования для {{recipients}} не удаётся прочитать на этом устройстве. Перед отправкой сверьте текущий отпечаток с получателем по другому каналу.",
    key_trust_unreadable_detail: "{{email}}: стало {{current}}.",
    key_trust_own_message:
      "Ключ шифрования для вашего адреса {{recipients}} изменился. Если вы не сбрасывали ключи и не настраивали новое устройство, не доверяйте новому ключу.",
    key_trust_change_confirm: "Доверять новому ключу",
    key_trust_missing_title: "Ключ шифрования не найден",
    key_trust_missing_message:
      "На этом устройстве был сохранён ключ шифрования для {{recipients}}, но сейчас ключ недоступен. Если вы продолжите, это сообщение будет отправлено без сквозного шифрования. Перед отправкой уточните это у получателя по другому каналу.",
    key_trust_missing_detail: "{{email}}: был {{prior}}.",
    key_trust_missing_unreadable_detail:
      "{{email}}: сохранённый ключ не удаётся прочитать.",
    key_trust_missing_confirm: "Отправить без шифрования",
    key_trust_external_title: "Отправить без сквозного шифрования?",
    key_trust_external_message:
      "На этом устройстве есть запись о сквозном шифровании для {{recipients}}, но сервер теперь сообщает, что адрес находится вне Aster. Если вы продолжите, это сообщение будет отправлено без сквозного шифрования, и сервер сможет его прочитать. Перед отправкой уточните это у получателя по другому каналу.",
    key_trust_account_key_detail:
      "{{email}} ключ аккаунта: был {{prior}}, теперь {{current}}.",
    key_trust_identity_key_detail:
      "{{email}} ключ идентификации: был {{prior}}, теперь {{current}}.",
    key_trust_account_key_new_detail:
      "{{email}} ключ аккаунта: теперь {{current}}, ранее не подтвержден.",
    key_trust_identity_key_new_detail:
      "{{email}} ключ идентификации: теперь {{current}}, ранее не подтвержден.",
    key_trust_unconfirmed_title: "Ключ шифрования не подтвержден",
    key_trust_unconfirmed_message:
      "На этом устройстве не подтвержден ключ шифрования для {{recipients}}. Прежде чем продолжить, сверьте отпечаток с этим человеком другим способом.",
    key_trust_unconfirmed_detail:
      "Текущий отпечаток для {{email}}: {{current}}.",
    key_trust_undated_detail:
      "Дату подписи нового ключа для {{email}} не удается подтвердить, а у ключа, сохраненного вами ранее, она была.",
    key_trust_unconfirmed_confirm: "Доверять ключу",
    post_quantum_downgrade_title:
      "Отправить без ожидаемых постквантовых ключей?",
    post_quantum_downgrade_message:
      "{{recipients}} публикует постквантовые ключи, но Aster не нашёл ни одного, который можно подтвердить для этого сообщения. Причиной может быть сбой сервера или подмена при запросе ключей. Чтобы сохранить постквантовую защиту, отмените отправку и повторите попытку позже.",
    post_quantum_unverified_message:
      "Aster не смог подтвердить постквантовые ключи для {{recipients}}, поэтому письмо может использовать только обычное сквозное шифрование. Повторите попытку чуть позже или попросите получателя открыть Aster, чтобы заново опубликовать ключи.",
    post_quantum_unavailable_message:
      "{{recipients}} ещё не опубликовал постквантовые ключи, поэтому письмо может использовать только обычное сквозное шифрование. Попросите его открыть Aster или обновить приложение.",
    too_many_attachments:
      "Максимальное число вложений в одном письме: {{count}}. Остальные отправьте отдельным письмом.",
    more_folders_one: "ещё {{count}} папка",
    more_folders_few: "ещё {{count}} папки",
    more_folders_many: "ещё {{count}} папок",
    more_folders_other: "ещё {{count}} папки",
    more_labels_one: "ещё {{count}} ярлык",
    more_labels_few: "ещё {{count}} ярлыка",
    more_labels_many: "ещё {{count}} ярлыков",
    more_labels_other: "ещё {{count}} ярлыка",
    more_aliases_one: "ещё {{count}} псевдоним",
    more_aliases_few: "ещё {{count}} псевдонима",
    more_aliases_many: "ещё {{count}} псевдонимов",
    more_aliases_other: "ещё {{count}} псевдонима",
    in_x_minutes_one: "Через {{count}} минуту",
    in_x_minutes_few: "Через {{count}} минуты",
    in_x_minutes_many: "Через {{count}} минут",
    in_x_minutes_other: "Через {{count}} минуты",
    minutes_remaining_one: "Осталась {{count}} минута",
    minutes_remaining_few: "Осталось {{count}} минуты",
    minutes_remaining_many: "Осталось {{count}} минут",
    minutes_remaining_other: "Осталось {{count}} минуты",
    hours_remaining_one: "Осталась {{count}} час",
    hours_remaining_few: "Осталось {{count}} часа",
    hours_remaining_many: "Осталось {{count}} часов",
    hours_remaining_other: "Осталось {{count}} часа",
    days_remaining_one: "Осталась {{count}} день",
    days_remaining_few: "Осталось {{count}} дня",
    days_remaining_many: "Осталось {{count}} дней",
    days_remaining_other: "Осталось {{count}} дня",
    weeks_remaining_one: "Осталась {{count}} неделя",
    weeks_remaining_few: "Осталось {{count}} недели",
    weeks_remaining_many: "Осталось {{count}} недель",
    weeks_remaining_other: "Осталось {{count}} недели",
    minutes_ago_long_one: "{{count}} минута назад",
    minutes_ago_long_few: "{{count}} минуты назад",
    minutes_ago_long_many: "{{count}} минут назад",
    minutes_ago_long_other: "{{count}} минуты назад",
    hours_ago_long_one: "{{count}} час назад",
    hours_ago_long_few: "{{count}} часа назад",
    hours_ago_long_many: "{{count}} часов назад",
    hours_ago_long_other: "{{count}} часа назад",
    days_ago_long_one: "{{count}} день назад",
    days_ago_long_few: "{{count}} дня назад",
    days_ago_long_many: "{{count}} дней назад",
    days_ago_long_other: "{{count}} дня назад",
    weeks_ago_long_one: "{{count}} неделя назад",
    weeks_ago_long_few: "{{count}} недели назад",
    weeks_ago_long_many: "{{count}} недель назад",
    weeks_ago_long_other: "{{count}} недели назад",
    months_ago_long_one: "{{count}} месяц назад",
    months_ago_long_few: "{{count}} месяца назад",
    months_ago_long_many: "{{count}} месяцев назад",
    months_ago_long_other: "{{count}} месяца назад",
    emails_marked_as_read_one: "{{count}} письмо помечено как прочитанное",
    emails_marked_as_read_few: "{{count}} письма помечены как прочитанные",
    emails_marked_as_read_many: "{{count}} писем помечены как прочитанные",
    emails_marked_as_read_other: "{{count}} письма помечены как прочитанные",
    emails_archived_one: "{{count}} письмо архивировано",
    emails_archived_few: "{{count}} письма архивированы",
    emails_archived_many: "{{count}} писем архивированы",
    emails_archived_other: "{{count}} письма архивированы",
    emails_moved_to_trash_one: "{{count}} письмо перемещено в корзину",
    emails_moved_to_trash_few: "{{count}} письма перемещены в корзину",
    emails_moved_to_trash_many: "{{count}} писем перемещены в корзину",
    emails_moved_to_trash_other: "{{count}} письма перемещены в корзину",
    emails_starred_one: "{{count}} письмо отмечено звёздочкой",
    emails_starred_few: "{{count}} письма отмечены звёздочкой",
    emails_starred_many: "{{count}} писем отмечены звёздочкой",
    emails_starred_other: "{{count}} письма отмечены звёздочкой",
    emails_unstarred_one: "{{count}} письмо без звёздочки",
    emails_unstarred_few: "{{count}} письма без звёздочки",
    emails_unstarred_many: "{{count}} писем без звёздочки",
    emails_unstarred_other: "{{count}} письма без звёздочки",
    emails_permanently_deleted_one: "{{count}} письмо удалено навсегда",
    emails_permanently_deleted_few: "{{count}} письма удалены навсегда",
    emails_permanently_deleted_many: "{{count}} писем удалены навсегда",
    emails_permanently_deleted_other: "{{count}} письма удалены навсегда",
    emails_snoozed_until_one: "{{count}} письмо отложено до {{time}}",
    emails_snoozed_until_few: "{{count}} письма отложены до {{time}}",
    emails_snoozed_until_many: "{{count}} писем отложены до {{time}}",
    emails_snoozed_until_other: "{{count}} письма отложены до {{time}}",
    emails_added_to_folder_one: "{{count}} письмо добавлено в {{folder}}",
    emails_added_to_folder_few: "{{count}} письма добавлены в {{folder}}",
    emails_added_to_folder_many: "{{count}} писем добавлены в {{folder}}",
    emails_added_to_folder_other: "{{count}} письма добавлены в {{folder}}",
    emails_will_reappear_one: "{{count}} письмо появится снова {{time}}",
    emails_will_reappear_few: "{{count}} письма появятся снова {{time}}",
    emails_will_reappear_many: "{{count}} писем появятся снова {{time}}",
    emails_will_reappear_other: "{{count}} письма появятся снова {{time}}",
    drafts_deleted_one: "{{count}} черновик удалён навсегда",
    drafts_deleted_few: "{{count}} черновика удалены навсегда",
    drafts_deleted_many: "{{count}} черновиков удалены навсегда",
    drafts_deleted_other: "{{count}} черновика удалены навсегда",
    spam_emails_moved_to_trash_one:
      "{{count}} спам-письмо перемещено в корзину",
    spam_emails_moved_to_trash_few:
      "{{count}} спам-письма перемещены в корзину",
    spam_emails_moved_to_trash_many:
      "{{count}} спам-писем перемещены в корзину",
    spam_emails_moved_to_trash_other:
      "{{count}} спам-письма перемещены в корзину",
    spam_emails_permanently_deleted_one:
      "{{count}} спам-письмо удалено навсегда",
    spam_emails_permanently_deleted_few:
      "{{count}} спам-письма удалены навсегда",
    spam_emails_permanently_deleted_many:
      "{{count}} спам-писем удалены навсегда",
    spam_emails_permanently_deleted_other:
      "{{count}} спам-письма удалены навсегда",
    newsletters_archived_one: "{{count}} рассылка архивирована",
    newsletters_archived_few: "{{count}} рассылки архивированы",
    newsletters_archived_many: "{{count}} рассылок архивированы",
    newsletters_archived_other: "{{count}} рассылки архивированы",
    conversations_marked_as_spam_bulk_one: "{{count}} беседа помечена как спам",
    conversations_restored_bulk_one: "{{count}} беседа восстановлена",
    conversations_snoozed_bulk_one: "{{count}} беседа отложена",
    conversations_marked_as_read_bulk_one:
      "{{count}} беседа помечена как прочитанная",
    conversations_marked_as_unread_bulk_one:
      "{{count}} беседа помечена как непрочитанная",
    conversations_starred_bulk_one: "{{count}} беседа отмечена звёздочкой",
    conversations_unstarred_bulk_one: "{{count}} беседа без звёздочки",
    conversations_moved_to_inbox_bulk_one:
      "{{count}} беседа перемещена во входящие",
    conversations_marked_as_not_spam_bulk_one:
      "{{count}} беседа помечена как не спам",
    conversations_removed_from_folder_one:
      "{{count}} беседа удалена из {{folder}}",
    conversations_moved_to_folder_one:
      "{{count}} беседа перемещена в {{folder}}",
    conversations_removed_label_one: "{{count}} беседа: ярлык {{label}} удалён",
    conversations_added_label_one: "{{count}} беседа: ярлык {{label}} добавлен",
    conversations_marked_as_spam_bulk_few: "{{count}} беседы помечены как спам",
    conversations_restored_bulk_few: "{{count}} беседы восстановлены",
    conversations_snoozed_bulk_few: "{{count}} беседы отложены",
    conversations_marked_as_read_bulk_few:
      "{{count}} беседы помечены как прочитанные",
    conversations_marked_as_unread_bulk_few:
      "{{count}} беседы помечены как непрочитанные",
    conversations_starred_bulk_few: "{{count}} беседы отмечены звёздочкой",
    conversations_unstarred_bulk_few: "{{count}} беседы без звёздочки",
    conversations_moved_to_inbox_bulk_few:
      "{{count}} беседы перемещены во входящие",
    conversations_marked_as_not_spam_bulk_few:
      "{{count}} беседы помечены как не спам",
    conversations_removed_from_folder_few:
      "{{count}} беседы удалены из {{folder}}",
    conversations_moved_to_folder_few:
      "{{count}} беседы перемещены в {{folder}}",
    conversations_removed_label_few: "{{count}} беседы: ярлык {{label}} удалён",
    conversations_added_label_few: "{{count}} беседы: ярлык {{label}} добавлен",
    conversations_marked_as_spam_bulk_many: "{{count}} бесед помечены как спам",
    conversations_restored_bulk_many: "{{count}} бесед восстановлены",
    conversations_snoozed_bulk_many: "{{count}} бесед отложены",
    conversations_marked_as_read_bulk_many:
      "{{count}} бесед помечены как прочитанные",
    conversations_marked_as_unread_bulk_many:
      "{{count}} бесед помечены как непрочитанные",
    conversations_starred_bulk_many: "{{count}} бесед отмечены звёздочкой",
    conversations_unstarred_bulk_many: "{{count}} бесед без звёздочки",
    conversations_moved_to_inbox_bulk_many:
      "{{count}} бесед перемещены во входящие",
    conversations_marked_as_not_spam_bulk_many:
      "{{count}} бесед помечены как не спам",
    conversations_removed_from_folder_many:
      "{{count}} бесед удалены из {{folder}}",
    conversations_moved_to_folder_many:
      "{{count}} бесед перемещены в {{folder}}",
    conversations_removed_label_many: "{{count}} бесед: ярлык {{label}} удалён",
    conversations_added_label_many: "{{count}} бесед: ярлык {{label}} добавлен",
    conversations_marked_as_spam_bulk_other:
      "{{count}} беседы помечены как спам",
    conversations_restored_bulk_other: "{{count}} беседы восстановлены",
    conversations_snoozed_bulk_other: "{{count}} беседы отложены",
    conversations_marked_as_read_bulk_other:
      "{{count}} беседы помечены как прочитанные",
    conversations_marked_as_unread_bulk_other:
      "{{count}} беседы помечены как непрочитанные",
    conversations_starred_bulk_other: "{{count}} беседы отмечены звёздочкой",
    conversations_unstarred_bulk_other: "{{count}} беседы без звёздочки",
    conversations_moved_to_inbox_bulk_other:
      "{{count}} беседы перемещены во входящие",
    conversations_marked_as_not_spam_bulk_other:
      "{{count}} беседы помечены как не спам",
    conversations_removed_from_folder_other:
      "{{count}} беседы удалены из {{folder}}",
    conversations_moved_to_folder_other:
      "{{count}} беседы перемещены в {{folder}}",
    conversations_removed_label_other:
      "{{count}} беседы: ярлык {{label}} удалён",
    conversations_added_label_other:
      "{{count}} беседы: ярлык {{label}} добавлен",
    contacts_deleted_one: "{{count}} контакт удалён",
    contacts_deleted_few: "{{count}} контакта удалены",
    contacts_deleted_many: "{{count}} контактов удалены",
    contacts_deleted_other: "{{count}} контакта удалены",
    contacts_starred_one: "{{count}} контакт отмечен звёздочкой",
    contacts_starred_few: "{{count}} контакта отмечены звёздочкой",
    contacts_starred_many: "{{count}} контактов отмечены звёздочкой",
    contacts_starred_other: "{{count}} контакта отмечены звёздочкой",
    contacts_unstarred_one: "Звёздочка снята с {{count}} контакта",
    contacts_unstarred_few: "Звёздочка снята с {{count}} контактов",
    contacts_unstarred_many: "Звёздочка снята с {{count}} контактов",
    contacts_unstarred_other: "Звёздочка снята с {{count}} контактов",
    taps_to_developer_mode_one:
      "Осталось {{count}} нажатие до режима разработчика",
    taps_to_developer_mode_few:
      "Осталось {{count}} нажатия до режима разработчика",
    taps_to_developer_mode_many:
      "Осталось {{count}} нажатий до режима разработчика",
    taps_to_developer_mode_other:
      "Осталось {{count}} нажатия до режима разработчика",
    delete_contacts_confirmation_one:
      "Удалить {{count}} контакт? Это действие нельзя отменить.",
    delete_contacts_confirmation_few:
      "Удалить {{count}} контакта? Это действие нельзя отменить.",
    delete_contacts_confirmation_many:
      "Удалить {{count}} контактов? Это действие нельзя отменить.",
    delete_contacts_confirmation_other:
      "Удалить {{count}} контакта? Это действие нельзя отменить.",
    sender_count_one: "{{count}} отправителя",
    sender_count_few: "{{count}} отправителей",
    sender_count_many: "{{count}} отправителей",
    sender_count_other: "{{count}} отправителей",
    email_count_one: "{{count}} письмо",
    email_count_few: "{{count}} письма",
    email_count_many: "{{count}} писем",
    email_count_other: "{{count}} письма",
    file_count_one: "{{count}} файл",
    file_count_few: "{{count}} файла",
    file_count_many: "{{count}} файлов",
    file_count_other: "{{count}} файла",
    emails_from_senders_archived_one:
      "Архивировано {{count}} письмо от {{senders}}",
    emails_from_senders_archived_few:
      "Архивировано {{count}} письма от {{senders}}",
    emails_from_senders_archived_many:
      "Архивировано {{count}} писем от {{senders}}",
    emails_from_senders_archived_other:
      "Архивировано {{count}} письма от {{senders}}",
    emails_from_senders_deleted_one: "Удалено {{count}} письмо от {{senders}}",
    emails_from_senders_deleted_few: "Удалено {{count}} письма от {{senders}}",
    emails_from_senders_deleted_many: "Удалено {{count}} писем от {{senders}}",
    emails_from_senders_deleted_other:
      "Удалено {{count}} письма от {{senders}}",
    app_lock_attempts_remaining_one: "Осталась {{count}} попытка",
    app_lock_attempts_remaining_few: "Осталось {{count}} попытки",
    app_lock_attempts_remaining_many: "Осталось {{count}} попыток",
    app_lock_attempts_remaining_other: "Осталось {{count}} попытки",
    sender_count: "{{count}} отправителей",
    email_count: "{{count}} письма",
    file_count: "{{count}} файла",
    images_count_one: "{{count}} изображение",
    images_count_few: "{{count}} изображения",
    images_count_many: "{{count}} изображений",
    images_count_other: "{{count}} изображения",
    contact_count_few: "{{count}} контакта",
    contact_count_many: "{{count}} контактов",
    contact_count: "{{count}} контакта",
    tray_show: "Показать Aster Mail",
    tray_quit: "Выйти",
    tray_troubleshooting: "Проблемы с отображением (пустое или чёрное окно)",
    tray_compat_on:
      "Включить режим совместимости и перезапустить (остаётся включённым)",
    tray_compat_off:
      "Включить аппаратное ускорение и перезапустить (по умолчанию)",
    tray_display_reset: "Очистить кеш отображения и перезапустить",
    push_new_message: "У вас новое сообщение",
    new_reaction_body: "У вас новая реакция",
    too_many_recipients_in_field:
      "В каждом из полей Кому, Копия и Скрытая копия может быть не более {{max}} адресов. Чтобы отправить это письмо, перенесите часть адресов во второе письмо.",
    too_many_recipients_in_message:
      "В одном письме может быть не более {{max}} адресов в полях Кому, Копия и Скрытая копия. Разделите список на несколько писем.",
    credit_balance_changed:
      "Баланс кредитов изменился, пока была открыта страница оплаты. Закройте оплату и начните заново, чтобы применить текущий баланс.",
    checking_for_keys: "Поиск ключей",
    contact_encryption_info:
      "Когда контакт публикует проверенный открытый ключ, Aster автоматически шифрует отправляемые ему сообщения.",
    contact_moved_to_trash: "Контакт перемещен в корзину",
    contacts_in_trash_notice:
      "Контакты в корзине удаляются безвозвратно через 30 дней.",
    delete_group_confirmation:
      "При удалении группы «{{name}}» исчезает сама группа. Контакты из нее остаются в адресной книге.",
    deselect_contact: "Снять выбор с контакта",
    discard_new_contact_message:
      "Начатый контакт еще не сохранен. Если сейчас открыть другой контакт, он будет потерян.",
    export_selection_vcf: "Экспортировать в vCard",
    export_selection_csv: "Экспортировать в CSV",
    export_selection: "Экспортировать выбранное",
    failed_to_remove_from_group: "Не удалось удалить контакт из группы.",
    group_empty_hint:
      "Чтобы наполнить эту группу, выберите контакты на вкладке «Контакты» и нажмите «Добавить в группу».",
    group_modal_description:
      "Создавайте группы, чтобы писать нескольким контактам сразу.",
    import_clear_all: "Очистить все",
    import_select_all: "Выбрать все",
    merge_contacts_hint:
      "Выберите, какие данные оставить. Остальные контакты попадут в корзину.",
    merge_keeps_this: "Оставлено",
    merged_contact_preview: "Объединенный контакт",
    no_contact_details:
      "У этого контакта пока нет данных. Нажмите «Изменить», чтобы добавить их.",
    no_groups_match: "Ни одна группа не подходит под запрос",
    open_contacts: "Открыть контакты",
    preview_contact: "Предпросмотр контакта",
    remove_from_group: "Удалить из группы",
    removed_from_group: "Удалено из группы",
    share_contact_via_email: "Вложить в новое письмо",
    share_contact_device: "Поделиться в другом приложении",
    biometry_fingerprint: "отпечаток пальца",
    biometry_face_recognition: "распознавание лица",
    biometry_iris: "сканирование радужки",
    biometry_generic: "биометрия",
    share_via: "Поделиться через",
    zip_archive: "ZIP-архив",
  },
  settings: {
    referral_load_failed: "Не удалось загрузить сведения о приглашении.",
    sandbox_off_by_setting_notice:
      "Это окно работает без песочницы, потому что её отключила переменная окружения.",
    sandbox_off_notice:
      "Это окно работает без песочницы. Чтобы включить песочницу, установите bubblewrap и перезапустите Aster Mail.",
    bill_thanks_title: "Спасибо, что поддерживаете Aster",
    bill_thanks_body:
      "Ваша поддержка помогает небольшой команде развивать Aster.",
    bill_thanks_free_title: "Спасибо, что пользуетесь Aster",
    bill_thanks_free_body:
      "Небольшая команда бережно создаёт Aster. Переходите на другой план, когда понадобится больше места, псевдонимов или собственных доменов.",
    bill_attachments: "Вложения",
    bill_dedicated_support: "Персональная поддержка",
    bill_early_access: "Ранний доступ к новым функциям",
    bill_encrypted_export: "Зашифрованный экспорт",
    bill_external_accounts: "Внешние аккаунты",
    bill_key_rotation: "Ротация ключей",
    bill_members: "Участники",
    bill_priority_support: "Приоритетная поддержка",
    bill_protected_folders: "Защищённые папки",
    bill_receipt_tracking: "Отслеживание чеков",
    bill_shared_aliases: "Общие псевдонимы",
    bill_shared_storage: "Общее хранилище",
    bill_tracker_protection: "Защита от трекеров",
    bill_action_required: "Требуется действие",
    bill_add_funds: "Пополнить баланс",
    bill_add_funds_body:
      "Баланс оплачивает продления и дополнения до списания с вашей карты.",
    bill_add_more_storage: "Добавить хранилище",
    bill_aliases: "Псевдонимы",
    bill_all_good: "Всё в порядке",
    bill_almost_at_limit: "Почти достигнут лимит",
    bill_almost_full: "Почти заполнено",
    bill_billed_monthly: "Списание каждый месяц. Отмена в любое время.",
    bill_billed_yearly: "{{total}} списывается раз в год",
    bill_bonus: "+{{amount}} бонус",
    bill_buy: "Купить",
    bill_cancels_on: "Заканчивается {{date}}",
    bill_compare_plans: "Сравнить тарифы",
    bill_credits: "Баланс",
    bill_current_plan: "Текущий тариф",
    bill_custom_domains: "Собственные домены",
    bill_family: "Семья",
    bill_history: "История платежей",
    bill_individual: "Личный",
    bill_limit_reached: "Лимит достигнут",
    bill_manage_plan: "Управлять тарифом",
    bill_of: "{{used}} из {{limit}}",
    bill_paid_until_crypto: "Оплачено до {{date}}",
    bill_pay_monthly: "Платить ежемесячно",
    bill_pay_with_card: "Оплатить картой",
    bill_pay_with_crypto: "Оплатить криптовалютой",
    bill_pay_yearly: "Платить ежегодно",
    bill_payment: "Способ оплаты",
    bill_payment_subtitle: "Карты и платёжные данные",
    bill_plans: "Тарифы",
    bill_recent_transactions: "Последние операции",
    bill_recommended: "Рекомендуем",
    bill_renew_with_crypto: "Продлить криптовалютой",
    bill_renews_on: "Продление {{date}}",
    bill_save_percent: "Экономия {{percent}} %",
    bill_status_active: "Активна",
    bill_status_canceled: "Отменена",
    bill_status_ends: "До {{date}}",
    bill_status_payment_needed: "Требуется оплата",
    bill_top_up: "Пополнить",
    bill_top_ups_unavailable: "Пополнение сейчас недоступно.",
    bill_up_to: "До {{count}}",
    bill_update_payment: "Обновить",
    bill_upgrade: "Улучшить",
    bill_use_credits_renewals: "Использовать баланс для продлений",
    bill_use_credits_renewals_body:
      "Баланс списывается раньше, чем ваша карта.",
    alias_sent_mail_label: "Отправленные",
    alias_sent_mail_desc: "Посмотрите письма, отправленные с этого адреса.",
    account_enabled_tooltip: "Этот аккаунт синхронизируется.",
    account_pause_tooltip: "Приостановить синхронизацию",
    account_paused_tooltip: "Синхронизация этого аккаунта приостановлена.",
    account_resume_tooltip: "Возобновить синхронизацию",
    app_password_create_link: "Создать пароль приложения",
    app_password_required: "Нужен пароль приложения",
    category_newsletters: "Рассылки",
    edit_account_tooltip: "Изменить аккаунт",
    gmail_sync_continue: "Продолжить",
    gmail_sync_open_google: "Открыть настройки аккаунта",
    gmail_sync_step_1:
      "Включите двухэтапную аутентификацию для аккаунта, если она еще не включена.",
    gmail_sync_step_3:
      "В настройках почты включите «Показывать в IMAP» для папок «Вся почта», «Отправленные» и ваших ярлыков, а для ограничения размера папок выберите «Не ограничивать».",
    gmail_sync_step_4:
      "Введите адрес электронной почты и вставьте пароль приложения в Aster.",
    gmail_sync_title: "Создание пароля приложения",
    gmail_wizard_password_label: "Пароль приложения",
    gmail_wizard_progress: "Шаг {{current}} из {{total}}",
    gmail_wizard_reveal_password: "Показать пароль приложения",
    gmail_wizard_step_1_action: "Открыть двухэтапную аутентификацию",
    gmail_wizard_step_2_title: "Создайте пароль приложения",
    gmail_wizard_step_3_title: "Откройте доступ ко всей почте",
    gmail_wizard_step_4_title: "Введите адрес электронной почты",
    last_sync_tooltip: "Когда этот аккаунт синхронизировался в последний раз",
    remove_account_tooltip: "Удалить аккаунт",
    show_reply_buttons: "Показывать кнопки ответа",
    show_reply_buttons_description:
      "Показывает кнопки «Ответить» и «Переслать» под каждым письмом. Ответить можно и из меню письма или с помощью сочетаний клавиш.",
    show_inbox_footer: "Показывать нижнюю панель списка писем",
    show_inbox_footer_description:
      "Показывает использование хранилища, юридические ссылки и недавнюю активность устройств под списком писем.",
    show_side_panel: "Показывать боковую панель",
    sync_now_tooltip: "Синхронизировать сейчас",
    purge_locked_folder_on_delete: "Уничтожать содержимое защищённых папок",
    purge_locked_folder_on_delete_description:
      "Заранее отмечает безвозвратное уничтожение писем при удалении папки, защищённой паролем",
    settings_view_mode: "Вид настроек",
    settings_view_mode_description:
      "Открывать настройки на всю страницу или во всплывающем окне",
    quick_settings: "Настройки",
    see_all_settings: "Все настройки",
    quick_inbox_list: "Список входящих",
    quick_layout: "Макет",
    quick_pane_hidden: "Скрыта",
    quick_more_appearance: "Другие темы",
    quick_preview_text: "Текст предпросмотра",
    quick_sender_pictures: "Аватары отправителей",
    quick_inbox_categories: "Категории входящих",
    quick_manage_categories: "Управление категориями",
    quick_categories_turned_on: "Категории входящих включены",
    quick_categories_turned_off: "Категории входящих выключены",
    sender_pictures: "Аватары отправителей",
    date_headers: "Заголовки групп",
    date_headers_description:
      "Группирует письма под заголовками «Сегодня», «Прошлая неделя» и т. д., а при сортировке по отправителю — под каждым отправителем. Каждую группу можно свернуть по её заголовку.",
    sender_pictures_description:
      "Показывает фото или инициалы отправителя рядом с каждым письмом во входящих.",
    sender_logos: "Логотипы компаний",
    sender_logos_description:
      "Показывать логотипы компаний, которые вам пишут. Aster Mail получает каждый логотип через свой сервер по домену отправителя.",
    fam_welcome_step1_title: "Добро пожаловать в семейный план",
    fam_welcome_step1_desc:
      "Каждый член вашей семьи получает собственный приватный зашифрованный ящик, отдельный от вашего.",
    fam_welcome_step1_point1:
      "Каждый участник получает собственный адрес @{{domain}}",
    fam_welcome_step1_point2: "Участники не видят письма друг друга",
    fam_welcome_step1_point3: "Постквантовое шифрование между аккаунтами Aster",
    fam_welcome_step2_title: "Общее хранилище под вашим контролем",
    fam_welcome_step2_desc:
      "В ваш план входит общее хранилище. Решайте, сколько получит каждый участник, и меняйте это в любой момент.",
    fam_welcome_step2_point1:
      "Выделяйте хранилище каждому участнику при приглашении",
    fam_welcome_step2_point2:
      "Перемещайте хранилище между участниками ползунком",
    fam_welcome_step2_point3:
      "Участники видят только своё использование - и ничего больше",
    fam_welcome_step3_title: "Безопасность для всей семьи",
    fam_welcome_step3_desc:
      "Задавайте политики для всех участников: обязательная 2FA, лимиты сессий и контроль доступа.",
    fam_welcome_step3_point1:
      "Требуйте двухфакторную аутентификацию от всех участников",
    fam_welcome_step3_point2:
      "Задавайте тайм-ауты сессий и лимиты устройств для всех",
    fam_welcome_step3_point3:
      "Просматривайте журналы активности и соответствие в один взгляд",
    fam_welcome_summary: "{{count}} участников, {{storage}}",
    fam_welcome_setup: "Настроить семью",
    fam_welcome_step_aria: "Шаг {{number}}: {{title}}",
    account_recovery_title: "Восстановление аккаунта",
    account_recovery_desc:
      "Способы вернуть доступ к аккаунту и разблокировать ваши зашифрованные данные, если вы забудете пароль.",
    recovery_status_protected: "Полное восстановление защищено",
    recovery_status_protected_desc:
      "У вас есть способ восстановления данных. Если вы забудете пароль, ваша зашифрованная почта не будет потеряна.",
    recovery_status_at_risk: "Есть риск: нет офлайн-способа восстановления",
    recovery_status_at_risk_desc:
      "Без кодов восстановления забытый пароль навсегда заблокирует вашу зашифрованную почту.",
    recovery_codes_row: "Коды восстановления",
    recovery_codes_row_desc:
      "Одноразовые коды, которые восстанавливают аккаунт и все зашифрованные данные.",
    recovery_codes_generate: "Получить коды",
    recovery_codes_regenerate: "Получить новые коды",
    recovery_codes_regenerate_warning:
      "Текущие коды перестают работать, как только вы получите новые.",
    recovery_codes_show: "Показать коды",
    recovery_codes_get_new_title: "Получить новые коды восстановления?",
    recovery_codes_confirm_title: "Подтвердите, что это вы",
    recovery_codes_confirm_desc:
      "Введите пароль, чтобы увидеть коды восстановления.",
    recovery_codes_title: "Ваши коды восстановления",
    recovery_codes_status:
      "Созданы {{date}}. Осталось {{remaining}} из {{total}}.",
    recovery_codes_short_notice:
      "Ваши коды восстановления имеют старый, более короткий формат. Они по-прежнему работают. Для более надежной защиты получите новые коды, когда вам будет удобно.",
    recovery_codes_mismatch_notice:
      "Сохраненные коды восстановления не соответствуют этому аккаунту, поэтому резервную копию для восстановления нельзя обновить. Чтобы это исправить, получите новые коды. До этого ничего не изменится.",
    recovery_codes_unconfirmed_notice:
      "Новые коды восстановления не подтверждены, поэтому не полагайтесь на сохраненную копию. Получите новые коды и введите пароль, чтобы завершить.",
    recovery_codes_low:
      "У вас заканчиваются коды восстановления. Получите новые коды, чтобы не потерять доступ.",
    recovery_codes_used: "Использован",
    recovery_codes_unavailable:
      "Ваши коды не сохранены на этом устройстве. Получите новые коды, чтобы увидеть их.",
    recovery_method_active: "Активно",
    recovery_method_not_set: "Не задано",
    recovery_codes_saved_confirm:
      "Сохраните новые коды до закрытия окна. Они показываются только один раз.",
    recovery_codes_saved_checkbox:
      "Коды восстановления сохранены в надёжном месте.",
    recovery_codes_backup_ahead:
      "Не удалось сохранить коды восстановления, так как на этом устройстве более новая резервная копия для восстановления, чем на сервере. Обратитесь в поддержку.",
    recovery_codes_archived_pending:
      "Не удалось сохранить коды восстановления, потому что во время сохранения изменились старые ключи вашей учетной записи. Повторите попытку.",
    recovery_codes_archived_rate_limited:
      "Ваша учетная запись достигла лимита попыток с кодами восстановления. Подождите 30 минут и повторите попытку.",
    recovery_codes_archived_kept:
      "Текущие коды восстановления не открывают некоторые старые ключи вашей учетной записи. Чтобы сохранить доступ к старой почте, восстановите эти ключи с помощью ранее сохраненных кодов, а затем создайте новые коды.",
    recovery_codes_save_failed:
      "Не удалось сохранить коды восстановления на сервере. Попробуйте ещё раз.",
    recovery_codes_required_save_desc:
      "Сохраните новые коды в надежном месте. Они не будут работать, пока вы не подтвердите пароль на следующем шаге. До этого продолжают действовать текущие коды.",
    recovery_codes_required_verify_desc:
      "Чтобы начать использовать новые коды, введите пароль. После этого прежние коды перестают работать.",
    recovery_codes_required_action: "Заменить коды",
    recovery_codes_required_done: "Новые коды восстановления активны.",
    recovery_codes_already_replaced:
      "Коды восстановления уже заменены на другом устройстве.",
    legacy_phrase_row: "Фраза восстановления (устаревшая)",
    legacy_phrase_row_desc:
      "Ваша существующая фраза восстановления продолжает действовать. Теперь вместо неё используются коды восстановления.",
    recovery_email_row_moved_hint:
      "Настройки резервного адреса перенесены в раздел Безопасность > Восстановление аккаунта",
    phrase_wrap_save_failed:
      "Вашу фразу восстановления не удалось сохранить на сервере. Попробуйте ещё раз.",
    smtp_tokens: "SMTP, IMAP, POP3 и JMAP",
    smtp_tokens_description:
      "Подключите любой почтовый клиент или приложение. Для полного доступа по IMAP, POP3, SMTP и JMAP используйте приложение Aster Bridge выше (почта расшифровывается на вашем устройстве) или создайте ниже учётные данные SMTP только для отправки для приложений и скриптов, которым нужно лишь отправлять письма с ваших подтверждённых адресов на собственном домене.",
    smtp_tokens_popover_description:
      "Токен SMTP - это пароль только для отправки, привязанный к одному из ваших подтверждённых адресов на собственном домене. Используйте его для отправки почты из автоматизированных систем, скриптов или сторонних сервисов по стандартному протоколу SMTP.",
    smtp_tokens_empty: "Токенов SMTP пока нет.",
    smtp_tokens_upgrade_title: "Отправляйте из своих приложений",
    smtp_tokens_upgrade_description:
      "Создавайте учётные данные SMTP только для отправки для ваших подтверждённых собственных доменов. Доступно в тарифе Star и выше.",
    smtp_tokens_upgrade_cta: "Перейти на Star",
    smtp_tokens_no_domain_title:
      "Сначала добавьте подтверждённый собственный домен",
    smtp_tokens_no_domain_description:
      "Токены SMTP можно привязать только к подтверждённому адресу на собственном домене. Добавьте и подтвердите собственный домен, чтобы начать.",
    smtp_tokens_add_domain_cta: "Добавить собственный домен",
    smtp_token_generate: "Создать токен",
    smtp_token_create_title: "Создать токен SMTP",
    smtp_token_create_description:
      "Задайте имя этого токена и выберите подтверждённый адрес, с которого он сможет отправлять почту.",
    smtp_token_name_label: "Имя",
    smtp_token_name_placeholder: "например, Отправитель рассылки",
    smtp_token_address_label: "Отправлять с",
    smtp_token_address_hint:
      "Почта, отправленная с этим токеном, будет приходить с этого адреса.",
    smtp_token_create_failed: "Не удалось создать токен. Попробуйте ещё раз.",
    smtp_token_error_forbidden:
      "Не удалось создать токен для этого адреса. Убедитесь, что ваш тариф включает токены SMTP, лимит токенов не достигнут, адрес включён, а его домен подтверждён.",
    smtp_token_error_plan_required:
      "Для токенов SMTP требуется платный тариф. Чтобы создать токен, улучшите тариф.",
    smtp_token_error_limit_reached:
      "Вы достигли лимита токенов. Чтобы создать ещё один, отзовите токен, которым больше не пользуетесь.",
    smtp_token_error_unavailable:
      "Токены SMTP недоступны для этого аккаунта. Если вам нужна помощь, обратитесь в службу поддержки.",
    smtp_token_error_address_disabled:
      "Этот адрес отключён. Чтобы создать для него токен, сначала включите адрес.",
    smtp_token_error_address_unverified:
      "Этот адрес нельзя использовать для токенов SMTP. Убедитесь, что он принадлежит активному и подтверждённому собственному домену.",
    smtp_token_error_conflict:
      "Для этого адреса уже существует активный токен. Сначала отзовите его, чтобы создать новый.",
    smtp_token_ready_title: "Токен создан",
    smtp_token_ready_description:
      "Скопируйте эти настройки в ваш почтовый клиент или приложение сейчас. Пароль показывается только один раз, и его нельзя получить повторно.",
    smtp_token_host: "Хост",
    smtp_token_port: "Порт",
    smtp_token_security: "Защита",
    smtp_token_username: "Имя пользователя",
    smtp_token_password: "Пароль",
    smtp_token_copy_all: "Скопировать всё",
    smtp_token_last_used: "Последнее использование",
    smtp_token_never_used: "Никогда",
    smtp_token_details_title: "Параметры подключения",
    smtp_token_details_description:
      "Используйте эти параметры, чтобы подключить почтовый клиент или приложение.",
    smtp_token_password_hidden: "Скрыт",
    smtp_token_password_hidden_note:
      "Пароль показывается только один раз, когда вы создаёте токен, и его нельзя показать снова. Если у вас его больше нет, отзовите этот токен и создайте новый.",
    smtp_token_rename_title: "Переименовать токен",
    smtp_token_rename_description:
      "Переименование не меняет пароль и настройки в ваших приложениях.",
    smtp_token_renamed_toast: "Токен переименован",
    smtp_token_rename_failed:
      "Не удалось переименовать токен. Повторите попытку.",
    smtp_token_rename_unavailable:
      "Переименование пока недоступно. Повторите попытку позже.",
    smtp_token_rename_invalid: "Введите название длиной до 64 символов.",
    smtp_token_revoke_title: "Отозвать токен?",
    smtp_token_revoke_message:
      "Это безвозвратно отзовёт {{ name }}. Любое приложение, использующее его, больше не сможет отправлять почту.",
    smtp_token_revoked_toast: "Токен SMTP отозван",
    smtp_token_revoke_failed_toast:
      "Не удалось отозвать токен SMTP. Попробуйте ещё раз.",
    smtp_token_not_e2e_title:
      "Сообщения, отправленные с помощью токенов SMTP, не защищены сквозным шифрованием",
    smtp_token_not_e2e_body:
      "Письма, отправленные через токен SMTP, защищены протоколом TLS при передаче и хранятся на наших серверах с архитектурой нулевого доступа, но они не защищены сквозным шифрованием. Aster не может применить сквозное шифрование к почте, которая создаётся за пределами приложений Aster. Используйте токены SMTP только для автоматизированной или транзакционной почты, где сквозное шифрование не требуется.",
    fam_org_sec_member_notice:
      "Эти правила безопасности установлены владельцем плана и применяются к вашей учётной записи.",
    fam_org_sec_saved: "Настройки безопасности обновлены",
    fam_org_sec_unsaved: "У вас есть несохранённые изменения",
    fam_org_sec_discard: "Отменить",
    fam_org_sec_apply: "Применить изменения",
    fam_org_sec_confirm_title: "Применить настройки безопасности?",
    fam_org_sec_confirm_desc:
      "Эти изменения немедленно вступят в силу для всех участников.",
    fam_org_sec_confirm_on: "Вкл",
    fam_org_sec_confirm_off: "Выкл",
    fam_org_sec_confirm_cancel: "Отмена",
    fam_org_sec_confirm_apply: "Применить",
    fam_org_event_group_member_added: "Участник добавлен в группу",
    fam_org_event_group_member_removed: "Участник удалён из группы",
    fam_org_captcha_required:
      "Чтобы отправить приглашение, пройдите проверку captcha.",
    fam_org_left_title: "Вы покинули семейный план",
    fam_org_left_desc:
      "Ваш аккаунт остаётся активным. Вы можете снова присоединиться в любой момент по новому приглашению.",
    fam_org_invite_summary:
      "Этот участник получит {{member}}. Из вашего семейного хранилища на {{pool}} останется {{free}} для остальных.",
    fam_org_invite_summary_over:
      "{{member}} превышает объём семейного хранилища. Доступно только {{avail}}, поэтому выберите меньшее значение.",
    fam_org_action_failed: "Что-то пошло не так. Попробуйте ещё раз.",
    fam_org_invite_exists:
      "Для этого адреса электронной почты уже есть ожидающее приглашение.",
    plan_desc_ghost_aliases:
      "Отправляйте со случайного адреса, скрывающего вашу личность",
    plan_desc_advanced_aliases:
      "Аватары, закрепление отправителей и правила для псевдонимов",
    plan_desc_catch_all: "Получайте письма на любой адрес в вашем домене",
    plan_desc_apps: "Подключите любое почтовое приложение через Aster Bridge",
    plan_desc_vanguard: "Дополнительная защита от фишинга и трекеров",
    plan_desc_smart_folders:
      "Папки, которые сами наполняются по вашим правилам",
    plan_desc_folder_lock: "Закройте личные папки вторым паролем",
    plan_desc_external_accounts: "Читайте другие свои ящики прямо в Aster",
    plan_desc_alias_directory:
      "Новые псевдонимы создаются при поступлении письма",
    plan_desc_multi_accounts: "Оставайтесь в нескольких аккаунтах одновременно",
    plan_desc_instant_alias_delete: "Удаляйте псевдонимы без ожидания 30 дней",
    plan_desc_encrypted_exports: "Скачайте почту зашифрованным архивом",
    plan_desc_support_dedicated:
      "Живой чат со специалистом, который знает ваш аккаунт",
    plan_desc_early_access: "Пробуйте новые возможности раньше всех",
    plan_feat_storage_50: "50 ГБ зашифрованного хранилища",
    plan_feat_storage_500: "500 ГБ зашифрованного хранилища",
    plan_feat_storage_5tb: "5 ТБ зашифрованного хранилища",
    plan_feat_aliases_15: "15 псевдонимов эл. почты",
    plan_feat_aliases_unlimited: "Безлимитные псевдонимы эл. почты",
    plan_feat_domains_5: "5 собственных доменов",
    plan_feat_domains_30: "30 собственных доменов",
    plan_feat_domains_unlimited: "Безлимитные собственные домены",
    plan_feat_attachments_50: "Вложения до 50 МБ",
    plan_feat_attachments_100: "Вложения до 100 МБ",
    plan_feat_attachments_250: "Вложения до 250 МБ",
    plan_feat_mail_rules_unlimited: "Безлимитные правила почты",
    plan_feat_e2ee: "Сквозное шифрование",
    plan_feat_zero_knowledge: "Архитектура нулевого доступа",
    plan_feat_tracker: "Блокировка трекеров и удалённых изображений",
    plan_feat_advanced_aliases: "Расширенные псевдонимы",
    plan_feat_catch_all: "Адрес catch-all",
    plan_feat_auto_forward: "Автопересылка и автоответ в отпуске",
    plan_feat_priority_support: "Приоритетная поддержка",
    plan_feat_imap_smtp:
      "Используйте любимое приложение почты (через Aster Bridge)",
    plan_feat_folder_lock: "Блокировка папок",
    plan_feat_smart_folders: "Умные папки",
    plan_feat_vanguard: "Aster Vanguard",
    plan_feat_read_receipts: "Уведомления о прочтении",
    fam_org_invite_pool_title: "Семейное хранилище",
    fam_org_invite_alloc: "Выделено",
    fam_org_invite_this_member: "Этот участник",
    fam_org_invite_available: "Доступно",
    fam_org_invite_over: "Превышен лимит пула",
    app_lock_attempts_remaining: "Осталось {{count}} попытки",
    app_lock_choose_mode: "Выберите тип блокировки",
    app_lock_mode_numeric: "Цифровой PIN",
    app_lock_mode_numeric_desc: "Использовать числовой код",
    app_lock_mode_text: "Текстовая кодовая фраза",
    app_lock_mode_text_desc: "Использовать собственную кодовую фразу",
    app_lock_set_passphrase: "Задать кодовую фразу",
    app_lock_confirm_passphrase: "Подтвердите кодовую фразу",
    app_lock_text_placeholder: "Введите кодовую фразу",
    app_lock_passphrase_mismatch:
      "Кодовые фразы не совпадают. Попробуйте снова.",
    app_lock_passphrase_too_short:
      "Кодовая фраза должна содержать не менее 4 символов",
    duress_pin: "PIN-код принуждения",
    duress_pin_description:
      "Скрытый PIN-код, который стирает локальные данные вместо разблокировки",
    duress_pin_setup: "Настроить",
    duress_pin_change: "Изменить PIN-код принуждения",
    duress_pin_remove: "Удалить",
    duress_pin_verify_identity: "Подтвердите личность",
    duress_pin_verify_identity_desc:
      "Введите пароль аккаунта, чтобы настроить PIN-код принуждения.",
    duress_pin_verify_identity_totp_desc:
      "Введите пароль аккаунта и код двухфакторной аутентификации.",
    duress_pin_password_label: "Пароль аккаунта",
    duress_pin_totp_label: "Код двухфакторной аутентификации",
    duress_pin_set: "Задать PIN-код принуждения",
    duress_pin_confirm: "Подтвердите PIN-код принуждения",
    duress_pin_enabled_toast: "PIN-код принуждения задан",
    duress_pin_disabled_toast: "PIN-код принуждения удалён",
    duress_pin_cleared_length_change:
      "PIN-код принуждения удалён, потому что изменился формат блокировки. Настройте его заново.",
    duress_pin_changed_toast: "PIN-код принуждения обновлён",
    duress_pin_matches_regular:
      "PIN-код принуждения не должен совпадать с обычным",
    duress_pin_enter_to_remove:
      "Введите PIN-код принуждения, чтобы удалить его",
    duress_pin_invalid_credentials: "Неверный пароль или код аутентификации",
    duress_pin_how_it_works: "Как работает PIN-код принуждения",
    duress_pin_how_it_works_body:
      "Если вы введёте этот PIN-код на экране блокировки, Aster Mail немедленно сотрёт все данные, сохранённые на этом устройстве, и выполнит выход. Аккаунт при этом не удаляется: зашифрованная почта и данные остаются на серверах Aster и восстанавливаются при повторном входе.",
    duress_pin_confirm_setup: "Настроить PIN-код принуждения",
    inbox_categories: "Категории входящих",
    inbox_categories_short: "Сортируйте входящие по вкладкам",
    inbox_categories_description:
      "Сортирует входящие по вкладкам, например «Скидки», «Соцсети» и «Уведомления». Сортировка выполняется конфиденциально на вашем устройстве - категории никогда не отправляются на сервер.",
    categories_title: "Категории",
    categories_description:
      "Выберите, какие вкладки категорий отображаются во входящих, и создайте собственные. Вся сортировка происходит локально на вашем устройстве.",
    category_forums: "Обсуждения",
    category_finance: "Финансы",
    category_travel: "Путешествия",
    category_shopping: "Покупки",
    category_info_primary:
      "Все, что не подходит под другую категорию. Всегда включена.",
    category_info_promotions: "Маркетинговые письма, предложения и акции.",
    category_info_social: "Уведомления из социальных сетей и сообществ.",
    category_info_updates: "Чеки, подтверждения и сервисные уведомления.",
    category_info_forums: "Сообщения из рассылок, форумов и групп обсуждений.",
    category_info_finance:
      "Выписки, счета и уведомления от банков и финансовых сервисов.",
    category_info_travel:
      "Бронирования, маршруты и подтверждения от авиакомпаний, отелей и служб такси.",
    category_info_shopping:
      "Подтверждения заказов, обновления доставки и уведомления о вручении.",
    category_info_custom:
      "Письма, соответствующие вашим правилам для этой категории.",
    muted_categories: "Отключённые категории",
    muted_categories_description:
      "Включите категорию, чтобы отключить её уведомления. Отключённые категории продолжают получать почту и отображаются во входящих.",
    muted_categories_empty:
      "Включите категории входящих, чтобы выбрать, какие из них отключить.",
    learn_from_moves: "Учиться на ваших перемещениях",
    learn_from_moves_description:
      "Когда вы перемещаете письмо в категорию, вы можете выбрать, чтобы будущие письма от этого отправителя тоже попадали туда. Ваш выбор остаётся зашифрованным и никогда не передаётся нам.",
    forget_learned_senders: "Забыть запомненных отправителей ({{count}})",
    forget_learned_senders_one: "Забыть запомненных отправителей ({{count}})",
    forget_learned_senders_title: "Забыть запомненных отправителей?",
    forget_learned_senders_description:
      "Письма от этих отправителей снова сортируются автоматически. Письма, которые вы переместили сами, остаются на своих местах.",
    forget_learned_senders_confirm: "Забыть",
    custom_categories_title: "Пользовательские категории",
    custom_categories_tutorial:
      "Создайте свою категорию. Сопоставляйте письма по домену отправителя или ключевому слову в теме.",
    custom_category_locked_badge: "Заблокировано",
    add_category: "Добавить категорию",
    no_custom_categories: "Пользовательских категорий пока нет.",
    category_name_required: "Введите название для этой категории.",
    category_rule_required:
      "Добавьте хотя бы один домен или ключевое слово для сопоставления.",
    template_name_required: "Введите название шаблона.",
    template_content_required: "Добавьте содержимое шаблона.",
    category_domains_invalid:
      "Недопустимые домены: {{list}}. Используйте настоящий домен, например example.com.",
    category_keywords_invalid:
      "Недопустимые ключевые слова: {{list}}. Используйте только обычные слова.",
    category_expand: "Развернуть",
    category_collapse: "Свернуть",
    delete_category_title: "Удалить категорию?",
    delete_category_description:
      "Категория «{{name}}» будет удалена безвозвратно. Это действие нельзя отменить.",
    custom_categories_locked:
      "Сортируйте почту по категориям, которые создаёте сами.",
    custom_categories_limit_reached:
      "Вы достигли лимита пользовательских категорий вашего тарифа. Обновите тариф, чтобы добавить больше.",
    edit_custom_category: "Изменить категорию",
    new_custom_category: "Новая категория",
    category_name: "Название",
    category_name_placeholder: "напр. Рассылки",
    category_icon: "Значок",
    category_color: "Цвет",
    category_color_accent: "Акцент",
    category_color_blue: "Синий",
    category_color_green: "Зелёный",
    category_color_amber: "Янтарный",
    category_color_violet: "Фиолетовый",
    category_color_teal: "Бирюзовый",
    category_color_cyan: "Голубой",
    category_color_rose: "Розовый",
    category_color_pink: "Фуксия",
    category_color_slate: "Серый",
    category_match_domains: "Сопоставлять домены отправителя",
    category_match_domains_placeholder: "example.com, news.example.org",
    category_match_domains_help:
      "Список доменов отправителя через запятую. Письма с этих доменов попадут в эту категорию.",
    category_match_keywords: "Сопоставлять ключевые слова темы",
    category_match_keywords_placeholder: "рассылка, дайджест",
    category_match_keywords_help:
      "Слова через запятую. Если хотя бы одно встречается в теме, письмо попадёт в эту категорию.",
    category_tutorial_text:
      "Совет: пользовательская категория срабатывает, если домен отправителя или тема содержит любое из ваших ключевых слов. Пользовательские категории проверяются раньше встроенных, поэтому всегда имеют приоритет.",
    html_content_section_title: "HTML-содержимое",
    html_rendering_mode_label: "Блокировать отображение HTML",
    html_rendering_mode_description:
      "Показывать входящие письма как обычный текст, чтобы предотвратить отслеживание, подмену вёрстки и визуальный фишинг",
    prefer_plain_text_label: "Предпочитать обычный текст",
    prefer_plain_text_description:
      "Если отправитель добавил версию в виде обычного текста, она открывается вместо HTML-версии. Письма без такой версии отображаются как обычно.",
    plain_text_compose_label: "Писать обычным текстом",
    plain_text_compose_description:
      "Новые письма, ответы и пересылки начинаются как обычный текст. Вы по-прежнему можете переключить любое письмо на панели инструментов.",
    family_plan_title: "Семейный план",
    family_plan_subtitle: "Управляйте участниками семейной группы и хранилищем",
    family_members: "Участники",
    family_storage_pool: "Общее хранилище",
    family_storage_allocated: "Выделено {{used}} из {{total}}",
    family_invite_member: "Пригласить участника",
    family_invite_link: "Скопировать ссылку-приглашение",
    family_invite_by_email: "Пригласить по эл. почте",
    family_invite_email_placeholder: "member@example.com",
    family_invite_storage: "Хранилище для этого участника",
    family_invite_send: "Отправить приглашение",
    family_invite_copy_link: "Скопировать ссылку",
    family_invite_sent: "Приглашение отправлено",
    family_invite_link_copied: "Ссылка-приглашение скопирована",
    family_invite_expires: "Истекает {{date}}",
    family_invite_pending: "Ожидание",
    family_invite_revoke: "Отозвать",
    family_invitations_heading: "Приглашения в семейный план",
    family_invitation_message: "{{ name }} приглашает вас в план {{ plan }}",
    family_invitation_accept: "Принять",
    family_invitation_decline: "Отклонить",
    family_invitation_join: "Присоединиться",
    family_invitation_joined: "Вы присоединились к плану {{ plan }}",
    family_invitation_declined: "Приглашение отклонено",
    family_invitation_changed:
      "Это приглашение изменилось. Проверьте его и повторите попытку.",
    family_invitation_retry:
      "Не удалось связаться с Aster. Проверьте подключение и повторите попытку.",
    family_invitation_gone:
      "Это приглашение истекло, отменено или уже использовано. Попросите владельца плана отправить новое.",
    family_invitation_full:
      "В этом плане больше нет места. Попросите владельца ({{ name }}) освободить место и повторите попытку.",
    family_invitation_unavailable:
      "Сейчас к этому плану нельзя присоединиться. За подробностями обратитесь к владельцу: {{ name }}.",
    family_invitation_other_family:
      "Вы уже состоите в семейном плане, владелец которого {{ name }}. Чтобы принять это приглашение, сначала покиньте тот план.",
    family_invitation_own_family:
      "У вас уже есть собственный семейный план. Чтобы принять это приглашение, сначала передайте или отмените свой план.",
    family_invitation_not_eligible:
      "Общий почтовый ящик не может присоединиться к семейному плану. Чтобы принять это приглашение, используйте личный аккаунт.",
    family_invitation_other_account_title:
      "Это приглашение для другого аккаунта",
    family_invitation_other_account:
      "Вы вошли как {{ email }}. Чтобы присоединиться, переключитесь на приглашённый аккаунт.",
    family_invitation_switch: "Переключиться на {{ email }}",
    family_invitation_use_another: "Использовать другой аккаунт",
    family_invitation_already_member: "Вы уже состоите в этом семейном плане",
    family_invitation_signed_out:
      "Чтобы присоединиться, войдите или создайте аккаунт. Вы будете добавлены в план сразу после входа.",
    family_invitation_confirm_title: "Присоединиться к плану {{ plan }}?",
    family_invitation_ends_card:
      "Ваш план {{ plan }} закончится сразу после присоединения, и плата за него больше не взимается. Оставшееся время не возмещается.",
    family_invitation_ends_app_store:
      "Ваш план {{ plan }} закончится сразу после присоединения. Подписка в App Store при этом не отменяется. Отмените её в App Store, чтобы избежать дальнейших списаний.",
    family_invitation_ends_google_play:
      "Ваш план {{ plan }} закончится сразу после присоединения. Подписка в Google Play при этом не отменяется. Отмените её в Google Play, чтобы избежать дальнейших списаний.",
    family_invitation_ends_prepaid:
      "Ваш план {{ plan }} закончится сразу после присоединения. Оставшееся оплаченное время сгорает и не возмещается.",
    family_invitation_ends_lifetime:
      "Ваш бессрочный план {{ plan }} закончится сразу после присоединения и не возмещается.",
    family_invitation_shares_address:
      "{{ name }} увидит ваш основной адрес: {{ email }}.",
    family_invitation_open_link:
      "Эта ссылка действует один раз. Если вы присоединитесь, она будет использована для {{ email }}.",
    family_invitation_two_factor:
      "Эта семья требует двухфакторную аутентификацию. Если она у вас выключена, включите её после присоединения.",
    family_invitation_info_title: "Что означает присоединение",
    family_invitation_info_features:
      "Вы получаете функции плана в собственном аккаунте, а платит за них владелец плана.",
    family_invitation_info_visible:
      "Владелец плана видит ваш основной адрес, дату присоединения, объём используемого хранилища и включена ли двухфакторная аутентификация. Другие участники видят то же самое, кроме двухфакторной аутентификации.",
    family_invitation_info_private:
      "Владелец плана не может читать вашу почту и видеть ваш пароль.",
    family_invitation_info_rules:
      "Владелец плана может задавать правила безопасности и выбирать, как долго хранятся спам и корзина.",
    family_invitation_info_paid_plan:
      "Если вы уже платите за план, он закончится сразу после присоединения, а деньги за оставшееся время не возвращаются. Если вы оформили подписку через App Store или Google Play, отмените её и там, потому что присоединение её не отменяет.",
    family_invitation_storage: "Включает {{ size }} хранилища для вас",
    family_invitation_storage_shared: "Включает общее хранилище",
    family_invite_self:
      "Нельзя пригласить себя. Введите адрес другого человека.",
    family_invite_member_exists:
      "Этот человек уже состоит в вашем семейном плане.",
    family_join_benefits_heading: "Что вы получаете",
    family_join_benefit_private_inbox: "Ваш личный зашифрованный почтовый ящик",
    family_join_benefit_separate: "Отдельно от других членов семьи",
    family_join_benefit_e2e: "Сквозное шифрование почты",
    family_join_benefit_no_tracking: "Без рекламы и отслеживания",
    family_join_signed_in_as: "Вы вошли как {{ email }}",
    family_member_owner: "Владелец",
    family_member_member: "Участник",
    family_member_grace: "Льготный период",
    family_member_storage: "Использовано {{used}} из {{limit}}",
    family_remove_member: "Удалить участника",
    family_remove_confirm_title: "Удалить {{name}}?",
    family_remove_confirm_body:
      "{{name}} сохранит доступ в течение 30 дней, после чего план вернётся к бесплатному. Почта и данные останутся у участника.",
    family_remove_confirm_action: "Удалить участника",
    family_transfer_admin: "Передать права администратора",
    family_transfer_confirm_title: "Передать права администратора {{name}}?",
    family_transfer_confirm_body:
      "{{name}} станет владельцем группы и будет управлять оплатой. Вы станете обычным участником.",
    family_transfer_confirm_action: "Передать права",
    family_leave: "Покинуть семейный план",
    family_leave_confirm_title: "Покинуть семейный план?",
    family_leave_confirm_body:
      "У вас будет доступ ещё 30 дней, после чего план вернётся к бесплатному. Почта и данные останутся у вас.",
    family_leave_confirm_action: "Покинуть",
    family_join_title: "Присоединиться к семейному плану в Aster Mail",
    family_join_create_account: "Создать аккаунт и присоединиться",
    family_join_login: "Войти и присоединиться",
    invite_title_named: "{{ name }} пригласил(а) вас в Aster Mail",
    invite_title_generic: "Вас пригласили в Aster Mail",
    invite_subtitle:
      "Aster Mail: почта с нулевым доступом и сквозным шифрованием. Мы храним вашу почту зашифрованной ключами, которые есть только у вас.",
    invite_discount_line:
      "Зарегистрируйтесь сейчас и получите скидку {{ percent }}% на первый тариф.",
    invite_benefits_heading: "Что вы получите",
    invite_benefit_zero_access:
      "Почта с нулевым доступом и сквозным шифрованием",
    invite_benefit_no_ads: "Без рекламы, без слежки",
    invite_benefit_open_source: "Открытый исходный код, доступный для проверки",
    invite_cta_create_account: "Получить скидку {{ percent }}%",
    invite_cta_sign_in: "Уже есть аккаунт? Войти",
    invite_not_found_title: "Эта пригласительная ссылка недоступна",
    invite_not_found_body:
      "Возможно, срок её действия истёк, либо ссылка неверна. Вы всё равно можете создать бесплатный аккаунт Aster Mail.",
    invite_not_found_cta_register: "Создать аккаунт",
    invite_not_found_cta_sign_in: "Войти",
    family_join_invalid_title: "Это приглашение недоступно",
    family_join_terms_prefix: "Присоединяясь, вы соглашаетесь с нашими",
    family_join_terms_link: "Условиями обслуживания",
    family_join_terms_and: "и",
    family_join_privacy_link: "Политикой конфиденциальности",
    family_plan_grace:
      "Этот план находится в льготном периоде и завершится {{date}}.",
    family_storage_edit: "Изменить хранилище",
    family_storage_save: "Сохранить",
    family_seats_used: "Использовано {{used}} из {{max}} мест",
    plan_type_individual: "Индивидуальный",
    plan_type_family: "Семейный",
    family_duo_tagline: "2 участника - для пар и партнёров",
    family_plan_tagline: "До 6 участников",
    family_shared_aliases: "Общие семейные псевдонимы",
    family_feat_members_2: "2 участника, отдельные аккаунты",
    family_feat_members_6: "До 6 участников, отдельные аккаунты",
    family_feat_everything_nova: "Всё из Nova для каждого участника",
    family_feat_everything_supernova: "Всё из Supernova для каждого участника",
    family_feat_pool_1tb:
      "1 ТБ общего хранилища, приватно распределяемого между участниками",
    family_feat_pool_3tb:
      "3 ТБ общего хранилища, приватно распределяемого между участниками",
    family_feat_invite: "Приглашение по ссылке или почте",
    family_feat_domain_sharing: "Общие домены для всех участников",
    family_feat_security_policies: "Политики безопасности (обязательная 2FA)",
    family_feat_admin_transfer: "Передача роли администратора",
    family_feat_org_groups: "Группы и списки рассылки",
    family_feat_activity_log: "Журнал действий и аудит",
    family_feat_org_filters: "Почтовые фильтры для всей организации",
    family_feat_retention: "Политики хранения данных",
    family_feat_storage_controls: "Управление хранилищем для каждого участника",
    family_admin_controls: "Управление хранилищем для каждого участника",
    family_tab_overview: "Обзор",
    family_tab_members: "Участники",
    family_tab_groups: "Группы",
    family_tab_activity: "Активность",
    family_tab_filters: "Фильтры",
    family_tab_domains: "Домены",
    family_tab_security: "Безопасность",
    family_tab_retention: "Хранение",
    family_groups_empty: "Групп пока нет.",
    family_groups_create: "Создать",
    family_groups_name_placeholder: "Название группы",
    family_groups_email_prefix_placeholder: "Префикс эл. почты (необязательно)",
    family_groups_no_members: "Участников пока нет.",
    family_groups_add_member: "Добавить участника",
    family_groups_created: "Группа создана",
    family_groups_deleted: "Группа удалена",
    family_groups_member_added: "Участник добавлен",
    family_groups_member_removed: "Участник удалён",
    family_groups_load_failed:
      "Не удалось загрузить группы. Попробуйте ещё раз.",
    family_groups_create_failed:
      "Не удалось создать группу. Попробуйте ещё раз.",
    family_groups_delete_failed:
      "Не удалось удалить группу. Попробуйте ещё раз.",
    family_activity_events: "{{count}} события",
    family_activity_events_plural: "{{count}} событий",
    family_activity_all_events: "Все события",
    family_activity_empty: "Активности пока нет.",
    family_activity_load_more: "Загрузить ещё",
    family_activity_load_failed:
      "Не удалось загрузить активность. Попробуйте ещё раз.",
    family_filters_subtitle:
      "Фильтры применяются ко входящим всех участников семьи.",
    family_filters_new: "Новый фильтр",
    family_filters_name_placeholder: "Название фильтра",
    family_filters_value_placeholder:
      "Значение (домен, эл. почта, ключевое слово)",
    family_filters_field_from: "Отправитель (от кого)",
    family_filters_field_to: "Получатель (кому)",
    family_filters_field_domain: "Домен",
    family_filters_field_subject: "Тема",
    family_filters_action_trash: "Переместить в корзину",
    family_filters_action_block: "Заблокировать",
    family_filters_action_archive: "В архив",
    family_filters_action_mark_read: "Отметить как прочитанное",
    family_filters_create: "Создать фильтр",
    family_filters_empty: "Фильтров организации пока нет.",
    family_filters_created: "Фильтр создан",
    family_filters_deleted: "Фильтр удалён",
    family_filters_load_failed:
      "Не удалось загрузить фильтры. Попробуйте ещё раз.",
    family_filters_create_failed:
      "Не удалось создать фильтр. Попробуйте ещё раз.",
    family_domains_subtitle:
      "Делитесь пользовательскими доменами, чтобы участники семьи могли создавать на них псевдонимы.",
    family_domains_empty:
      "Пользовательские домены не найдены. Участники могут добавить домены в настройках «Псевдонимы и домены».",
    family_domains_share: "Поделиться",
    family_domains_shared: "Доступ к домену открыт",
    family_domains_share_failed:
      "Не удалось открыть доступ к домену. Попробуйте ещё раз.",
    family_domains_load_failed:
      "Не удалось загрузить домены. Попробуйте ещё раз.",
    family_domains_select_member: "Выберите участника...",
    family_security_require_2fa: "Требовать двухфакторную аутентификацию",
    family_security_require_2fa_hint:
      "Все участники должны включить 2FA для доступа к своим аккаунтам",
    family_security_allow_imap: "Разрешить доступ по IMAP/SMTP",
    family_security_allow_imap_hint:
      "Участники могут подключать сторонние почтовые клиенты через Aster Bridge",
    family_security_block_forwarding: "Блокировать внешнюю пересылку",
    family_security_block_forwarding_hint:
      "Запретить участникам автоматически пересылать почту за пределы семьи",
    family_security_grace_label: "Льготный период для новых участников",
    family_security_grace_hint:
      "Дней до принудительного включения 2FA после присоединения",
    family_security_max_sessions: "Макс. активных сеансов на участника",
    family_security_max_sessions_hint:
      "Ограничьте число одновременных входов с устройств. Оставьте пустым, чтобы без ограничений.",
    family_security_session_timeout: "Автоматический выход через",
    family_security_session_timeout_hint:
      "Выходить из аккаунтов участников после N часов бездействия.",
    family_security_save: "Сохранить политику безопасности",
    family_security_saved: "Политика безопасности сохранена",
    family_security_save_failed:
      "Не удалось сохранить политику безопасности. Попробуйте ещё раз.",
    family_security_load_failed:
      "Не удалось загрузить настройки безопасности. Попробуйте ещё раз.",
    family_security_compliance: "Соответствие требованиям участников",
    family_security_warning_2fa:
      "{{count}} участника не включили двухфакторную аутентификацию",
    family_security_warning_2fa_plural: "{{count}} участников не включили 2FA",
    family_retention_subtitle:
      "Автоматически удалять старые сообщения по истечении заданного числа дней. Оставьте пустым, чтобы хранить бессрочно.",
    family_retention_trash: "Корзина",
    family_retention_trash_hint: "Автоудаление удалённой почты",
    family_retention_spam: "Спам",
    family_retention_spam_hint: "Автоудаление спама (по умолчанию 30 дней)",
    family_retention_sent: "Отправленные",
    family_retention_sent_hint: "Автоудаление отправленной почты",
    family_retention_all_mail: "Вся почта",
    family_retention_all_mail_hint: "Жёсткий лимит на все сообщения",
    family_retention_enforce: "Применять ко всем участникам",
    family_retention_enforce_hint:
      "Применить эти политики ко всем аккаунтам в этой семье",
    family_retention_save: "Сохранить политику хранения",
    family_retention_saved: "Политика хранения сохранена",
    family_retention_save_failed:
      "Не удалось сохранить политику хранения. Попробуйте ещё раз.",
    family_retention_load_failed:
      "Не удалось загрузить настройки хранения. Попробуйте ещё раз.",
    family_per_member: "На участника",
    family_seat_upgrade_msg:
      "Использованы все места ({{count}}). Перейдите на семейный план для размещения до 6 участников.",
    family_billing_section: "Оплата",
    family_billing_empty: "История платежей пока пуста.",
    family_billing_view_all: "Показать все платежи",
    family_setting_up: "Настройка вашего семейного плана...",
    family_storage_updated: "Хранилище обновлено",
    family_plan_billing_notice:
      "Вы используете план {{plan_name}}. Управляйте участниками, хранилищем и настройками на вкладке «Семья».",
    go_to_family_settings: "Перейти к настройкам семьи",
    category_advanced_aliases: "Расширенные псевдонимы",
    feature_extra_alias_domains: "Дополнительные домены алиасов",
    feature_alias_sender_pinning: "Закрепление отправителей",
    feature_per_alias_rules:
      "Правила для псевдонимов (блокировка и фильтрация)",
    feature_alias_stats_restore: "Статистика и восстановление псевдонимов",
    feature_soft_delete_restore: "Мягкое удаление и восстановление",
    feature_alias_directory: "Автосоздание каталогов",
    feature_instant_alias_delete: "Мгновенное удаление псевдонимов",
    feature_reverse_alias: "Ответ от псевдонима",
    first_addon_discount_applied:
      "Первые {{months}} месяцев со скидкой {{percent}}%",
    first_addon_discount_applied_singular:
      "Первый месяц со скидкой {{percent}}%",
    credits_will_be_applied:
      "{{amount}} в виде кредитов будет применено при оформлении",
    minimize_sidebar: "Свернуть боковую панель",
    minimize_sidebar_description:
      "Свернуть боковую панель до значков для экономии места",
    create_alias_display_name_label: "Отображаемое имя (необязательно)",
    create_alias_display_name_placeholder: "Показывается как имя отправителя",
    create_alias_note_label: "Заметка (необязательно)",
    create_alias_note_placeholder: "Видно только вам",
    alias_availability_on_save: "Доступность проверяется при сохранении.",
    alias_decrypt_failed_title: "Не удалось расшифровать этот псевдоним",
    alias_decrypt_failed_hint:
      "Его данные недоступны на этом устройстве. Чтобы исправить это, войдите снова или восстановите ключи.",
    alias_orphaned_title: "Этот псевдоним по-прежнему получает почту",
    alias_orphaned_hint:
      "Его название зашифровано вашим прежним паролем, поэтому это устройство не может его прочитать. Если вы помните адрес, название можно восстановить. Письма на этот адрес по-прежнему приходят, а полный адрес виден в заголовке каждого доставленного сообщения.",
    alias_restore_action: "Восстановить псевдоним",
    alias_restore_prompt:
      "Введите адрес. Aster сверит его с этим псевдонимом, прежде чем восстановить название.",
    alias_restore_placeholder: "Адрес",
    alias_restore_confirm: "Восстановить",
    alias_restore_mismatch:
      "Этот адрес не совпадает с псевдонимом. Проверьте заголовок доставленного сообщения.",
    alias_restore_failed:
      "Не удалось восстановить псевдоним. Попробуйте снова.",
    recently_deleted_load_failed:
      "Не удалось загрузить недавно удалённые псевдонимы. Попробуйте снова.",
    ghost_aliases_info:
      "Призрачные псевдонимы временны и истекают автоматически, поэтому их не нужно удалять вручную. Используйте их для одноразовых регистраций или там, где не нужен постоянный адрес.",
    recently_deleted_aliases_title: "Недавно удалённые",
    recently_deleted_aliases_description:
      "Восстановите удалённый псевдоним. Удалённые псевдонимы хранятся ограниченное время.",
    recently_deleted_aliases_empty: "Нет недавно удалённых псевдонимов",
    alias_deleted_at: "Удалён {{ date }}",
    restore_alias_action: "Восстановить",
    alias_restored: "Псевдоним восстановлен",
    failed_restore_alias:
      "Не удалось восстановить этот псевдоним. Попробуйте снова.",
    recently_deleted_empty_trash: "Очистить корзину",
    delete_alias_permanently_action: "Удалить навсегда",
    purge_alias_confirm_title: "Удалить псевдоним навсегда?",
    purge_alias_confirm_message:
      "Удалить {{ address }} навсегда? Это действие нельзя отменить. Адрес остаётся зарезервированным за вашей учётной записью, поэтому никто другой не сможет его занять.",
    alias_purged: "Псевдоним удалён навсегда",
    failed_purge_alias: "Не удалось удалить этот псевдоним. Попробуйте снова.",
    empty_trash_confirm_title: "Очистить недавно удалённые?",
    empty_trash_confirm_message:
      "Удалить навсегда все {{ count }} псевдонимов в разделе «Недавно удалённые»? Это действие нельзя отменить. Адреса остаются зарезервированными за вашей учётной записью, поэтому никто другой не сможет их занять.",
    empty_trash_confirm_message_one:
      "Удалить навсегда {{ count }} псевдоним в разделе «Недавно удалённые»? Это действие нельзя отменить. Адрес остаётся зарезервированным за вашей учётной записью, поэтому никто другой не сможет его занять.",
    empty_trash_confirm_message_few:
      "Удалить навсегда все {{ count }} псевдонима в разделе «Недавно удалённые»? Это действие нельзя отменить. Адреса остаются зарезервированными за вашей учётной записью, поэтому никто другой не сможет их занять.",
    trash_emptied: "Недавно удалённые очищены",
    failed_empty_trash:
      "Не удалось очистить «Недавно удалённые». Повторите попытку.",
    recently_deleted_directories_title: "Недавно удалённые",
    recently_deleted_directories_description:
      "Восстановите удалённый каталог. Удалённые каталоги не принимают новую почту, пока не будут восстановлены.",
    directory_restored: "Каталог восстановлен",
    failed_restore_directory:
      "Не удалось восстановить этот каталог. Попробуйте снова.",
    purge_directory_confirm_title: "Удалить каталог навсегда?",
    purge_directory_confirm_message:
      "Удалить {{ key }}@{{ domain }} навсегда? Это действие нельзя отменить. Каталог останется закреплён за вашей учётной записью, и никто другой не сможет его занять.",
    directory_purged: "Каталог удалён навсегда",
    failed_purge_directory:
      "Не удалось удалить этот каталог. Попробуйте снова.",
    empty_directory_trash_confirm_message:
      "Удалить навсегда все каталоги ({{ count }}) из «Недавно удалённых»? Это действие нельзя отменить. Каталоги останутся закреплены за вашей учётной записью, и никто другой не сможет их занять.",
    empty_directory_trash_confirm_message_one:
      "Удалить навсегда каталог ({{ count }}) из «Недавно удалённых»? Это действие нельзя отменить. Каталог останется закреплён за вашей учётной записью, и никто другой не сможет его занять.",
    alias_stats_title: "Статистика",
    alias_stats_received: "Получено: {{ count }}",
    alias_stats_forwarded: "Переслано: {{ count }}",
    alias_stats_blocked: "Заблокировано: {{ count }}",
    alias_stats_replied: "Отвечено: {{ count }}",
    alias_stats_created: "Создан {{ date }}",
    alias_generate_random: "Сгенерировать случайный псевдоним",
    alias_pin: "Закрепить псевдоним",
    alias_unpin: "Открепить псевдоним",
    alias_pinned_toast: "Псевдоним закреплён",
    alias_unpinned_toast: "Псевдоним откреплён",
    alias_advanced: "Дополнительно",
    alias_advanced_hide: "Скрыть дополнительные",
    alias_advanced_show: "Дополнительные настройки",
    alias_details_title: "Подробности",
    alias_display_name_label: "Отображаемое имя",
    alias_note_label: "Заметка",
    alias_details_description:
      "Назовите этот псевдоним и отметьте, где он нужен.",
    alias_display_name_desc:
      "Показывается как имя отправителя, когда вы пишете с этого псевдонима.",
    alias_note_desc: "Личная заметка о назначении этого псевдонима.",
    alias_websites_desc: "Сайты, где вы регистрировались с этим псевдонимом.",
    alias_watch_label: "Предупреждать о неожиданных отправителях",
    alias_watch_desc:
      "Показывает заметку, если отправитель не соответствует сайтам выше. Лучше всего для псевдонима, который вы используете лишь на нескольких сайтах.",
    alias_stats_description: "Сколько почты обработал этот псевдоним.",
    alias_usage_used_of: "Использовано {{ used }} из {{ max }} псевдонимов",
    domain_usage_used_of: "Использовано доменов: {{ used }} из {{ max }}",
    directory_usage_used_of: "Использовано каталогов: {{ used }} из {{ max }}",
    alias_directory_name_label: "Название каталога",
    alias_format_characters: "Буквы и цифры",
    alias_usage_unlock: "Снять ограничение",
    alias_usage_nudge:
      "В платные планы входят безлимитные псевдонимы, свои домены, правила псевдонимов и закрепление отправителей.",
    alias_sender_pin_mode_label: "Режим",
    alias_feature_locked_stats:
      "Перейдите на платный план, чтобы видеть активность этого псевдонима.",
    alias_feature_locked_delivery_log:
      "Перейдите на платный план, чтобы видеть заблокированные письма.",
    alias_paid_badge: "Платно",
    alias_field_display_name_label: "Отображаемое имя",
    alias_field_note_label: "Заметка",
    alias_field_websites_label: "Веб-сайты",
    alias_sender_pinning_title: "Закрепление отправителей",
    alias_sender_pinning_info:
      "Выберите, кто может отправлять письма на этот псевдоним. При значении «Выкл.» написать вам может любой. «Закрепить за первым отправителем» принимает письма только от того, кто первым напишет на этот псевдоним, что удобно для разовых регистраций. «Белый список» принимает письма только от добавленных вами людей.",
    alias_sender_pinning_description:
      "Управляйте тем, какие отправители могут достичь этого псевдонима.",
    alias_sender_pin_mode_off: "Выкл.",
    alias_sender_pin_mode_off_hint: "Принимать почту от кого угодно.",
    alias_sender_pin_mode_lock_first: "Закрепить за первым отправителем",
    alias_sender_pin_mode_lock_first_hint:
      "После того как первый отправитель напишет на этот псевдоним, принимаются письма только от него.",
    alias_sender_pin_mode_allowlist: "Белый список",
    alias_sender_pin_mode_allowlist_hint:
      "Принимаются только добавленные вами ниже отправители.",
    alias_sender_add: "Добавить отправителя",
    alias_sender_add_from_contacts: "Добавить из контактов",
    alias_sender_pick_title: "Добавить отправителей из контактов",
    alias_sender_pick_description:
      "Выберите, кто может писать на этот адрес. Каждый выбранный контакт попадает в белый список, и его можно удалить в любой момент.",
    alias_sender_pick_select_all: "Выбрать все",
    alias_sender_pick_selected: "Выбрано: {{count}}",
    alias_sender_pick_selected_one: "Выбрано: {{count}}",
    alias_sender_pick_already_added: "Уже добавлен",
    alias_sender_pick_blocked: "Заблокирован",
    alias_sender_pick_no_contacts_title: "Нет контактов с адресом эл. почты",
    alias_sender_pick_no_contacts_description:
      "Здесь появятся контакты, сохраненные с адресом эл. почты.",
    alias_sender_pick_all_added: "Все ваши контакты уже в этом списке.",
    alias_sender_pick_limit:
      "За один раз можно добавить не более {{count}} отправителей.",
    alias_sender_pick_submit: "Добавить отправителей",
    alias_sender_pick_submit_count: "Добавить отправителей ({{count}})",
    alias_sender_pick_submit_count_one: "Добавить отправителей ({{count}})",
    alias_sender_pick_added: "Добавлено отправителей: {{count}}",
    alias_sender_pick_added_one: "Добавлено отправителей: {{count}}",
    alias_sender_pick_partial:
      "Добавлено отправителей: {{added}} из {{total}}. Остальные по-прежнему выбраны, чтобы можно было повторить попытку.",
    alias_sender_pick_address_count: "Адресов: {{count}}",
    alias_sender_pick_address_count_one: "Адресов: {{count}}",
    alias_sender_email_placeholder: "sender@example.com",
    alias_sender_list_empty: "Закреплённых отправителей пока нет.",
    alias_sender_unknown: "Закреплённый отправитель",
    alias_sender_added: "Отправитель добавлен",
    alias_sender_removed: "Отправитель удалён",
    alias_sender_add_failed:
      "Не удалось добавить этого отправителя. Попробуйте снова.",
    alias_sender_invalid: "Введите корректный адрес эл. почты.",
    alias_pin_mode_updated: "Закрепление отправителей обновлено",
    alias_toggle_failed: "Не удалось обновить псевдоним. Попробуйте снова.",
    alias_enabled_toast: "Псевдоним включён",
    alias_disabled_toast: "Псевдоним отключён",
    alias_delete_failed: "Не удалось удалить псевдоним. Попробуйте снова.",
    domain_address_delete_failed: "Не удалось удалить адрес. Попробуйте снова.",
    domain_delete_failed: "Не удалось удалить домен. Попробуйте снова.",
    aliases_load_failed:
      "Не удалось загрузить ваши псевдонимы. Попробуйте снова.",
    alias_rules_title: "Правила",
    alias_rules_info:
      "Правила обрабатывают почту до её попадания во входящие. В зависимости от отправителя или темы правило может заблокировать письмо, переместить его в корзину или добавить метку.",
    alias_rules_description:
      "Выполнять действия над входящей почтой, соответствующей вашим условиям.",
    alias_rules_empty: "Правил пока нет.",
    alias_rule_add: "Добавить правило",
    alias_rule_save: "Сохранить правило",
    alias_rule_added: "Правило добавлено",
    alias_rule_removed: "Правило удалено",
    alias_rule_updated: "Правило обновлено",
    alias_rule_save_failed:
      "Не удалось сохранить это правило. Попробуйте снова.",
    alias_rule_when: "Когда",
    alias_rule_then: "Тогда",
    alias_rule_add_condition: "Добавить условие",
    alias_rule_field_all: "Любое поле",
    alias_rule_field_from: "От кого",
    alias_rule_field_to: "Кому",
    alias_rule_field_subject: "Тема",
    alias_rule_op_contains: "содержит",
    alias_rule_op_equals: "равно",
    alias_rule_op_starts_with: "начинается с",
    alias_rule_op_ends_with: "заканчивается на",
    alias_rule_op_matches_regex: "соответствует регулярному выражению",
    alias_rule_value_placeholder: "значение",
    alias_rule_action_block: "Заблокировать",
    alias_rule_action_to_trash: "Переместить в корзину",
    alias_rule_action_label: "Применить метку",
    alias_rule_action_banner: "Показать баннер",
    alias_rule_action_subject_mask: "Маскировать тему",
    alias_rule_action_auto_reply: "Автоответ",
    alias_rule_action_label_placeholder: "метка",
    alias_rule_action_banner_placeholder: "текст баннера",
    alias_rule_action_subject_mask_placeholder: "заменяющая тема",
    alias_rule_action_auto_reply_placeholder: "сообщение автоответа",
    alias_rule_needs_action: "Выберите хотя бы одно действие.",
    alias_contacts_title: "Обратные контакты",
    alias_contacts_info:
      "Чтобы писать кому-либо с этого псевдонима, добавьте этого человека сюда. Он увидит ваш псевдоним в качестве отправителя, поэтому ваш настоящий адрес останется скрытым. Можно блокировать отдельные контакты, не затрагивая остальных.",
    alias_contacts_description:
      "Отслеживайте отправителей через обратный псевдоним для каждого контакта и блокируйте их по отдельности.",
    alias_contacts_empty: "Контактов пока нет.",
    alias_contact_add: "Добавить контакт",
    alias_contact_email_placeholder: "contact@example.com",
    alias_contact_unknown: "Контакт",
    alias_contact_added: "Контакт добавлен",
    alias_contact_removed: "Контакт удалён",
    alias_contact_add_failed:
      "Не удалось добавить этот контакт. Попробуйте снова.",
    alias_contact_block: "Заблокировать",
    alias_contact_unblock: "Разблокировать",
    alias_contact_blocked: "Заблокирован",
    alias_delivery_log_title: "Журнал заблокированной почты",
    alias_delivery_log_info:
      "Письма, заблокированные до попадания во входящие. Записи хранятся 30 дней.",
    alias_delivery_log_empty: "Нет заблокированных писем за последние 30 дней.",
    alias_delivery_log_reason_sender_pin: "Заблокировано фильтром отправителей",
    alias_delivery_log_reason_alias_rule: "Отклонено правилом",
    alias_delivery_log_reason_alias_disabled: "Псевдоним был отключён",
    alias_delivery_log_reason_unknown: "Заблокировано",
    alias_delivery_log_from: "От {{sender}}",
    alias_delivery_title: "Доставка",
    alias_delivery_folder: "Доставлять в",
    alias_delivery_folder_desc:
      "Письма на этот псевдоним попадают в выбранную вами папку. По умолчанию - «Входящие».",
    alias_delivery_folder_info:
      "Почта, отправленная на этот псевдоним, попадает в выбранную папку без каких-либо правил. Если письму соответствует правило, приоритет имеет папка из правила.",
    alias_delivery_folder_error:
      "Не удалось сохранить эту настройку. Попробуйте снова.",
    alias_delivery_folder_missing: "Удаленная папка",
    alias_delivery_label: "Метка",
    alias_delivery_label_desc:
      "Назначать метку каждому письму, приходящему на этот алиас.",
    alias_delivery_label_info:
      "Письма на этот псевдоним помечаются автоматически, правило не нужно. Метка добавляется независимо от того, в какую папку попадает письмо.",
    alias_delivery_label_none: "Без метки",
    alias_delivery_label_missing: "Удалённая метка",
    alias_apply_existing: "Применить к существующей почте",
    alias_apply_existing_desc:
      "Переместите письма, которые этот алиас уже получил, в выбранную папку и присвойте им выбранную метку.",
    alias_apply_existing_cancel: "Остановить",
    alias_apply_existing_started:
      "Настройки доставки применяются к имеющейся почте. Операция выполняется в фоне.",
    alias_apply_existing_failed:
      "Не удалось начать применение этих настроек. Попробуйте снова.",
    alias_apply_existing_cancel_failed:
      "Не удалось остановить эту операцию. Попробуйте снова.",
    alias_apply_existing_queued: "В очереди...",
    alias_apply_existing_progress:
      "Применение: проверено {{scanned}}, обновлено {{applied}}",
    alias_apply_existing_progress_total:
      "Применение: проверено {{scanned}} из {{total}}, обновлено {{applied}}",
    alias_apply_existing_done:
      "Готово: проверено {{scanned}}, обновлено {{applied}}",
    alias_apply_existing_canceled: "Остановлено: обновлено {{applied}}",
    alias_apply_existing_error:
      "Не удалось применить эти настройки к имеющейся почте. Попробуйте снова.",
    alias_apply_existing_unavailable:
      "Письма, которые уже есть в вашем аккаунте, нельзя переместить в спам.",
    alias_apply_existing_confirm_folder_label:
      "Письма, которые этот псевдоним уже получил, будут перемещены в {{folder}} и получат метку {{label}}. Письма в корзине и спаме останутся на месте.",
    alias_apply_existing_confirm_folder:
      "Письма, которые этот псевдоним уже получил, будут перемещены в {{folder}}. Письма в корзине и спаме останутся на месте.",
    alias_apply_existing_confirm_label:
      "Письма, которые этот псевдоним уже получил, получат метку {{label}}. Письма в корзине и спаме останутся на месте.",
    alias_delivery_label_error:
      "Не удалось сохранить эту настройку. Попробуйте снова.",
    alias_delivery_rule_note:
      'Правило "{{ rule }}" уже перемещает почту этого алиаса в {{ target }}.',
    alias_delivery_rule_conflict:
      'Правило "{{ rule }}" перемещает почту этого псевдонима в {{ rule_target }}, поэтому она не попадает в {{ target }}.',
    alias_delivery_label_rule_note:
      'Правило "{{ rule }}" уже помечает почту этого алиаса меткой {{ target }}.',
    alias_delivery_label_rule_conflict:
      'Правило "{{ rule }}" помечает почту этого алиаса меткой {{ rule_target }}, а не {{ target }}.',
    alias_relay_title: "Доставка",
    alias_relay_description:
      "Выберите, как доставляется почта на этот псевдоним.",
    alias_relay_mode_native: "Встроенный",
    alias_relay_mode_native_hint:
      "Почта остаётся в вашем зашифрованном почтовом ящике Aster.",
    alias_relay_mode_relay: "Ретрансляция",
    alias_relay_mode_relay_hint:
      "Пересылать почту на подконтрольный вам внешний адрес.",
    alias_relay_not_private_warning:
      "Ретрансляция на внешний адрес не обеспечивает сквозную конфиденциальность. Провайдер получателя может читать пересылаемую почту.",
    alias_relay_destinations_title: "Пересылать на",
    alias_relay_destination_empty: "Адресатов пока нет.",
    alias_relay_destination_unknown: "Адресат",
    alias_relay_destination_placeholder: "you@external.com",
    alias_relay_destination_add: "Добавить адресата",
    alias_relay_destination_added: "Адресат добавлен",
    alias_relay_destination_removed: "Адресат удалён",
    alias_relay_destination_add_failed:
      "Не удалось добавить этого адресата. Попробуйте снова.",
    alias_relay_pgp_key: "Открытый ключ PGP (необязательно)",
    alias_relay_pgp_key_placeholder: "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    alias_relay_strip_trackers: "Удалять трекеры",
    alias_relay_keep_copy: "Сохранять копию в этом почтовом ящике",
    alias_relay_mode_updated: "Режим доставки обновлён",
    alias_directories_title: "Каталоги",
    alias_directories_info:
      "Выберите ключевое слово, и письмо на anything.keyword@{{domain}} автоматически создаст новый псевдоним, причём открывать приложение не нужно. Используйте это для регистрации в сервисах, не придумывая каждый раз новый адрес.",
    alias_directories_description:
      "Почта на anything.<key>@{{domain}} автоматически создаёт для вас псевдоним.",
    alias_directories_empty: "Каталогов пока нет.",
    alias_directory_key_label: "Ключ каталога",
    alias_directory_key_placeholder: "shopping",
    alias_directory_create: "Создать каталог",
    alias_directory_created: "Каталог создан",
    alias_directory_available: "Этот каталог доступен.",
    alias_directory_not_available: "Этот каталог уже занят.",
    alias_directory_removed: "Каталог удалён",
    alias_directory_separator_hint:
      "Перед именем каталога можно поставить точку, косую черту, плюс или знак номера.",
    alias_bulk_enabled: "Выбранные псевдонимы включены.",
    alias_bulk_disabled: "Выбранные псевдонимы выключены.",
    alias_bulk_update_partial_failed:
      "Не удалось обновить {{count}} из {{total}} псевдонимов.",
    alias_bulk_update_partial_failed_one:
      "Не удалось обновить {{count}} из {{total}} псевдонимов.",
    alias_bulk_delete_partial_failed:
      "Не удалось удалить {{count}} из {{total}} псевдонимов. Псевдоним можно удалить через 30 дней после создания.",
    alias_bulk_delete_partial_failed_one:
      "Не удалось удалить {{count}} из {{total}} псевдонимов. Псевдоним можно удалить через 30 дней после создания.",
    alias_directory_create_failed:
      "Не удалось создать этот каталог. Попробуйте снова.",
    alias_directory_auto_create: "Автосоздание псевдонимов",
    alias_directory_pattern_hint:
      "Отправьте на anything.{{ key }}@{{ domain }}, чтобы создать новый псевдоним.",
    alias_directory_color: "Цвет",
    alias_directory_updated: "Каталог обновлён",
    alias_feature_locked_directories:
      "Каждый адрес в каталоге становится псевдонимом, когда на него впервые приходит письмо.",
    alias_feature_locked_rules:
      "Перейдите на другой план, чтобы использовать правила псевдонимов.",
    alias_feature_locked_relay:
      "Перейдите на другой план, чтобы использовать внешнюю ретрансляцию.",
    alias_feature_locked_contacts:
      "Перейдите на другой план, чтобы использовать контакты обратных псевдонимов.",
    alias_feature_locked_sender_pinning:
      "Перейдите на другой план, чтобы использовать закрепление отправителей.",
    requires_plan: "Требуется {{plan}}",
    alias_domain_group_extra: "Дополнительные домены",
    alias_domain_requires_plan:
      "Этот домен доступен на тарифе {{plan}} и выше.",
    alias_feature_locked_view_plans: "Посмотреть планы",
    alias_feature_locked_upgrade_plan: "Улучшить план",
    alias_feature_locked_upgrade_cta: "Улучшить",
    feature_requires_upgrade:
      "Эта функция требует расширенного тарифного плана.",
    alias_rule_cancel: "Отмена",
    alias_rule_close: "Закрыть конструктор правил",
    alias_rule_field_label: "Поле",
    alias_rule_operator_label: "Условие",
    alias_rule_value_label: "Значение",
    alias_rule_new_title: "Новое правило",
    alias_rule_edit_title: "Изменить правило",
    alias_rule_save_changes: "Сохранить изменения",
    alias_rule_needs_condition: "Добавьте хотя бы одно условие.",
    alias_rule_match_all_emails: "Сопоставить все письма",
    alias_tab_aliases: "Псевдонимы",
    alias_tab_domains: "Домены",
    alias_tab_directories: "Каталоги",
    alias_tab_ghost: "Призрачные псевдонимы",
    alias_tab_sending: "Отправка",
    sending_blocks_title: "Отправка",
    sending_blocks_description:
      "Выберите, с каких адресов можно отправлять почту. Если отключить отправку для адреса, он продолжит получать почту.",
    sending_blocks_search_placeholder: "Поиск адресов",
    sending_blocks_empty: "У вас пока нет псевдонимов или адресов домена.",
    sending_blocks_sending_allowed: "Отправка разрешена",
    sending_blocks_toggle_label: "Разрешить отправку с {{ email }}",
    sending_blocks_update_failed:
      "Не удалось обновить отправку для этого адреса. Повторите попытку.",
    encryption_pq_heading: "Постквантовая защита",
    encryption_pq_detail:
      "Если у обоих аккаунтов Aster есть совместимые ключи, приложение объединяет классическое согласование ключей с ML-KEM-768 и выводит общий секрет с помощью HKDF-SHA-256. Это помогает защитить сообщения от будущих квантовых атак.",
    encryption_pq_compatibility:
      "Стандартный OpenPGP остается доступным для совместимых получателей за пределами Aster. Для постквантовой защиты нужны совместимые ключи получателя.",
    export_private_key_confirm:
      "Я понимаю риски и буду хранить свой закрытый ключ в безопасности.",
    ghost_aliases_send_explanation:
      "Создайте временный адрес отправки в окне создания письма, чтобы ваш основной адрес оставался скрытым.",
    ghost_aliases_receive_explanation:
      "Ответы и продолжающиеся переписки разрешены. Для почты, которую нужно только получать, используйте обычные псевдонимы.",
    ghost_aliases_policy_explanation:
      "Вы несете ответственность за созданные вами псевдонимы. Aster может расследовать злоупотребления и ограничивать аккаунты в соответствии со своими условиями.",
    sending_blocks_primary_always_enabled:
      "Отправка всегда включена для вашего основного адреса.",
    sending_blocks_primary_label: "Основной адрес",
    sending_blocks_all_disabled:
      "Отправка отключена для всех адресов, поэтому вы не можете отправлять почту. Чтобы отправлять почту, включите отправку хотя бы для одного адреса.",
    alias_tab_preferences: "Настройки",
    alias_search_placeholder: "Поиск псевдонимов...",
    alias_filter_all: "Все",
    alias_filter_enabled: "Включённые",
    alias_filter_disabled: "Отключённые",
    alias_filter_hidden: "Скрытые",
    alias_sort_label: "Сортировка",
    alias_sort_newest: "Сначала новые",
    alias_sort_oldest: "Сначала старые",
    alias_sort_az: "Адрес A–Z",
    alias_sort_za: "Адрес Z–A",
    alias_sort_recent: "Последнее получение",
    alias_last_received: "Последнее получение: {{time}}",
    alias_never_received: "Писем ещё не было",
    alias_bulk_edit: "Массовое редактирование",
    alias_bulk_selected: "Выбрано: {{count}}",
    alias_bulk_enable: "Включить",
    alias_bulk_disable: "Отключить",
    alias_bulk_delete: "Удалить",
    alias_bulk_select_all: "Выбрать все",
    alias_format_words: "Слова",
    alias_format_uuid: "UUID",
    alias_directory_separator: "Разделитель",
    alias_export_csv: "Экспорт в CSV",
    alias_export_title: "Экспорт алиасов",
    alias_export_description:
      "Выберите, что включить. Файл создаётся в вашем браузере и никогда не отправляется на наши серверы.",
    alias_export_format_csv: "CSV (таблица)",
    alias_export_format_json: "JSON",
    alias_export_confirm_description: "Проверьте, что вы собираетесь скачать.",
    alias_export_source_aliases: "Псевдонимы",
    alias_export_source_domain_addresses: "Адреса собственного домена",
    alias_export_source_directories: "Каталоги",
    alias_export_source_ghost: "Ghost-псевдонимы",
    alias_export_source_count: "Записей: {{count}}",
    alias_export_source_count_one: "{{count}} запись",
    alias_export_choose_columns: "Выбрать столбцы (выбрано: {{count}})",
    alias_export_hide_columns: "Скрыть столбцы",
    alias_export_include_label: "Включить",
    alias_export_columns_button: "Столбцы",
    alias_export_format_label: "Формат файла",
    alias_export_column_address: "Адрес",
    alias_export_column_display_name: "Отображаемое имя",
    alias_export_column_note: "Заметка",
    alias_export_column_websites: "Сайты",
    alias_export_column_enabled: "Включён",
    alias_export_column_created_at: "Создан",
    alias_export_column_directory: "Каталог",
    alias_export_column_domain: "Домен",
    alias_export_column_auto_create: "Автосоздание",
    alias_export_column_color: "Цвет",
    alias_export_column_expires_at: "Истекает",
    alias_export_warning_title: "Этот файл не зашифрован",
    alias_export_warning_body:
      "Любой, кто его откроет, увидит все псевдонимы, заметки и сайты. Храните его в менеджере паролей или на зашифрованном диске.",
    alias_export_summary: "{{count}} записи в {{files}}.",
    alias_export_download: "Скачать",
    alias_export_incomplete:
      "Загружено только {{loaded}} из {{total}} псевдонимов. Обновите список псевдонимов и повторите попытку, чтобы резервная копия была полной.",
    alias_export_undecryptable:
      "Не удалось расшифровать псевдонимов: {{count}}. Они не включены.",
    alias_export_undecryptable_one:
      "Не удалось расшифровать {{count}} псевдоним. Он не включён.",
    alias_export_undecryptable_ghost:
      "Не удалось расшифровать ghost-псевдонимов: {{count}}. Они не включены.",
    alias_export_undecryptable_ghost_one:
      "Не удалось расшифровать {{count}} ghost-псевдоним. Он не включён.",
    alias_export_load_failed:
      "Не удалось загрузить каталоги или ghost-псевдонимы.",
    alias_export_failed:
      "Не удалось экспортировать псевдонимы. Ничего не скачано.",
    alias_import_csv: "Импорт псевдонимов",
    alias_import_progress: "Импорт {{current}} из {{total}}...",
    alias_import_done: "Импортировано псевдонимов: {{count}}.",
    alias_import_done_one: "Импортировано псевдонимов: {{count}}.",
    alias_import_skipped: "Пропущено: {{skipped}} (неподдерживаемый домен).",
    alias_import_title: "Импорт псевдонимов",
    alias_import_drop_hint:
      "Перетащите сюда CSV, текстовый список или экспорт JSON, либо выберите файл",
    alias_import_choose_file: "Выбрать файл",
    alias_import_preview_title: "Предпросмотр",
    alias_import_will_import: "Будет импортировано",
    alias_import_already_exists: "Уже существует",
    alias_import_unsupported_domain: "Неподдерживаемый домен",
    alias_import_skip_existing: "Пропустить существующие",
    alias_import_update_existing: "Снова включить, если отключён",
    alias_import_confirm: "Импортировать {{count}} псевдонимов",
    alias_import_confirm_one: "Импортировать {{count}} псевдоним",
    alias_import_confirm_few: "Импортировать {{count}} псевдонима",
    alias_import_summary_created: "Импортировано: {{count}}",
    alias_import_summary_re_enabled: "Снова включено: {{count}}",
    alias_import_summary_skipped: "Уже существовало: {{count}}",
    alias_import_summary_invalid: "Недействительно: {{count}}",
    alias_import_summary_unselected: "Не выбрано: {{count}}",
    alias_import_summary_failed: "Не удалось: {{count}}",
    alias_import_failed_hint:
      "Адрес нельзя импортировать, если он уже используется, в том числе в другом аккаунте Aster Mail, если он использовался ранее или если достигнут лимит псевдонимов вашего тарифа.",
    alias_import_error_no_aliases:
      "В этом файле не найдено псевдонимов для импорта.",
    alias_import_protonpass_encrypted_error:
      "Этот экспорт Proton Pass зашифрован. Используйте «Экспорт без шифрования» в Proton Pass, затем повторите импорт.",
    alias_import_target_domain: "Импортировать в",
    alias_import_invalid: "Недействительно",
    alias_import_col_address: "Адрес",
    alias_import_col_status: "Статус",
    alias_pref_section: "Настройки",
    alias_pref_default_domain: "Домен по умолчанию",
    alias_pref_default_domain_desc:
      "Домен, используемый при создании новых псевдонимов.",
    alias_pref_sender_format: "Формат отображения отправителя",
    alias_pref_sender_format_desc:
      "Как отображаются имена отправителей при пересылке почты на ваш псевдоним.",
    alias_pref_sender_via: "Имя через email",
    alias_pref_sender_at: "Имя - email на домене",
    alias_pref_readable_reverse: "Включать отправителя в обратные псевдонимы",
    alias_pref_readable_reverse_desc:
      "Новые обратные псевдонимы будут использовать адрес отправителя, чтобы вы сразу видели, кто пишет.",
    alias_pref_always_expand: "Всегда показывать детали псевдонима",
    alias_pref_always_expand_desc:
      "Показывать полную панель настроек псевдонима по умолчанию вместо того, чтобы скрывать её за значком шестерёнки.",
    alias_pref_unsubscribe_action: "Действие кнопки отписки",
    alias_pref_unsubscribe_action_desc:
      "Что происходит при нажатии кнопки отписки в пересланном письме.",
    alias_pref_unsubscribe_preserve: "Использовать исходную политику",
    alias_pref_unsubscribe_disable_alias: "Отключить псевдоним",
    alias_pref_unsubscribe_block_contact: "Заблокировать отправителя",
    alias_pref_disabled_response: "Ответ на заблокированную почту",
    alias_pref_disabled_response_desc:
      "Что происходит, когда вам пишет заблокированный отправитель или кто-то пишет на отключённый псевдоним или адрес.",
    alias_pref_disabled_ignore: "Молча игнорировать",
    alias_pref_disabled_reject: "Отклонять (с возвратом)",
    alias_pref_delete_action: "При удалении псевдонима",
    alias_pref_delete_action_desc:
      "Выберите, отправлять ли удалённые псевдонимы в корзину (восстановимы 30 дней) или удалять сразу.",
    alias_pref_sender_format_info:
      "Как имя отправителя отображается в пересылаемых письмах.",
    alias_pref_readable_reverse_info:
      "Когда включено, обратные адреса псевдонимов содержат e-mail отправителя, чтобы вы сразу видели, кто пишет.",
    alias_pref_always_expand_info:
      "Автоматически показывает полную панель настроек каждого псевдонима вместо того, чтобы прятать её за значком шестерёнки.",
    alias_pref_unsubscribe_action_info:
      "Что происходит при нажатии кнопки отписки в пересланном письме.",
    alias_pref_disabled_response_info:
      "Если вы выберете игнорирование, отправитель ничего не узнает. Письма заблокированного отправителя обрабатываются по вашей настройке блокировки, например перемещаются в спам, а письма на отключённый псевдоним или адрес удаляются. Если вы выберете отклонение, письмо будет отклонено, и отправитель получит уведомление о том, что оно не доставлено.",
    alias_pref_delete_action_info:
      "Перемещение в корзину сохраняет удалённые псевдонимы восстановимыми 30 дней. Удаление сразу убирает их безвозвратно.",
    alias_pref_delete_trash: "Переместить в корзину",
    alias_pref_delete_immediate: "Удалить сразу",
    alias_activity_title: "Активность (за последние 14 дней)",
    alias_activity_received: "Получено: {{count}}",
    alias_activity_forwarded: "Переслано: {{count}}",
    alias_activity_blocked: "Заблокировано: {{count}}",
    alias_activity_empty: "Пока нет активности",
    alias_transfer: "Передать псевдоним",
    alias_transfer_title: "Передача псевдонима",
    alias_transfer_warning:
      "После передачи у вас больше не будет доступа к этому псевдониму.",
    alias_transfer_recipient_label: "Эл. почта получателя",
    alias_transfer_recipient_placeholder: "user@astermail.org",
    alias_transfer_confirm: "Передать",
    alias_transfer_success: "Псевдоним передан.",
    low_network_mode_section_title: "Производительность",
    low_network_mode_label: "Режим низкого трафика",
    low_network_mode_description:
      "Пропускает фото профиля, фавиконки, внешние изображения и предзагрузку писем, а все письма показывает обычным текстом. Полезно при медленном или лимитированном соединении.",
    low_network_mode_active_banner: "Режим низкого трафика активен",
    info_saved_images_title: "Что такое сохраненные изображения?",
    info_saved_images_description:
      "Когда вы открываете письмо, Aster сохраняет зашифрованную копию его изображений на этом устройстве, чтобы при повторном открытии не связываться с отправителем. Очистка освобождает место на этом устройстве и не удаляет письма. Изображения загрузятся снова, когда вы в следующий раз откроете письмо с ними.",
    info_low_network_mode_title: "Что делает режим низкого трафика?",
    info_low_network_mode_description:
      "Блокирует все необязательные сетевые запросы, чтобы Aster оставался удобным при медленном или лимитированном соединении. Отключает фото профиля, логотипы отправителей, фавиконки доменов, внешние изображения в письмах, предзагрузку писем, пользовательские шрифты, предпросмотр вложений и звуки уведомлений. Все письма отображаются обычным текстом, а цепочки писем ограничены 4 сообщениями. Этот режим включается автоматически при соединениях 2G или Save-Data. Также его можно включить, добавив ?low_bandwidth=1 к URL.",
    fam_org_tab_overview: "Обзор",
    fam_org_tab_members: "Участники",
    fam_org_tab_groups: "Группы",
    fam_org_tab_activity: "Активность",
    fam_org_tab_filters: "Фильтры",
    fam_org_tab_domains: "Домены",
    fam_org_tab_security: "Безопасность",
    fam_org_tab_retention: "Хранение данных",
    fam_org_groups_name_placeholder: "Название группы",
    fam_org_groups_prefix_placeholder: "Префикс",
    fam_org_groups_domain_placeholder: "Выбрать домен",
    fam_org_groups_create: "Создать",
    fam_org_groups_info_title: "Группы организации",
    fam_org_groups_info_desc:
      "Группа объединяет нескольких участников под одним общим адресом. Письма, отправленные на адрес группы, доставляются каждому её участнику, что удобно для общих ящиков, таких как family@ или parents@. Префикс адреса необязателен.",
    fam_org_groups_prefix_hint:
      "Введите префикс, чтобы назначить адрес электронной почты группы",
    fam_org_groups_address_preview: "Адрес группы: ",
    fam_org_groups_address_in_use:
      "Этот адрес уже используется псевдонимом или другой группой",
    fam_org_groups_empty_title: "Групп пока нет",
    fam_org_groups_empty_desc:
      "Создайте группу, чтобы направлять письма сразу нескольким членам семьи.",
    fam_org_groups_has_email_title: "Есть адрес электронной почты",
    fam_org_member_groups_empty_title: "Пока нет групп",
    fam_org_member_groups_empty_desc: "Вас ещё не добавили ни в одну группу.",
    fam_org_groups_default_domain: "@your-domain.com",
    fam_org_groups_delete: "Удалить группу",
    fam_org_groups_no_members: "Нет участников.",
    fam_org_groups_add_someone: "Добавить кого-нибудь",
    fam_org_groups_remove: "Удалить",
    fam_org_groups_remove_from_group: "Удалить из группы",
    fam_org_groups_select_member: "Выберите участника...",
    fam_org_groups_add: "Добавить",
    fam_org_groups_cancel: "Отмена",
    fam_org_groups_add_member: "Добавить участника",
    fam_org_groups_delete_title: "Удалить группу?",
    fam_org_groups_delete_body:
      "Группа будет удалена безвозвратно, а все её участники исключены. Это действие нельзя отменить.",
    fam_org_groups_delete_confirm: "Удалить группу",
    fam_org_groups_created: "Группа создана",
    fam_org_groups_deleted: "Группа удалена",
    fam_org_groups_member_added: "Участник добавлен",
    fam_org_groups_member_removed: "Участник удалён",
    fam_org_groups_load_failed: "Не удалось загрузить группы",
    fam_org_groups_members_load_failed: "Не удалось загрузить участников",
    fam_org_groups_create_failed: "Не удалось создать группу",
    fam_org_groups_delete_failed: "Не удалось удалить группу",
    fam_org_groups_remove_failed: "Не удалось удалить участника",
    fam_org_groups_add_failed: "Не удалось добавить участника",
    fam_org_groups_search_placeholder: "Поиск участников...",
    fam_org_groups_no_available: "Нет доступных участников для добавления",
    fam_org_event_member_joined: "Участник присоединился",
    fam_org_event_member_removed: "Участник удалён",
    fam_org_event_member_left: "Участник покинул",
    fam_org_event_admin_transferred: "Права администратора переданы",
    fam_org_event_group_created: "Группа создана",
    fam_org_event_group_deleted: "Группа удалена",
    fam_org_event_filter_created: "Фильтр создан",
    fam_org_event_domain_shared: "Домен предоставлен",
    fam_org_event_retention_updated: "Хранение обновлено",
    fam_org_event_security_policy_updated: "Безопасность обновлена",
    fam_org_event_invite_sent: "Приглашение отправлено",
    fam_org_event_invite_revoked: "Приглашение отозвано",
    fam_org_event_storage_updated: "Хранилище обновлено",
    fam_org_event_security_notify_sent: "Напоминание о 2FA отправлено",
    fam_org_activity_someone: "Кто-то",
    fam_org_activity_member_joined: "{{target}} присоединился к семье",
    fam_org_activity_member_joined_generic: "Участник присоединился",
    fam_org_activity_member_removed: "{{actor}} удалил {{target}}",
    fam_org_activity_member_removed_generic: "{{actor}} удалил участника",
    fam_org_activity_member_left: "{{target}} покинул семью",
    fam_org_activity_member_left_generic: "Участник покинул",
    fam_org_activity_admin_transferred:
      "{{actor}} передал права администратора {{target}}",
    fam_org_activity_admin_transferred_generic:
      "{{actor}} передал права администратора",
    fam_org_activity_group_created: "{{actor}} создал группу",
    fam_org_activity_group_deleted: "{{actor}} удалил группу",
    fam_org_activity_filter_created: "{{actor}} создал фильтр",
    fam_org_activity_domain_shared: "{{actor}} предоставил домен {{target}}",
    fam_org_activity_domain_shared_generic: "{{actor}} предоставил домен",
    fam_org_activity_retention_updated: "{{actor}} обновил политику хранения",
    fam_org_activity_security_policy_updated:
      "{{actor}} обновил политику безопасности",
    fam_org_activity_security_notify_sent:
      "{{actor}} отправил участникам напоминание о 2FA",
    fam_org_activity_invite_sent: "{{actor}} пригласил {{target}}",
    fam_org_activity_invite_sent_generic: "{{actor}} отправил приглашение",
    fam_org_activity_invite_revoked:
      "{{actor}} отозвал приглашение для {{target}}",
    fam_org_activity_invite_revoked_generic: "{{actor}} отозвал приглашение",
    fam_org_activity_storage_updated:
      "{{actor}} обновил хранилище для {{target}}",
    fam_org_activity_storage_updated_generic: "{{actor}} обновил хранилище",
    fam_org_activity_events: "{{count}} события",
    fam_org_activity_events_plural: "{{count}} событий",
    fam_org_activity_search_placeholder: "Поиск активности...",
    fam_org_activity_all_events: "Все события",
    fam_org_activity_empty_title: "Активности пока нет",
    fam_org_activity_empty_desc:
      "Здесь будут отображаться присоединения участников, изменения безопасности и административные действия.",
    fam_org_activity_cat_member_joins: "Присоединения участников",
    fam_org_activity_cat_security_changes: "Изменения безопасности",
    fam_org_activity_cat_filter_updates: "Обновления фильтров",
    fam_org_activity_cat_domain_sharing: "Предоставление доменов",
    fam_org_activity_cat_storage_changes: "Изменения хранилища",
    fam_org_activity_cat_invite_activity: "Активность приглашений",
    fam_org_activity_load_more: "Загрузить ещё",
    fam_org_activity_load_failed: "Не удалось загрузить активность",
    fam_org_filter_field_from: "Отправитель",
    fam_org_filter_field_to: "Получатель",
    fam_org_filter_field_domain: "Домен",
    fam_org_filter_field_subject: "Тема",
    fam_org_filter_field_ip: "IP отправителя",
    fam_org_filter_action_trash: "Переместить в корзину",
    fam_org_filter_action_block: "Заблокировать",
    fam_org_filter_action_archive: "Архивировать",
    fam_org_filter_action_tag: "Пометить",
    fam_org_filter_action_redirect: "Перенаправить",
    fam_org_filter_disable: "Отключить фильтр",
    fam_org_filter_enable: "Включить фильтр",
    fam_org_filter_delete: "Удалить фильтр",
    fam_org_filters_heading: "Фильтры всей организации",
    fam_org_filters_info_title: "Фильтры всей организации",
    fam_org_filters_info_desc:
      "Правила для входящей почты вашей семьи. Aster Mail сохраняет эти правила, но не применяет их к письмам.",
    fam_org_filters_new: "Новый фильтр",
    fam_org_filters_subtitle:
      "Aster Mail сохраняет эти фильтры, но не применяет их к письмам.",
    fam_org_filters_modal_title: "Новый фильтр всей организации",
    fam_org_filters_modal_desc:
      "Aster Mail сохраняет этот фильтр, но не применяет его к письмам.",
    fam_org_filters_name_label: "Название фильтра",
    fam_org_filters_name_placeholder: "напр. Блокировать спам-домен",
    fam_org_filters_condition_label: "Условие",
    fam_org_filters_condition_info_title: "Условие",
    fam_org_filters_condition_info_desc:
      "Выберите, какую часть входящего письма сопоставлять (отправитель, получатель, тему, домен или IP отправителя) и какое значение искать. Aster Mail сохраняет этот фильтр, но не применяет его к письмам.",
    fam_org_filters_field_from_option: "Отправитель (от кого)",
    fam_org_filters_field_to_option: "Получатель (кому)",
    fam_org_filters_field_domain_option: "Домен",
    fam_org_filters_field_subject_option: "Тема",
    fam_org_filters_field_ip_option: "IP отправителя",
    fam_org_filters_value_placeholder: "значение, домен, ключевое слово...",
    fam_org_filters_action_label: "Действие",
    fam_org_filters_action_info_title: "Действие",
    fam_org_filters_action_info_desc:
      "Что делать с почтой, которая соответствует условию: переместить в Корзину, заблокировать отправителя, архивировать, пометить или перенаправить на другой адрес. Aster Mail сохраняет этот фильтр, но не применяет его к письмам.",
    fam_org_filters_action_trash_option: "Переместить в корзину",
    fam_org_filters_action_block_option: "Заблокировать отправителя",
    fam_org_filters_action_archive_option: "Архивировать",
    fam_org_filters_action_tag_option: "Пометить",
    fam_org_filters_action_redirect_option: "Перенаправить",
    fam_org_filters_cancel: "Отмена",
    fam_org_filters_create: "Создать фильтр",
    fam_org_filters_empty_title: "Нет фильтров всей организации",
    fam_org_filters_empty_desc:
      "Здесь отображаются фильтры, которые вы сохраняете для семейного тарифа.",
    fam_org_filters_created: "Фильтр создан",
    fam_org_filters_deleted: "Фильтр удалён",
    fam_org_filters_load_failed: "Не удалось загрузить фильтры",
    fam_org_filters_create_failed: "Не удалось создать фильтр",
    fam_org_filters_update_failed: "Не удалось обновить фильтр",
    fam_org_filters_delete_failed: "Не удалось удалить фильтр",
    fam_org_domains_subtitle:
      "Предоставляйте пользовательские домены, чтобы члены семьи могли создавать на них псевдонимы.",
    fam_org_domains_loading: "Загрузка...",
    fam_org_domains_empty_title: "В этой семье нет пользовательских доменов",
    fam_org_domains_empty_desc:
      "Пользовательские домены позволяют членам семьи отправлять письма со своих собственных адресов @yourdomain.com.",
    fam_org_domains_add_domain: "Добавить домен",
    fam_org_domains_verified: "Подтверждён",
    fam_org_domains_unverified: "Не подтверждён",
    fam_org_domains_owned_by: "Принадлежит {{name}}",
    fam_org_domains_share: "Предоставить",
    fam_org_domains_share_enabled_title: "Предоставить участникам",
    fam_org_domains_share_disabled_title:
      "Сначала подтвердите DKIM, чтобы включить предоставление",
    fam_org_domains_add_member_placeholder: "Добавить участника...",
    fam_org_domains_add_btn: "Добавить",
    fam_org_domains_done: "Готово",
    fam_org_domains_shared_with: "Сейчас предоставлено",
    fam_org_domains_revoke: "Отозвать",
    fam_org_domains_shared: "Домен предоставлен",
    fam_org_domains_revoked: "Доступ к домену отозван",
    fam_org_domains_share_failed: "Не удалось предоставить домен",
    fam_org_domains_revoke_failed: "Не удалось отозвать доступ к домену",
    fam_org_domains_load_failed: "Не удалось загрузить домены",
    fam_org_2fa_banner:
      "{{count}} участника не включили двухфакторную аутентификацию",
    fam_org_2fa_banner_plural: "{{count}} участников не включили 2FA",
    fam_org_2fa_send_reminder: "Отправить напоминание",
    fam_org_2fa_sending: "Отправка...",
    fam_org_2fa_reminder_sent: "Напоминание отправлено",
    fam_org_2fa_reminder_sent_toast:
      "Напоминание отправлено {{count}} участникам",
    fam_org_2fa_reminder_sent_toast_one:
      "Напоминание отправлено {{count}} участнику",
    fam_org_2fa_reminder_rate_limited:
      "Напоминание уже было отправлено недавно. Вы можете отправить ещё одно через 24 часа.",
    fam_org_2fa_reminder_failed: "Не удалось отправить напоминание",
    fam_org_2fa_dismiss: "Закрыть",
    fam_org_2fa_summary: "{{withCount}} из {{total}} участников включили 2FA",
    fam_org_sec_require_2fa: "Требовать двухфакторную аутентификацию",
    fam_org_sec_require_2fa_desc:
      "Все участники должны включить 2FA для доступа к своим аккаунтам",
    fam_org_sec_require_2fa_info_title:
      "Требовать двухфакторную аутентификацию",
    fam_org_sec_require_2fa_info_desc:
      "Участникам будет предложено настроить двухфакторную аутентификацию, и они не смогут получить доступ к своему почтовому ящику, пока не сделают этого. Настоятельно рекомендуется для каждого семейного тарифа.",
    fam_org_sec_active: "Активно",
    fam_org_sec_grace: "Льготный период для новых участников",
    fam_org_sec_grace_desc:
      "Дней до принудительного включения 2FA после присоединения",
    fam_org_sec_grace_info_title: "Льготный период для новых участников",
    fam_org_sec_grace_info_desc:
      "Сколько дней недавно присоединившийся участник может пользоваться своим аккаунтом до того, как 2FA станет обязательной. Установите 0, чтобы требовать её сразу при присоединении.",
    fam_org_sec_days: "дней",
    fam_org_sec_max_sessions: "Максимум активных сеансов на участника",
    fam_org_sec_max_sessions_desc:
      "Ограничьте число одновременных входов с устройств. Оставьте пустым, чтобы не ограничивать.",
    fam_org_sec_max_sessions_info_title:
      "Максимум активных сеансов на участника",
    fam_org_sec_max_sessions_info_desc:
      "Максимальное число устройств или браузеров, на которых участник может быть авторизован одновременно. При превышении лимита самый старый сеанс завершается.",
    fam_org_sec_no_limit: "Без ограничения",
    fam_org_sec_sessions: "сеансов",
    fam_org_sec_auto_signout: "Автоматический выход через",
    fam_org_sec_auto_signout_desc:
      "Выходить участников из системы после N часов бездействия.",
    fam_org_sec_auto_signout_info_title: "Автоматический выход через",
    fam_org_sec_auto_signout_info_desc:
      "Участники автоматически выходят из системы после указанного числа часов без активности, и им нужно войти снова. Оставьте поле пустым, чтобы сеанс не завершался.",
    fam_org_sec_never: "Никогда",
    fam_org_sec_hours: "часов",
    fam_org_sec_saving: "Сохранение...",
    fam_org_sec_loading: "Загрузка...",
    fam_org_sec_compliance: "Соответствие участников",
    fam_org_sec_2fa_badge: "2FA",
    fam_org_sec_no_2fa_badge: "Без 2FA",
    fam_org_sec_imap_badge: "IMAP",
    fam_org_sec_session_count: "{{count}} активных сеанса",
    fam_org_sec_session_count_plural: "{{count}} активных сеансов",
    fam_org_sec_no_sessions: "Нет активных сеансов",
    fam_org_sec_last_seen: "последний раз в сети {{time}}",
    fam_org_sec_never_signed_in: "Ни разу не входил",
    fam_org_sec_load_failed: "Не удалось загрузить настройки безопасности",
    fam_org_sec_save_failed: "Не удалось сохранить изменения",
    fam_org_ret_intro:
      "Укажите, сколько дней письма остаются в корзине и спаме, прежде чем они безвозвратно удаляются. Если оставить поле пустым, семейный тариф не задаёт срок. Сроки действуют, только когда включён параметр «Применять ко всем участникам».",
    fam_org_ret_loading: "Загрузка...",
    fam_org_ret_trash: "Корзина",
    fam_org_ret_trash_hint: "Автоудаление почты из корзины",
    fam_org_ret_trash_info:
      "Сообщения удаляются безвозвратно через указанное число дней после перемещения в Корзину.",
    fam_org_ret_spam: "Спам",
    fam_org_ret_spam_hint: "Автоудаление спама (по умолчанию 30 дней)",
    fam_org_ret_spam_info:
      "Сообщения в папке Спам очищаются через указанное число дней. У большинства провайдеров по умолчанию 30.",
    fam_org_ret_sent: "Отправленные",
    fam_org_ret_sent_hint: "Сохраняется, но не применяется",
    fam_org_ret_sent_info:
      "Aster Mail сохраняет этот срок, но не удаляет из-за него отправленные письма.",
    fam_org_ret_all_mail: "Вся почта",
    fam_org_ret_all_mail_hint: "Сохраняется, но не применяется",
    fam_org_ret_all_mail_info:
      "Aster Mail сохраняет этот срок, но не удаляет из-за него никакие письма.",
    fam_org_ret_off: "Выкл.",
    fam_org_ret_days: "дней",
    fam_org_ret_enforce: "Применять ко всем участникам",
    fam_org_ret_enforce_info_title: "Применять ко всем участникам",
    fam_org_ret_enforce_info_desc:
      "Когда эта настройка включена, сроки для корзины и спама действуют для вашей учётной записи, а Aster Mail просит участников принять их. Сроки начинают действовать через 7 дней после того, как участник их примет. Когда она выключена, Aster Mail сохраняет сроки, но не применяет их ни к одной учётной записи.",
    fam_org_ret_enforce_on_desc:
      "Включено. Сроки для корзины и спама действуют для вашей учётной записи и для участников, которые их примут.",
    fam_org_ret_enforce_off_desc:
      "Выключено. Aster Mail сохраняет эти сроки, но не применяет их ни к одной учётной записи.",
    fam_org_ret_saving: "Сохранение...",
    fam_org_ret_confirm_title: "Применить хранение ко всем участникам?",
    fam_org_ret_confirm_body:
      "Письма в корзине и спаме старше этих сроков безвозвратно удаляются из вашей учётной записи. Когда кто-то присоединяется к вашему семейному тарифу, Aster Mail просит этого человека принять сроки, и они начинают действовать для его учётной записи через 7 дней. Удалённые письма нельзя восстановить.",
    fam_org_ret_confirm_cancel: "Отмена",
    fam_org_ret_confirm_action: "Применить ко всем участникам",
    fam_org_ret_load_failed: "Не удалось загрузить настройки хранения",
    fam_org_ret_save_failed: "Не удалось сохранить изменения",
    controlled_by_family_admin: "Управляется семейным администратором",
    fam_consent_title: "Требуется согласие участников",
    fam_consent_body:
      "Это изменение относится ко всему семейному тарифу. Запрос на согласие будет отправлен {{count}} участнику(-ам). Изменение вступит в силу только после того, как все участники примут его.",
    fam_consent_cancel: "Отмена",
    fam_consent_send: "Отправить запрос на согласие",
    fam_consent_sent_toast: "Запрос на согласие отправлен всем участникам",
    fam_consent_send_failed: "Не удалось отправить запрос на согласие",
    fam_consent_banner:
      "Изменения от администратора семьи ждут вашего одобрения: {{count}}",
    fam_consent_member_title: "Запросы на согласие от администратора",
    fam_consent_member_from: "Запрошено {{name}}",
    fam_consent_member_accept: "Принять",
    fam_consent_member_decline: "Отклонить",
    fam_consent_member_accepted_toast: "Изменение принято",
    fam_consent_member_declined_toast: "Изменение отклонено",
    family_rule_join:
      "Этот семейный план безвозвратно удаляет старые письма из корзины и спама. Если вы присоединитесь, вы примете эти сроки для своей учётной записи.",
    family_rule_line: "{{name}}: {{value}}",
    family_rule_not_set: "Семейный план не задаёт срок",
    family_rule_changed:
      "Правило удаления в семье изменилось. Проверьте новые сроки, прежде чем продолжить.",
    family_rule_claim_title: "Проверьте правило удаления в семье",
    family_rule_claim_body:
      "Этот семейный план безвозвратно удаляет старые письма из корзины и спама. Если вы продолжите, вы примете эти сроки для своей новой учётной записи.",
    family_rule_claim_accept: "Принять и продолжить",
    fam_rule_question_title: "Правило удаления из вашего семейного плана",
    fam_rule_question_body:
      "Администратор вашей семьи установил сроки хранения писем в корзине и спаме. Если вы согласитесь, письма старше этих сроков будут безвозвратно удаляться из вашей учётной записи, начиная с 7 дней после вашего согласия. Это касается и уже имеющихся писем.",
    fam_rule_question_earlier:
      "Сроки, которые вы приняли ранее, действуют ещё 7 дней после того, как вы примете новые.",
    fam_rule_question_decline:
      "Если вы откажетесь, будут действовать только ваши собственные сроки. Они могут быть короче семейных, и тогда письма удаляются раньше.",
    fam_rule_accepted_toast: "Правило удаления принято",
    fam_rule_declined_toast:
      "Правило удаления отклонено. Действуют ваши собственные сроки.",
    fam_rule_wait_title: "Правило удаления начнёт действовать {{date}}",
    fam_rule_wait_body:
      "Вы приняли эти сроки. Начиная с {{date}} старые письма в корзине и спаме безвозвратно удаляются из вашей учётной записи по этому правилу.",
    fam_rule_wait_note:
      "Если вы отмените правило, оно не начнёт действовать, а сроки, которые сегодня применяются к вашей учётной записи, останутся в силе. Они могут быть короче семейных сроков, и тогда письма удаляются раньше.",
    fam_rule_decline_waiting:
      "Если вы откажетесь, принятое ранее правило не начнёт действовать, а сроки, которые сегодня применяются к вашей учётной записи, останутся в силе. Они могут быть короче семейных сроков, и тогда письма удаляются раньше.",
    fam_rule_wait_cancel: "Отменить правило",
    fam_rule_canceled_toast: "Правило удаления отменено",
    fam_rule_decline_keeps:
      "Если вы откажетесь, останутся в силе сроки, которые вы приняли ранее.",
    fam_rule_decline_legacy:
      "Для вашей учётной записи уже действуют сроки семейного тарифа. Если вы откажетесь, будут действовать ваши собственные сроки. Они могут быть короче семейных, и тогда письма удаляются раньше.",
    fam_rule_declined_earlier_toast:
      "Правило удаления отклонено. Сроки, которые вы приняли ранее, остаются в силе.",
    fam_consent_retention_warning:
      "Если это изменение будет применено, письма в корзине и спаме старше новых сроков безвозвратно удаляются из вашей учётной записи, включая уже имеющиеся. Удаление начинается через 7 дней после применения изменения.",
    fam_consent_retention_binds:
      "Если это изменение будет применено, семейные сроки для корзины и спама будут действовать для вас, даже если ранее вы от них отказались. Тогда письма старше этих сроков безвозвратно удаляются из вашей учётной записи.",
    fam_consent_not_enforced:
      "{{name}}: эта настройка сохраняется, но Aster Mail не обеспечивает её соблюдение.",
    fam_consent_filter_not_enforced:
      "Этот фильтр сохраняется, но Aster Mail не применяет его к входящим письмам.",
    fam_consent_unknown_title: "Запрошено изменение вашего семейного тарифа",
    fam_consent_unreadable:
      "Aster Mail не может показать подробности этого изменения, поэтому принять его нельзя. Вы можете его отклонить.",
    fam_consent_filter_type: "Тип",
    fam_consent_filter_allow: "Разрешить",
    fam_consent_filter_scope: "Применяется к",
    fam_consent_filter_scope_all: "Вся семья",
    fam_consent_filter_scope_members: "Только участники",
    fam_consent_answer_failed: "Не удалось сохранить ответ. Повторите попытку.",
    fam_consent_change: "{{name}}: было {{old}}, станет {{new}}",
    fam_consent_note: "Примечание администратора: {{note}}",
    fam_consent_withdrawn: "Этот запрос отозван. Отвечать не нужно.",
    fam_consent_changed:
      "Этот запрос изменился. Проверьте его и ответьте снова.",
    fam_consent_gone: "Этот запрос уже закрыт или истёк.",
    fam_consent_imap: "Доступ по IMAP и SMTP",
    fam_consent_forwarding: "Блокировать пересылку на внешние адреса",
    fam_ret_member_answers:
      "Ответы участников: принято: {{accepted}}, ожидается: {{waiting}}, отклонено: {{declined}}",
    fam_ret_save_withdraws:
      "Сохранение изменений здесь отзывает любой открытый запрос согласия по этим срокам.",
    fam_org_event_consent_request_cancelled: "Запрос согласия отозван",
    fam_org_activity_consent_request_cancelled:
      "Запрос на согласие отозван после действия пользователя {{actor}}",
    fam_ret_unsaved_consent:
      "Изменения требуют согласия участников перед сохранением",
    fam_ret_request_consent: "Запросить согласие",
    fam_consent_retention_desc:
      "Обновить политику хранения данных, затрагивающую все учётные записи участников",
    fam_consent_filter_create_desc:
      "Добавить правило фильтрации для всех участников организации",
    fam_consent_filter_enable_desc:
      "Включить правило фильтрации для всех участников организации",
    fam_consent_security_desc:
      "Обновить политику безопасности, затрагивающую все учётные записи участников",
    fam_org_member_storage_updated: "Хранилище обновлено",
    fam_org_member_save: "Сохранить",
    fam_org_member_cancel: "Отмена",
    fam_org_member_no_2fa: "Без 2FA",
    fam_org_member_last_seen: "Последний раз в сети {{time}}",
    fam_org_member_pool_remaining: "{{count}} ГБ осталось в пуле",
    fam_org_time_never_seen: "Никогда не был в сети",
    fam_org_time_just_now: "только что",
    fam_org_time_minutes: "{{count}} минут назад",
    fam_org_time_hour: "{{count}} час назад",
    fam_org_time_hours: "{{count}} часов назад",
    fam_org_time_yesterday: "Вчера",
    fam_org_time_days: "{{count}} дней назад",
    fam_org_time_month: "{{count}} месяц назад",
    fam_org_time_months: "{{count}} месяцев назад",
    fam_org_time_year: "{{count}} год назад",
    fam_org_time_years: "{{count}} лет назад",
    fam_org_time_today: "сегодня",
    fam_org_time_one_day_ago: "1 день назад",
    fam_org_grace_banner:
      "Ваш семейный тариф истекает {{date}}. Продлите его, чтобы сохранить доступ.",
    fam_org_grace_banner_expired:
      "Ваш семейный тариф истёк {{date}}. Продлите его, чтобы восстановить доступ.",
    fam_org_grace_banner_soon:
      "Ваш семейный тариф скоро истекает. Продлите его, чтобы сохранить доступ.",
    fam_org_cancelled_banner:
      "Ваш семейный тариф отменён. Участники потеряют доступ.",
    fam_org_manage_billing: "Управление оплатой",
    fam_org_heading: "Семья",
    fam_org_status_active: "Активен",
    fam_org_status_expiring: "Истекает",
    fam_org_status_expired: "Истёк",
    fam_org_status_cancelled: "Отменён",
    fam_org_members_count:
      "Занято {{used}} из {{max}} мест, доступно {{count}} места",
    fam_org_members_count_plural:
      "занято мест: {{used}} из {{max}}, доступно: {{seats}}",
    fam_seats_breakdown:
      "{{members}} участников, {{invites}} приглашений, {{reserved}} зарезервированных адресов",
    fam_org_setting_up: "Настройка вашего семейного тарифа...",
    fam_org_refresh: "Обновить",
    fam_org_checklist_title: "Начните работу с семейным тарифом",
    fam_org_checklist_subscribe: "Оформите подписку на семейный тариф",
    fam_org_checklist_invite: "Пригласите первого участника",
    fam_org_checklist_security: "Проверьте настройки безопасности",
    fam_org_back_to_family: "Семья",
    fam_org_section_people: "Люди",
    fam_org_section_controls: "Управление",
    fam_org_meter_seats: "Места",
    fam_org_meter_assigned: "Выделенное хранилище",
    fam_org_unassigned_value: "Не распределено: {{size}}",
    fam_org_you_manage: "Вы управляете этим тарифом",
    fam_org_you_are_member: "Вы участник этого тарифа",
    fam_org_leave_desc: "Удалить свой аккаунт из семейного тарифа",
    fam_org_invite_title: "Пригласить",
    fam_org_row_members_desc: "Приглашайте людей и управляйте их хранилищем",
    fam_org_row_kids_desc: "Создавайте адреса для детей",
    fam_org_row_shared_desc:
      "Ящики, которыми могут пользоваться несколько участников",
    fam_org_row_groups_desc:
      "Адреса, которые доставляют почту нескольким участникам",
    fam_org_row_filters_desc: "Правила для почты всех участников",
    fam_org_row_domains_desc: "Собственные домены, общие для участников",
    fam_org_row_security_desc:
      "Требования к двухфакторной аутентификации и входу",
    fam_org_row_retention_desc: "Сколько хранится почта семьи",
    fam_org_row_activity_desc: "Последние изменения в семейном тарифе",
    fam_org_n_members: "Участники: {{count}}",
    fam_org_n_members_one: "{{count}} участник",
    fam_org_n_members_other: "Участники: {{count}}",
    fam_org_n_invites: "Приглашения: {{count}}",
    fam_org_n_invites_one: "{{count}} приглашение",
    fam_org_n_invites_other: "Приглашения: {{count}}",
    fam_org_n_reserved: "Зарезервированные адреса: {{count}}",
    fam_org_n_reserved_one: "{{count}} зарезервированный адрес",
    fam_org_n_reserved_other: "Зарезервированные адреса: {{count}}",
    fam_org_assigned_of_total: "Выделено {{used}} из {{total}}",
    fam_org_stat_members: "Участники",
    fam_org_stat_storage_used: "Использовано хранилища",
    fam_org_stat_unassigned: "Не назначено",
    fam_org_stat_seats_available: "Доступно {{count}} места",
    fam_org_stat_seats_available_plural: "{{count}} мест доступно",
    fam_org_stat_pending: "{{count}} в ожидании",
    fam_org_stat_of_total: "из {{total}} всего",
    fam_org_preview_more: "+{{count}} ещё",
    fam_org_preview_owner: "Владелец",
    fam_org_preview_manage: "Управление",
    fam_org_summary_security: "Безопасность",
    fam_org_summary_checking: "Проверка соответствия...",
    fam_org_summary_all_2fa: "У всех участников включена 2FA",
    fam_org_summary_partial_2fa: "{{compliant}}/{{total}} с 2FA",
    fam_org_seats_full_notice:
      "Все 2 места заняты. Перейдите на семейный тариф, чтобы добавить до 6 участников.",
    fam_org_upgrade: "Улучшить",
    fam_org_manage_billing_plan: "Управление оплатой и изменением тарифа",
    fam_org_no_members_title: "Пока нет участников",
    fam_org_no_members_desc:
      "Пригласите кого-нибудь, чтобы разделить этот семейный тариф",
    fam_org_members_info_title: "Участники",
    fam_org_members_info_desc:
      "Все участники вашего семейного тарифа. У каждого участника свой отдельный зашифрованный аккаунт. Как владелец, вы можете приглашать людей, задавать объём хранилища для каждого участника, передавать права владельца или удалять участников.",
    fam_org_add_member: "Добавить участника",
    fam_org_gb: "ГБ",
    fam_org_revoke_link_first: "Сначала отзовите существующую ссылку",
    fam_org_storage_used_label: "{{size}} использовано",
    fam_org_storage_remaining_label: "{{size}} осталось",
    fam_org_invite_cancel: "Отмена",
    fam_org_invite_allocated: "{{count}} ГБ выделено",
    fam_org_invite_sent_ago: "отправлено {{time}}",
    fam_org_wizard_welcome: "Добро пожаловать в ваш семейный тариф",
    fam_org_wizard_setup_desc: "Мастер настройки семейного тарифа",
    fam_org_wizard_storage_summary:
      "{{storage}} общего хранилища - до {{count}} участников",
    fam_org_wizard_feat_members: "Участники",
    fam_org_wizard_feat_members_desc:
      "Пригласите до {{count}} человек, задайте хранилище для каждого участника",
    fam_org_wizard_feat_security: "Безопасность",
    fam_org_wizard_feat_security_desc:
      "Требуйте 2FA, ограничивайте сессии, блокируйте пересылку",
    fam_org_wizard_feat_groups: "Группы",
    fam_org_wizard_feat_groups_desc:
      "Направляйте почту нескольким участникам сразу",
    fam_org_wizard_feat_filters: "Фильтры",
    fam_org_wizard_feat_filters_desc:
      "Правила блокировки, архивации и пометки для всей организации",
    fam_org_wizard_feat_domains: "Домены",
    fam_org_wizard_feat_domains_desc:
      "Делитесь пользовательскими доменами между участниками",
    fam_org_wizard_feat_retention: "Хранение",
    fam_org_wizard_feat_retention_desc:
      "Автоудаление корзины, спама и старой почты",
    fam_org_wizard_not_now: "Не сейчас",
    fam_org_wizard_get_started: "Начать",
    fam_org_wizard_invite_title: "Пригласите первого участника",
    fam_org_wizard_invite_desc:
      "Они получат письмо со ссылкой для присоединения.",
    fam_org_wizard_member_placeholder: "member@example.com",
    fam_org_wizard_storage_label: "Хранилище для этого участника",
    fam_org_wizard_pool_remaining: "{{count}} ГБ осталось в пуле",
    fam_org_wizard_back: "Назад",
    fam_org_wizard_skip: "Пропустить пока",
    fam_org_wizard_send_invite: "Отправить приглашение",
    fam_org_wizard_done_title_sent:
      "Приглашение отправлено. Изучите свой тариф.",
    fam_org_wizard_done_title: "Изучите свой семейный тариф",
    fam_org_wizard_done_desc_sent:
      "Приглашение отправлено на {{email}}. У них есть 7 дней, чтобы принять его.",
    fam_org_wizard_done_desc:
      "Здесь всё, что вы можете настроить во вкладках выше.",
    fam_org_wizard_invite_sent_to: "Приглашение отправлено на {{email}}",
    fam_org_wizard_grid_security: "Безопасность",
    fam_org_wizard_grid_security_desc:
      "Требуйте 2FA и задавайте ограничения сессий для всех участников",
    fam_org_wizard_grid_groups: "Группы",
    fam_org_wizard_grid_groups_desc:
      "Создавайте общие ящики, которые направляют почту нескольким участникам",
    fam_org_wizard_grid_filters: "Фильтры",
    fam_org_wizard_grid_filters_desc:
      "Блокируйте отправителей и применяйте правила ко всем ящикам участников",
    fam_org_wizard_grid_domains: "Домены",
    fam_org_wizard_grid_domains_desc:
      "Поделитесь пользовательским доменом, чтобы участники могли с него отправлять",
    fam_org_wizard_grid_retention: "Хранение",
    fam_org_wizard_grid_retention_desc:
      "Задайте расписание автоудаления для корзины, спама и отправленной почты",
    fam_org_wizard_grid_activity: "Журнал активности",
    fam_org_wizard_grid_activity_desc:
      "Просматривайте все действия администратора: приглашения, удаления, изменения политик",
    fam_org_wizard_done: "Готово",
    fam_org_plan_upgraded: "Тариф улучшен",
    fam_org_invalid_email: "Введите корректный адрес электронной почты",
    fam_org_invalid_storage: "Укажите объём хранилища не менее 1 ГБ",
    fam_org_invite_revoked_toast: "Приглашение отозвано",
    fam_org_member_removed_toast: "Участник удалён",
    fam_org_admin_transferred_toast: "Права администратора переданы",
    title: "Настройки",
    general: "Общие",
    account: "Аккаунт",
    appearance: "Внешний вид",
    security: "Безопасность",
    security_description: "Настройки конфиденциальности и безопасности",
    notifications: "Уведомления",
    notifications_denied_help:
      "Браузер блокирует уведомления. Включите их в настройках сайта в браузере.",
    preferences: "Предпочтения",
    compose: "Написание",
    templates: "Шаблоны",
    feedback: "Отзыв",
    feedback_description: "Сообщите нам, как мы можем улучшить сервис",
    language: "Язык",
    language_description: "Выберите предпочитаемый язык",
    theme: "Тема",
    theme_description: "Выберите предпочитаемую цветовую схему",
    theme_light: "Светлая",
    theme_dark: "Тёмная",
    theme_system: "Системная",
    color_theme: "Цветовая тема",
    color_theme_description: "Выберите готовую цветовую палитру для приложения",
    color_theme_default: "По умолчанию",
    color_theme_purple: "Фиолетовый",
    color_theme_green: "Зелёный",
    color_theme_rose: "Розовый",
    color_theme_orange: "Оранжевый",
    color_theme_teal: "Бирюзовый",
    color_theme_indigo: "Индиго",
    color_theme_amber: "Янтарный",
    color_theme_cyan: "Голубой",
    color_theme_slate: "Сланцевый",
    color_theme_aster_blue: "Aster Blue",
    color_theme_lime: "Лайм",
    color_theme_fuchsia: "Фуксия",
    custom_theme_title: "Своя тема",
    fonts_title: "Шрифты",
    fonts_description: "Выберите шрифты для приложения, писем и набора текста",
    fill_all_icons: "Заливка для всех значков",
    fill_all_icons_description:
      "Использовать значки с заливкой во всем приложении.",
    senders_title: "Отправители",
    addons_and_payments_title: "Дополнения и платежи",
    your_referrals_title: "Ваши рефералы",
    name_and_photo_title: "Имя и фото",
    reading_messages_title: "Чтение писем",
    export_contents_title: "Что входит в экспорт",
    custom_theme_description: "Создайте свою цветовую палитру",
    custom_theme_colors_title: "Цвета темы",
    custom_theme_color_label: "Базовый цвет",
    language_format_title: "Язык и формат",
    custom_theme_active: "Применена сейчас",
    custom_theme_inactive: "Выберите цвет, чтобы применить свою тему",
    custom_theme_role_accent: "Акцент",
    custom_theme_role_accent_hover: "Акцент (при наведении)",
    custom_theme_role_background: "Фон",
    custom_theme_role_background_secondary: "Фон (вторичный)",
    custom_theme_role_sidebar: "Боковая панель",
    custom_theme_role_text: "Текст",
    custom_theme_role_text_secondary: "Текст (вторичный)",
    custom_theme_role_border: "Граница",
    custom_theme_reset_role: "Сбросить на автоматический",
    custom_theme_reset_all: "Сбросить всё на автоматический",
    font_choice_title: "Шрифт",
    font_choice_description: "Выберите шрифт, используемый во всём приложении",
    font_option_default: "Стандартный Aster",
    font_option_system: "Системный шрифт",
    writing_font_title: "Шрифт при написании",
    writing_font_description:
      "Шрифт, который вы видите при написании письма. Получатели видят письмо без изменений.",
    email_font_choice_title: "Шрифт писем",
    email_font_choice_description: "Шрифт для чтения писем",
    email_font_option_match_app: "Как в приложении",
    email_address: "Адрес электронной почты",
    email_address_description: "Ваш основной адрес электронной почты",
    display_name: "Отображаемое имя",
    display_name_description: "Имя, отображаемое получателям",
    signature: "Подпись",
    signature_description: "Настройки подписи электронной почты",
    signature_disabled: "Отключена",
    signature_enabled: "Включена",
    signature_custom: "Пользовательская",
    custom_signature: "Пользовательская подпись",
    time_zone: "Часовой пояс",
    time_zone_description:
      "Часовой пояс для отображения времени писем на всех ваших устройствах",
    time_zone_auto: "Автоматически (часовой пояс устройства)",
    time_zone_search_placeholder: "Поиск города или региона",
    time_zone_no_results: "Подходящих часовых поясов нет",
    time_zone_show_all: "Показать все часовые пояса",
    date_format: "Формат даты",
    date_format_description: "Как отображаются даты",
    calendar_invitations: "Приглашения в календарь",
    calendar_invitations_description:
      "Выберите, когда приглашение добавляется в ваш календарь",
    calendar_invitations_when_responding: "Когда вы отвечаете",
    calendar_invitations_on_open: "Когда вы открываете приглашение",
    week_starts_on: "Первый день недели",
    week_starts_on_description:
      "Выберите день, с которого начинается неделя в окнах выбора даты и в Aster Calendar",
    density: "Плотность",
    density_description: "Настройте расстояние между элементами",
    density_comfortable: "Комфортная",
    density_compact: "Компактная",
    auto_save_drafts: "Автосохранение черновиков",
    auto_save_drafts_description:
      "Автоматически сохранять черновики при написании",
    desktop_notifications: "Уведомления на рабочем столе",
    desktop_notifications_description: "Получать уведомления о новых письмах",
    email_notifications: "Уведомления по почте",
    email_notifications_description: "Получать сводки по электронной почте",
    sound: "Звук",
    sound_description: "Воспроизводить звук при получении новых писем",
    two_factor_auth: "Двухфакторная аутентификация",
    two_factor_auth_description: "Добавьте дополнительный уровень безопасности",
    encryption_keys: "Ключи шифрования",
    encryption_keys_description:
      "Ваши ключи шифрования надёжно хранятся в памяти",
    end_to_end_encryption: "Сквозное шифрование",
    always_on: "Всегда включено",
    your_encryption_key: "Ваш ключ OpenPGP",
    key_fingerprint: "Код подтверждения",
    external_key_title: "Собственный ключ OpenPGP",
    external_key_description:
      "Импортируйте ключ, который вы уже используете в других приложениях. Aster Mail использует его, чтобы читать письма, зашифрованные этим ключом, а после публикации его смогут найти люди за пределами Aster.",
    external_key_none: "Вы не импортировали ключ.",
    external_key_import: "Импортировать ключ",
    external_key_import_title: "Импорт ключа OpenPGP",
    external_key_import_description:
      "Выберите файл с вашим закрытым ключом. Aster Mail шифрует ключ ключами вашей учетной записи, прежде чем он покинет это устройство.",
    external_key_file_label: "Файл ключа",
    external_key_choose_file: "Выбрать файл",
    external_key_passphrase_label: "Парольная фраза ключа",
    external_key_passphrase_hint:
      "Если у ключа есть парольная фраза, введите ее здесь. Aster Mail ее не сохраняет.",
    external_key_check: "Продолжить",
    external_key_review_title: "Проверка ключа",
    external_key_review_description:
      "Проверьте эти сведения перед импортом ключа.",
    external_key_algorithm: "Алгоритм",
    external_key_expiry: "Срок действия",
    external_key_never_expires: "Бессрочный",
    external_key_expires_on: "Истекает {{date}}",
    external_key_expires_soon:
      "Срок действия этого ключа истекает {{date}}. Чтобы и дальше получать зашифрованные письма, продлите срок действия в приложении, где вы создали ключ, а затем замените его здесь.",
    external_key_expires_soon_short: "Скоро истекает",
    external_key_warning_rsa_2048:
      "Этот ключ использует RSA 2048 бит, что ниже текущих рекомендаций. Рекомендуем создать более надежный ключ.",
    external_key_changes_title: "Aster Mail вносит в ключ следующие изменения:",
    external_key_change_preferences:
      "Обновляет предпочтения алгоритмов, чтобы отправители использовали надежное шифрование.",
    external_key_change_user_id: "Добавляет {{address}} в ключ.",
    external_key_change_attributes:
      "Удаляет фотографии, прикрепленные к ключу.",
    external_key_change_certifications: "Удаляет подписи других людей.",
    external_key_change_user_ids_removed:
      "Удаляет просроченные или отозванные идентификаторы.",
    external_key_change_subkeys_removed: "Удаляет недействительные подключи.",
    external_key_replace_warning:
      "При замене ключа текущий ключ удаляется. Письма, зашифрованные старым ключом, станут недоступны для чтения на всех устройствах.",
    external_key_imported: "Ключ импортирован",
    external_key_your_key: "Импортированный ключ",
    external_key_published: "Опубликован",
    external_key_not_published: "Не опубликован",
    external_key_publish_label: "Публиковать для внешних отправителей",
    external_key_publish_description:
      "Люди за пределами Aster, которые ищут {{address}}, находят этот ключ и шифруют им письма для вас.",
    external_key_stop_publishing: "Прекратить публикацию",
    external_key_published_toast: "Ключ опубликован",
    external_key_unpublished_toast: "Ключ больше не опубликован",
    external_key_replace: "Заменить ключ",
    external_key_delete: "Удалить ключ",
    external_key_delete_title: "Удалить импортированный ключ?",
    external_key_delete_message:
      "Письма, которые внешние отправители зашифровали этим ключом, станут недоступны для чтения на всех устройствах. Это действие нельзя отменить.",
    external_key_deleted_toast: "Ключ удален",
    external_key_devices_not_ready:
      "Некоторые ваши устройства пока не могут использовать этот ключ. Обновите Aster Mail на этих устройствах и повторите попытку.",
    external_key_device_row: "{{platform}}, последняя активность {{date}}",
    external_key_needs_reimport:
      "Aster Mail не может открыть импортированный ключ на этом устройстве. Чтобы и дальше читать письма, зашифрованные им, импортируйте ключ снова.",
    external_key_needs_upgrade:
      "Чтобы импортировать собственный ключ, сначала смените пароль. При смене пароля учетная запись переходит на формат ключей, необходимый для этой функции.",
    external_key_open_password_settings: "Открыть настройки пароля",
    external_key_export_public: "Экспортировать открытый ключ",
    external_key_device_android: "Android",
    external_key_device_ios: "iOS",
    external_key_device_desktop: "Приложение для компьютера",
    external_key_device_web: "Веб",
    external_key_device_bridge: "Aster Bridge",
    external_key_device_other: "Другое устройство",
    external_key_uid_mismatch:
      "Этот ключ не содержит адрес {{address}}, поэтому он не опубликован. Чтобы опубликовать его, добавьте идентификатор пользователя с этим адресом в приложении, где вы создали ключ, а затем снова импортируйте ключ.",
    external_key_error_unreadable:
      "Aster Mail не может прочитать этот файл. Выберите файл с закрытым ключом OpenPGP.",
    external_key_error_read_file:
      "Aster Mail не может открыть этот файл. Повторите попытку.",
    external_key_error_not_private:
      "Этот файл содержит открытый ключ. Выберите файл с вашим закрытым ключом.",
    external_key_error_unsupported_version:
      "Aster Mail не поддерживает эту версию ключа. Используйте ключ версии 4.",
    external_key_error_unsupported_algorithm:
      "Aster Mail поддерживает ключи RSA и Curve25519. Этот ключ использует другой алгоритм.",
    external_key_error_weak_rsa:
      "Длина этого ключа RSA меньше 2048 бит. Используйте более надежный ключ.",
    external_key_error_stub_key:
      "Этот ключ содержит не все закрытые части. Если вы храните его на смарт-карте, экспортируйте полную копию.",
    external_key_error_passphrase_required:
      "У этого ключа есть парольная фраза. Введите ее, чтобы продолжить.",
    external_key_error_wrong_passphrase: "Неверная парольная фраза.",
    external_key_error_expired:
      "Срок действия этого ключа истек. Продлите его в приложении, где вы создали ключ, а затем импортируйте его снова.",
    external_key_error_revoked:
      "Этот ключ отозван, поэтому его нельзя импортировать.",
    external_key_revocation_saved:
      "Отзыв сохранен. Ваш ключ больше не публикуется.",
    external_key_error_invalid_signature:
      "У этого ключа недействительная самоподпись.",
    external_key_error_weak_signature:
      "Этот ключ подписан слабым алгоритмом хеширования. Подпишите его заново с помощью SHA-256 или более надежного алгоритма.",
    external_key_error_no_encryption_subkey:
      "У этого ключа нет подключа, который может шифровать письма.",
    external_key_error_fingerprint_changed:
      "Aster Mail не может подготовить этот ключ, не изменив его отпечаток. Попробуйте другой ключ.",
    external_key_error_exists:
      "У вас уже есть импортированный ключ. Чтобы использовать другой, замените его.",
    external_key_error_generic: "Что-то пошло не так. Повторите попытку.",
    key_publish_step_up_title: "Подтвердите пароль",
    key_publish_step_up_renewal_description:
      "Ваш ключ шифрования обновлен. Чтобы опубликовать новый ключ и получать зашифрованную почту, введите пароль.",
    key_publish_step_up_external_description:
      "Чтобы опубликовать ключ и позволить другим найти его, введите пароль.",
    key_publish_step_up_repair_description:
      "Чтобы обновить ключ идентификации учетной записи и завершить обновление ключей, введите пароль.",
    protection_change_step_up_description:
      "Чтобы внести это изменение, подтвердите пароль.",
    key_publish_step_up_confirm: "Опубликовать ключ",
    external_key_error_step_up:
      "Чтобы опубликовать ключ, подтвердите пароль и повторите попытку.",
    external_key_error_file_too_large:
      "Этот файл больше 1 МБ. Выберите файл, который содержит только ваш ключ.",
    external_key_error_rsa_too_large:
      "Этот ключ RSA длиннее 4096 бит. Aster Mail поддерживает ключи RSA длиной до 4096 бит.",
    external_key_error_invalid_key_material:
      "Закрытая часть этого ключа не соответствует открытой, поэтому файл может быть поврежден. Экспортируйте новую копию ключа и повторите попытку.",
    external_key_error_no_user_id:
      "У этого ключа нет действительного идентификатора пользователя. Добавьте его в приложении, где вы создали ключ, а затем импортируйте ключ снова.",
    external_key_error_aster_key:
      "Этот ключ создан Aster Mail для вашей учетной записи. Импортируйте ключ, созданный в другом приложении.",
    external_key_error_bad_challenge:
      "Срок действия запроса на проверку истек. Повторите попытку.",
    external_key_error_bad_signature:
      "Aster Mail не удалось подтвердить, что этот ключ принадлежит вам. Убедитесь, что вы выбрали нужный файл ключа, а затем повторите попытку.",
    external_key_error_not_available:
      "Импорт собственного ключа недоступен для вашей учетной записи.",
    external_key_error_account_changed:
      "Вы сменили учетную запись во время сохранения ключа. Вернитесь в нужную учетную запись и повторите попытку.",
    external_key_error_key_changed:
      "Импортированный ключ изменен на другом устройстве. Закройте это окно и повторите попытку.",
    external_key_error_stop_publishing:
      "Aster Mail не удалось прекратить публикацию вашего ключа. Повторите попытку.",
    external_key_revocation_confirm_title: "Сохранить отозванный ключ?",
    external_key_revocation_confirm_message:
      "Этот файл отзывает ваш импортированный ключ. После сохранения Aster Mail перестает публиковать ключ, и никто не сможет использовать его для шифрования новых писем вам. Полученные письма по-прежнему можно читать.",
    external_key_revocation_confirm: "Сохранить отзыв",
    external_key_loading: "Загрузка настроек ключа",
    external_key_expired_short: "Истек",
    info_fingerprint_title: "Что это за код?",
    info_fingerprint_description:
      "Короткий код, созданный на основе вашего ключа шифрования. Если собеседник сверит этот код со своим и они совпадут, вы оба можете быть уверены, что переписка приватна и не была подменена.",
    info_active_key_title: "Активный ключ",
    info_active_key_description:
      "Aster использует этот ключ для шифрования и подписи вашей почты. Прежние ключи сохраняются, поэтому старые письма остаются доступными.",
    copy_fingerprint: "Копировать код подтверждения",
    copy_public_key: "Копировать открытый ключ",
    view_public_key: "Показать открытый ключ",
    failed_download_codes:
      "Не удалось загрузить коды восстановления. Попробуйте снова.",
    export_keys: "Экспортировать ключи и коды восстановления",
    recovery_codes: "Коды восстановления",
    changes_saved_automatically: "Изменения сохраняются автоматически",
    reset: "Сбросить",
    behavior: "Поведение",
    behavior_description: "Настройте поведение приложения",
    developer: "Разработчик",
    developer_description: "Инструменты разработки и отладочная информация",
    updates: "Обновления",
    updates_description:
      "Проверьте обновления приложения и настройте автообновление",
    updates_check_now: "Проверить обновления",
    updates_checking: "Проверка обновлений...",
    updates_up_to_date: "У вас последняя версия",
    updates_check_failed:
      "Не удалось проверить обновления. Попробуйте еще раз через минуту.",
    updates_install_failed:
      "Обновление не установилось. Попробуйте еще раз или скачайте последнюю версию на astermail.org/download.",
    updates_available: "Доступно обновление: {{version}}",
    updates_current_version: "Текущая версия: {{version}}",
    updates_install_and_restart: "Установить и перезапустить",
    updates_installing: "Загрузка обновления... {{percent}} %",
    updates_downloading: "Загрузка обновления...",
    updates_last_checked: "Последняя проверка: {{when}}",
    updates_never_checked: "Ещё не проверялось",
    updates_auto_label: "Автоматически проверять обновления",
    updates_auto_description:
      "Aster Mail ищет новые версии и сообщает, когда обновление готово к установке.",
    updates_release_notes: "Список изменений",
    updates_banner_title: "Доступна версия Aster Mail {{version}}",
    updates_banner_action: "Установить сейчас",
    updates_unsupported:
      "Обновлениями управляет ваша операционная система или браузер",
    updates_dismiss: "Позже",
    updates_card_preparing: "Подготовка обновления",
    updates_card_preparing_detail: "Начинается загрузка",
    updates_card_downloading: "Загрузка Aster Mail {{version}}",
    updates_card_size: "{{downloaded}} из {{total}}",
    updates_card_installing: "Установка обновления",
    updates_card_installing_detail: "Aster Mail скоро перезапустится.",
    updates_card_failed: "Не удалось установить обновление",
    updates_card_failed_detail: "Проверьте подключение и повторите попытку.",
    updates_card_available_detail:
      "Aster Mail перезапустится, чтобы завершить установку.",
    updates_time_left_moment: "Почти готово",
    updates_time_left_seconds: "Осталось около {{seconds}} с",
    updates_time_left_minutes: "Осталось около {{minutes}} мин",
    updates_try_again: "Повторить",
    updates_whats_new: "Что нового",
    billing: "Оплата",
    billing_description: "Управление подпиской и способами оплаты",
    undo_send: "Отмена отправки",
    undo_send_description:
      "Задайте задержку перед отправкой письма, чтобы её можно было отменить",
    blocked: "Заблокированные",
    blocked_description: "Управление заблокированными отправителями",
    accessibility: "Доступность",
    encryption: "Шифрование",
    privacy_and_security: "Конфиденциальность и безопасность",
    addresses: "Псевдонимы и домены",
    reading_page: "Чтение",
    writing_page: "Написание писем",
    nav_mail: "Почта",
    nav_app: "Приложение",
    conversations: "Переписки",
    message_list: "Список писем",
    reactions: "Реакции",
    spam_and_blocking: "Спам и блокировка",
    spam_and_trash: "Спам и корзина",
    keep_reading_pane_open: "Не закрывать область чтения",
    keep_reading_pane_open_description:
      "Показывать область чтения, когда письмо не выбрано.",
    organize_mail: "Порядок в почте",
    plan_and_storage: "Тариф и хранилище",
    import_and_export: "Импорт и экспорт",
    hint_security: "Пароль, вход и устройства",
    hint_addresses: "Дополнительные адреса для вашего аккаунта",
    hint_plan: "Тариф, оплата и место в хранилище",
    hint_reading: "Список писем, цепочки и жесты смахивания",
    hint_writing: "Подпись, шаблоны и отмена отправки",
    hint_organize: "Правила, пересылка и автоответ",
    hint_spam: "Спам и заблокированные отправители",
    hint_import_and_export: "Перенесите почту сюда или сохраните копию",
    hint_notifications: "Оповещения и звуки",
    hint_appearance: "Тема, язык и размер текста",
    hint_help: "Связь с поддержкой и сведения о приложении",
    more_options: "Дополнительные параметры",
    more_options_hint: "Настройки, которые редко нужно менять",
    your_devices: "Ваши устройства",
    plan_tab: "Тариф",
    aliases_and_domains: "Псевдонимы и домены",
    ghost_aliases: "Призрачные псевдонимы",
    snooze: "Откладывание",
    mail_management: "Управление почтой",
    change_appearance: "Изменить внешний вид Aster",
    security_settings: "Настройки безопасности",
    login_alerts_sessions_title: "Оповещения о входе и сессии",
    manage_security_description:
      "Управляйте безопасностью аккаунта и настройками аутентификации",
    session_timeout: "Время ожидания сессии",
    session_timeout_disabled: "Время ожидания сессии отключено",
    timeout_duration: "Длительность ожидания",
    timeout_logout_description:
      "После этого периода неактивности будет выполнен выход, и потребуется войти снова.",
    login_alerts: "Оповещения о входе",
    login_alerts_description:
      "Получайте уведомления о новых входах в ваш аккаунт",
    recent_sign_ins: "Последние входы",
    no_sign_in_history: "История входов пуста",
    external_link_warnings: "Предупреждения о внешних ссылках",
    unsubscribe_confirm: "Подтверждение отписки",
    unsubscribe_confirm_enabled:
      "Спрашивать перед открытием страницы отписки отправителя",
    unsubscribe_confirm_disabled:
      "Страницы отписки открываются без подтверждения",
    external_link_warning_enabled:
      "Показывать предупреждение перед открытием внешних ссылок в письмах",
    external_link_warning_disabled:
      "Ссылки открываются напрямую без подтверждения",
    ipfs_attachment_storage: "Хранение вложений в IPFS",
    ipfs_enabled_description:
      "Вложения хранятся в частном хранилище IPFS Aster",
    ipfs_disabled_description:
      "Храните вложения в частном хранилище IPFS Aster",
    forward_secrecy: "Прямая секретность",
    forward_secrecy_disable_title: "Отключить прямую секретность?",
    forward_secrecy_disable_message:
      "Новые сообщения перестают использовать сменяемые ключи, поэтому утёкший позже ключ откроет больше вашей почты. Вы можете включить эту функцию снова в любой момент.",
    login_alerts_disable_title: "Отключить оповещения о входе?",
    login_alerts_disable_message:
      "Вы перестанете получать письмо, когда новое устройство входит в вашу учётную запись.",
    turn_off_action: "Отключить",
    forward_secrecy_enabled_description: "Ключи обновляются {{frequency}}",
    forward_secrecy_disabled_description:
      "Автоматическое обновление ключей шифрования для повышенной безопасности",
    forward_secrecy_setup_failed:
      "Не удалось включить прямую секретность. Проверьте соединение и повторите попытку.",
    current_key_status: "Текущий статус ключа",
    age: "Возраст",
    fingerprint: "Отпечаток",
    pgp_key_checking: "Поиск ключа PGP...",
    pgp_key_found: "Ключ PGP найден",
    pgp_key_not_found: "Ключ PGP не найден",
    pgp_key_discovered_via: "Обнаружен через {source}",
    key_rotation_interval: "Интервал ротации ключей",
    key_history_limit: "Лимит истории ключей",
    key_history_description:
      "Старые ключи хранятся для расшифровки старых писем. Установите неограниченно для полной истории.",
    rotate_keys_now: "Обновить ключи сейчас",
    rotate_keys_description:
      "Вручную обновить ключи шифрования. Старые письма останутся доступными для чтения.",
    rotate_keys_button: "Сменить",
    password: "Пароль",
    change_password: "Изменить пароль",
    change_password_description: "Изменить пароль аккаунта",
    password_last_updated: "Последнее обновление {{date}}.",
    current_password: "Текущий пароль",
    new_password: "Новый пароль",
    confirm_new_password: "Подтвердите новый пароль",
    enter_current_password: "Введите текущий пароль",
    enter_new_password: "Введите новый пароль",
    confirm_new_password_placeholder: "Подтвердите новый пароль",
    passwords_do_not_match: "Пароли не совпадают",
    password_min_length: "Пароль должен содержать не менее 8 символов",
    password_max_length: "Пароль должен содержать менее 128 символов",
    user_not_found: "Пользователь не найден",
    session_expired_sign_in: "Сессия истекла. Войдите снова.",
    current_password_incorrect: "Текущий пароль неверен",
    failed_change_password: "Не удалось изменить пароль. Попробуйте ещё раз.",
    plan_badge_star: "Star",
    plan_badge_nova: "Nova",
    plan_badge_supernova: "Supernova",
    plan_badge_aria: "Подписчик {{plan}}",
    plan_badge_thanks: "Спасибо, что вы подписчик {{plan}}.",
    alias_reencrypt_failed:
      "Не удалось безопасно перешифровать один из ваших псевдонимов, поэтому пароль не изменён. Удалите затронутый псевдоним и попробуйте снова или обратитесь в поддержку.",
    contact_reencrypt_failed:
      "Не удалось безопасно перешифровать один из ваших контактов, поэтому пароль не изменён. Удалите затронутый контакт и попробуйте снова или обратитесь в поддержку.",
    password_change_client_upgrade_required:
      "Эта версия Aster Mail не может изменить ваш пароль. Обновите приложение до последней версии и повторите попытку.",
    password_change_reencryption_incomplete:
      "Некоторые алиасы не удалось полностью перешифровать, поэтому пароль не был изменён. Повторите попытку, а если это повторяется, обратитесь в службу поддержки.",
    password_change_fingerprint_mismatch:
      "Эта сессия началась в другой сети или в другом браузере, поэтому Aster Mail не изменил ваш пароль. Чтобы изменить его, выйдите из аккаунта, войдите снова и повторите попытку.",
    password_change_identity_continuity_required:
      "Aster Mail не изменил ваш пароль, потому что это удалило бы ключи шифрования, нужные вашим старым сообщениям. Чтобы повторить попытку, выйдите из аккаунта, войдите снова и смените пароль.",
    password_change_data_not_carried:
      "Aster Mail не изменил пароль, потому что часть ваших зашифрованных данных не удалось перенести. Ничего не потеряно. Чтобы повторить попытку, выйдите, войдите снова и смените пароль.",
    password_change_vault_changed:
      "Ваши ключи шифрования изменились на другом устройстве, пока вы меняли пароль, поэтому Aster Mail не изменил его. Повторите попытку.",
    password_change_code_hint:
      "Необязательно. На одобренном устройстве Guard код из приложения-аутентификатора применяет изменение сразу, без задержки.",
    password_change_vault_out_of_date:
      "Ваш пароль был изменён на другом устройстве, поэтому эта сессия устарела. Чтобы сменить пароль, выйдите из аккаунта и войдите снова с текущим паролем.",
    update_password: "Обновить пароль",
    updating: "Обновление...",
    password_change_encrypted_data_warning:
      "Ваши метки, подписи и шаблоны повторно шифруются при смене пароля. Если соединение прервётся в процессе, эти данные не удастся восстановить.",
    password_change_background_reencrypt_failed:
      "Пароль изменён, но часть отправленных писем и настроек не была перешифрована. Обратитесь в службу поддержки, если письма или настройки отображаются неверно.",
    previous_password: "Предыдущий пароль",
    password_change_sent_mail_locked:
      "Ваш пароль изменен. Отправленные письма ({{count}}) были зашифрованы прежним паролем и не обновились. Чтобы разблокировать их, выберите «Восстановить данные» в баннере в верхней части папки «Входящие».",
    password_changed_signing_out:
      "Пароль изменён. Выполняется выход из системы...",
    password_changed_success: "Пароль изменён",
    session_security: "Безопасность сессии",
    browsers_and_devices: "Браузеры и устройства",
    session_privacy_description:
      "Для вашей конфиденциальности мы не отслеживаем данные сессии или информацию об устройстве",
    sign_out_everywhere: "Выйти из всех остальных устройств",
    signing_out: "Выход из системы...",
    sign_out_description:
      "Это завершит сессии на всех других устройствах и браузерах",
    sign_out_everywhere_confirm:
      "Выйти на всех других устройствах? Все другие активные сессии будут завершены.",
    sign_out_everywhere_success: "Завершено {{count}} других сеансов",
    failed_sign_out: "Не удалось завершить другие сессии. Попробуйте ещё раз.",
    active_now: "Активна сейчас",
    minutes_ago: "{{count}} мин. назад",
    minutes_ago_one: "{{count}} мин. назад",
    hours_ago: "{{count}} ч. назад",
    hours_ago_one: "{{count}} ч. назад",
    days_ago: "{{count}} дн. назад",
    days_ago_one: "{{count}} дн. назад",
    this_device: "Это устройство",
    signed_in_date: "Вход выполнен {{date}}",
    sign_out: "Выйти",
    sign_out_all_other: "Завершить все остальные сессии",
    sign_out_device_confirm:
      "Выйти на устройстве {{device}}? Для повторного входа понадобится ваш пароль.",
    sign_out_session_confirm: "Завершить эту сессию?",
    no_active_sessions: "Активные сессии не найдены",
    failed_load_sessions: "Не удалось загрузить сессии. Попробуйте ещё раз.",
    failed_load_security_status:
      "Не удалось загрузить настройки безопасности. Попробуйте снова.",
    load_more_sessions: "Загрузить ещё {{count}} сессий",
    load_more_sessions_one: "Загрузить ещё {{count}} сессию",
    load_more_sessions_few: "Загрузить ещё {{count}} сессии",
    two_fa_enabled: "Включено (осталось {{count}} резервных кодов)",
    two_fa_enabled_one: "Включено (остался {{count}} резервный код)",
    two_fa_enabled_few: "Включено (осталось {{count}} резервных кода)",
    two_fa_add_security: "Добавьте дополнительный уровень безопасности с 2FA",
    basics_section_title: "Пароль и двухэтапная проверка",
    two_step_verification: "Двухэтапная проверка",
    two_step_verification_description:
      "Мы рекомендуем требовать код подтверждения в дополнение к паролю.",
    authenticator_app: "Приложение для 2FA",
    enable_2fa: "Включить 2FA",
    setup_2fa: "Настроить",
    notifications_configure: "Настройте, как и когда вы получаете уведомления",
    notifications_enabled: "Уведомления включены",
    notifications_blocked: "Уведомления заблокированы",
    notifications_not_supported: "Не поддерживается",
    permission_required: "Требуется разрешение",
    notifications_enabled_description:
      "Вы будете получать уведомления на рабочем столе о новых письмах",
    notifications_blocked_description:
      "Включите уведомления в настройках браузера",
    notifications_unsupported_description:
      "Ваш браузер не поддерживает уведомления",
    permission_required_description:
      "Предоставьте разрешение для получения уведомлений",
    channels: "Каналы",
    desktop: "Рабочий стол",
    show_desktop_notifications: "Показывать уведомления на рабочем столе",
    blocked_by_browser: "Заблокировано браузером",
    blocked_by_os: "Включите их в системных настройках уведомлений",
    open_system_notification_settings: "Открыть настройки",
    sound_new_notifications: "Воспроизводить звук для новых уведомлений",
    badge_count_setting: "Значок непрочитанных",
    badge_count_setting_description:
      "Показывать число непрочитанных на значке приложения",
    push: "Push-уведомления",
    push_subscribe_failed:
      "Уведомления включены, но настроить фоновую доставку не удалось. Уведомления приходят только пока Aster Mail открыт.",
    push_notifications_description:
      "Получать push-уведомления на мобильных устройствах",
    events: "События",
    new_emails: "Новые письма",
    new_email_description: "При получении нового письма",
    replies: "Ответы",
    replies_description: "Когда кто-то отвечает на ваше письмо",
    toast_position: "Положение уведомлений",
    toast_position_description:
      "Где всплывающие уведомления появляются на экране",
    toast_position_top: "Сверху",
    toast_position_top_right: "Сверху справа",
    toast_position_middle: "По центру",
    toast_position_bottom_right: "Снизу справа",
    toast_position_top_left: "Сверху слева",
    toast_position_bottom_left: "Снизу слева",
    toast_duration: "Длительность уведомлений",
    toast_duration_description: "Как долго уведомления остаются на экране",
    toast_duration_default: "По умолчанию (2 с)",
    toast_duration_long: "Долго (5 с)",
    toast_duration_longer: "Дольше (10 с)",
    toast_duration_longest: "Максимально (20 с)",
    notification_content: "Содержимое уведомления",
    notification_content_description:
      "Выберите, что раскрывают уведомления о новых письмах",
    notification_content_full: "Отправитель и тема",
    notification_content_sender: "Только отправитель",
    notification_content_hidden: "Без отправителя и темы",
    send_test_notification: "Отправить тестовое уведомление",
    test_notification_blocked:
      "Включите уведомления на компьютере, чтобы проверить их.",
    quiet_hours: "Тихие часы",
    enable_quiet_hours: "Включить тихие часы",
    mute_notifications_description:
      "Отключить уведомления в установленное время",
    from: "С",
    to: "До",
    behavior_shortcuts: "Поведение и горячие клавиши",
    mark_as_read: "Отметить как прочитанное",
    mark_as_read_description: "Когда отмечать письма как прочитанные",
    emails_per_page: "Писем на странице",
    emails_per_page_description:
      "Количество писем, отображаемых на странице во Входящих, Архиве и других папках",
    continuous_scrolling: "Непрерывная прокрутка",
    continuous_scrolling_description:
      "Подгружает письма при прокрутке вместо показа по страницам",
    immediately: "Сразу",
    after_1_second: "Через 1 секунду",
    after_3_seconds: "Через 3 секунды",
    never_manual: "Никогда (только вручную)",
    auto_advance: "После архивации или удаления",
    reactions_enabled: "Реакции",
    reactions_enabled_description:
      "Разрешает реагировать на сообщения эмодзи и видеть реакции других",
    auto_advance_description:
      "Какое письмо открывать после архивации или удаления текущего",
    auto_advance_next: "Перейти к следующему письму",
    auto_advance_previous: "Перейти к предыдущему письму",
    auto_advance_back: "Вернуться к списку писем",
    reading_pane_position: "Расположение панели чтения",
    reading_pane_description: "Где показывать предпросмотр письма",
    right_side: "Справа",
    bottom: "Внизу",
    hidden_click_to_open: "Скрыто (нажмите для открытия)",
    default_reply: "Ответ по умолчанию",
    default_reply_description: "Действие по умолчанию при ответе на письма",
    reply_to_sender: "Ответить отправителю",
    reply_to_all: "Ответить всем",
    force_dark_mode_emails: "Принудительный тёмный режим для писем",
    force_dark_mode_emails_description:
      "Отображать содержимое писем в тёмном режиме, пока в Aster включена тёмная тема, переопределяя оригинальное оформление",
    translation: "Перевод",
    translate_incoming: "Переводить входящую почту",
    translate_incoming_description:
      "Переводите сообщения на других языках на вашем устройстве.",
    translate_incoming_info:
      "Перевод выполняется полностью на вашем устройстве с помощью самостоятельно размещённых моделей. Ничего из прочитанного вами никогда не отправляется в службу перевода.",
    translate_off: "Выключено",
    translate_ask: "Спрашивать каждый раз",
    translate_always: "Всегда переводить",
    translate_my_languages: "Языки, которые вы читаете",
    translate_my_languages_description:
      "Языки, которые вы уже понимаете. В режиме «Спрашивать каждый раз» Aster не будет предлагать их перевод. Чтобы язык оставался нетронутым и в режиме «Всегда переводить», добавьте его в «Никогда не переводить».",
    translate_never_languages: "Никогда не переводить",
    translate_never_languages_description:
      "Никогда не переводить почту на этих языках, ни в одном режиме.",
    translate_add_language: "Добавить язык",
    translate_auto_detected: "Определено автоматически на вашем устройстве",
    translate_confirm_title: "Включить перевод?",
    translate_confirm_description:
      "Aster переводит почту на вашем устройстве, поэтому ничего из прочитанного не отправляется в службу перевода. При первом переводе с какого-либо языка Aster загружает языковой пакет размером от 20 до 55 МБ и сохраняет его на этом устройстве. Пакеты можно удалить в любое время.",
    translate_confirm_enable: "Включить",
    translation_packs: "Загруженные языковые пакеты",
    translation_packs_description:
      "Языковые пакеты хранятся на этом устройстве. Удалите пакет, чтобы освободить место. Aster загрузит его снова при следующем переводе с этого языка.",
    translation_packs_empty: "Вы ещё не загрузили ни одного языкового пакета.",
    translation_packs_total: "Занято на этом устройстве: {{size}}",
    translation_packs_remove: "Удалить",
    translation_packs_remove_all: "Удалить все",
    translation_packs_unavailable:
      "Этот браузер не может хранить языковые пакеты, поэтому Aster загружает их при каждом переводе.",

    block_external_content: "Блокировать внешнее содержимое",
    block_external_content_description:
      "Блокировать внешнее содержимое до тех пор, пока вы не решите его загрузить",
    blocking_mode: "Режим блокировки",
    blocking_mode_description: "Выберите, какое внешнее содержимое блокировать",
    trackers_only: "Только трекеры",
    images_only: "Только изображения",
    images_and_trackers: "Изображения и трекеры",
    enable_undo_send: "Включить отмену отправки",
    sent_mail: "Отправленные",
    save_sent_copies: "Сохранять отправленные письма",
    save_sent_copies_description:
      "Сохраняйте копию каждого отправленного письма в папке «Отправленные». Если параметр выключен, Aster Mail не хранит копии писем после доставки.",
    save_sent_copies_failed:
      "Не удалось изменить настройку отправленных писем. Повторите попытку.",
    undo_send_delay_description:
      "Задерживать отправку писем, чтобы можно было отменить при необходимости",
    cancellation_period: "Период отмены",
    cancellation_period_description:
      "Временное окно для отмены отправленного письма ({{min}}-{{max}} секунд)",
    protected_folders: "Защищённые папки",
    protected_folders_description:
      "Настройте поведение папок, защищённых паролем",
    folder_lock_mode: "Режим блокировки папок",
    folder_lock_mode_description:
      "Выберите, когда защищённые папки должны блокироваться",
    lock_mode_session: "Разблокировано на время сессии",
    lock_mode_on_leave: "Блокировать при выходе",
    auto_save_recipients_to_contacts:
      "Автосохранение недавних получателей в контакты",
    auto_save_recipients_to_contacts_description:
      "Автоматически добавлять адреса получателей в контакты",
    confirmations: "Подтверждения",
    confirm_actions_description:
      "Запрашивать подтверждение перед этими действиями",
    confirm_delete: "Подтверждение удаления",
    confirm_delete_description:
      "Подтверждать перед перемещением писем в корзину",
    confirm_permanent_delete: "Подтверждение окончательного удаления",
    confirm_permanent_delete_description:
      "Подтверждать перед окончательным удалением писем",
    confirm_archive: "Подтверждение архивирования",
    confirm_archive_description: "Подтверждать перед архивированием писем",
    confirm_spam: "Подтверждение спама",
    confirm_spam_description: "Подтверждать перед отметкой писем как спам",
    advanced: "Расширенные",
    advanced_description: "Настройки для опытных пользователей",
    developer_mode: "Режим разработчика",
    developer_mode_description:
      "Показывать вкладку «Разработчик» с информацией о сборке, статусом шифрования и инструментами отладки",
    launch_at_login: "Открывать Aster Mail при входе в систему",
    launch_at_login_description:
      "Aster Mail запускается при входе в систему, поэтому новая почта приходит без открытия приложения.",
    start_minimized: "Запускать свернутым",
    start_minimized_description:
      "Если Aster Mail открывается при входе в систему, он работает в фоне без окна. Чтобы открыть его, нажмите на значок в области уведомлений или в строке меню.",
    launch_at_login_move_to_applications:
      "Чтобы открывать Aster Mail при входе в систему, сначала переместите его в папку «Программы».",
    launch_at_login_reason:
      "Открывать Aster Mail при входе в систему, чтобы новая почта приходила в фоне.",
    close_to_tray: "Продолжать работу после закрытия окна",
    close_to_tray_description:
      "Aster Mail остаётся в области уведомлений, чтобы новая почта продолжала приходить. Отключите этот параметр, чтобы выходить при закрытии окна.",
    hide_dock_on_close: "Скрывать из Dock при закрытии окна",
    hide_dock_on_close_description:
      "Когда вы закрываете окно, Aster Mail исчезает из Dock и переключателя приложений и продолжает работать в строке меню. Чтобы снова открыть его, нажмите его значок в строке меню.",
    download_location: "Папка для загрузок",
    download_location_description:
      "Выберите папку, в которую сохраняются загруженные файлы.",
    download_location_change: "Изменить",
    download_location_reset: "Сбросить",
    download_location_changed: "Теперь загрузки сохраняются в выбранную папку.",
    download_location_reset_done:
      "Теперь загрузки сохраняются в папку «Загрузки».",
    download_location_unwritable:
      "В эту папку нельзя сохранять загрузки. Выберите другую папку.",
    download_location_unavailable:
      "Эта папка недоступна, поэтому, пока она не появится, загрузки сохраняются в папку «Загрузки».",
    time_format: "Формат времени",
    time_format_description: "Выберите формат отображения времени",
    twelve_hours: "12 часов",
    twenty_four_hours: "24 часа",
    email_view_mode: "Режим просмотра писем",
    email_view_description: "Выберите, как открываются письма при нажатии",
    popup: "Всплывающее окно",
    popup_description:
      "Открывается в перетаскиваемом окне с изменяемым размером",
    close_popup_on_outside_click: "Закрывать окно щелчком снаружи",
    close_popup_on_outside_click_description:
      "Если письма открываются во всплывающем окне, щелчок в любом месте за его пределами закрывает его",
    open_popup_maximized: "Открывать окно на весь экран",
    open_popup_maximized_description:
      "Если письма открываются во всплывающем окне, оно занимает весь экран",
    split_view: "Разделённый вид",
    split_view_description: "Показывает список писем и предпросмотр рядом",
    full_page: "Полная страница",
    full_page_description:
      "Открывает письмо в полноширинном режиме без списка входящих",
    thread_count_position: "Расположение значка количества цепочек",
    thread_count_position_description:
      "Выберите, где отображается значок количества цепочек относительно имени отправителя",
    thread_count_left: "Слева от отправителя",
    thread_count_right: "Справа от отправителя",
    compose_window_mode: "Режим окна написания",
    compose_window_mode_description:
      "Выберите, как по умолчанию открывается окно написания",
    compose_mode_default: "По умолчанию - плавающее окно",
    compose_mode_fullscreen: "Всегда полноэкранный",
    compose_mode_minimized: "Открывать свёрнутым",
    default_sender_group: "Отправка",
    default_sender_group_description:
      "Выберите адрес, с которого отправляются новые письма.",
    default_sender_title: "Отправитель по умолчанию",
    default_sender_description:
      "Новые письма отправляются с этого адреса. В ответах используется адрес, на который пришло письмо.",
    default_sender_no_addresses: "Других адресов нет",
    default_sender_summary: "Используется, когда вы начинаете новое сообщение.",
    default_sender_info_title: "Как выбирается адрес отправителя",
    default_sender_info_description:
      "Новые письма отправляются с адреса, который вы выберете здесь. При написании письма его можно изменить в поле «От». Когда вы отвечаете, Aster использует адрес, на который пришло письмо, поэтому ответ уходит с того адреса, на который писал отправитель.",
    display_address_title: "Отображаемый адрес",
    display_address_description:
      "Показывайте в аккаунте псевдоним или адрес на домене.",
    display_address_info:
      "Выберите псевдоним или адрес на домене, который показывает ваш аккаунт. Вы по-прежнему входите с адресом Aster. Доступно в тарифах Supernova и Family.",
    display_address_no_addresses:
      "Добавьте псевдоним или адрес на своем домене, чтобы выбрать отображаемый адрес.",
    display_address_locked_description:
      "Доступно в тарифах Supernova и Family.",
    display_address_owner_only:
      "Выбрать отображаемый адрес может только владелец тарифа Family.",
    compose_defaults_title: "Форматирование по умолчанию",
    compose_defaults_description:
      "Выберите, как выглядят новые письма, ответы и пересылки, когда вы начинаете их писать.",
    compose_default_font_size: "Размер шрифта по умолчанию",
    compose_default_font_size_description:
      "Новые письма начинаются с этого размера. Вы можете изменить размер во время написания.",
    compose_default_font_color: "Цвет текста по умолчанию",
    compose_default_font_color_description:
      "Новые письма начинаются с этого цвета. Выберите цвет темы, чтобы следовать теме приложения.",
    compose_default_font_color_picker_label:
      "Выберите цвет текста по умолчанию",
    compose_default_font_color_theme: "Цвет темы",
    compose_default_font_color_reset: "Использовать цвет темы",
    compose_spellcheck: "Проверка орфографии",
    compose_spellcheck_description:
      "Подчеркивает слова с ошибками в теме и тексте письма во время ввода.",
    reply_defaults_title: "Ответы",
    reply_defaults_description: "Выберите, с чего начинается новый ответ.",
    reply_include_quoted: "Включать цитируемый текст",
    reply_include_quoted_description:
      "Каждый ответ начинается с исходного письма, процитированного под вашим текстом.",
    reply_prefix_subject: "Добавлять Re: к теме",
    reply_prefix_subject_description:
      "Ставит Re: перед исходной темой, когда вы отвечаете.",
    build_info: "Информация о сборке",
    release: "Релиз",
    build: "Сборка",
    environment: "Окружение",
    platform: "Платформа",
    crypto_status: "Криптографический статус",
    vault: "Хранилище",
    loaded: "Загружено",
    not_loaded: "Не загружено",
    passphrase: "Пароль",
    cached: "В кэше",
    not_cached: "Не в кэше",
    key_age: "Возраст ключа",
    wkd: "WKD",
    published: "Опубликовано",
    not_published: "Не опубликовано",
    keyserver: "Сервер ключей",
    session_account: "Сессия и аккаунт",
    user_id: "ID пользователя",
    session_duration: "Длительность сессии",
    user_agent: "User-Agent",
    email_statistics: "Статистика почты",
    total_emails: "Всего писем",
    archived: "Архивировано",
    custom_folders: "Пользовательские папки",
    storage: "Хранилище",
    performance: "Производительность",
    page_load: "Загрузка страницы",
    dom_ready: "DOM готов",
    js_heap: "JS-куча",
    screen: "Экран",
    viewport: "Область просмотра",
    network:
      "Дотянуться до сервера не удалось. Проверка соединения и повторная попытка обычно решает вопрос.",
    status: "Статус",
    online: "В сети",
    connection: "Соединение",
    speed: "Скорость",
    latency: "Задержка",
    service_worker: "Сервис-воркер",
    local_storage: "LocalStorage",
    session_storage: "SessionStorage",
    indexed_db: "IndexedDB",
    actions: "Действия",
    export_debug_report: "Экспортировать отладочный отчёт",
    refresh_crypto_status: "Обновить криптографический статус",
    force_reload: "Принудительная перезагрузка",
    unregister_service_workers: "Отключить Service Workers",
    clear_cache_reload: "Очистить весь кэш и перезагрузить",
    clear_cache_confirm_message:
      "Это очистит кэш на этом устройстве и перезагрузит Aster Mail. Возможно, потребуется войти снова.",
    iconic_sounds: "Iconic Sounds",
    iconic_sounds_description:
      "Воспроизводит звуки Aster, когда вы отправляете письмо или отменяете отправку, начинаете сообщение, прикрепляете файлы, архивируете или перемещаете почту и видите ошибку.",
    notification_sound: "Звук уведомлений",
    current_plan: "Текущий тариф",
    free: "Бесплатный",
    available_plans: "Доступные тарифы",
    current: "Текущий",
    manage_payment: "Управление оплатой",
    reactivate: "Повторно активировать",
    manage_plan: "Управление тарифом",
    manage_plan_description: "Внесите изменения в вашу подписку",
    cancel_plan_warning:
      "Премиум-функции остаются доступны до конца этого расчётного периода, после чего тариф переходит на Free. Почта, контакты и настройки остаются с вами.",
    cancel_plan: "Отменить тариф",
    billing_history: "История оплат",
    billing_status_active: "Активна",
    billing_status_renews: "Продлевается {{date}}",
    billing_status_pauses: "Пауза с {{date}}",
    billing_status_lifetime: "Пожизненный",
    billing_lifetime_note:
      "Этот тариф никогда не продлевается, и вы больше не платите за него. Чтобы изменить его, обратитесь в поддержку Aster.",
    billing_status_ending: "Заканчивается {{date}}",
    billing_status_attention: "Платёж требует внимания",
    billing_member_since: "Участник с {{date}}",
    billing_keep_title: "Сохранить тариф",
    billing_payment_method: "Способ оплаты",
    billing_switch_yearly_subtitle: "{{monthly}}/мес., {{yearly}} в год",
    billing_save_amount: "Экономия {{amount}}",
    billing_term_heading: "Период оплаты",
    billing_pay_yearly: "Платить раз в год",
    billing_pay_monthly: "Платить ежемесячно",
    billing_billed_yearly_total: "{{amount}} в год",
    billing_billed_monthly: "Списание каждый месяц",
    billing_save_percent: "Экономия {{percent}}%",
    billing_select_plan_hint: "Выберите тариф, чтобы продолжить",
    billing_addon_active: "Активно",
    billing_addon_ending: "Заканчивается",
    billing_addon_ends: "Заканчивается {{date}}",
    billing_add_storage_summary: "Добавить {{size}} хранилища",
    billing_storage_status_ok: "Места достаточно",
    billing_storage_status_near: "Почти заполнено",
    billing_storage_status_full: "Требуется действие",
    billing_storage_status_full_tip:
      "Вы достигли лимита своего тарифа. Перейдите на более высокий тариф, чтобы добавить больше.",
    billing_storage_status_near_tip:
      "Вы приближаетесь к лимиту своего тарифа.",
    billing_upgrade_note: "Отмена в любой момент. Ваша почта остаётся с вами.",
    billing_thanks_title: "Спасибо за поддержку Aster",
    billing_thanks_body:
      "Ваша поддержка помогает небольшой команде развивать Aster.",
    billing_thanks_free_title: "Спасибо, что пользуетесь Aster",
    billing_thanks_free_body:
      "Небольшая команда с заботой создаёт Aster. Переходите на платный тариф, когда понадобится больше места, псевдонимов или собственных доменов.",
    billing_addons_subtitle: "Больше места, тот же тариф",
    billing_support_subtitle: "Написать команде",
    billing_upsell_title: "Больше возможностей с {{name}}",
    billing_upsell_price: "От {{price}} в месяц при оплате за год",
    billing_advantages_title_paid: "Что входит в ваш тариф",
    billing_advantages_title_free: "Что вы получаете с {{name}}",
    billing_see_all_features: "Все возможности {{name}}",
    billing_compare_all_plans_subtitle:
      "Личные и семейные тарифы, помесячно или на год",
    billing_usage_upgrade_hint:
      "Перейдите на тариф выше, чтобы получить больше места",
    usage_in_use: "Используется: {{current}}",
    billing_credits_subtitle: "Баланс и пополнения",
    billing_academic_subtitle: "Скидка по учебной почте",
    billing_history_empty:
      "Счетов пока нет. Платежи появятся здесь после первого списания.",
    billing_invoice_count: "{{count}} счетов",
    billing_invoice_count_one: "{{count}} счёт",
    billing_invoice_count_other: "{{count}} счетов",
    billing_addons_active_count: "{{count}} активно",
    billing_addons_active_count_one: "{{count}} активен",
    billing_addons_active_count_other: "{{count}} активно",
    academic_status_none: "Не запрошена",
    academic_status_pending: "Ожидает проверки",
    academic_status_verified: "Подтверждена",
    billing_plan_heading: "Тариф",
    billing_hide_plans: "Скрыть тарифы",
    billing_cancel_notice_title: "Ваш тариф будет отменён",
    billing_cancel_notice_body:
      "Ваш тариф действует до {{date}}. После этого аккаунт перейдёт на бесплатный тариф.",
    billing_renewals_heading: "Продления",
    billing_amount: "Сумма",
    billing_desc_payment_failed: "Платёж не прошёл",
    billing_desc_refund_processed: "Возврат обработан",
    billing_desc_payment_disputed: "Платёж оспорен: {{reason}}",
    billing_desc_crypto_payment:
      "{{plan}}, срок {{months}} мес., оплачено в {{currency}} в сети {{chain}}",
    billing_desc_crypto_credit:
      "{{plan}}, срок {{months}} мес., зачислено в {{currency}} в сети {{chain}}",
    billing_desc_crypto_prepaid:
      "{{plan}}, срок {{months}} мес., предоплачено криптовалютой",
    credit_desc_applied_invoice: "Зачтено в счёт оплаты",
    credit_desc_applied_storage: "Зачтено в счёт дополнительного хранилища",
    credit_desc_applied_subscription_checkout:
      "Зачтено при оформлении подписки",
    credit_desc_applied_subscription_payment: "Зачтено в счёт оплаты подписки",
    credit_desc_returned_checkout_not_started:
      "Возвращено, так как оформление не удалось начать",
    credit_desc_returned_checkout_incomplete:
      "Возвращено, так как оформление не было завершено",
    credit_desc_returned_payment_failed:
      "Возвращено, так как отложенный платёж не прошёл",
    credit_desc_reversed_invoice_voided:
      "Отменено, так как счёт был аннулирован",
    credit_desc_reversed_refunded:
      "Отменено, так как покупка была возвращена или оспорена",
    credit_desc_referral_commission: "Реферальная комиссия за подписку друга",
    credit_desc_reversal_crypto_overpayment:
      "Отмена бонуса за переплату в криптовалюте",
    credit_desc_reversal_prepaid_residual:
      "Отмена бонуса за смену предоплаченного плана",
    credit_desc_unused_prepaid:
      "Неиспользованное оплаченное время с прошлого плана",
    credit_desc_purchased: "Куплено бонусов на {{amount}}",
    credit_desc_referral_reversed: "Реферальная комиссия отменена: {{reason}}",
    credit_desc_install_bonus: "Бонус за установку приложения для компьютера",
    credit_desc_crypto_overpayment:
      "Бонус за переплату в {{currency}} в сети {{chain}}",
    storage_limit_exceeded: "Хранилище заполнено.",
    storage_limit_description:
      "Поступление новых писем приостановлено до освобождения места. Чтобы снова получать почту, удалите часть писем или повысьте тариф. Существующая почта в безопасности.",
    cancel_subscription: "Отменить подписку",
    cancel_subscription_description:
      "Подписка остаётся активной до конца текущего расчётного периода. После этого учётная запись перейдёт на бесплатный тариф.",
    keep_plan: "Оставить тариф",
    cancelling: "Отмена...",
    continue_to_checkout: "Перейти к оплате",
    redirect_payment_description:
      "Вы будете перенаправлены к нашему безопасному платёжному провайдеру для завершения покупки.",
    billing_unavailable:
      "Платежи временно недоступны. Повторите попытку через несколько минут.",
    checkout_rate_limited:
      "Слишком много попыток. Подождите минуту и повторите.",
    checkout_already_active:
      "У вас уже есть активная подписка. Обновите страницу, чтобы увидеть её.",
    checkout_session_mismatch:
      "Ваш сеанс начался в другой сети или в другом браузере. Выйдите, войдите снова и повторите попытку.",
    checkout_family_group_member:
      "Вы уже состоите в семейной группе. Выйдите из неё, прежде чем создавать новую.",
    checkout_family_plan_active:
      "Ваш семейный тариф уже активен. Обновите страницу, чтобы увидеть его.",
    checkout_crypto_open_invoice_limit:
      "У вас слишком много открытых криптосчетов. Завершите или отмените один из них и повторите попытку.",
    checkout_crypto_active_card:
      "Отмените подписку с оплатой картой, прежде чем платить криптовалютой.",
    checkout_unpaid_subscription:
      "Последний счёт не оплачен. Оплатите его в разделе Настройки, Оплата, и повторите попытку.",
    checkout_pending_cancellation:
      "Ваша подписка помечена на отмену. Включите продление снова, прежде чем менять тариф.",
    checkout_duplicate_subscription:
      "У вас уже есть эта подписка. Обновите страницу, чтобы увидеть её.",
    checkout_provider_unreachable:
      "Наш платёжный провайдер не отвечает. Подождите минуту и повторите попытку. Списаний не было.",
    checkout_sca_required:
      "Ваш банк должен подтвердить этот платёж. Следуйте указаниям банка и повторите попытку.",
    checkout_card_declined:
      "Банк отклонил карту. Используйте другую карту или обратитесь в банк.",
    checkout_collection_failed:
      "Не удалось списать платёж. Обновите способ оплаты в разделе Настройки, Оплата, и повторите попытку.",
    plan_not_available:
      "Этот тариф сейчас недоступен для покупки. Выберите другой тариф или загляните позже.",
    failed_checkout:
      "Не удалось открыть оформление заказа. Попробуйте снова. Ваша оплата не изменилась.",
    failed_billing_portal:
      "Не удалось открыть портал оплаты. Попробуйте снова. Ваш тариф не изменился.",
    subscription_cancelled:
      "Подписка отменена. Она остаётся активной до конца расчётного периода.",
    failed_cancel_subscription:
      "Не удалось отменить подписку. Попробуйте снова. Ваш тариф по-прежнему активен.",
    subscription_reactivated: "Подписка повторно активирована",
    failed_reactivate: "Не удалось возобновить тариф. Попробуйте снова.",
    daily: "Ежедневно",
    weekly: "Еженедельно",
    biweekly: "Раз в две недели",
    monthly: "Ежемесячно",
    unlimited: "Неограниченно",
    test_notification: "Тестовое уведомление",
    test_notification_body: "Это тестовое уведомление от Aster Mail",
    five_minutes: "5 минут",
    fifteen_minutes: "15 минут",
    thirty_minutes: "30 минут",
    one_hour: "1 час",
    two_hours: "2 часа",
    four_hours: "4 часа",
    eight_hours: "8 часов",
    five_keys: "5 ключей",
    ten_keys: "10 ключей",
    twenty_five_keys: "25 ключей",
    auto_lock_after:
      "Автоматическая блокировка через {{duration}} неактивности",
    hours: "{{count}} часов",
    hours_one: "{{count}} час",
    hours_few: "{{count}} часа",
    days: "{{count}} дней",
    days_one: "{{count}} день",
    days_few: "{{count}} дня",
    failed_get_auth_data:
      "Не удалось загрузить данные для входа. Попробуйте снова.",
    downgrade: "Понизить",
    upgrade_to: "Улучшить до {{name}}",
    get_plan: "Выбрать {{name}}",
    save_percent: "Экономия {{percent}}%",
    downgrade_to: "Понизить до {{name}}",
    payment: "Оплата",
    cancels: "Отменяется",
    renews: "Продлевается",
    your_feedback: "Отправить отзыв",
    feedback_placeholder: "Опишите свою идею или найденную проблему",
    feedback_not_encrypted:
      "Отзывы не защищены сквозным шифрованием, поэтому не указывайте пароли, коды восстановления и другие личные данные.",
    feedback_support_notice:
      "Эта форма предназначена для отзывов, идей и сообщений об ошибках. С вопросами или за помощью с аккаунтом пишите в службу поддержки по адресу {{ email }}.",
    feedback_intro:
      "Поделитесь идеей, сообщите об ошибке или расскажите команде Aster, что вы думаете. Отзыв не создает обращение в поддержку, поэтому, чтобы получить помощь или ответ, свяжитесь с поддержкой.",
    support_intro:
      "Если вам нужна помощь с аккаунтом, оплатой или проблемой, которую не удается решить самостоятельно, напишите в службу поддержки.",
    support_email_label: "Написать в поддержку",
    support_help_label: "Справочный центр",
    support_help_desc: "Руководства и ответы на частые вопросы.",
    support_status_label: "Состояние сервиса",
    support_status_desc: "Проверьте, нет ли сбоя в работе Aster.",
    support_security_label: "Сообщить о проблеме безопасности",
    sending: "Отправка...",
    send_feedback_button: "Отправить отзыв",
    thank_you_feedback: "Спасибо за ваш отзыв!",
    feedback_category_general: "Отзыв",
    feedback_category_idea: "Идея",
    feedback_category_bug: "Ошибка",
    too_many_requests: "Слишком часто. Подождите немного и повторите попытку.",
    please_log_in_feedback: "Чтобы отправить отзыв, войдите в аккаунт.",
    failed_send_feedback: "Не удалось отправить отзыв. Попробуйте снова.",
    other_ways_to_reach: "Связаться с поддержкой",
    reset_to_defaults: "Сбросить до значений по умолчанию",
    section_reset: "Раздел сброшен до значений по умолчанию",
    reset_all_confirm: "Сбросить все настройки до значений по умолчанию?",
    reset_section_confirm: "Сбросить этот раздел?",
    reset_all_type_confirm:
      "Это сбросит все ваши предпочтения. Введите RESET для подтверждения.",
    type_to_confirm: "Введите {{text}} для подтверждения.",
    confirm_reset: "Подтвердить сброс",
    delete_account_title: "Удалить аккаунт",
    delete_account_permanent: "Это действие необратимо",
    delete_account_description:
      "Все ваши письма, папки, контакты и ключи шифрования будут удалены навсегда. Восстановить данные, связанные с этим аккаунтом, будет невозможно.",
    type_delete_confirm: "Для подтверждения удаления введите",
    type_to_confirm_placeholder: "Введите для подтверждения",
    enter_password_confirm: "Введите пароль для подтверждения:",
    verifying_credentials: "Проверка учётных данных...",
    failed_verify_credentials:
      "Неверный пароль. Попробуйте снова. Ваш аккаунт не изменился.",
    deleting_account: "Удаление аккаунта...",
    failed_delete_account:
      "Не удалось удалить учётную запись. Проверьте пароль и попробуйте снова. Учётная запись не изменилась.",
    error_deleting_account:
      "Не удалось удалить учётную запись. Попробуйте снова через минуту. Если проблема сохраняется, напишите на hello@aster.me.",
    "connection.title": "Подключение",
    "connection.description": "Выберите способ подключения к сервисам Aster",
    "connection.title_info":
      "Aster поддерживает несколько маршрутов до своих серверов. Выбранный маршрут определяет, кто видит ваш IP-адрес и как запросы достигают нас. Ваши сообщения остаются зашифрованными сквозным образом в любом случае.",
    "connection.direct": "Прямое",
    "connection.direct_description":
      "Ваше устройство подключается напрямую к серверам Aster. Это самый быстрый вариант, но Aster видит ваш IP-адрес.",
    "connection.tor": "Tor",
    "connection.tor_description": "Маршрутизировать трафик через сеть Tor",
    "connection.tor_snowflake": "Tor с Snowflake",
    "connection.tor_snowflake_description":
      "Использовать мосты Snowflake для обхода цензуры",
    "connection.cdn_relay": "CDN-релей",
    "connection.cdn_relay_description":
      "Запросы проходят через релей, который Aster поддерживает в Cloudflare, прежде чем попасть на серверы Aster. Для вашей сети трафик выглядит как обычный трафик CDN, что может помочь там, где Aster заблокирован. Aster по-прежнему видит ваш IP-адрес. Чтобы скрыть его от Aster, используйте Tor.",
    "connection.status_connected": "Подключено",
    "connection.status_connecting": "Подключение...",
    "connection.status_error":
      "Соединение потеряно. Выполняется автоматическое переподключение.",
    "connection.status_disconnected": "Отключено",
    "connection.tor_unavailable_fallback":
      "Tor недоступен в Aster Mail, поэтому теперь вы подключены напрямую. Чтобы использовать Tor, откройте Aster Mail в Tor Browser.",
    "connection.relay_unavailable_fallback":
      "CDN-релей недоступен по этому адресу, поэтому теперь вы подключены напрямую.",
    "connection.tor_blocked":
      "Tor выключен, поэтому Aster заблокировал этот запрос, чтобы предотвратить утечку трафика. Чтобы пропустить запрос, включите Tor.",
    "connection.tor_blocked_connecting":
      "Tor ещё подключается, поэтому Aster заблокировал этот запрос, чтобы предотвратить утечку трафика. Дождитесь подключения Tor и попробуйте снова.",
    "connection.requires_native_app":
      "Доступно в настольных и мобильных приложениях",
    "connection.requires_desktop_app": "Доступно в настольном приложении",
    "connection.coming_soon": "Скоро",
    domain_ownership_verification: "Подтверждение владения доменом",
    txt_record: "Запись TXT",
    mail_routing: "Маршрутизация почты",
    mx_record: "Запись MX",
    sender_policy_framework: "Политика отправителя (SPF)",
    spf_record: "Запись SPF (TXT)",
    email_signing: "Подпись электронной почты",
    dkim_record: "Запись DKIM (TXT)",
    email_authentication_policy: "Политика аутентификации почты",
    dmarc_record: "Запись DMARC (TXT)",
    tls_reporting: "Отчёты TLS",
    tlsrpt_record: "Запись TLS-RPT",
    tlsrpt_description:
      "Принимающие серверы присылают вам ежедневную сводку, если зашифрованная доставка на ваш домен не удалась, чтобы вы замечали проблемы раньше пользователей.",
    dns_instruction_set_tlsrpt_host:
      "Скопируйте имя хоста, показанное ниже, в поле хоста",
    dns_instruction_set_tlsrpt_value:
      "Вставьте значение TLS-RPT точно так, как показано",
    optional_step: "Необязательно",
    gmail_import: "Gmail",
    gmail_import_description: "MBOX из Google Takeout",
    outlook_import: "Outlook",
    outlook_import_description: "Файлы PST, MBOX или EML",
    protonmail_import: "ProtonMail",
    protonmail_import_description: "Экспорт MBOX или EML",
    any_email_import: "Любая почта",
    any_email_import_description: "Файлы MBOX, EML, CSV, PST",
    search_history: "История поиска",
    folders_limit: "Папки",
    onboarding_compose_title: "Напишите первое письмо",
    onboarding_compose_description:
      "Выберите «Написать», чтобы создать письмо, или нажмите C. Aster шифрует письмо на вашем устройстве перед отправкой.",
    onboarding_search_title: "Находите всё, приватно",
    onboarding_search_description:
      "Выберите поле поиска или нажмите /. Результаты можно сузить по отправителю, дате или вложениям.",
    delete_imported_emails_confirm: "Удалить импортированные письма?",
    import_delete_warning:
      "Письма, добавленные этим импортом, будут удалены навсегда. Отменить это действие нельзя.",
    all_emails_filter: "Все письма",
    choose_label_color: "Выберите цвет метки",
    hex_color_value: "Шестнадцатеричное значение цвета",
    fetch_imap_folders: "Получить папки IMAP",
    imap_folder_selection: "Выбор папок IMAP",
    fetch_folders_instruction:
      "Нажмите «Получить папки», чтобы загрузить доступные папки IMAP.",
    test_incoming_connection: "Проверить подключение входящей почты",
    test_smtp_connection: "Проверить подключение SMTP",
    show_sync_error_details: "Показать подробности ошибки синхронизации",
    disable_two_factor_auth: "Отключить двухфакторную аутентификацию",
    disable_2fa_description:
      "Введите код из приложения-аутентификатора и пароль, чтобы отключить 2FA. Это снизит безопасность вашего аккаунта.",
    authenticator_code: "Код аутентификатора",
    disabling: "Отключение...",
    disable_2fa: "Отключить 2FA",
    setup_two_factor_auth: "Настроить двухфакторную аутентификацию",
    view_guide: "Посмотреть инструкцию",
    two_factor_guide_title: "Как работает двухфакторная аутентификация",
    two_factor_guide_step_app:
      "Откройте любое удобное приложение-аутентификатор на телефоне.",
    two_factor_guide_step_scan:
      "Отсканируйте QR-код приложением или введите секретный ключ вручную, если сканирование недоступно.",
    two_factor_guide_step_code:
      "Введите ниже 6-значный код, сгенерированный приложением, чтобы завершить настройку.",
    verify_2fa_setup:
      "Введите 6-значный код из приложения-аутентификатора для подтверждения настройки",
    two_factor_auth_enabled: "Двухфакторная аутентификация включена",
    backup_code_security_note:
      "Каждый резервный код можно использовать только один раз. Храните их в безопасном месте.",
    delete_alias_confirmation:
      "Удалить этот псевдоним? Это действие нельзя отменить.",
    alias_too_new_title: "Этот псевдоним пока нельзя удалить",
    alias_too_new_message:
      "Новые псевдонимы остаются активными 30 дней. Этот псевдоним можно удалить начиная с {{date}}. Чтобы удалять псевдонимы сразу, перейдите на Supernova.",
    ghost_alias_too_new_title: "Этот ghost-псевдоним пока нельзя отозвать",
    ghost_alias_too_new_message:
      "Новые ghost-псевдонимы остаются активными 30 дней. Этот можно отозвать начиная с {{date}}. Чтобы отзывать ghost-псевдонимы сразу, перейдите на Supernova.",
    delete_signature_confirmation:
      "Удалить эту подпись? Это действие нельзя отменить.",
    delete_domain_confirmation:
      "Удалить этот домен? Это действие нельзя отменить.",
    delete_address_confirmation:
      "Удалить этот адрес? Это действие нельзя отменить.",
    colorblind_protanopia: "Протанопия",
    enable_undo_send_label: "Включить отмену отправки",
    cancellation_period_label: "Период отмены в секундах",
    delete_your_account: "Удалить ваш аккаунт",
    delete_account_grace_note:
      "После подтверждения ваш аккаунт будет удалён через 30 дней. Чтобы отменить удаление, войдите снова до этого срока.",
    import_choose_file_step:
      "Нажмите «{{button}}» рядом с вашим провайдером выше, чтобы загрузить файлы",
    auto_discover_keys_title: "Автоматический поиск ключей получателя",
    encrypt_by_default_title: "Шифровать по умолчанию",
    encrypt_by_default_description:
      "Шифровать автоматически, когда получатель публикует проверенный ключ",
    require_encryption_title: "Требовать шифрование",
    require_encryption_description:
      "Запретить отправку незашифрованных писем получателям с известными ключами",
    show_encryption_indicators_title: "Показывать индикаторы шифрования",
    show_encryption_indicators_description:
      "Отображать значки замка на зашифрованных сообщениях",
    publish_keys_wkd_title: "Публиковать ключи в WKD",
    alias_pgp_title: "Использовать PGP с псевдонимами",
    alias_pgp_description:
      "Если этот параметр выключен, письма, отправленные с псевдонима, не содержат подписи PGP и сведений о ключе, которые связывают их с вашим аккаунтом.",
    publish_keys_wkd_description:
      "Сделать ключ вашего основного адреса обнаруживаемым через Web Key Directory.",
    publish_keys_wkd_not_covered:
      "WKD не публикует ключи для псевдонимов и адресов собственного домена. Не охвачены: {{addresses}}",
    publish_to_keyservers_title: "Публиковать на серверах ключей",
    publish_to_keyservers_description:
      "Сделать ваши ключи доступными на публичных серверах ключей",
    info_forward_secrecy_title: "Что такое прямая секретность?",
    info_forward_secrecy_description:
      "Ваши ключи шифрования автоматически меняются по расписанию, поэтому один утёкший ключ открывает лишь ограниченную часть новой почты. Чтобы почта оставалась доступной на всех ваших устройствах, ваш аккаунт хранит ваши прежние ключи и копии писем под защитой вашего пароля, поэтому любой, кто получит ваш пароль, сможет прочитать вашу прошлую почту.",
    info_key_rotation_interval_title: "Интервал ротации ключей",
    info_key_rotation_interval_description:
      "Как часто меняется ваш ключ шифрования. Более частая смена безопаснее, но немного увеличивает нагрузку. Для большинства пользователей подходит неделя.",
    info_key_history_limit_title: "Лимит истории ключей",
    info_key_history_limit_description:
      "Сколько старых ключей Aster хранит, чтобы вы могли расшифровывать старые письма. Если задать слишком низкое значение, сообщения, полученные до последней смены ключа, могут стать нечитаемыми.",
    info_wkd_title: "Что такое WKD?",
    info_wkd_description:
      "Стандарт, позволяющий почтовым приложениям вроде Thunderbird или Proton автоматически находить ваш публичный ключ. Контакты могут отправлять вам зашифрованную почту без ручного обмена ключами.",
    info_keyservers_title: "Что такое серверы ключей?",
    info_keyservers_description:
      "Публичные каталоги, в которых ключи PGP можно найти по адресу электронной почты. Публикация здесь позволяет любому найти ваш ключ. Большинство серверов ключей не позволяют полностью удалить ключ после публикации.",
    keyserver_urls_title: "URL серверов ключей",
    keyserver_urls_description:
      "Дополнительные серверы ключей для поиска и публикации, помимо серверов по умолчанию (keys.openpgp.org)",
    keyserver_url_placeholder: "https://keys.example.com",
    keyserver_add: "Добавить",
    keyserver_remove: "Удалить",
    keyserver_defaults_label: "Серверы ключей по умолчанию",
    keyserver_custom_label: "Пользовательские серверы ключей",
    keyserver_invalid_url: "Введите действительный HTTPS URL",
    keyserver_saved: "Список серверов ключей сохранён",
    keyserver_publication_status: "Статус публикации",
    keyserver_status_published: "Опубликован",
    keyserver_status_not_published: "Не опубликован",
    keyserver_status_awaiting: "Ожидает подтверждения",
    keyserver_status_failed: "Не удалось",
    keyserver_tip_published:
      "Ваш открытый ключ размещён на серверах ключей. Люди, которые ищут ваш адрес, могут найти его и шифровать письма для вас.",
    keyserver_tip_not_published:
      "Вашего открытого ключа пока нет ни на одном сервере ключей. Найти его через поиск нельзя, поэтому публикуйте его, только если хотите, чтобы другие могли находить его и шифровать письма для вас.",
    keyserver_tip_awaiting:
      "Сервер ключей отправил письмо для подтверждения. Откройте его и подтвердите публикацию, чтобы завершить её.",
    keyserver_tip_failed:
      "Не удалось опубликовать ключ. Повторите попытку через несколько минут.",
    keyserver_awaiting_hint:
      "Ваш ключ загружен. Проверьте почту: письмо с подтверждением от keys.openpgp.org, перейдите по ссылке, чтобы завершить публикацию.",
    keyserver_failed_hint:
      "Сервер ключей отклонил ваш ключ. Попробуйте опубликовать снова.",
    keyserver_publish_btn: "Опубликовать ключ",
    keyserver_republish_btn: "Переопубликовать ключ",
    keyserver_permanent_warning:
      "После публикации ключи нельзя полностью удалить с большинства серверов.",
    keyserver_addresses_title: "Адреса для публикации",
    keyserver_addresses_hint:
      "Выберите адреса, которые нужно указать вместе с открытым ключом. Любой может увидеть, что выбранные адреса используют один ключ. Сервер ключей отправляет письмо с подтверждением на каждый адрес.",
    keyserver_key_update_failed:
      "Не удалось добавить выбранные адреса в ключ. Попробуйте снова.",
    keyserver_add_custom_label: "Добавить пользовательский сервер",
    info_require_encryption_title: "Требовать шифрование",
    info_require_encryption_description:
      "Отправляет только письма, которые могут быть зашифрованы. Если у получателя нет PGP-ключа, сообщение не будет отправлено.",
    info_storage_format_title: "Формат хранения",
    info_storage_format_description:
      "Aster Server хранит ваши зашифрованные письма в стандартном хранилище Aster. Частный IPFS хранит их в хранилище с адресацией по содержимому, которое также работает на серверах Aster. В обоих случаях расшифровать их могут только ваши ключи.",
    info_block_fonts_title: "Зачем блокировать внешние шрифты?",
    info_block_fonts_description:
      "Письма могут загружать шрифты с внешних серверов. При этом сервер отправителя видит ваш IP и время открытия, как пиксель отслеживания.",
    info_block_css_title: "Зачем блокировать внешние таблицы стилей?",
    info_block_css_description:
      "CSS-файлы в письмах работают как скрытые трекеры. Их загрузка раскрывает серверу отправителя ваш IP, время открытия и тип устройства.",
    info_strip_exif_title: "Что такое метаданные изображения?",
    info_strip_exif_description:
      "Фотографии с телефонов и камер содержат скрытые данные, например GPS-координаты, модель устройства, временную метку и сведения об объективе. При отправке изображения эти данные передаются вместе с ним. Aster удаляет их перед загрузкой, чтобы получатели видели только пиксели.",
    info_spy_pixels_title: "Что такое пиксели-шпионы?",
    info_spy_pixels_description:
      "Невидимые изображения 1x1 в письмах. При загрузке отправитель видит ваш IP, время открытия и тип устройства. Aster удаляет их до загрузки.",
    info_folder_lock_mode_title: "Режим блокировки папки",
    info_folder_lock_mode_description:
      "Сеанс блокирует папку при закрытии приложения. При выходе блокирует сразу при навигации прочь, требуя пароль каждый раз при возврате.",
    info_block_remote_images_title: "Зачем блокировать внешние изображения?",
    info_block_remote_images_description:
      "Когда письмо загружает изображения с внешних серверов, отправитель видит ваш IP и время открытия. Блокировка защищает эту информацию.",
    info_remote_image_loading_title: "Параметры загрузки изображений",
    info_remote_image_loading_description:
      "Никогда: всегда блокировать. Спрашивать: показывать запрос каждый раз. Всегда: загружать без вопросов. Управляет исключениями из блокировки изображений.",
    info_tracking_protection_title: "Защита от отслеживания",
    info_tracking_protection_description:
      "Не позволяет письмам сообщать отправителю, что вы их открыли. Отправители используют пиксели отслеживания, шрифты и CSS, чтобы фиксировать, кто и когда открыл их письма.",
    info_block_tracking_links_title: "Что такое трекинговые ссылки?",
    info_block_tracking_links_description:
      "Рекламные письма добавляют к своим ссылкам скрытые метки, например utm_source, fbclid и gclid. Они сообщают отправителю, из какой кампании вы пришли, и подтверждают переход по ссылке. Aster удаляет их из каждой ссылки в письме, поэтому ссылка открывает ту же страницу и ничего не передаёт отправителю.",
    info_two_factor_auth_title: "Двухфакторная аутентификация",
    info_two_factor_auth_description:
      "Добавляет второй уровень защиты при входе. После пароля вы вводите 6-значный код из приложения-аутентификатора.",
    info_session_timeout_title: "Таймаут сеанса",
    info_session_timeout_description:
      "Автоматически завершает сеанс после периода бездействия. Полезно на общих компьютерах или для защиты, когда вы отходите.",
    info_login_alerts_title: "Оповещения о входе",
    info_login_alerts_description:
      "Отправляет письмо каждый раз, когда в ваш аккаунт входят с нового устройства или из нового места. Это помогает вовремя обнаружить несанкционированный доступ.",
    info_external_link_warnings_title: "Предупреждения о внешних ссылках",
    info_external_link_warnings_description:
      "Показывает предупреждение перед открытием любой ссылки за пределами Aster. Помогает замечать фишинговые попытки до перехода.",
    info_auto_discover_keys_title: "Автопоиск ключей",
    info_auto_discover_keys_description:
      "Ищет открытые ключи ваших получателей через WKD, DANE, Autocrypt и публичные серверы ключей, пока вы пишете письмо. Когда вы открываете подписанное письмо не из Aster, ключ отправителя тоже запрашивается для проверки подписи, кроме режима блокировки.",
    info_encrypt_by_default_title: "Шифровать по умолчанию",
    info_encrypt_by_default_description:
      "Автоматически шифрует исходящие письма, если ключ получателя получен с его собственного домена через WKD или DANE либо через Autocrypt. Aster не может проверить ключ, который есть только на публичном сервере ключей. Чтобы использовать такой ключ, нажмите на замок в письме.",
    info_show_encryption_indicators_title: "Индикаторы шифрования",
    info_show_encryption_indicators_description:
      "Показывает значок замка на письмах, указывая, зашифровано ли сообщение, подписано или ни то ни другое, чтобы вы сразу видели, что защищено.",
    info_force_dark_mode_title: "Тёмный режим для писем",
    info_force_dark_mode_description:
      "Когда в Aster включена тёмная тема, переписывает стили писем для тёмного фона и светлого текста. Полезно, если яркие белые письма неприятны для глаз.",
    info_undo_send_title: "Отмена отправки",
    info_undo_send_description:
      "Даёт немного времени, чтобы отменить письмо после отправки. Ничего не уходит, пока не истечёт таймер.",
    info_spam_sensitivity_title: "Чувствительность к спаму",
    info_spam_sensitivity_description:
      "Высокая перехватывает больше спама, но иногда может помечать настоящие письма. Низкая пропускает больше писем, но реже ошибается. Средняя подходит большинству пользователей.",
    info_conversation_grouping_title: "Группировка переписок",
    info_conversation_grouping_description:
      "Группирует письма с одинаковой темой в одну ветку. Упрощает отслеживание переписки.",
    one_click_unsubscribe_supported: "Поддерживается отписка в один клик",
    open_unsubscribe_page: "Открыть страницу отписки",
    font_size: "Размер текста",
    vision: "Зрение",
    color_vision: "Цветовое зрение",
    reading: "Чтение",
    motion_layout: "Анимация и компоновка",
    high_contrast: "Высокий контраст",
    high_contrast_description: "Увеличить контраст между текстом и фоном",
    reduce_transparency: "Уменьшить прозрачность",
    reduce_transparency_description:
      "Убрать эффекты размытия и увеличить непрозрачность наложений",
    underline_links: "Подчёркивать ссылки",
    underline_links_description:
      "Всегда подчёркивать ссылки для упрощения идентификации",
    dyslexia_friendly_font: "Шрифт для людей с дислексией",
    dyslexia_friendly_font_description:
      "Использовать OpenDyslexic, шрифт, созданный для удобства чтения",
    text_spacing: "Интервал текста",
    text_spacing_description:
      "Увеличить высоту строки, межбуквенный и межсловный интервалы",
    reduce_motion: "Уменьшить анимацию",
    reduce_motion_description: "Минимизировать анимации и переходы",
    compact_mode: "Компактный режим",
    compact_mode_description:
      "Показывать больше содержимого с меньшими интервалами",
    enable_shortcuts_description:
      "Использовать сочетания клавиш во всём приложении",
    font_size_small: "Маленький",
    font_size_default: "По умолчанию",
    font_size_large: "Большой",
    font_size_extra_large: "Очень большой",
    colorblind_none: "Нет",
    colorblind_deuteranopia: "Дейтеранопия",
    colorblind_tritanopia: "Тританопия",
    colorblind_achromatopsia: "Оттенки серого",
    create_email_alias: "Создать псевдоним электронной почты",
    email_aliases: "Псевдонимы электронной почты",
    custom_domains_label: "Пользовательские домены",
    standard_aliases: "Стандартные",
    create_alias: "Создать псевдоним",
    alias_address: "Адрес псевдонима",
    generate_random: "Сгенерировать случайный",
    alias_copied: "Псевдоним скопирован в буфер обмена",
    address_copied: "Адрес скопирован в буфер обмена",
    set_as_primary: "Сделать основным адресом",
    primary_badge: "Основной",
    primary_address_label: "Основной адрес",
    change_address: "Изменить адрес",
    address_change_title: "Измените свой адрес",
    address_change_intro_lead:
      "Прочитайте, что изменится, прежде чем продолжить.",
    address_change_keep_old_title: "Вы сохраняете {{email}}",
    address_change_keep_old_body:
      "Письма на этот адрес по-прежнему приходят в ваш почтовый ящик, и вы можете входить с ним на всех устройствах.",
    address_change_no_limit_title: "Старый адрес остается вашим",
    address_change_no_limit_body:
      "Он не учитывается в лимите псевдонимов, никто другой не может его занять, и удалить его нельзя.",
    address_change_once_title: "Одно изменение раз в 30 дней",
    address_change_once_body:
      "После этого изменения вы сможете сменить адрес снова {{date}}.",
    address_change_effect_alias_title: "{{email}} перестаёт быть псевдонимом",
    address_change_effect_alias_body:
      "Правила, пересылка, подписи и обратные псевдонимы, настроенные для этого псевдонима, будут удалены. Письма на этот адрес продолжат приходить, теперь как на основной адрес.",
    address_change_permanent_title: "Отменить это нельзя",
    address_change_permanent_body:
      "{{email}} больше не сможет стать вашим основным адресом.",
    address_change_pick_title: "Выберите новый адрес",
    address_change_use_alias: "Использовать один из ваших псевдонимов",
    address_change_alias_placeholder: "Выберите псевдоним",
    address_change_alias_search: "Поиск псевдонимов",
    address_change_alias_no_results:
      "Нет псевдонимов, соответствующих запросу.",
    address_change_use_new: "Выбрать новый адрес",
    address_change_name_rule:
      "Используйте от 3 до 40 букв, цифр или точек. Точка не может быть в начале или конце адреса, и точки не могут повторяться.",
    address_change_name_placeholder: "yourname",
    primary_address_info:
      "Тарифы Supernova и Family позволяют менять адрес раз в 30 дней. Старый адрес остается вашим: он продолжает получать почту и по-прежнему подходит для входа.",
    primary_address_info_new_domain:
      "Если вы зарегистрировались до запуска aster.me, вы можете один раз бесплатно сменить адрес на aster.me, на любом тарифе. Тарифы Supernova и Family позволяют менять адрес раз в 30 дней. Старый адрес остается вашим: он продолжает получать почту и по-прежнему подходит для входа.",
    address_change_checking: "Проверка доступности",
    address_change_available: "{{email}} доступен",
    address_change_unavailable: "{{email}} недоступен",
    address_change_same_as_current: "Это уже ваш адрес",
    address_change_check_failed:
      "Не удалось проверить этот адрес. Повторите попытку через минуту.",
    address_change_review_title: "Проверьте изменение",
    address_change_from: "Сейчас",
    address_change_to: "После",
    address_change_effect_sending:
      "Сообщения, которые вы отправляете, будут приходить с {{email}}.",
    address_change_effect_key:
      "Ваш ключ шифрования остается прежним и получает {{email}} как вторую личность.",
    address_change_effect_signed_in:
      "Вы останетесь в аккаунте на всех устройствах.",
    address_change_effect_final:
      "Изменение необратимо. Чтобы продолжить, введите новый адрес.",
    address_change_type_to_confirm: "Введите {{email}} для подтверждения",
    address_change_password_title: "Подтвердите, что это вы",
    address_change_password_body: "Чтобы продолжить, введите пароль.",
    address_change_code_resent: "Новый код отправлен.",
    address_change_code_title: "Введите код подтверждения",
    address_change_code_inbox_tab:
      "Переход во входящие открывает новую вкладку, а это окно остаётся открытым.",
    address_change_resume: "Завершите смену адреса",
    address_change_code_body:
      "Найдите 6-значный код в {{email}}. Он действует 15 минут.",
    address_change_code_label: "Код подтверждения",
    address_change_done_title: "Теперь ваш адрес {{email}}",
    address_change_done_body:
      "{{email}} продолжает получать почту и позволяет входить в аккаунт.",
    address_change_done_partial:
      "Адрес изменён, но ключ шифрования не обновился до конца. До этого ваш новый адрес не указан в ключе.",
    address_change_updating_key: "Обновление ключа шифрования",
    address_change_failed: "Не удалось изменить адрес. Попробуйте снова.",
    address_change_code_too_many:
      "Слишком много неверных кодов. Чтобы получить новый код, начните изменение заново.",
    address_change_code_expired:
      "Срок действия кода истек. Чтобы получить новый, начните изменение заново.",
    address_change_taken_now: "Этот адрес уже занят. Выберите другой.",
    address_change_code_invalid: "Этот код неверный.",
    address_change_locked_plan:
      "Изменение адреса доступно в Supernova и Family.",
    address_change_locked_cooldown: "Вы сможете снова изменить адрес {{date}}.",
    address_change_locked_cooldown_unknown:
      "Вы меняли адрес в последние 30 дней, поэтому пока не можете сменить его снова.",
    address_change_once_unknown:
      "После этого изменения вы сможете сменить адрес снова через 30 дней.",
    address_change_free_title: "Переход на aster.me бесплатный",
    address_change_free_body:
      "Это можно сделать один раз, на любом тарифе. На последующие изменения действует ограничение вашего тарифа.",
    address_change_free_info:
      "Вы можете один раз бесплатно сменить адрес на aster.me, на любом тарифе. Старый адрес остается вашим: он продолжает получать почту и по-прежнему подходит для входа.",
    address_change_password_wrong: "Этот пароль неверен.",
    address_change_not_eligible: "Сейчас вы не можете сменить адрес.",
    address_change_too_many_requests:
      "Вы запустили слишком много смен адреса. Повторите через час.",
    address_change_resend_too_soon:
      "Подождите немного, прежде чем запросить новый код.",
    address_change_send_failed:
      "Не удалось отправить код. Повторите попытку через несколько минут.",
    address_change_invalid_address: "Этот адрес недопустим. Выберите другой.",
    address_change_locked_account_kind:
      "Менять адрес могут только личные аккаунты.",
    address_change_locked_custom_domain:
      "Адреса в вашем собственном домене здесь не меняются.",
    address_change_locked_unavailable: "Смена адреса сейчас недоступна.",
    address_change_eligibility_failed:
      "Не удалось проверить, можете ли вы сменить адрес.",
    address_change_domain_label: "Домен",
    primary_address_set: "Основной адрес обновлён",
    primary_address_reset: "Сбросить на адрес по умолчанию",
    also_receives_at: "Также получает на {{email}}",
    alias_grace_days: "{{days}}д осталось",
    domain_grace_days: "{{days}}д осталось",
    domain_grace_upgrade_hint:
      "Перейдите на платный тариф, чтобы сохранить этот домен",
    domain_shared_by: "Доступ открыл {{owner}}",
    domain_shared_hint:
      "Этот домен принадлежит другому участнику вашего семейного тарифа. Изменять его настройки может только владелец.",
    domain_shared_label: "Общий доступ",
    alias_reserved: "Зарезервировано",
    alias_original_label: "Исходный адрес",
    alias_original_hint:
      "Он не входит в лимит псевдонимов и остаётся включённым, чтобы вы продолжали получать почту.",
    alias_grace_upgrade_hint:
      "Обновите план, чтобы сохранить этот алиас активным",
    alias_reserved_upgrade_hint:
      "Обновите план, чтобы повторно активировать этот алиас",
    invalid_address: "Введите действительный адрес электронной почты.",
    alias_already_taken: "Этот псевдоним уже используется. Попробуйте другой.",
    alias_create_failed:
      "Не удалось создать этот псевдоним. Попробуйте снова. Другие ваши псевдонимы не изменились.",
    alias_generate_failed: "Не удалось создать псевдоним. Попробуйте снова.",
    alias_invalid:
      "Этот псевдоним недопустим. Используйте только буквы, цифры, точки, подчёркивания и дефисы.",
    domain_not_available: "Этот домен сейчас недоступен. Попробуйте другой.",
    failed_create_address: "Не удалось сохранить этот адрес. Попробуйте снова.",
    domain_limit_reached: "Достигнут лимит доменов",
    add_custom_domain: "Добавить пользовательский домен",
    domain_name_label: "Имя домена",
    invalid_domain: "Введите действительный домен.",
    failed_add_domain:
      "Не удалось добавить этот домен. Попробуйте снова. Другие ваши домены не изменились.",
    configure_dns_for: "Настроить DNS для {{domain}}",
    dns_instruction_login:
      "Войдите в панель вашего регистратора доменов или DNS-провайдера",
    dns_instruction_navigate:
      "Перейдите в раздел управления DNS для вашего домена",
    dns_instruction_add_txt:
      "Добавьте новую запись TXT с хостом и значением, указанными ниже",
    dns_instruction_save_wait:
      "Сохраните изменения и дождитесь их распространения",
    dns_instruction_add_mx: "Добавьте новую запись MX в настройках DNS",
    dns_instruction_set_priority:
      "Установите приоритет и почтовый сервер, как показано ниже",
    dns_instruction_save: "Сохраните изменения",
    dns_instruction_add_txt_settings:
      "Добавьте новую запись TXT в настройках DNS",
    dns_instruction_set_spf: "Установите значение записи SPF, указанное ниже",
    dns_instruction_merge_spf:
      "Если у вас уже есть запись SPF, добавьте директиву include: к существующей записи",
    dns_instruction_set_dkim: "Установите значение ключа DKIM, указанное ниже",
    dns_instruction_set_dmarc_host:
      "Скопируйте имя хоста, показанное ниже, в поле хоста",
    dns_instruction_set_dmarc_value:
      "Установите значение политики DMARC, указанное ниже",
    edit_external_account: "Редактировать внешний аккаунт",
    add_external_account: "Добавить внешний аккаунт",
    edit_account: "Редактировать аккаунт",
    save_account: "Сохранить аккаунт",
    update_account_button: "Обновить аккаунт",
    security_manual: "Ручной",
    security_auto: "Авто",
    security_implicit: "Неявный",
    security_none_warning:
      "Без шифрования пароль и письма могут передаваться между Aster и другим провайдером без защиты.",
    security_none: "Нет",
    email_required: "Введите адрес электронной почты.",
    valid_email_required:
      "Введите правильный адрес электронной почты, например name@example.com.",
    incoming_server_required: "Введите сервер входящей почты.",
    private_address_error:
      "Укажите публичный почтовый сервер, а не локальный или приватный адрес. Используйте публичное имя хоста, выданное провайдером.",
    username_required: "Введите имя пользователя для этой учётной записи.",
    password_required: "Введите пароль для этой учётной записи.",
    connection_timeout_error: "Введите время ожидания от 5 до 120 секунд.",
    fill_server_first:
      "Чтобы проверить соединение, сначала введите сервер, имя пользователя и пароль.",
    fill_smtp_first:
      "Чтобы проверить исходящий сервер, сначала введите его данные.",
    fill_connection_first:
      "Чтобы проверить соединение, сначала введите данные соединения.",
    connection_test_failed:
      "Проверка соединения не удалась. Проверьте сервер, порт и пароль ниже. Сохранённое соединение не изменилось.",
    account_updated: "Аккаунт обновлён",
    account_added: "Аккаунт добавлен",
    account_settings_not_saved:
      "Аккаунт сохранён, но настройки синхронизации и дополнительные настройки не сохранены",
    failed_update_account:
      "Не удалось обновить этот аккаунт. Попробуйте снова. Прежние настройки по-прежнему действуют.",
    failed_add_account: "Не удалось добавить этот аккаунт. Попробуйте снова.",
    switch_failed: "Не удалось переключить аккаунт. Попробуйте снова.",
    unexpected_error: "Что-то пошло не так. Попробуйте снова.",
    failed_sync:
      "Синхронизация не завершилась. Aster Mail автоматически повторит попытку, а ваша почта с обеих сторон в безопасности.",
    failed_delete_emails_external:
      "Не удалось удалить эти письма из связанного аккаунта. Попробуйте снова.",
    failed_fetch_folders_external:
      "Не удалось загрузить папки из связанного аккаунта. Попробуйте снова.",
    external_sign_in_rejected:
      "Почтовый сервер не принял это имя пользователя и пароль. Проверьте их ещё раз. Если ваш провайдер требует пароль приложения, введите его вместо обычного пароля.",
    external_mailbox_access_off:
      "Ваш почтовый провайдер принял вход, но не открыл почтовый ящик. Чтобы использовать этот аккаунт, включите доступ по IMAP в настройках почтового аккаунта и повторите попытку.",
    external_server_unreachable:
      "Aster Mail не удалось подключиться к этому почтовому серверу. Проверьте имя сервера, порт и настройку безопасности, затем повторите попытку.",
    external_reconnect_required:
      "Ваш провайдер больше не принимает сохранённые данные для входа в эту учётную запись. Чтобы продолжить её использовать, подключите учётную запись заново.",
    external_message_rejected:
      "Почтовый сервер этой учётной записи отказался отправлять это сообщение.",
    external_send_reconnect_required:
      "Чтобы отправлять письма с этой учётной записи, подключите её заново и разрешите Aster Mail отправлять почту.",
    external_provider_not_ready:
      "Ваш провайдер принял вход, но ещё не открыл почтовый ящик для Aster Mail. Подождите несколько минут и повторите попытку.",
    oauth_folder_picker_title: "Выберите папки для синхронизации",
    oauth_folder_picker_description:
      "Aster Mail копирует письма только из выбранных папок. Папка «Входящие» уже выбрана.",
    oauth_folder_picker_load_failed:
      "Не удалось загрузить папки этой учётной записи.",
    oauth_folder_picker_none_selected: "Выберите хотя бы одну папку.",
    oauth_folder_picker_start: "Начать синхронизацию",
    show_password_toggle: "Показать пароль",
    hide_password_toggle: "Скрыть пароль",
    hide_smtp_password: "Скрыть пароль SMTP",
    show_smtp_password: "Показать пароль SMTP",
    please_enter_password: "Введите пароль, чтобы продолжить.",
    please_enter_2fa_code: "Введите текущий код из приложения-аутентификатора.",
    invalid_2fa_code:
      "Код не совпадает. Введите текущий код из приложения-аутентификатора.",
    incorrect_password_error:
      "Неверный пароль. Попробуйте снова. Ваш аккаунт не заблокирован.",
    failed_retrieve_auth:
      "Не удалось загрузить данные для входа. Попробуйте снова.",
    failed_verify_password: "Неверный пароль. Попробуйте снова.",
    failed_export_private_key:
      "Не удалось экспортировать ключ. Попробуйте снова. Ваш ключ не изменился.",
    type_regenerate: "Введите regenerate",
    client_side_encryption: "Шифрование на стороне клиента",
    client_side_encryption_description:
      "Всё шифрование происходит в вашем браузере до того, как данные покинут ваше устройство",
    zero_knowledge_storage: "Хранение с нулевым доступом",
    zero_knowledge_storage_description:
      "Сохранённая почта шифруется ключами, которые есть только у вас.",
    email_content_attachments: "Содержимое писем и вложения",
    folder_names_structure: "Названия папок и структура",
    drafts_signatures: "Черновики и подписи",
    contact_information_label: "Контактная информация",
    auto_discover_keys_description:
      "Искать ключи получателей через WKD, DANE и серверы ключей при написании письма",
    key_published_wkd: "Ключ опубликован в WKD",
    key_removed_wkd: "Ключ удалён из WKD",
    failed_publish_wkd:
      "Не удалось опубликовать открытый ключ в публичном каталоге. Попробуйте снова. Ваши ключи не изменились.",
    failed_remove_wkd:
      "Не удалось удалить ключ из публичного каталога. Попробуйте снова.",
    key_published_keyserver: "Ключ опубликован на сервере ключей",
    keyserver_publish_unconfirmed:
      "Запрос на публикацию отправлен, но подтвердить его статус не удалось.",
    failed_publish_keyserver:
      "Не удалось опубликовать открытый ключ на сервере ключей. Попробуйте снова.",
    mailto_unregister_manual:
      "Чтобы Aster Mail перестал открывать ссылки mailto, удалите обработчик в настройках браузера.",
    failed_save_setting: "Не удалось сохранить настройку. Попробуйте ещё раз.",
    keys_cannot_remove_keyservers:
      "Ключ, опубликованный на публичном сервере ключей, удалить нельзя. Тщательно обдумайте это перед публикацией.",
    copied_to_clipboard: "Скопировано в буфер обмена",
    category_storage_limits: "Хранилище и лимиты",
    category_email_features: "Функции электронной почты",
    category_organization: "Организация",
    category_security_plans: "Безопасность",
    category_privacy: "Конфиденциальность",
    category_import_export: "Импорт и экспорт",
    category_support: "Поддержка",
    category_apps_integrations: "Приложения и интеграции",
    feature_secure_storage: "Безопасное хранилище",
    feature_max_attachment: "Макс. размер вложения",
    feature_daily_send_limit: "Дневной лимит отправки",
    feature_email_retention: "Срок хранения писем",
    feature_e2e_encryption: "Сквозное шифрование",
    feature_zero_knowledge: "Архитектура нулевого доступа",
    feature_email_aliases: "Псевдонимы электронной почты",
    feature_custom_domains: "Пользовательские домены",
    feature_scheduled_sending: "Отложенная отправка",
    feature_undo_send: "Отмена отправки",
    feature_read_receipts: "Уведомления о прочтении",
    feature_email_templates: "Шаблоны писем",
    feature_auto_responder: "Автоответчик",
    feature_smart_folders: "Умные папки",
    feature_advanced_search: "Расширенный поиск",
    feature_contacts: "Контакты",
    feature_contact_groups: "Группы контактов",
    feature_two_factor: "Двухфакторная аутентификация",
    feature_recovery_codes: "Коды восстановления",
    feature_password_folders: "Папки с паролем",
    feature_session_management: "Управление сессиями",
    feature_login_notifications: "Уведомления о входе",
    feature_encrypted_exports: "Зашифрованный экспорт",
    feature_hardware_key: "Поддержка аппаратных ключей",
    feature_no_ads: "Без рекламы",
    feature_no_tracking: "Без отслеживания",
    feature_anonymous_signup: "Анонимная регистрация",
    feature_tor_support: "Поддержка Tor",
    feature_link_tracking: "Защита от отслеживания ссылок",
    feature_remote_image_blocking: "Блокировка удалённых изображений",
    feature_import_gmail: "Импорт из Gmail",
    feature_import_outlook: "Импорт из Outlook",
    feature_export_emails: "Экспорт писем",
    feature_export_contacts: "Экспорт контактов",
    feature_help_center: "Доступ к центру помощи",
    feature_community_forum: "Форум сообщества",
    feature_email_support: "Поддержка по почте",
    feature_priority_support: "Приоритетная поддержка",
    feature_response_time: "Время ответа",
    feature_web_app: "Веб-приложение",
    feature_android_app: "Приложение для Android",
    feature_desktop_app: "Настольное приложение",
    feature_browser_extension: "Расширение для браузера",
    feature_caldav: "Aster Calendar",
    feature_labels: "Метки",
    feature_mbox_import: "Импорт MBOX",
    feature_two_factor_auth: "Двухфакторная аутентификация",
    feature_password_protected_folders: "Папки с паролем",
    feature_link_tracking_protection: "Защита от отслеживания ссылок",
    feature_ios_app: "Приложение для iOS",
    feature_imap_smtp: "Доступ к IMAP/SMTP",
    feature_caldav_calendar: "Aster Calendar",
    feature_api_access: "Доступ к API",
    feature_100_emails: "100 писем",
    feature_200_emails: "200 писем",
    feature_500_emails: "500 писем",
    feature_10_seconds: "10 секунд",
    feature_30_seconds: "30 секунд",
    feature_60_seconds: "60 секунд",
    feature_30_days: "30 дней",
    feature_1_year: "1 год",
    feature_48_hours: "48 часов",
    feature_24_hours: "24 часа",
    plan_personal: "Персональный",
    plan_starter: "Стартовый",
    plan_pro: "Профессиональный",
    plan_free: "Бесплатный",
    per_month: "/месяц",
    for_life: "навсегда",
    back_to_plans: "Назад к тарифам",
    compare_all_features: "Сравнить все функции",
    continue_with_plan: "Продолжить с {{plan}}",
    select_your_plan: "Выберите ваш тариф",
    plan_features: "Функции {{plan}}",
    all_plans_include_privacy:
      "Все тарифы включают наши основные функции конфиденциальности и безопасности.",
    upgrade_downgrade_anytime:
      "Вы можете улучшить или понизить тариф в любое время в настройках.",
    features: "Функции",
    protect_folder: "Защитить папку",
    unlock_folder: "Разблокировать папку",
    change_folder_password: "Изменить пароль",
    remove_folder_password: "Удалить пароль",
    folder_password: "Пароль папки",
    set_password: "Установить пароль",
    unlock_button: "Разблокировать",
    update_password_button: "Обновить пароль",
    remove_protection: "Убрать защиту",
    submit: "Отправить",
    enter_strong_password: "Введите надёжный пароль",
    re_enter_password: "Введите пароль повторно",
    keep_saved_password: "Оставьте пустым, чтобы сохранить текущий пароль",
    enter_your_password: "Введите ваш пароль",
    enter_current_password_folder: "Введите текущий пароль",
    enter_new_password_folder: "Введите новый пароль",
    re_enter_new_password: "Введите новый пароль повторно",
    enter_password_to_confirm: "Введите пароль для подтверждения",
    password_min_8: "Используйте не менее 8 символов.",
    passwords_do_not_match_folder: "Пароли не совпадают. Введите их ещё раз.",
    choose_stronger_password:
      "Этот пароль ненадёжный. Используйте более длинный или разнообразный пароль.",
    enter_password_required: "Введите пароль, чтобы продолжить.",
    enter_current_password_required: "Введите текущий пароль.",
    new_password_min_8: "Используйте не менее 8 символов.",
    new_passwords_do_not_match: "Пароли не совпадают. Введите их ещё раз.",
    choose_stronger_new_password:
      "Этот пароль ненадёжный. Используйте более длинный или разнообразный пароль.",
    enter_password_confirm_required: "Введите пароль, чтобы продолжить.",
    no_password_recovery_title: "Этот пароль восстановить нельзя.",
    no_password_recovery_desc:
      "Если вы забудете этот пароль, никто не сможет восстановить доступ к этой папке. Храните его в надёжном месте.",
    folder_protected_desc:
      "Эта папка защищена. Введите пароль для доступа к её содержимому.",
    remove_protection_warning_title: "Снять пароль с этой папки",
    remove_protection_warning_desc:
      "После этого любой, кто вошёл в вашу учётную запись, сможет читать эту папку без отдельного пароля. Убедитесь, что сама учётная запись надёжно защищена.",
    password_strength_label: "Надёжность пароля",
    all_emails_conversations: "Все письма и разговоры",
    drafts_templates: "Черновики и шаблоны",
    custom_folders_labels: "Пользовательские папки и метки",
    contacts_address_book: "Контакты и адресная книга",
    account_preferences_settings: "Настройки и предпочтения аккаунта",
    encryption_keys_security: "Ключи шифрования и данные безопасности",
    delete_confirmation_word: "DELETE",
    type_delete_placeholder: "Введите {word} здесь",
    enter_your_password_placeholder: "Введите ваш пароль",
    macos: "macOS",
    windows_linux: "Windows/Linux",
    font_size_description:
      "Меняет размер текста писем и части текста в приложении. Чтобы увеличить всё, используйте масштабирование в браузере.",
    font_size_reset: "Сбросить",
    font_size_decrease: "Мельче",
    font_size_increase: "Крупнее",
    font_size_description_desktop:
      "Меняет размер текста писем и части текста в приложении. Чтобы увеличить всё, измените параметр «Размер интерфейса» в разделе «Внешний вид».",
    interface_zoom: "Размер интерфейса",
    interface_zoom_description:
      "Увеличивает или уменьшает текст, значки и отступы во всём приложении.",
    interface_zoom_shortcut:
      "Чтобы изменить размер с клавиатуры, нажмите Ctrl+Плюс или Ctrl+Минус. Чтобы вернуть исходный размер, нажмите Ctrl+0.",
    interface_zoom_shortcut_mac:
      "Чтобы изменить размер с клавиатуры, нажмите Command+Плюс или Command+Минус. Чтобы вернуть исходный размер, нажмите Command+0.",
    vision_description: "Настройки для улучшения видимости и контраста",
    color_vision_description:
      "Применить цветовые фильтры для адаптации интерфейса при нарушениях цветового зрения",
    reading_description: "Настроить шрифт и интервалы для удобства чтения",
    motion_layout_description: "Управление анимациями и плотностью интерфейса",
    keyboard_shortcuts_description:
      "Использовать сочетания клавиш для частых действий",
    manage_encryption_description:
      "Управление ключами шифрования и восстановлением аккаунта",
    password_required_title: "Требуется пароль",
    enter_password_view_settings:
      "Введите пароль для просмотра настроек шифрования",
    created_date: "Создано {{date}}",
    export_public_key_label: "Экспортировать открытый ключ",
    export_private_key_label: "Экспортировать закрытый ключ",
    export_private_key_warning:
      "Храните файл в надёжном месте и никому его не передавайте. Любой, у кого он есть, сможет читать вашу почту.",
    export_two_factor_hint:
      "В вашем аккаунте включена двухфакторная аутентификация. Введите текущий код из приложения-аутентификатора, чтобы продолжить.",
    verify_identity_export:
      "Подтвердите свою личность для экспорта закрытого ключа",
    two_fa_code_label: "Код 2FA",
    codes_remaining_count: "Осталось {{remaining}} из {{total}}",
    codes_used_count: "{{used}} использовано",
    running_low_warning:
      "Кодов восстановления осталось мало. Создайте новый набор и сохраните его в надёжном месте.",
    download_pdf: "Скачать PDF",
    regenerate_codes_label: "Перегенерировать коды",
    regenerate_codes_warning:
      "Текущие коды восстановления перестанут работать сразу после создания новых. Сохраните новый набор в надёжном месте, прежде чем закрыть это окно. Введите ",
    end_to_end_encrypted: "Сквозное шифрование",
    all_data_protected:
      "Сохранённая почта шифруется ключами, которые есть только у вас. Aster видит сведения о доставке, такие как адреса и время.",
    pgp_compatible: "Совместимо с PGP",
    pgp_compatible_description:
      "Отправляйте зашифрованные письма любому пользователю PGP.",
    emails_decrypted: "Писем расшифровано",
    last_decryption: "Последняя расшифровка",
    encryption_behavior: "Поведение шифрования",
    control_encryption_description:
      "Управляйте тем, как шифрование применяется к вашим письмам",
    encryption_title: "Шифрование",
    alias_limit_all_used:
      "Вы использовали {{used}} из {{count}} псевдонимов в текущем плане.",
    alias_forwards_description:
      "Создайте новый адрес, который перенаправляет почту во входящие.",
    address_label: "Адрес",
    display_name_sender_note:
      "Отображается как имя отправителя при ответе с этого псевдонима.",
    aliases_description:
      "Создавайте альтернативные адреса электронной почты, которые перенаправляют на ваш основной почтовый ящик. Используйте их для защиты конфиденциальности или организации входящей почты.",
    twin_address_reserved: "Зарезервирован для вас",
    twin_address_available: "Доступен вам",
    twin_address_reserved_multiple:
      "Зарезервирован для вас в {{ count }} доменах",
    twin_address_create: "Создать псевдоним",
    twin_address_dismiss: "Скрыть",
    custom_domain_addresses_note:
      "Вы также можете создавать адреса на ваших подтверждённых пользовательских доменах.",
    alias_taken_try_different:
      "Этот псевдоним уже занят. Попробуйте другое имя.",
    upgrade_plan_more_aliases:
      "Обновите тариф, чтобы создавать больше псевдонимов и получить больше функций.",
    upgrade_plan_more_domains:
      "Обновите тариф, чтобы добавить больше доменов и получить больше функций.",
    custom_domains_not_available: "Пользовательские домены недоступны",
    no_aliases_yet:
      "Дополнительных псевдонимов пока нет. Создайте один для защиты конфиденциальности.",
    no_domains_yet: "Пользовательских доменов пока нет",
    add_first_domain:
      "Добавьте ваш первый пользовательский домен, чтобы начать",
    continue_setup: "Продолжить настройку",
    verified_count: "{{count}}/5 проверено",
    domain_receives_mail_send_pending:
      "Принимает почту. Чтобы отправлять с этого домена, завершите настройку.",
    used_count: "{{current}} / {{max}} использовано",
    domains_usage_tip:
      "Использовано доменов по вашему тарифу: {{current}} из {{max}}.",
    domains_app_what_you_can_do: "Что вы можете сделать",
    domains_app_know_heading: "Полезно знать",
    domains_app_know_middleman_title: "Aster берёт на себя работу с регистратором",
    domains_app_know_middleman_desc:
      "Aster регистрирует ваш домен и управляет им через NameSilo, регистратора с аккредитацией ICANN. Вы работаете только с Aster, и отдельный аккаунт у регистратора вам не нужен.",
    domains_app_know_privacy_title: "Ваши данные остаются конфиденциальными",
    domains_app_know_privacy_desc:
      "Aster не публикует ваши контактные данные в открытом WHOIS, если это разрешает реестр. Некоторые доменные зоны требуют открытых данных, и там Aster не может их скрыть.",
    domains_app_know_accurate_title: "Регистрационные данные должны быть точными",
    domains_app_know_accurate_desc:
      "Правила ICANN требуют точных контактных данных для каждого домена. Домен с ложными данными могут заблокировать.",
    domains_app_know_transfer_title: "Новые домены нельзя перенести в течение 60 дней",
    domains_app_know_transfer_desc:
      "По правилам ICANN после каждой новой регистрации и каждого переноса домен блокируется на 60 дней. После этого его можно перенести к другому регистратору.",
    domains_app_know_renew_title: "Продление сохраняет работу ваших адресов",
    domains_app_know_renew_desc:
      "Вы видите цену продления до оплаты. Если срок действия домена истечёт, его сайт и адреса электронной почты перестанут работать, поэтому включите автоматическое продление или продлевайте домен самостоятельно.",
    domains_app_know_refund_title: "Регистрацию нельзя отменить",
    domains_app_know_refund_desc:
      "Проверьте имя перед оплатой. Если домен станет недоступен до того, как Aster его зарегистрирует, деньги вернутся автоматически.",
    domains_app_info_dns:
      "Записи DNS - это открытые настройки, которые сообщают интернету, куда доставлять вашу почту и как проверить, что её отправили вы. Записи MX отвечают за получение почты. SPF, DKIM и DMARC помогают другим серверам доверять почте с вашего домена.",
    domains_app_info_whois:
      "WHOIS - это открытый каталог, в котором указано, кто зарегистрировал домен. Aster не публикует в нём ваши данные, если это разрешает реестр.",
    domains_app_info_icann:
      "ICANN - это некоммерческая организация, которая устанавливает правила для доменных имён. Их должны соблюдать все регистраторы.",
    domains_app_info_lock:
      "Блокировка регистратора не даёт перенести домен к другому регистратору. ICANN требует её в первые 60 дней после новой регистрации или переноса.",
    domains_app_terms: "Условия использования",
    domains_app_moved_note:
      "Ваши текущие домены автоматически перенесены в Aster Domains. Ничего не изменилось, это новый интерфейс для тех же доменов.",
    domain_action_hide_records: "Скрыть DNS-записи",
    domain_action_manage_dns: "Изменить DNS-записи",
    domain_action_registration: "Продление и регистрация",
    domains_app_process_heading: "Как это работает",
    domains_app_step_choose_title: "Choose a domain",
    domains_app_step_choose_desc:
      "Найдите имя, перенесите домен или подключите свой.",
    domains_app_step_register_title: "Оплатите и зарегистрируйте",
    domains_app_step_register_desc:
      "Aster registers it for you, with no separate registrar account.",
    domains_app_step_dns_title: "Настройте DNS",
    domains_app_step_dns_desc: "Aster добавляет и проверяет ваши почтовые записи.",
    domains_app_step_address_title: "Добавьте адреса",
    domains_app_step_address_desc:
      "Создайте адреса на домене и используйте их в Aster Mail.",
    domains_app_step_renew_title: "Renew",
    domains_app_step_renew_desc:
      "Сначала посмотрите цену, а затем включите автоматическое продление.",
    domains_app_title: "Aster Domains",
    domains_app_intro:
      "Регистрируйте домены, управляйте DNS и держите всё в Aster как у своего DNS-провайдера.",
    domains_app_register_title: "Регистрируйте новые домены",
    domains_app_register_desc:
      "Найдите домен и купите его. Aster настроит почтовые записи DNS за вас.",
    domains_app_transfer_title: "Переносите домены",
    domains_app_transfer_desc:
      "Перенесите в Aster домен, который у вас уже есть, и управляйте им в одном месте.",
    domains_app_dns_title: "Управляйте DNS",
    domains_app_dns_desc:
      "Изменяйте записи, проверяйте настройку почты и управляйте продлением, не покидая Aster.",
    domains_app_connect_title: "Подключите свой домен",
    domains_app_connect_desc:
      "Оставьте своего регистратора и используйте домен с адресами Aster Mail.",
    domains_app_more_note:
      "Мы можем добавить в Aster Domains новые сервисы, и некоторые из них могут быть бесплатными с аккаунтом Aster.",
    domains_app_open: "Открыть Aster Domains",
    domains_app_path_heading: "Какой вариант вам подходит?",
    domains_app_path_own_title: "У меня уже есть домен",
    domains_app_path_own_desc:
      "Оставьте его у текущего регистратора. Aster покажет записи DNS, которые нужно там добавить, а затем проверит их за вас.",
    domains_app_manage_cta: "Управлять моими доменами",
    domains_app_path_own_cta: "Добавить мой домен",
    domains_app_path_buy_title: "I need a domain",
    domains_app_path_buy_desc:
      "Найдите имя и купите его в Aster. Мы настроим все записи DNS за вас, поэтому ничего не нужно копировать.",
    domains_app_path_buy_cta: "Buy a domain",
    domains_app_learn_more: "Подробнее",
    app_version_tip:
      "Это номер вашей текущей версии. Он показывает, какой выпуск {{product}} вы используете. Указывайте его при обращении в поддержку, чтобы мы могли связать ваше сообщение с нужным выпуском, и проверяйте в настройках, доступно ли обновление.",
    alias_usage_remaining: "В вашем плане осталось {{count}} псевдонимов",
    alias_usage_remaining_one: "В вашем плане остался {{count}} псевдоним",
    alias_usage_remaining_other: "В вашем плане осталось {{count}} псевдонимов",
    alias_cap_upsell_benefit:
      "{{plan}} даёт {{aliases}} псевдонимов за {{price}} в месяц.",
    alias_cap_upsell_benefit_unlimited:
      "{{plan}} даёт неограниченные псевдонимы за {{price}} в месяц.",
    alias_cap_upsell_alternative:
      "{{plan}} снимает ограничение на псевдонимы, если нужно больше.",
    alias_cap_upsell_title: "Получите больше псевдонимов",
    alias_cap_upsell_cta: "Перейти на {{plan}}",
    special_offer_button: "Спецпредложение",
    special_offer_title: "Приватная почта за полцены",
    special_offer_subtitle: "Скидка 50% на первые 12 месяцев",
    special_offer_terms: "Скидка {{percent}}% на первые {{months}} мес.",
    special_offer_price_period: "в месяц",
    special_offer_save_badge: "Экономия {{percent}}%",
    special_offer_unavailable:
      "Это предложение больше не действует. Вы можете перейти на план по обычной цене.",
    special_offer_checkout_error:
      "Не удалось начать оплату. Попробуйте ещё раз.",
    special_offer_was_price: "Было {{price}} в месяц",
    special_offer_original_price: "Обычная цена: {{price}}",
    special_offer_cta: "Получить скидку {{percent}}%",
    special_offer_feature_aliases: "Неограниченные псевдонимы",
    special_offer_feature_vanguard: "Усиленная защита с Vanguard",
    special_offer_feature_storage: "500 ГБ зашифрованного хранилища",
    special_offer_why_body:
      "Aster является независимой компанией с небольшой командой, и ваша поддержка очень много для нас значит. Подписки поддерживают работу сервиса и позволяют нам каждый день бережно развивать Aster, а с этим предложением начать проще.",
    special_offer_why_label: "Почему это предложение?",
    special_offer_feature_vanguard_body:
      "Блокировка приложения и расширенная защита конфиденциальности.",
    special_offer_feature_domains_body:
      "Отправляйте письма с адресов на своих доменах.",
    special_offer_feature_domains: "До 30 собственных доменов",
    special_offer_feature_storage_body: "Места хватит на годы писем и файлов.",
    special_offer_feature_aliases_body: "Отдельный адрес для каждого сайта.",
    special_offer_fine_print:
      "Первые {{months}} месяцев вы платите {{offer_price}} в месяц. Затем тариф продлевается за {{price}} в месяц, пока вы не отмените его в Настройках.",
    special_offer_dismiss: "Больше не показывать это предложение",
    special_offer_dismissed_toast: "Мы больше это не покажем.",
    special_offer_success_title: "Спасибо. Теперь у вас Nova.",
    special_offer_success_body:
      "Спасибо за подписку. Ваша поддержка очень много для нас значит.",
    special_offer_hero_duration: "на {{months}} месяцев",
    special_offer_price_period_year: "в год",
    special_offer_hero_duration_year: "на первый год",
    special_offer_fine_print_year:
      "За первый год вы платите {{offer_price}}. Затем тариф продлевается за {{price}} в год, пока вы не отмените его в Настройках.",
    special_offer_billing_period: "Период оплаты",
    special_offer_black_friday_title:
      "Чёрная пятница: скидка {{percent}}% на {{months}} месяцев",
    special_offer_black_friday_body:
      "Выберите любой годовой тариф или любой месячный тариф, кроме Star, со скидкой {{percent}}% на первые {{months}} месяцев.",
    holiday_offer_hero_off: "СКИДКА",
    holiday_offer_hero_first_months: "на первые {{months}} мес.",
    holiday_offer_title:
      "Праздничное предложение: скидка {{percent}}% на {{months}} мес.",
    holiday_offer_body:
      "Получите скидку {{percent}}% на первые {{months}} мес. любого годового тарифа или любого месячного тарифа, кроме Star.",
    holiday_offer_mode_label: "Для кого предложение",
    holiday_offer_for_me: "Для себя",
    holiday_offer_as_gift: "В подарок",
    holiday_gift_choose_plan: "Выберите тариф для подарка",
    holiday_gift_for_term: "на {{term}}",
    gift_term_1_month: "1 месяц",
    gift_term_3_months: "3 месяца",
    gift_term_6_months: "6 месяцев",
    gift_term_1_year: "1 год",
    gift_length_label: "Срок подарка",
    gift_star_min_term: "Доступно от 3 месяцев",
    gift_button_hide: "Скрыть кнопку подарка",
    gift_button_dont_show: "Больше не показывать кнопку подарка",
    gift_button_hidden_toast: "Кнопка подарка скрыта.",
    gift_error_limit_reached:
      "Вы купили максимальное число подарков по этому предложению.",
    gift_error_checkouts_open:
      "У вас несколько незавершенных покупок подарков. Повторите попытку позже.",
    gift_error_unavailable: "Подарки сейчас недоступны.",
    gift_error_already_redeemed: "Этот подарок уже активирован.",
    gift_error_void: "Этот подарок больше не действителен.",
    gift_error_not_found:
      "Ссылка на подарок недействительна. Убедитесь, что вы скопировали ссылку полностью.",
    gift_error_own_purchase:
      "Нельзя активировать подарок, который вы купили. Отправьте ссылку получателю.",
    gift_error_recipient_has_plan:
      "У этого аккаунта уже есть платный тариф. Чтобы использовать подарок, войдите в аккаунт с бесплатным тарифом.",
    gift_error_generic: "Что-то пошло не так. Повторите попытку.",
    gift_status_ready: "Готов к отправке",
    gift_status_redeemed: "Активирован",
    gift_status_void: "Недействителен",
    gift_link_copied: "Ссылка на подарок скопирована",
    gift_row_title: "{{plan}} на {{term}}",
    gift_copy_link: "Копировать ссылку",
    gift_buy_unavailable: "Подарки сейчас не продаются.",
    gift_purchase_received:
      "Спасибо за покупку. Ссылка на подарок скоро появится здесь.",
    gift_purchase_cancelled: "Оплата отменена. Деньги не списаны.",
    gift_back_to_mail: "Назад в Mail",
    gift_page_title: "Подарки",
    gift_page_body:
      "Отправьте каждую ссылку тому, для кого она предназначена. Чтобы активировать подарок, получатель входит в аккаунт или создает его.",
    gift_pending:
      "Платеж подтверждается. Ссылка на подарок скоро появится здесь.",
    gift_buy_title: "Сделать подарок",
    gift_redeem_unavailable_title: "Этот подарок недоступен",
    gift_redeemed_title: "Теперь у вас {{plan}}",
    gift_redeemed_body: "Подарок действует {{term}}.",
    gift_open_mail: "Открыть Aster Mail",
    gift_redeem_title: "Вам подарили Aster {{plan}}",
    gift_redeem_body:
      "Вам подарили {{term}} Aster {{plan}}. Чтобы активировать подарок, войдите в аккаунт на бесплатном тарифе.",
    gift_redeem_cta: "Активировать подарок",
    gift_redeem_fine_print:
      "Подарок применяется к аккаунту, в который вы вошли.",
    gift_create_account: "Создать аккаунт",
    gift_sign_in: "Войти",
    gift_billing_entry_title: "Подарите Aster",
    gift_billing_entry_body:
      "Купите Aster для другого человека и отправьте ему ссылку для активации.",
    gift_billing_entry_cta: "Сделать подарок",
    gift_hero_line: "Подарите Aster на {{percent}}% дешевле",
    gift_modal_title: "Подарите Aster",
    gift_page_headline: "Подарите Aster на {{percent}}% дешевле",
    gift_recipient_benefit:
      "Получатель получит приватную зашифрованную почту и календарь без рекламы.",
    gift_offer_ends_on: "Предложение действует до {{date}}",
    gift_features_title: "Что входит в {{plan}}",
    gift_cta_full: "Подарить {{plan}} на {{term}} за {{price}}",
    gift_how_it_works: "Одна оплата. Подарок не продлевается.",
    gift_page_lead:
      "Подарите другу или близкому личную почту и личный календарь под защитой сквозного шифрования. Выберите тариф и срок, оплатите один раз и отправьте ссылку на подарок. У Aster нет рекламы и инвесторов, поэтому каждый подарок помогает развивать сервис дальше.",
    gift_history_title: "Ваши подарки",
    special_offer_ends_in: "Заканчивается через {{time}}",
    special_offer_not_on_star_monthly: "Недоступно для месячного тарифа Star",
    special_offer_renews_at:
      "Продлевается по цене {{price}} через {{months}} месяцев",
    special_offer_prices_in_usd:
      "Цены указаны в долларах США (USD), в этой валюте происходит оплата.",
    special_offer_success_title_plan: "Спасибо. Теперь у вас {{plan}}.",
    special_offer_choose_plan: "Выберите тариф",
    plan_billing_terms:
      "Подписки продлеваются автоматически по стандартной цене, пока вы их не отмените. Отменить можно в любой момент в Настройках.",
    upgrade_offer_note: "Скидка {{percent}}% применяется при оплате.",
    dns_records_for_domain: "DNS-записи для этого домена:",
    add_dns_records_description:
      "Добавьте эти DNS-записи у вашего регистратора доменов для подтверждения владения и включения электронной почты:",
    domains_description:
      "Добавьте свой домен, чтобы создавать адреса и отправлять почту с вашего домена. Проверенные домены появляются в выборе домена для псевдонимов.",
    domains_page_description:
      "Используйте свой домен с Aster Mail. Добавьте домен, которым уже владеете, или купите новый, и Aster Mail настроит DNS за вас. Проверенные домены появляются в выборе домена для псевдонимов.",
    domains_yours_title: "Ваши домены",
    domains_empty_desc:
      "С собственным доменом ваш адрес может выглядеть так: name@example.com.",
    domains_choice_own_desc:
      "Оставьте его там, где купили. Aster шаг за шагом покажет, что изменить.",
    domains_choice_buy_desc:
      "Найдите имя и купите его здесь. Aster настроит домен за вас.",
    domains_add_title: "Добавить ещё один домен",
    domains_status_ready: "Готов к использованию",
    domains_status_setup: "Настройка не завершена",
    domains_status_checking: "Проверяем настройку",
    domains_status_attention:
      "Требует внимания. Не хватает некоторых записей DNS.",
    domains_status_suspended:
      "Приостановлен. Чтобы восстановить его, обратитесь в поддержку.",
    domains_load_failed:
      "Не удалось загрузить ваши домены. Они по-прежнему в вашем аккаунте.",
    add_or_buy_domain: "Добавить или купить домен",
    add_domain_you_own: "Добавить свой домен",
    buy_new_domain: "Купить новый домен",
    search_domains_placeholder: "Поиск по вашим доменам",
    no_matching_domains: "Нет доменов, соответствующих вашему запросу.",
    domains_send_receive_description:
      "Добавьте свой домен для отправки и получения электронной почты. Вам потребуется доступ к настройкам DNS вашего домена для завершения проверки.",
    verification_failed_retry: "Проверка не удалась. Попробуйте снова.",
    dns_propagation_close_note:
      "Распространение DNS-изменений может занять до 48 часов. Вы можете закрыть этот мастер и проверить позже.",
    configure_dns_description:
      "Следуйте каждому шагу для настройки вашего домена. Aster проверяет записи напрямую через DNS.",
    domain_input_description:
      "Введите имя вашего домена. После добавления Aster поможет пошагово настроить DNS.",
    domain_limit_all_used:
      "Вы использовали все {{count}} доменов на вашем текущем тарифе.",
    domain_limit_all_used_one:
      "Ваш текущий план включает 1 домен, и вы уже его используете.",
    domain_without_www_note: "Введите домен без www или https://",
    catch_all_label: "Перехват всех",
    bimi_adj_added_title: "Добавлен заголовок.",
    bimi_adj_converted_inline_styles:
      "Встроенные стили преобразованы в атрибуты.",
    bimi_adj_derived_view_box: "Добавлен viewBox.",
    bimi_adj_removed_doctype: "Удалено объявление типа документа.",
    bimi_adj_removed_editor_data: "Удалены данные редактора.",
    bimi_adj_removed_metadata: "Удалены метаданные.",
    bimi_adj_removed_position: "Удалено смещение позиции.",
    bimi_adj_removed_size: "Удалены фиксированные ширина и высота.",
    bimi_adj_removed_unsupported_attributes:
      "Удалены неподдерживаемые атрибуты.",
    bimi_adj_set_tiny_ps_profile: "Для SVG задан профиль Tiny PS.",
    bimi_adjustments_title:
      "Aster изменил ваш файл, чтобы он соответствовал требованиям:",
    bimi_auto_checking:
      "Пока эта страница открыта, Aster автоматически проверяет запись.",
    bimi_check_again: "Проверить снова",
    bimi_checking: "Проверка",
    bimi_choose_file: "Выбрать файл",
    bimi_dmarc_invalid:
      "Не удается прочитать запись DMARC. Замените ее допустимой записью.",
    bimi_dmarc_missing: "Добавьте запись DMARC с p=quarantine или p=reject.",
    bimi_dmarc_not_enforced:
      "Измените политику DMARC на p=quarantine или p=reject.",
    bimi_dmarc_organization_not_enforced:
      "Политика DMARC родительского домена тоже должна иметь значение quarantine или reject.",
    bimi_dmarc_partial:
      "Удалите тег pct из записи DMARC или задайте для него значение 100.",
    bimi_dmarc_ready: "Ваша политика DMARC: quarantine или reject.",
    bimi_dmarc_subdomain_policy_none:
      "Измените тег sp в записи DMARC на quarantine или reject.",
    bimi_drop_here: "Перетащите сюда логотип в формате SVG.",
    bimi_err_doctype_entities:
      "В файле объявлены пользовательские сущности, что не допускается.",
    bimi_err_empty: "Изображение пустое.",
    bimi_err_external_reference:
      "Файл ссылается на внешний ресурс, что не допускается.",
    bimi_err_invalid_reference: "Файл содержит неработающую внутреннюю ссылку.",
    bimi_err_invalid_value: "Файл содержит недопустимое значение атрибута.",
    bimi_err_malformed: "Файл не является допустимым SVG.",
    bimi_err_missing_view_box:
      "У изображения нет viewBox. Экспортируйте его с viewBox.",
    bimi_err_not_square:
      "Логотип не квадратный. Сделайте ширину и высоту одинаковыми.",
    bimi_err_not_svg: "Файл не является изображением SVG.",
    bimi_err_not_utf8: "Файл не является текстовым файлом SVG.",
    bimi_err_raster_image:
      "Файл содержит встроенное растровое изображение. Используйте только векторные фигуры.",
    bimi_err_script_content: "Файл содержит скрипт, что не допускается.",
    bimi_err_text_not_outlined:
      "Логотип содержит текст. Перед экспортом преобразуйте текст в кривые.",
    bimi_err_too_complex:
      "Изображение слишком сложное. Упростите его и экспортируйте снова.",
    bimi_err_too_large: "Файл слишком большой.",
    bimi_err_unsupported_element: "Файл содержит недопустимые элементы.",
    bimi_err_unsupported_style:
      "В файле используются недопустимые стили или эффекты, например фильтры, маски или таблицы стилей.",
    bimi_error_domain_not_active:
      "Завершите настройку этого домена, прежде чем публиковать логотип.",
    bimi_error_file_too_large: "Размер файла превышает 64 KB.",
    bimi_error_logo_required: "Загрузите логотип перед публикацией.",
    bimi_error_not_svg_file: "Выберите файл SVG.",
    bimi_error_throttled: "Подождите немного и повторите попытку.",
    bimi_errors_title: "Этот файл нельзя использовать как логотип бренда:",
    bimi_last_checked: "Последняя проверка: {time}",
    bimi_logo_public_note:
      "Ваш логотип общедоступен. Его увидит любой, кто получит от вас письмо.",
    bimi_logo_ready: "Ваш логотип соответствует требованиям.",
    bimi_managed_note:
      "Ваш домен куплен через Aster, поэтому запись DNS добавляется автоматически.",
    bimi_preview_alt: "Предпросмотр логотипа бренда",
    bimi_preview_dark: "Тёмная",
    bimi_preview_inbox_subject: "Наши последние новости",
    bimi_preview_inbox_title: "Как это выглядит во входящих",
    bimi_preview_light: "Светлая",
    bimi_publish: "Опубликовать логотип",
    bimi_publishing: "Публикация",
    bimi_record_conflict:
      "Для этого домена существует другая запись BIMI. Удалите ее, чтобы осталась только эта запись.",
    bimi_record_external:
      "Существующая запись BIMI указывает на другой хост. Замените ее этой записью, чтобы использовать размещение в Aster.",
    bimi_record_host: "Хост",
    bimi_record_missing:
      "Запись пока не видна. Применение изменений DNS может занять до 48 часов.",
    bimi_record_removed:
      "Aster больше не находит эту запись. Добавьте её снова у своего DNS-провайдера.",
    bimi_record_published: "Запись опубликована.",
    bimi_record_title: "Добавьте эту запись у своего DNS-провайдера",
    bimi_record_type: "Тип",
    bimi_copy_field: "Копировать {field}",
    bimi_record_value: "Значение",
    bimi_replace_logo: "Заменить логотип",
    bimi_req_auth_fail:
      "Сначала подтвердите записи SPF и DKIM для этого домена.",
    bimi_req_auth_ok: "SPF и DKIM проверены.",
    bimi_req_auth_title: "Аутентификация почты",
    bimi_req_dmarc_title: "Применение DMARC",
    bimi_req_not_checked: "Еще не проверено.",
    bimi_requirements_title: "Требования",
    bimi_row_attention:
      "Логотип опубликован, но одно из требований больше не выполняется.",
    bimi_row_draft:
      "Логотип готов. Опубликуйте его, чтобы начать использовать.",
    bimi_row_external:
      "У этого домена есть запись BIMI, которая указывает на другой хост.",
    bimi_row_inactive:
      "Завершите настройку этого домена, чтобы добавить логотип бренда.",
    bimi_row_live: "Логотип опубликован.",
    bimi_row_off:
      "Показывайте свой логотип рядом с письмами в почтовых ящиках, которые поддерживают логотипы брендов.",
    bimi_row_pending: "Добавьте запись DNS, а затем проверьте снова.",
    bimi_row_pending_managed:
      "Ваша запись DNS публикуется. Это может занять несколько минут.",
    bimi_rule_safe: "Без скриптов и внешних ссылок",
    bimi_rule_size: "Не более 32 КБ после оптимизации в Aster",
    bimi_rule_square: "Квадрат с одинаковой шириной и высотой",
    bimi_rule_svg: "Файл SVG",
    bimi_rule_vector: "Только векторные фигуры, текст преобразован в кривые",
    bimi_rules_title: "Требования к файлу",
    bimi_set_up: "Настроить",
    bimi_state_attention: "Требует внимания",
    bimi_state_draft: "Не опубликован",
    bimi_state_external: "Управляется извне",
    bimi_state_live: "Активен",
    bimi_state_pending: "Ожидание DNS",
    bimi_step_logo: "Логотип",
    bimi_step_of: "Шаг {current} из {total}",
    bimi_step_publish: "Публикация",
    bimi_title: "Логотип бренда",
    mta_sts_title: "MTA-STS",
    mta_sts_set_up: "Настроить",
    mta_sts_state_locked: "Платные тарифы",
    mta_sts_state_retiring: "Отключается",
    mta_sts_state_pending_dns: "Ожидание DNS",
    mta_sts_state_pending_certificate: "Выпуск сертификата",
    mta_sts_state_live: "Работает",
    mta_sts_state_attention: "Требует внимания",
    mta_sts_row_off:
      "Требовать шифрованные соединения для почты, отправляемой на этот домен.",
    mta_sts_row_locked:
      "Размещенный MTA-STS доступен в тарифах Nova, Supernova, Duo и Family.",
    mta_sts_row_retiring:
      "Ваша политика отключается. Отправители перестанут требовать шифрование, когда истечет срок их кешированной копии.",
    mta_sts_row_pending_dns:
      "Добавьте DNS-записи, указанные в настройках MTA-STS.",
    mta_sts_row_pending_dns_managed:
      "Aster добавляет DNS-записи за вас. Это может занять несколько минут.",
    mta_sts_row_pending_certificate:
      "Ваши DNS-записи на месте. Aster выпускает сертификат.",
    mta_sts_row_live:
      "Отправители могут найти вашу политику и использовать ее.",
    mta_sts_row_attention:
      "Что-то изменилось. Откройте настройки MTA-STS, чтобы проверить.",
    mta_sts_row_inactive:
      "Чтобы настроить MTA-STS, сначала подтвердите этот домен.",
    mta_sts_attention_plan:
      "Ваш тариф не включает размещенный MTA-STS. Чтобы сохранить политику, перейдите на другой тариф.",
    mta_sts_attention_domain:
      "Этот домен не подтвержден, поэтому Aster не публикует вашу политику. Чтобы снова опубликовать ее, подтвердите домен.",
    mta_sts_attention_certificate:
      "Aster не удалось выпустить сертификат для хоста политики. Убедитесь, что запись CNAME совпадает с указанным значением, и проверьте снова.",
    mta_sts_attention_records:
      "Одна или несколько DNS-записей отсутствуют или не совпадают. Обновите их в соответствии с указанными значениями.",
    mta_sts_record_policy_host: "Хост политики",
    mta_sts_record_policy_id: "ID политики",
    mta_sts_record_tls_reporting: "Отчеты TLS",
    mta_sts_record_optional: "Необязательно",
    mta_sts_status_ok: "Найдена",
    mta_sts_status_missing: "Пока не найдена",
    mta_sts_status_wrong: "Не совпадает",
    mta_sts_status_stale: "Старый ID",
    mta_sts_status_multiple: "Несколько записей",
    mta_sts_error_throttled:
      "Вы вносите изменения слишком часто. Подождите несколько минут и повторите попытку.",
    mta_sts_error_registrar:
      "Aster не удалось обновить DNS-записи у вашего регистратора. Повторите попытку позже.",
    mta_sts_error_record_conflict:
      "У этого домена уже есть другая запись MTA-STS. Удалите ее и повторите попытку.",
    mta_sts_error_domain_in_use:
      "MTA-STS для этого домена уже настроен в другом аккаунте.",
    mta_sts_error_capacity:
      "Сейчас Aster не может настраивать новые политики MTA-STS. Повторите попытку позже.",
    mta_sts_error_not_verified:
      "Подтвердите этот домен, прежде чем включать MTA-STS.",
    mta_sts_error_unsupported:
      "Этот домен не может использовать размещенный MTA-STS.",
    mta_sts_error_not_enabled: "MTA-STS не включен для этого домена.",
    mta_sts_locked_description:
      "Размещенный MTA-STS указывает другим почтовым серверам доставлять почту на ваш домен только через шифрованные соединения. Он доступен в тарифах Nova, Supernova, Duo и Family.",
    mta_sts_intro:
      "MTA-STS указывает другим почтовым серверам доставлять почту на ваш домен только через шифрованные и проверенные соединения. Aster размещает файл политики и его сертификат за вас.",
    mta_sts_mode_label: "Режим",
    mta_sts_mode_testing: "Тестирование",
    mta_sts_mode_testing_description:
      "Отправители сообщают о проблемах с соединением, но все равно доставляют почту, если безопасное соединение не удалось. Начните с этого режима.",
    mta_sts_mode_enforce: "Принудительный",
    mta_sts_mode_enforce_description:
      "Отправители не доставляют почту, если не могут установить безопасное соединение.",
    mta_sts_turn_on: "Включить",
    mta_sts_turning_on: "Включение",
    mta_sts_save_mode: "Сохранить режим",
    mta_sts_records_title: "DNS-записи",
    mta_sts_records_description:
      "Добавьте эти записи у вашего DNS-провайдера. Aster проверяет их автоматически.",
    mta_sts_records_managed:
      "Aster управляет DNS этого домена и добавляет эти записи за вас.",
    mta_sts_tls_reporting_description:
      "Запись для отчетов TLS необязательна. Она просит отправителей сообщать Aster о проблемах с соединением.",
    mta_sts_certificate_pending:
      "Aster выпускает сертификат для хоста политики. Обычно это занимает несколько минут.",
    mta_sts_live_message: "Ваша политика опубликована по адресу {url}.",
    mta_sts_policy_preview: "Файл политики",
    mta_sts_retiring_message:
      "MTA-STS отключается. До {date} отправители получают политику с режимом none, затем Aster прекращает ее публикацию. Чтобы сохранить MTA-STS, включите его снова.",
    mta_sts_turn_off: "Отключить MTA-STS",
    mta_sts_turn_off_description:
      "Отправители перестанут требовать шифрованные соединения, когда истечет срок их кешированной политики.",
    mta_sts_turn_off_title: "Отключить MTA-STS?",
    mta_sts_turn_off_body:
      "Aster в течение 8 дней публикует политику с режимом none, чтобы отправители обновили кешированную копию, а затем прекращает ее публикацию. После этого можно удалить DNS-записи.",
    mta_sts_turn_off_confirm: "Отключить",
    mta_sts_check_again: "Проверить снова",
    mta_sts_checking: "Проверка",
    mta_sts_last_checked: "Последняя проверка: {date}",
    mta_sts_plan_feature: "Размещенный MTA-STS",
    mta_sts_plan_feature_description:
      "Aster размещает политику MTA-STS для ваших собственных доменов, чтобы отправители доставляли вам почту только через шифрованные соединения.",
    bimi_turn_off: "Выключить",
    bimi_turn_off_body:
      "Размещение логотипа сразу прекратится, и вместо него в почтовых ящиках будет показываться значок по умолчанию.",
    bimi_turn_off_confirm: "Выключить",
    bimi_turn_off_description: "Логотип перестанет отображаться во входящих.",
    bimi_turn_off_remove_record:
      "Удалите запись TXT default._bimi у своего DNS-провайдера.",
    bimi_turn_off_title: "Выключить логотип бренда?",
    bimi_uploading: "Загрузка",
    bimi_verified_mark_note:
      "Некоторые почтовые сервисы показывают логотипы брендов только для доменов с сертификатом проверенного знака (VMC).",
    catch_all_description:
      "Получать письма, отправленные на любой адрес этого домена",
    set_host_root:
      "Укажите в качестве хоста @. Не вводите имя домена, потому что провайдер добавляет его автоматически.",
    use_exact_host:
      "Используйте точный хост/имя, указанное ниже (включает префикс селектора)",
    verification_description:
      "Подтвердите владение доменом, добавив запись TXT. Это обязательно, прежде чем другие записи будут проверены.",
    mx_description:
      "Направьте входящую почту на серверы Aster. Без этой записи вы не сможете получать письма на вашем пользовательском домене.",
    spf_description:
      "Разрешите Aster отправлять письма от имени вашего домена. Это предотвращает попадание ваших писем в спам.",
    dkim_description:
      "Добавьте криптографическую подпись для подтверждения подлинности писем с вашего домена и их целостности.",
    dmarc_description:
      "Определите, как принимающие серверы должны обрабатывать письма, не прошедшие проверку SPF или DKIM. Это защищает ваш домен от подделки.",
    verification_help:
      "У большинства регистраторов есть раздел DNS или «Редактор зон». Найдите параметры «Добавить запись» или «Управление DNS». Выберите TXT как тип записи.",
    mx_help:
      "Записи MX сообщают другим почтовым серверам, куда доставлять почту для вашего домена. Номер приоритета задаёт порядок обращения к серверам: сначала серверы с меньшим номером.",
    spf_help:
      "Записи SPF это записи TXT, которые указывают, какие почтовые серверы уполномочены отправлять почту от вашего домена. Для одного домена должна быть только одна запись SPF.",
    dkim_help:
      "DKIM использует криптографические подписи Ed25519. Каждое письмо, отправленное через Aster, будет подписано закрытым ключом, а принимающие серверы проверят подпись с помощью этого открытого ключа в вашем DNS.",
    dmarc_help:
      "DMARC основывается на SPF и DKIM, чтобы дать вам контроль над обработкой неаутентифицированных писем. Политика «quarantine» указывает получателям помечать подозрительные письма как спам.",
    host_required: "Введите хост {{label}}.",
    host_invalid_characters:
      "Имя сервера {{label}} содержит недопустимые символы. Введите только имя хоста, например mail.example.com.",
    host_private_address:
      "Укажите публичный почтовый сервер, а не локальный или приватный адрес. Используйте публичное имя хоста, выданное провайдером.",
    incoming_server_invalid:
      "Это недопустимый адрес сервера. Введите только имя хоста, например imap.example.com.",
    incoming_port_error: "Введите номер порта от 1 до 65535.",
    incoming_mail_server: "Сервер входящей почты",
    smtp_server: "SMTP-сервер",
    smtp_server_required: "Введите хост SMTP-сервера.",
    smtp_server_invalid:
      "Это недопустимый исходящий сервер. Введите только имя хоста, например smtp.example.com.",
    smtp_private_address_error:
      "Укажите публичный почтовый сервер, а не локальный или приватный адрес. Используйте публичное имя хоста, выданное провайдером.",
    smtp_port_error: "Введите номер порта от 1 до 65535.",
    smtp_username_required: "Введите имя пользователя SMTP.",
    smtp_password_required: "Введите пароль SMTP.",
    label_color_invalid: "Этот цвет недоступен. Выберите цвет из палитры.",
    smtp_test_failed:
      "Проверка исходящего сервера не удалась. Проверьте сервер, порт и пароль ниже.",
    deleted_emails_count: "Удалено {{count}} письм(о/а)",
    edit_external_account_description:
      "Обновите настройки внешнего аккаунта. Чтобы изменить учётные данные, введите их заново.",
    add_external_account_description:
      "Подключите внешний аккаунт POP3 или IMAP для импорта писем.",
    account_info: "Информация об аккаунте",
    incoming_mail: "Входящая почта",
    protocol: "Протокол",
    server_host: "Хост сервера",
    port: "Порт",
    username: "Имя пользователя",
    use_tls: "Использовать TLS",
    outgoing_mail_smtp: "Исходящая почта (SMTP)",
    same_as_incoming: "Как для входящей",
    smtp_server_host: "Хост SMTP-сервера",
    smtp_username: "Имя пользователя SMTP",
    smtp_password: "Пароль SMTP",
    label: "Метка",
    label_name: "Название метки",
    label_color: "Цвет метки",
    label_name_placeholder: "например, Рабочая почта",
    sync_settings: "Настройки синхронизации",
    sync_frequency: "Частота синхронизации",
    imap_folders: "Папки IMAP",
    fetch_folders: "Получить папки",
    msgs: "сообщ.",
    new: "новых",
    showing_folders: "Показано {{shown}} из {{total}} папок",
    no_folders_found: "Папки не найдены.",
    advanced_settings: "Расширенные настройки",
    tls_method: "Метод TLS",
    connection_timeout: "Тайм-аут подключения (секунды)",
    import_existing_mail: "Импортировать существующие письма",
    import_existing_mail_off:
      "Будут получены только письма, пришедшие после добавления аккаунта.",
    import_existing_mail_on:
      "Письма, которые уже есть в аккаунте, тоже будут импортированы.",
    test_connection: "Проверить подключение",
    test_smtp: "Проверить SMTP",
    syncing: "Синхронизация...",
    syncing_progress: "Синхронизация ({{processed}}/{{total}})",
    fetching_emails: "Получение писем...",
    sync_failed:
      "Синхронизация не завершилась. Aster Mail автоматически повторит попытку, а ваша почта с каждой стороны в безопасности.",
    not_synced: "Не синхронизировано",
    sync_failed_detail:
      "Последняя синхронизация в {{time}} не завершилась. Попробуйте снова или проверьте пароль учётной записи.",
    external_accounts: "Внешние аккаунты",
    external_accounts_description:
      "Подключите внешние почтовые аккаунты для импорта и отправки писем от других провайдеров.",
    add_account: "Добавить аккаунт",
    remove_account: "Удалить аккаунт",
    no_external_accounts: "Нет внешних аккаунтов",
    no_external_accounts_description:
      "Подключите внешний почтовый аккаунт для импорта и отправки писем от других провайдеров",
    external_account_count: "{{count}} внешний(-их) аккаунт(ов)",
    external_account_health_summary: "Состояние синхронизации",
    external_account_health_ok: "Работают",
    external_account_health_failing: "Ошибки",
    external_account_health_reauth: "Нужен вход",
    email_count: "{{count}} письм(о/а)",
    purge_confirm_message:
      "Это навсегда удалит все {{count}} импортированных письм(о/а) из {{email}}. Это действие нельзя отменить.",
    this_account: "этого аккаунта",
    storage_limit_reached: "Достигнут лимит хранилища",
    auto_forward_title: "Автопереадресация",
    forwarding_conditions_newer:
      "Правило использует фильтры, которые эта версия приложения не поддерживает. Чтобы изменить фильтры, перезагрузите или обновите приложение.",
    forwarding_conditions_unreadable:
      "Не удается прочитать эти условия, поэтому правило не пересылает письма. Измените или удалите правило.",
    forwarding_unreadable_badge: "Не пересылает",
    forwarding_addresses_changed:
      "Это правило также пересылает письма на адреса, которые здесь не показаны. Перезагрузите приложение и снова измените правило.",
    forwarding_failed_badge: "Не доставляется",
    forwarding_failed_encryption:
      "Включена настройка Требовать шифрование, но у {{ address }} нет PGP-ключа, поэтому письма не пересылаются. Отключите Требовать шифрование в настройках шифрования или добавьте открытый ключ получателя.",
    forwarding_failed_generic:
      "Последняя пересылка на {{ address }} не удалась: {{ error }}",
    forwarding_failed_count: "Непересланных писем: {{ count }}",
    forwarding_pending_verification: "Ожидает подтверждения",
    resend_verification_email: "Отправить письмо подтверждения ещё раз",
    forwarding_awaiting_verification:
      "Введите код, отправленный на {{ addresses }}, чтобы начать пересылку.",
    forwarding_verification_sent:
      "Письмо для подтверждения отправлено на {{ address }}. Пересылка начнётся после подтверждения.",
    forwarding_verification_resent:
      "Письмо для подтверждения повторно отправлено на {{ address }}",
    forwarding_confirmed_success:
      "Адрес подтверждён. Пересылка теперь активна.",
    forwarding_confirmed_failed:
      "Эта ссылка подтверждения недействительна или устарела. Отправьте новую из правила.",
    forwarding_enter_code: "Код подтверждения для {{ address }}",
    forwarding_code_placeholder: "Код из 8 цифр",
    forwarding_confirm_code: "Подтвердить",
    forwarding_resend_code: "Отправить код ещё раз",
    forwarding_code_confirmed:
      "Адрес {{ address }} подтверждён. Пересылка на него включена.",
    forwarding_code_invalid:
      "Неверный код. Проверьте письмо с подтверждением и попробуйте ещё раз.",
    forwarding_code_expired:
      "Срок действия кода истёк. Отправьте письмо с подтверждением ещё раз, чтобы получить новый код.",
    forwarding_code_attempts_exhausted:
      "Слишком много неверных кодов. Отправьте письмо с подтверждением ещё раз, чтобы получить новый код.",
    forwarding_send_failed:
      "Не удалось отправить письмо с подтверждением на {{ address }}. Отправьте его ещё раз.",
    forwarding_send_rejected:
      "Почтовый сервер {{ address }} отклонил письмо с подтверждением. Проверьте адрес и отправьте письмо ещё раз.",
    auto_forward_description:
      "Автоматически пересылать входящие письма на другие адреса на основе условий. Серверы Aster проверяют входящие письма при получении, и условия могут учитывать текст сообщения и сведения о вложениях. Эта проверка не сохраняет содержимое ваших писем и не записывает его в журналы, а содержимое писем со сквозным шифрованием она прочитать не может.",
    add_rule: "Добавить правило",
    edit_forwarding_rule: "Редактировать правило переадресации",
    create_forwarding_rule: "Создать правило переадресации",
    no_forwarding_rules: "Нет правил переадресации",
    create_rule_description:
      "Создайте правило для автоматической пересылки ваших писем на другие адреса",
    try_different_search: "Попробуйте другой поисковый запрос",
    allowlist_title: "Список разрешённых",
    allowlist_description:
      "Письма от разрешённых отправителей никогда не будут помечены как спам.",
    add_to_allowlist: "Добавить в список разрешённых",
    entire_domain: "Весь домен",
    unreadable_entry_title: "Нечитаемая запись",
    unreadable_entry_hint:
      "Это устройство не может прочитать эту запись. Она действует, пока вы ее не удалите.",
    unreadable_entries_notice:
      "Некоторые записи нельзя прочитать на этом устройстве, поэтому они здесь не показаны.",
    external_accounts_limit_reached:
      "Можно подключить до {{count}} аккаунтов. Чтобы добавить еще один, сначала удалите один из них.",
    ext_v2_smtp_verify_failed:
      "SMTP-сервер отклонил вход. Проверьте сервер, порт, имя пользователя и пароль и повторите попытку.",
    ext_v2_send_only_credentials_invalid:
      "Некоторые данные для отправки недействительны. Проверьте каждое поле и повторите попытку.",
    ext_v2_mode_invalid: "Этот тип аккаунта не поддерживается.",
    ext_v2_mode_unavailable:
      "Этот тип аккаунта недоступен для вашей учетной записи.",
    ext_v2_from_not_verified:
      "С этого аккаунта можно отправлять только с его подтвержденного адреса.",
    ext_v2_account_paused_send:
      "Этот аккаунт приостановлен, поэтому отправлять с него нельзя. Чтобы возобновить его, смените тариф или удалите другой аккаунт.",
    ext_v2_account_changed:
      "Этот аккаунт изменился, пока вы его редактировали. Обновите страницу и повторите попытку.",
    ext_v2_test_throttled:
      "Слишком много проверок подключения. Подождите несколько минут и повторите попытку.",
    ext_v2_send_only_limit_reached:
      "Вы достигли лимита аккаунтов только для отправки на вашем тарифе.",
    ext_v2_sync_limit_reached:
      "Вы достигли лимита синхронизируемых аккаунтов на вашем тарифе.",
    ext_v2_protocol_tooltip_smtp: "Отправляет через SMTP-сервер аккаунта",
    ext_v2_send_only_badge: "Только отправка",
    ext_v2_send_only_tooltip:
      "Aster Mail отправляет письма с этого адреса, но не загружает его почту.",
    ext_v2_plan_paused_badge: "Приостановлен",
    ext_v2_plan_paused_tooltip:
      "Этот аккаунт превышает лимит вашего тарифа, поэтому он приостановлен. Чтобы возобновить его, смените тариф.",
    ext_v2_sync_limit_footer:
      "Вы достигли лимита синхронизируемых аккаунтов. Аккаунты только для отправки по-прежнему можно добавлять.",
    ext_v2_send_only_limit_footer:
      "Вы достигли лимита аккаунтов только для отправки. Синхронизируемые аккаунты по-прежнему можно добавлять.",
    ext_v2_mode_chooser_title: "Добавить аккаунт",
    ext_v2_mode_chooser_description:
      "Выберите, как Aster Mail будет работать с этим аккаунтом.",
    ext_v2_mode_sync_title: "Синхронизировать почту",
    ext_v2_mode_sync_description:
      "Aster Mail загружает почту из аккаунта и может отправлять с него письма.",
    ext_v2_mode_send_only_title: "Только отправка",
    ext_v2_mode_send_only_description:
      "Отправляйте письма с адреса через его SMTP-сервер. Aster Mail никогда не загружает его почту.",
    ext_v2_upgrade_badge: "Сменить тариф",
    ext_v2_send_only_add_title: "Добавить аккаунт только для отправки",
    ext_v2_send_only_edit_title: "Изменить аккаунт только для отправки",
    ext_v2_send_only_description:
      "Введите данные SMTP от вашего почтового провайдера. Aster Mail шифрует ваш пароль и никогда не загружает почту из этого аккаунта.",
    ext_v2_from_address: "Адрес отправителя",
    ext_v2_from_name: "Отображаемое имя",
    ext_v2_send_only_verify_note:
      "При сохранении Aster Mail входит на SMTP-сервер, чтобы проверить эти данные.",
    ext_v2_send_only_verifying: "Проверка...",
    ext_v2_field_host_invalid: "Введите действительное имя SMTP-сервера.",
    ext_v2_field_port_invalid: "Используйте порт 465, 587 или 2525.",
    ext_v2_field_username_invalid: "Введите действительное имя пользователя.",
    ext_v2_field_password_invalid: "Введите действительный пароль.",
    ext_v2_field_from_address_invalid:
      "Введите действительный адрес электронной почты.",
    ext_v2_field_from_name_invalid:
      "Отображаемое имя должно помещаться в одну строку и содержать не более 128 символов.",
    ext_v2_usage_send_only_accounts: "Аккаунты только для отправки",
    ext_v2_oauth_limit_reason:
      "Вы достигли лимита внешних аккаунтов на вашем тарифе.",
    ext_v2_upgrade_send_only_note:
      "Смените тариф, чтобы добавить больше аккаунтов только для отправки.",
    ext_v2_plan_free_import: "1, только импорт",
    ext_v2_plan_tip_external_accounts:
      "Получайте в Aster Mail почту из других аккаунтов по IMAP или POP3. На тарифе Free Aster Mail импортирует почту из одного аккаунта в одну сторону.",
    ext_v2_plan_f_send_only_accounts: "Аккаунты только для отправки",
    ext_v2_plan_tip_send_only_accounts:
      "Отправляйте письма с другого адреса через его SMTP-сервер. Aster Mail никогда не загружает почту из этих аккаунтов.",
    ext_v2_plan_f_two_way_sync: "Двусторонняя синхронизация",
    ext_v2_plan_tip_two_way_sync:
      "Когда вы читаете, отмечаете, перемещаете или удаляете письма в Aster Mail, то же изменение происходит в другом аккаунте.",
    ext_v2_plan_f_instant_sync: "Мгновенная синхронизация",
    ext_v2_plan_tip_instant_sync:
      "Новые письма из других аккаунтов приходят сразу после доставки, а не по расписанию.",
    ext_v2_plan_f_source_cleanup: "Удаление в источнике",
    ext_v2_plan_tip_source_cleanup:
      "Когда письма надежно сохранены в Aster Mail, старые копии удаляются из другого аккаунта.",
    ext_v2_plan_f_catch_all_send: "Отправка с любого адреса catch-all",
    ext_v2_plan_tip_catch_all_send:
      "Отправляйте письма и отвечайте с любого адреса собственного домена с включенным catch-all.",
    ext_v2_plan_f_custom_domain_primary: "Собственный домен как основной адрес",
    ext_v2_plan_tip_custom_domain_primary:
      "Сделайте адрес на своем домене основным адресом аккаунта.",
    ext_v2_plan_feat_external_accounts:
      "Внешних аккаунтов с двусторонней синхронизацией: {{value}}",
    ext_v2_plan_desc_external_accounts:
      "Двусторонняя синхронизация, мгновенная доставка и очистка старой почты в источнике",
    ext_v2_plan_synced_accounts_suffix:
      "внешних аккаунтов с двусторонней синхронизацией",
    ext_v2_rule_field_source: "Получено через",
    ext_v2_rule_source_aster: "Адрес Aster",
    ext_v2_notify_sources_title: "Источники",
    ext_v2_notify_sources_description:
      "Выберите источники, которые уведомляют вас о новой почте.",
    ext_v2_notify_source_all: "Вся новая почта",
    ext_v2_notify_source_none: "Нет",
    ext_v2_notify_source_save_failed:
      "Настройка уведомлений не сохранена. Повторите попытку.",
    ext_v2_source_removed: "Удалённый источник",
    ext_v2_source_device: "Импорт с устройства",
    ext_v2_source_forwarding: "Переадресованная почта",
    ext_v2_protocol_tooltip_oauth:
      "Подключено через вход у вашего провайдера. Aster Mail никогда не видит ваш пароль.",
    ext_v2_all_limits_footer:
      "Вы достигли лимита синхронизируемых аккаунтов и аккаунтов только для отправки. Чтобы добавить ещё один, удалите аккаунт или улучшите тариф.",
    ext_v2_usage_synced_accounts: "Синхронизируемые аккаунты",
    ext_v2_usage_over_limit_note:
      "Аккаунты сверх лимита тарифа приостановлены. Чтобы возобновить их, улучшите тариф или удалите аккаунт.",
    ext_v2_label_description:
      "Aster Mail добавляет эту метку к письмам из этого аккаунта.",
    ext_v2_folders_inbox_note:
      "Входящие синхронизируются всегда. Выберите другие папки для синхронизации.",
    ext_v2_tls_description: "Шифровать подключение к серверу.",
    ext_v2_smtp_same_description:
      "Входить на сервер исходящей почты с именем пользователя и паролем входящей почты.",
    ext_v2_folders_selected: "Выбрано {{selected}} из {{total}}",
    ext_v2_sync_frequency_description:
      "Как часто Aster Mail проверяет новую почту в этом аккаунте.",
    ext_v2_advanced_description: "Метод шифрования и тайм-аут подключения.",
    ext_v2_tls_method_description: "Способ шифрования подключения к серверу.",
    ext_v2_timeout_description:
      "Сколько секунд ждать ответа сервера, прежде чем подключение завершится ошибкой.",
    ext_v2_two_way_needs_imap:
      "Двусторонняя синхронизация работает только с аккаунтами IMAP и аккаунтами, подключёнными через вход.",
    ext_v2_two_way_unverified:
      "Чтобы включить двустороннюю синхронизацию, сначала проверьте подключение к этому аккаунту.",
    ext_v2_two_way_needs_folders:
      "Чтобы включить двустороннюю синхронизацию, сначала выберите папки для синхронизации.",
    ext_v2_cleanup_needs_two_way:
      "Чтобы очищать почту на сервере, сначала включите двустороннюю синхронизацию.",
    ext_v2_two_way_title: "Двусторонняя синхронизация",
    ext_v2_two_way_label: "Передавать изменения обратно в этот аккаунт",
    ext_v2_two_way_description:
      "Когда вы читаете, помечаете флажком, перемещаете или удаляете письма в Aster, то же изменение происходит в {{email}}.",
    ext_v2_two_way_on: "Двусторонняя синхронизация включена.",
    ext_v2_two_way_off: "Двусторонняя синхронизация выключена.",
    ext_v2_two_way_confirm_title: "Включить двустороннюю синхронизацию?",
    ext_v2_two_way_confirm_message:
      "Когда вы читаете, помечаете, перемещаете или удаляете письма в Aster, то же изменение происходит в {{email}}. Письма, удалённые в Aster, также перемещаются в корзину в {{email}}.",
    ext_v2_two_way_confirm_action: "Включить",
    ext_v2_two_way_matching:
      "Aster сопоставляет имеющиеся письма с {{email}}. Уже сопоставлено сообщений: {{count}}.",
    ext_v2_two_way_pending: "Изменений ожидает синхронизации: {{count}}.",
    ext_v2_two_way_failing:
      "Изменений, не дошедших до {{email}}: {{count}}. Aster автоматически повторит попытку.",
    ext_v2_two_way_up_to_date: "Все изменения синхронизированы.",
    ext_v2_two_way_paused_no_trash:
      "Двусторонняя синхронизация приостановлена, потому что Aster не может найти папку «Корзина» в {{email}}.",
    ext_v2_cleanup_title: "Очистка сервера",
    ext_v2_cleanup_description:
      "Перемещает старые письма в «Корзину» в {{email}} после того, как Aster их сохранит. Письма с флажком остаются на месте.",
    ext_v2_cleanup_label: "Перемещать письма в «Корзину» через",
    ext_v2_cleanup_never: "Никогда",
    ext_v2_cleanup_days: "{{count}} дн.",
    ext_v2_cleanup_review_title: "Проверьте первую очистку",
    ext_v2_cleanup_review_description:
      "Прежде чем Aster что-либо переместит, проверьте, что войдёт в первую очистку.",
    ext_v2_cleanup_preview: "Проверить",
    ext_v2_cleanup_summary_count:
      "Сообщений, которые будут перемещены в «Корзину» в {{email}}: {{count}}.",
    ext_v2_cleanup_summary_none:
      "Пока нет достаточно старых сообщений для перемещения. Очистка начнётся, когда они появятся.",
    ext_v2_cleanup_summary_oldest: "Самое старое сообщение: {{date}}",
    ext_v2_cleanup_summary_folders: "Папки: {{folders}}",
    ext_v2_cleanup_skipped_flagged:
      "Сообщений с флажком, которые останутся на месте: {{count}}.",
    ext_v2_cleanup_skipped_no_id:
      "Сообщений, которые останутся на месте, потому что Aster не может надёжно их сопоставить: {{count}}.",
    ext_v2_cleanup_confirm: "Включить очистку",
    ext_v2_cleanup_active:
      "Письма старше {{count}} дн. перемещаются в «Корзину» в {{email}} после того, как Aster их сохранит.",
    ext_v2_cleanup_confirmed: "Очистка сервера включена.",
    ext_v2_cleanup_saved: "Настройка очистки сохранена.",
    ext_v2_cleanup_paused_plan:
      "Очистка приостановлена, потому что ваш тариф её не включает.",
    ext_v2_cleanup_paused_no_trash:
      "Очистка приостановлена, потому что Aster не может найти папку «Корзина» в {{email}}.",
    ext_v2_cleanup_history: "История очистки",
    ext_v2_cleanup_history_empty: "Очистка ещё не выполнялась.",
    ext_v2_cleanup_run_moved: "Перемещено {{moved}} из {{eligible}} сообщений",
    ext_v2_cleanup_run_skipped: "Пропущено: {{count}}",
    ext_v2_cleanup_run_in_progress: "Выполняется",
    ext_v2_forwarding_title: "Адрес переадресации",
    ext_v2_forwarding_description:
      "Получайте почту из {{email}}, не сообщая пароль от этого аккаунта. Письма, отправленные на этот адрес, получают метку {{label}}.",
    ext_v2_forwarding_step_copy: "Скопируйте адрес выше.",
    ext_v2_forwarding_step_add:
      "В настройках {{email}} включите переадресацию почты на этот адрес.",
    ext_v2_forwarding_step_confirm:
      "Если {{email}} отправит письмо с подтверждением, оно придёт в Aster с меткой {{label}}.",
    ext_v2_forwarding_create: "Создать адрес",
    ext_v2_forwarding_created: "Адрес переадресации создан.",
    ext_v2_forwarding_last_received: "Последнее письмо получено: {{date}}",
    ext_v2_forwarding_never_received: "Писем пока не было",
    ext_v2_forwarding_hidden:
      "Этот адрес нельзя показать на этом устройстве. Замените его, чтобы получить новый.",
    ext_v2_forwarding_replace: "Заменить",
    ext_v2_forwarding_replace_title: "Заменить адрес переадресации?",
    ext_v2_forwarding_replace_message:
      "Aster создаст новый адрес и перестанет принимать почту на старый. Затем обновите настройку переадресации в {{email}}.",
    ext_v2_forwarding_replaced: "Адрес переадресации заменён.",
    ext_v2_forwarding_remove: "Удалить",
    ext_v2_forwarding_remove_title: "Удалить адрес переадресации?",
    ext_v2_forwarding_remove_message:
      "Aster перестанет принимать почту на этот адрес. Уже полученные письма останутся в Aster.",
    ext_v2_forwarding_removed: "Адрес переадресации удалён.",
    ext_v2_forwarding_limit:
      "Вы достигли лимита адресов переадресации на вашем тарифе.",
    no_allowed_senders: "Нет разрешённых отправителей",
    add_senders_allowlist_hint:
      "Добавьте отправителей или домены, чтобы их письма всегда попадали во входящие",
    allowed_senders_count: "{{count}} разрешённых отправителей",
    added_on_date: "Добавлено {{date}}",
    enter_domain_placeholder: "Введите домен (например, company.com)",
    enter_email_placeholder: "Введите адрес электронной почты...",
    remove_count: "Удалить ({{count}})",
    select_import_source: "Выберите источник вашей почты",
    back_to_providers: "← Назад к провайдерам",
    drop_files_here: "Перетащите файлы сюда",
    drag_drop_files: "Перетащите файлы в эту область",
    supported_import_formats: "Поддерживаются форматы MBOX, EML, CSV и PST",
    import_file_attachments_note:
      "На платных тарифах при импорте из файла переносятся письма вместе с вложениями. На бесплатном тарифе письма переносятся без вложений.",
    browse_files: "Выбрать файлы",
    importing_emails_progress: "Импорт писем...",
    emails_of_total: "{{current}} из {{total}} писем",
    cancel_import: "Отменить импорт",
    emails_imported_count: "{{count}} писем импортировано",
    emails_imported_count_one: "{{count}} письмо импортировано",
    emails_imported_count_few: "{{count}} письма импортированы",
    duplicates_skipped: "{{count}} дубликатов пропущено",
    duplicates_skipped_one: "{{count}} дубликат пропущен",
    import_attachments_filled:
      "Вложения добавлены к ранее импортированным письмам: {{count}}",
    import_attachments_filled_one:
      "Вложения добавлены к {{count}} ранее импортированному письму",
    import_attachment_daily_limit:
      "Вы достигли дневного лимита импортируемых вложений, поэтому некоторые письма импортированы без них. Чтобы добавить вложения, импортируйте тот же файл завтра.",
    import_review_attachments_free:
      "Писем с вложениями: {{count}}. На бесплатном тарифе эти письма импортируются без вложений. Чтобы сохранить вложения, перейдите на платный тариф до импорта.",
    import_review_attachments_free_one:
      "{{count}} письмо содержит вложения. На бесплатном тарифе оно импортируется без вложений. Чтобы сохранить вложения, перейдите на платный тариф до импорта.",
    import_attachments_skipped_free:
      "Писем импортировано без вложений: {{count}}. Импорт из файла на бесплатном тарифе не включает вложения. Чтобы добавить их, перейдите на платный тариф и импортируйте те же файлы ещё раз. Письма не будут продублированы.",
    import_attachments_skipped_free_one:
      "{{count}} письмо импортировано без вложений, так как импорт из файла на бесплатном тарифе не включает вложения. Чтобы добавить их, перейдите на платный тариф и импортируйте те же файлы ещё раз. Письма не будут продублированы.",
    import_attachments_skipped_retry:
      "Писем импортировано без вложений: {{count}}. Чтобы добавить их, импортируйте те же файлы ещё раз позже. Письма не будут продублированы.",
    import_attachments_skipped_retry_one:
      "{{count}} письмо импортировано без вложений. Чтобы добавить их, импортируйте те же файлы ещё раз позже. Письма не будут продублированы.",
    duplicates_skipped_few: "{{count}} дубликата пропущены",
    import_review_ready: "Готово к импорту писем: {{count}}.",
    import_review_ready_one: "{{count}} письмо готово к импорту.",
    import_review_trash_found:
      "Из них в корзине старого аккаунта было {{count}}. Выберите, куда их поместить.",
    import_review_trash_found_one:
      "Из них {{count}} было в корзине старого аккаунта. Выберите, куда его поместить.",
    import_review_trash_label: "Письма из корзины",
    import_trash_mode_archive: "Переместить в архив",
    import_trash_mode_archive_hint: "Убирает их из входящих, не удаляя.",
    import_trash_mode_trash: "Оставить в корзине",
    import_trash_mode_trash_hint:
      "Aster безвозвратно удаляет письма из корзины через 30 дней.",
    import_trash_mode_skip: "Не импортировать",
    import_trash_mode_skip_hint: "Исключает их из этого импорта.",
    import_review_spam_note:
      "Писем из спама: {{count}}. Они попадут в папку «Спам».",
    import_review_spam_note_one:
      "{{count}} письмо из спама попадёт в папку «Спам».",
    import_review_start: "Начать импорт",
    import_trash_archived: "Писем из старой корзины в архиве: {{count}}",
    import_trash_archived_one: "{{count}} письмо из старой корзины в архиве",
    import_trash_kept:
      "Писем в корзине, которые удалятся через 30 дней: {{count}}",
    import_trash_kept_one:
      "{{count}} письмо в корзине и будет удалено через 30 дней",
    import_trash_skipped: "Пропущено писем из старой корзины: {{count}}",
    import_trash_skipped_one: "Пропущено {{count}} письмо из старой корзины",
    import_drafts_chats_skipped: "{{count}} черновиков и чатов пропущено",
    import_drafts_chats_skipped_one: "{{count}} черновик или чат пропущен",
    import_drafts_chats_skipped_few: "{{count}} черновика и чата пропущены",
    import_invalid_skipped:
      "{{count}} писем без отправителя или содержимого пропущено",
    import_invalid_skipped_one:
      "{{count}} письмо без отправителя или содержимого пропущено",
    import_invalid_skipped_few:
      "{{count}} письма без отправителя или содержимого пропущены",
    import_too_large_skipped:
      "{{count}} писем превышают лимит в {{limit}} МБ и не импортированы",
    import_too_large_skipped_one:
      "{{count}} письмо превышает лимит в {{limit}} МБ и не импортировано",
    import_too_large_skipped_few:
      "{{count}} письма превышают лимит в {{limit}} МБ и не импортированы",
    import_folder_hint:
      "Не можете найти некоторые письма? Проверьте папки Спам и Отправленные - импортированные письма могут быть отсортированы туда.",
    n_failed_count: "{{count}} не удалось",
    import_failure_read_failed: "Не удалось прочитать из файла: {{count}}",
    import_failure_prepare_failed:
      "Не удалось подготовить к импорту: {{count}}",
    import_failure_server_rejected: "Сервер не принял: {{count}}",
    import_failure_upload_failed:
      "Не удалось загрузить: {{count}}. Проверьте подключение.",
    import_reason_too_large: "Слишком большой для импорта",
    import_reason_unreadable_encoding: "Не удалось прочитать кодировку текста",
    import_reason_missing_sender: "Нет адреса отправителя",
    import_reason_empty_message: "Нет темы, текста или вложений",
    import_reason_unsupported_file: "Это не файл письма",
    import_reason_unrecognized_format: "Формат файла не распознан",
    import_reason_no_messages: "В файле не найдено писем",
    import_reason_parse_failed: "Не удалось прочитать как письмо",
    import_reason_read_failed: "Не удалось открыть файл",
    import_reason_duplicate: "Уже есть в вашем ящике",
    import_reason_draft_skipped: "Черновик или чат, не импортировано",
    import_reason_trash_skipped: "В корзине, не импортировано",
    import_reason_encryption_failed: "Не удалось зашифровать",
    import_reason_upload_failed: "Не удалось загрузить",
    import_reason_server_rejected: "Отклонено сервером",
    import_reason_unconfirmed:
      "Загрузка не подтверждена. Импортируйте файл снова.",
    import_reason_storage_full: "Хранилище заполнено",
    import_reason_cancelled: "Импорт отменен",
    import_skipped_list_title: "Не импортировано ({{count}})",
    import_download_report: "Скачать список",
    import_report_file: "Файл",
    import_report_message: "Письмо",
    import_report_reason: "Причина",
    import_report_message_number: "Письмо {{number}}",
    import_retry_failed: "Повторить неудавшиеся",
    import_folders_skipped:
      "Не удалось создать {{count}} папку, поэтому письма из нее находятся во входящих.",
    import_folders_skipped_one:
      "Не удалось создать {{count}} папку, поэтому письма из нее находятся во входящих.",
    import_folders_skipped_other:
      "Не удалось создать папки: {{count}}. Письма из них находятся во входящих.",
    import_folders_skipped_plural:
      "Не удалось создать папки: {{count}}. Письма из них находятся во входящих.",
    import_labels_created: "Создано меток: {{count}}",
    import_labels_created_one: "Создано меток: {{count}}",
    import_labels_skipped:
      "Не удалось создать метки: {{count}}. Письма с ними импортируются без этих меток.",
    import_labels_skipped_one:
      "Не удалось создать метки: {{count}}. Письма с ними импортируются без этих меток.",
    storage_quota_reached:
      "Хранилище заполнено. Чтобы освободить место для новых импортов, повысьте тариф или удалите часть писем.",
    no_emails_in_file:
      "В выбранных файлах не найдено писем. Убедитесь, что каждый файл имеет поддерживаемый формат (MBOX, EML, CSV или PST).",
    import_failed:
      "Импорт не завершился. Попробуйте снова. Ваши существующие данные не изменились.",
    failed_to_parse_file:
      "Не удалось прочитать этот файл. Попробуйте другой файл.",
    plan_storage_value: "{{value}} хранилища",
    plan_aliases_count: "{{count}} псевдонимов",
    plan_domains_count: "{{count}} доменов",
    forwarding_rules_count: "{{count}} правил(о/а) переадресации",
    keeps_copy: "Сохраняет копию",
    vacation_reply_title: "Автоответ на время отпуска",
    vacation_reply_description:
      "Настройте автоматический ответ на входящие письма на время вашего отсутствия. Используются только метаданные отправителя и получателя, содержимое писем не затрагивается.",
    vacation_reply_subject: "Тема",
    vacation_reply_body: "Сообщение",
    vacation_reply_start_date: "Дата начала",
    vacation_reply_end_date: "Дата окончания",
    vacation_reply_external_only: "Отвечать только внешним отправителям",
    vacation_reply_enabled: "Автоответ активен",
    vacation_reply_starts_on: "Автоответ начнет работать {{date}}",
    vacation_reply_ended_on: "Автоответ закончился {{date}}",
    vacation_reply_disabled: "Автоответ приостановлен",
    vacation_reply_save: "Сохранить",
    vacation_reply_delete: "Удалить",
    vacation_reply_delete_title: "Удалить автоответ?",
    vacation_reply_delete_message: "Автоответ и его расписание будут удалены.",
    delete_forwarding_rule_title: "Удалить правило пересылки?",
    delete_forwarding_rule_message:
      "Письма, подходящие под это правило, больше не пересылаются.",
    vacation_reply_empty: "Автоответ не настроен",
    vacation_reply_saved: "Автоответ сохранён",
    vacation_reply_deleted: "Автоответ удалён",
    vacation_reply_toggled_on: "Автоответ включён",
    vacation_reply_toggled_off: "Автоответ отключён",
    blocked_senders_title: "Заблокированные отправители",
    blocked_senders_description:
      "Письма от заблокированных отправителей автоматически отфильтровываются из входящих.",
    no_blocked_senders: "Нет заблокированных отправителей",
    block_senders_hint:
      "Заблокируйте отправителей из меню профиля, чтобы отфильтровать их письма из входящих",
    blocked_senders_count: "{{count}} заблокированный(-ых) отправитель(ей)",
    blocked_date: "Заблокировано {{date}}",
    block_dialog_title_sender: "Заблокировать {{sender}}?",
    block_dialog_title_domain: "Заблокировать {{domain}}?",
    block_mode_block: "Заблокировать полностью",
    block_mode_block_description:
      "Письма от этого отправителя не доставляются. Они не появляются ни в одной папке, включая «Спам».",
    block_mode_spam: "Отправлять в «Спам»",
    block_mode_spam_description:
      "Письма от этого отправителя попадают в папку «Спам».",
    block_move_existing:
      "Также переместить существующие письма от этого отправителя в корзину",
    block_move_existing_count:
      "Также переместить существующие письма от этого отправителя в корзину ({{count}})",
    block_move_existing_count_one:
      "Также переместить существующие письма от этого отправителя в корзину ({{count}})",
    block_restore_hint_days:
      "Их можно восстановить из корзины в течение {{count}} дн.",
    block_restore_hint_days_one:
      "Их можно восстановить из корзины в течение {{count}} дн.",
    block_restore_hint: "Их можно восстановить из корзины.",
    block_also_report: "Также сообщить о спаме",
    blocked_senders_mode_description:
      "Письма от заблокированных отправителей и доменов не доставляются вам или попадают в «Спам», в зависимости от выбранного для каждого варианта. Блокировка домена также блокирует его поддомены.",
    block_default_mode: "По умолчанию для новых блокировок",
    blocked_mode_block_label: "Заблокирован полностью",
    blocked_mode_spam_label: "Отправляется в «Спам»",
    block_mode_label: "Вариант блокировки",
    unblock_new_mail_only: "Разблокировка влияет только на новые письма.",
    block_moved_to_trash: "Перемещено в корзину: {{count}}",
    block_moved_to_trash_one: "Перемещено в корзину: {{count}}",
    block_move_partial:
      "Не удалось переместить некоторые существующие письма в корзину. Повторите попытку позже.",
    block_system_sender_refused:
      "Нельзя заблокировать системные сообщения Aster.",
    block_mode_updated: "Вариант блокировки обновлен",
    snooze_description:
      "Отложите нежелательные подписки. Aster автоматически убирает письма от отложенных отправителей из входящих.",
    active_count: "Активные ({{count}})",
    snoozed_count: "Отложенные ({{count}})",
    snooze_count: "Отложить ({{count}})",
    scan_inbox: "Сканировать входящие",
    scanning_progress: "Сканирование ({{processed}}/{{total}})",
    no_snoozed_senders: "Нет отложенных отправителей",
    no_subscriptions_detected: "Подписки не обнаружены",
    delete_selected_subscriptions: "Удалить ({{count}})",
    delete_subscriptions_title: "Удалить {{count}} подписки?",
    delete_subscriptions_title_one: "Удалить {{count}} подписку?",
    delete_subscriptions_title_few: "Удалить {{count}} подписки?",
    delete_subscriptions_title_many: "Удалить {{count}} подписок?",
    delete_subscriptions_body:
      "Удаленные записи нельзя восстановить. Если отправитель снова напишет вам, он снова появится в этом списке.",
    bulk_unsubscribe_pages_note:
      "Отправители, которые используют сайт, будут показаны следом, чтобы вы могли завершить отписку по одному.",
    bulk_unsubscribe_position: "{{current}} из {{total}}",
    bulk_unsubscribe_pages_title: "Завершите отписку на каждом сайте",
    bulk_unsubscribe_pages_body:
      "Эти отправители не принимают автоматические запросы. Откройте страницу, отпишитесь там и отметьте отправителя как готового.",
    bulk_unsubscribe_mark_done: "Отметить как готово",
    bulk_unsubscribe_summary_title: "Результаты отписки",
    bulk_unsubscribe_summary_automatic: "Отписано автоматически",
    bulk_unsubscribe_summary_website: "Отписано на сайте",
    bulk_unsubscribe_summary_skipped: "Пропущено",
    bulk_unsubscribe_summary_failed: "Не удалось отписаться",
    bulk_unsubscribe_summary_note:
      "Пропущенные отправители и те, от которых не удалось отписаться, остаются в списке «Активные».",
    subscriptions_deleted: "Удалено {{count}} подписки",
    subscriptions_deleted_one: "Удалена {{count}} подписка",
    subscriptions_deleted_few: "Удалено {{count}} подписки",
    subscriptions_deleted_many: "Удалено {{count}} подписок",
    delete_subscriptions_failed:
      "Не удалось удалить выбранные подписки. Попробуйте снова.",
    snoozed_appear_here: "Отложенные отправители появятся здесь",
    scan_inbox_description:
      "Чтобы найти рассылки и маркетинговые письма, нажмите «Сканировать входящие»",
    emails_count: "{{count}} писем",
    newsletter: "Рассылка",
    social: "Социальные сети",
    transactional: "Транзакционные",
    other: "Другое",
    email_signature_title: "Подпись электронной почты",
    email_signature_description:
      "Создавайте и управляйте подписями электронной почты. Все подписи защищены сквозным шифрованием.",
    signature_mode: "Режим подписи",
    signature_off: "Выключена",
    signature_auto: "Авто",
    signature_manual: "Вручную",
    signature_off_description: "Подписи не добавляются к вашим письмам.",
    signature_auto_description:
      "Ваша подпись по умолчанию автоматически добавляется к новым письмам.",
    signature_manual_description:
      "Вы можете вручную вставить подпись при написании писем.",
    your_signatures: "Ваши подписи ({{count}})",
    add_signature: "Добавить подпись",
    signature_name: "Название подписи",
    signature_name_placeholder: "например, Рабочая, Личная, Официальная",
    signature_content: "Содержимое подписи",
    signature_content_placeholder: "С уважением,\nВаше имя\nyour@email.com",
    signature_name_required: "Введите название подписи.",
    signature_content_required: "Добавьте содержимое подписи.",
    signature_image_too_large:
      "Это изображение слишком велико для подписи. Выберите изображение меньшего размера.",
    signature_too_large:
      "Подпись слишком большая, чтобы её сохранить. Удалите изображение или сократите текст.",
    signature_image_invalid:
      "Можно добавлять только изображения PNG, JPEG, GIF и WebP.",
    signature_image_failed:
      "Не удалось добавить это изображение. Попробуйте другой файл.",
    signature_divider_limit:
      "Подпись может содержать не более {{count}} разделителей.",
    plain_text_hint:
      "Только обычный текст. Используйте переносы строк для форматирования.",
    update_signature: "Обновить подпись",
    create_signature: "Создать подпись",
    no_signatures_yet: "Подписей пока нет",
    no_signatures_description:
      "Создайте свою первую подпись для персонализации писем.",
    default_badge: "По умолчанию",
    signature_placement: "Расположение подписи",
    signature_placement_description:
      "Выберите, где подпись появляется в ответах",
    below_quoted_text: "Под цитируемым текстом",
    below_quoted_description: "Подпись появляется после цитируемого сообщения",
    above_quoted_text: "Над цитируемым текстом",
    above_quoted_description: "Подпись появляется перед цитируемым сообщением",
    signature_other_addresses: "Все остальные адреса",
    signature_used_for_other: "Используется для всех остальных адресов",
    signature_used_by: "Используется: {{addresses}}",
    signature_used_by_name: "Используется: {{name}}",
    signature_not_used: "Не используется автоматически",
    signature_default_help:
      "Чтобы изменить это, включите параметр для другой подписи",
    signature_primary_address: "Основной адрес",
    signature_address_off: "Отключен",
    signature_moves_from: "При сохранении переместится сюда из «{{name}}»",
    signature_duplicate: "Дублировать",
    signature_copy_name: "{{name}} (копия)",
    signature_stays_in_list: "Подпись останется в вашем списке.",
    signatures_stay_with_addresses:
      "Подписи остаются на тех же адресах эл. почты.",
    address_change_effect_alias_body_keeps_signatures:
      "Правила, пересылка и обратные псевдонимы, настроенные для этого псевдонима, будут удалены. Письма на этот адрес продолжат приходить, теперь как на основной адрес.",
    signature_alias: "Применить к",
    signature_placement_inherit: "Использовать общую настройку",
    signature_alias_conflict_error:
      "Этот псевдоним уже используется другой подписью. Выберите другой псевдоним.",
    email_templates_title: "Шаблоны писем",
    email_templates_description:
      "Создавайте и управляйте многоразовыми шаблонами писем. Все шаблоны защищены сквозным шифрованием.",
    your_templates: "Ваши шаблоны ({{count}})",
    add_template: "Добавить шаблон",
    template_name: "Название шаблона",
    template_name_placeholder: "например, Запрос на встречу",
    category: "Категория",
    category_placeholder: "например, Рабочие, Личные",
    template_content: "Содержимое шаблона",
    template_content_placeholder:
      "Здравствуйте, [Имя],\n\nЯ хотел(а) бы назначить встречу...\n\nС уважением",
    placeholders_hint:
      "Используйте заполнители, такие как [Имя] и [Дата], чтобы настраивать каждое письмо.",
    update_template: "Обновить шаблон",
    create_template: "Создать шаблон",
    no_templates_yet: "Шаблонов пока нет",
    no_templates_description:
      "Создайте свой первый шаблон, чтобы ускорить написание писем.",
    spam_filtering_title: "Фильтрация спама",
    spam_filtering_description: "Настройте обнаружение и управление спамом.",
    spam_sensitivity: "Чувствительность к спаму",
    auto_delete_spam_after: "Автоматическое удаление спама через",
    auto_delete_trash_after: "Автоматическое удаление корзины через",
    auto_delete_trash_description:
      "Письма удаляются навсегда по истечении этого срока с момента перемещения в Корзину.",
    spam_delete_hint:
      "Спам-письма старше этого срока будут безвозвратно удалены",
    save_changes: "Сохранить изменения",
    spam_low: "Низкая",
    spam_low_description: "Фильтруется только очевидный спам",
    spam_medium: "Средняя",
    spam_medium_description: "Сбалансированная фильтрация",
    spam_high: "Высокая",
    spam_high_description:
      "Агрессивная фильтрация, может затронуть некоторые легитимные письма",
    retention_7_days: "7 дней",
    retention_14_days: "14 дней",
    retention_30_days: "30 дней",
    retention_60_days: "60 дней",
    retention_90_days: "90 дней",
    retention_days_count: "{{ days }} дней",
    retention_180_days: "180 дней",
    retention_365_days: "365 дней",
    retention_never: "Никогда (хранить всегда)",
    import_emails_title: "Импорт писем",
    import_add_another: "Добавить другой аккаунт",
    import_choose_source: "Выберите источник",
    import_emails_description:
      "Перенесите письма из Gmail, Outlook или других почтовых сервисов. Загружаемые файлы шифруются на вашем устройстве, а почту из подключенного аккаунта шифруют серверы Aster перед сохранением.",
    import_emails_button: "Импортировать письма",
    recent_imports: "Недавние импорты",
    status_pending: "Ожидание",
    status_in_progress: "Выполняется",
    status_completed: "Завершено",
    status_failed: "Ошибка",
    status_active_attention_tip:
      "Aster не может найти некоторые записи DNS этого домена. Убедитесь, что они на месте, а затем проверьте их снова.",
    status_active_tip:
      "Ваш домен настроен и готов к отправке и получению почты.",
    status_pending_tip:
      "Ожидание: Aster ещё не нашёл ваши записи DNS. Добавьте их у своего DNS-провайдера, а затем выполните проверку.",
    status_verifying_tip:
      "Aster проверяет ваши записи DNS. После их добавления это может занять несколько минут.",
    status_dns_pending_tip:
      "Ожидание: некоторые записи DNS отсутствуют или ещё не распространились. Изменения DNS могут занять до 48 часов.",
    status_suspended_tip:
      "Этот домен заблокирован. Обратитесь в поддержку, чтобы восстановить его.",
    status_failed_tip:
      "Aster не удалось подтвердить этот домен. Убедитесь, что записи DNS совпадают, а затем выполните проверку снова.",
    status_cancelled: "Отменено",
    status_interrupted: "Прервано",
    import_interrupted_hint:
      "Чтобы добавить остальное, импортируйте тот же файл ещё раз. Aster Mail пропустит письма, которые уже есть в вашем ящике.",
    import_interrupted_error:
      "Этот импорт остановился до завершения. Чтобы добавить остальное, импортируйте тот же файл ещё раз. Aster Mail пропустит письма, которые уже есть в вашем ящике.",
    just_now: "Только что",
    source_import: "Импорт из {{source}}",
    imported_skipped: "{{imported}} импортировано{{skipped}}",
    export_import_settings_title: "Экспорт и импорт настроек",
    export_import_settings_description:
      "Создайте резервную копию настроек или перенесите их в другой аккаунт",
    export_settings: "Экспортировать настройки",
    import_settings_button: "Импортировать настройки",
    invalid_settings_format:
      "Этот файл не соответствует ожидаемому формату настроек. Попробуйте другой экспорт. Текущие настройки не изменились.",
    settings_imported: "Настройки импортированы",
    rule_name_optional: "Название правила (необязательно)",
    rule_name_placeholder:
      "например, Рабочие письма, Резервная копия рассылок...",
    conditions: "Условия",
    value_placeholder: "Значение...",
    add_condition: "Добавить условие",
    and_logic_hint:
      "Несколько условий используют логику И, все должны совпадать",
    forward_to: "Переслать на",
    email_address_input_placeholder: "Введите адрес электронной почты...",
    add_another_address: "Добавить ещё один адрес",
    keep_copy_inbox: "Сохранять копию во входящих",
    save_rule: "Сохранить правило",
    all_emails_option: "Все письма",
    from_option: "От",
    to_option: "Кому",
    subject_option: "Тема",
    contains_option: "содержит",
    equals_option: "равно",
    starts_with_option: "начинается с",
    ends_with_option: "заканчивается на",
    matches_regex_option: "соответствует регулярному выражению",
    account_diagnostics: "Диагностика аккаунта",
    connection_status: "Статус подключения",
    imap_label: "IMAP",
    smtp_label: "SMTP",
    last_checked: "Последняя проверка: {{time}}",
    error_details: "Подробности ошибки",
    consecutive_failures: "{{count}} неудач подряд",
    server_capabilities: "Возможности сервера",
    tls_information: "Информация о TLS",
    run_health_check: "Запустить проверку состояния",
    connection_failed:
      "Не удалось подключиться. Проверьте настройки и попробуйте снова.",
    removed_forwarding_rule: 'Удалено правило переадресации "{{ name }}"',
    removed_forwarding_rules_count: "Удалено {{ count }} правил переадресации",
    removed_forwarding_rules_count_one:
      "Удалено {{ count }} правило переадресации",
    removed_forwarding_rules_count_few:
      "Удалено {{ count }} правила переадресации",
    customize_toolbar: "Настроить панель инструментов",
    customize_toolbar_description:
      "Выберите, какие действия отображаются на нижней панели инструментов.",
    toolbar_dots_hint:
      "Меню с тремя точками всегда отображается со всеми опциями.",
    toolbar_section_quick_actions: "Быстрые действия",
    toolbar_section_organize: "Организация",
    haptic_feedback_title: "Тактильная обратная связь",
    haptic_feedback_label: "Вибрация при важных действиях",
    swipe_actions: "Действия свайпом",
    swipe_left: "Свайп влево",
    swipe_right: "Свайп вправо",
    swipe_none: "Нет",
    swipe_toggle_read: "Отметить как прочитанное или непрочитанное",
    swipe_actions_description:
      "Выберите, что происходит при свайпе влево или вправо по письмам.",
    badges_title: "Значки",
    badges_description: "Покажите заработанные значки.",
    badges_description_full:
      "Значки, полученные на вашем аккаунте, отображаются в профиле и, при желании, в письмах.",
    no_encryption_key: "Нет ключа шифрования",
    encryption_key_load_failed:
      "Не удалось загрузить ключ шифрования. Проверьте подключение и повторите попытку.",
    encryption_banner_title:
      "Только вы можете разблокировать свои закрытые ключи",
    encryption_banner_you: "Вы",
    encryption_banner_recipient: "Получатель",
    storage_format_title: "Формат хранения",
    storage_format_aster_server: "Сервер Aster",
    storage_format_decentralized_ipfs: "Частный IPFS",
    storage_format_ipfs_confirm_title: "Переключиться на хранение IPFS",
    choose_notification_events: "Выберите, какие события вызывают уведомления",
    quiet_hours_schedule: "Расписание",
    conversation_grouping: "Группировка переписок",
    conversation_grouping_confirm_title: "Отключить группировку переписок?",
    show_message_size: "Показывать размер сообщения",
    relative_dates: "Относительные даты",
    relative_dates_description:
      "Показывать «Сегодня» и «Вчера» у недавних писем вместо даты",
    info_relative_dates_title: "Относительные даты",
    info_relative_dates_description:
      "Когда параметр включён, письма за сегодня и вчера отображаются как «Сегодня» и «Вчера». Отключите его, чтобы всегда видеть дату и время отправки или получения письма: в списке писем, в самом письме и при печати.",
    emoji_skin_tone: "Тон кожи эмодзи",
    emoji_skin_tone_description:
      "Тон кожи для эмодзи людей и рук в реакциях и в панели эмодзи",
    info_emoji_skin_tone_title: "Тон кожи эмодзи",
    info_emoji_skin_tone_description:
      "Выберите тон кожи для эмодзи людей и рук. Выбор применяется к панели эмодзи и к отправляемым реакциям и синхронизируется на всех ваших устройствах. Эмодзи без тонов кожи не меняются.",
    compose_from_selected_alias: "Писать от выбранного псевдонима",
    compose_from_selected_alias_description:
      "Новые письма отправляются от псевдонима, открытого на боковой панели",
    info_compose_from_selected_alias_title: "Писать от выбранного псевдонима",
    info_compose_from_selected_alias_description:
      "Если параметр включен, новое письмо, которое вы начинаете при открытом на боковой панели псевдониме, отправляется от этого псевдонима. Ответы, пересылки и черновики сохраняют своего отправителя, а адрес «От» можно изменить перед отправкой.",
    show_alias_indicators: "Показывать индикаторы псевдонимов",
    show_alias_indicators_description:
      "Отмечать письма, пришедшие на один из ваших псевдонимов",
    auto_save_recipients: "Автосохранение недавних получателей",
    disable_recent_recipients_title: "Отключить недавних получателей?",
    disable_and_clear: "Отключить и удалить данные",
    default_email_app: "Почтовое приложение по умолчанию",
    change_plan: "Сменить тариф",
    change_plan_description:
      "Повысьте или понизьте подписку через портал оплаты",
    checkout_welcome: "Добро пожаловать в Aster. Ваша подписка активна.",
    grace_period_remaining:
      "На обновление способа оплаты остаётся {{days}} дн., после чего тариф переходит на Free.",
    update_payment_method: "Обновить способ оплаты",
    payment_past_due_pay_body:
      "Оплатите открытый счет, чтобы сохранить {{plan}}. Можно оплатить любой картой, а ваша почта продолжает работать.",
    payment_past_due_pay_body_days:
      "Оплатите открытый счет в течение {{days}} дн., чтобы сохранить {{plan}}. После этого тариф сменится на Free. Можно оплатить любой картой, а ваша почта продолжает работать.",
    currency: "Валюта",
    select_currency: "Выбрать валюту",
    switch_to_yearly: "Переключиться на годовую",
    switch_to_monthly: "Переключиться на месячную",
    switch_billing_confirm: "Переключить период оплаты",
    billing_switched: "Период оплаты переключён",
    failed_switch_billing:
      "Не удалось переключить период оплаты. Попробуйте снова. Текущий период по-прежнему действует.",
    current_billing_interval: "Оплата {{interval}}",
    switching_billing: "Переключение...",
    billing_banner_title: "Больше возможностей с Aster",
    billing_banner_cta: "Изучить варианты",
    storage_addons: "Дополнительное хранилище",
    per_month_short: "/мес",
    add_storage: "Добавить хранилище",
    popular: "Популярный",
    best_value: "Лучшая цена",
    purchase_addon: "Купить дополнение",
    addon_purchased: "Дополнительное хранилище приобретено.",
    cancel_addon: "Отменить",
    addon_cancelled: "Дополнительное хранилище отменено.",
    active_addons: "Ваши активные дополнения",
    no_active_addons: "Нет активных дополнений хранилища.",
    confirm_cancel_addon: "Отменить дополнительное хранилище",
    addon_purchase_failed:
      "Не удалось начать покупку дополнения. Попробуйте снова. Ваша оплата не изменилась.",
    addon_cancel_failed:
      "Не удалось отменить дополнительное хранилище. Попробуйте снова. Дополнение по-прежнему активно.",
    addon_purchase_success: "Перенаправление на оплату...",
    addon_checkout_opened: "Завершите покупку в новой вкладке.",
    plan_recommended: "Рекомендуемый",
    plan_top_tier_title: "У вас самый высокий тарифный план",
    plan_top_tier_note:
      "{{plan}} включает максимальный объём хранилища среди всех тарифов. Если нужно больше места, можно добавить дополнительное хранилище.",
    plan_add_storage_link: "Добавить хранилище",
    plan_current_title: "У вас тариф {{plan}}",
    plan_current_note:
      "Использовано {{percent}}% хранилища, свободного места ещё достаточно.",
    plan_storage_tight_note:
      "Использовано {{percent}}% хранилища. {{plan}} даёт больше места.",
    per_year_short: "/год",
    save_yearly: "Экономия {{amount}}",
    plan_most_popular: "Самый популярный",
    plan_billed_monthly: "Оплата ежемесячно",
    billing_monthly: "Ежемесячно",
    billing_yearly: "Ежегодно",
    subscribe: "Подписаться",
    free_plan_includes: "3 псевдонима, 1 пользовательский домен",
    upgrade_for_more:
      "Повысьте тариф, чтобы получить больше места, псевдонимов и функций",
    free_upgrade_title: "Больше возможностей с {{plan}}",
    free_upgrade_price_note: "Тарифы начинаются от {{price}} в месяц.",
    upgrade_for_more_short: "Повысить тариф",
    plans_coming_soon: "Подписки на тарифы скоро появятся.",
    plan_f_storage: "{{value}} зашифрованного хранилища",
    plan_f_attachments: "Вложения до {{value}}",
    plan_f_aliases: "{{value}} почтовых псевдонимов",
    plan_f_domains: "{{value}} пользовательских доменов",
    plan_f_send_limit: "{{value}} писем в день",
    plan_f_templates: "{{value}} шаблонов писем",
    plan_f_read_receipts: "Уведомления о прочтении",
    plan_tip_attachments:
      "Общий размер всех вложений в одном письме. Размер одного файла может достигать 50 МБ.",
    plan_tip_signed_in_accounts:
      "Сколько аккаунтов Aster можно одновременно держать авторизованными на одном устройстве. У каждого аккаунта своя подписка, а при переключении запрашивается пароль этого аккаунта.",
    plan_tip_send_limit:
      "Учитываются адреса за пределами Aster, счётчик обнуляется ежедневно в 00:00 UTC. У новых аккаунтов лимит ниже и достигает полного значения в течение первой недели.",
    plan_tip_ghost_aliases:
      "Отправляйте письма со случайного адреса, чтобы получатели не смогли связать их с вашей настоящей личностью.",
    plan_tip_smart_folders:
      "Автоматически раскладывайте письма по папкам по заданным вами правилам.",
    plan_tip_folder_lock:
      "Защитите важные папки отдельным паролем для дополнительной безопасности.",
    plan_tip_sender_pinning:
      "Привяжите псевдоним к определённым отправителям: только они смогут написать вам на этот адрес.",
    plan_tip_alias_rules:
      "Блокируйте или отправляйте в корзину письма для каждого псевдонима по отправителю или теме.",
    plan_tip_reverse_alias:
      "Отвечайте на любое письмо, не раскрывая свой настоящий адрес.",
    plan_tip_alias_directory:
      "Письмо на что-угодно.ключ@{{domain}} автоматически создаёт новый псевдоним.",
    plan_tip_instant_alias_delete:
      "Удаляйте псевдонимы и сразу завершайте срок действия призрачных псевдонимов. В Supernova не нужно ждать 30 дней.",
    plan_tip_zero_knowledge:
      "Мы не можем прочитать вашу сохранённую почту, даже по принуждению. Ваши ключи шифруются вашим паролем перед сохранением, поэтому мы никогда не видим их в незашифрованном виде.",
    plan_tip_tracker_protection:
      "Невидимые пиксели отслеживания удаляются до того, как письмо попадёт в ваш почтовый ящик.",
    plan_tip_key_rotation:
      "Автоматически меняйте ключи шифрования через равные промежутки времени для большей безопасности.",
    plan_tip_imap_smtp:
      "Подключите Apple Mail, Thunderbird, Outlook или любой клиент IMAP. Работает через приложение Aster Bridge на вашем устройстве.",
    plan_tip_external_accounts:
      "Подключайте и синхронизируйте почту внешних провайдеров, например Gmail или Outlook, прямо в Aster по IMAP или POP3.",
    plan_tip_carddav:
      "Синхронизируйте контакты с приложением «Контакты» на macOS и iOS, DAVx5 на Android или любым клиентом CardDAV. Работает через приложение Aster Bridge на вашем устройстве.",
    plan_tip_alias_avatars:
      "Задайте отдельные изображения профиля для каждого псевдонима и адреса на своём домене.",
    plan_f_custom_themes: "Свои темы",
    plan_f_smart_folders: "Умные папки",
    plan_f_imap_smtp: "Доступ по IMAP и SMTP",
    plan_f_imap_smtp_bridge:
      "Доступ из почтового клиента (IMAP и SMTP) через Aster Bridge",
    plan_f_bridge_hint:
      "Работает через приложение-компаньон Aster Bridge на вашем устройстве.",
    plan_f_external_accounts: "Внешние аккаунты (IMAP & POP3)",
    plan_f_signed_in_accounts: "Подключённые аккаунты",
    plan_f_caldav: "Синхронизация календаря между вашими устройствами",
    plan_f_encrypted_exports: "Зашифрованный экспорт",
    plan_f_hardware_keys: "Аппаратные ключи безопасности",
    plan_f_api_access: "Доступ к API",
    plan_f_support_email: "Поддержка по электронной почте",
    plan_f_support_priority: "Приоритетная поддержка",
    plan_f_support_dedicated: "Выделенная поддержка в реальном времени",
    plan_f_ghost_aliases: "{{value}} призрачных псевдонимов/мес",
    plan_f_signatures: "{{value}} HTML-подписей",
    plan_f_unlimited_folders: "Неограниченные папки и метки",
    plan_f_unlimited_filters: "Неограниченные пользовательские фильтры",
    plan_f_vacation_reply: "Автоответ на время отпуска",
    plan_f_catch_all: "Адрес для приёма всей почты",
    plan_f_auto_forwarding: "Автоматическая переадресация",
    plan_f_subscription_manager: "Менеджер подписок",
    plan_f_carddav_import: "Импорт контактов CardDAV",
    plan_f_contact_merge: "Мастер объединения контактов",
    plan_f_encrypted_export: "Зашифрованный экспорт",
    plan_f_password_folders: "Папки, защищённые паролем",
    plan_f_custom_key_rotation: "Настраиваемые интервалы ротации ключей",
    plan_f_multi_accounts: "{{value}} мульти-аккаунтов",
    feature_linked_accounts: "Связанные аккаунты",
    plan_f_receipt_tracking: "Отслеживание чеков и доставки",
    plan_f_early_access: "Ранний доступ к новым функциям",
    plan_f_unlimited_contacts: "Неограниченные контакты",
    plan_f_unlimited_snoozed: "Неограниченные отложенные письма",
    plan_f_unlimited_scheduled: "Неограниченные запланированные отправки",
    plan_f_auto_delete_spam: "Автоудаление спама и корзины",
    plan_f_quiet_hours: "Тихие часы",
    storage_approaching_title: "Хранилище заполняется.",
    storage_approaching_description:
      "Использовано более 75% хранилища. Чтобы место не закончилось, удалите часть старых писем или повысьте тариф.",
    storage_warning_title: "В хранилище остаётся мало места.",
    storage_warning_description:
      "Использовано более 90% хранилища. Чтобы и дальше получать почту, удалите часть писем или повысьте тариф.",
    storage_overview_description:
      "Посмотрите, что занимает место, и удалите ненужное.",
    storage_promo_title: "Выгодное дополнительное хранилище",
    storage_promo_body:
      "Получите скидку {{percent}}% на первые {{months}} месяца дополнительного хранилища.",
    storage_promo_body_singular:
      "Получите скидку {{percent}}% на первый месяц дополнительного хранилища.",
    storage_promo_note:
      "Скидка действует только на первое дополнение хранилища.",
    storage_select_option_first:
      "Чтобы купить больше места, сначала выберите вариант.",
    storage_promo_cta: "Посмотреть дополнения",
    storage_used_of_total: "Использовано {{used}} из {{total}}",
    storage_hero_title: "Хранилище Aster",
    inbox_footer_legal: "Правовая информация",
    inbox_footer_terms: "Условия",
    inbox_footer_privacy: "Конфиденциальность",
    inbox_footer_other_device_activity:
      "Последняя активность на другом устройстве: {{time}}",
    inbox_footer_only_this_device: "Вход выполнен только на этом устройстве",
    storage_nudge_almost_title: "Хранилище почти заполнено",
    storage_nudge_critical_title: "В хранилище почти не осталось места",
    storage_nudge_full_title: "Хранилище заполнено",
    storage_nudge_offer: "Ещё {{size}} за {{price}} в месяц",
    storage_nudge_offer_generic:
      "Перейдите на другой тариф, чтобы получить больше места",
    storage_nudge_body:
      "Когда хранилище заполнится, вы не сможете отправлять и импортировать письма.",
    storage_nudge_full_body:
      "Вы не сможете отправлять и импортировать письма, пока не освободите место. Существующие письма в безопасности.",
    storage_nudge_free_up: "Освободить место",
    storage_nudge_get_storage: "Получить место",
    storage_free_space: "Свободно {{size}}, использовано {{percent}} хранилища",
    storage_breakdown_title: "Что занимает хранилище",
    storage_breakdown_empty: "В хранилище пока ничего нет.",
    storage_col_category: "Категория",
    storage_col_items: "Элементы",
    storage_items_count: "{{count}} элементов",
    storage_items_count_one: "{{count}} элемент",
    storage_col_size: "Размер",
    storage_col_share: "Доля",
    storage_capacity_title: "Объем",
    storage_included_with_plan: "Включено в тариф",
    storage_from_addons: "От дополнений",
    storage_family_allocation: "Ваша доля в семье",
    storage_member_allocation_title: "Распределение хранилища семьи",
    storage_manage_family: "Управление семьей",
    storage_unassigned: "Не распределено: {{size}}",
    storage_family_plan_shared: "Ваш тариф включает {{size}} на всю семью.",
    storage_total_capacity: "Общий объем",
    storage_available: "Доступно",
    storage_folders_title: "Самые большие папки",
    storage_folders_desc:
      "Размер каждого блока соответствует месту, которое занимает папка. Выберите блок, чтобы посмотреть подробности.",
    storage_folders_empty: "Папки пока не занимают места.",
    storage_folder_share: "{{percent}} занятого места",
    storage_folder_emails: "{{count}} emails",
    storage_folder_emails_one: "{{count}} email",
    storage_folder_attachments: "{{count}} attachments",
    storage_folder_attachments_one: "{{count}} attachment",
    storage_folder_average: "В среднем {{size}} на письмо",
    storage_other_folders: "Другие папки",
    storage_insights_title: "At a glance",
    storage_insight_reclaimable: "Можно очистить",
    storage_insight_reclaimable_hint: "Корзина и спам",
    storage_insight_largest: "Самая большая категория",
    storage_insight_average: "Средний размер элемента",
    storage_insight_items: "Всего элементов",
    storage_status_healthy: "Места достаточно",
    storage_status_filling: "Заполняется",
    storage_status_critical: "Почти заполнено",
    storage_status_full: "Хранилище заполнено",
    storage_meter_free: "Free",
    storage_capacity_cell_note: "Каждый квадрат соответствует 1% вашего хранилища.",
    storage_cleanup_done: "Место освобождено",
    storage_cleanup_failed: "Не удалось освободить место. Повторите попытку.",
    storage_cleanup_confirm:
      "Будет безвозвратно удалено элементов: {{count}}, освободится {{size}}. Отменить это нельзя.",
    storage_locked_title: "Хранилище заполнено.",
    storage_locked_description:
      "Поступление новых писем приостановлено до освобождения места. Чтобы снова получать почту, удалите часть писем или повысьте тариф. Существующая почта в безопасности.",
    storage_locked_bounce_warning:
      "Через {{days}} дн. входящая почта начнёт возвращаться отправителям, если вы не освободите место. Чтобы и дальше получать почту, удалите часть писем или повысьте тариф.",
    storage_full:
      "Хранилище заполнено. Чтобы освободить место, повысьте тариф или удалите часть писем.",
    plan_limit_reached:
      "Достигнут лимит текущего тарифа. Перейдите на другой тариф или удалите часть элементов, чтобы освободить место.",
    upgrade_to_unlock: "Повысьте тариф, чтобы получить больше",
    usage_overview: "Обзор использования",
    usage_aliases: "Почтовые псевдонимы",
    usage_domains: "Пользовательские домены",
    usage_templates: "Шаблоны писем",
    usage_signatures: "Подписи",
    usage_ghost_aliases: "Призрачные псевдонимы за этот месяц",
    usage_storage: "Хранилище",
    usage_linked_accounts: "Аккаунты с выполненным входом",
    upgrade_linked_accounts_note:
      "Это не влияет на ваши аккаунты. Лимит определяет, во скольких аккаунтах это устройство может одновременно оставаться в системе.",
    upgrade_linked_accounts_link: "Узнайте, как работают несколько аккаунтов",
    usage_of: "{{current}} из {{limit}}",
    usage_unlimited: "Безлимитно",
    usage_at_limit: "Достигнут лимит",
    usage_loading: "Загрузка данных об использовании...",
    promo_code: "Промокод",
    promo_code_placeholder: "Введите промокод",
    apply_promo: "Применить",
    promo_applied: "Промокод применён",
    promo_invalid:
      "Этот промокод недействителен. Проверьте код и попробуйте снова.",
    promo_expired: "Этот промокод больше не действует.",
    promo_already_used: "Этот промокод уже применён на вашей учётной записи.",
    promo_discount_percent: "Скидка {{value}}%",
    promo_discount_fixed: "Скидка ${{value}}",
    promo_validating: "Проверка...",
    promo_applying: "Применение...",
    promo_apply: "Применить",
    checkout_title: "Завершите покупку",
    checkout_term_title: "Срок подписки",
    checkout_term_save: "Экономия {{amount}}",
    checkout_term_per_month: "{{amount}}/мес",
    checkout_term_crypto_only: "Только криптовалюта",
    billing_onion_card_notice:
      "Чтобы оплатить картой, войдите на app.astermail.org. По этому адресу оплата проходит в криптовалюте.",
    checkout_card_term_unavailable:
      "Срок 2 года доступен при оплате криптовалютой.",
    checkout_term_total: "{{amount}} всего",
    checkout_method_description: "Выберите способ оплаты.",
    checkout_method_card_note:
      "Продлевается автоматически, пока вы не отмените подписку.",
    checkout_method_crypto_note:
      "Вы платите один раз за выбранный срок. Автопродления нет.",
    checkout_method_title: "Способ оплаты",
    checkout_description: "Введите данные оплаты для оформления подписки.",
    autorenew_notice:
      "Подписка продлевается автоматически по цене {amount}, пока вы её не отмените. Чтобы избежать следующего списания, отмените подписку в Настройках до даты продления.",
    autorenew_notice_short:
      "При оплате картой тариф продлевается автоматически. Чтобы избежать следующего списания, отмените его в Настройках до даты продления.",
    payment_complete: "Оплата завершена",
    payment_success: "Оплата прошла успешно",
    payment_failed:
      "Не удалось списать средства с указанного способа оплаты. Попробуйте снова или обновите способ оплаты в разделе Настройки > Оплата.",
    payment_activation_pending:
      "Оплата прошла, но тариф ещё не активен. Обновите страницу через мгновение. Если тариф остаётся неактивным, обратитесь в службу поддержки.",
    payment_details: "Платёжные данные",
    processing_payment: "Обработка платежа...",
    subscribe_now: "Подписаться сейчас",
    stripe_secure_notice: "Защищено Stripe. Ваши платёжные данные зашифрованы.",
    preparing_checkout: "Подготовка к оплате...",
    stripe_not_configured: "Платёжная система не настроена.",
    try_again: "Повторить попытку",
    view_all_features: "Посмотреть все функции",
    plan_everything_in: "Всё из тарифа {{plan}}, плюс",
    compare_features_show: "Сравнить возможности по тарифам",
    compare_features_hide: "Скрыть сравнение",
    plan_compare_included: "Включено",
    plan_compare_not_included: "Не включено",
    compare_plans: "Сравнить все тарифы",
    feature: "Функция",
    manage_payment_methods: "Управление способами оплаты",
    payment_methods_title: "Способы оплаты",
    payment_methods_description: "Управляйте сохранёнными способами оплаты",
    add_payment_method: "Добавить способ оплаты",
    default_card: "По умолчанию",
    card_expires: "Срок действия",
    adding_card: "Добавление...",
    card_added: "Способ оплаты добавлен",
    payment_retry_succeeded:
      "Платеж прошел успешно. Ваш тариф остается активным.",
    payment_retry_failed:
      "Банк отклонил эту карту. Попробуйте другой способ оплаты.",
    card_removed: "Способ оплаты удалён",
    default_updated: "Способ оплаты по умолчанию обновлён",
    payment_settled:
      "Способ оплаты по умолчанию обновлён. Задолженность погашена.",
    payment_still_due:
      "Карта сохранена, но задолженность не погашена. Попробуйте другую карту, чтобы сохранить тариф.",
    no_payment_methods: "Нет сохранённых способов оплаты",
    save_card: "Сохранить карту",
    cancel_reason_title: "Перед уходом",
    cancel_reason_description:
      "Почему вы решили отменить подписку? Это необязательно и помогает нам стать лучше.",
    cancel_reason_too_expensive: "Слишком дорого",
    cancel_reason_not_using: "Пользуюсь недостаточно часто",
    cancel_reason_missing_feature: "Не хватает нужной функции",
    cancel_reason_switched_provider: "Перешёл к другому провайдеру",
    cancel_reason_bugs: "Слишком много ошибок или проблем",
    cancel_reason_privacy_trust: "Сомнения в приватности или доверии",
    cancel_reason_just_testing: "Просто пробовал",
    cancel_reason_other: "Другая причина",
    cancel_reason_delivery_problems: "Проблемы с доставкой писем",
    cancel_reason_payment_issue: "Проблемы с оплатой или счетами",
    cancel_reason_no_auto_renew: "Не хочу автоматического продления",
    cancel_reason_duplicate_account: "У меня есть другой аккаунт Aster",
    cancel_reason_placeholder_delivery_problems:
      "Какие письма не отправились или не дошли?",
    cancel_reason_placeholder_payment_issue: "Что пошло не так с оплатой?",
    cancel_reason_placeholder_no_auto_renew: "Как вам было бы удобнее платить?",
    cancel_reason_placeholder_duplicate_account:
      "Почему вы оставляете другой аккаунт?",
    cancel_reason_text_placeholder: "Хотите что-то добавить? (необязательно)",
    cancel_reason_placeholder_too_expensive:
      "Какая цена показалась бы вам справедливой?",
    cancel_reason_placeholder_not_using:
      "Что помогло бы пользоваться этим регулярно?",
    cancel_reason_placeholder_missing_feature: "Какая функция вам нужна?",
    cancel_reason_placeholder_switched_provider:
      "На какой сервис вы перешли и что стало решающим?",
    cancel_reason_placeholder_bugs: "Какая проблема мешала больше всего?",
    cancel_reason_placeholder_privacy_trust: "Что вызвало эти сомнения?",
    cancel_reason_placeholder_just_testing: "Что вы хотели проверить?",
    cancel_reason_placeholder_other: "Почему вы решили отменить подписку?",
    cancel_not_cancellable:
      "Эту подписку нельзя отменить в приложении. Обратитесь в поддержку, чтобы отменить её.",
    cancel_failed: "План не отменён. Оплата не изменилась, попробуйте ещё раз.",
    cancel_reason_continue: "Продолжить",
    cancel_impact_title: "Что изменится при отмене",
    cancel_impact_description: "Ваш план активен до {{date}}. После этого:",
    cancel_impact_description_nodate:
      "Когда закончится текущий расчётный период:",
    cancel_impact_loading: "Проверяем, что изменится в вашем аккаунте...",
    cancel_impact_unavailable:
      "Не удалось загрузить сведения. Вы всё равно можете отменить подписку.",
    cancel_impact_storage: "Хранилище уменьшится с {{current}} до {{after}}.",
    cancel_impact_storage_over:
      "Вы используете {{used}}, это превышает лимит. Пока лимит превышен, входящая почта отклоняется, а через 7 дней отклоняется навсегда.",
    cancel_impact_aliases:
      "{{count}} псевдонимов перестанут получать почту через {{days}} дней.",
    cancel_impact_aliases_one:
      "{{count}} псевдоним перестанет получать почту через {{days}} дней.",
    cancel_impact_aliases_few:
      "{{count}} псевдонима перестанут получать почту через {{days}} дней.",
    cancel_impact_domains:
      "{{count}} собственных доменов будут приостановлены.",
    cancel_impact_domains_one:
      "{{count}} собственный домен будет приостановлен.",
    cancel_impact_domains_few:
      "{{count}} собственных домена будут приостановлены.",
    cancel_impact_catch_all: "Адресация catch-all будет отключена.",
    cancel_impact_templates: "{{count}} шаблонов писем будут отключены.",
    cancel_impact_templates_one: "{{count}} шаблон писем будет отключён.",
    cancel_impact_templates_few: "{{count}} шаблона писем будут отключены.",
    cancel_impact_signatures: "{{count}} подписей будут отключены.",
    cancel_impact_signatures_one: "{{count}} подпись будет отключена.",
    cancel_impact_signatures_few: "{{count}} подписи будут отключены.",
    cancel_impact_family:
      "{{count}} участников семьи перейдут в льготный период на {{days}} дней.",
    cancel_impact_family_one:
      "{{count}} участник семьи перейдёт в льготный период на {{days}} дней.",
    cancel_impact_family_few:
      "{{count}} участника семьи перейдут в льготный период на {{days}} дней.",
    cancel_impact_family_addresses:
      "{{count}} зарезервированных семейных адресов будут освобождены.",
    cancel_impact_family_addresses_one:
      "{{count}} зарезервированный семейный адрес будет освобождён.",
    cancel_impact_family_addresses_few:
      "{{count}} зарезервированных семейных адреса будут освобождены.",
    cancel_impact_features: "{{count}} платных функций будут отключены.",
    cancel_impact_features_one: "{{count}} платная функция будет отключена.",
    cancel_impact_features_few: "{{count}} платные функции будут отключены.",
    cancel_impact_reactivate_hint:
      "Ничего не удаляется. Повторная подписка восстановит отключённое в пределах лимитов нового плана.",
    cancel_impact_continue: "Продолжить отмену",
    cancel_offer_yearly_title: "Вместо этого платите за год",
    cancel_offer_yearly_description:
      "Вы можете сохранить свой тариф и платить меньше при оплате раз в год.",
    cancel_offer_both_title: "Как платить меньше",
    cancel_offer_both_description:
      "Вы можете оплачивать текущий тариф за год или перейти на более дешёвый тариф и сохранить учётную запись.",
    cancel_offer_yearly_body:
      "Сохраните {{plan}} за {{price}} в месяц при оплате за год. Вы экономите {{amount}} в год по сравнению с ежемесячной оплатой.",
    cancel_offer_yearly_heading: "{{plan}}, оплата за год",
    cancel_offer_per_month: "в месяц",
    cancel_offer_yearly_billed:
      "{{total}} списывается раз в год. Вы экономите {{amount}} по сравнению с помесячной оплатой.",
    cancel_offer_downgrade_detail:
      "Ваша почта, псевдонимы и настройки останутся на месте.",
    cancel_offer_save_badge: "Экономия {{amount}}",
    cancel_offer_title: "Вместо этого тариф поменьше",
    cancel_offer_description:
      "Вы можете перейти на более дешёвый тариф и сохранить учётную запись.",
    cancel_offer_body:
      "{{plan}} стоит {{price}} в месяц. Ваша почта, псевдонимы и настройки останутся на месте.",
    cancel_offer_switch: "Перейти на {{plan}}",
    cancel_offer_hint:
      "Всё, что превышает ограничения меньшего тарифа, отключается так же, как при отмене.",
    cancel_offer_continue: "Продолжить отмену",
    cancel_now: "Отменить подписку",
    cancel_see_options: "Посмотреть варианты сохранить тариф",
    public_cancel_title: "Отменить тариф",
    public_cancel_description:
      "Чтобы отменить тариф без входа, введите адрес аккаунта. Вы получите письмо со ссылкой для подтверждения.",
    public_cancel_address_label: "Адрес Aster Mail",
    public_cancel_submit: "Отправить ссылку для отмены",
    public_cancel_done_title: "Проверьте входящие",
    public_cancel_done_body:
      "Если у этого адреса есть тариф, который можно отменить здесь, ссылка для подтверждения придёт во входящие и на резервный адрес. Откройте ссылку в течение 24 часов, чтобы завершить отмену.",
    public_cancel_store_note:
      "Если вы оформили подписку через Google Play или App Store, отмените ее в настройках подписок этого магазина.",
    public_cancel_invalid: "Введите правильный адрес.",
    public_cancel_error: "Не удалось отправить запрос. Повторите попытку.",
    public_cancel_rate_limited: "Слишком много запросов. Повторите позже.",
    public_cancel_sign_in: "Войти",
    public_cancel_reason_label: "Причина отмены (необязательно)",
    public_cancel_confirm_title: "Подтвердите отмену",
    public_cancel_ends_on: "Ваш тариф {{plan}} закончится {{date}}.",
    public_cancel_ends_period:
      "Ваш тариф {{plan}} закончится в конце текущего расчётного периода.",
    public_cancel_confirm_note:
      "До этого момента все функции сохраняются, и больше списаний не будет.",
    public_cancel_confirm_button: "Отменить тариф",
    public_cancel_keep: "Оставить тариф",
    public_cancel_alternatives:
      "Чтобы приостановить тариф или перейти на более низкую цену, войдите и откройте раздел «Оплата».",
    public_cancel_confirmed_title: "Ваш тариф отменён",
    public_cancel_confirmed_note:
      "Подтверждение уже отправлено во входящие. Чтобы всё же сохранить тариф, войдите, откройте «Оплата» и нажмите «Возобновить».",
    public_cancel_already_title: "Этот тариф уже отменён",
    public_cancel_link_invalid_title: "Эта ссылка больше не работает",
    public_cancel_link_invalid_body:
      "Ссылки для отмены работают один раз и действуют 24 часа. Чтобы получить новую ссылку, снова введите адрес.",
    public_cancel_request_again: "Получить новую ссылку",
    pause_offer_title: "Приостановите тариф вместо отмены",
    pause_offer_description:
      "Сделайте перерыв до 3 месяцев и ничего не потеряйте.",
    pause_offer_body:
      "Тариф {{plan}} действует до {{date}}. Пока тариф приостановлен, с вас не списываются деньги, для аккаунта действуют лимиты бесплатного тарифа, а ваши адреса продолжают получать почту. Ничего не удаляется.",
    pause_offer_length_label: "Срок приостановки",
    pause_length_1: "1 месяц",
    pause_length_2: "2 месяца",
    pause_length_3: "3 месяца",
    pause_offer_resume_on: "Оплата автоматически возобновится {{date}}.",
    pause_offer_action: "Приостановить",
    pause_offer_scheduled_toast:
      "Приостановка запланирована. Оплата возобновится {{date}}.",
    pause_offer_failed: "Не удалось приостановить тариф. Повторите попытку.",
    save_offer_title: "Вместо этого более низкая цена",
    save_offer_description:
      "Вы можете сохранить тариф и какое-то время платить меньше.",
    save_offer_body:
      "Сохраните {{plan}} со скидкой {{percent}}% на следующие {{count}} ежемесячных платежей. Ваша почта, адреса и настройки останутся без изменений.",
    save_offer_body_one:
      "Сохраните {{plan}} со скидкой {{percent}}% на следующий ежемесячный платеж. Ваша почта, адреса и настройки останутся без изменений.",
    save_offer_body_few:
      "Сохраните {{plan}} со скидкой {{percent}}% на следующие {{count}} ежемесячных платежа. Ваша почта, адреса и настройки останутся без изменений.",
    save_offer_action: "Сохранить тариф со скидкой {{percent}}%",
    save_offer_hint:
      "После окончания скидки тариф продлевается по обычной цене. Это предложение доступно один раз для каждого аккаунта.",
    save_offer_applied_toast:
      "Скидка активна. Следующие {{count}} ежемесячных платежей будут на {{percent}}% меньше.",
    save_offer_applied_toast_one:
      "Скидка активна. Следующий ежемесячный платеж будет на {{percent}}% меньше.",
    save_offer_applied_toast_few:
      "Скидка активна. Следующие {{count}} ежемесячных платежа будут на {{percent}}% меньше.",
    save_offer_failed: "Не удалось применить скидку. Попробуйте еще раз.",
    pause_cancel_note:
      "Тариф приостановлен, поэтому отмена вступает в силу сразу, и оплата не возобновится.",
    pause_scheduled_title: "Приостановка запланирована",
    pause_scheduled_body:
      "Тариф будет приостановлен {{start}}, а оплата возобновится {{end}}. До этого ничего не изменится.",
    pause_active_title: "Приостановлен до {{date}}",
    pause_active_body:
      "Пока тариф приостановлен, с вас не списываются деньги, а для аккаунта действуют лимиты бесплатного тарифа. Почта, адреса и настройки остаются без изменений.",
    pause_resume_action: "Возобновить",
    pause_cancel_scheduled_action: "Отменить приостановку",
    pause_resumed_toast: "Тариф снова активен.",
    pause_schedule_cleared_toast:
      "Приостановка отменена, тариф продлится как обычно.",
    pause_resume_failed: "Не удалось возобновить тариф. Повторите попытку.",
    cancel_final_title: "Подтвердите отмену",
    cancel_final_description:
      "Ваш план {{plan}} будет отменён и завершится {{date}}. До этого момента доступ сохраняется полностью.",
    cancel_final_description_nodate:
      "Ваш план {{plan}} будет отменён в конце текущего расчётного периода. До этого момента доступ сохраняется полностью.",
    cancel_final_confirm: "Отменить мой план",
    cancel_confirm_title: "Отмена подписки",
    cancel_enter_password: "Введите пароль для подтверждения отмены:",
    cancel_password_placeholder: "Введите ваш пароль",
    cancel_confirm_button: "Отменить подписку",
    cancel_password_required: "Пароль подтверждает желание отменить тариф.",
    credits: "Кредиты",
    credit_balance: "Баланс кредитов",
    use_credits_for_renewals: "Использовать кредиты для продления",
    credits_toggle_updated: "Настройки кредитов обновлены",
    credits_toggle_failed:
      "Не удалось сохранить эту настройку. Попробуйте снова. Прежнее значение по-прежнему действует.",
    credits_earn_first:
      "Сначала заработайте кредиты, чтобы включить эту функцию",
    recent_transactions: "Последние транзакции",
    view_all_transactions: "Посмотреть все",
    no_credits_yet:
      "Кредитов пока нет. Их можно получить за приглашения друзей или с подарочными картами.",
    credit_type_referral_reward: "Реферал",
    credit_type_referral_commission: "Комиссия",
    credit_type_admin_grant: "Бонус",
    credit_type_promo: "Промо",
    credit_type_renewal_deduction: "Продление",
    credit_type_reversal: "Возврат",
    credit_type_purchase: "Покупка",
    top_up_credits: "Пополнить",
    checkout_abandon_confirm: "Отменить платёж",
    checkout_abandon_keep: "Продолжить оплату",
    checkout_abandon_message:
      "Счёт отменяется, деньги не списываются. Вы можете начать заново в любой момент.",
    checkout_abandon_title: "Отменить этот платёж?",
    checkout_add_promo: "Добавить промокод",
    checkout_amount_due: "К оплате",
    checkout_offer_switch_term:
      "Выберите {{term}}, чтобы получить скидку {{percent}}%",
    checkout_offer_switch_crypto:
      "Оплатите криптовалютой, чтобы получить скидку {{percent}}%",
    checkout_offer_switch_card:
      "Оплатите картой, чтобы получить скидку {{percent}}%",
    checkout_offer_renewal:
      "{{offer_price}} в месяц в течение {{months}} мес., затем {{price}} в месяц",
    checkout_card_details: "Данные карты",
    checkout_full_features_title: "Возможности тарифа {{plan}}",
    checkout_leave_warning:
      "У вас есть незавершённый платёж. Если выйти сейчас, он не будет завершён.",
    checkout_pay_amount: "Оплатить {{amount}}",
    checkout_review_title: "Проверьте и оплатите",
    checkout_what_you_get: "Что входит",
    credits_method_card_note:
      "Средства зачисляются сразу после подтверждения платежа.",
    credits_method_crypto_note:
      "Оплатите один раз криптовалютой. Средства зачисляются после подтверждения платежа в блокчейне.",
    offer_modal_action: "Воспользоваться предложением",
    offer_modal_badge: "Скидка {{percent}} %",
    new_domain_title: "Добро пожаловать на aster.me",
    new_domain_keep_title: "Ваш адрес продолжает работать",
    new_domain_move_title: "Перейдите на aster.me бесплатно",
    new_domain_move_action: "Сменить адрес",
    new_domain_cx_title: "aster.cx остаётся у вас",
    new_domain_terms_title: "Обновлённые Условия использования",
    new_domain_terms_action: "Прочитать условия",
    new_domain_support_title: "Поддержите переход",
    offer_modal_dismiss: "Не сейчас",
    new_domain_intro:
      "aster.me - новый основной домен Aster Mail. Вы можете войти на mail.aster.me или app.astermail.org и увидеть один и тот же почтовый ящик.",
    new_domain_keep_body:
      "Для {{address}} ничего не меняется. Вы можете и дальше отправлять и получать почту с этим адресом. Сообщать контактам или обновлять аккаунты не нужно.",
    new_domain_move_body:
      "Ваше имя закреплено за вами. Вы можете один раз, на любом тарифе, сменить основной адрес на {{address}} и сохранить старый.",
    new_domain_move_body_any:
      "Вы можете один раз, на любом тарифе, сменить основной адрес на свободное имя в aster.me и сохранить старый.",
    new_domain_cx_body:
      "Ваш аккаунт сохраняет полный доступ к aster.cx. В новых аккаунтах для псевдонимов aster.cx нужен платный тариф.",
    new_domain_terms_body:
      "Вместе с новым сайтом мы обновляем Условия использования. Обновлённые условия распространяются на все продукты и домены Aster, включая aster.me.",
    new_domain_support_body:
      "Aster вложила {{amount}} в этот домен. Если вы хотите поддержать Aster, выберите платный тариф.",
    new_domain_support_paid:
      "Aster вложила {{amount}} в этот домен. Ваш платный тариф поддерживает эту работу. Спасибо.",
    offer_modal_fine_print:
      "Код {{code}} применяется при оплате. Одно использование на аккаунт.",
    offer_modal_first_year_note:
      "Оплата за год. За первый год вы платите {{first}}. После окончания скидки тариф продлевается за {{price}} в год, пока вы его не отмените.",
    offer_modal_price_note: "Скидка применяется при оплате.",
    offer_modal_subtitle: "Перейдите на тариф {{plan}} по сниженной цене.",
    offer_modal_title: "Сэкономьте {{percent}} % на тарифе",
    offer_upgrade_description: "Выберите тариф, чтобы использовать скидку.",
    offer_upgrade_title: "Вас ждёт предложение",
    plan_cat_advanced_aliases: "Расширенные псевдонимы",
    plan_cat_contacts: "Контакты",
    plan_cat_general: "Общие",
    plan_cat_mail: "Почта",
    plan_cat_security: "Безопасность",
    plan_cat_subscriptions: "Подписки",
    plan_cat_support: "Поддержка",
    plan_cat_vanguard: "Vanguard",
    plan_f_alias_bulk: "Массовые действия с псевдонимами",
    plan_f_alias_csv: "Экспорт псевдонимов в CSV",
    plan_f_alias_import: "Импорт псевдонимов",
    plan_f_alias_no_cooldown: "Без паузы между псевдонимами",
    plan_f_alias_pin: "Закреплённые псевдонимы",
    plan_f_alias_transfer: "Перенос псевдонимов",
    plan_f_allowlist: "Список разрешённых отправителей",
    plan_f_biometric: "Разблокировка по биометрии",
    plan_f_blocked_senders: "Заблокированные отправители",
    plan_f_contact_import: "Импорт контактов",
    plan_f_contact_sync: "Синхронизация контактов (CardDAV)",
    plan_f_contacts: "Зашифрованные контакты",
    plan_f_cross_platform: "Приложения для веба, компьютера, Android и iOS",
    plan_f_custom_categories: "Свои категории входящих",
    plan_f_email_export: "Экспорт почты",
    plan_f_email_import: "Импорт почты",
    plan_f_expiration: "Письма с истечением срока",
    plan_f_folder_auto_clean: "Автоматическая очистка папок",
    plan_f_folders: "Папки и ярлыки",
    plan_f_sort_folders: "Сортировка папок от А до Я",
    plan_f_key_management: "Управление ключами",
    plan_f_link_warnings: "Предупреждения о подозрительных ссылках",
    plan_f_one_click_unsub: "Отписка в один клик",
    plan_f_password_emails: "Письма под паролем",
    plan_f_pgp: "Шифрование PGP",
    plan_f_phishing: "Защита от фишинга",
    plan_f_quick_alias_reply: "Быстрый ответ с псевдонима",
    plan_f_scheduled_send: "Отправка по расписанию",
    plan_f_snooze: "Откладывание писем",
    plan_f_sub_categories: "Категории подписок",
    plan_f_sub_scanner: "Сканер подписок",
    plan_f_vanguard_app_lock: "Блокировка приложения",
    plan_f_vanguard_lockdown_mode: "Режим изоляции",
    plan_f_wkd: "Веб-каталог ключей",
    plan_tip_alias_bulk:
      "Включайте, отключайте или удаляйте сразу много псевдонимов.",
    plan_tip_alias_csv:
      "Экспортируйте все псевдонимы вместе с их правилами и статусом в файл CSV.",
    plan_tip_alias_import:
      "Перенесите псевдонимы от другого провайдера за один шаг.",
    plan_tip_alias_no_cooldown:
      "Создавайте псевдонимы подряд, не выжидая между ними.",
    plan_tip_alias_pin: "Держите самые нужные псевдонимы в начале списка.",
    plan_tip_alias_transfer: "Перенесите псевдоним в другой ваш аккаунт Aster.",
    plan_tip_allowlist:
      "Пропускайте выбранных отправителей, даже если фильтр их остановил бы.",
    plan_tip_contact_sync:
      "Синхронизируйте контакты с приложением «Контакты» в macOS и iOS, с DAVx5 в Android или с любым клиентом CardDAV. Требуется приложение Aster Bridge на вашем устройстве.",
    plan_tip_custom_categories:
      "Создавайте свои вкладки во входящих и решайте, что попадает в каждую.",
    plan_tip_email_export:
      "Скачайте почту в стандартном архиве, который можно открыть где угодно.",
    plan_tip_email_import:
      "Перенесите почту от другого провайдера по IMAP вместе с папками.",
    plan_tip_expiration:
      "Задайте дату, после которой письмо удаляется из почты получателя.",
    plan_tip_extra_alias_domains:
      "Создавайте псевдонимы на других доменах Aster, а не только на astermail.org.",
    plan_tip_extra_alias_domains_new_domain:
      "Создавайте псевдонимы на других доменах Aster, а не только на aster.me и astermail.org.",
    plan_tip_folder_auto_clean:
      "Удаляйте всё старше заданного срока, папка за папкой.",
    plan_tip_sub_scanner:
      "Найдите все рассылки и сервисы, на которые вы подписаны, и отпишитесь в одном месте.",
    plan_tip_vanguard_app_lock:
      "Запрашивайте код устройства или биометрию при каждом открытии Aster.",
    plan_tip_vanguard_lockdown_mode:
      "Блокируйте внешнее содержимое, внешние ссылки и новых отправителей, пока не выключите режим.",
    plan_tip_wkd:
      "Опубликуйте открытый ключ на своём домене, чтобы каждый мог найти его и написать вам с шифрованием.",
    stripe_secure_short: "Защищено Stripe",
    upgrade_external_accounts_note:
      "Смените тариф, чтобы подключить больше внешних аккаунтов.",
    usage_external_accounts: "Внешние аккаунты",
    top_up_credits_description:
      "Пополните счёт. Средства автоматически идут на продление тарифа.",
    credit_packages_loading: "Загрузка пакетов...",
    credit_packages_failed: "Не удалось загрузить пакеты кредитов.",
    credit_package_bonus: "+{{ bonus }} бонусом",
    credit_package_total: "{{ total }} всего",
    buy_credits: "Купить средства",
    buy_credits_crypto: "Оплатить криптовалютой",
    buying_credits: "Перенаправление...",
    credit_purchase_error: "Не удалось начать оплату. Повторите попытку.",
    credit_pay_card: "Карта",
    credit_pay_crypto: "Криптовалюта",
    credits_added_to_account: "Средства зачислены на ваш счёт.",
    in_credits: "на счету",
    credit_transactions: "Транзакции кредитов",
    referral_program: "Реферальная программа",
    your_referral_link: "Ваша реферальная ссылка",
    copy_link: "Копировать ссылку",
    link_copied: "Ссылка скопирована",
    total_referrals: "Всего рефералов",
    pending_referrals: "В ожидании",
    completed_referrals: "Завершённые",
    credits_earned: "Заработано кредитов",
    referral_not_eligible: "Реферальная программа сейчас недоступна.",
    referral_loading: "Загрузка реферальных данных...",
    referral_history: "История рефералов",
    no_referrals_yet: "Приглашений пока нет. Поделитесь ссылкой, чтобы начать.",
    referral_status_pending: "В ожидании",
    referral_status_completed: "Завершён",
    referral_reward_info:
      "Вы и ваш друг получаете по {{ amount }} дополнительного хранилища. Оно появляется после того, как друг пользуется аккаунтом пару дней, и остаётся у вас, пока он продолжает пользоваться Aster Mail.",
    referral_commission_info:
      "Вы получаете {{ percent }}% с каждого платежа ваших рефералов, пока они подписаны.",
    referral_max_credits: "Максимальный заработок: {{ value }} в год",
    referral_gauge_earned_label: "Заработано",
    total_earned: "Всего заработано",
    affiliate_program: "Партнёрская программа",
    partner_headline: "Получайте от 20 до 30 % с каждой продажи",
    partner_description:
      "Если вы ведёте сайт с обзорами, блог, канал или агентство, подайте заявку на денежную комиссию вместо бонусов на счёт. Вы получаете её с каждого платежа в веб-версии от приглашённого вами подписчика, пока действует его подписка.",
    partner_apply: "Подать заявку",
    partner_contact_higher: "Узнать о более высоких ставках",
    partner_contact: "Связаться с нами",
    partner_contact_subject: "Партнёрская программа",
    partner_pending_title: "Ваша заявка на рассмотрении",
    partner_pending_description:
      "Вы подали заявку {{ date }}. Мы ответим на адрес электронной почты, указанный в заявке.",
    partner_apply_title: "Заявка на участие в партнёрской программе",
    partner_apply_description:
      "Расскажите о своей компании и о том, как вы планируете представить Aster.",
    partner_field_company: "Компания",
    partner_field_website: "Сайт",
    partner_field_contact_name: "Ваше имя",
    partner_field_contact_email: "Адрес электронной почты",
    partner_field_site_type: "Чем вы управляете",
    partner_field_audience: "Посетители или подписчики в месяц",
    partner_field_commission: "Ставка комиссии",
    partner_field_plan: "Как вы планируете продвигать Aster",
    partner_company_placeholder: "Пример Обзоры",
    partner_contact_name_placeholder: "Саша Иванов",
    partner_plan_placeholder:
      "Я добавлю Aster в свой гид по приватной почте и сделаю видеообзор.",
    partner_site_type_review_site: "Сайт с обзорами или сравнениями",
    partner_site_type_blog: "Блог или издание",
    partner_site_type_video: "Видеоканал или соцсети",
    partner_site_type_agency: "Агентство или консалтинг",
    partner_site_type_other: "Другое",
    partner_audience_under_10k: "Менее 10 000",
    partner_audience_10k_100k: "От 10 000 до 100 000",
    partner_audience_100k_1m: "От 100 000 до 1 миллиона",
    partner_audience_over_1m: "Более 1 миллиона",
    partner_commission_20: "20 %",
    partner_commission_30: "30 %",
    partner_commission_higher: "Более 30 %",
    partner_choose: "Выберите вариант",
    partner_higher_rate_hint:
      "Укажите в плане желаемую ставку и аудиторию, которую вы можете охватить.",
    device_type_desktop: "Компьютер",
    device_type_mobile: "Телефон",
    device_type_web: "Веб-браузер",
    partner_plan_hint:
      "Укажите страницы, подборки или видео, где появится Aster.",
    partner_apply_note:
      "Мы используем эти данные только для рассмотрения заявки. Комиссия ограничена 5000 $ за календарный месяц, и партнёры обязаны сообщать о её получении везде, где продвигают Aster.",
    partner_send: "Отправить заявку",
    partner_sent: "Заявка отправлена",
    partner_error_company: "Введите название компании.",
    partner_error_website: "Введите полный адрес сайта, например example.com.",
    partner_error_contact_name: "Введите своё имя.",
    partner_error_choice: "Выберите вариант.",
    partner_error_plan: "Опишите свой план: не менее 20 символов.",
    partner_error_rate_limited:
      "Вы достигли лимита заявок на сегодня. Повторите попытку завтра.",
    partner_error_send:
      "Заявка не отправлена. Повторите попытку или напишите на hello@aster.me.",
    affiliate_status_title: "Статус партнёра по программе",
    affiliate_status_description:
      "Вы участвуете в партнёрской программе Aster Mail и получаете {{ percent }}% комиссии с каждого платежа приглашённых вами подписчиков, пока они остаются подписчиками.",
    affiliate_commission_rate: "Ставка комиссии",
    affiliate_total_earned: "Всего заработано",
    affiliate_amount_owed: "Сумма к выплате",
    affiliate_paid_out: "Выплачено",
    affiliate_brand_badge: "Бренд-партнёр",
    affiliate_your_link_label: "Ваша партнёрская ссылка",
    affiliate_lifetime_cap: "Максимальный заработок в месяц: {{ value }}",
    affiliate_cap_resets_in: "Сброс через {{ days }} дн.",
    affiliate_info_hint_cap_title: "Максимальный заработок в месяц",
    affiliate_info_hint_cap:
      "Партнёрские комиссии ограничены суммой {{ value }} за календарный месяц. По достижении лимита начисление комиссий прекращается до автоматического сброса в начале следующего месяца, через {{ days }} дн.",
    affiliate_info_hint_paid_out_title: "Выплачено",
    affiliate_info_hint_paid_out:
      "Общая сумма комиссии, уже выплаченная вам по всем завершённым запросам на выплату. Это значение не сбрасывается ежемесячно.",
    affiliate_info_hint_owed_title: "Причитающаяся сумма",
    affiliate_info_hint_owed:
      "Ваш текущий невыплаченный баланс комиссии. Это сумма, доступная для запроса в качестве следующей выплаты, и она накапливается до тех пор, пока вы не запросите выплату.",
    affiliate_info_title: "Условия программы",
    affiliate_info_step_commission:
      "Комиссия начисляется по ставке {{ percent }}% от суммы платежа подписчика, до вычета применимых налогов и сборов. Она носит регулярный характер: вы получаете комиссию с каждого платежа за продление подписки приглашённого вами подписчика, пока он остаётся подписчиком, а не только с первого платежа.",
    affiliate_info_step_cap:
      "Общий заработок ограничен {{ value }} в календарный месяц на одного бренд-партнёра. Лимит автоматически сбрасывается в начале каждого месяца, и по достижении месячного лимита дополнительная комиссия не начисляется.",
    affiliate_info_step_payout:
      "Для запроса выплаты требуется минимальный доступный остаток в размере 5 $. Заявки на выплату рассматриваются вручную нашей командой и после одобрения обычно обрабатываются в течение 3-5 рабочих дней.",
    affiliate_info_step_disclosure:
      "Бренд-партнёры обязаны чётко раскрывать свои партнёрские отношения с Aster Mail везде, где продвигается программа, в соответствии с применимыми нормами раскрытия рекламной информации.",
    affiliate_info_step_tax:
      "Вы несёте единоличную ответственность за декларирование и уплату любых налогов с партнёрского дохода в вашей юрисдикции.",
    affiliate_info_step_tax_reporting:
      "Если общая сумма ваших комиссионных доходов достигает $2000 или более в течение календарного года, мы обязаны сообщить о ваших доходах в соответствующий налоговый орган. Для этого нам потребуется заполненная форма W-9 (для граждан США) или W-8BEN (для лиц, не являющихся гражданами США) в нашем архиве, а дальнейшие выплаты будут приостановлены до её получения. Если действительная форма не будет предоставлена, налоговое законодательство может потребовать от нас удержать часть будущих выплат. Мы свяжемся с вами напрямую, если это применимо к вам.",
    affiliate_info_step_account_binding:
      "Статус партнёра и бренд-партнёра привязан исключительно к одной учётной записи Aster Mail. Он не может быть предоставлен, передан или продублирован на нескольких учётных записях, принадлежащих одному и тому же лицу или организации.",
    affiliate_info_footer_note:
      "Настоящие условия вступают в силу с даты вашей регистрации и могут периодически обновляться. Если мы внесём существенное изменение, влияющее на вашу ставку комиссии, месячный лимит или условия выплаты, мы уведомим вас об этом напрямую (в приложении или по электронной почте) до вступления изменения в силу. Дальнейшее участие в программе после такого уведомления означает согласие с изменением.",
    affiliate_payout_processing_note:
      "Выплаты проверяются вручную и обычно обрабатываются в течение 3-5 рабочих дней.",
    affiliate_payout_email_subject:
      "Запрос на выплату по партнёрской программе",
    affiliate_payout_instructions:
      "Запросите выплату ниже. Мы откроем для вас предзаполненное письмо на hello@aster.me.",
    affiliate_copy_template: "Запросить выплату",
    affiliate_template_copied: "Запрос на выплату создан",
    affiliate_payout_email_body:
      "Здравствуйте,\n\nЯ хотел бы запросить выплату по партнёрской программе.\n\nID запроса: {{ request_id }}\nСтавка комиссии: {{ commission_percent }}%\nВсего заработано: {{ total_earned }}\nУже выплачено: {{ total_paid_out }}\nСумма к выплате: {{ outstanding }}\n\nСообщите, пожалуйста, о дальнейших шагах.\n\nСпасибо",
    affiliate_nothing_owed: "У вас пока нет невыплаченной суммы для запроса.",
    affiliate_payout_request_failed:
      "Не удалось создать запрос на выплату. Попробуйте ещё раз.",
    affiliate_email_link_button: "Ссылка по почте",
    affiliate_payout_amount_label: "Сумма запроса",
    affiliate_payout_amount_max: "Макс.",
    affiliate_payout_amount_invalid: "Введите корректную сумму для запроса.",
    affiliate_payout_amount_exceeds:
      "Эта сумма превышает ваш доступный остаток.",
    affiliate_payout_amount_below_minimum:
      "Минимальная сумма выплаты составляет 5 $.",
    affiliate_learn_more_irs_confirm_title: "Покинуть Aster Mail?",
    affiliate_learn_more_irs_confirm:
      "Вы собираетесь перейти на сайт IRS (irs.gov) в новой вкладке.",
    affiliate_payout_history_title: "История выплат",
    affiliate_payout_history_empty: "Пока нет запросов на выплату.",
    affiliate_payout_status_pending: "В ожидании",
    affiliate_payout_status_accepted: "Выплачено",
    affiliate_payout_status_rejected: "Отклонено",
    affiliate_payout_requested_on: "Запрошено {{ date }}",
    billing_address: "Адрес для выставления счетов",
    company_name: "Название компании",
    vat_number: "ИНН / НДС",
    address_line1: "Адрес, строка 1",
    address_line2: "Адрес, строка 2",
    city: "Город",
    state_province: "Штат / Область",
    postal_code: "Почтовый индекс",
    country: "Страна",
    save_address: "Сохранить адрес",
    address_saved: "Адрес для выставления счетов сохранён",
    address_save_failed:
      "Не удалось сохранить платёжный адрес. Попробуйте снова. Прежний адрес по-прежнему сохранён.",
    saving: "Сохранение...",
    redeem: "Активировать",
    redeeming: "Активация...",
    data_export: "Экспорт данных",
    request_export: "Запросить экспорт",
    requesting_export: "Запрос...",
    export_requested:
      "Экспорт запрошен. Вы получите письмо, когда он будет готов.",
    export_ready: "Ваш экспорт готов к загрузке.",
    export_processing: "Экспорт подготавливается...",
    download_export: "Скачать",
    export_failed:
      "Не удалось начать экспорт. Попробуйте снова. Ваша почта не изменилась.",
    biennial: "2 года",
    all_star_features: "Всё из тарифа Star, плюс:",
    all_nova_features: "Всё из тарифа Nova, плюс:",
    yahoo_import: "Почта Yahoo",
    yahoo_import_description: "Экспорт в формате MBOX или EML",
    icloud_import: "Почта iCloud",
    icloud_import_description: "Экспорт в формате MBOX или EML",
    manual_import: "Ручной импорт",
    manual_import_description: "Загрузите файлы MBOX, EML или PST",
    mbox_import: "MBOX",
    eml_import: "EML",
    delete_signature_title: "Удалить подпись",
    delete_template_title: "Удалить шаблон",
    password_label: "Пароль",
    two_factor_code_label: "Код двухфакторной аутентификации",
    type_delete_to_confirm: "Введите {word} для подтверждения",
    deleting_label: "Удаление...",
    delete_account_button: "Удалить аккаунт",
    alias_is_available: "Этот псевдоним доступен.",
    alias_not_available: "Этот псевдоним занят. Другой обычно подходит.",
    checking_availability: "Проверка доступности...",
    domain_promo_title: "Используйте свой собственный домен",
    domain_promo_cta: "Привязать домен",
    allow_sender: "Разрешить отправителя",
    sender_added_to_allowlist: "Отправитель добавлен в список разрешённых",
    vacation_reply_edit: "Редактировать автоответ",
    vacation_reply_setup: "Настроить автоответ",
    show_badges_in_signature: "Показывать значки в письмах",
    import_how_it_works: "Как это работает",
    regroup_conversations_title: "Цепочки писем",
    regroup_conversations_label: "Заново сгруппировать импортированные цепочки",
    regroup_conversations_description:
      "Если ответы из импортированной почты отображаются как отдельные письма, Aster снова проверяет почту и добавляет каждый ответ в его цепочку.",
    regroup_conversations_button: "Сгруппировать",
    regroup_conversations_done: "Цепочки писем обновлены.",
    regroup_conversations_failed:
      "Не удалось сгруппировать цепочки писем. Повторите попытку через минуту.",
    import_oauth_title: "Подключение аккаунта",
    import_labels_title: "Письма с несколькими ярлыками",
    import_labels_description:
      "Если в другом аккаунте используются ярлыки, у одного письма их может быть несколько. Aster помещает каждое письмо в одну папку и добавляет ярлык Aster для каждого его ярлыка, чтобы письмо можно было найти под любым из них.",
    import_manual_title: "Ручной импорт",
    import_oauth_button: "OAuth",
    import_manual_button: "Вручную",
    import_oauth_coming_soon: "Скоро",
    connected_accounts_title: "Подключённые аккаунты",
    connected_accounts_fallback_name: "Подключённый аккаунт",
    connected_accounts_none: "Нет подключённых аккаунтов",
    connected_accounts_last_sync: "Последняя синхронизация: {{ time }}",
    connected_accounts_never_synced: "Ни разу не синхронизировано",
    connected_accounts_emails: "{{ count }} писем",
    connected_accounts_emails_one: "{{ count }} письмо",
    connected_accounts_emails_few: "{{ count }} письма",
    connected_accounts_syncing: "Синхронизация...",
    connected_accounts_sync_now: "Синхронизировать",
    connected_accounts_disconnect: "Отключить",
    connected_accounts_error:
      "У этого связанного аккаунта возникли проблемы с синхронизацией. Aster Mail автоматически повторит попытку.",
    connected_accounts_app_password_needed:
      "Не удалось войти. Для этой учётной записи нужен пароль приложения, а не обычный пароль.",
    connected_accounts_password_reauth_needed:
      "Не удалось войти. Измените учётную запись, чтобы обновить пароль.",
    connected_accounts_reauth_needed:
      "Чтобы продолжить синхронизацию, нажмите «Переподключить» и войдите снова.",
    connected_accounts_reconnect: "Переподключить",
    connected_accounts_enabled: "Включено",
    connected_accounts_disabled: "Отключено",
    oauth_import_success: "Аккаунт {{ provider }} подключён",
    oauth_import_error:
      "Не удалось подключить аккаунт: {{reason}}. Попробуйте снова или выберите другого провайдера.",
    oauth_import_loading: "Подключение к {{ provider }}...",
    feature_locked:
      "Это входит в тариф {{plan}}. Повысьте тариф, чтобы включить эту функцию.",
    available_on_plan: "Доступно на тарифе {{plan}} и выше",
    carddav_locked: "Импорт контактов из CardDAV-совместимых сервисов",
    contact_merge_locked: "Объединение дублирующихся контактов",
    encrypted_export_locked: "Экспорт данных со сквозным шифрованием",
    mail_section: "Почта",
    about: "О приложении",
    scan_qr_code_description:
      "Отсканируйте QR-код любым удобным приложением-аутентификатором",
    cant_scan_enter_manually: "Не удаётся отсканировать? Введите код вручную:",
    save_backup_codes_description:
      "Сохраните эти резервные коды в безопасном месте. Вы сможете использовать их для доступа к аккаунту, если потеряете устройство-аутентификатор.",
    two_factor_other_devices_signed_out:
      "Aster завершил сеансы на других ваших устройствах. Чтобы снова ими пользоваться, войдите и введите код из приложения-аутентификатора.",
    copy_all_codes: "Копировать все коды",
    backup_codes: "Резервные коды",
    regenerate_backup_codes: "Создать новые резервные коды",
    regenerate_backup_codes_description:
      "Заменяет оставшиеся коды на 10 новых одноразовых резервных кодов.",
    backup_codes_regenerated: "Созданы новые резервные коды",
    authenticator_or_backup_code: "Код из приложения или резервный код",
    disable_2fa_code_hint:
      "Введите 6-значный код из приложения-аутентификатора или один из резервных кодов, если аутентификатор недоступен.",
    rotate_encryption_keys: "Обновить ключи шифрования",
    key_rotation_required: "Требуется обновление ключей",
    forward_secrecy_protection: "Защита прямой секретности",
    keys_rotated_successfully: "Ключи обновлены",
    encryption_keys_updated: "Ваши ключи шифрования обновлены",
    current_key_age: "Возраст текущего ключа",
    rotate_keys_description_manual:
      "Введите пароль, чтобы обновить ключи шифрования.",
    rotate_keys_description_required:
      "Пришло время обновить ключи шифрования. Введите пароль, чтобы создать новые ключи.",
    rotating: "Обновление...",
    rotate_keys: "Обновить ключи",
    key_rotation_prune_warning:
      "Эта ротация удалит ваши самые старые ключи (количество: {{count}}). После этого вы не сможете открыть письма, зашифрованные только этими ключами, и это действие необратимо.",
    key_rotation_prune_warning_one:
      "Эта ротация удалит ваш самый старый ключ. После этого вы не сможете открыть письма, зашифрованные только этим ключом, и это действие необратимо.",
    key_rotation_history_kept:
      "Ваш аккаунт хранит прежние ключи, поэтому уже полученные письма остаются доступными.",
    bulk_unsubscribe: "Массовая отписка",
    senders_unsubscribed: "Отписано отправителей: {{ count }}",
    senders_unsubscribed_one: "Отписан {{ count }} отправитель",
    opened_in_browser:
      "{{ count }} архивировано - может потребоваться подтверждение вручную",
    could_not_unsubscribe: "{{ count }} не удалось отписать",
    some_messages_not_archived: "Некоторые письма не были архивированы",
    unsubscribing: "Отписка...",
    scanning: "Сканирование...",
    all_clear: "Всё чисто",
    no_subscriptions_found: "Подписки не найдены",
    no_encryption_key_description:
      "Ваш ключ шифрования будет сгенерирован автоматически",
    encryption_banner_subtitle:
      "Aster хранит вашу почту в зашифрованном виде, поэтому мы не можем её прочитать. Письма между пользователями Aster также шифруются на вашем устройстве перед отправкой.",
    storage_format_description:
      "Выберите, где хранить ваши зашифрованные файлы и статический контент.",
    storage_format_ipfs_confirm_description:
      "Вы уверены, что хотите переключиться на сквозное зашифрованное IPFS?",
    quiet_hours_schedule_description:
      "Установите время начала и окончания тихих часов",
    conversation_grouping_description:
      "Группировать письма из одной переписки вместе",
    conversation_grouping_confirm_description:
      "Каждое письмо будет отображаться во входящих отдельным элементом, а не вместе с ответами на него. Это может затруднить отслеживание цепочек писем.",
    show_message_size_description:
      "Отображать размер каждого письма в списке входящих",
    auto_save_recipients_description:
      "Автоматически запоминать адреса, на которые вы отправляете письма, для быстрого набора",
    disable_recent_recipients_description:
      "Все сохранённые недавние получатели будут безвозвратно удалены. Это действие нельзя отменить.",
    default_email_app_description:
      "Открывать ссылки mailto: в Aster Mail вместо стандартного почтового приложения",
    default_email_app_desktop_description:
      "Открывайте в Aster Mail почтовые ссылки из браузера и других приложений",
    default_email_app_confirm_in_settings:
      "Чтобы завершить, выберите Aster Mail в качестве почтового приложения в открывшемся окне системных настроек.",
    default_email_app_change_in_settings:
      "Чтобы почтовые ссылки больше не открывались в Aster Mail, выберите другое почтовое приложение в открывшемся окне системных настроек.",
    payment_failed_warning:
      "Последнее списание со способа оплаты не прошло. Чтобы сохранить тариф, обновите способ оплаты в разделе Настройки, Оплата. Почта при этом не затрагивается.",
    prices_in_usd_note:
      "Цены указаны в долларах США. Итоговая сумма определяется при оплате.",
    prices_converted_note:
      "Цены пересчитаны из долларов США и являются приблизительными. Точную сумму, включая комиссию за конвертацию, вы увидите при оформлении заказа.",
    switch_billing_description:
      "Период оплаты будет переключён немедленно. Пропорциональный кредит или доплата будут применены к следующему счёту.",
    switch_billing_savings:
      "Переход на годовую оплату экономит вам {{amount}} в год.",
    plan_change_confirm_title: "Подтвердить смену тарифа",
    plan_change_confirm_description:
      "Переход на {{plan}}. Оставшееся время текущего тарифа будет зачтено в новый план.",
    plan_change_confirm_switch_description:
      "Переход на {{plan}}. Неиспользованное время текущего тарифа будет зачтено в счёт нового.",
    plan_change_credit: "Кредит с текущего тарифа",
    yearly_switch_description:
      "Ваш тариф сейчас переходит на годовую оплату. Сегодня вы платите годовую цену за вычетом кредита за неиспользованную часть этого месяца.",
    yearly_switch_credit: "Кредит за оставшуюся часть месяца",
    yearly_switch_discount_ends:
      "Ваша текущая скидка не переносится на годовую оплату, поэтому сумма выше её не учитывает.",
    yearly_switch_preview_failed:
      "Не удалось загрузить сумму к оплате сегодня. Закройте это окно и попробуйте снова.",
    plan_change_due_today: "К оплате сегодня",
    plan_change_preview_failed:
      "Не удалось загрузить расчёт стоимости. Попробуйте ещё раз.",
    plan_change_confirm_button: "Подтвердить и оплатить",
    plan_change_confirming: "Обработка...",
    promo_error_invalid:
      "Этот промокод недействителен. Проверьте код и повторите попытку.",
    promo_error_expired:
      "Срок действия этого промокода истек, или он больше недоступен.",
    promo_error_not_for_plan: "Этот промокод не действует для этого тарифа.",
    promo_error_not_for_plan_change:
      "Этот промокод нельзя использовать при смене тарифа.",
    promo_error_discount_active:
      "К вашей подписке уже применена скидка, поэтому добавить другой промокод нельзя.",
    promo_error_same_plan:
      "У вас уже этот тариф. Промокоды действуют при переходе на другой тариф.",
    promo_error_not_upgrade:
      "Промокоды действуют при переходе на более высокий тариф.",
    promo_error_card_only: "Этот промокод действует только при оплате картой.",
    promo_error_with_credits:
      "Нельзя использовать промокод и средства на счёте в одном платеже.",
    promo_error_not_for_addon: "Промокоды нельзя применять к дополнениям.",
    promo_error_generic:
      "Не удалось проверить промокод. Повторите попытку чуть позже.",
    plan_change_discount_amount: "Скидка {{amount}}",
    plan_change_discount_once: "{{discount}} на этот платеж",
    plan_change_discount_forever: "{{discount}} на каждый платеж",
    plan_change_discount_months: "{{discount}} на {{count}} мес.",
    plan_change_discount_months_one: "{{discount}} на {{count}} месяц",
    plan_change_discount_months_other: "{{discount}} на {{count}} мес.",
    plan_change_discount_label: "Промокод {{code}}",
    plan_change_price_before_discount: "Цена без скидки",
    plan_change_promo_applied:
      "Промокод {{code}} применен. Сегодня вы экономите {{amount}}.",
    plan_change_promo_remove: "Удалить",
    billing_banner_subtitle:
      "Повысьте тариф или приобретите дополнительное хранилище для защиты вашей конфиденциальности.",
    storage_addons_monthly_note:
      "Дополнения продлеваются каждый месяц и оплачиваются отдельно от тарифа. При оплате криптовалютой вы сами выбираете срок предоплаты.",
    storage_addons_yearly_note:
      "Дополнения продлеваются каждый год и оплачиваются отдельно от тарифа. При оплате криптовалютой вы выбираете срок предоплаты.",
    storage_addon_supernova_nudge:
      "Если вам нужно больше 1 ТБ, рассмотрите тариф Supernova с 5 ТБ хранилища.",
    storage_addon_add_size: "Добавить {{size}}",
    storage_addon_usage_near:
      "Хранилище почти заполнено. Добавьте место, чтобы продолжать получать почту.",
    storage_addon_usage_full:
      "Хранилище заполнено. Добавьте место, чтобы продолжать получать почту.",
    bill_addon_summary: "{size} дополнительного хранилища",
    bill_addon_pick_size: "Выберите, сколько добавить",
    storage_addons_description:
      "Чтобы получить больше места, добавьте зашифрованное хранилище к своему аккаунту.",
    storage_purchase_coming_soon: "Дополнительное хранилище скоро появится.",
    confirm_cancel_addon_description:
      "Отменить это дополнение хранилища? Дополнительное место останется доступным до конца текущего расчётного периода.",
    free_plan_description:
      "Платные тарифы дают больше места, больше псевдонимов и собственные домены.",
    free_plan_banner_title: "Вы используете бесплатный тариф",
    usage_overview_description:
      "Отслеживайте текущее использование функций вашего тарифа.",
    cancel_confirm_description:
      "Отменить подписку? Ваш тариф останется активным до конца текущего расчётного периода.",
    cancel_password_error:
      "Не удалось отменить тариф. Проверьте пароль и попробуйте снова. Тариф и оплата не изменились.",
    credits_description:
      "Зарабатывайте кредиты через рефералов, промокоды и подарочные карты. Кредиты можно использовать для продления тарифа.",
    use_credits_for_renewals_description:
      "Автоматически применять баланс кредитов для продления тарифа и дополнений. Если баланса недостаточно, остаток будет списан с вашего способа оплаты.",
    referral_program_description:
      "Пригласите друга в Aster Mail. Вы оба получите {{ amount }} дополнительного хранилища, как только он начнёт пользоваться аккаунтом.",
    referral_not_eligible_description: "Попробуйте позже.",
    billing_address_description:
      "Добавьте платёжные реквизиты для отображения в счетах.",
    data_export_description:
      "Скачайте копию всех данных, включая письма, контакты и настройки.",
    delete_signature_message:
      "Удалить эту подпись? Это действие нельзя отменить.",
    delete_template_message:
      "Удалить этот шаблон? Это действие нельзя отменить.",
    all_info_permanently_deleted:
      "Вся ваша информация будет безвозвратно удалена.",
    domain_promo_subtitle:
      "Привяжите свой домен для отправки и получения почты с персональным адресом",
    domain_purchase_banner_title: "Получите собственный почтовый домен",
    domain_purchase_banner_subtitle:
      "Найдите, купите и начните получать почту за секунды. DNS настраивается автоматически.",
    domain_purchase_banner_cta: "Купить домен",
    domain_purchase_title: "Купить домен",
    domain_purchase_search_placeholder: "Поиск доменного имени",
    domain_purchase_per_year: "{{price}}/год",
    domain_purchase_term_total: "{{price}} всего",
    domain_purchase_how_heading: "Как это работает",
    domain_purchase_spec_heading: "Сведения о домене",
    domain_purchase_spec_registrar_value: "NameSilo, аккредитован ICANN",
    domain_purchase_spec_transfer: "Блокировка переноса",
    domain_purchase_spec_transfer_value:
      "60 дней после регистрации по правилам ICANN",
    domain_purchase_spec_records: "DNS-записи, которые можно добавить",
    domain_purchase_spec_setup: "Время настройки",
    domain_purchase_spec_setup_value: "Около минуты после оплаты",
    domain_purchase_after_heading: "После оплаты",
    domain_purchase_how_search_title: "Найдите имя",
    domain_purchase_how_search_desc:
      "Aster проверяет каждую зону, которую продаёт, и показывает цену первого года и цену продления для каждой.",
    domain_purchase_how_pay_title: "Оплатите безопасно",
    domain_purchase_how_pay_desc:
      "Выберите срок от 1 до 3 лет и оплатите на странице Stripe. Цену продления вы видите до оплаты.",
    domain_purchase_how_live_title: "Начните пользоваться",
    domain_purchase_how_live_desc:
      "Aster регистрирует домен, добавляет почтовые DNS-записи и примерно за минуту готовит его для новых адресов.",
    domain_purchase_faq_heading: "Частые вопросы",
    domain_purchase_faq_registrar_q: "Где регистрируется домен?",
    domain_purchase_faq_registrar_a:
      "Aster регистрирует его для вас через NameSilo, регистратора, аккредитованного ICANN. Чтобы позже перенести домен к другому регистратору, обратитесь в поддержку. ICANN блокирует новые регистрации на первые 60 дней.",
    domain_purchase_faq_renew_q: "Как работает продление?",
    domain_purchase_faq_renew_a:
      "При включённом автопродлении Aster присылает вам цену по почте, а затем списывает оплату с сохранённой карты за 30 дней до окончания срока домена. Вы можете отключить его и продлевать домен самостоятельно.",
    domain_purchase_faq_web_q: "Можно ли использовать домен для сайта?",
    domain_purchase_faq_web_a:
      "Да. В управлении DNS можно направить домен на сайт или добавить любые другие записи.",
    domain_purchase_faq_refund_q: "Можно ли вернуть деньги?",
    domain_purchase_faq_refund_a:
      "Регистрация окончательна после создания домена. Если домен станет недоступен до того, как Aster его зарегистрирует, оплата будет возвращена автоматически.",
    domain_purchase_faq_own_q: "Уже есть домен?",
    domain_purchase_faq_own_a:
      "Добавьте его в Настройках, в разделе Домены. Aster покажет DNS-записи, которые нужно добавить у вашего текущего регистратора.",
    domain_purchase_taken: "Занят",
    domain_purchase_unchecked: "Не проверен",
    domain_purchase_unchecked_hint:
      "Сейчас не удалось проверить этот домен. Попробуйте позже.",
    domain_purchase_no_results: "Доступных доменов не найдено",
    domain_purchase_renews_at: "Продление: {{price}}/год",
    domain_purchase_years: "Срок регистрации",
    domain_purchase_search_hint:
      "Введите название или полный домен, например yourname.ru.",
    domain_purchase_status_available: "Свободен",
    domain_purchase_taken_note:
      "Этот домен уже зарегистрирован. Попробуйте одну из зон ниже.",
    domain_purchase_not_offered: "Не продается",
    domain_purchase_tld_not_offered:
      "Aster не продает домены .{{tld}}. Попробуйте одну из зон ниже.",
    domain_purchase_first_year: "Первый год",
    domain_purchase_first_year_then: "Первый год, затем {{price}} в год",
    domain_purchase_per_year_note: "В год",
    domain_purchase_col_domain: "Домен",
    domain_purchase_col_renewal: "Продление",
    domain_purchase_select: "Выбрать",
    domain_purchase_select_domain: "Выбрать {{domain}}",
    domain_purchase_other_endings: "Другие зоны",
    domain_purchase_no_results_hint:
      "Попробуйте другое слово или более короткое название.",
    domain_purchase_included_privacy_desc:
      "Ваше имя и контактные данные не попадают в публичную запись WHOIS, если реестр это разрешает.",
    domain_purchase_included_dns_desc:
      "Aster сам добавляет все DNS-записи для почты.",
    domain_purchase_included_addresses_title: "Адреса на вашем домене",
    domain_purchase_included_addresses_desc:
      "Создавайте адреса на домене. Они учитываются в лимите адресов вашего тарифа.",
    domain_purchase_renewal_heading: "Продление",
    domain_purchase_included_renewal_desc:
      "Продлевайте автоматически или вручную до истечения срока домена.",
    domain_purchase_renews_on:
      "Истекает {{date}}. Продлевается автоматически за {{price}} в год.",
    domain_purchase_expires_on_many:
      "Срок действия этих доменов истекает {{date}}. Чтобы сохранить их, продлите их до этой даты за {{price}} в год в сумме.",
    domain_purchase_expires_on:
      "Истекает {{date}}. Чтобы сохранить домен, продлите его до этой даты за {{price}} в год.",
    domain_purchase_card_note: "Оплата проходит на защищенной странице Stripe.",
    domain_purchase_one_year: "1 год",
    domain_purchase_n_years: "{{count}} года",
    domain_purchase_pay_with: "Оплатить",
    domain_purchase_pay_card: "Картой",
    domain_purchase_buy: "Купить за {{price}}",
    domain_purchase_error: "Не удалось завершить покупку. Попробуйте ещё раз.",
    domain_purchase_error_taken:
      "Этот домен только что заняли. Выберите другой.",
    domain_purchase_error_item_taken:
      "Домен {{domain}} только что заняли. Удалите его из заказа и повторите попытку.",
    domain_purchase_error_order_not_allowed:
      "Сейчас этот заказ недоступен для вашего аккаунта. Выберите меньше доменов или более короткий срок либо обратитесь в поддержку.",
    domain_purchase_error_limit:
      "Вы достигли лимита доменов для вашего тарифа. Перейдите на более высокий тариф, чтобы добавить ещё.",
    domain_purchase_error_slow_down:
      "Сейчас слишком много заказов доменов. Завершите текущие или дождитесь их обработки.",
    domain_purchase_setting_up_label: "Подождите, мы всё настраиваем",
    domain_purchase_agree_label:
      "Я принимаю {{aster}}, {{registrar}} и {{icann}}.",
    domain_purchase_agree_details:
      "Aster регистрирует {{domain}} для вас через NameSilo, регистратора, аккредитованного ICANN. После создания домена регистрация окончательна.",
    domain_purchase_agree_required: "Примите условия, чтобы продолжить.",
    domain_purchase_detail_renewal: "Продление",
    domain_purchase_detail_term: "Регистрация",
    domain_purchase_detail_term_value: "От 1 до 3 лет",
    domain_purchase_detail_email: "Почта",
    domain_purchase_detail_email_value: "Готов для Aster Mail",
    domain_purchase_taken_short: "Уже зарегистрирован кем-то другим",
    domain_purchase_unchecked_short: "Повторите попытку чуть позже",
    domain_purchase_progress_title: "Настройка {{domain}}",
    domain_purchase_step_payment: "Платёж получен",
    domain_purchase_step_registering: "Резервируем ваш домен",
    domain_purchase_step_dns: "Настраиваем DNS-записи",
    domain_purchase_step_activating: "Готовим ваши почтовые ящики",
    domain_purchase_step_done: "Домен активен",
    domain_purchase_done_note:
      "Теперь вы можете создавать адреса на этом домене.",
    domain_purchase_slow_note:
      "Это занимает больше времени, чем обычно. Мы завершим настройку в фоновом режиме и сообщим по почте.",
    domain_purchase_refunded:
      "Этот домен стал недоступен до того, как мы успели его зарегистрировать. Платёж возвращён.",
    domain_purchase_try_instead: "Попробуйте один из этих вариантов",
    domain_purchase_empty_subtitle:
      "Введите слово, имя или полный домен. Мы проверим все продаваемые окончания и покажем, что свободно.",
    domain_purchase_empty_included:
      "В каждый домен входят настроенный за вас DNS, неограниченные адреса и приватность WHOIS, если реестр это разрешает.",
    domain_purchase_terms_inline:
      "Домены регистрируются через NameSilo. Совершая покупку, вы принимаете {{aster}}, {{registrar}} и {{icann}}. После создания домена регистрация не отменяется.",
    domain_purchase_empty_title: "Введите название, чтобы начать поиск",
    domain_purchase_search_failed:
      "Не удалось выполнить поиск. Попробуйте ещё раз.",
    domain_purchase_search_rate_limited:
      "Слишком много запросов. Попробуйте ещё раз через минуту.",
    domain_purchase_retry: "Повторить",
    domain_purchase_step_choose: "Выберите имя",
    domain_purchase_step_checkout: "Оплата",
    domain_purchase_step_activate: "Запуск",
    domain_purchase_steps_label: "Этапы покупки",
    domain_dns_checked: "Записи проверены",
    domain_dns_records_load_failed: "Не удалось загрузить записи этого домена.",
    domain_dns_record_found: "Найдена",
    domain_dns_record_missing: "Пока не найдена",
    domain_dns_check_records: "Проверить записи",
    domain_dns_filter_placeholder: "Фильтр доменов",
    domain_dns_preview_title: "Записи, которые Aster добавляет за вас",
    domain_dns_preview_desc:
      "Когда вы покупаете домен, Aster создаёт эти записи, чтобы почта заработала сразу. Рядом можно добавить записи для сайта или других сервисов.",
    domain_dns_preview_mx:
      "Доставляет письма на ваш домен в почтовый ящик Aster.",
    domain_dns_preview_spf:
      "Указывает серверы, которые могут отправлять почту с вашего домена.",
    domain_dns_preview_dkim:
      "Подписывает исходящие письма, чтобы другие провайдеры могли их проверить.",
    domain_dns_preview_dmarc:
      "Сообщает другим провайдерам, что делать с письмами, подделывающими ваш домен.",
    domain_settings_defaults_title: "Входит в каждый домен",
    domain_settings_registrar: "Регистратор",
    domain_settings_registrar_desc:
      "NameSilo, регистратор, аккредитованный ICANN. Чтобы перенести домен, обратитесь в поддержку.",
    domain_settings_payments: "Платежи",
    domain_dns_connect_domain: "Подключить свой домен",
    domain_dns_empty_desc:
      "Купите домен или подключите свой, чтобы управлять его DNS-записями здесь.",
    domain_dns_empty_title: "Доменов пока нет",
    domain_dns_filter_empty: "Нет доменов, подходящих под фильтр.",
    domain_dns_connected_desc:
      "Эти домены используют другого DNS-провайдера. Добавьте туда эти записи, а затем проверьте их здесь.",
    domain_dns_connected_title: "Подключенные домены",
    domain_dns_status_ready: "Все записи найдены",
    domain_dns_status_partial: "Найдено записей: {{found}} из {{total}}",
    domain_dns_show_records: "Показать записи",
    domain_dns_hide_records: "Скрыть записи",
    domain_dns_expires_soon:
      "Истекает {{date}} и не продлится автоматически. Продлите его, чтобы сохранить домен.",
    domain_purchase_intro_title: "Найдите свой почтовый домен",
    domain_purchase_intro_sub:
      "Ответьте на два вопроса, чтобы увидеть доступные домены.",
    domain_purchase_intro_name_q:
      "Какое имя вы хотите? Ваш бизнес, ваш проект или ваше собственное имя.",
    domain_purchase_intro_name_ph:
      "Введите название, например harborcoffee или alexcarter",
    domain_purchase_intro_tld_q: "Есть любимое окончание?",
    domain_purchase_intro_cta: "Показать доступные домены",
    domain_purchase_intro_skip: "Пропустить и перейти к поиску",
    domain_purchase_intro_replay: "Показать пошаговое начало снова",
    domain_purchase_intro_examples: "Или начните с примера",
    domain_purchase_intro_tld_title: "Теперь выберите окончание",
    domain_purchase_intro_tld_sub:
      "Окончание влияет на цену и характер адреса. Если сомневаетесь, оставьте «Все», чтобы увидеть всё, что подходит.",
    domain_purchase_results_for: "Результаты для {{name}}",
    domain_purchase_results_for_sub:
      "Выберите домен. Оплата занимает около минуты, и новый адрес сможет принимать почту сразу после её завершения.",
    domain_purchase_change_name: "Изменить название",
    domain_purchase_purchased_desc:
      "Домены, купленные через Aster, появляются здесь и автоматически работают как собственные домены. Выберите имя, оплатите и пользуйтесь сразу.",
    domain_purchase_filter_price: "Максимальная цена",
    domain_purchase_filter_price_any: "Любая цена",
    domain_purchase_more_suggestions: "Предложить ещё варианты",
    domain_purchase_sort_by: "Сортировать по",
    domain_purchase_results_heading: "Результаты",
    domain_purchase_total_results: "Всего результатов: {{count}}",
    domain_purchase_total_results_one: "Всего результатов: {{count}}",
    domain_purchase_save_percent: "Скидка {{percent}}%",
    domain_purchase_cart: "Корзина",
    domain_purchase_add_to_cart_short: "В корзину",
    domain_purchase_cart_empty: "Корзина пуста",
    domain_purchase_cart_empty_hint: "Найдите имя и выберите В корзину.",
    domain_purchase_cart_first_year: "Итого за первый год",
    domain_purchase_nav_pricing: "Цены",
    domain_purchase_nav_connect: "Подключить домен",
    domain_purchase_nav_search: "Найти домен",
    domain_purchase_pricing_filter: "Фильтр зон",
    domain_purchase_pricing_empty: "Нет зон, подходящих под запрос.",
    domain_purchase_sample_prices:
      "Примеры цен для {{name}}. Найдите свой домен, чтобы узнать его цену.",
    domain_transfer_in_support: "Спросить поддержку о переносе домена",
    domain_transfer_in_subject: "Перенос домена в Aster",
    domain_purchase_prices_failed:
      "Не удалось загрузить цены. Повторите попытку позже.",
    domain_purchase_withdrawal_notice:
      "Aster начинает регистрацию сразу после оплаты. После регистрации домена отказаться от заказа или получить возврат нельзя.",
    domain_purchase_auto_renew_consent:
      "Вы разрешаете Aster ежегодно списывать с вашей карты {{price}} при продлении домена. Автопродление можно отключить в разделе Мои домены в любое время.",
    domain_purchase_cart_aria: "Корзина, доменов: {{count}}",
    domain_purchase_cart_aria_one: "Корзина, доменов: {{count}}",
    domain_purchase_add_to_cart: "Добавить {{domain}} в корзину",
    domain_purchase_remove_from_cart: "Удалить {{domain}} из корзины",
    domain_purchase_checkout: "Оформить заказ",
    domain_purchase_one_domain: "1 домен",
    domain_purchase_n_domains: "Доменов: {{count}}",
    domain_purchase_cart_full:
      "В корзину помещается не более {{count}} доменов.",
    domain_purchase_search_button: "Найти",
    domain_purchase_popular_endings: "Популярные зоны",
    domain_purchase_pricing_heading: "Цены на домены",
    domain_purchase_col_ending: "Зона",
    domain_purchase_col_register: "Регистрация",
    domain_purchase_placeholder_tld: "Найдите домен {{tld}}",
    domain_purchase_order_summary: "Сводка заказа",
    domain_purchase_summary_whois: "Приватность WHOIS",
    domain_purchase_summary_dns: "Автоматическая настройка DNS",
    domain_purchase_summary_included: "Включено",
    domain_purchase_summary_not_available: "Недоступно",
    domain_purchase_total_today: "Итого сегодня",
    domain_purchase_secure_checkout: "Безопасная оплата через Stripe",
    domain_purchase_my_domains: "Мои домены",
    domain_purchase_nav_group: "Домены",
    domain_purchase_nav_dns: "Управление DNS",
    domain_purchase_dns_desc:
      "Изменяйте DNS-записи доменов, купленных через Aster.",
    domain_purchase_dns_empty_desc:
      "Когда вы купите домен, его DNS-записями можно будет управлять здесь.",
    domain_purchase_settings_renewal_title: "Продление",
    domain_purchase_settings_renewal_desc:
      "Выберите домены, которые продлеваются автоматически до окончания срока.",
    domain_purchase_settings_addresses_title: "Адреса и отправка",
    domain_purchase_settings_addresses_desc:
      "Создавайте адреса, настройте адрес для всей почты и проверьте состояние DNS в настройках.",
    domain_purchase_orders_error:
      "Не удалось загрузить домены. Повторите попытку.",
    domain_purchase_hero_title: "Найдите домен для своей почты",
    domain_purchase_hero_title_accent: "домен",
    domain_purchase_tld_kind_generic:
      "Общая зона. Зарегистрировать может любой.",
    domain_purchase_tld_kind_https:
      "Общая зона. Сайты должны использовать HTTPS, почта работает как обычно.",
    domain_purchase_tld_kind_country_open:
      "Код страны {{country}}, открыт для всех в мире.",
    domain_purchase_tld_kind_country_local:
      "Код страны {{country}}. Реестр может требовать местный адрес или присутствие.",
    domain_purchase_tld_info_label: "О зоне .{{tld}}",
    domain_purchase_hero_sub:
      "Введите имя, и Aster настроит домен для вашей почты.",
    domain_purchase_buy_action: "Купить",
    domain_purchase_buy_domain: "Купить {{domain}}",
    domain_purchase_included_heading: "Что входит в стоимость домена",
    domain_purchase_renew: "Продлить",
    domain_purchase_manage: "Управление",
    domain_purchase_manage_description:
      "Проверьте эту регистрацию и продлите ее до окончания срока.",
    domain_purchase_manage_status: "Статус",
    domain_purchase_manage_status_active: "Активен",
    domain_purchase_manage_status_expiring: "Скоро истекает",
    domain_purchase_manage_registered: "Зарегистрирован",
    domain_purchase_manage_expires: "Истекает",
    domain_purchase_manage_term: "Срок",
    domain_purchase_manage_paid: "Оплачено",
    domain_purchase_manage_auto_renew_note:
      "Этот домен не продлевается автоматически. Чтобы сохранить его, продлите его до даты окончания срока.",
    domain_purchase_auto_renew_label: "Продлевать автоматически",
    domain_purchase_auto_renew_hint:
      "Aster списывает оплату с вашей карты раз в год и присылает цену по почте за 15 дней до каждого списания. Автопродление можно отключить в разделе Мои домены в любое время.",
    domain_purchase_manage_auto_renew_on_note:
      "Aster списывает оплату с сохранённой карты за 30 дней до окончания срока и присылает цену по почте за 15 дней до этого.",
    domain_purchase_manage_auto_renew_error:
      "Не удалось изменить автопродление. Повторите попытку.",
    domain_purchase_manage_dns: "Управление DNS",
    domain_purchase_manage_support_note:
      "По вопросам оплаты или возврата средств свяжитесь с поддержкой.",
    domain_purchase_manage_support_subject: "Помощь с {{domain}}",
    domain_manage_tab_registration: "Регистрация",
    domain_manage_summary_renews:
      "Активен до {{date}}. Продлевается автоматически.",
    domain_manage_summary_expires:
      "Активен до {{date}}. Продлите его заранее, чтобы сохранить.",
    domain_manage_summary_lapsed: "Истёк {{date}}.",
    domain_manage_dns_note:
      "Добавляйте записи для сайта, подтверждений и других сервисов. Изменения обычно вступают в силу в течение часа.",
    domain_manage_dns_unavailable:
      "Aster не обслуживает DNS этого домена, поэтому управляйте записями там, где вы его зарегистрировали.",
    domain_manage_open_mail_setup: "Открыть настройку почты",
    domain_manage_renew_title: "Продлить сейчас",
    domain_manage_renew_hint:
      "Оплатите следующий срок сейчас, не дожидаясь даты продления.",
    domain_manage_details_title: "Сведения",
    domain_manage_renewal_title: "Продление",
    domain_manage_help_title: "Перенос и поддержка",
    domain_manage_support_hint:
      "Напишите нашей команде об оплате, переносе или DNS этого домена.",
    domain_manage_back_to_list: "Назад к моим доменам",
    domain_manage_missing_title: "Домен не найден",
    domain_manage_missing_desc:
      "Этого домена нет в вашем аккаунте, или его не удалось загрузить. Вернитесь к списку и попробуйте снова.",
    domain_manage_dns_unavailable_title: "DNS управляется не здесь",
    domain_transfer_button: "Перенести",
    domain_transfer_title: "Перенос домена",
    domain_transfer_hint:
      "Перенесите этот домен к другому регистратору. Поддержка отправит код переноса во входящие Aster.",
    domain_transfer_message:
      "Чтобы перенести {{domain}} к другому регистратору, нужен код переноса. Если продолжить, Aster откроет письмо в поддержку. Поддержка проверит, что запрос отправлен с этого аккаунта, и пришлёт код во входящие Aster. Перенос обычно занимает от 5 до 7 дней после того, как вы начнёте его у нового регистратора.",
    domain_transfer_locked_message:
      "Регистраторы не разрешают перенос в течение {{count}} дней после регистрации. Запросить перенос {{domain}} можно с {{date}}.",
    domain_transfer_confirm: "Написать в поддержку",
    domain_transfer_email_subject: "Запрос на перенос {{domain}}",
    domain_transfer_email_body:
      "Я хочу перенести {{domain}} к другому регистратору. Пришлите код переноса на этот адрес.\n\nНомер заказа: {{order_id}}\nНовый регистратор:",
    purchased_dns_title: "DNS-записи",
    purchased_dns_lock_frozen:
      "Редактирование для этого домена приостановлено. Подробности можно узнать в поддержке.",
    purchased_dns_lock_payment:
      "Редактирование выключено, потому что платёж за этот домен был отменён.",
    purchased_dns_lock_lapsed:
      "Редактирование выключено, потому что срок действия домена истёк. Продлите его, чтобы вносить изменения.",
    purchased_dns_lock_suspended:
      "Редактирование выключено, потому что домен заблокирован.",
    purchased_dns_lock_editing_off:
      "Вы можете просматривать эти записи, но редактирование сейчас недоступно.",
    purchased_dns_no_zone:
      "Aster не управляет DNS-записями этого домена. Чтобы изменить их, обратитесь в поддержку.",
    purchased_dns_unlock_title: "Подтвердите, что это вы",
    purchased_dns_add: "Добавить запись",
    purchased_dns_add_title: "Добавление записи",
    purchased_dns_edit_title: "Изменение записи",
    purchased_dns_added: "Запись добавлена",
    purchased_dns_updated: "Запись обновлена",
    purchased_dns_deleted: "Запись удалена",
    purchased_dns_delete_title: "Удалить запись?",
    purchased_dns_delete_message:
      "Вскоре после удаления запись {{type}} для {{name}} перестанет разрешаться.",
    purchased_dns_edit_record: "Изменить запись {{type}} для {{name}}",
    purchased_dns_copy_record:
      "Копировать значение записи {{type}} для {{name}}",
    purchased_dns_mail_group_tip:
      "Aster управляет этими записями, чтобы ваша почта продолжала работать. Их нельзя изменить или удалить.",
    purchased_dns_empty: "Вы ещё не добавили ни одной записи.",
    purchased_dns_limit_reached:
      "У этого домена максимальное число записей: {{count}}. Удалите одну, чтобы добавить другую.",
    purchased_dns_col_type: "Тип",
    purchased_dns_col_name: "Имя",
    purchased_dns_col_content: "Содержимое",
    purchased_dns_col_ttl: "TTL",
    purchased_dns_col_actions: "Действия",
    purchased_dns_host_hint:
      "Используйте @ для самого домена или введите поддомен, например www.",
    purchased_dns_field_ipv4: "Адрес IPv4",
    purchased_dns_field_ipv6: "Адрес IPv6",
    purchased_dns_field_target: "Цель",
    purchased_dns_field_content: "Содержимое",
    purchased_dns_field_mail_server: "Почтовый сервер",
    purchased_dns_field_caa_value: "Значение",
    purchased_dns_field_priority: "Приоритет",
    purchased_dns_field_weight: "Вес",
    purchased_dns_field_port: "Порт",
    purchased_dns_field_flags: "Флаги",
    purchased_dns_field_tag: "Тег",
    purchased_dns_ttl_one_hour: "1 час",
    purchased_dns_ttl_hours: "Часов: {{count}}",
    purchased_dns_ttl_one_day: "1 день",
    purchased_dns_ttl_days: "Дней: {{count}}",
    purchased_dns_error_required: "Заполните это поле.",
    purchased_dns_error_host:
      "Введите допустимое имя. Используйте буквы, цифры, дефисы и подчёркивания, не более 63 символов в каждой метке.",
    purchased_dns_error_protected_host:
      "Это имя зарезервировано для записей Aster Mail.",
    purchased_dns_error_apex_mx:
      "Почтовыми записями самого домена управляет Aster. Вместо этого добавьте записи MX для поддомена.",
    purchased_dns_error_apex_cname:
      "Запись CNAME нельзя использовать для самого домена. Вместо неё используйте запись A или AAAA.",
    purchased_dns_error_apex_spf:
      "Aster уже публикует запись SPF для этого домена, а у домена может быть только одна такая запись.",
    purchased_dns_error_value: "Проверьте значение и повторите попытку.",
    purchased_dns_error_ip: "Введите допустимый IP-адрес.",
    purchased_dns_error_ipv4:
      "Введите допустимый адрес IPv4, например 203.0.113.10.",
    purchased_dns_error_ipv6:
      "Введите допустимый адрес IPv6, например 2001:db8::1.",
    purchased_dns_error_private_ip:
      "Введите публичный IP-адрес. Частные, локальные и зарезервированные адреса недоступны из интернета.",
    purchased_dns_error_target:
      "Введите допустимое имя хоста, например example.com.",
    purchased_dns_error_cname_self:
      "Запись CNAME не может указывать на собственное имя.",
    purchased_dns_error_cname_conflict:
      "У имени с записью CNAME не может быть других записей. Сначала удалите другие записи или выберите другое имя.",
    purchased_dns_error_txt_length:
      "Содержимое TXT может содержать не более 2048 символов.",
    purchased_dns_error_txt_chars:
      "Содержимое TXT может содержать только стандартные печатаемые символы, без кавычек и обратных косых черт.",
    purchased_dns_error_ttl: "Выберите TTL из списка.",
    purchased_dns_error_priority: "Введите приоритет от 0 до 65535.",
    purchased_dns_error_weight: "Введите вес от 0 до 65535.",
    purchased_dns_error_port: "Введите порт от 1 до 65535.",
    purchased_dns_error_srv_host:
      "Имя SRV начинается с сервиса и протокола, например _sip._tcp.",
    purchased_dns_error_caa_flags: "Выберите для флагов значение 0 или 128.",
    purchased_dns_error_caa_tag:
      "Выберите для тега issue, issuewild или iodef.",
    purchased_dns_error_caa_value:
      "Введите значение длиной не более 255 символов, без кавычек и обратных косых черт.",
    purchased_dns_error_duplicate: "Такая запись уже существует.",
    purchased_dns_error_too_many:
      "У этого домена максимальное число записей. Удалите одну, чтобы добавить другую.",
    purchased_dns_error_protected_record:
      "Этой записью управляет Aster, поэтому её нельзя изменить.",
    purchased_dns_error_type_change:
      "Тип записи изменить нельзя. Вместо этого удалите её и добавьте новую запись.",
    purchased_dns_error_locked: "Редактирование для этого домена выключено.",
    purchased_dns_error_busy: "Регистратор занят.",
    purchased_dns_error_not_found: "Эта запись больше не существует.",
    purchased_dns_error_rate_limited: "Вы вносите изменения слишком часто.",
    purchased_dns_error_retry_in:
      "{{message}} Повторите попытку через {{count}} с.",
    purchased_dns_error_retry_in_one:
      "{{message}} Повторите попытку через {{count}} с.",
    purchased_dns_ttl_seconds: "Секунд: {{count}}",
    purchased_dns_filter_placeholder: "Фильтр записей",
    purchased_dns_filter_no_results: "Нет записей, соответствующих фильтру.",
    purchased_dns_keep_editing: "Продолжить редактирование",
    purchased_dns_error_unlock_failed:
      "Не удалось включить редактирование. Повторите попытку.",
    purchased_dns_error_generic:
      "Не удалось сохранить изменение. Повторите попытку.",
    purchased_dns_load_failed:
      "Не удалось загрузить DNS-записи. Повторите попытку.",
    purchased_dns_records_count: "Записей: {{count}}",
    purchased_dns_records_filtered: "{{shown}} из {{count}}",
    purchased_dns_records_count_one: "{{count}} запись",
    purchased_dns_managed: "Управляется Aster Mail",
    domain_purchase_exact_match: "Точное совпадение",
    domain_purchase_included_with: "Включено:",
    domain_purchase_done_next: "Другие параметры",
    domain_purchase_done_eyebrow: "Покупка завершена",
    domain_purchase_done_renews: "Зарегистрирован до {{date}}",
    domain_purchase_done_address_hint:
      "Отправляйте и получайте почту на адрес you@{{domain}}.",
    domain_purchase_done_dns_hint:
      "Направьте домен на сайт или добавьте другие записи.",
    domain_purchase_done_registration: "Открыть регистрацию",
    domain_purchase_done_registration_hint:
      "Проверьте продление, автопродление и варианты переноса.",
    purchased_dns_unlock_description:
      "Чтобы сохранить изменения DNS-записей, подтвердите свою личность. В течение 15 минут повторно спрашивать не будем.",
    domain_purchase_filter_all: "Все",
    domain_purchase_filter_available: "Доступные",
    domain_purchase_filter_taken: "Заняты",
    domain_purchase_sort_label: "Сортировка",
    domain_purchase_sort_relevance: "Релевантность",
    domain_purchase_sort_price_low: "Цена: по возрастанию",
    domain_purchase_sort_price_high: "Цена: по убыванию",
    domain_purchase_sort_az: "Имя: от A до Z",
    domain_purchase_sort_discount: "Максимальная скидка",
    domain_purchase_show_more: "Показать больше результатов",
    domain_purchase_results_count: "Результатов: {{count}}",
    domain_purchase_discount_tooltip:
      "Акционная цена первого года от нашего регистратора. Далее продление по {{price}} в год.",
    domain_purchase_purchased_info:
      "Здесь показаны домены, купленные через Aster. Мы регистрируем их для вас с конфиденциальностью WHOIS, если реестр это разрешает, автоматически настраиваем весь почтовый DNS, и вы сразу можете создавать на них адреса. Каждый домен продлевается только с вашего согласия. Если позже вы захотите перенести домен к другому регистратору, наша поддержка выполнит перенос. ICANN блокирует перенос новых регистраций в первые 60 дней.",
    domain_purchase_dont_have: "Нет домена? Купите его здесь.",
    domain_purchase_sort_price: "Сначала дешёвые",
    domain_purchase_leave_title: "Покинуть Aster Mail?",
    domain_purchase_leave_message:
      "Эта ссылка откроет {{host}} в новой вкладке.",
    domain_purchase_purchased_label: "Купленные домены",
    domain_purchase_purchased_empty: "Купленных доменов пока нет",
    domain_purchase_renewal_empty_desc:
      "После покупки домена здесь можно включить автоматическое продление, чтобы срок его действия не истёк.",
    domain_purchase_purchased_expires: "Истекает {{date}}",
    domain_purchase_purchased_in_progress: "Настраивается...",
    domain_purchase_purchased_awaiting: "Ожидает оплаты",
    domain_purchase_awaiting_note:
      "Мы ещё не получили ваш платёж. Завершите оплату, чтобы оформить заказ, или закройте это окно и оплатите позже в разделе Купленные домены.",
    domain_purchase_done_warmup:
      "Распространение DNS вашего домена по интернету может занять до часа, а крупные почтовые провайдеры поначалу осторожно относятся к новым доменам. Доставляемость улучшается по мере накопления истории домена.",
    domain_purchase_create_first_address: "Создайте свой первый адрес",
    domain_purchase_progress_note:
      "Готовим {{domain}}. Обычно это занимает около минуты.",
    domain_purchase_complete_cta: "Завершить покупку",
    domain_purchase_open_checkout: "Открыть оплату снова",
    domain_purchase_cancel_payment_title: "Отменить этот платёж?",
    domain_purchase_cancel_payment_message:
      "Вы действительно хотите отменить этот платёж за пользовательский домен?",
    domain_purchase_cancel_payment_confirm: "Отменить платёж",
    domain_purchase_cancel_payment_keep: "Оставить платёж",
    domain_purchase_purchased_lapsed: "Истёк - купить снова",
    domain_purchase_error_paused:
      "Покупка доменов приостановлена на несколько минут. Повторите попытку чуть позже.",
    domain_purchase_error_not_allowed:
      "Этот домен сейчас недоступен для вашего аккаунта. Попробуйте другое имя или напишите в поддержку.",
    domain_purchase_order_expired:
      "Этот заказ истёк до оплаты. Начните новую покупку, чтобы получить домен.",
    domain_purchase_order_lapsed:
      "Срок действия этого домена истёк, он больше не активен. Купите его снова, чтобы вернуть.",
    domain_purchase_terms_notice:
      "Aster регистрирует домен от вашего имени через нашего партнёрского регистратора, и цена продления всегда показывается до оплаты. Если вы когда-нибудь дадите домену истечь, регистратор может взять плату за его восстановление.",
    domain_purchase_terms_aster: "Условия использования Aster",
    domain_purchase_terms_registrar: "Условия и положения NameSilo",
    domain_purchase_terms_icann: "Права и обязанности владельцев доменов ICANN",
    domain_purchase_detail_privacy_title: "Приватность по умолчанию",
    domain_purchase_detail_public_whois_title: "Публичные данные WHOIS",
    domain_purchase_whois_public_notice:
      "Реестр .{{tld}} не разрешает приватность WHOIS. Aster регистрирует домен на контактные данные компании, поэтому ваши личные данные не публикуются.",
    domain_purchase_detail_setup_title: "Ноль настроек",
    domain_purchase_detail_instant_title: "Готов за секунды",
    domain_purchase_detail_ownership_title: "Полностью ваш",
    allowlist_popup_description:
      "Письма от этого отправителя или домена никогда не будут отмечены как спам и всегда будут попадать во входящие.",
    block_sender_popup_description:
      "Письма от этого отправителя будут автоматически отфильтрованы из входящих.",
    show_badges_in_signature_description:
      "Показывать ваши значки в области подписи исходящих писем.",
    import_oauth_description:
      "Подключите аккаунт, чтобы импортировать всю его почту, включая архивные и отправленные письма и ярлыки. Gmail подключается с помощью пароля приложения, а Outlook через вход в аккаунт. Импорт больших ящиков может занять несколько дней.",
    import_manual_step_1:
      "Экспортируйте письма из вашего текущего провайдера в формате MBOX, EML или PST",
    import_manual_step_2:
      "Для Gmail используйте Google Takeout. Для Outlook экспортируйте как PST или MBOX",
    import_manual_step_3:
      "Выберите провайдера выше и нажмите «Вручную», чтобы загрузить файлы",
    import_manual_step_4:
      "Ваши письма шифруются на вашем устройстве перед сохранением",
    vacation_reply_locked:
      "Автоответы позволяют отправлять автоматические ответы, когда вас нет",
    catch_all_locked:
      "Приём всей почты получает письма, отправленные на любой адрес вашего домена",
    auto_forward_locked:
      "Автоматическая переадресация входящих писем на другой адрес",
    subscription_manager_locked:
      "Управление подписками на рассылки и массовая отписка",
    quiet_hours_locked: "Отключайте уведомления в выбранные часы.",
    folder_lock_locked: "Защита конфиденциальных папок дополнительным паролем",
    key_rotation_locked:
      "Настройка интервалов автоматической ротации ключей шифрования",
    receipt_tracking_locked:
      "Автоматическое извлечение деталей покупок из чеков",
    add_security_key: "Добавить ключ безопасности",
    addon_limit_one_active:
      "У вас уже есть активное дополнение к хранилищу. Отмените его перед покупкой нового.",
    alias_local_part_placeholder: "мой-псевдоним",
    allowlist_tab: "Белый список",
    attachments_suffix: "вложений",
    auto_delete_spam_description:
      "Письма в спаме старше указанного срока будут удалены навсегда.",
    auto_forward_tab_label: "Автопересылка",
    billing_postal: "Почтовый индекс",
    billing_postal_placeholder: "123456",
    trusted_image_domains_label: "Доверенные домены для изображений",
    trusted_image_domains_description:
      "Изображения загружаются автоматически в проверенных письмах с этих доменов.",
    trusted_image_domains_empty:
      "У вас нет доверенных доменов. Чтобы добавить домен, откройте письмо со скрытыми изображениями.",
    trusted_image_domains_full:
      "Максимальное число доверенных доменов: {{max}}. Чтобы добавить новый, удалите один из них в настройках.",
    trusted_image_domains_remove: "Удалить {{domain}}",
    block_remote_css_description:
      "Запретить письмам загружать таблицы стилей с внешних серверов",
    block_remote_css_label: "Блокировать внешний CSS",
    strip_exif_on_compose_label: "Удалять метаданные изображений",
    strip_exif_on_compose_description:
      "Удалять метаданные EXIF и другие из изображений перед отправкой для защиты информации о местоположении и устройстве",
    error_reports_title: "Отчёты об ошибках",
    send_error_reports_label: "Отправлять отчёты об ошибках",
    send_error_reports_description:
      "Если что-то не работает, Aster Mail отправляет короткий отчёт с кодом ошибки, названием функции, разделом приложения, в котором вы находились, версией приложения и вашей платформой. Отчёты никогда не содержат ваши письма, контакты, адреса электронной почты или пароли.",
    account_protection_title: "Защита аккаунта",
    account_protection_weak: "Слабая",
    account_protection_fair: "Средняя",
    account_protection_partial: "Частичная",
    account_protection_strong: "Сильная",
    account_protection_hint_weak:
      "Ваш аккаунт под угрозой. Включите дополнительные параметры защиты.",
    account_protection_hint_fair:
      "Вашему аккаунту нужна дополнительная защита.",
    account_protection_hint_partial:
      "Включите больше параметров для более надёжной защиты.",
    account_protection_hint_strong: "Ваш аккаунт хорошо защищён.",
    account_security_percent_title:
      "Уровень безопасности вашего аккаунта: {{percent}}%",
    account_security_review_subtitle:
      "Регулярно проверяйте настройки безопасности вашего аккаунта и обновляйте пароль.",
    account_security_dismiss: "Скрыть",
    account_security_review_cta: "Проверить безопасность",
    account_security_dont_show_again: "Больше не показывать",
    account_security_hide_title: "Скрыть оценку безопасности?",
    account_security_hide_message:
      "Оценка безопасности больше не будет отображаться в настройках безопасности.",
    protection_breakdown_title: "Детали защиты",
    protection_turned_on: "{{name}}: включено.",
    security_center_recommended: "Рекомендуемые действия",
    security_center_protected: "Защищено",
    security_center_all_clear: "Все средства защиты включены.",
    security_center_met_of_total: "Включено защит: {{met}} из {{total}}",
    security_center_account: "Ваш аккаунт",
    security_center_protection_score: "Оценка защиты",
    security_center_encryption_title: "Сквозное шифрование",
    security_center_encryption_detail:
      "Почта, контакты и файлы шифруются на вашем устройстве до отправки в Aster.",
    security_center_identity_key: "Ключ личности",
    criterion_two_factor: "Двухфакторная аутентификация",
    criterion_recovery_email: "Подтверждённый резервный email",
    criterion_auto_lock: "Автоблокировка",
    criterion_login_alerts: "Оповещения о входе",
    criterion_forward_secrecy: "Прямая секретность",
    action_recommended: "Рекомендуется действие",
    two_step_verification_enabled_description:
      "Для вашей учётной записи требуется код подтверждения в дополнение к паролю.",
    two_step_verification_security_key_description:
      "Включена с ключом безопасности или ключом доступа. Каждый вход вы подтверждаете ключом в дополнение к паролю.",
    two_step_verification_both_description:
      "Включена с приложением-аутентификатором и ключом безопасности. Каждый вход вы подтверждаете кодом или ключом в дополнение к паролю.",
    two_step_verification_recommendation:
      "Включите двухэтапную проверку, чтобы ваш аккаунт оставался защищённым, даже если пароль будет украден.",
    no_passkeys_recommendation:
      "Добавьте ключ доступа для более быстрого и безопасного входа с использованием биометрии или PIN-кода устройства.",
    password_weak_recommendation:
      "Ваш пароль может быть надёжнее. Рассмотрите возможность смены на более длинный и уникальный пароль.",
    login_alerts_off_recommendation:
      "Включите оповещения о входе, чтобы получать уведомления при входе с нового устройства в вашу учётную запись.",
    block_remote_fonts_description:
      "Запретить письмам загружать шрифты с внешних серверов",
    block_remote_fonts_label: "Блокировать внешние шрифты",
    block_remote_images_description:
      "Запретить письмам загружать изображения с внешних серверов",
    block_remote_images_label: "Блокировать внешние изображения",
    block_spy_pixels: "Блокировать шпионские пиксели",
    block_spy_pixels_description:
      "Блокировать невидимые пиксели отслеживания, уведомляющие отправителей об открытии письма",
    block_tracking_links: "Очищать ссылки от трекеров",
    block_tracking_links_description:
      "Удалять параметры отслеживания из ссылок в письмах",
    blocked_tab: "Заблокированные",
    browser_on_os: "{{ browser }} на {{ os }}",
    card_cvc: "Код безопасности",
    card_expiry: "Срок действия",
    card_number: "Номер карты",
    cardholder_name: "Имя на карте",
    cardholder_name_placeholder: "Полное имя",
    cashapp_redirect_notice:
      "Вы будете перенаправлены в Cash App для подтверждения платежа. Вернитесь сюда после подтверждения.",
    catch_all_disabled: "Catch-all отключён",
    catch_all_enabled_toast: "Catch-all включён",
    checkout_billing_email: "Почта для счетов",
    checkout_billing_postal: "Почтовый индекс",
    checkout_card_cvc: "CVC",
    checkout_card_expiry: "Срок действия",
    checkout_card_number: "Номер карты",
    checkout_cardholder_name: "Владелец карты",
    checkout_iban: "IBAN",
    checkout_method_card: "Карта",
    checkout_method_cashapp: "Cash App",
    checkout_method_crypto: "Крипто",
    checkout_method_sepa: "SEPA",
    checkout_method_wallet: "Apple / Google Pay",
    checkout_pay_now: "Оплатить",
    composing_and_replies: "Написание и ответы",
    confirm_remove_key: "Удалить этот ключ безопасности?",
    connect_modal_description:
      "Войдите в {{ provider }}, чтобы импортировать почту в Aster. Серверы Aster загружают ваши сообщения из {{ provider }} и шифруют их перед сохранением.",
    connect_modal_privacy_note:
      "Aster запрашивает только тот доступ к почте, который нужен для импорта входящих, и никогда не сканирует и не продает ваши сообщения.",
    connect_modal_title: "Подключить {{ provider }} к Aster",
    connect_provider_name_google: "Gmail",
    connect_provider_name_microsoft: "Outlook",
    connect_provider_name_yahoo: "Yahoo",
    connect_sign_in_google: "Войти через Google",
    connect_sign_in_microsoft: "Войти через Microsoft",
    connect_sign_in_yahoo: "Войти через Yahoo",
    connected_accounts_no_new_emails: "Нет новых писем для синхронизации",
    "connection.tor_warning":
      "Весь трафик будет направлен через сеть Tor. Ожидайте снижения скорости.",
    conversation_order: "Порядок бесед",
    conversation_order_description: "Порядок сообщений в ветке беседы",
    credit_task_earned: "Получено",
    credit_task_ios_hint_coming: "Скоро",
    credit_task_ios_title: "Скачать приложение Aster для iOS",
    credit_task_refer_cta: "Пригласить",
    credit_task_refer_hint:
      "Получайте процент с каждого платежа друга после оформления подписки.",
    credit_task_refer_title: "Пригласить друга в Aster",
    credit_type_install_android: "Установка Android",
    credit_type_install_desktop: "Установка десктопа",
    credit_type_install_ios: "Установка iOS",
    credit_type_refunded: "Возвращено",
    credit_type_spent: "Потрачено",
    credit_type_clawback: "Возврат",
    credit_type_admin_removal: "Удаление",
    credit_type_crypto_overpayment: "Переплата",
    credit_type_crypto_overpayment_reversal: "Возврат переплаты",
    credit_type_prepaid_switch_residual: "Смена плана",
    credit_type_prepaid_switch_residual_reversal: "Отмена смены плана",
    credits_balance_label: "Доступный баланс",
    credits_balance_note:
      "Кредиты автоматически применяются к покупкам и продлениям платных тарифов.",
    credits_shop_plans: "Посмотреть тарифы",
    credits_subtitle:
      "Зарабатывайте кредиты Aster, выполняя различные задания.",
    credits_title: "Кредиты",
    crypto_cancelled_toast: "Крипто-платёж отменён.",
    crypto_modal_confirm: "Перейти к оплате",
    crypto_price_unavailable:
      "Оплата криптовалютой недоступна для этого тарифа. Обратитесь в службу поддержки.",
    crypto_charged_in_usd: "Списание в долларах США.",
    crypto_native_continue: "Продолжить",
    crypto_native_choose_method: "Выберите способ оплаты",
    crypto_native_loading_coins: "Загрузка способов оплаты...",
    crypto_native_on_chain: "в сети {{chain}}",
    crypto_native_recommended: "Рекомендуется",
    crypto_native_resume_selected: "Выбрано",
    crypto_native_status_underpaid: "Оплачено частично",
    crypto_native_what_happens: "Ход оплаты",
    crypto_native_stripe_option: "Оплатить стейблкоином",
    crypto_native_stripe_desc:
      "USDC и другие стейблкоины через нашего платёжного провайдера",
    crypto_native_too_many_open:
      "Слишком много незавершённых криптосчетов. Сначала завершите или отмените один.",
    crypto_native_daily_limit:
      "Сегодня создано слишком много криптосчетов. Попробуйте позже.",
    crypto_native_invoice_title: "Оплата в {{coin}}",
    crypto_native_awaiting_body:
      "Отправьте точную сумму на адрес ниже. Страница обновится автоматически.",
    crypto_native_received_title: "Платёж получен",
    crypto_native_received_body:
      "Полная сумма получена и обрабатывается. Отправлять что-либо ещё не нужно.",
    crypto_native_send_exactly: "Отправьте ровно",
    crypto_native_send_remaining: "Отправьте оставшуюся сумму",
    crypto_native_to_address: "На этот адрес",
    crypto_native_open_wallet: "Открыть в кошельке",
    crypto_native_status_processing: "Обрабатывается",
    crypto_native_hint_processing:
      "Этот платёж обрабатывается. Страница обновляется сама, от вас ничего не требуется.",
    crypto_native_copy_invoice_ref: "Скопировать номер счёта",
    crypto_native_no_wallet_handler:
      "Приложение кошелька не открылось. Скопируйте адрес и вставьте его в свой кошелёк.",
    crypto_native_copied: "Скопировано в буфер обмена",
    crypto_native_network_warning:
      "Отправляйте только {{coin}} в сети {{chain}}. Отправка любого другого актива или использование другой сети приведёт к потере средств.",
    crypto_native_usd_value_label: "Сумма к оплате",
    crypto_native_usd_total_label: "Итого по счёту",
    crypto_native_rate_locked:
      "Ваш курс зафиксирован до истечения срока этого счёта.",
    crypto_native_expires_in: "Истекает через {{time}}",
    crypto_native_status_awaiting: "Ожидание платежа",
    crypto_native_status_detected: "Платёж обнаружен",
    crypto_native_status_confirming: "Подтверждение ({{current}}/{{required}})",
    crypto_native_status_confirming_short: "Подтверждение",
    crypto_native_status_credited: "Платёж получен",
    crypto_native_underpaid_body:
      "Мы получили {{received}} из {{expected}} {{coin}}. Отправьте оставшиеся {{remaining}} {{coin}} на тот же адрес, чтобы завершить оплату счёта.",
    crypto_native_manual_review: "На проверке",
    crypto_native_manual_review_body:
      "Ваш платёж требует ручной проверки. Мы пополним ваш счёт в ближайшее время.",
    crypto_native_transaction: "Транзакция",
    crypto_native_refund_notice:
      "Если вы отправите больше нужной суммы, излишек зачисляется на баланс вашего аккаунта Aster в долларах США.",
    crypto_native_cancel_invoice: "Отменить этот счёт",
    crypto_native_cancel_failed:
      "Не удалось отменить этот счёт. Попробуйте ещё раз.",
    crypto_native_cancel_has_payment:
      "По этому счёту уже получен платёж, поэтому отменить его больше нельзя.",
    crypto_native_paid_title: "Оплата завершена",
    crypto_native_paid_body: "Ваш тариф активен. Спасибо.",
    crypto_native_paid_body_addon: "Дополнительное хранилище активно. Спасибо.",
    crypto_native_go_to_inbox: "Перейти во входящие",
    crypto_native_view_billing: "Назад к оплате",
    crypto_native_invoice_cancelled: "Счёт отменён",
    crypto_native_expired_title: "Срок действия этого счёта истёк",
    crypto_native_expired_body:
      "Курсы меняются, поэтому окно оплаты закрыто. Начните новый платёж, чтобы продолжить.",
    crypto_native_cancelled_body:
      "Этот платёж отменён. Списаний не было. Вы можете начать новый платёж в любой момент.",
    crypto_native_start_new_payment: "Начать новый платёж",
    crypto_native_check_now: "Проверить сейчас",
    crypto_native_checking: "Проверяем",
    crypto_native_check_no_change:
      "Мы ещё не видим ваш платёж, но продолжаем следить.",
    crypto_native_check_updated: "Статус платежа обновлён: {{status}}",
    crypto_native_check_failed:
      "Не удалось связаться с сетью. На ваш платёж это не влияет. Повторите попытку через минуту.",
    crypto_native_last_checked: "Последняя проверка в {{time}}",
    crypto_native_copy_amount: "Скопировать сумму",
    crypto_native_copy_address: "Скопировать адрес",
    crypto_native_verify_address:
      "Перед отправкой сверьте адрес на экране кошелька с адресом, показанным здесь. Для вашего заказа отслеживается только этот адрес.",
    crypto_native_fee_headroom:
      "Если ваш кошелёк вычитает комиссию сети из введённой суммы, добавьте немного сверху, чтобы дошла полная сумма.",
    crypto_native_network_only: "Отправляйте только {{coin}} в сети {{chain}}",
    crypto_native_tip_unrecoverable:
      "Средства, отправленные через другую сеть, нельзя вернуть.",
    crypto_native_tip_check_address:
      "Перед отправкой проверьте адрес в кошельке.",
    crypto_native_tip_fee:
      "Если кошелёк вычитает комиссию из суммы, отправьте немного больше.",
    crypto_native_expired_do_not_send:
      "Не отправляйте средства на адрес из этого счёта. Средства, отправленные сейчас, потребуют ручной проверки перед зачислением.",
    crypto_native_not_found: "Не удалось найти этот счёт",
    crypto_native_unavailable: "Не удалось загрузить платёж",
    crypto_native_unavailable_body:
      "Не удалось связаться с сервером. Проверьте подключение и попробуйте снова. На ваш платёж это не повлияло.",
    crypto_native_pending_banner: "У вас есть незавершённый криптоплатёж",
    crypto_native_pending_banner_action: "Продолжить платёж",
    crypto_native_pending_banner_multi:
      "У вас {{count}} незавершённых криптоплатежей",
    crypto_native_back_hint:
      "Этот счёт ещё активен. Вы можете вернуться к нему в разделе оплаты в любое время.",
    crypto_native_scan_hint: "Отсканируйте в приложении кошелька",
    crypto_native_scan_hint_address_only:
      "Отсканируйте в приложении кошелька, затем введите {{amount}} вручную",
    crypto_native_network_label: "Сеть",
    crypto_native_confirmations_label: "Подтверждения",
    crypto_native_confirmations_value: "{{current}} из {{required}}",
    crypto_native_received_label: "Получено на данный момент",
    crypto_native_invoice_ref_label: "Счёт",
    crypto_native_paying_with_label: "Оплата в",
    crypto_native_cancel_confirm_title: "Отменить этот счёт?",
    crypto_native_cancel_confirm_body:
      "Адрес платежа перестанет отслеживаться. Не отправляйте на него средства после отмены. Вы можете начать новый платёж в любое время.",
    crypto_native_hint_awaiting:
      "Мы автоматически проверяем сеть на наличие вашей транзакции.",
    crypto_native_hint_detected:
      "Ваша транзакция попала в сеть и ожидает включения в блок.",
    crypto_native_hint_confirming:
      "Ожидаем подтверждений сети. План активируется, как только они завершатся.",
    crypto_native_hint_confirming_addon:
      "Ожидаем подтверждения сети. Дополнительное хранилище активируется после их завершения.",
    crypto_native_hint_credited: "Подтверждено. Ваш план активен.",
    crypto_native_hint_credited_addon:
      "Подтверждено. Дополнительное хранилище активно.",
    crypto_native_time_remaining: "Оставшееся время",
    crypto_native_expiring_soon:
      "Осталось менее 5 минут. Если это окно закроется до поступления платежа, вы можете начать новый по текущему курсу.",
    crypto_native_hint_underpaid:
      "Отправьте оставшуюся сумму, указанную выше, на тот же адрес, чтобы завершить этот платёж.",
    crypto_native_hint_manual_review:
      "Наша команда проверяет этот платёж. От вас больше ничего не требуется.",
    crypto_native_connection_lost:
      "Соединение потеряно. Выполняется автоматическое переподключение.",
    crypto_native_coins_unavailable:
      "Не удалось загрузить способы оплаты криптовалютой.",
    crypto_native_copy_tx_hash: "Скопировать хеш транзакции",
    crypto_native_expiry_progress:
      "Время до истечения срока действия этого счёта",
    crypto_native_confirmations_progress: "Подтверждения сети",
    crypto_modal_price: "{{amount}}",
    crypto_summary_plan: "Тариф",
    crypto_summary_addon: "Дополнение",
    crypto_summary_length: "Срок",
    crypto_modal_title: "Оплата криптовалютой",
    crypto_no_renew_notice: "Крипто-покупки не продлеваются автоматически.",
    special_offer_crypto_one_payment:
      "Скидка {{percent}}% действует только для этого платежа. Последующие оплаты криптовалютой проходят по обычной цене. Чтобы получить скидку на целый год, выберите 12 месяцев.",
    crypto_paid_until: "Оплачено до {{date}} (крипто)",
    card_declined_title: "Последний платёж картой не прошёл",
    card_declined_insufficient_funds:
      "Банк отклонил платёж: на счёте не хватило средств. Попробуйте другую карту или оплатите криптовалютой ниже.",
    card_declined_expired_card:
      "Срок действия карты истёк. Используйте карту с действующим сроком или оплатите криптовалютой ниже.",
    card_declined_card_details:
      "Одно из данных карты не совпало. Проверьте номер, срок действия и код безопасности или оплатите криптовалютой ниже.",
    card_declined_card_not_supported:
      "Банк не поддерживает этот платёж. Многие предоплаченные карты нельзя использовать для подписки. Попробуйте дебетовую или кредитную карту либо оплатите криптовалютой ниже.",
    card_declined_contact_bank:
      "Банк отклонил платёж, не назвав причину. Обратитесь в банк или оплатите криптовалютой ниже.",
    card_declined_authentication_required:
      "Ваш банк попросил подтвердить платеж, но он не был подтвержден. Повторите попытку и подтвердите платеж, когда банк попросит, или оплатите криптовалютой ниже.",
    card_declined_try_again:
      "Ваш банк не смог обработать платеж в тот момент. Подождите несколько минут и повторите попытку или оплатите криптовалютой ниже.",
    card_declined_limit_exceeded:
      "Платеж превысил лимит расходов по вашей карте. Попросите банк увеличить лимит, используйте другую карту или оплатите криптовалютой ниже.",
    checkout_decline_insufficient_funds:
      "Банк отклонил платеж: на счете недостаточно средств. Деньги не списаны. Попробуйте другую карту или способ оплаты.",
    checkout_decline_expired_card:
      "Срок действия этой карты истек. Деньги не списаны. Введите действующую карту или выберите другой способ оплаты.",
    checkout_decline_card_details:
      "Некоторые данные карты не совпадают с данными банка. Проверьте номер карты, срок действия, код безопасности и почтовый индекс и повторите попытку.",
    checkout_decline_card_not_supported:
      "Ваш банк не разрешает использовать эту карту для подписок, и многие предоплаченные карты не поддерживаются. Деньги не списаны. Попробуйте дебетовую или кредитную карту либо другой способ оплаты.",
    checkout_decline_contact_bank:
      "Банк отклонил платеж. Деньги не списаны. Попробуйте другую карту или способ оплаты либо попросите банк одобрить платеж и повторите попытку.",
    checkout_decline_try_again:
      "Банк сейчас не может обработать платеж. Деньги не списаны. Подождите немного и повторите попытку.",
    checkout_decline_limit_exceeded:
      "Этот платеж превышает лимит расходов по вашей карте. Деньги не списаны. Попросите банк увеличить лимит или попробуйте другую карту или способ оплаты.",
    checkout_decline_switch_card: "Оплатить картой",
    checkout_decline_switch_wallet: "Оплатить через Apple Pay или Google Pay",
    checkout_decline_switch_cashapp: "Оплатить через Cash App",
    checkout_decline_switch_crypto: "Оплатить криптовалютой",
    checkout_too_many_attempts:
      "Банк отклонил несколько попыток, поэтому оплата в этом окне приостановлена. Деньги не списаны. Закройте окно оплаты и повторите позже или оплатите криптовалютой.",
    crypto_pay_button: "Оплатить криптовалютой",
    crypto_pay_now: "Оплатить криптовалютой",
    crypto_renew_link: "Продлить криптовалютой",
    crypto_select_term:
      "Выберите срок. С вас будет снята однократная плата в USDC, и тарифный план будет активен до конца срока. Не продлевается автоматически.",
    crypto_success_toast: "Крипто-платёж получен. Ваш тарифный план активен.",
    crypto_term_12mo: "1 год",
    crypto_term_1mo: "1 месяц",
    crypto_term_24mo: "2 года",
    crypto_term_3mo: "3 месяца",
    crypto_term_6mo: "6 месяцев",
    custom_domains_suffix: "пользовательских доменов",
    delete_domain_cooldown:
      "После удаления этот домен нельзя будет добавить снова в течение 30 дней.",
    delete_domain_title: "Удалить {{domain}}?",
    delete_domain_warning:
      "Все адреса на этом домене перестанут получать почту сразу после удаления. Это действие нельзя отменить.",
    desktop_bridge_description_short:
      "Скачайте Aster Bridge для своего компьютера.",
    desktop_bridge_description:
      "Используйте Aster с Thunderbird, Apple Mail, Outlook или любым IMAP/JMAP-клиентом. Aster Bridge работает на вашем компьютере, расшифровывает там почту и передаёт её вашему почтовому клиенту.",
    desktop_bridge_install_hint:
      "Aster Bridge должен быть установлен и запущен. Скачайте его в разделе Настройки > Импорт и экспорт > Bridge.",
    desktop_bridge_not_opened:
      "Aster Bridge не открылся. Убедитесь, что он установлен и запущен, или скачайте его в разделе Настройки > Импорт и экспорт > Bridge.",
    desktop_bridge_opening: "Открытие Aster Bridge...",
    desktop_bridge_set_up: "Настроить {{ client }}",
    bridge: "Bridge",
    bridge_description:
      "Подключите Aster к любому почтовому клиенту с IMAP или SMTP",
    bridge_download_windows: "Скачать для Windows",
    bridge_download_msi: "MSI",
    bridge_app_name: "Aster Bridge",
    bridge_windows_name: "Windows",
    bridge_windows_desc:
      "Скачайте установщик и запустите Aster Bridge на компьютере с Windows.",
    bridge_linux_name: "Linux",
    bridge_linux_desc:
      "Пакеты AppImage, .deb и .rpm доступны для всех основных дистрибутивов.",
    bridge_linux_cta: "Скачать AppImage",
    bridge_linux_deb_link: ".deb",
    bridge_linux_rpm_link: ".rpm",
    bridge_linux_pacman_link: "Arch Linux",
    bridge_linux_appimage_arm64_link: "AppImage",
    bridge_linux_deb_arm64_link: ".deb",
    bridge_linux_rpm_arm64_link: ".rpm",
    bridge_other_formats: "Другие форматы",
    bridge_arch_x64: "x86-64",
    bridge_arch_arm64: "ARM64",
    bridge_format_msi_desc:
      "Для управляемых установок через групповые политики",
    bridge_format_appimage_desc: "Работает в большинстве дистрибутивов",
    bridge_format_deb_desc: "Debian, Ubuntu и производные",
    bridge_format_rpm_desc: "Fedora, RHEL и openSUSE",
    bridge_format_pacman_desc: "Arch Linux и производные",
    bridge_download_started: "Загрузка началась",
    bridge_download_failed: "Загрузка не началась. Попробуйте ещё раз.",
    bridge_support_help_desc:
      "Руководства по настройке и ответы на частые вопросы",
    bridge_support_discord_desc:
      "Спросите команду и других пользователей Aster",
    bridge_support_reddit_desc:
      "Следите за анонсами и участвуйте в обсуждениях",
    bridge_support_github_desc: "Изучите исходный код и сообщите о проблеме",
    bridge_all_platforms: "Все платформы",
    bridge_upgrade_headline: "Используйте любимый почтовый клиент с {{ plan }}",
    bridge_upgrade_benefit_clients:
      "А также почти любое другое почтовое приложение. Если оно поддерживает IMAP и SMTP, оно работает с Aster Bridge.",
    bridge_upgrade_benefit_local:
      "Работает локально, поэтому почта остаётся зашифрованной",
    bridge_upgrade_benefit_platforms: "Доступно для Windows, macOS и Linux",
    bridge_upgrade_benefit_cli:
      "Включает версию для командной строки на серверах",
    bridge_cli_download_windows: "Скачать архив для Windows",
    bridge_cli_download_macos: "Скачать архив для macOS",
    bridge_cli_download_linux: "Скачать архив для Linux",
    bridge_cli_install_hint:
      "Скачайте архив для своей платформы, распакуйте его и переместите исполняемый файл в PATH.",
    bridge_cli_install_hint_windows:
      "Скачайте архив, распакуйте его и добавьте папку в PATH.",
    bridge_cli_copy_command: "Скопировать команды установки",
    bridge_cli_shell_powershell: "PowerShell",
    bridge_cli_shell_terminal: "Терминал",
    bridge_upgrade_summary:
      "Aster Bridge входит в тариф Star и во все тарифы выше.",
    bridge_cli_docs_link: "Руководство по командной строке",
    bridge_cli_name: "Командная строка",
    bridge_cli_desc: "Запускает те же серверы без окна, на сервере или по SSH.",
    bridge_cli_windows_link: "Windows",
    bridge_cli_macos_link: "macOS",
    bridge_cli_linux_link: "Linux (x86-64)",
    bridge_cli_linux_arm64_link: "Linux (ARM64)",
    bridge_macos_name: "macOS",
    bridge_macos_desc:
      "Скачайте универсальный DMG для Mac с Apple Silicon и Intel.",
    bridge_macos_cta: "Скачать для macOS",
    bridge_coming_soon: "Скоро",
    bridge_info_link: "Подробнее",
    bridge_popover_description:
      "Лёгкое приложение, которое работает на вашем компьютере. Оно расшифровывает почту локально и делает её доступной по стандартным IMAP и SMTP, чтобы к нему мог подключиться любой почтовый клиент.",
    bridge_installations: "Подключённые установки",
    bridge_installations_description:
      "Каждая запись - это приложение Bridge, связанное с вашим аккаунтом. Отзыв отключает все почтовые клиенты, использующие эту установку.",
    bridge_installations_empty: "Нет подключённых установок Bridge.",
    bridge_revoke_title: "Отозвать установку?",
    bridge_revoke_message:
      "Это отключит {{ name }} и все почтовые клиенты, использующие её. Можно восстановить подключение, повторно связав Bridge.",
    bridge_revoke_all_message:
      "Это отключит все установки Bridge и все почтовые клиенты, использующие их.",
    bridge_active_now: "Активен сейчас",
    bridge_support_title: "Нужна помощь?",
    bridge_support_description:
      "Получите помощь в настройке Aster Bridge с вашим почтовым клиентом.",
    bridge_support_help: "Центр помощи",
    bridge_support_discord: "Сообщество Discord",
    bridge_support_x: "Подписаться на X",
    bridge_support_github: "GitHub",
    bridge_support_reddit: "Reddit",
    desktop_bridge_title: "Десктопный почтовый клиент",
    desktop_bridge_upgrade_cta: "Перейти на Star",
    desktop_bridge_upgrade_description:
      "Подключите Apple Mail, Thunderbird или Outlook к Aster с помощью Aster Bridge. Доступно начиная с тарифа Star.",
    desktop_bridge_upgrade_title: "Используйте любимый почтовый клиент",
    dev_active_count: "{{count}} активных",
    dev_checking: "Проверка...",
    dev_databases_count_one: "{{count}} база данных",
    dev_databases_count_other: "{{count}} базы данных",
    dev_days_ago: "{{count}} дн. назад",
    dev_encryption_label: "Шифрование",
    dev_hours_ago: "{{count}} ч. назад",
    dev_key_exchange_label: "Обмен ключами",
    dev_keys_count: "{{count}} ключей",
    dev_keys_count_one: "{{count}} ключ",
    dev_keys_count_few: "{{count}} ключа",
    dev_less_than_one_hour: "< 1 часа",
    dev_loaded_ago: "загружено {{time}}",
    dev_minutes_ago: "{{count}} мин. назад",
    dev_none: "Нет",
    dev_none_registered: "Не зарегистрировано",
    dev_password_kdf_label: "Пароль KDF",
    dev_seconds_ago: "{{count}} сек. назад",
    dev_signatures_label: "Подписи",
    dev_unavailable: "Недоступно",
    dev_unknown: "Неизвестно",
    dev_unregistered: "Не зарегистрировано",
    dev_unsupported: "Не поддерживается",
    disconnect_button: "Отключить",
    disconnect_confirm:
      "Отключить этот аккаунт? Синхронизированные письма из этого аккаунта останутся во входящих, если вы не решите их удалить.",
    disconnect_delete_messages_label: "Также удалить импортированные сообщения",
    disconnect_delete_messages_label_count:
      "Также удалить импортированные письма ({{ count }})",
    disconnect_delete_messages_label_count_one:
      "Также удалить импортированное письмо ({{ count }})",
    disconnect_success: "Аккаунт отключён",
    disconnect_deleted_success: "Аккаунт отключён, удалено писем: {{ count }}",
    disconnect_deleted_success_one:
      "Аккаунт отключён, удалено {{ count }} письмо",
    disconnect_title: "Отключить аккаунт",
    discount_first_month: "Первый месяц",
    discount_first_year: "Первый год",
    dkim_rotated:
      "Ключ DKIM обновлён. Добавьте новую DNS-запись ниже у вашего регистратора.",
    dkim_rotated_warning_body:
      "Обновление меняет селектор, поэтому имя хоста ниже отличается от старой записи DKIM. Создайте новую TXT-запись по этому имени хоста. Не редактируйте старую запись. Оставьте старую запись до успешной верификации, затем её можно удалить.",
    dkim_rotated_warning_title: "Добавить как новую DNS-запись",
    domain_pending_hint:
      "Чтобы настроить DNS-записи и подтвердить домен, нажмите «Продолжить настройку».",
    domain_placeholder: "example.com",
    downgrade_scheduled:
      "Переход на более низкий тариф запланирован на конец текущего периода",
    email_aliases_suffix: "псевдонимов email",
    email_label: "Эл. почта:",
    encrypted_storage_suffix: "зашифрованного хранилища",
    error_tip_dkim:
      "Запись подписи длинная. Убедитесь, что всё значение вставлено без обрезки.",
    error_tip_dmarc:
      "Некоторые DNS-провайдеры автоматически добавляют домен. Укажите в качестве хоста только _dmarc, а не _dmarc.вашдомен.com.",
    error_tip_mx:
      "Запись MX должна иметь приоритет 10 и указывать на показанный выше сервер.",
    error_tip_spf:
      "Если запись SPF уже существует, объедините её с указанной выше. Две записи SPF аннулируют друг друга.",
    error_tip_txt:
      "Запись TXT должна содержать точное значение выше. DNS-изменения могут распространяться несколько минут.",
    export: "Экспорт",
    export_cancel: "Отменить экспорт",
    export_cancelled_partial_saved:
      "Экспорт отменён. Частичный файл сохранён: {{ location }}.",
    export_complete_bytes: "Общий размер: {{ bytes }}",
    export_complete_errors:
      "{{ count }} сообщение(й) не удалось экспортировать.",
    export_complete_skipped_undecryptable:
      "Не удалось расшифровать сообщений: {{ count }}. Они не вошли в этот архив.",
    export_complete_skipped_attachments:
      "Не удалось расшифровать вложений: {{ count }}. Они не вошли в этот архив.",
    export_complete_changed_attachments:
      "Вложений, которые не совпадают с файлами, отправленными с письмами: {{ count }}. Они включены в этот архив.",
    export_complete_errors_in_mbox_hint:
      "Журнал ошибок добавлен в конец файла почтового ящика.",
    export_complete_location: "Сохранено: {{ location }}",
    export_complete_summary:
      "Экспортировано {{ count }} из {{ total }} сообщений.",
    export_description:
      "Скачайте почтовый ящик как стандартный MBOX-файл или папку с отдельными .EML-сообщениями.",
    export_destination_chosen: "Сохранение: {{ location }}",
    export_destination_fallback_notice:
      "Браузер не может сохранять файлы напрямую на диск, поэтому по завершении экспорт будет скачан одним файлом.",
    export_destination_pick_file: "Выбрать место сохранения",
    export_destination_pick_folder: "Выбрать папку",
    export_error_no_messages_match: "Нет сообщений, соответствующих выбору.",
    export_error_no_vault:
      "Ваше хранилище заблокировано. Чтобы выполнить экспорт, войдите снова.",
    export_error_write_partial:
      "Экспорт остановился раньше времени. Ваш файл содержит сообщения, экспортированные к этому моменту.",
    export_error_write_fatal:
      "Не удалось записать данные в выбранное место, поэтому экспорт остановлен.",
    export_format_eml_hint:
      "Один .eml-файл на сообщение в выбранной папке. Каждый файл - стандартное RFC 5322-сообщение со встроенными вложениями.",
    export_format_eml_name: "Отдельные .EML-файлы",
    export_format_mbox_hint:
      "Один файл почтового ящика, открывается в Thunderbird, mutt, Apple Mail и большинстве десктопных клиентов.",
    export_format_mbox_name: "MBOX (один файл)",
    export_progress_bytes_written: "Записано {{ bytes }}",
    export_progress_working: "Готовим ваш экспорт.",
    export_progress_current_folder: "Текущая папка: {{ folder }}",
    export_progress_eta: "Осталось около {{ duration }}",
    export_progress_messages: "{{ processed }} из {{ total }} сообщений",
    export_rate_limited_paused:
      "Кратковременная пауза из-за серверных ограничений.",
    export_reauth_failed: "Неверный пароль. Попробуйте ещё раз.",
    export_step_verify_title: "Подтвердите личность",
    export_verify_description:
      "Чтобы подготовить экспорт, подтвердите пароль от аккаунта.",
    export_verify_submit: "Подтвердить",
    export_security_section_title: "Требуется подтверждение",
    export_security_password_row_title: "Пароль аккаунта и 2FA",
    export_security_password_row_body:
      "Перед каждым экспортом вам нужно будет подтвердить пароль и код аутентификатора, если включена 2FA.",
    export_security_vault_row_title: "Проверка пароля на этом устройстве",
    export_security_vault_row_body:
      "Aster Mail проверяет ваш пароль на этом устройстве, прежде чем расшифровать почту для экспорта.",
    export_security_vault_row_help:
      "Эта проверка выполняется только на этом устройстве. Используется тот же пароль, с которым вы входите в аккаунт. Он же разблокирует здесь ваши ключи шифрования.",
    export_security_required_badge: "Обязательно",
    export_security_password_required_tip:
      "Этот шаг нельзя пропустить. При каждом экспорте нужно ввести пароль, а если включена 2FA, то и код из приложения-аутентификатора.",
    export_security_vault_required_tip:
      "Эту проверку нельзя пропустить. Экспорт заблокирован, пока пароль не совпадёт на этом устройстве.",
    domain_empty_address_prefix: "you",
    plan_features_see_other_plans: "Посмотреть функции других тарифов",
    export_reauth_prompt:
      "Чтобы экспортировать данные, введите пароль от аккаунта.",
    export_reauth_submit: "Авторизовать",
    export_scope_contacts_body:
      "Адресная книга в формате vCard 4.0 (импортируется в Apple, Google, Thunderbird и др.) плюс полный JSON.",
    export_scope_mail_help:
      "MBOX объединяет все сообщения в один файл; .EML сохраняет каждое сообщение отдельно. Оба формата работают с большинством настольных почтовых клиентов.",
    export_scope_contacts_title: "Контакты",
    export_scope_date_range: "Диапазон дат",
    export_scope_date_from: "С",
    export_scope_date_to: "По",
    export_scope_empty_warning: "Нет сообщений, соответствующих выбору.",
    export_scope_folders_label: "Папки",
    export_scope_labels_label: "Метки",
    export_scope_mail_body:
      "Все ваши сообщения и вложения в стандартном формате MBOX или .eml.",
    export_scope_mail_title: "Почта",
    export_scope_preset_all: "Весь аккаунт",
    export_scope_preset_custom: "Выборочно",
    export_scope_settings_body:
      "Псевдонимы, подписи, шаблоны, правила, чёрный и белый список, папки и другие данные аккаунта.",
    export_scope_contacts_help:
      "vCard 4.0 является универсальным форматом контактов, который большинство приложений импортирует напрямую. Дополнительный файл JSON сохраняет поля, которые vCard не поддерживает.",
    export_scope_settings_title: "Настройки и правила",
    export_start_button: "Начать экспорт",
    export_step_complete_title: "Экспорт завершён",
    export_step_incomplete_title: "Экспорт не завершён",
    export_incomplete_summary:
      "Экспортировано {{ count }} из {{ total }} сообщений до остановки экспорта.",
    export_progress_messages_unknown_total:
      "Экспортировано сообщений: {{ processed }}",
    export_complete_summary_unknown_total:
      "Экспортировано {{ count }} сообщений.",
    export_incomplete_summary_unknown_total:
      "Экспортировано {{ count }} сообщений до остановки экспорта.",
    export_incomplete_partial_saved:
      "Ваш файл содержит сообщения, экспортированные к этому моменту.",
    export_complete_data_only: "Ваш экспорт готов.",
    export_step_destination_title: "Выбрать место",
    export_step_format_title: "Выбрать формат",
    export_step_progress_title: "Экспорт",
    export_step_reauth_title: "Подтвердите пароль",
    export_step_scope_title: "Что экспортировать",
    export_title: "Экспорт писем",
    export_warning_body:
      "Экспортированный файл содержит сообщения в незашифрованном виде. Любая программа, читающая файлы на этом компьютере, включая облачную синхронизацию (OneDrive, iCloud, Dropbox), может их прочитать. Сохраните файл в папку, которая не синхронизируется.",
    export_warning_confirm: "Понятно, продолжить",
    export_warning_title: "Прежде чем продолжить",
    external_accounts_tab: "Внешние аккаунты",
    f_auto_forward: "Автопересылка и ответ об отсутствии",
    f_e2ee: "Сквозное шифрование",
    f_folder_lock: "Блокировка папок",
    f_tracker_protection_long: "Блокировка трекеров и внешних изображений",
    f_zero_knowledge: "Архитектура нулевого доступа",
    failed_create_import_job:
      "Не удалось начать импорт. Попробуйте снова. Ваши существующие письма в безопасности.",
    failed_to_load_allowlist:
      "Не удалось загрузить список разрешённых. Попробуйте снова.",
    failed_to_load_blocklist:
      "Не удалось загрузить список заблокированных. Попробуйте снова.",
    feature_tracker_protection: "Защита от трекеров",
    ghost_alias_active: "Активен",
    ghost_alias_expire_now: "Деактивировать",
    ghost_alias_expire_confirm_title:
      "Завершить срок действия этого призрачного алиаса?",
    ghost_alias_expire_confirm_message_named:
      "После истечения срока действия {{address}} восстановить его будет невозможно. Льготный период продлится до {{date}}.",
    delete_aliases_confirmation_count:
      "Удалить псевдонимы ({{count}})? Это действие нельзя отменить.",
    delete_alias_confirmation_named:
      "Удалить {{address}}? Это действие нельзя отменить.",
    delete_address_confirmation_named:
      "Удалить {{address}}? Это действие нельзя отменить.",
    alias_directory_delete_title: "Удалить каталог",
    alias_directory_delete_message:
      "Удалить каталог {{address}}? Письма на новые адреса этого шаблона перестанут приходить. Псевдонимы, уже созданные этим каталогом, продолжат работать.",
    ghost_alias_expire_confirm_message:
      "После истечения срока действия этот псевдоним восстановить будет невозможно. Льготный период продлится до {{date}}.",
    ghost_alias_max_extension_toast:
      "Этот ghost-псевдоним уже достиг максимального срока действия в 90 дней и не может быть продлён.",
    ghost_alias_expired_grace: "Истёк (льготный период)",
    ghost_alias_expires_in: "Истекает через {{ days }} дней",
    ghost_alias_extend: "Продлить",
    ghost_alias_grace_until: "Льготный период до {{ date }}",
    ghost_aliases_description:
      "Одноразовые псевдонимы, созданные через Ghost-режим. Ваш настоящий адрес остаётся скрытым.",
    ghost_aliases_empty:
      "Пока нет ghost-псевдонимов. Используйте Ghost-режим при написании, чтобы создать один.",
    ghost_aliases_compose_cta: "Написать в Ghost-режиме",
    ghost_aliases_this_month: "{{ count }} в этом месяце",
    ghost_aliases_usage_tip:
      "Использовано призрачных псевдонимов: {{current}} из {{max}}",
    ghost_aliases_title: "Ghost-псевдонимы",
    images_section_title: "Изображения",
    import_delete_confirm_description:
      "Будут удалены все письма, импортированные этим заданием. Позже вы сможете импортировать их снова, и ни одно не будет пропущено. Это действие нельзя отменить.",
    import_delete_confirm_title: "Удалить этот импорт?",
    import_folder_prep_status: "Подготовка папок... ({{ done }}/{{ total }})",
    import_source_csv: "CSV",
    import_source_eml: "EML",
    import_source_gmail: "Gmail",
    import_source_mbox: "MBOX",
    import_source_outlook: "Outlook",
    import_source_pst: "PST",
    import_stage_cancel: "Отмена",
    import_stage_importing_emails: "Импорт писем",
    import_stage_setting_up_folders: "Настройка папок",
    import_status_cancelled: "Отменён",
    import_status_completed: "Завершён",
    import_status_failed: "Ошибка",
    import_status_pending: "Ожидание",
    import_status_processing: "Обработка",
    instructions_for_provider: "Инструкции для {{ provider }}",
    invoice_status_disputed: "Оспорено",
    invoice_status_draft: "Черновик",
    invoice_status_failed: "Ошибка",
    invoice_status_open: "Открыт",
    invoice_status_paid: "Оплачен",
    invoice_status_pending: "Ожидание",
    invoice_status_refunded: "Возвращено",
    invoice_status_reversed: "Отменено",
    invoice_status_uncollectible: "Безнадёжный",
    invoice_status_void: "Аннулирован",
    invoice_status_voided: "Аннулировано",
    key_name_placeholder: "напр., YubiKey 5, MacBook Touch ID",
    key_source_autocrypt: "Autocrypt",
    key_source_cached: "Кэшировано",
    key_source_dane: "DANE",
    key_source_keyserver: "Публичный сервер ключей",
    key_source_unknown: "Неизвестно",
    key_source_aster: "Aster Mail",
    key_source_wkd: "Веб-каталог ключей",
    last_used: "Последнее использование",
    mail_rules_suffix: "правил почты",
    n_minutes: "{{ count }} минут",
    n_skipped: "{{ count }} пропущено",
    name_your_key: "Назовите ключ безопасности",
    navigation_panel: "Панель навигации",
    need_help_link: "Нужна помощь?",
    never_used: "Никогда не использовался",
    newest_first: "Сначала новые",
    no_security_keys: "Ключи безопасности не зарегистрированы",
    security_keys_desktop_note:
      "Ключи безопасности добавляются в веб-версии Aster на app.astermail.org. Здесь можно просмотреть и удалить существующие.",
    passkeys_desktop_note:
      "Ключи доступа добавляются в веб-версии Aster на app.astermail.org. Здесь можно просмотреть и удалить существующие.",
    passkeys_open_in_browser: "Открыть в браузере",
    app_lock_pin: "Блокировка PIN-кодом",
    app_lock_pin_description:
      "Запрашивает PIN-код перед показом Aster Mail в этом браузере. Блокировка скрывает вашу почту от других людей, которые пользуются этим устройством, но не шифрует хранящиеся здесь данные.",
    app_lock_choose_digits: "Выберите длину PIN-кода",
    app_lock_digits_4: "4 цифры",
    app_lock_digits_6: "6 цифр",
    app_lock_digits_8: "8 цифр",
    app_lock_set_pin: "Установить PIN",
    app_lock_confirm_pin: "Подтвердить PIN",
    app_lock_pin_mismatch: "PIN-коды не совпадают. Попробуйте снова.",
    app_lock_enabled_toast: "Блокировка приложения включена",
    app_lock_disabled_toast: "Блокировка приложения отключена",
    app_lock_change_pin: "Изменить PIN",
    app_lock_enter_to_disable: "Введите PIN для отключения блокировки",
    app_lock_enter_to_change: "Введите текущий PIN для продолжения",
    app_lock_wrong_pin: "Неверный PIN",
    app_lock_locked_out_for: "Слишком много попыток. Повторите через {{s}} с.",
    vanguard_title: "Aster Vanguard",
    vanguard_description:
      "Расширенная защита для журналистов, активистов и аккаунтов с высоким риском.",
    vanguard_info:
      "Aster Vanguard добавляет защиту для журналистов, активистов, юристов и всех, кто подвергается повышенному риску. В него входят PIN-блокировка приложения и режим блокировки.",
    vanguard_active: "Vanguard активен",
    vanguard_learn_more: "Узнать больше",
    vanguard_enable: "Включить Vanguard",
    vanguard_disable: "Отключить Vanguard",
    vanguard_requires_nova: "Требуется план Nova или выше",
    vanguard_upgrade_cta: "Перейти на Nova+",
    vanguard_what_you_get: "Что вы получите:",
    vanguard_feature_app_lock: "PIN-блокировка приложения",
    vanguard_feature_app_lock_desc:
      "Блокируйте приложение PIN-кодом, когда отходите",
    vanguard_feature_enhanced_monitoring: "Расширенный мониторинг безопасности",
    vanguard_feature_enhanced_monitoring_desc:
      "Дополнительная защита вашего аккаунта",
    vanguard_confirm_disable_title: "Отключить Aster Vanguard?",
    vanguard_confirm_disable_desc:
      "PIN-блокировка приложения будет удалена, а остальные функции защиты Vanguard выключатся. Вы можете снова включить Vanguard в любое время.",
    vanguard_enabled_toast: "Aster Vanguard включён",
    vanguard_disabled_toast: "Aster Vanguard отключён",
    lockdown_title: "Режим блокировки",
    lockdown_description:
      "Блокирует внешний контент, скрывает предпросмотр уведомлений, приостанавливает синхронизацию в реальном времени и не дает открывать ссылки. Копировать ссылки по-прежнему можно.",
    lockdown_active: "Режим блокировки включён",
    lockdown_enable: "Включить режим блокировки",
    lockdown_disable: "Выключить режим блокировки",
    lockdown_enabled_toast: "Режим блокировки включён",
    lockdown_disabled_toast: "Режим блокировки выключен",
    lockdown_confirm_disable_title: "Выключить режим блокировки?",
    lockdown_confirm_disable_desc:
      "Внешний контент, ссылки и предпросмотр уведомлений снова работают. Вы можете снова включить режим блокировки в любое время.",
    lockdown_notification_generic: "Новое сообщение",
    lockdown_content_blocked_note: "Режим блокировки включён",
    lockdown_link_warning_title: "Открытие внешней ссылки",
    lockdown_link_warning_body: "Ваш IP-адрес станет известен:",
    lockdown_info:
      "Режим блокировки не дает письмам, которые вы читаете, связываться с другими серверами. Внешние изображения, шрифты и стили не загружаются, уведомления не показывают содержимое, а синхронизация в реальном времени приостановлена. Ссылки не открываются, но их можно скопировать.",
    lockdown_badge: "Блокировка",
    lockdown_must_disable_first:
      "Чтобы выключить Vanguard, сначала выключите режим блокировки.",
    oauth_folders_error:
      "Не удалось завершить настройку папок. Попробуйте снова.",
    oauth_folders_partial:
      "{{count}} папок не удалось настроить, остальные готовы к использованию.",
    oauth_folders_partial_one:
      "{{count}} папку не удалось настроить, остальные готовы к использованию.",
    oauth_folders_partial_few:
      "{{count}} папки не удалось настроить, остальные готовы к использованию.",
    oauth_folders_ready: "Папки синхронизированы",
    oauth_reason_account_creation_failed:
      "Не удалось завершить настройку связанного аккаунта. Попробуйте снова.",
    oauth_reason_email_not_found:
      "Не удалось получить ваш адрес у провайдера. Попробуйте снова. Если ошибка повторяется, используйте ручную настройку IMAP.",
    oauth_reason_session_expired: "Сессия входа истекла. Повторите попытку.",
    oauth_reason_wrong_account:
      "Подключение было начато из другой учётной записи Aster Mail. Войдите в эту учётную запись и повторите попытку.",
    oauth_reason_encryption_error:
      "Не удалось защитить подключение. Попробуйте снова. Если проблема сохраняется, напишите на hello@aster.me.",
    oauth_reason_expired_state:
      "Срок действия ссылки для подключения истёк. Начните заново, чтобы подключиться снова.",
    oauth_reason_internal_error:
      "На сервере произошла ошибка. Повторите попытку через минуту.",
    oauth_reason_invalid_provider:
      "Этот провайдер не распознан. Выберите поддерживаемого провайдера из списка.",
    oauth_reason_invalid_state:
      "Сессия подключения больше недействительна. Начните заново, чтобы подключиться снова.",
    oauth_reason_missing_code:
      "Вход на стороне провайдера не завершился. Попробуйте снова.",
    oauth_reason_missing_state:
      "Не удалось проверить запрос на подключение. Начните заново и повторите попытку.",
    oauth_reason_provider_denied:
      "Другой провайдер не принял подключение. Попробуйте подключиться снова или проверьте учётную запись у этого провайдера.",
    oauth_reason_provider_not_configured:
      "Этот провайдер ещё не настроен в Aster. Чтобы получить помощь, напишите на hello@aster.me.",
    oauth_reason_token_exchange_failed:
      "Подключение не завершилось. Попробуйте снова. Другие ваши аккаунты не изменились.",
    oauth_reason_unknown: "Что-то пошло не так. Попробуйте снова.",
    oauth_setting_up_folders: "Настройка папок...",
    oldest_first: "Сначала старые",
    or_pay_with_card: "Или оплатить картой",
    finish_plan_setup_title: "Завершите настройку тарифа {{plan}}",
    finish_plan_setup_message:
      "Вы закрыли оформление заказа до оплаты. Ваша учётная запись остаётся на бесплатном тарифе, пока вы не завершите оплату.",
    finish_plan_setup_action: "Завершить настройку",
    yearly_switch_title:
      "Перейдите на годовую оплату и сэкономьте {{amount}} в год",
    yearly_switch_body:
      "Сейчас вы платите {{monthly}} в месяц. При годовой оплате это {{yearly_monthly}} в месяц, а следующий счет будет скорректирован с учетом уже оплаченного периода.",
    yearly_switch_action: "Перейти на годовую оплату",
    win_back_offer_title: "Ваш {{discount}} ждёт",
    win_back_offer_expires_today:
      "Сегодня последний день, когда его можно использовать.",
    win_back_offer_expires_tomorrow: "Он заканчивается завтра.",
    win_back_offer_expires_in: "Он заканчивается через {{days}} дн.",
    win_back_offer_auto_applied:
      "Скидка уже привязана к вашей учётной записи, поэтому она применится при оплате. Код {{code}}.",
    win_back_offer_action: "Выбрать тариф",
    payment_processing_delayed:
      "Ваш платёж обрабатывается. Активация может занять немного времени.",
    pdf: "PDF",
    per_two_years: "/2 года",
    plan_f_alias_avatars: "Пользовательские аватары псевдонимов и доменов",
    plan_f_mail_rules: "{{value}} фильтров и правил почты",
    plan_f_tracker_protection: "Защита от трекеров",
    promo_forever: "Действует на всё время подписки",
    promo_once_reverts:
      "Применяется только к {{period}}, затем возвращается к {{price}}{{interval}}",
    promo_then_reverts:
      "Затем через {{months}} месяцев вернётся к {{price}}{{interval}}",
    provider_cf_add_mx:
      "Нажмите «Добавить запись», выберите MX, установите приоритет и вставьте значения ниже",
    provider_cf_add_record:
      "Нажмите «Добавить запись», выберите TXT и вставьте значения ниже",
    provider_cf_add_txt_record:
      "Нажмите «Добавить запись», выберите TXT и вставьте значения ниже",
    provider_cf_login: "Войдите в панель управления Cloudflare",
    provider_cf_save: "Нажмите «Сохранить»",
    provider_cf_select_domain: "Выберите домен, затем перейдите в DNS > Записи",
    provider_gd_add_mx:
      "Нажмите «Добавить», выберите MX, установите приоритет и введите значения ниже",
    provider_gd_add_record:
      "Нажмите «Добавить», выберите TXT и введите значения ниже",
    provider_gd_add_txt:
      "Нажмите «Добавить», выберите TXT и введите значения ниже",
    provider_gd_login: "Войдите в аккаунт GoDaddy",
    provider_gd_manage_dns:
      "Перейдите в «Мои продукты» > ваш домен > DNS > «Управление»",
    provider_gd_save: "Нажмите «Сохранить»",
    provider_nc_add_mx:
      "Нажмите «Добавить новую запись», выберите MX, установите приоритет и введите значения ниже",
    provider_nc_add_record:
      "Нажмите «Добавить новую запись», выберите TXT и введите значения ниже",
    provider_nc_add_txt:
      "Нажмите «Добавить новую запись», выберите TXT и введите значения ниже",
    provider_nc_advanced_dns:
      "Перейдите в «Список доменов» > ваш домен > «Расширенный DNS»",
    provider_nc_login: "Войдите в аккаунт Namecheap",
    provider_nc_save: "Нажмите «Сохранить все изменения»",
    reading_and_conversations: "Чтение и беседы",
    record_not_detected:
      "Эта DNS-запись пока не найдена. Изменения могут распространяться несколько минут, поэтому проверьте позже.",
    academic_discount_title: "Скидка для студентов и журналистов",
    academic_discount_description:
      "Скидка 30% на индивидуальные тарифы для подтверждённых студентов и журналистов.",
    academic_intro:
      "Подтвердите свой академический адрес электронной почты, чтобы получить персональный код скидки 30% на тарифы Star, Nova и Supernova.",
    academic_email_placeholder: "you@university.edu",
    academic_send_verification: "Отправить подтверждение",
    academic_sending: "Отправка...",
    academic_verification_sent:
      "Письмо с подтверждением отправлено. Проверьте академическую почту.",
    academic_pending_title: "Ожидает подтверждения",
    academic_pending_description:
      "Мы отправили ссылку для подтверждения на ваш академический адрес. Ссылка действительна 24 часа.",
    academic_resend: "Отправить ещё раз",
    academic_resend_cooldown: "Повторная отправка через {{ seconds }} с",
    academic_code_ready_title: "Ваш код скидки",
    academic_use_at_checkout:
      "Код применяется автоматически при оплате. Его также можно ввести вручную.",
    academic_terms:
      "Скидка 30% на 12 месяцев для индивидуальных тарифов. Активируйте в течение 90 дней.",
    academic_verified_toast:
      "Академическая почта подтверждена. Ваш код скидки готов.",
    academic_failed_toast:
      "Не удалось подтвердить адрес электронной почты. Возможно, срок действия ссылки истёк. Запросите новую.",
    academic_invalid_email:
      "Используйте академический адрес электронной почты, например с окончанием .edu или .ac.uk. Если у вашего университета другой домен, обратитесь в поддержку.",
    academic_email_in_use:
      "Этот академический адрес уже используется для скидки.",
    academic_request_failed:
      "Не удалось отправить письмо с подтверждением. Попробуйте ещё раз.",
    academic_copy_failed: "Не удалось скопировать код.",
    academic_captcha_required: "Пройдите проверку captcha.",
    academic_captcha_unavailable:
      "Aster Mail сейчас не может проверить ваш запрос. Повторите попытку позже или запросите скидку в веб-версии.",
    academic_too_many_attempts:
      "Вы отправили слишком много запросов на подтверждение. Повторите попытку позже.",
    academic_no_pending_request:
      "Ваш запрос на подтверждение больше не активен. Введите академический адрес электронной почты еще раз.",
    academic_journalist_hint:
      "Журналист? Обратитесь в поддержку с пресс-картой, чтобы получить код.",
    refer_a_friend: "Пригласить друга",
    referral_email_body:
      "Привет!\n\nЯ уже некоторое время пользуюсь Aster Mail, и мне очень нравится. Почта хранится зашифрованной ключами, которые есть только у тебя, поэтому те, кто управляет сервисом, не могут прочитать твой ящик.\n\nЕсли хочешь попробовать, вот моя ссылка-приглашение:\n\n{{ referral_link }}\n\nКак только ты начнёшь им пользоваться, мы оба получим {{ amount }} дополнительного хранилища, так что тебе тоже будет польза.\n\nВсего доброго",
    referral_email_subject: "Попробуйте Aster Mail",
    referral_how_it_works: "Как это работает",
    referral_loading_contacts: "Загрузка контактов...",
    referral_no_contacts: "Контакты не найдены. Сначала добавьте контакты.",
    referral_rewards: "Вознаграждения",
    referral_step_earn:
      "Каждый получает {{ amount }} дополнительного хранилища, до {{ max }}.",
    referral_step_share:
      "Поделитесь ссылкой-приглашением с друзьями, семьёй или коллегами.",
    referral_step_signup:
      "Они создают аккаунт по вашей ссылке и начинают им пользоваться.",
    registered: "Зарегистрирован",
    remote_image_loading: "Загрузка внешних изображений",
    remote_image_loading_description:
      "Управлять загрузкой внешних изображений в письмах",
    remote_images_always: "Всегда загружать",
    remote_images_ask: "Спрашивать перед загрузкой",
    remote_images_never: "Никогда не загружать",
    image_cache_label: "Сохранять загруженные изображения на этом устройстве",
    image_cache_description:
      "Сохраняет загруженные изображения в зашифрованном виде на этом устройстве, поэтому повторное открытие письма ничего не отправляет отправителю.",
    image_prefetch_label: "Загружать изображения при получении почты",
    image_prefetch_description:
      "Загружает изображения через Aster, как только новое письмо приходит на это устройство, поэтому отправители не узнают, когда вы его открываете.",
    image_prefetch_unavailable:
      "Доступно, если внешние изображения загружаются автоматически и сохранение изображений включено.",
    image_cache_clear_label: "Сохраненные изображения",
    image_cache_clear_description:
      "Удаляет все изображения, сохраненные на этом устройстве.",
    image_cache_clear_button: "Очистить",
    image_cache_cleared: "Сохраненные изображения удалены",
    remove_key: "Удалить ключ",
    rotate_dkim_description:
      "Создать новый ключ подписи DKIM. Это создаёт новую DNS-запись с новым именем хоста, которую нужно опубликовать у регистратора.",
    rotate_dkim_key: "Обновить ключ DKIM",
    rotate_label: "Обновить",
    rotate_dkim_description_managed:
      "Создайте новый ключ подписи DKIM. Aster Mail обновит запись DNS за вас.",
    rotate_dkim_confirm_title: "Обновить ключ DKIM?",
    rotate_dkim_confirm_managed:
      "Aster Mail создаст новый ключ DKIM для {{domain}} и сам обновит его DNS-запись. Вам ничего не нужно менять.",
    rotate_dkim_confirm_manual:
      "Aster Mail создаст новый ключ DKIM для {{domain}} и сразу начнёт подписывать им вашу почту. Добавьте новую TXT-запись у вашего DNS-провайдера. Пока она не опубликована, проверки DKIM для отправленных вами писем могут не проходить.",
    dkim_rotated_auto_published:
      "Ключ DKIM обновлён. Aster Mail обновил DNS-запись за вас.",
    security_key_registered: "Ключ безопасности зарегистрирован",
    security_key_removed: "Ключ безопасности удалён",
    security_keys: "Ключи безопасности",
    security_keys_description:
      "Используйте аппаратные ключи безопасности или ключи доступа для входа",
    select_color: "Выбрать цвет {{name}}",
    send_referral_to_contacts: "Отправить письмо всем контактам",
    show_signature_separator: "Разделитель подписи",
    show_signature_separator_description:
      "Добавить строку-разделитель '--' над подписью в исходящих письмах.",
    show_aster_branding: "Водяной знак Aster Mail",
    show_aster_branding_description:
      "Показывать «Защищено Aster Mail» в конце исходящих писем.",
    show_aster_branding_free_note:
      "Перейдите на платный тариф, чтобы убрать водяной знак.",
    sidebar_width: "Ширина боковой панели",
    sidebar_width_description: "Изменить ширину навигационной боковой панели.",
    smtp_host_placeholder: "smtp.example.com",
    spam_filter_enabled: "Включить фильтрацию спама",
    spam_filter_enabled_description:
      "Автоматически определять спам и перемещать его в папку спама. Отключите, если хотите управлять спамом вручную.",
    spam_settings_load_failed:
      "Настройки спам-фильтра не загрузились, поэтому эти значения могут не соответствовать вашей учетной записи.",
    dev_mode_needs_unlock:
      "Разблокируйте хранилище, чтобы изменить режим разработчика.",
    translate_languages_keep_one: "Оставьте хотя бы один язык для перевода.",
    spam_sensitivity_description:
      "Управлять агрессивностью спам-фильтра при определении подозрительных писем.",
    status_active: "Активен",
    status_dns_pending: "DNS ожидает",
    status_suspended: "Заблокирован",
    status_verifying: "Проверка",
    stop_sync_description:
      "Остановить синхронизацию? Уже импортированные письма останутся в почтовом ящике.",
    stop_sync_title: "Остановить синхронизацию?",
    storage_format_ipfs_hint:
      "Частный IPFS хранит ваши зашифрованные файлы по хешу их содержимого на собственных серверах Aster. Он не подключен к публичной сети IPFS, и только ваши ключи могут расшифровать ваши файлы.",
    subscription_activated: "Подписка активирована.",
    switch_billing_loss:
      "Переход на ежемесячную оплату обойдётся дополнительно {{amount}} в год.",
    sync_15_min: "15 мин",
    sync_1_hour: "1 час",
    sync_2_hours: "2 часа",
    sync_30_min: "30 мин",
    sync_5_min: "5 мин",
    sync_6_hours: "6 часов",
    sync_progress_count: "Импортировано {{ processed }} из {{ total }} писем",
    sync_progress_preparing: "Подготовка импорта...",
    sync_checking_new: "Проверка новой почты…",
    sync_result_imported: "Импортировано новых писем: {{ count }}",
    sync_result_imported_one: "Импортировано {{ count }} новое письмо",
    sync_result_up_to_date: "Всё актуально. Новых писем нет.",
    sync_stopped: "Синхронизация остановлена",
    purging_progress:
      "Удаление импортированных писем… {{ current }} из {{ total }}",
    purging_simple: "Удаление импортированных писем…",
    time_format_12h: "12-часовой (1:30 PM)",
    time_format_24h: "24-часовой (13:30)",
    tracking_protection_enabled: "Включить защиту от отслеживания",
    tracking_protection_enabled_description:
      "Блокировать элементы отслеживания в письмах для защиты конфиденциальности",
    tracking_protection_title: "Защита от отслеживания",
    trusted_2fa_description:
      "Устройства, которые вы отметили как доверенные, пропускают запрос 2FA на 30 дней. Смена пароля немедленно аннулирует все доверенные устройства.",
    trusted_2fa_empty: "Доверенных устройств нет.",
    trusted_2fa_expires: "Истекает {{when}}",
    trusted_2fa_last_used: "Последнее использование {{when}}",
    trusted_2fa_revoke: "Отозвать",
    trusted_2fa_revoke_all: "Отозвать все доверенные устройства",
    trusted_2fa_revoke_confirm:
      "При следующем входе на этом устройстве потребуется код подтверждения.",
    trusted_2fa_revoke_all_confirm:
      "При следующем входе на всех доверенных устройствах потребуется код подтверждения.",
    trusted_2fa_revoked_all_toast: "Все доверенные устройства отозваны",
    trusted_2fa_revoked_toast: "Доверенное устройство отозвано",
    trusted_2fa_title: "Доверенные устройства 2FA",
    trusted_devices: "Доверенные устройства",
    trusted_devices_created: "Связан",
    trusted_devices_description:
      "Десктопные и мобильные приложения, связанные с вашим аккаунтом. Отзыв устройства выходит из системы и удаляет локальный ключ хранилища.",
    trusted_devices_empty: "Связанных устройств пока нет.",
    trusted_devices_last_seen: "Последний раз видели",
    trusted_devices_never: "Никогда",
    trusted_devices_revoke: "Отозвать",
    trusted_devices_revoke_all: "Отозвать все",
    trusted_devices_revoke_all_confirm: "Отозвать все устройства?",
    trusted_devices_revoked_all_toast: "Все устройства отозваны",
    trusted_devices_revoke_confirm: "Отозвать {{ name }}?",
    two_factor_auth_disabled: "Двухфакторная аутентификация отключена",
    upgrade: "Обновить тариф",
    upgrade_buy_storage: "Купить хранилище",
    upgrade_generic_resource: "Лимит тарифа",
    upgrade_inline_card_description:
      "Чтобы освободить место, повысьте тариф или удалите часть элементов.",
    upgrade_inline_card_title: "Вы достигли лимита тарифного плана",
    upgrade_modal_description_generic:
      "Вы достигли лимита текущего тарифа. Повысьте тариф, чтобы получить больше.",
    upgrade_modal_description_specific:
      "Вы достигли лимита {{resource}} на тарифе {{plan}}. Повысьте тариф, чтобы получить больше.",
    upgrade_headroom_title: "Больше: {{resource}}",
    upgrade_headroom_subtitle:
      "Вы используете {{current}} из {{max}} ({{resource}}) в тарифе {{plan}}. Перейдите на другой тариф, чтобы увеличить лимит.",
    upgrade_modal_title: "Вы достигли лимита тарифа",
    plan_picker_limit_subtitle:
      "Вы достигли лимита {{resource}} в тарифе {{plan}}.",
    plan_picker_generic_subtitle: "Вы достигли лимита вашего тарифа.",
    plan_picker_storage_subtitle:
      "Новая почта приостановлена, пока вы не освободите место или не смените тариф.",
    plan_picker_family_link: "Семейные тарифы",
    plan_picker_individual_link: "Индивидуальные тарифы",
    plan_required_for_aliases:
      "Нужен тариф {{plan}} для большего числа почтовых псевдонимов",
    plan_required_for_domains:
      "Нужен тариф {{plan}} для большего числа собственных доменов",
    plan_required_for_templates:
      "Нужен тариф {{plan}} для большего числа шаблонов писем",
    plan_required_for_signatures:
      "Нужен тариф {{plan}} для большего числа подписей",
    plan_required_for_filters:
      "Нужен тариф {{plan}} для большего числа собственных фильтров",
    plan_required_for_categories:
      "Нужен тариф {{plan}} для собственных категорий",
    plan_required_for_linked_accounts:
      "Нужен тариф {{plan}} для большего числа подключённых аккаунтов",
    plan_required_for_synced_accounts:
      "Нужен тариф {{plan}} для большего числа синхронизируемых аккаунтов",
    plan_required_for_send_only_accounts:
      "Нужен тариф {{plan}} для большего числа аккаунтов только для отправки",
    plan_required_for_folders: "Нужен тариф {{plan}} для большего числа папок",
    plan_required_for_storage:
      "Нужен тариф {{plan}} для большего объёма хранилища",
    plan_required_for_advanced_aliases:
      "Нужен тариф {{plan}} для расширенных настроек псевдонимов",
    plan_required_for_alias_photos: "Нужен тариф {{plan}} для фото псевдонимов",
    plan_required_for_alias_rules:
      "Нужен тариф {{plan}} для правил псевдонимов",
    plan_required_for_external_relay:
      "Нужен тариф {{plan}} для внешней пересылки",
    plan_required_for_auto_delete:
      "Нужен тариф {{plan}} для автоочистки спама и корзины",
    plan_required_for_auto_forwarding: "Нужен тариф {{plan}} для автопересылки",
    plan_required_for_catch_all: "Нужен тариф {{plan}} для адресов catch-all",
    plan_required_for_priority_support:
      "Нужен тариф {{plan}} для приоритетной поддержки",
    plan_required_for_quiet_hours: "Нужен тариф {{plan}} для тихих часов",
    plan_required_for_remove_branding:
      "Нужен тариф {{plan}}, чтобы убрать брендинг Aster",
    plan_required_for_vacation_reply:
      "Нужен тариф {{plan}} для автоответа об отпуске",
    plan_required_for_directories:
      "Нужен тариф {{plan}} для каталогов псевдонимов",
    plan_required_for_contact_merge:
      "Нужен тариф {{plan}} для объединения повторяющихся контактов",
    plan_required_for_key_rotation:
      "Нужен тариф {{plan}} для собственной ротации ключей",
    plan_required_for_encrypted_export:
      "Нужен тариф {{plan}} для зашифрованного экспорта",
    plan_required_for_mta_sts: "Нужен тариф {{plan}} для размещения MTA-STS",
    plan_required_for_locked_folders:
      "Нужен тариф {{plan}} для папок с паролем",
    plan_required_for_dedicated_support:
      "Нужен тариф {{plan}} для персональной поддержки",
    plan_required_for_early_access: "Нужен тариф {{plan}} для раннего доступа",
    plan_required_for_receipt_tracking:
      "Нужен тариф {{plan}} для отслеживания чеков и доставок",
    plan_required_for_primary_renames:
      "Нужен тариф {{plan}} для смены основного адреса",
    plan_required_for_display_address:
      "Для выбора отображаемого адреса нужен тариф {{plan}}",
    plan_required_for_sender_pinning:
      "Нужен тариф {{plan}} для закрепления отправителей",
    plan_required_for_reverse_contacts:
      "Нужен тариф {{plan}} для большего числа обратных контактов",
    upgrade_perk_aliases: "Больше псевдонимов и пользовательских доменов",
    upgrade_perk_domains: "Расширенные фильтры, подписи и шаблоны",
    upgrade_perk_features:
      "Ответ об отсутствии, отложенная отправка и многое другое",
    upgrade_perk_storage: "Больше хранилища для многолетней почты",
    upgrade_view_plans: "Посмотреть тарифы",
    usage_filters: "Пользовательские фильтры",
    usage_custom_categories: "Пользовательские категории",
    username_placeholder: "user@example.com",
    vacation_n_replies_sent: "Отправлено {{count}} ответа",
    vacation_one_reply_sent: "1 ответ отправлен",
    vacation_reply_count_one: "Отправлен {{count}} ответ",
    vacation_reply_count_other: "Отправлено {{count}} ответа",
    vacation_reply_last: "Последний: {{date}}",
    vacation_reply_tab_label: "Ответ об отсутствии",
    verify_all_records: "Проверить все записи",
    view_dns_records: "Просмотреть DNS-записи",
    search_placeholder: "Поиск в настройках...",
    theme_sync_across_devices: "Синхронизировать тему между устройствами",
    theme_sync_across_devices_description:
      "Отключите, чтобы на этом устройстве была своя тема.",
    hide_scrollbars: "Скрыть полосы прокрутки",
    hide_scrollbars_description:
      "Скрывает полосы прокрутки на всех ваших устройствах. Списки и письма по-прежнему можно прокручивать.",
    product_updates: "Новости продукта",
    product_updates_description:
      "Получайте письмо, когда Aster выпускает заметное обновление",
    product_updates_info:
      "Сообщения о безопасности и правилах приходят всегда, даже когда этот параметр выключен. Aster не фиксирует, открываете ли вы эти письма и переходите ли по ссылкам.",
    product_updates_turned_off:
      "Новости продукта отключены. Включить их можно здесь.",
    product_updates_save_failed:
      "Настройка новостей продукта не сохранена. Повторите попытку.",
    special_offers: "Спецпредложения",
    special_offers_description:
      "Время от времени показывать в приложении предложения тарифов со скидкой. Когда этот параметр выключен, вы не видите предложений и ваш аккаунт не учитывается в результатах предложений.",
    special_offers_save_failed:
      "Настройка спецпредложений не сохранена. Повторите попытку.",
    criterion_passkey: "Ключ доступа добавлен",
    criterion_recovery_codes: "Коды восстановления сохранены",
    criterion_read_receipts_off: "Уведомления о прочтении отключены",
    send_read_receipts_label: "Отправлять уведомления о прочтении",
    send_read_receipts_description:
      "Отправители узнают, когда вы открыли их письма.",
    alias_captcha_required: "Пройдите проверку, чтобы создать псевдоним.",
    attach_public_key_title: "Прикреплять открытый ключ к каждому письму",
    attach_public_key_description:
      "Добавляет ваш открытый PGP-ключ в виде файла .asc, если у вас есть ключ для адреса отправителя. Запланированные письма его не содержат.",
    obscure_subject_title: "Скрывать тему в зашифрованных письмах",
    obscure_subject_description:
      "Заменяет видимую тему тремя точками, когда письмо зашифровано, а настоящую тему передаёт внутри зашифрованной части",
    info_obscure_subject_title: "Скрывать тему в зашифрованных письмах",
    info_obscure_subject_description:
      "Темы обычно передаются без шифрования, поэтому их читает любой, через кого проходит письмо. Когда параметр включён, зашифрованное письмо уходит с тремя точками вместо темы, а настоящая тема защищена внутри зашифрованной части. Получатели, чей почтовый клиент поддерживает защищённые заголовки, увидят настоящую тему. Остальные увидят три точки в списке и найдут тему в начале письма, поэтому включайте параметр, только если этот компромисс вас устраивает.",
    browse_folder: "Выбрать папку",
    money_back_guarantee: "Возврат денег в течение 30 дней",
    plan_every_plan_includes:
      "Каждый тариф включает сквозное шифрование, хранилище с нулевым доступом и приложения с открытым исходным кодом.",
    cancel_anytime: "Отмена в любой момент",
    billed_annually: "оплата раз в год",
    save_annually_hint: "Экономьте 20 % при оплате за год",
    billing_checkout_cancelled:
      "Оформление заказа отменено. Средства не списаны. Повторить попытку можно в любой момент в настройках.",
    upgrade_resume_title: "Завершите переход на новый план",
    upgrade_resume_description:
      "Вы покинули страницу оплаты, не завершив её. Продолжите с того места, где остановились.",
    referral_your_discount: "Ваша скидка",
    referral_discount_active: "Активна",
    referral_discount_redeemed: "Использована",
    referral_discount_expired: "Истекла",
    referral_discount_auto_apply:
      "Применяется автоматически при оплате, вводить ничего не нужно.",
    referral_discount_expires: "Действует до {{ date }}",
    invite_storage_line:
      "Вы оба получите {{ amount }} дополнительного хранилища",
    invite_storage_note:
      "Создайте бесплатный аккаунт по этой ссылке. Хранилище появится на обоих аккаунтах, как только вы начнёте пользоваться своим.",
    invite_discount_note:
      "А ещё скидка {{ percent }}%, если однажды перейдёте на платный тариф.",
    invite_cta_create_account_storage: "Создать бесплатный аккаунт",
    invite_friends: "Пригласить друзей",
    invite_sidebar_earned: "получено {{ amount }}",
    referral_storage_headline:
      "Получайте {{ amount }} хранилища за каждого присоединившегося друга",
    referral_storage_subhead:
      "Ваш друг тоже получит {{ amount }}. Хранилище появляется, когда он начинает пользоваться аккаунтом, до {{ max }}.",
    referral_storage_earned_badge: "получено {{ amount }}",
    referral_active_referrals: "Активные",
    referral_share_button: "Поделиться приглашением",
    referral_show_qr: "Показать QR-код",
    referral_hide_qr: "Скрыть QR-код",
    referral_qr_hint:
      "Наведите камеру телефона на этот код, чтобы открыть приглашение.",
    referral_qr_alt: "QR-код вашей ссылки-приглашения в Aster Mail",
    referral_share_title: "Присоединяйтесь ко мне в Aster Mail",
    referral_share_message:
      "Я пользуюсь Aster Mail ради почты со сквозным шифрованием. Зарегистрируйтесь по моей ссылке, и мы оба получим {{ amount }} дополнительного хранилища.",
    referral_shared: "Приглашение отправлено",
    referral_message_copied: "Текст приглашения скопирован",
    referral_bonus_gauge_label: "Полученное хранилище",
    referral_bonus_max: "Максимум: {{ value }}",
    referral_status_active: "Активно",
    referral_email_all_contacts_hint:
      "Отправляет по одному письму каждому контакту из адресной книги.",
    referral_claim_title: "Вас пригласили?",
    referral_claim_description:
      "Введите код из приглашения, и вы оба получите {{ amount }} дополнительного хранилища. Добавить его можно до {{ date }}.",
    referral_claim_placeholder: "Код приглашения",
    referral_claim_button: "Добавить код",
    referral_claim_success:
      "Приглашение добавлено. Хранилище появится, когда вы попользуетесь Aster Mail пару дней.",
    referral_claim_invalid: "Этот код приглашения недействителен.",
    referral_commission_headline:
      "Получайте {{ percent }}% с каждого платежа ваших друзей",
    referral_commission_subhead:
      "Поделитесь ссылкой. Когда друг оформит подписку, вы будете получать долю с каждого его платежа, пока подписка активна.",
    referral_step_earn_commission:
      "Когда они оформят подписку, вы получаете {{ percent }}% с каждого их платежа.",
    referral_share_message_plain:
      "Я пользуюсь Aster Mail для сквозного шифрования почты. Присоединяйтесь по моей ссылке.",
    referral_email_body_plain:
      "Привет!\n\nЯ уже некоторое время пользуюсь Aster Mail, и мне очень нравится. Почта хранится зашифрованной ключами, которые есть только у тебя, поэтому те, кто управляет сервисом, не могут прочитать твой ящик.\n\nЕсли хочешь попробовать, вот моя ссылка-приглашение:\n\n{{ referral_link }}\n\nВсего доброго",
    referral_claim_window_closed:
      "Срок, в течение которого можно добавить код приглашения к этому аккаунту, истёк.",
    referral_claim_already: "К этому аккаунту уже привязано приглашение.",
    referral_claim_self: "Нельзя использовать собственный код приглашения.",
    domain_purchase_not_released:
      "Покупка доменов пока недоступна. Она появится в одном из следующих обновлений.",
    domain_step_ownership_title: "Подтвердите, что домен ваш",
    domain_step_mx_title: "Получайте почту на своём домене",
    domain_step_spf_title: "Разрешите Aster отправлять почту от вашего имени",
    domain_step_dkim_title: "Подписывайте исходящую почту",
    domain_step_dmarc_title: "Не дайте другим выдавать себя за вас",
    domain_step_tlsrpt_title: "Получайте отчёты об ошибках шифрования",
    domain_health_ok_title: "{{domain}} работает",
    domain_connect_field_type: "Тип",
    domain_connect_host_blank: "Оставьте пустым или введите @",
    domain_connect_at_hint:
      "@ означает сам домен {{domain}}. Если ваш DNS-провайдер не принимает @, оставьте это поле пустым.",
    domain_connect_status_found: "Найдено",
    domain_connect_record_found: "Запись найдена",
    domain_connect_moving_next: "Переход к следующему шагу",
    domain_connect_not_found_title: "Пока не найдено",
    domain_connect_not_found_body:
      "Изменения DNS могут появиться через несколько минут. Проверьте ещё раз чуть позже.",
    domain_connect_progress: "Подтверждено записей: {{verified}} из {{total}}.",
    domain_connect_using_domain: "Aster будет использовать {{domain}}",
    domain_connect_howto_signin:
      "Войдите туда, где вы управляете DNS своего домена. Обычно это компания, у которой вы купили домен.",
    domain_connect_howto_open:
      "Откройте настройки DNS и добавьте новую запись.",
    domain_connect_howto_fill:
      "Выберите тип записи {{type}}, затем скопируйте имя хоста и значение сверху в соответствующие поля.",
    domain_connect_howto_fill_mx:
      "Выберите тип записи MX, затем скопируйте имя хоста, приоритет и почтовый сервер сверху в соответствующие поля.",
    domain_connect_howto_save: "Сохраните запись и нажмите «Проверить сейчас».",
    domain_connect_ownership_description:
      "Добавьте эту запись TXT, чтобы Aster мог подтвердить, что домен принадлежит вам. Остальные записи проверяются после того, как найдена эта.",
    domain_connect_status_missing: "Пока не найдено",
    domain_connect_status_checking: "Проверка",
    domain_connect_status_waiting: "Ещё не проверено",
    domain_connect_how_to: "Как её добавить",
    domain_connect_intro:
      "Используйте свой домен для адресов электронной почты. Затем вы добавите несколько DNS-записей, а Aster проверит их за вас.",
    domain_connect_no_domain: "Нет домена?",
    domain_connect_buy_link: "Купите его в Aster",
    domain_connect_title: "Подключение {{domain}}",
    domain_connect_done_title: "Домен {{domain}} подключён",
    domain_connect_done_body:
      "Ваш домен готов. Теперь можно создавать адреса на нём.",
    domain_connect_saved_note: "Все обязательные записи на месте.",
    domain_connect_finish_later: "Завершить позже",
    domain_connect_check_now: "Проверить сейчас",
    domain_health_ok_body:
      "Вы можете отправлять и получать почту на этом домене, а письма подписываются и попадают во «Входящие».",
    domain_health_warning_title:
      "Почта работает, но письма могут попадать в спам",
    domain_health_warning_body:
      "Вы получаете почту на этом домене. Выполните пункты ниже, чтобы отправляемым письмам тоже доверяли.",
    domain_health_critical_title: "Вы не получаете письма",
    domain_health_critical_body:
      "Письма на этот домен не доходят до Aster. Исправьте пункт ниже, и доставка возобновится за несколько минут.",
    domain_health_unknown_title: "Не удалось прочитать ваш DNS",
    domain_health_unknown_body:
      "Обычно это значит, что записи недавно изменились и ещё не распространились. Aster продолжает проверку.",
    domain_health_recheck: "Проверить сейчас",
    domain_health_checking: "Проверка",
    domain_health_last_checked: "Последняя проверка в {{when}}",
    domain_health_auto_checking:
      "Автоматическая проверка каждые несколько секунд",
    domain_check_mx_label: "Получение почты",
    domain_check_spf_label: "Разрешение на отправку",
    domain_check_dkim_label: "Подпись сообщений",
    domain_check_dmarc_label: "Защита от подмены отправителя",
    domain_check_mx_pass:
      "Письма на этот домен приходят в ваши «Входящие» в Aster.",
    domain_check_spf_pass:
      "Другие провайдеры принимают письма, которые Aster отправляет от вашего имени.",
    domain_check_dkim_pass:
      "Исходящая почта подписана, поэтому её не считают поддельной.",
    domain_check_dmarc_pass:
      "Никто другой не сможет отправлять письма от имени вашего домена.",
    domain_check_unknown:
      "Пока не удалось прочитать эту запись. Проверка продолжается.",
    domain_check_generic_failure:
      "Эта запись ещё настроена неверно. Добавьте запись ниже, чтобы исправить.",
    domain_reason_mx_missing:
      "Вам пока никто не может написать. У домена нет маршрута почты, поэтому письма возвращаются отправителю.",
    domain_reason_mx_points_elsewhere:
      "Почта уходит к прежнему провайдеру, а не в Aster. Удалите старые MX-записи, чтобы письма приходили в этот ящик.",
    domain_reason_mx_shared:
      "Часть вашей почты может уходить на {{detail}}, а не в Aster, потому что у этой MX-записи такой же или более высокий приоритет. Удалите её, чтобы вся почта приходила в этот ящик.",
    domain_reason_spf_missing:
      "Ваши письма могут отклоняться или попадать в спам: другим провайдерам ничто не сообщает, что Aster вправе отправлять от вашего имени.",
    domain_reason_spf_missing_include:
      "У домена уже есть SPF-запись, но в ней нет Aster. Добавьте Aster, иначе исходящие письма могут отклоняться.",
    domain_reason_spf_duplicate_records:
      "У вас несколько SPF-записей. Провайдеры игнорируют их все, поэтому объедините их в одну.",
    domain_reason_dkim_missing_or_stale:
      "Исходящая почта не подписана и выглядит поддельной. Добавьте запись подписи, чтобы письмам доверяли.",
    domain_hint_dkim_truncated:
      "Ваша DKIM-запись обрезана. Так бывает, когда DNS-хостинг ограничивает значения 255 символами. Вставьте значение целиком или используйте более короткий ключ.",
    domain_hint_dkim_quoted:
      "Ваша DKIM-запись содержит кавычки. Удалите их и вставьте значение одной строкой.",
    domain_hint_dkim_other_key:
      "Ваша DKIM-запись содержит другой ключ. Замените её значение на показанное здесь.",
    domain_reason_dmarc_missing:
      "Кто угодно может отправлять письма от имени вашего домена. Добавьте эту запись, когда заработают два пункта выше.",
    domain_fix_show_record: "Показать запись для добавления",
    domain_fix_hide_record: "Скрыть запись",
    domain_provider_detected: "Вашим DNS управляет {{provider}}",
    domain_provider_open: "Открыть {{provider}}",
    crypto_rate_notice:
      "Когда вы выбираете монету, мы фиксируем курс и показываем точную сумму к отправке. Курс держится 60 минут во всех сетях. Ничего не списывается, пока вы сами не отправите платёж.",
    crypto_exchange_warning:
      "Платите из кошелька, которым управляете вы. Если вы отправите средства с биржи или обменного сервиса, платёж придёт с адреса, который вам не принадлежит, и обработчик не сможет сопоставить его с вашим заказом. Завершите платёж в течение времени, указанного на странице оплаты.",
    crypto_energy_toggle: "Энергопотребление этих сетей",
    crypto_energy_btc:
      "Биткойн: примерно от 700 до 1400 кВт·ч на транзакцию. Источник: Cambridge Bitcoin Electricity Consumption Index, 2026.",
    crypto_energy_eth:
      "Ethereum: примерно от 0,01 до 0,05 кВт·ч на транзакцию, а сети, которые рассчитываются в нём, например Base, расходуют ещё меньше. Источник: Ethereum Foundation со ссылкой на CCRI, 2026.",
    crypto_energy_l2:
      "Сети, которые объединяют транзакции и рассчитываются пакетом в Ethereum, например Base, потребляют заметно меньше, чем одна транзакция в основной сети Ethereum. У нас нет первичного источника, за который мы бы поручились, поэтому конкретную цифру мы не публикуем.",
    crypto_energy_xmr:
      "Monero: proof-of-work, майнится на процессорах общего назначения. Мы не нашли актуальной цифры, за которую бы поручились, поэтому её не публикуем.",
    crypto_energy_caveat:
      "Это оценки сторонних источников, а не наши измерения, и показатели на транзакцию оспариваются. Мы не делаем экологических заявлений ни об одном способе оплаты.",
    crypto_native_rate_label: "Обменный курс",
    crypto_native_last_checked_label: "Последняя проверка",
    crypto_native_rate_value: "Применённый курс: 1 {{coin}} = {{rate}}",
    crypto_native_commit_notice:
      "Выберите монету, чтобы зафиксировать курс. Платёж вы затем отправляете сами из своего кошелька.",
    feature_1000_emails: "1000 писем",
    fam_kids_tab: "Дети",
    fam_kids_title: "Зарезервированные адреса для детей",
    fam_kids_subtitle:
      "Зарезервируйте адрес для ребёнка сейчас, а настройку он завершит позже со своим паролем.",
    fam_kids_seats_used: "Использовано {{used}} из {{max}} семейных мест",
    fam_kids_reserve_btn: "Зарезервировать адрес",
    fam_kids_seats_full:
      "Семейная группа заполнена. Освободите место, чтобы зарезервировать ещё один адрес.",
    fam_kids_empty: "Зарезервированных адресов пока нет.",
    fam_kids_username_label: "Адрес",
    fam_kids_username_ph: "имя пользователя ребёнка",
    fam_kids_info_title: "Зарезервированные детские адреса",
    fam_kids_info_desc:
      "Адрес закрепляется за вашим ребёнком и недоступен остальным. Позже ребёнок или вы завершите настройку с личным паролем. Так создаётся настоящая учётная запись с нулевым доступом, которая автоматически входит в вашу семью.",
    fam_kids_nickname_label: "Прозвище (необязательно)",
    fam_kids_nickname_ph: "например, Ваня",
    fam_kids_storage_label: "Хранилище для этого адреса",
    fam_kids_checking: "Проверка доступности...",
    fam_kids_available: "Доступен",
    fam_kids_taken: "Уже занят",
    fam_kids_reserved_taken: "Уже зарезервирован",
    fam_kids_invalid: "Недопустимое имя пользователя",
    fam_kids_consent_label:
      "Подтверждаю, что являюсь родителем или законным представителем этого ребёнка и согласен на создание для него учётной записи.",
    fam_kids_consent_required:
      "Подтвердите родительское согласие, чтобы продолжить.",
    fam_kids_link_hint:
      "Любой, у кого есть ссылка, может настроить этот адрес. Делитесь ею только с ребёнком и создайте новую, если она утекла.",
    fam_kids_create: "Зарезервировать",
    fam_kids_creating: "Резервирование...",
    fam_kids_cancel: "Отмена",
    fam_kids_created: "Адрес зарезервирован, ссылка скопирована",
    fam_kids_address_reserved: "Адрес зарезервирован",
    fam_kids_create_failed:
      "Не удалось зарезервировать этот адрес. Попробуйте ещё раз.",
    fam_kids_copy_link: "Копировать ссылку для настройки",
    fam_kids_link_copied: "Ссылка для настройки скопирована",
    fam_kids_regenerate: "Создать новую ссылку",
    fam_kids_regenerated: "Создана новая ссылка",
    fam_kids_setup_now: "Настроить сейчас",
    fam_kids_release: "Освободить",
    fam_kids_released: "Резервирование снято",
    fam_kids_release_confirm:
      "Освободить этот зарезервированный адрес? Он снова станет доступен всем.",
    fam_kids_status_reserved: "Зарезервирован",
    fam_kids_status_claimed: "Активен",
    fam_kids_claimed_active:
      "Учётная запись настроена и добавлена в вашу семью",
    fam_kids_load_failed:
      "Не удалось загрузить резервирования. Попробуйте ещё раз.",
    fam_kids_claim_setup_for: "Настройка {{address}}",
    fam_kids_claim_intro:
      "Задайте пароль, чтобы завершить настройку семейного адреса.",
    fam_kids_claim_invalid_title: "Ссылка больше недействительна",
    fam_kids_claim_invalid_body:
      "Ссылка истекла, уже использована или отозвана. Попросите новую у владельца семьи.",
    fam_kids_claim_signed_in_title: "Вы вошли в другую учётную запись",
    fam_kids_claim_signed_in_body:
      "Эта ссылка создаёт новую детскую учётную запись. Откройте её в приватном окне или в режиме инкогнито либо скопируйте для устройства ребёнка.",
    fam_kids_release_modal_title: "Освободить этот адрес?",
    fam_kids_release_modal_body:
      "{{address}} снова станет доступен для регистрации кем угодно. Отменить это нельзя.",
    fam_kids_release_btn: "Освободить",
    fam_org_event_address_reserved: "Адрес зарезервирован",
    fam_org_event_reservation_released: "Резервирование снято",
    fam_org_event_shared_mailbox_created: "Общий ящик создан",
    fam_org_event_shared_mailbox_deleted: "Общий ящик удалён",
    fam_org_event_shared_mailbox_grant_added:
      "Доступ к общему ящику предоставлен",
    fam_org_event_shared_mailbox_grant_revoked: "Доступ к общему ящику отозван",
    fam_org_event_shared_mailbox_rotated: "Ключи общего ящика обновлены",
    fam_org_event_consent_request_created: "Запрошено согласие",
    fam_org_event_consent_declined: "В согласии отказано",
    fam_org_event_consent_all_accepted: "Согласие получено",
    fam_org_activity_address_reserved:
      "{{actor}} зарезервировал(а) адрес для ребёнка",
    fam_org_activity_reservation_released:
      "{{actor}} освободил(а) зарезервированный адрес",
    fam_org_activity_shared_mailbox_created: "{{actor}} создал(а) общий ящик",
    fam_org_activity_shared_mailbox_deleted: "{{actor}} удалил(а) общий ящик",
    fam_org_activity_shared_mailbox_grant_added:
      "{{actor}} предоставил(а) доступ к общему ящику",
    fam_org_activity_shared_mailbox_grant_revoked:
      "{{actor}} отозвал(а) доступ к общему ящику",
    fam_org_activity_shared_mailbox_rotated:
      "{{actor}} обновил(а) ключи общего ящика",
    fam_org_activity_group_member_added:
      "{{actor}} добавил(а) {{target}} в группу",
    fam_org_activity_group_member_added_generic:
      "{{actor}} добавил(а) участника в группу",
    fam_org_activity_group_member_removed:
      "{{actor}} удалил(а) {{target}} из группы",
    fam_org_activity_group_member_removed_generic:
      "{{actor}} удалил(а) участника из группы",
    fam_org_activity_consent_request_created: "{{actor}} запросил(а) согласие",
    fam_org_activity_consent_declined: "{{actor}} отклонил(а) запрос согласия",
    fam_org_activity_consent_all_accepted: "Все приняли запрос согласия",
    color_theme_pink: "Розовый",
    color_theme_emerald: "Изумрудный",
    color_theme_black: "Чёрный",
    sign_out_everywhere_success_one:
      "Выполнен выход из {{count}} другого сеанса",
    sign_out_everywhere_success_few:
      "Выполнен выход из {{count}} других сеансов",
    sign_out_everywhere_success_many:
      "Выполнен выход из {{count}} других сеансов",
    sign_out_everywhere_success_other:
      "Выполнен выход из {{count}} других сеансов",
    deleted_emails_count_one: "Удалено {{count}} письмо",
    deleted_emails_count_few: "Удалено {{count}} письма",
    deleted_emails_count_many: "Удалено {{count}} писем",
    deleted_emails_count_other: "Удалено {{count}} письма",
    external_account_count_one: "{{count}} внешний аккаунт",
    external_account_count_few: "{{count}} внешних аккаунта",
    external_account_count_many: "{{count}} внешних аккаунтов",
    external_account_count_other: "{{count}} внешних аккаунта",
    email_count_one: "{{count}} письмо",
    email_count_few: "{{count}} письма",
    email_count_many: "{{count}} писем",
    email_count_other: "{{count}} письма",
    allowed_senders_count_one: "{{count}} разрешённый отправитель",
    allowed_senders_count_few: "{{count}} разрешённых отправителя",
    allowed_senders_count_many: "{{count}} разрешённых отправителей",
    allowed_senders_count_other: "{{count}} разрешённых отправителя",
    blocked_senders_count_one: "{{count}} заблокированный отправитель",
    blocked_senders_count_few: "{{count}} заблокированных отправителя",
    blocked_senders_count_many: "{{count}} заблокированных отправителей",
    blocked_senders_count_other: "{{count}} заблокированных отправителя",
    plan_domains_count_one: "{{count}} домен",
    plan_domains_count_few: "{{count}} домена",
    plan_domains_count_many: "{{count}} доменов",
    plan_domains_count_other: "{{count}} домена",
    forwarding_rules_count_one: "{{count}} правило пересылки",
    forwarding_rules_count_few: "{{count}} правила пересылки",
    forwarding_rules_count_many: "{{count}} правил пересылки",
    forwarding_rules_count_other: "{{count}} правила пересылки",
    export_complete_errors_one:
      "Не удалось экспортировать {{count}} сообщение.",
    export_complete_errors_few:
      "Не удалось экспортировать {{count}} сообщения.",
    export_complete_errors_many:
      "Не удалось экспортировать {{count}} сообщений.",
    export_complete_errors_other:
      "Не удалось экспортировать {{count}} сообщения.",
    export_complete_skipped_undecryptable_one:
      "Не удалось расшифровать {{count}} сообщение, оно не вошло в этот архив.",
    export_complete_skipped_undecryptable_few:
      "Не удалось расшифровать {{count}} сообщения, они не вошли в этот архив.",
    export_complete_skipped_undecryptable_many:
      "Не удалось расшифровать {{count}} сообщений, они не вошли в этот архив.",
    export_complete_skipped_undecryptable_other:
      "Не удалось расшифровать {{count}} сообщения, они не вошли в этот архив.",
    export_complete_skipped_attachments_one:
      "Не удалось расшифровать {{count}} вложение, оно не вошло в этот архив.",
    export_complete_changed_attachments_one:
      "{{count}} вложение не совпадает с файлами, отправленными с письмом, но оно включено в этот архив.",
    export_complete_skipped_attachments_few:
      "Не удалось расшифровать {{count}} вложения, они не вошли в этот архив.",
    export_complete_changed_attachments_few:
      "{{count}} вложения не совпадают с файлами, отправленными с письмами, но они включены в этот архив.",
    export_complete_skipped_attachments_many:
      "Не удалось расшифровать {{count}} вложений, они не вошли в этот архив.",
    export_complete_changed_attachments_many:
      "{{count}} вложений не совпадают с файлами, отправленными с письмами, но они включены в этот архив.",
    export_complete_skipped_attachments_other:
      "Не удалось расшифровать {{count}} вложения, они не вошли в этот архив.",
    export_complete_changed_attachments_other:
      "{{count}} вложения не совпадают с файлами, отправленными с письмами, но они включены в этот архив.",
    fam_consent_body_one:
      "Это изменение относится ко всему семейному тарифу. Aster отправит запрос на согласие {{count}} участнику. Изменение вступит в силу только после того, как его примут все участники.",
    fam_consent_body_few:
      "Это изменение относится ко всему семейному тарифу. Aster отправит запрос на согласие {{count}} участникам. Изменение вступит в силу только после того, как его примут все участники.",
    fam_consent_body_many:
      "Это изменение относится ко всему семейному тарифу. Aster отправит запрос на согласие {{count}} участникам. Изменение вступит в силу только после того, как его примут все участники.",
    fam_consent_body_other:
      "Это изменение относится ко всему семейному тарифу. Aster отправит запрос на согласие {{count}} участникам. Изменение вступит в силу только после того, как его примут все участники.",
    purge_confirm_message_one:
      "Будет навсегда удалено {{count}} письмо, импортированное из {{email}}. Это действие нельзя отменить.",
    purge_confirm_message_few:
      "Будет навсегда удалено {{count}} письма, импортированных из {{email}}. Это действие нельзя отменить.",
    purge_confirm_message_many:
      "Будет навсегда удалено {{count}} писем, импортированных из {{email}}. Это действие нельзя отменить.",
    purge_confirm_message_other:
      "Будет навсегда удалено {{count}} письма, импортированных из {{email}}. Это действие нельзя отменить.",
    alias_export_summary_one: "{{count}} запись в {{files}}.",
    alias_export_summary_few: "{{count}} записи в {{files}}.",
    alias_export_summary_many: "{{count}} записей в {{files}}.",
    alias_export_summary_other: "{{count}} записи в {{files}}.",
    app_lock_attempts_remaining_one: "Осталась {{count}} попытка",
    app_lock_attempts_remaining_few: "Осталось {{count}} попытки",
    app_lock_attempts_remaining_many: "Осталось {{count}} попыток",
    app_lock_attempts_remaining_other: "Осталось {{count}} попытки",
    vacation_reply_count_few: "Отправлено {{count}} ответа",
    vacation_reply_count_many: "Отправлено {{count}} ответов",
    vacation_reply_count: "Отправлено {{count}} ответа",
    vacation_n_replies_sent_one: "Отправлен {{count}} ответ",
    vacation_n_replies_sent_few: "Отправлено {{count}} ответа",
    vacation_n_replies_sent_many: "Отправлено {{count}} ответов",
    vacation_n_replies_sent_other: "Отправлено {{count}} ответа",
    dev_databases_count_few: "{{count}} базы данных",
    dev_databases_count_many: "{{count}} баз данных",
    dev_databases_count: "{{count}} базы данных",
    fam_org_activity_events_one: "{{count}} событие",
    fam_org_activity_events_few: "{{count}} события",
    fam_org_activity_events_many: "{{count}} событий",
    fam_org_activity_events_other: "{{count}} события",
    family_activity_events_one: "{{count}} событие",
    family_activity_events_few: "{{count}} события",
    family_activity_events_many: "{{count}} событий",
    family_activity_events_other: "{{count}} события",
    fam_org_2fa_banner_one:
      "{{count}} участник не включил двухфакторную аутентификацию",
    fam_org_2fa_banner_few:
      "{{count}} участника не включили двухфакторную аутентификацию",
    fam_org_2fa_banner_many:
      "{{count}} участников не включили двухфакторную аутентификацию",
    fam_org_2fa_banner_other:
      "{{count}} участника не включили двухфакторную аутентификацию",
    family_security_warning_2fa_one:
      "{{count}} участник не включил двухфакторную аутентификацию",
    family_security_warning_2fa_few:
      "{{count}} участника не включили двухфакторную аутентификацию",
    family_security_warning_2fa_many:
      "{{count}} участников не включили двухфакторную аутентификацию",
    family_security_warning_2fa_other:
      "{{count}} участника не включили двухфакторную аутентификацию",
    fam_org_sec_session_count_one: "{{count}} активный сеанс",
    fam_org_sec_session_count_few: "{{count}} активных сеанса",
    fam_org_sec_session_count_many: "{{count}} активных сеансов",
    fam_org_sec_session_count_other: "{{count}} активных сеанса",
    fam_org_stat_seats_available_one: "Доступно {{count}} место",
    fam_org_stat_seats_available_few: "Доступно {{count}} места",
    fam_org_stat_seats_available_many: "Доступно {{count}} мест",
    fam_org_stat_seats_available_other: "Доступно {{count}} места",
    fam_org_members_count_one:
      "Занято {{used}} из {{max}} мест, доступно {{count}} место",
    fam_org_members_count_few:
      "Занято {{used}} из {{max}} мест, доступно {{count}} места",
    fam_org_members_count_many:
      "Занято {{used}} из {{max}} мест, доступно {{count}} мест",
    fam_org_members_count_other:
      "Занято {{used}} из {{max}} мест, доступно {{count}} места",
    category_info_newsletters:
      "Новости и списки рассылки, на которые вы подписаны.",
    category_info_transactions:
      "Заказы, платежи и чеки из магазинов и сервисов.",
    category_transactions: "Покупки",
    gmail_app_password_notice:
      "Этот провайдер требует пароль приложения. Обычный пароль аккаунта не подойдет.",
    gmail_sync_intro:
      "Aster импортирует всю вашу почту, включая архивные и отправленные письма и ярлыки. Чтобы подключиться, создайте пароль приложения и вставьте его в Aster.",
    gmail_sync_note_unavailable:
      "Если паролей приложений нет, включите двухэтапную аутентификацию и проверьте снова. Пароли приложений недоступны для аккаунтов, которые используют только электронные ключи, аккаунтов в программе расширенной защиты и некоторых рабочих или учебных аккаунтов.",
    gmail_sync_setup_button: "Показать шаги",
    gmail_sync_step_2: "Создайте пароль приложения и скопируйте его.",
    gmail_wizard_app_password_error_body:
      "Обычный пароль аккаунта здесь не подходит. Включите двухэтапную аутентификацию, создайте пароль приложения и вставьте его выше.",
    gmail_wizard_app_password_error_title: "Этот пароль не принят",
    gmail_wizard_connect: "Подключить почтовый ящик",
    gmail_wizard_step_1_body:
      "Чтобы создавать пароли приложений, в аккаунте должна быть включена двухэтапная аутентификация. Если она уже включена, перейдите к следующему шагу.",
    gmail_wizard_step_1_title: "Включите двухэтапную аутентификацию",
    gmail_wizard_step_2_body:
      "На странице «Пароли приложений» введите название, например Aster, и нажмите «Создать». Скопируйте появившийся пароль из 16 символов: он показывается только один раз.",
    gmail_wizard_step_3_body:
      "От настроек почты зависит, какие письма сможет импортировать Aster. На вкладке «Ярлыки» включите «Показывать в IMAP» для папок «Вся почта», «Отправленные» и всех ваших ярлыков. На вкладке «Пересылка и POP/IMAP» выберите «Не ограничивать» для размера папок и нажмите «Сохранить изменения».",
    gmail_wizard_step_4_body:
      "Укажите адрес аккаунта, для которого вы создали пароль приложения.",
    gmail_wizard_step_3_labels_action: "Открыть настройки ярлыков",
    gmail_wizard_step_3_imap_action: "Открыть настройки IMAP",
    gmail_wizard_step_5_title: "Вставьте пароль приложения",
    gmail_wizard_step_5_body:
      "Вставьте пароль приложения ниже, с пробелами или без. Aster хранит его в зашифрованном виде и использует только для синхронизации этого ящика.",
    gmail_wizard_import_note:
      "Aster импортирует всю вашу почту, включая архивные и отправленные письма и ярлыки. Импорт больших ящиков может занять несколько дней, и все это время вы можете пользоваться Aster.",
    gmail_wizard_title: "Подключите свой почтовый ящик",
    not_synced_tooltip: "Этот аккаунт еще не синхронизировался.",
    protocol_desc_imap:
      "Загружает новые письма и папки. Изменения не синхронизируются.",
    protocol_desc_pop3: "Загружает новые письма только из папки «Входящие».",
    protocol_tooltip_imap:
      "Aster загружает новые письма и папки из этого аккаунта. Изменения, например удаление, не синхронизируются ни в одну сторону.",
    protocol_tooltip_jmap:
      "JMAP: современный протокол синхронизации, который поддерживают немногие провайдеры.",
    protocol_tooltip_pop3:
      "Aster загружает новые письма только из папки «Входящие» этого аккаунта. Изменения, например удаление, не синхронизируются ни в одну сторону.",
    show_side_panel_description:
      "Держите контакты и другие инструменты на панели рядом с почтой.",
    sidebar_layout: "Макет боковой панели",
    other_mail_apps: "Aster Bridge",
    hint_invite_friends: "Поделитесь ссылкой и получайте награды",
    hint_other_mail_apps:
      "Используйте Aster Mail в приложениях, таких как Thunderbird и Apple Mail",
    sidebar_layout_description:
      "Перетаскивайте элементы в любом порядке. Отключите то, чем не пользуетесь.",
    sidebar_more_description:
      "Элементы в разделе «Ещё» скрыты, пока вы его не откроете.",
    sidebar_moved: "{{name}}: перемещено на позицию {{position}} из {{total}}",
    sidebar_drag_handle: "Перетащите, чтобы переместить: {{name}}",
    category_muted_toast:
      "{{name}}: уведомления отключены. Вы не будете их получать.",
    category_unmuted_toast:
      "{{name}}: уведомления включены. Вы снова будете их получать.",
    reset_sidebar_layout: "Сбросить макет",
    sidebar_mail_section_description:
      "Входящие всегда отображаются на боковой панели.",
    sidebar_show_all_folders: "Показывать все папки",
    sidebar_show_all_folders_description:
      "Показывает все папки на боковой панели, а не только первые пять.",
    sidebar_spam_unread_count: "Показывать число непрочитанных в «Спаме»",
    sidebar_spam_unread_count_description:
      "Показывает, сколько писем в «Спаме» не прочитано, чтобы не пропустить настоящие письма, попавшие туда.",
    sidebar_label_unread_count: "Показывать число непрочитанных у меток",
    sidebar_label_unread_count_description:
      "Показывает, сколько бесед с каждой меткой не прочитано.",
    sidebar_move_section_up: "Переместить {{name}} вверх",
    sidebar_move_section_down: "Переместить {{name}} вниз",
    screener_tab: "Фильтр отправителей",
    screener_title: "Фильтр отправителей",
    screener_description:
      "Задерживайте письма от тех, кто вам ещё не писал, пока вы не решите.",
    screener_hold: "Задерживать письма от новых отправителей",
    screener_hold_description:
      "Все, кто уже есть в вашем ящике, по-прежнему до вас доходят.",
    screener_scope: "Проверять письма, отправленные на",
    screener_scope_description:
      "Псевдонимы с закреплёнными отправителями пропускаются: закрепление уже решает, кто до них доходит.",
    screener_scope_all: "Все адреса",
    screener_scope_some: "Только некоторые адреса",
    screener_scope_pinned:
      "Закреплённые отправители уже решают, кто доходит до этого псевдонима",
    screener_scope_none: "Выберите хотя бы один адрес или проверяйте все.",
    screener_undecided: "Если вы не решите",
    screener_undecided_description:
      "Что происходит с письмами от отправителей, по которым вы так и не решили.",
    screener_undecided_keep: "Продолжать ждать",
    screener_undecided_30: "Удалять через 30 дней",
    screener_undecided_90: "Удалять через 90 дней",
    screener_notify: "Сообщать о новых отправителях",
    screener_notify_description:
      "Получайте уведомление, когда ждёт кто-то новый.",
    screener_bypass_title: "Пропускать без вопросов",
    screener_bypass_description: "Письма от этих людей минуют фильтр.",
    screener_bypass_contacts: "Люди из ваших контактов",
    screener_bypass_contacts_description:
      "Проверяется на вашем устройстве. Контакты никогда его не покидают.",
    screener_bypass_sent_to: "Люди, которым вы писали",
    screener_bypass_replies: "Ответы на ваши письма",
    screener_bypass_allowlist: "Отправители из списка разрешённых",
    screener_decisions_title: "Ваши решения",
    screener_decisions_description:
      "Измените решение по любому, кого вы впустили или заблокировали.",
    screener_decisions_search: "Поиск отправителей...",
    screener_decisions_empty: "Вы ещё ни о ком не решили.",
    screener_decisions_no_match: "Нет отправителей, подходящих под поиск.",
    screener_decision_let_in: "Впущен",
    screener_decision_block: "Заблокирован полностью",
    screener_decision_spam: "В спам",
    screener_decision_label: "Решение для {{email}}",
    screener_decisions_more: "Показать ещё",
    screener_decisions_failed: "Не удалось загрузить ваши решения.",
    screener_decision_changed: "Решение обновлено",
    screener_footer:
      "Впущенные отправители всё равно проходят через спам-фильтр. Заблокированные также появляются в разделе «Заблокированные».",
    screener_settings_failed: "Не удалось загрузить настройки фильтра.",
  },
  mail: {
    move_to_to_field: "Переместить в «Кому»",
    move_to_cc_field: "Переместить в «Копия»",
    move_to_bcc_field: "Переместить в «Скрытая копия»",
    recipient_options: "Параметры для {email}",
    edit_recipient_address: "Изменить адрес получателя",
    remove_recipient: "Удалить {email}",
    resize_reading_pane: "Изменить размер области чтения",
    image_size_prompt_title: "Уменьшить размер изображений в этом письме?",
    image_size_prompt_description:
      "Изображения меньшего размера отправляются быстрее и укладываются в ограничения других почтовых сервисов. Исходный размер сохраняет все детали.",
    image_size_reduce: "Уменьшить размер",
    image_size_original: "Сохранить исходный размер",
    link_menu_open: "Открыть ссылку",
    link_menu_copy: "Копировать ссылку",
    image_viewer_title: "Изображение",
    image_menu_view: "Открыть изображение",
    image_menu_copy_link: "Копировать адрес ссылки",
    image_menu_copy: "Копировать изображение",
    image_menu_save: "Сохранить изображение",
    image_copied: "Изображение скопировано в буфер обмена",
    image_copy_failed: "Не удалось скопировать изображение. Повторите попытку.",
    image_save_failed: "Не удалось сохранить изображение. Повторите попытку.",
    alias_view_sent: "Показать отправленные",
    alias_direction_label: "Направление почты",
    alias_direction_all: "Все",
    alias_direction_received: "Полученные",
    alias_direction_sent: "Отправленные",
    alias_sent_indexing: "Ранее отправленные письма ещё индексируются.",
    bulk_archive_title_one: "Архивировать {{count}} письмо?",
    bulk_delete_title_one: "Удалить {{count}} письмо безвозвратно?",
    bulk_trash_title_one: "Переместить {{count}} письмо в корзину?",
    sender_rule_confirm: "Создать правило",
    sender_rule_name: "{{sender}} в {{category}}",
    sender_identity_rotated:
      "Идентификатор шифрования этого отправителя изменился с момента вашей последней переписки. Если вы этого не ожидали, подтвердите это с ним другим способом.",
    sender_identity_downgraded:
      "Сообщения этого отправителя больше не защищены постквантовым шифрованием. Если вы этого не ожидали, подтвердите это с ним другим способом.",
    accept_handshake_change: "Принять изменение",
    accept_handshake_change_failed:
      "Не удалось сохранить изменение. Чтобы повторить попытку, выберите «Принять изменение».",
    recipient_handshake_lowered:
      "{{email}} теперь использует более раннюю версию шифрования. Так бывает, когда человек добавляет приложение, например Aster Bridge. Ваши сообщения по-прежнему защищены сквозным шифрованием и постквантовой защитой. Если вы этого не ожидали, уточните у этого человека другим способом.",
    recipient_handshake_unsigned:
      "Aster не удалось проверить подпись аккаунта на ключах {{email}}. Прежде чем отправлять что-то конфиденциальное, подтвердите личность этого человека другим способом.",
    recipient_handshake_older_opening:
      "Сообщение от {{email}} использовало более раннюю версию шифрования. Так бывает, когда человек отправляет письмо из приложения, например Aster Bridge. Ваша переписка по-прежнему защищена сквозным шифрованием и постквантовой защитой. Если вы этого не ожидали, уточните у этого человека другим способом.",
    recipient_lane_key_missing:
      "Aster не может найти текущий ключ восстановления для {{email}}, поэтому ваши сообщения этому человеку отправляются без копии для восстановления. Они остаются защищены сквозным шифрованием. Если вы этого не ожидали, уточните это у него другим способом.",
    recipient_identity_downgraded:
      "Сообщения для {{email}} больше не защищены постквантовым шифрованием. Если вы этого не ожидали, подтвердите это с ним другим способом.",
    sender_identity_unreadable:
      "Сохранённый ключ шифрования этого отправителя не удаётся прочитать на этом устройстве, поэтому это сообщение нельзя проверить. Чтобы снова проверять его сообщения, подтвердите ключ с этим человеком другим способом, затем выберите «Доверять новому ключу».",
    repeated_delivery:
      "Это сообщение пришло более одного раза. Если вы не ожидали второй копии, уточните у отправителя другим способом.",
    sender_identity_unverified:
      "Не удаётся подтвердить, что это сообщение отправлено этим отправителем. Если вы его не ждали, уточните у этого человека другим способом.",
    sender_identity_mismatch:
      "Это сообщение зашифровано ключом, который не совпадает с ключом, опубликованным этим отправителем. Не доверяйте ему, пока не подтвердите ключ с этим человеком другим способом.",
    recipient_identity_changed:
      "Ключ шифрования {{email}} изменился. Если вы этого не ожидали, подтвердите изменение с этим человеком другим способом, прежде чем отправлять конфиденциальные сведения.",
    message_password_requirements:
      "Используйте не менее 12 символов, включая цифру, специальный символ или заглавные и строчные буквы.",
    recipient_identity_unconfirmed:
      "На этом устройстве ещё не подтвержден ключ шифрования для {{email}}. Вы можете подтвердить его в любое время.",
    recipient_identity_untrusted:
      "Ключ шифрования для {{email}} изменился, и новый ключ невозможно подтвердить. Чтобы писать на этот адрес, подтвердите изменение с этим человеком другим способом, затем выберите «Доверять новому ключу».",
    recipient_identity_retired:
      "Ключ шифрования, предложенный для {{email}}, является старым ключом, который был заменён, поэтому ему нельзя доверять. Чтобы отправить письмо на этот адрес, подтвердите текущий ключ другим способом.",
    sender_identity_retired:
      "Ключ шифрования этого отправителя является старым ключом, который был заменён, поэтому ему нельзя доверять. Подтвердите текущий ключ другим способом.",
    trust_new_key: "Доверять новому ключу",
    trust_new_key_failed:
      "Ключ шифрования изменился или его не удалось проверить, поэтому он не помечен как доверенный. Чтобы просмотреть текущий ключ, повторите попытку.",
    load_all_thread_messages: "Загрузить все сообщения",
    move_to_category: "Переместить в категорию",
    menu_applies_to_selection: "Применяется к {count} выбранным",
    menu_applies_to_all: "Применяется ко всем {count} сообщениям",
    menu_applies_to_all_one: "Применяется к {count} сообщению",
    moved_to_category: "Перемещено в категорию",
    drop_to_move_here: "Перетащите сюда, чтобы переместить",
    tab_new_count: "новых",
    tab_unread_count: "{{count}} непрочитанных",
    category_empty_primary_title: "Во «Входящих» пусто",
    category_empty_primary_desc:
      "Здесь будут отображаться ваши личные сообщения и переписки.",
    category_empty_promotions_title: "Нет скидок",
    category_empty_promotions_desc:
      "Скидки, распродажи и рекламные письма появятся здесь, отдельно от остальной почты.",
    category_empty_social_title: "Нет обновлений из соцсетей",
    category_empty_social_desc:
      "Здесь будут появляться сообщения из социальных сетей и сообществ.",
    category_empty_updates_title: "Нет уведомлений",
    category_empty_updates_desc: "Чеки, подтверждения и счета появятся здесь.",
    category_empty_forums_title: "Нет обсуждений",
    category_empty_forums_desc:
      "Здесь будут появляться сообщения из рассылок и групп обсуждений.",
    category_empty_finance_title: "Нет финансовых писем",
    category_empty_finance_desc:
      "Здесь будут появляться выписки, счета и уведомления от банков и финансовых сервисов.",
    category_empty_travel_title: "Нет писем о путешествиях",
    category_empty_travel_desc:
      "Здесь будут появляться бронирования, маршруты и подтверждения.",
    category_empty_shopping_title: "Нет писем о покупках",
    category_empty_shopping_desc:
      "Здесь будут появляться подтверждения заказов и обновления доставки.",
    category_empty_newsletters_title: "Нет рассылок",
    category_empty_newsletters_desc:
      "Здесь появляются рассылки и списки рассылки, на которые вы подписаны.",
    category_empty_transactions_title: "Нет чеков",
    category_empty_transactions_desc:
      "Здесь появляются заказы, платежи и чеки от магазинов и сервисов.",
    filter_empty_title: "Нет сообщений, соответствующих этому фильтру",
    filter_empty_clear: "Сбросить фильтр",
    category_empty_custom_desc:
      "Здесь будут появляться письма, соответствующие правилам этой категории.",
    block_sender_on_alias: "Заблокировать отправителя на псевдониме",
    block_sender_on_alias_success: "{{sender}} заблокирован на {{alias}}",
    block_sender_on_alias_failed:
      "Не удалось заблокировать отправителя. Попробуйте снова.",
    block_sender_on_alias_tooltip:
      "Запретить этому отправителю достигать {{alias}}",
    encrypted_message_unavailable:
      "Не удалось расшифровать это письмо. Возможно, отправитель использовал устаревший ключ.",
    pgp_password_protected_title: "Сообщение защищено паролем",
    pgp_password_protected_description:
      "Отправитель зашифровал это сообщение паролем. Введите пароль, который он вам сообщил, чтобы прочитать письмо.",
    pgp_password_placeholder: "Пароль",
    pgp_password_decrypt: "Расшифровать",
    pgp_password_decrypting: "Расшифровка...",
    pgp_password_incorrect:
      "Этот пароль не подошёл. Уточните его у отправителя и попробуйте снова.",
    inbox: "Входящие",
    sent: "Отправленные",
    drafts: "Черновики",
    starred: "Избранные",
    archive: "Архив",
    archive_action: "Архивировать",
    spam: "Спам",
    trash: "Корзина",
    scheduled: "Запланированные",
    snoozed: "Отложенные",
    all_mail: "Вся почта",
    compose: "Написать",
    primary: "Основные",
    social: "Социальные сети",
    promotions: "Промоакции",
    updates: "Обновления",
    forums: "Форумы",
    purchases: "Покупки",
    all: "Все",
    reply: "Ответить",
    reply_all: "Ответить всем",
    react: "Отреагировать",
    you_reacted_with: "Вы отреагировали {{emoji}}",
    reaction_sent: "Реакция отправлена",
    reacted_with: "{{name}} отреагировал(а) {{emoji}}",
    forward: "Переслать",
    to: "Кому",
    cc: "Копия",
    bcc: "Скрытая копия",
    subject: "Тема",
    from: "От",
    date: "Дата",
    attachments: "Вложения",
    translation_offer: "Это сообщение на {{language}}.",
    translation_translate: "Перевести",
    translation_translate_to: "Перевести: {{language}}",
    translation_message_language: "Язык сообщения",
    translation_offer_download:
      "Это сообщение на языке {{language}}. При переводе будет загружен языковой пакет.",
    translation_translate_download: "Перевести (загрузка {{size}})",
    translation_in_progress: "Перевод на вашем устройстве…",
    translation_translated_from:
      "Переведено с языка {{language}} на вашем устройстве.",
    translation_limited_quality:
      "Качество перевода для этого языка может быть ниже.",
    translation_show_original: "Показать оригинал",
    translation_show_translation: "Показать перевод",
    translation_showing_original: "Показано исходное сообщение.",
    translation_unavailable: "Не удалось перевести это сообщение.",

    no_subject: "(Без темы)",
    no_messages: "Нет сообщений",
    select_message_to_read: "Выберите сообщение для чтения",
    unread: "Непрочитанные",
    mark_as_read: "Отметить как прочитанное",
    mark_as_unread: "Отметить как непрочитанное",
    find_emails_from: "Найти письма от {{sender}}",
    move_to: "Переместить в",
    label: "Метка",
    send: "Отправить",
    discard: "Отклонить",
    save_draft: "Сохранить черновик",
    back: "Назад",
    archiving: "Архивирование...",
    mark_as_spam: "Отметить как спам",
    marking_as_spam: "Отметка как спам...",
    move_to_trash: "Переместить в корзину",
    moving_to_trash: "Перемещение в корзину...",
    delete_permanently: "Удалить навсегда",
    deleting_permanently: "Удаление навсегда...",
    sending_in: "Отправка через",
    press_to_undo: "для отмены",
    tap_undo_to_cancel: "Нажмите отменить для отмены",
    cancel_sending: "Отменить отправку письма",
    send_immediately: "Отправить письмо немедленно",
    new_message: "Новое сообщение",
    expand_compose: "Развернуть окно написания",
    minimize_compose: "Свернуть окно написания",
    resize_compose: "Изменить размер окна написания",
    resize_image: "Изменить размер изображения",
    image_options: "Параметры изображения",
    image_size_small: "Маленький",
    image_size_best_fit: "По размеру окна",
    image_size_actual: "Исходный размер",
    image_edit_alt_text: "Изменить альтернативный текст",
    image_alt_text_label: "Альтернативный текст",
    close_compose: "Закрыть окно написания",
    enter_fullscreen: "Перейти в полный экран",
    exit_fullscreen: "Выйти из полного экрана",
    draft: "Черновик",
    to_label: "Кому",
    cc_label: "Cc",
    bcc_label: "Bcc",
    encrypted: "Зашифровано",
    snooze: "Отложить",
    unsnooze: "Отменить откладывание",
    pin: "Закрепить",
    pin_to_top: "Закрепить вверху",
    unpin: "Открепить",
    mute: "Отключить звук",
    print: "Печать",
    view_source: "Показать исходный код",
    show_plain_text: "Показать как обычный текст",
    show_original: "Показать оригинал",
    share: "Поделиться",
    removing_returns_to_sent:
      "Если убрать письмо из папки, оно вернется в «Отправленные».",
    move_to_folder: "Переместить в папку",
    apply_label: "Применить метку",
    select: "Выбрать",
    selected: "выбрано",
    mark_all_read: "Отметить все как прочитанные",
    empty_trash: "Очистить корзину",
    empty_spam: "Очистить спам",
    report_phishing: "Сообщить о фишинге",
    not_spam: "Не спам",
    not_spam_reports_domains:
      "При этом домен отправителя, домены ссылок из сообщения и хеш адреса отправителя передаются в Aster.",
    pending_send_failed: "Не удалось отправить это сообщение.",
    pending_send_offline:
      "Ожидание подключения. Сообщение будет отправлено, когда вы снова будете в сети.",
    offline_saved_copy:
      "Вы не в сети. Это копия, сохранённая на этом устройстве.",
    send_failed_title: "Это сообщение не доставлено.",
    send_failed_help: "Проверьте адрес и отправьте сообщение снова.",
    spam_reasons_title: "Это сообщение перемещено в спам",
    spam_reason_content_analysis: "Содержимое этого сообщения похоже на спам",
    spam_reason_spf_fail: "Отправитель не прошёл проверку SPF",
    spam_reason_dkim_fail: "Сообщение не прошло проверку подписи DKIM",
    spam_reason_dmarc_fail: "Домен отправителя не прошёл аутентификацию DMARC",
    spam_reason_missing_headers:
      "В сообщении отсутствуют стандартные заголовки письма",
    spam_reason_reply_to_mismatch:
      "Адрес для ответа не совпадает с отправителем",
    spam_reason_future_dated: "Сообщение датировано будущим числом",
    spam_reason_phishing_url: "Оно содержит ссылку из чёрного списка фишинга",
    spam_reason_phishing_domain: "Оно ссылается на домен, связанный с фишингом",
    spam_reason_user_spam_learning:
      "Вы ранее сообщали о спаме с домена этого отправителя",
    spam_reason_global_domain_reputation:
      "У домена отправителя плохая репутация",
    spam_reason_auth_hard_fail: "Не удалось аутентифицировать отправителя",
    spam_reason_sender_marked_spam: "Вы отметили этого отправителя как спам",
    block_sender: "Заблокировать отправителя",
    unblock_sender: "Разблокировать отправителя",
    unsubscribe: "Отписаться",
    copy_code: "Копировать код",
    copy_code_value: "Копировать код {{code}}",
    code_card_title: "Ваш код",
    code_card_caption: "Aster нашел этот код на вашем устройстве.",
    copy_subject: "Копировать тему",
    code_copied: "Код скопирован",
    subject_copied: "Тема скопирована",
    edit_draft: "Редактировать черновик",
    schedule: "Запланировать",
    scheduling: "Планирование",
    saved: "Сохранено",
    write_message: "Напишите ваше сообщение...",
    show_quoted_text: "Показать цитируемый текст",
    hide_quoted_text: "Скрыть цитируемый текст",
    remove_quoted_text: "Удалить цитируемый текст",
    edit_quoted_text: "Изменить цитируемый текст",
    quoted_text_removed: "Цитируемый текст удалён",
    restore_quoted_text: "Восстановить",
    quote_withheld:
      "Исходный текст не добавлен, потому что он взят из зашифрованного сообщения.",
    reply_without_quote: "Исходный текст не добавлен в этот ответ.",
    include_quoted_text: "Добавить текст",
    quote_withheld_with_attachments:
      "Исходный текст и вложения не добавлены, потому что они взяты из зашифрованного сообщения. Вложения: {{names}}",
    include_text_and_attachments: "Добавить текст и вложения",
    quote_check_recipients:
      "Исходный текст взят из зашифрованного сообщения. Проверьте получателей перед отправкой.",
    confirm_quote_recipients: "Подтвердить получателей",
    quote_choice_title: "Добавить исходный текст?",
    quote_choice_body:
      "Этот текст взят из зашифрованного сообщения. Если вы его добавите, его смогут прочитать все, кому вы его отправите.",
    quote_choice_body_with_attachments:
      "Этот текст и эти вложения взяты из зашифрованного сообщения. Если вы их добавите, их смогут прочитать все, кому вы их отправите. Вложения: {{names}}",
    leave_out_quoted_text: "Не добавлять",
    attach_encrypted_title: "Прикрепить это сообщение?",
    attach_encrypted_body:
      "Это сообщение пришло к вам зашифрованным. Прикреплённая копия расшифрована, поэтому её смогут прочитать все, кому вы её отправите.",
    attach_message_action: "Прикрепить",
    show_forwarded: "Показать пересланное",
    hide_forwarded: "Скрыть пересланное",
    delete_this_draft: "Удалить этот черновик?",
    all_emails: "Все письма",
    unread_only: "Только непрочитанные",
    read_only: "Только прочитанные",
    with_attachments: "С вложениями",
    filter: "Фильтр",
    views: "Виды",
    quick_actions: "Быстрые действия",
    archive_all_read_emails: "Архивировать все прочитанные письма",
    delete_emails_older_than_30_days: "Удалить письма старше 30 дней",
    sender_actions: "Действия с отправителем",
    archive_all_from_sender: "Архивировать все от отправителя...",
    delete_all_from_sender: "Удалить все от отправителя...",
    move_all_from_sender: "Переместить все от отправителя в...",
    smart_actions: "Умные действия",
    snooze_similar_emails: "Отложить похожие письма",
    bulk_unsubscribe: "Массовая отписка",
    archive_all_newsletters: "Архивировать все рассылки",
    scanning_for_newsletters: "Поиск рассылок...",
    archiving_newsletters: "Архивирование рассылок...",
    mark_all_read_confirm_title: "Отметить все как прочитанные?",
    mark_all_read_confirm_message:
      "Все непрочитанные письма во входящих будут отмечены как прочитанные.",
    archive_all_read_confirm_title: "Архивировать все прочитанные письма?",
    archive_all_read_confirm_message:
      "Все прочитанные письма во входящих будут отправлены в архив. Это можно отменить сразу после.",
    delete_old_confirm_title: "Удалить письма старше 30 дней?",
    delete_old_confirm_message:
      "Все письма старше 30 дней будут перемещены в корзину. Это можно отменить сразу после.",
    delete_all: "Удалить все",
    archive_subtitle:
      "Архивируйте письма, чтобы поддерживать порядок во входящих",
    trash_subtitle: "Удалённые письма будут отображаться здесь",
    compose_email: "Написать письмо",
    one_hour_option: "1 час",
    twenty_four_hours_option: "24 часа",
    seven_days_option: "7 дней",
    thirty_days_option: "30 дней",
    search_messages: "Поиск по сообщениям...",
    search_by_sender: "Поиск по отправителю",
    filter_by_attachments: "Фильтр по вложениям",
    filter_by_status: "Фильтр по статусу",
    search_by_recipient: "Поиск по получателю",
    search_in_subject: "Поиск по теме",
    searching: "Поиск...",
    empty_trash_button: "Очистить корзину",
    empty_spam_button: "Очистить спам",
    archived_label: "Архивировано",
    write_reply: "Напишите ваш ответ...",
    trash_messages_confirmation:
      "Выбранные письма перемещаются в папку «Корзина», и вы можете восстановить их оттуда.",
    delete_messages_title: "Удалить сообщения",
    delete_messages_confirmation:
      "Выбранные сообщения будут удалены навсегда. Это действие нельзя отменить.",
    confirm_bulk_action_scope_description_one:
      "Это затронет {{count}} письмо в {{scope}}.",
    confirm_bulk_action_count_description_one: "Это затронет {{count}} письмо.",
    remove_from_folder: "Убрать из папки",
    confirm_bulk_action_title: "Подтвердите массовое действие",
    bulk_action_index_not_ready:
      "Эта вкладка ещё индексируется. Повторите попытку через мгновение.",
    bulk_action_index_building:
      "Эта вкладка ещё индексируется. Действие начнётся, как только индекс будет готов.",
    bulk_action_index_capped:
      "В этой вкладке слишком много переписок, чтобы обновить их сразу. Выберите переписки и попробуйте снова.",
    archive_messages_confirmation: "Архивировать выбранные сообщения?",
    spam_email_sender_message:
      "Это письмо перемещается в папку «Спам» вместе с другими письмами этого отправителя в текущем представлении. Новые письма от этого отправителя тоже будут попадать в «Спам».",
    mark_spam_title: "Отметить как спам?",
    mark_spam_confirmation: "Отметить выбранные сообщения как спам?",
    archive_email_title: "Архивировать письмо?",
    delete_email_confirmation:
      "Письмо будет удалено навсегда. Это действие нельзя отменить.",
    empty_trash_confirmation:
      "Всё содержимое корзины будет удалено навсегда. Это действие нельзя отменить.",
    empty_tag_subtitle: "Письма с этой меткой будут отображаться здесь",
    self_destructs_in: "Самоуничтожение через {{time}}",
    expires_in_time: "Истекает через {{time}}",
    cancel_scheduled_confirmation:
      "Запланированное письмо будет отменено, а его текст удалён. Чтобы сохранить его как черновик, откройте письмо и выберите «Редактировать».",
    shipping_label_created: "Этикетка создана",
    shipping_shipped: "Отправлено",
    shipping_in_transit: "В пути",
    shipping_out_for_delivery: "Выехал для доставки",
    shipping_delivered: "Доставлено",
    shipping_delivery_exception: "Исключение при доставке",
    shipping_status_unknown: "Статус неизвестен",
    bold: "Полужирный",
    italic: "Курсив",
    underline: "Подчёркнутый",
    strikethrough: "Зачёркнутый",
    blockquote: "Цитата",
    horizontal_rule: "Горизонтальная линия",
    bullet_list: "Маркированный список",
    numbered_list: "Нумерованный список",
    insert_link: "Вставить ссылку",
    insert_image: "Вставить изображение",
    attach_file: "Прикрепить файл",
    text_alignment: "Выравнивание текста",
    text_formatting: "Форматирование текста",
    align_left: "По левому краю",
    align_center: "По центру",
    align_right: "По правому краю",
    add_file: "Добавить файл",
    drop_to_attach: "Перетащите сюда, чтобы прикрепить",
    attaching_original_files: "Прикрепление исходных файлов",
    compose_total_size: "Общий размер",
    display_text_placeholder: "Отображаемый текст",
    url_placeholder: "https://example.com",
    schedule_send: "Запланировать отправку",
    insert_template: "Вставить шаблон",
    insert_signature: "Вставить подпись",
    no_signature: "Без подписи",
    self_destruct: "Самоуничтожение",
    self_destruct_after: "Самоуничтожение через",
    search_history: "История поиска",
    search_error: "Не удалось завершить поиск. Попробуйте снова.",
    delete_draft_confirmation:
      "Черновик и несохранённые изменения будут удалены навсегда.",
    plain_text_warning:
      "При переходе в обычный текст из этого черновика удаляется всё форматирование, и восстановить его нельзя. Другие черновики не затрагиваются.",
    remove_formatting: "Убрать форматирование",
    font_color: "Цвет шрифта",
    highlight_color: "Цвет выделения",
    remove_highlight: "Убрать выделение",
    write_message_placeholder: "Написать сообщение",
    enter_password_placeholder: "Введите пароль...",
    folder: "Папка",
    empty_inbox_title: "Ваши входящие пусты",
    empty_inbox_subtitle: "Новые сообщения появятся здесь",
    empty_all_title: "Здесь пока нет писем",
    empty_all_subtitle:
      "Здесь отображается всё из вашего аккаунта, кроме спама и корзины",
    empty_sent_title: "Нет отправленных сообщений",
    empty_sent_subtitle: "Отправленные вами сообщения появятся здесь",
    empty_drafts_title: "Нет черновиков",
    empty_drafts_subtitle:
      "Черновики, над которыми вы работаете, появятся здесь",
    empty_starred_title: "Нет избранных сообщений",
    empty_starred_subtitle:
      "Отмечайте важные письма звёздочкой, чтобы быстро их находить",
    empty_archive_title: "Ничего не архивировано",
    empty_spam_title: "Нет спама",
    empty_spam_subtitle: "Здесь появляются письма, помеченные как спам",
    empty_trash_title: "Корзина пуста",
    empty_folder_title: "Эта папка пуста",
    empty_folder_subtitle: "Перемещайте сюда письма для их организации",
    empty_tag_title: "Нет писем с этой меткой",
    empty_folder_named_title: "Папка «{{name}}» пуста",
    empty_tag_named_title: "Нет писем с меткой «{{name}}»",
    empty_alias_named_title: "Нет писем для {{name}}",
    empty_default_subtitle: "Здесь пока ничего нет",
    add_label: "Добавить метку",
    later_today_snooze: "Позже сегодня (4 часа)",
    tomorrow_snooze: "Завтра (9:00)",
    this_weekend_snooze: "В эти выходные",
    next_week_snooze: "На следующей неделе",
    next_month_snooze: "В следующем месяце",
    pick_date_time: "Выбрать дату и время",
    restore: "Восстановить",
    move_to_inbox: "Переместить во входящие",
    report_spam: "Пожаловаться на спам",
    clear_selection: "Снять выделение",
    archive_email_question: "Архивировать письмо?",
    move_to_trash_question: "Переместить в корзину?",
    archive_email_message: "Это письмо будет перемещено в папку «Архив».",
    trash_email_message: "Это письмо будет перемещено в папку «Корзина».",
    toggle_filters: "Переключить фильтры",
    save_search: "Сохранить этот поиск",
    clear_search_data: "Очистить данные поиска",
    cancel_scheduled_email: "Отменить запланированное письмо",
    cancel_scheduled_emails: "Отменить запланированные письма",
    cancel_scheduled_emails_body:
      "Запланированные письма будут отменены, а их текст удалён.",
    older_emails: "Более ранние письма",
    email_content: "Содержимое письма",
    remove_attachment: "Удалить вложение",
    keep_scheduled: "Оставить запланированным",
    cancelling: "Отмена...",
    cancel_email: "Отменить письмо",
    go_to_inbox: "Перейти во входящие",
    go_to_sent: "Перейти в отправленные",
    go_to_drafts: "Перейти в черновики",
    go_to_starred: "Перейти в избранные",
    go_to_archive: "Перейти в архив",
    go_to_trash: "Перейти в корзину",
    go_to_spam: "Перейти в спам",
    go_to_scheduled: "Перейти в запланированные",
    go_to_all_mail: "Перейти во все письма",
    view_inbox: "Просмотреть входящие",
    view_sent: "Просмотреть отправленные письма",
    view_drafts: "Просмотреть черновики",
    view_starred: "Просмотреть избранные письма",
    view_archived: "Просмотреть архивированные письма",
    view_deleted: "Просмотреть удалённые письма",
    view_spam: "Просмотреть спам-письма",
    view_scheduled: "Просмотреть запланированные письма",
    view_all_mail: "Просмотреть все письма",
    start_new_message: "Начать написание нового сообщения",
    mark_all_unread_as_read:
      "Отметить все непрочитанные письма как прочитанные",
    move_read_to_archive: "Переместить все прочитанные письма в архив",
    move_old_to_trash: "Переместить старые письма в корзину",
    star_all_unread: "Отметить звёздочкой все непрочитанные письма",
    add_star_unread: "Добавить звёздочку ко всем непрочитанным сообщениям",
    remove_all_stars: "Удалить все звёздочки",
    unstar_all: "Снять звёздочку со всех избранных писем",
    permanently_delete_trash: "Навсегда удалить все элементы из корзины",
    move_spam_to_trash: "Переместить все спам-письма в корзину",
    check_new_emails: "Проверить новые письма",
    switch_to_light: "Переключить на светлую тему",
    switch_to_dark: "Переключить на тёмную тему",
    toggle_theme: "Переключить между светлой и тёмной темой",
    open_settings: "Открыть настройки",
    configure_preferences: "Настроить предпочтения",
    view_keyboard_shortcuts: "Просмотреть все сочетания клавиш",
    log_out_label: "Выйти",
    log_out_account: "Выйти из аккаунта",
    category_navigation: "Навигация",
    category_mail: "Почта",
    category_view: "Вид",
    sort_relevance: "По релевантности",
    sort_newest: "Сначала новые",
    sort_oldest: "Сначала старые",
    sort_sender: "По имени отправителя",
    filter_today: "Сегодня",
    filter_yesterday: "Вчера",
    filter_this_week: "На этой неделе",
    filter_last_week: "Прошлая неделя",
    filter_this_month: "В этом месяце",
    filter_last_month: "Прошлый месяц",
    date_group_today: "Сегодня",
    date_group_yesterday: "Вчера",
    date_group_this_week: "Эта неделя",
    date_group_last_week: "Прошлая неделя",
    date_group_this_month: "Этот месяц",
    date_group_last_month: "Прошлый месяц",
    date_group_older: "Ранее",
    sender_group_unknown: "Неизвестный отправитель",
    filter_has_attachment: "С вложением",
    filter_unread: "Непрочитанные",
    filter_starred: "Избранные",
    filter_attachments: "Вложения",
    mark_read_title: "Прочитано",
    mark_unread_title: "Непрочитано",
    star_title: "Звёздочка",
    unstar_title: "Снять звёздочку",
    has_attachments_search: "С вложениями",
    has_pdf_search: "С PDF-файлами",
    unread_emails_search: "Непрочитанные письма",
    starred_emails_search: "Избранные письма",
    in_sent_folder: "В папке «Отправленные»",
    after_date_search: "После даты",
    search_exact_match: "Точное совпадение",
    from_today_search: "За сегодня",
    exclude_sender: "Исключить отправителя",
    please_enter_name: "Введите имя",
    contact: "Контакт",
    emails: "Письма",
    recent_searches: "Недавние поиски",
    saved_searches: "Сохранённые поиски",
    result_cache: "Кэш результатов",
    query: "Запрос",
    enter_search_name: "Введите название для этого поиска...",
    no_results_for: "Нет результатов для “{{query}}”",
    try_search_operators: "Попробуйте уточнить поиск с помощью операторов",
    search_operators: "Операторы поиска",
    search_by_sender_subject_content:
      "Поиск по отправителю, теме или содержимому",
    has_attachments: "С вложениями",
    search_in: "Искать в",
    from_date: "С даты",
    to_date: "По дату",
    no_results_found: "Результаты не найдены",
    search_filters_active:
      "Фильтры активны. Сбросьте их, чтобы увидеть больше результатов.",
    clear_filters: "Сбросить фильтры",
    chip_date_range: "С {{ from }} по {{ to }}",
    view_all_results: "Просмотреть все результаты для “{{query}}”",
    folders: "Папки",
    showing_results: "Показано {{shown}} из {{total}} результатов",
    indexing: "Индексирование",
    active_filters: "Активные фильтры:",
    quick_filters: "Быстрые фильтры:",
    larger_than_search: "Больше 5 МБ",
    navigate: "Навигация",
    load_more_results: "Загрузить больше результатов (осталось {{remaining}})",
    contacts: "Контакты",
    scheduled_for: "Запланировано на",
    scheduled_send_failed_sending_disabled:
      "Это запланированное письмо не отправлено, потому что для адреса отправителя отключена отправка. Чтобы отправить его, включите отправку для этого адреса в настройках и запланируйте письмо снова.",
    scheduled_send_failed:
      "Не удалось отправить это сообщение. Выберите новое время отправки, чтобы повторить попытку.",
    spam_email_message: "Это письмо будет перемещено в папку «Спам».",
    delete_permanently_question: "Удалить навсегда?",
    empty_spam_folder_question: "Очистить папку «Спам»?",
    empty_spam_description:
      "Все {{count}} сообщений в спаме будут удалены окончательно, и отменить это нельзя.",
    empty_spam_description_one:
      "{{count}} сообщение в спаме будет удалено окончательно, и отменить это нельзя.",
    empty_trash_question: "Очистить корзину?",
    empty_trash_description:
      "Все {{count}} сообщений в корзине будут удалены окончательно, и отменить это нельзя.",
    empty_trash_description_one:
      "{{count}} сообщение в корзине будет удалено окончательно, и отменить это нельзя.",
    folder_not_found_title: "Эту папку найти не удалось.",
    folder_not_found_subtitle:
      "Эта папка могла быть удалена или никогда не существовала. Выберите другую папку на боковой панели.",
    tag_not_found_title: "Эту метку найти не удалось.",
    tag_not_found_subtitle:
      "Эта метка могла быть удалена или никогда не существовала. Выберите другую метку на боковой панели.",
    folder_locked_title: "Эта папка заблокирована.",
    enter_password_to_access: 'Чтобы открыть "{{folder}}", введите пароль.',
    shortcut_next_email: "Следующее письмо",
    shortcut_previous_email: "Предыдущее письмо",
    shortcut_open_email: "Открыть письмо",
    shortcut_close_back: "Закрыть / вернуться к списку",
    shortcut_delete_trash: "Удалить / в корзину",
    shortcut_star_unstar: "Звёздочка / снять звёздочку",
    shortcut_compose_new: "Написать новое письмо",
    shortcut_search: "Поиск",
    shortcut_command_palette: "Палитра команд",
    shortcut_show_shortcuts: "Показать сочетания клавиш",
    shortcut_section_writing: "При написании",
    shortcut_focus_to: "Перейти к полю «Кому»",
    shortcut_focus_from: "Перейти к полю «От»",
    shortcut_focus_subject: "Перейти к теме",
    shortcut_add_cc: "Добавить получателей копии",
    shortcut_add_bcc: "Добавить получателей скрытой копии",
    shortcut_next_field: "Следующее поле",
    shortcut_previous_field: "Предыдущее поле",
    shortcut_indent: "Увеличить отступ",
    shortcut_outdent: "Уменьшить отступ",
    shortcut_paste_plain: "Вставить как обычный текст",
    shortcut_redo: "Повторить",
    important: "Важное",
    sent_by_me: "Отправлено мной",
    most_recent: "Самые последние",
    use_arrows_to_navigate:
      "Используйте стрелки выше для навигации между страницами",
    end_of_results: "Конец результатов",
    open_in_new_window: "Открыть в новом окне",
    add_password: "Добавить пароль",
    require_password_to_view: "Требовать пароль для просмотра",
    pick_expiration: "Выбрать срок действия",
    set_expiration: "Установить срок действия",
    password_description:
      "Получателям понадобится этот пароль, чтобы просмотреть письмо",
    no_password: "Без пароля",
    replying_to: "Ответ для {{name}}",
    reply_sent_successfully: "Ответ отправлен",
    successfully_unsubscribed: "Вы отписались",
    unsubscribe_failed: "Не удалось отписаться. Повторите попытку позже.",
    unsubscribe_on_website: "Отпишитесь от этого отправителя на его сайте.",
    unsubscribe_not_confirmed:
      "Отправитель не подтвердил отписку. Отпишитесь на его сайте.",
    unsubscribe_use_email_link: "Используйте ссылку для отписки в письме.",
    unsubscribe_some_need_website:
      "От некоторых отправителей нужно отписаться на их сайте.",
    open_page: "Открыть страницу",
    stop_receiving_from: "Прекратить получение писем от",
    send_email: "Отправить письмо",
    order_number: "Заказ №{{id}}",
    items: "Товары",
    more_items_count: "+{{count}} ещё товаров",
    more_items_count_one: "+{{count}} ещё товар",
    more_items_count_few: "+{{count}} ещё товара",
    card_ending_in: "Карта, заканчивающаяся на {{last_four}}",
    purchase_extraction_privacy:
      "Извлечено локально из вашего письма, и ничего не отправляется на наши серверы.",
    receipt_from: "Чек от {{merchant}}",
    receipt_number: "Чек № {{id}}",
    receipt_review_looks_right: "Всё верно",
    receipt_review_not_right: "Что-то не так?",
    receipt_review_title: "Исправить данные",
    receipt_review_hide: "Скрыть эту карточку",
    receipt_review_saved:
      "Данные чека обновлены. Следующие чеки от этого отправителя будут использовать исправленное название.",
    receipt_review_thanks: "Спасибо за отзыв",
    view_receipt: "Открыть чек",
    view_order: "Открыть заказ",
    receipt_payment: "Оплата",
    order_from: "Заказ от {{merchant}}",
    package_from: "Посылка от {{carrier}}",
    order_details: "Сведения о заказе",
    ordered_on: "Заказано {{date}}",
    merchant: "Продавец",
    merchant_placeholder: "Название магазина или компании",
    add_subject_placeholder: "Добавьте тему",
    order_number_label: "Номер заказа",
    show_details: "Показать сведения",
    hide_details: "Скрыть сведения",
    tracking_number: "Номер отслеживания",
    delivered_on: "Доставлено {{date}}",
    expected_by: "Ожидается к {{date}}",
    shipped_on: "Отправлено {{date}}",
    shipment_update: "Обновление доставки",
    track_package: "Отследить посылку",
    external_content_blocked: "Внешнее содержимое заблокировано ({{message}})",
    message_deleted: "Это сообщение было удалено",
    unknown_recipient: "(неизвестный получатель)",
    lines_count: "{{count}} строк",
    lines_count_one: "{{count}} строка",
    lines_count_few: "{{count}} строки",
    message_label: "сообщение",
    messages_label: "сообщений",
    star: "Звёздочка",
    unstar: "Снять звёздочку",
    mark_unread: "Непрочитанное",
    mark_read: "Прочитанное",
    verified_sender: "Проверенный домен",
    verified_sender_desc:
      "Серверы Aster проверили, что отправитель владеет доменом {{domain}}.",
    sender_warning_title: "Проверьте адрес отправителя",
    sender_warning_address_in_name:
      "В имени отправителя указано {{claimed}}, но это письмо пришло с адреса {{address}}.",
    sender_warning_lookalike_name:
      "Имя отправителя написано так, чтобы выглядеть как {{claimed}}, но это письмо пришло с адреса {{address}}.",
    sender_warning_brand_name:
      "В имени отправителя упоминается {{claimed}}, но это письмо пришло с адреса {{address}}, который не относится к известным адресам {{claimed}}.",
    sender_warning_home_brand_name:
      "Это письмо не от Aster. Оно пришло с адреса {{address}}. Aster никогда не запрашивает по почте ваш пароль или фразу восстановления.",
    sender_warning_lookalike_domain:
      "Домен {{domain}} похож на {{claimed}}, но это другой домен.",
    sender_contact_notice:
      "У этого отправителя такое же имя, как у вашего контакта {{name}}, но другой адрес.",
    sender_reply_to_notice:
      "Ответы на это письмо уходят на адрес {{address}}, который относится к другому домену, чем отправитель.",
    email_auth_unverified: "Не подтверждён",
    email_auth_unverified_desc:
      "Aster не удалось подтвердить, что это письмо отправлено с домена {{domain}}. Прежде чем открывать ссылки или вложения, убедитесь, что вы знаете отправителя.",
    email_auth_label: "Проверка отправителя: {{verdict}}",
    email_auth_partial: "Неоднозначные проверки",
    email_auth_partial_desc:
      "Некоторые проверки дали необычные результаты для домена {{domain}}. Со ссылками и вложениями стоит быть осторожнее.",
    email_auth_failed: "Проверка подлинности не пройдена",
    email_auth_failed_desc:
      "Это сообщение не прошло проверки, подтверждающие, что его отправил домен {{domain}}. Возможно, это подделка.",
    email_auth_source: "Проверено Aster при получении сообщения.",
    email_auth_details_label: "Аутентификация:",
    email_auth_status_pass: "Пройдено",
    email_auth_status_fail: "Не пройдено",
    email_auth_status_none: "Не используется",
    email_auth_status_missing: "Не проверено",
    mailed_by_label: "Отправлено через:",
    signed_by_label: "Подписано:",
    reply_to_label: "Ответить:",
    authentication_section: "Аутентификация",
    reply_to_other_domain:
      "Ответы уйдут на другой домен, не на домен отправителя.",
    mailing_list_label: "Список рассылки:",
    list_unsubscribe_available: "Есть ссылка для отписки",
    email_auth_summary_authenticated:
      "Проверки подтвердили, что это письмо отправил {{domain}}.",
    email_auth_summary_unverified:
      "Проверки не подтвердили, что это письмо отправил {{domain}}.",
    email_auth_summary_unavailable:
      "Для этого письма нет результатов проверки подлинности.",
    email_auth_spf_pass:
      "Отправляющему серверу разрешено отправлять почту от имени этого домена.",
    email_auth_spf_fail:
      "Отправляющему серверу не разрешено отправлять почту от имени этого домена.",
    email_auth_dkim_pass:
      "Подпись действительна, значит письмо не меняли после подписания.",
    email_auth_dkim_fail:
      "Подпись недействительна, или письмо изменили после подписания.",
    email_auth_dmarc_pass: "Письмо соответствует политике домена отправителя.",
    email_auth_dmarc_fail:
      "Письмо не соответствует политике домена отправителя. Возможно, отправитель не тот, за кого себя выдаёт.",
    email_auth_check_none: "Домен отправителя не использует эту проверку.",
    email_auth_check_missing: "Для этой проверки результат не записан.",
    email_auth_check_other: "Проверка дала необычный результат: {{value}}.",
    header_help_received:
      "Сервер, через который письмо прошло на пути к вам. Верхний в списке сервер самый последний.",
    header_help_return_path:
      "Куда отправляются возвраты. SPF проверяет домен этого адреса.",
    header_help_authentication_results:
      "Результаты SPF, DKIM и DMARC, записанные проверившим их сервером.",
    header_help_received_spf:
      "Результат SPF: может ли отправляющий сервер отправлять почту от имени домена.",
    header_help_dkim_signature:
      "Подпись домена-отправителя, по которой можно обнаружить изменения письма.",
    header_help_arc:
      "Сохраняет исходные результаты проверок, когда пересыльщик или список рассылки передаёт письмо дальше.",
    header_help_message_id:
      "Уникальный идентификатор, который отправитель присвоил письму.",
    header_help_list_unsubscribe: "Как отписаться от этого списка рассылки.",
    header_help_spam: "Вердикт и оценка спам-фильтра.",
    header_added_before_aster:
      "Добавлено до поступления в Aster - не проверено",
    headers_formatted: "Форматированный",
    headers_raw: "Исходный",
    headers_view_label: "Вид заголовков",
    copy_message_id: "Копировать ID сообщения",
    hide_source: "Скрыть исходный код",
    view_dark_mode: "Просмотр в тёмном режиме",
    exit_dark_mode: "Выйти из тёмного режима",
    view_all_dark_mode: "Все в тёмном режиме",
    exit_all_dark_mode: "Выйти из тёмного режима для всех",
    sent_label: "Отправлено",
    scheduled_label: "Запланировано",
    trashed_label: "В корзине",
    spam_label: "Спам",
    spam_tip_general: "Это письмо находится в папке «Спам».",
    spam_tip_moved: "Это письмо переместили в папку «Спам» после доставки.",
    spam_tip_sender:
      "Вы выбрали отправлять письма от этого отправителя в папку «Спам».",
    spam_tip_rule:
      "Одно из ваших правил или настроек адреса отправило это письмо в папку «Спам».",
    spam_tip_filter: "Спам-фильтр отметил это письмо как вероятный спам.",
    spam_tip_filter_unconfirmed:
      "Спам-фильтр отметил это письмо, и оно не прошло проверки, подтверждающие отправителя.",
    spam_tip_caution:
      "Не открывайте ссылки и вложения и не сообщайте личные данные, если не доверяете отправителю.",
    attachment_chips_more: "+{{count}} ещё",
    page_of_total: "Страница {{current}} из {{total}}",
    page_jump_newest: "Новые",
    page_jump_oldest: "Старые",
    page_jump_go_to: "Перейти на страницу",
    page_jump_input: "Номер страницы",
    page_jump_invalid: "Введите номер страницы от 1 до {{total}}",
    total_pages_label: "{{count}} страниц",
    total_pages_label_one: "{{count}} страница",
    total_pages_label_few: "{{count}} страницы",
    loading_preview: "Загрузка предпросмотра…",
    preview_failed:
      "Не удалось загрузить предпросмотр. Чтобы увидеть его, откройте письмо.",
    pdf_preview_failed:
      "Этот PDF нельзя показать здесь. Чтобы открыть его, скачайте файл.",
    pdf_password_title: "Этот PDF защищен паролем",
    pdf_password_description:
      "Чтобы просмотреть этот PDF, введите его пароль. Пароль остается на этом устройстве.",
    pdf_password_label: "Пароль PDF",
    pdf_password_incorrect: "Неверный пароль. Попробуйте еще раз.",
    pdf_password_submit: "Открыть",
    pdf_password_protected: "Защищен паролем",
    move_n_conversations: "Переместить {{ count }} переписок",
    move_n_conversations_one: "Переместить {{count}} переписку",
    move_n_conversations_other: "Переместить {{count}} переписок",
    view_message: "Просмотреть сообщение",
    open_full_view: "Открыть в полном окне",
    blocking: "Блокировка...",
    block: "Заблокировать",
    unsubscribe_title: "Отписаться",
    unsubscribe_from_sender_title: "Отписаться от {{name}}?",
    unsubscribe_from_list_title: "Отписаться от этой рассылки?",
    unsubscribe_one_click_body: "Aster Mail отправит запрос на отписку за вас.",
    unsubscribe_mailto_body: "Aster Mail отправит письмо для отписки за вас.",
    unsubscribe_link_body:
      "Этот отправитель обрабатывает отписку на своем сайте.",
    unsubscribe_senders_title: "Отписаться от {{count}} отправителей?",
    unsubscribe_senders_title_one: "Отписаться от {{count}} отправителя?",
    unsubscribe_senders_title_few: "Отписаться от {{count}} отправителей?",
    unsubscribe_senders_title_many: "Отписаться от {{count}} отправителей?",
    unsubscribe_bulk_body:
      "Aster Mail отправит запрос на отписку каждому отправителю, который его принимает.",
    manual_unsubscribe_link: "Ссылка для ручной отписки:",
    empty_snoozed_title: "Нет отложенных писем",
    empty_snoozed_subtitle: "Отложенные письма появятся здесь",
    empty_scheduled_title: "Нет запланированных писем",
    empty_scheduled_subtitle:
      "Письма, отправку которых вы запланировали, появляются здесь",
    empty_alias_title: "Писем для этого псевдонима пока нет",
    empty_alias_subtitle:
      "Письма, отправленные на этот псевдоним или с него, появляются здесь",
    list_loading: "Загрузка",
    list_offline_waiting:
      "Сейчас нет соединения. Почта загрузится сразу после восстановления связи.",
    list_load_failed_title: "Почта не загрузилась",
    block_sender_spam_warning:
      "Новые письма от этого отправителя будут попадать в спам. Позже вы можете снять блокировку в списке блокировки.",
    block_sender_confirm_message:
      "Заблокировать {{email}}? Вы больше не будете получать от них письма.",
    unsubscribe_confirm_message: "Отписаться от этой рассылки?",
    max_composers_warning:
      "Одновременно можно открыть до трёх окон письма. Чтобы начать новое, закройте одно из них. Черновики сохранены.",
    self_destruct_tooltip:
      "Это письмо будет безвозвратно удалено после истечения таймера",
    add_link_to_selection: "Добавить ссылку к «{{text}}»",
    advanced_search: "Расширенный",
    select_all_in_folder_unknown: "Выбрать все беседы в {{ folder }}",
    all_in_folder_selected_unknown: "Выбраны все беседы в {{ folder }}.",
    all_in_folder_selected: "Выбраны все {{ count }} бесед.",
    all_in_folder_selected_one: "Выбрана {{ count }} беседа.",
    all_in_folder_selected_few: "Выбраны все {{ count }} беседы.",
    all_on_page_selected: "Выбраны все {{ count }} бесед на этой странице.",
    all_on_page_selected_one: "Выбрана {{ count }} беседа на этой странице.",
    all_on_page_selected_few:
      "Выбраны все {{ count }} беседы на этой странице.",
    attachment_singular: "Вложение",
    load_attachments: "Загрузить вложения",
    bounced: "Отклонено",
    copy_headers: "Копировать",
    create_filter: "Создать фильтр",
    delivered: "Доставлено",
    download_file_named: "Скачать {{ filename }}",
    download_headers: "Скачать",
    email_is_clean: "В этом письме не обнаружено элементов отслеживания.",
    encryption_label: "Шифрование:",
    format_label: "Формат:",
    format_html: "HTML",
    format_plain_text: "Обычный текст",
    format_html_and_plain_text: "HTML и обычный текст",
    filter_after: "После: {{ value }}",
    filter_before: "До: {{ value }}",
    filter_date: "Дата: {{ value }}",
    filter_filename: "Имя файла: {{ value }}",
    filter_folder: "Папка: {{ value }}",
    filter_from: "От: {{ value }}",
    filter_has_type: "Есть {{ type }}",
    filter_id: "ID: {{ value }}",
    filter_in: "В: {{ value }}",
    filter_label: "Метка: {{ value }}",
    filter_larger: "Больше: {{ value }}",
    filter_no_attachments: "Нет вложений",
    filter_no_type: "Нет {{ type }}",
    filter_not_prefix: "Не ",
    filter_not_starred: "Без отметки",
    filter_read: "Прочитанные",
    filter_size: "Размер: {{ value }}",
    filter_smaller: "Меньше: {{ value }}",
    filter_subject: "Тема: {{ value }}",
    filter_to: "Кому: {{ value }}",
    filter_contact: "Контакт: {{ value }}",
    filter_type_archive: "Архив",
    filter_type_audio: "Аудио",
    filter_type_document: "Документ",
    filter_type_image: "Изображение",
    filter_type_pdf: "PDF",
    filter_type_spreadsheet: "Таблица",
    filter_type_video: "Видео",
    folder_item_count: "{{count}} элементов",
    folder_item_count_singular: "{{count}} элемент",
    font: "шрифт",
    fonts: "шрифты",
    forward_subject_prefix: "Пер:",
    forward_as_attachment: "Переслать как вложение",
    forward_as_attachment_failed:
      "Не удалось вложить это письмо. Повторите попытку.",
    priority: "Приоритет",
    priority_high: "Высокий",
    priority_normal: "Обычный",
    priority_low: "Низкий",
    high_priority: "Высокий приоритет",
    low_priority: "Низкий приоритет",
    edit_subject: "Изменить тему",
    reset_subject: "Сбросить тему",
    field_not_editable: "Это поле нельзя изменить",
    forwarded_count: "{{ count }} переслано",
    forwarded_count_k: "{{ count }}k переслано",
    headers_copied: "Заголовки скопированы",
    hide_headers: "Скрыть заголовки",
    image: "изображение",
    images: "изображения",
    indexing_messages: "Индексирование сообщений...",
    message_download_status: "Статус загрузки сообщений: {{done}} из {{total}}",
    message_download_count: "Загружено сообщений: {{done}}",
    estimated_time_remaining: "Осталось примерно: {{duration}}",
    download_paused: "Загрузка приостановлена",
    pause_download_action: "Приостановить",
    resume_download_action: "Возобновить",
    search_index_title: "Индексация почты",
    search_index_paused_title: "Индексация приостановлена",
    search_index_progress: "Проиндексировано {{done}} из {{total}}",
    search_index_progress_unknown: "Проиндексировано: {{done}}",
    search_index_why:
      "Ваша почта зашифрована сквозным шифрованием, поэтому искать по ней может только ваше устройство. Aster загружает список сообщений и расшифровывает отправителя, тему и дату в частный индекс, который хранится в этом браузере. Индекс создается один раз для каждого браузера или устройства, где вы входите в аккаунт, а затем незаметно обновляется, когда письма приходят, меняются или удаляются. Результаты появляются по ходу работы, и вы можете приостановить ее в любой момент.",
    search_index_why_content:
      "Поиск по содержимому включен, поэтому текст писем тоже индексируется. Это занимает больше времени и места на этом устройстве.",
    search_index_resume: "Продолжить",
    search_searching_title: "Поиск в вашей почте",
    search_index_preparing: "Подготовка вашего приватного индекса",
    search_index_eta_under_minute: "Осталось меньше минуты",
    search_index_eta_minutes: "Осталось около {{value}} минут",
    search_index_eta_minutes_one: "Осталось около {{value}} минуты",
    search_index_eta_minutes_few: "Осталось около {{value}} минут",
    search_index_eta_hours: "Осталось около {{value}} часов",
    search_index_eta_hours_one: "Осталось около {{value}} часа",
    search_index_eta_hours_few: "Осталось около {{value}} часов",
    search_index_live_hint: "Совпадения появляются сразу после обнаружения.",
    search_searching_more: "Поиск в остальной почте",
    search_index_why_label: "Зачем поиску нужен индекс",
    insert_link_title: "Вставить ссылку",
    last_forwarded: "Последний раз: {{ date }}",
    link_text_optional: "Текст ссылки (необязательно)",
    links_cleaned: "Ссылки очищены",
    load_external_content: "Загрузить внешний контент",
    external_content_hidden: "Внешний контент скрыт",
    show_external_content: "Показать контент",
    trackers_blocked_count: "Заблокировано трекеров: {{count}}",
    trackers_stay_blocked:
      "Трекеры остаются заблокированными, даже если показать контент.",
    always_load_images_from: "Всегда загружать изображения с {{domain}}",
    image_loading_settings: "Настройки изображений",
    location_label: "Место:",
    message_details: "Детали сообщения",
    message_headers: "Заголовки сообщения",
    message_id_label: "ID сообщения:",
    more_folders_count: "+{{count}} папок",
    n_blocked: "{{count}} заблокировано",
    n_messages: "{{ count }} сообщений",
    no_emails_match_query: "По запросу «{{query}}» ничего не найдено",
    showing_results_for: "Результаты по запросу «{{corrected}}»",
    search_instead_for: "Искать «{{original}}» вместо этого",
    no_raw_headers: "Исходные заголовки для этого сообщения недоступны.",
    notification_mention: "{{ sender }} упомянул вас",
    notification_new_email: "Новое письмо от {{ sender }}",
    notification_reply: "{{ sender }} ответил",
    op_after_date: "После даты (ГГГГ-ММ-ДД)",
    op_before_date: "До даты (ГГГГ-ММ-ДД)",
    op_exclude_sender: "Исключить отправителя",
    op_from_last_month: "За прошлый месяц",
    op_from_last_week: "За прошлую неделю",
    op_from_this_month: "За этот месяц",
    op_from_this_week: "За эту неделю",
    op_from_today: "За сегодня",
    op_from_yesterday: "За вчера",
    op_has_archive: "Есть архивные вложения",
    op_has_attachments: "Есть вложения",
    op_has_audio: "Есть аудио-вложения",
    op_has_document: "Есть документы",
    op_has_image: "Есть изображения",
    op_has_pdf: "Есть PDF-вложения",
    op_has_spreadsheet: "Есть таблицы",
    op_has_video: "Есть видео",
    op_in_drafts: "В черновиках",
    chip_any_time: "Любое время",
    chip_last_7_days: "Последние 7 дней",
    chip_last_30_days: "Последние 30 дней",
    chip_last_6_months: "Последние 6 месяцев",
    chip_last_year: "Последний год",
    chip_older_than_year: "Старше года",
    chip_custom_range: "Свой диапазон",
    chip_has_attachment: "С вложением",
    chip_attachment_image: "Изображение",
    chip_attachment_document: "Документ",
    chip_attachment_pdf: "PDF",
    chip_attachment_video: "Видео",
    chip_is_unread: "Непрочитанные",
    chip_name_or_email: "Имя или адрес",
    chip_no_people: "Нет подходящих контактов",
    chip_advanced_search: "Расширенный поиск",
    chip_everywhere: "Везде",
    chip_everywhere_hint: "Включая Спам и Корзину",
    spam_trash_hidden_notice:
      "Некоторые письма в спаме и корзине соответствуют запросу.",
    search_index_partial:
      "Ваша почта на этом устройстве ещё не полностью проиндексирована, поэтому некоторые письма могут отсутствовать в результатах.",
    search_index_incomplete:
      "Не удалось прочитать часть поискового индекса на этом устройстве, поэтому в результатах могут отсутствовать некоторые письма.",
    view_spam_trash_messages: "Показать письма",
    search_scope_anywhere: "Почта, спам и корзина",
    op_in_anywhere: "Везде, включая спам и корзину",
    op_in_inbox: "Во входящих",
    op_in_sent: "В отправленных",
    op_in_trash: "В корзине",
    op_larger_than: "Больше (напр., 5mb)",
    op_read_emails: "Прочитанные письма",
    op_search_by_folder: "Поиск по папке",
    op_search_by_label: "Поиск по метке",
    op_search_by_message_id: "Поиск по ID сообщения",
    op_search_by_recipient: "Поиск по получателю",
    op_search_by_sender: "Поиск по отправителю",
    op_search_filename: "Поиск по имени вложения",
    op_search_in_subject: "Поиск по теме",
    op_size_range: "Диапазон размера (напр., 1mb-10mb)",
    op_smaller_than: "Меньше (напр., 1mb)",
    op_starred_emails: "Отмеченные письма",
    op_unread_emails: "Непрочитанные письма",
    op_without_attachments: "Без вложений",
    keep_subscription: "Оставить подписку",
    open_unsubscribe_page: "Открыть страницу отписки",
    param_removed_from_n_links: "{{param}} удалён из {{count}} ссылки(ок)",
    reply_quote_header: "{{ date }}, {{ name }} написал(а):",
    reply_subject_prefix: "Re:",
    reply_from_mismatch_title: "Ответить с другого адреса?",
    reply_from_mismatch_message:
      "Это письмо получено на {{ received }}, но ответ будет отправлен с {{ selected }}. Ответ с другого адреса может раскрыть его отправителю и быть отклонён.",
    reply_from_mismatch_use_received: "Использовать адрес получения",
    sending_disabled_badge: "Отправка отключена",
    shake_feedback_prompt: "Что-то не работает? Расскажите нам.",
    shake_feedback_send: "Отправить отзыв",
    shake_feedback_dismiss: "Нет, спасибо",
    reply_from_mismatch_banner:
      "Это письмо получено на {{ received }}, но ответ будет отправлен с {{ selected }}.",
    reply_from_mismatch_banner_switch: "Отправить с {{ received }}",
    reply_from_mismatch_send_anyway: "Всё равно отправить",
    reply_from_unknown_title: "Проверьте адрес отправителя",
    reply_from_unknown_message:
      "Aster не может определить, на какой из ваших адресов пришло это письмо. Ответ будет отправлен с адреса {{ selected }}. Чтобы отправить с другого адреса, нажмите «Отмена» и сначала выберите его.",
    search_date_within: "Дата в пределах",
    search_does_not_have: "Не содержит",
    search_from_placeholder: "имя@пример.com",
    search_has_words: "Содержит слова",
    search_section_message: "Письмо",
    search_section_filters: "Фильтры",
    search_message_content: "Поиск в содержимом",
    search_message_content_help: "О поиске в содержимом",
    search_message_content_help_body:
      "Ваши сообщения зашифрованы, поэтому их нужно скачать и проиндексировать на этом устройстве. Это может занять значительное место. Индекс никогда не покидает устройство и удаляется при выходе.",
    search_placeholder_hint: "Поиск по письмам, контактам и папкам",
    search_scope_all: "Вся почта",
    search_scope_label: "Поиск",
    search_size_greater: "больше",
    search_size_label: "Размер",
    search_size_less: "меньше",
    search_size_op: "Сравнение размера",
    search_size_unit: "Единица размера",
    search_to_placeholder: "имя@пример.com",
    search_subject_placeholder: "Слова в теме",
    search_has_words_placeholder: "Слова в любой части письма",
    search_does_not_have_placeholder: "Исключить слова",
    search_within_1_day: "1 день",
    search_within_1_month: "1 месяц",
    search_within_1_week: "1 неделя",
    search_within_1_year: "1 год",
    search_within_2_weeks: "2 недели",
    search_within_3_days: "3 дня",
    search_within_3_months: "3 месяца",
    search_within_6_months: "6 месяцев",
    search_within_any: "За всё время",
    searching_message_content: "Искать в содержимом писем",
    search_taking_too_long: "Поиск занимает слишком много времени",
    search_refine_terms:
      "Попробуйте уточнить поиск, используя более конкретные слова.",
    refine_your_search_action: "Уточнить запрос",
    turn_off_indexing_action: "Отключить индексирование",
    select_all_in_folder: "Выбрать все {{ count }} бесед в {{ folder }}",
    select_all_in_folder_one: "Выбрать {{ count }} беседу в {{ folder }}",
    select_all_in_folder_few: "Выбрать все {{ count }} беседы в {{ folder }}",
    show_headers: "Показать полные заголовки",
    show_trimmed_content: "Показать скрытое содержимое",
    size_label: "Размер:",
    spam_auto_delete_notice:
      "Письма в папке «Спам» удаляются через {{ days }} дней.",
    trash_auto_delete_notice_family:
      "Письма удаляются через {{ days }} дней после перемещения в папку «Корзина», как задал администратор семьи.",
    spam_auto_delete_notice_family:
      "Письма в папке «Спам» удаляются через {{ days }} дней, как задал администратор семьи.",
    spy_pixels_blocked: "Шпионские пиксели заблокированы",
    stylesheet: "таблица стилей",
    to_recipients_prefix: "кому {{ recipients }}",
    received_on_prefix: "получено на {{ address }}",
    received_via_alias: "доставлено на псевдоним {{ address }}",
    alias_sender_leaked_title: "Возможно, этот адрес утёк или был продан",
    alias_sender_unexpected:
      "{{ domain }} нет среди сайтов, сохранённых для {{ address }}.",
    alias_sender_ghost:
      "{{ domain }} пишет на ваш Ghost-псевдоним {{ address }}, но вы ничего не писали в этой переписке.",
    alias_sender_disable: "Отключить этот адрес",
    alias_sender_approve: "Этому отправителю можно доверять",
    exact_sent: "Отправлено: {{ date }}",
    exact_received: "Получено: {{ date }}",
    forwarded_via: "через {{ address }}",
    forwarded_by_label: "Переслано через",
    new_reaction: "Новая реакция",
    tracker: "трекер",
    trackers: "трекеры",
    tracking_protection: "Защита от слежки",
    trash_auto_delete_notice:
      "Письма удаляются через {{ days }} дней после перемещения в папку «Корзина».",
    try_adjusting_filters: "Попробуйте изменить фильтры или поиск",
    url_label: "URL",
    official_sender: "Официальный адрес Aster",
    official_sender_desc:
      "Это сообщение отправлено с официального адреса Aster. Aster никогда не запрашивает пароль или фразу восстановления по электронной почте.",
    system_sender_no_replies:
      "С этого адреса отправляются автоматические сообщения, и он не может получать ответы.",
    zero_access_encrypted: "Сквозное шифрование",
    sort_by: "Сортировать по",
    sort_date: "Дата",
    sort_field_sender: "Отправитель",
    sort_field_subject: "Тема",
    sort_field_size: "Размер",
    sort_a_to_z: "От А до Я",
    sort_z_to_a: "От Я до А",
    sort_largest_first: "Сначала большие",
    sort_smallest_first: "Сначала маленькие",
    sort_waiting_for_index:
      "Станет доступно, когда поиск закончит индексацию ({{percent}}%)",
    sort_not_with_categories: "Недоступно при включённых категориях входящих",
    sort_only_by_date_here: "Здесь только по дате",
    list_load_more_failed: "Не удалось загрузить другие письма.",
    newest_first: "Сначала новые",
    oldest_first: "Сначала старые",
    archive_conversation_count: "Архивировать переписку ({{count}} сообщений)",
    move_conversation_to_trash_count:
      "Переместить переписку в корзину ({{count}} сообщений)",
    translation_unsupported: "{{language}} пока не поддерживается.",
    translation_unsupported_info_title: "Почему это не переведено",
    translation_unavailable_info_title: "Почему это не переведено",
    translation_unsupported_info_body:
      "Перевод выполняется полностью на вашем устройстве, поэтому работает только с языковыми пакетами, которые поставляет Aster. Пакета для {{language}} пока нет, и на сервер ничего не отправлялось.",
    translation_unsupported_info_body_list:
      "Перевод выполняется полностью на вашем устройстве, поэтому работает только с языковыми пакетами, которые поставляет Aster. Пакета для {{language}} пока нет. Сейчас доступны: {{languages}}. На сервер ничего не отправлялось.",
    translation_unavailable_info_body:
      "Переводчик на устройстве не смог обработать это письмо. Так бывает, если языковой пакет ещё загружается, письмо смешивает несколько языков или состоит в основном из имён, чисел и ссылок. На сервер ничего не отправлялось.",
    more_folders_count_one: "ещё {{count}} папка",
    more_folders_count_few: "ещё {{count}} папки",
    more_folders_count_many: "ещё {{count}} папок",
    more_folders_count_other: "ещё {{count}} папки",
    more_messages_count: "ещё {{count}} сообщений",
    more_messages_count_one: "ещё {{count}} сообщение",
    more_messages_count_few: "ещё {{count}} сообщения",
    more_messages_count_many: "ещё {{count}} сообщений",
    more_messages_count_other: "ещё {{count}} сообщения",
    reply_to_name: "Ответ для {{name}}",
    reply_all_to_name: "Ответ для {{name}} и всех",
    forward_message_heading: "Переслать сообщение",
    param_removed_from_n_links_one: "{{param}} удалён из {{count}} ссылки",
    param_removed_from_n_links_few: "{{param}} удалён из {{count}} ссылок",
    param_removed_from_n_links_many: "{{param}} удалён из {{count}} ссылок",
    param_removed_from_n_links_other: "{{param}} удалён из {{count}} ссылок",
    bulk_archive_title: "Архивировать писем: {{count}}?",
    bulk_archive_title_other: "Архивировать писем: {{count}}?",
    bulk_delete_title: "Удалить безвозвратно писем: {{count}}?",
    bulk_delete_title_other: "Удалить безвозвратно писем: {{count}}?",
    bulk_spam_title: "Пожаловаться на спам, писем: {{count}}?",
    bulk_spam_title_one: "Пожаловаться на спам в {{count}} письме?",
    bulk_spam_title_other: "Пожаловаться на спам, писем: {{count}}?",
    bulk_trash_title: "Переместить в корзину писем: {{count}}?",
    bulk_trash_title_other: "Переместить в корзину писем: {{count}}?",
    confirm_bulk_action_count_description:
      "Это затронет все письма: {{count}}.",
    confirm_bulk_action_count_description_other:
      "Это затронет все письма: {{count}}.",
    confirm_bulk_action_scope_description:
      "Это затронет все письма в {{scope}}: {{count}}.",
    confirm_bulk_action_scope_description_other:
      "Это затронет все письма в {{scope}}: {{count}}.",
    remove_label: "Убрать ярлык",
    sender_rule_created:
      "Новые сообщения от этого отправителя теперь попадают в {{category}}.",
    sender_rule_offer:
      "Вы часто переносите сообщения от {{sender}} в {{category}}. Делать это автоматически?",
    category_future_prompt_one:
      "Перемещено в «{{category}}». Делать так же с будущими письмами от {{sender}}?",
    category_future_prompt_many:
      "Перемещено в «{{category}}». Делать так же с будущими письмами от этих отправителей ({{count}})?",
    category_future_done_one:
      "Будущие письма от {{sender}} будут попадать в «{{category}}».",
    category_future_done_many:
      "Будущие письма от этих отправителей ({{count}}) будут попадать в «{{category}}».",
    screener_everyone_at: "все с @{{domain}}",
    screener_result_let_in:
      "Вы впустили: {{who}}. {{count}} писем перемещено в «{{place}}».",
    screener_result_let_in_one:
      "Вы впустили: {{who}}. {{count}} письмо перемещено в «{{place}}».",
    screener_result_blocked:
      "Заблокировано: {{who}}. {{count}} писем перемещено в Корзину.",
    screener_result_blocked_one:
      "Заблокировано: {{who}}. {{count}} письмо перемещено в Корзину.",
    screener_result_spam: "В спам: {{who}}. {{count}} писем перемещено в Спам.",
    screener_result_spam_one:
      "В спам: {{who}}. {{count}} письмо перемещено в Спам.",
    screener_sender_gone:
      "Этот отправитель уже обработан на другом устройстве.",
    screener_undo_failed: "Не удалось отменить. Попробуйте ещё раз.",
    screener_result_let_in_few:
      "Вы впустили: {{who}}. {{count}} письма перемещено в «{{place}}».",
    screener_result_blocked_few:
      "Заблокировано: {{who}}. {{count}} письма перемещено в Корзину.",
    screener_result_spam_few:
      "В спам: {{who}}. {{count}} письма перемещено в Спам.",
    screener_banner_title: "Ждут {{count}} новых отправителей",
    screener_banner_title_one: "Ждёт {{count}} новый отправитель",
    screener_banner_body:
      "Их письма задержаны до вашего решения. Самое старое ждёт {{count}} дней.",
    screener_banner_body_one:
      "Их письма задержаны до вашего решения. Самое старое ждёт {{count}} день.",
    screener_banner_body_today:
      "Их письма задержаны до вашего решения. Самое старое пришло сегодня.",
    screener_review: "Просмотреть отправителей",
    screener_banner_title_few: "Ждут {{count}} новых отправителя",
    screener_banner_body_few:
      "Их письма задержаны до вашего решения. Самое старое ждёт {{count}} дня.",
    screener_title: "Новые отправители",
    screener_subtitle:
      "Ждут: {{count}}, сначала самые старые. Отправители никогда не узнают о вашем решении.",
    screener_subtitle_one:
      "Ждёт: {{count}}. Отправители никогда не узнают о вашем решении.",
    screener_back_to_inbox: "Назад во «Входящие»",
    screener_let_in: "Впустить",
    screener_block: "Заблокировать",
    screener_let_in_options: "Параметры для {{name}}: впустить",
    screener_block_options: "Параметры для {{name}}: заблокировать",
    screener_menu_who: "Кто",
    screener_menu_deliver_to: "Куда доставлять",
    screener_menu_their_mail: "Их письма",
    screener_only_address: "Только {{address}}",
    screener_everyone_at_domain: "Все с @{{domain}}",
    screener_block_completely: "Заблокировать полностью",
    screener_block_completely_hint:
      "Ожидающие письма попадут в Корзину. Новые не будут доставляться.",
    screener_block_spam: "Отправлять в спам",
    screener_block_spam_hint: "Ожидающие и новые письма попадут в Спам.",
    screener_waiting_days: "Ждёт {{count}} дней",
    screener_waiting_days_one: "Ждёт {{count}} день",
    screener_waiting_today: "Пришло сегодня",
    screener_show_all: "Показать все письма ({{count}})",
    screener_show_fewer: "Показать меньше",
    screener_more_hidden: "Ещё писем: {{count}}. Их нельзя показать здесь.",
    screener_more_hidden_one: "Ещё {{count}} письмо нельзя показать здесь.",
    screener_no_preview: "Это письмо нельзя показать здесь.",
    screener_read_only:
      "Показано как обычный текст. Ссылки и изображения отключены, пока вы не впустите отправителя.",
    screener_empty_title: "Никто не ждёт",
    screener_empty_body: "Новые отправители появятся здесь и во «Входящих».",
    screener_off_title: "Фильтр отправителей выключен",
    screener_off_body:
      "Включите его, чтобы задерживать письма от тех, кто вам ещё не писал.",
    screener_open_settings: "Настройки фильтра",
    screener_load_failed: "Не удалось загрузить новых отправителей.",
    screener_shortcut_let_in: "Впустить",
    screener_shortcut_block: "Заблокировать",
    screener_shortcut_move: "Следующий или предыдущий",
    screener_shortcut_undo: "Отменить",
    screener_deciding: "Сохраняем ваш выбор",
    screener_more_choices: "Другие действия для {{name}}",
    screener_subtitle_few:
      "Ждут: {{count}}, сначала самые старые. Отправители никогда не узнают о вашем решении.",
    screener_waiting_days_few: "Ждёт {{count}} дня",
    screener_more_hidden_few: "Ещё {{count}} письма нельзя показать здесь.",
  },
  auth: {
    mail_mobile_platforms: "iPhone, iPad и Android",
    mail_desktop_platforms: "Windows, Mac и Linux",
    download_apps_sync_note:
      "Почта, контакты и настройки синхронизируются на всех устройствах, где вы входите в аккаунт.",
    custom_domain_later_note: "Добавить домен можно позже в настройках.",
    notifications_private_note:
      "Выбрать, какие уведомления получать, можно в любое время в настройках.",
    turn_on_notifications: "Включить уведомления",
    recovery_codes_only_way:
      "Aster не видит ваш пароль и не может читать вашу почту. Если вы забудете пароль, эти коды понадобятся для восстановления аккаунта.",
    password_requirements: "Требования к паролю",
    account_chooser_title: "Выберите аккаунт",
    account_chooser_body:
      "Этот адрес не соответствует ни одному аккаунту, в который выполнен вход на этом устройстве. Выберите аккаунт, чтобы продолжить.",
    account_chooser_signed_out_body:
      "Чтобы продолжить, выберите аккаунт, сохраненный на этом устройстве.",
    account_chooser_empty:
      "На этом устройстве нет аккаунтов, в которые выполнен вход.",
    passkey_verification: "Подтверждение с помощью passkey",
    use_passkey_or_key:
      "Используйте ключ доступа на этом устройстве, в менеджере паролей или на ключе безопасности",
    use_passkey_instead: "Использовать passkey вместо этого",
    sign_in: "Войти",
    sign_out: "Выйти",
    sign_up: "Зарегистрироваться",
    your_accounts: "Ваши аккаунты",
    greeting: "Привет, {{name}}",
    greeting_morning: "Доброе утро",
    greeting_afternoon: "Добрый день",
    greeting_evening: "Добрый вечер",
    greeting_comma: ",",
    greeting_night: "Поздняя ночь",
    manage_account: "Управление аккаунтом Aster",
    sign_out_all: "Выйти из всех аккаунтов",
    session_expired_tag: "Сессия истекла",
    default_account: "По умолчанию",
    change_photo: "Изменить фото",
    add_another_account: "Добавить другой аккаунт",
    resubscribe_to_aster: "Возобновить подписку на Aster",
    switch_to_account: "Переключиться на этот аккаунт",
    remove_account: "Удалить с этого устройства",
    account_limit_for_plan:
      "Ваш тарифный план позволяет до {{max}} активных аккаунтов. Обновитесь, чтобы добавить больше.",
    email: "Электронная почта",
    password: "Пароль",
    confirm_password: "Подтвердите пароль",
    forgot_password: "Забыли пароль?",
    reset_password: "Сбросить пароль",
    remember_me: "Запомнить меня",
    create_account: "Создать аккаунт",
    already_have_account: "Уже есть аккаунт?",
    dont_have_account: "Нет аккаунта?",
    terms_of_service: "Условия использования",
    privacy_policy: "Политика конфиденциальности",
    username: "Имя пользователя",
    sign_in_to_aster: "Войти в Aster",
    enter_credentials: "Введите учётные данные для доступа к аккаунту",
    signing_in: "Вход в систему...",
    keep_signed_in: "Оставаться в системе",
    back_to_inbox: "Вернуться во входящие",
    back_to_link_device: "Назад к привязке устройства",
    enter_password_placeholder: "Введите ваш пароль",
    authenticating: "Аутентификация...",
    fetching_auth_data: "Получение данных аутентификации...",
    verifying_credentials: "Проверка учётных данных...",
    sign_in_enhanced_unavailable:
      "Aster Mail не удалось использовать усиленную защиту входа для этой учетной записи, поэтому вход еще не выполнен. Если вы сменили пароль на другом устройстве, войдите снова, чтобы продолжить со стандартной защитой.",
    sign_in_older_method_requested:
      "Сервер попросил это устройство использовать прежний способ входа для вашего аккаунта, поэтому вы ещё не вошли. Так не должно происходить, если только вы не меняли пароль на другом устройстве. Если вы его меняли, войдите снова, чтобы продолжить. Если нет, не входите на этом устройстве и обратитесь в поддержку.",
    sign_in_standard_protection:
      "Расширенная защита входа сейчас недоступна, поэтому вы вошли со стандартной защитой.",
    sign_in_enhanced_required:
      "Aster Mail не удалось использовать усиленную защиту входа, поэтому вход не выполнен. Это устройство входит в этот аккаунт только с усиленной защитой. Повторите попытку через несколько минут.",
    checkout_link_expired:
      "Срок действия этой ссылки для входа истек. Войдите с помощью имени пользователя и пароля.",
    decrypting_vault: "Расшифровка вашего хранилища ключей...",
    getting_user_info: "Получение информации о пользователе...",
    checkout_confirm_title: "Завершите вход",
    checkout_confirm_description:
      "Покупка завершена. Чтобы открыть почтовый ящик, продолжите как {{email}}.",
    checkout_confirm_description_crypto:
      "Ваш аккаунт готов. Чтобы завершить оплату, продолжите как {{email}}.",
    enter_backup_code: "Введите резервный код",
    backup_code_length_error:
      "Резервный код состоит из 12 символов (8 для старых кодов). Проверьте код и попробуйте снова.",
    two_fa_temporarily_locked:
      "Слишком много неудачных попыток. Двухфакторная проверка заблокирована примерно на 15 минут.",
    two_fa_code_already_used:
      "Этот код уже был использован. Подождите, пока приложение-аутентификатор покажет новый код, и попробуйте снова.",
    too_many_2fa_attempts:
      "Слишком много попыток 2FA. Подождите несколько минут и попробуйте снова.",
    sign_in_session_expired:
      "Сессия входа истекла. Вернитесь назад и войдите снова.",
    backup_codes_remaining_after_login: "Осталось резервных кодов: {{count}}",
    backup_codes_remaining_after_login_one: "Остался {{count}} резервный код",
    backup_code_description: "Введите один из ваших резервных кодов для входа",
    backup_code_single_use:
      "Каждый резервный код можно использовать только один раз",
    backup_code_placeholder: "XXXX-XXXX-XXXX",
    use_authenticator_instead: "Использовать приложение-аутентификатор",
    recovery_code_in_backup_field:
      "Это код восстановления, а не резервный код. Чтобы использовать его, сбросьте пароль с помощью кода восстановления.",
    reset_with_recovery_code: "Сбросить с кодом восстановления",
    no_backup_codes_title: "Войти без ключа доступа",
    no_backup_codes_description:
      "Резервные коды выдаются вместе с приложением-аутентификатором, а этот аккаунт его не использует. Чтобы войти без ключа доступа, сбросьте пароль с помощью одного из кодов восстановления. Ваша почта, контакты и настройки сохранятся, а после этого вы сможете добавить новый ключ доступа.",
    try_passkey_again: "Попробовать ключ доступа снова",
    two_factor_auth_title: "Двухфакторная аутентификация",
    enter_2fa_code: "Введите 6-значный код из приложения-аутентификатора",
    use_backup_code_instead: "Использовать резервный код",
    recovery_codes_warning:
      "Без кодов восстановления никто не сможет вернуть доступ к этой учётной записи, если пароль будет забыт, и зашифрованные данные окажутся утрачены безвозвратно. Продолжить без их сохранения?",
    create_aster_account: "Создайте ваш аккаунт Aster",
    create_your_free_account: "Создайте бесплатный аккаунт",
    one_account_all_services:
      "Один аккаунт для всех сервисов Aster. Бесплатно, безопасно и конфиденциально.",
    create_free_account: "Создать бесплатный аккаунт",
    sign_in_existing: "Войти в существующий аккаунт",
    your_new_aster_address: "Ваш новый адрес Aster Mail",
    profile_color: "Цвет профиля",
    secure_your_account: "Защитите ваш аккаунт",
    create_strong_password: "Создайте надёжный пароль для защиты аккаунта",
    setting_up_account: "Настройка вашего аккаунта",
    save_recovery_codes: "Сохраните коды восстановления",
    store_codes_safely:
      "Храните их в надёжном месте, например в менеджере паролей или в распечатанном виде. Каждый код работает один раз.",
    download_key: "Скачать ключ",
    download_as_text: "Скачать как текст",
    recovery_download_failed: "Не удалось скачать файл. Попробуйте ещё раз.",
    add_backup_email: "Добавить резервную почту",
    skip_for_now: "Пропустить пока",
    create_your_account: "Создайте аккаунт",
    welcome_workspace_subtitle:
      "Добро пожаловать в Aster. Выберите имя пользователя, чтобы начать.",
    username_placeholder: "Имя пользователя",
    switch_domain: "Сменить домен",
    sign_in_domain_hint:
      "Выберите домен вашего адреса. Если не уверены, подойдёт любой из двух.",
    terms_footer_continue:
      "Продолжая, вы подтверждаете, что прочитали и принимаете следующие документы Aster:",
    terms_footer_next:
      "Нажимая «Далее», вы подтверждаете, что прочитали и принимаете следующие документы Aster:",
    create_a_password: "Создайте пароль",
    recommend_strong_password:
      "Используйте не менее 12 символов, включая заглавные и строчные буквы и цифру",
    downloading: "Скачивание...",
    copy_key: "Копировать ключ",
    copy_codes: "Копировать коды",
    copy_codes_to_clipboard: "Копировать в буфер обмена",
    password_recovery_email: "Почта для восстановления пароля",
    recovery_email_step_desc:
      "Добавьте адрес электронной почты, чтобы вернуться в аккаунт, если потеряете коды восстановления.",
    download_apps_title: "Скачайте мобильное и настольное приложения",
    download_apps_desc: "Ваш почтовый ящик всегда с вами на любом устройстве.",
    mail_mobile: "Mail Mobile",
    mail_mobile_desc: "Читайте и отправляйте зашифрованные письма с телефона.",
    mail_desktop: "Mail Desktop",
    mail_desktop_desc: "Приложение для компьютера на Windows, macOS и Linux.",
    notifications_step_title: "Включите уведомления браузера",
    notifications_step_desc:
      "Получайте уведомления о новых письмах, даже когда эта вкладка в фоне.",
    notifications_turned_on: "Уведомления включены",
    notifications_blocked_hint:
      "Уведомления заблокированы. Чтобы включить их, разрешите уведомления для этого сайта в настройках браузера.",
    notifications_sample_body:
      "Вы получите такое уведомление, когда придёт новое письмо.",
    notification_preview_title: "Новое сообщение",
    notification_preview_body: "У вас новое сообщение во входящих.",
    turn_on: "Включить",
    addresses_step_title: "Создайте адреса для разных целей",
    addresses_step_desc:
      "Добавьте дополнительные адреса для работы, рассылок или покупок. Все письма приходят в один ящик.",
    address_n: "Адрес {{n}}",
    address_must_begin_end_alphanumeric:
      "Адрес электронной почты должен начинаться и заканчиваться буквой или цифрой.",
    addresses_step_check_failed:
      "Проверка безопасности не завершена. Повторите попытку или пропустите этот шаг.",
    custom_domain_step_title:
      "Персонализируйте адрес с помощью собственного домена",
    custom_domain_step_desc:
      "Отправляйте и получайте письма с адреса на домене, который принадлежит вам.",
    custom_domain_own: "Настроить домен, который у вас уже есть",
    custom_domain_own_desc:
      "Подключите домен любого регистратора за несколько минут.",
    custom_domain_new: "Получить новый домен",
    custom_domain_new_desc: "Найдите и купите домен, не покидая Aster.",
    recovery_email_required_gate_title: "Требуется резервный email",
    recovery_email_required_gate_desc:
      "Для создания дополнительного аккаунта требуется резервный email. Это помогает защитить все ваши аккаунты.",
    username_min_length: "Используйте не менее 3 символов",
    username_max_length: "Используйте менее 40 символов.",
    username_alphanumeric:
      "Используйте буквы, цифры и точки. Точка не может быть в начале, в конце или идти подряд.",
    username_not_available:
      "Это имя пользователя недоступно. Попробуйте другое.",
    password_req_length: "Не менее 8 символов",
    password_req_uppercase: "Одна заглавная буква",
    password_req_lowercase: "Одна строчная буква",
    password_req_number: "Одна цифра",
    password_max_length_register: "Используйте менее 128 символов.",
    password_invalid_chars:
      "Используйте только стандартные символы клавиатуры.",
    password_error_length: "Используйте не менее 8 символов в пароле.",
    password_error_length_register:
      "Используйте не менее 12 символов в пароле.",
    complete_captcha_first: "Пройдите проверку безопасности, чтобы продолжить.",
    password_error_uppercase: "Добавьте хотя бы одну заглавную букву.",
    password_error_lowercase: "Добавьте хотя бы одну строчную букву.",
    password_error_number: "Добавьте хотя бы одну цифру.",
    password_hint_length: "Используйте не менее 12 символов",
    password_hint_case: "Добавьте строчные и прописные буквы",
    password_hint_number: "Добавьте хотя бы одну цифру",
    password_hint_confirm: "Введите пароль еще раз для подтверждения",
    password_hint_good: "Пароль подходит",
    password_rule_length: "Не менее 12 символов",
    password_rule_case: "Заглавные и строчные буквы",
    password_rule_number: "Хотя бы одна цифра",
    passwords_match: "Пароли совпадают",
    download_codes_pdf: "Скачать как PDF",
    passwords_do_not_match_register: "Пароли не совпадают. Введите их ещё раз.",
    registration_failed:
      "Регистрация не завершилась, и учётная запись не создана. Начните заново и попробуйте снова.",
    recovery_codes_copied: "Коды восстановления скопированы",
    recovery_code_copied: "Код восстановления скопирован",
    click_eye_reveal: "Сначала нажмите на значок глаза, чтобы показать коды",
    continue_without_download: "Продолжить без скачивания",
    please_enter_recovery_email:
      "Введите резервный адрес. С его помощью можно вернуть доступ к аккаунту, если вы забудете пароль.",
    please_enter_valid_email:
      "Введите правильный адрес электронной почты, например name@example.com.",
    recovery_email_conflict:
      "Этот адрес уже защищает максимум 20 аккаунтов Aster. Используйте другой адрес.",
    failed_save_recovery_email:
      "Не удалось сохранить адрес для восстановления. Попробуйте снова. Текущие настройки восстановления не изменились.",
    recovery_phrase_title: "Сохраните вашу фразу восстановления",
    recovery_phrase_desc:
      "Эти 12 слов - единственный способ полностью восстановить ваш аккаунт и всю зашифрованную почту, если вы когда-нибудь забудете пароль. Запишите их по порядку и храните в надёжном месте офлайн.",
    recovery_phrase_copied: "Фраза восстановления скопирована",
    recovery_phrase_reveal:
      "Сначала нажмите на значок глаза, чтобы показать фразу",
    recovery_phrase_saved_checkbox:
      "Я сохранил(а) свою фразу восстановления в надёжном месте",
    recovery_phrase_skip_warning:
      "Без фразы восстановления забытый пароль означает, что ваша зашифрованная почта и псевдонимы будут потеряны навсегда. Продолжить без сохранения?",
    recovery_phrase_confirm_title: "Подтвердите вашу фразу восстановления",
    recovery_phrase_confirm_desc:
      "Выберите правильные слова, чтобы подтвердить, что вы сохранили фразу.",
    recovery_phrase_confirm_word_prompt: "Слово №{n}",
    recovery_phrase_confirm_error:
      "Одно или несколько слов не совпадают. Сверьтесь с сохранённой фразой и попробуйте ещё раз.",
    recovery_phrase_skip_check: "Я сохранил(а) фразу, пропустить проверку",
    forgot_method_full_restore: "Полное восстановление",
    forgot_method_access_only: "Только доступ",
    forgot_method_phrase_title: "Использовать фразу восстановления",
    forgot_method_phrase_desc:
      "Введите вашу фразу из 12 слов. Вся почта, псевдонимы и настройки будут восстановлены.",
    forgot_method_code_title: "Использовать код восстановления",
    forgot_method_code_desc:
      "Введите один из ваших кодов восстановления ASTER. Вся почта, псевдонимы и настройки будут восстановлены.",
    forgot_method_email_title: "Отправить мне ссылку для сброса",
    forgot_method_email_desc:
      "Вы вернёте доступ к аккаунту. Зашифрованную почту, полученную до сброса, снова прочитать не получится, если только позже вы не найдёте фразу или код.",
    phrase_recovery_failed:
      "Эта фраза не подходит к этому аккаунту. Проверьте слова и адрес электронной почты.",
    reset_second_factor_title: "Подтвердите, что это вы",
    reset_second_factor_description:
      "В этом аккаунте включена двухфакторная аутентификация. Подтвердите второй фактор, прежде чем сбрасывать пароль.",
    reset_second_factor_backup_description:
      "Введите один из резервных кодов, чтобы продолжить.",
    reset_second_factor_key_description:
      "Используйте ключ безопасности или ключ доступа, зарегистрированный в этом аккаунте, чтобы продолжить.",
    reset_second_factor_use_key: "Использовать ключ безопасности",
    reset_second_factor_use_key_button: "Продолжить с ключом безопасности",
    no_ads_no_tracking: "Без рекламы, без отслеживания",
    use_8_characters: "Используйте не менее 8 символов",
    try_12_characters: "Попробуйте 12+ символов для лучшей безопасности",
    mix_case: "Смешивайте заглавные и строчные буквы",
    add_numbers: "Добавьте цифры",
    password_weak: "Слабый",
    password_fair: "Средний",
    password_good: "Хороший",
    password_strong: "Надёжный",
    please_enter_email_address: "Введите адрес электронной почты.",
    please_enter_recovery_code: "Введите один из ваших кодов восстановления.",
    invalid_recovery_code:
      "Этот код не подходит для этого аккаунта. Сверьте его с сохранённым списком и введите снова. Пробелы и регистр букв не важны.",
    recovery_locked_out:
      "С этим аккаунтом было слишком много попыток восстановления. Вы сможете повторить попытку через {{time}}. Ни один из ваших кодов не был использован, поэтому все они у вас остались.",
    invalid_backup_code:
      "Этот резервный код не подходит. Каждый код работает только один раз, поэтому попробуйте следующий неиспользованный код из списка.",
    new_password_placeholder: "Новый пароль",
    confirm_password_placeholder: "Подтвердите пароль",
    email_address_placeholder: "Адрес электронной почты",
    recovery_failed:
      "Не удалось восстановить аккаунт. Начните заново и попробуйте снова. Учётная запись не изменилась.",
    add_special_characters: "Добавьте специальные символы (!@#$%)",
    recovery_code_retired:
      "Этот код восстановления из старого набора, который больше не действует. Введите код из самого нового набора.",
    recovery_backup_older:
      "Этот код восстановления открывает резервную копию, которая старше ключей вашей учетной записи. Введите код из самого нового набора.",
    recovery_codes_start_with_aster:
      "Код восстановления выглядит так: ASTER-XXXX-XXXX-XXXX-XXXX. Проверьте код и введите его снова.",
    verifying_recovery_code: "Проверка кода восстановления...",
    recovery_session_expired:
      "Эта сессия восстановления завершилась. Запустите восстановление заново. Учётная запись не изменилась.",
    recovery_code_incomplete:
      "В этом коде не хватает символов. Введите код полностью, как он указан в сохраненном списке.",
    recovery_already_finished:
      "Это восстановление уже завершено, возможно в другом окне. Войдите с новым паролем или введите другой код восстановления.",
    recovery_enter_address: "Введите свой адрес Aster.",
    recovery_password_changed: "Новый пароль установлен.",
    recovery_codes_lost_body:
      "Эта страница была перезагружена, поэтому новые коды восстановления больше нельзя показать. После входа создайте новый набор кодов восстановления в настройках безопасности.",
    recovering_account_data: "Восстановление данных аккаунта...",
    generating_new_encryption_keys: "Генерация новых ключей шифрования...",
    creating_new_recovery_codes: "Создание новых кодов восстановления...",
    encrypting_vault_new_password: "Шифрование хранилища новым паролем...",
    creating_new_recovery_backup:
      "Создание новой резервной копии для восстановления...",
    saving_new_credentials: "Сохранение новых учётных данных...",
    recover_your_account: "Восстановить ваш аккаунт",
    enter_email_associated:
      "Введите адрес аккаунта, который нужно восстановить.",
    back_to_sign_in: "Вернуться ко входу",
    email_me_reset_link: "Отправить ссылку для сброса на почту",
    reset_link_sent_title: "Проверьте почту",
    resend_reset_link: "Отправить ссылку ещё раз",
    reset_link_sent_desc:
      "Если у этого аккаунта есть подтвержденный резервный адрес, Aster отправил на него ссылку для сброса. Ссылка действует 30 минут. Если письма нет, проверьте папку со спамом.",
    sending_reset_link: "Отправка ссылки для сброса...",
    reset_your_password: "Сбросить пароль",
    reset_choose_new_password:
      "Выберите новый пароль для своей учётной записи.",
    reset_current_password: "Текущий пароль",
    reset_current_password_keeps_keys:
      "Введите текущий пароль, чтобы ключи шифрования остались прежними, а почта оставалась читаемой. Если вы его не знаете, используйте код восстановления.",
    reset_current_password_required:
      "Введите текущий пароль или используйте код восстановления.",
    reset_legacy_login_salt:
      "Чтобы сохранить прежнюю почту с текущим паролем, откройте эту ссылку для сброса на устройстве, где вы уже использовали Aster. Если это невозможно, используйте код восстановления.",
    reset_lost_everything: "Я потерял пароль и коды восстановления",
    reset_remember_password: "Я помню пароль",
    reset_lost_everything_warning:
      "Без пароля или кода восстановления Aster не может разблокировать ваши ключи шифрования. При сбросе создаются новые ключи, и уже имеющаяся почта станет нечитаемой, если позже вы не найдёте прежний пароль или код восстановления.",
    reset_lost_everything_confirm:
      "Я понимаю, что имеющаяся почта станет нечитаемой",
    reset_lost_everything_confirm_required:
      "Чтобы выполнить сброс без пароля, подтвердите, что понимаете: имеющаяся почта станет нечитаемой.",
    reset_current_password_optional: "Текущий пароль (необязательно)",
    reset_current_password_hint:
      "Если вы помните текущий пароль, введите его здесь, и прежняя почта будет доступна сразу после входа. Если оставить поле пустым, прежнюю почту можно будет разблокировать позже с помощью кода восстановления.",
    reset_unlocking_earlier_mail: "Разблокировка прежней почты...",
    reset_use_recovery_code: "Использовать код восстановления",
    reset_new_codes_desc:
      "Сохраните эти коды в надежном месте. Старые коды тоже сохраните: один из них может разблокировать вашу прежнюю почту после входа.",
    reset_invalid_or_expired:
      "Эта ссылка для сброса недействительна или истекла. Запросите новую.",
    request_new_reset_link: "Запросить новую ссылку для сброса",
    set_new_password: "Установить новый пароль",
    resetting_password: "Сброс пароля...",
    enter_recovery_code: "Введите код восстановления",
    enter_recovery_code_desc:
      "Введите один из кодов восстановления, сохранённых при создании аккаунта.",
    create_new_password: "Создать новый пароль",
    choose_strong_password: "Выберите надёжный пароль для вашего аккаунта",
    recovering_your_account: "Восстановление вашего аккаунта",
    please_dont_close:
      "Не закрывайте это окно, пока Aster восстанавливает ваш аккаунт.",
    save_new_recovery_codes: "Сохраните новые коды восстановления",
    old_codes_invalidated:
      "Старые коды восстановления больше не работают. Сохраните новый набор в надёжном месте, прежде чем закрыть это окно.",
    n_recovery_codes: "{{count}} кодов восстановления",
    recovery_code_already_used:
      "Этот код уже использован. Каждый код работает один раз, поэтому введите другой код из сохраненного списка.",
    recovery_code_replaced:
      "Этот код из старого набора, который вы заменили. Введите код из последнего сохраненного списка.",
    try_another_way: "Другой способ",
    recovery_email_label: "Адрес Aster",
    recovery_domain_hint: "Выберите домен вашего аккаунта.",
    recovery_code_label: "Код восстановления",
    recovery_code_hint:
      "Каждый код работает один раз. Коды выглядят так: ASTER-XXXX-XXXX-XXXX-XXXX.",
    change_account: "Указать другой адрес",
    change_account_desc: "Восстановите другой аккаунт Aster.",
    support_step_title: "Связаться с поддержкой",
    support_step_desc:
      "Aster не может прочитать ваши зашифрованные данные, поэтому никто не откроет их без кода восстановления или резервного адреса. Поддержка проверит аккаунт и подскажет, что делать дальше.",
    support_email_action: "Написать в поддержку",
    support_help_center: "Открыть центр помощи",
    other_ways_title: "Выберите способ восстановления",
    other_ways_desc: "Выберите, как вернуть доступ к аккаунту.",
    other_way_code_title: "Использовать код восстановления",
    other_way_code_desc: "Введите один из сохраненных кодов.",
    other_way_email_title: "Сбросить через резервный адрес",
    other_way_email_desc:
      "Aster отправляет ссылку на ваш резервный адрес, чтобы вы могли выбрать новый пароль.",
    other_way_none_title: "У меня нет ничего из этого",
    other_way_none_desc:
      "Свяжитесь с поддержкой, и мы подскажем, что делать дальше.",
    reset_account_title: "Сбросить через резервный адрес",
    reset_account_desc:
      "Aster отправляет ссылку на ваш резервный адрес. Откройте ее, чтобы выбрать новый пароль. Ваша прежняя почта остается зашифрованной, пока вы не разблокируете ее с помощью кода восстановления или предыдущего пароля.",
    send_reset_link: "Отправить ссылку для сброса",
    print_codes: "Печать",
    codes_copied: "Коды скопированы.",
    i_saved_these_codes: "Я сохранил эти коды",
    recovered_account_address:
      "Адрес вашего аккаунта: {{address}}. Используйте этот адрес для входа.",
    review_security_title: "Проверьте безопасность",
    review_security_desc: "Пароль изменен, аккаунт восстановлен.",
    review_devices_signed_out: "Другие устройства вышли из аккаунта.",
    review_two_step_off: "Двухэтапная аутентификация отключена.",
    review_turn_on: "Включить",
    review_recovery_email_kept: "Резервный адрес по-прежнему указан.",
    review_no_recovery_email: "Резервный адрес не указан.",
    review_add: "Добавить",
    recovery_previous_password_placeholder: "Введите прежний пароль",
    recovery_previous_password_body:
      "Ваши ключи шифрования всё ещё защищены паролем, который вы использовали до этого сброса. Чтобы ваша почта оставалась читаемой, введите этот прежний пароль. Ключи останутся прежними, и теперь их будет защищать новый пароль.",
    recovery_previous_password_required:
      "Введите прежний пароль или выберите «Не помню».",
    recovery_previous_password_incorrect:
      "Этот пароль не разблокирует ваши ключи шифрования. Проверьте его и повторите попытку.",
    recovery_previous_password_forgot: "Не помню",
    recovery_previous_password_use: "Ввести прежний пароль",
    recovery_previous_password_skipped_warning:
      "Пароль будет сброшен, а ключи шифрования сохранятся, но останутся заблокированными прежним паролем. Почту нельзя будет прочитать, пока вы не введёте этот пароль в баннере «Восстановить данные».",
    review_keys_left_locked:
      "Ключи шифрования сохранены, но всё ещё заблокированы прежним паролем. Чтобы читать почту, выберите «Восстановить данные» в баннере и введите этот пароль.",
    review_codes_left: "Осталось кодов восстановления: {{count}}.",
    review_codes_left_one: "Остался {{count}} код восстановления.",
    review_codes_left_few: "Осталось {{count}} кода восстановления.",
    review_codes_left_many: "Осталось {{count}} кодов восстановления.",
    review_codes_left_other: "Осталось {{count}} кода восстановления.",
    import_mail_step_title: "Возьмите почту с собой",
    import_mail_step_desc:
      "Перенесите сообщения из другого аккаунта в Aster. Загружаемые файлы шифруются на вашем устройстве, а почту из подключенного аккаунта шифруют серверы Aster перед сохранением.",
    import_mail_skip: "Начать с пустого ящика",
    import_mail_privacy_note: "Импортировать можно и позже в настройках.",
    password_reset_successful: "Ваш пароль сброшен",
    account_recovered_sign_in:
      "Войдите с новым паролем. После входа вы можете разблокировать прежнюю почту с помощью кода восстановления или предыдущего пароля.",
    check_your_inbox: "Проверьте входящие",
    generating_encryption_keys: "Генерация ключей шифрования...",
    creating_identity_keypair: "Создание пары ключей идентификации...",
    creating_signed_prekey: "Создание подписанного предварительного ключа...",
    generating_recovery_codes: "Генерация кодов восстановления...",
    encrypting_key_vault: "Шифрование хранилища ключей...",
    creating_recovery_backup: "Создание резервной копии для восстановления...",
    preparing_pgp_key: "Подготовка ключа PGP...",
    creating_your_account: "Создание вашего аккаунта...",
    setup_taking_longer:
      "Это занимает больше времени, чем обычно. Не закрывайте эту страницу, пока настройка аккаунта не завершится.",
    by_continuing: "Продолжая, вы соглашаетесь с нашими",
    copyright: "© {{year}} Aster Communications Inc.",
    display_name_optional: "Отображаемое имя (необязательно)",
    compare_all_features: "Сравнить все функции",
    encryption_keys_local:
      "Ваши закрытые ключи шифруются вашим паролем на этом устройстве перед сохранением, поэтому Aster не может их прочитать.",
    optional_backup_email_desc:
      "Добавьте резервный адрес электронной почты от другого провайдера. Это необязательно, но рекомендуется для восстановления аккаунта.",
    verification_email_sent_to_desc:
      "Мы отправили ссылку для подтверждения на {{email}}. Нажмите на ссылку для подтверждения.",
    waiting_for_verification: "Ожидание подтверждения...",
    resend_verification_email: "Отправить письмо повторно",
    resend_in_seconds: "Отправить повторно через {{seconds}}с",
    skip_verification: "Пропустить подтверждение",
    recovery_email_required_notice:
      "Адрес для восстановления обязателен для защиты от спама.",
    abuse_flagged_message:
      "Система безопасности пока приостановила новые регистрации из этой сети. Если вы считаете, что это ошибка, напишите на hello@aster.me.",
    abuse_blocked_device:
      "С этого устройства уже создано максимальное количество аккаунтов Aster. Если это ошибка, напишите на hello@aster.me и укажите код обращения.",
    abuse_blocked_network:
      "Наша система безопасности временно приостановила новые регистрации из этой сети. Попробуйте позже, переключитесь на другую сеть или отключите VPN. Если вы считаете, что это ошибка, напишите на hello@aster.me.",
    abuse_blocked_proof:
      "Браузер не завершил проверку безопасности. Обновите приложение или перезагрузите страницу и попробуйте снова. Если это повторяется, напишите на hello@aster.me.",
    abuse_blocked_risk:
      "Нашей системе безопасности не удалось проверить эту регистрацию. Чтобы её рассмотрели, напишите на hello@aster.me и укажите код обращения.",
    abuse_block_reference: "Код обращения: {{reference}}",
    install_limit_title: "Вы достигли лимита аккаунтов на этом устройстве",
    install_limit_body:
      "На каждом устройстве можно создать определенное число бесплатных аккаунтов, и на этом устройстве лимит исчерпан. Чтобы продолжить, войдите в существующий аккаунт или улучшите тариф одного из своих аккаунтов, чтобы добавить новые.",
    install_limit_sign_in: "Войти",
    install_limit_upgrade: "Улучшить",
    setup_address_title: "Выберите адрес",
    setup_address_available: "Этот адрес свободен",
    setup_address_taken: "Этот адрес занят",
    setup_alias_available: "Этот псевдоним свободен",
    setup_alias_taken: "Этот псевдоним занят",
    setup_name_label: "Отображаемое имя",
    setup_source_title: "Импортировать старую почту?",
    setup_source_question: "Вы можете перенести свою старую почту в Aster.",
    setup_source_other: "Другое",
    setup_source_new: "Хочу начать с чистого листа",
    setup_source_old_placeholder: "name@example.com",
    setup_source_old_address: "Ваш прежний адрес эл. почты",
    setup_source_private: "Это проверяется на вашем устройстве.",
    setup_guide_skip: "Я знаю, что делать",
    setup_guide_show: "Показать, как это сделать",
    setup_guide_open: "Открыть {{provider}}",
    setup_guide_next: "Далее",
    setup_guide_step: "Шаг {{current}} из {{total}}",
    setup_guide_two_title: "Включите двухэтапную аутентификацию",
    setup_guide_two_body: "Google требует её, прежде чем разрешить Aster скопировать вашу почту. Если она уже включена, выберите «Далее».",
    setup_guide_sign_in: "Войдите в {{provider}}",
    setup_guide_two_select: "Выберите «Включить двухэтапную аутентификацию»",
    setup_guide_two_return: "Выполните указания и вернитесь сюда",
    setup_guide_code_title: "Получите код в {{provider}}",
    setup_guide_code_body: "Этот код называется паролем приложения. С ним Aster скопирует вашу почту без вашего настоящего пароля.",
    setup_guide_gmail_create: "Введите Aster в качестве названия приложения и выберите «Создать»",
    setup_guide_yahoo_create: "В разделе «Внешние подключения» выберите «Создать пароль приложения»",
    setup_guide_yahoo_generate: "Введите Aster и выберите «Создать пароль»",
    setup_guide_icloud_open: "Выберите «Пароли приложений»",
    setup_guide_icloud_generate: "Выберите «Создать пароль приложения» и введите Aster",
    setup_guide_copy: "Скопируйте код",
    setup_guide_example: "Он выглядит так: «{{example}}»",
    setup_guide_missing: "Не можете найти? Возможно, ваш аккаунт не поддерживает пароли приложений. Вместо этого можно использовать файл с почтой.",
    setup_guide_export_title: "Скачайте почту из {{provider}}",
    setup_guide_export_body: "Для этого шага нужен компьютер.",
    setup_guide_proton_get: "Скачайте инструмент экспорта Proton Mail и откройте его",
    setup_guide_proton_run: "Войдите, введите B и нажмите Enter, затем введите yes и нажмите Enter",
    setup_guide_proton_files: "Когда экспорт завершится, импортируйте файлы EML в Aster на этом компьютере",
    setup_guide_proton_button: "Скачать инструмент",
    setup_guide_other_find: "В настройках старой почты найдите «Экспорт» или «Скачать»",
    setup_guide_other_format: "Если можно выбрать формат, выберите MBOX или EML",
    setup_guide_other_choose: "Когда загрузка завершится, выберите файл здесь",
    setup_guide_outlook_body: "Войдите в Microsoft и выберите «Принять». Aster скопирует ваши старые письма.",
    setup_bring_title: "Перенесите старую почту",
    setup_bring_old_provider: "прежний провайдер",
    setup_bring_sign_in: "Войти через {{provider}}",
    setup_bring_sign_in_body: "Скопируйте старые письма из {{provider}} в Aster.",
    setup_bring_file: "Выбрать файл с почтой",
    setup_bring_file_body: "Загрузите экспорт почты (файл MBOX или EML) из {{provider}}.",
    setup_bring_started: "Импорт начался. Он будет идти в фоновом режиме.",
    setup_bring_storage: "У вас {{total}} ГБ почты. Сначала переносятся 10 ГБ самых новых писем. Перейдите на другой тариф, чтобы перенести остальные {{rest}} ГБ.",
    setup_bring_see_plans: "Посмотреть тарифы",
    setup_bring_not_now: "Не сейчас",
    setup_bring_change: "Выбрать другого провайдера",
    setup_import_progress: "Импортировано {{done}} из {{total}} писем",
    setup_bring_email: "Ваш адрес {{provider}}",
    setup_bring_password_hint: "Обычный пароль здесь не подойдет.",
    setup_bring_connect: "Подключить {{provider}}",
    setup_bring_limit:
      "Ваш план не включает еще один подключенный аккаунт. Вместо этого можно выбрать файл с почтой.",
    setup_bring_sign_in_failed: "Не удалось подключить аккаунт. Повторите попытку.",
    setup_bring_password_refused:
      "Этот пароль не принят. Создайте пароль приложения и вставьте его сюда.",
    setup_bring_failed: "Не удалось подключиться. Проверьте адрес и пароль приложения и попробуйте еще раз.",
    setup_bring_popup: "Браузер заблокировал окно входа. Разрешите всплывающие окна и попробуйте еще раз.",
    setup_import_starting: "Импорт запускается",
    setup_import_done: "Импорт завершён",
    setup_mode_title: "Какую почту перенести из {{provider}}?",
    setup_mode_all: "Всю почту",
    setup_mode_all_tip: "Старые письма и все новые.",
    setup_mode_new: "Только новую почту",
    setup_mode_new_tip: "Письма, которые придут с этого момента.",
    setup_mode_done: "{{provider}}: подключено",
    setup_import_failed: "Импорт остановлен. Подключитесь снова, чтобы перезапустить его.",
    setup_mail_title: "Настройте почту",
    setup_stage_keys: "Создаём ключи шифрования",
    setup_stage_lock: "Защищаем ваши ключи вашим паролем",
    setup_stage_inbox: "Настраиваем почтовый ящик",
    setup_mail_subtitle: "Это рекомендуемые настройки. Измените любые из них.",
    setup_mail_images: "Блокировать внешние изображения",
    setup_mail_images_tip: "Отправители не узнают, когда вы открываете письмо.",
    setup_mail_notify: "Уведомления",
    setup_mail_notify_tip: "Узнавайте о новых письмах.",
    setup_mail_conversation: "Режим цепочек",
    setup_mail_conversation_tip: "Ответы объединяются с первым письмом.",
    setup_mail_undo: "Отмена отправки",
    setup_mail_undo_tip: "Исправьте ошибку после отправки.",
    setup_mail_seconds: "{{count}} с",
    setup_mail_signature: "Подпись",
    setup_mail_signature_tip: "Добавьте подпись в конце каждого отправляемого письма.",
    setup_mail_two_factor: "Двухэтапный вход",
    setup_mail_two_factor_tip: "Запрашивает код при входе.",
    setup_mail_two_factor_now: "Настроить сейчас",
    setup_alias_title: "Ваши псевдонимы",
    setup_alias_count: "Использовано {{used}} из {{limit}}",
    setup_alias_help: "Псевдоним — это отдельный адрес для магазинов и сайтов.",
    setup_alias_own: "Создать свой",
    setup_alias_remove_failed: "Не удалось удалить псевдоним. Удалите его позже в настройках.",
    setup_mail_later: "Это можно изменить в настройках в любое время.",
    setup_mail_continue: "Использовать эти настройки",
    onboarding_address_label: "Ваш адрес Aster",
    onboarding_address_subtitle:
      "Выберите адрес. Один аккаунт Aster для всех сервисов Aster.",
    install_limit_sign_in_desc: "Используйте аккаунт, который у вас уже есть.",
    install_limit_upgrade_desc:
      "Платные тарифы позволяют создать больше аккаунтов на этом устройстве. Войдите и выберите тариф.",
    sign_up_temporarily_unavailable:
      "Регистрация временно недоступна. Попробуйте снова через несколько минут.",
    account_created_sign_in_pending:
      "Ваш аккаунт готов, но вы ещё не вошли. Сохраните коды восстановления, затем продолжите, чтобы войти.",
    contact_support: "связаться с поддержкой",
    recovery_email_verified: "Адрес для восстановления подтверждён",
    verification_failed: "Не удалось подтвердить адрес электронной почты.",
    go_to_inbox: "Перейти к входящим",
    end_to_end_encrypted: "Сквозное шифрование",
    recovery_email_verified_desc:
      "Ваш адрес для восстановления подтверждён и привязан к аккаунту.",
    verification_failed_desc:
      "Срок действия ссылки истёк, или она больше недействительна. Отправьте новое письмо для подтверждения из настроек учётной записи.",
    browser_login_title: "Войти через браузер",
    browser_login_desc:
      "Откройте Aster Mail в браузере, перейдите в настройки и введите этот код, чтобы связать телефон.",
    browser_login_expires_in: "Истекает через ",
    browser_login_generate_new: "Создать новый код",
    browser_login_sign_in_password: "Войти с паролем",
    log_in: "Войти",
    welcome_subtitle:
      "Современная почта, зашифрованная для вас и нечитаемая для остальных.",
    backup_email_placeholder: "backup@email.com",
    close_this_tab: "Закрыть эту вкладку",
    device_code_copy: "Скопировать код",
    device_code_expired: "Срок действия этого кода истёк.",
    device_code_expired_description:
      "Срок действия этого кода истёк. Получите новый код в десктопном приложении.",
    device_code_expires_in: "Истекает через",
    device_code_get_new: "Получить новый код",
    device_code_for_account:
      "Чтобы войти в {{email}}, подтвердите этот код из этого аккаунта. Если подтвердить его из другого аккаунта, вы войдете в тот другой аккаунт.",
    device_code_any_account:
      "С этим кодом вы войдете в тот аккаунт, из которого его подтвердите.",
    device_code_instruction:
      "Введите этот код на app.astermail.org/link-device, чтобы привязать аккаунт.",
    device_code_open_browser: "Открыть браузер",
    device_code_title: "Привязать это устройство",
    device_code_waiting: "Ожидание подтверждения",
    email_copied: "Адрес скопирован",
    last_updated: "Последнее обновление: {{date}}",
    link_device_cancel: "Отмена",
    link_device_code_placeholder: "XXXX-XXXX",
    link_device_confirm_button: "Привязать устройство",
    link_device_confirm_prompt:
      "Хотите привязать это устройство к своему аккаунту?",
    link_device_confirming: "Привязка устройства...",
    link_device_desktop: "Новое устройство",
    link_device_extension: "Расширение браузера",
    link_device_extension_grant_notice:
      "Привязка даёт Aster Companion на устройстве {{device}} доступ к адресам и псевдонимам {{email}}, чтобы он мог подставлять их на сайтах и создавать новые псевдонимы.",
    device_fingerprint: "Отпечаток устройства",
    device_fingerprint_copy: "Скопировать отпечаток устройства",
    link_device_grant_notice:
      "Привязка даёт приложению на устройстве {{device}} полный доступ к {{email}}, включая вашу почту и ключи шифрования.",
    link_device_own_device_warning:
      "Продолжайте, только если вы сами начали привязку в приложении Aster на своём устройстве. Если этот код вам дал кто-то другой, не привязывайте устройство.",
    link_device_fingerprint_enter:
      "Введите отпечаток устройства, показанный в приложении, которое вы привязываете. В некоторых приложениях он называется кодом подтверждения.",
    link_device_fingerprint_placeholder: "XXXX XXXX XXXX XXXX XXXX",
    link_device_fingerprint_mismatch:
      "Это не совпадает с устройством для этого кода привязки. Сравните каждый символ с приложением, которое вы привязываете, и повторите попытку. Если совпадения по-прежнему нет, не привязывайте устройство.",
    link_device_fingerprint_link_mismatch:
      "Ссылка, открывшая эту страницу, относится к другому устройству, а не к устройству с этим кодом привязки, поэтому привязать устройство здесь нельзя. Получите новый код в приложении, которое вы привязываете, и повторите попытку.",
    link_device_update_required:
      "Обновите Aster на подключаемом устройстве и повторите попытку.",
    link_device_update_desktop:
      "Если приложение его не показывает, выберите в приложении «Проверить это устройство». Если такого пункта нет, обновите приложение и повторите попытку.",
    device_code_fingerprint_required_hint:
      "Браузер запрашивает этот отпечаток устройства, прежде чем привязать устройство.",
    device_code_verify_toggle: "Проверить это устройство",
    link_device_fingerprint_hint:
      "Введите код проверки, который показывает новое устройство. В приложении для компьютера выберите «Проверить это устройство», чтобы его увидеть.",
    link_device_fingerprint_incomplete:
      "Чтобы привязать устройство, введите полный код проверки с нового устройства.",
    device_code_fingerprint_hint:
      "Чтобы привязать это устройство, введите этот код на устройстве, на котором вы уже вошли в аккаунт.",
    link_device_change_account: "Сменить аккаунт",
    link_device_choose_account: "Выберите аккаунт",
    link_device_choose_account_description: "Чтобы привязать новое устройство",
    link_device_choose_account_note:
      "Ваши ключи шифрования остаются зашифрованными при передаче между вашими устройствами.",
    link_device_use_another_account: "Использовать другой аккаунт",
    link_device_use_this_account: "Использовать этот аккаунт",
    link_device_other_accounts: "Перейти в другой аккаунт",
    link_device_enter_code:
      "Введите код привязки, показанный в приложении, которое вы привязываете.",
    link_device_expired_code:
      "Срок действия кода истёк или он не совпал. Используйте актуальный код из приложения, которое вы привязываете.",
    link_device_failed:
      "Не удалось привязать устройство. Начните заново и повторите попытку. Ваш аккаунт не изменился.",
    link_device_invalid_code:
      "Код привязки состоит из 8 символов. Проверьте код и попробуйте снова.",
    hub_accounts_or_password: "Или войдите с паролем",
    hub_account_password_required: "Требуется пароль",
    hub_account_link_failed:
      "Чтобы продолжить с этим аккаунтом, введите его пароль.",
    link_device_success: "Устройство привязано",
    link_device_success_description:
      "Ваше устройство теперь привязано. Можете закрыть эту вкладку.",
    link_device_title: "Привязать устройство",
    link_keys_locked_title: "Связка ключей заблокирована",
    link_keys_locked_description:
      "Aster Mail хранит ключи этого устройства в системной связке ключей и не может её открыть. Разблокируйте связку ключей и повторите попытку.",
    link_device_again: "Привязать это устройство снова",
    link_keys_no_keyring_title: "Связка ключей недоступна",
    link_keys_no_keyring_description:
      "Aster Mail нужна системная связка ключей, чтобы защитить ключи этого устройства, но сохранить в неё не удаётся. Убедитесь, что связка ключей настроена и разблокирована, и повторите попытку. В Linux используйте GNOME Keyring, KWallet или KeePassXC с включённым Secret Service.",
    link_keys_failed_title: "Ключи этого устройства не готовы",
    link_keys_failed_description:
      "Aster Mail не может подготовить ключи для привязки этого устройства. Повторите попытку, а если ошибка повторяется, напишите в поддержку и укажите код ниже.",
    link_code_offline_title: "Не удаётся связаться с Aster Mail",
    link_code_offline_description:
      "Этому устройству не удаётся подключиться, чтобы получить код привязки. Проверьте подключение к интернету и повторите попытку.",
    link_code_rate_limited_title: "Слишком много попыток",
    link_code_rate_limited_description: "Подождите минуту и повторите попытку.",
    link_code_failed_title: "Не удаётся получить код привязки",
    link_code_failed_description:
      "Aster Mail сейчас не может создать код для этого устройства. Повторите попытку, а если ошибка повторяется, напишите в поддержку и укажите код ниже.",
    link_device_try_again: "Не получилось. Начните заново и повторите попытку.",
    link_device_verify_button: "Продолжить",
    pair_device_cancel: "Отмена",
    pair_device_failed:
      "Не удалось завершить связывание. Начните заново из десктопного приложения. Ваш аккаунт не изменился.",
    plan_continue_as_free: "Продолжить бесплатно",
    academic_offer_sent:
      "Ссылка для подтверждения отправлена на {{ email }}. После перехода код появится в настройках, в разделе оплаты.",
    academic_offer_headline: "Студент или журналист?",
    academic_offer_subline:
      "Скидка 30% на Star, Nova и Supernova на год. Студенты: укажите университетскую почту, и мы отправим ссылку для подтверждения.",
    academic_offer_cta: "Отправить ссылку",
    academic_offer_not_now: "Не сейчас",
    academic_offer_journalist_link: "Я журналист",
    academic_offer_student_link: "Я студент",
    academic_offer_sent_title: "Проверьте почту",
    academic_offer_continue: "Продолжить",
    academic_offer_j_step1: "Завершите создание аккаунта",
    academic_offer_j_step2:
      "Напишите на hello@aster.me, приложив пресс-карту, страницу редакции или ссылки на публикации",
    academic_offer_j_step3:
      "Ваш код на 30% появится в настройках, в разделе оплаты",
    plan_footer_reassurance:
      "Все тарифы включают шифрование с нулевым доступом, без рекламы и с 30-дневной гарантией возврата денег. Можно изменить или отменить в любое время.",
    plan_duo_description:
      "Общее зашифрованное хранилище и один счёт для двух человек.",
    plan_family_description:
      "Общее зашифрованное хранилище и один счёт для шести человек.",
    plan_starter_description:
      "Больше хранилища и псевдонимов для повседневных личных задач.",
    plan_pro_description:
      "Просторное хранилище и псевдонимы для опытных пользователей.",
    plan_loading: "Загрузка тарифов...",
    plan_nova_description:
      "Больше хранилища, пользовательские домены и неограниченные псевдонимы.",
    plan_recommended: "Рекомендуется",
    plan_select: "Выбрать",
    plan_selection_subtitle:
      "Выберите подходящий тарифный план. Можно изменить или отменить в любое время.",
    plan_selection_title: "Выберите тарифный план",
    plan_star_description:
      "Больше места, больше псевдонимов и до 5 собственных доменов.",
    plan_supernova_description:
      "Максимальное хранилище, безлимитный функционал и персональная поддержка.",
    plan_view_full_features: "Посмотреть полный список функций",
    passkey_sign_in: "Войти с ключом доступа",
    trust_this_device_30_days: "Доверять этому устройству 30 дней",
    use_another_method: "Использовать другой способ верификации",
    username_taken_during_signup:
      "Этот адрес заняли, пока вы регистрировались. Выберите другое имя пользователя, чтобы продолжить.",
    username_check_rate_limited:
      "Вы проверили слишком много адресов. Повторите попытку позже.",
    username_in_use: "Это имя пользователя уже занято. Попробуйте другое.",
    verification_success_desc:
      "Ваш резервный адрес электронной почты подтверждён. Можете закрыть эту вкладку и вернуться в другое окно.",
    verification_success_title: "Почта подтверждена",
    webauthn_not_supported:
      "Этот браузер не поддерживает ключи безопасности. Попробуйте другой браузер или войдите с паролем.",
    remove_photo: "Удалить фото",
    captcha_load_failed:
      "Не удалось загрузить проверку безопасности. Проверьте подключение или блокировщик контента и повторите попытку.",
    academic_verified_signin_note:
      "Статус студента подтверждён. Войдите, и скидка 30 % применится при оплате.",
    academic_failed_signin_note:
      "Эта ссылка для подтверждения истекла или уже использована. Войдите и запросите новую в настройках оплаты.",
    link_device_upgrade_required_toast:
      "Для подключения устройства Bridge нужен тариф Star или выше. Перейдите на более высокий тариф, чтобы продолжить.",
    link_device_upgrade_title:
      "Повысьте тариф, чтобы подключить это устройство",
    link_device_upgrade_description:
      "Для подключения настольного Bridge к аккаунту нужен тариф Star или выше. Выберите тариф ниже, и устройство подключится сразу после оплаты.",
    link_device_already_linked:
      "Это устройство уже подключено к другому аккаунту. Сначала отключите его там и повторите попытку.",
    link_device_rate_limited:
      "Слишком много попыток. Подождите около минуты и повторите.",
    link_device_account_suspended:
      "Аккаунт заблокирован, поэтому сейчас нельзя подключать новые устройства. Обратитесь в поддержку.",
    link_device_step_up_canceled:
      "Вы закрыли проверку личности, поэтому устройство ещё не привязано. Чтобы привязать его, снова выберите «Привязать устройство».",
    plan_academic_discount_note:
      "Скидка 30 % применится при оплате автоматически, как только вы подтвердите адрес почты.",
    plan_referral_discount_note:
      "Реферальная скидка применяется при оплате автоматически.",
    plan_referral_discount_percent_note:
      "Реферальная скидка {{percent}} % уже учтена ниже.",
    academic_verified_title: "Вы подтверждены",
    academic_verified_body:
      "Студенческая скидка 30 % подтверждена. Открываем тарифы...",
    academic_verified_continue: "Выберите тариф",
    academic_offer_sending_title: "Отправляем ссылку для подтверждения",
    academic_offer_sending_body:
      "Отправляем ссылку для подтверждения скидки 30 % на {{ email }}.",
    offer_welcome_badge_student: "Скидка 30 % для студентов",
    offer_welcome_badge_journalist: "Скидка 30 % для журналистов",
    offer_welcome_headline: "Получите скидку 30 %",
    offer_welcome_subline_student:
      "Создайте бесплатный аккаунт и подтвердите студенческую почту, чтобы получить скидку 30 % на любой платный тариф на 12 месяцев.",
    offer_welcome_subline_journalist:
      "Создайте бесплатный аккаунт и подтвердите журналистскую аккредитацию, чтобы получить скидку 30 % на любой платный тариф на 12 месяцев.",
  },
  passkeys: {
    window_prompt_title: "Продолжить в новом окне",
    window_prompt_message:
      "Этот браузер не может использовать ваш ключ доступа на этой странице. Чтобы завершить, продолжите в окне Aster Mail на app.astermail.org.",
    relay_title: "Подтвердите с помощью ключа доступа",
    relay_body:
      "{{app}} просит подтвердить действие ключом доступа или ключом безопасности. Продолжайте, только если вы начали это действие в {{app}}.",
    relay_unavailable:
      "Чтобы использовать ключ доступа, откройте это окно из приложения Aster. Это окно можно закрыть.",
    relay_done: "Это окно можно закрыть.",
    passkey_setup_cancelled: "Настройка passkey отменена.",
    security_key_not_found:
      "Аутентификация отменена, или на этом устройстве нет доступного аутентификатора.",
    no_platform_authenticator:
      "Windows Hello не настроен на этом устройстве. Перейдите в Параметры Windows > Учетные записи > Параметры входа, чтобы добавить PIN-код, отпечаток пальца или распознавание лица.",
    saved_to_password_manager:
      "Passkey сохранён в вашем менеджере паролей. Чтобы вместо этого использовать Windows Hello, закройте диалог менеджера паролей, когда он появится.",
    passkey_hint:
      "Использует Windows Hello, Face ID или Touch ID. Если откроется менеджер паролей, можно сохранить его там или приостановить расширение, чтобы использовать Windows Hello напрямую.",
    security_key_hint:
      "Добавляет второй фактор с помощью Windows Hello, YubiKey или менеджера паролей.",
    section_title: "Ключи доступа и ключи безопасности",
    section_description:
      "Ключи доступа позволяют входить быстро и безопасно с помощью биометрии или PIN-кода устройства. Ключи безопасности используют аутентификатор устройства как второй фактор.",
    add_passkey: "Добавить ключ доступа",
    add_security_key: "Добавить ключ безопасности",
    no_passkeys: "Ключи доступа и ключи безопасности не зарегистрированы",
    passkey_badge: "Ключ доступа",
    security_key_badge: "Ключ безопасности",
    registered: "Добавлен",
    last_used: "Последнее использование",
    never_used: "Ни разу не использовался",
    remove: "Убрать",
    delete_passkey_title: "Удалить passkey?",
    delete_passkey_description:
      '"{{name}}" будет удалён из вашего аккаунта. Вы больше не сможете входить с его помощью.',
    delete_security_key_title: "Удалить ключ безопасности?",
    other_devices_signed_out:
      "Aster завершил сеансы на других ваших устройствах. Чтобы снова ими пользоваться, войдите и подтвердите вход ключом безопасности.",
    remove_last_key_step_up_title: "Удалить последний ключ безопасности?",
    remove_last_key_step_up_description:
      "Это последний второй фактор в вашей учетной записи. Чтобы удалить его, введите пароль.",
    delete_security_key_description:
      '"{{name}}" будет удалён из вашего аккаунта. Он больше не будет работать как второй фактор.',
    removed: "Ключ доступа удалён",
    register_success: "Ключ доступа зарегистрирован",
    registering: "Регистрация…",
    not_supported:
      "Ваш браузер не поддерживает ключи доступа. Попробуйте современный браузер, например Chrome, Safari или Firefox.",
    sign_in_with_passkey: "Войти с ключом доступа",
    authenticating: "Проверка…",
    vault_needs_password:
      "Введите пароль, чтобы расшифровать хранилище в первый раз.",
    unnamed_passkey: "Ключ доступа",
    unnamed_security_key: "Ключ безопасности",
    rename: "Переименовать",
    rename_saved: "Имя обновлено",
    rename_unavailable:
      "Имя не изменено, потому что переименование сейчас недоступно. Повторите попытку позже.",
    name_not_saved:
      "Ключ добавлен, но его имя не сохранено. Вы сможете задать имя позже, когда переименование станет доступно.",
  },
  errors: {
    sending_limited: "Отправка ограничена",
    sending_limited_body:
      "Мы ограничили отправку из этого аккаунта, пока проверяем необычную активность. Вы по-прежнему можете читать, искать и экспортировать всю свою почту.",
    sending_limited_body_verify:
      "Мы ограничили отправку из этого аккаунта, пока проверяем необычную активность. Вы по-прежнему можете читать, искать и экспортировать всю свою почту. Переход на платный план подтверждает ваш аккаунт и снова включает отправку.",
    sending_limited_verify_action: "Улучшить план для подтверждения",
    alias_removed_for_safety: "Удалён в целях безопасности",
    alias_removed_for_safety_body:
      "Этот псевдоним удалён, потому что его, судя по всему, можно было использовать, чтобы выдавать себя за другого человека.",
    alias_sending_disabled:
      "Отправка с этого псевдонима отключена. Чтобы отправлять с него письма, сначала включите отправку.",
    auth_salt_collision:
      "Вход остановлен, потому что сервер отправил небезопасное значение, поэтому ничего не было разблокировано. Свяжитесь с поддержкой, прежде чем повторить попытку.",
    legacy_login_salt_new_device:
      "Чтобы завершить обновление безопасности аккаунта, войдите на устройстве, на котором вы уже пользовались Aster. Если это невозможно, сбросьте пароль с помощью ключа восстановления.",
    upload_too_large:
      "Загрузка слишком велика. Чтобы продолжить, удалите файл или уменьшите его размер и повторите попытку.",
    failed_remove_reaction: "Не удалось удалить реакцию. Попробуйте ещё раз.",
    cannot_react_own_message: "Нельзя поставить реакцию на своё сообщение.",
    cannot_react_draft:
      "Нельзя поставить реакцию на черновик или запланированное сообщение.",
    cannot_react_spam_or_trash:
      "Нельзя ставить реакции на сообщения в Спаме или Корзине.",
    cannot_react_reply_to:
      "Нельзя поставить реакцию на сообщение с адресом для ответа.",
    cannot_react_too_many_recipients:
      "Нельзя поставить реакцию на сообщение с более чем 20 получателями.",
    cannot_react_bcc:
      "Нельзя поставить реакцию на сообщение, полученное в скрытой копии.",
    cannot_react_too_many_emojis:
      "У этого сообщения уже максимальное число реакций.",
    cannot_react_limit:
      "К сообщению можно добавить не больше двух реакций. Чтобы добавить другую, удалите одну из своих.",
    cannot_react_no_recipient:
      "У этого сообщения нет отправителя, которому можно отправить реакцию.",
    cannot_react_require_encryption:
      "Пока включен параметр «Требовать шифрование», вы не можете реагировать на сообщения от людей вне Aster.",
    failed_send_reaction: "Не удалось отправить реакцию. Попробуйте снова.",
    reactions_disabled: "Реакции отключены в ваших настройках.",
    pending_email_verification:
      "Проверьте почту и перейдите по ссылке подтверждения, чтобы активировать этот аккаунт.",
    generic: "Что-то пошло не так. Попробуйте снова.",
    network:
      "Не удалось связаться с сервером. Проверьте подключение и попробуйте снова.",
    unauthorized:
      "У вас нет прав на это действие. Если вы считаете, что это ошибка, обратитесь к администратору.",
    not_found: "Не удалось это найти. Возможно, это перемещено или удалено.",
    validation: "Проверьте выделенные поля и попробуйте снова.",
    server:
      "На нашей стороне что-то пошло не так. Попробуйте снова чуть позже.",
    timeout:
      "Время ожидания запроса истекло. Проверьте подключение и попробуйте снова.",
    rate_limit:
      "Вы делаете это слишком часто. Подождите немного и попробуйте снова.",
    invalid_credentials:
      "Неверный адрес электронной почты или пароль. Попробуйте снова или сбросьте пароль на astermail.org/reset.",
    invalid_credentials_new_domain:
      "Неверный адрес эл. почты или пароль. Если вы ещё не перешли на @aster.me, войдите с адресом @astermail.org или @aster.cx.",
    session_expired: "Этот сеанс завершён. Войдите снова в целях безопасности.",
    try_again: "Попробуйте снова.",
    sign_in_domain_unsupported:
      "Войдите с адресом astermail.org или aster.cx, с которым вы регистрировались. Адреса на вашем домене ведут в тот же аккаунт.",
    sign_in_domain_unsupported_new_domain:
      "Войдите с адресом aster.me, astermail.org или aster.cx, с которым вы регистрировались. Адреса на вашем домене ведут в тот же аккаунт.",
    invalid_username: "Введите имя пользователя длиной от 3 до 40 символов.",
    enter_password: "Чтобы продолжить, введите пароль.",
    password_too_long:
      "Этот пароль слишком длинный. Используйте более короткий.",
    account_not_found:
      "Учётная запись с таким именем не найдена. Проверьте написание или сбросьте пароль на astermail.org/reset.",
    login_failed:
      "Не удалось войти. Попробуйте снова. Ваш аккаунт не заблокирован.",
    decrypt_failed:
      "Этот пароль не разблокировал ключи на этом устройстве. Попробуйте снова. Если ошибка повторяется, воспользуйтесь кодом восстановления на astermail.org/reset. Данные на сервере не изменились.",
    send_limit_reached:
      "Вы достигли дневного лимита на отправку. Попробуйте снова через {{time}}. Черновик сохранён.",
    ip_blocked:
      "Слишком много неудачных попыток входа. Подождите {{time}} и попробуйте снова. Учётная запись не заблокирована.",
    an_error_occurred: "Что-то пошло не так. Попробуйте снова.",
    failed_to_block_sender:
      "Не удалось заблокировать этого отправителя. Попробуйте снова.",
    failed_to_snooze:
      "Не удалось отложить это письмо. Попробуйте снова. Оно по-прежнему во «Входящих».",
    ghost_alias_not_found:
      "Не удалось найти призрачный псевдоним для этой переписки.",
    failed_to_resolve_ghost_alias:
      "Не удалось загрузить призрачный псевдоним для этой переписки. Попробуйте снова.",
    ghost_alias_rate_limit:
      "Вы использовали все призрачные псевдонимы на этот месяц. Чтобы получить больше, повысьте тариф или дождитесь ежемесячного сброса.",
    ghost_alias_already_exists:
      "Этот ghost-псевдоним уже есть на вашей учётной записи.",
    failed_to_create_ghost_alias:
      "Не удалось сохранить этот призрачный псевдоним. Попробуйте снова. Другие ваши псевдонимы не изменились.",
    ghost_expiry_extend_only:
      "Срок действия призрачного псевдонима можно только продлить, но не сократить.",
    ghost_expiry_update_failed:
      "Не удалось обновить срок действия. Попробуйте снова.",
    failed_to_activate_ghost_mode:
      "Не удалось включить Ghost Mode. Попробуйте снова.",
    wrong_vault_password:
      "Этот пароль не разблокировал ваши ключи на этом устройстве. Попробуйте снова. Если не получается, используйте код восстановления на astermail.org/reset. Ваши данные на сервере не изменились.",
    vault_tampered:
      "Зашифрованные данные на этом устройстве не соответствуют ожиданиям Aster, что может указывать на вмешательство. Чтобы проверить их, откройте Настройки > Конфиденциальность и безопасность. Если предупреждение повторится, напишите на hello@aster.me. Ваши данные на сервере не изменились.",
    vault_version_drift:
      "Aster обновляет ваше зашифрованное хранилище с более ранней версии. Ваши данные в безопасности, и это происходит только один раз.",
    vault_missing_key:
      "Не удалось найти ключ устройства, нужный для чтения этого хранилища. Чтобы снова привязать это устройство, выйдите и снова войдите. Ваши данные на сервере не изменились.",
    wrong_folder_password:
      "Неверный пароль папки. Попробуйте снова. Папка остаётся заблокированной.",
    folder_password_wait:
      "Слишком много попыток ввода пароля папки. Подождите {{time}} и попробуйте снова.",
    wrong_external_account_password:
      "Пароль внешнего аккаунта не подошёл. Проверьте его в Настройках и попробуйте снова. Сохранённое подключение не изменилось.",
    decrypt_wrong_key:
      "На этом устройстве нет нужного ключа для чтения этого письма. Выйдите и снова войдите. Ваше письмо в безопасности на сервере.",
    decrypt_corrupt_ciphertext:
      "Это письмо есть на сервере, но было повреждено при загрузке. Обновите страницу и попробуйте снова. Если ошибка повторяется, напишите на hello@aster.me.",
    decrypt_sender_error:
      "Отправитель зашифровал это письмо в формате, который Aster не может прочитать. Попросите отправить его снова. Остальные письма не затронуты.",
    metadata_undecryptable_change:
      "Это устройство не может открыть данные этого письма, поэтому ваше изменение не сохраняется. Чтобы загрузить ключи заново, выйдите и войдите снова. Письмо на сервере остаётся без изменений.",
    no_unsubscribe_method:
      "Этот отправитель не добавил заголовок отписки. Чтобы отписаться, воспользуйтесь ссылкой в письме или отметьте его как спам.",
    invalid_unsubscribe_address:
      "Адрес для отписки от этого отправителя недействителен. Чтобы отписаться, воспользуйтесь ссылкой в письме.",
    tor_unsupported_platform:
      "Tor недоступен в Aster Mail. Чтобы использовать Tor, откройте Aster Mail в Tor Browser.",
    tor_native_only:
      "Tor недоступен в Aster Mail. Чтобы использовать Tor, откройте Aster Mail в Tor Browser.",
    tor_plugin_missing:
      "Tor недоступен в Aster Mail. Чтобы использовать Tor, откройте Aster Mail в Tor Browser.",
    cdn_relay_misconfigured:
      "Ретранслятор CDN не настроен для этой сборки. Переключитесь на прямое подключение в настройках. Если нужна помощь, напишите на hello@aster.me.",
    device_repair_required:
      "Ключ этого устройства отсутствует. Привяжите устройство заново из настольного приложения. Учётная запись и данные не изменились.",
    device_challenge_mismatch:
      "Проверка подлинности этого устройства не совпала, что может указывать на вмешательство. Повторно привяжите его из десктопного приложения, и если предупреждение появится снова, напишите на hello@aster.me.",
    metadata_migration_stalled:
      "Не удалось завершить обновление локального хранилища после нескольких попыток. Проверьте подключение и перезапустите Aster. Ваша почта на сервере в безопасности.",
    account_already_added:
      "Этот аккаунт уже вошёл в систему на этом устройстве. Переключитесь на него через меню аккаунтов.",
    client_upgrade_required:
      "Чтобы продолжить пользоваться аккаунтом, обновите Aster Mail до последней версии.",
    address_consecutive_dots: "Адрес не может содержать две точки подряд.",
    address_numeric_only: "Адрес не может состоять только из цифр.",
    address_empty: "Введите часть адреса перед символом @.",
    address_invalid_chars:
      "Используйте только буквы, цифры, точки, подчёркивания и дефисы.",
    address_too_long: "Используйте не более 64 символов.",
    address_too_short: "Введите хотя бы один символ.",
    alias_consecutive_dots: "Псевдоним не может содержать две точки подряд.",
    alias_numeric_only: "Имя псевдонима не может состоять только из цифр.",
    alias_empty: "Введите название псевдонима.",
    alias_invalid_chars:
      "Используйте только буквы, цифры, точки, подчёркивания и дефисы.",
    alias_not_available: "Этот псевдоним занят. Попробуйте другой.",
    alias_too_long: "Используйте не более 64 символов.",
    alias_too_short: "Используйте не менее 3 символов.",
    all_emails_rejected:
      "Все письма в этом файле ({{count}}) пропущены, потому что в каждом нет отправителя или текста, поэтому ничего не импортировано. Проверьте исходный экспорт и попробуйте снова.",
    auth_required: "Войдите, чтобы продолжить.",
    authentication_cancelled: "Аутентификация отменена",
    authentication_failed:
      "Не удалось войти. Попробуйте снова. Ваш аккаунт не заблокирован.",
    authentication_failed_webauthn:
      "Не удалось войти с ключом доступа. Попробуйте снова или используйте другой способ проверки.",
    passkey_sign_in_not_found:
      "Вход с ключом доступа был отменён, или для этого аккаунта не найден ключ доступа. Попробуйте снова или используйте другой способ верификации.",
    passkey_sign_in_timed_out:
      "Время входа с ключом доступа истекло. Попробуйте снова и подтвердите вход на устройстве, когда оно попросит.",
    passkey_sign_in_not_supported:
      "Этот браузер не может использовать ключи доступа на этой странице. Попробуйте другой браузер или используйте другой способ верификации.",
    cannot_send_no_keys:
      "Включено обязательное шифрование, а у Aster нет ключа для {{recipients}}. Чтобы отправить письмо, попросите получателей поделиться ключом или отключите обязательное шифрование в Настройках. Черновик сохранён.",
    sender_address_refused:
      "Aster не удалось отправить это сообщение с адреса в поле «От». Чтобы отправить его, выберите другой адрес. Черновик сохранён.",
    cannot_send_no_recipient_keys:
      "Включено обязательное шифрование, а ни у одного из получателей нет сохранённого ключа. Чтобы отправить письмо, попросите их поделиться ключом или отключите обязательное шифрование в Настройках. Черновик сохранён.",
    recipient_keys_unavailable:
      "Для {{recipients}} нет доступного ключа шифрования. Проверьте, что адрес указан верно, и повторите попытку. Черновик сохранён.",
    recipient_not_on_aster:
      "Ни одна учётная запись Aster Mail не использует {{recipients}}. Проверьте написание и повторите попытку. Черновик сохранён.",
    cannot_send_no_recovery_key:
      "Aster пока не может отправить это сообщение: в учётной записи получателя нет ключей для его чтения. Попросите его открыть Aster на любом устройстве или обновить приложение, чтобы обновить ключи, затем повторите попытку. Черновик сохранён.",
    message_password_too_weak:
      "Пароль сообщения слишком слабый, поэтому сообщение не было отправлено. Используйте не менее 12 символов, включая цифру, специальный символ или заглавные и строчные буквы.",
    recipient_key_untrusted:
      "Ключ шифрования получателя изменился, поэтому сообщение не было отправлено. Чтобы отправить его, подтвердите изменение с этим человеком другим способом, затем выберите «Доверять новому ключу».",
    recipient_key_unconfirmed:
      "На этом устройстве не подтвержден ключ шифрования получателя, поэтому сообщение не отправлено. Чтобы отправить его, повторите попытку, сверьте отпечаток с этим человеком другим способом и выберите «Доверять ключу».",
    recipient_handshake_weaker:
      "Ключи шифрования получателя теперь обеспечивают более слабую защиту, чем раньше, поэтому сообщение не было отправлено. Попросите этого человека открыть Aster или обновить приложение, затем повторите попытку.",
    sent_copy_files_pending:
      "Письмо отправлено, но вложений пока нет в папке «Отправленные». Откройте Aster Mail позже, чтобы завершить их сохранение.",
    sent_copy_files_failed:
      "Письмо отправлено, но вложения не удалось сохранить в папке «Отправленные».",
    sent_copy_keys_missing:
      "У вашего аккаунта нет опубликованных ключей шифрования, поэтому копия этого письма в папке «Отправленные» может не открыться на других устройствах.",
    recipient_lane_key_refused:
      "Опубликованный ключ шифрования одного из получателей не прошёл проверку, поэтому сообщение не отправлено. Повторная отправка не сработает, пока получатель не откроет Aster и не опубликует новые ключи. Черновик сохранён.",
    recipient_key_unchecked:
      "Номер безопасности получателя нужно сравнить ещё раз, поэтому сообщение не отправлено. Откройте контакт, выберите номер безопасности и сравните номера. Черновик сохранён.",
    recipient_verification_unreadable:
      "Сохранённую проверку кода безопасности получателя не удаётся прочитать на этом устройстве, поэтому письмо не отправлено. Откройте контакт, выберите код безопасности и удалите проверку. Черновик сохранён.",
    recipient_key_unreadable:
      "Сохранённый ключ шифрования получателя не удаётся прочитать на этом устройстве, поэтому сообщение не было отправлено. Чтобы отправить его, подтвердите ключ с этим человеком другим способом, затем выберите «Доверять новому ключу».",
    conversation_state_unconfirmed:
      "Не удалось подтвердить текущее состояние шифрования этой переписки, поэтому сообщение не было отправлено. Проверьте подключение и повторите попытку. Черновик сохранен.",
    conversation_state_storage_failed:
      "Не удалось прочитать или сохранить состояние шифрования этой переписки на этом устройстве, поэтому сообщение не было отправлено. Отправьте его еще раз. Черновик сохранен.",
    conversation_state_busy:
      "Другое окно или устройство обновило эту переписку во время отправки, поэтому сообщение не было отправлено. Отправьте его еще раз. Черновик сохранен.",
    recipient_bundle_unreadable:
      "Не удалось прочитать опубликованные ключи шифрования получателя, поэтому сообщение не было отправлено. Повторите попытку позже. Черновик сохранен.",
    conversation_state_missing:
      "Состояние шифрования этой переписки отсутствует на сервере, поэтому сообщение не было отправлено. Выйдите и войдите снова, чтобы восстановить его. Черновик сохранен.",
    key_trust_check_failed:
      "Не удалось проверить ключи шифрования получателей, поэтому сообщение не было отправлено. Проверьте подключение и повторите попытку.",
    recipient_classification_unavailable:
      "Не удалось определить, как доставить сообщение для {{recipients}}. Проверьте подключение и повторите попытку.",
    conflict:
      "Это уже изменили в другом месте. Обновите страницу, чтобы увидеть актуальную версию.",
    connection_failed:
      "Не удалось связаться с сервером. Проверьте подключение и попробуйте снова.",
    daily_limit_reached:
      "Вы исчерпали дневной лимит отправки. Попробуйте через {{time}}. Черновик сохранён.",
    that_provider: "этого провайдера",
    too_many_recipients:
      "В этом письме слишком много получателей. Ваш аккаунт может отправлять письмо {{max}} получателям за раз, и в течение первой недели этот лимит растёт. Отправьте письмо частями. Черновик сохранён.",
    recipient_concentration:
      "Вы достигли часового лимита на отправку писем на адреса {{domain}}. Если отправить столько писем сразу одному провайдеру, наши почтовые серверы блокируют. Попробуйте снова через {{time}}. Черновик сохранён.",
    domain_empty: "Введите доменное имя.",
    domain_invalid_chars:
      "Этот домен содержит недопустимые символы. Проверьте написание и попробуйте снова.",
    domain_invalid_format: "Введите действительный домен.",
    domain_www_prefix: "Введите домен без www.",
    domain_invalid_label:
      "Одна из частей этого домена слишком длинная или слишком короткая. Проверьте домен и попробуйте снова.",
    domain_reserved:
      "Здесь нельзя использовать astermail.org или aster.cx. Укажите другой домен, которым вы владеете.",
    domain_reserved_new_domain:
      "Здесь нельзя использовать aster.me, astermail.org или aster.cx. Укажите другой домен, которым вы владеете.",
    domain_too_long: "Этот домен слишком длинный. Используйте более короткий.",
    email_skipped_size:
      "Письмо {{number}} пропущено, так как превышает лимит в {{limit}} МБ. Импорт продолжается.",
    emails_skipped_invalid:
      "Мы пропустили {{count}} писем без отправителя или текста. Остальные импортированы.",
    encryption_keys_not_loaded:
      "Ваши закрытые ключи заблокированы на этом устройстве. Чтобы разблокировать их, введите пароль. Ключи на сервере не изменились.",
    encryption_keys_unavailable:
      "Ваши закрытые ключи заблокированы на этом устройстве. Чтобы разблокировать их, введите пароль. Ключи на сервере не изменились.",
    crypto_module_unavailable:
      "Не удалось загрузить шифрование на этом устройстве. Перезагрузите страницу. Если это повторяется, проверьте подключение.",
    ratchet_key_generation_failed:
      "Не удалось создать ключи шифрования на этом устройстве, поэтому аккаунт не был создан. Попробуйте ещё раз, а если это повторяется, перезагрузите страницу.",
    failed_decrypt_draft:
      "Не удалось открыть черновик на этом устройстве. Выйдите и снова войдите, затем попробуйте снова.",
    failed_encrypt_draft:
      "Не удалось надёжно сохранить черновик на этом устройстве. Попробуйте снова. Набранный текст остался в окне письма.",
    failed_encrypt_envelope:
      "Не удалось защитить это письмо для отправки. Попробуйте снова. Черновик сохранён.",
    pgp_attachments_too_large:
      "Вложения слишком большие для шифрования ключом PGP получателя. Чтобы отправить это письмо, уменьшите общий размер вложений до значения меньше {{size}}. Черновик сохранён.",
    failed_pgp_encrypt:
      "Не удалось зашифровать это письмо ключом PGP получателя. Попробуйте снова. Черновик сохранён.",
    failed_parse_csv:
      "Не удалось прочитать этот CSV: {{error}}. Проверьте файл и попробуйте снова.",
    failed_parse_email:
      "Письмо {{number}} не удалось прочитать: {{error}}. Импорт продолжается.",
    failed_parse_eml:
      "Не удалось прочитать этот EML: {{error}}. Проверьте файл и попробуйте снова.",
    failed_parse_pst:
      "Не удалось прочитать сообщение в этом PST-файле: {{error}}. Вместо этого экспортируйте письма из Outlook в формате MBOX.",
    failed_parse_pst_file:
      "Не удалось прочитать этот PST-файл: {{error}}. Экспортируйте письма из почтового клиента в формате MBOX и попробуйте снова.",
    failed_queue_email:
      "Не удалось поставить это письмо в очередь на отправку. Попробуйте снова. Черновик сохранён.",
    failed_queue_forward:
      "Не удалось поставить эту пересылку в очередь на отправку. Попробуйте снова. Черновик сохранён.",
    failed_queue_reply:
      "Не удалось поставить этот ответ в очередь на отправку. Попробуйте снова. Черновик сохранён.",
    failed_send:
      "Не удалось отправить это письмо. Попробуйте снова. Черновик сохранён.",
    send_unconfirmed:
      "Aster не удалось подтвердить отправку этого письма. Прежде чем пробовать снова, проверьте папку «Отправленные». Черновик сохранён.",
    scheduled_unverifiable:
      "Не удаётся проверить это запланированное письмо, поэтому его можно только отменить.",
    scheduled_may_have_sent:
      "Это запланированное письмо не отменено, так как оно, возможно, уже отправлено. Проверьте папку «Отправленные».",
    attachments_too_large:
      "Вложения в сумме превышают {{size}}. Это максимум для одного письма на вашем тарифе. Удалите или уменьшите файл, чтобы отправить. Черновик сохранён.",
    too_many_attachments:
      "В письме больше {{max}} вложений. Это максимум для одного письма. Удалите несколько, чтобы отправить. Черновик сохранён.",
    failed_send_email:
      "Не удалось отправить это письмо. Попробуйте снова. Черновик сохранён.",
    failed_send_external:
      "Не удалось отправить это письмо через связанный внешний аккаунт. Попробуйте снова. Черновик сохранён.",
    failed_to_list_snoozed:
      "Не удалось загрузить отложенные письма. Попробуйте снова. Они в безопасности на сервере.",
    failed_to_queue_email:
      "Не удалось поставить это письмо в очередь на отправку. Попробуйте снова. Черновик сохранён.",
    failed_to_send_external_queued:
      "Не удалось отправить это письмо через связанный внешний аккаунт. Попробуйте снова. Черновик сохранён.",
    failed_to_send_queued:
      "Не удалось отправить это письмо. Попробуйте снова. Черновик сохранён.",
    failed_to_snooze_email:
      "Не удалось отложить это письмо. Попробуйте снова. Оно по-прежнему во «Входящих».",
    failed_to_snooze_emails:
      "Не удалось отложить эти письма. Попробуйте снова.",
    failed_to_unsnooze_email:
      "Не удалось вернуть это письмо во «Входящие». Попробуйте снова.",
    file_too_large:
      "Размер файла {{size}} МБ превышает лимит {{limit}} МБ. Попробуйте файл поменьше.",
    health_check_failed: "Диагностика не завершилась. Попробуйте снова.",
    incorrect_password:
      "Неверный пароль. Попробуйте снова. Ваш аккаунт не заблокирован.",
    internal_error:
      "На нашей стороне что-то пошло не так. Попробуйте снова чуть позже.",
    invalid_request:
      "Не удалось обработать этот запрос. Обновите страницу и попробуйте снова.",
    saved_accounts_unavailable:
      "Aster сейчас не может прочитать сохранённые аккаунты. Они по-прежнему на этом устройстве.",
    session_identity_mismatch:
      "На этом устройстве был выполнен вход в другую учётную запись, поэтому Aster завершил сеанс, чтобы разделить учётные записи. Войдите снова. Ваши данные не изменились.",
    vault_rolled_back:
      "На этом устройстве хранится более новая копия ваших ключей шифрования, чем та, которую отправил сервер, поэтому Aster Mail не использовал старую копию. Войдите снова. Если это повторяется, обратитесь в службу поддержки.",
    key_material_unavailable:
      "Ваши закрытые ключи заблокированы на этом устройстве. Чтобы разблокировать их, введите пароль. Ключи на сервере не изменились.",
    max_accounts:
      "Одновременно можно войти не более чем в {{max}} аккаунтов. Чтобы добавить ещё один, удалите один из них.",
    no_active_account:
      "На этом устройстве не найдена учётная запись с выполненным входом. Войдите, чтобы продолжить.",
    no_authenticated_account:
      "На этом устройстве не найдена учётная запись с выполненным входом. Войдите, чтобы продолжить.",
    no_data_in_csv: "В этом CSV нет строк. Попробуйте другой файл.",
    no_emails_in_mbox:
      "В этом MBOX-файле нет читаемых писем. Попробуйте другой экспорт.",
    no_emails_in_pst:
      "В этом PST-файле нет читаемых писем. Попробуйте другой экспорт.",
    no_keys_available:
      "Ваши закрытые ключи заблокированы на этом устройстве. Чтобы разблокировать их, введите пароль. Ключи на сервере не изменились.",
    no_permission:
      "У вас нет прав на это действие. Если вы считаете, что это ошибка, обратитесь к администратору.",
    no_recipients: "Перед отправкой добавьте хотя бы одного получателя.",
    no_valid_emails_csv:
      "В этом CSV не найдено пригодных писем. Файлу нужны столбцы вроде from, to, subject, body и date. Проверьте заголовки и попробуйте снова.",
    pst_conversion_required:
      "Aster не может читать PST-файлы напрямую. Чтобы выполнить импорт, экспортируйте письма из Outlook в формате MBOX или в виде отдельных EML-файлов.",
    rate_limited:
      "Вы делаете это слишком часто. Подождите немного и попробуйте снова.",
    registration_cancelled: "Регистрация отменена",
    registration_failed:
      "Регистрация не завершилась, и аккаунт не создан. Начните заново и попробуйте снова.",
    request_timeout:
      "Запрос занял слишком много времени. Проверьте подключение и попробуйте снова.",
    row_skipped:
      "Строка {{number}} пропущена из-за отсутствия обязательных полей. Импорт продолжается.",
    session_expired_login: "Этот сеанс завершён. Войдите снова в целях безопасности.",
    session_expired_reenter:
      "Ваша сессия завершилась. Чтобы продолжить, введите пароль. Ваша работа сохранена.",
    session_expired_send:
      "Сессия завершилась до отправки письма. Чтобы отправить его, войдите снова. Черновик сохранён.",
    send_verification_required:
      "Пройдите проверку, чтобы отправить это письмо. Черновик сохранен.",
    storage_compromised:
      "Зашифрованные данные на этом устройстве не соответствуют ожиданиям Aster, что может указывать на вмешательство. Выйдите и снова войдите. Если предупреждение повторится, немедленно напишите на hello@aster.me. Ваши данные на сервере не изменились.",
    unexpected_error: "Что-то пошло не так. Попробуйте снова.",
    unexpected_health_check_error:
      "При диагностике произошла ошибка. Попробуйте снова.",
    unknown_error: "Что-то пошло не так. Попробуйте снова.",
    unrecognized_format:
      "Aster не может прочитать {{name}}. Поддерживаемые форматы: MBOX, EML, CSV и PST. Сохраните файл в одном из них и попробуйте снова.",
    version_conflict:
      "Это уже изменили в другом месте. Обновите страницу, чтобы увидеть актуальную версию.",
    post_quantum_unavailable:
      "Aster защищает письма между аккаунтами Aster постквантовым шифрованием, а {{recipients}} ещё не опубликовал постквантовые ключи. Попросите его открыть Aster или обновить приложение и повторите попытку. Черновик сохранён.",
    post_quantum_unverified:
      "Aster защищает письма между аккаунтами Aster постквантовым шифрованием, но не смог подтвердить постквантовые ключи для {{recipients}}. Повторите попытку чуть позже или попросите получателя открыть Aster. Черновик сохранён.",
    post_quantum_downgraded:
      "{{recipients}} публикует постквантовые ключи, но Aster не нашёл ни одного, который можно подтвердить для этого сообщения. Причиной может быть сбой сервера или подмена при запросе ключей. Повторите попытку позже. Черновик сохранён.",
    load_failed: "Не удалось загрузить. Попробуйте снова.",
    data_integrity_failed:
      "Эти данные не прошли проверку целостности и не были загружены.",
    note_too_large: "Заметка слишком длинная. Сократите её и попробуйте снова.",
    number_out_of_range: "Введите целое число от {{min}} до {{max}}.",
    invalid_date: "Введите корректную дату.",
  },
  folder_retention: {
    title: "Автоочистка папок",
    subtitle:
      "Автоматически удаляйте старые письма из папки. Избранные и закреплённые письма всегда сохраняются.",
    add: "Добавить автоочистку",
    empty_title: "Папок с автоочисткой пока нет",
    empty_description:
      "Выберите папку и срок хранения, чтобы она сама оставалась в порядке.",
    edit_title: "Автоочистка папки",
    folder: "Папка",
    select_folder: "Выберите папку",
    no_folders: "Сначала создайте свою папку, чтобы использовать автоочистку.",
    retention_period: "Удалять письма старше",
    days_suffix: "дней",
    mode: "При очистке",
    mode_trash: "Переместить в корзину",
    mode_trash_hint: "Можно восстановить около 30 дней",
    mode_permanent: "Удалить безвозвратно",
    mode_permanent_hint: "Отменить не получится",
    mode_archive: "Переместить в архив",
    mode_archive_hint:
      "Убирается из входящих, но сохраняется и доступно для восстановления",
    enabled: "Включено",
    preview_some: "При следующем запуске будет очищено около {{count}} писем.",
    preview_some_one:
      "При следующем запуске будет очищено около {{count}} письма.",
    preview_none: "Сейчас этому правилу не соответствует ни одно письмо.",
    keeps_note: "Избранные и закреплённые письма всегда сохраняются.",
    save: "Сохранить",
    cancel: "Отмена",
    delete: "Удалить",
    remove: "Убрать",
    permanent_confirm:
      "Безвозвратно удалить письма старше {{days}} дней в этой папке? Отменить не получится.",
    summary_older_than: "Старше {{days}} дней",
    summary_trash: "в корзину",
    summary_permanent: "безвозвратно",
    summary_archive: "в архив",
    card_badge: "Автоочистка",
    disabled_badge: "Выкл.",
    upgrade_title: "Автоочистка папок доступна в платных тарифах",
    upgrade_body:
      "Перейдите на Star или выше, чтобы очищать папки автоматически.",
    save_failed: "Не удалось сохранить правило автоочистки. Попробуйте снова.",
    load_failed: "Не удалось загрузить правила автоочистки. Попробуйте снова.",
    deleted_toast: "Правило автоочистки удалено.",
    saved_toast: "Правило автоочистки сохранено.",
  },
  mail_rules: {
    expr_empty_expression: "Введите выражение перед сохранением.",
    expr_unterminated_string: "У значения не хватает закрывающей кавычки.",
    expr_unexpected_char: 'Символ "{{value}}" здесь не допускается.',
    expr_unexpected_token:
      '"{{value}}" здесь неуместно. Проверьте написание, кавычки и скобки.',
    expr_expected_rparen: "Не хватает закрывающей скобки.",
    expr_expected_field:
      "Введите здесь имя поля, например from.address, subject или has_attachment.",
    expr_unknown_field:
      '"{{value}}" не является доступным полем. Попробуйте from.address, subject, body, has_attachment, spam_score или date_received.',
    expr_too_many_sources:
      "Это правило может содержать не более {{value}} источников.",
    expr_expected_operator:
      "Введите здесь оператор, например is, contains, ends_with или greater_than.",
    expr_expected_string:
      'Введите значение в кавычках, например "example.com".',
    expr_expected_number: "Введите здесь число.",
    expr_invalid_number: "Это число недопустимо.",
    expr_expected_is: 'Здесь ожидалось слово "is".',
    expr_expected_bool_value: "Введите здесь true или false.",
    expr_expected_bool_value_got:
      'Введите здесь true или false, а не "{{value}}".',
    expr_expected_auth_value: "Введите здесь pass, fail, none или missing.",
    expr_expected_auth_value_got:
      'Введите здесь pass, fail, none или missing, а не "{{value}}".',
    expr_expected_numeric_op:
      "Введите здесь числовое сравнение, например >, <, = или equals.",
    expr_expected_date_op: "Введите здесь older_than_days или newer_than_days.",
    expr_expected_date_op_got:
      'Введите здесь older_than_days или newer_than_days, а не "{{value}}".',
    expr_bad_address_op:
      'Оператор "{{value}}" не работает с полями адреса. Попробуйте is, contains, starts_with, ends_with, matches_domain или matches_regex.',
    expr_bad_text_op:
      'Оператор "{{value}}" не работает с текстовыми полями. Попробуйте is, contains, starts_with, ends_with, is_empty или matches_regex.',
    expr_bad_attachment_op:
      'Оператор "{{value}}" не работает с именами вложений. Попробуйте contains, ends_with или matches_regex.',
    expr_unhandled_field: "Это поле нельзя использовать здесь.",
    expr_misplaced_case_flag:
      "case_sensitive можно указать только после текстового значения в кавычках.",
    expr_internal_error:
      "Не удалось прочитать это выражение. Проверьте синтаксис и повторите попытку.",
    expr_server_rejected:
      "Эту часть выражения нельзя сохранить. Проверьте синтаксис и повторите попытку.",
    expr_line_col: "(строка {{line}}, столбец {{col}})",
    editor_description: "Назовите правило и укажите, что оно должно делать.",
    editor_server_notice:
      "Правила выполняются на серверах Aster, поэтому Aster может читать их условия и действия.",
    drag_handle: "Маркер перетаскивания",
    no_labels: "Нет меток",
    no_labels_create_hint: "Меток пока нет. Создайте новую в боковой панели.",
    action_apply_label: "Применить метку",
    action_apply_labels: "Применить метки",
    alias_delivery_conflict:
      "Псевдоним {{ alias }} доставляет письма в {{ alias_target }}, но это правило отправляет их в {{ rule_target }}, и правило имеет приоритет.",
    alias_label_conflict:
      "Алиас {{ alias }} помечает почту меткой {{ alias_target }}, а это правило добавляет ещё {{ rule_target }}.",
    action_auto_reply: "Автоответ",
    action_categorize: "Категоризировать",
    action_delete: "Удалить",
    action_forward: "Переслать",
    action_mark_as: "Пометить как",
    action_move_to: "Переместить в",
    action_notify: "Уведомить",
    action_pin: "Закрепить",
    action_skip_inbox: "Пропустить входящие",
    action_snooze: "Отложить",
    action_star: "Отметить звёздочкой",
    add_action: "Добавить действие",
    add_condition: "Добавить условие",
    and_label: "И",
    applied_count: "Применено к {{count}} сообщениям",
    applied_count_one: "Применено к {{count}} сообщению",
    apply_to_existing: "Применить к существующей почте сейчас",
    apply_to_existing_started:
      "Правило применяется к вашей существующей почте. Обработка идёт в фоновом режиме.",
    apply_to_existing_failed:
      "Не удалось запустить применение правила. Попробуйте снова.",
    apply_to_existing_cancel: "Остановить применение",
    apply_to_existing_cancel_failed:
      "Не удалось остановить этот запуск. Попробуйте снова.",
    apply_to_existing_queued: "В очереди...",
    apply_to_existing_progress:
      "Применение: проверено {{scanned}}, обновлено {{applied}}",
    apply_to_existing_progress_total:
      "Применение: проверено {{scanned}} из {{total}}, обновлено {{applied}}",
    apply_to_existing_done:
      "Готово: проверено {{scanned}}, обновлено {{applied}}",
    apply_to_existing_done_encrypted:
      "Готово: проверено {{scanned}}, обновлено {{applied}}. Правило пропустило {{count}} зашифрованных писем, так как их может прочитать только ваше устройство.",
    apply_to_existing_done_encrypted_one:
      "Готово: проверено {{scanned}}, обновлено {{applied}}. Правило пропустило {{count}} зашифрованное письмо, так как его может прочитать только ваше устройство.",
    apply_to_existing_done_encrypted_few:
      "Готово: проверено {{scanned}}, обновлено {{applied}}. Правило пропустило {{count}} зашифрованных письма, так как их может прочитать только ваше устройство.",
    apply_to_existing_done_encrypted_many:
      "Готово: проверено {{scanned}}, обновлено {{applied}}. Правило пропустило {{count}} зашифрованных писем, так как их может прочитать только ваше устройство.",
    apply_to_existing_done_encrypted_other:
      "Готово: проверено {{scanned}}, обновлено {{applied}}. Правило пропустило {{count}} зашифрованных писем, так как их может прочитать только ваше устройство.",
    apply_to_existing_canceled: "Остановлено: обновлено {{applied}}",
    apply_to_existing_canceled_encrypted:
      "Остановлено: обновлено {{applied}}. Правило пропустило {{count}} зашифрованных писем, так как их может прочитать только ваше устройство.",
    apply_to_existing_canceled_encrypted_one:
      "Остановлено: обновлено {{applied}}. Правило пропустило {{count}} зашифрованное письмо, так как его может прочитать только ваше устройство.",
    apply_to_existing_canceled_encrypted_few:
      "Остановлено: обновлено {{applied}}. Правило пропустило {{count}} зашифрованных письма, так как их может прочитать только ваше устройство.",
    apply_to_existing_canceled_encrypted_many:
      "Остановлено: обновлено {{applied}}. Правило пропустило {{count}} зашифрованных писем, так как их может прочитать только ваше устройство.",
    apply_to_existing_canceled_encrypted_other:
      "Остановлено: обновлено {{applied}}. Правило пропустило {{count}} зашифрованных писем, так как их может прочитать только ваше устройство.",
    apply_to_existing_error:
      "Не удалось применить к существующей почте. Попробуйте снова.",
    local_apply_running:
      "Проверка зашифрованных писем на этом устройстве: {{checked}} из {{total}}, обновлено: {{applied}}",
    local_apply_done:
      "Зашифрованных писем проверено на этом устройстве: {{checked}}, обновлено: {{applied}}.",
    local_apply_unreadable:
      "Писем, которые не удалось расшифровать: {{unreadable}}.",
    local_apply_stopped:
      "Проверка зашифрованных писем остановлена: проверено {{checked}}, обновлено: {{applied}}.",
    local_apply_failed:
      "Не удалось обновить некоторые зашифрованные письма. Попробуйте снова.",
    local_apply_unsupported:
      "Это правило использует условия, которые может проверить только сервер, поэтому оно не может сортировать зашифрованные письма.",
    at_limit_upgrade:
      "Вы достигли лимита правил. Обновите тарифный план, чтобы добавить больше.",
    auth_fail: "не прошла",
    auth_missing: "отсутствует",
    auth_none: "нет",
    auth_pass: "прошла",
    cancel: "Отмена",
    cannot_render_visual:
      "Это правило содержит вложенные условия, которые визуальный редактор не может отобразить. Чтобы изменить его, используйте режим Выражений.",
    category_forums: "Обсуждения",
    category_important: "Важное",
    category_primary: "Основные",
    category_promotions: "Скидки",
    category_social: "Соцсети",
    category_updates: "Уведомления",
    coming_soon: "Скоро",
    create_rule: "Создать правило",
    delete: "Удалить",
    delete_rule_body:
      "Входящая почта больше не будет фильтроваться этим правилом.",
    delete_rule_title: "Удалить правило?",
    do_this: "Выполнить",
    edit_rule: "Редактировать правило",
    empty_cta: "Создать правило",
    empty_description:
      "Создайте первое правило для автоматической организации входящей почты.",
    empty_title: "Правил пока нет",
    expression_parse_error:
      "Это выражение недействительно. Проверьте синтаксис и попробуйте снова.",
    expression_placeholder:
      'from.address is "alice@example.com" and subject contains "квитанция"',
    field_any_recipient: "Любой получатель",
    field_attachment_name: "Имя вложения",
    field_attachment_size: "Размер вложения",
    field_bcc: "Скр. копия",
    field_body: "Текст",
    field_cc: "Копия",
    field_date_received: "Дата получения",
    field_dkim_result: "Результат DKIM",
    field_dmarc_result: "Результат DMARC",
    field_from: "От",
    field_has_attachment: "Есть вложение",
    field_has_calendar_invite: "Есть приглашение в календарь",
    field_has_list_id: "Есть List-ID",
    field_header: "Заголовок",
    field_is_auto_submitted: "Автоотправка",
    field_is_forward: "Пересылка",
    field_is_reply: "Ответ",
    field_list_id: "List-ID",
    field_recipient_count: "Количество получателей",
    field_reply_to: "Ответить",
    field_section_attachments: "Вложения",
    field_section_authentication: "Аутентификация",
    field_section_content: "Содержимое",
    field_section_properties: "Свойства",
    field_section_recipient: "Получатель / Отправитель",
    field_spam_score: "Оценка спама",
    field_spf_result: "Результат SPF",
    field_subject: "Тема",
    field_to: "Кому/Копия/Скр. копия",
    field_total_size: "Общий размер",
    forward_to_placeholder: "alice@example.com",
    header_name_placeholder: "Имя заголовка",
    hint_actions_required:
      "Перед сохранением правила добавьте хотя бы одно действие.",
    hint_categorize_required: "Выберите категорию.",
    hint_move_to_required: "Выберите папку для перемещения.",
    hint_labels_required: "Выберите хотя бы одну метку.",
    name_label: "Название",
    editor_mode_label: "Режим редактора",
    apply_existing_on_create: "Применить и к уже полученной почте",
    create_from_message: "Создать правило из этого письма",
    search_placeholder: "Поиск правил",
    no_search_results: "Нет правил, соответствующих запросу.",
    status_off: "Выкл.",
    move_up: "Вверх",
    move_down: "Вниз",
    edit_rule_named: "Изменить правило {{name}}",
    toggle_rule_named: "Включить или выключить правило {{name}}",
    more_actions_named: "Другие действия для {{name}}",
    limit_notice: "Ваш тариф включает до {{limit}} правил.",
    copy_name: "{{name}} (копия)",
    rule_duplicated: "Правило скопировано",
    duplicate_failed: "Не удалось скопировать правило. Повторите попытку.",
    rule_created: "Правило создано",
    rule_deleted: "Правило {{name}} удалено",
    delete_failed: "Не удалось удалить правило. Повторите попытку.",
    toggle_failed: "Не удалось обновить правило. Повторите попытку.",
    toggle_from_script:
      "Это правило создано скриптом. Чтобы включить или выключить его, измените скрипт.",
    summary_when: "Если",
    summary_then: "То",
    summary_and: "и",
    summary_or: "или",
    summary_not: "не {{condition}}",
    summary_quoted: "«{{value}}»",
    summary_condition: "{{field}} {{operator}} {{value}}",
    summary_condition_no_value: "{{field}} {{operator}}",
    summary_bool_no: "{{field}}: нет",
    summary_header_field: "Заголовок {{name}}",
    summary_missing_value: "(нет значения)",
    summary_older_than_days: "Старше {{formatted}} дн.",
    summary_older_than_days_one: "Старше {{formatted}} дня",
    summary_newer_than_days: "Получено за последние {{formatted}} дн.",
    summary_newer_than_days_one: "Получено за последний {{formatted}} день",
    summary_no_conditions: "Нет условий",
    summary_no_actions: "Нет действий",
    summary_move_to: "Переместить в {{folder}}",
    summary_apply_labels: "Добавить метки {{labels}}",
    summary_mark_read: "Отметить как прочитанное",
    summary_mark_unread: "Отметить как непрочитанное",
    summary_forward: "Переслать на {{address}}",
    summary_categorize: "Отнести к категории {{category}}",
    summary_notify_on: "Уведомлять меня",
    summary_notify_off: "Не уведомлять меня",
    hint_condition_incomplete:
      "Перед сохранением правила заполните все условия.",
    hint_conditions_required:
      "Перед сохранением правила добавьте хотя бы одно условие.",
    hint_forward_required: "Введите адрес для пересылки.",
    untitled_rule_name: "Правило без названия",
    hint_name_required: "Введите название правила.",
    hint_snooze_required: "Выберите дату откладывания.",
    last_action_required:
      "Перед сохранением правила добавьте хотя бы одно действие.",
    last_condition_required:
      "Перед сохранением правила добавьте хотя бы одно условие.",
    load_failed:
      "Не удалось загрузить правила. Попробуйте снова. Сохранённые правила в безопасности.",
    match_all: "все условия",
    match_any: "любое условие",
    match_case: "С учётом регистра",
    menu_delete: "Удалить",
    menu_disable: "Отключить",
    menu_duplicate: "Дублировать",
    menu_enable: "Включить",
    menu_run_on_existing: "Применить к существующей почте",
    more_actions: "Ещё действия",
    new_rule: "Новое правило",
    none: "Нет",
    notify_off: "выкл",
    notify_on: "вкл",
    op_contains: "содержит",
    op_does_not_contain: "не содержит",
    op_ends_with: "заканчивается на",
    op_equals: "равно",
    op_greater_than: "больше",
    op_is: "является",
    op_is_empty: "пусто",
    op_is_not: "не является",
    op_less_than: "меньше",
    op_matches_domain: "совпадает с доменом",
    op_does_not_match_domain: "не совпадает с доменом",
    op_matches_regex: "совпадает с regex",
    op_newer_than_days: "новее (дней)",
    op_no: "нет",
    op_older_than_days: "старше (дней)",
    op_starts_with: "начинается с",
    op_yes: "да",
    or_label: "ИЛИ",
    pick_a_field: "Выбрать поле",
    pick_an_action: "Выбрать действие",
    pick_folder: "Выбрать папку",
    pick_labels: "Выбрать метки",
    pin_label: "Закрепить",
    read: "Прочитано",
    regex_backreference:
      "Обратные ссылки вида \\1 не поддерживаются. Перепишите шаблон без них.",
    regex_lookaround:
      "Опережающая и ретроспективная проверки не поддерживаются. Перепишите шаблон без них.",
    regex_empty: "Перед сохранением нужен шаблон regex.",
    regex_invalid:
      "Это регулярное выражение недействительно. Проверьте синтаксис и попробуйте снова.",
    regex_too_complex:
      "Этот шаблон regex слишком сложен для сохранения. Используйте меньше повторений или альтернатив и повторите попытку.",
    regex_invalid_reason: "Этот шаблон regex недопустим: {{reason}}",
    regex_too_long:
      "Этот regex слишком длинный. Сократите его и попробуйте снова.",
    remove_action: "Удалить действие",
    reorder_failed:
      "Не удалось сохранить новый порядок. Попробуйте снова. Правила по-прежнему выполняются в прежнем порядке.",
    rule_delete_failed:
      "Не удалось удалить это правило. Попробуйте снова. Правило по-прежнему действует.",
    snooze_needs_future: "Выберите дату и время в будущем.",
    rule_color: "Цвет",
    rule_limit_body:
      "Вы достигли лимита правил. Обновите тарифный план, чтобы добавить больше.",
    rule_limit_reached: "Достигнут лимит правил",
    rule_name_placeholder: "Название правила",
    save_failed:
      "Не удалось сохранить это правило. Попробуйте снова. Прежняя версия по-прежнему действует.",
    save_rule: "Сохранить правило",
    snooze_1_day: "1 день",
    snooze_1_hour: "1 час",
    snooze_1_week: "1 неделя",
    snooze_3_days: "3 дня",
    snooze_custom: "Пользовательская дата",
    subtitle: "Автоматическая организация входящей почты.",
    tab_expression: "Выражение",
    tab_visual: "Визуальный",
    template_placeholder: "Шаблон",
    title: "Правила почты",
    unread: "Непрочитанное",
    value_placeholder: "Значение",
    value_unit_bytes: "Б",
    value_unit_days: "дней",
    value_unit_gb: "ГБ",
    value_unit_kb: "КБ",
    value_unit_mb: "МБ",
    when_mail_matches: "Когда письмо соответствует",
    your_rules: "Ваши правила ({{count}})",
    templates_button: "Шаблоны",
    templates_title: "Шаблоны правил",
    templates_subtitle:
      "Начните с готового правила и настройте его перед сохранением.",
    templates_search_placeholder: "Поиск шаблонов",
    templates_empty: "По вашему запросу шаблоны не найдены.",
    templates_use: "Использовать шаблон",
    templates_customize: "Нужны ваши данные",
    templates_category_organize: "Порядок",
    templates_category_cleanup: "Очистка",
    templates_category_priority: "Приоритет",
    templates_category_security: "Безопасность",
    tpl_folder_auto_clean_name: "Автоочистка папок",
    tpl_folder_auto_clean_desc:
      "Автоматически удаляет письма из папки, когда они становятся старше выбранного числа дней. Избранные и закреплённые письма всегда сохраняются.",
    tpl_newsletters_name: "Сортировать рассылки",
    tpl_newsletters_desc:
      "Если письмо пришло из рассылки (в нём есть заголовок List-Id), помещайте его в категорию «Рассылки».",
    tpl_social_name: "Собрать уведомления соцсетей",
    tpl_social_desc:
      "Если письмо пришло от Facebook, LinkedIn, X/Twitter или Instagram, перемещайте его в категорию «Соцсети».",
    tpl_promotions_name: "Ловить скидки",
    tpl_promotions_desc:
      "Если в теме упоминаются распродажа, скидка, купон или «% скидки», перемещайте письмо в категорию «Скидки».",
    tpl_calendar_name: "Собрать приглашения календаря",
    tpl_calendar_desc:
      "Если письмо содержит приглашение календаря (.ics), помещайте его в категорию «Уведомления».",
    tpl_large_attachments_name: "Отмечать большие вложения",
    tpl_large_attachments_desc:
      "Если во вложении письма больше 10 МБ, перемещайте его в выбранную папку. Выберите папку перед сохранением.",
    tpl_no_reply_name: "Привести в порядок автописьма",
    tpl_no_reply_desc:
      "Если письмо создано автоматически (в нём есть заголовок Auto-Submitted, например от отправителей no-reply), помещайте его в «Уведомления».",
    tpl_receipts_name: "Архивировать чеки",
    tpl_receipts_desc:
      "Если в теме упоминается чек, счёт или подтверждение заказа, пропускать «Входящие» и помещать письмо в «Уведомления».",
    tpl_vip_sender_name: "Отмечать важного отправителя",
    tpl_vip_sender_desc:
      "Когда приходит письмо от выбранного отправителя, отмечайте его и отправляйте уведомление. Укажите адрес отправителя перед сохранением.",
    tpl_keyword_star_name: "Отмечать по ключевому слову",
    tpl_keyword_star_desc:
      "Если в теме есть выбранное вами слово, отмечайте письмо. Укажите ключевое слово перед сохранением.",
    tpl_auth_failures_name: "Придержать подозрительные письма",
    tpl_auth_failures_desc:
      "Если письмо не проходит проверки SPF, DKIM или DMARC (частый признак подделки), не пускайте его во входящие и отмечайте прочитанным.",
    script_title: "Скрипт Sieve",
    script_subtitle:
      "Фильтруйте новую почту с помощью скрипта Sieve, который вы напишете или импортируете.",
    script_card_description:
      "Фильтрует новую почту с помощью вашего скрипта. Выберите, чтобы посмотреть или изменить его.",
    script_load_failed:
      "Не удалось загрузить скрипт. Выберите, чтобы повторить попытку.",
    script_rule_name: "Скрипт Sieve {{number}}",
    script_turn_on: "Включить скрипт",
    script_import: "Импортировать файл",
    script_export: "Экспортировать",
    script_export_this: "Этот скрипт",
    script_export_rules: "Другие правила почты в формате Sieve",
    script_line: "Строка {{line}}: {{message}}",
    script_effects_title: "Что делает этот скрипт",
    script_effect_folders: "Перемещает письма в: {{folders}}",
    script_effect_create: "Создаёт эти папки при сохранении: {{folders}}",
    script_effect_trash: "Перемещает отклонённые письма в корзину",
    script_effect_read: "Отмечает письма как прочитанные",
    script_effect_star: "Добавляет письмам звёздочку",
    script_no_effect:
      "Этот скрипт оставляет всю почту во входящих, поэтому сохранять нечего.",
    script_warning_late_flag:
      "Этот флаг указан после размещения письма в папке, поэтому не действует.",
    script_warning_unreachable: "Эта часть никогда не выполняется.",
    script_warning_no_effect: "Эта часть ни на что не влияет.",
    script_notes_title: "О фильтрации с помощью скриптов",
    script_note_aster:
      "Скрипты фильтруют новую почту, приходящую извне Aster. Письма с других адресов Aster не фильтруются.",
    script_note_spam:
      "Почта, отмеченная как спам, остаётся в папке «Спам», даже если скрипт перемещает её в другую папку.",
    script_note_other_rules: "Остальные правила почты продолжают работать.",
    script_over_limit:
      "Скрипту требуется правил почты: {{needed}}. В вашем тарифном плане осталось: {{available}}. Сократите скрипт или обновите тарифный план.",
    script_out_of_date:
      "Активные фильтры не соответствуют этому скрипту. Чтобы обновить их, сохраните скрипт.",
    script_unreadable:
      "Текст скрипта нельзя показать, но его фильтры продолжают работать. Чтобы заменить его, введите новый скрипт и сохраните. Чтобы убрать его, выберите «Удалить».",
    script_saved: "Скрипт сохранён.",
    script_save_failed: "Не удалось сохранить скрипт. Повторите попытку.",
    script_changed:
      "Этот скрипт изменён в другом месте. Чтобы заменить ту версию своей, сохраните ещё раз.",
    script_changed_elsewhere:
      "Этот скрипт изменён в другом месте. Повторите попытку.",
    script_too_many_saves:
      "Вы сохраняли слишком часто. Подождите минуту и повторите попытку.",
    script_folder_failed:
      "Не удалось создать папку «{{name}}». Повторите попытку.",
    script_deleted: "Скрипт удалён.",
    script_delete_failed: "Не удалось удалить скрипт. Повторите попытку.",
    script_delete_title: "Удалить скрипт?",
    script_delete_message:
      "Этот скрипт больше не будет фильтровать новую почту. Это действие нельзя отменить.",
    script_import_failed:
      "Не удалось прочитать файл. Выберите текстовый файл со скриптом Sieve.",
    script_replace_title: "Заменить скрипт?",
    script_replace_message: "Импортированный файл заменит текст в редакторе.",
    script_replace_confirm: "Заменить",
    script_skipped_title: "Некоторые правила нельзя экспортировать",
    script_skipped_message:
      "Этих правил не будет в файле. Все остальные включены.",
    script_skipped_all:
      "Ни одно из ваших правил нельзя экспортировать в формате Sieve.",
    script_skipped_off: "{{name}} (выключено)",
    script_skipped_unsupported: "{{name}} (нет аналога в Sieve)",
    script_folder_suggestion: "Возможно, вы имели в виду «{{name}}»?",
    script_problem_too_large: "Скрипт слишком большой. Предел: 32 КБ.",
    script_problem_character: "В этой строке есть недопустимый символ.",
    script_problem_unexpected: "Текст в этой строке здесь недопустим.",
    script_problem_unclosed_text: "Не хватает закрывающей кавычки или точки.",
    script_problem_unclosed_comment: "Комментарий не закрыт.",
    script_problem_semicolon: "Не хватает точки с запятой.",
    script_problem_unclosed_block: "Не хватает закрывающей фигурной скобки.",
    script_problem_nesting: "Слишком глубокая вложенность условий.",
    script_problem_text_length: "Текст слишком длинный.",
    script_problem_list_length: "В списке слишком много элементов.",
    script_problem_number: "Недопустимое число.",
    script_problem_require_first: "Переместите «require» в начало скрипта.",
    script_problem_extension: "Расширение «{{name}}» не поддерживается.",
    script_problem_not_required:
      "Чтобы использовать это, добавьте «{{name}}» в «require» в начале скрипта.",
    script_problem_command: "Команда «{{name}}» не поддерживается.",
    script_problem_test: "Проверка «{{name}}» не поддерживается.",
    script_problem_option: "Параметр «{{name}}» не поддерживается.",
    script_problem_arguments: "«{{name}}»: неправильная запись.",
    script_problem_comparison: "Сравнение «{{name}}» не поддерживается.",
    script_problem_header_name: "Недопустимое имя заголовка: «{{name}}».",
    script_problem_address_header:
      "Заголовок «{{name}}» нельзя использовать с «address».",
    script_problem_flag: "Флаг «{{name}}» не поддерживается.",
    script_problem_wildcards: "В шаблоне слишком много подстановочных знаков.",
    script_problem_folder_missing: "Папка «{{name}}» не существует.",
    script_problem_folder_ambiguous:
      "Имени «{{name}}» соответствует несколько папок. Переименуйте одну из них.",
    script_problem_folder_label:
      "«{{name}}» является меткой. Скрипты могут перемещать почту только в папки.",
    script_problem_folder_closed:
      "Скрипты не могут перемещать почту в «{{name}}».",
    script_problem_two_folders:
      "Одно и то же письмо может попасть в два места. Добавьте «stop;» после первого.",
    script_problem_discards_all:
      "Этот скрипт отклоняет всю почту. Добавьте условие перед «discard».",
    script_problem_complex:
      "Скрипт слишком сложный. Сократите его или используйте меньше условий.",
    script_problem_rule_count:
      "В скрипте слишком много действий. Сократите его.",
  },
  badges: {
    title: "Значки",
    description: "Личные штрихи, которые вы собрали.",
    active_badge: "Активный значок",
    none: "Нет",
    show_on_profile: "Показывать в профиле",
    show_in_signature: "Показывать в подписи",
    empty_state: "Вы ещё не нашли ни одного значка.",
    claim_failed: "Не удалось сохранить этот значок. Попробуйте снова.",
    granted_at: "Получено {date}",
    not_earned: "Ещё не получено",
    show_in_signature_description:
      "Включать активный значок в подписи исходящих писем.",
    show_on_profile_description:
      "Показывать активный значок другим пользователям Aster.",
  },
  secure_view: {
    preview: "Просмотр",
    preview_attachment: "Просмотреть {{name}}",
    download_attachment: "Скачать {{name}}",
    text_preview_truncated:
      "В этом просмотре показан первый 1 МБ. Скачайте файл, чтобы увидеть его целиком.",
    media_unsupported:
      "Ваш браузер не может воспроизвести этот файл. Скачайте его, чтобы открыть.",
    expires_on: "Истекает {{date}}",
    powered_by_prefix: "Отправлено безопасно через",
    title: "Защищённое сообщение",
    from: "От",
    expires: "Истекает",
    expired:
      "Срок действия этого защищённого сообщения истёк, оно больше недоступно.",
    password_prompt:
      "Это сообщение защищено. Введите пароль, чтобы просмотреть его.",
    password_label: "Пароль",
    view_button: "Открыть сообщение",
    unlocking: "Разблокировка...",
    wrong_password: "Неверный пароль. Попробуйте снова.",
    locked: "Слишком много попыток. Попробуйте позже.",
    decrypt_failed: "Не удалось расшифровать это сообщение.",
    loading: "Загрузка...",
    not_found: "Не удалось найти это защищённое сообщение.",
    attachments: "Вложения",
    download: "Скачать",
    deleted: "Это защищённое сообщение было удалено и больше недоступно.",
    reply_label: "Отправить ответ",
    reply_placeholder: "Напишите ответ...",
    reply_button: "Отправить ответ",
    reply_sending: "Отправка...",
    reply_sent: "Ваш ответ отправлен.",
    reply_failed: "Не удалось отправить ответ. Попробуйте снова.",
    reply_not_encrypted_notice:
      "Этот ответ не защищён сквозным шифрованием. Не указывайте пароли и другую личную информацию.",
    reply_limit_reached: "Это сообщение достигло лимита ответов.",
    delete_button: "Удалить сообщение",
    delete_confirm_prompt:
      "Удалить это сообщение? Это действие нельзя отменить.",
    delete_confirm_yes: "Удалить",
    delete_confirm_no: "Отмена",
    delete_failed: "Не удалось удалить это сообщение. Попробуйте снова.",
  },
  compose: {},
  shared_mailboxes: {
    tab_label: "Общие ящики",
    create: "Создать",
    created: "Общий ящик создан",
    create_failed: "Не удалось создать общий ящик. Попробуйте снова.",
    create_hint:
      "{{count}}/{{max}} общих ящиков. Все с доступом читают и отправляют с одного адреса.",
    limit_reached: "Ваш тариф позволяет до {{max}} общих ящиков.",
    address_placeholder: "семья",
    empty_title: "Общих ящиков пока нет",
    empty_desc:
      "Создайте адрес вроде family@{{domain}}, который сможет читать и использовать для отправки вся семья, без дополнительного пароля.",
    frozen: "Заморожен",
    rotation_needed: "Обновить доступ",
    rotation_explainer:
      "Кто-то потерял доступ к этому ящику. Обновите его ключи, чтобы удалённые участники больше не могли открывать новую почту.",
    rotate: "Обновить ключи",
    rotated: "Ключи ящика обновлены",
    rotate_conflict:
      "Список участников изменился во время обновления ключей. Aster обновил список. Попробуйте обновить ключи ещё раз.",
    grant_revoked_open_mailbox:
      "Доступ удален. Чтобы завершить обновление ключей, откройте ящик.",
    rotated_open_mailbox:
      "Пароль ящика обновлен. Чтобы завершить обновление ключей, откройте ящик.",
    revoke_rotation_pending:
      "Доступ удалён, но ключи не удалось обновить. Чтобы завершить, нажмите «Обновить ключи». До этого участник сохраняет доступ.",
    created_grant_pending:
      "Ящик создан, но Aster не удалось настроить ваш доступ. Чтобы пользоваться им, откройте строку ящика и предоставьте себе доступ.",
    load_failed_retry:
      "Не удалось загрузить общие ящики. Нажмите, чтобы повторить.",
    open: "Открыть",
    grant_added: "Доступ предоставлен",
    grant_revoked: "Доступ отозван",
    has_access: "Есть доступ",
    give_access: "Дать доступ",
    always_has_access: "Владелец",
    members_heading: "Кто может пользоваться этим ящиком",
    storage_line: "Использовано {{used}} из {{total}}",
    deleted: "Общий ящик удалён",
    delete_confirm_button: "Удалить ящик",
    delete_confirm_message:
      "Удалить {{address}}? Адрес перестанет получать почту и не сможет быть зарегистрирован снова.",
    delete_confirm_title: "Удалить общий ящик",
    access_unavailable: "Этот общий ящик больше недоступен",
    member_key_untrusted:
      "Ключ шифрования участника изменился или его не удалось проверить, поэтому доступ не обновлен. Чтобы продолжить, подтвердите новый ключ с этим участником другим способом, выберите Доверять новому ключу в переписке с ним и повторите попытку.",
    member_key_unconfirmed:
      "На этом устройстве не подтвержден ключ шифрования участника, поэтому его доступ не обновлен. Чтобы продолжить, повторите попытку, сверьте отпечаток с этим человеком другим способом и выберите «Доверять ключу».",
    granter_key_unconfirmed:
      "Этот общий почтовый ящик не открылся, потому что ключ шифрования участника, который предоставил к нему доступ, изменился до проверки. Повторите попытку и перед принятием сверьте новый отпечаток с этим человеком другим способом.",
    granter_prompt_title: "Принять общий почтовый ящик?",
    granter_prompt_message:
      "{{granter}} предоставляет вам доступ к ящику {{mailbox}}. Принимайте, только если вы ждете этот ящик от этого человека.",
    granter_prompt_fingerprint: "Отпечаток ключа шифрования {{granter}}",
    granter_prompt_scope:
      "Перед принятием сверьте этот отпечаток с человеком другим способом, например лично или по телефону. После принятия этот ключ сможет открывать на этом устройстве ящики, к которым этот человек дает вам доступ. Это не меняет то, как шифруются ваши письма этому человеку.",
    granter_prompt_accept: "Принять",
    granter_prompt_decline: "Отклонить",
    granter_declined:
      "Общий почтовый ящик остается закрытым. Его можно открыть позже в настройках.",
    shared_by: "Доступ от {{email}}",
    awaiting_confirmation: "Нужна проверка",
    granter_changed_title: "Ключ шифрования изменился",
    granter_changed_message:
      "Ключ шифрования {{granter}}, кто открыл вам доступ к ящику {{mailbox}}, изменился с момента, когда вы его приняли. Так бывает после сброса аккаунта, но это также может означать, что кто-то другой пытается открыть этот ящик. Принимайте новый ключ только после того, как подтвердите его с этим человеком другим способом.",
    granter_previous_fingerprint: "Прежний отпечаток",
    granter_new_fingerprint: "Новый отпечаток",
    granter_changed_accept: "Принять новый ключ",
    granter_address_warning:
      "Этот адрес содержит скрытые или необычные символы. Здесь они не показаны, поэтому внимательно проверьте адрес, прежде чем принять.",
    granter_access_unverified:
      "Не удалось проверить этот общий ящик на этом устройстве, поэтому он остается закрытым. Повторите попытку позже или попросите участника, который открыл доступ, сделать это снова.",
    access_unverified_tag: "Не проверен",
    unknown_member_access:
      "Доступ к этому ящику есть у человека, который не является активным участником вашего семейного тарифа, поэтому ключи не обновлены. Обратитесь в поддержку Aster.",
    renew_confirm_message:
      "Новые ключи для {{address}} получите вы и перечисленные здесь люди. Чтобы исключить кого-то, нажмите «Отмена» и сначала закройте этому человеку доступ.",
  },
  found_us: {
    banner_message:
      "Как вы впервые узнали об Aster Mail? Всего один вопрос, отвечать необязательно.",
    banner_answer: "Ответить",
    banner_dismiss: "Закрыть",
    remind_later: "Напомнить через неделю",
    dont_ask: "Больше не спрашивать",
    modal_title: "Как вы впервые узнали об Aster Mail?",
    modal_subtitle:
      "Выберите наиболее подходящий вариант. Зная, что привело вас сюда, небольшая команда сможет рассказать о нас большему числу людей, которым важна приватность.",
    source_reddit: "Reddit",
    source_youtube: "Видео или автор на YouTube",
    source_friend: "Друг, родственник или коллега",
    source_invite_link: "Ссылка-приглашение, которую вам прислали",
    source_search_engine: "Поиск в интернете",
    source_comparison_site: "Сайт, где сравнивают почтовые сервисы",
    source_privacy_directory: "Гид или каталог о приватности",
    source_article: "Статья, блог или рассылка",
    source_app_store: "Google Play, App Store или F-Droid",
    source_github: "GitHub",
    source_social_media: "Mastodon, Bluesky, X или другая соцсеть",
    source_short_video: "Короткое видео в TikTok или Instagram",
    source_forum: "Форум, сервер Discord или групповой чат",
    source_ai_assistant: "ИИ-ассистент или чат-бот",
    source_other: "Где-то ещё",
    other_label: "Где вы узнали об Aster Mail?",
    other_placeholder: "Например, подкаст",
    char_count: "{{used}} из {{max}}",
    pick_one_error:
      "Выберите вариант, чтобы отправить ответ, или нажмите «Пропустить».",
    other_required_error:
      "Напишите, где вы о нас узнали, или выберите другой вариант.",
    privacy_note:
      "Ваш ответ хранится отдельно и никак не связан с вашим аккаунтом или адресом, поэтому его нельзя связать с вами.",
    skip: "Пропустить",
    send: "Отправить",
    thanks: "Спасибо, что рассказали.",
    send_failed: "Не удалось отправить ответ. Попробуйте ещё раз чуть позже.",
  },
  review_prompt: {
    banner_message:
      "Вы можете оставить отзыв об Aster Mail на Trustpilot. Отзывы публичные, и это сообщение показывается только один раз.",
    banner_open: "Открыть Trustpilot",
    banner_dismiss: "Не сейчас",
    opens_in_new_tab: "Открывает Trustpilot в новой вкладке",
  },
  survey: {
    banner_message:
      "Пройдите разовый опрос, чтобы помочь улучшить Aster. Это займёт около минуты, а ваши ответы остаются конфиденциальными и никогда не передаются.",
    banner_take: "Пройти опрос",
    banner_dismiss: "Скрыть",
    remind_tomorrow: "Напомнить завтра",
    dismiss_forever: "Больше не спрашивать",
    modal_title: "Опрос Aster Mail",
    modal_subtitle:
      "Только один раз, около минуты. Открытые вопросы необязательны.",
    q_source: "Где вы впервые услышали об Aster Mail?",
    source_reddit: "Reddit",
    source_youtube: "YouTube или блогер",
    source_tiktok_instagram: "TikTok или Instagram",
    source_friend: "Друг или сарафанное радио",
    source_twitter: "X / Twitter",
    source_privacy_directory:
      "Каталог приватности (Privacy Guides, PRISM Break, awesome-privacy)",
    source_search_engine: "Поисковик",
    q_signup_reason: "Что вы в первую очередь искали при регистрации?",
    signup_e2ee: "Сквозное шифрование",
    signup_leave_big_tech: "Уйти от Big Tech",
    signup_open_source: "Открытый исходный код",
    signup_specific_feature: "Конкретная функция",
    signup_price: "Цена",
    signup_curiosity: "Любопытство",
    q_stood_out: "Что больше всего выделило Aster среди других вариантов?",
    stood_openpgp: "Стандартный OpenPGP, ключи работают везде",
    stood_post_quantum: "Постквантовое шифрование",
    stood_open_source: "Открытый код (AGPL)",
    stood_germany: "Хостинг в Германии",
    stood_price: "Цена",
    stood_ui: "Интерфейс / кастомизация",
    q_upgrade_blocker: "Что мешает вам перейти на платный план?",
    q_upgrade_trigger: "Что в итоге побудило вас перейти на платный план?",
    trigger_storage: "Закончилось хранилище",
    trigger_feature: "Хотел конкретную функцию",
    trigger_support_mission: "Поддержать миссию / проект",
    trigger_switched_fully: "Полностью перешёл с другого провайдера",
    q_plan_reason: "Почему вы выбрали план {{plan}}?",
    q_cancel_reason: "Что заставило бы вас отменить план?",
    q_hesitation: "Что было главным сомнением перед покупкой плана?",
    hesitation_price: "Цена",
    hesitation_trust: "Не был уверен, что могу доверять",
    hesitation_missing_feature: "Отсутствующая функция",
    hesitation_longevity: "Сомневался, что Aster просуществует долго",
    hesitation_none: "Сомнений не было",
    option_other: "Другое",
    other_placeholder: "Расскажите подробнее",
    open_placeholder: "Ваш ответ",
    optional_label: "необязательно",
    required_error: "Ответьте на этот вопрос.",
    submit: "Отправить",
    submit_failed: "Не удалось отправить опрос. Попробуйте ещё раз.",
    submitted_thanks:
      "Спасибо. Ваш отзыв помогает улучшать Aster Mail, и мы читаем каждый ответ.",
  },
  calendar: {
    change_not_saved: "Это изменение не сохранено.",
    panel_open_calendar: "Открыть Календарь",
    panel_load_failed: "Не удалось загрузить календарь.",
    panel_try_again: "Повторить",
    panel_signed_out: "Чтобы увидеть календарь, войдите в аккаунт.",
    panel_keys_loading:
      "Календарь появится, когда аккаунт будет разблокирован.",
    panel_locked: "Чтобы увидеть календарь, разблокируйте Aster Mail.",
    panel_no_calendars:
      "У вас пока нет календарей. Чтобы создать календарь, откройте Aster Calendar.",
    panel_no_calendars_title: "Календарей пока нет",
    panel_no_calendars_hint:
      "Чтобы видеть здесь свое расписание, создайте календарь в Aster Calendar.",
    panel_unavailable: "Aster Calendar сейчас недоступен.",
    panel_refresh_failed:
      "Не удалось обновить календарь. Показаны сохраненные события.",
    panel_up_next: "Далее",
    panel_up_next_now: "Сейчас",
    panel_up_next_in_minutes: "Через {count} мин",
    panel_up_next_empty: "Нет событий в ближайшие 7 дней",
    panel_no_events: "Нет событий",
    panel_previous_month: "Предыдущий месяц",
    panel_next_month: "Следующий месяц",
    panel_open_event: "Открыть в Календаре",
    panel_previous_day: "Предыдущий день",
    panel_next_day: "Следующий день",
    panel_show_month: "Показать месяц",
    panel_hide_month: "Скрыть месяц",
    panel_empty_day:
      "Ничего не запланировано. Чтобы добавить событие, нажмите на время.",
    panel_upcoming: "Предстоящие",
    birthday_title: "День рождения: {{name}}",
    panel_save_failed: "Не удалось сохранить событие. Повторите попытку.",
    panel_show_less: "Свернуть",
    panel_timeline_hint:
      "Шкала дня. Чтобы добавить событие, нажмите на время или проведите по нему.",
    invite_yes: "Да",
    invite_maybe: "Возможно",
    invite_no: "Нет",
    invite_status_going: "Вы придете",
    invite_status_maybe: "Возможно, вы придете",
    invite_status_declined: "Вы не придете",
    invite_change_response: "Изменить",
    invite_added_toast: "Добавлено в ваш календарь",
    invite_declined_toast: "Вы отклонили это приглашение",
    invite_save_failed: "Не удалось сохранить в вашем календаре",
    invite_saved_locally: "Сохранено в вашем зашифрованном календаре",
    calendar: "Календарь",
    month: "Месяц",
    week: "Неделя",
    day: "День",
    agenda: "Повестка",
    today: "Сегодня",
    previous_period: "Назад",
    next_period: "Вперед",
    search_events: "Поиск событий",
    only_you_can_read_calendar:
      "Только вы можете читать свой календарь. События шифруются на вашем устройстве, прежде чем покинуть его.",
    all_day: "Весь день",
    more_events: "Еще {{count}}",
    no_upcoming_events: "Событий нет",
    no_upcoming_events_hint: "Созданные вами события появятся здесь.",
    new_event: "Новое событие",
    edit_event: "Изменить событие",
    delete_event: "Удалить событие",
    delete_event_confirmation:
      "Удалить «{{title}}»? Это действие нельзя отменить.",
    event_title: "Название",
    event_title_placeholder: "Добавьте название",
    starts: "Начало",
    ends: "Конец",
    location: "Место",
    location_placeholder: "Добавьте место",
    description: "Описание",
    description_placeholder: "Добавьте заметки",
    reminder: "Напоминание",
    reminder_none: "Без напоминания",
    reminder_at_start: "В момент начала",
    reminder_minutes_before: "За {{count}} минут",
    title_required: "Добавьте название события",
    invalid_dates: "Укажите корректное время начала и окончания",
    end_before_start: "Время окончания раньше времени начала",
    weekday_sun: "вс",
    weekday_mon: "пн",
    weekday_tue: "вт",
    weekday_wed: "ср",
    weekday_thu: "чт",
    weekday_fri: "пт",
    weekday_sat: "сб",
    calendar_navigation: "Навигация по календарю",
    aster_calendar: "Aster Календарь",
    back_to_mail: "Назад в Mail",
    my_calendars: "Мои календари",
    attendee_accepted: "Придёт",
    attendee_declined: "Отклонено",
    attendee_pending: "Ожидает ответа",
    attendee_tentative: "Возможно",
    invite_body_canceled: "{{organizer}} отменил(а) {{title}}.",
    invite_body_footer:
      "Чтобы ответить из другого календаря, откройте вложенный файл invite.ics.",
    invite_body_intro: "{{organizer}} приглашает вас на {{title}}.",
    invite_body_organizer: "Организатор: {{organizer}}",
    invite_body_reply: "{{name}} ответил(а) {{response}} на {{title}}.",
    invite_body_updated: "{{organizer}} обновил(а) {{title}}.",
    invite_body_when: "Когда: {{when}}",
    invite_body_where: "Где: {{where}}",
    invite_canceled_subject: "Отменено: {{title}} @ {{range}}",
    invite_card_add: "Добавить в календарь",
    invite_card_cancel: "Отменённое событие",
    invite_card_canceled_chip: "Отменено",
    invite_card_mark_canceled: "Отметить как отменённое",
    invite_card_guests: "Гости",
    invite_card_in_calendar: "В вашем календаре",
    invite_card_loading: "Чтение приглашения...",
    invite_card_organizer_label: "Организатор: {{name}}",
    invite_card_organizer_self: "Вы организуете это событие.",
    invite_card_remove_canceled: "Удалить отменённое событие",
    invite_card_removed_toast: "Событие удалено из вашего календаря.",
    invite_card_reply: "Ответ на ваше приглашение",
    invite_card_reply_no_event: "Этого события нет в вашем календаре.",
    invite_card_reply_recorded: "Этот ответ сохранён в вашем событии.",
    invite_card_reply_unchanged: "Этот ответ не изменил ваше событие.",
    invite_card_reply_unmatched:
      "Этот ответ не от гостя этого события, поэтому событие не изменилось.",
    invite_card_request: "Приглашение",
    invite_card_unverified_sender:
      "Aster не может подтвердить, что это приглашение отправлено с адреса {{email}}. Прежде чем добавить его в календарь или открыть ссылки, убедитесь, что доверяете отправителю.",
    invite_card_update: "Обновлённое приглашение",
    invite_card_update_unmatched:
      "Это сообщение не от организатора этого события, поэтому событие не изменилось.",
    invite_card_you: "Вы",
    invite_card_reply_sent: "Ваш ответ отправлен организатору.",
    invite_reply_subject: "{{response}}: {{title}} @ {{range}}",
    invite_subject: "Приглашение: {{title}} @ {{range}}",
    invite_updated_subject: "Обновлённое приглашение: {{title}} @ {{range}}",
    invite_your_response: "Ваш ответ",
    untitled_event: "(Без названия)",
    invite_card_join: "Присоединиться к встрече",
    invite_card_calendar_failed:
      "Ваш ответ отправлен, но Aster не удалось добавить это событие в календарь.",
    invite_card_reply_send_failed:
      "Не удалось отправить ответ. Повторите попытку.",
    invite_card_reply_address_unavailable:
      "Aster не отправил ваш ответ, потому что адрес, на который пришло это приглашение, не может отправлять почту. Чтобы ответить, снова включите этот адрес.",
    invite_card_organizer_mismatch:
      "Это приглашение отправлено с адреса {{sender}}, но организатором в нем указан {{organizer}}. Если вы этого не ожидали, уточните у организатора, прежде чем отвечать.",
    invite_card_reply_confirm:
      "Ваш ответ будет отправлен на адрес {{organizer}}, а не отправителю {{sender}}. Отправляйте его, только если доверяете этому организатору.",
    invite_card_reply_from: "Вы отвечаете с адреса {{address}}.",
    invite_card_reply_from_confirm:
      "Aster не может определить, на какой из ваших адресов пришло это приглашение. {{organizer}} увидит, что ваш ответ отправлен с адреса {{address}}.",
    invite_card_reply_confirm_send: "Отправить ответ",
  },
  settings_search: {
    two_factor: "2FA",
    account_recovery: "Восстановление аккаунта",
    actions: "Действия",
    active_sessions: "Активные сеансы",
    add_ons: "Дополнения",
    advanced: "Дополнительно",
    allowlist: "Список разрешённых",
    animations: "Анимация",
    app_lock: "Блокировка приложения",
    auto_archive: "Автоархивирование",
    auto_forward: "Автопересылка",
    auto_label: "Автоматическая метка",
    auto_clean: "Автоочистка",
    auto_logout: "Автовыход",
    auto_update: "Автообновление",
    badge: "Значок",
    badge_count: "Счётчик на значке",
    block: "Заблокировать",
    bug_report: "Сообщение об ошибке",
    build_info: "Сведения о сборке",
    changelog: "Что нового",
    checkup: "Проверка",
    children: "Дети",
    code: "Код",
    composing_and_replies: "Написание и ответы",
    configuration: "Конфигурация",
    confirmations: "Подтверждения",
    connect_apple_mail: "Подключить Apple Mail",
    contact_support: "Связаться с поддержкой",
    content_protection: "Защита содержимого",
    control: "Управление",
    create: "Создать",
    create_ghost_alias: "Создать призрачный псевдоним",
    credits: "Бонусы",
    crypto: "Крипто",
    custom: "Свой вариант",
    custom_domain: "Свой домен",
    dns_records: "Записи DNS",
    danger_zone: "Опасная зона",
    dark_mode: "Тёмная тема",
    desktop: "Компьютер",
    device: "Устройство",
    directories: "Каталоги",
    display: "Отображение",
    domains: "Домены",
    download: "Скачать",
    duration: "Длительность",
    duress_pin: "Тревожный PIN-код",
    edit: "Изменить",
    email: "Почта",
    email_forwarding: "Пересылка почты",
    email_summary: "Сводка по почте",
    events: "События",
    export: "Экспорт",
    external_accounts: "Внешние аккаунты",
    features: "Возможности",
    format: "Формат",
    forward: "Переслать",
    generate: "Создать",
    ghost_aliases: "Призрачные псевдонимы",
    gmail: "Gmail",
    hardware_keys: "Ключи безопасности",
    imap: "IMAP",
    invite: "Пригласить",
    invoices: "Счета",
    key_rotation: "Смена ключей",
    keyboard: "Клавиатура",
    keyboard_shortcuts: "Сочетания клавиш",
    keys: "Ключи",
    language: "Язык",
    language_and_format: "Язык и формат",
    layout: "Макет",
    links: "Ссылки",
    logs: "Журналы",
    manage: "Управление",
    members: "Участники",
    motion_and_layout: "Движение и макет",
    navigation_panel: "Панель навигации",
    notification_sound: "Звук уведомлений",
    outlook: "Outlook",
    passkeys: "Ключи доступа",
    password: "Пароль",
    password_protected_folders: "Папки под паролем",
    payment: "Оплата",
    payment_method: "Способ оплаты",
    performance: "Производительность",
    plan: "Тариф",
    position: "Расположение",
    profile: "Профиль",
    proton: "Proton",
    push: "Push-уведомления",
    quiet_hours: "Тихие часы",
    reading: "Чтение",
    reading_and_conversations: "Чтение и переписки",
    reading_pane: "Область чтения",
    recovery: "Восстановление",
    referral_code: "Реферальный код",
    rename_hardware_key: "Переименовать ключ безопасности",
    revoke_smtp_token: "Отозвать токен SMTP",
    revoke_device: "Отозвать устройство",
    smtp_settings: "Настройки SMTP",
    security: "Безопасность",
    sending: "Отправка",
    session: "Сеанс",
    sessions: "Сеансы",
    settings: "Настройки",
    setup: "Настройка",
    sound: "Звук",
    spam: "Спам",
    stats: "Статистика",
    storage: "Хранилище",
    storage_add_on: "Дополнение к хранилищу",
    subscriptions: "Подписки",
    support: "Поддержка",
    swipe: "Свайп",
    test: "Тест",
    text: "Текст",
    theme: "Тема",
    threading: "Переписки",
    tokens: "Токены",
    tracking_protection: "Защита от отслеживания",
    translation: "Перевод",
    undo_send: "Отмена отправки",
    vacation_reply: "Автоответ в отпуске",
    vanguard: "Vanguard",
    vision: "Зрение",
  },
  guard: {
    step_up_title: "Подтвердите, что это вы",
    step_up_description: "Чтобы изменить настройки Guard, введите пароль.",
    step_up_confirm: "Продолжить",
    step_up_use_passkey: "Использовать ключ доступа",
    sign_in_waiting_title: "Подтвердите этот вход",
    sign_in_waiting_description:
      "Откройте Aster Mail на устройстве, где вы уже вошли, и подтвердите этот запрос.",
    sign_in_number_label: "Ваше число",
    sign_in_match_number:
      "Когда другое устройство попросит, введите это число, чтобы подтвердить вход.",
    sign_in_starting: "Запуск запроса…",
    sign_in_completing:
      "Ваш вход подтвержден, и Aster выполняет вход в аккаунт…",
    sign_in_paused:
      "Слишком много попыток, поэтому запрос приостановлен. Он продолжится через минуту.",
    sign_in_denied: "Этот вход отклонен на другом устройстве.",
    sign_in_expired:
      "Войдите снова, чтобы отправить новый запрос на ваши устройства.",
    sign_in_error:
      "Aster не удалось завершить запрос. Чтобы повторить попытку, войдите снова.",
    sign_in_denied_title: "Вход отклонен",
    sign_in_expired_title: "Срок запроса истек",
    sign_in_error_title: "Вход не завершен",
    sign_in_use_code: "Использовать код Guard",
    sign_in_code_label: "Код Guard",
    sign_in_code_hint:
      "На другом устройстве откройте «Настройки» > «Guard», чтобы увидеть код из 5 символов.",
    sign_in_code_submit: "Продолжить",
    sign_in_code_wrong:
      "Этот код не подошел. Проверьте другое устройство и повторите попытку.",
    sign_in_use_rescue: "Использовать код восстановления",
    sign_in_rescue_label: "Код восстановления",
    sign_in_rescue_hint:
      "Введите код восстановления целиком, все пять групп вместе. Аккаунт откроется через 72 часа, и ваши устройства могут это остановить.",
    sign_in_rescue_submit: "Начать восстановление",
    sign_in_rescue_invalid:
      "Этот код восстановления не подошел. Проверьте его и повторите попытку.",
    sign_in_rescue_incomplete:
      "Это только часть кода восстановления. Это один код из 25 символов, поэтому введите все пять групп вместе.",
    sign_in_rescue_not_allowed:
      "С этого входа нельзя начать восстановление. Вернитесь, войдите с паролем и повторите попытку.",
    sign_in_rescue_paused:
      "Слишком много попыток. Подождите 15 минут и снова введите код восстановления.",
    sign_in_rescue_in_progress:
      "Для этого аккаунта уже идет восстановление. Проверьте почту, чтобы узнать, когда оно завершится.",
    sign_in_rescue_failed:
      "Не удалось начать восстановление. Проверьте подключение и повторите попытку.",
    sign_in_rescue_only:
      "Ни одно из ваших устройств не может подтвердить этот вход, поэтому введите код восстановления, чтобы вернуть доступ.",
    sign_in_code_or_rescue:
      "Ни одно из ваших устройств не может подтвердить этот вход. Введите код из Aster Guard на одном из ваших устройств или используйте код восстановления.",
    sign_in_no_approver_title: "Подтвердите, что это вы",
    setup_on_phone:
      "Чтобы включить Aster Guard, откройте приложение Aster Mail на телефоне и перейдите в «Настройки» > «Aster Guard». После этого телефон будет подтверждать новые входы.",
    setup_on_phone_done: "OK",
    error_setup_on_phone:
      "Чтобы включить Aster Guard, откройте приложение Aster Mail на телефоне и перейдите в «Настройки» > «Aster Guard». Здесь включить его нельзя.",
    error_phone_device_required:
      "Чтобы включить эту настройку, сначала добавьте телефон в Aster Guard в приложении Aster Mail.",
    error_no_approver:
      "Ни одно из ваших устройств Aster Guard не может это подтвердить. Выйдите, войдите снова и используйте код восстановления.",
    sign_in_no_method:
      "Ни одно устройство не может подтвердить этот вход, а у аккаунта нет кода восстановления. Чтобы вернуть доступ, сбросьте пароль с помощью ключа восстановления.",
    sign_in_on_hold:
      "Вход в этот аккаунт приостановлен, потому что несколько запросов остались без ответа. Повторите попытку примерно через час.",
    sign_in_rescue_started:
      "Восстановление начато. Вы сможете войти после {{date}}. До этого любое устройство, на котором выполнен вход, может его остановить.",
    sign_in_back: "Вернуться ко входу",
    link_device_needs_approver:
      "Для этого аккаунта включен Guard, поэтому новые устройства должно подтверждать устройство с Guard. Откройте Aster на устройстве, где настроен Guard, и повторите попытку.",
    link_device_keys_changed:
      "Ключи устройства изменились во время привязки. Начните заново с новым кодом.",
    link_device_replace_old:
      "Это устройство уже привязано к вашему аккаунту со старыми ключами. Чтобы привязать его снова, сначала отзовите старую привязку.",
    link_device_replace_button: "Отозвать старую привязку и продолжить",
    link_device_replace_failed:
      "Не удалось отозвать старую привязку. Отзовите её в разделе Настройки > Конфиденциальность и безопасность > Доверенные устройства и повторите попытку.",
    link_device_replace_held:
      "Aster Guard удерживает удаление старой привязки, чтобы защитить ваш аккаунт. Когда удержание закончится, привяжите это устройство снова.",
    link_device_not_allowed:
      "Это устройство уже привязано к вашему аккаунту со старыми ключами. Отзовите его в разделе Настройки > Конфиденциальность и безопасность > Доверенные устройства, а затем привяжите снова.",
    mail_app_activates_at:
      "Ваш аккаунт подтвердил это устройство. Оно включится {{date}} и тогда выполнит вход. Не закрывайте Aster.",
    mail_app_activation_title: "Ожидание включения устройства",
    approve_title: "Это вы входите в аккаунт?",
    approve_description:
      "Новое устройство пытается войти в ваш аккаунт. Подтверждайте, только если вход начали вы.",
    approve_device_label: "Устройство",
    approve_location_label: "Местоположение",
    approve_time_label: "Время",
    approve_device: "{{browser}} на {{os}}",
    approve_unknown_device: "Неизвестное устройство",
    approve_device_named: "Название: «{{name}}»",
    approve_number_label: "Введите число, показанное на новом устройстве",
    approve_confirm: "Подтвердить",
    approve_deny: "Отклонить",
    approve_wrong_number:
      "Число не совпадает. Проверьте новое устройство и повторите попытку.",
    approve_request_ended:
      "Этот запрос на вход завершен. Чтобы войти, начните заново на новом устройстве.",
    approve_number_rejected:
      "Число не совпадает, поэтому Guard отклонил этот вход. Чтобы войти, начните заново на новом устройстве.",
    approve_unlock_first:
      "Чтобы подтвердить, сначала разблокируйте Aster на этом устройстве.",
    approve_keys_changed:
      "Ключи нового устройства изменились, поэтому Aster не может его подтвердить. Начните новый вход на том устройстве.",
    approve_error: "Aster не удалось отправить ваш ответ. Повторите попытку.",
    approve_approved: "Новое устройство подтверждено",
    approve_denied: "Вход отклонен",
    push_sign_in:
      "Новое устройство хочет войти в ваш аккаунт. Откройте Aster Mail, чтобы проверить.",
    push_activity:
      "В вашем аккаунте новая активность Aster Guard. Откройте Aster Mail, чтобы проверить.",
    push_ended: "Запрос на вход в ваш аккаунт завершен.",
    switch_account_title: "Запрос на вход для другого аккаунта",
    switch_account_message:
      "Для {{email}} ожидает запрос на вход. Переключитесь на этот аккаунт, чтобы проверить его.",
    switch_account_confirm: "Сменить аккаунт",
    link_device_step_up_failed:
      "Aster Guard не удалось подтвердить вашу личность для этого одобрения. Повторите попытку.",
    code_title: "Код Guard",
    code_description:
      "Если новое устройство запросит код Guard, введите этот код на том устройстве. Он меняется каждые 30 секунд.",
    code_copy: "Копировать",
    code_copied: "Код Guard скопирован",
    code_unavailable:
      "На этом устройстве нет кода Guard. Чтобы он появился здесь, подтвердите это устройство с устройства, где уже есть Aster Guard.",
    code_seconds_left: "Сменится через {{seconds}} с",
    setup_step_counter: "Шаг {{step}} из 3",
    setup_choose_title: "Выберите защиту",
    setup_choose_description:
      "Aster Guard запрашивает подтверждение на доверенном устройстве, прежде чем важные изменения аккаунта вступят в силу. Эти настройки можно изменить позже.",
    setup_new_device_approval: "Подтверждать новые устройства",
    setup_new_device_approval_description:
      "Новое устройство сможет войти, только когда вы подтвердите его на устройстве, которым уже пользуетесь.",
    setup_approve_mail_apps: "Подтверждать почтовые приложения",
    setup_approve_mail_apps_description:
      "Новые подключения Bridge и токены SMTP работают только после вашего подтверждения.",
    setup_hold_changes: "Задерживать важные изменения",
    setup_hold_changes_description:
      "Важные изменения применяются с задержкой, чтобы у вас было время отменить то, чего вы не делали.",
    setup_scope_forwarding: "Пересылка и правила почты",
    setup_scope_recovery_password: "Способы восстановления и пароль",
    setup_scope_security_export: "Настройки безопасности и экспорт данных",
    setup_recovery_wait: "Добавить ожидание при восстановлении аккаунта",
    setup_recovery_wait_description:
      "Восстановление аккаунта ждет 72 часа, и подтвержденные устройства могут его остановить.",
    setup_rescue_title: "Сохраните код восстановления",
    setup_rescue_description:
      "Если вы потеряете все подтвержденные устройства, этот код позволит выключить Aster Guard через 72 часа. Храните его в надежном месте: Aster не сможет показать его снова.",
    setup_rescue_copied: "Код восстановления скопирован",
    setup_rescue_file_heading: "Код восстановления Aster Guard",
    setup_rescue_one_code:
      "Это один код, а не пять отдельных кодов. Когда будете его использовать, введите все 25 символов.",
    setup_rescue_saved: "Я сохранил код восстановления в надежном месте",
    setup_rescue_confirm_label:
      "Чтобы подтвердить, что вы его сохранили, введите последние 5 символов кода восстановления",
    setup_confirm_title: "Включить Aster Guard",
    setup_confirm_description:
      "Чтобы завершить, подтвердите свою личность. Это устройство станет вашим первым подтвержденным устройством.",
    setup_confirm_button: "Включить",
    setup_already_on: "Aster Guard уже включен для этого аккаунта.",
    setup_error: "Не удалось включить Aster Guard. Повторите попытку.",
    setup_wrong_credentials: "Неверный пароль или код. Повторите попытку.",
    setup_code_used:
      "Этот код уже использован. Дождитесь нового кода и повторите попытку.",
    setup_locked:
      "Слишком много попыток. Подождите несколько минут и повторите попытку.",
    setup_done_title: "Aster Guard включен",
    setup_done_description:
      "Когда вы входите на новом устройстве, подтвердите вход здесь или введите код Guard ниже.",
    section_title: "Aster Guard",
    section_description:
      "Подтверждайте новые устройства и задерживайте важные изменения с доверенного устройства.",
    section_set_up: "Настроить",
    section_off: "Выкл.",
    section_on: "Вкл.",
    switches_error:
      "Aster не удалось изменить настройки Guard. Повторите попытку.",
    switches_joined: "Теперь этот браузер может подтверждать входы.",
    switches_paused_until:
      "Запросы на подтверждение приостановлены до {{time}} из-за повторяющихся отклоненных запросов.",
    switches_recovery_wait_pending:
      "Ожидание при восстановлении начнет защищать аккаунт после окончания периода ожидания.",
    switches_no_rescue_code:
      "У вашего аккаунта нет кода восстановления. Без него вы не сможете вернуться в аккаунт, если потеряете все подтверждающие устройства.",
    switches_single_approver:
      "Подтверждать входы может только одно устройство. Если вы его потеряете, для возврата в аккаунт понадобится код восстановления. Чтобы не потерять доступ к аккаунту, добавьте второе подтверждающее устройство и храните код восстановления в надёжном месте.",
    rescue_row_title: "Код восстановления",
    rescue_row_body:
      "Создайте новый код, если вы потеряли свой или считаете, что его видел кто-то другой.",
    rescue_rotate_button: "Создать новый код",
    rescue_rotate_title: "Создать новый код восстановления",
    rescue_rotate_description:
      "Когда новый код вступит в силу, старый перестанет работать. Храните новый код в надежном месте: Aster не сможет показать его снова.",
    rescue_rotate_confirm: "Использовать этот код",
    rescue_rotate_applied: "Ваш новый код восстановления активен.",
    rescue_rotate_held:
      "Ваш новый код восстановления вступит в силу в {{time}}.",
    rescue_rotate_error:
      "Не удалось создать новый код восстановления. Повторите попытку.",
    switches_not_an_approver:
      "Этот браузер не может подтверждать входы или менять Guard. Добавьте его как подтверждающее устройство, чтобы вносить изменения здесь.",
    switches_locked_reason:
      "Изменить это может только подтверждающее устройство.",
    section_info_title: "Об Aster Guard",
    section_info_description:
      "Aster Guard просит доверенное устройство подтверждать каждый новый вход и задерживает рискованные изменения, чтобы вы могли их остановить. Изменить эти настройки может только устройство, которое подтверждает входы. Если переключатели неактивны, этот браузер еще не является подтверждающим устройством. Добавьте его с доверенного устройства.",
    switches_add_this_browser: "Добавить этот браузер",
    switches_join_waiting:
      "На устройстве, которое уже подтверждает входы, введите это число:",
    switches_join_failed: "Этот браузер не добавлен. Повторите попытку.",
    switches_turning_off_at: "Выключится {{time}}",
    devices_title: "Подтверждающие устройства",
    devices_this_device: "Это устройство",
    devices_added_at: "Добавлено {{time}}",
    devices_remove: "Удалить",
    devices_remove_title: "Удалить это устройство?",
    devices_remove_this_device:
      "Это устройство перестанет подтверждать входы и больше не сможет менять настройки Guard.",
    devices_remove_held: "Это устройство будет удалено {{time}}.",
    devices_remove_error:
      "Aster не удалось удалить устройство. Повторите попытку.",
    devices_removed: "Устройство удалено",
    held_title: "Ожидает подтверждения",
    held_applies_at: "Вступит в силу {{time}} ({{left}})",
    held_skip: "Подтвердить сейчас",
    held_cancelled: "Изменение отменено.",
    held_skipped: "Изменение применено.",
    held_error: "Aster не удалось обновить это изменение. Повторите попытку.",
    held_already_ended:
      "Это изменение уже завершено, поэтому отменять было нечего.",
    held_stale:
      "Aster не удалось применить это изменение, потому что ваш аккаунт изменился после запроса.",
    held_toast: "Задержано до {{time}}",
    held_toast_confirm:
      "Подтвердите это изменение на этом устройстве, чтобы применить его сейчас. Иначе оно применится {{time}}.",
    held_view: "Посмотреть",
    held_kind_forwarding_change: "Изменение пересылки",
    held_kind_mail_rule_change: "Изменение правила почты",
    held_kind_mail_app_activation: "Новое почтовое приложение",
    held_kind_guard_device_remove: "Удаление подтверждающего устройства",
    held_kind_recovery_email_change: "Изменение резервной почты",
    held_kind_recovery_phone_change: "Изменение резервного телефона",
    held_kind_password_change: "Смена пароля",
    held_kind_second_factor_off: "Двухфакторная аутентификация выключена",
    held_kind_data_export: "Экспорт данных",
    held_kind_pgp_export: "Экспорт ключа PGP",
    held_kind_guard_switches_off: "Защита Guard выключена",
    held_kind_account_recovery: "Восстановление аккаунта",
    held_kind_rescue: "Восстановление Guard",
    held_kind_rescue_code_rotation: "Новый код восстановления",
    held_kind_unknown: "Изменение аккаунта",
    not_me: "Это был не я",
    panic_title: "Защитите аккаунт",
    panic_description:
      "Guard завершит все сеансы и отключит все устройства, которые не были подтверждены раньше этого, удалит более новые подтверждающие устройства, отменит отложенные изменения и приостановит запросы на вход на час.",
    panic_confirm: "Защитить аккаунт",
    panic_done_title: "Ваш аккаунт защищен",
    panic_done_info_title: "Что произошло",
    panic_done_info_description:
      "Вы сообщили Aster Guard, что вашим аккаунтом может пользоваться кто-то другой. Чтобы закрыть ему доступ, Guard завершил все сеансы, не подтвержденные до этого устройства, удалил подтверждающие устройства, добавленные позже, и отменил все отложенные изменения. Почта, контакты и настройки не изменились. Теперь смените пароль, потому что тот, кто вошел, может его знать.",
    panic_done_description: "Guard защитил ваш аккаунт, и вот что он изменил.",
    panic_signed_out_sessions: "Завершено сеансов: {{count}}",
    panic_removed_devices: "Удалено устройств: {{count}}",
    panic_cancelled_changes: "Отменено изменений: {{count}}",
    panic_change_password: "Сменить пароль",
    panic_password_later:
      "Чтобы сменить пароль, используйте устройство, которое подтверждает входы не меньше 7 дней.",
    panic_error: "Aster не удалось защитить аккаунт. Повторите попытку.",
    panic_needs_approver:
      "Чтобы использовать эту функцию, откройте Aster Mail на одном из подтверждающих устройств.",
    recovery_held_title: "Восстановление отложено",
    recovery_held_body:
      "Guard задерживает восстановление аккаунта на 72 часа. Новый пароль вступит в силу {{time}}, если подтверждающее устройство не остановит его.",
    rescue_waiting_title: "Идет восстановление",
    rescue_applied_title: "Восстановление завершено",
    rescue_applied_body:
      "Aster Guard выключен. Войдите с паролем, а затем снова настройте Guard, чтобы защитить аккаунт.",
    rescue_sign_in: "Войти",
    rescue_stopped_title: "Восстановление остановлено",
    rescue_stopped_body:
      "Устройство, на котором выполнен вход в ваш аккаунт, остановило это восстановление, поэтому Aster Guard остается включенным.",
    veto_title: "Остановить восстановление",
    veto_working: "Остановка восстановления…",
    veto_done_title: "Восстановление остановлено",
    veto_done_body:
      "Восстановление остановлено, Aster Guard остается включенным. Чтобы защитить аккаунт, смените пароль.",
    veto_invalid: "Срок действия ссылки истек, или она уже использована.",
    veto_error:
      "Не удалось остановить восстановление. Повторите попытку или войдите на подтвержденном устройстве, чтобы остановить его.",
    veto_sign_in: "Перейти ко входу",
    veto_prompt:
      "Если вы не запрашивали отключение Aster Guard или восстановление аккаунта, остановите запрос сейчас. Aster Guard останется включенным.",
    veto_confirm: "Остановить запрос",
    rescue_banner: "Кто-то начал восстановление, которое выключит Aster Guard.",
    rescue_banner_stop: "Остановить восстановление",
    rescue_banner_stopped:
      "Вы остановили восстановление, и Aster Guard остается включенным. Если вы его не запускали, немедленно смените пароль.",
    rescue_banner_error:
      "Не удалось остановить восстановление. Повторите попытку.",
    criterion_guard: "Подтверждение новых устройств с Aster Guard",
    criterion_guard_turning_off: "Выключается",
    approve_request_label: "Сведения о запросе на вход",
    approve_expires_in: "Истекает через {{time}}",
    approve_expired_chip: "Истёк",
    approve_approved_body: "Новое устройство теперь может завершить вход.",
    approve_denied_body:
      "Новое устройство не может войти. Если это были не вы, смените пароль, чтобы защитить аккаунт.",
    approve_unknown_location: "Неизвестное местоположение",
    held_empty_title: "Нет отложенных изменений",
    held_empty_body:
      "Когда Guard откладывает важное изменение, оно появляется здесь, и вы можете его отменить.",
    held_count: "Отложено: {{count}}",
    held_status_chip: "Отложено",
    held_urgent_chip: "Требует внимания",
    held_urgent_body:
      "Если это сделали не вы, отмените сейчас и защитите аккаунт.",
    held_progress_label: "Период ожидания",
    setup_hold_scopes_title: "Какие изменения откладывать",
    sign_in_waiting_chip: "Ожидание подтверждения",
    panic_will_sign_out: "Завершает все новые и неподтвержденные сеансы",
    panic_will_remove_devices:
      "Удаляет подтверждающие устройства, добавленные позже",
    panic_will_cancel_changes: "Отменяет все отложенные изменения",
    section_protections_count: "Включено защит: {{on}} из {{total}}",
    section_on_description:
      "Ваши подтверждённые устройства защищают входы и важные изменения.",
    intro_title: "Aster Guard",
    intro_lead:
      "С Aster Guard ваши собственные устройства подтверждают каждый новый вход, а рискованные изменения ждут, чтобы вы могли их остановить.",
    intro_approve_title: "Подтверждайте новые входы",
    intro_approve_body:
      "Введите число с нового устройства на телефоне, которому вы доверяете.",
    intro_hold_title: "Задерживайте рискованные изменения",
    intro_hold_body:
      "Изменения пароля, восстановления и пересылки ждут, пока вы не подтвердите их на доверенном устройстве, чтобы вы могли их остановить.",
    intro_rescue_title: "Сохраните код восстановления",
    intro_rescue_body:
      "Если вы потеряете все устройства, код восстановления вернет вас в аккаунт, и никто в Aster не может выключить Guard вместо вас.",
    intro_note:
      "Aster Guard бесплатен на любом тарифе, а настройка занимает около минуты.",
    intro_start: "Настроить Aster Guard",
    intro_not_now: "Не сейчас",
    section_header_on: "Aster Guard включен",
    section_header_off: "Aster Guard выключен",
    section_header_on_description:
      "Новые входы нужно подтвердить на одном из ваших устройств.",
    section_more_devices: "+{{count}}",
    section_protections_title: "Защита",
    section_off_description:
      "Aster Guard выключен. Настройте его, чтобы подтверждать новые устройства с доверенного устройства.",
    setup_scope_forwarding_description:
      "Новые адреса пересылки и изменения правил почты применяются после ожидания.",
    setup_scope_recovery_password_description:
      "Смена пароля и новые адреса или номера для восстановления применяются после ожидания.",
    setup_scope_security_export_description:
      "Отключение двухфакторной аутентификации и экспорт данных или ключей применяются после ожидания.",
    panic_sessions_label: "сеансов завершено",
    panic_sessions_label_one: "сеанс завершён",
    panic_sessions_label_few: "сеанса завершено",
    panic_sessions_label_many: "сеансов завершено",
    panic_sessions_label_other: "сеансов завершено",
    panic_devices_label: "устройств удалено",
    panic_devices_label_one: "устройство удалено",
    panic_devices_label_few: "устройства удалено",
    panic_devices_label_many: "устройств удалено",
    panic_devices_label_other: "устройств удалено",
    panic_changes_label: "изменений отменено",
    panic_changes_label_one: "изменение отменено",
    panic_changes_label_few: "изменения отменено",
    panic_changes_label_many: "изменений отменено",
    panic_changes_label_other: "изменений отменено",
    error_paused:
      "Aster Guard приостановил этот запрос после слишком большого числа попыток. Повторите попытку в {{time}}.",
    error_paused_soon:
      "Aster Guard приостановил этот запрос после слишком большого числа попыток. Повторите попытку чуть позже.",
    error_too_many:
      "Сейчас для этого аккаунта слишком много запросов на вход. Повторите попытку в {{time}}.",
    error_too_many_soon:
      "Сейчас для этого аккаунта слишком много запросов. Подождите немного и повторите попытку.",
    error_request_gone:
      "Срок действия запроса истек, или на него уже ответили на другом устройстве.",
    error_device_required:
      "Это может сделать только подтвержденное устройство. Используйте устройство, подтвержденное в Aster Guard.",
    error_not_allowed:
      "Это устройство не может выполнить это действие. Используйте другое подтвержденное устройство.",
    error_disabled:
      "Aster Guard выключен для этого аккаунта, поэтому подтверждать нечего.",
    error_request_conflict:
      "Другое устройство изменило этот запрос в то же время. Обновите страницу и повторите попытку.",
    error_last_device:
      "Это единственное устройство, подтвержденное в Aster Guard, поэтому его нельзя удалить или вывести из аккаунта. Сначала подтвердите другое устройство или выключите Aster Guard.",
    error_backup_device_required:
      "Чтобы включить Aster Guard, сначала войдите в Aster на втором устройстве, например на телефоне или другом компьютере.",
    step_phone_title: "Включите на телефоне",
    step_phone_body:
      "Откройте Aster Mail и перейдите в «Настройки» > Aster Guard.",
    step_device_title: "Добавьте второе устройство",
    step_device_body:
      "Войдите на другом телефоне или компьютере, чтобы иметь запасное устройство.",
    error_device_pending:
      "Это устройство сможет подтверждать запросы с {{time}}.",
    error_device_pending_soon:
      "Это устройство еще не подтверждено. Через несколько минут оно сможет подтверждать запросы.",
    error_held:
      "Aster Guard задерживает это изменение для защиты вашего аккаунта. Оно вступит в силу в {{time}}, если вы его не отмените.",
    error_held_soon:
      "Aster Guard задерживает это изменение для защиты вашего аккаунта. Оно скоро вступит в силу, если вы его не отмените.",
    error_upgrade:
      "Эта версия Aster Mail устарела. Обновите приложение и повторите попытку.",
    error_action_invalid:
      "Aster Guard не удалось проверить подпись этого устройства. Перезагрузите страницу и повторите попытку.",
    error_step_up: "Чтобы продолжить, еще раз подтвердите свою личность.",
    step_up_password_wrong: "Неверный пароль.",
    step_up_password_wrong_held:
      "Неверный пароль. Пока смена пароля задержана, введите текущий пароль, а не новый.",
    step_up_code_wrong:
      "Неверный код аутентификатора. Введите текущий код из приложения-аутентификатора.",
    step_up_code_required:
      "Введите 6-значный код из приложения-аутентификатора.",
    step_up_key_failed:
      "Не удалось проверить ключ безопасности. Повторите попытку.",
    step_up_attempts_left:
      "Осталось попыток до блокировки аккаунта на 15 минут: {{count}}.",
    step_up_attempts_left_one:
      "Осталась 1 попытка до блокировки аккаунта на 15 минут.",
    step_up_attempts_left_other:
      "Осталось попыток до блокировки аккаунта на 15 минут: {{count}}.",
    step_up_locked:
      "Слишком много неверных попыток, поэтому аккаунт заблокирован. Повторите попытку в {{time}}.",
    step_up_locked_soon:
      "Слишком много неверных попыток. Подождите немного и повторите попытку.",
    step_up_description_password_held:
      "Смена пароля задержана. Чтобы подтвердить, что это вы, введите текущий пароль, а не новый. Если вы используете приложение-аутентификатор, введите и его код.",
    error_device_keys:
      "Ключи Aster Guard на этом устройстве недействительны. Удалите устройство из Aster Guard и добавьте его снова.",
    error_device_unknown:
      "Aster Guard не распознает это устройство. Добавьте его снова в настройках Aster Guard.",
    error_veto_invalid:
      "Это восстановление уже нельзя остановить, потому что оно завершено или уже остановлено.",
    error_offline:
      "Нет подключения к сети. Проверьте подключение и повторите попытку.",
    sign_in_where_to_approve:
      "Запрос появится в Aster Mail на ваших подтвержденных устройствах, например на телефоне. Откройте там Aster Mail, чтобы подтвердить его.",
    sign_in_paused_until:
      "Попыток было слишком много, поэтому этот запрос приостановлен до {{time}}.",
    sign_in_again: "Войти снова",
    sign_in_on_hold_title: "Вход приостановлен",
    sign_in_on_hold_until:
      "Вход в этот аккаунт приостановлен, потому что несколько запросов остались без ответа. Повторите попытку в {{time}}.",
    switches_join_denied:
      "Ваше другое устройство отклонило запрос на добавление этого браузера.",
    switches_join_expired:
      "Срок действия запроса на добавление этого браузера истек. Повторите попытку и подтвердите запрос на другом устройстве.",
    setup_who_for:
      "Aster Guard предназначен для аккаунтов с высоким риском. После настройки каждый новый вход нужно подтверждать на подтвержденном устройстве, а выключение Aster Guard занимает 24 часа.",
    setup_only_device_warning:
      "Этот браузер станет вашим единственным подтвержденным устройством. Если вы потеряете к нему доступ, для входа понадобится код восстановления.",
    setup_carry_device_tip:
      "После настройки подтвердите устройство, которое всегда при вас, например телефон.",
    intro_hold_timing_body:
      "Изменения пароля и безопасности ждут 24 часа, переадресация и правила почты ждут 1 час, а изменения восстановления ждут 72 часа, чтобы вы могли их остановить.",
    setup_progress_keys: "Шаг 1 из 3: создание ключей для этого устройства",
    setup_progress_server:
      "Шаг 2 из 3: включение Aster Guard для вашего аккаунта",
    setup_progress_device:
      "Шаг 3 из 3: сохранение этого устройства как подтвержденного",
    setup_retry: "Повторить",
  },
  settings_keywords: {
    date_headers:
      "дата, заголовки, группировка, разделы, сегодня, вчера, неделя, месяц, ранее, свернуть, отправитель, от",
    theme_dark: "темная тема, темный режим, ночной режим, тема",
    theme_light: "светлая тема, светлый режим, тема",
    theme_system:
      "системная тема, автоматическая тема, как на устройстве, системные настройки",
    theme_sync_across_devices:
      "синхронизация темы, тема для устройства, тема устройства, отдельная тема",
    hide_scrollbars:
      "полосы прокрутки, скрыть полосы прокрутки, прокрутка, скроллбар",
    custom_theme_colors_title:
      "цветовая тема, фиолетовый, зеленый, розовый, оранжевый, бирюзовый, индиго, янтарный, голубой, сланцевый, aster синий, синий, лаймовый, фуксия, пурпурный, изумрудный, черный, темный, oled, акцентный цвет",
    custom_theme_title:
      "свой цвет, палитра, базовый цвет, своя палитра, starplan, премиум тема",
    fonts_title: "шрифты, гарнитура, типографика",
    fill_all_icons: "значки с заливкой, стиль значков, иконки",
    font_choice_title:
      "смена шрифта, гарнитура, семейство шрифтов, шрифт, starplan",
    writing_font_title: "шрифт редактора, набор",
    email_font_choice_title:
      "моноширинный, mono, шрифт писем, шрифт для чтения, шрифт сообщений, courier",
    density: "плотность, компактный, удобный, просторный",
    settings_search_language: "язык, локаль, регион",
    date_format: "формат даты, дд/мм/гггг, мм/дд/гггг, вид даты",
    time_format: "12 часов, 24 часа, часы, формат времени",
    time_zone: "часовой пояс, utc, регион, местное время",
    alias_display_name_label:
      "изменить имя, имя пользователя, ник, фото профиля, аватар, картинка, сменить фото",
    common_recovery_email_label:
      "резервная почта, почта для восстановления, почта для сброса, забыл пароль",
    session_timeout:
      "автовыход, автоматический выход, тайм-аут бездействия, выход по таймеру",
    timeout_duration:
      "длительность сеанса, выход через, время простоя, время бездействия",
    key_rotation_interval:
      "автоматическая смена ключей, график смены, возраст ключа, частота смены",
    key_history_limit:
      "старые ключи, хранить предыдущие ключи, архив ключей, количество ключей",
    common_delete_account:
      "удалить аккаунт, закрыть аккаунт, удаление учетной записи",
    font_size: "размер шрифта, крупный текст, масштаб, размер текста",
    reduce_motion: "уменьшить движение, анимации, переходы",
    high_contrast:
      "контраст, высокий контраст, видимость, специальные возможности",
    common_change_password_label:
      "сменить пароль, сбросить пароль, обновить пароль",
    criterion_two_factor:
      "2FA, totp, приложение аутентификатор, otp, google authenticator, двухфакторная аутентификация",
    settings_search_passkeys:
      "ключи доступа, passkey, FIDO, webauthn, биометрия, face id, touch id, отпечаток пальца, аппаратный ключ, YubiKey, fido2, ключ безопасности, usb ключ, переименовать ключ",
    backup_codes: "резервные коды, коды восстановления, одноразовые коды",
    settings_search_account_recovery:
      "восстановить аккаунт, забыл пароль, способы восстановления, восстановление доступа",
    feature_recovery_codes:
      "создать коды заново, резервные коды, фраза восстановления, одноразовые коды, коды восстановления",
    settings_search_active_sessions:
      "активные сеансы, выйти на всех устройствах, выйти везде, история входов",
    link_device:
      "добавить устройство, связать устройство, войти на другом устройстве, код устройства",
    account_security_review_cta:
      "проверка безопасности, оценка защиты, защита аккаунта",
    export_public_key_label:
      "скачать открытый ключ, поделиться открытым ключом, алгоритм ключа, ecc, curve25519, rsa, алгоритм",
    export_private_key_label:
      "скачать закрытый ключ, резервная копия закрытого ключа, импорт ключа, загрузить ключ, восстановить ключ",
    rotate_keys_now:
      "смена ключа шифрования, ротация ключей, новый ключ, перевыпустить ключ",
    feature_recovery_codes_encryption:
      "создать коды заново, резервные коды, коды восстановления",
    storage_format_title: "формат хранения, ipfs, децентрализованный",
    attach_public_key_title:
      "прикрепить открытый ключ, поделиться ключом, файл ключа pgp, asc",
    obscure_subject_title:
      "скрыть тему, защищенные заголовки, зашифрованная тема, шифрование темы",
    trusted_devices:
      "доверенные устройства, запомненные устройства, список устройств",
    trusted_devices_revoke:
      "отозвать устройство, удалить устройство, убрать доверие",
    sign_out_all_other:
      "выйти с устройства, выйти на других устройствах, выйти везде",
    create_alias:
      "новый псевдоним, добавить псевдоним, создать алиас, скрытый адрес",
    settings_search_custom_domain:
      "свой домен, добавить домен, настройка домена",
    domain_purchase_banner_cta:
      "купить домен, зарегистрировать домен, поиск домена, новый домен",
    verify_all_records:
      "проверка домена, подтвердить домен, настройка DNS, проверить записи",
    settings_search_dns_records: "записи DNS, mx запись, DKIM, SPF, dmarc",
    common_delete_alias:
      "удалить псевдоним, отключить псевдоним, удалить алиас",
    current_plan: "тариф, подписка, уровень, текущий тариф",
    manage_plan: "повысить тариф, апгрейд, сменить тариф, pro, star, supernova",
    cancel_subscription: "отменить, отмена подписки, понизить тариф",
    settings_search_payment_method:
      "способ оплаты, банковская карта, добавить карту, обновить карту",
    billing_history: "счета, чеки, прошлые платежи, история платежей",
    settings_search_storage_add_on:
      "купить место, дополнительное место, больше места, расширение хранилища",
    your_referral_link:
      "реферальный код, код приглашения, поделиться кодом, реферальная ссылка",
    copy_link: "пригласить друга, реферал, поделиться, копировать ссылку",
    gmail_import: "импорт из gmail, импорт google, перенос из gmail",
    outlook_import: "импорт из outlook, импорт microsoft, перенос из outlook",
    manual_import:
      "импорт через IMAP, импорт IMAP, импорт pop3, перенос IMAP, mbox, eml, proton, protonmail, ручной импорт",
    bridge_app_name:
      "скачать Bridge, установщик, Bridge для компьютера, thunderbird, apple mail, mac mail",
    bridge_cli_name:
      "cli, командная строка, терминал, headless, ssh, сервер, aster-bridge",
    smtp_tokens:
      "настройки SMTP, сервер SMTP, порт SMTP, исходящая почта, настройки IMAP, сервер IMAP, порт IMAP, входящая почта, pop3, jmap",
    settings_search_connect_apple_mail:
      "настройка apple mail, mac mail, подключить apple mail",
    common_push_notifications:
      "push-уведомления, включить уведомления, отключить уведомления",
    ext_v2_notify_sources_title:
      "источники уведомлений, внешние аккаунты, подключенные аккаунты, уведомления аккаунта",
    notification_sound:
      "звук новой почты, звук, сигнал, воспроизводить звук, без звука, звук уведомлений",
    iconic_sounds:
      "звуковые эффекты, звук, сигнал, звук отправки, отмена отправки, звуки aster",
    badge_count_setting:
      "счетчик на значке, значок приложения, число непрочитанных, бейдж",
    toast_position:
      "положение уведомлений, положение всплывающего окна, справа вверху, справа внизу, слева вверху, слева внизу",
    add_signature: "новая подпись, создать подпись, добавить подпись",
    signature_mode:
      "изменить подпись, режим подписи, подпись html, форматированный текст, подпись простым текстом, автоматически, вручную",
    create_template: "новый шаблон, добавить шаблон, создать шаблон",
    email_templates_title:
      "управление шаблонами, изменить шаблон, удалить шаблон, шаблоны писем",
    settings_search_reading_pane:
      "область чтения, панель просмотра, разделенный вид",
    settings_view_mode:
      "настройки во всплывающем окне, настройки на весь экран, окно настроек, открыть настройки",
    feature_undo_send: "отменить отправку, отозвать письмо, вернуть письмо",
    family_filters_action_mark_read:
      "отметить как прочитанное, прочитано, непрочитано",
    auto_advance:
      "автопереход, следующее письмо, открыть следующее, автооткрытие",
    swipe_actions: "действия смахивания, жест смахивания, свайп",
    alias_pref_unsubscribe_block_contact:
      "заблокировать отправителя, черный список, бан отправителя",
    settings_search_allowlist:
      "список разрешенных, белый список, безопасные отправители, доверенные отправители",
    mail_rules_create_rule:
      "добавить правило, новый фильтр, создать фильтр, фильтр, фильтры, фильтр почты, сортировка почты",
    settings_search_auto_label:
      "автоматическая метка, пометить письмо, автометки",
    settings_search_auto_archive: "автоматическое архивирование, автоархив",
    mail_move_to_folder: "переместить в папку, папка, упорядочить",
    smtp_token_generate:
      "токен SMTP, пароль SMTP, пароль приложения, создать токен, отозвать токен SMTP, удалить токен",
    your_feedback:
      "отзыв, сообщить об ошибке, отчет об ошибке, баг-репорт, запрос функции, предложить функцию",
    other_ways_to_reach:
      "получить помощь, обращение в поддержку, связаться с нами, техподдержка",
    developer_mode: "режим разработчика, dev режим, режим отладки",
    network: "сеть, журнал запросов, логи api, подключение",
    updates_check_now: "проверить обновления, обновить сейчас, новая версия",
    settings_search_auto_update:
      "автоматические обновления, автообновление, обновлять автоматически",
    updates_release_notes: "примечания к выпуску, список изменений, что нового",
    storage_member_allocation_title:
      "семейное хранилище, распределить место, место для участника",
    family_invite_member:
      "пригласить члена семьи, добавить участника, пригласить участника",
    fam_org_tab_members: "управление членами семьи, члены семьи, участники",
    fam_kids_tab: "детские аккаунты, аккаунт ребенка, дети",
    email_view_mode:
      "всплывающее окно, разделенный вид, полная страница, открыть письмо, вид чтения",
    close_popup_on_outside_click:
      "всплывающее окно, клик снаружи, закрыть окно, скрыть",
    open_popup_maximized: "всплывающее окно, весь экран, развернуть",
    compose_window_mode:
      "плавающее окно, написание на весь экран, свернутое окно письма, вид окна письма",
    reduce_transparency: "прозрачность, размытие, непрозрачный",
    underline_links: "ссылки, подчеркивание, подчеркивать ссылки",
    dyslexia_friendly_font: "дислексия, opendyslexic, удобочитаемый шрифт",
    text_spacing:
      "межбуквенный интервал, высота строки, интервалы, межстрочный интервал",
    compact_mode: "компактный режим, плотность, отступы, больше содержимого",
    common_enable_shortcuts:
      "сочетания клавиш, горячие клавиши, привязки клавиш, навигация с клавиатуры, экранный диктор, специальные возможности",
    common_keyboard_shortcuts:
      "список сочетаний, список горячих клавиш, все сочетания клавиш",
    low_network_mode_label:
      "сеть, производительность, медленное соединение, лимитное подключение, экономия трафика, простой текст, пропускная способность, офлайн",
    primary_address_label: "адрес почты, основной адрес, главный адрес",
    change_address: "переименовать, новый адрес, сменить почту, сменить адрес",
    common_inactivity_window: "автовыход, тайм-аут сеанса, бездействие",
    common_reset_all_settings:
      "по умолчанию, восстановить по умолчанию, сброс к заводским, сбросить настройки",
    settings_search_quiet_hours:
      "не беспокоить, тихие часы, тишина, расписание, без звука",
    toast_duration:
      "длительность уведомления, длительность всплывающего окна, как долго",
    notification_content:
      "конфиденциальность, скрыть отправителя, скрыть тему, предпросмотр уведомления, экран блокировки, содержимое",
    new_emails:
      "уведомление о новой почте, оповещение о входящих, новые письма",
    replies: "ответы, уведомления об ответах",
    send_test_notification:
      "тестовое уведомление, проверить уведомление, отправить тест",
    muted_categories:
      "отключить категорию, заглушить категорию, акции, рассылки, соцсети, уведомления, покупки, обсуждения, финансы, путешествия, шопинг, промо, обновления",
    translate_incoming:
      "перевод, перевести, язык, bergamot, переводить входящие",
    translate_my_languages:
      "известные языки, не переводить, языки, которые вы читаете",
    translate_never_languages:
      "никогда не переводить, пропустить перевод, исключить язык",
    translation_packs:
      "языковой пакет, скачать, хранилище, офлайн, удалить модели",
    conversation_grouping:
      "цепочка, вид цепочек, группировать письма, группировка по цепочкам, вид переписки, ветки",
    conversation_order: "сначала старые, сначала новые, порядок в цепочке",
    thread_count_position:
      "число писем в цепочке, положение счетчика, позиция бейджа",
    reading_pane_position:
      "панель просмотра, справа, снизу, скрыта, положение области чтения",
    force_dark_mode_emails:
      "темные письма, инвертировать письмо, темный режим для писем",
    sidebar_width:
      "размер боковой панели, ширина панели, ширина боковой панели",
    minimize_sidebar: "свернуть боковую панель, скрыть боковую панель",
    show_reply_buttons:
      "кнопка ответить, кнопка переслать, скрыть ответить, меньше лишнего",
    show_inbox_footer:
      "нижняя панель, полоса хранилища, скрыть нижнюю панель, футер",
    show_side_panel:
      "панель контактов, боковая панель, отключить боковую панель",
    reset_sidebar_layout:
      "сбросить боковую панель, боковая панель по умолчанию, восстановить боковую панель",
    sidebar_layout:
      "порядок боковой панели, скрыть папки, скрыть метки, скрыть псевдонимы, скрыть элементы панели, сортировка панели, левая панель",
    default_reply: "ответить всем, ответить отправителю, ответ по умолчанию",
    auto_save_recipients_to_contacts:
      "автосохранение контактов, недавние получатели, сохранять контакты автоматически, адресная книга",
    reactions_enabled: "реакции, реакции emoji, палец вверх, лайк",
    emoji_skin_tone: "emoji, эмодзи, тон кожи, реакции, рука, цвет",
    purge_locked_folder_on_delete:
      "очистить папку, уничтожить почту, удалить защищенную папку, удалить навсегда",
    protected_folders:
      "пароль папки, заблокировать папку, режим блокировки папки, разблокировать, защищенные папки",
    folder_lock_mode:
      "блокировать при выходе, разблокировано на сеанс, режим блокировки",
    cancellation_period:
      "задержка отмены отправки, окно отмены, секунды, задержка отправки, отложить отправку, запланированная отправка",
    confirm_delete: "подтверждение удаления, спрашивать перед удалением",
    confirm_permanent_delete:
      "подтверждение окончательного удаления, спрашивать перед удалением навсегда",
    confirm_archive:
      "подтверждение архивирования, спрашивать перед архивированием",
    confirm_spam: "подтверждение спама, спрашивать перед пометкой спама",
    spam_filter_enabled:
      "спам-фильтр, фильтр нежелательной почты, нежелательная почта, настройки спама, чувствительность спам-фильтра, низкая средняя высокая",
    tracking_protection_enabled:
      "блокировка трекеров, защита конфиденциальности, защита от отслеживания",
    block_spy_pixels:
      "пиксель отслеживания, шпионский пиксель, пиксель 1x1, отслеживание открытий",
    block_tracking_links:
      "utm, отслеживание ссылок, удалить параметры, очистка ссылок",
    remote_image_loading:
      "блокировать внешние изображения, загружать изображения, внешние картинки, спрашивать перед загрузкой",
    block_remote_fonts_label: "внешние шрифты, веб-шрифты, блокировать шрифты",
    block_remote_css_label:
      "внешние таблицы стилей, удаленные стили, блокировать CSS",
    image_cache_label:
      "кэш изображений, сохраненные изображения, хранить изображения",
    image_prefetch_label:
      "предзагрузка изображений, загружать изображения при получении, отслеживание открытий",
    image_cache_clear_label:
      "очистить сохраненные изображения, очистить кэш изображений",
    strip_exif_on_compose_label:
      "exif, удаление метаданных, конфиденциальность фото, метаданные изображений",
    send_error_reports_label:
      "телеметрия, диагностика, отчеты о сбоях, отчеты об ошибках",
    prefer_plain_text_label:
      "текстовая версия, текстовая альтернатива, multipart, простой текст",
    html_rendering_mode_label:
      "только простой текст, отключить html, блокировать html",
    settings_search_app_lock:
      "блокировка PIN, заблокировать приложение, PIN-код, блокировка приложения",
    settings_search_duress_pin:
      "тревожный PIN, ложный PIN, принуждение, экстренный PIN",
    plan_feat_vanguard:
      "Vanguard, расширенная защита, блокировка, режим блокировки",
    info_login_alerts_title:
      "уведомление о новом входе, оповещения о входе, предупреждение о входе",
    external_link_warnings:
      "предупреждение о ссылке, подозрительные ссылки, подтверждать ссылки, внешние ссылки",
    unsubscribe_confirm: "отписаться, подтверждать отписку, рассылки",
    settings_search_vacation_reply:
      "автоответ, вне офиса, отсутствие, сообщение об отсутствии, автоответчик, отпуск",
    auto_forward_tab_label:
      "пересылка, автоматическая пересылка, пересылка почты, переслать письмо, пересылать всю почту, перенаправление почты",
    settings_search_external_accounts:
      "подключенные аккаунты, синхронизация gmail, сбор почты, другой почтовый ящик",
    export_title:
      "скачать почту, резервная копия писем, mbox, eml, экспорт контактов, takeout, менеджер подписок, отписаться, рассылки, списки рассылки",
    folder_retention_add:
      "автоочистка папки, срок хранения, автоудаление, очистить папку, удалить старые письма, истечение писем, старше чем",
    inbox_categories:
      "вкладки, вкладки категорий, сортировка входящих, основные, акции, рассылки, соцсети, уведомления, покупки, обсуждения, финансы, путешествия, шопинг, промо",
    learn_from_category_moves:
      "обучение, запомненные отправители, запомнить категорию, автосортировка, категория отправителя, забыть, очистить запомненных отправителей, сбросить запомненные категории",
    custom_categories_title:
      "добавить категорию, новая категория, своя вкладка, свои категории",
    settings_search_ghost_aliases:
      "режим призрака, временный псевдоним, временная почта, одноразовый адрес, создать призрачный псевдоним, анонимный адрес, скрытый адрес, скрыть почту, анонимная почта",
    ghost_aliases_compose_cta: "написать в режиме призрака, анонимная отправка",
    settings_search_directories:
      "каталоги, ключ каталога, автосоздание псевдонимов, шаблонный псевдоним, каталог catch-all",
    catch_all_label:
      "адрес catch-all, catch-all, подстановочный, любой адрес, сборный адрес",
    settings_search_credits:
      "баланс кредитов, пополнить, реферальные кредиты, транзакции, кредиты на продление, кредиты",
    settings_search_build_info:
      "версия, выпуск, номер сборки, окружение, платформа",
    crypto_status:
      "хранилище ключей, отпечаток, возраст ключа, WKD, сервер ключей, kdf, криптографический статус",
    email_statistics:
      "всего писем, занятое место, число непрочитанных, статистика",
    service_worker: "sw, кэш, pwa, офлайн, service worker",
    vision: "зрение, видимость, контраст, слабое зрение",
    reading: "чтение, удобочитаемость, текст, комфорт чтения",
    motion_layout: "анимация, движение, макет, плотность",
    low_network_mode_section_title:
      "скорость, медленно, быстро, производительность, трафик",
    display_name:
      "имя, полное имя, ваше имя, имя отправителя, профиль, отображаемое имя",
    badges_show_on_profile: "значок, профиль, награда, показывать в профиле",
    badges_show_in_signature: "значок, подпись, награда",
    badges_active_badge: "значок, награда, достижение, выбрать значок",
    common_recovery_email:
      "резервная почта, почта для восстановления, почта для сброса, забыл пароль",
    recovery_email_reminder:
      "напоминание о резервной почте, напоминание о восстановлении, скрыть напоминание, больше не показывать",
    auth_profile_color: "цвет аватара, цвет профиля, цвет инициалов",
    alias_delivery_folder:
      "доставлять в, папка, место назначения, маршрут почты псевдонима",
    alias_delivery_label: "метка, тег, метка псевдонима",
    alias_apply_existing:
      "существующая почта, сортировать старую почту, применить к старым письмам",
    alias_note_label: "заметка, памятка, комментарий, описание",
    alias_watch_label:
      "предупреждение, оповещение, неожиданный отправитель, утечка адреса, спам",
    common_websites: "сайты, веб-сайты, регистрации, используемые домены",
    alias_sent_mail_label:
      "отправленная почта, отправлено с псевдонима, исходящие",
    alias_rules_title:
      "правила псевдонима, фильтры, фильтр псевдонима, правила",
    alias_sender_pin_mode_label:
      "закрепить отправителя, привязка отправителя, разрешенные отправители, заблокировать отправителя, режим",
    alias_pref_section:
      "настройки псевдонимов, параметры псевдонимов по умолчанию, опции псевдонимов, настройки",
    alias_pref_default_domain:
      "домен псевдонима, домен по умолчанию, домен нового псевдонима",
    alias_pref_sender_format:
      "формат отправителя, имя отправителя, пересланный отправитель, формат отображения",
    alias_pref_readable_reverse:
      "обратный псевдоним, псевдоним для ответа, адрес отправителя",
    alias_pref_unsubscribe_action:
      "отписаться, кнопка отписки, рассылка, отказ от подписки",
    alias_pref_disabled_response:
      "возврат, отклонить, заблокированная почта, отключенный псевдоним, отказ в доставке",
    alias_pref_delete_action:
      "удалить псевдоним, убрать псевдоним, корзина псевдонимов",
    sending_blocks_title:
      "отправка с псевдонима, отключить отправку, блокировать отправку, только прием",
    email_aliases:
      "псевдоним, псевдонимы, алиасы, альтернативный адрес, скрытый адрес, адрес пересылки",
    alias_directories_title:
      "каталог, автосоздание, подстановочный, псевдоним catch-all, каталоги",
    allowlist_title:
      "список разрешенных, белый список, безопасные отправители, доверенные отправители, никогда не спам",
    interface_zoom:
      "масштаб, увеличение, размер интерфейса, масштаб интерфейса, крупнее, мельче",
    theme:
      "темная тема, светлая тема, ночной режим, цветовая схема, внешний вид, тема",
    language_format_title: "язык, локаль, регион, формат даты, формат времени",
    language: "локаль, перевод, язык интерфейса, регион, язык",
    week_starts_on:
      "начало недели, понедельник, воскресенье, суббота, первый день, календарь",
    auto_forward_title:
      "пересылка, переслать письмо, перенаправление почты, автоматическая пересылка",
    message_list: "список писем, входящие, список",
    keep_reading_pane_open:
      "область чтения всегда открыта, предпросмотр всегда виден",
    reactions: "реакции, эмодзи, реагировать",
    reading_and_conversations: "чтение, переписка, цепочки, вид входящих",
    calendar_invitations:
      "календарь, приглашение, встреча, событие, добавлять автоматически",
    mark_as_read:
      "статус прочтения, непрочитано, отметить прочитанным, уведомление о прочтении, задержка",
    emails_per_page:
      "размер страницы, на странице, пагинация, результаты, длина списка",
    continuous_scrolling:
      "бесконечная прокрутка, непрерывная прокрутка, сплошной список, страницы, постраничный вывод, загрузить ещё",
    relative_dates:
      "относительные, сегодня, вчера, отметка времени, дата, время",
    show_alias_indicators: "псевдоним, индикатор, значок, доставлено на",
    sender_pictures:
      "аватар, картинка, фото, инициалы, изображение отправителя, профиль",
    sender_logos:
      "компания, логотип, логотипы, favicon, бренд, значок бренда, значок компании",
    translation: "перевести, перевод, язык, иностранный",
    navigation_panel: "боковая панель, навигация, левая панель, папки",
    composing_and_replies: "написание, написать, ответить, ответы",
    compose_from_selected_alias:
      "псевдоним, от, отправитель, написать, новое письмо",
    undo_send:
      "отменить отправку, отозвать письмо, отложить отправку, отмена отправки",
    enable_undo_send:
      "отменить отправку, отозвать письмо, отложить отправку, отмена отправки",
    sent_mail: "отправленные, копии отправленных, сохранять отправленные",
    save_sent_copies:
      "отправленные, копии отправленных, сохранять отправленные",
    confirmations:
      "подтвердить, спрашивать перед, запрос, вы уверены, подтверждения",
    spam_filtering_title: "спам, нежелательная почта, фильтр, спам-фильтр",
    spam_sensitivity:
      "уровень спама, чувствительность фильтра, агрессивный, низкий, средний, высокий",
    auto_delete_spam_after:
      "удалить спам, очистить спам, очистка нежелательной почты, хранение спама",
    mail_trash: "корзина, удаленные, мусор",
    auto_delete_trash_after:
      "очистить корзину, удалить корзину, очистка корзины, хранение в корзине",
    advanced:
      "дополнительно, расширенные, приложение для компьютера, автозапуск",
    default_email_app:
      "mailto, почтовое приложение по умолчанию, клиент по умолчанию, обработчик",
    launch_at_login:
      "автозапуск, запуск при старте, запуск при загрузке, открывать при входе",
    start_minimized: "свернуто, в фоне, скрыто при запуске, трей",
    close_to_tray: "трей, системный трей, в фоне, продолжать работу, закрыть",
    hide_dock_on_close:
      "dock, строка меню, переключатель приложений, скрыть приложение",
    download_location:
      "загрузка, загрузки, скачивание, папка, место сохранения, сохранить в, путь загрузки, вложения",
    sidebar_show_all_folders:
      "папки, показать все папки, другие папки, развернуть папки, боковая панель",
    sidebar_spam_unread_count:
      "спам, нежелательные, непрочитанные, счётчик, боковая панель",
    sidebar_label_unread_count:
      "метки, ярлыки, теги, непрочитанные, счётчик, боковая панель",
    haptic_feedback_label: "тактильный отклик, вибрация, вибрировать",
    customize_toolbar:
      "панель инструментов, действия, кнопки, быстрые действия, настроить панель",
    academic_discount_title:
      "студент, журналист, образование, академический, скидка, учеба",
    change_plan:
      "повысить тариф, понизить тариф, сменить тариф, перейти на другой тариф, подписка",
    billing_payment_method:
      "банковская карта, карта, оплата, обновить карту, paypal, способ оплаты",
    switch_to_yearly: "ежегодно, годовой, период оплаты, сэкономить",
    switch_to_monthly:
      "ежемесячно, месячный, период оплаты, ежемесячная оплата",
    cancel_plan: "отменить, отмена подписки, понизить тариф, перестать платить",
    use_credits_for_renewals: "кредиты, продлить, продление, баланс кредитов",
    recent_transactions: "транзакции, история, история кредитов, платежи",
    credits: "баланс кредитов, пополнить, кредиты, баланс",
    billing_renewals_heading:
      "продление, продлить, автопродление, следующий платеж",
    billing_plan_heading: "тариф, подписка, текущий тариф, уровень",
    fam_org_manage_billing:
      "семейная оплата, семейный платеж, семейный тариф, управление оплатой",
    family_leave:
      "покинуть семью, выйти из семьи, удалить меня, выйти из семейного тарифа",
    fam_org_add_member: "добавить участника, пригласить, член семьи, место",
    fam_org_filters_new: "семейный фильтр, фильтр организации, новый фильтр",
    fam_org_sec_require_2fa:
      "требовать 2FA, обязательная двухфакторная аутентификация, безопасность семьи",
    fam_org_sec_grace: "льготный период, новые участники, время на настройку",
    fam_org_sec_max_sessions:
      "лимит сеансов, максимум сеансов, устройств на участника",
    fam_org_sec_auto_signout: "автовыход, тайм-аут сеанса, бездействие",
    referral_program:
      "реферал, рекомендовать, пригласить друзей, поделиться кодом, реферальная программа",
    add_storage:
      "купить место, дополнительное место, больше места, расширение хранилища",
    storage: "хранилище, место, квота, диск, использование",
    available_plans: "тарифы, цены, повысить тариф, уровни",
    compare_plans: "сравнить тарифы, цены, возможности тарифов, апгрейд",
    common_contact_support:
      "поддержка, помощь, связаться, вопрос об оплате, техподдержка",
    blocked_senders_title:
      "блокировать, список блокировки, черный список, бан отправителя, заблокированные адреса",
    bridge_installations:
      "устройства Bridge, установки, сопряженные, отозвать Bridge",
    bridge_support_title:
      "помощь по Bridge, помощь с настройкой, устранение неполадок",
    categories_title: "категории, вкладки, вкладки входящих, сортировка",
    default_sender_group: "отправка, адрес отправителя, отправитель",
    compose_defaults_title: "форматирование, формат по умолчанию, стиль письма",
    plain_text_compose_label:
      "простой текст, форматированный текст, html, формат, написание",
    compose_default_font_size:
      "размер шрифта, размер текста, написание, шрифт по умолчанию",
    compose_default_font_color:
      "цвет шрифта, цвет текста, написание, цвет по умолчанию",
    compose_spellcheck:
      "орфография, проверка орфографии, красное подчеркивание, опечатки, spelling",
    reply_include_quoted: "цитата, цитируемый текст, исходное письмо, ответ",
    reply_prefix_subject: "re, префикс темы, тема ответа, добавить Re:",
    default_sender_title:
      "отправитель по умолчанию, адрес отправителя, отправлять как, псевдоним, личность",
    display_address_title:
      "отображаемый адрес, адрес аккаунта, собственный домен, псевдоним",
    build_info: "версия, сборка, выпуск, номер сборки",
    session_account: "сеанс, id аккаунта, отладочный сеанс",
    performance: "производительность, память, скорость, метрики",
    actions: "действия разработчика, очистить кэш, сброс, отладка",
    alias_tab_domains: "домены, свой домен, собственный домен",
    domain_purchase_purchased_label:
      "купленные домены, приобретенные домены, зарегистрированные домены",
    encryption_behavior: "шифрование, PGP, OpenPGP, e2ee, сквозное шифрование",
    auto_discover_keys_title:
      "WKD, DANE, сервер ключей, поиск ключа, ключи получателей",
    encrypt_by_default_title: "всегда шифровать, PGP, шифровать автоматически",
    require_encryption_title:
      "требовать шифрование, блокировать незашифрованные, принудительный PGP",
    show_encryption_indicators_title:
      "значок замка, значок шифрования, индикатор шифрования",
    publish_keys_wkd_title:
      "WKD, web key directory, опубликовать ключ, открытый ключ",
    alias_pgp_title:
      "псевдоним, PGP, подпись, подписание, открытый ключ, передача ключа",
    keyserver_addresses_title:
      "сервер ключей, публикуемые адреса, адреса открытого ключа",
    key_fingerprint: "отпечаток, код проверки, id ключа",
    external_key_algorithm: "алгоритм, rsa, ecc, curve25519",
    external_key_expiry:
      "срок действия, истечение, истекает, действительность ключа",
    external_key_title:
      "PGP, OpenPGP, gpg, импорт ключа, свой ключ, внешний ключ, закрытый ключ",
    external_key_your_key: "импортированный ключ, ключ PGP, свой ключ",
    external_key_publish_label:
      "опубликовать ключ, внешние отправители, WKD, открытый ключ",
    encryption_keys: "ключи, ключи шифрования, ключи PGP, пара ключей",
    your_encryption_key: "ключ PGP, OpenPGP, открытый ключ, отпечаток",
    export_step_scope_title:
      "объем экспорта, что экспортировать, выбрать данные",
    export_scope_settings_title:
      "экспорт настроек, экспорт правил, резервная копия настроек",
    export_security_section_title:
      "проверка, подтвердить личность, безопасность экспорта",
    export_security_password_row_title: "пароль, 2FA, подтвердить экспорт",
    support_email_label: "поддержка по почте, контакт, помощь, адрес поддержки",
    support_help_label:
      "справочный центр, частые вопросы, руководства, документация, база знаний",
    support_status_label: "статус, сбой, простой, статус сервиса, доступность",
    support_security_label:
      "сообщить об уязвимости, уязвимость, bug bounty, ответственное раскрытие",
    folder_retention_title:
      "автоочистка папки, срок хранения, автоудаление, очистить папку, удалить старые письма",
    mail_rules_templates_button:
      "шаблоны правил, готовые правила, примеры, шаблоны",
    ghost_aliases_title:
      "режим призрака, одноразовый адрес, временная почта, одноразовый",
    mail_rules_script:
      "sieve, скрипт фильтров, импорт фильтров, экспорт фильтров",
    import_emails_title: "импорт, перенос, переместить почту, перенос писем",
    connected_accounts_title:
      "подключенные аккаунты, связанные аккаунты, внешний почтовый ящик",
    recent_imports: "история импорта, прошлые импорты, статус импорта",
    import_how_it_works: "помощь по импорту, как работает импорт",
    regroup_conversations_title:
      "перегруппировать, беседы, цепочки, группировать ответы",
    regroup_conversations_label:
      "перегруппировать, объединить беседы, импортированная почта",
    mail_rules_title:
      "фильтры, правила, правила почты, сортировка, автоматизация",
    notifications: "уведомления, оповещения, уведомлять",
    desktop:
      "уведомления на рабочем столе, уведомления браузера, системные оповещения",
    push: "push-уведомления, мобильные уведомления, оповещения на телефоне",
    events: "события, события уведомлений, о чем уведомлять",
    product_updates:
      "новости, объявления, примечания к выпуску, новости продукта",
    special_offers: "предложения, акции, скидки, промо, маркетинг",
    quiet_hours: "не беспокоить, тихие часы, тишина, расписание, без звука",
    enable_quiet_hours: "не беспокоить, тихие часы, тишина, без звука",
    referral_your_discount: "скидка, реферальная скидка, экономия",
    affiliate_program: "партнерская программа, партнер, комиссия, заработок",
    referral_claim_title:
      "код приглашения, получить реферальный бонус, активировать код",
    send_referral_to_contacts:
      "написать контактам, пригласить контакты, поделиться рефералом",
    referral_how_it_works: "как работают рефералы, помощь по рефералам",
    referral_rewards: "награды, бонус, бесплатное место, заработок",
    referral_history:
      "история рефералов, приглашенные друзья, прошлые приглашения",
    account_recovery_title:
      "восстановление, восстановить аккаунт, забыл пароль, способы восстановления",
    common_recover_data_title:
      "восстановить данные, заблокированные данные, разблокировать старую почту",
    app_lock_pin:
      "PIN, блокировка приложения, заблокировать приложение, PIN-код, код доступа",
    basics_section_title: "основное, пароль, безопасность аккаунта",
    duress_pin: "тревожный PIN, ложный PIN, принуждение, экстренный PIN",
    security_keys:
      "YubiKey, FIDO, webauthn, ключ доступа, аппаратный ключ, ключ безопасности",
    password: "пароль, сменить пароль, сбросить пароль, парольная фраза",
    browsers_and_devices: "сеансы, устройства, браузеры, вход выполнен, выйти",
    trusted_2fa_title:
      "доверенные устройства, запомнить устройство, пропустить 2FA",
    authenticator_app: "2FA, двухфакторная, otp, totp, аутентификатор, mfa",
    login_alerts_sessions_title:
      "оповещения о входе, сеансы, уведомления о входе",
    recent_sign_ins: "история входов, недавние входы, журнал входов",
    forward_secrecy:
      "прямая секретность, forward secrecy, храповик, ротация ключей, pfs",
    tracking_protection_title:
      "трекер, отслеживание, шпионский пиксель, конфиденциальность, защита от слежки",
    images_section_title:
      "изображения, внешние изображения, картинки, загружать изображения",
    trusted_image_domains_label:
      "доверенные домены, всегда загружать изображения, разрешенные домены, исключения для изображений",
    block_remote_images_label:
      "внешние изображения, загружать изображения, удаленные картинки, блокировать изображения",
    html_content_section_title:
      "html, форматированное содержимое, стили, шрифты",
    error_reports_title:
      "отчеты о сбоях, телеметрия, диагностика, отчеты об ошибках",
    vanguard_title:
      "Vanguard, блокировка, расширенная защита, режим блокировки",
    email_signature_title:
      "подпись, завершение письма, нижний колонтитул, подпись письма",
    show_badges_in_signature: "значок, значок в подписи, награда",
    signature_placement:
      "положение подписи, над цитатой, под цитатой, размещение",
    show_signature_separator:
      "разделитель, тире, линия подписи, разделительная черта",
    show_aster_branding:
      "водяной знак, брендинг, отправлено из Aster, нижний колонтитул",
    sound: "звук, аудио, сигнал, громкость",
    storage_breakdown_title:
      "использование хранилища, что занимает место, распределение",
    storage_capacity_title: "емкость, квота, лимит хранилища, место",
    desktop_bridge_upgrade_title:
      "Bridge, почтовый клиент, IMAP, SMTP, клиент для компьютера",
    desktop_bridge_title:
      "Bridge, почтовый клиент, IMAP, SMTP, клиент для компьютера",
    updates: "обновления, новая версия, обновить приложение",
    updates_auto_label:
      "автообновление, автоматические обновления, обновлять автоматически",
    vacation_reply_title:
      "автоответ, вне офиса, отсутствие, сообщение об отсутствии, автоответчик, отпуск",
    build: "версия, сборка, номер сборки, выпуск",
    auth_privacy_policy:
      "политика конфиденциальности, политика данных, юридическая информация",
    auth_terms_of_service:
      "условия, условия использования, пользовательское соглашение, юридическая информация",
    screener_title:
      "фильтр отправителей, новые отправители, неизвестные отправители, первое письмо",
    screener_hold: "задерживать письма, карантин, одобрять отправителей",
    screener_scope: "псевдонимы, адреса, какие адреса",
    screener_undecided: "автоудаление, срок, очистка",
    screener_notify: "уведомление о новом отправителе, оповещение",
    screener_bypass_title: "обход фильтра, доверенные, исключения",
    screener_bypass_contacts: "адресная книга, знакомые",
    screener_bypass_sent_to: "отправленные, исходящие",
    screener_bypass_replies: "ответ, переписка, цепочка",
    screener_bypass_allowlist: "белый список, надёжные отправители",
    screener_decisions_title:
      "впустить, заблокированные отправители, изменить решение",
  },
  plan_pricing: {
    title: "Один тариф для всего Aster",
    subtitle:
      "Каждый тариф включает почту и календарь со сквозным шифрованием, а на каждый платный тариф действует 30-дневная гарантия возврата денег.",
    tabs_label: "Тип тарифа",
    tab_personal: "Aster Personal",
    tab_family: "Aster Family",
    billing_label: "Период оплаты",
    monthly: "Помесячно",
    annual: "За год",
    save_note: "Экономьте до {{ percent }}% при оплате за год",
    most_popular: "Самый популярный",
    free_no_card: "Бесплатно навсегда. Карта не нужна.",
    per_month_annual: "в месяц, {{ amount }} при оплате за год",
    per_month_monthly: "в месяц, оплата каждый месяц",
    save_per_year: "Вы экономите {{ amount }} в год",
    save_if_annual: "Сэкономьте {{ amount }} при оплате за год",
    cta_free: "Начать бесплатно",
    cta_plan: "Выбрать {{ plan }}",
    card_guarantee: "30-дневная гарантия возврата денег",
    apps_label: "Приложения в тарифе",
    list_first: "{{ plan }} включает:",
    list_next: "Всё из тарифа {{ plan }}, а также:",
    up_to: "До {{ number }}",
    unlimited: "Без ограничений",
    storage: "зашифрованного хранилища",
    shared_storage: "общего хранилища",
    accounts: "отдельные учетные записи",
    alias_one: "псевдоним почты",
    aliases: "псевдонимов почты",
    domain_one: "собственный домен",
    domains: "собственных доменов",
    external_account_one: "подключенный почтовый ящик",
    external_accounts: "подключенных почтовых ящиков",
    folders: "папки, метки и правила почты",
    attachments: "для вложений",
    calendar_one_booking: "календаря и 1 страница бронирования",
    calendar_bookings: "календарей и страницы бронирования: {{ booking }}",
    privacy: "Сквозное шифрование и блокировка трекеров",
    bridge: "Почта Aster в других почтовых приложениях",
    vanguard: "Блокировка приложений Aster Vanguard и режим Lockdown",
    display_address: "Домен или псевдоним как основной адрес",
    family_aliases: "Общие семейные псевдонимы",
    notes_line:
      "Цены указаны в долларах США. На первый платный тариф действует 30-дневная гарантия возврата денег, а отменить подписку можно в любой момент.",
    compare_all: "Сравнить все функции",
    discounts_line:
      "Студенты и журналисты после проверки получают скидку 30% на Star, Nova и Supernova на 12 месяцев.",
    discounts_link: "Проверить условия",
    shared_line:
      "Чтобы делить тариф, выберите Duo на двоих или Family до шести человек.",
    shared_link: "Сравнить Duo и Family",
  },
};
