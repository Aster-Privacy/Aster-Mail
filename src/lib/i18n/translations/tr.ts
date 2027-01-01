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
export const tr = {
  common: {
    get_help: "Yardım alın",
    error_page_body: "Tekrar deneyin. Sorun sürerse durum sayfamıza bakın.",
    error_page_missing: "Sayfa bulunamadı",
    safety_number_compare: "Güvenlik numaralarını karşılaştır",
    safety_number_section_title: "Şifreleme",
    safety_number: "Güvenlik numarası",
    safety_number_not_verified: "Doğrulanmadı",
    safety_number_verified: "Doğrulandı",
    safety_number_status_changed: "Değişti",
    safety_number_changed: "Güvenlik numarası değişti",
    safety_number_description:
      "Şifreli e-postalarınızı yalnızca {{name}} kişisinin okuyabildiğinden emin olmak için bu rakamları yüz yüze veya bir arama sırasında {{name}} kişisinin cihazındaki rakamlarla karşılaştırın.",
    safety_number_changed_description:
      "{{name}} kişisinin şifreleme anahtarları değişti. E-postalarınız hâlâ şifreli. {{name}} kişisinin anahtarlarının başka kimsede olmadığından emin olmak için güvenlik numaralarını yeniden karşılaştırın.",
    safety_number_unavailable:
      "Güvenlik numarası şu anda kullanılamıyor. Daha sonra yeniden deneyin.",
    safety_number_copy: "Numarayı kopyala",
    safety_number_mark_verified: "Doğrulandı olarak işaretle",
    safety_number_clear: "Doğrulamayı kaldır",
    safety_number_record_unreadable:
      "Bu kişi için kayıtlı doğrulama bu cihazda okunamıyor. Kaldırın, ardından güvenlik numarasını yeniden karşılaştırın.",
    safety_number_save_failed: "Doğrulama kaydedilmedi. Yeniden deneyin.",
    safety_number_check_again: "Tekrar kontrol edin",
    safety_number_unchecked_description:
      "Aster, önceki kontrolünüze dayanarak {{name}} kişisinin şifreleme anahtarını doğrulayamıyor. {{name}} kişisinin doğrulanmış kalması için güvenlik numaralarını tekrar karşılaştırın.",
    safety_number_unchecked_send_title:
      "Önce güvenlik numaraları karşılaştırılsın mı?",
    safety_number_unchecked_send_description:
      "Aster, önceki kontrolünüze dayanarak {{name}} kişisinin şifreleme anahtarını doğrulayamıyor. Bu iletiyi karşılaştırmadan gönderirseniz {{name}} doğrulanmamış kalır ve Aster bir dahaki sefere tekrar sorar.",
    safety_number_send_once: "Bu iletiyi gönder",
    safety_number_unbound_remove:
      "Aster, {{name}} için geçerli şifreleme anahtarını hesabıyla eşleştiremiyor, bu nedenle doğrulayamazsınız. Karşılaştırma istenmesini durdurmak için doğrulamayı kaldırın.",
    safety_number_unbound:
      "Bu kişinin şifreleme anahtarları hesabıyla eşleşmediği için bu güvenlik numarasını henüz doğrulayamazsınız. Kişiye bir mesaj gönderin, ardından yeniden deneyin.",
    couldnt_load: "Yüklenemedi.",
    try_again_action: "Tekrar dene",
    merge_primary_label: "Birincil",
    merge_make_primary: "Birincil yap",
    merge_primary_description:
      "Birincil kişi bilgilerini korur ve tüm e-posta adreslerini alır. Diğer kişiler çöp kutusuna gider.",
    add_group: "Grup ekle",
    add_new_group: "Yeni grup",
    add_to_group: "Gruba ekle",
    added_to_group: "Gruba eklendi",
    bulk_create_hint:
      "Her satıra bir kişi ekleyin. Bir e-posta adresini adla birlikte kaydetmek için adresi açılı ayraç içinde yazın.",
    bulk_create_placeholder: "Ada Lovelace <ada@example.com>",
    bulk_create_ready: "{{count}} kişi oluşturulmaya hazır",
    change_history: "Değişiklik geçmişi",
    change_photo: "Fotoğrafı değiştir",
    clear_selection: "Seçimi temizle",
    compose_to_selection: "Seçilenlere yaz",
    contact_change_undone: "Değişiklik geri alındı",
    contact_moved_to_trash: "Kişi çöp kutusuna taşındı",
    contact_restored: "Kişi geri yüklendi",
    contacts_created: "{{count}} kişi oluşturuldu",
    contacts_created_one: "{{count}} kişi oluşturuldu",
    contacts_exported: "Kişiler dışa aktarıldı",
    contacts_merged: "Kişiler birleştirildi",
    contacts_moved_to_trash: "Kişiler çöp kutusuna taşındı",
    contacts_updated_stat: "Güncellenen",
    create_contact: "Kişi oluştur",
    create_multiple_contacts: "Birden çok kişi oluştur",
    delete_contacts: "Kişileri sil",
    delete_group: "Grubu sil",
    deselect_contact: "Kişi seçimini kaldır",
    discard: "Vazgeç",
    email_group: "Gruba yaz",
    export_selection_vcf: "vCard olarak dışa aktar",
    failed_to_add_to_group: "Kişi gruba eklenemedi.",
    failed_to_delete_group: "Grup silinemedi.",
    failed_to_load_groups: "Gruplarınız yüklenemedi.",
    failed_to_move_to_trash: "Kişi çöp kutusuna taşınamadı.",
    failed_to_remove_from_group: "Kişi gruptan çıkarılamadı.",
    frequent_contacts: "Sık kullanılan",
    frequent_contacts_hint: "En sık yazdığınız kişiler burada görünür.",
    group_contact_count: "{{count}} kişi",
    group_contact_count_one: "{{count}} kişi",
    group_member_count: "{{count}} üye",
    group_member_count_one: "{{count}} üye",
    group_created: "Grup oluşturuldu",
    group_deleted: "Grup silindi",
    open_group_label: "{{name}} grubunu aç, {{count}}",
    add_members: "Üye ekle",
    add_members_count: "{{count}} ekle",
    add_members_title: "{{name}} grubuna üye ekle",
    add_members_none_left: "Tüm kişiler zaten bu grupta.",
    edit_group: "Grubu düzenle",
    group_empty_add_hint: "Bu gruba kişi eklemek için Üye ekle'yi seçin.",
    group_members_label: "{{name}} üyeleri",
    group_empty_title: "Bu grupta kişi yok",
    group_name: "Grup adı",
    groups: "Gruplar",
    import_add_to_group: "İçe aktarılan kişileri bir gruba ekle",
    import_clear_all: "Tümünü temizle",
    import_no_group: "Grup yok",
    import_search_placeholder: "İçe aktarılacak kişileri ara",
    import_select_all: "Tümünü seç",
    import_selected_count: "{{total}} kişiden {{selected}} tanesi seçildi",
    manage_contacts: "Kişileri yönet",
    merge: "Birleştir",
    merge_and_fix: "Birleştir ve düzelt",
    merged_contact_preview: "Birleştirilmiş kişi",
    no_contact_changes: "Henüz değişiklik yok",
    no_contacts_in_trash: "Çöp kutusu boş",
    no_duplicates_found: "Düzeltilecek yinelenen kişi yok",
    no_email: "E-posta adresi yok",
    no_frequent_contacts: "Henüz sık kullanılan kişi yok",
    no_groups_match: "Aramanızla eşleşen grup yok",
    no_groups_yet: "Henüz grup yok",
    no_other_contacts: "Başka kişi yok",
    security_center: "Güvenlik Merkezi",
    open_contacts: "Kişiler’i aç",
    other_contacts: "Diğer",
    other_contacts_hint:
      "İletilerinizden kaydedilen ve henüz adı olmayan adresler burada görünür.",
    print_contacts: "Kişileri yazdır",
    remove_from_group: "Gruptan çıkar",
    removed_from_group: "Gruptan çıkarıldı",
    share_contact: "Kişiyi paylaş",
    some_contacts_not_created: "Bazı kişiler oluşturulamadı.",
    trash_days_left: "{{count}} gün kaldı",
    trash_days_left_one: "{{count}} gün kaldı",
    undo_change: "Değişikliği geri al",
    delete_folder_account_password: "Hesap parolası",
    delete_folder_step_up_hint:
      "Bu klasör parola korumalı. Silmek için hesap parolanızı girin.",
    delete_folder_totp_code: "İki adımlı doğrulama kodu",
    delete_folder_purge_option: "İçindeki postayı kalıcı olarak yok et",
    delete_folder_purge_warning:
      "Yok edilen posta her cihazda silinir ve geri getirilemez.",
    delete_folder_purge_acknowledge:
      "Bu postanın geri getirilemeyeceğini anlıyorum.",
    delete_folder_purged_items:
      "Klasör silindi ve {count} ileti kalıcı olarak yok edildi.",
    delete_folder_purged_items_one:
      "Klasör silindi ve {count} ileti kalıcı olarak yok edildi.",
    delete_folder_deleted_no_purge:
      "Klasör silindi. İçindeki posta hesabınızda kalır.",
    delete_folder_password_required: "Hesap parolanızı girin.",
    delete_folder_totp_required: "İki adımlı doğrulama kodunuzu girin.",
    mail_key_upgrade_title: "Kayıtlı e-postalarınız güncelleniyor",
    mail_key_upgrade_running:
      "Aster Mail, kayıtlı iletilerinizi mevcut anahtarlarınızla yeniden şifreliyor. İşlem bitene kadar bu pencereyi açık tutun.",
    mail_key_upgrade_progress: "{count} ileti kontrol edildi",
    mail_key_upgrade_progress_one: "{count} ileti kontrol edildi",
    mail_key_upgrade_failed:
      "Aster Mail kayıtlı iletilerinizin güncellenmesini tamamlayamadı. E-postalarınız değişmedi. Bağlantınızı kontrol edip yeniden deneyin.",
    mail_key_upgrade_retry: "Yeniden dene",
    mail_key_upgrade_done_title: "Bazı eski iletiler açılamıyor",
    mail_key_upgrade_skipped: "{count} ileti henüz güncellenemedi.",
    mail_key_upgrade_skipped_one: "{count} ileti henüz güncellenemedi.",
    mail_key_upgrade_unreadable:
      "Mevcut anahtarlarınız {count} eski iletiyi açamıyor. Postalarınızın geri kalanı her zamanki gibi çalışıyor ve hiçbir şey silinmedi. Bu iletileri açmak için verilerinizi bir kurtarma kodu, önceki bir parola veya bir anahtar dosyası ile kurtarın.",
    mail_key_upgrade_unreadable_one:
      "Mevcut anahtarlarınız {count} eski iletiyi açamıyor. Postalarınızın geri kalanı her zamanki gibi çalışıyor ve hiçbir şey silinmedi. Bu iletiyi açmak için verilerinizi bir kurtarma kodu, önceki bir parola veya bir anahtar dosyası ile kurtarın.",
    mail_key_upgrade_unreadable_info_title: "Bazı iletiler neden kilitli",
    mail_key_upgrade_unreadable_info:
      "Aster Mail, postalarınızı hesabınıza ait anahtarlarla şifreler. Parola değişikliğinden veya hesap kurtarma işleminden sonra eski iletiler hâlâ önceki bir anahtara ihtiyaç duyabilir. Verilerinizi kurtardığınızda bu anahtar yeniden eklenir. Tüm iletilerinizi açabiliyorsanız bu pencereyi kapatabilirsiniz.",
    delete_folder_verification_failed:
      "Parolanızı ve kodunuzu kontrol edip yeniden deneyin.",
    qr_code: "QR kodu",
    profile_picture_removed: "Profil fotoğrafı kaldırıldı",
    failed_remove_profile_picture:
      "Profil resminiz kaldırılamadı. Tekrar deneyin.",
    remove_photo: "Fotoğrafı kaldır",
    profile_picture_title: "Profil resmini değiştir",
    profile_picture_gallery: "Galeriden seç",
    profile_picture_gallery_hint: "Aster arka planlarından birini seçin",
    profile_picture_upload: "Cihazdan yükle",
    profile_picture_upload_hint: "JPEG, PNG veya WebP, en fazla 5 MB",
    profile_picture_gallery_failed:
      "Galeri yüklenemedi. Bağlantınızı kontrol edip yeniden deneyin.",
    profile_picture_categories: "Galeri kategorileri",
    profile_picture_cat_all: "Tümü",
    profile_picture_cat_space: "Uzay",
    profile_picture_cat_night_sky: "Gece gökyüzü",
    profile_picture_cat_water: "Su",
    profile_picture_cat_planets: "Gezegenler",
    profile_picture_cat_landscapes: "Manzaralar",
    profile_picture_cat_forest: "Orman",
    profile_picture_cat_cities: "Şehirler",
    profile_picture_cat_aurora: "Kutup ışıkları",
    profile_picture_cat_mountains: "Dağlar",
    profile_picture_cat_ocean: "Okyanus",
    profile_picture_cat_desert: "Çöl",
    profile_picture_credit:
      "Fotoğraf: {{credit}}. Kırpıldı ve yeniden boyutlandırıldı.",
    toggle_alias: "Bu rumuzu etkinleştir veya devre dışı bırak",
    enter_passphrase: "Parolanızı girin",
    app_name: "Aster Mail",
    loading_stuck: "Bu her zamankinden uzun sürüyor",
    boot_failed_title: "Aster Mail yüklenemedi",
    boot_failed_text: "Bağlantınızı kontrol edin ve tekrar deneyin.",
    boot_clear_cache: "Önbelleği temizle ve yeniden yükle",
    reload_page: "Yeniden yükle",
    loading: "Yükleniyor...",
    save: "Kaydet",
    cancel: "İptal",
    delete: "Sil",
    edit: "Düzenle",
    create: "Oluştur",
    search: "Ara",
    close: "Kapat",
    confirm: "Onayla",
    contact_support: "Destek ile iletişime geç",
    back: "Geri",
    next: "İleri",
    previous: "Önceki",
    done: "Tamam",
    yes: "Evet",
    no: "Hayır",
    ok: "Tamam",
    retry: "Tekrar dene",
    refresh: "Yenile",
    copy: "Kopyala",
    copied: "Kopyalandı",
    inactive: "Pasif",
    download: "İndir",
    upload: "Yükle",
    unsupported_image_type:
      "Bu dosya türü desteklenmiyor. Görseli PNG, JPEG, WebP veya GIF olarak kaydedin ve tekrar deneyin.",
    csv_too_large:
      "Bu CSV 10.000'den fazla satır içeriyor. Tamamını içe aktarmak için dosyayı daha küçük dosyalara bölün ve her birini ayrı ayrı içe aktarın.",
    export: "Dışa aktar",
    import: "İçe aktar",
    select_all: "Tümünü seç",
    deselect_all: "Seçimi kaldır",
    no_results: "Sonuç bulunamadı",
    show_more: "Daha fazla göster",
    show_less: "Daha az göster",
    contacts: "Kişiler",
    send_feedback_to_aster: "Aster'a geri bildirim gönder",
    folders: "Klasörler",
    add_to_folders: "Klasörlere ekle",
    more: "Daha fazla",
    less: "Daha az",
    mail: "E-posta",
    labels: "Etiketler",
    no_folders_yet: "Henüz klasör yok",
    no_labels_yet: "Henüz etiket yok",
    label_unable_to_decrypt: "Şifre çözülemiyor",
    aliases: "Takma adlar",
    no_aliases_yet: "Henüz takma ad yok",
    storage_used: "Kullanılan depolama",
    storage_under_one_percent: "%1'den az",
    upgrade: "Yükselt",
    of: "/",
    page: "Sayfa",
    aster_mail: "Aster Mail",
    aster_domains: "Aster Domains",
    aster_apps: "Aster uygulamaları",
    app_name_mail: "Posta",
    app_name_calendar: "Takvim",
    app_current_tip: "{{app}} (Geçerli)",
    app_description_mail: "Uçtan uca şifreli e-posta",
    app_you_are_here: "Buradasınız",
    app_description_calendar: "Uçtan uca şifreli takvim",
    app_description_domains: "Alan adlarınızı satın alın ve yönetin",
    aster_account: "Aster hesabım",
    signs_in_as: "Aster adresi: {{email}}",
    workspace_title: "{{name}} çalışma alanı | Aster Mail",
    create_folder: "Klasör oluştur",
    create_label: "Etiket oluştur",
    more_folders: "{{count}} klasör daha",
    more_labels: "{{count}} etiket daha",
    saved: "Kaydedildi",
    settings_not_saved: "Kaydedilmedi",
    saving: "Kaydediliyor...",
    searching: "Aranıyor...",
    update: "Güncelle",
    add: "Ekle",
    resend: "Tekrar gönder",
    verified: "Doğrulandı",
    not_verified: "Doğrulanmadı",
    reset_all_settings: "Tüm ayarları sıfırla",
    restore_defaults_description:
      "Tüm tercihleri varsayılan değerlerine geri yükle",
    reset_confirm_message:
      "Tüm ayarlar sıfırlansın mı? Bu işlem tüm tercihlerinizi varsayılan değerlerine döndürür.",
    all_settings_reset: "Tüm ayarlar varsayılanlara sıfırlandı",
    delete_account: "Hesabı sil",
    erase_all_data: "Tüm içeriğinizi ve verilerinizi kalıcı olarak sil",
    display_name_visible: "Çalışma alanınızdaki diğer kişilerin göreceği ad",
    inactivity_window: "Etkinlik dışı süre",
    inactivity_window_description:
      "Bu kadar ay boyunca kullanılmayan ücretsiz hesaplar kalıcı olarak silinir. Uyarılar Aster gelen kutunuza ve kurtarma e-postanıza gönderilir.",
    inactivity_window_info_title: "Etkinlik dışı ilkesi nasıl çalışır",
    inactivity_window_info_description:
      "Hesabınızda belirlediğiniz süre boyunca hiçbir etkinlik olmazsa hesabınız tüm verilerinizle birlikte kalıcı olarak silinir. Etkinlik, herhangi bir istemciden oturum açmayı kapsar: web, masaüstü, mobil veya Bridge. {{first}}, {{second}} ve {{final}} süren hareketsizliğin ardından hem Aster gelen kutunuza hem de kurtarma e-posta adresinize uyarı e-postaları gönderilir. Ücretli aboneler bu politikanın dışındadır.",
    inactivity_window_step_up_description:
      "Güvenliğiniz için etkinlik dışı süreyi değiştirmek üzere parolanızı doğrulayın.",
    inactivity_window_months: "{{n}} ay",
    inactivity_window_saved: "Etkinlik dışı süre güncellendi",
    recovery_email: "Kurtarma e-posta adresi",
    recovery_email_description:
      "Bu, hesabınızı kurtarmak için kullanılan e-posta adresidir",
    recovery_email_modal_description:
      "Erişiminizi kaybederseniz hesabınızı kurtarmak için bu e-posta kullanılacaktır.",
    recovery_email_readable_notice:
      "Bu adrese doğrulama ve şifre sıfırlama iletileri göndermek için Aster Mail, adresin okunabilir bir kopyasını sunucuda tutar.",
    enter_recovery_email: "Kurtarma e-postasını girin",
    enter_valid_email: "Geçerli bir e-posta girin",
    failed_to_save:
      "Değişiklikleriniz kaydedilmedi. Bağlantınızı kontrol edip tekrar deneyin. Önceki sürüm hâlâ duruyor.",
    verification_sent:
      "Doğrulama e-postası {{email}} adresine gönderildi. Gelen kutunuzu kontrol edin ve doğrulamak için bağlantıya tıklayın.",
    verification_email_sent: "Doğrulama e-postası gönderildi",
    failed_verification_email:
      "Doğrulama e-postası gönderilemedi. Birazdan tekrar deneyin. Hesabınızda bir değişiklik olmadı.",
    profile_picture_updated: "Profil fotoğrafı güncellendi",
    failed_save_profile_picture:
      "Yeni profil resminiz kaydedilmedi. Tekrar deneyin. Eski resim hâlâ görünüyor.",
    failed_upload_image: "Tekrar deneyin.",
    valid_image_error:
      "Bu dosya desteklenen bir görsel değil. JPEG, PNG veya WebP dosyası kullanın.",
    image_size_error:
      "Bu görsel 5 MB sınırının üzerinde. Daha küçük veya sıkıştırılmış bir görsel kullanın.",
    recovery_conflict:
      "Bu adres zaten en fazla 20 Aster hesabını koruyor. Farklı bir adres kullanın.",
    copied_to_clipboard: "Panoya kopyalandı",
    address_copied_to_clipboard: "Adres panoya kopyalandı",
    offline: "Çevrimdışı",
    offline_features_limited:
      "Şu anda çevrimdışısınız. Yeniden bağlanana kadar bazı özellikler çalışmaz.",
    back_online: "Tekrar çevrimiçi",
    dont_ask_again: "Bir daha sorma",
    enable: "Etkinleştir",
    test: "Test et",
    preview: "Önizleme",
    general: "Genel",
    name: "Ad",
    description: "Açıklama",
    color: "Renk",
    rename: "Yeniden adlandır",
    remove: "Kaldır",
    apply: "Uygula",
    manage: "Yönet",
    undo: "Geri al",
    undo_all: "Tümünü geri al ({count})",
    send_now: "Şimdi gönder",
    create_subfolder: "Alt klasör oluştur",
    mute_notifications: "Bildirimleri sessize al",
    unmute_notifications: "Sessize almayı kaldır",
    notifications_muted: "Bildirimler sessize alındı",
    remove_lock: "Kilidi kaldır",
    lock: "Kilitle",
    folder_password_settings: "Parola ayarları",
    lock_all_folders: "Tüm korumalı klasörleri kilitle",
    lock_all_folders_description:
      "Şu anda kilidi açık olan tüm korumalı klasörleri kilitler",
    folder_locked_notice: "Klasör kilitlendi",
    folders_locked_notice: "Korumalı klasörler kilitlendi",
    change_color: "Rengi değiştir",
    change_icon: "Simgeyi değiştir",
    more_information: "Daha fazla bilgi",
    delete_folder: "Klasörü sil",
    edit_reschedule: "Düzenle ve yeniden planla",
    reschedule: "Yeniden zamanla",
    send_time_updated: "Gönderim saati güncellendi",
    cancel_scheduled: "Planlamayı iptal et",
    unlock_folder: "Klasörün kilidini aç",
    lock_folder: "Klasörü kilitle",
    extra_protection_layer: "Klasör parolası",
    lock_folder_description:
      "Klasörü açmak için bu parolaya ihtiyacınız olacak. İçindeki postalar diğer postalarınızla aynı şekilde şifrelenir.",
    unlock_folder_description:
      "Bu işlem klasör parolasını kaldırır. İçindeki postalar aynı şekilde şifreli kalır.",
    lock_extra_security: "Parolayı istediğiniz zaman kaldırabilirsiniz.",
    rename_folder: "Klasörü yeniden adlandır",
    rename_folder_description: "Bu klasör için yeni bir ad girin",
    folder_name: "Klasör adı",
    move_folder: "Klasörü taşı",
    move_folder_description: "Bu klasör için yeni bir üst seç",
    select_parent_folder: "Üst klasör seçin",
    top_level_no_parent: "Üst düzey (üst yok)",
    parent_folder: "Üst klasör",
    create_sublabel: "Alt etiket oluştur",
    move_label: "Etiketi taşı",
    move_label_description: "Bu etiket için yeni bir üst etiket seçin",
    select_parent_label: "Üst etiket seçin",
    parent_label: "Üst etiket",
    no_parent_label: "Üst düzey (üst etiket yok)",
    failed_to_move_label: "Bu etiket taşınmadı. Tekrar deneyin.",
    label_delete_keeps_sublabels:
      "Alt etiketler silinmez. Bir düzey yukarı taşınır.",
    move_up: "Yukarı taşı",
    hide_from_sidebar: "Kenar çubuğundan gizle",
    show_in_sidebar: "Kenar çubuğunda göster",
    hidden_from_sidebar: "Kenar çubuğunda gizli",
    alias_hidden_from_sidebar_toast: "Takma ad kenar çubuğundan gizlendi",
    alias_shown_in_sidebar_toast: "Takma ad kenar çubuğunda gösteriliyor",
    aliases_all_hidden_from_sidebar:
      "Tüm takma adlarınız kenar çubuğunda gizli.",
    labels_sorted_a_to_z: "Etiketler A'dan Z'ye sıralandı",
    move_down: "Aşağı taşı",
    sort_a_to_z: "A'dan Z'ye sırala",
    folders_sorted_a_to_z: "Klasörler A'dan Z'ye sıralandı",
    move_to: "Şuraya taşı",
    change_folder_color: "Klasör rengini değiştir",
    select_a_color: "Bir renk seçin",
    delete_folder_warning:
      "Bu işlem klasörü siler ve geri alınamaz. İçindeki e-postalar hesabınızda kalır ancak artık bu klasörde dosyalanmaz.",
    delete_folder_subfolders: " Alt klasörler en üst düzeye taşınacak.",
    delete_folder_confirm: "Şu klasörü silmek istediğinizden emin misiniz",
    collapse_all: "Tümünü daralt",
    expand_all: "Tümünü genişlet",
    unsubscribed_successfully: "Abonelikten başarıyla çıkıldı",
    unsubscribe_error_manual:
      "Sizin için abonelikten çıkılamadı. Göndericinin sitesinde abonelikten çıkmak için Bağlantıyı aç'ı seçin.",
    one_click_unsubscribe_available: "Tek tıkla abonelikten çıkma mevcut",
    email_unsubscribe_available: "E-posta ile abonelikten çıkma mevcut",
    unsubscribe_link_available: "Abonelikten çıkma bağlantısı mevcut",
    folder_name_too_long:
      "Klasör adları {{max}} karakterle sınırlıdır. Daha kısa bir ad kullanın.",
    folder_already_exists:
      "Bu adda bir klasörünüz zaten var. Başka bir ad seçin.",
    label_name_too_long:
      "Etiket adları {{max}} karakterle sınırlıdır. Daha kısa bir ad kullanın.",
    label_already_exists:
      "Bu adda bir etiketiniz zaten var. Başka bir ad seçin.",
    saved_at_time: "{{ time }} tarihinde kaydedildi",
    saved_on_date: "{{ date }} tarihinde kaydedildi",
    now: "Şimdi",
    new_message: "Yeni mesaj",
    expand: "Genişlet",
    collapse: "Daralt",
    minimize: "Küçült",
    fullscreen: "Tam ekran",
    exit_fullscreen: "Tam ekrandan çık",
    delete_draft: "Taslağı sil",
    remove_formatting: "Biçimlendirmeyi kaldır",
    remove_formatting_warning:
      "Düz metne geçmek bu taslaktaki tüm biçimlendirmeyi kaldırır ve geri yükleyemezsiniz. Diğer taslaklarınız etkilenmez.",
    seconds: "saniye",
    password_protected: "Parola korumalı",
    open_menu: "Menüyü aç",
    collapse_sidebar: "Kenar çubuğunu daralt",
    expand_sidebar: "Kenar çubuğunu genişlet",
    close_menu: "Menüyü kapat",
    keyboard_shortcuts: "Klavye kısayolları",
    skip_to_content: "Ana içeriğe geç",
    main_navigation: "Ana gezinme",
    enable_shortcuts: "Kısayolları etkinleştir",
    shortcuts_disabled_message:
      "Klavye kısayolları kapalı. Kullanmak için Ayarlar > Görünüm > Erişilebilirlik bölümünden açın.",
    navigation: "Gezinme",
    actions: "Eylemler",
    global: "Genel",
    search_emojis: "Emoji ara...",
    skin_tone: "Ten rengi",
    skin_tone_default: "Varsayılan",
    skin_tone_light: "Açık",
    skin_tone_medium_light: "Orta açık",
    skin_tone_medium: "Orta",
    skin_tone_medium_dark: "Orta koyu",
    skin_tone_dark: "Koyu",
    wrap: "Kaydır",
    unwrap: "Kaydırmayı kaldır",
    source_copied_to_clipboard: "Kaynak panoya kopyalandı",
    phone: "Telefon",
    company: "Şirket",
    street: "Sokak",
    city: "Şehir",
    state: "Eyalet",
    country: "Ülke",
    birthday: "Doğum günü",
    birthday_month: "Ay",
    birthday_day: "Gün",
    birthday_year_optional: "Yıl (isteğe bağlı)",
    notes: "Notlar",
    hide_notes: "Notları gizle",
    sender_note_load_failed: "Not yüklenemedi.",
    sender_note_save_failed: "Not kaydedilemedi.",
    favorite: "Favori",
    favorited: "Favorilere eklendi",
    added_to_favorites: "Favorilere eklendi",
    removed_from_favorites: "Favorilerden kaldırıldı",
    favorites: "Favoriler",
    has_email: "E-postası var",
    has_phone: "Telefonu var",
    has_company: "Şirketi var",
    recently_added: "Son eklenenler",
    sort: "Sırala",
    delete_contact: "Kişiyi sil",
    delete_selected_contacts: "Seçili kişileri sil",
    search_contacts: "Kişilerde ara...",
    later_today: "Bugün daha sonra",
    tomorrow: "Yarın",
    this_weekend: "Bu hafta sonu",
    next_week: "Gelecek hafta",
    next_month: "Gelecek ay",
    tomorrow_morning: "Yarın sabah",
    in_one_hour: "Bir saat sonra",
    tonight: "Bu akşam",
    tomorrow_afternoon: "Yarın öğleden sonra",
    monday_morning: "Pazartesi sabahı",
    search_senders: "Gönderenlerde ara...",
    no_senders_found: "Gönderen bulunamadı",
    no_emails_to_process: "İşlenecek e-posta yok",
    archive_emails_from_sender: "Gönderenden gelen e-postaları arşivle",
    delete_emails_from_sender: "Gönderenden gelen e-postaları sil",
    move_emails_from_sender: "Gönderenden gelen e-postaları taşı",
    compose_new_email: "Yeni e-posta yaz",
    refresh_inbox: "Gelen kutusunu yenile",
    inbox_refreshed: "Gelen kutusu yenilendi",
    upgrade_plan: "Planı yükselt",
    alias_limit_reached: "Takma ad sınırına ulaşıldı",
    delete_alias: "Takma adı sil",
    delete_domain: "Alan adını sil",
    delete_address: "Adresi sil",
    copy_address: "Adresi kopyala",
    copy_value: "Değeri kopyala",
    enter_password_prompt: "Parolayı girin",
    two_fa_code_placeholder: "6 haneli 2FA kodu",
    export_private_key: "Özel anahtarı dışa aktar",
    regenerate_recovery_codes: "Kurtarma kodlarını yeniden oluştur",
    search_index: "Arama dizini",
    deleting: "Siliniyor...",
    search_forwarding_rules: "Yönlendirme kurallarında ara...",
    search_allowlist: "İzin listesinde ara...",
    search_blocked_senders: "Engellenen gönderenlerde ara...",
    enter_email_to_block: "Engellenecek e-posta adresini girin...",
    am: "ÖÖ",
    pm: "ÖS",
    twitter: "Twitter",
    verifying: "Doğrulanıyor...",
    continue: "Devam et",
    processing: "İşleniyor...",
    action_cannot_be_undone: "Bu geri alınamaz.",
    discard_changes_title: "Değişiklikler atılsın mı?",
    discard_changes_message:
      "Değişiklikleriniz kaydedilmedi. Şimdi kapatırsanız bunları kaybedersiniz.",
    select_placeholder: "Seçin...",
    processing_count: "{{completed}} / {{total}} işleniyor...",
    add_to_contacts: "Kişilere ekle",
    work: "İş",
    personal: "Kişisel",
    family: "Aile",
    other: "Diğer",
    basic: "Temel",
    details: "Ayrıntılar",
    address: "Adres",
    social: "Sosyal",
    photo: "Fotoğraf",
    files: "Dosyalar",
    fields: "Alanlar",
    first_name: "Ad",
    last_name: "Soyad",
    email: "E-posta",
    job_title: "Ünvan",
    postal_code: "Posta kodu",
    website: "Web Sitesi",
    first_name_placeholder: "Ahmet",
    last_name_placeholder: "Yılmaz",
    middle_name: "İkinci ad",
    title: "Unvan",
    name_suffix: "Ad son eki",
    phonetic_first_name: "Fonetik ad",
    phonetic_middle_name: "Fonetik ikinci ad",
    phonetic_last_name: "Fonetik soyadı",
    nickname: "Takma ad",
    role: "Rol",
    department: "Departman",
    comment: "Yorum",
    pronouns: "Zamirler",
    dates: "Tarihler",
    related_people: "İlgili kişiler",
    related_person: "İlgili kişi",
    event: "Etkinlik",
    instant_messenger: "Anlık mesajlaşma",
    social_networks: "Sosyal ağlar",
    websites: "Web siteleri",
    instant_messengers: "Anlık mesajlaşma",
    add_more: "Bir tane daha ekle",
    hide: "Gizle",
    username: "Kullanıcı adı",
    identity: "Kimlik",
    communication: "İletişim",
    web_security: "Web ve güvenlik",
    type_home: "Ev",
    type_work: "İş",
    type_other: "Diğer",
    type_personal: "Kişisel",
    type_custom: "Özel",
    custom_label: "Etiket",
    share_as_text: "Metin olarak paylaş",
    share_as_vcard: "vCard olarak paylaş",
    importing_progress: "{{total}} kişiden {{current}} içe aktarılıyor",
    entry_type: "Tür",
    add_address: "Adres ekle",
    type_mobile: "Cep",
    type_fax: "Faks",
    type_pager: "Çağrı cihazı",
    type_anniversary: "Yıldönümü",
    type_graduation: "Mezuniyet",
    type_wedding: "Düğün",
    type_assistant: "Asistan",
    type_manager: "Yönetici",
    type_spouse: "Eş",
    type_partner: "İş ortağı",
    type_child: "Çocuk",
    type_parent: "Ebeveyn",
    type_sibling: "Kardeş",
    type_friend: "Arkadaş",
    type_relative: "Akraba",
    type_mother: "Anne",
    type_father: "Baba",
    type_brother: "Erkek kardeş",
    type_sister: "Kız kardeş",
    relations: "İlişkiler",
    add_relation: "İlişki ekle",
    remove_relation: "İlişkiyi kaldır",
    relation_type: "İlişki türü",
    social_link_placeholder: "Bağlantı veya kullanıcı adı",
    type_twitter: "X (Twitter)",
    type_linkedin: "LinkedIn",
    type_github: "GitHub",
    type_instagram: "Instagram",
    type_facebook: "Facebook",
    type_mastodon: "Mastodon",
    type_bluesky: "Bluesky",
    type_private: "Özel",
    type_blog: "Blog",
    type_signal: "Signal",
    type_matrix: "Matrix",
    type_telegram: "Telegram",
    type_whatsapp: "WhatsApp",
    type_xmpp: "XMPP",
    email_placeholder: "eposta@ornek.com",
    phone_placeholder: "+90 555 123 4567",
    company_placeholder: "Örnek A.Ş.",
    job_title_placeholder: "Yazılım Mühendisi",
    notes_placeholder: "Bu kişi hakkında notlar ekleyin...",
    address_placeholder: "Atatürk Caddesi No: 123",
    city_placeholder: "İstanbul",
    state_placeholder: "Marmara",
    postal_code_placeholder: "34000",
    country_placeholder: "Türkiye",
    website_placeholder: "https://ornek.com",
    delete_contact_confirmation:
      "{{name}} silinsin mi? Bu işlem geri alınamaz.",
    delete_contacts_confirmation:
      "{{count}} kişiyi silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.",
    add_new_field_type: "Yeni alan türü ekle",
    field_name_placeholder: "Alan adı...",
    skip: "Atla",
    password_strength_weak: "Zayıf",
    password_strength_fair: "Orta",
    password_strength_strong: "Güçlü",
    password_strength_very_secure: "Çok güvenli",
    password_strength_very_secure_tip:
      "Parolanız tahmin edilmeye karşı koyacak kadar uzun ve benzersiz.",
    selected: "seçili",
    are_you_sure: "Emin misiniz?",
    go_back: "Geri dön",
    continue_anyway: "Yine de devam et",
    set_as_default: "Varsayılan olarak ayarla",
    billing_alert_body: "Ödemeniz alınamadı. Erişiminiz yakında kısıtlanacak.",
    billing_alert_body_days:
      "Ödemeniz alınamadı. Erişiminiz {{days}} gün içinde kısıtlanacak.",
    billing_alert_action: "Öde",
    billing_confirm_body:
      "Bankanız bir sonraki ödemenizi onaylamanızı istiyor. Planınızın etkin kalması için ödemeyi onaylayın.",
    billing_confirm_action: "Ödemeyi onayla",
    dismiss: "Kapat",
    web_sandbox_off_title:
      "Web içeriği sistem korumalı alanı olmadan çalışıyor",
    web_sandbox_off_body:
      "Bu bilgisayarda Aster Mail, bubblewrap korumalı alanını başlatamıyor, bu nedenle web içeriği korumalı alan olmadan çalışıyor. Yeniden açmak için bubblewrap paketini yükleyin, ayrıcalıksız kullanıcı ad alanlarına izin verin ve Aster Mail uygulamasını yeniden başlatın.",
    load_content: "Yükle",
    open_link: "Bağlantıyı aç",
    zoom_in: "Yakınlaştır",
    zoom_out: "Uzaklaştır",
    zoom_to_fit: "Pencereye sığdır",
    no_icon: "Simge yok",
    icon_group_essentials: "Temel",
    icon_group_mail: "Posta",
    icon_group_money: "Para",
    icon_group_work: "İş",
    icon_group_school: "Okul",
    color_red: "Kırmızı",
    color_orange: "Turuncu",
    color_amber: "Kehribar",
    color_yellow: "Sarı",
    color_lime: "Limon yeşili",
    color_green: "Yeşil",
    color_emerald: "Zümrüt",
    color_teal: "Deniz mavisi",
    color_cyan: "Camgöbeği",
    color_sky: "Gök mavisi",
    color_blue: "Mavi",
    color_indigo: "Çivit",
    color_violet: "Menekşe",
    color_purple: "Mor",
    color_fuchsia: "Fuşya",
    color_pink: "Pembe",
    color_rose: "Gül",
    color_custom: "Özel renk",
    color_brightness: "Parlaklık",
    color_hex: "Onaltılık renk",
    color_hex_invalid: "#3b82f6 gibi bir onaltılık renk girin",
    tag_icon_tag: "Etiket",
    tag_icon_folder: "Klasör",
    tag_icon_star: "Yıldız",
    tag_icon_bookmark: "Yer imi",
    tag_icon_flag: "Bayrak",
    tag_icon_check: "Onay işareti",
    tag_icon_bell: "Zil",
    tag_icon_heart: "Kalp",
    tag_icon_sparkles: "Parıltılar",
    tag_icon_fire: "Ateş",
    tag_icon_bolt: "Şimşek",
    tag_icon_clock: "Saat",
    tag_icon_info: "Bilgi",
    tag_icon_warning: "Uyarı",
    tag_icon_envelope: "Zarf",
    tag_icon_at: "Et işareti",
    tag_icon_chat: "Sohbet",
    tag_icon_send: "Gönder",
    tag_icon_draft: "Taslak",
    tag_icon_document: "Belge",
    tag_icon_archive: "Arşiv",
    tag_icon_trash: "Çöp kutusu",
    tag_icon_shield: "Kalkan",
    tag_icon_lock: "Kilit",
    tag_icon_eye_slash: "Gizli",
    tag_icon_currency: "Para birimi",
    tag_icon_money: "Para",
    tag_icon_bank: "Banka",
    tag_icon_card: "Kart",
    tag_icon_wallet: "Cüzdan",
    tag_icon_receipt: "Fiş",
    tag_icon_chart: "Grafik",
    tag_icon_cart: "Sepet",
    tag_icon_gift: "Hediye",
    tag_icon_ticket: "Bilet",
    tag_icon_crypto: "Kripto",
    tag_icon_briefcase: "Evrak çantası",
    tag_icon_building: "Bina",
    tag_icon_user: "Kişi",
    tag_icon_users: "Kişiler",
    tag_icon_calendar: "Takvim",
    tag_icon_clipboard: "Pano",
    tag_icon_presentation: "Sunum",
    tag_icon_trophy: "Kupa",
    tag_icon_code: "Kod",
    tag_icon_key: "Anahtar",
    tag_icon_link: "Bağlantı",
    tag_icon_graduation: "Mezuniyet kepi",
    tag_icon_book: "Kitap",
    tag_icon_pencil: "Kurşun kalem",
    tag_icon_calculator: "Hesap makinesi",
    tag_icon_beaker: "Beher",
    tag_icon_language: "Dil",
    pronouns_placeholder: "o/onun",
    tag_icon_package: "Paket",
    tag_icon_home: "Ana sayfa",
    tag_icon_truck: "Kamyon",
    tag_icon_map_pin: "Harita işareti",
    tag_icon_camera: "Kamera",
    tag_icon_music: "Müzik",
    tag_icon_cloud: "Bulut",
    tag_icon_sun: "Güneş",
    tag_icon_moon: "Ay",
    tag_icon_globe: "Küre",
    tag_icon_phone: "Telefon",
    tag_icon_news: "Haberler",
    tag_icon_bulb: "Ampul",
    tag_icon_tools: "Araçlar",
    tag_icon_ban: "Engellendi",
    icon_group_everyday: "Günlük",
    random: "Rastgele",
    custom: "Özel",
    standard: "Standart",
    host: "Sunucu",
    value: "Değer",
    priority: "Öncelik",
    instructions: "Talimatlar",
    tip: "İpucu",
    step_x_of_y: "Adım {{current}} / {{total}}",
    not_detected: "Algılanmadı",
    navigate: "Git",
    commands_count: "{{count}} komut",
    commands_count_one: "{{count}} komut",
    no_commands_found: "Komut bulunamadı",
    type_command_or_search: "Komut yazın veya arayın...",
    failed_to_load_emails:
      "Gelen kutunuz yüklenmedi. Yenilemek için aşağı çekin veya tekrar deneyin. Sunucudaki postanız güvende.",
    no_emails_match_criteria: "Bu ölçütlere uyan e-posta yok",
    failed_to_update_emails:
      "Bu değişiklikler kaydedilmedi. Tekrar deneyin. E-postaların kendisi değişmedi.",
    failed_to_archive_emails:
      "Arşivleme tamamlanmadı. Tekrar deneyin. E-postalar hâlâ gelen kutunuzda.",
    failed_to_unarchive_emails:
      "Gelen kutusuna taşıma tamamlanmadı. Tekrar deneyin. E-postalar hâlâ arşivde.",
    keyboard_shortcut_label: "Klavye kısayolu: {shortcut}",
    something_went_wrong_try_again:
      "Bir sorun oluştu. Birazdan tekrar deneyin.",
    something_went_wrong: "Bir hata oluştu.",
    unexpected_error_refresh:
      "Bir sorun oluştu. Devam etmek için sayfayı yenileyin.",
    unsupported_browser: "Tarayıcı desteklenmiyor.",
    unsupported_browser_detail: "Farklı bir tarayıcı deneyin.",
    try_again: "Tekrar dene",
    view_status: "Durumu görüntüle",
    error_details: "Hata ayrıntıları",
    unable_to_display_email: "Bu e-posta şu anda gösterilemiyor.",
    email_render_error:
      "Bu e-posta bu cihazda görüntülenemedi. Yeniden açmayı deneyin veya ham kaynağı görüntüleyin. Gelen kutunuz etkilenmedi.",
    unable_to_load_composer: "Yazma penceresi yüklenmedi.",
    composer_load_error:
      "Yazma penceresi yüklenmedi. Bu pencereyi kapatıp yeniden açın. Taslağınız kaydedildi.",
    enter_field_value: "{{field}} girin...",
    no_matching_labels: "Eşleşen etiket yok",
    and: "ve",
    emails_marked_as_read: "{{count}} e-posta okundu olarak işaretlendi",
    emails_archived: "{{count}} e-posta arşivlendi",
    emails_moved_to_trash: "{{count}} e-posta çöp kutusuna taşındı",
    emails_starred: "{{count}} e-posta yıldızlandı",
    emails_unstarred: "{{count}} e-postanın yıldızı kaldırıldı",
    emails_permanently_deleted: "{{count}} e-posta kalıcı olarak silindi",
    drafts_deleted: "{{count}} taslak kalıcı olarak silindi",
    spam_emails_moved_to_trash: "{{count}} spam e-posta çöp kutusuna taşındı",
    trash_already_empty: "Çöp kutusu zaten boş",
    remaining: "kalan",
    creating: "Oluşturuluyor...",
    adding: "Ekleniyor...",
    checking: "Kontrol ediliyor...",
    host_name: "Sunucu adı",
    dns_required: "Zorunlu",
    dns_recommended: "Onerilen",
    dns_required_tip:
      "E-postanın çalışması için alan adınızın bu kayda ihtiyacı var. Kaydı DNS sağlayıcınızda ekleyin, ardından doğrulayın.",
    dns_recommended_tip:
      "İsteğe bağlı. Bu kayıt teslimatı ve güvenliği iyileştirir, ancak e-posta onsuz da çalışır.",
    dns_check_txt_tip:
      "Alan adının size ait olduğunu kanıtlar. Aster bunu doğrulamak için bu kaydı arar.",
    dns_check_mx_tip:
      "Alan adınıza gelen e-postaları Aster'a yönlendirir. Bu kayıt olmadan e-posta alamazsınız.",
    dns_check_spf_tip:
      "Alan adınız adına e-posta göndermesine izin verilen sunucuları listeler, böylece e-postaların spam klasörüne düşme olasılığı azalır.",
    dns_check_dkim_tip:
      "Giden e-postalarınıza imza ekler, böylece alıcılar e-postanın değiştirilmediğini anlayabilir.",
    dns_check_dmarc_tip:
      "SPF veya DKIM denetimlerinden geçemeyen e-postalarla ne yapılacağını alıcılara bildirir.",
    dns_status_verified: "Doğrulandı",
    dns_status_warning: "Henüz ayarlanmadı",
    dns_status_failed: "Kayıt eksik",
    dns_status_verified_note: "Aster bu kaydı buldu ve kayıt doğru.",
    dns_status_warning_note:
      "Aster bu kaydı henüz bulamadı. Kaydı DNS sağlayıcınızda ekleyin, ardından doğrulayın.",
    dns_status_failed_note:
      "Bu kayıt daha önce çalışıyordu, ancak Aster şu anda onu bulamıyor. Kaydı DNS sağlayıcınızda yeniden ekleyin.",
    dns_caveat_mx_replaces_existing:
      "Bu, mevcut MX kayitlarinin yerini alir. Eski posta saglayicinizin MX kayitlarini kaldirin, aksi halde yeni postalar Aster'a ulasmaz.",
    dns_caveat_spf_single_record_other_senders:
      "Alan adınızda v=spf1 ile başlayan yalnızca bir TXT kaydı olabilir. Zaten bir kaydınız varsa ikinci bir kayıt eklemek yerine {{include}} ifadesini mevcut kayda ekleyin.",
    dns_caveat_dmarc_add_after_spf_dkim:
      "Bunu en son ekleyin, SPF ve DKIM dogrulandiktan sonra. Erken yayinlamak kendi postanizi spam'e dusurebilir.",
    dns_caveat_dkim_long_value:
      "Bu değer 255 karakterden uzun. Shopify gibi bazı DNS sağlayıcıları bu kadar uzun değerleri kabul etmez. Sağlayıcınız reddederse daha kısa bir anahtar kullanın.",
    dkim_short_key_button: "Daha kısa bir anahtar kullan",
    dkim_short_key_confirm:
      "Aster bu alan adının DKIM anahtarını 255 karaktere sığan 1024 bit bir anahtarla değiştirir. Kaydın adı ve değeri değişir; bu yüzden yeni kaydı DNS sağlayıcınıza ekleyin ve eskisini silin.",
    dkim_short_key_confirm_button: "Anahtarı değiştir",
    dkim_short_key_working: "Anahtar değiştiriliyor",
    dkim_short_key_done:
      "Yeni DKIM anahtarı oluşturuldu. Yeni kaydı DNS sağlayıcınıza ekleyin.",
    dkim_short_key_done_auto:
      "Yeni DKIM anahtarı oluşturuldu ve DNS'inizde yayımlandı.",
    dkim_short_key_wait: "Birkaç saniye bekleyip tekrar deneyin.",
    dns_propagation_note: "DNS değişikliklerinin yayılması 48 saati bulabilir",
    post: "Gönder",
    link_copied: "Bağlantı panoya kopyalandı",
    invite_sent: "Davet gönderildi",
    sent_copy_missing:
      "E-posta gönderildi ancak Gönderilenler klasörüne bir kopyası kaydedilemedi.",
    email_sent: "E-posta gönderildi.",
    undo_send_already_sent: "Geri alınamadı. Zaten gönderildi.",
    undo_send_failed: "Geri alınamadı. Tekrar deneyin.",
    draft_saved_as_copy:
      "Bu taslak başka bir yerde değiştirildi, bu yüzden metniniz yeni bir taslak olarak kaydedildi.",
    draft_held_for_account:
      "Bu taslak başka bir hesaba ait. Kaydetmek için o hesaba geri geçin.",
    undo_send_other_account:
      "Bu iletiyi geri almak için iletiyi gönderen hesaba geri geçin.",
    scheduled_edit_other_account:
      "Bu zamanlanmış mesajı düzenlemek için onu zamanlayan hesaba geri dönün.",
    undo_send_held_for_account:
      "İleti gönderilmedi. İletiyi yazan hesaba geri geçtiğinizde yeniden açılır.",
    send_now_other_account:
      "Bu iletiyi şimdi göndermek için iletiyi yazan hesaba geri geçin.",
    draft_account_unknown:
      "Aster bu taslağın hangi hesaba ait olduğunu belirleyemediği için taslak kaydedilmedi. Kapatmadan önce iletinizi kopyalayın.",
    send_reopened_on_switch:
      "Hesap değiştirdiğiniz için mesajınız gönderilmedi. İnceleyip gönderebilmeniz için yeniden açıldı.",
    send_lost_on_switch:
      "Hesap değiştirdiğinizde gönderdiğiniz bir mesaj iptal edildi ve Aster onu yeniden açamadı.",
    undo_send_opens_in_mailbox:
      "Mesajınız gönderilmedi. Aster mümkün olan en kısa sürede yeniden açar.",
    send_kept_as_draft:
      "Hesabınız hâlâ değiştirildiği için mesajınız gönderilmedi. Taslak olarak açık kalır, böylece birazdan gönderebilirsiniz.",
    held_send_attachments_missing:
      "Mesajınız yeniden açıldı ancak ekleri korunamadı. Göndermeden önce ekleri yeniden ekleyin.",
    undo_send_account_unknown:
      "Mesajınız gönderilmedi. Aster mesajın hangi hesaba ait olduğunu belirleyemediği için yeniden açılamadı.",
    undo_send_failed_offline: "Geri alınamadı. Bağlantınızı kontrol edin.",
    undo_send_too_late: "Bu ileti zaten gönderildi ve geri alınamaz.",
    email_sent_successfully: "E-posta başarıyla gönderildi",
    scheduled_email_cancelled: "Zamanlanmış e-posta iptal edildi",
    scheduled_cancel_draft_failed:
      "Taslak kaydedilemediği için bu e-posta hâlâ zamanlanmış durumda. Tekrar deneyin.",
    scheduled_discard_warning:
      "Bu e-postanın taslağı kaydedilemiyor. Kaydetmeden iptal ederseniz metni geri alamazsınız.",
    scheduled_cancel_without_saving: "Kaydetmeden iptal et",
    scheduled_cancel_failed:
      "Bu zamanlanmış e-posta iptal edilmedi. Yeniden deneyin.",
    scheduled_cancel_partial:
      "Bazı zamanlanmış e-postalar iptal edilmedi. Yeniden deneyin.",
    email_snoozed: "E-posta ertelendi",
    email_unsnoozed: "E-posta ertelemesi kaldırıldı",
    failed_to_snooze:
      "Bu e-posta ertelenmedi. Tekrar deneyin. Hâlâ gelen kutunuzda.",
    failed_to_unsnooze:
      "Bu e-posta gelen kutunuza geri dönmedi. Tekrar deneyin.",
    conversation_moved_to_trash: "Görüşme çöp kutusuna taşındı",
    conversation_archived: "Görüşme arşivlendi",
    conversation_marked_as_spam: "Görüşme spam olarak işaretlendi",
    failed_to_mark_as_spam: "Bu e-posta Spam'e taşınmadı. Tekrar deneyin.",
    failed_to_snooze_conversations:
      "Bu ileti dizileri ertelenmedi. Tekrar deneyin.",
    marked_as_read_toast: "Okundu olarak işaretlendi",
    marked_as_unread_toast: "Okunmadı olarak işaretlendi",
    email_permanently_deleted: "E-posta kalıcı olarak silindi",
    pinned_toast: "Sabitlendi",
    unpinned_toast: "Sabitleme kaldırıldı",
    starred_toast: "Yıldızlandı",
    unstarred_toast: "Yıldız kaldırıldı",
    restored_from_trash: "Çöp kutusundan geri yüklendi",
    marked_as_not_spam: "Spam değil olarak işaretlendi",
    moved_to_inbox_toast: "Gelen kutusuna taşındı",
    copied_successfully: "Başarıyla kopyalandı",
    unlock: "Kilidi aç",
    regenerate: "Yeniden oluştur",
    recipient: "Alıcı",
    sending_soon: "Yakında gönderilecek...",
    in_x_minutes: "{{count}} dakika içinde",
    never: "Asla",
    just_now: "Az önce",
    today: "Bugün",
    yesterday: "Dün",
    today_at_time: "Bugün {{time}}",
    yesterday_at_time: "Dün {{time}}",
    tomorrow_at_time: "Yarın {{time}}",
    date_at_time: "{{date}} {{time}}",
    in_parentheses: "({{text}})",
    snooze_expired: "Bu e-postanın erteleme süresi sona erdi.",
    minutes_remaining: "{{count}} dakika kaldı",
    hours_remaining: "{{count}} saat kaldı",
    days_remaining: "{{count}} gün kaldı",
    weeks_remaining: "{{count}} hafta kaldı",
    minutes_ago_short: "{{count}}d önce",
    hours_ago_short: "{{count}}s önce",
    days_ago_short: "{{count}}g önce",
    weeks_ago_short: "{{count}}h önce",
    months_ago_short: "{{count}}ay önce",
    years_ago_short: "{{count}}y önce",
    x_days_ago: "{{count}} gün önce",
    minutes_ago_long: "{{count}} dakika önce",
    hours_ago_long: "{{count}} saat önce",
    days_ago_long: "{{count}} gün önce",
    weeks_ago_long: "{{count}} hafta önce",
    months_ago_long: "{{count}} ay önce",
    active: "Aktif",
    paused: "Duraklatıldı",
    unnamed_contact: "Adsız kişi",
    unnamed: "Adsız",
    same_email: "Aynı e-posta",
    same_phone: "Aynı telefon",
    unknown: "Bilinmiyor",
    text_type: "Metin",
    date_type: "Tarih",
    number_type: "Sayı",
    phone_type: "Telefon",
    email_type: "E-posta",
    failed_to_fetch_contacts:
      "Kişileriniz yüklenmedi. Tekrar deneyin. Kayıtlı kişileriniz güvende.",
    failed_to_delete_contact: "Bu kişi kaldırılmadı. Tekrar deneyin.",
    contact_deleted: "Kişi silindi",
    contact_saved: "Kişi kaydedildi",
    contact_created: "Kişi oluşturuldu",
    failed_to_create_contact: "Tekrar deneyin.",
    failed_to_save_contact:
      "Bu kişide yaptığınız değişiklikler kaydedilmedi. Tekrar deneyin. Önceki sürüm hâlâ duruyor.",
    failed_to_delete_contacts: "Bu kişiler kaldırılmadı. Tekrar deneyin.",
    failed_to_update_favorites: "Favorileriniz güncellenmedi. Tekrar deneyin.",
    failed_to_read_file: "Bu dosya okunamadı. Farklı bir dosya deneyin.",
    import_failed:
      "İçe aktarma tamamlanmadı. Tekrar deneyin. Mevcut verileriniz değişmedi.",
    scan_failed: "Tekrar deneyin.",
    failed_to_load_custom_fields: "Bu özel alanlar yüklenmedi. Tekrar deneyin.",
    failed_to_create_field: "Bu özel alan kaydedilmedi. Tekrar deneyin.",
    delete_custom_field_title: "Özel alan silinsin mi?",
    delete_custom_field_message:
      "Bu alanı silmek, değerlerini tüm kişilerden de kaldırır. Bu işlem geri alınamaz.",
    failed_to_delete_field: "Bu özel alan kaldırılmadı. Tekrar deneyin.",
    failed_to_save_value:
      "Değişikliğiniz kaydedilmedi. Tekrar deneyin. Önceki değer hâlâ geçerli.",
    never_synced: "Hiç senkronize edilmedi",
    last_sync_successful: "Son senkronizasyon başarılı",
    last_sync_failed:
      "Son eşitleme tamamlanmadı. Aster otomatik olarak yeniden dener.",
    failed_to_forward:
      "Yönlendirme gönderilmedi. Tekrar deneyin. Taslağınız kaydedildi.",
    failed_to_schedule:
      "Zamanlama kaydedilmedi. Tekrar deneyin. Taslağınız güvende.",
    sync_failed:
      "Eşitleme tamamlanmadı. Aster otomatik olarak yeniden dener. Her iki taraftaki postanız güvende.",
    clearing: "Temizleniyor...",
    clear: "Temizle",
    clear_all: "Tümünü temizle",
    loading_more: "Daha fazla yükleniyor...",
    verify: "Doğrula",
    add_domain: "Alan adı ekle",
    removed_from_folder: "{{folder}} klasöründen kaldırıldı",
    moved_to_folder: "{{folder}} klasörüne taşındı",
    removed_label: "{{label}} etiketi kaldırıldı",
    added_label: "{{label}} etiketi eklendi",
    spam_emails_permanently_deleted:
      "{{count}} spam e-posta kalıcı olarak silindi",
    trash_emptied: "Çöp kutusu boşaltıldı",
    spam_empty_failed:
      "İstenmeyen posta klasörü boşaltılamadı. Birazdan tekrar deneyin. Hiçbir şey kaldırılmadı.",
    conversations_marked_as_spam_bulk:
      "{{count}} görüşme spam olarak işaretlendi",
    conversations_restored_bulk: "{{count}} görüşme geri yüklendi",
    failed_to_restore_conversations:
      "Bu ileti dizileri geri yüklenmedi. Tekrar deneyin.",
    conversations_snoozed_bulk: "{{count}} görüşme ertelendi",
    conversations_marked_as_read_bulk:
      "{{count}} görüşme okundu olarak işaretlendi",
    conversations_marked_as_unread_bulk:
      "{{count}} görüşme okunmadı olarak işaretlendi",
    conversations_removed_from_folder:
      "{{count}} görüşme {{folder}} klasöründen kaldırıldı",
    conversations_moved_to_folder:
      "{{count}} görüşme {{folder}} klasörüne taşındı",
    conversations_removed_label:
      "{{count}} görüşme: {{label}} etiketi kaldırıldı",
    conversations_added_label: "{{count}} görüşme: {{label}} etiketi eklendi",
    already_in_folder: "Zaten {{folder}} klasöründe",
    cannot_move_from_view: "Bu görünümden ileti taşıyamazsınız.",
    already_has_label: "Zaten {{label}} etiketli",
    contact_details: "Kişi ayrıntıları",
    history: "Geçmiş",
    all_mail: "Tüm postalar",
    import_contacts: "Kişileri içe aktar",
    import_contacts_short: "İçe aktar",
    import_choose_file_desc:
      "Kişileri içe aktarmak için bir dosya seçin. Desteklenen formatlar: vCard (.vcf) ve CSV.",
    click_to_select_file: "Dosya seçmek için tıklayın",
    or_drag_and_drop: "veya sürükleyip bırakın",
    map_csv_columns: "CSV sütunlarını kişi alanlarıyla eşleştirin:",
    import_complete: "İçe aktarma tamamlandı",
    contacts_imported_desc: "Kişileriniz içe aktarıldı",
    importing: "İçe aktarılıyor...",
    imported: "İçe aktarıldı",
    skipped: "Atlandı",
    failed: "Başarısız",
    disable: "Devre dışı bırak",
    sync: "Senkronize et",
    unknown_time: "bilinmeyen zaman",
    relationship: "İlişki",
    no_contact_selected: "Kişi seçilmedi",
    select_contact_hint:
      "Ayrıntılarını görüntülemek için listeden bir kişi seçin",
    export_all: "Tümünü dışa aktar",
    no_contacts: "Kişi yok",
    failed_to_load_contacts: "Kisiler yüklenmedi.",
    mass_email_limited: "Yalnizca ilk {{count}} adres eklendi.",
    add_contacts_hint: "Başlamak için kişi ekleyin",
    add_contact: "Kişi ekle",
    file_too_large:
      "Bu dosya {{size}} MB ve boyut sınırının üzerinde. Daha küçük bir dosya seçin.",
    delete_failed: "Tekrar deneyin.",
    download_failed: "Bu indirme tamamlanmadı. Tekrar deneyin.",
    download_complete: "İndirme tamamlandı",
    downloaded_file: "{{file_name}} indirildi",
    open_file: "Aç",
    show_in_folder: "Klasörde göster",
    show_in_finder: "Finder'da göster",
    download_open_failed:
      "Bu dosya açılamadı. Taşınmış veya silinmiş olabilir.",
    download_reveal_failed:
      "Bu dosya gösterilemedi. Taşınmış veya silinmiş olabilir.",
    attachment_locked:
      "Bu ek, şifreleme anahtarı bu cihazda kullanılamadığı için açılamıyor.",
    attachment_content_mismatch:
      "Bu ek, birlikte geldiği iletiyle eşleşmediği için açılmadı.",
    attach_public_key: "Genel anahtarı ekle",
    no_public_key_for_address: "Bu adres için genel anahtar yok",
    public_key_not_attached:
      "Genel anahtarınız bu adres için kullanılamadığından eklenmedi",
    scheduled_no_public_key:
      "Zamanlanmış e-postalar genel anahtarınızı içermez",
    scheduled_no_priority: "Zamanlanmış e-postalar öncelik içermez",
    scheduled_no_attachments:
      "Zamanlanmış e-postalar henüz ek içeremez. Şimdi gönderin veya zamanlamak için dosyaları kaldırın.",
    scheduled_connected_account:
      "Zamanlanmış gönderim bağlı hesaplar için kullanılamaz. Bu iletiyi şimdi gönderin ya da bir Aster adresi seçin.",
    connected_account_no_protection:
      "Bağlı hesaplar şifrelenmiş, parola korumalı veya süresi dolan e-postalar gönderemez. Bu iletiyi göndermek için bir Aster adresi seçin veya bu seçenekleri kapatın.",
    message_expiry_passed:
      "Bu iletinin süresi doldu. Yeni bir zaman seç ya da süre sonunu kaldır, ardından tekrar gönder.",
    draft_options_need_upgrade:
      "Planın bu taslakta ayarlanan süre sonunu veya parolayı içermiyor. Göndermeden önce planını yükselt ya da bunları kaldır.",
    reply_password_unsupported:
      "Hızlı yanıtlar ileti parolasını desteklemiyor. Parolayı korumak için bu yanıtı Taslaklar'dan aç. Buradan göndermek için parolayı kaldır.",
    message_changed_before_send:
      "İletin gönderilmeden önce değişti, bu yüzden gönderilmedi. İletiyi gözden geçir ve tekrar dene.",
    quick_reply_options_unsupported:
      "Hızlı yanıtlar ileti parolasını veya süre sonunu desteklemiyor. Bunları korumak için bu yanıtı Taslaklar'dan aç ve oradan gönder.",
    quick_reply_schedule_unsupported:
      "Hızlı yanıtlar zamanlanamaz. Zamanlanan saati korumak için bu yanıtı Taslaklar'dan aç ve oradan gönder.",
    draft_options_missing:
      "Bu taslağın parolası veya süre sonu artık ayarlı değil. Taslak başka bir cihazda veya uygulamanın eski bir sürümünde değiştirildi. Göndermeden önce bu seçenekleri kontrol et.",
    draft_options_send_title: "Bu seçenekler olmadan gönderilsin mi?",
    draft_options_send_both:
      "Bu taslak bir parola ve süre sonuyla kaydedildi, ancak bunlar bu kopyada yok. Korumak için iptal et ve yeniden ayarla.",
    draft_options_send_password:
      "Bu taslak bir parolayla kaydedildi, ancak parola bu kopyada yok. Korumak için iptal et ve yeniden ayarla.",
    draft_options_send_expiry:
      "Bu taslak bir süre sonuyla kaydedildi, ancak süre sonu bu kopyada yok. Korumak için iptal et ve yeniden ayarla.",
    draft_options_send_confirm: "Seçenekler olmadan gönder",
    draft_files_missing:
      "Bu taslaktaki bazı dosyalar yüklenemedi veya kaydedilemedi. Göndermeden önce ihtiyacın olan dosyaların ekli olduğunu kontrol et.",
    draft_files_missing_named:
      "Bu dosyalar yüklenemedi veya kaydedilemedi: {{names}}. Göndermeden önce ihtiyacın olan dosyaların ekli olduğunu kontrol et.",
    draft_files_missing_count:
      "Yüklenemeyen veya kaydedilemeyen dosya sayısı: {{count}}. Göndermeden önce ihtiyacın olan dosyaların ekli olduğunu kontrol et.",
    draft_files_send_title: "Eksik dosyalar olmadan gönderilsin mi?",
    draft_files_options_send_title:
      "Bu seçenekler ve dosyalar olmadan gönderilsin mi?",
    draft_files_send_confirm: "Bunlar olmadan gönder",
    draft_origin_notice: "Aster Mail bu taslağı sizin yazdığınızı doğrulayamıyor. Göndermeden önce alıcıları, iletiyi ve dosyaları kontrol edin.",
    draft_origin_send_title: "Bu taslak gönderilsin mi?",
    draft_origin_send_message: "Aster Mail bu taslağı sizin yazdığınızı doğrulayamıyor. Yalnızca iletiyi ve burada listelenen her adresi tanıyorsanız gönderin.",
    draft_origin_send_confirm: "Taslağı gönder",
    draft_origin_label: "Doğrulanmadı",
    scheduled_no_expiry:
      "Zamanlanmış e-postalar henüz süre sonu kullanamaz. Şimdi gönder ya da zamanlamak için süre sonunu kaldır.",
    scheduled_too_far_ahead:
      "Zamanlanmış e-postalar en fazla 28 gün sonrasına planlanabilir. Daha erken bir zaman seçin.",
    scheduled_requires_encryption:
      "Zorunlu şifrelemeyi açtınız ve dış adreslere giden zamanlanmış e-postalar uçtan uca şifrelenmez. Bu iletiyi şimdi gönderin veya Ayarlar'da zorunlu şifrelemeyi kapatın.",
    scheduled_no_pgp:
      "Dış adreslere giden zamanlanmış e-postalar henüz PGP şifrelemesini kullanamaz. Şifrelemek için bu iletiyi şimdi gönderin.",
    expiry_no_pgp:
      "Süresi dolan ve dış adreslere giden e-postalar PGP şifrelemesini kullanamaz. Bu iletiyi PGP ile şifrelemek için süre sınırını kaldırın.",
    offline_password_protected_unavailable:
      "Çevrimdışıyken parola korumalı e-postaları sıraya alamazsınız. Yeniden bağlandığınızda iletiyi gönderin.",
    offline_settings_unavailable:
      "Ayarlarınız yüklenemediği için ileti gönderilmedi. Yeniden bağlandığınızda tekrar deneyin.",
    cannot_send_key_changed_offline:
      "Bu ileti gönderilmeyi beklerken bir alıcının şifreleme anahtarı değişti, bu yüzden ileti gönderilmedi.",
    failed_to_merge_contacts:
      "Birleştirme tamamlanmadı. Tekrar deneyin. Özgün kişileriniz değişmedi.",
    enter_valid_emails: "Geçerli e-posta adresleri girin",
    enter_contact_details: "Kişi bilgilerini girin",
    select_valid_image: "Bir JPEG, PNG, WebP veya GIF görsel seçin",
    image_too_large:
      "Bu görsel 10 MB sınırının üzerinde. Daha küçük veya sıkıştırılmış bir görsel kullanın.",
    failed_to_upload_photo: "Tekrar deneyin.",
    contact_photo: "Kişi fotoğrafı",
    failed_to_delete_account: "Hesabınız silinemedi. Tekrar deneyin.",
    no_emails_older_than_30_days: "30 günden eski e-posta yok",
    no_newsletters_found: "Arşivlenecek bülten bulunamadı",
    newsletters_archived: "{{count}} bülten arşivlendi",
    reported_as_phishing: "Kimlik avı olarak bildirildi",
    pinned_to_top: "Üste sabitlendi",
    emails_snoozed_until: "{{count}} e-posta {{time}} tarihine kadar ertelendi",
    emails_from_senders_archived:
      "{{senders}} kişiden {{count}} e-posta arşivlendi",
    emails_from_senders_deleted:
      "{{senders}} kişiden {{count}} e-posta silindi",
    emails_added_to_folder: "{{count}} e-posta {{folder}} klasörüne eklendi",
    failed_to_snooze_emails:
      "Bu e-postalar ertelenmedi. Tekrar deneyin. Hâlâ gelen kutunuzdalar.",
    failed_to_copy: "Tekrar deneyin.",
    error_copied_to_clipboard: "Hata panoya kopyalandı",
    failed_to_update_contact:
      "Kişi değişiklikleriniz kaydedilmedi. Tekrar deneyin. Önceki sürüm hâlâ duruyor.",
    failed_to_block_sender: "Bu gönderen engellenemedi. Tekrar deneyin.",
    failed_to_rename_folder:
      "Bu klasörün adı değiştirilmedi. Tekrar deneyin. Klasör ve e-postaları değişmedi.",
    failed_to_change_folder_color:
      "Klasör rengi güncellenmedi. Tekrar deneyin.",
    failed_to_delete_folder:
      "Bu klasör kaldırılmadı. Tekrar deneyin. İçindeki e-postalar güvende.",
    failed_to_move_folder: "Tekrar deneyin.",
    failed_to_update_folder_encryption:
      "Klasör kilidi ayarı değişmedi. Tekrar deneyin. Klasör olduğu gibi kalıyor.",
    failed_to_rename_label: "Tekrar deneyin.",
    failed_to_change_label_color: "Etiket rengi güncellenmedi. Tekrar deneyin.",
    failed_to_change_label_icon:
      "Etiket simgesi güncellenmedi. Tekrar deneyin.",
    failed_to_delete_label:
      "Bu etiket kaldırılmadı. Tekrar deneyin. E-postalarınız etkilenmedi.",
    failed_to_create_label: "Tekrar deneyin.",
    failed_to_create_folder_error: "Tekrar deneyin.",
    folder_plan_limit_reached:
      "Mevcut planınızın klasör sınırına ulaştınız. Daha fazla oluşturmak için yükseltin.",
    authenticate_to_send: "E-posta göndermek için kimlik doğrulayın",
    send_authentication_failed:
      "Kimlik doğrulama tamamlanmadı, bu yüzden bu e-posta gönderilmedi.",
    failed_to_send_reply:
      "Bu yanıt gönderilmedi. Tekrar deneyin. Taslağınız kaydedildi.",
    failed_to_delete_draft: "Tekrar deneyin.",
    failed_to_update_rule:
      "Bu kural kaydedilmedi. Tekrar deneyin. Önceki sürüm hâlâ etkin.",
    failed_to_send_verification:
      "Doğrulama e-postası gönderilemedi. Birazdan tekrar deneyin.",
    failed_to_load_email: "Bu e-posta yüklenmedi.",
    failed_to_decrypt_email:
      "Bu e-posta bu cihazda açılamadı. Sayfayı yenileyin. Sorun devam ederse oturumu kapatıp yeniden oturum açın.",
    failed_to_disable_2fa:
      "İki faktörlü kimlik doğrulama kapatılamadı. Tekrar deneyin. Hesabınız hâlâ korunuyor.",
    removed_from_contacts: "Kişilerden kaldırıldı",
    added_to_contacts: "Kişilere eklendi",
    senders_emails_count: "{{senders}} ({{emails}})",
    no_read_emails_to_archive: "Arşivlenecek okunmuş e-posta yok",
    no_unread_emails: "Okunmamış e-posta yok",
    email_copied: "E-posta kopyalandı",
    message_id_copied: "Mesaj kimliği kopyalandı",
    draft_deleted: "Taslak kalıcı olarak silindi",
    no_recipients: "Alıcı yok",
    sync_complete: "Senkronizasyon tamamlandı",
    sync_timeout:
      "Senkronizasyon beklenenden uzun sürüyor ve hâlâ devam ediyor olabilir.",
    session_expired_login: "Bu oturum sona erdi. Güvenliğiniz için lütfen tekrar giriş yapın.",
    session_expired_refresh:
      "Oturumunuz sona erdi. Yeniden giriş yapmak için sayfayı yenileyin. Verileriniz güvende.",
    email_in_locked_folder:
      "Bu e-posta kilitlediğiniz bir klasörde. Açmak için klasörün kilidini açın.",
    no_vault_available:
      "Özel anahtarlarınız bu cihazda yüklü değil. Kilidini açmak için yeniden giriş yapın. Sunucudaki anahtarlarınıza dokunulmadı.",
    offline_action_queued:
      "Çevrimdışısınız. Bu işlem sıraya alındı ve yeniden bağlandığınızda tamamlanır.",
    failed_to_update: "Tekrar deneyin.",
    failed_to_fetch_tags: "Tekrar deneyin.",
    failed_to_fetch_folders: "Tekrar deneyin.",
    failed_to_unlock_folder:
      "Bu klasörün kilidi açılamadı. Parolanızı kontrol edip tekrar deneyin. Klasör içeriği güvende.",
    incorrect_password:
      "Parola yanlış. Tekrar deneyin. Hesabınız kilitlenmedi.",
    folder_no_password_protection:
      "Bu klasörün şu anda bir parolası yok, dolayısıyla değiştirilecek bir şey de yok.",
    password_already_set:
      "Bu klasörün zaten bir parolası var. Güncellemek için Parolayı değiştir'i kullanın.",
    folder_must_be_unlocked:
      "Bu ayarı değiştirmek için önce klasörün kilidini açın.",
    cannot_remove_vault_password:
      "Vault klasörünüzün her zaman kendi parolasına ihtiyacı vardır ve bu koruma kaldırılamaz.",
    failed_to_load_snoozed_emails:
      "Ertelenen e-postalarınız yüklenmedi. Tekrar deneyin. Sunucuda güvendeler.",
    unexpected_error: "Bir sorun oluştu. Tekrar deneyin.",
    failed_to_load_drafts:
      "Taslaklarınız yüklenmedi. Tekrar deneyin. Kayıtlı taslaklarınız güvende.",
    failed_to_load_scheduled_emails:
      "Zamanlanmış e-postalarınız yüklenmedi. Tekrar deneyin. Gönderim planları değişmedi.",
    value_too_long:
      "Bu değer uzunluk sınırının üzerinde. Daha kısa bir değer kullanın.",
    please_enter_valid_domain:
      "Bu geçerli bir alan adı değil. example.com gibi bir alan adı girin.",
    please_enter_valid_email:
      "Bu geçerli bir e-posta adresi değil. name@example.com gibi bir adres girin.",
    email_local_part_too_long:
      "@ işaretinden önceki kısım fazla uzun. Daha kısa bir adres kullanın.",
    forwarding_rule_updated: "Yönlendirme kuralı güncellendi",
    forwarding_rule_created: "Yönlendirme kuralı oluşturuldu",
    email_sent_via_external: "E-posta harici hesap üzerinden gönderildi.",
    encryption_keys_rotated: "Şifreleme anahtarları döndürüldü",
    failed_to_retrieve_key:
      "Mevcut anahtarınız sunucudan alınamadı. Tekrar deneyin.",
    sending: "Gönderiliyor...",
    in_one_minute: "1 dk içinde",
    marketing: "Pazarlama",
    operation: "İşlem",
    folder_label: "Klasör",
    please_enter_valid_url:
      "Bu geçerli bir web adresi değil. https://example.com gibi tam bir bağlantı girin.",
    contact_import_hint:
      "Şirket adı veya telefon numarası yeterli. İçe aktarmadan önce her kişiyi inceleyebilirsiniz.",
    contact_import_auto: "Otomatik",
    contact_import_skips:
      "Şu kayıtlarda iletişim bilgisi bulunamadı: {{records}}. Alan eşleştirmesini kontrol edin veya şirket adı ya da telefon numarası ekleyin.",
    csv_file_empty: "Bu CSV'de satır yok. Farklı bir dosya deneyin.",
    label_name_cannot_be_empty: "Bu etiket için bir ad girin.",
    folder_name_cannot_be_empty: "Bu klasör için bir ad girin.",
    please_enter_password: "Devam etmek için parolanızı girin.",
    rotation_failed:
      "Anahtar yenileme tamamlanmadı. Parolanızı kontrol edin ve tekrar deneyin. Eski anahtarlarınız çalışmaya devam ediyor ve verileriniz güvende.",
    delete_account_error:
      "Hesabınız silinemedi. Birazdan tekrar deneyin. Sorun devam ederse hello@aster.me ile iletişime geçin.",
    encryption_vault_not_available:
      "Özel anahtarlarınız bu cihazda kilitli. Kilidi açmak için yeniden giriş yapın. Sunucudaki anahtarlarınız değişmedi.",
    email_data_missing:
      "Bu e-postanın içeriği yüklenemedi. Gelen kutunuzdan yeniden açın. Gelen kutunuzda bir değişiklik olmadı.",
    message_temporarily_unavailable:
      "Bu ileti geçici olarak kullanılamıyor. Birazdan tekrar deneyin.",
    show_older_messages: "Daha eski mesajları göster",
    attachment_temporarily_unavailable:
      "Bu ek geçici olarak kullanılamıyor. Birazdan tekrar deneyin.",
    unavailable_try_again: "Tekrar dene",
    later: "Daha Sonra",
    welcome_to_aster: "Aster Mail'e Hoş Geldiniz",
    purchase_thank_you:
      "Satın aldığınız için teşekkürler. Aboneliğiniz artık aktif.",
    view_billing_settings: "Faturalandırma ayarlarını görüntüle",
    welcome_description:
      "Bu tur yaklaşık bir dakika sürer ve başlamanıza yardımcı olan dört özelliği tanıtır.",
    organize_with_folders: "Klasörlerle düzenleyin",
    organize_folders_description:
      "Bir mesajı klasöre sürükleyerek yerleştirin ya da birkaçını seçip birlikte taşıyın. Klasör eklemek için Klasörler yanındaki + işaretine tıklayın.",
    customize_settings_description:
      "Ayarlar bölümünde takma ad ekler, kendi alan adınızı bağlar ve iki adımlı doğrulamayı açarsınız.",
    youre_ready: "Hazırsınız",
    youre_ready_description:
      "Postanız şifrelenmiş olarak saklanır ve anahtarlar yalnızca sizde olur. Tüm klavye kısayollarını görmek için istediğiniz zaman ? tuşuna basın.",
    skip_tour: "Turu atla",
    get_started: "Başla",
    step: "Adım",
    protected_in_transit: "Aktarımda korumalı",
    encryption_available: "Şifreleme kullanılabilir",
    encryption_available_desc:
      "Bu alıcının, herkese açık bir anahtar sunucusunda Aster'ın doğrulayamadığı bir anahtarı var. Bu iletiyi uçtan uca şifrelemek için kilide tıklayın.",
    click_to_encrypt: "Bu iletiyi uçtan uca şifrelemek için tıklayın",
    click_to_disable_encryption:
      "Şifrelendi - bu ileti için kapatmak üzere tıklayın",
    encryption_on_click_to_turn_off:
      "Bu ileti için şifreleme açık. Kapatmak için tıklayın.",
    encryption_status_unknown: "Şifreleme durumu kullanılamıyor",
    encryption_status_unknown_desc:
      "Bu alıcının anahtarları denetlenemedi. Bu iletinin uçtan uca şifrelenip şifrelenemeyeceğini görmek için tekrar deneyin.",
    end_to_end_encrypted_label: "Uçtan uca şifreli",
    encrypted_in_transit_stored:
      "Aktarımda şifreli ve şifreli olarak depolanır.",
    encrypted_in_transit_from_aster:
      "Bu mesaj Aster'dan geliyor, bu nedenle Aster gönderirken içeriğini biliyordu. Aktarımda korunur ancak uçtan uca şifreli değildir.",
    only_you_and_sender: "Yalnızca siz ve gönderen bunu okuyabilir.",
    only_you_and_sender_details_from_server:
      "Yalnızca siz ve gönderen bunu okuyabilir. Gönderenin adı, alıcılar ve tarih sunucudan gelir ve uçtan uca şifreleme kapsamında değildir.",
    encrypted_to_you_unconfirmed_sender:
      "Bu ileti açık anahtarınızla şifrelendi. Gönderenin kimliği doğrulanmadı.",
    only_you_can_read_contacts:
      "Kişilerinizi yalnızca siz okuyabilirsiniz. Aster bu verileri göremez.",
    failed_to_send_email:
      "Bu e-posta gönderilmedi. Tekrar deneyin. Taslağınız kaydedildi.",
    failed_to_send_external_email:
      "Bu e-posta bağlı harici hesabınız üzerinden gönderilmedi. Tekrar deneyin. Taslağınız kaydedildi.",
    external_account_token_missing:
      "Bağladığınız dış hesap üzerinden gönderim yapabilmeniz için hesabın yeniden bağlanması gerekiyor. Yeniden bağlamak için Ayarlar > İçe ve dışa aktarma > Harici Hesaplar bölümüne gidin.",
    failed_to_send_via_external:
      "Bağlı dış hesabınız üzerinden gönderilemedi. Tekrar deneyin. Taslağınız kaydedildi.",
    offline_change_failed:
      "Çevrimdışıyken yaptığınız bir değişiklik kaydedilemedi.",
    storage_key_saved_chats_pending:
      "Kayıtlı sohbet verilerinin bir kısmı yeni anahtarınıza taşınamadığı için Aster Mail eski anahtarınızı hâlâ kabul ediyor. Aster Mail denemeye devam eder.",
    storage_key_saved_items_pending:
      "Kaydedilen bazı öğeler henüz güncellenemedi, bu nedenle eski bir anahtar kullanılmaya devam ediyor. Her gün yeniden denenir.",
    storage_key_update_pending:
      "Aster Mail, kayıtlı verilerinizi koruyan anahtarı güncellemeyi tamamlayamadı. Değişiklikleriniz kaydedilmeye devam ediyor ve Aster Mail arka planda denemeyi sürdürüyor.",
    offline_send_failed: "Çevrimdışıyken yazdığınız bir e-posta gönderilemedi.",
    offline_send_in_drafts:
      "Dış adreslere giden e-postalarda süre sınırı ve PGP şifrelemesi birlikte kullanılamaz. Bu e-posta Taslaklar klasörüne geri döndü. Göndermeden önce süre sınırını ve şifreleme tercihinizi kontrol edin.",
    offline_send_expired_in_drafts:
      "Bu e-postanın süre sınırı geçti. E-posta Taslaklar klasörüne geri döndü. Göndermeden önce yeni bir süre sınırı seçin veya süre sınırını kaldırın.",
    offline_email_queued:
      "Çevrimdışısınız. Bu e-posta yeniden bağlandığınızda gönderilir.",
    failed_to_queue_offline:
      "Bu e-posta daha sonra gönderilmek üzere sıraya alınamadı. Tekrar deneyin. Taslağınız kaydedildi.",
    password_needs_outside_recipients_only:
      "Parola koruması yalnızca tüm alıcılar başka bir e-posta sağlayıcısı kullandığında çalışır. Aster kullanıcılarını eklemek için parola korumasını kapatın veya onlara ayrı bir ileti gönderin.",
    failed_to_schedule_email:
      "Zamanlama kaydedilmedi. Tekrar deneyin. Taslağınız kaydedildi.",
    failed_to_restore_draft:
      "Bu taslak geri yüklenemedi. Yeniden açmayı deneyin. Diğer taslaklarınız etkilenmedi.",
    failed_to_undo_spam: "Bu işlem geri alınamadı. Öğeyi elle geri taşıyın.",
    conversation_moved_to_trash_toast: "Görüşme çöp kutusuna taşındı",
    failed_to_undo_trash: "Bu işlem geri alınamadı. Öğeyi elle geri taşıyın.",
    message_archived: "Mesaj arşivlendi",
    message_moved_to_trash: "Mesaj çöp kutusuna taşındı",
    message_marked_as_spam: "Mesaj spam olarak işaretlendi",
    undo_failed: "Tekrar deneyin.",
    expired: "Süresi doldu",
    expires_in: "Kalan süre: ",
    report_phishing: "Kimlik avı bildir",
    suspicious: "Şüpheli",
    dangerous: "Tehlikeli",
    click_to_edit: "Düzenlemek için tıklayın",
    write_your_message: "Mesajınızı yazın...",
    write_your_reply: "Yanıtınızı yazın...",
    switch_to_rich_text: "Zengin metne geç",
    switch_to_plain_text: "Düz metne geç",
    plain_text_label: "Düz metin",
    font_size_label: "Yazı tipi boyutu",
    font_family_label: "Yazı tipi",
    font_family_default: "Varsayılan yazı tipi",
    font_family_monospace: "Eş aralıklı",
    table_insert: "Tablo ekle",
    table_options: "Tablo seçenekleri",
    table_rows: "Satırlar",
    table_columns: "Sütunlar",
    table_show_borders: "Kenarlıkları göster",
    table_insert_row_above: "Üste satır ekle",
    table_insert_row_below: "Alta satır ekle",
    table_insert_column_before: "Önüne sütun ekle",
    table_insert_column_after: "Arkasına sütun ekle",
    table_delete_row: "Satırı sil",
    table_delete_column: "Sütunu sil",
    table_delete: "Tabloyu sil",
    table_add_row: "Satır ekle",
    table_remove_row: "Satır çıkar",
    table_add_column: "Sütun ekle",
    table_remove_column: "Sütun çıkar",
    table_insert_confirm: "Ekle",
    enter_url_display_text: "Bir URL ve isteğe bağlı görüntüleme metni girin",
    emoji: "Emoji",
    recipients: "Alıcılar",
    encrypted_attachment: "Şifreli ek",
    forward_attachments_changed:
      "Bazı ekler özgün iletiyle gönderilen dosyalarla eşleşmediği için bu iletiye eklenmedi.",
    forward_attachments_locked:
      "Bazı eklerin şifreleme anahtarı bulunmadığı için bu mesaja eklenmedi.",
    forward_attachments_unavailable: "Bazı ekler bu iletiye eklenemedi.",
    image: "Görsel",
    system_email_tip: "Bu bir Aster sistem e-postasıdır",
    chip_folder_tip: "Klasör: {{folder}}",
    chip_label_tip: "Etiket: {{label}}",
    chip_domain_tip: "{{domain}} alan adındaki bir adrese gönderildi",
    system: "Sistem",
    failed_to_permanently_delete: "Bu öğeler kaldırılmadı. Tekrar deneyin.",
    failed_to_delete_emails: "Bu e-postalar kaldırılmadı. Tekrar deneyin.",
    failed_to_mark_as_read:
      "Bu e-postalar hâlâ okunmadı olarak işaretli. Tekrar deneyin.",
    failed_to_mark_as_unread:
      "Bu e-postalar hâlâ okundu olarak işaretli. Tekrar deneyin.",
    n_conversations_archived: "{{ count }} görüşme arşivlendi",
    n_conversations_archived_one: "{{count}} sohbet arşivlendi",
    n_conversations_archived_other: "{{count}} sohbet arşivlendi",
    n_conversations_moved_to_trash: "{{ count }} görüşme çöp kutusuna taşındı",
    n_conversations_moved_to_trash_one: "{{count}} sohbet çöp kutusuna taşındı",
    n_conversations_moved_to_trash_other:
      "{{count}} sohbet çöp kutusuna taşındı",
    n_conversations_marked_as_spam:
      "{{ count }} görüşme spam olarak işaretlendi",
    n_conversations_marked_as_spam_one:
      "{{ count }} görüşme spam olarak işaretlendi",
    external_only: "Yalnızca harici",
    all_accounts: "Tüm hesaplar",
    failed_to_rotate_keys:
      "Anahtar yenileme tamamlanmadı. Tekrar deneyin. Eski anahtarlarınız hâlâ çalışıyor ve verileriniz güvende.",
    rotation_plan_required:
      "Planınız özel anahtar yenilemeyi içermiyor. Anahtarlarınızı yenilemek için planınızı yükseltin.",
    rotation_keys_rejected:
      "Aster yeni anahtarları kabul edemedi. Uygulamayı yeniden yükleyin ve tekrar deneyin.",
    rotation_server_unavailable:
      "Aster'a ulaşılamadı. Bağlantınızı kontrol edin ve tekrar deneyin.",
    rotation_key_generation_failed:
      "Cihazınız yeni anahtarları oluşturamadı. Diğer sekmeleri kapatın ve tekrar deneyin.",
    rotation_identity_out_of_date:
      "Hesabınızın kimlik anahtarı güncel değil, bu nedenle anahtar yenileme tamamlanmadı. Cihazlarınızdaki Aster uygulamasını güncelleyip tekrar deneyin. Sorun devam ederse destek ekibiyle iletişime geçin.",
    read: "Okundu",
    or_conjunction: "veya",
    press_label: "Basın",
    anywhere_to_open_shortcuts: "bu pencereyi açmak için herhangi bir yerde",
    showing_shortcuts_for: "Kısayollar gösteriliyor:",
    emoji_smileys: "Suratlar",
    emoji_gestures: "Jestler",
    emoji_symbols: "Semboller",
    emoji_animals: "Hayvanlar",
    emoji_food: "Yiyecek",
    emoji_travel: "Seyahat",
    emoji_objects: "Nesneler",
    emoji_activities: "Etkinlikler",
    emoji_flags: "Bayraklar",
    no_emojis_found: "Emoji bulunamadı",
    emoji_recent: "Son kullanılanlar",
    item_copied: "{{ label }} kopyalandı",
    copied_item: "{{ label }} kopyalandı",
    blocked_email: "{{ email }} engellendi",
    unblocked_email: "{{ email }} engeli kaldırıldı",
    removed_from_allowlist: "{{ email }} izin listesinden kaldırıldı",
    added_to_allowlist: "{{ email }} izin listesine eklendi",
    no_content: "İçerik yok",
    unblocked_count_senders: "{{ count }} gönderenin engeli kaldırıldı",
    unblocked_count_senders_one: "{{ count }} gönderenin engeli kaldırıldı",
    removed_count_from_allowlist: "{{ count }} izin listesinden kaldırıldı",
    failed_to_add_label: "Tekrar deneyin.",
    failed_to_remove_label: "Tekrar deneyin.",
    failed_to_move_email:
      "Bu e-posta taşınmadı. Tekrar deneyin. E-posta bulunduğu yerde güvende.",
    failed_to_add_labels: "Tekrar deneyin.",
    failed_to_remove_labels: "Bu etiketler kaldırılmadı. Tekrar deneyin.",
    failed_to_copy_to_clipboard:
      "Panoya hiçbir şey kopyalanmadı. Tekrar deneyin.",
    add_note_placeholder: "Not ekleyin...",
    add_private_note_placeholder: "Özel not ekleyin...",
    search_anything: "Herhangi bir şey arayın...",
    add_recipient: "Alıcı ekle",
    enter_folder_name: "Klasör adını girin",
    search_labels: "Etiketlerde ara",
    enter_label_name: "Etiket adını girin",
    leaving_aster_mail: "Aster Mail'den Ayrılıyorsunuz",
    link_dialog_title: "Bu bağlantı açılsın mı?",
    unsubscribe_dialog_title: "Abonelikten çıkma sayfası açılsın mı?",
    unsubscribe_dialog_body:
      "Bu sayfa gönderene aittir. Sayfayı açtığınızda gönderen adresinizin etkin olduğunu öğrenir ve sayfa sizi abonelikten çıkarmadan önce onay isteyebilir.",
    unsubscribe_dialog_open: "Sayfayı aç",
    link_dialog_body: "Bu bağlantı, Aster Mail dışında bir web sayfası açar.",
    link_dialog_lockdown_title: "Kilitleme modunda bağlantılar açılmaz",
    link_dialog_lockdown_body:
      "Kilitleme modu, sitenin IP adresinizi görmemesi için bağlantıları kapalı tutar. Bunun yerine adresi kopyalayabilirsiniz.",
    link_dialog_mail_title: "E-posta uygulamanız açılsın mı?",
    link_dialog_mail_body:
      "Bu bağlantı, cihazınızın e-posta uygulamasında bu adrese yeni bir ileti oluşturur.",
    link_dialog_blocked_title: "Bu bağlantı açılamıyor",
    link_dialog_blocked_body:
      "Aster Mail bu tür bağlantıları açmaz, çünkü kod çalıştırabilir veya nereye gittiklerini gizleyebilirler.",
    link_dialog_show_full: "Tam adresi göster",
    link_dialog_copy: "Bağlantıyı kopyala",
    link_dialog_warnings_label: "Açmadan önce kontrol edin",
    link_dialog_warning_http:
      "Bu web sayfası güvenli bağlantı kullanmıyor, bu nedenle ağdaki başkaları gönderdiklerinizi görebilir veya değiştirebilir.",
    link_dialog_warning_lookalike:
      "Bu adres {{host}} olarak da görünebilir. Farklı alfabelerden harfleri karıştırdığı için başka bir web sitesine benzeyebilir.",
    link_dialog_warning_mismatch:
      "Bağlantı metni {{shown}} gösteriyor, ancak bağlantı {{site}} adresini açıyor.",
    link_dialog_warning_ip:
      "Bu bağlantı web sitesi adı yerine sayısal bir adres kullanıyor, bu nedenle sayfayı kimin yönettiğini anlamak daha zor.",
    link_dialog_full_address: "Tam adres",
    unlock_aster_mail: "Aster Mail Kilidini Aç",
    aster_mail_locked: "Aster Mail kilitli",
    merge_contacts: "Kişileri birleştir",
    contact_sync: "Kişi senkronizasyonu",
    sync_confirm_title: "Kişileri senkronize et",
    sync_confirm_message:
      "Mobil kişileriniz Aster ile senkronize edilsin mi? Cihazınızdaki yeni kişiler içe aktarılır.",
    sync_button: "Senkronize Et",
    server_url: "Sunucu URL",
    from_label: "Kimden:",
    to_label: "Kime:",
    cc_label: "Bilgi:",
    bcc_label: "Gizli:",
    received_on_label: "Alındığı adres:",
    date_label: "Tarih:",
    subject_label: "Konu:",
    send_at_label: "Gönderim zamanı:",
    received: "Alındı",
    remove_from_contacts: "Kişilerden kaldır",
    messages_from_sender: "Bu gönderenden gelen mesajlar",
    app_lock: "Uygulama kilidi",
    app_locked: "Aster Mail kilitli",
    wrong_pin: "Yanlış PIN",
    app_lock_locked_out: "Çok fazla yanlış deneme",
    app_lock_server_unreachable:
      "Aster Mail şu anda PIN'inizi doğrulayamıyor. Bağlantınızı kontrol edin veya kilidi parolanızla açın.",
    app_lock_unlock_with_password: "Parolayla kilidi aç",
    app_lock_use_pin: "Bunun yerine PIN kullan",
    app_lock_enter_password: "Parolanızı girin",
    app_lock_wrong_password: "Parola yanlış. Tekrar deneyin.",
    app_lock_try_again_later:
      "Çok fazla deneme. Biraz bekleyip tekrar deneyin.",
    app_lock_pin_reset:
      "Bu cihazda uygulama kilidi kapatıldı. Oturum açmanız istenirse parolanızı kullanın, ardından Ayarlar'da yeni bir PIN belirleyin.",
    app_lock_attempts_remaining: "{{count}} deneme hakkı kaldı",
    app_lock_try_again_in: "{{s}}s içinde tekrar deneyin",
    duress_confirm_title: "Emin misiniz?",
    duress_confirm_subtitle: "Yerel verileri sil",
    duress_confirm_desc:
      "Bu işlem bu cihazda saklanan tüm postaları, anahtarları ve oturum verilerini siler ve oturumunuzu kapatır.",
    duress_confirm_detail:
      "Hesabınız ve şifreli verileriniz Aster sunucularında güvende kalır. Dilediğiniz zaman yeniden oturum açabilirsiniz.",
    duress_confirm_proceed: "Yerel verileri sil",
    push_notifications: "Anlık bildirimler",
    enabled: "Etkin",
    haptic_feedback: "Dokunsal geri bildirim",
    offline_queue: "Çevrimdışı kuyruğu",
    pending_actions: "Bekleyen işlemler",
    create_new_label: "Yeni etiket oluştur",
    subtotal: "Ara toplam",
    shipping: "Kargo",
    tax: "Vergi",
    discount: "İndirim",
    copy_source: "Kaynağı kopyala",
    forwarded_message: "Yönlendirilmiş mesaj",
    forwarded_message_header: "---------- Yönlendirilmiş mesaj ---------",
    display_name_example: "Ahmet Yılmaz",
    blocked_content_count: "Engellenen içerik ({{count}})",
    pick_snooze_time: "Erteleme zamanı seçin",
    time_label: "Saat:",
    select_date: "Tarih seçin",
    choose_specific_expiration: "Belirli bir son kullanma tarihi seçin",
    choose_specific_time: "Belirli bir zaman seçin",
    to_me: "bana",
    decrypting: "Şifre çözülüyor...",
    tracking_pixels: "izleme pikselleri",
    fonts: "yazı tipleri",
    stylesheets: "stil sayfaları",
    font: "Yazı tipi",
    stylesheet: "Stil sayfası",
    tracking_pixel: "İzleme pikseli",
    image_blocked: "Görsel engellendi",
    tracking_pixel_blocked: "İzleme pikseli engellendi",
    tracking_pixels_count: "{{count}} izleme pikseli",
    tracking_pixels_count_one: "{{count}} izleme pikseli",
    me: "ben",
    notification_banner_message:
      "Yeni e-postalar için uyarı almak üzere masaüstü bildirimlerini açın",
    notification_banner_allow: "İzin Ver",
    subscriptions: "Abonelikler",
    unsubscribed_count: "Abonelikten çıkılanlar ({{count}})",
    one_click_unsubscribe: "Tek tıkla abonelik iptali destekleniyor",
    no_unsubscribed_senders: "Aboneliksiz gönderen yok",
    total: "Toplam",
    learn_more: "Daha fazla bilgi",
    buy_more_storage: "Daha fazla depolama satın al",
    save_failed:
      "Değişiklikleriniz kaydedilmedi. Bağlantınızı kontrol edip tekrar deneyin. Önceki sürüm hâlâ duruyor.",
    block: "Engelle",
    state_province: "Eyalet / İl",
    message_end_to_end_encrypted: "Bu ileti uçtan uca şifrelidir.",
    files_end_to_end_encrypted: "Bu dosyalar uçtan uca şifrelidir.",
    duplicate_send_blocked:
      "Bu ileti az önce gönderildi. Yeniden göndermeden önce Gönderilenler klasörünü kontrol edin.",
    empty_body_error: "Göndermeden önce bir konu veya mesaj metni ekleyin.",
    subject_too_long:
      "Konunuz 998 karakter sınırının üzerinde. Daha kısa bir konu kullanın.",
    notification_banner_no_thanks: "Hayır, teşekkürler",
    locked_data_banner_message: "Eski şifreli verilerinizin bir kısmı kilitli.",
    locked_data_banner_action: "Verileri kurtar",
    locked_data_banner_dismiss: "Kapat",
    saved_contact_keys_title:
      "Aster Mail kayıtlı kişi anahtarlarınızı açamıyor",
    saved_contact_keys_body:
      "Kişileriniz için kaydedilen anahtarlar hâlâ bu cihazda, ancak bu oturum onları açamıyor. Anahtarlar açılana kadar hiçbir kişi doğrulanmış olarak görünmez ve Aster kişilerine ileti gönderemezsiniz.",
    saved_contact_keys_start_over_note:
      "Baştan başlarsanız kayıtlı anahtarlar bu cihazdan silinir ve kişilerinizi yeniden doğrulamanız gerekir.",
    saved_contact_keys_keep: "Anahtarları sakla",
    saved_contact_keys_start_over: "Baştan başla",
    saved_contact_keys_account: "Bu kayıtlı anahtarlar {{email}} hesabına ait.",
    saved_contact_keys_retry_note:
      "Anahtarları tutarsanız Aster Mail bir sonraki açılışta yeniden dener.",
    saved_contact_keys_not_you_note:
      "Parolanızı sıfırlamadıysanız kayıtlı anahtarları tutun. Bu hesaptan çıkış yaparsanız anahtarlar bu cihazdan silinir.",
    saved_contact_keys_remove_note:
      "Bu anahtarları artık kullanmamak için bu hesabı bu cihazdan kaldırın. Hesabı kaldırmak kayıtlı anahtarlarını siler.",
    external_account_health_banner_reauth:
      "{{email}} eşitlenmeyi durdurdu. Devam etmek için yeniden oturum açın.",
    external_account_health_banner_failing:
      "{{email}} bir günden uzun süredir eşitlenmedi.",
    external_account_health_banner_multiple:
      "Bazı harici hesapların eşitlenmesi durdu.",
    external_account_health_banner_action: "İncele",
    external_account_health_banner_dismiss: "Kapat",
    locked_mail_after_reset:
      "Bu e-posta, parolanızı sıfırlamadan önceki anahtarlarınızla şifrelendi. Okumak için eski verilerinizi eski parolanızla veya eski bir kurtarma koduyla kurtarın.",
    recover_data_title: "Verileri kurtar",
    recover_data_description:
      "Parola değişikliğinden veya sıfırlamadan önceki verilerin kilidini açmak için o sırada kullandığınız parolayı girin.",
    recover_data_button: "Kurtar",
    recover_data_success: "Eski verilerinizin kilidi açıldı.",
    recover_data_no_match:
      "Bu parola hiçbir verinin kilidini açmadı. Başka bir eski parola deneyin.",
    recover_data_current_password:
      "Bu, mevcut parolanız. Son parola değişikliğinizden önce kullandığınız bir parolayı girin.",
    recover_data_unrecoverable_note:
      "Kurtarma yalnızca parola değişikliği veya sıfırlamasıyla kilitlenen veriler için çalışır. Parolanızı hiç değiştirmediyseniz veya sıfırlamadıysanız kilitli öğeler kurtarılamaz ve gönderenden bunları yeniden göndermesini isteyebilirsiniz.",
    recover_data_code_description:
      "Parola sıfırlamadan önceki postaların kilidini açmak için sıfırlamadan önce kaydettiğiniz kurtarma kodlarından birini girin.",
    recover_data_code_no_match:
      "Bu kod hiçbir verinin kilidini açmadı. Sıfırlamadan önce kaydettiğiniz bir kod girin.",
    recover_data_partial:
      "Önceki postalarınızın bir kısmının kilidi açıldı. Kalanının kilidini açmak için önceki parolanızı girin.",
    recover_data_password_partial:
      "Eski verilerinizin bir kısmının kilidi açıldı. Kalanının kilidini açmak için önceki başka bir parolayı, bir kurtarma kodunu veya bir anahtar dosyasını deneyin.",
    recover_data_rate_limited:
      "Çok fazla deneme yapıldı. 30 dakika bekleyip tekrar deneyin.",
    recover_data_failed:
      "Bazı verilerin kilidi açılamadı. Bağlantınızı kontrol edip tekrar deneyin.",
    recover_data_key_file_label: "Anahtar dosyası",
    recover_data_key_file_description:
      "Aster'dan dışa aktardığınız özel anahtarla eski e-postaların kilidini açmak için .asc dosyasını seçin. PGP ile şifrelenmiş e-postaların da kilidini açmak için anahtarı dışa aktardığınızda hesabınızın şifresini girin.",
    recover_data_choose_file: "Dosya seç",
    recover_data_key_file_password: "Dışa aktarma şifresi (isteğe bağlı)",
    recover_data_key_file_invalid:
      "Bu dosya dışa aktarılmış bir özel anahtar değil. Aster'dan indirdiğiniz .asc dosyasını seçin.",
    recover_data_key_file_wrong_password:
      "Bu şifre anahtar dosyasının kilidini açmıyor. Anahtarı dışa aktardığınızda hesabınızın şifresini girin.",
    recover_data_key_file_already: "Bu anahtar hesabınızda zaten var.",
    recover_data_key_file_success: "Anahtar dosyanız içe aktarıldı.",
    recover_data_key_file_success_locked:
      "Anahtar dosyanız içe aktarıldı. PGP ile şifrelenmiş e-postaların da kilidini açmak için anahtarı dışa aktardığınızdaki hesap şifresiyle yeniden içe aktarın.",
    payment_past_due_message:
      "Son ödemeniz alınamadı. Planınızı sürdürmek için ödeme yönteminizi güncelleyin.",
    payment_past_due_message_days:
      "Son ödemeniz alınamadı. Planınızı sürdürmek için {{days}} gün içinde ödeme yönteminizi güncelleyin.",
    payment_past_due_action: "Ödemeyi güncelle",
    pay_now: "Şimdi öde",
    payment_past_due_pay_message:
      "Son ödemeniz gerçekleşmedi. {{plan}} planınızı korumak için şimdi ödeyin.",
    payment_past_due_pay_message_days:
      "Son ödemeniz gerçekleşmedi. {{plan}} planınızı korumak için {{days}} gün içinde ödeyin.",
    ghost_label: "Hayalet",
    ghost_mode_tooltip: "Ghost Modu ile gönderildi. Gerçek adresiniz gizlendi.",
    bounced_label: "Geri Döndü",
    failed_label: "Başarısız",
    scheduled_label: "Zamanlanmış",
    error_label: "Hata",
    message_source: "Mesaj kaynağı",
    message_not_found: "Mesaj bulunamadı",
    reply_label: "Yanıtla",
    forward_label: "İlet",
    carbon_copy: "Karbon kopya",
    blind_carbon_copy: "Gizli karbon kopya",
    terms_of_service: "Hizmet Şartları",
    privacy_policy: "Gizlilik Politikası",
    invite_encrypted_email:
      "Arkadaşlarınızı şifreli e-postayı denemeye davet edin",
    password_set: "Parola ayarlandı",
    sending_as: "Gönderen",
    auto_expire_after: "Otomatik sona erme süresi",
    n_days: "{{count}} gün",
    change_password_label: "Parolayı değiştir",
    set_password_label: "Parola belirle",
    require_password_expiry:
      "Süresi dolduktan sonra bu e-postayı görüntülemek için parola gerektir.",
    enter_password_optional: "Parola girin (isteğe bağlı)",
    developer_label: "Geliştirici",
    developer_mode_enabled: "Geliştirici modu etkinleştirildi",
    developer_mode_disabled: "Geliştirici modu devre dışı bırakıldı",
    taps_to_developer_mode: "Geliştirici moduna {{count}} dokunuş",
    service_workers_unregistered: "Service worker kayıtları kaldırıldı",
    disable_developer_mode: "Geliştirici modunu devre dışı bırak",
    storage_keys: "Depolama anahtarları",
    no_contacts_found_device: "Cihazda kişi bulunamadı",
    no_new_contacts_imported: "Yeni kişi içe aktarılmadı",
    sender_blocked: "Gönderen engellendi",
    snooze_label: "Ertele",
    linkedin: "LinkedIn",
    twitter_x: "Twitter / X",
    github: "GitHub",
    social_links: "Sosyal bağlantılar",
    attachments_label: "Ekler",
    custom_fields_label: "Özel alanlar",
    contact_1: "Kişi 1",
    contact_2: "Kişi 2",
    phone_colon: "Telefon:",
    address_colon: "Adres:",
    icon_label: "Simge",
    color_label: "Renk",
    icon_optional: "Simge (isteğe bağlı)",
    label_preview: "Etiket önizleme",
    verify_setup: "Kurulumu doğrula",
    share_aster_mail_label: "Aster Mail'i Paylaş",
    more_actions: "Daha fazla işlem",
    compose_email_label: "E-posta yaz",
    open_menu_label: "Menüyü aç",
    edit_contact: "Kişiyi düzenle",
    new_contact: "Yeni kişi",
    contact_needs_identity: "Ad, e-posta veya telefon numarası ekleyin",
    empty: "Boş",
    disabled: "Devre dışı",
    ghost_mode_title: "Hayalet Mod",
    ghost_mode_description:
      "Tek kullanımlık bir takma adresten yanıtlayın. Gerçek adresiniz gizli kalır.",
    edit_folder: "Klasörü düzenle",
    edit_label: "Etiketi düzenle",
    communication_history: "İletişim geçmişi",
    no_email_history: "Bu kişiyle henüz e-posta geçmişi yok",
    load_more: "Daha fazla yükle",
    selected_count: "{{ count }} seçildi",
    call: "Ara",
    email_section: "E-posta",
    phone_section: "Telefon",
    work_section: "İş",
    birthday_section: "Doğum günü",
    address_section: "Adres",
    social_section: "Sosyal",
    notes_section: "Notlar",
    name_section: "Ad",
    delete_confirm_phrase: "hesabımı sil",
    legal_agree_prefix: "Hesap oluşturarak şunları kabul etmiş olursunuz:",
    and_word: "ve",
    external_link_warning:
      "Aster'den ayrılıp dış bir siteye geçmek üzeresiniz. Bu bağlantıyı yalnızca hedefe güveniyorsanız açın.",
    dont_show_warning_again: "Bu uyarıyı bir daha gösterme",
    unknown_label: "Bilinmiyor",
    n_hours: "{{ count }} saat",
    one_day: "1 gün",
    vault_locked: "Kasa kilitli",
    unlock_vault_to_view: "Kişileri görüntülemek için kasanızı açın",
    delete_contact_confirm:
      "Bu kişi kalıcı olarak silinsin mi? Bu işlem geri alınamaz.",
    delete_contacts_confirm:
      "Bu kişi kalıcı olarak silinsin mi? Bu işlem geri alınamaz.",
    this_contact: "bu kişi",
    all_done: "Tamamlandı",
    continue_label: "Devam et",
    send_invite_via_email: "E-posta ile davet gönder",
    copy_invite_link: "Davet bağlantısını kopyala",
    share_on_social: "Sosyal ağda paylaş",
    check_out_aster_mail:
      "E-postanızı yönetmenin daha iyi bir yolu olan Aster Mail'e göz atın.",
    n_lines: "{{ count }} satır",
    n_lines_one: "{{ count }} satır",
    hide_details: "Ayrıntıları gizle",
    show_details: "Ayrıntıları göster",
    not_phishing: "Kimlik avı değil",
    auth_fail_banner_title: "Gönderen doğrulanamadı.",
    auth_fail_banner_body:
      "Aster bu e-postanın gösterilen adresten geldiğini doğrulayamadı ve e-posta sahte olabilir. Bağlantıları veya ekleri açmadan önce göndereni başka bir kanaldan doğrulayın. Hesabınız etkilenmedi.",
    shipment_update: "Kargo güncellemesi",
    track_package: "Kargoyu takip et",
    tracking_number: "Takip numarası",
    estimated_delivery: "Tahmini teslimat",
    view_blocked_content_details: "Engellenen içerik ayrıntılarını görüntüle",
    n_images: "{{ count }} görsel",
    n_items: "{{ count }} öğe",
    n_items_one: "{{ count }} öğe",
    ctrl_click_to_open: "Açmak için Ctrl+Tıkla",
    user_id_label: "Kullanıcı kimliği",
    platform_label: "Platform",
    viewport_label: "Görünüm alanı",
    screen_label: "Ekran",
    user_agent_label: "Kullanıcı aracısı",
    cc_bcc_label: "Bilgi/Gizli",
    secured_by_aster_mail: "Güvence altında:",
    press_shortcut_to_send: "Göndermek için ⌘+Enter'a basın",
    session_expired_sign_in: "Bu oturum sona erdi. Güvenliğiniz için lütfen tekrar giriş yapın.",
    signed_out_inactivity:
      "Hesabınızı korumak için bir süre işlem yapılmadığından oturumunuz kapatıldı. Devam etmek için tekrar giriş yapın.",
    emails_snoozed: "E-postalar ertelendi",
    emails_will_reappear: "{{count}} e-posta {{time}} yeniden görünecek",
    snoozing_emails: "E-postalar erteleniyor...",
    no_senders_with_multiple_emails: "Birden fazla e-postası olan gönderen yok",
    count_emails: "{{count}} e-posta",
    snooze_until: "Şu zamana kadar ertele",
    select_destination_folder: "Hedef klasörü seçin",
    no_folders_available: "Kullanılabilir klasör yok",
    submitting: "Gönderiliyor...",
    suspended_alert: "Bu hesap, {terms} ihlal edecek şekilde kullanıldı.",
    suspended_alert_terms: "Aster Hizmet Şartları'nı",
    suspended_since_with_deletion:
      "Bu hesap {date} tarihinden itibaren kullanılamıyor. {deletion_date} tarihinden itibaren silinmek üzere değerlendirilebilir.",
    suspended_since: "Bu hesap {date} tarihinden itibaren kullanılamıyor.",
    suspended_reason_bulk_email:
      "Bu hesap istenmeyen toplu e-postalar gönderdi.",
    suspended_reason_impersonation:
      "Bu hesap, bir kişinin veya işletmenin kimliğine bürünmek ya da başkalarını aldatmak için kullanıldı.",
    suspended_reason_too_many_accounts:
      "Bu hesap, bir kişinin sahip olabileceği hesap sayısını aşıyor.",
    suspended_title: "Bu hesap askıya alındı",
    suspended_appeal_hint:
      "Bunun bir hata olduğunu düşünüyorsanız itiraz gönderebilirsiniz. Aster her itirazı inceler ve e-postayla yanıt verir.",
    suspended_download_hint:
      "Verilerinizin bir kopyasını yine de indirebilirsiniz. Postanızın şifresi yalnızca bu cihazda çözülür, bu nedenle dışa aktarılan dosyayı başka kimse okuyamaz.",
    suspended_download: "Verilerinizi indirin",
    suspended_start_appeal: "İtiraz başlat",
    suspended_limited_access:
      "Bu hesap askıya alınmışken itiraz başlatabilir, verilerinizi indirebilir veya oturumu kapatabilirsiniz.",
    settings_disabled_suspended:
      "Hesabınız askıdayken ayarlar kapalıdır. İtiraz etmek veya daha fazla ayrıntı almak için hello@aster.me ile iletişime geçin.",
    new_email_body: "Yeni bir e-postanız var",
    new_emails_body_one: "{{count}} yeni e-postanız var",
    new_emails_body: "{{count}} yeni e-postanız var",
    new_emails_body_other: "{{count}} yeni e-postanız var",
    create_ghost_alias: "Ghost takma adı oluştur",
    hide_real_address_expiry: "Gerçek adresinizi gizleyin ({{days}}g geçerli)",
    sender_group_primary: "Birincil",
    sender_group_aliases: "Takma adlar",
    sender_group_custom_domains: "Özel etki alanları",
    sender_group_external: "Harici hesaplar",
    sender_group_ghost: "Hayalet",
    sender_search_or_type: "Arayın veya yeni bir adres yazın",
    sender_group_new_address: "Yeni adres",
    sender_invalid_typed_address: "{{domain}} üzerinde geçerli bir adres girin",
    sender_type_alias: "Takma ad",
    sender_type_domain: "Etki alanı",
    sender_type_external: "Harici",
    sender_type_ghost: "Hayalet",
    recovery_email_label: "Kurtarma e-postası",
    check_spam_folder_note:
      "E-posta gelmedi mi? Önemsiz klasörünüze bakın. Bağlantı 24 saat sonra geçersiz olur.",
    job_title_at_company: "{{ company }} şirketinde {{ job_title }}",
    export_all_contacts: "Tüm kişileri dışa aktar",
    export_filtered_count: "Filtrelenenleri dışa aktar ({{ count }})",
    no_contacts_yet: "Henüz kişi yok",
    add_contacts_quick_email_hint:
      "Sık yazıştığınız kişilere e-posta göndermek için kişi ekleyin",
    no_contacts_match: "“{{ query }}” ile eşleşen kişi yok",
    contact_count_one: "{{count}} kişi",
    contact_count_other: "{{count}} kişi",
    n_of_n_contacts: "{{ total }} içinden {{ filtered }}",
    contact_groups: "Gruplar",
    new_group: "Yeni grup",
    create_contact_group: "Grup oluştur",
    rename_contact_group: "Grubu yeniden adlandır",
    delete_contact_group: "Grubu sil",
    contact_group_name: "Grup adı",
    enter_contact_group_name: "Bir grup adı girin",
    manage_contact_groups: "Grupları yönet",
    no_contact_groups_yet: "Henüz grup yok",
    contact_group_name_too_long:
      "Grup adları en fazla {{ max }} karakter olabilir.",
    contact_group_already_exists: "Bu ada sahip bir grup zaten var.",
    contact_group_limit_reached: "En fazla {{ max }} grup oluşturabilirsiniz.",
    failed_to_fetch_contact_groups: "Gruplar yüklenmedi. Yeniden deneyin.",
    failed_to_save_contact_group: "Grup kaydedilmedi. Yeniden deneyin.",
    failed_to_create_contact_group: "Grup oluşturulmadı. Yeniden deneyin.",
    failed_to_update_contact_groups: "Grup üyeliği güncellenmedi.",
    contacts_added_to_group: "{{count}} kişi gruba eklendi",
    contacts_added_to_group_one: "{{count}} kişi gruba eklendi",
    contacts_added_to_group_other: "{{count}} kişi gruba eklendi",
    contacts_removed_from_group: "{{count}} kişi gruptan çıkarıldı",
    contacts_removed_from_group_one: "{{count}} kişi gruptan çıkarıldı",
    contacts_removed_from_group_other: "{{count}} kişi gruptan çıkarıldı",
    send_email: "E-posta gönder",
    folder_preview: "Klasör önizlemesi",
    rename_label: "Etiketi yeniden adlandır",
    rename_label_description: "Bu etiket için yeni bir ad girin",
    change_label_color: "Etiket rengini değiştir",
    change_label_icon: "Etiket simgesini değiştir",
    select_an_icon: "Bir simge seçin",
    delete_label: "Etiketi sil",
    label_permanently_deleted_warning:
      "Bu işlem etiketi, onu taşıyan her e-postadan kaldırır ve geri alınamaz. E-postaların kendileri hesabınızda kalır.",
    confirm_delete_label: "Şu etiketi silmek istediğinizden emin misiniz",
    add_another_email_count: "Başka bir e-posta ekle ({{current}}/{{max}})",
    n_messages_count: "{{count}} mesaj",
    n_messages_count_one: "{{count}} mesaj",
    n_messages_count_other: "{{count}} mesaj",
    unable_to_decrypt: "Bu mesaj açılamadı",
    decrypt_session_expired_message:
      "Bu mesaj bu cihazda açılamadı. Bu durum çoğunlukla oturumunuz sona erdiğinde yaşanır. Mesajınız ve sunucudaki anahtarlarınız değişmedi.",
    decrypt_try_sign_out:
      "Anahtarlarınızı yeniden yüklemek için oturumu kapatıp yeniden oturum açın. Mesaj hâlâ açılmazsa hello@aster.me ile iletişime geçin.",
    files_protected_in_transit:
      "Bu dosyalar aktarım sırasında korunmuş ve şifrelenmiştir.",
    file_unverified_desc:
      "Aster, bu dosyanın içe aktarıldıktan sonra değişmediğini doğrulayamıyor.",
    files_outside_encrypted_label: "Şifreli mesajın dışında",
    files_outside_encrypted:
      "Bu dosyalar şifreli mesajın parçası değil. Yalnızca gönderene güveniyorsanız açın.",
    allow_sender: "İzin listesine ekle",
    remove_from_allowlist_action: "İzin listesinden kaldır",
    failed_to_allow_sender:
      "Bu gönderen izin verilenler listenize eklenmedi. Tekrar deneyin.",
    press_enter: "Enter",
    press_enter_to_view_all: "Tüm sonuçları görmek için Enter tuşuna basın",
    stop: "Durdur",
    more_aliases: "{{count}} daha fazla takma ad",
    profile: "Profil",
    sending_in_seconds: "{{seconds}} saniye içinde gönderiliyor...",
    sending_in_one_second: "1 saniye içinde gönderiliyor...",
    message_will_be_sent_shortly: "Mesajınız kısa süre içinde gönderilecek",
    remove_recovery_email: "Kurtarma e-postasını kaldır",
    step_up_description:
      "Güvenliğiniz için devam etmek üzere şifrenizi onaylayın.",
    step_up_error: "Parola veya doğrulama kodu yanlış. Tekrar deneyin.",
    step_up_key_needs_browser:
      "Masaüstü uygulaması güvenlik anahtarlarını veya geçiş anahtarlarını kullanamaz. Bu değişikliği yapmak için Aster'ı tarayıcınızda açın.",
    step_up_security_key_hint:
      "Şifrenizi girdikten sonra güvenlik anahtarınızla doğrulama yapmanız istenecek.",
    security_key_add_step_up_hint:
      "Şifrenizi girdikten sonra hesabınızda zaten kayıtlı olan bir güvenlik anahtarıyla doğrulama yapın. Yeni anahtarı bir sonraki adımda eklersiniz.",
    security_key_add_ready:
      "Eklemek istediğiniz güvenlik anahtarını bağlayın, ardından Devam et seçeneğini belirleyin.",
    security_key_confirmation_expired:
      "Onayınızın süresi doldu. Devam etmek için şifrenizi yeniden onaylayın.",
    security_key_error_canceled:
      "Güvenlik anahtarı isteği iptal edildi. Hazır olduğunuzda yeniden deneyin.",
    security_key_error_timed_out:
      "Güvenlik anahtarı isteği zaman aşımına uğradı. Yeniden deneyin ve tarayıcınız istediğinde anahtarınıza dokunun.",
    security_key_error_already_registered:
      "Bu güvenlik anahtarı hesabınızda zaten kayıtlı. Başka bir anahtar kullanın.",
    security_key_error_not_supported:
      "Güvenlik anahtarları bu tarayıcıda veya bu sayfada kullanılamıyor. Başka bir tarayıcı deneyin.",
    security_key_error_needs_pin:
      "Bu güvenlik anahtarı isteği tamamlayamıyor. Anahtarın PIN'i yoksa bir PIN ayarlayın ve yeniden deneyin.",
    security_key_error_not_recognized:
      "Aster, hesabınızda zaten kayıtlı olan bir güvenlik anahtarını doğrulayamadı. Yeni anahtarı değil, daha önce eklediğiniz bir anahtarı bağlayın ve yeniden deneyin.",
    security_key_error_failed:
      "Güvenlik anahtarıyla ilgili bir sorun oluştu. Yeniden deneyin.",
    recovery_email_removed: "Kurtarma e-postası kaldırıldı",
    recovery_email_hidden: "Bu hesapta kayıtlı",
    recovery_email_delivery_description:
      "Parola sıfırlama ve hesap iletilerini bu adrese almak için Aster Mail'in sunucuda bu adresin okunabilir bir kopyasını tutması gerekir.",
    recovery_email_delivery_allow: "Kurtarma postasına izin ver",
    recovery_email_delivery_allowed: "Bu adres için kurtarma postası açık.",
    recovery_email_delivery_failed:
      "Kurtarma postası açılamadı. Yeniden deneyin.",
    failed_save_profile_color: "Renk seçiminiz kaydedilmedi. Tekrar deneyin.",
    image_load_failed: "Bu görsel yüklenmedi. Sayfayı yenilemeyi deneyin.",
    image_processing_failed:
      "Bu görsel hazırlanamadı. Farklı bir dosya deneyin.",
    alias_avatar_updated: "Takma ad avatarı güncellendi",
    alias_avatar_removed: "Takma ad avatarı kaldırıldı",
    failed_update_alias_avatar:
      "Takma ad avatarınız güncellenmedi. Tekrar deneyin.",
    alias_display_name_updated: "Görünen ad güncellendi",
    failed_update_alias_display_name:
      "Görünen adınız güncellenmedi. Tekrar deneyin.",
    display_name_too_long:
      "Bu görünen ad uzunluk sınırını aşıyor. Daha kısa bir ad kullanın.",
    add_display_name_placeholder: "Görünen ad ekle",
    edit_display_name: "Görünen adı düzenle",
    alias_note_updated: "Not güncellendi",
    alias_websites_updated: "Web siteleri güncellendi",
    failed_update_alias_websites: "Web siteleri kaydedilemedi. Tekrar deneyin.",
    alias_website_invalid:
      "Bu geçerli bir web adresine benzemiyor. example.com gibi bir şey deneyin.",
    alias_websites_limit_reached:
      "Takma ad başına en fazla 10 web sitesi kaydedebilirsiniz.",
    add_alias_website: "Web sitesi ekle",
    add_alias_website_placeholder: "Kaydolduğunuz bir web sitesi ekleyin",
    alias_add_details: "Ayrıntı ekle",
    alias_websites_count: "{{count}} web sitesi",
    remove_alias_website: "Web sitesini kaldır",
    failed_update_alias_note: "Tekrar deneyin.",
    alias_note_too_long:
      "Bu not uzunluk sınırını aşıyor. Daha kısa bir not kullanın.",
    add_alias_note_placeholder: "Not ekle",
    edit_alias_note: "Notu düzenle",
    change_alias_avatar: "Profil resmini değiştir",
    remove_alias_avatar: "Profil resmini kaldır",
    alias_avatars_locked:
      "Özel avatarlar ücretli planlarda kullanılabilir. Etkinleştirmek için planınızı yükseltin.",
    not_now: "Şimdi değil",
    scanning_mailbox: "Posta kutusu taranıyor...",
    marking_as_read_count:
      "{{total}} e-postadan {{completed}} tanesi okundu olarak işaretleniyor...",
    trash_empty_failed:
      "Çöp kutusu boşaltılamadı. Birazdan tekrar deneyin. Hiçbir şey kaldırılmadı.",
    conversations_starred_bulk: "{{count}} konuşma yıldızlandı",
    conversations_unstarred_bulk: "{{count}} konuşmanın yıldızı kaldırıldı",
    conversations_moved_to_inbox_bulk:
      "{{count}} konuşma gelen kutusuna taşındı",
    conversations_marked_as_not_spam_bulk:
      "{{count}} konuşma spam değil olarak işaretlendi",
    bulk_action_partially_applied:
      "{{total}} konuşmadan {{count}} tanesi güncellendi. Kalanlar değiştirilmedi.",
    bulk_action_truncated:
      "Bu işlem ilk {{count}} iletiyi kapsadı. Kalanlar için işlemi yeniden çalıştırın.",
    bulk_action_continues_in_background:
      "Kalan iletiler arka planda güncellenmeye devam ediyor.",
    select_none: "Hiçbiri",
    select_read: "Okunmuş",
    select_unread: "Okunmamış",
    select_starred: "Yıldızlı",
    select_unstarred: "Yıldızsız",
    select_label: "Seç",
    simple_toolbar: "Basit",
    advanced_toolbar: "Gelişmiş",
    switch_to_simple: "Basit görünüme geç",
    switch_to_advanced: "Gelişmiş görünüme geç",
    star_selected: "Yıldızla",
    all_short: "Tümü",
    search_failed_try_again: "Arama tamamlanamadı. Birazdan tekrar deneyin.",
    search_load_failed_try_again:
      "Arama için e-postalarınız yüklenemedi. Tekrar deneyin. Postanız güvende.",
    failed_to_set_folder_password:
      "Klasör parolası kaydedilmedi. Tekrar deneyin. Klasörün içeriği değişmedi.",
    failed_to_change_folder_password:
      "Klasör parolası değişmedi. Tekrar deneyin. Eski parola hâlâ geçerli.",
    failed_to_remove_folder_password:
      "Klasör parolası kaldırılamadı. Tekrar deneyin. Klasör kilitli kalıyor.",
    wkd_encrypted_description:
      "Alıcının yayımladığı genel anahtarla şifrelendi.",
    sender_verified: "Gönderen doğrulandı",
    sender_verified_desc:
      "Bu mesajdaki imza, gönderenin yayımladığı anahtarla eşleşiyor.",
    sender_invalid: "Gönderen imzası eşleşmedi",
    sender_invalid_desc:
      "Bu mesaj imzalı, ancak imza gönderenin yayımladığı kimlikle eşleşmiyor. Mesaj değiştirilmiş veya başkası tarafından gönderilmiş olabilir. Önemli bir konuda işlem yapmadan önce başka bir kanaldan doğrulayın.",
    sender_invalid_short: "İmza eşleşmiyor",
    sender_no_keys: "Bu gönderenin kimliği denetlenemedi",
    sender_no_keys_desc:
      "Bu gönderenin kimliği bulunamadı, bu nedenle Aster mesajın gerçekten ondan geldiğini doğrulayamıyor. İçindeki hassas bilgilere dikkatli yaklaşın.",
    sender_unsigned: "Gönderen bu e-postayı imzalamadı",
    sender_unsigned_desc:
      "Bu mesaj imzalı değil, bu nedenle Aster mesajın bu göndericiden geldiğini doğrulayamıyor. İçindeki hassas bilgilere dikkatli yaklaşın.",
    sender_signed: "İmzalı",
    sender_signed_desc:
      "Bu mesaj, göndericinin yayımlanmış anahtarıyla imzalanmış. Aster imzanın konuyu, gönderen adını, alıcıları veya tarihi kapsadığını doğrulayamıyor.",
    action_undone: "İşlem geri alındı",
    device_revoked:
      "Bu cihaz hesabınızdan kaldırıldı ve oturumunuz kapatıldı. Bu işlem size ait değilse, astermail.org/security adresinden hemen şifrenizi değiştirin.",
    pending_deletion_title: "Hesap silinmek üzere zamanlandı",
    pending_deletion_days:
      "Hesabınız {{days}} gün içinde silinecek. Hesabınızı korumak ve postanıza erişimi geri kazanmak için silme işlemini iptal edin.",
    pending_deletion_body:
      "Hesabınız silinmek üzere zamanlandı. Hesabınızı korumak ve postanıza yeniden erişmek için silme işlemini iptal edin.",
    pending_deletion_sign_out: "Oturumu kapat",
    pending_deletion_error: "Hesabınız geri yüklenemedi. Tekrar deneyin.",
    pending_deletion_keep: "Hesabımı koru",
    pending_deletion_cancelling: "İptal ediliyor...",
    family_2fa_title: "İki faktörlü kimlik doğrulama gerekli",
    family_2fa_body:
      "Aile planınız iki faktörlü kimlik doğrulama gerektiriyor. Bu hesabı kullanmaya devam etmek için açın.",
    family_2fa_action: "İki faktörlü kimlik doğrulamayı aç",
    family_2fa_sign_out: "Çıkış yap",
    pin_preferred_sender: "Tercih edilen gönderen olarak sabitle",
    unpin_preferred_sender: "Tercih edilen göndereni kaldır",
    n_more_recipients: "+{{count}} daha fazla",
    file_exceeds_max_size:
      '"{{name}}" {{size}} tek dosya sınırını aşıyor. Daha küçük bir dosya kullanın veya bunun yerine bir bağlantı paylaşın.',
    file_exceeds_max_size_upgradable:
      '"{{name}}" planınızdaki {{size}} tek dosya sınırını aşıyor. Yükseltme bu sınırı {{max_size}} değerine çıkarır.',
    adding_file_would_exceed_limit:
      '"{{name}}" eklemek eklerinizi {{size}} sınırının üzerine çıkaracak. Önce bir dosyayı kaldırın veya ayrı bir e-postayla gönderin.',
    file_already_attached: '"{{name}}" bu e-postaya zaten eklendi.',
    metadata_not_removed:
      "{{names}} dosyasındaki gizli meta veriler kaldırılamadı. Dosya değiştirilmeden eklendi.",
    failed_to_read_named_file:
      '"{{name}}" okunamadı. Farklı bir dosya deneyin.',
    unknown_error: "Bir sorun oluştu. Tekrar deneyin.",
    unsaved_changes_title: "Değişiklikler atılsın mı?",
    unsaved_changes_body:
      "Girdiğiniz bilgiler kaydedilmedi. Bu formu şimdi kapatırsanız bu bilgileri kaybedersiniz.",
    unknown_sender: "Bilinmeyen",
    unknown_merchant: "Bilinmeyen satıcı",
    uncategorized: "Kategorisiz",
    draft_category: "Taslak",
    scheduled_category: "Zamanlanmış",
    account_suspended: "Hesabınız askıya alındı.",
    account_limit_reached:
      "Bu ağ için hesap sınırına ulaştınız. Bu bir hata gibi görünüyorsa hello@aster.me ile iletişime geçin.",
    health_check_failed: "Tanılama tamamlanmadı. Tekrar deneyin.",
    print_from: "Kimden:",
    print_to: "Kime:",
    print_cc: "Bilgi:",
    print_bcc: "Gizli:",
    print_date: "Tarih:",
    print_no_subject: "(Konu yok)",
    print_email_title: "E-posta",
    save_recovery_codes_title: "Aster Mail kurtarma kodları",
    save_recovery_codes_dialog: "Kurtarma kodlarını kaydet",
    recovery_pdf_title: "Aster kurtarma kodları",
    recovery_pdf_keep_safe: "BU BELGEYİ GÜVENLİ VE SAKLI TUTUN",
    recovery_pdf_account: "Hesap:",
    recovery_pdf_generated: "Oluşturulma tarihi:",
    recovery_pdf_important_warning: "Önemli",
    recovery_pdf_code_used_once:
      "Her kod yalnızca bir kez kullanılabilir.",
    recovery_pdf_store_secure:
      "Bu belgeyi güvenli bir yerde saklayın (kasa, banka kasası)",
    recovery_pdf_no_digital:
      "Dijital ortamda SAKLAMAYIN veya kimseyle paylaşmayın",
    recovery_pdf_unrecoverable:
      "Bu kodlar olmadan, şifrenizi unuttuğunuzda kimse hesabınıza erişmenize yardımcı olamaz ve şifrelenmiş postalarınız kalıcı olarak kaybolur.",
    recovery_pdf_your_codes: "Kurtarma kodlarınız",
    recovery_pdf_used: "Kullanılmış",
    recovery_pdf_footer: "Aster Mail - Uçtan uca şifreli e-posta",
    recovery_text_title: "Aster KURTARMA KODLARI",
    recovery_text_keep_safe: "BU DOSYAYI GÜVENLİ VE SAKLI TUTUN",
    recovery_text_store_secure: "Bu dosyayı güvenli bir yerde saklayın",
    recovery_text_no_share: "Kimseyle paylaşmayın",
    recovery_text_unrecoverable:
      "Bu kodlar olmadan, şifrenizi unuttuğunuzda kimse hesabınıza erişmenize yardımcı olamaz.",
    recovery_text_your_codes: "KURTARMA KODLARINIZ:",
    recovery_text_mark_used: "Kodları kullanıldı olarak işaretleyin:",
    recovery_text_code_used_on:
      "Kod {{ number }} kullanım tarihi: ____________",
    custom_fields: "Özel alanlar",
    click_to_add_value: "Değer eklemek için tıklayın...",
    no_custom_fields_yet: "Henüz özel alan tanımlanmadı",
    and_n_more: "Ve {{count}} daha fazla...",
    import_one_contact: "1 kişiyi içe aktar",
    import_n_contacts: "{{count}} kişiyi içe aktar",
    one_email: "1 e-posta",
    use_biometry_to_unlock: "Kilidi açmak için {{name}} kullanın",
    unlock_with_biometry: "{{name}} ile kilidi aç",
    images_count: "{{count}} görsel",
    blocked_items_count: "{{count}} öğe",
    n_more: "+{{count}} daha",
    x_of_y: "{{ current }} / {{ total }}",
    back_to_inbox: "Gelen Kutusuna Dön",
    to_recipient: "kime",
    on_separator: "tarihinde",
    time_days_short: "g",
    time_hours_short: "s",
    time_minutes_short: "d",
    time_seconds_short: "sn",
    folder_fallback: "klasör",
    label_fallback: "etiket",
    permission_denied:
      "Bunu yapma izniniz yok. Bu bir hata gibi görünüyorsa yöneticinizle iletişime geçin.",
    n_contacts_imported: "{{ count }} kişi içe aktarıldı",
    n_contacts_imported_one: "{{ count }} kişi içe aktarıldı",
    yourname_placeholder: "adınız",
    contacts_deleted: "{{ count }} kişi silindi",
    contacts_starred: "{{ count }} kişi yıldızlandı",
    contacts_unstarred: "{{ count }} kişinin yıldızı kaldırıldı",
    auth_fail_tooltip_intro:
      "Bu mesaj şu gönderici kontrollerinde başarısız oldu:",
    auth_fail_tooltip_spf:
      "Bunu gönderen sunucu, Kimden satırındaki alan adı için onaylı bir gönderici değil.",
    auth_fail_tooltip_dkim:
      "Gönderenin imzası eksik veya eşleşmiyor, bu nedenle Aster mesajın iletim sırasında değiştirilmediğini doğrulayamıyor.",
    auth_fail_tooltip_dmarc:
      "Bu alan adının kendi politikası, bu tür mesajların reddedilmesini söylüyor.",
    label_system_inbox: "Gelen Kutusu",
    label_system_sent: "Gönderilenler",
    label_system_drafts: "Taslaklar",
    label_system_trash: "Çöp Kutusu",
    label_system_spam: "Önemsiz",
    label_system_archive: "Arşiv",
    onboarding_checklist_title: "Başlayın",
    onboarding_checklist_install_app: "Uygulamayı yükleyin",
    onboarding_checklist_import_mail: "Eski postanızı içe aktarın",
    onboarding_checklist_recovery_method: "Kurtarma yöntemi ekleyin",
    onboarding_checklist_domain_heading: "Özel alan adı kullanın",
    onboarding_checklist_domain_badge: "İsteğe bağlı",
    onboarding_checklist_domain_get: "Özel alan adı alın",
    onboarding_checklist_domain_existing: "Sahip olduğunuz alan adını kullanın",
    onboarding_checklist_hide_forever: "Eğitim listesini kalıcı olarak gizle",
    onboarding_checklist_shortcuts: "Klavye kısayolları",
    onboarding_checklist_open: "Eğitim listesini göster",
    onboarding_checklist_close: "Eğitim listesini kapat",
    onboarding_checklist_task_done: "Tamamlandı",
    onboarding_checklist_first_email: "İlk e-postanızı gönderin",
    recovery_reminder_title: "Hesabınıza geri dönmenin bir yolunu ekleyin",
    recovery_reminder_body:
      "Aster postanızı parolanızla şifreler, bu yüzden kimse onu sizin için sıfırlayamaz. Erişiminizi korumak için bir kurtarma e-postası ekleyin.",
    recovery_reminder_action: "Kurtarma e-postası ekle",
    recovery_reminder_later: "Daha sonra",
    recovery_reminder_dont_show_again: "Bir daha gösterme",
    recovery_email_reminder: "Kurtarma e-postası hatırlatıcısı",
    recovery_email_reminder_description:
      "Bir kurtarma e-postası ekleyene kadar cihazlarınızda bir hatırlatıcı gösterir.",
    two_factor_prompt_banner:
      "Hesabınızı iki faktörlü kimlik doğrulamayla koruyun.",
    two_factor_prompt_action: "Aç",
    two_factor_prompt_later: "Şimdi değil",
    recovery_codes_reminder_title: "Kurtarma kodlarınızı kaydedin",
    recovery_codes_reminder_body:
      "Aster postanızı parolanızla şifreler, bu yüzden kimse onu sizin için sıfırlayamaz. Şifreli postanıza dönmenin tek yolu kurtarma kodlarıdır.",
    recovery_codes_reminder_action: "Kurtarma kodu al",
    recovery_codes_low_reminder_title: "Kurtarma kodlarınız azalıyor",
    recovery_codes_low_reminder_body:
      "Her kod bir kez çalışır ve {{count}} kodunuz kaldı. Hesabınızdan kilitlenmemek için yeni kod alın.",
    recovery_codes_low_reminder_action: "Yeni kod al",
    recovery_codes_refresh_title: "Yeni kurtarma kodları alın",
    recovery_codes_refresh_body:
      "Kurtarma kodlarınız güncel değil. Yeni kodlar alın ve güvenli bir yere kaydedin. Yeni kodları aldığınızda eski kodlar artık çalışmaz.",
    recovery_phrase_migrate_title: "Kurtarma kodlarına geçin",
    recovery_phrase_migrate_body:
      "Kurtarma ifadeleri kaldırılıyor. Hesabınızı hâlâ kurtarabilmek için şimdi kurtarma kodu alın.",
    recovery_phrase_migrate_action: "Kod al",
    plan_prompt_title: "Ücretsiz plandasınız",
    plan_prompt_body:
      "Ücretli planlar daha fazla depolama, özel alan adları ve sınırsız takma ad sunar.",
    plan_prompt_action: "Planları gör",
    plan_prompt_dismiss: "Kapat",
    or: "veya",
    help: "Yardım",
    go_to_inbox: "Gelen kutusuna git",
    removing: "Kaldırılıyor...",
    upgrade_tooltip: "Daha fazla depolama, takma adres ve özel alan adı edinin",
    dns_host_leave_blank: "Boş bırakın",
    dns_host_provider_hint:
      "{{provider}} ana bilgisayar alanında bu biçimi kullanır. Gösterildiği gibi birebir kopyalayın.",
    dns_host_zone_hint:
      "Bu ana bilgisayar adı, DNS kayıtlarınızı yönettiğiniz alan adı olan {{zone}} alanına göredir.",
    dns_full_record_name: "Kaydın tam adı",
    purchase_congrats_title: "Tebrikler",
    recipient_key_outdated: "Alıcının anahtarı güncel değil",
    recipient_key_outdated_desc:
      "Bu alıcının yayımlanmış anahtarı süresi dolmuş ya da geçersiz, bu yüzden ileti uçtan uca şifrelenemez. Yalnızca aktarım sırasında korunarak gönderilir.",
    post_quantum_unavailable_title:
      "Kuantum sonrası şifreleme olmadan gönderilsin mi?",
    post_quantum_send_anyway: "Yine de gönder",
    key_trust_change_title: "Şifreleme anahtarı değişti",
    key_trust_change_message:
      "{{recipients}} için şifreleme anahtarı son sorgudan bu yana değişti. Göndermeden önce yeni parmak izini alıcıyla başka bir kanaldan doğrulayın.",
    key_trust_change_detail: "{{email}}: önce {{prior}}, şimdi {{current}}.",
    key_trust_unreadable_message:
      "{{recipients}} için kayıtlı şifreleme anahtarı bu cihazda okunamıyor. Göndermeden önce geçerli parmak izini alıcıyla başka bir kanaldan doğrulayın.",
    key_trust_unreadable_detail: "{{email}}: şimdi {{current}}.",
    key_trust_own_message:
      "{{recipients}} adresinizin şifreleme anahtarı değişti. Anahtarlarınızı sıfırlamadıysanız veya yeni bir cihaz kurmadıysanız yeni anahtara güvenmeyin.",
    key_trust_change_confirm: "Yeni anahtara güven",
    key_trust_missing_title: "Şifreleme anahtarı bulunamadı",
    key_trust_missing_message:
      "Bu cihazda {{recipients}} için kayıtlı bir şifreleme anahtarı vardı, ancak şu anda kullanılabilir bir anahtar yok. Devam ederseniz bu ileti uçtan uca şifreleme olmadan gönderilir. Göndermeden önce alıcıyla başka bir kanaldan doğrulayın.",
    key_trust_missing_detail: "{{email}}: önceki {{prior}}.",
    key_trust_missing_unreadable_detail:
      "{{email}}: kayıtlı anahtar okunamıyor.",
    key_trust_missing_confirm: "Şifreleme olmadan gönder",
    key_trust_external_title: "Uçtan uca şifreleme olmadan gönderilsin mi?",
    key_trust_external_message:
      "Bu cihazda {{recipients}} için bir uçtan uca şifreleme kaydı var, ancak sunucu artık adresin Aster dışında olduğunu bildiriyor. Devam ederseniz bu ileti uçtan uca şifreleme olmadan gönderilir ve sunucu iletiyi okuyabilir. Göndermeden önce alıcıyla başka bir kanaldan doğrulayın.",
    key_trust_account_key_detail:
      "{{email}} hesap anahtarı: önceden {{prior}}, şimdi {{current}}.",
    key_trust_identity_key_detail:
      "{{email}} kimlik anahtarı: önceden {{prior}}, şimdi {{current}}.",
    key_trust_account_key_new_detail:
      "{{email}} hesap anahtarı: şimdi {{current}}, daha önce onaylanmadı.",
    key_trust_identity_key_new_detail:
      "{{email}} kimlik anahtarı: şimdi {{current}}, daha önce onaylanmadı.",
    key_trust_unconfirmed_title: "Şifreleme anahtarı onaylanmadı",
    key_trust_unconfirmed_message:
      "Bu cihaz, {{recipients}} için şifreleme anahtarını onaylamadı. Devam etmeden önce parmak izini bu kişiyle başka bir yoldan karşılaştırın.",
    key_trust_unconfirmed_detail:
      "{{email}} için geçerli parmak izi: {{current}}.",
    key_trust_undated_detail:
      "{{email}} için yeni anahtarın imza tarihi doğrulanamıyor, ancak daha önce kaydettiğiniz bir anahtarın imza tarihi vardı.",
    key_trust_unconfirmed_confirm: "Anahtara güven",
    post_quantum_downgrade_title:
      "Beklenen post-kuantum anahtarları olmadan gönderilsin mi?",
    post_quantum_downgrade_message:
      "{{recipients}} kuantum sonrası anahtarlar yayımlıyor, ancak Aster bu ileti için doğrulayabileceği bir anahtar bulamadı. Bunun nedeni bir sunucu sorunu olabileceği gibi anahtar sorgusunun değiştirilmesi de olabilir. Kuantum sonrası korumayı sürdürmek için işlemi iptal edin ve daha sonra yeniden deneyin.",
    post_quantum_unverified_message:
      "Aster, {{recipients}} için kuantum sonrası anahtarları doğrulayamadı, bu yüzden bu ileti yalnızca standart uçtan uca şifreleme kullanabilir. Biraz sonra tekrar deneyin veya anahtarlarını yeniden yayımlaması için Aster’ı açmasını isteyin.",
    post_quantum_unavailable_message:
      "{{recipients}} henüz kuantum sonrası anahtar yayımlamadı, bu yüzden bu ileti yalnızca standart uçtan uca şifreleme kullanabilir. Kuantum sonrası korumayı geri açmak için Aster’ı açmasını veya uygulamasını güncellemesini isteyin.",
    too_many_attachments:
      "Bir e-postada en fazla {{count}} ek olabilir. Kalanları ayrı bir e-postayla gönderin.",
    more_folders_one: "{{count}} klasör daha",
    more_folders_other: "{{count}} klasör daha",
    more_labels_one: "{{count}} etiket daha",
    more_labels_other: "{{count}} etiket daha",
    more_aliases_one: "{{count}} takma adres daha",
    more_aliases_other: "{{count}} takma adres daha",
    in_x_minutes_one: "{{count}} dakika sonra",
    in_x_minutes_other: "{{count}} dakika sonra",
    minutes_remaining_one: "{{count}} dakika kaldı",
    minutes_remaining_other: "{{count}} dakika kaldı",
    hours_remaining_one: "{{count}} saat kaldı",
    hours_remaining_other: "{{count}} saat kaldı",
    days_remaining_one: "{{count}} gün kaldı",
    days_remaining_other: "{{count}} gün kaldı",
    weeks_remaining_one: "{{count}} hafta kaldı",
    weeks_remaining_other: "{{count}} hafta kaldı",
    minutes_ago_long_one: "{{count}} dakika önce",
    minutes_ago_long_other: "{{count}} dakika önce",
    hours_ago_long_one: "{{count}} saat önce",
    hours_ago_long_other: "{{count}} saat önce",
    days_ago_long_one: "{{count}} gün önce",
    days_ago_long_other: "{{count}} gün önce",
    weeks_ago_long_one: "{{count}} hafta önce",
    weeks_ago_long_other: "{{count}} hafta önce",
    months_ago_long_one: "{{count}} ay önce",
    months_ago_long_other: "{{count}} ay önce",
    emails_marked_as_read_one: "{{count}} e-posta okundu olarak işaretlendi",
    emails_marked_as_read_other: "{{count}} e-posta okundu olarak işaretlendi",
    emails_archived_one: "{{count}} e-posta arşivlendi",
    emails_archived_other: "{{count}} e-posta arşivlendi",
    emails_moved_to_trash_one: "{{count}} e-posta çöp kutusuna taşındı",
    emails_moved_to_trash_other: "{{count}} e-posta çöp kutusuna taşındı",
    emails_starred_one: "{{count}} e-posta yıldızlandı",
    emails_starred_other: "{{count}} e-posta yıldızlandı",
    emails_unstarred_one: "{{count}} e-posta yıldızı kaldırıldı",
    emails_unstarred_other: "{{count}} e-posta yıldızı kaldırıldı",
    emails_permanently_deleted_one: "{{count}} e-posta kalıcı olarak silindi",
    emails_permanently_deleted_other: "{{count}} e-posta kalıcı olarak silindi",
    emails_snoozed_until_one: "{{count}} e-posta {{time}} tarihine ertelendi",
    emails_snoozed_until_other: "{{count}} e-posta {{time}} tarihine ertelendi",
    emails_added_to_folder_one:
      "{{count}} e-posta {{folder}} klasörüne eklendi",
    emails_added_to_folder_other:
      "{{count}} e-posta {{folder}} klasörüne eklendi",
    emails_will_reappear_one: "{{count}} e-posta {{time}} yeniden görünecek",
    emails_will_reappear_other: "{{count}} e-posta {{time}} yeniden görünecek",
    drafts_deleted_one: "{{count}} taslak kalıcı olarak silindi",
    drafts_deleted_other: "{{count}} taslak kalıcı olarak silindi",
    spam_emails_moved_to_trash_one:
      "{{count}} spam e-posta çöp kutusuna taşındı",
    spam_emails_moved_to_trash_other:
      "{{count}} spam e-posta çöp kutusuna taşındı",
    spam_emails_permanently_deleted_one:
      "{{count}} spam e-posta kalıcı olarak silindi",
    spam_emails_permanently_deleted_other:
      "{{count}} spam e-posta kalıcı olarak silindi",
    newsletters_archived_one: "{{count}} bülten arşivlendi",
    newsletters_archived_other: "{{count}} bülten arşivlendi",
    conversations_marked_as_spam_bulk_one:
      "{{count}} sohbet spam olarak işaretlendi",
    conversations_restored_bulk_one: "{{count}} sohbet geri yüklendi",
    conversations_snoozed_bulk_one: "{{count}} sohbet ertelendi",
    conversations_marked_as_read_bulk_one:
      "{{count}} sohbet okundu olarak işaretlendi",
    conversations_marked_as_unread_bulk_one:
      "{{count}} sohbet okunmadı olarak işaretlendi",
    conversations_starred_bulk_one: "{{count}} sohbet yıldızlandı",
    conversations_unstarred_bulk_one: "{{count}} sohbet yıldızı kaldırıldı",
    conversations_moved_to_inbox_bulk_one:
      "{{count}} sohbet gelen kutusuna taşındı",
    conversations_marked_as_not_spam_bulk_one:
      "{{count}} sohbet spam değil olarak işaretlendi",
    conversations_removed_from_folder_one:
      "{{count}} sohbet {{folder}} klasöründen kaldırıldı",
    conversations_moved_to_folder_one:
      "{{count}} sohbet {{folder}} klasörüne taşındı",
    conversations_removed_label_one:
      "{{count}} sohbet: {{label}} etiketi kaldırıldı",
    conversations_added_label_one:
      "{{count}} sohbet: {{label}} etiketi eklendi",
    conversations_marked_as_spam_bulk_other:
      "{{count}} sohbet spam olarak işaretlendi",
    conversations_restored_bulk_other: "{{count}} sohbet geri yüklendi",
    conversations_snoozed_bulk_other: "{{count}} sohbet ertelendi",
    conversations_marked_as_read_bulk_other:
      "{{count}} sohbet okundu olarak işaretlendi",
    conversations_marked_as_unread_bulk_other:
      "{{count}} sohbet okunmadı olarak işaretlendi",
    conversations_starred_bulk_other: "{{count}} sohbet yıldızlandı",
    conversations_unstarred_bulk_other: "{{count}} sohbet yıldızı kaldırıldı",
    conversations_moved_to_inbox_bulk_other:
      "{{count}} sohbet gelen kutusuna taşındı",
    conversations_marked_as_not_spam_bulk_other:
      "{{count}} sohbet spam değil olarak işaretlendi",
    conversations_removed_from_folder_other:
      "{{count}} sohbet {{folder}} klasöründen kaldırıldı",
    conversations_moved_to_folder_other:
      "{{count}} sohbet {{folder}} klasörüne taşındı",
    conversations_removed_label_other:
      "{{count}} sohbet: {{label}} etiketi kaldırıldı",
    conversations_added_label_other:
      "{{count}} sohbet: {{label}} etiketi eklendi",
    contacts_deleted_one: "{{count}} kişi silindi",
    contacts_deleted_other: "{{count}} kişi silindi",
    contacts_starred_one: "{{count}} kişi yıldızlandı",
    contacts_starred_other: "{{count}} kişi yıldızlandı",
    contacts_unstarred_one: "{{count}} kişinin yıldızı kaldırıldı",
    contacts_unstarred_other: "{{count}} kişinin yıldızı kaldırıldı",
    taps_to_developer_mode_one: "Geliştirici moduna {{count}} dokunuş kaldı",
    taps_to_developer_mode_other: "Geliştirici moduna {{count}} dokunuş kaldı",
    delete_contacts_confirmation_one:
      "{{count}} kişi silinsin mi? Bu işlem geri alınamaz.",
    delete_contacts_confirmation_other:
      "{{count}} kişi silinsin mi? Bu işlem geri alınamaz.",
    sender_count_one: "{{count}} gönderen",
    sender_count_other: "{{count}} gönderen",
    email_count_one: "{{count}} e-posta",
    email_count_other: "{{count}} e-posta",
    file_count_one: "{{count}} dosya",
    file_count_other: "{{count}} dosya",
    emails_from_senders_archived_one:
      "{{senders}} kişiden {{count}} e-posta arşivlendi",
    emails_from_senders_archived_other:
      "{{senders}} kişiden {{count}} e-posta arşivlendi",
    emails_from_senders_deleted_one:
      "{{senders}} kişiden {{count}} e-posta silindi",
    emails_from_senders_deleted_other:
      "{{senders}} kişiden {{count}} e-posta silindi",
    app_lock_attempts_remaining_one: "{{count}} deneme hakkı kaldı",
    app_lock_attempts_remaining_other: "{{count}} deneme hakkı kaldı",
    sender_count: "{{count}} gönderen",
    email_count: "{{count}} e-posta",
    file_count: "{{count}} dosya",
    images_count_one: "{{count}} görsel",
    images_count_other: "{{count}} görsel",
    contact_count: "{{count}} kişi",
    tray_show: "Aster Mail'i göster",
    tray_quit: "Çık",
    tray_troubleshooting: "Görüntü sorunları (boş veya siyah pencere)",
    tray_compat_on: "Uyumluluk modunu kullan ve yeniden başlat (açık kalır)",
    tray_compat_off:
      "Donanım hızlandırmayı kullan ve yeniden başlat (varsayılan)",
    tray_display_reset: "Ekran önbelleğini temizle ve yeniden başlat",
    push_new_message: "Yeni bir mesajınız var",
    new_reaction_body: "Yeni bir tepkiniz var",
    too_many_recipients_in_field:
      "Kime, Bilgi ve Gizli alanlarının her birinde en fazla {{max}} adres olabilir. Bu iletiyi göndermek için bazı adresleri ikinci bir iletiye taşıyın.",
    too_many_recipients_in_message:
      "Bir iletide Kime, Bilgi ve Gizli alanlarında toplam en fazla {{max}} adres olabilir. Listeyi daha küçük iletilere bölün.",
    credit_balance_changed:
      "Ödeme ekranı açıkken kredi bakiyeniz değişti. Ödemeyi kapatıp yeniden başlattığınızda şu anki bakiyeniz uygulanır.",
    checking_for_keys: "Anahtarlar aranıyor",
    contact_encryption_info:
      "Bir kişi doğrulanmış bir açık anahtar yayınladığında Aster, ona gönderdiğiniz iletileri otomatik olarak şifreler.",
    contacts_in_trash_notice:
      "Çöp kutusundaki kişiler 30 gün sonra kalıcı olarak silinir.",
    delete_group_confirmation:
      "“{{name}}” grubunu silmek yalnızca grubu kaldırır. İçindeki kişiler adres defterinizde kalır.",
    discard_new_contact_message:
      "Başladığınız kişi henüz kaydedilmedi. Şimdi başka bir kişi açarsanız bu kişiyi kaybedersiniz.",
    duplicates_found: "Yinelenen kişiler bulundu",
    export_selection_csv: "CSV olarak dışa aktar",
    export_selection: "Seçimi dışa aktar",
    group_empty_hint:
      "Bu grubu doldurmak için Kişiler sekmesinden kişileri seçin ve Gruba ekle seçeneğini kullanın.",
    group_modal_description:
      "Birden çok kişiye aynı anda yazmak için grup oluşturun.",
    merge_contacts_hint:
      "Hangi bilgilerin kalacağını seçin. Diğer kişiler çöp kutusuna gider.",
    merge_keeps_this: "Korunuyor",
    no_contact_details:
      "Bu kişinin henüz bilgisi yok. Eklemek için Düzenle seçeneğini kullanın.",
    no_published_key: "Yayınlanmış anahtar yok",
    preview_contact: "Kişi önizlemesi",
    review_duplicates: "Yinelenen kişileri incele",
    review: "İncele",
    add_to_favorites: "Favorilere ekle",
    remove_from_favorites: "Favorilerden kaldır",
    duplicates_found_hint:
      "Her kişinin tek bir kaydı olması için bunları birleştirin.",
    search_groups: "Grup ara",
    select_contact: "Kişi seç",
    share_contact_via_email: "Yeni e-postaya ekle",
    share_contact_device: "Başka bir uygulamayla paylaş",
    biometry_fingerprint: "parmak izi",
    biometry_face_recognition: "yüz tanıma",
    biometry_iris: "iris",
    biometry_generic: "biyometri",
    share_via: "Paylaşma yöntemi",
    zip_archive: "ZIP arşivi",
  },
  settings: {
    referral_load_failed: "Davet ayrıntıların yüklenemedi.",
    sandbox_off_by_setting_notice:
      "Bir ortam değişkeni kapattığı için bu pencere korumalı alan olmadan çalışıyor.",
    sandbox_off_notice:
      "Bu pencere korumalı alan olmadan çalışıyor. Korumalı alanı açmak için bubblewrap yükleyin ve Aster Mail uygulamasını yeniden başlatın.",
    bill_thanks_title: "Aster’ı desteklediğiniz için teşekkürler",
    bill_thanks_body:
      "Desteğiniz, küçük bir ekibin Aster'ı geliştirmeye devam etmesine yardımcı oluyor.",
    bill_thanks_free_title: "Aster'ı kullandığınız için teşekkürler",
    bill_thanks_free_body:
      "Küçük bir ekip Aster'ı özenle geliştiriyor. Daha fazla depolama, takma ad veya özel alan adına ihtiyaç duyduğunuzda istediğiniz zaman yükseltin.",
    bill_attachments: "Ekler",
    bill_dedicated_support: "Özel destek",
    bill_early_access: "Yeni özelliklere erken erişim",
    bill_encrypted_export: "Şifreli dışa aktarma",
    bill_external_accounts: "Harici hesaplar",
    bill_key_rotation: "Anahtar rotasyonu",
    bill_members: "Üyeler",
    bill_priority_support: "Öncelikli destek",
    bill_protected_folders: "Korumalı klasörler",
    bill_receipt_tracking: "Makbuz takibi",
    bill_shared_aliases: "Paylaşılan takma adlar",
    bill_shared_storage: "Paylaşılan depolama",
    bill_tracker_protection: "İzleyici koruması",
    bill_action_required: "İşlem gerekli",
    bill_add_funds: "Bakiye ekle",
    bill_add_funds_body:
      "Kartınızdan çekim yapılmadan önce yenilemeler ve eklentiler krediyle ödenir.",
    bill_add_more_storage: "Daha fazla depolama ekle",
    bill_aliases: "Takma adlar",
    bill_all_good: "Her şey yolunda",
    bill_almost_at_limit: "Sınıra yakın",
    bill_almost_full: "Neredeyse dolu",
    bill_billed_monthly:
      "Her ay faturalandırılır. İstediğiniz zaman iptal edin.",
    bill_billed_yearly: "{{total}} yılda bir faturalandırılır",
    bill_bonus: "+{{amount}} bonus",
    bill_buy: "Satın al",
    bill_cancels_on: "{{date}} tarihinde sona erer",
    bill_compare_plans: "Planları karşılaştır",
    bill_credits: "Kredi",
    bill_current_plan: "Mevcut plan",
    bill_custom_domains: "Özel alan adları",
    bill_family: "Aile",
    bill_history: "Fatura geçmişi",
    bill_individual: "Bireysel",
    bill_limit_reached: "Sınıra ulaşıldı",
    bill_manage_plan: "Planı yönet",
    bill_of: "{{used}} / {{limit}}",
    bill_paid_until_crypto: "{{date}} tarihine kadar ödendi",
    bill_pay_monthly: "Aylık öde",
    bill_pay_with_card: "Kartla öde",
    bill_pay_with_crypto: "Kripto ile öde",
    bill_pay_yearly: "Yıllık öde",
    bill_payment: "Ödeme yöntemi",
    bill_payment_subtitle: "Kartlar ve fatura bilgileri",
    bill_plans: "Planlar",
    bill_recent_transactions: "Son işlemler",
    bill_recommended: "Önerilen",
    bill_renew_with_crypto: "Kripto ile yenile",
    bill_renews_on: "{{date}} tarihinde yenilenir",
    bill_save_percent: "%{{percent}} tasarruf edin",
    bill_status_active: "Etkin",
    bill_status_canceled: "İptal edildi",
    bill_status_ends: "{{date}} bitiş",
    bill_status_payment_needed: "Ödeme gerekli",
    bill_top_up: "Bakiye yükle",
    bill_top_ups_unavailable: "Bakiye yükleme şu anda kullanılamıyor.",
    bill_up_to: "En fazla {{count}}",
    bill_update_payment: "Güncelle",
    bill_upgrade: "Yükselt",
    bill_use_credits_renewals: "Yenilemelerde kredi kullan",
    bill_use_credits_renewals_body:
      "Kartınızdan çekim yapılmadan önce bakiyeniz kullanılır.",
    alias_sent_mail_label: "Gönderilen postalar",
    alias_sent_mail_desc: "Bu adresten gönderdiğin iletileri gör.",
    account_enabled_tooltip: "Bu hesap eşitleniyor.",
    account_pause_tooltip: "Eşitlemeyi duraklat",
    account_paused_tooltip: "Bu hesabın eşitlemesi duraklatıldı.",
    account_resume_tooltip: "Eşitlemeyi sürdür",
    app_password_required: "Uygulama parolası gerekiyor",
    category_newsletters: "Bültenler",
    category_transactions: "Alışverişler",
    edit_account_tooltip: "Hesabı düzenle",
    gmail_sync_continue: "Devam",
    gmail_sync_open_google: "Hesap ayarlarını aç",
    gmail_sync_step_1: "Açık değilse hesabınızda iki adımlı doğrulamayı açın.",
    gmail_sync_step_2: "Bir uygulama parolası oluşturun ve kopyalayın.",
    gmail_sync_title: "Uygulama parolası oluşturma",
    gmail_wizard_connect: "Posta kutusunu bağla",
    gmail_wizard_password_label: "Uygulama parolası",
    gmail_wizard_reveal_password: "Uygulama parolasını göster",
    gmail_wizard_step_1_action: "İki adımlı doğrulamayı aç",
    gmail_wizard_step_1_title: "İki adımlı doğrulamayı açın",
    gmail_wizard_step_2_title: "Uygulama parolası oluşturun",
    gmail_wizard_step_3_title: "Tüm postalarınızı kullanılabilir yapın",
    gmail_wizard_step_4_title: "E-posta adresinizi girin",
    gmail_wizard_title: "Posta kutunuzu bağlayın",
    last_sync_tooltip: "Bu hesabın en son ne zaman eşitlendiği",
    not_synced_tooltip: "Bu hesap henüz eşitlenmedi.",
    remove_account_tooltip: "Hesabı kaldır",
    show_reply_buttons: "Yanıt düğmelerini göster",
    show_reply_buttons_description:
      "Her iletinin altında Yanıtla ve İlet düğmelerini gösterir. İleti menüsünden veya klavye kısayollarıyla yanıtlamaya devam edebilirsiniz.",
    show_inbox_footer: "Posta listesi alt bilgisini göster",
    show_inbox_footer_description:
      "Posta listenizin altında depolama kullanımını, yasal bağlantıları ve son cihaz etkinliğini gösterir.",
    show_side_panel: "Yan paneli göster",
    sync_now_tooltip: "Şimdi eşitle",
    purge_locked_folder_on_delete: "Korumalı klasör içeriğini yok et",
    purge_locked_folder_on_delete_description:
      "Parola korumalı bir klasörü sildiğinizde içindeki postanın kalıcı olarak yok edilmesini önceden seçer",
    settings_view_mode: "Ayarlar görünümü",
    settings_view_mode_description:
      "Ayarları tam sayfa veya açılır pencere olarak aç",
    quick_settings: "Ayarlar",
    see_all_settings: "Tüm ayarları gör",
    quick_inbox_list: "Gelen kutusu listesi",
    quick_layout: "Düzen",
    quick_pane_hidden: "Gizli",
    quick_more_appearance: "Daha fazla tema",
    quick_preview_text: "Önizleme metni",
    quick_sender_pictures: "Gönderen resimleri",
    quick_inbox_categories: "Gelen kutusu kategorileri",
    quick_manage_categories: "Kategorileri yönet",
    quick_categories_turned_on: "Gelen kutusu kategorileri açıldı",
    quick_categories_turned_off: "Gelen kutusu kategorileri kapatıldı",
    sender_pictures: "Gönderen resimleri",
    date_headers: "Grup başlıkları",
    date_headers_description:
      "E-postaları Bugün ve Geçen hafta gibi başlıklar altında, gönderene göre sıralandığında ise her gönderenin altında gruplar. Her grup başlığından daraltılabilir.",
    sender_pictures_description:
      "Gelen kutunuzdaki her iletinin yanında gönderenin fotoğrafını veya baş harflerini gösterir.",
    sender_logos: "Şirket logoları",
    sender_logos_description:
      "Size e-posta gönderen şirketlerin logolarını gösterir. Aster Mail her logoyu gönderenin alan adını kullanarak kendi sunucusu üzerinden alır.",
    fam_welcome_step1_title: "Aile planınıza hoş geldiniz",
    fam_welcome_step1_desc:
      "Ailenizdeki herkes sizinkinden ayrı, kendine ait özel ve şifreli bir gelen kutusuna sahip olur.",
    fam_welcome_step1_point1: "Her üye kendi @{{domain}} adresini alır",
    fam_welcome_step1_point2: "Üyeler birbirlerinin e-postalarını göremez",
    fam_welcome_step1_point3:
      "Aster hesapları arasında kuantum sonrası şifreleme",
    fam_welcome_step2_title: "Tek depolama havuzu, kontrol sizde",
    fam_welcome_step2_desc:
      "Planınız paylaşılan bir depolama havuzu içerir. Her üyenin ne kadar alacağına karar verin ve istediğiniz zaman ayarlayın.",
    fam_welcome_step2_point1: "Davet ederken her üyeye depolama alanı atayın",
    fam_welcome_step2_point2:
      "Bir kaydırıcıyla üyeler arasında depolama taşıyın",
    fam_welcome_step2_point3:
      "Üyeler yalnızca kendi kullanımını görür - başka hiçbir şeyi değil",
    fam_welcome_step3_title: "Tüm aile için güvenlik",
    fam_welcome_step3_desc:
      "Her üye için geçerli politikalar belirleyin: 2FA'yı zorunlu kılın, oturumları sınırlayın ve erişimi kontrol edin.",
    fam_welcome_step3_point1:
      "Tüm üyeler için iki faktörlü kimlik doğrulamayı zorunlu kılın",
    fam_welcome_step3_point2:
      "Aile genelinde oturum zaman aşımı ve cihaz limitleri belirleyin",
    fam_welcome_step3_point3:
      "Etkinlik günlüklerini ve uyumluluğu bir bakışta görün",
    fam_welcome_summary: "{{count}} üye, {{storage}}",
    fam_welcome_setup: "Aileyi kur",
    fam_welcome_step_aria: "Adım {{number}}: {{title}}",
    account_recovery_title: "Hesap kurtarma",
    account_recovery_desc:
      "Parolanızı unutursanız hesabınıza geri dönmenizi ve şifreli verilerinizin kilidini açmanızı sağlayan yöntemler.",
    recovery_status_protected: "Tam geri yükleme korunuyor",
    recovery_status_protected_desc:
      "Bir veri kurtarma yönteminiz var. Parolanızı unutursanız şifreli postalarınızı kaybetmezsiniz.",
    recovery_status_at_risk: "Risk altında: çevrimdışı kurtarma yöntemi yok",
    recovery_status_at_risk_desc:
      "Kurtarma kodlarınız yoksa, parolanızı unutmanız şifreli postalarınızı kalıcı olarak kilitler.",
    recovery_codes_row: "Kurtarma kodları",
    recovery_codes_row_desc:
      "Hesabınızı ve şifrelenmiş tüm verilerinizi geri getiren tek kullanımlık kodlar.",
    recovery_codes_generate: "Kod al",
    recovery_codes_regenerate: "Yeni kod al",
    recovery_codes_regenerate_warning:
      "Yeni kod aldığınız anda mevcut kodlarınız çalışmaz.",
    recovery_codes_show: "Kodları göster",
    recovery_codes_get_new_title: "Yeni kurtarma kodları alınsın mı?",
    recovery_codes_confirm_title: "Kimliğinizi doğrulayın",
    recovery_codes_confirm_desc:
      "Kurtarma kodlarınızı görmek için parolanızı girin.",
    recovery_codes_title: "Kurtarma kodlarınız",
    recovery_codes_status:
      "{{date}} tarihinde oluşturuldu. {{total}} kodun {{remaining}} tanesi kaldı.",
    recovery_codes_short_notice:
      "Kurtarma kodlarınız eski ve daha kısa bir biçimde. Hâlâ çalışıyorlar. Daha güçlü koruma için size uygun bir zamanda yeni kod alın.",
    recovery_codes_mismatch_notice:
      "Kayıtlı kurtarma kodlarınız bu hesapla eşleşmediği için kurtarma yedeğiniz güncellenemiyor. Sorunu gidermek için yeni kodlar alın. Siz bunu yapana kadar hiçbir şey değişmez.",
    recovery_codes_unconfirmed_notice:
      "Yeni kurtarma kodlarınız onaylanmadı, bu nedenle kaydettiğiniz hiçbir kopyaya güvenmeyin. Yeni kodlar alın ve işlemi tamamlamak için parolanızı girin.",
    recovery_codes_low:
      "Kurtarma kodlarınız azalıyor. Hesabınızdan kilitlenmemek için yeni kod alın.",
    recovery_codes_used: "Kullanıldı",
    recovery_codes_unavailable:
      "Kodlarınız bu cihazda saklanmıyor. Görmek için yeni kod alın.",
    recovery_method_active: "Etkin",
    recovery_method_not_set: "Ayarlanmadı",
    recovery_codes_saved_confirm:
      "Kapatmadan önce yeni kodları kaydedin. Yalnızca bir kez gösterilir.",
    recovery_codes_saved_checkbox:
      "Kurtarma kodlarımı güvenli bir yere kaydettim.",
    recovery_codes_backup_ahead:
      "Bu cihazda sunucudakinden daha yeni bir kurtarma yedeği olduğu için kurtarma kodlarınız kaydedilemedi. Yardım için destek ekibiyle iletişime geçin.",
    recovery_codes_archived_pending:
      "Kaydetme sırasında hesabınızdaki eski anahtarlar değiştiği için kurtarma kodlarınız kaydedilemedi. Tekrar deneyin.",
    recovery_codes_archived_rate_limited:
      "Hesabınız kurtarma kodu deneme sınırına ulaştı. 30 dakika bekleyin, ardından tekrar deneyin.",
    recovery_codes_archived_kept:
      "Mevcut kurtarma kodlarınız hesabınızdaki bazı eski anahtarları açamıyor. Eski e-postalarınıza erişimi korumak için bu anahtarları daha önce kaydettiğiniz kodlarla geri yükleyin, ardından yeni kodlar oluşturun.",
    recovery_codes_save_failed:
      "Kurtarma kodlarınız sunucuya kaydedilemedi. Yeniden deneyin.",
    recovery_codes_required_save_desc:
      "Bu yeni kodları güvenli bir yere kaydedin. Sonraki adımda parolanızı onaylayana kadar çalışmazlar. O zamana kadar mevcut kodlarınız çalışmaya devam eder.",
    recovery_codes_required_verify_desc:
      "Yeni kodlarınızı kullanmaya başlamak için parolanızı girin. Bundan sonra önceki kodlarınız çalışmaz.",
    recovery_codes_required_action: "Kodları değiştir",
    recovery_codes_required_done: "Yeni kurtarma kodlarınız etkin.",
    recovery_codes_already_replaced:
      "Kurtarma kodlarınız başka bir cihazda zaten değiştirildi.",
    legacy_phrase_row: "Kurtarma ifadesi (eski)",
    legacy_phrase_row_desc:
      "Mevcut kurtarma ifadeniz geçerli olmaya devam eder. Bundan sonra kurtarma kodları kullanılır.",
    recovery_email_row_moved_hint:
      "Kurtarma e-postası ayarları Güvenlik > Hesap kurtarma bölümüne taşındı",
    phrase_wrap_save_failed:
      "Kurtarma ifadeniz sunucuya kaydedilemedi. Tekrar deneyin.",
    smtp_tokens: "SMTP, IMAP, POP3 ve JMAP",
    smtp_tokens_description:
      "Herhangi bir e-posta istemcisini veya uygulamayı bağlayın. Tam IMAP, POP3, SMTP ve JMAP erişimi için yukarıdaki Aster Bridge uygulamasını kullanın (postanızın şifresi cihazınızda çözülür) ya da yalnızca doğrulanmış özel alan adı adreslerinizden gönderim yapması gereken uygulamalar ve betikler için aşağıda yalnızca gönderime yönelik bir SMTP kimlik bilgisi oluşturun.",
    smtp_tokens_popover_description:
      "SMTP jetonu, doğrulanmış özel alan adı adreslerinizden birine bağlı, yalnızca gönderim yapan bir paroladır. Otomatik sistemlerden, betiklerden veya üçüncü taraf hizmetlerden standart SMTP üzerinden e-posta göndermek için kullanın.",
    smtp_tokens_empty: "Henüz SMTP jetonu yok.",
    smtp_tokens_upgrade_title: "Kendi uygulamalarınızdan gönderin",
    smtp_tokens_upgrade_description:
      "Doğrulanmış özel alan adlarınız için yalnızca gönderim yapan SMTP kimlik bilgileri oluşturun. Star ve üzeri planlarda mevcuttur.",
    smtp_tokens_upgrade_cta: "Star'a yükseltin",
    smtp_tokens_no_domain_title: "Önce doğrulanmış bir özel alan adı ekleyin",
    smtp_tokens_no_domain_description:
      "SMTP jetonları yalnızca doğrulanmış bir özel alan adı adresine bağlanabilir. Başlamak için bir özel alan adı ekleyip doğrulayın.",
    smtp_tokens_add_domain_cta: "Özel alan adı ekle",
    smtp_token_generate: "Jeton oluştur",
    smtp_token_create_title: "SMTP jetonu oluştur",
    smtp_token_create_description:
      "Bu jetona bir ad verin ve e-posta gönderebileceği doğrulanmış adresi seçin.",
    smtp_token_name_label: "Ad",
    smtp_token_name_placeholder: "ör. Bülten göndericisi",
    smtp_token_address_label: "Gönderen adres",
    smtp_token_address_hint:
      "Bu jetonla gönderilen e-postalar bu adresten geliyormuş gibi görünür.",
    smtp_token_create_failed: "Jeton oluşturulamadı. Tekrar deneyin.",
    smtp_token_error_forbidden:
      "Bu adres için jeton oluşturulamadı. Planınızın SMTP jetonlarını içerdiğinden, jeton sınırınıza ulaşmadığınızdan, adresin açık ve alan adının doğrulanmış olduğundan emin olun.",
    smtp_token_error_plan_required:
      "SMTP jetonları ücretli bir plan gerektirir. Jeton oluşturmak için planınızı yükseltin.",
    smtp_token_error_limit_reached:
      "Jeton sınırınıza ulaştınız. Başka bir jeton oluşturmak için artık kullanmadığınız bir jetonu iptal edin.",
    smtp_token_error_unavailable:
      "SMTP jetonları bu hesapta kullanılamıyor. Yardıma ihtiyacınız varsa destek ekibiyle iletişime geçin.",
    smtp_token_error_address_disabled:
      "Bu adres kapalı. Bu adres için jeton oluşturmak üzere önce adresi açın.",
    smtp_token_error_address_unverified:
      "Bu adres SMTP jetonları için kullanılamaz. Etkin ve doğrulanmış bir özel alan adına ait olduğundan emin olun.",
    smtp_token_error_conflict:
      "Bu adres için zaten etkin bir jeton var. Yenisini oluşturmak için önce onu iptal edin.",
    smtp_token_ready_title: "Jeton oluşturuldu",
    smtp_token_ready_description:
      "Bu ayarları şimdi e-posta istemcinize veya uygulamanıza kopyalayın. Parola yalnızca bir kez gösterilir ve daha sonra yeniden görüntülenemez.",
    smtp_token_host: "Sunucu",
    smtp_token_port: "Bağlantı noktası",
    smtp_token_security: "Güvenlik",
    smtp_token_username: "Kullanıcı adı",
    smtp_token_password: "Parola",
    smtp_token_copy_all: "Tümünü kopyala",
    smtp_token_last_used: "Son kullanım",
    smtp_token_never_used: "Hiç",
    smtp_token_details_title: "Kurulum ayrıntıları",
    smtp_token_details_description:
      "E-posta istemcinizi veya uygulamanızı bağlamak için bu ayarları kullanın.",
    smtp_token_password_hidden: "Gizli",
    smtp_token_password_hidden_note:
      "Parola yalnızca bir kez, belirteci oluşturduğunuzda görünür ve yeniden gösterilemez. Parola artık sizde yoksa bu belirteci iptal edip yeni bir belirteç oluşturun.",
    smtp_token_rename_title: "Belirteci yeniden adlandır",
    smtp_token_rename_description:
      "Yeniden adlandırmak parolayı veya uygulamalarınızdaki ayarları değiştirmez.",
    smtp_token_renamed_toast: "Belirteç yeniden adlandırıldı",
    smtp_token_rename_failed:
      "Belirteç yeniden adlandırılamadı. Yeniden deneyin.",
    smtp_token_rename_unavailable:
      "Yeniden adlandırma henüz kullanılamıyor. Daha sonra yeniden deneyin.",
    smtp_token_rename_invalid: "En fazla 64 karakterlik bir ad girin.",
    smtp_token_revoke_title: "Jeton iptal edilsin mi?",
    smtp_token_revoke_message:
      "Bu işlem {{ name }} jetonunu kalıcı olarak iptal eder. Bunu kullanan herhangi bir uygulama artık e-posta gönderemez.",
    smtp_token_revoked_toast: "SMTP jetonu iptal edildi",
    smtp_token_revoke_failed_toast:
      "SMTP jetonu iptal edilemedi. Tekrar deneyin.",
    smtp_token_not_e2e_title:
      "SMTP jetonlarıyla gönderilen mesajlar uçtan uca şifreli değildir",
    smtp_token_not_e2e_body:
      "Bir SMTP jetonu üzerinden gönderilen e-posta, aktarım sırasında TLS ile korunur ve sunucularımızda sıfır erişimli şifrelemeyle depolanır, ancak uçtan uca şifreli değildir. Aster, Aster uygulamalarının dışından gelen e-postalara uçtan uca şifreleme uygulayamaz. SMTP jetonlarını yalnızca uçtan uca şifrelemenin gerekmediği otomatik veya işlemsel e-postalar için kullanın.",
    fam_org_sec_member_notice:
      "Bu güvenlik kuralları plan sahibi tarafından belirlenir ve hesabınıza uygulanır.",
    fam_org_sec_saved: "Güvenlik ayarları güncellendi",
    fam_org_sec_unsaved: "Kaydedilmemiş değişiklikleriniz var",
    fam_org_sec_discard: "Sil",
    fam_org_sec_apply: "Değişiklikleri uygula",
    fam_org_sec_confirm_title: "Güvenlik ayarları uygulanacak mı?",
    fam_org_sec_confirm_desc: "Bu değişiklikler tüm üyelere hemen uygulanacak.",
    fam_org_sec_confirm_on: "Açık",
    fam_org_sec_confirm_off: "Kapalı",
    fam_org_sec_confirm_cancel: "İptal",
    fam_org_sec_confirm_apply: "Uygula",
    fam_org_event_group_member_added: "Gruba üye eklendi",
    fam_org_event_group_member_removed: "Gruptan üye çıkarıldı",
    fam_org_captcha_required: "Davet göndermek için captcha'yı tamamlayın.",
    fam_org_left_title: "Aile planından ayrıldınız",
    fam_org_left_desc:
      "Hesabın hâlâ etkin. Yeni bir davetle istediğin zaman tekrar katılabilirsin.",
    fam_org_invite_summary:
      "Bu üye {{member}} alır. {{pool}} aile havuzunuzdan diğerleri için {{free}} kalacak.",
    fam_org_invite_summary_over:
      "{{member}}, aile havuzunuzun kapasitesini aşıyor. Yalnızca {{avail}} kullanılabilir, bu nedenle daha küçük bir değer seçin.",
    fam_org_action_failed: "Bir sorun oluştu. Tekrar deneyin.",
    fam_org_invite_exists:
      "Bu e-posta adresi için zaten bekleyen bir davet var.",
    plan_desc_ghost_aliases:
      "Kimliğinizi gizleyen rastgele bir adresten gönderin",
    plan_desc_advanced_aliases:
      "Avatarlar, gönderen sabitleme ve takma ad kuralları",
    plan_desc_catch_all: "Alan adınızdaki her adrese gelen postayı alın",
    plan_desc_apps: "Aster Bridge ile istediğiniz posta uygulamasını bağlayın",
    plan_desc_vanguard: "Kimlik avına ve izleyicilere karşı ek koruma",
    plan_desc_smart_folders: "Kurallarınıza göre kendini dolduran klasörler",
    plan_desc_folder_lock: "Özel klasörleri ikinci bir parolayla kilitleyin",
    plan_desc_external_accounts: "Diğer posta kutularınızı Aster içinde okuyun",
    plan_desc_alias_directory: "Posta geldikçe yeni takma adlar oluşur",
    plan_desc_multi_accounts: "Aynı anda birden fazla hesapta oturumda kalın",
    plan_desc_instant_alias_delete: "Takma adları 30 gün beklemeden silin",
    plan_desc_encrypted_exports: "Postanızı şifreli bir arşiv olarak indirin",
    plan_desc_support_dedicated: "Hesabınızı bilen bir yetkiliyle canlı sohbet",
    plan_desc_early_access: "Yeni özellikleri herkesten önce deneyin",
    plan_feat_storage_50: "50 GB şifreli depolama",
    plan_feat_storage_500: "500 GB şifreli depolama",
    plan_feat_storage_5tb: "5 TB şifreli depolama",
    plan_feat_aliases_15: "15 e-posta takma adı",
    plan_feat_aliases_unlimited: "Sınırsız e-posta takma adı",
    plan_feat_domains_5: "5 özel alan adı",
    plan_feat_domains_30: "30 özel alan adı",
    plan_feat_domains_unlimited: "Sınırsız özel alan adı",
    plan_feat_attachments_50: "50 MB'a kadar ek",
    plan_feat_attachments_100: "100 MB'a kadar ek",
    plan_feat_attachments_250: "250 MB'a kadar ek",
    plan_feat_mail_rules_unlimited: "Sınırsız posta kuralı",
    plan_feat_e2ee: "Uçtan uca şifreleme",
    plan_feat_zero_knowledge: "Sıfır erişim mimarisi",
    plan_feat_tracker: "İzleyici ve uzak görsel engelleme",
    plan_feat_advanced_aliases: "Gelişmiş takma adlar",
    plan_feat_catch_all: "Catch-all e-posta adresi",
    plan_feat_auto_forward: "Otomatik yönlendirme ve tatil yanıtı",
    plan_feat_priority_support: "Öncelikli destek",
    plan_feat_imap_smtp:
      "Favori posta uygulamanızı kullanın (Aster Bridge ile)",
    plan_feat_folder_lock: "Klasör kilidi",
    plan_feat_smart_folders: "Akıllı klasörler",
    plan_feat_vanguard: "Aster Vanguard",
    plan_feat_read_receipts: "Okundu bilgileri",
    fam_org_invite_pool_title: "Aile depolama havuzu",
    fam_org_invite_alloc: "Ayrılan",
    fam_org_invite_this_member: "Bu üye",
    fam_org_invite_available: "Kullanılabilir",
    fam_org_invite_over: "Havuz limiti aşıldı",
    app_lock_attempts_remaining: "{{count}} deneme hakkı kaldı",
    app_lock_choose_mode: "Kilit türünü seçin",
    app_lock_mode_numeric: "Sayısal PIN",
    app_lock_mode_numeric_desc: "Bir sayı kodu kullanın",
    app_lock_mode_text: "Metin parolası",
    app_lock_mode_text_desc: "Özel bir parola kullanın",
    app_lock_set_passphrase: "Parola belirle",
    app_lock_confirm_passphrase: "Parolayı onayla",
    app_lock_text_placeholder: "Parolayı girin",
    app_lock_passphrase_mismatch: "Parolalar eşleşmiyor. Tekrar deneyin.",
    app_lock_passphrase_too_short: "Parola en az 4 karakter olmalıdır",
    duress_pin: "Zorlama PIN’i",
    duress_pin_description:
      "Kilidi açmak yerine yerel verileri silen gizli bir PIN",
    duress_pin_setup: "Ayarla",
    duress_pin_change: "Zorlama PIN’ini değiştir",
    duress_pin_remove: "Kaldır",
    duress_pin_verify_identity: "Kimliğinizi doğrulayın",
    duress_pin_verify_identity_desc:
      "Zorlama PIN’i ayarlamak için hesap parolanızı girin.",
    duress_pin_verify_identity_totp_desc:
      "Hesap parolanızı ve iki adımlı doğrulama kodunuzu girin.",
    duress_pin_password_label: "Hesap parolası",
    duress_pin_totp_label: "İki adımlı doğrulama kodu",
    duress_pin_set: "Zorlama PIN’ini ayarla",
    duress_pin_confirm: "Zorlama PIN’ini onaylayın",
    duress_pin_enabled_toast: "Zorlama PIN’i ayarlandı",
    duress_pin_disabled_toast: "Zorlama PIN’i kaldırıldı",
    duress_pin_cleared_length_change:
      "Kilit biçimi değiştiği için zorlama PIN’iniz kaldırıldı. Yeniden ayarlayın.",
    duress_pin_changed_toast: "Zorlama PIN’i güncellendi",
    duress_pin_matches_regular: "Zorlama PIN’i normal PIN’inizle aynı olamaz",
    duress_pin_enter_to_remove: "Zorlama PIN’ini kaldırmak için girin",
    duress_pin_invalid_credentials: "Parola veya doğrulama kodu yanlış",
    duress_pin_how_it_works: "Zorlama PIN’i nasıl çalışır",
    duress_pin_how_it_works_body:
      "Bu PIN'i kilit ekranında girerseniz Aster Mail bu cihazda yerel olarak saklanan tüm verileri anında siler ve oturumunuzu kapatır. Hesabınız silinmez. Şifreli postalarınız ve verileriniz Aster sunucularında kalır ve yeniden oturum açarak bunları geri yükleyebilirsiniz.",
    duress_pin_confirm_setup: "Zorlama PIN’ini ayarla",
    inbox_categories: "Gelen kutusu kategorileri",
    inbox_categories_short: "Gelen kutunuzu sekmelere ayırın",
    inbox_categories_description:
      "Gelen kutunuzu İndirimler, Sosyal ve Bildirimler gibi sekmelere ayırır. Sıralama, cihazınızda gizli olarak yapılır - kategoriler hiçbir zaman sunucuya gönderilmez.",
    categories_title: "Kategoriler",
    categories_description:
      "Gelen kutunuzda hangi kategori sekmelerinin görüneceğini seçin ve kendi kategorilerinizi oluşturun. Tüm sıralama cihazınızda yerel olarak yapılır.",
    category_forums: "Tartışmalar",
    category_finance: "Finans",
    category_travel: "Seyahat",
    category_shopping: "Alışveriş",
    category_info_primary:
      "Başka bir kategoriyle eşleşmeyen her şey. Her zaman açık.",
    category_info_promotions: "Pazarlama e-postaları, teklifler ve fırsatlar.",
    category_info_social: "Sosyal ağlardan ve topluluklardan bildirimler.",
    category_info_updates: "Makbuzlar, onaylar ve hizmet bildirimleri.",
    category_info_forums:
      "Posta listelerinden, forumlardan ve tartışma gruplarından gelen mesajlar.",
    category_info_finance:
      "Bankalardan ve finansal hizmetlerden gelen ekstreler, faturalar ve uyarılar.",
    category_info_travel:
      "Havayollarından, otellerden ve yolculuk hizmetlerinden gelen rezervasyonlar, seyahat planları ve onaylar.",
    category_info_shopping:
      "Sipariş onayları, kargo güncellemeleri ve teslimat bildirimleri.",
    category_info_custom:
      "Bu kategori için özel kurallarınızla eşleşen e-postalar.",
    muted_categories: "Sessize alınan kategoriler",
    muted_categories_description:
      "Bir kategorinin bildirimlerini susturmak için onu açın. Sessize alınan kategoriler posta almaya devam eder ve gelen kutunuzda görünür.",
    muted_categories_empty:
      "Hangi kategorileri sessize alacağınızı seçmek için gelen kutusu kategorilerini açın.",
    learn_from_moves: "Taşımalarınızdan öğren",
    learn_from_moves_description:
      "Bir e-postayı bir kategoriye taşıdığınızda, o göndericiden gelecek e-postaların da oraya gitmesini seçebilirsiniz. Seçimleriniz şifreli kalır ve hiçbir zaman bizimle paylaşılmaz.",
    forget_learned_senders: "Öğrenilen göndericileri unut ({{count}})",
    forget_learned_senders_one: "Öğrenilen göndericileri unut ({{count}})",
    forget_learned_senders_title: "Öğrenilen göndericiler unutulsun mu?",
    forget_learned_senders_description:
      "Bu göndericilerden gelen e-postalar yeniden otomatik olarak sıralanır. Kendiniz taşıdığınız e-postalar bıraktığınız yerde kalır.",
    forget_learned_senders_confirm: "Unut",
    custom_categories_title: "Özel kategoriler",
    custom_categories_tutorial:
      "Kendi kategorinizi oluşturun. E-postaları gönderen alan adına veya konu anahtar kelimesine göre eşleştirin.",
    custom_category_locked_badge: "Kilitli",
    add_category: "Kategori ekle",
    no_custom_categories: "Henüz özel kategori yok.",
    category_name_required: "Bu kategori için bir ad girin.",
    category_rule_required:
      "Eşleştirmek için en az bir alan adı veya anahtar kelime ekleyin.",
    template_name_required: "Bu şablon için bir ad girin.",
    template_content_required: "Bu şablona içerik ekleyin.",
    category_domains_invalid:
      "Geçersiz alan adları: {{list}}. example.com gibi gerçek bir alan adı kullanın.",
    category_keywords_invalid:
      "Geçersiz anahtar kelimeler: {{list}}. Yalnızca düz kelimeler kullanın.",
    category_expand: "Genişlet",
    category_collapse: "Daralt",
    delete_category_title: "Kategori silinsin mi?",
    delete_category_description:
      "Bu işlem “{{name}}” kategorisini kalıcı olarak siler ve geri alınamaz.",
    custom_categories_locked:
      "E-postaları kendi oluşturduğunuz kategorilere ayırın.",
    custom_categories_limit_reached:
      "Planınızın özel kategori sınırına ulaştınız. Daha fazlası için yükseltin.",
    edit_custom_category: "Kategoriyi düzenle",
    new_custom_category: "Yeni kategori",
    category_name: "Ad",
    category_name_placeholder: "örn. Bültenler",
    category_icon: "Simge",
    category_color: "Renk",
    category_color_accent: "Vurgu",
    category_color_blue: "Mavi",
    category_color_green: "Yeşil",
    category_color_amber: "Kehribar",
    category_color_violet: "Menekşe",
    category_color_teal: "Deniz mavisi",
    category_color_cyan: "Camgöbeği",
    category_color_rose: "Gül",
    category_color_pink: "Pembe",
    category_color_slate: "Arduvaz",
    category_match_domains: "Gönderen alan adlarını eşleştir",
    category_match_domains_placeholder: "example.com, news.example.org",
    category_match_domains_help:
      "Virgülle ayrılmış gönderen alan adı listesi. Bu alan adlarından gelen e-postalar bu kategoriye girer.",
    category_match_keywords: "Konu anahtar kelimelerini eşleştir",
    category_match_keywords_placeholder: "bülten, özet",
    category_match_keywords_help:
      "Virgülle ayrılmış kelimeler. Herhangi biri konu satırında görünürse, e-posta bu kategoriye girer.",
    category_tutorial_text:
      "İpucu: gönderenin alan adı veya konu, anahtar kelimelerinizden birini içerdiğinde özel kategori eşleşir. Özel kategoriler yerleşik olanlardan önce kontrol edilir, bu yüzden her zaman önceliklidir.",
    html_content_section_title: "HTML içeriği",
    html_rendering_mode_label: "HTML görüntülemeyi engelle",
    html_rendering_mode_description:
      "Takibi, düzen sahteciliğini ve görsel kimlik avını önlemek için gelen e-postaları düz metin olarak gösterin",
    prefer_plain_text_label: "Düz metni tercih et",
    prefer_plain_text_description:
      "Gönderen bir düz metin sürümü eklediğinde HTML sürümü yerine o açılır. Bu sürümü olmayan e-postalar normal şekilde görüntülenir.",
    plain_text_compose_label: "Düz metinle yaz",
    plain_text_compose_description:
      "Yeni iletiler, yanıtlar ve iletmeler düz metin olarak başlar. Her iletiyi araç çubuğundan yine de değiştirebilirsiniz.",
    family_plan_title: "Aile planı",
    family_plan_subtitle:
      "Aile grubu üyelerinizi ve depolama alanınızı yönetin",
    family_members: "Üyeler",
    family_storage_pool: "Depolama havuzu",
    family_storage_allocated: "{{total}} alanın {{used}} kadarı ayrıldı",
    family_invite_member: "Üye davet et",
    family_invite_link: "Davet bağlantısını kopyala",
    family_invite_by_email: "E-postayla davet et",
    family_invite_email_placeholder: "uye@ornek.com",
    family_invite_storage: "Bu üye için depolama alanı",
    family_invite_send: "Davet gönder",
    family_invite_copy_link: "Bağlantıyı kopyala",
    family_invite_sent: "Davet gönderildi",
    family_invite_link_copied: "Davet bağlantısı kopyalandı",
    family_invite_expires: "Son geçerlilik: {{date}}",
    family_invite_pending: "Beklemede",
    family_invite_revoke: "İptal Et",
    family_invitations_heading: "Aile planı davetleri",
    family_invitation_message: "{{ name }} sizi {{ plan }} planına davet etti",
    family_invitation_accept: "Kabul et",
    family_invitation_decline: "Reddet",
    family_invitation_join: "Plana katıl",
    family_invitation_joined: "{{ plan }} planına katıldınız",
    family_invitation_declined: "Davet reddedildi",
    family_invitation_changed:
      "Bu davet değişti. Gözden geçirip yeniden deneyin.",
    family_invitation_retry:
      "Aster'a ulaşılamadı. Bağlantınızı kontrol edip yeniden deneyin.",
    family_invitation_gone:
      "Bu davetin süresi doldu, davet iptal edildi veya zaten kullanıldı. Plan sahibinden yeni bir davet göndermesini isteyin.",
    family_invitation_full:
      "Bu planda yer kalmadı. {{ name }} adlı kişiden yer açmasını isteyip yeniden deneyin.",
    family_invitation_unavailable:
      "Şu anda bu plana katılamazsınız. Ayrıntılar için {{ name }} ile görüşün.",
    family_invitation_other_family:
      "Zaten {{ name }} adlı kişinin aile planındasınız. Bu daveti kabul etmek için önce o plandan ayrılın.",
    family_invitation_own_family:
      "Zaten kendi aile planınız var. Bu daveti kabul etmek için önce planınızı devredin veya iptal edin.",
    family_invitation_not_eligible:
      "Paylaşılan bir posta kutusu aile planına katılamaz. Bu daveti kabul etmek için kişisel hesabınızı kullanın.",
    family_invitation_other_account_title: "Bu davet başka bir hesap için",
    family_invitation_other_account:
      "{{ email }} olarak oturum açtınız. Katılmak için davet edilen hesaba geçin.",
    family_invitation_switch: "{{ email }} hesabına geç",
    family_invitation_use_another: "Başka bir hesap kullan",
    family_invitation_already_member: "Zaten bu aile planındasınız",
    family_invitation_signed_out:
      "Katılmak için oturum açın veya hesap oluşturun. Oturum açtığınız anda plana eklenirsiniz.",
    family_invitation_confirm_title:
      "{{ plan }} planına katılmak istiyor musunuz?",
    family_invitation_ends_card:
      "{{ plan }} planınız katıldığınız anda sona erer ve sizden bir daha ücret alınmaz. Kalan süre için iade yapılmaz.",
    family_invitation_ends_app_store:
      "{{ plan }} planınız katıldığınız anda sona erer. App Store aboneliğiniz iptal edilmez. Başka ücret alınmaması için aboneliği App Store'da iptal edin.",
    family_invitation_ends_google_play:
      "{{ plan }} planınız katıldığınız anda sona erer. Google Play aboneliğiniz iptal edilmez. Başka ücret alınmaması için aboneliği Google Play'de iptal edin.",
    family_invitation_ends_prepaid:
      "{{ plan }} planınız katıldığınız anda sona erer. Kalan ön ödemeli süreyi kaybedersiniz ve iade yapılmaz.",
    family_invitation_ends_lifetime:
      "Ömür boyu {{ plan }} planınız katıldığınız anda sona erer ve iade yapılmaz.",
    family_invitation_shares_address:
      "{{ name }} ana adresinizi görür: {{ email }}.",
    family_invitation_open_link:
      "Bu bağlantı bir kez çalışır. Katılırsanız {{ email }} için kullanılır.",
    family_invitation_two_factor:
      "Bu aile iki faktörlü kimlik doğrulama gerektirir. Sizinki kapalıysa katıldıktan sonra açın.",
    family_invitation_info_title: "Katılmak ne anlama gelir",
    family_invitation_info_features:
      "Planın özelliklerini kendi hesabınızda kullanırsınız ve ücretini plan sahibi öder.",
    family_invitation_info_visible:
      "Plan sahibi ana adresinizi, ne zaman katıldığınızı, ne kadar depolama alanı kullandığınızı ve iki faktörlü kimlik doğrulamanın açık olup olmadığını görür. Diğer üyeler, iki faktörlü kimlik doğrulama dışında aynı bilgileri görür.",
    family_invitation_info_private:
      "Plan sahibi e-postalarınızı okuyamaz ve parolanızı göremez.",
    family_invitation_info_rules:
      "Plan sahibi güvenlik kurallarını belirleyebilir ve önemsiz postalar ile çöp kutusunun ne kadar süre saklanacağını seçebilir.",
    family_invitation_info_paid_plan:
      "Zaten bir plan için ödeme yapıyorsanız, planınız katıldığınız anda sona erer ve kalan süre iade edilmez. App Store veya Google Play üzerinden abone olduysanız, katılmak aboneliği iptal etmediği için aboneliği orada da iptal edin.",
    family_invitation_storage: "Size özel {{ size }} depolama alanı içerir",
    family_invitation_storage_shared: "Paylaşılan depolama alanı içerir",
    family_invite_self:
      "Kendinizi davet edemezsiniz. Başka bir kişinin adresini girin.",
    family_invite_member_exists: "Bu kişi zaten aile planınızda.",
    family_join_benefits_heading: "Neler elde edersiniz",
    family_join_benefit_private_inbox: "Kendi özel, şifreli gelen kutunuz",
    family_join_benefit_separate: "Diğer aile üyelerinden ayrı",
    family_join_benefit_e2e: "Uçtan uca şifreli e-posta",
    family_join_benefit_no_tracking: "Reklam yok, takip yok",
    family_join_signed_in_as: "{{ email }} olarak oturum açıldı",
    family_member_owner: "Sahip",
    family_member_member: "Üye",
    family_member_grace: "Ek süre",
    family_member_storage: "{{limit}} alanın {{used}} kadarı kullanıldı",
    family_remove_member: "Üyeyi kaldır",
    family_remove_confirm_title: "{{name}} kaldırılsın mı?",
    family_remove_confirm_body:
      "{{name}}, planı Ücretsiz'e dönmeden önce 30 günlük erişime sahip olacak. Postaları ve verileri kendilerinde kalır.",
    family_remove_confirm_action: "Üyeyi kaldır",
    family_transfer_admin: "Yöneticiliği devret",
    family_transfer_confirm_title:
      "Yöneticilik {{name}} kişisine devredilsin mi?",
    family_transfer_confirm_body:
      "{{name}} grup sahibi olur ve faturalandırmayı yönetir. Siz normal bir üye olursunuz.",
    family_transfer_confirm_action: "Yöneticiliği devret",
    family_leave: "Aile planından ayrıl",
    family_leave_confirm_title: "Aile planından ayrılınsın mı?",
    family_leave_confirm_body:
      "Planınız Ücretsiz'e dönmeden önce 30 günlük erişime sahip olacaksınız. Postalarınız ve verileriniz sizde kalır.",
    family_leave_confirm_action: "Ayrıl",
    family_join_title: "Aster Mail'de bir aile planına katıl",
    family_join_create_account: "Hesap oluştur ve katıl",
    family_join_login: "Oturum aç ve katıl",
    invite_title_named: "{{ name }} sizi Aster Mail'e davet etti",
    invite_title_generic: "Aster Mail'e davet edildiniz",
    invite_subtitle:
      "Aster Mail, sıfır erişimli, uçtan uca şifrelenmiş bir e-posta hizmetidir. Postanızı yalnızca sizde bulunan anahtarlarla şifrelenmiş olarak saklarız.",
    invite_discount_line:
      "Şimdi kaydolun ve ilk planınızda %{{ percent }} indirim kazanın.",
    invite_benefits_heading: "Neler kazanırsınız",
    invite_benefit_zero_access: "Sıfır erişimli, uçtan uca şifrelenmiş e-posta",
    invite_benefit_no_ads: "Reklam yok, takip yok",
    invite_benefit_open_source: "Herkesin inceleyebileceği açık kaynak kod",
    invite_cta_create_account: "%{{ percent }} indirimi al",
    invite_cta_sign_in: "Zaten hesabınız var mı? Giriş yapın",
    invite_not_found_title: "Bu davet bağlantısı kullanılamıyor",
    invite_not_found_body:
      "Süresi dolmuş ya da bağlantı hatalı olabilir. Yine de ücretsiz bir Aster Mail hesabı oluşturabilirsiniz.",
    invite_not_found_cta_register: "Hesabınızı oluşturun",
    invite_not_found_cta_sign_in: "Giriş yapın",
    family_join_invalid_title: "Bu davet kullanılamıyor",
    family_join_terms_prefix: "Katılarak şunları kabul etmiş olursunuz:",
    family_join_terms_link: "Hizmet Şartları",
    family_join_terms_and: "ve",
    family_join_privacy_link: "Gizlilik Politikası",
    family_plan_grace:
      "Bu plan ek süre içinde ve {{date}} tarihinde sona erecek.",
    family_storage_edit: "Depolamayı düzenle",
    family_storage_save: "Kaydet",
    family_seats_used: "{{max}} koltuğun {{used}} kadarı kullanıldı",
    plan_type_individual: "Bireysel",
    plan_type_family: "Aile",
    family_duo_tagline: "2 üye - çiftler ve partnerler",
    family_plan_tagline: "En fazla 6 üye",
    family_shared_aliases: "Paylaşılan aile rumuzları",
    family_feat_members_2: "2 üye, ayrı hesaplar",
    family_feat_members_6: "6 üyeye kadar, ayrı hesaplar",
    family_feat_everything_nova: "Her üye için Nova'daki her şey",
    family_feat_everything_supernova: "Her üye için Supernova'daki her şey",
    family_feat_pool_1tb: "1 TB paylaşımlı alan, her üyeye özel olarak ayrılır",
    family_feat_pool_3tb: "3 TB paylaşımlı alan, her üyeye özel olarak ayrılır",
    family_feat_invite: "Bağlantı veya e-posta ile davet",
    family_feat_domain_sharing: "Üyeler arasında alan adı paylaşımı",
    family_feat_security_policies: "Güvenlik politikaları (2FA zorunlu)",
    family_feat_admin_transfer: "Yönetici rolü devri",
    family_feat_org_groups: "Gruplar ve dağıtım listeleri",
    family_feat_activity_log: "Etkinlik günlüğü ve denetim izi",
    family_feat_org_filters: "Kuruluş genelinde e-posta filtreleri",
    family_feat_retention: "Veri saklama politikaları",
    family_feat_storage_controls: "Üye başına depolama denetimi",
    family_admin_controls: "Üye başına yönetici depolama kontrolleri",
    family_tab_overview: "Genel Bakış",
    family_tab_members: "Üyeler",
    family_tab_groups: "Gruplar",
    family_tab_activity: "Etkinlik",
    family_tab_filters: "Filtreler",
    family_tab_domains: "Alan Adları",
    family_tab_security: "Güvenlik",
    family_tab_retention: "Saklama",
    family_groups_empty: "Henüz grup yok.",
    family_groups_create: "Oluştur",
    family_groups_name_placeholder: "Grup adı",
    family_groups_email_prefix_placeholder: "E-posta öneki (isteğe bağlı)",
    family_groups_no_members: "Henüz üye yok.",
    family_groups_add_member: "Üye ekle",
    family_groups_created: "Grup oluşturuldu",
    family_groups_deleted: "Grup silindi",
    family_groups_member_added: "Üye eklendi",
    family_groups_member_removed: "Üye kaldırıldı",
    family_groups_load_failed: "Gruplar yüklenemedi. Tekrar deneyin.",
    family_groups_create_failed: "Grup oluşturulamadı. Tekrar deneyin.",
    family_groups_delete_failed: "Grup silinemedi. Tekrar deneyin.",
    family_activity_events: "{{count}} etkinlik",
    family_activity_events_plural: "{{count}} etkinlik",
    family_activity_all_events: "Tüm etkinlikler",
    family_activity_empty: "Henüz etkinlik yok.",
    family_activity_load_more: "Daha fazla yükle",
    family_activity_load_failed: "Etkinlik yüklenemedi. Tekrar deneyin.",
    family_filters_subtitle:
      "Filtreler tüm aile üyelerinin gelen kutularına uygulanır.",
    family_filters_new: "Yeni filtre",
    family_filters_name_placeholder: "Filtre adı",
    family_filters_value_placeholder:
      "Değer (alan adı, e-posta, anahtar kelime)",
    family_filters_field_from: "Gönderen (kimden)",
    family_filters_field_to: "Alıcı (kime)",
    family_filters_field_domain: "Alan adı",
    family_filters_field_subject: "Konu",
    family_filters_action_trash: "Çöpe Taşı",
    family_filters_action_block: "Engelle",
    family_filters_action_archive: "Arşivle",
    family_filters_action_mark_read: "Okundu olarak işaretle",
    family_filters_create: "Filtre oluştur",
    family_filters_empty: "Henüz kurumsal filtre yok.",
    family_filters_created: "Filtre oluşturuldu",
    family_filters_deleted: "Filtre silindi",
    family_filters_load_failed: "Filtreler yüklenemedi. Tekrar deneyin.",
    family_filters_create_failed: "Filtre oluşturulamadı. Tekrar deneyin.",
    family_domains_subtitle:
      "Aile üyelerinin üzerlerinde rumuz oluşturabilmesi için özel alan adlarını paylaşın.",
    family_domains_empty:
      "Özel alan adı bulunamadı. Üyeler, Takma adlar ve alan adları ayarlarından alan adı ekleyebilir.",
    family_domains_share: "Paylaş",
    family_domains_shared: "Alan adı paylaşıldı",
    family_domains_share_failed: "Alan adı paylaşılamadı. Tekrar deneyin.",
    family_domains_load_failed: "Alan adları yüklenemedi. Tekrar deneyin.",
    family_domains_select_member: "Üye seçin...",
    family_security_require_2fa: "İki faktörlü kimlik doğrulamayı zorunlu kıl",
    family_security_require_2fa_hint:
      "Tüm üyeler hesaplarına erişmek için 2FA'yı etkinleştirmelidir",
    family_security_allow_imap: "IMAP/SMTP erişimine izin ver",
    family_security_allow_imap_hint:
      "Üyeler, Aster Bridge aracılığıyla üçüncü taraf e-posta istemcilerini bağlayabilir",
    family_security_block_forwarding: "Harici yönlendirmeyi engelle",
    family_security_block_forwarding_hint:
      "Üyelerin postaları ailenin dışına otomatik olarak yönlendirmesini önleyin",
    family_security_grace_label: "Yeni üyeler için ek süre",
    family_security_grace_hint:
      "Katıldıktan sonra 2FA zorunlu kılınmadan önceki gün sayısı",
    family_security_max_sessions: "Üye başına en fazla etkin oturum",
    family_security_max_sessions_hint:
      "Eşzamanlı cihaz oturumlarını sınırlayın. Sınır olmaması için boş bırakın.",
    family_security_session_timeout: "Otomatik oturum kapatma süresi",
    family_security_session_timeout_hint:
      "Üyeleri N saat hareketsizlikten sonra oturumdan çıkarın.",
    family_security_save: "Güvenlik politikasını kaydet",
    family_security_saved: "Güvenlik politikası kaydedildi",
    family_security_save_failed:
      "Güvenlik politikası kaydedilemedi. Tekrar deneyin.",
    family_security_load_failed:
      "Güvenlik ayarları yüklenemedi. Tekrar deneyin.",
    family_security_compliance: "Üye uyumluluğu",
    family_security_warning_2fa:
      "{{count}} üye iki adımlı doğrulamayı etkinleştirmedi",
    family_security_warning_2fa_plural: "{{count}} üye 2FA'yı etkinleştirmedi",
    family_retention_subtitle:
      "Belirlenen gün sayısından sonra eski mesajları otomatik olarak temizleyin. Süresiz saklamak için boş bırakın.",
    family_retention_trash: "Çöp",
    family_retention_trash_hint: "Çöpe atılan postaları otomatik sil",
    family_retention_spam: "İstenmeyen",
    family_retention_spam_hint:
      "İstenmeyen postaları otomatik sil (varsayılan 30 gün)",
    family_retention_sent: "Gönderilen",
    family_retention_sent_hint: "Gönderilen postaları otomatik sil",
    family_retention_all_mail: "Tüm Posta",
    family_retention_all_mail_hint: "Tüm mesajlar için kesin sınır",
    family_retention_enforce: "Tüm üyelere uygula",
    family_retention_enforce_hint:
      "Bu politikaları bu ailedeki her hesaba uygulayın",
    family_retention_save: "Saklama politikasını kaydet",
    family_retention_saved: "Saklama politikası kaydedildi",
    family_retention_save_failed:
      "Saklama politikası kaydedilemedi. Tekrar deneyin.",
    family_retention_load_failed:
      "Saklama ayarları yüklenemedi. Tekrar deneyin.",
    family_per_member: "Üye başına",
    family_seat_upgrade_msg:
      "{{count}} koltuğun tamamı kullanıldı. En fazla 6 üye için Aile planına yükseltin.",
    family_billing_section: "Faturalandırma",
    family_billing_empty: "Henüz faturalandırma geçmişi yok.",
    family_billing_view_all: "Tüm faturalandırmayı görüntüle",
    family_setting_up: "Aile planınız ayarlanıyor...",
    family_storage_updated: "Depolama güncellendi",
    family_plan_billing_notice:
      "{{plan_name}} planındasınız. Üyeleri, depolamayı ve ayarları Aile sekmesinden yönetin.",
    go_to_family_settings: "Aile ayarlarına git",
    category_advanced_aliases: "Gelişmiş takma adlar",
    feature_extra_alias_domains: "Ek takma ad alan adları",
    feature_alias_sender_pinning: "Gönderen sabitleme",
    feature_per_alias_rules: "Rumuz başına kurallar (engelleme ve filtreleme)",
    feature_alias_stats_restore: "Rumuz istatistikleri ve geri yükleme",
    feature_soft_delete_restore: "Geçici silme ve geri yükleme",
    feature_alias_directory: "Dizin otomatik oluşturma",
    feature_instant_alias_delete: "Anında rumuz silme",
    feature_reverse_alias: "Rumuzdan yanıtla",
    first_addon_discount_applied:
      "İlk {{months}} ayınız %{{percent}} indirimli",
    first_addon_discount_applied_singular: "İlk ayınız %{{percent}} indirimli",
    credits_will_be_applied:
      "Ödeme sırasında {{amount}} tutarında kredi uygulanacak",
    minimize_sidebar: "Kenar Çubuğunu Küçült",
    minimize_sidebar_description:
      "Yer kazanmak için kenar çubuğunu simgelere daraltın",
    create_alias_display_name_label: "Görünen ad (isteğe bağlı)",
    create_alias_display_name_placeholder: "Gönderen adı olarak gösterilir",
    create_alias_note_label: "Not (isteğe bağlı)",
    create_alias_note_placeholder: "Bunu yalnızca siz görebilirsiniz",
    alias_availability_on_save:
      "Kullanılabilirlik, kaydettiğinizde kontrol edilir.",
    alias_decrypt_failed_title: "Bu takma adın şifresi çözülemedi",
    alias_decrypt_failed_hint:
      "Ayrıntıları bu cihazda kullanılamıyor. Bunu düzeltmek için yeniden giriş yapın veya anahtarlarınızı geri yükleyin.",
    alias_orphaned_title: "Bu rumuz posta almaya devam ediyor",
    alias_orphaned_hint:
      "Etiketi önceki parolanızla şifrelendiği için bu cihaz etiketi okuyamıyor. Adresi hatırlıyorsanız etiketi geri getirebilirsiniz. Bu adrese gönderilen postalar gelmeye devam eder ve tam adresi gelen her iletinin başlığında görebilirsiniz.",
    alias_restore_action: "Bu takma adı geri getir",
    alias_restore_prompt:
      "Adresi yazın. Aster, etiketi geri getirmeden önce bu takma adla karşılaştırır.",
    alias_restore_placeholder: "Adres",
    alias_restore_confirm: "Geri getir",
    alias_restore_mismatch:
      "Bu adres takma adla eşleşmiyor. Gelen bir iletinin başlığını kontrol edin.",
    alias_restore_failed: "Takma ad geri yüklenemedi. Tekrar deneyin.",
    recently_deleted_load_failed:
      "Yakın zamanda silinen takma adlarınız yüklenemedi. Tekrar deneyin.",
    ghost_aliases_info:
      "Hayalet takma adlar geçicidir ve süreleri otomatik olarak dolar, bu nedenle onları temizlemeniz gerekmez. Bunları tek seferlik kayıtlar için veya kalıcı bir adres istemediğiniz her yerde kullanın.",
    recently_deleted_aliases_title: "Son silinenler",
    recently_deleted_aliases_description:
      "Sildiğiniz bir rumuzu geri yükleyin. Silinen rumuzlar sınırlı bir süre saklanır.",
    recently_deleted_aliases_empty: "Son silinen rumuz yok",
    alias_deleted_at: "Silindi: {{ date }}",
    restore_alias_action: "Geri yükle",
    alias_restored: "Rumuz geri yüklendi",
    failed_restore_alias: "Bu takma ad geri yüklenemedi. Tekrar deneyin.",
    recently_deleted_empty_trash: "Çöp kutusunu boşalt",
    delete_alias_permanently_action: "Kalıcı olarak sil",
    purge_alias_confirm_title: "Rumuz kalıcı olarak silinsin mi?",
    purge_alias_confirm_message:
      "{{ address }} kalıcı olarak silinsin mi? Bu işlem geri alınamaz. Adres hesabınıza ayrılmış olarak kalır, böylece başka hiç kimse onu asla talep edemez.",
    alias_purged: "Rumuz kalıcı olarak silindi",
    failed_purge_alias: "Bu takma ad silinemedi. Tekrar deneyin.",
    empty_trash_confirm_title: "Son silinenler boşaltılsın mı?",
    empty_trash_confirm_message:
      "Son silinenlerdeki {{ count }} rumuzun tamamı kalıcı olarak silinsin mi? Bu işlem geri alınamaz. Adresler hesabınıza ayrılmış olarak kalır, böylece başka hiç kimse onları talep edemez.",
    empty_trash_confirm_message_one:
      "Son silinenlerdeki {{ count }} rumuz kalıcı olarak silinsin mi? Bu işlem geri alınamaz. Adres hesabınıza ayrılmış olarak kalır, böylece başka hiç kimse onu talep edemez.",
    trash_emptied: "Son silinenler boşaltıldı",
    failed_empty_trash: "Son silinenler boşaltılamadı. Tekrar deneyin.",
    recently_deleted_directories_title: "Son silinenler",
    recently_deleted_directories_description:
      "Sildiğiniz bir dizini geri yükleyin. Silinen dizinler geri yüklenene kadar yeni posta almaz.",
    directory_restored: "Dizin geri yüklendi",
    failed_restore_directory: "Bu dizin geri yüklenemedi. Tekrar deneyin.",
    purge_directory_confirm_title: "Dizin kalıcı olarak silinsin mi?",
    purge_directory_confirm_message:
      "{{ key }}@{{ domain }} kalıcı olarak silinsin mi? Bu işlem geri alınamaz. Dizin hesabınıza ayrılmış kalır, böylece başka hiç kimse onu alamaz.",
    directory_purged: "Dizin kalıcı olarak silindi",
    failed_purge_directory: "Bu dizin silinemedi. Tekrar deneyin.",
    empty_directory_trash_confirm_message:
      "Son silinenlerdeki {{ count }} dizinin tümü kalıcı olarak silinsin mi? Bu işlem geri alınamaz. Dizinler hesabınıza ayrılmış kalır, böylece başka hiç kimse onları alamaz.",
    empty_directory_trash_confirm_message_one:
      "Son silinenlerdeki {{ count }} dizin kalıcı olarak silinsin mi? Bu işlem geri alınamaz. Dizin hesabınıza ayrılmış kalır, böylece başka hiç kimse onu alamaz.",
    alias_stats_title: "İstatistikler",
    alias_stats_received: "{{ count }} alındı",
    alias_stats_forwarded: "{{ count }} yönlendirildi",
    alias_stats_blocked: "{{ count }} engellendi",
    alias_stats_replied: "{{ count }} yanıtlandı",
    alias_stats_created: "{{ date }} tarihinde oluşturuldu",
    alias_generate_random: "Rastgele rumuz oluştur",
    alias_pin: "Rumuzu sabitle",
    alias_unpin: "Rumuz sabitlemesini kaldır",
    alias_pinned_toast: "Rumuz sabitlendi",
    alias_unpinned_toast: "Takma ad sabitlemesi kaldırıldı",
    alias_advanced: "Gelişmiş",
    alias_advanced_hide: "Gelişmişi gizle",
    alias_advanced_show: "Gelişmiş ayarlar",
    alias_details_title: "Ayrıntılar",
    alias_display_name_label: "Görünen ad",
    alias_note_label: "Not",
    alias_details_description:
      "Bu takma ada bir ad verin ve nerede kullandığınızı not edin.",
    alias_display_name_desc:
      "Bu takma addan yazdığınızda gönderen adı olarak görünür.",
    alias_note_desc: "Bu takma adın ne için olduğuna dair özel bir not.",
    alias_websites_desc: "Bu takma adla kaydolduğunuz siteler.",
    alias_watch_label: "Beklenmeyen gönderenler için beni uyar",
    alias_watch_desc:
      "Gönderen yukarıdaki web siteleriyle eşleşmediğinde bir not gösterir. Yalnızca birkaç sitede kullandığınız takma adlar için uygundur.",
    alias_stats_description: "Bu takma adın işlediği posta miktarı.",
    alias_usage_used_of: "{{ max }} takma addan {{ used }} tanesi kullanıldı",
    domain_usage_used_of: "{{ max }} alan adından {{ used }} tanesi kullanıldı",
    directory_usage_used_of: "{{ max }} dizinden {{ used }} tanesi kullanıldı",
    alias_directory_name_label: "Dizin adı",
    alias_format_characters: "Harfler ve rakamlar",
    alias_usage_unlock: "Sınırsıza geç",
    alias_usage_nudge:
      "Ücretli planlar sınırsız takma ad, özel alan adları, takma ad kuralları ve gönderen sabitleme içerir.",
    alias_sender_pin_mode_label: "Mod",
    alias_feature_locked_stats:
      "Bu takma adın etkinliğini görmek için planınızı yükseltin.",
    alias_feature_locked_delivery_log:
      "Neyin engellendiğini görmek için planınızı yükseltin.",
    alias_paid_badge: "Ücretli",
    alias_field_display_name_label: "Görünen ad",
    alias_field_note_label: "Not",
    alias_field_websites_label: "Web siteleri",
    alias_sender_pinning_title: "Gönderen sabitleme",
    alias_sender_pinning_info:
      "Bu takma ada kimin posta gönderebileceğini seçin. Kapalı seçeneğinde herkes size ulaşabilir. İlk gönderene kilitle, yalnızca bu takma ada ilk e-postayı gönderen kişiden posta kabul eder; bu, tek seferlik kayıtlar için uygundur. İzin listesi yalnızca eklediğiniz kişilerden posta kabul eder.",
    alias_sender_pinning_description:
      "Bu rumuza hangi gönderenlerin ulaşabileceğini kontrol edin.",
    alias_sender_pin_mode_off: "Kapalı",
    alias_sender_pin_mode_off_hint: "Herkesten posta kabul et.",
    alias_sender_pin_mode_lock_first: "İlk gönderene kilitle",
    alias_sender_pin_mode_lock_first_hint:
      "İlk gönderen bu takma ada e-posta gönderdikten sonra yalnızca o gönderen kabul edilir.",
    alias_sender_pin_mode_allowlist: "İzin listesi",
    alias_sender_pin_mode_allowlist_hint:
      "Yalnızca aşağıya eklediğiniz gönderenler kabul edilir.",
    alias_sender_add: "Gönderen ekle",
    alias_sender_add_from_contacts: "Kişilerden ekle",
    alias_sender_pick_title: "Kişilerden gönderen ekle",
    alias_sender_pick_description:
      "Bu adrese kimlerin gönderebileceğini seçin. Seçtiğiniz her kişi izin listesine eklenir ve istediğiniz zaman kaldırabilirsiniz.",
    alias_sender_pick_select_all: "Tümünü seç",
    alias_sender_pick_selected: "{{count}} seçildi",
    alias_sender_pick_selected_one: "{{count}} seçildi",
    alias_sender_pick_already_added: "Zaten eklendi",
    alias_sender_pick_blocked: "Engellendi",
    alias_sender_pick_no_contacts_title: "E-posta adresi olan kişi yok",
    alias_sender_pick_no_contacts_description:
      "E-posta adresiyle kaydettiğiniz kişiler burada görünür.",
    alias_sender_pick_all_added: "Tüm kişileriniz zaten bu listede.",
    alias_sender_pick_limit:
      "Tek seferde en fazla {{count}} gönderen ekleyebilirsiniz.",
    alias_sender_pick_submit: "Gönderenleri ekle",
    alias_sender_pick_submit_count: "{{count}} göndereni ekle",
    alias_sender_pick_submit_count_one: "{{count}} göndereni ekle",
    alias_sender_pick_added: "{{count}} gönderen eklendi",
    alias_sender_pick_added_one: "{{count}} gönderen eklendi",
    alias_sender_pick_partial:
      "{{total}} gönderenden {{added}} tanesi eklendi. Kalanlar seçili kalır, böylece yeniden deneyebilirsiniz.",
    alias_sender_pick_address_count: "{{count}} adres",
    alias_sender_pick_address_count_one: "{{count}} adres",
    alias_sender_email_placeholder: "gonderen@ornek.com",
    alias_sender_list_empty: "Henüz sabitlenmiş gönderen yok.",
    alias_sender_unknown: "Sabitlenmiş gönderen",
    alias_sender_added: "Gönderen eklendi",
    alias_sender_removed: "Gönderen kaldırıldı",
    alias_sender_add_failed: "Bu gönderen eklenemedi. Tekrar deneyin.",
    alias_sender_invalid: "Geçerli bir e-posta adresi girin.",
    alias_pin_mode_updated: "Gönderen sabitleme güncellendi",
    alias_toggle_failed: "Takma ad güncellenemedi. Tekrar deneyin.",
    alias_enabled_toast: "Rumuz etkinleştirildi",
    alias_disabled_toast: "Rumuz devre dışı bırakıldı",
    alias_delete_failed: "Takma ad silinemedi. Tekrar deneyin.",
    domain_address_delete_failed: "Adres silinemedi. Tekrar deneyin.",
    domain_delete_failed: "Alan adı silinemedi. Tekrar deneyin.",
    aliases_load_failed: "Takma adlarınız yüklenemedi. Tekrar deneyin.",
    alias_rules_title: "Kurallar",
    alias_rules_info:
      "Kurallar, postaları gelen kutunuza ulaşmadan önce işler. Bir kural, gönderene veya konuya göre bir iletiyi engelleyebilir, çöp kutusuna taşıyabilir ya da bir etiket uygulayabilir.",
    alias_rules_description:
      "Koşullarınızla eşleşen gelen postalarda eylemler çalıştırın.",
    alias_rules_empty: "Henüz kural yok.",
    alias_rule_add: "Kural ekle",
    alias_rule_save: "Kuralı kaydet",
    alias_rule_added: "Kural eklendi",
    alias_rule_removed: "Kural kaldırıldı",
    alias_rule_updated: "Kural güncellendi",
    alias_rule_save_failed: "Bu kural kaydedilemedi. Tekrar deneyin.",
    alias_rule_when: "Eğer",
    alias_rule_then: "İse",
    alias_rule_add_condition: "Koşul ekle",
    alias_rule_field_all: "Herhangi bir alan",
    alias_rule_field_from: "Kimden",
    alias_rule_field_to: "Kime",
    alias_rule_field_subject: "Konu",
    alias_rule_op_contains: "içerir",
    alias_rule_op_equals: "eşittir",
    alias_rule_op_starts_with: "ile başlar",
    alias_rule_op_ends_with: "ile biter",
    alias_rule_op_matches_regex: "regex ile eşleşir",
    alias_rule_value_placeholder: "değer",
    alias_rule_action_block: "Engelle",
    alias_rule_action_to_trash: "Çöpe taşı",
    alias_rule_action_label: "Etiket uygula",
    alias_rule_action_banner: "Afiş göster",
    alias_rule_action_subject_mask: "Konuyu maskele",
    alias_rule_action_auto_reply: "Otomatik yanıt",
    alias_rule_action_label_placeholder: "etiket",
    alias_rule_action_banner_placeholder: "afiş metni",
    alias_rule_action_subject_mask_placeholder: "yeni konu",
    alias_rule_action_auto_reply_placeholder: "otomatik yanıt mesajı",
    alias_rule_needs_action: "En az bir eylem seçin.",
    alias_contacts_title: "Ters kişiler",
    alias_contacts_info:
      "Birine bu takma addan e-posta göndermek için onu buraya ekleyin. Sizi gönderen olarak takma adınızla görürler, böylece gerçek adresiniz gizli kalır. Diğerlerini etkilemeden tek tek kişileri engelleyebilirsiniz.",
    alias_contacts_description:
      "Gönderenleri kişi başına bir ters rumuzun arkasında izleyin ve onları tek tek engelleyin.",
    alias_contacts_empty: "Henüz kişi yok.",
    alias_contact_add: "Kişi ekle",
    alias_contact_email_placeholder: "kisi@ornek.com",
    alias_contact_unknown: "Kişi",
    alias_contact_added: "Kişi eklendi",
    alias_contact_removed: "Kişi kaldırıldı",
    alias_contact_add_failed: "Bu kişi eklenemedi. Tekrar deneyin.",
    alias_contact_block: "Engelle",
    alias_contact_unblock: "Engeli kaldır",
    alias_contact_blocked: "Engellendi",
    alias_delivery_log_title: "Engellenen posta günlüğü",
    alias_delivery_log_info:
      "Gelen kutunuza ulaşmadan önce engellenen e-postalar. Kayıtlar 30 gün saklanır.",
    alias_delivery_log_empty: "Son 30 günde engellenen e-posta yok.",
    alias_delivery_log_reason_sender_pin: "Gönderen filtresiyle engellendi",
    alias_delivery_log_reason_alias_rule: "Kural tarafından düşürüldü",
    alias_delivery_log_reason_alias_disabled: "Rumuz devre dışıydı",
    alias_delivery_log_reason_unknown: "Engellendi",
    alias_delivery_log_from: "{{sender}} adresinden",
    alias_delivery_title: "Teslimat",
    alias_delivery_folder: "Teslim edilecek yer",
    alias_delivery_folder_desc:
      "Bu takma ada gönderilen postalar seçtiğiniz klasöre gider. Varsayılan klasör Gelen Kutusu'dur.",
    alias_delivery_folder_info:
      "Bu takma ada gönderilen postalar, kural gerekmeden seçtiğiniz klasöre gider. Bir posta kuralı iletiyle eşleşirse kuralın klasörü önceliklidir.",
    alias_delivery_folder_error: "Bu ayar kaydedilemedi. Tekrar deneyin.",
    alias_delivery_folder_missing: "Silinmiş klasör",
    alias_delivery_label: "Etiket",
    alias_delivery_label_desc:
      "Bu takma ada gelen her iletiye bir etiket uygula.",
    alias_delivery_label_info:
      "Bu takma ada gelen postalar kural gerekmeden otomatik olarak etiketlenir. Etiket, ileti hangi klasöre düşerse düşsün uygulanır.",
    alias_delivery_label_none: "Etiket yok",
    alias_delivery_label_missing: "Silinmiş etiket",
    alias_apply_existing: "Mevcut postada çalıştır",
    alias_apply_existing_desc:
      "Bu takma adın daha önce aldığı postaları seçtiğiniz klasöre ve etikete taşıyın.",
    alias_apply_existing_cancel: "Durdur",
    alias_apply_existing_started:
      "Teslim ayarlarınız mevcut postalara uygulanıyor. İşlem arka planda çalışır.",
    alias_apply_existing_failed:
      "Bu ayarlar uygulanmaya başlanamadı. Tekrar deneyin.",
    alias_apply_existing_cancel_failed:
      "Bu işlem durdurulamadı. Tekrar deneyin.",
    alias_apply_existing_queued: "Sırada...",
    alias_apply_existing_progress:
      "Uygulanıyor: {{scanned}} tarandı, {{applied}} güncellendi",
    alias_apply_existing_progress_total:
      "Uygulanıyor: {{total}} içinden {{scanned}} tarandı, {{applied}} güncellendi",
    alias_apply_existing_done:
      "Tamamlandı: {{scanned}} tarandı, {{applied}} güncellendi",
    alias_apply_existing_canceled: "Durduruldu: {{applied}} güncellendi",
    alias_apply_existing_error:
      "Bu ayarlar mevcut postalara uygulanamadı. Tekrar deneyin.",
    alias_apply_existing_unavailable:
      "Hesabınızda zaten bulunan postalar Spam klasörüne taşınamaz.",
    alias_apply_existing_confirm_folder_label:
      "Bu takma adın daha önce aldığı postalar {{folder}} klasörüne taşınır ve {{label}} etiketini alır. Çöp kutusu ve spam klasöründeki postalar olduğu yerde kalır.",
    alias_apply_existing_confirm_folder:
      "Bu takma adın daha önce aldığı postalar {{folder}} klasörüne taşınır. Çöp kutusu ve spam klasöründeki postalar olduğu yerde kalır.",
    alias_apply_existing_confirm_label:
      "Bu takma adın daha önce aldığı postalar {{label}} etiketini alır. Çöp kutusu ve spam klasöründeki postalar olduğu yerde kalır.",
    alias_delivery_label_error: "Bu ayar kaydedilemedi. Tekrar deneyin.",
    alias_delivery_rule_note:
      '"{{ rule }}" kuralı bu takma adın postasını zaten {{ target }} klasörüne taşıyor.',
    alias_delivery_rule_conflict:
      '"{{ rule }}" kuralı bu takma adın postasını {{ rule_target }} klasörüne taşıyor, bu yüzden {{ target }} içine düşmez.',
    alias_delivery_label_rule_note:
      '"{{ rule }}" kuralı bu takma adın postasını zaten {{ target }} ile etiketliyor.',
    alias_delivery_label_rule_conflict:
      '"{{ rule }}" kuralı bu takma adın postasını {{ target }} ile değil {{ rule_target }} ile etiketliyor.',
    alias_relay_title: "Teslimat",
    alias_relay_description:
      "Bu rumuza gelen postanın nasıl teslim edileceğini seçin.",
    alias_relay_mode_native: "Yerel",
    alias_relay_mode_native_hint:
      "Posta, şifreli Aster posta kutunuzun içinde kalır.",
    alias_relay_mode_relay: "Aktarma",
    alias_relay_mode_relay_hint:
      "Postayı kontrol ettiğiniz harici bir adrese yönlendirin.",
    alias_relay_not_private_warning:
      "Harici bir adrese aktarma uçtan uca gizli değildir. Hedef sağlayıcı yönlendirilen postayı okuyabilir.",
    alias_relay_destinations_title: "Şuraya yönlendir",
    alias_relay_destination_empty: "Henüz hedef yok.",
    alias_relay_destination_unknown: "Hedef",
    alias_relay_destination_placeholder: "siz@harici.com",
    alias_relay_destination_add: "Hedef ekle",
    alias_relay_destination_added: "Hedef eklendi",
    alias_relay_destination_removed: "Hedef kaldırıldı",
    alias_relay_destination_add_failed: "Bu hedef eklenemedi. Tekrar deneyin.",
    alias_relay_pgp_key: "PGP genel anahtarı (isteğe bağlı)",
    alias_relay_pgp_key_placeholder: "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    alias_relay_strip_trackers: "Takipçileri kaldır",
    alias_relay_keep_copy: "Bu posta kutusunda bir kopya tut",
    alias_relay_mode_updated: "Teslimat modu güncellendi",
    alias_directories_title: "Dizinler",
    alias_directories_info:
      "Bir anahtar kelime seçin; herhangibirsey.anahtarkelime@{{domain}} adresine gönderilen postalar, uygulamayı açmanıza gerek kalmadan otomatik olarak yeni bir takma ad oluşturur. Her seferinde yeni bir adres uydurmadan hizmetlere kaydolmak için bunu kullanın.",
    alias_directories_description:
      "anything.<key>@{{domain}} adresine gelen postalar sizin için otomatik olarak bir rumuz oluşturur.",
    alias_directories_empty: "Henüz dizin yok.",
    alias_directory_key_label: "Dizin anahtarı",
    alias_directory_key_placeholder: "alisveris",
    alias_directory_create: "Dizin oluştur",
    alias_directory_created: "Dizin oluşturuldu",
    alias_directory_available: "Bu dizin kullanılabilir.",
    alias_directory_not_available: "Bu dizin zaten alınmış.",
    alias_directory_removed: "Dizin kaldırıldı",
    alias_directory_separator_hint:
      "Dizin adından önce nokta, eğik çizgi, artı işareti veya kare işareti kullanabilirsiniz.",
    alias_bulk_enabled: "Seçili takma adlar açık.",
    alias_bulk_disabled: "Seçili takma adlar kapalı.",
    alias_bulk_update_partial_failed:
      "{{total}} takma addan {{count}} tanesi güncellenmedi.",
    alias_bulk_update_partial_failed_one:
      "{{total}} takma addan {{count}} tanesi güncellenmedi.",
    alias_bulk_delete_partial_failed:
      "{{total}} takma addan {{count}} tanesi silinmedi. Bir takma adı oluşturduktan 30 gün sonra silebilirsiniz.",
    alias_bulk_delete_partial_failed_one:
      "{{total}} takma addan {{count}} tanesi silinmedi. Bir takma adı oluşturduktan 30 gün sonra silebilirsiniz.",
    alias_directory_create_failed: "Bu dizin oluşturulamadı. Tekrar deneyin.",
    alias_directory_auto_create: "Rumuzları otomatik oluştur",
    alias_directory_pattern_hint:
      "Yeni bir rumuz oluşturmak için anything.{{ key }}@{{ domain }} adresine gönderin.",
    alias_directory_color: "Renk",
    alias_directory_updated: "Dizin güncellendi",
    alias_feature_locked_directories:
      "Bir dizindeki her adres, ilk e-postasını aldığında bir takma ad olur.",
    alias_feature_locked_rules:
      "Rumuz kurallarını kullanmak için planınızı yükseltin.",
    alias_feature_locked_relay:
      "Harici aktarmayı kullanmak için planınızı yükseltin.",
    alias_feature_locked_contacts:
      "Ters rumuz kişilerini kullanmak için planınızı yükseltin.",
    alias_feature_locked_sender_pinning:
      "Gönderen sabitlemeyi kullanmak için planınızı yükseltin.",
    requires_plan: "{{plan}} gerekir",
    alias_domain_group_extra: "Ek alan adları",
    alias_domain_requires_plan:
      "Bu alan adı {{plan}} planı ve üzerinde kullanılabilir.",
    alias_feature_locked_view_plans: "Planları görüntüle",
    alias_feature_locked_upgrade_plan: "Planı yükselt",
    alias_feature_locked_upgrade_cta: "Yükselt",
    feature_requires_upgrade: "Bu özellik yükseltilmiş bir plan gerektiriyor.",
    alias_rule_cancel: "İptal",
    alias_rule_close: "Kural oluşturucuyu kapat",
    alias_rule_field_label: "Alan",
    alias_rule_operator_label: "Koşul",
    alias_rule_value_label: "Değer",
    alias_rule_new_title: "Yeni kural",
    alias_rule_edit_title: "Kuralı düzenle",
    alias_rule_save_changes: "Değişiklikleri kaydet",
    alias_rule_needs_condition: "En az bir koşul ekleyin.",
    alias_rule_match_all_emails: "Tüm e-postalarla eşleştir",
    alias_tab_aliases: "Rumuzlar",
    alias_tab_domains: "Alan Adları",
    alias_tab_directories: "Dizinler",
    alias_tab_ghost: "Hayalet Rumuzlar",
    alias_tab_sending: "Gönderme",
    sending_blocks_title: "Gönderme",
    sending_blocks_description:
      "Hangi adreslerin posta gönderebileceğini seçin. Bir adres için göndermeyi kapattığınızda, adres posta almaya devam eder.",
    sending_blocks_search_placeholder: "Adreslerde ara",
    sending_blocks_empty: "Henüz takma adınız veya alan adı adresiniz yok.",
    sending_blocks_sending_allowed: "Gönderime izin var",
    sending_blocks_toggle_label: "{{ email }} adresinden göndermeye izin ver",
    sending_blocks_update_failed:
      "Bu adres için gönderme güncellenemedi. Tekrar deneyin.",
    encryption_pq_heading: "Kuantum sonrası koruma",
    encryption_pq_detail:
      "Her iki Aster hesabında da uyumlu anahtarlar olduğunda uygulama, klasik anahtar anlaşmasını ML-KEM-768 ile birleştirir ve HKDF-SHA-256 kullanarak ortak bir gizli anahtar türetir. Bu, iletileri gelecekteki kuantum saldırılarına karşı korumaya yardımcı olur.",
    encryption_pq_compatibility:
      "Standart OpenPGP, Aster dışındaki uyumlu alıcılar için kullanılabilir olmaya devam eder. Kuantum sonrası koruma, uyumlu alıcı anahtarları gerektirir.",
    export_private_key_confirm:
      "Riskleri anlıyorum ve özel anahtarımı güvende tutacağım.",
    ghost_aliases_send_explanation:
      "Birincil adresinizi gizli tutmak için Oluştur ekranında geçici bir gönderme adresi oluşturun.",
    ghost_aliases_receive_explanation:
      "Yanıtlara ve devam eden konuşmalara izin verilir. Yalnızca gelen e-postalar için normal takma adları kullanın.",
    ghost_aliases_policy_explanation:
      "Oluşturduğunuz takma adlardan siz sorumlusunuz. Aster, kötüye kullanımı inceleyebilir ve hesapları koşullarına göre kısıtlayabilir.",
    sending_blocks_primary_always_enabled:
      "Birincil adresiniz için gönderme her zaman etkindir.",
    sending_blocks_primary_label: "Birincil adres",
    sending_blocks_all_disabled:
      "Gönderme tüm adresler için kapalı, bu yüzden posta gönderemezsiniz. Posta göndermek için en az bir adres için göndermeyi açın.",
    alias_tab_preferences: "Tercihler",
    alias_search_placeholder: "Rumuzlarda ara...",
    alias_filter_all: "Tümü",
    alias_filter_enabled: "Etkin",
    alias_filter_disabled: "Devre dışı",
    alias_filter_hidden: "Gizli",
    alias_sort_label: "Sırala",
    alias_sort_newest: "Önce en yeni",
    alias_sort_oldest: "Önce en eski",
    alias_sort_az: "Adres A–Z",
    alias_sort_za: "Adres Z–A",
    alias_sort_recent: "Son alınan",
    alias_last_received: "Son alınma: {{time}}",
    alias_never_received: "Henüz e-posta alınmadı",
    alias_bulk_edit: "Toplu düzenle",
    alias_bulk_selected: "{{count}} seçildi",
    alias_bulk_enable: "Etkinleştir",
    alias_bulk_disable: "Devre dışı bırak",
    alias_bulk_delete: "Sil",
    alias_bulk_select_all: "Tümünü seç",
    alias_format_words: "Kelimeler",
    alias_format_uuid: "UUID",
    alias_directory_separator: "Ayırıcı",
    alias_export_csv: "CSV Dışa Aktar",
    alias_export_title: "Takma adları dışa aktar",
    alias_export_description:
      "Nelerin dahil edileceğini seçin. Dosya tarayıcınızda oluşturulur ve sunucularımıza asla gönderilmez.",
    alias_export_format_csv: "CSV (elektronik tablo)",
    alias_export_format_json: "JSON",
    alias_export_confirm_description: "Neyi indireceğinizi kontrol edin.",
    alias_export_source_aliases: "Takma adlar",
    alias_export_source_domain_addresses: "Özel alan adı adresleri",
    alias_export_source_directories: "Dizinler",
    alias_export_source_ghost: "Ghost takma adlar",
    alias_export_source_count: "{{count}} kayıt",
    alias_export_source_count_one: "{{count}} kayıt",
    alias_export_choose_columns: "Sütunları seçin ({{count}} seçili)",
    alias_export_hide_columns: "Sütunları gizle",
    alias_export_include_label: "Dahil et",
    alias_export_columns_button: "Sütunlar",
    alias_export_format_label: "Dosya bicimi",
    alias_export_column_address: "Adres",
    alias_export_column_display_name: "Görünen ad",
    alias_export_column_note: "Not",
    alias_export_column_websites: "Web siteleri",
    alias_export_column_enabled: "Etkin",
    alias_export_column_created_at: "Oluşturuldu",
    alias_export_column_directory: "Dizin",
    alias_export_column_domain: "Alan adi",
    alias_export_column_auto_create: "Otomatik oluştur",
    alias_export_column_color: "Renk",
    alias_export_column_expires_at: "Sona eriyor",
    alias_export_warning_title: "Bu dosya şifreli değil",
    alias_export_warning_body:
      "Dosyayı açan herkes içindeki tüm takma adları, notları ve web sitelerini okuyabilir. Parola yöneticinizde veya şifreli bir diskte saklayın.",
    alias_export_summary: "{{files}} içinde {{count}} kayıt.",
    alias_export_download: "Indir",
    alias_export_incomplete:
      "{{total}} takma addan yalnızca {{loaded}} tanesi yüklendi. Yedeğin eksiksiz olması için takma adları yeniden yükleyip tekrar deneyin.",
    alias_export_undecryptable:
      "{{count}} takma ad çözülemedi ve dahil edilmedi.",
    alias_export_undecryptable_one:
      "{{count}} takma ad çözülemedi ve dahil edilmedi.",
    alias_export_undecryptable_ghost:
      "{{count}} ghost takma ad çözülemedi ve dahil edilmedi.",
    alias_export_undecryptable_ghost_one:
      "{{count}} ghost takma ad çözülemedi ve dahil edilmedi.",
    alias_export_load_failed: "Dizinler veya hayalet takma adlar yüklenemedi.",
    alias_export_failed:
      "Takma adlarınız dışa aktarılamadı. Hiçbir şey indirilmedi.",
    alias_import_csv: "Rumuzları İçe Aktar",
    alias_import_progress: "{{total}} rumuzdan {{current}} içe aktarılıyor...",
    alias_import_done: "{{count}} rumuz içe aktarıldı.",
    alias_import_done_one: "{{count}} rumuz içe aktarıldı.",
    alias_import_skipped: "{{skipped}} atlandı (desteklenmeyen alan adı).",
    alias_import_title: "Rumuzları İçe Aktar",
    alias_import_drop_hint:
      "Bir CSV, düz metin listesi veya JSON dışa aktarımını buraya bırakın ya da bir dosya seçin",
    alias_import_choose_file: "Dosya seç",
    alias_import_preview_title: "Önizleme",
    alias_import_will_import: "İçe aktarılacak",
    alias_import_already_exists: "Zaten mevcut",
    alias_import_unsupported_domain: "Desteklenmeyen alan adı",
    alias_import_skip_existing: "Mevcut olanları atla",
    alias_import_update_existing: "Devre dışıysa yeniden etkinleştir",
    alias_import_confirm: "{{count}} rumuzu içe aktar",
    alias_import_confirm_one: "{{count}} rumuzu içe aktar",
    alias_import_summary_created: "{{count}} içe aktarıldı",
    alias_import_summary_re_enabled: "{{count}} yeniden etkinleştirildi",
    alias_import_summary_skipped: "{{count}} zaten mevcuttu",
    alias_import_summary_invalid: "{{count}} geçersiz",
    alias_import_summary_unselected: "{{count}} seçilmedi",
    alias_import_summary_failed: "{{count}} başarısız",
    alias_import_failed_hint:
      "Bir adres zaten kullanılıyorsa (başka bir Aster Mail hesabı dahil), daha önce kullanıldıysa veya planınızın takma ad sınırına ulaştıysanız içe aktarılamaz.",
    alias_import_error_no_aliases:
      "Bu dosyada içe aktarılabilir rumuz bulunamadı.",
    alias_import_protonpass_encrypted_error:
      "Bu Proton Pass dışa aktarımı şifrelenmiş. Proton Pass'te 'Şifrelemeden dışa aktar' seçeneğini kullanın, ardından yeniden içe aktarın.",
    alias_import_target_domain: "Şuraya aktar",
    alias_import_invalid: "Geçersiz",
    alias_import_col_address: "Adres",
    alias_import_col_status: "Durum",
    alias_pref_section: "Tercihler",
    alias_pref_default_domain: "Varsayılan alan adı",
    alias_pref_default_domain_desc:
      "Yeni rumuzlar oluşturulurken kullanılan alan adı.",
    alias_pref_sender_format: "Gönderen görünüm biçimi",
    alias_pref_sender_format_desc:
      "Posta rumuzunuza yönlendirildiğinde gönderen adlarının nasıl görüneceği.",
    alias_pref_sender_via: "Ad, e-posta aracılığıyla",
    alias_pref_sender_at: "Ad - alan adındaki e-posta",
    alias_pref_readable_reverse: "Ters rumuzlara göndereni dahil et",
    alias_pref_readable_reverse_desc:
      "Yeni ters rumuzlar, kimin e-posta gönderdiğini bir bakışta anlayabilmeniz için gönderenin adresini kullanır.",
    alias_pref_always_expand: "Rumuz ayrıntılarını her zaman göster",
    alias_pref_always_expand_desc:
      "Tam rumuz ayarları panelini dişli simgesinin arkasına gizlemek yerine varsayılan olarak gösterin.",
    alias_pref_unsubscribe_action: "Abonelikten çık düğmesi eylemi",
    alias_pref_unsubscribe_action_desc:
      "Yönlendirilen bir e-postada abonelikten çık düğmesine tıkladığınızda ne olacağı.",
    alias_pref_unsubscribe_preserve: "Orijinal politikayı kullan",
    alias_pref_unsubscribe_disable_alias: "Rumuzu devre dışı bırak",
    alias_pref_unsubscribe_block_contact: "Göndereni engelle",
    alias_pref_disabled_response: "Engellenen postaya yanıt",
    alias_pref_disabled_response_desc:
      "Engellediğiniz bir gönderen size e-posta gönderdiğinde veya biri devre dışı bir rumuza ya da adrese yazdığında ne olacağı.",
    alias_pref_disabled_ignore: "Sessizce yok say",
    alias_pref_disabled_reject: "Reddet (geri döndür)",
    alias_pref_delete_action: "Bir rumuz silinirken",
    alias_pref_delete_action_desc:
      "Silinen rumuzların çöpe mi gideceğini (30 gün boyunca kurtarılabilir) yoksa hemen mi kaldırılacağını seçin.",
    alias_pref_sender_format_info:
      "Gönderenin adının iletilen e-postalarda nasıl göründüğü.",
    alias_pref_readable_reverse_info:
      "Açıkken, ters rumuz adresleri gönderenin e-postasını içerir, böylece kimin yazdığını bir bakışta anlarsınız.",
    alias_pref_always_expand_info:
      "Her rumuzun tam ayar panelini dişli simgesinin arkasına gizlemek yerine otomatik olarak gösterir.",
    alias_pref_unsubscribe_action_info:
      "İletilen bir e-postada abonelikten çık düğmesine tıkladığınızda ne olacağı.",
    alias_pref_disabled_response_info:
      "Yok saymayı seçerseniz gönderene hiçbir şey bildirilmez. Engellenen bir göndericinin postası, Spam'e taşınmak gibi engelleme ayarınıza göre işlenir ve devre dışı bir rumuza ya da adrese gelen posta silinir. Reddetmeyi seçerseniz posta reddedilir ve gönderen, postanın teslim edilmediğine dair bir bildirim alır.",
    alias_pref_delete_action_info:
      "Çöpe taşımak silinen rumuzları 30 gün boyunca kurtarılabilir tutar. Hemen sil onları kalıcı olarak kaldırır.",
    alias_pref_delete_trash: "Çöpe taşı",
    alias_pref_delete_immediate: "Hemen sil",
    alias_activity_title: "Etkinlik (son 14 gün)",
    alias_activity_received: "{{count}} alındı",
    alias_activity_forwarded: "{{count}} yönlendirildi",
    alias_activity_blocked: "{{count}} engellendi",
    alias_activity_empty: "Henüz etkinlik yok",
    alias_transfer: "Rumuzu devret",
    alias_transfer_title: "Rumuzu Devret",
    alias_transfer_warning:
      "Devredildikten sonra bu rumuza artık erişiminiz olmayacak.",
    alias_transfer_recipient_label: "Alıcı e-postası",
    alias_transfer_recipient_placeholder: "kullanici@astermail.org",
    alias_transfer_confirm: "Devret",
    alias_transfer_success: "Rumuz devredildi.",
    low_network_mode_section_title: "Performans",
    low_network_mode_label: "Düşük Ağ Modu",
    low_network_mode_description:
      "Profil fotoğraflarını, favicon'ları, harici görselleri ve e-posta ön yüklemesini atlar ve tüm e-postaları düz metin olarak gösterir. Yavaş veya sınırlı bağlantılarda kullanışlıdır.",
    low_network_mode_active_banner: "Düşük Ağ Modu etkin",
    info_saved_images_title: "Kaydedilen görseller nedir?",
    info_saved_images_description:
      "Bir iletiyi açtığınızda Aster, görsellerinin şifreli bir kopyasını bu cihazda saklar; böylece iletiyi yeniden açmak gönderene bağlanmaz. Temizlemek bu cihazda yer açar ve hiçbir e-postayı silmez. Görseller, onları içeren bir iletiyi bir sonraki açışınızda yeniden indirilir.",
    info_low_network_mode_title: "Düşük Ağ Modu ne işe yarar?",
    info_low_network_mode_description:
      "Aster'i yavaş veya sınırlı bağlantılarda kullanılabilir tutmak için gerekli olmayan tüm ağ isteklerini engeller. Profil fotoğraflarını, gönderen logolarını, alan adı favicon'larını, e-postalardaki harici görselleri, e-posta ön yüklemesini, özel yazı tiplerini, ek önizlemelerini ve bildirim seslerini kapatır. Tüm e-postalar düz metin olarak gösterilir ve e-posta dizileri 4 mesajla sınırlandırılır. Bu mod, 2G veya Veri Tasarrufu bağlantılarında otomatik olarak açılır. URL'ye ?low_bandwidth=1 ekleyerek de açabilirsiniz.",
    fam_org_tab_overview: "Genel Bakış",
    fam_org_tab_members: "Üyeler",
    fam_org_tab_groups: "Gruplar",
    fam_org_tab_activity: "Etkinlik",
    fam_org_tab_filters: "Filtreler",
    fam_org_tab_domains: "Alan Adları",
    fam_org_tab_security: "Güvenlik",
    fam_org_tab_retention: "Veri saklama",
    fam_org_groups_name_placeholder: "Grup adı",
    fam_org_groups_prefix_placeholder: "Ön ek",
    fam_org_groups_domain_placeholder: "Alan adı seç",
    fam_org_groups_create: "Oluştur",
    fam_org_groups_info_title: "Kuruluş grupları",
    fam_org_groups_info_desc:
      "Bir grup, birkaç üyeyi tek bir paylaşılan adres altında bir araya getirir. Grubun adresine gönderilen e-postalar gruptaki her üyeye iletilir. Bu, family@ veya parents@ gibi paylaşılan gelen kutuları için uygundur. E-posta ön eki isteğe bağlıdır.",
    fam_org_groups_prefix_hint:
      "Grup e-posta adresi atamak için bir ön ek yazın",
    fam_org_groups_address_preview: "Grup adresi: ",
    fam_org_groups_address_in_use:
      "Bu adres zaten bir takma ad veya başka bir grup tarafından kullanılıyor",
    fam_org_groups_empty_title: "Henüz grup yok",
    fam_org_groups_empty_desc:
      "Birden fazla aile üyesine aynı anda e-posta yönlendirmek için bir grup oluşturun.",
    fam_org_groups_has_email_title: "E-posta adresi var",
    fam_org_member_groups_empty_title: "Henüz grup yok",
    fam_org_member_groups_empty_desc: "Henüz hiçbir gruba eklenmemişsiniz.",
    fam_org_groups_default_domain: "@your-domain.com",
    fam_org_groups_delete: "Grubu sil",
    fam_org_groups_no_members: "Üye yok.",
    fam_org_groups_add_someone: "Birini ekle",
    fam_org_groups_remove: "Kaldır",
    fam_org_groups_remove_from_group: "Gruptan çıkar",
    fam_org_groups_select_member: "Üye seç...",
    fam_org_groups_add: "Ekle",
    fam_org_groups_cancel: "İptal",
    fam_org_groups_add_member: "Üye ekle",
    fam_org_groups_delete_title: "Grup silinsin mi?",
    fam_org_groups_delete_body:
      "Bu işlem grubu kalıcı olarak siler ve tüm üyelerini çıkarır. Bu işlem geri alınamaz.",
    fam_org_groups_delete_confirm: "Grubu sil",
    fam_org_groups_created: "Grup oluşturuldu",
    fam_org_groups_deleted: "Grup silindi",
    fam_org_groups_member_added: "Üye eklendi",
    fam_org_groups_member_removed: "Üye çıkarıldı",
    fam_org_groups_load_failed: "Gruplar yüklenemedi",
    fam_org_groups_members_load_failed: "Üyeler yüklenemedi",
    fam_org_groups_create_failed: "Grup oluşturulamadı",
    fam_org_groups_delete_failed: "Grup silinemedi",
    fam_org_groups_remove_failed: "Üye çıkarılamadı",
    fam_org_groups_add_failed: "Üye eklenemedi",
    fam_org_groups_search_placeholder: "Üye ara...",
    fam_org_groups_no_available: "Eklenecek uygun üye yok",
    fam_org_event_member_joined: "Üye katıldı",
    fam_org_event_member_removed: "Üye çıkarıldı",
    fam_org_event_member_left: "Üye ayrıldı",
    fam_org_event_admin_transferred: "Yöneticilik devredildi",
    fam_org_event_group_created: "Grup oluşturuldu",
    fam_org_event_group_deleted: "Grup silindi",
    fam_org_event_filter_created: "Filtre oluşturuldu",
    fam_org_event_domain_shared: "Alan adı paylaşıldı",
    fam_org_event_retention_updated: "Saklama güncellendi",
    fam_org_event_security_policy_updated: "Güvenlik güncellendi",
    fam_org_event_invite_sent: "Davet gönderildi",
    fam_org_event_invite_revoked: "Davet iptal edildi",
    fam_org_event_storage_updated: "Depolama güncellendi",
    fam_org_event_security_notify_sent: "2FA hatırlatması gönderildi",
    fam_org_activity_someone: "Birisi",
    fam_org_activity_member_joined: "{{target}} aileye katıldı",
    fam_org_activity_member_joined_generic: "Bir üye katıldı",
    fam_org_activity_member_removed: "{{actor}}, {{target}} kişisini çıkardı",
    fam_org_activity_member_removed_generic: "{{actor}} bir üyeyi çıkardı",
    fam_org_activity_member_left: "{{target}} aileden ayrıldı",
    fam_org_activity_member_left_generic: "Bir üye ayrıldı",
    fam_org_activity_admin_transferred:
      "{{actor}}, yöneticiliği {{target}} kişisine devretti",
    fam_org_activity_admin_transferred_generic:
      "{{actor}} yöneticiliği devretti",
    fam_org_activity_group_created: "{{actor}} bir grup oluşturdu",
    fam_org_activity_group_deleted: "{{actor}} bir grubu sildi",
    fam_org_activity_filter_created: "{{actor}} bir filtre oluşturdu",
    fam_org_activity_domain_shared:
      "{{actor}}, {{target}} ile bir alan adı paylaştı",
    fam_org_activity_domain_shared_generic: "{{actor}} bir alan adı paylaştı",
    fam_org_activity_retention_updated:
      "{{actor}} saklama politikasını güncelledi",
    fam_org_activity_security_policy_updated:
      "{{actor}} güvenlik politikasını güncelledi",
    fam_org_activity_security_notify_sent:
      "{{actor}} üyelere 2FA hatırlatması gönderdi",
    fam_org_activity_invite_sent: "{{actor}}, {{target}} kişisini davet etti",
    fam_org_activity_invite_sent_generic: "{{actor}} bir davet gönderdi",
    fam_org_activity_invite_revoked:
      "{{actor}}, {{target}} için daveti iptal etti",
    fam_org_activity_invite_revoked_generic: "{{actor}} bir daveti iptal etti",
    fam_org_activity_storage_updated:
      "{{actor}}, {{target}} için depolamayı güncelledi",
    fam_org_activity_storage_updated_generic: "{{actor}} depolamayı güncelledi",
    fam_org_activity_events: "{{count}} etkinlik",
    fam_org_activity_events_plural: "{{count}} etkinlik",
    fam_org_activity_search_placeholder: "Aktivite ara...",
    fam_org_activity_all_events: "Tüm etkinlikler",
    fam_org_activity_empty_title: "Henüz etkinlik yok",
    fam_org_activity_empty_desc:
      "Üye katılımları, güvenlik değişiklikleri ve yönetim işlemleri burada görünecek.",
    fam_org_activity_cat_member_joins: "Üye katılımları",
    fam_org_activity_cat_security_changes: "Güvenlik değişiklikleri",
    fam_org_activity_cat_filter_updates: "Filtre güncellemeleri",
    fam_org_activity_cat_domain_sharing: "Alan adı paylaşımı",
    fam_org_activity_cat_storage_changes: "Depolama değişiklikleri",
    fam_org_activity_cat_invite_activity: "Davet etkinliği",
    fam_org_activity_load_more: "Daha fazla yükle",
    fam_org_activity_load_failed: "Etkinlik yüklenemedi",
    fam_org_filter_field_from: "Gönderen",
    fam_org_filter_field_to: "Alıcı",
    fam_org_filter_field_domain: "Alan adı",
    fam_org_filter_field_subject: "Konu",
    fam_org_filter_field_ip: "Gönderen IP",
    fam_org_filter_action_trash: "Çöpe Taşı",
    fam_org_filter_action_block: "Engelle",
    fam_org_filter_action_archive: "Arşivle",
    fam_org_filter_action_tag: "Etiketle",
    fam_org_filter_action_redirect: "Yönlendir",
    fam_org_filter_disable: "Filtreyi devre dışı bırak",
    fam_org_filter_enable: "Filtreyi etkinleştir",
    fam_org_filter_delete: "Filtreyi sil",
    fam_org_filters_heading: "Kuruluş geneli filtreler",
    fam_org_filters_info_title: "Kuruluş geneli filtreler",
    fam_org_filters_info_desc:
      "Ailenizin gelen postaları için kurallar. Aster Mail bu kuralları kaydeder ancak iletilere uygulamaz.",
    fam_org_filters_new: "Yeni filtre",
    fam_org_filters_subtitle:
      "Aster Mail bu filtreleri kaydeder ancak iletilere uygulamaz.",
    fam_org_filters_modal_title: "Yeni kuruluş geneli filtre",
    fam_org_filters_modal_desc:
      "Aster Mail bu filtreyi kaydeder ancak iletilere uygulamaz.",
    fam_org_filters_name_label: "Filtre adı",
    fam_org_filters_name_placeholder: "örn. Spam alan adını engelle",
    fam_org_filters_condition_label: "Koşul",
    fam_org_filters_condition_info_title: "Koşul",
    fam_org_filters_condition_info_desc:
      "Gelen bir e-postanın hangi bölümünün eşleştirileceğini (gönderen, alıcı, konu, alan adı veya gönderen IP) ve aranacak değeri seçin. Aster Mail bu filtreyi kaydeder ancak iletilere uygulamaz.",
    fam_org_filters_field_from_option: "Gönderen (from)",
    fam_org_filters_field_to_option: "Alıcı (to)",
    fam_org_filters_field_domain_option: "Alan adı",
    fam_org_filters_field_subject_option: "Konu",
    fam_org_filters_field_ip_option: "Gönderen IP",
    fam_org_filters_value_placeholder: "değer, alan adı, anahtar kelime...",
    fam_org_filters_action_label: "İşlem",
    fam_org_filters_action_info_title: "İşlem",
    fam_org_filters_action_info_desc:
      "Koşulla eşleşen postalarla ne yapılacağı: Çöpe taşıma, göndericiyi engelleme, arşivleme, etiketleme veya başka bir adrese yönlendirme. Aster Mail bu filtreyi kaydeder ancak iletilere uygulamaz.",
    fam_org_filters_action_trash_option: "Çöpe Taşı",
    fam_org_filters_action_block_option: "Göndericiyi engelle",
    fam_org_filters_action_archive_option: "Arşivle",
    fam_org_filters_action_tag_option: "Etiketle",
    fam_org_filters_action_redirect_option: "Yönlendir",
    fam_org_filters_cancel: "İptal",
    fam_org_filters_create: "Filtre oluştur",
    fam_org_filters_empty_title: "Kuruluş geneli filtre yok",
    fam_org_filters_empty_desc:
      "Aile planınız için kaydettiğiniz filtreler burada görünür.",
    fam_org_filters_created: "Filtre oluşturuldu",
    fam_org_filters_deleted: "Filtre silindi",
    fam_org_filters_load_failed: "Filtreler yüklenemedi",
    fam_org_filters_create_failed: "Filtre oluşturulamadı",
    fam_org_filters_update_failed: "Filtre güncellenemedi",
    fam_org_filters_delete_failed: "Filtre silinemedi",
    fam_org_domains_subtitle:
      "Aile üyelerinin üzerinde takma ad oluşturabilmesi için özel alan adlarını paylaşın.",
    fam_org_domains_loading: "Yükleniyor...",
    fam_org_domains_empty_title: "Bu ailede özel alan adı yok",
    fam_org_domains_empty_desc:
      "Özel alan adları, aile üyelerinin kendi @yourdomain.com adreslerinden göndermesini sağlar.",
    fam_org_domains_add_domain: "Alan adı ekle",
    fam_org_domains_verified: "Doğrulandı",
    fam_org_domains_unverified: "Doğrulanmadı",
    fam_org_domains_owned_by: "Sahibi: {{name}}",
    fam_org_domains_share: "Paylaş",
    fam_org_domains_share_enabled_title: "Üyelerle paylaş",
    fam_org_domains_share_disabled_title:
      "Paylaşımı etkinleştirmek için önce DKIM doğrulayın",
    fam_org_domains_add_member_placeholder: "Üye ekle...",
    fam_org_domains_add_btn: "Ekle",
    fam_org_domains_done: "Bitti",
    fam_org_domains_shared_with: "Şu anda paylaşıldığı kişiler",
    fam_org_domains_revoke: "İptal et",
    fam_org_domains_shared: "Alan adı paylaşıldı",
    fam_org_domains_revoked: "Alan adı paylaşımı iptal edildi",
    fam_org_domains_share_failed: "Alan adı paylaşılamadı",
    fam_org_domains_revoke_failed: "Alan adı paylaşımı iptal edilemedi",
    fam_org_domains_load_failed: "Alan adları yüklenemedi",
    fam_org_2fa_banner: "{{count}} üye iki adımlı doğrulamayı etkinleştirmedi",
    fam_org_2fa_banner_plural: "{{count}} üye 2FA'yı etkinleştirmedi",
    fam_org_2fa_send_reminder: "Hatırlatma gönder",
    fam_org_2fa_sending: "Gönderiliyor...",
    fam_org_2fa_reminder_sent: "Hatırlatma gönderildi",
    fam_org_2fa_reminder_sent_toast: "{{count}} üyeye hatırlatma gönderildi",
    fam_org_2fa_reminder_sent_toast_one:
      "{{count}} üyeye hatırlatma gönderildi",
    fam_org_2fa_reminder_rate_limited:
      "Kısa süre önce zaten bir hatırlatma gönderildi. 24 saat içinde bir tane daha gönderebilirsiniz.",
    fam_org_2fa_reminder_failed: "Hatırlatma gönderilemedi",
    fam_org_2fa_dismiss: "Kapat",
    fam_org_2fa_summary: "{{total}} üyenin {{withCount}} tanesinde 2FA etkin",
    fam_org_sec_require_2fa: "İki faktörlü kimlik doğrulamayı zorunlu kıl",
    fam_org_sec_require_2fa_desc:
      "Tüm üyeler hesaplarına erişmek için 2FA'yı etkinleştirmelidir",
    fam_org_sec_require_2fa_info_title:
      "İki faktörlü kimlik doğrulamayı zorunlu kıl",
    fam_org_sec_require_2fa_info_desc:
      "Üyelerden iki faktörlü kimlik doğrulamayı kurmaları istenir ve bunu yapana kadar posta kutularına erişemezler. Her aile planı için kesinlikle önerilir.",
    fam_org_sec_active: "Etkin",
    fam_org_sec_grace: "Yeni üyeler için ek süre",
    fam_org_sec_grace_desc:
      "Katıldıktan sonra 2FA'nın zorunlu hale gelmesinden önceki gün sayısı",
    fam_org_sec_grace_info_title: "Yeni üyeler için ek süre",
    fam_org_sec_grace_info_desc:
      "Yeni katılan bir üyenin 2FA zorunlu hale gelmeden önce hesabını kaç gün kullanabileceği. Katılımda hemen zorunlu kılmak için 0 olarak ayarlayın.",
    fam_org_sec_days: "gün",
    fam_org_sec_max_sessions: "Üye başına maksimum etkin oturum",
    fam_org_sec_max_sessions_desc:
      "Aynı anda açık cihaz oturumlarını sınırlayın. Sınır olmaması için boş bırakın.",
    fam_org_sec_max_sessions_info_title: "Üye başına maksimum etkin oturum",
    fam_org_sec_max_sessions_info_desc:
      "Bir üyenin aynı anda oturum açabileceği maksimum cihaz veya tarayıcı sayısı. Sınır aşıldığında en eski oturum kapatılır.",
    fam_org_sec_no_limit: "Sınır yok",
    fam_org_sec_sessions: "oturum",
    fam_org_sec_auto_signout: "Şu süre sonra otomatik oturum kapat",
    fam_org_sec_auto_signout_desc:
      "Üyeleri N saat hareketsizlikten sonra oturumdan çıkar.",
    fam_org_sec_auto_signout_info_title: "Şu süre sonra otomatik oturum kapat",
    fam_org_sec_auto_signout_info_desc:
      "Üyelerin oturumunu bu kadar saat etkinlik olmadığında otomatik olarak kapatır, böylece yeniden oturum açmaları gerekir. Hiç zaman aşımı olmaması için boş bırakın.",
    fam_org_sec_never: "Asla",
    fam_org_sec_hours: "saat",
    fam_org_sec_saving: "Kaydediliyor...",
    fam_org_sec_loading: "Yükleniyor...",
    fam_org_sec_compliance: "Üye uyumluluğu",
    fam_org_sec_2fa_badge: "2FA",
    fam_org_sec_no_2fa_badge: "2FA Yok",
    fam_org_sec_imap_badge: "IMAP",
    fam_org_sec_session_count: "{{count}} etkin oturum",
    fam_org_sec_session_count_plural: "{{count}} etkin oturum",
    fam_org_sec_no_sessions: "Etkin oturum yok",
    fam_org_sec_last_seen: "son görülme {{time}}",
    fam_org_sec_never_signed_in: "Hiç oturum açmadı",
    fam_org_sec_load_failed: "Güvenlik ayarları yüklenemedi",
    fam_org_sec_save_failed: "Değişiklikler kaydedilemedi",
    fam_org_ret_intro:
      'Postaların kalıcı olarak silinmeden önce Çöp ve Önemsiz klasörlerinde kaç gün kalacağını ayarlayın. Bir alanı boş bırakırsanız aile planı sınır koymaz. Sınırlar yalnızca "Tüm üyelerde zorunlu kıl" açık olduğunda geçerlidir.',
    fam_org_ret_loading: "Yükleniyor...",
    fam_org_ret_trash: "Çöp",
    fam_org_ret_trash_hint: "Çöpteki postayı otomatik sil",
    fam_org_ret_trash_info:
      "Mesajlar, Çöp Kutusu'na taşındıktan bu kadar gün sonra kalıcı olarak silinir.",
    fam_org_ret_spam: "Önemsiz",
    fam_org_ret_spam_hint: "Spam'i otomatik sil (varsayılan 30 gün)",
    fam_org_ret_spam_info:
      "Spam'deki mesajlar bu kadar gün sonra temizlenir. Çoğu sağlayıcı varsayılan olarak 30 gün kullanır.",
    fam_org_ret_sent: "Gönderilmiş",
    fam_org_ret_sent_hint: "Kaydedilir ancak uygulanmaz",
    fam_org_ret_sent_info:
      "Aster Mail bu sınırı kaydeder ancak bu nedenle gönderilmiş postaları silmez.",
    fam_org_ret_all_mail: "Tüm Posta",
    fam_org_ret_all_mail_hint: "Kaydedilir ancak uygulanmaz",
    fam_org_ret_all_mail_info:
      "Aster Mail bu sınırı kaydeder ancak bu nedenle hiçbir postayı silmez.",
    fam_org_ret_off: "Kapalı",
    fam_org_ret_days: "gün",
    fam_org_ret_enforce: "Tüm üyelerde zorunlu kıl",
    fam_org_ret_enforce_info_title: "Tüm üyelerde zorunlu kıl",
    fam_org_ret_enforce_info_desc:
      "Bu ayar açıkken Çöp ve Önemsiz sınırları hesabınız için geçerlidir ve Aster Mail üyelerden bunları kabul etmelerini ister. Sınırlar, bir üye kabul ettikten 7 gün sonra başlar. Kapalıyken Aster Mail sınırları kaydeder ancak hiçbir hesaba uygulamaz.",
    fam_org_ret_enforce_on_desc:
      "Açık. Çöp ve Önemsiz sınırları hesabınız ve bunları kabul eden üyeler için geçerlidir.",
    fam_org_ret_enforce_off_desc:
      "Kapalı. Aster Mail bu sınırları kaydeder ancak hiçbir hesaba uygulamaz.",
    fam_org_ret_saving: "Kaydediliyor...",
    fam_org_ret_confirm_title: "Saklama tüm üyelerde zorunlu kılınsın mı?",
    fam_org_ret_confirm_body:
      "Çöp ve Önemsiz klasörlerinde bu sınırlardan daha eski olan postalar hesabınızdan kalıcı olarak silinir. Biri aile planınıza katıldığında Aster Mail bu kişiden sınırları kabul etmesini ister ve sınırlar 7 gün sonra onun hesabında başlar. Silinen postaları kurtaramazsınız.",
    fam_org_ret_confirm_cancel: "İptal",
    fam_org_ret_confirm_action: "Tüm üyelerde zorunlu kıl",
    fam_org_ret_load_failed: "Saklama ayarları yüklenemedi",
    fam_org_ret_save_failed: "Değişiklikler kaydedilemedi",
    controlled_by_family_admin: "Aile yöneticisi tarafından kontrol ediliyor",
    fam_consent_title: "Üye onayı gerekli",
    fam_consent_body:
      "Bu değişiklik aile planınızın tamamı içindir. {{count}} üyeye onay isteği gönderilecek. Değişiklik yalnızca tüm üyeler kabul ettiğinde geçerli olacak.",
    fam_consent_cancel: "İptal",
    fam_consent_send: "Onay isteği gönder",
    fam_consent_sent_toast: "Onay isteği tüm üyelere gönderildi",
    fam_consent_send_failed: "Onay isteği gönderilemedi",
    fam_consent_banner:
      "Aile yöneticinizin değişiklikleri onayınızı bekliyor: {{count}}",
    fam_consent_member_title: "Yönetici onay istekleri",
    fam_consent_member_from: "{{name}} tarafından istendi",
    fam_consent_member_accept: "Kabul et",
    fam_consent_member_decline: "Reddet",
    fam_consent_member_accepted_toast: "Değişiklik kabul edildi",
    fam_consent_member_declined_toast: "Değişiklik reddedildi",
    family_rule_join:
      "Bu aile planı, Çöp ve Önemsiz klasörlerindeki eski postaları kalıcı olarak siler. Katılırsanız bu sınırları hesabınız için kabul edersiniz.",
    family_rule_line: "{{name}}: {{value}}",
    family_rule_not_set: "Aile planı bir sınır belirlemedi",
    family_rule_changed:
      "Ailenin silme kuralı değişti. Devam etmeden önce yeni sınırları inceleyin.",
    family_rule_claim_title: "Ailenin silme kuralını inceleyin",
    family_rule_claim_body:
      "Bu aile planı, Çöp ve Önemsiz klasörlerindeki eski postaları kalıcı olarak siler. Devam ederseniz bu sınırları yeni hesabınız için kabul edersiniz.",
    family_rule_claim_accept: "Kabul et ve devam et",
    fam_rule_question_title: "Aile planınızın silme kuralı",
    fam_rule_question_body:
      "Aile yöneticiniz Çöp ve Önemsiz klasörlerindeki postalar için sınırlar belirledi. Kabul ederseniz bu sınırlardan daha eski postalar, kabul etmenizden 7 gün sonra başlayarak hesabınızdan kalıcı olarak silinir. Buna mevcut postalarınız da dahildir.",
    fam_rule_question_earlier:
      "Daha önce kabul ettiğiniz sınırlar, yenilerini kabul etmenizden sonraki 7 gün boyunca geçerli kalır.",
    fam_rule_question_decline:
      "Reddederseniz yalnızca kendi sınırlarınız geçerli olur. Bunlar ailenin sınırlarından kısa olabilir ve bu durumda postalar daha erken silinir.",
    fam_rule_accepted_toast: "Silme kuralı kabul edildi",
    fam_rule_declined_toast:
      "Silme kuralı reddedildi. Kendi sınırlarınız geçerli.",
    fam_rule_wait_title: "Silme kuralı {{date}} tarihinde başlıyor",
    fam_rule_wait_body:
      "Bu sınırları kabul ettiniz. {{date}} tarihinden itibaren Çöp ve Önemsiz klasörlerindeki eski postalar bu kurala göre hesabınızdan kalıcı olarak silinir.",
    fam_rule_wait_note:
      "İptal ederseniz bu kural başlamaz ve bugün hesabınız için geçerli olan sınırlar yürürlükte kalır. Bu sınırlar ailenin sınırlarından daha kısa olabilir ve bu durumda postalar daha erken silinir.",
    fam_rule_decline_waiting:
      "Reddederseniz daha önce kabul ettiğiniz kural başlamaz ve bugün hesabınız için geçerli olan sınırlar yürürlükte kalır. Bu sınırlar ailenin sınırlarından daha kısa olabilir ve bu durumda postalar daha erken silinir.",
    fam_rule_wait_cancel: "Kuralı iptal et",
    fam_rule_canceled_toast: "Silme kuralı iptal edildi",
    fam_rule_decline_keeps:
      "Reddederseniz daha önce kabul ettiğiniz sınırlar geçerli kalır.",
    fam_rule_decline_legacy:
      "Hesabınız zaten aile planının sınırlarına uyuyor. Reddederseniz bunun yerine kendi sınırlarınız geçerli olur. Bunlar ailenin sınırlarından daha kısa olabilir ve bu durumda postalar daha erken silinir.",
    fam_rule_declined_earlier_toast:
      "Silme kuralı reddedildi. Daha önce kabul ettiğiniz sınırlar geçerli kalır.",
    fam_consent_retention_warning:
      "Bu değişiklik uygulanırsa Çöp ve Önemsiz klasörlerinde yeni sınırlardan daha eski olan postalar, mevcut postalarınız dahil, hesabınızdan kalıcı olarak silinir. Silme işlemi, değişiklik uygulandıktan 7 gün sonra başlar.",
    fam_consent_retention_binds:
      "Bu değişiklik uygulanırsa ailenin Çöp ve Önemsiz sınırları, bunları daha önce reddetmiş olsanız bile sizin için geçerli olur. Bu sınırlardan daha eski olan postalar bu durumda hesabınızdan kalıcı olarak silinir.",
    fam_consent_not_enforced:
      "{{name}}: Bu ayar kaydedilir ancak Aster Mail tarafından zorunlu kılınmaz.",
    fam_consent_filter_not_enforced:
      "Bu filtre kaydedilir ancak Aster Mail bunu gelen postalara uygulamaz.",
    fam_consent_unknown_title: "Aile planınız için istenen değişiklik",
    fam_consent_unreadable:
      "Aster Mail bu değişikliğin ayrıntılarını gösteremiyor, bu yüzden değişikliği kabul edemezsiniz. Reddedebilirsiniz.",
    fam_consent_filter_type: "Tür",
    fam_consent_filter_allow: "İzin ver",
    fam_consent_filter_scope: "Kapsam",
    fam_consent_filter_scope_all: "Ailedeki herkes",
    fam_consent_filter_scope_members: "Yalnızca üyeler",
    fam_consent_answer_failed: "Yanıtınız kaydedilemedi. Tekrar deneyin.",
    fam_consent_change: "{{name}}: önceki {{old}}, yeni {{new}}",
    fam_consent_note: "Yöneticinin notu: {{note}}",
    fam_consent_withdrawn: "Bu istek geri çekildi. Yanıt vermeniz gerekmez.",
    fam_consent_changed: "Bu istek değişti. İnceleyip yeniden yanıtlayın.",
    fam_consent_gone: "Bu istek zaten sonuçlandı veya süresi doldu.",
    fam_consent_imap: "IMAP ve SMTP erişimi",
    fam_consent_forwarding: "Harici adreslere yönlendirmeyi engelle",
    fam_ret_member_answers:
      "Üye yanıtları: {{accepted}} kabul, {{waiting}} bekliyor, {{declined}} ret",
    fam_ret_save_withdraws:
      "Burada bir değişiklik kaydettiğinizde bu sınırlarla ilgili açık onay istekleri geri çekilir.",
    fam_org_event_consent_request_cancelled: "Onay isteği geri çekildi",
    fam_org_activity_consent_request_cancelled:
      "{{actor}} tarafından yapılan bir işlemin ardından bir onay isteği geri çekildi",
    fam_ret_unsaved_consent:
      "Değişiklikler kaydedilmeden önce üye onayı gerektirir",
    fam_ret_request_consent: "Onay iste",
    fam_consent_retention_desc:
      "Tüm üye hesaplarını etkileyen veri saklama politikasını güncelle",
    fam_consent_filter_create_desc:
      "Tüm kuruluş üyeleri için bir filtre kuralı ekle",
    fam_consent_filter_enable_desc:
      "Tüm kuruluş üyeleri için bir filtre kuralını etkinleştir",
    fam_consent_security_desc:
      "Tüm üye hesaplarını etkileyen güvenlik politikasını güncelle",
    fam_org_member_storage_updated: "Depolama güncellendi",
    fam_org_member_save: "Kaydet",
    fam_org_member_cancel: "İptal",
    fam_org_member_no_2fa: "2FA Yok",
    fam_org_member_last_seen: "Son görülme {{time}}",
    fam_org_member_pool_remaining: "Havuzda {{count}} GB kaldı",
    fam_org_time_never_seen: "Hiç görülmedi",
    fam_org_time_just_now: "az önce",
    fam_org_time_minutes: "{{count}} dakika önce",
    fam_org_time_hour: "{{count}} saat önce",
    fam_org_time_hours: "{{count}} saat önce",
    fam_org_time_yesterday: "Dün",
    fam_org_time_days: "{{count}} gün önce",
    fam_org_time_month: "{{count}} ay önce",
    fam_org_time_months: "{{count}} ay önce",
    fam_org_time_year: "{{count}} yıl önce",
    fam_org_time_years: "{{count}} yıl önce",
    fam_org_time_today: "bugün",
    fam_org_time_one_day_ago: "1 gün önce",
    fam_org_grace_banner:
      "Aile planınızın süresi {{date}} tarihinde doluyor. Erişimi sürdürmek için planı yenileyin.",
    fam_org_grace_banner_expired:
      "Aile planınızın süresi {{date}} tarihinde doldu. Erişimi geri kazanmak için planı yenileyin.",
    fam_org_grace_banner_soon:
      "Aile planınızın süresi yakında doluyor. Erişimi sürdürmek için planı yenileyin.",
    fam_org_cancelled_banner:
      "Aile planınız iptal edildi. Üyeler erişimini kaybedecek.",
    fam_org_manage_billing: "Faturalandırmayı yönet",
    fam_org_heading: "Aile",
    fam_org_status_active: "Etkin",
    fam_org_status_expiring: "Süresi doluyor",
    fam_org_status_expired: "Süresi doldu",
    fam_org_status_cancelled: "İptal edildi",
    fam_org_members_count:
      "{{max}} yerin {{used}} tanesi kullanıldı, {{count}} kullanılabilir yer",
    fam_org_members_count_plural:
      "{{max}} koltuktan {{used}} tanesi dolu, {{seats}} koltuk uygun",
    fam_seats_breakdown:
      "{{members}} üye, {{invites}} davet, {{reserved}} ayrılmış adres",
    fam_org_setting_up: "Aile planınız ayarlanıyor...",
    fam_org_refresh: "Yenile",
    fam_org_checklist_title: "Aile planınızı kullanmaya başlayın",
    fam_org_checklist_subscribe: "Bir aile planına abone olun",
    fam_org_checklist_invite: "İlk üyenizi davet edin",
    fam_org_checklist_security: "Güvenlik ayarlarını gözden geçirin",
    fam_org_back_to_family: "Aile",
    fam_org_section_people: "Kişiler",
    fam_org_section_controls: "Denetimler",
    fam_org_meter_seats: "Koltuklar",
    fam_org_meter_assigned: "Atanan depolama",
    fam_org_unassigned_value: "{{size}} atanmamış",
    fam_org_you_manage: "Bu planı siz yönetiyorsunuz",
    fam_org_you_are_member: "Bu planın üyesisiniz",
    fam_org_leave_desc: "Hesabınızı bu aile planından kaldırın",
    fam_org_invite_title: "Birini davet et",
    fam_org_row_members_desc: "Kişileri davet edin ve depolamalarını yönetin",
    fam_org_row_kids_desc: "Çocuklar için adres oluşturun",
    fam_org_row_shared_desc:
      "Birden fazla üyenin kullanabildiği posta kutuları",
    fam_org_row_groups_desc: "Birden fazla üyeye teslim eden adresler",
    fam_org_row_filters_desc: "Her üyenin postasına uygulanan kurallar",
    fam_org_row_domains_desc: "Üyelerle paylaşılan özel alan adları",
    fam_org_row_security_desc:
      "İki adımlı doğrulama ve oturum açma gereksinimleri",
    fam_org_row_retention_desc: "Ailenin postalarının ne kadar süre saklandığı",
    fam_org_row_activity_desc: "Aile planındaki son değişiklikler",
    fam_org_n_members: "{{count}} üye",
    fam_org_n_members_one: "{{count}} üye",
    fam_org_n_members_other: "{{count}} üye",
    fam_org_n_invites: "{{count}} davet",
    fam_org_n_invites_one: "{{count}} davet",
    fam_org_n_invites_other: "{{count}} davet",
    fam_org_n_reserved: "{{count}} ayrılmış adres",
    fam_org_n_reserved_one: "{{count}} ayrılmış adres",
    fam_org_n_reserved_other: "{{count}} ayrılmış adres",
    fam_org_assigned_of_total: "{{total}} alanın {{used}} kadarı atandı",
    fam_org_stat_members: "Üyeler",
    fam_org_stat_storage_used: "Kullanılan depolama",
    fam_org_stat_unassigned: "Atanmamış",
    fam_org_stat_seats_available: "{{count}} kullanılabilir yer",
    fam_org_stat_seats_available_plural: "{{count}} koltuk uygun",
    fam_org_stat_pending: "{{count}} beklemede",
    fam_org_stat_of_total: "toplam {{total}} içinden",
    fam_org_preview_more: "+{{count}} daha",
    fam_org_preview_owner: "Sahip",
    fam_org_preview_manage: "Yönet",
    fam_org_summary_security: "Güvenlik",
    fam_org_summary_checking: "Uyumluluk kontrol ediliyor...",
    fam_org_summary_all_2fa: "Tüm üyelerde 2FA var",
    fam_org_summary_partial_2fa:
      "{{total}} üyenin {{compliant}} tanesinde 2FA var",
    fam_org_seats_full_notice:
      "2 koltuğun tamamı kullanılıyor. 6 üyeye kadar için Aile planına yükseltin.",
    fam_org_upgrade: "Yükselt",
    fam_org_manage_billing_plan:
      "Faturalandırmayı ve plan değişikliklerini yönet",
    fam_org_no_members_title: "Henüz üye yok",
    fam_org_no_members_desc: "Bu aile planını paylaşmak için birini davet edin",
    fam_org_members_info_title: "Üyeler",
    fam_org_members_info_desc:
      "Aile planınızdaki herkes. Her üye kendi ayrı, şifreli hesabına sahip olur. Sahip olarak kişileri davet edebilir, her üyenin depolama tahsisini ayarlayabilir, sahipliği devredebilir veya üyeleri çıkarabilirsiniz.",
    fam_org_add_member: "Üye ekle",
    fam_org_gb: "GB",
    fam_org_revoke_link_first: "Önce mevcut bağlantıyı iptal edin",
    fam_org_storage_used_label: "{{size}} kullanıldı",
    fam_org_storage_remaining_label: "{{size}} kaldı",
    fam_org_invite_cancel: "İptal",
    fam_org_invite_allocated: "{{count}} GB tahsis edildi",
    fam_org_invite_sent_ago: "gönderildi {{time}}",
    fam_org_wizard_welcome: "Aile planınıza hoş geldiniz",
    fam_org_wizard_setup_desc: "Aile planı kurulum sihirbazı",
    fam_org_wizard_storage_summary:
      "{{storage}} paylaşılan depolama - {{count}} üyeye kadar",
    fam_org_wizard_feat_members: "Üyeler",
    fam_org_wizard_feat_members_desc:
      "{{count}} kişiye kadar davet edin, üye başına depolama ayarlayın",
    fam_org_wizard_feat_security: "Güvenlik",
    fam_org_wizard_feat_security_desc:
      "2FA'yı zorunlu kılın, oturumları sınırlayın, yönlendirmeyi engelleyin",
    fam_org_wizard_feat_groups: "Gruplar",
    fam_org_wizard_feat_groups_desc:
      "E-postaları aynı anda birden fazla üyeye yönlendirin",
    fam_org_wizard_feat_filters: "Filtreler",
    fam_org_wizard_feat_filters_desc:
      "Kuruluş geneli engelleme, arşivleme ve etiketleme kuralları",
    fam_org_wizard_feat_domains: "Alan Adları",
    fam_org_wizard_feat_domains_desc:
      "Özel alan adlarını üyeler arasında paylaşın",
    fam_org_wizard_feat_retention: "Saklama",
    fam_org_wizard_feat_retention_desc:
      "Çöp, spam ve eski postayı otomatik silin",
    fam_org_wizard_not_now: "Şimdi değil",
    fam_org_wizard_get_started: "Başlayın",
    fam_org_wizard_invite_title: "İlk üyenizi davet edin",
    fam_org_wizard_invite_desc:
      "Katılmak için bir bağlantı içeren bir e-posta alacaklar.",
    fam_org_wizard_member_placeholder: "member@example.com",
    fam_org_wizard_storage_label: "Bu üye için depolama",
    fam_org_wizard_pool_remaining: "Havuzda {{count}} GB kaldı",
    fam_org_wizard_back: "Geri",
    fam_org_wizard_skip: "Şimdilik atla",
    fam_org_wizard_send_invite: "Davet gönder",
    fam_org_wizard_done_title_sent: "Davet gönderildi. Planınızı keşfedin.",
    fam_org_wizard_done_title: "Aile planınızı keşfedin",
    fam_org_wizard_done_desc_sent:
      "{{email}} adresine davet gönderildi. Kabul etmek için 7 günleri var.",
    fam_org_wizard_done_desc:
      "Yukarıdaki sekmelerden yapılandırabileceğiniz her şey burada.",
    fam_org_wizard_invite_sent_to: "{{email}} adresine davet gönderildi",
    fam_org_wizard_grid_security: "Güvenlik",
    fam_org_wizard_grid_security_desc:
      "Tüm üyeler için 2FA'yı zorunlu kılın ve oturum sınırları belirleyin",
    fam_org_wizard_grid_groups: "Gruplar",
    fam_org_wizard_grid_groups_desc:
      "Birden fazla üyeye yönlendiren paylaşılan gelen kutuları oluşturun",
    fam_org_wizard_grid_filters: "Filtreler",
    fam_org_wizard_grid_filters_desc:
      "Göndericileri engelleyin ve tüm üye gelen kutularına kurallar uygulayın",
    fam_org_wizard_grid_domains: "Alan Adları",
    fam_org_wizard_grid_domains_desc:
      "Üyelerin gönderebilmesi için özel bir alan adı paylaşın",
    fam_org_wizard_grid_retention: "Saklama",
    fam_org_wizard_grid_retention_desc:
      "Çöp, spam ve gönderilmiş posta için otomatik silme programları belirleyin",
    fam_org_wizard_grid_activity: "Etkinlik günlüğü",
    fam_org_wizard_grid_activity_desc:
      "Her yönetim işlemini görün: davetler, çıkarmalar, politika değişiklikleri",
    fam_org_wizard_done: "Bitti",
    fam_org_plan_upgraded: "Plan yükseltildi",
    fam_org_invalid_email: "Geçerli bir e-posta adresi girin",
    fam_org_invalid_storage: "En az 1 GB depolama alanı girin",
    fam_org_invite_revoked_toast: "Davet iptal edildi",
    fam_org_member_removed_toast: "Üye çıkarıldı",
    fam_org_admin_transferred_toast: "Yöneticilik devredildi",
    title: "Ayarlar",
    general: "Genel",
    account: "Hesap",
    appearance: "Görünüm",
    security: "Güvenlik",
    security_description: "Gizlilik ve güvenlik tercihleri",
    notifications: "Bildirimler",
    notifications_denied_help:
      "Tarayıcınız bildirimleri engelliyor. Tarayıcınızın site ayarlarından açın.",
    preferences: "Tercihler",
    compose: "Oluştur",
    templates: "Şablonlar",
    feedback: "Geri Bildirim",
    feedback_description: "Nasıl geliştirebileceğimizi bize bildirin",
    language: "Dil",
    language_description: "Tercih ettiğiniz dili seçin",
    theme: "Tema",
    theme_description: "Tercih ettiğiniz renk düzenini seçin",
    theme_light: "Açık",
    theme_dark: "Koyu",
    theme_system: "Sistem",
    color_theme: "Renk teması",
    color_theme_description: "Uygulama için hazır bir renk paleti seçin",
    color_theme_default: "Varsayılan",
    color_theme_purple: "Mor",
    color_theme_green: "Yeşil",
    color_theme_rose: "Gül",
    color_theme_orange: "Turuncu",
    color_theme_teal: "Deniz mavisi",
    color_theme_indigo: "Çivit",
    color_theme_amber: "Kehribar",
    color_theme_cyan: "Camgöbeği",
    color_theme_slate: "Arduvaz",
    color_theme_aster_blue: "Aster Blue",
    color_theme_lime: "Misket Limonu",
    color_theme_fuchsia: "Fuşya",
    custom_theme_title: "Özel tema",
    fonts_title: "Yazı tipleri",
    fonts_description:
      "Uygulamada, postalarınızda ve yazarken gördüğünüz yazı tiplerini seçin",
    fill_all_icons: "Tüm simgeleri doldur",
    fill_all_icons_description: "Uygulamanın tamamında dolu simgeler kullanın.",
    senders_title: "Gönderenler",
    addons_and_payments_title: "Eklentiler ve ödemeler",
    your_referrals_title: "Tavsiyeleriniz",
    name_and_photo_title: "Ad ve fotoğraf",
    reading_messages_title: "Mesajları okuma",
    export_contents_title: "Neler dahil",
    custom_theme_description: "Kendi renk paletinizi oluşturun",
    custom_theme_colors_title: "Tema renkleri",
    custom_theme_color_label: "Temel renk",
    language_format_title: "Dil ve biçim",
    custom_theme_active: "Şu anda uygulanıyor",
    custom_theme_inactive: "Özel temanızı uygulamak için bir renk seçin",
    custom_theme_role_accent: "Vurgu",
    custom_theme_role_accent_hover: "Vurgu (üzerine gelme)",
    custom_theme_role_background: "Arka plan",
    custom_theme_role_background_secondary: "Arka plan (ikincil)",
    custom_theme_role_sidebar: "Kenar çubuğu",
    custom_theme_role_text: "Metin",
    custom_theme_role_text_secondary: "Metin (ikincil)",
    custom_theme_role_border: "Kenarlık",
    custom_theme_reset_role: "Otomatiğe sıfırla",
    custom_theme_reset_all: "Tümünü otomatiğe sıfırla",
    font_choice_title: "Yazı tipi",
    font_choice_description: "Uygulama genelinde kullanılan yazı tipini seçin",
    font_option_default: "Aster varsayılanı",
    font_option_system: "Sistem arayüzü",
    writing_font_title: "Yazma yazı tipi",
    writing_font_description:
      "E-posta yazarken gördüğünüz yazı tipi. Alıcıların gördüğünü değiştirmez.",
    email_font_choice_title: "E-posta yazı tipi",
    email_font_choice_description: "E-postaları okurken kullanılan yazı tipi",
    email_font_option_match_app: "Uygulamayla aynı",
    email_address: "E-posta adresi",
    email_address_description: "Birincil e-posta adresiniz",
    display_name: "Görünen ad",
    display_name_description: "Alıcılara gösterilen ad",
    signature: "İmza",
    signature_description: "E-posta imza ayarları",
    signature_disabled: "Devre dışı",
    signature_enabled: "Etkin",
    signature_custom: "Özel",
    custom_signature: "Özel imza",
    time_zone: "Saat dilimi",
    time_zone_description:
      "Tüm cihazlarınızda e-posta saatlerini göstermek için kullanılan saat dilimi",
    time_zone_auto: "Otomatik (cihaz saat dilimi)",
    time_zone_search_placeholder: "Şehir veya bölge ara",
    time_zone_no_results: "Eşleşen saat dilimi yok",
    time_zone_show_all: "Tüm saat dilimlerini göster",
    date_format: "Tarih biçimi",
    date_format_description: "Tarihlerin nasıl görüntüleneceği",
    calendar_invitations: "Takvim davetleri",
    calendar_invitations_description:
      "Bir davetin takviminize ne zaman ekleneceğini seçin",
    calendar_invitations_when_responding: "Yanıtladığınızda",
    calendar_invitations_on_open: "Daveti açtığınızda",
    week_starts_on: "Haftanın ilk günü",
    week_starts_on_description:
      "Tarih seçicilerde ve Aster Calendar'da haftanın hangi günle başlayacağını seçin",
    density: "Yoğunluk",
    density_description: "Öğeler arasındaki boşluğu ayarlayın",
    density_comfortable: "Rahat",
    density_compact: "Sıkışık",
    auto_save_drafts: "Taslakları otomatik kaydet",
    auto_save_drafts_description: "Oluştururken taslakları otomatik kaydet",
    desktop_notifications: "Masaüstü bildirimleri",
    desktop_notifications_description: "Yeni e-postalar için bildirim al",
    email_notifications: "E-posta bildirimleri",
    email_notifications_description: "E-posta özetleri al",
    sound: "Ses",
    sound_description: "Yeni e-postalar için ses çal",
    two_factor_auth: "İki faktörlü kimlik doğrulama",
    two_factor_auth_description: "Ekstra bir güvenlik katmanı ekleyin",
    encryption_keys: "Şifreleme anahtarları",
    encryption_keys_description:
      "Şifreleme anahtarlarınız bellekte güvenli bir şekilde saklanmaktadır",
    end_to_end_encryption: "Uçtan uca şifreleme",
    always_on: "Her zaman açık",
    your_encryption_key: "OpenPGP anahtarınız",
    key_fingerprint: "Doğrulama kodu",
    external_key_title: "Kendi OpenPGP anahtarınız",
    external_key_description:
      "Başka uygulamalarda zaten kullandığınız bir anahtarı içe aktarın. Aster Mail, bu anahtarla şifrelenmiş postaları okumak için onu kullanır ve anahtarı yayımladığınızda Aster dışındaki kişiler de onu bulabilir.",
    external_key_none: "Bir anahtar içe aktarmadınız.",
    external_key_import: "Anahtarı içe aktar",
    external_key_import_title: "OpenPGP anahtarınızı içe aktarın",
    external_key_import_description:
      "Özel anahtarınızı içeren dosyayı seçin. Aster Mail, anahtar bu cihazdan çıkmadan önce onu hesap anahtarlarınızla şifreler.",
    external_key_file_label: "Anahtar dosyası",
    external_key_choose_file: "Dosya seç",
    external_key_passphrase_label: "Anahtar parolası",
    external_key_passphrase_hint:
      "Anahtarınızın bir parolası varsa buraya girin. Aster Mail parolayı saklamaz.",
    external_key_check: "Devam",
    external_key_review_title: "Anahtarınızı inceleyin",
    external_key_review_description:
      "Anahtarı içe aktarmadan önce bu bilgileri kontrol edin.",
    external_key_algorithm: "Algoritma",
    external_key_expiry: "Son kullanma",
    external_key_never_expires: "Süresi dolmaz",
    external_key_expires_on: "{{date}} tarihinde sona erer",
    external_key_expires_soon:
      "Bu anahtarın süresi {{date}} tarihinde doluyor. Şifreli posta almaya devam etmek için anahtarı oluşturduğunuz uygulamada süresini uzatın, ardından burada değiştirin.",
    external_key_expires_soon_short: "Süresi yakında doluyor",
    external_key_warning_rsa_2048:
      "Bu anahtar 2048 bit RSA kullanıyor ve bu, güncel önerilerin altında. Daha güçlü bir anahtar oluşturmayı düşünün.",
    external_key_changes_title: "Aster Mail anahtarda şu değişiklikleri yapar:",
    external_key_change_preferences:
      "Gönderenlerin güçlü şifreleme kullanması için algoritma tercihlerini günceller.",
    external_key_change_user_id: "{{address}} adresini anahtara ekler.",
    external_key_change_attributes: "Anahtara eklenmiş fotoğrafları kaldırır.",
    external_key_change_certifications: "Diğer kişilerin imzalarını kaldırır.",
    external_key_change_user_ids_removed:
      "Süresi dolmuş veya iptal edilmiş kimlikleri kaldırır.",
    external_key_change_subkeys_removed:
      "Geçerli olmayan alt anahtarları kaldırır.",
    external_key_replace_warning:
      "Anahtarı değiştirmek mevcut anahtarınızı siler. Eski anahtarla şifrelenmiş postalar hiçbir cihazda okunamaz hale gelir.",
    external_key_imported: "Anahtar içe aktarıldı",
    external_key_your_key: "İçe aktarılan anahtar",
    external_key_published: "Yayımlandı",
    external_key_not_published: "Yayımlanmadı",
    external_key_publish_label: "Harici gönderenler için yayımla",
    external_key_publish_description:
      "{{address}} adresini arayan Aster dışındaki kişiler bu anahtarı bulur ve size gönderdikleri postaları şifrelemek için kullanır.",
    external_key_stop_publishing: "Yayımlamayı durdur",
    external_key_published_toast: "Anahtar yayımlandı",
    external_key_unpublished_toast: "Anahtar artık yayımlanmıyor",
    external_key_replace: "Anahtarı değiştir",
    external_key_delete: "Anahtarı sil",
    external_key_delete_title: "İçe aktarılan anahtar silinsin mi?",
    external_key_delete_message:
      "Harici gönderenlerin bu anahtarla şifrelediği postalar hiçbir cihazda okunamaz hale gelir. Bu işlemi geri alamazsınız.",
    external_key_deleted_toast: "Anahtar silindi",
    external_key_devices_not_ready:
      "Cihazlarınızın bazıları bu anahtarı henüz kullanamıyor. Bu cihazlarda Aster Mail'i güncelleyin, ardından tekrar deneyin.",
    external_key_device_row: "{{platform}}, son etkinlik {{date}}",
    external_key_needs_reimport:
      "Aster Mail içe aktarılan anahtarınızı bu cihazda açamıyor. Bu anahtarla şifrelenmiş postaları okumaya devam etmek için anahtarı yeniden içe aktarın.",
    external_key_needs_upgrade:
      "Kendi anahtarınızı içe aktarmak için önce parolanızı değiştirin. Parolayı değiştirmek, hesabınızı bu özelliğin gerektirdiği anahtar biçimine yükseltir.",
    external_key_open_password_settings: "Parola ayarlarını aç",
    external_key_export_public: "Genel anahtarı dışa aktar",
    external_key_device_android: "Android",
    external_key_device_ios: "iOS",
    external_key_device_desktop: "Masaüstü uygulaması",
    external_key_device_web: "Web",
    external_key_device_bridge: "Aster Bridge",
    external_key_device_other: "Diğer cihaz",
    external_key_uid_mismatch:
      "Bu anahtar {{address}} adresini içermediği için yayımlanmıyor. Yayımlamak için anahtarı oluşturduğunuz uygulamada bu adresi içeren bir kullanıcı kimliği ekleyin, ardından anahtarı yeniden içe aktarın.",
    external_key_error_unreadable:
      "Aster Mail bu dosyayı okuyamıyor. OpenPGP özel anahtarı içeren bir dosya seçin.",
    external_key_error_read_file:
      "Aster Mail bu dosyayı açamıyor. Tekrar deneyin.",
    external_key_error_not_private:
      "Bu dosya bir ortak anahtar içeriyor. Özel anahtarınızı içeren dosyayı seçin.",
    external_key_error_unsupported_version:
      "Aster Mail bu anahtar sürümünü desteklemiyor. Sürüm 4 bir anahtar kullanın.",
    external_key_error_unsupported_algorithm:
      "Aster Mail RSA ve Curve25519 anahtarlarını destekler. Bu anahtar başka bir algoritma kullanıyor.",
    external_key_error_weak_rsa:
      "Bu RSA anahtarı 2048 bitten kısa. Daha güçlü bir anahtar kullanın.",
    external_key_error_stub_key:
      "Bu anahtar tüm özel parçalarını içermiyor. Anahtarı bir akıllı kartta saklıyorsanız bunun yerine tam bir kopyasını dışa aktarın.",
    external_key_error_passphrase_required:
      "Bu anahtarın bir parolası var. Devam etmek için parolayı girin.",
    external_key_error_wrong_passphrase: "Parola yanlış.",
    external_key_error_expired:
      "Bu anahtarın süresi doldu. Anahtarı oluşturduğunuz uygulamada süresini uzatın, ardından yeniden içe aktarın.",
    external_key_error_revoked:
      "Bu anahtar iptal edildiği için içe aktarılamaz.",
    external_key_revocation_saved:
      "İptal kaydedildi. Anahtarınız artık yayınlanmıyor.",
    external_key_error_invalid_signature: "Bu anahtarın öz imzası geçersiz.",
    external_key_error_weak_signature:
      "Bu anahtar zayıf bir karma algoritmasıyla imzalanmış. SHA-256 veya daha güçlü bir algoritmayla yeniden imzalayın.",
    external_key_error_no_encryption_subkey:
      "Bu anahtarda posta şifreleyebilen bir alt anahtar yok.",
    external_key_error_fingerprint_changed:
      "Aster Mail bu anahtarı parmak izini değiştirmeden hazırlayamıyor. Başka bir anahtar deneyin.",
    external_key_error_exists:
      "Zaten içe aktarılmış bir anahtarınız var. Farklı bir anahtar kullanmak için onu değiştirin.",
    external_key_error_generic: "Bir sorun oluştu. Tekrar deneyin.",
    key_publish_step_up_title: "Parolanızı onaylayın",
    key_publish_step_up_renewal_description:
      "Şifreleme anahtarınız yenilendi. Başkalarının size şifreli e-posta gönderebilmesi için yeni anahtarı yayımlamak üzere parolanızı girin.",
    key_publish_step_up_external_description:
      "Anahtarınızı başkalarının bulabileceği şekilde yayımlamak için parolanızı girin.",
    key_publish_step_up_repair_description:
      "Hesabınızın kimlik anahtarını güncellemek ve anahtar yenilemeyi tamamlamak için parolanızı girin.",
    protection_change_step_up_description:
      "Bu değişikliği yapmak için parolanızı onaylayın.",
    key_publish_step_up_confirm: "Anahtarı yayımla",
    external_key_error_step_up:
      "Anahtarınızı yayımlamak için parolanızı onaylayıp tekrar deneyin.",
    external_key_error_file_too_large:
      "Bu dosya 1 MB'tan büyük. Yalnızca anahtarınızı içeren dosyayı seçin.",
    external_key_error_rsa_too_large:
      "Bu RSA anahtarı 4096 bitten uzun. Aster Mail en fazla 4096 bitlik RSA anahtarlarını destekler.",
    external_key_error_invalid_key_material:
      "Bu anahtarın özel kısmı genel kısmıyla eşleşmiyor, dosya bozuk olabilir. Anahtarın yeni bir kopyasını dışa aktarın ve tekrar deneyin.",
    external_key_error_no_user_id:
      "Bu anahtarda geçerli bir kullanıcı kimliği yok. Anahtarı oluşturduğunuz uygulamada bir kullanıcı kimliği ekleyin, ardından anahtarı yeniden içe aktarın.",
    external_key_error_aster_key:
      "Bu anahtarı Aster Mail hesabınız için oluşturdu. Başka bir uygulamada oluşturduğunuz bir anahtarı içe aktarın.",
    external_key_error_bad_challenge:
      "Doğrulama isteğinin süresi doldu. Tekrar deneyin.",
    external_key_error_bad_signature:
      "Aster Mail bu anahtarın size ait olduğunu doğrulayamadı. Doğru anahtar dosyasını seçtiğinizi kontrol edin, ardından tekrar deneyin.",
    external_key_error_not_available:
      "Kendi anahtarınızı içe aktarma özelliği hesabınızda kullanılamıyor.",
    external_key_error_account_changed:
      "Anahtar kaydedilirken hesap değiştirdiniz. Kullanmak istediğiniz hesaba dönün, ardından tekrar deneyin.",
    external_key_error_key_changed:
      "İçe aktardığınız anahtar başka bir cihazda değişti. Bu pencereyi kapatın ve tekrar deneyin.",
    external_key_error_stop_publishing:
      "Aster Mail anahtarınızın yayınlanmasını durduramadı. Tekrar deneyin.",
    external_key_revocation_confirm_title:
      "İptal edilen anahtar kaydedilsin mi?",
    external_key_revocation_confirm_message:
      "Bu dosya içe aktardığınız anahtarı iptal eder. Kaydettiğinizde Aster Mail anahtarı yayınlamayı bırakır ve kimse bu anahtarla size yeni e-postaları şifreleyemez. Daha önce aldığınız e-postaları okumaya devam edebilirsiniz.",
    external_key_revocation_confirm: "İptali kaydet",
    external_key_loading: "Anahtar ayarlarınız yükleniyor",
    external_key_expired_short: "Süresi doldu",
    info_fingerprint_title: "Bu kod ne işe yarar?",
    info_fingerprint_description:
      "Şifreleme anahtarınızdan oluşturulan kısa bir kod. Yazıştığınız kişi bu kodu kendi tarafındaki kodla karşılaştırır ve eşleşirse, mesajlarınızın gizli olduğundan ve değiştirilmediğinden ikiniz de emin olabilirsiniz.",
    info_active_key_title: "Etkin anahtar",
    info_active_key_description:
      "Aster e-postalarınızı bu anahtarla şifreler ve imzalar. Önceki anahtarlar saklanır, böylece eski iletileri okumaya devam edebilirsiniz.",
    copy_fingerprint: "Doğrulama kodunu kopyala",
    copy_public_key: "Genel anahtarı kopyala",
    view_public_key: "Genel anahtarı görüntüle",
    failed_download_codes: "Kurtarma kodları indirilemedi. Tekrar deneyin.",
    export_keys: "Anahtarları ve kurtarma kodlarını dışa aktar",
    recovery_codes: "Kurtarma kodları",
    changes_saved_automatically: "Değişiklikler otomatik olarak kaydedilir",
    reset: "Sıfırla",
    behavior: "Davranış",
    behavior_description: "Uygulamanın nasıl davranacağını özelleştirin",
    developer: "Geliştirici",
    developer_description: "Geliştirme araçları ve hata ayıklama bilgileri",
    updates: "Güncellemeler",
    updates_description:
      "Uygulama güncellemelerini denetleyin ve otomatik güncellemeyi ayarlayın",
    updates_check_now: "Güncellemeleri denetle",
    updates_checking: "Güncellemeler denetleniyor...",
    updates_up_to_date: "En son sürümü kullanıyorsunuz",
    updates_check_failed:
      "Güncellemeler denetlenemedi. Birazdan yeniden deneyin.",
    updates_install_failed:
      "Güncelleme yüklenemedi. Tekrar deneyin veya en son sürümü astermail.org/download adresinden indirin.",
    updates_available: "Güncelleme mevcut: {{version}}",
    updates_current_version: "Geçerli sürüm: {{version}}",
    updates_install_and_restart: "Yükle ve yeniden başlat",
    updates_installing: "Güncelleme indiriliyor... %{{percent}}",
    updates_downloading: "Guncelleme indiriliyor...",
    updates_last_checked: "Son denetim: {{when}}",
    updates_never_checked: "Hiç denetlenmedi",
    updates_auto_label: "Güncellemeleri otomatik denetle",
    updates_auto_description:
      "Aster Mail yeni sürümleri arar ve biri kuruluma hazır olduğunda size bildirir.",
    updates_release_notes: "Sürüm notları",
    updates_banner_title: "Aster Mail {{version}} kullanıma hazır",
    updates_banner_action: "Şimdi yükle",
    updates_unsupported:
      "Güncellemeleri işletim sisteminiz veya tarayıcınız yönetir",
    updates_dismiss: "Daha sonra",
    updates_card_preparing: "Güncelleme hazırlanıyor",
    updates_card_preparing_detail: "İndirme başlatılıyor",
    updates_card_downloading: "Aster Mail {{version}} indiriliyor",
    updates_card_size: "{{downloaded}} / {{total}}",
    updates_card_installing: "Güncelleme yükleniyor",
    updates_card_installing_detail: "Aster Mail birazdan yeniden başlatılacak.",
    updates_card_failed: "Güncelleme yüklenemedi",
    updates_card_failed_detail: "Bağlantınızı kontrol edip tekrar deneyin.",
    updates_card_available_detail:
      "Kurulumu tamamlamak için Aster Mail yeniden başlatılır.",
    updates_time_left_moment: "Neredeyse bitti",
    updates_time_left_seconds: "Yaklaşık {{seconds}} sn kaldı",
    updates_time_left_minutes: "Yaklaşık {{minutes}} dk kaldı",
    updates_try_again: "Tekrar dene",
    updates_whats_new: "Yenilikler",
    billing: "Faturalandırma",
    billing_description: "Aboneliğinizi ve ödeme yöntemlerinizi yönetin",
    undo_send: "Göndermeyi geri al",
    undo_send_description:
      "Gönderimi geri alabilmeniz için e-posta gönderilmeden önce bir gecikme ayarlayın",
    blocked: "Engellenenler",
    blocked_description: "Engellenen gönderenleri yönetin",
    accessibility: "Erişilebilirlik",
    encryption: "Şifreleme",
    privacy_and_security: "Gizlilik ve güvenlik",
    addresses: "Rumuzlar ve alan adları",
    reading_page: "Okuma",
    writing_page: "Yazma",
    nav_mail: "Posta",
    nav_app: "Uygulama",
    conversations: "Görüşmeler",
    message_list: "İleti listesi",
    reactions: "Tepkiler",
    spam_and_blocking: "Spam ve engelleme",
    spam_and_trash: "Spam ve çöp kutusu",
    keep_reading_pane_open: "Okuma bölmesini açık tut",
    keep_reading_pane_open_description:
      "İleti seçili olmadığında okuma bölmesini görünür tutun.",
    organize_mail: "Postaları düzenle",
    plan_and_storage: "Plan ve depolama",
    import_and_export: "İçe ve dışa aktarma",
    hint_security: "Parola, oturum açma ve cihazlar",
    hint_addresses: "Hesabınız için ek e-posta adresleri",
    hint_plan: "Yükseltme, faturalandırma ve depolama alanı",
    hint_reading: "Gelen kutusu, görüşmeler ve kaydırma",
    hint_writing: "İmza, şablonlar ve göndermeyi geri alma",
    hint_organize: "Kurallar, yönlendirme ve otomatik yanıt",
    hint_spam: "İstenmeyen posta ve engellenen gönderenler",
    hint_import_and_export:
      "Postanızı buraya taşıyın veya bir kopyasını kaydedin",
    hint_notifications: "Uyarılar ve sesler",
    hint_appearance: "Tema, dil ve metin boyutu",
    hint_help: "Destekle iletişim ve uygulama bilgileri",
    more_options: "Diğer seçenekler",
    more_options_hint: "Nadiren değiştirmeniz gereken ayarlar",
    your_devices: "Cihazlarınız",
    plan_tab: "Plan",
    aliases_and_domains: "Rumuzlar ve alan adları",
    ghost_aliases: "Hayalet takma adlar",
    snooze: "Ertele",
    mail_management: "E-posta yönetimi",
    change_appearance: "Aster'in görünümünü değiştirin",
    security_settings: "Güvenlik ayarları",
    login_alerts_sessions_title: "Oturum açma uyarıları ve oturumlar",
    manage_security_description:
      "Hesap güvenliğinizi ve kimlik doğrulama tercihlerinizi yönetin",
    session_timeout: "Oturum zaman aşımı",
    session_timeout_disabled: "Oturum zaman aşımı devre dışı",
    timeout_duration: "Zaman aşımı süresi",
    timeout_logout_description:
      "Bu süre boyunca etkinlik olmazsa oturumunuz kapatılır ve yeniden oturum açmanız gerekir.",
    login_alerts: "Oturum açma uyarıları",
    login_alerts_description: "Hesabınıza yeni girişlerde bildirim alın",
    recent_sign_ins: "Son oturum açmalar",
    no_sign_in_history: "Henüz giriş geçmişi yok",
    external_link_warnings: "Harici bağlantı uyarıları",
    unsubscribe_confirm: "Abonelikten çıkma onayı",
    unsubscribe_confirm_enabled:
      "Bir gönderenin abonelikten çıkma sayfasını açmadan önce onay iste",
    unsubscribe_confirm_disabled:
      "Abonelikten çıkma sayfaları onay olmadan açılır",
    external_link_warning_enabled:
      "E-postalardaki harici bağlantıları açmadan önce uyarı göster",
    external_link_warning_disabled: "Bağlantılar onay olmadan doğrudan açılır",
    ipfs_attachment_storage: "IPFS ek depolama",
    ipfs_enabled_description: "Ekler, Aster'in özel IPFS deposunda saklanır",
    ipfs_disabled_description: "Ekleri Aster'in özel IPFS deposunda saklayın",
    forward_secrecy: "İleri gizlilik",
    forward_secrecy_disable_title: "İleri gizliliği kapatmak istiyor musunuz?",
    forward_secrecy_disable_message:
      "Yeni iletiler döngüsel anahtarları kullanmayı bırakır, bu yüzden daha sonra sızan bir anahtar postanızın daha fazlasını açabilir. Bu özelliği istediğiniz zaman yeniden açabilirsiniz.",
    login_alerts_disable_title: "Oturum açma uyarıları kapatılsın mı?",
    login_alerts_disable_message:
      "Hesabınızda yeni bir cihaz oturum açtığında artık e-posta almazsınız.",
    turn_off_action: "Kapat",
    forward_secrecy_enabled_description: "Anahtarlar {{frequency}} döndürülür",
    forward_secrecy_disabled_description:
      "Gelişmiş güvenlik için şifreleme anahtarlarını otomatik döndür",
    forward_secrecy_setup_failed:
      "İleri gizlilik açılamadı. Bağlantınızı kontrol edip yeniden deneyin.",
    current_key_status: "Mevcut Anahtar Durumu",
    age: "Yaş",
    fingerprint: "Parmak İzi",
    pgp_key_checking: "PGP anahtarı kontrol ediliyor...",
    pgp_key_found: "PGP anahtarı bulundu",
    pgp_key_not_found: "Kayıtlı PGP anahtarı yok",
    pgp_key_discovered_via: "{source} üzerinden bulundu",
    key_rotation_interval: "Anahtar Döndürme Aralığı",
    key_history_limit: "Anahtar Geçmişi Sınırı",
    key_history_description:
      "Eski anahtarlar eski e-postaların şifresini çözmek için saklanır. Tam geçmiş için sınırsız olarak ayarlayın.",
    rotate_keys_now: "Anahtarları Şimdi Döndür",
    rotate_keys_description:
      "Şifreleme anahtarlarınızı elle döndürün. Eski e-postalar okunabilir kalacaktır.",
    rotate_keys_button: "Döndür",
    password: "Parola",
    change_password: "Parolayı değiştir",
    change_password_description: "Hesap parolanızı değiştirin",
    password_last_updated: "Son güncelleme {{date}}.",
    current_password: "Mevcut parola",
    new_password: "Yeni parola",
    confirm_new_password: "Yeni parolayı onayla",
    enter_current_password: "Mevcut parolayı girin",
    enter_new_password: "Yeni parolayı girin",
    confirm_new_password_placeholder: "Yeni parolayı onaylayın",
    passwords_do_not_match: "Parolalar eşleşmiyor",
    password_min_length: "Parola en az 8 karakter olmalıdır",
    password_max_length: "Parola 128 karakterden az olmalıdır",
    user_not_found: "Kullanıcı bulunamadı",
    session_expired_sign_in: "Oturumunuzun süresi doldu. Yeniden oturum açın.",
    current_password_incorrect: "Mevcut parola yanlış",
    failed_change_password: "Parolanız değiştirilemedi. Tekrar deneyin.",
    plan_badge_star: "Star",
    plan_badge_nova: "Nova",
    plan_badge_supernova: "Supernova",
    plan_badge_aria: "{{plan}} abonesi",
    plan_badge_thanks: "{{plan}} abonesi olduğunuz için teşekkür ederiz.",
    alias_reencrypt_failed:
      "Takma adlarınızdan biri güvenli bir şekilde yeniden şifrelenemedi, bu nedenle parolanız değişmedi. Etkilenen takma adı kaldırıp tekrar deneyin veya destek ekibiyle iletişime geçin.",
    contact_reencrypt_failed:
      "Kişilerinizden biri güvenli bir şekilde yeniden şifrelenemedi, bu nedenle parolanız değişmedi. Etkilenen kişiyi kaldırıp tekrar deneyin veya destek ekibiyle iletişime geçin.",
    password_change_client_upgrade_required:
      "Aster Mail uygulamasının bu sürümü parolanızı değiştiremiyor. En son sürüme güncelleyin, sonra tekrar deneyin.",
    password_change_reencryption_incomplete:
      "Bazı diğer adlarınızın yeniden şifrelenmesi tamamlanmadı, bu nedenle parolanız değişmedi. Tekrar deneyin, sorun devam ederse destek ekibiyle iletişime geçin.",
    password_change_fingerprint_mismatch:
      "Bu oturum farklı bir ağda veya tarayıcıda başlatıldı, bu nedenle Aster Mail parolanızı değiştirmedi. Parolanızı değiştirmek için oturumu kapatın, yeniden oturum açın ve tekrar deneyin.",
    password_change_identity_continuity_required:
      "Bu değişiklik eski iletilerinizin ihtiyaç duyduğu şifreleme anahtarlarını kaldıracağı için Aster Mail parolanızı değiştirmedi. Tekrar denemek için oturumu kapatın, yeniden oturum açın ve parolanızı değiştirin.",
    password_change_data_not_carried:
      "Şifrelenmiş verilerinizin bir kısmı aktarılamadığı için Aster Mail parolanızı değiştirmedi. Hiçbir şey kaybolmadı. Yeniden denemek için oturumu kapatın, tekrar oturum açın ve parolanızı değiştirin.",
    password_change_vault_changed:
      "Siz şifrenizi değiştirirken şifreleme anahtarlarınız başka bir cihazda değişti, bu yüzden Aster Mail şifrenizi değiştirmedi. Yeniden deneyin.",
    password_change_code_hint:
      "İsteğe bağlı. Onaylı bir Guard cihazında, kimlik doğrulama uygulamanızdan bir kod değişikliği bekletmeden hemen uygular.",
    password_change_vault_out_of_date:
      "Parolanız başka bir cihazda değiştirildi, bu nedenle bu oturum güncel değil. Parolanızı değiştirmek için oturumu kapatın ve mevcut parolanızla yeniden oturum açın.",
    update_password: "Parolayı güncelle",
    updating: "Güncelleniyor...",
    password_change_encrypted_data_warning:
      "Etiketleriniz, imzalarınız ve şablonlarınız parola değişikliğinde yeniden şifrelenir. Bu işlem sırasında bağlantı kesilirse o veriler kurtarılamaz.",
    password_change_background_reencrypt_failed:
      "Parolan değişti ancak gönderilen postalarının ve ayarlarının bir bölümü yeniden şifrelenmedi. Postaların veya ayarların okunamaz görünüyorsa destek ekibine ulaş.",
    previous_password: "Önceki parola",
    password_change_sent_mail_locked:
      "Parolanız değişti. {{count}} gönderilmiş e-posta önceki bir parolayla şifrelenmişti ve güncellenmedi. Kilidini açmak için gelen kutunuzun üst kısmındaki bantta Verileri kurtar seçeneğini seçin.",
    password_changed_signing_out:
      "Parola değiştirildi. Oturumunuz kapatılıyor...",
    password_changed_success: "Parola değiştirildi",
    session_security: "Oturum güvenliği",
    browsers_and_devices: "Tarayıcılar ve cihazlar",
    session_privacy_description:
      "Gizliliğiniz için oturum ayrıntılarını veya cihaz bilgilerini takip etmiyoruz",
    sign_out_everywhere: "Diğer tüm oturumlardan çık",
    signing_out: "Çıkış yapılıyor...",
    sign_out_description:
      "Bu, diğer tüm cihaz ve tarayıcılardaki oturumlarınızı sonlandıracak",
    sign_out_everywhere_confirm:
      "Diğer tüm cihazlarda oturum kapatılsın mı? Bu işlem diğer tüm etkin oturumları sonlandırır.",
    sign_out_everywhere_success: "Diğer {{count}} oturumdan çıkış yapıldı",
    failed_sign_out: "Diğer oturumlar kapatılamadı. Tekrar deneyin.",
    active_now: "Şu anda aktif",
    minutes_ago: "{{count}} dakika önce",
    minutes_ago_one: "{{count}} dakika önce",
    hours_ago: "{{count}} saat önce",
    hours_ago_one: "{{count}} saat önce",
    days_ago: "{{count}} gün önce",
    days_ago_one: "{{count}} gün önce",
    this_device: "Bu cihaz",
    signed_in_date: "{{date}} tarihinde giriş yapıldı",
    sign_out: "Çıkış yap",
    sign_out_all_other: "Diğer tüm oturumlardan çık",
    sign_out_device_confirm:
      "{{device}} oturumu kapatılsın mı? Yeniden girmek için parolanız gerekir.",
    sign_out_session_confirm: "Bu oturum kapatılsın mı?",
    no_active_sessions: "Aktif oturum bulunamadı",
    failed_load_sessions: "Oturumlar yüklenemedi. Tekrar deneyin.",
    failed_load_security_status:
      "Güvenlik ayarlarınız yüklenemedi. Tekrar deneyin.",
    load_more_sessions: "{{count}} oturum daha yükle",
    load_more_sessions_one: "{{count}} oturum daha yükle",
    two_fa_enabled: "Etkin ({{count}} yedek kod kaldı)",
    two_fa_enabled_one: "Etkin ({{count}} yedek kod kaldı)",
    two_fa_add_security: "2FA ile ekstra bir güvenlik katmanı ekleyin",
    basics_section_title: "Parola ve iki adımlı doğrulama",
    two_step_verification: "İki adımlı doğrulama",
    two_step_verification_description:
      "Parolanıza ek olarak bir doğrulama kodu istemenizi öneririz.",
    authenticator_app: "2FA kimlik doğrulayıcı",
    enable_2fa: "2FA'yı etkinleştir",
    setup_2fa: "Kur",
    notifications_configure:
      "Bildirimleri nasıl ve ne zaman alacağınızı yapılandırın",
    notifications_enabled: "Bildirimler etkin",
    notifications_blocked: "Bildirimler engellendi",
    notifications_not_supported: "Desteklenmiyor",
    permission_required: "İzin gerekli",
    notifications_enabled_description:
      "Yeni e-postalar için masaüstü bildirimleri alacaksınız",
    notifications_blocked_description:
      "Tarayıcı ayarlarınızdan bildirimleri etkinleştirin",
    notifications_unsupported_description:
      "Tarayıcınız bildirimleri desteklemiyor",
    permission_required_description: "Bildirim almak için izin verin",
    channels: "Kanallar",
    desktop: "Masaüstü",
    show_desktop_notifications: "Masaüstü bildirimlerini göster",
    blocked_by_browser: "Tarayıcı tarafından engellendi",
    blocked_by_os: "Sistem bildirim ayarlarından açın",
    open_system_notification_settings: "Ayarlar’ı aç",
    sound_new_notifications: "Yeni bildirimler için ses çal",
    badge_count_setting: "Okunmamış rozeti",
    badge_count_setting_description:
      "Uygulama simgesinde okunmamış sayısını göster",
    push: "Anlık",
    push_subscribe_failed:
      "Bildirimler açık, ancak arka planda teslimat ayarlanamadı. Bildirimleri yalnızca Aster Mail açıkken alırsınız.",
    push_notifications_description: "Mobilde anlık bildirimler al",
    events: "Etkinlikler",
    new_emails: "Yeni e-postalar",
    new_email_description: "Yeni bir e-posta aldığınızda",
    replies: "Yanıtlar",
    replies_description: "Birisi e-postanızı yanıtladığında",
    toast_position: "Bildirim konumu",
    toast_position_description:
      "Bildirim açılır pencerelerinin ekranda nerede görüneceği",
    toast_position_top: "Üst",
    toast_position_top_right: "Sağ üst",
    toast_position_middle: "Ortada",
    toast_position_bottom_right: "Sağ alt",
    toast_position_top_left: "Sol üst",
    toast_position_bottom_left: "Sol alt",
    toast_duration: "Bildirim süresi",
    toast_duration_description: "Bildirimlerin ekranda ne kadar kaldığı",
    toast_duration_default: "Varsayılan (2 sn)",
    toast_duration_long: "Uzun (5 sn)",
    toast_duration_longer: "Daha uzun (10 sn)",
    toast_duration_longest: "En uzun (20 sn)",
    notification_content: "Bildirim içeriği",
    notification_content_description:
      "Yeni e-posta bildirimlerinin neyi göstereceğini seçin",
    notification_content_full: "Gönderen ve konu",
    notification_content_sender: "Yalnızca gönderen",
    notification_content_hidden: "Gönderen ve konu yok",
    send_test_notification: "Test bildirimi gönder",
    test_notification_blocked:
      "Test etmek için masaüstü bildirimlerini etkinleştir.",
    quiet_hours: "Sessiz saatler",
    enable_quiet_hours: "Sessiz saatleri etkinleştir",
    mute_notifications_description:
      "Belirlenen saatlerde bildirimleri sessize al",
    from: "Başlangıç",
    to: "Bitiş",
    behavior_shortcuts: "Davranış ve kısayollar",
    mark_as_read: "Okundu olarak işaretle",
    mark_as_read_description: "E-postalar ne zaman okundu olarak işaretlensin",
    emails_per_page: "Sayfa başına e-posta",
    emails_per_page_description:
      "Gelen kutusu, arşiv ve diğer klasörlerde sayfa başına gösterilen e-posta sayısı",
    continuous_scrolling: "Sürekli kaydırma",
    continuous_scrolling_description:
      "E-postaları sayfalara bölmek yerine siz kaydırdıkça daha fazlasını yükler",
    immediately: "Hemen",
    after_1_second: "1 saniye sonra",
    after_3_seconds: "3 saniye sonra",
    never_manual: "Asla (yalnızca elle)",
    auto_advance: "Arşivleme veya silme sonrası",
    reactions_enabled: "Tepkiler",
    reactions_enabled_description:
      "Mesajlara emoji ile tepki vermeye ve başkalarının tepkilerini görmeye izin verir",
    auto_advance_description:
      "Okuduğunuz e-postayı arşivledikten veya sildikten sonra açılacak e-posta",
    auto_advance_next: "Sonraki e-postaya git",
    auto_advance_previous: "Önceki e-postaya git",
    auto_advance_back: "E-posta listesine dön",
    reading_pane_position: "Okuma Bölmesi Konumu",
    reading_pane_description: "E-posta önizlemesinin nerede gösterileceği",
    right_side: "Sağ taraf",
    bottom: "Alt",
    hidden_click_to_open: "Gizli (açmak için tıklayın)",
    default_reply: "Varsayılan yanıt",
    default_reply_description: "E-postalara yanıt verirken varsayılan eylem",
    reply_to_sender: "Gönderene yanıtla",
    reply_to_all: "Tümüne yanıtla",
    force_dark_mode_emails: "E-postalar için karanlık modu zorla",
    force_dark_mode_emails_description:
      "Aster koyu temadayken e-posta içeriğini karanlık modda göster, orijinal stili geçersiz kılarak",
    translation: "Çeviri",
    translate_incoming: "Gelen postayı çevir",
    translate_incoming_description:
      "Diğer dillerdeki iletileri cihazınızda çevirin.",
    translate_incoming_info:
      "Çeviri, kendi barındırdığınız modellerle tamamen cihazınızda çalışır. Okuduğunuz hiçbir şey bir çeviri hizmetine gönderilmez.",
    translate_off: "Kapalı",
    translate_ask: "Her seferinde sor",
    translate_always: "Her zaman çevir",
    translate_my_languages: "Okuduğunuz diller",
    translate_my_languages_description:
      "Zaten okuduğunuz diller. “Her seferinde sor” modunda Aster bunları çevirmeyi önermez. Bir dilin “Her zaman çevir” modunda da dokunulmadan kalması için onu “Asla çevirme” listesine ekleyin.",
    translate_never_languages: "Asla çevirme",
    translate_never_languages_description:
      "Bu dillerdeki postayı hiçbir modda çevirme.",
    translate_add_language: "Dil ekle",
    translate_auto_detected: "Cihazınızdan otomatik algılandı",
    translate_confirm_title: "Çeviri açılsın mı?",
    translate_confirm_description:
      "Aster postaları cihazınızda çevirir, bu yüzden okuduğunuz hiçbir şey bir çeviri hizmetine gönderilmez. Bir dilden ilk kez çeviri yaptığınızda Aster 20 ila 55 MB boyutunda bir dil paketi indirir ve bu cihazda saklar. Paketleri istediğiniz zaman kaldırabilirsiniz.",
    translate_confirm_enable: "Aç",
    translation_packs: "İndirilen dil paketleri",
    translation_packs_description:
      "Dil paketleri bu cihazda saklanır. Yer açmak için bir paketi kaldırın. Aster, o dili bir sonraki çevirinizde paketi yeniden indirir.",
    translation_packs_empty: "Henüz hiç dil paketi indirmediniz.",
    translation_packs_total: "Bu cihazda {{size}} kullanılıyor",
    translation_packs_remove: "Kaldır",
    translation_packs_remove_all: "Tümünü kaldır",
    translation_packs_unavailable:
      "Bu tarayıcı dil paketlerini saklayamıyor, bu yüzden Aster her çeviride paketleri yeniden indirir.",

    block_external_content: "Harici içeriği engelle",
    block_external_content_description:
      "Siz yüklemeyi seçene kadar harici içeriği engelle",
    blocking_mode: "Engelleme modu",
    blocking_mode_description: "Hangi harici içeriğin engelleneceğini seçin",
    trackers_only: "Yalnızca izleyiciler",
    images_only: "Yalnızca görseller",
    images_and_trackers: "Görseller ve izleyiciler",
    enable_undo_send: "Göndermeyi geri almayı etkinleştir",
    sent_mail: "Gönderilen postalar",
    save_sent_copies: "Gönderilen postaları kaydet",
    save_sent_copies_description:
      "Gönderdiğiniz her iletinin bir kopyasını Gönderilenler klasöründe saklayın. Bu seçenek kapalıyken Aster Mail, iletiler teslim edildikten sonra kopyalarını saklamaz.",
    save_sent_copies_failed:
      "Gönderilen posta ayarı güncellenemedi. Tekrar deneyin.",
    undo_send_delay_description:
      "Gerektiğinde geri alabilmeniz için e-posta gönderimini geciktirin",
    cancellation_period: "İptal süresi",
    cancellation_period_description:
      "Gönderilmiş bir e-postayı iptal etmek için zaman penceresi ({{min}}-{{max}} saniye)",
    protected_folders: "Korumalı klasörler",
    protected_folders_description:
      "Parola korumalı klasörlerin nasıl davranacağını yapılandırın",
    folder_lock_mode: "Klasör kilitleme modu",
    folder_lock_mode_description:
      "Korumalı klasörlerin ne zaman kilitlenmesi gerektiğini seçin",
    lock_mode_session: "Oturum boyunca kilitsiz",
    lock_mode_on_leave: "Ayrılınca kilitle",
    auto_save_recipients_to_contacts:
      "Son alıcıları otomatik olarak kişilere kaydet",
    auto_save_recipients_to_contacts_description:
      "E-posta gönderdiğiniz adresleri otomatik olarak kişilere ekle",
    confirmations: "Onaylar",
    confirm_actions_description: "Bu eylemlerden önce onay iste",
    confirm_delete: "Silmeyi onayla",
    confirm_delete_description:
      "E-postaları çöp kutusuna taşımadan önce onayla",
    confirm_permanent_delete: "Kalıcı silmeyi onayla",
    confirm_permanent_delete_description:
      "E-postaları kalıcı olarak silmeden önce onayla",
    confirm_archive: "Arşivlemeyi onayla",
    confirm_archive_description: "E-postaları arşivlemeden önce onayla",
    confirm_spam: "Spam'i onayla",
    confirm_spam_description:
      "E-postaları spam olarak işaretlemeden önce onayla",
    advanced: "Gelişmiş",
    advanced_description: "İleri düzey kullanıcılar için ayarlar",
    developer_mode: "Geliştirici modu",
    developer_mode_description:
      "Yapı bilgisi, kripto durumu ve hata ayıklama araçlarıyla Geliştirici sekmesini göster",
    launch_at_login: "Oturum açtığında Aster Mail'i aç",
    launch_at_login_description:
      "Bilgisayarında oturum açtığında Aster Mail başlar, böylece uygulamayı açmadan yeni postalar gelir.",
    start_minimized: "Simge durumunda başlat",
    start_minimized_description:
      "Aster Mail oturum açılışında açıldığında pencere olmadan arka planda kalır. Açmak için bildirim alanındaki veya menü çubuğundaki simgesine tıkla.",
    launch_at_login_move_to_applications:
      "Aster Mail'i oturum açtığında açmak için önce Uygulamalar klasörüne taşı.",
    launch_at_login_reason:
      "Yeni postaların arka planda gelmesi için oturum açtığında Aster Mail'i aç.",
    close_to_tray: "Pencereyi kapattığında çalışmaya devam et",
    close_to_tray_description:
      "Aster Mail bildirim alanında kalır, böylece yeni postalar gelmeye devam eder. Pencereyi kapattığında çıkmak için bunu kapat.",
    hide_dock_on_close: "Pencereyi kapattığında Dock’tan gizle",
    hide_dock_on_close_description:
      "Pencereyi kapattığında Aster Mail, Dock’tan ve uygulama değiştiriciden çıkar ve menü çubuğunda çalışmaya devam eder. Yeniden açmak için menü çubuğundaki simgesini tıkla.",
    download_location: "İndirme konumu",
    download_location_description:
      "İndirdiğiniz dosyaların kaydedileceği klasörü seçin.",
    download_location_change: "Değiştir",
    download_location_reset: "Sıfırla",
    download_location_changed:
      "İndirmeler artık seçtiğiniz klasöre kaydediliyor.",
    download_location_reset_done:
      "İndirmeler artık İndirilenler klasörünüze kaydediliyor.",
    download_location_unwritable:
      "İndirmeleri bu klasöre kaydedemezsiniz. Farklı bir klasör seçin.",
    download_location_unavailable:
      "Bu klasör kullanılamıyor. Tekrar kullanılabilir olana kadar indirmeler İndirilenler klasörünüze kaydediliyor.",
    time_format: "Saat formatı",
    time_format_description: "Saatin nasıl görüntüleneceğini seçin",
    twelve_hours: "12 saat",
    twenty_four_hours: "24 saat",
    email_view_mode: "E-posta görüntüleme modu",
    email_view_description:
      "E-postalara tıkladığınızda nasıl açılacağını seçin",
    popup: "Açılır pencere",
    popup_description:
      "Sürüklenebilir ve yeniden boyutlandırılabilir açılır pencerede açılır",
    close_popup_on_outside_click: "Dışarı tıklayarak açılır pencereyi kapat",
    close_popup_on_outside_click_description:
      "E-postalar açılır pencerede açıldığında, pencerenin dışında herhangi bir yere tıklamak onu kapatır",
    open_popup_maximized: "Açılır pencereyi tam ekran aç",
    open_popup_maximized_description:
      "E-postalar açılır pencerede açıldığında, pencere tüm ekranı kaplar",
    split_view: "Bölünmüş görünüm",
    split_view_description: "E-posta listesini ve önizlemeyi yan yana gösterir",
    full_page: "Tam sayfa",
    full_page_description:
      "Gelen kutusu listesi olmadan tam genişlikte görünümde açar",
    thread_count_position: "İş parçacığı sayısı rozeti konumu",
    thread_count_position_description:
      "İş parçacığı sayısı rozetinin gönderici adına göre nerede görüneceğini seçin",
    thread_count_left: "Gönderenin solunda",
    thread_count_right: "Gönderenin sağında",
    compose_window_mode: "Oluşturma penceresi modu",
    compose_window_mode_description:
      "Oluşturma penceresinin varsayılan olarak nasıl açılacağını seçin",
    compose_mode_default: "Varsayılan - yüzen açılır pencere",
    compose_mode_fullscreen: "Her zaman tam ekran",
    compose_mode_minimized: "Küçültülmüş başlat",
    default_sender_group: "Gönderme",
    default_sender_group_description:
      "Yeni iletilerin hangi adresinizden gideceğini seçin.",
    default_sender_title: "Varsayılan gönderen",
    default_sender_description:
      "Yeni iletiler bu adresten gider. Yanıtlar, iletinin gönderildiği adresi kullanır.",
    default_sender_no_addresses: "Başka adres yok",
    default_sender_summary: "Yeni bir ileti başlattığınızda kullanılır.",
    default_sender_info_title: "Gönderen adresiniz nasıl seçilir",
    default_sender_info_description:
      "Yeni iletiler burada seçtiğiniz adresten gider. Yazarken adresi Kimden alanında yine de değiştirebilirsiniz. Yanıtladığınızda Aster, iletinin gönderildiği adresi kullanır, böylece yanıtınız gönderenin yazdığı adresten gider.",
    display_address_title: "Görünen adres",
    display_address_description:
      "Hesabınızda bir takma ad veya alan adı adresi gösterin.",
    display_address_info:
      "Hesabınızın gösterdiği takma adı veya alan adı adresini seçin. Oturumu yine Aster adresinizle açarsınız. Supernova ve Family planlarında kullanılabilir.",
    display_address_no_addresses:
      "Görünen adres seçmek için bir takma ad veya özel alan adı adresi ekleyin.",
    display_address_locked_description:
      "Supernova ve Family planlarında kullanılabilir.",
    display_address_owner_only:
      "Yalnızca Family planının sahibi bir görünen adres seçebilir.",
    compose_defaults_title: "Varsayılan biçimlendirme",
    compose_defaults_description:
      "Yeni iletilerin, yanıtların ve iletmelerin yazmaya başladığınızda nasıl görüneceğini seçin.",
    compose_default_font_size: "Varsayılan yazı tipi boyutu",
    compose_default_font_size_description:
      "Yeni iletiler bu boyutta başlar. Yazarken boyutu yine de değiştirebilirsiniz.",
    compose_default_font_color: "Varsayılan metin rengi",
    compose_default_font_color_description:
      "Yeni iletiler bu renkte başlar. Uygulama temanızı izlemesi için tema varsayılanını seçin.",
    compose_default_font_color_picker_label: "Varsayılan bir metin rengi seçin",
    compose_default_font_color_theme: "Tema varsayılanı",
    compose_default_font_color_reset: "Tema varsayılanını kullan",
    compose_spellcheck: "Yazım denetimi",
    compose_spellcheck_description:
      "Yazarken konu ve iletideki hatalı yazılmış sözcüklerin altını çizer.",
    reply_defaults_title: "Yanıtlar",
    reply_defaults_description: "Yeni bir yanıtın neyle başlayacağını seçin.",
    reply_include_quoted: "Alıntılanan metni ekle",
    reply_include_quoted_description:
      "Her yanıt, metninizin altında alıntılanan özgün iletiyle başlar.",
    reply_prefix_subject: "Konuya Yt: ekle",
    reply_prefix_subject_description:
      "Yanıtladığınızda özgün konunun önüne Yt: ekler.",
    build_info: "Yapı bilgisi",
    release: "Sürüm",
    build: "Yapı",
    environment: "Ortam",
    platform: "Platform",
    crypto_status: "Kriptografik durum",
    vault: "Kasa",
    loaded: "Yüklendi",
    not_loaded: "Yüklenmedi",
    passphrase: "Parola",
    cached: "Önbellekte",
    not_cached: "Önbellekte değil",
    key_age: "Anahtar yaşı",
    wkd: "WKD",
    published: "Yayınlandı",
    not_published: "Yayınlanmadı",
    keyserver: "Anahtar sunucusu",
    session_account: "Oturum ve hesap",
    user_id: "Kullanıcı Kimliği",
    session_duration: "Oturum süresi",
    user_agent: "Kullanıcı aracısı",
    email_statistics: "E-posta istatistikleri",
    total_emails: "Toplam e-posta",
    archived: "Arşivlendi",
    custom_folders: "Özel klasörler",
    storage: "Depolama",
    performance: "Performans",
    page_load: "Sayfa yüklemesi",
    dom_ready: "DOM hazır",
    js_heap: "JS yığını",
    screen: "Ekran",
    viewport: "Görüntü Alanı",
    network: "Ağ",
    status: "Durum",
    online: "Çevrimiçi",
    connection: "Bağlantı",
    speed: "Hız",
    latency: "Gecikme",
    service_worker: "Service Worker",
    local_storage: "LocalStorage",
    session_storage: "SessionStorage",
    indexed_db: "IndexedDB",
    actions: "Eylemler",
    export_debug_report: "Hata ayıklama raporunu dışa aktar",
    refresh_crypto_status: "Kriptografik durumu yenile",
    force_reload: "Zorla yeniden yükle",
    unregister_service_workers: "Service Worker kaydını kaldır",
    clear_cache_reload: "Tüm önbelleği temizle ve yeniden yükle",
    clear_cache_confirm_message:
      "Bu işlem bu cihazdaki önbellek verilerini siler ve Aster Mail'i yeniden yükler. Yeniden oturum açman gerekebilir.",
    iconic_sounds: "Iconic Sounds",
    iconic_sounds_description:
      "Posta gönderdiğinizde veya göndermeyi geri aldığınızda, bir ileti başlattığınızda, dosya eklediğinizde, postayı arşivlediğinizde veya taşıdığınızda ve bir hata gördüğünüzde Aster seslerini çalar.",
    notification_sound: "Bildirim sesi",
    current_plan: "Mevcut Plan",
    free: "Ücretsiz",
    available_plans: "Mevcut planlar",
    current: "Mevcut",
    manage_payment: "Ödemeyi yönet",
    reactivate: "Yeniden Etkinleştir",
    cancel_plan: "Planı iptal et",
    billing_history: "Faturalandırma geçmişi",
    billing_status_active: "Etkin",
    billing_status_renews: "{{date}} tarihinde yenilenir",
    billing_status_pauses: "{{date}} tarihinde duraklatılır",
    billing_status_lifetime: "Ömür boyu",
    billing_lifetime_note:
      "Bu plan hiçbir zaman yenilenmez ve bunun için bir daha ödeme yapmazsınız. Planı değiştirmek için Aster destek ekibiyle iletişime geçin.",
    billing_status_ending: "{{date}} tarihinde sona erer",
    billing_status_attention: "Ödeme dikkat gerektiriyor",
    billing_member_since: "{{date}} tarihinden beri üye",
    billing_keep_title: "Planınızı koruyun",
    billing_payment_method: "Ödeme yöntemi",
    billing_switch_yearly_subtitle:
      "{{monthly}}/ay, yıllık {{yearly}} olarak faturalandırılır",
    billing_save_amount: "{{amount}} tasarruf edin",
    billing_term_heading: "Fatura dönemi",
    billing_pay_yearly: "Yıllık öde",
    billing_pay_monthly: "Aylık öde",
    billing_billed_yearly_total: "Yıllık {{amount}} olarak faturalandırılır",
    billing_billed_monthly: "Her ay faturalandırılır",
    billing_save_percent: "%{{percent}} tasarruf edin",
    billing_select_plan_hint: "Devam etmek için bir plan seçin",
    billing_addon_active: "Etkin",
    billing_addon_ending: "Sona eriyor",
    billing_addon_ends: "{{date}} tarihinde sona erer",
    billing_add_storage_summary: "{{size}} depolama ekle",
    billing_storage_status_ok: "Bol miktarda alan var",
    billing_storage_status_near: "Neredeyse dolu",
    billing_storage_status_full: "İşlem gerekli",
    billing_storage_status_full_tip:
      "Planınızın sınırına ulaştınız. Daha fazla eklemek için yükseltin.",
    billing_storage_status_near_tip:
      "Planınızın sınırına yaklaştınız.",
    billing_upgrade_note: "İstediğiniz zaman iptal edin. Postanız sizde kalır.",
    billing_thanks_title: "Aster'ı desteklediğiniz için teşekkürler",
    billing_thanks_body:
      "Desteğiniz, küçük bir ekibin Aster'ı geliştirmeye devam etmesine yardımcı oluyor.",
    billing_thanks_free_title: "Aster'ı kullandığınız için teşekkürler",
    billing_thanks_free_body:
      "Küçük bir ekip Aster'ı özenle geliştiriyor. Daha fazla depolama, takma ad veya özel alan adına ihtiyaç duyduğunuzda istediğiniz zaman yükseltin.",
    billing_addons_subtitle: "Daha fazla alan, aynı plan",
    billing_support_subtitle: "Ekibe mesaj gönderin",
    billing_upsell_title: "{{name}} ile daha fazlasını alın",
    billing_upsell_price:
      "Aylık {{price}} başlayan fiyatlarla, yıllık faturalandırılır",
    billing_advantages_title_paid: "Planınıza dahil olanlar",
    billing_advantages_title_free: "{{name}} ile neler elde edersiniz",
    billing_see_all_features: "Tüm {{name}} özelliklerini gör",
    billing_compare_all_plans_subtitle:
      "Bireysel ve aile planları, aylık veya yıllık",
    billing_usage_upgrade_hint: "Daha fazla alan için yükseltin",
    usage_in_use: "{{current}} kullanımda",
    billing_credits_subtitle: "Bakiye ve yüklemeler",
    billing_academic_subtitle: "Okul e-postasıyla tasarruf edin",
    billing_history_empty:
      "Henüz fatura yok. Ödemeleriniz ilk tahsilattan sonra burada görünür.",
    billing_invoice_count: "{{count}} fatura",
    billing_invoice_count_one: "{{count}} fatura",
    billing_invoice_count_other: "{{count}} fatura",
    billing_addons_active_count: "{{count}} etkin",
    billing_addons_active_count_one: "{{count}} etkin",
    billing_addons_active_count_other: "{{count}} etkin",
    academic_status_none: "Başvurulmadı",
    academic_status_pending: "Doğrulama bekleniyor",
    academic_status_verified: "Doğrulandı",
    billing_plan_heading: "Plan",
    billing_hide_plans: "Planları gizle",
    billing_cancel_notice_title: "Planınız iptal edilecek",
    billing_cancel_notice_body:
      "Planınız {{date}} tarihinde sona eriyor. Ardından hesabınız ücretsiz plana geçer.",
    billing_renewals_heading: "Yenilemeler",
    billing_amount: "Tutar",
    billing_desc_payment_failed: "Ödeme başarısız oldu",
    billing_desc_refund_processed: "İade işleme alındı",
    billing_desc_payment_disputed: "Ödemeye itiraz edildi: {{reason}}",
    billing_desc_crypto_payment:
      "{{plan}}, {{months}} aylık süre, {{chain}} üzerinde {{currency}} ile ödendi",
    billing_desc_crypto_credit:
      "{{plan}}, {{months}} aylık süre, {{chain}} üzerinde {{currency}} olarak yatırıldı",
    billing_desc_crypto_prepaid:
      "{{plan}}, {{months}} aylık süre, kripto ile ön ödemeli",
    credit_desc_applied_invoice: "Bir faturaya uygulandı",
    credit_desc_applied_storage: "Bir depolama eklentisine uygulandı",
    credit_desc_applied_subscription_checkout:
      "Bir abonelik satın alımına uygulandı",
    credit_desc_applied_subscription_payment:
      "Bir abonelik ödemesine uygulandı",
    credit_desc_returned_checkout_not_started:
      "Ödeme başlatılamadığı için iade edildi",
    credit_desc_returned_checkout_incomplete:
      "Ödeme tamamlanmadığı için iade edildi",
    credit_desc_returned_payment_failed:
      "Ertelenen ödeme başarısız olduğu için iade edildi",
    credit_desc_reversed_invoice_voided:
      "Fatura iptal edildiği için geri alındı",
    credit_desc_reversed_refunded:
      "Satın alma iade edildiği veya itiraz edildiği için geri alındı",
    credit_desc_referral_commission:
      "Bir arkadaşınızın aboneliğinden gelen tavsiye komisyonu",
    credit_desc_reversal_crypto_overpayment:
      "Kripto fazla ödeme kredisinin geri alınması",
    credit_desc_reversal_prepaid_residual:
      "Ön ödemeli plan değişikliği kredisinin geri alınması",
    credit_desc_unused_prepaid: "Önceki planınızdan kalan kullanılmamış süre",
    credit_desc_purchased: "{{amount}} tutarında kredi satın alındı",
    credit_desc_referral_reversed: "Tavsiye komisyonu geri alındı: {{reason}}",
    credit_desc_install_bonus: "Masaüstü uygulaması kurulum bonusu",
    credit_desc_crypto_overpayment:
      "{{chain}} ağında {{currency}} fazla ödeme kredisi",
    storage_limit_exceeded: "Depolama alanınız doldu.",
    storage_limit_description:
      "Yer açana kadar yeni postalar duraklatıldı. Yeniden posta almak için bazı e-postaları silin veya planınızı yükseltin. Mevcut postalarınız güvende.",
    cancel_subscription: "Aboneliği iptal et",
    cancel_subscription_description:
      "Aboneliğiniz mevcut faturalandırma döneminin sonuna kadar etkin kalır. Ardından hesabınız ücretsiz plana geçer.",
    keep_plan: "Planı koru",
    cancelling: "İptal ediliyor...",
    continue_to_checkout: "Ödemeye Devam Et",
    redirect_payment_description:
      "Satın alma işleminizi tamamlamak için güvenli ödeme sağlayıcımıza yönlendirileceksiniz.",
    billing_unavailable:
      "Ödemeler geçici olarak kullanılamıyor. Birkaç dakika sonra yeniden deneyin.",
    checkout_rate_limited:
      "Çok fazla deneme yapıldı. Bir dakika bekleyip yeniden deneyin.",
    checkout_already_active:
      "Zaten etkin bir aboneliğiniz var. Görmek için sayfayı yenileyin.",
    checkout_session_mismatch:
      "Oturumunuz farklı bir ağda veya tarayıcıda başladı. Çıkış yapın, yeniden giriş yapın ve tekrar deneyin.",
    checkout_family_group_member:
      "Zaten bir aile grubundasınız. Yeni bir grup oluşturmadan önce bu gruptan ayrılın.",
    checkout_family_plan_active:
      "Aile planınız zaten etkin. Görmek için sayfayı yenileyin.",
    checkout_crypto_open_invoice_limit:
      "Çok fazla açık kripto faturanız var. Birini tamamlayın veya iptal edin, sonra yeniden deneyin.",
    checkout_crypto_active_card:
      "Kripto ile ödeme yapmadan önce kartlı aboneliğinizi iptal edin.",
    checkout_unpaid_subscription:
      "Son faturanız ödenmedi. Ayarlar, Faturalandırma bölümünden ödeyin ve yeniden deneyin.",
    checkout_pending_cancellation:
      "Aboneliğiniz iptal edilmek üzere ayarlandı. Plan değiştirmeden önce yenilemeyi tekrar açın.",
    checkout_duplicate_subscription:
      "Bu abonelik zaten sizde var. Görmek için sayfayı yenileyin.",
    checkout_provider_unreachable:
      "Ödeme sağlayıcımız yanıt vermiyor. Bir dakika bekleyip yeniden deneyin. Hiçbir tutar tahsil edilmedi.",
    checkout_sca_required:
      "Bankanızın bu ödemeyi onaylaması gerekiyor. Bankanızın yönlendirmesini izleyin ve yeniden deneyin.",
    checkout_card_declined:
      "Bankanız kartı reddetti. Başka bir kart kullanın veya bankanızla iletişime geçin.",
    checkout_collection_failed:
      "Ödeme tahsil edilemedi. Ayarlar, Faturalandırma bölümünden ödeme yönteminizi güncelleyin ve tekrar deneyin.",
    plan_not_available:
      "Bu plan şu anda satın alınamıyor. Başka bir plan seçin veya daha sonra tekrar bakın.",
    failed_checkout:
      "Ödeme sayfası açılamadı. Tekrar deneyin. Faturalandırmanız değişmedi.",
    failed_billing_portal:
      "Faturalandırma portalı açılamadı. Tekrar deneyin. Planınız değişmedi.",
    subscription_cancelled:
      "Abonelik iptal edildi. Faturalandırma döneminin sonuna kadar etkin kalır.",
    failed_cancel_subscription:
      "Aboneliğiniz iptal edilemedi. Tekrar deneyin. Planınız hâlâ etkin.",
    subscription_reactivated: "Abonelik yeniden etkinleştirildi",
    failed_reactivate: "Planınız yeniden etkinleştirilemedi. Tekrar deneyin.",
    daily: "Günlük",
    weekly: "Haftalık",
    biweekly: "İki Haftada Bir",
    monthly: "Aylık",
    unlimited: "Sınırsız",
    test_notification: "Test bildirimi",
    test_notification_body: "Bu, Aster Mail'den bir test bildirimidir",
    five_minutes: "5 dakika",
    fifteen_minutes: "15 dakika",
    thirty_minutes: "30 dakika",
    one_hour: "1 saat",
    two_hours: "2 saat",
    four_hours: "4 saat",
    eight_hours: "8 saat",
    five_keys: "5 anahtar",
    ten_keys: "10 anahtar",
    twenty_five_keys: "25 anahtar",
    auto_lock_after: "{{duration}} hareketsizlikten sonra otomatik kilitle",
    hours: "{{count}} saat",
    hours_one: "{{count}} saat",
    days: "{{count}} gün",
    days_one: "{{count}} gün",
    failed_get_auth_data: "Giriş bilgileriniz yüklenemedi. Tekrar deneyin.",
    downgrade: "Düşür",
    upgrade_to: "{{name}} planına yükselt",
    get_plan: "{{name}} al",
    save_percent: "%{{percent}} tasarruf",
    downgrade_to: "{{name}} planına düşür",
    payment: "Ödeme",
    cancels: "İptal tarihi",
    renews: "Yenileme tarihi",
    your_feedback: "Geri bildirim gönder",
    feedback_placeholder: "Fikrinizi veya bulduğunuz sorunu açıklayın",
    feedback_not_encrypted:
      "Geri bildirim uçtan uca şifrelenmez, bu nedenle parola, kurtarma kodu veya başka özel bilgi eklemeyin.",
    feedback_support_notice:
      "Bu form geri bildirim, fikir ve hata bildirimleri içindir. Sorularınız veya hesabınızla ilgili yardım için bunun yerine {{ email }} adresinden destek ekibine e-posta gönderin.",
    feedback_intro:
      "Bir fikir paylaşın, hata bildirin veya Aster ekibine ne düşündüğünüzü söyleyin. Geri bildirim bir destek talebi oluşturmaz. Yardım veya yanıt almak için destekle iletişime geçin.",
    support_intro:
      "Hesabınız, faturalandırma veya çözemediğiniz bir sorunla ilgili yardım için destek ekibine e-posta gönderin.",
    support_email_label: "Desteğe e-posta gönder",
    support_help_label: "Yardım merkezi",
    support_help_desc:
      "Kılavuzları ve sık sorulan soruların yanıtlarını bulun.",
    support_status_label: "Hizmet durumu",
    support_status_desc: "Aster'de kesinti olup olmadığını kontrol edin.",
    support_security_label: "Güvenlik sorunu bildir",
    sending: "Gönderiliyor...",
    send_feedback_button: "Geri Bildirim Gönder",
    thank_you_feedback: "Geri bildiriminiz için teşekkürler!",
    feedback_category_general: "Geri Bildirim",
    feedback_category_idea: "Fikir",
    feedback_category_bug: "Hata",
    too_many_requests:
      "Bunu çok hızlı yapıyorsunuz. Biraz bekleyip tekrar deneyin.",
    please_log_in_feedback: "Geri bildirim göndermek için oturum açın.",
    failed_send_feedback: "Geri bildiriminiz gönderilemedi. Tekrar deneyin.",
    other_ways_to_reach: "Destekle iletişime geç",
    reset_to_defaults: "Varsayılanlara sıfırla",
    section_reset: "Bölüm varsayılanlara sıfırlandı",
    reset_all_confirm: "Tüm ayarlar varsayılanlara sıfırlansın mı?",
    reset_section_confirm: "Bu bölüm sıfırlansın mı?",
    reset_all_type_confirm:
      "Bu işlem tüm tercihlerinizi sıfırlar. Onaylamak için SIFIRLA yazın.",
    type_to_confirm: "Onaylamak için {{text}} yazın.",
    confirm_reset: "Sıfırlamayı onayla",
    delete_account_title: "Hesabı sil",
    delete_account_permanent: "Bu işlem kalıcıdır ve geri alınamaz",
    delete_account_description:
      "Tüm e-postalarınız, klasörleriniz, kişileriniz ve şifreleme anahtarlarınız kalıcı olarak silinecektir. Bu hesapla ilişkili hiçbir veriyi kurtaramazsınız.",
    type_delete_confirm: "Silmeyi onaylamak için şunu yazın:",
    type_to_confirm_placeholder: "Onaylamak için yazın",
    enter_password_confirm: "Onaylamak için parolanızı girin:",
    verifying_credentials: "Kimlik bilgileri doğrulanıyor...",
    failed_verify_credentials:
      "Parola yanlış. Tekrar deneyin. Hesabınız değişmedi.",
    deleting_account: "Hesap siliniyor...",
    failed_delete_account:
      "Hesabınız silinemedi. Parolanızı kontrol edip tekrar deneyin. Hesabınız değişmedi.",
    error_deleting_account:
      "Hesabınız silinemedi. Kısa bir süre sonra tekrar deneyin. Sorun devam ederse hello@aster.me ile iletişime geçin.",
    "connection.title": "Bağlantı",
    "connection.description": "Aster hizmetlerine nasıl bağlanacağınızı seçin",
    "connection.title_info":
      "Aster sunucularına birden fazla yol destekler. Seçtiğiniz yol, IP adresinizi kimin görebileceğini ve isteklerin bize nasıl ulaştığını değiştirir. Mesajlarınız her durumda uçtan uca şifreli kalır.",
    "connection.direct": "Doğrudan",
    "connection.direct_description":
      "Cihazınız doğrudan Aster sunucularına bağlanır. Bu en hızlı seçenektir, ancak Aster IP adresinizi görebilir.",
    "connection.tor": "Tor",
    "connection.tor_description": "Trafiği Tor ağı üzerinden yönlendir",
    "connection.tor_snowflake": "Snowflake ile Tor",
    "connection.tor_snowflake_description":
      "Sansür direnci için Snowflake köprülerini kullan",
    "connection.cdn_relay": "CDN Relay",
    "connection.cdn_relay_description":
      "İstekler, Aster sunucularına ulaşmadan önce Aster'in Cloudflare üzerinde işlettiği bir aktarıcıdan geçer. Ağınız açısından trafik sıradan CDN trafiği gibi görünür; bu, Aster'in engellendiği yerlerde yardımcı olabilir. Aster IP adresinizi yine de görür. IP adresinizi Aster'den gizlemek için Tor kullanın.",
    "connection.status_connected": "Bağlı",
    "connection.status_connecting": "Bağlanıyor...",
    "connection.status_error":
      "Bağlantı kesildi. Otomatik olarak yeniden deneniyor.",
    "connection.status_disconnected": "Bağlantı kesildi",
    "connection.tor_unavailable_fallback":
      "Tor, Aster Mail'de kullanılamıyor, bu nedenle artık doğrudan bağlanıyorsunuz. Tor'u kullanmak için Aster Mail'i Tor Browser'da açın.",
    "connection.relay_unavailable_fallback":
      "CDN Relay bu adreste kullanılamıyor, bu nedenle artık doğrudan bağlanıyorsunuz.",
    "connection.tor_blocked":
      "Tor kapalı olduğundan Aster, trafiğinizin sızmaması için bu isteği engelledi. İsteğin geçmesine izin vermek için Tor'u açın.",
    "connection.tor_blocked_connecting":
      "Tor hâlâ bağlanıyor, bu yüzden Aster trafiğinizin sızmaması için bu isteği engelledi. Tor'un bağlanmasını bekleyip tekrar deneyin.",
    "connection.requires_native_app":
      "Masaüstü ve mobil uygulamalarda kullanılabilir",
    "connection.requires_desktop_app": "Masaüstü uygulamasında kullanılabilir",
    "connection.coming_soon": "Yakında",
    "connection.tor_warning":
      "Tüm trafik Tor ağı üzerinden yönlendirilecek. Daha yavaş performans bekleniyor.",
    domain_ownership_verification: "Alan adı sahiplik doğrulaması",
    txt_record: "TXT kaydı",
    mail_routing: "E-posta yönlendirme",
    mx_record: "MX kaydı",
    sender_policy_framework: "Gönderen Politika Çerçevesi",
    spf_record: "SPF kaydı (TXT)",
    email_signing: "E-posta imzalama",
    dkim_record: "DKIM kaydı (TXT)",
    email_authentication_policy: "E-posta kimlik doğrulama politikası",
    dmarc_record: "DMARC kaydı (TXT)",
    tls_reporting: "TLS raporlama",
    tlsrpt_record: "TLS-RPT kaydi",
    tlsrpt_description:
      "Alıcı sunucular, alan adınıza şifreli teslim başarısız olduğunda size günlük bir özet gönderir; böylece sorunları kullanıcılarınızdan önce fark edersiniz.",
    dns_instruction_set_tlsrpt_host:
      "Aşağıda gösterilen ana bilgisayar adını ana bilgisayar alanına kopyalayın",
    dns_instruction_set_tlsrpt_value:
      "TLS-RPT degerini gosterildigi gibi birebir yapistirin",
    optional_step: "Istege bagli",
    gmail_import: "Gmail",
    gmail_import_description: "Google Takeout'tan MBOX",
    outlook_import: "Outlook",
    outlook_import_description: "PST, MBOX veya EML dosyaları",
    protonmail_import: "ProtonMail",
    protonmail_import_description: "MBOX veya EML dışa aktarımı",
    any_email_import: "Herhangi bir e-posta",
    any_email_import_description: "MBOX, EML, CSV, PST dosyaları",
    search_history: "Arama geçmişi",
    folders_limit: "Klasörler",
    onboarding_compose_title: "İlk mesajınızı yazın",
    onboarding_compose_description:
      "E-posta yazmak için Yaz'ı seçin veya C tuşuna basın. Aster, mesajı göndermeden önce cihazınızda şifreler.",
    onboarding_search_title: "Her şeyi gizlilikle bulun",
    onboarding_search_description:
      "Arama kutusunu seçin veya / tuşuna basın. Sonuçları gönderene, tarihe veya eklere göre daraltabilirsiniz.",
    delete_imported_emails_confirm: "İçe aktarılan e-postalar silinsin mi?",
    import_delete_warning:
      "Bu işlem, bu içe aktarmayla gelen iletileri kalıcı olarak siler. Bunu geri alamazsın.",
    all_emails_filter: "Tüm e-postalar",
    choose_label_color: "Etiket rengini seçin",
    hex_color_value: "Onaltılık renk değeri",
    fetch_imap_folders: "IMAP klasörlerini getir",
    imap_folder_selection: "IMAP klasör seçimi",
    fetch_folders_instruction:
      'Kullanılabilir IMAP klasörlerini yüklemek için "Klasörleri Getir" düğmesine tıklayın.',
    test_incoming_connection: "Gelen posta bağlantısını test et",
    test_smtp_connection: "SMTP bağlantısını test et",
    show_sync_error_details: "Eşitleme hata ayrıntılarını göster",
    disable_two_factor_auth: "İki faktörlü kimlik doğrulamayı devre dışı bırak",
    disable_2fa_description:
      "İki adımlı doğrulamayı kapatmak için doğrulayıcı kodunuzu ve parolanızı girin. Hesabınız daha az korunur.",
    authenticator_code: "Kimlik doğrulayıcı kodu",
    disabling: "Devre dışı bırakılıyor...",
    disable_2fa: "2FA'yı devre dışı bırak",
    setup_two_factor_auth: "İki faktörlü kimlik doğrulamayı kur",
    view_guide: "Kılavuzu görüntüle",
    two_factor_guide_title: "İki faktörlü kimlik doğrulama nasıl çalışır",
    two_factor_guide_step_app:
      "Telefonunuzda tercih ettiğiniz kimlik doğrulama uygulamasını açın.",
    two_factor_guide_step_scan:
      "QR kodunu uygulamayla tarayın veya tarayamıyorsanız gizli anahtarı manuel olarak girin.",
    two_factor_guide_step_code:
      "Kurulumu tamamlamak için uygulamanın oluşturduğu 6 haneli kodu aşağıya girin.",
    verify_2fa_setup:
      "Kurulumu doğrulamak için kimlik doğrulama uygulamanızdaki 6 haneli kodu girin",
    two_factor_auth_enabled: "İki faktörlü kimlik doğrulama etkinleştirildi",
    backup_code_security_note:
      "Her yedek kod yalnızca bir kez kullanılabilir. Güvenli bir yerde saklayın.",
    delete_alias_confirmation:
      "Bu takma ad silinsin mi? Bu işlem geri alınamaz.",
    alias_too_new_title: "Bu takma ad henüz silinemez",
    alias_too_new_message:
      "Yeni takma adlar 30 gün boyunca etkin kalır. Bu takma adı {{date}} tarihinden itibaren silebilir veya takma adları hemen silmek için Supernova'ya yükseltebilirsiniz.",
    ghost_alias_too_new_title:
      "Bu hayalet takma adın süresi henüz doldurulamaz",
    ghost_alias_too_new_message:
      "Yeni hayalet takma adlar 30 gün boyunca etkin kalır. Bu takma adın süresini {{date}} tarihinden itibaren doldurabilir veya hayalet takma adların süresini hemen doldurmak için Supernova'ya yükseltebilirsiniz.",
    delete_signature_confirmation:
      "Bu imza silinsin mi? Bu işlem geri alınamaz.",
    delete_domain_confirmation:
      "Bu alan adı silinsin mi? Bu işlem geri alınamaz.",
    delete_address_confirmation:
      "Bu adres silinsin mi? Bu işlem geri alınamaz.",
    colorblind_protanopia: "Protanopi",
    enable_undo_send_label: "Göndermeyi geri almayı etkinleştir",
    cancellation_period_label: "İptal süresi (saniye)",
    delete_your_account: "Hesabınızı silin",
    delete_account_grace_note:
      "Onaylamanızın ardından hesabınız 30 gün sonra silinir. İptal etmek için bu süre dolmadan tekrar oturum açın.",
    import_choose_file_step:
      'Dosyalarınızı yüklemek için yukarıda sağlayıcınızın yanındaki "{{button}}" düğmesine tıklayın',
    auto_discover_keys_title: "Alıcı anahtarlarını otomatik bul",
    encrypt_by_default_title: "Varsayılan olarak şifrele",
    encrypt_by_default_description:
      "Alıcı doğrulanmış bir anahtar yayınladığında otomatik şifrele",
    require_encryption_title: "Şifreleme zorunlu kıl",
    require_encryption_description:
      "Bilinen anahtarları olan alıcılara şifrelenmemiş gönderimi engelle",
    show_encryption_indicators_title: "Şifreleme göstergelerini göster",
    show_encryption_indicators_description:
      "Şifreli mesajlarda kilit simgelerini göster",
    publish_keys_wkd_title: "Anahtarları WKD'ye yayınla",
    alias_pgp_title: "Takma adlarla PGP kullan",
    alias_pgp_description:
      "Bu seçenek kapalıyken, bir takma addan gönderdiğiniz e-postalar onu hesabınıza bağlayan bir PGP imzası veya anahtar bilgisi içermez.",
    publish_keys_wkd_description:
      "Birincil adresinizin anahtarını Web Key Directory aracılığıyla keşfedilebilir yapın.",
    publish_keys_wkd_not_covered:
      "WKD, takma adların veya özel alan adı adreslerinin anahtarlarını yayımlamaz. Kapsam dışı: {{addresses}}",
    publish_to_keyservers_title: "Anahtar sunucularına yayınla",
    publish_to_keyservers_description:
      "Anahtarlarınızı genel anahtar sunucularında bulunabilir yapın",
    info_forward_secrecy_title: "İletim gizliliği nedir?",
    info_forward_secrecy_description:
      "Şifreleme anahtarlarınız bir plana göre otomatik olarak döndürülür. Bu, sızan tek bir anahtarın açabileceği yeni e-posta miktarını sınırlar. E-postalarınızın tüm cihazlarınızda okunabilir kalması için hesabınız önceki anahtarlarınızı ve mesajlarınızın kopyalarını parolanızla korunmuş olarak saklar. Bu nedenle parolanızı ele geçiren biri geçmiş e-postalarınızı yine de okuyabilir.",
    info_key_rotation_interval_title: "Anahtar Döndürme Aralığı",
    info_key_rotation_interval_description:
      "Şifreleme anahtarınızın ne sıklıkla yenilendiği. Daha sık yenilemek daha güvenlidir, ancak biraz daha fazla ek yük getirir. Çoğu kişi için bir hafta uygundur.",
    info_key_history_limit_title: "Anahtar Geçmişi Sınırı",
    info_key_history_limit_description:
      "Eski e-postaların şifresini çözmeye devam edebilmeniz için Aster'ın sakladığı eski anahtar sayısı. Çok düşük ayarlarsanız son yenilemeden önceki mesajlar okunamaz hale gelebilir.",
    info_wkd_title: "WKD Nedir?",
    info_wkd_description:
      "Thunderbird veya Proton gibi e-posta uygulamalarının genel anahtarınızı otomatik bulmasını sağlayan bir standart. Kişiler manuel anahtar değişimi yapmadan şifreli mail gönderebilir.",
    info_keyservers_title: "Anahtar sunucuları nedir?",
    info_keyservers_description:
      "PGP anahtarlarının e-posta adresiyle aranabildiği herkese açık dizinler. Burada yayınlamak, herkesin anahtarınızı bulmasını sağlar. Çoğu anahtar sunucusu, yayınlanan bir anahtarı tamamen kaldırmanıza izin vermez.",
    keyserver_urls_title: "Anahtar sunucu URL'leri",
    keyserver_urls_description:
      "Varsayılan sunucuların (keys.openpgp.org) ötesinde aranacak ve yayımlanacak ek anahtar sunucuları",
    keyserver_url_placeholder: "https://keys.example.com",
    keyserver_add: "Ekle",
    keyserver_remove: "Kaldır",
    keyserver_defaults_label: "Varsayılan anahtar sunucuları",
    keyserver_custom_label: "Özel anahtar sunucuları",
    keyserver_invalid_url: "Geçerli bir HTTPS URL'si girin",
    keyserver_saved: "Anahtar sunucu listesi kaydedildi",
    keyserver_publication_status: "Yayın durumu",
    keyserver_status_published: "Yayınlandı",
    keyserver_status_not_published: "Yayınlanmadı",
    keyserver_status_awaiting: "Onay bekleniyor",
    keyserver_status_failed: "Başarısız",
    keyserver_tip_published:
      "Ortak anahtarınız anahtar sunucularında listeleniyor. Adresinizi arayan kişiler anahtarı bulabilir ve size gönderdikleri e-postaları şifreleyebilir.",
    keyserver_tip_not_published:
      "Ortak anahtarınız henüz hiçbir anahtar sunucusunda listelenmiyor. Kimse arama yaparak bulamaz, bu yüzden yalnızca başkalarının anahtarınızı arayıp size gönderdikleri e-postaları şifrelemesini istiyorsanız yayınlayın.",
    keyserver_tip_awaiting:
      "Bir anahtar sunucusu onay e-postası gönderdi. Anahtarınızı yayınlamayı tamamlamak için e-postayı açıp onaylayın.",
    keyserver_tip_failed:
      "Anahtarınız yayınlanamadı. Birkaç dakika sonra tekrar deneyin.",
    keyserver_awaiting_hint:
      "Anahtarınız yüklendi. Gelen kutunuzda keys.openpgp.org onay e-postasını bulun ve yayımlamayı tamamlamak için bağlantıya tıklayın.",
    keyserver_failed_hint:
      "Anahtar sunucusu anahtarınızı reddetti. Yeniden yayımlamayı deneyin.",
    keyserver_publish_btn: "Anahtarı yayınla",
    keyserver_republish_btn: "Anahtarı yeniden yayınla",
    keyserver_permanent_warning:
      "Yayınlanan anahtarlar çoğu sunucudan tamamen silinemez.",
    keyserver_addresses_title: "Yayımlanacak adresler",
    keyserver_addresses_hint:
      "Genel anahtarınızla birlikte listelenecek adresleri seçin. Seçilen adreslerin aynı anahtarı paylaştığını herkes görebilir. Anahtar sunucusu her adrese bir onay e-postası gönderir.",
    keyserver_key_update_failed:
      "Seçilen adresler anahtarınıza eklenemedi. Tekrar deneyin.",
    keyserver_add_custom_label: "Özel anahtar sunucusu ekle",
    info_require_encryption_title: "Şifreleme zorunlu",
    info_require_encryption_description:
      "Yalnızca uçtan uca şifrelenebilen e-postaları gönderir. Alıcının PGP anahtarı yoksa mesaj gönderilmez.",
    info_storage_format_title: "Depolama formatı hakkında",
    info_storage_format_description:
      "Aster Server, şifreli e-postalarınızı Aster'in standart depolamasında tutar. Özel IPFS ise bunları yine Aster sunucularında çalışan, içerik adresli bir depoda tutar. Her iki durumda da şifrelerini yalnızca anahtarlarınız çözebilir.",
    info_block_fonts_title: "Uzak yazı tipleri neden engellenmeli?",
    info_block_fonts_description:
      "E-postalar dış sunuculardan yazı tipi yükleyebilir. Gönderenin sunucusu IP adresinizi ve mesajı ne zaman açtığınızı görür; izleme pikseli gibi çalışır.",
    info_block_css_title: "Uzak stil sayfaları neden engellenmeli?",
    info_block_css_description:
      "E-postalardaki CSS dosyaları gizli izleyici gibi çalışır. Yüklendiğinde gönderenin sunucusuna IP'nizi, açma zamanınızı ve cihazınızı iletir.",
    info_strip_exif_title: "Görüntü meta verisi nedir?",
    info_strip_exif_description:
      "Telefon ve kameralarla çekilen fotoğraflar GPS koordinatları, cihaz modeli, zaman damgası ve objektif bilgisi gibi gizli veriler içerir. Bir resim gönderdiğinizde bu veriler de resimle birlikte gider. Aster bunları yüklemeden önce kaldırır, böylece alıcılar yalnızca pikselleri görür.",
    info_spy_pixels_title: "Casus pikseller nedir?",
    info_spy_pixels_description:
      "E-postalardaki görünmez 1x1 görüntüler. Yüklendiğinde gönderen IP'nizi, açma zamanınızı ve cihaz türünüzü görür. Aster bunları yüklenmeden önce kaldırır.",
    info_folder_lock_mode_title: "Klasör kilitleme modu",
    info_folder_lock_mode_description:
      "Oturum, klasörü uygulama kapatıldığında kilitler. Ayrılışta başka bir yere gittiğinizde hemen kilitler ve her dönüşünüzde şifre ister.",
    info_block_remote_images_title: "Uzak resimler neden engellenmeli?",
    info_block_remote_images_description:
      "Bir e-posta dış sunuculardan resim yüklediğinde, gönderen IP adresinizi ve ne zaman açtığınızı görebilir. Engellemek bu bilgiyi korur.",
    info_remote_image_loading_title: "Resim yükleme seçenekleri",
    info_remote_image_loading_description:
      "Asla: her zaman engelle. Sor: her seferinde bildirim göster. Her zaman: sormadan yükle. Resim engelleme ayarınızdaki istisnaları yönetir.",
    info_tracking_protection_title: "İzleme koruması",
    info_tracking_protection_description:
      "Açtığınız e-postaların göndericiye bilgi iletmesini engeller. Göndericiler, e-postalarını kimin ve ne zaman açtığını kaydetmek için izleme pikselleri, yazı tipleri ve CSS kullanır.",
    info_block_tracking_links_title: "İzleme bağlantıları nedir?",
    info_block_tracking_links_description:
      "Pazarlama e-postaları bağlantılarına utm_source, fbclid ve gclid gibi gizli etiketler ekler. Bu etiketler gönderene hangi kampanyadan geldiğinizi söyler ve bağlantıya tıkladığınızı doğrular. Aster bunları iletideki her bağlantıdan kaldırır; bağlantı yine aynı sayfayı açar ama geri bilgi göndermez.",
    info_two_factor_auth_title: "İki faktörlü kimlik doğrulama",
    info_two_factor_auth_description:
      "Girişe ikinci bir güvenlik katmanı ekler. Şifrenizden sonra kimlik doğrulama uygulamanızdan 6 haneli kod girersiniz.",
    info_session_timeout_title: "Oturum zaman aşımı",
    info_session_timeout_description:
      "Belirli bir süre hareketsiz kalındığında sizi otomatik çıkış yapar. Paylaşılan bilgisayarlarda veya uzaklaştığınızda koruma için kullanışlıdır.",
    info_login_alerts_title: "Giriş Uyarıları",
    info_login_alerts_description:
      "Hesabınıza yeni bir cihaz veya konumdan giriş yapıldığında size e-posta gönderir. Bu, yetkisiz erişimi erken fark etmenize yardımcı olur.",
    info_external_link_warnings_title: "Harici Bağlantı Uyarıları",
    info_external_link_warnings_description:
      "Aster dışına çıkan bir bağlantıya tıklamadan önce uyarı gösterir. Tıklamadan önce kimlik avı girişimlerini fark etmenize yardımcı olur.",
    info_auto_discover_keys_title: "Anahtarları Otomatik Keşfet",
    info_auto_discover_keys_description:
      "Bir ileti yazarken alıcılarınızın açık anahtarlarını WKD, DANE, Autocrypt ve herkese açık anahtar sunucularında arar. Aster dışından gelen imzalı bir e-postayı açtığınızda, imzayı doğrulamak için gönderenin anahtarı da aranır. Kilitleme Modunda aranmaz.",
    info_encrypt_by_default_title: "Varsayılan Olarak Şifrele",
    info_encrypt_by_default_description:
      "Alıcının anahtarı WKD veya DANE ile kendi alan adından ya da Autocrypt'ten geldiğinde giden e-postaları otomatik şifreler. Aster, yalnızca herkese açık bir anahtar sunucusunda bulunan bir anahtarı doğrulayamaz. Böyle bir anahtarı kullanmak için iletideki kilide tıklayın.",
    info_show_encryption_indicators_title: "Şifreleme Göstergeleri",
    info_show_encryption_indicators_description:
      "E-postalarda bir kilit simgesi göstererek mesajın şifreli, imzalı ya da hiçbiri olduğunu belirtir; böylece neyin korunduğunu bir bakışta görebilirsiniz.",
    info_force_dark_mode_title: "E-postalarda Koyu Mod",
    info_force_dark_mode_description:
      "Aster koyu temadayken e-posta stillerini koyu arka plan ve açık metinle kullanmak üzere yeniden yazar. Parlak beyaz e-postalar gözlerinizi yoruyorsa kullanışlıdır.",
    info_undo_send_title: "Gönderimi Geri Al",
    info_undo_send_description:
      "Gönderdikten sonra e-postayı iptal etmeniz için kısa bir süre tanır. Sayaç bitene kadar hiçbir şey gönderilmez.",
    info_spam_sensitivity_title: "Spam Hassasiyeti",
    info_spam_sensitivity_description:
      "Yüksek daha fazla spam yakalar ancak zaman zaman gerçek e-postaları da işaretleyebilir. Düşük, daha az hatalı işaretlemeyle daha fazlasını geçirir. Orta, çoğu kişi için iyi çalışır.",
    info_conversation_grouping_title: "Konuşma Gruplandırma",
    info_conversation_grouping_description:
      "Aynı konuya sahip e-postaları tek bir konuşmaya gruplar. Tek tek mesajlar arasında kaydırmadan konuşmayı takip etmeyi kolaylaştırır.",
    one_click_unsubscribe_supported: "Tek tıkla abonelik iptali destekleniyor",
    open_unsubscribe_page: "Abonelik iptal sayfasını aç",
    font_size: "Metin boyutu",
    vision: "Görüş",
    color_vision: "Renk Görüşü",
    reading: "Okuma",
    motion_layout: "Hareket ve Düzen",
    high_contrast: "Yüksek Kontrast",
    high_contrast_description: "Metin ve arka plan arasındaki kontrastı artır",
    reduce_transparency: "Saydamlığı Azalt",
    reduce_transparency_description:
      "Bulanıklık efektlerini kaldır ve kaplama opaklığını artır",
    underline_links: "Bağlantıların Altını Çiz",
    underline_links_description:
      "Daha kolay tanımlama için bağlantıların altını her zaman çiz",
    dyslexia_friendly_font: "Disleksi Dostu Yazı Tipi",
    dyslexia_friendly_font_description:
      "Okunabilirlik için tasarlanmış OpenDyslexic yazı tipini kullan",
    text_spacing: "Metin Aralığı",
    text_spacing_description:
      "Satır yüksekliğini, harf aralığını ve kelime aralığını artır",
    reduce_motion: "Hareketi Azalt",
    reduce_motion_description: "Animasyonları ve geçişleri en aza indir",
    compact_mode: "Sıkışık Mod",
    compact_mode_description: "Daha az boşlukla daha fazla içerik göster",
    enable_shortcuts_description:
      "Uygulama genelinde klavye kısayollarını kullan",
    font_size_small: "Küçük",
    font_size_default: "Varsayılan",
    font_size_large: "Büyük",
    font_size_extra_large: "Çok Büyük",
    colorblind_none: "Yok",
    colorblind_deuteranopia: "Deuteranopi",
    colorblind_tritanopia: "Tritanopi",
    colorblind_achromatopsia: "Gri Tonlama",
    create_email_alias: "E-posta Takma Adı Oluştur",
    email_aliases: "E-posta Takma Adları",
    custom_domains_label: "Özel Alan Adları",
    standard_aliases: "Standart",
    create_alias: "Takma Ad Oluştur",
    alias_address: "Takma Ad Adresi",
    generate_random: "Rastgele Oluştur",
    alias_copied: "Takma ad panoya kopyalandı",
    address_copied: "Adres panoya kopyalandı",
    set_as_primary: "Birincil adres olarak ayarla",
    primary_badge: "Birincil",
    primary_address_label: "Birincil adres",
    change_address: "Adresi değiştir",
    address_change_title: "Adresinizi değiştirin",
    address_change_intro_lead: "Devam etmeden önce nelerin değiştiğini okuyun.",
    address_change_keep_old_title: "{{email}} sizde kalır",
    address_change_keep_old_body:
      "Bu adrese gelen postalar gelen kutunuza düşmeye devam eder ve her cihazda bu adresle oturum açmayı sürdürebilirsiniz.",
    address_change_no_limit_title: "Eski adresiniz sizde kalır",
    address_change_no_limit_body:
      "Takma ad sınırına dahil edilmez, başkası alamaz ve silinemez.",
    address_change_once_title: "30 günde bir değişiklik",
    address_change_once_body:
      "Bu değişiklikten sonra {{date}} tarihinde yeniden değiştirebilirsiniz.",
    address_change_effect_alias_title: "{{email}} artık bir takma ad olmayacak",
    address_change_effect_alias_body:
      "Bu takma ad için ayarladığınız kurallar, yönlendirmeler, imzalar ve ters rumuzlar kaldırılır. Bu adrese gönderilen iletiler, artık birincil adresiniz olarak gelmeye devam eder.",
    address_change_permanent_title: "Bunu geri alamazsınız",
    address_change_permanent_body:
      "{{email}} yeniden birincil adresiniz olamaz.",
    address_change_pick_title: "Yeni adresinizi seçin",
    address_change_use_alias: "Takma adlarınızdan birini kullanın",
    address_change_alias_placeholder: "Bir takma ad seçin",
    address_change_alias_search: "Takma adlarda ara",
    address_change_alias_no_results: "Aramanızla eşleşen takma ad yok.",
    address_change_use_new: "Yeni bir adres seçin",
    address_change_name_rule:
      "3 ile 40 arasında harf, rakam veya nokta kullanın. Nokta adresin başında veya sonunda olamaz ve noktalar tekrarlanamaz.",
    address_change_name_placeholder: "adiniz",
    primary_address_info:
      "Supernova ve Family planları adresinizi 30 günde bir değiştirmenize izin verir. Eski adresiniz sizin kalır: posta almayı sürdürür ve oturum açmanızı sağlar.",
    primary_address_info_new_domain:
      "aster.me kullanıma sunulmadan önce kaydolduysanız adresinizi herhangi bir planda bir kez ücretsiz olarak aster.me'ye değiştirebilirsiniz. Supernova ve Family planları adresinizi 30 günde bir değiştirmenize izin verir. Eski adresiniz sizin kalır: posta almayı sürdürür ve oturum açmanızı sağlar.",
    address_change_checking: "Uygunluk kontrol ediliyor",
    address_change_available: "{{email}} kullanılabilir",
    address_change_unavailable: "{{email}} kullanılamaz",
    address_change_same_as_current: "Bu zaten sizin adresiniz",
    address_change_check_failed:
      "Bu adres kontrol edilemedi. Birazdan yeniden deneyin.",
    address_change_review_title: "Değişikliği gözden geçirin",
    address_change_from: "Şimdi",
    address_change_to: "Sonra",
    address_change_effect_sending:
      "Gönderdiğiniz iletiler {{email}} adresinden çıkar.",
    address_change_effect_key:
      "Şifreleme anahtarınız aynı kalır ve ikinci kimlik olarak {{email}} eklenir.",
    address_change_effect_signed_in: "Her yerde oturumunuz açık kalır.",
    address_change_effect_final:
      "Değişiklik kesindir. Devam etmek için yeni adresinizi yazın.",
    address_change_type_to_confirm: "Onaylamak için {{email}} yazın",
    address_change_password_title: "Siz olduğunuzu doğrulayın",
    address_change_password_body: "Devam etmek için parolanızı girin.",
    address_change_code_resent: "Yeni kod gönderildi.",
    address_change_code_title: "Onay kodunu girin",
    address_change_code_inbox_tab:
      "Gelen kutusuna git, onu yeni sekmede açar ve bu pencere açık kalır.",
    address_change_resume: "Adres değişikliğini tamamlayın",
    address_change_code_body:
      "{{email}} adresinde 6 haneli bir kod var. Kod 15 dakika içinde geçerliliğini yitirir.",
    address_change_code_label: "Onay kodu",
    address_change_done_title: "Adresiniz artık {{email}}",
    address_change_done_body:
      "{{email}} posta almayı ve oturum açmanızı sağlamayı sürdürür.",
    address_change_done_partial:
      "Adresiniz değişti ama şifreleme anahtarınız güncellenmeyi tamamlamadı. O zamana kadar yeni adresiniz anahtarınızda yer almaz.",
    address_change_updating_key: "Şifreleme anahtarınız güncelleniyor",
    address_change_failed: "Adresiniz değiştirilemedi. Yeniden deneyin.",
    address_change_code_too_many:
      "Çok fazla hatalı kod girildi. Yeni bir kod almak için değişikliği yeniden başlat.",
    address_change_code_expired:
      "Bu kodun süresi doldu. Yenisini almak için değişikliği yeniden başlatın.",
    address_change_taken_now:
      "Bu adresi başka biri aldı. Başka bir adres seçin.",
    address_change_code_invalid: "Bu kod doğru değil.",
    address_change_locked_plan:
      "Adres değiştirmek Supernova ve Family planlarının bir özelliğidir.",
    address_change_locked_cooldown:
      "Adresinizi {{date}} tarihinde yeniden değiştirebilirsiniz.",
    address_change_locked_cooldown_unknown:
      "Adresinizi son 30 gün içinde değiştirdiniz, bu yüzden henüz yeniden değiştiremezsiniz.",
    address_change_once_unknown:
      "Bu değişiklikten 30 gün sonra adresinizi yeniden değiştirebilirsiniz.",
    address_change_free_title: "aster.me'ye geçişiniz ücretsiz",
    address_change_free_body:
      "Bunu herhangi bir planda bir kez yapabilirsiniz. Sonraki değişikliklerde planınızın sınırı geçerlidir.",
    address_change_free_info:
      "Adresinizi herhangi bir planda bir kez ücretsiz olarak aster.me'ye değiştirebilirsiniz. Eski adresiniz sizin kalır: posta almayı sürdürür ve oturum açmanızı sağlar.",
    address_change_password_wrong: "Bu parola doğru değil.",
    address_change_not_eligible: "Şu anda adresinizi değiştiremezsiniz.",
    address_change_too_many_requests:
      "Çok fazla adres değişikliği başlattınız. Bir saat sonra yeniden deneyin.",
    address_change_resend_too_soon:
      "Yeni bir kod istemeden önce biraz bekleyin.",
    address_change_send_failed:
      "Kod gönderilemedi. Birkaç dakika sonra yeniden deneyin.",
    address_change_invalid_address:
      "Bu adres geçerli değil. Başka bir adres seç.",
    address_change_locked_account_kind:
      "Adresi yalnızca kişisel hesaplar değiştirebilir.",
    address_change_locked_custom_domain:
      "Kendi alan adınızdaki adresler buradan değiştirilemez.",
    address_change_locked_unavailable:
      "Adres değiştirme şu anda kullanılamıyor.",
    address_change_eligibility_failed:
      "Adresinizi değiştirip değiştiremeyeceğiniz denetlenemedi.",
    address_change_domain_label: "Alan adı",
    primary_address_set: "Birincil adres güncellendi",
    primary_address_reset: "Varsayılan adresine sıfırla",
    also_receives_at: "Ayrıca {{email}} adresinde alır",
    alias_grace_days: "{{days}} gün kaldı",
    domain_grace_days: "{{days}} gün kaldı",
    domain_grace_upgrade_hint: "Bu alan adını aktif tutmak için yükseltin",
    domain_shared_by: "{{owner}} tarafından paylaşıldı",
    domain_shared_hint:
      "Bu alan adı Aile planınızdaki başka bir üyeye ait. Ayarlarını yalnızca sahibi değiştirebilir.",
    domain_shared_label: "Paylaşıldı",
    alias_reserved: "Ayrılmış",
    alias_original_label: "Asıl adres",
    alias_original_hint:
      "Takma ad sınırınıza dahil edilmez ve posta almaya devam etmeniz için açık kalır.",
    alias_grace_upgrade_hint: "Bu takma adı aktif tutmak için yükseltin",
    alias_reserved_upgrade_hint:
      "Bu takma adı yeniden etkinleştirmek için yükseltin",
    invalid_address: "Geçerli bir e-posta adresi girin.",
    alias_already_taken:
      "Bu takma ad zaten kullanılıyor. Farklı bir tane deneyin.",
    alias_create_failed:
      "Bu takma ad oluşturulamadı. Tekrar deneyin. Diğer takma adlarınız değişmedi.",
    alias_generate_failed: "Takma ad oluşturulamadı. Tekrar deneyin.",
    alias_invalid:
      "Bu takma ad geçerli değil. Yalnızca harf, rakam, nokta, alt çizgi ve kısa çizgi kullanın.",
    domain_not_available:
      "Bu alan adı şu anda kullanılamıyor. Farklı bir tane deneyin.",
    failed_create_address: "Bu adres kaydedilemedi. Tekrar deneyin.",
    domain_limit_reached: "Alan Adı Sınırına Ulaşıldı",
    add_custom_domain: "Özel Alan Adı Ekle",
    domain_name_label: "Alan Adı",
    invalid_domain: "Geçerli bir alan adı girin.",
    failed_add_domain:
      "Bu alan adı eklenemedi. Tekrar deneyin. Diğer alan adlarınız değişmedi.",
    configure_dns_for: "{{domain}} için DNS yapılandırması",
    dns_instruction_login:
      "Alan adı kayıt firmanıza veya DNS sağlayıcınıza giriş yapın",
    dns_instruction_navigate: "Alan adınız için DNS yönetimine gidin",
    dns_instruction_add_txt:
      "Aşağıda gösterilen sunucu ve değerle yeni bir TXT kaydı ekleyin",
    dns_instruction_save_wait:
      "Değişikliklerinizi kaydedin ve yayılmasını bekleyin",
    dns_instruction_add_mx: "DNS ayarlarınıza yeni bir MX kaydı ekleyin",
    dns_instruction_set_priority:
      "Aşağıda gösterildiği gibi öncelik ve posta sunucusunu ayarlayın",
    dns_instruction_save: "Değişikliklerinizi kaydedin",
    dns_instruction_add_txt_settings:
      "DNS ayarlarınıza yeni bir TXT kaydı ekleyin",
    dns_instruction_set_spf: "Değeri aşağıda gösterilen SPF kaydına ayarlayın",
    dns_instruction_merge_spf:
      "Zaten bir SPF kaydınız varsa, mevcut kaydınıza include: yönergesini ekleyin",
    dns_instruction_set_dkim:
      "Değeri aşağıda gösterilen DKIM anahtarına ayarlayın",
    dns_instruction_set_dmarc_host:
      "Aşağıda gösterilen ana bilgisayar adını ana bilgisayar alanına kopyalayın",
    dns_instruction_set_dmarc_value:
      "Değeri aşağıda gösterilen DMARC politikasına ayarlayın",
    edit_external_account: "Harici hesabı düzenle",
    add_external_account: "Harici Hesap Ekle",
    edit_account: "Hesabı Düzenle",
    save_account: "Hesabı Kaydet",
    update_account_button: "Hesabı Güncelle",
    security_manual: "Elle",
    security_auto: "Otomatik",
    security_implicit: "Örtük",
    security_none_warning:
      "Şifreleme olmadan parolanız ve e-postalarınız Aster ile diğer sağlayıcınız arasında korumasız iletilebilir.",
    security_none: "Yok",
    email_required: "Bir e-posta adresi girin.",
    valid_email_required:
      "name@example.com gibi geçerli bir e-posta adresi girin.",
    incoming_server_required: "Gelen posta sunucusunu girin.",
    private_address_error:
      "Yerel veya özel bir adres değil, herkese açık bir posta sunucusu girin. Sağlayıcınızın verdiği genel ana bilgisayar adını kullanın.",
    username_required: "Bu hesap için bir kullanıcı adı girin.",
    password_required: "Bu hesap için bir parola girin.",
    connection_timeout_error:
      "5 ile 120 saniye arasında bir zaman aşımı süresi girin.",
    fill_server_first:
      "Bağlantıyı test etmek için önce sunucuyu, kullanıcı adını ve parolayı girin.",
    fill_smtp_first: "Giden sunucuyu test etmek için önce ayrıntılarını girin.",
    fill_connection_first:
      "Bağlantıyı test etmek için önce bağlantı ayrıntılarını girin.",
    connection_test_failed:
      "Bağlantı testi başarısız oldu. Aşağıdaki sunucuyu, bağlantı noktasını ve parolayı kontrol edin. Kayıtlı bağlantınız değişmedi.",
    account_updated: "Hesap güncellendi",
    account_added: "Hesap eklendi",
    account_settings_not_saved:
      "Hesap kaydedildi ancak eşitleme ve gelişmiş ayarları kaydedilmedi",
    failed_update_account:
      "Bu hesap güncellenemedi. Tekrar deneyin. Önceki ayarlarınız hâlâ geçerli.",
    failed_add_account: "Bu hesap eklenemedi. Tekrar deneyin.",
    switch_failed: "Hesaplar arasında geçiş yapılamadı. Tekrar deneyin.",
    unexpected_error: "Bir sorun oluştu. Tekrar deneyin.",
    failed_sync:
      "Eşitleme tamamlanmadı. Aster Mail otomatik olarak yeniden dener ve her iki taraftaki postanız güvende.",
    failed_delete_emails_external:
      "Bu e-postalar bağlı hesabınızdan kaldırılamadı. Tekrar deneyin.",
    failed_fetch_folders_external:
      "Bağlı hesabınızdaki klasörler yüklenemedi. Tekrar deneyin.",
    external_sign_in_rejected:
      "Posta sunucusu bu kullanıcı adını ve parolayı kabul etmedi. Bilgileri yeniden kontrol edin. Sağlayıcınız uygulama parolası istiyorsa bunun yerine onu girin.",
    external_mailbox_access_off:
      "E-posta sağlayıcınız oturum açmayı kabul etti ancak posta kutusunu açmadı. Bu hesabı kullanmak için e-posta hesabınızın ayarlarında IMAP erişimini açın ve tekrar deneyin.",
    external_server_unreachable:
      "Aster Mail bu posta sunucusuna bağlanamadı. Sunucu adını, bağlantı noktasını ve güvenlik ayarını kontrol edip yeniden deneyin.",
    external_reconnect_required:
      "Sağlayıcınız bu hesap için kayıtlı oturum açma bilgilerini artık kabul etmiyor. Hesabı kullanmaya devam etmek için yeniden bağlayın.",
    external_message_rejected:
      "Bu hesabın posta sunucusu bu iletiyi göndermeyi reddetti.",
    external_send_reconnect_required:
      "Bu hesaptan göndermek için hesabı yeniden bağlayın ve Aster Mail'in e-posta göndermesine izin verin.",
    external_provider_not_ready:
      "Sağlayıcınız oturum açmayı kabul etti ancak posta kutusunu Aster Mail için henüz açmadı. Birkaç dakika bekleyin, ardından tekrar deneyin.",
    oauth_folder_picker_title: "Eşitlenecek klasörleri seçin",
    oauth_folder_picker_description:
      "Aster Mail yalnızca seçtiğiniz klasörlerdeki e-postaları kopyalar. Gelen Kutusu zaten seçili.",
    oauth_folder_picker_load_failed: "Bu hesabın klasörleri yüklenemedi.",
    oauth_folder_picker_none_selected: "En az bir klasör seçin.",
    oauth_folder_picker_start: "Eşitlemeyi başlat",
    show_password_toggle: "Parolayı göster",
    hide_password_toggle: "Parolayı gizle",
    hide_smtp_password: "SMTP parolasını gizle",
    show_smtp_password: "SMTP parolasını göster",
    please_enter_password: "Devam etmek için parolanızı girin.",
    please_enter_2fa_code:
      "Kimlik doğrulayıcı uygulamanızdaki güncel kodu girin.",
    invalid_2fa_code:
      "Bu kod eşleşmiyor. Kimlik doğrulayıcı uygulamanızdaki güncel kodu girin.",
    incorrect_password_error:
      "Parola yanlış. Tekrar deneyin. Hesabınız kilitlenmedi.",
    failed_retrieve_auth: "Giriş bilgileriniz yüklenemedi. Tekrar deneyin.",
    failed_verify_password: "Parola yanlış. Tekrar deneyin.",
    failed_export_private_key:
      "Anahtarınız dışa aktarılamadı. Tekrar deneyin. Anahtarınız değişmedi.",
    type_regenerate: "regenerate yazın",
    client_side_encryption: "İstemci Tarafı Şifreleme",
    client_side_encryption_description:
      "Tüm şifreleme, veriler cihazınızdan ayrılmadan önce tarayıcınızda gerçekleşir",
    zero_knowledge_storage: "Sıfır Erişimli Depolama",
    zero_knowledge_storage_description:
      "Saklanan postalarınız yalnızca sizde bulunan anahtarlarla şifrelenir.",
    email_content_attachments: "E-posta içeriği ve ekler",
    folder_names_structure: "Klasör adları ve yapısı",
    drafts_signatures: "Taslaklar ve imzalar",
    contact_information_label: "Kişi bilgileri",
    auto_discover_keys_description:
      "Yazarken alıcı anahtarlarını WKD, DANE ve anahtar sunucularında ara",
    key_published_wkd: "Anahtar WKD'ye yayınlandı",
    key_removed_wkd: "Anahtar WKD'den kaldırıldı",
    failed_publish_wkd:
      "Genel anahtarınız genel dizinde yayımlanamadı. Tekrar deneyin. Anahtarlarınız değişmedi.",
    failed_remove_wkd:
      "Anahtarınız genel dizinden kaldırılamadı. Tekrar deneyin.",
    key_published_keyserver: "Anahtar sunucuya yayınlandı",
    keyserver_publish_unconfirmed:
      "Yayınlama isteği gönderildi ancak durum doğrulanamadı.",
    failed_publish_keyserver:
      "Genel anahtarınız anahtar sunucusunda yayımlanamadı. Tekrar deneyin.",
    mailto_unregister_manual:
      "Aster Mail'in mailto bağlantılarını açmasını durdurmak için işleyiciyi tarayıcı ayarlarınızdan kaldırın.",
    failed_save_setting: "Bu ayar kaydedilemedi. Tekrar deneyin.",
    keys_cannot_remove_keyservers:
      "Bir anahtar genel anahtar sunucusuna gönderildikten sonra kaldırılamaz. Yayımlamadan önce bunu dikkatlice değerlendirin.",
    copied_to_clipboard: "Panoya kopyalandı",
    category_storage_limits: "Depolama ve Sınırlar",
    category_email_features: "E-posta Özellikleri",
    category_organization: "Düzenleme",
    category_security_plans: "Güvenlik",
    category_privacy: "Gizlilik",
    category_import_export: "İçe ve Dışa Aktarma",
    category_support: "Destek",
    category_apps_integrations: "Uygulamalar ve Entegrasyonlar",
    feature_secure_storage: "Güvenli depolama",
    feature_max_attachment: "Maksimum ek boyutu",
    feature_daily_send_limit: "Günlük gönderim sınırı",
    feature_email_retention: "E-posta saklama",
    feature_e2e_encryption: "Uçtan uca şifreleme",
    feature_zero_knowledge: "Sıfır erişim mimarisi",
    feature_email_aliases: "E-posta takma adları",
    feature_custom_domains: "Özel alan adları",
    feature_scheduled_sending: "Zamanlanmış gönderim",
    feature_undo_send: "Göndermeyi geri al",
    feature_read_receipts: "Okundu bilgileri",
    feature_email_templates: "E-posta şablonları",
    feature_auto_responder: "Otomatik yanıtlayıcı",
    feature_smart_folders: "Akıllı klasörler",
    feature_advanced_search: "Gelişmiş arama",
    feature_contacts: "Kişiler",
    feature_contact_groups: "Kişi grupları",
    feature_two_factor: "İki faktörlü kimlik doğrulama",
    feature_recovery_codes: "Kurtarma kodları",
    feature_password_folders: "Parola korumalı klasörler",
    feature_session_management: "Oturum yönetimi",
    feature_login_notifications: "Giriş bildirimleri",
    feature_encrypted_exports: "Şifreli dışa aktarımlar",
    feature_hardware_key: "Donanım anahtarı desteği",
    feature_no_ads: "Reklam yok",
    feature_no_tracking: "İzleme yok",
    feature_anonymous_signup: "Anonim kayıt",
    feature_tor_support: "Tor desteği",
    feature_link_tracking: "Bağlantı izleme koruması",
    feature_remote_image_blocking: "Uzak görsel engelleme",
    feature_import_gmail: "Gmail'den içe aktar",
    feature_import_outlook: "Outlook'tan içe aktar",
    feature_export_emails: "E-postaları dışa aktar",
    feature_export_contacts: "Kişileri dışa aktar",
    feature_help_center: "Yardım merkezi erişimi",
    feature_community_forum: "Topluluk forumu",
    feature_email_support: "E-posta desteği",
    feature_priority_support: "Öncelikli destek",
    feature_response_time: "Yanıt süresi",
    feature_web_app: "Web uygulaması",
    feature_android_app: "Android uygulaması",
    feature_desktop_app: "Masaüstü uygulaması",
    feature_browser_extension: "Tarayıcı eklentisi",
    feature_caldav: "Aster Calendar",
    feature_labels: "Etiketler",
    feature_mbox_import: "MBOX içe aktarma",
    feature_two_factor_auth: "İki faktörlü kimlik doğrulama",
    feature_password_protected_folders: "Parola korumalı klasörler",
    feature_link_tracking_protection: "Bağlantı izleme koruması",
    feature_ios_app: "iOS uygulaması",
    feature_imap_smtp: "IMAP/SMTP erişimi",
    feature_caldav_calendar: "Aster Calendar",
    feature_api_access: "API erişimi",
    feature_100_emails: "100 e-posta",
    feature_200_emails: "200 e-posta",
    feature_500_emails: "500 e-posta",
    feature_10_seconds: "10 saniye",
    feature_30_seconds: "30 saniye",
    feature_60_seconds: "60 saniye",
    feature_30_days: "30 gün",
    feature_1_year: "1 yıl",
    feature_48_hours: "48 saat",
    feature_24_hours: "24 saat",
    plan_personal: "Kişisel",
    plan_starter: "Başlangıç",
    plan_pro: "Profesyonel",
    plan_free: "Ücretsiz",
    per_month: "/ay",
    for_life: "ömür boyu",
    back_to_plans: "Planlara dön",
    compare_all_features: "Tüm özellikleri karşılaştır",
    continue_with_plan: "{{plan}} ile devam et",
    select_your_plan: "Planınızı seçin",
    plan_features: "{{plan}} özellikleri",
    all_plans_include_privacy:
      "Tüm planlar temel gizlilik ve güvenlik özelliklerimizi içerir.",
    upgrade_downgrade_anytime:
      "Ayarlarınızdan istediğiniz zaman yükseltme veya düşürme yapın.",
    features: "Özellikler",
    protect_folder: "Klasörü Koru",
    unlock_folder: "Klasörün Kilidini Aç",
    change_folder_password: "Parolayı Değiştir",
    remove_folder_password: "Parolayı Kaldır",
    folder_password: "Klasör Parolası",
    set_password: "Parola Belirle",
    unlock_button: "Kilidi Aç",
    update_password_button: "Parolayı Güncelle",
    remove_protection: "Korumayı Kaldır",
    submit: "Gönder",
    enter_strong_password: "Güçlü bir parola girin",
    re_enter_password: "Parolanızı tekrar girin",
    keep_saved_password: "Kayıtlı parolayı korumak için boş bırakın",
    enter_your_password: "Parolanızı girin",
    enter_current_password_folder: "Mevcut parolayı girin",
    enter_new_password_folder: "Yeni parolayı girin",
    re_enter_new_password: "Yeni parolayı tekrar girin",
    enter_password_to_confirm: "Onaylamak için parolanızı girin",
    password_min_8: "En az 8 karakter kullanın.",
    passwords_do_not_match_folder: "Parolalar eşleşmiyor. Yeniden girin.",
    choose_stronger_password:
      "Bu parola zayıf. Daha uzun veya daha çeşitli bir parola kullanın.",
    enter_password_required: "Devam etmek için parolanızı girin.",
    enter_current_password_required: "Mevcut parolanızı girin.",
    new_password_min_8: "En az 8 karakter kullanın.",
    new_passwords_do_not_match: "Parolalar eşleşmiyor. Yeniden girin.",
    choose_stronger_new_password:
      "Bu parola zayıf. Daha uzun veya daha çeşitli bir parola kullanın.",
    enter_password_confirm_required: "Devam etmek için parolanızı girin.",
    no_password_recovery_title: "Bu parola kurtarılamaz.",
    no_password_recovery_desc:
      "Bu parolayı unutursanız bu klasörü kimse sizin için kurtaramaz. Parolayı güvenli bir yerde saklayın.",
    folder_protected_desc:
      "Bu klasör korumalıdır. İçeriğine erişmek için parolanızı girin.",
    remove_protection_warning_title: "Bu klasörün parolasını kaldır",
    remove_protection_warning_desc:
      "Bundan sonra hesabınıza giriş yapan herkes bu klasörü ayrı bir parola olmadan okuyabilir. Hesabınızın da iyi korunduğundan emin olun.",
    password_strength_label: "Parola gücü",
    all_emails_conversations: "Tüm e-postalar ve görüşmeler",
    drafts_templates: "Taslaklar ve şablonlar",
    custom_folders_labels: "Özel klasörler ve etiketler",
    contacts_address_book: "Kişiler ve adres defteri",
    account_preferences_settings: "Hesap tercihleri ve ayarları",
    encryption_keys_security: "Şifreleme anahtarları ve güvenlik verileri",
    delete_confirmation_word: "SİL",
    type_delete_placeholder: "Buraya {word} yazın",
    enter_your_password_placeholder: "Parolanızı girin",
    macos: "macOS",
    windows_linux: "Windows/Linux",
    font_size_description:
      "E-posta metninin ve uygulamadaki bazı metinlerin boyutunu değiştirir. Her şeyi büyütmek için tarayıcınızın yakınlaştırma özelliğini kullanın.",
    font_size_reset: "Sıfırla",
    font_size_decrease: "Daha küçük metin",
    font_size_increase: "Daha büyük metin",
    font_size_description_desktop:
      "E-posta metninin ve uygulamadaki bazı metinlerin boyutunu değiştirir. Her şeyi büyütmek için Görünüm bölümünde Arayüz boyutu ayarını değiştirin.",
    interface_zoom: "Arayüz boyutu",
    interface_zoom_description:
      "Uygulama genelinde metinleri, simgeleri ve boşlukları büyütür veya küçültür.",
    interface_zoom_shortcut:
      "Boyutu klavyeyle değiştirmek için Ctrl+Artı veya Ctrl+Eksi tuşlarına basın. Sıfırlamak için Ctrl+0 tuşlarına basın.",
    interface_zoom_shortcut_mac:
      "Boyutu klavyeyle değiştirmek için Command+Artı veya Command+Eksi tuşlarına basın. Sıfırlamak için Command+0 tuşlarına basın.",
    vision_description: "Gelişmiş görünürlük ve kontrast ayarları",
    color_vision_description:
      "Renk görüşü eksiklikleri için arayüzü uyarlamak üzere renk filtreleri uygulayın",
    reading_description:
      "Okunabilirliği artırmak için yazı tipini ve aralığı ayarlayın",
    motion_layout_description:
      "Animasyonları ve arayüz yoğunluğunu kontrol edin",
    keyboard_shortcuts_description:
      "Yaygın işlemler için klavye kısayollarını kullanın",
    manage_encryption_description:
      "Şifreleme anahtarlarınızı ve hesap kurtarmanızı yönetin",
    password_required_title: "Parola Gerekli",
    enter_password_view_settings:
      "Şifreleme ayarlarını görüntülemek için parolanızı girin",
    created_date: "Oluşturulma tarihi: {{date}}",
    export_public_key_label: "Genel Anahtarı Dışa Aktar",
    export_private_key_label: "Özel Anahtarı Dışa Aktar",
    export_private_key_warning:
      "Dosyayı güvenli bir yerde saklayın ve asla paylaşmayın. Dosyaya sahip olan herkes postanızı okuyabilir.",
    export_two_factor_hint:
      "Hesabınız iki adımlı doğrulama kullanıyor. Devam etmek için kimlik doğrulama uygulamanızdaki güncel kodu girin.",
    verify_identity_export:
      "Özel anahtarınızı dışa aktarmak için kimliğinizi doğrulayın",
    two_fa_code_label: "2FA Kodu",
    codes_remaining_count: "{{total}} üzerinden {{remaining}} kaldı",
    codes_used_count: "{{used}} kullanıldı",
    running_low_warning:
      "Kurtarma kodlarınız azalıyor. Yeni bir set oluşturun ve güvenli bir yerde saklayın.",
    download_pdf: "PDF İndir",
    regenerate_codes_label: "Kodları Yeniden Oluştur",
    regenerate_codes_warning:
      "Mevcut kurtarma kodlarınız, yenilerini oluşturduğunuz anda çalışmayı bırakır. Bu pencereyi kapatmadan önce yeni seti güvenli bir yere kaydedin. Yazın",
    end_to_end_encrypted: "Uçtan Uca Şifreli",
    all_data_protected:
      "Saklanan postalarınız yalnızca sizde bulunan anahtarlarla şifrelenir. Aster adresler ve saatler gibi teslim bilgilerini görebilir.",
    pgp_compatible: "PGP Uyumlu",
    pgp_compatible_description:
      "PGP kullanan herkese şifreli e-posta gönderin.",
    emails_decrypted: "Şifresi çözülen e-postalar",
    last_decryption: "Son şifre çözme",
    encryption_behavior: "Şifreleme Davranışı",
    control_encryption_description:
      "Şifrelemenin e-postalarınıza nasıl uygulanacağını kontrol edin",
    encryption_title: "Şifreleme",
    alias_limit_all_used:
      "Mevcut planınızda {{count}} takma addan {{used}} tanesini kullandınız.",
    alias_forwards_description:
      "Gelen kutunuza yönlendiren yeni bir adres oluşturun.",
    address_label: "Adres",
    display_name_sender_note:
      "Bu takma addan yanıt verdiğinizde gönderen adı olarak gösterilir.",
    aliases_description:
      "Ana gelen kutunuza yönlendiren alternatif e-posta adresleri oluşturun. Gizliliğinizi korumak veya gelen postaları düzenlemek için kullanın.",
    twin_address_reserved: "Size ayrıldı",
    twin_address_available: "Kullanımınıza açık",
    twin_address_reserved_multiple: "{{ count }} alan adında size ayrıldı",
    twin_address_create: "Takma ad oluştur",
    twin_address_dismiss: "Kapat",
    custom_domain_addresses_note:
      "Doğrulanmış özel alan adlarınızda da adresler oluşturabilirsiniz.",
    alias_taken_try_different:
      "Bu takma ad zaten alınmış. Farklı bir ad deneyin.",
    upgrade_plan_more_aliases:
      "Daha fazla takma ad oluşturmak ve daha fazla özellik edinmek için planınızı yükseltin.",
    upgrade_plan_more_domains:
      "Daha fazla alan adı eklemek ve daha fazla özellik edinmek için planınızı yükseltin.",
    custom_domains_not_available: "Özel alan adları kullanılamıyor",
    no_aliases_yet:
      "Henüz ek takma ad yok. Gizliliğinizi korumak için bir tane oluşturun.",
    no_domains_yet: "Henüz özel alan adı yok",
    add_first_domain: "Başlamak için ilk özel alan adınızı ekleyin",
    continue_setup: "Kuruluma devam et",
    verified_count: "{{count}}/5 doğrulandı",
    domain_receives_mail_send_pending:
      "Posta alıyor. Bu alan adından göndermek için kurulumu tamamlayın.",
    used_count: "{{current}} / {{max}} kullanıldı",
    domains_usage_tip:
      "Planınızdaki {{max}} alan adından {{current}} tanesini kullandınız.",
    domains_app_what_you_can_do: "Neler yapabilirsiniz",
    domains_app_know_heading: "Bilmenizde fayda var",
    domains_app_know_middleman_title: "Kayıt kuruluşu işlemlerini Aster sizin için yürütür",
    domains_app_know_middleman_desc:
      "Aster, alan adınızı ICANN onaylı bir kayıt kuruluşu olan NameSilo üzerinden kaydeder ve yönetir. Yalnızca Aster ile çalışırsınız ve ayrı bir kayıt kuruluşu hesabına hiçbir zaman ihtiyaç duymazsınız.",
    domains_app_know_privacy_title: "Bilgileriniz gizli kalır",
    domains_app_know_privacy_desc:
      "Aster, alan adı uzantısını yöneten kurumun izin verdiği durumlarda iletişim bilgilerinizi herkese açık WHOIS dizininin dışında tutar. Birkaç uzantı bilgilerin herkese açık olmasını zorunlu kılar ve Aster bu uzantılarda bilgileri gizleyemez.",
    domains_app_know_accurate_title: "Kayıt bilgileri doğru olmalıdır",
    domains_app_know_accurate_desc:
      "ICANN kuralları, her alan adı için doğru iletişim bilgileri gerektirir. Yanlış bilgi içeren bir alan adı askıya alınabilir.",
    domains_app_know_transfer_title: "Yeni alan adları 60 gün boyunca kilitlidir",
    domains_app_know_transfer_desc:
      "ICANN kuralları, her yeni kaydı ve transferi 60 gün boyunca kilitler. Bu sürenin ardından alan adını başka bir kayıt kuruluşuna taşıyabilirsiniz.",
    domains_app_know_renew_title: "Yenileme, adreslerinizin çalışmasını sağlar",
    domains_app_know_renew_desc:
      "Yenileme fiyatını ödeme yapmadan önce görürsünüz. Bir alan adının süresi dolarsa web sitesi ve e-posta adresleri çalışmayı durdurur. Bu nedenle otomatik yenilemeyi açın veya alan adını kendiniz yenileyin.",
    domains_app_know_refund_title: "Kayıt işlemleri kesindir",
    domains_app_know_refund_desc:
      "Ödeme yapmadan önce adı kontrol edin. Alan adı, Aster kaydetmeden önce kullanılamaz hale gelirse ücretiniz otomatik olarak iade edilir.",
    domains_app_info_dns:
      "DNS kayıtları, e-postalarınızın nereye teslim edileceğini ve sizden geldiğinin nasıl kontrol edileceğini internete bildiren herkese açık ayarlardır. MX kayıtları e-posta alımını sağlar. SPF, DKIM ve DMARC, diğer sunucuların alan adınızdan gelen e-postalara güvenmesine yardımcı olur.",
    domains_app_info_whois:
      "WHOIS, bir alan adını kimin kaydettirdiğini listeleyen herkese açık bir dizindir. Aster, alan adı uzantısını yöneten kurumun izin verdiği durumlarda bilgilerinizi bu dizinin dışında tutar.",
    domains_app_info_icann:
      "ICANN, alan adlarına ilişkin kuralları belirleyen, kâr amacı gütmeyen kuruluştur. Her kayıt kuruluşu bu kurallara uymak zorundadır.",
    domains_app_info_lock:
      "Kayıt kuruluşu kilidi, alan adının başka bir kayıt kuruluşuna taşınmasını engeller. ICANN, yeni bir kayıt veya transferden sonraki ilk 60 gün boyunca bu kilidi zorunlu tutar.",
    domains_app_terms: "Hizmet şartları",
    domains_app_moved_note:
      "Mevcut alan adlarınız otomatik olarak Aster Domains'e taşındı. Hiçbir şey değişmedi, bu yalnızca aynı alan adları için yeni bir arayüz.",
    domain_action_hide_records: "DNS kayıtlarını gizle",
    domain_action_manage_dns: "DNS kayıtlarını düzenle",
    domain_action_registration: "Yenileme ve kayıt",
    domains_app_process_heading: "Nasıl çalışır",
    domains_app_step_choose_title: "Choose a domain",
    domains_app_step_choose_desc:
      "Bir ad arayın, alan adınızı buraya transfer edin veya kendi alan adınızı bağlayın.",
    domains_app_step_register_title: "Ödeyin ve kaydedin",
    domains_app_step_register_desc:
      "Aster registers it for you, with no separate registrar account.",
    domains_app_step_dns_title: "DNS'i ayarlayın",
    domains_app_step_dns_desc: "Aster, e-posta kayıtlarınızı ekler ve kontrol eder.",
    domains_app_step_address_title: "Adres ekleyin",
    domains_app_step_address_desc:
      "Alan adında adresler oluşturun ve bunları Aster Mail'de kullanın.",
    domains_app_step_renew_title: "Renew",
    domains_app_step_renew_desc:
      "Önce fiyatı görün, ardından otomatik yenilemeyi açın.",
    domains_app_title: "Aster Domains",
    domains_app_intro:
      "Alan adlarını kaydedin, DNS'inizi yönetin ve DNS sağlayıcınız olarak Aster ile her şeyi tek yerden yürütün.",
    domains_app_register_title: "Yeni alan adları kaydedin",
    domains_app_register_desc:
      "Bir alan adı arayın ve satın alın. Aster, e-posta DNS kayıtlarınızı sizin için ayarlar.",
    domains_app_transfer_title: "Alan adlarını Aster'a transfer edin",
    domains_app_transfer_desc:
      "Sahip olduğunuz bir alan adını Aster'a taşıyın ve tek yerden yönetin.",
    domains_app_dns_title: "DNS'inizi yönetin",
    domains_app_dns_desc:
      "Aster'dan ayrılmadan kayıtları düzenleyin, e-posta kurulumunuzu kontrol edin ve yenilemeleri yönetin.",
    domains_app_connect_title: "Sahip olduğunuz bir alan adını bağlayın",
    domains_app_connect_desc:
      "Kayıt kuruluşunuzu değiştirmeden alan adını Aster Mail adresleriyle kullanın.",
    domains_app_more_note:
      "Aster Domains'e yeni hizmetler ekleyebiliriz ve bunların bazıları Aster hesabınızla ücretsiz olabilir.",
    domains_app_open: "Aster Domains'i aç",
    domains_app_path_heading: "Hangisi sizin için geçerli?",
    domains_app_path_own_title: "Zaten bir alan adım var",
    domains_app_path_own_desc:
      "Alan adınızı mevcut kayıt kuruluşunuzda tutun. Aster, orada eklemeniz gereken DNS kayıtlarını gösterir ve ardından bunları sizin için kontrol eder.",
    domains_app_manage_cta: "Alan adlarımı yönet",
    domains_app_path_own_cta: "Alan adımı ekle",
    domains_app_path_buy_title: "I need a domain",
    domains_app_path_buy_desc:
      "Bir ad arayın ve Aster'dan satın alın. Tüm DNS kayıtlarını sizin için ayarlarız, böylece hiçbir şey kopyalamanız gerekmez.",
    domains_app_path_buy_cta: "Buy a domain",
    domains_app_learn_more: "Daha fazla bilgi",
    app_version_tip:
      "Bu, mevcut sürüm numaranızdır. Hangi {{product}} sürümünü kullandığınızı gösterir. Bildiriminizi doğru sürümle eşleştirebilmemiz için destek ekibiyle iletişime geçerken bu numarayı ekleyin ve güncelleme olup olmadığını görmek için Ayarlar'a bakın.",
    alias_usage_remaining: "Planınızda {{count}} takma ad kaldı",
    alias_usage_remaining_one: "Planınızda {{count}} takma ad kaldı",
    alias_usage_remaining_other: "Planınızda {{count}} takma ad kaldı",
    alias_cap_upsell_benefit:
      "{{plan}}, aylık {{price}} karşılığında {{aliases}} takma ad sunar.",
    alias_cap_upsell_benefit_unlimited:
      "{{plan}}, aylık {{price}} karşılığında sınırsız takma ad sunar.",
    alias_cap_upsell_alternative:
      "Daha fazlasına ihtiyacınız varsa {{plan}} takma ad sınırını kaldırır.",
    alias_cap_upsell_title: "Daha fazla takma ad alın",
    alias_cap_upsell_cta: "{{plan}} planına yükseltin",
    special_offer_button: "Özel teklif",
    special_offer_title: "Gizli e-posta, yarı fiyatına",
    special_offer_subtitle: "İlk 12 ayda %50 indirim",
    special_offer_terms: "İlk {{months}} ayda %{{percent}} indirim",
    special_offer_price_period: "aylık",
    special_offer_save_badge: "%{{percent}} tasarruf edin",
    special_offer_unavailable:
      "Bu teklif artık geçerli değil. Normal fiyatla yükseltme yapmaya devam edebilirsiniz.",
    special_offer_checkout_error: "Ödeme başlatılamadı. Tekrar deneyin.",
    special_offer_was_price: "Önceki fiyat: aylık {{price}}",
    special_offer_original_price: "Normal fiyat: {{price}}",
    special_offer_cta: "%{{percent}} indirimi alın",
    special_offer_feature_aliases: "Sınırsız takma ad",
    special_offer_feature_vanguard: "Vanguard ile gelişmiş güvenlik",
    special_offer_feature_storage: "500 GB şifreli depolama",
    special_offer_why_body:
      "Aster, küçük bir ekibe sahip bağımsız bir şirkettir ve desteğiniz bizim için çok değerlidir. Abonelikler hizmetin çalışmasını sağlar ve Aster'ı her gün özenle geliştirmeye devam etmemize olanak tanır. Bu teklif başlamanızı kolaylaştırır.",
    special_offer_why_label: "Neden bu teklif?",
    special_offer_feature_vanguard_body:
      "Uygulama kilidi ve gelişmiş gizlilik koruması.",
    special_offer_feature_domains_body:
      "Kendi alan adlarınızdaki adreslerden gönderin.",
    special_offer_feature_domains: "30'a kadar özel alan adı",
    special_offer_feature_storage_body: "Yıllarca e-posta ve dosya için yer.",
    special_offer_feature_aliases_body: "Her siteye ayrı bir adres verin.",
    special_offer_fine_print:
      "İlk {{months}} ay boyunca aylık {{offer_price}} ödersiniz. Ardından planınız, Ayarlar bölümünden iptal edene kadar aylık {{price}} olarak yenilenir.",
    special_offer_dismiss: "Bu teklifi bir daha gösterme",
    special_offer_dismissed_toast: "Bunu bir daha göstermeyeceğiz.",
    special_offer_success_title: "Teşekkürler. Artık Nova kullanıyorsunuz.",
    special_offer_success_body:
      "Abone olduğunuz için teşekkürler. Desteğiniz bizim için çok değerli.",
    special_offer_hero_duration: "{{months}} ay boyunca",
    special_offer_price_period_year: "yıllık",
    special_offer_hero_duration_year: "ilk yıl için",
    special_offer_fine_print_year:
      "İlk yıl için {{offer_price}} ödersiniz. Ardından planınız, Ayarlar bölümünden iptal edene kadar yıllık {{price}} olarak yenilenir.",
    special_offer_billing_period: "Faturalandırma dönemi",
    special_offer_black_friday_title:
      "Black Friday: {{months}} ay boyunca %{{percent}} indirim",
    special_offer_black_friday_body:
      "Herhangi bir yıllık planı veya Star dışındaki herhangi bir aylık planı ilk {{months}} ay boyunca %{{percent}} indirimle alın.",
    holiday_offer_hero_off: "İNDİRİM",
    holiday_offer_hero_first_months: "ilk {{months}} ayınız için",
    holiday_offer_title:
      "Yılbaşı teklifi: {{months}} ay boyunca %{{percent}} indirim",
    holiday_offer_body:
      "Tüm yıllık planlarda veya Star dışındaki tüm aylık planlarda ilk {{months}} ayınızda %{{percent}} indirim kazanın.",
    holiday_offer_mode_label: "Teklif kimin için",
    holiday_offer_for_me: "Kendim için",
    holiday_offer_as_gift: "Hediye olarak",
    holiday_gift_choose_plan: "Hediye edilecek planı seçin",
    holiday_gift_for_term: "{{term}} için",
    gift_term_1_month: "1 ay",
    gift_term_3_months: "3 ay",
    gift_term_6_months: "6 ay",
    gift_term_1_year: "1 yıl",
    gift_length_label: "Hediye süresi",
    gift_star_min_term: "3 ay ve üzeri için kullanılabilir",
    gift_button_hide: "Hediye düğmesini gizle",
    gift_button_dont_show: "Hediye düğmesini bir daha gösterme",
    gift_button_hidden_toast: "Hediye düğmesi gizlendi.",
    gift_error_limit_reached:
      "Bu teklif için alınabilecek en fazla sayıda hediyeyi aldınız.",
    gift_error_checkouts_open:
      "Tamamlanmamış birkaç hediye ödemeniz var. Daha sonra tekrar deneyin.",
    gift_error_unavailable: "Hediyeler şu anda kullanılamıyor.",
    gift_error_already_redeemed: "Bu hediye zaten kullanıldı.",
    gift_error_void: "Bu hediye artık geçerli değil.",
    gift_error_not_found:
      "Bu hediye bağlantısı geçersiz. Bağlantının tamamını kopyaladığınızdan emin olun.",
    gift_error_own_purchase:
      "Satın aldığınız bir hediyeyi kullanamazsınız. Bağlantıyı hediyenin sahibine gönderin.",
    gift_error_recipient_has_plan:
      "Bu hesapta zaten ücretli bir plan var. Bu hediyeyi kullanmak için ücretsiz plandaki bir hesapla oturum açın.",
    gift_error_generic: "Bir sorun oluştu. Tekrar deneyin.",
    gift_status_ready: "Göndermeye hazır",
    gift_status_redeemed: "Kullanıldı",
    gift_status_void: "Artık geçerli değil",
    gift_link_copied: "Hediye bağlantısı kopyalandı",
    gift_row_title: "{{plan}}, {{term}}",
    gift_copy_link: "Bağlantıyı kopyala",
    gift_buy_unavailable: "Hediyeler şu anda satışta değil.",
    gift_purchase_received:
      "Satın aldığınız için teşekkürler. Hediye bağlantınız birazdan burada görünecek.",
    gift_purchase_cancelled: "Ödeme iptal edildi. Sizden ücret alınmadı.",
    gift_back_to_mail: "Mail'e dön",
    gift_page_title: "Hediyeler",
    gift_page_body:
      "Her bağlantıyı ilgili kişiye gönderin. Kullanmak için oturum açar veya hesap oluşturur.",
    gift_pending:
      "Ödemeniz onaylanıyor. Hediye bağlantınız kısa süre içinde burada görünecek.",
    gift_buy_title: "Hediye ver",
    gift_redeem_unavailable_title: "Bu hediye kullanılamıyor",
    gift_redeemed_title: "Artık {{plan}} planınız var",
    gift_redeemed_body: "Hediyeniz {{term}} boyunca geçerlidir.",
    gift_open_mail: "Aster Mail'i aç",
    gift_redeem_title: "Size Aster {{plan}} hediye edildi",
    gift_redeem_body:
      "Biri size {{term}} Aster {{plan}} hediye etti. Kullanmak için ücretsiz plandaki bir hesapla oturum açın.",
    gift_redeem_cta: "Hediyeyi kullan",
    gift_redeem_fine_print: "Hediye, oturum açtığınız hesaba uygulanır.",
    gift_create_account: "Hesap oluştur",
    gift_sign_in: "Oturum aç",
    gift_billing_entry_title: "Aster'ı hediye edin",
    gift_billing_entry_body:
      "Başkası için Aster satın alın ve kullanması için bir bağlantı gönderin.",
    gift_billing_entry_cta: "Hediye ver",
    gift_hero_line: "Aster'ı %{{percent}} daha ucuza hediye edin",
    gift_modal_title: "Birine Aster hediye edin",
    gift_page_headline: "Aster'ı %{{percent}} daha ucuza hediye edin",
    gift_recipient_benefit:
      "Reklamsız, özel ve şifreli bir gelen kutusu ile takvim alır.",
    gift_offer_ends_on: "Teklif {{date}} tarihinde sona eriyor",
    gift_features_title: "{{plan}} ile neler gelir",
    gift_cta_full: "{{term}} {{plan}} planını {{price}} karşılığında hediye et",
    gift_how_it_works: "Bir kez ödeyin. Hediye asla yenilenmez.",
    gift_page_lead:
      "Bir arkadaşınıza veya aile üyenize uçtan uca şifrelemeyle korunan özel e-posta ve özel takvim hediye edin. Bir plan ve süre seçin, bir kez ödeyin ve hediye bağlantısını gönderin. Aster'da reklam ve yatırımcı yoktur, bu nedenle her hediye bundan sonrasını finanse etmeye yardımcı olur.",
    gift_history_title: "Hediyeleriniz",
    special_offer_ends_in: "{{time}} sonra sona erer",
    special_offer_not_on_star_monthly: "Star aylık planında geçerli değildir",
    special_offer_renews_at:
      "{{months}} ay sonra {{price}} fiyatıyla yenilenir",
    special_offer_prices_in_usd:
      "Fiyatlar ABD doları (USD) cinsindendir ve ödemeyi bu para biriminde yaparsınız.",
    special_offer_success_title_plan:
      "Teşekkürler. Artık {{plan}} kullanıyorsunuz.",
    special_offer_choose_plan: "Plan seçin",
    plan_billing_terms:
      "Abonelikler, siz iptal edene kadar standart fiyattan otomatik olarak yenilenir. İstediğiniz zaman Ayarlar bölümünden iptal edebilirsiniz.",
    upgrade_offer_note: "%{{percent}} indiriminiz ödeme sırasında uygulanır.",
    dns_records_for_domain: "Bu alan adı için DNS kayıtları:",
    add_dns_records_description:
      "Sahipliği doğrulamak ve e-postayı etkinleştirmek için bu DNS kayıtlarını alan adı kayıt firmanıza ekleyin:",
    domains_description:
      "Adres oluşturmak ve alan adınızdan e-posta göndermek için kendi alan adınızı ekleyin. Doğrulanmış alan adları takma ad alan adı seçicisinde görünür.",
    domains_page_description:
      "Aster Mail ile kendi alan adınızı kullanın. Zaten sahip olduğunuz bir alan adını ekleyin veya yeni bir alan adı satın alın, Aster Mail DNS'i sizin için ayarlar. Doğrulanmış alan adları takma ad alan adı seçicisinde görünür.",
    domains_yours_title: "Alan adlarınız",
    domains_empty_desc:
      "Kendi alan adınızla e-posta adresiniz siz@example.com gibi görünebilir.",
    domains_choice_own_desc:
      "Satın aldığınız yerde kalsın. Aster neyi değiştireceğinizi adım adım gösterir.",
    domains_choice_buy_desc:
      "Bir ad arayın ve buradan satın alın. Aster sizin için ayarlar.",
    domains_add_title: "Başka bir alan adı ekle",
    domains_status_ready: "Kullanıma hazır",
    domains_status_setup: "Kurulum tamamlanmadı",
    domains_status_checking: "Kurulumunuz denetleniyor",
    domains_status_attention:
      "İlgilenmeniz gerekiyor. Bazı DNS kayıtları eksik.",
    domains_status_suspended:
      "Askıya alındı. Geri yüklemek için desteğe başvurun.",
    domains_load_failed: "Alan adlarınız yüklenmedi. Hâlâ hesabınızdalar.",
    add_or_buy_domain: "Alan adı ekle veya satın al",
    add_domain_you_own: "Sahip olduğunuz alan adını ekleyin",
    buy_new_domain: "Yeni alan adı satın al",
    search_domains_placeholder: "Alan adlarınızda arama yapın",
    no_matching_domains: "Aramanızla eşleşen alan adı yok.",
    domains_send_receive_description:
      "E-posta göndermek ve almak için kendi alan adınızı ekleyin. Doğrulamayı tamamlamak için alan adınızın DNS ayarlarına erişmeniz gerekecek.",
    verification_failed_retry: "Doğrulama başarısız. Tekrar deneyin.",
    dns_propagation_close_note:
      "DNS değişikliklerinin yayılması 48 saati bulabilir. Bu sihirbazı kapatıp daha sonra doğrulayabilirsiniz.",
    configure_dns_description:
      "Alan adınızı kurmak için her adımı izleyin. Aster kayıtları doğrudan DNS üzerinden doğrular.",
    domain_input_description:
      "Alan adınızı girin. Ekledikten sonra Aster, DNS kurulumunda size yol gösterir.",
    domain_limit_all_used:
      "Mevcut planınızdaki tüm {{count}} alan adını kullandınız.",
    domain_limit_all_used_one:
      "Mevcut planınız 1 alan adı içerir ve onu zaten kullanıyorsunuz.",
    domain_without_www_note: "Alan adınızı www veya https:// olmadan girin",
    catch_all_label: "Tümünü yakala",
    bimi_adj_added_title: "Başlık eklendi.",
    bimi_adj_converted_inline_styles:
      "Satır içi stiller özniteliklere dönüştürüldü.",
    bimi_adj_derived_view_box: "viewBox eklendi.",
    bimi_adj_removed_doctype: "Belge türü bildirimi kaldırıldı.",
    bimi_adj_removed_editor_data: "Düzenleyici verileri kaldırıldı.",
    bimi_adj_removed_metadata: "Meta veriler kaldırıldı.",
    bimi_adj_removed_position: "Konum kaydırması kaldırıldı.",
    bimi_adj_removed_size: "Sabit genişlik ve yükseklik kaldırıldı.",
    bimi_adj_removed_unsupported_attributes:
      "Desteklenmeyen öznitelikler kaldırıldı.",
    bimi_adj_set_tiny_ps_profile: "SVG profili Tiny PS olarak ayarlandı.",
    bimi_adjustments_title:
      "Aster, dosyanızı gereksinimleri karşılayacak şekilde düzenledi:",
    bimi_auto_checking:
      "Bu sayfa açıkken Aster kaydı otomatik olarak kontrol eder.",
    bimi_check_again: "Tekrar kontrol et",
    bimi_checking: "Kontrol ediliyor",
    bimi_choose_file: "Dosya seç",
    bimi_dmarc_invalid:
      "DMARC kaydınız okunamıyor. Geçerli bir kayıtla değiştirin.",
    bimi_dmarc_missing:
      "p=quarantine veya p=reject içeren bir DMARC kaydı ekleyin.",
    bimi_dmarc_not_enforced:
      "DMARC politikanızı p=quarantine veya p=reject olarak değiştirin.",
    bimi_dmarc_organization_not_enforced:
      "Üst alan adınızın DMARC politikası da quarantine veya reject olmalıdır.",
    bimi_dmarc_partial:
      "DMARC kaydınızdan pct etiketini kaldırın veya 100 olarak ayarlayın.",
    bimi_dmarc_ready: "DMARC politikanız quarantine veya reject.",
    bimi_dmarc_subdomain_policy_none:
      "DMARC kaydınızdaki sp etiketini quarantine veya reject olarak değiştirin.",
    bimi_drop_here: "SVG logonuzu buraya sürükleyin.",
    bimi_err_doctype_entities:
      "Dosya, izin verilmeyen özel varlıklar tanımlıyor.",
    bimi_err_empty: "Görüntü boş.",
    bimi_err_external_reference:
      "Dosya, izin verilmeyen bir harici kaynağa bağlantı veriyor.",
    bimi_err_invalid_reference: "Dosya bozuk bir dahili başvuru içeriyor.",
    bimi_err_invalid_value:
      "Dosya, izin verilmeyen bir öznitelik değeri içeriyor.",
    bimi_err_malformed: "Dosya geçerli bir SVG değil.",
    bimi_err_missing_view_box:
      "Görüntüde viewBox yok. Görüntüyü bir viewBox ile dışa aktarın.",
    bimi_err_not_square: "Logo kare değil. Genişliği ve yüksekliği eşit yapın.",
    bimi_err_not_svg: "Dosya bir SVG görüntüsü değil.",
    bimi_err_not_utf8: "Dosya metin tabanlı bir SVG dosyası değil.",
    bimi_err_raster_image:
      "Dosya gömülü bir bitmap görüntü içeriyor. Yalnızca vektör şekiller kullanın.",
    bimi_err_script_content: "Dosya, izin verilmeyen bir betik içeriyor.",
    bimi_err_text_not_outlined:
      "Logo metin içeriyor. Dışa aktarmadan önce metni anahatlara dönüştürün.",
    bimi_err_too_complex:
      "Görüntü çok karmaşık. Basitleştirip tekrar dışa aktarın.",
    bimi_err_too_large: "Dosya çok büyük.",
    bimi_err_unsupported_element: "Dosya, izin verilmeyen öğeler içeriyor.",
    bimi_err_unsupported_style:
      "Dosya, filtreler, maskeler veya stil sayfaları gibi izin verilmeyen stiller ya da efektler kullanıyor.",
    bimi_error_domain_not_active:
      "Logo yayımlamadan önce bu alan adının kurulumunu tamamlayın.",
    bimi_error_file_too_large: "Dosya 64 KB'tan büyük.",
    bimi_error_logo_required: "Yayımlamadan önce bir logo yükleyin.",
    bimi_error_not_svg_file: "Bir SVG dosyası seçin.",
    bimi_error_throttled: "Biraz bekleyin, ardından tekrar deneyin.",
    bimi_errors_title: "Bu dosya marka logosu olarak kullanılamaz:",
    bimi_last_checked: "Son kontrol: {time}",
    bimi_logo_public_note:
      "Logonuz herkese açıktır. Postanızı alan herkes logonuzu görebilir.",
    bimi_logo_ready: "Logonuz gereksinimleri karşılıyor.",
    bimi_managed_note:
      "Alan adınız Aster üzerinden satın alındığı için DNS kaydı sizin için eklenir.",
    bimi_preview_alt: "Marka logonuzun önizlemesi",
    bimi_preview_dark: "Koyu",
    bimi_preview_inbox_subject: "En son güncellememiz",
    bimi_preview_inbox_title: "Gelen kutusunda nasıl görünür",
    bimi_preview_light: "Açık",
    bimi_publish: "Logoyu yayımla",
    bimi_publishing: "Yayımlanıyor",
    bimi_record_conflict:
      "Bu alan adı için başka bir BIMI kaydı var. Yalnızca bu kaydın kalması için diğerini kaldırın.",
    bimi_record_external:
      "Mevcut BIMI kaydı başka bir sunucuyu gösteriyor. Aster barındırmayı kullanmak için bu kayıtla değiştirin.",
    bimi_record_host: "Ana bilgisayar",
    bimi_record_missing:
      "Kayıt henüz görünmüyor. DNS değişikliklerinin yayılması 48 saate kadar sürebilir.",
    bimi_record_removed:
      "Aster bu kaydı artık bulamıyor. Kaydı DNS sağlayıcınızda yeniden ekleyin.",
    bimi_record_published: "Kayıt yayımlandı.",
    bimi_record_title: "Bu kaydı DNS sağlayıcınıza ekleyin",
    bimi_record_type: "Tür",
    bimi_copy_field: "{field} kopyala",
    bimi_record_value: "Değer",
    bimi_replace_logo: "Logoyu değiştir",
    bimi_req_auth_fail:
      "Önce bu alan adının SPF ve DKIM kayıtlarını doğrulayın.",
    bimi_req_auth_ok: "SPF ve DKIM doğrulandı.",
    bimi_req_auth_title: "Posta kimlik doğrulaması",
    bimi_req_dmarc_title: "DMARC uygulaması",
    bimi_req_not_checked: "Henüz kontrol edilmedi.",
    bimi_requirements_title: "Gereksinimler",
    bimi_row_attention:
      "Logonuz yayımlandı, ancak bir gereksinim artık karşılanmıyor.",
    bimi_row_draft: "Logonuz hazır. Kullanmaya başlamak için yayımlayın.",
    bimi_row_external:
      "Bu alan adının başka bir sunucuyu gösteren bir BIMI kaydı var.",
    bimi_row_inactive:
      "Marka logosu eklemek için bu alan adının kurulumunu tamamlayın.",
    bimi_row_live: "Logonuz yayımlandı.",
    bimi_row_off:
      "Marka logolarını destekleyen gelen kutularında postalarınızın yanında logonuzu gösterin.",
    bimi_row_pending: "DNS kaydını ekleyin, ardından tekrar kontrol edin.",
    bimi_row_pending_managed:
      "DNS kaydınız yayımlanıyor. Bu işlem birkaç dakika sürebilir.",
    bimi_rule_safe: "Komut dosyası veya harici bağlantı yok",
    bimi_rule_size: "Aster optimize ettikten sonra 32 KB veya daha küçük",
    bimi_rule_square: "Genişliği ve yüksekliği eşit bir kare",
    bimi_rule_svg: "SVG dosyası",
    bimi_rule_vector:
      "Yalnızca vektör şekiller, metin anahatlara dönüştürülmüş",
    bimi_rules_title: "Dosya gereksinimleri",
    bimi_set_up: "Kur",
    bimi_state_attention: "İlgilenmeniz gerekiyor",
    bimi_state_draft: "Yayımlanmadı",
    bimi_state_external: "Başka yerde yönetiliyor",
    bimi_state_live: "Etkin",
    bimi_state_pending: "DNS bekleniyor",
    bimi_step_logo: "Logo",
    bimi_step_of: "Adım {current} / {total}",
    bimi_step_publish: "Yayımla",
    bimi_title: "Marka logosu",
    mta_sts_title: "MTA-STS",
    mta_sts_set_up: "Kur",
    mta_sts_state_locked: "Ücretli planlar",
    mta_sts_state_retiring: "Kapatılıyor",
    mta_sts_state_pending_dns: "DNS bekleniyor",
    mta_sts_state_pending_certificate: "Sertifika veriliyor",
    mta_sts_state_live: "Etkin",
    mta_sts_state_attention: "İlgilenmeniz gerekiyor",
    mta_sts_row_off:
      "Bu alan adına gönderilen e-postalar için şifreli bağlantı zorunlu olsun.",
    mta_sts_row_locked:
      "Barındırılan MTA-STS; Nova, Supernova, Duo ve Family planlarında kullanılabilir.",
    mta_sts_row_retiring:
      "İlkeniz kapatılıyor. Gönderenler, önbellekteki kopyalarının süresi dolduğunda şifreleme istemeyi bırakır.",
    mta_sts_row_pending_dns:
      "MTA-STS ayarlarında gösterilen DNS kayıtlarını ekleyin.",
    mta_sts_row_pending_dns_managed:
      "Aster, DNS kayıtlarını sizin için ekliyor. Bu işlem birkaç dakika sürebilir.",
    mta_sts_row_pending_certificate:
      "DNS kayıtlarınız hazır. Aster bir sertifika veriyor.",
    mta_sts_row_live: "Gönderenler ilkenizi bulup kullanabilir.",
    mta_sts_row_attention:
      "Bir şey değişti. İncelemek için MTA-STS ayarlarını açın.",
    mta_sts_row_inactive:
      "MTA-STS'yi kurmak için önce bu alan adını doğrulayın.",
    mta_sts_attention_plan:
      "Planınız barındırılan MTA-STS içermiyor. İlkenizi korumak için planınızı yükseltin.",
    mta_sts_attention_domain:
      "Bu alan adı doğrulanmadığı için Aster ilkenizi sunmuyor. Yeniden sunmak için alan adını doğrulayın.",
    mta_sts_attention_certificate:
      "Aster, ilke ana makineniz için sertifika veremedi. CNAME kaydının gösterilen değerle eşleştiğinden emin olun ve tekrar kontrol edin.",
    mta_sts_attention_records:
      "Bir veya daha fazla DNS kaydı eksik ya da eşleşmiyor. Kayıtları gösterilen değerlere göre güncelleyin.",
    mta_sts_record_policy_host: "İlke ana makinesi",
    mta_sts_record_policy_id: "İlke kimliği",
    mta_sts_record_tls_reporting: "TLS raporlama",
    mta_sts_record_optional: "İsteğe bağlı",
    mta_sts_status_ok: "Bulundu",
    mta_sts_status_missing: "Henüz bulunamadı",
    mta_sts_status_wrong: "Eşleşmiyor",
    mta_sts_status_stale: "Eski kimlik",
    mta_sts_status_multiple: "Birden fazla kayıt",
    mta_sts_error_throttled:
      "Çok hızlı değişiklik yapıyorsunuz. Birkaç dakika bekleyip tekrar deneyin.",
    mta_sts_error_registrar:
      "Aster, kayıt şirketinizdeki DNS kayıtlarını güncelleyemedi. Daha sonra tekrar deneyin.",
    mta_sts_error_record_conflict:
      "Bu alan adının zaten başka bir MTA-STS kaydı var. Kaydı kaldırıp tekrar deneyin.",
    mta_sts_error_domain_in_use:
      "Bu alan adı için MTA-STS başka bir hesapta zaten kurulu.",
    mta_sts_error_capacity:
      "Aster şu anda yeni MTA-STS ilkeleri kuramıyor. Daha sonra tekrar deneyin.",
    mta_sts_error_not_verified:
      "MTA-STS'yi açmadan önce bu alan adını doğrulayın.",
    mta_sts_error_unsupported:
      "Bu alan adı barındırılan MTA-STS'yi kullanamaz.",
    mta_sts_error_not_enabled: "Bu alan adı için MTA-STS açık değil.",
    mta_sts_locked_description:
      "Barındırılan MTA-STS, diğer e-posta sunucularına alan adınıza yalnızca şifreli bağlantılar üzerinden e-posta teslim etmelerini bildirir. Nova, Supernova, Duo ve Family planlarında kullanılabilir.",
    mta_sts_intro:
      "MTA-STS, diğer e-posta sunucularına alan adınıza yalnızca şifreli ve doğrulanmış bağlantılar üzerinden e-posta teslim etmelerini bildirir. Aster, ilke dosyasını ve sertifikasını sizin için barındırır.",
    mta_sts_mode_label: "Mod",
    mta_sts_mode_testing: "Test",
    mta_sts_mode_testing_description:
      "Gönderenler bağlantı sorunlarını bildirir ancak güvenli bağlantı kurulamazsa e-postayı yine de teslim eder. Bu modla başlayın.",
    mta_sts_mode_enforce: "Zorunlu",
    mta_sts_mode_enforce_description:
      "Gönderenler güvenli bağlantı kuramazsa e-postayı teslim etmez.",
    mta_sts_turn_on: "Aç",
    mta_sts_turning_on: "Açılıyor",
    mta_sts_save_mode: "Modu kaydet",
    mta_sts_records_title: "DNS kayıtları",
    mta_sts_records_description:
      "Bu kayıtları DNS sağlayıcınıza ekleyin. Aster bunları otomatik olarak kontrol eder.",
    mta_sts_records_managed:
      "Bu alan adının DNS'ini Aster yönetir ve bu kayıtları sizin için ekler.",
    mta_sts_tls_reporting_description:
      "TLS raporlama kaydı isteğe bağlıdır. Gönderenlerden bağlantı sorunlarını Aster'a bildirmelerini ister.",
    mta_sts_certificate_pending:
      "Aster, ilke ana makineniz için bir sertifika veriyor. Bu genellikle birkaç dakika sürer.",
    mta_sts_live_message: "İlkeniz {url} adresinde etkin.",
    mta_sts_policy_preview: "İlke dosyası",
    mta_sts_retiring_message:
      "MTA-STS kapatılıyor. Gönderenler {date} tarihine kadar none modunda bir ilke alır, ardından Aster ilkeyi sunmayı bırakır. MTA-STS'yi korumak için yeniden açın.",
    mta_sts_turn_off: "MTA-STS'yi kapat",
    mta_sts_turn_off_description:
      "Gönderenler, önbellekteki ilkenin süresi dolduğunda şifreli bağlantı istemeyi bırakır.",
    mta_sts_turn_off_title: "MTA-STS kapatılsın mı?",
    mta_sts_turn_off_body:
      "Aster, gönderenlerin önbellekteki kopyayı güncellemesi için 8 gün boyunca none modunda bir ilke sunar ve ardından sunmayı bırakır. Bundan sonra DNS kayıtlarını kaldırabilirsiniz.",
    mta_sts_turn_off_confirm: "Kapat",
    mta_sts_check_again: "Tekrar kontrol et",
    mta_sts_checking: "Kontrol ediliyor",
    mta_sts_last_checked: "Son kontrol: {date}",
    mta_sts_plan_feature: "Barındırılan MTA-STS",
    mta_sts_plan_feature_description:
      "Aster, özel alan adlarınız için bir MTA-STS ilkesi barındırır; böylece gönderenler size e-postayı yalnızca şifreli bağlantılar üzerinden teslim eder.",
    bimi_turn_off: "Kapat",
    bimi_turn_off_body:
      "Logonuzun barındırılması hemen durur ve gelen kutuları bunun yerine varsayılan bir simge gösterir.",
    bimi_turn_off_confirm: "Kapat",
    bimi_turn_off_description: "Logonuz gelen kutularında artık gösterilmez.",
    bimi_turn_off_remove_record:
      "default._bimi TXT kaydını DNS sağlayıcınızdan kaldırın.",
    bimi_turn_off_title: "Marka logosu kapatılsın mı?",
    bimi_uploading: "Yükleniyor",
    bimi_verified_mark_note:
      "Bazı gelen kutuları marka logolarını yalnızca doğrulanmış marka sertifikası (VMC) olan alan adları için gösterir.",
    catch_all_description:
      "Bu alan adındaki herhangi bir adrese gönderilen e-postaları al",
    set_host_root:
      "Sunucuyu @ olarak ayarlayın. Sağlayıcınız alan adınızı otomatik olarak eklediği için alan adınızı girmeyin.",
    use_exact_host:
      "Aşağıda gösterilen tam sunucu/adı kullanın (seçici ön ekini içerir)",
    verification_description:
      "Bir TXT kaydı ekleyerek bu alan adının size ait olduğunu kanıtlayın. Diğer kayıtlar kontrol edilmeden önce bu gereklidir.",
    mx_description:
      "Gelen e-postaları Aster posta sunucularına yönlendirin. Bu kayıt olmadan özel alan adınızda e-posta alamazsınız.",
    spf_description:
      "Aster'i alan adınız adına e-posta göndermeye yetkilendirin. Bu, e-postalarınızın spam olarak işaretlenmesini önler.",
    dkim_description:
      "Alan adınızdan gönderilen e-postaların gerçek olduğunu ve değiştirilmediğini doğrulamak için kriptografik imza ekleyin.",
    dmarc_description:
      "SPF veya DKIM kontrollerinden geçemeyen e-postaları alıcı sunucuların nasıl işleyeceğini tanımlayın. Bu, alan adınızın taklit edilmesini önler.",
    verification_help:
      'Çoğu kayıt firmasında DNS veya Bölge Düzenleyici bölümü bulunur. "Kayıt Ekle" veya "DNS Yönet" seçeneklerini arayın. Kayıt türü olarak TXT seçin.',
    mx_help:
      "MX kayıtları, diğer posta sunucularına alan adınız için e-postanın nereye teslim edileceğini bildirir. Öncelik numarası, sunucuların hangi sırayla deneneceğini belirler; düşük numaralar önce denenir.",
    spf_help:
      "SPF kayıtları, alan adınız için hangi posta sunucularının e-posta göndermeye yetkili olduğunu belirten TXT kayıtlarıdır. Alan adı başına yalnızca bir SPF kaydı bulunmalıdır.",
    dkim_help:
      "DKIM, Ed25519 kriptografik imzalar kullanır. Aster üzerinden gönderilen her e-posta özel bir anahtarla imzalanır ve alıcı sunucular DNS'nizdeki bu genel anahtarı kullanarak imzayı doğrular.",
    dmarc_help:
      'DMARC, kimliği doğrulanmamış e-postaların nasıl işleneceği konusunda size kontrol sağlamak için SPF ve DKIM üzerine kuruludur. "quarantine" politikası, alıcılara şüpheli e-postaları spam olarak işaretlemelerini söyler.',
    host_required: "{{label}} sunucusunu girin.",
    host_invalid_characters:
      "{{label}} sunucu adı geçersiz karakterler içeriyor. Yalnızca mail.example.com gibi ana bilgisayar adını girin.",
    host_private_address:
      "Yerel veya özel bir adres değil, herkese açık bir posta sunucusu girin. Sağlayıcınızın verdiği genel ana bilgisayar adını kullanın.",
    incoming_server_invalid:
      "Bu geçerli bir sunucu adresi değil. Yalnızca imap.example.com gibi ana bilgisayar adını girin.",
    incoming_port_error:
      "1 ile 65535 arasında bir bağlantı noktası numarası girin.",
    incoming_mail_server: "Gelen posta sunucusu",
    smtp_server: "SMTP sunucusu",
    smtp_server_required: "SMTP sunucu adresini girin.",
    smtp_server_invalid:
      "Bu geçerli bir giden sunucu değil. Yalnızca smtp.example.com gibi ana bilgisayar adını girin.",
    smtp_private_address_error:
      "Yerel veya özel bir adres değil, herkese açık bir posta sunucusu girin. Sağlayıcınızın verdiği genel ana bilgisayar adını kullanın.",
    smtp_port_error:
      "1 ile 65535 arasında bir bağlantı noktası numarası girin.",
    smtp_username_required: "SMTP kullanıcı adını girin.",
    smtp_password_required: "SMTP parolasını girin.",
    label_color_invalid: "Bu renk kullanılamıyor. Paletten bir renk seçin.",
    smtp_test_failed:
      "Giden sunucu testi başarısız oldu. Aşağıdaki sunucuyu, bağlantı noktasını ve parolayı kontrol edin.",
    deleted_emails_count: "{{count}} e-posta silindi",
    edit_external_account_description:
      "Harici hesap ayarlarınızı güncelleyin. Kimlik bilgilerinizi değiştirmek için bunları yeniden girin.",
    add_external_account_description:
      "E-postaları içe aktarmak için harici bir POP3 veya IMAP hesabı bağlayın.",
    account_info: "Hesap Bilgisi",
    incoming_mail: "Gelen Posta",
    protocol: "Protokol",
    server_host: "Sunucu Adresi",
    port: "Bağlantı noktası",
    username: "Kullanıcı Adı",
    use_tls: "TLS Kullan",
    outgoing_mail_smtp: "Giden Posta (SMTP)",
    same_as_incoming: "Gelen ile aynı",
    smtp_server_host: "SMTP Sunucu Adresi",
    smtp_username: "SMTP Kullanıcı Adı",
    smtp_password: "SMTP Parolası",
    label: "Etiket",
    label_name: "Etiket Adı",
    label_color: "Etiket Rengi",
    label_name_placeholder: "örn., İş postası",
    sync_settings: "Senkronizasyon Ayarları",
    sync_frequency: "Senkronizasyon Sıklığı",
    imap_folders: "IMAP Klasörleri",
    fetch_folders: "Klasörleri Getir",
    msgs: "msj",
    new: "yeni",
    showing_folders: "{{total}} klasörden {{shown}} tanesi gösteriliyor",
    no_folders_found: "Klasör bulunamadı.",
    advanced_settings: "Gelişmiş Ayarlar",
    tls_method: "TLS Yöntemi",
    connection_timeout: "Bağlantı Zaman Aşımı (saniye)",
    import_existing_mail: "Mevcut e-postaları içe aktar",
    import_existing_mail_off:
      "Yalnızca hesabı ekledikten sonra gelen e-postalar alınır.",
    import_existing_mail_on:
      "Hesapta zaten bulunan e-postalar da içe aktarılır.",
    test_connection: "Bağlantıyı Test Et",
    test_smtp: "SMTP'yi Test Et",
    syncing: "Senkronize ediliyor...",
    syncing_progress: "Senkronize ediliyor ({{processed}}/{{total}})",
    fetching_emails: "E-postalar getiriliyor...",
    sync_failed:
      "Eşitleme tamamlanmadı. Aster Mail otomatik olarak yeniden dener ve her iki taraftaki postanız güvende.",
    not_synced: "Senkronize edilmedi",
    sync_failed_detail:
      "{{time}} tarihindeki son eşitleme tamamlanmadı. Tekrar deneyin veya hesap parolanızı kontrol edin.",
    external_accounts: "Harici Hesaplar",
    external_accounts_description:
      "E-postaları diğer sağlayıcılardan içe aktarmak ve göndermek için harici e-posta hesaplarını bağlayın.",
    add_account: "Hesap Ekle",
    remove_account: "Hesabı Kaldır",
    no_external_accounts: "Harici hesap yok",
    no_external_accounts_description:
      "E-postaları diğer sağlayıcılardan içe aktarmak ve göndermek için harici bir e-posta hesabı bağlayın",
    external_account_count: "{{count}} harici hesap",
    external_account_health_summary: "Eşitleme durumu",
    external_account_health_ok: "Sorunsuz",
    external_account_health_failing: "Hatalı",
    external_account_health_reauth: "Oturum açılmalı",
    email_count: "{{count}} e-posta",
    purge_confirm_message:
      "Bu, {{email}} adresinden içe aktarılan tüm {{count}} e-postayı kalıcı olarak silecektir. Bu işlem geri alınamaz.",
    this_account: "bu hesap",
    storage_limit_reached: "Depolama sınırına ulaşıldı",
    auto_forward_title: "Otomatik Yönlendirme",
    forwarding_conditions_newer:
      "Bu kural, uygulamanın bu sürümünün desteklemediği filtreler kullanıyor. Filtreleri değiştirmek için uygulamayı yenileyin veya güncelleyin.",
    forwarding_conditions_unreadable:
      "Bu koşullar okunamıyor, bu nedenle bu kural e-posta iletmiyor. Kuralı düzenleyin veya kaldırın.",
    forwarding_unreadable_badge: "İletmiyor",
    forwarding_addresses_changed:
      "Bu kural, burada gösterilmeyen adreslere de iletiyor. Yenileyin, ardından kuralı yeniden düzenleyin.",
    forwarding_failed_badge: "Teslim edilmiyor",
    forwarding_failed_encryption:
      "Şifreleme zorunlu kıl açık, ancak {{ address }} için PGP anahtarı yok, bu yüzden iletiler iletilmiyor. Şifreleme ayarlarından Şifreleme zorunlu kıl seçeneğini kapatın veya alıcının açık anahtarını ekleyin.",
    forwarding_failed_generic:
      "{{ address }} adresine son iletim başarısız oldu: {{ error }}",
    forwarding_failed_count: "İletilmeyen iletiler: {{ count }}",
    forwarding_pending_verification: "Doğrulama bekleniyor",
    resend_verification_email: "Doğrulama e-postasını yeniden gönder",
    forwarding_awaiting_verification:
      "İletmeyi başlatmak için {{ addresses }} adresine gönderilen kodu girin.",
    forwarding_verification_sent:
      "Doğrulama e-postası {{ address }} adresine gönderildi. İletim onaydan sonra başlar.",
    forwarding_verification_resent:
      "Doğrulama e-postası {{ address }} adresine yeniden gönderildi",
    forwarding_confirmed_success: "Hedef doğrulandı. İletim artık etkin.",
    forwarding_confirmed_failed:
      "Bu doğrulama bağlantısı geçersiz veya süresi dolmuş. Kuraldan yenisini gönderin.",
    forwarding_enter_code: "{{ address }} için onay kodu",
    forwarding_code_placeholder: "8 haneli kod",
    forwarding_confirm_code: "Onayla",
    forwarding_resend_code: "Kodu yeniden gönder",
    forwarding_code_confirmed:
      "{{ address }} onaylandı. Bu adrese iletim artık etkin.",
    forwarding_code_invalid:
      "Bu kod yanlış. Onay e-postasını kontrol edip tekrar deneyin.",
    forwarding_code_expired:
      "Bu kodun süresi doldu. Yeni bir kod almak için onay e-postasını yeniden gönderin.",
    forwarding_code_attempts_exhausted:
      "Çok fazla yanlış kod girildi. Yeni bir kod almak için onay e-postasını yeniden gönderin.",
    forwarding_send_failed:
      "Onay e-postası {{ address }} adresine gönderilemedi. Tekrar denemek için yeniden gönderin.",
    forwarding_send_rejected:
      "{{ address }} posta sunucusu onay e-postasını reddetti. Adresi kontrol edip yeniden gönderin.",
    auto_forward_description:
      "Gelen e-postaları koşullara göre otomatik olarak diğer adreslere yönlendirin. Aster sunucuları gelen e-postaları ulaştıkları anda denetler ve koşullar ileti metnini ve ek ayrıntılarını içerebilir. Bu denetim e-postalarınızın içeriğini saklamaz veya günlüğe kaydetmez ve uçtan uca şifrelenmiş e-postaların içeriğini okuyamaz.",
    add_rule: "Kural Ekle",
    edit_forwarding_rule: "Yönlendirme Kuralını Düzenle",
    create_forwarding_rule: "Yönlendirme Kuralı Oluştur",
    no_forwarding_rules: "Yönlendirme kuralı yok",
    create_rule_description:
      "E-postalarınızı diğer adreslere otomatik yönlendirmek için bir kural oluşturun",
    try_different_search: "Farklı bir arama terimi deneyin",
    allowlist_title: "İzin Listesi",
    allowlist_description:
      "İzin verilen göndericilerden gelen e-postalar asla spam olarak işaretlenmez.",
    add_to_allowlist: "İzin Listesine Ekle",
    entire_domain: "Tüm alan adı",
    unreadable_entry_title: "Okunamayan giriş",
    unreadable_entry_hint:
      "Bu cihaz bu girişi okuyamıyor. Silene kadar geçerli olmayı sürdürür.",
    unreadable_entries_notice:
      "Bazı girişler bu cihazda okunamıyor, bu yüzden burada gösterilmiyor.",
    external_accounts_limit_reached:
      "En fazla {{count}} hesap bağlayabilirsin. Başka bir hesap eklemek için önce birini kaldır.",
    ext_v2_smtp_verify_failed:
      "SMTP sunucusu oturum açmayı reddetti. Sunucuyu, bağlantı noktasını, kullanıcı adını ve parolayı kontrol edip tekrar deneyin.",
    ext_v2_send_only_credentials_invalid:
      "Bazı gönderim bilgileri geçerli değil. Her alanı kontrol edip tekrar deneyin.",
    ext_v2_mode_invalid: "Bu hesap türü desteklenmiyor.",
    ext_v2_mode_unavailable: "Bu hesap türü hesabınız için kullanılamıyor.",
    ext_v2_from_not_verified:
      "Bu hesaptan yalnızca doğrulanmış adresiyle gönderim yapabilirsiniz.",
    ext_v2_account_paused_send:
      "Bu hesap duraklatıldı, bu nedenle ondan gönderim yapamazsınız. Devam ettirmek için planınızı yükseltin veya başka bir hesabı kaldırın.",
    ext_v2_account_changed:
      "Siz düzenlerken bu hesap değişti. Sayfayı yenileyip tekrar deneyin.",
    ext_v2_test_throttled:
      "Çok fazla bağlantı testi yapıldı. Birkaç dakika bekleyip tekrar deneyin.",
    ext_v2_send_only_limit_reached:
      "Planınızın yalnızca gönderim hesabı sınırına ulaştınız.",
    ext_v2_sync_limit_reached: "Planınızın eşitlenen hesap sınırına ulaştınız.",
    ext_v2_protocol_tooltip_smtp: "Hesabın SMTP sunucusu üzerinden gönderir",
    ext_v2_send_only_badge: "Yalnızca gönderim",
    ext_v2_send_only_tooltip:
      "Aster Mail bu adresten gönderim yapar ancak postalarını almaz.",
    ext_v2_plan_paused_badge: "Duraklatıldı",
    ext_v2_plan_paused_tooltip:
      "Bu hesap planınızın sınırını aşıyor, bu nedenle duraklatıldı. Devam ettirmek için planınızı yükseltin.",
    ext_v2_sync_limit_footer:
      "Eşitlenen hesap sınırına ulaştınız. Yalnızca gönderim hesapları eklemeye devam edebilirsiniz.",
    ext_v2_send_only_limit_footer:
      "Yalnızca gönderim hesabı sınırına ulaştınız. Eşitlenen hesaplar eklemeye devam edebilirsiniz.",
    ext_v2_mode_chooser_title: "Hesap ekle",
    ext_v2_mode_chooser_description:
      "Aster Mail'in bu hesapla nasıl çalışacağını seçin.",
    ext_v2_mode_sync_title: "Postaları eşitle",
    ext_v2_mode_sync_description:
      "Aster Mail hesaptaki postaları alır ve hesaptan gönderim yapabilir.",
    ext_v2_mode_send_only_title: "Yalnızca gönderim",
    ext_v2_mode_send_only_description:
      "Adresin SMTP sunucusu üzerinden gönderim yapın. Aster Mail bu hesabın postalarını hiçbir zaman almaz.",
    ext_v2_upgrade_badge: "Yükselt",
    ext_v2_send_only_add_title: "Yalnızca gönderim hesabı ekle",
    ext_v2_send_only_edit_title: "Yalnızca gönderim hesabını düzenle",
    ext_v2_send_only_description:
      "E-posta sağlayıcınızın SMTP bilgilerini girin. Aster Mail parolanızı şifreler ve bu hesaptan hiçbir zaman posta almaz.",
    ext_v2_from_address: "Gönderen adresi",
    ext_v2_from_name: "Görünen ad",
    ext_v2_send_only_verify_note:
      "Kaydettiğinizde Aster Mail bu bilgileri doğrulamak için SMTP sunucusunda oturum açar.",
    ext_v2_send_only_verifying: "Doğrulanıyor...",
    ext_v2_field_host_invalid: "Geçerli bir SMTP sunucu adı girin.",
    ext_v2_field_port_invalid:
      "465, 587 veya 2525 numaralı bağlantı noktasını kullanın.",
    ext_v2_field_username_invalid: "Geçerli bir kullanıcı adı girin.",
    ext_v2_field_password_invalid: "Geçerli bir parola girin.",
    ext_v2_field_from_address_invalid: "Geçerli bir e-posta adresi girin.",
    ext_v2_field_from_name_invalid:
      "Görünen ad tek satıra sığmalı ve en fazla 128 karakter olmalıdır.",
    ext_v2_usage_send_only_accounts: "Yalnızca Gönderim Hesapları",
    ext_v2_oauth_limit_reason: "Planınızın dış hesap sınırına ulaştınız.",
    ext_v2_upgrade_send_only_note:
      "Daha fazla yalnızca gönderim hesabı eklemek için planınızı yükseltin.",
    ext_v2_plan_free_import: "1, yalnızca içe aktarma",
    ext_v2_plan_tip_external_accounts:
      "Diğer e-posta hesaplarınızdaki postaları IMAP veya POP3 ile Aster Mail'e getirin. Free planda Aster Mail tek bir hesabın postalarını tek yönlü içe aktarır.",
    ext_v2_plan_f_send_only_accounts: "Yalnızca gönderim hesapları",
    ext_v2_plan_tip_send_only_accounts:
      "Başka bir adresten o adresin SMTP sunucusu üzerinden gönderim yapın. Aster Mail bu hesaplardan hiçbir zaman posta almaz.",
    ext_v2_plan_f_two_way_sync: "Çift yönlü eşitleme",
    ext_v2_plan_tip_two_way_sync:
      "Aster Mail'de bir postayı okuduğunuzda, yıldızladığınızda, taşıdığınızda veya sildiğinizde aynı değişiklik diğer hesapta da yapılır.",
    ext_v2_plan_f_instant_sync: "Anında eşitleme",
    ext_v2_plan_tip_instant_sync:
      "Diğer hesaplarınıza gelen yeni postalar bir zamanlamaya göre değil, teslim edildiği anda gelir.",
    ext_v2_plan_f_source_cleanup: "Kaynaktan silme",
    ext_v2_plan_tip_source_cleanup:
      "Postalar Aster Mail'de güvende olduktan sonra eski kopyalar diğer hesaptan kaldırılır.",
    ext_v2_plan_f_catch_all_send:
      "Herhangi bir tümünü yakala adresinden gönderim",
    ext_v2_plan_tip_catch_all_send:
      "Tümünü yakala özelliği açık olan özel bir alan adındaki herhangi bir adresten gönderin ve yanıtlayın.",
    ext_v2_plan_f_custom_domain_primary: "Birincil adres olarak özel alan adı",
    ext_v2_plan_tip_custom_domain_primary:
      "Kendi alan adınızdaki bir adresi hesabınızın birincil adresi yapın.",
    ext_v2_plan_feat_external_accounts:
      "Çift yönlü eşitlemeli {{value}} dış hesap",
    ext_v2_plan_desc_external_accounts:
      "Çift yönlü eşitleme, anında teslim ve kaynaktaki eski postaların temizlenmesi",
    ext_v2_plan_synced_accounts_suffix: "dış hesap (çift yönlü eşitleme)",
    ext_v2_rule_field_source: "Şu yolla alındı",
    ext_v2_rule_source_aster: "Aster adresi",
    ext_v2_notify_sources_title: "Kaynaklar",
    ext_v2_notify_sources_description:
      "Yeni postalar için hangi kaynakların bildirim göndereceğini seçin.",
    ext_v2_notify_source_all: "Tüm yeni postalar",
    ext_v2_notify_source_none: "Hiçbiri",
    ext_v2_notify_source_save_failed:
      "Bildirim ayarınız kaydedilmedi. Yeniden deneyin.",
    ext_v2_source_removed: "Kaldırılan kaynak",
    ext_v2_source_device: "Cihazdan içe aktarma",
    ext_v2_source_forwarding: "Yönlendirilen posta",
    ext_v2_protocol_tooltip_oauth:
      "Sağlayıcınızla oturum açılarak bağlandı. Aster Mail parolanızı hiçbir zaman görmez.",
    ext_v2_all_limits_footer:
      "Eşitlenen ve yalnızca gönderim hesapları sınırına ulaştınız. Başka bir hesap eklemek için birini kaldırın veya planınızı yükseltin.",
    ext_v2_usage_synced_accounts: "Eşitlenen Hesaplar",
    ext_v2_usage_over_limit_note:
      "Planınızın sınırını aşan hesaplar duraklatıldı. Devam ettirmek için planınızı yükseltin veya bir hesabı kaldırın.",
    ext_v2_label_description:
      "Aster Mail bu hesaptan gelen postalara bu etiketi ekler.",
    ext_v2_folders_inbox_note:
      "Gelen kutusu her zaman eşitlenir. Eşitlemek istediğiniz diğer klasörleri seçin.",
    ext_v2_tls_description: "Sunucuyla bağlantıyı şifreleyin.",
    ext_v2_smtp_same_description:
      "Giden sunucuya gelen posta kullanıcı adı ve parolasıyla oturum açın.",
    ext_v2_folders_selected: "{{selected}} / {{total}} seçildi",
    ext_v2_sync_frequency_description:
      "Aster Mail'in bu hesapta yeni postaları ne sıklıkla denetlediği.",
    ext_v2_advanced_description: "Şifreleme yöntemi ve bağlantı zaman aşımı.",
    ext_v2_tls_method_description: "Sunucuyla bağlantının nasıl şifrelendiği.",
    ext_v2_timeout_description:
      "Bağlantı başarısız olmadan önce sunucunun beklendiği saniye.",
    ext_v2_two_way_needs_imap:
      "Çift yönlü eşitleme yalnızca IMAP hesaplarıyla ve oturum açılarak bağlanan hesaplarla çalışır.",
    ext_v2_two_way_unverified:
      "Çift yönlü eşitlemeyi açmak için önce bu hesaba bağlantıyı test edin.",
    ext_v2_two_way_needs_folders:
      "Çift yönlü eşitlemeyi açmak için önce eşitlenecek klasörleri seçin.",
    ext_v2_cleanup_needs_two_way:
      "Sunucudaki postaları temizlemek için önce çift yönlü eşitlemeyi açın.",
    ext_v2_two_way_title: "Çift yönlü eşitleme",
    ext_v2_two_way_label: "Değişiklikleri bu hesaba geri gönder",
    ext_v2_two_way_description:
      "Aster'de postaları okuduğunuzda, işaretlediğinizde, taşıdığınızda veya sildiğinizde aynı değişiklik {{email}} hesabında da yapılır.",
    ext_v2_two_way_on: "Çift yönlü eşitleme açık.",
    ext_v2_two_way_off: "Çift yönlü eşitleme kapalı.",
    ext_v2_two_way_confirm_title: "İki yönlü eşitleme açılsın mı?",
    ext_v2_two_way_confirm_message:
      "Aster'da postaları okuduğunuzda, işaretlediğinizde, taşıdığınızda veya sildiğinizde aynı değişiklik {{email}} hesabında da olur. Aster'da sildiğiniz iletiler {{email}} hesabında da Çöp Kutusu'na taşınır.",
    ext_v2_two_way_confirm_action: "Aç",
    ext_v2_two_way_matching:
      "Aster mevcut postaları {{email}} ile eşleştiriyor. Şu ana kadar {{count}} ileti eşleştirildi.",
    ext_v2_two_way_pending: "{{count}} değişiklik eşitlenmeyi bekliyor.",
    ext_v2_two_way_failing:
      "{{count}} değişiklik {{email}} hesabına ulaşmadı. Aster otomatik olarak yeniden dener.",
    ext_v2_two_way_up_to_date: "Tüm değişiklikler eşitlendi.",
    ext_v2_two_way_paused_no_trash:
      "Aster, {{email}} hesabında Çöp Kutusu klasörü bulamadığı için çift yönlü eşitleme duraklatıldı.",
    ext_v2_cleanup_title: "Sunucu temizliği",
    ext_v2_cleanup_description:
      "Aster eski postaları depoladıktan sonra bunları {{email}} hesabındaki Çöp Kutusu'na taşır. İşaretli postalar yerinde kalır.",
    ext_v2_cleanup_label: "Postaları şu süreden sonra Çöp Kutusu'na taşı",
    ext_v2_cleanup_never: "Hiçbir zaman",
    ext_v2_cleanup_days: "{{count}} gün",
    ext_v2_cleanup_review_title: "İlk temizliği gözden geçirin",
    ext_v2_cleanup_review_description:
      "Aster herhangi bir şeyi taşımadan önce ilk temizliğin neleri kapsadığını kontrol edin.",
    ext_v2_cleanup_preview: "Gözden geçir",
    ext_v2_cleanup_summary_count:
      "{{count}} ileti {{email}} hesabındaki Çöp Kutusu'na taşınacak.",
    ext_v2_cleanup_summary_none:
      "Henüz taşınacak kadar eski ileti yok. İletiler yeterince eskidiğinde temizlik çalışır.",
    ext_v2_cleanup_summary_oldest: "En eski ileti: {{date}}",
    ext_v2_cleanup_summary_folders: "Klasörler: {{folders}}",
    ext_v2_cleanup_skipped_flagged: "{{count}} işaretli ileti yerinde kalır.",
    ext_v2_cleanup_skipped_no_id:
      "Aster güvenilir şekilde eşleştiremediği için {{count}} ileti yerinde kalır.",
    ext_v2_cleanup_confirm: "Temizliği aç",
    ext_v2_cleanup_active:
      "{{count}} günden eski postalar, Aster depoladıktan sonra {{email}} hesabındaki Çöp Kutusu'na taşınır.",
    ext_v2_cleanup_confirmed: "Sunucu temizliği açık.",
    ext_v2_cleanup_saved: "Temizlik ayarı kaydedildi.",
    ext_v2_cleanup_paused_plan:
      "Planınız bunu içermediği için temizlik duraklatıldı.",
    ext_v2_cleanup_paused_no_trash:
      "Aster, {{email}} hesabında Çöp Kutusu klasörü bulamadığı için temizlik duraklatıldı.",
    ext_v2_cleanup_history: "Temizlik geçmişi",
    ext_v2_cleanup_history_empty: "Henüz temizlik yapılmadı.",
    ext_v2_cleanup_run_moved: "{{eligible}} iletiden {{moved}} tanesi taşındı",
    ext_v2_cleanup_run_skipped: "{{count}} atlandı",
    ext_v2_cleanup_run_in_progress: "Devam ediyor",
    ext_v2_forwarding_title: "Yönlendirme adresi",
    ext_v2_forwarding_description:
      "{{email}} hesabının parolasını paylaşmadan bu hesaptan posta alın. Bu adrese gönderilen postalara {{label}} etiketi eklenir.",
    ext_v2_forwarding_step_copy: "Yukarıdaki adresi kopyalayın.",
    ext_v2_forwarding_step_add:
      "{{email}} ayarlarında postaları bu adrese yönlendirin.",
    ext_v2_forwarding_step_confirm:
      "{{email}} bir onay iletisi gönderirse ileti Aster'e {{label}} etiketiyle gelir.",
    ext_v2_forwarding_create: "Adres oluştur",
    ext_v2_forwarding_created: "Yönlendirme adresi oluşturuldu.",
    ext_v2_forwarding_last_received: "Son alınan ileti: {{date}}",
    ext_v2_forwarding_never_received: "Henüz posta alınmadı",
    ext_v2_forwarding_hidden:
      "Bu adres bu cihazda gösterilemiyor. Yeni bir adres almak için adresi değiştirin.",
    ext_v2_forwarding_replace: "Değiştir",
    ext_v2_forwarding_replace_title: "Yönlendirme adresi değiştirilsin mi?",
    ext_v2_forwarding_replace_message:
      "Aster yeni bir adres oluşturur ve eski adrese gelen postaları kabul etmeyi bırakır. Ardından {{email}} hesabındaki yönlendirme ayarını güncelleyin.",
    ext_v2_forwarding_replaced: "Yönlendirme adresi değiştirildi.",
    ext_v2_forwarding_remove: "Kaldır",
    ext_v2_forwarding_remove_title: "Yönlendirme adresi kaldırılsın mı?",
    ext_v2_forwarding_remove_message:
      "Aster bu adrese gelen postaları kabul etmeyi bırakır. Daha önce aldığınız postalar Aster'de kalır.",
    ext_v2_forwarding_removed: "Yönlendirme adresi kaldırıldı.",
    ext_v2_forwarding_limit:
      "Planınızın yönlendirme adresi sınırına ulaştınız.",
    no_allowed_senders: "İzin verilen gönderen yok",
    add_senders_allowlist_hint:
      "E-postaların her zaman gelen kutunuza ulaşmasını sağlamak için gönderen veya alan adı ekleyin",
    allowed_senders_count: "{{count}} izin verilen gönderen",
    added_on_date: "{{date}} tarihinde eklendi",
    enter_domain_placeholder: "Alan adı girin (örn., sirket.com)",
    enter_email_placeholder: "E-posta adresini girin...",
    remove_count: "Kaldır ({{count}})",
    select_import_source: "E-postalarınızın nereden geldiğini seçin",
    back_to_providers: "← Sağlayıcılara dön",
    drop_files_here: "Dosyaları buraya bırakın",
    drag_drop_files: "Dosyalarınızı buraya sürükleyip bırakın",
    supported_import_formats: "MBOX, EML, CSV ve PST dosyalarını destekler",
    import_file_attachments_note:
      "Ücretli planlarda dosyadan içe aktarma iletilerinizi ekleriyle birlikte getirir. Ücretsiz planda iletileriniz ekleri olmadan gelir.",
    browse_files: "Dosyalara Göz At",
    importing_emails_progress: "E-postalar içe aktarılıyor...",
    emails_of_total: "{{current}} / {{total}} e-posta",
    cancel_import: "İçe Aktarmayı İptal Et",
    emails_imported_count: "{{count}} e-posta içe aktarıldı",
    emails_imported_count_one: "{{count}} e-posta içe aktarıldı",
    duplicates_skipped: "{{count}} kopya atlandı",
    duplicates_skipped_one: "{{count}} kopya atlandı",
    import_attachments_filled:
      "Daha önce içe aktarılan {{count}} iletiye ekler eklendi",
    import_attachments_filled_one:
      "Daha önce içe aktarılan {{count}} iletiye ekler eklendi",
    import_attachment_daily_limit:
      "İçe aktarılan ekler için bugünkü sınıra ulaştınız, bu nedenle bazı iletiler ekleri olmadan geldi. Ekleri eklemek için aynı dosyayı yarın yeniden içe aktarın.",
    import_review_attachments_free:
      "{{count}} iletide ek var. Ücretsiz planda bu iletiler ekleri olmadan gelir. Ekleri korumak için içe aktarmadan önce planınızı yükseltin.",
    import_review_attachments_free_one:
      "{{count}} iletide ek var. Ücretsiz planda bu ileti ekleri olmadan gelir. Ekleri korumak için içe aktarmadan önce planınızı yükseltin.",
    import_attachments_skipped_free:
      "Ücretsiz planda dosyadan içe aktarma ekleri içermediği için {{count}} ileti ekleri olmadan geldi. Ekleri eklemek için planınızı yükseltin ve aynı dosyaları yeniden içe aktarın. İletileriniz yinelenmez.",
    import_attachments_skipped_free_one:
      "Ücretsiz planda dosyadan içe aktarma ekleri içermediği için {{count}} ileti ekleri olmadan geldi. Ekleri eklemek için planınızı yükseltin ve aynı dosyaları yeniden içe aktarın. İletileriniz yinelenmez.",
    import_attachments_skipped_retry:
      "{{count}} ileti ekleri olmadan geldi. Ekleri eklemek için aynı dosyaları daha sonra yeniden içe aktarın. İletileriniz yinelenmez.",
    import_attachments_skipped_retry_one:
      "{{count}} ileti ekleri olmadan geldi. Ekleri eklemek için aynı dosyaları daha sonra yeniden içe aktarın. İletileriniz yinelenmez.",
    import_review_ready: "{{count}} e-posta içe aktarılmaya hazır.",
    import_review_ready_one: "{{count}} e-posta içe aktarılmaya hazır.",
    import_review_trash_found:
      "Bunlardan {{count}} tanesi eski hesabınızda Çöp Kutusu'ndaydı. Nereye taşınacaklarını seçin.",
    import_review_trash_found_one:
      "Bunlardan {{count}} tanesi eski hesabınızda Çöp Kutusu'ndaydı. Nereye taşınacağını seçin.",
    import_review_trash_label: "Çöp Kutusu'ndaki iletiler",
    import_trash_mode_archive: "Arşive taşı",
    import_trash_mode_archive_hint: "Silmeden gelen kutunuzun dışında tutar.",
    import_trash_mode_trash: "Çöp Kutusu'nda bırak",
    import_trash_mode_trash_hint:
      "Aster, Çöp Kutusu'ndaki iletileri 30 gün sonra kalıcı olarak siler.",
    import_trash_mode_skip: "İçe aktarma",
    import_trash_mode_skip_hint: "Bu içe aktarmanın dışında bırakır.",
    import_review_spam_note:
      "Spam klasöründen {{count}} e-posta Spam klasörünüze gider.",
    import_review_spam_note_one:
      "Spam klasöründen {{count}} e-posta Spam klasörünüze gider.",
    import_review_start: "İçe Aktarmayı Başlat",
    import_trash_archived: "Eski Çöp Kutunuzdan {{count}} e-posta Arşiv'de",
    import_trash_archived_one: "Eski Çöp Kutunuzdan {{count}} e-posta Arşiv'de",
    import_trash_kept:
      "{{count}} e-posta Çöp Kutusu'nda ve 30 gün sonra kalıcı olarak silinir",
    import_trash_kept_one:
      "{{count}} e-posta Çöp Kutusu'nda ve 30 gün sonra kalıcı olarak silinir",
    import_trash_skipped: "Eski Çöp Kutunuzdan {{count}} e-posta atlandı",
    import_trash_skipped_one: "Eski Çöp Kutunuzdan {{count}} e-posta atlandı",
    import_drafts_chats_skipped: "{{count}} taslak ve sohbet atlandı",
    import_drafts_chats_skipped_one: "{{count}} taslak veya sohbet atlandı",
    import_invalid_skipped:
      "Göndereni veya içeriği olmayan {{count}} ileti atlandı",
    import_invalid_skipped_one:
      "Göndereni veya içeriği olmayan {{count}} ileti atlandı",
    import_too_large_skipped:
      "{{count}} e-posta {{limit}} MB sınırını aştığı için içe aktarılmadı",
    import_too_large_skipped_one:
      "{{count}} e-posta {{limit}} MB sınırını aştığı için içe aktarılmadı",
    import_folder_hint:
      "Bazı e-postaları bulamıyor musunuz? Spam ve Gönderilmiş klasörlerini kontrol edin - içe aktarılan e-postalar orada sıralanmış olabilir.",
    n_failed_count: "{{count}} başarısız",
    import_failure_read_failed: "{{count}} öğe dosyadan okunamadı",
    import_failure_prepare_failed:
      "{{count}} öğe içe aktarma için hazırlanamadı",
    import_failure_server_rejected:
      "{{count}} öğe sunucu tarafından kabul edilmedi",
    import_failure_upload_failed:
      "{{count}} öğe yüklenemedi. Bağlantınızı kontrol edin.",
    import_reason_too_large: "İçe aktarmak için çok büyük",
    import_reason_unreadable_encoding: "Metin kodlaması okunamadı",
    import_reason_missing_sender: "Gönderen adresi yok",
    import_reason_empty_message: "Konu, gövde veya ek yok",
    import_reason_unsupported_file: "E-posta dosyası değil",
    import_reason_unrecognized_format: "Dosya biçimi tanınmadı",
    import_reason_no_messages: "Dosyada ileti bulunamadı",
    import_reason_parse_failed: "E-posta olarak okunamadı",
    import_reason_read_failed: "Dosya açılamadı",
    import_reason_duplicate: "Zaten posta kutunuzda",
    import_reason_draft_skipped: "Taslak veya sohbet, içe aktarılmadı",
    import_reason_trash_skipped: "Çöp kutusunda, içe aktarılmadı",
    import_reason_encryption_failed: "Şifrelenemedi",
    import_reason_upload_failed: "Yükleme başarısız",
    import_reason_server_rejected: "Sunucu tarafından reddedildi",
    import_reason_unconfirmed:
      "Yükleme onaylanmadı. Dosyayı yeniden içe aktarın.",
    import_reason_storage_full: "Depolama alanınız dolu",
    import_reason_cancelled: "İçe aktarma iptal edildi",
    import_skipped_list_title: "İçe aktarılmayanlar ({{count}})",
    import_download_report: "Listeyi indir",
    import_report_file: "Dosya",
    import_report_message: "İleti",
    import_report_reason: "Neden",
    import_report_message_number: "İleti {{number}}",
    import_retry_failed: "Başarısız olanları yeniden dene",
    import_folders_skipped:
      "{{count}} klasör oluşturulamadı, bu yüzden iletileri gelen kutunuzda.",
    import_folders_skipped_one:
      "{{count}} klasör oluşturulamadı, bu yüzden iletileri gelen kutunuzda.",
    import_folders_skipped_other:
      "{{count}} klasör oluşturulamadı, bu yüzden iletileri gelen kutunuzda.",
    import_folders_skipped_plural:
      "{{count}} klasör oluşturulamadı, bu yüzden iletileri gelen kutunuzda.",
    import_labels_created: "{{count}} etiket oluşturuldu",
    import_labels_created_one: "{{count}} etiket oluşturuldu",
    import_labels_skipped:
      "{{count}} etiket oluşturulamadı, bu yüzden iletileri bu etiketler olmadan içe aktarılır.",
    import_labels_skipped_one:
      "{{count}} etiket oluşturulamadı, bu yüzden iletileri bu etiketler olmadan içe aktarılır.",
    storage_quota_reached:
      "Depolama alanınız dolu. Daha fazla içe aktarım için yer açmak üzere planınızı yükseltin veya bazı e-postaları silin.",
    no_emails_in_file:
      "Seçilen dosyalarda e-posta bulunamadı. Her dosyanın desteklenen bir biçimde olduğundan emin olun (MBOX, EML, CSV veya PST).",
    import_failed:
      "İçe aktarma tamamlanmadı. Tekrar deneyin. Mevcut verileriniz değişmedi.",
    failed_to_parse_file: "Bu dosya okunamadı. Farklı bir dosya deneyin.",
    plan_storage_value: "{{value}} depolama",
    plan_aliases_count: "{{count}} takma ad",
    plan_domains_count: "{{count}} alan adı",
    forwarding_rules_count: "{{count}} yönlendirme kuralı",
    keeps_copy: "Kopya saklar",
    vacation_reply_title: "Tatil Otomatik Yanıtı",
    vacation_reply_description:
      "Uzaktayken gelen e-postalar için otomatik yanıt ayarlayın. Yalnızca gönderici ve alıcı meta verilerini kullanır, e-posta içeriğine erişmez.",
    vacation_reply_subject: "Konu",
    vacation_reply_body: "Mesaj",
    vacation_reply_start_date: "Başlangıç tarihi",
    vacation_reply_end_date: "Bitiş tarihi",
    vacation_reply_external_only: "Yalnızca harici gönderilere yanıt ver",
    vacation_reply_enabled: "Otomatik yanıt etkin",
    vacation_reply_starts_on: "Otomatik yanıt başlangıcı: {{date}}",
    vacation_reply_ended_on: "Otomatik yanıt sona erdi: {{date}}",
    vacation_reply_disabled: "Otomatik yanıt duraklatıldı",
    vacation_reply_save: "Kaydet",
    vacation_reply_delete: "Sil",
    vacation_reply_delete_title: "Tatil yanıtı silinsin mi?",
    vacation_reply_delete_message: "Tatil yanıtınız ve zamanlaması kaldırılır.",
    delete_forwarding_rule_title: "Yönlendirme kuralı kaldırılsın mı?",
    delete_forwarding_rule_message:
      "Bu kurala uyan e-postalar artık yönlendirilmez.",
    vacation_reply_empty: "Otomatik yanıt yapılandırılmadı",
    vacation_reply_saved: "Otomatik yanıt kaydedildi",
    vacation_reply_deleted: "Otomatik yanıt silindi",
    vacation_reply_toggled_on: "Tatil yanıtı açıldı",
    vacation_reply_toggled_off: "Tatil yanıtı kapatıldı",
    blocked_senders_title: "Engellenen Göndericiler",
    blocked_senders_description:
      "Engellenen göndericilerden gelen e-postalar gelen kutunuzdan otomatik olarak filtrelenir.",
    no_blocked_senders: "Engellenen gönderen yok",
    block_senders_hint:
      "Gönderenlerden gelen e-postaları gelen kutunuzdan filtrelemek için profil menüsünden engelleyin",
    blocked_senders_count: "{{count}} engellenen gönderen",
    blocked_date: "Engellenme tarihi: {{date}}",
    block_dialog_title_sender: "{{sender}} engellensin mi?",
    block_dialog_title_domain: "{{domain}} engellensin mi?",
    block_mode_block: "Tamamen engelle",
    block_mode_block_description:
      "Bu gönderenden gelen iletiler teslim edilmez. Spam dahil hiçbir klasörde görünmez.",
    block_mode_spam: "Spam'e gönder",
    block_mode_spam_description:
      "Bu gönderenden gelen iletiler Spam klasörünüze gider.",
    block_move_existing:
      "Bu gönderenden gelen mevcut iletileri de Çöp Kutusu'na taşı",
    block_move_existing_count:
      "Bu gönderenden gelen {{count}} mevcut iletiyi de Çöp Kutusu'na taşı",
    block_move_existing_count_one:
      "Bu gönderenden gelen {{count}} mevcut iletiyi de Çöp Kutusu'na taşı",
    block_restore_hint_days:
      "Bunları {{count}} gün boyunca Çöp Kutusu'ndan geri yükleyebilirsiniz.",
    block_restore_hint_days_one:
      "Bunları {{count}} gün boyunca Çöp Kutusu'ndan geri yükleyebilirsiniz.",
    block_restore_hint: "Bunları Çöp Kutusu'ndan geri yükleyebilirsiniz.",
    block_also_report: "Spam olarak da bildir",
    blocked_senders_mode_description:
      "Engellenen gönderenlerden ve alan adlarından gelen postalar, her biri için seçtiğiniz seçeneğe göre size teslim edilmez veya Spam'e gider. Bir alan adını engellemek alt alan adlarını da engeller.",
    block_default_mode: "Yeni engellemeler için varsayılan",
    blocked_mode_block_label: "Tamamen engellendi",
    blocked_mode_spam_label: "Spam'e gönderiliyor",
    block_mode_label: "Engelleme seçeneği",
    unblock_new_mail_only: "Engeli kaldırmak yalnızca yeni postaları etkiler.",
    block_moved_to_trash: "{{count}} ileti Çöp Kutusu'na taşındı",
    block_moved_to_trash_one: "{{count}} ileti Çöp Kutusu'na taşındı",
    block_move_partial:
      "Bazı mevcut iletiler Çöp Kutusu'na taşınamadı. Daha sonra tekrar deneyin.",
    block_system_sender_refused: "Aster sistem iletilerini engelleyemezsiniz.",
    block_mode_updated: "Engelleme seçeneği güncellendi",
    snooze_description:
      "İstenmeyen abonelikleri erteleyin. Aster, ertelenen göndericileri gelen kutunuzdan otomatik olarak filtreler.",
    active_count: "Aktif ({{count}})",
    snoozed_count: "Ertelenen ({{count}})",
    snooze_count: "Ertele ({{count}})",
    scan_inbox: "Gelen Kutusunu Tara",
    scanning_progress: "Taranıyor ({{processed}}/{{total}})",
    no_snoozed_senders: "Ertelenen gönderen yok",
    no_subscriptions_detected: "Abonelik algılanmadı",
    delete_selected_subscriptions: "Sil ({{count}})",
    delete_subscriptions_title: "{{count}} abonelik silinsin mi?",
    delete_subscriptions_title_one: "{{count}} abonelik silinsin mi?",
    delete_subscriptions_body:
      "Silinen girişleri geri yükleyemezsiniz. Bir gönderen size tekrar e-posta gönderirse bu listede yeniden görünür.",
    bulk_unsubscribe_pages_note:
      "Web sitesi kullanan göndericiler ardından listelenir, böylece onları tek tek tamamlayabilirsiniz.",
    bulk_unsubscribe_position: "{{current}} / {{total}}",
    bulk_unsubscribe_pages_title: "Her web sitesinde tamamlayın",
    bulk_unsubscribe_pages_body:
      "Bu göndericiler otomatik istekleri kabul etmiyor. Sayfayı açın, orada abonelikten çıkın ve ardından tamamlandı olarak işaretleyin.",
    bulk_unsubscribe_mark_done: "Tamamlandı olarak işaretle",
    bulk_unsubscribe_summary_title: "Abonelikten çıkma sonuçları",
    bulk_unsubscribe_summary_automatic: "Otomatik olarak çıkıldı",
    bulk_unsubscribe_summary_website: "Web sitesinde çıkıldı",
    bulk_unsubscribe_summary_skipped: "Atlandı",
    bulk_unsubscribe_summary_failed: "Çıkılamadı",
    bulk_unsubscribe_summary_note:
      "Atladığınız veya çıkılamayan göndericiler Etkin listenizde kalır.",
    subscriptions_deleted: "{{count}} abonelik silindi",
    subscriptions_deleted_one: "{{count}} abonelik silindi",
    delete_subscriptions_failed:
      "Seçilen abonelikler silinemedi. Tekrar deneyin.",
    snoozed_appear_here: "Ertelediğiniz göndericiler burada görünür",
    scan_inbox_description:
      "Bültenleri ve pazarlama e-postalarını algılamak için 'Gelen Kutusunu Tara' düğmesine tıklayın",
    emails_count: "{{count}} e-posta",
    newsletter: "Bülten",
    social: "Sosyal",
    transactional: "İşlemsel",
    other: "Diğer",
    email_signature_title: "E-posta İmzası",
    email_signature_description:
      "E-posta imzalarınızı oluşturun ve yönetin. Tüm imzalar uçtan uca şifrelidir.",
    signature_mode: "İmza Modu",
    signature_off: "Kapalı",
    signature_auto: "Otomatik",
    signature_manual: "Elle",
    signature_off_description: "E-postalarınıza imza eklenmez.",
    signature_auto_description:
      "Varsayılan imzanız yeni e-postalara otomatik olarak eklenir.",
    signature_manual_description:
      "E-posta yazarken elle imza ekleyebilirsiniz.",
    your_signatures: "İmzalarınız ({{count}})",
    add_signature: "İmza Ekle",
    signature_name: "İmza Adı",
    signature_name_placeholder: "örn., İş, Kişisel, Resmi",
    signature_content: "İmza İçeriği",
    signature_content_placeholder:
      "Saygılarımla,\nAdınız\neposta@adresiniz.com",
    signature_name_required: "Bu imza için bir ad girin.",
    signature_content_required: "Bu imzaya içerik ekleyin.",
    signature_image_too_large:
      "Bu görsel imzanıza eklemek için çok büyük. Daha küçük bir görsel seçin.",
    signature_too_large:
      "İmzanız kaydedilemeyecek kadar büyük. Bir görseli kaldırın veya metni kısaltın.",
    signature_image_invalid:
      "Yalnızca PNG, JPEG, GIF ve WebP görselleri eklenebilir.",
    signature_image_failed: "Bu görsel eklenemedi. Başka bir dosya deneyin.",
    signature_divider_limit: "Bir imza en fazla {{count}} ayırıcı içerebilir.",
    plain_text_hint:
      "Yalnızca düz metin. Biçimlendirme için satır sonlarını kullanın.",
    update_signature: "İmzayı Güncelle",
    create_signature: "İmza Oluştur",
    no_signatures_yet: "Henüz imza yok",
    no_signatures_description:
      "E-postalarınızı kişiselleştirmek için ilk imzanızı oluşturun.",
    default_badge: "Varsayılan",
    signature_placement: "İmza Yerleşimi",
    signature_placement_description:
      "İmzanızın yanıtlarda nerede görüneceğini seçin",
    below_quoted_text: "Alıntılanan metnin altında",
    below_quoted_description: "İmza alıntılanan mesajdan sonra görünür",
    above_quoted_text: "Alıntılanan metnin üstünde",
    above_quoted_description: "İmza alıntılanan mesajdan önce görünür",
    signature_other_addresses: "Diğer tüm adresler",
    signature_used_for_other: "Diğer tüm adresler için kullanılır",
    signature_used_by: "{{addresses}} tarafından kullanılıyor",
    signature_used_by_name: "{{name}} tarafından kullanılıyor",
    signature_not_used: "Otomatik olarak kullanılmaz",
    signature_default_help: "Bunu değiştirmek için başka bir imzada açın",
    signature_primary_address: "Birincil adres",
    signature_address_off: "Kapalı",
    signature_moves_from: "Kaydettiğinizde {{name}} imzasından buraya taşınır",
    signature_duplicate: "Çoğalt",
    signature_copy_name: "{{name}} (kopya)",
    signature_stays_in_list: "İmzası listenizde kalır.",
    signatures_stay_with_addresses: "İmzalar aynı e-posta adreslerinde kalır.",
    address_change_effect_alias_body_keeps_signatures:
      "Bu takma ad için ayarladığınız kurallar, yönlendirmeler ve ters rumuzlar kaldırılır. Bu adrese gönderilen iletiler, artık birincil adresiniz olarak gelmeye devam eder.",
    signature_alias: "Şuna uygula",
    signature_placement_inherit: "Genel ayarı kullan",
    signature_alias_conflict_error:
      "Başka bir imza bu takma adı zaten kullanıyor. Farklı bir takma ad seçin.",
    email_templates_title: "E-posta Şablonları",
    email_templates_description:
      "Yeniden kullanılabilir e-posta şablonları oluşturun ve yönetin. Tüm şablonlar uçtan uca şifrelidir.",
    your_templates: "Şablonlarınız ({{count}})",
    add_template: "Şablon Ekle",
    template_name: "Şablon Adı",
    template_name_placeholder: "örn., Toplantı Talebi",
    category: "Kategori",
    category_placeholder: "örn., İş, Kişisel",
    template_content: "Şablon İçeriği",
    template_content_placeholder:
      "Merhaba [İsim],\n\nBir toplantı planlamak istiyorum...\n\nSaygılarımla",
    placeholders_hint:
      "Her e-postayı özelleştirmek için [İsim] ve [Tarih] gibi yer tutucular kullanın.",
    update_template: "Şablonu Güncelle",
    create_template: "Şablon Oluştur",
    no_templates_yet: "Henüz şablon yok",
    no_templates_description:
      "E-posta yazımını hızlandırmak için ilk şablonunuzu oluşturun.",
    spam_filtering_title: "Spam Filtreleme",
    spam_filtering_description:
      "Spam'in nasıl algılanacağını ve yönetileceğini yapılandırın.",
    spam_sensitivity: "Spam Hassasiyeti",
    auto_delete_spam_after: "Spam'i şu süre sonra otomatik sil:",
    auto_delete_trash_after: "Çöp kutusunu şu süre sonra otomatik sil:",
    auto_delete_trash_description:
      "E-postalar, Çöp Kutusu'na taşındıktan bu süre sonra kalıcı olarak silinir.",
    spam_delete_hint: "Bu süreden eski spam e-postalar kalıcı olarak silinecek",
    save_changes: "Değişiklikleri Kaydet",
    spam_low: "Düşük",
    spam_low_description: "Yalnızca belirgin spam filtrelenir",
    spam_medium: "Orta",
    spam_medium_description: "Dengeli filtreleme",
    spam_high: "Yüksek",
    spam_high_description:
      "Agresif filtreleme, bazı meşru e-postaları yakalayabilir",
    retention_7_days: "7 gün",
    retention_14_days: "14 gün",
    retention_30_days: "30 gün",
    retention_60_days: "60 gün",
    retention_90_days: "90 gün",
    retention_days_count: "{{ days }} gün",
    retention_180_days: "180 gün",
    retention_365_days: "365 gün",
    retention_never: "Asla (süresiz sakla)",
    import_emails_title: "E-postaları İçe Aktar",
    import_add_another: "Başka bir hesap ekle",
    import_choose_source: "Bir kaynak seçin",
    import_emails_description:
      "E-postalarınızı Gmail, Outlook veya diğer e-posta hizmetlerinden getirin. Yüklediğiniz dosyalar cihazınızda şifrelenir; bağlı bir hesaptan gelen postalar ise kaydedilmeden önce Aster sunucuları tarafından şifrelenir.",
    import_emails_button: "E-postaları İçe Aktar",
    recent_imports: "Son İçe Aktarmalar",
    status_pending: "Beklemede",
    status_in_progress: "İşleniyor",
    status_completed: "Tamamlandı",
    status_failed: "Başarısız",
    status_active_attention_tip:
      "Aster, bu alan adının bazı DNS kayıtlarını bulamıyor. Kayıtların hâlâ yerinde olduğunu kontrol edin, ardından yeniden doğrulayın.",
    status_active_tip:
      "Alan adınız ayarlandı, e-posta göndermeye ve almaya hazır.",
    status_pending_tip:
      "Aster, DNS kayıtlarınızı henüz bulamadığı için beklemede. Kayıtları DNS sağlayıcınızda ekleyin, ardından doğrulayın.",
    status_verifying_tip:
      "Aster, DNS kayıtlarınızı kontrol ediyor. Kayıtları ekledikten sonra bu işlem birkaç dakika sürebilir.",
    status_dns_pending_tip:
      "Bazı DNS kayıtları eksik olduğu veya henüz yayılmadığı için beklemede. DNS değişiklikleri 48 saati bulabilir.",
    status_suspended_tip:
      "Bu alan adı askıya alındı. Geri yüklemek için destek ekibiyle iletişime geçin.",
    status_failed_tip:
      "Aster bu alan adını doğrulayamadı. DNS kayıtlarınızın eşleştiğini kontrol edin, ardından yeniden doğrulayın.",
    status_cancelled: "İptal Edildi",
    status_interrupted: "Yarıda kaldı",
    import_interrupted_hint:
      "Kalanları eklemek için aynı dosyayı yeniden içe aktarın. Aster Mail, posta kutunuzda zaten bulunan iletileri atlar.",
    import_interrupted_error:
      "Bu içe aktarma tamamlanmadan durdu. Kalanları eklemek için aynı dosyayı yeniden içe aktarın. Aster Mail, posta kutunuzda zaten bulunan iletileri atlar.",
    just_now: "Az önce",
    source_import: "{{source}} İçe Aktarma",
    imported_skipped: "{{imported}} içe aktarıldı{{skipped}}",
    export_import_settings_title: "Ayarları Dışa ve İçe Aktar",
    export_import_settings_description:
      "Ayarlarınızı yedekleyin veya başka bir hesaba aktarın",
    export_settings: "Ayarları Dışa Aktar",
    import_settings_button: "Ayarları İçe Aktar",
    invalid_settings_format:
      "Bu dosya beklenen ayar biçimine uymuyor. Farklı bir dışa aktarım dosyası deneyin. Mevcut ayarlarınız değişmedi.",
    settings_imported: "Ayarlar içe aktarıldı",
    rule_name_optional: "Kural Adı (isteğe bağlı)",
    rule_name_placeholder: "örn., İş e-postaları, Bülten yedekleme...",
    conditions: "Koşullar",
    value_placeholder: "Değer...",
    add_condition: "Koşul ekle",
    and_logic_hint: "Birden fazla koşul VE mantığı kullanır, tümü eşleşmelidir",
    forward_to: "Yönlendir:",
    email_address_input_placeholder: "E-posta adresini girin...",
    add_another_address: "Başka bir adres ekle",
    keep_copy_inbox: "Gelen kutumda bir kopya sakla",
    save_rule: "Kuralı Kaydet",
    all_emails_option: "Tüm e-postalar",
    from_option: "Kimden",
    to_option: "Kime",
    subject_option: "Konu",
    contains_option: "içerir",
    equals_option: "eşittir",
    starts_with_option: "ile başlar",
    ends_with_option: "ile biter",
    matches_regex_option: "regex ile eşleşir",
    account_diagnostics: "Hesap Teşhisi",
    connection_status: "Bağlantı Durumu",
    imap_label: "IMAP",
    smtp_label: "SMTP",
    last_checked: "Son kontrol: {{time}}",
    error_details: "Hata ayrıntıları",
    consecutive_failures: "Üst üste {{count}} başarısızlık",
    server_capabilities: "Sunucu Yetenekleri",
    tls_information: "TLS Bilgisi",
    run_health_check: "Sağlık Kontrolü Yap",
    connection_failed:
      "Bağlanılamadı. Ayarlarınızı kontrol edip tekrar deneyin.",
    removed_forwarding_rule: '"{{ name }}" yönlendirme kuralı kaldırıldı',
    removed_forwarding_rules_count: "{{ count }} yönlendirme kuralı kaldırıldı",
    removed_forwarding_rules_count_one:
      "{{ count }} yönlendirme kuralı kaldırıldı",
    customize_toolbar: "Araç çubuğunu özelleştir",
    customize_toolbar_description:
      "Alt araç çubuğunda hangi işlemlerin görüneceğini seçin.",
    toolbar_dots_hint:
      "Üç nokta menüsü her zaman tüm seçeneklerle birlikte görünür.",
    toolbar_section_quick_actions: "Hızlı İşlemler",
    toolbar_section_organize: "Düzenle",
    haptic_feedback_title: "Dokunsal geri bildirim",
    haptic_feedback_label: "Önemli işlemlerde titreşim",
    swipe_actions: "Kaydırma Hareketleri",
    swipe_left: "Sola kaydır",
    swipe_right: "Sağa kaydır",
    swipe_none: "Yok",
    swipe_toggle_read: "Okundu veya okunmadı olarak işaretle",
    swipe_actions_description:
      "E-postalarda sola veya sağa kaydırdığınızda ne olacağını seçin.",
    badges_title: "Rozetler",
    badges_description: "Kazandığınız rozetleri gösterin.",
    badges_description_full:
      "Hesabınızda kazanılan rozetler profilinizde ve isteğe bağlı olarak e-postalarda görüntülenir.",
    no_encryption_key: "Şifreleme anahtarı yok",
    encryption_key_load_failed:
      "Şifreleme anahtarınız yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.",
    encryption_banner_title:
      "Özel anahtarlarınızın kilidini yalnızca siz açabilirsiniz",
    encryption_banner_you: "Siz",
    encryption_banner_recipient: "Alıcı",
    storage_format_title: "Depolama formatı",
    storage_format_aster_server: "Aster sunucusu",
    storage_format_decentralized_ipfs: "Özel IPFS",
    storage_format_ipfs_confirm_title: "IPFS depolamaya geç",
    choose_notification_events:
      "Hangi etkinliklerin bildirim tetikleyeceğini seçin",
    quiet_hours_schedule: "Zamanlama",
    conversation_grouping: "Görüşme gruplaması",
    conversation_grouping_confirm_title: "Görüşme gruplaması kapatılsın mı?",
    show_message_size: "Mesaj boyutunu göster",
    relative_dates: "Göreli tarihler",
    relative_dates_description:
      "Son iletilerde tarih yerine Bugün ve Dün gösterilir",
    info_relative_dates_title: "Göreli tarihler",
    info_relative_dates_description:
      "Bu açıkken bugün ve dün gelen iletiler Bugün ve Dün olarak görünür. İletinin gönderildiği veya alındığı tarih ve saatin ileti listesinde, iletide ve yazdırmada her zaman görünmesi için kapatın.",
    emoji_skin_tone: "Emoji ten rengi",
    emoji_skin_tone_description:
      "Tepkilerde ve emoji seçicide kişi ve el emojileri için ten rengi",
    info_emoji_skin_tone_title: "Emoji ten rengi",
    info_emoji_skin_tone_description:
      "Kişi ve el emojileri için ten rengini seçin. Seçiminiz emoji seçiciye ve gönderdiğiniz tepkilere uygulanır ve tüm cihazlarınızla eşitlenir. Ten rengi olmayan emojiler değişmez.",
    compose_from_selected_alias: "Seçili takma addan yaz",
    compose_from_selected_alias_description:
      "Yeni iletiler, kenar çubuğunda açık olan takma adı gönderen olarak kullanır",
    info_compose_from_selected_alias_title: "Seçili takma addan yaz",
    info_compose_from_selected_alias_description:
      "Bu ayar açıkken, kenar çubuğunda bir takma ad açıkken başlattığınız yeni ileti o takma addan gönderilir. Yanıtlar, iletmeler ve taslaklar kendi gönderenini korur; Kimden adresini göndermeden önce yine de değiştirebilirsiniz.",
    show_alias_indicators: "Takma ad göstergelerini göster",
    show_alias_indicators_description:
      "Takma adlarınızdan birine gelen mesajları işaretler",
    auto_save_recipients: "Son alıcıları otomatik kaydet",
    disable_recent_recipients_title: "Son alıcılar devre dışı bırakılsın mı?",
    disable_and_clear: "Devre dışı bırak ve verileri temizle",
    default_email_app: "Varsayılan e-posta uygulaması",
    manage_plan: "Planı yönet",
    manage_plan_description: "Aboneliğinizde değişiklik yapın",
    change_plan: "Planı değiştir",
    change_plan_description:
      "Faturalandırma portalı üzerinden aboneliğinizi yükseltin veya düşürün",
    cancel_plan_warning:
      "Faturalandırma döneminizin sonuna kadar premium özelliklerinizi kullanmaya devam edersiniz, ardından planınız Ücretsiz'e geçer. E-postalarınız, kişileriniz ve ayarlarınız sizinle kalır.",
    checkout_welcome: "Aster'e hoş geldiniz. Aboneliğiniz etkin.",
    grace_period_remaining:
      "Planınız Ücretsiz'e geçmeden önce ödeme yöntemini güncellemek için {{days}} gününüz var.",
    update_payment_method: "Ödeme yöntemini güncelle",
    payment_past_due_pay_body:
      "{{plan}} planınızı korumak için açık faturayı ödeyin. Herhangi bir kartla ödeyebilirsiniz ve e-postalarınız etkilenmez.",
    payment_past_due_pay_body_days:
      "{{plan}} planınızı korumak için açık faturayı {{days}} gün içinde ödeyin. Bu sürenin sonunda planınız Free'ye geçer. Herhangi bir kartla ödeyebilirsiniz ve e-postalarınız etkilenmez.",
    currency: "Para Birimi",
    select_currency: "Para birimi seçin",
    switch_to_yearly: "Yıllığa geç",
    switch_to_monthly: "Aylığa geç",
    switch_billing_confirm: "Faturalandırma döngüsünü değiştir",
    billing_switched: "Faturalandırma döngüsü değiştirildi",
    failed_switch_billing:
      "Faturalandırma döngünüz değiştirilemedi. Tekrar deneyin. Mevcut döngünüz hâlâ geçerli.",
    current_billing_interval: "{{interval}} faturalandırılır",
    switching_billing: "Değiştiriliyor...",
    billing_banner_title: "Aster ile daha fazlasını elde edin",
    billing_banner_cta: "Seçenekleri keşfet",
    storage_addons: "Ek depolama",
    per_month_short: "/ay",
    add_storage: "Depolama ekle",
    popular: "Popüler",
    best_value: "En iyi değer",
    purchase_addon: "Eklenti satın al",
    addon_purchased: "Depolama eklentisi satın alındı.",
    cancel_addon: "İptal Et",
    addon_cancelled: "Depolama eklentisi iptal edildi.",
    active_addons: "Etkin eklentileriniz",
    no_active_addons: "Aktif depolama eklentisi yok.",
    confirm_cancel_addon: "Depolama eklentisini iptal et",
    addon_purchase_failed:
      "Eklenti satın alma işlemi başlatılamadı. Tekrar deneyin. Faturalandırmanız değişmedi.",
    addon_cancel_failed:
      "Depolama eklentiniz iptal edilemedi. Tekrar deneyin. Eklentiniz hâlâ etkin.",
    addon_purchase_success: "Ödemeye yönlendiriliyor...",
    addon_checkout_opened: "Satın alma işleminizi yeni sekmede tamamlayın.",
    plan_recommended: "Önerilen",
    plan_top_tier_title: "En üst plandasınız",
    plan_top_tier_note:
      "{{plan}}, tüm planlar arasında en fazla depolama alanını içerir. Daha fazla alana ihtiyacınız olursa ek depolama ekleyebilirsiniz.",
    plan_add_storage_link: "Daha fazla depolama ekle",
    plan_current_title: "{{plan}} planındasınız",
    plan_current_note:
      "Depolama alanınızın %{{percent}} kadarını kullandınız, bol bol yeriniz var.",
    plan_storage_tight_note:
      "Depolama alanınızın %{{percent}} kadarını kullandınız. {{plan}} size daha fazla alan sunar.",
    per_year_short: "/yıl",
    save_yearly: "{{amount}} tasarruf edin",
    plan_most_popular: "En popüler",
    plan_billed_monthly: "Aylık faturalandırılır",
    billing_monthly: "Aylık",
    billing_yearly: "Yıllık",
    subscribe: "Abone Ol",
    free_plan_includes: "3 takma ad, 1 özel alan adı",
    upgrade_for_more: "Daha fazla depolama, takma ad ve özellik için yükseltin",
    free_upgrade_title: "{{plan}} ile daha fazlasını yapın",
    free_upgrade_price_note: "Planlar ayda {{price}} fiyatından başlar.",
    upgrade_for_more_short: "Daha fazlası için yükseltin",
    plans_coming_soon: "Plan abonelikleri yakında geliyor.",
    plan_f_storage: "{{value}} şifreli depolama",
    plan_f_attachments: "{{value}} eke kadar",
    plan_f_aliases: "{{value}} e-posta takma adı",
    plan_f_domains: "{{value}} özel alan adı",
    plan_f_send_limit: "Günlük {{value}} e-posta",
    plan_f_templates: "{{value}} e-posta şablonu",
    plan_f_read_receipts: "Okundu bilgileri",
    plan_tip_attachments:
      "Bir iletideki tüm eklerin toplam boyutu. Tek bir dosya en fazla 50 MB olabilir.",
    plan_tip_signed_in_accounts:
      "Aynı cihazda aynı anda kaç Aster hesabında oturum açık tutabileceğin. Her hesap kendi aboneliğini korur ve hesaplar arasında geçerken o hesabın parolası istenir.",
    plan_tip_send_limit:
      "Aster dışındaki adresleri sayar ve her gün 00.00 UTC'de sıfırlanır. Yeni hesaplar daha düşük bir limitle başlar ve ilk hafta içinde tam limite ulaşır.",
    plan_tip_ghost_aliases:
      "E-postalarını rastgele bir adresten gönder, böylece alıcılar gerçek kimliğine ulaşamaz.",
    plan_tip_smart_folders:
      "Belirlediğin kurallara göre e-postaları klasörlere otomatik olarak yerleştir.",
    plan_tip_folder_lock:
      "Hassas klasörleri ayrı bir parolayla kilitleyerek ek bir güvenlik katmanı ekle.",
    plan_tip_sender_pinning:
      "Bir takma adı belirli göndericilere kilitle: yalnızca onlar bu adres üzerinden sana ulaşabilir.",
    plan_tip_alias_rules:
      "Her takma ad için gönderici veya konuya göre e-postaları engelle ya da çöpe taşı.",
    plan_tip_reverse_alias:
      "Gerçek adresini göstermeden her e-postayı yanıtla.",
    plan_tip_alias_directory:
      "herhangibirsey.anahtar@{{domain}} adresine gönderilen e-posta otomatik olarak yeni bir takma ad oluşturur.",
    plan_tip_instant_alias_delete:
      "Takma adları hemen silin ve hayalet takma adların süresini hemen sona erdirin. Supernova'da 30 günlük bekleme yoktur.",
    plan_tip_zero_knowledge:
      "Zorlansak bile saklanan postalarınızı okuyamayız. Anahtarlarınız saklanmadan önce parolanızla şifrelenir, bu yüzden onları asla şifresiz görmeyiz.",
    plan_tip_tracker_protection:
      "Görünmez izleme pikselleri, e-postalar gelen kutuna ulaşmadan önce temizlenir.",
    plan_tip_key_rotation:
      "Daha güçlü güvenlik için şifreleme anahtarlarını düzenli aralıklarla otomatik olarak değiştir.",
    plan_tip_imap_smtp:
      "Apple Mail, Thunderbird, Outlook veya herhangi bir IMAP istemcisini bağla. Cihazında çalışan Aster Bridge yardımcı uygulamasıyla çalışır.",
    plan_tip_external_accounts:
      "Gmail veya Outlook gibi harici sağlayıcılardaki e-postaları IMAP ya da POP3 ile doğrudan Aster'da bağla ve eşitle.",
    plan_tip_carddav:
      "Kişilerini macOS ve iOS'taki Kişiler, Android'deki DAVx5 veya herhangi bir CardDAV istemcisiyle eşitle. Cihazında çalışan Aster Bridge yardımcı uygulamasıyla çalışır.",
    plan_tip_alias_avatars:
      "Her takma ad ve özel alan adı adresi için ayrı profil fotoğrafı belirle.",
    plan_f_custom_themes: "Özel temalar",
    plan_f_smart_folders: "Akıllı klasörler",
    plan_f_imap_smtp: "IMAP ve SMTP erişimi",
    plan_f_imap_smtp_bridge:
      "Aster Bridge ile posta uygulaması erişimi (IMAP ve SMTP)",
    plan_f_bridge_hint:
      "Cihazınızdaki Aster Bridge yardımcı uygulaması üzerinden çalışır.",
    plan_f_external_accounts: "Harici hesaplar (IMAP & POP3)",
    plan_f_signed_in_accounts: "Oturum açılan hesaplar",
    plan_f_caldav: "Cihazlarınız arasında takvim senkronizasyonu",
    plan_f_encrypted_exports: "Şifreli dışa aktarımlar",
    plan_f_hardware_keys: "Donanım güvenlik anahtarları",
    plan_f_api_access: "API erişimi",
    plan_f_support_email: "E-posta desteği",
    plan_f_support_priority: "Öncelikli destek",
    plan_f_support_dedicated: "Özel canlı destek",
    plan_f_ghost_aliases: "Aylık {{value}} ghost takma adı",
    plan_f_signatures: "{{value}} HTML imzası",
    plan_f_unlimited_folders: "Sınırsız klasör ve etiket",
    plan_f_unlimited_filters: "Sınırsız özel filtre",
    plan_f_vacation_reply: "Tatil otomatik yanıtı",
    plan_f_catch_all: "Tümünü yakala e-posta adresi",
    plan_f_auto_forwarding: "Otomatik yönlendirme",
    plan_f_subscription_manager: "Abonelik yöneticisi",
    plan_f_carddav_import: "CardDAV kişi içe aktarma",
    plan_f_contact_merge: "Kişi birleştirme sihirbazı",
    plan_f_encrypted_export: "Şifreli dışa aktarma",
    plan_f_password_folders: "Parola korumalı klasörler",
    plan_f_custom_key_rotation: "Özel anahtar döndürme aralıkları",
    plan_f_multi_accounts: "{{value}} çoklu hesap",
    feature_linked_accounts: "Bağlı hesaplar",
    plan_f_receipt_tracking: "Makbuz ve kargo takibi",
    plan_f_early_access: "Yeni özelliklere erken erişim",
    plan_f_unlimited_contacts: "Sınırsız kişi",
    plan_f_unlimited_snoozed: "Sınırsız ertelenmiş e-posta",
    plan_f_unlimited_scheduled: "Sınırsız zamanlanmış gönderim",
    plan_f_auto_delete_spam: "Spam ve çöp kutusunu otomatik sil",
    plan_f_quiet_hours: "Sessiz saatler",
    storage_approaching_title: "Depolama alanı doluyor.",
    storage_approaching_description:
      "Depolama alanınızın %75'inden fazlasını kullandınız. Alanınızın dolmaması için bazı eski e-postaları silin veya planınızı yükseltin.",
    storage_warning_title: "Depolama alanınız azalıyor.",
    storage_warning_description:
      "Depolama alanınızın %90'ından fazlasını kullandınız. Posta almaya devam etmek için bazı e-postaları silin veya planınızı yükseltin.",
    storage_overview_description:
      "Alanınızı neyin kullandığını görün ve ihtiyacınız olmayanları temizleyin.",
    storage_promo_title: "Ek depolamada tasarruf edin",
    storage_promo_body:
      "Ek depolamanın ilk {{months}} ayında %{{percent}} indirim kazanın.",
    storage_promo_body_singular:
      "Ek depolamanın ilk ayında %{{percent}} indirim kazanın.",
    storage_promo_note:
      "İndirim yalnızca ilk depolama eklentinizde geçerlidir.",
    storage_select_option_first:
      "Daha fazla depolama satın almak için önce bir seçenek belirleyin.",
    storage_promo_cta: "Eklentileri gör",
    storage_used_of_total: "{{total}} alanın {{used}} kadarı kullanıldı",
    storage_hero_title: "Aster depolama alanı",
    inbox_footer_legal: "Yasal",
    inbox_footer_terms: "Koşullar",
    inbox_footer_privacy: "Gizlilik",
    inbox_footer_other_device_activity:
      "Başka bir cihazdaki son etkinlik: {{time}}",
    inbox_footer_only_this_device: "Yalnızca bu cihazda oturum açık",
    storage_nudge_almost_title: "Depolama alanı neredeyse dolu",
    storage_nudge_critical_title: "Depolama alanınız bitmek üzere",
    storage_nudge_full_title: "Depolama alanınız dolu",
    storage_nudge_offer: "Ayda {{price}} karşılığında {{size}} daha alın",
    storage_nudge_offer_generic:
      "Daha fazla depolama alanı için planınızı yükseltin",
    storage_nudge_body:
      "Depolama alanınız dolduğunda e-posta gönderemez veya içe aktaramazsınız.",
    storage_nudge_full_body:
      "Yer açana kadar e-posta gönderemez veya içe aktaramazsınız. Mevcut e-postalarınız güvende.",
    storage_nudge_free_up: "Yer aç",
    storage_nudge_get_storage: "Depolama al",
    storage_free_space:
      "{{size}} boş, depolamanızın {{percent}} kadarı kullanıldı",
    storage_breakdown_title: "Depolamanızı ne kullanıyor",
    storage_breakdown_empty: "Depolamanızda henüz bir şey yok.",
    storage_col_category: "Kategori",
    storage_col_items: "Öğeler",
    storage_items_count: "{{count}} öğe",
    storage_items_count_one: "{{count}} öğe",
    storage_col_size: "Boyut",
    storage_col_share: "Pay",
    storage_capacity_title: "Kapasite",
    storage_included_with_plan: "Planınıza dahil",
    storage_from_addons: "Eklentilerden",
    storage_family_allocation: "Aile payınız",
    storage_member_allocation_title: "Aile depolama dağılımı",
    storage_manage_family: "Aileyi yönet",
    storage_unassigned: "{{size}} atanmadı",
    storage_family_plan_shared: "Planınız, tüm ailenizle paylaşılan {{size}} içerir.",
    storage_total_capacity: "Toplam kapasite",
    storage_available: "Kullanılabilir",
    storage_folders_title: "En büyük klasörler",
    storage_folders_desc:
      "Her bloğun boyutu, klasörünün kullandığı alana göre belirlenir. Ayrıntıları görmek için bir blok seçin.",
    storage_folders_empty: "Henüz depolama alanı kullanan klasör yok.",
    storage_folder_share: "Kullanılan depolama alanına oranı: {{percent}}",
    storage_folder_emails: "{{count}} emails",
    storage_folder_emails_one: "{{count}} email",
    storage_folder_attachments: "{{count}} attachments",
    storage_folder_attachments_one: "{{count}} attachment",
    storage_folder_average: "E-posta başına ortalama {{size}}",
    storage_other_folders: "Diğer klasörler",
    storage_insights_title: "At a glance",
    storage_insight_reclaimable: "Temizlenebilir",
    storage_insight_reclaimable_hint: "Çöp kutusu ve spam",
    storage_insight_largest: "En büyük kategori",
    storage_insight_average: "Ortalama öğe boyutu",
    storage_insight_items: "Toplam öğe",
    storage_status_healthy: "Bol yer var",
    storage_status_filling: "Dolmaya başladı",
    storage_status_critical: "Neredeyse dolu",
    storage_status_full: "Depolama alanı dolu",
    storage_meter_free: "Free",
    storage_capacity_cell_note: "Her kare, depolama alanınızın %1'idir.",
    storage_cleanup_done: "Alan boşaltıldı",
    storage_cleanup_failed: "Alan boşaltılamadı. Tekrar deneyin.",
    storage_cleanup_confirm:
      "Bu işlem {{count}} öğeyi kalıcı olarak siler ve {{size}} boşaltır. Geri alınamaz.",
    storage_locked_title: "Depolama alanınız doldu.",
    storage_locked_description:
      "Yer açana kadar yeni postalar duraklatıldı. Yeniden posta almak için bazı e-postaları silin veya planınızı yükseltin. Mevcut postalarınız güvende.",
    storage_locked_bounce_warning:
      "Yer açmazsanız gelen postalar {{days}} gün içinde geri çevrilecek. Posta almaya devam etmek için bazı e-postaları silin veya planınızı yükseltin.",
    storage_full:
      "Depolama alanınız dolu. Yer açmak için planınızı yükseltin ya da bir miktar e-postayı kaldırın.",
    plan_limit_reached:
      "Mevcut planınızın sınırına ulaştınız. Planınızı yükseltin veya yer açmak için bazı öğeleri kaldırın.",
    upgrade_to_unlock: "Daha fazlası için yükseltin",
    usage_overview: "Kullanıma genel bakış",
    usage_overview_description:
      "Plan özelliklerindeki güncel kullanımınızı takip edin.",
    usage_aliases: "E-posta takma adları",
    usage_domains: "Özel alan adları",
    usage_templates: "E-posta şablonları",
    usage_signatures: "İmzalar",
    usage_ghost_aliases: "Bu ayki hayalet takma adlar",
    usage_storage: "Depolama",
    usage_linked_accounts: "Oturum açılmış hesaplar",
    upgrade_linked_accounts_note:
      "Hesaplarınız etkilenmez. Bu sınır, bu cihazın aynı anda oturumu açık tutabileceği hesap sayısıdır.",
    upgrade_linked_accounts_link:
      "Birden fazla hesabın nasıl çalıştığını okuyun",
    usage_of: "{{current}} / {{limit}}",
    usage_unlimited: "Sınırsız",
    usage_at_limit: "Sınırda",
    usage_loading: "Kullanım verileri yükleniyor...",
    promo_code: "Promosyon kodu",
    promo_code_placeholder: "Promosyon kodunu girin",
    apply_promo: "Uygula",
    promo_applied: "Promosyon kodu uygulandı",
    promo_invalid:
      "Bu promosyon kodu geçerli değil. Kodu kontrol edin ve tekrar deneyin.",
    promo_expired: "Bu promosyon kodu artık aktif değil.",
    promo_already_used: "Bu promosyon kodunu hesabınızda zaten kullandınız.",
    promo_discount_percent: "%{{value}} indirim",
    promo_discount_fixed: "${{value}} indirim",
    promo_validating: "Doğrulanıyor...",
    promo_applying: "Uygulanıyor...",
    promo_apply: "Uygula",
    checkout_title: "Satın alma işlemini tamamlayın",
    checkout_term_title: "Abonelik süresi",
    checkout_term_save: "{{amount}} tasarruf edin",
    checkout_term_per_month: "{{amount}}/ay",
    checkout_term_crypto_only: "Yalnızca kripto",
    billing_onion_card_notice:
      "Kartla ödemek için app.astermail.org adresinde oturum açın. Bu adreste ödeme kripto ile yapılır.",
    checkout_card_term_unavailable:
      "2 yıllık süre kripto ile ödeme yaptığınızda kullanılabilir.",
    checkout_term_total: "toplam {{amount}}",
    checkout_method_description: "Nasıl ödemek istediğinizi seçin.",
    checkout_method_card_note: "İptal edene kadar otomatik olarak yenilenir.",
    checkout_method_crypto_note:
      "Seçtiğiniz süre için bir kez ödersiniz. Hiçbir şey otomatik yenilenmez.",
    checkout_method_title: "Ödeme yöntemi",
    checkout_description: "Abone olmak için ödeme bilgilerinizi girin.",
    autorenew_notice:
      "Aboneliğiniz siz iptal edene kadar {amount} tutarında otomatik olarak yenilenir. Sonraki ücretlendirmeyi önlemek için yenileme tarihinden önce Ayarlar'dan iptal edin.",
    autorenew_notice_short:
      "Kartla ödeme yaptığınızda paketiniz otomatik olarak yenilenir. Sonraki ücretlendirmeyi önlemek için yenileme tarihinden önce Ayarlar'dan iptal edin.",
    payment_complete: "Ödeme tamamlandı",
    payment_success: "Ödeme başarılı",
    payment_failed:
      "Ödeme yönteminizden tahsilat yapılamadı. Tekrar deneyin veya Ayarlar > Faturalandırma bölümünden ödeme yönteminizi güncelleyin.",
    payment_activation_pending:
      "Ödemen alındı ancak planın henüz etkin değil. Birazdan sayfayı yenile. Planın hâlâ etkin değilse destek ekibine ulaş.",
    payment_details: "Ödeme ayrıntıları",
    processing_payment: "Ödeme işleniyor...",
    subscribe_now: "Şimdi abone ol",
    stripe_secure_notice:
      "Stripe tarafından güvence altına alınmıştır. Ödeme bilgileriniz şifrelenir.",
    preparing_checkout: "Ödeme hazırlanıyor...",
    stripe_not_configured: "Ödeme sistemi yapılandırılmamış.",
    try_again: "Tekrar dene",
    view_all_features: "Tüm özellikleri görüntüle",
    plan_everything_in: "{{plan}} planındaki her şey, ayrıca",
    compare_features_show: "Özellikleri plana göre karşılaştır",
    compare_features_hide: "Karşılaştırmayı gizle",
    plan_compare_included: "Dahil",
    plan_compare_not_included: "Dahil değil",
    compare_plans: "Tüm planları karşılaştır",
    feature: "Özellik",
    manage_payment_methods: "Ödeme yöntemlerini yönet",
    payment_methods_title: "Ödeme yöntemleri",
    payment_methods_description: "Kayıtlı ödeme yöntemlerinizi yönetin",
    add_payment_method: "Ödeme yöntemi ekle",
    default_card: "Varsayılan",
    card_expires: "Son kullanma",
    adding_card: "Ekleniyor...",
    card_added: "Ödeme yöntemi eklendi",
    payment_retry_succeeded: "Ödemeniz alındı. Planınız etkin kalıyor.",
    payment_retry_failed:
      "Bankanız kartı reddetti. Farklı bir ödeme yöntemi deneyin.",
    card_removed: "Ödeme yöntemi kaldırıldı",
    default_updated: "Varsayılan ödeme yöntemi güncellendi",
    payment_settled:
      "Varsayılan ödeme yöntemi güncellendi. Ödenmemiş tutarınız ödendi.",
    payment_still_due:
      "Kartınız kaydedildi ancak ödenmemiş tutarınız ödenmedi. Planınızı korumak için başka bir kart deneyin.",
    no_payment_methods: "Kayıtlı ödeme yöntemi yok",
    save_card: "Kartı kaydet",
    cancel_reason_title: "Gitmeden önce",
    cancel_reason_description:
      "İptal etmeye ne karar verdirdi? İsteğe bağlıdır ve gelişmemize yardımcı olur.",
    cancel_reason_too_expensive: "Çok pahalı",
    cancel_reason_not_using: "Yeterince kullanmıyorum",
    cancel_reason_missing_feature: "İhtiyacım olan bir özellik eksik",
    cancel_reason_switched_provider: "Başka bir sağlayıcıya geçtim",
    cancel_reason_bugs: "Çok fazla hata veya sorun",
    cancel_reason_privacy_trust: "Gizlilik veya güven endişeleri",
    cancel_reason_just_testing: "Sadece deniyordum",
    cancel_reason_other: "Başka bir neden",
    cancel_reason_delivery_problems: "E-posta teslim sorunları",
    cancel_reason_payment_issue: "Ödeme veya faturalandırma sorunları",
    cancel_reason_no_auto_renew: "Otomatik yenileme istemiyorum",
    cancel_reason_duplicate_account: "Başka bir Aster hesabım var",
    cancel_reason_placeholder_delivery_problems:
      "Hangi iletiler gönderilmedi veya ulaşmadı?",
    cancel_reason_placeholder_payment_issue: "Ödemede ne ters gitti?",
    cancel_reason_placeholder_no_auto_renew: "Nasıl ödemeyi tercih edersiniz?",
    cancel_reason_placeholder_duplicate_account:
      "Diğer hesabı neden kullanmaya devam ediyorsunuz?",
    cancel_reason_text_placeholder:
      "Eklemek istediğiniz bir şey var mı? (isteğe bağlı)",
    cancel_reason_placeholder_too_expensive: "Sizce hangi fiyat uygun olurdu?",
    cancel_reason_placeholder_not_using:
      "Ne olsaydı bunu düzenli kullanırdınız?",
    cancel_reason_placeholder_missing_feature:
      "Hangi özelliğe ihtiyacınız var?",
    cancel_reason_placeholder_switched_provider:
      "Hangi hizmete geçtiniz ve sizi ne ikna etti?",
    cancel_reason_placeholder_bugs: "En çok hangi sorun sizi etkiledi?",
    cancel_reason_placeholder_privacy_trust: "Bu endişeye ne yol açtı?",
    cancel_reason_placeholder_just_testing: "Neyi öğrenmek istediniz?",
    cancel_reason_placeholder_other: "İptal kararınızın nedeni nedir?",
    cancel_not_cancellable:
      "Bu abonelik uygulamadan iptal edilemez. İptal için destek ekibiyle iletişime geçin.",
    cancel_failed:
      "Planınız iptal edilmedi. Faturalandırmanız değişmedi, tekrar deneyebilirsiniz.",
    cancel_reason_continue: "Devam",
    cancel_impact_title: "İptal ederseniz neler değişir",
    cancel_impact_description:
      "Planınız {{date}} tarihine kadar etkin kalır. Sonrasında:",
    cancel_impact_description_nodate: "Mevcut faturalama döneminiz bittiğinde:",
    cancel_impact_loading: "Hesabınızda nelerin değişeceği kontrol ediliyor...",
    cancel_impact_unavailable:
      "Ayrıntılar yüklenemedi. Yine de iptal edebilirsiniz.",
    cancel_impact_storage:
      "Depolama {{current}} değerinden {{after}} değerine düşer.",
    cancel_impact_storage_over:
      "{{used}} kullanıyorsunuz, bu sınırın üzerinde. Sınırın üzerindeyken gelen postalar reddedilir, 7 gün sonra kalıcı olarak reddedilir.",
    cancel_impact_aliases:
      "{{count}} takma ad {{days}} gün sonra posta almayı durdurur.",
    cancel_impact_aliases_one:
      "{{count}} takma ad {{days}} gün sonra posta almayı durdurur.",
    cancel_impact_domains: "{{count}} özel alan adı askıya alınır.",
    cancel_impact_domains_one: "{{count}} özel alan adı askıya alınır.",
    cancel_impact_catch_all: "Catch-all adresleme kapatılır.",
    cancel_impact_templates: "{{count}} e-posta şablonu devre dışı bırakılır.",
    cancel_impact_templates_one:
      "{{count}} e-posta şablonu devre dışı bırakılır.",
    cancel_impact_signatures: "{{count}} imza devre dışı bırakılır.",
    cancel_impact_signatures_one: "{{count}} imza devre dışı bırakılır.",
    cancel_impact_family:
      "{{count}} aile üyesi {{days}} günlük ek süreye geçer.",
    cancel_impact_family_one:
      "{{count}} aile üyesi {{days}} günlük ek süreye geçer.",
    cancel_impact_family_addresses:
      "{{count}} ayrılmış aile adresi serbest bırakılır.",
    cancel_impact_family_addresses_one:
      "{{count}} ayrılmış aile adresi serbest bırakılır.",
    cancel_impact_features: "{{count}} ücretli özellik kapatılır.",
    cancel_impact_features_one: "{{count}} ücretli özellik kapatılır.",
    cancel_impact_reactivate_hint:
      "Hiçbir şey silinmez. Yeniden abone olduğunuzda devre dışı bırakılanlar, yeni planınızın sınırları içinde geri gelir.",
    cancel_impact_continue: "İptale devam et",
    cancel_offer_yearly_title: "Bunun yerine yıllık ödeyin",
    cancel_offer_yearly_description:
      "Planınızı koruyabilir ve yıllık faturalandırmayla daha az ödeyebilirsiniz.",
    cancel_offer_both_title: "Daha az ödemenin yolları",
    cancel_offer_both_description:
      "Mevcut planınız için yıllık ödeyebilir veya daha ucuz bir plana geçip hesabınızı koruyabilirsiniz.",
    cancel_offer_yearly_body:
      "{{plan}} planını yıllık faturalandırmayla aylık {{price}} karşılığında koruyun. Aylık faturalandırmaya göre yılda {{amount}} tasarruf edersiniz.",
    cancel_offer_yearly_heading: "{{plan}}, yıllık faturalandırma",
    cancel_offer_per_month: "aylık",
    cancel_offer_yearly_billed:
      "Yılda bir kez {{total}} ödenir. Aylık faturalandırmaya göre {{amount}} tasarruf edersiniz.",
    cancel_offer_downgrade_detail:
      "E-postalarınız, takma adlarınız ve ayarlarınız yerinde kalır.",
    cancel_offer_save_badge: "{{amount}} tasarruf",
    cancel_offer_title: "Bunun yerine daha küçük bir plan",
    cancel_offer_description:
      "Daha ucuz bir plana geçebilir ve hesabınızı koruyabilirsiniz.",
    cancel_offer_body:
      "{{plan}} ayda {{price}}. Postanız, takma adlarınız ve ayarlarınız yerinde kalır.",
    cancel_offer_switch: "{{plan}} planına geç",
    cancel_offer_hint:
      "Daha küçük planın sınırlarını aşan her şey, iptal ettiğinizdeki gibi devre dışı bırakılır.",
    cancel_offer_continue: "İptale devam et",
    cancel_now: "Aboneliği iptal et",
    cancel_see_options: "Planımı koruma seçeneklerini gör",
    public_cancel_title: "Planınızı iptal edin",
    public_cancel_description:
      "Oturum açmadan bir planı iptal etmek için hesap adresini girin. Onay bağlantısı içeren bir e-posta alırsınız.",
    public_cancel_address_label: "Aster Mail adresi",
    public_cancel_submit: "İptal bağlantısını gönder",
    public_cancel_done_title: "Gelen kutunuzu kontrol edin",
    public_cancel_done_body:
      "Bu adresin burada iptal edilebilecek bir planı varsa, gelen kutusuna ve kurtarma e-postasına bir onay bağlantısı gönderilir. İptali tamamlamak için bağlantıyı 24 saat içinde açın.",
    public_cancel_store_note:
      "Google Play veya App Store üzerinden abone olduysanız, o mağazanın abonelik ayarlarından iptal edin.",
    public_cancel_invalid: "Geçerli bir adres girin.",
    public_cancel_error: "Talebiniz iletilemedi. Tekrar deneyin.",
    public_cancel_rate_limited: "Çok fazla talep. Daha sonra tekrar deneyin.",
    public_cancel_sign_in: "Oturum aç",
    public_cancel_reason_label: "İptal nedeni (isteğe bağlı)",
    public_cancel_confirm_title: "İptali onaylayın",
    public_cancel_ends_on: "{{plan}} planınız {{date}} tarihinde sona eriyor.",
    public_cancel_ends_period:
      "{{plan}} planınız geçerli fatura döneminin sonunda sona eriyor.",
    public_cancel_confirm_note:
      "O zamana kadar tüm özellikleri kullanırsınız ve sizden tekrar ücret alınmaz.",
    public_cancel_confirm_button: "Planımı iptal et",
    public_cancel_keep: "Planımı koru",
    public_cancel_alternatives:
      "Bunun yerine planınızı duraklatmak veya daha düşük bir fiyata geçmek için oturum açın ve Faturalandırma'yı açın.",
    public_cancel_confirmed_title: "Planınız iptal edildi",
    public_cancel_confirmed_note:
      "Gelen kutunuza bir onay gönderiliyor. Planınızı yine de korumak için oturum açın, Faturalandırma'yı açın ve Yeniden etkinleştir'e tıklayın.",
    public_cancel_already_title: "Bu plan zaten iptal edildi",
    public_cancel_link_invalid_title: "Bu bağlantı artık çalışmıyor",
    public_cancel_link_invalid_body:
      "İptal bağlantıları bir kez çalışır ve 24 saat sonra sona erer. Yeni bir bağlantı için adresinizi tekrar girin.",
    public_cancel_request_again: "Yeni bağlantı al",
    pause_offer_title: "Bunun yerine planınızı duraklatın",
    pause_offer_description: "Hiçbir şey kaybetmeden 3 aya kadar ara verin.",
    pause_offer_body:
      "{{plan}} planını {{date}} tarihine kadar kullanmaya devam edersiniz. Duraklatma sırasında ücret alınmaz, hesabınız ücretsiz planın sınırlarını kullanır ve adresleriniz e-posta almaya devam eder. Hiçbir şey silinmez.",
    pause_offer_length_label: "Duraklatma süresi",
    pause_length_1: "1 ay",
    pause_length_2: "2 ay",
    pause_length_3: "3 ay",
    pause_offer_resume_on:
      "Faturalandırma {{date}} tarihinde otomatik olarak devam eder.",
    pause_offer_action: "Bunun yerine duraklat",
    pause_offer_scheduled_toast:
      "Duraklatma planlandı. Faturalandırma {{date}} tarihinde devam eder.",
    pause_offer_failed: "Planınız duraklatılamadı. Tekrar deneyin.",
    save_offer_title: "Bunun yerine daha düşük bir fiyat",
    save_offer_description:
      "Planınızı koruyup bir süre daha az ödeyebilirsiniz.",
    save_offer_body:
      "{{plan}} planınızı sonraki {{count}} aylık ödemede %{{percent}} indirimle koruyun. E-postalarınız, adresleriniz ve ayarlarınız olduğu gibi kalır.",
    save_offer_body_one:
      "{{plan}} planınızı sonraki aylık ödemenizde %{{percent}} indirimle koruyun. E-postalarınız, adresleriniz ve ayarlarınız olduğu gibi kalır.",
    save_offer_action: "Planımı %{{percent}} indirimle koru",
    save_offer_hint:
      "İndirim bittiğinde planınız normal fiyatından yenilenir. Bu teklif her hesap için bir kez geçerlidir.",
    save_offer_applied_toast:
      "İndiriminiz etkin. Sonraki {{count}} aylık ödemede %{{percent}} daha az ödersiniz.",
    save_offer_applied_toast_one:
      "İndiriminiz etkin. Sonraki aylık ödemenizde %{{percent}} daha az ödersiniz.",
    save_offer_failed: "İndirim uygulanamadı. Tekrar deneyin.",
    pause_cancel_note:
      "Planınız duraklatıldığı için iptal hemen geçerli olur ve faturalandırma devam etmez.",
    pause_scheduled_title: "Duraklatma planlandı",
    pause_scheduled_body:
      "Planınız {{start}} tarihinde duraklatılır ve faturalandırma {{end}} tarihinde devam eder. O zamana kadar hiçbir şey değişmez.",
    pause_active_title: "{{date}} tarihine kadar duraklatıldı",
    pause_active_body:
      "Duraklatma sırasında ücret alınmaz ve hesabınız ücretsiz planın sınırlarını kullanır. E-postalarınız, adresleriniz ve ayarlarınız olduğu gibi kalır.",
    pause_resume_action: "Devam et",
    pause_cancel_scheduled_action: "Duraklatmayı iptal et",
    pause_resumed_toast: "Planınız yeniden etkin.",
    pause_schedule_cleared_toast:
      "Duraklatma iptal edildi ve planınız her zamanki gibi yenilenir.",
    pause_resume_failed: "Planınız devam ettirilemedi. Tekrar deneyin.",
    cancel_final_title: "İptali onayla",
    cancel_final_description:
      "{{plan}} planınız iptal edilecek ve {{date}} tarihinde sona erecek. O zamana kadar tam erişiminiz sürer.",
    cancel_final_description_nodate:
      "{{plan}} planınız mevcut faturalama döneminin sonunda iptal edilecek. O zamana kadar tam erişiminiz sürer.",
    cancel_final_confirm: "Planımı iptal et",
    cancel_confirm_title: "Aboneliği iptal et",
    cancel_enter_password: "İptal işlemini onaylamak için parolanızı girin:",
    cancel_password_placeholder: "Parolanızı girin",
    cancel_confirm_button: "Aboneliği iptal et",
    cancel_password_required: "Parolanız iptali onaylamak için.",
    credits: "Krediler",
    credit_balance: "Kredi bakiyesi",
    use_credits_for_renewals: "Yenilemeler için kredi kullan",
    credits_toggle_updated: "Kredi ayarları güncellendi",
    credits_toggle_failed:
      "Bu ayar kaydedilemedi. Tekrar deneyin. Önceki değer hâlâ geçerli.",
    credits_earn_first: "Bunu açmak için kredi kazanın",
    recent_transactions: "Son işlemler",
    view_all_transactions: "Tümünü gör",
    no_credits_yet:
      "Henüz kredi yok. Tavsiyeler veya hediye kartlarıyla kredi kazanın.",
    credit_type_referral_reward: "Tavsiye",
    credit_type_referral_commission: "Komisyon",
    credit_type_admin_grant: "Bonus",
    credit_type_promo: "Promosyon",
    credit_type_renewal_deduction: "Yenileme",
    credit_type_reversal: "İptal",
    credit_type_purchase: "Satın Alma",
    top_up_credits: "Yükle",
    checkout_abandon_confirm: "Ödemeyi iptal et",
    checkout_abandon_keep: "Ödemeye devam et",
    checkout_abandon_message:
      "Faturanız iptal edilir ve hiçbir tutar tahsil edilmez. İstediğiniz zaman yeniden başlayabilirsiniz.",
    checkout_abandon_title: "Bu ödeme iptal edilsin mi?",
    checkout_add_promo: "Promosyon kodu ekle",
    checkout_amount_due: "Ödenecek tutar",
    checkout_offer_switch_term:
      "%{{percent}} indirim için {{term}} seçeneğine geçin",
    checkout_offer_switch_crypto: "%{{percent}} indirim için kriptoyla ödeyin",
    checkout_offer_switch_card: "%{{percent}} indirim için kartla ödeyin",
    checkout_offer_renewal:
      "{{months}} ay boyunca aylık {{offer_price}}, sonra aylık {{price}}",
    checkout_card_details: "Kart bilgileri",
    checkout_full_features_title: "{{plan}} özellikleri",
    checkout_leave_warning:
      "Devam eden bir ödemeniz var. Şimdi çıkarsanız ödeme tamamlanmaz.",
    checkout_pay_amount: "{{amount}} öde",
    checkout_review_title: "Gözden geçir ve öde",
    checkout_what_you_get: "Neler kazanıyorsunuz",
    credits_method_card_note:
      "Ödeme onaylanır onaylanmaz krediler hesabınıza eklenir.",
    credits_method_crypto_note:
      "Kripto ile tek seferde ödeyin. Ödeme zincir üzerinde doğrulandıktan sonra krediler eklenir.",
    offer_modal_action: "Bu fırsatı kullan",
    offer_modal_badge: "%{{percent}} indirim",
    new_domain_title: "aster.me’ye hoş geldiniz",
    new_domain_keep_title: "Adresiniz çalışmaya devam ediyor",
    new_domain_move_title: "aster.me’ye ücretsiz geçin",
    new_domain_move_action: "Adresinizi değiştirin",
    new_domain_cx_title: "aster.cx sizde kalıyor",
    new_domain_terms_title: "Güncellenen Hizmet Şartları",
    new_domain_terms_action: "Şartları oku",
    new_domain_support_title: "Geçişi destekleyin",
    offer_modal_dismiss: "Şimdi değil",
    new_domain_intro:
      "aster.me, Aster Mail’in yeni ana alan adıdır. mail.aster.me veya app.astermail.org üzerinden oturum açıp aynı posta kutusunu görebilirsiniz.",
    new_domain_keep_body:
      "{{address}} için hiçbir şey değişmiyor. Bu adresle posta gönderip almaya devam edebilirsiniz. Kişilerinize haber vermeniz veya hesaplarınızı güncellemeniz gerekmez.",
    new_domain_move_body:
      "Adınız sizin için ayrıldı. Birincil adresinizi herhangi bir planda bir kez {{address}} olarak değiştirebilir ve eski adresinizi koruyabilirsiniz.",
    new_domain_move_body_any:
      "Birincil adresinizi herhangi bir planda bir kez aster.me üzerinde uygun bir adla değiştirebilir ve eski adresinizi koruyabilirsiniz.",
    new_domain_cx_body:
      "Hesabınız aster.cx’i tam olarak kullanmaya devam eder. Yeni hesaplarda aster.cx takma adları için ücretli plan gerekir.",
    new_domain_terms_body:
      "Yeni web sitemizle birlikte Hizmet Şartlarımızı da güncelliyoruz. Güncellenen şartlar, aster.me dahil tüm Aster ürünlerini ve alan adlarını kapsar.",
    new_domain_support_body:
      "Aster bu alan adına {{amount}} yatırım yaptı. Aster’ı desteklemek isterseniz ücretli bir plan seçin.",
    new_domain_support_paid:
      "Aster bu alan adına {{amount}} yatırım yaptı. Ücretli planınız bu çalışmayı destekliyor. Teşekkür ederiz.",
    offer_modal_fine_print:
      "{{code}} kodu ödeme sırasında uygulanır. Hesap başına bir kullanım.",
    offer_modal_first_year_note:
      "Yıllık faturalandırılır. İlk yıl için {{first}} ödersiniz. İndirim sona erdiğinde planınız, iptal edene kadar yıllık {{price}} ücretle yenilenir.",
    offer_modal_price_note: "İndirim ödeme sırasında uygulanır.",
    offer_modal_subtitle: "{{plan}} planına daha uygun fiyata geçin.",
    offer_modal_title: "Planınızda %{{percent}} tasarruf edin",
    offer_upgrade_description: "İndiriminizi kullanmak için bir plan seçin.",
    offer_upgrade_title: "Fırsatınız sizi bekliyor",
    plan_cat_advanced_aliases: "Gelişmiş takma adresler",
    plan_cat_contacts: "Kişiler",
    plan_cat_general: "Genel",
    plan_cat_mail: "Posta",
    plan_cat_security: "Güvenlik",
    plan_cat_subscriptions: "Abonelikler",
    plan_cat_support: "Destek",
    plan_cat_vanguard: "Vanguard",
    plan_f_alias_bulk: "Takma adreslerde toplu işlemler",
    plan_f_alias_csv: "Takma adresleri CSV olarak dışa aktarma",
    plan_f_alias_import: "Takma adres içe aktarma",
    plan_f_alias_no_cooldown: "Takma adresler arasında bekleme yok",
    plan_f_alias_pin: "Sabitlenmiş takma adresler",
    plan_f_alias_transfer: "Takma adres aktarımı",
    plan_f_allowlist: "İzin verilen gönderenler",
    plan_f_biometric: "Biyometrik kilit açma",
    plan_f_blocked_senders: "Engellenen gönderenler",
    plan_f_contact_import: "Kişi içe aktarma",
    plan_f_contact_sync: "Kişi eşitleme (CardDAV)",
    plan_f_contacts: "Şifreli kişiler",
    plan_f_cross_platform: "Web, masaüstü, Android ve iOS uygulamaları",
    plan_f_custom_categories: "Özel gelen kutusu kategorileri",
    plan_f_email_export: "E-posta dışa aktarma",
    plan_f_email_import: "E-posta içe aktarma",
    plan_f_expiration: "Süresi dolan e-postalar",
    plan_f_folder_auto_clean: "Otomatik klasör temizliği",
    plan_f_folders: "Klasörler ve etiketler",
    plan_f_sort_folders: "Klasörleri A'dan Z'ye sıralama",
    plan_f_key_management: "Anahtar yönetimi",
    plan_f_link_warnings: "Şüpheli bağlantı uyarıları",
    plan_f_one_click_unsub: "Tek tıkla abonelikten çıkma",
    plan_f_password_emails: "Parola korumalı e-postalar",
    plan_f_pgp: "PGP şifrelemesi",
    plan_f_phishing: "Kimlik avı koruması",
    plan_f_quick_alias_reply: "Takma adresten hızlı yanıt",
    plan_f_scheduled_send: "Zamanlanmış gönderim",
    plan_f_snooze: "E-postaları erteleme",
    plan_f_sub_categories: "Abonelik kategorileri",
    plan_f_sub_scanner: "Abonelik tarayıcısı",
    plan_f_vanguard_app_lock: "Uygulama kilidi",
    plan_f_vanguard_lockdown_mode: "Kapalı devre modu",
    plan_f_wkd: "Web Anahtar Dizini",
    plan_tip_alias_bulk:
      "Çok sayıda takma adresi tek seferde açın, kapatın veya silin.",
    plan_tip_alias_csv:
      "Tüm takma adresleri, kuralları ve durumlarıyla birlikte CSV dosyası olarak dışa aktarın.",
    plan_tip_alias_import:
      "Takma adreslerinizi başka bir sağlayıcıdan tek adımda taşıyın.",
    plan_tip_alias_no_cooldown:
      "Aralarında beklemeden art arda takma adres oluşturun.",
    plan_tip_alias_pin:
      "En çok kullandığınız takma adresleri listenin en üstünde tutun.",
    plan_tip_alias_transfer:
      "Bir takma adresi sahibi olduğunuz başka bir Aster hesabına taşıyın.",
    plan_tip_allowlist:
      "Bir filtre engelleyecek olsa bile belirlediğiniz gönderenlerin geçmesine izin verin.",
    plan_tip_contact_sync:
      "Kişilerinizi macOS ve iOS'taki Kişiler uygulamasıyla, Android'deki DAVx5 ile veya herhangi bir CardDAV istemcisiyle eşitleyin. Cihazınızda Aster Bridge yardımcı uygulaması gerekir.",
    plan_tip_custom_categories:
      "Kendi gelen kutusu sekmelerinizi oluşturun ve her birine neyin geleceğine karar verin.",
    plan_tip_email_export:
      "Postanızı her yerde açabileceğiniz standart bir arşiv olarak indirin.",
    plan_tip_email_import:
      "Postanızı başka bir sağlayıcıdan IMAP ile, klasörleri bozulmadan getirin.",
    plan_tip_expiration:
      "Bir e-postanın alıcının görünümünden silineceği tarihi belirleyin.",
    plan_tip_extra_alias_domains:
      "Yalnızca astermail.org'da değil, diğer Aster alan adlarında da takma adres oluşturun.",
    plan_tip_extra_alias_domains_new_domain:
      "Yalnızca aster.me ve astermail.org'da değil, diğer Aster alan adlarında da takma adres oluşturun.",
    plan_tip_folder_auto_clean:
      "Belirlediğiniz süreden eski olan her şeyi klasör klasör silin.",
    plan_tip_sub_scanner:
      "Abone olduğunuz her bülteni ve hizmeti bulun, sonra tek bir yerden abonelikten çıkın.",
    plan_tip_vanguard_app_lock:
      "Aster'ı her açtığınızda cihaz parolanızı veya biyometriyi isteyin.",
    plan_tip_vanguard_lockdown_mode:
      "Siz kapatana kadar uzak içeriği, dış bağlantıları ve yeni gönderenleri engelleyin.",
    plan_tip_wkd:
      "Açık anahtarınızı kendi alan adınızda yayımlayın, böylece herkes onu bulup size şifreli yazabilir.",
    stripe_secure_short: "Stripe ile güvende",
    upgrade_external_accounts_note:
      "Daha fazla dış hesap bağlamak için planınızı yükseltin.",
    usage_external_accounts: "Dış hesaplar",
    top_up_credits_description:
      "Hesabınıza kredi ekleyin. Krediler plan yenilemelerinde otomatik olarak kullanılır.",
    credit_packages_loading: "Paketler yükleniyor...",
    credit_packages_failed: "Kredi paketleri yüklenemedi.",
    credit_package_bonus: "+{{ bonus }} bonus",
    credit_package_total: "Toplam {{ total }}",
    buy_credits: "Kredi satın al",
    buy_credits_crypto: "Kripto ile öde",
    buying_credits: "Yönlendiriliyor...",
    credit_purchase_error: "Ödeme başlatılamadı. Tekrar deneyin.",
    credit_pay_card: "Kart",
    credit_pay_crypto: "Kripto",
    credits_added_to_account: "Krediler hesabınıza eklendi.",
    in_credits: "kredi",
    credit_transactions: "Kredi işlemleri",
    referral_program: "Tavsiye programı",
    your_referral_link: "Tavsiye bağlantınız",
    copy_link: "Bağlantıyı kopyala",
    link_copied: "Bağlantı panoya kopyalandı",
    total_referrals: "Toplam tavsiye",
    pending_referrals: "Bekleyen",
    completed_referrals: "Tamamlanan",
    credits_earned: "Kazanılan krediler",
    referral_not_eligible: "Tavsiyeler şu anda kullanılamıyor.",
    referral_loading: "Tavsiye bilgileri yükleniyor...",
    referral_history: "Tavsiye geçmişi",
    no_referrals_yet: "Henüz davet yok. Başlamak için bağlantınızı paylaşın.",
    referral_status_pending: "Bekleyen",
    referral_status_completed: "Tamamlanan",
    referral_reward_info:
      "Siz ve arkadaşınız {{ amount }} ek depolama alanı kazanırsınız. Depolama, arkadaşınız hesabını birkaç gün kullandıktan sonra gelir ve Aster Mail'i kullanmaya devam ettiği sürece hesabınızda kalır.",
    referral_commission_info:
      "Abone kaldıkları sürece tavsiyelerinizin yaptığı her ödemenin %{{ percent }}'ini kazanırsınız.",
    referral_max_credits: "Maksimum kazanç: yılda {{ value }}",
    referral_gauge_earned_label: "Kazanılan",
    total_earned: "Toplam kazanılan",
    affiliate_program: "Bağlı kuruluş programı",
    partner_headline: "Her satıştan yüzde 20 ila 30 kazanın",
    partner_description:
      "Bir inceleme sitesi, blog, kanal veya ajans yönetiyorsanız hesap kredisi yerine nakit komisyon için başvurun. Yönlendirdiğiniz abonenin web üzerinden yaptığı her ödemeden, aboneliği sürdüğü sürece komisyon kazanırsınız.",
    partner_apply: "Daha fazla kazanmak için başvur",
    partner_contact_higher: "Daha yüksek oranları sor",
    partner_contact: "Bize ulaşın",
    partner_contact_subject: "Bağlı kuruluş programı",
    partner_pending_title: "Başvurunuz inceleniyor",
    partner_pending_description:
      "{{ date }} tarihinde başvurdunuz. Başvurunuzdaki adrese e-postayla yanıt veririz.",
    partner_apply_title: "Bağlı kuruluş programına başvurun",
    partner_apply_description:
      "Şirketinizden ve Aster'i nasıl tanıtmayı planladığınızdan bahsedin.",
    partner_field_company: "Şirket",
    partner_field_website: "Web sitesi",
    partner_field_contact_name: "Adınız",
    partner_field_contact_email: "E-posta adresi",
    partner_field_site_type: "Ne yönetiyorsunuz",
    partner_field_audience: "Aylık ziyaretçi veya takipçi",
    partner_field_commission: "Komisyon oranı",
    partner_field_plan: "Aster'i nasıl tanıtmayı planlıyorsunuz",
    partner_company_placeholder: "Örnek İncelemeler",
    partner_contact_name_placeholder: "Deniz Yılmaz",
    partner_plan_placeholder:
      "Aster'i özel e-posta rehberime ekleyeceğim ve bir videoda inceleyeceğim.",
    partner_site_type_review_site: "İnceleme veya karşılaştırma sitesi",
    partner_site_type_blog: "Blog veya yayın",
    partner_site_type_video: "Video veya sosyal medya kanalı",
    partner_site_type_agency: "Ajans veya danışmanlık",
    partner_site_type_other: "Başka bir şey",
    partner_audience_under_10k: "10.000'den az",
    partner_audience_10k_100k: "10.000 ile 100.000 arası",
    partner_audience_100k_1m: "100.000 ile 1 milyon arası",
    partner_audience_over_1m: "1 milyondan fazla",
    partner_commission_20: "Yüzde 20",
    partner_commission_30: "Yüzde 30",
    partner_commission_higher: "Yüzde 30'dan fazla",
    partner_choose: "Bir seçenek belirleyin",
    partner_higher_rate_hint:
      "Planınızda istediğiniz oranı ve ulaşabileceğiniz kitleyi belirtin.",
    device_type_desktop: "Masaüstü",
    device_type_mobile: "Mobil",
    device_type_web: "Web tarayıcısı",
    partner_plan_hint:
      "Aster'in yer alacağı sayfaları, listeleri veya videoları ekleyin.",
    partner_apply_note:
      "Bu bilgileri yalnızca başvurunuzu incelemek için kullanırız. Komisyon takvim ayı başına 5.000 $ ile sınırlıdır ve iş ortakları, Aster'i tanıttıkları her yerde komisyon kazandıklarını belirtmelidir.",
    partner_send: "Başvuruyu gönder",
    partner_sent: "Başvuru gönderildi",
    partner_error_company: "Şirketinizin adını girin.",
    partner_error_website: "example.com gibi tam bir web sitesi adresi girin.",
    partner_error_contact_name: "Adınızı girin.",
    partner_error_choice: "Bir seçenek belirleyin.",
    partner_error_plan: "Planınızı en az 20 karakterle açıklayın.",
    partner_error_rate_limited:
      "Bugünkü başvuru sınırına ulaştınız. Yarın tekrar deneyin.",
    partner_error_send:
      "Başvurunuz gönderilmedi. Tekrar deneyin veya hello@aster.me adresine yazın.",
    affiliate_status_title: "Ortaklık durumu",
    affiliate_status_description:
      "Aster Mail Ortaklık Programına kayıtlısınız ve davet ettiğiniz abonelerin abone kaldıkları sürece yaptıkları her ödemeden %{{ percent }} komisyon kazanırsınız.",
    affiliate_commission_rate: "Komisyon oranı",
    affiliate_total_earned: "Toplam kazanç",
    affiliate_amount_owed: "Ödenecek tutar",
    affiliate_paid_out: "Ödendi",
    affiliate_brand_badge: "Marka iş ortağı",
    affiliate_your_link_label: "Ortaklık bağlantınız",
    affiliate_lifetime_cap: "Aylık kazanç sınırı: {{ value }}",
    affiliate_cap_resets_in: "{{ days }} gün içinde sıfırlanır",
    affiliate_info_hint_cap_title: "Aylık kazanç sınırı",
    affiliate_info_hint_cap:
      "Ortaklık komisyonları takvim ayı başına {{ value }} ile sınırlıdır. Sınıra ulaştığınızda, bir sonraki ayın başında otomatik olarak sıfırlanana kadar ({{ days }} gün içinde) başka komisyon birikmez.",
    affiliate_info_hint_paid_out_title: "Ödenen tutar",
    affiliate_info_hint_paid_out:
      "Tamamlanmış tüm ödeme taleplerinde size şimdiye kadar ödenmiş olan toplam komisyon. Bu rakam her ay sıfırlanmaz.",
    affiliate_info_hint_owed_title: "Ödenecek tutar",
    affiliate_info_hint_owed:
      "Mevcut ödenmemiş komisyon bakiyeniz. Bu, bir sonraki ödemeniz olarak talep edebileceğiniz tutardır ve siz talep edene kadar birikmeye devam eder.",
    affiliate_info_title: "Program koşulları",
    affiliate_info_step_commission:
      "Komisyon, geçerli vergi ve ücretler öncesinde abonenin ödediği tutar üzerinden %{{ percent }} oranında hesaplanır. Bu komisyon tekrarlıdır: yalnızca ilk ödemede değil, davet ettiğiniz abone abone kaldığı sürece yaptığı her yenileme ödemesinde de komisyon kazanırsınız.",
    affiliate_info_step_cap:
      "Toplam kazanç, marka ortağı başına takvim ayı başına {{ value }} ile sınırlıdır. Sınır her ayın başında otomatik olarak sıfırlanır ve aylık sınıra ulaşıldığında ek komisyon tahakkuk etmez.",
    affiliate_info_step_payout:
      "Ödeme talep etmek için asgari 5 $ bekleyen bakiye gereklidir. Ödeme talepleri ekibimiz tarafından manuel olarak incelenir ve onaylandıktan sonra genellikle 3-5 iş günü içinde işleme alınır.",
    affiliate_info_step_disclosure:
      "Marka ortakları, geçerli reklam açıklama düzenlemelerine uygun olarak, programı tanıttıkları her yerde Aster Mail ile olan ortaklık ilişkilerini açıkça beyan etmekle yükümlüdür.",
    affiliate_info_step_tax:
      "Bulunduğunuz yargı bölgesinde ortaklık kazançları üzerinden doğan tüm vergileri bildirmek ve ödemekten yalnızca siz sorumlusunuz.",
    affiliate_info_step_tax_reporting:
      "Toplam komisyon kazancınız bir takvim yılı içinde $2.000 veya daha fazlasına ulaşırsa, kazançlarınızı ilgili vergi makamına bildirmekle yükümlüyüz. Bunu yapabilmek için doldurulmuş bir W-9 (ABD vatandaşları için) veya W-8BEN (ABD dışı kişiler için) formunun elimizde bulunması gerekir ve bu formu alana kadar sonraki ödemeler duraklatılır. Geçerli bir form sağlanmazsa, vergi mevzuatı gelecekteki ödemelerin bir kısmını kesmemizi gerektirebilir. Bu durum sizin için geçerliyse sizinle doğrudan iletişime geçeceğiz.",
    affiliate_info_step_account_binding:
      "Ortaklık ve marka partneri durumu yalnızca tek bir Aster Mail hesabına bağlıdır. Aynı kişiye veya kuruluşa ait birden fazla hesap arasında verilemez, devredilemez veya çoğaltılamaz.",
    affiliate_info_footer_note:
      "Bu koşullar kayıt tarihinizden itibaren geçerlidir ve zaman zaman güncellenebilir. Komisyon oranınızı, aylık limitinizi veya ödeme koşullarınızı etkileyen önemli bir değişiklik yaparsak, yürürlüğe girmeden önce size doğrudan (uygulama içinden veya e-posta yoluyla) bildirimde bulunuruz. Bu bildirimden sonra programa katılmaya devam etmeniz, değişikliğin kabul edildiği anlamına gelir.",
    affiliate_payout_processing_note:
      "Ödemeler manuel olarak incelenir ve genellikle 3-5 iş günü içinde işleme alınır.",
    affiliate_payout_email_subject: "Ortaklık ödeme talebi",
    affiliate_payout_instructions:
      "Ödemenizi aşağıdan talep edin. Sizin için hello@aster.me adresine önceden doldurulmuş bir e-posta açacağız.",
    affiliate_copy_template: "Ödeme talep et",
    affiliate_template_copied: "Ödeme talebi oluşturuldu",
    affiliate_payout_email_body:
      "Merhaba,\n\nOrtaklık ödememi talep etmek istiyorum.\n\nTalep Kimliği: {{ request_id }}\nKomisyon oranı: %{{ commission_percent }}\nToplam kazanç: {{ total_earned }}\nZaten ödenen: {{ total_paid_out }}\nÖdenecek tutar: {{ outstanding }}\n\nSonraki adımları bana bildirin lütfen.\n\nTeşekkürler",
    affiliate_nothing_owed:
      "Şu anda talep edebileceğiniz bekleyen bir ödeme yok.",
    affiliate_payout_request_failed:
      "Ödeme talebi oluşturulamadı. Tekrar deneyin.",
    affiliate_email_link_button: "Bağlantıyı e-postayla gönder",
    affiliate_payout_amount_label: "Talep edilecek tutar",
    affiliate_payout_amount_max: "Maks.",
    affiliate_payout_amount_invalid:
      "Talep etmek için geçerli bir tutar girin.",
    affiliate_payout_amount_exceeds: "Bu tutar, bekleyen bakiyenizden fazla.",
    affiliate_payout_amount_below_minimum: "Asgari ödeme tutarı 5 $'dır.",
    affiliate_learn_more_irs_confirm_title: "Aster Mail'den ayrılınsın mı?",
    affiliate_learn_more_irs_confirm:
      "Yeni bir sekmede IRS web sitesine (irs.gov) gideceksiniz.",
    affiliate_payout_history_title: "Ödeme geçmişi",
    affiliate_payout_history_empty: "Henüz ödeme talebi yok.",
    affiliate_payout_status_pending: "Beklemede",
    affiliate_payout_status_accepted: "Ödendi",
    affiliate_payout_status_rejected: "Reddedildi",
    affiliate_payout_requested_on: "{{ date }} tarihinde talep edildi",
    billing_address: "Fatura adresi",
    company_name: "Şirket adı",
    vat_number: "KDV numarası",
    address_line1: "Adres satırı 1",
    address_line2: "Adres satırı 2",
    city: "Şehir",
    state_province: "Eyalet / İl",
    postal_code: "Posta kodu",
    country: "Ülke",
    save_address: "Adresi kaydet",
    address_saved: "Fatura adresi kaydedildi",
    address_save_failed:
      "Fatura adresiniz kaydedilemedi. Tekrar deneyin. Önceki adresiniz hâlâ kayıtlı.",
    saving: "Kaydediliyor...",
    redeem: "Kullan",
    redeeming: "Kullanılıyor...",
    data_export: "Verilerinizi dışa aktarın",
    request_export: "Dışa aktarma iste",
    requesting_export: "İsteniyor...",
    export_requested:
      "Dışa aktarma istendi. Hazır olduğunda bir e-posta alacaksınız.",
    export_ready: "Dışa aktarmanız indirmeye hazır.",
    export_processing: "Dışa aktarma hazırlanıyor...",
    download_export: "İndir",
    export_failed:
      "Dışa aktarma başlatılamadı. Tekrar deneyin. Postanız değişmedi.",
    biennial: "2 yıllık",
    all_star_features: "Star'daki her şey, artı:",
    all_nova_features: "Nova'daki her şey, artı:",
    yahoo_import: "Yahoo Mail",
    yahoo_import_description: "MBOX veya EML dışa aktarımı",
    icloud_import: "iCloud Mail",
    icloud_import_description: "MBOX veya EML dışa aktarımı",
    manual_import: "Manuel içe aktarma",
    manual_import_description: "MBOX, EML veya PST dosyaları yükleyin",
    mbox_import: "MBOX",
    eml_import: "EML",
    delete_signature_title: "İmzayı sil",
    delete_template_title: "Şablonu sil",
    password_label: "Parola",
    two_factor_code_label: "İki faktörlü kod",
    type_delete_to_confirm: "Onaylamak için {word} yazın",
    deleting_label: "Siliniyor...",
    delete_account_button: "Hesabı sil",
    alias_is_available: "Bu takma ad kullanılabilir.",
    alias_not_available: "Bu takma ad alınmış, farklı bir tane seçin.",
    checking_availability: "Kullanılabilirlik kontrol ediliyor...",
    domain_promo_title: "Kendi özel alan adınızı kullanın",
    domain_promo_cta: "Alan adınızı bağlayın",
    allow_sender: "Gönderene izin ver",
    sender_added_to_allowlist: "Gönderen izin listesine eklendi",
    vacation_reply_edit: "Tatil Yanıtını Düzenle",
    vacation_reply_setup: "Tatil Yanıtı Oluştur",
    show_badges_in_signature: "Rozetleri e-postalarda göster",
    import_how_it_works: "Nasıl Çalışır",
    regroup_conversations_title: "Yazışmalar",
    regroup_conversations_label: "İçe aktarılan yazışmaları yeniden grupla",
    regroup_conversations_description:
      "İçe aktarılan e-postalardaki yanıtlar ayrı iletiler olarak görünüyorsa Aster e-postalarınızı yeniden denetler ve her yanıtı kendi yazışmasıyla gruplar.",
    regroup_conversations_button: "Yeniden grupla",
    regroup_conversations_done: "Yazışmalarınız güncel.",
    regroup_conversations_failed:
      "Yazışmalarınız yeniden gruplanamadı. Biraz sonra yeniden deneyin.",
    import_oauth_title: "Hesap bağlayın",
    import_labels_title: "Birden fazla etiketi olan iletiler",
    import_labels_description:
      "Diğer hesabınız etiket kullanıyorsa bir iletinin birden fazla etiketi olabilir. Aster her iletiyi tek bir klasöre koyar ve iletinin her etiketi için bir Aster etiketi ekler, böylece iletiyi her etiketin altında bulabilirsiniz.",
    import_manual_title: "Manuel İçe Aktarma",
    import_oauth_button: "OAuth",
    import_manual_button: "Manuel",
    import_oauth_coming_soon: "Yakında",
    connected_accounts_title: "Bağlı Hesaplar",
    connected_accounts_fallback_name: "Bağlı hesap",
    connected_accounts_none: "Bağlı hesap yok",
    connected_accounts_last_sync: "Son senkronizasyon: {{ time }}",
    connected_accounts_never_synced: "Hiç senkronize edilmedi",
    connected_accounts_emails: "{{ count }} e-posta",
    connected_accounts_emails_one: "{{ count }} e-posta",
    connected_accounts_syncing: "Senkronize ediliyor...",
    connected_accounts_sync_now: "Şimdi Senkronize Et",
    connected_accounts_disconnect: "Bağlantıyı Kes",
    connected_accounts_error:
      "Bu bağlı hesap eşitlemede sorun yaşıyor. Aster Mail otomatik olarak yeniden dener.",
    connected_accounts_app_password_needed:
      "Oturum açılamadı. Bu hesap normal parolanızı değil, bir uygulama parolası ister.",
    connected_accounts_password_reauth_needed:
      "Oturum açılamadı. Parolayı güncellemek için hesabı düzenleyin.",
    connected_accounts_reauth_needed:
      "Eşitlemeye devam etmek için Yeniden bağlan'a tıklayıp tekrar giriş yapın.",
    connected_accounts_reconnect: "Yeniden bağlan",
    connected_accounts_enabled: "Etkin",
    connected_accounts_disabled: "Devre Dışı",
    oauth_import_success: "{{ provider }} hesabı bağlandı",
    oauth_import_error:
      "Hesabınız bağlanamadı: {{reason}}. Tekrar deneyin veya farklı bir sağlayıcı seçin.",
    oauth_import_loading: "{{ provider }} hesabına bağlanılıyor...",
    feature_locked:
      "Bu özellik {{plan}} planına dahildir. Açmak için planınızı yükseltin.",
    available_on_plan: "{{plan}} ve üzeri planlarda kullanılabilir",
    carddav_locked: "CardDAV uyumlu hizmetlerden kişileri içe aktarın",
    contact_merge_locked: "Yinelenen kişileri birleştirin",
    encrypted_export_locked:
      "Verilerinizi uçtan uca şifreleme ile dışa aktarın",
    mail_section: "E-posta",
    about: "Hakkında",
    scan_qr_code_description:
      "QR kodu tercih ettiğiniz kimlik doğrulama uygulamasıyla tarayın",
    cant_scan_enter_manually:
      "Tarayamıyor musunuz? Bu kodu manuel olarak girin:",
    save_backup_codes_description:
      "Bu yedek kodları güvenli bir yerde saklayın. Kimlik doğrulama cihazınızı kaybederseniz hesabınıza erişmek için kullanabilirsiniz.",
    two_factor_other_devices_signed_out:
      "Aster diğer cihazlarınızdaki oturumunuzu kapattı. Bunları yeniden kullanmak için oturum açın ve kimlik doğrulama uygulamanızdaki kodu girin.",
    copy_all_codes: "Tüm Kodları Kopyala",
    backup_codes: "Yedek kodlar",
    regenerate_backup_codes: "Yedek kodları yeniden oluştur",
    regenerate_backup_codes_description:
      "Kalan kodlarınızı 10 yeni tek kullanımlık yedek kodla değiştirir.",
    backup_codes_regenerated: "Yeni yedek kodlar oluşturuldu",
    authenticator_or_backup_code: "Doğrulayıcı veya yedek kod",
    disable_2fa_code_hint:
      "Doğrulayıcı uygulamanızdan 6 haneli bir kod girin veya doğrulayıcınıza artık erişemiyorsanız yedek kodlarınızdan birini kullanın.",
    rotate_encryption_keys: "Şifreleme anahtarlarını döndür",
    key_rotation_required: "Anahtar döndürme gerekli",
    forward_secrecy_protection: "İleri gizlilik koruması",
    keys_rotated_successfully: "Anahtarlar döndürüldü",
    encryption_keys_updated: "Şifreleme anahtarlarınız güncellendi",
    current_key_age: "Mevcut anahtar yaşı",
    rotate_keys_description_manual:
      "Şifreleme anahtarlarınızı yenilemek için parolanızı girin.",
    rotate_keys_description_required:
      "Şifreleme anahtarlarınızın yenilenme zamanı geldi. Yeni anahtar oluşturmak için parolanızı girin.",
    rotating: "Döndürülüyor...",
    rotate_keys: "Anahtarları döndür",
    key_rotation_prune_warning:
      "Bu döndürme en eski {{count}} anahtarınızı kaldırır. Bundan sonra yalnızca bu anahtarlarla şifrelenmiş e-postaları açamazsınız ve bu işlem geri alınamaz.",
    key_rotation_prune_warning_one:
      "Bu döndürme en eski anahtarınızı kaldırır. Bundan sonra yalnızca bu anahtarla şifrelenmiş e-postaları açamazsınız ve bu işlem geri alınamaz.",
    key_rotation_history_kept:
      "Hesabınız önceki anahtarlarınızı saklar, bu yüzden mevcut e-postalarınız okunabilir kalır.",
    bulk_unsubscribe: "Toplu abonelikten çıkma",
    senders_unsubscribed: "{{ count }} gönderenden abonelik iptal edildi",
    senders_unsubscribed_one: "{{ count }} gönderenden abonelik iptal edildi",
    opened_in_browser: "{{ count }} arşivlendi - manuel onay gerekebilir",
    could_not_unsubscribe: "{{ count }} abonelikten çıkarılamadı",
    some_messages_not_archived: "Bazı iletiler arşivlenmedi",
    unsubscribing: "Abonelikten çıkılıyor...",
    scanning: "Taranıyor...",
    all_clear: "Her şey temiz",
    no_subscriptions_found: "Abonelik bulunamadı",
    all_info_permanently_deleted:
      "Tüm bilgileriniz kalıcı olarak silinecektir.",
    allowlist_popup_description:
      "Bu gönderici veya alan adından gelen e-postalar asla spam olarak işaretlenmez ve her zaman gelen kutunuza ulaşır.",
    auto_forward_locked:
      "Gelen e-postaları otomatik olarak başka bir adrese yönlendirin",
    auto_save_recipients_description:
      "Daha hızlı e-posta yazımı için gönderdiğiniz e-posta adreslerini otomatik hatırla",
    billing_address_description:
      "Faturalarınızda görünmesi için fatura bilgilerinizi ekleyin.",
    billing_banner_subtitle:
      "Gizliliğinizi korumaya devam etmek için planınızı yükseltin veya ek depolama satın alın.",
    block_sender_popup_description:
      "Bu gönderenden gelen e-postalar gelen kutunuzdan otomatik olarak filtrelenecek.",
    cancel_confirm_description:
      "Aboneliğiniz iptal edilsin mi? Planınız mevcut faturalandırma döneminin sonuna kadar etkin kalır.",
    cancel_password_error:
      "Planınız iptal edilemedi. Parolanızı kontrol edip tekrar deneyin. Planınız ve faturalandırmanız değişmedi.",
    catch_all_locked:
      "Tümünü yakala, alan adınızdaki herhangi bir adrese gönderilen e-postaları alır",
    confirm_cancel_addon_description:
      "Bu depolama eklentisi iptal edilsin mi? Ek depolama alanınız mevcut faturalandırma döneminin sonuna kadar kullanılabilir kalır.",
    conversation_grouping_confirm_description:
      "Her e-posta, yanıtlarıyla gruplanmak yerine gelen kutunuzda ayrı bir öğe olarak görünür. Bu, e-posta dizilerini takip etmeyi zorlaştırabilir.",
    conversation_grouping_description:
      "Aynı görüşmedeki e-postaları birlikte grupla",
    credits_description:
      "Tavsiye, promosyon kodu ve hediye kartlarıyla kredi kazanın. Krediler plan yenilemelerinize uygulanabilir.",
    data_export_description:
      "E-postalar, kişiler ve ayarlar dahil tüm verilerinizin bir kopyasını indirin.",
    default_email_app_description:
      "mailto: bağlantılarını varsayılan e-posta uygulamanız yerine Aster Mail'de açın",
    default_email_app_desktop_description:
      "Tarayıcındaki ve diğer uygulamalardaki e-posta bağlantılarını Aster Mail’de aç",
    default_email_app_confirm_in_settings:
      "Bitirmek için açılan sistem ayarları penceresinde e-posta uygulaması olarak Aster Mail’i seç.",
    default_email_app_change_in_settings:
      "E-posta bağlantılarının Aster Mail’de açılmasını durdurmak için açılan sistem ayarları penceresinde başka bir e-posta uygulaması seç.",
    delete_signature_message: "Bu imza silinsin mi? Bu işlem geri alınamaz.",
    delete_template_message: "Bu şablon silinsin mi? Bu işlem geri alınamaz.",
    disable_recent_recipients_description:
      "Bu işlem kaydedilmiş tüm son alıcıları kalıcı olarak siler ve geri alınamaz.",
    domain_promo_subtitle:
      "Kendi kişiselleştirilmiş adresinizle e-posta gönderip almak için alan adınızı bağlayın",
    domain_purchase_banner_title: "Kendi e-posta alan adınızı edinin",
    domain_purchase_banner_subtitle:
      "Arayın, satın alın ve saniyeler içinde e-posta almaya başlayın. DNS sizin için ayarlanır.",
    domain_purchase_banner_cta: "Alan adı satın al",
    domain_purchase_title: "Alan adı satın al",
    domain_purchase_search_placeholder: "Bir alan adı arayın",
    domain_purchase_per_year: "{{price}}/yıl",
    domain_purchase_term_total: "Toplam {{price}}",
    domain_purchase_how_heading: "Nasıl çalışır",
    domain_purchase_spec_heading: "Alan adı ayrıntıları",
    domain_purchase_spec_registrar_value: "NameSilo, ICANN tarafından akredite",
    domain_purchase_spec_transfer: "Transfer kilidi",
    domain_purchase_spec_transfer_value:
      "ICANN kuralları gereği kayıttan sonra 60 gün",
    domain_purchase_spec_records: "Ekleyebileceğiniz DNS kayıtları",
    domain_purchase_spec_setup: "Kurulum süresi",
    domain_purchase_spec_setup_value: "Ödemeden yaklaşık bir dakika sonra",
    domain_purchase_after_heading: "Ödemeden sonra",
    domain_purchase_how_search_title: "Bir ad arayın",
    domain_purchase_how_search_desc:
      "Aster sattığı her uzantıyı kontrol eder ve her biri için ilk yıl ile yenileme fiyatını gösterir.",
    domain_purchase_how_pay_title: "Güvenle ödeyin",
    domain_purchase_how_pay_desc:
      "1 ila 3 yıl seçin ve bir Stripe ödeme sayfasında ödeyin. Yenileme fiyatını ödemeden önce görürsünüz.",
    domain_purchase_how_live_title: "Kullanmaya başlayın",
    domain_purchase_how_live_desc:
      "Aster alan adını kaydeder, posta DNS kayıtlarını ekler ve yaklaşık bir dakikada yeni adreslere hazır hale getirir.",
    domain_purchase_faq_heading: "Sık sorulan sorular",
    domain_purchase_faq_registrar_q: "Alan adı nerede kaydediliyor?",
    domain_purchase_faq_registrar_a:
      "Aster alan adını sizin için ICANN onaylı bir kayıt kuruluşu olan NameSilo üzerinden kaydeder. Daha sonra başka bir kayıt kuruluşuna taşımak için destekle iletişime geçin. ICANN yeni kayıtları ilk 60 gün boyunca kilitler.",
    domain_purchase_faq_renew_q: "Yenileme nasıl çalışır?",
    domain_purchase_faq_renew_a:
      "Otomatik yenileme açıkken Aster fiyatı size e-postayla bildirir, ardından alan adının süresi dolmadan 30 gün önce kayıtlı kartınızdan ücret alır. Bunu kapatıp alan adını kendiniz yenileyebilirsiniz.",
    domain_purchase_faq_web_q:
      "Alan adını bir web sitesi için kullanabilir miyim?",
    domain_purchase_faq_web_a:
      "Evet. DNS yönetiminde alan adını bir web sitesine yönlendirebilir veya başka kayıtlar ekleyebilirsiniz.",
    domain_purchase_faq_refund_q: "İade alabilir miyim?",
    domain_purchase_faq_refund_a:
      "Kayıtlar, alan adı oluşturulduktan sonra kesindir. Alan adı Aster kaydetmeden önce kullanılamaz hale gelirse ödemeniz otomatik olarak iade edilir.",
    domain_purchase_faq_own_q: "Zaten bir alan adınız var mı?",
    domain_purchase_faq_own_a:
      "Ayarlar'da Alan adları bölümünden ekleyin. Aster, mevcut kayıt kuruluşunuza eklemeniz gereken DNS kayıtlarını gösterir.",
    domain_purchase_taken: "Alınmış",
    domain_purchase_unchecked: "Kontrol edilemedi",
    domain_purchase_unchecked_hint:
      "Bu alan adı şu anda kontrol edilemedi. Daha sonra tekrar deneyin.",
    domain_purchase_no_results: "Uygun alan adı bulunamadı",
    domain_purchase_renews_at: "Yenileme: {{price}}/yıl",
    domain_purchase_years: "Kayıt süresi",
    domain_purchase_search_hint:
      "Bir ad ya da tam bir alan adı girin, örneğin adiniz.com.",
    domain_purchase_status_available: "Müsait",
    domain_purchase_taken_note:
      "Bu alan adı zaten kayıtlı. Aşağıdaki uzantılardan birini deneyin.",
    domain_purchase_not_offered: "Sunulmuyor",
    domain_purchase_tld_not_offered:
      "Aster .{{tld}} alan adları satmıyor. Aşağıdaki uzantılardan birini deneyin.",
    domain_purchase_first_year: "İlk yıl",
    domain_purchase_first_year_then: "İlk yıl, sonra yılda {{price}}",
    domain_purchase_per_year_note: "Yıllık",
    domain_purchase_col_domain: "Alan adı",
    domain_purchase_col_renewal: "Yenileme",
    domain_purchase_select: "Seç",
    domain_purchase_select_domain: "{{domain}} alan adını seç",
    domain_purchase_other_endings: "Diğer uzantılar",
    domain_purchase_no_results_hint:
      "Farklı bir kelime ya da daha kısa bir ad deneyin.",
    domain_purchase_included_privacy_desc:
      "Kayıt kuruluşu izin verdiği sürece adınız ve iletişim bilgileriniz herkese açık WHOIS kaydında yer almaz.",
    domain_purchase_included_dns_desc:
      "Aster tüm e-posta DNS kayıtlarını sizin için ekler.",
    domain_purchase_included_addresses_title: "Alan adınızdaki adresler",
    domain_purchase_included_addresses_desc:
      "Alan adında adres oluşturun. Adresler planınızın adres sınırına dahildir.",
    domain_purchase_renewal_heading: "Yenileme",
    domain_purchase_included_renewal_desc:
      "Otomatik olarak yenileyin ya da alan adının süresi dolmadan kendiniz yenileyin.",
    domain_purchase_renews_on:
      "{{date}} tarihinde sona erer. Yılda {{price}} karşılığında otomatik olarak yenilenir.",
    domain_purchase_expires_on_many:
      "Bu alan adlarının süresi {{date}} tarihinde doluyor. Onları korumak için bu tarihten önce yıllık toplam {{price}} karşılığında yenileyin.",
    domain_purchase_expires_on:
      "{{date}} tarihinde sona erer. Alan adını korumak için bu tarihten önce yılda {{price}} karşılığında yenileyin.",
    domain_purchase_card_note:
      "Ödemeyi güvenli bir Stripe ödeme sayfasında yaparsınız.",
    domain_purchase_one_year: "1 yıl",
    domain_purchase_n_years: "{{count}} yıl",
    domain_purchase_pay_with: "Ödeme yöntemi",
    domain_purchase_pay_card: "Kart",
    domain_purchase_buy: "{{price}} karşılığında satın al",
    domain_purchase_error: "Satın alma tamamlanamadı. Tekrar deneyin.",
    domain_purchase_error_taken:
      "Bu alan adı az önce alındı. Lütfen başka bir tane seçin.",
    domain_purchase_error_item_taken:
      "{{domain}} az önce alındı. Siparişten kaldırıp tekrar deneyin.",
    domain_purchase_error_order_not_allowed:
      "Bu sipariş şu anda hesabınızda kullanılamıyor. Daha az alan adı veya daha kısa bir süre deneyin ya da destek ekibiyle iletişime geçin.",
    domain_purchase_error_limit:
      "Planınızdaki alan adı sınırına ulaştınız. Daha fazlasını eklemek için yükseltin.",
    domain_purchase_error_slow_down:
      "Şu anda çok fazla alan adı siparişi var. Devam edenleri tamamlayın veya biraz bekleyin.",
    domain_purchase_setting_up_label: "Lütfen bekleyin, her şeyi hazırlıyoruz",
    domain_purchase_agree_label:
      "{{aster}}, {{registrar}} ve {{icann}} belgelerini kabul ediyorum.",
    domain_purchase_agree_details:
      "Aster, {{domain}} alan adını ICANN onaylı bir kayıt kuruluşu olan NameSilo aracılığıyla sizin için kaydeder. Alan adı oluşturulduktan sonra kayıt kesinleşir.",
    domain_purchase_agree_required: "Devam etmek için koşulları kabul edin.",
    domain_purchase_detail_renewal: "Yenileme",
    domain_purchase_detail_term: "Kayıt",
    domain_purchase_detail_term_value: "1 ila 3 yıl",
    domain_purchase_detail_email: "E-posta",
    domain_purchase_detail_email_value: "Aster Mail için hazır",
    domain_purchase_taken_short: "Başka biri tarafından kayıtlı",
    domain_purchase_unchecked_short: "Birazdan tekrar deneyin",
    domain_purchase_progress_title: "{{domain}} ayarlanıyor",
    domain_purchase_step_payment: "Ödeme alındı",
    domain_purchase_step_registering: "Alan adınız ayrılıyor",
    domain_purchase_step_dns: "DNS kayıtları ayarlanıyor",
    domain_purchase_step_activating: "Posta kutularınız hazırlanıyor",
    domain_purchase_step_done: "Alan adı etkin",
    domain_purchase_done_note: "Artık bu alan adında adres oluşturabilirsiniz.",
    domain_purchase_slow_note:
      "Normalden uzun sürüyor. Arka planda tamamlayıp e-postayla bildireceğiz.",
    domain_purchase_refunded:
      "Bu alan adı biz kaydedemeden kullanılamaz hale geldi. Ödemeniz iade edildi.",
    domain_purchase_try_instead: "Bunun yerine şunları deneyin",
    domain_purchase_empty_subtitle:
      "Bir kelime, bir ad ya da tam bir alan adı girin. Sattığımız tüm uzantıları kontrol edip kullanılabilir olanları gösteriyoruz.",
    domain_purchase_empty_included:
      "Her alan adı sizin için yapılan DNS kurulumu, sınırsız adres ve kayıt kuruluşu izin verdiğinde WHOIS gizliliği içerir.",
    domain_purchase_terms_inline:
      "Alan adları NameSilo üzerinden kaydedilir. Satın alarak {{aster}}, {{registrar}} ve {{icann}} belgelerini kabul edersiniz. Alan adı oluşturulduktan sonra kayıt kesinleşir.",
    domain_purchase_empty_title: "Aramaya başlamak için bir ad girin",
    domain_purchase_search_failed: "Arama tamamlanamadı. Tekrar deneyin.",
    domain_purchase_search_rate_limited:
      "Çok fazla arama yapıldı. Bir dakika sonra tekrar deneyin.",
    domain_purchase_retry: "Tekrar dene",
    domain_purchase_step_choose: "Bir ad seçin",
    domain_purchase_step_checkout: "Ödeme",
    domain_purchase_step_activate: "Yayına alma",
    domain_purchase_steps_label: "Satın alma adımları",
    domain_dns_checked: "Kayıtlar kontrol edildi",
    domain_dns_records_load_failed: "Bu alan adının kayıtları yüklenemedi.",
    domain_dns_record_found: "Bulundu",
    domain_dns_record_missing: "Henüz bulunamadı",
    domain_dns_check_records: "Kayıtları kontrol et",
    domain_dns_filter_placeholder: "Alan adlarını filtrele",
    domain_dns_preview_title: "Aster'ın sizin için eklediği kayıtlar",
    domain_dns_preview_desc:
      "Bir alan adı satın aldığınızda Aster, e-postanızın hemen çalışması için bu kayıtları oluşturur. Yanlarına bir web sitesi veya başka hizmetler için kayıt ekleyebilirsiniz.",
    domain_dns_preview_mx:
      "Alan adınıza gönderilen e-postaları Aster gelen kutunuza teslim eder.",
    domain_dns_preview_spf:
      "Alan adınızdan e-posta gönderebilecek sunucuları listeler.",
    domain_dns_preview_dkim:
      "Giden e-postanızı imzalar, böylece diğer sağlayıcılar doğrulayabilir.",
    domain_dns_preview_dmarc:
      "Alan adınızı taklit eden e-postalarla ne yapılacağını diğer sağlayıcılara bildirir.",
    domain_settings_defaults_title: "Her alan adına dahil",
    domain_settings_registrar: "Kayıt kuruluşu",
    domain_settings_registrar_desc:
      "ICANN tarafından akredite edilmiş kayıt kuruluşu NameSilo. Bir alan adını aktarmak için destekle iletişime geçin.",
    domain_settings_payments: "Ödemeler",
    domain_dns_connect_domain: "Kendi alan adını bağla",
    domain_dns_empty_desc:
      "DNS kayıtlarını burada yönetmek için bir alan adı satın al veya kendi alan adını bağla.",
    domain_dns_empty_title: "Henüz alan adı yok",
    domain_dns_filter_empty: "Filtrene uyan alan adı yok.",
    domain_dns_connected_desc:
      "Bu alan adları başka bir DNS sağlayıcısı kullanıyor. Bu kayıtları orada ekle, sonra burada kontrol et.",
    domain_dns_connected_title: "Bağlı alan adları",
    domain_dns_status_ready: "Tüm kayıtlar bulundu",
    domain_dns_status_partial: "{{total}} kayıttan {{found}} tanesi bulundu",
    domain_dns_show_records: "Kayıtları göster",
    domain_dns_hide_records: "Kayıtları gizle",
    domain_dns_expires_soon:
      "{{date}} tarihinde sona eriyor ve otomatik yenilenmeyecek. Alan adını korumak için yenile.",
    domain_purchase_intro_title: "E-posta alan adınızı bulun",
    domain_purchase_intro_sub:
      "Hangi alan adlarının kullanılabilir olduğunu görmek için iki soruyu yanıtlayın.",
    domain_purchase_intro_name_q:
      "Hangi adı istiyorsunuz? İşletmeniz, projeniz ya da sadece siz.",
    domain_purchase_intro_name_ph:
      "Bir ad yazın, örneğin limankahvesi veya alexcarter",
    domain_purchase_intro_tld_q: "Favori bir uzantınız var mı?",
    domain_purchase_intro_cta: "Kullanılabilir alan adlarını göster",
    domain_purchase_intro_skip: "Atla ve ara",
    domain_purchase_intro_replay: "Rehberli başlangıcı tekrar göster",
    domain_purchase_intro_examples: "Veya bir örnekle başlayın",
    domain_purchase_intro_tld_title: "Şimdi bir uzantı seçin",
    domain_purchase_intro_tld_sub:
      "Uzantı, adresinizin fiyatını ve karakterini değiştirir. Emin değilseniz size uyan her şeyi görmek için Tümü seçili kalsın.",
    domain_purchase_results_for: "{{name}} için sonuçlar",
    domain_purchase_results_for_sub:
      "Bir alan adı seçin. Ödeme yaklaşık bir dakika sürer ve yeni adresiniz işlemi bitirir bitirmez posta alabilir.",
    domain_purchase_change_name: "Adı değiştir",
    domain_purchase_purchased_desc:
      "Aster üzerinden satın aldığınız alan adları burada görünür ve otomatik olarak özel alan adı gibi çalışır. Bir ad seçin, ödeyin ve hemen kullanmaya başlayın.",
    domain_purchase_filter_price: "Maksimum fiyat",
    domain_purchase_filter_price_any: "Tüm fiyatlar",
    domain_purchase_more_suggestions: "Daha fazla öneri oluştur",
    domain_purchase_sort_by: "Sıralama",
    domain_purchase_results_heading: "Sonuçlar",
    domain_purchase_total_results: "Toplam {{count}} sonuç",
    domain_purchase_total_results_one: "Toplam {{count}} sonuç",
    domain_purchase_save_percent: "%{{percent}} tasarruf",
    domain_purchase_cart: "Sepet",
    domain_purchase_add_to_cart_short: "Sepete ekle",
    domain_purchase_cart_empty: "Sepetiniz boş",
    domain_purchase_cart_empty_hint: "Bir ad arayın ve Sepete ekle'yi seçin.",
    domain_purchase_cart_first_year: "İlk yıl toplamı",
    domain_purchase_nav_pricing: "Fiyatlar",
    domain_purchase_nav_connect: "Alan adı bağla",
    domain_purchase_nav_search: "Alan adı ara",
    domain_purchase_pricing_filter: "Uzantıları filtrele",
    domain_purchase_pricing_empty: "Aramanızla eşleşen uzantı yok.",
    domain_purchase_sample_prices:
      "{{name}} için örnek fiyatlar. Fiyatını görmek için alan adınızı arayın.",
    domain_transfer_in_support: "Alan adı transferi için desteğe danışın",
    domain_transfer_in_subject: "Aster’a alan adı transferi",
    domain_purchase_prices_failed:
      "Fiyatlar yüklenemedi. Daha sonra tekrar deneyin.",
    domain_purchase_withdrawal_notice:
      "Aster, ödeme yaptığınız anda kaydı başlatır. Alan adı kaydedildikten sonra siparişten cayamaz ve iade alamazsınız.",
    domain_purchase_auto_renew_consent:
      "Alan adı yenilendiğinde Aster'in kartınızdan her yıl {{price}} tahsil etmesine izin verirsiniz. Otomatik yenilemeyi Alan adlarım bölümünden istediğiniz zaman kapatabilirsiniz.",
    domain_purchase_cart_aria: "Sepet, {{count}} alan adı",
    domain_purchase_cart_aria_one: "Sepet, {{count}} alan adı",
    domain_purchase_add_to_cart: "{{domain}} alan adını sepete ekle",
    domain_purchase_remove_from_cart: "{{domain}} alan adını sepetten çıkar",
    domain_purchase_checkout: "Ödemeye geç",
    domain_purchase_one_domain: "1 alan adı",
    domain_purchase_n_domains: "{{count}} alan adı",
    domain_purchase_cart_full:
      "Sepetiniz en fazla {{count}} alan adı alabilir.",
    domain_purchase_search_button: "Ara",
    domain_purchase_popular_endings: "Popüler uzantılar",
    domain_purchase_pricing_heading: "Alan adı fiyatları",
    domain_purchase_col_ending: "Uzantı",
    domain_purchase_col_register: "Kayıt",
    domain_purchase_placeholder_tld: "Bir {{tld}} alan adı arayın",
    domain_purchase_order_summary: "Sipariş özeti",
    domain_purchase_summary_whois: "WHOIS gizliliği",
    domain_purchase_summary_dns: "Otomatik DNS kurulumu",
    domain_purchase_summary_included: "Dahil",
    domain_purchase_summary_not_available: "Kullanılamaz",
    domain_purchase_total_today: "Bugünkü toplam",
    domain_purchase_secure_checkout: "Stripe ile güvenli ödeme",
    domain_purchase_my_domains: "Alan adlarım",
    domain_purchase_nav_group: "Alan adları",
    domain_purchase_nav_dns: "DNS yönetimi",
    domain_purchase_dns_desc:
      "Aster üzerinden satın aldığınız alan adlarının DNS kayıtlarını düzenleyin.",
    domain_purchase_dns_empty_desc:
      "Bir alan adı satın aldığınızda DNS kayıtlarını burada yönetebilirsiniz.",
    domain_purchase_settings_renewal_title: "Yenileme",
    domain_purchase_settings_renewal_desc:
      "Hangi alan adlarının süresi dolmadan otomatik olarak yenileneceğini seçin.",
    domain_purchase_settings_addresses_title: "Adresler ve gönderme",
    domain_purchase_settings_addresses_desc:
      "Ayarlar'da adres oluşturun, tümünü yakala adresi ayarlayın ve DNS durumunu kontrol edin.",
    domain_purchase_orders_error: "Alan adlarınız yüklenemedi. Tekrar deneyin.",
    domain_purchase_hero_title: "E-postanız için bir alan adı bulun",
    domain_purchase_hero_title_accent: "alan adı",
    domain_purchase_tld_kind_generic: "Genel uzantı. Herkes kaydedebilir.",
    domain_purchase_tld_kind_https:
      "Genel uzantı. Web siteleri HTTPS kullanmalıdır, e-posta her zamanki gibi çalışır.",
    domain_purchase_tld_kind_country_open:
      "{{country}} ülke kodu, dünyanın her yerinden herkese açık.",
    domain_purchase_tld_kind_country_local:
      "{{country}} ülke kodu. Kayıt kuruluşu yerel bir adres veya varlık isteyebilir.",
    domain_purchase_tld_info_label: ".{{tld}} hakkında",
    domain_purchase_hero_sub:
      "Bir ad arayın, Aster alan adını postanız için ayarlasın.",
    domain_purchase_buy_action: "Satın al",
    domain_purchase_buy_domain: "{{domain}} satın al",
    domain_purchase_included_heading: "Alan adınıza dahil olan her şey",
    domain_purchase_renew: "Yenile",
    domain_purchase_manage: "Yönet",
    domain_purchase_manage_description:
      "Bu kaydı gözden geçirin ve süresi dolmadan yenileyin.",
    domain_purchase_manage_status: "Durum",
    domain_purchase_manage_status_active: "Etkin",
    domain_purchase_manage_status_expiring: "Yakında sona eriyor",
    domain_purchase_manage_registered: "Kayıt tarihi",
    domain_purchase_manage_expires: "Bitiş tarihi",
    domain_purchase_manage_term: "Süre",
    domain_purchase_manage_paid: "Ödenen",
    domain_purchase_manage_auto_renew_note:
      "Bu alan adı otomatik olarak yenilenmez. Elinizde tutmak için bitiş tarihinden önce yenileyin.",
    domain_purchase_auto_renew_label: "Otomatik yenile",
    domain_purchase_auto_renew_hint:
      "Aster kartınızdan yılda bir kez ödeme alır ve her ödemeden 15 gün önce fiyatı size e-postayla gönderir. Otomatik yenilemeyi Alan adlarım bölümünden istediğiniz zaman kapatabilirsiniz.",
    domain_purchase_manage_auto_renew_on_note:
      "Aster, kayıtlı kartınızdan son kullanma tarihinden 30 gün önce ödeme alır ve fiyatı bundan 15 gün önce e-postayla gönderir.",
    domain_purchase_manage_auto_renew_error:
      "Otomatik yenileme güncellenemedi. Tekrar deneyin.",
    domain_purchase_manage_dns: "DNS'i yönet",
    domain_purchase_manage_support_note:
      "Faturalandırma veya geri ödeme ile ilgili sorularınız için destek ile iletişime geçin.",
    domain_purchase_manage_support_subject: "{{domain}} ile ilgili yardım",
    domain_manage_tab_registration: "Kayıt",
    domain_manage_summary_renews:
      "{{date}} tarihine kadar etkin. Otomatik yenilenir.",
    domain_manage_summary_expires:
      "{{date}} tarihine kadar etkin. Korumak için bu tarihten önce yenileyin.",
    domain_manage_summary_lapsed: "{{date}} tarihinde sona erdi.",
    domain_manage_dns_note:
      "Web siteniz, doğrulamalar ve diğer hizmetler için kayıt ekleyin. Değişiklikler genellikle bir saat içinde geçerli olur.",
    domain_manage_dns_unavailable:
      "Aster bu alan adının DNS'ini barındırmıyor, kayıtlarını alan adını kaydettiğiniz yerden yönetin.",
    domain_manage_open_mail_setup: "Posta kurulumunu aç",
    domain_manage_renew_title: "Şimdi yenile",
    domain_manage_renew_hint:
      "Yenileme tarihini beklemek yerine sonraki dönemi şimdi ödeyin.",
    domain_manage_details_title: "Ayrıntılar",
    domain_manage_renewal_title: "Yenileme",
    domain_manage_help_title: "Transfer ve destek",
    domain_manage_support_hint:
      "Bu alan adının faturalandırması, transferi veya DNS'i için ekibimize e-posta gönderin.",
    domain_manage_back_to_list: "Alan adlarıma dön",
    domain_manage_missing_title: "Alan adı bulunamadı",
    domain_manage_missing_desc:
      "Bu alan adı hesabınızda değil veya yüklenemedi. Listeye dönüp tekrar deneyin.",
    domain_manage_dns_unavailable_title: "DNS burada yönetilmiyor",
    domain_transfer_button: "Aktar",
    domain_transfer_title: "Alan adını aktar",
    domain_transfer_hint:
      "Bu alan adını başka bir kayıt şirketine taşıyın. Destek ekibi aktarım kodunu Aster gelen kutunuza gönderir.",
    domain_transfer_message:
      "{{domain}} alan adını başka bir kayıt kuruluşuna taşımak için bir aktarım koduna ihtiyacınız var. Devam ettiğinizde Aster, desteğe gönderilecek bir e-posta açar. Destek, isteğin bu hesaptan geldiğini doğrular ve ardından kodu Aster gelen kutunuza gönderir. Aktarımlar, yeni kayıt kuruluşunda başlatıldıktan sonra genellikle 5 ila 7 gün sürer.",
    domain_transfer_locked_message:
      "Kayıt kuruluşları, kayıttan sonraki {{count}} gün içinde aktarıma izin vermez. {{domain}} için {{date}} tarihinden itibaren aktarım isteyebilirsiniz.",
    domain_transfer_confirm: "Desteğe yaz",
    domain_transfer_email_subject: "{{domain}} için aktarım isteği",
    domain_transfer_email_body:
      "{{domain}} alan adını başka bir kayıt kuruluşuna aktarmak istiyorum. Aktarım kodunu bu adrese gönderin.\n\nSipariş kimliği: {{order_id}}\nYeni kayıt kuruluşu:",
    purchased_dns_title: "DNS kayıtları",
    purchased_dns_lock_frozen:
      "Bu alan adı için düzenleme duraklatıldı. Daha fazla bilgi için destek ile iletişime geçin.",
    purchased_dns_lock_payment:
      "Bu alan adının ödemesi iade edildiği için düzenleme kapalı.",
    purchased_dns_lock_lapsed:
      "Bu alan adının süresi dolduğu için düzenleme kapalı. Değişiklik yapmak için alan adını yenileyin.",
    purchased_dns_lock_suspended:
      "Bu alan adı askıya alındığı için düzenleme kapalı.",
    purchased_dns_lock_editing_off:
      "Bu kayıtları görüntüleyebilirsiniz ancak düzenleme şu anda kullanılamıyor.",
    purchased_dns_no_zone:
      "Aster bu alan adının DNS kayıtlarını yönetmiyor. Bunları değiştirmek için destek ekibiyle iletişime geçin.",
    purchased_dns_unlock_title: "Kimliğinizi doğrulayın",
    purchased_dns_add: "Kayıt ekle",
    purchased_dns_add_title: "Kayıt ekle",
    purchased_dns_edit_title: "Kaydı düzenle",
    purchased_dns_added: "Kayıt eklendi",
    purchased_dns_updated: "Kayıt güncellendi",
    purchased_dns_deleted: "Kayıt silindi",
    purchased_dns_delete_title: "Kayıt silinsin mi?",
    purchased_dns_delete_message:
      "{{name}} için {{type}} kaydı, sildikten kısa süre sonra çözümlenmez.",
    purchased_dns_edit_record: "{{name}} için {{type}} kaydını düzenle",
    purchased_dns_copy_record:
      "{{name}} için {{type}} kaydının değerini kopyala",
    purchased_dns_mail_group_tip:
      "E-postanızın çalışmaya devam etmesi için bu kayıtları Aster yönetir. Bunları düzenleyemez veya silemezsiniz.",
    purchased_dns_empty: "Henüz kayıt eklemediniz.",
    purchased_dns_limit_reached:
      "Bu alan adı en fazla {{count}} kayıt sınırına ulaştı. Yeni bir kayıt eklemek için birini silin.",
    purchased_dns_col_type: "Tür",
    purchased_dns_col_name: "Ad",
    purchased_dns_col_content: "İçerik",
    purchased_dns_col_ttl: "TTL",
    purchased_dns_col_actions: "İşlemler",
    purchased_dns_host_hint:
      "Alan adının kendisi için @ kullanın veya www gibi bir alt alan adı girin.",
    purchased_dns_field_ipv4: "IPv4 adresi",
    purchased_dns_field_ipv6: "IPv6 adresi",
    purchased_dns_field_target: "Hedef",
    purchased_dns_field_content: "İçerik",
    purchased_dns_field_mail_server: "Posta sunucusu",
    purchased_dns_field_caa_value: "Değer",
    purchased_dns_field_priority: "Öncelik",
    purchased_dns_field_weight: "Ağırlık",
    purchased_dns_field_port: "Bağlantı noktası",
    purchased_dns_field_flags: "Bayraklar",
    purchased_dns_field_tag: "Etiket",
    purchased_dns_ttl_one_hour: "1 saat",
    purchased_dns_ttl_hours: "{{count}} saat",
    purchased_dns_ttl_one_day: "1 gün",
    purchased_dns_ttl_days: "{{count}} gün",
    purchased_dns_error_required: "Bu alanı doldurun.",
    purchased_dns_error_host:
      "Geçerli bir ad girin. Harf, rakam, kısa çizgi ve alt çizgi kullanın. Her etiket en fazla 63 karakter olabilir.",
    purchased_dns_error_protected_host:
      "Bu ad Aster Mail kayıtları için ayrılmıştır.",
    purchased_dns_error_apex_mx:
      "Alan adının kendisine ait posta kayıtlarını Aster yönetir. Bunun yerine MX kayıtlarını bir alt alan adına ekleyin.",
    purchased_dns_error_apex_cname:
      "CNAME kaydı alan adının kendisi için kullanılamaz. Bunun yerine A veya AAAA kaydı kullanın.",
    purchased_dns_error_apex_spf:
      "Aster bu alan adı için zaten bir SPF kaydı yayımlıyor ve bir alan adında yalnızca bir tane olabilir.",
    purchased_dns_error_value: "Değeri kontrol edip tekrar deneyin.",
    purchased_dns_error_ip: "Geçerli bir IP adresi girin.",
    purchased_dns_error_ipv4:
      "203.0.113.10 gibi geçerli bir IPv4 adresi girin.",
    purchased_dns_error_ipv6: "2001:db8::1 gibi geçerli bir IPv6 adresi girin.",
    purchased_dns_error_private_ip:
      "Herkese açık bir IP adresi girin. Özel, yerel ve ayrılmış adreslere internetten erişilemez.",
    purchased_dns_error_target:
      "example.com gibi geçerli bir ana bilgisayar adı girin.",
    purchased_dns_error_cname_self: "CNAME kaydı kendi adını gösteremez.",
    purchased_dns_error_cname_conflict:
      "CNAME kaydı olan bir adın başka kaydı olamaz. Önce diğer kayıtları kaldırın veya başka bir ad seçin.",
    purchased_dns_error_txt_length:
      "TXT içeriği en fazla 2.048 karakter olabilir.",
    purchased_dns_error_txt_chars:
      "TXT içeriği yalnızca standart yazdırılabilir karakterler içerebilir; tırnak işareti veya ters eğik çizgi kullanılamaz.",
    purchased_dns_error_ttl: "Listeden bir TTL seçin.",
    purchased_dns_error_priority: "0 ile 65535 arasında bir öncelik girin.",
    purchased_dns_error_weight: "0 ile 65535 arasında bir ağırlık girin.",
    purchased_dns_error_port:
      "1 ile 65535 arasında bir bağlantı noktası girin.",
    purchased_dns_error_srv_host:
      "SRV adı, _sip._tcp gibi hizmet ve protokolle başlar.",
    purchased_dns_error_caa_flags: "Bayraklar için 0 veya 128 seçin.",
    purchased_dns_error_caa_tag:
      "Etiket için issue, issuewild veya iodef seçin.",
    purchased_dns_error_caa_value:
      "Tırnak işareti veya ters eğik çizgi içermeyen, en fazla 255 karakterlik bir değer girin.",
    purchased_dns_error_duplicate: "Bu kayıt zaten var.",
    purchased_dns_error_too_many:
      "Bu alan adı en fazla kayıt sayısına ulaştı. Yeni bir kayıt eklemek için birini silin.",
    purchased_dns_error_protected_record:
      "Bu kaydı Aster yönettiği için değiştiremezsiniz.",
    purchased_dns_error_type_change:
      "Bir kaydın türünü değiştiremezsiniz. Bunun yerine kaydı silip yeni bir kayıt ekleyin.",
    purchased_dns_error_locked: "Bu alan adı için düzenleme kapalı.",
    purchased_dns_error_busy: "Kayıt kuruluşu meşgul.",
    purchased_dns_error_not_found: "Bu kayıt artık mevcut değil.",
    purchased_dns_error_rate_limited: "Çok hızlı değişiklik yapıyorsunuz.",
    purchased_dns_error_retry_in:
      "{{message}} {{count}} saniye sonra tekrar deneyin.",
    purchased_dns_error_retry_in_one:
      "{{message}} {{count}} saniye sonra tekrar deneyin.",
    purchased_dns_ttl_seconds: "{{count}} saniye",
    purchased_dns_filter_placeholder: "Kayıtları filtrele",
    purchased_dns_filter_no_results: "Filtrenizle eşleşen kayıt yok.",
    purchased_dns_keep_editing: "Düzenlemeye devam et",
    purchased_dns_error_unlock_failed: "Düzenleme açılamadı. Tekrar deneyin.",
    purchased_dns_error_generic:
      "Değişikliğiniz kaydedilemedi. Tekrar deneyin.",
    purchased_dns_load_failed: "DNS kayıtları yüklenemedi. Tekrar deneyin.",
    purchased_dns_records_count: "{{count}} kayıt",
    purchased_dns_records_filtered: "{{count}} kayıttan {{shown}}",
    purchased_dns_records_count_one: "{{count}} kayıt",
    purchased_dns_managed: "Aster Mail tarafından yönetilir",
    domain_purchase_exact_match: "Tam eşleşme",
    domain_purchase_included_with: "Dahil:",
    domain_purchase_done_next: "Diğer seçenekler",
    domain_purchase_done_eyebrow: "Satın alma tamamlandı",
    domain_purchase_done_renews: "{{date}} tarihine kadar kayıtlı",
    domain_purchase_done_address_hint:
      "you@{{domain}} adresinde e-posta gönderin ve alın.",
    domain_purchase_done_dns_hint:
      "Alan adınızı bir web sitesine yönlendirin veya başka kayıtlar ekleyin.",
    domain_purchase_done_registration: "Kaydı görüntüle",
    domain_purchase_done_registration_hint:
      "Yenileme, otomatik yenileme ve transfer seçeneklerini kontrol edin.",
    purchased_dns_unlock_description:
      "DNS kayıtlarınızdaki değişiklikleri kaydetmek için kimliğinizi doğrulayın. 15 dakika boyunca tekrar sorulmaz.",
    domain_purchase_filter_all: "Tümü",
    domain_purchase_filter_available: "Uygun",
    domain_purchase_filter_taken: "Alınmış",
    domain_purchase_sort_label: "Sırala",
    domain_purchase_sort_relevance: "Alaka düzeyi",
    domain_purchase_sort_price_low: "Fiyat: düşükten yükseğe",
    domain_purchase_sort_price_high: "Fiyat: yüksekten düşüğe",
    domain_purchase_sort_az: "Ad: A'dan Z'ye",
    domain_purchase_sort_discount: "En büyük indirim",
    domain_purchase_show_more: "Daha fazla sonuç göster",
    domain_purchase_results_count: "{{count}} sonuç",
    domain_purchase_discount_tooltip:
      "Kayıt şirketimizin ilk yıl indirimli fiyatı. Sonrasında yılda {{price}} ile yenilenir.",
    domain_purchase_purchased_info:
      "Bunlar Aster üzerinden satın aldığınız alan adlarıdır. Onları sizin için kayıt kuruluşu izin verdiğinde WHOIS gizliliğiyle kaydeder, tüm posta DNS kayıtlarını otomatik olarak kurarız ve üzerlerinde hemen adres oluşturabilirsiniz. Her alan adı yalnızca sizin onayınızla yenilenir. Bir alan adını daha sonra başka bir kayıt şirketine taşımak isterseniz, taşıma işlemini destek ekibimiz yürütür. ICANN yeni kayıtları ilk 60 gün boyunca kilitler.",
    domain_purchase_dont_have: "Alan adınız yok mu? Buradan satın alın.",
    domain_purchase_sort_price: "En düşük fiyat",
    domain_purchase_leave_title: "Aster Mail'den ayrılıyor musunuz?",
    domain_purchase_leave_message:
      "Bu bağlantı {{host}} adresini yeni sekmede açar.",
    domain_purchase_purchased_label: "Satın alınan alan adları",
    domain_purchase_purchased_empty: "Henüz satın alınmış alan adı yok",
    domain_purchase_renewal_empty_desc:
      "Bir alan adı satın aldıktan sonra süresinin hiç dolmaması için otomatik yenilemeyi buradan açabilirsiniz.",
    domain_purchase_purchased_expires: "{{date}} tarihinde sona eriyor",
    domain_purchase_purchased_in_progress: "Ayarlanıyor...",
    domain_purchase_purchased_awaiting: "Ödeme bekleniyor",
    domain_purchase_awaiting_note:
      "Ödemenizi henüz almadık. Siparişinizi tamamlamak için ödemeyi bitirin veya bu pencereyi kapatıp daha sonra Satın alınan alan adları bölümünden ödeyin.",
    domain_purchase_done_warmup:
      "Alan adınızın DNS'inin internete yayılması bir saati bulabilir ve büyük e-posta sağlayıcıları yeni alan adlarına başlangıçta temkinli yaklaşır. Alan adınız geçmiş oluşturdukça teslimat oranı iyileşir.",
    domain_purchase_create_first_address: "İlk adresinizi oluşturun",
    domain_purchase_progress_note:
      "{{domain}} hazırlanıyor. Bu genellikle yaklaşık bir dakika sürer.",
    domain_purchase_complete_cta: "Satın almayı tamamla",
    domain_purchase_open_checkout: "Ödemeyi yeniden aç",
    domain_purchase_cancel_payment_title: "Bu ödeme iptal edilsin mi?",
    domain_purchase_cancel_payment_message:
      "Özel alan adı için bu ödemeyi iptal etmek istediğinizden emin misiniz?",
    domain_purchase_cancel_payment_confirm: "Ödemeyi iptal et",
    domain_purchase_cancel_payment_keep: "Ödemeyi koru",
    domain_purchase_purchased_lapsed: "Süresi doldu - yeniden al",
    domain_purchase_error_paused:
      "Alan adı satın alma işlemleri birkaç dakikalığına duraklatıldı. Kısa süre sonra tekrar deneyin.",
    domain_purchase_error_not_allowed:
      "Bu alan adı şu anda hesabınızda kullanılamıyor. Farklı bir ad deneyin veya destek ekibine yazın.",
    domain_purchase_order_expired:
      "Bu sipariş ödenmeden önce süresi doldu. Alan adını almak için yeni bir satın alma başlatın.",
    domain_purchase_order_lapsed:
      "Bu alan adının süresi doldu ve artık etkin değil. Geri almak için yeniden satın alın.",
    domain_purchase_terms_notice:
      "Aster, alan adını kayıt şirketi ortağımız aracılığıyla sizin adınıza kaydeder ve yenileme fiyatı ödeme yapmadan önce her zaman gösterilir. Bir alan adının süresinin dolmasına izin verirseniz, kayıt şirketi onu geri almak için kurtarma ücreti talep edebilir.",
    domain_purchase_terms_aster: "Aster Hizmet Şartları",
    domain_purchase_terms_registrar: "NameSilo Şartlar ve Koşullar",
    domain_purchase_terms_icann:
      "ICANN Alan Adı Sahibi Hakları ve Sorumlulukları",
    domain_purchase_detail_privacy_title: "Varsayılan olarak gizli",
    domain_purchase_detail_public_whois_title: "Herkese açık WHOIS kaydı",
    domain_purchase_whois_public_notice:
      ".{{tld}} kayıt kuruluşu WHOIS gizliliğine izin vermiyor. Aster alan adını şirketin iletişim bilgileriyle kaydeder, bu nedenle kişisel bilgileriniz yayınlanmaz.",
    domain_purchase_detail_setup_title: "Sıfır kurulum",
    domain_purchase_detail_instant_title: "Saniyeler içinde hazır",
    domain_purchase_detail_ownership_title: "Tamamen sizin",
    encryption_banner_subtitle:
      "Aster postalarınızı şifreli olarak saklar, bu yüzden onları okuyamayız. Aster kullanıcıları arasındaki postalar da gönderilmeden önce cihazınızda şifrelenir.",
    folder_lock_locked: "Hassas klasörleri ek bir parolayla koruyun",
    free_plan_description:
      "Ücretli planlar daha fazla depolama alanı, daha fazla takma ad ve özel alan adları sunar.",
    free_plan_banner_title: "Ücretsiz plandasınız",
    import_manual_step_1:
      "E-postalarınızı mevcut sağlayıcınızdan MBOX, EML veya PST dosyaları olarak dışa aktarın",
    import_manual_step_2:
      "Gmail için Google Takeout kullanın. Outlook için PST veya MBOX olarak dışa aktarın",
    import_manual_step_3:
      'Yukarıdan sağlayıcınızı seçin ve dosyalarınızı yüklemek için "Manuel" düğmesine tıklayın',
    import_manual_step_4:
      "E-postalarınız depolanmadan önce cihazınızda şifrelenir",
    import_oauth_description:
      "Arşivlenmiş ve gönderilmiş iletiler ile etiketler dahil tüm postalarını içe aktarmak için bir hesap bağlayın. Gmail bir uygulama parolasıyla, Outlook ise hesabınızda oturum açarak bağlanır. Büyük posta kutularının içe aktarılması birkaç gün sürebilir.",
    key_rotation_locked:
      "Otomatik şifreleme anahtarı döndürme için özel aralıklar belirleyin",
    no_encryption_key_description:
      "Şifreleme anahtarınız otomatik olarak oluşturulacaktır",
    payment_failed_warning:
      "Ödeme yönteminizden son tahsilat yapılamadı. Planınızı korumak için Ayarlar, Faturalandırma bölümünden güncelleyin. E-postanız etkilenmez.",
    prices_in_usd_note:
      "Fiyatlar USD olarak gösterilmektedir. Son tutar ödeme sırasında belirlenir.",
    prices_converted_note:
      "Fiyatlar ABD dolarından çevrilir ve yaklaşıktır. Dönüşüm ücreti dahil kesin tutarı ödeme adımında görürsünüz.",
    quiet_hours_locked: "Seçtiğiniz saatlerde bildirimleri sessize alın.",
    quiet_hours_schedule_description:
      "Sessiz saatlerin başlangıç ve bitiş zamanlarını ayarlayın",
    receipt_tracking_locked:
      "Makbuz e-postalarından satın alma ayrıntılarını otomatik çıkarın",
    referral_not_eligible_description: "Daha sonra tekrar deneyin.",
    referral_program_description:
      "Bir arkadaşınızı Aster Mail'e davet edin. Arkadaşınız hesabını kullanmaya başlayınca ikiniz de {{ amount }} ek depolama alanı kazanırsınız.",
    show_badges_in_signature_description:
      "Giden e-postalarda imza alanında rozetlerinizi gösterin.",
    show_message_size_description:
      "Gelen kutusu listesinde her e-postanın boyutunu göster",
    storage_addons_monthly_note:
      "Eklentiler her ay yenilenir ve planınızdan ayrı faturalandırılır. Kripto ile öderseniz, ne kadar süre için peşin ödeyeceğinizi siz seçersiniz.",
    storage_addons_yearly_note:
      "Eklentiler her yıl yenilenir ve planınızdan ayrı faturalandırılır. Kripto ile öderseniz ön ödeme süresini siz seçersiniz.",
    storage_addon_supernova_nudge:
      "1 TB'tan fazlasına ihtiyacınız varsa 5 TB depolama alanı içeren Supernova'yı değerlendirin.",
    storage_addon_add_size: "{{size}} ekle",
    storage_addon_usage_near:
      "Depolama alanınız neredeyse dolu. E-posta almaya devam etmek için alan ekleyin.",
    storage_addon_usage_full:
      "Depolama alanınız dolu. E-posta almaya devam etmek için alan ekleyin.",
    bill_addon_summary: "{size} ek depolama",
    bill_addon_pick_size: "Ne kadar ekleyeceğinizi seçin",
    storage_addons_description:
      "Daha fazla alan için hesabınıza şifreli depolama ekleyin.",
    storage_format_description:
      "Şifreli dosyalarınızın ve statik içeriğinizin nerede saklanacağını seçin.",
    storage_format_ipfs_confirm_description:
      "Uçtan uca şifreli IPFS'ye geçmek istediğinizden emin misiniz?",
    storage_purchase_coming_soon: "Depolama eklentileri yakında geliyor.",
    subscription_manager_locked:
      "Bülten aboneliklerini yönetin ve toplu abonelik iptali yapın",
    switch_billing_description:
      "Faturalandırma döngünüz hemen değişir. Bir sonraki faturanıza orantılı bir kredi veya ücret uygulanır.",
    switch_billing_savings:
      "Yıllık faturalandırmaya geçmek yılda {{amount}} tasarruf sağlar.",
    plan_change_confirm_title: "Plan değişikliğini onayla",
    plan_change_confirm_description:
      "{{plan}} planina gec. Mevcut planinizdaki kalan sure yeni plana aktarilir.",
    plan_change_confirm_switch_description:
      "{{plan}} planına geçin. Planınızın kullanılmayan süresi yeni planınıza kredi olarak eklenir.",
    plan_change_credit: "Mevcut plandan kredi",
    yearly_switch_description:
      "Planınız şimdi yıllık faturalandırmaya geçiyor. Bugün yıllık fiyatı, bu ayın kullanılmayan kısmı için verilen kredi düşülerek ödersiniz.",
    yearly_switch_credit: "Bu ayın kalanı için kredi",
    yearly_switch_discount_ends:
      "Mevcut indiriminiz yıllık faturalandırmaya geçmez, bu nedenle yukarıdaki tutara dahil değildir.",
    yearly_switch_preview_failed:
      "Bugün ödenecek tutar yüklenemedi. Bu pencereyi kapatıp yeniden deneyin.",
    plan_change_due_today: "Bugun odenecek",
    plan_change_preview_failed: "Fiyat dökümü yüklenemedi. Tekrar deneyin.",
    plan_change_confirm_button: "Onayla ve öde",
    plan_change_confirming: "Isleniyor...",
    promo_error_invalid:
      "Bu promosyon kodu geçerli değil. Kodu kontrol edip tekrar deneyin.",
    promo_error_expired:
      "Bu promosyon kodunun süresi doldu veya artık kullanılamıyor.",
    promo_error_not_for_plan: "Bu promosyon kodu bu plan için geçerli değil.",
    promo_error_not_for_plan_change:
      "Bu promosyon kodu plan değiştirirken kullanılamaz.",
    promo_error_discount_active:
      "Aboneliğinizde zaten bir indirim var, bu nedenle başka bir promosyon kodu ekleyemezsiniz.",
    promo_error_same_plan:
      "Zaten bu plandasınız. Promosyon kodları farklı bir plana geçtiğinizde geçerlidir.",
    promo_error_not_upgrade:
      "Promosyon kodları daha yüksek bir plana yükselttiğinizde geçerlidir.",
    promo_error_card_only:
      "Bu promosyon kodu yalnızca kartla ödemelerde geçerlidir.",
    promo_error_with_credits:
      "Aynı ödemede promosyon kodu ve hesap kredisini birlikte kullanamazsınız.",
    promo_error_not_for_addon: "Promosyon kodları eklentilerde kullanılamaz.",
    promo_error_generic:
      "Promosyon kodunuz kontrol edilemedi. Birazdan tekrar deneyin.",
    plan_change_discount_amount: "{{amount}} indirim",
    plan_change_discount_once: "Bu ödemede {{discount}}",
    plan_change_discount_forever: "Her ödemede {{discount}}",
    plan_change_discount_months: "{{count}} ay boyunca {{discount}}",
    plan_change_discount_months_one: "{{count}} ay boyunca {{discount}}",
    plan_change_discount_months_other: "{{count}} ay boyunca {{discount}}",
    plan_change_discount_label: "Promosyon kodu {{code}}",
    plan_change_price_before_discount: "İndirimsiz fiyat",
    plan_change_promo_applied:
      "{{code}} uygulandı. Bugün {{amount}} tasarruf ediyorsunuz.",
    plan_change_promo_remove: "Kaldır",
    use_credits_for_renewals_description:
      "Kredi bakiyenizi plan ve eklenti yenilemelerinize otomatik uygulayın. Bakiyeniz tam tutarı karşılamazsa, kalan tutar ödeme yönteminizden tahsil edilir.",
    vacation_reply_locked:
      "Tatil yanıtları, uzaktayken otomatik yanıt göndermenizi sağlar",
    trusted_devices: "Güvenilen cihazlar",
    trusted_devices_description:
      "Hesabınızla eşlediğiniz masaüstü ve mobil uygulamalar. Bir cihazın erişimini iptal etmek o cihazda oturumu kapatır ve yerel kasa anahtarını siler.",
    trusted_devices_empty: "Henüz eşleştirilmiş cihaz yok.",
    trusted_devices_revoke: "İptal et",
    trusted_devices_never: "Hiçbir zaman",
    trusted_devices_created: "Eşleştirildi",
    trusted_devices_last_seen: "Son görülme",
    trusted_devices_revoke_confirm: "{{ name }} cihazını iptal et?",
    trusted_devices_revoke_all: "Tümünü iptal et",
    trusted_devices_revoke_all_confirm:
      "Tüm güvenilen cihazlar iptal edilsin mi?",
    trusted_devices_revoked_all_toast: "Tüm cihazlar iptal edildi",
    bridge: "Bridge",
    bridge_description:
      "Aster’ı IMAP veya SMTP destekleyen her posta uygulamasına bağlayın",
    bridge_download_windows: "Windows için indir",
    bridge_download_msi: "MSI",
    bridge_app_name: "Aster Bridge",
    bridge_windows_name: "Windows",
    bridge_windows_desc:
      "Yükleyiciyi indirin ve Aster Bridge’i Windows bilgisayarınızda çalıştırın.",
    bridge_linux_name: "Linux",
    bridge_linux_desc:
      "Tüm büyük dağıtımlar için AppImage, .deb ve .rpm paketleri mevcut.",
    bridge_linux_cta: "AppImage indir",
    bridge_linux_deb_link: ".deb",
    bridge_linux_rpm_link: ".rpm",
    bridge_linux_pacman_link: "Arch Linux",
    bridge_linux_appimage_arm64_link: "AppImage",
    bridge_linux_deb_arm64_link: ".deb",
    bridge_linux_rpm_arm64_link: ".rpm",
    bridge_other_formats: "Diğer biçimler",
    bridge_arch_x64: "x86-64",
    bridge_arch_arm64: "ARM64",
    bridge_format_msi_desc: "Grup ilkesiyle yönetilen kurulumlar için",
    bridge_format_appimage_desc: "Çoğu dağıtımda çalışır",
    bridge_format_deb_desc: "Debian, Ubuntu ve türevleri",
    bridge_format_rpm_desc: "Fedora, RHEL ve openSUSE",
    bridge_format_pacman_desc: "Arch Linux ve türevleri",
    bridge_download_started: "İndirme başladı",
    bridge_download_failed: "İndirme başlamadı. Yeniden deneyin.",
    bridge_support_help_desc:
      "Kurulum kılavuzları ve sık sorulan soruların yanıtları",
    bridge_support_discord_desc: "Ekibe ve Aster kullanan diğer kişilere sorun",
    bridge_support_reddit_desc: "Duyuruları takip edin ve tartışmalara katılın",
    bridge_support_github_desc: "Kaynak kodu inceleyin ve sorun bildirin",
    bridge_all_platforms: "Tüm platformlar",
    bridge_upgrade_headline:
      "{{ plan }} ile favori e-posta uygulamanızı kullanın",
    bridge_upgrade_benefit_clients:
      "Ayrıca neredeyse diğer tüm e-posta uygulamaları. IMAP ve SMTP destekliyorsa Aster Bridge ile çalışır.",
    bridge_upgrade_benefit_local:
      "Yerel olarak çalışır, böylece postanız şifreli kalır",
    bridge_upgrade_benefit_platforms:
      "Windows, macOS ve Linux'ta kullanılabilir",
    bridge_upgrade_benefit_cli: "Sunucular için komut satırı sürümü içerir",
    bridge_cli_download_windows: "Windows arşivini indir",
    bridge_cli_download_macos: "macOS arşivini indir",
    bridge_cli_download_linux: "Linux arşivini indir",
    bridge_cli_install_hint:
      "Platformunuza uygun arşivi indirin, ayıklayın ve ikili dosyayı PATH dizininize taşıyın.",
    bridge_cli_install_hint_windows:
      "Arşivi indirin, ayıklayın ve klasörü PATH değişkeninize ekleyin.",
    bridge_cli_copy_command: "Kurulum komutlarını kopyala",
    bridge_cli_shell_powershell: "PowerShell",
    bridge_cli_shell_terminal: "Terminal",
    bridge_upgrade_summary:
      "Aster Bridge, Star ve daha üst tüm planlara dahildir.",
    bridge_cli_docs_link: "Komut satırı kılavuzunu okuyun",
    bridge_cli_name: "Komut satırı",
    bridge_cli_desc:
      "Aynı sunucuları pencere olmadan, bir sunucuda veya SSH üzerinden çalıştırır.",
    bridge_cli_windows_link: "Windows",
    bridge_cli_macos_link: "macOS",
    bridge_cli_linux_link: "Linux (x86-64)",
    bridge_cli_linux_arm64_link: "Linux (ARM64)",
    bridge_macos_name: "macOS",
    bridge_macos_desc:
      "Apple silicon ve Intel Mac bilgisayarlar için evrensel DMG dosyasını indirin.",
    bridge_macos_cta: "macOS için indir",
    bridge_coming_soon: "Yakında",
    bridge_info_link: "Daha fazla bilgi",
    bridge_popover_description:
      "Bilgisayarınızda çalışan hafif bir uygulama. E-postalarınızın şifresini yerel olarak çözer ve standart IMAP ile SMTP üzerinden sunar, böylece herhangi bir e-posta istemcisi bağlanabilir.",
    bridge_installations: "Bağlı kurulumlar",
    bridge_installations_description:
      "Her giriş, hesabınızla eşleştirilmiş bir Bridge uygulamasıdır. İptal edilmesi, bu kurulumu kullanan tüm posta istemcilerinin bağlantısını keser.",
    bridge_installations_empty: "Bağlı Bridge kurulumu yok.",
    bridge_revoke_title: "Kurulum iptal edilsin mi?",
    bridge_revoke_message:
      "Bu, {{ name }} ve onu kullanan tüm posta istemcilerinin bağlantısını keser. Bridge'i yeniden eşleştirerek yeniden bağlanabilirsiniz.",
    bridge_revoke_all_message:
      "Bu, tüm Bridge kurulumlarının ve bunları kullanan posta istemcilerinin bağlantısını keser.",
    bridge_active_now: "Şu an aktif",
    bridge_support_title: "Yardıma mı ihtiyacınız var?",
    bridge_support_description:
      "Posta istemcinizle Aster Bridge kurulumu için yardım alın.",
    bridge_support_help: "Yardım merkezi",
    bridge_support_discord: "Discord topluluğu",
    bridge_support_x: "X'te takip edin",
    bridge_support_github: "GitHub",
    bridge_support_reddit: "Reddit",
    desktop_bridge_title: "Masaüstü posta istemcisi",
    desktop_bridge_description_short:
      "Bilgisayarınız için Aster Bridge'i indirin.",
    desktop_bridge_description:
      "Thunderbird, Apple Mail, Outlook veya herhangi bir IMAP/JMAP istemcisiyle Aster'i kullanın. Aster Bridge bilgisayarınızda çalışır, e-postalarınızın şifresini orada çözer ve bunları e-posta istemcinize iletir.",
    desktop_bridge_set_up: "{{ client }} kur",
    desktop_bridge_install_hint:
      "Aster Bridge'in yüklü ve çalışıyor olması gerekir. Ayarlar > İçe ve dışa aktarma > Bridge bölümünden indirin.",
    desktop_bridge_not_opened:
      "Aster Bridge açılmadı. Yüklü ve çalışır durumda olduğundan emin olun ya da Ayarlar > İçe ve dışa aktarma > Bridge bölümünden indirin.",
    desktop_bridge_opening: "Aster Bridge açılıyor...",
    desktop_bridge_upgrade_title: "Favori posta istemcinizi kullanın",
    desktop_bridge_upgrade_description:
      "Apple Mail, Thunderbird veya Outlook'u Aster Bridge ile Aster'e bağlayın. Star ve üzeri planlarda kullanılabilir.",
    desktop_bridge_upgrade_cta: "Star'a yükseltin",
    security_keys: "Güvenlik anahtarları",
    security_keys_description:
      "Oturum açmak için donanım güvenlik anahtarları veya şifre anahtarları kullanın",
    add_security_key: "Güvenlik anahtarı ekle",
    no_security_keys: "Kayıtlı güvenlik anahtarı yok",
    security_keys_desktop_note:
      "Güvenlik anahtarlarını app.astermail.org adresindeki Aster web uygulamasında ekleyebilirsiniz. Burada mevcut anahtarları görüntüleyip kaldırabilirsiniz.",
    passkeys_desktop_note:
      "Geçiş anahtarlarını app.astermail.org adresindeki Aster web uygulamasında ekleyebilirsiniz. Burada mevcut anahtarları görüntüleyip kaldırabilirsiniz.",
    passkeys_open_in_browser: "Tarayıcıda aç",
    app_lock_pin: "PIN ile uygulama kilidi",
    app_lock_pin_description:
      "Aster Mail'i bu tarayıcıda göstermeden önce PIN ister. Postanızı bu cihazı kullanan diğer kişilerden gizler, ancak burada depolanan verileri şifrelemez.",
    app_lock_choose_digits: "PIN uzunluğunu seçin",
    app_lock_digits_4: "4 basamak",
    app_lock_digits_6: "6 basamak",
    app_lock_digits_8: "8 basamak",
    app_lock_set_pin: "PIN ayarla",
    app_lock_confirm_pin: "PIN'i onayla",
    app_lock_pin_mismatch: "PIN'ler eşleşmiyor. Tekrar deneyin.",
    app_lock_enabled_toast: "Uygulama kilidi etkinleştirildi",
    app_lock_disabled_toast: "Uygulama kilidi devre dışı bırakıldı",
    app_lock_change_pin: "PIN'i değiştir",
    app_lock_enter_to_disable:
      "Kilidi devre dışı bırakmak için PIN'inizi girin",
    app_lock_enter_to_change: "Devam etmek için mevcut PIN'inizi girin",
    app_lock_wrong_pin: "Yanlış PIN",
    app_lock_locked_out_for:
      "Çok fazla deneme yapıldı. {{s}} sn içinde tekrar deneyin.",
    vanguard_title: "Aster Vanguard",
    vanguard_description:
      "Gazeteciler, aktivistler ve yüksek risk taşıyan hesaplar için gelişmiş koruma.",
    vanguard_info:
      "Aster Vanguard; gazeteciler, aktivistler, avukatlar ve daha yüksek risk altındaki herkes için ek koruma sağlar. PIN uygulama kilidi ve kilitleme modunu içerir.",
    vanguard_active: "Vanguard etkin",
    vanguard_learn_more: "Daha fazla bilgi",
    vanguard_enable: "Vanguard'ı Etkinleştir",
    vanguard_disable: "Vanguard'ı Devre Dışı Bırak",
    vanguard_requires_nova: "Nova planı veya üstü gereklidir",
    vanguard_upgrade_cta: "Nova'ya Yükselt",
    vanguard_what_you_get: "Neler elde edersiniz:",
    vanguard_feature_app_lock: "PIN ile uygulama kilidi",
    vanguard_feature_app_lock_desc:
      "Uzaklaştığınızda uygulamayı PIN ile kilitleyin",
    vanguard_feature_enhanced_monitoring: "Gelişmiş güvenlik izleme",
    vanguard_feature_enhanced_monitoring_desc: "Hesabınız için ek korumalar",
    vanguard_confirm_disable_title: "Aster Vanguard Devre Dışı Bırakılsın mı?",
    vanguard_confirm_disable_desc:
      "PIN uygulama kilidiniz kaldırılır ve diğer Vanguard korumaları kapanır. Vanguard’ı istediğiniz zaman yeniden açabilirsiniz.",
    vanguard_enabled_toast: "Aster Vanguard etkinleştirildi",
    vanguard_disabled_toast: "Aster Vanguard devre dışı bırakıldı",
    lockdown_title: "Kilitleme modu",
    lockdown_description:
      "Harici içeriği engeller, bildirim önizlemelerini gizler, gerçek zamanlı eşitlemeyi duraklatır ve bağlantıların açılmasını önler. Bağlantıları yine de kopyalayabilirsiniz.",
    lockdown_active: "Kilitleme modu etkin",
    lockdown_enable: "Kilitleme modunu aç",
    lockdown_disable: "Kilitleme modunu kapat",
    lockdown_enabled_toast: "Kilitleme modu açıldı",
    lockdown_disabled_toast: "Kilitleme modu kapatıldı",
    lockdown_confirm_disable_title: "Kilitleme modu kapatılsın mı?",
    lockdown_confirm_disable_desc:
      "Harici içerik, bağlantılar ve bildirim önizlemeleri yeniden çalışır. Kilitleme modunu istediğiniz zaman yeniden açabilirsiniz.",
    lockdown_notification_generic: "Yeni ileti",
    lockdown_content_blocked_note: "Kilitleme modu etkin",
    lockdown_link_warning_title: "Dış bağlantı açılıyor",
    lockdown_link_warning_body: "Bu işlem IP adresinizi şuna açar:",
    lockdown_info:
      "Kilitleme modu, okuduğunuz e-postaların diğer sunuculara bağlanmasını önler. Harici görseller, yazı tipleri ve stiller yüklenmez, bildirimler içerik göstermez ve gerçek zamanlı eşitleme duraklatılır. Bağlantılar açılmaz ama onları kopyalayabilirsiniz.",
    lockdown_badge: "Kilitleme",
    lockdown_must_disable_first:
      "Vanguard’ı kapatmak için önce kilitleme modunu kapatın.",
    security_key_registered: "Güvenlik anahtarı kaydedildi",
    security_key_removed: "Güvenlik anahtarı kaldırıldı",
    name_your_key: "Güvenlik anahtarınıza ad verin",
    key_name_placeholder: "örn. YubiKey 5, MacBook Touch ID",
    registered: "Kayıt tarihi",
    last_used: "Son kullanım",
    never_used: "Hiç kullanılmadı",
    remove_key: "Anahtarı kaldır",
    confirm_remove_key: "Bu güvenlik anahtarı kaldırılsın mı?",
    storage_format_ipfs_hint:
      "Özel IPFS, şifreli dosyalarınızı içerik özetine göre Aster'in kendi sunucularında saklar. Herkese açık IPFS ağına bağlı değildir ve dosyalarınızın şifresini yalnızca anahtarlarınız çözebilir.",
    trusted_2fa_title: "Güvenilen 2FA cihazları",
    trusted_2fa_description:
      "Güvenilen olarak işaretlediğiniz cihazlar 30 gün boyunca 2FA istemini atlar. Şifre değişikliği tüm güvenilen cihazları anında geçersiz kılar.",
    trusted_2fa_empty: "Güvenilen cihaz yok.",
    trusted_2fa_revoke: "İptal et",
    trusted_2fa_revoke_all: "Tüm güvenilen cihazları iptal et",
    trusted_2fa_revoke_confirm:
      "Bu cihaz bir sonraki oturum acisinda dogrulama kodu isteyecek.",
    trusted_2fa_revoke_all_confirm:
      "Tum guvenilir cihazlar bir sonraki oturum acisinda dogrulama kodu isteyecek.",
    trusted_2fa_revoked_toast: "Güvenilen cihaz iptal edildi",
    trusted_2fa_revoked_all_toast: "Tüm güvenilen cihazlar iptal edildi",
    trusted_2fa_last_used: "Son kullanım {{when}}",
    trusted_2fa_expires: "Süre sonu {{when}}",
    reading_and_conversations: "Okuma ve konuşmalar",
    composing_and_replies: "Yazma ve yanıtlar",
    conversation_order: "Konuşma sırası",
    conversation_order_description:
      "Bir konuşma iş parçacığındaki mesajların sırası",
    oldest_first: "En eski önce",
    newest_first: "En yeni önce",
    images_section_title: "Görseller",
    block_remote_images_label: "Uzak görselleri engelle",
    block_remote_images_description:
      "E-postaların harici sunucularda barındırılan görselleri yüklemesini engelle",
    remote_image_loading: "Uzak görsel yükleme",
    remote_image_loading_description:
      "E-postalarda uzak görsellerin ne zaman yükleneceğini kontrol et",
    remote_images_always: "Her zaman yükle",
    remote_images_ask: "Yüklemeden önce sor",
    remote_images_never: "Hiçbir zaman yükleme",
    image_cache_label: "Yüklenen görselleri bu cihazda sakla",
    image_cache_description:
      "Yüklediğiniz görselleri bu cihazda şifreli olarak saklar, böylece bir iletiyi yeniden açmak gönderene hiçbir şey göndermez.",
    image_prefetch_label: "Posta geldiğinde görselleri yükle",
    image_prefetch_description:
      "Yeni posta bu cihaza ulaşır ulaşmaz görselleri Aster üzerinden getirir, böylece gönderenler iletiyi ne zaman açtığınızı bilemez.",
    image_prefetch_unavailable:
      "Uzak görseller otomatik yüklendiğinde ve kayıtlı görseller açık olduğunda kullanılabilir.",
    image_cache_clear_label: "Kayıtlı görseller",
    image_cache_clear_description:
      "Bu cihazda kayıtlı tüm görselleri kaldırır.",
    image_cache_clear_button: "Temizle",
    image_cache_cleared: "Kayıtlı görseller temizlendi",
    tracking_protection_title: "İzleme koruması",
    tracking_protection_enabled: "İzleme korumasını etkinleştir",
    tracking_protection_enabled_description:
      "Gizliliğinizi korumak için e-postalara gömülü izleme öğelerini engelle",
    block_spy_pixels: "Gözetleme piksellerini engelle",
    block_spy_pixels_description:
      "Bir e-posta açtığınızda göndericilere haber veren görünmez izleme piksellerini engeller",
    block_tracking_links: "İzleme bağlantılarını temizle",
    block_tracking_links_description:
      "E-postalardaki bağlantılardan izleme parametrelerini kaldır",
    block_remote_fonts_label: "Uzak yazı tiplerini engelle",
    block_remote_fonts_description:
      "E-postaların harici sunuculardan yazı tipi yüklemesini engelle",
    block_remote_css_label: "Uzak CSS'yi engelle",
    trusted_image_domains_label: "Güvenilen görsel alan adları",
    trusted_image_domains_description:
      "Bu alan adlarından gelen doğrulanmış e-postalarda görseller otomatik olarak yüklenir.",
    trusted_image_domains_empty:
      "Güvendiğiniz alan adı yok. Eklemek için gizli görseller içeren bir e-posta açın.",
    trusted_image_domains_full:
      "En fazla {{max}} alan adına güvenebilirsiniz. Başka bir tane eklemek için Ayarlar'dan birini kaldırın.",
    trusted_image_domains_remove: "{{domain}} alan adını kaldır",
    block_remote_css_description:
      "E-postaların harici sunuculardan stil sayfası yüklemesini engelle",
    strip_exif_on_compose_label: "Görüntü meta verilerini kaldır",
    strip_exif_on_compose_description:
      "Konum ve cihaz bilgilerinizi korumak için görsellerdeki EXIF ve diğer meta verileri göndermeden önce kaldırın",
    error_reports_title: "Hata raporları",
    send_error_reports_label: "Hata raporları gönder",
    send_error_reports_description:
      "Bir şey başarısız olduğunda Aster Mail; hata kodunu, özelliğin adını, bulunduğunuz uygulama bölümünü, uygulama sürümünü ve platformunuzu içeren kısa bir rapor gönderir. Raporlar hiçbir zaman iletilerinizi, kişilerinizi, e-posta adreslerinizi veya parolalarınızı içermez.",
    account_protection_title: "Hesap koruması",
    account_protection_weak: "Zayıf",
    account_protection_fair: "Orta",
    account_protection_partial: "Kısmi",
    account_protection_strong: "Güçlü",
    account_protection_hint_weak:
      "Hesabınız risk altında. Şimdi daha fazla koruma seçeneği etkinleştirin.",
    account_protection_hint_fair:
      "Hesabınız daha fazla korumaya ihtiyaç duyuyor.",
    account_protection_hint_partial:
      "Daha güçlü koruma için daha fazla seçenek etkinleştirin.",
    account_protection_hint_strong: "Hesabınız iyi korunuyor.",
    account_security_percent_title: "Hesap güvenliğiniz %{{percent}}",
    account_security_review_subtitle:
      "Hesap güvenlik ayarlarınızı düzenli olarak gözden geçirin ve parolanızı güncelleyin.",
    account_security_dismiss: "Kapat",
    account_security_review_cta: "Güvenliği incele",
    account_security_dont_show_again: "Bir daha gösterme",
    account_security_hide_title: "Güvenlik puanı gizlensin mi?",
    account_security_hide_message:
      "Güvenlik puanı artık Güvenlik ayarlarınızda görünmez.",
    protection_breakdown_title: "Koruma detayları",
    protection_turned_on: "{{name}} açık.",
    security_center_recommended: "Önerilen işlemler",
    security_center_protected: "Korunuyor",
    security_center_all_clear: "Tüm korumalar açık.",
    security_center_met_of_total: "{{total}} korumadan {{met}} tanesi açık",
    security_center_account: "Hesabınız",
    security_center_protection_score: "Koruma puanı",
    security_center_encryption_title: "Uçtan uca şifreleme",
    security_center_encryption_detail:
      "Postanız, kişileriniz ve dosyalarınız Aster'a ulaşmadan önce cihazınızda şifrelenir.",
    security_center_identity_key: "Kimlik anahtarı",
    criterion_two_factor: "İki faktörlü kimlik doğrulama",
    criterion_recovery_email: "Doğrulanmış kurtarma e-postası",
    criterion_auto_lock: "Otomatik kilitleme",
    criterion_login_alerts: "Oturum açma uyarıları",
    criterion_forward_secrecy: "İleri gizlilik",
    action_recommended: "İşlem önerilir",
    two_step_verification_enabled_description:
      "Hesabınız, şifrenize ek olarak bir doğrulama kodu gerektiriyor.",
    two_step_verification_security_key_description:
      "Bir güvenlik anahtarı veya geçiş anahtarıyla açık. Her oturum açmayı şifrenize ek olarak anahtarınızla onaylarsınız.",
    two_step_verification_both_description:
      "Bir kimlik doğrulama uygulaması ve güvenlik anahtarıyla açık. Her oturum açmayı şifrenize ek olarak bir kod veya anahtarınızla onaylarsınız.",
    two_step_verification_recommendation:
      "Şifreniz çalınsa bile hesabınızı güvende tutmak için iki adımlı doğrulamayı açın.",
    no_passkeys_recommendation:
      "Cihazınızın biyometrisini veya PIN'ini kullanarak daha hızlı ve güvenli giriş için bir geçiş anahtarı ekleyin.",
    password_weak_recommendation:
      "Şifreniz daha güçlü olabilir. Daha uzun ve benzersiz bir şifreye geçmeyi düşünün.",
    login_alerts_off_recommendation:
      "Hesabınızda yeni bir cihazdan oturum açıldığında bildirim almak için oturum açma uyarılarını açın.",
    or_pay_with_card: "Veya kartla öde",
    cardholder_name_placeholder: "Ad Soyad",
    billing_postal_placeholder: "12345",
    card_declined_title: "Son kart ödemeniz tamamlanmadı",
    card_declined_insufficient_funds:
      "Hesapta yeterli bakiye olmadığı için bankanız ödemeyi reddetti. Başka bir kart deneyin veya aşağıdan kripto ile ödeyin.",
    card_declined_expired_card:
      "Kartınızın süresi doldu. Geçerli son kullanma tarihi olan bir kart kullanın veya aşağıdan kripto ile ödeyin.",
    card_declined_card_details:
      "Kart bilgilerinden biri eşleşmedi. Numarayı, son kullanma tarihini ve güvenlik kodunu kontrol edin veya aşağıdan kripto ile ödeyin.",
    card_declined_card_not_supported:
      "Bankanız bu ödemeyi desteklemiyor. Ön ödemeli kartların çoğu abonelik için kullanılamaz. Banka veya kredi kartı deneyin ya da aşağıdan kripto ile ödeyin.",
    card_declined_contact_bank:
      "Bankanız ödemeyi, nedenini bildirmeden reddetti. Bankanızla iletişime geçin veya aşağıdan kripto ile ödeyin.",
    card_declined_authentication_required:
      "Bankanız ödemeyi onaylamanızı istedi ancak ödeme onaylanmadı. Tekrar deneyin ve bankanız sorduğunda onaylayın ya da aşağıdan kripto ile ödeyin.",
    card_declined_try_again:
      "Bankanız ödemeyi o sırada işleyemedi. Birkaç dakika bekleyip tekrar deneyin ya da aşağıdan kripto ile ödeyin.",
    card_declined_limit_exceeded:
      "Ödeme kartınızın harcama limitini aştı. Bankanızdan limiti artırmasını isteyin, başka bir kart kullanın ya da aşağıdan kripto ile ödeyin.",
    checkout_decline_insufficient_funds:
      "Hesapta yeterli bakiye olmadığı için bankanız ödemeyi reddetti. Herhangi bir ücret alınmadı. Başka bir kart veya ödeme yöntemi deneyin.",
    checkout_decline_expired_card:
      "Bu kartın süresi doldu. Herhangi bir ücret alınmadı. Geçerli bir kart girin veya başka bir ödeme yöntemi seçin.",
    checkout_decline_card_details:
      "Bazı kart bilgileri bankanızdaki kayıtlarla eşleşmiyor. Kart numarasını, son kullanma tarihini, güvenlik kodunu ve posta kodunu kontrol edip tekrar deneyin.",
    checkout_decline_card_not_supported:
      "Bankanız bu kartın aboneliklerde kullanılmasına izin vermiyor ve birçok ön ödemeli kart desteklenmiyor. Herhangi bir ücret alınmadı. Banka veya kredi kartı ya da başka bir ödeme yöntemi deneyin.",
    checkout_decline_contact_bank:
      "Bankanız ödemeyi reddetti. Herhangi bir ücret alınmadı. Başka bir kart veya ödeme yöntemi deneyin ya da bankanızdan ödemeyi onaylamasını isteyip tekrar deneyin.",
    checkout_decline_try_again:
      "Bankanız ödemeyi şu anda işleyemedi. Herhangi bir ücret alınmadı. Biraz bekleyip tekrar deneyin.",
    checkout_decline_limit_exceeded:
      "Bu ödeme kartınızın harcama limitini aşıyor. Hiçbir ücret alınmadı. Bankanızdan limiti artırmasını isteyin ya da başka bir kart veya ödeme yöntemi deneyin.",
    checkout_decline_switch_card: "Bunun yerine kartla öde",
    checkout_decline_switch_wallet:
      "Bunun yerine Apple Pay veya Google Pay ile öde",
    checkout_decline_switch_cashapp: "Bunun yerine Cash App ile öde",
    checkout_decline_switch_crypto: "Bunun yerine kriptoyla öde",
    checkout_too_many_attempts:
      "Bankanız birkaç denemeyi reddetti, bu nedenle bu ödemede işlemler duraklatıldı. Herhangi bir ücret alınmadı. Ödeme penceresini kapatıp daha sonra tekrar deneyin veya kriptoyla ödeyin.",
    crypto_pay_button: "Kripto ile öde",
    crypto_summary_plan: "Plan",
    crypto_summary_addon: "Ek paket",
    crypto_summary_length: "Süre",
    crypto_modal_title: "Kripto ile öde",
    crypto_term_1mo: "1 ay",
    crypto_term_3mo: "3 ay",
    crypto_term_6mo: "6 ay",
    crypto_term_12mo: "1 yıl",
    crypto_term_24mo: "2 yıl",
    crypto_modal_price: "{{amount}}",
    crypto_modal_confirm: "Ödemeye devam et",
    crypto_price_unavailable:
      "Bu plan için kripto fiyatı mevcut değil. Destek ekibiyle iletişime geçin.",
    crypto_charged_in_usd: "USD olarak tahsil edilir.",
    crypto_native_continue: "Devam",
    crypto_native_choose_method: "Nasıl ödeyeceğinizi seçin",
    crypto_native_loading_coins: "Ödeme seçenekleri yükleniyor...",
    crypto_native_on_chain: "{{chain}} ağında",
    crypto_native_recommended: "Önerilen",
    crypto_native_resume_selected: "Seçili",
    crypto_native_status_underpaid: "Kısmen ödendi",
    crypto_native_what_happens: "Ödeme durumu",
    crypto_native_stripe_option: "Stablecoin ile öde",
    crypto_native_stripe_desc:
      "Ödeme sağlayıcımız üzerinden USDC ve diğer stablecoin'ler",
    crypto_native_too_many_open:
      "Çok fazla tamamlanmamış kripto faturanız var. Önce birini tamamlayın veya iptal edin.",
    crypto_native_daily_limit:
      "Bugün çok fazla kripto faturası oluşturdunuz. Daha sonra tekrar deneyin.",
    crypto_native_invoice_title: "{{coin}} ile öde",
    crypto_native_awaiting_body:
      "Aşağıdaki adrese tam tutarı gönderin. Bu sayfa otomatik olarak güncellenecek.",
    crypto_native_received_title: "Ödeme alındı",
    crypto_native_received_body:
      "Tutarın tamamı alındı ve işleniyor. Başka bir ödeme yapmanıza gerek yok.",
    crypto_native_send_exactly: "Tam olarak gönderin",
    crypto_native_send_remaining: "Kalan tutarı gönderin",
    crypto_native_to_address: "Bu adrese",
    crypto_native_open_wallet: "Cüzdanda aç",
    crypto_native_status_processing: "İşleniyor",
    crypto_native_hint_processing:
      "Bu ödeme işleniyor. Bu sayfa kendi kendine güncellenir, yapmanız gereken bir şey yok.",
    crypto_native_copy_invoice_ref: "Fatura referansını kopyala",
    crypto_native_no_wallet_handler:
      "Hiçbir cüzdan uygulaması açılmadı. Adresi kopyalayıp cüzdanınıza yapıştırın.",
    crypto_native_copied: "Panoya kopyalandı",
    crypto_native_network_warning:
      "Yalnızca {{chain}} ağı üzerinden {{coin}} gönderin. Başka bir varlık göndermek veya başka bir ağ kullanmak fonların kaybına yol açar.",
    crypto_native_usd_value_label: "Ödenecek tutar",
    crypto_native_usd_total_label: "Fatura toplamı",
    crypto_native_rate_locked: "Kurunuz bu fatura sona erene kadar sabitlendi.",
    crypto_native_expires_in: "{{time}} içinde sona eriyor",
    crypto_native_status_awaiting: "Ödeme bekleniyor",
    crypto_native_status_detected: "Ödeme algılandı",
    crypto_native_status_confirming: "Onaylanıyor ({{current}}/{{required}})",
    crypto_native_status_confirming_short: "Onaylanıyor",
    crypto_native_status_credited: "Ödeme alındı",
    crypto_native_underpaid_body:
      "{{expected}} {{coin}} tutarının {{received}} kadarını aldık. Bu faturayı tamamlamak için kalan {{remaining}} {{coin}} tutarını aynı adrese gönderin.",
    crypto_native_manual_review: "İnceleniyor",
    crypto_native_manual_review_body:
      "Ödemeniz manuel bir kontrol gerektiriyor. Ödemeyi kısa süre içinde hesabınıza yansıtacağız.",
    crypto_native_transaction: "İşlem",
    crypto_native_refund_notice:
      "Ödenmesi gereken tutardan fazlasını gönderirseniz fazla kısım ABD doları olarak Aster hesap bakiyenize eklenir.",
    crypto_native_cancel_invoice: "Bu faturayı iptal et",
    crypto_native_cancel_failed: "Bu fatura iptal edilemedi. Tekrar deneyin.",
    crypto_native_cancel_has_payment:
      "Bu fatura için zaten bir ödeme alındı, bu nedenle artık iptal edilemez.",
    crypto_native_paid_title: "Ödeme tamamlandı",
    crypto_native_paid_body: "Planınız artık etkin. Teşekkür ederiz.",
    crypto_native_paid_body_addon:
      "Depolama eklentiniz artık etkin. Teşekkür ederiz.",
    crypto_native_go_to_inbox: "Gelen kutusuna git",
    crypto_native_view_billing: "Faturalandırmaya dön",
    crypto_native_invoice_cancelled: "Fatura iptal edildi",
    crypto_native_expired_title: "Bu faturanın süresi doldu",
    crypto_native_expired_body:
      "Kurlar değişir, bu nedenle bu ödeme penceresi kapandı. Devam etmek için yeni bir ödeme başlatın.",
    crypto_native_cancelled_body:
      "Bu ödeme iptal edildi. Herhangi bir tahsilat yapılmadı. İstediğiniz zaman yeni bir ödeme başlatabilirsiniz.",
    crypto_native_start_new_payment: "Yeni ödeme başlat",
    crypto_native_check_now: "Şimdi kontrol et",
    crypto_native_checking: "Kontrol ediliyor",
    crypto_native_check_no_change:
      "Ödemenizi henüz görmedik ama izlemeye devam ediyoruz.",
    crypto_native_check_updated: "Ödeme durumu güncellendi: {{status}}",
    crypto_native_check_failed:
      "Ağa ulaşılamadı. Ödemeniz bundan etkilenmez. Birazdan tekrar deneyin.",
    crypto_native_last_checked: "Son kontrol {{time}}",
    crypto_native_copy_amount: "Tutarı kopyala",
    crypto_native_copy_address: "Adresi kopyala",
    crypto_native_verify_address:
      "Göndermeden önce cüzdan ekranınızdaki adresi burada gösterilenle karşılaştırın. Siparişiniz için yalnızca bu adres izlenir.",
    crypto_native_fee_headroom:
      "Cüzdanınız ağ ücretini girdiğiniz tutardan düşüyorsa, tutarın tamamı ulaşsın diye biraz fazlasını ekleyin.",
    crypto_native_network_only: "Yalnızca {{chain}} ağında {{coin}} gönderin",
    crypto_native_tip_unrecoverable:
      "Başka bir ağdan gönderilen fonlar kurtarılamaz.",
    crypto_native_tip_check_address:
      "Göndermeden önce cüzdanınızdaki adresi kontrol edin.",
    crypto_native_tip_fee:
      "Cüzdanınız ücreti tutardan düşüyorsa biraz fazla gönderin.",
    crypto_native_expired_do_not_send:
      "Bu faturadaki adrese gönderim yapmayın. Şimdi gönderilen fonların hesabınıza geçmesi için manuel inceleme gerekir.",
    crypto_native_not_found: "Bu faturayı bulamadık",
    crypto_native_unavailable: "Ödeme yüklenemedi",
    crypto_native_unavailable_body:
      "Sunucuya ulaşılamadı. Bağlantınızı kontrol edip tekrar deneyin. Ödemeniz etkilenmedi.",
    crypto_native_pending_banner: "Devam eden bir kripto ödemeniz var",
    crypto_native_pending_banner_action: "Ödemeye devam et",
    crypto_native_pending_banner_multi:
      "Devam eden {{count}} kripto ödemeniz var",
    crypto_native_back_hint:
      "Bu fatura hâlâ açık. Faturalandırma bölümünden istediğiniz zaman devam edebilirsiniz.",
    crypto_native_scan_hint: "Cüzdan uygulamanızla tarayın",
    crypto_native_scan_hint_address_only:
      "Cüzdan uygulamanızla tarayın, ardından {{amount}} tutarını elle girin",
    crypto_native_network_label: "Ağ",
    crypto_native_confirmations_label: "Onaylar",
    crypto_native_confirmations_value:
      "{{required}} onaydan {{current}} tanesi",
    crypto_native_received_label: "Şu ana kadar alınan",
    crypto_native_invoice_ref_label: "Fatura",
    crypto_native_paying_with_label: "Ödeme yöntemi",
    crypto_native_cancel_confirm_title: "Bu fatura iptal edilsin mi?",
    crypto_native_cancel_confirm_body:
      "Ödeme adresi artık izlenmez. İptal ettikten sonra bu adrese fon göndermeyin. İstediğiniz zaman yeni bir ödeme başlatabilirsiniz.",
    crypto_native_hint_awaiting:
      "İşleminiz için ağı otomatik olarak kontrol ediyoruz.",
    crypto_native_hint_detected:
      "İşleminiz ağa ulaştı ve bir bloğa eklenmeyi bekliyor.",
    crypto_native_hint_confirming:
      "Ağ onayları bekleniyor. Onaylar tamamlandığında planınız etkinleşir.",
    crypto_native_hint_confirming_addon:
      "Ağ onayları bekleniyor. Onaylar tamamlandığında depolama eklentiniz etkinleşir.",
    crypto_native_hint_credited: "Onaylandı. Planınız etkin.",
    crypto_native_hint_credited_addon: "Onaylandı. Depolama eklentiniz etkin.",
    crypto_native_time_remaining: "Kalan süre",
    crypto_native_expiring_soon:
      "5 dakikadan az kaldı. Ödemeniz ulaşmadan bu süre dolarsa güncel kurla yeni bir ödeme başlatabilirsiniz.",
    crypto_native_hint_underpaid:
      "Bu ödemeyi tamamlamak için yukarıda gösterilen kalan tutarı aynı adrese gönderin.",
    crypto_native_hint_manual_review:
      "Ekibimiz bu ödemeyi inceliyor. Sizin başka bir şey yapmanıza gerek yok.",
    crypto_native_connection_lost:
      "Bağlantı kesildi. Otomatik olarak yeniden deneniyor.",
    crypto_native_coins_unavailable: "Kripto ödeme seçenekleri yüklenemedi.",
    crypto_native_copy_tx_hash: "İşlem hash'ini kopyala",
    crypto_native_expiry_progress:
      "Bu faturanın süresi dolmadan önce kalan süre",
    crypto_native_confirmations_progress: "Ağ onayları",
    crypto_paid_until: "{{date}} tarihine kadar ödendi (kripto)",
    crypto_no_renew_notice: "Kripto ödemeleri otomatik olarak yenilenmez.",
    special_offer_crypto_one_payment:
      "%{{percent}} indirim yalnızca bu ödeme için geçerlidir. Sonraki kripto ödemeleri normal fiyattan alınır. İndirimi bir yıl boyunca almak için 12 ay seçin.",
    crypto_renew_link: "Kripto ile yenile",
    crypto_success_toast: "Kripto ödeme alındı. Planınız aktif.",
    crypto_cancelled_toast: "Kripto ödeme iptal edildi.",
    switch_billing_loss:
      "Aylık faturalamaya geçmek size yıllık {{amount}} daha fazlaya mal olur.",
    upgrade: "Yükselt",
    downgrade_scheduled: "Mevcut dönem sonunda düşürme planlandı",
    subscription_activated: "Abonelik etkinleştirildi.",
    addon_limit_one_active: "Bir seferde yalnızca bir eklenti aktif olabilir.",
    plan_f_tracker_protection: "İzleme koruması",
    plan_f_mail_rules: "{{value}} posta filtresi ve kuralı",
    plan_f_alias_avatars: "Özel takma ad ve alan adı avatarları",
    encrypted_storage_suffix: "şifreli depolama",
    email_aliases_suffix: "e-posta takma adı",
    custom_domains_suffix: "özel alan adı",
    attachments_suffix: "ek",
    mail_rules_suffix: "posta kuralı",
    f_e2ee: "Uçtan uca şifreleme",
    f_zero_knowledge: "Sıfır erişim mimarisi",
    f_tracker_protection_long: "İzleyici ve uzak görsel engelleme",
    f_auto_forward: "Otomatik yönlendirme ve tatil yanıtı",
    f_folder_lock: "Klasör kilitleme",
    usage_filters: "Özel filtreler",
    usage_custom_categories: "Özel kategoriler",
    upgrade_headroom_title: "Daha fazla {{resource}}",
    upgrade_headroom_subtitle:
      "{{plan}} planında {{max}} {{resource}} hakkınızın {{current}} tanesini kullanıyorsunuz. Limiti artırmak için yükseltin.",
    upgrade_modal_title: "Plan sınırınıza ulaştınız",
    plan_picker_limit_subtitle:
      "{{plan}} planında {{resource}} sınırına ulaştınız.",
    plan_picker_generic_subtitle: "Planınızın bir sınırına ulaştınız.",
    plan_picker_storage_subtitle:
      "Yer açana veya yükseltene kadar yeni postalar duraklatıldı.",
    plan_picker_family_link: "Aile planlarını gör",
    plan_picker_individual_link: "Bireysel planları gör",
    plan_required_for_aliases:
      "Daha fazla e-posta takma adı için {{plan}} planı gerekli",
    plan_required_for_domains:
      "Daha fazla özel alan adı için {{plan}} planı gerekli",
    plan_required_for_templates:
      "Daha fazla e-posta şablonu için {{plan}} planı gerekli",
    plan_required_for_signatures: "Daha fazla imza için {{plan}} planı gerekli",
    plan_required_for_filters:
      "Daha fazla özel filtre için {{plan}} planı gerekli",
    plan_required_for_categories:
      "Özel kategoriler için {{plan}} planı gerekli",
    plan_required_for_linked_accounts:
      "Daha fazla oturum açılmış hesap için {{plan}} planı gerekli",
    plan_required_for_synced_accounts:
      "Daha fazla eşitlenen hesap için {{plan}} planı gerekli",
    plan_required_for_send_only_accounts:
      "Daha fazla yalnızca gönderim hesabı için {{plan}} planı gerekli",
    plan_required_for_folders: "Daha fazla klasör için {{plan}} planı gerekli",
    plan_required_for_storage:
      "Daha fazla depolama alanı için {{plan}} planı gerekli",
    plan_required_for_advanced_aliases:
      "Gelişmiş takma ad ayarları için {{plan}} planı gerekli",
    plan_required_for_alias_photos:
      "Takma ad fotoğrafları için {{plan}} planı gerekli",
    plan_required_for_alias_rules:
      "Takma ad kuralları için {{plan}} planı gerekli",
    plan_required_for_external_relay:
      "Harici aktarma için {{plan}} planı gerekli",
    plan_required_for_auto_delete:
      "Spam ve çöp kutusunun otomatik temizlenmesi için {{plan}} planı gerekli",
    plan_required_for_auto_forwarding:
      "Otomatik iletme için {{plan}} planı gerekli",
    plan_required_for_catch_all:
      "Tümünü yakala adresleri için {{plan}} planı gerekli",
    plan_required_for_priority_support:
      "Öncelikli destek için {{plan}} planı gerekli",
    plan_required_for_quiet_hours: "Sessiz saatler için {{plan}} planı gerekli",
    plan_required_for_remove_branding:
      "Aster markasını kaldırmak için {{plan}} planı gerekli",
    plan_required_for_vacation_reply:
      "Tatil yanıtları için {{plan}} planı gerekli",
    plan_required_for_directories:
      "Takma ad dizinleri için {{plan}} planı gerekli",
    plan_required_for_contact_merge:
      "Yinelenen kişileri birleştirmek için {{plan}} planı gerekli",
    plan_required_for_key_rotation:
      "Özel anahtar döndürme için {{plan}} planı gerekli",
    plan_required_for_encrypted_export:
      "Şifreli dışa aktarma için {{plan}} planı gerekli",
    plan_required_for_mta_sts: "MTA-STS barındırma için {{plan}} planı gerekli",
    plan_required_for_locked_folders:
      "Parola korumalı klasörler için {{plan}} planı gerekli",
    plan_required_for_dedicated_support:
      "Özel destek için {{plan}} planı gerekli",
    plan_required_for_early_access: "Erken erişim için {{plan}} planı gerekli",
    plan_required_for_receipt_tracking:
      "Makbuz ve kargo takibi için {{plan}} planı gerekli",
    plan_required_for_primary_renames:
      "Birincil adresinizi değiştirmek için {{plan}} planı gerekli",
    plan_required_for_display_address:
      "Görünen adres seçmek için {{plan}} planı gerekir",
    plan_required_for_sender_pinning:
      "Gönderen sabitleme için {{plan}} planı gerekli",
    plan_required_for_reverse_contacts:
      "Daha fazla ters kişi için {{plan}} planı gerekli",
    upgrade_modal_description_specific:
      "{{plan}} planındaki {{resource}} sınırına ulaştınız. Daha fazlası için yükseltin.",
    upgrade_modal_description_generic:
      "Mevcut planınızdaki bir sınıra ulaştınız. Daha fazlası için yükseltin.",
    upgrade_generic_resource: "Plan sınırı",
    upgrade_perk_storage: "Yıllarca posta için daha fazla depolama",
    upgrade_perk_aliases: "Daha fazla takma ad ve özel alan adı",
    upgrade_perk_domains: "Gelişmiş filtreler, imzalar ve şablonlar",
    upgrade_perk_features:
      "Tatil yanıtları, zamanlanmış gönderim ve daha fazlası",
    upgrade_view_plans: "Planları görüntüle",
    upgrade_buy_storage: "Depolama satın al",
    upgrade_inline_card_title: "Plan sınırınıza ulaştınız",
    upgrade_inline_card_description:
      "Yer açmak için planınızı yükseltin veya bazı öğeleri kaldırın.",
    promo_then_reverts:
      "{{months}} ay sonra {{price}}{{interval}} olarak geri döner",
    promo_once_reverts:
      "Yalnızca {{period}} için geçerli, ardından {{price}}{{interval}} olarak geri döner",
    promo_forever: "Abonelik süresince uygulandı",
    discount_first_year: "İlk yıl",
    discount_first_month: "İlk ay",
    finish_plan_setup_title: "{{plan}} planınızın kurulumunu tamamlayın",
    finish_plan_setup_message:
      "Ödeme yapmadan önce ödeme sayfasını kapattınız. Kurulumu tamamlayana kadar hesabınız ücretsiz planda kalır.",
    finish_plan_setup_action: "Kurulumu tamamla",
    yearly_switch_title: "Yıllık plana geçin ve yılda {{amount}} tasarruf edin",
    yearly_switch_body:
      "Şu anda ayda {{monthly}} ödüyorsunuz. Yıllık planda bu ayda {{yearly_monthly}} eder ve bir sonraki faturanız halihazırda ödediğiniz süreye göre düzeltilir.",
    yearly_switch_action: "Yıllık plana geç",
    win_back_offer_title: "{{discount}} indiriminiz sizi bekliyor",
    win_back_offer_expires_today: "Kullanmak için son gün bugün.",
    win_back_offer_expires_tomorrow: "Yarın sona eriyor.",
    win_back_offer_expires_in: "{{days}} gün sonra sona eriyor.",
    win_back_offer_auto_applied:
      "İndirim zaten hesabınızda, bu yüzden ödemede sizin için uygulanır. Kod {{code}}.",
    win_back_offer_action: "Plan seçin",
    payment_processing_delayed:
      "Ödemeniz işleniyor. Etkinleşmesi biraz zaman alabilir.",
    card_number: "Kart numarası",
    card_expiry: "Son kullanma tarihi",
    card_cvc: "Güvenlik kodu",
    cardholder_name: "Kart üzerindeki ad",
    billing_postal: "Posta kodu",
    checkout_method_card: "Kart",
    checkout_method_wallet: "Apple / Google Pay",
    checkout_method_sepa: "SEPA",
    checkout_method_cashapp: "Cash App",
    checkout_method_crypto: "Kripto",
    crypto_pay_now: "Kripto ile öde",
    crypto_select_term:
      "Bir dönem seçin. USDC olarak tek seferlik ücretlendirilirsiniz ve planınız dönem sonuna kadar etkin kalır. Otomatik olarak yenilenmez.",
    cashapp_redirect_notice:
      "Bu ödemeyi onaylamak için Cash App'e yönlendirileceksiniz. Onayladıktan sonra işlemi tamamlamak için buraya dönün.",
    checkout_card_number: "Kart numarası",
    checkout_card_expiry: "Son kullanma tarihi",
    checkout_card_cvc: "CVC",
    checkout_cardholder_name: "Kart sahibinin adı",
    checkout_iban: "IBAN",
    checkout_billing_email: "Fatura e-postası",
    checkout_billing_postal: "Posta kodu",
    checkout_pay_now: "Şimdi öde",
    credit_type_install_android: "Android kurulumu",
    credit_type_install_desktop: "Masaüstü kurulumu",
    credit_type_install_ios: "iOS kurulumu",
    credit_type_refunded: "İade edildi",
    credit_type_spent: "Harcandı",
    credit_type_clawback: "Geri alım",
    credit_type_admin_removal: "Kaldırma",
    credit_type_crypto_overpayment: "Fazla ödeme",
    credit_type_crypto_overpayment_reversal: "Fazla ödeme iadesi",
    credit_type_prepaid_switch_residual: "Plan değişikliği",
    credit_type_prepaid_switch_residual_reversal: "Plan değişikliği iptali",
    academic_discount_title: "Öğrenci ve gazeteci indirimi",
    academic_discount_description:
      "Doğrulanmış öğrenciler ve gazeteciler için bireysel planlarda %30 indirim.",
    academic_intro:
      "Akademik e-posta adresinizi doğrulayarak Star, Nova ve Supernova planlarında geçerli kişisel %30 indirim kodunuzu alın.",
    academic_email_placeholder: "siz@universite.edu",
    academic_send_verification: "Doğrulama gönder",
    academic_sending: "Gönderiliyor...",
    academic_verification_sent:
      "Doğrulama e-postası gönderildi. Akademik gelen kutunuzu kontrol edin.",
    academic_pending_title: "Doğrulama bekleniyor",
    academic_pending_description:
      "Akademik e-postanıza bir doğrulama bağlantısı gönderdik. Bağlantı 24 saat içinde geçersiz olur.",
    academic_resend: "E-postayı yeniden gönder",
    academic_resend_cooldown: "{{ seconds }} sn sonra yeniden gönder",
    academic_code_ready_title: "İndirim kodunuz",
    academic_use_at_checkout:
      "Kod ödeme sırasında otomatik olarak uygulanır. Kodu elle de girebilirsiniz.",
    academic_terms:
      "Bireysel planlarda 12 ay boyunca %30 indirim. 90 gün içinde kullanın.",
    academic_verified_toast:
      "Akademik e-posta doğrulandı. İndirim kodunuz hazır.",
    academic_failed_toast:
      "E-postanız doğrulanamadı. Bağlantının süresi dolmuş olabilir. Yeni bir bağlantı isteyin.",
    academic_invalid_email:
      "Akademik bir e-posta adresi kullanın, örneğin .edu veya .ac.uk ile biten bir adres. Üniversiteniz başka bir alan adı kullanıyorsa destek ekibiyle iletişime geçin.",
    academic_email_in_use:
      "Bu akademik e-posta zaten bir indirim için kullanılıyor.",
    academic_request_failed:
      "Doğrulama e-postası gönderilemedi. Tekrar deneyin.",
    academic_copy_failed: "Kod kopyalanamadı.",
    academic_captcha_required: "Captcha doğrulamasını tamamlayın.",
    academic_captcha_unavailable:
      "Aster Mail şu anda isteğinizi doğrulayamıyor. Daha sonra tekrar deneyin veya indirimi web üzerinden isteyin.",
    academic_too_many_attempts:
      "Çok fazla doğrulama isteği gönderdiniz. Daha sonra tekrar deneyin.",
    academic_no_pending_request:
      "Doğrulama isteğiniz artık beklemede değil. Akademik e-posta adresinizi tekrar girin.",
    academic_journalist_hint:
      "Gazeteci misiniz? Kodunuzu almak için basın kartınızla destek ekibine ulaşın.",
    refer_a_friend: "Arkadaşını davet et",
    referral_how_it_works: "Nasıl çalışır",
    referral_step_share:
      "Davet bağlantınızı arkadaşlarınızla, ailenizle veya iş arkadaşlarınızla paylaşın.",
    referral_step_signup: "Bağlantınızla hesap oluşturup kullanmaya başlarlar.",
    referral_step_earn:
      "İkiniz de {{ amount }} ek depolama alanı kazanırsınız, en fazla {{ max }}.",
    referral_rewards: "Ödüller",
    credits_title: "Krediler",
    credits_subtitle: "Farklı görevleri tamamlayarak Aster kredisi kazanın.",
    credits_balance_label: "Mevcut bakiye",
    credits_balance_note:
      "Kredi, ücretli planlardaki satın alma ve yenilemelere otomatik olarak uygulanır.",
    credits_shop_plans: "Planları incele",
    credit_task_refer_title: "Aster'e bir arkadaş davet edin",
    credit_task_refer_hint:
      "Arkadaşınız abone olduktan sonra yaptığı her ödemeden yüzde kazanın.",
    credit_task_refer_cta: "Davet Et",
    credit_task_ios_title: "iOS için Aster uygulamasını indirin",
    credit_task_ios_hint_coming: "Yakında",
    credit_task_earned: "Kazanıldı",
    send_referral_to_contacts: "Tüm kişilere e-posta gönder",
    referral_email_subject: "Aster Mail'i denemelisiniz",
    referral_email_body:
      "Merhaba,\n\nbir süredir Aster Mail kullanıyorum ve gerçekten memnunum. Postan yalnızca sende bulunan anahtarlarla şifrelenmiş olarak saklanıyor, yani servisi işletenler posta kutunu okuyamıyor.\n\nDenemek istersen davet bağlantım şu:\n\n{{ referral_link }}\n\nSen kullanmaya başlayınca ikimiz de {{ amount }} ek depolama alanı kazanıyoruz, yani sen de kazançlı çıkıyorsun.\n\nSevgiler",
    referral_no_contacts: "Kişi bulunamadı. Önce kişi ekleyin.",
    referral_loading_contacts: "Kişiler yükleniyor...",
    two_factor_auth_disabled: "İki faktörlü doğrulama devre dışı bırakıldı",
    feature_tracker_protection: "İzleme koruması",
    domain_pending_hint:
      "DNS kayıtlarınızı yapılandırmak ve alan adınızı doğrulamak için Kuruluma devam et'e tıklayın.",
    failed_to_load_allowlist: "İzin listeniz yüklenemedi. Tekrar deneyin.",
    failed_to_load_blocklist: "Engelleme listeniz yüklenemedi. Tekrar deneyin.",
    show_signature_separator: "İmza ayırıcı",
    show_signature_separator_description:
      "Giden e-postalarda imzanın üstüne '--' ayırıcı satır ekle.",
    show_aster_branding: "Aster Mail filigranı",
    show_aster_branding_description:
      "Giden e-postaların alt kısmında 'Aster Mail ile güvende' ifadesini gösterin.",
    show_aster_branding_free_note:
      "Filigranı kaldırmak için ücretli bir plana yükseltin.",
    spam_filter_enabled: "Spam Filtrelemeyi Aç",
    spam_filter_enabled_description:
      "Spam'i otomatik olarak algıla ve spam klasörüne filtrele. Spam'i manuel yönetmeyi tercih ediyorsanız kapatın.",
    spam_settings_load_failed:
      "Spam ayarlarınız yüklenmedi, bu nedenle bu değerler hesabınızla eşleşmeyebilir.",
    dev_mode_needs_unlock:
      "Geliştirici modunu değiştirmek için kasanızı kilidini açın.",
    translate_languages_keep_one: "Çeviri için en az bir dil bırakın.",
    spam_sensitivity_description:
      "Spam filtresinin şüpheli e-postaları yakalama agresifliğini kontrol edin.",
    auto_delete_spam_description:
      "Bundan daha eski spam e-postalar kalıcı olarak silinir.",
    connected_accounts_no_new_emails: "Senkronize edilecek yeni e-posta yok",
    sync_progress_count:
      "{{ total }} e-postadan {{ processed }} tanesi içe aktarıldı",
    sync_progress_preparing: "İçe aktarma hazırlanıyor...",
    sync_checking_new: "Yeni e-postalar denetleniyor…",
    sync_result_imported: "{{ count }} yeni e-posta içe aktarıldı",
    sync_result_imported_one: "{{ count }} yeni e-posta içe aktarıldı",
    sync_result_up_to_date: "Güncel. Yeni e-posta yok.",
    sync_stopped: "Senkronizasyon durduruldu",
    purging_progress:
      "İçe aktarılan e-postalar siliniyor… {{ total }} e-postadan {{ current }}",
    purging_simple: "İçe aktarılan e-postalar siliniyor…",
    disconnect_title: "Hesabın Bağlantısını Kes",
    disconnect_confirm:
      "Bu hesabın bağlantısı kesilsin mi? Bu hesaptan senkronize edilen e-postalar, silmeyi seçmediğiniz sürece gelen kutunuzda kalır.",
    disconnect_button: "Bağlantıyı Kes",
    disconnect_delete_messages_label: "İçe aktarılan mesajları da sil",
    disconnect_delete_messages_label_count:
      "İçe aktarılan {{ count }} e-postayı da sil",
    disconnect_delete_messages_label_count_one:
      "İçe aktarılan {{ count }} e-postayı da sil",
    disconnect_success: "Hesap bağlantısı kesildi",
    disconnect_deleted_success:
      "Hesap bağlantısı kesildi, {{ count }} e-posta silindi",
    disconnect_deleted_success_one:
      "Hesap bağlantısı kesildi, {{ count }} e-posta silindi",
    stop_sync_title: "Senkronizasyon durdurulsun mu?",
    stop_sync_description:
      "Senkronizasyon durdurulsun mu? Önceden içe aktarılmış e-postalar posta kutunuzda kalır.",
    connect_modal_title: "{{ provider }} uygulamasını Aster ile bağlayın",
    connect_modal_description:
      "Postanızı Aster'a aktarmak için {{ provider }} hesabınızda oturum açın. Aster sunucuları mesajlarınızı {{ provider }} üzerinden indirir ve kaydetmeden önce şifreler.",
    connect_modal_privacy_note:
      "Aster yalnızca gelen kutunuzu aktarmak için gereken posta erişimini ister ve mesajlarınızı asla taramaz ya da satmaz.",
    connect_provider_name_google: "Gmail",
    connect_provider_name_microsoft: "Outlook",
    connect_provider_name_yahoo: "Yahoo",
    connect_sign_in_google: "Google ile oturum açın",
    connect_sign_in_microsoft: "Microsoft ile oturum açın",
    connect_sign_in_yahoo: "Yahoo ile oturum açın",
    oauth_reason_provider_denied:
      "Diğer sağlayıcı bağlantıyı kabul etmedi. Tekrar bağlanmayı deneyin veya hesabı o sağlayıcıda kontrol edin.",
    oauth_reason_missing_code:
      "Sağlayıcı tarafında giriş tamamlanmadı. Tekrar deneyin.",
    oauth_reason_missing_state:
      "Bağlantı isteği doğrulanamadı. Baştan başlayıp tekrar deneyin.",
    oauth_reason_internal_error:
      "Sunucuda bir sorun oluştu. Birazdan tekrar deneyin.",
    oauth_reason_invalid_state:
      "Bağlantı oturumu artık geçerli değil. Tekrar bağlanmak için baştan başlayın.",
    oauth_reason_expired_state:
      "Bağlantı linkinin süresi doldu. Tekrar bağlanmak için baştan başlayın.",
    oauth_reason_invalid_provider:
      "Bu sağlayıcı tanınmıyor. Listeden desteklenen bir sağlayıcı seçin.",
    oauth_reason_provider_not_configured:
      "Bu sağlayıcı henüz Aster'de ayarlanmamış. Yardım için hello@aster.me ile iletişime geçin.",
    oauth_reason_token_exchange_failed:
      "Bağlantı tamamlanmadı. Tekrar deneyin. Diğer hesaplarınız değişmedi.",
    oauth_reason_encryption_error:
      "Bağlantı güvenli hale getirilemedi. Tekrar deneyin. Sorun devam ederse hello@aster.me ile iletişime geçin.",
    oauth_reason_account_creation_failed:
      "Bağlı hesabınızın kurulumu tamamlanamadı. Tekrar deneyin.",
    oauth_reason_email_not_found:
      "E-posta adresiniz sağlayıcıdan alınamadı. Tekrar deneyin; sorun sürerse elle IMAP seçeneğini kullanın.",
    oauth_reason_session_expired: "Oturum açma süresi doldu. Tekrar deneyin.",
    oauth_reason_wrong_account:
      "Bağlantı farklı bir Aster Mail hesabından başlatıldı. O hesapla oturum açıp tekrar deneyin.",
    oauth_reason_unknown: "Bir sorun oluştu. Tekrar deneyin.",
    oauth_setting_up_folders: "Klasörler ayarlanıyor...",
    oauth_folders_ready: "Klasörler senkronize edildi",
    oauth_folders_error:
      "Klasörlerinizin kurulumu tamamlanamadı. Tekrar deneyin.",
    oauth_folders_partial:
      "{{count}} klasör kurulmayı tamamlayamadı; geri kalanlar kullanıma hazır.",
    oauth_folders_partial_one:
      "{{count}} klasör kurulmayı tamamlayamadı; geri kalanlar kullanıma hazır.",
    import_stage_setting_up_folders: "Klasörler kuruluyor",
    import_stage_importing_emails: "E-postalar içe aktarılıyor",
    import_stage_cancel: "İptal",
    instructions_for_provider: "{{ provider }} için talimatlar",
    record_not_detected:
      "Bu DNS kaydı henüz bulunamadı. Değişikliklerin yayılması birkaç dakika sürebilir, bu nedenle kısa süre sonra yeniden kontrol edin.",
    error_tip_txt:
      "TXT kaydının tam olarak yukarıda gösterilen değeri içermesi gerekiyor. DNS değişikliklerinin yayılması birkaç dakika sürebilir.",
    error_tip_mx:
      "MX kaydının öncelik 10 ile yukarıda gösterilen posta sunucusuna işaret etmesi gerekiyor.",
    error_tip_spf:
      "Zaten bir SPF kaydı varsa onu yukarıdakiyle birleştirin. İki SPF kaydı birbirini geçersiz kılar.",
    error_tip_dkim:
      "İmzalama kaydı uzundur. Değerin tamamını kesmeden yapıştırdığınızdan emin olun.",
    error_tip_dmarc:
      "Bazı DNS sağlayıcıları alan adınızı kendi başlarına ekler. Yalnızca _dmarc, _dmarc.alanınız.com değil, doğru olandır.",
    verify_all_records: "Tüm Kayıtları Doğrula",
    need_help_link: "Yardıma mı ihtiyacınız var?",
    catch_all_enabled_toast: "Tümünü yakala açıldı",
    catch_all_disabled: "Tümünü yakala kapatıldı",
    rotate_dkim_key: "DKIM Anahtarını Döndür",
    rotate_dkim_description:
      "Yeni bir DKIM imzalama anahtarı oluşturun. Bu, kayıt kuruluşunuzda yayımlamanız gereken yeni bir ana bilgisayar adında yeni bir DNS kaydı oluşturur.",
    rotate_label: "Döndür",
    rotate_dkim_description_managed:
      "Yeni bir DKIM imzalama anahtarı oluşturun. Aster Mail DNS kaydını sizin için günceller.",
    rotate_dkim_confirm_title: "DKIM anahtarı döndürülsün mü?",
    rotate_dkim_confirm_managed:
      "Aster Mail, {{domain}} için yeni bir DKIM anahtarı oluşturur ve DNS kaydını sizin için günceller. Herhangi bir şeyi değiştirmeniz gerekmez.",
    rotate_dkim_confirm_manual:
      "Aster Mail, {{domain}} için yeni bir DKIM anahtarı oluşturur ve postalarınızı hemen bu anahtarla imzalar. Yeni TXT kaydını DNS sağlayıcınıza ekleyin. Kayıt yayımlanana kadar gönderdiğiniz postaların DKIM denetimleri başarısız olabilir.",
    dkim_rotated_auto_published:
      "DKIM anahtarı döndürüldü. Aster Mail DNS kaydını sizin için güncelledi.",
    dkim_rotated:
      "DKIM anahtarı döndürüldü. Aşağıdaki yeni DNS kaydını kayıt kuruluşunuza ekleyin.",
    dkim_rotated_warning_title: "Bunu yeni bir DNS kaydı olarak ekleyin",
    dkim_rotated_warning_body:
      "Döndürme seçiciyi değiştirir, bu nedenle aşağıdaki ana bilgisayar adı eski DKIM kaydınızdan farklıdır. Bu ana bilgisayarda yeni bir TXT kaydı oluşturun. Eski kaydı düzenlemeyin. Doğrulama başarılı olana kadar eski kaydı yerinde bırakın; ardından kaldırabilirsiniz.",
    view_dns_records: "DNS Kayıtlarını Görüntüle",
    delete_domain_title: "{{domain}} silinsin mi?",
    delete_domain_warning:
      "Bu alan adındaki her adres, siz kaldırır kaldırmaz posta almayı durdurur. Bu işlemi geri alamazsınız.",
    delete_domain_cooldown:
      "Bu alan adını sildikten sonra 30 gün boyunca tekrar ekleyemezsiniz.",
    provider_cf_login: "Cloudflare yönetim paneline giriş yapın",
    provider_cf_select_domain:
      "Alan adınızı seçin, ardından DNS > Kayıtlar'a gidin",
    provider_cf_add_record:
      "Kayıt Ekle'ye tıklayın, TXT seçin ve aşağıdaki değerleri yapıştırın",
    provider_cf_save: "Kaydet'e tıklayın",
    provider_cf_add_mx:
      "Kayıt Ekle'ye tıklayın, MX seçin, önceliği ayarlayın ve aşağıdaki değerleri yapıştırın",
    provider_cf_add_txt_record:
      "Kayıt Ekle'ye tıklayın, TXT seçin ve aşağıdaki değerleri yapıştırın",
    provider_gd_login: "GoDaddy hesabınıza giriş yapın",
    provider_gd_manage_dns: "Ürünlerim > alan adınız > DNS > Yönet'e gidin",
    provider_gd_add_record:
      "Ekle'ye tıklayın, TXT seçin ve aşağıdaki değerleri girin",
    provider_gd_save: "Kaydet'e tıklayın",
    provider_gd_add_mx:
      "Ekle'ye tıklayın, MX seçin, önceliği ayarlayın ve aşağıdaki değerleri girin",
    provider_gd_add_txt:
      "Ekle'ye tıklayın, TXT seçin ve aşağıdaki değerleri girin",
    provider_nc_login: "Namecheap hesabınıza giriş yapın",
    provider_nc_advanced_dns:
      "Alan Adı Listesi > alan adınız > Gelişmiş DNS'e gidin",
    provider_nc_add_record:
      "Yeni Kayıt Ekle'ye tıklayın, TXT seçin ve aşağıdaki değerleri girin",
    provider_nc_save: "Tüm Değişiklikleri Kaydet'e tıklayın",
    provider_nc_add_mx:
      "Yeni Kayıt Ekle'ye tıklayın, MX seçin, önceliği ayarlayın ve aşağıdaki değerleri girin",
    provider_nc_add_txt:
      "Yeni Kayıt Ekle'ye tıklayın, TXT seçin ve aşağıdaki değerleri girin",
    vacation_reply_count_one: "{{count}} yanıt gönderildi",
    vacation_reply_count_other: "{{count}} yanıt gönderildi",
    vacation_reply_last: "Son: {{date}}",
    dev_unknown: "Bilinmeyen",
    dev_unavailable: "Kullanılamıyor",
    dev_unsupported: "Desteklenmiyor",
    dev_none_registered: "Kayıtlı yok",
    dev_unregistered: "Kayıtsız",
    dev_checking: "Kontrol ediliyor...",
    dev_none: "Hiçbiri",
    dev_less_than_one_hour: "< 1 saat",
    dev_loaded_ago: "{{time}} önce yüklendi",
    dev_active_count: "{{count}} aktif",
    dev_databases_count_one: "{{count}} veritabanı",
    dev_databases_count_other: "{{count}} veritabanı",
    dev_keys_count: "{{count}} anahtar",
    dev_keys_count_one: "{{count}} anahtar",
    dev_seconds_ago: "{{count}} sn önce",
    dev_minutes_ago: "{{count}} dk önce",
    dev_hours_ago: "{{count}} sa önce",
    dev_days_ago: "{{count}} gün önce",
    dev_encryption_label: "Şifreleme",
    dev_key_exchange_label: "Anahtar Değişimi",
    dev_signatures_label: "İmzalar",
    dev_password_kdf_label: "Şifre KDF",
    select_color: "{{name}} rengini seç",
    failed_create_import_job:
      "İçe aktarma başlatılamadı. Tekrar deneyin. Mevcut e-postalarınız güvende.",
    alias_local_part_placeholder: "takmaadım",
    username_placeholder: "kullanici@ornek.com",
    smtp_host_placeholder: "smtp.ornek.com",
    domain_placeholder: "ornek.com",
    ghost_aliases_title: "Hayalet Takma Adlar",
    ghost_aliases_this_month: "{{ count }} bu ay",
    ghost_aliases_usage_tip:
      "{{max}} hayalet takma addan {{current}} tanesi kullanıldı",
    ghost_aliases_description:
      "Hayalet Mod aracılığıyla oluşturulan tek kullanımlık takma adlar. Gerçek adresiniz gizli kalır.",
    ghost_aliases_empty:
      "Henüz hayalet takma ad yok. Bir tane oluşturmak için yazarken Hayalet Mod'u kullanın.",
    ghost_aliases_compose_cta: "Hayalet Mod ile Yaz",
    ghost_alias_active: "Aktif",
    ghost_alias_expires_in: "{{ days }} gün içinde süresi doluyor",
    ghost_alias_extend: "Uzat",
    ghost_alias_expire_now: "Süresini bitir",
    ghost_alias_expire_confirm_title: "Bu hayalet takma ad sona ersin mi?",
    ghost_alias_expire_confirm_message_named:
      "{{address}} adresinin süresi dolduktan sonra onu kurtaramazsınız. Ek süre {{date}} tarihine kadar devam eder.",
    delete_aliases_confirmation_count:
      "{{count}} takma ad silinsin mi? Bu işlem geri alınamaz.",
    delete_alias_confirmation_named:
      "{{address}} silinsin mi? Bu işlem geri alınamaz.",
    delete_address_confirmation_named:
      "{{address}} silinsin mi? Bu işlem geri alınamaz.",
    alias_directory_delete_title: "Dizini sil",
    alias_directory_delete_message:
      "{{address}} dizini silinsin mi? Bu kalıptaki yeni adreslere gelen postalar artık ulaşmaz. Bu dizinin daha önce oluşturduğu takma adlar çalışmaya devam eder.",
    ghost_alias_expire_confirm_message:
      "Bu takma adın süresi dolduktan sonra onu kurtaramazsınız. Ek süre {{date}} tarihine kadar devam eder.",
    ghost_alias_max_extension_toast:
      "Bu hayalet takma ad zaten 90 günlük azami ömrüne ulaştı ve daha fazla uzatılamaz.",
    ghost_alias_expired_grace: "Süresi doldu (tolerans süresi)",
    ghost_alias_grace_until: "{{ date }} tarihine kadar tolerans süresi",
    external_accounts_tab: "Harici Hesaplar",
    blocked_tab: "Engellenenler",
    allowlist_tab: "İzin Listesi",
    auto_forward_tab_label: "Otomatik Yönlendirme",
    vacation_reply_tab_label: "Tatil Yanıtı",
    per_two_years: "/2 yıl",
    browser_on_os: "{{ browser }} - {{ os }}",
    n_skipped: "{{ count }} atlandı",
    sync_5_min: "5 dk",
    sync_15_min: "15 dk",
    sync_30_min: "30 dk",
    sync_1_hour: "1 saat",
    sync_2_hours: "2 saat",
    sync_6_hours: "6 saat",
    n_minutes: "{{ count }} dakika",
    email_label: "E-posta:",
    time_format_12h: "12 saatlik (1:30 ÖS)",
    time_format_24h: "24 saatlik (13:30)",
    vacation_n_replies_sent: "{{count}} yanıt gönderildi",
    vacation_one_reply_sent: "1 yanıt gönderildi",
    status_active: "Aktif",
    status_verifying: "Doğrulanıyor",
    status_dns_pending: "DNS Beklemede",
    status_suspended: "Askıya Alındı",
    key_source_wkd: "Web Anahtar Dizini",
    key_source_keyserver: "Herkese Açık Anahtar Sunucusu",
    key_source_autocrypt: "Autocrypt",
    key_source_dane: "DANE",
    key_source_cached: "Önbellekten",
    key_source_unknown: "Bilinmeyen",
    key_source_aster: "Aster Mail",
    invoice_status_disputed: "İtiraz edildi",
    invoice_status_draft: "Taslak",
    invoice_status_failed: "Başarısız",
    invoice_status_open: "Açık",
    invoice_status_paid: "Ödendi",
    invoice_status_pending: "Beklemede",
    invoice_status_refunded: "İade edildi",
    invoice_status_reversed: "Geri alındı",
    invoice_status_uncollectible: "Tahsil edilemez",
    invoice_status_void: "Geçersiz",
    invoice_status_voided: "Geçersiz kılındı",
    pdf: "PDF",
    import_status_completed: "Tamamlandı",
    import_status_failed: "Başarısız",
    import_status_processing: "İşleniyor",
    import_status_pending: "Beklemede",
    import_status_cancelled: "İptal edildi",
    import_delete_confirm_title: "Bu içe aktarma silinsin mi?",
    import_delete_confirm_description:
      "Bu işlem, bu içe aktarma işinin getirdiği tüm e-postaları siler. Bunları daha sonra hiçbiri atlanmadan yeniden içe aktarabilirsiniz. Bu işlem geri alınamaz.",
    import_source_gmail: "Gmail",
    import_source_outlook: "Outlook",
    import_source_mbox: "MBOX",
    import_source_pst: "PST",
    import_source_csv: "CSV",
    import_source_eml: "EML",
    navigation_panel: "Gezinti Paneli",
    sidebar_width: "Kenar Çubuğu Genişliği",
    sidebar_width_description: "Gezinti kenar çubuğunun genişliğini ayarlayın.",
    import_folder_prep_status:
      "Klasörler hazırlanıyor... ({{ done }}/{{ total }})",
    export: "Dışa Aktar",
    export_title: "E-postaları dışa aktar",
    export_description:
      "Posta kutunuzu standart bir MBOX dosyası veya ayrı .EML mesajlarından oluşan bir klasör olarak indirin.",
    export_start_button: "Dışa aktarmayı başlat",
    export_step_reauth_title: "Parolanızı onaylayın",
    export_reauth_prompt:
      "Verilerinizi dışa aktarmak için hesap parolanızı girin.",
    export_reauth_submit: "Yetkilendir",
    export_reauth_failed: "Parola yanlış. Tekrar deneyin.",
    export_step_verify_title: "Kimliğinizi doğrulayın",
    export_verify_description:
      "Dışa aktarmayı hazırlamak için hesap parolanızı onaylayın.",
    export_verify_submit: "Doğrula",
    export_security_section_title: "Doğrulama gerekli",
    export_security_password_row_title: "Hesap şifresi ve 2FA",
    export_security_password_row_body:
      "Her dışa aktarmadan önce şifrenizi ve 2FA açıksa kimlik doğrulayıcı kodunuzu onaylarsınız.",
    export_security_vault_row_title: "Bu cihazda parola denetimi",
    export_security_vault_row_body:
      "Aster Mail, postanızın şifresini dışa aktarma için çözmeden önce parolanızı bu cihazda denetler.",
    export_security_vault_row_help:
      "Bu denetim yalnızca bu cihazda yapılır. Oturum açarken kullandığınız parolayı kullanır. Bu parola, buradaki şifreleme anahtarlarınızın kilidini de açar.",
    export_security_required_badge: "Gerekli",
    export_security_password_required_tip:
      "Bu adımı atlayamazsınız. Her dışa aktarmada parolanız, 2FA açıksa kimlik doğrulayıcı kodunuz da istenir.",
    export_security_vault_required_tip:
      "Bu kontrolü atlayamazsınız. Parolanız bu cihazda eşleşene kadar dışa aktarma kilitli kalır.",
    domain_empty_address_prefix: "siz",
    plan_features_see_other_plans: "Diğer planların özelliklerini görün",
    export_warning_title: "Devam etmeden önce",
    export_warning_body:
      "Dışa aktarılan dosya mesajlarınızı şifresiz biçimde içerir. Bulut senkronizasyonu (OneDrive, iCloud, Dropbox) dahil bu bilgisayardaki dosyaları okuyan her şey onu okuyabilir. Dosyayı senkronize edilmeyen bir konuma kaydedin.",
    export_warning_confirm: "Anlıyorum, devam et",
    export_step_scope_title: "Ne dışa aktarılacak",
    export_scope_mail_title: "Posta",
    export_scope_mail_body:
      "Tüm mesajlarınız ve ekleriniz standart MBOX veya .eml biçiminde.",
    export_scope_mail_help:
      "MBOX tüm mesajları tek bir dosyada birleştirir; .EML her mesajı ayrı ayrı kaydeder. Her iki format da çoğu masaüstü e-posta istemcisiyle çalışır.",
    export_scope_contacts_title: "Kişiler",
    export_scope_contacts_body:
      "Adres defteri vCard 4.0 olarak dışa aktarıldı (Apple, Google, Thunderbird vb.'ne aktarılabilir) ve tam JSON.",
    export_scope_contacts_help:
      "vCard 4.0, çoğu uygulamanın doğrudan içe aktardığı evrensel kişi formatıdır. Ek JSON dosyası, vCard'ın saklayamadığı alanları korur.",
    export_scope_settings_title: "Ayarlar ve kurallar",
    export_scope_settings_body:
      "Takma adlar, imzalar, şablonlar, posta kuralları, engellenen ve izin verilen göndericiler, klasörler ve diğer hesap verileri.",
    export_scope_preset_all: "Tüm hesap",
    export_scope_preset_custom: "Özel seçim",
    export_scope_folders_label: "Klasörler",
    export_scope_labels_label: "Etiketler",
    export_scope_date_range: "Tarih aralığı",
    export_scope_date_from: "Başlangıç",
    export_scope_date_to: "Bitiş",
    export_scope_empty_warning: "Mevcut seçimle eşleşen mesaj yok.",
    export_step_format_title: "Bir biçim seçin",
    export_format_mbox_name: "MBOX (tek dosya)",
    export_format_mbox_hint:
      "Thunderbird, mutt, Apple Mail ve çoğu masaüstü istemcisinde açılan tek bir posta kutusu dosyası.",
    export_format_eml_name: "Ayrı .EML dosyaları",
    export_format_eml_hint:
      "Seçtiğiniz bir klasörde mesaj başına bir .eml dosyası. Her dosya, ekleri satır içi olarak bulunan standartlara uygun bir RFC 5322 mesajıdır.",
    export_step_destination_title: "Bir hedef seçin",
    export_destination_pick_file: "Dosya konumunu seçin",
    export_destination_pick_folder: "Klasör seçin",
    export_destination_fallback_notice:
      "Tarayıcınız doğrudan diske kaydedemediği için dışa aktarma tamamlandığında tek bir dosya olarak indirilir.",
    export_destination_chosen: "Kaydediliyor: {{ location }}",
    export_step_progress_title: "Dışa aktarılıyor",
    export_progress_messages: "{{ total }} mesajdan {{ processed }} tanesi",
    export_progress_current_folder: "Mevcut klasör: {{ folder }}",
    export_progress_bytes_written: "{{ bytes }} yazıldı",
    export_progress_working: "Dışa aktarman hazırlanıyor.",
    export_progress_eta: "Yaklaşık {{ duration }} kaldı",
    export_cancel: "Dışa aktarmayı iptal et",
    export_cancelled_partial_saved:
      "Dışa aktarma iptal edildi. Kısmi dosya {{ location }} konumunda saklandı.",
    export_step_complete_title: "Dışa aktarma tamamlandı",
    export_step_incomplete_title: "Dışa aktarma tamamlanmadı",
    export_incomplete_summary:
      "Dışa aktarma durmadan önce {{ total }} iletiden {{ count }} tanesi dışa aktarıldı.",
    export_progress_messages_unknown_total:
      "{{ processed }} ileti dışa aktarıldı",
    export_complete_summary_unknown_total: "{{ count }} ileti dışa aktarıldı.",
    export_incomplete_summary_unknown_total:
      "Dışa aktarma durmadan önce {{ count }} ileti dışa aktarıldı.",
    export_incomplete_partial_saved:
      "Dosyan şu ana kadar dışa aktarılan iletileri içeriyor.",
    export_complete_data_only: "Dışa aktarman hazır.",
    export_complete_summary:
      "{{ total }} mesajdan {{ count }} tanesi dışa aktarıldı.",
    export_complete_errors: "{{ count }} mesaj dışa aktarılamadı.",
    export_complete_bytes: "Toplam boyut: {{ bytes }}",
    export_complete_location: "Kaydedildi: {{ location }}",
    export_complete_skipped_undecryptable:
      "{{ count }} ileti şifresi çözülemediği için bu arşive eklenmedi.",
    export_complete_skipped_attachments:
      "{{ count }} ek şifresi çözülemediği için bu arşive eklenmedi.",
    export_complete_changed_attachments:
      "{{ count }} ek, iletisiyle birlikte gönderilen dosyalarla eşleşmiyor ancak bu arşive eklendi.",
    export_complete_errors_in_mbox_hint:
      "Posta kutusu dosyasının sonuna bir hata günlüğü eklendi.",
    export_error_write_partial:
      "Dışa aktarma erken durdu. Dosyan şu ana kadar dışa aktarılan iletileri içeriyor.",
    export_error_write_fatal:
      "Seçilen hedefe yazılamadığı için dışa aktarma durduruldu.",
    export_error_no_vault:
      "Şifreleme kasanız kilitli. Dışa aktarmak için yeniden oturum açın.",
    export_error_no_messages_match: "Seçiminizle eşleşen mesaj yok.",
    export_rate_limited_paused:
      "Sunucu sınırlarına uymak için kısa süre duraklandı.",
    search_placeholder: "Ayarlarda ara...",
    theme_sync_across_devices: "Temayı cihazlar arasında eşitle",
    theme_sync_across_devices_description:
      "Bu cihazda farklı bir tema kullanmak için kapatın.",
    hide_scrollbars: "Kaydırma çubuklarını gizle",
    hide_scrollbars_description:
      "Tüm cihazlarınızda kaydırma çubuklarını gizler. Listelerde ve iletilerde kaydırmaya devam edebilirsiniz.",
    product_updates: "Ürün güncellemeleri",
    product_updates_description:
      "Aster önemli bir güncelleme yayımladığında ileti alın",
    product_updates_info:
      "Güvenlik ve ilke duyuruları, bu ayar kapalı olsa bile her zaman ulaşır. Aster bu iletileri açıp açmadığınızı veya tıklayıp tıklamadığınızı kaydetmez.",
    product_updates_turned_off:
      "Ürün güncellemeleri kapalı. Buradan yeniden açabilirsiniz.",
    product_updates_save_failed:
      "Ürün güncellemeleri ayarınız kaydedilmedi. Tekrar deneyin.",
    special_offers: "Özel teklifler",
    special_offers_description:
      "Uygulamada ara sıra indirimli plan teklifleri gösterin. Bu ayar kapalıyken teklif görmezsiniz ve teklif sonuçlarına dahil edilmezsiniz.",
    special_offers_save_failed:
      "Özel teklifler ayarınız kaydedilmedi. Tekrar deneyin.",
    criterion_passkey: "Geçiş anahtarı kayıtlı",
    criterion_recovery_codes: "Kurtarma kodları kaydedildi",
    criterion_read_receipts_off: "Okundu bilgisi kapalı",
    send_read_receipts_label: "Okundu bilgisi gönder",
    send_read_receipts_description:
      "Gönderenler mesajlarını ne zaman açtığınızı görür.",
    alias_captcha_required: "Takma ad oluşturmak için captcha'yı tamamlayın.",
    attach_public_key_title: "Genel anahtarı her e-postaya ekle",
    attach_public_key_description:
      "Gönderen adresi için bir anahtarınız olduğunda genel PGP anahtarınızı .asc dosyası olarak ekler. Zamanlanmış e-postalar bunu içermez.",
    obscure_subject_title: "Şifreli postada konuyu gizle",
    obscure_subject_description:
      "İleti şifreliyken görünen konuyu üç noktayla değiştirir ve gerçek konuyu şifreli bölümde taşır",
    info_obscure_subject_title: "Şifreli postada konuyu gizle",
    info_obscure_subject_description:
      "Konular normalde şifresiz iletilir, bu yüzden iletiyi taşıyan herkes okuyabilir. Bu ayar açıkken şifreli ileti konu yerine üç noktayla gönderilir ve gerçek konu şifreli bölümde korunur. Posta uygulaması korumalı başlıkları destekleyen alıcılar gerçek konuyu görür. Diğerleri listede üç nokta görür ve konuyu iletinin en üstünde bulur; bu dengeyi kabul ediyorsanız açın.",
    browse_folder: "Klasör seç",
    money_back_guarantee: "30 gün para iade garantisi",
    plan_every_plan_includes:
      "Her plan uçtan uca şifreleme, sıfır erişimli depolama ve açık kaynaklı uygulamalar içerir.",
    cancel_anytime: "İstediğiniz zaman iptal edin",
    billed_annually: "yıllık faturalandırılır",
    save_annually_hint: "Yıllık planla %20 tasarruf edin",
    billing_checkout_cancelled:
      "Ödeme iptal edildi. Hiçbir tutar tahsil edilmedi. İstediğiniz zaman Ayarlar'dan yeniden deneyebilirsiniz.",
    upgrade_resume_title: "Yükseltmenizi tamamlayın",
    upgrade_resume_description:
      "Ödemeyi tamamlamadan çıktınız. Kaldığınız yerden devam edin.",
    referral_your_discount: "İndiriminiz",
    referral_discount_active: "Etkin",
    referral_discount_redeemed: "Kullanıldı",
    referral_discount_expired: "Süresi doldu",
    referral_discount_auto_apply:
      "Ödeme sırasında otomatik olarak uygulanır. Girmenize gerek yok.",
    referral_discount_expires: "{{ date }} tarihinde sona erer",
    invite_storage_line:
      "İkiniz de {{ amount }} ek depolama alanı kazanırsınız",
    invite_storage_note:
      "Bu bağlantıyla ücretsiz hesabınızı oluşturun. Kendi hesabınızı kullanmaya başlayınca depolama iki hesaba da gelir.",
    invite_discount_note:
      "Ayrıca ileride ücretli bir plana geçerseniz %{{ percent }} indirim.",
    invite_cta_create_account_storage: "Ücretsiz hesabımı oluştur",
    invite_friends: "Arkadaş davet et",
    invite_sidebar_earned: "{{ amount }} kazanıldı",
    referral_storage_headline:
      "Katılan her arkadaşınız için {{ amount }} depolama alanı kazanın",
    referral_storage_subhead:
      "Arkadaşınız da {{ amount }} kazanır. Depolama, hesabını kullanmaya başlayınca gelir, en fazla {{ max }}.",
    referral_storage_earned_badge: "{{ amount }} kazanıldı",
    referral_active_referrals: "Etkin",
    referral_share_button: "Daveti paylaş",
    referral_show_qr: "QR kodunu göster",
    referral_hide_qr: "QR kodunu gizle",
    referral_qr_hint: "Daveti açmak için telefon kamerasını bu koda tutun.",
    referral_qr_alt: "Aster Mail davet bağlantınızın QR kodu",
    referral_share_title: "Aster Mail'de bana katıl",
    referral_share_message:
      "Uçtan uca şifreli e-posta için Aster Mail kullanıyorum. Bağlantımla katıl, ikimiz de {{ amount }} ek depolama alanı kazanalım.",
    referral_shared: "Davet paylaşıldı",
    referral_message_copied: "Davet metni kopyalandı",
    referral_bonus_gauge_label: "Kazanılan depolama",
    referral_bonus_max: "En fazla: {{ value }}",
    referral_status_active: "Etkin",
    referral_email_all_contacts_hint:
      "Adres defterinizdeki her kişiye bir mesaj gönderir.",
    referral_claim_title: "Davet edildiniz mi?",
    referral_claim_description:
      "Davetinizdeki kodu girin, ikiniz de {{ amount }} ek depolama alanı kazanın. Eklemek için {{ date }} tarihine kadar vaktiniz var.",
    referral_claim_placeholder: "Davet kodu",
    referral_claim_button: "Kodu ekle",
    referral_claim_success:
      "Davet eklendi. Aster Mail'i birkaç gün kullandıktan sonra depolama alanınız gelir.",
    referral_claim_invalid: "Bu davet kodu geçerli değil.",
    referral_commission_headline:
      "Arkadaşlarının her ödemesinden %{{ percent }} kazan",
    referral_commission_subhead:
      "Bağlantını paylaş. Bir arkadaşın abone olduğunda, abone kaldığı sürece yaptığı her ödemeden pay kazanırsın.",
    referral_step_earn_commission:
      "Abone olduklarında, yaptıkları her ödemeden %{{ percent }} kazanırsın.",
    referral_share_message_plain:
      "Uçtan uca şifreli e-posta için Aster Mail kullanıyorum. Bağlantımla katıl.",
    referral_email_body_plain:
      "Merhaba,\n\nbir süredir Aster Mail kullanıyorum ve gerçekten memnunum. Postan yalnızca sende bulunan anahtarlarla şifrelenmiş olarak saklanıyor, yani servisi işletenler posta kutunu okuyamıyor.\n\nDenemek istersen davet bağlantım şu:\n\n{{ referral_link }}\n\nSevgiler",
    referral_claim_window_closed: "Bu hesaba davet kodu ekleme süresi doldu.",
    referral_claim_already: "Bu hesapta zaten bir davet var.",
    referral_claim_self: "Kendi davet kodunuzu kullanamazsınız.",
    domain_purchase_not_released:
      "Alan adı satın alma henüz kullanılamıyor. Gelecekteki bir güncellemeyle gelecek.",
    domain_step_ownership_title: "Bu alan adının sizin olduğunu kanıtlayın",
    domain_step_mx_title: "Alan adınızda e-posta alın",
    domain_step_spf_title:
      "Aster’ın sizin adınıza e-posta göndermesine izin verin",
    domain_step_dkim_title: "Giden postanızı imzalayın",
    domain_step_dmarc_title: "Başkalarının sizi taklit etmesini engelleyin",
    domain_step_tlsrpt_title: "Şifreleme hatası raporları alın",
    domain_health_ok_title: "{{domain}} çalışıyor",
    domain_connect_field_type: "Tür",
    domain_connect_host_blank: "Boş bırakın veya @ girin",
    domain_connect_at_hint:
      "@, {{domain}} alan adının kendisi anlamına gelir. DNS sağlayıcınız @ kabul etmiyorsa bu alanı boş bırakın.",
    domain_connect_status_found: "Bulundu",
    domain_connect_record_found: "Kayıt bulundu",
    domain_connect_moving_next: "Sonraki adıma geçiliyor",
    domain_connect_not_found_title: "Henüz bulunamadı",
    domain_connect_not_found_body:
      "DNS değişikliklerinin görünmesi birkaç dakika sürebilir. Biraz sonra tekrar kontrol edin.",
    domain_connect_progress:
      "{{total}} kayıttan {{verified}} tanesi doğrulandı.",
    domain_connect_using_domain: "Aster {{domain}} alan adını kullanacak",
    domain_connect_howto_signin:
      "Alan adınızın DNS'ini yönettiğiniz yerde oturum açın. Bu genellikle alan adını satın aldığınız şirkettir.",
    domain_connect_howto_open: "DNS ayarlarını açın ve yeni bir kayıt ekleyin.",
    domain_connect_howto_fill:
      "Kayıt türü olarak {{type}} seçin, ardından yukarıdaki ana bilgisayar adını ve değeri ilgili alanlara kopyalayın.",
    domain_connect_howto_fill_mx:
      "Kayıt türü olarak MX seçin, ardından yukarıdaki ana bilgisayar adını, önceliği ve posta sunucusunu ilgili alanlara kopyalayın.",
    domain_connect_howto_save:
      "Kaydı kaydedin, ardından Şimdi denetle'ye tıklayın.",
    domain_connect_ownership_description:
      "Aster'ın alan adının size ait olduğunu doğrulayabilmesi için bu TXT kaydını ekleyin. Diğer kayıtlar bu kayıt bulunduktan sonra kontrol edilir.",
    domain_connect_status_missing: "Henüz bulunamadı",
    domain_connect_status_checking: "Denetleniyor",
    domain_connect_status_waiting: "Henüz denetlenmedi",
    domain_connect_how_to: "Nasıl eklenir",
    domain_connect_intro:
      "E-posta adresleriniz için sahip olduğunuz bir alan adını kullanın. Ardından birkaç DNS kaydı eklersiniz ve Aster bunları sizin için denetler.",
    domain_connect_no_domain: "Alan adınız yok mu?",
    domain_connect_buy_link: "Aster'dan satın alın",
    domain_connect_title: "{{domain}} bağla",
    domain_connect_done_title: "{{domain}} bağlandı",
    domain_connect_done_body:
      "Alan adınız hazır. Artık onu kullanan adresler oluşturabilirsiniz.",
    domain_connect_saved_note: "Tüm zorunlu kayıtlar yerinde.",
    domain_connect_finish_later: "Daha sonra tamamla",
    domain_connect_check_now: "Şimdi denetle",
    domain_health_ok_body:
      "Bu alan adında e-posta gönderip alabilirsiniz ve iletileriniz imzalandığı için gelen kutusuna ulaşır.",
    domain_health_warning_title:
      "E-posta çalışıyor ama önemsiz klasörüne düşebilir",
    domain_health_warning_body:
      "Bu alan adında posta alıyorsunuz. Gönderdiğiniz iletilerin de güvenilir olması için aşağıdaki maddeleri tamamlayın.",
    domain_health_critical_title: "E-posta alamıyorsunuz",
    domain_health_critical_body:
      "Bu alan adına gönderilen postalar Aster’a ulaşmıyor. Aşağıdaki maddeyi düzeltin, teslimat birkaç dakika içinde sürer.",
    domain_health_unknown_title: "DNS kayıtlarınız okunamadı",
    domain_health_unknown_body:
      "Bu genellikle kayıtların yakın zamanda değiştiğini ve henüz yayılmadığını gösterir. Aster denetlemeye devam ediyor.",
    domain_health_recheck: "Şimdi denetle",
    domain_health_checking: "Denetleniyor",
    domain_health_last_checked: "Son denetim: {{when}}",
    domain_health_auto_checking:
      "Birkaç saniyede bir otomatik olarak yeniden denetleniyor",
    domain_check_mx_label: "Posta alma",
    domain_check_spf_label: "Gönderme izni",
    domain_check_dkim_label: "İleti imzalama",
    domain_check_dmarc_label: "Sahtecilik koruması",
    domain_check_mx_pass:
      "Bu alan adına gönderilen postalar Aster gelen kutunuza ulaşıyor.",
    domain_check_spf_pass:
      "Diğer sağlayıcılar, Aster’ın sizin adınıza gönderdiği postaları kabul ediyor.",
    domain_check_dkim_pass:
      "Giden postanız imzalı olduğu için sahte sayılmıyor.",
    domain_check_dmarc_pass:
      "Başka kimse alan adınızmış gibi e-posta gönderemez.",
    domain_check_unknown:
      "Bu kayıt henüz okunamadı. Denetlemeye devam ediyoruz.",
    domain_check_generic_failure:
      "Bu kayıt henüz doğru ayarlanmadı. Düzeltmek için aşağıdaki kaydı ekleyin.",
    domain_reason_mx_missing:
      "Henüz kimse size yazamıyor. Alan adınızın posta yolu yok, bu yüzden iletiler göndericiye geri döner.",
    domain_reason_mx_points_elsewhere:
      "Postalar Aster’a değil eski sağlayıcınıza gidiyor. Eski MX kayıtlarını kaldırın ki iletiler bu kutuya ulaşsın.",
    domain_reason_mx_shared:
      "Bu MX kaydının önceliği Aster ile aynı veya daha yüksek olduğu için postalarınızın bir kısmı Aster yerine {{detail}} adresine gidebilir. Tüm postalarınızın bu gelen kutusuna ulaşması için kaydı kaldırın.",
    domain_reason_spf_missing:
      "Gönderdiğiniz postalar reddedilebilir veya önemsiz olarak işaretlenebilir, çünkü diğer sağlayıcılara Aster’ın sizin adınıza gönderebileceğini bildiren bir kayıt yok.",
    domain_reason_spf_missing_include:
      "Alan adınızda zaten bir SPF kaydı var ama Aster listelenmemiş. Aster’ı ekleyin, aksi halde gönderdiğiniz postalar reddedilebilir.",
    domain_reason_spf_duplicate_records:
      "Birden fazla SPF kaydınız var. Sağlayıcılar hepsini yok sayar, bu yüzden tek bir kayıtta birleştirin.",
    domain_reason_dkim_missing_or_stale:
      "Giden postanız imzasız olduğu için sahte görünüyor. İmzalama kaydını ekleyin ki postanız güvenilir olsun.",
    domain_hint_dkim_truncated:
      "DKIM kaydınız kesilmiş. Bu, bir DNS sağlayıcısı değerleri 255 karakterle sınırladığında olur. Değerin tamamını yapıştırın veya daha kısa bir anahtar kullanın.",
    domain_hint_dkim_quoted:
      "DKIM kaydınız tırnak işaretleri içeriyor. Bunları kaldırıp değeri tek satıra yapıştırın.",
    domain_hint_dkim_other_key:
      "DKIM kaydınızda farklı bir anahtar var. Değerini burada gösterilenle değiştirin.",
    domain_reason_dmarc_missing:
      "Herkes alan adınızmış gibi e-posta gönderebilir. Yukarıdaki iki madde çalıştığında bu kaydı ekleyin.",
    domain_fix_show_record: "Eklenecek kaydı göster",
    domain_fix_hide_record: "Kaydı gizle",
    domain_provider_detected: "DNS kayıtlarınızı {{provider}} yönetiyor",
    domain_provider_open: "{{provider}} aç",
    crypto_rate_notice:
      "Bir coin seçtiğinizde bir kur sabitler ve göndermeniz gereken tam tutarı gösteririz. Kur, tüm ağlarda 60 dakika geçerlidir. Ödemeyi kendiniz göndermeden sizden hiçbir tutar alınmaz.",
    crypto_exchange_warning:
      "Kendi kontrolündeki bir cüzdandan öde. Parayı bir borsadan veya takas hizmetinden gönderirsen ödeme sana ait olmayan bir adresten gelir ve ödeme sağlayıcı bunu siparişinle eşleştiremez. Ödemeyi, ödeme sayfasında gösterilen süre içinde tamamla.",
    crypto_energy_toggle: "Bu ağların enerji kullanımı",
    crypto_energy_btc:
      "Bitcoin: işlem başına tahmini 700 ila 1.400 kWh. Kaynak: Cambridge Bitcoin Electricity Consumption Index, 2026.",
    crypto_energy_eth:
      "Ethereum: işlem başına tahmini 0,01 ila 0,05 kWh; Base gibi Ethereum üzerinde uzlaşan ağlar daha da az kullanır. Kaynak: Ethereum Foundation, CCRI kaynaklı, 2026.",
    crypto_energy_l2:
      "Base gibi işlemleri toplayıp Ethereum üzerinde birlikte kapatan ağlar, Ethereum ana ağındaki bir işlemden belirgin biçimde daha az tüketir. Tek bir sayının arkasında duracağımız birincil bir kaynağımız olmadığı için bir değer yayımlamıyoruz.",
    crypto_energy_xmr:
      "Monero: iş ispatı kullanır ve genel amaçlı işlemcilerde madenciliği yapılır. Arkasında durabileceğimiz güncel bir değer bulamadığımız için bir sayı yayımlamıyoruz.",
    crypto_energy_caveat:
      "Bunlar bizim ölçümlerimiz değil, üçüncü taraf tahminleridir ve işlem başına rakamlar tartışmalıdır. Hiçbir ödeme yöntemi için çevresel bir iddiada bulunmuyoruz.",
    crypto_native_rate_label: "Döviz kuru",
    crypto_native_last_checked_label: "Son kontrol",
    crypto_native_rate_value: "Kullanılan kur: 1 {{coin}} = {{rate}}",
    crypto_native_commit_notice:
      "Kurunuzu sabitlemek için bir kripto para seçin. Ödemeyi ardından kendi cüzdanınızdan siz gönderirsiniz.",
    feature_1000_emails: "1.000 e-posta",
    fam_kids_tab: "Çocuklar",
    fam_kids_title: "Çocuklar için ayrılmış adresler",
    fam_kids_subtitle:
      "Çocuğunuz için şimdi bir adres ayırın, kurulumu daha sonra kendi parolasıyla tamamlasın.",
    fam_kids_seats_used:
      "{{max}} aile koltuğundan {{used}} tanesi kullanılıyor",
    fam_kids_reserve_btn: "Bir adres ayır",
    fam_kids_seats_full:
      "Aile grubunuz dolu. Başka bir adres ayırmak için bir koltuk boşaltın.",
    fam_kids_empty: "Henüz ayrılmış adres yok.",
    fam_kids_username_label: "Adres",
    fam_kids_username_ph: "kullanıcı adı",
    fam_kids_info_title: "Ayrılmış çocuk adresleri",
    fam_kids_info_desc:
      "Adres çocuğunuz için tutulur ve başkalarının kullanımına kapatılır. Kurulumu daha sonra çocuğunuz veya siz özel bir parolayla tamamlarsınız. Böylece ailenize otomatik olarak katılan gerçek bir sıfır erişimli hesap oluşur.",
    fam_kids_nickname_label: "Takma ad (isteğe bağlı)",
    fam_kids_nickname_ph: "örneğin, Ali",
    fam_kids_storage_label: "Bu adres için depolama",
    fam_kids_checking: "Uygunluk denetleniyor...",
    fam_kids_available: "Uygun",
    fam_kids_taken: "Zaten alınmış",
    fam_kids_reserved_taken: "Zaten ayrılmış",
    fam_kids_invalid: "Geçerli bir kullanıcı adı değil",
    fam_kids_consent_label:
      "Bu çocuğun ebeveyni veya yasal vasisi olduğumu ve onun için hesap oluşturulmasına izin verdiğimi onaylıyorum.",
    fam_kids_consent_required: "Devam etmek için ebeveyn onayını doğrulayın.",
    fam_kids_link_hint:
      "Bağlantıya sahip olan herkes bu adresi kurabilir. Yalnızca çocuğunuzla paylaşın, sızarsa yeniden oluşturun.",
    fam_kids_create: "Ayır",
    fam_kids_creating: "Ayrılıyor...",
    fam_kids_cancel: "İptal",
    fam_kids_created: "Adres ayrıldı, bağlantı kopyalandı",
    fam_kids_address_reserved: "Adres ayrıldı",
    fam_kids_create_failed: "Bu adres ayrılamadı. Tekrar deneyin.",
    fam_kids_copy_link: "Kurulum bağlantısını kopyala",
    fam_kids_link_copied: "Kurulum bağlantısı kopyalandı",
    fam_kids_regenerate: "Bağlantıyı yeniden oluştur",
    fam_kids_regenerated: "Yeni bağlantı oluşturuldu",
    fam_kids_setup_now: "Şimdi kur",
    fam_kids_release: "Serbest bırak",
    fam_kids_released: "Ayırma serbest bırakıldı",
    fam_kids_release_confirm:
      "Bu ayrılmış adres serbest bırakılsın mı? Yeniden herkese açık olur.",
    fam_kids_status_reserved: "Ayrıldı",
    fam_kids_status_claimed: "Etkin",
    fam_kids_claimed_active: "Hesap kuruldu ve ailenize katıldı",
    fam_kids_load_failed: "Ayırmalar yüklenemedi. Tekrar deneyin.",
    fam_kids_claim_setup_for: "{{address}} kuruluyor",
    fam_kids_claim_intro:
      "Bu aile adresinin kurulumunu bitirmek için bir parola seçin.",
    fam_kids_claim_invalid_title: "Bu bağlantı artık geçerli değil",
    fam_kids_claim_invalid_body:
      "Bu bağlantının süresi doldu, daha önce kullanıldı ya da geri çekildi. Aile sahibinden yeni bir bağlantı isteyin.",
    fam_kids_claim_signed_in_title: "Başka bir hesapta oturum açtınız",
    fam_kids_claim_signed_in_body:
      "Bu bağlantı yeni bir çocuk hesabı kurar. Gizli pencerede açın veya kopyalayıp çocuğunuzun cihazında kullanın.",
    fam_kids_release_modal_title: "Bu adres serbest bırakılsın mı?",
    fam_kids_release_modal_body:
      "{{address}} yeniden herkesin kaydolabileceği duruma döner. Bu işlem geri alınamaz.",
    fam_kids_release_btn: "Serbest bırak",
    fam_org_event_address_reserved: "Adres ayrıldı",
    fam_org_event_reservation_released: "Ayırma serbest bırakıldı",
    fam_org_event_shared_mailbox_created: "Paylaşılan posta kutusu oluşturuldu",
    fam_org_event_shared_mailbox_deleted: "Paylaşılan posta kutusu silindi",
    fam_org_event_shared_mailbox_grant_added:
      "Paylaşılan posta kutusu erişimi verildi",
    fam_org_event_shared_mailbox_grant_revoked:
      "Paylaşılan posta kutusu erişimi kaldırıldı",
    fam_org_event_shared_mailbox_rotated:
      "Paylaşılan posta kutusu anahtarları döndürüldü",
    fam_org_event_consent_request_created: "Onay istendi",
    fam_org_event_consent_declined: "Onay reddedildi",
    fam_org_event_consent_all_accepted: "Onay tamamlandı",
    fam_org_activity_address_reserved: "{{actor}} bir çocuk için adres ayırdı",
    fam_org_activity_reservation_released:
      "{{actor}} ayrılmış bir adresi serbest bıraktı",
    fam_org_activity_shared_mailbox_created:
      "{{actor}} paylaşılan bir posta kutusu oluşturdu",
    fam_org_activity_shared_mailbox_deleted:
      "{{actor}} paylaşılan bir posta kutusunu sildi",
    fam_org_activity_shared_mailbox_grant_added:
      "{{actor}} paylaşılan bir posta kutusuna erişim verdi",
    fam_org_activity_shared_mailbox_grant_revoked:
      "{{actor}} paylaşılan bir posta kutusu erişimini kaldırdı",
    fam_org_activity_shared_mailbox_rotated:
      "{{actor}} paylaşılan bir posta kutusunun anahtarlarını döndürdü",
    fam_org_activity_group_member_added:
      "{{actor}}, {{target}} kişisini bir gruba ekledi",
    fam_org_activity_group_member_added_generic:
      "{{actor}} bir gruba üye ekledi",
    fam_org_activity_group_member_removed:
      "{{actor}}, {{target}} kişisini bir gruptan çıkardı",
    fam_org_activity_group_member_removed_generic:
      "{{actor}} bir gruptan üye çıkardı",
    fam_org_activity_consent_request_created: "{{actor}} onay istedi",
    fam_org_activity_consent_declined: "{{actor}} bir onay isteğini reddetti",
    fam_org_activity_consent_all_accepted: "Herkes onay isteğini kabul etti",
    color_theme_pink: "Pembe",
    color_theme_emerald: "Zümrüt",
    color_theme_black: "Siyah",
    sign_out_everywhere_success_one: "{{count}} diğer oturumdan çıkış yapıldı",
    sign_out_everywhere_success_other:
      "{{count}} diğer oturumdan çıkış yapıldı",
    deleted_emails_count_one: "{{count}} e-posta silindi",
    deleted_emails_count_other: "{{count}} e-posta silindi",
    external_account_count_one: "{{count}} harici hesap",
    external_account_count_other: "{{count}} harici hesap",
    email_count_one: "{{count}} e-posta",
    email_count_other: "{{count}} e-posta",
    allowed_senders_count_one: "{{count}} izin verilen gönderen",
    allowed_senders_count_other: "{{count}} izin verilen gönderen",
    blocked_senders_count_one: "{{count}} engellenen gönderen",
    blocked_senders_count_other: "{{count}} engellenen gönderen",
    plan_domains_count_one: "{{count}} alan adı",
    plan_domains_count_other: "{{count}} alan adı",
    forwarding_rules_count_one: "{{count}} yönlendirme kuralı",
    forwarding_rules_count_other: "{{count}} yönlendirme kuralı",
    export_complete_errors_one: "{{count}} ileti dışa aktarılamadı.",
    export_complete_errors_other: "{{count}} ileti dışa aktarılamadı.",
    export_complete_skipped_undecryptable_one:
      "{{count}} iletinin şifresi çözülemedi ve bu arşive eklenmedi.",
    export_complete_skipped_undecryptable_other:
      "{{count}} iletinin şifresi çözülemedi ve bu arşive eklenmedi.",
    export_complete_skipped_attachments_one:
      "{{count}} ekin şifresi çözülemedi ve bu arşive eklenmedi.",
    export_complete_changed_attachments_one:
      "{{count}} ek, iletisiyle birlikte gönderilen dosyalarla eşleşmiyor ancak bu arşive eklendi.",
    export_complete_skipped_attachments_other:
      "{{count}} ekin şifresi çözülemedi ve bu arşive eklenmedi.",
    export_complete_changed_attachments_other:
      "{{count}} ek, iletisiyle birlikte gönderilen dosyalarla eşleşmiyor ancak bu arşive eklendi.",
    fam_consent_body_one:
      "Bu değişiklik aile planınızın tamamı içindir. Aster, {{count}} üyeye onay isteği gönderir. Değişiklik yalnızca tüm üyeler kabul ettikten sonra geçerli olur.",
    fam_consent_body_other:
      "Bu değişiklik aile planınızın tamamı içindir. Aster, {{count}} üyeye onay isteği gönderir. Değişiklik yalnızca tüm üyeler kabul ettikten sonra geçerli olur.",
    purge_confirm_message_one:
      "Bu işlem {{email}} adresinden içe aktarılan {{count}} e-postayı kalıcı olarak siler. Bu işlem geri alınamaz.",
    purge_confirm_message_other:
      "Bu işlem {{email}} adresinden içe aktarılan {{count}} e-postanın tümünü kalıcı olarak siler. Bu işlem geri alınamaz.",
    alias_export_summary_one: "{{files}} içinde {{count}} kayıt.",
    alias_export_summary_other: "{{files}} içinde {{count}} kayıt.",
    app_lock_attempts_remaining_one: "{{count}} deneme hakkı kaldı",
    app_lock_attempts_remaining_other: "{{count}} deneme hakkı kaldı",
    vacation_reply_count: "{{count}} yanıt gönderildi",
    vacation_n_replies_sent_one: "{{count}} yanıt gönderildi",
    vacation_n_replies_sent_other: "{{count}} yanıt gönderildi",
    dev_databases_count: "{{count}} veritabanı",
    fam_org_activity_events_one: "{{count}} etkinlik",
    fam_org_activity_events_other: "{{count}} etkinlik",
    family_activity_events_one: "{{count}} etkinlik",
    family_activity_events_other: "{{count}} etkinlik",
    fam_org_2fa_banner_one:
      "{{count}} üye iki adımlı doğrulamayı etkinleştirmedi",
    fam_org_2fa_banner_other:
      "{{count}} üye iki adımlı doğrulamayı etkinleştirmedi",
    family_security_warning_2fa_one:
      "{{count}} üye iki adımlı doğrulamayı etkinleştirmedi",
    family_security_warning_2fa_other:
      "{{count}} üye iki adımlı doğrulamayı etkinleştirmedi",
    fam_org_sec_session_count_one: "{{count}} etkin oturum",
    fam_org_sec_session_count_other: "{{count}} etkin oturum",
    fam_org_stat_seats_available_one: "{{count}} kullanılabilir yer",
    fam_org_stat_seats_available_other: "{{count}} kullanılabilir yer",
    fam_org_members_count_one:
      "{{max}} yerin {{used}} tanesi kullanıldı, {{count}} kullanılabilir yer",
    fam_org_members_count_other:
      "{{max}} yerin {{used}} tanesi kullanıldı, {{count}} kullanılabilir yer",
    app_password_create_link: "Uygulama parolası oluştur",
    category_info_newsletters:
      "Abone olduğunuz güncellemeler ve posta listeleri.",
    category_info_transactions:
      "Mağazalardan ve hizmetlerden gelen siparişler, ödemeler ve makbuzlar.",
    gmail_app_password_notice:
      "Bu sağlayıcı uygulama parolası ister. Hesabınızın normal parolası çalışmaz.",
    gmail_sync_intro:
      "Aster, arşivlenmiş ve gönderilmiş iletiler ile etiketler dahil tüm postalarınızı içe aktarır. Bağlanmak için bir uygulama parolası oluşturun ve Aster’a yapıştırın.",
    gmail_sync_note_unavailable:
      "Uygulama parolalarını göremiyorsanız iki adımlı doğrulamayı açın ve yeniden bakın. Uygulama parolaları; oturum açarken yalnızca güvenlik anahtarı kullanan hesaplarda, Gelişmiş Koruma Programı’ndaki hesaplarda ve bazı iş veya okul hesaplarında kullanılamaz.",
    gmail_sync_setup_button: "Adımları göster",
    gmail_sync_step_3:
      "Posta ayarlarınızda “Tüm Postalar”, “Gönderilmiş Postalar” ve etiketleriniz için “IMAP’te göster” seçeneğini işaretleyin ve klasör boyutu sınırlarını “Sınırlama” olarak ayarlayın.",
    gmail_sync_step_4:
      "E-posta adresinizi girin ve uygulama parolasını Aster’a yapıştırın.",
    gmail_wizard_app_password_error_body:
      "Hesabınızın normal parolası burada çalışmaz. İki adımlı doğrulamayı açın, bir uygulama parolası oluşturun ve yukarıya yapıştırın.",
    gmail_wizard_app_password_error_title: "Bu parola kabul edilmedi",
    gmail_wizard_progress: "{{total}} adımdan {{current}}. adım",
    gmail_wizard_step_1_body:
      "Uygulama parolası oluşturmak için hesabınızda iki adımlı doğrulamanın açık olması gerekir. Zaten açıksa sonraki adıma geçin.",
    gmail_wizard_step_2_body:
      "“Uygulama şifreleri” sayfasında Aster gibi bir ad girin ve “Oluştur”u tıklayın. Görünen 16 karakterlik parolayı kopyalayın, çünkü yalnızca bir kez gösterilir.",
    gmail_wizard_step_3_body:
      "Aster’ın hangi postaları içe aktarabileceğini posta ayarlarınız belirler. “Etiketler” sekmesinde “Tüm Postalar”, “Gönderilmiş Postalar” ve her etiketiniz için “IMAP’te göster” seçeneğini işaretleyin. “Yönlendirme ve POP/IMAP” sekmesinde klasör boyutu sınırlarını “Sınırlama” olarak ayarlayın ve “Değişiklikleri Kaydet”i tıklayın.",
    gmail_wizard_step_4_body:
      "Uygulama parolasını oluşturduğunuz hesabın adresini kullanın.",
    gmail_wizard_step_3_labels_action: "Etiket ayarlarını aç",
    gmail_wizard_step_3_imap_action: "IMAP ayarlarını aç",
    gmail_wizard_step_5_title: "Uygulama parolasını yapıştırın",
    gmail_wizard_step_5_body:
      "Uygulama parolasını boşluklu veya boşluksuz olarak aşağıya yapıştırın. Aster parolayı şifreli olarak saklar ve yalnızca bu posta kutusunu eşitlemek için kullanır.",
    gmail_wizard_import_note:
      "Aster, arşivlenmiş ve gönderilmiş iletiler ile etiketler dahil tüm postalarınızı içe aktarır. Büyük posta kutuları birkaç gün sürebilir ve bu sırada Aster’ı kullanmaya devam edebilirsiniz.",
    protocol_desc_imap:
      "Yeni postaları ve klasörleri getirir. Değişiklikler yansıtılmaz.",
    protocol_desc_pop3: "Yalnızca gelen kutunuzdaki yeni postaları getirir.",
    protocol_tooltip_imap:
      "Aster bu hesaptan yeni postaları ve klasörleri getirir. Silme gibi değişiklikler iki yönde de yansıtılmaz.",
    protocol_tooltip_jmap:
      "JMAP, çok az sağlayıcının desteklediği modern bir eşitleme protokolüdür.",
    protocol_tooltip_pop3:
      "Aster yalnızca bu hesabın gelen kutusundaki yeni postaları getirir. Silme gibi değişiklikler iki yönde de yansıtılmaz.",
    show_side_panel_description:
      "Kişilerinizi ve diğer araçları iletilerinizin yanındaki bir panelde tutun.",
    sidebar_layout: "Kenar çubuğu düzeni",
    other_mail_apps: "Aster Bridge",
    hint_invite_friends: "Bağlantını paylaş ve ödül kazan",
    hint_other_mail_apps:
      "Aster Mail'i Thunderbird ve Apple Mail gibi uygulamalarda kullanın",
    sidebar_layout_description:
      "Öğeleri istediğiniz sıraya sürükleyin. Kullanmadıklarınızı kapatın.",
    sidebar_more_description:
      "Diğer altındaki öğeler, siz açana kadar gizli kalır.",
    sidebar_moved: "{{name}}, {{position}}/{{total}} konumuna taşındı",
    sidebar_drag_handle: "{{name}} öğesini taşımak için sürükleyin",
    category_muted_toast: "{{name}} sessize alındı. Bildirim almayacaksınız.",
    category_unmuted_toast:
      "{{name}} sesi açıldı. Yeniden bildirim alacaksınız.",
    reset_sidebar_layout: "Düzeni sıfırla",
    sidebar_mail_section_description:
      "Gelen Kutusu her zaman kenar çubuğunda görünür.",
    sidebar_show_all_folders: "Tüm klasörleri göster",
    sidebar_show_all_folders_description:
      "Kenar çubuğunda yalnızca ilk beşi değil, tüm klasörleri gösterir.",
    sidebar_spam_unread_count: "Önemsiz'de okunmamış sayısını göster",
    sidebar_spam_unread_count_description:
      "Önemsiz klasöründe kaç iletinin okunmadığını gösterir, böylece oraya düşen gerçek e-postaları gözden kaçırmazsınız.",
    sidebar_label_unread_count: "Etiketlerde okunmamış sayısını göster",
    sidebar_label_unread_count_description:
      "Her etikette kaç görüşmenin okunmadığını gösterir.",
    sidebar_move_section_up: "{{name}} öğesini yukarı taşı",
    sidebar_move_section_down: "{{name}} öğesini aşağı taşı",
    screener_tab: "Gönderen filtresi",
    screener_title: "Gönderen filtresi",
    screener_description:
      "Size daha önce yazmamış kişilerden gelen e-postaları siz karar verene kadar bekletin.",
    screener_hold: "Yeni gönderenlerin e-postalarını beklet",
    screener_hold_description:
      "Posta kutunuzda zaten bulunan herkes size ulaşmaya devam eder.",
    screener_scope: "Şu adreslere gelen e-postaları filtrele",
    screener_scope_description:
      "Gönderen sabitlemesi olan takma adlar atlanır, çünkü sabitleme kimin ulaşacağına zaten karar verir.",
    screener_scope_all: "Tüm adresler",
    screener_scope_some: "Yalnızca bazı adresler",
    screener_scope_pinned:
      "Gönderen sabitlemesi bu takma ada kimin ulaşacağına zaten karar veriyor",
    screener_scope_none: "En az bir adres seçin veya hepsini filtreleyin.",
    screener_undecided: "Karar vermezseniz",
    screener_undecided_description:
      "Hiç karar vermediğiniz gönderenlerin e-postalarına ne olacağı.",
    screener_undecided_keep: "Beklemeye devam et",
    screener_undecided_30: "30 gün sonra sil",
    screener_undecided_90: "90 gün sonra sil",
    screener_notify: "Yeni gönderenleri bildir",
    screener_notify_description: "Yeni biri beklediğinde bildirim alın.",
    screener_bypass_title: "Sormadan geçir",
    screener_bypass_description: "Bu kişilerin e-postaları filtreyi atlar.",
    screener_bypass_contacts: "Kişilerinizdeki kişiler",
    screener_bypass_contacts_description:
      "Cihazınızda kontrol edilir. Kişileriniz cihazdan hiç çıkmaz.",
    screener_bypass_sent_to: "Yazdığınız kişiler",
    screener_bypass_replies: "Gönderdiğiniz e-postalara gelen yanıtlar",
    screener_bypass_allowlist: "İzin listenizdeki gönderenler",
    screener_decisions_title: "Kararlarınız",
    screener_decisions_description:
      "Kabul ettiğiniz veya engellediğiniz herkes hakkındaki kararınızı değiştirin.",
    screener_decisions_search: "Gönderen ara...",
    screener_decisions_empty: "Henüz kimse hakkında karar vermediniz.",
    screener_decisions_no_match: "Aramanızla eşleşen gönderen yok.",
    screener_decision_let_in: "Kabul edildi",
    screener_decision_block: "Tamamen engellendi",
    screener_decision_spam: "Önemsiz'e gönderildi",
    screener_decision_label: "{{email}} için karar",
    screener_decisions_more: "Daha fazla göster",
    screener_decisions_failed: "Kararlarınız yüklenemedi.",
    screener_decision_changed: "Karar güncellendi",
    screener_footer:
      "Kabul ettiğiniz gönderenler yine de spam filtresinden geçer. Engellediğiniz gönderenler Engellenenler bölümünde de görünür.",
    screener_settings_failed: "Filtre ayarları yüklenemedi.",
  },
  mail: {
    move_to_to_field: "Kime alanına taşı",
    move_to_cc_field: "Bilgi alanına taşı",
    move_to_bcc_field: "Gizli alanına taşı",
    recipient_options: "{email} için seçenekler",
    edit_recipient_address: "Alıcı adresini düzenle",
    remove_recipient: "{email} adresini kaldır",
    resize_reading_pane: "Okuma bölmesini yeniden boyutlandır",
    image_size_prompt_title: "Bu iletideki görsellerin boyutu küçültülsün mü?",
    image_size_prompt_description:
      "Daha küçük görseller daha hızlı gönderilir ve diğer e-posta sağlayıcılarının boyut sınırları içinde kalır. Orijinal boyut tüm ayrıntıları korur.",
    image_size_reduce: "Görsel Boyutunu Küçült",
    image_size_original: "Orijinal Boyutu Koru",
    link_menu_open: "Bağlantıyı Aç",
    link_menu_copy: "Bağlantıyı Kopyala",
    image_viewer_title: "Görüntü",
    image_menu_view: "Görüntüyü aç",
    image_menu_copy_link: "Bağlantı adresini kopyala",
    image_menu_copy: "Görüntüyü kopyala",
    image_menu_save: "Görüntüyü kaydet",
    image_copied: "Görüntü panoya kopyalandı",
    image_copy_failed: "Görüntü kopyalanamadı. Tekrar deneyin.",
    image_save_failed: "Görüntü kaydedilemedi. Tekrar deneyin.",
    alias_view_sent: "Gönderilen postaları görüntüle",
    alias_direction_label: "Posta yönü",
    alias_direction_all: "Tümü",
    alias_direction_received: "Gelen",
    alias_direction_sent: "Gönderilen",
    alias_sent_indexing: "Daha eski gönderilen postalar hâlâ dizinleniyor.",
    bulk_archive_title: "{{count}} e-posta arşivlensin mi?",
    bulk_archive_title_one: "1 e-posta arşivlensin mi?",
    bulk_archive_title_other: "{{count}} e-posta arşivlensin mi?",
    bulk_delete_title: "{{count}} e-posta kalıcı olarak silinsin mi?",
    bulk_delete_title_one: "1 e-posta kalıcı olarak silinsin mi?",
    bulk_delete_title_other: "{{count}} e-posta kalıcı olarak silinsin mi?",
    bulk_spam_title: "{{count}} e-posta spam olarak bildirilsin mi?",
    bulk_spam_title_one: "1 e-posta spam olarak bildirilsin mi?",
    bulk_spam_title_other: "{{count}} e-posta spam olarak bildirilsin mi?",
    bulk_trash_title: "{{count}} e-posta çöp kutusuna taşınsın mı?",
    bulk_trash_title_one: "1 e-posta çöp kutusuna taşınsın mı?",
    bulk_trash_title_other: "{{count}} e-posta çöp kutusuna taşınsın mı?",
    sender_rule_name: "{{sender}} için {{category}}",
    sender_identity_rotated:
      "Bu gönderenin şifreleme kimliği son mesajlaşmanızdan bu yana değişti. Bunu beklemiyorsan, bu kişiyle başka bir yoldan doğrula.",
    sender_identity_downgraded:
      "Bu gönderenin mesajları artık kuantum sonrası korumaya sahip değil. Bunu beklemiyorsan, bu kişiyle başka bir yoldan doğrula.",
    accept_handshake_change: "Değişikliği kabul et",
    accept_handshake_change_failed:
      "Değişiklik kaydedilemedi. Yeniden denemek için Değişikliği kabul et'i seç.",
    recipient_handshake_lowered:
      "{{email}} artık daha eski bir şifreleme sürümü kullanıyor. Bu, kişi Aster Bridge gibi bir uygulama eklediğinde olur. Mesajlarınız uçtan uca şifreli kalır ve kuantum sonrası korumayı korur. Bunu beklemiyorsanız, bu kişiyle başka bir yoldan doğrulayın.",
    recipient_handshake_unsigned:
      "Aster, {{email}} anahtarlarındaki hesap imzasını doğrulayamadı. Hassas bir şey göndermeden önce bu kişinin kimliğini başka bir yoldan doğrulayın.",
    recipient_handshake_older_opening:
      "{{email}} adresinden gelen bir mesaj daha eski bir şifreleme sürümü kullandı. Bu, kişi Aster Bridge gibi bir uygulamadan gönderdiğinde olur. Aranızdaki mesajlar uçtan uca şifreli kalır ve kuantum sonrası korumayı korur. Bunu beklemiyorsanız, bu kişiyle başka bir yoldan doğrulayın.",
    recipient_lane_key_missing:
      "Aster, {{email}} için geçerli kurtarma anahtarını bulamıyor, bu nedenle bu kişiye gönderdiğiniz iletiler bir kurtarma kopyası içermiyor. İletiler uçtan uca şifreli kalır. Bunu beklemiyorsanız başka bir yolla kendisiyle doğrulayın.",
    recipient_identity_downgraded:
      "{{email}} adresine giden mesajlar artık kuantum sonrası korumaya sahip değil. Bunu beklemiyorsan, bu kişiyle başka bir yoldan doğrula.",
    sender_identity_unreadable:
      "Bu gönderenin kayıtlı şifreleme anahtarı bu cihazda okunamıyor, bu yüzden bu ileti doğrulanamıyor. İletilerini yeniden doğrulamak için anahtarı bu kişiyle başka bir yoldan doğrulayın, ardından Yeni anahtara güven seçeneğini belirleyin.",
    repeated_delivery:
      "Bu ileti birden fazla kez ulaştı. İkinci bir kopya beklemiyorsanız göndericiyle başka bir yoldan doğrulayın.",
    sender_identity_unverified:
      "Bu iletinin bu göndericiden geldiği doğrulanamıyor. Beklemiyorsanız bunu kişiyle başka bir yoldan teyit edin.",
    sender_identity_mismatch:
      "Bu ileti, bu göndericinin yayımladığı anahtarla eşleşmeyen bir anahtarla şifrelendi. Anahtarı kişiyle başka bir yoldan teyit edene kadar iletiye güvenmeyin.",
    recipient_identity_changed:
      "{{email}} için şifreleme anahtarı değişti. Bunu beklemiyorsan, hassas bilgi göndermeden önce bu değişikliği kişiyle başka bir yoldan doğrula.",
    message_password_requirements:
      "En az 12 karakter kullanın ve bir rakam, bir sembol ya da büyük ve küçük harfler ekleyin.",
    recipient_identity_unconfirmed:
      "Bu cihaz, {{email}} için şifreleme anahtarını henüz onaylamadı. Bunu istediğiniz zaman onaylayabilirsiniz.",
    recipient_identity_untrusted:
      "{{email}} için şifreleme anahtarı değişti ve yeni anahtar doğrulanamıyor. Bu adrese göndermek için değişikliği bu kişiyle başka bir yoldan doğrulayın, ardından Yeni anahtara güven seçeneğini belirleyin.",
    recipient_identity_retired:
      "{{email}} için sunulan şifreleme anahtarı değiştirilmiş eski bir anahtar olduğundan güvenilemez. Bu adrese göndermek için güncel anahtarı başka bir yolla doğrulayın.",
    sender_identity_retired:
      "Bu gönderenin şifreleme anahtarı değiştirilmiş eski bir anahtar olduğundan güvenilemez. Güncel anahtarı başka bir yolla doğrulayın.",
    trust_new_key: "Yeni anahtara güven",
    trust_new_key_failed:
      "Şifreleme anahtarı değişti veya denetlenemedi, bu yüzden güvenilir olarak işaretlenmedi. Geçerli anahtarı incelemek için yeniden deneyin.",
    load_all_thread_messages: "Tüm mesajları yükle",
    move_to_category: "Kategoriye taşı",
    menu_applies_to_selection: "{count} seçili öğeye uygulanır",
    menu_applies_to_all: "Tüm {count} iletiye uygulanır",
    menu_applies_to_all_one: "{count} iletiye uygulanır",
    moved_to_category: "Kategoriye taşındı",
    drop_to_move_here: "Taşımak için buraya bırakın",
    tab_new_count: "yeni",
    tab_unread_count: "{{count}} okunmamış",
    category_empty_primary_title: "Gelen Kutusu'nda hiçbir şey yok",
    category_empty_primary_desc:
      "Kişisel mesajlarınız ve sohbetleriniz burada görünecek.",
    category_empty_promotions_title: "İndirim yok",
    category_empty_promotions_desc:
      "İndirimler, kampanyalar ve pazarlama e-postaları diğer postalarınızdan ayrı olarak burada görünür.",
    category_empty_social_title: "Sosyal güncelleme yok",
    category_empty_social_desc:
      "Sosyal ağlardan ve topluluklardan gelen mesajlar burada görünecek.",
    category_empty_updates_title: "Bildirim yok",
    category_empty_updates_desc:
      "Makbuzlar, onaylar ve faturalar burada görünür.",
    category_empty_forums_title: "Tartışma yok",
    category_empty_forums_desc:
      "Posta listelerinden ve tartışma gruplarından gelen mesajlar burada görünecek.",
    category_empty_finance_title: "Finans e-postası yok",
    category_empty_finance_desc:
      "Bankalardan ve finansal hizmetlerden gelen ekstreler, faturalar ve uyarılar burada görünecek.",
    category_empty_travel_title: "Seyahat e-postası yok",
    category_empty_travel_desc:
      "Rezervasyonlar, seyahat planları ve onaylar burada görünecek.",
    category_empty_shopping_title: "Alışveriş e-postası yok",
    category_empty_shopping_desc:
      "Sipariş onayları ve kargo güncellemeleri burada görünecek.",
    category_empty_newsletters_title: "Bülten yok",
    category_empty_newsletters_desc:
      "Abone olduğunuz bültenler ve posta listeleri burada görünür.",
    category_empty_transactions_title: "Alışveriş yok",
    category_empty_transactions_desc:
      "Mağaza ve hizmetlerden gelen siparişler, ödemeler ve makbuzlar burada görünür.",
    filter_empty_title: "Bu filtreyle eşleşen ileti yok",
    filter_empty_clear: "Filtreyi temizle",
    category_empty_custom_desc:
      "Bu kategorinin kurallarıyla eşleşen e-postalar burada görünecek.",
    block_sender_on_alias: "Göndereni rumuzda engelle",
    block_sender_on_alias_success: "{{sender}}, {{alias}} üzerinde engellendi",
    block_sender_on_alias_failed: "Bu gönderen engellenemedi. Tekrar deneyin.",
    block_sender_on_alias_tooltip:
      "Bu gönderenin {{alias}} adresine ulaşmasını engelle",
    encrypted_message_unavailable:
      "Bu mesajın şifresi çözülemedi. Gönderici güncelliğini yitirmiş bir anahtar kullanmış olabilir.",
    pgp_password_protected_title: "Parola korumalı ileti",
    pgp_password_protected_description:
      "Gönderen bu iletiyi bir parolayla şifreledi. Okumak için size verdiği parolayı girin.",
    pgp_password_placeholder: "Parola",
    pgp_password_decrypt: "Şifreyi çöz",
    pgp_password_decrypting: "Şifre çözülüyor...",
    pgp_password_incorrect:
      "Bu parola işe yaramadı. Gönderene doğrulatıp yeniden deneyin.",
    inbox: "Gelen Kutusu",
    sent: "Gönderilmiş",
    drafts: "Taslaklar",
    starred: "Yıldızlı",
    archive: "Arşiv",
    archive_action: "Arşivle",
    spam: "Önemsiz",
    trash: "Çöp Kutusu",
    scheduled: "Zamanlanmış",
    snoozed: "Ertelenmiş",
    all_mail: "Tüm Postalar",
    compose: "Yaz",
    primary: "Birincil",
    social: "Sosyal",
    promotions: "Promosyonlar",
    updates: "Güncellemeler",
    forums: "Forumlar",
    purchases: "Satın Almalar",
    all: "Tümü",
    reply: "Yanıtla",
    reply_all: "Tümünü Yanıtla",
    react: "Tepki Ver",
    you_reacted_with: "{{emoji}} ile tepki verdiniz",
    reaction_sent: "Tepki gönderildi",
    reacted_with: "{{name}} {{emoji}} ile tepki verdi",
    forward: "İlet",
    to: "Kime",
    cc: "Bilgi",
    bcc: "Gizli",
    subject: "Konu",
    from: "Kimden",
    date: "Tarih",
    attachments: "Ekler",
    translation_offer: "Bu ileti {{language}} dilinde.",
    translation_translate: "Çevir",
    translation_translate_to: "Şu dile çevir: {{language}}",
    translation_message_language: "İletinin dili",
    translation_offer_download:
      "Bu ileti {{language}} dilinde. Çevirmek bir dil paketi indirir.",
    translation_translate_download: "Çevir ({{size}} indirme)",
    translation_in_progress: "Cihazınızda çevriliyor…",
    translation_translated_from: "Cihazınızda {{language}} dilinden çevrildi.",
    translation_limited_quality:
      "Bu dil için çeviri kalitesi daha düşük olabilir.",
    translation_show_original: "Orijinali göster",
    translation_show_translation: "Çeviriyi göster",
    translation_showing_original: "Orijinal ileti gösteriliyor.",
    translation_unavailable: "Bu ileti çevrilemedi.",

    no_subject: "(Konu Yok)",
    no_messages: "Mesaj yok",
    select_message_to_read: "Okumak için bir mesaj seçin",
    unread: "Okunmamış",
    mark_as_read: "Okundu olarak işaretle",
    mark_as_unread: "Okunmadı olarak işaretle",
    find_emails_from: "{{sender}} gönderenli e-postaları bul",
    move_to: "Taşı:",
    label: "Etiket",
    send: "Gönder",
    discard: "Vazgeç",
    save_draft: "Taslak olarak kaydet",
    back: "Geri",
    archiving: "Arşivleniyor...",
    mark_as_spam: "Spam olarak işaretle",
    marking_as_spam: "Spam olarak işaretleniyor...",
    move_to_trash: "Çöp kutusuna taşı",
    moving_to_trash: "Çöp kutusuna taşınıyor...",
    delete_permanently: "Kalıcı olarak sil",
    deleting_permanently: "Kalıcı olarak siliniyor...",
    sending_in: "Gönderiliyor:",
    press_to_undo: "geri almak için",
    tap_undo_to_cancel: "İptal etmek için geri al düğmesine dokunun",
    cancel_sending: "E-posta gönderimini iptal et",
    send_immediately: "E-postayı hemen gönder",
    new_message: "Yeni Mesaj",
    expand_compose: "Yazma penceresini genişlet",
    minimize_compose: "Yazma penceresini küçült",
    resize_compose: "Yazma penceresini yeniden boyutlandır",
    resize_image: "Görseli yeniden boyutlandır",
    image_options: "Resim seçenekleri",
    image_size_small: "Küçük",
    image_size_best_fit: "En uygun",
    image_size_actual: "Orijinal boyut",
    image_edit_alt_text: "Alternatif metni düzenle",
    image_alt_text_label: "Alternatif metin",
    close_compose: "Yazma penceresini kapat",
    enter_fullscreen: "Tam ekrana geç",
    exit_fullscreen: "Tam ekrandan çık",
    draft: "Taslak",
    to_label: "Kime",
    cc_label: "Cc",
    bcc_label: "Bcc",
    encrypted: "Şifreli",
    snooze: "Ertele",
    unsnooze: "Ertelemeyi kaldır",
    pin: "Sabitle",
    pin_to_top: "Üste sabitle",
    unpin: "Sabitlemeyi kaldır",
    mute: "Sessize al",
    print: "Yazdır",
    view_source: "Kaynağı görüntüle",
    show_plain_text: "Düz metin olarak göster",
    show_original: "Orijinali göster",
    share: "Paylaş",
    removing_returns_to_sent:
      "Klasörden kaldırırsanız Gönderilenler'e geri döner.",
    move_to_folder: "Klasöre taşı",
    apply_label: "Etiket uygula",
    select: "Seç",
    selected: "seçili",
    mark_all_read: "Tümünü okundu olarak işaretle",
    empty_trash: "Çöp kutusunu boşalt",
    empty_spam: "Spam'i boşalt",
    report_phishing: "Kimlik avı bildir",
    not_spam: "Spam değil",
    not_spam_reports_domains:
      "Bu işlem, iletinin gönderen ve bağlantı alan adlarını ve gönderen adresinin karmasını (hash) Aster'a bildirir.",
    pending_send_failed: "Bu ileti gönderilemedi.",
    pending_send_offline:
      "Bağlantı bekleniyor. Tekrar çevrimiçi olduğunuzda bu ileti gönderilecek.",
    offline_saved_copy: "Çevrimdışısınız. Bu, bu cihazda kayıtlı kopyadır.",
    send_failed_title: "Bu ileti teslim edilmedi.",
    send_failed_help: "Adresi kontrol edin, sonra iletiyi yeniden gönderin.",
    spam_reasons_title: "Bu ileti spam klasörüne taşındı",
    spam_reason_content_analysis: "Bu iletinin içeriği spam gibi görünüyor",
    spam_reason_spf_fail: "Gönderen SPF doğrulamasından geçemedi",
    spam_reason_dkim_fail: "İleti DKIM imza doğrulamasından geçemedi",
    spam_reason_dmarc_fail:
      "Gönderenin alan adı DMARC kimlik doğrulamasından geçemedi",
    spam_reason_missing_headers: "İletide standart e-posta üstbilgileri eksik",
    spam_reason_reply_to_mismatch: "Yanıt adresi gönderenle eşleşmiyor",
    spam_reason_future_dated: "İletinin tarihi gelecekte görünüyor",
    spam_reason_phishing_url:
      "Kimlik avı engelleme listesinde yer alan bir bağlantı içeriyor",
    spam_reason_phishing_domain:
      "Kimlik avıyla ilişkili bir alan adına bağlantı veriyor",
    spam_reason_user_spam_learning:
      "Bu gönderenin alan adından gelen spam'i daha önce bildirdiniz",
    spam_reason_global_domain_reputation:
      "Gönderenin alan adının itibarı düşük",
    spam_reason_auth_hard_fail: "Gönderenin kimliği doğrulanamadı",
    spam_reason_sender_marked_spam: "Bu göndereni spam olarak işaretlediniz",
    block_sender: "Göndereni engelle",
    unblock_sender: "Gönderenin engelini kaldır",
    unsubscribe: "Aboneliği iptal et",
    copy_code: "Kodu kopyala",
    copy_code_value: "{{code}} kodunu kopyala",
    code_card_title: "Kodunuz",
    code_card_caption: "Aster bu kodu cihazınızda buldu.",
    copy_subject: "Konuyu kopyala",
    code_copied: "Kod kopyalandı",
    subject_copied: "Konu kopyalandı",
    edit_draft: "Taslağı Düzenle",
    schedule: "Zamanla",
    scheduling: "Zamanlanıyor",
    saved: "Kaydedildi",
    write_message: "Mesajınızı yazın...",
    show_quoted_text: "Alıntılanan metni göster",
    hide_quoted_text: "Alıntılanan metni gizle",
    remove_quoted_text: "Alıntılanan metni kaldır",
    edit_quoted_text: "Alıntılanan metni düzenle",
    quoted_text_removed: "Alıntılanan metin kaldırıldı",
    restore_quoted_text: "Geri yükle",
    quote_withheld:
      "Özgün metin, şifrelenmiş bir iletiden geldiği için eklenmedi.",
    reply_without_quote: "Özgün metin bu yanıta eklenmedi.",
    include_quoted_text: "Metni ekle",
    quote_withheld_with_attachments:
      "Özgün metin ve ekler, şifrelenmiş bir iletiden geldiği için eklenmedi. Ekler: {{names}}",
    include_text_and_attachments: "Metni ve ekleri ekle",
    quote_check_recipients:
      "Özgün metin şifrelenmiş bir iletiden geliyor. Göndermeden önce alıcıları kontrol edin.",
    confirm_quote_recipients: "Alıcıları onayla",
    quote_choice_title: "Özgün metin eklensin mi?",
    quote_choice_body:
      "Bu metin şifrelenmiş bir iletiden geliyor. Eklerseniz gönderdiğiniz herkes metni okuyabilir.",
    quote_choice_body_with_attachments:
      "Bu metin ve ekler şifrelenmiş bir iletiden geliyor. Eklerseniz gönderdiğiniz herkes bunları okuyabilir. Ekler: {{names}}",
    leave_out_quoted_text: "Ekleme",
    attach_encrypted_title: "Bu ileti eklensin mi?",
    attach_encrypted_body:
      "Bu ileti size ulaştığında şifreliydi. Eklenen kopyanın şifresi çözülmüştür, bu nedenle gönderdiğiniz herkes kopyayı okuyabilir.",
    attach_message_action: "Ekle",
    show_forwarded: "Yönlendirileni göster",
    hide_forwarded: "Yönlendirileni gizle",
    delete_this_draft: "Bu taslak silinsin mi?",
    all_emails: "Tüm e-postalar",
    unread_only: "Yalnızca okunmamış",
    read_only: "Yalnızca okunmuş",
    with_attachments: "Ekli olanlar",
    filter: "Filtre",
    views: "Görünümler",
    quick_actions: "Hızlı İşlemler",
    archive_all_read_emails: "Tüm okunmuş e-postaları arşivle",
    delete_emails_older_than_30_days: "30 günden eski e-postaları sil",
    sender_actions: "Gönderen İşlemleri",
    archive_all_from_sender: "Gönderenden tümünü arşivle...",
    delete_all_from_sender: "Gönderenden tümünü sil...",
    move_all_from_sender: "Gönderenden tümünü taşı...",
    smart_actions: "Akıllı İşlemler",
    snooze_similar_emails: "Benzer e-postaları ertele",
    bulk_unsubscribe: "Toplu abonelik iptali",
    archive_all_newsletters: "Tüm bültenleri arşivle",
    scanning_for_newsletters: "Bültenler taranıyor...",
    archiving_newsletters: "Bültenler arşivleniyor...",
    mark_all_read_confirm_title: "Tümü okundu olarak işaretlensin mi?",
    mark_all_read_confirm_message:
      "Bu, gelen kutunuzdaki her okunmamış e-postayı okundu olarak işaretler.",
    archive_all_read_confirm_title: "Tüm okunmuş e-postalar arşivlensin mi?",
    archive_all_read_confirm_message:
      "Bu, gelen kutunuzdaki her okunmuş e-postayı arşivler. Hemen sonrasında geri alabilirsiniz.",
    delete_old_confirm_title: "30 günden eski e-postalar silinsin mi?",
    delete_old_confirm_message:
      "Bu, 30 günden eski her e-postayı çöp kutusuna taşır. Hemen sonrasında geri alabilirsiniz.",
    delete_all: "Tümünü sil",
    archive_subtitle: "Gelen kutunuzu temiz tutmak için e-postaları arşivleyin",
    trash_subtitle: "Silinen e-postalar burada görünecek",
    compose_email: "E-posta yaz",
    one_hour_option: "1 saat",
    twenty_four_hours_option: "24 saat",
    seven_days_option: "7 gün",
    thirty_days_option: "30 gün",
    search_messages: "Mesajlarınızda arayın...",
    search_by_sender: "Gönderene göre ara",
    filter_by_attachments: "Eklere göre filtrele",
    filter_by_status: "Duruma göre filtrele",
    search_by_recipient: "Alıcıya göre ara",
    search_in_subject: "Konuda ara",
    searching: "Aranıyor...",
    empty_trash_button: "Çöp Kutusunu Boşalt",
    empty_spam_button: "Spam'i Boşalt",
    archived_label: "Arşivlendi",
    write_reply: "Yanıtınızı yazın...",
    trash_messages_confirmation:
      "Seçilen iletiler Çöp Kutusu'na taşınır ve oradan geri yükleyebilirsiniz.",
    delete_messages_title: "Mesajları Sil",
    delete_messages_confirmation:
      "Bu işlem seçilen mesajları kalıcı olarak siler. Bu işlem geri alınamaz.",
    confirm_bulk_action_scope_description_one:
      "Bu işlem {{scope}} içindeki e-postayı etkiler.",
    confirm_bulk_action_count_description_one: "Bu işlem 1 e-postayı etkiler.",
    remove_label: "Etiketi kaldır",
    confirm_bulk_action_title: "Toplu işlemi onayla",
    bulk_action_index_not_ready:
      "Bu sekme hâlâ dizinleniyor. Birazdan tekrar deneyin.",
    bulk_action_index_building:
      "Bu sekme hâlâ dizinleniyor. Dizin hazır olur olmaz işlem başlar.",
    bulk_action_index_capped:
      "Bu sekmede tek seferde güncellenemeyecek kadar çok konuşma var. Konuşmaları seçip yeniden deneyin.",
    archive_messages_confirmation: "Seçili mesajlar arşivlensin mi?",
    spam_email_sender_message:
      "Bu ileti, bu görünümdeki aynı göndericiye ait diğer iletilerle birlikte İstenmeyen klasörüne taşınır. Bu göndericiden gelen yeni iletiler de İstenmeyen klasörüne gider.",
    mark_spam_title: "Spam olarak işaretlensin mi?",
    mark_spam_confirmation: "Seçili mesajlar spam olarak işaretlensin mi?",
    archive_email_title: "E-posta Arşivlensin mi?",
    delete_email_confirmation:
      "Bu işlem e-postayı kalıcı olarak siler. Bu işlem geri alınamaz.",
    empty_trash_confirmation:
      "Bu işlem çöp kutusundaki her şeyi kalıcı olarak siler. Bu işlem geri alınamaz.",
    empty_tag_subtitle: "Bu etiketle etiketlenen e-postalar burada görünecek",
    self_destructs_in: "{{time}} içinde kendini imha eder",
    expires_in_time: "{{time}} içinde sona erer",
    cancel_scheduled_confirmation:
      "Bu işlem zamanlanmış e-postayı iptal eder ve yazdıklarınızı siler. Taslak olarak saklamak için e-postayı açıp Düzenle'yi seçin.",
    shipping_label_created: "Etiket Oluşturuldu",
    shipping_shipped: "Gönderildi",
    shipping_in_transit: "Yolda",
    shipping_out_for_delivery: "Dağıtıma Çıktı",
    shipping_delivered: "Teslim Edildi",
    shipping_delivery_exception: "Teslimat İstisnası",
    shipping_status_unknown: "Durum Bilinmiyor",
    bold: "Kalın",
    italic: "İtalik",
    underline: "Altı çizili",
    strikethrough: "Üstü çizili",
    blockquote: "Alıntı bloğu",
    horizontal_rule: "Yatay çizgi",
    bullet_list: "Madde işaretli liste",
    numbered_list: "Numaralı liste",
    insert_link: "Bağlantı ekle",
    insert_image: "Resim ekle",
    attach_file: "Dosya ekle",
    text_alignment: "Metin hizalama",
    text_formatting: "Metin biçimlendirme",
    align_left: "Sola hizala",
    align_center: "Ortala",
    align_right: "Sağa hizala",
    add_file: "Dosya ekle",
    drop_to_attach: "Eklemek için buraya bırakın",
    attaching_original_files: "Özgün dosyalar ekleniyor",
    compose_total_size: "Toplam boyut",
    display_text_placeholder: "Görüntüleme metni",
    url_placeholder: "https://ornek.com",
    schedule_send: "Zamanlanmış gönderim",
    insert_template: "Şablon ekle",
    insert_signature: "İmza ekle",
    no_signature: "İmza yok",
    self_destruct: "Kendini imha",
    self_destruct_after: "Şu süre sonra kendini imha et:",
    search_history: "Arama geçmişi",
    search_error: "Arama tamamlanamadı. Tekrar deneyin.",
    delete_draft_confirmation:
      "Bu işlem taslağı ve kaydedilmemiş değişiklikleri kalıcı olarak siler.",
    plain_text_warning:
      "Düz metne geçmek bu taslaktaki tüm biçimlendirmeyi kaldırır ve bunu geri yükleyemezsiniz. Diğer taslaklarınız etkilenmez.",
    remove_formatting: "Biçimlendirmeyi kaldır",
    font_color: "Yazı rengi",
    highlight_color: "Vurgu rengi",
    remove_highlight: "Vurguyu kaldır",
    write_message_placeholder: "Mesaj yazın",
    enter_password_placeholder: "Parolayı girin...",
    folder: "Klasör",
    empty_inbox_title: "Gelen kutunuz boş",
    empty_inbox_subtitle: "Yeni mesajlar burada görünecek",
    empty_all_title: "Burada henüz posta yok",
    empty_all_subtitle:
      "Spam ve çöp kutusu dışında hesabınızdaki her şey burada görünür",
    empty_sent_title: "Gönderilmiş mesaj yok",
    empty_sent_subtitle: "Gönderdiğiniz mesajlar burada görünecek",
    empty_drafts_title: "Taslak yok",
    empty_drafts_subtitle: "Üzerinde çalıştığınız taslaklar burada görünecek",
    empty_starred_title: "Yıldızlı mesaj yok",
    empty_starred_subtitle:
      "Önemli e-postaları hızlıca bulmak için yıldızlayın",
    empty_archive_title: "Arşivde bir şey yok",
    empty_spam_title: "Spam yok",
    empty_spam_subtitle: "Spam olarak işaretlenen iletiler burada görünür",
    empty_trash_title: "Çöp kutusu boş",
    empty_folder_title: "Bu klasör boş",
    empty_folder_subtitle: "E-postaları düzenlemek için buraya taşıyın",
    empty_tag_title: "Bu etiketle e-posta yok",
    empty_folder_named_title: "{{name}} boş",
    empty_tag_named_title: "{{name}} etiketli e-posta yok",
    empty_alias_named_title: "{{name}} için e-posta yok",
    empty_default_subtitle: "Henüz gösterilecek bir şey yok",
    add_label: "Etiket ekle",
    later_today_snooze: "Bugün daha sonra (4 saat)",
    tomorrow_snooze: "Yarın (sabah 9)",
    this_weekend_snooze: "Bu hafta sonu",
    next_week_snooze: "Gelecek hafta",
    next_month_snooze: "Gelecek ay",
    pick_date_time: "Tarih ve saat seçin",
    restore: "Geri yükle",
    move_to_inbox: "Gelen kutusuna taşı",
    report_spam: "Spam bildir",
    clear_selection: "Seçimi temizle",
    archive_email_question: "E-posta Arşivlensin mi?",
    move_to_trash_question: "Çöp Kutusuna Taşınsın mı?",
    archive_email_message: "Bu e-posta Arşiv klasörünüze taşınacak.",
    trash_email_message: "Bu e-posta Çöp Kutusu klasörünüze taşınacak.",
    toggle_filters: "Filtreleri aç/kapat",
    save_search: "Bu aramayı kaydet",
    clear_search_data: "Arama verilerini temizle",
    cancel_scheduled_email: "Zamanlanmış E-postayı İptal Et",
    cancel_scheduled_emails: "Zamanlanmış E-postaları İptal Et",
    cancel_scheduled_emails_body:
      "Bu işlem zamanlanmış e-postaları iptal eder ve yazdıklarınızı siler.",
    older_emails: "Daha eski e-postalar",
    email_content: "E-posta içeriği",
    remove_attachment: "Eki kaldır",
    keep_scheduled: "Zamanlamayı Koru",
    cancelling: "İptal ediliyor...",
    cancel_email: "E-postayı İptal Et",
    go_to_inbox: "Gelen Kutusuna Git",
    go_to_sent: "Gönderilenler'e Git",
    go_to_drafts: "Taslaklar'a Git",
    go_to_starred: "Yıldızlılar'a Git",
    go_to_archive: "Arşiv'e Git",
    go_to_trash: "Çöp Kutusu'na Git",
    go_to_spam: "Spam'e Git",
    go_to_scheduled: "Zamanlanmışlar'a Git",
    go_to_all_mail: "Tüm Postalar'a Git",
    view_inbox: "Gelen kutunuzu görüntüleyin",
    view_sent: "Gönderilmiş e-postaları görüntüleyin",
    view_drafts: "Taslak e-postaları görüntüleyin",
    view_starred: "Yıldızlı e-postaları görüntüleyin",
    view_archived: "Arşivlenmiş e-postaları görüntüleyin",
    view_deleted: "Silinen e-postaları görüntüleyin",
    view_spam: "Spam e-postaları görüntüleyin",
    view_scheduled: "Zamanlanmış e-postaları görüntüleyin",
    view_all_mail: "Tüm e-postaları görüntüleyin",
    start_new_message: "Yeni bir mesaj yazmaya başlayın",
    mark_all_unread_as_read: "Tüm okunmamış e-postaları okundu olarak işaretle",
    move_read_to_archive: "Tüm okunmuş e-postaları arşive taşı",
    move_old_to_trash: "Eski e-postaları çöp kutusuna taşı",
    star_all_unread: "Tüm okunmamış e-postaları yıldızla",
    add_star_unread: "Tüm okunmamış mesajlara yıldız ekle",
    remove_all_stars: "Tüm yıldızları kaldır",
    unstar_all: "Tüm yıldızlı e-postaların yıldızını kaldır",
    permanently_delete_trash: "Çöp kutusundaki tüm öğeleri kalıcı olarak sil",
    move_spam_to_trash: "Tüm spam e-postaları çöp kutusuna taşı",
    check_new_emails: "Yeni e-postaları kontrol et",
    switch_to_light: "Açık moda geç",
    switch_to_dark: "Koyu moda geç",
    toggle_theme: "Açık ve koyu tema arasında geçiş yap",
    open_settings: "Ayarları aç",
    configure_preferences: "Tercihlerinizi yapılandırın",
    view_keyboard_shortcuts: "Tüm klavye kısayollarını görüntüle",
    log_out_label: "Çıkış yap",
    log_out_account: "Hesabınızdan çıkış yapın",
    category_navigation: "Gezinme",
    category_mail: "E-posta",
    category_view: "Görünüm",
    sort_relevance: "İlgi düzeyi",
    sort_newest: "En yeni",
    sort_oldest: "En eski",
    sort_sender: "Gönderen adı",
    filter_today: "Bugün",
    filter_yesterday: "Dün",
    filter_this_week: "Bu hafta",
    filter_last_week: "Geçen hafta",
    filter_this_month: "Bu ay",
    filter_last_month: "Geçen ay",
    date_group_today: "Bugün",
    date_group_yesterday: "Dün",
    date_group_this_week: "Bu hafta",
    date_group_last_week: "Geçen hafta",
    date_group_this_month: "Bu ay",
    date_group_last_month: "Geçen ay",
    date_group_older: "Daha eski",
    sender_group_unknown: "Bilinmeyen gönderen",
    filter_has_attachment: "Eki var",
    filter_unread: "Okunmamış",
    filter_starred: "Yıldızlı",
    filter_attachments: "Ekler",
    mark_read_title: "Okundu olarak işaretle",
    mark_unread_title: "Okunmadı olarak işaretle",
    star_title: "Yıldızla",
    unstar_title: "Yıldızı kaldır",
    has_attachments_search: "Ek içeren",
    has_pdf_search: "PDF dosyası içeren",
    unread_emails_search: "Okunmamış e-postalar",
    starred_emails_search: "Yıldızlı e-postalar",
    in_sent_folder: "Gönderilmiş klasöründe",
    after_date_search: "Tarihten sonra",
    search_exact_match: "Tam eşleşme",
    from_today_search: "Bugünden",
    exclude_sender: "Göndereni hariç tut",
    please_enter_name: "Bir ad girin",
    contact: "Kişi",
    emails: "E-postalar",
    recent_searches: "Son Aramalar",
    saved_searches: "Kayıtlı Aramalar",
    result_cache: "Sonuç önbelleği",
    query: "Sorgu",
    enter_search_name: "Bu arama için bir ad girin...",
    no_results_for: "“{{query}}” için sonuç bulunamadı",
    try_search_operators: "Aramanızı operatörlerle daraltmayı deneyin",
    search_operators: "Arama operatörleri",
    search_by_sender_subject_content: "Gönderen, konu veya içeriğe göre ara",
    has_attachments: "Ek içeren",
    search_in: "Şurada ara:",
    from_date: "Başlangıç tarihi",
    to_date: "Bitiş tarihi",
    no_results_found: "Sonuç bulunamadı",
    search_filters_active:
      "Filtreler etkin. Daha fazla sonuç görmek için filtreleri temizleyin.",
    clear_filters: "Filtreleri temizle",
    chip_date_range: "{{ from }} - {{ to }}",
    view_all_results: "“{{query}}” için tüm sonuçları görüntüle",
    folders: "Klasörler",
    showing_results: "{{total}} sonuçtan {{shown}} tanesi gösteriliyor",
    indexing: "Dizinleniyor",
    active_filters: "Aktif filtreler:",
    quick_filters: "Hızlı filtreler:",
    larger_than_search: "5 MB'den büyük",
    navigate: "Git",
    load_more_results: "Daha fazla sonuç yükle ({{remaining}} kalan)",
    contacts: "Kişiler",
    scheduled_for: "Zamanlanma tarihi:",
    scheduled_send_failed_sending_disabled:
      "Bu zamanlanmış ileti gönderilmedi çünkü gönderen adresi için gönderme kapalı. Göndermek için Ayarlar'da bu adres için göndermeyi açın ve iletiyi yeniden zamanlayın.",
    scheduled_send_failed:
      "Bu ileti gönderilemedi. Yeniden denemek için yeni bir gönderim zamanı seçin.",
    spam_email_message: "Bu e-posta Spam klasörünüze taşınacak.",
    delete_permanently_question: "Kalıcı Olarak Silinsin mi?",
    empty_spam_folder_question: "Spam klasörü boşaltılsın mı?",
    empty_spam_description:
      "Bu işlem Spam klasöründeki {{count}} mesajın tümünü kalıcı olarak siler. Bu işlem geri alınamaz.",
    empty_spam_description_one:
      "Bu işlem Spam klasöründeki {{count}} mesajı kalıcı olarak siler. Bu işlem geri alınamaz.",
    empty_trash_question: "Çöp kutusu boşaltılsın mı?",
    empty_trash_description:
      "Bu işlem çöp kutusundaki {{count}} mesajın tümünü kalıcı olarak siler. Bu işlem geri alınamaz.",
    empty_trash_description_one:
      "Bu işlem çöp kutusundaki {{count}} mesajı kalıcı olarak siler. Bu işlem geri alınamaz.",
    folder_not_found_title: "Bu klasör bulunamadı",
    folder_not_found_subtitle:
      "Bu klasör silinmiş ya da hiç var olmamış olabilir. Kenar çubuğundan başka bir klasör seçin.",
    tag_not_found_title: "Bu etiket bulunamadı",
    tag_not_found_subtitle:
      "Bu etiket silinmiş ya da hiç var olmamış olabilir. Kenar çubuğundan başka bir etiket seçin.",
    folder_locked_title: "Bu klasör kilitli.",
    enter_password_to_access:
      '"{{folder}}" klasörünü açmak için parolanızı girin.',
    shortcut_next_email: "Sonraki e-posta",
    shortcut_previous_email: "Önceki e-posta",
    shortcut_open_email: "E-postayı aç",
    shortcut_close_back: "Kapat / listeye dön",
    shortcut_delete_trash: "Sil / çöpe taşı",
    shortcut_star_unstar: "Yıldızla / yıldızı kaldır",
    shortcut_compose_new: "Yeni e-posta yaz",
    shortcut_search: "Ara",
    shortcut_command_palette: "Komut paleti",
    shortcut_show_shortcuts: "Kısayolları göster",
    shortcut_section_writing: "Yazarken",
    shortcut_focus_to: "Kime alanına git",
    shortcut_focus_from: "Kimden alanına git",
    shortcut_focus_subject: "Konuya git",
    shortcut_add_cc: "Cc alıcıları ekle",
    shortcut_add_bcc: "Bcc alıcıları ekle",
    shortcut_next_field: "Sonraki alan",
    shortcut_previous_field: "Önceki alan",
    shortcut_indent: "Girintiyi artır",
    shortcut_outdent: "Girintiyi azalt",
    shortcut_paste_plain: "Düz metin olarak yapıştır",
    shortcut_redo: "Yinele",
    important: "Önemli",
    sent_by_me: "Benim gönderdiğim",
    most_recent: "En yeni",
    use_arrows_to_navigate:
      "Sayfalar arasında gezinmek için yukarıdaki okları kullanın",
    end_of_results: "Sonuçların sonu",
    open_in_new_window: "Yeni pencerede aç",
    add_password: "Parola ekle",
    require_password_to_view: "Görüntülemek için parola gerekli",
    pick_expiration: "Son kullanma tarihi seç",
    set_expiration: "Son kullanma tarihi belirle",
    password_description:
      "Alıcıların e-postayı görüntülemek için bu parolaya ihtiyacı olacak",
    no_password: "Parola yok",
    replying_to: "{{name}} kişisine yanıt veriliyor",
    reply_sent_successfully: "Yanıt gönderildi",
    successfully_unsubscribed: "Abonelik iptal edildi",
    unsubscribe_failed: "Abonelik iptal edilemedi. Daha sonra tekrar deneyin.",
    unsubscribe_on_website:
      "Bu gönderenin aboneliğini web sitesinden iptal edin.",
    unsubscribe_not_confirmed:
      "Gönderen onaylamadı. Aboneliği web sitesinden iptal edin.",
    unsubscribe_use_email_link:
      "E-postadaki abonelik iptal bağlantısını kullanın.",
    unsubscribe_some_need_website:
      "Bazı gönderenlerin aboneliğini web sitelerinden iptal etmeniz gerekir.",
    open_page: "Sayfayı aç",
    stop_receiving_from: "E-posta almayı durdurun:",
    send_email: "E-posta Gönder",
    order_number: "Sipariş #{{id}}",
    items: "Ürünler",
    more_items_count: "+{{count}} ürün daha",
    more_items_count_one: "+{{count}} ürün daha",
    card_ending_in: "Sonu {{last_four}} olan kart",
    purchase_extraction_privacy:
      "E-postanızdan yerel olarak çıkarılır, sunucularımıza hiçbir şey gönderilmez.",
    receipt_from: "{{merchant}} makbuzu",
    receipt_number: "Makbuz No. {{id}}",
    receipt_review_looks_right: "Doğru",
    receipt_review_not_right: "Doğru değil mi?",
    receipt_review_title: "Bilgileri düzelt",
    receipt_review_hide: "Bu kartı gizle",
    receipt_review_saved:
      "Fiş ayrıntıları güncellendi. Bu gönderenden gelecek fişlerde düzeltilen ad kullanılır.",
    receipt_review_thanks: "Geri bildiriminiz için teşekkürler",
    view_receipt: "Makbuzu görüntüle",
    view_order: "Siparişi görüntüle",
    receipt_payment: "Ödeme",
    order_from: "{{merchant}} siparişi",
    package_from: "{{carrier}} paketi",
    order_details: "Sipariş ayrıntıları",
    ordered_on: "{{date}} tarihinde sipariş edildi",
    merchant: "Satıcı",
    merchant_placeholder: "Mağaza veya şirket adı",
    add_subject_placeholder: "Konu ekleyin",
    order_number_label: "Sipariş numarası",
    show_details: "Ayrıntıları göster",
    hide_details: "Ayrıntıları gizle",
    tracking_number: "Takip numarası",
    delivered_on: "{{date}} tarihinde teslim edildi",
    expected_by: "{{date}} tarihine kadar bekleniyor",
    shipped_on: "{{date}} tarihinde gönderildi",
    shipment_update: "Kargo güncellemesi",
    track_package: "Paketi takip et",
    external_content_blocked: "Harici içerik engellendi ({{message}})",
    message_deleted: "Bu mesaj silindi",
    unknown_recipient: "(bilinmeyen alıcı)",
    lines_count: "{{count}} satır",
    lines_count_one: "{{count}} satır",
    message_label: "mesaj",
    messages_label: "mesaj",
    star: "Yıldızla",
    unstar: "Yıldızı kaldır",
    mark_unread: "Okunmadı olarak işaretle",
    mark_read: "Okundu olarak işaretle",
    verified_sender: "Doğrulanmış alan adı",
    verified_sender_desc:
      "Aster sunucuları, gönderenin {{domain}} alan adının sahibi olduğunu doğruladı.",
    sender_warning_title: "Gönderenin adresini kontrol edin",
    sender_warning_address_in_name:
      "Gönderenin adında {{claimed}} görünüyor, ancak bu ileti {{address}} adresinden geliyor.",
    sender_warning_lookalike_name:
      "Gönderenin adı {{claimed}} gibi görünecek şekilde yazılmış, ancak bu ileti {{address}} adresinden geliyor.",
    sender_warning_brand_name:
      "Gönderenin adında {{claimed}} geçiyor, ancak bu ileti {{address}} adresinden geliyor ve bu adres {{claimed}} tarafından kullanıldığı bilinen bir adres değil.",
    sender_warning_home_brand_name:
      "Bu ileti Aster'dan gelmiyor. {{address}} adresinden geliyor. Aster, parolanızı veya kurtarma ifadenizi hiçbir zaman e-postayla istemez.",
    sender_warning_lookalike_domain:
      "{{domain}} alan adı {{claimed}} alan adına benziyor, ancak farklı bir alan adı.",
    sender_contact_notice:
      "Bu gönderen, kişiniz {{name}} ile aynı adı taşıyor, ancak farklı bir adres kullanıyor.",
    sender_reply_to_notice:
      "Bu iletiye verilen yanıtlar {{address}} adresine gider ve bu adres gönderenden farklı bir alan adına aittir.",
    email_auth_unverified: "Doğrulanmadı",
    email_auth_unverified_desc:
      "Aster, bu iletiyi {{domain}} alan adının gönderdiğini doğrulayamadı. Bağlantıları veya ekleri açmadan önce göndereni tanıdığınızdan emin olun.",
    email_auth_label: "Gönderen doğrulaması: {{verdict}}",
    email_auth_partial: "Belirsiz denetimler",
    email_auth_partial_desc:
      "Bazı denetimler {{domain}} için olağan dışı sonuçlar verdi. Bağlantılara ve eklere karşı dikkatli olmak daha güvenlidir.",
    email_auth_failed: "Kimlik doğrulama başarısız",
    email_auth_failed_desc:
      "Bu ileti, {{domain}} tarafından gönderildiğini doğrulayan denetimlerden geçemedi. Sahte olabilir.",
    email_auth_source: "İleti geldiğinde Aster tarafından denetlendi.",
    email_auth_details_label: "Kimlik Doğrulama:",
    email_auth_status_pass: "Başarılı",
    email_auth_status_fail: "Başarısız",
    email_auth_status_none: "Kullanılmıyor",
    email_auth_status_missing: "Denetlenmedi",
    mailed_by_label: "Gönderen sunucu:",
    signed_by_label: "İmzalayan:",
    reply_to_label: "Yanıt adresi:",
    authentication_section: "Kimlik Doğrulama",
    reply_to_other_domain: "Yanıtlar gönderenden farklı bir alan adına gider.",
    mailing_list_label: "E-posta listesi:",
    list_unsubscribe_available: "Abonelikten çıkma bağlantısı var",
    email_auth_summary_authenticated:
      "Denetimler bu iletinin {{domain}} tarafından gönderildiğini doğruladı.",
    email_auth_summary_unverified:
      "Denetimler bu iletinin {{domain}} tarafından gönderildiğini doğrulayamadı.",
    email_auth_summary_unavailable:
      "Bu ileti için kimlik doğrulama sonuçları yok.",
    email_auth_spf_pass:
      "Gönderen sunucu bu alan adı adına e-posta gönderebilir.",
    email_auth_spf_fail:
      "Gönderen sunucu bu alan adı adına e-posta gönderemez.",
    email_auth_dkim_pass:
      "İmza geçerli; ileti imzalandıktan sonra değiştirilmedi.",
    email_auth_dkim_fail:
      "İmza geçersiz veya ileti imzalandıktan sonra değiştirildi.",
    email_auth_dmarc_pass: "İleti, gönderen alan adının politikasına uyuyor.",
    email_auth_dmarc_fail:
      "İleti, gönderen alan adının politikasına uymuyor. Gönderen, iddia ettiği kişi olmayabilir.",
    email_auth_check_none: "Gönderenin alan adı bu denetimi kullanmıyor.",
    email_auth_check_missing: "Bu denetim için sonuç kaydedilmedi.",
    email_auth_check_other: "Denetim olağan dışı bir sonuç verdi: {{value}}.",
    header_help_received:
      "Bu iletinin size ulaşırken geçtiği bir sunucu. En üstteki en yenisidir.",
    header_help_return_path:
      "Geri dönen iletilerin gittiği adres. SPF bu adresin alan adını denetler.",
    header_help_authentication_results:
      "Denetimi yapan sunucunun yazdığı SPF, DKIM ve DMARC sonuçları.",
    header_help_received_spf:
      "SPF sonucu: gönderen sunucunun alan adı adına e-posta gönderip gönderemeyeceği.",
    header_help_dkim_signature:
      "Gönderen alan adının eklediği, iletideki değişiklikleri fark etmeyi sağlayan imza.",
    header_help_arc:
      "Bir yönlendirici veya e-posta listesi iletiyi aktardığında ilk denetim sonuçlarını korur.",
    header_help_message_id: "Gönderenin bu iletiye verdiği benzersiz kimlik.",
    header_help_list_unsubscribe: "Bu e-posta listesinden nasıl çıkılacağı.",
    header_help_spam: "Spam filtresinin kararı ve puanı.",
    header_added_before_aster: "Aster'a ulaşmadan önce eklendi - doğrulanmadı",
    headers_formatted: "Biçimli",
    headers_raw: "Ham",
    headers_view_label: "Üst bilgi görünümü",
    copy_message_id: "Mesaj kimliğini kopyala",
    hide_source: "Kaynağı gizle",
    view_dark_mode: "Karanlık modda görüntüle",
    exit_dark_mode: "Karanlık moddan çık",
    view_all_dark_mode: "Tümünü karanlık modda görüntüle",
    exit_all_dark_mode: "Tümünü karanlık moddan çıkar",
    sent_label: "Gönderildi",
    scheduled_label: "Zamanlandı",
    trashed_label: "Çöpe atıldı",
    spam_label: "Önemsiz",
    spam_tip_general: "Bu ileti Önemsiz klasörünüzde.",
    spam_tip_moved: "Bu ileti ulaştıktan sonra Önemsiz klasörüne taşındı.",
    spam_tip_sender:
      "Bu gönderenden gelen iletilerin Önemsiz klasörüne gitmesini seçtiniz.",
    spam_tip_rule:
      "Kurallarınızdan veya adres ayarlarınızdan biri bu iletiyi Önemsiz klasörüne gönderdi.",
    spam_tip_filter: "Spam filtresi bu iletiyi olası spam olarak işaretledi.",
    spam_tip_filter_unconfirmed:
      "Spam filtresi bu iletiyi işaretledi ve ileti, göndereni doğrulayan denetimlerden geçemedi.",
    spam_tip_caution:
      "Gönderene güvenmiyorsanız bağlantıları veya ekleri açmayın ve kişisel bilgilerinizi paylaşmayın.",
    attachment_chips_more: "+{{count}} daha",
    page_of_total: "Sayfa {{current}} / {{total}}",
    page_jump_newest: "En yeni",
    page_jump_oldest: "En eski",
    page_jump_go_to: "Sayfaya git",
    page_jump_input: "Sayfa numarası",
    page_jump_invalid: "1 ile {{total}} arasında bir sayfa girin",
    total_pages_label: "{{count}} sayfa",
    total_pages_label_one: "{{count}} sayfa",
    loading_preview: "Önizleme yükleniyor…",
    preview_failed: "Önizleme yüklenemedi. Görmek için e-postayı açın.",
    pdf_preview_failed: "Bu PDF burada gösterilemiyor. Açmak için indirin.",
    pdf_password_title: "Bu PDF parola korumalı",
    pdf_password_description:
      "Bu PDF'yi görüntülemek için parolasını girin. Parola bu cihazda kalır.",
    pdf_password_label: "PDF parolası",
    pdf_password_incorrect: "Parola yanlış. Tekrar deneyin.",
    pdf_password_submit: "Aç",
    pdf_password_protected: "Parola korumalı",
    move_n_conversations: "{{ count }} görüşmeyi taşı",
    move_n_conversations_one: "{{count}} görüşmeyi taşı",
    move_n_conversations_other: "{{count}} görüşmeyi taşı",
    view_message: "Mesajı görüntüle",
    open_full_view: "Tam görünümde aç",
    blocking: "Engelleniyor...",
    block: "Engelle",
    unsubscribe_title: "Aboneliği İptal Et",
    unsubscribe_from_sender_title: "{{name}} aboneliğinden çıkılsın mı?",
    unsubscribe_from_list_title: "Bu listeden çıkılsın mı?",
    unsubscribe_one_click_body:
      "Aster Mail abonelikten çıkma isteğini sizin için gönderir.",
    unsubscribe_mailto_body:
      "Aster Mail abonelikten çıkma e-postasını sizin için gönderir.",
    unsubscribe_link_body:
      "Bu gönderici abonelikten çıkma isteklerini kendi web sitesinde işler.",
    unsubscribe_senders_title:
      "{{count}} göndericinin aboneliğinden çıkılsın mı?",
    unsubscribe_senders_title_one:
      "{{count}} göndericinin aboneliğinden çıkılsın mı?",
    unsubscribe_bulk_body:
      "Aster Mail, kabul eden her göndericiye abonelikten çıkma isteği gönderir.",
    manual_unsubscribe_link: "Manuel abonelik iptal bağlantısı:",
    empty_snoozed_title: "Ertelenmiş ileti yok",
    empty_snoozed_subtitle:
      "Ertelenen iletiler gelen kutusuna dönene kadar burada görünür",
    empty_scheduled_title: "Planlanmış e-posta yok",
    empty_scheduled_subtitle:
      "Daha sonra gönderilmek üzere planladığınız e-postalar burada görünür",
    empty_alias_title: "Bu takma ad için henüz e-posta yok",
    empty_alias_subtitle:
      "Bu takma ada gelen veya bu takma addan gönderilen e-postalar burada görünür",
    list_loading: "Yükleniyor",
    list_offline_waiting:
      "Çevrimdışısınız. Yeniden bağlandığınızda postanız yüklenir.",
    list_load_failed_title: "E-postalarınız yüklenmedi",
    block_sender_confirm_message:
      "{{email}} engellensin mi? Bu gönderenden artık e-posta almayacaksınız.",
    block_sender_spam_warning:
      "Bu gönderenden gelen yeni e-postalar Spam klasörüne gider. Engeli daha sonra engelleme listenizden kaldırabilirsiniz.",
    max_composers_warning:
      "Aynı anda en fazla üç yazma penceresi açık tutabilirsiniz. Yeni bir tane başlatmak için birini kapatın. Taslaklarınız kaydedildi.",
    self_destruct_tooltip:
      "Bu e-posta zamanlayıcı sona erdikten sonra kalıcı olarak silinecek",
    unsubscribe_confirm_message:
      "Bu posta listesinden aboneliğiniz iptal edilsin mi?",
    all_on_page_selected: "Bu sayfadaki {{count}} konuşmanın tamamı seçildi.",
    all_on_page_selected_one: "Bu sayfadaki {{count}} konuşma seçildi.",
    select_all_in_folder:
      "{{folder}} klasöründeki {{count}} konuşmanın tamamını seç",
    select_all_in_folder_one: "{{folder}} klasöründeki {{count}} konuşmayı seç",
    select_all_in_folder_unknown: "{{folder}} klasöründeki tüm konuşmaları seç",
    all_in_folder_selected_unknown:
      "{{folder}} klasöründeki tüm konuşmalar seçildi.",
    all_in_folder_selected: "{{count}} konuşmanın tamamı seçildi.",
    all_in_folder_selected_one: "{{count}} konuşma seçildi.",
    reply_subject_prefix: "Yt:",
    reply_from_mismatch_title: "Farklı bir adresten yanıtlansın mı?",
    reply_from_mismatch_message:
      "Bu e-posta {{ received }} adresinde alındı, ancak yanıtınız {{ selected }} adresinden gönderilecek. Farklı bir adresten yanıtlamak bu adresi gönderene açığa çıkarabilir ve yanıt reddedilebilir.",
    reply_from_mismatch_use_received: "Alınan adresi kullan",
    sending_disabled_badge: "Gönderim devre dışı",
    shake_feedback_prompt: "Bir şey çalışmıyor mu? Bize bildirin.",
    shake_feedback_send: "Geri bildirim gönder",
    shake_feedback_dismiss: "Hayır, teşekkürler",
    reply_from_mismatch_banner:
      "Bu e-posta {{ received }} adresine geldi, ancak yanıtınız {{ selected }} adresinden gönderilecek.",
    reply_from_mismatch_banner_switch: "{{ received }} adresinden gönder",
    reply_from_mismatch_send_anyway: "Yine de gönder",
    reply_from_unknown_title: "Gönderen adresini kontrol edin",
    reply_from_unknown_message:
      "Aster bu e-postanın hangi adresinize geldiğini belirleyemiyor. Yanıtınız {{ selected }} adresinden gönderilecek. Farklı bir adresten göndermek için iptal edin ve önce o adresi seçin.",
    forward_subject_prefix: "İlt:",
    forward_as_attachment: "Ek olarak ilet",
    forward_as_attachment_failed: "Bu e-posta eklenemedi. Tekrar deneyin.",
    priority: "Öncelik",
    priority_high: "Yüksek",
    priority_normal: "Normal",
    priority_low: "Düşük",
    high_priority: "Yüksek öncelik",
    low_priority: "Düşük öncelik",
    edit_subject: "Konuyu düzenle",
    reset_subject: "Konuyu sıfırla",
    field_not_editable: "Bu alanı düzenleyemezsiniz",
    reply_quote_header: "{{ date }} tarihinde {{ name }} yazdı:",
    download_file_named: "{{ filename }} dosyasını indir",
    to_recipients_prefix: "{{ recipients }} kişisine",
    received_on_prefix: "{{ address }} adresinde alındı",
    received_via_alias: "{{ address }} takma adresine teslim edildi",
    alias_sender_leaked_title: "Bu adres sızdırılmış veya satılmış olabilir",
    alias_sender_unexpected:
      "{{ domain }}, {{ address }} için kaydettiğiniz web sitelerinden biri değil.",
    alias_sender_ghost:
      "{{ domain }}, {{ address }} hayalet takma adınıza yazdı ancak siz bu konuşmada hiç yazmadınız.",
    alias_sender_disable: "Bu adresi kapat",
    alias_sender_approve: "Bu gönderen güvenilir",
    exact_sent: "Gönderildi: {{ date }}",
    exact_received: "Alındı: {{ date }}",
    forwarded_via: "{{ address }} üzerinden",
    forwarded_by_label: "Yönlendiren",
    new_reaction: "Yeni tepki",
    load_external_content: "Harici içerik yükle",
    external_content_hidden: "Harici içerik gizlendi",
    show_external_content: "İçeriği göster",
    trackers_blocked_count: "Engellenen izleyiciler: {{count}}",
    trackers_stay_blocked: "İçerik gösterildiğinde izleyiciler engelli kalır.",
    always_load_images_from: "{{domain}} görsellerini her zaman yükle",
    image_loading_settings: "Görsel ayarları",
    image: "görsel",
    images: "görseller",
    tracker: "izleyici",
    trackers: "izleyiciler",
    font: "yazı tipi",
    fonts: "yazı tipleri",
    stylesheet: "stil sayfası",
    trash_auto_delete_notice:
      "İletiler, Çöp Kutusu'na taşındıktan {{ days }} gün sonra silinir.",
    spam_auto_delete_notice:
      "Önemsiz klasöründeki iletiler {{ days }} gün sonra silinir.",
    trash_auto_delete_notice_family:
      "İletiler, aile yöneticisinin ayarına göre Çöp Kutusu'na taşındıktan {{ days }} gün sonra silinir.",
    spam_auto_delete_notice_family:
      "Önemsiz klasöründeki iletiler, aile yöneticisinin ayarına göre {{ days }} gün sonra silinir.",
    insert_link_title: "Bağlantı Ekle",
    add_link_to_selection: '"{{text}}" için bağlantı ekle',
    url_label: "URL",
    link_text_optional: "Bağlantı metni (isteğe bağlı)",
    advanced_search: "Gelişmiş",
    search_scope_label: "Ara",
    search_scope_all: "Tüm Postalar",
    search_from_placeholder: "ad@ornek.com",
    search_to_placeholder: "ad@ornek.com",
    search_subject_placeholder: "Konudaki kelimeler",
    search_has_words_placeholder: "İletinin herhangi bir yerindeki kelimeler",
    search_does_not_have_placeholder: "Hariç tutulacak kelimeler",
    search_has_words: "Şu kelimeleri içeriyor",
    search_section_message: "Mesaj",
    search_section_filters: "Filtreler",
    search_does_not_have: "İçermiyor",
    search_size_label: "Boyut",
    search_size_op: "Boyut karşılaştırıcısı",
    search_size_unit: "Boyut birimi",
    search_size_greater: "büyük",
    search_size_less: "küçük",
    search_date_within: "Tarih aralığı",
    search_within_any: "Herhangi bir zaman",
    search_within_1_day: "1 gün",
    search_within_3_days: "3 gün",
    search_within_1_week: "1 hafta",
    search_within_2_weeks: "2 hafta",
    search_within_1_month: "1 ay",
    search_within_3_months: "3 ay",
    search_within_6_months: "6 ay",
    search_within_1_year: "1 yıl",
    search_message_content: "Mesaj içeriğinde ara",
    create_filter: "Filtre oluştur",
    search_placeholder_hint: "Posta, kişi ve klasörlerde ara",
    try_adjusting_filters:
      "Filtrelerinizi ayarlamayı veya başka bir şey aramayı deneyin",
    no_emails_match_query: '"{{query}}" ile eşleşen e-posta yok',
    showing_results_for: '"{{corrected}}" için sonuçlar gösteriliyor',
    search_instead_for: 'Bunun yerine "{{original}}" ara',
    more_folders_count: "+{{count}} daha fazla klasör",
    folder_item_count: "{{count}} öğe",
    folder_item_count_singular: "{{count}} öğe",
    indexing_messages: "Mesajlar dizinleniyor...",
    message_download_status:
      "Mesaj indirme durumu: {{total}} mesajdan {{done}} tanesi",
    message_download_count: "İndirilen mesajlar: {{done}}",
    estimated_time_remaining: "Tahmini kalan süre: {{duration}}",
    download_paused: "İndirme duraklatıldı",
    pause_download_action: "Duraklat",
    resume_download_action: "Devam et",
    search_index_title: "E-postalar dizinleniyor",
    search_index_paused_title: "Dizinleme duraklatıldı",
    search_index_progress: "{{done}} / {{total}} dizinlendi",
    search_index_progress_unknown: "{{done}} dizinlendi",
    search_index_why:
      "E-postalarınız uçtan uca şifreli olduğundan yalnızca cihazınız içinde arama yapabilir. Aster ileti listenizi indirir ve göndereni, konuyu ve tarihi bu tarayıcıda saklanan özel bir dizine çözer. Dizin, oturum açtığınız her tarayıcı veya cihaz için bir kez oluşturulur, sonra e-posta geldiğinde, değiştiğinde veya silindiğinde sessizce güncellenir. Sonuçlar işlem sürerken görünür ve işlemi istediğiniz zaman duraklatabilirsiniz.",
    search_index_why_content:
      "İçerik araması açık olduğundan ileti metni de dizine eklenir. Bu daha uzun sürer ve bu cihazda daha fazla depolama alanı kullanır.",
    search_index_resume: "Devam et",
    search_searching_title: "E-postalarınızda aranıyor",
    search_index_preparing: "Özel dizininiz hazırlanıyor",
    search_index_eta_under_minute: "Bir dakikadan az kaldı",
    search_index_eta_minutes: "Yaklaşık {{value}} dakika kaldı",
    search_index_eta_minutes_one: "Yaklaşık {{value}} dakika kaldı",
    search_index_eta_hours: "Yaklaşık {{value}} saat kaldı",
    search_index_eta_hours_one: "Yaklaşık {{value}} saat kaldı",
    search_index_live_hint: "Eşleşmeler bulunur bulunmaz görünür.",
    search_searching_more: "Daha fazla e-postada aranıyor",
    search_index_why_label: "Aramanın neden bir dizine ihtiyacı var",
    searching_message_content: "Mesaj içeriğinde ara",
    search_taking_too_long: "Arama çok uzun sürüyor",
    search_refine_terms:
      "Aramanızı daha belirgin terimlerle daraltmayı deneyin.",
    refine_your_search_action: "Aramanızı daraltın",
    turn_off_indexing_action: "Dizinlemeyi kapat",
    search_message_content_help: "Mesaj içeriği araması hakkında",
    search_message_content_help_body:
      "Mesajlarınız uçtan uca şifrelidir, bu nedenle metinleri aranabilmesi için bu cihaza indirilip dizinlenmesi gerekir. Bu önemli miktarda depolama kullanabilir. Dizin bu cihazdan asla çıkmaz ve oturumu kapattığınızda silinir.",
    op_search_by_sender: "Gönderene göre ara",
    op_search_by_recipient: "Alıcıya göre ara",
    op_search_in_subject: "Konuda ara",
    op_has_attachments: "Eki var",
    op_has_pdf: "PDF eki var",
    op_has_image: "Görsel eki var",
    op_has_document: "Belge eki var",
    op_has_spreadsheet: "Elektronik tablo eki var",
    op_has_video: "Video eki var",
    op_has_audio: "Ses eki var",
    op_has_archive: "Arşiv eki var",
    op_unread_emails: "Okunmamış e-postalar",
    op_starred_emails: "Yıldızlı e-postalar",
    op_read_emails: "Okunmuş e-postalar",
    op_in_inbox: "Gelen kutusunda",
    op_in_sent: "Gönderilenler klasöründe",
    op_in_trash: "Çöp kutusunda",
    op_in_drafts: "Taslaklar klasöründe",
    chip_any_time: "Herhangi bir zaman",
    chip_last_7_days: "Son 7 gün",
    chip_last_30_days: "Son 30 gün",
    chip_last_6_months: "Son 6 ay",
    chip_last_year: "Son yıl",
    chip_older_than_year: "Bir yıldan eski",
    chip_custom_range: "Özel aralık",
    chip_has_attachment: "Eki var",
    chip_attachment_image: "Resim",
    chip_attachment_document: "Belge",
    chip_attachment_pdf: "PDF",
    chip_attachment_video: "Video",
    chip_is_unread: "Okunmamış",
    chip_name_or_email: "Ad veya e-posta",
    chip_no_people: "Eşleşen kişi yok",
    chip_advanced_search: "Gelişmiş arama",
    chip_everywhere: "Her yerde",
    chip_everywhere_hint: "Spam ve Çöp dahil",
    spam_trash_hidden_notice:
      "Spam ve Çöp Kutusundaki bazı mesajlar aramanızla eşleşiyor.",
    search_index_partial:
      "E-postalarınız bu cihazda henüz tamamen dizine eklenmedi, bu nedenle bazı iletiler bu sonuçlarda eksik olabilir.",
    search_index_incomplete:
      "Arama dizininizin bir bölümü bu cihazda okunamadı, bu nedenle bu sonuçlarda bazı mesajlar eksik olabilir.",
    view_spam_trash_messages: "Mesajları görüntüle",
    search_scope_anywhere: "Posta, spam ve çöp kutusu",
    op_in_anywhere: "Spam ve çöp kutusu dahil her yerde",
    op_before_date: "Tarihten önce (YYYY-AA-GG)",
    op_after_date: "Tarihten sonra (YYYY-AA-GG)",
    op_from_today: "Bugünden",
    op_from_yesterday: "Dünden",
    op_from_this_week: "Bu haftadan",
    op_from_last_week: "Geçen haftadan",
    op_from_this_month: "Bu aydan",
    op_from_last_month: "Geçen aydan",
    op_larger_than: "Belirtilen boyuttan büyük (örn. 5mb)",
    op_smaller_than: "Belirtilen boyuttan küçük (örn. 1mb)",
    op_size_range: "Boyut aralığı (örn. 1mb-10mb)",
    op_search_filename: "Ek dosya adında ara",
    op_search_by_label: "Etikete göre ara",
    op_search_by_folder: "Klasöre göre ara",
    op_search_by_message_id: "Mesaj kimliğine göre ara",
    op_exclude_sender: "Göndericiden hariç tut",
    op_without_attachments: "Eksiz",
    keep_subscription: "Aboneliği koru",
    open_unsubscribe_page: "Abonelik iptal sayfasını aç",
    tracking_protection: "İzleme Koruması",
    spy_pixels_blocked: "Gözetleme pikselleri engellendi",
    links_cleaned: "Bağlantılar temizlendi",
    email_is_clean: "Bu e-postada izleme öğesi tespit edilmedi.",
    param_removed_from_n_links:
      "{{param}} parametresi {{count}} bağlantıdan kaldırıldı",
    n_blocked: "{{count}} engellendi",
    official_sender: "Resmi Aster adresi",
    official_sender_desc:
      "Bu mesaj resmi bir Aster adresinden gönderildi. Aster parolanızı veya kurtarma ifadenizi asla e-posta ile istemez.",
    system_sender_no_replies:
      "Bu adres otomatik mesajlar gönderir ve yanıt alamaz.",
    message_details: "Mesaj ayrıntıları",
    message_headers: "Mesaj başlıkları",
    message_id_label: "Mesaj Kimliği:",
    size_label: "Boyut:",
    encryption_label: "Şifreleme:",
    format_label: "Biçim:",
    format_html: "HTML",
    format_plain_text: "Düz metin",
    format_html_and_plain_text: "HTML ve düz metin",
    location_label: "Konum:",
    zero_access_encrypted: "Uçtan uca şifreli",
    download_headers: "İndir",
    copy_headers: "Kopyala",
    headers_copied: "Başlıklar kopyalandı",
    no_raw_headers: "Bu mesaj için ham başlıklar mevcut değil.",
    show_headers: "Tam başlıkları göster",
    hide_headers: "Başlıkları gizle",
    show_trimmed_content: "Kırpılan içeriği göster",
    bounced: "Geri döndü",
    delivered: "Teslim edildi",
    n_messages: "{{ count }} mesaj",
    attachment_singular: "Ek",
    load_attachments: "Ekleri yükle",
    forwarded_count: "{{ count }} yönlendirildi",
    forwarded_count_k: "{{ count }}k yönlendirildi",
    last_forwarded: "Son: {{ date }}",
    notification_new_email: "{{ sender }} tarafından yeni e-posta",
    notification_reply: "{{ sender }} yanıtladı",
    notification_mention: "{{ sender }} sizi bahsetti",
    filter_not_prefix: "Değil ",
    filter_from: "Kimden: {{ value }}",
    filter_to: "Kime: {{ value }}",
    filter_contact: "Kişi: {{ value }}",
    filter_subject: "Konu: {{ value }}",
    filter_no_attachments: "Ek yok",
    filter_has_type: "{{ type }} var",
    filter_no_type: "{{ type }} yok",
    filter_type_pdf: "PDF",
    filter_type_image: "Görsel",
    filter_type_document: "Belge",
    filter_type_spreadsheet: "Elektronik Tablo",
    filter_type_video: "Video",
    filter_type_audio: "Ses",
    filter_type_archive: "Arşiv",
    filter_read: "Okunmuş",
    filter_not_starred: "Yıldızsız",
    filter_in: "İçinde: {{ value }}",
    filter_before: "Önce: {{ value }}",
    filter_after: "Sonra: {{ value }}",
    filter_date: "Tarih: {{ value }}",
    filter_label: "Etiket: {{ value }}",
    filter_folder: "Klasör: {{ value }}",
    filter_filename: "Dosya adı: {{ value }}",
    filter_id: "Kimlik: {{ value }}",
    filter_larger: "Daha büyük: {{ value }}",
    filter_smaller: "Daha küçük: {{ value }}",
    filter_size: "Boyut: {{ value }}",
    sort_by: "Sıralama ölçütü",
    sort_date: "Tarih",
    sort_field_sender: "Gönderen",
    sort_field_subject: "Konu",
    sort_field_size: "Boyut",
    sort_a_to_z: "A'dan Z'ye",
    sort_z_to_a: "Z'den A'ya",
    sort_largest_first: "Önce en büyük",
    sort_smallest_first: "Önce en küçük",
    sort_waiting_for_index:
      "Arama dizinlemeyi bitirdiğinde kullanılabilir (%{{percent}})",
    sort_not_with_categories: "Gelen kutusu kategorileriyle kullanılamaz",
    sort_only_by_date_here: "Burada yalnızca tarihe göre",
    list_load_more_failed: "Daha fazla e-posta yüklenemedi.",
    newest_first: "Önce en yeni",
    oldest_first: "Önce en eski",
    archive_conversation_count: "Konuşmayı arşivle ({{count}} ileti)",
    move_conversation_to_trash_count:
      "Konuşmayı çöp kutusuna taşı ({{count}} ileti)",
    translation_unsupported: "{{language}} henüz desteklenmiyor.",
    translation_unsupported_info_title: "Bu neden çevrilmedi",
    translation_unavailable_info_title: "Bu neden çevrilmedi",
    translation_unsupported_info_body:
      "Çeviri tamamen cihazınızda çalışır, bu yüzden yalnızca Aster’ın sunduğu dil paketleriyle çalışır. {{language}} için henüz paket yok ve sunucuya hiçbir şey gönderilmedi.",
    translation_unsupported_info_body_list:
      "Çeviri tamamen cihazınızda çalışır, bu yüzden yalnızca Aster’ın sunduğu dil paketleriyle çalışır. {{language}} için henüz paket yok. Şu anda kullanılabilir: {{languages}}. Sunucuya hiçbir şey gönderilmedi.",
    translation_unavailable_info_body:
      "Cihazdaki çevirmen bu iletiyi tamamlayamadı. Bu durum, dil paketi hâlâ indiriliyorsa, ileti birkaç dili karıştırıyorsa ya da çoğunlukla adlardan, sayılardan ve bağlantılardan oluşuyorsa ortaya çıkabilir. Sunucuya hiçbir şey gönderilmedi.",
    more_folders_count_one: "+{{count}} klasör daha",
    more_folders_count_other: "+{{count}} klasör daha",
    more_messages_count: "{{count}} ileti daha",
    more_messages_count_one: "{{count}} ileti daha",
    more_messages_count_other: "{{count}} ileti daha",
    reply_to_name: "{{name}} kişisine yanıt",
    reply_all_to_name: "{{name}} ve herkese yanıt",
    forward_message_heading: "İletiyi ilet",
    param_removed_from_n_links_one:
      "{{param}}, {{count}} bağlantıdan kaldırıldı",
    param_removed_from_n_links_other:
      "{{param}}, {{count}} bağlantıdan kaldırıldı",
    confirm_bulk_action_count_description:
      "Bu işlem {{count}} e-postanın tümünü etkiler.",
    confirm_bulk_action_count_description_other:
      "Bu işlem {{count}} e-postanın tümünü etkiler.",
    confirm_bulk_action_scope_description:
      "Bu işlem {{scope}} içindeki {{count}} e-postanın tümünü etkiler.",
    confirm_bulk_action_scope_description_other:
      "Bu işlem {{scope}} içindeki {{count}} e-postanın tümünü etkiler.",
    remove_from_folder: "Klasörden çıkar",
    sender_rule_confirm: "Kuralı oluştur",
    sender_rule_created:
      "Bu gönderenden gelen yeni iletiler artık {{category}} kategorisine gelir.",
    sender_rule_offer:
      "{{sender}} kişisinden gelen iletileri sık sık {{category}} kategorisine taşıyorsunuz. Bu otomatik yapılsın mı?",
    category_future_prompt_one:
      "{{category}} kategorisine taşındı. {{sender}} göndericisinden gelecek iletiler için de bunu yapmak ister misiniz?",
    category_future_prompt_many:
      "{{category}} kategorisine taşındı. Bu {{count}} göndericiden gelecek iletiler için de bunu yapmak ister misiniz?",
    category_future_done_one:
      "{{sender}} göndericisinden gelecek iletiler {{category}} kategorisine gidecek.",
    category_future_done_many:
      "Bu {{count}} göndericiden gelecek iletiler {{category}} kategorisine gidecek.",
    screener_everyone_at: "@{{domain}} adresindeki herkes",
    screener_result_let_in:
      "{{who}} kabul edildi. {{count}} e-posta {{place}} klasörüne taşındı.",
    screener_result_let_in_one:
      "{{who}} kabul edildi. {{count}} e-posta {{place}} klasörüne taşındı.",
    screener_result_blocked:
      "{{who}} engellendi. {{count}} e-posta Çöp Kutusu'na taşındı.",
    screener_result_blocked_one:
      "{{who}} engellendi. {{count}} e-posta Çöp Kutusu'na taşındı.",
    screener_result_spam:
      "{{who}} Önemsiz'e gönderildi. {{count}} e-posta Önemsiz'e taşındı.",
    screener_result_spam_one:
      "{{who}} Önemsiz'e gönderildi. {{count}} e-posta Önemsiz'e taşındı.",
    screener_sender_gone: "Bu gönderen başka bir cihazda zaten işlendi.",
    screener_undo_failed: "Geri alınamadı. Tekrar deneyin.",
    screener_banner_title: "{{count}} yeni gönderen bekliyor",
    screener_banner_title_one: "{{count}} yeni gönderen bekliyor",
    screener_banner_body:
      "Siz karar verene kadar e-postaları bekletiliyor. En eskisi {{count}} gündür bekliyor.",
    screener_banner_body_one:
      "Siz karar verene kadar e-postaları bekletiliyor. En eskisi {{count}} gündür bekliyor.",
    screener_banner_body_today:
      "Siz karar verene kadar e-postaları bekletiliyor. En eskisi bugün geldi.",
    screener_review: "Gönderenleri incele",
    screener_title: "Yeni gönderenler",
    screener_subtitle:
      "{{count}} bekliyor, en eskiler önce. Gönderenler kararınızı asla öğrenmez.",
    screener_subtitle_one:
      "{{count}} bekliyor. Gönderenler kararınızı asla öğrenmez.",
    screener_back_to_inbox: "Gelen Kutusu'na dön",
    screener_let_in: "Kabul et",
    screener_block: "Engelle",
    screener_let_in_options: "{{name}} için kabul seçenekleri",
    screener_block_options: "{{name}} için engelleme seçenekleri",
    screener_menu_who: "Kim",
    screener_menu_deliver_to: "Teslim yeri",
    screener_menu_their_mail: "E-postaları",
    screener_only_address: "Yalnızca {{address}}",
    screener_everyone_at_domain: "@{{domain}} adresindeki herkes",
    screener_block_completely: "Tamamen engelle",
    screener_block_completely_hint:
      "Bekleyen e-postalar Çöp Kutusu'na taşınır. Sonrakiler teslim edilmez.",
    screener_block_spam: "Önemsiz'e gönder",
    screener_block_spam_hint: "Bekleyen ve sonraki e-postalar Önemsiz'e gider.",
    screener_waiting_days: "{{count}} gündür bekliyor",
    screener_waiting_days_one: "{{count}} gündür bekliyor",
    screener_waiting_today: "Bugün geldi",
    screener_show_all: "{{count}} e-postanın tümünü göster",
    screener_show_fewer: "Daha az göster",
    screener_more_hidden: "{{count}} e-posta daha burada gösterilemiyor.",
    screener_more_hidden_one: "{{count}} e-posta daha burada gösterilemiyor.",
    screener_no_preview: "Bu e-posta burada gösterilemiyor.",
    screener_read_only:
      "Düz metin olarak gösteriliyor. Gönderen kabul edilene kadar bağlantılar ve görseller kapalı kalır.",
    screener_empty_title: "Bekleyen kimse yok",
    screener_empty_body: "Yeni gönderenler burada ve Gelen Kutusu'nda görünür.",
    screener_off_title: "Gönderen filtresi kapalı",
    screener_off_body:
      "Size daha önce yazmamış kişilerden gelen e-postaları bekletmek için açın.",
    screener_open_settings: "Filtre ayarları",
    screener_load_failed: "Yeni gönderenler yüklenemedi.",
    screener_shortcut_let_in: "Kabul et",
    screener_shortcut_block: "Engelle",
    screener_shortcut_move: "Sonraki veya önceki",
    screener_shortcut_undo: "Geri al",
    screener_deciding: "Seçiminiz kaydediliyor",
    screener_more_choices: "{{name}} için diğer seçenekler",
  },
  auth: {
    mail_mobile_platforms: "iPhone, iPad ve Android",
    mail_desktop_platforms: "Windows, Mac ve Linux",
    download_apps_sync_note:
      "E-postalarınız, kişileriniz ve ayarlarınız oturum açtığınız her cihazda eşitlenir.",
    custom_domain_later_note:
      "Daha sonra Ayarlar’dan bir alan adı ekleyebilirsiniz.",
    notifications_private_note:
      "Hangi bildirimleri alacağınızı istediğiniz zaman Ayarlar’dan seçebilirsiniz.",
    turn_on_notifications: "Bildirimleri aç",
    recovery_codes_only_way:
      "Aster parolanızı göremez ve e-postalarınızı okuyamaz. Parolanızı unutursanız hesabınızı kurtarmak için bu kodlara ihtiyacınız olur.",
    password_requirements: "Parola gereksinimleri",
    account_chooser_title: "Bir hesap seçin",
    account_chooser_body:
      "Bu adres, bu cihazda oturum açılmış hiçbir hesapla eşleşmiyor. Devam etmek için bir hesap seçin.",
    account_chooser_signed_out_body:
      "Devam etmek için bu cihazda kayıtlı bir hesap seçin.",
    account_chooser_empty: "Bu cihazda oturum açılmış hesap yok.",
    passkey_verification: "Passkey ile Doğrula",
    use_passkey_or_key:
      "Bu cihazdaki, parola yöneticinizdeki veya güvenlik anahtarınızdaki geçiş anahtarını kullanın",
    use_passkey_instead: "Bunun yerine passkey kullan",
    sign_in: "Giriş Yap",
    sign_out: "Çıkış yap",
    sign_up: "Kayıt Ol",
    your_accounts: "Hesaplarınız",
    greeting: "Merhaba, {{name}}",
    greeting_morning: "Günaydın",
    greeting_afternoon: "İyi öğleden sonralar",
    greeting_evening: "İyi akşamlar",
    greeting_comma: ",",
    greeting_night: "Geç saatler",
    manage_account: "Aster hesabını yönet",
    sign_out_all: "Tüm hesaplardan çıkış yap",
    session_expired_tag: "Oturum sona erdi",
    default_account: "Varsayılan",
    change_photo: "Fotoğrafı değiştir",
    add_another_account: "Başka bir hesap ekle",
    resubscribe_to_aster: "Aster'a yeniden abone ol",
    switch_to_account: "Bu hesaba geç",
    remove_account: "Bu cihazdan kaldır",
    account_limit_for_plan:
      "Planınız en fazla {{max}} oturum açık hesaba izin verir. Daha fazlasını eklemek için yükseltin.",
    email: "E-posta",
    password: "Parola",
    confirm_password: "Parolayı Onayla",
    forgot_password: "Parolanızı mı unuttunuz?",
    reset_password: "Parolayı Sıfırla",
    remember_me: "Beni hatırla",
    create_account: "Hesap Oluştur",
    already_have_account: "Zaten bir hesabınız var mı?",
    dont_have_account: "Hesabınız yok mu?",
    terms_of_service: "Hizmet Şartları",
    privacy_policy: "Gizlilik Politikası",
    username: "Kullanıcı adı",
    sign_in_to_aster: "Aster'e giriş yapın",
    enter_credentials: "Hesabınıza erişmek için kimlik bilgilerinizi girin",
    signing_in: "Giriş yapılıyor...",
    keep_signed_in: "Oturumu açık tut",
    back_to_inbox: "Gelen kutusuna dön",
    back_to_link_device: "Cihaz bağla ekranına dön",
    enter_password_placeholder: "Parolanızı girin",
    authenticating: "Kimlik doğrulanıyor...",
    fetching_auth_data: "Kimlik doğrulama verileri alınıyor...",
    verifying_credentials: "Kimlik bilgileri doğrulanıyor...",
    sign_in_enhanced_unavailable:
      "Aster Mail bu hesap için gelişmiş oturum açma korumasını kullanamadı, bu nedenle henüz oturum açmadınız. Parolanızı başka bir cihazda değiştirdiyseniz standart korumayla devam etmek için yeniden oturum açın.",
    sign_in_older_method_requested:
      "Sunucu bu cihazdan hesabınız için eski oturum açma yöntemini kullanmasını istedi, bu nedenle henüz oturum açmadınız. Şifrenizi başka bir cihazda değiştirmediyseniz bu durum yaşanmamalıdır. Değiştirdiyseniz devam etmek için tekrar oturum açın. Değiştirmediyseniz bu cihazda oturum açmayın ve destek ekibiyle iletişime geçin.",
    sign_in_standard_protection:
      "Gelişmiş oturum açma koruması şu anda kullanılamıyor, bu yüzden standart korumayla oturum açtınız.",
    sign_in_enhanced_required:
      "Aster Mail gelişmiş oturum açma korumasını kullanamadı, bu nedenle oturum açmadınız. Bu cihaz bu hesapta yalnızca gelişmiş korumayla oturum açar. Birkaç dakika sonra yeniden deneyin.",
    checkout_link_expired:
      "Bu oturum açma bağlantısının süresi doldu. Kullanıcı adınız ve parolanızla oturum açın.",
    decrypting_vault: "Anahtar kasanız çözülüyor...",
    getting_user_info: "Kullanıcı bilgileri alınıyor...",
    checkout_confirm_title: "Oturum açmayı tamamlayın",
    checkout_confirm_description:
      "Satın alma işleminiz tamamlandı. Posta kutunuzu açmak için {{email}} olarak devam edin.",
    checkout_confirm_description_crypto:
      "Hesabınız hazır. Ödemeyi tamamlamak için {{email}} olarak devam edin.",
    enter_backup_code: "Yedek Kodu Girin",
    backup_code_length_error:
      "Yedek kod 12 karakter uzunluğundadır (eski kodlar için 8). Kodu kontrol edin ve tekrar deneyin.",
    two_fa_temporarily_locked:
      "Çok fazla başarısız deneme. İki adımlı doğrulama yaklaşık 15 dakika kilitlendi.",
    two_fa_code_already_used:
      "Bu kod az önce kullanıldı. Kimlik doğrulayıcı uygulamanız yeni bir kod gösterene kadar bekleyip tekrar deneyin.",
    too_many_2fa_attempts:
      "Çok fazla 2FA denemesi. Birkaç dakika bekleyip tekrar deneyin.",
    sign_in_session_expired:
      "Oturum açma süreniz doldu. Geri dönüp tekrar giriş yapın.",
    backup_codes_remaining_after_login: "{{count}} yedek kod kaldı",
    backup_codes_remaining_after_login_one: "{{count}} yedek kod kaldı",
    backup_code_description:
      "Giriş yapmak için yedek kodlarınızdan birini girin",
    backup_code_single_use: "Her yedek kod yalnızca bir kez kullanılabilir",
    backup_code_placeholder: "XXXX-XXXX-XXXX",
    use_authenticator_instead:
      "Bunun yerine kimlik doğrulama uygulamasını kullan",
    recovery_code_in_backup_field:
      "Bu bir yedek kod değil, kurtarma kodudur. Kullanmak için parolanızı kurtarma kodunuzla sıfırlayın.",
    reset_with_recovery_code: "Kurtarma koduyla sıfırla",
    no_backup_codes_title: "Geçiş anahtarı olmadan oturum aç",
    no_backup_codes_description:
      "Yedek kodlar bir kimlik doğrulama uygulamasıyla birlikte verilir ve bu hesap böyle bir uygulama kullanmıyor. Geçiş anahtarınız olmadan oturum açmak için parolanızı kurtarma kodlarınızdan biriyle sıfırlayın. E-postalarınız, kişileriniz ve ayarlarınız olduğu gibi kalır ve ardından yeni bir geçiş anahtarı ekleyebilirsiniz.",
    try_passkey_again: "Geçiş anahtarını yeniden dene",
    two_factor_auth_title: "İki Faktörlü Kimlik Doğrulama",
    enter_2fa_code: "Kimlik doğrulama uygulamanızdaki 6 haneli kodu girin",
    use_backup_code_instead: "Bunun yerine yedek kod kullan",
    recovery_codes_warning:
      "Kurtarma kodları olmadan, parolanızı unutursanız kimse bu hesaba sizi geri sokamaz ve şifreli verileriniz kalıcı olarak kaybolur. Bunları kaydetmeden devam edilsin mi?",
    create_aster_account: "Aster hesabınızı oluşturun",
    create_your_free_account: "Ücretsiz hesabınızı oluşturun",
    one_account_all_services:
      "Tüm Aster hizmetleri için tek hesap. Ücretsiz, güvenli ve gizli.",
    create_free_account: "Ücretsiz hesap oluştur",
    sign_in_existing: "Mevcut hesaba giriş yap",
    your_new_aster_address: "Yeni Aster Mail adresiniz",
    profile_color: "Profil rengi",
    secure_your_account: "Hesabınızı güvence altına alın",
    create_strong_password:
      "Hesabınızı korumak için güçlü bir parola oluşturun",
    setting_up_account: "Hesabınız kuruluyor",
    save_recovery_codes: "Kurtarma kodlarınızı kaydedin",
    store_codes_safely:
      "Bunları parola yöneticisi veya çıktı gibi güvenli bir yerde saklayın. Her kod bir kez çalışır.",
    download_key: "Anahtarı İndir",
    download_as_text: "Metin Olarak İndir",
    recovery_download_failed: "Dosya indirilemedi. Tekrar deneyin.",
    add_backup_email: "Yedek e-posta ekle",
    skip_for_now: "Şimdilik atla",
    create_your_account: "Hesabınızı oluşturun",
    welcome_workspace_subtitle:
      "Aster'e hoş geldin. Başlamak için bir kullanıcı adı seç.",
    username_placeholder: "Kullaniciadi",
    switch_domain: "Alan adını değiştir",
    sign_in_domain_hint:
      "Adresindeki alan adını seç. Emin değilsen ikisi de çalışır.",
    terms_footer_continue:
      "Devam ederek Aster'in aşağıdaki belgelerini okuduğunu ve kabul ettiğini onaylarsın:",
    terms_footer_next:
      "Yukarıdaki İleri düğmesine tıklayarak Aster'in aşağıdaki belgelerini okuduğunu ve kabul ettiğini onaylarsın:",
    create_a_password: "Bir parola oluştur",
    recommend_strong_password:
      "Büyük ve küçük harf ile bir rakam içeren en az 12 karakter kullan",
    downloading: "İndiriliyor...",
    copy_key: "Anahtarı kopyala",
    copy_codes: "Kodları kopyala",
    copy_codes_to_clipboard: "Panoya kopyala",
    password_recovery_email: "Parola kurtarma e-postası",
    recovery_email_step_desc:
      "Kurtarma kodlarınızı kaybederseniz hesabınıza geri dönebilmek için bir e-posta adresi ekleyin.",
    download_apps_title: "Mobil ve masaüstü uygulamalarını indir",
    download_apps_desc: "Gelen kutunu her cihazda yanında taşı.",
    mail_mobile: "Mail Mobile",
    mail_mobile_desc: "Telefonunda şifreli e-postaları oku ve gönder.",
    mail_desktop: "Mail Desktop",
    mail_desktop_desc: "Windows, macOS ve Linux için masaüstü uygulaması.",
    notifications_step_title: "Tarayıcı bildirimlerini aç",
    notifications_step_desc:
      "Bu sekme arka plandayken bile yeni e-posta geldiğinde bildirim al.",
    notifications_turned_on: "Bildirimler açık",
    notifications_blocked_hint:
      "Bildirimler engellenmiş. Açmak için tarayıcı ayarlarından bu site için bildirimlere izin ver.",
    notifications_sample_body:
      "Yeni e-posta geldiğinde bunun gibi bir bildirim alırsın.",
    notification_preview_title: "Yeni mesaj",
    notification_preview_body: "Gelen kutunuzda yeni bir mesaj var.",
    turn_on: "Aç",
    addresses_step_title: "Farklı amaçlar için adresler oluşturun",
    addresses_step_desc:
      "İş, bültenler veya alışveriş için ek adresler ekleyin. Hepsi aynı gelen kutusuna düşer.",
    address_n: "Adres {{n}}",
    address_must_begin_end_alphanumeric:
      "E-posta adresi bir harf veya rakamla başlamalı ve bitmelidir.",
    addresses_step_check_failed:
      "Güvenlik denetimi tamamlanmadı. Tekrar deneyin veya bu adımı atlayın.",
    custom_domain_step_title: "Adresinizi özel bir alan adıyla kişiselleştirin",
    custom_domain_step_desc:
      "Size ait bir alan adındaki adresten e-posta gönderin ve alın.",
    custom_domain_own: "Zaten sahip olduğunuz bir alan adını kurun",
    custom_domain_own_desc:
      "Herhangi bir kayıt şirketinden bir alan adını birkaç dakikada bağlayın.",
    custom_domain_new: "Yeni bir alan adı alın",
    custom_domain_new_desc:
      "Aster'den ayrılmadan bir alan adı arayın ve satın alın.",
    recovery_email_required_gate_title: "Kurtarma e-postası gerekli",
    recovery_email_required_gate_desc:
      "Ek hesap oluşturmak için bir kurtarma e-postası gereklidir. Bu, tüm hesaplarınızı korumaya yardımcı olur.",
    username_min_length: "En az 3 karakter kullanın",
    username_max_length: "40 karakterden az kullanın.",
    username_alphanumeric:
      "Harf, rakam ve nokta kullanın. Nokta başta, sonda veya art arda olamaz.",
    username_not_available:
      "Bu kullanıcı adı kullanılamıyor. Başka bir ad deneyin.",
    password_req_length: "En az 8 karakter",
    password_req_uppercase: "Bir büyük harf",
    password_req_lowercase: "Bir küçük harf",
    password_req_number: "Bir rakam",
    password_max_length_register: "128 karakterden az kullanın.",
    password_invalid_chars: "Yalnızca standart klavye karakterleri kullanın.",
    password_error_length: "Parolan için en az 8 karakter kullan.",
    password_error_length_register: "Parolan için en az 12 karakter kullan.",
    complete_captcha_first: "Devam etmek için güvenlik denetimini tamamla.",
    password_error_uppercase: "En az bir büyük harf ekleyin.",
    password_error_lowercase: "En az bir küçük harf ekleyin.",
    password_error_number: "En az bir rakam ekleyin.",
    password_hint_length: "12 veya daha fazla karakter kullan",
    password_hint_case: "Büyük ve küçük harf ekle",
    password_hint_number: "En az bir rakam ekle",
    password_hint_confirm: "Onaylamak için tekrar gir",
    password_hint_good: "Parolan uygun",
    password_rule_length: "En az 12 karakter",
    password_rule_case: "Büyük ve küçük harfler",
    password_rule_number: "En az bir rakam",
    passwords_match: "Parolalar eşleşiyor",
    download_codes_pdf: "PDF olarak indir",
    passwords_do_not_match_register: "Parolalar eşleşmiyor. Yeniden girin.",
    registration_failed:
      "Kayıt tamamlanmadı ve hesap oluşturulmadı. Baştan başlayıp tekrar deneyin.",
    recovery_codes_copied: "Kurtarma kodları kopyalandı",
    recovery_code_copied: "Kurtarma kodu kopyalandı",
    click_eye_reveal: "Kodları görmek için önce göz simgesine tıklayın",
    continue_without_download: "İndirmeden devam et",
    please_enter_recovery_email:
      "Bir kurtarma e-postası girin. Parolanızı unutursanız hesabınıza yeniden erişmek için bunu kullanabilirsiniz.",
    please_enter_valid_email:
      "name@example.com gibi geçerli bir e-posta adresi girin.",
    recovery_email_conflict:
      "Bu adres zaten en fazla 20 Aster hesabını koruyor. Farklı bir adres kullanın.",
    failed_save_recovery_email:
      "Kurtarma e-postanız kaydedilemedi. Tekrar deneyin. Mevcut kurtarma ayarlarınız değişmedi.",
    recovery_phrase_title: "Kurtarma ifadenizi kaydedin",
    recovery_phrase_desc:
      "Parolanızı unutursanız hesabınızı ve tüm şifreli postalarınızı eksiksiz geri yüklemenin tek yolu bu 12 kelimedir. Kelimeleri sırasıyla yazın ve güvenli, çevrimdışı bir yerde saklayın.",
    recovery_phrase_copied: "Kurtarma ifadesi kopyalandı",
    recovery_phrase_reveal: "İfadenizi görmek için önce göz simgesine tıklayın",
    recovery_phrase_saved_checkbox:
      "Kurtarma ifademi güvenli bir yere kaydettim",
    recovery_phrase_skip_warning:
      "Kurtarma ifadeniz olmadan parolanızı unutmanız, şifreli postalarınızın ve rumuzlarınızın sonsuza dek kaybolması demektir. Kaydetmeden devam edilsin mi?",
    recovery_phrase_confirm_title: "Kurtarma ifadenizi doğrulayın",
    recovery_phrase_confirm_desc:
      "İfadenizi kaydettiğinizi doğrulamak için doğru kelimeleri seçin.",
    recovery_phrase_confirm_word_prompt: "{n}. kelime",
    recovery_phrase_confirm_error:
      "Bir veya daha fazla kelime eşleşmiyor. Kaydettiğiniz ifadeyi kontrol edip tekrar deneyin.",
    recovery_phrase_skip_check: "Kaydettim, bu kontrolü atla",
    forgot_method_full_restore: "Tam geri yükleme",
    forgot_method_access_only: "Yalnızca erişim",
    forgot_method_phrase_title: "Kurtarma ifademi kullan",
    forgot_method_phrase_desc:
      "12 kelimelik ifadenizi girin. Tüm postalar, rumuzlar ve ayarlar geri yüklenir.",
    forgot_method_code_title: "Kurtarma kodu kullan",
    forgot_method_code_desc:
      "ASTER kurtarma kodlarınızdan birini girin. Tüm postalar, rumuzlar ve ayarlar geri yüklenir.",
    forgot_method_email_title: "Bana sıfırlama bağlantısı gönder",
    forgot_method_email_desc:
      "Hesabınıza yeniden erişim kazanırsınız. Sıfırlamadan önceki şifreli postalar, ifadenizi veya bir kodu daha sonra bulmadıkça bir daha okunamaz.",
    phrase_recovery_failed:
      "Bu ifade bu hesapla eşleşmiyor. Kelimeleri ve e-posta adresini kontrol edin.",
    reset_second_factor_title: "Sen olduğunu doğrula",
    reset_second_factor_description:
      "Bu hesap iki adımlı doğrulama kullanıyor. Parolayı sıfırlamadan önce ikinci bir adımı doğrula.",
    reset_second_factor_backup_description:
      "Devam etmek için yedek kodlarından birini gir.",
    reset_second_factor_key_description:
      "Devam etmek için bu hesapta kayıtlı güvenlik anahtarını veya geçiş anahtarını kullan.",
    reset_second_factor_use_key: "Bunun yerine güvenlik anahtarı kullan",
    reset_second_factor_use_key_button: "Güvenlik anahtarıyla devam et",
    no_ads_no_tracking: "Reklam yok, izleme yok",
    use_8_characters: "En az 8 karakter kullanın",
    try_12_characters: "Daha iyi güvenlik için 12+ karakter deneyin",
    mix_case: "Büyük ve küçük harfleri karıştırın",
    add_numbers: "Birkaç rakam ekleyin",
    password_weak: "Zayıf",
    password_fair: "Orta",
    password_good: "İyi",
    password_strong: "Güçlü",
    please_enter_email_address: "E-posta adresinizi girin.",
    please_enter_recovery_code: "Kurtarma kodlarınızdan birini girin.",
    invalid_recovery_code:
      "Bu kod bu hesapla eşleşmiyor. Kayıtlı listenizle karşılaştırıp yeniden girin. Boşluklar ve büyük harfler önemli değildir.",
    recovery_locked_out:
      "Bu hesapta çok fazla kurtarma denemesi yapıldı. {{time}} sonra yeniden deneyebilirsiniz. Kodlarınızdan hiçbiri kullanılmadı, bu yüzden hepsi hâlâ sizde.",
    invalid_backup_code:
      "Bu yedek kod eşleşmiyor. Her kod yalnızca bir kez çalışır, bu yüzden listenizdeki kullanılmamış bir sonraki kodu deneyin.",
    new_password_placeholder: "Yeni parola",
    confirm_password_placeholder: "Parolayı onaylayın",
    email_address_placeholder: "E-posta adresi",
    recovery_failed:
      "Hesabınızın kurtarılması tamamlanamadı. Baştan başlayıp tekrar deneyin. Hesabınız değişmedi.",
    add_special_characters: "Özel karakterler ekleyin (!@#$%)",
    recovery_code_retired:
      "Bu kurtarma kodu artık çalışmayan eski bir sete ait. En yeni setinizdeki bir kodu girin.",
    recovery_backup_older:
      "Bu kurtarma kodu, hesap anahtarlarınızdan daha eski bir yedeği açıyor. En yeni setinizdeki bir kodu girin.",
    recovery_codes_start_with_aster:
      "Kurtarma kodları ASTER-XXXX-XXXX-XXXX-XXXX biçimindedir. Kodu kontrol edip yeniden girin.",
    verifying_recovery_code: "Kurtarma kodu doğrulanıyor...",
    recovery_session_expired:
      "Bu kurtarma oturumu sona erdi. Kurtarmayı yeniden başlatın. Hesabınız değişmedi.",
    recovery_code_incomplete:
      "Bu kodda eksik karakterler var. Kodu, kayıtlı listenizde göründüğü gibi eksiksiz girin.",
    recovery_already_finished:
      "Bu kurtarma işlemi, belki başka bir pencerede, zaten tamamlandı. Yeni parolanızla oturum açın veya başka bir kurtarma kodu girin.",
    recovery_enter_address: "Aster adresinizi girin.",
    recovery_password_changed: "Yeni parolanız ayarlandı.",
    recovery_codes_lost_body:
      "Bu sayfa yeniden yüklendi, bu yüzden yeni kurtarma kodlarınız artık gösterilemiyor. Oturum açtıktan sonra güvenlik ayarlarınızdan yeni bir kurtarma kodu seti oluşturun.",
    recovering_account_data: "Hesap verileri kurtarılıyor...",
    generating_new_encryption_keys:
      "Yeni şifreleme anahtarları oluşturuluyor...",
    creating_new_recovery_codes: "Yeni kurtarma kodları oluşturuluyor...",
    encrypting_vault_new_password: "Kasa yeni parolayla şifreleniyor...",
    creating_new_recovery_backup: "Yeni kurtarma yedeği oluşturuluyor...",
    saving_new_credentials: "Yeni kimlik bilgileri kaydediliyor...",
    recover_your_account: "Hesabınızı kurtarın",
    enter_email_associated: "Kurtarmak istediğiniz hesabın adresini girin.",
    back_to_sign_in: "Giriş sayfasına dön",
    email_me_reset_link: "Bana e-posta ile sıfırlama bağlantısı gönder",
    reset_link_sent_title: "E-postanızı kontrol edin",
    resend_reset_link: "Bağlantıyı yeniden gönder",
    reset_link_sent_desc:
      "Bu hesabın doğrulanmış bir kurtarma e-postası varsa Aster oraya bir sıfırlama bağlantısı gönderdi. Bağlantının süresi 30 dakika içinde dolar. E-postayı görmüyorsanız spam klasörünüzü kontrol edin.",
    sending_reset_link: "Sıfırlama bağlantısı gönderiliyor...",
    reset_your_password: "Parolanızı sıfırlayın",
    reset_choose_new_password: "Hesabınız için yeni bir parola seçin.",
    reset_current_password: "Mevcut şifre",
    reset_current_password_keeps_keys:
      "Şifreleme anahtarlarınızın aynı kalması ve e-postalarınızın okunabilir kalması için mevcut şifrenizi girin. Bilmiyorsanız bunun yerine bir kurtarma kodu kullanın.",
    reset_current_password_required:
      "Mevcut şifrenizi girin veya bunun yerine bir kurtarma kodu kullanın.",
    reset_legacy_login_salt:
      "Önceki e-postalarınızı mevcut şifrenizle korumak için bu sıfırlama bağlantısını daha önce Aster ile kullandığınız bir cihazda açın. Bunu yapamıyorsanız bunun yerine bir kurtarma kodu kullanın.",
    reset_lost_everything: "Şifremi ve kurtarma kodlarımı kaybettim",
    reset_remember_password: "Şifremi hatırlıyorum",
    reset_lost_everything_warning:
      "Şifreniz veya bir kurtarma kodu olmadan Aster şifreleme anahtarlarınızın kilidini açamaz. Sıfırlama yeni anahtarlar oluşturur ve önceki şifrenizi veya bir kurtarma kodunu daha sonra bulmadığınız sürece mevcut e-postalarınız okunamaz hale gelir.",
    reset_lost_everything_confirm:
      "Mevcut e-postalarımın okunamaz hale geleceğini anlıyorum",
    reset_lost_everything_confirm_required:
      "Şifreniz olmadan sıfırlamak için mevcut e-postalarınızın okunamaz hale geleceğini anladığınızı onaylayın.",
    reset_current_password_optional: "Mevcut parola (isteğe bağlı)",
    reset_current_password_hint:
      "Mevcut parolanızı hatırlıyorsanız buraya girin; önceki postalarınız oturum açar açmaz kullanılabilir olur. Boş bırakırsanız önceki postalarınızı daha sonra bir kurtarma koduyla açabilirsiniz.",
    reset_unlocking_earlier_mail: "Önceki postalarınızın kilidi açılıyor...",
    reset_use_recovery_code: "Bunun yerine kurtarma kodu kullanın",
    reset_new_codes_desc:
      "Bu kodları güvenli bir yere kaydedin. Eski kodlarınızı da saklayın, çünkü bunlardan biri oturum açtıktan sonra önceki postalarınızın kilidini açabilir.",
    reset_invalid_or_expired:
      "Bu sıfırlama bağlantısı geçersiz veya süresi dolmuş. Yenisini isteyin.",
    request_new_reset_link: "Yeni sıfırlama bağlantısı iste",
    set_new_password: "Yeni parola belirle",
    resetting_password: "Parola sıfırlanıyor...",
    enter_recovery_code: "Kurtarma kodunu girin",
    enter_recovery_code_desc:
      "Hesabınızı oluştururken kaydettiğiniz kurtarma kodlarından birini girin.",
    create_new_password: "Yeni parola oluşturun",
    choose_strong_password: "Hesabınız için güçlü bir parola seçin",
    recovering_your_account: "Hesabınız kurtarılıyor",
    please_dont_close: "Aster hesabınızı kurtarırken bu pencereyi açık tutun.",
    save_new_recovery_codes: "Yeni kurtarma kodlarınızı kaydedin",
    old_codes_invalidated:
      "Eski kurtarma kodlarınız artık çalışmıyor. Bu pencereyi kapatmadan önce yeni seti güvenli bir yere kaydedin.",
    n_recovery_codes: "{{count}} kurtarma kodu",
    import_mail_step_title: "Postanızı yanınızda getirin",
    import_mail_step_desc:
      "Başka bir hesaptaki mesajları Aster'a taşıyın. Yüklediğiniz dosyalar cihazınızda şifrelenir; bağlı bir hesaptan gelen postalar ise kaydedilmeden önce Aster sunucuları tarafından şifrelenir.",
    import_mail_skip: "Boş gelen kutusuyla başlayın",
    import_mail_privacy_note: "Daha sonra Ayarlar'dan da içe aktarabilirsiniz.",
    recovery_code_already_used:
      "Bu kod zaten kullanıldı. Her kod bir kez çalışır, bu yüzden kayıtlı listenizden başka bir kod girin.",
    recovery_code_replaced:
      "Bu kod, değiştirdiğiniz eski bir kümeye ait. En yeni kayıtlı listenizden bir kod girin.",
    try_another_way: "Başka bir yol deneyin",
    recovery_email_label: "Aster adresi",
    recovery_domain_hint: "Hesabınıza ait alan adını seçin.",
    recovery_code_label: "Kurtarma kodu",
    recovery_code_hint:
      "Her kod bir kez çalışır. Kodlar şöyle görünür: ASTER-XXXX-XXXX-XXXX-XXXX.",
    change_account: "Başka bir adres kullan",
    change_account_desc: "Başka bir Aster hesabını kurtarın.",
    support_step_title: "Destek ile iletişime geçin",
    support_step_desc:
      "Aster şifreli verilerinizi okuyamaz, bu yüzden kurtarma kodu veya kurtarma e-postanız olmadan kimse bunları açamaz. Destek ekibi hesabınızı kontrol edip sonraki adımlarda yardımcı olabilir.",
    support_email_action: "Desteğe e-posta gönder",
    support_help_center: "Yardım merkezini aç",
    other_ways_title: "Bir kurtarma yöntemi seçin",
    other_ways_desc: "Hesabınıza nasıl geri dönmek istediğinizi seçin.",
    other_way_code_title: "Kurtarma kodu kullanın",
    other_way_code_desc: "Kaydettiğiniz kodlardan birini girin.",
    other_way_email_title: "Kurtarma e-postanızla sıfırlayın",
    other_way_email_desc:
      "Aster, yeni bir parola seçebilmeniz için kurtarma e-postanıza bir bağlantı gönderir.",
    other_way_none_title: "Bunların hiçbiri bende yok",
    other_way_none_desc:
      "Destek ile iletişime geçin, sonraki adımlarda yardımcı olalım.",
    reset_account_title: "Kurtarma e-postanızla sıfırlayın",
    reset_account_desc:
      "Aster kurtarma e-postanıza bir bağlantı gönderir. Yeni bir parola seçmek için bağlantıyı açın. Önceki postalarınız, bir kurtarma kodu veya önceki parolanızla kilidini açana kadar şifreli kalır.",
    send_reset_link: "Sıfırlama bağlantısı gönder",
    print_codes: "Yazdır",
    codes_copied: "Kodlar kopyalandı.",
    i_saved_these_codes: "Bu kodları kaydettim",
    recovered_account_address:
      "Hesap adresiniz {{address}}. Oturum açmak için bu adresi kullanın.",
    review_security_title: "Güvenliğinizi gözden geçirin",
    review_security_desc: "Parolanız değiştirildi ve hesabınız kurtarıldı.",
    review_devices_signed_out: "Diğer cihazların oturumu kapatıldı.",
    review_two_step_off: "İki adımlı doğrulama kapalı.",
    review_turn_on: "Aç",
    review_recovery_email_kept: "Kurtarma e-postanız hâlâ ayarlı.",
    review_no_recovery_email: "Kurtarma e-postası yok.",
    review_add: "Ekle",
    recovery_previous_password_placeholder: "Önceki şifrenizi girin",
    recovery_previous_password_body:
      "Şifreleme anahtarlarınız hâlâ bu sıfırlamadan önce kullandığınız şifreyle korunuyor. E-postalarınızın okunabilir kalması için bu önceki şifreyi girin. Anahtarlarınız aynı kalır ve bundan sonra yeni şifreniz tarafından korunur.",
    recovery_previous_password_required:
      "Önceki şifrenizi girin veya Hatırlamıyorum seçeneğini seçin.",
    recovery_previous_password_incorrect:
      "Bu şifre, şifreleme anahtarlarınızın kilidini açmıyor. Kontrol edip yeniden deneyin.",
    recovery_previous_password_forgot: "Hatırlamıyorum",
    recovery_previous_password_use: "Önceki şifremi gir",
    recovery_previous_password_skipped_warning:
      "Şifreniz sıfırlanır ve şifreleme anahtarlarınız korunur, ancak önceki şifrenizle kilitli kalır. Bu şifreyi Verileri kurtar başlığından girene kadar e-postalarınız okunamaz.",
    review_keys_left_locked:
      "Şifreleme anahtarlarınız korundu ancak hâlâ önceki şifrenizle kilitli. E-postalarınızı okumak için başlıkta Verileri kurtar'ı seçip bu şifreyi girin.",
    review_codes_left: "{{count}} kurtarma kodu kaldı.",
    review_codes_left_one: "{{count}} kurtarma kodu kaldı.",
    review_codes_left_other: "{{count}} kurtarma kodu kaldı.",
    password_reset_successful: "Parolanız sıfırlandı",
    account_recovered_sign_in:
      "Yeni parolanızla oturum açın. Ardından bir kurtarma kodu veya önceki parolanızla önceki postalarınızın kilidini açabilirsiniz.",
    check_your_inbox: "Gelen kutunuzu kontrol edin",
    generating_encryption_keys: "Şifreleme anahtarları oluşturuluyor...",
    creating_identity_keypair: "Kimlik anahtar çifti oluşturuluyor...",
    creating_signed_prekey: "İmzalı ön anahtar oluşturuluyor...",
    generating_recovery_codes: "Kurtarma kodları oluşturuluyor...",
    encrypting_key_vault: "Anahtar kasası şifreleniyor...",
    creating_recovery_backup: "Kurtarma yedeği oluşturuluyor...",
    preparing_pgp_key: "PGP anahtarı hazırlanıyor...",
    creating_your_account: "Hesabınız oluşturuluyor...",
    setup_taking_longer:
      "Bu işlem her zamankinden uzun sürüyor. Hesabınız kurulurken bu sayfayı açık tutun.",
    by_continuing: "Devam ederek şunları kabul etmiş olursunuz:",
    copyright: "© {{year}} Aster Communications Inc.",
    display_name_optional: "Görünen ad (isteğe bağlı)",
    compare_all_features: "Tüm özellikleri karşılaştır",
    encryption_keys_local:
      "Özel anahtarlarınız saklanmadan önce bu cihazda parolanızla şifrelenir, bu nedenle Aster bunları okuyamaz.",
    optional_backup_email_desc:
      "Başka bir sağlayıcıdan kurtarma e-postası ekleyin. Bu isteğe bağlıdır ancak hesap kurtarma için önerilir.",
    verification_email_sent_to_desc:
      "{{email}} adresine bir doğrulama bağlantısı gönderdik. Doğrulamak için bağlantıya tıklayın.",
    waiting_for_verification: "Doğrulama bekleniyor...",
    resend_verification_email: "Doğrulama e-postasını yeniden gönder",
    resend_in_seconds: "{{seconds}}s sonra yeniden gönder",
    skip_verification: "Doğrulamayı atla",
    recovery_email_required_notice:
      "Spam'i önlemek için yedek e-posta gereklidir.",
    abuse_flagged_message:
      "Güvenlik sistemimiz, bu ağdan gelen yeni kayıtları şimdilik durdurdu. Bunun bir hata olduğunu düşünüyorsanız hello@aster.me ile iletişime geçin.",
    abuse_blocked_device:
      "Bu cihazla zaten en fazla sayıda Aster hesabı oluşturuldu. Bunun bir hata olduğunu düşünüyorsanız referans kodunuzla birlikte hello@aster.me adresine yazın.",
    abuse_blocked_network:
      "Güvenlik sistemimiz bu ağdan yeni kayıtları şimdilik durdurdu. Daha sonra yeniden deneyin, başka bir ağa geçin veya VPN'inizi kapatın. Bunun bir hata olduğunu düşünüyorsanız hello@aster.me ile iletişime geçin.",
    abuse_blocked_proof:
      "Tarayıcınız güvenlik kontrolünü tamamlamadı. Uygulamayı güncelleyin veya sayfayı yenileyin, ardından yeniden deneyin. Sorun sürerse hello@aster.me ile iletişime geçin.",
    abuse_blocked_risk:
      "Güvenlik sistemimiz bu kaydı doğrulayamadı. İncelenmesi için referans kodunuzla birlikte hello@aster.me adresine yazın.",
    abuse_block_reference: "Referans: {{reference}}",
    install_limit_title: "Bu cihazdaki hesap sınırına ulaştınız",
    install_limit_body:
      "Her cihazda belirli sayıda ücretsiz hesap oluşturulabilir ve bu cihaz bu sayıya ulaştı. Devam etmek için mevcut bir hesabınızda oturum açın veya daha fazla hesap eklemek için hesaplarınızdan birini yükseltin.",
    install_limit_sign_in: "Giriş Yap",
    install_limit_upgrade: "Yükselt",
    setup_address_title: "Adresini seç",
    setup_address_available: "Bu adres kullanılabilir",
    setup_address_taken: "Bu adres alınmış",
    setup_alias_available: "Bu takma ad kullanılabilir",
    setup_alias_taken: "Bu takma ad alınmış",
    setup_name_label: "Görünen ad",
    setup_source_title: "Eski e-postalarınızı içe aktarmak ister misiniz?",
    setup_source_question: "Eski postalarını Aster'a getirebilirsin.",
    setup_source_other: "Diğer",
    setup_source_new: "Yeni bir başlangıç yapmak istiyorum",
    setup_source_old_placeholder: "ad@example.com",
    setup_source_old_address: "Eski e-posta adresin",
    setup_source_private: "Bu, cihazında kontrol edilir.",
    setup_guide_skip: "Nasıl yapılacağını biliyorum",
    setup_guide_show: "Nasıl yapılacağını göster",
    setup_guide_open: "{{provider}} sayfasını aç",
    setup_guide_next: "İleri",
    setup_guide_step: "Adım {{current}} / {{total}}",
    setup_guide_two_title: "2 Adımlı Doğrulama'yı açın",
    setup_guide_two_body: "Google, Aster'ın postalarınızı kopyalamasına izin vermeden önce bunu ister. Zaten açıksa İleri'yi seçin.",
    setup_guide_sign_in: "{{provider}} hesabınızda oturum açın",
    setup_guide_two_select: "2 Adımlı Doğrulama'yı aç seçeneğini seçin",
    setup_guide_two_return: "Adımları izleyin ve buraya dönün",
    setup_guide_code_title: "{{provider}} hesabınızdan bir kod alın",
    setup_guide_code_body: "Bu koda uygulama parolası denir. Aster'ın gerçek parolanız olmadan postalarınızı kopyalamasını sağlar.",
    setup_guide_gmail_create: "Uygulama adı olarak Aster yazın ve Oluştur'u seçin",
    setup_guide_yahoo_create: "Harici bağlantılar altında Uygulama parolası oluştur'u seçin",
    setup_guide_yahoo_generate: "Aster yazın ve Parola oluştur'u seçin",
    setup_guide_icloud_open: "Uygulamaya Özel Parolalar'ı seçin",
    setup_guide_icloud_generate: "Uygulamaya özel parola oluştur'u seçin ve Aster yazın",
    setup_guide_copy: "Kodu kopyalayın",
    setup_guide_example: "Şuna benzer: “{{example}}”",
    setup_guide_missing: "Bulamıyor musunuz? Hesabınız uygulama parolalarına izin vermiyor olabilir. Bunun yerine bir posta dosyası kullanabilirsiniz.",
    setup_guide_export_title: "Postalarınızı {{provider}} hizmetinden indirin",
    setup_guide_export_body: "Bu bölüm için bir bilgisayar gerekir.",
    setup_guide_proton_get: "Proton Mail dışa aktarma aracını indirin ve açın",
    setup_guide_proton_run: "Oturum açın, B yazıp Enter'a basın, ardından yes yazıp Enter'a basın",
    setup_guide_proton_files: "İşlem bitince EML dosyalarını o bilgisayarda Aster'a aktarın",
    setup_guide_proton_button: "Aracı indir",
    setup_guide_other_find: "Eski e-postanızın ayarlarında Dışa aktar veya İndir seçeneğini arayın",
    setup_guide_other_format: "Biçim seçebiliyorsanız MBOX veya EML'yi seçin",
    setup_guide_other_choose: "İndirme bitince dosyayı buradan seçin",
    setup_guide_outlook_body: "Microsoft'ta oturum açın ve Kabul Et'i seçin. Aster eski e-postalarınızı kopyalar.",
    setup_bring_title: "Eski e-postalarını aktar",
    setup_bring_old_provider: "eski sağlayıcın",
    setup_bring_sign_in: "{{provider}} ile oturum aç",
    setup_bring_sign_in_body: "Eski e-postalarını {{provider}} hesabından Aster'a kopyala.",
    setup_bring_file: "E-posta dosyası seç",
    setup_bring_file_body: "{{provider}} hizmetinden aldığın e-posta dışa aktarımını (MBOX veya EML dosyası) yükle.",
    setup_bring_started: "İçe aktarma başladı. Arka planda devam edecek.",
    setup_bring_storage: "{{total}} GB e-postan var. Önce en yeni 10 GB gelir. Kalan {{rest}} GB'ı da getirmek için planını yükselt.",
    setup_bring_see_plans: "Planları gör",
    setup_bring_not_now: "Şimdi değil",
    setup_bring_change: "Başka bir sağlayıcı seç",
    setup_import_progress: "{{total}} e-postadan {{done}} tanesi içe aktarılıyor",
    setup_bring_email: "{{provider}} adresiniz",
    setup_bring_password_hint: "Her zamanki parolanız burada çalışmaz.",
    setup_bring_connect: "{{provider}} hesabını bağla",
    setup_bring_limit:
      "Planınız başka bir bağlı hesap içermiyor. Bunun yerine bir posta dosyası seçebilirsiniz.",
    setup_bring_sign_in_failed: "Hesabınız bağlanamadı. Tekrar deneyin.",
    setup_bring_password_refused:
      "Bu parola kabul edilmedi. Bir uygulama parolası oluşturup buraya yapıştırın.",
    setup_bring_failed: "Bağlanılamadı. Adresinizi ve uygulama parolanızı kontrol edip tekrar deneyin.",
    setup_bring_popup: "Tarayıcınız oturum açma penceresini engelledi. Açılır pencerelere izin verip tekrar deneyin.",
    setup_import_starting: "İçe aktarma başlatılıyor",
    setup_import_done: "İçe aktarma tamamlandı",
    setup_mode_title: "{{provider}} hesabınızdan hangi e-postaları istiyorsunuz?",
    setup_mode_all: "Tüm e-postalarım",
    setup_mode_all_tip: "Eski e-postalarınız ve yeni gelenler.",
    setup_mode_new: "Yalnızca yeni e-postalar",
    setup_mode_new_tip: "Bundan sonra gelen e-postalar.",
    setup_mode_done: "{{provider}} bağlandı",
    setup_import_failed: "İçe aktarma durdu. Yeniden başlatmak için tekrar bağlanın.",
    setup_mail_title: "E-postanı ayarla",
    setup_stage_keys: "Şifreleme anahtarlarınız oluşturuluyor",
    setup_stage_lock: "Anahtarlarınız parolanızla korunuyor",
    setup_stage_inbox: "Gelen kutunuz hazırlanıyor",
    setup_mail_subtitle: "Bunlar önerilen ayarlarımız. İstediğini değiştir.",
    setup_mail_images: "Uzak görselleri engelle",
    setup_mail_images_tip: "Gönderenler e-postalarını ne zaman açtığını bilemez.",
    setup_mail_notify: "Bildirimler",
    setup_mail_notify_tip: "Yeni e-posta geldiğinde haberin olsun.",
    setup_mail_conversation: "İleti dizisi görünümü",
    setup_mail_conversation_tip: "Yanıtlar ilk e-postayla birlikte gruplanır.",
    setup_mail_undo: "Göndermeyi geri al",
    setup_mail_undo_tip: "Gönderdikten sonra hatayı yakala.",
    setup_mail_seconds: "{{count}} sn",
    setup_mail_signature: "İmza",
    setup_mail_signature_tip: "Gönderdiğin her e-postanın sonuna imza ekle.",
    setup_mail_two_factor: "İki adımlı oturum açma",
    setup_mail_two_factor_tip: "Giriş yaparken bir kod ister.",
    setup_mail_two_factor_now: "Şimdi ayarla",
    setup_alias_title: "Takma adların",
    setup_alias_count: "{{limit}} haktan {{used}} tanesi kullanıldı",
    setup_alias_help: "Takma ad, mağazalar ve siteler için ayrı bir adrestir.",
    setup_alias_own: "Kendin oluştur",
    setup_alias_remove_failed: "Bu takma ad kaldırılamadı. Daha sonra Ayarlar'dan kaldır.",
    setup_mail_later: "Bunları istediğin zaman Ayarlar'dan değiştirebilirsin.",
    setup_mail_continue: "Bu ayarları kullan",
    onboarding_address_label: "Aster adresiniz",
    onboarding_address_subtitle:
      "Adresinizi seçin. Tek bir Aster hesabı tüm Aster hizmetlerinde çalışır.",
    install_limit_sign_in_desc: "Zaten sahip olduğunuz bir hesabı kullanın.",
    install_limit_upgrade_desc:
      "Ücretli planlar bu cihazda daha fazla hesap oluşturmanıza olanak tanır. Oturum açın, ardından bir plan seçin.",
    sign_up_temporarily_unavailable:
      "Kayıt geçici olarak kullanılamıyor. Birkaç dakika sonra yeniden deneyin.",
    account_created_sign_in_pending:
      "Hesabınız hazır ancak henüz oturum açmadınız. Kurtarma kodlarınızı kaydedin, ardından oturum açmak için devam edin.",
    contact_support: "destek ile iletişime geçin",
    recovery_email_verified: "Kurtarma e-postası doğrulandı",
    verification_failed: "E-postanız doğrulanamadı.",
    go_to_inbox: "Gelen kutusuna git",
    end_to_end_encrypted: "Uçtan Uca Şifreli",
    browser_login_title: "Tarayıcı ile giriş yap",
    browser_login_desc:
      "Tarayıcınızda Aster Mail’i açın, Ayarlar’a gidin ve telefonunuzu bağlamak için bu kodu girin.",
    browser_login_expires_in: "Sona erme: ",
    browser_login_generate_new: "Yeni kod oluştur",
    browser_login_sign_in_password: "Bunun yerine parola ile giriş yap",
    log_in: "Giriş yap",
    welcome_subtitle:
      "Modern e-posta: sizin için şifreli, herkes için okunamaz.",
    recovery_email_verified_desc:
      "Kurtarma e-postanız doğrulandı ve hesabınıza bağlandı.",
    verification_failed_desc:
      "Bu bağlantının süresi dolmuş ya da artık geçerli değil. Hesap ayarlarınızdan yeni bir doğrulama e-postası gönderin.",
    email_copied: "E-posta kopyalandı",
    pair_device_cancel: "İptal",
    pair_device_failed:
      "Eşleştirme tamamlanamadı. Masaüstü uygulamanızdan yeniden başlayın. Hesabınız değişmedi.",
    device_code_title: "Bu cihazı bağla",
    device_code_for_account:
      "{{email}} hesabında oturum açmak için bu kodu o hesaptan onaylayın. Kodu başka bir hesaptan onaylarsanız o diğer hesapta oturum açarsınız.",
    device_code_any_account:
      "Bu kodla, kodu onayladığınız hesapta oturum açarsınız.",
    device_code_instruction:
      "Hesabınızı bağlamak için app.astermail.org/link-device adresine bu kodu girin.",
    device_code_copy: "Kodu kopyala",
    device_code_open_browser: "Tarayıcıyı aç",
    device_code_expired: "Bu kodun süresi doldu.",
    device_code_expired_description:
      "Bu kodun süresi doldu. Masaüstü uygulamanızdan yeni bir kod alın.",
    device_code_get_new: "Yeni kod al",
    device_code_waiting: "Onay bekleniyor",
    device_code_expires_in: "Süre sonu",
    link_device_title: "Cihazı bağla",
    link_device_enter_code:
      "Bağladığınız uygulamada gösterilen bağlama kodunu girin.",
    link_device_code_placeholder: "XXXX-XXXX",
    link_device_verify_button: "Devam",
    link_device_confirm_prompt:
      "Bu cihazı hesabınıza bağlamak istiyor musunuz?",
    link_device_confirm_button: "Cihazı bağla",
    link_device_confirming: "Cihaz bağlanıyor...",
    link_device_cancel: "İptal",
    link_device_desktop: "Yeni cihaz",
    link_device_extension: "Tarayıcı uzantısı",
    link_device_extension_grant_notice:
      "Bağlama işlemi, {{device}} üzerindeki Aster Companion'a {{email}} hesabının adreslerine ve takma adlarına erişim verir; böylece bunları sitelere girebilir ve yeni takma adlar oluşturabilir.",
    device_fingerprint: "Cihaz parmak izi",
    device_fingerprint_copy: "Cihaz parmak izini kopyala",
    link_device_grant_notice:
      "Bağlama işlemi, {{device}} üzerindeki uygulamaya e-postalarınız ve şifreleme anahtarlarınız dahil {{email}} hesabına tam erişim verir.",
    link_device_own_device_warning:
      "Yalnızca bu işlemi kendi cihazınızdaki bir Aster uygulamasında siz başlattıysanız devam edin. Bu kodu size başka biri verdiyse cihazı bağlamayın.",
    link_device_fingerprint_enter:
      "Bağladığınız uygulamada gösterilen cihaz parmak izini girin. Bazı uygulamalar buna doğrulama kodu der.",
    link_device_fingerprint_placeholder: "XXXX XXXX XXXX XXXX XXXX",
    link_device_fingerprint_mismatch:
      "Bu, bu bağlama kodunun cihazıyla eşleşmiyor. Her karakteri bağladığınız uygulamayla karşılaştırın, ardından yeniden deneyin. Yine eşleşmiyorsa cihazı bağlamayın.",
    link_device_fingerprint_link_mismatch:
      "Bu sayfayı açan bağlantı, bu bağlama kodundan farklı bir cihaza ait, bu nedenle cihazı burada bağlayamazsınız. Bağladığınız uygulamadan yeni bir kod alın ve yeniden deneyin.",
    link_device_update_required:
      "Bağlamak istediğiniz cihazda Aster’ı güncelleyip tekrar deneyin.",
    link_device_update_desktop:
      "Uygulama bunu göstermiyorsa uygulamada Bu cihazı doğrula seçeneğini belirleyin. Uygulamada bu seçenek yoksa uygulamayı güncelleyin, ardından yeniden deneyin.",
    device_code_fingerprint_required_hint:
      "Tarayıcınız cihazı bağlamadan önce bu cihaz parmak izini ister.",
    device_code_verify_toggle: "Bu cihazı doğrula",
    link_device_fingerprint_hint:
      "Yeni cihazınızın gösterdiği doğrulama kodunu girin. Masaüstü uygulamasında görmek için Bu cihazı doğrula'yı seçin.",
    link_device_fingerprint_incomplete:
      "Cihazı bağlamak için yeni cihazınızdaki doğrulama kodunun tamamını girin.",
    device_code_fingerprint_hint:
      "Bu cihazı bağlamak için bu kodu zaten oturum açtığınız cihaza girin.",
    link_device_change_account: "Hesap değiştir",
    link_device_choose_account: "Bir hesap seçin",
    link_device_choose_account_description: "Yeni bir cihaz bağlamak için",
    link_device_choose_account_note:
      "Şifreleme anahtarlarınız cihazlarınız arasında aktarılırken şifreli kalır.",
    link_device_use_another_account: "Başka bir hesap kullan",
    link_device_use_this_account: "Bu hesabı kullan",
    link_device_other_accounts: "Başka bir hesaba geç",
    hub_accounts_or_password: "Veya şifrenle giriş yap",
    hub_account_password_required: "Şifre gerekli",
    hub_account_link_failed: "Bu hesapla devam etmek için parolasını girin.",
    link_device_success: "Cihaz bağlandı",
    link_device_success_description:
      "Cihazınız artık bağlandı. Bu sekmeyi kapatabilirsiniz.",
    link_device_invalid_code:
      "Bağlantı kodu 8 karakter uzunluğundadır. Kodu kontrol edin ve tekrar deneyin.",
    link_device_expired_code:
      "Bu kodun süresi doldu veya eşleşmedi. Bağladığınız uygulamadaki geçerli kodu kullanın.",
    link_device_failed:
      "Cihaz bağlanamadı. Baştan başlayıp tekrar deneyin. Hesabınız değişmedi.",
    link_keys_locked_title: "Anahtarlığınız kilitli",
    link_keys_locked_description:
      "Aster Mail bu cihazın anahtarlarını sistem anahtarlığınızda saklar ve anahtarlığı açamıyor. Anahtarlığınızın kilidini açın ve tekrar deneyin.",
    link_device_again: "Bu cihazı yeniden bağla",
    link_keys_no_keyring_title: "Kullanılabilir anahtarlık yok",
    link_keys_no_keyring_description:
      "Aster Mail bu cihazın anahtarlarını korumak için bir sistem anahtarlığına ihtiyaç duyar ve anahtarlığa kayıt yapamıyor. Bir anahtarlığın kurulu ve kilidinin açık olduğundan emin olun, ardından tekrar deneyin. Linux'ta Secret Service açık olan GNOME Keyring, KWallet veya KeePassXC kullanın.",
    link_keys_failed_title: "Bu cihazın anahtarları hazır değil",
    link_keys_failed_description:
      "Aster Mail bu cihazı bağlamak için gereken anahtarları hazırlayamıyor. Tekrar deneyin. Sorun devam ederse aşağıdaki referansla destek ekibine başvurun.",
    link_code_offline_title: "Aster Mail'e ulaşılamıyor",
    link_code_offline_description:
      "Bu cihaz bağlantı kodu almak için bağlanamıyor. İnternet bağlantınızı kontrol edin ve tekrar deneyin.",
    link_code_rate_limited_title: "Çok fazla deneme",
    link_code_rate_limited_description:
      "Bir dakika bekleyin ve tekrar deneyin.",
    link_code_failed_title: "Bağlantı kodu alınamıyor",
    link_code_failed_description:
      "Aster Mail şu anda bu cihaz için kod oluşturamıyor. Tekrar deneyin. Sorun devam ederse aşağıdaki referansla destek ekibine başvurun.",
    link_device_try_again: "Bu işe yaramadı. Baştan başlayıp tekrar deneyin.",
    trust_this_device_30_days: "Bu cihaza 30 gün güven",
    passkey_sign_in: "Geçiş anahtarıyla oturum aç",
    use_another_method: "Başka bir doğrulama yöntemi kullanın",
    webauthn_not_supported:
      "Bu tarayıcı güvenlik anahtarlarını desteklemiyor. Farklı bir tarayıcı deneyin veya şifrenizle oturum açın.",
    username_taken_during_signup:
      "Bu adres siz kaydolurken alındı. Devam etmek için başka bir kullanıcı adı seçin.",
    username_check_rate_limited:
      "Çok fazla adres kontrol ettiniz. Daha sonra tekrar deneyin.",
    username_in_use: "Bu kullanıcı adı zaten alınmış. Başka bir ad deneyin.",
    plan_selection_title: "Planınızı seçin",
    plan_selection_subtitle:
      "Size uygun planı seçin. İstediğiniz zaman değiştirebilir veya iptal edebilirsiniz.",
    plan_continue_as_free: "Ücretsiz olarak devam et",
    academic_offer_sent:
      "Doğrulama bağlantısı {{ email }} adresine gönderildi. Tıkladıktan sonra kodunuz Ayarlar'da Faturalama bölümünde görünecek.",
    academic_offer_headline: "Öğrenci veya gazeteci misiniz?",
    academic_offer_subline:
      "Star, Nova ve Supernova'da bir yıl %30 indirim. Öğrenciler: üniversite e-postanızı girin, doğrulama bağlantısı gönderelim.",
    academic_offer_cta: "Doğrulama bağlantısı gönder",
    academic_offer_not_now: "Şimdi değil",
    academic_offer_journalist_link: "Gazeteciyim",
    academic_offer_student_link: "Öğrenciyim",
    academic_offer_sent_title: "Gelen kutunu kontrol et",
    academic_offer_continue: "Devam",
    academic_offer_j_step1: "Hesabınızı oluşturmayı bitirin",
    academic_offer_j_step2:
      "Basın kartı, kadro sayfası veya haber bağlantılarıyla hello@aster.me adresine e-posta gönder",
    academic_offer_j_step3:
      "%30 kodun Ayarlar'da Faturalama bölümünde görünecek",
    plan_star_description:
      "Daha fazla depolama, daha fazla takma ad ve en fazla 5 özel alan adı.",
    plan_nova_description:
      "Daha fazla depolama, özel alan adları ve sınırsız takma adlar.",
    plan_supernova_description:
      "Maksimum depolama, her şey sınırsız ve özel destek.",
    plan_duo_description:
      "İki kişi için paylaşılan şifreli depolama ve tek fatura.",
    plan_family_description:
      "En fazla 6 kişi için paylaşılan şifreli depolama ve tek fatura.",
    plan_starter_description:
      "Günlük kişisel kullanım için daha fazla depolama ve takma ad.",
    plan_pro_description:
      "İleri düzey kullanıcılar için bol depolama ve takma ad.",
    plan_view_full_features: "Tüm özellik listesini görüntüle",
    plan_footer_reassurance:
      "Tüm planlar sıfır erişim şifreleme, reklamsız deneyim ve 30 günlük para iade garantisi içerir. İstediğiniz zaman değiştirin veya iptal edin.",
    plan_recommended: "Önerilen",
    plan_select: "Seç",
    plan_loading: "Planlar yükleniyor...",
    verification_success_title: "E-posta doğrulandı",
    verification_success_desc:
      "Kurtarma e-postanız doğrulandı. Bu sekmeyi kapatabilir ve diğer pencerenize dönebilirsiniz.",
    close_this_tab: "Bu sekmeyi kapat",
    last_updated: "Son güncelleme: {{date}}",
    backup_email_placeholder: "yedek@email.com",
    remove_photo: "Fotoğrafı kaldır",
    captcha_load_failed:
      "Güvenlik denetimi yüklenemedi. Bağlantınızı veya içerik engelleyicinizi kontrol edip tekrar deneyin.",
    academic_verified_signin_note:
      "Öğrenci durumu doğrulandı. Oturum açın, %30 indiriminiz ödeme sırasında uygulanır.",
    academic_failed_signin_note:
      "Bu doğrulama bağlantısının süresi dolmuş ya da daha önce kullanılmış. Oturum açıp Faturalandırma ayarlarından yeni bir bağlantı isteyin.",
    link_device_upgrade_required_toast:
      "Bridge cihazı bağlamak için Star veya üstü bir plan gerekir. Devam etmek için planınızı yükseltin.",
    link_device_upgrade_title: "Bu cihazı bağlamak için planınızı yükseltin",
    link_device_upgrade_description:
      "Masaüstü Bridge’i hesabınıza bağlamak için Star veya üstü bir plan gerekir. Aşağıdan bir plan seçin, cihazınız ödemeden sonra bağlanır.",
    link_device_already_linked:
      "Bu cihaz başka bir hesaba bağlı. Önce oradan bağlantısını kaldırıp tekrar deneyin.",
    link_device_rate_limited:
      "Çok fazla deneme yapıldı. Yaklaşık bir dakika bekleyip tekrar deneyin.",
    link_device_account_suspended:
      "Bu hesap askıya alındı, bu yüzden şu anda yeni cihaz bağlanamıyor. Çözmek için destek ekibiyle iletişime geçin.",
    link_device_step_up_canceled:
      "Kimlik doğrulamasını kapattınız, bu yüzden cihaz henüz bağlanmadı. Bağlamak için Cihazı bağla seçeneğini yeniden seçin.",
    plan_academic_discount_note:
      "E-postanız doğrulandığında %30 indiriminiz ödeme sırasında otomatik uygulanır.",
    plan_referral_discount_note:
      "Davet indiriminiz ödeme sırasında otomatik uygulanır.",
    plan_referral_discount_percent_note:
      "%{{percent}} davet indiriminiz aşağıda uygulanmış durumda.",
    academic_verified_title: "Doğrulandınız",
    academic_verified_body:
      "%30 öğrenci indiriminiz onaylandı. Planlarınız açılıyor...",
    academic_verified_continue: "Planınızı seçin",
    academic_offer_sending_title: "Doğrulama bağlantınız gönderiliyor",
    academic_offer_sending_body:
      "%30 indirim doğrulama bağlantısı {{ email }} adresine gönderiliyor.",
    offer_welcome_badge_student: "%30 öğrenci indirimi",
    offer_welcome_badge_journalist: "%30 gazeteci indirimi",
    offer_welcome_headline: "%30 indiriminizi alın",
    offer_welcome_subline_student:
      "Ücretsiz hesabınızı oluşturun, ardından öğrenci e-postanızı doğrulayarak 12 ay boyunca tüm ücretli planlarda %30 indirim edinin.",
    offer_welcome_subline_journalist:
      "Ücretsiz hesabınızı oluşturun, ardından basın kimliğinizi doğrulayarak 12 ay boyunca tüm ücretli planlarda %30 indirim edinin.",
  },
  passkeys: {
    window_prompt_title: "Yeni pencerede devam et",
    window_prompt_message:
      "Bu tarayıcı bu sayfada geçiş anahtarınızı kullanamıyor. Tamamlamak için app.astermail.org adresindeki Aster Mail penceresinde devam edin.",
    relay_title: "Geçiş anahtarınızla onaylayın",
    relay_body:
      "{{app}}, geçiş anahtarınız veya güvenlik anahtarınızla onaylamanızı istiyor. Yalnızca bu işlemi {{app}} içinde siz başlattıysanız devam edin.",
    relay_unavailable:
      "Geçiş anahtarınızı kullanmak için bu pencereyi bir Aster uygulamasından açın. Bu pencereyi kapatabilirsiniz.",
    relay_done: "Bu pencereyi kapatabilirsiniz.",
    passkey_setup_cancelled: "Passkey kurulumu iptal edildi.",
    security_key_not_found:
      "Kimlik doğrulama iptal edildi veya bu cihazda kullanılabilir bir doğrulayıcı yok.",
    no_platform_authenticator:
      "Bu cihazda Windows Hello ayarlanmamış. PIN, parmak izi veya yüz tanıma eklemek için Windows Ayarları > Hesaplar > Oturum açma seçenekleri bölümüne gidin.",
    saved_to_password_manager:
      "Passkey, parola yöneticinize kaydedildi. Bunun yerine Windows Hello kullanmak için, göründüğünde parola yöneticisi iletişim kutusunu kapatın.",
    passkey_hint:
      "Windows Hello, Face ID veya Touch ID kullanır. Parola yöneticiniz açılırsa oraya kaydedebilir ya da Windows Hello'yu doğrudan kullanmak için uzantıyı duraklatabilirsiniz.",
    security_key_hint:
      "Windows Hello, YubiKey veya parola yöneticinizi kullanarak ikinci bir faktör ekler.",
    section_title: "Geçiş anahtarları ve güvenlik anahtarları",
    section_description:
      "Geçiş anahtarlarıyla cihazınızın biyometrisini veya PIN’ini kullanarak hızlı ve güvenli oturum açın. Güvenlik anahtarları, cihazınızın kimlik doğrulayıcısını ikinci faktör olarak kullanır.",
    add_passkey: "Geçiş anahtarı ekle",
    add_security_key: "Güvenlik anahtarı ekle",
    no_passkeys: "Kayıtlı geçiş anahtarı veya güvenlik anahtarı yok",
    passkey_badge: "Geçiş anahtarı",
    security_key_badge: "Güvenlik anahtarı",
    registered: "Eklendi",
    last_used: "Son kullanım",
    never_used: "Hiç kullanılmadı",
    remove: "Kaldır",
    delete_passkey_title: "Passkey silinsin mi?",
    delete_passkey_description:
      '"{{name}}" hesabınızdan kaldırılacak. Artık onunla oturum açamazsınız.',
    delete_security_key_title: "Güvenlik anahtarı silinsin mi?",
    other_devices_signed_out:
      "Aster diğer cihazlarındaki oturumunu kapattı. Bunları yeniden kullanmak için oturum aç ve güvenlik anahtarınla onayla.",
    remove_last_key_step_up_title: "Son güvenlik anahtarınız kaldırılsın mı?",
    remove_last_key_step_up_description:
      "Bu, hesabınızdaki son ikinci doğrulama adımı. Kaldırmak için parolanızı girin.",
    delete_security_key_description:
      '"{{name}}" hesabınızdan kaldırılacak. Artık ikinci faktör olarak çalışmayacak.',
    removed: "Geçiş anahtarı kaldırıldı",
    register_success: "Geçiş anahtarı kaydedildi",
    registering: "Kaydediliyor…",
    not_supported:
      "Tarayıcınız geçiş anahtarlarını desteklemiyor. Chrome, Safari veya Firefox gibi güncel bir tarayıcı deneyin.",
    sign_in_with_passkey: "Geçiş anahtarıyla oturum aç",
    authenticating: "Kimlik doğrulanıyor…",
    vault_needs_password:
      "Kasanızı ilk kez şifresini çözmek için parolanızı girin.",
    unnamed_passkey: "Geçiş anahtarı",
    unnamed_security_key: "Güvenlik anahtarı",
    rename: "Yeniden adlandır",
    rename_saved: "Ad güncellendi",
    rename_unavailable:
      "Yeniden adlandırma şu anda kullanılamadığı için ad değiştirilmedi. Daha sonra tekrar deneyin.",
    name_not_saved:
      "Anahtar eklendi, ancak adı kaydedilmedi. Yeniden adlandırma kullanılabilir olduğunda anahtara ad verebilirsiniz.",
  },
  errors: {
    sending_limited: "Gönderim sınırlandı",
    sending_limited_body:
      "Olağan dışı bazı etkinlikleri incelerken bu hesaptan gönderimi sınırladık. Tüm postalarınızı okumaya, aramaya ve dışa aktarmaya devam edebilirsiniz.",
    sending_limited_body_verify:
      "Olağan dışı bazı etkinlikleri incelerken bu hesaptan gönderimi sınırladık. Tüm postalarınızı okumaya, aramaya ve dışa aktarmaya devam edebilirsiniz. Ücretli bir plana yükseltmek hesabınızı doğrular ve gönderimi yeniden açar.",
    sending_limited_verify_action: "Doğrulamak için yükselt",
    alias_removed_for_safety: "Güvenlik nedeniyle kaldırıldı",
    alias_removed_for_safety_body:
      "Bu takma ad, başka birinin kimliğine bürünmek için kullanılabilecek gibi göründüğünden kaldırıldı.",
    alias_sending_disabled:
      "Bu takma addan gönderim kapalı. Bu adresten göndermek için önce gönderimi açın.",
    auth_salt_collision:
      "Sunucu güvenli olmayan bir değer gönderdiği için oturum açma durduruldu ve hiçbir şeyin kilidi açılmadı. Yeniden denemeden önce destek ile iletişime geç.",
    legacy_login_salt_new_device:
      "Hesabınızın güvenlik güncellemesini tamamlamak için daha önce Aster ile kullandığınız bir cihazda oturum açın. Bunu yapamıyorsanız parolanızı kurtarma anahtarınızla sıfırlayın.",
    upload_too_large:
      "Yükleme çok büyük. Devam etmek için bir dosyayı kaldırın veya küçültün, sonra yeniden deneyin.",
    failed_remove_reaction: "Tepki kaldırılamadı. Tekrar deneyin.",
    cannot_react_own_message: "Kendi mesajınıza tepki veremezsiniz.",
    cannot_react_draft: "Taslak veya zamanlanmış mesaja tepki veremezsiniz.",
    cannot_react_spam_or_trash:
      "Spam veya Çöp kutusundaki mesajlara tepki veremezsiniz.",
    cannot_react_reply_to: "Yanıt adresi olan bir mesaja tepki veremezsiniz.",
    cannot_react_too_many_recipients:
      "20'den fazla alıcısı olan bir mesaja tepki veremezsiniz.",
    cannot_react_bcc: "Gizli kopyada olduğunuz bir mesaja tepki veremezsiniz.",
    cannot_react_too_many_emojis:
      "Bu mesaj zaten en fazla sayıda tepkiye sahip.",
    cannot_react_limit:
      "Bir mesaja en fazla iki tepki ekleyebilirsiniz. Başka bir tepki eklemek için tepkilerinizden birini kaldırın.",
    cannot_react_no_recipient:
      "Bu mesajın tepki gönderilecek bir göndereni yok.",
    cannot_react_require_encryption:
      "Şifreleme zorunlu kıl açıkken Aster dışındaki kişilerden gelen mesajlara tepki veremezsiniz.",
    failed_send_reaction: "Tepki gönderilemedi. Tekrar deneyin.",
    reactions_disabled: "Tepkiler ayarlarınızda kapalı.",
    pending_email_verification:
      "Bu hesabı etkinleştirmek için e-postanızı kontrol edin ve doğrulama bağlantısına tıklayın.",
    generic: "Bir sorun oluştu. Tekrar deneyin.",
    network: "Sunucuya ulaşılamadı. Bağlantınızı kontrol edip tekrar deneyin.",
    unauthorized:
      "Bunu yapma izniniz yok. Bunun bir hata olduğunu düşünüyorsanız yöneticinizle iletişime geçin.",
    not_found: "Bu öğe bulunamadı. Taşınmış veya kaldırılmış olabilir.",
    validation: "Vurgulanan alanları kontrol edip tekrar deneyin.",
    server: "Bizim tarafımızda bir sorun oluştu. Birazdan tekrar deneyin.",
    timeout:
      "İstek zaman aşımına uğradı. Bağlantınızı kontrol edip tekrar deneyin.",
    rate_limit:
      "Bu işlemi çok sık yapıyorsunuz. Biraz bekleyip tekrar deneyin.",
    invalid_credentials:
      "E-posta veya parola hatalı. Tekrar deneyin veya astermail.org/reset adresinden parolanızı sıfırlayın.",
    invalid_credentials_new_domain:
      "E-posta veya parola yanlış. Henüz @aster.me adresine geçmediyseniz @astermail.org veya @aster.cx adresinizle oturum açın.",
    session_expired: "Bu oturum sona erdi. Güvenliğiniz için lütfen tekrar giriş yapın.",
    try_again: "Tekrar deneyin.",
    sign_in_domain_unsupported:
      "Kaydolurken kullandığınız astermail.org ya da aster.cx adresiyle oturum açın. Kendi alan adınızdaki adresler de aynı hesaba ulaşır.",
    sign_in_domain_unsupported_new_domain:
      "Kaydolurken kullandığınız aster.me, astermail.org ya da aster.cx adresiyle oturum açın. Kendi alan adınızdaki adresler de aynı hesaba ulaşır.",
    invalid_username: "3 ile 40 karakter arasında bir kullanıcı adı girin.",
    enter_password: "Devam etmek için parolanızı girin.",
    password_too_long: "Bu parola çok uzun. Daha kısa bir parola kullanın.",
    account_not_found:
      "Bu ada sahip bir hesap bulunamadı. Yazımı kontrol edin veya astermail.org/reset adresinden parolanızı sıfırlayın.",
    login_failed:
      "Oturumunuz açılamadı. Tekrar deneyin. Hesabınız kilitlenmedi.",
    decrypt_failed:
      "Bu parola, bu cihazdaki anahtarlarınızın kilidini açmadı. Tekrar deneyin. Sorun sürerse astermail.org/reset adresinde bir kurtarma kodu kullanın. Sunucudaki verileriniz değişmedi.",
    send_limit_reached:
      "Günlük gönderim sınırınıza ulaştınız. {{time}} sonra yeniden deneyin. Taslağınız kaydedildi.",
    ip_blocked:
      "Çok fazla başarısız giriş denemesi. {{time}} bekleyin ve tekrar deneyin. Hesabınız kilitlenmedi.",
    an_error_occurred: "Bir sorun oluştu. Tekrar deneyin.",
    failed_to_block_sender: "Bu gönderen engellenemedi. Tekrar deneyin.",
    failed_to_snooze:
      "Bu e-posta ertelenemedi. Tekrar deneyin. E-posta hâlâ gelen kutunuzda.",
    ghost_alias_not_found: "Bu ileti dizisine ait hayalet takma ad bulunamadı.",
    failed_to_resolve_ghost_alias:
      "Bu ileti dizisine ait hayalet takma ad yüklenemedi. Tekrar deneyin.",
    ghost_alias_rate_limit:
      "Bu ayki tüm hayalet takma adlarınızı kullandınız. Daha fazlasını almak için planınızı yükseltin veya aylık sıfırlamayı bekleyin.",
    ghost_alias_already_exists: "Bu ghost takma ad hesabınızda zaten var.",
    failed_to_create_ghost_alias:
      "Bu hayalet takma ad kaydedilemedi. Tekrar deneyin. Diğer takma adlarınız değişmedi.",
    ghost_expiry_extend_only:
      "Bir hayalet takma adın süresini yalnızca uzatabilirsiniz, kısaltamazsınız.",
    ghost_expiry_update_failed:
      "Sona erme süresi güncellenemedi. Tekrar deneyin.",
    failed_to_activate_ghost_mode: "Ghost Mode açılamadı. Tekrar deneyin.",
    wrong_vault_password:
      "Bu parola, bu cihazdaki anahtarlarınızın kilidini açmadı. Tekrar deneyin. Başarısız olmaya devam ederse astermail.org/reset adresinden bir kurtarma kodu kullanın. Sunucudaki verileriniz değişmedi.",
    vault_tampered:
      "Bu cihazdaki şifrelenmiş veriler Aster'in beklediğiyle eşleşmiyor. Bu durum, verilere müdahale edildiğine işaret edebilir. İncelemek için Ayarlar > Gizlilik ve güvenlik bölümüne gidin. Uyarı tekrar görünürse hello@aster.me ile iletişime geçin. Sunucudaki verileriniz değişmedi.",
    vault_version_drift:
      "Aster, şifrelenmiş depolama alanınızı eski bir sürümden yükseltiyor. Verileriniz güvende ve bu işlem yalnızca bir kez yapılır.",
    vault_missing_key:
      "Bu depolama alanını okumak için gereken cihaz anahtarı bulunamadı. Bu cihazı yeniden bağlamak için oturumu kapatıp yeniden açın. Sunucudaki verileriniz değişmedi.",
    wrong_folder_password:
      "Klasör parolası yanlış. Tekrar deneyin. Klasör kilitli kalıyor.",
    folder_password_wait:
      "Çok fazla klasör parolası denemesi yapıldı. {{time}} bekleyin ve tekrar deneyin.",
    wrong_external_account_password:
      "Harici hesabınızın parolası eşleşmedi. Parolayı Ayarlar'da kontrol edip tekrar deneyin. Kayıtlı bağlantınız değişmedi.",
    decrypt_wrong_key:
      "Bu cihazda bu e-postayı okumak için doğru anahtar yok. Oturumu kapatıp yeniden açın. E-postanız sunucuda güvende.",
    decrypt_corrupt_ciphertext:
      "Bu e-posta sunucuda bulunuyor ancak indirilirken bozuldu. Sayfayı yenileyip tekrar deneyin. Sorun sürerse hello@aster.me ile iletişime geçin.",
    decrypt_sender_error:
      "Gönderen bu e-postayı Aster'in okuyamadığı bir biçimde şifrelemiş. Göndericiden e-postayı tekrar göndermesini isteyin. Diğer e-postalarınız etkilenmez.",
    metadata_undecryptable_change:
      "Bu cihaz bu mesajın ayrıntılarını açamıyor, bu yüzden değişikliğiniz kaydedilmiyor. Anahtarlarınızı yeniden yüklemek için oturumu kapatıp yeniden açın. Sunucudaki mesajınız değişmeden duruyor.",
    no_unsubscribe_method:
      "Bu gönderici bir abonelikten çıkma başlığı eklememiş. Abonelikten çıkmak için e-postadaki bağlantıyı kullanın veya e-postayı spam olarak işaretleyin.",
    invalid_unsubscribe_address:
      "Bu göndericinin abonelikten çıkma adresi geçerli değil. Abonelikten çıkmak için e-postadaki bağlantıyı kullanın.",
    tor_unsupported_platform:
      "Tor, Aster Mail'de kullanılamıyor. Tor'u kullanmak için Aster Mail'i Tor Browser'da açın.",
    tor_native_only:
      "Tor, Aster Mail'de kullanılamıyor. Tor'u kullanmak için Aster Mail'i Tor Browser'da açın.",
    tor_plugin_missing:
      "Tor, Aster Mail'de kullanılamıyor. Tor'u kullanmak için Aster Mail'i Tor Browser'da açın.",
    cdn_relay_misconfigured:
      "CDN aktarıcısı bu derleme için yapılandırılmamış. Ayarlar'dan doğrudan bağlantıya geçin. Yardıma ihtiyacınız olursa hello@aster.me ile iletişime geçin.",
    device_repair_required:
      "Bu cihazın anahtarı eksik. Cihazı masaüstü uygulamanızdan yeniden eşleştirin. Hesabınız ve verileriniz değişmedi.",
    device_challenge_mismatch:
      "Bu cihazın kimlik denetimi eşleşmedi, bu da kurcalamaya işaret edebilir. Masaüstü uygulamanızdan yeniden eşleştirin ve uyarı tekrarlarsa hello@aster.me ile iletişime geçin.",
    metadata_migration_stalled:
      "Birkaç denemeden sonra yerel depolama alanınızın yükseltilmesi tamamlanamadı. Bağlantınızı kontrol edip Aster'i yeniden açın. Sunucudaki postanız güvende.",
    failed_to_queue_email:
      "Bu e-posta gönderim için sıraya alınamadı. Tekrar deneyin. Taslağınız kaydedildi.",
    failed_to_send_queued:
      "Bu e-posta gönderilemedi. Tekrar deneyin. Taslağınız kaydedildi.",
    failed_to_send_external_queued:
      "Bu e-posta bağlı harici hesabınız üzerinden gönderilemedi. Tekrar deneyin. Taslağınız kaydedildi.",
    authentication_failed:
      "Oturumunuz açılamadı. Tekrar deneyin. Hesabınız kilitlenmedi.",
    failed_to_snooze_email:
      "Bu e-posta ertelenemedi. Tekrar deneyin. E-posta hâlâ gelen kutunuzda.",
    failed_to_snooze_emails: "Bu e-postalar ertelenemedi. Tekrar deneyin.",
    failed_to_unsnooze_email:
      "Bu e-posta gelen kutunuza geri taşınamadı. Tekrar deneyin.",
    failed_to_list_snoozed:
      "Ertelenen e-postalarınız yüklenemedi. Tekrar deneyin. E-postalarınız sunucuda güvende.",
    auth_required: "Devam etmek için giriş yapın.",
    no_permission:
      "Bunu yapma izniniz yok. Bunun bir hata olduğunu düşünüyorsanız yöneticinizle iletişime geçin.",
    invalid_request: "Bu istek işlenemedi. Sayfayı yenileyip tekrar deneyin.",
    conflict:
      "Bu öğe önce başka bir yerde değiştirildi. En güncel sürümü görmek için sayfayı yenileyin.",
    rate_limited:
      "Bu işlemi çok sık yapıyorsunuz. Biraz bekleyip tekrar deneyin.",
    internal_error:
      "Bizim tarafımızda bir sorun oluştu. Birazdan tekrar deneyin.",
    connection_failed:
      "Sunucuya ulaşılamadı. Bağlantınızı kontrol edip tekrar deneyin.",
    request_timeout:
      "İstek zaman aşımına uğradı. Bağlantınızı kontrol edip tekrar deneyin.",
    unexpected_error: "Bir sorun oluştu. Tekrar deneyin.",
    encryption_keys_not_loaded:
      "Özel anahtarlarınız bu cihazda kilitli. Kilidi açmak için parolanızı girin. Sunucudaki anahtarlarınız değişmedi.",
    session_expired_reenter:
      "Oturumunuz sona erdi. Devam etmek için parolanızı girin. Çalışmanız kaydedildi.",
    encryption_keys_unavailable:
      "Özel anahtarlarınız bu cihazda kilitli. Kilidi açmak için parolanızı girin. Sunucudaki anahtarlarınız değişmedi.",
    crypto_module_unavailable:
      "Şifreleme bu cihazda yüklenemedi. Sayfayı yeniden yükleyin. Sorun sürerse bağlantınızı kontrol edin.",
    ratchet_key_generation_failed:
      "Şifreleme anahtarları bu cihazda oluşturulamadı, bu yüzden hesabınız oluşturulmadı. Tekrar deneyin ve tekrarlanırsa sayfayı yeniden yükleyin.",
    session_expired_send:
      "Bu e-posta gönderilmeden önce oturumunuz sona erdi. Göndermek için yeniden oturum açın. Taslağınız kaydedildi.",
    send_verification_required:
      "Bu e-postayı göndermek için doğrulamayı tamamlayın. Taslağınız kaydedildi.",
    failed_encrypt_envelope:
      "Bu e-posta gönderim için güvenli hâle getirilemedi. Tekrar deneyin. Taslağınız kaydedildi.",
    pgp_attachments_too_large:
      "Ekler, alıcının PGP anahtarıyla şifrelenemeyecek kadar büyük. Bu e-postayı göndermek için eklerin toplam boyutunu {{size}} altında tutun. Taslağınız kaydedildi.",
    failed_pgp_encrypt:
      "Bu e-posta alıcının PGP anahtarıyla şifrelenemedi. Tekrar deneyin. Taslağınız kaydedildi.",
    no_authenticated_account:
      "Bu cihazda giriş yapılmış bir hesap bulunamadı. Devam etmek için giriş yapın.",
    daily_limit_reached:
      "Günlük gönderim sınırınıza ulaştınız. {{time}} sonra tekrar deneyin. Taslağınız kaydedildi.",
    that_provider: "bu sağlayıcının",
    too_many_recipients:
      "Bu iletide çok fazla alıcı var. Hesabınız bir seferde {{max}} alıcıya gönderebilir ve bu sınır ilk haftanız boyunca artar. İletiyi daha küçük gruplar hâlinde gönderin. Taslağınız kaydedildi.",
    recipient_concentration:
      "{{domain}} adreslerine gönderim için saatlik sınıra ulaştınız. Tek bir sağlayıcıya aynı anda bu kadar çok ileti göndermek posta sunucularımızın engellenmesine yol açar. {{time}} sonra tekrar deneyin. Taslağınız kaydedildi.",
    attachments_too_large:
      "Bu eklerin toplam boyutu, planınızda tek bir ileti için sınır olan {{size}} değerini aşıyor. Göndermek için bir dosyayı kaldırın veya küçültün. Taslağınız kaydedildi.",
    too_many_attachments:
      "Bu iletide, tek bir ileti için sınır olan {{max}} adetten fazla ek var. Göndermek için bazı ekleri kaldırın. Taslağınız kaydedildi.",
    failed_send_email:
      "Bu e-posta gönderilemedi. Tekrar deneyin. Taslağınız kaydedildi.",
    cannot_send_no_keys:
      "Zorunlu şifreleme açık ve Aster'de {{recipients}} için bir anahtar yok. Göndermek için alıcılardan bir anahtar paylaşmalarını isteyin veya Ayarlar'da zorunlu şifrelemeyi kapatın. Taslağınız kaydedildi.",
    sender_address_refused:
      "Aster bu iletiyi Kimden alanındaki adresten gönderemedi. Göndermek için başka bir adres seçin. Taslağınız kaydedildi.",
    cannot_send_no_recipient_keys:
      "Zorunlu şifreleme açık ve alıcılarınızın hiçbirinin kayıtlı anahtarı yok. Göndermek için alıcılardan bir anahtar paylaşmalarını isteyin veya Ayarlar'da zorunlu şifrelemeyi kapatın. Taslağınız kaydedildi.",
    recipient_keys_unavailable:
      "{{recipients}} için kullanılabilir bir şifreleme anahtarı yok. Adresin doğru olduğunu kontrol edip tekrar deneyin. Taslağınız kaydedildi.",
    recipient_not_on_aster:
      "Hiçbir Aster Mail hesabı {{recipients}} adresini kullanmıyor. Yazımı kontrol edip tekrar deneyin. Taslağınız kaydedildi.",
    cannot_send_no_recovery_key:
      "Aster bu iletiyi henüz gönderemiyor çünkü alıcının hesabında onu okumak için gereken anahtarlar yok. Ondan Aster'ı herhangi bir cihazda açmasını veya uygulamasını güncellemesini isteyin, sonra yeniden deneyin. Taslağınız kaydedildi.",
    message_password_too_weak:
      "İleti parolası çok zayıf, bu yüzden ileti gönderilmedi. En az 12 karakter kullanın ve bir rakam, bir sembol ya da büyük ve küçük harfler ekleyin.",
    recipient_key_untrusted:
      "Bir alıcının şifreleme anahtarı değişti, bu yüzden ileti gönderilmedi. Göndermek için değişikliği bu kişiyle başka bir yoldan doğrulayın, ardından Yeni anahtara güven seçeneğini belirleyin.",
    recipient_key_unconfirmed:
      "Bu cihaz bir alıcının şifreleme anahtarını doğrulamadığı için mesaj gönderilmedi. Göndermek için yeniden deneyin, parmak izini bu kişiyle başka bir yoldan karşılaştırın ve ardından Anahtara güven seçeneğini belirleyin.",
    recipient_handshake_weaker:
      "Bir alıcının şifreleme anahtarları artık eskisinden daha az koruma sağlıyor, bu yüzden ileti gönderilmedi. Bu kişiden Aster'ı açmasını veya uygulamasını güncellemesini isteyin, ardından tekrar deneyin.",
    sent_copy_files_pending:
      "İletiniz gönderildi ancak ekleri henüz Gönderilenler'de değil. Kaydetmeyi tamamlamak için Aster Mail'i daha sonra tekrar açın.",
    sent_copy_files_failed:
      "İletiniz gönderildi ancak ekleri Gönderilenler'e kaydedilemedi.",
    sent_copy_keys_missing:
      "Hesabınızın yayımlanmış şifreleme anahtarı yok. Bu nedenle Gönderilenler'deki bu iletinin kopyası diğer cihazlarınızda açılmayabilir.",
    recipient_lane_key_refused:
      "Bir alıcının yayımladığı şifreleme anahtarı doğrulamayı geçemedi, bu yüzden ileti gönderilmedi. Alıcı Aster'ı açıp yeni anahtarlar yayımlayana kadar yeniden göndermek işe yaramaz. Taslağınız kaydedildi.",
    recipient_key_unchecked:
      "Bir alıcının güvenlik numarasının tekrar karşılaştırılması gerektiği için ileti gönderilmedi. Kişiyi açın, güvenlik numarasını seçin ve numaraları karşılaştırın. Taslağınız kaydedildi.",
    recipient_verification_unreadable:
      "Bir alıcının kayıtlı güvenlik numarası doğrulaması bu cihazda okunamadığı için ileti gönderilmedi. Kişiyi açın, güvenlik numarasını seçin ve doğrulamayı kaldırın. Taslağınız kaydedildi.",
    recipient_key_unreadable:
      "Bir alıcının kayıtlı şifreleme anahtarı bu cihazda okunamıyor, bu yüzden ileti gönderilmedi. Göndermek için anahtarı bu kişiyle başka bir yoldan doğrulayın, ardından Yeni anahtara güven seçeneğini belirleyin.",
    conversation_state_unconfirmed:
      "Bu konuşmanın en son şifreleme durumu doğrulanamadı, bu yüzden ileti gönderilmedi. Bağlantınızı denetleyip yeniden deneyin. Taslağınız kaydedildi.",
    conversation_state_storage_failed:
      "Bu konuşmanın şifreleme durumu bu cihazda okunamadı veya kaydedilemedi, bu yüzden ileti gönderilmedi. Yeniden göndermeyi deneyin. Taslağınız kaydedildi.",
    conversation_state_busy:
      "Gönderim sırasında başka bir pencere veya cihaz bu konuşmayı güncelledi, bu yüzden ileti gönderilmedi. Yeniden göndermeyi deneyin. Taslağınız kaydedildi.",
    recipient_bundle_unreadable:
      "Bir alıcının yayımladığı şifreleme anahtarları okunamadı, bu yüzden ileti gönderilmedi. Daha sonra yeniden deneyin. Taslağınız kaydedildi.",
    conversation_state_missing:
      "Bu konuşmanın şifreleme durumu sunucuda bulunamadı, bu yüzden ileti gönderilmedi. Geri yüklemek için oturumu kapatıp yeniden açın. Taslağınız kaydedildi.",
    key_trust_check_failed:
      "Alıcıların şifreleme anahtarları denetlenemedi, bu yüzden ileti gönderilmedi. Bağlantınızı denetleyip yeniden deneyin.",
    recipient_classification_unavailable:
      "{{recipients}} için teslim yöntemi doğrulanamadı. Bağlantınızı denetleyip yeniden deneyin.",
    failed_send_external:
      "Bu e-posta bağlı harici hesabınız üzerinden gönderilemedi. Tekrar deneyin. Taslağınız kaydedildi.",
    failed_queue_email:
      "Bu e-posta gönderim için sıraya alınamadı. Tekrar deneyin. Taslağınız kaydedildi.",
    no_active_account:
      "Bu cihazda giriş yapılmış bir hesap bulunamadı. Devam etmek için giriş yapın.",
    failed_queue_reply:
      "Bu yanıt gönderim için sıraya alınamadı. Tekrar deneyin. Taslağınız kaydedildi.",
    no_recipients: "Göndermeden önce en az bir alıcı ekleyin.",
    failed_queue_forward:
      "Bu iletme gönderim için sıraya alınamadı. Tekrar deneyin. Taslağınız kaydedildi.",
    failed_send:
      "Bu e-posta gönderilemedi. Tekrar deneyin. Taslağınız kaydedildi.",
    send_unconfirmed:
      "Aster bu e-postanın gönderildiğini doğrulayamadı. Tekrar denemeden önce Gönderilmiş klasörünü kontrol edin. Taslağınız kaydedildi.",
    scheduled_unverifiable:
      "Bu planlanmış e-posta doğrulanamıyor, bu yüzden yalnızca iptal edebilirsiniz.",
    scheduled_may_have_sent:
      "Bu zamanlanmış e-posta zaten gönderilmiş olabileceği için iptal edilmedi. Gönderilmiş klasörünü kontrol edin.",
    incorrect_password:
      "Parola yanlış. Tekrar deneyin. Hesabınız kilitlenmedi.",
    no_keys_available:
      "Özel anahtarlarınız bu cihazda kilitli. Kilidi açmak için parolanızı girin. Sunucudaki anahtarlarınız değişmedi.",
    session_expired_login: "Bu oturum sona erdi. Güvenliğiniz için lütfen tekrar giriş yapın.",
    saved_accounts_unavailable:
      "Aster şu anda kayıtlı hesaplarınızı okuyamıyor. Hesaplar hâlâ bu cihazda.",
    session_identity_mismatch:
      "Bu cihazda başka bir hesapla oturum açılmıştı, bu nedenle Aster hesapları ayrı tutmak için oturumunuzu kapattı. Yeniden oturum açın. Verileriniz değişmedi.",
    vault_rolled_back:
      "Bu cihazda, sunucunun gönderdiğinden daha yeni bir şifreleme anahtarı kopyası var, bu yüzden Aster Mail eski kopyayı kullanmadı. Tekrar oturum açın. Bu sorun devam ederse destek ekibiyle iletişime geçin.",
    key_material_unavailable:
      "Özel anahtarlarınız bu cihazda kilitli. Kilidi açmak için parolanızı girin. Sunucudaki anahtarlarınız değişmedi.",
    storage_compromised:
      "Bu cihazdaki şifrelenmiş veriler Aster'in beklediğiyle eşleşmiyor. Bu durum, verilere müdahale edildiğine işaret edebilir. Oturumu kapatıp yeniden açın. Uyarı tekrar görünürse hemen hello@aster.me ile iletişime geçin. Sunucudaki verileriniz değişmedi.",
    registration_failed:
      "Kayıt tamamlanmadı ve hesap oluşturulmadı. Baştan başlayıp tekrar deneyin.",
    registration_cancelled: "Kayıt iptal edildi",
    authentication_failed_webauthn:
      "Geçiş anahtarınızla oturum açılamadı. Tekrar deneyin veya başka bir doğrulama yöntemi kullanın.",
    passkey_sign_in_not_found:
      "Geçiş anahtarıyla oturum açma iptal edildi veya bu hesap için geçiş anahtarı bulunamadı. Tekrar deneyin veya başka bir doğrulama yöntemi kullanın.",
    passkey_sign_in_timed_out:
      "Geçiş anahtarıyla oturum açma zaman aşımına uğradı. Tekrar deneyin ve cihazınız sorduğunda onaylayın.",
    passkey_sign_in_not_supported:
      "Bu tarayıcı bu sayfada geçiş anahtarlarını kullanamıyor. Başka bir tarayıcı deneyin veya başka bir doğrulama yöntemi kullanın.",
    authentication_cancelled: "Kimlik doğrulama iptal edildi",
    alias_empty: "Bir takma ad girin.",
    alias_too_short: "En az 3 karakter kullanın.",
    alias_too_long: "En fazla 64 karakter kullanın.",
    alias_consecutive_dots: "Takma ad art arda iki nokta içeremez.",
    alias_numeric_only: "Takma ad yalnızca rakamlardan oluşamaz.",
    alias_not_available: "Bu takma ad alınmış. Farklı birini deneyin.",
    alias_invalid_chars:
      "Yalnızca harf, rakam, nokta, alt çizgi ve tire kullanın.",
    domain_empty: "Bir alan adı girin.",
    domain_too_long: "Bu alan adı çok uzun. Daha kısa birini kullanın.",
    domain_reserved:
      "astermail.org veya aster.cx alan adlarını burada kullanamazsınız. Sahip olduğunuz başka bir alan adını kullanın.",
    domain_reserved_new_domain:
      "aster.me, astermail.org veya aster.cx alan adlarını burada kullanamazsınız. Sahip olduğunuz başka bir alan adını kullanın.",
    domain_invalid_format: "Geçerli bir alan adı girin.",
    domain_www_prefix: "Alan adınızı www olmadan girin.",
    domain_invalid_label:
      "Bu alan adının bir bölümü çok uzun veya çok kısa. Alan adını kontrol edin ve tekrar deneyin.",
    domain_invalid_chars:
      "Bu alan adı izin verilmeyen karakterler içeriyor. Yazımı kontrol edin ve tekrar deneyin.",
    address_empty: "Adresin @ işaretinden önceki kısmını girin.",
    address_too_short: "En az bir karakter girin.",
    address_too_long: "En fazla 64 karakter kullanın.",
    address_invalid_chars:
      "Yalnızca harf, rakam, nokta, alt çizgi ve tire kullanın.",
    address_consecutive_dots: "Adres art arda iki nokta içeremez.",
    address_numeric_only: "Adres yalnızca rakamlardan oluşamaz.",
    max_accounts:
      "Aynı anda en fazla {{max}} hesapta oturum açabilirsiniz. Başka bir hesap eklemek için birini kaldırın.",
    account_already_added:
      "Bu hesap zaten bu cihazda oturum açmış. Hesap menüsünden ona geçin.",
    client_upgrade_required:
      "Hesabınızı kullanmaya devam etmek için Aster Mail'i en son sürüme güncelleyin.",
    failed_encrypt_draft:
      "Bu taslak bu cihaza güvenli şekilde kaydedilemedi. Tekrar deneyin. Metniniz hâlâ düzenleyicide.",
    failed_decrypt_draft:
      "Bu taslak bu cihazda açılamadı. Oturumu kapatıp yeniden açın, ardından tekrar deneyin.",
    version_conflict:
      "Bu öğe önce başka bir yerde değiştirildi. En güncel sürümü görmek için sayfayı yenileyin.",
    file_too_large:
      "Bu dosya {{size}} MB boyutunda ve {{limit}} MB sınırını aşıyor. Daha küçük bir dosya deneyin.",
    no_emails_in_mbox:
      "Bu MBOX dosyasında okunabilir e-posta yok. Farklı bir dışa aktarma dosyası deneyin.",
    no_emails_in_pst:
      "Bu PST dosyasında okunabilir e-posta yok. Farklı bir dışa aktarma dosyası deneyin.",
    no_data_in_csv:
      "Bu CSV dosyasında hiç satır yok. Farklı bir dosya deneyin.",
    email_skipped_size:
      "{{number}} numaralı e-posta {{limit}} MB sınırını aştığı için atlandı. İçe aktarmanın geri kalanı devam ediyor.",
    failed_parse_email:
      "{{number}} numaralı e-posta okunamadı: {{error}}. İçe aktarmanın geri kalanı devam ediyor.",
    failed_parse_pst:
      "Bu PST dosyasındaki bir ileti okunamadı: {{error}}. Bunun yerine Outlook'tan MBOX olarak dışa aktarın.",
    pst_conversion_required:
      "Aster, PST dosyalarını doğrudan okuyamaz. İçe aktarmak için e-postalarınızı Outlook'tan MBOX veya ayrı EML dosyaları olarak dışa aktarın.",
    failed_parse_pst_file:
      "Bu PST dosyası okunamadı: {{error}}. E-posta istemcinizden MBOX olarak dışa aktarıp tekrar deneyin.",
    no_valid_emails_csv:
      "Bu CSV dosyasında kullanılabilir e-posta bulunamadı. Dosyada from, to, subject, body ve date gibi sütunlar olmalı. Başlıkları kontrol edin ve tekrar deneyin.",
    failed_parse_csv:
      "Bu CSV dosyası okunamadı: {{error}}. Dosyayı kontrol edin ve tekrar deneyin.",
    failed_parse_eml:
      "Bu EML dosyası okunamadı: {{error}}. Dosyayı kontrol edin ve tekrar deneyin.",
    row_skipped:
      "{{number}} numaralı satır gerekli alanlar eksik olduğu için atlandı. İçe aktarmanın geri kalanı devam ediyor.",
    emails_skipped_invalid:
      "Göndereni veya gövdesi olmayan {{count}} e-posta atlandı. Geri kalanlar içe aktarıldı.",
    unrecognized_format:
      "Aster {{name}} dosyasını okuyamıyor. Desteklenen biçimler MBOX, EML, CSV ve PST. Dosyayı bunlardan biri olarak kaydedip tekrar deneyin.",
    unknown_error: "Bir sorun oluştu. Tekrar deneyin.",
    health_check_failed: "Tanılama tamamlanmadı. Tekrar deneyin.",
    unexpected_health_check_error:
      "Tanılama sırasında bir hata oluştu. Tekrar deneyin.",
    all_emails_rejected:
      "Bu dosyadaki {{count}} e-postanın tamamı, her birinde gönderen veya içerik eksik olduğu için atlandı ve hiçbir şey içe aktarılmadı. Kaynak dışa aktarma dosyasını kontrol edin ve tekrar deneyin.",
    post_quantum_unavailable:
      "Aster, Aster hesapları arasındaki iletileri kuantum sonrası şifrelemeyle korur ve {{recipients}} henüz kuantum sonrası anahtar yayımlamadı. Aster’ı açmasını veya uygulamasını güncellemesini isteyip tekrar deneyin. Taslağınız kaydedildi.",
    post_quantum_unverified:
      "Aster, Aster hesapları arasındaki iletileri kuantum sonrası şifrelemeyle korur ve {{recipients}} için kuantum sonrası anahtarları doğrulayamadı. Biraz sonra tekrar deneyin veya Aster’ı açmasını isteyin. Taslağınız kaydedildi.",
    post_quantum_downgraded:
      "{{recipients}} kuantum sonrası anahtarlar yayımlıyor, ancak Aster bu ileti için doğrulayabileceği bir anahtar bulamadı. Bunun nedeni bir sunucu sorunu olabileceği gibi anahtar sorgusunun değiştirilmesi de olabilir. Daha sonra tekrar deneyin. Taslağınız kaydedildi.",
    load_failed: "Bu içerik yüklenemedi. Tekrar deneyin.",
    data_integrity_failed:
      "Bu veriler bütünlük denetiminden geçemediği için yüklenmedi.",
    note_too_large: "Bu not çok uzun. Kısaltıp tekrar deneyin.",
    number_out_of_range: "{{min}} ile {{max}} arasında bir tam sayı girin.",
    invalid_date: "Geçerli bir tarih girin.",
  },
  folder_retention: {
    title: "Klasörleri otomatik temizleme",
    subtitle:
      "Bir klasördeki eski e-postaları otomatik olarak kaldırın. Yıldızlı ve sabitlenmiş e-postalar her zaman saklanır.",
    add: "Otomatik temizleme ekle",
    empty_title: "Henüz otomatik temizlenen klasör yok",
    empty_description:
      "Bir klasör ve saklama süresi seçin, düzeni kendiliğinden korunsun.",
    edit_title: "Klasörü otomatik temizleme",
    folder: "Klasör",
    select_folder: "Bir klasör seçin",
    no_folders:
      "Otomatik temizlemeyi kullanmak için önce özel bir klasör oluşturun.",
    retention_period: "Şu süreden eski e-postaları sil",
    days_suffix: "gün",
    mode: "Temizlerken",
    mode_trash: "Çöp kutusuna taşı",
    mode_trash_hint: "Yaklaşık 30 gün boyunca geri alınabilir",
    mode_permanent: "Kalıcı olarak sil",
    mode_permanent_hint: "Geri alınamaz",
    mode_archive: "Arşive taşı",
    mode_archive_hint: "Gelen kutusundan çıkar, saklanır ve geri alınabilir",
    enabled: "Etkin",
    preview_some: "Sonraki çalışmada yaklaşık {{count}} e-posta temizlenecek.",
    preview_some_one:
      "Sonraki çalışmada yaklaşık {{count}} e-posta temizlenecek.",
    preview_none: "Şu anda bu kurala uyan e-posta yok.",
    keeps_note: "Yıldızlı ve sabitlenmiş e-postalar her zaman saklanır.",
    save: "Kaydet",
    cancel: "İptal",
    delete: "Sil",
    remove: "Kaldır",
    permanent_confirm:
      "Bu klasörde {{days}} günden eski e-postalar kalıcı olarak silinsin mi? Bu işlem geri alınamaz.",
    summary_older_than: "{{days}} günden eski",
    summary_trash: "çöp kutusuna",
    summary_permanent: "kalıcı olarak",
    summary_archive: "arşive",
    card_badge: "Otomatik temizleme",
    disabled_badge: "Kapalı",
    upgrade_title: "Klasörleri otomatik temizleme ücretli bir özelliktir",
    upgrade_body:
      "Klasörleri otomatik temizlemek için Star veya üstüne yükseltin.",
    save_failed: "Otomatik temizleme kuralı kaydedilemedi. Tekrar deneyin.",
    load_failed: "Otomatik temizleme kuralları yüklenemedi. Tekrar deneyin.",
    deleted_toast: "Otomatik temizleme kuralı kaldırıldı.",
    saved_toast: "Otomatik temizleme kuralı kaydedildi.",
  },
  mail_rules: {
    expr_empty_expression: "Kaydetmeden önce bir ifade girin.",
    expr_unterminated_string: "Bir değerin kapanış tırnağı eksik.",
    expr_unexpected_char: '"{{value}}" karakterine burada izin verilmiyor.',
    expr_unexpected_token:
      '"{{value}}" burada beklenmiyor. Yazımı, tırnak işaretlerini ve parantezleri kontrol edin.',
    expr_expected_rparen: "Kapanış parantezi eksik.",
    expr_expected_field:
      "Buraya from.address, subject veya has_attachment gibi bir alan adı girin.",
    expr_unknown_field:
      '"{{value}}" kullanabileceğiniz bir alan değil. from.address, subject, body, has_attachment, spam_score veya date_received deneyin.',
    expr_too_many_sources: "Bu kural en fazla {{value}} kaynak içerebilir.",
    expr_expected_operator:
      "Buraya is, contains, ends_with veya greater_than gibi bir operatör girin.",
    expr_expected_string: 'Değeri tırnak içinde girin, örneğin "example.com".',
    expr_expected_number: "Buraya bir sayı girin.",
    expr_invalid_number: "Bu sayı geçerli değil.",
    expr_expected_is: 'Burada "is" sözcüğü bekleniyordu.',
    expr_expected_bool_value: "Buraya true veya false girin.",
    expr_expected_bool_value_got:
      'Buraya true veya false girin, "{{value}}" değil.',
    expr_expected_auth_value: "Buraya pass, fail, none veya missing girin.",
    expr_expected_auth_value_got:
      'Buraya pass, fail, none veya missing girin, "{{value}}" değil.',
    expr_expected_numeric_op:
      "Buraya >, <, = veya equals gibi sayısal bir karşılaştırma girin.",
    expr_expected_date_op: "Buraya older_than_days veya newer_than_days girin.",
    expr_expected_date_op_got:
      'Buraya older_than_days veya newer_than_days girin, "{{value}}" değil.',
    expr_bad_address_op:
      '"{{value}}" operatörü adres alanlarında çalışmaz. is, contains, starts_with, ends_with, matches_domain veya matches_regex deneyin.',
    expr_bad_text_op:
      '"{{value}}" operatörü metin alanlarında çalışmaz. is, contains, starts_with, ends_with, is_empty veya matches_regex deneyin.',
    expr_bad_attachment_op:
      '"{{value}}" operatörü ek adlarında çalışmaz. contains, ends_with veya matches_regex deneyin.',
    expr_unhandled_field: "Bu alan burada kullanılamaz.",
    expr_misplaced_case_flag:
      "case_sensitive yalnızca tırnak içindeki bir metin değerinden sonra gelebilir.",
    expr_internal_error:
      "Bu ifade okunamadı. Söz dizimini kontrol edip tekrar deneyin.",
    expr_server_rejected:
      "İfadenin bu kısmı kaydedilemiyor. Söz dizimini kontrol edip yeniden deneyin.",
    expr_line_col: "(satır {{line}}, sütun {{col}})",
    editor_description: "Kuralınıza bir ad verin ve ne yapacağını belirtin.",
    editor_server_notice:
      "Kurallar Aster sunucularında çalışır, bu nedenle Aster koşullarını ve eylemlerini okuyabilir.",
    drag_handle: "Sürükleme tutamacı",
    no_labels: "Etiket yok",
    no_labels_create_hint: "Henüz etiket yok. Yan panelden bir tane oluşturun.",
    title: "Posta Kuralları",
    subtitle: "Gelen postaları otomatik olarak düzenleyin.",
    new_rule: "Yeni kural",
    at_limit_upgrade:
      "Plan posta kuralı sınırınıza ulaştınız. Daha fazlası için yükseltin.",
    rule_limit_reached: "Posta kuralı sınırına ulaşıldı",
    rule_limit_body:
      "Planınızın posta kuralı sınırına ulaştınız. Daha fazla eklemek için planınızı yükseltin.",
    edit_rule: "Kuralı düzenle",
    create_rule: "Kural oluştur",
    save_rule: "Kuralı kaydet",
    cancel: "İptal",
    delete: "Sil",
    rule_name_placeholder: "Kural adı",
    rule_color: "Renk",
    when_mail_matches: "Posta şunlarla eşleştiğinde",
    match_all: "tüm koşullar",
    match_any: "herhangi bir koşul",
    do_this: "Bunu yap",
    add_condition: "Koşul ekle",
    apply_to_existing: "Mevcut postaya şimdi uygula",
    apply_to_existing_started:
      "Bu kural mevcut postanıza uygulanıyor. İşlem arka planda çalışır.",
    apply_to_existing_failed:
      "Bu kuralın uygulanması başlatılamadı. Tekrar deneyin.",
    apply_to_existing_cancel: "Uygulamayı durdur",
    apply_to_existing_cancel_failed:
      "Bu çalıştırma durdurulamadı. Tekrar deneyin.",
    apply_to_existing_queued: "Kuyrukta...",
    apply_to_existing_progress:
      "Uygulanıyor: {{scanned}} tarandı, {{applied}} güncellendi",
    apply_to_existing_progress_total:
      "Uygulanıyor: {{total}} içinden {{scanned}} tarandı, {{applied}} güncellendi",
    apply_to_existing_done:
      "Tamamlandı: {{scanned}} tarandı, {{applied}} güncellendi",
    apply_to_existing_done_encrypted:
      "Bitti: {{scanned}} tarandı, {{applied}} güncellendi. Bu kural {{count}} şifreli iletiyi atladı, çünkü bunları yalnızca cihazınız okuyabilir.",
    apply_to_existing_done_encrypted_one:
      "Bitti: {{scanned}} tarandı, {{applied}} güncellendi. Bu kural {{count}} şifreli iletiyi atladı, çünkü onu yalnızca cihazınız okuyabilir.",
    apply_to_existing_done_encrypted_other:
      "Bitti: {{scanned}} tarandı, {{applied}} güncellendi. Bu kural {{count}} şifreli iletiyi atladı, çünkü bunları yalnızca cihazınız okuyabilir.",
    apply_to_existing_canceled: "Durduruldu: {{applied}} güncellendi",
    apply_to_existing_canceled_encrypted:
      "Durduruldu: {{applied}} güncellendi. Bu kural {{count}} şifreli iletiyi atladı, çünkü bunları yalnızca cihazınız okuyabilir.",
    apply_to_existing_canceled_encrypted_one:
      "Durduruldu: {{applied}} güncellendi. Bu kural {{count}} şifreli iletiyi atladı, çünkü onu yalnızca cihazınız okuyabilir.",
    apply_to_existing_canceled_encrypted_other:
      "Durduruldu: {{applied}} güncellendi. Bu kural {{count}} şifreli iletiyi atladı, çünkü bunları yalnızca cihazınız okuyabilir.",
    apply_to_existing_error:
      "Mevcut postaya uygulama basarisiz oldu. Tekrar deneyin.",
    local_apply_running:
      "Bu cihazda şifreli iletiler denetleniyor: {{checked}} / {{total}}, güncellenen: {{applied}}",
    local_apply_done:
      "Bu cihazda denetlenen şifreli iletiler: {{checked}}, güncellenen: {{applied}}.",
    local_apply_unreadable: "Şifresi çözülemeyen iletiler: {{unreadable}}.",
    local_apply_stopped:
      "Şifreli ileti denetimi durduruldu: {{checked}} denetlendi, güncellenen: {{applied}}.",
    local_apply_failed: "Bazı şifreli iletiler güncellenemedi. Tekrar deneyin.",
    local_apply_unsupported:
      "Bu kural yalnızca sunucunun denetleyebildiği koşullar kullanıyor, bu yüzden şifreli iletileri sıralayamaz.",
    empty_title: "Henüz kural yok",
    empty_description:
      "Gelen postaları otomatik olarak düzenlemek için ilk kuralınızı oluşturun.",
    empty_cta: "Kural oluştur",
    applied_count: "{{count}} mesaja uygulandı",
    applied_count_one: "{{count}} mesaja uygulandı",
    field_from: "Kimden",
    field_to: "Kime/Bilgi/Gizli",
    field_subject: "Konu",
    field_body: "Gövde",
    field_has_attachment: "Eki var",
    op_is: "eşittir",
    op_contains: "içeriyor",
    op_is_not: "eşit değil",
    op_starts_with: "ile başlıyor",
    op_yes: "evet",
    op_no: "hayır",
    action_move_to: "Şuraya taşı",
    action_apply_label: "Etiket uygula",
    action_apply_labels: "Etiketler uygula",
    alias_delivery_conflict:
      "{{ alias }} takma adı {{ alias_target }} hedefine teslim ediyor, ancak bu kural e-postayı {{ rule_target }} hedefine gönderiyor ve öncelik kuraldadır.",
    alias_label_conflict:
      "{{ alias }} takma adı postasını {{ alias_target }} ile etiketliyor, bu kural ayrıca {{ rule_target }} ekler.",
    action_mark_as: "İşaretle",
    action_star: "Yıldızla",
    action_skip_inbox: "Gelen kutusunu atla",
    action_delete: "Sil",
    action_forward: "İlet",
    action_auto_reply: "Otomatik yanıtla",
    action_pin: "Sabitle",
    action_snooze: "Ertele",
    action_categorize: "Kategorize et",
    action_notify: "Bildir",
    field_reply_to: "Yanıtla",
    field_cc: "Bilgi",
    field_bcc: "Gizli",
    field_any_recipient: "Herhangi bir alıcı",
    field_header: "Başlık",
    field_list_id: "Liste Kimliği",
    field_attachment_name: "Ek adı",
    field_is_reply: "Yanıt mı",
    field_is_forward: "Yönlendirme mi",
    field_is_auto_submitted: "Otomatik gönderildi",
    field_has_calendar_invite: "Takvim daveti var",
    field_has_list_id: "Liste Kimliği var",
    field_attachment_size: "Ek boyutu",
    field_total_size: "Toplam boyut",
    field_recipient_count: "Alıcı sayısı",
    field_spam_score: "Spam skoru",
    field_date_received: "Alınma tarihi",
    field_dkim_result: "DKIM sonucu",
    field_spf_result: "SPF sonucu",
    field_dmarc_result: "DMARC sonucu",
    op_does_not_contain: "içermiyor",
    op_ends_with: "ile bitiyor",
    op_is_empty: "boş",
    op_matches_regex: "regex ile eşleşiyor",
    op_matches_domain: "alan adıyla eşleşiyor",
    op_does_not_match_domain: "alan adıyla eşleşmiyor",
    op_greater_than: "büyük",
    op_less_than: "küçük",
    op_equals: "eşit",
    op_older_than_days: "daha eski (gün)",
    op_newer_than_days: "daha yeni (gün)",
    regex_backreference:
      "\\1 gibi geri referanslar desteklenmiyor. Kalıbı bunlar olmadan yazın.",
    regex_lookaround:
      "Lookahead ve lookbehind desteklenmiyor. Kalıbı bunlar olmadan yazın.",
    regex_invalid:
      "Bu regex deseni geçerli değil. Söz dizimini kontrol edin ve tekrar deneyin.",
    regex_empty: "Kaydetmeden önce bir regex kalıbı gerekiyor.",
    regex_too_complex:
      "Bu regex kalıbı kaydedilemeyecek kadar karmaşık. Daha az tekrar veya seçenek kullanıp yeniden deneyin.",
    regex_invalid_reason: "Bu regex kalıbı geçerli değil: {{reason}}",
    regex_too_long: "Bu regex çok uzun. Kısaltıp tekrar deneyin.",
    last_condition_required:
      "Bu kuralı kaydetmeden önce en az bir koşul ekleyin.",
    last_action_required: "Bu kuralı kaydetmeden önce en az bir eylem ekleyin.",
    read: "Okunmuş",
    unread: "Okunmamış",
    none: "Hiçbiri",
    delete_rule_title: "Kural silinsin mi?",
    delete_rule_body: "Gelen posta artık bu kural tarafından filtrelenmeyecek.",
    menu_enable: "Etkinleştir",
    menu_disable: "Devre dışı bırak",
    menu_duplicate: "Çoğalt",
    menu_delete: "Sil",
    menu_run_on_existing: "Mevcut postada çalıştır",
    and_label: "VE",
    or_label: "VEYA",
    value_placeholder: "Değer",
    pick_folder: "Klasör seçin",
    pick_labels: "Etiket seçin",
    load_failed:
      "Kurallarınız yüklenemedi. Tekrar deneyin. Kayıtlı kurallarınız güvende.",
    save_failed:
      "Bu kural kaydedilemedi. Tekrar deneyin. Önceki sürüm hâlâ etkin.",
    reorder_failed:
      "Yeni sıralama kaydedilemedi. Tekrar deneyin. Kurallarınız önceki sırayla çalışmaya devam ediyor.",
    rule_delete_failed:
      "Bu kural silinemedi. Tekrar deneyin. Kural hâlâ etkin.",
    snooze_needs_future: "Gelecekte bir tarih ve saat seçin.",
    match_case: "Büyük/küçük harf eşleştir",
    header_name_placeholder: "Başlık adı",
    value_unit_bytes: "B",
    value_unit_kb: "KB",
    value_unit_mb: "MB",
    value_unit_gb: "GB",
    value_unit_days: "gün",
    auth_pass: "geçti",
    auth_fail: "başarısız",
    auth_none: "yok",
    auth_missing: "eksik",
    category_primary: "Birincil",
    category_important: "Önemli",
    category_promotions: "İndirimler",
    category_social: "Sosyal",
    category_updates: "Bildirimler",
    category_forums: "Tartışmalar",
    template_placeholder: "Şablon",
    forward_to_placeholder: "alice@ornek.com",
    snooze_1_hour: "1 saat",
    snooze_1_day: "1 gün",
    snooze_3_days: "3 gün",
    snooze_1_week: "1 hafta",
    snooze_custom: "Özel tarih",
    notify_on: "açık",
    notify_off: "kapalı",
    pin_label: "Sabitle",
    add_action: "Eylem ekle",
    more_actions: "Daha fazla eylem",
    coming_soon: "Yakında",
    untitled_rule_name: "Adsız kural",
    hint_name_required: "Bu kural için bir ad girin.",
    hint_conditions_required:
      "Bu kuralı kaydetmeden önce en az bir koşul ekleyin.",
    hint_actions_required:
      "Bu kuralı kaydetmeden önce en az bir eylem ekleyin.",
    hint_condition_incomplete:
      "Bu kuralı kaydetmeden önce tüm koşulları tamamlayın.",
    hint_forward_required: "İletilecek e-posta adresini girin.",
    hint_snooze_required: "Bir erteleme tarihi seçin.",
    hint_categorize_required: "Bir kategori seçin.",
    hint_move_to_required: "Taşınacak klasörü seçin.",
    hint_labels_required: "En az bir etiket seçin.",
    name_label: "Ad",
    editor_mode_label: "Düzenleyici modu",
    apply_existing_on_create: "Mevcut postalarınıza da uygula",
    create_from_message: "Bu iletiden kural oluştur",
    search_placeholder: "Kurallarda ara",
    no_search_results: "Aramanızla eşleşen kural yok.",
    status_off: "Kapalı",
    move_up: "Yukarı taşı",
    move_down: "Aşağı taşı",
    edit_rule_named: "{{name}} kuralını düzenle",
    toggle_rule_named: "{{name}} kuralını aç veya kapat",
    more_actions_named: "{{name}} için diğer işlemler",
    limit_notice: "Planınız en fazla {{limit}} kural içerir.",
    copy_name: "{{name}} (kopya)",
    rule_duplicated: "Kural kopyalandı",
    duplicate_failed: "Kural kopyalanamadı. Tekrar deneyin.",
    rule_created: "Kural oluşturuldu",
    rule_deleted: "{{name}} kuralı silindi",
    delete_failed: "Kural silinemedi. Tekrar deneyin.",
    toggle_failed: "Kural güncellenemedi. Tekrar deneyin.",
    toggle_from_script:
      "Bu kural bir betikten geliyor. Açmak veya kapatmak için betiği düzenleyin.",
    summary_when: "Koşul",
    summary_then: "Eylem",
    summary_and: "ve",
    summary_or: "veya",
    summary_not: "{{condition}} değil",
    summary_quoted: '"{{value}}"',
    summary_condition: "{{field}} {{operator}} {{value}}",
    summary_condition_no_value: "{{field}} {{operator}}",
    summary_bool_no: "{{field}}: hayır",
    summary_header_field: "{{name}} başlığı",
    summary_missing_value: "(değer yok)",
    summary_older_than_days: "{{formatted}} günden eski",
    summary_older_than_days_one: "{{formatted}} günden eski",
    summary_newer_than_days: "Son {{formatted}} gün içinde alındı",
    summary_newer_than_days_one: "Son {{formatted}} gün içinde alındı",
    summary_no_conditions: "Koşul yok",
    summary_no_actions: "Eylem yok",
    summary_move_to: "{{folder}} klasörüne taşı",
    summary_apply_labels: "{{labels}} etiketlerini ekle",
    summary_mark_read: "Okundu olarak işaretle",
    summary_mark_unread: "Okunmadı olarak işaretle",
    summary_forward: "{{address}} adresine ilet",
    summary_categorize: "{{category}} olarak kategorilere ayır",
    summary_notify_on: "Bana bildir",
    summary_notify_off: "Bana bildirme",
    remove_action: "Eylemi kaldır",
    field_section_recipient: "Alıcı / Gönderici",
    field_section_content: "İçerik",
    field_section_attachments: "Ekler",
    field_section_properties: "Özellikler",
    field_section_authentication: "Kimlik Doğrulama",
    your_rules: "Kurallarınız ({{count}})",
    pick_an_action: "Bir eylem seçin",
    pick_a_field: "Bir alan seçin",
    tab_visual: "Görsel",
    tab_expression: "İfade",
    expression_placeholder:
      'from.address is "alice@example.com" and subject contains "makbuz"',
    expression_parse_error:
      "Bu ifade geçerli değil. Söz dizimini kontrol edin ve tekrar deneyin.",
    cannot_render_visual:
      "Bu kuralda görsel düzenleyicinin gösteremediği iç içe koşullar var. Düzenlemek için İfade görünümünü kullanın.",
    templates_button: "Şablonlar",
    templates_title: "Kural şablonları",
    templates_subtitle:
      "Hazır bir kuralla başlayın ve kaydetmeden önce özelleştirin.",
    templates_search_placeholder: "Şablonlarda ara",
    templates_empty: "Aramanızla eşleşen şablon yok.",
    templates_use: "Şablonu kullan",
    templates_customize: "Sizden bir bilgi gerekiyor",
    templates_category_organize: "Düzenle",
    templates_category_cleanup: "Temizle",
    templates_category_priority: "Öncelik",
    templates_category_security: "Güvenlik",
    tpl_folder_auto_clean_name: "Klasörleri otomatik temizleme",
    tpl_folder_auto_clean_desc:
      "Bir klasördeki e-postaları, seçtiğiniz gün sayısını aştıklarında otomatik olarak kaldırır. Yıldızlı ve sabitlenmiş e-postalar her zaman saklanır.",
    tpl_newsletters_name: "Bültenleri ayır",
    tpl_newsletters_desc:
      "Bir ileti posta listesinden geldiğinde (List-Id başlığı taşır), Bültenler kategorisine yerleştirin.",
    tpl_social_name: "Sosyal bildirimleri topla",
    tpl_social_desc:
      "Gönderen Facebook, LinkedIn, X/Twitter veya Instagram olduğunda iletiyi Sosyal kategorisine taşıyın.",
    tpl_promotions_name: "İndirimleri yakala",
    tpl_promotions_desc:
      "Konu indirim, kampanya, kupon veya “%% indirim” içeriyorsa iletiyi İndirimler kategorisine taşıyın.",
    tpl_calendar_name: "Takvim davetlerini topla",
    tpl_calendar_desc:
      "Bir ileti takvim daveti (.ics) içerdiğinde Bildirimler kategorisine yerleştirin.",
    tpl_large_attachments_name: "Büyük ekleri işaretle",
    tpl_large_attachments_desc:
      "Bir iletide 10 MB’tan büyük bir ek olduğunda, iletiyi seçtiğiniz klasöre taşıyın. Kaydetmeden önce klasörü seçin.",
    tpl_no_reply_name: "Otomatik postaları düzenle",
    tpl_no_reply_desc:
      "Bir ileti otomatik olarak oluşturulduğunda (no-reply gönderenlerden gelen postalar gibi Auto-Submitted başlığı taşıdığında), iletiyi Bildirimler altına yerleştirin.",
    tpl_receipts_name: "Makbuzları arşivle",
    tpl_receipts_desc:
      "Konu makbuz, fatura veya sipariş onayı içeriyorsa gelen kutusunu atlayıp iletiyi Bildirimler altına yerleştirin.",
    tpl_vip_sender_name: "Önemli göndereni yıldızla",
    tpl_vip_sender_desc:
      "Seçtiğiniz bir göndericiden posta geldiğinde yıldızlayın ve bildirim gönderin. Kaydetmeden önce gönderenin adresini girin.",
    tpl_keyword_star_name: "Anahtar kelimeye göre yıldızla",
    tpl_keyword_star_desc:
      "Konu seçtiğiniz bir kelimeyi içerdiğinde iletiyi yıldızlayın. Kaydetmeden önce anahtar kelimeyi girin.",
    tpl_auth_failures_name: "Şüpheli postaları beklet",
    tpl_auth_failures_desc:
      "Bir ileti SPF, DKIM veya DMARC denetimlerinden geçemediğinde (kimlik sahteciliğinin yaygın bir işareti), gelen kutusuna almayın ve okundu olarak işaretleyin.",
    script_title: "Sieve betiği",
    script_subtitle:
      "Yeni postaları yazdığınız veya içe aktardığınız bir Sieve betiğiyle filtreleyin.",
    script_card_description:
      "Yeni postaları betiğinizle filtreler. Görüntülemek veya düzenlemek için seçin.",
    script_load_failed: "Betiğiniz yüklenemedi. Tekrar denemek için seçin.",
    script_rule_name: "Sieve betiği {{number}}",
    script_turn_on: "Betiği aç",
    script_import: "Dosya içe aktar",
    script_export: "Dışa aktar",
    script_export_this: "Bu betik",
    script_export_rules: "Diğer posta kuralları (Sieve olarak)",
    script_line: "Satır {{line}}: {{message}}",
    script_effects_title: "Bu betik ne yapar",
    script_effect_folders: "Postaları şuraya taşır: {{folders}}",
    script_effect_create:
      "Kaydettiğinizde şu klasörleri oluşturur: {{folders}}",
    script_effect_trash: "Atılan postaları çöp kutusuna taşır",
    script_effect_read: "Postaları okundu olarak işaretler",
    script_effect_star: "Postaları yıldızlar",
    script_no_effect:
      "Bu betik tüm postaları gelen kutusunda bırakır, bu nedenle kaydedilecek bir şey yok.",
    script_warning_late_flag:
      "Bu işaret, ileti klasöre yerleştirildikten sonra geldiği için etkisizdir.",
    script_warning_unreachable: "Bu bölüm hiç çalışmaz.",
    script_warning_no_effect: "Bu bölümün etkisi yoktur.",
    script_notes_title: "Betikle filtreleme hakkında",
    script_note_aster:
      "Betikler Aster dışından gelen yeni postaları filtreler. Diğer Aster adreslerinden gelen iletiler filtrelenmez.",
    script_note_spam:
      "Önemsiz olarak işaretlenen postalar, betiğiniz başka bir klasöre taşısa bile Önemsiz klasöründe kalır.",
    script_note_other_rules: "Diğer posta kurallarınız çalışmaya devam eder.",
    script_over_limit:
      "Bu betik için {{needed}} posta kuralı gerekiyor ve planınızda {{available}} kural kaldı. Betiği kısaltın veya planınızı yükseltin.",
    script_out_of_date:
      "Etkin filtreler bu betikle eşleşmiyor. Güncellemek için betiği kaydedin.",
    script_unreadable:
      "Betiğinizin metni gösterilemiyor ancak filtreleri çalışmaya devam ediyor. Değiştirmek için yeni bir betik girip kaydedin. Kaldırmak için Sil'i seçin.",
    script_saved: "Betik kaydedildi.",
    script_save_failed: "Betik kaydedilemedi. Tekrar deneyin.",
    script_changed:
      "Bu betik başka bir yerde değiştirildi. O sürümü sizinkiyle değiştirmek için yeniden kaydedin.",
    script_changed_elsewhere:
      "Bu betik başka bir yerde değiştirildi. Tekrar deneyin.",
    script_too_many_saves:
      "Çok fazla kez kaydettiniz. Bir dakika bekleyip tekrar deneyin.",
    script_folder_failed: '"{{name}}" klasörü oluşturulamadı. Tekrar deneyin.',
    script_deleted: "Betik silindi.",
    script_delete_failed: "Betik silinemedi. Tekrar deneyin.",
    script_delete_title: "Betik silinsin mi?",
    script_delete_message:
      "Yeni postalar artık bu betikle filtrelenmeyecek. Bu işlemi geri alamazsınız.",
    script_import_failed:
      "Bu dosya okunamadı. Sieve betiği içeren bir metin dosyası seçin.",
    script_replace_title: "Betik değiştirilsin mi?",
    script_replace_message:
      "İçe aktarılan dosya, düzenleyicideki metnin yerini alır.",
    script_replace_confirm: "Değiştir",
    script_skipped_title: "Bazı kurallar dışa aktarılamıyor",
    script_skipped_message:
      "Bu kurallar dosyada yer almayacak. Diğer tüm kurallar dahildir.",
    script_skipped_all:
      "Kurallarınızın hiçbiri Sieve olarak dışa aktarılamıyor.",
    script_skipped_off: "{{name}} (kapalı)",
    script_skipped_unsupported: "{{name}} (Sieve karşılığı yok)",
    script_folder_suggestion: '"{{name}}" mi demek istediniz?',
    script_problem_too_large: "Betik çok büyük. Sınır 32 KB.",
    script_problem_character: "Bu satırda izin verilmeyen bir karakter var.",
    script_problem_unexpected: "Bu satırdaki metin burada geçerli değil.",
    script_problem_unclosed_text: "Kapanış tırnağı veya nokta eksik.",
    script_problem_unclosed_comment: "Bir yorum kapatılmamış.",
    script_problem_semicolon: "Noktalı virgül eksik.",
    script_problem_unclosed_block: "Kapanış süslü ayracı eksik.",
    script_problem_nesting: "Koşullar çok derin iç içe geçmiş.",
    script_problem_text_length: "Metin çok uzun.",
    script_problem_list_length: "Listede çok fazla öğe var.",
    script_problem_number: "Sayı geçerli değil.",
    script_problem_require_first: '"require" komutunu betiğin başına taşıyın.',
    script_problem_extension: '"{{name}}" uzantısı desteklenmiyor.',
    script_problem_not_required:
      'Bunu kullanmak için betiğin başındaki "require" komutuna "{{name}}" ekleyin.',
    script_problem_command: '"{{name}}" komutu desteklenmiyor.',
    script_problem_test: '"{{name}}" testi desteklenmiyor.',
    script_problem_option: '"{{name}}" seçeneği desteklenmiyor.',
    script_problem_arguments: '"{{name}}" doğru yazılmamış.',
    script_problem_comparison: '"{{name}}" karşılaştırması desteklenmiyor.',
    script_problem_header_name: '"{{name}}" üstbilgi adı geçerli değil.',
    script_problem_address_header:
      '"{{name}}" üstbilgisi "address" ile kullanılamaz.',
    script_problem_flag: '"{{name}}" işareti desteklenmiyor.',
    script_problem_wildcards: "Kalıpta çok fazla joker karakter var.",
    script_problem_folder_missing: '"{{name}}" klasörü yok.',
    script_problem_folder_ambiguous:
      'Birden fazla klasör "{{name}}" ile eşleşiyor. Birini yeniden adlandırın.',
    script_problem_folder_label:
      '"{{name}}" bir etiket. Betikler postaları yalnızca klasörlere taşıyabilir.',
    script_problem_folder_closed:
      'Betikler postaları "{{name}}" konumuna taşıyamaz.',
    script_problem_two_folders:
      'Aynı ileti iki yere gidebilir. İlkinden sonra "stop;" ekleyin.',
    script_problem_discards_all:
      'Bu betik tüm postaları atar. "discard" öncesine bir koşul ekleyin.',
    script_problem_complex:
      "Betik çok karmaşık. Kısaltın veya daha az koşul kullanın.",
    script_problem_rule_count: "Betikte çok fazla eylem var. Kısaltın.",
  },
  badges: {
    title: "Rozetler",
    description: "Topladığın kişisel detaylar.",
    active_badge: "Aktif rozet",
    none: "Yok",
    show_on_profile: "Profilde göster",
    show_in_signature: "İmzada göster",
    empty_state: "Henüz rozet bulmadınız.",
    claim_failed: "Bu rozet kaydedilemedi. Tekrar deneyin.",
    not_earned: "Henüz kazanılmadı",
    show_on_profile_description:
      "Aktif rozetinizi diğer Aster kullanıcılarına gösterin.",
    show_in_signature_description:
      "Aktif rozetinizi giden e-posta imzalarına ekleyin.",
    granted_at: "{date} tarihinde kazanıldı",
  },
  secure_view: {
    preview: "Önizle",
    preview_attachment: "{{name}} dosyasını önizle",
    download_attachment: "{{name}} dosyasını indir",
    text_preview_truncated:
      "Bu önizleme ilk 1 MB'ı gösterir. Tamamını görmek için dosyayı indirin.",
    media_unsupported:
      "Tarayıcınız bu dosyayı oynatamıyor. Açmak için indirin.",
    expires_on: "{{date}} tarihinde sona erer",
    powered_by_prefix: "Şu aracılığıyla güvenli bir şekilde gönderildi:",
    title: "Güvenli mesaj",
    from: "Gönderen",
    expires: "Son kullanma",
    expired: "Bu güvenli mesajın süresi doldu ve artık kullanılamıyor.",
    password_prompt: "Bu mesaj korumalıdır. Görüntülemek için parolayı girin.",
    password_label: "Parola",
    view_button: "Mesajı görüntüle",
    unlocking: "Kilit açılıyor...",
    wrong_password: "Parola yanlış. Tekrar deneyin.",
    locked: "Çok fazla deneme yapıldı. Daha sonra tekrar deneyin.",
    decrypt_failed: "Bu mesajın şifresi çözülemedi.",
    loading: "Yükleniyor...",
    not_found: "Bu güvenli mesaj bulunamadı.",
    attachments: "Ekler",
    download: "İndir",
    deleted: "Bu güvenli mesaj silindi ve artık kullanılamıyor.",
    reply_label: "Yanıt gönder",
    reply_placeholder: "Yanıtınızı yazın...",
    reply_button: "Yanıtı gönder",
    reply_sending: "Gönderiliyor...",
    reply_sent: "Yanıtınız gönderildi.",
    reply_failed: "Yanıtınız gönderilemedi. Tekrar deneyin.",
    reply_not_encrypted_notice:
      "Bu yanıt uçtan uca şifreli değildir. Parola veya başka özel bilgiler eklemeyin.",
    reply_limit_reached: "Bu mesaj yanıt sınırına ulaştı.",
    delete_button: "Mesajı sil",
    delete_confirm_prompt: "Bu mesaj silinsin mi? Bu işlem geri alınamaz.",
    delete_confirm_yes: "Sil",
    delete_confirm_no: "İptal",
    delete_failed: "Bu mesaj silinemedi. Tekrar deneyin.",
  },
  compose: {},
  shared_mailboxes: {
    tab_label: "Ortak Posta Kutuları",
    create: "Oluştur",
    created: "Ortak posta kutusu oluşturuldu",
    create_failed: "Ortak posta kutusu oluşturulamadı. Tekrar deneyin.",
    create_hint:
      "{{count}}/{{max}} ortak posta kutusu. Erişimi olan herkes aynı adresten okur ve gönderir.",
    limit_reached:
      "Planınız en fazla {{max}} ortak posta kutusuna izin veriyor.",
    address_placeholder: "aile",
    empty_title: "Henüz ortak posta kutusu yok",
    empty_desc:
      "aile@{{domain}} gibi, ailenizdeki herkesin ek bir parola gerekmeden okuyup gönderim yapabileceği bir adres oluşturun.",
    frozen: "Donduruldu",
    rotation_needed: "Erişimi güncelle",
    rotation_explainer:
      "Birisi bu kutuya erişimini kaybetti. Kaldırılan üyelerin yeni postaları açamaması için anahtarları yenileyin.",
    rotate: "Anahtarları yenile",
    rotated: "Kutu anahtarları yenilendi",
    rotate_conflict:
      "Siz anahtarları yenilerken üye listesi değişti. Aster listeyi yeniledi. Anahtarları yenilemeyi tekrar deneyin.",
    grant_revoked_open_mailbox:
      "Erişim kaldırıldı. Anahtarları yenilemeyi tamamlamak için posta kutusunu açın.",
    rotated_open_mailbox:
      "Posta kutusu parolası yenilendi. Anahtarları yenilemeyi tamamlamak için posta kutusunu açın.",
    revoke_rotation_pending:
      "Erişim kaldırıldı ancak anahtarlar yenilenemedi. İşlemi tamamlamak için Anahtarları yenile'ye dokunun. Siz bunu yapana kadar üye erişimini korur.",
    created_grant_pending:
      "Posta kutusu oluşturuldu ancak Aster erişiminizi ayarlayamadı. Kullanmak için posta kutusu satırını açın ve kendinize erişim verin.",
    load_failed_retry:
      "Ortak posta kutuları yüklenemedi. Tekrar denemek için dokunun.",
    open: "Aç",
    grant_added: "Erişim verildi",
    grant_revoked: "Erişim kaldırıldı",
    has_access: "Erişimi var",
    give_access: "Erişim ver",
    always_has_access: "Sahip",
    members_heading: "Bu kutuyu kimler kullanabilir",
    storage_line: "{{total}} alanın {{used}} kadarı kullanıldı",
    deleted: "Ortak posta kutusu silindi",
    delete_confirm_button: "Kutuyu sil",
    delete_confirm_message:
      "{{address}} silinsin mi? Adres artık posta almayacak ve yeniden kaydedilemeyecek.",
    delete_confirm_title: "Ortak posta kutusunu sil",
    access_unavailable: "Bu ortak posta kutusu artık kullanılamıyor",
    member_key_untrusted:
      "Bir üyenin şifreleme anahtarı değişti veya doğrulanamadı, bu nedenle erişimi güncellenmedi. Devam etmek için yeni anahtarı bu kişiyle başka bir yoldan doğrulayın, onunla bir konuşmada Yeni anahtara güven seçeneğini belirleyin ve yeniden deneyin.",
    member_key_unconfirmed:
      "Bu cihaz bir üyenin şifreleme anahtarını doğrulamadığı için üyenin erişimi güncellenmedi. Devam etmek için yeniden deneyin, parmak izini bu kişiyle başka bir yoldan karşılaştırın ve ardından Anahtara güven seçeneğini belirleyin.",
    granter_key_unconfirmed:
      "Bu ortak posta kutusu açılmadı, çünkü onu paylaşan üyenin şifreleme anahtarı doğrulanamadan değişti. Tekrar deneyin ve kabul etmeden önce yeni parmak izini o kişiyle başka bir yolla karşılaştırın.",
    granter_prompt_title: "Ortak posta kutusu kabul edilsin mi?",
    granter_prompt_message:
      "{{granter}}, {{mailbox}} posta kutusunu sizinle paylaştı. Yalnızca bu posta kutusunu bu kişiden bekliyorsanız kabul edin.",
    granter_prompt_fingerprint:
      "{{granter}} için şifreleme anahtarı parmak izi",
    granter_prompt_scope:
      "Kabul etmeden önce bu parmak izini kişiyle yüz yüze veya telefonla gibi başka bir yolla karşılaştırın. Kabul ettiğinizde bu anahtar, bu kişinin sizinle paylaştığı posta kutularını bu cihazda açabilir. Bu kişiye gönderdiğiniz postaların nasıl şifrelendiğini değiştirmez.",
    granter_prompt_accept: "Kabul et",
    granter_prompt_decline: "Reddet",
    granter_declined:
      "Ortak posta kutusu kapalı kalır. Daha sonra Ayarlar'dan açabilirsiniz.",
    shared_by: "Paylaşan: {{email}}",
    awaiting_confirmation: "İnceleme gerekli",
    granter_changed_title: "Şifreleme anahtarı değişti",
    granter_changed_message:
      "{{mailbox}} posta kutusunu sizinle paylaşan {{granter}} kişisinin şifreleme anahtarı, kabul ettiğinizden bu yana değişti. Bu, hesap sıfırlandığında olur ancak başka birinin bu posta kutusunu açmaya çalıştığı anlamına da gelebilir. Yeni anahtarı yalnızca bu kişiyle başka bir yoldan doğruladıktan sonra kabul edin.",
    granter_previous_fingerprint: "Önceki parmak izi",
    granter_new_fingerprint: "Yeni parmak izi",
    granter_changed_accept: "Yeni anahtarı kabul et",
    granter_address_warning:
      "Bu adres gizli veya alışılmadık karakterler içeriyor. Burada gösterilmezler, bu nedenle kabul etmeden önce adresi dikkatle kontrol edin.",
    granter_access_unverified:
      "Bu ortak posta kutusu bu cihazda doğrulanamadı, bu nedenle kapalı kalır. Daha sonra tekrar deneyin veya paylaşan üyeden yeniden paylaşmasını isteyin.",
    access_unverified_tag: "Doğrulanmadı",
    unknown_member_access:
      "Aile planınızın etkin üyesi olmayan biri bu posta kutusuna erişebiliyor, bu nedenle anahtarları yenilenmedi. Aster destek ekibiyle iletişime geçin.",
    renew_confirm_message:
      "{{address}} için yeni anahtarları siz ve burada listelenen kişiler alır. Birini hariç tutmak için iptal edin ve önce o kişinin erişimini kaldırın.",
  },
  found_us: {
    banner_message:
      "Aster Mail'i ilk nereden duydunuz? Tek bir soru ve yanıtlamak isteğe bağlı.",
    banner_answer: "Yanıtla",
    banner_dismiss: "Kapat",
    remind_later: "Haftaya hatırlat",
    dont_ask: "Bir daha sorma",
    modal_title: "Aster Mail'i ilk nereden duydunuz?",
    modal_subtitle:
      "En uygun olanı seçin. Sizi buraya neyin getirdiğini bilmek, küçük bir ekibin gizliliğe önem veren daha çok kişiye ulaşmasına yardımcı olur.",
    source_reddit: "Reddit",
    source_youtube: "Bir YouTube videosu veya içerik üreticisi",
    source_friend: "Bir arkadaş, aile üyesi veya iş arkadaşı",
    source_invite_link: "Birinin size gönderdiği davet bağlantısı",
    source_search_engine: "Web araması",
    source_comparison_site: "E-posta hizmetlerini karşılaştıran bir site",
    source_privacy_directory: "Bir gizlilik rehberi veya dizini",
    source_article: "Bir makale, blog veya bülten",
    source_app_store: "Google Play, App Store veya F-Droid",
    source_github: "GitHub",
    source_social_media: "Mastodon, Bluesky, X veya başka bir sosyal uygulama",
    source_short_video: "TikTok veya Instagram'da kısa bir video",
    source_forum: "Bir forum, Discord sunucusu veya grup sohbeti",
    source_ai_assistant: "Bir yapay zeka asistanı veya sohbet botu",
    source_other: "Başka bir yer",
    other_label: "Aster Mail'i nereden duydunuz?",
    other_placeholder: "Örneğin bir podcast",
    char_count: "{{used}}/{{max}}",
    pick_one_error:
      "Yanıtınızı göndermek için bir seçenek belirleyin veya Atla'yı seçin.",
    other_required_error:
      "Nereden duyduğunuzu yazın veya başka bir seçenek belirleyin.",
    privacy_note:
      "Yanıtınız hesabınızla veya adresinizle bağlantısı olmadan ayrı olarak kaydedilir, bu yüzden size kadar izlenemez.",
    skip: "Atla",
    send: "Gönder",
    thanks: "Bizimle paylaştığınız için teşekkürler.",
    send_failed: "Yanıtınız gönderilemedi. Birazdan tekrar deneyin.",
  },
  review_prompt: {
    banner_message:
      "Aster Mail'i Trustpilot'ta değerlendirebilirsiniz. Değerlendirmeler herkese açıktır ve bu bildirimi yalnızca bir kez görürsünüz.",
    banner_open: "Trustpilot'u aç",
    banner_dismiss: "Hayır, teşekkürler",
    opens_in_new_tab: "Trustpilot'u yeni sekmede açar",
  },
  survey: {
    banner_message:
      "Aster'ı geliştirmemize yardımcı olmak için tek seferlik bir ankete katılın. Anket yaklaşık bir dakika sürer, yanıtlarınız gizli kalır ve asla paylaşılmaz.",
    banner_take: "Ankete katıl",
    banner_dismiss: "Kapat",
    remind_tomorrow: "Yarın hatırlat",
    dismiss_forever: "Bir daha sorma",
    modal_title: "Aster Mail anketi",
    modal_subtitle:
      "Yalnızca bir kez, yaklaşık bir dakika. Açık uçlu sorular isteğe bağlıdır.",
    q_source: "Aster Mail'i ilk nereden duydunuz?",
    source_reddit: "Reddit",
    source_youtube: "YouTube veya bir içerik üreticisi",
    source_tiktok_instagram: "TikTok veya Instagram",
    source_friend: "Arkadaş veya kulaktan kulağa",
    source_twitter: "X / Twitter",
    source_privacy_directory:
      "Bir gizlilik rehberi (Privacy Guides, PRISM Break, awesome-privacy)",
    source_search_engine: "Arama motoru",
    q_signup_reason: "Kaydolurken asıl aradığınız neydi?",
    signup_e2ee: "Uçtan uca şifreleme",
    signup_leave_big_tech: "Big Tech'ten uzaklaşmak",
    signup_open_source: "Açık kaynak",
    signup_specific_feature: "Belirli bir özellik",
    signup_price: "Fiyat",
    signup_curiosity: "Merak",
    q_stood_out: "Diğer seçeneklere kıyasla Aster'da en çok ne öne çıktı?",
    stood_openpgp: "Standart OpenPGP, anahtarlar her yerde çalışır",
    stood_post_quantum: "Kuantum sonrası şifreleme",
    stood_open_source: "Açık kaynak (AGPL)",
    stood_germany: "Almanya'da barındırma",
    stood_price: "Fiyat",
    stood_ui: "Arayüz / kişiselleştirme",
    q_upgrade_blocker: "Ücretli bir plana geçmenizi ne engelliyor?",
    q_upgrade_trigger: "Sonunda ücretli plana geçmenizi ne sağladı?",
    trigger_storage: "Depolama alanım doldu",
    trigger_feature: "Belirli bir özellik istedim",
    trigger_support_mission: "Misyonu / projeyi desteklemek",
    trigger_switched_fully: "Başka bir sağlayıcıdan tamamen geçtim",
    q_plan_reason: "{{plan}} planını neden seçtiniz?",
    q_cancel_reason: "Planınızı iptal etmenize ne sebep olurdu?",
    q_hesitation: "Plan satın almadan önceki en büyük tereddüdünüz neydi?",
    hesitation_price: "Fiyat",
    hesitation_trust: "Henüz güvenebileceğimden emin değildim",
    hesitation_missing_feature: "Eksik bir özellik",
    hesitation_longevity: "Aster'ın kalıcı olup olmayacağını merak ettim",
    hesitation_none: "Gerçek bir tereddüt yoktu",
    option_other: "Diğer",
    other_placeholder: "Bize daha fazla anlatın",
    open_placeholder: "Cevabınız",
    optional_label: "isteğe bağlı",
    required_error: "Bu soruyu yanıtlayın.",
    submit: "Gönder",
    submit_failed: "Anket gönderilemedi. Tekrar deneyin.",
    submitted_thanks:
      "Teşekkürler. Geri bildiriminiz Aster Mail'i geliştirmemize yardımcı oluyor ve her yanıtı okuyoruz.",
  },
  calendar: {
    change_not_saved: "Bu değişiklik kaydedilmedi.",
    panel_open_calendar: "Takvimi aç",
    panel_load_failed: "Takviminiz yüklenemedi.",
    panel_try_again: "Tekrar dene",
    panel_signed_out: "Takviminizi görmek için oturum açın.",
    panel_keys_loading: "Hesabınızın kilidi açıldığında takviminiz görünür.",
    panel_locked: "Takviminizi görmek için Aster Mail kilidini açın.",
    panel_no_calendars:
      "Henüz takviminiz yok. Takvim oluşturmak için Aster Calendar'ı açın.",
    panel_no_calendars_title: "Henüz takvim yok",
    panel_no_calendars_hint:
      "Programınızı burada görmek için Aster Calendar'da bir takvim oluşturun.",
    panel_unavailable: "Aster Calendar şu anda kullanılamıyor.",
    panel_refresh_failed:
      "Takviminiz yenilenemedi. Kaydedilmiş etkinlikleri görüyorsunuz.",
    panel_up_next: "Sıradaki",
    panel_up_next_now: "Şimdi",
    panel_up_next_in_minutes: "{count} dk sonra",
    panel_up_next_empty: "Önümüzdeki 7 gün içinde etkinlik yok",
    panel_no_events: "Etkinlik yok",
    panel_previous_month: "Önceki ay",
    panel_next_month: "Sonraki ay",
    panel_open_event: "Takvimde aç",
    panel_previous_day: "Önceki gün",
    panel_next_day: "Sonraki gün",
    panel_show_month: "Ayı göster",
    panel_hide_month: "Ayı gizle",
    panel_empty_day:
      "Planlanmış bir şey yok. Etkinlik eklemek için bir saate tıklayın.",
    panel_upcoming: "Yaklaşan",
    birthday_title: "{{name}} doğum günü",
    panel_save_failed: "Etkinlik kaydedilemedi. Tekrar deneyin.",
    panel_show_less: "Daha az göster",
    panel_timeline_hint:
      "Gün zaman çizelgesi. Etkinlik eklemek için bir saate tıklayın veya sürükleyin.",
    invite_yes: "Evet",
    invite_maybe: "Belki",
    invite_no: "Hayır",
    invite_status_going: "Katılıyorsunuz",
    invite_status_maybe: "Belki katılırsınız",
    invite_status_declined: "Katılmıyorsunuz",
    invite_change_response: "Değiştir",
    invite_added_toast: "Takviminize eklendi",
    invite_declined_toast: "Bu daveti reddettiniz",
    invite_save_failed: "Takviminize kaydedilemedi",
    invite_saved_locally: "Şifreli takviminize kaydedildi",
    calendar: "Takvim",
    month: "Ay",
    week: "Hafta",
    day: "Gün",
    agenda: "Ajanda",
    today: "Bugün",
    previous_period: "Önceki",
    next_period: "Sonraki",
    search_events: "Etkinlik ara",
    only_you_can_read_calendar:
      "Takviminizi yalnızca siz okuyabilirsiniz. Etkinlikler cihazınızdan ayrılmadan önce şifrelenir.",
    all_day: "Tüm gün",
    more_events: "+{{count}} daha",
    no_upcoming_events: "Etkinlik yok",
    no_upcoming_events_hint: "Oluşturduğunuz etkinlikler burada görünür.",
    new_event: "Yeni etkinlik",
    edit_event: "Etkinliği düzenle",
    delete_event: "Etkinliği sil",
    delete_event_confirmation:
      "“{{title}}” silinsin mi? Bu işlem geri alınamaz.",
    event_title: "Başlık",
    event_title_placeholder: "Bir başlık ekleyin",
    starts: "Başlangıç",
    ends: "Bitiş",
    location: "Konum",
    location_placeholder: "Bir konum ekleyin",
    description: "Açıklama",
    description_placeholder: "Not ekleyin",
    reminder: "Hatırlatıcı",
    reminder_none: "Hatırlatıcı yok",
    reminder_at_start: "Başlangıç saatinde",
    reminder_minutes_before: "{{count}} dakika önce",
    title_required: "Bu etkinlik için bir başlık ekleyin",
    invalid_dates: "Geçerli bir başlangıç ve bitiş saati girin",
    end_before_start: "Bitiş saati başlangıç saatinden önce",
    weekday_sun: "Paz",
    weekday_mon: "Pzt",
    weekday_tue: "Sal",
    weekday_wed: "Çar",
    weekday_thu: "Per",
    weekday_fri: "Cum",
    weekday_sat: "Cmt",
    calendar_navigation: "Takvim gezinmesi",
    aster_calendar: "Aster Takvim",
    back_to_mail: "Mail’e dön",
    my_calendars: "Takvimlerim",
    attendee_accepted: "Katılıyor",
    attendee_declined: "Reddetti",
    attendee_pending: "Yanıt bekleniyor",
    attendee_tentative: "Belki",
    invite_body_canceled: "{{organizer}}, {{title}} etkinliğini iptal etti.",
    invite_body_footer:
      "Başka bir takvim uygulamasından yanıtlamak için ekteki invite.ics dosyasını açın.",
    invite_body_intro: "{{organizer}} sizi {{title}} etkinliğine davet ediyor.",
    invite_body_organizer: "Düzenleyen: {{organizer}}",
    invite_body_reply:
      "{{name}}, {{title}} etkinliğine {{response}} yanıtını verdi.",
    invite_body_updated: "{{organizer}}, {{title}} etkinliğini güncelledi.",
    invite_body_when: "Ne zaman: {{when}}",
    invite_body_where: "Nerede: {{where}}",
    invite_canceled_subject: "İptal edildi: {{title}} @ {{range}}",
    invite_card_add: "Takvime ekle",
    invite_card_cancel: "İptal edilen etkinlik",
    invite_card_canceled_chip: "İptal edildi",
    invite_card_mark_canceled: "İptal edildi olarak işaretle",
    invite_card_guests: "Konuklar",
    invite_card_in_calendar: "Takviminizde",
    invite_card_loading: "Davet okunuyor...",
    invite_card_organizer_label: "Düzenleyen: {{name}}",
    invite_card_organizer_self: "Bu etkinliği siz düzenliyorsunuz.",
    invite_card_remove_canceled: "İptal edilen etkinliği kaldır",
    invite_card_removed_toast: "Etkinlik takviminizden kaldırıldı.",
    invite_card_reply: "Davetinize yanıt",
    invite_card_reply_no_event: "Bu etkinlik takviminizde yok.",
    invite_card_reply_recorded: "Bu yanıt etkinliğinize işlendi.",
    invite_card_reply_unchanged: "Bu yanıt etkinliğinizi değiştirmedi.",
    invite_card_reply_unmatched:
      "Bu yanıt bu etkinliğin bir konuğundan gelmedi, bu nedenle etkinliğiniz değişmedi.",
    invite_card_request: "Davet",
    invite_card_unverified_sender:
      "Aster bu davetin {{email}} adresinden geldiğini doğrulayamıyor. Takviminize eklemeden veya bağlantılarını açmadan önce gönderene güvendiğinizden emin olun.",
    invite_card_update: "Güncellenen davet",
    invite_card_update_unmatched:
      "Bu ileti bu etkinliğin düzenleyicisinden gelmedi, bu nedenle etkinliğiniz değişmedi.",
    invite_card_you: "Siz",
    invite_card_reply_sent: "Yanıtınız düzenleyene gönderildi.",
    invite_reply_subject: "{{response}}: {{title}} @ {{range}}",
    invite_subject: "Davet: {{title}} @ {{range}}",
    invite_updated_subject: "Güncellenen davet: {{title}} @ {{range}}",
    invite_your_response: "Yanıtınız",
    untitled_event: "(Başlıksız)",
    invite_card_join: "Toplantıya katıl",
    invite_card_calendar_failed:
      "Yanıtınız gönderildi ancak Aster bu etkinliği takviminize ekleyemedi.",
    invite_card_reply_send_failed: "Yanıtınız gönderilemedi. Tekrar deneyin.",
    invite_card_reply_address_unavailable:
      "Bu daveti alan adres e-posta gönderemediği için Aster yanıtınızı göndermedi. Yanıt vermek için bu adresi yeniden açın.",
    invite_card_organizer_mismatch:
      "Bu davet {{sender}} tarafından gönderildi, ancak düzenleyen olarak {{organizer}} görünüyor. Bunu beklemiyorsanız yanıt vermeden önce düzenleyenle görüşün.",
    invite_card_reply_confirm:
      "Yanıtınız gönderen {{sender}} adresine değil, {{organizer}} adresine gidecek. Yalnızca bu düzenleyene güveniyorsanız gönderin.",
    invite_card_reply_from: "{{address}} adresinden yanıt veriyorsunuz.",
    invite_card_reply_from_confirm:
      "Aster bu davetin hangi adresinize geldiğini belirleyemiyor. {{organizer}}, yanıtınızın {{address}} adresinden geldiğini görecek.",
    invite_card_reply_confirm_send: "Yanıtı gönder",
  },
  settings_search: {
    two_factor: "2FA",
    account_recovery: "Hesap kurtarma",
    actions: "Eylemler",
    active_sessions: "Etkin oturumlar",
    add_ons: "Eklentiler",
    advanced: "Gelişmiş",
    allowlist: "İzin listesi",
    animations: "Animasyonlar",
    app_lock: "Uygulama kilidi",
    auto_archive: "Otomatik arşivleme",
    auto_forward: "Otomatik iletme",
    auto_label: "Otomatik etiket",
    auto_clean: "Otomatik temizleme",
    auto_logout: "Otomatik oturum kapatma",
    auto_update: "Otomatik güncelleme",
    badge: "Rozet",
    badge_count: "Rozet sayısı",
    block: "Engelle",
    bug_report: "Hata bildirimi",
    build_info: "Sürüm bilgileri",
    changelog: "Yenilikler",
    checkup: "Kontrol",
    children: "Çocuklar",
    code: "Kod",
    composing_and_replies: "Yazma ve yanıtlar",
    configuration: "Yapılandırma",
    confirmations: "Onaylar",
    connect_apple_mail: "Apple Mail bağla",
    contact_support: "Destekle iletişime geç",
    content_protection: "İçerik koruması",
    control: "Denetim",
    create: "Oluştur",
    create_ghost_alias: "Hayalet takma ad oluştur",
    credits: "Krediler",
    crypto: "Kripto",
    custom: "Özel",
    custom_domain: "Özel alan adı",
    dns_records: "DNS kayıtları",
    danger_zone: "Riskli bölge",
    dark_mode: "Koyu mod",
    desktop: "Masaüstü",
    device: "Cihaz",
    directories: "Dizinler",
    display: "Görünüm",
    domains: "Alan adları",
    download: "İndir",
    duration: "Süre",
    duress_pin: "Acil durum PIN kodu",
    edit: "Düzenle",
    email: "E-posta",
    email_forwarding: "E-posta iletme",
    email_summary: "E-posta özeti",
    events: "Olaylar",
    export: "Dışa aktar",
    external_accounts: "Dış hesaplar",
    features: "Özellikler",
    format: "Biçim",
    forward: "İlet",
    generate: "Oluştur",
    ghost_aliases: "Hayalet takma adlar",
    gmail: "Gmail",
    hardware_keys: "Güvenlik anahtarları",
    imap: "IMAP",
    invite: "Davet et",
    invoices: "Faturalar",
    key_rotation: "Anahtar değişimi",
    keyboard: "Klavye",
    keyboard_shortcuts: "Klavye kısayolları",
    keys: "Anahtarlar",
    language: "Dil",
    language_and_format: "Dil ve biçim",
    layout: "Yerleşim",
    links: "Bağlantılar",
    logs: "Günlükler",
    manage: "Yönet",
    members: "Üyeler",
    motion_and_layout: "Hareket ve yerleşim",
    navigation_panel: "Gezinme paneli",
    notification_sound: "Bildirim sesi",
    outlook: "Outlook",
    passkeys: "Geçiş anahtarları",
    password: "Parola",
    password_protected_folders: "Parola korumalı klasörler",
    payment: "Ödeme",
    payment_method: "Ödeme yöntemi",
    performance: "Performans",
    plan: "Plan",
    position: "Konum",
    profile: "Profil",
    proton: "Proton",
    push: "Anlık bildirim",
    quiet_hours: "Sessiz saatler",
    reading: "Okuma",
    reading_and_conversations: "Okuma ve konuşmalar",
    reading_pane: "Okuma bölmesi",
    recovery: "Kurtarma",
    referral_code: "Davet kodu",
    rename_hardware_key: "Güvenlik anahtarını yeniden adlandır",
    revoke_smtp_token: "SMTP belirtecini iptal et",
    revoke_device: "Cihazı iptal et",
    smtp_settings: "SMTP ayarları",
    security: "Güvenlik",
    sending: "Gönderme",
    session: "Oturum",
    sessions: "Oturumlar",
    settings: "Ayarlar",
    setup: "Kurulum",
    sound: "Ses",
    spam: "İstenmeyen",
    stats: "İstatistikler",
    storage: "Depolama",
    storage_add_on: "Depolama eklentisi",
    subscriptions: "Abonelikler",
    support: "Destek",
    swipe: "Kaydırma",
    test: "Test",
    text: "Metin",
    theme: "Tema",
    threading: "Konuşmalar",
    tokens: "Belirteçler",
    tracking_protection: "İzleme koruması",
    translation: "Çeviri",
    undo_send: "Göndermeyi geri al",
    vacation_reply: "Tatil yanıtı",
    vanguard: "Vanguard",
    vision: "Görme",
  },
  guard: {
    step_up_title: "Siz olduğunuzu doğrulayın",
    step_up_description: "Guard ayarlarını değiştirmek için parolanızı girin.",
    step_up_confirm: "Devam",
    step_up_use_passkey: "Bunun yerine geçiş anahtarı kullan",
    sign_in_waiting_title: "Bu oturum açmayı onaylayın",
    sign_in_waiting_description:
      "Aster Mail'i zaten oturum açılmış bir cihazda açın ve bu isteği onaylayın.",
    sign_in_number_label: "Numaranız",
    sign_in_match_number:
      "Diğer cihazınız sorduğunda, onaylamak için bu numarayı girin.",
    sign_in_starting: "İstek başlatılıyor…",
    sign_in_completing:
      "Oturum açma isteğiniz onaylandı ve Aster oturumunuzu açıyor…",
    sign_in_paused:
      "Çok fazla deneme yapıldığı için bu istek duraklatıldı. Birazdan devam edecek.",
    sign_in_denied: "Bu oturum açma diğer cihazınızda reddedildi.",
    sign_in_expired:
      "Cihazlarınıza yeni bir istek göndermek için tekrar oturum açın.",
    sign_in_error:
      "Aster bu isteği tamamlayamadı. Tekrar denemek için yeniden oturum açın.",
    sign_in_denied_title: "Oturum açma reddedildi",
    sign_in_expired_title: "İsteğin süresi doldu",
    sign_in_error_title: "Oturum açma tamamlanamadı",
    sign_in_use_code: "Bunun yerine Guard kodu kullan",
    sign_in_code_label: "Guard kodu",
    sign_in_code_hint:
      "5 karakterlik kodu görmek için diğer cihazınızda Ayarlar > Guard bölümünü açın.",
    sign_in_code_submit: "Devam",
    sign_in_code_wrong:
      "Bu kod çalışmadı. Diğer cihazınızı kontrol edip tekrar deneyin.",
    sign_in_use_rescue: "Kurtarma kodunuzu kullanın",
    sign_in_rescue_label: "Kurtarma kodu",
    sign_in_rescue_hint:
      "Kurtarma kodunuzun tamamını, beş grubun hepsini birlikte girin. Hesabınız 72 saatlik bir beklemeden sonra açılır ve cihazlarınız bunu durdurabilir.",
    sign_in_rescue_submit: "Kurtarmayı başlat",
    sign_in_rescue_invalid:
      "Bu kurtarma kodu çalışmadı. Kontrol edip tekrar deneyin.",
    sign_in_rescue_incomplete:
      "Bu, kurtarma kodunuzun yalnızca bir parçası. Kod 25 karakterden oluşan tek bir koddur, bu yüzden beş grubun hepsini birlikte girin.",
    sign_in_rescue_not_allowed:
      "Bu oturum açmadan kurtarma başlatılamaz. Geri dönün, parolanızla oturum açın ve tekrar deneyin.",
    sign_in_rescue_paused:
      "Çok fazla deneme yapıldı. 15 dakika bekleyin, ardından kurtarma kodunuzu yeniden girin.",
    sign_in_rescue_in_progress:
      "Bu hesap için zaten bir kurtarma işlemi sürüyor. Ne zaman biteceğini görmek için e-postanızı kontrol edin.",
    sign_in_rescue_failed:
      "Kurtarma başlatılamadı. Bağlantınızı kontrol edip tekrar deneyin.",
    sign_in_rescue_only:
      "Cihazlarınızın hiçbiri bu oturum açmayı onaylayamıyor. Yeniden erişmek için kurtarma kodunuzu girin.",
    sign_in_code_or_rescue:
      "Cihazlarınızın hiçbiri bu oturum açmayı onaylayamıyor. Cihazlarınızdan birindeki Aster Guard kodunu girin veya kurtarma kodunuzu kullanın.",
    sign_in_no_approver_title: "Siz olduğunuzu doğrulayın",
    setup_on_phone:
      "Aster Guard'ı açmak için telefonunuzda Aster Mail uygulamasını açın ve Ayarlar > Aster Guard bölümüne gidin. Ardından yeni oturum açma işlemlerini telefonunuz onaylar.",
    setup_on_phone_done: "OK",
    error_setup_on_phone:
      "Aster Guard'ı açmak için telefonunuzda Aster Mail uygulamasını açın ve Ayarlar > Aster Guard bölümüne gidin. Buradan açamazsınız.",
    error_phone_device_required:
      "Bu ayarı açmak için önce Aster Mail uygulamasında telefonunuzu Aster Guard'a ekleyin.",
    error_no_approver:
      "Aster Guard cihazlarınızın hiçbiri bunu onaylayamıyor. Oturumu kapatın, yeniden oturum açın ve kurtarma kodunuzu kullanın.",
    sign_in_no_method:
      "Hiçbir cihaz bu oturum açmayı onaylayamıyor ve hesabınızda kurtarma kodu yok. Yeniden erişmek için parolanızı kurtarma anahtarınızla sıfırlayın.",
    sign_in_on_hold:
      "Birkaç istek yanıtsız kaldığı için bu hesapta oturum açma duraklatıldı. Yaklaşık bir saat sonra tekrar deneyin.",
    sign_in_rescue_started:
      "Kurtarma başladı. {{date}} tarihinden sonra oturum açabilirsiniz. O zamana kadar oturum açılmış cihazlarınızdan herhangi biri bunu durdurabilir.",
    sign_in_back: "Oturum açmaya dön",
    link_device_needs_approver:
      "Bu hesapta Guard açık, bu nedenle yeni cihazları Guard kurulu bir cihazın onaylaması gerekir. Aster'ı Guard ile kurduğunuz bir cihazda açıp tekrar deneyin.",
    link_device_keys_changed:
      "Bağlama sırasında cihaz anahtarları değişti. Yeni bir kodla baştan başlayın.",
    link_device_replace_old:
      "Bu cihaz hesabınıza eski anahtarlarla zaten bağlı. Yeniden bağlamak için önce eski bağlantıyı iptal edin.",
    link_device_replace_button: "Eski bağlantıyı iptal et ve devam et",
    link_device_replace_failed:
      "Eski bağlantı iptal edilemedi. Ayarlar > Gizlilik ve güvenlik > Güvenilen cihazlar bölümünden iptal edin, ardından tekrar deneyin.",
    link_device_replace_held:
      "Aster Guard, hesabınızı korumak için eski bağlantının kaldırılmasını bekletiyor. Bekleme sona erdiğinde bu cihazı yeniden bağlayın.",
    link_device_not_allowed:
      "Bu cihaz hesabınıza eski anahtarlarla zaten bağlı. Ayarlar > Gizlilik ve güvenlik > Güvenilen cihazlar bölümünden iptal edin, ardından yeniden bağlayın.",
    mail_app_activates_at:
      "Hesabınız bu cihazı onayladı. Cihaz {{date}} tarihinde etkinleşir ve o zaman oturum açar. Aster'ı açık tutun.",
    mail_app_activation_title: "Bu cihazın etkinleşmesi bekleniyor",
    approve_title: "Oturum açan siz misiniz?",
    approve_description:
      "Yeni bir cihaz hesabınızda oturum açmaya çalışıyor. Yalnızca bu oturum açmayı siz başlattıysanız onaylayın.",
    approve_device_label: "Cihaz",
    approve_location_label: "Konum",
    approve_time_label: "Zaman",
    approve_device: "{{os}} üzerinde {{browser}}",
    approve_unknown_device: "Bilinmeyen cihaz",
    approve_device_named: "Adı: “{{name}}”",
    approve_number_label: "Yeni cihazda gösterilen numarayı girin",
    approve_confirm: "Onayla",
    approve_deny: "Reddet",
    approve_wrong_number:
      "Bu numara eşleşmiyor. Yeni cihazı kontrol edip tekrar deneyin.",
    approve_request_ended:
      "Bu oturum açma isteği sona erdi. Oturum açmak için yeni cihazda yeniden başlayın.",
    approve_number_rejected:
      "Bu numara eşleşmiyor, bu yüzden Guard bu oturum açmayı reddetti. Oturum açmak için yeni cihazda yeniden başlayın.",
    approve_unlock_first:
      "Onaylamak için önce bu cihazda Aster'ın kilidini açın.",
    approve_keys_changed:
      "Yeni cihazın anahtarları değişti, bu nedenle Aster onu onaylayamaz. O cihazda yeni bir oturum açma başlatın.",
    approve_error: "Aster yanıtınızı gönderemedi. Tekrar deneyin.",
    approve_approved: "Yeni cihaz onaylandı",
    approve_denied: "Oturum açma reddedildi",
    push_sign_in:
      "Yeni bir cihaz hesabınızda oturum açmak istiyor. İncelemek için Aster Mail'i açın.",
    push_activity:
      "Hesabınızda yeni Aster Guard etkinliği var. İncelemek için Aster Mail'i açın.",
    push_ended: "Hesabınızdaki bir oturum açma isteği sona erdi.",
    switch_account_title: "Başka bir hesap için oturum açma isteği",
    switch_account_message:
      "{{email}} için bekleyen bir oturum açma isteği var. İncelemek için o hesaba geçin.",
    switch_account_confirm: "Hesap değiştir",
    link_device_step_up_failed:
      "Aster Guard bu onay için kimliğinizi doğrulayamadı. Tekrar deneyin.",
    code_title: "Guard kodu",
    code_description:
      "Yeni bir cihaz Guard kodu isterse bu kodu o cihaza yazın. Kod her 30 saniyede bir değişir.",
    code_copy: "Kopyala",
    code_copied: "Guard kodu kopyalandı",
    code_unavailable:
      "Bu cihazda Guard kodu yok. Burada bir kod göstermek için bu cihazı zaten Aster Guard bulunan bir cihazdan onaylayın.",
    code_seconds_left: "{{seconds}} sn içinde değişir",
    setup_step_counter: "Adım {{step}} / 3",
    setup_choose_title: "Korumalarınızı seçin",
    setup_choose_description:
      "Aster Guard, önemli hesap değişiklikleri uygulanmadan önce güvendiğiniz bir cihaza danışır. Bu ayarları daha sonra değiştirebilirsiniz.",
    setup_new_device_approval: "Yeni cihazları onayla",
    setup_new_device_approval_description:
      "Yeni bir cihaz, yalnızca zaten kullandığınız bir cihazdan onayladıktan sonra oturum açabilir.",
    setup_approve_mail_apps: "Posta uygulamalarını onayla",
    setup_approve_mail_apps_description:
      "Yeni Bridge bağlantıları ve SMTP belirteçleri yalnızca siz onayladıktan sonra çalışır.",
    setup_hold_changes: "Hassas değişiklikleri beklet",
    setup_hold_changes_description:
      "Hassas değişiklikler uygulanmadan önce bekler, böylece yapmadığınız bir değişikliği iptal etmek için zamanınız olur.",
    setup_scope_forwarding: "Yönlendirme ve posta kuralları",
    setup_scope_recovery_password: "Kurtarma seçenekleri ve parola",
    setup_scope_security_export: "Güvenlik ayarları ve veri dışa aktarımları",
    setup_recovery_wait: "Hesap kurtarmaya bekleme süresi ekle",
    setup_recovery_wait_description:
      "Hesap kurtarma 72 saat bekler ve onaylı cihazlarınız bunu durdurabilir.",
    setup_rescue_title: "Kurtarma kodunuzu kaydedin",
    setup_rescue_description:
      "Onaylı cihazlarınızın tümünü kaybederseniz, 72 saatlik bir beklemeden sonra Aster Guard'ı kapatmak için bu kodu kullanabilirsiniz. Aster bu kodu tekrar gösteremeyeceği için güvenli bir yerde saklayın.",
    setup_rescue_copied: "Kurtarma kodu kopyalandı",
    setup_rescue_file_heading: "Aster Guard kurtarma kodu",
    setup_rescue_one_code:
      "Bu, beş ayrı kod değil, tek bir koddur. Kullanırken 25 karakterin hepsini girin.",
    setup_rescue_saved: "Kurtarma kodumu güvenli bir yere kaydettim",
    setup_rescue_confirm_label:
      "Kaydettiğinizi onaylamak için kurtarma kodunuzun son 5 karakterini girin",
    setup_confirm_title: "Aster Guard'ı aç",
    setup_confirm_description:
      "Bitirmek için kimliğinizi doğrulayın. Bu cihaz ilk onaylı cihazınız olur.",
    setup_confirm_button: "Aç",
    setup_already_on: "Aster Guard bu hesapta zaten açık.",
    setup_error: "Aster Guard açılamadı. Tekrar deneyin.",
    setup_wrong_credentials: "Parola veya kod yanlış. Tekrar deneyin.",
    setup_code_used:
      "Bu kod zaten kullanıldı. Yeni bir kod bekleyin ve tekrar deneyin.",
    setup_locked:
      "Çok fazla deneme yapıldı. Birkaç dakika bekleyip tekrar deneyin.",
    setup_done_title: "Aster Guard açık",
    setup_done_description:
      "Yeni bir cihazda oturum açtığınızda onu buradan onaylayın veya aşağıdaki Guard kodunu girin.",
    section_title: "Aster Guard",
    section_description:
      "Yeni cihazları onaylayın ve hassas değişiklikleri güvendiğiniz bir cihazdan bekletin.",
    section_set_up: "Kur",
    section_off: "Kapalı",
    section_on: "Açık",
    switches_error: "Aster, Guard ayarlarını değiştiremedi. Tekrar deneyin.",
    switches_joined: "Bu tarayıcı artık oturum açmaları onaylayabilir.",
    switches_paused_until:
      "Tekrarlanan reddedilmiş istekler nedeniyle onay istemleri {{time}} saatine kadar duraklatıldı.",
    switches_recovery_wait_pending:
      "Kurtarma beklemesi, bekleme süresi sona erdikten sonra hesap kurtarmayı korumaya başlar.",
    switches_no_rescue_code:
      "Hesabınızın kurtarma kodu yok. Kod olmadan, onaylayan cihazlarınızın tümünü kaybederseniz hesabınıza geri giremezsiniz.",
    switches_single_approver:
      "Oturum açma işlemlerini yalnızca bir cihaz onaylayabilir. Bu cihazı kaybederseniz hesabınıza geri girmek için kurtarma kodunuza ihtiyacınız olur. Hesabınıza erişimi korumak için onaylayan ikinci bir cihaz ekleyin ve kurtarma kodunuzu güvenli bir yerde saklayın.",
    rescue_row_title: "Kurtarma kodu",
    rescue_row_body:
      "Kodunuzu kaybettiyseniz veya başka birinin gördüğünü düşünüyorsanız yeni bir kod oluşturun.",
    rescue_rotate_button: "Yeni kod oluştur",
    rescue_rotate_title: "Yeni kurtarma kodu oluştur",
    rescue_rotate_description:
      "Yeni kodunuz geçerli olduğunda eski kodunuz çalışmaz. Aster yeni kodu tekrar gösteremeyeceği için kodu güvenli bir yerde saklayın.",
    rescue_rotate_confirm: "Bu kodu kullan",
    rescue_rotate_applied: "Yeni kurtarma kodunuz etkin.",
    rescue_rotate_held:
      "Yeni kurtarma kodunuz {{time}} itibarıyla geçerli olur.",
    rescue_rotate_error: "Yeni kurtarma kodu oluşturulamadı. Tekrar deneyin.",
    switches_not_an_approver:
      "Bu tarayıcı oturum açmaları onaylayamaz veya Guard'ı değiştiremez. Burada değişiklik yapmak için onu onaylayan cihaz olarak ekleyin.",
    switches_locked_reason: "Bunu yalnızca onaylayan bir cihaz değiştirebilir.",
    section_info_title: "Aster Guard hakkında",
    section_info_description:
      "Aster Guard her yeni oturum açmayı güvendiğiniz bir cihaza onaylatır ve riskli değişiklikleri durdurabilmeniz için bekletir. Bu ayarları yalnızca oturum açmaları onaylayan bir cihaz değiştirebilir. Anahtarlar soluksa bu tarayıcı henüz onaylayan bir cihaz değildir, bu yüzden onu güvendiğiniz bir cihazdan ekleyin.",
    switches_add_this_browser: "Bu tarayıcıyı ekle",
    switches_join_waiting:
      "Oturum açmaları zaten onaylayan bir cihazda bu numarayı girin:",
    switches_join_failed: "Bu tarayıcı eklenmedi. Tekrar deneyin.",
    switches_turning_off_at: "{{time}} saatinde kapanıyor",
    devices_title: "Onaylayan cihazlar",
    devices_this_device: "Bu cihaz",
    devices_added_at: "Eklenme: {{time}}",
    devices_remove: "Kaldır",
    devices_remove_title: "Bu cihaz kaldırılsın mı?",
    devices_remove_this_device:
      "Bu cihaz oturum açmaları onaylamayı bırakır ve artık Guard ayarlarını değiştiremez.",
    devices_remove_held: "Bu cihaz {{time}} saatinde kaldırılacak.",
    devices_remove_error: "Aster cihazı kaldıramadı. Tekrar deneyin.",
    devices_removed: "Cihaz kaldırıldı",
    held_title: "Onay bekleniyor",
    held_applies_at: "{{time}} tarihinde uygulanır ({{left}})",
    held_skip: "Şimdi onayla",
    held_cancelled: "Değişiklik iptal edildi.",
    held_skipped: "Değişiklik uygulandı.",
    held_error: "Aster bu değişikliği güncelleyemedi. Tekrar deneyin.",
    held_already_ended:
      "Bu değişiklik zaten sona erdi, bu yüzden iptal edilecek bir şey yoktu.",
    held_stale:
      "Hesabınız istekten sonra değiştiği için Aster bu değişikliği uygulayamadı.",
    held_toast: "{{time}} tarihine kadar bekletiliyor",
    held_toast_confirm:
      "Hemen uygulamak için bu değişikliği bu cihazdan onaylayın. Aksi halde {{time}} tarihinde uygulanır.",
    held_view: "Görüntüle",
    held_kind_forwarding_change: "Yönlendirme değişikliği",
    held_kind_mail_rule_change: "Posta kuralı değişikliği",
    held_kind_mail_app_activation: "Yeni posta uygulaması",
    held_kind_guard_device_remove: "Onaylayan cihazın kaldırılması",
    held_kind_recovery_email_change: "Kurtarma e-postası değişikliği",
    held_kind_recovery_phone_change: "Kurtarma telefonu değişikliği",
    held_kind_password_change: "Parola değişikliği",
    held_kind_second_factor_off: "İki faktörlü kimlik doğrulama kapatıldı",
    held_kind_data_export: "Veri dışa aktarımı",
    held_kind_pgp_export: "PGP anahtarı dışa aktarımı",
    held_kind_guard_switches_off: "Guard koruması kapatıldı",
    held_kind_account_recovery: "Hesap kurtarma",
    held_kind_rescue: "Guard kurtarması",
    held_kind_rescue_code_rotation: "Yeni kurtarma kodu",
    held_kind_unknown: "Hesap değişikliği",
    not_me: "Bu ben değildim",
    panic_title: "Hesabınızı güvenceye alın",
    panic_description:
      "Guard, bu cihazdan önce onaylanmamış tüm oturumları ve cihazları kapatır, daha yeni onaylayan cihazları kaldırır, bekletilen değişiklikleri iptal eder ve oturum açma istemlerini bir saat duraklatır.",
    panic_confirm: "Hesabı güvenceye al",
    panic_done_title: "Hesabınız güvende",
    panic_done_info_title: "Ne oldu",
    panic_done_info_description:
      "Aster Guard'a hesabınızı başka birinin kullanıyor olabileceğini bildirdiniz. Onu dışarıda bırakmak için Guard, bu cihazdan önce onaylanmamış her oturumu kapattı, sonradan eklenen onaylayıcıları kaldırdı ve bekleyen her değişikliği iptal etti. E-postanız, kişileriniz ve ayarlarınız olduğu gibi kalır. Şimdi parolanızı değiştirin, çünkü içeri giren kişi onu biliyor olabilir.",
    panic_done_description:
      "Guard hesabınızı güvenceye aldı ve yaptığı değişiklikler aşağıda.",
    panic_signed_out_sessions: "Kapatılan oturumlar: {{count}}",
    panic_removed_devices: "Kaldırılan cihazlar: {{count}}",
    panic_cancelled_changes: "İptal edilen değişiklikler: {{count}}",
    panic_change_password: "Parolayı değiştir",
    panic_password_later:
      "Parolanızı değiştirmek için en az 7 gündür onaylayan cihaz olan bir cihaz kullanın.",
    panic_error: "Aster hesabınızı güvenceye alamadı. Tekrar deneyin.",
    panic_needs_approver:
      "Bunu kullanmak için Aster Mail'i onaylayan cihazlarınızdan birinde açın.",
    recovery_held_title: "Kurtarma bekletiliyor",
    recovery_held_body:
      "Guard, hesap kurtarmayı 72 saat bekletir. Onaylayan bir cihaz durdurmadığı sürece yeni parolanız {{time}} tarihinde geçerli olur.",
    rescue_waiting_title: "Kurtarma sürüyor",
    rescue_applied_title: "Kurtarma tamamlandı",
    rescue_applied_body:
      "Aster Guard kapalı. Parolanızla oturum açın, ardından hesabınızı korumak için Guard'ı yeniden kurun.",
    rescue_sign_in: "Oturum aç",
    rescue_stopped_title: "Kurtarma durduruldu",
    rescue_stopped_body:
      "Hesabınızda oturumu açık olan bir cihaz bu kurtarmayı durdurdu, bu yüzden Aster Guard açık kalıyor.",
    veto_title: "Bir kurtarmayı durdurun",
    veto_working: "Kurtarma durduruluyor…",
    veto_done_title: "Kurtarma durduruldu",
    veto_done_body:
      "Kurtarma durduruldu ve Aster Guard açık kalıyor. Hesabınızı güvende tutmak için parolanızı değiştirin.",
    veto_invalid: "Bu bağlantının süresi doldu veya zaten kullanıldı.",
    veto_error:
      "Kurtarma durdurulamadı. Tekrar deneyin veya durdurmak için onaylı bir cihazda oturum açın.",
    veto_sign_in: "Oturum açmaya git",
    veto_prompt:
      "Aster Guard'ı kapatmayı veya hesabınızı kurtarmayı istemediyseniz isteği şimdi durdurun. Aster Guard açık kalır.",
    veto_confirm: "İsteği durdur",
    rescue_banner: "Biri Aster Guard'ı kapatan bir kurtarma başlattı.",
    rescue_banner_stop: "Kurtarmayı durdur",
    rescue_banner_stopped:
      "Kurtarmayı durdurdunuz ve Aster Guard açık kalıyor. Bunu siz başlatmadıysanız şifrenizi hemen değiştirin.",
    rescue_banner_error: "Kurtarma durdurulamadı. Tekrar deneyin.",
    criterion_guard: "Aster Guard ile yeni cihaz onayı",
    criterion_guard_turning_off: "Kapanıyor",
    approve_request_label: "Oturum açma isteği ayrıntıları",
    approve_expires_in: "{{time}} içinde sona eriyor",
    approve_expired_chip: "Süresi doldu",
    approve_approved_body: "Yeni cihaz artık oturum açmayı tamamlayabilir.",
    approve_denied_body:
      "Yeni cihaz oturum açamaz. Oturum açmaya çalışan siz değilseniz hesabınızı korumak için şifrenizi değiştirin.",
    approve_unknown_location: "Bilinmeyen konum",
    held_empty_title: "Bekletilen değişiklik yok",
    held_empty_body:
      "Guard hassas bir değişikliği beklettiğinde burada görünür ve iptal edebilirsiniz.",
    held_count: "Bekletilen: {{count}}",
    held_status_chip: "Bekletiliyor",
    held_urgent_chip: "Dikkat gerekiyor",
    held_urgent_body:
      "Bunu siz başlatmadıysanız şimdi iptal edin ve hesabınızı güvenceye alın.",
    held_progress_label: "Bekleme süresi",
    setup_hold_scopes_title: "Bekletilecek değişiklikler",
    sign_in_waiting_chip: "Onay bekleniyor",
    panic_will_sign_out: "Daha yeni veya onaysız her oturumu kapatır",
    panic_will_remove_devices:
      "Bu cihazdan sonra eklenen onaylayıcıları kaldırır",
    panic_will_cancel_changes: "Bekleyen her değişikliği iptal eder",
    section_protections_count: "{{total}} korumadan {{on}} tanesi açık",
    section_on_description:
      "Onaylı cihazlarınız oturum açmaları ve hassas değişiklikleri korur.",
    intro_title: "Aster Guard",
    intro_lead:
      "Aster Guard ile her yeni oturum açmayı kendi cihazlarınız onaylar, riskli değişiklikler ise durdurabilmeniz için bekletilir.",
    intro_approve_title: "Yeni oturum açmaları onaylayın",
    intro_approve_body:
      "Yeni cihazdaki numarayı güvendiğiniz bir telefona yazın.",
    intro_hold_title: "Riskli değişiklikleri bekletin",
    intro_hold_body:
      "Parola, kurtarma ve yönlendirme değişiklikleri güvendiğiniz bir cihazdan onaylayana kadar bekler, böylece onları durdurabilirsiniz.",
    intro_rescue_title: "Bir kurtarma kodu saklayın",
    intro_rescue_body:
      "Tüm cihazlarınızı kaybederseniz kurtarma kodunuz hesabınıza geri dönmenizi sağlar ve Aster'da hiç kimse Guard'ı sizin yerinize kapatamaz.",
    intro_note:
      "Aster Guard her planda ücretsizdir ve kurulumu yaklaşık bir dakika sürer.",
    intro_start: "Aster Guard'ı kur",
    intro_not_now: "Şimdi değil",
    section_header_on: "Aster Guard açık",
    section_header_off: "Aster Guard kapalı",
    section_header_on_description:
      "Yeni oturum açmalar cihazlarınızdan birinin onayını gerektirir.",
    section_more_devices: "+{{count}}",
    section_protections_title: "Korumalar",
    section_off_description:
      "Aster Guard kapalı. Yeni cihazları güvendiğiniz bir cihazdan onaylamak için ayarlayın.",
    setup_scope_forwarding_description:
      "Yeni yönlendirme adresleri ve posta kuralı değişiklikleri uygulanmadan önce bekler.",
    setup_scope_recovery_password_description:
      "Parola değişiklikleri ve yeni kurtarma e-postaları veya telefon numaraları uygulanmadan önce bekler.",
    setup_scope_security_export_description:
      "İki faktörlü kimlik doğrulamayı kapatma ve verilerinizi veya anahtarlarınızı dışa aktarma uygulanmadan önce bekler.",
    panic_sessions_label: "oturum kapatıldı",
    panic_sessions_label_one: "oturum kapatıldı",
    panic_sessions_label_other: "oturum kapatıldı",
    panic_devices_label: "cihaz kaldırıldı",
    panic_devices_label_one: "cihaz kaldırıldı",
    panic_devices_label_other: "cihaz kaldırıldı",
    panic_changes_label: "değişiklik iptal edildi",
    panic_changes_label_one: "değişiklik iptal edildi",
    panic_changes_label_other: "değişiklik iptal edildi",
    error_paused:
      "Aster Guard, çok fazla denemeden sonra bu isteği duraklattı. {{time}} itibarıyla tekrar deneyebilirsiniz.",
    error_paused_soon:
      "Aster Guard, çok fazla denemeden sonra bu isteği duraklattı. Birazdan tekrar deneyin.",
    error_too_many:
      "Bu hesapta şu anda çok fazla oturum açma isteği var. {{time}} itibarıyla tekrar deneyebilirsiniz.",
    error_too_many_soon:
      "Bu hesapta şu anda çok fazla istek var. Biraz bekleyip tekrar deneyin.",
    error_request_gone:
      "Bu isteğin süresi doldu veya başka bir cihazda zaten yanıtlandı.",
    error_device_required:
      "Bunu yalnızca onaylı bir cihaz yapabilir. Aster Guard için onayladığınız bir cihazı kullanın.",
    error_not_allowed:
      "Bu cihaz bunu yapamaz. Başka bir onaylı cihaz kullanın.",
    error_disabled:
      "Bu hesapta Aster Guard kapalı, bu nedenle onaylanacak bir şey yok.",
    error_request_conflict:
      "Başka bir cihaz bu isteği aynı anda değiştirdi. Sayfayı yenileyip tekrar deneyin.",
    error_last_device:
      "Bu, Aster Guard için onaylı tek cihaz olduğundan onu kaldıramaz veya oturumunu kapatamazsınız. Önce başka bir cihazı onaylayın ya da Aster Guard'ı kapatın.",
    error_backup_device_required:
      "Aster Guard'ı açmak için önce telefonunuz veya başka bir bilgisayar gibi ikinci bir cihazda Aster'da oturum açın.",
    step_phone_title: "Telefonunuzdan açın",
    step_phone_body: "Aster Mail'i açıp Ayarlar > Aster Guard'a gidin.",
    step_device_title: "İkinci bir cihaz ekleyin",
    step_device_body:
      "Yedeğiniz olması için başka bir telefonda veya bilgisayarda oturum açın.",
    error_device_pending:
      "Bu cihaz {{time}} itibarıyla istekleri onaylayabilir.",
    error_device_pending_soon:
      "Bu cihaz henüz onaylanmadı. Birkaç dakika içinde istekleri onaylayabilir.",
    error_held:
      "Aster Guard, hesabınızı korumak için bu değişikliği bekletiyor. İptal etmezseniz {{time}} itibarıyla geçerli olur.",
    error_held_soon:
      "Aster Guard, hesabınızı korumak için bu değişikliği bekletiyor. İptal etmezseniz yakında geçerli olur.",
    error_upgrade:
      "Aster Mail'in bu sürümü güncel değil. Uygulamayı güncelleyip tekrar deneyin.",
    error_action_invalid:
      "Aster Guard bu cihazın imzasını doğrulayamadı. Sayfayı yeniden yükleyip tekrar deneyin.",
    error_step_up: "Devam etmek için kimliğinizi tekrar doğrulayın.",
    step_up_password_wrong: "Parola yanlış.",
    step_up_password_wrong_held:
      "Parola yanlış. Bir parola değişikliği beklemedeyken yeni parolanızı değil, mevcut parolanızı girin.",
    step_up_code_wrong:
      "Doğrulama kodu yanlış. Doğrulama uygulamanızdaki güncel kodu girin.",
    step_up_code_required: "Doğrulama uygulamanızdaki 6 haneli kodu girin.",
    step_up_key_failed: "Güvenlik anahtarınız doğrulanamadı. Tekrar deneyin.",
    step_up_attempts_left:
      "Hesabınız 15 dakika kilitlenmeden önce {{count}} deneme hakkınız kaldı.",
    step_up_attempts_left_one:
      "Hesabınız 15 dakika kilitlenmeden önce 1 deneme hakkınız kaldı.",
    step_up_attempts_left_other:
      "Hesabınız 15 dakika kilitlenmeden önce {{count}} deneme hakkınız kaldı.",
    step_up_locked:
      "Çok fazla yanlış deneme yapıldığı için hesabınız kilitlendi. {{time}} saatinde tekrar deneyebilirsiniz.",
    step_up_locked_soon:
      "Çok fazla yanlış deneme. Biraz bekleyin, sonra tekrar deneyin.",
    step_up_description_password_held:
      "Bir parola değişikliği beklemede. Siz olduğunuzu doğrulamak için yeni parolanızı değil, mevcut parolanızı girin. Bir doğrulama uygulaması kullanıyorsanız onun kodunu da girin.",
    error_device_keys:
      "Bu cihazın Aster Guard anahtarları geçerli değil. Bu cihazı Aster Guard'dan kaldırıp yeniden ekleyin.",
    error_device_unknown:
      "Aster Guard bu cihazı tanımıyor. Aster Guard ayarlarından cihazı yeniden ekleyin.",
    error_veto_invalid:
      "Bu kurtarma zaten tamamlandığı veya durdurulduğu için artık durdurulamaz.",
    error_offline: "Çevrimdışısınız. Bağlantınızı kontrol edip tekrar deneyin.",
    sign_in_where_to_approve:
      "İstek, telefonunuz gibi onaylı cihazlarınızdaki Aster Mail'de görünür. Onaylamak için orada Aster Mail'i açın.",
    sign_in_paused_until:
      "Çok fazla deneme yapıldığı için bu istek {{time}} saatine kadar duraklatıldı.",
    sign_in_again: "Tekrar oturum açın",
    sign_in_on_hold_title: "Oturum açma duraklatıldı",
    sign_in_on_hold_until:
      "Birkaç istek yanıtsız kaldığı için bu hesapta oturum açma duraklatıldı. {{time}} itibarıyla tekrar deneyebilirsiniz.",
    switches_join_denied:
      "Diğer cihazınız bu tarayıcıyı ekleme isteğini reddetti.",
    switches_join_expired:
      "Bu tarayıcıyı ekleme isteğinin süresi doldu. Tekrar deneyin ve isteği diğer cihazınızda onaylayın.",
    setup_who_for:
      "Aster Guard yüksek riskli hesaplar içindir. Kurulumdan sonra her yeni oturum açma, onayladığınız bir cihazdan onay gerektirir ve Aster Guard'ı kapatmak 24 saat sürer.",
    setup_only_device_warning:
      "Bu tarayıcı onaylı tek cihazınız olur. Ona erişiminizi kaybederseniz oturum açmak için kurtarma kodunuza ihtiyacınız olur.",
    setup_carry_device_tip:
      "Kurulumdan sonra her zaman yanınızda taşıdığınız bir cihazı, örneğin telefonunuzu onaylayın.",
    intro_hold_timing_body:
      "Parola ve güvenlik değişiklikleri 24 saat, yönlendirme ve posta kuralları 1 saat, kurtarma değişiklikleri ise 72 saat bekler; böylece bunları durdurabilirsiniz.",
    setup_progress_keys: "Adım 1/3: Bu cihaz için anahtarlar oluşturuluyor",
    setup_progress_server: "Adım 2/3: Hesabınız için Aster Guard açılıyor",
    setup_progress_device: "Adım 3/3: Bu cihaz onaylı olarak kaydediliyor",
    setup_retry: "Tekrar dene",
  },
  settings_keywords: {
    date_headers:
      "tarih, başlıklar, gruplama, bölümler, bugün, dün, hafta, ay, daha eski, daralt, gönderen, kimden",
    theme_dark: "koyu mod, karanlık mod, gece modu, tema",
    theme_light: "açık mod, aydınlık tema, tema",
    theme_system: "sistem teması, otomatik tema, cihaza uy",
    theme_sync_across_devices:
      "tema senkronizasyonu, cihaz başına tema, cihaz teması, ayrı tema",
    hide_scrollbars: "kaydırma çubukları, kaydırma çubuklarını gizle, kaydırma",
    custom_theme_colors_title:
      "tema renkleri, renk teması, mor, yeşil, pembe, turuncu, mavi, siyah, koyu, vurgu rengi",
    custom_theme_title:
      "özel tema, özel renk, renk paleti, premium tema, starplan",
    fonts_title: "yazı tipleri, font, tipografi",
    fill_all_icons: "dolu simgeler, simge stili, ikonlar",
    font_choice_title: "yazı tipi, font, yazı tipi ailesi, font değiştir",
    writing_font_title: "düzenleyici yazı tipi, yazma",
    email_font_choice_title:
      "e-posta yazı tipi, eş aralıklı, mono, mesaj yazı tipi, okuma fontu",
    density: "yoğunluk, düzen yoğunluğu, sıkışık, rahat",
    settings_search_language: "dil, yerel ayar, bölge",
    date_format: "tarih biçimi, gg/aa/yyyy, aa/gg/yyyy, tarih stili",
    time_format: "saat biçimi, 12 saat, 24 saat, saat",
    time_zone: "saat dilimi, utc, bölge, yerel saat",
    alias_display_name_label:
      "adı değiştir, kullanıcı adı, profil fotoğrafı, avatar, resim, fotoğraf değiştir",
    common_recovery_email_label:
      "kurtarma e-postası, yedek e-posta, e-posta sıfırlama, şifremi unuttum",
    session_timeout:
      "oturum zaman aşımı, otomatik çıkış, hareketsizlik zaman aşımı, otomatik oturum kapatma",
    timeout_duration:
      "oturum süresi, şu süreden sonra çıkış yap, boşta kalma süresi, hareketsizlik süresi",
    key_rotation_interval:
      "anahtarları otomatik döndür, döndürme takvimi, anahtar yaşı, döndürme sıklığı",
    key_history_limit:
      "eski anahtarlar, önceki anahtarları sakla, anahtar arşivi, anahtar sayısı",
    common_delete_account: "hesabı sil, hesabı kapat, hesabı kaldır",
    font_size: "metin boyutu, yazı boyutu, büyük yazı, yakınlaştır",
    reduce_motion: "hareketi azalt, animasyonlar, geçişler",
    high_contrast: "yüksek kontrast, kontrast, görünürlük, erişilebilirlik",
    common_change_password_label:
      "şifre değiştir, parola değiştir, şifre sıfırla, şifre güncelle",
    criterion_two_factor:
      "2FA, iki faktörlü doğrulama, iki adımlı doğrulama, doğrulama uygulaması, otp, totp, google authenticator",
    settings_search_passkeys:
      "geçiş anahtarları, passkey, FIDO, webauthn, biyometrik, parmak izi, yüz tanıma, güvenlik anahtarı, YubiKey, USB anahtar, anahtarı yeniden adlandır",
    backup_codes: "yedek kodlar, kurtarma kodları, tek kullanımlık kodlar",
    settings_search_account_recovery:
      "hesap kurtarma, hesabı geri yükle, şifremi unuttum, kurtarma yöntemleri",
    feature_recovery_codes:
      "kurtarma kodları, kodları yeniden oluştur, yedek kodlar, kurtarma ifadesi",
    settings_search_active_sessions:
      "aktif oturumlar, tüm cihazlardan çıkış, her yerden çıkış yap, giriş geçmişi",
    link_device: "cihaz ekle, cihaz eşle, başka cihazda oturum aç, cihaz kodu",
    account_security_review_cta:
      "güvenliği gözden geçir, güvenlik kontrolü, hesap koruması, koruma puanı",
    export_public_key_label:
      "genel anahtarı dışa aktar, açık anahtarı indir, genel anahtarı paylaş, anahtar algoritması, rsa, curve25519",
    export_private_key_label:
      "özel anahtarı dışa aktar, özel anahtarı indir, özel anahtar yedeği, anahtar içe aktar, anahtarı geri yükle",
    rotate_keys_now:
      "anahtarları yenile, şifreleme anahtarı rotasyonu, yeni anahtar, anahtarı yeniden oluştur",
    feature_recovery_codes_encryption:
      "kurtarma kodları, kodları yeniden oluştur, yedek kodlar",
    storage_format_title: "depolama biçimi, ipfs, merkezi olmayan",
    attach_public_key_title:
      "genel anahtarı ekle, anahtarımı paylaş, pgp anahtar dosyası, asc",
    obscure_subject_title:
      "konuyu gizle, şifreli konu, korumalı başlıklar, şifreli posta",
    trusted_devices: "güvenilir cihazlar, hatırlanan cihazlar, cihaz listesi",
    trusted_devices_revoke:
      "iptal et, cihazı kaldır, cihazı iptal et, güveni kaldır",
    sign_out_all_other:
      "diğer tüm oturumlardan çıkış, diğer cihazlardan çıkış yap, her yerden çıkış",
    create_alias:
      "takma ad oluştur, yeni takma ad, takma ad ekle, alias, gizli e-posta",
    settings_search_custom_domain:
      "özel alan adı, alan adı ekle, alan adı kurulumu, domain",
    domain_purchase_banner_cta:
      "alan adı satın al, alan adı kaydet, alan adı ara, yeni alan adı",
    verify_all_records:
      "tüm kayıtları doğrula, alan adı doğrulama, domain doğrula, DNS kurulumu",
    settings_search_dns_records: "DNS kayıtları, mx kaydı, DKIM, SPF, dmarc",
    common_delete_alias:
      "takma adı sil, takma adı kaldır, takma adı devre dışı bırak",
    current_plan: "mevcut plan, abonelik, paket, seviye",
    manage_plan:
      "planı yönet, planı yükselt, yükselt, plan değiştir, pro, star, supernova",
    cancel_subscription: "aboneliği iptal et, iptal, planı düşür",
    settings_search_payment_method:
      "ödeme yöntemi, kredi kartı, kart ekle, kartı güncelle",
    billing_history: "fatura geçmişi, faturalar, makbuzlar, geçmiş ödemeler",
    settings_search_storage_add_on:
      "depolama eklentisi, depolama satın al, ek depolama, daha fazla alan",
    your_referral_link:
      "davet bağlantısı, referans kodu, davet kodu, kodu paylaş",
    copy_link: "bağlantıyı kopyala, arkadaş davet et, tavsiye et, paylaş",
    gmail_import: "Gmail'den içe aktar, Google içe aktarma, Gmail taşı, Gmail",
    outlook_import:
      "Outlook'tan içe aktar, Microsoft içe aktarma, Outlook taşı, Outlook",
    manual_import:
      "manuel içe aktarma, IMAP içe aktarma, pop3 içe aktarma, postaları taşı, mbox, eml, proton",
    bridge_app_name:
      "Aster Bridge, Bridge indir, yükleyici, masaüstü Bridge, thunderbird, apple mail",
    bridge_cli_name:
      "komut satırı, cli, terminal, sunucu, ssh, arayüzsüz, aster-bridge",
    smtp_tokens:
      "SMTP ayarları, SMTP sunucusu, SMTP portu, giden posta, IMAP ayarları, IMAP sunucusu, gelen posta, pop3, jmap",
    settings_search_connect_apple_mail:
      "Apple Mail bağla, Apple Mail kurulumu, Mac posta",
    common_push_notifications:
      "anlık bildirimler, bildirimleri aç, bildirimleri kapat",
    ext_v2_notify_sources_title:
      "bildirim kaynakları, harici hesaplar, bağlı hesaplar, hesap bildirimleri",
    notification_sound:
      "bildirim sesi, yeni posta sesi, ses, zil sesi, sessize al",
    iconic_sounds:
      "ses efektleri, ses, gönderme sesi, göndermeyi geri al, Aster sesleri",
    badge_count_setting:
      "okunmamış rozeti, rozet sayısı, uygulama simgesi rozeti, okunmamış sayısı",
    toast_position:
      "bildirim konumu, açılır pencere konumu, sağ üst, sağ alt, sol üst, sol alt",
    add_signature: "imza ekle, yeni imza, imza oluştur",
    signature_mode:
      "imza modu, imzayı düzenle, html imza, zengin metin, düz metin imza, otomatik, manuel",
    create_template: "şablon oluştur, yeni şablon, şablon ekle",
    email_templates_title:
      "e-posta şablonları, şablonları yönet, şablonu düzenle, şablonu sil",
    settings_search_reading_pane:
      "okuma bölmesi, önizleme bölmesi, bölünmüş görünüm",
    settings_view_mode:
      "ayarlar görünümü, ayarlar açılır penceresi, tam ekran ayarlar, ayarlar penceresi, ayarları aç",
    feature_undo_send:
      "göndermeyi geri al, gönderimi iptal et, e-postayı geri çek",
    family_filters_action_mark_read: "okundu olarak işaretle, okundu, okunmadı",
    auto_advance:
      "arşivledikten veya sildikten sonra, sonraki e-posta, sonrakini aç, otomatik ilerle",
    swipe_actions: "kaydırma eylemleri, kaydırma hareketi, kaydır",
    alias_pref_unsubscribe_block_contact:
      "göndereni engelle, engel listesi, göndereni yasakla",
    settings_search_allowlist:
      "izin listesi, beyaz liste, güvenli gönderenler, güvenilir gönderenler",
    mail_rules_create_rule:
      "kural oluştur, kural ekle, yeni filtre, filtre oluştur, filtreler, e-posta filtresi, postaları düzenle",
    settings_search_auto_label:
      "otomatik etiket, otomatik etiketleme, e-postayı etiketle",
    settings_search_auto_archive: "otomatik arşiv, otomatik arşivleme",
    mail_move_to_folder: "klasöre taşı, klasör, düzenle",
    smtp_token_generate:
      "token oluştur, SMTP token, SMTP şifresi, uygulama şifresi, token iptal et, token sil",
    your_feedback:
      "geri bildirim gönder, geri bildiriminiz, hata bildir, hata raporu, özellik isteği, özellik öner",
    other_ways_to_reach:
      "destekle iletişime geç, yardım al, destek talebi, bize ulaşın",
    developer_mode: "geliştirici modu, dev modu, hata ayıklama modu",
    network: "ağ, istek günlükleri, api günlükleri, bağlantı",
    updates_check_now: "güncellemeleri kontrol et, şimdi güncelle, yeni sürüm",
    settings_search_auto_update:
      "otomatik güncelleme, otomatik güncellemeler, kendiliğinden güncelle",
    updates_release_notes: "sürüm notları, değişiklik günlüğü, yenilikler",
    storage_member_allocation_title:
      "aile depolama alanı, depolama ayır, üye depolama alanı",
    family_invite_member: "üye davet et, aile üyesi davet et, üye ekle",
    fam_org_tab_members: "üyeler, aile üyeleri, aile üyelerini yönet",
    fam_kids_tab: "çocuklar, çocuk hesapları, çocuk hesabı",
    email_view_mode:
      "e-posta görünüm modu, açılır pencere, bölünmüş görünüm, tam sayfa, e-postayı aç, okuma düzeni",
    close_popup_on_outside_click:
      "dışarı tıklayınca kapat, açılır pencere, dışarı tıkla, açılır pencereyi kapat",
    open_popup_maximized: "açılır pencere, tam ekran, büyüt",
    compose_window_mode:
      "yazma penceresi modu, yüzen pencere, tam ekran yazma, küçültülmüş yazma, yazma düzeni",
    reduce_transparency: "şeffaflığı azalt, şeffaflık, bulanıklık, opak",
    underline_links: "bağlantıların altını çiz, bağlantılar, altı çizili",
    dyslexia_friendly_font:
      "disleksi dostu yazı tipi, disleksi, opendyslexic, okunaklı yazı tipi",
    text_spacing: "metin aralığı, harf aralığı, satır yüksekliği, aralık",
    compact_mode: "kompakt mod, yoğunluk, aralık, daha fazla içerik",
    common_enable_shortcuts:
      "kısayolları etkinleştir, klavye kısayolları, kısayol tuşları, klavye ile gezinme, ekran okuyucu, erişilebilirlik",
    common_keyboard_shortcuts:
      "klavye kısayolları, kısayol listesi, tüm kısayolları gör",
    low_network_mode_label:
      "düşük ağ modu, yavaş bağlantı, veri tasarrufu, performans, düz metin, bant genişliği, çevrimdışı",
    primary_address_label: "birincil adres, e-posta adresi, ana adres",
    change_address:
      "adresi değiştir, yeniden adlandır, yeni adres, e-postayı değiştir",
    common_inactivity_window:
      "hareketsizlik süresi, otomatik çıkış, oturum zaman aşımı, hareketsizlik",
    common_reset_all_settings:
      "tüm ayarları sıfırla, varsayılanlar, varsayılanlara dön, fabrika ayarları",
    settings_search_quiet_hours:
      "sessiz saatler, rahatsız etmeyin, dnd, sessiz, zamanlama, bildirimleri sustur",
    toast_duration: "bildirim süresi, açılır pencere süresi, ne kadar süre",
    notification_content:
      "gizlilik, göndereni gizle, konuyu gizle, bildirim önizlemesi, kilit ekranı, içerik",
    new_emails: "yeni e-postalar, yeni posta bildirimi, gelen posta uyarısı",
    replies: "yanıtlar, yanıt bildirimleri",
    send_test_notification:
      "test bildirimi gönder, deneme bildirimi, bildirimi dene",
    muted_categories:
      "sessize alınan kategoriler, kategoriyi sustur, fırsatlar, bültenler, sosyal, satın almalar, finans, seyahat, alışveriş, promosyonlar, güncellemeler",
    translate_incoming: "gelen postayı çevir, çeviri, çevir, dil, bergamot",
    translate_my_languages: "okuduğunuz diller, bilinen diller, çevirme",
    translate_never_languages: "asla çevirme, çeviriyi atla, dili hariç tut",
    translation_packs:
      "indirilen dil paketleri, dil paketi, indir, depolama, çevrimdışı, modelleri kaldır",
    conversation_grouping:
      "konuşma gruplama, ileti dizisi, dizi görünümü, e-postaları grupla, konuşma görünümü",
    conversation_order:
      "konuşma sırası, önce en eski, önce en yeni, dizi sırası",
    thread_count_position:
      "dizi sayısı rozeti konumu, dizi sayısı, rozet konumu",
    reading_pane_position:
      "okuma bölmesi konumu, önizleme bölmesi, sağ taraf, alt, gizli",
    force_dark_mode_emails:
      "e-postalarda koyu modu zorla, koyu e-postalar, e-posta renklerini ters çevir, koyu mod",
    sidebar_width:
      "kenar çubuğu genişliği, kenar çubuğu boyutu, panel genişliği",
    minimize_sidebar:
      "kenar çubuğunu küçült, kenar çubuğunu daralt, kenar çubuğunu gizle",
    show_reply_buttons:
      "yanıtla düğmesi, ilet düğmesi, yanıtla gizle, daha az kalabalık",
    show_inbox_footer:
      "alt bilgi, depolama çubuğu, alt bilgiyi gizle, alt çubuk",
    show_side_panel:
      "yan paneli göster, yan panel, kişiler çubuğu, yan paneli kapat",
    reset_sidebar_layout:
      "kenar çubuğunu sıfırla, varsayılan kenar çubuğu, kenar çubuğunu geri yükle",
    sidebar_layout:
      "kenar çubuğu düzeni, kenar çubuğunu yeniden sırala, klasörleri gizle, etiketleri gizle, takma adları gizle, sol panel",
    default_reply: "varsayılan yanıt, tümünü yanıtla, gönderene yanıt ver",
    auto_save_recipients_to_contacts:
      "alıcıları kişilere otomatik kaydet, kişileri otomatik kaydet, son alıcılar, adres defteri",
    reactions_enabled: "tepkiler, emoji tepkileri, beğeni",
    emoji_skin_tone: "emoji ten rengi, emoji, ten rengi, tepkiler, el, renk",
    purge_locked_folder_on_delete:
      "korumalı klasör içeriğini temizle, klasörü temizle, postaları yok et, kalıcı olarak sil",
    protected_folders:
      "korumalı klasörler, klasör şifresi, klasörü kilitle, kilidi aç",
    folder_lock_mode: "klasör kilit modu, çıkınca kilitle, oturum boyunca açık",
    cancellation_period:
      "iptal süresi, geri alma gecikmesi, saniye, gönderme gecikmesi, zamanlanmış gönderim",
    confirm_delete: "silmeyi onayla, silmeden önce sor",
    confirm_permanent_delete:
      "kalıcı silmeyi onayla, kalıcı olarak silmeden önce sor",
    confirm_archive: "arşivlemeyi onayla, arşivlemeden önce sor",
    confirm_spam: "spam onayı, spam olarak işaretlemeden önce sor",
    spam_filter_enabled:
      "spam filtresini etkinleştir, spam filtresi, gereksiz posta filtresi, gereksiz posta, spam hassasiyeti, düşük orta yüksek",
    tracking_protection_enabled:
      "izleme korumasını etkinleştir, izleyici engelleme, gizlilik koruması",
    block_spy_pixels:
      "casus pikselleri engelle, izleme pikseli, casus piksel, açılma takibi",
    block_tracking_links:
      "izleme bağlantılarını temizle, utm, bağlantı takibi, parametreleri kaldır",
    remote_image_loading:
      "uzak görsel yükleme, uzak görselleri engelle, görselleri yükle, harici görseller, yüklemeden önce sor",
    block_remote_fonts_label:
      "uzak yazı tiplerini engelle, harici yazı tipleri, web yazı tipleri",
    block_remote_css_label:
      "uzak CSS'i engelle, harici stil sayfaları, uzak stiller",
    image_cache_label: "görsel önbelleği, kayıtlı görseller, görselleri sakla",
    image_prefetch_label:
      "görselleri önceden yükle, gelince görselleri yükle, açılma takibi",
    image_cache_clear_label:
      "kayıtlı görselleri temizle, görsel önbelleğini sil",
    strip_exif_on_compose_label:
      "görsel meta verilerini kaldır, exif, meta veri temizleme, görsel gizliliği",
    send_error_reports_label:
      "hata raporları gönder, telemetri, tanılama, çökme raporları",
    prefer_plain_text_label:
      "düz metni tercih et, düz metin sürümü, metin alternatifi, multipart",
    html_rendering_mode_label:
      "HTML görüntülemeyi engelle, yalnızca düz metin, html kapat",
    settings_search_app_lock:
      "uygulama kilidi, PIN kilidi, uygulamayı kilitle, PIN kodu",
    settings_search_duress_pin: "baskı PIN'i, panik PIN, sahte PIN, zorlama",
    plan_feat_vanguard:
      "Aster Vanguard, Vanguard, gelişmiş koruma, kilitleme, kilitleme modu",
    info_login_alerts_title:
      "giriş uyarıları, yeni giriş bildirimi, oturum açma uyarıları",
    external_link_warnings:
      "harici bağlantı uyarıları, bağlantı uyarısı, şüpheli bağlantılar, bağlantıları onayla",
    unsubscribe_confirm:
      "abonelikten çık, abonelikten çıkmayı onayla, e-posta listeleri",
    settings_search_vacation_reply:
      "tatil yanıtı, otomatik yanıt, ofis dışında, ofis dışı mesajı, otomatik yanıtlayıcı",
    auto_forward_tab_label:
      "otomatik yönlendirme, yönlendirme, e-posta yönlendirme, tüm postaları yönlendir, postayı yönlendir",
    settings_search_external_accounts:
      "harici hesaplar, bağlı hesaplar, Gmail senkronizasyonu, posta getir, diğer posta kutusu",
    export_title:
      "e-postaları dışa aktar, postaları indir, e-posta yedeği, mbox, eml, kişileri dışa aktar, abonelikten çık, bültenler",
    folder_retention_add:
      "otomatik temizlik ekle, klasör otomatik temizliği, saklama, otomatik sil, eski e-postaları sil, şundan eski",
    inbox_categories:
      "gelen kutusu kategorileri, sekmeler, kategori sekmeleri, gelen kutusunu sırala, birincil, fırsatlar, bültenler, sosyal, alışveriş, seyahat",
    learn_from_category_moves:
      "öğren, öğrenilen göndericiler, kategoriyi hatırla, otomatik sırala, gönderici kategorisi, unut, öğrenilen göndericileri temizle, öğrenilen kategorileri sıfırla",
    custom_categories_title:
      "özel kategoriler, kategori ekle, yeni kategori, özel sekme",
    settings_search_ghost_aliases:
      "hayalet takma adlar, hayalet mod, geçici e-posta, süreli takma ad, anonim adres, gizli e-posta, tek kullanımlık e-posta",
    ghost_aliases_compose_cta:
      "hayalet modla yaz, hayalet yazma, anonim gönder",
    settings_search_directories:
      "dizinler, dizin anahtarı, takma adları otomatik oluştur, joker takma ad, tümünü yakala dizini",
    catch_all_label:
      "tümünü yakala, catch-all, joker adres, herhangi bir adres",
    settings_search_credits:
      "krediler, kredi bakiyesi, bakiye yükle, davet kredileri, işlemler, yenileme için kredi kullan",
    settings_search_build_info:
      "derleme bilgisi, sürüm, yayın, derleme numarası, ortam, platform",
    crypto_status:
      "kriptografik durum, kasa, parmak izi, anahtar yaşı, WKD, anahtar sunucusu, kdf",
    email_statistics:
      "e-posta istatistikleri, toplam e-posta, kullanılan depolama, okunmamış sayısı",
    service_worker: "Service Worker, önbellek, pwa, çevrimdışı",
    vision: "görme, görünürlük, kontrast, az görme",
    reading: "okuma, okunabilirlik, metin, okuma rahatlığı",
    motion_layout: "hareket ve düzen, animasyon, hareket, düzen, yoğunluk",
    low_network_mode_section_title: "performans, hız, yavaş, hızlı, veri",
    display_name: "görünen ad, ad, tam ad, adınız, gönderen adı, profil",
    badges_show_on_profile: "profilde göster, rozet, profil",
    badges_show_in_signature: "imzada göster, rozet, imza",
    badges_active_badge: "etkin rozet, rozet, ödül, rozet seç",
    common_recovery_email:
      "kurtarma e-posta adresi, kurtarma e-postası, yedek e-posta, şifremi unuttum",
    recovery_email_reminder:
      "kurtarma e-postası hatırlatıcısı, kurtarma hatırlatıcısı, hatırlatıcıyı gizle, bir daha gösterme",
    auth_profile_color: "profil rengi, avatar rengi, baş harf rengi",
    alias_delivery_folder:
      "teslim yeri, klasör, hedef, takma ad postasını yönlendir",
    alias_delivery_label: "etiket, takma ad etiketi",
    alias_apply_existing:
      "mevcut postalara uygula, mevcut posta, eski postaları sırala, eski iletiler",
    alias_note_label: "not, açıklama, yorum, hatırlatma",
    alias_watch_label:
      "uyarı, bildirim, beklenmeyen gönderen, sızdırılmış adres, satılmış adres, spam",
    common_websites: "web siteleri, siteler, kayıtlar, kullanılan alan adları",
    alias_sent_mail_label: "gönderilen posta, takma addan gönderilen, giden",
    alias_rules_title:
      "kurallar, takma ad kuralları, filtreler, takma ad filtresi",
    alias_sender_pin_mode_label:
      "mod, göndereni sabitle, izin verilen gönderenler, göndereni kilitle",
    alias_pref_section:
      "tercihler, takma ad tercihleri, takma ad varsayılanları, takma ad seçenekleri",
    alias_pref_default_domain:
      "varsayılan alan adı, takma ad alan adı, yeni takma ad alan adı",
    alias_pref_sender_format:
      "gönderen görünüm biçimi, gönderen biçimi, gönderen adı, yönlendirilen gönderen",
    alias_pref_readable_reverse:
      "ters takma ad, yanıt takma adı, gönderen adresi",
    alias_pref_unsubscribe_action:
      "abonelikten çık düğmesi eylemi, abonelikten çık, abonelik iptal düğmesi, bülten",
    alias_pref_disabled_response:
      "engellenen postaya yanıt, geri dönen posta, reddet, engellenen posta, devre dışı takma ad",
    alias_pref_delete_action:
      "takma ad silinirken, takma adı sil, takma adı kaldır, takma ad çöp kutusu",
    sending_blocks_title:
      "takma ad gönderimi, takma addan gönder, gönderimi kapat, gönderimi engelle, yalnızca alma",
    email_aliases:
      "e-posta takma adları, takma ad, alias, alternatif adres, gizli e-posta, yönlendirme adresi",
    alias_directories_title:
      "dizinler, dizin, otomatik oluştur, joker, tümünü yakala takma adı",
    allowlist_title:
      "izin listesi, beyaz liste, güvenli gönderenler, güvenilir gönderenler, asla spam değil",
    interface_zoom:
      "arayüz boyutu, yakınlaştırma, ölçek, arayüz ölçeği, daha büyük, daha küçük",
    theme: "tema, koyu mod, açık mod, gece modu, renk şeması, görünüm",
    language_format_title:
      "dil ve biçim, dil, bölge, tarih biçimi, saat biçimi",
    language: "dil, arayüz dili, çeviri, bölge, yerel ayar",
    week_starts_on:
      "haftanın ilk günü, hafta başlangıcı, pazartesi, pazar, cumartesi, takvim",
    auto_forward_title:
      "otomatik yönlendirme, yönlendirme, e-posta yönlendir, postayı yönlendir",
    message_list: "ileti listesi, gelen kutusu, liste",
    keep_reading_pane_open:
      "okuma bölmesi açık kalsın, önizleme her zaman görünür",
    reactions: "tepkiler, emoji, tepki ver",
    reading_and_conversations:
      "okuma ve konuşmalar, okuma, konuşmalar, ileti dizileri, gelen kutusu görünümü",
    calendar_invitations: "takvim, davet, toplantı, etkinlik, otomatik ekle",
    mark_as_read:
      "okundu olarak işaretle, okunma durumu, okunmadı, okundu bilgisi, gecikme",
    emails_per_page:
      "sayfa başına e-posta, sayfa boyutu, sayfa başına, sayfalama, liste uzunluğu",
    continuous_scrolling:
      "sonsuz kaydırma, sürekli kaydırma, kesintisiz liste, sayfalar, sayfalama, daha fazla yükle",
    relative_dates: "göreli tarihler, bugün, dün, zaman damgası, tarih, saat",
    show_alias_indicators:
      "takma ad göstergelerini göster, takma ad, gösterge, rozet, teslim edilen adres",
    sender_pictures:
      "gönderen resimleri, avatar, resim, fotoğraf, baş harfler, gönderen görseli, profil",
    sender_logos:
      "şirket logoları, şirket, logo, favicon, marka, marka simgesi, işletme simgesi",
    translation: "çeviri, çevir, dil, yabancı dil",
    navigation_panel:
      "gezinme paneli, kenar çubuğu, gezinme, sol panel, klasörler",
    composing_and_replies:
      "yazma ve yanıtlar, ileti yaz, yaz, yanıtla, yanıtlar",
    compose_from_selected_alias:
      "seçili takma addan yaz, takma ad, gönderen, yeni ileti",
    undo_send:
      "göndermeyi geri al, gönderimi iptal et, e-postayı geri çek, gönderme gecikmesi",
    enable_undo_send:
      "göndermeyi geri almayı etkinleştir, gönderimi iptal et, e-postayı geri çek, gönderme gecikmesi",
    sent_mail: "gönderilenler, gönderilen kopyaları, gönderilenleri kaydet",
    save_sent_copies:
      "gönderilenler, gönderilen kopyaları, gönderilenleri kaydet",
    confirmations: "onaylar, onayla, önce sor, emin misiniz",
    spam_filtering_title:
      "spam filtreleme, spam, gereksiz posta, filtre, spam filtresi",
    spam_sensitivity:
      "spam hassasiyeti, spam seviyesi, agresif, düşük, orta, yüksek",
    auto_delete_spam_after:
      "spamı otomatik sil, spam sil, spam klasörünü boşalt, spam saklama süresi",
    mail_trash: "çöp kutusu, çöp, silinmiş öğeler, silinenler",
    auto_delete_trash_after:
      "çöp kutusunu otomatik boşalt, çöp kutusunu boşalt, çöpü sil, çöp saklama süresi",
    advanced: "gelişmiş, gelişmiş ayarlar, masaüstü uygulaması, başlangıç",
    default_email_app:
      "varsayılan e-posta uygulaması, mailto, varsayılan posta uygulaması, varsayılan istemci",
    launch_at_login:
      "oturum açınca başlat, başlangıç, otomatik başlat, açılışta çalıştır",
    start_minimized:
      "küçültülmüş başlat, küçültülmüş, arka plan, başlangıçta gizli, sistem tepsisi",
    close_to_tray:
      "pencere kapanınca çalışmaya devam et, sistem tepsisi, tepsi, arka plan, kapat",
    hide_dock_on_close:
      "Dock'tan gizle, Dock, menü çubuğu, uygulama değiştirici, uygulamayı gizle",
    download_location:
      "indirme, indirmeler, klasör, kayıt konumu, kaydet, indirme yolu, ekler",
    sidebar_show_all_folders:
      "klasörler, tüm klasörleri göster, daha fazla klasör, klasörleri genişlet, kenar çubuğu",
    sidebar_spam_unread_count: "önemsiz, spam, okunmamış, sayaç, kenar çubuğu",
    sidebar_label_unread_count:
      "etiketler, etiket, okunmamış, sayaç, kenar çubuğu",
    haptic_feedback_label:
      "önemli işlemlerde titret, dokunsal, titreşim, titret",
    customize_toolbar:
      "araç çubuğunu özelleştir, araç çubuğu, eylemler, düğmeler, hızlı eylemler",
    academic_discount_title:
      "öğrenci ve gazeteci indirimi, öğrenci, gazeteci, eğitim, akademik, indirim, okul, üniversite",
    change_plan: "planı değiştir, yükselt, düşür, plan değiştir, abonelik",
    billing_payment_method:
      "ödeme yöntemi, kredi kartı, kart, ödeme, kartı güncelle, paypal",
    switch_to_yearly: "yıllığa geç, yıllık, fatura dönemi, tasarruf et",
    switch_to_monthly: "aylığa geç, aylık, fatura dönemi, aylık faturalandırma",
    cancel_plan:
      "planı iptal et, iptal, aboneliği iptal et, düşür, ödemeyi durdur",
    use_credits_for_renewals:
      "yenilemeler için kredi kullan, krediler, yenile, yenileme, kredi bakiyesi",
    recent_transactions:
      "son işlemler, işlemler, geçmiş, kredi geçmişi, ödemeler",
    credits: "krediler, kredi bakiyesi, bakiye yükle, bakiye",
    billing_renewals_heading:
      "yenilemeler, yenileme, otomatik yenileme, sonraki ödeme",
    billing_plan_heading: "plan, abonelik, mevcut plan, paket",
    fam_org_manage_billing:
      "faturalandırmayı yönet, aile faturası, aile ödemesi, aile planı",
    family_leave:
      "aile planından ayrıl, aileden ayrıl, aileden çık, beni kaldır",
    fam_org_add_member: "üye ekle, davet et, aile üyesi, koltuk",
    fam_org_filters_new: "yeni filtre, aile filtresi, kuruluş filtresi",
    fam_org_sec_require_2fa:
      "iki faktörlü doğrulamayı zorunlu kıl, 2FA zorunlu, iki faktörü zorla, aile güvenliği",
    fam_org_sec_grace:
      "yeni üyeler için ek süre, ek süre, yeni üyeler, kurulum süresi",
    fam_org_sec_max_sessions:
      "üye başına en fazla aktif oturum, oturum sınırı, en fazla oturum, üye başına cihaz",
    fam_org_sec_auto_signout:
      "şu süreden sonra otomatik çıkış, otomatik çıkış, oturum zaman aşımı, hareketsizlik",
    referral_program:
      "davet programı, referans, tavsiye et, arkadaşları davet et, kodu paylaş",
    add_storage:
      "depolama ekle, depolama satın al, ek depolama, daha fazla alan, depolama eklentisi",
    storage: "depolama, alan, kota, disk, kullanım",
    available_plans:
      "mevcut planlar, planlar, fiyatlandırma, yükselt, paketler",
    compare_plans:
      "tüm planları karşılaştır, planları karşılaştır, fiyatlandırma, plan özellikleri, yükselt",
    common_contact_support:
      "destekle iletişime geç, destek, yardım, iletişim, fatura sorusu",
    blocked_senders_title:
      "engellenen gönderenler, engelle, engel listesi, kara liste, engellenen adresler",
    bridge_installations:
      "bağlı kurulumlar, Bridge cihazları, kurulumlar, eşleştirilmiş, Bridge iptal et",
    bridge_support_title:
      "yardım mı lazım, Bridge yardımı, kurulum yardımı, sorun giderme",
    categories_title: "kategoriler, sekmeler, gelen kutusu sekmeleri, sıralama",
    default_sender_group: "gönderme, gönderen adresi, gönderen",
    compose_defaults_title:
      "varsayılan biçimlendirme, biçimlendirme, varsayılan biçim, yazma stili",
    plain_text_compose_label:
      "düz metinle yaz, düz metin, zengin metin, html, biçim",
    compose_default_font_size:
      "varsayılan yazı boyutu, yazı tipi boyutu, metin boyutu, yazma",
    compose_default_font_color:
      "varsayılan metin rengi, yazı rengi, metin rengi, yazma",
    compose_spellcheck:
      "yazım, yazım denetimi, kırmızı alt çizgi, yazım hatası, spelling",
    reply_include_quoted:
      "alıntılanan metni ekle, alıntı, alıntılanan metin, orijinal ileti, yanıt",
    reply_prefix_subject: "konuya Re ekle, re, konu öneki, yanıt konusu",
    default_sender_title:
      "varsayılan gönderen, gönderen adresi, farklı gönder, takma ad, kimlik",
    display_address_title:
      "görünen adres, hesap adresi, özel alan adı, takma ad",
    build_info: "derleme bilgisi, sürüm, derleme, yayın, derleme numarası",
    session_account:
      "oturum ve hesap, oturum, hesap kimliği, hata ayıklama oturumu",
    performance: "performans, bellek, hız, ölçümler",
    actions:
      "eylemler, geliştirici eylemleri, önbelleği temizle, sıfırla, hata ayıklama",
    alias_tab_domains: "alan adları, özel alan adı, kendi alan adın, domain",
    domain_purchase_purchased_label:
      "satın alınan alan adları, alınan alan adları, kayıtlı alan adları",
    encryption_behavior:
      "şifreleme davranışı, şifreleme, PGP, OpenPGP, uçtan uca şifreleme",
    auto_discover_keys_title:
      "alıcı anahtarlarını otomatik bul, WKD, dane, anahtar sunucusu, anahtar arama, alıcı anahtarları",
    encrypt_by_default_title:
      "varsayılan olarak şifrele, her zaman şifrele, PGP, otomatik şifrele",
    require_encryption_title:
      "şifrelemeyi zorunlu kıl, şifrelemeyi zorla, şifresizi engelle, PGP zorla",
    show_encryption_indicators_title:
      "şifreleme göstergelerini göster, kilit simgesi, şifreli rozeti, gösterge",
    publish_keys_wkd_title:
      "anahtarları WKD'de yayınla, WKD, web anahtar dizini, anahtarı yayınla, genel anahtar",
    alias_pgp_title:
      "takma ad, PGP, imza, imzalama, ortak anahtar, anahtar paylaşımı",
    keyserver_addresses_title:
      "yayınlanacak adresler, anahtar sunucusu, adresleri yayınla, genel anahtar adresleri",
    key_fingerprint: "doğrulama kodu, parmak izi, anahtar kimliği",
    external_key_algorithm: "algoritma, rsa, ecc, curve25519",
    external_key_expiry:
      "son kullanma, sona erme, bitiş tarihi, anahtar geçerliliği",
    external_key_title:
      "kendi OpenPGP anahtarınız, PGP, OpenPGP, gpg, anahtar içe aktar, harici anahtar, özel anahtar",
    external_key_your_key:
      "içe aktarılan anahtar, PGP anahtarı, kendi anahtarım",
    external_key_publish_label:
      "harici gönderenler için yayınla, anahtarı yayınla, harici gönderenler, WKD, genel anahtar",
    encryption_keys:
      "şifreleme anahtarları, anahtarlar, PGP anahtarları, anahtar çifti",
    your_encryption_key:
      "OpenPGP anahtarı, PGP anahtarı, genel anahtar, parmak izi",
    export_step_scope_title:
      "neyi dışa aktarmalı, dışa aktarma kapsamı, veri seç",
    export_scope_settings_title:
      "ayarlar ve kurallar, ayarları dışa aktar, kuralları dışa aktar, ayar yedeği",
    export_security_section_title:
      "doğrulama gerekli, doğrulama, kimliği onayla, dışa aktarma güvenliği",
    export_security_password_row_title:
      "hesap şifresi ve 2FA, şifre, 2FA, dışa aktarmayı doğrula",
    support_email_label:
      "e-posta desteği, destek e-postası, iletişim, yardım, destek adresi",
    support_help_label:
      "yardım merkezi, sss, rehberler, belgeler, bilgi bankası",
    support_status_label:
      "hizmet durumu, durum, kesinti, erişim sorunu, çalışma süresi",
    support_security_label:
      "güvenlik sorunu bildir, güvenlik raporu, güvenlik açığı, hata ödülü, sorumlu açıklama",
    folder_retention_title:
      "klasör otomatik temizliği, saklama, otomatik sil, klasörü temizle, eski e-postaları sil",
    mail_rules_templates_button:
      "şablonlar, kural şablonları, hazır kurallar, örnekler",
    ghost_aliases_title:
      "hayalet takma adlar, hayalet mod, geçici e-posta, tek kullanımlık e-posta",
    import_emails_title:
      "e-postaları içe aktar, içe aktar, taşı, postaları aktar",
    connected_accounts_title:
      "bağlı hesaplar, bağlantılı hesaplar, harici posta kutusu",
    recent_imports:
      "son içe aktarmalar, içe aktarma geçmişi, geçmiş aktarımlar, içe aktarma durumu",
    import_how_it_works:
      "nasıl çalışır, içe aktarma yardımı, içe aktarma nasıl çalışır",
    regroup_conversations_title:
      "yeniden grupla, konuşmalar, ileti dizileri, yanıtları grupla",
    regroup_conversations_label:
      "yeniden grupla, konuşmaları birleştir, içe aktarılan e-posta",
    mail_rules_title:
      "posta kuralları, filtreler, kurallar, düzenle, otomasyon",
    mail_rules_script:
      "sieve, filtre betiği, filtreleri içe aktarma, filtreleri dışa aktarma",
    notifications: "bildirimler, uyarılar, bildir",
    desktop:
      "masaüstü, masaüstü bildirimleri, tarayıcı bildirimleri, sistem uyarıları",
    push: "anlık, anlık bildirimler, mobil bildirimler, telefon uyarıları",
    events: "olaylar, bildirim olayları, neyin bildirileceği",
    product_updates: "ürün güncellemeleri, haberler, duyurular, sürüm notları",
    special_offers:
      "özel teklifler, teklifler, fırsatlar, indirimler, promosyonlar, pazarlama",
    quiet_hours:
      "sessiz saatler, rahatsız etmeyin, dnd, sessiz, zamanlama, bildirimleri sustur",
    enable_quiet_hours:
      "sessiz saatleri etkinleştir, rahatsız etmeyin, dnd, sessiz, sustur",
    referral_your_discount: "indiriminiz, indirim, davet indirimi, tasarruf",
    affiliate_program:
      "ortaklık programı, satış ortaklığı, ortak, komisyon, kazan",
    referral_claim_title:
      "davet edildiniz mi, davet kodu, daveti talep et, kodu kullan",
    send_referral_to_contacts:
      "tüm kişilere e-posta gönder, kişileri davet et, daveti paylaş",
    referral_how_it_works:
      "davetler nasıl çalışır, davet yardımı, nasıl çalışır",
    referral_rewards: "ödüller, bonus, ücretsiz depolama, kazan",
    referral_history: "davet geçmişi, davet edilen arkadaşlar, geçmiş davetler",
    account_recovery_title:
      "hesap kurtarma, kurtarma, hesabı geri yükle, şifremi unuttum, kurtarma yöntemleri",
    common_recover_data_title:
      "verileri kurtar, kilitli veriler, eski postaların kilidini aç",
    app_lock_pin:
      "PIN uygulama kilidi, PIN, uygulama kilidi, uygulamayı kilitle, PIN kodu, parola",
    basics_section_title: "temel ayarlar, şifre, hesap güvenliği",
    duress_pin: "baskı PIN'i, panik PIN, sahte PIN, zorlama",
    security_keys:
      "güvenlik anahtarları, YubiKey, FIDO, webauthn, geçiş anahtarı, donanım anahtarı",
    password: "şifre, parola, şifre değiştir, şifre sıfırla, parola ifadesi",
    browsers_and_devices:
      "tarayıcılar ve cihazlar, oturumlar, cihazlar, tarayıcılar, oturum açık, çıkış yap",
    trusted_2fa_title:
      "güvenilir 2FA cihazları, güvenilir cihazlar, cihazı hatırla, 2FA atla",
    authenticator_app:
      "2FA doğrulayıcı, 2FA, iki faktörlü, otp, totp, doğrulama uygulaması, mfa",
    login_alerts_sessions_title:
      "giriş uyarıları ve oturumlar, giriş uyarıları, oturumlar, oturum açma uyarıları",
    recent_sign_ins:
      "son oturum açmalar, oturum açma geçmişi, giriş geçmişi, son girişler",
    forward_secrecy: "ileri gizlilik, ratchet, anahtar rotasyonu, pfs",
    tracking_protection_title:
      "izleme koruması, izleyici, izleme, casus piksel, gizlilik",
    images_section_title:
      "görseller, uzak görseller, resimler, görselleri yükle",
    trusted_image_domains_label:
      "güvenilen alan adları, görselleri her zaman yükle, izin verilen alan adları, görsel istisnaları",
    block_remote_images_label:
      "uzak görselleri engelle, uzak görseller, görselleri yükle, harici görseller, görselleri engelle",
    html_content_section_title:
      "HTML içeriği, html, zengin içerik, stiller, yazı tipleri",
    error_reports_title: "hata raporları, çökme raporları, telemetri, tanılama",
    vanguard_title: "Aster Vanguard, Vanguard, kilitleme modu, gelişmiş koruma",
    email_signature_title: "e-posta imzası, imza, kapanış, alt bilgi",
    show_badges_in_signature:
      "e-postalarda rozetleri göster, rozet, imza rozeti",
    signature_placement:
      "imza konumu, alıntının üstünde, alıntının altında, yerleşim",
    show_signature_separator: "imza ayırıcı, ayırıcı, tireler, imza çizgisi",
    show_aster_branding:
      "Aster Mail filigranı, filigran, marka, Aster ile gönderildi, alt bilgi",
    sound: "ses, ses efekti, zil sesi, ses düzeyi",
    storage_breakdown_title:
      "depolamanızı ne kullanıyor, depolama kullanımı, alanı ne kaplıyor, döküm",
    storage_capacity_title: "kapasite, kota, depolama sınırı, alan",
    desktop_bridge_upgrade_title:
      "favori posta istemcinizi kullanın, Bridge, posta istemcisi, IMAP, SMTP, masaüstü istemci",
    desktop_bridge_title:
      "masaüstü posta istemcisi, Bridge, posta istemcisi, IMAP, SMTP",
    updates: "güncellemeler, yeni sürüm, uygulamayı güncelle",
    updates_auto_label:
      "güncellemeleri otomatik kontrol et, otomatik güncelleme, otomatik güncellemeler",
    vacation_reply_title:
      "tatil yanıtı, otomatik yanıt, ofis dışında, ofis dışı mesajı, otomatik yanıtlayıcı, tatil",
    build: "derleme, sürüm, derleme numarası, yayın",
    auth_privacy_policy: "gizlilik politikası, veri politikası, yasal",
    auth_terms_of_service:
      "hizmet şartları, şartlar, kullanım koşulları, yasal",
    screener_title:
      "gönderen filtresi, yeni gönderenler, bilinmeyen gönderenler, ilk e-posta",
    screener_hold: "e-postaları beklet, karantina, gönderen onayla",
    screener_scope: "takma adlar, adresler, hangi adresler",
    screener_undecided: "otomatik sil, süre dolumu, temizlik",
    screener_notify: "yeni gönderen bildirimi, uyarı",
    screener_bypass_title: "filtreyi atla, güvenilir, istisnalar",
    screener_bypass_contacts: "adres defteri, tanıdıklar",
    screener_bypass_sent_to: "gönderilenler, giden",
    screener_bypass_replies: "yanıt, konuşma, ileti dizisi",
    screener_bypass_allowlist: "beyaz liste, güvenli gönderenler",
    screener_decisions_title:
      "kabul et, engellenen gönderenler, kararı değiştir",
  },
  plan_pricing: {
    title: "Tüm Aster için tek plan",
    subtitle:
      "Her plan uçtan uca şifreli e-posta ve takvim içerir; her ücretli planda 30 gün para iade garantisi vardır.",
    tabs_label: "Plan türü",
    tab_personal: "Aster Personal",
    tab_family: "Aster Family",
    billing_label: "Faturalama dönemi",
    monthly: "Aylık",
    annual: "Yıllık",
    save_note: "Yıllık ödemede %{{ percent }} oranına varan tasarruf",
    most_popular: "En popüler",
    free_no_card: "Sonsuza kadar ücretsiz. Kart gerekmez.",
    per_month_annual: "aylık, yılda {{ amount }} olarak faturalanır",
    per_month_monthly: "aylık, her ay faturalanır",
    save_per_year: "Yılda {{ amount }} tasarruf edersiniz",
    save_if_annual: "Yıllık faturalamayla {{ amount }} tasarruf edin",
    cta_free: "Ücretsiz başlayın",
    cta_plan: "{{ plan }} planını alın",
    card_guarantee: "30 gün para iade garantisi",
    apps_label: "Dahil uygulamalar",
    list_first: "{{ plan }} şunları içerir:",
    list_next: "{{ plan }} planındaki her şey ve ayrıca:",
    up_to: "En fazla {{ number }}",
    unlimited: "Sınırsız",
    storage: "şifreli depolama",
    shared_storage: "ortak depolama",
    accounts: "ayrı hesap",
    alias_one: "e-posta takma adı",
    aliases: "e-posta takma adı",
    domain_one: "özel alan adı",
    domains: "özel alan adı",
    external_account_one: "bağlı e-posta hesabı",
    external_accounts: "bağlı e-posta hesabı",
    folders: "klasör, etiket ve posta kuralı",
    attachments: "ek boyutu",
    calendar_one_booking: "takvim ve 1 rezervasyon sayfası",
    calendar_bookings: "takvim ve {{ booking }} rezervasyon sayfası",
    privacy: "Uçtan uca şifreleme ve izleyici engelleme",
    bridge: "Aster e-postanızı diğer posta uygulamalarında kullanın",
    vanguard: "Aster Vanguard uygulama kilidi ve Karantina Modu",
    display_address: "Ana adres olarak alan adı veya takma ad",
    family_aliases: "Ortak aile takma adları",
    notes_line:
      "Fiyatlar ABD doları cinsindendir. İlk ücretli planınızda 30 gün para iade garantisi vardır ve istediğiniz zaman iptal edebilirsiniz.",
    compare_all: "Tüm özellikleri karşılaştır",
    discounts_line:
      "Öğrenciler ve gazeteciler, doğrulamadan sonra 12 ay boyunca Star, Nova ve Supernova planlarında %30 indirim alır.",
    discounts_link: "Uygun olup olmadığınızı görün",
    shared_line:
      "Planı paylaşmak için iki kişiye Duo'yu, altı kişiye kadar Family'yi seçin.",
    shared_link: "Duo ve Family'yi karşılaştır",
  },
};
