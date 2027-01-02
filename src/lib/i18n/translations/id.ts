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
import type { Translations } from "../types";

const with_id_keywords = (english: string, indonesian: string): string =>
  `${english}, ${indonesian}`;

const common_id_additional = {
  message_expiry_passed:
    "Waktu kedaluwarsa pesan ini sudah lewat. Pilih waktu baru atau hapus, lalu kirim lagi.",
  draft_options_need_upgrade:
    "Paket Anda tidak mencakup waktu kedaluwarsa atau kata sandi pada draf ini. Sebelum mengirim, tingkatkan paket Anda atau hapus keduanya.",
  reply_password_unsupported:
    "Balasan cepat tidak mendukung kata sandi pesan. Untuk mempertahankan kata sandi, buka balasan ini dari Draf. Untuk mengirimnya di sini, hapus kata sandi.",
  message_changed_before_send:
    "Pesan Anda berubah sebelum dikirim, jadi pesan tidak terkirim. Tinjau pesan, lalu coba lagi.",
  quick_reply_options_unsupported:
    "Balasan cepat tidak mendukung kata sandi atau waktu kedaluwarsa pesan. Untuk mempertahankannya, buka balasan ini dari Draf dan kirim dari sana.",
  quick_reply_schedule_unsupported:
    "Balasan cepat tidak dapat dijadwalkan. Untuk mempertahankan waktu terjadwal, buka balasan ini dari Draf dan kirim dari sana.",
  draft_options_missing:
    "Kata sandi atau waktu kedaluwarsa pada draf ini tidak lagi disetel. Draf ini diubah di perangkat lain atau di versi aplikasi yang lebih lama. Periksa opsi ini sebelum mengirim.",
  draft_options_send_title: "Kirim tanpa opsi ini?",
  draft_options_send_both:
    "Draf ini disimpan dengan kata sandi dan waktu kedaluwarsa, tetapi keduanya tidak ada di salinan ini. Untuk mempertahankannya, batalkan dan atur kembali.",
  draft_options_send_password:
    "Draf ini disimpan dengan kata sandi, tetapi kata sandi itu tidak ada di salinan ini. Untuk mempertahankannya, batalkan dan atur kembali.",
  draft_options_send_expiry:
    "Draf ini disimpan dengan waktu kedaluwarsa, tetapi waktu itu tidak ada di salinan ini. Untuk mempertahankannya, batalkan dan atur kembali.",
  draft_options_send_confirm: "Kirim tanpa opsi",
  draft_files_missing:
    "Beberapa file dari draf ini tidak dapat dimuat atau disimpan. Sebelum mengirim, pastikan file yang Anda perlukan sudah dilampirkan.",
  draft_files_missing_named:
    "File ini tidak dapat dimuat atau disimpan: {{names}}. Sebelum mengirim, pastikan file yang Anda perlukan sudah dilampirkan.",
  draft_files_missing_count:
    "Jumlah file yang tidak dapat dimuat atau disimpan: {{count}}. Sebelum mengirim, pastikan file yang Anda perlukan sudah dilampirkan.",
  draft_files_send_title: "Kirim tanpa file yang hilang?",
  draft_files_options_send_title: "Kirim tanpa opsi dan file ini?",
  draft_files_send_confirm: "Kirim tanpa semua itu",
  draft_origin_notice: "Aster Mail tidak dapat memastikan bahwa Anda yang menulis draf ini. Sebelum mengirimnya, periksa penerima, pesan, dan file apa pun.",
  draft_origin_send_title: "Kirim draf ini?",
  draft_origin_send_message: "Aster Mail tidak dapat memastikan bahwa Anda yang menulis draf ini. Kirim hanya jika Anda mengenali pesan dan setiap alamat yang tercantum di sini.",
  draft_origin_send_confirm: "Kirim draf",
  draft_origin_label: "Belum dikonfirmasi",
  aster_domains: "Aster Domains",
  image_processing_failed:
    "Gambar ini tidak dapat diproses. Coba gunakan file lain.",
  valid_image_error:
    "File ini bukan gambar yang didukung. Gunakan file JPEG, PNG, atau WebP.",
  image_size_error:
    "Ukuran gambar ini melebihi batas 5 MB. Gunakan gambar yang lebih kecil atau sudah dikompresi.",
  alias_avatar_updated: "Avatar alias diperbarui",
  alias_avatar_removed: "Avatar alias dihapus",
  failed_update_alias_avatar:
    "Avatar alias tidak berhasil diperbarui. Coba lagi.",
  alias_display_name_updated: "Nama tampilan diperbarui",
  failed_update_alias_display_name:
    "Nama tampilan tidak berhasil diperbarui. Coba lagi.",
  display_name_too_long:
    "Nama tampilan ini melebihi batas panjang. Gunakan nama yang lebih singkat.",
  add_display_name_placeholder: "Tambahkan nama tampilan",
  edit_display_name: "Edit nama tampilan",
  alias_note_updated: "Catatan diperbarui",
  alias_websites_updated: "Situs web diperbarui",
  failed_update_alias_websites: "Situs web tidak berhasil disimpan. Coba lagi.",
  alias_website_invalid:
    "Alamat situs web tersebut tampaknya tidak valid. Coba format seperti example.com.",
  alias_websites_limit_reached:
    "Anda dapat menyimpan maksimal 10 situs web untuk setiap alias.",
  add_alias_website: "Tambahkan situs web",
  add_alias_website_placeholder: "Tambahkan situs web tempat Anda mendaftar",
  alias_add_details: "Tambahkan detail",
  alias_websites_count: "{{count}} situs web",
  remove_alias_website: "Hapus situs web",
  failed_update_alias_note: "Catatan Anda tidak tersimpan. Coba lagi.",
  alias_note_too_long:
    "Catatan ini melebihi batas panjang. Gunakan catatan yang lebih singkat.",
  add_alias_note_placeholder: "Tambahkan catatan",
  edit_alias_note: "Edit catatan alias",
  toggle_alias: "Aktifkan atau nonaktifkan alias ini",
  change_alias_avatar: "Ubah foto profil",
  remove_alias_avatar: "Hapus foto profil",
  alias_avatars_locked:
    "Avatar khusus tersedia pada paket berbayar. Upgrade untuk mengaktifkannya.",
  recovery_conflict:
    "Alamat tersebut sudah digunakan sebagai email pemulihan untuk 20 akun Aster, yaitu batas maksimum. Gunakan alamat lain.",
  copied_to_clipboard: "Disalin ke papan klip",
  address_copied_to_clipboard: "Alamat disalin ke papan klip",
  offline: "Offline",
  offline_features_limited:
    "Anda sedang offline. Beberapa fitur tidak akan berfungsi sampai koneksi tersambung kembali.",
  back_online: "Kembali online",
  dont_ask_again: "Jangan tanyakan lagi",
  not_now: "Nanti saja",
  enable: "Aktifkan",
  test: "Uji",
  preview: "Pratinjau",
  general: "Umum",
  name: "Nama",
  description: "Deskripsi",
  color: "Warna",
  rename: "Ubah nama",
  remove: "Hapus",
  apply: "Terapkan",
  manage: "Kelola",
  undo: "Urungkan",
  undo_all: "Urungkan semua {count}",
  send_now: "Kirim sekarang",
  create_subfolder: "Buat subfolder",
  mute_notifications: "Bisukan notifikasi",
  unmute_notifications: "Aktifkan kembali notifikasi",
  notifications_muted: "Notifikasi dibisukan",
  remove_lock: "Hapus kunci",
  lock: "Kunci",
  folder_password_settings: "Pengaturan kata sandi",
  lock_all_folders: "Kunci semua folder yang dilindungi",
  lock_all_folders_description:
    "Mengunci semua folder terlindungi yang sedang terbuka",
  folder_locked_notice: "Folder dikunci",
  folders_locked_notice: "Folder yang dilindungi dikunci",
  change_color: "Ubah warna",
  change_icon: "Ubah ikon",
  more_information: "Informasi selengkapnya",
  delete_folder: "Hapus folder",
  edit_reschedule: "Edit dan jadwalkan ulang",
  reschedule: "Jadwalkan ulang",
  send_time_updated: "Waktu pengiriman diperbarui",
  cancel_scheduled: "Batalkan pengiriman terjadwal",
  unlock_folder: "Buka kunci folder",
  lock_folder: "Kunci folder",
  extra_protection_layer: "Kata sandi folder",
  lock_folder_description:
    "Anda memerlukan kata sandi ini untuk membuka folder. Email di dalamnya memakai enkripsi yang sama dengan email Anda lainnya.",
  unlock_folder_description:
    "Tindakan ini menghapus kata sandi folder. Email di dalamnya tetap memakai enkripsi yang sama.",
  lock_extra_security:
    "Anda dapat menghapus kata sandi kapan saja.",
  rename_folder: "Ubah nama folder",
  rename_folder_description: "Masukkan nama baru untuk folder ini",
  folder_name: "Nama folder",
  move_folder: "Pindahkan folder",
  move_folder_description: "Pilih folder induk baru untuk folder ini",
  select_parent_folder: "Pilih folder induk",
  top_level_no_parent: "Level teratas (tanpa induk)",
  parent_folder: "Folder induk",
  create_sublabel: "Buat sublabel",
  move_label: "Pindahkan label",
  move_label_description: "Pilih label induk baru untuk label ini",
  select_parent_label: "Pilih label induk",
  parent_label: "Label induk",
  no_parent_label: "Level teratas (tanpa induk)",
  failed_to_move_label: "Label ini tidak berhasil dipindahkan. Coba lagi.",
  label_delete_keeps_sublabels:
    "Sublabel tidak dihapus. Sublabel akan dipindahkan satu tingkat ke atas.",
  move_up: "Pindahkan ke atas",
  hide_from_sidebar: "Sembunyikan dari bilah samping",
  show_in_sidebar: "Tampilkan di bilah samping",
  hidden_from_sidebar: "Disembunyikan dari bilah samping",
  alias_hidden_from_sidebar_toast: "Alias disembunyikan dari bilah samping",
  alias_shown_in_sidebar_toast: "Alias ditampilkan di bilah samping",
  aliases_all_hidden_from_sidebar:
    "Semua alias Anda disembunyikan dari bilah samping.",
  labels_sorted_a_to_z: "Label diurutkan dari A ke Z",
  move_down: "Pindahkan ke bawah",
  sort_a_to_z: "Urutkan A–Z",
  folders_sorted_a_to_z: "Folder diurutkan dari A ke Z",
  move_to: "Pindahkan ke",
  change_folder_color: "Ubah warna folder",
  select_a_color: "Pilih warna",
  delete_folder_warning:
    "Folder ini akan dihapus dan tindakan ini tidak dapat dibatalkan. Email di dalamnya tetap ada di akun Anda, tetapi tidak lagi tersimpan dalam folder ini.",
  delete_folder_subfolders: " Subfolder akan dipindahkan ke tingkat teratas.",
  delete_folder_confirm: "Anda yakin ingin menghapus folder ini",
  collapse_all: "Ciutkan semua",
  expand_all: "Perluas semua",
  unsubscribed_successfully: "Berhasil berhenti berlangganan",
  unsubscribe_error_manual:
    "Kami tidak dapat membatalkan langganan untuk Anda. Untuk berhenti berlangganan melalui situs pengirim, pilih Buka tautan.",
  one_click_unsubscribe_available:
    "Tersedia opsi berhenti berlangganan sekali klik",
  email_unsubscribe_available:
    "Tersedia opsi berhenti berlangganan melalui email",
  unsubscribe_link_available: "Tersedia tautan berhenti berlangganan",
  folder_name_too_long:
    "Nama folder dibatasi hingga {{max}} karakter. Gunakan nama yang lebih singkat.",
  folder_already_exists:
    "Anda sudah memiliki folder dengan nama ini. Pilih nama lain.",
  label_name_too_long:
    "Nama label dibatasi hingga {{max}} karakter. Gunakan nama yang lebih singkat.",
  label_already_exists:
    "Anda sudah memiliki label dengan nama ini. Pilih nama lain.",
  saved_at_time: "Disimpan pada {{ time }}",
  saved_on_date: "Disimpan {{ date }}",
  now: "Sekarang",
  new_message: "Pesan baru",
  expand: "Perluas",
  collapse: "Ciutkan",
  minimize: "Minimalkan",
  fullscreen: "Layar penuh",
  exit_fullscreen: "Keluar dari layar penuh",
  delete_draft: "Hapus draf",
  remove_formatting: "Hapus pemformatan",
  remove_formatting_warning:
    "Beralih ke teks biasa akan menghapus semua pemformatan dari draf ini dan tidak dapat dipulihkan. Draf Anda yang lain tidak akan terpengaruh.",
  seconds: "detik",
  password_protected: "Dilindungi kata sandi",
  open_menu: "Buka menu",
  collapse_sidebar: "Ciutkan bilah samping",
  expand_sidebar: "Perluas bilah samping",
  close_menu: "Tutup menu",
  keyboard_shortcuts: "Pintasan keyboard",
  skip_to_content: "Lewati ke konten utama",
  main_navigation: "Navigasi utama",
  enable_shortcuts: "Aktifkan pintasan",
  shortcuts_disabled_message:
    "Pintasan keyboard dinonaktifkan. Untuk menggunakannya, aktifkan di Pengaturan > Aksesibilitas.",
  navigation: "Navigasi",
  actions: "Tindakan",
  global: "Global",
  search_emojis: "Cari emoji...",
  skin_tone: "Warna kulit",
  skin_tone_default: "Bawaan",
  skin_tone_light: "Terang",
  skin_tone_medium_light: "Sedang terang",
  skin_tone_medium: "Sedang",
  skin_tone_medium_dark: "Sedang gelap",
  skin_tone_dark: "Gelap",
  wrap: "Bungkus",
  unwrap: "Lepaskan",
  source_copied_to_clipboard: "Sumber disalin ke papan klip",
  phone: "Telepon",
  company: "Perusahaan",
  street: "Jalan",
  city: "Kota",
  state: "Provinsi",
  country: "Negara",
  birthday: "Tanggal lahir",
  birthday_month: "Bulan",
  birthday_day: "Hari",
  birthday_year_optional: "Tahun (opsional)",
  notes: "Catatan",
  hide_notes: "Sembunyikan catatan",
  sender_note_load_failed: "Catatan Anda tidak dapat dimuat.",
  sender_note_save_failed: "Catatan Anda tidak tersimpan.",
  favorite: "Favorit",
  favorited: "Ditandai sebagai favorit",
  added_to_favorites: "Ditambahkan ke favorit",
  removed_from_favorites: "Dihapus dari favorit",
  favorites: "Favorit",
  has_email: "Memiliki email",
  has_phone: "Memiliki nomor telepon",
  has_company: "Memiliki perusahaan",
  recently_added: "Baru ditambahkan",
  sort: "Urutkan",
  delete_contact: "Hapus kontak",
  delete_selected_contacts: "Hapus kontak yang dipilih",
  search_contacts: "Cari kontak...",
  later_today: "Nanti hari ini",
  tomorrow: "Besok",
  this_weekend: "Akhir pekan ini",
  next_week: "Minggu depan",
  next_month: "Bulan depan",
  tomorrow_morning: "Besok pagi",
  in_one_hour: "Dalam satu jam",
  tonight: "Malam ini",
  tomorrow_afternoon: "Besok siang",
  monday_morning: "Senin pagi",
  search_senders: "Cari pengirim...",
  no_senders_found: "Tidak ada pengirim yang ditemukan",
  no_emails_to_process: "Tidak ada email untuk diproses",
  archive_emails_from_sender: "Arsipkan email dari pengirim",
  delete_emails_from_sender: "Hapus email dari pengirim",
  move_emails_from_sender: "Pindahkan email dari pengirim",
  compose_new_email: "Tulis email baru",
  refresh_inbox: "Segarkan kotak masuk",
  inbox_refreshed: "Kotak masuk diperbarui",
  upgrade_plan: "Tingkatkan paket",
  alias_limit_reached: "Batas alias tercapai",
  delete_alias: "Hapus alias",
  delete_domain: "Hapus domain",
  delete_address: "Hapus alamat",
  copy_address: "Salin alamat",
  copy_value: "Salin nilai",
  enter_password_prompt: "Masukkan kata sandi",
  two_fa_code_placeholder: "Kode autentikasi dua faktor 6 digit",
  export_private_key: "Ekspor kunci privat",
  regenerate_recovery_codes: "Buat ulang kode pemulihan",
  search_index: "Indeks pencarian",
  deleting: "Menghapus...",
  search_forwarding_rules: "Cari aturan penerusan...",
  search_allowlist: "Cari daftar izin...",
  search_blocked_senders: "Cari pengirim yang diblokir...",
  enter_email_to_block: "Masukkan alamat email yang ingin diblokir...",
  am: "AM",
  pm: "PM",
  twitter: "Twitter",
  verifying: "Memverifikasi...",
  continue: "Lanjutkan",
  processing: "Memproses...",
  action_cannot_be_undone: "Tindakan ini tidak dapat dibatalkan.",
  discard: "Buang",
  discard_new_contact_message:
    "Kontak yang mulai Anda buat belum disimpan. Jika sekarang Anda membuka kontak lain, kontak ini akan hilang.",
  discard_changes_title: "Buang perubahan?",
  discard_changes_message:
    "Perubahan Anda belum disimpan. Jika Anda menutup sekarang, perubahan tersebut akan hilang.",
  select_placeholder: "Pilih...",
  processing_count: "Memproses {{completed}} dari {{total}}...",
  scanning_mailbox: "Memindai kotak surat...",
  marking_as_read_count:
    "Menandai {{completed}} dari {{total}} sebagai telah dibaca...",
  add_to_contacts: "Tambahkan ke kontak",
  work: "Kantor",
  personal: "Pribadi",
  family: "Keluarga",
  other: "Lainnya",
  basic: "Dasar",
  details: "Detail",
  address: "Alamat",
  social: "Sosial",
  photo: "Foto",
  files: "File",
  fields: "Bidang",
  first_name: "Nama depan",
  last_name: "Nama belakang",
  email: "Email",
  job_title: "Jabatan",
  postal_code: "Kode pos",
  state_province: "Provinsi",
  website: "Situs web",
  first_name_placeholder: "Budi",
  last_name_placeholder: "Santoso",
  middle_name: "Nama tengah",
  title: "Sapaan",
  name_suffix: "Akhiran nama",
  phonetic_first_name: "Pelafalan nama depan",
  phonetic_middle_name: "Pelafalan nama tengah",
  phonetic_last_name: "Pelafalan nama belakang",
  nickname: "Nama panggilan",
  role: "Peran",
  department: "Departemen",
  comment: "Komentar",
  pronouns: "Kata ganti",
  dates: "Tanggal",
  related_people: "Orang terkait",
  related_person: "Orang terkait",
  event: "Acara",
  instant_messenger: "Pesan instan",
  social_networks: "Jejaring sosial",
  websites: "Situs web",
  instant_messengers: "Aplikasi pesan instan",
  add_more: "Tambahkan lagi",
  hide: "Sembunyikan",
  username: "Nama pengguna",
  identity: "Identitas",
  communication: "Komunikasi",
  web_security: "Web dan keamanan",
  type_home: "Rumah",
  type_work: "Kantor",
  type_other: "Lainnya",
  type_personal: "Pribadi",
  type_custom: "Kustom",
  custom_label: "Label",
  share_as_text: "Bagikan sebagai teks",
  share_as_vcard: "Bagikan sebagai vCard",
  importing_progress: "Mengimpor {{current}} dari {{total}}",
  entry_type: "Jenis entri",
  add_address: "Tambahkan alamat",
  type_mobile: "Seluler",
  type_fax: "Faks",
  type_pager: "Pager",
  type_anniversary: "Hari jadi",
  type_graduation: "Kelulusan",
  type_wedding: "Pernikahan",
  type_assistant: "Asisten",
  type_manager: "Manajer",
  type_spouse: "Pasangan",
  type_partner: "Pasangan",
  type_child: "Anak",
  type_parent: "Orang tua",
  type_sibling: "Saudara kandung",
  type_friend: "Teman",
  type_relative: "Kerabat",
  type_mother: "Ibu",
  type_father: "Ayah",
  type_brother: "Saudara laki-laki",
  type_sister: "Saudara perempuan",
  relations: "Hubungan",
  add_relation: "Tambahkan hubungan",
  remove_relation: "Hapus hubungan",
  relation_type: "Jenis hubungan",
  social_link_placeholder: "Tautan atau nama pengguna",
  type_twitter: "X (Twitter)",
  type_linkedin: "LinkedIn",
  type_github: "GitHub",
  type_instagram: "Instagram",
  type_facebook: "Facebook",
  type_mastodon: "Mastodon",
  type_bluesky: "Bluesky",
  type_private: "Pribadi",
  type_blog: "Blog",
  type_signal: "Signal",
  type_matrix: "Matrix",
  type_telegram: "Telegram",
  type_whatsapp: "WhatsApp",
  type_xmpp: "XMPP",
  email_placeholder: "email@example.com",
  phone_placeholder: "+62 812 3456 7890",
  company_placeholder: "Contoh PT",
  job_title_placeholder: "Insinyur perangkat lunak",
  notes_placeholder: "Tambahkan catatan tentang kontak ini...",
  address_placeholder: "Jl. Merdeka No. 123",
  city_placeholder: "Jakarta",
  state_placeholder: "DKI Jakarta",
  postal_code_placeholder: "10110",
  country_placeholder: "Indonesia",
  website_placeholder: "https://example.com",
  delete_contact_confirmation:
    "Hapus {{name}}? Tindakan ini tidak dapat dibatalkan.",
  delete_contacts_confirmation:
    "Hapus {{count}} kontak? Tindakan ini tidak dapat dibatalkan.",
  add_new_field_type: "Tambahkan jenis bidang baru",
  field_name_placeholder: "Nama bidang...",
  skip: "Lewati",
  password_strength_weak: "Lemah",
  password_strength_fair: "Sedang",
  password_strength_strong: "Kuat",
  password_strength_very_secure: "Sangat kuat",
  password_strength_very_secure_tip:
    "Your password is long and unique enough to resist guessing.",
  selected: "dipilih",
  are_you_sure: "Anda yakin?",
  go_back: "Kembali",
  continue_anyway: "Tetap lanjutkan",
  set_as_default: "Jadikan default",
  billing_alert_body:
    "Pembayaran Anda tidak berhasil diproses. Akses Anda akan segera dibatasi.",
  billing_alert_body_days:
    "Pembayaran Anda tidak berhasil diproses. Akses Anda akan dibatasi dalam {{days}} hari.",
  billing_alert_action: "Bayar",
  billing_confirm_body:
    "Bank Anda meminta Anda menyetujui pembayaran berikutnya. Setujui agar paket Anda tetap aktif.",
  billing_confirm_action: "Setujui pembayaran",
  dismiss: "Tutup",
  web_sandbox_off_title: "Konten web berjalan tanpa sandbox sistem",
  web_sandbox_off_body:
    "Di komputer ini, Aster Mail tidak dapat menjalankan sandbox bubblewrap, sehingga konten web berjalan tanpa sandbox tersebut. Untuk mengaktifkannya kembali, instal paket bubblewrap dan izinkan namespace pengguna tanpa hak istimewa, lalu mulai ulang Aster Mail.",
  load_content: "Muat",
  open_link: "Buka tautan",
  zoom_in: "Perbesar",
  zoom_out: "Perkecil",
  zoom_to_fit: "Sesuaikan dengan layar",
  no_icon: "Tanpa ikon",
  icon_group_essentials: "Dasar",
  icon_group_mail: "Email",
  icon_group_money: "Keuangan",
  icon_group_work: "Pekerjaan",
  icon_group_school: "Pendidikan",
  color_red: "Merah",
  color_orange: "Jingga",
  color_amber: "Kuning keemasan",
  color_yellow: "Kuning",
  color_lime: "Hijau limau",
  color_green: "Hijau",
  color_emerald: "Hijau zamrud",
  color_teal: "Hijau kebiruan",
  color_cyan: "Sian",
  color_sky: "Biru langit",
  color_blue: "Biru",
  color_indigo: "Nila",
  color_violet: "Ungu",
  color_purple: "Ungu",
  color_fuchsia: "Fuksia",
  color_pink: "Merah muda",
  color_rose: "Merah mawar",
  color_custom: "Warna kustom",
  color_brightness: "Kecerahan",
  color_hex: "Kode warna heksadesimal",
  color_hex_invalid: "Masukkan kode warna heksadesimal seperti #3b82f6",
  tag_icon_tag: "Tag",
  tag_icon_folder: "Folder",
  tag_icon_star: "Bintang",
  tag_icon_bookmark: "Penanda",
  tag_icon_flag: "Bendera",
  tag_icon_check: "Centang",
  tag_icon_bell: "Lonceng",
  tag_icon_heart: "Hati",
  tag_icon_sparkles: "Kilau",
  tag_icon_fire: "Api",
  tag_icon_bolt: "Petir",
  tag_icon_clock: "Jam",
  tag_icon_info: "Info",
  tag_icon_warning: "Peringatan",
  tag_icon_envelope: "Amplop",
  tag_icon_at: "Tanda @",
  tag_icon_chat: "Obrolan",
  tag_icon_send: "Kirim",
  tag_icon_draft: "Draf",
  tag_icon_document: "Dokumen",
  tag_icon_archive: "Arsip",
  tag_icon_trash: "Sampah",
  tag_icon_shield: "Perisai",
  tag_icon_lock: "Kunci",
  tag_icon_eye_slash: "Tersembunyi",
  tag_icon_currency: "Mata uang",
  tag_icon_money: "Uang",
  tag_icon_bank: "Bank",
  tag_icon_card: "Kartu",
  tag_icon_wallet: "Dompet",
  tag_icon_receipt: "Struk",
  tag_icon_chart: "Grafik",
  tag_icon_cart: "Keranjang",
  tag_icon_gift: "Hadiah",
  tag_icon_ticket: "Tiket",
  tag_icon_crypto: "Kripto",
  tag_icon_briefcase: "Tas kerja",
  tag_icon_building: "Gedung",
  tag_icon_user: "Orang",
  tag_icon_users: "Orang-orang",
  tag_icon_calendar: "Kalender",
  tag_icon_clipboard: "Papan klip",
  tag_icon_presentation: "Presentasi",
  tag_icon_trophy: "Trofi",
  tag_icon_code: "Kode",
  tag_icon_key: "Kunci",
  tag_icon_link: "Tautan",
  tag_icon_graduation: "Topi wisuda",
  tag_icon_book: "Buku",
  tag_icon_pencil: "Pensil",
  tag_icon_calculator: "Kalkulator",
  tag_icon_beaker: "Gelas kimia",
  tag_icon_language: "Bahasa",
  pronouns_placeholder: "dia, ia",
  tag_icon_package: "Paket",
  tag_icon_home: "Beranda",
  tag_icon_truck: "Truk",
  tag_icon_map_pin: "Pin peta",
  tag_icon_camera: "Kamera",
  tag_icon_music: "Musik",
  tag_icon_cloud: "Awan",
  tag_icon_sun: "Matahari",
  tag_icon_moon: "Bulan",
  tag_icon_globe: "Bola dunia",
  tag_icon_phone: "Telepon",
  tag_icon_news: "Berita",
  tag_icon_bulb: "Bola lampu",
  tag_icon_tools: "Peralatan",
  tag_icon_ban: "Diblokir",
  icon_group_everyday: "Sehari-hari",
  random: "Acak",
  custom: "Kustom",
  standard: "Standar",
  host: "Host",
  value: "Nilai",
  priority: "Prioritas",
  instructions: "Petunjuk",
  tip: "Tips",
  step_x_of_y: "Langkah {{current}} dari {{total}}",
  not_detected: "Tidak terdeteksi",
  navigate: "Navigasi",
  commands_count: "{{count}} perintah",
  commands_count_one: "{{count}} perintah",
  no_commands_found: "Tidak ada perintah yang ditemukan",
  type_command_or_search: "Ketik perintah atau lakukan pencarian...",
  failed_to_load_emails:
    "Kotak masuk Anda tidak dapat dimuat. Tarik untuk menyegarkan atau coba lagi. Email Anda di server tetap aman.",
  no_emails_match_criteria: "Tidak ada email yang sesuai dengan kriteria ini",
  failed_to_update_emails:
    "Perubahan ini tidak tersimpan. Coba lagi. Emailnya sendiri tidak berubah.",
  failed_to_archive_emails:
    "Pengarsipan belum selesai. Coba lagi. Email masih ada di kotak masuk.",
  failed_to_unarchive_emails:
    "Pemindahan ke kotak masuk belum selesai. Coba lagi. Email masih diarsipkan.",
  keyboard_shortcut_label: "Pintasan keyboard: {shortcut}",
  something_went_wrong_try_again: "Terjadi kesalahan. Coba lagi sebentar lagi.",
  something_went_wrong: "Terjadi kesalahan.",
  unexpected_error_refresh:
    "Terjadi kesalahan. Segarkan halaman untuk melanjutkan.",
  unsupported_browser: "Browser tidak didukung.",
  unsupported_browser_detail: "Coba gunakan browser lain.",
  try_again: "Coba lagi",
  view_status: "Lihat status",
  error_details: "Detail kesalahan",
  unable_to_display_email: "Email ini tidak dapat ditampilkan saat ini.",
  email_render_error:
    "Email ini tidak dapat ditampilkan di perangkat ini. Coba buka lagi atau lihat sumber mentahnya. Kotak masuk Anda tidak terpengaruh.",
  unable_to_load_composer: "Jendela penulisan email tidak dapat dimuat.",
  composer_load_error:
    "Jendela penulisan email tidak dapat dimuat. Tutup jendela ini dan buka kembali. Draf Anda sudah disimpan.",
  enter_field_value: "Masukkan {{field}}...",
  no_matching_labels: "Tidak ada label yang cocok",
  and: "dan",
  emails_marked_as_read: "{{count}} email ditandai telah dibaca",
  emails_archived: "{{count}} email diarsipkan",
  emails_moved_to_trash: "{{count}} email dipindahkan ke Sampah",
  emails_starred: "{{count}} email diberi bintang",
  emails_unstarred: "{{count}} email dihapus bintangnya",
  emails_permanently_deleted: "{{count}} email dihapus secara permanen",
  drafts_deleted: "{{count}} draf dihapus secara permanen",
  spam_emails_moved_to_trash: "{{count}} email spam dipindahkan ke Sampah",
  trash_already_empty: "Sampah sudah kosong",
  remaining: "tersisa",
  creating: "Membuat...",
  adding: "Menambahkan...",
  checking: "Memeriksa...",
  host_name: "Nama host",
  dns_required: "Wajib",
  dns_recommended: "Disarankan",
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
    "Ini akan menggantikan semua data MX yang sudah ada. Hapus data MX dari penyedia email lama Anda, atau email baru tidak akan sampai ke Aster.",
  dns_caveat_spf_single_record_other_senders:
    "Domain Anda hanya boleh memiliki satu catatan TXT yang diawali v=spf1. Jika sudah ada, tambahkan {{include}} ke catatan tersebut, jangan membuat catatan kedua.",
  dns_caveat_dmarc_add_after_spf_dkim:
    "Tambahkan ini terakhir, setelah SPF dan DKIM sama-sama terverifikasi. Jika diterbitkan terlalu awal, email Anda sendiri dapat masuk ke spam.",
  dns_caveat_dkim_long_value:
    "Nilai ini lebih panjang dari 255 karakter. Beberapa penyedia DNS, seperti Shopify, tidak menerima nilai sepanjang ini. Jika ditolak, gunakan kunci yang lebih pendek.",
  dkim_short_key_button: "Gunakan kunci yang lebih pendek",
  dkim_short_key_confirm:
    "Aster akan mengganti kunci DKIM domain ini dengan kunci 1024-bit yang muat dalam 255 karakter. Nama dan nilai data DNS akan berubah, jadi tambahkan data baru di penyedia DNS Anda dan hapus data lama.",
  dkim_short_key_confirm_button: "Ganti kunci",
  dkim_short_key_working: "Mengganti kunci",
  dkim_short_key_done:
    "Kunci DKIM baru dibuat. Tambahkan data baru di penyedia DNS Anda.",
  dkim_short_key_done_auto:
    "Kunci DKIM baru dibuat dan dipublikasikan ke DNS Anda.",
  dkim_short_key_wait: "Tunggu beberapa detik, lalu coba lagi.",
  dns_host_leave_blank: "Biarkan kosong",
  dns_host_provider_hint:
    "{{provider}} menggunakan format ini untuk kolom host. Salin persis seperti yang ditampilkan.",
  dns_host_zone_hint:
    "Nama host ini bersifat relatif terhadap {{zone}}, yaitu domain tempat Anda mengelola data DNS.",
  dns_full_record_name: "Nama data lengkap",
  dns_propagation_note:
    "Perubahan DNS dapat memerlukan waktu hingga 48 jam untuk tersebar.",
  post: "Posting",
  link_copied: "Tautan disalin ke papan klip",
  invite_sent: "Undangan terkirim",
  sent_copy_missing: "Email terkirim, tetapi salinannya tidak dapat disimpan ke folder Terkirim.",
  email_sent: "Email terkirim.",
  undo_send_already_sent: "Gagal membatalkan pengiriman. Email sudah terkirim.",
  undo_send_failed: "Gagal membatalkan pengiriman. Coba lagi.",
  draft_saved_as_copy:
    "Draf ini diubah di tempat lain, jadi teks Anda disimpan sebagai draf baru.",
  draft_held_for_account:
    "Draf ini milik akun lain. Beralih kembali ke akun tersebut untuk menyimpannya.",
  undo_send_other_account:
    "Untuk membatalkan pesan ini, beralih kembali ke akun yang mengirimnya.",
  scheduled_edit_other_account:
    "Untuk mengedit pesan terjadwal ini, beralih kembali ke akun yang menjadwalkannya.",
  undo_send_held_for_account:
    "Pesan tidak terkirim. Pesan akan terbuka lagi saat Anda beralih kembali ke akun yang menulisnya.",
  send_now_other_account:
    "Untuk mengirim pesan ini sekarang, beralih kembali ke akun yang menulisnya.",
  draft_account_unknown:
    "Aster tidak dapat mengetahui akun pemilik draf ini, jadi draf tidak disimpan. Salin pesan Anda sebelum menutupnya.",
  send_reopened_on_switch:
    "Pesan Anda tidak terkirim karena Anda beralih akun. Pesan dibuka kembali agar Anda dapat meninjau dan mengirimnya.",
  send_lost_on_switch:
    "Pesan yang sedang Anda kirim dibatalkan saat Anda beralih akun, dan Aster tidak dapat membukanya kembali.",
  undo_send_opens_in_mailbox:
    "Pesan Anda tidak terkirim. Aster akan membukanya lagi secepat mungkin.",
  send_kept_as_draft:
    "Pesan Anda tidak terkirim karena akun Anda masih beralih. Pesan tetap terbuka sebagai draf, sehingga Anda dapat mengirimnya sebentar lagi.",
  held_send_attachments_missing:
    "Pesan Anda terbuka kembali, tetapi lampirannya tidak dapat disimpan. Tambahkan lagi sebelum Anda mengirimnya.",
  undo_send_account_unknown:
    "Pesan Anda tidak terkirim. Aster tidak dapat mengetahui akun pemiliknya, jadi pesan tidak dapat dibuka kembali.",
  undo_send_failed_offline:
    "Gagal membatalkan pengiriman. Periksa koneksi Anda.",
  undo_send_too_late:
    "Pesan ini sudah dikirim dan tidak dapat ditarik kembali.",
  email_sent_successfully: "Email berhasil dikirim",
  scheduled_email_cancelled: "Pengiriman email terjadwal dibatalkan",
  scheduled_cancel_draft_failed:
    "Draf tidak dapat disimpan, jadi email ini masih terjadwal. Coba lagi.",
  scheduled_discard_warning:
    "Draf email ini tidak dapat disimpan. Jika Anda membatalkannya tanpa menyimpan, teksnya tidak dapat dipulihkan.",
  scheduled_cancel_without_saving: "Batalkan tanpa menyimpan",
  scheduled_cancel_failed:
    "Pengiriman email terjadwal ini tidak dibatalkan. Coba lagi.",
  scheduled_cancel_partial:
    "Beberapa pengiriman email terjadwal tidak berhasil dibatalkan. Coba lagi.",
  email_snoozed: "Email ditunda",
  email_unsnoozed: "Penundaan email dibatalkan",
  failed_to_snooze:
    "Email ini tidak berhasil ditunda. Coba lagi. Email masih ada di kotak masuk.",
  failed_to_unsnooze:
    "Email ini tidak berhasil dikembalikan ke kotak masuk. Coba lagi.",
  conversation_moved_to_trash: "Percakapan dipindahkan ke Sampah",
  conversation_archived: "Percakapan diarsipkan",
  conversation_marked_as_spam: "Percakapan ditandai sebagai spam",
  failed_to_mark_as_spam:
    "Email ini tidak berhasil dipindahkan ke spam. Coba lagi.",
  failed_to_snooze_conversations:
    "Percakapan ini tidak berhasil ditunda. Coba lagi.",
  marked_as_read_toast: "Ditandai telah dibaca",
  marked_as_unread_toast: "Ditandai belum dibaca",
  email_permanently_deleted: "Email dihapus secara permanen",
  pinned_toast: "Disematkan",
  unpinned_toast: "Sematan dilepas",
  starred_toast: "Diberi bintang",
  unstarred_toast: "Bintang dihapus",
  restored_from_trash: "Dipulihkan dari Sampah",
  marked_as_not_spam: "Ditandai bukan spam",
  moved_to_inbox_toast: "Dipindahkan ke kotak masuk",
  copied_successfully: "Berhasil disalin",
  unlock: "Buka kunci",
  regenerate: "Buat ulang",
  recipient: "Penerima",
  sending_soon: "Segera dikirim...",
  in_x_minutes: "Dalam {{count}} menit",
  never: "Tidak pernah",
  just_now: "Baru saja",
  today: "Hari ini",
  yesterday: "Kemarin",
  today_at_time: "Hari ini pukul {{time}}",
  yesterday_at_time: "Kemarin pukul {{time}}",
  tomorrow_at_time: "Besok pukul {{time}}",
  date_at_time: "{{date}} pukul {{time}}",
  in_parentheses: "({{text}})",
  snooze_expired: "Penundaan email ini telah berakhir.",
  minutes_remaining: "{{count}} menit tersisa",
  hours_remaining: "{{count}} jam tersisa",
  days_remaining: "{{count}} hari tersisa",
  weeks_remaining: "{{count}} minggu tersisa",
  minutes_ago_short: "{{count}} m lalu",
  hours_ago_short: "{{count}} j lalu",
  days_ago_short: "{{count}} h lalu",
  weeks_ago_short: "{{count}} mg lalu",
  months_ago_short: "{{count}} bln lalu",
  years_ago_short: "{{count}} thn lalu",
  x_days_ago: "{{count}} hari yang lalu",
  minutes_ago_long: "{{count}} menit yang lalu",
  hours_ago_long: "{{count}} jam yang lalu",
  days_ago_long: "{{count}} hari yang lalu",
  weeks_ago_long: "{{count}} minggu yang lalu",
  months_ago_long: "{{count}} bulan yang lalu",
  active: "Aktif",
  paused: "Dijeda",
  unnamed_contact: "Kontak tanpa nama",
  unnamed: "Tanpa nama",
  same_email: "Email sama",
  same_phone: "Nomor telepon sama",
  unknown: "Tidak diketahui",
  text_type: "Teks",
  date_type: "Tanggal",
  number_type: "Angka",
  phone_type: "Telepon",
  email_type: "Email",
  failed_to_fetch_contacts:
    "Kontak Anda tidak dapat dimuat. Coba lagi. Kontak yang tersimpan tetap aman.",
  failed_to_delete_contact: "Kontak ini tidak berhasil dihapus. Coba lagi.",
  contact_deleted: "Kontak dihapus",
  contact_saved: "Kontak disimpan",
  contact_created: "Kontak dibuat",
  failed_to_create_contact: "Kontak ini tidak tersimpan. Coba lagi.",
  failed_to_save_contact:
    "Perubahan pada kontak ini tidak tersimpan. Coba lagi. Versi sebelumnya masih tersedia.",
  failed_to_delete_contacts: "Kontak ini tidak berhasil dihapus. Coba lagi.",
  failed_to_update_favorites:
    "Daftar favorit Anda tidak diperbarui. Coba lagi.",
  failed_to_read_file: "File ini tidak dapat dibaca. Coba file lain.",
  import_failed:
    "Impor belum selesai. Coba lagi. Data yang sudah ada tidak berubah.",
  scan_failed: "Pemindaian belum selesai. Coba lagi.",
  failed_to_load_custom_fields:
    "Bidang kustom ini tidak dapat dimuat. Coba lagi.",
  failed_to_create_field: "Bidang kustom ini tidak tersimpan. Coba lagi.",
  delete_custom_field_title: "Hapus bidang kustom?",
  delete_custom_field_message:
    "Menghapus bidang ini juga akan menghapus nilainya dari semua kontak. Tindakan ini tidak dapat dibatalkan.",
  failed_to_delete_field:
    "Bidang kustom ini tidak berhasil dihapus. Coba lagi.",
  failed_to_save_value:
    "Perubahan Anda tidak tersimpan. Coba lagi. Nilai sebelumnya masih tersedia.",
  never_synced: "Belum pernah disinkronkan",
  last_sync_successful: "Sinkronisasi terakhir berhasil",
  last_sync_failed:
    "Sinkronisasi terakhir belum selesai. Aster akan mencoba lagi secara otomatis.",
  failed_to_forward:
    "Email terusan tidak terkirim. Coba lagi. Draf Anda sudah disimpan.",
  failed_to_schedule:
    "Jadwal tidak tersimpan. Coba lagi. Draf Anda tetap aman.",
  sync_failed:
    "Sinkronisasi belum selesai. Aster akan mencoba lagi secara otomatis. Email di kedua sisi tetap aman.",
  clearing: "Mengosongkan...",
  clear: "Bersihkan",
  clear_all: "Bersihkan semua",
  loading_more: "Memuat lainnya...",
  verify: "Verifikasi",
  add_domain: "Tambahkan domain",
  removed_from_folder: "Dihapus dari {{folder}}",
  moved_to_folder: "Dipindahkan ke {{folder}}",
  removed_label: "Label {{label}} dihapus",
  added_label: "Label {{label}} ditambahkan",
  spam_emails_permanently_deleted:
    "{{count}} email spam dihapus secara permanen",
  trash_emptied: "Sampah dikosongkan",
  trash_empty_failed:
    "Sampah tidak dapat dikosongkan. Coba lagi sebentar lagi. Tidak ada yang dihapus.",
  spam_empty_failed:
    "Folder Spam tidak dapat dikosongkan. Coba lagi sebentar lagi. Tidak ada yang dihapus.",
  conversations_marked_as_spam_bulk:
    "{{count}} percakapan ditandai sebagai spam",
  conversations_restored_bulk: "{{count}} percakapan dipulihkan",
  failed_to_restore_conversations:
    "Percakapan ini tidak berhasil dipulihkan. Coba lagi.",
  conversations_snoozed_bulk: "{{count}} percakapan ditunda",
  conversations_marked_as_read_bulk:
    "{{count}} percakapan ditandai telah dibaca",
  conversations_marked_as_unread_bulk:
    "{{count}} percakapan ditandai belum dibaca",
  conversations_starred_bulk: "{{count}} percakapan diberi bintang",
  conversations_unstarred_bulk: "{{count}} percakapan dihapus bintangnya",
  conversations_moved_to_inbox_bulk:
    "{{count}} percakapan dipindahkan ke kotak masuk",
  conversations_marked_as_not_spam_bulk:
    "{{count}} percakapan ditandai bukan spam",
  bulk_action_partially_applied:
    "{{count}} dari {{total}} percakapan diperbarui. Sisanya tidak diubah.",
  bulk_action_truncated:
    "Proses ini mencakup {{count}} pesan pertama. Jalankan lagi untuk memproses sisanya.",
  bulk_action_continues_in_background:
    "Pesan yang tersisa masih diperbarui di latar belakang.",
  select_none: "Tidak ada",
  select_read: "Telah dibaca",
  select_unread: "Belum dibaca",
  select_starred: "Berbintang",
  select_unstarred: "Tanpa bintang",
  select_label: "Pilih",
  simple_toolbar: "Sederhana",
  advanced_toolbar: "Lanjutan",
  switch_to_simple: "Beralih ke mode sederhana",
  switch_to_advanced: "Beralih ke mode lanjutan",
  star_selected: "Beri bintang",
  all_short: "Semua",
  conversations_removed_from_folder:
    "{{count}} percakapan dihapus dari {{folder}}",
  conversations_moved_to_folder:
    "{{count}} percakapan dipindahkan ke {{folder}}",
  conversations_removed_label: "{{count}} percakapan: label {{label}} dihapus",
  conversations_added_label:
    "{{count}} percakapan: label {{label}} ditambahkan",
  already_in_folder: "Sudah ada di {{folder}}",
  cannot_move_from_view:
    "Anda tidak dapat memindahkan pesan dari tampilan ini.",
  already_has_label: "Sudah memiliki label {{label}}",
  contact_details: "Detail kontak",
  history: "Riwayat",
  all_mail: "Semua email",
  import_contacts: "Impor kontak",
  import_contacts_short: "Impor",
  import_choose_file_desc:
    "Pilih file untuk mengimpor kontak. Format yang didukung: vCard (.vcf) dan CSV.",
  click_to_select_file: "Klik untuk memilih file",
  or_drag_and_drop: "atau seret dan lepas",
  map_csv_columns: "Petakan kolom CSV ke bidang kontak:",
  import_complete: "Impor selesai",
  contacts_imported_desc: "Kontak Anda telah diimpor",
  importing: "Mengimpor...",
  imported: "Diimpor",
  skipped: "Dilewati",
  failed: "Gagal",
  disable: "Nonaktifkan",
  sync: "Sinkronkan",
  unknown_time: "waktu tidak diketahui",
  relationship: "Hubungan",
  no_contact_selected: "Tidak ada kontak yang dipilih",
  select_contact_hint: "Pilih kontak dari daftar untuk melihat detailnya",
  export_all: "Ekspor semua",
  no_contacts: "Tidak ada kontak",
  failed_to_load_contacts: "Kontak tidak dapat dimuat.",
  mass_email_limited: "Hanya {{count}} alamat pertama yang ditambahkan.",
  add_contacts_hint: "Tambahkan kontak untuk memulai",
  add_contact: "Tambahkan kontak",
  file_too_large: "Ukuran file harus kurang dari {{size}}",
  delete_failed: "Item ini tidak berhasil dihapus. Coba lagi.",
  download_failed: "Unduhan ini belum selesai. Coba lagi.",
  download_complete: "Unduhan selesai",
  downloaded_file: "File {{file_name}} diunduh",
  open_file: "Buka",
  show_in_folder: "Tampilkan di folder",
  show_in_finder: "Tampilkan di Finder",
  download_open_failed:
    "File ini tidak dapat dibuka. Mungkin file sudah dipindahkan atau dihapus.",
  download_reveal_failed:
    "File ini tidak dapat ditampilkan. Mungkin file sudah dipindahkan atau dihapus.",
  attachment_locked:
    "Lampiran ini tidak dapat dibuka karena kunci enkripsinya tidak tersedia di perangkat ini.",
  attachment_content_mismatch:
    "Lampiran ini tidak cocok dengan pesan yang menyertainya, jadi lampiran tidak dibuka.",
  attach_public_key: "Lampirkan kunci publik",
  no_public_key_for_address: "Tidak ada kunci publik untuk alamat ini",
  public_key_not_attached:
    "Kunci publik Anda tidak tersedia untuk alamat ini, jadi tidak dilampirkan",
  scheduled_no_public_key: "Email terjadwal tidak menyertakan kunci publik Anda",
  scheduled_no_attachments:
    "Email terjadwal belum dapat menyertakan lampiran. Kirim sekarang atau hapus file agar dapat menjadwalkannya.",
  scheduled_connected_account:
    "Pengiriman terjadwal tidak tersedia untuk akun yang terhubung. Kirim pesan ini sekarang atau pilih alamat Aster.",
  connected_account_no_protection:
    "Akun yang terhubung tidak dapat mengirim email terenkripsi, dilindungi kata sandi, atau dengan masa kedaluwarsa. Untuk mengirim pesan ini, pilih alamat Aster atau nonaktifkan opsi tersebut.",
  scheduled_no_expiry:
    "Email terjadwal belum dapat menggunakan masa kedaluwarsa. Kirim sekarang atau hapus masa kedaluwarsa agar dapat menjadwalkannya.",
  scheduled_too_far_ahead:
    "Email hanya dapat dijadwalkan hingga 28 hari ke depan. Pilih waktu yang lebih awal.",
  scheduled_requires_encryption:
    "Enkripsi wajib sedang aktif, dan email terjadwal ke alamat di luar Aster tidak dienkripsi ujung ke ujung. Kirim pesan ini sekarang atau nonaktifkan enkripsi wajib di Pengaturan.",
  scheduled_no_pgp:
    "Email terjadwal ke alamat di luar Aster belum dapat menggunakan enkripsi PGP. Kirim pesan ini sekarang untuk mengenkripsinya.",
  expiry_no_pgp:
    "Email yang memiliki masa kedaluwarsa dan dikirim ke alamat di luar Aster tidak dapat menggunakan enkripsi PGP. Untuk mengenkripsi pesan ini dengan PGP, hapus masa kedaluwarsanya.",
  offline_password_protected_unavailable:
    "Anda tidak dapat mengantrekan email yang dilindungi kata sandi saat offline. Kirim pesan setelah koneksi tersambung kembali.",
  offline_settings_unavailable:
    "Pengaturan Anda tidak dapat dimuat, jadi pesan tidak dikirim. Coba lagi setelah koneksi tersambung kembali.",
  cannot_send_key_changed_offline:
    "Kunci enkripsi penerima berubah saat pesan ini menunggu untuk dikirim, sehingga pesan tidak dikirim.",
  cannot_send_outside_unconfirmed:
    "Alamat penerima sekarang berada di luar Aster, sehingga pesan ini tidak dikirim. Untuk mengirimnya tanpa enkripsi end-to-end, kirim lagi dan konfirmasi saat Aster bertanya.",
  failed_to_merge_contacts:
    "Penggabungan belum selesai. Coba lagi. Kontak asli Anda tidak berubah.",
  enter_valid_emails: "Masukkan alamat email yang valid",
  enter_contact_details: "Masukkan detail kontak",
  select_valid_image: "Pilih gambar JPEG, PNG, WebP, atau GIF",
  image_too_large:
    "Ukuran gambar ini melebihi batas 10 MB. Gunakan gambar yang lebih kecil atau sudah dikompresi.",
  failed_to_upload_photo: "Foto ini tidak berhasil diunggah. Coba lagi.",
  contact_photo: "Foto kontak",
  failed_to_delete_account: "Akun Anda tidak dapat dihapus. Coba lagi.",
  no_emails_older_than_30_days: "Tidak ada email yang lebih lama dari 30 hari",
  no_newsletters_found: "Tidak ditemukan buletin untuk diarsipkan",
  newsletters_archived: "{{count}} buletin diarsipkan",
  reported_as_phishing: "Dilaporkan sebagai phishing",
  pinned_to_top: "Disematkan di bagian atas",
  emails_snoozed_until: "{{count}} email ditunda hingga {{time}}",
  emails_from_senders_archived: "{{count}} email dari {{senders}} diarsipkan",
  emails_from_senders_deleted: "{{count}} email dari {{senders}} dihapus",
  emails_added_to_folder: "{{count}} email ditambahkan ke {{folder}}",
  failed_to_snooze_emails:
    "Email ini tidak berhasil ditunda. Coba lagi. Email masih ada di kotak masuk.",
  failed_to_copy: "Tidak ada yang disalin. Coba lagi.",
  error_copied_to_clipboard: "Kesalahan disalin ke papan klip",
  failed_to_update_contact:
    "Perubahan kontak Anda tidak tersimpan. Coba lagi. Versi sebelumnya masih tersedia.",
  failed_to_block_sender: "Pengirim ini tidak dapat diblokir. Coba lagi.",
  failed_to_rename_folder:
    "Folder ini tidak berhasil diubah namanya. Coba lagi. Folder dan email di dalamnya tidak berubah.",
  failed_to_change_folder_color: "Warna folder tidak diperbarui. Coba lagi.",
  failed_to_delete_folder:
    "Folder ini tidak berhasil dihapus. Coba lagi. Email di dalamnya tetap aman.",
  failed_to_move_folder: "Folder ini tidak berhasil dipindahkan. Coba lagi.",
  failed_to_update_folder_encryption:
    "Pengaturan kunci folder tidak berubah. Coba lagi. Kondisi folder tetap seperti semula.",
  failed_to_rename_label: "Label ini tidak berhasil diubah namanya. Coba lagi.",
  failed_to_change_label_color: "Warna label tidak diperbarui. Coba lagi.",
  failed_to_change_label_icon: "Ikon label tidak diperbarui. Coba lagi.",
  failed_to_delete_label:
    "Label ini tidak berhasil dihapus. Coba lagi. Email Anda tidak terpengaruh.",
  failed_to_create_label: "Label ini tidak tersimpan. Coba lagi.",
  failed_to_create_folder_error: "Folder ini tidak tersimpan. Coba lagi.",
  folder_plan_limit_reached:
    "Anda telah mencapai batas jumlah folder pada paket saat ini. Tingkatkan paket untuk membuat folder lainnya.",
  authenticate_to_send: "Lakukan autentikasi untuk mengirim email",
  send_authentication_failed:
    "Autentikasi belum selesai, sehingga email ini tidak terkirim.",
  failed_to_send_reply:
    "Balasan ini tidak terkirim. Coba lagi. Draf Anda sudah disimpan.",
  failed_to_delete_draft: "Draf ini tidak berhasil dihapus. Coba lagi.",
  failed_to_update_rule:
    "Aturan ini tidak tersimpan. Coba lagi. Versi sebelumnya masih aktif.",
  failed_to_send_verification:
    "Email verifikasi tidak dapat dikirim. Coba lagi sebentar lagi.",
  failed_to_load_email:
    "Email ini tidak dapat dimuat.",
  failed_to_decrypt_email:
    "Email ini tidak dapat dibuka di perangkat ini. Segarkan halaman. Jika masalah terus terjadi, keluar lalu masuk kembali.",
  failed_to_disable_2fa:
    "Autentikasi dua faktor tidak dapat dinonaktifkan. Coba lagi. Akun Anda tetap terlindungi.",
  removed_from_contacts: "Dihapus dari kontak",
  added_to_contacts: "Ditambahkan ke kontak",
  senders_emails_count: "{{senders}} ({{emails}})",
  no_read_emails_to_archive:
    "Tidak ada email yang sudah dibaca untuk diarsipkan",
  no_unread_emails: "Tidak ada email yang belum dibaca",
  email_copied: "Email disalin",
  message_id_copied: "ID pesan disalin",
  draft_deleted: "Draf dihapus secara permanen",
  no_recipients: "Tidak ada penerima",
  sync_complete: "Sinkronisasi selesai",
  sync_timeout:
    "Sinkronisasi memerlukan waktu lebih lama dari perkiraan dan mungkin masih berlangsung.",
  session_expired_login:
    "Sesi Anda telah berakhir. Masuk kembali untuk melanjutkan. Data dan draf Anda sudah disimpan di server.",
  session_expired_refresh:
    "Sesi Anda telah berakhir. Segarkan halaman untuk masuk kembali. Data Anda aman.",
  email_in_locked_folder:
    "Email ini berada di folder yang Anda kunci. Untuk membukanya, buka kunci folder tersebut.",
  no_vault_available:
    "Kunci privat Anda belum dimuat di perangkat ini. Untuk membukanya, masuk kembali. Kunci Anda di server tidak berubah.",
  offline_action_queued:
    "Anda sedang offline. Tindakan ini masuk antrean dan akan selesai setelah koneksi tersambung kembali.",
  failed_to_update: "Perubahan ini tidak tersimpan. Coba lagi.",
  search_failed_try_again: "Pencarian belum selesai. Coba lagi sebentar lagi.",
  search_load_failed_try_again:
    "Email Anda tidak dapat dimuat untuk pencarian. Coba lagi. Email Anda tetap aman.",
  failed_to_fetch_tags: "Label Anda tidak dapat dimuat. Coba lagi.",
  failed_to_fetch_folders: "Folder Anda tidak dapat dimuat. Coba lagi.",
  failed_to_unlock_folder:
    "Folder ini tidak dapat dibuka kuncinya. Periksa kata sandi dan coba lagi. Isi folder tetap aman.",
  failed_to_set_folder_password:
    "Kata sandi folder tidak tersimpan. Coba lagi. Isi folder tidak berubah.",
  failed_to_change_folder_password:
    "Kata sandi folder tidak berubah. Coba lagi. Kata sandi lama masih dapat digunakan.",
  failed_to_remove_folder_password:
    "Kata sandi folder tidak dapat dihapus. Coba lagi. Folder tetap terkunci.",
  incorrect_password: "Kata sandi salah. Coba lagi. Akun Anda tidak dikunci.",
  folder_no_password_protection:
    "Folder ini saat ini tidak dilindungi kata sandi, jadi tidak ada yang perlu diubah.",
  password_already_set:
    "Folder ini sudah memiliki kata sandi. Untuk memperbaruinya, gunakan Ubah kata sandi.",
  folder_must_be_unlocked:
    "Untuk mengubah pengaturan ini, buka kunci folder terlebih dahulu.",
  cannot_remove_vault_password:
    "Folder Vault selalu memerlukan kata sandinya sendiri, dan perlindungan ini tidak dapat dihapus.",
  failed_to_load_snoozed_emails:
    "Email yang ditunda tidak dapat dimuat. Coba lagi. Email tersebut tetap aman di server.",
  unexpected_error: "Terjadi kesalahan. Coba lagi.",
  failed_to_load_drafts:
    "Draf Anda tidak dapat dimuat. Coba lagi. Draf yang tersimpan tetap aman.",
  failed_to_load_scheduled_emails:
    "Email terjadwal Anda tidak dapat dimuat. Coba lagi. Email tersebut tetap dijadwalkan untuk dikirim.",
  value_too_long:
    "Nilai ini melebihi batas panjang. Gunakan nilai yang lebih singkat.",
  please_enter_valid_domain:
    "Domain ini tidak valid. Masukkan domain seperti example.com.",
  please_enter_valid_email:
    "Alamat email ini tidak valid. Masukkan alamat seperti nama@example.com.",
  email_local_part_too_long:
    "Bagian alamat sebelum tanda @ terlalu panjang. Gunakan alamat yang lebih singkat.",
  forwarding_rule_updated: "Aturan penerusan diperbarui",
  forwarding_rule_created: "Aturan penerusan dibuat",
  email_sent_via_external: "Email dikirim melalui akun eksternal.",
  encryption_keys_rotated: "Kunci enkripsi dirotasi",
  failed_to_retrieve_key:
    "Kunci Anda saat ini tidak dapat diambil dari server. Coba lagi.",
  sending: "Mengirim...",
  in_one_minute: "Dalam 1 menit",
  marketing: "Pemasaran",
  operation: "Operasi",
  folder_label: "Folder",
  please_enter_valid_url:
    "Alamat web ini tidak valid. Masukkan tautan lengkap seperti https://example.com.",
  contact_import_hint:
    "Nama perusahaan atau nomor telepon sudah cukup. Anda dapat meninjau setiap kontak sebelum mengimpor.",
  contact_import_auto: "Otomatis",
  contact_import_skips:
    "Detail kontak tidak ditemukan dalam entri berikut: {{records}}. Periksa pemetaan kolom atau tambahkan nama perusahaan atau nomor telepon.",
  csv_file_empty: "File CSV ini tidak berisi baris data. Coba file lain.",
  label_name_cannot_be_empty: "Masukkan nama untuk label ini.",
  folder_name_cannot_be_empty: "Masukkan nama untuk folder ini.",
  please_enter_password: "Masukkan kata sandi untuk melanjutkan.",
  rotation_failed:
    "Pembaruan kunci belum selesai. Periksa kata sandi Anda dan coba lagi. Kunci lama Anda masih berfungsi dan data Anda tetap aman.",
  delete_account_error:
    "Akun Anda tidak dapat dihapus. Coba lagi sebentar lagi. Jika masalah berlanjut, hubungi hello@astermail.org.",
  encryption_vault_not_available:
    "Kunci privat Anda terkunci di perangkat ini. Untuk membukanya, masuk kembali. Kunci Anda di server tidak berubah.",
  email_data_missing:
    "Konten email ini tidak dapat dimuat. Buka kembali dari kotak masuk. Kotak masuk Anda tidak berubah.",
  message_temporarily_unavailable:
    "Pesan ini untuk sementara tidak tersedia. Coba lagi sebentar lagi.",
  show_older_messages: "Tampilkan pesan lama",
  attachment_temporarily_unavailable:
    "Lampiran ini untuk sementara tidak tersedia. Coba lagi sebentar lagi.",
  unavailable_try_again: "Coba lagi",
  later: "Nanti",
  welcome_to_aster: "Selamat datang di Aster Mail",
  purchase_thank_you:
    "Terima kasih atas pembelian Anda. Langganan Anda kini aktif.",
  purchase_congrats_title: "Pembelian selesai",
  go_to_inbox: "Buka kotak masuk",
  view_billing_settings: "Lihat pengaturan penagihan",
  welcome_description:
    "Tur ini memerlukan waktu sekitar satu menit dan mencakup empat fitur untuk membantu Anda memulai.",
  organize_with_folders: "Atur email dengan folder",
  organize_folders_description:
    "Seret pesan ke folder untuk menyimpannya di sana, atau pilih beberapa pesan lalu pindahkan sekaligus. Untuk menambahkan folder, klik + di samping Folder.",
  customize_settings_description:
    "Di Pengaturan, Anda dapat menambahkan alias, menghubungkan domain khusus, dan mengaktifkan autentikasi dua faktor.",
  youre_ready: "Anda siap",
  youre_ready_description:
    "Email Anda disimpan dalam keadaan terenkripsi, dan hanya Anda yang memegang kuncinya. Tekan ? kapan saja untuk melihat semua pintasan keyboard.",
  skip_tour: "Lewati tur",
  get_started: "Mulai",
  step: "Langkah",
  protected_in_transit: "Dilindungi saat transit",
  recipient_key_outdated: "Kunci penerima sudah kedaluwarsa",
  recipient_key_outdated_desc:
    "Kunci yang dipublikasikan oleh penerima ini sudah kedaluwarsa atau tidak valid, sehingga pesan tidak dapat dienkripsi ujung ke ujung. Pesan hanya akan dilindungi selama transit.",
  encryption_available: "Enkripsi tersedia",
  encryption_available_desc:
    "Penerima ini memiliki kunci di server kunci publik yang tidak dapat diverifikasi oleh Aster. Untuk mengenkripsi pesan ini ujung ke ujung, klik ikon gembok.",
  click_to_encrypt: "Klik untuk mengenkripsi pesan ini ujung ke ujung",
  click_to_disable_encryption:
    "Terenkripsi - klik untuk menonaktifkan enkripsi pada pesan ini",
  encryption_on_click_to_turn_off:
    "Enkripsi aktif untuk pesan ini. Klik untuk menonaktifkannya.",
  encryption_status_unknown: "Status enkripsi tidak tersedia",
  encryption_status_unknown_desc:
    "Kunci penerima ini tidak dapat diperiksa. Coba lagi untuk mengetahui apakah pesan ini dapat dienkripsi ujung ke ujung.",
  end_to_end_encrypted_label: "Dienkripsi ujung ke ujung",
  encrypted_in_transit_stored:
    "Dienkripsi saat transit dan disimpan dalam keadaan terenkripsi.",
  encrypted_in_transit_from_aster:
    "Pesan ini berasal dari Aster, jadi Aster mengetahui isinya saat mengirimnya. Pesan ini dilindungi saat transit, tetapi tidak dienkripsi ujung ke ujung.",
  only_you_and_sender: "Hanya Anda dan pengirim yang dapat membacanya.",
  only_you_and_sender_details_from_server:
    "Hanya Anda dan pengirim yang dapat membaca pesan ini. Server menyediakan nama pengirim, penerima, dan tanggal, sehingga informasi tersebut tidak tercakup dalam enkripsi ujung ke ujung.",
  encrypted_to_you_unconfirmed_sender:
    "Pesan ini dienkripsi dengan kunci publik Anda. Identitas pengirim belum terverifikasi.",
  only_you_can_read_contacts:
    "Hanya Anda yang dapat membaca kontak Anda. Aster tidak dapat melihat data ini.",
  wkd_encrypted_description:
    "Dienkripsi dengan kunci publik penerima yang dipublikasikan.",
  message_end_to_end_encrypted: "Pesan ini dienkripsi ujung ke ujung.",
  files_end_to_end_encrypted: "File ini dienkripsi ujung ke ujung.",
  files_protected_in_transit:
    "File ini dilindungi dan dienkripsi selama transit.",
  changed_file_title: "File ini tidak cocok",
  changed_file_desc:
    "File ini tidak cocok dengan file yang dikirim bersama pesan ini, sehingga mungkin telah diganti. Jika Anda tidak mengenalinya, jangan buka.",
  file_unverified_desc:
    "Aster tidak dapat memastikan bahwa file ini tidak berubah sejak Anda mengimpornya.",
  files_outside_encrypted_label: "Tidak termasuk dalam pesan terenkripsi",
  files_outside_encrypted:
    "File ini tidak termasuk dalam pesan terenkripsi. Buka hanya jika Anda memercayai pengirimnya.",
  sender_verified: "Pengirim terverifikasi",
  sender_verified_desc:
    "Tanda tangan pada pesan ini cocok dengan kunci yang dipublikasikan oleh pengirim.",
  sender_invalid: "Tanda tangan pengirim tidak cocok",
  sender_invalid_desc:
    "Pesan ini ditandatangani, tetapi tanda tangannya tidak cocok dengan identitas yang dipublikasikan oleh pengirim. Pesan mungkin telah diubah atau dikirim oleh orang lain. Sebelum melakukan tindakan penting, konfirmasikan melalui saluran lain.",
  sender_invalid_short: "Tanda tangan tidak cocok",
  sender_no_keys: "Identitas pengirim tidak dapat diperiksa",
  sender_no_keys_desc:
    "Identitas pengirim tidak dapat dicari, sehingga Aster tidak dapat memastikan bahwa pesan ini benar-benar berasal darinya. Berhati-hatilah terhadap informasi sensitif di dalamnya.",
  sender_unsigned: "Pengirim tidak menandatangani email ini",
  sender_unsigned_desc:
    "Pesan ini tidak ditandatangani, sehingga Aster tidak dapat memastikan bahwa pesan berasal dari pengirim ini. Berhati-hatilah terhadap informasi sensitif di dalamnya.",
  sender_signed: "Ditandatangani",
  sender_signed_desc:
    "Pesan ini ditandatangani dengan kunci pengirim yang dipublikasikan. Aster tidak dapat memastikan bahwa tanda tangan mencakup subjek, nama pengirim, penerima, atau tanggal.",
  failed_to_send_email:
    "Email ini tidak terkirim. Coba lagi. Draf Anda sudah disimpan.",
  failed_to_send_external_email:
    "Email ini tidak terkirim melalui akun eksternal yang terhubung. Coba lagi. Draf Anda sudah disimpan.",
  external_account_token_missing:
    "Akun eksternal yang terhubung perlu dihubungkan kembali sebelum Anda dapat mengirim melalui akun tersebut. Untuk menghubungkannya kembali, buka Pengaturan > Akun terhubung.",
  failed_to_send_via_external:
    "Email tidak dapat dikirim melalui akun eksternal yang terhubung. Coba lagi. Draf Anda sudah disimpan.",
  offline_change_failed:
    "Perubahan yang Anda buat saat offline tidak dapat disimpan.",
  storage_key_saved_chats_pending:
    "Sebagian data chat tersimpan tidak dapat dipindahkan ke kunci baru Anda, sehingga Aster Mail masih menerima kunci lama Anda. Aster Mail terus mencoba.",
  storage_key_saved_items_pending:
    "Beberapa item tersimpan belum dapat diperbarui, sehingga kunci lama masih digunakan. Percobaan diulang setiap hari.",
  storage_key_update_pending:
    "Aster Mail tidak dapat menyelesaikan pembaruan kunci yang melindungi data tersimpan Anda. Perubahan Anda tetap tersimpan, dan Aster Mail akan terus mencoba di latar belakang.",
  offline_send_failed:
    "Email yang Anda tulis saat offline tidak dapat dikirim.",
  offline_send_in_drafts:
    "Email ke alamat di luar Aster tidak dapat memiliki masa kedaluwarsa sekaligus menggunakan enkripsi PGP. Email ini kembali ke Draf. Sebelum mengirimnya, periksa waktu kedaluwarsa dan pilihan enkripsinya.",
  offline_send_expired_in_drafts:
    "Waktu kedaluwarsa email ini telah lewat. Email ini kembali ke Draf. Sebelum mengirimnya, pilih waktu kedaluwarsa baru atau hapus.",
  offline_email_queued:
    "Anda sedang offline. Email ini akan dikirim setelah koneksi tersambung kembali.",
  failed_to_queue_offline:
    "Email ini tidak dapat dimasukkan ke antrean untuk dikirim nanti. Coba lagi. Draf Anda sudah disimpan.",
  password_needs_outside_recipients_only:
    "Perlindungan kata sandi hanya berfungsi jika semua penerima menggunakan penyedia email lain. Untuk menyertakan pengguna Aster, nonaktifkan perlindungan kata sandi atau kirim pesan terpisah kepada mereka.",
  post_quantum_unavailable_title: "Kirim tanpa enkripsi pascakuantum?",
  post_quantum_unavailable_message:
    "{{recipients}} belum memublikasikan kunci pascakuantum, sehingga pesan ini hanya dapat menggunakan enkripsi ujung ke ujung standar. Minta mereka membuka Aster atau memperbarui aplikasinya untuk mengaktifkan kembali perlindungan pascakuantum.",
  post_quantum_send_anyway: "Tetap kirim",
  key_trust_change_title: "Kunci enkripsi berubah",
  key_trust_change_message:
    "Kunci enkripsi untuk {{recipients}} berubah sejak terakhir kali diperiksa. Periksa sidik jari kunci yang baru dengan penerima melalui saluran lain sebelum mengirim.",
  key_trust_change_detail:
    "{{email}}: sebelumnya {{prior}}, sekarang {{current}}.",
  key_trust_unreadable_message:
    "Kunci enkripsi tersimpan untuk {{recipients}} tidak dapat dibaca di perangkat ini. Periksa sidik jari kunci saat ini dengan penerima melalui saluran lain sebelum mengirim.",
  key_trust_unreadable_detail: "{{email}}: sekarang {{current}}.",
  key_trust_own_message:
    "Kunci enkripsi untuk alamat Anda {{recipients}} telah berubah. Jika Anda tidak mengatur ulang kunci atau menyiapkan perangkat baru, jangan percayai kunci yang baru.",
  key_trust_change_confirm: "Percayai kunci baru",
  key_trust_missing_title: "Kunci enkripsi tidak ditemukan",
  key_trust_missing_message:
    "{{recipients}} memiliki kunci enkripsi yang tersimpan di perangkat ini, tetapi kini tidak ada kunci yang tersedia. Jika Anda melanjutkan, pesan ini akan dikirim tanpa enkripsi ujung ke ujung. Periksa dengan penerima melalui saluran lain sebelum mengirim.",
  key_trust_missing_detail: "{{email}}: sebelumnya {{prior}}.",
  key_trust_missing_unreadable_detail:
    "{{email}}: kunci tersimpan tidak dapat dibaca.",
  key_trust_missing_confirm: "Kirim tanpa enkripsi",
  key_trust_external_title: "Kirim tanpa enkripsi ujung ke ujung?",
  key_trust_external_message:
    "Perangkat ini memiliki catatan enkripsi ujung ke ujung untuk {{recipients}}, tetapi server kini melaporkan alamat di luar Aster. Jika Anda melanjutkan, pesan ini akan dikirim tanpa enkripsi ujung ke ujung, dan server dapat membacanya. Periksa dengan penerima melalui saluran lain sebelum mengirim.",
  key_trust_account_key_detail:
    "{{email}} kunci akun: sebelumnya {{prior}}, sekarang {{current}}.",
  key_trust_identity_key_detail:
    "{{email}} kunci identitas: sebelumnya {{prior}}, sekarang {{current}}.",
  key_trust_account_key_new_detail:
    "{{email}} kunci akun: sekarang {{current}}, belum pernah dikonfirmasi.",
  key_trust_identity_key_new_detail:
    "{{email}} kunci identitas: sekarang {{current}}, belum pernah dikonfirmasi.",
  key_trust_first_files_title: "Mengirim file untuk pertama kali",
  key_trust_first_files_message:
    "Anda belum pernah mengirim file ke {{recipients}} dari perangkat ini. Untuk memeriksa kunci enkripsinya terlebih dahulu, bandingkan sidik jari kunci dengan orang tersebut melalui cara lain. Anda juga dapat melanjutkan tanpa membandingkannya.",
    key_trust_earlier_contact_title: "Periksa kunci sebelum mengirim file",
    key_trust_earlier_contact_message:
      "Untuk memeriksa kunci enkripsi {{recipients}}, bandingkan sidik jari kunci dengan orang tersebut melalui cara lain. Anda juga dapat melanjutkan tanpa membandingkannya. Aster Mail mungkin menanyakan ini satu kali untuk kontak yang Anda miliki sebelum pembaruan ini.",
  key_trust_unconfirmed_title: "Kunci enkripsi belum dikonfirmasi",
  key_trust_unconfirmed_message:
    "Perangkat ini belum mengonfirmasi kunci enkripsi untuk {{recipients}}. Sebelum melanjutkan, bandingkan sidik jari kunci dengan orang tersebut melalui cara lain.",
  key_trust_unconfirmed_detail:
    "Sidik jari kunci saat ini untuk {{email}}: {{current}}.",
  key_trust_undated_detail:
    "Tanggal penandatanganan kunci baru untuk {{email}} tidak dapat dikonfirmasi, tetapi kunci yang Anda simpan sebelumnya memilikinya.",
  key_trust_account_only_detail:
    "{{email}} menggunakan enkripsi Aster dalam email yang Anda terima, tetapi sekarang hanya kunci akun yang dipublikasikan.",
  key_trust_unsigned_detail:
    "Kunci baru ini tidak dapat dikonfirmasi dengan kunci akun yang Anda simpan untuk {{email}}. Hal ini terjadi saat kontak mengatur ulang akunnya atau memperbarui kunci akunnya, tetapi mungkin juga orang lain yang menerbitkan kunci tersebut. Sebelum memercayainya, hubungi {{email}} dengan cara lain dan bandingkan kuncinya. Jika Anda memercayainya, pemeriksaan nomor keamanan sebelumnya tidak berlaku lagi.",
  key_trust_unconfirmed_confirm: "Percayai kunci",
  post_quantum_downgrade_title:
    "Kirim tanpa kunci pascakuantum yang diharapkan?",
  post_quantum_downgrade_message:
    "{{recipients}} memublikasikan kunci pascakuantum, tetapi Aster tidak menemukan satu pun yang dapat dikonfirmasi untuk pesan ini. Hal ini dapat disebabkan oleh masalah server atau manipulasi saat pencarian kunci. Untuk mempertahankan perlindungan pascakuantum, batalkan dan coba lagi nanti.",
  post_quantum_unverified_message:
    "Aster tidak dapat mengonfirmasi kunci pascakuantum untuk {{recipients}}, sehingga pesan ini hanya dapat menggunakan enkripsi ujung ke ujung standar. Coba lagi sebentar lagi, atau minta mereka membuka Aster untuk memublikasikan ulang kuncinya.",
  empty_body_error: "Tambahkan subjek atau teks pesan sebelum mengirim.",
  duplicate_send_blocked:
    "Pesan ini baru saja terkirim. Periksa folder Terkirim sebelum mengirimnya lagi.",
  subject_too_long:
    "Subjek Anda melebihi batas 998 karakter. Gunakan subjek yang lebih singkat.",
  failed_to_schedule_email:
    "Jadwal tidak tersimpan. Coba lagi. Draf Anda sudah disimpan.",
  failed_to_restore_draft:
    "Draf ini tidak dapat dipulihkan. Coba buka lagi. Draf Anda yang lain tidak terpengaruh.",
  failed_to_undo_spam:
    "Tindakan tidak dapat dibatalkan. Pindahkan kembali secara manual.",
  conversation_moved_to_trash_toast: "Percakapan dipindahkan ke Sampah",
  failed_to_undo_trash:
    "Tindakan tidak dapat dibatalkan. Pindahkan kembali secara manual.",
  message_archived: "Pesan diarsipkan",
  message_moved_to_trash: "Pesan dipindahkan ke Sampah",
  message_marked_as_spam: "Pesan ditandai sebagai spam",
  undo_failed: "Tindakan tidak dapat dibatalkan. Coba lagi.",
  action_undone: "Tindakan dibatalkan",
  expired: "Kedaluwarsa",
  expires_in: "Kedaluwarsa dalam ",
  report_phishing: "Laporkan phishing",
  suspicious: "Mencurigakan",
  dangerous: "Berbahaya",
  click_to_edit: "Klik untuk mengedit",
  write_your_message: "Tulis pesan Anda...",
  write_your_reply: "Tulis balasan Anda...",
  switch_to_rich_text: "Beralih ke teks berformat",
  switch_to_plain_text: "Beralih ke teks biasa",
  plain_text_label: "Teks biasa",
  font_size_label: "Ukuran font",
  font_family_label: "Jenis huruf",
  font_family_default: "Font bawaan",
  font_family_monospace: "Monospace",
  table_insert: "Sisipkan tabel",
  table_options: "Opsi tabel",
  table_rows: "Baris",
  table_columns: "Kolom",
  table_show_borders: "Tampilkan batas",
  table_insert_row_above: "Sisipkan baris di atas",
  table_insert_row_below: "Sisipkan baris di bawah",
  table_insert_column_before: "Sisipkan kolom di sebelah kiri",
  table_insert_column_after: "Sisipkan kolom di sebelah kanan",
  table_delete_row: "Hapus baris",
  table_delete_column: "Hapus kolom",
  table_delete: "Hapus tabel",
  table_add_row: "Tambahkan baris",
  table_remove_row: "Hapus baris",
  table_add_column: "Tambahkan kolom",
  table_remove_column: "Hapus kolom",
  table_insert_confirm: "Sisipkan",
  enter_url_display_text: "Masukkan URL dan teks tampilan opsional",
  emoji: "Emoji",
  recipients: "Penerima",
  encrypted_attachment: "Lampiran terenkripsi",
  forward_attachments_changed:
    "Beberapa lampiran tidak cocok dengan file yang dikirim bersama pesan asli, sehingga tidak disertakan dalam pesan ini.",
  forward_attachments_locked:
    "Beberapa lampiran tidak disertakan dalam pesan ini karena kunci enkripsinya tidak tersedia.",
  forward_attachments_unavailable:
    "Beberapa lampiran tidak dapat ditambahkan ke pesan ini.",
  image: "Gambar",
  system_email_tip: "Ini email sistem dari Aster",
  chip_folder_tip: "Folder: {{folder}}",
  chip_label_tip: "Label: {{label}}",
  chip_domain_tip: "Dikirim ke alamat di {{domain}}",
  system: "Sistem",
  failed_to_permanently_delete: "Item ini tidak berhasil dihapus. Coba lagi.",
  failed_to_delete_emails: "Email ini tidak berhasil dihapus. Coba lagi.",
  failed_to_mark_as_read: "Email ini masih ditandai belum dibaca. Coba lagi.",
  failed_to_mark_as_unread: "Email ini masih ditandai telah dibaca. Coba lagi.",
  n_conversations_archived: "{{ count }} percakapan diarsipkan",
  n_conversations_archived_one: "{{count}} percakapan diarsipkan",
  n_conversations_archived_other: "{{count}} percakapan diarsipkan",
  n_conversations_moved_to_trash:
    "{{ count }} percakapan dipindahkan ke Sampah",
  n_conversations_moved_to_trash_one:
    "{{count}} percakapan dipindahkan ke Sampah",
  n_conversations_moved_to_trash_other:
    "{{count}} percakapan dipindahkan ke Sampah",
  n_conversations_marked_as_spam:
    "{{ count }} percakapan ditandai sebagai spam",
  n_conversations_marked_as_spam_one:
    "{{ count }} percakapan ditandai sebagai spam",
  external_only: "Hanya eksternal",
  all_accounts: "Semua akun",
  failed_to_rotate_keys:
    "Pembaruan kunci belum selesai. Coba lagi. Kunci lama Anda masih berfungsi dan data Anda tetap aman.",
  rotation_plan_required:
    "Paket Anda tidak menyertakan rotasi kunci kustom. Tingkatkan paket Anda untuk merotasi kunci.",
  rotation_keys_rejected:
    "Aster tidak dapat menerima kunci baru. Muat ulang aplikasi dan coba lagi.",
  rotation_server_unavailable:
    "Aster tidak dapat dijangkau. Periksa koneksi Anda dan coba lagi.",
  rotation_key_generation_failed:
    "Perangkat Anda tidak dapat membuat kunci baru. Tutup tab lain dan coba lagi.",
  rotation_identity_out_of_date:
    "Kunci identitas akun Anda sudah usang, sehingga penyegaran kunci tidak selesai. Perbarui aplikasi Aster di perangkat Anda dan coba lagi. Jika masih tidak berhasil, hubungi dukungan.",
  read: "Baca",
  or_conjunction: "atau",
  press_label: "Tekan",
  anywhere_to_open_shortcuts: "di mana saja untuk membuka jendela ini",
  showing_shortcuts_for: "Menampilkan pintasan untuk",
  emoji_smileys: "Wajah dan emosi",
  emoji_gestures: "Gestur",
  emoji_symbols: "Simbol",
  emoji_animals: "Hewan",
  emoji_food: "Makanan",
  emoji_travel: "Perjalanan",
  emoji_objects: "Objek",
  emoji_activities: "Aktivitas",
  emoji_flags: "Bendera",
  no_emojis_found: "Tidak ada emoji yang ditemukan",
  emoji_recent: "Baru digunakan",
  item_copied: "{{ label }} disalin",
  copied_item: "{{ label }} disalin",
  blocked_email: "{{ email }} diblokir",
  unblocked_email: "{{ email }} tidak diblokir",
  removed_from_allowlist: "{{ email }} dihapus dari daftar izin",
  added_to_allowlist: "{{ email }} ditambahkan ke daftar izin",
  no_content: "Tidak ada konten",
  unblocked_count_senders: "{{ count }} pengirim tidak diblokir",
  unblocked_count_senders_one: "{{ count }} pengirim tidak diblokir",
  removed_count_from_allowlist: "{{ count }} dihapus dari daftar izin",
  failed_to_add_label: "Label ini tidak berhasil ditambahkan. Coba lagi.",
  failed_to_remove_label: "Label ini tidak berhasil dihapus. Coba lagi.",
  failed_to_move_email:
    "Email ini tidak berhasil dipindahkan. Coba lagi. Email tetap aman di lokasi sebelumnya.",
  failed_to_add_labels: "Label ini tidak berhasil ditambahkan. Coba lagi.",
  failed_to_remove_labels: "Label ini tidak berhasil dihapus. Coba lagi.",
  failed_to_copy_to_clipboard:
    "Tidak ada yang disalin ke papan klip. Coba lagi.",
  add_note_placeholder: "Tambahkan catatan...",
  add_private_note_placeholder: "Tambahkan catatan pribadi...",
  search_anything: "Cari apa saja...",
  add_recipient: "Tambahkan penerima",
  enter_folder_name: "Masukkan nama folder",
  search_labels: "Cari label",
  enter_label_name: "Masukkan nama label",
  leaving_aster_mail: "Meninggalkan Aster Mail",
  link_dialog_title: "Buka tautan ini?",
  link_dialog_body: "Tautan ini membuka halaman web di luar Aster Mail.",
  link_dialog_lockdown_title: "Tautan tidak dapat dibuka dalam Mode Lockdown",
  link_dialog_lockdown_body:
    "Mode Lockdown menjaga agar tautan tetap tertutup sehingga situs tidak dapat melihat alamat IP Anda. Anda dapat menyalin alamatnya sebagai gantinya.",
  link_dialog_mail_title: "Buka aplikasi email Anda?",
  link_dialog_mail_body:
    "Tautan ini akan membuka pesan baru ke alamat tersebut di aplikasi email perangkat Anda.",
  link_dialog_blocked_title: "Tautan ini tidak dapat dibuka",
  link_dialog_blocked_body:
    "Aster Mail tidak membuka jenis tautan ini karena tautan tersebut dapat menjalankan kode atau menyamarkan tujuan akhirnya.",
  link_dialog_show_full: "Tampilkan alamat lengkap",
  link_dialog_copy: "Salin tautan",
  link_dialog_warnings_label: "Periksa sebelum membuka",
  link_dialog_warning_http:
    "Halaman web ini tidak menggunakan koneksi aman, sehingga orang lain di jaringan dapat melihat atau mengubah data yang Anda kirim.",
  link_dialog_warning_lookalike:
    "Alamat ini juga dapat ditampilkan sebagai {{host}}. Alamat ini mencampur huruf dari alfabet yang berbeda, sehingga dapat terlihat seperti situs web lain.",
  link_dialog_warning_mismatch:
    "Teks tautan menampilkan {{shown}}, tetapi tautan akan membuka {{site}}.",
  link_dialog_warning_ip:
    "Tautan ini menggunakan alamat numerik, bukan nama situs web, sehingga lebih sulit mengetahui siapa yang mengelola halaman tersebut.",
  link_dialog_full_address: "Alamat lengkap",
  unlock_aster_mail: "Buka kunci Aster Mail",
  aster_mail_locked: "Aster Mail terkunci",
  merge_contacts: "Gabungkan kontak",
  contact_sync: "Sinkronisasi kontak",
  sync_confirm_title: "Sinkronkan kontak",
  sync_confirm_message:
    "Sinkronkan kontak di perangkat seluler Anda ke Aster? Kontak baru dari perangkat akan diimpor.",
  sync_button: "Sinkronkan",
  server_url: "URL server",
  from_label: "Dari:",
  to_label: "Kepada:",
  cc_label: "Cc:",
  bcc_label: "Bcc:",
  received_on_label: "Diterima pada:",
  date_label: "Tanggal:",
  subject_label: "Subjek:",
  send_at_label: "Kirim pada:",
  received: "Diterima",
  remove_from_contacts: "Hapus dari kontak",
  messages_from_sender: "Pesan dari pengirim ini",
  app_lock: "Kunci aplikasi",
  push_notifications: "Notifikasi push",
  enabled: "Aktif",
  haptic_feedback: "Umpan balik haptik",
  offline_queue: "Antrean offline",
  pending_actions: "Tindakan tertunda",
  create_new_label: "Buat label baru",
  subtotal: "Subtotal",
  shipping: "Pengiriman",
  tax: "Pajak",
  discount: "Diskon",
  copy_source: "Salin sumber",
  forwarded_message: "Pesan yang diteruskan",
  forwarded_message_header: "---------- Pesan yang diteruskan ---------",
  display_name_example: "Budi Santoso",
  blocked_content_count: "Konten diblokir ({{count}})",
  pick_snooze_time: "Pilih waktu penundaan",
  time_label: "Waktu:",
  select_date: "Pilih tanggal",
  choose_specific_expiration: "Pilih waktu kedaluwarsa tertentu",
  choose_specific_time: "Pilih waktu tertentu",
  to_me: "kepada saya",
  decrypting: "Mendekripsi...",
  tracking_pixels: "piksel pelacak",
  fonts: "font",
  stylesheets: "lembar gaya",
  font: "Font",
  stylesheet: "Lembar gaya",
  tracking_pixel: "Piksel pelacak",
  image_blocked: "Gambar diblokir",
  tracking_pixel_blocked: "Piksel pelacak diblokir",
  tracking_pixels_count: "{{count}} piksel pelacak",
  tracking_pixels_count_one: "{{count}} piksel pelacak",
  me: "Saya",
  notification_banner_message:
    "Aktifkan notifikasi desktop untuk menerima pemberitahuan email baru",
  notification_banner_allow: "Izinkan",
  notification_banner_no_thanks: "Tidak, terima kasih",
  locked_data_banner_message: "Sebagian data terenkripsi lama Anda terkunci.",
  locked_data_banner_action: "Pulihkan data",
  locked_data_banner_dismiss: "Tutup",
  saved_contact_keys_title:
    "Aster Mail tidak dapat membuka kunci kontak yang tersimpan",
  saved_contact_keys_body:
    "Kunci yang tersimpan untuk kontak Anda masih ada di perangkat ini, tetapi tidak dapat dibuka dengan sesi masuk ini. Sampai kunci terbuka, tidak ada kontak yang ditampilkan sebagai terverifikasi, dan Anda tidak dapat mengirim pesan ke kontak Aster.",
  saved_contact_keys_start_over_note:
    "Jika Anda memulai dari awal, kunci yang tersimpan akan dihapus dari perangkat ini, dan Anda harus memverifikasi kontak lagi.",
  saved_contact_keys_keep: "Simpan kunci",
  saved_contact_keys_start_over: "Mulai dari awal",
  saved_contact_keys_account: "Kunci tersimpan ini milik {{email}}.",
  saved_contact_keys_retry_note:
    "Jika Anda menyimpannya, Aster Mail mencoba lagi saat Anda membukanya berikutnya.",
  saved_contact_keys_not_you_note:
    "Jika Anda tidak mengatur ulang kata sandi, simpan kunci tersebut. Keluar dari akun ini akan menghapusnya dari perangkat ini.",
  saved_contact_keys_remove_note:
    "Untuk berhenti menggunakan kunci ini, hapus akun ini dari perangkat ini. Menghapus akun juga menghapus kunci tersimpannya.",
  external_account_health_banner_reauth:
    "{{email}} berhenti disinkronkan. Masuk kembali untuk melanjutkan.",
  external_account_health_banner_failing:
    "{{email}} tidak disinkronkan selama lebih dari sehari.",
  external_account_health_banner_multiple:
    "Beberapa akun eksternal berhenti disinkronkan.",
  external_account_health_banner_action: "Tinjau",
  external_account_health_banner_dismiss: "Tutup",
  locked_mail_after_reset:
    "Email ini dienkripsi dengan kunci yang Anda gunakan sebelum mengatur ulang kata sandi. Untuk membacanya, pulihkan data lama menggunakan kata sandi lama atau kode pemulihan lama.",
  recover_data_title: "Pulihkan data",
  recover_data_description:
    "Untuk membuka data dari sebelum perubahan atau pengaturan ulang kata sandi, masukkan kata sandi yang Anda gunakan saat itu.",
  recover_data_button: "Pulihkan",
  recover_data_success: "Data lama Anda berhasil dibuka.",
  recover_data_no_match:
    "Kata sandi tersebut tidak dapat membuka data apa pun. Coba kata sandi lama lainnya.",
  recover_data_current_password:
    "Itu adalah kata sandi Anda saat ini. Masukkan kata sandi yang Anda gunakan sebelum perubahan kata sandi terakhir.",
  recover_data_unrecoverable_note:
    "Pemulihan hanya berfungsi untuk data yang terkunci karena perubahan atau reset kata sandi. Jika Anda tidak pernah mengubah atau mereset kata sandi, item yang terkunci tidak dapat dipulihkan, dan Anda dapat meminta pengirim untuk mengirimkannya lagi.",
  recover_data_code_description:
    "Untuk membuka email dari sebelum pengaturan ulang kata sandi, masukkan salah satu kode pemulihan yang Anda simpan sebelum pengaturan ulang.",
  recover_data_code_no_match:
    "Kode tersebut tidak dapat membuka data apa pun. Masukkan kode yang Anda simpan sebelum pengaturan ulang.",
  recover_data_partial:
    "Sebagian email lama Anda berhasil dibuka. Untuk membuka sisanya, masukkan kata sandi sebelumnya.",
  recover_data_no_room:
    "Sebagian data lama Anda berhasil dibuka. Akun Anda tidak memiliki ruang untuk kunci lama lainnya, jadi kunci tersebut tetap tersimpan tetapi terkunci.",
  recover_data_password_partial:
    "Sebagian data lama Anda berhasil dibuka. Untuk membuka sisanya, coba kata sandi sebelumnya yang lain, kode pemulihan, atau file kunci.",
  recover_data_rate_limited:
    "Terlalu banyak percobaan. Tunggu 30 menit, lalu coba lagi.",
  recover_data_failed:
    "Sebagian data tidak dapat dibuka. Periksa koneksi dan coba lagi.",
  recover_data_key_file_label: "File kunci",
  recover_data_key_file_description:
    "Untuk membuka email lama dengan kunci privat yang Anda ekspor dari Aster, pilih file .asc. Untuk membuka email yang dienkripsi dengan PGP juga, masukkan kata sandi akun yang Anda gunakan saat mengekspor kunci.",
  recover_data_choose_file: "Pilih file",
  recover_data_key_file_password: "Kata sandi saat ekspor (opsional)",
  recover_data_key_file_invalid:
    "File ini bukan kunci privat yang diekspor. Pilih file .asc yang Anda unduh dari Aster.",
  recover_data_key_file_wrong_password:
    "Kata sandi tersebut tidak dapat membuka file kunci ini. Masukkan kata sandi akun yang Anda gunakan saat mengekspor kunci.",
  recover_data_key_file_already: "Kunci ini sudah ada di akun Anda.",
  recover_data_key_file_success: "File kunci Anda berhasil diimpor.",
  recover_data_key_file_success_locked:
    "File kunci Anda berhasil diimpor. Untuk membuka email yang dienkripsi dengan PGP juga, impor kembali file ini dengan kata sandi akun yang Anda gunakan saat mengekspor kunci.",
  payment_past_due_message:
    "Pembayaran terakhir Anda tidak berhasil. Perbarui metode pembayaran agar paket Anda tetap aktif.",
  payment_past_due_message_days:
    "Pembayaran terakhir Anda tidak berhasil. Perbarui metode pembayaran dalam {{days}} hari agar paket Anda tetap aktif.",
  payment_past_due_action: "Perbarui pembayaran",
  pay_now: "Bayar sekarang",
  payment_past_due_pay_message:
    "Pembayaran terakhir Anda tidak berhasil. Bayar sekarang untuk mempertahankan {{plan}}.",
  payment_past_due_pay_message_days:
    "Pembayaran terakhir Anda tidak berhasil. Bayar dalam {{days}} hari untuk mempertahankan {{plan}}.",
  subscriptions: "Langganan",
  unsubscribed_count: "Berhenti berlangganan ({{count}})",
  one_click_unsubscribe: "Mendukung berhenti berlangganan sekali klik",
  no_unsubscribed_senders: "Belum ada pengirim yang dihentikan langganannya",
  total: "Total",
  ghost_label: "Ghost",
  ghost_mode_tooltip:
    "Dikirim melalui Ghost Mode. Alamat asli Anda disembunyikan.",
  bounced_label: "Ditolak",
  failed_label: "Gagal",
  scheduled_label: "Terjadwal",
  error_label: "Kesalahan",
  message_source: "Sumber pesan",
  message_not_found: "Pesan tidak ditemukan",
  reply_label: "Balas",
  forward_label: "Teruskan",
  carbon_copy: "Tembusan",
  blind_carbon_copy: "Tembusan tersembunyi",
  terms_of_service: "Ketentuan Layanan",
  privacy_policy: "Kebijakan Privasi",
  invite_encrypted_email: "Ajak teman mencoba email terenkripsi",
  password_set: "Kata sandi ditetapkan",
  sending_as: "Mengirim sebagai",
  auto_expire_after: "Kedaluwarsa otomatis setelah",
  n_days: "{{count}} hari",
  change_password_label: "Ubah kata sandi",
  set_password_label: "Tetapkan kata sandi",
  require_password_expiry:
    "Wajibkan kata sandi untuk melihat email ini setelah masa berlakunya habis.",
  enter_password_optional: "Masukkan kata sandi (opsional)",
  developer_label: "Pengembang",
  developer_mode_enabled: "Mode pengembang diaktifkan",
  developer_mode_disabled: "Mode pengembang dinonaktifkan",
  taps_to_developer_mode:
    "{{count}} ketukan lagi untuk mengaktifkan mode pengembang",
  service_workers_unregistered: "Pendaftaran service worker dibatalkan",
  disable_developer_mode: "Nonaktifkan mode pengembang",
  storage_keys: "Kunci penyimpanan",
  no_contacts_found_device: "Tidak ada kontak yang ditemukan di perangkat",
  no_new_contacts_imported: "Tidak ada kontak baru yang diimpor",
  sender_blocked: "Pengirim diblokir",
  snooze_label: "Tunda",
  linkedin: "LinkedIn",
  twitter_x: "Twitter / X",
  github: "GitHub",
  social_links: "Tautan sosial",
  attachments_label: "Lampiran",
  custom_fields_label: "Bidang kustom",
  contact_1: "Kontak 1",
  contact_2: "Kontak 2",
  phone_colon: "Telepon:",
  address_colon: "Alamat:",
  icon_label: "Ikon",
  color_label: "Warna",
  icon_optional: "Ikon (opsional)",
  label_preview: "Pratinjau label",
  verify_setup: "Verifikasi penyiapan",
  share_aster_mail_label: "Bagikan Aster Mail",
  more_actions: "Tindakan lainnya",
  compose_email_label: "Tulis email",
  open_menu_label: "Buka menu",
  edit_contact: "Edit kontak",
  new_contact: "Kontak baru",
  contact_needs_identity: "Tambahkan nama, email, atau nomor telepon",
  empty: "Kosong",
  disabled: "Nonaktif",
  ghost_mode_title: "Ghost Mode",
  ghost_mode_description:
    "Balas menggunakan alias sekali pakai. Alamat asli Anda tetap tersembunyi.",
  edit_folder: "Edit folder",
  edit_label: "Edit label",
  communication_history: "Riwayat komunikasi",
  no_email_history: "Belum ada riwayat email dengan kontak ini",
  load_more: "Muat lainnya",
  selected_count: "{{ count }} dipilih",
  call: "Telepon",
  email_section: "Email",
  phone_section: "Telepon",
  work_section: "Pekerjaan",
  birthday_section: "Tanggal lahir",
  address_section: "Alamat",
  social_section: "Sosial",
  notes_section: "Catatan",
  name_section: "Nama",
  delete_confirm_phrase: "hapus akun saya",
  legal_agree_prefix: "Dengan membuat akun, Anda menyetujui",
  and_word: "dan",
  external_link_warning:
    "Anda akan meninggalkan Aster dan membuka situs eksternal. Buka tautan ini hanya jika Anda memercayai tujuannya.",
  dont_show_warning_again: "Jangan tampilkan peringatan ini lagi",
  unknown_label: "Tidak diketahui",
  n_hours: "{{ count }} jam",
  one_day: "1 hari",
  vault_locked: "Vault terkunci",
  unlock_vault_to_view: "Buka kunci Vault untuk melihat kontak",
  delete_contact_confirm:
    "Hapus kontak ini secara permanen? Tindakan ini tidak dapat dibatalkan.",
  delete_contacts_confirm:
    "Hapus kontak ini secara permanen? Tindakan ini tidak dapat dibatalkan.",
  this_contact: "kontak ini",
  all_done: "Selesai",
  continue_label: "Lanjutkan",
  send_invite_via_email: "Kirim undangan melalui email",
  copy_invite_link: "Salin tautan undangan",
  share_on_social: "Bagikan di media sosial",
  check_out_aster_mail:
    "Saya menggunakan Aster Mail untuk email pribadi yang terenkripsi. Anda juga dapat mencobanya.",
  n_lines: "{{ count }} baris",
  n_lines_one: "{{ count }} baris",
  hide_details: "Sembunyikan detail",
  show_details: "Tampilkan detail",
  not_phishing: "Bukan phishing",
  auth_fail_banner_title: "Pengirim tidak dapat dikonfirmasi.",
  auth_fail_banner_body:
    "Aster tidak dapat memastikan bahwa email ini berasal dari alamat yang ditampilkan, dan email tersebut mungkin dipalsukan. Sebelum membuka tautan atau lampiran, verifikasi pengirim melalui saluran lain. Akun Anda tidak terpengaruh.",
  shipment_update: "Pembaruan pengiriman",
  track_package: "Lacak paket",
  tracking_number: "Nomor pelacakan",
  estimated_delivery: "Perkiraan pengiriman",
  view_blocked_content_details: "Lihat detail konten yang diblokir",
  n_images: "{{ count }} gambar",
  n_items: "{{ count }} item",
  n_items_one: "{{ count }} item",
  ctrl_click_to_open: "Ctrl+Klik untuk membuka",
  user_id_label: "ID pengguna",
  platform_label: "Platform",
  viewport_label: "Area tampilan",
  screen_label: "Layar",
  user_agent_label: "User agent",
  cc_bcc_label: "Cc/Bcc",
  secured_by_aster_mail: "Dilindungi oleh",
  press_shortcut_to_send: "Tekan ⌘+Enter untuk mengirim",
  session_expired_sign_in:
    "Sesi Anda telah berakhir. Masuk kembali untuk melanjutkan. Data dan draf Anda sudah disimpan di server.",
  signed_out_inactivity:
    "Anda keluar secara otomatis setelah tidak aktif selama beberapa waktu untuk melindungi akun. Masuk kembali untuk melanjutkan.",
  device_revoked:
    "Perangkat ini telah dihapus dari akun Anda, dan Anda telah keluar. Jika ini bukan tindakan Anda, segera ubah kata sandi di astermail.org/security.",
  emails_snoozed: "Email ditunda",
  emails_will_reappear: "{{count}} email akan muncul kembali {{time}}",
  snoozing_emails: "Menunda email...",
  no_senders_with_multiple_emails: "Tidak ada pengirim dengan beberapa email",
  count_emails: "{{count}} email",
  snooze_until: "Tunda hingga",
  select_destination_folder: "Pilih folder tujuan",
  no_folders_available: "Tidak ada folder yang tersedia",
  submitting: "Mengirim...",
  suspended_alert: "Akun ini digunakan dengan cara yang melanggar {terms}.",
  suspended_alert_terms: "Ketentuan Layanan Aster",
  suspended_since_with_deletion:
    "Akun ini tidak tersedia sejak {date}. Mulai {deletion_date}, akun ini dapat dipertimbangkan untuk dihapus.",
  suspended_since: "Akun ini tidak tersedia sejak {date}.",
  suspended_reason_bulk_email:
    "Akun ini mengirim email massal yang tidak diminta.",
  suspended_reason_impersonation:
    "Akun ini digunakan untuk menyamar sebagai seseorang atau bisnis, atau untuk menipu orang lain.",
  suspended_reason_too_many_accounts:
    "Akun ini melebihi jumlah akun yang boleh dimiliki satu orang.",
  suspended_title: "Akun ini ditangguhkan",
  suspended_appeal_hint:
    "Jika menurut Anda ini adalah kesalahan, Anda dapat mengajukan banding. Aster meninjau setiap banding dan membalas melalui email.",
  suspended_download_hint:
    "Anda tetap dapat mengunduh salinan data. Email Anda didekripsi hanya di perangkat ini, sehingga tidak ada orang lain yang dapat membaca ekspornya.",
  suspended_download: "Unduh data Anda",
  suspended_start_appeal: "Ajukan banding",
  suspended_limited_access:
    "Selama akun ini ditangguhkan, Anda dapat mengajukan banding, mengunduh data, atau keluar.",
  pending_deletion_title: "Akun dijadwalkan untuk dihapus",
  pending_deletion_body:
    "Akun Anda dijadwalkan untuk dihapus. Batalkan penghapusan untuk mempertahankan akun dan memulihkan akses ke email.",
  pending_deletion_days:
    "Akun Anda dijadwalkan untuk dihapus dalam {{days}} hari. Batalkan penghapusan untuk mempertahankan akun dan memulihkan akses ke email.",
  pending_deletion_sign_out: "Keluar",
  pending_deletion_error: "Akun Anda tidak dapat dipulihkan. Coba lagi.",
  pending_deletion_keep: "Pertahankan akun saya",
  pending_deletion_cancelling: "Membatalkan...",
  family_2fa_title: "Autentikasi dua faktor wajib",
  family_2fa_body:
    "Paket keluarga Anda mewajibkan autentikasi dua faktor. Aktifkan untuk terus menggunakan akun ini.",
  family_2fa_action: "Aktifkan autentikasi dua faktor",
  family_2fa_sign_out: "Keluar",
  settings_disabled_suspended:
    "Pengaturan dinonaktifkan selama akun Anda ditangguhkan. Untuk mengajukan banding atau mendapatkan detail lebih lanjut, hubungi hello@astermail.org.",
  new_email_body: "Anda menerima email baru",
  new_emails_body_one: "Anda menerima {{count}} email baru",
  new_emails_body: "Anda menerima {{count}} email baru",
  new_emails_body_other: "Anda menerima {{count}} email baru",
  create_ghost_alias: "Buat alias Ghost",
  hide_real_address_expiry:
    "Sembunyikan alamat asli Anda (kedaluwarsa dalam {{days}} hari)",
  sender_group_primary: "Alamat utama",
  sender_group_aliases: "Alias",
  sender_group_custom_domains: "Domain khusus",
  sender_group_external: "Akun eksternal",
  sender_group_ghost: "Ghost",
  sender_search_or_type: "Cari atau ketik alamat baru",
  sender_group_new_address: "Alamat baru",
  sender_invalid_typed_address: "Masukkan alamat valid pada {{domain}}",
  sender_type_alias: "Alias",
  sender_type_domain: "Domain",
  sender_type_external: "Eksternal",
  sender_type_ghost: "Ghost",
  pin_preferred_sender: "Sematkan sebagai pengirim pilihan",
  unpin_preferred_sender: "Lepas sematan pengirim pilihan",
  recovery_email_label: "Email pemulihan",
  check_spam_folder_note:
    "Tidak menerima email? Periksa folder spam. Tautan akan kedaluwarsa dalam 24 jam.",
  job_title_at_company: "{{ job_title }} di {{ company }}",
  export_all_contacts: "Ekspor semua kontak",
  export_filtered_count: "Ekspor hasil filter ({{ count }})",
  no_contacts_yet: "Belum ada kontak",
  add_contacts_quick_email_hint:
    "Tambahkan kontak untuk mengirim email kepada orang yang sering Anda hubungi",
  no_contacts_match: 'Tidak ada kontak yang cocok dengan "{{ query }}"',
  contact_count_one: "{{count}} kontak",
  contact_count_other: "{{count}} kontak",
  n_of_n_contacts: "{{ filtered }} dari {{ total }}",
  contact_groups: "Grup",
  new_group: "Grup baru",
  create_contact_group: "Buat grup",
  rename_contact_group: "Ubah nama grup",
  delete_contact_group: "Hapus grup",
  contact_group_name: "Nama grup",
  enter_contact_group_name: "Masukkan nama grup",
  manage_contact_groups: "Kelola grup",
  no_contact_groups_yet: "Belum ada grup",
  contact_group_name_too_long:
    "Nama grup dapat berisi maksimal {{ max }} karakter.",
  contact_group_already_exists: "Grup dengan nama ini sudah ada.",
  contact_group_limit_reached: "Anda dapat membuat maksimal {{ max }} grup.",
  failed_to_fetch_contact_groups: "Grup tidak dapat dimuat. Coba lagi.",
  failed_to_save_contact_group: "Grup tidak tersimpan. Coba lagi.",
  failed_to_create_contact_group: "Grup tidak berhasil dibuat. Coba lagi.",
  failed_to_update_contact_groups: "Keanggotaan grup tidak diperbarui.",
  contacts_added_to_group: "{{count}} kontak ditambahkan ke grup",
  contacts_added_to_group_one: "{{count}} kontak ditambahkan ke grup",
  contacts_added_to_group_other: "{{count}} kontak ditambahkan ke grup",
  contacts_removed_from_group: "{{count}} kontak dihapus dari grup",
  contacts_removed_from_group_one: "{{count}} kontak dihapus dari grup",
  contacts_removed_from_group_other: "{{count}} kontak dihapus dari grup",
  send_email: "Kirim email",
  folder_preview: "Pratinjau folder",
  rename_label: "Ubah nama label",
  rename_label_description: "Masukkan nama baru untuk label ini",
  change_label_color: "Ubah warna label",
  change_label_icon: "Ubah ikon label",
  select_an_icon: "Pilih ikon",
  delete_label: "Hapus label",
  label_permanently_deleted_warning:
    "Ini akan menghapus label dari setiap email yang memilikinya. Tindakan ini tidak dapat dibatalkan. Emailnya sendiri tetap ada di akun Anda.",
  confirm_delete_label: "Anda yakin ingin menghapus label",
  add_another_email_count: "Tambahkan email lain ({{current}}/{{max}})",
  n_messages_count: "{{count}} pesan",
  n_messages_count_one: "{{count}} pesan",
  n_messages_count_other: "{{count}} pesan",
  unable_to_decrypt: "Pesan ini tidak dapat dibuka",
  decrypt_session_expired_message:
    "Pesan ini tidak dapat dibuka di perangkat ini. Hal ini sering terjadi saat sesi Anda berakhir. Pesan dan kunci Anda di server tidak berubah.",
  decrypt_try_sign_out:
    "Untuk memuat ulang kunci, keluar lalu masuk kembali. Jika pesan tetap tidak dapat dibuka, hubungi hello@astermail.org.",
  n_more_recipients: "+{{count}} lainnya",
  file_exceeds_max_size:
    '"{{name}}" melebihi batas ukuran {{size}} untuk satu file. Gunakan file yang lebih kecil atau bagikan tautan.',
  file_exceeds_max_size_upgradable:
    '"{{name}}" melebihi batas ukuran {{size}} per file pada paket Anda. Dengan meningkatkan paket, batas ini menjadi {{max_size}}.',
  adding_file_would_exceed_limit:
    'Menambahkan "{{name}}" akan membuat total lampiran melebihi batas {{size}}. Hapus file terlebih dahulu atau kirim melalui email terpisah.',
  too_many_attachments:
    "Satu email dapat memiliki maksimal {{count}} lampiran. Kirim sisanya melalui email terpisah.",
  file_already_attached: '"{{name}}" sudah dilampirkan ke email ini.',
  metadata_not_removed:
    "Metadata tersembunyi dari {{names}} tidak dapat dihapus. File dilampirkan tanpa perubahan.",
  failed_to_read_named_file: '"{{name}}" tidak dapat dibaca. Coba file lain.',
  unknown_error: "Terjadi kesalahan. Coba lagi.",
  unsaved_changes_title: "Buang perubahan Anda?",
  unsaved_changes_body:
    "Detail yang Anda masukkan belum disimpan. Jika Anda menutup formulir ini sekarang, detail tersebut akan hilang.",
  unknown_sender: "Tidak diketahui",
  unknown_merchant: "Pedagang tidak diketahui",
  uncategorized: "Tanpa kategori",
  draft_category: "Draf",
  scheduled_category: "Terjadwal",
  account_suspended: "Akun Anda ditangguhkan.",
  account_limit_reached:
    "Anda telah mencapai batas akun untuk jaringan ini. Jika menurut Anda ini keliru, hubungi hello@astermail.org.",
  health_check_failed: "Diagnostik belum selesai. Coba lagi.",
  print_from: "Dari:",
  print_to: "Kepada:",
  print_cc: "Cc:",
  print_bcc: "Bcc:",
  print_date: "Tanggal:",
  print_no_subject: "(Tanpa subjek)",
  print_email_title: "Email",
  save_recovery_codes_title: "Kode pemulihan Aster Mail",
  save_recovery_codes_dialog: "Simpan kode pemulihan",
  recovery_pdf_title: "Kode pemulihan Aster Mail",
  recovery_pdf_keep_safe: "SIMPAN DOKUMEN INI DI TEMPAT YANG AMAN",
  recovery_pdf_account: "Akun:",
  recovery_pdf_generated: "Dibuat:",
  recovery_pdf_important_warning: "Penting",
  recovery_pdf_code_used_once:
    "Setiap kode pemulihan hanya dapat digunakan SATU KALI",
  recovery_pdf_store_secure:
    "Simpan dokumen ini di tempat yang aman (brankas atau kotak penyimpanan aman)",
  recovery_pdf_no_digital:
    "JANGAN simpan secara digital atau bagikan kepada siapa pun",
  recovery_pdf_unrecoverable:
    "Tanpa kode ini, tidak ada yang dapat memulihkan akses ke akun Anda jika Anda lupa kata sandi, dan email terenkripsi Anda akan hilang selamanya.",
  recovery_pdf_your_codes: "Kode pemulihan Anda",
  recovery_pdf_used: "Digunakan",
  recovery_pdf_footer: "Aster Mail - Email terenkripsi ujung ke ujung",
  recovery_text_title: "KODE PEMULIHAN ASTER MAIL",
  recovery_text_keep_safe: "SIMPAN FILE INI DI TEMPAT YANG AMAN",
  recovery_text_store_secure: "Simpan file ini di tempat yang aman",
  recovery_text_no_share: "JANGAN bagikan kepada siapa pun",
  recovery_text_unrecoverable:
    "Tanpa kode ini, tidak ada yang dapat memulihkan akses ke akun Anda jika Anda lupa kata sandi.",
  recovery_text_your_codes: "KODE PEMULIHAN ANDA:",
  recovery_text_mark_used: "Tandai kode yang telah digunakan:",
  recovery_text_code_used_on: "Kode {{ number }} digunakan pada: ____________",
  custom_fields: "Bidang kustom",
  click_to_add_value: "Klik untuk menambahkan nilai...",
  no_custom_fields_yet: "Belum ada bidang kustom",
  and_n_more: "Dan {{count}} lainnya...",
  import_one_contact: "Impor 1 kontak",
  import_n_contacts: "Impor {{count}} kontak",
  one_email: "1 email",
  use_biometry_to_unlock: "Gunakan {{name}} untuk membuka kunci",
  unlock_with_biometry: "Buka kunci dengan {{name}}",
  app_locked: "Aster Mail terkunci",
  enter_passphrase: "Masukkan frasa sandi",
  wrong_pin: "PIN salah",
  app_lock_locked_out: "Terlalu banyak percobaan yang salah",
  app_lock_server_unreachable:
    "Aster Mail tidak dapat memeriksa PIN Anda saat ini. Periksa koneksi atau buka kunci dengan kata sandi.",
  app_lock_unlock_with_password: "Buka kunci dengan kata sandi",
  app_lock_use_pin: "Gunakan PIN",
  app_lock_enter_password: "Masukkan kata sandi",
  app_lock_wrong_password: "Kata sandi salah. Coba lagi.",
  app_lock_try_again_later:
    "Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi.",
  app_lock_pin_reset:
    "Kunci aplikasi dinonaktifkan di perangkat ini. Jika diminta untuk masuk, gunakan kata sandi, lalu tetapkan PIN baru di Pengaturan.",
  app_lock_attempts_remaining: "{{count}} percobaan tersisa",
  app_lock_try_again_in: "Coba lagi dalam {{s}} detik",
  duress_confirm_title: "Anda yakin?",
  duress_confirm_subtitle: "Hapus data lokal",
  duress_confirm_desc:
    "Ini akan menghapus semua email, kunci, dan data sesi yang tersimpan di perangkat ini, lalu mengeluarkan Anda dari akun.",
  duress_confirm_detail:
    "Akun dan data terenkripsi Anda tetap aman di server Aster. Anda dapat masuk kembali kapan saja untuk memulihkan akses.",
  duress_confirm_proceed: "Hapus data lokal",
  images_count: "{{count}} gambar",
  blocked_items_count: "{{count}} item",
  n_more: "+{{count}} lainnya",
  x_of_y: "{{ current }} dari {{ total }}",
  back_to_inbox: "Kembali ke Kotak Masuk",
  to_recipient: "kepada",
  on_separator: "pada",
  time_days_short: "h",
  time_hours_short: "j",
  time_minutes_short: "m",
  time_seconds_short: "d",
  folder_fallback: "folder",
  label_fallback: "label",
  permission_denied:
    "Anda tidak memiliki izin untuk melakukan tindakan tersebut. Jika menurut Anda ini keliru, hubungi administrator.",
  n_contacts_imported: "{{ count }} kontak diimpor",
  n_contacts_imported_one: "{{ count }} kontak diimpor",
  yourname_placeholder: "namaanda",
  allow_sender: "Tambahkan ke daftar izin",
  remove_from_allowlist_action: "Hapus dari daftar izin",
  failed_to_allow_sender:
    "Pengirim ini tidak berhasil ditambahkan ke daftar izin. Coba lagi.",
  contacts_deleted: "{{ count }} kontak dihapus",
  contacts_starred: "{{ count }} kontak diberi bintang",
  contacts_unstarred: "{{ count }} kontak dihapus bintangnya",
  auth_fail_tooltip_intro:
    "Pesan ini gagal melewati pemeriksaan pengirim berikut:",
  auth_fail_tooltip_spf:
    "Server yang mengirim pesan ini bukan pengirim yang disetujui untuk domain pada baris Dari.",
  auth_fail_tooltip_dkim:
    "Tanda tangan pengirim tidak ada atau tidak cocok, sehingga Aster tidak dapat memastikan bahwa pesan tidak diubah selama transit.",
  auth_fail_tooltip_dmarc:
    "Kebijakan domain ini sendiri menyatakan bahwa pesan seperti ini harus ditolak.",
  label_system_inbox: "Kotak Masuk",
  label_system_sent: "Terkirim",
  label_system_drafts: "Draf",
  label_system_trash: "Sampah",
  label_system_spam: "Spam",
  label_system_archive: "Arsip",
  onboarding_checklist_title: "Mulai",
  onboarding_checklist_install_app: "Instal aplikasi",
  onboarding_checklist_import_mail: "Impor email lama Anda",
  onboarding_checklist_recovery_method: "Tambahkan metode pemulihan",
  onboarding_checklist_domain_heading: "Gunakan domain khusus",
  onboarding_checklist_domain_badge: "Opsional",
  onboarding_checklist_domain_get: "Dapatkan domain khusus",
  onboarding_checklist_domain_existing: "Gunakan domain milik Anda",
  onboarding_checklist_hide_forever:
    "Sembunyikan daftar tutorial secara permanen",
  onboarding_checklist_shortcuts: "Pintasan keyboard",
  onboarding_checklist_open: "Tampilkan daftar tutorial",
  onboarding_checklist_close: "Tutup daftar tutorial",
  onboarding_checklist_task_done: "Selesai",
  onboarding_checklist_first_email: "Kirim email pertama Anda",
  recovery_reminder_title: "Tambahkan cara untuk memulihkan akses ke akun",
  recovery_reminder_body:
    "Aster mengenkripsi email Anda dengan kata sandi Anda, jadi tidak ada orang yang dapat mengatur ulangnya untuk Anda. Tambahkan email pemulihan agar Anda tetap dapat mengakses akun.",
  recovery_reminder_action: "Tambahkan email pemulihan",
  recovery_reminder_later: "Nanti",
  recovery_reminder_dont_show_again: "Jangan tampilkan lagi",
  recovery_email_reminder: "Pengingat email pemulihan",
  recovery_email_reminder_description:
    "Menampilkan pengingat di perangkat Anda hingga Anda menambahkan email pemulihan.",
  two_factor_prompt_banner: "Lindungi akun Anda dengan autentikasi dua faktor.",
  two_factor_prompt_action: "Aktifkan",
  two_factor_prompt_later: "Nanti saja",
  recovery_codes_reminder_title: "Simpan kode pemulihan Anda",
  recovery_codes_reminder_body:
    "Aster mengenkripsi email Anda dengan kata sandi Anda, jadi tidak ada orang yang dapat mengatur ulangnya untuk Anda. Kode pemulihan adalah satu-satunya cara untuk mendapatkan kembali akses ke email terenkripsi Anda.",
  recovery_codes_reminder_action: "Dapatkan kode pemulihan",
  recovery_codes_low_reminder_title: "Kode pemulihan Anda hampir habis",
  recovery_codes_low_reminder_body:
    "Setiap kode hanya dapat digunakan sekali, dan Anda memiliki {{count}} kode tersisa. Dapatkan kode baru agar Anda tidak kehilangan akses.",
  recovery_codes_low_reminder_action: "Dapatkan kode baru",
  recovery_codes_refresh_title: "Dapatkan kode pemulihan baru",
  recovery_codes_refresh_body:
    "Kode pemulihan Anda sudah kedaluwarsa. Dapatkan kode baru dan simpan di tempat aman. Setelah Anda memiliki kode baru, kode lama tidak lagi berfungsi.",
  recovery_phrase_migrate_title: "Beralih ke kode pemulihan",
  recovery_phrase_migrate_body:
    "Frasa pemulihan akan dihentikan. Dapatkan kode pemulihan sekarang agar Anda tetap dapat memulihkan akun.",
  recovery_phrase_migrate_action: "Dapatkan kode",
  plan_prompt_title: "Anda menggunakan paket gratis",
  plan_prompt_body:
    "Paket berbayar menyediakan lebih banyak penyimpanan, domain khusus, dan alias tanpa batas.",
  plan_prompt_action: "Lihat paket",
  plan_prompt_dismiss: "Tutup",
  or: "atau",
  more_folders_one: "{{count}} folder lainnya",
  more_folders_other: "{{count}} folder lainnya",
  more_labels_one: "{{count}} label lainnya",
  more_labels_other: "{{count}} label lainnya",
  more_aliases_one: "{{count}} alias lainnya",
  more_aliases_other: "{{count}} alias lainnya",
  in_x_minutes_one: "Dalam {{count}} menit",
  in_x_minutes_other: "Dalam {{count}} menit",
  minutes_remaining_one: "{{count}} menit tersisa",
  minutes_remaining_other: "{{count}} menit tersisa",
  hours_remaining_one: "{{count}} jam tersisa",
  hours_remaining_other: "{{count}} jam tersisa",
  days_remaining_one: "{{count}} hari tersisa",
  days_remaining_other: "{{count}} hari tersisa",
  weeks_remaining_one: "{{count}} minggu tersisa",
  weeks_remaining_other: "{{count}} minggu tersisa",
  minutes_ago_long_one: "{{count}} menit lalu",
  minutes_ago_long_other: "{{count}} menit lalu",
  hours_ago_long_one: "{{count}} jam lalu",
  hours_ago_long_other: "{{count}} jam lalu",
  days_ago_long_one: "{{count}} hari lalu",
  days_ago_long_other: "{{count}} hari lalu",
  weeks_ago_long_one: "{{count}} minggu lalu",
  weeks_ago_long_other: "{{count}} minggu lalu",
  months_ago_long_one: "{{count}} bulan lalu",
  months_ago_long_other: "{{count}} bulan lalu",
  emails_marked_as_read_one: "{{count}} email ditandai telah dibaca",
  emails_marked_as_read_other: "{{count}} email ditandai telah dibaca",
  emails_archived_one: "{{count}} email diarsipkan",
  emails_archived_other: "{{count}} email diarsipkan",
  emails_moved_to_trash_one: "{{count}} email dipindahkan ke Sampah",
  emails_moved_to_trash_other: "{{count}} email dipindahkan ke Sampah",
  emails_starred_one: "{{count}} email diberi bintang",
  emails_starred_other: "{{count}} email diberi bintang",
  emails_unstarred_one: "{{count}} email dihapus bintangnya",
  emails_unstarred_other: "{{count}} email dihapus bintangnya",
  emails_permanently_deleted_one: "{{count}} email dihapus secara permanen",
  emails_permanently_deleted_other: "{{count}} email dihapus secara permanen",
  emails_snoozed_until_one: "{{count}} email ditunda hingga {{time}}",
  emails_snoozed_until_other: "{{count}} email ditunda hingga {{time}}",
  emails_added_to_folder_one: "{{count}} email ditambahkan ke {{folder}}",
  emails_added_to_folder_other: "{{count}} email ditambahkan ke {{folder}}",
  emails_will_reappear_one: "{{count}} email akan muncul kembali {{time}}",
  emails_will_reappear_other: "{{count}} email akan muncul kembali {{time}}",
  drafts_deleted_one: "{{count}} draf dihapus secara permanen",
  drafts_deleted_other: "{{count}} draf dihapus secara permanen",
  spam_emails_moved_to_trash_one: "{{count}} email spam dipindahkan ke Sampah",
  spam_emails_moved_to_trash_other:
    "{{count}} email spam dipindahkan ke Sampah",
  spam_emails_permanently_deleted_one:
    "{{count}} email spam dihapus secara permanen",
  spam_emails_permanently_deleted_other:
    "{{count}} email spam dihapus secara permanen",
  newsletters_archived_one: "{{count}} buletin diarsipkan",
  newsletters_archived_other: "{{count}} buletin diarsipkan",
  conversations_marked_as_spam_bulk_one:
    "{{count}} percakapan ditandai sebagai spam",
  conversations_restored_bulk_one: "{{count}} percakapan dipulihkan",
  conversations_snoozed_bulk_one: "{{count}} percakapan ditunda",
  conversations_marked_as_read_bulk_one:
    "{{count}} percakapan ditandai telah dibaca",
  conversations_marked_as_unread_bulk_one:
    "{{count}} percakapan ditandai belum dibaca",
  conversations_starred_bulk_one: "{{count}} percakapan diberi bintang",
  conversations_unstarred_bulk_one: "{{count}} percakapan dihapus bintangnya",
  conversations_moved_to_inbox_bulk_one:
    "{{count}} percakapan dipindahkan ke kotak masuk",
  conversations_marked_as_not_spam_bulk_one:
    "{{count}} percakapan ditandai bukan spam",
  conversations_removed_from_folder_one:
    "{{count}} percakapan dihapus dari {{folder}}",
  conversations_moved_to_folder_one:
    "{{count}} percakapan dipindahkan ke {{folder}}",
  conversations_removed_label_one:
    "{{count}} percakapan: label {{label}} dihapus",
  conversations_added_label_one:
    "{{count}} percakapan: label {{label}} ditambahkan",
  conversations_marked_as_spam_bulk_other:
    "{{count}} percakapan ditandai sebagai spam",
  conversations_restored_bulk_other: "{{count}} percakapan dipulihkan",
  conversations_snoozed_bulk_other: "{{count}} percakapan ditunda",
  conversations_marked_as_read_bulk_other:
    "{{count}} percakapan ditandai telah dibaca",
  conversations_marked_as_unread_bulk_other:
    "{{count}} percakapan ditandai belum dibaca",
  conversations_starred_bulk_other: "{{count}} percakapan diberi bintang",
  conversations_unstarred_bulk_other: "{{count}} percakapan dihapus bintangnya",
  conversations_moved_to_inbox_bulk_other:
    "{{count}} percakapan dipindahkan ke kotak masuk",
  conversations_marked_as_not_spam_bulk_other:
    "{{count}} percakapan ditandai bukan spam",
  conversations_removed_from_folder_other:
    "{{count}} percakapan dihapus dari {{folder}}",
  conversations_moved_to_folder_other:
    "{{count}} percakapan dipindahkan ke {{folder}}",
  conversations_removed_label_other:
    "{{count}} percakapan: label {{label}} dihapus",
  conversations_added_label_other:
    "{{count}} percakapan: label {{label}} ditambahkan",
  contacts_deleted_one: "{{ count }} kontak dihapus",
  contacts_deleted_other: "{{ count }} kontak dihapus",
  contacts_starred_one: "{{ count }} kontak diberi bintang",
  contacts_starred_other: "{{ count }} kontak diberi bintang",
  contacts_unstarred_one: "{{ count }} kontak dihapus bintangnya",
  contacts_unstarred_other: "{{ count }} kontak dihapus bintangnya",
  taps_to_developer_mode_one: "{{count}} ketukan lagi untuk mode pengembang",
  taps_to_developer_mode_other: "{{count}} ketukan lagi untuk mode pengembang",
  delete_contacts_confirmation_one:
    "Hapus {{count}} kontak? Tindakan ini tidak dapat dibatalkan.",
  delete_contacts_confirmation_other:
    "Hapus {{count}} kontak? Tindakan ini tidak dapat dibatalkan.",
  sender_count_one: "{{count}} pengirim",
  sender_count_other: "{{count}} pengirim",
  email_count_one: "{{count}} email",
  email_count_other: "{{count}} email",
  file_count_one: "{{count}} file",
  file_count_other: "{{count}} file",
  emails_from_senders_archived_one:
    "{{count}} email dari {{senders}} diarsipkan",
  emails_from_senders_archived_other:
    "{{count}} email dari {{senders}} diarsipkan",
  emails_from_senders_deleted_one: "{{count}} email dari {{senders}} dihapus",
  emails_from_senders_deleted_other: "{{count}} email dari {{senders}} dihapus",
  app_lock_attempts_remaining_one: "{{count}} percobaan tersisa",
  app_lock_attempts_remaining_other: "{{count}} percobaan tersisa",
  sender_count: "{{count}} pengirim",
  email_count: "{{count}} email",
  file_count: "{{count}} file",
  images_count_one: "{{count}} gambar",
  images_count_other: "{{count}} gambar",
  contact_count: "{{count}} kontak",
  tray_show: "Tampilkan Aster Mail",
  tray_quit: "Keluar",
  tray_troubleshooting: "Jika jendela kosong",
  tray_compat_on: "Mulai ulang dalam mode kompatibilitas",
  tray_compat_off: "Mulai ulang dengan akselerasi perangkat keras",
  tray_display_reset: "Atur ulang cache tampilan dan mulai ulang",
  push_new_message: "Anda memiliki pesan baru",
  new_reaction_body: "Anda mendapat reaksi baru",
  too_many_recipients_in_field:
    "Masing-masing kolom Kepada, Cc, dan Bcc dapat memuat hingga {{max}} alamat. Untuk mengirim pesan ini, pindahkan beberapa alamat ke pesan kedua.",
  too_many_recipients_in_message:
    "Satu pesan dapat memuat hingga {{max}} alamat di kolom Kepada, Cc, dan Bcc. Bagi daftar tersebut menjadi beberapa pesan yang lebih kecil.",
  credit_balance_changed:
    "Saldo kredit Anda berubah saat halaman pembayaran terbuka. Tutup halaman pembayaran dan mulai lagi agar kredit yang tersedia saat ini diterapkan.",
  add_group: "Tambahkan grup",
  create_contact: "Buat kontak",
  create_multiple_contacts: "Buat beberapa kontak",
  bulk_create_hint:
    "Tambahkan satu kontak per baris. Untuk menyimpan alamat email beserta nama, letakkan alamat di dalam tanda kurung sudut.",
  bulk_create_placeholder: "Ada Lovelace <ada@example.com>",
  bulk_create_ready: "{{count}} siap dibuat",
  contacts_created: "{{count}} kontak dibuat",
  contacts_created_one: "{{count}} kontak dibuat",
  some_contacts_not_created: "Beberapa kontak tidak dapat dibuat.",
  manage_contacts: "Kelola kontak",
  merge_and_fix: "Gabungkan dan perbaiki",
  no_duplicates_found: "Tidak ada duplikat yang perlu diperbaiki",
  frequent_contacts: "Sering dihubungi",
  other_contacts: "Kontak lainnya",
  no_frequent_contacts: "Belum ada kontak yang sering dihubungi",
  frequent_contacts_hint:
    "Kontak yang paling sering Anda kirimi email akan muncul di sini.",
  no_other_contacts: "Tidak ada kontak lainnya",
  other_contacts_hint:
    "Alamat yang disimpan dari email Anda tetapi belum memiliki nama akan muncul di sini.",
  add_new_group: "Grup baru",
  add_to_group: "Tambahkan ke grup",
  added_to_group: "Ditambahkan ke grup",
  delete_group_confirmation:
    "Menghapus “{{name}}” akan menghapus grup. Kontak di dalamnya tetap ada di buku alamat Anda.",
  email_group: "Tulis email ke grup",
  no_contact_details:
    "Kontak ini belum memiliki detail. Pilih Edit untuk menambahkannya.",
  failed_to_remove_from_group: "Kontak tidak dapat dihapus dari grup.",
  group_empty_hint:
    "Untuk mengisi grup ini, pilih kontak di tab Kontak lalu pilih Tambahkan ke grup.",
  group_empty_title: "Tidak ada kontak dalam grup ini",
  remove_from_group: "Hapus dari grup",
  removed_from_group: "Dihapus dari grup",
  change_history: "Riwayat perubahan",
  change_photo: "Ubah foto",
  checking_for_keys: "Memeriksa kunci…",
  clear_selection: "Hapus pilihan",
  compose_to_selection: "Tulis email kepada kontak yang dipilih",
  contact_change_undone: "Perubahan dibatalkan",
  contact_encryption_info:
    "Saat kontak memublikasikan kunci publik terverifikasi, Aster otomatis mengenkripsi email yang Anda kirim kepada mereka.",
  contact_moved_to_trash: "Kontak dipindahkan ke Sampah",
  contact_restored: "Kontak dipulihkan",
  contacts_exported: "Kontak diekspor",
  contacts_in_trash_notice:
    "Kontak di Sampah akan dihapus secara permanen setelah 30 hari.",
  contacts_merged: "Kontak digabungkan",
  contacts_moved_to_trash: "Kontak dipindahkan ke Sampah",
  contacts_updated_stat: "Diperbarui",
  delete_contacts: "Hapus kontak",
  delete_group: "Hapus grup",
  deselect_contact: "Batalkan pilihan kontak",
  duplicates_found: "Duplikat ditemukan",
  export_selection_vcf: "Ekspor sebagai vCard",
  export_selection_csv: "Ekspor sebagai CSV",
  export_selection: "Ekspor pilihan",
  failed_to_add_to_group: "Kontak tidak dapat ditambahkan ke grup.",
  failed_to_delete_group: "Grup tidak dapat dihapus.",
  failed_to_load_groups: "Grup Anda tidak dapat dimuat.",
  failed_to_move_to_trash: "Kontak tidak dapat dipindahkan ke Sampah.",
  group_contact_count: "{{count}} kontak",
  group_contact_count_one: "{{count}} kontak",
  group_member_count: "{{count}} anggota",
  group_member_count_one: "{{count}} anggota",
  group_created: "Grup dibuat",
  group_deleted: "Grup dihapus",
  open_group_label: "Buka grup {{name}}, {{count}}",
  add_members: "Tambahkan anggota",
  add_members_count: "Tambahkan {{count}}",
  add_members_title: "Tambahkan anggota ke {{name}}",
  add_members_none_left: "Semua kontak sudah ada di grup ini.",
  edit_group: "Edit grup",
  group_empty_add_hint:
    "Untuk menambahkan kontak ke grup ini, pilih Tambahkan anggota.",
  group_members_label: "Anggota {{name}}",
  group_modal_description:
    "Buat grup untuk menulis email kepada beberapa kontak sekaligus.",
  group_name: "Nama grup",
  groups: "Grup",
  import_add_to_group: "Tambahkan kontak yang diimpor ke grup",
  import_clear_all: "Hapus semua pilihan",
  import_no_group: "Tanpa grup",
  import_search_placeholder: "Cari kontak untuk diimpor",
  import_select_all: "Pilih semua",
  import_selected_count: "{{selected}} dari {{total}} dipilih",
  merge: "Gabungkan",
  merge_contacts_hint:
    "Pilih detail yang ingin dipertahankan. Kontak lainnya akan dipindahkan ke Sampah.",
  merge_keeps_this: "Dipertahankan",
  merged_contact_preview: "Kontak gabungan",
  no_contact_changes: "Belum ada perubahan",
  no_contacts_in_trash: "Sampah kosong",
  no_email: "Tidak ada alamat email",
  no_groups_match: "Tidak ada grup yang cocok dengan pencarian Anda",
  no_groups_yet: "Belum ada grup",
  no_published_key: "Tidak ada kunci yang dipublikasikan",
  security_center: "Pusat keamanan",
  open_contacts: "Buka kontak",
  preview_contact: "Pratinjau kontak",
  print_contacts: "Cetak kontak",
  review_duplicates: "Tinjau duplikat",
  review: "Tinjau",
  add_to_favorites: "Tambahkan ke favorit",
  remove_from_favorites: "Hapus dari favorit",
  duplicates_found_hint:
    "Gabungkan agar setiap orang hanya memiliki satu kontak.",
  search_groups: "Cari grup",
  select_contact: "Pilih kontak",
  share_contact: "Bagikan kontak",
  share_contact_via_email: "Lampirkan ke email baru",
  share_contact_device: "Bagikan ke aplikasi lain",
  trash_days_left: "{{count}} hari tersisa",
  trash_days_left_one: "{{count}} hari tersisa",
  undo_change: "Urungkan perubahan",
  biometry_fingerprint: "sidik jari",
  biometry_face_recognition: "pengenalan wajah",
  biometry_iris: "iris",
  biometry_generic: "biometrik",
  share_via: "Bagikan melalui",
  zip_archive: "Arsip ZIP",
} satisfies Partial<Translations["common"]>;

const settings_id_additional = {
  plan_required_for_quiet_hours: "Paket {{plan}} diperlukan untuk Jam Tenang",
  plan_required_for_remove_branding:
    "Paket {{plan}} diperlukan untuk menghapus merek Aster",
  plan_required_for_vacation_reply:
    "Paket {{plan}} diperlukan untuk balasan saat liburan",
  plan_required_for_directories:
    "Paket {{plan}} diperlukan untuk direktori alias",
  plan_required_for_contact_merge:
    "Paket {{plan}} diperlukan untuk menggabungkan kontak duplikat",
  plan_required_for_key_rotation:
    "Paket {{plan}} diperlukan untuk rotasi kunci khusus",
  plan_required_for_encrypted_export:
    "Paket {{plan}} diperlukan untuk ekspor terenkripsi",
  plan_required_for_mta_sts: "Paket {{plan}} diperlukan untuk hosting MTA-STS",
  plan_required_for_locked_folders:
    "Paket {{plan}} diperlukan untuk folder yang dilindungi kata sandi",
  plan_required_for_dedicated_support:
    "Paket {{plan}} diperlukan untuk dukungan khusus",
  plan_required_for_early_access: "Paket {{plan}} diperlukan untuk akses awal",
  plan_required_for_receipt_tracking:
    "Paket {{plan}} diperlukan untuk pelacakan tanda terima dan pengiriman",
  plan_required_for_primary_renames:
    "Paket {{plan}} diperlukan untuk mengubah alamat utama",
  plan_required_for_display_address:
    "Paket {{plan}} diperlukan untuk memilih alamat tampilan",
  plan_required_for_sender_pinning:
    "Paket {{plan}} diperlukan untuk menyematkan pengirim",
  plan_required_for_reverse_contacts:
    "Paket {{plan}} diperlukan untuk lebih banyak kontak terbalik",
  upgrade_modal_description_specific:
    "Anda telah mencapai batas {{resource}} pada paket {{plan}}. Tingkatkan paket untuk mendapatkan lebih banyak.",
  upgrade_modal_description_generic:
    "Anda telah mencapai batas pada paket saat ini. Tingkatkan paket untuk mendapatkan lebih banyak.",
  usage_linked_accounts: "Akun yang masuk",
  upgrade_linked_accounts_note:
    "Akun Anda tidak terpengaruh. Batas ini menentukan jumlah akun yang dapat tetap masuk di perangkat ini secara bersamaan.",
  upgrade_linked_accounts_link: "Pelajari cara kerja beberapa akun",
  upgrade_generic_resource: "Batas paket",
  upgrade_perk_storage:
    "Lebih banyak penyimpanan untuk email selama bertahun-tahun",
  upgrade_perk_aliases: "Lebih banyak alias dan domain khusus",
  upgrade_perk_domains: "Filter, tanda tangan, dan templat lanjutan",
  upgrade_perk_features:
    "Balasan saat liburan, pengiriman terjadwal, dan lainnya",
  upgrade_view_plans: "Lihat paket",
  upgrade_buy_storage: "Beli penyimpanan",
  upgrade_inline_card_title: "Anda telah mencapai batas paket",
  upgrade_inline_card_description:
    "Untuk menambah ruang, tingkatkan paket atau hapus beberapa item.",
  promo_code: "Kode promo",
  promo_code_placeholder: "Masukkan kode promo",
  apply_promo: "Terapkan",
  promo_applied: "Kode promo diterapkan",
  promo_invalid: "Kode promo ini tidak valid. Periksa kode lalu coba lagi.",
  promo_expired: "Kode promo ini sudah tidak berlaku.",
  promo_already_used: "Anda sudah menggunakan kode promo ini di akun Anda.",
  promo_discount_percent: "Diskon {{value}}%",
  promo_discount_fixed: "Potongan ${{value}}",
  promo_validating: "Memvalidasi...",
  promo_applying: "Menerapkan...",
  promo_apply: "Terapkan",
  promo_then_reverts:
    "Setelah {{months}} bulan, harga kembali menjadi {{price}}{{interval}}",
  promo_once_reverts:
    "Hanya berlaku untuk {{period}} Anda, lalu harga kembali menjadi {{price}}{{interval}}",
  promo_forever: "Berlaku selama langganan aktif",
  discount_first_year: "Tahun pertama",
  discount_first_month: "Bulan pertama",
  checkout_title: "Selesaikan pembelian",
  checkout_term_title: "Durasi langganan",
  checkout_term_save: "Hemat {{amount}}",
  checkout_term_per_month: "{{amount}}/bulan",
  checkout_term_crypto_only: "Khusus kripto",
  billing_onion_card_notice:
    "Untuk membayar dengan kartu, masuk ke app.astermail.org. Pembayaran melalui alamat ini menggunakan kripto.",
  checkout_card_term_unavailable:
    "Paket 2 tahun hanya tersedia jika Anda membayar dengan kripto.",
  checkout_term_total: "Total {{amount}}",
  checkout_method_description: "Pilih cara pembayaran yang Anda inginkan.",
  checkout_method_card_note:
    "Diperpanjang otomatis hingga Anda membatalkannya.",
  checkout_method_crypto_note:
    "Bayar sekali untuk durasi yang Anda pilih. Tidak ada perpanjangan otomatis.",
  checkout_method_title: "Metode pembayaran",
  checkout_description: "Masukkan detail pembayaran untuk berlangganan.",
  autorenew_notice:
    "Langganan Anda diperpanjang otomatis sebesar {amount} hingga Anda membatalkannya. Untuk menghindari tagihan berikutnya, batalkan di Pengaturan sebelum tanggal perpanjangan.",
  autorenew_notice_short:
    "Paket Anda diperpanjang otomatis saat membayar dengan kartu. Untuk menghindari tagihan berikutnya, batalkan di Pengaturan sebelum tanggal perpanjangan.",
  payment_complete: "Pembayaran selesai",
  payment_success: "Pembayaran berhasil",
  billing_checkout_cancelled:
    "Pembayaran dibatalkan. Tidak ada biaya yang ditagihkan. Anda dapat mencoba lagi kapan saja melalui Pengaturan.",
  upgrade_resume_title: "Selesaikan peningkatan paket Anda",
  upgrade_resume_description:
    "Anda meninggalkan halaman pembayaran sebelum membayar. Lanjutkan dari langkah terakhir.",
  payment_failed:
    "Metode pembayaran Anda tidak berhasil ditagih. Coba lagi atau perbarui metode pembayaran di Pengaturan > Penagihan.",
  finish_plan_setup_title: "Selesaikan penyiapan paket {{plan}} Anda",
  finish_plan_setup_message:
    "Anda menutup halaman pembayaran sebelum membayar. Akun Anda akan tetap menggunakan paket gratis hingga proses selesai.",
  finish_plan_setup_action: "Selesaikan penyiapan",
  yearly_switch_title:
    "Beralih ke paket tahunan dan hemat {{amount}} per tahun",
  yearly_switch_body:
    "Saat ini Anda membayar {{monthly}} per bulan. Dengan paket tahunan, biayanya setara dengan {{yearly_monthly}} per bulan, dan tagihan berikutnya akan disesuaikan dengan waktu yang sudah Anda bayar.",
  yearly_switch_action: "Beralih ke paket tahunan",
  win_back_offer_title: "Diskon {{discount}} Anda masih tersedia",
  win_back_offer_expires_today:
    "Hari ini adalah hari terakhir untuk menggunakannya.",
  win_back_offer_expires_tomorrow: "Penawaran berakhir besok.",
  win_back_offer_expires_in: "Penawaran berakhir dalam {{days}} hari.",
  win_back_offer_auto_applied:
    "Diskon sudah ditambahkan ke akun Anda, jadi akan diterapkan otomatis saat pembayaran. Kode {{code}}.",
  win_back_offer_action: "Pilih paket",
  payment_activation_pending:
    "Pembayaran Anda berhasil, tetapi paket belum aktif. Segarkan halaman sebentar lagi. Jika tetap belum aktif, hubungi dukungan.",
  payment_processing_delayed:
    "Pembayaran Anda sedang diproses. Aktivasi mungkin memerlukan waktu beberapa saat.",
  payment_details: "Detail pembayaran",
  card_number: "Nomor kartu",
  card_expiry: "Tanggal kedaluwarsa",
  card_cvc: "Kode keamanan",
  cardholder_name: "Nama pada kartu",
  billing_postal: "Kode pos",
  processing_payment: "Memproses pembayaran...",
  subscribe_now: "Berlangganan sekarang",
  stripe_secure_notice:
    "Dilindungi oleh Stripe. Informasi pembayaran Anda dienkripsi.",
  preparing_checkout: "Menyiapkan pembayaran...",
  first_addon_discount_applied:
    "{{months}} bulan pertama Anda mendapat diskon {{percent}}%",
  first_addon_discount_applied_singular:
    "Bulan pertama Anda mendapat diskon {{percent}}%",
  credits_will_be_applied:
    "Kredit sebesar {{amount}} akan diterapkan saat pembayaran",
  checkout_method_card: "Kartu",
  checkout_method_wallet: "Apple Pay / Google Pay",
  checkout_method_sepa: "SEPA",
  checkout_method_cashapp: "Cash App",
  checkout_method_crypto: "Kripto",
  crypto_pay_now: "Bayar dengan kripto",
  crypto_select_term:
    "Pilih durasi. Anda akan ditagih sekali dalam USDC, dan paket tetap aktif hingga akhir durasi. Tidak ada perpanjangan otomatis.",
  cashapp_redirect_notice:
    "Anda akan dialihkan ke Cash App untuk menyetujui pembayaran ini. Kembali ke sini setelah menyetujui untuk menyelesaikan proses.",
  checkout_card_number: "Nomor kartu",
  checkout_card_expiry: "Kedaluwarsa",
  checkout_card_cvc: "CVC",
  checkout_cardholder_name: "Nama pemegang kartu",
  checkout_iban: "IBAN",
  checkout_billing_email: "Email penagihan",
  checkout_billing_postal: "Kode pos",
  checkout_pay_now: "Bayar sekarang",
  stripe_not_configured: "Sistem pembayaran belum dikonfigurasi.",
  try_again: "Coba lagi",
  view_all_features: "Lihat semua fitur",
  plan_everything_in: "Semua yang ada di {{plan}}, ditambah",
  compare_features_show: "Bandingkan fitur berdasarkan paket",
  compare_features_hide: "Sembunyikan perbandingan",
  plan_compare_included: "Termasuk",
  plan_compare_not_included: "Tidak termasuk",
  compare_plans: "Bandingkan semua paket",
  feature: "Fitur",
  manage_payment_methods: "Kelola metode pembayaran",
  payment_methods_title: "Metode pembayaran",
  payment_methods_description: "Kelola metode pembayaran yang tersimpan",
  add_payment_method: "Tambahkan metode pembayaran",
  default_card: "Bawaan",
  card_expires: "Kedaluwarsa",
  adding_card: "Menambahkan...",
  card_added: "Metode pembayaran ditambahkan",
  payment_retry_succeeded: "Pembayaran Anda berhasil. Paket Anda tetap aktif.",
  payment_retry_failed:
    "Bank Anda menolak kartu tersebut. Coba metode pembayaran lain.",
  card_removed: "Metode pembayaran dihapus",
  default_updated: "Metode pembayaran default diperbarui",
  payment_settled:
    "Metode pembayaran default diperbarui. Saldo tertunggak Anda telah dibayar.",
  payment_still_due:
    "Kartu Anda tersimpan, tetapi saldo tertunggak belum dibayar. Coba kartu lain agar paket tetap aktif.",
  no_payment_methods: "Tidak ada metode pembayaran yang tersimpan",
  save_card: "Simpan kartu",
  cancel_reason_title: "Sebelum Anda pergi",
  cancel_reason_description:
    "Apa alasan Anda membatalkan? Ini opsional dan membantu kami meningkatkan layanan.",
  cancel_reason_too_expensive: "Terlalu mahal",
  cancel_reason_not_using: "Saya tidak cukup sering menggunakannya",
  cancel_reason_missing_feature: "Fitur yang saya butuhkan tidak tersedia",
  cancel_reason_switched_provider: "Beralih ke penyedia lain",
  cancel_reason_bugs: "Terlalu banyak bug atau masalah",
  cancel_reason_privacy_trust: "Kekhawatiran tentang privasi atau kepercayaan",
  cancel_reason_just_testing: "Saya hanya sedang mencobanya",
  cancel_reason_other: "Alasan lain",
  cancel_reason_delivery_problems: "Masalah pengiriman email",
  cancel_reason_payment_issue: "Masalah pembayaran atau tagihan",
  cancel_reason_no_auto_renew: "Saya tidak ingin perpanjangan otomatis",
  cancel_reason_duplicate_account: "Saya punya akun Aster lain",
  cancel_reason_placeholder_delivery_problems:
    "Pesan mana yang gagal terkirim atau tidak sampai?",
  cancel_reason_placeholder_payment_issue:
    "Apa yang salah dengan pembayarannya?",
  cancel_reason_placeholder_no_auto_renew:
    "Bagaimana Anda lebih suka membayar?",
  cancel_reason_placeholder_duplicate_account:
    "Mengapa Anda mempertahankan akun yang lain?",
  cancel_reason_text_placeholder:
    "Ada hal lain yang ingin Anda sampaikan? (opsional)",
  cancel_reason_placeholder_too_expensive:
    "Harga berapa yang menurut Anda wajar?",
  cancel_reason_placeholder_not_using:
    "Apa yang dapat membuat layanan ini menjadi bagian dari rutinitas Anda?",
  cancel_reason_placeholder_missing_feature: "Fitur apa yang Anda butuhkan?",
  cancel_reason_placeholder_switched_provider:
    "Layanan apa yang Anda gunakan sekarang, dan apa yang membuat Anda memilihnya?",
  cancel_reason_placeholder_bugs: "Masalah apa yang paling mengganggu Anda?",
  cancel_reason_placeholder_privacy_trust: "Apa yang menimbulkan kekhawatiran?",
  cancel_reason_placeholder_just_testing:
    "Apa yang ingin Anda ketahui saat mencobanya?",
  cancel_reason_placeholder_other:
    "Apa alasan Anda memutuskan untuk membatalkan?",
  cancel_not_cancellable:
    "Langganan ini tidak dapat dibatalkan melalui aplikasi. Hubungi dukungan untuk membatalkannya.",
  cancel_failed:
    "Paket Anda tidak dibatalkan. Penagihan Anda tidak berubah, jadi Anda dapat mencoba lagi.",
  cancel_reason_continue: "Lanjutkan",
  cancel_impact_title: "Perubahan setelah Anda membatalkan",
  cancel_impact_description:
    "Paket Anda tetap aktif hingga {{date}}. Setelah itu:",
  cancel_impact_description_nodate: "Saat periode penagihan saat ini berakhir:",
  cancel_impact_loading: "Memeriksa perubahan pada akun Anda...",
  cancel_impact_unavailable:
    "Detail tidak dapat dimuat. Anda tetap dapat membatalkan.",
  cancel_impact_storage:
    "Penyimpanan turun dari {{current}} menjadi {{after}}.",
  cancel_impact_storage_over:
    "Anda menggunakan {{used}}, melebihi batas tersebut. Selama penggunaan Anda masih melebihi batas, email masuk akan ditolak, dan setelah 7 hari penolakan menjadi permanen.",
  cancel_impact_aliases:
    "{{count}} alias akan berhenti menerima email setelah {{days}} hari.",
  cancel_impact_aliases_one:
    "{{count}} alias akan berhenti menerima email setelah {{days}} hari.",
  cancel_impact_domains: "{{count}} domain khusus akan ditangguhkan.",
  cancel_impact_domains_one: "{{count}} domain khusus akan ditangguhkan.",
  cancel_impact_catch_all: "Alamat catch-all akan dinonaktifkan.",
  cancel_impact_templates: "{{count}} templat email akan dinonaktifkan.",
  cancel_impact_templates_one: "{{count}} templat email akan dinonaktifkan.",
  cancel_impact_signatures: "{{count}} tanda tangan akan dinonaktifkan.",
  cancel_impact_signatures_one: "{{count}} tanda tangan akan dinonaktifkan.",
  cancel_impact_family:
    "{{count}} anggota keluarga akan memasuki masa tenggang {{days}} hari.",
  cancel_impact_family_one:
    "{{count}} anggota keluarga akan memasuki masa tenggang {{days}} hari.",
  cancel_impact_family_addresses:
    "{{count}} alamat keluarga yang dicadangkan akan dilepas.",
  cancel_impact_family_addresses_one:
    "{{count}} alamat keluarga yang dicadangkan akan dilepas.",
  cancel_impact_features: "{{count}} fitur berbayar akan dinonaktifkan.",
  cancel_impact_features_one: "{{count}} fitur berbayar akan dinonaktifkan.",
  cancel_impact_reactivate_hint:
    "Tidak ada yang dihapus. Berlangganan kembali akan memulihkan hal-hal yang dinonaktifkan, sesuai batas paket baru Anda.",
  cancel_impact_continue: "Lanjutkan pembatalan",
  cancel_offer_yearly_title: "Bayar tahunan saja",
  cancel_offer_yearly_description:
    "Anda dapat mempertahankan paket dan membayar lebih murah dengan penagihan setahun sekali.",
  cancel_offer_both_title: "Cara untuk membayar lebih murah",
  cancel_offer_both_description:
    "Anda dapat membayar tahunan untuk paket saat ini atau beralih ke paket yang lebih murah dan tetap mempertahankan akun.",
  cancel_offer_yearly_body:
    "Pertahankan {{plan}} dengan biaya {{price}} per bulan, ditagih setiap tahun. Anda menghemat {{amount}} per tahun dibandingkan penagihan bulanan.",
  cancel_offer_yearly_heading: "{{plan}}, ditagih setiap tahun",
  cancel_offer_per_month: "per bulan",
  cancel_offer_yearly_billed:
    "Ditagih sebesar {{total}} sekali setahun. Anda menghemat {{amount}} dibandingkan penagihan bulanan.",
  cancel_offer_downgrade_detail:
    "Email, alias, dan pengaturan Anda tetap seperti semula.",
  cancel_offer_save_badge: "Hemat {{amount}}",
  cancel_offer_title: "Pilih paket yang lebih kecil",
  cancel_offer_description:
    "Anda dapat beralih ke paket yang lebih murah dan tetap mempertahankan akun.",
  cancel_offer_body:
    "{{plan}} seharga {{price}} per bulan. Email, alias, dan pengaturan Anda tetap seperti semula.",
  cancel_offer_switch: "Beralih ke {{plan}}",
  cancel_offer_hint:
    "Apa pun yang melebihi batas paket yang lebih kecil akan dinonaktifkan seperti saat Anda membatalkan langganan.",
  cancel_offer_continue: "Lanjutkan pembatalan",
  cancel_now: "Batalkan langganan",
  cancel_see_options: "Lihat cara mempertahankan paket saya",
  public_cancel_title: "Batalkan paket Anda",
  public_cancel_description:
    "Untuk membatalkan paket tanpa masuk, masukkan alamat akun. Anda akan menerima email berisi tautan konfirmasi.",
  public_cancel_address_label: "Alamat Aster Mail",
  public_cancel_submit: "Kirim tautan pembatalan",
  public_cancel_done_title: "Periksa kotak masuk Anda",
  public_cancel_done_body:
    "Jika alamat ini memiliki paket yang dapat dibatalkan di sini, tautan konfirmasi akan dikirim ke kotak masuk dan email pemulihannya. Buka tautan dalam 24 jam untuk menyelesaikan pembatalan.",
  public_cancel_store_note:
    "Jika Anda berlangganan melalui Google Play atau App Store, batalkan melalui pengaturan langganan di toko tersebut.",
  public_cancel_invalid: "Masukkan alamat yang valid.",
  public_cancel_error: "Permintaan Anda tidak berhasil diproses. Coba lagi.",
  public_cancel_rate_limited: "Terlalu banyak permintaan. Coba lagi nanti.",
  public_cancel_sign_in: "Masuk saja",
  public_cancel_reason_label: "Alasan pembatalan (opsional)",
  public_cancel_confirm_title: "Konfirmasi pembatalan",
  public_cancel_ends_on: "Paket {{plan}} Anda berakhir pada {{date}}.",
  public_cancel_ends_period:
    "Paket {{plan}} Anda berakhir pada akhir periode penagihan saat ini.",
  public_cancel_confirm_note:
    "Anda tetap dapat menggunakan semua fitur hingga saat itu, dan tidak akan ditagih lagi.",
  public_cancel_confirm_button: "Batalkan paket saya",
  public_cancel_keep: "Pertahankan paket saya",
  public_cancel_alternatives:
    "Untuk menjeda paket atau beralih ke harga yang lebih rendah, masuk dan buka Penagihan.",
  public_cancel_confirmed_title: "Paket Anda dibatalkan",
  public_cancel_confirmed_note:
    "Email konfirmasi sedang dikirim ke kotak masuk Anda. Jika ingin mempertahankan paket, masuk, buka Penagihan, lalu klik Aktifkan kembali.",
  public_cancel_already_title: "Paket ini sudah dibatalkan",
  public_cancel_link_invalid_title: "Tautan ini tidak berlaku lagi",
  public_cancel_link_invalid_body:
    "Tautan pembatalan hanya dapat digunakan sekali dan kedaluwarsa setelah 24 jam. Untuk mendapatkan tautan baru, masukkan alamat Anda lagi.",
  public_cancel_request_again: "Dapatkan tautan baru",
  pause_offer_title: "Jeda paket Anda saja",
  pause_offer_description:
    "Beristirahat hingga 3 bulan tanpa kehilangan apa pun.",
  pause_offer_body:
    "Anda tetap memiliki {{plan}} hingga {{date}}. Selama paket dijeda, Anda tidak ditagih, akun menggunakan batas paket gratis, dan alamat Anda tetap menerima email. Tidak ada yang dihapus.",
  pause_offer_length_label: "Durasi jeda",
  pause_length_1: "1 bulan",
  pause_length_2: "2 bulan",
  pause_length_3: "3 bulan",
  pause_offer_resume_on: "Penagihan dilanjutkan secara otomatis pada {{date}}.",
  pause_offer_action: "Jeda saja",
  pause_offer_scheduled_toast:
    "Jeda paket dijadwalkan. Penagihan dilanjutkan pada {{date}}.",
  pause_offer_failed: "Paket Anda tidak dapat dijeda. Coba lagi.",
  save_offer_title: "Pilih harga yang lebih rendah",
  save_offer_description:
    "Anda dapat mempertahankan paket dan membayar lebih murah untuk sementara.",
  save_offer_body:
    "Pertahankan {{plan}} dengan diskon {{percent}}% untuk {{count}} pembayaran bulanan berikutnya. Email, alamat, dan pengaturan Anda tetap seperti semula.",
  save_offer_body_one:
    "Pertahankan {{plan}} dengan diskon {{percent}}% untuk pembayaran bulanan berikutnya. Email, alamat, dan pengaturan Anda tetap seperti semula.",
  save_offer_action: "Pertahankan paket saya dengan diskon {{percent}}%",
  save_offer_hint:
    "Setelah diskon berakhir, paket Anda diperpanjang dengan harga normal. Penawaran ini hanya tersedia sekali per akun.",
  save_offer_applied_toast:
    "Diskon aktif. Anda membayar {{percent}}% lebih murah untuk {{count}} pembayaran bulanan berikutnya.",
  save_offer_applied_toast_one:
    "Diskon aktif. Anda membayar {{percent}}% lebih murah untuk pembayaran bulanan berikutnya.",
  save_offer_failed: "Diskon tidak dapat diterapkan. Coba lagi.",
  pause_cancel_note:
    "Paket Anda sedang dijeda, jadi pembatalan langsung berlaku dan penagihan tidak akan dilanjutkan.",
  pause_scheduled_title: "Jeda dijadwalkan",
  pause_scheduled_body:
    "Paket Anda dijeda pada {{start}} dan penagihan dilanjutkan pada {{end}}. Hingga saat itu, tidak ada perubahan.",
  pause_active_title: "Dijeda hingga {{date}}",
  pause_active_body:
    "Anda tidak ditagih selama paket dijeda, dan akun menggunakan batas paket gratis. Email, alamat, dan pengaturan Anda tetap seperti semula.",
  pause_resume_action: "Lanjutkan",
  pause_cancel_scheduled_action: "Batalkan jeda",
  pause_resumed_toast: "Paket Anda aktif kembali.",
  pause_schedule_cleared_toast:
    "Jeda dibatalkan, dan paket Anda diperpanjang seperti biasa.",
  pause_resume_failed: "Paket Anda tidak dapat dilanjutkan. Coba lagi.",
  cancel_final_title: "Konfirmasi pembatalan",
  cancel_final_description:
    "Paket {{plan}} Anda tetap aktif hingga {{date}} dan tidak akan diperpanjang setelah itu.",
  cancel_final_description_nodate:
    "Paket {{plan}} Anda tetap aktif hingga akhir periode penagihan saat ini dan tidak akan diperpanjang setelah itu.",
  cancel_final_confirm: "Batalkan paket saya",
  cancel_confirm_title: "Batalkan langganan",
  cancel_confirm_description:
    "Batalkan langganan Anda? Paket tetap aktif hingga akhir periode penagihan saat ini.",
  cancel_enter_password: "Masukkan kata sandi untuk mengonfirmasi pembatalan:",
  cancel_password_placeholder: "Masukkan kata sandi",
  cancel_confirm_button: "Batalkan langganan",
  cancel_password_required:
    "Kata sandi Anda digunakan untuk mengonfirmasi bahwa Anda ingin membatalkan.",
  cancel_password_error:
    "Paket Anda tidak dapat dibatalkan. Periksa kata sandi dan coba lagi. Paket dan penagihan Anda tidak berubah.",
  credits: "Kredit",
  credits_description:
    "Dapatkan kredit melalui referral, kode promo, dan kartu hadiah. Kredit dapat digunakan untuk membayar perpanjangan paket.",
  credit_balance: "Saldo kredit",
  use_credits_for_renewals: "Gunakan kredit untuk perpanjangan",
  use_credits_for_renewals_description:
    "Terapkan saldo kredit secara otomatis untuk perpanjangan paket dan add-on. Jika saldo tidak mencukupi untuk seluruh jumlah, sisanya ditagihkan ke metode pembayaran Anda.",
  credits_toggle_updated: "Pengaturan kredit diperbarui",
  credits_toggle_failed:
    "Pengaturan ini tidak dapat disimpan. Coba lagi. Nilai sebelumnya masih aktif.",
  credits_earn_first: "Dapatkan kredit untuk mengaktifkan ini",
  recent_transactions: "Transaksi terbaru",
  view_all_transactions: "Lihat semua",
  no_credits_yet:
    "Belum ada kredit. Dapatkan kredit melalui referral atau kartu hadiah.",
  credit_type_referral_reward: "Referral",
  credit_type_referral_commission: "Komisi",
  credit_type_admin_grant: "Bonus",
  credit_type_promo: "Promo",
  credit_type_renewal_deduction: "Perpanjangan",
  credit_type_reversal: "Pembalikan",
  credit_type_purchase: "Pembelian",
  credit_type_install_android: "Instalasi Android",
  credit_type_install_desktop: "Instalasi desktop",
  credit_type_install_ios: "Instalasi iOS",
  credit_type_refunded: "Dikembalikan",
  credit_type_spent: "Digunakan",
  credit_type_clawback: "Penarikan kembali",
  credit_type_admin_removal: "Penghapusan",
  credit_type_crypto_overpayment: "Kelebihan pembayaran",
  credit_type_crypto_overpayment_reversal: "Pembalikan kelebihan pembayaran",
  credit_type_prepaid_switch_residual: "Perubahan paket",
  credit_type_prepaid_switch_residual_reversal: "Pembalikan perubahan paket",
  top_up_credits: "Isi saldo kredit",
  top_up_credits_description:
    "Tambahkan kredit ke akun Anda. Kredit diterapkan secara otomatis untuk perpanjangan paket.",
  credit_packages_loading: "Memuat paket...",
  credit_packages_failed: "Paket kredit tidak dapat dimuat.",
  credit_package_bonus: "+{{ bonus }} bonus",
  credit_package_total: "Total {{ total }}",
  buy_credits: "Beli kredit",
  buy_credits_crypto: "Bayar dengan kripto",
  buying_credits: "Mengalihkan...",
  credit_purchase_error: "Pembayaran tidak dapat dimulai. Coba lagi.",
  credit_pay_card: "Kartu",
  credit_pay_crypto: "Kripto",
  credits_added_to_account: "Kredit telah ditambahkan ke akun Anda.",
  in_credits: "dalam kredit",
  credit_transactions: "Transaksi kredit",
  academic_discount_title: "Diskon mahasiswa dan jurnalis",
  academic_discount_description:
    "Diskon 30% untuk paket individu bagi mahasiswa dan jurnalis terverifikasi.",
  academic_intro:
    "Verifikasi alamat email akademik Anda untuk mendapatkan kode diskon pribadi 30% untuk paket Star, Nova, dan Supernova.",
  academic_email_placeholder: "you@university.edu",
  academic_send_verification: "Kirim verifikasi",
  academic_sending: "Mengirim...",
  academic_verification_sent:
    "Email verifikasi terkirim. Periksa kotak masuk email akademik Anda.",
  academic_pending_title: "Menunggu verifikasi",
  academic_pending_description:
    "Kami mengirim tautan verifikasi ke email akademik Anda. Tautan akan kedaluwarsa dalam 24 jam.",
  academic_resend: "Kirim ulang email",
  academic_resend_cooldown: "Kirim ulang dalam {{ seconds }} d",
  academic_code_ready_title: "Kode diskon Anda",
  academic_use_at_checkout:
    "Kode diterapkan secara otomatis saat pembayaran. Anda juga dapat memasukkannya secara manual.",
  academic_terms:
    "Diskon 30% selama 12 bulan untuk paket individu. Gunakan dalam 90 hari.",
  academic_verified_toast:
    "Email akademik terverifikasi. Kode diskon Anda siap digunakan.",
  academic_failed_toast:
    "Email Anda tidak dapat diverifikasi. Tautan mungkin sudah kedaluwarsa. Minta tautan baru.",
  academic_invalid_email:
    "Gunakan alamat email akademik, misalnya yang berakhiran .edu atau .ac.uk. Jika universitas Anda menggunakan domain lain, hubungi dukungan.",
  academic_email_in_use:
    "Email akademik ini sudah digunakan untuk mendapatkan diskon.",
  academic_request_failed: "Email verifikasi tidak dapat dikirim. Coba lagi.",
  academic_copy_failed: "Kode tidak dapat disalin.",
  academic_captcha_required: "Selesaikan verifikasi captcha.",
  academic_captcha_unavailable:
    "Aster Mail tidak dapat memverifikasi permintaan Anda saat ini. Coba lagi nanti atau ajukan diskon melalui web.",
  academic_too_many_attempts:
    "Anda telah mengirim terlalu banyak permintaan verifikasi. Coba lagi nanti.",
  academic_no_pending_request:
    "Permintaan verifikasi Anda tidak lagi tertunda. Masukkan kembali email akademik Anda.",
  academic_journalist_hint:
    "Jurnalis? Hubungi dukungan dengan bukti identitas pers untuk mendapatkan kode.",
  refer_a_friend: "Ajak teman",
  referral_program: "Program referral",
  referral_program_description:
    "Undang teman ke Aster Mail. Anda berdua akan mendapat tambahan penyimpanan {{ amount }} setelah mereka mulai menggunakan akun.",
  your_referral_link: "Tautan referral Anda",
  copy_link: "Salin tautan",
  link_copied: "Tautan disalin ke papan klip",
  total_referrals: "Total referral",
  pending_referrals: "Menunggu",
  completed_referrals: "Selesai",
  credits_earned: "Kredit yang diperoleh",
  referral_how_it_works: "Cara kerjanya",
  referral_step_share:
    "Bagikan tautan undangan kepada teman, keluarga, atau rekan kerja.",
  referral_step_signup:
    "Mereka membuat akun melalui tautan Anda dan mulai menggunakannya.",
  referral_step_earn:
    "Anda masing-masing mendapat tambahan penyimpanan {{ amount }}, hingga batas {{ max }}.",
  referral_rewards: "Hadiah",
  credits_title: "Kredit",
  credits_subtitle:
    "Dapatkan kredit Aster dengan menyelesaikan berbagai tugas.",
  credits_balance_label: "Saldo tersedia",
  credits_balance_note:
    "Kredit otomatis digunakan untuk pembelian dan perpanjangan paket berbayar.",
  credits_shop_plans: "Lihat paket",
  credit_task_refer_title: "Ajak teman ke Aster",
  credit_task_refer_hint:
    "Dapatkan persentase dari setiap pembayaran yang dilakukan teman setelah mereka berlangganan.",
  credit_task_refer_cta: "Undang",
  credit_task_ios_title: "Unduh aplikasi Aster untuk iOS",
  credit_task_ios_hint_coming: "Segera hadir",
  credit_task_earned: "Diperoleh",
  referral_not_eligible: "Referral tidak tersedia saat ini.",
  referral_not_eligible_description: "Coba lagi nanti.",
  referral_loading: "Memuat informasi referral...",
  referral_history: "Riwayat referral",
  no_referrals_yet: "Belum ada undangan. Bagikan tautan Anda untuk memulai.",
  referral_status_pending: "Menunggu",
  referral_status_completed: "Selesai",
  referral_reward_info:
    "Anda dan teman Anda masing-masing mendapat tambahan penyimpanan {{ amount }}. Penyimpanan akan ditambahkan setelah mereka menggunakan akun selama beberapa hari, dan tetap ada di akun Anda selama mereka terus menggunakan Aster Mail.",
  referral_commission_info:
    "Anda memperoleh {{ percent }}% dari setiap pembayaran yang dilakukan oleh orang yang Anda referensikan, selama mereka tetap berlangganan.",
  referral_max_credits: "Penghasilan maksimum: {{ value }} per tahun",
  referral_gauge_earned_label: "Diperoleh",
  total_earned: "Total diperoleh",
  send_referral_to_contacts: "Email ke semua kontak",
  referral_email_subject: "Coba Aster Mail",
  referral_email_body:
    "Hai,\n\nSaya sudah menggunakan Aster Mail selama beberapa waktu dan sangat menyukainya. Email Anda disimpan dalam keadaan terenkripsi dengan kunci yang hanya Anda pegang, sehingga orang yang mengelola layanan ini tidak dapat membaca kotak surat Anda.\n\nJika ingin mencobanya, berikut tautan undangan saya:\n\n{{ referral_link }}\n\nKita berdua akan mendapatkan tambahan penyimpanan sebesar {{ amount }} setelah Anda mulai menggunakannya, jadi Anda juga mendapatkan manfaatnya.\n\nSalam,",
  referral_no_contacts:
    "Tidak ada kontak yang ditemukan. Tambahkan kontak terlebih dahulu.",
  referral_loading_contacts: "Memuat kontak...",
  referral_your_discount: "Diskon Anda",
  referral_discount_active: "Aktif",
  referral_discount_redeemed: "Digunakan",
  referral_discount_expired: "Kedaluwarsa",
  referral_discount_auto_apply:
    "Diterapkan secara otomatis saat pembayaran. Anda tidak perlu memasukkannya.",
  referral_discount_expires: "Kedaluwarsa {{ date }}",
  invite_friends: "Undang teman",
  invite_sidebar_earned: "Diperoleh {{ amount }}",
  referral_storage_headline:
    "Dapatkan tambahan penyimpanan {{ amount }} untuk setiap teman yang bergabung",
  referral_storage_subhead:
    "Teman Anda juga mendapat {{ amount }}. Penyimpanan akan ditambahkan setelah mereka mulai menggunakan akun, hingga batas {{ max }}.",
  referral_storage_earned_badge: "Diperoleh {{ amount }}",
  referral_active_referrals: "Aktif",
  referral_share_button: "Bagikan undangan",
  referral_show_qr: "Tampilkan kode QR",
  referral_hide_qr: "Sembunyikan kode QR",
  referral_qr_hint: "Arahkan kamera ponsel ke kode ini untuk membuka undangan.",
  referral_qr_alt: "Kode QR untuk tautan undangan Aster Mail Anda",
  referral_share_title: "Bergabunglah dengan saya di Aster Mail",
  referral_share_message:
    "Saya menggunakan Aster Mail untuk email terenkripsi ujung ke ujung. Bergabunglah melalui tautan saya dan kita berdua mendapat tambahan penyimpanan {{ amount }}.",
  referral_shared: "Undangan dibagikan",
  referral_message_copied: "Pesan undangan disalin",
  referral_bonus_gauge_label: "Penyimpanan yang diperoleh",
  referral_bonus_max: "Maksimum: {{ value }}",
  referral_status_active: "Aktif",
  referral_email_all_contacts_hint:
    "Mengirim satu pesan ke setiap kontak di buku alamat Anda.",
  referral_claim_title: "Anda diundang?",
  referral_claim_description:
    "Masukkan kode dari undangan Anda dan Anda berdua akan mendapat tambahan penyimpanan {{ amount }}. Anda memiliki waktu hingga {{ date }} untuk menambahkannya.",
  referral_claim_placeholder: "Kode undangan",
  referral_claim_button: "Tambahkan kode",
  referral_claim_success:
    "Undangan ditambahkan. Penyimpanan Anda akan bertambah setelah Anda menggunakan Aster Mail selama beberapa hari.",
  referral_claim_invalid: "Kode undangan tersebut tidak valid.",
  referral_commission_headline:
    "Dapatkan {{ percent }}% dari setiap pembayaran teman Anda",
  referral_commission_subhead:
    "Bagikan tautan Anda. Setelah teman berlangganan, Anda mendapat bagian dari setiap pembayaran yang mereka lakukan selama tetap berlangganan.",
  referral_step_earn_commission:
    "Setelah mereka berlangganan, Anda mendapat {{ percent }}% dari setiap pembayaran yang mereka lakukan.",
  referral_share_message_plain:
    "Saya menggunakan Aster Mail untuk email terenkripsi ujung ke ujung. Bergabunglah melalui tautan saya.",
  referral_email_body_plain:
    "Hai,\n\nSaya sudah menggunakan Aster Mail selama beberapa waktu dan sangat menyukainya. Email Anda disimpan dalam keadaan terenkripsi dengan kunci yang hanya Anda pegang, sehingga orang yang mengelola layanan ini tidak dapat membaca kotak surat Anda.\n\nJika ingin mencobanya, berikut tautan undangan saya:\n\n{{ referral_link }}\n\nSalam",
  referral_claim_window_closed:
    "Waktu untuk menambahkan kode undangan ke akun ini sudah berakhir.",
  referral_claim_already: "Akun ini sudah memiliki undangan.",
  referral_claim_self: "Anda tidak dapat menggunakan kode undangan sendiri.",
  affiliate_program: "Program afiliasi",
  partner_headline: "Dapatkan 20 hingga 30 persen dari setiap penjualan",
  partner_description:
    "Jika Anda mengelola situs ulasan, blog, kanal, atau agensi, ajukan komisi tunai sebagai pengganti kredit akun. Anda memperolehnya dari setiap pembayaran web oleh pelanggan yang Anda referensikan, selama mereka tetap berlangganan.",
  partner_apply: "Ajukan untuk mendapat lebih banyak",
  partner_contact_higher: "Tanyakan tarif lebih tinggi",
  partner_contact: "Hubungi kami",
  partner_contact_subject: "Program afiliasi",
  partner_pending_title: "Pengajuan Anda sedang ditinjau",
  partner_pending_description:
    "Anda mengajukan pada {{ date }}. Kami membalas lewat email ke alamat di pengajuan Anda.",
  partner_apply_title: "Ajukan ke program afiliasi",
  partner_apply_description:
    "Ceritakan perusahaan Anda dan cara Anda akan menampilkan Aster.",
  partner_field_company: "Perusahaan",
  partner_field_website: "Situs web",
  partner_field_contact_name: "Nama Anda",
  partner_field_contact_email: "Alamat email",
  partner_field_site_type: "Yang Anda kelola",
  partner_field_audience: "Pengunjung atau pengikut per bulan",
  partner_field_commission: "Tarif komisi",
  partner_field_plan: "Rencana Anda untuk mempromosikan Aster",
  partner_company_placeholder: "Contoh Ulasan",
  partner_contact_name_placeholder: "Dewi Lestari",
  partner_plan_placeholder:
    "Saya akan menambahkan Aster ke panduan email privat saya dan mengulasnya dalam video.",
  partner_site_type_review_site: "Situs ulasan atau perbandingan",
  partner_site_type_blog: "Blog atau publikasi",
  partner_site_type_video: "Kanal video atau media sosial",
  partner_site_type_agency: "Agensi atau konsultan",
  partner_site_type_other: "Lainnya",
  partner_audience_under_10k: "Di bawah 10.000",
  partner_audience_10k_100k: "10.000 hingga 100.000",
  partner_audience_100k_1m: "100.000 hingga 1 juta",
  partner_audience_over_1m: "Lebih dari 1 juta",
  partner_commission_20: "20 persen",
  partner_commission_30: "30 persen",
  partner_commission_higher: "Lebih dari 30 persen",
  partner_choose: "Pilih opsi",
  partner_higher_rate_hint:
    "Dalam rencana Anda, sebutkan tarif yang Anda inginkan dan audiens yang dapat Anda jangkau.",
  device_type_desktop: "Desktop",
  device_type_mobile: "Ponsel",
  device_type_web: "Browser web",
  partner_plan_hint:
    "Sertakan halaman, daftar, atau video tempat Aster akan muncul.",
  partner_apply_note:
    "Kami menggunakan data ini hanya untuk meninjau pengajuan Anda. Komisi dibatasi $5.000 per bulan kalender, dan mitra wajib mengungkapkan bahwa mereka menerimanya di mana pun mereka mempromosikan Aster.",
  partner_send: "Kirim pengajuan",
  partner_sent: "Pengajuan terkirim",
  partner_error_company: "Masukkan nama perusahaan Anda.",
  partner_error_website:
    "Masukkan alamat situs web lengkap, misalnya example.com.",
  partner_error_contact_name: "Masukkan nama Anda.",
  partner_error_choice: "Pilih opsi.",
  partner_error_plan: "Jelaskan rencana Anda dalam minimal 20 karakter.",
  partner_error_rate_limited:
    "Anda telah mencapai batas pengajuan hari ini. Coba lagi besok.",
  partner_error_send:
    "Pengajuan Anda tidak terkirim. Coba lagi, atau kirim email ke hello@astermail.org.",
  affiliate_status_title: "Status mitra afiliasi",
  affiliate_status_description:
    "Anda terdaftar dalam Program Afiliasi Aster Mail dan memperoleh komisi {{ percent }}% dari setiap pembayaran yang dilakukan oleh pelanggan yang Anda referensikan, selama mereka tetap berlangganan.",
  affiliate_commission_rate: "Tarif komisi",
  affiliate_total_earned: "Total penghasilan",
  affiliate_amount_owed: "Jumlah yang belum dibayarkan",
  affiliate_paid_out: "Sudah dibayarkan",
  affiliate_brand_badge: "Afiliasi merek",
  affiliate_your_link_label: "Tautan afiliasi Anda",
  affiliate_lifetime_cap: "Batas penghasilan bulanan: {{ value }}",
  affiliate_cap_resets_in: "Diatur ulang dalam {{ days }} hari",
  affiliate_info_hint_cap_title: "Batas penghasilan bulanan",
  affiliate_info_hint_cap:
    "Komisi afiliasi dibatasi hingga {{ value }} per bulan kalender. Setelah mencapai batas, komisi tambahan tidak akan diperoleh hingga batas diatur ulang secara otomatis pada awal bulan berikutnya, dalam {{ days }} hari.",
  affiliate_info_hint_paid_out_title: "Sudah dibayarkan",
  affiliate_info_hint_paid_out:
    "Total komisi yang telah dibayarkan kepada Anda melalui semua permintaan pencairan yang selesai. Angka ini tidak diatur ulang setiap bulan.",
  affiliate_info_hint_owed_title: "Jumlah yang belum dibayarkan",
  affiliate_info_hint_owed:
    "Saldo komisi Anda yang saat ini belum dibayarkan. Jumlah ini tersedia untuk diajukan sebagai pencairan berikutnya dan akan terus bertambah hingga Anda mengajukan pencairan.",
  affiliate_info_title: "Ketentuan program",
  affiliate_info_step_commission:
    "Komisi diperoleh sebesar {{ percent }}% dari jumlah pembayaran pelanggan, sebelum pajak dan biaya yang berlaku. Komisi ini berulang: Anda memperoleh komisi dari setiap pembayaran perpanjangan yang dilakukan pelanggan yang Anda referensikan selama mereka tetap berlangganan, bukan hanya dari pembayaran pertama.",
  affiliate_info_step_cap:
    "Total penghasilan dibatasi hingga {{ value }} per bulan kalender untuk setiap afiliasi merek. Batas diatur ulang secara otomatis pada awal setiap bulan, dan tidak ada komisi tambahan yang diperoleh setelah batas bulanan tercapai.",
  affiliate_info_step_payout:
    "Saldo tertunggak minimum $5 diperlukan untuk mengajukan pencairan. Permintaan pencairan ditinjau secara manual oleh tim kami dan, setelah disetujui, biasanya diproses dalam 3–5 hari kerja.",
  affiliate_info_step_disclosure:
    "Afiliasi merek wajib mengungkapkan secara jelas hubungan afiliasi mereka dengan Aster Mail di mana pun program ini dipromosikan, sesuai dengan peraturan pengungkapan iklan yang berlaku.",
  affiliate_info_step_tax:
    "Anda sepenuhnya bertanggung jawab untuk melaporkan dan membayar pajak yang terutang atas penghasilan afiliasi di yurisdiksi Anda.",
  affiliate_info_step_tax_reporting:
    "Jika total penghasilan komisi Anda mencapai $2.000 atau lebih dalam satu tahun kalender, kami wajib melaporkan penghasilan Anda kepada otoritas pajak yang berlaku. Untuk itu, kami memerlukan formulir W-9 (orang AS) atau W-8BEN (bukan orang AS) yang telah diisi. Pencairan berikutnya akan ditangguhkan sampai kami menerimanya. Jika formulir yang valid tidak diberikan, undang-undang pajak mungkin mewajibkan kami memotong sebagian pencairan berikutnya. Kami akan menghubungi Anda secara langsung jika ketentuan ini berlaku bagi Anda.",
  affiliate_info_step_account_binding:
    "Status afiliasi dan mitra merek hanya terhubung ke satu akun Aster Mail. Status ini tidak dapat diberikan, dialihkan, atau diduplikasi ke beberapa akun yang dimiliki individu atau entitas yang sama.",
  affiliate_info_footer_note:
    "Ketentuan ini berlaku sejak tanggal pendaftaran Anda dan dapat diperbarui secara berkala. Jika kami melakukan perubahan material yang memengaruhi tarif komisi, batas bulanan, atau ketentuan pencairan, kami akan memberi tahu Anda secara langsung (melalui aplikasi atau email) sebelum perubahan berlaku. Keikutsertaan yang berlanjut setelah pemberitahuan tersebut dianggap sebagai persetujuan atas perubahan.",
  affiliate_payout_processing_note:
    "Permintaan pencairan ditinjau secara manual dan biasanya diproses dalam 3–5 hari kerja.",
  affiliate_payout_email_subject: "Permintaan pencairan afiliasi",
  affiliate_payout_instructions:
    "Ajukan pencairan di bawah ini. Kami akan membuka email yang sudah diisi untuk hello@astermail.org.",
  affiliate_copy_template: "Ajukan pencairan",
  affiliate_template_copied: "Permintaan pencairan dibuat",
  affiliate_payout_email_body:
    "Hai,\n\nSaya ingin mengajukan pencairan komisi afiliasi saya.\n\nID permintaan: {{ request_id }}\nTarif komisi: {{ commission_percent }}%\nTotal penghasilan: {{ total_earned }}\nSudah dibayarkan: {{ total_paid_out }}\nJumlah belum dibayarkan: {{ outstanding }}\n\nMohon beri tahu saya langkah selanjutnya.\n\nTerima kasih",
  affiliate_nothing_owed:
    "Belum ada saldo yang dapat diajukan untuk pencairan.",
  affiliate_payout_request_failed:
    "Permintaan pencairan tidak dapat dibuat. Coba lagi.",
  affiliate_email_link_button: "Tautan email",
  affiliate_payout_amount_label: "Jumlah yang akan diajukan",
  affiliate_payout_amount_max: "Maks.",
  affiliate_payout_amount_invalid: "Masukkan jumlah pencairan yang valid.",
  affiliate_payout_amount_exceeds:
    "Jumlah tersebut melebihi saldo Anda yang belum dibayarkan.",
  affiliate_payout_amount_below_minimum: "Jumlah minimum pencairan adalah $5.",
  affiliate_learn_more_irs_confirm_title: "Tinggalkan Aster Mail?",
  affiliate_learn_more_irs_confirm:
    "Anda akan membuka situs web IRS (irs.gov) di tab baru.",
  affiliate_payout_history_title: "Riwayat pencairan",
  affiliate_payout_history_empty: "Belum ada permintaan pencairan.",
  affiliate_payout_status_pending: "Menunggu",
  affiliate_payout_status_accepted: "Dibayar",
  affiliate_payout_status_rejected: "Ditolak",
  affiliate_payout_requested_on: "Diminta {{ date }}",
  billing_address: "Alamat penagihan",
  billing_address_description:
    "Tambahkan detail penagihan agar tercantum pada faktur.",
  company_name: "Nama perusahaan",
  vat_number: "Nomor PPN",
  address_line1: "Alamat baris 1",
  address_line2: "Alamat baris 2",
  city: "Kota",
  state_province: "Negara bagian / Provinsi",
  postal_code: "Kode pos",
  country: "Negara",
  save_address: "Simpan alamat",
  address_saved: "Alamat penagihan disimpan",
  address_save_failed:
    "Alamat penagihan tidak dapat disimpan. Coba lagi. Alamat sebelumnya tetap tersimpan.",
  saving: "Menyimpan...",
  redeem: "Tukarkan",
  redeeming: "Menukarkan...",
  data_export: "Ekspor data Anda",
  data_export_description:
    "Unduh salinan semua data Anda, termasuk email, kontak, dan pengaturan.",
  request_export: "Minta ekspor",
  requesting_export: "Meminta...",
  export_requested: "Ekspor diminta. Anda akan menerima email saat file siap.",
  export_ready: "Ekspor Anda siap diunduh.",
  export_processing: "Ekspor sedang disiapkan...",
  download_export: "Unduh",
  export_failed:
    "Ekspor tidak dapat dimulai. Coba lagi. Email Anda tidak berubah.",
  biennial: "2 tahun",
  all_star_features: "Semua fitur Star, ditambah:",
  all_nova_features: "Semua fitur Nova, ditambah:",
  payment: "Pembayaran",
  cancels: "Berakhir",
  renews: "Diperpanjang",
  your_feedback: "Kirim masukan",
  feedback_placeholder: "Jelaskan ide atau masalah yang Anda temukan",
  feedback_not_encrypted:
    "Masukan tidak dienkripsi ujung ke ujung, jadi jangan sertakan kata sandi, kode pemulihan, atau informasi pribadi lainnya.",
  feedback_support_notice:
    "Formulir ini untuk masukan, ide, dan laporan bug. Untuk pertanyaan atau bantuan terkait akun, kirim email kepada tim dukungan di {{ email }}.",
  feedback_intro:
    "Bagikan ide, laporkan bug, atau sampaikan pendapat Anda kepada tim Aster. Masukan tidak membuat permintaan dukungan, jadi untuk mendapatkan bantuan atau balasan, hubungi dukungan.",
  support_intro:
    "Untuk bantuan terkait akun, penagihan, atau masalah yang tidak dapat Anda atasi, kirim email kepada tim dukungan.",
  support_email_label: "Email dukungan",
  support_help_label: "Pusat bantuan",
  support_help_desc: "Temukan panduan dan jawaban atas pertanyaan umum.",
  support_status_label: "Status layanan",
  support_status_desc: "Periksa apakah Aster Mail sedang mengalami gangguan.",
  support_security_label: "Laporkan masalah keamanan",
  sending: "Mengirim...",
  send_feedback_button: "Kirim masukan",
  thank_you_feedback: "Terima kasih atas masukan Anda.",
  feedback_category_general: "Masukan",
  feedback_category_idea: "Ide",
  feedback_category_bug: "Bug",
  too_many_requests:
    "Anda melakukan tindakan ini terlalu cepat. Tunggu sebentar lalu coba lagi.",
  please_log_in_feedback: "Untuk mengirim masukan, masuk terlebih dahulu.",
  failed_send_feedback: "Masukan Anda tidak dapat dikirim. Coba lagi.",
  other_ways_to_reach: "Hubungi dukungan",
  reset_to_defaults: "Atur ulang ke default",
  section_reset: "Bagian diatur ulang ke default",
  reset_all_confirm: "Atur ulang semua pengaturan ke default?",
  reset_section_confirm: "Atur ulang bagian ini?",
  reset_all_type_confirm:
    "Ini akan mengatur ulang semua preferensi Anda. Ketik RESET untuk mengonfirmasi.",
  type_to_confirm: "Ketik {{text}} untuk mengonfirmasi.",
  confirm_reset: "Konfirmasi pengaturan ulang",
  delete_account_title: "Hapus akun",
  delete_account_permanent: "Tindakan ini permanen dan tidak dapat dibatalkan",
  delete_account_description:
    "Semua email, folder, kontak, dan kunci enkripsi Anda akan dihapus secara permanen. Anda tidak akan dapat memulihkan data apa pun yang terkait dengan akun ini.",
  type_delete_confirm: "Untuk mengonfirmasi penghapusan, ketik",
  type_to_confirm_placeholder: "Ketik untuk mengonfirmasi",
  enter_password_confirm: "Masukkan kata sandi untuk mengonfirmasi:",
  verifying_credentials: "Memverifikasi kredensial...",
  failed_verify_credentials:
    "Kata sandi salah. Coba lagi. Akun Anda tidak berubah.",
  deleting_account: "Menghapus akun...",
  failed_delete_account:
    "Akun Anda tidak dapat dihapus. Periksa kata sandi dan coba lagi. Akun Anda tidak berubah.",
  error_deleting_account:
    "Akun Anda tidak dapat dihapus. Coba lagi sebentar lagi. Jika masalah berlanjut, hubungi hello@astermail.org.",
  domain_ownership_verification: "Verifikasi kepemilikan domain",
  txt_record: "Data TXT",
  mail_routing: "Perutean email",
  mx_record: "Data MX",
  sender_policy_framework: "Kerangka Kebijakan Pengirim",
  spf_record: "Data SPF (TXT)",
  email_signing: "Penandatanganan email",
  dkim_record: "Data DKIM (TXT)",
  email_authentication_policy: "Kebijakan autentikasi email",
  dmarc_record: "Data DMARC (TXT)",
  tls_reporting: "Pelaporan TLS",
  tlsrpt_record: "Data TLS-RPT",
  tlsrpt_description:
    "Server penerima mengirimi Anda ringkasan harian saat pengiriman terenkripsi ke domain Anda gagal, sehingga Anda tahu masalahnya sebelum pengguna Anda.",
  dns_instruction_set_tlsrpt_host:
    "Salin nama host yang ditampilkan di bawah ke kolom host",
  dns_instruction_set_tlsrpt_value:
    "Tempel nilai TLS-RPT persis seperti yang ditampilkan",
  optional_step: "Opsional",
  gmail_import: "Gmail",
  gmail_import_description: "MBOX dari Google Takeout",
  outlook_import: "Outlook",
  outlook_import_description: "File PST, MBOX, atau EML",
  yahoo_import: "Yahoo Mail",
  yahoo_import_description: "Ekspor MBOX atau EML",
  icloud_import: "iCloud Mail",
  icloud_import_description: "Ekspor MBOX atau EML",
  protonmail_import: "ProtonMail",
  protonmail_import_description: "Ekspor MBOX atau EML",
  any_email_import: "Email apa pun",
  any_email_import_description: "File MBOX, EML, CSV, atau PST",
  manual_import: "Impor manual",
  manual_import_description: "Unggah file MBOX, EML, atau PST",
  mbox_import: "MBOX",
  eml_import: "EML",
  search_history: "Riwayat pencarian",
  folders_limit: "Folder",
  onboarding_compose_title: "Tulis pesan pertama Anda",
  onboarding_compose_description:
    "Tekan C di mana saja di kotak masuk untuk mulai menulis. Aster mengenkripsi pesan di perangkat Anda sebelum pesan meninggalkan perangkat.",
  onboarding_search_title: "Temukan apa pun secara privat",
  onboarding_search_description:
    "Tekan / untuk langsung membuka pencarian. Persempit hasil berdasarkan pengirim, tanggal, atau lampiran tanpa meninggalkan keyboard.",
  delete_imported_emails_confirm: "Hapus email yang diimpor?",
  import_delete_warning:
    "Ini akan menghapus secara permanen pesan yang diimpor melalui proses impor ini. Tindakan ini tidak dapat dibatalkan.",
  all_emails_filter: "Semua email",
  choose_label_color: "Pilih warna label",
  hex_color_value: "Nilai warna heksadesimal",
  fetch_imap_folders: "Ambil folder IMAP",
  imap_folder_selection: "Pemilihan folder IMAP",
  fetch_folders_instruction:
    'Klik "Ambil folder" untuk memuat folder IMAP yang tersedia.',
  test_incoming_connection: "Uji koneksi email masuk",
  test_smtp_connection: "Uji koneksi SMTP",
  show_sync_error_details: "Tampilkan detail kesalahan sinkronisasi",
  disable_two_factor_auth: "Nonaktifkan autentikasi dua faktor",
  disable_2fa_description:
    "Masukkan kode autentikator dan kata sandi untuk menonaktifkan autentikasi dua faktor. Ini akan mengurangi keamanan akun Anda.",
  authenticator_code: "Kode autentikator",
  disabling: "Menonaktifkan...",
  disable_2fa: "Nonaktifkan autentikasi dua faktor",
  setup_two_factor_auth: "Siapkan autentikasi dua faktor",
  verify_2fa_setup:
    "Masukkan kode 6 digit dari aplikasi autentikator untuk memverifikasi penyiapan",
  view_guide: "Lihat panduan",
  two_factor_guide_title: "Cara kerja autentikasi dua faktor",
  two_factor_guide_step_app:
    "Buka aplikasi autentikator pilihan Anda di ponsel.",
  two_factor_guide_step_scan:
    "Pindai kode QR dengan aplikasi atau masukkan kunci rahasia secara manual jika tidak dapat memindainya.",
  two_factor_guide_step_code:
    "Masukkan kode 6 digit yang dibuat aplikasi di bawah ini untuk menyelesaikan penyiapan.",
  two_factor_auth_enabled: "Autentikasi dua faktor diaktifkan",
  two_factor_auth_disabled: "Autentikasi dua faktor telah dinonaktifkan",
  backup_code_security_note:
    "Setiap kode cadangan hanya dapat digunakan sekali. Simpan dengan aman.",
  delete_alias_confirmation:
    "Hapus alias ini? Tindakan ini tidak dapat dibatalkan.",
  alias_too_new_title: "Alias ini belum dapat dihapus",
  alias_too_new_message:
    "Alias baru harus tetap aktif selama 30 hari. Anda dapat menghapus alias ini mulai {{date}}, atau meningkatkan ke Supernova untuk langsung menghapus alias.",
  ghost_alias_too_new_title: "Alias Ghost ini belum dapat kedaluwarsa",
  ghost_alias_too_new_message:
    "Alias Ghost baru harus tetap aktif selama 30 hari. Anda dapat membuat alias ini kedaluwarsa mulai {{date}}, atau meningkatkan ke Supernova untuk langsung membuat alias Ghost kedaluwarsa.",
  delete_signature_confirmation:
    "Hapus tanda tangan ini? Tindakan ini tidak dapat dibatalkan.",
  delete_signature_title: "Hapus tanda tangan",
  delete_signature_message:
    "Hapus tanda tangan ini? Tindakan ini tidak dapat dibatalkan.",
  delete_template_title: "Hapus templat",
  delete_template_message:
    "Hapus templat ini? Tindakan ini tidak dapat dibatalkan.",
  delete_domain_confirmation:
    "Hapus domain ini? Tindakan ini tidak dapat dibatalkan.",
  delete_address_confirmation:
    "Hapus alamat ini? Tindakan ini tidak dapat dibatalkan.",
  colorblind_protanopia: "Protanopia",
  enable_undo_send_label: "Aktifkan urungkan pengiriman",
  cancellation_period_label: "Periode pembatalan dalam detik",
  delete_your_account: "Hapus akun Anda",
  auto_discover_keys_title: "Temukan kunci penerima secara otomatis",
  encrypt_by_default_title: "Enkripsi secara default",
  encrypt_by_default_description:
    "Enkripsi secara otomatis saat penerima memublikasikan kunci terverifikasi",
  require_encryption_title: "Wajibkan enkripsi",
  require_encryption_description:
    "Cegah pengiriman tanpa enkripsi kepada penerima yang kuncinya diketahui",
  attach_public_key_title: "Lampirkan kunci publik ke setiap email",
  attach_public_key_description: "Menambahkan kunci publik PGP Anda sebagai file .asc jika Anda memiliki kunci untuk alamat pengirim. Email terjadwal tidak menyertakannya.",
  obscure_subject_title: "Sembunyikan subjek pada email terenkripsi",
  obscure_subject_description:
    "Ganti subjek yang terlihat dengan tiga titik saat pesan dienkripsi, dan sertakan subjek sebenarnya di dalam bagian terenkripsi",
  show_encryption_indicators_title: "Tampilkan indikator enkripsi",
  show_encryption_indicators_description:
    "Tampilkan ikon gembok pada pesan terenkripsi",
  publish_keys_wkd_title: "Publikasikan kunci ke WKD",
  alias_pgp_title: "Gunakan PGP dengan alias",
  alias_pgp_description:
    "Jika dinonaktifkan, email yang Anda kirim dari alias tidak menyertakan tanda tangan PGP atau detail kunci yang mengaitkannya dengan akun Anda.",
  publish_keys_wkd_description:
    "Buat kunci untuk alamat utama Anda dapat ditemukan melalui Web Key Directory.",
  publish_keys_wkd_not_covered:
    "WKD tidak memublikasikan kunci untuk alias atau alamat domain khusus. Tidak tercakup: {{addresses}}",
  publish_to_keyservers_title: "Publikasikan ke server kunci",
  publish_to_keyservers_description:
    "Buat kunci Anda dapat ditemukan di server kunci publik",
  info_forward_secrecy_title: "Apa itu kerahasiaan ke depan?",
  info_forward_secrecy_description:
    "Kunci enkripsi Anda dirotasi secara otomatis sesuai jadwal, sehingga kebocoran satu kunci membatasi jumlah email baru yang dapat dibuka. Agar email tetap dapat dibaca di semua perangkat, akun Anda menyimpan kunci sebelumnya dan salinan pesan, yang dilindungi oleh kata sandi Anda. Siapa pun yang mendapatkan kata sandi Anda tetap dapat membaca email lama.",
  info_key_rotation_interval_title: "Interval rotasi kunci",
  info_key_rotation_interval_description:
    "Seberapa sering kunci enkripsi Anda dirotasi. Rotasi yang lebih sering lebih aman, tetapi menambah sedikit beban. Satu minggu cocok untuk kebanyakan orang.",
  info_key_history_limit_title: "Batas riwayat kunci",
  info_key_history_limit_description:
    "Jumlah kunci lama yang disimpan Aster agar Anda tetap dapat mendekripsi email lama. Jika nilainya terlalu rendah, pesan sebelum rotasi terakhir mungkin tidak dapat dibaca.",
  info_wkd_title: "Apa itu WKD?",
  info_wkd_description:
    "Standar yang memungkinkan aplikasi email seperti Thunderbird atau Proton menemukan kunci publik Anda secara otomatis. Orang lain dapat mengirim email terenkripsi kepada Anda tanpa perlu meminta Anda membagikan kunci secara manual.",
  info_keyservers_title: "Apa itu server kunci?",
  info_keyservers_description:
    "Direktori publik tempat kunci PGP dapat dicari berdasarkan email. Publikasi di sini memungkinkan siapa pun menemukan kunci Anda. Sebagian besar server kunci tidak memungkinkan penghapusan kunci secara menyeluruh setelah dipublikasikan.",
  keyserver_urls_title: "URL server kunci",
  keyserver_urls_description:
    "Server kunci tambahan yang akan dicari dan digunakan untuk publikasi, selain server default (keys.openpgp.org)",
  keyserver_url_placeholder: "https://keys.example.com",
  keyserver_add: "Tambahkan",
  keyserver_remove: "Hapus",
  keyserver_defaults_label: "Server kunci default",
  keyserver_custom_label: "Server kunci kustom",
  keyserver_invalid_url: "Masukkan URL HTTPS yang valid",
  keyserver_saved: "Daftar server kunci disimpan",
  keyserver_publication_status: "Status publikasi",
  keyserver_status_published: "Dipublikasikan",
  keyserver_status_not_published: "Belum dipublikasikan",
  keyserver_status_awaiting: "Menunggu konfirmasi",
  keyserver_status_failed: "Gagal",
  keyserver_tip_published:
    "Your public key is listed on keyservers. People who look up your address can find it and encrypt mail to you.",
  keyserver_tip_not_published:
    "Your public key is not listed on any keyserver yet. Nobody can find it by searching, so publish it only if you want people to encrypt mail to you with a key lookup.",
  keyserver_tip_awaiting:
    "A keyserver sent a confirmation email. Open it and confirm to finish publishing your key.",
  keyserver_tip_failed:
    "Publishing your key did not work. Try again in a few minutes.",
  keyserver_awaiting_hint:
    "Kunci Anda telah diunggah. Periksa kotak masuk untuk email konfirmasi dari keys.openpgp.org dan klik tautannya untuk menyelesaikan publikasi.",
  keyserver_failed_hint:
    "Server kunci menolak kunci Anda. Coba publikasikan lagi.",
  keyserver_publish_btn: "Publikasikan kunci",
  keyserver_republish_btn: "Publikasikan ulang kunci",
  keyserver_permanent_warning:
    "Setelah dipublikasikan, sebagian besar server kunci tidak memungkinkan penghapusan kunci secara menyeluruh.",
  keyserver_addresses_title: "Alamat yang akan dipublikasikan",
  keyserver_addresses_hint:
    "Pilih alamat yang akan dicantumkan bersama kunci publik Anda. Siapa pun dapat melihat bahwa alamat yang dipilih menggunakan satu kunci yang sama. Server kunci akan mengirim email konfirmasi ke setiap alamat.",
  keyserver_key_update_failed:
    "Alamat yang dipilih tidak dapat ditambahkan ke kunci Anda. Coba lagi.",
  keyserver_add_custom_label: "Tambahkan server kunci kustom",
  info_require_encryption_title: "Wajibkan enkripsi",
  info_require_encryption_description:
    "Hanya kirim email yang dapat dienkripsi ujung ke ujung. Jika penerima tidak memiliki kunci PGP, pesan tidak akan dikirim. Aktifkan hanya jika Anda tidak pernah mengirim email kepada orang di luar ekosistem PGP.",
  info_obscure_subject_title: "Sembunyikan subjek pada email terenkripsi",
  info_obscure_subject_description:
    "Subjek email biasanya dikirim tanpa enkripsi, sehingga siapa pun yang menangani pesan dapat membacanya. Jika diaktifkan, pesan terenkripsi dikirim dengan tiga titik sebagai pengganti subjek, sementara subjek sebenarnya dilindungi di dalam bagian terenkripsi. Penerima yang aplikasi emailnya mendukung header terlindungi akan melihat subjek sebenarnya. Penerima lainnya akan melihat tiga titik di daftar kotak masuk dan menemukan subjek di bagian atas pesan. Aktifkan hanya jika Anda menerima konsekuensi tersebut.",
  info_storage_format_title: "Tentang format penyimpanan",
  info_storage_format_description:
    "Aster Server menyimpan email terenkripsi Anda dalam format penyimpanan standar Aster. Private IPFS menyimpannya dalam penyimpanan berbasis alamat konten yang juga berjalan di server Aster. Dalam kedua format, hanya kunci Anda yang dapat mendekripsinya.",
  info_block_fonts_title: "Mengapa memblokir font jarak jauh?",
  info_block_fonts_description:
    "Email dapat memuat font dari server eksternal. Saat font dimuat, server pengirim dapat melihat alamat IP Anda dan mengetahui bahwa Anda membuka pesan. Cara kerjanya mirip piksel pelacak, tetapi menggunakan font.",
  info_block_css_title: "Mengapa memblokir stylesheet jarak jauh?",
  info_block_css_description:
    "Stylesheet dalam email berfungsi seperti pelacak tersembunyi. Memuatnya memberi tahu server pengirim alamat IP Anda, kapan Anda membukanya, dan perangkat yang Anda gunakan.",
  info_strip_exif_title: "Apa itu metadata gambar?",
  info_strip_exif_description:
    "Foto yang diambil dengan ponsel dan kamera menyertakan data tersembunyi seperti koordinat GPS, model perangkat, stempel waktu, dan informasi lensa. Saat Anda mengirim gambar, data ini ikut terkirim. Aster menghapusnya sebelum pengunggahan sehingga penerima hanya melihat gambar.",
  info_spy_pixels_title: "Apa itu piksel pelacak?",
  info_spy_pixels_description:
    "Gambar tak terlihat berukuran 1x1 yang disembunyikan di dalam email. Saat dimuat, pengirim dapat melihat alamat IP Anda, kapan Anda membuka pesan, dan jenis perangkat yang digunakan. Aster menghapusnya sebelum sempat dimuat.",
  info_folder_lock_mode_title: "Mode kunci folder",
  info_folder_lock_mode_description:
    "Sesi mengunci folder saat Anda menutup aplikasi atau sesi berakhir. Saat Ditinggalkan, folder langsung dikunci ketika Anda berpindah dari folder tersebut, sehingga Anda perlu memasukkan kata sandi setiap kali kembali.",
  info_block_remote_images_title: "Mengapa memblokir gambar jarak jauh?",
  info_block_remote_images_description:
    "Saat email memuat gambar dari server eksternal, pengirim dapat melihat alamat IP Anda dan kapan Anda membuka email. Memblokirnya menjaga informasi tersebut tetap privat.",
  info_remote_image_loading_title: "Opsi pemuatan gambar",
  info_remote_image_loading_description:
    "Jangan pernah: selalu blokir gambar. Tanyakan: tampilkan konfirmasi setiap kali. Selalu: muat tanpa bertanya. Pengaturan ini menentukan kapan pengecualian terhadap pemblokiran gambar diterapkan.",
  info_tracking_protection_title: "Perlindungan pelacakan",
  info_tracking_protection_description:
    "Mencegah email mengirim laporan kepada pengirim saat Anda membukanya. Pengirim menggunakan piksel pelacak, font, dan CSS untuk mencatat siapa yang membuka email dan kapan.",
  info_block_tracking_links_title: "Apa itu tautan pelacak?",
  info_block_tracking_links_description:
    "Email pemasaran menambahkan tag tersembunyi ke tautan, seperti utm_source, fbclid, dan gclid. Tag tersebut memberi tahu pengirim kampanye mana yang membawa Anda ke halaman itu dan mengonfirmasi bahwa Anda mengekliknya. Aster menghapus tag tersebut dari setiap tautan dalam pesan, sehingga tautan tetap membuka halaman yang sama tanpa mengirim laporan kepada pengirim.",
  info_two_factor_auth_title: "Autentikasi dua faktor",
  info_two_factor_auth_description:
    "Menambahkan lapisan keamanan kedua saat masuk. Setelah memasukkan kata sandi, Anda juga memasukkan kode 6 digit dari aplikasi autentikator.",
  info_session_timeout_title: "Batas waktu sesi",
  info_session_timeout_description:
    "Secara otomatis mengeluarkan Anda setelah tidak aktif selama jangka waktu tertentu. Berguna pada komputer bersama atau saat Anda ingin tetap terlindungi ketika meninggalkan perangkat.",
  info_login_alerts_title: "Peringatan masuk",
  info_login_alerts_description:
    "Mengirim email setiap kali akun Anda dimasuki dari perangkat atau lokasi baru. Ini membantu Anda mendeteksi akses tanpa izin sejak dini.",
  info_external_link_warnings_title: "Peringatan tautan eksternal",
  info_external_link_warnings_description:
    "Menampilkan peringatan sebelum membuka tautan apa pun di luar Aster. Membantu Anda mengenali upaya phishing sebelum mengeklik tautan.",
  info_auto_discover_keys_title: "Temukan kunci secara otomatis",
  info_auto_discover_keys_description:
    "Mencari kunci publik penerima melalui WKD, DANE, Autocrypt, dan server kunci publik saat Anda menulis pesan. Saat Anda membuka email bertanda tangan dari luar Aster, kunci pengirim juga dicari untuk memeriksa tanda tangan, kecuali dalam Mode Penguncian.",
  info_encrypt_by_default_title: "Enkripsi secara default",
  info_encrypt_by_default_description:
    "Secara otomatis mengenkripsi email keluar saat kunci penerima berasal dari domainnya sendiri melalui WKD atau DANE, atau dari Autocrypt. Aster tidak dapat memverifikasi kunci yang hanya tersedia di server kunci publik, jadi untuk menggunakannya, klik ikon gembok pada pesan.",
  info_show_encryption_indicators_title: "Indikator enkripsi",
  info_show_encryption_indicators_description:
    "Menampilkan ikon gembok pada email untuk memberi tahu apakah pesan dienkripsi, ditandatangani, atau tidak keduanya, sehingga Anda dapat langsung melihat apa yang terlindungi.",
  info_force_dark_mode_title: "Paksa email menggunakan mode gelap",
  info_force_dark_mode_description:
    "Saat Aster menggunakan tema gelap, gaya email diubah agar menggunakan latar belakang gelap dan teks terang. Berguna jika email putih terang membuat mata Anda tidak nyaman.",
  info_undo_send_title: "Urungkan pengiriman",
  info_undo_send_description:
    "Memberi Anda waktu singkat untuk membatalkan email setelah dikirim. Email baru dikirim setelah penghitung waktu berakhir.",
  info_spam_sensitivity_title: "Sensitivitas spam",
  info_spam_sensitivity_description:
    "Tinggi mendeteksi lebih banyak spam, tetapi terkadang dapat menandai email asli. Rendah meloloskan lebih banyak email dengan lebih sedikit kesalahan deteksi. Sedang cocok untuk kebanyakan orang.",
  info_conversation_grouping_title: "Pengelompokan percakapan",
  info_conversation_grouping_description:
    "Mengelompokkan email dengan subjek yang sama ke dalam satu utas. Memudahkan Anda mengikuti percakapan tanpa menelusuri setiap pesan satu per satu.",
  one_click_unsubscribe_supported:
    "Mendukung berhenti berlangganan sekali klik",
  open_unsubscribe_page: "Buka halaman berhenti berlangganan",
  font_size: "Ukuran teks",
  vision: "Penglihatan",
  color_vision: "Penglihatan warna",
  reading: "Membaca",
  motion_layout: "Gerakan dan tata letak",
  high_contrast: "Kontras tinggi",
  high_contrast_description:
    "Tingkatkan kontras antara teks dan latar belakang",
  reduce_transparency: "Kurangi transparansi",
  reduce_transparency_description:
    "Hilangkan efek blur dan tingkatkan opasitas lapisan",
  underline_links: "Garis bawahi tautan",
  underline_links_description:
    "Selalu garis bawahi tautan agar lebih mudah dikenali",
  dyslexia_friendly_font: "Font ramah disleksia",
  dyslexia_friendly_font_description:
    "Gunakan OpenDyslexic, jenis huruf yang dirancang agar lebih mudah dibaca",
  text_spacing: "Jarak teks",
  text_spacing_description:
    "Tingkatkan tinggi baris, jarak huruf, dan jarak kata",
  reduce_motion: "Kurangi gerakan",
  reduce_motion_description: "Minimalkan animasi dan transisi",
  compact_mode: "Mode ringkas",
  compact_mode_description:
    "Tampilkan lebih banyak konten dengan jarak yang lebih rapat",
  minimize_sidebar: "Ciutkan bilah samping",
  minimize_sidebar_description:
    "Ciutkan bilah samping menjadi ikon untuk menghemat ruang",
  enable_shortcuts_description: "Gunakan pintasan keyboard di seluruh aplikasi",
  font_size_small: "Kecil",
  font_size_default: "Bawaan",
  font_size_large: "Besar",
  font_size_extra_large: "Sangat besar",
  colorblind_none: "Tidak ada",
  colorblind_deuteranopia: "Deuteranopia",
  colorblind_tritanopia: "Tritanopia",
  colorblind_achromatopsia: "Skala abu-abu",
  create_email_alias: "Buat alias email",
  email_aliases: "Alias email",
  custom_domains_label: "Domain khusus",
  standard_aliases: "Standar",
  create_alias: "Buat alias",
  alias_address: "Alamat alias",
  generate_random: "Buat secara acak",
  alias_copied: "Alias disalin ke papan klip",
  address_copied: "Alamat disalin ke papan klip",
  set_as_primary: "Jadikan alamat utama",
  primary_badge: "Utama",
  primary_address_label: "Alamat utama",
  change_address: "Ubah alamat",
  address_change_title: "Ubah alamat Anda",
  address_change_intro_lead:
    "Baca perubahan yang akan terjadi sebelum melanjutkan.",
  address_change_keep_old_title: "Anda tetap memiliki {{email}}",
  address_change_keep_old_body:
    "Email yang dikirim ke alamat tersebut tetap masuk ke kotak masuk, dan Anda tetap dapat masuk dengan alamat itu di semua perangkat.",
  address_change_no_limit_title: "Alamat lama tetap menjadi milik Anda",
  address_change_no_limit_body:
    "Alamat tersebut tidak dihitung dalam batas alias, tidak dapat diklaim oleh orang lain, dan tidak dapat dihapus.",
  address_change_once_title: "Satu perubahan setiap 30 hari",
  address_change_once_body:
    "Setelah perubahan ini, Anda dapat mengubahnya lagi pada {{date}}.",
  address_change_effect_alias_title: "{{email}} tidak lagi menjadi alias",
  address_change_effect_alias_body:
    "Semua aturan, penerusan, tanda tangan, dan alias balik yang Anda siapkan untuk alias ini akan dihapus. Email yang dikirim ke alamat tersebut tetap masuk, tetapi kini sebagai alamat utama Anda.",
  address_change_permanent_title: "Perubahan ini tidak dapat dibatalkan",
  address_change_permanent_body:
    "{{email}} tidak dapat dijadikan alamat utama Anda lagi.",
  address_change_pick_title: "Pilih alamat baru Anda",
  address_change_use_alias: "Gunakan salah satu alias Anda",
  address_change_alias_placeholder: "Pilih alias",
  address_change_alias_search: "Cari alias",
  address_change_alias_no_results:
    "Tidak ada alias yang cocok dengan pencarian Anda.",
  address_change_use_new: "Pilih alamat baru",
  address_change_name_rule:
    "Gunakan 3 hingga 40 huruf, angka, atau titik. Alamat tidak boleh diawali atau diakhiri titik, dan titik tidak boleh berurutan.",
  address_change_name_placeholder: "namaanda",
  primary_address_info:
    "Paket Supernova dan Family memungkinkan Anda mengubah alamat satu kali setiap 30 hari. Alamat lama tetap menjadi milik Anda: alamat tersebut tetap menerima email dan tetap dapat digunakan untuk masuk.",
  primary_address_info_new_domain:
    "Jika Anda bergabung sebelum aster.me diluncurkan, Anda dapat mengubah alamat ke aster.me satu kali secara gratis, di paket apa pun. Paket Supernova dan Family memungkinkan Anda mengubah alamat satu kali setiap 30 hari. Alamat lama tetap menjadi milik Anda: alamat tersebut tetap menerima email dan tetap dapat digunakan untuk masuk.",
  address_change_checking: "Memeriksa ketersediaan",
  address_change_available: "{{email}} tersedia",
  address_change_unavailable: "{{email}} tidak tersedia",
  address_change_same_as_current: "Itu sudah menjadi alamat Anda",
  address_change_check_failed:
    "Alamat tersebut tidak dapat diperiksa. Coba lagi sebentar lagi.",
  address_change_review_title: "Tinjau perubahan",
  address_change_from: "Sekarang",
  address_change_to: "Setelah",
  address_change_effect_sending:
    "Pesan yang Anda kirim akan berasal dari {{email}}.",
  address_change_effect_key:
    "Kunci enkripsi Anda tetap sama dan menambahkan {{email}} sebagai identitas kedua.",
  address_change_effect_signed_in: "Anda tetap masuk di semua perangkat.",
  address_change_effect_final:
    "Perubahan ini bersifat final. Untuk melanjutkan, ketik alamat baru Anda.",
  address_change_type_to_confirm: "Ketik {{email}} untuk mengonfirmasi",
  address_change_password_title: "Konfirmasi bahwa ini Anda",
  address_change_password_body: "Untuk melanjutkan, masukkan kata sandi Anda.",
  address_change_code_resent: "Kode baru telah dikirim.",
  address_change_code_title: "Masukkan kode konfirmasi",
  address_change_code_inbox_tab:
    "Buka kotak masuk akan membukanya di tab baru dan jendela ini tetap terbuka.",
  address_change_resume: "Selesaikan penggantian alamat Anda",
  address_change_code_body:
    "Periksa {{email}} untuk mendapatkan kode 6 digit. Kode akan kedaluwarsa dalam 15 menit.",
  address_change_code_label: "Kode konfirmasi",
  address_change_done_title: "Alamat Anda sekarang {{email}}",
  address_change_done_body:
    "{{email}} tetap menerima email dan dapat digunakan untuk masuk.",
  address_change_done_partial:
    "Alamat Anda telah berubah, tetapi pembaruan kunci enkripsi belum selesai. Sampai selesai, alamat baru Anda belum tercantum pada kunci.",
  address_change_updating_key: "Memperbarui kunci enkripsi Anda",
  address_change_failed: "Alamat Anda tidak dapat diubah. Coba lagi.",
  address_change_code_too_many:
    "Terlalu banyak kode yang salah. Untuk mendapatkan kode baru, mulai proses perubahan lagi.",
  address_change_code_expired:
    "Kode tersebut kedaluwarsa. Untuk mendapatkan yang baru, mulai proses perubahan lagi.",
  address_change_taken_now:
    "Orang lain sudah lebih dulu menggunakan alamat tersebut. Pilih alamat lain.",
  address_change_code_invalid: "Kode tersebut salah.",
  address_change_locked_plan:
    "Perubahan alamat hanya tersedia pada paket Supernova dan Family.",
  address_change_locked_cooldown:
    "Anda dapat mengubah alamat lagi pada {{date}}.",
  address_change_locked_cooldown_unknown:
    "Anda telah mengubah alamat dalam 30 hari terakhir, jadi belum dapat mengubahnya lagi.",
  address_change_once_unknown:
    "Anda dapat mengubah alamat lagi 30 hari setelah perubahan ini.",
  address_change_free_title: "Kepindahan Anda ke aster.me gratis",
  address_change_free_body:
    "Anda dapat melakukannya satu kali, di paket apa pun. Perubahan berikutnya mengikuti batas paket Anda.",
  address_change_free_info:
    "Anda dapat mengubah alamat ke aster.me satu kali secara gratis, di paket apa pun. Alamat lama tetap menjadi milik Anda: alamat tersebut tetap menerima email dan tetap dapat digunakan untuk masuk.",
  address_change_password_wrong: "Kata sandi tersebut salah.",
  address_change_not_eligible: "Anda tidak dapat mengubah alamat saat ini.",
  address_change_too_many_requests:
    "Anda telah memulai terlalu banyak perubahan alamat. Coba lagi dalam satu jam.",
  address_change_resend_too_soon: "Tunggu sebentar sebelum meminta kode lagi.",
  address_change_send_failed:
    "Kode tidak dapat dikirim. Coba lagi dalam beberapa menit.",
  address_change_invalid_address:
    "Alamat tersebut tidak valid. Pilih alamat lain.",
  address_change_locked_account_kind:
    "Hanya akun pribadi yang dapat mengubah alamat.",
  address_change_locked_custom_domain:
    "Alamat pada domain milik Anda sendiri tidak dapat diubah di sini.",
  address_change_locked_unavailable:
    "Perubahan alamat tidak tersedia saat ini.",
  address_change_eligibility_failed:
    "Kelayakan Anda untuk mengubah alamat tidak dapat diperiksa.",
  address_change_domain_label: "Domain",
  primary_address_set: "Alamat utama diperbarui",
  primary_address_reset: "Kembali ke alamat default",
  also_receives_at: "Juga menerima di {{email}}",
  alias_grace_days: "{{days}} hari tersisa",
  domain_grace_days: "{{days}} hari tersisa",
  domain_grace_upgrade_hint:
    "Tingkatkan paket untuk mempertahankan domain ini tetap aktif",
  domain_shared_by: "Dibagikan oleh {{owner}}",
  domain_shared_hint:
    "Domain ini milik anggota lain dalam paket keluarga Anda. Hanya pemilik yang dapat mengubah pengaturannya.",
  domain_shared_label: "Dibagikan",
  alias_reserved: "Dicadangkan",
  alias_original_label: "Alamat asli",
  alias_original_hint:
    "Alamat ini tidak dihitung dalam batas alias Anda dan tetap aktif agar Anda terus menerima email.",
  alias_grace_upgrade_hint:
    "Tingkatkan paket untuk mempertahankan alias ini tetap aktif",
  alias_reserved_upgrade_hint:
    "Tingkatkan paket untuk mengaktifkan kembali alias ini",
  create_alias_display_name_label: "Nama tampilan (opsional)",
  create_alias_display_name_placeholder: "Ditampilkan sebagai nama pengirim",
  create_alias_note_label: "Catatan (opsional)",
  create_alias_note_placeholder: "Hanya Anda yang dapat melihatnya",
  alias_availability_on_save: "Ketersediaan diperiksa saat Anda menyimpan.",
  alias_decrypt_failed_title: "Alias ini tidak dapat didekripsi",
  alias_decrypt_failed_hint:
    "Detailnya tidak tersedia di perangkat ini. Untuk memperbaikinya, masuk kembali atau pulihkan kunci Anda.",
  alias_orphaned_title: "Alias ini masih menerima email",
  alias_orphaned_hint:
    "Labelnya dienkripsi dengan kata sandi sebelumnya, sehingga perangkat ini tidak dapat membacanya. Jika Anda ingat alamatnya, Anda dapat memulihkan label. Email yang dikirim ke alamat ini tetap masuk, dan Anda dapat melihat alamat lengkap di header pesan yang diterima.",
  alias_restore_action: "Pulihkan alias ini",
  alias_restore_prompt:
    "Masukkan alamat. Aster akan mencocokkannya dengan alias ini sebelum memulihkan label.",
  alias_restore_placeholder: "Alamat",
  alias_restore_confirm: "Pulihkan",
  alias_restore_mismatch:
    "Alamat tersebut tidak cocok dengan alias ini. Periksa header pesan yang diterima melalui alamat tersebut.",
  alias_restore_failed: "Alias tidak dapat dipulihkan. Coba lagi.",
  recently_deleted_load_failed:
    "Alias yang baru dihapus tidak dapat dimuat. Coba lagi.",
  invalid_address: "Masukkan alamat email yang valid.",
  alias_already_taken: "Alias ini sudah digunakan. Coba alamat lain.",
  alias_create_failed:
    "Alias ini tidak dapat dibuat. Coba lagi. Alias Anda yang lain tidak berubah.",
  alias_captcha_required: "Untuk membuat alias, selesaikan verifikasi captcha.",
  alias_generate_failed: "Alias tidak dapat dibuat. Coba lagi.",
  alias_invalid:
    "Alias ini tidak valid. Gunakan hanya huruf, angka, titik, garis bawah, dan tanda hubung.",
  domain_not_available: "Domain ini tidak tersedia saat ini. Coba domain lain.",
  failed_create_address: "Alamat ini tidak dapat disimpan. Coba lagi.",
  domain_limit_reached: "Batas domain tercapai",
  add_custom_domain: "Tambahkan domain khusus",
  domain_name_label: "Nama domain",
  invalid_domain: "Masukkan domain yang valid.",
  failed_add_domain:
    "Domain ini tidak dapat ditambahkan. Coba lagi. Domain Anda yang lain tidak berubah.",
  configure_dns_for: "Konfigurasikan DNS untuk {{domain}}",
  dns_instruction_login: "Masuk ke registrar domain atau penyedia DNS Anda",
  dns_instruction_navigate: "Buka pengelolaan DNS untuk domain Anda",
  dns_instruction_add_txt:
    "Tambahkan data TXT baru dengan host dan nilai yang ditampilkan di bawah",
  dns_instruction_save_wait: "Simpan perubahan dan tunggu propagasi",
  dns_instruction_add_mx: "Tambahkan data MX baru di pengaturan DNS",
  dns_instruction_set_priority:
    "Atur prioritas dan server email seperti yang ditampilkan di bawah",
  dns_instruction_save: "Simpan perubahan",
  dns_instruction_add_txt_settings: "Tambahkan data TXT baru di pengaturan DNS",
  dns_instruction_set_spf:
    "Atur nilainya sesuai data SPF yang ditampilkan di bawah",
  dns_instruction_merge_spf:
    "Jika sudah memiliki data SPF, tambahkan direktif include: ke data yang sudah ada",
  dns_instruction_set_dkim:
    "Atur nilainya sesuai kunci DKIM yang ditampilkan di bawah",
  dns_instruction_set_dmarc_host:
    "Salin nama host yang ditampilkan di bawah ke kolom host",
  dns_instruction_set_dmarc_value:
    "Atur nilainya sesuai kebijakan DMARC yang ditampilkan di bawah",
  edit_external_account: "Edit akun eksternal",
  add_external_account: "Tambahkan akun eksternal",
  edit_account: "Edit akun",
  save_account: "Simpan akun",
  update_account_button: "Perbarui akun",
  security_manual: "Manual",
  security_auto: "Otomatis",
  security_implicit: "Implisit",
  security_none_warning:
    "Tanpa enkripsi, kata sandi dan email Anda dapat dikirim tanpa perlindungan antara Aster dan penyedia lain Anda.",
  security_none: "Tidak ada",
  email_required: "Masukkan alamat email.",
  valid_email_required:
    "Masukkan alamat email yang valid, seperti nama@example.com.",
  incoming_server_required: "Masukkan server email masuk.",
  private_address_error:
    "Masukkan server email publik, bukan alamat lokal atau privat. Gunakan nama host publik yang diberikan penyedia Anda.",
  username_required: "Masukkan nama pengguna untuk akun ini.",
  password_required: "Masukkan kata sandi untuk akun ini.",
  connection_timeout_error: "Masukkan batas waktu antara 5 hingga 120 detik.",
  fill_server_first:
    "Untuk menguji koneksi, masukkan server, nama pengguna, dan kata sandi terlebih dahulu.",
  fill_smtp_first:
    "Untuk menguji server keluar, masukkan detailnya terlebih dahulu.",
  fill_connection_first:
    "Untuk menguji koneksi, masukkan detail koneksi terlebih dahulu.",
  connection_test_failed:
    "Uji koneksi gagal. Periksa server, port, dan kata sandi di bawah. Koneksi yang tersimpan tidak berubah.",
  account_updated: "Akun diperbarui",
  account_added: "Akun ditambahkan",
  account_settings_not_saved:
    "Akun disimpan, tetapi pengaturan sinkronisasi dan lanjutan tidak tersimpan",
  failed_update_account:
    "Akun ini tidak dapat diperbarui. Coba lagi. Pengaturan sebelumnya tetap aktif.",
  failed_add_account: "Akun ini tidak dapat ditambahkan. Coba lagi.",
  switch_failed: "Akun tidak dapat dialihkan. Coba lagi.",
  unexpected_error: "Terjadi kesalahan. Coba lagi.",
  failed_sync:
    "Sinkronisasi belum selesai. Aster Mail akan mencoba lagi secara otomatis, dan email Anda di kedua sisi tetap aman.",
  failed_delete_emails_external:
    "Email ini tidak dapat dihapus dari akun yang terhubung. Coba lagi.",
  failed_fetch_folders_external:
    "Folder dari akun yang terhubung tidak dapat dimuat. Coba lagi.",
  external_sign_in_rejected:
    "Server email tidak menerima nama pengguna dan kata sandi ini. Periksa kembali. Jika penyedia Anda memerlukan kata sandi aplikasi, masukkan kata sandi tersebut.",
  external_mailbox_access_off:
    "Penyedia email menerima proses masuk, tetapi tidak membuka kotak surat. Untuk menggunakan akun ini, aktifkan akses IMAP di pengaturan akun email, lalu coba lagi.",
  external_server_unreachable:
    "Aster Mail tidak dapat terhubung ke server email ini. Periksa nama server, port, dan pengaturan keamanan, lalu coba lagi.",
  external_reconnect_required:
    "Penyedia Anda tidak lagi menerima kredensial masuk yang tersimpan untuk akun ini. Untuk terus menggunakannya, hubungkan kembali akun.",
  external_message_rejected:
    "Server email untuk akun ini menolak pengiriman pesan.",
  external_send_reconnect_required:
    "Untuk mengirim dari akun ini, hubungkan kembali akun dan izinkan Aster Mail mengirim email.",
  external_provider_not_ready:
    "Penyedia Anda menerima proses masuk, tetapi belum membuka kotak surat untuk Aster Mail. Tunggu beberapa menit, lalu coba lagi.",
  oauth_folder_picker_title: "Pilih folder untuk disinkronkan",
  oauth_folder_picker_description:
    "Aster Mail hanya menyalin email dari folder yang Anda pilih. Kotak Masuk sudah dipilih untuk Anda.",
  oauth_folder_picker_load_failed: "Folder untuk akun ini tidak dapat dimuat.",
  oauth_folder_picker_none_selected: "Pilih setidaknya satu folder.",
  oauth_folder_picker_start: "Mulai sinkronisasi",
  show_password_toggle: "Tampilkan kata sandi",
  hide_password_toggle: "Sembunyikan kata sandi",
  hide_smtp_password: "Sembunyikan kata sandi SMTP",
  show_smtp_password: "Tampilkan kata sandi SMTP",
  please_enter_password: "Masukkan kata sandi untuk melanjutkan.",
  please_enter_2fa_code: "Masukkan kode terbaru dari aplikasi autentikator.",
  invalid_2fa_code:
    "Kode tersebut tidak cocok. Masukkan kode terbaru dari aplikasi autentikator.",
  incorrect_password_error:
    "Kata sandi salah. Coba lagi. Akun Anda tidak dikunci.",
  failed_retrieve_auth: "Informasi masuk Anda tidak dapat dimuat. Coba lagi.",
  failed_verify_password: "Kata sandi salah. Coba lagi.",
  failed_export_private_key:
    "Kunci Anda tidak dapat diekspor. Coba lagi. Kunci Anda tidak berubah.",
  type_regenerate: "Ketik regenerate",
  client_side_encryption: "Enkripsi sisi klien",
  client_side_encryption_description:
    "Semua enkripsi dilakukan di browser Anda sebelum data meninggalkan perangkat.",
  zero_knowledge_storage: "Penyimpanan zero-access",
  zero_knowledge_storage_description:
    "Email Anda yang tersimpan dienkripsi dengan kunci yang hanya Anda miliki.",
  email_content_attachments: "Konten email dan lampiran",
  folder_names_structure: "Nama dan struktur folder",
  drafts_signatures: "Draf dan tanda tangan",
  contact_information_label: "Informasi kontak",
  auto_discover_keys_description:
    "Cari kunci penerima melalui WKD, DANE, dan server kunci saat Anda menulis pesan",
  key_published_wkd: "Kunci dipublikasikan ke WKD",
  key_removed_wkd: "Kunci dihapus dari WKD",
  failed_publish_wkd:
    "Kunci publik Anda tidak dapat dipublikasikan ke direktori publik. Coba lagi. Kunci Anda tidak berubah.",
  failed_remove_wkd:
    "Kunci Anda tidak dapat dihapus dari direktori publik. Coba lagi.",
  key_published_keyserver: "Kunci dipublikasikan ke server kunci",
  keyserver_publish_unconfirmed:
    "Permintaan publikasi dikirim, tetapi statusnya tidak dapat dikonfirmasi.",
  failed_publish_keyserver:
    "Kunci publik Anda tidak dapat dipublikasikan ke server kunci. Coba lagi.",
  mailto_unregister_manual:
    "Untuk menghentikan Aster Mail membuka tautan mailto, hapus penangan tautan tersebut di pengaturan browser.",
  failed_save_setting: "Pengaturan ini tidak dapat disimpan. Coba lagi.",
  keys_cannot_remove_keyservers:
    "Setelah kunci dipublikasikan ke server kunci publik, kunci tersebut tidak dapat dihapus. Pertimbangkan dengan cermat sebelum memublikasikannya.",
  copied_to_clipboard: "Disalin ke papan klip",
  category_storage_limits: "Penyimpanan dan batas",
  category_email_features: "Fitur email",
  category_organization: "Pengaturan",
  category_security_plans: "Keamanan",
  category_privacy: "Privasi",
  category_import_export: "Impor dan ekspor",
  category_support: "Dukungan",
  category_apps_integrations: "Aplikasi dan integrasi",
  feature_secure_storage: "Penyimpanan aman",
  feature_max_attachment: "Ukuran lampiran maksimum",
  feature_daily_send_limit: "Batas pengiriman harian",
  feature_email_retention: "Masa penyimpanan email",
  feature_e2e_encryption: "Enkripsi ujung ke ujung",
  feature_zero_knowledge: "Arsitektur zero-access",
  feature_email_aliases: "Alias email",
  feature_custom_domains: "Domain khusus",
  feature_scheduled_sending: "Pengiriman terjadwal",
  feature_undo_send: "Urungkan pengiriman",
  feature_read_receipts: "Tanda terima baca",
  feature_email_templates: "Templat email",
  feature_auto_responder: "Penjawab otomatis",
  feature_smart_folders: "Folder pintar",
  feature_advanced_search: "Pencarian lanjutan",
  feature_contacts: "Kontak",
  feature_contact_groups: "Grup kontak",
  feature_two_factor: "Autentikasi dua faktor",
  feature_recovery_codes: "Kode pemulihan",
  feature_password_folders: "Folder dilindungi kata sandi",
  feature_session_management: "Manajemen sesi",
  feature_login_notifications: "Notifikasi masuk",
  feature_encrypted_exports: "Ekspor terenkripsi",
  feature_hardware_key: "Dukungan kunci perangkat keras",
  feature_no_ads: "Tanpa iklan",
  feature_no_tracking: "Tanpa pelacakan",
  feature_anonymous_signup: "Pendaftaran anonim",
  feature_tor_support: "Dukungan Tor",
  feature_link_tracking: "Perlindungan pelacakan tautan",
  feature_remote_image_blocking: "Pemblokiran gambar jarak jauh",
  feature_tracker_protection: "Perlindungan pelacak",
  feature_import_gmail: "Impor dari Gmail",
  feature_import_outlook: "Impor dari Outlook",
  feature_export_emails: "Ekspor email",
  feature_export_contacts: "Ekspor kontak",
  feature_help_center: "Akses ke pusat bantuan",
  feature_community_forum: "Forum komunitas",
  feature_email_support: "Dukungan melalui email",
  feature_priority_support: "Dukungan prioritas",
  feature_response_time: "Waktu respons",
  feature_web_app: "Aplikasi web",
  feature_android_app: "Aplikasi Android",
  feature_desktop_app: "Aplikasi desktop",
  feature_browser_extension: "Ekstensi browser",
  feature_caldav: "Aster Calendar",
  feature_labels: "Label",
  feature_mbox_import: "Impor MBOX",
  feature_two_factor_auth: "Autentikasi dua faktor",
  feature_password_protected_folders: "Folder dilindungi kata sandi",
  feature_link_tracking_protection: "Perlindungan pelacakan tautan",
  feature_ios_app: "Aplikasi iOS",
  feature_imap_smtp: "Akses IMAP/SMTP",
  feature_caldav_calendar: "Aster Calendar",
  feature_api_access: "Akses API",
  feature_100_emails: "100 email",
  feature_200_emails: "200 email",
  feature_1000_emails: "1.000 email",
  feature_500_emails: "500 email",
  feature_10_seconds: "10 detik",
  feature_30_seconds: "30 detik",
  feature_60_seconds: "60 detik",
  feature_30_days: "30 hari",
  feature_1_year: "1 tahun",
  feature_48_hours: "48 jam",
  feature_24_hours: "24 jam",
  plan_personal: "Pribadi",
  plan_starter: "Starter",
  plan_pro: "Pro",
  plan_free: "Gratis",
  per_month: "/bulan",
  for_life: "selamanya",
  back_to_plans: "Kembali ke paket",
  compare_all_features: "Bandingkan semua fitur",
  continue_with_plan: "Lanjutkan dengan {{plan}}",
  select_your_plan: "Pilih paket Anda",
  plan_features: "Fitur {{plan}}",
  all_plans_include_privacy:
    "Semua paket mencakup fitur privasi dan keamanan inti kami.",
  upgrade_downgrade_anytime:
    "Anda dapat meningkatkan atau menurunkan paket kapan saja melalui pengaturan.",
  features: "Fitur",
  protect_folder: "Lindungi folder",
  unlock_folder: "Buka kunci folder",
  change_folder_password: "Ubah kata sandi",
  remove_folder_password: "Hapus kata sandi",
  folder_password: "Kata sandi folder",
  set_password: "Tetapkan kata sandi",
  unlock_button: "Buka kunci",
  update_password_button: "Perbarui kata sandi",
  remove_protection: "Hapus perlindungan",
  submit: "Kirim",
  enter_strong_password: "Masukkan kata sandi yang kuat",
  re_enter_password: "Masukkan ulang kata sandi",
  keep_saved_password:
    "Biarkan kosong untuk mempertahankan kata sandi yang tersimpan",
  enter_your_password: "Masukkan kata sandi Anda",
  enter_current_password_folder: "Masukkan kata sandi saat ini",
  enter_new_password_folder: "Masukkan kata sandi baru",
  re_enter_new_password: "Masukkan ulang kata sandi baru",
  enter_password_to_confirm: "Masukkan kata sandi untuk mengonfirmasi",
  password_min_8: "Gunakan minimal 8 karakter.",
  passwords_do_not_match_folder: "Kata sandi tidak cocok. Masukkan ulang.",
  choose_stronger_password:
    "Kata sandi ini lemah. Gunakan kata sandi yang lebih panjang atau lebih beragam.",
  enter_password_required: "Masukkan kata sandi untuk melanjutkan.",
  enter_current_password_required: "Masukkan kata sandi saat ini.",
  new_password_min_8: "Gunakan minimal 8 karakter.",
  new_passwords_do_not_match: "Kata sandi tidak cocok. Masukkan ulang.",
  choose_stronger_new_password:
    "Kata sandi ini lemah. Gunakan kata sandi yang lebih panjang atau lebih beragam.",
  enter_password_confirm_required: "Masukkan kata sandi untuk melanjutkan.",
  no_password_recovery_title: "Kata sandi ini tidak dapat dipulihkan.",
  no_password_recovery_desc:
    "Jika Anda lupa kata sandi ini, tidak ada yang dapat memulihkan akses ke folder ini untuk Anda. Simpan kata sandi di tempat yang aman.",
  folder_protected_desc:
    "Folder ini dilindungi. Masukkan kata sandi untuk mengakses isinya.",
  remove_protection_warning_title: "Hapus kata sandi folder ini",
  remove_protection_warning_desc:
    "Setelah ini, siapa pun yang masuk ke akun Anda dapat membaca folder ini tanpa kata sandi terpisah. Pastikan akun Anda sendiri terlindungi dengan baik.",
  password_strength_label: "Kekuatan kata sandi",
  all_emails_conversations: "Semua email dan percakapan",
  drafts_templates: "Draf dan templat",
  custom_folders_labels: "Folder dan label kustom",
  contacts_address_book: "Kontak dan buku alamat",
  account_preferences_settings: "Preferensi dan pengaturan akun",
  encryption_keys_security: "Kunci enkripsi dan data keamanan",
  delete_confirmation_word: "DELETE",
  type_delete_placeholder: "Ketik {word} di sini",
  enter_your_password_placeholder: "Masukkan kata sandi Anda",
  all_info_permanently_deleted:
    "Semua informasi Anda akan dihapus secara permanen.",
  password_label: "Kata sandi",
  two_factor_code_label: "Kode autentikasi dua faktor",
  type_delete_to_confirm: "Ketik {word} untuk mengonfirmasi",
  deleting_label: "Menghapus...",
  delete_account_button: "Hapus akun",
  macos: "macOS",
  windows_linux: "Windows/Linux",
  font_size_description:
    "Mengubah ukuran teks email dan sebagian teks di aplikasi. Untuk memperbesar semuanya, gunakan zoom browser.",
  font_size_reset: "Atur ulang",
  font_size_decrease: "Teks lebih kecil",
  font_size_increase: "Teks lebih besar",
  font_size_description_desktop:
    "Mengubah ukuran teks email dan sebagian teks di aplikasi. Untuk memperbesar semuanya, ubah Ukuran antarmuka di Tampilan.",
  interface_zoom: "Ukuran antarmuka",
  interface_zoom_description:
    "Memperbesar atau memperkecil teks, ikon, dan jarak di seluruh aplikasi.",
  interface_zoom_shortcut:
    "Untuk mengubah ukuran dengan keyboard, tekan Control+Plus atau Control+Minus. Untuk mengatur ulang, tekan Control+0.",
  interface_zoom_shortcut_mac:
    "Untuk mengubah ukuran dengan keyboard, tekan Command+Plus atau Command+Minus. Untuk mengatur ulang, tekan Command+0.",
  vision_description: "Pengaturan untuk meningkatkan keterlihatan dan kontras",
  color_vision_description:
    "Terapkan filter warna untuk menyesuaikan antarmuka bagi pengguna dengan gangguan penglihatan warna",
  reading_description:
    "Sesuaikan font dan jarak untuk meningkatkan keterbacaan",
  motion_layout_description: "Atur animasi dan kepadatan antarmuka",
  keyboard_shortcuts_description:
    "Gunakan pintasan keyboard untuk tindakan umum",
  manage_encryption_description:
    "Kelola kunci enkripsi dan pemulihan akun Anda",
  password_required_title: "Kata sandi diperlukan",
  enter_password_view_settings:
    "Masukkan kata sandi untuk melihat pengaturan enkripsi",
  created_date: "Dibuat {{date}}",
  export_public_key_label: "Ekspor kunci publik",
  export_private_key_label: "Ekspor kunci privat",
  verify_identity_export:
    "Kunci privat Anda membuka setiap pesan yang dikirim kepada Anda. Masukkan kata sandi untuk mengunduhnya sebagai file.",
  export_private_key_warning:
    "Simpan file di tempat yang aman dan jangan pernah membagikannya. Siapa pun yang memilikinya dapat membaca email Anda.",
  export_two_factor_hint:
    "Akun Anda menggunakan autentikasi dua faktor. Masukkan kode terbaru dari aplikasi autentikator untuk melanjutkan.",
  two_fa_code_label: "Kode verifikasi",
  codes_remaining_count: "{{remaining}} dari {{total}} tersisa",
  codes_used_count: "{{used}} digunakan",
  running_low_warning:
    "Kode pemulihan Anda hampir habis. Buat kumpulan kode baru dan simpan di tempat yang aman.",
  download_pdf: "Unduh PDF",
  regenerate_codes_label: "Buat ulang kode",
  regenerate_codes_warning:
    "Kode pemulihan saat ini akan langsung berhenti berfungsi setelah Anda membuat kode baru. Simpan kumpulan kode baru di tempat yang aman sebelum menutup jendela ini. Ketik",
  end_to_end_encrypted: "Dienkripsi ujung ke ujung",
  all_data_protected: "Email Anda yang tersimpan dienkripsi dengan kunci yang hanya Anda miliki. Aster dapat melihat detail pengiriman seperti alamat dan waktu.",
  pgp_compatible: "Kompatibel dengan PGP",
  pgp_compatible_description:
    "Kirim email terenkripsi kepada siapa pun yang menggunakan PGP.",
  emails_decrypted: "Email didekripsi",
  last_decryption: "Dekripsi terakhir",
  encryption_behavior: "Perilaku enkripsi",
  control_encryption_description:
    "Atur cara enkripsi diterapkan pada email Anda",
  encryption_title: "Enkripsi",
  alias_limit_all_used:
    "Anda telah menggunakan {{used}} dari {{count}} alias pada paket saat ini.",
  alias_forwards_description:
    "Buat alamat baru yang meneruskan email ke kotak masuk Anda.",
  address_label: "Alamat",
  display_name_sender_note:
    "Ditampilkan sebagai nama pengirim saat Anda membalas dari alias ini.",
  aliases_description:
    "Buat alamat email alternatif yang meneruskan email ke kotak masuk utama Anda. Gunakan untuk melindungi privasi atau mengatur email masuk.",
  twin_address_reserved: "Dicadangkan untuk Anda",
  twin_address_available: "Tersedia untuk Anda",
  twin_address_reserved_multiple:
    "Dicadangkan untuk Anda di {{ count }} domain",
  twin_address_create: "Buat alias",
  twin_address_dismiss: "Tutup",
  custom_domain_addresses_note:
    "Anda juga dapat membuat alamat pada domain khusus yang telah diverifikasi.",
  alias_taken_try_different: "Alias ini sudah digunakan. Coba nama lain.",
  alias_is_available: "Alias ini tersedia.",
  alias_not_available: "Alias ini tidak tersedia.",
  checking_availability: "Memeriksa ketersediaan...",
  upgrade_plan_more_aliases:
    "Tingkatkan paket untuk membuat lebih banyak alias dan mendapatkan fitur tambahan.",
  upgrade_plan_more_domains:
    "Tingkatkan paket untuk menambahkan lebih banyak domain dan mendapatkan fitur tambahan.",
  custom_domains_not_available: "Domain khusus tidak tersedia",
  no_aliases_yet:
    "Belum ada alias tambahan. Buat alias untuk melindungi privasi Anda.",
  no_domains_yet: "Belum ada domain khusus",
  add_first_domain: "Tambahkan domain khusus pertama Anda untuk memulai",
  continue_setup: "Lanjutkan penyiapan",
  domain_pending_hint:
    "Untuk mengonfigurasi data DNS dan memverifikasi domain, klik Lanjutkan penyiapan.",
  verified_count: "{{count}}/5 terverifikasi",
  domain_receives_mail_send_pending:
    "Dapat menerima email. Untuk mengirim dari domain ini, selesaikan penyiapan.",
  used_count: "{{current}} / {{max}} digunakan",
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
  alias_usage_remaining: "{{count}} alias tersisa pada paket Anda",
  alias_usage_remaining_one: "{{count}} alias tersisa pada paket Anda",
  alias_usage_remaining_other: "{{count}} alias tersisa pada paket Anda",
  alias_cap_upsell_benefit:
    "{{plan}} memberi Anda {{aliases}} alias dengan harga {{price}} per bulan.",
  alias_cap_upsell_benefit_unlimited:
    "{{plan}} memberi Anda alias tanpa batas dengan harga {{price}} per bulan.",
  alias_cap_upsell_alternative:
    "{{plan}} menghapus batas alias jika Anda membutuhkan lebih banyak.",
  alias_cap_upsell_title: "Dapatkan lebih banyak alias",
  alias_cap_upsell_cta: "Tingkatkan ke {{plan}}",
  special_offer_button: "Penawaran khusus",
  special_offer_title: "Email privat, setengah harga",
  special_offer_subtitle: "Diskon 50% untuk 12 bulan pertama",
  special_offer_terms: "Diskon {{percent}}% untuk {{months}} bulan pertama",
  special_offer_price_period: "per bulan",
  special_offer_save_badge: "Hemat {{percent}}%",
  special_offer_unavailable:
    "Penawaran ini sudah tidak tersedia. Anda tetap dapat meningkatkan paket dengan harga normal.",
  special_offer_checkout_error: "Pembayaran tidak dapat dimulai. Coba lagi.",
  special_offer_was_price: "Sebelumnya {{price}} per bulan",
  special_offer_original_price: "Harga asli: {{price}}",
  special_offer_cta: "Dapatkan diskon {{percent}}%",
  special_offer_feature_aliases: "Alias tanpa batas",
  special_offer_feature_vanguard: "Keamanan tingkat lanjut dengan Vanguard",
  special_offer_feature_storage: "Penyimpanan terenkripsi 500 GB",
  special_offer_why_body:
    "Aster adalah perusahaan independen yang dikelola oleh tim kecil, dan dukungan Anda sangat berarti bagi kami. Langganan membantu menjaga layanan tetap berjalan dan memungkinkan kami terus mengembangkan Aster dengan penuh perhatian setiap hari. Penawaran ini memudahkan Anda untuk mulai menggunakannya.",
  special_offer_why_label: "Mengapa ada penawaran ini?",
  special_offer_feature_vanguard_body:
    "Kunci aplikasi dan perlindungan privasi tingkat lanjut.",
  special_offer_feature_domains_body:
    "Kirim email dari alamat pada domain milik Anda.",
  special_offer_feature_domains: "Hingga 30 domain khusus",
  special_offer_feature_storage_body:
    "Ruang untuk email dan file selama bertahun-tahun.",
  special_offer_feature_aliases_body:
    "Gunakan alamat berbeda untuk setiap situs.",
  special_offer_fine_print:
    "Anda membayar {{offer_price}} per bulan selama {{months}} bulan pertama. Setelah itu, paket diperpanjang dengan harga {{price}} per bulan hingga Anda membatalkannya di Pengaturan.",
  special_offer_dismiss: "Jangan tampilkan penawaran ini lagi",
  special_offer_dismissed_toast:
    "Kami tidak akan menampilkan penawaran ini lagi.",
  special_offer_success_title: "Terima kasih. Paket Anda sekarang Nova.",
  special_offer_success_body:
    "Terima kasih telah berlangganan. Dukungan Anda sangat berarti bagi kami.",
  special_offer_hero_duration: "selama {{months}} bulan",
  special_offer_price_period_year: "per tahun",
  special_offer_hero_duration_year: "untuk tahun pertama Anda",
  special_offer_fine_print_year:
    "Anda membayar {{offer_price}} untuk tahun pertama. Setelah itu, paket diperpanjang dengan harga {{price}} per tahun hingga Anda membatalkannya di Pengaturan.",
  special_offer_billing_period: "Periode penagihan",
  special_offer_black_friday_title:
    "Black Friday: diskon {{percent}}% selama {{months}} bulan",
  special_offer_black_friday_body:
    "Dapatkan diskon {{percent}}% untuk paket tahunan apa pun, atau paket bulanan apa pun kecuali Star, selama {{months}} bulan pertama.",
  holiday_offer_hero_off: "DISKON",
  holiday_offer_hero_first_months: "untuk {{months}} bulan pertama Anda",
  holiday_offer_title:
    "Penawaran liburan: diskon {{percent}}% selama {{months}} bulan",
  holiday_offer_body:
    "Dapatkan diskon {{percent}}% untuk {{months}} bulan pertama pada paket tahunan apa pun, atau paket bulanan apa pun kecuali Star.",
  holiday_offer_mode_label: "Untuk siapa penawaran ini",
  holiday_offer_for_me: "Untuk saya",
  holiday_offer_as_gift: "Sebagai hadiah",
  holiday_gift_choose_plan: "Pilih paket untuk diberikan",
  holiday_gift_for_term: "untuk {{term}}",
  gift_term_1_month: "1 bulan",
  gift_term_3_months: "3 bulan",
  gift_term_6_months: "6 bulan",
  gift_term_1_year: "1 tahun",
  gift_length_label: "Durasi hadiah",
  gift_star_min_term: "Tersedia untuk 3 bulan atau lebih",
  gift_button_hide: "Sembunyikan tombol hadiah",
  gift_button_dont_show: "Jangan tampilkan tombol hadiah lagi",
  gift_button_hidden_toast: "Tombol hadiah disembunyikan.",
  gift_error_limit_reached:
    "Anda telah membeli jumlah hadiah maksimum untuk penawaran ini.",
  gift_error_checkouts_open:
    "Anda memiliki beberapa pembelian hadiah yang belum selesai. Coba lagi nanti.",
  gift_error_unavailable: "Hadiah tidak tersedia saat ini.",
  gift_error_already_redeemed: "Hadiah ini sudah ditukarkan.",
  gift_error_void: "Hadiah ini tidak berlaku lagi.",
  gift_error_not_found:
    "Tautan hadiah ini tidak valid. Pastikan Anda menyalin seluruh tautan.",
  gift_error_own_purchase:
    "Anda tidak dapat menukarkan hadiah yang Anda beli. Kirim tautannya kepada penerima hadiah.",
  gift_error_recipient_has_plan:
    "Akun ini sudah memiliki paket berbayar. Untuk menggunakan hadiah ini, masuk dengan akun yang memakai paket gratis.",
  gift_error_generic: "Terjadi kesalahan. Coba lagi.",
  gift_status_ready: "Siap dikirim",
  gift_status_redeemed: "Sudah ditukarkan",
  gift_status_void: "Tidak berlaku lagi",
  gift_link_copied: "Tautan hadiah disalin",
  gift_row_title: "{{plan}} selama {{term}}",
  gift_copy_link: "Salin tautan",
  gift_buy_unavailable: "Hadiah sedang tidak dijual saat ini.",
  gift_purchase_received:
    "Terima kasih atas pembelian Anda. Tautan hadiah Anda akan segera muncul di sini.",
  gift_purchase_cancelled: "Pembayaran dibatalkan. Anda tidak dikenai biaya.",
  gift_back_to_mail: "Kembali ke Mail",
  gift_page_title: "Hadiah",
  gift_page_body:
    "Kirim setiap tautan kepada orang yang dituju. Untuk menukarkannya, mereka masuk atau membuat akun.",
  gift_pending:
    "Pembayaran Anda sedang dikonfirmasi. Tautan hadiah Anda akan segera muncul di sini.",
  gift_buy_title: "Berikan hadiah",
  gift_redeem_unavailable_title: "Hadiah ini tidak tersedia",
  gift_redeemed_title: "Anda sekarang memiliki {{plan}}",
  gift_redeemed_body: "Hadiah Anda berlaku selama {{term}}.",
  gift_open_mail: "Buka Aster Mail",
  gift_redeem_title: "Anda mendapatkan Aster {{plan}} sebagai hadiah",
  gift_redeem_body:
    "Seseorang memberi Anda {{term}} Aster {{plan}}. Untuk menukarkannya, masuk dengan akun paket gratis.",
  gift_redeem_cta: "Tukarkan hadiah",
  gift_redeem_fine_print: "Hadiah berlaku untuk akun yang sedang Anda gunakan.",
  gift_create_account: "Buat akun",
  gift_sign_in: "Masuk",
  gift_billing_entry_title: "Berikan Aster sebagai hadiah",
  gift_billing_entry_body:
    "Beli Aster untuk orang lain dan kirim tautan untuk menukarkannya.",
  gift_billing_entry_cta: "Berikan hadiah",
  gift_hero_line: "Hadiahkan Aster {{percent}}% lebih murah",
  gift_modal_title: "Hadiahkan Aster",
  gift_page_headline: "Hadiahkan Aster {{percent}}% lebih murah",
  gift_recipient_benefit:
    "Penerima mendapat kotak masuk dan kalender pribadi yang terenkripsi, tanpa iklan.",
  gift_offer_ends_on: "Penawaran berakhir {{date}}",
  gift_features_title: "Yang didapat dengan {{plan}}",
  gift_cta_full: "Hadiahkan {{plan}} {{term}} seharga {{price}}",
  gift_how_it_works: "Bayar sekali. Hadiah tidak pernah diperpanjang.",
  gift_page_lead:
    "Berikan email pribadi dan kalender pribadi yang dilindungi enkripsi end-to-end kepada teman atau anggota keluarga. Pilih paket dan durasi, bayar sekali, lalu kirim tautan hadiahnya. Aster tidak punya iklan dan tidak punya investor, jadi setiap hadiah membantu mendanai pengembangan berikutnya.",
  gift_history_title: "Hadiah Anda",
  special_offer_ends_in: "Berakhir dalam {{time}}",
  special_offer_not_on_star_monthly: "Tidak tersedia untuk paket bulanan Star",
  special_offer_renews_at:
    "Diperpanjang dengan harga {{price}} setelah {{months}} bulan",
  special_offer_prices_in_usd:
    "Harga dalam dolar AS (USD), mata uang yang Anda gunakan untuk membayar.",
  special_offer_success_title_plan:
    "Terima kasih. Paket Anda sekarang {{plan}}.",
  special_offer_choose_plan: "Pilih paket",
  plan_billing_terms:
    "Langganan diperpanjang otomatis dengan tarif standar hingga Anda membatalkannya. Batalkan kapan saja di Pengaturan.",
  upgrade_offer_note: "Diskon {{percent}}% Anda diterapkan saat pembayaran.",
  dns_records_for_domain: "Data DNS untuk domain ini:",
  add_dns_records_description:
    "Tambahkan data DNS berikut di registrar domain Anda untuk memverifikasi kepemilikan dan mengaktifkan email:",
  domain_promo_title: "Gunakan domain khusus milik Anda",
  domain_promo_subtitle:
    "Hubungkan domain Anda untuk mengirim dan menerima email dengan alamat pribadi pilihan Anda",
  domain_purchase_banner_title: "Dapatkan domain email milik Anda sendiri",
  domain_purchase_banner_subtitle:
    "Cari, beli, dan mulai menerima email dalam hitungan detik. DNS disiapkan untuk Anda.",
  domain_purchase_banner_cta: "Beli domain",
  domain_purchase_title: "Beli domain",
  domain_purchase_search_placeholder: "Cari nama domain",
  domain_purchase_per_year: "{{price}}/tahun",
  domain_purchase_term_total: "Total {{price}}",
  domain_purchase_how_heading: "Cara kerjanya",
  domain_purchase_spec_heading: "Detail domain",
  domain_purchase_spec_registrar_value: "NameSilo, terakreditasi ICANN",
  domain_purchase_spec_transfer: "Kunci transfer",
  domain_purchase_spec_transfer_value:
    "60 hari setelah pendaftaran, sesuai aturan ICANN",
  domain_purchase_spec_records: "Data DNS yang dapat Anda tambahkan",
  domain_purchase_spec_setup: "Waktu penyiapan",
  domain_purchase_spec_setup_value: "Sekitar satu menit setelah pembayaran",
  domain_purchase_after_heading: "Setelah Anda membayar",
  domain_purchase_how_search_title: "Cari nama",
  domain_purchase_how_search_desc:
    "Aster memeriksa setiap ekstensi yang dijualnya dan menampilkan harga tahun pertama serta harga perpanjangan untuk masing-masing.",
  domain_purchase_how_pay_title: "Bayar dengan aman",
  domain_purchase_how_pay_desc:
    "Pilih 1 hingga 3 tahun dan bayar di halaman pembayaran Stripe. Anda melihat harga perpanjangan sebelum membayar.",
  domain_purchase_how_live_title: "Mulai gunakan",
  domain_purchase_how_live_desc:
    "Aster mendaftarkan domain, menambahkan data DNS email, dan menyiapkannya untuk alamat baru dalam sekitar satu menit.",
  domain_purchase_faq_heading: "Pertanyaan umum",
  domain_purchase_faq_registrar_q: "Di mana domain didaftarkan?",
  domain_purchase_faq_registrar_a:
    "Aster mendaftarkannya untuk Anda melalui NameSilo, registrar yang terakreditasi ICANN. Untuk memindahkannya ke registrar lain nanti, hubungi dukungan. ICANN mengunci pendaftaran baru selama 60 hari pertama.",
  domain_purchase_faq_renew_q: "Bagaimana cara kerja perpanjangan?",
  domain_purchase_faq_renew_a:
    "Saat perpanjangan otomatis aktif, Aster mengirimkan harga lewat email, lalu menagih kartu tersimpan Anda 30 hari sebelum domain kedaluwarsa. Anda dapat menonaktifkannya dan memperpanjang domain sendiri.",
  domain_purchase_faq_web_q: "Bisakah saya memakai domain untuk situs web?",
  domain_purchase_faq_web_a:
    "Ya. Di pengelolaan DNS, Anda dapat mengarahkan domain ke situs web atau menambahkan data lainnya.",
  domain_purchase_faq_refund_q: "Bisakah saya mendapatkan pengembalian dana?",
  domain_purchase_faq_refund_a:
    "Pendaftaran bersifat final setelah domain dibuat. Jika domain tidak lagi tersedia sebelum Aster mendaftarkannya, pembayaran Anda dikembalikan secara otomatis.",
  domain_purchase_faq_own_q: "Sudah punya domain?",
  domain_purchase_faq_own_a:
    "Tambahkan di Pengaturan pada bagian Domain. Aster menampilkan data DNS yang perlu Anda tambahkan di registrar Anda saat ini.",
  domain_purchase_taken: "Sudah digunakan",
  domain_purchase_unchecked: "Tidak dapat diperiksa",
  domain_purchase_unchecked_hint:
    "Domain ini tidak dapat diperiksa saat ini. Coba lagi nanti.",
  domain_purchase_no_results: "Tidak ditemukan domain yang tersedia",
  domain_purchase_renews_at: "Diperpanjang dengan harga {{price}}/tahun",
  domain_purchase_years: "Periode pendaftaran",
  domain_purchase_one_year: "1 tahun",
  domain_purchase_n_years: "{{count}} tahun",
  domain_purchase_pay_with: "Bayar dengan",
  domain_purchase_pay_card: "Kartu",
  domain_purchase_buy: "Beli seharga {{price}}",
  domain_purchase_search_hint:
    "Masukkan nama atau domain lengkap, seperti namaanda.com.",
  domain_purchase_status_available: "Tersedia",
  domain_purchase_taken_note:
    "Domain ini sudah terdaftar. Coba salah satu akhiran di bawah.",
  domain_purchase_not_offered: "Tidak ditawarkan",
  domain_purchase_tld_not_offered:
    "Aster tidak menjual domain .{{tld}}. Coba salah satu akhiran di bawah.",
  domain_purchase_first_year: "Tahun pertama",
  domain_purchase_first_year_then: "Tahun pertama, lalu {{price}} per tahun",
  domain_purchase_per_year_note: "Per tahun",
  domain_purchase_col_domain: "Domain",
  domain_purchase_col_renewal: "Perpanjangan",
  domain_purchase_select: "Pilih",
  domain_purchase_select_domain: "Pilih {{domain}}",
  domain_purchase_other_endings: "Ekstensi lainnya",
  domain_purchase_no_results_hint:
    "Coba kata lain atau nama yang lebih pendek.",
  domain_purchase_included_privacy_desc:
    "Nama dan detail kontak Anda tidak dicantumkan di catatan WHOIS publik jika registri mengizinkannya.",
  domain_purchase_included_dns_desc:
    "Aster menambahkan semua catatan DNS email untuk Anda.",
  domain_purchase_included_addresses_title: "Alamat di domain Anda",
  domain_purchase_included_addresses_desc:
    "Buat alamat di domain ini. Alamat tersebut dihitung dalam batas alamat paket Anda.",
  domain_purchase_renewal_heading: "Perpanjangan",
  domain_purchase_included_renewal_desc:
    "Perpanjang secara otomatis, atau perpanjang domain sendiri sebelum kedaluwarsa.",
  domain_purchase_renews_on:
    "Kedaluwarsa pada {{date}}. Diperpanjang otomatis seharga {{price}} per tahun.",
  domain_purchase_expires_on_many:
    "Domain ini kedaluwarsa pada {{date}}. Untuk mempertahankannya, perpanjang sebelum tanggal tersebut dengan total {{price}} per tahun.",
  domain_purchase_expires_on:
    "Kedaluwarsa pada {{date}}. Untuk mempertahankan domain, perpanjang sebelum tanggal itu seharga {{price}} per tahun.",
  domain_purchase_card_note:
    "Anda membayar di halaman checkout Stripe yang aman.",
  domain_purchase_setting_up_label: "Harap tunggu, kami sedang menyiapkannya",
  domain_purchase_agree_label:
    "Saya menyetujui {{aster}}, {{registrar}}, dan {{icann}}.",
  domain_purchase_agree_details:
    "Aster mendaftarkan {{domain}} untuk Anda melalui NameSilo, registrar yang terakreditasi ICANN. Pendaftaran bersifat final setelah domain dibuat.",
  domain_purchase_agree_required: "Setujui ketentuan untuk melanjutkan.",
  domain_purchase_detail_renewal: "Perpanjangan",
  domain_purchase_detail_term: "Pendaftaran",
  domain_purchase_detail_term_value: "1 hingga 3 tahun",
  domain_purchase_detail_email: "Email",
  domain_purchase_detail_email_value: "Siap untuk Aster Mail",
  domain_purchase_taken_short: "Sudah didaftarkan orang lain",
  domain_purchase_unchecked_short: "Coba lagi sebentar lagi",
  domain_purchase_my_domains: "Domain saya",
  domain_purchase_nav_group: "Domain",
  domain_purchase_nav_dns: "Pengelolaan DNS",
  domain_purchase_dns_desc:
    "Edit catatan DNS untuk domain yang Anda beli melalui Aster.",
  domain_purchase_dns_empty_desc:
    "Setelah Anda membeli domain, Anda dapat mengelola catatan DNS-nya di sini.",
  domain_purchase_settings_renewal_title: "Perpanjangan",
  domain_purchase_settings_renewal_desc:
    "Pilih domain mana yang diperpanjang otomatis sebelum kedaluwarsa.",
  domain_purchase_settings_addresses_title: "Alamat dan pengiriman",
  domain_purchase_settings_addresses_desc:
    "Buat alamat, siapkan catch-all, dan periksa kesehatan DNS di Pengaturan.",
  domain_purchase_orders_error: "Domain Anda tidak dapat dimuat. Coba lagi.",
  domain_purchase_hero_title: "Temukan domain untuk email Anda",
  domain_purchase_hero_title_accent: "domain",
  domain_purchase_tld_kind_generic:
    "Ekstensi umum. Siapa pun dapat mendaftarkannya.",
  domain_purchase_tld_kind_https:
    "Ekstensi umum. Situs web wajib memakai HTTPS, dan email berfungsi seperti biasa.",
  domain_purchase_tld_kind_country_open:
    "Kode negara untuk {{country}}, terbuka untuk siapa pun di seluruh dunia.",
  domain_purchase_tld_kind_country_local:
    "Kode negara untuk {{country}}. Registri mungkin mewajibkan alamat atau kehadiran lokal.",
  domain_purchase_tld_info_label: "Tentang .{{tld}}",
  domain_purchase_hero_sub:
    "Cari nama, dan Aster menyiapkan domain untuk email Anda.",
  domain_purchase_buy_action: "Beli",
  domain_purchase_buy_domain: "Beli {{domain}}",
  domain_purchase_error: "Pembelian tidak dapat diselesaikan. Coba lagi.",
  domain_purchase_error_taken:
    "Domain tersebut baru saja digunakan orang lain. Pilih domain lain.",
  domain_purchase_error_item_taken:
    "{{domain}} baru saja digunakan orang lain. Hapus dari pesanan, lalu coba lagi.",
  domain_purchase_error_order_not_allowed:
    "Pesanan ini belum tersedia di akun Anda saat ini. Coba lebih sedikit domain atau periode yang lebih singkat, atau hubungi dukungan.",
  domain_purchase_error_limit:
    "Anda telah mencapai batas domain pada paket Anda. Tingkatkan paket untuk menambahkan domain lainnya.",
  domain_purchase_error_slow_down:
    "Terlalu banyak pesanan domain saat ini. Selesaikan pesanan yang sedang diproses atau tunggu hingga selesai.",
  domain_purchase_error_paused:
    "Pembelian domain dijeda selama beberapa menit. Coba lagi sebentar lagi.",
  domain_purchase_error_not_allowed:
    "Domain ini tidak tersedia untuk akun Anda saat ini. Coba nama lain atau hubungi dukungan.",
  domain_purchase_progress_title: "Menyiapkan {{domain}}",
  domain_purchase_step_payment: "Pembayaran diterima",
  domain_purchase_step_registering: "Memesan domain Anda",
  domain_purchase_step_dns: "Menyiapkan data DNS",
  domain_purchase_step_activating: "Menyiapkan kotak surat Anda",
  domain_purchase_step_done: "Domain aktif",
  domain_purchase_done_note:
    "Sekarang Anda dapat membuat alamat di domain ini.",
  domain_purchase_slow_note:
    "Proses ini memerlukan waktu lebih lama dari biasanya. Kami akan menyelesaikannya di latar belakang dan mengirim email saat selesai.",
  domain_purchase_refunded:
    "Domain ini tidak lagi tersedia sebelum kami dapat mendaftarkannya. Pembayaran Anda telah dikembalikan.",
  domain_purchase_order_expired:
    "Pesanan ini kedaluwarsa sebelum dibayar. Mulai pembelian baru untuk mendapatkan domain.",
  domain_purchase_order_lapsed:
    "Domain ini telah mencapai tanggal kedaluwarsa dan tidak lagi aktif. Beli kembali untuk mengaktifkannya.",
  domain_purchase_try_instead: "Coba salah satu pilihan ini",
  domain_purchase_empty_subtitle:
    "Masukkan kata, nama, atau domain lengkap. Kami memeriksa semua ekstensi yang dijual dan menampilkan yang tersedia.",
  domain_purchase_empty_included:
    "Setiap domain dilengkapi DNS yang disiapkan untuk Anda, alamat tanpa batas, dan privasi WHOIS jika diizinkan oleh registri.",
  domain_purchase_terms_inline:
    "Domain didaftarkan melalui NameSilo. Dengan membeli, Anda menyetujui {{aster}}, {{registrar}}, dan {{icann}}. Pendaftaran bersifat final setelah domain dibuat.",
  domain_purchase_empty_title: "Masukkan nama untuk mulai mencari",
  domain_purchase_search_failed:
    "Pencarian tidak dapat diselesaikan. Coba lagi.",
  domain_purchase_search_rate_limited:
    "Terlalu banyak pencarian. Coba lagi dalam satu menit.",
  domain_purchase_not_released:
    "Pembelian domain belum tersedia. Fitur ini akan hadir dalam pembaruan mendatang.",
  domain_purchase_retry: "Coba lagi",
  domain_purchase_step_choose: "Pilih nama",
  domain_purchase_step_checkout: "Pembayaran",
  domain_purchase_step_activate: "Aktifkan",
  domain_purchase_steps_label: "Langkah pembelian",
  domain_dns_checked: "Data diperiksa",
  domain_dns_records_load_failed: "Tidak dapat memuat data untuk domain ini.",
  domain_dns_record_found: "Ditemukan",
  domain_dns_record_missing: "Belum ditemukan",
  domain_dns_check_records: "Periksa data",
  domain_dns_filter_placeholder: "Filter domain",
  domain_dns_preview_title: "Catatan yang ditambahkan Aster untuk Anda",
  domain_dns_preview_desc:
    "Saat Anda membeli domain, Aster membuat catatan ini agar email Anda langsung berfungsi. Anda dapat menambahkan catatan untuk situs web atau layanan lain di sampingnya.",
  domain_dns_preview_mx:
    "Mengirimkan email untuk domain Anda ke kotak masuk Aster Anda.",
  domain_dns_preview_spf:
    "Mencantumkan server yang boleh mengirim email dari domain Anda.",
  domain_dns_preview_dkim:
    "Menandatangani email keluar agar penyedia lain dapat memverifikasinya.",
  domain_dns_preview_dmarc:
    "Memberi tahu penyedia lain apa yang harus dilakukan dengan email yang memalsukan domain Anda.",
  domain_settings_defaults_title: "Termasuk di setiap domain",
  domain_settings_registrar: "Registrar",
  domain_settings_registrar_desc:
    "NameSilo, registrar yang terakreditasi ICANN. Untuk mentransfer domain, hubungi dukungan.",
  domain_settings_payments: "Pembayaran",
  domain_dns_connect_domain: "Hubungkan domain milik Anda",
  domain_dns_empty_desc:
    "Beli domain atau hubungkan domain milik Anda untuk mengelola data DNS-nya di sini.",
  domain_dns_empty_title: "Belum ada domain",
  domain_dns_filter_empty: "Tidak ada domain yang cocok dengan filter Anda.",
  domain_dns_connected_desc:
    "Domain ini memakai penyedia DNS lain. Tambahkan data ini di sana, lalu periksa di sini.",
  domain_dns_connected_title: "Domain terhubung",
  domain_dns_status_ready: "Semua data ditemukan",
  domain_dns_status_partial: "{{found}} dari {{total}} data ditemukan",
  domain_dns_show_records: "Tampilkan data",
  domain_dns_hide_records: "Sembunyikan data",
  domain_dns_expires_soon:
    "Berakhir pada {{date}} dan tidak diperpanjang otomatis. Perpanjang untuk mempertahankan domain.",
  domain_purchase_intro_title: "Temukan domain email Anda",
  domain_purchase_intro_sub:
    "Jawab dua pertanyaan untuk melihat domain yang tersedia.",
  domain_purchase_intro_name_q:
    "Nama apa yang Anda inginkan? Nama bisnis, proyek, atau nama Anda sendiri.",
  domain_purchase_intro_name_ph:
    "Ketik nama, misalnya harborcoffee atau alexcarter",
  domain_purchase_intro_tld_q: "Punya ekstensi favorit?",
  domain_purchase_intro_cta: "Tampilkan domain yang tersedia",
  domain_purchase_intro_skip: "Lewati dan cari",
  domain_purchase_intro_replay: "Tampilkan panduan awal lagi",
  domain_purchase_intro_examples: "Atau mulai dari contoh",
  domain_purchase_intro_tld_title: "Sekarang pilih ekstensi",
  domain_purchase_intro_tld_sub:
    "Ekstensi memengaruhi harga dan karakter alamat Anda. Jika belum yakin, biarkan Semua agar semua pilihan yang sesuai ditampilkan.",
  domain_purchase_results_for: "Hasil untuk {{name}}",
  domain_purchase_results_for_sub:
    "Pilih domain. Pembayaran memerlukan sekitar satu menit, dan alamat baru Anda dapat menerima email segera setelah selesai.",
  domain_purchase_change_name: "Ubah nama",
  domain_purchase_purchased_desc:
    "Domain yang Anda beli melalui Aster akan muncul di sini dan otomatis berfungsi sebagai domain khusus. Pilih nama, bayar, lalu langsung gunakan.",
  domain_purchase_filter_price: "Harga maksimum",
  domain_purchase_filter_price_any: "Harga berapa pun",
  domain_purchase_more_suggestions: "Buat lebih banyak ide",
  domain_purchase_sort_by: "Urutkan berdasarkan",
  domain_purchase_results_heading: "Hasil",
  domain_purchase_total_results: "Total {{count}} hasil",
  domain_purchase_total_results_one: "Total {{count}} hasil",
  domain_purchase_save_percent: "Hemat {{percent}}%",
  domain_purchase_cart: "Keranjang",
  domain_purchase_add_to_cart_short: "Tambahkan ke keranjang",
  domain_purchase_cart_empty: "Keranjang Anda kosong",
  domain_purchase_cart_empty_hint:
    "Cari nama lalu pilih Tambahkan ke keranjang.",
  domain_purchase_cart_first_year: "Total tahun pertama",
  domain_purchase_nav_pricing: "Harga",
  domain_purchase_nav_connect: "Hubungkan domain",
  domain_purchase_nav_search: "Cari domain",
  domain_purchase_pricing_filter: "Filter ekstensi",
  domain_purchase_pricing_empty:
    "Tidak ada ekstensi yang cocok dengan pencarian Anda.",
  domain_purchase_sample_prices:
    "Contoh harga untuk {{name}}. Cari domain Anda untuk melihat harganya.",
  domain_transfer_in_support:
    "Tanyakan kepada tim dukungan tentang transfer domain",
  domain_transfer_in_subject: "Transfer domain ke Aster",
  domain_purchase_prices_failed: "Harga gagal dimuat. Coba lagi nanti.",
  domain_purchase_withdrawal_notice:
    "Aster memulai pendaftaran segera setelah Anda membayar. Setelah domain terdaftar, Anda tidak dapat membatalkan pesanan atau mendapatkan pengembalian dana.",
  domain_purchase_auto_renew_consent:
    "Anda mengizinkan Aster menagih kartu Anda {{price}} setiap tahun saat domain diperpanjang. Anda dapat menonaktifkan perpanjangan otomatis di Domain saya kapan saja.",
  domain_purchase_cart_aria: "Keranjang, {{count}} domain",
  domain_purchase_cart_aria_one: "Keranjang, {{count}} domain",
  domain_purchase_add_to_cart: "Tambahkan {{domain}} ke keranjang",
  domain_purchase_remove_from_cart: "Hapus {{domain}} dari keranjang",
  domain_purchase_checkout: "Checkout",
  domain_purchase_one_domain: "1 domain",
  domain_purchase_n_domains: "{{count}} domain",
  domain_purchase_cart_full:
    "Keranjang Anda dapat memuat hingga {{count}} domain.",
  domain_purchase_search_button: "Cari",
  domain_purchase_popular_endings: "Ekstensi populer",
  domain_purchase_pricing_heading: "Harga domain",
  domain_purchase_col_ending: "Ekstensi",
  domain_purchase_col_register: "Daftar",
  domain_purchase_placeholder_tld: "Cari domain {{tld}}",
  domain_purchase_order_summary: "Ringkasan pesanan",
  domain_purchase_summary_whois: "Privasi WHOIS",
  domain_purchase_summary_dns: "Penyiapan DNS otomatis",
  domain_purchase_summary_included: "Termasuk",
  domain_purchase_summary_not_available: "Tidak tersedia",
  domain_purchase_total_today: "Total hari ini",
  domain_purchase_secure_checkout: "Pembayaran aman melalui Stripe",
  domain_purchase_included_heading: "Semua yang termasuk dalam domain Anda",
  domain_purchase_renew: "Perpanjang",
  domain_purchase_manage: "Kelola",
  domain_purchase_manage_description:
    "Tinjau pendaftaran ini dan perpanjang sebelum kedaluwarsa.",
  domain_purchase_manage_status: "Status",
  domain_purchase_manage_status_active: "Aktif",
  domain_purchase_manage_status_expiring: "Segera kedaluwarsa",
  domain_purchase_manage_registered: "Terdaftar",
  domain_purchase_manage_expires: "Kedaluwarsa",
  domain_purchase_manage_term: "Jangka waktu",
  domain_purchase_manage_paid: "Dibayar",
  domain_purchase_manage_auto_renew_note:
    "Domain ini tidak diperpanjang secara otomatis. Untuk mempertahankannya, perpanjang sebelum tanggal kedaluwarsa.",
  domain_purchase_auto_renew_label: "Perpanjang otomatis",
  domain_purchase_auto_renew_hint:
    "Aster menagih kartu Anda setahun sekali dan mengirim email berisi harga 15 hari sebelum setiap penagihan. Anda dapat menonaktifkan perpanjangan otomatis di Domain saya kapan saja.",
  domain_purchase_manage_auto_renew_on_note:
    "Aster menagih kartu tersimpan Anda 30 hari sebelum tanggal kedaluwarsa dan mengirim email berisi harga 15 hari sebelumnya.",
  domain_purchase_manage_auto_renew_error:
    "Perpanjangan otomatis tidak dapat diperbarui. Coba lagi.",
  domain_purchase_manage_dns: "Kelola DNS",
  domain_purchase_manage_support_note:
    "Untuk pertanyaan tentang penagihan atau pengembalian dana, hubungi dukungan.",
  domain_purchase_manage_support_subject: "Bantuan untuk {{domain}}",
  domain_manage_tab_registration: "Pendaftaran",
  domain_manage_summary_renews: "Aktif hingga {{date}}. Diperpanjang otomatis.",
  domain_manage_summary_expires:
    "Aktif hingga {{date}}. Perpanjang sebelum itu agar tetap milik Anda.",
  domain_manage_summary_lapsed: "Kedaluwarsa pada {{date}}.",
  domain_manage_dns_note:
    "Tambahkan catatan untuk situs web, verifikasi, dan layanan lain. Perubahan biasanya berlaku dalam satu jam.",
  domain_manage_dns_unavailable:
    "Aster tidak meng-host DNS domain ini, jadi kelola catatannya di tempat Anda mendaftarkannya.",
  domain_manage_open_mail_setup: "Buka penyiapan email",
  domain_manage_renew_title: "Perpanjang sekarang",
  domain_manage_renew_hint:
    "Bayar periode berikutnya sekarang tanpa menunggu tanggal perpanjangan.",
  domain_manage_details_title: "Detail",
  domain_manage_renewal_title: "Perpanjangan",
  domain_manage_help_title: "Transfer dan dukungan",
  domain_manage_support_hint:
    "Kirim email ke tim kami tentang tagihan, transfer, atau DNS untuk domain ini.",
  domain_manage_back_to_list: "Kembali ke Domain saya",
  domain_manage_missing_title: "Domain tidak ditemukan",
  domain_manage_missing_desc:
    "Domain ini tidak ada di akun Anda atau tidak dapat dimuat. Kembali ke daftar dan coba lagi.",
  domain_manage_dns_unavailable_title: "DNS tidak dikelola di sini",
  domain_transfer_button: "Transfer",
  domain_transfer_title: "Transfer domain",
  domain_transfer_hint:
    "Pindahkan domain ini ke registrar lain. Dukungan akan mengirim kode transfer ke kotak masuk Aster Anda.",
  domain_transfer_message:
    "Untuk memindahkan {{domain}} ke registrar lain, Anda memerlukan kode transfer. Saat melanjutkan, Aster akan membuka email untuk dukungan. Tim dukungan akan memastikan permintaan berasal dari akun ini, lalu mengirim kode ke kotak masuk Aster Anda. Transfer biasanya memerlukan waktu 5 hingga 7 hari setelah Anda memulainya di registrar baru.",
  domain_transfer_locked_message:
    "Registrar tidak mengizinkan transfer dalam {{count}} hari sejak pendaftaran. Anda dapat meminta transfer untuk {{domain}} mulai {{date}}.",
  domain_transfer_confirm: "Kirim email ke dukungan",
  domain_transfer_email_subject: "Permintaan transfer untuk {{domain}}",
  domain_transfer_email_body:
    "Saya ingin memindahkan {{domain}} ke registrar lain. Kirim kode transfer ke alamat ini.\n\nID pesanan: {{order_id}}\nRegistrar baru:",
  purchased_dns_title: "Data DNS",
  purchased_dns_lock_frozen:
    "Pengeditan dijeda untuk domain ini. Hubungi dukungan untuk mengetahui lebih lanjut.",
  purchased_dns_lock_payment:
    "Pengeditan dinonaktifkan karena pembayaran untuk domain ini dibatalkan.",
  purchased_dns_lock_lapsed:
    "Pengeditan dinonaktifkan karena domain ini kedaluwarsa. Perpanjang untuk membuat perubahan.",
  purchased_dns_lock_suspended:
    "Pengeditan dinonaktifkan karena domain ini ditangguhkan.",
  purchased_dns_lock_editing_off:
    "Anda dapat melihat data ini, tetapi pengeditan sedang tidak tersedia.",
  purchased_dns_no_zone:
    "Aster tidak mengelola data DNS untuk domain ini. Untuk mengubahnya, hubungi dukungan.",
  purchased_dns_unlock_title: "Konfirmasi identitas Anda",
  purchased_dns_add: "Tambahkan data",
  purchased_dns_add_title: "Tambahkan data",
  purchased_dns_edit_title: "Edit data",
  purchased_dns_added: "Data ditambahkan",
  purchased_dns_updated: "Data diperbarui",
  purchased_dns_deleted: "Data dihapus",
  purchased_dns_delete_title: "Hapus data?",
  purchased_dns_delete_message:
    "Data {{type}} untuk {{name}} akan segera berhenti di-resolve setelah Anda menghapusnya.",
  purchased_dns_edit_record: "Edit data {{type}} untuk {{name}}",
  purchased_dns_copy_record: "Salin nilai data {{type}} untuk {{name}}",
  purchased_dns_mail_group_tip:
    "Aster mengelola data ini agar email Anda tetap berfungsi. Anda tidak dapat mengedit atau menghapusnya.",
  purchased_dns_empty: "Anda belum menambahkan data apa pun.",
  purchased_dns_limit_reached:
    "Domain ini sudah mencapai batas maksimum {{count}} data. Hapus satu data untuk menambahkan yang lain.",
  purchased_dns_col_type: "Jenis",
  purchased_dns_col_name: "Nama",
  purchased_dns_col_content: "Konten",
  purchased_dns_col_ttl: "TTL",
  purchased_dns_col_actions: "Tindakan",
  purchased_dns_host_hint:
    "Gunakan @ untuk domain itu sendiri, atau masukkan subdomain seperti www.",
  purchased_dns_field_ipv4: "Alamat IPv4",
  purchased_dns_field_ipv6: "Alamat IPv6",
  purchased_dns_field_target: "Tujuan",
  purchased_dns_field_content: "Konten",
  purchased_dns_field_mail_server: "Server email",
  purchased_dns_field_caa_value: "Nilai",
  purchased_dns_field_priority: "Prioritas",
  purchased_dns_field_weight: "Bobot",
  purchased_dns_field_port: "Port",
  purchased_dns_field_flags: "Flag",
  purchased_dns_field_tag: "Tag",
  purchased_dns_ttl_one_hour: "1 jam",
  purchased_dns_ttl_hours: "{{count}} jam",
  purchased_dns_ttl_one_day: "1 hari",
  purchased_dns_ttl_days: "{{count}} hari",
  purchased_dns_error_required: "Isi kolom ini.",
  purchased_dns_error_host:
    "Masukkan nama yang valid. Gunakan huruf, angka, tanda hubung, dan garis bawah, dengan maksimal 63 karakter per label.",
  purchased_dns_error_protected_host:
    "Nama ini dicadangkan untuk data Aster Mail.",
  purchased_dns_error_apex_mx:
    "Data email untuk domain itu sendiri dikelola oleh Aster. Tambahkan data MX pada subdomain.",
  purchased_dns_error_apex_cname:
    "Data CNAME tidak dapat menggunakan domain itu sendiri. Gunakan data A atau AAAA.",
  purchased_dns_error_apex_spf:
    "Aster sudah menerbitkan data SPF untuk domain ini, dan satu domain hanya boleh memiliki satu data SPF.",
  purchased_dns_error_value: "Periksa nilainya lalu coba lagi.",
  purchased_dns_error_ip: "Masukkan alamat IP yang valid.",
  purchased_dns_error_ipv4:
    "Masukkan alamat IPv4 yang valid, seperti 203.0.113.10.",
  purchased_dns_error_ipv6:
    "Masukkan alamat IPv6 yang valid, seperti 2001:db8::1.",
  purchased_dns_error_private_ip:
    "Masukkan alamat IP publik. Alamat privat, lokal, dan yang dicadangkan tidak dapat dijangkau dari internet.",
  purchased_dns_error_target:
    "Masukkan nama host yang valid, seperti example.com.",
  purchased_dns_error_cname_self:
    "Data CNAME tidak dapat menunjuk ke namanya sendiri.",
  purchased_dns_error_cname_conflict:
    "Nama yang memiliki data CNAME tidak dapat memiliki data lain. Hapus data lainnya terlebih dahulu atau pilih nama lain.",
  purchased_dns_error_txt_length:
    "Konten TXT dapat berisi maksimal 2.048 karakter.",
  purchased_dns_error_txt_chars:
    "Konten TXT hanya boleh menggunakan karakter standar yang dapat dicetak, tanpa tanda kutip atau garis miring terbalik.",
  purchased_dns_error_ttl: "Pilih TTL dari daftar.",
  purchased_dns_error_priority: "Masukkan prioritas antara 0 hingga 65535.",
  purchased_dns_error_weight: "Masukkan bobot antara 0 hingga 65535.",
  purchased_dns_error_port: "Masukkan port antara 1 hingga 65535.",
  purchased_dns_error_srv_host:
    "Nama SRV dimulai dengan layanan dan protokol, seperti _sip._tcp.",
  purchased_dns_error_caa_flags: "Pilih 0 atau 128 untuk flag.",
  purchased_dns_error_caa_tag: "Pilih issue, issuewild, atau iodef untuk tag.",
  purchased_dns_error_caa_value:
    "Masukkan nilai dengan maksimal 255 karakter, tanpa tanda kutip atau garis miring terbalik.",
  purchased_dns_error_duplicate: "Data ini sudah ada.",
  purchased_dns_error_too_many:
    "Domain ini sudah mencapai jumlah maksimum data. Hapus satu data untuk menambahkan yang lain.",
  purchased_dns_error_protected_record:
    "Aster mengelola data ini, jadi Anda tidak dapat mengubahnya.",
  purchased_dns_error_type_change:
    "Jenis data tidak dapat diubah. Hapus data ini, lalu tambahkan data baru.",
  purchased_dns_error_locked: "Pengeditan dinonaktifkan untuk domain ini.",
  purchased_dns_error_busy: "Registrar sedang sibuk.",
  purchased_dns_error_not_found: "Data ini sudah tidak ada.",
  purchased_dns_error_rate_limited: "Anda melakukan perubahan terlalu cepat.",
  purchased_dns_error_retry_in: "{{message}} Coba lagi dalam {{count}} detik.",
  purchased_dns_error_retry_in_one:
    "{{message}} Coba lagi dalam {{count}} detik.",
  purchased_dns_ttl_seconds: "{{count}} detik",
  purchased_dns_filter_placeholder: "Filter data",
  purchased_dns_filter_no_results: "Tidak ada data yang cocok dengan filter.",
  purchased_dns_keep_editing: "Lanjutkan pengeditan",
  purchased_dns_error_unlock_failed:
    "Pengeditan tidak dapat diaktifkan. Coba lagi.",
  purchased_dns_error_generic:
    "Perubahan Anda tidak dapat disimpan. Coba lagi.",
  purchased_dns_load_failed: "Data DNS tidak dapat dimuat. Coba lagi.",
  purchased_dns_records_count: "{{count}} record",
  purchased_dns_records_filtered: "{{shown}} dari {{count}}",
  purchased_dns_records_count_one: "{{count}} record",
  purchased_dns_managed: "Dikelola oleh Aster Mail",
  domain_purchase_exact_match: "Kecocokan persis",
  domain_purchase_included_with: "Termasuk:",
  domain_purchase_done_next: "Opsi lainnya",
  domain_purchase_done_eyebrow: "Pembelian selesai",
  domain_purchase_done_renews: "Terdaftar hingga {{date}}",
  domain_purchase_done_address_hint:
    "Kirim dan terima email di anda@{{domain}}.",
  domain_purchase_done_dns_hint:
    "Arahkan domain Anda ke situs web atau tambahkan record lain.",
  domain_purchase_done_registration: "Lihat pendaftaran",
  domain_purchase_done_registration_hint:
    "Periksa perpanjangan, perpanjangan otomatis, dan opsi transfer.",
  purchased_dns_unlock_description:
    "Untuk menyimpan perubahan record DNS, konfirmasi identitas Anda. Anda tidak akan ditanya lagi selama 15 menit.",
  domain_purchase_filter_all: "Semua",
  domain_purchase_filter_available: "Tersedia",
  domain_purchase_filter_taken: "Sudah digunakan",
  domain_purchase_sort_label: "Urutkan",
  domain_purchase_sort_relevance: "Relevansi",
  domain_purchase_sort_price_low: "Harga: terendah ke tertinggi",
  domain_purchase_sort_price_high: "Harga: tertinggi ke terendah",
  domain_purchase_sort_az: "Nama: A–Z",
  domain_purchase_sort_discount: "Diskon terbesar",
  domain_purchase_show_more: "Tampilkan lebih banyak hasil",
  domain_purchase_results_count: "{{count}} hasil",
  domain_purchase_discount_tooltip:
    "Harga promo tahun pertama dari registrar kami. Setelah itu, perpanjangan seharga {{price}} per tahun.",
  domain_purchase_purchased_info:
    "Ini adalah domain yang Anda beli melalui Aster. Kami mendaftarkannya untuk Anda dengan privasi WHOIS jika diizinkan oleh registri, menyiapkan semua DNS email secara otomatis, dan Anda dapat langsung membuat alamat di dalamnya. Setiap domain hanya diperpanjang setelah Anda menyetujuinya. Jika nanti ingin memindahkan domain ke registrar lain, tim dukungan kami akan menangani transfernya. ICANN mengunci pendaftaran baru selama 60 hari pertama.",
  domain_purchase_dont_have: "Belum punya domain? Beli di sini.",
  domain_purchase_sort_price: "Harga terendah",
  domain_purchase_leave_title: "Tinggalkan Aster Mail?",
  domain_purchase_leave_message:
    "Tautan ini akan membuka {{host}} di tab baru.",
  domain_purchase_purchased_label: "Domain yang dibeli",
  domain_purchase_purchased_empty: "Belum ada domain yang dibeli",
  domain_purchase_renewal_empty_desc:
    "After you buy a domain, you can turn on automatic renewal here so it never lapses.",
  domain_purchase_purchased_expires: "Kedaluwarsa {{date}}",
  domain_purchase_purchased_in_progress: "Menyiapkan...",
  domain_purchase_purchased_awaiting: "Menunggu pembayaran",
  domain_purchase_awaiting_note:
    "Kami belum menerima pembayaran Anda. Selesaikan pembayaran untuk menuntaskan pesanan, atau tutup jendela ini dan bayar nanti melalui Domain yang dibeli.",
  domain_purchase_done_warmup:
    "DNS domain Anda dapat memerlukan waktu hingga satu jam untuk tersebar di internet, dan penyedia email besar biasanya lebih berhati-hati terhadap domain baru. Kemampuan pengiriman email akan meningkat seiring bertambahnya riwayat domain Anda.",
  domain_purchase_create_first_address: "Buat alamat pertama Anda",
  domain_purchase_progress_note:
    "Kami sedang menyiapkan {{domain}}. Biasanya ini memakan waktu sekitar satu menit.",
  domain_purchase_complete_cta: "Selesaikan pembelian",
  domain_purchase_open_checkout: "Buka halaman pembayaran lagi",
  domain_purchase_cancel_payment_title: "Batalkan pembayaran ini?",
  domain_purchase_cancel_payment_message:
    "Anda yakin ingin membatalkan pembayaran untuk domain khusus ini?",
  domain_purchase_cancel_payment_confirm: "Batalkan pembayaran",
  domain_purchase_cancel_payment_keep: "Pertahankan pembayaran",
  domain_purchase_purchased_lapsed: "Kedaluwarsa - beli lagi",
  domain_purchase_terms_notice:
    "Aster mendaftarkan domain atas nama Anda melalui mitra registrar kami, dan harga perpanjangan selalu ditampilkan sebelum Anda membayar. Jika domain kedaluwarsa, registrar mungkin mengenakan biaya pemulihan untuk mendapatkannya kembali.",
  domain_purchase_terms_aster: "Ketentuan Layanan Aster",
  domain_purchase_terms_registrar: "Syarat dan ketentuan NameSilo",
  domain_purchase_terms_icann: "Manfaat dan Tanggung Jawab Pendaftar ICANN",
  domain_purchase_detail_privacy_title: "Privat secara default",
  domain_purchase_detail_public_whois_title: "Daftar WHOIS publik",
  domain_purchase_whois_public_notice:
    "Registri .{{tld}} tidak mengizinkan privasi WHOIS. Aster mendaftarkan domain dengan detail kontak perusahaan sendiri, sehingga informasi pribadi Anda tidak dipublikasikan.",
  domain_purchase_detail_setup_title: "Tanpa konfigurasi",
  domain_purchase_detail_instant_title: "Siap dalam hitungan detik",
  domain_purchase_detail_ownership_title: "Tetap menjadi milik Anda",
  domain_promo_cta: "Hubungkan domain Anda",
  domains_description:
    "Tambahkan domain sendiri untuk membuat alamat dan mengirim email dari domain tersebut. Domain terverifikasi akan muncul di pemilih domain alias.",
  domains_page_description:
    "Gunakan domain sendiri dengan Aster Mail. Tambahkan domain yang sudah Anda miliki, atau beli domain baru dan Aster Mail akan menyiapkan DNS untuk Anda. Domain terverifikasi akan muncul di pemilih domain alias.",
  add_or_buy_domain: "Tambahkan atau beli domain",
  add_domain_you_own: "Tambahkan domain yang Anda miliki",
  buy_new_domain: "Beli domain baru",
  search_domains_placeholder: "Cari domain Anda",
  no_matching_domains: "Tidak ada domain yang cocok dengan pencarian.",
  domains_send_receive_description:
    "Tambahkan domain sendiri untuk mengirim dan menerima email. Anda memerlukan akses ke pengaturan DNS domain untuk menyelesaikan verifikasi.",
  verification_failed_retry: "Verifikasi gagal. Coba lagi.",
  dns_propagation_close_note:
    "Perubahan DNS dapat memerlukan waktu hingga 48 jam untuk tersebar. Anda dapat menutup panduan ini dan melakukan verifikasi nanti.",
  configure_dns_description:
    "Ikuti setiap langkah untuk menyiapkan domain. Aster memverifikasi data secara langsung melalui DNS.",
  domain_step_ownership_title: "Buktikan bahwa domain ini milik Anda",
  domain_step_mx_title: "Terima email di domain Anda",
  domain_step_spf_title: "Izinkan Aster mengirim email atas nama Anda",
  domain_step_dkim_title: "Tandatangani email keluar Anda",
  domain_step_dmarc_title: "Cegah orang lain menyamar sebagai Anda",
  domain_step_tlsrpt_title: "Dapatkan laporan kegagalan enkripsi",
  domain_health_ok_title: "{{domain}} berfungsi",
  domain_connect_field_type: "Jenis",
  domain_connect_host_blank: "Biarkan kosong atau masukkan @",
  domain_connect_at_hint:
    "@ berarti {{domain}} itu sendiri. Jika host DNS Anda tidak menerima @, kosongkan kolom ini.",
  domain_connect_status_found: "Ditemukan",
  domain_connect_record_found: "Catatan ditemukan",
  domain_connect_moving_next: "Menuju langkah berikutnya",
  domain_connect_not_found_title: "Belum ditemukan",
  domain_connect_not_found_body:
    "Perubahan DNS bisa memerlukan beberapa menit untuk muncul. Periksa lagi sebentar lagi.",
  domain_connect_progress: "{{verified}} of {{total}} records verified.",
  domain_connect_using_domain: "Aster akan menggunakan {{domain}}",
  domain_connect_howto_signin:
    "Masuk ke tempat Anda mengelola DNS domain. Biasanya ini adalah perusahaan tempat Anda membeli domain.",
  domain_connect_howto_open: "Buka pengaturan DNS dan tambahkan record baru.",
  domain_connect_howto_fill:
    "Pilih {{type}} sebagai jenis record, lalu salin nama host dan nilai dari atas ke kolom yang sesuai.",
  domain_connect_howto_fill_mx:
    "Pilih MX sebagai jenis record, lalu salin nama host, prioritas, dan server email dari atas ke kolom yang sesuai.",
  domain_connect_howto_save: "Simpan record, lalu klik Periksa sekarang.",
  domain_connect_ownership_description:
    "Tambahkan record TXT ini agar Aster dapat memastikan domain ini milik Anda. Record lain diperiksa setelah record ini ditemukan.",
  domain_connect_status_missing: "Belum ditemukan",
  domain_connect_status_checking: "Memeriksa",
  domain_connect_status_waiting: "Belum diperiksa",
  domain_connect_how_to: "Cara menambahkannya",
  domain_connect_intro:
    "Gunakan domain milik Anda untuk alamat email. Selanjutnya, Anda menambahkan beberapa data DNS, dan Aster memeriksanya untuk Anda.",
  domain_connect_no_domain: "Belum punya domain?",
  domain_connect_buy_link: "Beli di Aster",
  domain_connect_title: "Hubungkan {{domain}}",
  domain_connect_done_title: "{{domain}} terhubung",
  domain_connect_done_body:
    "Domain Anda siap. Sekarang Anda dapat membuat alamat yang menggunakannya.",
  domain_connect_saved_note: "Semua data wajib sudah ada.",
  domain_connect_finish_later: "Selesaikan nanti",
  domain_connect_check_now: "Periksa sekarang",
  domain_health_ok_body:
    "Anda dapat mengirim dan menerima email di domain ini, dan pesan Anda ditandatangani agar masuk ke kotak masuk.",
  domain_health_warning_title: "Email berfungsi, tetapi mungkin masuk ke spam",
  domain_health_warning_body:
    "Anda dapat menerima email di domain ini. Selesaikan item di bawah agar pesan yang Anda kirim dipercaya.",
  domain_health_critical_title: "Anda tidak menerima email",
  domain_health_critical_body:
    "Email yang dikirim ke domain ini tidak sampai ke Aster. Perbaiki item di bawah agar pengiriman kembali normal dalam beberapa menit.",
  domain_health_unknown_title: "DNS Anda tidak dapat dibaca",
  domain_health_unknown_body:
    "Ini biasanya berarti data baru saja berubah dan belum tersebar. Aster terus memeriksanya.",
  domain_health_recheck: "Periksa sekarang",
  domain_health_checking: "Memeriksa",
  domain_health_last_checked: "Terakhir diperiksa pada {{when}}",
  domain_health_auto_checking:
    "Memeriksa lagi secara otomatis setiap beberapa detik",
  domain_check_mx_label: "Penerimaan email",
  domain_check_spf_label: "Izin pengiriman",
  domain_check_dkim_label: "Penandatanganan pesan",
  domain_check_dmarc_label: "Perlindungan penyamaran",
  domain_check_mx_pass:
    "Email yang dikirim ke domain ini masuk ke kotak masuk Aster Anda.",
  domain_check_spf_pass:
    "Penyedia lain menerima email yang dikirim Aster atas nama Anda.",
  domain_check_dkim_pass:
    "Email keluar Anda ditandatangani, sehingga tidak dianggap sebagai email palsu.",
  domain_check_dmarc_pass:
    "Tidak ada orang lain yang dapat mengirim email dengan menyamar sebagai domain Anda.",
  domain_check_unknown: "Data ini belum dapat dibaca. Masih memeriksa.",
  domain_check_generic_failure:
    "Data ini belum dikonfigurasi dengan benar. Tambahkan data di bawah untuk memperbaikinya.",
  domain_reason_mx_missing:
    "Belum ada yang dapat mengirim email kepada Anda. Domain ini tidak memiliki rute email, sehingga pesan akan dikembalikan kepada pengirim.",
  domain_reason_mx_points_elsewhere:
    "Email diarahkan ke penyedia lama Anda, bukan ke Aster. Hapus data MX lama agar pesan masuk ke kotak surat ini.",
  domain_reason_mx_shared:
    "Sebagian email Anda mungkin masuk ke {{detail}}, bukan ke Aster, karena data MX tersebut memiliki prioritas yang sama atau lebih tinggi. Hapus data tersebut agar semua email masuk ke kotak surat ini.",
  domain_reason_spf_missing:
    "Email yang Anda kirim mungkin ditolak atau ditandai sebagai spam karena tidak ada data yang memberi tahu penyedia lain bahwa Aster diizinkan mengirim atas nama Anda.",
  domain_reason_spf_missing_include:
    "Domain Anda sudah memiliki data SPF, tetapi belum mencantumkan Aster. Tambahkan Aster ke data tersebut atau email keluar Anda mungkin ditolak.",
  domain_reason_spf_duplicate_records:
    "Anda memiliki lebih dari satu data SPF. Penyedia mengabaikan semuanya, jadi gabungkan menjadi satu data.",
  domain_reason_dkim_missing_or_stale:
    "Email keluar Anda tidak ditandatangani, sehingga tampak seperti email palsu. Tambahkan data penandatanganan agar email Anda dipercaya.",
  domain_hint_dkim_truncated:
    "Data DKIM Anda terpotong, yang dapat terjadi saat host DNS membatasi nilai hingga 255 karakter. Tempel seluruh nilainya atau gunakan kunci yang lebih pendek.",
  domain_hint_dkim_quoted:
    "Data DKIM Anda berisi tanda kutip. Hapus tanda kutip dan tempel nilainya dalam satu baris.",
  domain_hint_dkim_other_key:
    "Data DKIM Anda berisi kunci yang berbeda. Ganti nilainya dengan yang ditampilkan di sini.",
  domain_reason_dmarc_missing:
    "Siapa pun dapat mengirim email dengan menyamar sebagai domain Anda. Tambahkan data ini setelah dua data di atas berfungsi.",
  domain_fix_show_record: "Tampilkan data yang harus ditambahkan",
  domain_fix_hide_record: "Sembunyikan data",
  domain_provider_detected: "DNS Anda dikelola oleh {{provider}}",
  domain_provider_open: "Buka {{provider}}",
  domain_input_description:
    "Masukkan nama domain Anda. Setelah menambahkannya, Aster akan memandu Anda menyiapkan DNS.",
  domain_limit_all_used:
    "Anda telah menggunakan semua {{count}} domain pada paket saat ini.",
  domain_limit_all_used_one:
    "Paket Anda saat ini mencakup 1 domain, dan Anda sudah menggunakannya.",
  domain_without_www_note: "Masukkan domain tanpa www atau https://",
  catch_all_label: "Catch-all",
  bimi_adj_added_title: "Menambahkan judul.",
  bimi_adj_converted_inline_styles: "Mengubah gaya sebaris menjadi atribut.",
  bimi_adj_derived_view_box: "Menambahkan viewBox.",
  bimi_adj_removed_doctype: "Menghapus deklarasi jenis dokumen.",
  bimi_adj_removed_editor_data: "Menghapus data editor.",
  bimi_adj_removed_metadata: "Menghapus metadata.",
  bimi_adj_removed_position: "Menghapus offset posisi.",
  bimi_adj_removed_size: "Menghapus lebar dan tinggi tetap.",
  bimi_adj_removed_unsupported_attributes:
    "Menghapus atribut yang tidak didukung.",
  bimi_adj_set_tiny_ps_profile: "Mengatur profil SVG ke Tiny PS.",
  bimi_adjustments_title:
    "Aster menyesuaikan file Anda agar memenuhi persyaratan:",
  bimi_auto_checking:
    "Aster memeriksa data secara otomatis selama halaman ini terbuka.",
  bimi_check_again: "Periksa lagi",
  bimi_checking: "Memeriksa",
  bimi_choose_file: "Pilih file",
  bimi_dmarc_invalid:
    "Data DMARC Anda tidak dapat dibaca. Ganti dengan data yang valid.",
  bimi_dmarc_missing: "Tambahkan data DMARC dengan p=quarantine atau p=reject.",
  bimi_dmarc_not_enforced:
    "Ubah kebijakan DMARC menjadi p=quarantine atau p=reject.",
  bimi_dmarc_organization_not_enforced:
    "Kebijakan DMARC domain induk Anda juga harus menggunakan quarantine atau reject.",
  bimi_dmarc_partial:
    "Hapus tag pct dari data DMARC Anda atau atur nilainya menjadi 100.",
  bimi_dmarc_ready: "Kebijakan DMARC Anda menggunakan quarantine atau reject.",
  bimi_dmarc_subdomain_policy_none:
    "Ubah tag sp pada data DMARC Anda menjadi quarantine atau reject.",
  bimi_drop_here: "Seret logo SVG Anda ke sini.",
  bimi_err_doctype_entities:
    "File ini mendeklarasikan entitas khusus, yang tidak diizinkan.",
  bimi_err_empty: "Gambar ini kosong.",
  bimi_err_external_reference:
    "File ini tertaut ke sumber daya eksternal, yang tidak diizinkan.",
  bimi_err_invalid_reference: "File ini berisi referensi internal yang rusak.",
  bimi_err_invalid_value: "File ini berisi nilai atribut yang tidak diizinkan.",
  bimi_err_malformed: "File ini bukan SVG yang valid.",
  bimi_err_missing_view_box:
    "Gambar ini tidak memiliki viewBox. Ekspor dengan viewBox.",
  bimi_err_not_square:
    "Logo ini tidak berbentuk persegi. Samakan lebar dan tingginya.",
  bimi_err_not_svg: "File ini bukan gambar SVG.",
  bimi_err_not_utf8: "File ini bukan file SVG teks.",
  bimi_err_raster_image:
    "File ini berisi gambar bitmap yang disematkan. Gunakan bentuk vektor saja.",
  bimi_err_script_content: "File ini berisi skrip, yang tidak diizinkan.",
  bimi_err_text_not_outlined:
    "Logo ini berisi teks. Ubah teks menjadi outline sebelum mengekspor.",
  bimi_err_too_complex:
    "Gambar ini terlalu rumit. Sederhanakan lalu ekspor kembali.",
  bimi_err_too_large: "Ukuran file terlalu besar.",
  bimi_err_unsupported_element: "File ini berisi elemen yang tidak diizinkan.",
  bimi_err_unsupported_style:
    "File ini menggunakan gaya atau efek yang tidak diizinkan, seperti filter, mask, atau stylesheet.",
  bimi_error_domain_not_active:
    "Selesaikan penyiapan domain ini sebelum memublikasikan logo.",
  bimi_error_file_too_large: "Ukuran file melebihi 64 KB.",
  bimi_error_logo_required: "Unggah logo sebelum memublikasikannya.",
  bimi_error_not_svg_file: "Pilih file SVG.",
  bimi_error_throttled: "Tunggu sebentar, lalu coba lagi.",
  bimi_errors_title: "File ini tidak dapat digunakan sebagai logo merek:",
  bimi_last_checked: "Terakhir diperiksa {time}",
  bimi_logo_public_note:
    "Logo Anda bersifat publik. Siapa pun yang menerima email Anda dapat melihatnya.",
  bimi_logo_ready: "Logo Anda memenuhi persyaratan.",
  bimi_managed_note:
    "Domain Anda dibeli melalui Aster, jadi data DNS ditambahkan untuk Anda.",
  bimi_preview_alt: "Pratinjau logo merek Anda",
  bimi_preview_dark: "Gelap",
  bimi_preview_inbox_subject: "Pembaruan terbaru Anda",
  bimi_preview_inbox_title: "Tampilannya di kotak masuk",
  bimi_preview_light: "Terang",
  bimi_publish: "Publikasikan logo",
  bimi_publishing: "Memublikasikan",
  bimi_record_conflict:
    "Data BIMI lain sudah ada untuk domain ini. Hapus data tersebut agar hanya data ini yang tersisa.",
  bimi_record_external:
    "Data BIMI yang ada mengarah ke host lain. Ganti dengan data ini untuk menggunakan hosting Aster.",
  bimi_record_host: "Host",
  bimi_record_missing:
    "Data belum terlihat. Perubahan DNS dapat memerlukan waktu hingga 48 jam.",
  bimi_record_removed:
    "Aster tidak lagi menemukan data ini. Tambahkan kembali di penyedia DNS Anda.",
  bimi_record_published: "Data dipublikasikan.",
  bimi_record_title: "Tambahkan data ini di penyedia DNS Anda",
  bimi_record_type: "Jenis",
  bimi_copy_field: "Salin {field}",
  bimi_record_value: "Nilai",
  bimi_replace_logo: "Ganti logo",
  bimi_req_auth_fail:
    "Verifikasi data SPF dan DKIM untuk domain ini terlebih dahulu.",
  bimi_req_auth_ok: "SPF dan DKIM terverifikasi.",
  bimi_req_auth_title: "Autentikasi email",
  bimi_req_dmarc_title: "Penegakan DMARC",
  bimi_req_not_checked: "Belum diperiksa.",
  bimi_requirements_title: "Persyaratan",
  bimi_row_attention:
    "Logo Anda sudah dipublikasikan, tetapi ada persyaratan yang tidak lagi terpenuhi.",
  bimi_row_draft: "Logo Anda siap. Publikasikan untuk mulai menggunakannya.",
  bimi_row_external:
    "Domain ini memiliki data BIMI yang mengarah ke host lain.",
  bimi_row_inactive:
    "Selesaikan penyiapan domain ini untuk menambahkan logo merek.",
  bimi_row_live: "Logo Anda dipublikasikan.",
  bimi_row_off:
    "Tampilkan logo di samping email Anda pada kotak masuk yang mendukung logo merek.",
  bimi_row_pending: "Tambahkan data DNS, lalu periksa kembali.",
  bimi_row_pending_managed:
    "Data DNS Anda sedang dipublikasikan. Proses ini dapat memerlukan beberapa menit.",
  bimi_rule_safe: "Tanpa skrip atau tautan eksternal",
  bimi_rule_size: "Ukuran 32 KB atau kurang setelah dioptimalkan oleh Aster",
  bimi_rule_square: "Berbentuk persegi, dengan lebar dan tinggi yang sama",
  bimi_rule_svg: "File SVG",
  bimi_rule_vector:
    "Hanya bentuk vektor, dengan teks yang sudah diubah menjadi outline",
  bimi_rules_title: "Persyaratan file",
  bimi_set_up: "Siapkan",
  bimi_state_attention: "Perlu perhatian",
  bimi_state_draft: "Belum dipublikasikan",
  bimi_state_external: "Dikelola di tempat lain",
  bimi_state_live: "Aktif",
  bimi_state_pending: "Menunggu DNS",
  bimi_step_logo: "Logo",
  bimi_step_of: "Langkah {current} dari {total}",
  bimi_step_publish: "Publikasikan",
  bimi_title: "Logo merek",
  mta_sts_title: "MTA-STS",
  mta_sts_set_up: "Siapkan",
  mta_sts_state_locked: "Paket berbayar",
  mta_sts_state_retiring: "Menonaktifkan",
  mta_sts_state_pending_dns: "Menunggu DNS",
  mta_sts_state_pending_certificate: "Menerbitkan sertifikat",
  mta_sts_state_live: "Aktif",
  mta_sts_state_attention: "Perlu perhatian",
  mta_sts_row_off:
    "Wajibkan koneksi terenkripsi untuk email yang dikirim ke domain ini.",
  mta_sts_row_locked:
    "Hosting MTA-STS tersedia pada paket Nova, Supernova, Duo, dan Family.",
  mta_sts_row_retiring:
    "Kebijakan Anda sedang dinonaktifkan. Pengirim berhenti mewajibkan enkripsi setelah salinan yang tersimpan di cache kedaluwarsa.",
  mta_sts_row_pending_dns:
    "Tambahkan data DNS yang ditampilkan di pengaturan MTA-STS.",
  mta_sts_row_pending_dns_managed:
    "Aster sedang menambahkan data DNS untuk Anda. Proses ini dapat memerlukan beberapa menit.",
  mta_sts_row_pending_certificate:
    "Data DNS Anda sudah tersedia. Aster sedang menerbitkan sertifikat.",
  mta_sts_row_live: "Pengirim dapat menemukan dan menggunakan kebijakan Anda.",
  mta_sts_row_attention:
    "Ada perubahan. Buka pengaturan MTA-STS untuk meninjaunya.",
  mta_sts_row_inactive:
    "Untuk menyiapkan MTA-STS, verifikasi domain ini terlebih dahulu.",
  mta_sts_attention_plan:
    "Paket Anda tidak mencakup hosting MTA-STS. Untuk mempertahankan kebijakan, tingkatkan paket.",
  mta_sts_attention_domain:
    "Domain ini belum diverifikasi, jadi Aster tidak menyajikan kebijakan Anda. Verifikasi domain untuk menyajikannya kembali.",
  mta_sts_attention_certificate:
    "Aster tidak dapat menerbitkan sertifikat untuk host kebijakan Anda. Periksa apakah data CNAME cocok dengan nilai yang ditampilkan, lalu periksa kembali.",
  mta_sts_attention_records:
    "Satu atau beberapa data DNS hilang atau tidak cocok. Perbarui agar sesuai dengan nilai yang ditampilkan.",
  mta_sts_record_policy_host: "Host kebijakan",
  mta_sts_record_policy_id: "ID kebijakan",
  mta_sts_record_tls_reporting: "Pelaporan TLS",
  mta_sts_record_optional: "Opsional",
  mta_sts_status_ok: "Ditemukan",
  mta_sts_status_missing: "Belum ditemukan",
  mta_sts_status_wrong: "Tidak cocok",
  mta_sts_status_stale: "ID lama",
  mta_sts_status_multiple: "Lebih dari satu data",
  mta_sts_error_throttled:
    "Anda melakukan perubahan terlalu cepat. Tunggu beberapa menit, lalu coba lagi.",
  mta_sts_error_registrar:
    "Aster tidak dapat memperbarui data DNS di registrar Anda. Coba lagi nanti.",
  mta_sts_error_record_conflict:
    "Domain ini sudah memiliki data MTA-STS yang berbeda. Hapus data tersebut, lalu coba lagi.",
  mta_sts_error_domain_in_use:
    "MTA-STS sudah disiapkan untuk domain ini di akun lain.",
  mta_sts_error_capacity:
    "Aster tidak dapat menyiapkan kebijakan MTA-STS baru saat ini. Coba lagi nanti.",
  mta_sts_error_not_verified:
    "Verifikasi domain ini sebelum mengaktifkan MTA-STS.",
  mta_sts_error_unsupported:
    "Domain ini tidak dapat menggunakan hosting MTA-STS.",
  mta_sts_error_not_enabled: "MTA-STS tidak diaktifkan untuk domain ini.",
  mta_sts_locked_description:
    "MTA-STS yang di-hosting memberi tahu server email lain agar hanya mengirim email ke domain Anda melalui koneksi terenkripsi. Fitur ini tersedia pada paket Nova, Supernova, Duo, dan Family.",
  mta_sts_intro:
    "MTA-STS memberi tahu server email lain agar hanya mengirim email ke domain Anda melalui koneksi terenkripsi dan terverifikasi. Aster meng-hosting file kebijakan dan sertifikatnya untuk Anda.",
  mta_sts_mode_label: "Mode",
  mta_sts_mode_testing: "Pengujian",
  mta_sts_mode_testing_description:
    "Pengirim melaporkan masalah koneksi, tetapi tetap mengirim email saat koneksi aman gagal. Mulailah dengan mode ini.",
  mta_sts_mode_enforce: "Terapkan",
  mta_sts_mode_enforce_description:
    "Pengirim tidak akan mengirim email kecuali dapat terhubung dengan aman.",
  mta_sts_turn_on: "Aktifkan",
  mta_sts_turning_on: "Mengaktifkan",
  mta_sts_save_mode: "Simpan mode",
  mta_sts_records_title: "Data DNS",
  mta_sts_records_description:
    "Tambahkan data ini di penyedia DNS Anda. Aster akan memeriksanya secara otomatis.",
  mta_sts_records_managed:
    "Aster mengelola DNS untuk domain ini dan menambahkan data tersebut untuk Anda.",
  mta_sts_tls_reporting_description:
    "Data pelaporan TLS bersifat opsional. Data ini meminta pengirim melaporkan masalah koneksi kepada Aster.",
  mta_sts_certificate_pending:
    "Aster sedang menerbitkan sertifikat untuk host kebijakan Anda. Proses ini biasanya memerlukan beberapa menit.",
  mta_sts_live_message: "Kebijakan Anda aktif di {url}.",
  mta_sts_policy_preview: "File kebijakan",
  mta_sts_retiring_message:
    "MTA-STS sedang dinonaktifkan. Pengirim menerima kebijakan dengan mode none hingga {date}, lalu Aster berhenti menyajikannya. Untuk tetap menggunakan MTA-STS, aktifkan kembali.",
  mta_sts_turn_off: "Nonaktifkan MTA-STS",
  mta_sts_turn_off_description:
    "Pengirim berhenti mewajibkan koneksi terenkripsi setelah kebijakan yang tersimpan di cache kedaluwarsa.",
  mta_sts_turn_off_title: "Nonaktifkan MTA-STS?",
  mta_sts_turn_off_body:
    "Aster menyajikan kebijakan dengan mode none selama 8 hari agar pengirim memperbarui salinan yang tersimpan di cache, lalu berhenti menyajikannya. Setelah itu, Anda dapat menghapus data DNS.",
  mta_sts_turn_off_confirm: "Nonaktifkan",
  mta_sts_check_again: "Periksa lagi",
  mta_sts_checking: "Memeriksa",
  mta_sts_last_checked: "Terakhir diperiksa {date}",
  mta_sts_plan_feature: "MTA-STS yang di-hosting",
  mta_sts_plan_feature_description:
    "Aster meng-hosting kebijakan MTA-STS untuk domain khusus Anda, sehingga pengirim hanya mengirim email kepada Anda melalui koneksi terenkripsi.",
  bimi_turn_off: "Nonaktifkan",
  bimi_turn_off_body:
    "Logo Anda akan langsung berhenti di-hosting dan kotak masuk akan menampilkan ikon default sebagai gantinya.",
  bimi_turn_off_confirm: "Nonaktifkan",
  bimi_turn_off_description: "Berhenti menampilkan logo Anda di kotak masuk.",
  bimi_turn_off_remove_record:
    "Hapus data TXT default._bimi dari penyedia DNS Anda.",
  bimi_turn_off_title: "Nonaktifkan logo merek?",
  bimi_uploading: "Mengunggah",
  bimi_verified_mark_note:
    "Sebagian kotak masuk hanya menampilkan logo merek untuk domain yang memiliki sertifikat tanda terverifikasi.",
  catch_all_description:
    "Terima email yang dikirim ke alamat apa pun pada domain ini",
  set_host_root:
    "Atur host ke @. Jangan masukkan nama domain karena penyedia Anda akan menambahkannya secara otomatis.",
  use_exact_host:
    "Gunakan host/nama persis seperti yang ditampilkan di bawah (termasuk awalan selector)",
  verification_description:
    "Buktikan kepemilikan domain dengan menambahkan data TXT. Ini wajib dilakukan sebelum data lainnya diperiksa.",
  mx_description:
    "Arahkan email masuk ke server email Aster. Tanpa data ini, Anda tidak dapat menerima email di domain khusus.",
  spf_description:
    "Izinkan Aster mengirim email atas nama domain Anda. Ini mencegah email Anda ditandai sebagai spam.",
  dkim_description:
    "Tambahkan tanda tangan kriptografis untuk memverifikasi bahwa email yang dikirim dari domain Anda asli dan tidak diubah.",
  dmarc_description:
    "Tentukan cara server penerima menangani email yang gagal dalam pemeriksaan SPF atau DKIM. Ini melindungi domain Anda dari penyamaran.",
  verification_help:
    'Sebagian besar registrar memiliki bagian DNS atau Zone Editor. Cari opsi seperti "Tambah Data" atau "Kelola DNS". Pilih TXT sebagai jenis data.',
  mx_help:
    "Data MX memberi tahu server email lain ke mana email untuk domain Anda harus dikirim. Angka prioritas menentukan urutan server yang dicoba, dimulai dari angka terendah.",
  spf_help:
    "Data SPF adalah data TXT yang menentukan server email mana yang diizinkan mengirim email untuk domain Anda. Setiap domain hanya boleh memiliki satu data SPF.",
  dkim_help:
    "DKIM menggunakan tanda tangan kriptografis Ed25519. Setiap email yang dikirim melalui Aster akan ditandatangani dengan kunci privat, dan server penerima memverifikasi tanda tangan menggunakan kunci publik ini di DNS Anda.",
  dmarc_help:
    'DMARC dibangun di atas SPF dan DKIM untuk memberi Anda kendali atas penanganan email yang tidak terautentikasi. Kebijakan "quarantine" memberi tahu penerima untuk menandai email yang mencurigakan sebagai spam.',
  host_required: "Masukkan host {{label}}.",
  host_invalid_characters:
    "Nama server {{label}} berisi karakter yang tidak valid. Masukkan nama host saja, seperti mail.example.com.",
  host_private_address:
    "Masukkan server email publik, bukan alamat lokal atau privat. Gunakan nama host publik yang diberikan penyedia Anda.",
  incoming_server_invalid:
    "Ini bukan alamat server yang valid. Masukkan nama host saja, seperti imap.example.com.",
  incoming_port_error: "Masukkan nomor port antara 1 dan 65535.",
  incoming_mail_server: "Server email masuk",
  smtp_server: "Server SMTP",
  smtp_server_required: "Masukkan host server SMTP.",
  smtp_server_invalid:
    "Ini bukan server keluar yang valid. Masukkan nama host saja, seperti smtp.example.com.",
  smtp_private_address_error:
    "Masukkan server email publik, bukan alamat lokal atau privat. Gunakan nama host publik yang diberikan penyedia Anda.",
  smtp_port_error: "Masukkan nomor port antara 1 dan 65535.",
  smtp_username_required: "Masukkan nama pengguna SMTP.",
  smtp_password_required: "Masukkan kata sandi SMTP.",
  label_color_invalid: "Warna ini tidak tersedia. Pilih warna dari palet.",
  smtp_test_failed:
    "Uji server keluar gagal. Periksa server, port, dan kata sandi di bawah.",
  deleted_emails_count: "{{count}} email dihapus",
  edit_external_account_description:
    "Perbarui pengaturan akun eksternal. Untuk mengubah kredensial, masukkan kembali.",
  add_external_account_description:
    "Hubungkan akun POP3 atau IMAP eksternal untuk mengimpor email.",
  account_info: "Info akun",
  incoming_mail: "Email masuk",
  protocol: "Protokol",
  server_host: "Host server",
  port: "Port",
  username: "Nama pengguna",
  use_tls: "Gunakan TLS",
  outgoing_mail_smtp: "Email keluar (SMTP)",
  same_as_incoming: "Sama dengan email masuk",
  smtp_server_host: "Host server SMTP",
  smtp_username: "Nama pengguna SMTP",
  smtp_password: "Kata sandi SMTP",
  label: "Label",
  label_name: "Nama label",
  label_color: "Warna label",
  label_name_placeholder: "mis., Email kantor",
  sync_settings: "Pengaturan sinkronisasi",
  sync_frequency: "Frekuensi sinkronisasi",
  imap_folders: "Folder IMAP",
  fetch_folders: "Ambil folder",
  msgs: "pesan",
  new: "baru",
  showing_folders: "Menampilkan {{shown}} dari {{total}} folder",
  no_folders_found: "Tidak ada folder yang ditemukan.",
  advanced_settings: "Pengaturan lanjutan",
  tls_method: "Metode TLS",
  connection_timeout: "Batas waktu koneksi (detik)",
  import_existing_mail: "Impor email yang sudah ada",
  import_existing_mail_off:
    "Aster Mail hanya mengimpor email yang diterima setelah Anda menambahkan akun.",
  import_existing_mail_on:
    "Aster Mail juga mengimpor email yang sudah ada di akun.",
  test_connection: "Uji koneksi",
  test_smtp: "Uji SMTP",
  syncing: "Menyinkronkan...",
  syncing_progress: "Menyinkronkan ({{processed}}/{{total}})",
  fetching_emails: "Mengambil email...",
  sync_failed:
    "Sinkronisasi belum selesai. Aster Mail akan mencoba lagi secara otomatis, dan email Anda di kedua sisi tetap aman.",
  not_synced: "Belum disinkronkan",
  sync_failed_detail:
    "Sinkronisasi terakhir pada {{time}} belum selesai. Coba lagi atau periksa kata sandi akun Anda.",
  external_accounts: "Akun eksternal",
  external_accounts_description:
    "Hubungkan akun email eksternal untuk mengimpor dan mengirim email melalui penyedia lain.",
  add_account: "Tambahkan akun",
  remove_account: "Hapus akun",
  no_external_accounts: "Tidak ada akun eksternal",
  no_external_accounts_description:
    "Hubungkan akun email eksternal untuk mengimpor dan mengirim email melalui penyedia lain",
  external_account_count: "{{count}} akun eksternal",
  external_account_health_summary: "Kondisi sinkronisasi",
  external_account_health_ok: "Normal",
  external_account_health_failing: "Bermasalah",
  external_account_health_reauth: "Perlu masuk kembali",
  email_count: "{{count}} email",
  purge_confirm_message:
    "Ini akan menghapus secara permanen semua {{count}} email yang diimpor dari {{email}}. Tindakan ini tidak dapat dibatalkan.",
  this_account: "akun ini",
  storage_limit_reached: "Batas penyimpanan tercapai",
  auto_forward_title: "Penerusan otomatis",
  forwarding_conditions_newer:
    "Aturan ini menggunakan filter yang tidak didukung oleh versi aplikasi ini. Untuk mengubah filter, muat ulang atau perbarui aplikasi.",
  forwarding_conditions_unreadable:
    "Kondisi ini tidak dapat dibaca, sehingga aturan ini tidak meneruskan email. Edit atau hapus aturan ini.",
  forwarding_unreadable_badge: "Tidak meneruskan",
  forwarding_addresses_changed:
    "Aturan ini juga meneruskan ke alamat yang tidak ditampilkan di sini. Muat ulang, lalu edit aturan ini lagi.",
  forwarding_failed_badge: "Tidak terkirim",
  forwarding_failed_encryption:
    "Wajibkan enkripsi sedang aktif, tetapi {{ address }} tidak memiliki kunci PGP, sehingga pesan tidak diteruskan. Nonaktifkan Wajibkan enkripsi di pengaturan enkripsi atau tambahkan kunci publik penerima.",
  forwarding_failed_generic:
    "Penerusan terakhir ke {{ address }} gagal: {{ error }}",
  forwarding_failed_count: "Pesan yang tidak diteruskan: {{ count }}",
  forwarding_pending_verification: "Menunggu verifikasi",
  resend_verification_email: "Kirim ulang email verifikasi",
  forwarding_awaiting_verification:
    "Masukkan kode yang dikirim ke {{ addresses }} untuk mulai meneruskan email.",
  forwarding_verification_sent:
    "Email verifikasi dikirim ke {{ address }}. Penerusan akan dimulai setelah alamat dikonfirmasi.",
  forwarding_verification_resent:
    "Email verifikasi dikirim ulang ke {{ address }}",
  forwarding_confirmed_success: "Tujuan terverifikasi. Penerusan kini aktif.",
  forwarding_confirmed_failed:
    "Tautan verifikasi tersebut tidak valid atau sudah kedaluwarsa. Kirim tautan baru dari aturan ini.",
  forwarding_enter_code: "Kode konfirmasi untuk {{ address }}",
  forwarding_code_placeholder: "Kode 8 digit",
  forwarding_confirm_code: "Konfirmasi",
  forwarding_resend_code: "Kirim ulang kode",
  forwarding_code_confirmed:
    "{{ address }} telah dikonfirmasi. Penerusan ke alamat ini kini aktif.",
  forwarding_code_invalid:
    "Kode tersebut salah. Periksa email konfirmasi lalu coba lagi.",
  forwarding_code_expired:
    "Kode ini sudah kedaluwarsa. Kirim ulang email konfirmasi untuk mendapatkan kode baru.",
  forwarding_code_attempts_exhausted:
    "Terlalu banyak kode yang salah. Kirim ulang email konfirmasi untuk mendapatkan kode baru.",
  forwarding_send_failed:
    "Email konfirmasi ke {{ address }} tidak dapat dikirim. Kirim ulang untuk mencoba lagi.",
  forwarding_send_rejected:
    "Server email untuk {{ address }} menolak email konfirmasi. Periksa alamat lalu kirim ulang.",
  auto_forward_description:
    "Teruskan email masuk secara otomatis ke alamat lain berdasarkan kondisi. Server Aster memeriksa email masuk saat tiba, dan kondisi dapat mencakup teks pesan serta detail lampiran. Pemeriksaan ini tidak menyimpan atau mencatat isi email Anda, dan tidak dapat membaca isi email yang dienkripsi secara end-to-end.",
  add_rule: "Tambahkan aturan",
  edit_forwarding_rule: "Edit aturan penerusan",
  create_forwarding_rule: "Buat aturan penerusan",
  no_forwarding_rules: "Tidak ada aturan penerusan",
  create_rule_description:
    "Buat aturan untuk meneruskan email secara otomatis ke alamat lain",
  try_different_search: "Coba istilah pencarian lain",
  allowlist_title: "Daftar izin",
  allowlist_description:
    "Email dari pengirim yang diizinkan tidak akan pernah ditandai sebagai spam.",
  add_to_allowlist: "Tambahkan ke daftar izin",
  allowlist_popup_description:
    "Email dari pengirim atau domain ini tidak akan pernah ditandai sebagai spam dan akan selalu masuk ke kotak masuk.",
  entire_domain: "Seluruh domain",
  unreadable_entry_title: "Entri tidak dapat dibaca",
  unreadable_entry_hint:
    "Perangkat ini tidak dapat membaca entri ini. Entri tetap berlaku sampai Anda menghapusnya.",
  unreadable_entries_notice:
    "Beberapa entri tidak dapat dibaca di perangkat ini, jadi tidak ditampilkan di sini.",
  external_accounts_limit_reached:
    "Anda dapat menghubungkan hingga {{count}} akun. Untuk menambahkan akun lain, hapus salah satu terlebih dahulu.",
  ext_v2_smtp_verify_failed:
    "Server SMTP menolak proses masuk. Periksa server, port, nama pengguna, dan kata sandi, lalu coba lagi.",
  ext_v2_send_only_credentials_invalid:
    "Beberapa detail pengiriman tidak valid. Periksa setiap kolom lalu coba lagi.",
  ext_v2_mode_invalid: "Jenis akun ini tidak didukung.",
  ext_v2_mode_unavailable: "Jenis akun ini tidak tersedia untuk akun Anda.",
  ext_v2_from_not_verified:
    "Anda hanya dapat mengirim dari akun ini menggunakan alamatnya yang telah diverifikasi.",
  ext_v2_account_paused_send:
    "Akun ini dijeda, jadi Anda tidak dapat mengirim darinya. Untuk melanjutkannya, tingkatkan paket atau hapus akun lain.",
  ext_v2_account_changed:
    "Akun ini berubah saat Anda mengeditnya. Muat ulang halaman lalu coba lagi.",
  ext_v2_test_throttled:
    "Terlalu banyak uji koneksi. Tunggu beberapa menit lalu coba lagi.",
  ext_v2_send_only_limit_reached:
    "Anda telah mencapai batas akun khusus pengiriman pada paket Anda.",
  ext_v2_sync_limit_reached:
    "Anda telah mencapai batas akun tersinkronisasi pada paket Anda.",
  ext_v2_protocol_tooltip_smtp: "Mengirim melalui server SMTP akun ini",
  ext_v2_send_only_badge: "Khusus pengiriman",
  ext_v2_send_only_tooltip:
    "Aster Mail mengirim dari alamat ini, tetapi tidak mengambil emailnya.",
  ext_v2_plan_paused_badge: "Dijeda",
  ext_v2_plan_paused_tooltip:
    "Akun ini melebihi batas paket Anda, jadi dijeda. Untuk melanjutkannya, tingkatkan paket.",
  ext_v2_sync_limit_footer:
    "Anda telah mencapai batas akun tersinkronisasi. Anda masih dapat menambahkan akun khusus pengiriman.",
  ext_v2_send_only_limit_footer:
    "Anda telah mencapai batas akun khusus pengiriman. Anda masih dapat menambahkan akun tersinkronisasi.",
  ext_v2_mode_chooser_title: "Tambahkan akun",
  ext_v2_mode_chooser_description:
    "Pilih cara Aster Mail bekerja dengan akun ini.",
  ext_v2_mode_sync_title: "Sinkronkan email",
  ext_v2_mode_sync_description:
    "Aster Mail mengambil email dari akun ini dan dapat mengirim email darinya.",
  ext_v2_mode_send_only_title: "Khusus pengiriman",
  ext_v2_mode_send_only_description:
    "Kirim dari alamat ini melalui server SMTP-nya. Aster Mail tidak pernah mengambil email dari akun ini.",
  ext_v2_upgrade_badge: "Tingkatkan",
  ext_v2_send_only_add_title: "Tambahkan akun khusus pengiriman",
  ext_v2_send_only_edit_title: "Edit akun khusus pengiriman",
  ext_v2_send_only_description:
    "Masukkan detail SMTP dari penyedia email Anda. Aster Mail mengenkripsi kata sandi Anda dan tidak pernah mengambil email dari akun ini.",
  ext_v2_from_address: "Alamat pengirim",
  ext_v2_from_name: "Nama tampilan",
  ext_v2_send_only_verify_note:
    "Saat Anda menyimpan, Aster Mail masuk ke server SMTP untuk memverifikasi detail ini.",
  ext_v2_send_only_verifying: "Memverifikasi...",
  ext_v2_field_host_invalid: "Masukkan nama server SMTP yang valid.",
  ext_v2_field_port_invalid: "Gunakan port 465, 587, atau 2525.",
  ext_v2_field_username_invalid: "Masukkan nama pengguna yang valid.",
  ext_v2_field_password_invalid: "Masukkan kata sandi yang valid.",
  ext_v2_field_from_address_invalid: "Masukkan alamat email yang valid.",
  ext_v2_field_from_name_invalid:
    "Nama tampilan harus muat dalam satu baris dan maksimal 128 karakter.",
  ext_v2_usage_send_only_accounts: "Akun khusus pengiriman",
  ext_v2_oauth_limit_reason:
    "Anda telah mencapai batas akun eksternal pada paket Anda.",
  ext_v2_upgrade_send_only_note:
    "Tingkatkan paket untuk menambahkan lebih banyak akun khusus pengiriman.",
  ext_v2_plan_free_import: "1, satu arah",
  ext_v2_plan_tip_external_accounts:
    "Bawa email dari akun email lain ke Aster Mail melalui IMAP atau POP3. Pada paket Gratis, Aster Mail mengimpor email dari satu akun secara satu arah.",
  ext_v2_plan_f_send_only_accounts: "Akun khusus pengiriman",
  ext_v2_plan_tip_send_only_accounts:
    "Kirim dari alamat lain melalui server SMTP-nya. Aster Mail tidak pernah mengambil email dari akun tersebut.",
  ext_v2_plan_f_two_way_sync: "Sinkronisasi dua arah",
  ext_v2_plan_tip_two_way_sync:
    "Saat Anda membaca, memberi tanda, memindahkan, atau menghapus email di Aster Mail, perubahan yang sama juga terjadi di akun lain.",
  ext_v2_plan_f_instant_sync: "Sinkronisasi instan",
  ext_v2_plan_tip_instant_sync:
    "Email baru dari akun lain tiba segera setelah diterima, bukan berdasarkan jadwal.",
  ext_v2_plan_f_source_cleanup: "Hapus dari sumber",
  ext_v2_plan_tip_source_cleanup:
    "Setelah email tersimpan dengan aman di Aster Mail, hapus salinan lama dari akun lain.",
  ext_v2_plan_f_catch_all_send: "Kirim dari alamat catch-all mana pun",
  ext_v2_plan_tip_catch_all_send:
    "Kirim dan balas dari alamat apa pun pada domain khusus yang mengaktifkan catch-all.",
  ext_v2_plan_f_custom_domain_primary: "Domain khusus sebagai alamat utama",
  ext_v2_plan_tip_custom_domain_primary:
    "Jadikan alamat pada domain milik Anda sebagai alamat utama akun.",
  ext_v2_plan_feat_external_accounts:
    "{{value}} akun eksternal dengan sinkronisasi dua arah",
  ext_v2_plan_desc_external_accounts:
    "Sinkronisasi dua arah, pengiriman instan, dan pembersihan email lama dari sumber",
  ext_v2_plan_synced_accounts_suffix:
    "akun eksternal dengan sinkronisasi dua arah",
  ext_v2_rule_field_source: "Diterima melalui",
  ext_v2_rule_source_aster: "Alamat Aster",
  ext_v2_notify_sources_title: "Sumber",
  ext_v2_notify_sources_description:
    "Pilih sumber yang mengirim notifikasi saat ada email baru.",
  ext_v2_notify_source_all: "Semua email baru",
  ext_v2_notify_source_none: "Tidak ada",
  ext_v2_notify_source_save_failed:
    "Pengaturan notifikasi Anda tidak tersimpan. Coba lagi.",
  ext_v2_source_removed: "Sumber dihapus",
  ext_v2_source_device: "Impor perangkat",
  ext_v2_source_forwarding: "Email yang diteruskan",
  ext_v2_protocol_tooltip_oauth:
    "Terhubung dengan masuk melalui penyedia Anda. Aster Mail tidak pernah melihat kata sandi Anda.",
  ext_v2_all_limits_footer:
    "Anda telah mencapai batas akun tersinkronisasi dan khusus pengiriman. Untuk menambahkan akun lain, hapus salah satu atau tingkatkan paket.",
  ext_v2_usage_synced_accounts: "Akun tersinkronisasi",
  ext_v2_usage_over_limit_note:
    "Akun yang melebihi batas paket Anda dijeda. Untuk melanjutkannya, tingkatkan paket atau hapus salah satu akun.",
  ext_v2_label_description:
    "Aster Mail menambahkan label ini ke email dari akun ini.",
  ext_v2_folders_inbox_note:
    "Kotak Masuk selalu disinkronkan. Pilih folder lain yang juga ingin disinkronkan.",
  ext_v2_tls_description: "Enkripsi koneksi ke server.",
  ext_v2_smtp_same_description:
    "Masuk ke server email keluar menggunakan nama pengguna dan kata sandi email masuk Anda.",
  ext_v2_folders_selected: "{{selected}} dari {{total}} dipilih",
  ext_v2_sync_frequency_description:
    "Seberapa sering Aster Mail memeriksa email baru di akun ini.",
  ext_v2_advanced_description: "Metode enkripsi dan batas waktu koneksi.",
  ext_v2_tls_method_description: "Cara koneksi ke server dienkripsi.",
  ext_v2_timeout_description:
    "Jumlah detik untuk menunggu server sebelum koneksi gagal.",
  ext_v2_two_way_needs_imap:
    "Sinkronisasi dua arah hanya berfungsi dengan IMAP dan akun yang terhubung melalui proses masuk.",
  ext_v2_two_way_unverified:
    "Untuk mengaktifkan sinkronisasi dua arah, uji koneksi ke akun ini terlebih dahulu.",
  ext_v2_two_way_needs_folders:
    "Untuk mengaktifkan sinkronisasi dua arah, pilih folder yang akan disinkronkan terlebih dahulu.",
  ext_v2_cleanup_needs_two_way:
    "Untuk membersihkan email di server, aktifkan sinkronisasi dua arah terlebih dahulu.",
  ext_v2_two_way_title: "Sinkronisasi dua arah",
  ext_v2_two_way_label: "Kirim perubahan kembali ke akun ini",
  ext_v2_two_way_description:
    "Saat Anda membaca, menandai, memindahkan, atau menghapus email di Aster, perubahan yang sama juga terjadi di {{email}}.",
  ext_v2_two_way_on: "Sinkronisasi dua arah aktif.",
  ext_v2_two_way_off: "Sinkronisasi dua arah nonaktif.",
  ext_v2_two_way_confirm_title: "Aktifkan sinkronisasi dua arah?",
  ext_v2_two_way_confirm_message:
    "Saat Anda membaca, menandai, memindahkan, atau menghapus email di Aster, perubahan yang sama juga terjadi di {{email}}. Pesan yang Anda hapus di Aster juga dipindahkan ke Sampah di {{email}}.",
  ext_v2_two_way_confirm_action: "Aktifkan",
  ext_v2_two_way_matching:
    "Aster sedang mencocokkan email yang sudah ada dengan {{email}}. Sejauh ini {{count}} pesan cocok.",
  ext_v2_two_way_pending: "{{count}} perubahan menunggu sinkronisasi.",
  ext_v2_two_way_failing:
    "{{count}} perubahan belum sampai ke {{email}}. Aster mencoba lagi secara otomatis.",
  ext_v2_two_way_up_to_date: "Semua perubahan sudah disinkronkan.",
  ext_v2_two_way_paused_no_trash:
    "Sinkronisasi dua arah dijeda karena Aster tidak dapat menemukan folder Sampah di {{email}}.",
  ext_v2_cleanup_title: "Pembersihan server",
  ext_v2_cleanup_description:
    "Memindahkan email lama ke Sampah di {{email}} setelah Aster menyimpannya. Email yang ditandai tetap berada di tempatnya.",
  ext_v2_cleanup_label: "Pindahkan email ke Sampah setelah",
  ext_v2_cleanup_never: "Tidak pernah",
  ext_v2_cleanup_days: "{{count}} hari",
  ext_v2_cleanup_review_title: "Tinjau pembersihan pertama",
  ext_v2_cleanup_review_description:
    "Sebelum Aster memindahkan apa pun, periksa apa saja yang tercakup dalam pembersihan pertama.",
  ext_v2_cleanup_preview: "Tinjau",
  ext_v2_cleanup_summary_count:
    "{{count}} pesan akan dipindahkan ke Sampah di {{email}}.",
  ext_v2_cleanup_summary_none:
    "Belum ada pesan yang cukup lama untuk dipindahkan. Pembersihan akan berjalan setelah waktunya tiba.",
  ext_v2_cleanup_summary_oldest: "Pesan tertua: {{date}}",
  ext_v2_cleanup_summary_folders: "Folder: {{folders}}",
  ext_v2_cleanup_skipped_flagged:
    "{{count}} pesan yang ditandai tetap berada di tempatnya.",
  ext_v2_cleanup_skipped_no_id:
    "{{count}} pesan tetap berada di tempatnya karena Aster tidak dapat mencocokkannya dengan andal.",
  ext_v2_cleanup_confirm: "Aktifkan pembersihan",
  ext_v2_cleanup_active:
    "Email yang lebih lama dari {{count}} hari akan dipindahkan ke Sampah di {{email}} setelah Aster menyimpannya.",
  ext_v2_cleanup_confirmed: "Pembersihan server aktif.",
  ext_v2_cleanup_saved: "Pengaturan pembersihan disimpan.",
  ext_v2_cleanup_paused_plan:
    "Pembersihan dijeda karena paket Anda tidak mencakup fitur ini.",
  ext_v2_cleanup_paused_no_trash:
    "Pembersihan dijeda karena Aster tidak dapat menemukan folder Sampah di {{email}}.",
  ext_v2_cleanup_history: "Riwayat pembersihan",
  ext_v2_cleanup_history_empty: "Belum ada pembersihan yang dijalankan.",
  ext_v2_cleanup_run_moved: "Memindahkan {{moved}} dari {{eligible}} pesan",
  ext_v2_cleanup_run_skipped: "{{count}} dilewati",
  ext_v2_cleanup_run_in_progress: "Sedang berlangsung",
  ext_v2_forwarding_title: "Alamat penerusan",
  ext_v2_forwarding_description:
    "Terima email dari {{email}} tanpa membagikan kata sandinya. Email yang dikirim ke alamat ini akan diberi label {{label}}.",
  ext_v2_forwarding_step_copy: "Salin alamat di atas.",
  ext_v2_forwarding_step_add:
    "Di pengaturan untuk {{email}}, teruskan email ke alamat ini.",
  ext_v2_forwarding_step_confirm:
    "Jika {{email}} mengirim pesan konfirmasi, pesan tersebut akan masuk ke Aster dengan label {{label}}.",
  ext_v2_forwarding_create: "Buat alamat",
  ext_v2_forwarding_created: "Alamat penerusan dibuat.",
  ext_v2_forwarding_last_received: "Pesan terakhir diterima {{date}}",
  ext_v2_forwarding_never_received: "Belum ada email yang diterima",
  ext_v2_forwarding_hidden:
    "Alamat ini tidak dapat ditampilkan di perangkat ini. Ganti untuk mendapatkan alamat baru.",
  ext_v2_forwarding_replace: "Ganti",
  ext_v2_forwarding_replace_title: "Ganti alamat penerusan?",
  ext_v2_forwarding_replace_message:
    "Aster membuat alamat baru dan berhenti menerima email di alamat lama. Setelah itu, perbarui pengaturan penerusan di {{email}}.",
  ext_v2_forwarding_replaced: "Alamat penerusan diganti.",
  ext_v2_forwarding_remove: "Hapus",
  ext_v2_forwarding_remove_title: "Hapus alamat penerusan?",
  ext_v2_forwarding_remove_message:
    "Aster akan berhenti menerima email di alamat ini. Email yang sudah Anda terima tetap ada di Aster.",
  ext_v2_forwarding_removed: "Alamat penerusan dihapus.",
  ext_v2_forwarding_limit:
    "Anda telah mencapai batas alamat penerusan pada paket Anda.",
  no_allowed_senders: "Tidak ada pengirim yang diizinkan",
  failed_to_load_allowlist: "Daftar izin Anda tidak dapat dimuat. Coba lagi.",
  failed_to_load_blocklist: "Daftar blokir Anda tidak dapat dimuat. Coba lagi.",
  add_senders_allowlist_hint:
    "Tambahkan pengirim atau domain agar email mereka selalu masuk ke kotak masuk",
  allow_sender: "Izinkan pengirim",
  sender_added_to_allowlist: "Pengirim ditambahkan ke daftar izin",
  allowed_senders_count: "{{count}} pengirim diizinkan",
  added_on_date: "Ditambahkan {{date}}",
  enter_domain_placeholder: "Masukkan domain (mis., company.com)",
  enter_email_placeholder: "Masukkan alamat email...",
  remove_count: "Hapus ({{count}})",
  select_import_source: "Pilih sumber email yang akan diimpor",
  back_to_providers: "← Kembali ke penyedia",
  drop_files_here: "Letakkan file di sini",
  drag_drop_files: "Seret dan lepas file Anda di sini",
  supported_import_formats: "Mendukung file MBOX, EML, CSV, dan PST",
  import_file_attachments_note:
    "Pada paket berbayar, impor file menyertakan pesan beserta lampirannya. Pada paket Gratis, impor file menyertakan pesan tanpa lampiran.",
  browse_files: "Telusuri file",
  browse_folder: "Pilih folder",
  importing_emails_progress: "Mengimpor email...",
  emails_of_total: "{{current}} dari {{total}} email",
  cancel_import: "Batalkan impor",
  emails_imported_count: "{{count}} email diimpor",
  emails_imported_count_one: "{{count}} email diimpor",
  duplicates_skipped: "{{count}} duplikat dilewati",
  duplicates_skipped_one: "{{count}} duplikat dilewati",
  import_attachments_filled:
    "Lampiran ditambahkan ke {{count}} pesan yang sebelumnya Anda impor",
  import_attachments_filled_one:
    "Lampiran ditambahkan ke {{count}} pesan yang sebelumnya Anda impor",
  import_attachment_daily_limit:
    "Anda telah mencapai batas harian untuk lampiran yang diimpor, sehingga beberapa pesan masuk tanpa lampiran. Untuk menambahkannya, impor file yang sama lagi besok.",
  import_review_attachments_free:
    "{{count}} pesan memiliki lampiran. Pada paket Gratis, pesan tersebut masuk tanpa lampirannya. Untuk menyertakan lampiran, tingkatkan paket sebelum mengimpor.",
  import_review_attachments_free_one:
    "{{count}} pesan memiliki lampiran. Pada paket Gratis, pesan tersebut masuk tanpa lampirannya. Untuk menyertakan lampiran, tingkatkan paket sebelum mengimpor.",
  import_attachments_skipped_free:
    "{{count}} pesan masuk tanpa lampiran karena impor file pada paket Gratis tidak menyertakan lampiran. Untuk menambahkannya, tingkatkan paket lalu impor file yang sama lagi. Pesan Anda tidak akan diduplikasi.",
  import_attachments_skipped_free_one:
    "{{count}} pesan masuk tanpa lampiran karena impor file pada paket Gratis tidak menyertakan lampiran. Untuk menambahkannya, tingkatkan paket lalu impor file yang sama lagi. Pesan Anda tidak akan diduplikasi.",
  import_attachments_skipped_retry:
    "{{count}} pesan masuk tanpa lampiran. Untuk menambahkannya, impor file yang sama lagi nanti. Pesan Anda tidak akan diduplikasi.",
  import_attachments_skipped_retry_one:
    "{{count}} pesan masuk tanpa lampiran. Untuk menambahkannya, impor file yang sama lagi nanti. Pesan Anda tidak akan diduplikasi.",
  import_review_ready: "{{count}} email siap diimpor.",
  import_review_ready_one: "{{count}} email siap diimpor.",
  import_review_trash_found:
    "{{count}} di antaranya berada di Sampah pada akun lama Anda. Pilih tempat untuk menyimpannya.",
  import_review_trash_found_one:
    "{{count}} di antaranya berada di Sampah pada akun lama Anda. Pilih tempat untuk menyimpannya.",
  import_review_trash_label: "Pesan dari Sampah",
  import_trash_mode_archive: "Pindahkan ke Arsip",
  import_trash_mode_archive_hint:
    "Menyimpannya di luar kotak masuk tanpa menghapusnya.",
  import_trash_mode_trash: "Simpan di Sampah",
  import_trash_mode_trash_hint:
    "Aster menghapus pesan di Sampah secara permanen setelah 30 hari.",
  import_trash_mode_skip: "Jangan impor",
  import_trash_mode_skip_hint: "Tidak menyertakannya dalam impor ini.",
  import_review_spam_note:
    "{{count}} email dari Spam akan masuk ke folder Spam Anda.",
  import_review_spam_note_one:
    "{{count}} email dari Spam akan masuk ke folder Spam Anda.",
  import_review_start: "Mulai impor",
  import_trash_archived: "{{count}} email dari Sampah lama Anda ada di Arsip",
  import_trash_archived_one:
    "{{count}} email dari Sampah lama Anda ada di Arsip",
  import_trash_kept:
    "{{count}} email ada di Sampah dan dihapus secara permanen setelah 30 hari",
  import_trash_kept_one:
    "{{count}} email ada di Sampah dan dihapus secara permanen setelah 30 hari",
  import_trash_skipped: "{{count}} email dari Sampah lama Anda dilewati",
  import_trash_skipped_one: "{{count}} email dari Sampah lama Anda dilewati",
  import_drafts_chats_skipped: "{{count}} draf dan obrolan dilewati",
  import_drafts_chats_skipped_one: "{{count}} draf atau obrolan dilewati",
  import_invalid_skipped: "{{count}} pesan tanpa pengirim atau konten dilewati",
  import_invalid_skipped_one:
    "{{count}} pesan tanpa pengirim atau konten dilewati",
  import_folder_hint:
    "Tidak menemukan beberapa email? Periksa folder Spam dan Terkirim - email yang diimpor mungkin diurutkan ke sana berdasarkan kontennya.",
  n_failed_count: "{{count}} gagal",
  import_folders_skipped:
    "{{count}} folder tidak dapat dibuat, jadi pesannya ada di kotak masuk Anda.",
  import_folders_skipped_one:
    "{{count}} folder tidak dapat dibuat, jadi pesannya ada di kotak masuk Anda.",
  import_folders_skipped_other:
    "{{count}} folder tidak dapat dibuat, jadi pesannya ada di kotak masuk Anda.",
  import_folders_skipped_plural:
    "{{count}} folder tidak dapat dibuat, jadi pesannya ada di kotak masuk Anda.",
  import_labels_created: "{{count}} label dibuat",
  import_labels_created_one: "{{count}} label dibuat",
  import_labels_skipped:
    "{{count}} label tidak dapat dibuat, jadi pesannya diimpor tanpa label tersebut.",
  import_labels_skipped_one:
    "{{count}} label tidak dapat dibuat, jadi pesannya diimpor tanpa label tersebut.",
  storage_quota_reached:
    "Penyimpanan Anda penuh. Untuk menyediakan ruang bagi impor lainnya, tingkatkan paket atau hapus beberapa email.",
  no_emails_in_file:
    "Tidak ada email yang ditemukan di file yang dipilih. Pastikan setiap file menggunakan format yang didukung (MBOX, EML, CSV, atau PST).",
  import_failed:
    "Impor belum selesai. Coba lagi. Data yang sudah ada tidak berubah.",
  failed_to_parse_file: "File ini tidak dapat dibaca. Coba file lain.",
  plan_storage_value: "Penyimpanan {{value}}",
  plan_aliases_count: "{{count}} alias",
  plan_domains_count: "{{count}} domain",
  forwarding_rules_count: "{{count}} aturan penerusan",
  keeps_copy: "Simpan salinan",
  vacation_reply_title: "Balasan saat liburan",
  vacation_reply_description:
    "Siapkan balasan otomatis untuk email masuk saat Anda sedang tidak ada. Fitur ini hanya menggunakan metadata pengirim dan penerima, tanpa mengakses konten email.",
  vacation_reply_subject: "Subjek",
  vacation_reply_body: "Pesan",
  vacation_reply_start_date: "Tanggal mulai",
  vacation_reply_end_date: "Tanggal berakhir",
  vacation_reply_external_only: "Hanya balas pengirim eksternal",
  vacation_reply_enabled: "Balasan saat liburan aktif",
  vacation_reply_disabled: "Balasan saat liburan dijeda",
  vacation_reply_save: "Simpan",
  vacation_reply_delete: "Hapus",
  vacation_reply_delete_title: "Hapus balasan saat liburan?",
  vacation_reply_delete_message:
    "Balasan saat liburan dan jadwalnya akan dihapus.",
  delete_forwarding_rule_title: "Hapus aturan penerusan?",
  delete_forwarding_rule_message:
    "Email yang cocok dengan aturan ini tidak akan diteruskan lagi.",
  vacation_reply_empty: "Belum ada balasan saat liburan",
  vacation_reply_saved: "Balasan saat liburan disimpan",
  vacation_reply_deleted: "Balasan saat liburan dihapus",
  vacation_reply_edit: "Edit balasan saat liburan",
  vacation_reply_setup: "Siapkan balasan saat liburan",
  vacation_reply_toggled_on: "Balasan saat liburan diaktifkan",
  vacation_reply_toggled_off: "Balasan saat liburan dinonaktifkan",
  blocked_senders_title: "Pengirim yang diblokir",
  blocked_senders_description:
    "Email dari pengirim yang diblokir otomatis disaring dari kotak masuk Anda.",
  block_sender_popup_description:
    "Email dari pengirim ini akan otomatis disaring dari kotak masuk Anda.",
  no_blocked_senders: "Tidak ada pengirim yang diblokir",
  block_senders_hint:
    "Blokir pengirim dari menu profil untuk menyaring email mereka dari kotak masuk Anda",
  blocked_senders_count: "{{count}} pengirim diblokir",
  blocked_date: "Diblokir {{date}}",
  block_dialog_title_sender: "Blokir {{sender}}?",
  block_dialog_title_domain: "Blokir {{domain}}?",
  block_mode_block: "Blokir sepenuhnya",
  block_mode_block_description:
    "Pesan dari pengirim ini tidak dikirimkan. Pesan tidak muncul di folder mana pun, termasuk Spam.",
  block_mode_spam: "Kirim ke Spam",
  block_mode_spam_description:
    "Pesan dari pengirim ini masuk ke folder Spam Anda.",
  block_move_existing:
    "Pindahkan juga pesan yang ada dari pengirim ini ke Sampah",
  block_move_existing_count:
    "Pindahkan juga {{count}} pesan yang ada dari pengirim ini ke Sampah",
  block_restore_hint_days:
    "Anda dapat memulihkannya dari Sampah selama {{count}} hari.",
  block_restore_hint: "Anda dapat memulihkannya dari Sampah.",
  block_also_report: "Laporkan juga sebagai spam",
  blocked_senders_mode_description:
    "Email dari pengirim dan domain yang diblokir tidak dikirimkan kepada Anda, atau masuk ke Spam, tergantung opsi yang Anda pilih untuk masing-masing. Memblokir domain juga memblokir subdomainnya.",
  block_default_mode: "Default untuk blokir baru",
  blocked_mode_block_label: "Diblokir sepenuhnya",
  blocked_mode_spam_label: "Dikirim ke Spam",
  block_mode_label: "Opsi blokir",
  unblock_new_mail_only: "Membuka blokir hanya berlaku untuk email baru.",
  block_moved_to_trash: "{{count}} pesan dipindahkan ke Sampah",
  block_move_partial:
    "Beberapa pesan yang ada tidak dapat dipindahkan ke Sampah. Coba lagi nanti.",
  block_system_sender_refused: "Anda tidak dapat memblokir pesan sistem Aster.",
  block_mode_updated: "Opsi blokir diperbarui",
  snooze_description:
    "Tunda langganan yang tidak diinginkan. Aster otomatis menyaring pengirim yang ditunda dari kotak masuk Anda.",
  active_count: "Aktif ({{count}})",
  snoozed_count: "Ditunda ({{count}})",
  snooze_count: "Tunda ({{count}})",
  scan_inbox: "Pindai kotak masuk",
  scanning_progress: "Memindai ({{processed}}/{{total}})",
  no_snoozed_senders: "Tidak ada pengirim yang ditunda",
  no_subscriptions_detected: "Tidak ada langganan yang terdeteksi",
  delete_selected_subscriptions: "Hapus ({{count}})",
  delete_subscriptions_title: "Hapus {{count}} langganan?",
  delete_subscriptions_title_one: "Hapus {{count}} langganan?",
  delete_subscriptions_body:
    "Entri yang dihapus tidak dapat dipulihkan. Jika pengirim mengirim email lagi, entri tersebut akan muncul kembali dalam daftar ini.",
  bulk_unsubscribe_pages_note:
    "Pengirim yang menggunakan situs web tercantum berikutnya, sehingga Anda dapat menyelesaikannya satu per satu.",
  bulk_unsubscribe_position: "{{current}} dari {{total}}",
  bulk_unsubscribe_pages_title: "Selesaikan di setiap situs web",
  bulk_unsubscribe_pages_body:
    "Pengirim ini tidak menerima permintaan otomatis. Buka halaman, berhenti berlangganan di sana, lalu tandai sebagai selesai.",
  bulk_unsubscribe_mark_done: "Tandai selesai",
  bulk_unsubscribe_summary_title: "Hasil berhenti berlangganan",
  bulk_unsubscribe_summary_automatic: "Berhenti berlangganan otomatis",
  bulk_unsubscribe_summary_website: "Berhenti berlangganan melalui situs web",
  bulk_unsubscribe_summary_skipped: "Dilewati",
  bulk_unsubscribe_summary_failed: "Tidak dapat berhenti berlangganan",
  bulk_unsubscribe_summary_note:
    "Pengirim yang Anda lewati atau tidak dapat dihentikan langganannya tetap ada dalam daftar Aktif.",
  subscriptions_deleted: "{{count}} langganan dihapus",
  subscriptions_deleted_one: "{{count}} langganan dihapus",
  delete_subscriptions_failed:
    "Langganan yang dipilih tidak dapat dihapus. Coba lagi.",
  snoozed_appear_here: "Pengirim yang Anda tunda akan muncul di sini",
  scan_inbox_description:
    "Untuk mendeteksi buletin dan email pemasaran, klik Pindai kotak masuk",
  emails_count: "{{count}} email",
  newsletter: "Buletin",
  social: "Sosial",
  transactional: "Transaksional",
  other: "Lainnya",
  email_signature_title: "Tanda tangan email",
  email_signature_description:
    "Buat dan kelola tanda tangan email Anda. Semua tanda tangan dienkripsi ujung ke ujung.",
  show_badges_in_signature: "Tampilkan lencana di tanda tangan",
  show_badges_in_signature_description:
    "Tampilkan lencana Anda di area tanda tangan pada email keluar.",
  show_signature_separator: "Pemisah tanda tangan",
  show_signature_separator_description:
    "Tambahkan baris pemisah '--' di atas tanda tangan Anda pada email keluar.",
  show_aster_branding: "Watermark Aster Mail",
  show_aster_branding_description:
    "Tampilkan 'Dilindungi oleh Aster Mail' di bagian bawah email keluar.",
  show_aster_branding_free_note:
    "Tingkatkan ke paket berbayar untuk menghapus watermark.",
  signature_mode: "Mode tanda tangan",
  signature_off: "Nonaktif",
  signature_auto: "Otomatis",
  signature_manual: "Manual",
  signature_off_description: "Tanda tangan tidak ditambahkan ke email Anda.",
  signature_auto_description:
    "Tanda tangan default Anda otomatis ditambahkan ke email baru.",
  signature_manual_description:
    "Anda dapat menyisipkan tanda tangan secara manual saat menulis email.",
  your_signatures: "Tanda tangan Anda ({{count}})",
  add_signature: "Tambahkan tanda tangan",
  signature_name: "Nama tanda tangan",
  signature_name_placeholder: "mis., Kerja, Pribadi, Formal",
  signature_content: "Isi tanda tangan",
  signature_content_placeholder: "Salam,\nNama Anda\nemail@anda.com",
  signature_name_required: "Masukkan nama untuk tanda tangan ini.",
  signature_content_required: "Tambahkan konten untuk tanda tangan ini.",
  signature_image_too_large:
    "Gambar ini terlalu besar untuk ditambahkan ke tanda tangan. Pilih gambar yang lebih kecil.",
  signature_too_large:
    "Tanda tangan Anda terlalu besar untuk disimpan. Hapus gambar atau persingkat teks.",
  signature_image_invalid:
    "Hanya gambar PNG, JPEG, GIF, dan WebP yang dapat ditambahkan.",
  signature_image_failed: "Gambar ini tidak dapat ditambahkan. Coba file lain.",
  signature_divider_limit:
    "Tanda tangan dapat memuat maksimal {{count}} pemisah.",
  plain_text_hint: "Hanya teks biasa. Gunakan baris baru untuk pemformatan.",
  update_signature: "Perbarui tanda tangan",
  create_signature: "Buat tanda tangan",
  no_signatures_yet: "Belum ada tanda tangan",
  no_signatures_description:
    "Buat tanda tangan pertama Anda untuk mempersonalisasi email.",
  default_badge: "Bawaan",
  signature_placement: "Penempatan tanda tangan",
  signature_placement_description: "Pilih posisi tanda tangan pada balasan",
  below_quoted_text: "Di bawah teks kutipan",
  below_quoted_description: "Tanda tangan muncul setelah pesan yang dikutip",
  above_quoted_text: "Di atas teks kutipan",
  above_quoted_description: "Tanda tangan muncul sebelum pesan yang dikutip",
  signature_other_addresses: "Semua alamat lainnya",
  signature_used_for_other: "Dipakai untuk semua alamat lainnya",
  signature_used_by: "Dipakai oleh {{addresses}}",
  signature_used_by_name: "Dipakai oleh {{name}}",
  signature_not_used: "Tidak dipakai otomatis",
  signature_default_help: "Untuk mengubahnya, aktifkan pada tanda tangan lain",
  signature_primary_address: "Alamat utama",
  signature_address_off: "Dinonaktifkan",
  signature_moves_from: "Dipindahkan ke sini dari {{name}} saat Anda menyimpan",
  signature_duplicate: "Duplikat",
  signature_copy_name: "{{name}} (salinan)",
  signature_stays_in_list: "Tanda tangannya tetap ada di daftar Anda.",
  signatures_stay_with_addresses: "Tanda tangan tetap pada alamat email yang sama.",
  address_change_effect_alias_body_keeps_signatures: "Semua aturan, penerusan, dan alias balik yang Anda siapkan untuk alias ini akan dihapus. Email yang dikirim ke alamat tersebut tetap masuk, tetapi kini sebagai alamat utama Anda.",
  signature_alias: "Terapkan ke",
  signature_placement_inherit: "Gunakan pengaturan global",
  signature_alias_conflict_error:
    "Tanda tangan lain sudah menggunakan alias ini. Pilih alias lain.",
  email_templates_title: "Templat email",
  email_templates_description:
    "Buat dan kelola templat email yang dapat digunakan kembali. Semua templat dienkripsi ujung ke ujung.",
  your_templates: "Templat Anda ({{count}})",
  add_template: "Tambahkan templat",
  template_name: "Nama templat",
  template_name_placeholder: "mis., Permintaan Rapat",
  category: "Kategori",
  category_placeholder: "mis., Kerja, Pribadi",
  template_content: "Isi templat",
  template_content_placeholder:
    "Hai [Nama],\n\nSaya ingin menjadwalkan rapat...\n\nSalam",
  placeholders_hint:
    "Gunakan placeholder seperti [Nama] dan [Tanggal] untuk menyesuaikan setiap email.",
  update_template: "Perbarui templat",
  create_template: "Buat templat",
  no_templates_yet: "Belum ada templat",
  no_templates_description:
    "Buat templat pertama Anda untuk mempercepat penulisan email.",
  spam_filtering_title: "Penyaringan spam",
  spam_filtering_description: "Atur cara spam dideteksi dan dikelola.",
  spam_filter_enabled: "Aktifkan penyaringan spam",
  spam_filter_enabled_description:
    "Deteksi spam secara otomatis dan saring ke folder Spam. Nonaktifkan jika Anda lebih suka mengelola spam secara manual.",
  spam_settings_load_failed:
    "Pengaturan spam Anda tidak dapat dimuat, jadi nilai ini mungkin tidak sesuai dengan akun Anda.",
  dev_mode_needs_unlock: "Buka kunci Vault untuk mengubah mode pengembang.",
  translate_languages_keep_one:
    "Pertahankan setidaknya satu bahasa untuk penerjemahan.",
  spam_sensitivity: "Sensitivitas spam",
  spam_sensitivity_description:
    "Atur seberapa agresif filter spam menangkap email yang mencurigakan.",
  auto_delete_spam_after: "Hapus spam otomatis setelah",
  auto_delete_trash_after: "Hapus Sampah otomatis setelah",
  auto_delete_trash_description:
    "Pesan dihapus secara permanen setelah jangka waktu ini sejak dipindahkan ke Sampah.",
  auto_delete_spam_description:
    "Email spam yang lebih lama dari jangka waktu ini akan dihapus secara permanen.",
  spam_delete_hint:
    "Email spam yang lebih lama dari jangka waktu ini akan dihapus secara permanen",
  save_changes: "Simpan perubahan",
  spam_low: "Rendah",
  spam_low_description: "Hanya spam yang jelas terdeteksi dan disaring",
  spam_medium: "Sedang",
  spam_medium_description: "Penyaringan seimbang",
  spam_high: "Tinggi",
  spam_high_description:
    "Penyaringan agresif, tetapi beberapa email asli mungkin ikut tersaring",
  retention_7_days: "7 hari",
  retention_14_days: "14 hari",
  retention_30_days: "30 hari",
  retention_60_days: "60 hari",
  retention_90_days: "90 hari",
  retention_days_count: "{{ days }} hari",
  retention_180_days: "180 hari",
  retention_365_days: "365 hari",
  retention_never: "Tidak pernah (simpan selamanya)",
  import_emails_title: "Impor email",
  import_add_another: "Tambahkan akun lain",
  import_choose_source: "Pilih sumber",
  import_emails_description:
    "Pindahkan email Anda dari Gmail, Outlook, atau layanan email lainnya. File yang Anda unggah dienkripsi di perangkat, dan email dari akun yang terhubung dienkripsi oleh server Aster sebelum disimpan.",
  import_emails_button: "Impor email",
  import_how_it_works: "Cara kerjanya",
  regroup_conversations_title: "Percakapan",
  regroup_conversations_label: "Kelompokkan ulang percakapan yang diimpor",
  regroup_conversations_description:
    "Jika balasan dari email yang diimpor muncul sebagai pesan terpisah, Aster memeriksa email Anda lagi dan mengelompokkan setiap balasan ke dalam percakapannya.",
  regroup_conversations_button: "Kelompokkan ulang",
  regroup_conversations_done: "Percakapan Anda sudah diperbarui.",
  regroup_conversations_failed:
    "Percakapan tidak dapat dikelompokkan ulang. Coba lagi sebentar lagi.",
  import_oauth_title: "Hubungkan akun",
  import_oauth_description:
    "Hubungkan akun untuk mengimpor semua emailnya, termasuk email yang diarsipkan, terkirim, dan label. Gmail terhubung dengan kata sandi aplikasi, sedangkan Outlook terhubung saat Anda masuk ke akun. Kotak surat besar dapat memerlukan beberapa hari untuk selesai diimpor.",
  import_labels_title: "Pesan dengan beberapa label",
  import_labels_description:
    "Jika akun lain menggunakan label, satu pesan dapat memiliki beberapa label. Aster menempatkan setiap pesan dalam satu folder dan menambahkan label Aster untuk setiap labelnya, sehingga Anda dapat menemukannya melalui semua label yang dimilikinya.",
  import_manual_title: "Impor manual",
  import_manual_step_1:
    "Ekspor email dari penyedia saat ini sebagai file MBOX, EML, atau PST",
  import_manual_step_2:
    "Untuk Gmail, gunakan Google Takeout. Untuk Outlook, ekspor sebagai PST atau MBOX",
  import_manual_step_3:
    'Pilih penyedia di atas dan klik "Manual" untuk mengunggah file',
  import_manual_step_4: "Email Anda dienkripsi di perangkat sebelum disimpan",
  import_oauth_button: "OAuth",
  import_manual_button: "Manual",
  import_oauth_coming_soon: "Segera hadir",
  connected_accounts_title: "Akun terhubung",
  connected_accounts_fallback_name: "Akun terhubung",
  connected_accounts_none: "Tidak ada akun terhubung",
  connected_accounts_last_sync: "Sinkronisasi terakhir: {{ time }}",
  connected_accounts_never_synced: "Belum pernah disinkronkan",
  connected_accounts_emails: "{{ count }} email",
  connected_accounts_emails_one: "{{ count }} email",
  connected_accounts_syncing: "Menyinkronkan...",
  connected_accounts_no_new_emails: "Tidak ada email baru untuk disinkronkan",
  sync_progress_count: "{{ processed }} dari {{ total }} email diimpor",
  sync_progress_preparing: "Menyiapkan impor…",
  sync_checking_new: "Memeriksa email baru…",
  sync_result_imported: "{{ count }} email baru diimpor",
  sync_result_imported_one: "{{ count }} email baru diimpor",
  sync_result_up_to_date: "Sudah diperbarui. Tidak ada email baru.",
  sync_stopped: "Sinkronisasi dihentikan",
  purging_progress:
    "Menghapus email yang diimpor… {{ current }} dari {{ total }}",
  purging_simple: "Menghapus email yang diimpor…",
  connected_accounts_sync_now: "Sinkronkan sekarang",
  connected_accounts_disconnect: "Putuskan hubungan",
  disconnect_title: "Putuskan hubungan akun",
  disconnect_confirm:
    "Putuskan hubungan akun ini? Email yang disinkronkan dari akun ini tetap ada di kotak masuk kecuali Anda memilih untuk menghapusnya.",
  disconnect_button: "Putuskan hubungan",
  disconnect_delete_messages_label: "Hapus juga pesan yang diimpor",
  disconnect_delete_messages_label_count:
    "Hapus juga {{ count }} email yang diimpor dari akun ini",
  disconnect_delete_messages_label_count_one:
    "Hapus juga {{ count }} email yang diimpor dari akun ini",
  disconnect_success: "Akun diputuskan",
  disconnect_deleted_success: "Akun diputuskan, {{ count }} email dihapus",
  disconnect_deleted_success_one: "Akun diputuskan, {{ count }} email dihapus",
  stop_sync_title: "Hentikan sinkronisasi?",
  stop_sync_description:
    "Hentikan sinkronisasi? Email yang sudah diimpor tetap ada di kotak surat Anda.",
  connected_accounts_error:
    "Akun tertaut ini mengalami masalah saat disinkronkan. Aster Mail akan mencoba lagi secara otomatis.",
  connected_accounts_app_password_needed:
    "Gagal masuk. Akun ini memerlukan kata sandi aplikasi, bukan kata sandi biasa Anda.",
  connected_accounts_password_reauth_needed:
    "Gagal masuk. Edit akun untuk memperbarui kata sandi.",
  connected_accounts_reauth_needed:
    "Untuk melanjutkan sinkronisasi, klik Hubungkan kembali dan masuk lagi.",
  connected_accounts_reconnect: "Hubungkan kembali",
  connected_accounts_enabled: "Aktif",
  connected_accounts_disabled: "Nonaktif",
  oauth_import_success: "Akun {{ provider }} terhubung",
  oauth_import_error:
    "Akun Anda tidak dapat dihubungkan: {{reason}}. Coba lagi atau pilih penyedia lain.",
  connect_modal_title: "Hubungkan {{ provider }} ke Aster",
  connect_modal_description:
    "Masuk ke {{ provider }} untuk mengimpor email Anda ke Aster. Server Aster mengunduh pesan Anda dari {{ provider }} dan mengenkripsinya sebelum disimpan.",
  connect_modal_privacy_note:
    "Aster hanya meminta akses email yang diperlukan untuk mengimpor kotak masuk Anda, dan tidak pernah memindai atau menjual pesan Anda.",
  connect_provider_name_google: "Gmail",
  connect_provider_name_microsoft: "Outlook",
  connect_provider_name_yahoo: "Yahoo",
  connect_sign_in_google: "Masuk dengan Google",
  connect_sign_in_microsoft: "Masuk dengan Microsoft",
  connect_sign_in_yahoo: "Masuk dengan Yahoo",
  oauth_reason_provider_denied:
    "Penyedia lain tidak menerima koneksi ini. Coba hubungkan lagi atau periksa akun Anda di penyedia tersebut.",
  oauth_reason_missing_code:
    "Proses masuk tidak selesai di sisi penyedia. Coba lagi.",
  oauth_reason_missing_state:
    "Permintaan koneksi tidak dapat diverifikasi. Mulai ulang lalu coba lagi.",
  oauth_reason_internal_error:
    "Terjadi masalah di server. Coba lagi sebentar lagi.",
  oauth_reason_invalid_state:
    "Sesi koneksi ini tidak lagi valid. Mulai ulang untuk menghubungkan kembali.",
  oauth_reason_expired_state:
    "Tautan koneksi sudah kedaluwarsa. Mulai ulang untuk menghubungkan kembali.",
  oauth_reason_invalid_provider:
    "Penyedia ini tidak dikenali. Pilih penyedia yang didukung dari daftar.",
  oauth_reason_provider_not_configured:
    "Penyedia ini belum disiapkan di Aster. Untuk bantuan, hubungi hello@astermail.org.",
  oauth_reason_token_exchange_failed:
    "Koneksi tidak selesai. Coba lagi. Akun Anda yang lain tidak berubah.",
  oauth_reason_encryption_error:
    "Koneksi tidak dapat diamankan. Coba lagi. Jika masalah berlanjut, hubungi hello@astermail.org.",
  oauth_reason_account_creation_failed:
    "Penyiapan akun tertaut Anda tidak dapat diselesaikan. Coba lagi.",
  oauth_reason_email_not_found:
    "Alamat email Anda tidak dapat diambil dari penyedia. Coba lagi. Jika tetap gagal, gunakan opsi IMAP manual.",
  oauth_reason_session_expired: "Sesi masuk sudah berakhir. Coba lagi.",
  oauth_reason_wrong_account:
    "Koneksi dimulai dari akun Aster Mail yang berbeda. Masuk dengan akun tersebut lalu coba lagi.",
  oauth_reason_unknown: "Terjadi kesalahan. Coba lagi.",
  oauth_import_loading: "Menghubungkan ke {{ provider }}...",
  oauth_setting_up_folders: "Menyiapkan folder...",
  oauth_folders_ready: "Folder disinkronkan",
  oauth_folders_error: "Penyiapan folder tidak dapat diselesaikan. Coba lagi.",
  oauth_folders_partial:
    "{{count}} folder tidak selesai disiapkan, sedangkan folder lainnya siap digunakan.",
  oauth_folders_partial_one:
    "{{count}} folder tidak selesai disiapkan, sedangkan folder lainnya siap digunakan.",
  import_stage_setting_up_folders: "Menyiapkan folder",
  import_stage_importing_emails: "Mengimpor email",
  import_stage_cancel: "Batalkan",
  recent_imports: "Impor terbaru",
  status_pending: "Menunggu",
  status_in_progress: "Sedang berlangsung",
  status_completed: "Selesai",
  status_failed: "Gagal",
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
  status_cancelled: "Dibatalkan",
  status_interrupted: "Terputus",
  import_interrupted_hint:
    "Untuk menambahkan sisanya, impor file yang sama lagi. Aster Mail melewati pesan yang sudah ada di kotak surat Anda.",
  import_interrupted_error:
    "Impor ini berhenti sebelum selesai. Untuk menambahkan sisanya, impor file yang sama lagi. Aster Mail melewati pesan yang sudah ada di kotak surat Anda.",
  just_now: "Baru saja",
  source_import: "Impor {{source}}",
  imported_skipped: "{{imported}} diimpor{{skipped}}",
  export_import_settings_title: "Ekspor dan impor pengaturan",
  export_import_settings_description:
    "Cadangkan pengaturan Anda atau pindahkan ke akun lain",
  export_settings: "Ekspor pengaturan",
  import_settings_button: "Impor pengaturan",
  invalid_settings_format:
    "File ini tidak sesuai dengan format pengaturan yang diharapkan. Coba ekspor lain. Pengaturan Anda saat ini tidak berubah.",
  settings_imported: "Pengaturan diimpor",
  rule_name_optional: "Nama aturan (opsional)",
  rule_name_placeholder: "mis., Email kantor, Cadangan buletin...",
  conditions: "Kondisi",
  value_placeholder: "Nilai...",
  add_condition: "Tambahkan kondisi",
  and_logic_hint:
    "Beberapa kondisi menggunakan logika DAN, jadi semuanya harus cocok",
  forward_to: "Teruskan ke",
  email_address_input_placeholder: "Masukkan alamat email...",
  add_another_address: "Tambahkan alamat lain",
  keep_copy_inbox: "Simpan salinan di kotak masuk saya",
  save_rule: "Simpan aturan",
  all_emails_option: "Semua email",
  from_option: "Dari",
  to_option: "Kepada",
  subject_option: "Subjek",
  contains_option: "berisi",
  equals_option: "sama dengan",
  starts_with_option: "diawali dengan",
  ends_with_option: "diakhiri dengan",
  matches_regex_option: "cocok dengan regex",
  account_diagnostics: "Diagnostik akun",
  connection_status: "Status koneksi",
  imap_label: "IMAP",
  "connection.requires_native_app": "Tersedia di aplikasi desktop dan seluler",
  "connection.requires_desktop_app": "Tersedia di aplikasi desktop",
  "connection.coming_soon": "Segera hadir",
  error_details: "Detail kesalahan",
  consecutive_failures: "{{count}} kegagalan berturut-turut",
  server_capabilities: "Kemampuan server",
  tls_information: "Informasi TLS",
  run_health_check: "Jalankan pemeriksaan kesehatan",
  connection_failed:
    "Tidak dapat terhubung. Periksa pengaturan Anda lalu coba lagi.",
  removed_forwarding_rule: 'Aturan penerusan "{{ name }}" dihapus',
  removed_forwarding_rules_count: "{{ count }} aturan penerusan dihapus",
  removed_forwarding_rules_count_one: "{{ count }} aturan penerusan dihapus",
  customize_toolbar: "Sesuaikan bilah alat",
  customize_toolbar_description:
    "Pilih tindakan yang ditampilkan di bilah alat bawah.",
  toolbar_dots_hint: "Menu tiga titik selalu menampilkan semua opsi.",
  toolbar_section_quick_actions: "Tindakan cepat",
  toolbar_section_organize: "Pengaturan",
  haptic_feedback_title: "Umpan balik haptik",
  haptic_feedback_label: "Getarkan perangkat untuk tindakan penting",
  swipe_actions: "Tindakan geser",
  swipe_left: "Geser ke kiri",
  swipe_right: "Geser ke kanan",
  swipe_none: "Tidak ada",
  swipe_toggle_read: "Tandai telah dibaca atau belum dibaca",
  swipe_actions_description:
    "Pilih tindakan saat Anda menggeser email ke kiri atau kanan.",
  feature_locked:
    "Fitur ini termasuk dalam paket {{plan}}. Tingkatkan paket untuk mengaktifkannya.",
  available_on_plan: "Tersedia pada paket {{plan}} ke atas",
  vacation_reply_locked:
    "Balasan saat liburan memungkinkan Anda mengirim balasan otomatis saat sedang tidak berada di tempat.",
  catch_all_locked:
    "Catch-all menerima email yang dikirim ke alamat apa pun pada domain Anda.",
  auto_forward_locked: "Teruskan email masuk secara otomatis ke alamat lain.",
  subscription_manager_locked:
    "Kelola langganan buletin dan berhenti berlangganan secara massal.",
  quiet_hours_locked: "Bisukan notifikasi selama jam yang Anda tentukan.",
  carddav_locked: "Impor kontak dari layanan yang kompatibel dengan CardDAV.",
  contact_merge_locked: "Gabungkan kontak duplikat.",
  encrypted_export_locked: "Ekspor data Anda dengan enkripsi ujung ke ujung.",
  folder_lock_locked: "Lindungi folder sensitif dengan kata sandi tambahan.",
  key_rotation_locked:
    "Atur interval khusus untuk rotasi kunci enkripsi otomatis.",
  receipt_tracking_locked:
    "Ekstrak detail pembelian secara otomatis dari email tanda terima.",
  mail_section: "Email",
  about: "Tentang",
  scan_qr_code_description:
    "Pindai kode QR dengan aplikasi autentikator pilihan Anda.",
  cant_scan_enter_manually:
    "Tidak dapat memindai? Masukkan kode ini secara manual:",
  save_backup_codes_description:
    "Simpan kode cadangan ini di tempat yang aman. Anda dapat menggunakannya untuk mengakses akun jika kehilangan perangkat autentikator.",
  two_factor_other_devices_signed_out:
    "Aster telah mengeluarkan Anda dari perangkat lain. Untuk menggunakannya kembali, masuk lalu masukkan kode dari aplikasi autentikator Anda.",
  copy_all_codes: "Salin semua kode",
  backup_codes: "Kode cadangan",
  regenerate_backup_codes: "Buat ulang kode cadangan",
  regenerate_backup_codes_description:
    "Ganti kode yang tersisa dengan 10 kode cadangan baru yang masing-masing hanya dapat digunakan sekali.",
  backup_codes_regenerated: "Kode cadangan baru berhasil dibuat",
  authenticator_or_backup_code: "Kode autentikator atau kode cadangan",
  disable_2fa_code_hint:
    "Masukkan kode autentikator 6 digit, atau salah satu kode cadangan jika Anda tidak lagi memiliki perangkat autentikator.",
  rotate_encryption_keys: "Rotasi kunci enkripsi",
  key_rotation_required: "Rotasi kunci diperlukan",
  forward_secrecy_protection: "Perlindungan kerahasiaan ke depan",
  keys_rotated_successfully: "Kunci berhasil dirotasi",
  encryption_keys_updated: "Kunci enkripsi Anda telah diperbarui.",
  current_key_age: "Usia kunci saat ini",
  rotate_keys_description_manual:
    "Masukkan kata sandi untuk merotasi kunci enkripsi Anda.",
  rotate_keys_description_required:
    "Kunci enkripsi Anda perlu dirotasi. Masukkan kata sandi untuk membuat kunci baru.",
  rotating: "Merotasi...",
  rotate_keys: "Rotasi kunci",
  key_rotation_prune_warning:
    "Rotasi sekarang akan menghapus {{count}} kunci Anda yang paling lama. Setelah itu, Anda tidak dapat membuka email yang hanya dienkripsi untuk kunci tersebut, dan tindakan ini tidak dapat dibatalkan.",
  key_rotation_prune_warning_one:
    "Rotasi sekarang akan menghapus kunci Anda yang paling lama. Setelah itu, Anda tidak dapat membuka email yang hanya dienkripsi untuk kunci tersebut, dan tindakan ini tidak dapat dibatalkan.",
  key_rotation_history_kept:
    "Akun Anda tetap menyimpan kunci sebelumnya, sehingga email yang sudah ada tetap dapat dibaca.",
  bulk_unsubscribe: "Berhenti berlangganan secara massal",
  senders_unsubscribed: "{{ count }} pengirim dihentikan langganannya",
  senders_unsubscribed_one: "{{ count }} pengirim dihentikan langganannya",
  opened_in_browser:
    "{{ count }} diarsipkan; konfirmasi manual mungkin diperlukan",
  could_not_unsubscribe:
    "{{ count }} pengirim tidak dapat dihentikan langganannya",
  some_messages_not_archived: "Beberapa pesan tidak diarsipkan",
  unsubscribing: "Menghentikan langganan...",
  scanning: "Memindai...",
  all_clear: "Tidak ada masalah",
  no_subscriptions_found: "Tidak ada langganan yang ditemukan",
  instructions_for_provider: "Petunjuk untuk {{ provider }}",
  record_not_detected:
    "Catatan DNS ini belum ditemukan. Perubahan dapat memerlukan beberapa menit untuk tersebar, jadi periksa kembali sebentar lagi.",
  error_tip_txt:
    "Catatan TXT harus menggunakan nilai persis seperti yang ditampilkan di atas. Perubahan DNS dapat memerlukan beberapa menit untuk tersebar.",
  error_tip_mx:
    "Catatan MX harus menggunakan prioritas 10 dan mengarah ke server email yang ditampilkan di atas.",
  error_tip_spf:
    "Jika sudah ada catatan SPF, gabungkan dengan catatan di atas. Dua catatan SPF akan saling membatalkan.",
  error_tip_dkim:
    "Catatan penandatanganan ini panjang. Pastikan Anda menyalin seluruh nilainya tanpa terpotong.",
  error_tip_dmarc:
    "Beberapa penyedia DNS menambahkan domain Anda secara otomatis. Masukkan _dmarc sebagai host, bukan _dmarc.domainanda.com.",
  verify_all_records: "Verifikasi semua catatan",
  need_help_link: "Perlu bantuan?",
  catch_all_enabled_toast: "Catch-all diaktifkan",
  catch_all_disabled: "Catch-all dinonaktifkan",
  rotate_dkim_key: "Rotasi kunci DKIM",
  rotate_dkim_description:
    "Buat kunci penandatanganan DKIM baru. Ini akan membuat catatan DNS baru dengan nama host baru yang harus Anda publikasikan di registrar.",
  rotate_label: "Rotasi",
  rotate_dkim_description_managed:
    "Buat kunci penandatanganan DKIM baru. Aster Mail akan memperbarui catatan DNS untuk Anda.",
  rotate_dkim_confirm_title: "Rotasi kunci DKIM?",
  rotate_dkim_confirm_managed:
    "Aster Mail akan membuat kunci DKIM baru untuk {{domain}} dan memperbarui catatan DNS untuk Anda. Anda tidak perlu mengubah apa pun.",
  rotate_dkim_confirm_manual:
    "Aster Mail akan membuat kunci DKIM baru untuk {{domain}} dan langsung menggunakannya untuk menandatangani email Anda. Tambahkan catatan TXT baru di penyedia DNS Anda. Sebelum catatan tersebut dipublikasikan, pemeriksaan DKIM pada email yang Anda kirim dapat gagal.",
  dkim_rotated_auto_published:
    "Kunci DKIM dirotasi. Aster Mail telah memperbarui catatan DNS untuk Anda.",
  dkim_rotated:
    "Kunci DKIM dirotasi. Tambahkan catatan DNS baru di bawah ini pada registrar Anda.",
  dkim_rotated_warning_title: "Tambahkan ini sebagai catatan DNS baru",
  dkim_rotated_warning_body:
    "Rotasi mengubah selector, sehingga nama host di bawah ini berbeda dari catatan DKIM lama Anda. Buat catatan TXT baru pada host ini. Jangan mengubah catatan lama. Biarkan catatan lama tetap ada sampai verifikasi berhasil, lalu Anda dapat menghapusnya.",
  view_dns_records: "Lihat catatan DNS",
  delete_domain_title: "Hapus {{domain}}?",
  delete_domain_warning:
    "Semua alamat pada domain ini akan langsung berhenti menerima email setelah Anda menghapusnya. Tindakan ini tidak dapat dibatalkan.",
  delete_domain_cooldown:
    "Setelah menghapus domain ini, Anda tidak dapat menambahkannya kembali selama 30 hari.",
  provider_cf_login: "Masuk ke dasbor Cloudflare",
  provider_cf_select_domain: "Pilih domain Anda, lalu buka DNS > Records",
  provider_cf_add_record:
    "Klik Add Record, pilih TXT, lalu tempel nilai di bawah ini",
  provider_cf_save: "Klik Save",
  provider_cf_add_mx:
    "Klik Add Record, pilih MX, atur prioritas, lalu tempel nilai di bawah ini",
  provider_cf_add_txt_record:
    "Klik Add Record, pilih TXT, lalu tempel nilai di bawah ini",
  provider_gd_login: "Masuk ke akun GoDaddy",
  provider_gd_manage_dns: "Buka My Products > domain Anda > DNS > Manage",
  provider_gd_add_record:
    "Klik Add, pilih TXT, lalu masukkan nilai di bawah ini",
  provider_gd_save: "Klik Save",
  provider_gd_add_mx:
    "Klik Add, pilih MX, atur prioritas, lalu masukkan nilai di bawah ini",
  provider_gd_add_txt: "Klik Add, pilih TXT, lalu masukkan nilai di bawah ini",
  provider_nc_login: "Masuk ke akun Namecheap",
  provider_nc_advanced_dns: "Buka Domain List > domain Anda > Advanced DNS",
  provider_nc_add_record:
    "Klik Add New Record, pilih TXT, lalu masukkan nilai di bawah ini",
  provider_nc_save: "Klik Save All Changes",
  provider_nc_add_mx:
    "Klik Add New Record, pilih MX, atur prioritas, lalu masukkan nilai di bawah ini",
  provider_nc_add_txt:
    "Klik Add New Record, pilih TXT, lalu masukkan nilai di bawah ini",
  vacation_reply_count_one: "{{count}} balasan terkirim",
  vacation_reply_count_other: "{{count}} balasan terkirim",
  vacation_reply_last: "Terakhir: {{date}}",
  dev_unknown: "Tidak diketahui",
  dev_unavailable: "Tidak tersedia",
  dev_unsupported: "Tidak didukung",
  dev_none_registered: "Tidak ada yang terdaftar",
  dev_unregistered: "Belum terdaftar",
  dev_checking: "Memeriksa...",
  dev_none: "Tidak ada",
  dev_less_than_one_hour: "Kurang dari 1 jam",
  dev_loaded_ago: "dimuat {{time}} lalu",
  dev_active_count: "{{count}} aktif",
  dev_databases_count_one: "{{count}} basis data",
  dev_databases_count_other: "{{count}} basis data",
  dev_keys_count: "{{count}} kunci",
  dev_keys_count_one: "{{count}} kunci",
  dev_seconds_ago: "{{count}} dtk lalu",
  dev_minutes_ago: "{{count}} mnt lalu",
  dev_hours_ago: "{{count}} jam lalu",
  dev_days_ago: "{{count}} hari lalu",
  dev_encryption_label: "Enkripsi",
  dev_key_exchange_label: "Pertukaran kunci",
  dev_signatures_label: "Tanda tangan",
  dev_password_kdf_label: "KDF kata sandi",
  select_color: "Pilih warna {{name}}",
  failed_create_import_job:
    "Impor tidak dapat dimulai. Coba lagi. Email Anda yang sudah ada tetap aman.",
  ghost_aliases_title: "Alias Ghost",
  ghost_aliases_info:
    "Alias Ghost bersifat sementara dan kedaluwarsa secara otomatis, jadi Anda tidak perlu menghapusnya. Gunakan untuk pendaftaran sekali pakai atau di tempat yang tidak memerlukan alamat permanen.",
  ghost_aliases_this_month: "{{ count }} bulan ini",
  ghost_aliases_usage_tip: "{{current}} dari {{max}} alias hantu terpakai",
  ghost_aliases_description:
    "Alias sekali pakai yang dibuat melalui Ghost Mode. Alamat asli Anda tetap tersembunyi.",
  ghost_aliases_empty:
    "Belum ada alias Ghost. Gunakan Ghost Mode saat menulis email untuk membuatnya.",
  ghost_aliases_compose_cta: "Tulis email dengan Ghost Mode",
  ghost_alias_active: "Aktif",
  alias_contacts_empty: "Belum ada kontak.",
  alias_contact_add: "Tambahkan kontak",
  alias_contact_unknown: "Kontak",
  alias_contact_added: "Kontak ditambahkan",
  alias_contact_removed: "Kontak dihapus",
  alias_contact_add_failed: "Kontak ini tidak dapat ditambahkan. Coba lagi.",
  alias_contact_block: "Blokir",
  alias_contact_unblock: "Buka blokir",
  alias_contact_blocked: "Diblokir",
  alias_delivery_log_title: "Log email yang diblokir",
  alias_delivery_log_info:
    "Email yang diblokir sebelum mencapai kotak masuk Anda. Entri disimpan selama 30 hari.",
  alias_delivery_log_empty:
    "Tidak ada email yang diblokir dalam 30 hari terakhir.",
  alias_delivery_log_reason_sender_pin: "Diblokir oleh filter pengirim",
  alias_delivery_log_reason_alias_rule: "Dibuang oleh aturan",
  alias_delivery_log_reason_alias_disabled: "Alias dinonaktifkan",
  alias_delivery_log_reason_unknown: "Diblokir",
  alias_delivery_title: "Pengiriman",
  alias_delivery_folder: "Kirim ke",
  alias_delivery_folder_desc:
    "Email yang dikirim ke alias ini akan masuk ke folder yang Anda pilih. Secara default, email masuk ke Kotak Masuk.",
  alias_delivery_folder_info:
    "Email yang dikirim ke alias ini akan masuk ke folder yang Anda pilih tanpa memerlukan aturan. Jika aturan email cocok dengan pesan tersebut, folder yang ditentukan oleh aturan akan diprioritaskan.",
  alias_delivery_folder_error:
    "Pengaturan ini tidak dapat disimpan. Coba lagi.",
  alias_delivery_folder_missing: "Folder dihapus",
  alias_delivery_label: "Label",
  alias_delivery_label_desc:
    "Terapkan label ke setiap pesan yang masuk ke alias ini.",
  alias_delivery_label_info:
    "Email yang dikirim ke alias ini akan diberi label secara otomatis tanpa memerlukan aturan. Label diterapkan di mana pun pesan tersebut masuk.",
  alias_delivery_label_none: "Tanpa label",
  alias_delivery_label_missing: "Label dihapus",
  alias_apply_existing: "Terapkan ke email yang sudah ada",
  alias_apply_existing_desc:
    "Atur email yang sudah diterima alias ini ke folder dan label yang Anda pilih.",
  alias_apply_existing_cancel: "Hentikan",
  alias_apply_existing_started:
    "Pengaturan pengiriman sedang diterapkan ke email yang sudah ada. Proses ini berjalan di latar belakang.",
  alias_apply_existing_failed:
    "Pengaturan ini tidak dapat diterapkan. Coba lagi.",
  alias_apply_existing_cancel_failed:
    "Proses ini tidak dapat dihentikan. Coba lagi.",
  alias_apply_existing_queued: "Masuk antrean...",
  alias_apply_existing_progress:
    "Menerapkan pengaturan pengiriman: {{scanned}} pesan dipindai, {{applied}} pesan diperbarui",
  alias_apply_existing_progress_total:
    "Menerapkan pengaturan pengiriman: {{scanned}} dari {{total}} pesan dipindai, {{applied}} pesan diperbarui",
  alias_apply_existing_done:
    "Selesai: {{scanned}} pesan dipindai, {{applied}} pesan diperbarui",
  alias_apply_existing_canceled:
    "Dihentikan setelah memperbarui {{applied}} pesan",
  alias_apply_existing_error:
    "Pengaturan ini tidak dapat diterapkan ke email yang sudah ada. Coba lagi.",
  alias_apply_existing_unavailable:
    "Email yang sudah ada di akun Anda tidak dapat dipindahkan ke Spam.",
  alias_apply_existing_confirm_folder_label:
    "Email yang sudah diterima alias ini akan dipindahkan ke {{folder}} dan diberi label {{label}}. Email di Sampah dan Spam tetap di tempatnya.",
  alias_apply_existing_confirm_folder:
    "Email yang sudah diterima alias ini akan dipindahkan ke {{folder}}. Email di Sampah dan Spam tetap di tempatnya.",
  alias_apply_existing_confirm_label:
    "Email yang sudah diterima alias ini akan diberi label {{label}}. Email di Sampah dan Spam tetap di tempatnya.",
  alias_delivery_label_error: "Pengaturan ini tidak dapat disimpan. Coba lagi.",
  alias_delivery_rule_note:
    'Aturan email "{{ rule }}" sudah memindahkan email untuk alias ini ke {{ target }}.',
  alias_delivery_rule_conflict:
    'Aturan email "{{ rule }}" memindahkan email untuk alias ini ke {{ rule_target }}, bukan ke {{ target }}.',
  alias_delivery_label_rule_note:
    'Aturan email "{{ rule }}" sudah memberi label {{ target }} pada email untuk alias ini.',
  alias_delivery_label_rule_conflict:
    'Aturan email "{{ rule }}" memberi label {{ rule_target }} pada email untuk alias ini, bukan {{ target }}.',
  alias_relay_title: "Pengiriman",
  alias_relay_description: "Pilih cara pengiriman email ke alias ini.",
  alias_relay_mode_native: "Internal",
  alias_relay_mode_native_hint:
    "Email tetap berada di kotak surat Aster Anda yang terenkripsi.",
  alias_relay_mode_relay: "Penerusan",
  alias_relay_mode_relay_hint:
    "Teruskan email ke alamat eksternal yang Anda kendalikan.",
  alias_relay_not_private_warning:
    "Penerusan ke alamat eksternal tidak bersifat privat ujung ke ujung. Penyedia tujuan dapat membaca email yang diteruskan.",
  alias_relay_destinations_title: "Teruskan ke",
  alias_relay_destination_empty: "Belum ada tujuan.",
  alias_relay_destination_unknown: "Tujuan",
  alias_relay_destination_add: "Tambahkan tujuan",
  alias_relay_destination_added: "Tujuan ditambahkan",
  alias_relay_destination_removed: "Tujuan dihapus",
  alias_relay_destination_add_failed:
    "Tujuan ini tidak dapat ditambahkan. Coba lagi.",
  alias_relay_pgp_key: "Kunci publik PGP (opsional)",
  alias_relay_strip_trackers: "Hapus pelacak",
  alias_relay_keep_copy: "Simpan salinan di kotak surat ini",
  alias_relay_mode_updated: "Mode pengiriman diperbarui",
  alias_directories_title: "Direktori",
  alias_directories_info:
    "Pilih kata kunci. Email yang dikirim ke anything.keyword@{{domain}} akan otomatis membuat alias baru tanpa membuka aplikasi. Gunakan fitur ini untuk mendaftar ke layanan tanpa harus membuat alamat baru setiap kali.",
  alias_directories_description:
    "Email ke anything.<key>@{{domain}} otomatis membuat alias untuk Anda.",
  alias_directories_empty: "Belum ada direktori.",
  alias_directory_key_label: "Kunci direktori",
  alias_directory_key_placeholder: "belanja",
  alias_directory_create: "Buat direktori",
  alias_directory_created: "Direktori dibuat",
  alias_directory_available: "Direktori ini tersedia.",
  alias_directory_not_available: "Direktori ini sudah digunakan.",
  alias_directory_removed: "Direktori dihapus",
  alias_directory_create_failed: "Direktori ini tidak dapat dibuat. Coba lagi.",
  alias_directory_separator_hint:
    "Titik, garis miring, tanda plus, atau tanda pagar dapat digunakan sebelum nama direktori.",
  alias_bulk_enabled: "Alias yang dipilih diaktifkan.",
  alias_bulk_disabled: "Alias yang dipilih dinonaktifkan.",
  alias_bulk_update_partial_failed:
    "{{count}} dari {{total}} alias tidak diperbarui.",
  alias_bulk_update_partial_failed_one:
    "{{count}} dari {{total}} alias tidak diperbarui.",
  alias_bulk_delete_partial_failed:
    "{{count}} dari {{total}} alias tidak dihapus. Anda dapat menghapus alias 30 hari setelah membuatnya.",
  alias_bulk_delete_partial_failed_one:
    "{{count}} dari {{total}} alias tidak dihapus. Anda dapat menghapus alias 30 hari setelah membuatnya.",
  alias_directory_auto_create: "Buat alias secara otomatis",
  alias_directory_pattern_hint:
    "Kirim ke anything.{{ key }}@{{ domain }} untuk membuat alias baru.",
  alias_directory_color: "Warna",
  alias_directory_updated: "Direktori diperbarui",
  alias_feature_locked_directories:
    "Setiap alamat dalam direktori akan menjadi alias saat pertama kali menerima email.",
  alias_feature_locked_rules:
    "Tingkatkan paket untuk menggunakan aturan alias.",
  alias_feature_locked_relay:
    "Tingkatkan paket untuk menggunakan relay eksternal.",
  alias_feature_locked_contacts:
    "Tingkatkan paket untuk menggunakan kontak alias terbalik.",
  alias_feature_locked_sender_pinning:
    "Tingkatkan paket untuk menyematkan pengirim.",
  alias_feature_locked_stats:
    "Tingkatkan paket untuk melihat aktivitas alias ini.",
  alias_feature_locked_delivery_log:
    "Tingkatkan paket untuk melihat email yang diblokir.",
  alias_paid_badge: "Berbayar",
  export_warning_title: "Sebelum melanjutkan",
  export_warning_body:
    "File yang diekspor berisi pesan Anda tanpa enkripsi. Aplikasi apa pun yang dapat membaca file di komputer ini, termasuk layanan sinkronisasi cloud seperti OneDrive, iCloud, dan Dropbox, juga dapat membacanya. Simpan file di lokasi yang tidak disinkronkan.",
  export_warning_confirm: "Saya mengerti, lanjutkan",
  export_step_scope_title: "Data yang akan diekspor",
  export_scope_mail_title: "Email",
  export_scope_mail_body:
    "Semua pesan dan lampiran Anda dalam format MBOX atau .eml standar.",
  export_scope_mail_help:
    "MBOX menggabungkan semua pesan ke dalam satu file; .EML menyimpan setiap pesan sebagai file tersendiri. Kedua format dapat digunakan dengan sebagian besar aplikasi email desktop.",
  export_scope_contacts_title: "Kontak",
  export_scope_contacts_body:
    "Buku alamat diekspor sebagai vCard 4.0 (dapat diimpor ke Apple, Google, Thunderbird, dan lainnya) serta file JSON lengkap.",
  export_scope_contacts_help:
    "vCard 4.0 adalah format kontak universal yang dapat langsung diimpor oleh sebagian besar aplikasi. File JSON tambahan menyimpan bidang yang tidak dapat disimpan dalam vCard.",
  export_scope_settings_title: "Pengaturan dan aturan",
  export_scope_settings_body:
    "Alias, tanda tangan, templat, aturan email, pengirim yang diblokir dan diizinkan, folder, serta data akun lainnya.",
  export_scope_preset_all: "Seluruh akun",
  export_scope_preset_custom: "Pilihan khusus",
  export_scope_folders_label: "Folder",
  export_scope_labels_label: "Label",
  export_scope_date_range: "Rentang tanggal",
  export_scope_date_from: "Dari",
  export_scope_date_to: "Sampai",
  export_scope_empty_warning:
    "Tidak ada pesan yang cocok dengan pilihan saat ini.",
  export_step_format_title: "Pilih format",
  export_format_mbox_name: "MBOX (satu file)",
  export_format_mbox_hint:
    "Satu file kotak surat yang dapat dibuka di Thunderbird, mutt, Apple Mail, dan sebagian besar aplikasi email desktop.",
  export_format_eml_name: "File .EML terpisah",
  export_format_eml_hint:
    "Satu file .eml untuk setiap pesan di folder yang Anda pilih. Setiap file adalah pesan RFC 5322 yang sesuai standar dengan lampiran disertakan di dalamnya.",
  export_step_destination_title: "Pilih lokasi penyimpanan",
  export_destination_pick_file: "Pilih lokasi file",
  export_destination_pick_folder: "Pilih folder",
  export_destination_fallback_notice:
    "Browser Anda tidak dapat menyimpan langsung ke disk, jadi ekspor akan diunduh sebagai satu file setelah selesai.",
  export_destination_chosen: "Menyimpan ke: {{ location }}",
  export_step_progress_title: "Mengekspor",
  export_progress_messages: "{{ processed }} dari {{ total }} pesan",
  export_progress_current_folder: "Folder saat ini: {{ folder }}",
  export_progress_bytes_written: "{{ bytes }} ditulis",
  export_progress_working: "Ekspor sedang diproses.",
  export_progress_eta: "Sisa waktu sekitar {{ duration }}",
  export_cancel: "Batalkan ekspor",
  export_cancelled_partial_saved:
    "Ekspor dibatalkan. File sebagian disimpan di {{ location }}.",
  export_step_complete_title: "Ekspor selesai",
  export_step_incomplete_title: "Ekspor tidak selesai",
  export_complete_summary:
    "Berhasil mengekspor {{ count }} dari {{ total }} pesan.",
  export_incomplete_summary:
    "Berhasil mengekspor {{ count }} dari {{ total }} pesan sebelum proses berhenti.",
  export_progress_messages_unknown_total: "{{ processed }} pesan diekspor",
  export_complete_summary_unknown_total:
    "Berhasil mengekspor {{ count }} pesan.",
  export_incomplete_summary_unknown_total:
    "Berhasil mengekspor {{ count }} pesan sebelum proses berhenti.",
  export_incomplete_partial_saved:
    "File Anda berisi pesan yang berhasil diekspor sejauh ini.",
  export_complete_data_only: "Ekspor Anda siap.",
  export_complete_errors: "{{ count }} pesan tidak dapat diekspor.",
  export_complete_bytes: "Ukuran total: {{ bytes }}",
  export_complete_location: "Disimpan ke: {{ location }}",
  export_complete_skipped_undecryptable:
    "{{ count }} pesan tidak dapat didekripsi dan tidak disertakan dalam arsip ini.",
  export_complete_skipped_attachments:
    "{{ count }} lampiran tidak dapat didekripsi dan tidak disertakan dalam arsip ini.",
  export_complete_changed_attachments:
    "{{ count }} lampiran tidak cocok dengan file yang dikirim bersama pesannya, tetapi tetap disertakan dalam arsip ini.",
  export_complete_errors_in_mbox_hint:
    "Log kesalahan ditambahkan di akhir file kotak surat.",
  export_error_write_partial:
    "Ekspor berhenti sebelum selesai. File Anda berisi pesan yang berhasil diekspor sejauh ini.",
  export_error_write_fatal:
    "Tidak dapat menulis ke lokasi yang dipilih, sehingga ekspor dihentikan.",
  export_error_no_vault:
    "Vault enkripsi Anda terkunci. Untuk mengekspor, masuk kembali.",
  export_error_no_messages_match:
    "Tidak ada pesan yang cocok dengan pilihan Anda.",
  export_rate_limited_paused: "Dijeda sebentar untuk mematuhi batas server.",
  alias_tab_aliases: "Alias",
  alias_tab_directories: "Direktori",
  alias_tab_ghost: "Alias Ghost",
  alias_tab_sending: "Pengiriman",
  sending_blocks_title: "Pengiriman",
  sending_blocks_description:
    "Pilih alamat mana yang dapat mengirim email. Jika Anda menonaktifkan pengiriman untuk suatu alamat, alamat tersebut tetap dapat menerima email.",
  sending_blocks_search_placeholder: "Cari alamat",
  sending_blocks_empty: "Anda belum memiliki alias atau alamat domain.",
  sending_blocks_sending_allowed: "Pengiriman diizinkan",
  sending_blocks_toggle_label: "Izinkan pengiriman dari {{ email }}",
  sending_blocks_update_failed:
    "Pengaturan pengiriman untuk alamat ini tidak dapat diperbarui. Coba lagi.",
  sending_blocks_primary_label: "Alamat utama",
  sending_blocks_all_disabled:
    "Pengiriman dinonaktifkan untuk semua alamat, sehingga Anda tidak dapat mengirim email. Untuk mengirim email, aktifkan pengiriman pada setidaknya satu alamat.",
  alias_tab_preferences: "Preferensi",
  alias_search_placeholder: "Cari alias...",
  alias_filter_all: "Semua",
  alias_filter_enabled: "Aktif",
  alias_filter_disabled: "Nonaktif",
  alias_filter_hidden: "Disembunyikan",
  alias_sort_label: "Urutkan alias",
  alias_sort_newest: "Terbaru dahulu",
  alias_sort_oldest: "Terlama dahulu",
  alias_sort_az: "Alamat A–Z",
  alias_sort_za: "Alamat Z–A",
  alias_sort_recent: "Terakhir menerima",
  alias_last_received: "Terakhir menerima {{time}}",
  alias_never_received: "Belum pernah menerima email",
  alias_bulk_edit: "Edit massal",
  alias_bulk_selected: "{{count}} dipilih",
  alias_bulk_enable: "Aktifkan",
  alias_bulk_disable: "Nonaktifkan",
  alias_bulk_delete: "Hapus",
  alias_bulk_select_all: "Pilih semua",
  alias_format_words: "Kata",
  alias_directory_separator: "Pemisah",
  alias_export_csv: "Ekspor CSV",
  alias_export_title: "Ekspor alias",
  alias_export_description:
    "Pilih data yang ingin disertakan. File dibuat di browser Anda dan tidak pernah dikirim ke server kami.",
  alias_export_format_csv: "CSV (lembar kerja)",
  alias_activity_empty: "Belum ada aktivitas",
  alias_transfer: "Pindahkan alias",
  alias_transfer_title: "Pindahkan alias",
  alias_transfer_warning:
    "Setelah dipindahkan, Anda tidak lagi memiliki akses ke alias ini.",
  alias_transfer_recipient_label: "Email penerima",
  alias_transfer_confirm: "Pindahkan",
  alias_transfer_success: "Alias berhasil dipindahkan.",
  low_network_mode_section_title: "Performa",
  low_network_mode_label: "Mode hemat jaringan",
  low_network_mode_description:
    "Menonaktifkan foto profil, favicon, gambar eksternal, dan pramuat email, serta menampilkan semua email sebagai teks biasa. Berguna saat koneksi lambat atau berkuota.",
  low_network_mode_active_banner: "Mode hemat jaringan aktif",
  info_saved_images_title: "Apa itu gambar tersimpan?",
  info_saved_images_description:
    "Saat Anda membuka pesan, Aster menyimpan salinan gambarnya dalam keadaan terenkripsi di perangkat ini, sehingga saat pesan dibuka kembali, pengirim tidak dihubungi. Menghapus gambar ini akan mengosongkan ruang di perangkat dan tidak menghapus email apa pun. Gambar akan diunduh lagi saat Anda membuka pesan yang memuatnya.",
  info_low_network_mode_title: "Apa fungsi mode hemat jaringan?",
  info_low_network_mode_description:
    "Memblokir semua permintaan jaringan yang tidak penting agar Aster tetap dapat digunakan pada koneksi lambat atau berkuota. Menonaktifkan foto profil, logo pengirim, favicon domain, gambar eksternal dalam email, pramuat email, font khusus, pratinjau lampiran, dan suara notifikasi. Semua email ditampilkan sebagai teks biasa, dan setiap utas email dibatasi hingga 4 pesan. Mode hemat jaringan aktif otomatis pada koneksi 2G atau koneksi dengan Save-Data. Anda juga dapat mengaktifkannya dengan menambahkan ?low_bandwidth=1 ke URL.",
  sign_out_everywhere_success_one:
    "Anda telah keluar dari {{count}} sesi lain.",
  sign_out_everywhere_success_other:
    "Anda telah keluar dari {{count}} sesi lain.",
  deleted_emails_count_one: "{{count}} email dihapus",
  deleted_emails_count_other: "{{count}} email dihapus",
  external_account_count_one: "{{count}} akun eksternal",
  external_account_count_other: "{{count}} akun eksternal",
  email_count_one: "{{count}} email",
  email_count_other: "{{count}} email",
  allowed_senders_count_one: "{{count}} pengirim yang diizinkan",
  allowed_senders_count_other: "{{count}} pengirim yang diizinkan",
  blocked_senders_count_one: "{{count}} pengirim yang diblokir",
  blocked_senders_count_other: "{{count}} pengirim yang diblokir",
  plan_domains_count_one: "{{count}} domain",
  plan_domains_count_other: "{{count}} domain",
  forwarding_rules_count_one: "{{count}} aturan penerusan",
  forwarding_rules_count_other: "{{count}} aturan penerusan",
  export_complete_errors_one: "{{count}} pesan tidak dapat diekspor.",
  export_complete_errors_other: "{{count}} pesan tidak dapat diekspor.",
  export_complete_skipped_undecryptable_one:
    "{{count}} pesan tidak dapat didekripsi dan tidak disertakan dalam arsip ini.",
  export_complete_skipped_undecryptable_other:
    "{{count}} pesan tidak dapat didekripsi dan tidak disertakan dalam arsip ini.",
  export_complete_skipped_attachments_one:
    "{{count}} lampiran tidak dapat didekripsi dan tidak disertakan dalam arsip ini.",
  export_complete_changed_attachments_one:
    "{{count}} lampiran tidak cocok dengan file yang dikirim bersama pesannya, tetapi tetap disertakan dalam arsip ini.",
  export_complete_skipped_attachments_other:
    "{{count}} lampiran tidak dapat didekripsi dan tidak disertakan dalam arsip ini.",
  export_complete_changed_attachments_other:
    "{{count}} lampiran tidak cocok dengan file yang dikirim bersama pesannya, tetapi tetap disertakan dalam arsip ini.",
  fam_consent_body_one:
    "Perubahan ini memengaruhi data semua anggota keluarga. Aster mengirim permintaan persetujuan kepada {{count}} anggota. Perubahan hanya berlaku setelah semua anggota menyetujuinya.",
  fam_consent_body_other:
    "Perubahan ini memengaruhi data semua anggota keluarga. Aster mengirim permintaan persetujuan kepada {{count}} anggota. Perubahan hanya berlaku setelah semua anggota menyetujuinya.",
  purge_confirm_message_one:
    "Ini akan menghapus secara permanen {{count}} email yang diimpor dari {{email}}. Tindakan ini tidak dapat dibatalkan.",
  purge_confirm_message_other:
    "Ini akan menghapus secara permanen semua {{count}} email yang diimpor dari {{email}}. Tindakan ini tidak dapat dibatalkan.",
  alias_export_summary_one: "{{count}} entri dalam {{files}}.",
  alias_export_summary_other: "{{count}} entri dalam {{files}}.",
  app_lock_attempts_remaining_one: "{{count}} percobaan tersisa",
  app_lock_attempts_remaining_other: "{{count}} percobaan tersisa",
  vacation_reply_count: "{{count}} balasan terkirim",
  vacation_n_replies_sent_one: "{{count}} balasan terkirim",
  vacation_n_replies_sent_other: "{{count}} balasan terkirim",
  dev_databases_count: "{{count}} basis data",
  fam_org_activity_events_one: "{{count}} aktivitas",
  fam_org_activity_events_other: "{{count}} aktivitas",
  family_activity_events_one: "{{count}} aktivitas",
  family_activity_events_other: "{{count}} aktivitas",
  fam_org_2fa_banner_one:
    "{{count}} anggota belum mengaktifkan autentikasi dua faktor",
  fam_org_2fa_banner_other:
    "{{count}} anggota belum mengaktifkan autentikasi dua faktor",
  family_security_warning_2fa_one:
    "{{count}} anggota belum mengaktifkan autentikasi dua faktor",
  family_security_warning_2fa_other:
    "{{count}} anggota belum mengaktifkan autentikasi dua faktor",
  fam_org_sec_session_count_one: "{{count}} sesi aktif",
  fam_org_sec_session_count_other: "{{count}} sesi aktif",
  fam_org_stat_seats_available_one: "{{count}} kursi tersedia",
  fam_org_stat_seats_available_other: "{{count}} kursi tersedia",
  fam_org_members_count_one:
    "{{used}} dari {{max}} kursi digunakan · {{count}} kursi tersedia",
  fam_org_members_count_other:
    "{{used}} dari {{max}} kursi digunakan · {{count}} kursi tersedia",
  account_enabled_tooltip: "Akun ini sedang disinkronkan.",
  account_pause_tooltip: "Jeda sinkronisasi",
  account_paused_tooltip: "Sinkronisasi untuk akun ini dijeda.",
  account_resume_tooltip: "Lanjutkan sinkronisasi",
  alias_domain_requires_plan:
    "Domain alias tambahan tersedia pada paket {{plan}} ke atas.",
  app_password_create_link: "Buat kata sandi aplikasi",
  app_password_required: "Kata sandi aplikasi diperlukan",
  category_info_newsletters: "Buletin dan milis yang Anda langgani.",
  category_info_transactions:
    "Pesanan, pembayaran, dan tanda terima dari toko dan layanan.",
  category_newsletters: "Buletin",
  category_transactions: "Pembelian",
  checkout_abandon_confirm: "Batalkan pembayaran",
  checkout_abandon_keep: "Lanjutkan pembayaran",
  checkout_abandon_message:
    "Faktur Anda dibatalkan dan tidak ada biaya yang ditagihkan. Anda dapat memulai lagi kapan saja.",
  checkout_abandon_title: "Batalkan pembayaran ini?",
  checkout_add_promo: "Tambahkan kode promo",
  checkout_amount_due: "Jumlah yang harus dibayar",
  checkout_offer_switch_term:
    "Beralih ke {{term}} untuk mendapatkan diskon {{percent}}%",
  checkout_offer_switch_crypto:
    "Bayar dengan kripto untuk mendapatkan diskon {{percent}}%",
  checkout_offer_switch_card:
    "Bayar dengan kartu untuk mendapatkan diskon {{percent}}%",
  checkout_offer_renewal:
    "{{offer_price}} per bulan selama {{months}} bulan, lalu {{price}} per bulan",
  checkout_card_details: "Detail kartu",
  checkout_full_features_title: "Fitur {{plan}}",
  checkout_leave_warning:
    "Pembayaran Anda sedang berlangsung. Jika Anda meninggalkan halaman ini sekarang, pembayaran tidak akan selesai.",
  checkout_pay_amount: "Bayar {{amount}}",
  checkout_review_title: "Tinjau dan bayar",
  checkout_what_you_get: "Yang Anda dapatkan",
  credits_method_card_note:
    "Kredit akan ditambahkan setelah pembayaran berhasil.",
  credits_method_crypto_note:
    "Bayar sekali dengan kripto. Kredit ditambahkan setelah pembayaran terkonfirmasi di blockchain.",
  edit_account_tooltip: "Edit akun",
  gmail_app_password_notice:
    "Penyedia ini memerlukan kata sandi aplikasi. Kata sandi akun biasa Anda tidak akan berfungsi.",
  gmail_sync_continue: "Lanjutkan",
  gmail_sync_intro:
    "Aster mengimpor semua email Anda, termasuk email yang diarsipkan, email terkirim, dan label. Untuk menghubungkan akun, buat kata sandi aplikasi lalu tempelkan ke Aster.",
  gmail_sync_note_unavailable:
    "Jika Anda tidak melihat menu App passwords, aktifkan verifikasi dua langkah lalu periksa kembali. Kata sandi aplikasi tidak tersedia untuk akun yang hanya menggunakan kunci keamanan, akun dalam Program Perlindungan Lanjutan, atau beberapa akun kerja dan sekolah.",
  gmail_sync_open_google: "Buka pengaturan akun",
  gmail_sync_setup_button: "Tunjukkan caranya",
  plan_tip_sub_scanner:
    "Temukan semua buletin dan layanan yang Anda langgani, lalu berhenti berlangganan dari satu tempat.",
  plan_tip_vanguard_app_lock:
    "Wajibkan kode sandi perangkat atau biometrik setiap kali Anda membuka Aster.",
  plan_tip_vanguard_lockdown_mode:
    "Blokir konten jarak jauh, tautan eksternal, dan pengirim baru sampai Anda menonaktifkannya.",
  plan_tip_wkd:
    "Publikasikan kunci publik di domain Anda sendiri agar siapa pun dapat menemukannya dan mengirim email terenkripsi kepada Anda.",
  protocol_desc_imap:
    "Mengambil email dan folder baru. Perubahan tidak disinkronkan kembali.",
  protocol_desc_pop3: "Mengambil email baru hanya dari kotak masuk Anda.",
  protocol_tooltip_imap:
    "Aster mengambil email dan folder baru dari akun ini. Perubahan seperti penghapusan tidak disinkronkan ke kedua arah.",
  protocol_tooltip_jmap:
    "JMAP adalah protokol sinkronisasi modern yang hanya didukung oleh beberapa penyedia.",
  protocol_tooltip_pop3:
    "Aster mengambil email baru hanya dari kotak masuk akun ini. Perubahan seperti penghapusan tidak disinkronkan ke kedua arah.",
  remove_account_tooltip: "Hapus akun",
  show_side_panel: "Tampilkan panel samping",
  show_side_panel_description:
    "Tampilkan kontak dan alat lainnya di panel di samping email.",
  stripe_secure_short: "Dilindungi oleh Stripe",
  sync_now_tooltip: "Sinkronkan sekarang",
  upgrade_external_accounts_note:
    "Tingkatkan paket untuk menghubungkan lebih banyak akun eksternal.",
  usage_external_accounts: "Akun eksternal",
  sidebar_layout: "Tata letak bilah samping",
  sidebar_layout_description:
    "Pilih urutan bagian bilah samping dan bagian mana yang ditampilkan.",
  reset_sidebar_layout: "Atur ulang tata letak",
  sidebar_mail_section_description:
    "Kotak Masuk selalu ditampilkan di bilah samping.",
  sidebar_mail_items: "Item email",
  sidebar_mail_items_description:
    "Pilih kotak surat yang ditampilkan di bagian Email.",
  sidebar_show_all_folders: "Tampilkan semua folder",
  sidebar_show_all_folders_description:
    "Tampilkan setiap folder di bilah samping, bukan hanya lima folder pertama.",
  sidebar_spam_unread_count: "Tampilkan jumlah belum dibaca di Spam",
  sidebar_spam_unread_count_description:
    "Tampilkan berapa pesan di Spam yang belum dibaca, agar email asli yang masuk ke sana tidak terlewat.",
  sidebar_label_unread_count: "Tampilkan jumlah belum dibaca di label",
  sidebar_label_unread_count_description:
    "Tampilkan berapa percakapan dengan setiap label yang belum dibaca.",
  sidebar_move_section_up: "Pindahkan {{name}} ke atas",
  sidebar_move_section_down: "Pindahkan {{name}} ke bawah",
  "connection.title": "Koneksi",
  "connection.description": "Pilih cara menghubungkan ke layanan Aster.",
  "connection.title_info":
    "Aster menyediakan beberapa jalur koneksi ke servernya. Jalur yang Anda pilih menentukan siapa yang dapat melihat alamat IP Anda dan bagaimana permintaan mencapai server Aster. Pesan Anda tetap dienkripsi ujung ke ujung dengan cara apa pun.",
  "connection.direct": "Langsung",
  "connection.direct_description":
    "Perangkat Anda terhubung langsung ke server Aster. Ini opsi tercepat, tetapi Aster dapat melihat alamat IP Anda.",
  "connection.tor_description": "Rutekan lalu lintas melalui jaringan Tor.",
  "connection.tor_snowflake": "Tor dengan Snowflake",
  "connection.tor_snowflake_description":
    "Gunakan bridge Snowflake untuk membantu menghindari sensor.",
  "connection.cdn_relay": "Relay CDN",
  "connection.cdn_relay_description":
    "Permintaan melewati relay yang dijalankan Aster di Cloudflare sebelum mencapai server Aster. Bagi jaringan Anda, lalu lintas ini terlihat seperti lalu lintas CDN biasa, sehingga dapat membantu di jaringan yang memblokir Aster. Aster tetap dapat melihat alamat IP Anda. Untuk menyembunyikannya dari Aster, gunakan Tor.",
  "connection.tor_warning":
    "Semua lalu lintas akan dialihkan melalui jaringan Tor. Koneksi mungkin menjadi lebih lambat.",
  "connection.status_connected": "Terhubung",
  "connection.status_connecting": "Menghubungkan...",
  "connection.status_error":
    "Koneksi terputus. Mencoba kembali secara otomatis.",
  "connection.status_disconnected": "Terputus",
  "connection.tor_unavailable_fallback":
    "Tor tidak tersedia di Aster Mail, sehingga koneksi Anda sekarang langsung ke Aster. Untuk menggunakan Tor, buka Aster Mail melalui Tor Browser.",
  "connection.relay_unavailable_fallback":
    "Relay CDN tidak tersedia di alamat ini, sehingga koneksi Anda sekarang langsung ke Aster.",
  "connection.tor_blocked":
    "Tor dinonaktifkan, jadi Aster memblokir permintaan ini agar lalu lintas Anda tidak bocor. Aktifkan Tor untuk mengizinkannya.",
  "connection.tor_blocked_connecting":
    "Tor masih menghubungkan, jadi Aster memblokir permintaan ini agar lalu lintas Anda tidak bocor. Tunggu hingga Tor terhubung, lalu coba lagi.",
  ghost_alias_expires_in: "Kedaluwarsa dalam {{ days }} hari",
  ghost_alias_extend: "Perpanjang",
  ghost_alias_expire_now: "Akhiri sekarang",
  ghost_alias_max_extension_toast:
    "Alias Ghost ini sudah mencapai masa aktif maksimum 90 hari dan tidak dapat diperpanjang lagi.",
  ghost_alias_expire_confirm_title: "Akhiri masa aktif alias Ghost ini?",
  ghost_alias_expire_confirm_message_named:
    "Anda tidak dapat memulihkan {{address}} setelah masa aktifnya berakhir. Masa tenggangnya berlaku hingga {{date}}.",
  delete_aliases_confirmation_count:
    "Hapus {{count}} alias? Tindakan ini tidak dapat dibatalkan.",
  delete_alias_confirmation_named:
    "Hapus {{address}}? Tindakan ini tidak dapat dibatalkan.",
  delete_address_confirmation_named:
    "Hapus {{address}}? Tindakan ini tidak dapat dibatalkan.",
  alias_directory_delete_title: "Hapus direktori",
  alias_directory_delete_message:
    "Hapus direktori {{address}}? Email ke alamat baru dengan pola ini tidak akan masuk lagi. Alias yang sudah dibuat oleh direktori ini tetap berfungsi.",
  ghost_alias_expire_confirm_message:
    "Anda tidak dapat memulihkan alias ini setelah masa aktifnya berakhir. Masa tenggangnya berlaku hingga {{date}}.",
  ghost_alias_expired_grace: "Kedaluwarsa (masa tenggang)",
  ghost_alias_grace_until: "Masa tenggang hingga {{ date }}",
  recently_deleted_aliases_title: "Baru dihapus",
  recently_deleted_aliases_description:
    "Pulihkan alias yang Anda hapus. Alias yang dihapus disimpan untuk waktu terbatas.",
  recently_deleted_aliases_empty: "Tidak ada alias yang baru dihapus",
  alias_deleted_at: "Dihapus {{ date }}",
  restore_alias_action: "Pulihkan",
  alias_restored: "Alias dipulihkan",
  failed_restore_alias: "Alias ini tidak dapat dipulihkan. Coba lagi.",
  recently_deleted_empty_trash: "Kosongkan Sampah",
  delete_alias_permanently_action: "Hapus permanen",
  purge_alias_confirm_title: "Hapus alias secara permanen?",
  purge_alias_confirm_message:
    "Hapus {{ address }} secara permanen? Tindakan ini tidak dapat dibatalkan. Alamat tersebut tetap dicadangkan untuk akun Anda, sehingga tidak dapat diklaim oleh orang lain.",
  alias_purged: "Alias dihapus secara permanen",
  failed_purge_alias: "Alias ini tidak dapat dihapus. Coba lagi.",
  empty_trash_confirm_title: "Kosongkan daftar Baru Dihapus?",
  empty_trash_confirm_message:
    "Hapus secara permanen semua {{ count }} alias dalam daftar Baru Dihapus? Tindakan ini tidak dapat dibatalkan. Alamat-alamat tersebut tetap dicadangkan untuk akun Anda, sehingga tidak dapat diklaim oleh orang lain.",
  empty_trash_confirm_message_one:
    "Hapus secara permanen {{ count }} alias dalam daftar Baru Dihapus? Tindakan ini tidak dapat dibatalkan. Alamat tersebut tetap dicadangkan untuk akun Anda, sehingga tidak dapat diklaim oleh orang lain.",
  trash_emptied: "Daftar Baru Dihapus dikosongkan",
  failed_empty_trash: "Daftar Baru Dihapus tidak dapat dikosongkan. Coba lagi.",
  recently_deleted_directories_title: "Baru dihapus",
  recently_deleted_directories_description:
    "Pulihkan direktori yang Anda hapus. Direktori yang dihapus tidak lagi menerima email baru sampai dipulihkan.",
  directory_restored: "Direktori dipulihkan",
  failed_restore_directory: "Direktori ini tidak dapat dipulihkan. Coba lagi.",
  purge_directory_confirm_title: "Hapus direktori secara permanen?",
  purge_directory_confirm_message:
    "Hapus {{ key }}@{{ domain }} secara permanen? Tindakan ini tidak dapat dibatalkan. Direktori tersebut tetap dicadangkan untuk akun Anda, sehingga tidak dapat diklaim oleh orang lain.",
  directory_purged: "Direktori dihapus secara permanen",
  failed_purge_directory: "Direktori ini tidak dapat dihapus. Coba lagi.",
  empty_directory_trash_confirm_message:
    "Hapus secara permanen semua {{ count }} direktori dalam daftar Baru Dihapus? Tindakan ini tidak dapat dibatalkan. Direktori tersebut tetap dicadangkan untuk akun Anda, sehingga tidak dapat diklaim oleh orang lain.",
  empty_directory_trash_confirm_message_one:
    "Hapus secara permanen {{ count }} direktori dalam daftar Baru Dihapus? Tindakan ini tidak dapat dibatalkan. Direktori tersebut tetap dicadangkan untuk akun Anda, sehingga tidak dapat diklaim oleh orang lain.",
  alias_stats_title: "Statistik",
  alias_stats_description: "Jumlah email yang ditangani alias ini.",
  alias_stats_received: "{{ count }} diterima",
  alias_stats_forwarded: "{{ count }} diteruskan",
  alias_stats_blocked: "{{ count }} diblokir",
  alias_stats_replied: "{{ count }} dibalas",
  alias_stats_created: "Dibuat {{ date }}",
  alias_generate_random: "Buat alias acak",
  alias_pin: "Sematkan alias",
  alias_unpin: "Lepas sematan alias",
  alias_pinned_toast: "Alias disematkan",
  alias_unpinned_toast: "Sematan alias dilepas",
  alias_advanced: "Lanjutan",
  alias_advanced_hide: "Sembunyikan opsi lanjutan",
  alias_advanced_show: "Pengaturan lanjutan",
  alias_details_title: "Detail",
  alias_display_name_label: "Nama tampilan",
  alias_note_label: "Catatan",
  alias_details_description:
    "Beri nama alias ini dan catat tempat Anda menggunakannya.",
  alias_display_name_desc:
    "Ditampilkan sebagai nama pengirim saat Anda menulis email dari alias ini.",
  alias_note_desc: "Pengingat pribadi tentang kegunaan alias ini.",
  alias_websites_desc: "Situs tempat Anda mendaftar menggunakan alias ini.",
  alias_watch_label: "Peringatkan saya tentang pengirim tak terduga",
  alias_watch_desc:
    "Menampilkan catatan saat pengirim tidak cocok dengan situs web di atas. Paling cocok untuk alias yang hanya Anda gunakan di beberapa situs.",
  alias_usage_used_of: "{{ used }} dari {{ max }} alias digunakan",
  alias_usage_unlock: "Dapatkan alias tanpa batas",
  alias_usage_nudge:
    "Paket berbayar mencakup alias tanpa batas, domain khusus, aturan alias, dan penyematan pengirim.",
  alias_field_display_name_label: "Nama tampilan",
  alias_field_note_label: "Catatan",
  alias_field_websites_label: "Situs web",
  alias_sender_pinning_title: "Penyematan pengirim",
  alias_sender_pinning_info:
    "Pilih siapa yang dapat mengirim email ke alias ini. Jika dinonaktifkan, siapa pun dapat menghubungi Anda. Mode kunci ke pengirim pertama hanya menerima email dari orang yang pertama kali mengirim email ke alias ini, sehingga cocok untuk pendaftaran sekali pakai. Daftar izin hanya menerima email dari orang yang Anda tambahkan.",
  alias_sender_pinning_description:
    "Atur pengirim mana yang dapat menghubungi alias ini.",
  alias_sender_pin_mode_label: "Mode",
  alias_sender_pin_mode_off: "Nonaktif",
  alias_sender_pin_mode_off_hint: "Terima email dari siapa pun.",
  alias_sender_pin_mode_lock_first: "Kunci ke pengirim pertama",
  alias_sender_pin_mode_lock_first_hint:
    "Setelah pengirim pertama mengirim email ke alias ini, hanya pengirim tersebut yang diterima.",
  alias_sender_pin_mode_allowlist: "Daftar izin",
  alias_sender_pin_mode_allowlist_hint:
    "Hanya pengirim yang Anda tambahkan di bawah ini yang diterima.",
  alias_sender_add: "Tambahkan pengirim",
  alias_sender_add_from_contacts: "Tambahkan dari kontak",
  alias_sender_pick_title: "Tambahkan pengirim dari kontak",
  alias_sender_pick_description:
    "Pilih siapa yang dapat mengirim email ke alamat ini. Setiap kontak yang Anda pilih akan ditambahkan ke daftar izin, dan dapat dihapus kapan saja.",
  alias_sender_pick_select_all: "Pilih semua",
  alias_sender_pick_selected: "{{count}} dipilih",
  alias_sender_pick_selected_one: "{{count}} dipilih",
  alias_sender_pick_already_added: "Sudah ditambahkan",
  alias_sender_pick_blocked: "Diblokir",
  alias_sender_pick_no_contacts_title: "Tidak ada kontak dengan alamat email",
  alias_sender_pick_no_contacts_description:
    "Kontak yang Anda simpan dengan alamat email akan muncul di sini.",
  alias_sender_pick_all_added: "Semua kontak Anda sudah ada dalam daftar ini.",
  alias_sender_pick_limit:
    "Anda dapat menambahkan hingga {{count}} pengirim sekaligus.",
  alias_sender_pick_submit: "Tambahkan pengirim",
  alias_sender_pick_submit_count: "Tambahkan {{count}} pengirim",
  alias_sender_pick_submit_count_one: "Tambahkan {{count}} pengirim",
  alias_sender_pick_added: "{{count}} pengirim ditambahkan",
  alias_sender_pick_added_one: "{{count}} pengirim ditambahkan",
  alias_sender_pick_partial:
    "{{added}} dari {{total}} pengirim ditambahkan. Sisanya masih dipilih, jadi Anda dapat mencoba lagi.",
  alias_sender_pick_address_count: "{{count}} alamat",
  alias_sender_pick_address_count_one: "{{count}} alamat",
  alias_sender_list_empty: "Belum ada pengirim yang disematkan.",
  alias_sender_unknown: "Pengirim yang disematkan",
  alias_sender_added: "Pengirim ditambahkan",
  alias_sender_removed: "Pengirim dihapus",
  alias_sender_add_failed: "Pengirim ini tidak dapat ditambahkan. Coba lagi.",
  alias_sender_invalid: "Masukkan alamat email yang valid.",
  alias_pin_mode_updated: "Penyematan pengirim diperbarui",
  alias_toggle_failed: "Alias tidak dapat diperbarui. Coba lagi.",
  alias_enabled_toast: "Alias diaktifkan",
  alias_disabled_toast: "Alias dinonaktifkan",
  alias_delete_failed: "Alias tidak dapat dihapus. Coba lagi.",
  domain_address_delete_failed: "Alamat tidak dapat dihapus. Coba lagi.",
  domain_delete_failed: "Domain tidak dapat dihapus. Coba lagi.",
  aliases_load_failed: "Alias Anda tidak dapat dimuat. Coba lagi.",
  alias_rules_title: "Aturan",
  alias_rules_info:
    "Aturan memproses email sebelum mencapai kotak masuk Anda. Berdasarkan pengirim atau subjek, aturan dapat memblokir pesan, memindahkannya ke Sampah, atau menerapkan label.",
  alias_rules_description:
    "Jalankan tindakan pada email masuk yang cocok dengan kondisi Anda.",
  alias_rules_empty: "Belum ada aturan.",
  alias_rule_add: "Tambahkan aturan",
  alias_rule_save: "Simpan aturan",
  alias_rule_added: "Aturan ditambahkan",
  alias_rule_removed: "Aturan dihapus",
  alias_rule_updated: "Aturan diperbarui",
  alias_rule_save_failed: "Aturan ini tidak dapat disimpan. Coba lagi.",
  alias_rule_when: "Jika",
  alias_rule_then: "Maka",
  alias_rule_add_condition: "Tambahkan kondisi",
  alias_rule_field_all: "Bidang apa pun",
  alias_rule_field_from: "Dari",
  alias_rule_field_to: "Kepada",
  alias_rule_field_subject: "Subjek",
  alias_rule_op_contains: "berisi",
  alias_rule_op_equals: "sama dengan",
  alias_rule_op_starts_with: "diawali dengan",
  alias_rule_op_ends_with: "diakhiri dengan",
  alias_rule_op_matches_regex: "cocok dengan regex",
  alias_rule_value_placeholder: "nilai",
  alias_rule_action_block: "Blokir",
  alias_rule_action_to_trash: "Pindahkan ke Sampah",
  alias_rule_action_label: "Terapkan label",
  alias_rule_action_banner: "Tampilkan banner",
  alias_rule_action_subject_mask: "Samarkan subjek",
  alias_rule_action_auto_reply: "Balasan otomatis",
  alias_rule_action_label_placeholder: "label",
  alias_rule_action_banner_placeholder: "teks banner",
  alias_rule_action_subject_mask_placeholder: "subjek pengganti",
  alias_rule_action_auto_reply_placeholder: "pesan balasan otomatis",
  alias_contacts_title: "Kontak terbalik",
  alias_contacts_info:
    "Untuk mengirim email kepada seseorang dari alias ini, tambahkan orang tersebut di sini. Mereka akan melihat alias Anda sebagai pengirim, sehingga alamat asli Anda tetap privat. Anda dapat memblokir kontak tertentu tanpa memengaruhi kontak lainnya.",
  alias_contacts_description:
    "Lacak pengirim di balik alias terbalik untuk setiap kontak dan blokir mereka satu per satu.",
  requires_plan: "Memerlukan paket {{plan}}",
  alias_domain_group_extra: "Domain tambahan",
  alias_feature_locked_view_plans: "Lihat paket",
  alias_feature_locked_upgrade_plan: "Tingkatkan paket",
  alias_feature_locked_upgrade_cta: "Tingkatkan",
  feature_requires_upgrade: "Fitur ini memerlukan paket yang lebih tinggi.",
  alias_rule_cancel: "Batal",
  alias_rule_close: "Tutup editor aturan",
  alias_rule_field_label: "Bidang",
  alias_rule_operator_label: "Kondisi",
  alias_rule_value_label: "Nilai",
  alias_rule_new_title: "Aturan baru",
  alias_rule_edit_title: "Edit aturan",
  alias_rule_save_changes: "Simpan perubahan",
  alias_rule_needs_condition: "Tambahkan setidaknya satu kondisi.",
  alias_rule_match_all_emails: "Cocokkan semua email",
  external_accounts_tab: "Akun eksternal",
  blocked_tab: "Diblokir",
  allowlist_tab: "Daftar izin",
  auto_forward_tab_label: "Penerusan otomatis",
  vacation_reply_tab_label: "Balasan saat liburan",
  per_two_years: "/2 thn",
  browser_on_os: "{{ browser }} di {{ os }}",
  n_skipped: "{{ count }} dilewati",
  sync_5_min: "5 menit",
  sync_15_min: "15 menit",
  sync_30_min: "30 menit",
  sync_1_hour: "1 jam",
  sync_2_hours: "2 jam",
  sync_6_hours: "6 jam",
  n_minutes: "{{ count }} menit",
  email_label: "Email:",
  time_format_12h: "12 jam (1:30 PM)",
  time_format_24h: "24 jam (13:30)",
  vacation_n_replies_sent: "{{count}} balasan terkirim",
  vacation_one_reply_sent: "1 balasan terkirim",
  status_active: "Aktif",
  status_verifying: "Memverifikasi",
  status_dns_pending: "Menunggu DNS",
  status_suspended: "Ditangguhkan",
  key_source_wkd: "Direktori kunci web",
  key_source_keyserver: "Server kunci publik",
  key_source_cached: "Tersimpan di cache",
  key_source_unknown: "Tidak diketahui",
  invoice_status_paid: "Dibayar",
  invoice_status_failed: "Gagal",
  invoice_status_open: "Terbuka",
  invoice_status_pending: "Menunggu",
  invoice_status_draft: "Draf",
  invoice_status_void: "Dibatalkan",
  invoice_status_uncollectible: "Tidak dapat ditagih",
  invoice_status_refunded: "Dana dikembalikan",
  invoice_status_reversed: "Dibalikkan",
  invoice_status_disputed: "Disengketakan",
  invoice_status_voided: "Dibatalkan",
  import_status_completed: "Selesai",
  import_status_failed: "Gagal",
  import_status_processing: "Sedang diproses",
  alias_rule_needs_action: "Pilih setidaknya satu tindakan.",
  import_status_pending: "Menunggu",
  import_status_cancelled: "Dibatalkan",
  import_delete_confirm_title: "Hapus impor ini?",
  import_delete_confirm_description:
    "Ini akan menghapus semua email yang diimpor oleh tugas ini. Anda dapat mengimpornya lagi nanti, dan tidak ada email yang akan dilewati. Tindakan ini tidak dapat dibatalkan.",
  navigation_panel: "Panel navigasi",
  sidebar_width: "Lebar bilah samping",
  sidebar_width_description: "Sesuaikan lebar bilah navigasi samping.",
  import_folder_prep_status: "Menyiapkan folder... ({{ done }}/{{ total }})",
  export: "Ekspor",
  export_title: "Ekspor email",
  export_description:
    "Unduh kotak surat Anda sebagai file MBOX standar atau folder berisi file .EML terpisah.",
  export_start_button: "Mulai ekspor",
  export_step_reauth_title: "Konfirmasi kata sandi Anda",
  export_reauth_prompt: "Untuk mengekspor data, masukkan kata sandi akun Anda.",
  export_reauth_submit: "Otorisasi",
  export_reauth_failed: "Kata sandi salah. Coba lagi.",
  export_step_verify_title: "Verifikasi identitas Anda",
  export_verify_description:
    "Untuk menyiapkan ekspor, konfirmasi kata sandi akun Anda.",
  export_verify_submit: "Verifikasi",
  export_security_section_title: "Verifikasi diperlukan",
  export_security_password_row_title: "Kata sandi akun dan 2FA",
  export_security_password_row_body:
    "Sebelum setiap ekspor, Anda harus mengonfirmasi kata sandi dan, jika 2FA aktif, kode autentikator.",
  export_security_vault_row_title: "Pemeriksaan kata sandi di perangkat ini",
  export_security_vault_row_body:
    "Aster Mail memeriksa kata sandi Anda di perangkat ini sebelum mendekripsi email untuk diekspor.",
  export_security_vault_row_help:
    "Pemeriksaan ini hanya dilakukan di perangkat ini. Pemeriksaan menggunakan kata sandi yang sama dengan yang Anda gunakan untuk masuk, yang juga membuka kunci enkripsi di perangkat ini.",
  export_security_required_badge: "Wajib",
  export_security_password_required_tip:
    "Langkah ini tidak dapat dilewati. Setiap ekspor meminta kata sandi Anda, serta kode autentikator jika 2FA aktif.",
  export_security_vault_required_tip:
    "Pemeriksaan ini tidak dapat dilewati. Ekspor tetap terkunci sampai kata sandi Anda cocok di perangkat ini.",
  domain_empty_address_prefix: "anda",
  plan_features_see_other_plans: "Lihat fitur paket lain",
  alias_export_confirm_description: "Periksa data yang akan Anda unduh.",
  alias_export_source_domain_addresses: "Alamat domain khusus",
  alias_export_source_count: "{{count}} entri",
  alias_export_source_count_one: "{{count}} entri",
  alias_export_choose_columns: "Pilih kolom ({{count}} dipilih)",
  alias_export_hide_columns: "Sembunyikan kolom",
  alias_export_include_label: "Sertakan",
  alias_export_columns_button: "Kolom",
  alias_export_format_label: "Format file",
  alias_export_column_address: "Alamat",
  alias_export_column_display_name: "Nama tampilan",
  alias_export_column_note: "Catatan",
  alias_export_column_websites: "Situs web",
  alias_export_column_enabled: "Aktif",
  alias_export_column_created_at: "Dibuat",
  alias_export_column_directory: "Direktori",
  alias_export_column_domain: "Domain",
  alias_export_column_auto_create: "Buat otomatis",
  alias_export_column_color: "Warna",
  alias_export_column_expires_at: "Kedaluwarsa",
  alias_export_warning_title: "File ini tidak dienkripsi",
  alias_export_warning_body:
    "Siapa pun yang membukanya dapat membaca semua alias, catatan, dan situs web di dalamnya. Simpan file ini di pengelola kata sandi atau drive terenkripsi.",
  alias_export_summary: "{{count}} entri dalam {{files}}.",
  alias_export_download: "Unduh",
  alias_export_incomplete:
    "Hanya {{loaded}} dari {{total}} alias yang selesai dimuat. Muat ulang alias Anda lalu coba lagi agar cadangan lengkap.",
  alias_export_undecryptable:
    "{{count}} alias tidak dapat didekripsi dan tidak disertakan.",
  alias_export_undecryptable_one:
    "{{count}} alias tidak dapat didekripsi dan tidak disertakan.",
  alias_export_undecryptable_ghost:
    "{{count}} alias Ghost tidak dapat didekripsi dan tidak disertakan.",
  alias_export_undecryptable_ghost_one:
    "{{count}} alias Ghost tidak dapat didekripsi dan tidak disertakan.",
  alias_export_load_failed: "Direktori atau alias Ghost tidak dapat dimuat.",
  alias_export_failed:
    "Alias Anda tidak dapat diekspor. Tidak ada file yang diunduh.",
  alias_import_csv: "Impor alias",
  alias_import_progress: "Mengimpor {{current}} dari {{total}}...",
  alias_import_done: "Berhasil mengimpor {{count}} alias.",
  alias_import_done_one: "Berhasil mengimpor {{count}} alias.",
  alias_import_skipped: "{{skipped}} dilewati (domain tidak didukung).",
  alias_import_title: "Impor alias",
  alias_import_drop_hint:
    "Letakkan file CSV, daftar teks biasa, atau ekspor JSON di sini, atau pilih file.",
  alias_import_choose_file: "Pilih file",
  alias_import_preview_title: "Pratinjau",
  alias_import_will_import: "Akan diimpor",
  alias_import_already_exists: "Sudah ada",
  alias_import_unsupported_domain: "Domain tidak didukung",
  alias_import_skip_existing: "Lewati yang sudah ada",
  alias_import_update_existing: "Aktifkan kembali jika dinonaktifkan",
  alias_import_confirm: "Impor {{count}} alias",
  alias_import_confirm_one: "Impor {{count}} alias",
  alias_import_summary_created: "{{count}} diimpor",
  alias_import_summary_re_enabled: "{{count}} diaktifkan kembali",
  alias_import_summary_skipped: "{{count}} sudah ada",
  alias_import_summary_invalid: "{{count}} tidak valid",
  alias_import_summary_unselected: "{{count}} tidak dipilih",
  alias_import_summary_failed: "{{count}} gagal",
  alias_import_failed_hint:
    "Alamat tidak dapat diimpor jika sudah digunakan, termasuk di akun Aster Mail lain, pernah digunakan sebelumnya, atau jika Anda telah mencapai batas alias pada paket.",
  alias_import_error_no_aliases:
    "Tidak ada alias yang dapat diimpor dalam file ini.",
  alias_import_protonpass_encrypted_error:
    "Ekspor Proton Pass ini dienkripsi. Gunakan 'Export without encryption' di Proton Pass, lalu impor kembali.",
  alias_import_target_domain: "Impor ke",
  alias_import_invalid: "Tidak valid",
  alias_import_col_address: "Alamat",
  alias_import_col_status: "Status",
  alias_pref_section: "Preferensi",
  alias_pref_default_domain: "Domain bawaan",
  alias_pref_default_domain_desc:
    "Domain yang digunakan saat membuat alias baru.",
  alias_pref_sender_format: "Format tampilan pengirim",
  alias_pref_sender_format_desc:
    "Cara nama pengirim ditampilkan saat email diteruskan ke alias Anda.",
  alias_pref_sender_via: "Nama melalui email",
  alias_pref_sender_at: "Nama - email di domain",
  alias_pref_readable_reverse: "Sertakan pengirim dalam alias terbalik",
  alias_pref_readable_reverse_desc:
    "Alias terbalik baru akan menggunakan alamat pengirim sehingga Anda dapat mengetahui siapa yang mengirim email dengan mudah.",
  alias_pref_always_expand: "Selalu tampilkan detail alias",
  alias_pref_always_expand_desc:
    "Tampilkan panel pengaturan alias lengkap secara default, bukan menyembunyikannya di balik ikon roda gigi.",
  alias_pref_unsubscribe_action: "Tindakan tombol berhenti berlangganan",
  alias_pref_unsubscribe_action_desc:
    "Apa yang terjadi saat Anda mengeklik tombol berhenti berlangganan pada email yang diteruskan.",
  alias_pref_unsubscribe_preserve: "Gunakan kebijakan asli",
  alias_pref_unsubscribe_disable_alias: "Nonaktifkan alias",
  alias_pref_unsubscribe_block_contact: "Blokir pengirim",
  alias_pref_disabled_response: "Tanggapan untuk email yang diblokir",
  alias_pref_disabled_response_desc:
    "Apa yang terjadi saat pengirim yang diblokir mengirim email kepada Anda, atau saat seseorang mengirim email ke alias atau alamat yang dinonaktifkan.",
  alias_pref_disabled_ignore: "Abaikan tanpa memberi tahu",
  alias_pref_disabled_reject: "Tolak (kirim pesan pantulan)",
  alias_pref_delete_action: "Saat menghapus alias",
  alias_pref_delete_action_desc:
    "Pilih apakah alias yang dihapus dipindahkan ke Sampah (dapat dipulihkan selama 30 hari) atau langsung dihapus.",
  alias_pref_sender_format_info:
    "Cara nama pengirim ditampilkan dalam email yang diteruskan.",
  alias_pref_readable_reverse_info:
    "Jika diaktifkan, alamat alias terbalik menyertakan alamat email pengirim sehingga Anda dapat langsung mengetahui siapa yang mengirim email.",
  alias_pref_always_expand_info:
    "Tampilkan panel pengaturan lengkap untuk setiap alias secara otomatis, bukan menyembunyikannya di balik ikon roda gigi.",
  alias_pref_unsubscribe_action_info:
    "Apa yang terjadi saat Anda mengeklik tombol berhenti berlangganan dalam email yang diteruskan.",
  alias_pref_disabled_response_info:
    "Jika Anda memilih untuk mengabaikannya, pengirim tidak akan menerima pemberitahuan apa pun. Email dari pengirim yang diblokir mengikuti pengaturan pemblokiran Anda, misalnya dipindahkan ke Spam, sedangkan email ke alias atau alamat yang dinonaktifkan akan dibuang. Jika Anda memilih untuk menolaknya, email ditolak dan pengirim diberi tahu bahwa email tidak terkirim.",
  alias_pref_delete_action_info:
    "Pindahkan ke Sampah membuat alias yang dihapus dapat dipulihkan selama 30 hari. Hapus langsung akan menghapusnya secara permanen.",
  alias_pref_delete_trash: "Pindahkan ke Sampah",
  alias_pref_delete_immediate: "Hapus langsung",
  alias_activity_title: "Aktivitas (14 hari terakhir)",
  alias_activity_received: "{{count}} diterima",
  alias_activity_forwarded: "{{count}} diteruskan",
  alias_activity_blocked: "{{count}} diblokir",
  gmail_sync_step_1:
    "Aktifkan verifikasi dua langkah untuk akun Anda jika belum aktif.",
  gmail_sync_step_2: "Buat kata sandi aplikasi lalu salin.",
  gmail_sync_step_3:
    "Di pengaturan kotak surat, pilih Show in IMAP untuk All Mail, Sent Mail, dan label Anda, lalu atur Folder size limits ke Do not limit.",
  gmail_sync_step_4:
    "Masukkan alamat email Anda dan tempel kata sandi aplikasi ke Aster.",
  gmail_sync_title: "Buat kata sandi aplikasi",
  gmail_wizard_app_password_error_body:
    "Kata sandi akun biasa Anda tidak dapat digunakan di sini. Aktifkan verifikasi dua langkah, buat kata sandi aplikasi, lalu tempelkan kata sandi tersebut di atas.",
  gmail_wizard_app_password_error_title: "Kata sandi tersebut tidak diterima",
  gmail_wizard_connect: "Hubungkan kotak surat",
  gmail_wizard_password_label: "Kata sandi aplikasi",
  gmail_wizard_progress: "Langkah {{current}} dari {{total}}",
  gmail_wizard_reveal_password: "Tampilkan kata sandi aplikasi",
  gmail_wizard_step_1_action: "Buka halaman verifikasi dua langkah",
  gmail_wizard_step_1_body:
    "Akun Anda memerlukan verifikasi dua langkah sebelum dapat membuat kata sandi aplikasi. Jika fitur ini sudah aktif, lanjutkan ke langkah berikutnya.",
  gmail_wizard_step_1_title: "Aktifkan verifikasi dua langkah",
  gmail_wizard_step_2_body:
    "Di halaman App passwords, masukkan nama seperti Aster lalu klik Create. Salin kata sandi 16 karakter yang muncul karena kata sandi itu hanya ditampilkan sekali.",
  gmail_wizard_step_2_title: "Buat kata sandi aplikasi",
  gmail_wizard_step_3_body:
    "Pengaturan kotak surat menentukan email mana yang dapat diimpor Aster. Pada tab Labels, pilih Show in IMAP untuk All Mail, Sent Mail, dan setiap label Anda. Pada tab Forwarding and POP/IMAP, atur Folder size limits ke Do not limit, lalu klik Save Changes.",
  gmail_wizard_step_3_title: "Sediakan semua email Anda",
  gmail_wizard_step_4_body:
    "Gunakan alamat akun yang Anda gunakan untuk membuat kata sandi aplikasi.",
  gmail_wizard_step_3_labels_action: "Buka pengaturan label",
  gmail_wizard_step_3_imap_action: "Buka pengaturan IMAP",
  gmail_wizard_step_5_title: "Tempel kata sandi aplikasi",
  gmail_wizard_step_5_body:
    "Tempel kata sandi aplikasi di bawah ini, dengan atau tanpa spasi. Aster menyimpannya dalam keadaan terenkripsi dan hanya menggunakannya untuk menyinkronkan kotak surat ini.",
  gmail_wizard_import_note:
    "Aster mengimpor semua email Anda, termasuk email yang diarsipkan, email terkirim, dan label. Kotak surat yang besar dapat memerlukan waktu beberapa hari, dan Anda tetap dapat menggunakan Aster selama proses impor berlangsung.",
  gmail_wizard_step_4_title: "Masukkan alamat email Anda",
  gmail_wizard_title: "Hubungkan kotak surat Anda",
  last_sync_tooltip: "Terakhir kali akun ini disinkronkan",
  not_synced_tooltip: "Akun ini belum disinkronkan.",
  offer_modal_action: "Klaim penawaran ini",
  offer_modal_badge: "Diskon {{percent}}%",
  offer_modal_dismiss: "Nanti saja",
  new_domain_title: "Selamat datang di aster.me",
  new_domain_intro:
    "aster.me adalah domain utama baru Aster Mail. Anda dapat masuk di mail.aster.me atau app.astermail.org dan melihat kotak surat yang sama.",
  new_domain_keep_title: "Alamat Anda tetap berfungsi",
  new_domain_keep_body:
    "Tidak ada yang berubah untuk {{address}}. Anda dapat terus menggunakannya untuk mengirim dan menerima email, tanpa perlu memberi tahu kontak atau memperbarui akun.",
  new_domain_move_title: "Pindah ke aster.me gratis",
  new_domain_move_body:
    "Nama Anda disimpan untuk Anda. Anda dapat mengubah alamat utama menjadi {{address}} satu kali, di paket apa pun, dan tetap memiliki alamat lama.",
  new_domain_move_body_any:
    "Anda dapat mengubah alamat utama menjadi nama yang tersedia di aster.me satu kali, di paket apa pun, dan tetap memiliki alamat lama.",
  new_domain_move_action: "Ubah alamat Anda",
  new_domain_cx_title: "aster.cx tetap milik Anda",
  new_domain_cx_body:
    "Akun Anda tetap dapat menggunakan aster.cx sepenuhnya. Untuk akun baru, alias aster.cx memerlukan paket berbayar.",
  new_domain_terms_title: "Ketentuan Layanan yang diperbarui",
  new_domain_terms_body:
    "Kami memperbarui Ketentuan Layanan bersamaan dengan situs web baru kami. Ketentuan yang diperbarui mencakup semua produk dan domain Aster, termasuk aster.me.",
  new_domain_terms_action: "Baca ketentuan",
  new_domain_support_title: "Dukung perpindahan ini",
  new_domain_support_body:
    "Aster menginvestasikan {{amount}} untuk domain ini. Jika Anda ingin mendukung Aster, pilih paket berbayar.",
  new_domain_support_paid:
    "Aster menginvestasikan {{amount}} untuk domain ini. Paket berbayar Anda mendukung pekerjaan ini. Terima kasih.",
  offer_modal_fine_print:
    "Kode {{code}} berlaku saat pembayaran. Hanya dapat digunakan sekali per akun.",
  offer_modal_first_year_note:
    "Ditagih setiap tahun. Anda membayar {{first}} untuk tahun pertama. Setelah diskon berakhir, paket Anda diperpanjang dengan harga {{price}} per tahun sampai Anda membatalkannya.",
  offer_modal_price_note: "Diskon diterapkan saat pembayaran.",
  offer_modal_subtitle: "Beralih ke {{plan}} dengan harga lebih rendah.",
  offer_modal_title: "Hemat {{percent}}% untuk paket Anda",
  offer_upgrade_description: "Pilih paket untuk menggunakan diskon Anda.",
  offer_upgrade_title: "Penawaran Anda masih tersedia",
  plan_cat_advanced_aliases: "Alias lanjutan",
  plan_cat_contacts: "Kontak",
  plan_cat_general: "Umum",
  plan_cat_mail: "Email",
  plan_cat_security: "Keamanan",
  plan_cat_subscriptions: "Langganan",
  plan_cat_support: "Dukungan",
  plan_f_alias_bulk: "Tindakan alias massal",
  plan_f_alias_csv: "Ekspor alias ke CSV",
  plan_f_alias_import: "Impor alias",
  plan_f_alias_no_cooldown: "Tanpa masa tunggu alias",
  plan_f_alias_pin: "Alias yang disematkan",
  plan_f_allowlist: "Daftar izin pengirim",
  plan_f_biometric: "Buka kunci dengan biometrik",
  plan_f_blocked_senders: "Pengirim yang diblokir",
  plan_f_contact_import: "Impor kontak",
  plan_f_contact_sync: "Sinkronisasi kontak (CardDAV)",
  plan_f_contacts: "Kontak terenkripsi",
  plan_f_cross_platform: "Aplikasi web, desktop, Android, dan iOS",
  plan_f_custom_categories: "Kategori kotak masuk khusus",
  plan_f_email_export: "Ekspor email",
  plan_f_email_import: "Impor email",
  plan_f_expiration: "Email dengan masa kedaluwarsa",
  plan_f_folder_auto_clean: "Pembersihan folder otomatis",
  plan_f_folders: "Folder dan label",
  plan_f_sort_folders: "Urutkan folder A–Z",
  plan_f_key_management: "Pengelolaan kunci",
  plan_f_link_warnings: "Peringatan tautan mencurigakan",
  plan_f_one_click_unsub: "Berhenti berlangganan sekali klik",
  plan_f_password_emails: "Email yang dilindungi kata sandi",
  plan_f_pgp: "Enkripsi PGP",
  plan_f_phishing: "Perlindungan phishing",
  plan_f_quick_alias_reply: "Balasan cepat dengan alias",
  plan_f_scheduled_send: "Pengiriman terjadwal",
  plan_f_snooze: "Tunda email",
  plan_f_sub_categories: "Kategori langganan",
  plan_f_sub_scanner: "Pemindai langganan",
  plan_f_vanguard_app_lock: "Kunci aplikasi",
  plan_f_vanguard_lockdown_mode: "Mode Lockdown",
  plan_f_wkd: "Direktori kunci web",
  plan_tip_alias_bulk:
    "Aktifkan, nonaktifkan, atau hapus banyak alias sekaligus.",
  plan_tip_alias_csv:
    "Ekspor semua alias beserta aturan dan statusnya sebagai file CSV.",
  plan_tip_alias_import:
    "Pindahkan alias dari penyedia lain dalam satu langkah.",
  plan_tip_alias_no_cooldown:
    "Buat alias berturut-turut tanpa harus menunggu di antaranya.",
  plan_tip_alias_pin:
    "Sematkan alias yang paling sering Anda gunakan di bagian atas daftar.",
  plan_tip_alias_transfer: "Pindahkan alias ke akun Aster lain milik Anda.",
  plan_tip_allowlist:
    "Izinkan pengirim tertentu meskipun filter biasanya akan memblokirnya.",
  plan_tip_contact_sync:
    "Sinkronkan kontak ke Kontak di macOS dan iOS, DAVx5 di Android, atau klien CardDAV apa pun. Memerlukan aplikasi pendamping Aster Bridge di perangkat Anda.",
  plan_tip_custom_categories:
    "Buat tab kotak masuk sendiri dan tentukan pesan yang masuk ke setiap tab.",
  plan_tip_email_export:
    "Unduh email Anda sebagai arsip standar yang dapat dibuka di mana saja.",
  plan_tip_email_import:
    "Impor email dari penyedia lain melalui IMAP dengan folder tetap utuh.",
  plan_tip_expiration:
    "Tentukan tanggal setelah itu email dihapus dari tampilan penerima.",
  plan_tip_extra_alias_domains:
    "Buat alias pada domain Aster tambahan, bukan hanya astermail.org.",
  plan_tip_extra_alias_domains_new_domain:
    "Buat alias pada domain Aster tambahan, bukan hanya aster.me dan astermail.org.",
  plan_tip_folder_auto_clean:
    "Hapus semua yang lebih lama dari batas usia yang Anda tetapkan, untuk setiap folder.",
  last_checked: "Terakhir diperiksa: {{time}}",
  alias_tab_domains: "Domain",
  alias_export_source_aliases: "Alias",
  alias_export_source_directories: "Direktori",
  alias_export_source_ghost: "Alias Ghost",
  plan_f_alias_transfer: "Pemindahan alias",
  encryption_pq_heading:
    "Perlindungan pascakuantum",
  encryption_pq_detail:
    "Jika kedua akun Aster memiliki kunci yang kompatibel, aplikasi menggabungkan kesepakatan kunci klasik dengan ML-KEM-768 dan menurunkan rahasia bersama menggunakan HKDF-SHA-256. Ini membantu melindungi pesan dari serangan kuantum di masa depan.",
  encryption_pq_compatibility:
    "OpenPGP standar tetap tersedia untuk penerima yang kompatibel di luar Aster. Perlindungan pascakuantum memerlukan kunci penerima yang kompatibel.",
  export_private_key_confirm:
    "Saya memahami risikonya dan akan menjaga kunci pribadi saya tetap aman.",
  ghost_aliases_send_explanation:
    "Buat alamat pengiriman sementara di Tulis untuk menjaga alamat utama Anda tetap pribadi.",
  ghost_aliases_receive_explanation:
    "Balasan dan percakapan berkelanjutan diperbolehkan. Untuk email yang hanya masuk, gunakan alias biasa.",
  ghost_aliases_policy_explanation:
    "Anda bertanggung jawab atas alias yang Anda buat. Aster dapat menyelidiki penyalahgunaan dan membatasi akun sesuai ketentuannya.",
  sending_blocks_primary_always_enabled:
    "Pengiriman selalu aktif untuk alamat utama Anda.",
} satisfies Partial<Translations["settings"]>;

export const id: Translations = {
  common: {
    ...common_id_additional,
    couldnt_load: "Gagal memuat.",
    try_again_action: "Coba lagi",
    merge_primary_label: "Utama",
    merge_make_primary: "Jadikan utama",
    merge_primary_description:
      "Kontak utama tetap menggunakan detailnya dan mendapatkan semua alamat email. Kontak lainnya dipindahkan ke Sampah.",
    delete_folder_account_password: "Kata sandi akun",
    delete_folder_step_up_hint:
      "Folder ini dilindungi kata sandi. Masukkan kata sandi akun Anda untuk menghapusnya.",
    delete_folder_totp_code: "Kode autentikasi dua faktor",
    delete_folder_purge_option: "Musnahkan email di dalamnya secara permanen",
    delete_folder_purge_warning:
      "Email yang dimusnahkan akan dihapus dari semua perangkat dan tidak dapat dipulihkan.",
    delete_folder_purge_acknowledge:
      "Saya memahami bahwa email ini tidak dapat dipulihkan.",
    delete_folder_purged_items:
      "Folder dihapus dan {count} pesan dimusnahkan secara permanen.",
    delete_folder_purged_items_one:
      "Folder dihapus dan {count} pesan dimusnahkan secara permanen.",
    delete_folder_deleted_no_purge:
      "Folder dihapus. Email di dalamnya tetap ada di akun Anda.",
    delete_folder_password_required: "Masukkan kata sandi akun Anda.",
    delete_folder_totp_required: "Masukkan kode autentikasi dua faktor Anda.",
    mail_key_upgrade_title: "Memperbarui email tersimpan Anda",
    mail_key_upgrade_running:
      "Aster Mail sedang mengenkripsi ulang pesan tersimpan Anda dengan kunci saat ini. Jangan tutup jendela ini hingga proses selesai.",
    mail_key_upgrade_progress: "{count} pesan diperiksa",
    mail_key_upgrade_progress_one: "{count} pesan diperiksa",
    mail_key_upgrade_failed:
      "Aster Mail tidak dapat menyelesaikan pembaruan pesan tersimpan Anda. Email Anda tidak berubah. Periksa koneksi, lalu coba lagi.",
    mail_key_upgrade_retry: "Coba lagi",
    mail_key_upgrade_done_title: "Beberapa pesan lama tidak dapat dibuka",
    mail_key_upgrade_skipped: "{count} pesan belum dapat diperbarui.",
    mail_key_upgrade_skipped_one: "{count} pesan belum dapat diperbarui.",
    mail_key_upgrade_unreadable:
      "Kunci Anda saat ini tidak dapat membuka {count} pesan lama. Email Anda yang lain berfungsi seperti biasa, dan tidak ada yang dihapus. Untuk membuka pesan-pesan ini, pulihkan data Anda dengan kode pemulihan, kata sandi sebelumnya, atau file kunci.",
    mail_key_upgrade_unreadable_one:
      "Kunci Anda saat ini tidak dapat membuka {count} pesan lama. Email Anda yang lain berfungsi seperti biasa, dan tidak ada yang dihapus. Untuk membuka pesan ini, pulihkan data Anda dengan kode pemulihan, kata sandi sebelumnya, atau file kunci.",
    mail_key_upgrade_unreadable_info_title: "Mengapa beberapa pesan terkunci",
    mail_key_upgrade_unreadable_info:
      "Aster Mail mengenkripsi email Anda dengan kunci milik akun Anda. Setelah perubahan kata sandi atau pemulihan akun, pesan lama mungkin masih memerlukan kunci sebelumnya. Saat Anda memulihkan data, kunci itu ditambahkan kembali. Jika Anda dapat membuka semua pesan, Anda dapat menutup jendela ini.",
    delete_folder_verification_failed:
      "Periksa kata sandi dan kode Anda, lalu coba lagi.",
    qr_code: "Kode QR",
    app_name: "Aster Mail",
    loading: "Memuat...",
    loading_stuck: "Proses ini memakan waktu lebih lama dari biasanya",
    boot_failed_title: "Aster Mail tidak dapat dimuat",
    boot_failed_text: "Periksa koneksi Anda, lalu coba lagi.",
    boot_clear_cache: "Hapus cache dan muat ulang",
    reload_page: "Muat ulang",
    press_enter: "Enter",
    press_enter_to_view_all: "Tekan Enter untuk melihat semua hasil",
    save: "Simpan",
    cancel: "Batal",
    delete: "Hapus",
    edit: "Edit",
    create: "Buat",
    search: "Cari",
    close: "Tutup",
    confirm: "Konfirmasi",
    contact_support: "Hubungi dukungan",
    back: "Kembali",
    next: "Berikutnya",
    previous: "Sebelumnya",
    done: "Selesai",
    yes: "Ya",
    no: "Tidak",
    ok: "Oke",
    stop: "Hentikan",
    retry: "Coba lagi",
    learn_more: "Pelajari selengkapnya",
    refresh: "Segarkan",
    copy: "Salin",
    copied: "Disalin",
    inactive: "Tidak aktif",
    download: "Unduh",
    upload: "Unggah",
    unsupported_image_type:
      "Jenis file ini tidak didukung. Simpan gambar sebagai PNG, JPEG, WebP, atau GIF, lalu coba lagi.",
    csv_too_large:
      "File CSV ini berisi lebih dari 10.000 baris. Untuk mengimpor semuanya, pisahkan menjadi beberapa file yang lebih kecil, lalu impor satu per satu.",
    export: "Ekspor",
    import: "Impor",
    select_all: "Pilih semua",
    deselect_all: "Batalkan pilihan semua",
    no_results: "Tidak ada hasil",
    show_more: "Tampilkan lebih banyak",
    show_less: "Tampilkan lebih sedikit",
    contacts: "Kontak",
    send_feedback_to_aster: "Kirim masukan ke Aster",
    folders: "Folder",
    add_to_folders: "Tambahkan ke folder",
    more: "Lainnya",
    less: "Lebih sedikit",
    mail: "Email",
    labels: "Label",
    no_folders_yet: "Belum ada folder",
    no_labels_yet: "Belum ada label",
    label_unable_to_decrypt: "Tidak dapat didekripsi",
    aliases: "Alias",
    no_aliases_yet: "Belum ada alias",
    storage_used: "Penyimpanan terpakai",
    storage_under_one_percent: "<1%",
    buy_more_storage: "Beli ruang penyimpanan tambahan",
    upgrade: "Tingkatkan paket",
    upgrade_tooltip:
      "Dapatkan lebih banyak ruang penyimpanan, alias, dan domain khusus",
    help: "Bantuan",
    removing: "Menghapus...",
    of: "dari",
    page: "Halaman",
    aster_mail: "Aster Mail",
    aster_apps: "Aplikasi Aster",
    app_name_mail: "Email",
    app_name_calendar: "Kalender",
    app_current_tip: "{{app}} (Saat ini)",
    app_description_mail: "Email terenkripsi ujung ke ujung",
    app_description_calendar: "Kalender terenkripsi ujung ke ujung",
    app_description_domains: "Buy and manage your domains",
    aster_account: "Akun Aster saya",
    signs_in_as: "Alamat Aster: {{email}}",
    workspace_title: "Ruang kerja {{name}} | Aster Mail",
    create_folder: "Buat folder",
    create_label: "Buat label",
    more_folders: "{{count}} folder lainnya",
    more_labels: "{{count}} label lainnya",
    more_aliases: "{{count}} alias lainnya",
    profile: "Profil",
    sending_in_seconds: "Mengirim dalam {{seconds}} detik...",
    sending_in_one_second: "Mengirim dalam 1 detik...",
    message_will_be_sent_shortly: "Pesan Anda akan segera dikirim",
    saved: "Tersimpan",
    settings_not_saved: "Belum tersimpan",
    saving: "Menyimpan...",
    save_failed:
      "Perubahan Anda tidak tersimpan. Periksa koneksi dan coba lagi. Versi sebelumnya masih tersedia.",
    searching: "Mencari...",
    update: "Perbarui",
    add: "Tambahkan",
    block: "Blokir",
    resend: "Kirim ulang",
    verified: "Terverifikasi",
    not_verified: "Belum terverifikasi",
    reset_all_settings: "Atur ulang semua pengaturan",
    restore_defaults_description:
      "Kembalikan semua preferensi ke nilai default",
    reset_confirm_message:
      "Atur ulang semua pengaturan? Tindakan ini akan mengembalikan semua preferensi Anda ke nilai default.",
    all_settings_reset: "Semua pengaturan dikembalikan ke nilai default",
    delete_account: "Hapus akun",
    erase_all_data: "Hapus semua konten dan data Anda secara permanen",
    display_name_visible:
      "Nama yang akan dilihat orang lain di ruang kerja Anda",
    inactivity_window: "Periode tidak aktif",
    inactivity_window_description:
      "Akun gratis yang tidak aktif selama jumlah bulan ini akan dihapus secara permanen. Peringatan dikirim ke kotak masuk Aster dan email pemulihan Anda.",
    inactivity_window_info_title: "Cara kerja kebijakan ketidakaktifan",
    inactivity_window_info_description:
      "Jika akun Anda tidak menunjukkan aktivitas selama jangka waktu yang ditetapkan, akun beserta seluruh datanya akan dihapus secara permanen. Aktivitas mencakup masuk dari klien mana pun: web, desktop, seluler, atau Bridge. Anda akan menerima email peringatan setelah {{first}}, {{second}}, dan {{final}} tidak aktif. Peringatan dikirim ke kotak masuk Aster dan email pemulihan Anda. Pelanggan berbayar tidak termasuk dalam kebijakan ini.",
    inactivity_window_step_up_description:
      "Demi keamanan, konfirmasi kata sandi Anda untuk mengubah periode tidak aktif.",
    inactivity_window_months: "{{n}} bulan",
    inactivity_window_saved: "Periode tidak aktif diperbarui",
    recovery_email: "Alamat email pemulihan",
    recovery_email_description:
      "Alamat email ini digunakan untuk memulihkan akun Anda",
    recovery_email_modal_description:
      "Email ini akan digunakan untuk memulihkan akun jika Anda kehilangan akses.",
    enter_recovery_email: "Masukkan email pemulihan",
    enter_valid_email: "Masukkan alamat email yang valid",
    failed_to_save:
      "Perubahan Anda tidak tersimpan. Periksa koneksi dan coba lagi. Versi sebelumnya masih tersedia.",
    verification_sent:
      "Email verifikasi telah dikirim ke {{email}}. Periksa kotak masuk dan klik tautannya untuk memverifikasi.",
    verification_email_sent: "Email verifikasi terkirim",
    failed_verification_email:
      "Email verifikasi tidak dapat dikirim. Coba lagi sebentar lagi. Akun Anda tidak berubah.",
    remove_recovery_email: "Hapus email pemulihan",
    step_up_description:
      "Demi keamanan, konfirmasi kata sandi Anda untuk melanjutkan.",
    step_up_error: "Kata sandi atau kode verifikasi salah. Coba lagi.",
    step_up_key_needs_browser:
      "Aplikasi desktop tidak dapat menggunakan kunci keamanan atau passkey. Untuk melakukan perubahan ini, buka Aster di browser.",
    step_up_security_key_hint:
      "Setelah memasukkan kata sandi, Anda akan diminta memverifikasi dengan kunci keamanan.",
    security_key_add_step_up_hint:
      "Setelah memasukkan kata sandi, verifikasi dengan kunci keamanan yang sudah terhubung ke akun Anda. Kunci baru akan ditambahkan pada langkah berikutnya.",
    security_key_add_ready:
      "Hubungkan kunci keamanan yang ingin ditambahkan, lalu pilih Lanjutkan.",
    security_key_confirmation_expired:
      "Konfirmasi Anda sudah kedaluwarsa. Konfirmasikan kembali kata sandi untuk melanjutkan.",
    security_key_error_canceled:
      "Permintaan kunci keamanan dibatalkan. Coba lagi saat Anda siap.",
    security_key_error_timed_out:
      "Permintaan kunci keamanan kehabisan waktu. Coba lagi dan sentuh kunci saat diminta oleh browser.",
    security_key_error_already_registered:
      "Kunci keamanan ini sudah terhubung ke akun Anda. Gunakan kunci lain.",
    security_key_error_not_supported:
      "Kunci keamanan tidak tersedia di browser ini atau pada halaman ini. Coba browser lain.",
    security_key_error_needs_pin:
      "Kunci keamanan ini tidak dapat menyelesaikan permintaan. Jika kunci belum memiliki PIN, buat PIN terlebih dahulu, lalu coba lagi.",
    security_key_error_not_recognized:
      "Aster tidak dapat memverifikasi kunci keamanan yang sudah terhubung ke akun Anda. Hubungkan kunci yang pernah Anda tambahkan, bukan kunci baru, lalu coba lagi.",
    security_key_error_failed:
      "Terjadi masalah dengan kunci keamanan. Coba lagi.",
    recovery_email_removed: "Email pemulihan dihapus",
    recovery_email_hidden: "Tersimpan di akun ini",
    profile_picture_updated: "Foto profil diperbarui",
    profile_picture_removed: "Foto profil dihapus",
    failed_save_profile_picture:
      "Foto profil baru Anda tidak tersimpan. Coba lagi. Foto lama masih ditampilkan.",
    failed_remove_profile_picture:
      "Foto profil Anda tidak dapat dihapus. Coba lagi.",
    remove_photo: "Hapus foto",
    profile_picture_title: "Ubah foto profil",
    profile_picture_gallery: "Pilih dari galeri",
    profile_picture_gallery_hint: "Pilih salah satu latar belakang Aster",
    profile_picture_upload: "Unggah dari perangkat",
    profile_picture_upload_hint: "JPEG, PNG, atau WebP, maksimal 5 MB",
    profile_picture_gallery_failed:
      "Galeri tidak dapat dimuat. Periksa koneksi, lalu coba lagi.",
    profile_picture_categories: "Kategori galeri",
    profile_picture_cat_all: "Semua",
    profile_picture_cat_space: "Luar angkasa",
    profile_picture_cat_night_sky: "Langit malam",
    profile_picture_cat_water: "Air",
    profile_picture_cat_planets: "Planet",
    profile_picture_cat_landscapes: "Pemandangan",
    profile_picture_cat_forest: "Hutan",
    profile_picture_cat_cities: "Kota",
    profile_picture_cat_aurora: "Aurora",
    profile_picture_cat_mountains: "Pegunungan",
    profile_picture_cat_ocean: "Laut",
    profile_picture_cat_desert: "Gurun",
    profile_picture_credit: "Foto: {{credit}}. Dipotong dan diubah ukurannya.",
    failed_save_profile_color: "Pilihan warna Anda tidak tersimpan. Coba lagi.",
    failed_upload_image: "Unggahan tidak selesai. Coba lagi.",
    image_load_failed: "Gambar ini tidak dapat dimuat. Coba segarkan halaman.",
    safety_number_compare: "Bandingkan nomor keamanan",
    safety_number_section_title: "Enkripsi",
    safety_number: "Nomor keamanan",
    safety_number_not_verified: "Belum diverifikasi",
    safety_number_verified: "Terverifikasi",
    safety_number_status_changed: "Berubah",
    safety_number_changed: "Nomor keamanan berubah",
    safety_number_description:
      "Agar hanya {{name}} yang dapat membaca email terenkripsi Anda, bandingkan nomor ini dengan nomor di perangkat {{name}}, secara langsung atau melalui panggilan.",
    safety_number_changed_description:
      "Kunci enkripsi {{name}} berubah. Email Anda tetap terenkripsi. Agar tidak ada orang lain yang memegang kunci {{name}}, bandingkan nomor keamanan lagi.",
    safety_number_unavailable:
      "Nomor keamanan belum tersedia saat ini. Coba lagi nanti.",
    safety_number_copy: "Salin nomor",
    safety_number_mark_verified: "Tandai sebagai terverifikasi",
    safety_number_clear: "Hapus verifikasi",
    safety_number_record_unreadable:
      "Verifikasi tersimpan untuk kontak ini tidak dapat dibaca di perangkat ini. Hapus, lalu bandingkan lagi nomor keamanannya.",
    safety_number_save_failed: "Verifikasi tidak tersimpan. Coba lagi.",
    safety_number_check_again: "Periksa lagi",
    safety_number_unchecked_description:
      "Aster tidak dapat mengonfirmasi kunci enkripsi {{name}} dari pemeriksaan Anda sebelumnya. Agar {{name}} tetap terverifikasi, bandingkan nomor keamanan lagi.",
    safety_number_unchecked_send_title: "Bandingkan nomor keamanan dulu?",
    safety_number_unchecked_send_description:
      "Aster tidak dapat mengonfirmasi kunci enkripsi {{name}} dari pemeriksaan Anda sebelumnya. Jika Anda mengirim pesan ini tanpa membandingkan, {{name}} tetap belum terverifikasi dan Aster akan bertanya lagi lain kali.",
    safety_number_send_once: "Kirim pesan ini",
    safety_number_unbound_remove:
      "Aster tidak dapat mencocokkan kunci enkripsi {{name}} saat ini dengan akunnya, sehingga Anda tidak dapat memverifikasinya. Agar tidak diminta membandingkan lagi, hapus verifikasi.",
    safety_number_unbound:
      "Anda belum dapat memverifikasi nomor keamanan ini karena kunci enkripsi kontak ini tidak cocok dengan akunnya. Kirim pesan kepadanya, lalu coba lagi.",
    app_you_are_here: "Anda di sini",
    recovery_email_readable_notice:
      "Agar pesan verifikasi dan pengaturan ulang kata sandi dapat dikirim ke alamat ini, Aster Mail menyimpan salinan alamat tersebut yang dapat dibaca di server.",
    recovery_email_delivery_description:
      "Agar Anda menerima pesan pengaturan ulang kata sandi dan pesan akun di alamat ini, Aster Mail perlu menyimpan salinan alamat tersebut yang dapat dibaca di server.",
    recovery_email_delivery_allow: "Izinkan email pemulihan",
    recovery_email_delivery_allowed: "Email pemulihan aktif untuk alamat ini.",
    recovery_email_delivery_failed:
      "Email pemulihan tidak dapat diaktifkan. Coba lagi.",
    unsubscribe_dialog_title: "Buka halaman berhenti berlangganan?",
    unsubscribe_dialog_body:
      "Halaman ini dikelola oleh pengirim. Dengan membukanya, pengirim tahu bahwa alamat Anda aktif, dan halaman mungkin meminta Anda mengonfirmasi sebelum berhenti berlangganan.",
    unsubscribe_dialog_open: "Buka halaman",
  },
  passkeys: {
    window_prompt_title: "Lanjutkan di jendela baru",
    window_prompt_message:
      "Browser ini tidak dapat menggunakan kunci sandi Anda di halaman ini. Untuk menyelesaikan, lanjutkan di jendela Aster Mail di app.astermail.org.",
    relay_title: "Konfirmasi dengan kunci sandi Anda",
    relay_body:
      "{{app}} meminta Anda mengonfirmasi dengan kunci sandi atau kunci keamanan. Lanjutkan hanya jika Anda memulai ini di {{app}}.",
    relay_unavailable:
      "Untuk menggunakan kunci sandi, buka jendela ini dari aplikasi Aster. Anda dapat menutup jendela ini.",
    relay_done: "Anda dapat menutup jendela ini.",
    section_title: "Passkey dan kunci keamanan",
    section_description:
      "Gunakan passkey untuk masuk dengan cepat dan aman menggunakan biometrik perangkat atau PIN. Kunci keamanan menggunakan autentikator perangkat Anda sebagai faktor kedua.",
    add_passkey: "Tambahkan passkey",
    add_security_key: "Tambahkan kunci keamanan",
    no_passkeys: "Belum ada passkey atau kunci keamanan yang terdaftar",
    passkey_badge: "Kunci sandi",
    security_key_badge: "Kunci keamanan",
    registered: "Ditambahkan",
    last_used: "Terakhir digunakan",
    never_used: "Belum pernah digunakan",
    remove: "Hapus",
    delete_passkey_title: "Hapus passkey?",
    delete_passkey_description:
      '"{{name}}" akan dihapus dari akun Anda. Anda tidak dapat lagi menggunakannya untuk masuk.',
    delete_security_key_title: "Hapus kunci keamanan?",
    other_devices_signed_out:
      "Aster telah mengeluarkan Anda dari perangkat lain. Untuk menggunakannya kembali, masuk dan konfirmasikan dengan kunci keamanan Anda.",
    remove_last_key_step_up_title: "Hapus kunci keamanan ini?",
    remove_last_key_step_up_description:
      "Untuk menghapus kunci keamanan ini, masukkan kata sandi Anda.",
    delete_security_key_description:
      '"{{name}}" akan dihapus dari akun Anda. Kunci ini tidak lagi dapat digunakan sebagai faktor kedua.',
    removed: "Passkey dihapus",
    rename: "Ubah nama",
    rename_saved: "Nama diperbarui",
    rename_unavailable:
      "Nama tidak diubah karena penggantian nama tidak tersedia saat ini. Coba lagi nanti.",
    name_not_saved:
      "Kunci telah ditambahkan, tetapi namanya tidak disimpan. Anda dapat memberinya nama nanti, saat penggantian nama tersedia.",
    register_success: "Passkey terdaftar",
    registering: "Mendaftarkan...",
    not_supported:
      "Browser Anda tidak mendukung passkey. Coba browser modern seperti Chrome, Safari, atau Firefox.",
    sign_in_with_passkey: "Masuk dengan passkey",
    authenticating: "Mengautentikasi...",
    vault_needs_password:
      "Masukkan kata sandi Anda untuk mendekripsi brankas untuk pertama kalinya.",
    unnamed_passkey: "Kunci sandi",
    unnamed_security_key: "Kunci keamanan",
    passkey_setup_cancelled: "Penyiapan passkey dibatalkan.",
    security_key_not_found:
      "Autentikasi dibatalkan, atau tidak ada autentikator yang tersedia di perangkat ini.",
    no_platform_authenticator:
      "Windows Hello belum disiapkan di perangkat ini. Buka Windows Settings > Accounts > Sign-in options untuk menambahkan PIN, sidik jari, atau pengenalan wajah.",
    saved_to_password_manager:
      "Passkey disimpan ke pengelola kata sandi Anda. Untuk menggunakan Windows Hello, tutup dialog pengelola kata sandi saat muncul.",
    passkey_hint:
      "Menggunakan Windows Hello, Face ID, atau Touch ID. Jika pengelola kata sandi terbuka, Anda dapat menyimpan passkey di sana atau menonaktifkan sementara ekstensinya untuk menggunakan Windows Hello secara langsung.",
    security_key_hint:
      "Menambahkan faktor kedua menggunakan Windows Hello, YubiKey, atau pengelola kata sandi Anda.",
  },
  folder_retention: {
    title: "Pembersihan otomatis folder",
    subtitle:
      "Hapus email lama dari folder secara otomatis. Email berbintang dan yang disematkan selalu dipertahankan.",
    add: "Tambahkan pembersihan otomatis",
    empty_title: "Belum ada folder dengan pembersihan otomatis",
    empty_description:
      "Pilih folder dan periode penyimpanan agar folder tetap rapi secara otomatis.",
    edit_title: "Pembersihan otomatis folder",
    folder: "Folder",
    select_folder: "Pilih folder",
    no_folders:
      "Buat folder khusus terlebih dahulu untuk menggunakan pembersihan otomatis.",
    retention_period: "Hapus email yang lebih lama dari",
    days_suffix: "hari",
    mode: "Saat membersihkan",
    mode_trash: "Pindahkan ke Sampah",
    mode_trash_hint: "Dapat dipulihkan selama sekitar 30 hari",
    mode_permanent: "Hapus permanen",
    mode_permanent_hint: "Tidak dapat dibatalkan",
    mode_archive: "Pindahkan ke arsip",
    mode_archive_hint:
      "Dihapus dari kotak masuk, tetapi tetap tersimpan dan dapat dipulihkan",
    enabled: "Aktif",
    preview_some:
      "Sekitar {{count}} email akan dibersihkan pada proses berikutnya.",
    preview_some_one:
      "Sekitar {{count}} email akan dibersihkan pada proses berikutnya.",
    preview_none: "Saat ini tidak ada email yang cocok dengan aturan ini.",
    keeps_note: "Email berbintang dan yang disematkan selalu dipertahankan.",
    save: "Simpan",
    cancel: "Batal",
    delete: "Hapus",
    remove: "Hapus",
    permanent_confirm:
      "Hapus permanen email yang lebih lama dari {{days}} hari di folder ini? Tindakan ini tidak dapat dibatalkan.",
    summary_older_than: "Lebih lama dari {{days}} hari",
    summary_trash: "ke Sampah",
    summary_permanent: "secara permanen",
    summary_archive: "ke arsip",
    card_badge: "Pembersihan otomatis",
    disabled_badge: "Nonaktif",
    upgrade_title: "Pembersihan otomatis folder adalah fitur berbayar",
    upgrade_body:
      "Tingkatkan ke paket Star atau lebih tinggi untuk membersihkan folder secara otomatis.",
    save_failed: "Aturan pembersihan otomatis tidak dapat disimpan. Coba lagi.",
    load_failed: "Aturan pembersihan otomatis tidak dapat dimuat. Coba lagi.",
    deleted_toast: "Aturan pembersihan otomatis dihapus.",
    saved_toast: "Aturan pembersihan otomatis disimpan.",
  },
  badges: {
    title: "Lencana",
    description: "Sentuhan personal yang telah Anda kumpulkan.",
    not_earned: "Belum diperoleh",
    active_badge: "Lencana aktif",
    none: "Tidak ada",
    show_on_profile: "Tampilkan di profil",
    show_on_profile_description:
      "Tampilkan lencana aktif Anda kepada pengguna Aster lainnya.",
    show_in_signature: "Tampilkan di tanda tangan",
    show_in_signature_description:
      "Sertakan lencana aktif Anda dalam tanda tangan email keluar.",
    granted_at: "Diperoleh {date}",
    empty_state: "Anda belum menemukan lencana apa pun.",
    claim_failed: "Lencana ini tidak dapat disimpan. Coba lagi.",
  },
  secure_view: {
    preview: "Pratinjau",
    preview_attachment: "Pratinjau {{name}}",
    download_attachment: "Unduh {{name}}",
    text_preview_truncated:
      "Pratinjau ini menampilkan 1 MB pertama. Unduh file untuk melihat seluruh isinya.",
    media_unsupported:
      "Browser Anda tidak dapat memutar file ini. Unduh file untuk membukanya.",
    expires_on: "Kedaluwarsa {{date}}",
    title: "Pesan aman",
    from: "Dari",
    expires: "Kedaluwarsa",
    expired: "Pesan aman ini sudah kedaluwarsa dan tidak lagi tersedia.",
    password_prompt:
      "Pesan ini dilindungi. Masukkan kata sandi untuk melihatnya.",
    password_label: "Kata sandi",
    view_button: "Lihat pesan",
    unlocking: "Membuka kunci...",
    wrong_password: "Kata sandi salah. Coba lagi.",
    locked: "Terlalu banyak percobaan. Coba lagi nanti.",
    decrypt_failed: "Pesan ini tidak dapat didekripsi.",
    loading: "Memuat...",
    not_found: "Pesan aman ini tidak ditemukan.",
    attachments: "Lampiran",
    download: "Unduh",
    powered_by_prefix: "Dikirim dengan aman melalui",
    deleted: "Pesan aman ini telah dihapus dan tidak lagi tersedia.",
    reply_label: "Kirim balasan",
    reply_placeholder: "Tulis balasan Anda...",
    reply_button: "Kirim balasan",
    reply_sending: "Mengirim...",
    reply_sent: "Balasan Anda telah dikirim.",
    reply_failed: "Balasan Anda tidak dapat dikirim. Coba lagi.",
    reply_not_encrypted_notice:
      "Balasan ini tidak dienkripsi ujung ke ujung. Jangan sertakan kata sandi atau informasi pribadi lainnya.",
    reply_limit_reached: "Pesan ini telah mencapai batas jumlah balasannya.",
    delete_button: "Hapus pesan",
    delete_confirm_prompt:
      "Hapus pesan ini? Tindakan ini tidak dapat dibatalkan.",
    delete_confirm_yes: "Hapus",
    delete_confirm_no: "Batal",
    delete_failed: "Pesan ini tidak dapat dihapus. Coba lagi.",
  },
  compose: {},
  shared_mailboxes: {
    tab_label: "Kotak surat bersama",
    create: "Buat",
    created: "Kotak surat bersama dibuat",
    create_failed: "Kotak surat bersama tidak dapat dibuat. Coba lagi.",
    create_hint:
      "{{count}}/{{max}} kotak surat bersama. Semua orang yang memiliki akses dapat membaca dan mengirim email dari alamat yang sama.",
    limit_reached: "Paket Anda mendukung hingga {{max}} kotak surat bersama.",
    address_placeholder: "keluarga",
    empty_title: "Belum ada kotak surat bersama",
    empty_desc:
      "Buat alamat seperti family@{{domain}} yang dapat dibaca dan digunakan semua anggota keluarga untuk mengirim email, tanpa memerlukan kata sandi tambahan.",
    frozen: "Dibekukan",
    rotation_needed: "Perbarui akses",
    rotation_explainer:
      "Seseorang kehilangan akses ke kotak surat ini. Perbarui kuncinya agar anggota yang telah dihapus tidak lagi dapat membuka email baru.",
    rotate: "Perbarui kunci",
    rotated: "Kunci kotak surat diperbarui",
    rotate_conflict:
      "Daftar anggota berubah saat Anda memperbarui kunci. Aster telah menyegarkan daftar. Coba perbarui kunci lagi.",
    grant_revoked_open_mailbox:
      "Akses dihapus. Untuk menyelesaikan pembaruan kunci, buka kotak surat.",
    rotated_open_mailbox:
      "Kata sandi kotak surat diperbarui. Untuk menyelesaikan pembaruan kunci, buka kotak surat.",
    revoke_rotation_pending:
      "Akses dihapus, tetapi kunci tidak dapat diperbarui. Untuk menyelesaikannya, ketuk Perbarui kunci. Anggota tersebut tetap memiliki akses sampai Anda melakukannya.",
    created_grant_pending:
      "Kotak surat dibuat, tetapi Aster tidak dapat menyiapkan akses Anda. Untuk menggunakannya, buka baris kotak surat dan berikan akses kepada diri sendiri.",
    load_failed_retry:
      "Kotak surat bersama tidak dapat dimuat. Ketuk untuk mencoba lagi.",
    open: "Buka",
    grant_added: "Akses diberikan",
    grant_revoked: "Akses dihapus",
    has_access: "Memiliki akses",
    give_access: "Berikan akses",
    always_has_access: "Pemilik",
    members_heading: "Siapa yang dapat menggunakan kotak surat ini",
    storage_line: "{{used}} dari {{total}} digunakan",
    deleted: "Kotak surat bersama dihapus",
    delete_confirm_button: "Hapus kotak surat",
    delete_confirm_message:
      "Hapus {{address}}? Alamat ini akan berhenti menerima email dan tidak dapat didaftarkan kembali.",
    delete_confirm_title: "Hapus kotak surat bersama",
    access_unavailable: "Kotak surat bersama ini tidak lagi tersedia",
    member_key_untrusted:
      "Kunci enkripsi anggota berubah atau tidak dapat diperiksa, sehingga aksesnya tidak diperbarui. Untuk melanjutkan, konfirmasikan kunci baru dengannya melalui cara lain, pilih Percayai kunci baru dalam percakapan dengannya, lalu coba lagi.",
    member_key_unconfirmed:
      "Perangkat ini belum mengonfirmasi kunci enkripsi anggota, jadi aksesnya tidak diperbarui. Untuk melanjutkan, coba lagi, bandingkan sidik jari kunci dengan orang tersebut melalui cara lain, lalu pilih Percayai kunci.",
    granter_key_unconfirmed:
      "Kotak surat bersama ini tidak dibuka karena kunci enkripsi anggota yang membagikannya berubah sebelum sempat diperiksa. Coba lagi, dan bandingkan sidik jari kunci yang baru dengan orang tersebut melalui cara lain sebelum Anda menerima.",
    granter_prompt_title: "Terima kotak surat bersama?",
    granter_prompt_message:
      "{{granter}} membagikan {{mailbox}} dengan Anda. Terima hanya jika Anda memang menunggu kotak surat ini dari orang tersebut.",
    granter_prompt_fingerprint: "Sidik jari kunci enkripsi untuk {{granter}}",
    granter_prompt_scope:
      "Sebelum menerima, bandingkan sidik jari ini dengan orang tersebut melalui cara lain, misalnya bertemu langsung atau lewat telepon. Dengan menerima, kunci ini dapat membuka kotak surat yang dibagikan orang ini kepada Anda di perangkat ini. Ini tidak mengubah cara email Anda kepada orang tersebut dienkripsi.",
    granter_prompt_accept: "Terima",
    granter_prompt_decline: "Tolak",
    granter_declined:
      "Kotak surat bersama tetap tertutup. Anda dapat membukanya nanti dari Pengaturan.",
    shared_by: "Dibagikan oleh {{email}}",
    awaiting_confirmation: "Perlu ditinjau",
    granter_changed_title: "Kunci enkripsi berubah",
    granter_changed_message:
      "Kunci enkripsi {{granter}}, yang membagikan {{mailbox}} dengan Anda, telah berubah sejak Anda menerimanya. Ini terjadi saat akun diatur ulang, tetapi juga bisa berarti orang lain sedang mencoba membuka kotak surat ini. Terima kunci baru hanya setelah Anda mengonfirmasinya dengan orang tersebut melalui cara lain.",
    granter_previous_fingerprint: "Sidik jari sebelumnya",
    granter_new_fingerprint: "Sidik jari baru",
    granter_changed_accept: "Terima kunci baru",
    granter_address_warning:
      "Alamat ini berisi karakter tersembunyi atau tidak biasa. Karakter tersebut tidak ditampilkan di sini, jadi periksa alamat dengan teliti sebelum Anda menerima.",
    granter_access_unverified:
      "Kotak surat bersama ini tidak dapat diverifikasi di perangkat ini, jadi tetap tertutup. Coba lagi nanti, atau minta anggota yang membagikannya untuk membagikannya lagi.",
    access_unverified_tag: "Belum diverifikasi",
    unknown_member_access:
      "Seseorang yang bukan anggota aktif paket keluarga Anda memiliki akses ke kotak surat ini, sehingga kuncinya tidak diperbarui. Hubungi dukungan Aster.",
    renew_confirm_message:
      "Anda dan orang-orang yang tercantum di sini mendapatkan kunci baru untuk {{address}}. Untuk mengecualikan seseorang, batalkan dan hapus aksesnya terlebih dahulu.",
  },
  found_us: {
    banner_message:
      "Bagaimana Anda pertama kali mengetahui Aster Mail? Ini satu pertanyaan opsional.",
    banner_answer: "Jawab",
    banner_dismiss: "Tutup",
    remind_later: "Ingatkan saya minggu depan",
    dont_ask: "Jangan tanya lagi",
    modal_title: "Bagaimana Anda pertama kali mengetahui Aster Mail?",
    modal_subtitle:
      "Pilih jawaban yang paling sesuai. Mengetahui bagaimana Anda menemukan kami membantu tim kecil menjangkau lebih banyak orang yang peduli dengan privasi.",
    source_reddit: "Reddit",
    source_youtube: "Video atau kreator YouTube",
    source_friend: "Teman, anggota keluarga, atau rekan kerja",
    source_invite_link: "Tautan undangan yang dikirim seseorang kepada Anda",
    source_search_engine: "Pencarian web",
    source_comparison_site: "Situs perbandingan layanan email",
    source_privacy_directory: "Panduan atau direktori privasi",
    source_article: "Artikel, blog, atau buletin",
    source_app_store: "Google Play, App Store, atau F-Droid",
    source_github: "GitHub",
    source_social_media: "Mastodon, Bluesky, X, atau aplikasi sosial lainnya",
    source_short_video: "Video pendek di TikTok atau Instagram",
    source_forum: "Forum, server Discord, atau grup obrolan",
    source_ai_assistant: "Asisten AI atau chatbot",
    source_other: "Tempat lain",
    other_label: "Di mana Anda mendengar tentang Aster Mail?",
    other_placeholder: "Misalnya, podcast",
    char_count: "{{used}} dari {{max}}",
    pick_one_error: "Pilih opsi untuk mengirim jawaban, atau pilih Lewati.",
    other_required_error:
      "Beri tahu kami di mana Anda mendengarnya, atau pilih opsi lain.",
    privacy_note:
      "Jawaban Anda disimpan secara terpisah, tanpa dikaitkan dengan akun atau alamat Anda, sehingga tidak dapat dilacak kembali kepada Anda.",
    skip: "Lewati",
    send: "Kirim",
    thanks: "Terima kasih telah memberi tahu kami.",
    send_failed: "Jawaban Anda tidak terkirim. Coba lagi sebentar lagi.",
  },
  review_prompt: {
    banner_message:
      "Anda dapat memberi ulasan tentang Aster Mail di Trustpilot. Ulasan bersifat publik, dan pesan ini hanya akan ditampilkan sekali.",
    banner_open: "Buka Trustpilot",
    banner_dismiss: "Tidak, terima kasih",
    opens_in_new_tab: "Trustpilot terbuka di tab baru",
  },
  survey: {
    banner_message:
      "Isi survei satu kali untuk membantu meningkatkan Aster. Survei ini membutuhkan sekitar satu menit. Jawaban Anda tetap pribadi dan tidak akan dibagikan.",
    banner_take: "Isi survei",
    banner_dismiss: "Tutup",
    remind_tomorrow: "Ingatkan saya besok",
    dismiss_forever: "Jangan tanya lagi",
    modal_title: "Survei Aster Mail",
    modal_subtitle:
      "Hanya sekali, sekitar satu menit. Pertanyaan terbuka bersifat opsional.",
    q_source: "Di mana Anda pertama kali mengetahui Aster Mail?",
    source_reddit: "Reddit",
    source_youtube: "YouTube atau kreator konten",
    source_tiktok_instagram: "TikTok atau Instagram",
    source_friend: "Teman atau rekomendasi dari orang lain",
    source_twitter: "X / Twitter",
    source_privacy_directory:
      "Direktori privasi (Privacy Guides, PRISM Break, awesome-privacy)",
    source_search_engine: "Mesin pencari",
    q_signup_reason: "Apa alasan utama Anda mendaftar?",
    signup_e2ee: "Enkripsi ujung ke ujung",
    signup_leave_big_tech: "Beralih dari perusahaan teknologi besar",
    signup_open_source: "Sumber terbuka",
    signup_specific_feature: "Fitur tertentu",
    signup_price: "Harga",
    signup_curiosity: "Rasa ingin tahu",
    q_stood_out: "Apa yang paling membedakan Aster dari pilihan lainnya?",
    stood_openpgp: "OpenPGP standar, kunci dapat digunakan di mana saja",
    stood_post_quantum: "Enkripsi pascakuantum",
    stood_open_source: "Sumber terbuka (AGPL)",
    stood_germany: "Dihosting di Jerman",
    stood_price: "Harga",
    stood_ui: "Antarmuka / kustomisasi",
    q_upgrade_blocker: "Apa yang membuat Anda belum beralih ke paket berbayar?",
    q_upgrade_trigger:
      "Apa yang akhirnya membuat Anda beralih ke paket berbayar?",
    trigger_storage: "Kehabisan ruang penyimpanan",
    trigger_feature: "Membutuhkan fitur tertentu",
    trigger_support_mission: "Ingin mendukung misi / proyek ini",
    trigger_switched_fully: "Sudah sepenuhnya beralih dari penyedia lain",
    q_plan_reason: "Mengapa Anda memilih paket {{plan}}?",
    q_cancel_reason: "Apa yang dapat membuat Anda membatalkan paket?",
    q_hesitation: "Apa keraguan terbesar Anda sebelum membeli paket?",
    hesitation_price: "Harga",
    hesitation_trust: "Belum yakin dapat mempercayainya",
    hesitation_missing_feature: "Fitur yang belum tersedia",
    hesitation_longevity: "Ragu apakah Aster akan terus beroperasi",
    hesitation_none: "Tidak ada keraguan berarti",
    option_other: "Lainnya",
    other_placeholder: "Ceritakan lebih lanjut",
    open_placeholder: "Jawaban Anda",
    optional_label: "opsional",
    required_error: "Jawab pertanyaan ini.",
    submit: "Kirim",
    submit_failed: "Survei tidak dapat dikirim. Coba lagi.",
    submitted_thanks:
      "Terima kasih. Masukan Anda membantu meningkatkan Aster Mail, dan kami membaca setiap jawaban.",
  },

  auth: {
    setup_address_available: "Alamat ini tersedia",
    setup_address_taken: "Alamat ini sudah dipakai",
    setup_alias_available: "Alias ini tersedia",
    setup_alias_taken: "Alias ini sudah dipakai",
    setup_name_label: "Nama tampilan",
    setup_source_title: "Ingin mengimpor email lama Anda?",
    setup_source_question: "Anda bisa membawa email lama Anda ke Aster.",
    setup_source_other: "Lainnya",
    setup_source_new: "Saya ingin mulai dari awal",
    setup_source_old_placeholder: "nama@contoh.com",
    setup_source_old_address: "Alamat email lama Anda",
    setup_source_private: "Ini diperiksa di perangkat Anda.",
    setup_guide_skip: "Saya sudah tahu caranya",
    setup_guide_show: "Tunjukkan caranya",
    setup_guide_open: "Buka {{provider}}",
    setup_guide_next: "Berikutnya",
    setup_guide_step: "Langkah {{current}} dari {{total}}",
    setup_guide_two_title: "Aktifkan Verifikasi 2 Langkah",
    setup_guide_two_body: "Google memerlukan ini sebelum mengizinkan Aster menyalin email Anda. Jika sudah aktif, pilih Berikutnya.",
    setup_guide_sign_in: "Masuk ke {{provider}}",
    setup_guide_two_select: "Pilih Aktifkan Verifikasi 2 Langkah",
    setup_guide_two_return: "Ikuti langkah-langkahnya, lalu kembali ke sini",
    setup_guide_code_title: "Dapatkan kode dari {{provider}}",
    setup_guide_code_body: "Kode ini disebut kata sandi aplikasi. Dengan kode ini, Aster dapat menyalin email tanpa sandi asli Anda.",
    setup_guide_gmail_create: "Ketik Aster sebagai nama aplikasi, lalu pilih Buat",
    setup_guide_yahoo_create: "Di bagian Koneksi eksternal, pilih Buat kata sandi aplikasi",
    setup_guide_yahoo_generate: "Ketik Aster, lalu pilih Buat kata sandi",
    setup_guide_icloud_open: "Pilih Kata Sandi Khusus App",
    setup_guide_icloud_generate: "Pilih Buat kata sandi khusus app, lalu ketik Aster",
    setup_guide_copy: "Salin kodenya",
    setup_guide_example: "Tampilannya seperti “{{example}}”",
    setup_guide_missing: "Tidak menemukannya? Akun Anda mungkin tidak mengizinkan kata sandi aplikasi. Anda dapat menggunakan file email.",
    setup_guide_export_title: "Unduh email Anda dari {{provider}}",
    setup_guide_export_body: "Anda memerlukan komputer untuk bagian ini.",
    setup_guide_proton_get: "Unduh alat ekspor Proton Mail, lalu buka",
    setup_guide_proton_run: "Masuk, ketik B dan tekan Enter, lalu ketik yes dan tekan Enter",
    setup_guide_proton_files: "Setelah selesai, impor file EML di Aster pada komputer itu",
    setup_guide_proton_button: "Dapatkan alat ekspor",
    setup_guide_other_find: "Di setelan email lama Anda, cari Ekspor atau Unduh",
    setup_guide_other_format: "Jika dapat memilih format, pilih MBOX atau EML",
    setup_guide_other_choose: "Setelah unduhan selesai, pilih filenya di sini",
    setup_guide_outlook_body: "Masuk ke Microsoft, lalu pilih Terima. Aster akan menyalin email lama Anda.",
    setup_bring_title: "Transfer email lama Anda",
    setup_bring_old_provider: "penyedia lama Anda",
    setup_bring_sign_in: "Masuk dengan {{provider}}",
    setup_bring_sign_in_body: "Salin email lama Anda dari {{provider}} ke Aster.",
    setup_bring_file: "Pilih file email",
    setup_bring_file_body: "Unggah ekspor email (file MBOX atau EML) dari {{provider}}.",
    setup_bring_started: "Impor Anda sudah dimulai. Impor akan berjalan di latar belakang.",
    setup_bring_storage: "Anda punya {{total}} GB email. 10 GB terbaru dipindahkan lebih dulu. Tingkatkan paket untuk memindahkan {{rest}} GB sisanya.",
    setup_bring_see_plans: "Lihat paket",
    setup_bring_not_now: "Nanti saja",
    setup_bring_change: "Pilih penyedia lain",
    setup_import_progress: "Mengimpor {{done}} dari {{total}} email",
    setup_bring_email: "Alamat {{provider}} Anda",
    setup_bring_password_hint: "Kata sandi biasa Anda tidak berfungsi di sini.",
    setup_bring_connect: "Hubungkan {{provider}}",
    setup_bring_limit:
      "Paket Anda tidak menyertakan akun terhubung lainnya. Sebagai gantinya, Anda dapat memilih file email.",
    setup_bring_sign_in_failed: "Akun Anda tidak dapat terhubung. Coba lagi.",
    setup_bring_password_refused:
      "Kata sandi itu tidak diterima. Buat kata sandi aplikasi, lalu tempelkan di sini.",
    setup_bring_failed: "Tidak dapat terhubung. Periksa alamat dan kata sandi aplikasi Anda, lalu coba lagi.",
    setup_bring_popup: "Browser Anda memblokir jendela masuk. Izinkan pop-up, lalu coba lagi.",
    setup_import_starting: "Memulai impor",
    setup_import_done: "Impor Anda telah selesai",
    setup_mode_title: "Email mana yang Anda inginkan dari {{provider}}?",
    setup_mode_all: "Semua email saya",
    setup_mode_all_tip: "Email lama dan semua yang baru.",
    setup_mode_new: "Hanya email baru",
    setup_mode_new_tip: "Email yang masuk mulai sekarang.",
    setup_mode_done: "{{provider}} terhubung",
    setup_import_failed: "Impor terhenti. Hubungkan lagi untuk memulainya kembali.",
    setup_mail_title: "Atur email Anda",
    setup_stage_keys: "Membuat kunci enkripsi Anda",
    setup_stage_lock: "Melindungi kunci Anda dengan kata sandi Anda",
    setup_stage_inbox: "Menyiapkan kotak masuk Anda",
    setup_mail_subtitle: "Ini pengaturan yang kami sarankan. Ubah sesuai keinginan Anda.",
    setup_mail_images: "Blokir gambar jarak jauh",
    setup_mail_images_tip: "Pengirim tidak tahu kapan Anda membuka emailnya.",
    setup_mail_notify: "Notifikasi",
    setup_mail_notify_tip: "Ketahui saat email baru masuk.",
    setup_mail_conversation: "Tampilan percakapan",
    setup_mail_conversation_tip: "Balasan tetap dikelompokkan dengan email pertama.",
    setup_mail_undo: "Urungkan kirim",
    setup_mail_undo_tip: "Batalkan kesalahan setelah mengirim.",
    setup_mail_seconds: "{{count}} dtk",
    setup_mail_signature: "Tanda tangan",
    setup_mail_signature_tip: "Tambahkan tanda tangan di akhir setiap email yang Anda kirim.",
    setup_mail_two_factor: "Masuk dua langkah",
    setup_mail_two_factor_tip: "Meminta kode saat Anda masuk.",
    setup_mail_two_factor_now: "Atur sekarang",
    setup_alias_title: "Alias Anda",
    setup_alias_count: "{{used}} dari {{limit}} terpakai",
    setup_alias_help: "Alias adalah alamat terpisah untuk toko dan situs.",
    setup_alias_own: "Buat sendiri",
    setup_mail_later: "Anda bisa mengubahnya kapan saja di Pengaturan.",
    setup_mail_continue: "Gunakan pengaturan ini",
    mail_mobile_platforms: "iPhone, iPad, dan Android",
    mail_desktop_platforms: "Windows, Mac, dan Linux",
    download_apps_sync_note:
      "Email, kontak, dan pengaturan Anda tetap sinkron di setiap perangkat tempat Anda masuk.",
    custom_domain_later_note:
      "Anda dapat menambahkan domain nanti di Pengaturan.",
    notifications_private_note:
      "Anda dapat memilih notifikasi yang diterima kapan saja di Pengaturan.",
    turn_on_notifications: "Aktifkan notifikasi",
    recovery_codes_only_way:
      "Aster tidak dapat melihat kata sandi atau membaca email Anda. Jika Anda lupa kata sandi, Anda memerlukan kode ini untuk memulihkan akun.",
    password_requirements: "Persyaratan kata sandi",
    account_chooser_title: "Pilih akun",
    account_chooser_body:
      "Alamat ini tidak cocok dengan akun yang sedang masuk di perangkat ini. Pilih akun untuk melanjutkan.",
    account_chooser_signed_out_body:
      "Pilih akun yang tersimpan di perangkat ini untuk melanjutkan.",
    account_chooser_empty: "Tidak ada akun yang sedang masuk di perangkat ini.",
    captcha_load_failed:
      "Pemeriksaan keamanan tidak dapat dimuat. Periksa koneksi atau pemblokir konten Anda, lalu coba lagi.",
    sign_in: "Masuk",
    sign_out: "Keluar",
    sign_up: "Daftar",
    your_accounts: "Akun Anda",
    greeting: "Hai, {{name}}",
    greeting_morning: "Selamat pagi",
    greeting_afternoon: "Selamat siang",
    greeting_evening: "Selamat malam",
    greeting_comma: ",",
    greeting_night: "Larut malam",
    manage_account: "Kelola akun Aster",
    sign_out_all: "Keluar dari semua akun",
    session_expired_tag: "Sesi berakhir",
    default_account: "Bawaan",
    change_photo: "Ubah foto",
    remove_photo: "Hapus foto",
    add_another_account: "Tambahkan akun lain",
    resubscribe_to_aster: "Berlangganan kembali ke Aster",
    switch_to_account: "Beralih ke akun ini",
    email_copied: "Email disalin",
    remove_account: "Hapus dari perangkat ini",
    account_limit_for_plan:
      "Paket Anda mendukung hingga {{max}} akun yang masuk. Tingkatkan paket untuk menambahkan akun lagi.",
    email: "Email",
    password: "Kata sandi",
    confirm_password: "Konfirmasi kata sandi",
    forgot_password: "Lupa kata sandi?",
    reset_password: "Atur ulang kata sandi",
    remember_me: "Ingat saya",
    create_account: "Buat akun",
    already_have_account: "Sudah punya akun?",
    dont_have_account: "Belum punya akun?",
    terms_of_service: "Ketentuan Layanan",
    privacy_policy: "Kebijakan Privasi",
    username: "Nama pengguna",
    sign_in_to_aster: "Masuk ke Aster",
    enter_credentials: "Masukkan kredensial Anda untuk mengakses akun",
    academic_verified_signin_note:
      "Status mahasiswa terverifikasi. Masuk, dan diskon 30% Anda akan diterapkan saat pembayaran.",
    academic_failed_signin_note:
      "Tautan verifikasi sudah kedaluwarsa atau pernah digunakan. Masuk, lalu minta tautan baru dari pengaturan Penagihan.",
    pair_device_cancel: "Batal",
    pair_device_failed:
      "Pemasangan perangkat tidak selesai. Mulai lagi dari aplikasi desktop. Akun Anda tidak berubah.",
    signing_in: "Sedang masuk...",
    device_code_title: "Hubungkan perangkat ini",
    device_code_for_account:
      "Untuk masuk ke {{email}}, setujui kode ini dari akun tersebut. Jika Anda menyetujuinya dari akun lain, Anda akan masuk ke akun lain itu.",
    device_code_any_account:
      "Kode ini membuat Anda masuk ke akun yang Anda gunakan untuk menyetujuinya.",
    device_code_instruction:
      "Masukkan kode ini di app.astermail.org/link-device untuk menghubungkan akun Anda.",
    device_code_copy: "Salin kode",
    device_code_open_browser: "Buka browser",
    device_code_expired: "Kode ini sudah kedaluwarsa.",
    device_code_expired_description:
      "Kode ini sudah kedaluwarsa. Dapatkan kode baru dari aplikasi desktop Anda.",
    device_code_get_new: "Dapatkan kode baru",
    device_code_waiting: "Menunggu konfirmasi",
    device_code_expires_in: "Kedaluwarsa dalam",
    link_device_title: "Hubungkan perangkat",
    link_device_enter_code:
      "Masukkan kode penghubung yang ditampilkan di aplikasi yang ingin Anda hubungkan.",
    link_device_code_placeholder: "XXXX-XXXX",
    link_device_verify_button: "Lanjutkan",
    link_device_confirm_prompt:
      "Apakah Anda ingin menghubungkan perangkat ini ke akun Anda?",
    link_device_confirm_button: "Hubungkan perangkat",
    link_device_confirming: "Menghubungkan perangkat...",
    link_device_cancel: "Batal",
    link_device_desktop: "Perangkat baru",
    link_device_extension: "Ekstensi browser",
    link_device_extension_grant_notice:
      "Dengan menghubungkan perangkat, Aster Companion di {{device}} akan mendapat akses ke alamat dan alias pada {{email}}, sehingga dapat mengisinya di situs web dan membuat alias baru.",
    device_fingerprint: "Sidik jari perangkat",
    device_fingerprint_copy: "Salin sidik jari perangkat",
    link_device_grant_notice:
      "Dengan menghubungkan perangkat, aplikasi di {{device}} akan mendapat akses penuh ke {{email}}, termasuk email dan kunci enkripsi Anda.",
    link_device_own_device_warning:
      "Lanjutkan hanya jika Anda memulai proses ini di aplikasi Aster pada perangkat milik Anda sendiri. Jika orang lain memberi Anda kode ini, jangan hubungkan perangkat tersebut.",
    link_device_fingerprint_enter:
      "Masukkan sidik jari perangkat yang ditampilkan di aplikasi yang ingin Anda hubungkan. Beberapa aplikasi menyebutnya kode verifikasi.",
    link_device_fingerprint_placeholder: "XXXX XXXX XXXX XXXX XXXX",
    link_device_fingerprint_mismatch:
      "Kode ini tidak cocok dengan perangkat untuk kode penghubung tersebut. Bandingkan setiap karakter dengan yang ditampilkan di aplikasi, lalu coba lagi. Jika tetap tidak cocok, jangan hubungkan perangkat.",
    link_device_fingerprint_link_mismatch:
      "Tautan yang membuka halaman ini ditujukan untuk perangkat yang berbeda dari kode penghubung ini, sehingga perangkat tidak dapat dihubungkan di sini. Dapatkan kode baru dari aplikasi yang ingin Anda hubungkan, lalu coba lagi.",
    link_device_update_required:
      "Perbarui Aster di perangkat yang ingin Anda tautkan, lalu coba lagi.",
    link_device_update_desktop:
      "Jika kode tidak ditampilkan di aplikasi, pilih Verifikasi perangkat ini. Jika opsi tersebut tidak tersedia, perbarui aplikasi, lalu coba lagi.",
    device_code_fingerprint_required_hint:
      "Browser meminta sidik jari perangkat ini sebelum menghubungkannya.",
    device_code_verify_toggle: "Verifikasi perangkat ini",
    link_device_fingerprint_hint:
      "Masukkan kode verifikasi yang ditampilkan di perangkat baru Anda. Di aplikasi desktop, pilih Verifikasi perangkat ini untuk melihatnya.",
    link_device_fingerprint_incomplete:
      "Untuk menghubungkan perangkat, masukkan seluruh kode verifikasi dari perangkat baru Anda.",
    device_code_fingerprint_hint:
      "Untuk menghubungkan perangkat ini, masukkan kode ini di perangkat yang sudah Anda gunakan untuk masuk.",
    link_device_change_account: "Ganti akun",
    link_device_choose_account: "Pilih akun",
    link_device_choose_account_description:
      "Untuk menghubungkan perangkat baru",
    link_device_choose_account_note:
      "Kunci enkripsi Anda tetap terenkripsi saat dipindahkan antarperangkat.",
    link_device_use_another_account: "Gunakan akun lain",
    link_device_use_this_account: "Gunakan akun ini",
    link_device_other_accounts: "Beralih ke akun lain",
    hub_accounts_or_password: "Atau masuk dengan kata sandi",
    hub_account_password_required: "Kata sandi diperlukan",
    hub_account_link_failed:
      "Untuk melanjutkan dengan akun ini, masukkan kata sandinya.",
    link_device_success: "Perangkat terhubung",
    link_proof_title: "Masukkan kode dari perangkat Anda yang lain",
    link_proof_description:
      "Setelah Anda menyetujui perangkat ini, perangkat Anda yang lain menampilkan kode 16 karakter. Masukkan kode itu di sini untuk memastikan bahwa kunci akun Anda berasal dari perangkat tersebut.",
    link_proof_label: "Kode konfirmasi",
    link_proof_mismatch:
      "Kode tidak cocok. Periksa kode di perangkat Anda yang lain, lalu coba lagi. Jika masih tidak cocok, pilih Dapatkan kode baru untuk mulai dari awal.",
    link_proof_none: "Perangkat saya yang lain tidak menampilkan kode",
    link_proof_skip_title: "Lanjutkan tanpa kode?",
    link_proof_skip_description:
      "Versi lama Aster Mail tidak menampilkan kode. Tanpa kode, aplikasi ini tidak dapat memastikan bahwa kunci akun Anda berasal dari perangkat Anda yang lain. Jangan lanjutkan jika perangkat Anda yang lain menampilkan kesalahan atau kode, menyatakan bahwa perangkat baru Anda menyelesaikan proses masuk secara otomatis, atau menjalankan versi terbaru Aster Mail. Sebagai gantinya, kembali dan pilih Dapatkan kode baru.",
    link_proof_opened_hint:
      "Jika perangkat Anda yang lain tidak menampilkan kode, pilih Dapatkan kode baru. Lalu ketik sendiri kode baru di perangkat Anda yang lain, tanpa membuka browser dari aplikasi ini.",
    link_proof_skip_confirm: "Lanjutkan tanpa kode",
    link_proof_approver_hint:
      "Jika perangkat baru Anda meminta kode, masukkan kode ini. Jika tidak diminta, Anda tidak memerlukan kode ini. Biarkan halaman ini terbuka sampai perangkat baru selesai masuk.",
    link_proof_approver_failed:
      "Jika perangkat baru Anda meminta kode, jangan lanjutkan di perangkat itu. Pilih Dapatkan kode baru di perangkat baru, lalu tautkan lagi.",
    link_proof_automatic:
      "Perangkat baru Anda menyelesaikan proses masuk secara otomatis. Jika perangkat itu meminta kode, pilih Dapatkan kode baru di sana dan mulai dari awal.",
    link_device_success_description:
      "Perangkat Anda sekarang sudah terhubung. Anda dapat menutup tab ini.",
    link_device_invalid_code:
      "Kode penghubung terdiri dari 8 karakter. Periksa kode, lalu coba lagi.",
    link_device_expired_code:
      "Kode ini kedaluwarsa atau tidak cocok. Gunakan kode terbaru dari aplikasi yang ingin Anda hubungkan.",
    link_device_failed:
      "Perangkat tidak dapat dihubungkan. Mulai lagi dan coba lagi. Akun Anda tidak berubah.",
    link_keys_locked_title: "Keyring Anda terkunci",
    link_keys_locked_description:
      "Aster Mail menyimpan kunci perangkat ini di keyring sistem, tetapi tidak dapat membukanya. Buka kunci keyring, lalu coba lagi.",
    link_device_again: "Tautkan perangkat ini lagi",
    link_keys_no_keyring_title: "Keyring tidak tersedia",
    link_keys_no_keyring_description:
      "Aster Mail memerlukan keyring sistem untuk melindungi kunci perangkat ini, tetapi tidak dapat menyimpannya. Pastikan keyring sudah disiapkan dan tidak terkunci, lalu coba lagi. Di Linux, gunakan GNOME Keyring, KWallet, atau KeePassXC dengan Secret Service aktif.",
    link_keys_failed_title: "Kunci perangkat ini belum siap",
    link_keys_failed_description:
      "Aster Mail tidak dapat menyiapkan kunci yang diperlukan untuk menghubungkan perangkat ini. Coba lagi. Jika masalah berlanjut, hubungi dukungan dengan referensi di bawah.",
    link_code_offline_title: "Tidak dapat terhubung ke Aster Mail",
    link_code_offline_description:
      "Perangkat ini tidak dapat terhubung untuk mendapatkan kode penghubung. Periksa koneksi internet, lalu coba lagi.",
    link_code_rate_limited_title: "Terlalu banyak percobaan",
    link_code_rate_limited_description: "Tunggu sebentar, lalu coba lagi.",
    link_code_failed_title: "Tidak dapat memperoleh kode penghubung",
    link_code_failed_description:
      "Aster Mail tidak dapat membuat kode untuk perangkat ini saat ini. Coba lagi. Jika masalah berlanjut, hubungi dukungan dengan referensi di bawah.",
    link_device_try_again:
      "Proses tidak berhasil. Mulai lagi dan coba kembali.",
    link_device_upgrade_required_toast:
      "Menghubungkan perangkat Bridge memerlukan paket Star atau lebih tinggi. Tingkatkan paket untuk melanjutkan.",
    link_device_upgrade_title:
      "Tingkatkan paket untuk menghubungkan perangkat ini",
    link_device_upgrade_description:
      "Menghubungkan Bridge desktop ke akun Anda memerlukan paket Star atau lebih tinggi. Pilih paket di bawah, lalu perangkat akan terhubung setelah pembayaran.",
    link_device_already_linked:
      "Perangkat ini sudah terhubung ke akun lain. Putuskan hubungannya dari akun tersebut terlebih dahulu, lalu coba lagi.",
    link_device_rate_limited:
      "Terlalu banyak percobaan. Tunggu sekitar satu menit, lalu coba lagi.",
    link_device_account_suspended:
      "Akun ini ditangguhkan, sehingga perangkat baru belum dapat dihubungkan. Hubungi dukungan untuk menyelesaikan masalah ini.",
    link_device_step_up_canceled:
      "Anda menutup pemeriksaan identitas, sehingga perangkat belum terhubung. Untuk menghubungkannya, pilih Hubungkan perangkat lagi.",
    keep_signed_in: "Tetap masuk",
    back_to_inbox: "Kembali ke kotak masuk",
    back_to_link_device: "Kembali ke hubungkan perangkat",
    enter_password_placeholder: "Masukkan kata sandi Anda",
    authenticating: "Mengautentikasi...",
    fetching_auth_data: "Mengambil data autentikasi...",
    verifying_credentials: "Memverifikasi kredensial...",
    sign_in_enhanced_unavailable:
      "Aster Mail tidak dapat menggunakan perlindungan masuk yang ditingkatkan untuk akun ini, sehingga Anda belum masuk. Jika Anda mengubah kata sandi di perangkat lain, masuk kembali untuk melanjutkan dengan perlindungan standar.",
    sign_in_standard_protection:
      "Perlindungan masuk yang ditingkatkan sedang tidak tersedia, sehingga Anda masuk dengan perlindungan standar.",
    decrypting_vault: "Mendekripsi brankas kunci Anda...",
    getting_user_info: "Mengambil informasi pengguna...",
    checkout_confirm_title: "Selesaikan proses masuk",
    checkout_confirm_description:
      "Pembelian Anda selesai. Untuk membuka kotak surat, lanjutkan sebagai {{email}}.",
    checkout_confirm_description_crypto:
      "Akun Anda sudah siap. Untuk menyelesaikan pembayaran, lanjutkan sebagai {{email}}.",
    enter_backup_code: "Masukkan kode cadangan",
    backup_code_length_error:
      "Kode cadangan terdiri dari 12 karakter (8 karakter untuk kode lama). Periksa kode, lalu coba lagi.",
    two_fa_temporarily_locked:
      "Terlalu banyak percobaan yang gagal. Verifikasi dua faktor dikunci selama sekitar 15 menit.",
    two_fa_code_already_used:
      "Kode tersebut baru saja digunakan. Tunggu hingga aplikasi autentikator menampilkan kode baru, lalu coba lagi.",
    too_many_2fa_attempts:
      "Terlalu banyak percobaan autentikasi dua faktor. Tunggu beberapa menit, lalu coba lagi.",
    sign_in_session_expired:
      "Sesi masuk Anda sudah berakhir. Kembali dan masuk lagi.",
    backup_codes_remaining_after_login: "Tersisa {{count}} kode cadangan",
    backup_codes_remaining_after_login_one: "Tersisa {{count}} kode cadangan",
    backup_code_description: "Masukkan salah satu kode cadangan untuk masuk",
    backup_code_single_use: "Setiap kode cadangan hanya dapat digunakan sekali",
    backup_code_placeholder: "XXXX-XXXX-XXXX",
    use_authenticator_instead: "Gunakan aplikasi autentikator",
    recovery_code_in_backup_field:
      "Ini adalah kode pemulihan, bukan kode cadangan. Untuk menggunakannya, atur ulang kata sandi dengan kode pemulihan Anda.",
    reset_with_recovery_code: "Atur ulang dengan kode pemulihan",
    no_backup_codes_title: "Masuk tanpa passkey",
    no_backup_codes_description:
      "Kode cadangan tersedia bersama aplikasi autentikator, tetapi akun ini tidak menggunakannya. Untuk masuk tanpa passkey, atur ulang kata sandi menggunakan salah satu kode pemulihan. Email, kontak, dan pengaturan Anda tetap seperti semula, dan Anda dapat menambahkan passkey baru setelahnya.",
    try_passkey_again: "Coba passkey lagi",
    two_factor_auth_title: "Autentikasi dua faktor",
    enter_2fa_code: "Masukkan kode 6 digit dari aplikasi autentikator",
    use_backup_code_instead: "Gunakan kode cadangan",
    trust_this_device_30_days: "Percayai perangkat ini selama 30 hari",
    passkey_verification: "Verifikasi dengan passkey",
    use_passkey_or_key:
      "Gunakan passkey di perangkat ini, di pengelola kata sandi, atau di kunci keamanan Anda",
    use_passkey_instead: "Gunakan passkey",
    passkey_sign_in: "Masuk dengan passkey",
    use_another_method: "Gunakan metode verifikasi lain",
    webauthn_not_supported:
      "Browser ini tidak mendukung kunci keamanan. Coba browser lain atau masuk dengan kata sandi.",
    recovery_codes_warning:
      "Tanpa kode pemulihan, tidak ada yang dapat membantu Anda mengakses kembali akun ini jika lupa kata sandi, dan data terenkripsi Anda akan hilang selamanya. Lanjutkan tanpa menyimpannya?",
    create_aster_account: "Buat akun Aster",
    create_your_free_account: "Buat akun gratis",
    one_account_all_services:
      "Satu akun untuk semua layanan Aster. Gratis, aman, dan privat.",
    create_free_account: "Buat akun gratis",
    sign_in_existing: "Masuk ke akun yang sudah ada",
    your_new_aster_address: "Alamat Aster Mail baru Anda",
    profile_color: "Warna profil",
    secure_your_account: "Amankan akun Anda",
    create_strong_password:
      "Buat kata sandi yang kuat untuk melindungi akun Anda",
    setting_up_account: "Menyiapkan akun",
    save_recovery_codes: "Simpan kode pemulihan Anda",
    store_codes_safely:
      "Simpan kode ini di tempat yang aman, seperti pengelola kata sandi atau salinan cetak. Setiap kode hanya dapat digunakan satu kali.",
    download_key: "Unduh kunci",
    download_as_text: "Unduh sebagai teks",
    recovery_download_failed: "File tidak dapat diunduh. Coba lagi.",
    add_backup_email: "Tambahkan email cadangan",
    skip_for_now: "Lewati untuk saat ini",
    create_your_account: "Buat akun Anda",
    welcome_workspace_subtitle:
      "Selamat datang di Aster. Pilih nama pengguna untuk memulai.",
    username_placeholder: "Nama pengguna",
    switch_domain: "Ganti domain",
    sign_in_domain_hint:
      "Pilih domain yang akan digunakan pada alamat Anda. Jika ragu, kedua pilihan dapat digunakan.",
    terms_footer_continue:
      "Dengan melanjutkan, Anda menyatakan telah membaca dan menyetujui ketentuan Aster",
    terms_footer_next:
      "Dengan mengeklik Berikutnya di atas, Anda menyatakan telah membaca dan menyetujui ketentuan Aster",
    create_a_password: "Buat kata sandi",
    recommend_strong_password:
      "Gunakan minimal 12 karakter, dengan huruf besar dan kecil serta angka",
    downloading: "Mengunduh...",
    copy_key: "Salin kunci",
    copy_codes: "Salin kode",
    copy_codes_to_clipboard: "Salin ke papan klip",
    password_recovery_email: "Email pemulihan kata sandi",
    recovery_email_step_desc:
      "Tambahkan alamat email agar Anda dapat mengakses kembali akun jika kehilangan kode pemulihan.",
    download_apps_title: "Unduh aplikasi seluler dan desktop",
    download_apps_desc: "Akses kotak masuk Anda dari setiap perangkat.",
    mail_mobile: "Mail Mobile",
    mail_mobile_desc: "Baca dan kirim email terenkripsi dari ponsel Anda.",
    mail_desktop: "Mail Desktop",
    mail_desktop_desc: "Aplikasi desktop untuk Windows, macOS, dan Linux.",
    notifications_step_title: "Aktifkan notifikasi browser",
    notifications_step_desc:
      "Dapatkan pemberitahuan saat email baru masuk, bahkan ketika tab ini berada di latar belakang.",
    notifications_turned_on: "Notifikasi aktif",
    notifications_blocked_hint:
      "Notifikasi diblokir. Untuk mengaktifkannya, izinkan notifikasi untuk situs ini di pengaturan browser.",
    notifications_sample_body:
      "Notifikasi seperti ini akan muncul saat email baru masuk.",
    notification_preview_title: "Pesan baru",
    notification_preview_body: "Ada pesan baru di kotak masuk Anda.",
    turn_on: "Aktifkan",
    addresses_step_title: "Buat alamat untuk berbagai keperluan",
    addresses_step_desc:
      "Tambahkan alamat lain untuk pekerjaan, buletin, atau belanja. Semua email masuk ke kotak masuk yang sama.",
    address_n: "Alamat {{n}}",
    address_must_begin_end_alphanumeric:
      "Alamat email harus diawali dan diakhiri dengan huruf atau angka.",
    custom_domain_step_title: "Personalisasikan alamat dengan domain khusus",
    custom_domain_step_desc:
      "Kirim dan terima email menggunakan alamat pada domain milik Anda.",
    custom_domain_own: "Siapkan domain yang sudah Anda miliki",
    custom_domain_own_desc:
      "Hubungkan domain dari registrar mana pun dalam beberapa menit.",
    custom_domain_new: "Dapatkan domain baru",
    custom_domain_new_desc: "Cari dan beli domain tanpa meninggalkan Aster.",
    recovery_email_required_gate_title: "Email pemulihan diperlukan",
    recovery_email_required_gate_desc:
      "Email pemulihan diperlukan untuk membuat akun tambahan. Ini membantu melindungi semua akun Anda.",
    recovery_email_required_notice:
      "Email pemulihan diperlukan untuk mencegah spam.",
    username_min_length: "Gunakan setidaknya 3 karakter",
    username_max_length: "Gunakan kurang dari 40 karakter.",
    username_alphanumeric:
      "Gunakan huruf, angka, dan titik. Titik tidak boleh berada di awal atau akhir, maupun digunakan berurutan.",
    username_not_available:
      "Nama pengguna ini sudah digunakan. Coba yang lain.",
    password_req_length: "Minimal 8 karakter",
    password_req_uppercase: "Satu huruf kapital",
    password_req_lowercase: "Satu huruf kecil",
    password_req_number: "Satu angka",
    password_max_length_register: "Gunakan kurang dari 128 karakter.",
    password_invalid_chars: "Gunakan hanya karakter pada papan ketik standar.",
    password_error_length: "Gunakan setidaknya 8 karakter untuk kata sandi.",
    password_error_length_register:
      "Gunakan setidaknya 12 karakter untuk kata sandi.",
    complete_captcha_first:
      "Selesaikan pemeriksaan keamanan untuk melanjutkan.",
    password_error_uppercase: "Sertakan setidaknya satu huruf kapital.",
    password_error_lowercase: "Sertakan setidaknya satu huruf kecil.",
    password_error_number: "Sertakan setidaknya satu angka.",
    password_hint_length: "Gunakan 12 karakter atau lebih",
    password_hint_case: "Tambahkan huruf besar dan huruf kecil",
    password_hint_number: "Tambahkan minimal satu angka",
    password_hint_confirm: "Masukkan sekali lagi untuk konfirmasi",
    password_hint_good: "Kata sandi Anda sudah bagus",
    password_rule_length: "Minimal 12 karakter",
    password_rule_case: "Huruf kapital dan huruf kecil",
    password_rule_number: "Minimal satu angka",
    passwords_match: "Kata sandi cocok",
    download_codes_pdf: "Unduh sebagai PDF",
    passwords_do_not_match_register:
      "Kata sandi tidak cocok. Masukkan kembali.",
    registration_failed:
      "Pendaftaran tidak selesai dan akun belum dibuat. Mulai dari awal, lalu coba lagi.",
    abuse_flagged_message:
      "Sistem keamanan kami untuk sementara menghentikan pendaftaran baru dari jaringan ini. Jika menurut Anda ini keliru, hubungi hello@aster.me.",
    abuse_blocked_device:
      "Perangkat ini sudah membuat jumlah maksimum akun Aster. Jika menurut Anda ini keliru, hubungi hello@aster.me dan sertakan kode referensi Anda.",
    abuse_blocked_network:
      "Sistem keamanan kami untuk sementara menghentikan pendaftaran baru dari jaringan ini. Coba lagi nanti, gunakan jaringan lain, atau matikan VPN. Jika menurut Anda ini keliru, hubungi hello@aster.me.",
    abuse_blocked_proof:
      "Browser Anda tidak menyelesaikan pemeriksaan keamanan. Perbarui aplikasi atau muat ulang halaman, lalu coba lagi. Jika masalah berlanjut, hubungi hello@aster.me.",
    abuse_blocked_risk:
      "Sistem keamanan kami tidak dapat memverifikasi pendaftaran ini. Untuk meminta peninjauan, hubungi hello@aster.me dan sertakan kode referensi Anda.",
    abuse_block_reference: "Referensi: {{reference}}",
    install_limit_title: "Batas akun pada perangkat ini tercapai",
    install_limit_body:
      "Setiap perangkat hanya dapat membuat sejumlah akun gratis, dan batas pada perangkat ini sudah tercapai. Untuk melanjutkan, masuk ke akun yang sudah Anda miliki atau tingkatkan salah satu paket akun untuk menambahkan akun lagi.",
    install_limit_sign_in: "Masuk",
    install_limit_upgrade: "Tingkatkan paket",
    onboarding_address_label: "Alamat Aster Anda",
    onboarding_address_subtitle:
      "Pilih alamat yang Anda gunakan untuk mengirim dan menerima email. Anda dapat menambahkan alamat lain nanti.",
    install_limit_sign_in_desc: "Gunakan akun yang sudah Anda miliki.",
    install_limit_upgrade_desc:
      "Paket berbayar memungkinkan Anda membuat lebih banyak akun di perangkat ini. Masuk, lalu pilih paket.",
    sign_up_temporarily_unavailable:
      "Pendaftaran sementara tidak tersedia. Coba lagi dalam beberapa menit.",
    account_created_sign_in_pending:
      "Akun Anda sudah siap, tetapi Anda belum masuk. Simpan kode pemulihan, lalu lanjutkan untuk masuk.",
    contact_support: "hubungi dukungan",
    recovery_codes_copied: "Kode pemulihan disalin",
    recovery_code_copied: "Kode pemulihan disalin",
    click_eye_reveal: "Klik ikon mata untuk menampilkan kode terlebih dahulu",
    continue_without_download: "Lanjutkan tanpa mengunduh",
    please_enter_recovery_email:
      "Masukkan email pemulihan. Anda dapat menggunakannya untuk mengakses kembali akun jika lupa kata sandi.",
    please_enter_valid_email:
      "Masukkan alamat email yang valid, misalnya nama@example.com.",
    recovery_email_conflict:
      "Alamat tersebut sudah melindungi jumlah maksimum 20 akun Aster. Gunakan alamat lain.",
    failed_save_recovery_email:
      "Email pemulihan tidak dapat disimpan. Coba lagi. Pengaturan pemulihan Anda saat ini tidak berubah.",
    recovery_phrase_title: "Simpan frasa pemulihan",
    recovery_phrase_desc:
      "Ke-12 kata ini adalah satu-satunya cara untuk memulihkan akun dan seluruh email terenkripsi jika Anda lupa kata sandi. Catat kata-kata sesuai urutannya dan simpan di tempat yang aman serta luring.",
    recovery_phrase_copied: "Frasa pemulihan disalin",
    recovery_phrase_reveal:
      "Klik ikon mata untuk menampilkan frasa terlebih dahulu",
    recovery_phrase_saved_checkbox:
      "Saya sudah menyimpan frasa pemulihan di tempat yang aman",
    recovery_phrase_skip_warning:
      "Tanpa frasa pemulihan, jika Anda lupa kata sandi, email terenkripsi dan alias Anda akan hilang selamanya. Lanjutkan tanpa menyimpannya?",
    recovery_phrase_confirm_title: "Konfirmasi frasa pemulihan",
    recovery_phrase_confirm_desc:
      "Pilih kata yang benar untuk mengonfirmasi bahwa Anda telah menyimpan frasa tersebut.",
    recovery_phrase_confirm_word_prompt: "Kata nomor {n}",
    recovery_phrase_confirm_error:
      "Ada satu atau beberapa kata yang tidak cocok. Periksa frasa yang Anda simpan, lalu coba lagi.",
    recovery_phrase_skip_check:
      "Saya sudah menyimpannya, lewati pemeriksaan ini",
    forgot_method_full_restore: "Pemulihan penuh",
    forgot_method_access_only: "Akses saja",
    forgot_method_phrase_title: "Gunakan frasa pemulihan",
    forgot_method_phrase_desc:
      "Masukkan frasa yang terdiri dari 12 kata. Semua email, alias, dan pengaturan akan dipulihkan.",
    forgot_method_code_title: "Gunakan kode pemulihan",
    forgot_method_code_desc:
      "Masukkan salah satu kode pemulihan ASTER Anda. Semua email, alias, dan pengaturan akan dipulihkan.",
    forgot_method_email_title: "Kirim tautan pengaturan ulang melalui email",
    forgot_method_email_desc:
      "Dapatkan kembali akses ke akun Anda. Email terenkripsi sebelum pengaturan ulang tidak dapat dibaca lagi kecuali Anda menemukan frasa atau kode pemulihan di kemudian hari.",
    phrase_recovery_failed:
      "Frasa ini tidak cocok dengan akun tersebut. Periksa kata-kata dan alamat emailnya.",
    reset_second_factor_title: "Konfirmasikan identitas Anda",
    reset_second_factor_description:
      "Akun ini menggunakan autentikasi dua faktor. Verifikasikan faktor kedua sebelum mengatur ulang kata sandi.",
    reset_second_factor_backup_description:
      "Masukkan salah satu kode cadangan untuk melanjutkan.",
    reset_second_factor_key_description:
      "Gunakan kunci keamanan atau passkey yang terdaftar pada akun ini untuk melanjutkan.",
    reset_second_factor_use_key: "Gunakan kunci keamanan",
    reset_second_factor_use_key_button: "Lanjutkan dengan kunci keamanan",
    no_ads_no_tracking: "Tanpa iklan, tanpa pelacakan",
    use_8_characters: "Gunakan setidaknya 8 karakter",
    try_12_characters: "Coba gunakan 12 karakter atau lebih agar lebih aman",
    mix_case: "Gabungkan huruf kapital dan huruf kecil",
    add_numbers: "Tambahkan angka",
    password_weak: "Lemah",
    password_fair: "Cukup",
    password_good: "Baik",
    password_strong: "Kuat",
    please_enter_email_address: "Masukkan alamat email Anda.",
    please_enter_recovery_code: "Masukkan salah satu kode pemulihan Anda.",
    invalid_recovery_code:
      "Kode tersebut tidak cocok dengan akun ini. Periksa daftar kode yang Anda simpan dan masukkan kembali. Spasi dan huruf besar-kecil tidak berpengaruh.",
    recovery_locked_out:
      "Terlalu banyak percobaan pemulihan dilakukan pada akun ini. Anda dapat mencoba lagi dalam {{time}}. Tidak ada kode yang digunakan, jadi semua kode Anda masih tersedia.",
    invalid_backup_code:
      "Kode cadangan tersebut tidak cocok. Setiap kode hanya dapat digunakan sekali, jadi coba kode berikutnya yang belum digunakan dari daftar Anda.",
    new_password_placeholder: "Kata sandi baru",
    confirm_password_placeholder: "Konfirmasi kata sandi",
    email_address_placeholder: "Alamat email",
    recovery_failed:
      "Pemulihan akun tidak dapat diselesaikan. Mulai dari awal, lalu coba lagi. Akun Anda tidak berubah.",
    add_special_characters: "Tambahkan karakter khusus (!@#$%)",
    recovery_code_retired:
      "Kode pemulihan ini berasal dari set lama yang tidak berlaku lagi. Masukkan kode dari set terbaru Anda.",
    recovery_backup_older:
      "Kode pemulihan ini membuka cadangan yang lebih lama dari kunci akun Anda. Masukkan kode dari set terbaru Anda.",
    recovery_codes_start_with_aster:
      "Kode pemulihan memiliki format ASTER-XXXX-XXXX-XXXX-XXXX. Kode lama berbentuk ASTER-XXXX-XXXX-XXXX. Periksa kode, lalu masukkan kembali.",
    verifying_recovery_code: "Memverifikasi kode pemulihan...",
    recovery_session_expired:
      "Sesi pemulihan ini sudah berakhir. Mulai proses pemulihan lagi. Akun Anda tidak berubah.",
    recovery_code_incomplete:
      "Kode ini kurang beberapa karakter. Masukkan kode lengkap persis seperti di daftar yang Anda simpan.",
    recovery_already_finished:
      "Pemulihan ini sudah selesai, mungkin di jendela lain. Masuk dengan sandi baru Anda, atau masukkan kode pemulihan lain.",
    recovery_enter_address: "Masukkan alamat Aster Anda.",
    recovery_password_changed: "Sandi baru Anda sudah diatur.",
    recovery_codes_lost_body:
      "Halaman ini dimuat ulang, sehingga kode pemulihan baru Anda tidak dapat ditampilkan lagi. Setelah masuk, buat set kode pemulihan baru di pengaturan keamanan Anda.",
    recovering_account_data: "Memulihkan data akun...",
    generating_new_encryption_keys: "Membuat kunci enkripsi baru...",
    creating_new_recovery_codes: "Membuat kode pemulihan baru...",
    encrypting_vault_new_password:
      "Mengenkripsi brankas dengan kata sandi baru...",
    creating_new_recovery_backup: "Membuat cadangan pemulihan baru...",
    saving_new_credentials: "Menyimpan kredensial baru...",
    recover_your_account: "Pulihkan akun Anda",
    enter_email_associated: "Masukkan alamat akun yang ingin Anda pulihkan.",
    back_to_sign_in: "Kembali ke halaman masuk",
    email_me_reset_link: "Kirim tautan pengaturan ulang melalui email",
    reset_link_sent_title: "Periksa email Anda",
    resend_reset_link: "Kirim ulang tautan",
    reset_link_sent_desc:
      "Jika akun ini memiliki email pemulihan terverifikasi, Aster telah mengirimkan tautan pengaturan ulang ke alamat tersebut. Tautan berlaku selama 30 menit. Jika email tidak ditemukan, periksa folder spam.",
    sending_reset_link: "Mengirim tautan pengaturan ulang...",
    reset_your_password: "Atur ulang kata sandi",
    reset_choose_new_password: "Pilih kata sandi baru untuk akun Anda.",
    reset_current_password: "Kata sandi saat ini",
    reset_current_password_keeps_keys:
      "Masukkan kata sandi saat ini agar kunci enkripsi Anda tetap sama dan email tetap dapat dibaca. Jika Anda tidak mengingatnya, gunakan kode pemulihan.",
    reset_current_password_required:
      "Masukkan kata sandi saat ini atau gunakan kode pemulihan.",
    reset_legacy_login_salt:
      "Agar email lama tetap dapat dibuka dengan kata sandi saat ini, buka tautan pengaturan ulang ini di perangkat yang pernah Anda gunakan dengan Aster. Jika tidak bisa, gunakan kode pemulihan.",
    reset_lost_everything: "Saya kehilangan kata sandi dan kode pemulihan",
    reset_remember_password: "Saya masih ingat kata sandi",
    reset_lost_everything_warning:
      "Tanpa kata sandi atau kode pemulihan, Aster tidak dapat membuka kunci enkripsi Anda. Pengaturan ulang akan membuat kunci baru, dan email yang sudah ada tidak dapat dibaca lagi kecuali Anda menemukan kata sandi lama atau kode pemulihan.",
    reset_lost_everything_confirm:
      "Saya memahami bahwa email yang sudah ada tidak akan dapat dibaca lagi",
    reset_lost_everything_confirm_required:
      "Untuk mengatur ulang tanpa kata sandi, konfirmasikan bahwa Anda memahami email yang sudah ada tidak akan dapat dibaca lagi.",
    reset_current_password_optional: "Kata sandi saat ini (opsional)",
    reset_current_password_hint:
      "Jika Anda ingat kata sandi saat ini, masukkan di sini agar email lama tetap dapat diakses setelah masuk. Jika dikosongkan, Anda dapat membuka email lama nanti dengan kode pemulihan.",
    reset_unlocking_earlier_mail: "Membuka kunci email lama...",
    reset_use_recovery_code: "Gunakan kode pemulihan",
    reset_new_codes_desc:
      "Simpan kode ini di tempat yang aman. Simpan juga kode lama Anda karena salah satunya dapat digunakan untuk membuka email lama setelah Anda masuk.",
    reset_invalid_or_expired:
      "Tautan pengaturan ulang ini tidak valid atau sudah kedaluwarsa. Minta tautan baru.",
    request_new_reset_link: "Minta tautan pengaturan ulang baru",
    set_new_password: "Tetapkan kata sandi baru",
    resetting_password: "Mengatur ulang kata sandi...",
    enter_recovery_code: "Masukkan kode pemulihan",
    enter_recovery_code_desc:
      "Masukkan salah satu kode pemulihan yang Anda simpan saat membuat akun.",
    create_new_password: "Buat kata sandi baru",
    choose_strong_password: "Pilih kata sandi yang kuat untuk akun Anda",
    recovering_your_account: "Memulihkan akun Anda",
    please_dont_close:
      "Biarkan jendela ini tetap terbuka selama Aster memulihkan akun Anda.",
    save_new_recovery_codes: "Simpan kode pemulihan baru",
    old_codes_invalidated:
      "Kode pemulihan lama Anda tidak lagi berlaku. Simpan rangkaian kode baru ini di tempat yang aman sebelum menutup jendela.",
    n_recovery_codes: "{{count}} kode pemulihan",
    recovery_code_already_used:
      "Kode tersebut sudah digunakan. Setiap kode hanya dapat digunakan sekali, jadi masukkan kode lain dari daftar yang Anda simpan.",
    recovery_code_replaced:
      "Kode tersebut berasal dari rangkaian lama yang sudah Anda ganti. Masukkan kode dari daftar terbaru yang Anda simpan.",
    try_another_way: "Coba cara lain",
    recovery_email_label: "Alamat Aster",
    recovery_domain_hint: "Pilih domain yang sesuai dengan akun Anda.",
    recovery_code_label: "Kode pemulihan",
    recovery_code_hint:
      "Setiap kode hanya dapat digunakan sekali. Format kode: ASTER-XXXX-XXXX-XXXX-XXXX. Kode lama berbentuk ASTER-XXXX-XXXX-XXXX.",
    change_account: "Gunakan alamat lain",
    change_account_desc: "Pulihkan akun Aster yang berbeda.",
    support_step_title: "Hubungi dukungan",
    support_step_desc:
      "Aster tidak dapat membaca data terenkripsi Anda, sehingga tidak ada yang dapat membukanya tanpa kode pemulihan atau email pemulihan. Dukungan dapat memeriksa akun Anda dan membantu menjelaskan langkah selanjutnya.",
    support_email_action: "Kirim email ke dukungan",
    support_help_center: "Kunjungi pusat bantuan",
    other_ways_title: "Pilih metode pemulihan",
    other_ways_desc: "Pilih cara untuk mendapatkan kembali akses ke akun Anda.",
    other_way_code_title: "Gunakan kode pemulihan",
    other_way_code_desc: "Masukkan salah satu kode yang Anda simpan.",
    other_way_email_title: "Atur ulang dengan email pemulihan",
    other_way_email_desc:
      "Aster akan mengirimkan tautan ke email pemulihan agar Anda dapat memilih kata sandi baru.",
    other_way_none_title: "Saya tidak memiliki satu pun dari opsi ini",
    other_way_none_desc:
      "Hubungi dukungan untuk mendapatkan bantuan selanjutnya.",
    reset_account_title: "Atur ulang dengan email pemulihan",
    reset_account_desc:
      "Aster akan mengirimkan tautan ke email pemulihan Anda. Buka tautan tersebut untuk memilih kata sandi baru. Email lama tetap terenkripsi sampai Anda membukanya dengan kode pemulihan atau kata sandi sebelumnya.",
    send_reset_link: "Kirim tautan pengaturan ulang",
    print_codes: "Cetak",
    codes_copied: "Kode disalin.",
    i_saved_these_codes: "Saya sudah menyimpan kode ini",
    recovered_account_address:
      "Alamat akun Anda adalah {{address}}. Gunakan alamat ini untuk masuk.",
    review_security_title: "Periksa keamanan akun",
    review_security_desc:
      "Kata sandi Anda telah diubah dan akun berhasil dipulihkan.",
    review_devices_signed_out: "Perangkat lain telah dikeluarkan.",
    review_two_step_off: "Verifikasi dua langkah nonaktif.",
    review_turn_on: "Aktifkan",
    review_recovery_email_kept: "Email pemulihan Anda masih terpasang.",
    review_no_recovery_email: "Tidak ada email pemulihan.",
    review_add: "Tambahkan",
    recovery_previous_password_placeholder: "Masukkan kata sandi sebelumnya",
    recovery_previous_password_body:
      "Kunci enkripsi Anda masih dilindungi oleh kata sandi yang digunakan sebelum pengaturan ulang ini. Agar email tetap dapat dibaca, masukkan kata sandi sebelumnya. Kunci Anda tetap sama dan mulai sekarang dilindungi oleh kata sandi baru.",
    recovery_previous_password_required:
      "Masukkan kata sandi sebelumnya atau pilih Saya tidak mengingatnya.",
    recovery_previous_password_incorrect:
      "Kata sandi tersebut tidak dapat membuka kunci enkripsi Anda. Periksa, lalu coba lagi.",
    recovery_previous_password_forgot: "Saya tidak mengingatnya",
    recovery_previous_password_use: "Masukkan kata sandi sebelumnya",
    recovery_previous_password_skipped_warning:
      "Anda mendapatkan kunci enkripsi baru, jadi Anda dapat membaca email yang diterima mulai sekarang. Email lama tetap terkunci sampai Anda memilih Pulihkan data dan memasukkan kata sandi sebelumnya.",
    older_recovery_backup_title: "Gunakan cadangan pemulihan ini?",
    older_recovery_backup_message:
      "Cadangan pemulihan di server mungkin lebih lama daripada yang terakhir disimpan di perangkat ini. Hal ini dapat terjadi jika Anda membuat kode pemulihan atau mereset kata sandi di versi aplikasi yang lebih lama. Jika Anda melanjutkan, semua perangkat Anda akan menggunakan kunci dalam cadangan ini, dan beberapa pesan yang lebih baru mungkin tidak dapat dibuka. Jika Anda tidak melakukannya atau tidak yakin, pilih Batal dan hubungi dukungan.",
    older_recovery_backup_confirm: "Gunakan Cadangan Ini",
    older_recovery_backup_refused:
      "Cadangan pemulihan di server lebih lama daripada yang terakhir disimpan di perangkat ini. Hubungi dukungan untuk mendapatkan bantuan.",
    review_keys_left_locked:
      "Akun Anda memiliki kunci enkripsi baru. Untuk membaca email lama, pilih Pulihkan data di banner dan masukkan kata sandi sebelumnya.",
    review_codes_left: "Tersisa {{count}} kode pemulihan.",
    review_codes_left_one: "Tersisa {{count}} kode pemulihan.",
    review_codes_left_other: "Tersisa {{count}} kode pemulihan.",
    import_mail_step_title: "Bawa email Anda",
    import_mail_step_desc:
      "Pindahkan pesan dari akun lain ke Aster. File yang Anda unggah dienkripsi di perangkat, dan email dari akun yang terhubung dienkripsi oleh server Aster sebelum disimpan.",
    import_mail_skip: "Mulai dengan kotak masuk kosong",
    import_mail_privacy_note:
      "Anda juga dapat mengimpor email nanti dari Pengaturan.",
    password_reset_successful: "Kata sandi berhasil diatur ulang",
    account_recovered_sign_in:
      "Masuk dengan kata sandi baru. Setelah masuk, Anda dapat membuka email lama menggunakan kode pemulihan atau kata sandi sebelumnya.",
    recovery_email_verified: "Email pemulihan terverifikasi",
    recovery_email_verified_desc:
      "Email pemulihan Anda telah diverifikasi dan ditautkan ke akun.",
    verification_failed: "Email Anda tidak dapat diverifikasi.",
    verification_failed_desc:
      "Tautan ini sudah kedaluwarsa atau tidak lagi valid. Kirim email verifikasi baru dari pengaturan akun.",
    go_to_inbox: "Buka kotak masuk",
    check_your_inbox: "Periksa kotak masuk Anda",
    generating_encryption_keys: "Membuat kunci enkripsi...",
    creating_identity_keypair: "Membuat pasangan kunci identitas...",
    creating_signed_prekey: "Membuat kunci pra-tanda tangan...",
    generating_recovery_codes: "Membuat kode pemulihan...",
    encrypting_key_vault: "Mengenkripsi brankas kunci...",
    creating_recovery_backup: "Membuat cadangan pemulihan...",
    preparing_pgp_key: "Menyiapkan kunci PGP...",
    creating_your_account: "Membuat akun Anda...",
    setup_taking_longer:
      "Proses ini memakan waktu lebih lama dari biasanya. Biarkan halaman ini tetap terbuka sampai penyiapan akun selesai.",
    username_taken_during_signup:
      "Alamat ini diambil saat Anda mendaftar. Pilih nama pengguna lain untuk melanjutkan.",
    username_check_rate_limited:
      "Anda memeriksa terlalu banyak alamat. Coba lagi nanti.",
    username_in_use: "Nama pengguna ini sudah digunakan. Coba yang lain.",
    by_continuing: "Dengan melanjutkan, Anda menyetujui",
    copyright: "Hak cipta {{year}} Aster Communications Inc.",
    display_name_optional: "Nama tampilan (opsional)",
    compare_all_features: "Bandingkan semua fitur",
    encryption_keys_local:
      "Kunci pribadi Anda dienkripsi dengan kata sandi Anda di perangkat ini sebelum disimpan, jadi Aster tidak dapat membacanya.",
    optional_backup_email_desc:
      "Tambahkan email pemulihan dari penyedia lain. Opsi ini tidak wajib, tetapi disarankan untuk pemulihan akun.",
    verification_email_sent_to_desc:
      "Kami mengirim tautan verifikasi ke {{email}}. Klik tautan tersebut untuk memverifikasi.",
    waiting_for_verification: "Menunggu verifikasi...",
    resend_verification_email: "Kirim ulang email verifikasi",
    resend_in_seconds: "Kirim ulang dalam {{seconds}} dtk",
    skip_verification: "Lewati verifikasi",
    plan_selection_title: "Pilih paket Anda",
    plan_selection_subtitle:
      "Pilih paket yang sesuai. Anda dapat mengubah atau membatalkannya kapan saja.",
    plan_academic_discount_note:
      "Diskon 30% diterapkan otomatis saat pembayaran setelah email Anda terverifikasi.",
    plan_referral_discount_note:
      "Diskon referral Anda diterapkan otomatis saat pembayaran.",
    plan_referral_discount_percent_note:
      "Diskon referral sebesar {{percent}}% sudah diterapkan di bawah.",
    plan_continue_as_free: "Lanjutkan dengan paket gratis",
    academic_offer_sent:
      "Tautan verifikasi dikirim ke {{ email }}. Klik tautan tersebut; kode diskon akan muncul di Pengaturan, bagian Penagihan.",
    academic_offer_headline: "Mahasiswa atau jurnalis?",
    academic_offer_subline:
      "Dapatkan diskon 30% untuk Star, Nova, dan Supernova selama satu tahun. Mahasiswa: masukkan email universitas Anda dan kami akan mengirim satu tautan verifikasi.",
    academic_offer_cta: "Kirim tautan verifikasi melalui email",
    academic_offer_not_now: "Nanti saja",
    academic_offer_journalist_link: "Saya jurnalis",
    academic_offer_student_link: "Saya mahasiswa",
    academic_offer_sent_title: "Periksa kotak masuk Anda",
    academic_verified_title: "Anda sudah terverifikasi",
    academic_verified_body:
      "Diskon mahasiswa 30% Anda sudah dikonfirmasi. Membuka pilihan paket...",
    academic_verified_continue: "Pilih paket",
    academic_offer_continue: "Lanjutkan",
    academic_offer_j_step1: "Selesaikan pembuatan akun",
    academic_offer_j_step2:
      "Kirim email ke hello@astermail.org dengan kartu pers, halaman staf, atau tautan artikel yang mencantumkan nama Anda",
    academic_offer_j_step3:
      "Kode diskon 30% akan muncul di Pengaturan, bagian Penagihan",
    academic_offer_sending_title: "Mengirim tautan verifikasi",
    academic_offer_sending_body:
      "Mengirim tautan verifikasi diskon 30% ke {{ email }}.",
    offer_welcome_badge_student: "Diskon mahasiswa 30%",
    offer_welcome_badge_journalist: "Diskon jurnalis 30%",
    offer_welcome_headline: "Dapatkan diskon 30%",
    offer_welcome_subline_student:
      "Buat akun gratis, lalu verifikasi email mahasiswa Anda untuk mendapatkan diskon 30% pada paket berbayar selama 12 bulan.",
    offer_welcome_subline_journalist:
      "Buat akun gratis, lalu verifikasi identitas pers Anda untuk mendapatkan diskon 30% pada paket berbayar selama 12 bulan.",
    plan_star_description:
      "Penyimpanan lebih besar, lebih banyak alias, dan hingga 5 domain khusus.",
    plan_nova_description:
      "Penyimpanan lebih besar, domain khusus, dan alias tanpa batas.",
    plan_supernova_description:
      "Penyimpanan maksimum, semua fitur tanpa batas, dan dukungan khusus.",
    plan_duo_description:
      "Penyimpanan terenkripsi bersama dan satu tagihan untuk dua orang.",
    plan_family_description:
      "Penyimpanan terenkripsi bersama dan satu tagihan untuk hingga 6 orang.",
    plan_starter_description:
      "Penyimpanan dan alias tambahan untuk penggunaan pribadi sehari-hari.",
    plan_pro_description:
      "Penyimpanan dan alias yang luas untuk pengguna intensif.",
    plan_view_full_features: "Lihat daftar fitur lengkap",
    plan_footer_reassurance:
      "Semua paket mencakup enkripsi tanpa akses penyedia, tanpa iklan, dan jaminan uang kembali 30 hari. Ubah atau batalkan kapan saja.",
    plan_recommended: "Direkomendasikan",
    plan_select: "Pilih",
    plan_loading: "Memuat paket...",
    verification_success_title: "Email terverifikasi",
    verification_success_desc:
      "Email pemulihan Anda telah diverifikasi. Anda dapat menutup tab ini dan kembali ke jendela sebelumnya.",
    close_this_tab: "Tutup tab ini",
    end_to_end_encrypted: "Terenkripsi ujung ke ujung",
    browser_login_title: "Masuk dengan browser",
    browser_login_desc:
      "Buka Aster Mail di browser, masuk ke Pengaturan, lalu masukkan kode ini untuk menghubungkan ponsel Anda.",
    browser_login_expires_in: "Kedaluwarsa dalam ",
    browser_login_generate_new: "Buat kode baru",
    browser_login_sign_in_password: "Masuk dengan kata sandi",
    log_in: "Masuk",
    welcome_subtitle:
      "Email modern yang terenkripsi untuk Anda dan tidak dapat dibaca orang lain.",
    last_updated: "Terakhir diperbarui: {{date}}",
    backup_email_placeholder: "backup@email.com",
    sign_in_older_method_requested:
      "Server meminta perangkat ini memakai metode masuk yang lebih lama untuk akun Anda, jadi Anda belum masuk. Hal ini seharusnya tidak terjadi kecuali Anda mengubah kata sandi di perangkat lain. Jika Anda mengubahnya, masuk lagi untuk melanjutkan. Jika tidak, jangan masuk di perangkat ini, dan hubungi dukungan.",
    sign_in_enhanced_required:
      "Aster Mail tidak dapat menggunakan perlindungan masuk yang ditingkatkan, jadi Anda belum masuk. Perangkat ini hanya masuk ke akun ini dengan perlindungan yang ditingkatkan. Coba lagi dalam beberapa menit.",
    checkout_link_expired:
      "Tautan masuk ini sudah kedaluwarsa. Masuk dengan nama pengguna dan kata sandi Anda.",
    addresses_step_check_failed:
      "Pemeriksaan keamanan tidak selesai. Coba lagi, atau lewati langkah ini.",
  },

  errors: {
    sending_limited: "Pengiriman dibatasi",
    sending_limited_body: "Kami membatasi pengiriman di akun ini selagi kami meninjau aktivitas yang tidak biasa. Anda tetap dapat membaca, mencari, dan mengekspor semua email Anda.",
    sending_limited_body_verify: "Kami membatasi pengiriman di akun ini selagi kami meninjau aktivitas yang tidak biasa. Anda tetap dapat membaca, mencari, dan mengekspor semua email Anda. Meningkatkan ke paket berbayar akan memverifikasi akun Anda dan mengaktifkan kembali pengiriman.",
    sending_limited_verify_action: "Tingkatkan paket untuk verifikasi",
    alias_removed_for_safety: "Dihapus demi keamanan",
    alias_removed_for_safety_body: "Alias ini dihapus karena tampaknya dapat digunakan untuk menyamar sebagai orang lain.",
    alias_sending_disabled:
      "Pengiriman dari alias ini dinonaktifkan. Aktifkan pengiriman terlebih dahulu untuk menggunakannya.",
    auth_salt_collision:
      "Proses masuk dihentikan karena server mengirim nilai yang tidak aman, sehingga tidak ada data yang dibuka. Hubungi dukungan sebelum mencoba lagi.",
    legacy_login_salt_new_device:
      "Untuk menyelesaikan pembaruan keamanan akun, masuklah dari perangkat yang pernah Anda gunakan dengan Aster. Jika tidak bisa, atur ulang kata sandi menggunakan kunci pemulihan.",
    upload_too_large:
      "File terlalu besar untuk diunggah. Hapus file atau perkecil ukurannya, lalu coba lagi.",
    generic: "Terjadi kesalahan. Coba lagi.",
    failed_remove_reaction: "Reaksi tidak dapat dihapus. Coba lagi.",
    cannot_react_own_message:
      "Anda tidak dapat memberi reaksi pada pesan sendiri.",
    cannot_react_draft:
      "Anda tidak dapat memberi reaksi pada draf atau pesan terjadwal.",
    cannot_react_spam_or_trash:
      "Anda tidak dapat memberi reaksi pada pesan di folder Spam atau Sampah.",
    cannot_react_reply_to:
      "Anda tidak dapat memberi reaksi pada pesan yang memiliki alamat Reply-To.",
    cannot_react_too_many_recipients:
      "Anda tidak dapat memberi reaksi pada pesan dengan lebih dari 20 penerima.",
    cannot_react_bcc:
      "Anda tidak dapat memberi reaksi pada pesan yang menerima Anda melalui BCC.",
    cannot_react_too_many_emojis:
      "Pesan ini sudah mencapai jumlah maksimum reaksi.",
    cannot_react_limit:
      "Anda dapat menambahkan hingga dua reaksi pada sebuah pesan. Untuk menambahkan reaksi lain, hapus salah satu reaksi Anda.",
    cannot_react_no_recipient:
      "Pesan ini tidak memiliki pengirim yang dapat menerima reaksi.",
    cannot_react_require_encryption:
      "Saat pengaturan Wajibkan enkripsi aktif, Anda tidak dapat memberi reaksi pada pesan dari orang di luar Aster.",
    failed_send_reaction: "Reaksi tidak dapat dikirim. Coba lagi.",
    reactions_disabled: "Reaksi dinonaktifkan di pengaturan Anda.",
    network:
      "Tidak dapat terhubung ke server. Periksa koneksi, lalu coba lagi.",
    unauthorized:
      "Anda tidak memiliki izin untuk melakukan tindakan ini. Jika menurut Anda ini keliru, hubungi administrator.",
    not_found:
      "Tidak dapat menemukan item tersebut. Mungkin sudah dipindahkan atau dihapus.",
    validation: "Periksa kolom yang disorot, lalu coba lagi.",
    server: "Terjadi masalah di sisi kami. Coba lagi sebentar lagi.",
    timeout: "Permintaan kehabisan waktu. Periksa koneksi, lalu coba lagi.",
    rate_limit:
      "Anda melakukan tindakan ini terlalu sering. Tunggu sebentar, lalu coba lagi.",
    send_limit_reached:
      "Batas pengiriman harian Anda tercapai. Coba lagi dalam {{time}}. Draf Anda sudah disimpan.",
    pending_email_verification:
      "Periksa email Anda dan klik tautan verifikasi untuk mengaktifkan akun ini.",
    ip_blocked:
      "Terlalu banyak percobaan masuk yang gagal. Tunggu {{time}}, lalu coba lagi. Akun Anda tidak dikunci.",
    invalid_credentials:
      "Email atau kata sandi salah. Coba lagi atau atur ulang kata sandi di astermail.org/reset.",
    invalid_credentials_new_domain:
      "Email atau kata sandi salah. Jika Anda belum beralih ke @aster.me, masuk dengan alamat @astermail.org atau @aster.cx Anda.",
    session_expired:
      "Sesi Anda telah berakhir. Masuk lagi untuk melanjutkan. Data dan draf Anda tersimpan di server.",
    try_again: "Coba lagi.",
    sign_in_domain_unsupported:
      "Masuk menggunakan alamat astermail.org atau aster.cx yang Anda daftarkan. Alamat pada domain milik Anda sendiri tetap mengarah ke akun yang sama.",
    sign_in_domain_unsupported_new_domain:
      "Masuk menggunakan alamat aster.me, astermail.org, atau aster.cx yang Anda daftarkan. Alamat pada domain milik Anda sendiri tetap mengarah ke akun yang sama.",
    invalid_username:
      "Masukkan nama pengguna dengan panjang 3 hingga 40 karakter.",
    enter_password: "Masukkan kata sandi untuk melanjutkan.",
    password_too_long:
      "Kata sandi ini terlalu panjang. Gunakan kata sandi yang lebih pendek.",
    account_not_found:
      "Tidak dapat menemukan akun dengan nama tersebut. Periksa ejaannya atau atur ulang kata sandi di astermail.org/reset.",
    login_failed: "Anda tidak dapat masuk. Coba lagi. Akun Anda tidak dikunci.",
    decrypt_failed:
      "Kata sandi tersebut tidak dapat membuka kunci Anda di perangkat ini. Coba lagi. Jika tetap gagal, gunakan kode pemulihan di astermail.org/reset. Data di server tidak berubah.",
    an_error_occurred: "Terjadi kesalahan. Coba lagi.",
    failed_to_block_sender: "Pengirim ini tidak dapat diblokir. Coba lagi.",
    failed_to_snooze:
      "Email ini tidak dapat ditunda. Coba lagi. Email tersebut masih ada di kotak masuk.",
    ghost_alias_not_found:
      "Tidak dapat menemukan alias samaran untuk utas ini.",
    failed_to_resolve_ghost_alias:
      "Alias samaran untuk utas ini tidak dapat dimuat. Coba lagi.",
    ghost_alias_rate_limit:
      "Anda sudah menggunakan semua alias samaran untuk bulan ini. Untuk mendapatkan lebih banyak, tingkatkan paket atau tunggu hingga kuota bulanan diatur ulang.",
    ghost_alias_already_exists: "Alias samaran ini sudah ada di akun Anda.",
    failed_to_create_ghost_alias:
      "Alias samaran ini tidak dapat disimpan. Coba lagi. Alias lainnya tidak berubah.",
    ghost_expiry_extend_only:
      "Masa berlaku alias samaran hanya dapat diperpanjang, bukan dipersingkat.",
    ghost_expiry_update_failed:
      "Masa berlaku tidak dapat diperbarui. Coba lagi.",
    failed_to_activate_ghost_mode:
      "Ghost Mode tidak dapat diaktifkan. Coba lagi.",
    failed_to_queue_email:
      "Email ini tidak dapat dimasukkan ke antrean pengiriman. Coba lagi. Draf Anda sudah disimpan.",
    failed_to_send_queued:
      "Email ini tidak dapat dikirim. Coba lagi. Draf Anda sudah disimpan.",
    failed_to_send_external_queued:
      "Email ini tidak dapat dikirim melalui akun eksternal yang terhubung. Coba lagi. Draf Anda sudah disimpan.",
    authentication_failed:
      "Anda tidak dapat masuk. Coba lagi. Akun Anda tidak dikunci.",
    failed_to_snooze_email:
      "Email ini tidak dapat ditunda. Coba lagi. Email tersebut masih ada di kotak masuk.",
    failed_to_snooze_emails: "Email-email ini tidak dapat ditunda. Coba lagi.",
    failed_to_unsnooze_email:
      "Email ini tidak dapat dikembalikan ke kotak masuk. Coba lagi.",
    failed_to_list_snoozed:
      "Email yang ditunda tidak dapat dimuat. Coba lagi. Email tersebut tetap aman di server.",
    auth_required: "Masuk untuk melanjutkan.",
    no_permission:
      "Anda tidak memiliki izin untuk melakukan tindakan ini. Jika menurut Anda ini keliru, hubungi administrator.",
    invalid_request:
      "Permintaan tidak dapat diproses. Muat ulang halaman, lalu coba lagi.",
    conflict:
      "Item ini sudah diubah di tempat lain. Segarkan halaman untuk melihat versi terbaru.",
    rate_limited:
      "Anda melakukan tindakan ini terlalu sering. Tunggu sebentar, lalu coba lagi.",
    internal_error: "Terjadi masalah di sisi kami. Coba lagi sebentar lagi.",
    connection_failed:
      "Tidak dapat terhubung ke server. Periksa koneksi, lalu coba lagi.",
    request_timeout:
      "Permintaan kehabisan waktu. Periksa koneksi, lalu coba lagi.",
    unexpected_error: "Terjadi kesalahan. Coba lagi.",
    encryption_keys_not_loaded:
      "Kunci privat Anda terkunci di perangkat ini. Masukkan kata sandi untuk membukanya. Kunci di server tidak berubah.",
    session_expired_reenter:
      "Sesi Anda telah berakhir. Masukkan kata sandi untuk melanjutkan. Pekerjaan Anda sudah disimpan.",
    encryption_keys_unavailable:
      "Kunci privat Anda terkunci di perangkat ini. Masukkan kata sandi untuk membukanya. Kunci di server tidak berubah.",
    crypto_module_unavailable:
      "Modul enkripsi tidak dapat dimuat di perangkat ini. Muat ulang halaman. Jika masalah berlanjut, periksa koneksi.",
    ratchet_key_generation_failed:
      "Kunci enkripsi tidak dapat dibuat di perangkat ini, sehingga akun Anda belum dibuat. Coba lagi dan muat ulang halaman jika masalah berlanjut.",
    session_expired_send:
      "Sesi Anda berakhir sebelum email ini terkirim. Masuk lagi untuk mengirimnya. Draf Anda sudah disimpan.",
    send_verification_required:
      "Selesaikan verifikasi untuk mengirim email ini. Draf Anda sudah disimpan.",
    failed_encrypt_envelope:
      "Email ini tidak dapat diamankan untuk dikirim. Coba lagi. Draf Anda sudah disimpan.",
    pgp_attachments_too_large:
      "Lampiran ini terlalu besar untuk dienkripsi dengan kunci PGP penerima. Agar email dapat dikirim, total ukuran lampiran harus di bawah {{size}}. Draf Anda sudah disimpan.",
    failed_pgp_encrypt:
      "Email ini tidak dapat dienkripsi dengan kunci PGP penerima. Coba lagi. Draf Anda sudah disimpan.",
    no_authenticated_account:
      "Tidak ditemukan akun yang sedang masuk di perangkat ini. Masuk untuk melanjutkan.",
    daily_limit_reached:
      "Batas pengiriman harian Anda tercapai. Coba lagi dalam {{time}}. Draf Anda sudah disimpan.",
    that_provider: "penyedia tersebut",
    too_many_recipients:
      "Pesan ini memiliki terlalu banyak penerima. Akun Anda dapat mengirim ke {{max}} penerima sekaligus, dan batas tersebut meningkat selama minggu pertama. Kirim dalam beberapa kelompok yang lebih kecil. Draf Anda sudah disimpan.",
    recipient_concentration:
      "Anda mencapai batas per jam untuk pengiriman ke alamat di {{domain}}. Mengirim begitu banyak pesan sekaligus ke satu penyedia dapat menyebabkan server email kami diblokir. Coba lagi dalam {{time}}. Draf Anda sudah disimpan.",
    attachments_too_large:
      "Total ukuran lampiran melebihi {{size}}, yaitu batas untuk satu pesan pada paket Anda. Hapus atau perkecil salah satu file agar email dapat dikirim. Draf Anda sudah disimpan.",
    too_many_attachments:
      "Pesan ini memiliki lebih dari {{max}} lampiran, melebihi batas untuk satu pesan. Hapus beberapa lampiran agar email dapat dikirim. Draf Anda sudah disimpan.",
    failed_send_email:
      "Email ini tidak dapat dikirim. Coba lagi. Draf Anda sudah disimpan.",
    cannot_send_no_keys:
      "Enkripsi wajib aktif, tetapi Aster tidak memiliki kunci untuk {{recipients}}. Minta penerima membagikan kunci atau nonaktifkan Wajibkan enkripsi di Pengaturan. Draf Anda sudah disimpan.",
    sender_address_refused:
      "Aster tidak dapat mengirim pesan ini dari alamat pada kolom Dari. Pilih alamat lain untuk mengirimnya. Draf Anda sudah disimpan.",
    cannot_send_no_recipient_keys:
      "Enkripsi wajib aktif, tetapi tidak satu pun penerima memiliki kunci yang tersimpan. Minta mereka membagikan kunci atau nonaktifkan Wajibkan enkripsi di Pengaturan. Draf Anda sudah disimpan.",
    recipient_keys_unavailable:
      "Kunci enkripsi untuk {{recipients}} tidak tersedia. Pastikan alamatnya benar, lalu coba lagi. Draf Anda sudah disimpan.",
    recipient_not_on_aster:
      "Tidak ada akun Aster Mail yang menggunakan {{recipients}}. Periksa ejaannya, lalu coba lagi. Draf Anda sudah disimpan.",
    post_quantum_unavailable:
      "Aster melindungi pesan antar akun Aster dengan enkripsi pascakuantum, tetapi {{recipients}} belum menerbitkan kunci pascakuantum. Minta mereka membuka Aster atau memperbarui aplikasinya, lalu coba lagi. Draf Anda sudah disimpan.",
    post_quantum_unverified:
      "Aster melindungi pesan antar akun Aster dengan enkripsi pascakuantum, tetapi tidak dapat mengonfirmasi kunci pascakuantum untuk {{recipients}}. Coba lagi sebentar lagi, atau minta mereka membuka Aster. Draf Anda sudah disimpan.",
    post_quantum_downgraded:
      "{{recipients}} memublikasikan kunci pascakuantum, tetapi Aster tidak menemukan satu pun yang dapat dikonfirmasi untuk pesan ini. Hal ini dapat disebabkan oleh masalah server atau manipulasi saat pencarian kunci. Coba lagi nanti. Draf Anda sudah disimpan.",
    cannot_send_no_recovery_key:
      "Aster belum dapat mengirim pesan ini karena akun penerima tidak memiliki kunci yang diperlukan untuk membacanya. Minta penerima membuka Aster di perangkat mana pun atau memperbarui aplikasinya agar kunci tersebut diperbarui, lalu coba lagi. Draf Anda sudah disimpan.",
    message_password_too_weak:
      "Kata sandi pesan terlalu lemah, sehingga pesan tidak dikirim. Gunakan setidaknya 12 karakter dan sertakan angka, simbol, atau kombinasi huruf kapital dan huruf kecil.",
    recipient_key_untrusted:
      "Kunci enkripsi penerima berubah, sehingga pesan tidak dikirim. Untuk mengirimnya, konfirmasikan perubahan tersebut dengan penerima melalui cara lain, lalu pilih Percayai kunci baru.",
    recipient_key_unconfirmed:
      "Perangkat ini belum mengonfirmasi kunci enkripsi penerima, jadi pesan tidak dikirim. Untuk mengirimnya, coba lagi, bandingkan sidik jari kunci dengan orang tersebut melalui cara lain, lalu pilih Percayai kunci.",
    recipient_handshake_weaker:
      "Kunci enkripsi penerima kini memberikan perlindungan yang lebih lemah daripada sebelumnya, sehingga pesan tidak dikirim. Minta penerima membuka Aster atau memperbarui aplikasinya, lalu coba lagi.",
    recipient_key_unchecked:
      "Nomor keamanan penerima perlu dibandingkan lagi, sehingga pesan tidak dikirim. Buka kontaknya, pilih nomor keamanan, lalu bandingkan nomornya. Draf Anda tersimpan.",
    recipient_verification_unreadable:
      "Verifikasi nomor keamanan tersimpan milik penerima tidak dapat dibaca di perangkat ini, sehingga pesan tidak dikirim. Buka kontaknya, pilih nomor keamanan, lalu hapus verifikasi. Draf Anda tersimpan.",
    recipient_key_unreadable:
      "Kunci enkripsi penerima yang tersimpan tidak dapat dibaca di perangkat ini, sehingga pesan tidak dikirim. Untuk mengirimnya, konfirmasikan kunci tersebut dengan penerima melalui cara lain, lalu pilih Percayai kunci baru.",
    conversation_state_unconfirmed:
      "Status enkripsi terbaru untuk percakapan ini tidak dapat dikonfirmasi, sehingga pesan tidak dikirim. Periksa koneksi, lalu coba lagi. Draf Anda telah disimpan.",
    conversation_state_storage_failed:
      "Status enkripsi percakapan ini tidak dapat dibaca atau disimpan di perangkat ini, sehingga pesan tidak dikirim. Kirim ulang pesan. Draf Anda telah disimpan.",
    conversation_state_busy:
      "Jendela atau perangkat lain memperbarui percakapan ini saat Anda mengirim, sehingga pesan tidak dikirim. Kirim ulang pesan. Draf Anda telah disimpan.",
    recipient_bundle_unreadable:
      "Kunci enkripsi yang dipublikasikan penerima tidak dapat dibaca, sehingga pesan tidak dikirim. Coba lagi nanti. Draf Anda telah disimpan.",
    conversation_state_missing:
      "Status enkripsi untuk percakapan ini tidak ada di server, sehingga pesan tidak dikirim. Keluar lalu masuk lagi untuk memulihkannya. Draf Anda telah disimpan.",
    key_trust_check_failed:
      "Kunci enkripsi penerima tidak dapat diperiksa, sehingga pesan tidak dikirim. Periksa koneksi, lalu coba lagi.",
    recipient_classification_unavailable:
      "Cara pengiriman ke {{recipients}} tidak dapat dipastikan. Periksa koneksi, lalu coba lagi.",
    failed_send_external:
      "Email ini tidak dapat dikirim melalui akun eksternal yang terhubung. Coba lagi. Draf Anda sudah disimpan.",
    failed_queue_email:
      "Email ini tidak dapat dimasukkan ke antrean pengiriman. Coba lagi. Draf Anda sudah disimpan.",
    no_active_account:
      "Tidak ditemukan akun yang sedang masuk di perangkat ini. Masuk untuk melanjutkan.",
    failed_queue_reply:
      "Balasan ini tidak dapat dimasukkan ke antrean pengiriman. Coba lagi. Draf Anda sudah disimpan.",
    no_recipients: "Tambahkan setidaknya satu penerima sebelum mengirim.",
    failed_queue_forward:
      "Email terusan ini tidak dapat dimasukkan ke antrean pengiriman. Coba lagi. Draf Anda sudah disimpan.",
    failed_send:
      "Email ini tidak dapat dikirim. Coba lagi. Draf Anda sudah disimpan.",
    send_unconfirmed:
      "Aster tidak dapat memastikan apakah email ini sudah terkirim. Periksa folder Terkirim sebelum mencoba lagi. Draf Anda sudah disimpan.",
    scheduled_unverifiable:
      "Status email terjadwal ini tidak dapat diverifikasi, sehingga Anda hanya dapat membatalkannya.",
    scheduled_may_have_sent:
      "Email terjadwal ini tidak dibatalkan karena mungkin sudah terkirim. Periksa folder Terkirim.",
    incorrect_password: "Kata sandi salah. Coba lagi. Akun Anda tidak dikunci.",
    no_keys_available:
      "Kunci privat Anda terkunci di perangkat ini. Masukkan kata sandi untuk membukanya. Kunci di server tidak berubah.",
    session_expired_login:
      "Sesi Anda telah berakhir. Masuk lagi untuk melanjutkan. Data dan draf Anda tersimpan di server.",
    saved_accounts_unavailable:
      "Aster tidak dapat membaca akun tersimpan Anda saat ini. Akun tersebut masih ada di perangkat ini.",
    session_identity_mismatch:
      "Perangkat ini masuk ke akun yang berbeda, sehingga Aster mengeluarkan Anda agar kedua akun tetap terpisah. Masuk lagi. Data Anda tidak berubah.",
    vault_rolled_back:
      "Server mengirim salinan kunci enkripsi yang lebih lama daripada salinan yang terakhir digunakan di perangkat ini, sehingga Aster Mail tidak menggunakannya. Hubungi dukungan untuk mendapatkan bantuan.",
    key_material_unavailable:
      "Kunci privat Anda terkunci di perangkat ini. Masukkan kata sandi untuk membukanya. Kunci di server tidak berubah.",
    storage_compromised:
      "Data terenkripsi di perangkat ini tidak sesuai dengan yang diharapkan Aster, yang dapat menandakan adanya manipulasi. Keluar, lalu masuk kembali. Jika peringatan muncul lagi, segera hubungi hello@astermail.org. Data di server tidak berubah.",
    registration_failed:
      "Pendaftaran tidak selesai dan akun belum dibuat. Mulai dari awal, lalu coba lagi.",
    registration_cancelled: "Pendaftaran dibatalkan",
    authentication_failed_webauthn:
      "Anda tidak dapat masuk dengan passkey. Coba lagi atau gunakan metode verifikasi lain.",
    passkey_sign_in_not_found:
      "Proses masuk dengan passkey dibatalkan atau passkey untuk akun ini tidak ditemukan. Coba lagi atau gunakan metode verifikasi lain.",
    passkey_sign_in_timed_out:
      "Proses masuk dengan passkey kehabisan waktu. Coba lagi dan konfirmasikan di perangkat saat diminta.",
    passkey_sign_in_not_supported:
      "Browser ini tidak dapat menggunakan passkey di halaman ini. Coba browser lain atau gunakan metode verifikasi lain.",
    authentication_cancelled: "Autentikasi dibatalkan",
    alias_empty: "Masukkan nama alias.",
    alias_too_short: "Gunakan setidaknya 3 karakter.",
    alias_too_long: "Gunakan maksimal 64 karakter.",
    alias_consecutive_dots: "Alias tidak boleh memiliki dua titik berurutan.",
    alias_numeric_only: "Nama alias tidak boleh hanya terdiri dari angka.",
    alias_not_available: "Alias ini sudah digunakan. Coba nama lain.",
    alias_invalid_chars:
      "Gunakan hanya huruf, angka, titik, garis bawah, dan tanda hubung.",
    domain_empty: "Masukkan nama domain.",
    domain_too_long:
      "Domain ini terlalu panjang. Gunakan nama yang lebih pendek.",
    domain_reserved:
      "Anda tidak dapat menggunakan astermail.org atau aster.cx di sini. Gunakan domain lain milik Anda.",
    domain_reserved_new_domain:
      "Anda tidak dapat menggunakan aster.me, astermail.org, atau aster.cx di sini. Gunakan domain lain milik Anda.",
    domain_invalid_format: "Masukkan domain yang valid.",
    domain_invalid_label:
      "Salah satu bagian domain ini terlalu panjang atau terlalu pendek. Periksa domain, lalu coba lagi.",
    domain_invalid_chars:
      "Domain ini berisi karakter yang tidak diizinkan. Periksa ejaannya, lalu coba lagi.",
    address_empty: "Masukkan bagian alamat sebelum tanda @.",
    address_too_short: "Masukkan setidaknya satu karakter.",
    address_too_long: "Gunakan maksimal 64 karakter.",
    address_invalid_chars:
      "Gunakan hanya huruf, angka, titik, garis bawah, dan tanda hubung.",
    address_consecutive_dots:
      "Alamat tidak boleh memiliki dua titik berurutan.",
    address_numeric_only: "Alamat tidak boleh hanya terdiri dari angka.",
    max_accounts:
      "Anda dapat masuk ke maksimal {{max}} akun sekaligus. Hapus salah satu akun untuk menambahkan akun lain.",
    account_already_added:
      "Akun ini sudah masuk di perangkat. Beralihlah ke akun tersebut dari menu akun.",
    client_upgrade_required:
      "Untuk terus menggunakan akun, perbarui Aster Mail ke versi terbaru.",
    failed_encrypt_draft:
      "Draf ini tidak dapat disimpan dengan aman di perangkat. Coba lagi. Teks Anda masih ada di editor.",
    failed_decrypt_draft:
      "Draf ini tidak dapat dibuka di perangkat. Keluar, lalu masuk kembali dan coba lagi.",
    version_conflict:
      "Item ini sudah diubah di tempat lain. Segarkan halaman untuk melihat versi terbaru.",
    file_too_large:
      "Ukuran file ini {{size}} MB, melebihi batas {{limit}} MB. Coba gunakan file yang lebih kecil.",
    no_emails_in_mbox:
      "File MBOX ini tidak berisi email yang dapat dibaca. Coba ekspor lain.",
    no_emails_in_pst:
      "File PST ini tidak berisi email yang dapat dibaca. Coba ekspor lain.",
    no_data_in_csv: "File CSV ini tidak memiliki baris data. Coba file lain.",
    email_skipped_size:
      "Email {{number}} dilewati karena melebihi batas {{limit}} MB. Proses impor lainnya tetap dilanjutkan.",
    failed_parse_email:
      "Email {{number}} tidak dapat dibaca: {{error}}. Proses impor lainnya tetap dilanjutkan.",
    failed_parse_pst:
      "Sebuah pesan di file PST ini tidak dapat dibaca: {{error}}. Ekspor dari Outlook sebagai MBOX.",
    pst_conversion_required:
      "Aster tidak dapat membaca file PST secara langsung. Untuk mengimpor email, ekspor dari Outlook sebagai MBOX atau file EML terpisah.",
    failed_parse_pst_file:
      "File PST ini tidak dapat dibaca: {{error}}. Ekspor dari klien email Anda sebagai MBOX, lalu coba lagi.",
    no_valid_emails_csv:
      "Tidak ditemukan email yang dapat digunakan dalam CSV ini. File harus memiliki kolom seperti from, to, subject, body, dan date. Periksa judul kolom, lalu coba lagi.",
    failed_parse_csv:
      "File CSV ini tidak dapat dibaca: {{error}}. Periksa file, lalu coba lagi.",
    failed_parse_eml:
      "File EML ini tidak dapat dibaca: {{error}}. Periksa file, lalu coba lagi.",
    row_skipped:
      "Baris {{number}} dilewati karena tidak memiliki kolom wajib. Proses impor lainnya tetap dilanjutkan.",
    emails_skipped_invalid:
      "{{count}} email dilewati karena tidak memiliki pengirim atau isi pesan. Email lainnya berhasil diimpor.",
    unrecognized_format:
      "Aster tidak dapat membaca {{name}}. Format yang didukung adalah MBOX, EML, CSV, dan PST. Simpan file dalam salah satu format tersebut, lalu coba lagi.",
    unknown_error: "Terjadi kesalahan. Coba lagi.",
    health_check_failed: "Diagnostik tidak selesai. Coba lagi.",
    unexpected_health_check_error:
      "Terjadi kesalahan saat menjalankan diagnostik. Coba lagi.",
    all_emails_rejected:
      "Semua {{count}} email dalam file ini dilewati karena masing-masing tidak memiliki pengirim atau isi pesan, sehingga tidak ada yang diimpor. Periksa ekspor sumber, lalu coba lagi.",
    wrong_vault_password:
      "Kata sandi tersebut tidak dapat membuka kunci Anda di perangkat ini. Coba lagi. Jika tetap gagal, gunakan kode pemulihan di astermail.org/reset. Data di server tidak berubah.",
    vault_tampered:
      "Data terenkripsi di perangkat ini tidak sesuai dengan yang diharapkan Aster, yang dapat menandakan adanya manipulasi. Untuk memeriksanya, buka Pengaturan > Keamanan. Jika peringatan muncul lagi, hubungi hello@astermail.org. Data di server tidak berubah.",
    vault_version_drift:
      "Aster sedang meningkatkan penyimpanan terenkripsi Anda dari versi lama. Data Anda aman dan proses ini hanya terjadi sekali.",
    vault_missing_key:
      "Kunci perangkat yang diperlukan untuk membaca penyimpanan ini tidak ditemukan. Untuk menghubungkan perangkat lagi, keluar lalu masuk kembali. Data di server tidak berubah.",
    wrong_folder_password:
      "Kata sandi folder salah. Coba lagi. Folder tetap terkunci.",
    folder_password_wait:
      "Terlalu banyak percobaan kata sandi folder. Tunggu {{time}}, lalu coba lagi.",
    wrong_external_account_password:
      "Kata sandi untuk akun eksternal Anda tidak cocok. Periksa di Pengaturan, lalu coba lagi. Koneksi tersimpan tidak berubah.",
    decrypt_wrong_key:
      "Perangkat ini tidak memiliki kunci yang tepat untuk membaca email ini. Keluar, lalu masuk kembali. Email Anda tetap aman di server.",
    decrypt_corrupt_ciphertext:
      "Email ini tersedia di server, tetapi rusak saat diunduh. Segarkan halaman, lalu coba lagi. Jika tetap gagal, hubungi hello@astermail.org.",
    decrypt_sender_error:
      "Pengirim mengenkripsi email ini dengan format yang tidak dapat dibaca Aster. Minta pengirim mengirimkannya kembali. Email Anda yang lain tidak terpengaruh.",
    metadata_undecryptable_change:
      "Perangkat ini tidak dapat membuka detail pesan, sehingga perubahan Anda tidak disimpan. Untuk memuat ulang kunci, keluar lalu masuk kembali. Pesan di server tidak berubah.",
    no_unsubscribe_method:
      "Pengirim ini tidak menyertakan header berhenti berlangganan. Untuk berhenti berlangganan, gunakan tautan di email atau tandai sebagai spam.",
    invalid_unsubscribe_address:
      "Alamat berhenti berlangganan dari pengirim ini tidak valid. Gunakan tautan di email untuk berhenti berlangganan.",
    tor_unsupported_platform:
      "Tor tidak tersedia di Aster Mail. Untuk menggunakan Tor, buka Aster Mail melalui Tor Browser.",
    tor_native_only:
      "Tor tidak tersedia di Aster Mail. Untuk menggunakan Tor, buka Aster Mail melalui Tor Browser.",
    tor_plugin_missing:
      "Tor tidak tersedia di Aster Mail. Untuk menggunakan Tor, buka Aster Mail melalui Tor Browser.",
    cdn_relay_misconfigured:
      "Relay CDN tidak dikonfigurasi untuk build ini. Beralih ke koneksi langsung di Pengaturan. Jika memerlukan bantuan, hubungi hello@astermail.org.",
    device_repair_required:
      "Kunci perangkat ini tidak ditemukan. Pasangkan kembali perangkat dari aplikasi desktop Anda. Akun dan data Anda tidak berubah.",
    device_challenge_mismatch:
      "Pemeriksaan identitas perangkat ini tidak cocok, yang dapat menandakan adanya manipulasi. Pasangkan kembali dari aplikasi desktop. Jika peringatan muncul lagi, hubungi hello@astermail.org.",
    metadata_migration_stalled:
      "Peningkatan penyimpanan lokal tidak dapat diselesaikan setelah beberapa kali percobaan. Periksa koneksi dan buka kembali Aster. Email di server tetap aman.",
    load_failed: "Item ini tidak dapat dimuat. Coba lagi.",
    data_integrity_failed:
      "Pemeriksaan integritas data gagal, sehingga data tidak dimuat.",
    note_too_large: "Catatan ini terlalu panjang. Persingkat, lalu coba lagi.",
    number_out_of_range: "Masukkan bilangan bulat dari {{min}} hingga {{max}}.",
    invalid_date: "Masukkan tanggal yang valid.",
    sent_copy_files_pending:
      "Pesan Anda sudah terkirim, tetapi lampirannya belum ada di Terkirim. Buka lagi Aster Mail nanti untuk menyelesaikan penyimpanannya.",
    sent_copy_files_failed:
      "Pesan Anda sudah terkirim, tetapi lampirannya tidak dapat disimpan di Terkirim.",
    sent_copy_keys_missing:
      "Akun Anda tidak memiliki kunci enkripsi yang dipublikasikan, sehingga salinan pesan ini di folder Terkirim mungkin tidak dapat dibuka di perangkat Anda yang lain.",
    recipient_lane_key_refused:
      "Kunci enkripsi yang dipublikasikan penerima tidak lolos verifikasi, sehingga pesan tidak terkirim. Mengirim ulang tidak akan berhasil sampai mereka membuka Aster dan memublikasikan kunci baru. Draf Anda tersimpan.",
    domain_www_prefix: "Masukkan domain Anda tanpa www.",
  },

  mail_rules: {
    editor_description: "Beri nama aturan dan tentukan tindakannya.",
    editor_server_notice:
      "Aturan berjalan di server Aster, sehingga Aster dapat membaca kondisi dan tindakannya.",
    drag_handle: "Pegangan untuk menyeret",
    title: "Aturan email",
    subtitle: "Atur email masuk secara otomatis.",
    new_rule: "Aturan baru",
    at_limit_upgrade:
      "Batas aturan email pada paket Anda sudah tercapai. Tingkatkan paket untuk menambahkan aturan.",
    rule_limit_reached: "Batas aturan email tercapai",
    rule_limit_body:
      "Batas aturan email pada paket Anda sudah tercapai. Tingkatkan paket untuk menambahkan aturan.",
    edit_rule: "Edit aturan",
    create_rule: "Buat aturan",
    save_rule: "Simpan aturan",
    cancel: "Batal",
    delete: "Hapus",
    rule_name_placeholder: "Nama aturan",
    rule_color: "Warna",
    when_mail_matches: "Jika email cocok dengan",
    match_all: "semua kondisi",
    match_any: "salah satu kondisi",
    do_this: "Lakukan tindakan ini",
    add_condition: "Tambahkan kondisi",
    apply_to_existing: "Terapkan sekarang pada email yang sudah ada",
    apply_to_existing_started:
      "Aturan sedang diterapkan pada email yang sudah ada. Proses ini berjalan di latar belakang.",
    apply_to_existing_failed: "Aturan tidak dapat mulai diterapkan. Coba lagi.",
    apply_to_existing_cancel: "Hentikan penerapan",
    apply_to_existing_cancel_failed:
      "Proses ini tidak dapat dihentikan. Coba lagi.",
    apply_to_existing_queued: "Masuk antrean...",
    apply_to_existing_progress:
      "Menerapkan aturan: {{scanned}} pesan diperiksa, {{applied}} pesan diperbarui",
    apply_to_existing_progress_total:
      "Menerapkan aturan: {{scanned}} dari {{total}} pesan diperiksa, {{applied}} pesan diperbarui",
    apply_to_existing_done:
      "Selesai: {{scanned}} pesan diperiksa, {{applied}} pesan diperbarui",
    apply_to_existing_done_encrypted:
      "Selesai: {{scanned}} pesan diperiksa, {{applied}} pesan diperbarui. Aturan ini melewati {{count}} pesan terenkripsi karena hanya perangkat Anda yang dapat membacanya.",
    apply_to_existing_done_encrypted_one:
      "Selesai: {{scanned}} pesan diperiksa, {{applied}} pesan diperbarui. Aturan ini melewati {{count}} pesan terenkripsi karena hanya perangkat Anda yang dapat membacanya.",
    apply_to_existing_done_encrypted_other:
      "Selesai: {{scanned}} pesan diperiksa, {{applied}} pesan diperbarui. Aturan ini melewati {{count}} pesan terenkripsi karena hanya perangkat Anda yang dapat membacanya.",
    apply_to_existing_canceled:
      "Dihentikan setelah memperbarui {{applied}} pesan",
    apply_to_existing_canceled_encrypted:
      "Dihentikan setelah memperbarui {{applied}} pesan. Aturan ini melewati {{count}} pesan terenkripsi karena hanya perangkat Anda yang dapat membacanya.",
    apply_to_existing_canceled_encrypted_one:
      "Dihentikan setelah memperbarui {{applied}} pesan. Aturan ini melewati {{count}} pesan terenkripsi karena hanya perangkat Anda yang dapat membacanya.",
    apply_to_existing_canceled_encrypted_other:
      "Dihentikan setelah memperbarui {{applied}} pesan. Aturan ini melewati {{count}} pesan terenkripsi karena hanya perangkat Anda yang dapat membacanya.",
    apply_to_existing_error:
      "Gagal menerapkan aturan pada email yang sudah ada. Coba lagi.",
    local_apply_running:
      "Memeriksa pesan terenkripsi di perangkat ini: {{checked}} dari {{total}} pesan; {{applied}} pesan diperbarui",
    local_apply_done:
      "Pesan terenkripsi yang diperiksa di perangkat ini: {{checked}}; {{applied}} pesan diperbarui.",
    local_apply_unreadable:
      "Pesan yang tidak dapat didekripsi: {{unreadable}}.",
    local_apply_stopped:
      "Pemeriksaan pesan terenkripsi dihentikan: {{checked}} diperiksa; {{applied}} pesan diperbarui.",
    local_apply_failed:
      "Beberapa pesan terenkripsi tidak dapat diperbarui. Coba lagi.",
    local_apply_unsupported:
      "Aturan ini menggunakan kondisi yang hanya dapat diperiksa server, sehingga tidak dapat mengurutkan pesan terenkripsi.",
    empty_title: "Belum ada aturan",
    empty_description:
      "Buat aturan pertama untuk mengatur email masuk secara otomatis.",
    empty_cta: "Buat aturan",
    applied_count: "Diterapkan pada {{count}} pesan",
    applied_count_one: "Diterapkan pada {{count}} pesan",
    field_from: "Dari",
    field_to: "Kepada/Cc/Bcc",
    field_subject: "Subjek",
    field_body: "Isi pesan",
    field_has_attachment: "Memiliki lampiran",
    op_is: "adalah",
    op_contains: "berisi",
    op_is_not: "bukan",
    op_starts_with: "dimulai dengan",
    op_yes: "ya",
    op_no: "tidak",
    action_move_to: "Pindahkan ke",
    action_apply_label: "Terapkan label",
    action_apply_labels: "Terapkan label",
    alias_delivery_conflict:
      "Alias {{ alias }} mengirimkan email ke {{ alias_target }}, tetapi aturan ini mengarahkannya ke {{ rule_target }}. Aturan ini yang akan diprioritaskan.",
    alias_label_conflict:
      "Alias {{ alias }} memberi label {{ alias_target }} pada emailnya, sehingga aturan ini juga akan menambahkan {{ rule_target }}.",
    action_mark_as: "Tandai sebagai",
    action_star: "Beri bintang",
    action_skip_inbox: "Lewati kotak masuk",
    action_delete: "Hapus",
    action_forward: "Teruskan",
    action_auto_reply: "Balasan otomatis",
    action_pin: "Sematkan",
    action_snooze: "Tunda",
    action_categorize: "Kategorikan",
    action_notify: "Kirim notifikasi",
    field_reply_to: "Reply-To",
    field_cc: "Cc",
    field_bcc: "Bcc",
    field_any_recipient: "Penerima mana pun",
    field_header: "Header",
    field_list_id: "List-ID",
    field_attachment_name: "Nama lampiran",
    field_is_reply: "Merupakan balasan",
    field_is_forward: "Merupakan email terusan",
    field_is_auto_submitted: "Dikirim otomatis",
    field_has_calendar_invite: "Memiliki undangan kalender",
    field_has_list_id: "Memiliki List-ID",
    field_attachment_size: "Ukuran lampiran",
    field_total_size: "Ukuran total",
    field_recipient_count: "Jumlah penerima",
    field_spam_score: "Skor spam",
    field_date_received: "Tanggal diterima",
    field_dkim_result: "Hasil DKIM",
    field_spf_result: "Hasil SPF",
    field_dmarc_result: "Hasil DMARC",
    op_does_not_contain: "tidak berisi",
    op_ends_with: "diakhiri dengan",
    op_is_empty: "kosong",
    op_matches_regex: "cocok dengan regex",
    op_matches_domain: "cocok dengan domain",
    op_does_not_match_domain: "tidak cocok dengan domain",
    op_greater_than: "lebih besar dari",
    op_less_than: "lebih kecil dari",
    op_equals: "sama dengan",
    op_older_than_days: "lebih lama dari (hari)",
    op_newer_than_days: "lebih baru dari (hari)",
    regex_backreference:
      "Backreference seperti \\1 tidak didukung. Tulis ulang pola tanpa backreference.",
    regex_lookaround:
      "Lookahead dan lookbehind tidak didukung. Tulis ulang pola tanpa keduanya.",
    regex_invalid:
      "Pola regex ini tidak valid. Periksa sintaksnya, lalu coba lagi.",
    regex_empty: "Pola regex harus diisi sebelum aturan disimpan.",
    regex_too_complex:
      "Pola regex ini terlalu rumit untuk disimpan. Kurangi pengulangan atau alternatif, lalu coba lagi.",
    regex_invalid_reason: "Pola regex ini tidak valid: {{reason}}",
    regex_too_long: "Regex ini terlalu panjang. Persingkat, lalu coba lagi.",
    last_condition_required:
      "Tambahkan setidaknya satu kondisi sebelum menyimpan aturan ini.",
    last_action_required:
      "Tambahkan setidaknya satu tindakan sebelum menyimpan aturan ini.",
    read: "Dibaca",
    unread: "Belum dibaca",
    none: "Tidak ada",
    no_labels: "Tidak ada label",
    no_labels_create_hint: "Belum ada label. Buat label dari bilah samping.",
    delete_rule_title: "Hapus aturan?",
    delete_rule_body:
      "Email masuk tidak akan lagi difilter menggunakan aturan ini.",
    menu_enable: "Aktifkan",
    menu_disable: "Nonaktifkan",
    menu_duplicate: "Duplikat",
    menu_delete: "Hapus",
    menu_run_on_existing: "Jalankan pada email yang sudah ada",
    and_label: "DAN",
    or_label: "ATAU",
    value_placeholder: "Nilai",
    pick_folder: "Pilih folder",
    pick_labels: "Pilih label",
    load_failed:
      "Aturan Anda tidak dapat dimuat. Coba lagi. Aturan yang tersimpan tetap aman.",
    save_failed:
      "Aturan ini tidak dapat disimpan. Coba lagi. Versi sebelumnya tetap aktif.",
    reorder_failed:
      "Urutan baru tidak dapat disimpan. Coba lagi. Aturan tetap berjalan dengan urutan sebelumnya.",
    rule_delete_failed:
      "Aturan ini tidak dapat dihapus. Coba lagi. Aturan masih aktif.",
    snooze_needs_future: "Pilih tanggal dan waktu di masa mendatang.",
    match_case: "Cocokkan huruf besar-kecil",
    header_name_placeholder: "Nama header",
    value_unit_bytes: "B",
    value_unit_kb: "KB",
    value_unit_mb: "MB",
    value_unit_gb: "GB",
    value_unit_days: "hari",
    auth_pass: "lulus",
    auth_fail: "gagal",
    auth_none: "tidak ada",
    auth_missing: "hilang",
    category_primary: "Utama",
    category_important: "Penting",
    category_promotions: "Promo",
    category_social: "Sosial",
    category_updates: "Notifikasi",
    category_forums: "Diskusi",
    template_placeholder: "Templat",
    forward_to_placeholder: "alice@example.com",
    snooze_1_hour: "1 jam",
    snooze_1_day: "1 hari",
    snooze_3_days: "3 hari",
    snooze_1_week: "1 minggu",
    snooze_custom: "Tanggal khusus",
    notify_on: "aktif",
    notify_off: "nonaktif",
    pin_label: "Sematkan",
    add_action: "Tambahkan tindakan",
    more_actions: "Tindakan lainnya",
    coming_soon: "Segera hadir",
    untitled_rule_name: "Aturan tanpa judul",
    hint_name_required: "Masukkan nama untuk aturan ini.",
    hint_conditions_required:
      "Tambahkan setidaknya satu kondisi sebelum menyimpan aturan ini.",
    hint_actions_required:
      "Tambahkan setidaknya satu tindakan sebelum menyimpan aturan ini.",
    hint_condition_incomplete:
      "Lengkapi semua kondisi sebelum menyimpan aturan ini.",
    hint_forward_required: "Masukkan alamat email tujuan penerusan.",
    hint_snooze_required: "Pilih tanggal penundaan.",
    hint_categorize_required: "Pilih kategori.",
    hint_move_to_required: "Pilih folder tujuan.",
    hint_labels_required: "Pilih setidaknya satu label.",
    name_label: "Nama",
    editor_mode_label: "Mode editor",
    apply_existing_on_create: "Terapkan juga ke email yang sudah Anda miliki",
    create_from_message: "Buat aturan dari pesan ini",
    search_placeholder: "Cari aturan",
    no_search_results: "Tidak ada aturan yang cocok dengan pencarian Anda.",
    status_off: "Nonaktif",
    move_up: "Pindahkan ke atas",
    move_down: "Pindahkan ke bawah",
    edit_rule_named: "Edit aturan {{name}}",
    toggle_rule_named: "Aktifkan atau nonaktifkan aturan {{name}}",
    more_actions_named: "Tindakan lain untuk {{name}}",
    limit_notice: "Paket Anda mencakup hingga {{limit}} aturan.",
    copy_name: "{{name}} (salinan)",
    rule_duplicated: "Aturan diduplikasi",
    duplicate_failed: "Tidak dapat menduplikasi aturan. Coba lagi.",
    rule_deleted: "Aturan {{name}} dihapus",
    delete_failed: "Tidak dapat menghapus aturan. Coba lagi.",
    toggle_failed: "Tidak dapat memperbarui aturan. Coba lagi.",
    toggle_from_script:
      "Aturan ini berasal dari skrip. Untuk mengaktifkan atau menonaktifkannya, edit skrip.",
    summary_when: "Jika",
    summary_then: "Maka",
    summary_and: "dan",
    summary_or: "atau",
    summary_not: "bukan {{condition}}",
    summary_quoted: '"{{value}}"',
    summary_condition: "{{field}} {{operator}} {{value}}",
    summary_condition_no_value: "{{field}} {{operator}}",
    summary_bool_no: "{{field}}: tidak",
    summary_header_field: "Header {{name}}",
    summary_missing_value: "(tanpa nilai)",
    summary_older_than_days: "Lebih lama dari {{formatted}} hari",
    summary_newer_than_days: "Diterima dalam {{formatted}} hari terakhir",
    summary_no_conditions: "Tanpa kondisi",
    summary_no_actions: "Tanpa tindakan",
    summary_move_to: "Pindahkan ke {{folder}}",
    summary_apply_labels: "Tambahkan label {{labels}}",
    summary_mark_read: "Tandai sudah dibaca",
    summary_mark_unread: "Tandai belum dibaca",
    summary_forward: "Teruskan ke {{address}}",
    summary_categorize: "Kategorikan sebagai {{category}}",
    summary_notify_on: "Beri tahu saya",
    summary_notify_off: "Jangan beri tahu saya",
    remove_action: "Hapus tindakan",
    field_section_recipient: "Penerima / Pengirim",
    field_section_content: "Konten",
    field_section_attachments: "Lampiran",
    field_section_properties: "Properti",
    field_section_authentication: "Autentikasi",
    your_rules: "Aturan Anda ({{count}})",
    pick_an_action: "Pilih tindakan",
    pick_a_field: "Pilih kolom",
    tab_visual: "Visual",
    tab_expression: "Ekspresi",
    expression_placeholder:
      'from.address is "alice@example.com" and subject contains "receipt"',
    expression_parse_error:
      "Ekspresi ini tidak valid. Periksa sintaksnya, lalu coba lagi.",
    expr_empty_expression: "Masukkan ekspresi sebelum menyimpan.",
    expr_unterminated_string: "Nilai ini belum memiliki tanda kutip penutup.",
    expr_unexpected_char: 'Karakter "{{value}}" tidak diizinkan di sini.',
    expr_unexpected_token:
      '"{{value}}" tidak seharusnya ada di sini. Periksa ejaan, tanda kutip, dan tanda kurung.',
    expr_expected_rparen: "Tanda kurung tutup belum ada.",
    expr_expected_field:
      "Masukkan nama kolom di sini, misalnya from.address, subject, atau has_attachment.",
    expr_unknown_field:
      '"{{value}}" bukan kolom yang dapat digunakan. Coba from.address, subject, body, has_attachment, spam_score, atau date_received.',
    expr_too_many_sources: "Aturan ini dapat mencakup hingga {{value}} sumber.",
    expr_expected_operator:
      "Masukkan operator di sini, misalnya is, contains, ends_with, atau greater_than.",
    expr_expected_string:
      'Masukkan nilai di dalam tanda kutip, misalnya "example.com".',
    expr_expected_number: "Masukkan angka di sini.",
    expr_invalid_number: "Angka tersebut tidak valid.",
    expr_expected_is: 'Kata "is" seharusnya ada di sini.',
    expr_expected_bool_value: "Masukkan true atau false di sini.",
    expr_expected_bool_value_got:
      'Masukkan true atau false, bukan "{{value}}".',
    expr_expected_auth_value:
      "Masukkan pass, fail, none, atau missing di sini.",
    expr_expected_auth_value_got:
      'Masukkan pass, fail, none, atau missing di sini, bukan "{{value}}".',
    expr_expected_numeric_op:
      "Masukkan perbandingan angka di sini, misalnya >, <, =, atau equals.",
    expr_expected_date_op:
      "Masukkan older_than_days atau newer_than_days di sini.",
    expr_expected_date_op_got:
      'Masukkan older_than_days atau newer_than_days di sini, bukan "{{value}}".',
    expr_bad_address_op:
      'Operator "{{value}}" tidak berlaku untuk kolom alamat. Coba is, contains, starts_with, ends_with, matches_domain, atau matches_regex.',
    expr_bad_text_op:
      'Operator "{{value}}" tidak berlaku untuk kolom teks. Coba is, contains, starts_with, ends_with, is_empty, atau matches_regex.',
    expr_bad_attachment_op:
      'Operator "{{value}}" tidak berlaku untuk nama lampiran. Coba contains, ends_with, atau matches_regex.',
    expr_unhandled_field: "Kolom ini tidak dapat digunakan di sini.",
    expr_misplaced_case_flag:
      "case_sensitive hanya dapat ditulis setelah nilai teks di dalam tanda kutip.",
    expr_internal_error:
      "Ekspresi ini tidak dapat dibaca. Periksa sintaksnya, lalu coba lagi.",
    expr_server_rejected:
      "Bagian ekspresi ini tidak dapat disimpan. Periksa sintaksnya, lalu coba lagi.",
    expr_line_col: "(baris {{line}}, kolom {{col}})",
    cannot_render_visual:
      "Aturan ini memiliki kondisi bertingkat yang tidak dapat ditampilkan editor visual. Untuk mengeditnya, gunakan tampilan Ekspresi.",
    templates_button: "Templat",
    templates_title: "Templat aturan",
    templates_subtitle:
      "Mulai dari aturan siap pakai, lalu sesuaikan sebelum menyimpannya.",
    templates_search_placeholder: "Cari templat",
    templates_empty: "Tidak ada templat yang cocok dengan pencarian Anda.",
    templates_use: "Gunakan templat",
    templates_customize: "Perlu detail dari Anda",
    templates_category_organize: "Pengaturan",
    templates_category_cleanup: "Pembersihan",
    templates_category_priority: "Prioritas",
    templates_category_security: "Keamanan",
    tpl_folder_auto_clean_name: "Pembersihan otomatis folder",
    tpl_folder_auto_clean_desc:
      "Hapus email dari folder secara otomatis setelah melewati jumlah hari yang Anda tentukan. Email berbintang dan yang disematkan selalu dipertahankan.",
    tpl_newsletters_name: "Urutkan buletin",
    tpl_newsletters_desc:
      "Jika pesan berasal dari milis (memiliki header List-Id), pindahkan ke kategori Buletin.",
    tpl_social_name: "Kelompokkan notifikasi sosial",
    tpl_social_desc:
      "Jika pengirimnya Facebook, LinkedIn, X/Twitter, atau Instagram, pindahkan pesan ke kategori Sosial.",
    tpl_promotions_name: "Temukan promo",
    tpl_promotions_desc:
      "Jika subjek menyebut sale, discount, coupon, atau '% off', pindahkan pesan ke kategori Promo.",
    tpl_calendar_name: "Kumpulkan undangan kalender",
    tpl_calendar_desc:
      "Jika pesan berisi undangan kalender (.ics), pindahkan ke kategori Notifikasi.",
    tpl_large_attachments_name: "Tandai lampiran berukuran besar",
    tpl_large_attachments_desc:
      "Jika pesan memiliki lampiran lebih dari 10 MB, pindahkan ke folder pilihan Anda. Pilih folder sebelum menyimpan.",
    tpl_no_reply_name: "Rapikan email otomatis",
    tpl_no_reply_desc:
      "Jika pesan dibuat secara otomatis (memiliki header Auto-Submitted, seperti email dari pengirim no-reply), pindahkan ke kategori Notifikasi.",
    tpl_receipts_name: "Arsipkan tanda terima",
    tpl_receipts_desc:
      "Jika subjek menyebut tanda terima, faktur, atau konfirmasi pesanan, lewati kotak masuk dan pindahkan ke kategori Notifikasi.",
    tpl_vip_sender_name: "Beri bintang pada pengirim penting",
    tpl_vip_sender_desc:
      "Jika email datang dari pengirim pilihan Anda, beri bintang dan kirim notifikasi. Masukkan alamat pengirim sebelum menyimpan.",
    tpl_keyword_star_name: "Beri bintang berdasarkan kata kunci",
    tpl_keyword_star_desc:
      "Jika subjek berisi kata pilihan Anda, beri bintang pada pesan. Masukkan kata kunci sebelum menyimpan.",
    tpl_auth_failures_name: "Tahan email mencurigakan",
    tpl_auth_failures_desc:
      "Jika pesan gagal dalam pemeriksaan SPF, DKIM, atau DMARC (tanda umum pemalsuan pengirim), jangan tampilkan di kotak masuk dan tandai sebagai sudah dibaca.",
    script_title: "Skrip Sieve",
    script_subtitle: "Filter email baru dengan skrip Sieve yang Anda tulis atau impor.",
    script_card_description: "Memfilter email baru dengan skrip Anda. Pilih untuk melihat atau mengeditnya.",
    script_load_failed: "Tidak dapat memuat skrip Anda. Pilih untuk mencoba lagi.",
    script_rule_name: "Skrip Sieve {{number}}",
    script_turn_on: "Aktifkan skrip",
    script_import: "Impor file",
    script_export: "Ekspor",
    script_export_this: "Skrip ini",
    script_export_rules: "Aturan email lain sebagai Sieve",
    script_line: "Baris {{line}}: {{message}}",
    script_effects_title: "Yang dilakukan skrip ini",
    script_effect_folders: "Memindahkan email ke: {{folders}}",
    script_effect_create: "Membuat folder ini saat Anda menyimpan: {{folders}}",
    script_effect_trash: "Memindahkan email yang dibuang ke Sampah",
    script_effect_read: "Menandai email sebagai sudah dibaca",
    script_effect_star: "Memberi bintang pada email",
    script_no_effect: "Skrip ini membiarkan semua email di kotak masuk, jadi tidak ada yang perlu disimpan.",
    script_warning_late_flag: "Tanda ini muncul setelah pesan ditempatkan di folder, jadi tidak berpengaruh.",
    script_warning_unreachable: "Bagian ini tidak pernah dijalankan.",
    script_warning_no_effect: "Bagian ini tidak berpengaruh.",
    script_notes_title: "Tentang pemfilteran skrip",
    script_note_aster: "Skrip memfilter email baru dari luar Aster. Pesan dari alamat Aster lain tidak difilter.",
    script_note_spam: "Email yang ditandai sebagai spam tetap berada di Spam, meskipun skrip Anda memindahkannya ke folder lain.",
    script_note_other_rules: "Aturan email Anda yang lain tetap berjalan.",
    script_over_limit: "Skrip ini memerlukan {{needed}} aturan email, dan paket Anda memiliki sisa {{available}}. Persingkat skrip atau tingkatkan paket Anda.",
    script_out_of_date: "Filter yang aktif tidak cocok dengan skrip ini. Untuk memperbaruinya, simpan skrip.",
    script_unreadable: "Teks skrip Anda tidak dapat ditampilkan, tetapi filternya tetap berfungsi. Untuk menggantinya, masukkan skrip baru lalu simpan. Untuk menghapusnya, pilih Hapus.",
    script_saved: "Skrip disimpan.",
    script_save_failed: "Tidak dapat menyimpan skrip. Coba lagi.",
    script_changed: "Skrip ini diubah di tempat lain. Untuk mengganti versi tersebut dengan versi Anda, simpan lagi.",
    script_changed_elsewhere: "Skrip ini diubah di tempat lain. Coba lagi.",
    script_too_many_saves: "Anda terlalu sering menyimpan. Tunggu satu menit, lalu coba lagi.",
    script_folder_failed: "Tidak dapat membuat folder \"{{name}}\". Coba lagi.",
    script_deleted: "Skrip dihapus.",
    script_delete_failed: "Tidak dapat menghapus skrip. Coba lagi.",
    script_delete_title: "Hapus skrip?",
    script_delete_message: "Email baru tidak akan lagi difilter oleh skrip ini. Anda tidak dapat mengurungkan tindakan ini.",
    script_import_failed: "Tidak dapat membaca file ini. Pilih file teks yang berisi skrip Sieve.",
    script_replace_title: "Ganti skrip?",
    script_replace_message: "File yang diimpor menggantikan teks di editor.",
    script_replace_confirm: "Ganti",
    script_skipped_title: "Beberapa aturan tidak dapat diekspor",
    script_skipped_message: "Aturan ini tidak akan ada di dalam file. Semua aturan lain disertakan.",
    script_skipped_all: "Tidak ada aturan Anda yang dapat diekspor sebagai Sieve.",
    script_skipped_off: "{{name}} (nonaktif)",
    script_skipped_unsupported: "{{name}} (tidak ada padanan di Sieve)",
    script_folder_suggestion: "Apakah maksud Anda \"{{name}}\"?",
    script_problem_too_large: "Skrip terlalu besar. Batasnya 32 KB.",
    script_problem_character: "Baris ini berisi karakter yang tidak diizinkan.",
    script_problem_unexpected: "Teks di baris ini tidak valid di sini.",
    script_problem_unclosed_text: "Tanda kutip penutup atau titik tidak ada.",
    script_problem_unclosed_comment: "Ada komentar yang tidak ditutup.",
    script_problem_semicolon: "Titik koma tidak ada.",
    script_problem_unclosed_block: "Kurung kurawal penutup tidak ada.",
    script_problem_nesting: "Kondisi bertingkat terlalu dalam.",
    script_problem_text_length: "Teks terlalu panjang.",
    script_problem_list_length: "Daftar berisi terlalu banyak entri.",
    script_problem_number: "Angka tidak valid.",
    script_problem_require_first: "Pindahkan \"require\" ke bagian atas skrip.",
    script_problem_extension: "Ekstensi \"{{name}}\" tidak didukung.",
    script_problem_not_required: "Untuk menggunakan ini, tambahkan \"{{name}}\" ke \"require\" di bagian atas skrip.",
    script_problem_command: "Perintah \"{{name}}\" tidak didukung.",
    script_problem_test: "Pengujian \"{{name}}\" tidak didukung.",
    script_problem_option: "Opsi \"{{name}}\" tidak didukung.",
    script_problem_arguments: "\"{{name}}\" tidak ditulis dengan benar.",
    script_problem_comparison: "Perbandingan \"{{name}}\" tidak didukung.",
    script_problem_header_name: "Nama header \"{{name}}\" tidak valid.",
    script_problem_address_header: "Header \"{{name}}\" tidak dapat digunakan dengan \"address\".",
    script_problem_flag: "Tanda \"{{name}}\" tidak didukung.",
    script_problem_wildcards: "Pola berisi terlalu banyak wildcard.",
    script_problem_folder_missing: "Folder \"{{name}}\" tidak ada.",
    script_problem_folder_ambiguous: "Lebih dari satu folder cocok dengan \"{{name}}\". Ganti nama salah satunya.",
    script_problem_folder_label: "\"{{name}}\" adalah label. Skrip hanya dapat memindahkan email ke folder.",
    script_problem_folder_closed: "Skrip tidak dapat memindahkan email ke \"{{name}}\".",
    script_problem_two_folders: "Pesan yang sama dapat masuk ke dua tempat. Tambahkan \"stop;\" setelah yang pertama.",
    script_problem_discards_all: "Skrip ini membuang semua email. Tambahkan kondisi sebelum \"discard\".",
    script_problem_complex: "Skrip terlalu rumit. Persingkat atau gunakan lebih sedikit kondisi.",
    script_problem_rule_count: "Skrip berisi terlalu banyak tindakan. Persingkat skrip.",
  },

  calendar: {
    change_not_saved: "Perubahan ini tidak tersimpan.",
    panel_open_calendar: "Buka Kalender",
    panel_load_failed: "Kalender Anda tidak dapat dimuat.",
    panel_try_again: "Coba lagi",
    panel_signed_out: "Masuk untuk melihat kalender Anda.",
    panel_keys_loading:
      "Kalender akan muncul setelah proses membuka kunci akun selesai.",
    panel_locked: "Buka kunci Aster Mail untuk melihat kalender Anda.",
    panel_no_calendars:
      "Anda belum memiliki kalender. Untuk membuatnya, buka Aster Calendar.",
    panel_no_calendars_title: "Belum ada kalender",
    panel_no_calendars_hint:
      "Untuk melihat jadwal Anda di sini, buat kalender di Aster Calendar.",
    panel_unavailable: "Aster Calendar sedang tidak tersedia.",
    panel_refresh_failed:
      "Kalender Anda tidak dapat diperbarui. Acara yang ditampilkan berasal dari data tersimpan.",
    panel_up_next: "Berikutnya",
    panel_up_next_now: "Sekarang",
    panel_up_next_in_minutes: "Dalam {count} menit",
    panel_up_next_empty: "Tidak ada acara dalam 7 hari ke depan",
    panel_no_events: "Tidak ada acara",
    panel_previous_month: "Bulan sebelumnya",
    panel_next_month: "Bulan berikutnya",
    panel_open_event: "Buka di Kalender",
    invite_yes: "Ya",
    invite_maybe: "Mungkin",
    invite_no: "Tidak",
    invite_status_going: "Anda akan hadir",
    invite_status_maybe: "Mungkin hadir",
    invite_status_declined: "Tidak hadir",
    invite_change_response: "Ubah",
    invite_added_toast: "Ditambahkan ke kalender Anda",
    invite_declined_toast: "Anda menolak undangan ini",
    invite_save_failed: "Tidak dapat menyimpan ke kalender Anda",
    invite_saved_locally: "Disimpan ke kalender terenkripsi Anda",
    calendar: "Kalender",
    month: "Bulan",
    week: "Minggu",
    day: "Hari",
    agenda: "Agenda",
    today: "Hari ini",
    previous_period: "Sebelumnya",
    next_period: "Berikutnya",
    search_events: "Cari acara",
    only_you_can_read_calendar:
      "Hanya Anda yang dapat membaca kalender. Acara dienkripsi di perangkat sebelum dikirim keluar.",
    all_day: "Sepanjang hari",
    more_events: "+{{count}} lagi",
    no_upcoming_events: "Tidak ada acara",
    no_upcoming_events_hint: "Acara yang Anda buat akan muncul di sini.",
    new_event: "Acara baru",
    edit_event: "Edit acara",
    delete_event: "Hapus acara",
    delete_event_confirmation:
      'Hapus "{{title}}"? Tindakan ini tidak dapat dibatalkan.',
    event_title: "Judul",
    event_title_placeholder: "Tambahkan judul",
    starts: "Mulai",
    ends: "Selesai",
    location: "Lokasi",
    location_placeholder: "Tambahkan lokasi",
    description: "Deskripsi",
    description_placeholder: "Tambahkan catatan",
    reminder: "Pengingat",
    reminder_none: "Tanpa pengingat",
    reminder_at_start: "Saat mulai",
    reminder_minutes_before: "{{count}} menit sebelumnya",
    title_required: "Tambahkan judul untuk acara ini",
    invalid_dates: "Masukkan waktu mulai dan selesai yang valid",
    end_before_start: "Waktu selesai lebih awal daripada waktu mulai",
    weekday_sun: "Min",
    weekday_mon: "Sen",
    weekday_tue: "Sel",
    weekday_wed: "Rab",
    weekday_thu: "Kam",
    weekday_fri: "Jum",
    weekday_sat: "Sab",
    calendar_navigation: "Navigasi kalender",
    aster_calendar: "Aster Calendar",
    back_to_mail: "Kembali ke Email",
    my_calendars: "Kalender saya",
    attendee_accepted: "Hadir",
    attendee_declined: "Menolak",
    attendee_pending: "Menunggu balasan",
    attendee_tentative: "Mungkin",
    invite_body_canceled: "{{organizer}} membatalkan {{title}}.",
    invite_body_footer:
      "Untuk merespons dari aplikasi kalender lain, buka file undangan invite.ics yang terlampir.",
    invite_body_intro: "{{organizer}} mengundang Anda ke {{title}}.",
    invite_body_organizer: "Penyelenggara: {{organizer}}",
    invite_body_reply: "{{name}} membalas {{response}} untuk {{title}}.",
    invite_body_updated: "{{organizer}} memperbarui {{title}}.",
    invite_body_when: "Waktu: {{when}}",
    invite_body_where: "Lokasi: {{where}}",
    invite_canceled_subject: "Dibatalkan: {{title}} @ {{range}}",
    invite_card_add: "Tambahkan ke kalender",
    invite_card_cancel: "Acara dibatalkan",
    invite_card_canceled_chip: "Dibatalkan",
    invite_card_guests: "Tamu",
    invite_card_in_calendar: "Ada di kalender Anda",
    invite_card_loading: "Membaca undangan...",
    invite_card_organizer_label: "Penyelenggara: {{name}}",
    invite_card_organizer_self: "Anda adalah penyelenggara acara ini.",
    invite_card_remove_canceled: "Hapus acara yang dibatalkan",
    invite_card_removed_toast: "Acara dihapus dari kalender Anda.",
    invite_card_reply: "Balas undangan Anda",
    invite_card_reply_no_event: "Acara ini tidak ada di kalender Anda.",
    invite_card_reply_recorded: "Balasan ini sudah tercatat pada acara Anda.",
    invite_card_reply_unchanged: "Balasan ini tidak mengubah acara Anda.",
    invite_card_reply_unmatched:
      "Balasan ini bukan berasal dari tamu acara tersebut, sehingga acara Anda tidak berubah.",
    invite_card_request: "Undangan",
    invite_card_unverified_sender:
      "Aster tidak dapat memastikan bahwa undangan ini berasal dari {{email}}. Sebelum menambahkannya ke kalender atau membuka tautannya, pastikan Anda mempercayai pengirim.",
    invite_card_update: "Undangan diperbarui",
    invite_card_update_unmatched:
      "Pesan ini bukan berasal dari penyelenggara acara tersebut, sehingga acara Anda tidak berubah.",
    invite_card_you: "Anda",
    invite_card_reply_sent: "Balasan Anda telah dikirim kepada penyelenggara.",
    invite_reply_subject: "{{response}}: {{title}} @ {{range}}",
    invite_subject: "Undangan: {{title}} @ {{range}}",
    invite_updated_subject: "Undangan diperbarui: {{title}} @ {{range}}",
    invite_your_response: "Respons Anda",
    untitled_event: "(Tanpa judul)",
    invite_card_join: "Gabung ke rapat",
    invite_card_calendar_failed:
      "Balasan Anda terkirim, tetapi Aster tidak dapat menambahkan acara ini ke kalender.",
    invite_card_reply_send_failed: "Balasan Anda tidak terkirim. Coba lagi.",
    invite_card_reply_address_unavailable:
      "Aster tidak mengirim balasan karena alamat yang menerima undangan ini tidak dapat mengirim email. Untuk membalas, aktifkan kembali alamat tersebut.",
    invite_card_organizer_mismatch:
      "{{sender}} mengirim undangan ini, tetapi {{organizer}} tercantum sebagai penyelenggara. Jika Anda tidak mengharapkan undangan ini, konfirmasikan kepada penyelenggara sebelum merespons.",
    invite_card_reply_confirm:
      "Respons Anda akan dikirim kepada {{organizer}}, bukan kepada pengirim, {{sender}}. Kirim hanya jika Anda mempercayai penyelenggara ini.",
    invite_card_reply_from: "Anda membalas dari {{address}}.",
    invite_card_reply_from_confirm:
      "Aster tidak dapat mengetahui alamat Anda yang mana yang menerima undangan ini. {{organizer}} akan melihat bahwa respons Anda berasal dari {{address}}.",
    invite_card_reply_confirm_send: "Kirim respons",
    panel_previous_day: "Hari sebelumnya",
    panel_next_day: "Hari berikutnya",
    panel_show_month: "Tampilkan bulan",
    panel_hide_month: "Sembunyikan bulan",
    panel_empty_day:
      "Tidak ada yang dijadwalkan. Untuk menambahkan acara, klik sebuah waktu.",
    panel_upcoming: "Mendatang",
    birthday_title: "Ulang tahun {{name}}",
    panel_save_failed: "Acara tidak dapat disimpan. Coba lagi.",
    panel_show_less: "Tampilkan lebih sedikit",
    panel_timeline_hint:
      "Lini masa hari. Untuk menambahkan acara, klik atau seret melintasi sebuah waktu.",
  },

  settings_search: {
    two_factor: "2FA",
    account_recovery: "Pemulihan akun",
    actions: "Tindakan",
    active_sessions: "Sesi aktif",
    add_ons: "Add-on",
    advanced: "Lanjutan",
    allowlist: "Daftar izin",
    animations: "Animasi",
    app_lock: "Kunci aplikasi",
    auto_archive: "Arsip otomatis",
    auto_forward: "Penerusan otomatis",
    auto_label: "Label otomatis",
    auto_clean: "Pembersihan otomatis",
    auto_logout: "Keluar otomatis",
    auto_update: "Pembaruan otomatis",
    badge: "Lencana",
    badge_count: "Jumlah lencana",
    block: "Blokir",
    bug_report: "Laporan bug",
    build_info: "Informasi build",
    changelog: "Catatan perubahan",
    checkup: "Pemeriksaan",
    children: "Anak",
    code: "Kode",
    composing_and_replies: "Menulis email dan balasan",
    configuration: "Konfigurasi",
    confirmations: "Konfirmasi",
    connect_apple_mail: "Hubungkan Apple Mail",
    contact_support: "Hubungi dukungan",
    content_protection: "Perlindungan konten",
    control: "Kontrol",
    create: "Buat",
    create_ghost_alias: "Buat alias samaran",
    credits: "Kredit",
    crypto: "Kriptografi",
    custom: "Khusus",
    custom_domain: "Domain khusus",
    dns_records: "Data DNS",
    danger_zone: "Zona berbahaya",
    dark_mode: "Mode gelap",
    desktop: "Desktop",
    device: "Perangkat",
    directories: "Direktori",
    display: "Tampilan",
    domains: "Domain",
    download: "Unduh",
    duration: "Durasi",
    duress_pin: "PIN darurat",
    edit: "Edit",
    email: "Email",
    email_forwarding: "Penerusan email",
    email_summary: "Ringkasan email",
    events: "Acara",
    export: "Ekspor",
    external_accounts: "Akun eksternal",
    features: "Fitur",
    format: "Format",
    forward: "Teruskan",
    generate: "Buat",
    ghost_aliases: "Alias samaran",
    gmail: "Gmail",
    hardware_keys: "Kunci perangkat keras",
    imap: "IMAP",
    invite: "Undang",
    invoices: "Faktur",
    key_rotation: "Rotasi kunci",
    keyboard: "Papan ketik",
    keyboard_shortcuts: "Pintasan papan ketik",
    keys: "Kunci",
    language: "Bahasa",
    language_and_format: "Bahasa dan format",
    layout: "Tata letak",
    links: "Tautan",
    logs: "Log",
    manage: "Kelola",
    members: "Anggota",
    motion_and_layout: "Gerakan dan tata letak",
    navigation_panel: "Panel navigasi",
    notification_sound: "Suara notifikasi",
    outlook: "Outlook",
    passkeys: "Passkey",
    password: "Kata sandi",
    password_protected_folders: "Folder yang dilindungi kata sandi",
    payment: "Pembayaran",
    payment_method: "Metode pembayaran",
    performance: "Performa",
    plan: "Paket",
    position: "Posisi",
    profile: "Profil",
    proton: "Proton",
    push: "Push",
    quiet_hours: "Jam tenang",
    reading: "Membaca",
    reading_and_conversations: "Membaca dan percakapan",
    reading_pane: "Panel baca",
    recovery: "Pemulihan",
    referral_code: "Kode referral",
    rename_hardware_key: "Ubah nama kunci perangkat keras",
    revoke_smtp_token: "Cabut token SMTP",
    revoke_device: "Cabut akses perangkat",
    smtp_settings: "Pengaturan SMTP",
    security: "Keamanan",
    sending: "Pengiriman",
    session: "Sesi",
    sessions: "Sesi",
    settings: "Pengaturan",
    setup: "Penyiapan",
    sound: "Suara",
    spam: "Spam",
    stats: "Statistik",
    storage: "Penyimpanan",
    storage_add_on: "Add-on penyimpanan",
    subscriptions: "Langganan",
    support: "Dukungan",
    swipe: "Geser",
    test: "Uji",
    text: "Teks",
    theme: "Tema",
    threading: "Utas percakapan",
    tokens: "Token",
    tracking_protection: "Perlindungan pelacakan",
    translation: "Terjemahan",
    undo_send: "Urungkan pengiriman",
    vacation_reply: "Balasan saat liburan",
    vanguard: "Vanguard",
    vision: "Penglihatan",
  },

  guard: {
    step_up_title: "Konfirmasikan identitas Anda",
    step_up_description: "Masukkan kata sandi untuk mengubah pengaturan Guard.",
    step_up_confirm: "Lanjutkan",
    step_up_use_passkey: "Gunakan passkey",
    sign_in_waiting_title: "Setujui proses masuk ini",
    sign_in_waiting_description:
      "Buka Aster Mail di perangkat yang sudah masuk, lalu setujui permintaan ini.",
    sign_in_number_label: "Nomor Anda",
    sign_in_match_number:
      "Buka Aster Mail di ponsel Anda atau perangkat lain yang disetujui, lalu masukkan angka ini.",
    sign_in_starting: "Memulai permintaan…",
    sign_in_completing:
      "Proses masuk Anda disetujui. Aster sedang memasukkan Anda…",
    sign_in_paused:
      "Terlalu banyak percobaan, sehingga permintaan ini dijeda. Proses akan dilanjutkan sebentar lagi.",
    sign_in_denied: "Proses masuk ini ditolak di perangkat Anda yang lain.",
    sign_in_expired:
      "Masuk lagi untuk mengirim permintaan baru ke perangkat Anda.",
    sign_in_error:
      "Aster tidak dapat menyelesaikan permintaan ini. Untuk mencoba lagi, masuk kembali.",
    sign_in_denied_title: "Proses masuk ditolak",
    sign_in_expired_title: "Permintaan kedaluwarsa",
    sign_in_error_title: "Proses masuk tidak selesai",
    sign_in_use_code: "Gunakan kode Guard",
    sign_in_code_label: "Kode Guard",
    sign_in_code_hint:
      "Di perangkat lain, buka Pengaturan > Guard untuk melihat kode 5 karakter.",
    sign_in_code_submit: "Lanjutkan",
    sign_in_code_wrong:
      "Kode tersebut tidak berhasil. Periksa perangkat lain, lalu coba lagi.",
    sign_in_use_rescue: "Gunakan kode penyelamatan",
    sign_in_rescue_label: "Kode penyelamatan",
    sign_in_rescue_hint:
      "Masukkan seluruh kode penyelamatan Anda, kelima grupnya sekaligus. Akun Anda terbuka setelah menunggu 72 jam, dan perangkat Anda dapat menghentikannya.",
    sign_in_rescue_submit: "Mulai pemulihan darurat",
    sign_in_rescue_invalid:
      "Kode penyelamatan tersebut tidak berhasil. Periksa, lalu coba lagi.",
    sign_in_rescue_incomplete:
      "Itu baru sebagian dari kode penyelamatan Anda. Kode ini adalah satu kode berisi 25 karakter, jadi masukkan kelima grupnya sekaligus.",
    sign_in_rescue_not_allowed:
      "Pemulihan darurat tidak dapat dimulai dari proses masuk ini. Kembali, masuk dengan kata sandi, lalu coba lagi.",
    sign_in_rescue_paused:
      "Terlalu banyak percobaan. Tunggu 15 menit, lalu masukkan kembali kode penyelamatan.",
    sign_in_rescue_in_progress:
      "Pemulihan darurat sudah berlangsung untuk akun ini. Periksa email untuk mengetahui kapan prosesnya selesai.",
    sign_in_rescue_failed:
      "Pemulihan darurat tidak dapat dimulai. Periksa koneksi, lalu coba lagi.",
    sign_in_rescue_only:
      "Tidak ada perangkat Anda yang dapat menyetujui proses masuk ini. Masukkan kode penyelamatan untuk mendapatkan kembali akses.",
    sign_in_code_or_rescue:
      "Tidak ada perangkat Anda yang dapat menyetujui proses masuk ini. Masukkan kode dari Aster Guard di salah satu perangkat Anda, atau gunakan kode penyelamat Anda.",
    sign_in_no_approver_title: "Konfirmasikan identitas Anda",
    setup_on_phone:
      "Untuk mengaktifkan Aster Guard, buka aplikasi Aster Mail di ponsel Anda, lalu buka Pengaturan > Aster Guard. Ponsel Anda kemudian menyetujui proses masuk baru.",
    setup_on_phone_done: "OK",
    error_setup_on_phone:
      "Untuk mengaktifkan Aster Guard, buka aplikasi Aster Mail di ponsel Anda, lalu buka Pengaturan > Aster Guard. Anda tidak dapat mengaktifkannya di sini.",
    error_phone_device_required:
      "Untuk mengaktifkan pengaturan ini, tambahkan dulu ponsel Anda ke Aster Guard di aplikasi Aster Mail.",
    error_no_approver:
      "Tidak ada perangkat Aster Guard Anda yang dapat menyetujui ini. Keluar, masuk lagi, lalu gunakan kode penyelamat Anda.",
    sign_in_no_method:
      "Tidak ada perangkat yang dapat menyetujui proses masuk ini dan akun Anda tidak memiliki kode penyelamatan. Untuk mendapatkan kembali akses, atur ulang kata sandi dengan kunci pemulihan.",
    sign_in_on_hold:
      "Proses masuk akun ini dijeda karena beberapa permintaan tidak dijawab. Coba lagi sekitar satu jam lagi.",
    sign_in_rescue_started:
      "Pemulihan darurat dimulai. Anda dapat masuk setelah {{date}}. Sampai saat itu, perangkat mana pun yang sudah masuk dapat menghentikannya.",
    sign_in_back: "Kembali ke halaman masuk",
    link_device_needs_approver:
      "Guard aktif untuk akun ini, sehingga perangkat baru harus disetujui oleh perangkat yang memiliki Guard. Buka Aster di perangkat yang sudah Anda siapkan dengan Guard, lalu coba lagi.",
    link_device_keys_changed:
      "Kunci perangkat berubah saat proses penghubungan berlangsung. Mulai lagi dengan kode baru.",
    link_device_replace_old:
      "Perangkat ini sudah tertaut ke akun Anda dengan kunci lama. Untuk menautkannya lagi, cabut tautan lama terlebih dahulu.",
    link_device_replace_button: "Cabut tautan lama dan lanjutkan",
    link_device_replace_failed:
      "Tidak dapat mencabut tautan lama. Cabut di Pengaturan > Keamanan > Perangkat tepercaya, lalu coba lagi.",
    link_device_replace_held:
      "Aster Guard menahan penghapusan tautan lama untuk melindungi akun Anda. Setelah penahanan berakhir, tautkan perangkat ini lagi.",
    link_device_not_allowed:
      "Perangkat ini sudah tertaut ke akun Anda dengan kunci lama. Cabut di Pengaturan > Keamanan > Perangkat tepercaya, lalu tautkan lagi.",
    mail_app_activates_at:
      "Akun Anda menyetujui perangkat ini. Perangkat akan aktif pada {{date}} dan masuk secara otomatis saat itu. Biarkan Aster tetap terbuka.",
    mail_app_activation_title: "Menunggu perangkat ini diaktifkan",
    approve_title: "Apakah Anda yang sedang masuk?",
    approve_description:
      "Perangkat baru sedang mencoba masuk ke akun Anda. Setujui hanya jika Anda yang memulai proses masuk ini.",
    approve_device_label: "Perangkat",
    approve_location_label: "Lokasi",
    approve_time_label: "Waktu",
    approve_device: "{{browser}} di {{os}}",
    approve_unknown_device: "Perangkat tidak dikenal",
    approve_device_named: "Bernama “{{name}}”",
    approve_number_label: "Masukkan nomor yang ditampilkan di perangkat baru",
    approve_confirm: "Setujui",
    approve_deny: "Tolak",
    approve_wrong_number:
      "Nomor tersebut tidak cocok. Periksa perangkat baru, lalu coba lagi.",
    approve_request_ended:
      "Permintaan masuk ini sudah berakhir. Untuk masuk, mulai lagi dari perangkat baru.",
    approve_number_rejected:
      "Nomor tersebut tidak cocok, sehingga Guard menolak proses masuk ini. Untuk masuk, mulai lagi dari perangkat baru.",
    approve_unlock_first:
      "Buka kunci Aster di perangkat ini terlebih dahulu untuk menyetujui.",
    approve_keys_changed:
      "Kunci perangkat baru berubah, sehingga Aster tidak dapat menyetujuinya. Mulai proses masuk baru di perangkat tersebut.",
    approve_error: "Aster tidak dapat mengirimkan jawaban Anda. Coba lagi.",
    approve_approved: "Perangkat baru disetujui",
    approve_denied: "Proses masuk ditolak",
    push_sign_in:
      "Perangkat baru ingin masuk ke akun Anda. Buka Aster Mail untuk memeriksanya.",
    push_activity:
      "Ada aktivitas Aster Guard baru di akun Anda. Buka Aster Mail untuk memeriksanya.",
    push_ended: "Permintaan masuk di akun Anda telah berakhir.",
    switch_account_title: "Permintaan masuk untuk akun lain",
    switch_account_message:
      "Ada permintaan masuk yang menunggu untuk {{email}}. Beralih ke akun tersebut untuk memeriksanya.",
    switch_account_confirm: "Beralih akun",
    link_device_step_up_failed:
      "Aster Guard tidak dapat mengonfirmasi identitas Anda untuk persetujuan ini. Coba lagi.",
    code_title: "Kode Guard",
    code_description:
      "Jika perangkat baru meminta kode Guard, masukkan kode ini di perangkat tersebut. Kode berubah setiap 30 detik.",
    code_copy: "Salin",
    code_copied: "Kode Guard disalin",
    code_unavailable:
      "Perangkat ini tidak memiliki kode Guard. Untuk menampilkan kode di sini, setujui perangkat ini dari perangkat yang sudah memiliki Aster Guard.",
    code_seconds_left: "Berubah dalam {{seconds}} dtk",
    setup_step_counter: "Langkah {{step}} dari 3",
    setup_choose_title: "Pilih perlindungan Anda",
    setup_choose_description:
      "Aster Guard meminta persetujuan dari perangkat tepercaya sebelum perubahan penting pada akun diterapkan. Anda dapat mengubah pengaturan ini nanti.",
    setup_new_device_approval: "Setujui perangkat baru",
    setup_new_device_approval_description:
      "Perangkat baru hanya dapat masuk setelah Anda menyetujuinya dari perangkat yang sudah Anda gunakan.",
    setup_approve_mail_apps: "Setujui aplikasi email",
    setup_approve_mail_apps_description:
      "Koneksi Bridge dan token SMTP baru hanya berfungsi setelah Anda menyetujuinya.",
    setup_hold_changes: "Tahan perubahan sensitif",
    setup_hold_changes_description:
      "Perubahan sensitif ditunda sebelum diterapkan, sehingga Anda memiliki waktu untuk membatalkan perubahan yang tidak Anda lakukan.",
    setup_scope_forwarding: "Penerusan dan aturan email",
    setup_scope_recovery_password: "Opsi pemulihan dan kata sandi",
    setup_scope_security_export: "Pengaturan keamanan dan ekspor data",
    setup_recovery_wait: "Tambahkan masa tunggu pada pemulihan akun",
    setup_recovery_wait_description:
      "Pemulihan akun menunggu selama 72 jam, dan perangkat yang Anda setujui dapat menghentikannya.",
    setup_rescue_title: "Simpan kode penyelamatan",
    setup_rescue_description:
      "Jika Anda kehilangan semua perangkat yang disetujui, kode ini dapat digunakan untuk menonaktifkan Aster Guard setelah masa tunggu 72 jam. Simpan di tempat yang aman karena Aster tidak dapat menampilkannya lagi.",
    setup_rescue_copied: "Kode penyelamatan disalin",
    setup_rescue_file_heading: "Kode penyelamatan Aster Guard",
    setup_rescue_one_code:
      "Ini adalah satu kode, bukan lima kode terpisah. Saat menggunakannya, masukkan ke-25 karakternya.",
    setup_rescue_saved:
      "Saya sudah menyimpan kode penyelamatan di tempat yang aman",
    setup_rescue_confirm_label:
      "Untuk mengonfirmasi bahwa Anda telah menyimpannya, masukkan 5 karakter terakhir kode penyelamatan Anda",
    setup_confirm_title: "Aktifkan Aster Guard",
    setup_confirm_description:
      "Untuk menyelesaikan penyiapan, konfirmasikan identitas Anda. Perangkat ini akan menjadi perangkat pertama yang disetujui.",
    setup_confirm_button: "Aktifkan",
    setup_already_on: "Aster Guard sudah aktif untuk akun ini.",
    setup_error: "Aster Guard tidak dapat diaktifkan. Coba lagi.",
    setup_wrong_credentials: "Kata sandi atau kode salah. Coba lagi.",
    setup_code_used:
      "Kode tersebut sudah digunakan. Tunggu kode baru, lalu coba lagi.",
    setup_locked:
      "Terlalu banyak percobaan. Tunggu beberapa menit, lalu coba lagi.",
    setup_done_title: "Aster Guard aktif",
    setup_done_description:
      "Saat masuk di perangkat baru, setujui perangkat tersebut di sini atau masukkan kode Guard di bawah.",
    section_title: "Aster Guard",
    section_description:
      "Setujui perangkat baru dan tahan perubahan sensitif dari perangkat yang Anda percayai.",
    section_set_up: "Siapkan",
    section_off: "Nonaktif",
    section_on: "Aktif",
    switches_error: "Aster tidak dapat mengubah pengaturan Guard. Coba lagi.",
    switches_joined: "Browser ini sekarang dapat menyetujui proses masuk.",
    switches_paused_until:
      "Permintaan persetujuan dijeda hingga {{time}} karena permintaan berulang kali ditolak.",
    switches_recovery_wait_pending:
      "Masa tunggu pemulihan akan mulai melindungi pemulihan akun setelah periode tunggu berakhir.",
    switches_no_rescue_code:
      "Akun Anda tidak memiliki kode penyelamatan. Tanpa kode ini, Anda tidak dapat masuk kembali jika kehilangan semua perangkat yang dapat menyetujui.",
    switches_single_approver:
      "Hanya satu perangkat yang dapat menyetujui proses masuk. Jika Anda kehilangan perangkat itu, Anda memerlukan kode penyelamatan untuk masuk kembali. Agar tetap dapat mengakses akun Anda, tambahkan perangkat kedua yang dapat menyetujui dan simpan kode penyelamatan Anda di tempat yang aman.",
    rescue_row_title: "Kode penyelamatan",
    rescue_row_body:
      "Buat kode baru jika kode Anda hilang atau Anda menduga orang lain pernah melihatnya.",
    rescue_rotate_button: "Buat kode baru",
    rescue_rotate_title: "Buat kode penyelamatan baru",
    rescue_rotate_description:
      "Saat kode baru mulai berlaku, kode lama tidak lagi berfungsi. Simpan kode baru di tempat yang aman karena Aster tidak dapat menampilkannya lagi.",
    rescue_rotate_confirm: "Gunakan kode ini",
    rescue_rotate_applied: "Kode penyelamatan baru Anda sudah aktif.",
    rescue_rotate_held:
      "Kode penyelamatan baru Anda mulai berlaku pada {{time}}.",
    rescue_rotate_error:
      "Kode penyelamatan baru tidak dapat dibuat. Coba lagi.",
    switches_not_an_approver:
      "Browser ini tidak dapat menyetujui proses masuk atau mengubah Guard. Tambahkan browser ini sebagai perangkat penyetuju agar dapat melakukan perubahan di sini.",
    switches_locked_reason:
      "Hanya perangkat penyetuju yang dapat mengubah ini.",
    section_info_title: "Tentang Aster Guard",
    section_info_description:
      "Aster Guard meminta perangkat yang sudah Anda percayai untuk menyetujui setiap proses masuk baru, dan menahan perubahan berisiko agar Anda dapat menghentikannya. Hanya perangkat yang dapat menyetujui proses masuk yang boleh mengubah pengaturan ini. Jika tombol pengaturan tampak redup, browser ini belum menjadi perangkat penyetuju. Tambahkan dari perangkat yang Anda percayai.",
    switches_add_this_browser: "Tambahkan browser ini",
    switches_join_waiting:
      "Di perangkat yang sudah dapat menyetujui proses masuk, masukkan nomor ini:",
    switches_join_failed: "Browser ini tidak berhasil ditambahkan. Coba lagi.",
    switches_turning_off_at: "Dinonaktifkan pada {{time}}",
    devices_title: "Perangkat penyetuju",
    devices_this_device: "Perangkat ini",
    devices_added_at: "Ditambahkan {{time}}",
    devices_remove: "Hapus",
    devices_remove_title: "Hapus perangkat ini?",
    devices_remove_this_device:
      "Perangkat ini tidak akan lagi menyetujui proses masuk dan tidak dapat mengubah pengaturan Guard.",
    devices_remove_held: "Perangkat ini akan dihapus pada {{time}}.",
    devices_remove_error: "Aster tidak dapat menghapus perangkat. Coba lagi.",
    devices_removed: "Perangkat dihapus",
    held_title: "Menunggu konfirmasi",
    held_applies_at: "Berlaku {{time}} ({{left}})",
    held_skip: "Konfirmasikan sekarang",
    held_cancelled: "Perubahan dibatalkan.",
    held_skipped: "Perubahan diterapkan.",
    held_error: "Aster tidak dapat memperbarui perubahan ini. Coba lagi.",
    held_already_ended:
      "Perubahan ini sudah berakhir, sehingga tidak ada yang perlu dibatalkan.",
    held_stale:
      "Aster tidak dapat menerapkan perubahan ini karena akun Anda berubah setelah permintaan dibuat.",
    held_toast: "Ditahan hingga {{time}}",
    held_toast_confirm:
      "Konfirmasikan perubahan ini dari perangkat tersebut untuk menerapkannya sekarang. Jika tidak, perubahan akan diterapkan pada {{time}}.",
    held_view: "Lihat",
    held_kind_forwarding_change: "Perubahan penerusan email",
    held_kind_mail_rule_change: "Perubahan aturan email",
    held_kind_mail_app_activation: "Aplikasi email baru",
    held_kind_guard_device_remove: "Penghapusan perangkat penyetuju",
    held_kind_recovery_email_change: "Perubahan email pemulihan",
    held_kind_recovery_phone_change: "Perubahan nomor telepon pemulihan",
    held_kind_password_change: "Perubahan kata sandi",
    held_kind_second_factor_off: "Autentikasi dua faktor dinonaktifkan",
    held_kind_data_export: "Ekspor data",
    held_kind_pgp_export: "Ekspor kunci PGP",
    held_kind_guard_switches_off: "Perlindungan Guard dinonaktifkan",
    held_kind_account_recovery: "Pemulihan akun",
    held_kind_rescue: "Pemulihan darurat Guard",
    held_kind_rescue_code_rotation: "Kode penyelamatan baru",
    held_kind_unknown: "Perubahan akun",
    not_me: "Bukan saya",
    panic_title: "Amankan akun Anda",
    panic_description:
      "Guard mengeluarkan semua sesi dan perangkat yang belum disetujui sebelum perangkat ini, menghapus perangkat penyetuju yang lebih baru, membatalkan perubahan yang sedang ditahan, dan menjeda permintaan masuk selama satu jam.",
    panic_confirm: "Amankan akun",
    panic_done_title: "Akun Anda sudah diamankan",
    panic_done_info_title: "Yang terjadi",
    panic_done_info_description:
      "Anda memberi tahu Aster Guard bahwa mungkin ada orang lain yang menggunakan akun Anda. Untuk mengeluarkan orang tersebut, Guard mengakhiri semua sesi yang belum disetujui sebelum perangkat ini, menghapus perangkat penyetuju yang ditambahkan setelahnya, dan membatalkan semua perubahan yang sedang ditahan. Email, kontak, dan pengaturan Anda tetap seperti semula. Selanjutnya, ubah kata sandi karena orang yang berhasil masuk mungkin mengetahuinya.",
    panic_done_description:
      "Guard telah mengamankan akun Anda. Berikut perubahan yang dilakukan.",
    panic_signed_out_sessions: "Sesi yang dikeluarkan: {{count}}",
    panic_removed_devices: "Perangkat yang dihapus: {{count}}",
    panic_cancelled_changes: "Perubahan yang dibatalkan: {{count}}",
    panic_change_password: "Ubah kata sandi",
    panic_password_later:
      "Untuk mengubah kata sandi, gunakan perangkat yang sudah menjadi perangkat penyetuju setidaknya selama 7 hari.",
    panic_error: "Aster tidak dapat mengamankan akun Anda. Coba lagi.",
    panic_needs_approver:
      "Untuk menggunakan fitur ini, buka Aster Mail di salah satu perangkat penyetuju Anda.",
    recovery_held_title: "Pemulihan ditahan",
    recovery_held_body:
      "Guard menahan pemulihan akun selama 72 jam. Kata sandi baru Anda berlaku pada {{time}}, kecuali perangkat penyetuju menghentikannya.",
    rescue_waiting_title: "Pemulihan darurat sedang berlangsung",
    rescue_applied_title: "Pemulihan darurat selesai",
    rescue_applied_body:
      "Aster Guard dinonaktifkan. Masuk dengan kata sandi, lalu siapkan Guard kembali untuk melindungi akun Anda.",
    rescue_sign_in: "Masuk",
    rescue_stopped_title: "Pemulihan darurat dihentikan",
    rescue_stopped_body:
      "Perangkat yang masuk ke akun Anda menghentikan pemulihan darurat ini, sehingga Aster Guard tetap aktif.",
    veto_title: "Hentikan pemulihan darurat",
    veto_working: "Menghentikan pemulihan darurat…",
    veto_done_title: "Pemulihan darurat dihentikan",
    veto_done_body:
      "Pemulihan darurat dihentikan dan Aster Guard tetap aktif. Untuk menjaga keamanan akun, ubah kata sandi Anda.",
    veto_invalid: "Tautan ini sudah kedaluwarsa atau pernah digunakan.",
    veto_error:
      "Pemulihan darurat tidak dapat dihentikan. Coba lagi atau masuk di perangkat yang disetujui untuk menghentikannya.",
    veto_sign_in: "Buka halaman masuk",
    veto_prompt:
      "Jika Anda tidak meminta penonaktifan Aster Guard atau pemulihan akun, hentikan permintaan ini sekarang. Aster Guard akan tetap aktif.",
    veto_confirm: "Hentikan permintaan",
    rescue_banner:
      "Seseorang memulai pemulihan darurat yang akan menonaktifkan Aster Guard.",
    rescue_banner_stop: "Hentikan pemulihan darurat",
    rescue_banner_stopped:
      "Anda menghentikan pemulihan darurat dan Aster Guard tetap aktif. Jika bukan Anda yang memulainya, segera ubah kata sandi.",
    rescue_banner_error: "Pemulihan darurat tidak dapat dihentikan. Coba lagi.",
    criterion_guard: "Persetujuan perangkat baru dengan Aster Guard",
    criterion_guard_turning_off: "Sedang dinonaktifkan",
    approve_request_label: "Detail permintaan masuk",
    approve_expires_in: "Kedaluwarsa dalam {{time}}",
    approve_expired_chip: "Kedaluwarsa",
    approve_approved_body:
      "Perangkat baru sekarang dapat menyelesaikan proses masuk.",
    approve_denied_body:
      "Perangkat baru tidak dapat masuk. Jika Anda tidak mencoba masuk, ubah kata sandi untuk menjaga keamanan akun.",
    approve_unknown_location: "Lokasi tidak diketahui",
    held_empty_title: "Tidak ada perubahan yang ditahan",
    held_empty_body:
      "Saat Guard menahan perubahan sensitif, perubahan tersebut akan muncul di sini agar Anda dapat membatalkannya.",
    held_count: "Ditahan: {{count}}",
    held_status_chip: "Ditahan",
    held_urgent_chip: "Perlu perhatian",
    held_urgent_body:
      "Jika Anda tidak memulai perubahan ini, batalkan sekarang dan amankan akun Anda.",
    held_progress_label: "Masa tunggu",
    setup_hold_scopes_title: "Perubahan yang akan ditahan",
    panic_will_sign_out:
      "Mengeluarkan semua sesi yang lebih baru atau belum disetujui",
    panic_will_remove_devices:
      "Menghapus perangkat penyetuju yang ditambahkan setelah perangkat ini",
    panic_will_cancel_changes: "Membatalkan semua perubahan yang ditahan",
    section_protections_count: "{{on}} dari {{total}} perlindungan aktif",
    section_on_description:
      "Perangkat yang Anda setujui melindungi proses masuk dan perubahan sensitif.",
    intro_title: "Aster Guard",
    intro_lead:
      "Dengan Aster Guard, perangkat Anda sendiri menyetujui setiap proses masuk baru, dan perubahan berisiko ditahan agar Anda dapat menghentikannya.",
    intro_approve_title: "Setujui proses masuk baru",
    intro_approve_body:
      "Masukkan nomor dari perangkat baru di ponsel yang Anda percayai.",
    intro_hold_title: "Tahan perubahan berisiko",
    intro_hold_body:
      "Perubahan kata sandi, pemulihan, dan penerusan ditunda sampai Anda mengonfirmasikannya dari perangkat tepercaya, sehingga Anda dapat menghentikannya.",
    intro_rescue_title: "Simpan kode penyelamatan",
    intro_rescue_body:
      "Jika Anda kehilangan semua perangkat, kode penyelamatan dapat membantu Anda masuk kembali. Tidak seorang pun di Aster dapat menonaktifkan Guard untuk Anda.",
    intro_note:
      "Aster Guard gratis di semua paket dan penyiapannya membutuhkan sekitar satu menit.",
    intro_start: "Siapkan Aster Guard",
    intro_not_now: "Nanti saja",
    section_header_on: "Aster Guard aktif",
    section_header_off: "Aster Guard nonaktif",
    section_header_on_description:
      "Proses masuk baru memerlukan persetujuan dari salah satu perangkat Anda.",
    section_more_devices: "+{{count}}",
    section_protections_title: "Perlindungan",
    section_off_description:
      "Aster Guard nonaktif. Siapkan untuk menyetujui perangkat baru dari perangkat yang Anda percayai.",
    setup_scope_forwarding_description:
      "Alamat penerusan baru dan perubahan aturan email ditahan sebelum diterapkan.",
    setup_scope_recovery_password_description:
      "Perubahan kata sandi serta email atau nomor telepon pemulihan baru ditahan sebelum diterapkan.",
    setup_scope_security_export_description:
      "Penonaktifan autentikasi dua faktor serta ekspor data atau kunci ditahan sebelum diterapkan.",
    panic_sessions_label: "sesi dikeluarkan",
    panic_sessions_label_one: "sesi dikeluarkan",
    panic_sessions_label_other: "sesi dikeluarkan",
    panic_devices_label: "perangkat dihapus",
    panic_devices_label_one: "perangkat dihapus",
    panic_devices_label_other: "perangkat dihapus",
    panic_changes_label: "perubahan dibatalkan",
    panic_changes_label_one: "perubahan dibatalkan",
    panic_changes_label_other: "perubahan dibatalkan",
    error_paused:
      "Aster Guard menjeda permintaan ini setelah terlalu banyak percobaan. Anda dapat mencoba lagi pada {{time}}.",
    error_paused_soon:
      "Aster Guard menjeda permintaan ini setelah terlalu banyak percobaan. Coba lagi sebentar.",
    error_too_many:
      "Saat ini akun ini memiliki terlalu banyak permintaan masuk. Anda dapat mencoba lagi pada {{time}}.",
    error_too_many_soon:
      "Saat ini akun ini memiliki terlalu banyak permintaan. Tunggu sebentar, lalu coba lagi.",
    error_request_gone:
      "Permintaan ini kedaluwarsa atau sudah dijawab di perangkat lain.",
    error_device_required:
      "Hanya perangkat yang disetujui yang dapat melakukan tindakan ini. Gunakan perangkat yang Anda setujui untuk Aster Guard.",
    error_not_allowed:
      "Perangkat ini tidak dapat melakukan tindakan tersebut. Gunakan perangkat lain yang disetujui.",
    error_disabled:
      "Aster Guard nonaktif untuk akun ini, sehingga tidak ada yang perlu disetujui.",
    error_request_conflict:
      "Perangkat lain mengubah permintaan ini pada saat yang sama. Segarkan halaman, lalu coba lagi.",
    error_last_device:
      "Ini satu-satunya perangkat yang disetujui untuk Aster Guard, sehingga Anda tidak dapat menghapus atau mengeluarkannya. Setujui perangkat lain terlebih dahulu atau nonaktifkan Aster Guard.",
    error_backup_device_required:
      "Untuk mengaktifkan Aster Guard, masuklah ke Aster terlebih dahulu di perangkat kedua, seperti ponsel atau komputer lain.",
    step_phone_title: "Aktifkan dari ponsel Anda",
    step_phone_body: "Buka Aster Mail, lalu masuk ke Setelan > Aster Guard.",
    step_device_title: "Tambahkan perangkat kedua",
    step_device_body: "Masuk di ponsel atau komputer lain agar Anda punya cadangan.",
    error_device_pending:
      "Perangkat ini dapat menyetujui permintaan mulai {{time}}.",
    error_device_pending_soon:
      "Perangkat ini belum disetujui. Perangkat dapat menyetujui permintaan dalam beberapa menit.",
    error_held:
      "Aster Guard menahan perubahan ini untuk melindungi akun Anda. Perubahan berlaku pada {{time}}, kecuali Anda membatalkannya.",
    error_held_soon:
      "Aster Guard menahan perubahan ini untuk melindungi akun Anda. Perubahan akan segera berlaku kecuali Anda membatalkannya.",
    error_upgrade:
      "Versi Aster Mail ini sudah usang. Perbarui aplikasi, lalu coba lagi.",
    error_action_invalid:
      "Aster Guard tidak dapat memverifikasi tanda tangan perangkat ini. Muat ulang halaman, lalu coba lagi.",
    error_step_up: "Konfirmasikan kembali identitas Anda untuk melanjutkan.",
    step_up_password_wrong: "Kata sandi salah.",
    step_up_password_wrong_held:
      "Kata sandi salah. Saat perubahan kata sandi sedang ditahan, masukkan kata sandi saat ini, bukan kata sandi baru.",
    step_up_code_wrong:
      "Kode autentikator salah. Masukkan kode terbaru dari aplikasi autentikator.",
    step_up_code_required: "Masukkan kode 6 digit dari aplikasi autentikator.",
    step_up_key_failed:
      "Kunci keamanan Anda tidak dapat diverifikasi. Coba lagi.",
    step_up_attempts_left:
      "Tersisa {{count}} percobaan sebelum akun dikunci selama 15 menit.",
    step_up_attempts_left_one:
      "Tersisa 1 percobaan sebelum akun dikunci selama 15 menit.",
    step_up_attempts_left_other:
      "Tersisa {{count}} percobaan sebelum akun dikunci selama 15 menit.",
    step_up_locked:
      "Terlalu banyak percobaan yang salah, sehingga akun Anda dikunci. Anda dapat mencoba lagi pada {{time}}.",
    step_up_locked_soon:
      "Terlalu banyak percobaan yang salah. Tunggu sebentar, lalu coba lagi.",
    step_up_description_password_held:
      "Perubahan kata sandi sedang ditahan. Untuk mengonfirmasi identitas, masukkan kata sandi saat ini, bukan kata sandi baru. Jika menggunakan aplikasi autentikator, masukkan juga kodenya.",
    error_device_keys:
      "Kunci Aster Guard pada perangkat ini tidak valid. Hapus perangkat ini dari Aster Guard, lalu tambahkan kembali.",
    error_device_unknown:
      "Aster Guard tidak mengenali perangkat ini. Tambahkan kembali melalui pengaturan Aster Guard.",
    error_veto_invalid:
      "Anda tidak dapat lagi menghentikan pemulihan darurat ini karena prosesnya sudah selesai atau dihentikan.",
    error_offline: "Anda sedang luring. Periksa koneksi, lalu coba lagi.",
    sign_in_paused_until:
      "Terlalu banyak percobaan, sehingga permintaan ini dijeda hingga {{time}}.",
    sign_in_again: "Masuk lagi",
    sign_in_on_hold_title: "Proses masuk dijeda",
    sign_in_on_hold_until:
      "Proses masuk akun ini dijeda karena beberapa permintaan tidak dijawab. Anda dapat mencoba lagi pada {{time}}.",
    switches_join_denied:
      "Perangkat Anda yang lain menolak permintaan untuk menambahkan browser ini.",
    switches_join_expired:
      "Permintaan untuk menambahkan browser ini kedaluwarsa. Coba lagi dan setujui permintaan di perangkat lain.",
    setup_who_for:
      "Aster Guard ditujukan untuk akun berisiko tinggi. Setelah disiapkan, setiap proses masuk baru memerlukan persetujuan dari perangkat yang Anda setujui, dan penonaktifan Aster Guard membutuhkan waktu 24 jam.",
    setup_only_device_warning:
      "Browser ini akan menjadi satu-satunya perangkat yang disetujui. Jika Anda kehilangan akses ke browser ini, Anda memerlukan kode penyelamatan untuk masuk.",
    setup_carry_device_tip:
      "Setelah penyiapan, setujui perangkat yang selalu Anda bawa, seperti ponsel.",
    intro_hold_timing_body:
      "Perubahan kata sandi dan keamanan ditahan selama 24 jam, penerusan dan aturan email selama 1 jam, serta perubahan pemulihan selama 72 jam, sehingga Anda dapat menghentikannya.",
    setup_progress_keys: "Langkah 1 dari 3: Membuat kunci untuk perangkat ini",
    setup_progress_server:
      "Langkah 2 dari 3: Mengaktifkan Aster Guard untuk akun Anda",
    setup_progress_device:
      "Langkah 3 dari 3: Menyimpan perangkat ini sebagai perangkat yang disetujui",
    setup_retry: "Coba lagi",
  },

  mail: {
    move_to_to_field: "Pindahkan ke Kepada",
    move_to_cc_field: "Pindahkan ke Cc",
    move_to_bcc_field: "Pindahkan ke Bcc",
    recipient_options: "Opsi untuk {email}",
    edit_recipient_address: "Edit alamat penerima",
    remove_recipient: "Hapus {email}",
    resize_reading_pane: "Ubah ukuran panel baca",
    image_size_prompt_title: "Kurangi ukuran gambar dalam pesan ini?",
    image_size_prompt_description:
      "Gambar yang lebih kecil lebih cepat dikirim dan tetap memenuhi batas ukuran penyedia email lain. Ukuran asli mempertahankan semua detail.",
    image_size_reduce: "Kurangi ukuran gambar",
    image_size_original: "Pertahankan ukuran asli",
    link_menu_open: "Buka tautan",
    link_menu_copy: "Salin tautan",
    image_viewer_title: "Gambar",
    image_menu_view: "Lihat gambar",
    image_menu_copy_link: "Salin alamat tautan",
    image_menu_copy: "Salin gambar",
    image_menu_save: "Simpan gambar",
    image_copied: "Gambar disalin ke papan klip",
    image_copy_failed: "Gambar tidak dapat disalin. Coba lagi.",
    image_save_failed: "Gambar tidak dapat disimpan. Coba lagi.",
    alias_view_sent: "Lihat email terkirim",
    alias_direction_label: "Arah email",
    alias_direction_all: "Semua",
    alias_direction_received: "Diterima",
    alias_direction_sent: "Terkirim",
    alias_sent_indexing:
      "Email terkirim yang lebih lama masih sedang diindeks.",
    sender_identity_rotated:
      "Identitas enkripsi pengirim ini berubah sejak terakhir kali Anda bertukar pesan. Jika perubahan ini tidak Anda duga, konfirmasikan kepada pengirim melalui cara lain.",
    sender_identity_downgraded:
      "Pesan dari pengirim ini tidak lagi dilindungi enkripsi pascakuantum. Jika perubahan ini tidak Anda duga, konfirmasikan kepada pengirim melalui cara lain.",
    sender_identity_unreadable:
      "Kunci enkripsi pengirim yang tersimpan tidak dapat dibaca di perangkat ini, sehingga pesan ini tidak dapat diverifikasi. Untuk memverifikasi pesannya kembali, konfirmasikan kunci tersebut kepada pengirim melalui cara lain, lalu pilih Percayai kunci baru.",
    recipient_identity_changed:
      "Kunci enkripsi untuk {{email}} berubah. Jika perubahan ini tidak Anda duga, konfirmasikan terlebih dahulu kepada penerima melalui cara lain sebelum mengirim informasi sensitif.",
    message_password_requirements:
      "Gunakan setidaknya 12 karakter dan sertakan angka, simbol, atau kombinasi huruf kapital dan huruf kecil.",
    recipient_identity_unconfirmed:
      "Perangkat ini belum mengonfirmasi kunci enkripsi untuk {{email}}. Anda dapat mengonfirmasinya kapan saja.",
    recipient_identity_untrusted:
      "Kunci enkripsi untuk {{email}} berubah dan kunci baru tidak dapat dikonfirmasi. Untuk mengirim ke alamat ini, konfirmasikan perubahan tersebut kepada penerima melalui cara lain, lalu pilih Percayai kunci baru.",
    recipient_identity_unverifiable:
      "Kunci yang dipublikasikan untuk {{email}} gagal dalam pemeriksaan tanda tangan, sehingga tidak dapat digunakan. Coba lagi nanti. Jika masalah berlanjut, hubungi orang tersebut dengan cara lain.",
    recipient_identity_retired:
      "Kunci enkripsi yang ditawarkan untuk {{email}} adalah kunci lama yang sudah diganti, sehingga tidak dapat dipercaya. Untuk mengirim ke alamat ini, konfirmasikan kunci saat ini dengan cara lain.",
    sender_identity_retired:
      "Kunci enkripsi pengirim ini adalah kunci lama yang sudah diganti, sehingga tidak dapat dipercaya. Konfirmasikan kunci saat ini dengan cara lain.",
    trust_new_key: "Percayai kunci baru",
    trust_new_key_failed:
      "Kunci enkripsi berubah atau tidak dapat diperiksa, sehingga tidak dipercaya. Untuk memeriksa kunci saat ini, coba lagi.",
    encrypted_message_unavailable:
      "Pesan ini tidak dapat didekripsi. Pengirim mungkin menggunakan kunci yang sudah usang.",
    pgp_password_protected_title: "Pesan dilindungi kata sandi",
    pgp_password_protected_description:
      "Pengirim mengenkripsi pesan ini dengan kata sandi. Masukkan kata sandi yang dibagikan kepada Anda untuk membacanya.",
    pgp_password_placeholder: "Kata sandi",
    pgp_password_decrypt: "Dekripsi",
    pgp_password_decrypting: "Mendekripsi...",
    pgp_password_incorrect:
      "Kata sandi tersebut tidak cocok. Periksa kepada pengirim, lalu coba lagi.",
    all_on_page_selected:
      "Semua {{ count }} percakapan di halaman ini dipilih.",
    all_on_page_selected_one: "{{ count }} percakapan di halaman ini dipilih.",
    select_all_in_folder: "Pilih semua {{ count }} percakapan di {{ folder }}",
    select_all_in_folder_one: "Pilih {{ count }} percakapan di {{ folder }}",
    select_all_in_folder_unknown: "Pilih semua percakapan di {{ folder }}",
    all_in_folder_selected_unknown: "Semua percakapan di {{ folder }} dipilih.",
    all_in_folder_selected: "Semua {{ count }} percakapan dipilih.",
    all_in_folder_selected_one: "{{ count }} percakapan dipilih.",
    inbox: "Kotak masuk",
    sent: "Terkirim",
    drafts: "Draf",
    starred: "Berbintang",
    archive: "Arsip",
    archive_action: "Arsipkan",
    archive_conversation_count: "Arsipkan percakapan ({{count}} pesan)",
    move_conversation_to_trash_count:
      "Pindahkan percakapan ke Sampah ({{count}} pesan)",
    spam: "Spam",
    trash: "Sampah",
    scheduled: "Terjadwal",
    snoozed: "Ditunda",
    all_mail: "Semua email",
    compose: "Tulis email",
    primary: "Utama",
    social: "Sosial",
    promotions: "Promo",
    updates: "Pembaruan",
    forums: "Forum",
    purchases: "Pembelian",
    all: "Semua",
    reply: "Balas",
    reply_all: "Balas semua",
    forward: "Teruskan",
    react: "Beri reaksi",
    you_reacted_with: "Anda memberi reaksi {{emoji}}",
    reaction_sent: "Reaksi terkirim",
    reacted_with: "{{name}} memberi reaksi {{emoji}}",
    reply_subject_prefix: "Re:",
    reply_from_mismatch_title: "Balas dari alamat lain?",
    reply_from_mismatch_message:
      "Email ini diterima di {{ received }}, tetapi balasan Anda akan dikirim dari {{ selected }}. Membalas dari alamat lain dapat mengungkap alamat tersebut kepada pengirim, dan balasan Anda mungkin ditolak.",
    reply_from_mismatch_use_received: "Gunakan alamat penerima email ini",
    sending_disabled_badge: "Pengiriman nonaktif",
    shake_feedback_prompt: "Ada yang tidak berfungsi? Beri tahu kami.",
    shake_feedback_send: "Kirim masukan",
    shake_feedback_dismiss: "Tidak, terima kasih",
    reply_from_mismatch_banner:
      "Email ini diterima di {{ received }}, tetapi balasan Anda akan dikirim dari {{ selected }}.",
    reply_from_mismatch_banner_switch: "Kirim dari {{ received }}",
    reply_from_mismatch_send_anyway: "Tetap kirim",
    reply_from_unknown_title: "Periksa alamat pengirim",
    reply_from_unknown_message:
      "Aster tidak dapat memastikan alamat Anda yang menerima email ini. Balasan Anda akan dikirim dari {{ selected }}. Untuk mengirim dari alamat lain, batalkan dan pilih alamat tersebut terlebih dahulu.",
    forward_subject_prefix: "Fwd:",
    forward_as_attachment: "Teruskan sebagai lampiran",
    forward_as_attachment_failed:
      "Email ini tidak dapat dilampirkan. Coba lagi.",
    priority: "Prioritas",
    priority_high: "Tinggi",
    priority_normal: "Normal",
    priority_low: "Rendah",
    high_priority: "Prioritas tinggi",
    low_priority: "Prioritas rendah",
    edit_subject: "Edit subjek",
    reset_subject: "Atur ulang subjek",
    field_not_editable: "Kolom ini tidak dapat diedit",
    reply_quote_header: "Pada {{ date }}, {{ name }} menulis:",
    to: "Kepada",
    cc: "Cc",
    bcc: "Bcc",
    subject: "Subjek",
    from: "Dari",
    date: "Tanggal",
    attachments: "Lampiran",
    attachment_chips_more: "+{{count}} lagi",
    page_of_total: "Halaman {{current}} dari {{total}}",
    page_jump_newest: "Terbaru",
    page_jump_oldest: "Terlama",
    page_jump_go_to: "Buka halaman",
    page_jump_input: "Nomor halaman",
    page_jump_invalid: "Masukkan nomor halaman dari 1 hingga {{total}}",
    total_pages_label: "{{count}} halaman",
    total_pages_label_one: "{{count}} halaman",
    loading_preview: "Memuat pratinjau…",
    preview_failed:
      "Pratinjau tidak dapat dimuat. Buka email untuk melihatnya.",
    pdf_preview_failed:
      "PDF ini tidak dapat ditampilkan di sini. Unduh untuk membukanya.",
    pdf_password_title: "PDF ini dilindungi kata sandi",
    pdf_password_description:
      "Untuk melihat PDF ini, masukkan kata sandinya. Kata sandi tetap tersimpan di perangkat ini.",
    pdf_password_label: "Kata sandi PDF",
    pdf_password_incorrect: "Kata sandi salah. Coba lagi.",
    pdf_password_submit: "Buka",
    pdf_password_protected: "Dilindungi kata sandi",
    translation_offer: "Pesan ini menggunakan bahasa {{language}}.",
    translation_translate: "Terjemahkan",
    translation_translate_to: "Terjemahkan ke {{language}}",
    translation_message_language: "Bahasa pesan",
    translation_offer_download:
      "Pesan ini menggunakan bahasa {{language}}. Untuk menerjemahkannya, paket bahasa akan diunduh.",
    translation_translate_download: "Terjemahkan (unduhan {{size}})",
    translation_in_progress: "Menerjemahkan di perangkat Anda…",
    translation_translated_from:
      "Diterjemahkan dari {{language}} di perangkat Anda.",
    translation_limited_quality:
      "Kualitas terjemahan untuk bahasa ini mungkin lebih rendah.",
    translation_show_original: "Tampilkan teks asli",
    translation_show_translation: "Tampilkan terjemahan",
    translation_showing_original: "Menampilkan pesan asli.",
    translation_unavailable: "Pesan ini tidak dapat diterjemahkan.",
    translation_unsupported: "{{language}} belum didukung.",
    translation_unsupported_info_title: "Mengapa pesan ini tidak diterjemahkan",
    translation_unsupported_info_body:
      "Penerjemahan sepenuhnya berjalan di perangkat Anda, sehingga hanya tersedia untuk paket bahasa yang disediakan Aster. Paket untuk {{language}} belum tersedia, dan tidak ada data yang dikirim ke server.",
    translation_unsupported_info_body_list:
      "Penerjemahan sepenuhnya berjalan di perangkat Anda, sehingga hanya tersedia untuk paket bahasa yang disediakan Aster. Paket untuk {{language}} belum tersedia. Bahasa yang saat ini tersedia: {{languages}}. Tidak ada data yang dikirim ke server.",
    translation_unavailable_info_title: "Mengapa pesan ini tidak diterjemahkan",
    translation_unavailable_info_body:
      "Penerjemah di perangkat tidak dapat menyelesaikan pesan ini. Hal ini dapat terjadi jika paket bahasa masih diunduh, pesan mencampur beberapa bahasa, atau sebagian besar isinya berupa nama, angka, dan tautan. Tidak ada data yang dikirim ke server.",
    no_subject: "(Tanpa subjek)",
    no_messages: "Tidak ada pesan",
    unread: "Belum dibaca",
    mark_as_read: "Tandai sudah dibaca",
    mark_as_unread: "Tandai belum dibaca",
    find_emails_from: "Cari email dari {{sender}}",
    move_to: "Pindahkan ke",
    move_n_conversations: "Pindahkan {{ count }} percakapan",
    move_n_conversations_one: "Pindahkan {{count}} percakapan",
    move_n_conversations_other: "Pindahkan {{count}} percakapan",
    label: "Label",
    send: "Kirim",
    discard: "Buang",
    save_draft: "Simpan draf",
    back: "Kembali",
    archiving: "Mengarsipkan...",
    mark_as_spam: "Tandai sebagai spam",
    marking_as_spam: "Menandai sebagai spam...",
    move_to_trash: "Pindahkan ke Sampah",
    moving_to_trash: "Memindahkan ke Sampah...",
    delete_permanently: "Hapus permanen",
    deleting_permanently: "Menghapus secara permanen...",
    sending_in: "Mengirim dalam",
    press_to_undo: "untuk mengurungkan",
    tap_undo_to_cancel: "Ketuk tombol urungkan untuk membatalkan",
    view_message: "Lihat pesan",
    open_full_view: "Buka tampilan penuh",
    cancel_sending: "Batalkan pengiriman email",
    send_immediately: "Kirim email sekarang",
    new_message: "Pesan baru",
    expand_compose: "Perbesar jendela penulisan",
    minimize_compose: "Minimalkan jendela penulisan",
    resize_compose: "Ubah ukuran jendela penulisan",
    resize_image: "Ubah ukuran gambar",
    image_options: "Opsi gambar",
    image_size_small: "Kecil",
    image_size_best_fit: "Paling pas",
    image_size_actual: "Ukuran asli",
    image_edit_alt_text: "Edit teks alternatif",
    image_alt_text_label: "Teks alternatif",
    close_compose: "Tutup jendela penulisan",
    enter_fullscreen: "Masuk ke mode layar penuh",
    exit_fullscreen: "Keluar dari mode layar penuh",
    draft: "Draf",
    to_label: "Kepada",
    cc_label: "Cc",
    bcc_label: "Bcc",
    encrypted: "Terenkripsi",
    snooze: "Tunda",
    unsnooze: "Batalkan penundaan",
    pin: "Sematkan",
    pin_to_top: "Sematkan di atas",
    unpin: "Lepas sematan",
    mute: "Bisukan",
    print: "Cetak",
    view_source: "Lihat sumber",
    show_plain_text: "Tampilkan sebagai teks biasa",
    show_original: "Tampilkan teks asli",
    share: "Bagikan",
    download_file_named: "Unduh {{ filename }}",
    to_recipients_prefix: "kepada {{ recipients }}",
    received_on_prefix: "diterima di {{ address }}",
    received_via_alias: "dikirim ke alias Anda {{ address }}",
    alias_sender_leaked_title: "Alamat ini mungkin telah bocor atau dijual",
    alias_sender_unexpected:
      "{{ domain }} bukan salah satu situs web yang Anda simpan untuk {{ address }}.",
    alias_sender_ghost:
      "{{ domain }} menulis ke alias ghost Anda {{ address }}, tetapi Anda belum menulis dalam percakapan ini.",
    alias_sender_disable: "Nonaktifkan alamat ini",
    alias_sender_approve: "Pengirim ini aman",
    exact_sent: "Dikirim: {{ date }}",
    exact_received: "Diterima: {{ date }}",
    forwarded_via: "melalui {{ address }}",
    forwarded_by_label: "Diteruskan oleh",
    new_reaction: "Reaksi baru",
    removing_returns_to_sent: "Menghapusnya dari folder akan mengembalikannya ke Terkirim.",
    move_to_folder: "Pindahkan ke folder",
    apply_label: "Terapkan label",
    select: "Pilih",
    selected: "dipilih",
    mark_all_read: "Tandai semua sudah dibaca",
    empty_trash: "Kosongkan Sampah",
    empty_spam: "Kosongkan Spam",
    report_phishing: "Laporkan phishing",
    not_spam: "Bukan spam",
    not_spam_reports_domains:
      "Tindakan ini melaporkan domain pengirim dan domain tautan dalam pesan, serta hash alamat pengirim, ke Aster.",
    pending_send_failed: "Pesan ini tidak dapat dikirim.",
    pending_send_offline:
      "Menunggu koneksi. Pesan ini akan dikirim saat Anda kembali online.",
    offline_saved_copy:
      "Anda sedang luring. Ini adalah salinan yang disimpan di perangkat ini.",
    send_failed_title: "Pesan ini tidak terkirim.",
    send_failed_help: "Periksa alamatnya, lalu kirim ulang pesan.",
    spam_reasons_title: "Pesan ini dipindahkan ke Spam",
    spam_reason_content_analysis: "Isi pesan ini terlihat seperti spam",
    spam_reason_spf_fail: "Pengirim gagal dalam verifikasi SPF",
    spam_reason_dkim_fail: "Tanda tangan DKIM pesan ini tidak valid",
    spam_reason_dmarc_fail: "Domain pengirim gagal dalam autentikasi DMARC",
    spam_reason_missing_headers:
      "Pesan ini tidak memiliki header email standar",
    spam_reason_reply_to_mismatch:
      "Alamat balasan tidak cocok dengan alamat pengirim",
    spam_reason_future_dated: "Tanggal pesan ini berada di masa mendatang",
    spam_reason_phishing_url:
      "Pesan ini berisi tautan yang tercantum dalam daftar blokir phishing",
    spam_reason_phishing_domain:
      "Pesan ini menautkan ke domain yang terkait dengan phishing",
    spam_reason_user_spam_learning:
      "Anda sebelumnya melaporkan spam dari domain pengirim ini",
    spam_reason_global_domain_reputation: "Reputasi domain pengirim ini buruk",
    spam_reason_auth_hard_fail: "Pengirim tidak dapat diautentikasi",
    spam_reason_sender_marked_spam: "Anda menandai pengirim ini sebagai spam",
    block_sender: "Blokir pengirim",
    block_sender_spam_warning:
      "Email baru dari pengirim ini akan masuk ke Spam. Anda dapat membuka blokirnya nanti dari daftar blokir.",
    block_sender_confirm_message:
      "Blokir {{email}}? Anda tidak akan menerima email dari alamat ini lagi.",
    blocking: "Memblokir...",
    block: "Blokir",
    unblock_sender: "Buka blokir pengirim",
    unsubscribe: "Berhenti berlangganan",
    copy_code: "Salin kode",
    copy_code_value: "Salin kode {{code}}",
    copy_subject: "Salin subjek",
    code_copied: "Kode disalin",
    subject_copied: "Subjek disalin",
    load_all_thread_messages: "Muat semua pesan",
    load_external_content: "Muat konten eksternal",
    external_content_hidden: "Konten eksternal disembunyikan",
    show_external_content: "Tampilkan konten",
    trackers_blocked_count: "Pelacak diblokir: {{count}}",
    trackers_stay_blocked:
      "Pelacak tetap diblokir saat Anda menampilkan konten.",
    always_load_images_from: "Selalu muat gambar dari {{domain}}",
    image_loading_settings: "Pengaturan gambar",
    image: "gambar",
    images: "gambar",
    tracker: "pelacak",
    trackers: "pelacak",
    font: "font",
    fonts: "font",
    stylesheet: "lembar gaya",
    unsubscribe_title: "Berhenti berlangganan",
    unsubscribe_from_sender_title: "Berhenti berlangganan dari {{name}}?",
    unsubscribe_from_list_title: "Berhenti berlangganan dari milis ini?",
    unsubscribe_one_click_body:
      "Aster Mail akan mengirimkan permintaan berhenti berlangganan untuk Anda.",
    unsubscribe_mailto_body:
      "Aster Mail akan mengirimkan email berhenti berlangganan untuk Anda.",
    unsubscribe_link_body:
      "Pengirim ini menangani permintaan berhenti berlangganan melalui situs webnya.",
    unsubscribe_senders_title: "Berhenti berlangganan dari {{count}} pengirim?",
    unsubscribe_senders_title_one:
      "Berhenti berlangganan dari {{count}} pengirim?",
    unsubscribe_bulk_body:
      "Aster Mail akan mengirimkan permintaan berhenti berlangganan kepada setiap pengirim yang menerimanya.",
    unsubscribe_confirm_message: "Berhenti berlangganan dari milis ini?",
    manual_unsubscribe_link: "Tautan berhenti berlangganan manual:",
    max_composers_warning:
      "Anda dapat membuka hingga tiga jendela penulisan email sekaligus. Untuk memulai yang baru, tutup salah satunya. Draf Anda sudah disimpan.",
    edit_draft: "Edit draf",
    schedule: "Jadwalkan",
    scheduling: "Menjadwalkan",
    saved: "Tersimpan",
    write_message: "Tulis pesan Anda...",
    show_quoted_text: "Tampilkan teks kutipan",
    hide_quoted_text: "Sembunyikan teks kutipan",
    remove_quoted_text: "Hapus teks kutipan",
    edit_quoted_text: "Edit teks kutipan",
    quoted_text_removed: "Teks kutipan dihapus",
    restore_quoted_text: "Pulihkan",
    quote_withheld:
      "Teks asli tidak disertakan karena berasal dari pesan terenkripsi.",
    reply_without_quote: "Teks asli tidak disertakan dalam balasan ini.",
    include_quoted_text: "Sertakan teks",
    quote_withheld_with_attachments:
      "Teks asli dan lampiran tidak disertakan karena berasal dari pesan terenkripsi. Lampiran: {{names}}",
    include_text_and_attachments: "Sertakan teks dan lampiran",
    quote_check_recipients:
      "Teks asli berasal dari pesan terenkripsi. Periksa penerima sebelum Anda mengirimnya.",
    confirm_quote_recipients: "Konfirmasi penerima",
    quote_choice_title: "Sertakan teks asli?",
    quote_choice_body:
      "Teks ini berasal dari pesan terenkripsi. Jika Anda menyertakannya, semua orang yang Anda kirimi dapat membacanya.",
    quote_choice_body_with_attachments:
      "Teks dan lampiran ini berasal dari pesan terenkripsi. Jika Anda menyertakannya, semua orang yang Anda kirimi dapat membacanya. Lampiran: {{names}}",
    leave_out_quoted_text: "Jangan sertakan",
    attach_encrypted_title: "Lampirkan pesan ini?",
    attach_encrypted_body:
      "Pesan ini terenkripsi saat Anda menerimanya. Salinan yang dilampirkan sudah didekripsi, sehingga semua orang yang Anda kirimi dapat membacanya.",
    attach_message_action: "Lampirkan",
    show_forwarded: "Tampilkan email terusan",
    hide_forwarded: "Sembunyikan email terusan",
    delete_this_draft: "Hapus draf ini?",
    all_emails: "Semua email",
    unread_only: "Hanya yang belum dibaca",
    read_only: "Hanya yang sudah dibaca",
    with_attachments: "Dengan lampiran",
    filter: "Filter",
    sort_by: "Urutkan berdasarkan",
    sort_date: "Tanggal",
    sort_field_sender: "Pengirim",
    sort_field_subject: "Subjek",
    sort_field_size: "Ukuran",
    sort_a_to_z: "A ke Z",
    sort_z_to_a: "Z ke A",
    sort_largest_first: "Terbesar dulu",
    sort_smallest_first: "Terkecil dulu",
    sort_waiting_for_index:
      "Tersedia setelah pencarian selesai mengindeks ({{percent}}%)",
    sort_not_with_categories: "Tidak tersedia dengan kategori kotak masuk",
    sort_only_by_date_here: "Di sini hanya menurut tanggal",
    list_load_more_failed: "Tidak dapat memuat email lainnya.",
    newest_first: "Terbaru lebih dahulu",
    oldest_first: "Terlama lebih dahulu",
    views: "Tampilan",
    quick_actions: "Tindakan cepat",
    archive_all_read_emails: "Arsipkan semua email yang sudah dibaca",
    delete_emails_older_than_30_days:
      "Hapus email yang lebih lama dari 30 hari",
    sender_actions: "Tindakan pengirim",
    archive_all_from_sender: "Arsipkan semua dari pengirim...",
    delete_all_from_sender: "Hapus semua dari pengirim...",
    move_all_from_sender: "Pindahkan semua dari pengirim ke...",
    smart_actions: "Tindakan cerdas",
    snooze_similar_emails: "Tunda email serupa",
    bulk_unsubscribe: "Berhenti berlangganan sekaligus",
    archive_all_newsletters: "Arsipkan semua buletin",
    scanning_for_newsletters: "Memindai buletin...",
    archiving_newsletters: "Mengarsipkan buletin...",
    mark_all_read_confirm_title: "Tandai semua sudah dibaca?",
    mark_all_read_confirm_message:
      "Semua email yang belum dibaca di kotak masuk Anda akan ditandai sudah dibaca.",
    archive_all_read_confirm_title: "Arsipkan semua email yang sudah dibaca?",
    archive_all_read_confirm_message:
      "Semua email yang sudah dibaca di kotak masuk Anda akan diarsipkan. Anda dapat langsung mengurungkan tindakan ini.",
    delete_old_confirm_title: "Hapus email yang lebih lama dari 30 hari?",
    delete_old_confirm_message:
      "Semua email yang lebih lama dari 30 hari akan dipindahkan ke Sampah. Anda dapat langsung mengurungkan tindakan ini.",
    delete_all: "Hapus semua",
    archive_subtitle: "Pesan yang Anda arsipkan akan muncul di sini",
    trash_subtitle: "Pesan yang dihapus akan muncul di sini",
    trash_auto_delete_notice:
      "Pesan dihapus {{ days }} hari setelah dipindahkan ke Sampah.",
    spam_auto_delete_notice: "Pesan di Spam dihapus setelah {{ days }} hari.",
    trash_auto_delete_notice_family:
      "Pesan dihapus {{ days }} hari setelah dipindahkan ke Sampah, sesuai pengaturan administrator keluarga Anda.",
    spam_auto_delete_notice_family:
      "Pesan di Spam dihapus setelah {{ days }} hari, sesuai pengaturan administrator keluarga Anda.",
    compose_email: "Tulis email",
    one_hour_option: "1 jam",
    twenty_four_hours_option: "24 jam",
    seven_days_option: "7 hari",
    thirty_days_option: "30 hari",
    search_messages: "Cari pesan Anda...",
    search_by_sender: "Cari berdasarkan pengirim",
    filter_by_attachments: "Filter berdasarkan lampiran",
    filter_by_status: "Filter berdasarkan status",
    search_by_recipient: "Cari berdasarkan penerima",
    search_in_subject: "Cari dalam subjek",
    searching: "Mencari...",
    empty_trash_button: "Kosongkan Sampah",
    empty_spam_button: "Kosongkan Spam",
    archived_label: "Diarsipkan",
    write_reply: "Tulis balasan Anda...",
    trash_messages_confirmation:
      "Pesan yang dipilih akan dipindahkan ke Sampah. Anda dapat memulihkannya dari sana.",
    delete_messages_title: "Hapus pesan",
    delete_messages_confirmation:
      "Pesan yang dipilih akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.",
    confirm_bulk_action_title: "Konfirmasi tindakan massal",
    bulk_action_index_not_ready: "Tab ini masih diindeks. Coba lagi sebentar.",
    bulk_action_index_building:
      "Tab ini masih diindeks. Tindakan Anda akan dimulai setelah indeks siap.",
    bulk_action_index_capped:
      "Tab ini memiliki terlalu banyak percakapan untuk diperbarui sekaligus. Pilih percakapan, lalu coba lagi.",
    archive_messages_confirmation: "Arsipkan pesan yang dipilih?",
    spam_email_sender_message:
      "Pesan ini akan dipindahkan ke Spam, bersama pesan lain dari pengirim ini dalam tampilan ini. Pesan baru dari pengirim ini juga akan masuk ke Spam.",
    mark_spam_title: "Tandai sebagai spam?",
    mark_spam_confirmation: "Tandai pesan yang dipilih sebagai spam?",
    archive_email_title: "Arsipkan email?",
    delete_email_confirmation:
      "Email ini akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.",
    empty_trash_confirmation:
      "Semua isi Sampah akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.",
    empty_tag_subtitle: "Pesan dengan label ini akan muncul di sini",
    self_destructs_in: "Musnah otomatis dalam {{time}}",
    expires_in_time: "Kedaluwarsa dalam {{time}}",
    cancel_scheduled_confirmation:
      "Email terjadwal ini akan dibatalkan. Tindakan ini tidak dapat diurungkan, tetapi draf Anda sudah disimpan.",
    shipping_label_created: "Label pengiriman dibuat",
    shipping_shipped: "Dikirim",
    shipping_in_transit: "Dalam perjalanan",
    shipping_out_for_delivery: "Sedang diantar",
    shipping_delivered: "Terkirim",
    shipping_delivery_exception: "Masalah pengiriman",
    shipping_status_unknown: "Status tidak diketahui",
    bold: "Tebal",
    italic: "Miring",
    underline: "Garis bawah",
    strikethrough: "Coret",
    blockquote: "Kutipan",
    horizontal_rule: "Garis horizontal",
    bullet_list: "Daftar berpoin",
    numbered_list: "Daftar bernomor",
    insert_link: "Sisipkan tautan",
    insert_image: "Sisipkan gambar",
    attach_file: "Lampirkan file",
    text_alignment: "Perataan teks",
    text_formatting: "Pemformatan teks",
    align_left: "Rata kiri",
    align_center: "Rata tengah",
    align_right: "Rata kanan",
    add_file: "Tambahkan file",
    drop_to_attach: "Letakkan di sini untuk melampirkan",
    attaching_original_files: "Melampirkan file asli",
    compose_total_size: "Ukuran total",
    display_text_placeholder: "Teks tampilan",
    url_placeholder: "https://example.com",
    insert_link_title: "Sisipkan tautan",
    add_link_to_selection: 'Tambahkan tautan ke "{{text}}"',
    url_label: "URL",
    link_text_optional: "Teks tautan (opsional)",
    schedule_send: "Jadwalkan pengiriman",
    insert_template: "Sisipkan templat",
    insert_signature: "Sisipkan tanda tangan",
    no_signature: "Tanpa tanda tangan",

    self_destruct: "Musnah otomatis",
    self_destruct_after: "Musnah otomatis setelah",
    self_destruct_tooltip:
      "Email ini akan dihapus secara permanen setelah penghitung waktu berakhir",
    search_history: "Riwayat pencarian",
    search_error: "Pencarian tidak dapat diselesaikan. Coba lagi.",
    delete_draft_confirmation:
      "Draf ini dan semua perubahan yang belum disimpan akan dihapus secara permanen.",
    plain_text_warning:
      "Beralih ke teks biasa akan menghapus semua pemformatan dari draf ini dan tidak dapat dipulihkan. Draf Anda yang lain tidak terpengaruh.",
    remove_formatting: "Hapus pemformatan",
    font_color: "Warna font",
    highlight_color: "Warna sorotan",
    remove_highlight: "Hapus sorotan",
    write_message_placeholder: "Tulis pesan",
    enter_password_placeholder: "Masukkan kata sandi...",
    folder: "Folder",
    empty_inbox_title: "Kotak masuk Anda kosong",
    empty_inbox_subtitle: "Pesan baru akan muncul di sini",
    empty_all_title: "Tidak ada pesan",
    empty_all_subtitle:
      "Semua isi akun Anda, kecuali Spam dan Sampah, akan muncul di sini",
    empty_sent_title: "Belum ada pesan terkirim",
    empty_sent_subtitle: "Pesan yang Anda kirim akan muncul di sini",
    empty_drafts_title: "Tidak ada draf",
    empty_drafts_subtitle:
      "Pesan yang mulai Anda tulis tetapi belum dikirim akan disimpan di sini",
    empty_starred_title: "Belum ada pesan berbintang",
    empty_starred_subtitle:
      "Beri bintang pada pesan agar mudah ditemukan di sini nanti",
    empty_archive_title: "Belum ada pesan yang diarsipkan",
    empty_spam_title: "Tidak ada spam",
    empty_spam_subtitle: "Pesan yang ditandai sebagai spam akan muncul di sini",
    empty_trash_title: "Sampah kosong",
    empty_snoozed_title: "Tidak ada pesan yang ditunda",
    empty_snoozed_subtitle:
      "Pesan yang ditunda akan muncul di sini sampai kembali ke kotak masuk",
    empty_scheduled_title: "Tidak ada pesan terjadwal",
    empty_scheduled_subtitle:
      "Pesan yang dijadwalkan untuk dikirim nanti akan muncul di sini",
    empty_alias_title: "Tidak ada pesan untuk alias ini",
    empty_alias_subtitle:
      "Pesan yang dikirim ke atau dari alias ini akan muncul di sini",
    list_loading: "Memuat",
    list_offline_waiting:
      "Anda sedang offline. Email Anda akan dimuat setelah koneksi tersambung kembali.",
    list_load_failed_title: "Email Anda tidak dapat dimuat",
    empty_folder_title: "Folder ini kosong",
    empty_folder_subtitle:
      "Pesan yang Anda pindahkan ke folder ini akan muncul di sini",
    empty_tag_title: "Tidak ada pesan dengan label ini",
    empty_folder_named_title: "{{name}} kosong",
    empty_tag_named_title: "Tidak ada pesan berlabel {{name}}",
    empty_alias_named_title: "Tidak ada pesan untuk {{name}}",
    empty_default_subtitle: "Tidak ada pesan untuk ditampilkan",
    add_label: "Tambahkan label",
    later_today_snooze: "Nanti hari ini (4 jam)",
    tomorrow_snooze: "Besok (pukul 09.00)",
    this_weekend_snooze: "Akhir pekan ini",
    next_week_snooze: "Minggu depan",
    next_month_snooze: "Bulan depan",
    pick_date_time: "Pilih tanggal dan waktu",
    restore: "Pulihkan",
    move_to_inbox: "Pindahkan ke kotak masuk",
    move_to_category: "Pindahkan ke kategori",
    menu_applies_to_selection: "Berlaku untuk {count} pilihan",
    menu_applies_to_all: "Berlaku untuk semua {count} pesan",
    menu_applies_to_all_one: "Berlaku untuk {count} pesan",
    moved_to_category: "Dipindahkan ke kategori",
    drop_to_move_here: "Lepaskan untuk memindahkan ke sini",
    tab_new_count: "baru",
    tab_unread_count: "{{count}} belum dibaca",
    category_empty_primary_title: "Tidak ada pesan di Kotak masuk",
    category_empty_primary_desc:
      "Pesan dan percakapan pribadi Anda akan muncul di sini.",
    category_empty_promotions_title: "Tidak ada promo",
    category_empty_promotions_desc:
      "Penawaran, diskon, dan email pemasaran akan muncul di sini, terpisah dari email lainnya.",
    category_empty_social_title: "Tidak ada pembaruan sosial",
    category_empty_social_desc:
      "Pesan dari jejaring sosial dan komunitas akan muncul di sini.",
    category_empty_updates_title: "Tidak ada notifikasi",
    category_empty_updates_desc:
      "Tanda terima, konfirmasi, dan tagihan akan muncul di sini.",
    category_empty_forums_title: "Tidak ada diskusi",
    category_empty_forums_desc:
      "Pesan dari milis dan grup diskusi akan muncul di sini.",
    category_empty_finance_title: "Tidak ada email keuangan",
    category_empty_finance_desc:
      "Laporan, faktur, dan peringatan dari bank serta layanan keuangan akan muncul di sini.",
    category_empty_travel_title: "Tidak ada email perjalanan",
    category_empty_travel_desc:
      "Pemesanan, rencana perjalanan, dan konfirmasi akan muncul di sini.",
    category_empty_shopping_title: "Tidak ada email belanja",
    category_empty_shopping_desc:
      "Konfirmasi pesanan dan pembaruan pengiriman akan muncul di sini.",
    category_empty_newsletters_title: "Tidak ada buletin",
    category_empty_newsletters_desc:
      "Ringkasan dan milis yang Anda ikuti akan muncul di sini.",
    category_empty_transactions_title: "Tidak ada pembelian",
    category_empty_transactions_desc:
      "Pesanan, pembayaran, dan tanda terima dari toko serta layanan akan muncul di sini.",
    filter_empty_title: "Tidak ada pesan yang cocok dengan filter ini",
    filter_empty_clear: "Hapus filter",
    category_empty_custom_desc:
      "Email yang cocok dengan aturan kategori ini akan muncul di sini.",
    report_spam: "Laporkan spam",
    clear_selection: "Batalkan pilihan",
    archive_email_question: "Arsipkan email?",
    move_to_trash_question: "Pindahkan ke Sampah?",
    archive_email_message: "Email ini akan dipindahkan ke folder Arsip.",
    trash_email_message: "Email ini akan dipindahkan ke folder Sampah.",
    toggle_filters: "Aktifkan/nonaktifkan filter",
    advanced_search: "Lanjutan",
    save_search: "Simpan pencarian ini",
    clear_search_data: "Hapus data pencarian",
    cancel_scheduled_email: "Batalkan email terjadwal",
    email_content: "Isi email",
    remove_attachment: "Hapus lampiran",
    keep_scheduled: "Biarkan tetap terjadwal",
    cancelling: "Membatalkan...",
    cancel_email: "Batalkan email",
    go_to_inbox: "Buka Kotak masuk",
    go_to_sent: "Buka Terkirim",
    go_to_drafts: "Buka Draf",
    go_to_starred: "Buka Berbintang",
    go_to_archive: "Buka Arsip",
    go_to_trash: "Buka Sampah",
    go_to_spam: "Buka Spam",
    go_to_scheduled: "Buka Terjadwal",
    go_to_all_mail: "Buka Semua email",
    view_inbox: "Lihat kotak masuk Anda",
    view_sent: "Lihat email terkirim",
    view_drafts: "Lihat draf email",
    view_starred: "Lihat email berbintang",
    view_archived: "Lihat email yang diarsipkan",
    view_deleted: "Lihat email yang dihapus",
    view_spam: "Lihat email spam",
    view_scheduled: "Lihat email terjadwal",
    view_all_mail: "Lihat semua email",
    start_new_message: "Mulai menulis pesan baru",
    mark_all_unread_as_read:
      "Tandai semua email yang belum dibaca sebagai sudah dibaca",
    move_read_to_archive: "Pindahkan semua email yang sudah dibaca ke Arsip",
    move_old_to_trash: "Pindahkan email lama ke Sampah",
    star_all_unread: "Beri bintang pada semua email yang belum dibaca",
    add_star_unread: "Beri bintang pada semua pesan yang belum dibaca",
    remove_all_stars: "Hapus semua bintang",
    unstar_all: "Hapus bintang dari semua email berbintang",
    permanently_delete_trash: "Hapus permanen semua item di Sampah",
    move_spam_to_trash: "Pindahkan semua email spam ke Sampah",
    check_new_emails: "Periksa email baru",
    switch_to_light: "Beralih ke mode terang",
    switch_to_dark: "Beralih ke mode gelap",
    toggle_theme: "Beralih antara tema terang dan gelap",
    open_settings: "Buka pengaturan",
    configure_preferences: "Atur preferensi Anda",
    view_keyboard_shortcuts: "Lihat semua pintasan papan ketik",
    log_out_label: "Keluar",
    log_out_account: "Keluar dari akun Anda",
    category_navigation: "Navigasi",
    category_mail: "Email",
    category_view: "Tampilan",
    sort_relevance: "Relevansi",
    sort_newest: "Terbaru lebih dahulu",
    sort_oldest: "Terlama lebih dahulu",
    sort_sender: "Nama pengirim",
    filter_today: "Hari ini",
    filter_yesterday: "Kemarin",
    filter_this_week: "Minggu ini",
    filter_last_week: "Minggu lalu",
    filter_this_month: "Bulan ini",
    filter_last_month: "Bulan lalu",
    date_group_today: "Hari ini",
    date_group_yesterday: "Kemarin",
    date_group_this_week: "Minggu ini",
    date_group_last_week: "Minggu lalu",
    date_group_this_month: "Bulan ini",
    date_group_last_month: "Bulan lalu",
    date_group_older: "Lebih lama",
    sender_group_unknown: "Pengirim tidak dikenal",
    filter_has_attachment: "Memiliki lampiran",
    filter_unread: "Belum dibaca",
    filter_starred: "Berbintang",
    filter_attachments: "Lampiran",
    mark_read_title: "Tandai sudah dibaca",
    mark_unread_title: "Tandai belum dibaca",
    star_title: "Beri bintang",
    unstar_title: "Hapus bintang",
    has_attachments_search: "Memiliki lampiran",
    has_pdf_search: "Memiliki file PDF",
    unread_emails_search: "Email yang belum dibaca",
    starred_emails_search: "Email berbintang",
    in_sent_folder: "Di folder Terkirim",
    after_date_search: "Setelah tanggal",
    search_exact_match: "Cocok persis",
    from_today_search: "Dari hari ini",
    exclude_sender: "Kecualikan pengirim",
    please_enter_name: "Masukkan nama",
    contact: "Kontak",
    emails: "Email",
    recent_searches: "Pencarian terbaru",
    saved_searches: "Pencarian tersimpan",
    result_cache: "Cache hasil",
    query: "Kueri",
    enter_search_name: "Masukkan nama untuk pencarian ini...",
    no_results_for: "Tidak ada hasil untuk “{{query}}”",
    try_search_operators: "Coba persempit pencarian dengan operator",
    search_operators: "Operator pencarian",
    search_by_sender_subject_content:
      "Cari berdasarkan pengirim, subjek, atau isi pesan",
    has_attachments: "Memiliki lampiran",
    search_in: "Cari di",
    from_date: "Dari tanggal",
    to_date: "Sampai tanggal",
    search_scope_label: "Cari",
    search_scope_all: "Semua email",
    search_from_placeholder: "name@example.com",
    search_to_placeholder: "name@example.com",
    search_subject_placeholder: "Kata dalam subjek",
    search_has_words_placeholder:
      "Kata yang ada di bagian mana pun dalam pesan",
    search_does_not_have_placeholder: "Kata yang ingin dikecualikan",
    search_has_words: "Mengandung kata",
    search_section_message: "Pesan",
    search_section_filters: "Filter",
    search_does_not_have: "Tidak mengandung",
    search_size_label: "Ukuran",
    search_size_op: "Pembanding ukuran",
    search_size_unit: "Satuan ukuran",
    search_size_greater: "lebih besar dari",
    search_size_less: "lebih kecil dari",
    search_date_within: "Rentang tanggal",
    search_within_any: "Kapan saja",
    search_within_1_day: "1 hari",
    search_within_3_days: "3 hari",
    search_within_1_week: "1 minggu",
    search_within_2_weeks: "2 minggu",
    search_within_1_month: "1 bulan",
    search_within_3_months: "3 bulan",
    search_within_6_months: "6 bulan",
    search_within_1_year: "1 tahun",
    search_message_content: "Cari isi pesan",

    create_filter: "Buat filter",
    search_placeholder_hint: "Cari email, kontak, dan folder",
    no_results_found: "Tidak ada hasil",
    search_filters_active:
      "Filter sedang aktif. Hapus filter untuk melihat lebih banyak hasil.",
    clear_filters: "Hapus filter",
    chip_date_range: "{{ from }} hingga {{ to }}",
    try_adjusting_filters: "Coba sesuaikan filter atau cari hal lain",
    no_emails_match_query: "Tidak ada email yang cocok dengan “{{query}}”",
    showing_results_for: "Menampilkan hasil untuk “{{corrected}}”",
    search_instead_for: "Cari “{{original}}”",
    more_folders_count: "+{{count}} folder lainnya",
    folder_item_count: "{{count}} item",
    folder_item_count_singular: "{{count}} item",
    view_all_results: "Lihat semua hasil untuk “{{query}}”",
    folders: "Folder",
    showing_results: "Menampilkan {{shown}} dari {{total}} hasil",
    indexing: "Mengindeks",
    indexing_messages: "Mengindeks pesan...",
    message_download_status: "Status unduhan pesan: {{done}} dari {{total}}",
    message_download_count: "Pesan diunduh: {{done}}",
    estimated_time_remaining: "Perkiraan waktu tersisa: {{duration}}",
    download_paused: "Unduhan dijeda",
    pause_download_action: "Jeda",
    resume_download_action: "Lanjutkan",
    search_index_title: "Mengindeks email",
    search_index_paused_title: "Pengindeksan dijeda",
    search_index_progress: "{{done}} dari {{total}} diindeks",
    search_index_progress_unknown: "{{done}} diindeks",
    search_index_why:
      "Email Anda dienkripsi ujung ke ujung, sehingga hanya perangkat Anda yang dapat mencarinya. Aster mengunduh daftar pesan Anda dan mendekripsi pengirim, subjek, serta tanggal ke dalam indeks privat yang disimpan di browser ini. Indeks dibuat sekali untuk setiap browser atau perangkat tempat Anda masuk, lalu diperbarui secara otomatis saat email masuk, berubah, atau dihapus. Hasil akan muncul selama proses berlangsung, dan Anda dapat menjedanya kapan saja.",
    search_index_why_content:
      "Pencarian isi pesan aktif, sehingga teks pesan juga diindeks. Proses ini membutuhkan waktu lebih lama dan menggunakan lebih banyak ruang penyimpanan di perangkat ini.",
    search_index_resume: "Lanjutkan",
    search_searching_title: "Mencari email Anda",
    search_index_preparing: "Menyiapkan indeks privat Anda",
    search_index_eta_under_minute: "Kurang dari satu menit lagi",
    search_index_eta_minutes: "Sekitar {{value}} menit lagi",
    search_index_eta_minutes_one: "Sekitar {{value}} menit lagi",
    search_index_eta_hours: "Sekitar {{value}} jam lagi",
    search_index_eta_hours_one: "Sekitar {{value}} jam lagi",
    search_index_live_hint: "Hasil akan muncul segera setelah ditemukan.",
    search_searching_more: "Mencari lebih banyak email",
    search_index_why_label: "Mengapa pencarian memerlukan indeks",
    searching_message_content: "Mencari isi pesan",
    search_taking_too_long: "Pencarian memerlukan waktu terlalu lama",
    search_refine_terms:
      "Coba persempit pencarian dengan istilah yang lebih spesifik.",
    refine_your_search_action: "Persempit kueri",
    turn_off_indexing_action: "Nonaktifkan pengindeksan",
    search_message_content_help: "Tentang pencarian isi pesan",
    search_message_content_help_body:
      "Pesan Anda dienkripsi ujung ke ujung, sehingga harus diunduh dan diindeks di perangkat ini sebelum teksnya dapat dicari. Proses ini dapat menggunakan banyak ruang penyimpanan. Indeks tidak pernah meninggalkan perangkat ini dan akan dihapus saat Anda keluar.",
    active_filters: "Filter aktif:",
    quick_filters: "Filter cepat:",
    larger_than_search: "Lebih besar dari 5 MB",
    op_search_by_sender: "Cari berdasarkan pengirim",
    op_search_by_recipient: "Cari berdasarkan penerima",
    op_search_in_subject: "Cari dalam subjek",
    op_has_attachments: "Memiliki lampiran",
    op_has_pdf: "Memiliki lampiran PDF",
    op_has_image: "Memiliki lampiran gambar",
    op_has_document: "Memiliki lampiran dokumen",
    op_has_spreadsheet: "Memiliki lampiran spreadsheet",
    op_has_video: "Memiliki lampiran video",
    op_has_audio: "Memiliki lampiran audio",
    op_has_archive: "Memiliki lampiran arsip",
    op_unread_emails: "Email yang belum dibaca",
    op_starred_emails: "Email berbintang",
    op_read_emails: "Email yang sudah dibaca",
    op_in_inbox: "Di kotak masuk",
    op_in_sent: "Di folder Terkirim",
    op_in_trash: "Di Sampah",
    op_in_drafts: "Di Draf",
    chip_any_time: "Kapan saja",
    chip_last_7_days: "7 hari terakhir",
    chip_last_30_days: "30 hari terakhir",
    chip_last_6_months: "6 bulan terakhir",
    chip_last_year: "Tahun lalu",
    chip_older_than_year: "Lebih dari satu tahun",
    chip_custom_range: "Rentang khusus",
    chip_has_attachment: "Memiliki lampiran",
    chip_attachment_image: "Gambar",
    chip_attachment_document: "Dokumen",
    chip_attachment_pdf: "PDF",
    chip_attachment_video: "Video",
    chip_is_unread: "Belum dibaca",
    chip_name_or_email: "Nama atau email",
    chip_no_people: "Tidak ada orang yang cocok",
    chip_advanced_search: "Pencarian lanjutan",
    chip_everywhere: "Di mana saja",
    chip_everywhere_hint: "Termasuk Spam dan Sampah",
    spam_trash_hidden_notice:
      "Beberapa pesan di Spam dan Sampah cocok dengan pencarian Anda.",
    search_index_partial:
      "Email Anda belum sepenuhnya diindeks di perangkat ini, sehingga beberapa pesan mungkin tidak muncul dalam hasil.",
    search_index_incomplete:
      "Sebagian indeks pencarian tidak dapat dibaca di perangkat ini, sehingga beberapa pesan mungkin tidak muncul dalam hasil.",
    view_spam_trash_messages: "Lihat pesan",
    search_scope_anywhere: "Email, Spam, dan Sampah",
    op_in_anywhere: "Di mana saja, termasuk Spam dan Sampah",
    op_before_date: "Sebelum tanggal (YYYY-MM-DD)",
    op_after_date: "Setelah tanggal (YYYY-MM-DD)",
    op_from_today: "Dari hari ini",
    op_from_yesterday: "Dari kemarin",
    op_from_this_week: "Dari minggu ini",
    op_from_last_week: "Dari minggu lalu",
    op_from_this_month: "Dari bulan ini",
    op_from_last_month: "Dari bulan lalu",
    op_larger_than: "Lebih besar dari ukuran (misalnya, 5mb)",
    op_smaller_than: "Lebih kecil dari ukuran (misalnya, 1mb)",
    op_size_range: "Rentang ukuran (misalnya, 1mb-10mb)",
    op_search_filename: "Cari nama file lampiran",
    op_search_by_label: "Cari berdasarkan label",
    op_search_by_folder: "Cari berdasarkan folder",
    op_search_by_message_id: "Cari berdasarkan ID pesan",
    op_exclude_sender: "Kecualikan pengirim",
    op_without_attachments: "Tanpa lampiran",
    navigate: "Navigasi",
    load_more_results: "Muat lebih banyak hasil (tersisa {{remaining}})",
    contacts: "Kontak",
    scheduled_for: "Dijadwalkan untuk",
    scheduled_send_failed_sending_disabled:
      "Pesan terjadwal ini tidak dikirim karena pengiriman dinonaktifkan untuk alamat pada kolom Dari. Untuk mengirimnya, aktifkan pengiriman untuk alamat tersebut di Pengaturan, lalu jadwalkan kembali.",
    scheduled_send_failed:
      "Pesan ini tidak dapat dikirim. Pilih waktu pengiriman baru untuk mencoba lagi.",
    spam_email_message: "Email ini akan dipindahkan ke folder Spam Anda.",
    delete_permanently_question: "Hapus secara permanen?",
    empty_spam_folder_question: "Kosongkan folder Spam?",
    empty_spam_description:
      "Semua {{count}} pesan di Spam akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.",
    empty_spam_description_one:
      "{{count}} pesan di Spam akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.",
    empty_trash_question: "Kosongkan Sampah?",
    empty_trash_description:
      "Semua {{count}} pesan di Sampah akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.",
    empty_trash_description_one:
      "{{count}} pesan di Sampah akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.",
    folder_not_found_title: "Folder ini tidak ditemukan",
    folder_not_found_subtitle:
      "Folder ini mungkin sudah dihapus atau belum pernah ada. Pilih folder lain dari bilah samping.",
    tag_not_found_title: "Label ini tidak ditemukan",
    tag_not_found_subtitle:
      "Label ini mungkin sudah dihapus atau belum pernah ada. Pilih label lain dari bilah samping.",
    folder_locked_title: "Folder ini terkunci.",
    enter_password_to_access:
      'Untuk membuka "{{folder}}", masukkan kata sandi Anda.',
    shortcut_next_email: "Email berikutnya",
    shortcut_previous_email: "Email sebelumnya",
    shortcut_open_email: "Buka email",
    shortcut_close_back: "Tutup / kembali ke daftar",
    shortcut_delete_trash: "Hapus / pindahkan ke Sampah",
    shortcut_star_unstar: "Beri / hapus bintang",
    shortcut_compose_new: "Tulis email baru",
    shortcut_search: "Cari",
    shortcut_command_palette: "Palet perintah",
    shortcut_show_shortcuts: "Tampilkan pintasan",
    shortcut_section_writing: "Saat menulis",
    shortcut_focus_to: "Buka kolom Kepada",
    shortcut_focus_from: "Buka kolom Dari",
    shortcut_focus_subject: "Buka subjek",
    shortcut_add_cc: "Tambahkan penerima Cc",
    shortcut_add_bcc: "Tambahkan penerima Bcc",
    shortcut_next_field: "Kolom berikutnya",
    shortcut_previous_field: "Kolom sebelumnya",
    shortcut_indent: "Tambah indentasi",
    shortcut_outdent: "Kurangi indentasi",
    shortcut_paste_plain: "Tempel sebagai teks biasa",
    shortcut_redo: "Ulangi",
    important: "Penting",
    sent_by_me: "Dikirim oleh saya",
    most_recent: "Paling baru",
    use_arrows_to_navigate:
      "Gunakan panah di atas untuk berpindah antarhalaman",
    end_of_results: "Akhir hasil",
    open_in_new_window: "Buka di jendela baru",
    add_password: "Tambahkan kata sandi",
    require_password_to_view: "Wajibkan kata sandi untuk melihat",
    pick_expiration: "Pilih masa berlaku",
    set_expiration: "Atur masa berlaku",
    password_description:
      "Penerima memerlukan kata sandi ini untuk melihat email",
    no_password: "Tanpa kata sandi",
    replying_to: "Membalas {{name}}",
    reply_sent_successfully: "Balasan terkirim",
    successfully_unsubscribed: "Berhasil berhenti berlangganan",
    unsubscribe_failed: "Tidak dapat berhenti berlangganan. Coba lagi nanti.",
    unsubscribe_on_website:
      "Berhenti berlangganan dari pengirim ini melalui situs webnya.",
    unsubscribe_not_confirmed:
      "Pengirim tidak memberikan konfirmasi. Berhenti berlangganan melalui situs webnya.",
    unsubscribe_use_email_link:
      "Gunakan tautan berhenti berlangganan di email.",
    unsubscribe_some_need_website:
      "Anda perlu berhenti berlangganan melalui situs web beberapa pengirim.",
    open_page: "Buka halaman",
    keep_subscription: "Tetap berlangganan",
    open_unsubscribe_page: "Buka halaman berhenti berlangganan",
    stop_receiving_from: "Berhenti menerima email dari",
    send_email: "Kirim email",
    order_number: "Pesanan #{{id}}",
    items: "Item",
    more_items_count: "+{{count}} item lainnya",
    more_items_count_one: "+{{count}} item lainnya",
    card_ending_in: "Kartu berakhiran {{last_four}}",
    purchase_extraction_privacy:
      "Diekstrak secara lokal dari email Anda, sehingga tidak ada data yang dikirim ke server kami.",
    receipt_from: "Tanda terima dari {{merchant}}",
    receipt_number: "Tanda terima #{{id}}",
    receipt_review_looks_right: "Sudah benar",
    receipt_review_not_right: "Tidak benar?",
    receipt_review_title: "Koreksi detail",
    receipt_review_hide: "Sembunyikan kartu ini",
    receipt_review_saved:
      "Detail tanda terima diperbarui. Tanda terima berikutnya dari pengirim ini akan menggunakan nama yang sudah dikoreksi.",
    receipt_review_thanks: "Terima kasih atas masukan Anda",
    view_receipt: "Lihat tanda terima",
    view_order: "Lihat pesanan",
    receipt_payment: "Pembayaran",
    order_from: "Pesanan dari {{merchant}}",
    package_from: "Paket dari {{carrier}}",
    order_details: "Detail pesanan",
    ordered_on: "Dipesan {{date}}",
    merchant: "Pedagang",
    merchant_placeholder: "Nama toko atau perusahaan",
    add_subject_placeholder: "Tambahkan subjek",
    order_number_label: "Nomor pesanan",
    show_details: "Tampilkan detail",
    hide_details: "Sembunyikan detail",
    tracking_number: "Nomor pelacakan",
    delivered_on: "Diterima {{date}}",
    expected_by: "Diperkirakan tiba {{date}}",
    shipped_on: "Dikirim {{date}}",
    shipment_update: "Pembaruan pengiriman",
    track_package: "Lacak paket",
    external_content_blocked: "Konten eksternal diblokir ({{message}})",
    tracking_protection: "Perlindungan pelacakan",
    spy_pixels_blocked: "Piksel pelacak diblokir",
    links_cleaned: "Tautan dibersihkan",

    param_removed_from_n_links: "{{param}} dihapus dari {{count}} tautan",
    n_blocked: "{{count}} diblokir",
    message_deleted: "Pesan ini telah dihapus",
    unknown_recipient: "(penerima tidak diketahui)",
    lines_count: "{{count}} baris",
    lines_count_one: "{{count}} baris",
    message_label: "pesan",
    messages_label: "pesan",
    star: "Beri bintang",
    unstar: "Hapus bintang",
    mark_unread: "Tandai belum dibaca",
    mark_read: "Tandai sudah dibaca",
    official_sender: "Alamat resmi Aster",
    official_sender_desc:
      "Pesan ini berasal dari alamat resmi Aster. Aster tidak akan pernah meminta kata sandi atau frasa pemulihan melalui email.",
    system_sender_no_replies:
      "Alamat ini mengirim pesan otomatis dan tidak dapat menerima balasan.",
    verified_sender: "Domain terverifikasi",
    verified_sender_desc:
      "Server Aster memeriksa bahwa pengirim memiliki {{domain}}.",
    sender_warning_title: "Periksa alamat pengirim",
    sender_warning_address_in_name:
      "Nama pengirim menampilkan {{claimed}}, tetapi pesan ini berasal dari {{address}}.",
    sender_warning_lookalike_name:
      "Nama pengirim ditulis agar terlihat seperti {{claimed}}, tetapi pesan ini berasal dari {{address}}.",
    sender_warning_brand_name:
      "Nama pengirim menyebut {{claimed}}, tetapi pesan ini berasal dari {{address}}, yang tidak dikenal sebagai alamat milik {{claimed}}.",
    sender_warning_home_brand_name:
      "Pesan ini bukan dari Aster. Pesan berasal dari {{address}}. Aster tidak pernah meminta kata sandi atau frasa pemulihan melalui email.",
    sender_warning_lookalike_domain:
      "Domain {{domain}} terlihat seperti {{claimed}}, tetapi sebenarnya merupakan domain yang berbeda.",
    sender_contact_notice:
      "Pengirim ini memiliki nama yang sama dengan kontak Anda, {{name}}, tetapi menggunakan alamat yang berbeda.",
    sender_reply_to_notice:
      "Balasan untuk pesan ini akan dikirim ke {{address}}, yang menggunakan domain berbeda dari pengirim.",
    email_auth_unverified: "Belum terverifikasi",
    email_auth_unverified_desc:
      "Aster tidak dapat memastikan bahwa {{domain}} mengirim pesan ini. Sebelum membuka tautan atau lampiran, pastikan Anda mengenal pengirimnya.",
    email_auth_label: "Autentikasi pengirim: {{verdict}}",
    email_auth_partial: "Pemeriksaan belum meyakinkan",
    email_auth_partial_desc:
      "Beberapa pemeriksaan memberikan hasil yang tidak biasa untuk {{domain}}. Berhati-hatilah saat membuka tautan dan lampiran.",
    email_auth_failed: "Autentikasi gagal",
    email_auth_failed_desc:
      "Pesan ini gagal dalam pemeriksaan yang memastikan bahwa pesan dikirim oleh {{domain}}. Pesan mungkin merupakan pemalsuan.",
    email_auth_source: "Diperiksa oleh Aster saat pesan diterima.",
    email_auth_details_label: "Autentikasi:",
    email_auth_status_pass: "Lulus",
    email_auth_status_fail: "Gagal",
    email_auth_status_none: "Tidak digunakan",
    email_auth_status_missing: "Tidak diperiksa",
    mailed_by_label: "Dikirim oleh:",
    signed_by_label: "Ditandatangani oleh:",
    reply_to_label: "Reply-To:",
    authentication_section: "Autentikasi",
    reply_to_other_domain:
      "Balasan akan dikirim ke domain yang berbeda dari domain pengirim.",
    mailing_list_label: "Milis:",
    list_unsubscribe_available: "Tautan berhenti berlangganan disertakan",
    email_auth_summary_authenticated:
      "Pemeriksaan mengonfirmasi bahwa {{domain}} mengirim pesan ini.",
    email_auth_summary_unverified:
      "Pemeriksaan tidak dapat memastikan bahwa {{domain}} mengirim pesan ini.",
    email_auth_summary_unavailable:
      "Hasil autentikasi tidak tersedia untuk pesan ini.",
    email_auth_spf_pass:
      "Server pengirim diizinkan mengirim email untuk domain ini.",
    email_auth_spf_fail:
      "Server pengirim tidak diizinkan mengirim email untuk domain ini.",
    email_auth_dkim_pass:
      "Tanda tangan valid, sehingga pesan tidak berubah setelah ditandatangani.",
    email_auth_dkim_fail:
      "Tanda tangan tidak valid atau pesan berubah setelah ditandatangani.",
    email_auth_dmarc_pass: "Pesan memenuhi kebijakan domain pengirim.",
    email_auth_dmarc_fail:
      "Pesan tidak memenuhi kebijakan domain pengirim. Pengirim mungkin bukan pihak yang mereka akui.",
    email_auth_check_none: "Domain pengirim tidak menggunakan pemeriksaan ini.",
    email_auth_check_missing:
      "Tidak ada hasil yang tercatat untuk pemeriksaan ini.",
    email_auth_check_other:
      "Pemeriksaan memberikan hasil yang tidak biasa: {{value}}.",
    header_help_received:
      "Server yang menangani pesan ini dalam perjalanan ke Anda. Entri paling atas adalah yang terbaru.",
    header_help_return_path:
      "Alamat tujuan pengiriman pesan gagal. SPF memeriksa domain alamat ini.",
    header_help_authentication_results:
      "Hasil SPF, DKIM, dan DMARC yang ditulis oleh server yang memeriksanya.",
    header_help_received_spf:
      "Hasil SPF: apakah server pengirim diizinkan mengirim email untuk domain tersebut.",
    header_help_dkim_signature:
      "Tanda tangan yang ditambahkan oleh domain pengirim agar perubahan pada pesan dapat terdeteksi.",
    header_help_arc:
      "Mempertahankan hasil pemeriksaan asli saat penerus atau milis meneruskan pesan.",
    header_help_message_id:
      "Pengenal unik yang diberikan pengirim untuk pesan ini.",
    header_help_list_unsubscribe: "Cara berhenti berlangganan dari milis ini.",
    header_help_spam: "Hasil dan skor dari filter spam.",
    header_added_before_aster:
      "Ditambahkan sebelum mencapai Aster - belum diverifikasi",
    headers_formatted: "Terformat",
    headers_raw: "Mentah",
    headers_view_label: "Tampilan header",
    copy_message_id: "Salin ID pesan",
    message_details: "Detail pesan",
    message_headers: "Header pesan",
    message_id_label: "ID pesan:",
    size_label: "Ukuran:",
    encryption_label: "Enkripsi:",
    format_label: "Format:",
    format_html: "HTML",
    format_plain_text: "Teks biasa",
    format_html_and_plain_text: "HTML dan teks biasa",
    location_label: "Lokasi:",
    zero_access_encrypted: "Terenkripsi ujung ke ujung",
    download_headers: "Unduh",
    copy_headers: "Salin",
    headers_copied: "Header disalin",
    no_raw_headers: "Header mentah tidak tersedia untuk pesan ini.",
    show_headers: "Tampilkan semua header",
    hide_headers: "Sembunyikan header",
    hide_source: "Sembunyikan sumber",
    view_dark_mode: "Lihat dalam mode gelap",
    exit_dark_mode: "Keluar dari mode gelap",
    view_all_dark_mode: "Tampilkan semua dalam mode gelap",
    exit_all_dark_mode: "Keluar dari mode gelap untuk semua",
    sent_label: "Terkirim",
    scheduled_label: "Terjadwal",
    trashed_label: "Dibuang",
    spam_label: "Spam",
    spam_tip_general: "Pesan ini ada di folder Spam Anda.",
    spam_tip_moved: "Pesan ini dipindahkan ke Spam setelah diterima.",
    spam_tip_sender:
      "Anda memilih untuk mengirim pesan dari pengirim ini ke Spam.",
    spam_tip_rule:
      "Salah satu aturan atau pengaturan alamat Anda mengirim pesan ini ke Spam.",
    spam_tip_filter: "Filter spam menandai pesan ini sebagai kemungkinan spam.",
    spam_tip_filter_unconfirmed:
      "Filter spam menandai pesan ini, dan pesan ini gagal dalam pemeriksaan yang memastikan siapa pengirimnya.",
    spam_tip_caution:
      "Jangan buka tautan atau lampiran, atau membagikan data pribadi, kecuali Anda memercayai pengirimnya.",
    show_trimmed_content: "Tampilkan konten yang dipotong",
    bounced: "Gagal terkirim",
    delivered: "Terkirim",
    n_messages: "{{ count }} pesan",
    attachment_singular: "Lampiran",
    load_attachments: "Muat lampiran",
    forwarded_count: "{{ count }} diteruskan",
    forwarded_count_k: "{{ count }} rb diteruskan",
    last_forwarded: "Terakhir: {{ date }}",
    notification_new_email: "Email baru dari {{ sender }}",
    notification_reply: "{{ sender }} membalas",
    notification_mention: "{{ sender }} menyebut Anda",
    filter_not_prefix: "Bukan ",
    filter_from: "Dari: {{ value }}",
    filter_to: "Kepada: {{ value }}",
    filter_contact: "Kontak: {{ value }}",
    filter_subject: "Subjek: {{ value }}",
    filter_no_attachments: "Tanpa lampiran",
    filter_has_type: "Memiliki {{ type }}",
    filter_no_type: "Tanpa {{ type }}",
    filter_type_pdf: "PDF",
    filter_type_image: "Gambar",
    filter_type_document: "Dokumen",
    filter_type_spreadsheet: "Lembar kerja",
    filter_type_video: "Video",
    filter_type_audio: "Audio",
    filter_type_archive: "Arsip",
    filter_read: "Sudah dibaca",
    filter_not_starred: "Tidak berbintang",
    filter_in: "Di: {{ value }}",
    filter_before: "Sebelum: {{ value }}",
    filter_after: "Setelah: {{ value }}",
    filter_date: "Tanggal: {{ value }}",
    filter_label: "Label: {{ value }}",
    filter_folder: "Folder: {{ value }}",
    filter_filename: "Nama file: {{ value }}",
    filter_id: "ID: {{ value }}",
    filter_larger: "Lebih besar: {{ value }}",
    filter_smaller: "Lebih kecil: {{ value }}",
    filter_size: "Ukuran: {{ value }}",
    block_sender_on_alias: "Blokir pengirim pada alias",
    block_sender_on_alias_success: "{{sender}} diblokir pada {{alias}}",
    block_sender_on_alias_failed:
      "Pengirim ini tidak dapat diblokir. Coba lagi.",
    block_sender_on_alias_tooltip:
      "Blokir pengirim ini agar tidak dapat menghubungi {{alias}}",
    more_folders_count_one: "+{{count}} folder lainnya",
    more_folders_count_other: "+{{count}} folder lainnya",
    more_messages_count: "{{count}} pesan lainnya",
    more_messages_count_one: "{{count}} pesan lainnya",
    more_messages_count_other: "{{count}} pesan lainnya",
    reply_to_name: "Balas {{name}}",
    reply_all_to_name: "Balas semua kepada {{name}}",
    forward_message_heading: "Teruskan pesan",
    param_removed_from_n_links_one: "{{param}} dihapus dari {{count}} tautan",
    param_removed_from_n_links_other: "{{param}} dihapus dari {{count}} tautan",
    bulk_archive_title: "Arsipkan {{count}} email?",
    bulk_archive_title_one: "Arsipkan {{count}} email?",
    bulk_archive_title_other: "Arsipkan {{count}} email?",
    bulk_delete_title: "Hapus permanen {{count}} email?",
    bulk_delete_title_one: "Hapus permanen {{count}} email?",
    bulk_delete_title_other: "Hapus permanen {{count}} email?",
    bulk_spam_title: "Laporkan {{count}} email sebagai spam?",
    bulk_spam_title_one: "Laporkan {{count}} email sebagai spam?",
    bulk_spam_title_other: "Laporkan {{count}} email sebagai spam?",
    bulk_trash_title: "Pindahkan {{count}} email ke Sampah?",
    bulk_trash_title_one: "Pindahkan {{count}} email ke Sampah?",
    bulk_trash_title_other: "Pindahkan {{count}} email ke Sampah?",
    confirm_bulk_action_count_description:
      "Tindakan ini memengaruhi semua {{count}} email.",
    confirm_bulk_action_count_description_one:
      "Tindakan ini memengaruhi {{count}} email.",
    confirm_bulk_action_count_description_other:
      "Tindakan ini memengaruhi semua {{count}} email.",
    confirm_bulk_action_scope_description:
      "Tindakan ini memengaruhi semua {{count}} email di {{scope}}.",
    confirm_bulk_action_scope_description_one:
      "Tindakan ini memengaruhi {{count}} email di {{scope}}.",
    confirm_bulk_action_scope_description_other:
      "Tindakan ini memengaruhi semua {{count}} email di {{scope}}.",
    remove_from_folder: "Hapus dari folder",
    remove_label: "Hapus label",
    sender_rule_confirm: "Buat aturan",
    sender_rule_created:
      "Email baru dari pengirim ini sekarang akan masuk ke {{category}}.",
    sender_rule_name: "{{sender}} ke {{category}}",
    sender_rule_offer:
      "Anda sering memindahkan email dari {{sender}} ke {{category}}. Terapkan secara otomatis?",
    category_future_prompt_one:
      "Dipindahkan ke {{category}}. Terapkan juga pada pesan berikutnya dari {{sender}}?",
    category_future_prompt_many:
      "Dipindahkan ke {{category}}. Terapkan juga pada pesan berikutnya dari {{count}} pengirim ini?",
    category_future_done_one:
      "Pesan berikutnya dari {{sender}} akan masuk ke {{category}}.",
    category_future_done_many:
      "Pesan berikutnya dari {{count}} pengirim ini akan masuk ke {{category}}.",

    email_is_clean:
      "Tidak ada elemen pelacakan yang terdeteksi dalam email ini.",
    accept_handshake_change: "Terima perubahan",
    accept_handshake_change_failed:
      "Perubahan tidak dapat disimpan. Untuk mencoba lagi, pilih Terima perubahan.",
    recipient_handshake_lowered:
      "{{email}} sekarang memakai versi enkripsi yang lebih lama. Hal ini terjadi saat mereka menambahkan aplikasi seperti Aster Bridge. Pesan Anda tetap terenkripsi end-to-end dan tetap memiliki perlindungan pasca-kuantum. Jika Anda tidak menduganya, pastikan dengan orang tersebut melalui cara lain.",
    recipient_handshake_unsigned:
      "Aster tidak dapat memverifikasi tanda tangan akun pada kunci {{email}}. Sebelum mengirim sesuatu yang sensitif, pastikan identitas mereka melalui cara lain.",
    recipient_handshake_older_opening:
      "Pesan dari {{email}} memakai versi enkripsi yang lebih lama. Hal ini terjadi saat mereka mengirim dari aplikasi seperti Aster Bridge. Pesan di antara Anda tetap terenkripsi end-to-end dan tetap memiliki perlindungan pasca-kuantum. Jika Anda tidak menduganya, pastikan dengan orang tersebut melalui cara lain.",
    recipient_lane_key_missing:
      "Aster tidak dapat menemukan kunci pemulihan terbaru untuk {{email}}, sehingga pesan Anda kepada mereka tidak menyertakan salinan pemulihan. Pesan tetap terenkripsi end-to-end. Jika Anda tidak mengharapkan ini, konfirmasikan dengan mereka melalui cara lain.",
    recipient_identity_downgraded:
      "Pesan ke {{email}} tidak lagi memiliki perlindungan pasca-kuantum. Jika Anda tidak menduganya, konfirmasikan dengan mereka melalui cara lain.",
    repeated_delivery:
      "Pesan ini tiba lebih dari satu kali. Jika Anda tidak mengharapkan salinan kedua, konfirmasikan dengan pengirim melalui cara lain.",
    sender_identity_unverified:
      "Pesan ini tidak dapat diverifikasi berasal dari pengirim ini. Jika Anda tidak menduganya, konfirmasikan dengan mereka melalui cara lain.",
    sender_identity_mismatch:
      "Pesan ini dienkripsi dengan kunci yang tidak cocok dengan kunci yang dipublikasikan pengirim ini. Jangan percayai pesan ini sebelum Anda mengonfirmasi kunci mereka melalui cara lain.",
    code_card_title: "Kode Anda",
    code_card_caption: "Aster menemukan kode ini di perangkat Anda.",
    screener_everyone_at: "semua di @{{domain}}",
    screener_result_let_in:
      "{{who}} diizinkan masuk. {{count}} email dipindahkan ke {{place}}.",
    screener_result_let_in_one:
      "{{who}} diizinkan masuk. {{count}} email dipindahkan ke {{place}}.",
    screener_result_blocked:
      "{{who}} diblokir. {{count}} email dipindahkan ke Sampah.",
    screener_result_blocked_one:
      "{{who}} diblokir. {{count}} email dipindahkan ke Sampah.",
    screener_result_spam:
      "{{who}} dikirim ke Spam. {{count}} email dipindahkan ke Spam.",
    screener_result_spam_one:
      "{{who}} dikirim ke Spam. {{count}} email dipindahkan ke Spam.",
    screener_sender_gone: "Pengirim ini sudah ditangani di perangkat lain.",
    screener_undo_failed: "Tidak dapat membatalkan. Coba lagi.",
    screener_banner_title: "{{count}} pengirim baru menunggu",
    screener_banner_title_one: "{{count}} pengirim baru menunggu",
    screener_banner_body:
      "Email mereka ditahan sampai Anda memutuskan. Yang terlama sudah menunggu {{count}} hari.",
    screener_banner_body_one:
      "Email mereka ditahan sampai Anda memutuskan. Yang terlama sudah menunggu {{count}} hari.",
    screener_banner_body_today:
      "Email mereka ditahan sampai Anda memutuskan. Yang terlama tiba hari ini.",
    screener_review: "Tinjau pengirim",
    screener_title: "Pengirim baru",
    screener_subtitle:
      "{{count}} menunggu, yang terlama lebih dulu. Pengirim tidak pernah tahu keputusan Anda.",
    screener_subtitle_one:
      "{{count}} menunggu. Pengirim tidak pernah tahu keputusan Anda.",
    screener_back_to_inbox: "Kembali ke Kotak masuk",
    screener_let_in: "Izinkan",
    screener_block: "Blokir",
    screener_let_in_options: "Opsi izinkan untuk {{name}}",
    screener_block_options: "Opsi blokir untuk {{name}}",
    screener_menu_who: "Siapa",
    screener_menu_deliver_to: "Kirim ke",
    screener_menu_their_mail: "Email mereka",
    screener_only_address: "Hanya {{address}}",
    screener_everyone_at_domain: "Semua di @{{domain}}",
    screener_block_completely: "Blokir sepenuhnya",
    screener_block_completely_hint:
      "Email yang menunggu dipindahkan ke Sampah. Email berikutnya tidak dikirim.",
    screener_block_spam: "Kirim ke Spam",
    screener_block_spam_hint:
      "Email yang menunggu dan berikutnya masuk ke Spam.",
    screener_waiting_days: "Menunggu {{count}} hari",
    screener_waiting_days_one: "Menunggu {{count}} hari",
    screener_waiting_today: "Tiba hari ini",
    screener_show_all: "Tampilkan semua {{count}} email",
    screener_show_fewer: "Tampilkan lebih sedikit",
    screener_more_hidden:
      "{{count}} email lainnya tidak dapat ditampilkan di sini.",
    screener_more_hidden_one:
      "{{count}} email lainnya tidak dapat ditampilkan di sini.",
    screener_no_preview: "Email ini tidak dapat ditampilkan di sini.",
    screener_read_only:
      "Ditampilkan sebagai teks biasa. Tautan dan gambar tetap nonaktif sampai Anda mengizinkan pengirimnya.",
    screener_empty_title: "Tidak ada yang menunggu",
    screener_empty_body:
      "Pengirim baru akan muncul di sini dan di Kotak masuk.",
    screener_off_title: "Penyaring pengirim nonaktif",
    screener_off_body:
      "Aktifkan untuk menahan email dari orang yang belum pernah menulis kepada Anda.",
    screener_open_settings: "Pengaturan penyaring",
    screener_load_failed: "Tidak dapat memuat pengirim baru.",
    screener_shortcut_let_in: "Izinkan",
    screener_shortcut_block: "Blokir",
    screener_shortcut_move: "Berikutnya atau sebelumnya",
    screener_shortcut_undo: "Urungkan",
    screener_deciding: "Menyimpan pilihan Anda",
    screener_more_choices: "Opsi lain untuk {{name}}",
  },

  settings_keywords: {
    date_headers:
      "tanggal, judul, kelompok, bagian, hari ini, kemarin, minggu, bulan, lebih lama, ciutkan, pengirim, dari",
    theme_dark: with_id_keywords(
      "dark mode, night mode, theme",
      "mode gelap, tema gelap, tampilan malam",
    ),
    theme_light: with_id_keywords(
      "light mode, theme",
      "mode terang, tema terang, tampilan siang",
    ),
    theme_system: with_id_keywords(
      "system theme, auto theme, match device",
      "tema sistem, ikuti sistem, ikuti perangkat, otomatis",
    ),
    theme_sync_across_devices: with_id_keywords(
      "theme sync, per device theme, device theme, separate theme",
      "sinkronisasi tema, tema tiap perangkat, tema per perangkat",
    ),
    hide_scrollbars: with_id_keywords(
      "scroll bars, scrollbars, hide scroll bars, scrolling, scroll indicator",
      "bilah gulir, sembunyikan bilah gulir, indikator gulir",
    ),
    custom_theme_colors_title: with_id_keywords(
      "color theme, purple, green, rose, orange, teal, indigo, amber, cyan, slate, aster blue, blue, lime, fuchsia, magenta, emerald, pink, black, dark, oled, accent color",
      "warna tema, ungu, hijau, merah muda, oranye, toska, nila, kuning sawo, biru muda, abu-abu, biru Aster, biru, hijau limau, fuchsia, magenta, zamrud, hitam, gelap, oled, warna aksen",
    ),
    custom_theme_title: with_id_keywords(
      "custom color, palette, seed color, custom palette, starplan, premium theme",
      "warna khusus, palet warna, warna dasar, palet kustom, tema premium",
    ),
    font_choice_title: with_id_keywords(
      "font switcher, typeface, font family, starplan",
      "pilih font, jenis huruf, keluarga font, tipe huruf",
    ),
    writing_font_title: "font editor, menulis, compose font",
    email_font_choice_title: with_id_keywords(
      "monospace, mono, message font, reading font, email typeface, courier",
      "monospace, font monospasi, font pesan, font baca, jenis huruf email",
    ),
    density: with_id_keywords(
      "layout density, compact, comfortable, cozy",
      "kerapatan tata letak, ringkas, nyaman, padat",
    ),
    settings_search_language: with_id_keywords(
      "locale, region",
      "bahasa, lokal, wilayah, regional",
    ),
    date_format: with_id_keywords(
      "date format, dd/mm/yyyy, mm/dd/yyyy, date style",
      "format tanggal, tanggal, hari bulan tahun, bulan tanggal tahun",
    ),
    time_format: with_id_keywords(
      "12 hour, 24 hour, clock",
      "format waktu, jam 12, jam 24, format jam",
    ),
    time_zone: with_id_keywords(
      "timezone, utc, region, local time",
      "zona waktu, utc, wilayah, waktu setempat",
    ),
    alias_display_name_label: with_id_keywords(
      "change name, username, handle, profile photo, avatar, picture, change photo",
      "ubah nama, nama pengguna, nama tampilan, foto profil, avatar, gambar profil",
    ),
    common_recovery_email_label: with_id_keywords(
      "recovery email, backup email, reset email, forgot password",
      "email pemulihan, email cadangan, email untuk reset kata sandi, lupa kata sandi",
    ),
    session_timeout: with_id_keywords(
      "auto-logout, auto logout, inactivity timeout, sign out automatically",
      "keluar otomatis, batas waktu sesi, waktu tidak aktif, otomatis keluar",
    ),
    timeout_duration: with_id_keywords(
      "session length, sign out after, idle time, inactivity duration",
      "durasi sesi, keluar setelah, waktu diam, durasi tidak aktif",
    ),
    key_rotation_interval: with_id_keywords(
      "rotate keys automatically, rotation schedule, key age, how often to rotate",
      "rotasi kunci otomatis, jadwal rotasi, usia kunci, seberapa sering rotasi",
    ),
    key_history_limit: with_id_keywords(
      "old keys, keep previous keys, key archive, number of keys",
      "kunci lama, simpan kunci sebelumnya, arsip kunci, jumlah kunci",
    ),
    common_delete_account: with_id_keywords(
      "close account, remove account",
      "tutup akun, hapus akun, nonaktifkan akun",
    ),
    font_size: with_id_keywords(
      "font size, larger text, zoom",
      "ukuran font, ukuran huruf, teks lebih besar, perbesar teks",
    ),
    reduce_motion: with_id_keywords(
      "animations, transitions",
      "kurangi gerakan, animasi, transisi, efek gerak",
    ),
    high_contrast: with_id_keywords(
      "contrast, high contrast, visibility, accessibility",
      "kontras tinggi, keterbacaan, aksesibilitas, visibilitas",
    ),
    common_change_password_label: with_id_keywords(
      "reset password, update password",
      "ubah kata sandi, ganti kata sandi, atur ulang kata sandi",
    ),
    criterion_two_factor: with_id_keywords(
      "2fa, totp, authenticator app, otp, google authenticator, two factor",
      "autentikasi dua faktor, 2fa, aplikasi autentikator, kode otp, verifikasi dua langkah",
    ),
    settings_search_passkeys: with_id_keywords(
      "fido, webauthn, biometric, face id, touch id, fingerprint, hardware security keys, yubikey, fido2, security key, usb key, rename passkey, rename hardware key",
      "passkey, biometrik, face id, touch id, sidik jari, kunci keamanan, yubikey, kunci usb, ubah nama passkey",
    ),
    backup_codes: with_id_keywords(
      "recovery codes, one-time codes",
      "kode pemulihan, kode cadangan, kode sekali pakai",
    ),
    settings_search_account_recovery: with_id_keywords(
      "restore account, forgot password, recovery methods",
      "pemulihan akun, pulihkan akun, lupa kata sandi, metode pemulihan",
    ),
    feature_recovery_codes: with_id_keywords(
      "regenerate codes, backup codes, recovery phrase, one-time codes",
      "buat ulang kode, kode cadangan, frasa pemulihan, kode sekali pakai",
    ),
    settings_search_active_sessions: with_id_keywords(
      "sign out all devices, logout everywhere, login history",
      "keluar dari semua perangkat, riwayat masuk, perangkat yang masuk",
    ),
    link_device: with_id_keywords(
      "add device, pair device, sign in on another device, device code",
      "tambahkan perangkat, hubungkan perangkat, pasangkan perangkat, masuk di perangkat lain, kode perangkat",
    ),
    account_security_review_cta: with_id_keywords(
      "security checkup, protection score, account protection",
      "pemeriksaan keamanan, skor perlindungan, keamanan akun, lindungi akun",
    ),
    export_public_key_label: with_id_keywords(
      "download public key, share public key, key algorithm, ecc, curve25519, rsa, algorithm",
      "unduh kunci publik, bagikan kunci publik, algoritma kunci, kurva eliptik",
    ),
    export_private_key_label: with_id_keywords(
      "download private key, backup private key, import key, upload key, restore key",
      "unduh kunci privat, cadangkan kunci privat, impor kunci, unggah kunci, pulihkan kunci",
    ),
    rotate_keys_now: with_id_keywords(
      "rotate encryption key, key rotation, new key, regenerate key",
      "rotasi kunci enkripsi, ganti kunci, kunci baru, buat ulang kunci",
    ),
    feature_recovery_codes_encryption: with_id_keywords(
      "regenerate codes, backup codes",
      "buat ulang kode, kode cadangan, kode pemulihan",
    ),
    storage_format_title: with_id_keywords(
      "ipfs, decentralized",
      "ipfs, terdesentralisasi, penyimpanan terdistribusi",
    ),
    attach_public_key_title: with_id_keywords("attach public key, share my key, pgp key file, asc", "lampirkan kunci publik, bagikan kunci saya, file kunci pgp, asc"),
    obscure_subject_title: with_id_keywords(
      "obscure subject, protected headers, encrypted subject, hide subject",
      "samarkan subjek, header terlindungi, subjek terenkripsi, sembunyikan subjek",
    ),
    trusted_devices: with_id_keywords(
      "trusted devices, remembered devices, device list",
      "perangkat tepercaya, perangkat yang diingat, daftar perangkat",
    ),
    trusted_devices_revoke: with_id_keywords(
      "revoke device, remove device, untrust",
      "cabut perangkat, hapus perangkat, batalkan kepercayaan perangkat",
    ),
    sign_out_all_other: with_id_keywords(
      "sign out device, log out other devices, sign out everywhere",
      "keluarkan perangkat, keluar dari perangkat lain, keluar dari semua perangkat",
    ),
    create_alias: with_id_keywords(
      "new alias, add alias, create alias, masked email",
      "alias baru, tambahkan alias, buat alias, email samaran, alamat alternatif",
    ),
    settings_search_custom_domain: with_id_keywords(
      "add domain, domain setup",
      "tambahkan domain, siapkan domain, domain milik sendiri",
    ),
    domain_purchase_banner_cta: with_id_keywords(
      "purchase domain, register domain, domain search, new domain",
      "beli domain, daftarkan domain, cari domain, domain baru",
    ),
    verify_all_records: with_id_keywords(
      "domain verification, verify domain, dns setup",
      "verifikasi domain, validasi domain, penyiapan dns, periksa catatan dns",
    ),
    settings_search_dns_records: with_id_keywords(
      "mx record, dkim, spf, dmarc",
      "catatan mx, dkim, spf, dmarc, dns",
    ),
    common_delete_alias: with_id_keywords(
      "remove alias, deactivate alias",
      "hapus alias, nonaktifkan alias, cabut alias",
    ),
    current_plan: with_id_keywords(
      "plan, subscription, tier, current plan",
      "paket, langganan, tingkat paket, paket saat ini",
    ),
    manage_plan: with_id_keywords(
      "upgrade plan, upgrade, change plan, pro, star, supernova",
      "tingkatkan paket, ubah paket, paket pro, star, supernova",
    ),
    cancel_subscription: with_id_keywords(
      "cancel, downgrade",
      "batalkan langganan, berhenti berlangganan, turunkan paket",
    ),
    settings_search_payment_method: with_id_keywords(
      "credit card, add card, update card",
      "kartu kredit, tambah kartu, perbarui kartu, metode pembayaran",
    ),
    billing_history: with_id_keywords(
      "invoices, receipts, past payments",
      "faktur, tanda terima, riwayat pembayaran, pembayaran sebelumnya",
    ),
    settings_search_storage_add_on: with_id_keywords(
      "buy storage, extra storage, more space",
      "beli penyimpanan, penyimpanan tambahan, tambah ruang",
    ),
    your_referral_link: with_id_keywords(
      "referral code, invite code, share code",
      "kode referral, kode undangan, tautan rujukan",
    ),
    copy_link: with_id_keywords(
      "invite a friend, refer, share",
      "undang teman, ajak teman, bagikan tautan",
    ),
    gmail_import: with_id_keywords(
      "import from gmail, google import, migrate gmail",
      "impor dari gmail, pindahkan email google, migrasi gmail",
    ),
    outlook_import: with_id_keywords(
      "import from outlook, microsoft import, migrate outlook",
      "impor dari outlook, pindahkan email microsoft, migrasi outlook",
    ),
    manual_import: with_id_keywords(
      "import from imap, imap import, pop3 import, migrate imap, mbox, eml, proton, protonmail",
      "impor dari imap, impor pop3, migrasi imap, mbox, eml, proton, protonmail",
    ),
    bridge_app_name: with_id_keywords(
      "download bridge, installer, desktop bridge, thunderbird, apple mail, mac mail",
      "unduh bridge, pemasang, bridge desktop, thunderbird, apple mail",
    ),
    bridge_cli_name: with_id_keywords(
      "cli, command line, terminal, headless, ssh, server, aster-bridge",
      "cli, baris perintah, terminal, tanpa antarmuka, ssh, server, aster-bridge",
    ),
    smtp_tokens: with_id_keywords(
      "smtp settings, smtp server, smtp port, outgoing mail, imap settings, imap server, imap port, incoming mail, pop3, jmap",
      "pengaturan smtp, server smtp, port smtp, email keluar, pengaturan imap, email masuk, pop3, jmap",
    ),
    settings_search_connect_apple_mail: with_id_keywords(
      "apple mail setup, mac mail",
      "penyiapan apple mail, email mac, hubungkan apple mail",
    ),
    common_push_notifications: with_id_keywords(
      "enable notifications, disable notifications",
      "aktifkan notifikasi, nonaktifkan notifikasi, pemberitahuan push",
    ),
    desktop_notifications: with_id_keywords(
      "desktop notifications, browser notifications, system alerts",
      "notifikasi desktop, notifikasi browser, peringatan sistem",
    ),
    ext_v2_notify_sources_title: with_id_keywords(
      "notification sources, external accounts, connected accounts, account notifications",
      "sumber notifikasi, akun eksternal, akun terhubung, notifikasi akun",
    ),
    notification_sound: with_id_keywords(
      "new mail sound, audio, chime, play sound, mute",
      "suara email baru, audio, bunyi notifikasi, bunyikan, bisukan",
    ),
    iconic_sounds: with_id_keywords(
      "sound effects, audio, chime, send sound, undo send, aster sounds",
      "efek suara, audio, bunyi, suara kirim, urungkan pengiriman, suara aster",
    ),
    badge_count_setting: with_id_keywords(
      "badge count, app icon badge, unread count",
      "jumlah lencana, lencana ikon aplikasi, jumlah belum dibaca",
    ),
    toast_position: with_id_keywords(
      "toast position, popup position, top right, bottom right, top left, bottom left",
      "posisi toast, posisi pop-up, kanan atas, kanan bawah, kiri atas, kiri bawah",
    ),
    add_signature: with_id_keywords(
      "new signature, create signature, add signature",
      "tanda tangan baru, buat tanda tangan, tambahkan tanda tangan email",
    ),
    signature_mode: with_id_keywords(
      "edit signature, signature mode, html signature, rich text, plain text signature, automatic, manual",
      "edit tanda tangan, mode tanda tangan, tanda tangan html, teks kaya, teks biasa, otomatis, manual",
    ),
    create_template: with_id_keywords(
      "new template, add template",
      "templat baru, tambah templat, buat templat",
    ),
    email_templates_title: with_id_keywords(
      "manage templates, edit template, delete template",
      "kelola templat, edit templat, hapus templat",
    ),
    settings_search_reading_pane: with_id_keywords(
      "preview pane, split view",
      "panel pratinjau, tampilan terpisah, panel baca",
    ),
    settings_view_mode: with_id_keywords(
      "settings popup, settings full screen, settings window, open settings",
      "jendela pengaturan, pengaturan layar penuh, buka pengaturan",
    ),
    feature_undo_send: with_id_keywords(
      "unsend, recall email",
      "batalkan pengiriman, tarik kembali email, urungkan kirim",
    ),
    family_filters_action_mark_read: with_id_keywords(
      "mark as read, read, unread",
      "tandai sudah dibaca, tandai belum dibaca, status baca",
    ),
    auto_advance: with_id_keywords(
      "auto advance, next email, open next, auto open",
      "lanjut otomatis, email berikutnya, buka berikutnya",
    ),
    swipe_actions: with_id_keywords(
      "swipe gesture",
      "gestur geser, tindakan geser, usap layar",
    ),
    alias_pref_unsubscribe_block_contact: with_id_keywords(
      "blocklist, ban sender",
      "daftar blokir, blokir pengirim, larang pengirim",
    ),
    settings_search_allowlist: with_id_keywords(
      "whitelist, safe senders, trusted senders",
      "daftar izin, pengirim aman, pengirim tepercaya",
    ),
    mail_rules_create_rule: with_id_keywords(
      "add rule, new filter, create filter, filter, filters, email filter, organize mail",
      "tambah aturan, filter baru, buat filter email, atur email otomatis",
    ),
    settings_search_auto_label: with_id_keywords(
      "automatic label, tag email",
      "label otomatis, beri label email otomatis, tag email",
    ),
    settings_search_auto_archive: with_id_keywords(
      "automatic archive",
      "arsip otomatis, arsipkan otomatis",
    ),
    mail_move_to_folder: with_id_keywords(
      "move to folder, folder, organize",
      "pindahkan ke folder, folder, atur email",
    ),
    smtp_token_generate: with_id_keywords(
      "smtp token, smtp password, app password, create token, revoke smtp token, delete token, remove token",
      "token smtp, kata sandi smtp, kata sandi aplikasi, buat token, cabut token",
    ),
    your_feedback: with_id_keywords(
      "your feedback, report a bug, bug report, submit bug, feature request, suggest feature, request feature",
      "masukan Anda, laporkan bug, laporan bug, kirim bug, permintaan fitur, usulkan fitur",
    ),
    other_ways_to_reach: with_id_keywords(
      "get help, support ticket, reach us",
      "dapatkan bantuan, tiket dukungan, hubungi kami",
    ),
    developer_mode: with_id_keywords(
      "dev mode, debug mode",
      "mode pengembang, mode debug, pengembangan",
    ),
    network: with_id_keywords(
      "request logs, api logs, connectivity",
      "log permintaan, log api, konektivitas, jaringan",
    ),
    updates_check_now: with_id_keywords(
      "check for updates, update now, new version",
      "periksa pembaruan, perbarui sekarang, versi baru",
    ),
    settings_search_auto_update: with_id_keywords(
      "automatic updates, update automatically",
      "pembaruan otomatis, perbarui otomatis",
    ),
    updates_release_notes: with_id_keywords(
      "changelog, what's new",
      "catatan perubahan, apa yang baru, catatan rilis",
    ),
    storage_member_allocation_title: with_id_keywords(
      "family storage, member storage, share storage, allocate storage",
      "penyimpanan keluarga, bagi penyimpanan, penyimpanan anggota",
    ),
    family_invite_member: with_id_keywords(
      "invite family member, add member",
      "undang anggota keluarga, tambah anggota",
    ),
    fam_org_tab_members: with_id_keywords(
      "manage family members, family members",
      "kelola anggota keluarga, anggota keluarga",
    ),
    fam_kids_tab: with_id_keywords(
      "children's accounts, kids account, child account",
      "akun anak, akun anak-anak, anak",
    ),
    email_view_mode: with_id_keywords(
      "popup, split view, full page, open email, reading layout",
      "pop-up, tampilan terpisah, halaman penuh, buka email, tata letak baca",
    ),
    close_popup_on_outside_click: with_id_keywords(
      "popup, click outside, close popup, dismiss",
      "pop-up, klik di luar, tutup pop-up, singkirkan",
    ),
    open_popup_maximized: with_id_keywords(
      "popup, full screen, maximize, open maximized, larger window",
      "pop-up, layar penuh, maksimalkan, jendela besar",
    ),
    compose_window_mode: with_id_keywords(
      "floating popup, full screen compose, minimized compose, compose layout",
      "pop-up mengambang, tulis layar penuh, minimalkan penulisan, tata letak penulisan",
    ),
    reduce_transparency: with_id_keywords(
      "transparency, blur, opaque",
      "transparansi, buram, opak, efek blur",
    ),
    underline_links: with_id_keywords(
      "links, underline",
      "tautan, garis bawah tautan",
    ),
    dyslexia_friendly_font: with_id_keywords(
      "dyslexia, opendyslexic, readable font",
      "disleksia, opendyslexic, font mudah dibaca",
    ),
    text_spacing: with_id_keywords(
      "letter spacing, line height, spacing",
      "jarak huruf, tinggi baris, spasi teks",
    ),
    compact_mode: with_id_keywords(
      "density, spacing, more content",
      "kerapatan, spasi, lebih banyak konten, mode ringkas",
    ),
    common_enable_shortcuts: with_id_keywords(
      "keyboard shortcuts, hotkeys, keybindings, keyboard navigation, screen reader, accessibility",
      "pintasan papan ketik, hotkey, navigasi papan ketik, pembaca layar, aksesibilitas",
    ),
    common_keyboard_shortcuts: with_id_keywords(
      "shortcut list, hotkey list, view all shortcuts",
      "daftar pintasan, daftar hotkey, lihat semua pintasan",
    ),
    low_network_mode_label: with_id_keywords(
      "network, performance, slow connection, metered, data saver, plain text, bandwidth, offline",
      "jaringan lambat, performa, koneksi lambat, hemat data, teks biasa, bandwidth, luring",
    ),
    primary_address_label: with_id_keywords(
      "email address, main address",
      "alamat email, alamat utama, alamat primer",
    ),
    change_address: with_id_keywords(
      "rename, new address, change email",
      "ubah alamat, alamat baru, ganti email, ganti alamat",
    ),
    common_inactivity_window: with_id_keywords(
      "auto logout, session timeout, inactivity",
      "keluar otomatis, batas waktu sesi, tidak aktif",
    ),
    common_reset_all_settings: with_id_keywords(
      "defaults, restore defaults, factory reset",
      "default, pulihkan default, atur ulang pabrik, reset pengaturan",
    ),
    settings_search_quiet_hours: with_id_keywords(
      "do not disturb, dnd, silence, schedule, mute hours",
      "jangan ganggu, dnd, senyapkan, jadwal, jam hening",
    ),
    toast_duration: with_id_keywords(
      "toast duration, popup duration, how long",
      "durasi toast, durasi pop-up, berapa lama",
    ),
    notification_content: with_id_keywords(
      "privacy, hide sender, hide subject, notification preview, lock screen, content",
      "privasi, sembunyikan pengirim, sembunyikan subjek, pratinjau notifikasi, layar kunci, konten",
    ),
    new_emails: with_id_keywords(
      "notify new mail, incoming mail alert",
      "notifikasi email baru, peringatan email masuk",
    ),
    replies: with_id_keywords(
      "reply notifications",
      "notifikasi balasan, pemberitahuan balasan",
    ),
    send_test_notification: with_id_keywords(
      "test notification, try notification",
      "uji notifikasi, coba notifikasi, tes pemberitahuan",
    ),
    muted_categories: with_id_keywords(
      "mute category, silence category, deals, newsletters, social, notifications tab, purchases, discussions, finance, travel, shopping, promotions, updates",
      "bisukan kategori, senyapkan kategori, promo, buletin, sosial, notifikasi, pembelian, diskusi, keuangan, perjalanan, belanja, pembaruan",
    ),
    translate_incoming: with_id_keywords(
      "translation, translate, language, bergamot",
      "terjemahan, terjemahkan, bahasa, bergamot, terjemahkan email masuk",
    ),
    translate_my_languages: with_id_keywords(
      "known languages, no translate",
      "bahasa yang saya pahami, bahasa yang dikenal, jangan terjemahkan",
    ),
    translate_never_languages: with_id_keywords(
      "skip translation, exclude language",
      "lewati terjemahan, kecualikan bahasa, jangan pernah terjemahkan",
    ),
    translation_packs: with_id_keywords(
      "language pack, download, storage, offline, remove models",
      "paket bahasa, unduh bahasa, penyimpanan, luring, hapus model",
    ),
    conversation_grouping: with_id_keywords(
      "thread, thread view, group emails, group by thread, conversation view, threading",
      "utas, tampilan utas, kelompokkan email, kelompokkan percakapan",
    ),
    conversation_order: with_id_keywords(
      "oldest first, newest first, thread order",
      "terlama dahulu, terbaru dahulu, urutan utas",
    ),
    thread_count_position: with_id_keywords(
      "thread count, badge position",
      "jumlah utas, posisi lencana, hitungan percakapan",
    ),
    reading_pane_position: with_id_keywords(
      "preview pane, right side, bottom, hidden",
      "panel pratinjau, sisi kanan, bawah, tersembunyi",
    ),
    force_dark_mode_emails: with_id_keywords(
      "dark emails, invert email, dark mode email",
      "email gelap, balik warna email, mode gelap email",
    ),
    sidebar_width: with_id_keywords(
      "sidebar size, panel width",
      "ukuran bilah samping, lebar panel",
    ),
    minimize_sidebar: with_id_keywords(
      "collapse sidebar, hide sidebar",
      "ciutkan bilah samping, sembunyikan bilah samping",
    ),
    show_side_panel: with_id_keywords(
      "contacts rail, side panel, disable side panel",
      "panel kontak, panel samping, nonaktifkan panel samping",
    ),
    sidebar_layout: with_id_keywords(
      "reorder sidebar, hide folders, hide labels, hide aliases, hide sidebar items, sidebar order, left panel",
      "atur ulang bilah samping, sembunyikan folder, sembunyikan label, sembunyikan alias, urutan bilah samping",
    ),
    default_reply: with_id_keywords(
      "reply all, reply to sender",
      "balas semua, balas pengirim, balasan default",
    ),
    auto_save_recipients_to_contacts: with_id_keywords(
      "auto save contacts, recent recipients, save contacts automatically, address book",
      "simpan kontak otomatis, penerima terbaru, buku alamat",
    ),
    reactions_enabled: with_id_keywords(
      "emoji reactions, thumbs up",
      "reaksi emoji, jempol, reaksi pesan",
    ),
    emoji_skin_tone: with_id_keywords(
      "emoji, skin tone, reactions, hand, color",
      "emoji, warna kulit, reaksi, tangan",
    ),
    purge_locked_folder_on_delete: with_id_keywords(
      "purge folder, destroy mail, delete protected folder, permanent delete",
      "musnahkan folder, hapus email terlindungi, hapus folder terkunci, hapus permanen",
    ),
    protected_folders: with_id_keywords(
      "folder password, lock folder, folder lock mode, unlock",
      "kata sandi folder, kunci folder, mode kunci folder, buka kunci",
    ),
    folder_lock_mode: with_id_keywords(
      "lock on leave, unlocked for session",
      "kunci saat keluar, buka kunci selama sesi",
    ),
    cancellation_period: with_id_keywords(
      "undo send delay, undo window, seconds, send delay, delay send, scheduled send",
      "jeda urungkan pengiriman, jendela pembatalan, detik, tunda kirim, kirim terjadwal",
    ),
    confirm_delete: with_id_keywords(
      "delete confirmation, ask before delete",
      "konfirmasi hapus, tanyakan sebelum menghapus",
    ),
    confirm_permanent_delete: with_id_keywords(
      "permanent delete confirmation, ask before deleting forever, delete permanently",
      "konfirmasi hapus permanen, tanyakan sebelum menghapus selamanya",
    ),
    confirm_archive: with_id_keywords(
      "archive confirmation, ask before archive",
      "konfirmasi arsip, tanyakan sebelum mengarsipkan",
    ),
    confirm_spam: with_id_keywords(
      "spam confirmation, ask before spam",
      "konfirmasi spam, tanyakan sebelum menandai spam",
    ),
    spam_filter_enabled: with_id_keywords(
      "spam filter, junk filter, junk mail, spam settings, spam sensitivity, low medium high",
      "filter spam, filter sampah, email sampah, pengaturan spam, sensitivitas spam, rendah, sedang, tinggi",
    ),
    tracking_protection_enabled: with_id_keywords(
      "tracker blocking, privacy protection",
      "blokir pelacak, perlindungan privasi, cegah pelacakan",
    ),
    block_spy_pixels: with_id_keywords(
      "tracking pixel, spy pixel, 1x1 pixel, open tracking",
      "piksel pelacak, piksel mata-mata, piksel 1x1, pelacakan pembukaan",
    ),
    block_tracking_links: with_id_keywords(
      "utm, link tracking, strip parameters",
      "utm, pelacakan tautan, hapus parameter pelacakan",
    ),
    remote_image_loading: with_id_keywords(
      "block remote images, load images, external images, ask before loading",
      "blokir gambar eksternal, muat gambar, gambar jarak jauh, tanyakan sebelum memuat",
    ),
    block_remote_fonts_label: with_id_keywords(
      "external fonts, web fonts",
      "font eksternal, font web, huruf jarak jauh",
    ),
    block_remote_css_label: with_id_keywords(
      "external stylesheets, remote styles",
      "stylesheet eksternal, css jarak jauh, lembar gaya eksternal",
    ),
    image_cache_label: with_id_keywords(
      "image cache, saved images, offline images, keep images",
      "cache gambar, gambar tersimpan, gambar luring, simpan gambar",
    ),
    image_prefetch_label: with_id_keywords(
      "prefetch images, load images on arrival, read tracking, open tracking",
      "ambil gambar lebih awal, muat gambar saat diterima, pelacakan baca, pelacakan buka",
    ),
    image_cache_clear_label: with_id_keywords(
      "clear saved images, delete image cache, remove cached images",
      "hapus gambar tersimpan, bersihkan cache gambar, hapus gambar cache",
    ),
    strip_exif_on_compose_label: with_id_keywords(
      "exif, metadata removal, image privacy",
      "exif, hapus metadata, privasi gambar",
    ),
    send_error_reports_label: with_id_keywords(
      "telemetry, diagnostics, crash reports",
      "telemetri, diagnostik, laporan kerusakan, laporan kesalahan",
    ),
    prefer_plain_text_label: with_id_keywords(
      "plain text version, text alternative, multipart",
      "versi teks biasa, alternatif teks, multipart",
    ),
    html_rendering_mode_label: with_id_keywords(
      "plain text only, disable html",
      "hanya teks biasa, nonaktifkan html",
    ),
    settings_search_app_lock: with_id_keywords(
      "pin lock, lock app, pin code",
      "kunci pin, kunci aplikasi, kode pin, kode sandi",
    ),
    settings_search_duress_pin: with_id_keywords(
      "panic pin, fake pin, coercion",
      "pin panik, pin palsu, pin paksaan, pin darurat",
    ),
    plan_feat_vanguard: with_id_keywords(
      "vanguard, advanced protection, lockdown, lockdown mode",
      "vanguard, perlindungan lanjutan, penguncian, mode terkunci",
    ),
    info_login_alerts_title: with_id_keywords(
      "new login notification, sign-in alerts",
      "notifikasi masuk baru, peringatan proses masuk",
    ),
    external_link_warnings: with_id_keywords(
      "link warning, suspicious links, confirm links",
      "peringatan tautan, tautan mencurigakan, konfirmasi tautan",
    ),
    settings_search_vacation_reply: with_id_keywords(
      "auto reply, out of office, ooo, away message, autoresponder",
      "balasan otomatis, sedang di luar kantor, pesan tidak di tempat, penjawab otomatis, liburan",
    ),
    auto_forward_tab_label: with_id_keywords(
      "forwarding, automatic forward, email forwarding, forward email, forward all mail, redirect mail",
      "penerusan, teruskan email, pengalihan email, penerusan otomatis, teruskan semua email",
    ),
    settings_search_external_accounts: with_id_keywords(
      "connected accounts, gmail sync, fetch mail, other mailbox",
      "akun terhubung, sinkronisasi gmail, ambil email, kotak surat lain",
    ),
    export_title: with_id_keywords(
      "download mail, backup emails, mbox, eml, export contacts, takeout, subscription manager, unsubscribe, newsletters, mailing lists",
      "unduh email, cadangkan email, mbox, eml, ekspor kontak, takeout, kelola langganan, berhenti berlangganan, buletin, milis",
    ),
    folder_retention_add: with_id_keywords(
      "folder auto-clean, retention, auto delete, clean folder, delete old emails, expire emails, older than",
      "pembersihan otomatis folder, retensi, hapus otomatis, bersihkan folder, hapus email lama, kedaluwarsa email",
    ),
    inbox_categories: with_id_keywords(
      "tabs, category tabs, sort inbox, primary, deals, newsletters, social, notifications, purchases, discussions, finance, travel, shopping, promotions",
      "tab, tab kategori, urutkan kotak masuk, utama, promo, buletin, sosial, notifikasi, pembelian, diskusi, keuangan, perjalanan, belanja, pembaruan",
    ),
    learn_from_category_moves: with_id_keywords(
      "learn, learned senders, remember category, auto sort, sender category, move to category, forget, clear learned senders, reset learned categories",
      "pelajari, pengirim yang dipelajari, ingat kategori, urutkan otomatis, kategori pengirim, pindahkan ke kategori, lupakan, hapus pengirim yang dipelajari",
    ),
    custom_categories_title: with_id_keywords(
      "add category, new category, custom tab",
      "tambah kategori, kategori baru, tab khusus",
    ),
    settings_search_ghost_aliases: with_id_keywords(
      "ghost mode, expiring alias, temporary email, burner, create ghost alias, burn address, anonymous address, masked email, hide email, anonymous email, disposable",
      "ghost mode, alias kedaluwarsa, email sementara, email sekali pakai, alamat anonim, email samaran, sembunyikan email",
    ),
    ghost_aliases_compose_cta: with_id_keywords(
      "ghost compose, anonymous send",
      "tulis email anonim, kirim anonim",
    ),
    settings_search_directories: with_id_keywords(
      "directory key, auto-create aliases, wildcard alias, catch-all directory",
      "kunci direktori, buat alias otomatis, alias wildcard, direktori catch-all",
    ),
    catch_all_label: with_id_keywords(
      "catch-all email address, catch all, wildcard, any address",
      "alamat email catch-all, semua alamat, wildcard, alamat apa pun",
    ),
    settings_search_credits: with_id_keywords(
      "credit balance, top up, referral credits, transactions, use credits for renewals",
      "saldo kredit, isi saldo, kredit referral, transaksi, gunakan kredit untuk perpanjangan",
    ),
    settings_search_build_info: with_id_keywords(
      "version, release, build number, environment, platform",
      "versi, rilis, nomor build, lingkungan, platform",
    ),
    crypto_status: with_id_keywords(
      "vault, fingerprint, key age, wkd, keyserver, kdf",
      "brankas, sidik jari, usia kunci, wkd, server kunci, kdf",
    ),
    email_statistics: with_id_keywords(
      "total emails, storage used, unread count",
      "jumlah email, penyimpanan terpakai, jumlah belum dibaca",
    ),
    service_worker: with_id_keywords(
      "sw, cache, pwa, offline",
      "sw, cache, pwa, luring",
    ),
    vision: with_id_keywords(
      "visibility, contrast, eyesight, low vision",
      "visibilitas, kontras, penglihatan, gangguan penglihatan",
    ),
    reading: with_id_keywords(
      "readability, text, reading comfort",
      "keterbacaan, teks, kenyamanan membaca",
    ),
    motion_layout: with_id_keywords(
      "animation, motion, layout, density",
      "animasi, gerakan, tata letak, kerapatan",
    ),
    low_network_mode_section_title: with_id_keywords(
      "speed, slow, fast, performance, data",
      "kecepatan, lambat, cepat, performa, data",
    ),
    display_name: with_id_keywords(
      "name, full name, your name, sender name, profile",
      "nama, nama lengkap, nama Anda, nama pengirim, profil",
    ),
    badges_show_on_profile: with_id_keywords(
      "badge, profile, flair",
      "lencana, profil, hiasan profil",
    ),
    badges_show_in_signature: with_id_keywords(
      "badge, signature, flair",
      "lencana, tanda tangan, hiasan",
    ),
    badges_active_badge: with_id_keywords(
      "badge, flair, award, choose badge",
      "lencana, penghargaan, pilih lencana",
    ),
    common_recovery_email: with_id_keywords(
      "recovery email, backup email, reset email, forgot password",
      "email pemulihan, email cadangan, email reset, lupa kata sandi",
    ),
    recovery_email_reminder: with_id_keywords(
      "recovery email reminder, recovery reminder, hide reminder, don't show again, stop reminding",
      "pengingat email pemulihan, pengingat pemulihan, sembunyikan pengingat, jangan tampilkan lagi",
    ),
    auth_display_name_optional: with_id_keywords(
      "name, full name, your name, sender name, profile",
      "nama, nama lengkap, nama Anda, nama pengirim, profil",
    ),
    auth_profile_color: with_id_keywords(
      "avatar color, profile colour, initials color",
      "warna avatar, warna profil, warna inisial",
    ),
    alias_delivery_folder: with_id_keywords(
      "deliver to, folder, destination, route alias mail",
      "kirim ke, folder tujuan, tujuan, rute email alias",
    ),
    alias_delivery_label: with_id_keywords(
      "label, tag, alias label",
      "label, tag, label alias",
    ),
    alias_apply_existing: with_id_keywords(
      "existing mail, sort old mail, apply to old messages",
      "email yang sudah ada, urutkan email lama, terapkan ke pesan lama",
    ),
    alias_note_label: with_id_keywords(
      "note, memo, comment, description",
      "catatan, memo, komentar, deskripsi",
    ),
    alias_watch_label: with_id_keywords(
      "warning, alert, unexpected sender, leaked address, sold address, spam",
      "peringatan, pengirim tak terduga, alamat bocor, alamat dijual, spam",
    ),
    common_websites: with_id_keywords(
      "websites, sites, signups, domains used",
      "situs web, situs, pendaftaran, domain yang digunakan",
    ),
    alias_sent_mail_label: with_id_keywords(
      "sent mail, sent from alias, outgoing",
      "email terkirim, kirim dari alias, email keluar",
    ),
    alias_rules_title: with_id_keywords(
      "alias rules, filters, alias filter",
      "aturan alias, filter, filter alias",
    ),
    alias_sender_pin_mode_label: with_id_keywords(
      "pin sender, sender pinning, allowed senders, lock sender",
      "sematkan pengirim, pin pengirim, pengirim yang diizinkan, kunci pengirim",
    ),
    alias_pref_section: with_id_keywords(
      "alias preferences, alias defaults, alias options",
      "preferensi alias, default alias, opsi alias",
    ),
    alias_pref_default_domain: with_id_keywords(
      "alias domain, default domain, new alias domain",
      "domain alias, domain default, domain alias baru",
    ),
    alias_pref_sender_format: with_id_keywords(
      "sender format, from name, forwarded sender, display format",
      "format pengirim, nama dari, pengirim terusan, format tampilan",
    ),
    alias_pref_readable_reverse: with_id_keywords(
      "reverse alias, reply alias, sender address",
      "alias balik, alias balasan, alamat pengirim",
    ),
    alias_pref_unsubscribe_action: with_id_keywords(
      "unsubscribe, unsubscribe button, newsletter",
      "berhenti berlangganan, tombol berhenti berlangganan, buletin",
    ),
    alias_pref_disabled_response: with_id_keywords(
      "bounce, reject, blocked mail, disabled alias",
      "pantulan email, tolak email, email diblokir, alias nonaktif",
    ),
    alias_pref_delete_action: with_id_keywords(
      "delete alias, remove alias, alias trash",
      "hapus alias, hapus alias dari akun, sampah alias",
    ),
    sending_blocks_title: with_id_keywords(
      "alias sending, send from alias, turn off sending, disable sending, block sending, receive only",
      "pengiriman alias, kirim dari alias, matikan pengiriman, nonaktifkan pengiriman, blokir pengiriman, hanya menerima",
    ),
    email_aliases: with_id_keywords(
      "alias, aliases, alternate address, masked email, forwarding address",
      "alias, alamat alternatif, email samaran, alamat penerusan",
    ),
    alias_directories_title: with_id_keywords(
      "directory, auto create, wildcard, catch-all alias",
      "direktori, buat otomatis, wildcard, alias catch-all",
    ),
    allowlist_title: with_id_keywords(
      "whitelist, safe senders, trusted senders, never spam",
      "daftar izin, pengirim aman, pengirim tepercaya, jangan tandai spam",
    ),
    interface_zoom: with_id_keywords(
      "zoom, scale, ui size, interface scale, bigger, smaller",
      "zoom, skala, ukuran antarmuka, perbesar, perkecil",
    ),
    theme: with_id_keywords(
      "dark mode, light mode, night mode, color scheme, appearance",
      "mode gelap, mode terang, mode malam, skema warna, tampilan",
    ),
    language_format_title: with_id_keywords(
      "language, locale, region, date format, time format",
      "bahasa, lokal, wilayah, format tanggal, format waktu",
    ),
    language: with_id_keywords(
      "locale, translation, interface language, region",
      "bahasa, lokal, terjemahan, bahasa antarmuka, wilayah",
    ),
    week_starts_on: with_id_keywords(
      "week start, monday, sunday, saturday, first day, calendar",
      "awal minggu, senin, minggu, sabtu, hari pertama, kalender",
    ),
    auto_forward_title: with_id_keywords(
      "forwarding, forward email, redirect mail, automatic forward",
      "penerusan, teruskan email, alihkan email, penerusan otomatis",
    ),
    reading_and_conversations: with_id_keywords(
      "reading, conversations, threads, inbox display",
      "membaca, percakapan, utas, tampilan kotak masuk",
    ),
    calendar_invitations: "kalender, undangan, rapat, acara, tambah otomatis",
    mark_as_read: with_id_keywords(
      "read status, unread, mark read, read receipt, delay",
      "status baca, belum dibaca, tandai dibaca, tanda terima baca, jeda",
    ),
    emails_per_page: with_id_keywords(
      "page size, per page, pagination, results, list length",
      "ukuran halaman, per halaman, paginasi, hasil, panjang daftar",
    ),
    continuous_scrolling: with_id_keywords(
      "infinite scroll, continuous scrolling, endless list, pages, pagination, load more",
      "gulir tanpa batas, gulir berkelanjutan, daftar berkelanjutan, halaman, paginasi, muat lebih banyak",
    ),
    relative_dates: with_id_keywords(
      "relative, today, yesterday, timestamp, date, time",
      "relatif, hari ini, kemarin, cap waktu, tanggal, waktu",
    ),
    show_alias_indicators: with_id_keywords(
      "alias, indicator, badge, delivered to",
      "alias, indikator, lencana, dikirim ke",
    ),
    sender_pictures: with_id_keywords(
      "avatar, picture, photo, initials, sender image, profile",
      "avatar, gambar, foto, inisial, gambar pengirim, profil",
    ),
    sender_logos: with_id_keywords(
      "company, logo, logos, favicon, brand, brand icon, business icon",
      "perusahaan, logo, favicon, merek, ikon merek, ikon bisnis",
    ),
    translation: with_id_keywords(
      "translate, translation, language, foreign",
      "terjemahan, terjemahkan, bahasa asing, alih bahasa",
    ),
    navigation_panel: with_id_keywords(
      "sidebar, navigation, left panel, folders",
      "bilah samping, navigasi, panel kiri, folder",
    ),
    composing_and_replies: with_id_keywords(
      "compose, write, reply, replies",
      "tulis email, buat pesan, balas, balasan",
    ),
    compose_from_selected_alias: with_id_keywords(
      "alias, from, sender, compose, new message",
      "alias, dari, pengirim, tulis email, pesan baru",
    ),
    undo_send: with_id_keywords(
      "unsend, recall email, delay send, cancel send",
      "urungkan kirim, tarik kembali email, tunda pengiriman, batalkan pengiriman",
    ),
    enable_undo_send: with_id_keywords(
      "unsend, recall email, delay send, cancel send",
      "urungkan kirim, tarik kembali email, tunda pengiriman, batalkan pengiriman",
    ),
    sent_mail: with_id_keywords(
      "sent folder, sent copies, keep sent mail, save sent, outbox copy",
      "terkirim, salinan terkirim, simpan email terkirim",
    ),
    save_sent_copies: with_id_keywords(
      "sent folder, sent copies, keep sent mail, save sent, outbox copy",
      "terkirim, salinan terkirim, simpan email terkirim",
    ),
    confirmations: with_id_keywords(
      "confirm, ask before, prompt, are you sure",
      "konfirmasi, tanyakan sebelum, prompt, apakah Anda yakin",
    ),
    spam_filtering_title: with_id_keywords(
      "spam, junk, filter, spam filter",
      "spam, sampah, filter, filter spam",
    ),
    spam_sensitivity: with_id_keywords(
      "spam level, junk sensitivity, aggressive, low, medium, high",
      "tingkat spam, sensitivitas spam, agresif, rendah, sedang, tinggi",
    ),
    auto_delete_spam_after: with_id_keywords(
      "delete spam, empty spam, purge junk, spam retention",
      "hapus spam, kosongkan spam, bersihkan sampah, retensi spam",
    ),
    mail_trash: with_id_keywords(
      "trash, bin, deleted items, garbage",
      "sampah, tong sampah, item terhapus, email terhapus",
    ),
    auto_delete_trash_after: with_id_keywords(
      "empty trash, delete trash, purge bin, trash retention",
      "kosongkan sampah, hapus sampah, bersihkan tong sampah, retensi sampah",
    ),
    advanced: with_id_keywords(
      "advanced, desktop app, startup",
      "lanjutan, aplikasi desktop, saat mulai",
    ),
    default_email_app: with_id_keywords(
      "mailto, default mail app, default client, handler",
      "mailto, aplikasi email default, klien email default, penangan tautan",
    ),
    launch_at_login: with_id_keywords(
      "startup, autostart, launch on boot, open at login",
      "startup, mulai otomatis, jalankan saat boot, buka saat masuk",
    ),
    start_minimized: with_id_keywords(
      "minimized, background, hidden on start, tray",
      "minimalkan, latar belakang, sembunyikan saat mulai, baki sistem",
    ),
    close_to_tray: with_id_keywords(
      "tray, system tray, background, keep running, close",
      "baki sistem, latar belakang, tetap berjalan, tutup jendela",
    ),
    hide_dock_on_close: with_id_keywords(
      "dock, menu bar, app switcher, hide app",
      "dock, bilah menu, pengalih aplikasi, sembunyikan aplikasi",
    ),
    sidebar_mail_items: with_id_keywords(
      "sidebar, mailboxes, folders, show folders, hide folders",
      "bilah samping, kotak surat, folder, tampilkan folder, sembunyikan folder",
    ),
    sidebar_show_all_folders: with_id_keywords(
      "folders, show all folders, more folders, expand folders, sidebar",
      "folder, tampilkan semua folder, folder lainnya, perluas folder, bilah samping",
    ),
    sidebar_spam_unread_count: with_id_keywords(
      "spam, junk, unread, count, badge, sidebar",
      "spam, sampah, belum dibaca, jumlah, penghitung, bilah samping",
    ),
    sidebar_label_unread_count: with_id_keywords(
      "labels, tags, unread, count, badge, sidebar",
      "label, tag, belum dibaca, jumlah, penghitung, bilah samping",
    ),
    quick_preview_text: with_id_keywords(
      "preview, snippet, message preview, preview lines",
      "pratinjau, cuplikan, pratinjau pesan, baris pratinjau",
    ),
    signature: with_id_keywords(
      "signature, sign off, footer",
      "tanda tangan, salam penutup, footer",
    ),
    haptic_feedback_title: with_id_keywords(
      "haptics, vibration, vibrate, feedback",
      "haptik, getaran, bergetar, umpan balik",
    ),
    haptic_feedback_label: with_id_keywords(
      "haptics, vibration, vibrate",
      "haptik, getaran, bergetar",
    ),
    customize_toolbar: with_id_keywords(
      "toolbar, actions, buttons, quick actions",
      "bilah alat, tindakan, tombol, tindakan cepat",
    ),
    academic_discount_title: with_id_keywords(
      "student, journalist, education, academic, discount, school",
      "mahasiswa, jurnalis, pendidikan, akademik, diskon, sekolah",
    ),
    change_plan: with_id_keywords(
      "upgrade, downgrade, change plan, switch plan, subscription",
      "tingkatkan paket, turunkan paket, ubah paket, ganti paket, langganan",
    ),
    billing_payment_method: with_id_keywords(
      "credit card, card, payment, update card, paypal",
      "kartu kredit, kartu, pembayaran, perbarui kartu, paypal",
    ),
    switch_to_yearly: with_id_keywords(
      "annual, yearly, billing interval, save money",
      "tahunan, per tahun, interval tagihan, hemat",
    ),
    switch_to_monthly: with_id_keywords(
      "monthly, billing interval, monthly billing",
      "bulanan, per bulan, interval tagihan, tagihan bulanan",
    ),
    cancel_plan: with_id_keywords(
      "cancel, cancel subscription, downgrade, stop paying",
      "batalkan, batalkan langganan, turunkan paket, berhenti membayar",
    ),
    use_credits_for_renewals: with_id_keywords(
      "credits, renew, renewal, credit balance",
      "kredit, perpanjang, perpanjangan, saldo kredit",
    ),
    recent_transactions: with_id_keywords(
      "transactions, history, credit history, payments",
      "transaksi, riwayat, riwayat kredit, pembayaran",
    ),
    credits: with_id_keywords(
      "credit balance, top up, credits, balance",
      "saldo kredit, isi saldo, kredit, saldo",
    ),
    billing_renewals_heading: with_id_keywords(
      "renewal, renew, auto renew, next payment",
      "perpanjangan, perpanjang, perpanjangan otomatis, pembayaran berikutnya",
    ),
    billing_plan_heading: with_id_keywords(
      "plan, subscription, current plan, tier",
      "paket, langganan, paket saat ini, tingkat paket",
    ),
    fam_org_manage_billing: with_id_keywords(
      "family billing, family payment, family plan",
      "tagihan keluarga, pembayaran keluarga, paket keluarga",
    ),
    family_leave: with_id_keywords(
      "leave family, exit family, remove me",
      "keluar dari keluarga, tinggalkan keluarga, hapus keanggotaan saya",
    ),
    fam_org_add_member: with_id_keywords(
      "add member, invite, family member, seat",
      "tambah anggota, undang, anggota keluarga, kursi",
    ),
    family_members: with_id_keywords(
      "members, family members, people, seats",
      "anggota, anggota keluarga, orang, kursi",
    ),
    fam_org_filters_new: with_id_keywords(
      "family filter, organization filter, new filter",
      "filter keluarga, filter organisasi, filter baru",
    ),
    fam_org_sec_require_2fa: with_id_keywords(
      "require 2fa, enforce two factor, family security",
      "wajibkan 2fa, wajibkan autentikasi dua faktor, keamanan keluarga",
    ),
    fam_org_sec_grace: with_id_keywords(
      "grace period, new members, setup time",
      "masa tenggang, anggota baru, waktu penyiapan",
    ),
    fam_org_sec_max_sessions: with_id_keywords(
      "session limit, max sessions, devices per member",
      "batas sesi, sesi maksimum, perangkat per anggota",
    ),
    fam_org_sec_auto_signout: with_id_keywords(
      "auto sign out, session timeout, inactivity",
      "keluar otomatis, batas waktu sesi, tidak aktif",
    ),
    referral_program: with_id_keywords(
      "referral, refer, invite friends, share code",
      "referral, rujukan, undang teman, bagikan kode",
    ),
    add_storage: with_id_keywords(
      "buy storage, extra storage, more space, storage add-on",
      "beli penyimpanan, penyimpanan tambahan, tambah ruang, add-on penyimpanan",
    ),
    storage: with_id_keywords(
      "storage, space, quota, disk, usage",
      "penyimpanan, ruang, kuota, disk, penggunaan",
    ),
    available_plans: with_id_keywords(
      "plans, pricing, upgrade, tiers",
      "paket, harga, tingkatkan, tingkatan",
    ),
    compare_plans: with_id_keywords(
      "compare plans, pricing, plan features, upgrade",
      "bandingkan paket, harga, fitur paket, tingkatkan",
    ),
    common_contact_support: with_id_keywords(
      "support, help, contact, billing question",
      "dukungan, bantuan, kontak, pertanyaan tagihan",
    ),
    blocked_senders_title: with_id_keywords(
      "block, blocklist, blacklist, ban sender, blocked addresses",
      "blokir, daftar blokir, daftar hitam, larang pengirim, alamat diblokir",
    ),
    bridge_installations: with_id_keywords(
      "bridge devices, installations, paired, revoke bridge",
      "perangkat bridge, instalasi, dipasangkan, cabut bridge",
    ),
    bridge_support_title: with_id_keywords(
      "bridge help, setup help, troubleshoot",
      "bantuan bridge, panduan penyiapan, pemecahan masalah",
    ),
    categories_title: with_id_keywords(
      "categories, tabs, inbox tabs, sorting",
      "kategori, tab, tab kotak masuk, pengurutan",
    ),
    default_sender_group: with_id_keywords(
      "sending, from address, sender",
      "pengiriman, alamat dari, pengirim",
    ),
    compose_defaults_title: with_id_keywords(
      "formatting, default format, compose style",
      "pemformatan, format default, gaya penulisan",
    ),
    plain_text_compose_label: with_id_keywords(
      "plain text, rich text, html, format, compose",
      "teks biasa, teks kaya, html, format, tulis email",
    ),
    compose_default_font_size: with_id_keywords(
      "font size, text size, compose, default font",
      "ukuran font, ukuran teks, penulisan, font default",
    ),
    compose_default_font_color: with_id_keywords(
      "font color, text color, compose, default color",
      "warna font, warna teks, penulisan, warna default",
    ),
    compose_spellcheck:
      "ejaan, pemeriksa ejaan, garis bawah merah, salah ketik, spelling",
    reply_defaults_title: with_id_keywords(
      "reply, replies, quoting",
      "balasan, kutipan",
    ),
    reply_include_quoted: with_id_keywords(
      "quote, quoted text, original message, reply",
      "kutipan, teks kutipan, pesan asli, balasan",
    ),
    reply_prefix_subject: with_id_keywords(
      "re, subject prefix, reply subject",
      "re, awalan subjek, subjek balasan",
    ),
    display_address_title: with_id_keywords(
      "display address, shown address, account address, custom domain, alias",
      "alamat tampilan, alamat yang ditampilkan, alamat akun, domain khusus, alias",
    ),
    default_sender_title: with_id_keywords(
      "default sender, from address, send as, alias, identity",
      "pengirim default, alamat dari, kirim sebagai, alias, identitas",
    ),
    build_info: with_id_keywords(
      "version, build, release, build number",
      "versi, build, rilis, nomor build",
    ),
    session_account: with_id_keywords(
      "session, account id, debug session",
      "sesi, id akun, sesi debug",
    ),
    performance: with_id_keywords(
      "performance, memory, speed, metrics",
      "performa, memori, kecepatan, metrik",
    ),
    actions: with_id_keywords(
      "developer actions, clear cache, reset, debug",
      "tindakan pengembang, hapus cache, reset, debug",
    ),
    alias_tab_domains: with_id_keywords(
      "domains, custom domain, own domain",
      "domain, domain khusus, domain sendiri",
    ),
    domain_purchase_purchased_label: with_id_keywords(
      "purchased domains, bought domains, registered domains",
      "domain yang dibeli, domain terdaftar, domain milik saya",
    ),
    encryption_behavior: with_id_keywords(
      "encryption, pgp, openpgp, e2ee",
      "enkripsi, pgp, openpgp, e2ee",
    ),
    auto_discover_keys_title: with_id_keywords(
      "wkd, dane, keyserver, key lookup, recipient keys",
      "wkd, dane, server kunci, pencarian kunci, kunci penerima",
    ),
    encrypt_by_default_title: with_id_keywords(
      "always encrypt, pgp, encrypt automatically",
      "selalu enkripsi, pgp, enkripsi otomatis",
    ),
    require_encryption_title: with_id_keywords(
      "require encryption, block unencrypted, force pgp",
      "wajibkan enkripsi, blokir tanpa enkripsi, paksa pgp",
    ),
    show_encryption_indicators_title: with_id_keywords(
      "lock icon, encrypted badge, indicator",
      "ikon gembok, lencana terenkripsi, indikator enkripsi",
    ),
    publish_keys_wkd_title: with_id_keywords(
      "wkd, web key directory, publish key, public key",
      "wkd, direktori kunci web, terbitkan kunci, kunci publik",
    ),
    alias_pgp_title: with_id_keywords(
      "alias, pgp, signature, signing, public key, key sharing",
      "alias, pgp, tanda tangan, penandatanganan, kunci publik, berbagi kunci",
    ),
    publish_to_keyservers_title: with_id_keywords(
      "keyserver, keys.openpgp.org, publish key",
      "server kunci, keys.openpgp.org, terbitkan kunci",
    ),
    keyserver_addresses_title: with_id_keywords(
      "keyserver, publish addresses, public key addresses",
      "server kunci, terbitkan alamat, alamat kunci publik",
    ),
    key_fingerprint: with_id_keywords(
      "fingerprint, verification code, key id",
      "sidik jari, kode verifikasi, id kunci",
    ),
    external_key_algorithm: with_id_keywords(
      "algorithm, rsa, ecc, curve25519",
      "algoritma, rsa, ecc, curve25519",
    ),
    external_key_expiry: with_id_keywords(
      "expiry, expiration, expires, key validity",
      "masa berlaku, kedaluwarsa, berakhir, validitas kunci",
    ),
    external_key_title: with_id_keywords(
      "pgp, openpgp, gpg, import key, own key, external key, private key",
      "pgp, openpgp, gpg, impor kunci, kunci sendiri, kunci eksternal, kunci privat",
    ),
    external_key_your_key: with_id_keywords(
      "imported key, pgp key, own key",
      "kunci yang diimpor, kunci pgp, kunci sendiri",
    ),
    external_key_publish_label: with_id_keywords(
      "publish key, external senders, wkd, public key",
      "terbitkan kunci, pengirim eksternal, wkd, kunci publik",
    ),
    external_key_stop_publishing: with_id_keywords(
      "unpublish key, stop publishing, hide key",
      "jangan terbitkan kunci, hentikan publikasi, sembunyikan kunci",
    ),
    encryption_keys: with_id_keywords(
      "keys, encryption keys, pgp keys, key pair",
      "kunci, kunci enkripsi, kunci pgp, pasangan kunci",
    ),
    your_encryption_key: with_id_keywords(
      "pgp key, openpgp, public key, fingerprint",
      "kunci pgp, openpgp, kunci publik, sidik jari",
    ),
    current_key_status: with_id_keywords(
      "key status, key age, current key",
      "status kunci, usia kunci, kunci saat ini",
    ),
    export_step_scope_title: with_id_keywords(
      "export scope, what to export, select data",
      "cakupan ekspor, apa yang diekspor, pilih data",
    ),
    export_scope_settings_title: with_id_keywords(
      "export settings, export rules, backup settings",
      "ekspor pengaturan, ekspor aturan, cadangan pengaturan",
    ),
    export_security_section_title: with_id_keywords(
      "verification, confirm identity, export security",
      "verifikasi, konfirmasi identitas, keamanan ekspor",
    ),
    export_security_password_row_title: with_id_keywords(
      "password, 2fa, verify export",
      "kata sandi, 2fa, verifikasi ekspor",
    ),
    support_email_label: with_id_keywords(
      "email support, contact, help, support address",
      "email dukungan, kontak, bantuan, alamat dukungan",
    ),
    support_help_label: with_id_keywords(
      "help center, faq, guides, documentation, knowledge base",
      "pusat bantuan, faq, panduan, dokumentasi, basis pengetahuan",
    ),
    support_status_label: with_id_keywords(
      "status, outage, downtime, service status, uptime",
      "status, gangguan, waktu henti, status layanan, uptime",
    ),
    support_security_label: with_id_keywords(
      "security report, vulnerability, bug bounty, responsible disclosure",
      "laporan keamanan, kerentanan, bug bounty, pengungkapan bertanggung jawab",
    ),
    folder_retention_title: with_id_keywords(
      "folder auto-clean, retention, auto delete, clean folder, delete old emails",
      "pembersihan otomatis folder, retensi, hapus otomatis, bersihkan folder, hapus email lama",
    ),
    mail_rules_script: with_id_keywords(
      "sieve, filter script, import filters, export filters",
      "skrip filter, impor filter, ekspor filter",
    ),
    mail_rules_templates_button: with_id_keywords(
      "rule templates, preset rules, examples",
      "templat aturan, aturan bawaan, contoh aturan",
    ),
    ghost_aliases_title: with_id_keywords(
      "ghost mode, burner, temporary email, disposable",
      "ghost mode, email sementara, email sekali pakai, email anonim",
    ),
    import_emails_title: with_id_keywords(
      "import, migrate, move mail, transfer email",
      "impor, migrasi, pindahkan email, transfer email",
    ),
    connected_accounts_title: with_id_keywords(
      "connected accounts, linked accounts, external mailbox",
      "akun terhubung, akun tertaut, kotak surat eksternal",
    ),
    recent_imports: with_id_keywords(
      "import history, past imports, import status",
      "riwayat impor, impor sebelumnya, status impor",
    ),
    import_how_it_works: with_id_keywords(
      "import help, how import works",
      "bantuan impor, cara kerja impor",
    ),
    regroup_conversations_title: with_id_keywords(
      "regroup, conversations, threads, group replies",
      "kelompokkan ulang, percakapan, utas, kelompokkan balasan",
    ),
    regroup_conversations_label: with_id_keywords(
      "regroup, merge conversations, fix threads, imported mail",
      "kelompokkan ulang, gabungkan percakapan, perbaiki utas, email impor",
    ),
    mail_rules_title: with_id_keywords(
      "filters, rules, mail rules, organize, automation",
      "filter, aturan, aturan email, atur email, otomatisasi",
    ),
    notifications: with_id_keywords(
      "notifications, alerts, notify",
      "notifikasi, pemberitahuan, peringatan",
    ),
    desktop: with_id_keywords(
      "desktop notifications, browser notifications, system alerts",
      "notifikasi desktop, notifikasi browser, peringatan sistem",
    ),
    push: with_id_keywords(
      "push notifications, mobile notifications, phone alerts",
      "notifikasi push, notifikasi seluler, peringatan ponsel",
    ),
    events: with_id_keywords(
      "events, notification events, what to notify",
      "acara, peristiwa notifikasi, notifikasi apa saja",
    ),
    product_updates: with_id_keywords(
      "news, announcements, release notes, product news",
      "berita, pengumuman, catatan rilis, berita produk",
    ),
    special_offers: with_id_keywords(
      "offers, deals, discounts, promotions, marketing",
      "penawaran, promo, diskon, promosi, pemasaran",
    ),
    quiet_hours: with_id_keywords(
      "do not disturb, dnd, silence, schedule, mute hours",
      "jangan ganggu, dnd, senyapkan, jadwal, jam hening",
    ),
    enable_quiet_hours: with_id_keywords(
      "do not disturb, dnd, silence, mute",
      "jangan ganggu, dnd, senyapkan, bisukan",
    ),
    channels: with_id_keywords(
      "channels, notification channels, push, desktop",
      "saluran, saluran notifikasi, push, desktop",
    ),
    sound_new_notifications: with_id_keywords(
      "sound, chime, audio, notification sound",
      "suara, bunyi, audio, suara notifikasi",
    ),
    referral_your_discount: with_id_keywords(
      "discount, referral discount, savings",
      "diskon, diskon referral, penghematan",
    ),
    affiliate_program: with_id_keywords(
      "affiliate, partner, commission, earn",
      "afiliasi, mitra, komisi, dapatkan penghasilan",
    ),
    referral_claim_title: with_id_keywords(
      "invite code, claim referral, redeem code",
      "kode undangan, klaim referral, tukarkan kode",
    ),
    send_referral_to_contacts: with_id_keywords(
      "email contacts, invite contacts, share referral",
      "email kontak, undang kontak, bagikan referral",
    ),
    referral_how_it_works: with_id_keywords(
      "how referrals work, referral help",
      "cara kerja referral, bantuan referral",
    ),
    referral_rewards: with_id_keywords(
      "rewards, bonus, free storage, earn",
      "hadiah, bonus, penyimpanan gratis, dapatkan",
    ),
    referral_history: with_id_keywords(
      "referral history, invited friends, past referrals",
      "riwayat referral, teman yang diundang, referral sebelumnya",
    ),
    account_recovery_title: with_id_keywords(
      "recovery, restore account, forgot password, recovery methods",
      "pemulihan, pulihkan akun, lupa kata sandi, metode pemulihan",
    ),
    recovery_codes_show: with_id_keywords(
      "show codes, recovery codes, backup codes",
      "tampilkan kode, kode pemulihan, kode cadangan",
    ),
    common_recover_data_title: with_id_keywords(
      "recover data, locked data, unlock old mail",
      "pulihkan data, data terkunci, buka email lama",
    ),
    app_lock_pin: with_id_keywords(
      "pin, app lock, lock app, pin code, passcode",
      "pin, kunci aplikasi, kunci app, kode pin, kode sandi",
    ),
    basics_section_title: with_id_keywords(
      "basics, password, account security",
      "dasar, kata sandi, keamanan akun",
    ),
    duress_pin: with_id_keywords(
      "panic pin, fake pin, coercion, duress",
      "pin panik, pin palsu, paksaan, pin darurat",
    ),
    security_keys: with_id_keywords(
      "yubikey, fido, webauthn, passkey, hardware key, security key",
      "yubikey, fido, webauthn, passkey, kunci perangkat keras, kunci keamanan",
    ),
    password: with_id_keywords(
      "password, change password, reset password, passphrase",
      "kata sandi, ubah kata sandi, atur ulang kata sandi, frasa sandi",
    ),
    change_password: with_id_keywords(
      "password, change password, reset password, passphrase",
      "kata sandi, ubah kata sandi, ganti kata sandi, frasa sandi",
    ),
    browsers_and_devices: with_id_keywords(
      "sessions, devices, browsers, signed in, sign out",
      "sesi, perangkat, browser, masuk, keluar",
    ),
    trusted_2fa_title: with_id_keywords(
      "trusted devices, remember device, skip 2fa",
      "perangkat tepercaya, ingat perangkat, lewati 2fa",
    ),
    authenticator_app: with_id_keywords(
      "2fa, two factor, otp, totp, authenticator, mfa",
      "2fa, autentikasi dua faktor, otp, totp, autentikator, mfa",
    ),
    two_factor_auth: with_id_keywords(
      "2fa, two factor, otp, totp, authenticator, mfa",
      "2fa, autentikasi dua faktor, otp, totp, autentikator, mfa",
    ),
    login_alerts_sessions_title: with_id_keywords(
      "login alerts, sessions, sign-in alerts",
      "peringatan masuk, sesi, peringatan login",
    ),
    login_alerts: with_id_keywords(
      "login alerts, new sign-in, sign-in notification",
      "peringatan masuk, masuk baru, notifikasi login",
    ),
    session_security: with_id_keywords(
      "session security, session timeout, sessions",
      "keamanan sesi, batas waktu sesi, sesi",
    ),
    recent_sign_ins: with_id_keywords(
      "sign-in history, login history, recent logins",
      "riwayat masuk, riwayat login, login terbaru",
    ),
    forward_secrecy: with_id_keywords(
      "forward secrecy, ratchet, key rotation, pfs",
      "forward secrecy, ratchet, rotasi kunci, pfs",
    ),
    encryption: with_id_keywords(
      "encryption, pgp, openpgp, keys, e2ee",
      "enkripsi, pgp, openpgp, kunci, e2ee",
    ),
    tracking_protection_title: with_id_keywords(
      "tracker, tracking, spy pixel, privacy",
      "pelacak, pelacakan, piksel mata-mata, privasi",
    ),
    images_section_title: with_id_keywords(
      "images, remote images, pictures, load images",
      "gambar, gambar eksternal, foto, muat gambar",
    ),
    trusted_image_domains_label: "domain tepercaya, selalu muat gambar, domain yang diizinkan, pengecualian gambar",
    block_remote_images_label: with_id_keywords(
      "remote images, load images, external images, block images",
      "gambar jarak jauh, muat gambar, gambar eksternal, blokir gambar",
    ),
    html_content_section_title: with_id_keywords(
      "html, rich content, styles, fonts",
      "html, konten kaya, gaya, font",
    ),
    error_reports_title: with_id_keywords(
      "crash reports, telemetry, diagnostics, error reports",
      "laporan kerusakan, telemetri, diagnostik, laporan kesalahan",
    ),
    vanguard_title: with_id_keywords(
      "vanguard, lockdown, advanced protection",
      "vanguard, penguncian, perlindungan lanjutan",
    ),
    email_signature_title: with_id_keywords(
      "signature, sign off, footer",
      "tanda tangan email, salam penutup, footer",
    ),
    show_badges_in_signature: with_id_keywords(
      "badge, signature badge, flair",
      "lencana, lencana tanda tangan, hiasan",
    ),
    signature_placement: with_id_keywords(
      "signature position, above quote, below quote, placement",
      "posisi tanda tangan, di atas kutipan, di bawah kutipan, penempatan",
    ),
    show_signature_separator: with_id_keywords(
      "separator, dashes, signature line, delimiter",
      "pemisah, garis, tanda tangan, delimiter",
    ),
    show_aster_branding: with_id_keywords(
      "watermark, branding, sent with aster, footer",
      "watermark, merek, dikirim dengan aster, footer",
    ),
    sound: with_id_keywords(
      "sound, audio, chime, volume",
      "suara, audio, bunyi, volume",
    ),
    storage_breakdown_title: with_id_keywords(
      "storage usage, what uses space, breakdown",
      "penggunaan penyimpanan, penggunaan ruang, rincian penyimpanan",
    ),
    storage_capacity_title: with_id_keywords(
      "capacity, quota, storage limit, space",
      "kapasitas, kuota, batas penyimpanan, ruang",
    ),
    desktop_bridge_upgrade_title: with_id_keywords(
      "bridge, mail client, imap, smtp, desktop client",
      "bridge, klien email, imap, smtp, klien desktop",
    ),
    desktop_bridge_title: with_id_keywords(
      "bridge, mail client, imap, smtp, desktop client",
      "bridge, klien email, imap, smtp, klien desktop",
    ),
    updates: with_id_keywords(
      "updates, new version, upgrade app",
      "pembaruan, versi baru, perbarui aplikasi",
    ),
    updates_auto_label: with_id_keywords(
      "auto update, automatic updates, update automatically",
      "pembaruan otomatis, perbarui otomatis",
    ),
    vacation_reply_title: with_id_keywords(
      "auto reply, out of office, ooo, away message, autoresponder, vacation",
      "balasan otomatis, di luar kantor, pesan sedang pergi, penjawab otomatis, liburan",
    ),
    build: with_id_keywords(
      "version, build, build number, release",
      "versi, build, nomor build, rilis",
    ),
    auth_privacy_policy: with_id_keywords(
      "privacy policy, data policy, legal",
      "kebijakan privasi, kebijakan data, hukum",
    ),
    auth_terms_of_service: with_id_keywords(
      "terms, terms of service, tos, legal",
      "ketentuan, ketentuan layanan, tos, hukum",
    ),
    mail_view_keyboard_shortcuts: with_id_keywords(
      "keyboard shortcuts, hotkeys, keybindings",
      "pintasan papan ketik, hotkey, keybinding",
    ),
    trusted_devices_revoke_all: with_id_keywords(
      "revoke all, remove devices, untrust all",
      "cabut semua, hapus perangkat, batalkan kepercayaan semua perangkat",
    ),
    show_reply_buttons:
      "tombol balas, tombol teruskan, sembunyikan balas, sembunyikan teruskan, lebih rapi",
    show_inbox_footer:
      "footer, bilah penyimpanan, sembunyikan footer, bilah bawah, lebih rapi",
    unsubscribe_confirm:
      "berhenti berlangganan, konfirmasi berhenti berlangganan, milis",
    download_location:
      "unduhan, unduh, folder, lokasi simpan, simpan ke, jalur unduhan, lampiran",
    screener_title:
      "penyaring pengirim, pengirim baru, pengirim tak dikenal, email pertama",
    screener_hold: "tahan email, karantina, setujui pengirim",
    screener_scope: "alias, alamat, alamat mana",
    screener_undecided: "hapus otomatis, kedaluwarsa, bersihkan",
    screener_notify: "notifikasi pengirim baru, peringatan",
    screener_bypass_title: "lewati penyaring, tepercaya, pengecualian",
    screener_bypass_contacts: "buku alamat, kenalan",
    screener_bypass_sent_to: "email terkirim, keluar",
    screener_bypass_replies: "balasan, percakapan, utas",
    screener_bypass_allowlist: "daftar putih, pengirim aman",
    screener_decisions_title: "izinkan, pengirim diblokir, ubah keputusan",
  },

  settings: {
    ...settings_id_additional,
    "connection.tor": "Tor",
    alias_contact_email_placeholder: "contact@example.com",
    alias_export_format_json: "JSON",
    alias_format_uuid: "UUID",
    alias_local_part_placeholder: "myalias",
    alias_relay_destination_placeholder: "you@external.com",
    alias_relay_pgp_key_placeholder: "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    alias_sender_email_placeholder: "sender@example.com",
    alias_transfer_recipient_placeholder: "user@astermail.org",
    domain_placeholder: "example.com",
    import_source_csv: "CSV",
    import_source_eml: "EML",
    import_source_gmail: "Gmail",
    import_source_mbox: "MBOX",
    import_source_outlook: "Outlook",
    import_source_pst: "PST",
    key_source_aster: "Aster Mail",
    key_source_autocrypt: "Autocrypt",
    key_source_dane: "DANE",
    pdf: "PDF",
    plan_cat_vanguard: "Vanguard",
    smtp_host_placeholder: "smtp.example.com",
    smtp_label: "SMTP",
    username_placeholder: "user@example.com",
    referral_load_failed: "Detail undangan Anda tidak dapat dimuat.",
    sandbox_off_by_setting_notice:
      "Jendela ini berjalan tanpa sandbox karena variabel lingkungan menonaktifkannya.",
    sandbox_off_notice:
      "Jendela ini berjalan tanpa sandbox. Untuk mengaktifkan sandbox, instal bubblewrap lalu mulai ulang Aster Mail.",
    bill_thanks_title: "Terima kasih telah mendukung Aster",
    bill_thanks_body:
      "Dukungan Anda membantu tim kecil terus mengembangkan Aster.",
    bill_thanks_free_title: "Terima kasih telah menggunakan Aster",
    bill_thanks_free_body:
      "Aster dikembangkan dengan penuh perhatian oleh tim kecil. Tingkatkan paket kapan pun Anda membutuhkan lebih banyak penyimpanan, alias, atau domain khusus.",
    bill_attachments: "Lampiran",
    bill_dedicated_support: "Dukungan khusus",
    bill_early_access: "Akses awal ke fitur baru",
    bill_encrypted_export: "Ekspor terenkripsi",
    bill_external_accounts: "Akun eksternal",
    bill_key_rotation: "Rotasi kunci",
    bill_members: "Anggota",
    bill_priority_support: "Dukungan prioritas",
    bill_protected_folders: "Folder terlindungi",
    bill_receipt_tracking: "Pelacakan tanda terima",
    bill_shared_aliases: "Alias bersama",
    bill_shared_storage: "Penyimpanan bersama",
    bill_tracker_protection: "Perlindungan pelacak",
    bill_action_required: "Tindakan diperlukan",
    bill_add_funds: "Tambahkan dana",
    bill_add_funds_body:
      "Kredit digunakan untuk membayar perpanjangan dan add-on sebelum kartu Anda ditagih.",
    bill_add_more_storage: "Tambahkan penyimpanan",
    bill_aliases: "Alias",
    bill_all_good: "Semua baik",
    bill_almost_at_limit: "Hampir mencapai batas",
    bill_almost_full: "Hampir penuh",
    bill_billed_monthly: "Ditagih setiap bulan. Batalkan kapan saja.",
    bill_billed_yearly: "{{total}} ditagih sekali setahun",
    bill_bonus: "Bonus +{{amount}}",
    bill_buy: "Beli",
    bill_cancels_on: "Berakhir pada {{date}}",
    bill_compare_plans: "Bandingkan paket",
    bill_credits: "Kredit",
    bill_current_plan: "Paket saat ini",
    bill_custom_domains: "Domain khusus",
    bill_family: "Keluarga",
    bill_history: "Riwayat tagihan",
    bill_individual: "Perorangan",
    bill_limit_reached: "Batas tercapai",
    bill_manage_plan: "Kelola paket",
    bill_of: "{{used}} dari {{limit}}",
    bill_paid_until_crypto: "Dibayar hingga {{date}}",
    bill_pay_monthly: "Bayar bulanan",
    bill_pay_with_card: "Bayar dengan kartu",
    bill_pay_with_crypto: "Bayar dengan kripto",
    bill_pay_yearly: "Bayar tahunan",
    bill_payment: "Metode pembayaran",
    bill_payment_subtitle: "Kartu dan detail tagihan",
    bill_plans: "Paket",
    bill_recent_transactions: "Transaksi terbaru",
    bill_recommended: "Direkomendasikan",
    bill_renew_with_crypto: "Perpanjang dengan kripto",
    bill_renews_on: "Diperpanjang pada {{date}}",
    bill_save_percent: "Hemat {{percent}}%",
    bill_status_active: "Aktif",
    bill_status_canceled: "Dibatalkan",
    bill_status_ends: "Berakhir {{date}}",
    bill_status_payment_needed: "Pembayaran diperlukan",
    bill_top_up: "Isi saldo",
    bill_top_ups_unavailable: "Pengisian saldo sedang tidak tersedia.",
    bill_up_to: "Hingga {{count}}",
    bill_update_payment: "Perbarui",
    bill_upgrade: "Tingkatkan paket",
    bill_use_credits_renewals: "Gunakan kredit untuk perpanjangan",
    bill_use_credits_renewals_body:
      "Saldo Anda akan digunakan sebelum kartu ditagih.",
    alias_sent_mail_label: "Email terkirim",
    alias_sent_mail_desc: "Lihat pesan yang Anda kirim dari alamat ini.",
    purge_locked_folder_on_delete: "Musnahkan isi folder terlindungi",
    purge_locked_folder_on_delete_description:
      "Pilih terlebih dahulu opsi pemusnahan permanen email di dalam folder saat Anda menghapus folder yang dilindungi kata sandi.",
    settings_view_mode: "Tampilan pengaturan",
    settings_view_mode_description:
      "Buka pengaturan sebagai halaman penuh atau jendela pop-up",
    quick_settings: "Pengaturan",
    see_all_settings: "Lihat semua pengaturan",
    quick_inbox_list: "Daftar kotak masuk",
    quick_layout: "Tata letak",
    quick_pane_hidden: "Tersembunyi",
    quick_more_appearance: "Tema lainnya",
    quick_preview_text: "Teks pratinjau",
    quick_sender_pictures: "Foto pengirim",
    quick_inbox_categories: "Kategori kotak masuk",
    quick_manage_categories: "Kelola kategori",
    quick_categories_turned_on: "Kategori kotak masuk diaktifkan",
    quick_categories_turned_off: "Kategori kotak masuk dinonaktifkan",
    sender_pictures: "Foto pengirim",
    date_headers: "Judul grup",
    date_headers_description:
      "Mengelompokkan email di bawah judul seperti Hari ini dan Minggu lalu, atau di bawah setiap pengirim saat diurutkan menurut pengirim. Setiap grup bisa diciutkan lewat judulnya.",
    sender_pictures_description:
      "Tampilkan foto atau inisial pengirim di samping setiap pesan dalam kotak masuk.",
    sender_logos: "Logo perusahaan",
    sender_logos_description:
      "Tampilkan logo perusahaan yang mengirim email kepada Anda. Aster Mail mengambil setiap logo melalui servernya menggunakan domain pengirim.",
    fam_welcome_step1_title: "Selamat datang di paket keluarga",
    fam_welcome_step1_desc:
      "Setiap anggota keluarga mendapatkan kotak masuk pribadi terenkripsi miliknya sendiri, terpisah dari milik Anda.",
    fam_welcome_step1_point1:
      "Setiap anggota mendapatkan alamat @{{domain}} sendiri",
    fam_welcome_step1_point2:
      "Anggota tidak dapat melihat email satu sama lain",
    fam_welcome_step1_point3: "Enkripsi pascakuantum antar akun Aster",
    fam_welcome_step2_title: "Satu kumpulan penyimpanan, Anda yang mengaturnya",
    fam_welcome_step2_desc:
      "Paket Anda mencakup kumpulan penyimpanan bersama. Tentukan jatah untuk setiap anggota dan sesuaikan kapan saja.",
    fam_welcome_step2_point1:
      "Alokasikan penyimpanan untuk setiap anggota saat mengundang mereka",
    fam_welcome_step2_point2:
      "Pindahkan jatah penyimpanan antaranggota menggunakan slider",
    fam_welcome_step2_point3:
      "Anggota hanya melihat penggunaan penyimpanan mereka sendiri",
    fam_welcome_step3_title: "Keamanan untuk seluruh keluarga",
    fam_welcome_step3_desc:
      "Tetapkan kebijakan yang berlaku bagi setiap anggota: wajibkan 2FA, batasi sesi, dan kendalikan akses.",
    fam_welcome_step3_point1:
      "Wajibkan autentikasi dua faktor untuk semua anggota",
    fam_welcome_step3_point2:
      "Atur batas waktu sesi dan batas perangkat untuk seluruh organisasi",
    fam_welcome_step3_point3:
      "Lihat log aktivitas dan kepatuhan anggota secara sekilas",
    fam_welcome_summary: "{{count}} anggota · {{storage}}",
    fam_welcome_setup: "Siapkan paket keluarga",
    fam_welcome_step_aria: "Langkah {{number}}: {{title}}",
    title: "Pengaturan",
    search_placeholder: "Cari pengaturan...",
    account_recovery_title: "Pemulihan akun",
    account_recovery_desc:
      "Metode untuk mendapatkan kembali akses ke akun dan membuka data terenkripsi jika Anda lupa kata sandi.",
    recovery_status_protected: "Pemulihan penuh terlindungi",
    recovery_status_protected_desc:
      "Anda memiliki metode pemulihan data. Jika lupa kata sandi, email terenkripsi Anda tidak akan hilang.",
    recovery_status_at_risk: "Berisiko: tidak ada metode pemulihan luring",
    recovery_status_at_risk_desc:
      "Tanpa kode pemulihan, lupa kata sandi akan mengunci email terenkripsi Anda secara permanen.",
    recovery_codes_row: "Kode pemulihan",
    recovery_codes_row_desc:
      "Kode sekali pakai untuk memulihkan akun dan semua data terenkripsi.",
    recovery_codes_generate: "Dapatkan kode",
    recovery_codes_regenerate: "Dapatkan kode baru",
    recovery_codes_regenerate_warning:
      "Kode saat ini langsung berhenti berfungsi setelah Anda mendapatkan kode baru.",
    recovery_codes_show: "Tampilkan kode",
    recovery_codes_get_new_title: "Dapatkan kode pemulihan baru?",
    recovery_codes_confirm_title: "Konfirmasikan identitas Anda",
    recovery_codes_confirm_desc:
      "Masukkan kata sandi untuk melihat kode pemulihan.",
    recovery_codes_title: "Kode pemulihan Anda",
    recovery_codes_status:
      "Dibuat {{date}}. Tersisa {{remaining}} dari {{total}}.",
    recovery_codes_short_notice:
      "Kode pemulihan Anda memakai format lama yang lebih pendek. Kode tersebut masih berfungsi. Untuk perlindungan yang lebih kuat, dapatkan kode baru kapan pun Anda sempat.",
    recovery_codes_mismatch_notice:
      "Kode pemulihan yang tersimpan tidak cocok dengan akun ini, sehingga cadangan pemulihan tidak dapat diperbarui. Untuk memperbaikinya, dapatkan kode baru. Tidak ada yang berubah sebelum Anda melakukannya.",
    recovery_codes_unconfirmed_notice:
      "Kode pemulihan baru Anda belum dikonfirmasi, jadi jangan andalkan salinan yang Anda simpan. Dapatkan kode baru dan masukkan kata sandi untuk menyelesaikannya.",
    recovery_codes_low:
      "Kode pemulihan Anda hampir habis. Dapatkan kode baru agar Anda tidak kehilangan akses.",
    recovery_codes_used: "Digunakan",
    recovery_codes_unavailable:
      "Kode Anda tidak tersimpan di perangkat ini. Dapatkan kode baru untuk melihatnya.",
    recovery_method_active: "Aktif",
    recovery_method_not_set: "Belum disiapkan",
    recovery_codes_saved_confirm:
      "Simpan kode baru sebelum menutup. Kode hanya ditampilkan sekali.",
    recovery_codes_saved_checkbox:
      "Saya sudah menyimpan kode pemulihan di tempat yang aman.",
    recovery_codes_archived_pending:
      "Kode pemulihan Anda tidak dapat disimpan karena kunci lama di akun Anda berubah saat penyimpanan. Coba lagi.",
    recovery_codes_archived_rate_limited:
      "Akun Anda telah mencapai batas percobaan kode pemulihan. Tunggu 30 menit, lalu coba lagi.",
    recovery_codes_archived_kept:
      "Kode pemulihan Anda saat ini tidak dapat membuka beberapa kunci lama di akun Anda. Agar tetap dapat mengakses email lama, pulihkan kunci tersebut dengan kode yang Anda simpan sebelumnya, lalu buat kode baru.",
    recovery_codes_save_failed:
      "Kode pemulihan Anda tidak dapat disimpan ke server. Coba lagi.",
    recovery_codes_required_save_desc:
      "Simpan kode baru ini di tempat yang aman. Kode ini belum berfungsi sampai Anda mengonfirmasi kata sandi di langkah berikutnya. Sampai saat itu, kode Anda saat ini tetap berfungsi.",
    recovery_codes_required_verify_desc:
      "Untuk mulai menggunakan kode baru, masukkan kata sandi Anda. Setelah itu, kode sebelumnya tidak lagi berfungsi.",
    recovery_codes_required_action: "Ganti kode",
    recovery_codes_required_done: "Kode pemulihan baru Anda sudah aktif.",
    recovery_codes_already_replaced:
      "Kode pemulihan Anda sudah diganti di perangkat lain.",
    legacy_phrase_row: "Frasa pemulihan (lama)",
    legacy_phrase_row_desc:
      "Frasa pemulihan yang sudah ada tetap berlaku. Selanjutnya, kode pemulihan akan menggantikannya.",
    recovery_email_row_moved_hint:
      "Pengaturan email pemulihan dipindahkan ke Keamanan > Pemulihan akun",
    phrase_wrap_save_failed:
      "Frasa pemulihan Anda tidak dapat disimpan ke server. Coba lagi.",
    general: "Umum",
    account: "Akun",
    appearance: "Tampilan",
    security: "Keamanan",
    trusted_devices: "Perangkat tepercaya",
    trusted_devices_description:
      "Aplikasi desktop dan seluler yang telah Anda pasangkan dengan akun. Mencabut akses perangkat akan mengeluarkannya dan menghapus kunci brankas lokalnya.",
    trusted_devices_empty: "Belum ada perangkat yang dipasangkan.",
    trusted_devices_revoke: "Cabut akses",
    trusted_devices_never: "Tidak pernah",
    trusted_devices_created: "Dipasangkan",
    trusted_devices_last_seen: "Terakhir terlihat",
    trusted_devices_revoke_confirm: "Cabut akses {{ name }}?",
    trusted_devices_revoke_all: "Cabut semua akses",
    trusted_devices_revoke_all_confirm: "Cabut akses semua perangkat?",
    trusted_devices_revoked_all_toast: "Akses semua perangkat dicabut",
    bridge: "Bridge",
    bridge_app_name: "Aster Bridge",
    bridge_description:
      "Hubungkan Aster ke klien email IMAP atau SMTP mana pun",
    bridge_download_windows: "Unduh untuk Windows",
    bridge_download_msi: "MSI",
    bridge_windows_name: "Windows",
    bridge_windows_desc:
      "Unduh pemasang dan jalankan Aster Bridge di komputer Windows Anda.",
    bridge_linux_name: "Linux",
    bridge_linux_desc:
      "Paket AppImage, .deb, dan .rpm tersedia untuk semua distribusi utama.",
    bridge_linux_cta: "Unduh AppImage",
    bridge_linux_deb_link: ".deb",
    bridge_linux_rpm_link: ".rpm",
    bridge_linux_pacman_link: "Arch Linux",
    bridge_linux_appimage_arm64_link: "AppImage",
    bridge_linux_deb_arm64_link: ".deb",
    bridge_linux_rpm_arm64_link: ".rpm",
    bridge_other_formats: "Format lainnya",
    bridge_arch_x64: "x86-64",
    bridge_arch_arm64: "ARM64",
    bridge_format_msi_desc: "Untuk instalasi terkelola dengan Group Policy",
    bridge_format_appimage_desc: "Berjalan di sebagian besar distribusi",
    bridge_format_deb_desc: "Debian, Ubuntu, dan turunannya",
    bridge_format_rpm_desc: "Fedora, RHEL, dan openSUSE",
    bridge_format_pacman_desc: "Arch Linux dan turunannya",
    bridge_download_started: "Unduhan dimulai",
    bridge_download_failed: "Unduhan tidak dimulai. Coba lagi.",
    bridge_support_help_desc:
      "Panduan penyiapan dan jawaban atas pertanyaan umum",
    bridge_support_discord_desc:
      "Tanyakan kepada tim dan pengguna Aster lainnya",
    bridge_support_reddit_desc: "Ikuti pengumuman dan bergabung dalam diskusi",
    bridge_support_github_desc: "Baca kode sumber dan laporkan masalah",
    bridge_all_platforms: "Semua platform",
    bridge_upgrade_headline:
      "Gunakan klien email favorit Anda dengan {{ plan }}",
    bridge_upgrade_benefit_clients:
      "Juga hampir semua aplikasi email lainnya. Jika mendukung IMAP dan SMTP, aplikasi itu berfungsi dengan Aster Bridge.",
    bridge_upgrade_benefit_local:
      "Berjalan secara lokal, sehingga email Anda tetap terenkripsi",
    bridge_upgrade_benefit_platforms:
      "Tersedia untuk Windows, macOS, dan Linux",
    bridge_upgrade_benefit_cli: "Menyertakan versi baris perintah untuk server",
    bridge_cli_install_hint_windows:
      "Unduh arsip, ekstrak, lalu tambahkan foldernya ke PATH.",
    bridge_cli_name: "Baris perintah",
    bridge_cli_desc:
      "Jalankan aster-bridge tanpa jendela, di server atau melalui SSH.",
    bridge_cli_download_windows: "Unduh arsip Windows",
    bridge_cli_download_macos: "Unduh arsip macOS",
    bridge_cli_download_linux: "Unduh arsip Linux",
    bridge_cli_install_hint:
      "Unduh arsip untuk platform Anda, ekstrak, lalu pindahkan file binernya ke PATH.",
    bridge_cli_copy_command: "Salin perintah instalasi",
    bridge_cli_shell_powershell: "PowerShell",
    bridge_cli_shell_terminal: "Terminal",
    bridge_upgrade_summary:
      "Aster Bridge termasuk dalam paket Star dan semua paket di atasnya.",
    bridge_cli_docs_link: "Baca panduan baris perintah",
    bridge_cli_windows_link: "Windows",
    bridge_cli_macos_link: "macOS",
    bridge_cli_linux_link: "Linux (x86-64)",
    bridge_cli_linux_arm64_link: "Linux (ARM64)",
    bridge_macos_name: "macOS",
    bridge_macos_desc:
      "Unduh DMG universal untuk Mac dengan Apple Silicon maupun Intel.",
    bridge_macos_cta: "Unduh untuk macOS",
    bridge_coming_soon: "Segera hadir",
    bridge_info_link: "Pelajari selengkapnya",
    bridge_popover_description:
      "Aplikasi ringan yang berjalan di komputer Anda. Aplikasi ini mendekripsi email secara lokal dan menyediakannya melalui IMAP dan SMTP standar, sehingga klien email apa pun dapat terhubung.",
    desktop_bridge_title: "Klien email desktop",
    desktop_bridge_description_short: "Unduh Aster Bridge untuk komputer Anda.",
    desktop_bridge_description:
      "Gunakan Aster dengan Thunderbird, Apple Mail, Outlook, atau klien IMAP/JMAP mana pun. Aster Bridge berjalan di komputer Anda, mendekripsi email di sana, lalu meneruskannya ke klien email.",
    desktop_bridge_set_up: "Siapkan {{ client }}",
    desktop_bridge_install_hint:
      "Aster Bridge harus sudah terpasang dan berjalan. Unduh dari Pengaturan > Bridge.",
    desktop_bridge_not_opened:
      "Aster Bridge tidak terbuka. Pastikan aplikasi sudah terpasang dan berjalan, atau unduh dari Pengaturan > Bridge.",
    desktop_bridge_opening: "Membuka Aster Bridge...",
    desktop_bridge_upgrade_title: "Gunakan klien email pilihan Anda",
    desktop_bridge_upgrade_description:
      "Hubungkan Apple Mail, Thunderbird, atau Outlook ke Aster dengan Aster Bridge. Tersedia mulai paket Star.",
    desktop_bridge_upgrade_cta: "Tingkatkan ke Star",
    bridge_installations: "Instalasi yang terhubung",
    bridge_installations_description:
      "Setiap entri adalah aplikasi Bridge yang dipasangkan ke akun Anda. Mencabutnya akan memutus semua klien email yang menggunakan instalasi tersebut.",
    bridge_installations_empty: "Belum ada instalasi Bridge yang terhubung.",
    bridge_revoke_title: "Cabut instalasi?",
    bridge_revoke_message:
      "Tindakan ini akan memutus {{ name }} dan semua klien email yang menggunakannya. Anda dapat menghubungkannya kembali dengan memasangkan Bridge lagi.",
    bridge_revoke_all_message:
      "Tindakan ini akan memutus semua instalasi Bridge dan klien email yang menggunakannya.",
    bridge_active_now: "Aktif sekarang",
    bridge_support_title: "Perlu bantuan?",
    bridge_support_description:
      "Dapatkan bantuan untuk menyiapkan Aster Bridge dengan klien email Anda.",
    bridge_support_help: "Pusat bantuan",
    bridge_support_discord: "Komunitas Discord",
    bridge_support_x: "Ikuti di X",
    bridge_support_github: "GitHub",
    bridge_support_reddit: "Reddit",
    smtp_tokens: "SMTP, IMAP, POP3 & JMAP",
    smtp_tokens_description:
      "Hubungkan klien email atau aplikasi apa pun. Gunakan aplikasi Aster Bridge di atas untuk akses IMAP, POP3, SMTP, dan JMAP penuh (email didekripsi di perangkat Anda), atau buat kredensial SMTP khusus pengiriman di bawah untuk aplikasi dan skrip yang hanya perlu mengirim dari alamat domain khusus yang sudah terverifikasi.",
    smtp_tokens_popover_description:
      "Token SMTP adalah kata sandi khusus pengiriman yang terikat ke salah satu alamat domain khusus Anda yang sudah terverifikasi. Gunakan untuk mengirim email dari sistem otomatis, skrip, atau layanan pihak ketiga melalui SMTP standar.",
    smtp_tokens_empty: "Belum ada token SMTP.",
    smtp_tokens_upgrade_title: "Kirim dari aplikasi Anda sendiri",
    smtp_tokens_upgrade_description:
      "Buat kredensial SMTP khusus pengiriman untuk domain khusus yang sudah terverifikasi. Tersedia mulai paket Star.",
    smtp_tokens_upgrade_cta: "Tingkatkan ke Star",
    smtp_tokens_no_domain_title:
      "Tambahkan domain khusus terverifikasi terlebih dahulu",
    smtp_tokens_no_domain_description:
      "Token SMTP hanya dapat dikaitkan dengan alamat pada domain khusus yang sudah terverifikasi. Tambahkan dan verifikasi domain khusus untuk memulai.",
    smtp_tokens_add_domain_cta: "Tambahkan domain khusus",
    smtp_token_generate: "Buat token",
    smtp_token_create_title: "Buat token SMTP",
    smtp_token_create_description:
      "Beri nama token ini dan pilih alamat terverifikasi yang boleh digunakan untuk mengirim email.",
    smtp_token_name_label: "Nama",
    smtp_token_name_placeholder: "misalnya, Pengirim buletin",
    smtp_token_address_label: "Kirim dari",
    smtp_token_address_hint:
      "Email yang dikirim dengan token ini akan terlihat berasal dari alamat tersebut.",
    smtp_token_create_failed: "Token tidak dapat dibuat. Coba lagi.",
    smtp_token_error_forbidden:
      "Token untuk alamat ini tidak dapat dibuat. Pastikan paket Anda mencakup token SMTP, batas jumlah token Anda belum tercapai, alamat ini aktif, dan domainnya telah diverifikasi.",
    smtp_token_error_plan_required:
      "Token SMTP memerlukan paket berbayar. Untuk membuat token, tingkatkan paket Anda.",
    smtp_token_error_limit_reached:
      "Batas jumlah token Anda sudah tercapai. Untuk membuat token lain, cabut token yang tidak lagi Anda gunakan.",
    smtp_token_error_unavailable:
      "Token SMTP tidak tersedia untuk akun ini. Jika Anda memerlukan bantuan, hubungi dukungan.",
    smtp_token_error_address_disabled:
      "Alamat ini dinonaktifkan. Untuk membuat token bagi alamat ini, aktifkan alamatnya terlebih dahulu.",
    smtp_token_error_address_unverified:
      "Alamat ini tidak dapat digunakan untuk token SMTP. Pastikan alamat ini termasuk dalam domain kustom yang aktif dan terverifikasi.",
    smtp_token_error_conflict:
      "Sudah ada token aktif untuk alamat ini. Cabut token tersebut terlebih dahulu untuk membuat yang baru.",
    smtp_token_ready_title: "Token dibuat",
    smtp_token_ready_description:
      "Salin pengaturan ini ke klien email atau aplikasi Anda sekarang. Kata sandi hanya ditampilkan sekali dan tidak dapat diambil kembali nanti.",
    smtp_token_host: "Host",
    smtp_token_port: "Port",
    smtp_token_security: "Keamanan",
    smtp_token_username: "Nama pengguna",
    smtp_token_password: "Kata sandi",
    smtp_token_copy_all: "Salin semua",
    smtp_token_last_used: "Terakhir digunakan",
    smtp_token_never_used: "Belum pernah",
    smtp_token_details_title: "Detail penyiapan",
    smtp_token_details_description:
      "Gunakan pengaturan ini untuk menghubungkan klien email atau aplikasi Anda.",
    smtp_token_password_hidden: "Disembunyikan",
    smtp_token_password_hidden_note:
      "Kata sandi hanya ditampilkan sekali saat token dibuat dan tidak dapat ditampilkan lagi. Jika Anda tidak menyimpannya, cabut token ini lalu buat token baru.",
    smtp_token_rename_title: "Ubah nama token",
    smtp_token_rename_description:
      "Mengubah nama tidak akan mengubah kata sandi atau pengaturan di aplikasi Anda.",
    smtp_token_renamed_toast: "Nama token diperbarui",
    smtp_token_rename_failed: "Nama token tidak dapat diubah. Coba lagi.",
    smtp_token_rename_unavailable:
      "Fitur ubah nama belum tersedia. Coba lagi nanti.",
    smtp_token_rename_invalid: "Masukkan nama dengan maksimal 64 karakter.",
    smtp_token_revoke_title: "Cabut token?",
    smtp_token_revoke_message:
      "Tindakan ini akan mencabut {{ name }} secara permanen. Aplikasi mana pun yang menggunakannya tidak akan dapat mengirim email lagi.",
    smtp_token_revoked_toast: "Token SMTP dicabut",
    smtp_token_revoke_failed_toast:
      "Token SMTP tidak dapat dicabut. Coba lagi.",
    smtp_token_not_e2e_title:
      "Pesan yang dikirim dengan token SMTP tidak dienkripsi ujung ke ujung",
    smtp_token_not_e2e_body:
      "Email yang dikirim melalui token SMTP dilindungi TLS saat dikirim dan disimpan di server kami dengan enkripsi tanpa akses penyedia, tetapi tidak dienkripsi ujung ke ujung. Aster tidak dapat menerapkan enkripsi ujung ke ujung pada email yang berasal dari luar aplikasi Aster. Gunakan token SMTP hanya untuk email otomatis atau transaksional yang tidak memerlukan enkripsi ujung ke ujung.",
    security_description: "Preferensi privasi dan keamanan",
    notifications: "Notifikasi",
    notifications_denied_help:
      "Notifikasi diblokir oleh browser Anda. Aktifkan notifikasi di pengaturan situs browser untuk menggunakannya.",
    preferences: "Preferensi",
    compose: "Penulisan email",
    templates: "Templat",
    feedback: "Masukan",
    feedback_description: "Beri tahu kami cara meningkatkan Aster",
    language: "Bahasa",
    language_description: "Pilih bahasa yang Anda inginkan",
    theme: "Tema",
    theme_description: "Pilih skema warna yang Anda inginkan",
    theme_light: "Terang",
    theme_dark: "Gelap",
    theme_system: "Sistem",
    theme_sync_across_devices: "Sinkronkan tema antarperangkat",
    theme_sync_across_devices_description:
      "Nonaktifkan opsi ini untuk menggunakan tema yang berbeda di perangkat ini.",
    hide_scrollbars: "Sembunyikan bilah gulir",
    hide_scrollbars_description:
      "Sembunyikan bilah gulir di semua perangkat Anda. Anda tetap dapat menggulir daftar dan pesan.",
    color_theme: "Tema warna",
    color_theme_description: "Pilih palet warna bawaan untuk aplikasi",
    color_theme_default: "Bawaan",
    color_theme_purple: "Ungu",
    color_theme_green: "Hijau",
    color_theme_rose: "Mawar",
    color_theme_orange: "Oranye",
    color_theme_teal: "Toska",
    color_theme_indigo: "Nila",
    color_theme_amber: "Kuning sawo",
    color_theme_cyan: "Sian",
    color_theme_slate: "Abu-abu batu",
    color_theme_aster_blue: "Biru Aster",
    color_theme_lime: "Hijau limau",
    color_theme_fuchsia: "Fuchsia",
    color_theme_emerald: "Zamrud",
    color_theme_pink: "Merah muda",
    color_theme_black: "Hitam",
    custom_theme_title: "Tema khusus",
    custom_theme_description:
      "Buat palet warna sendiri yang disimpan di perangkat Anda",
    custom_theme_colors_title: "Warna tema",
    custom_theme_color_label: "Warna dasar",
    language_format_title: "Bahasa dan format",
    custom_theme_active: "Sedang diterapkan",
    custom_theme_inactive: "Pilih warna untuk menerapkan tema khusus Anda",
    custom_theme_role_accent: "Aksen",
    custom_theme_role_accent_hover: "Aksen (saat diarahkan)",
    custom_theme_role_background: "Latar belakang",
    custom_theme_role_background_secondary: "Latar belakang (sekunder)",
    custom_theme_role_sidebar: "Bilah samping",
    custom_theme_role_text: "Teks",
    custom_theme_role_text_secondary: "Teks (sekunder)",
    custom_theme_role_border: "Batas",
    custom_theme_reset_role: "Atur ulang ke otomatis",
    custom_theme_reset_all: "Atur ulang semua ke otomatis",
    font_choice_title: "Font",
    font_choice_description: "Pilih font yang digunakan di seluruh aplikasi",
    font_option_default: "Default Aster",
    font_option_system: "Antarmuka sistem",
    writing_font_title: "Font penulisan",
    writing_font_description:
      "Font yang Anda lihat saat menulis email. Tampilan bagi penerima tidak berubah.",
    email_font_choice_title: "Font email",
    email_font_choice_description: "Font yang digunakan saat membaca email",
    email_font_option_match_app: "Samakan dengan font aplikasi",
    email_address: "Alamat email",
    email_address_description: "Alamat email utama Anda",
    badges_title: "Lencana",
    badges_description: "Tampilkan lencana yang telah Anda peroleh.",
    badges_description_full:
      "Lencana yang diperoleh di akun Anda ditampilkan pada profil dan, jika dipilih, di email.",
    display_name: "Nama tampilan",
    display_name_description: "Nama yang dilihat penerima",
    signature: "Tanda tangan",
    signature_description: "Pengaturan tanda tangan email",
    signature_disabled: "Nonaktif",
    signature_enabled: "Aktif",
    signature_custom: "Khusus",
    custom_signature: "Tanda tangan khusus",
    time_zone: "Zona waktu",
    time_zone_description:
      "Zona waktu yang digunakan untuk menampilkan waktu email di semua perangkat Anda",
    time_zone_auto: "Otomatis (zona waktu perangkat)",
    time_zone_search_placeholder: "Cari kota atau wilayah",
    time_zone_no_results: "Tidak ada zona waktu yang cocok",
    time_zone_show_all: "Tampilkan semua zona waktu",

    date_format: "Format tanggal",
    date_format_description: "Cara tanggal ditampilkan",
    calendar_invitations: "Undangan kalender",
    calendar_invitations_description:
      "Pilih kapan undangan ditambahkan ke kalender Anda",
    calendar_invitations_when_responding: "Saat Anda merespons",
    calendar_invitations_on_open: "Saat Anda membuka undangan",
    week_starts_on: "Hari pertama dalam minggu",
    week_starts_on_description:
      "Pilih hari yang mengawali minggu pada pemilih tanggal dan Aster Calendar",
    density: "Kerapatan",
    density_description: "Atur jarak antaritem",
    density_comfortable: "Nyaman",
    density_compact: "Ringkas",
    auto_save_drafts: "Simpan draf otomatis",
    auto_save_drafts_description:
      "Simpan draf secara otomatis saat Anda menulis email",
    desktop_notifications: "Notifikasi desktop",
    desktop_notifications_description: "Terima notifikasi untuk email baru",
    email_notifications: "Notifikasi email",
    email_notifications_description: "Terima ringkasan melalui email",
    sound: "Suara",
    sound_description: "Putar suara saat email baru masuk",
    two_factor_auth: "Autentikasi dua faktor",
    two_factor_auth_description: "Tambahkan lapisan keamanan ekstra",
    security_keys: "Kunci keamanan",
    security_keys_description:
      "Gunakan kunci keamanan perangkat keras atau passkey untuk masuk",
    add_security_key: "Tambahkan kunci keamanan",
    no_security_keys: "Belum ada kunci keamanan yang terdaftar",
    security_keys_desktop_note:
      "Kunci keamanan dapat ditambahkan melalui aplikasi web Aster di app.astermail.org. Anda tetap dapat melihat dan menghapus kunci yang sudah ada di sini.",
    passkeys_desktop_note:
      "Passkey dapat ditambahkan melalui aplikasi web Aster di app.astermail.org. Anda tetap dapat melihat dan menghapus passkey yang sudah ada di sini.",
    passkeys_open_in_browser: "Buka di browser",
    security_key_registered: "Kunci keamanan terdaftar",
    security_key_removed: "Kunci keamanan dihapus",
    name_your_key: "Beri nama kunci keamanan",
    key_name_placeholder: "misalnya, YubiKey 5, Touch ID MacBook",
    registered: "Terdaftar",
    last_used: "Terakhir digunakan",
    never_used: "Belum pernah digunakan",
    remove_key: "Hapus kunci",
    confirm_remove_key: "Hapus kunci keamanan ini?",
    app_lock_pin: "Kunci aplikasi dengan PIN",
    app_lock_pin_description:
      "Minta PIN sebelum Aster Mail ditampilkan di browser ini. Fitur ini menyembunyikan email dari orang lain yang menggunakan perangkat ini, tetapi tidak mengenkripsi data yang tersimpan di sini.",
    app_lock_choose_digits: "Pilih panjang PIN",
    app_lock_digits_4: "4 digit",
    app_lock_digits_6: "6 digit",
    app_lock_digits_8: "8 digit",
    app_lock_set_pin: "Atur PIN",
    app_lock_confirm_pin: "Konfirmasi PIN",
    app_lock_pin_mismatch: "PIN tidak cocok. Coba lagi.",
    app_lock_enabled_toast: "Kunci aplikasi diaktifkan",
    app_lock_disabled_toast: "Kunci aplikasi dinonaktifkan",
    app_lock_change_pin: "Ubah PIN",
    app_lock_enter_to_disable:
      "Masukkan PIN untuk menonaktifkan kunci aplikasi",
    app_lock_enter_to_change: "Masukkan PIN saat ini untuk melanjutkan",
    app_lock_wrong_pin: "PIN salah",
    app_lock_attempts_remaining: "Tersisa {{count}} percobaan",
    app_lock_locked_out_for:
      "Terlalu banyak percobaan. Coba lagi dalam {{s}} dtk.",
    app_lock_choose_mode: "Pilih jenis kunci",
    app_lock_mode_numeric: "PIN angka",
    app_lock_mode_numeric_desc: "Gunakan kode angka",
    app_lock_mode_text: "Frasa sandi teks",
    app_lock_mode_text_desc: "Gunakan frasa sandi khusus",
    app_lock_set_passphrase: "Atur frasa sandi",
    app_lock_confirm_passphrase: "Konfirmasi frasa sandi",
    app_lock_text_placeholder: "Masukkan frasa sandi",
    app_lock_passphrase_mismatch: "Frasa sandi tidak cocok. Coba lagi.",
    app_lock_passphrase_too_short:
      "Frasa sandi harus terdiri dari setidaknya 4 karakter",
    duress_pin: "PIN darurat",
    duress_pin_description:
      "PIN tersembunyi yang menghapus data lokal alih-alih membuka kunci aplikasi",
    duress_pin_setup: "Siapkan",
    duress_pin_change: "Ubah PIN darurat",
    duress_pin_remove: "Hapus",
    duress_pin_verify_identity: "Verifikasi identitas Anda",
    duress_pin_verify_identity_desc:
      "Masukkan kata sandi akun untuk menyiapkan PIN darurat.",
    duress_pin_verify_identity_totp_desc:
      "Masukkan kata sandi akun dan kode 2FA.",
    duress_pin_password_label: "Kata sandi akun",
    duress_pin_totp_label: "Kode 2FA",
    duress_pin_set: "Atur PIN darurat",
    duress_pin_confirm: "Konfirmasi PIN darurat",
    duress_pin_enabled_toast: "PIN darurat diatur",
    duress_pin_disabled_toast: "PIN darurat dihapus",
    duress_pin_cleared_length_change:
      "PIN darurat dihapus karena format kunci berubah. Siapkan kembali PIN tersebut.",
    duress_pin_changed_toast: "PIN darurat diperbarui",
    duress_pin_matches_regular:
      "PIN darurat tidak boleh sama dengan PIN biasa Anda",
    duress_pin_enter_to_remove: "Masukkan PIN darurat untuk menghapusnya",
    duress_pin_invalid_credentials: "Kata sandi atau kode 2FA salah",
    duress_pin_how_it_works: "Cara kerja PIN darurat",
    duress_pin_how_it_works_body:
      "Jika Anda memasukkan PIN ini di layar kunci, Aster Mail akan segera menghapus semua data yang tersimpan secara lokal di perangkat ini dan mengeluarkan Anda. Akun Anda tidak dihapus. Email dan data terenkripsi tetap tersimpan di server Aster, dan dapat dipulihkan dengan masuk kembali.",
    duress_pin_confirm_setup: "Siapkan PIN darurat",
    vanguard_title: "Aster Vanguard",
    vanguard_description:
      "Perlindungan lanjutan untuk jurnalis, aktivis, dan akun berisiko tinggi.",
    vanguard_info:
      "Aster Vanguard menambahkan perlindungan ekstra bagi jurnalis, aktivis, pengacara, dan siapa pun yang menghadapi risiko lebih tinggi. Fitur ini mencakup kunci aplikasi dengan PIN dan Mode Lockdown.",
    vanguard_active: "Vanguard aktif",
    vanguard_learn_more: "Pelajari selengkapnya",
    vanguard_enable: "Aktifkan Vanguard",
    vanguard_disable: "Nonaktifkan Vanguard",
    vanguard_requires_nova: "Nova+",
    vanguard_upgrade_cta: "Tingkatkan ke Nova+",
    vanguard_what_you_get: "Fitur yang Anda dapatkan:",
    vanguard_feature_app_lock: "Kunci aplikasi dengan PIN",
    vanguard_feature_app_lock_desc:
      "Kunci aplikasi dengan PIN saat Anda meninggalkan perangkat.",
    vanguard_feature_enhanced_monitoring:
      "Pemantauan keamanan yang ditingkatkan",
    vanguard_feature_enhanced_monitoring_desc:
      "Perlindungan tambahan untuk akun Anda",
    vanguard_confirm_disable_title: "Nonaktifkan Aster Vanguard?",
    vanguard_confirm_disable_desc:
      "Kunci aplikasi dengan PIN akan dihapus dan perlindungan Vanguard lainnya dinonaktifkan. Anda dapat mengaktifkan Vanguard kembali kapan saja.",
    vanguard_enabled_toast: "Aster Vanguard diaktifkan",
    vanguard_disabled_toast: "Aster Vanguard dinonaktifkan",
    lockdown_title: "Mode Lockdown",
    lockdown_description:
      "Blokir konten eksternal, sembunyikan pratinjau notifikasi, jeda sinkronisasi waktu nyata, dan cegah tautan dibuka. Anda tetap dapat menyalin tautan.",
    lockdown_active: "Lockdown aktif",
    lockdown_enable: "Aktifkan Mode Lockdown",
    lockdown_disable: "Nonaktifkan Mode Lockdown",
    lockdown_enabled_toast: "Mode Lockdown diaktifkan",
    lockdown_disabled_toast: "Mode Lockdown dinonaktifkan",
    lockdown_confirm_disable_title: "Nonaktifkan Mode Lockdown?",
    lockdown_confirm_disable_desc:
      "Konten eksternal, tautan, dan pratinjau notifikasi akan berfungsi kembali. Anda dapat mengaktifkan Mode Lockdown lagi kapan saja.",
    lockdown_notification_generic: "Pesan baru",
    lockdown_content_blocked_note: "Mode Lockdown aktif",
    lockdown_link_warning_title: "Membuka tautan eksternal",
    lockdown_link_warning_body:
      "Tindakan ini akan mengungkap alamat IP Anda kepada:",
    lockdown_info:
      "Mode Lockdown mencegah email yang Anda baca menghubungi server lain. Gambar, font, dan gaya eksternal tidak dimuat; notifikasi tidak menampilkan isi pesan; dan sinkronisasi waktu nyata dijeda. Tautan tidak dapat dibuka, tetapi tetap dapat disalin.",
    lockdown_badge: "Lockdown",
    lockdown_must_disable_first:
      "Untuk menonaktifkan Vanguard, nonaktifkan Mode Lockdown terlebih dahulu.",
    encryption_keys: "Kunci enkripsi",
    encryption_keys_description:
      "Kunci enkripsi Anda disimpan dengan aman di memori",
    no_encryption_key: "Tidak ada kunci enkripsi",
    encryption_key_load_failed:
      "Kunci enkripsi tidak dapat dimuat. Periksa koneksi, lalu coba lagi.",
    no_encryption_key_description:
      "Kunci enkripsi Anda akan dibuat secara otomatis",
    end_to_end_encryption: "Enkripsi ujung ke ujung",
    always_on: "Selalu aktif",
    your_encryption_key: "Kunci OpenPGP",
    key_fingerprint: "Kode verifikasi",
    external_key_title: "Kunci OpenPGP milik Anda",
    external_key_description:
      "Impor kunci yang sudah Anda gunakan di aplikasi lain. Aster Mail menggunakannya untuk membaca email yang dienkripsi dengan kunci tersebut. Jika Anda menerbitkannya, orang di luar Aster dapat menemukannya.",
    external_key_none: "Anda belum mengimpor kunci.",
    external_key_import: "Impor kunci",
    external_key_import_title: "Impor kunci OpenPGP Anda",
    external_key_import_description:
      "Pilih file yang berisi kunci privat Anda. Aster Mail mengenkripsi kunci tersebut dengan kunci akun sebelum file meninggalkan perangkat ini.",
    external_key_file_label: "File kunci",
    external_key_choose_file: "Pilih file",
    external_key_passphrase_label: "Frasa sandi kunci",
    external_key_passphrase_hint:
      "Jika kunci Anda memiliki frasa sandi, masukkan di sini. Aster Mail tidak menyimpannya.",
    external_key_check: "Lanjutkan",
    external_key_review_title: "Periksa kunci Anda",
    external_key_review_description:
      "Periksa detail berikut sebelum mengimpor kunci.",
    external_key_algorithm: "Algoritma",
    external_key_expiry: "Kedaluwarsa",
    external_key_never_expires: "Tidak pernah kedaluwarsa",
    external_key_expires_on: "Kedaluwarsa {{date}}",
    external_key_expires_soon:
      "Kunci ini kedaluwarsa pada {{date}}. Agar tetap dapat menerima email terenkripsi, perpanjang masa berlakunya di aplikasi tempat Anda membuat kunci, lalu ganti kunci di sini.",
    external_key_expires_soon_short: "Segera kedaluwarsa",
    external_key_warning_rsa_2048:
      "Kunci ini menggunakan RSA 2048-bit, di bawah rekomendasi saat ini. Sebaiknya buat kunci yang lebih kuat.",
    external_key_changes_title:
      "Aster Mail akan membuat perubahan berikut pada kunci:",
    external_key_change_preferences:
      "Memperbarui preferensi algoritma agar pengirim menggunakan enkripsi yang kuat.",
    external_key_change_user_id: "Menambahkan {{address}} ke kunci.",
    external_key_change_attributes:
      "Menghapus foto yang dilampirkan pada kunci.",
    external_key_change_certifications:
      "Menghapus tanda tangan dari orang lain.",
    external_key_change_user_ids_removed:
      "Menghapus identitas yang kedaluwarsa atau dicabut.",
    external_key_change_subkeys_removed: "Menghapus subkunci yang tidak valid.",
    external_key_replace_warning:
      "Mengganti kunci akan menghapus kunci saat ini. Email yang dienkripsi dengan kunci lama tidak dapat dibaca lagi di perangkat mana pun.",
    external_key_imported: "Kunci diimpor",
    external_key_your_key: "Kunci yang diimpor",
    external_key_published: "Diterbitkan",
    external_key_not_published: "Tidak diterbitkan",
    external_key_publish_label: "Terbitkan untuk pengirim eksternal",
    external_key_publish_description:
      "Orang di luar Aster yang mencari {{address}} akan menemukan kunci ini dan menggunakannya untuk mengenkripsi email kepada Anda.",
    external_key_stop_publishing: "Hentikan penerbitan",
    external_key_published_toast: "Kunci diterbitkan",
    external_key_unpublished_toast: "Kunci tidak lagi diterbitkan",
    external_key_replace: "Ganti kunci",
    external_key_delete: "Hapus kunci",
    external_key_delete_title: "Hapus kunci yang diimpor?",
    external_key_delete_message:
      "Email yang dienkripsi oleh pengirim eksternal dengan kunci ini tidak dapat dibaca lagi di perangkat mana pun. Tindakan ini tidak dapat dibatalkan.",
    external_key_deleted_toast: "Kunci dihapus",
    external_key_devices_not_ready:
      "Beberapa perangkat Anda belum dapat menggunakan kunci ini. Perbarui Aster Mail di perangkat tersebut, lalu coba lagi.",
    external_key_device_row: "{{platform}}, terakhir aktif {{date}}",
    external_key_needs_reimport:
      "Aster Mail tidak dapat membuka kunci yang Anda impor di perangkat ini. Untuk terus membaca email yang dienkripsi dengan kunci tersebut, impor kembali kuncinya.",
    external_key_needs_upgrade:
      "Untuk mengimpor kunci sendiri, ubah kata sandi terlebih dahulu. Perubahan ini akan meningkatkan format kunci akun ke format yang diperlukan fitur ini.",
    external_key_open_password_settings: "Buka pengaturan kata sandi",
    external_key_export_public: "Ekspor kunci publik",
    external_key_device_android: "Android",
    external_key_device_ios: "iOS",
    external_key_device_desktop: "Aplikasi desktop",
    external_key_device_web: "Web",
    external_key_device_bridge: "Aster Bridge",
    external_key_device_other: "Perangkat lain",
    external_key_uid_mismatch:
      "Kunci ini tidak menyertakan {{address}}, sehingga tidak diterbitkan. Untuk menerbitkannya, tambahkan ID pengguna dengan alamat ini di aplikasi tempat Anda membuat kunci, lalu impor kembali kuncinya.",
    external_key_error_unreadable:
      "Aster Mail tidak dapat membaca file ini. Pilih file yang berisi kunci privat OpenPGP.",
    external_key_error_read_file:
      "Aster Mail tidak dapat membuka file ini. Coba lagi.",
    external_key_error_not_private:
      "File ini berisi kunci publik. Pilih file yang berisi kunci privat Anda.",
    external_key_error_unsupported_version:
      "Aster Mail tidak mendukung versi kunci ini. Gunakan kunci versi 4.",
    external_key_error_unsupported_algorithm:
      "Aster Mail mendukung kunci RSA dan Curve25519. Kunci ini menggunakan algoritma lain.",
    external_key_error_weak_rsa:
      "Kunci RSA ini lebih pendek dari 2048 bit. Gunakan kunci yang lebih kuat.",
    external_key_error_stub_key:
      "Kunci ini tidak menyertakan seluruh bagian privatnya. Jika kunci disimpan di kartu pintar, ekspor salinan lengkap sebagai gantinya.",
    external_key_error_passphrase_required:
      "Kunci ini memiliki frasa sandi. Masukkan frasa sandi untuk melanjutkan.",
    external_key_error_wrong_passphrase: "Frasa sandi salah.",
    external_key_error_expired:
      "Kunci ini sudah kedaluwarsa. Perpanjang masa berlakunya di aplikasi tempat Anda membuat kunci, lalu impor kembali.",
    external_key_error_revoked:
      "Kunci ini telah dicabut, sehingga tidak dapat diimpor.",
    external_key_revocation_saved:
      "Pencabutan disimpan. Kunci Anda tidak lagi diterbitkan.",
    external_key_error_invalid_signature:
      "Kunci ini memiliki tanda tangan mandiri yang tidak valid.",
    external_key_error_weak_signature:
      "Kunci ini ditandatangani dengan algoritma hash yang lemah. Tanda tangani kembali menggunakan SHA-256 atau yang lebih kuat.",
    external_key_error_no_encryption_subkey:
      "Kunci ini tidak memiliki subkunci yang dapat mengenkripsi email.",
    external_key_error_fingerprint_changed:
      "Aster Mail tidak dapat menyiapkan kunci ini tanpa mengubah sidik jarinya. Coba gunakan kunci lain.",
    external_key_error_exists:
      "Anda sudah memiliki kunci yang diimpor. Untuk menggunakan kunci lain, ganti kunci yang ada.",

    external_key_error_generic: "Terjadi kesalahan. Coba lagi.",
    key_publish_step_up_title: "Konfirmasi kata sandi Anda",
    key_publish_step_up_renewal_description:
      "Kunci enkripsi Anda telah diperbarui. Untuk memublikasikan kunci baru agar orang lain dapat mengirimi Anda email terenkripsi, masukkan kata sandi Anda.",
    key_publish_step_up_external_description:
      "Untuk memublikasikan kunci Anda agar orang lain dapat menemukannya, masukkan kata sandi Anda.",
    key_publish_step_up_repair_description:
      "Untuk memperbarui kunci identitas akun Anda dan menyelesaikan penyegaran kunci, masukkan kata sandi Anda.",
    protection_change_step_up_description:
      "Untuk melakukan perubahan ini, konfirmasikan kata sandi Anda.",
    key_publish_step_up_confirm: "Publikasikan kunci",
    external_key_error_step_up:
      "Untuk memublikasikan kunci Anda, konfirmasi kata sandi Anda lalu coba lagi.",
    external_key_error_file_too_large:
      "File ini lebih besar dari 1 MB. Pilih file yang hanya berisi kunci Anda.",
    external_key_error_rsa_too_large:
      "Kunci RSA ini lebih panjang dari 4096 bit. Aster Mail mendukung kunci RSA hingga 4096 bit.",
    external_key_error_invalid_key_material:
      "Bagian privat kunci ini tidak cocok dengan bagian publiknya, sehingga file mungkin rusak. Ekspor salinan kunci yang baru, lalu coba lagi.",
    external_key_error_no_user_id:
      "Kunci ini tidak memiliki ID pengguna yang valid. Tambahkan ID pengguna di aplikasi tempat Anda membuat kunci, lalu impor kembali.",
    external_key_error_aster_key:
      "Ini adalah kunci yang dibuat Aster Mail untuk akun Anda. Impor kunci yang Anda buat di aplikasi lain.",
    external_key_error_bad_challenge:
      "Permintaan verifikasi sudah kedaluwarsa. Coba lagi.",
    external_key_error_bad_signature:
      "Aster Mail tidak dapat memverifikasi bahwa kunci ini milik Anda. Pastikan file kunci yang dipilih sudah benar, lalu coba lagi.",
    external_key_error_not_available:
      "Impor kunci sendiri tidak tersedia untuk akun Anda.",
    external_key_error_account_changed:
      "Anda beralih akun saat kunci sedang disimpan. Beralih kembali ke akun yang ingin Anda gunakan, lalu coba lagi.",
    external_key_error_key_changed:
      "Kunci yang Anda impor berubah di perangkat lain. Tutup jendela ini, lalu coba lagi.",
    external_key_error_stop_publishing:
      "Aster Mail tidak dapat menghentikan penerbitan kunci Anda. Coba lagi.",
    external_key_revocation_confirm_title: "Simpan kunci yang dicabut?",
    external_key_revocation_confirm_message:
      "File ini mencabut kunci yang Anda impor. Setelah disimpan, Aster Mail berhenti menerbitkan kunci tersebut, sehingga orang lain tidak dapat menggunakannya untuk mengenkripsi email baru kepada Anda. Email yang sudah diterima tetap dapat dibaca.",
    external_key_revocation_confirm: "Simpan pencabutan",
    external_key_loading: "Memuat pengaturan kunci Anda",
    external_key_expired_short: "Kedaluwarsa",
    info_fingerprint_title: "Apa arti kode ini?",
    info_fingerprint_description:
      "Kode singkat yang dibuat dari kunci enkripsi Anda. Jika seseorang yang Anda kirimi email membandingkannya dengan kode di pihak mereka dan hasilnya cocok, Anda berdua dapat memastikan bahwa pesan bersifat privat dan tidak dimanipulasi.",
    info_active_key_title: "Kunci aktif",
    info_active_key_description:
      "Aster memakai kunci ini untuk mengenkripsi dan menandatangani email Anda. Kunci sebelumnya tetap tersimpan, jadi Anda masih bisa membaca pesan lama.",
    copy_fingerprint: "Salin kode verifikasi",
    copy_public_key: "Salin kunci publik",
    view_public_key: "Lihat kunci publik",
    failed_download_codes: "Kode pemulihan tidak dapat diunduh. Coba lagi.",
    export_keys: "Ekspor kunci dan kode pemulihan",
    recovery_codes: "Kode pemulihan",
    changes_saved_automatically: "Perubahan disimpan secara otomatis",
    reset: "Atur ulang",
    behavior: "Perilaku",
    behavior_description: "Sesuaikan cara kerja aplikasi",
    developer: "Pengembang",
    developer_description: "Alat pengembangan dan informasi debug",
    updates: "Pembaruan",
    updates_description:
      "Periksa pembaruan aplikasi dan atur pembaruan otomatis",
    updates_check_now: "Periksa pembaruan",
    updates_checking: "Memeriksa pembaruan...",
    updates_up_to_date: "Anda menggunakan versi terbaru",
    updates_check_failed:
      "Pembaruan tidak dapat diperiksa. Coba lagi sebentar lagi.",
    updates_install_failed:
      "Pembaruan tidak dapat dipasang. Coba lagi atau unduh versi terbaru dari astermail.org/download.",
    updates_available: "Pembaruan tersedia: {{version}}",
    updates_current_version: "Versi saat ini: {{version}}",
    updates_install_and_restart: "Pasang dan mulai ulang",
    updates_installing: "Mengunduh pembaruan... {{percent}}%",
    updates_downloading: "Mengunduh pembaruan...",
    updates_last_checked: "Terakhir diperiksa {{when}}",
    updates_never_checked: "Belum pernah diperiksa",
    updates_auto_label: "Periksa pembaruan secara otomatis",
    updates_auto_description:
      "Aster Mail mencari versi baru dan memberi tahu Anda saat pembaruan siap dipasang.",
    updates_release_notes: "Catatan rilis",
    updates_banner_title: "Aster Mail {{version}} tersedia",
    updates_banner_action: "Pasang sekarang",
    updates_unsupported:
      "Pembaruan dikelola oleh sistem operasi atau browser Anda",
    updates_dismiss: "Nanti",
    updates_card_preparing: "Menyiapkan pembaruan",
    updates_card_preparing_detail: "Memulai unduhan",
    updates_card_downloading: "Mengunduh Aster Mail {{version}}",
    updates_card_size: "{{downloaded}} dari {{total}}",
    updates_card_installing: "Memasang pembaruan",
    updates_card_installing_detail:
      "Aster Mail akan dimulai ulang sebentar lagi.",
    updates_card_failed: "Pembaruan tidak dapat dipasang",
    updates_card_failed_detail: "Periksa koneksi, lalu coba lagi.",
    updates_card_available_detail:
      "Aster Mail akan dimulai ulang untuk menyelesaikan pemasangan.",
    updates_time_left_moment: "Hampir selesai",
    updates_time_left_seconds: "Sekitar {{seconds}} dtk lagi",
    updates_time_left_minutes: "Sekitar {{minutes}} mnt lagi",
    updates_try_again: "Coba lagi",
    updates_whats_new: "Apa yang baru",
    billing: "Tagihan",
    billing_description: "Kelola langganan dan metode pembayaran Anda",
    undo_send: "Urungkan pengiriman",
    undo_send_description:
      "Atur jeda sebelum email dikirim agar Anda dapat membatalkannya",
    blocked: "Diblokir",
    blocked_description: "Kelola pengirim yang diblokir",
    accessibility: "Aksesibilitas",
    encryption: "Enkripsi",
    aliases_and_domains: "Alias dan domain",
    ghost_aliases: "Alias samaran",
    snooze: "Tunda",
    mail_management: "Pengelolaan email",
    change_appearance: "Ubah tampilan Aster",
    encryption_banner_title: "Hanya Anda yang dapat membuka kunci privat",
    encryption_banner_subtitle:
      "Aster menyimpan email Anda dalam keadaan terenkripsi, sehingga kami tidak dapat membacanya. Email antar pengguna Aster juga dienkripsi di perangkat Anda sebelum dikirim.",
    encryption_banner_you: "Anda",
    encryption_banner_recipient: "Penerima",
    security_settings: "Pengaturan keamanan",
    login_alerts_sessions_title: "Peringatan masuk dan sesi",
    manage_security_description:
      "Kelola keamanan akun dan preferensi autentikasi Anda",
    session_timeout: "Batas waktu sesi",
    session_timeout_disabled: "Batas waktu sesi dinonaktifkan",
    timeout_duration: "Durasi batas waktu",
    timeout_logout_description:
      "Setelah periode tidak aktif ini, Anda akan keluar dan harus masuk kembali.",
    login_alerts: "Peringatan masuk",
    login_alerts_description:
      "Dapatkan notifikasi saat ada perangkat baru yang masuk ke akun Anda",
    recent_sign_ins: "Aktivitas masuk terbaru",
    no_sign_in_history: "Belum ada riwayat masuk",
    external_link_warnings: "Peringatan tautan eksternal",
    external_link_warning_enabled:
      "Tampilkan peringatan sebelum membuka tautan eksternal dalam email",
    external_link_warning_disabled: "Tautan terbuka langsung tanpa konfirmasi",
    ipfs_attachment_storage: "Penyimpanan lampiran IPFS",
    ipfs_enabled_description:
      "Lampiran disimpan di penyimpanan IPFS privat milik Aster",
    ipfs_disabled_description:
      "Simpan lampiran di penyimpanan IPFS privat milik Aster",
    storage_format_title: "Format penyimpanan",
    storage_format_description:
      "Pilih tempat penyimpanan file terenkripsi dan konten statis Anda.",
    storage_format_aster_server: "Server Aster",
    storage_format_decentralized_ipfs: "IPFS privat",
    storage_format_ipfs_confirm_title: "Beralih ke penyimpanan IPFS",
    storage_format_ipfs_confirm_description:
      "Apakah Anda yakin ingin beralih ke IPFS terenkripsi ujung ke ujung?",
    storage_format_ipfs_hint:
      "IPFS privat menyimpan file terenkripsi berdasarkan hash konten di server milik Aster sendiri. Layanan ini tidak terhubung ke jaringan IPFS publik, dan hanya kunci Anda yang dapat mendekripsi file.",
    forward_secrecy: "Kerahasiaan ke depan",
    forward_secrecy_disable_title: "Nonaktifkan kerahasiaan ke depan?",
    forward_secrecy_disable_message:
      "Pesan baru tidak lagi menggunakan kunci yang berotasi, sehingga kunci yang bocor di kemudian hari dapat membuka lebih banyak email Anda. Anda dapat mengaktifkannya kembali kapan saja.",
    login_alerts_disable_title: "Nonaktifkan peringatan masuk?",
    login_alerts_disable_message:
      "Anda tidak akan lagi menerima email saat perangkat baru masuk ke akun Anda.",
    turn_off_action: "Nonaktifkan",
    forward_secrecy_enabled_description: "Kunci berotasi setiap {{frequency}}",
    forward_secrecy_disabled_description:
      "Rotasikan kunci enkripsi secara otomatis untuk meningkatkan keamanan",
    forward_secrecy_setup_failed:
      "Fitur kerahasiaan ke depan tidak dapat diaktifkan. Periksa koneksi, lalu coba lagi.",
    current_key_status: "Status kunci saat ini",
    age: "Usia",
    fingerprint: "Sidik jari",
    pgp_key_checking: "Memeriksa kunci PGP...",
    pgp_key_found: "Kunci PGP ditemukan",
    pgp_key_not_found: "Tidak ada kunci PGP yang tersimpan",
    pgp_key_discovered_via: "Ditemukan melalui {source}",
    key_rotation_interval: "Interval rotasi kunci",
    key_history_limit: "Batas riwayat kunci",
    key_history_description:
      "Kunci lama disimpan untuk mendekripsi email terdahulu. Pilih tanpa batas untuk menyimpan seluruh riwayat.",
    rotate_keys_now: "Rotasikan kunci sekarang",
    rotate_keys_description:
      "Rotasikan kunci enkripsi secara manual. Email lama tetap dapat dibaca.",
    rotate_keys_button: "Rotasi",
    password: "Kata sandi",
    change_password: "Ubah kata sandi",
    change_password_description: "Ubah kata sandi akun Anda",
    password_last_updated: "Terakhir diperbarui {{date}}.",
    current_password: "Kata sandi saat ini",
    new_password: "Kata sandi baru",
    confirm_new_password: "Konfirmasi kata sandi baru",
    enter_current_password: "Masukkan kata sandi saat ini",
    enter_new_password: "Masukkan kata sandi baru",
    confirm_new_password_placeholder: "Konfirmasi kata sandi baru",
    passwords_do_not_match: "Kata sandi tidak cocok",
    password_min_length: "Kata sandi harus terdiri dari setidaknya 8 karakter",
    password_max_length: "Kata sandi harus kurang dari 128 karakter",
    user_not_found: "Pengguna tidak ditemukan",
    session_expired_sign_in: "Sesi Anda berakhir. Masuk kembali.",
    current_password_incorrect: "Kata sandi saat ini salah",
    failed_change_password: "Kata sandi tidak dapat diubah. Coba lagi.",
    plan_badge_star: "Star",
    plan_badge_nova: "Nova",
    plan_badge_supernova: "Supernova",
    plan_badge_aria: "Pelanggan {{plan}}",
    plan_badge_thanks: "Terima kasih telah berlangganan {{plan}}.",
    alias_reencrypt_failed:
      "Salah satu alias Anda tidak dapat dienkripsi ulang dengan aman, sehingga kata sandi tidak berubah. Hapus alias yang terdampak dan coba lagi, atau hubungi dukungan.",
    contact_reencrypt_failed:
      "Salah satu kontak Anda tidak dapat dienkripsi ulang dengan aman, sehingga kata sandi tidak berubah. Hapus kontak yang terdampak dan coba lagi, atau hubungi dukungan.",
    password_change_client_upgrade_required:
      "Versi Aster Mail ini tidak dapat mengubah kata sandi. Perbarui ke versi terbaru, lalu coba lagi.",
    password_change_reencryption_incomplete:
      "Beberapa alias Anda belum selesai dienkripsi ulang, sehingga kata sandi tidak berubah. Coba lagi dan hubungi dukungan jika masalah berlanjut.",
    password_change_fingerprint_mismatch:
      "Sesi ini dimulai melalui jaringan atau browser yang berbeda, sehingga Aster Mail tidak mengubah kata sandi Anda. Untuk mengubahnya, keluar, masuk kembali, lalu coba lagi.",
    password_change_identity_continuity_required:
      "Aster Mail tidak mengubah kata sandi karena perubahan tersebut akan menghapus kunci enkripsi yang diperlukan untuk membaca pesan lama. Untuk mencoba lagi, keluar, masuk kembali, lalu ubah kata sandi.",
    password_change_data_not_carried:
      "Aster Mail tidak mengubah kata sandi Anda karena sebagian data terenkripsi Anda tidak dapat dipindahkan. Tidak ada yang hilang. Untuk mencoba lagi, keluar, masuk kembali, lalu ubah kata sandi Anda.",
    password_change_vault_changed:
      "Kunci enkripsi Anda berubah di perangkat lain saat kata sandi sedang diubah, sehingga Aster Mail tidak mengubahnya. Coba lagi.",
    password_change_code_hint:
      "Opsional. Di perangkat Guard yang disetujui, kode dari aplikasi autentikator akan langsung menerapkan perubahan ini tanpa masa tunggu.",
    password_change_vault_out_of_date:
      "Kata sandi Anda diubah di perangkat lain, sehingga sesi ini sudah kedaluwarsa. Untuk mengubah kata sandi, keluar lalu masuk kembali dengan kata sandi saat ini.",
    update_password: "Perbarui kata sandi",
    updating: "Memperbarui...",
    password_change_encrypted_data_warning:
      "Label, tanda tangan, dan templat Anda dienkripsi ulang saat kata sandi diubah. Jika koneksi terputus selama proses ini, data tersebut tidak dapat dipulihkan.",
    password_change_background_reencrypt_failed:
      "Kata sandi Anda berubah, tetapi sebagian email terkirim dan pengaturan belum selesai dienkripsi ulang. Hubungi dukungan jika ada email atau pengaturan yang tidak dapat dibaca.",
    previous_password: "Kata sandi sebelumnya",
    password_change_sent_mail_locked:
      "Kata sandi Anda berubah. {{count}} email terkirim dienkripsi dengan kata sandi sebelumnya dan belum diperbarui. Untuk membukanya, pilih Pulihkan data pada banner di bagian atas kotak masuk.",
    password_changed_signing_out: "Kata sandi berubah. Mengeluarkan Anda...",
    password_changed_success: "Kata sandi berhasil diubah",
    session_security: "Keamanan sesi",
    browsers_and_devices: "Browser dan perangkat",
    session_privacy_description:
      "Demi privasi Anda, kami tidak melacak detail sesi atau informasi perangkat",
    sign_out_everywhere: "Keluar dari semua perangkat lain",
    signing_out: "Sedang keluar...",
    sign_out_description:
      "Tindakan ini akan mengeluarkan Anda dari semua perangkat dan browser lain",
    sign_out_everywhere_confirm:
      "Keluar dari semua perangkat lain? Tindakan ini mengakhiri semua sesi aktif lainnya.",
    sign_out_everywhere_success: "Keluar dari {{count}} sesi lainnya",
    failed_sign_out: "Sesi di perangkat lain tidak dapat diakhiri. Coba lagi.",
    active_now: "Aktif sekarang",
    minutes_ago: "{{count}} menit lalu",
    minutes_ago_one: "{{count}} menit lalu",
    hours_ago: "{{count}} jam lalu",
    hours_ago_one: "{{count}} jam lalu",
    days_ago: "{{count}} hari lalu",

    days_ago_one: "{{count}} hari lalu",
    this_device: "Perangkat ini",
    signed_in_date: "Masuk {{date}}",
    sign_out: "Keluar",
    sign_out_all_other: "Keluar dari semua sesi lain",
    sign_out_session_confirm: "Keluar dari sesi ini?",
    no_active_sessions: "Tidak ditemukan sesi aktif",
    trusted_2fa_title: "Perangkat tepercaya untuk 2FA",
    trusted_2fa_description:
      "Perangkat yang Anda tandai tepercaya akan melewati permintaan 2FA selama 30 hari. Perubahan kata sandi langsung membatalkan kepercayaan pada semua perangkat.",
    trusted_2fa_empty: "Tidak ada perangkat tepercaya.",
    trusted_2fa_revoke: "Cabut",
    trusted_2fa_revoke_all: "Cabut semua perangkat tepercaya",
    trusted_2fa_revoke_confirm:
      "Perangkat ini akan memerlukan kode verifikasi saat Anda masuk berikutnya.",
    trusted_2fa_revoke_all_confirm:
      "Setiap perangkat tepercaya akan memerlukan kode verifikasi saat masuk berikutnya.",
    trusted_2fa_revoked_toast: "Kepercayaan pada perangkat dicabut",
    trusted_2fa_revoked_all_toast: "Kepercayaan pada semua perangkat dicabut",
    trusted_2fa_last_used: "Terakhir digunakan {{when}}",
    trusted_2fa_expires: "Kedaluwarsa {{when}}",
    failed_load_sessions: "Sesi tidak dapat dimuat. Coba lagi.",
    failed_load_security_status:
      "Pengaturan keamanan Anda tidak dapat dimuat. Coba lagi.",
    load_more_sessions: "Muat {{count}} sesi lainnya",
    load_more_sessions_one: "Muat {{count}} sesi lainnya",
    two_fa_enabled: "Aktif (tersisa {{count}} kode cadangan)",
    two_fa_enabled_one: "Aktif (tersisa {{count}} kode cadangan)",
    two_fa_add_security: "Tambahkan lapisan keamanan ekstra dengan 2FA",
    basics_section_title: "Dasar",
    two_step_verification: "Verifikasi dua langkah",
    two_step_verification_description:
      "Kami menyarankan agar Anda mewajibkan kode verifikasi selain kata sandi.",
    authenticator_app: "Aplikasi autentikator 2FA",
    enable_2fa: "Aktifkan 2FA",
    setup_2fa: "Siapkan",
    notifications_configure: "Atur cara dan waktu Anda menerima notifikasi",
    notifications_enabled: "Notifikasi aktif",
    notifications_blocked: "Notifikasi diblokir",
    notifications_not_supported: "Tidak didukung",
    permission_required: "Izin diperlukan",
    notifications_enabled_description:
      "Anda akan menerima notifikasi desktop untuk email baru",
    notifications_blocked_description:
      "Aktifkan notifikasi di pengaturan browser Anda",
    notifications_unsupported_description:
      "Browser Anda tidak mendukung notifikasi",
    permission_required_description: "Berikan izin untuk menerima notifikasi",
    channels: "Saluran",
    desktop: "Desktop",
    show_desktop_notifications: "Tampilkan notifikasi desktop",
    blocked_by_browser: "Diblokir oleh browser",
    blocked_by_os: "Aktifkan di pengaturan notifikasi sistem",
    open_system_notification_settings: "Buka pengaturan",
    sound_new_notifications: "Putar suara untuk notifikasi baru",
    badge_count_setting: "Lencana jumlah belum dibaca",
    badge_count_setting_description:
      "Tampilkan jumlah email yang belum dibaca pada ikon aplikasi",
    push: "Push",
    push_subscribe_failed:
      "Notifikasi aktif, tetapi pengiriman di latar belakang tidak dapat disiapkan. Anda hanya menerima notifikasi saat Aster Mail terbuka.",
    push_notifications_description:
      "Terima notifikasi push di perangkat seluler",
    events: "Peristiwa",
    new_emails: "Email baru",
    new_email_description: "Saat Anda menerima email baru",
    replies: "Balasan",
    replies_description: "Saat seseorang membalas email Anda",
    product_updates: "Pembaruan produk",
    product_updates_description:
      "Terima pesan saat Aster merilis pembaruan penting",
    product_updates_info:
      "Pengumuman keamanan dan kebijakan selalu dikirim, meskipun opsi ini nonaktif. Aster tidak mencatat apakah Anda membuka atau mengeklik pesan tersebut.",
    product_updates_turned_off:
      "Pembaruan produk dinonaktifkan. Anda dapat mengaktifkannya kembali di sini.",
    product_updates_save_failed:
      "Pengaturan pembaruan produk tidak tersimpan. Coba lagi.",
    special_offers: "Penawaran khusus",
    special_offers_description:
      "Tampilkan sesekali penawaran paket dengan diskon di aplikasi. Jika opsi ini nonaktif, Anda tidak akan melihat penawaran dan tidak dihitung dalam hasil penawaran.",
    special_offers_save_failed:
      "Pengaturan penawaran khusus tidak tersimpan. Coba lagi.",
    toast_position: "Posisi notifikasi",
    toast_position_description: "Lokasi kemunculan pop-up notifikasi di layar",
    toast_position_top: "Atas",
    toast_position_top_right: "Kanan atas",
    toast_position_middle: "Tengah",
    toast_position_bottom_right: "Kanan bawah",
    toast_position_top_left: "Kiri atas",
    toast_position_bottom_left: "Kiri bawah",
    toast_duration: "Durasi notifikasi",
    toast_duration_description: "Lama pop-up notifikasi ditampilkan di layar",
    toast_duration_default: "Default (2 dtk)",
    toast_duration_long: "Lama (5 dtk)",
    toast_duration_longer: "Lebih lama (10 dtk)",
    toast_duration_longest: "Paling lama (20 dtk)",
    notification_content: "Tampilkan",
    notification_content_description:
      "Pilih apa yang ditampilkan notifikasi email baru",
    notification_content_full: "Pengirim dan subjek",
    notification_content_sender: "Hanya pengirim",
    notification_content_hidden: "Tanpa pengirim atau subjek",
    send_test_notification: "Kirim notifikasi uji",
    test_notification_blocked: "Aktifkan notifikasi desktop untuk mengujinya.",
    choose_notification_events: "Pilih peristiwa yang memicu notifikasi",
    quiet_hours: "Jam tenang",
    enable_quiet_hours: "Aktifkan jam tenang",
    mute_notifications_description:
      "Bisukan notifikasi pada waktu yang ditentukan",
    quiet_hours_schedule: "Jadwal",
    quiet_hours_schedule_description:
      "Atur waktu mulai dan berakhirnya jam tenang",
    from: "Dari",
    to: "Sampai",
    behavior_shortcuts: "Perilaku dan pintasan",
    reading_and_conversations: "Membaca dan percakapan",
    composing_and_replies: "Menulis email dan balasan",
    conversation_order: "Urutan percakapan",
    conversation_order_description: "Urutan pesan dalam utas percakapan",
    oldest_first: "Terlama lebih dahulu",
    newest_first: "Terbaru lebih dahulu",
    mark_as_read: "Tandai sudah dibaca",
    mark_as_read_description: "Kapan email ditandai sudah dibaca",
    emails_per_page: "Email per halaman",
    emails_per_page_description:
      "Jumlah email yang ditampilkan per halaman di Kotak masuk, Arsip, dan folder lainnya",
    continuous_scrolling: "Gulir berkelanjutan",
    continuous_scrolling_description:
      "Muat lebih banyak email saat Anda menggulir, alih-alih menampilkannya per halaman",
    immediately: "Langsung",
    after_1_second: "Setelah 1 detik",
    after_3_seconds: "Setelah 3 detik",
    never_manual: "Tidak pernah (hanya manual)",
    auto_advance: "Setelah mengarsipkan atau menghapus",
    auto_advance_description:
      "Email yang dibuka setelah Anda mengarsipkan atau menghapus email yang sedang dibaca",
    reactions_enabled: "Reaksi",
    reactions_enabled_description:
      "Izinkan reaksi emoji pada pesan dan tampilkan reaksi dari orang lain",
    auto_advance_next: "Buka email berikutnya",
    auto_advance_previous: "Buka email sebelumnya",
    auto_advance_back: "Kembali ke daftar email",
    reading_pane_position: "Posisi panel baca",
    reading_pane_description: "Tempat pratinjau email ditampilkan",
    right_side: "Sisi kanan",
    bottom: "Bawah",
    hidden_click_to_open: "Tersembunyi (klik untuk membuka)",
    default_reply: "Balasan default",
    default_reply_description: "Tindakan default saat membalas email",
    reply_to_sender: "Balas pengirim",
    reply_to_all: "Balas semua",
    conversation_grouping: "Pengelompokan percakapan",
    conversation_grouping_description:
      "Kelompokkan email dalam percakapan yang sama",
    inbox_categories: "Kategori kotak masuk",
    inbox_categories_short: "Kelompokkan kotak masuk ke dalam tab",
    inbox_categories_description:
      "Kelompokkan kotak masuk ke dalam tab seperti Promo, Sosial, dan Notifikasi. Pengelompokan dilakukan secara privat di perangkat Anda; kategori tidak pernah dikirim ke server.",
    categories_title: "Kategori",
    categories_description:
      "Pilih tab kategori yang ditampilkan di kotak masuk dan buat kategori sendiri. Semua pengelompokan dilakukan secara lokal di perangkat Anda.",
    category_forums: "Diskusi",
    category_finance: "Keuangan",
    category_travel: "Perjalanan",
    category_shopping: "Belanja",
    category_info_primary:
      "Semua pesan yang tidak cocok dengan kategori lain. Selalu aktif.",
    category_info_promotions: "Email pemasaran, penawaran, dan promo.",
    category_info_social: "Notifikasi dari jejaring sosial dan komunitas.",
    category_info_updates: "Tanda terima, konfirmasi, dan notifikasi layanan.",
    category_info_forums: "Pesan dari milis, forum, dan grup diskusi.",
    category_info_finance:
      "Laporan, faktur, dan peringatan dari bank serta layanan keuangan.",
    category_info_travel:
      "Pemesanan, rencana perjalanan, dan konfirmasi dari maskapai, hotel, serta layanan transportasi daring.",
    category_info_shopping:
      "Konfirmasi pesanan, pembaruan pengiriman, dan notifikasi penerimaan.",
    category_info_custom:
      "Email yang cocok dengan aturan khusus untuk kategori ini.",
    muted_categories: "Kategori yang dibisukan",
    muted_categories_description:
      "Aktifkan kategori untuk membisukan notifikasinya. Kategori yang dibisukan tetap menerima email dan muncul di kotak masuk.",
    muted_categories_empty:
      "Aktifkan kategori kotak masuk untuk memilih kategori yang ingin dibisukan.",
    learn_from_moves: "Pelajari dari pemindahan email",
    learn_from_moves_description:
      "Saat Anda memindahkan email ke suatu kategori, Anda dapat memilih agar email berikutnya dari pengirim tersebut juga masuk ke sana. Pilihan Anda tetap terenkripsi dan tidak pernah dibagikan kepada kami.",
    forget_learned_senders: "Lupakan {{count}} pengirim yang dipelajari",
    forget_learned_senders_one: "Lupakan {{count}} pengirim yang dipelajari",
    forget_learned_senders_title: "Lupakan pengirim yang dipelajari?",
    forget_learned_senders_description:
      "Email dari pengirim ini akan kembali diurutkan secara otomatis. Email yang Anda pindahkan sendiri tetap berada di tempat yang Anda pilih.",
    forget_learned_senders_confirm: "Lupakan",
    custom_categories_title: "Kategori khusus",
    custom_categories_tutorial:
      "Buat kategori sendiri. Cocokkan email berdasarkan domain pengirim atau kata kunci pada subjek.",
    custom_category_locked_badge: "Terkunci",
    add_category: "Tambahkan kategori",
    no_custom_categories: "Belum ada kategori khusus.",
    category_name_required: "Masukkan nama untuk kategori ini.",
    category_rule_required:
      "Tambahkan setidaknya satu domain atau kata kunci untuk dicocokkan.",
    template_name_required: "Masukkan nama untuk templat ini.",
    template_content_required: "Tambahkan konten untuk templat ini.",
    category_domains_invalid:
      "Domain tidak valid: {{list}}. Gunakan domain yang benar seperti example.com.",
    category_keywords_invalid:
      "Kata kunci tidak valid: {{list}}. Gunakan kata biasa saja.",
    category_expand: "Perluas",
    category_collapse: "Ciutkan",
    delete_category_title: "Hapus kategori?",
    delete_category_description:
      "Kategori “{{name}}” akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.",
    custom_categories_locked:
      "Kelompokkan email ke dalam kategori yang Anda buat sendiri.",
    custom_categories_limit_reached:
      "Batas kategori khusus pada paket Anda sudah tercapai. Tingkatkan paket untuk menambahkannya.",
    edit_custom_category: "Edit kategori",
    new_custom_category: "Kategori baru",
    category_name: "Nama",
    category_name_placeholder: "misalnya, Buletin",
    category_icon: "Ikon",
    category_color: "Warna",
    category_color_accent: "Aksen",
    category_color_blue: "Biru",
    category_color_green: "Hijau",
    category_color_amber: "Kuning sawo",
    category_color_violet: "Ungu",
    category_color_teal: "Toska",
    category_color_cyan: "Sian",
    category_color_rose: "Mawar",
    category_color_pink: "Merah muda",

    category_color_slate: "Abu-abu kebiruan",
    category_match_domains: "Cocokkan domain pengirim",
    category_match_domains_placeholder: "example.com, news.example.org",
    category_match_domains_help:
      "Daftar domain pengirim yang dipisahkan koma. Email dari domain ini akan masuk ke kategori tersebut.",
    category_match_keywords: "Cocokkan kata kunci subjek",
    category_match_keywords_placeholder: "buletin, ringkasan",
    category_match_keywords_help:
      "Kata-kata yang dipisahkan koma. Jika salah satunya muncul di subjek, email akan masuk ke kategori tersebut.",
    category_tutorial_text:
      "Tips: kategori khusus cocok jika domain pengirim atau subjek berisi salah satu kata kunci Anda. Kategori khusus diperiksa sebelum kategori bawaan, sehingga selalu diprioritaskan.",
    conversation_grouping_confirm_title:
      "Nonaktifkan pengelompokan percakapan?",
    conversation_grouping_confirm_description:
      "Setiap email akan muncul sebagai item terpisah di kotak masuk, bukan dikelompokkan dengan balasannya. Hal ini dapat membuat utas lebih sulit diikuti.",
    show_message_size: "Tampilkan ukuran pesan",
    relative_dates: "Tanggal relatif",
    relative_dates_description:
      "Tampilkan Hari ini dan Kemarin pada pesan terbaru, bukan tanggalnya",
    info_relative_dates_title: "Tanggal relatif",
    info_relative_dates_description:
      "Jika aktif, pesan dari hari ini dan kemarin akan ditampilkan sebagai Hari ini dan Kemarin. Nonaktifkan untuk selalu menampilkan tanggal dan waktu pesan dikirim atau diterima, di daftar pesan, di dalam pesan, dan pada hasil cetak.",
    emoji_skin_tone: "Warna kulit emoji",
    emoji_skin_tone_description:
      "Warna kulit untuk emoji orang dan tangan pada reaksi serta pemilih emoji",
    info_emoji_skin_tone_title: "Warna kulit emoji",
    info_emoji_skin_tone_description:
      "Pilih warna kulit untuk emoji orang dan tangan. Pilihan ini berlaku pada pemilih emoji dan reaksi yang Anda kirim, serta disinkronkan ke semua perangkat. Emoji yang tidak memiliki variasi warna kulit tetap sama.",
    compose_from_selected_alias: "Tulis email dari alias yang dipilih",
    compose_from_selected_alias_description:
      "Pesan baru menggunakan alias yang sedang terbuka di bilah samping sebagai pengirim",
    info_compose_from_selected_alias_title:
      "Tulis email dari alias yang dipilih",
    info_compose_from_selected_alias_description:
      "Jika aktif, pesan baru yang Anda mulai saat sebuah alias terbuka di bilah samping akan dikirim dari alias tersebut. Balasan, email terusan, dan draf tetap menggunakan pengirimnya masing-masing. Anda tetap dapat mengubah alamat Dari sebelum mengirim.",
    show_alias_indicators: "Tampilkan penanda alias",
    show_alias_indicators_description:
      "Tandai pesan yang diterima melalui salah satu alias Anda",
    show_message_size_description:
      "Tampilkan ukuran setiap email dalam daftar kotak masuk",
    force_dark_mode_emails: "Paksa mode gelap untuk email",
    force_dark_mode_emails_description:
      "Tampilkan isi email dalam mode gelap saat Aster menggunakan tema gelap, dengan mengabaikan gaya asli email",
    translation: "Terjemahan",
    translate_incoming: "Terjemahkan email masuk",
    translate_incoming_description:
      "Terjemahkan pesan dalam bahasa lain langsung di perangkat Anda.",
    translate_incoming_info:
      "Penerjemahan sepenuhnya berjalan di perangkat Anda menggunakan model yang dihosting sendiri. Tidak ada konten yang Anda baca yang dikirim ke layanan penerjemahan.",
    translate_off: "Nonaktif",
    translate_ask: "Tanyakan setiap kali",
    translate_always: "Selalu terjemahkan",
    translate_my_languages: "Bahasa yang Anda pahami",
    translate_my_languages_description:
      "Bahasa yang sudah Anda pahami. Dalam mode Tanya, Aster tidak akan menawarkan terjemahan untuk bahasa ini. Agar bahasa tertentu juga tidak diterjemahkan dalam mode Selalu, tambahkan ke daftar Jangan terjemahkan.",
    translate_never_languages: "Jangan terjemahkan",
    translate_never_languages_description:
      "Jangan pernah menerjemahkan email dalam bahasa ini, apa pun modenya.",
    translate_add_language: "Tambahkan bahasa",
    translate_auto_detected: "Terdeteksi otomatis dari perangkat Anda",
    translate_confirm_title: "Aktifkan terjemahan?",
    translate_confirm_description:
      "Aster menerjemahkan email di perangkat Anda, sehingga tidak ada konten yang Anda baca dikirim ke layanan penerjemahan. Saat pertama kali menerjemahkan dari suatu bahasa, Aster mengunduh paket bahasa berukuran 20 hingga 55 MB dan menyimpannya di perangkat ini. Anda dapat menghapus paket kapan saja.",
    translate_confirm_enable: "Aktifkan",
    translation_packs: "Paket bahasa yang diunduh",
    translation_packs_description:
      "Paket bahasa disimpan di perangkat ini. Hapus paket untuk mengosongkan ruang. Aster akan mengunduhnya lagi saat Anda menerjemahkan dari bahasa tersebut.",
    translation_packs_empty: "Anda belum mengunduh paket bahasa apa pun.",
    translation_packs_total: "{{size}} digunakan di perangkat ini",
    translation_packs_remove: "Hapus",
    translation_packs_remove_all: "Hapus semua",
    translation_packs_unavailable:
      "Browser ini tidak dapat menyimpan paket bahasa, sehingga Aster mengunduhnya setiap kali Anda menerjemahkan.",
    block_external_content: "Blokir konten eksternal",
    block_external_content_description:
      "Blokir konten eksternal sampai Anda memilih untuk memuatnya",
    blocking_mode: "Mode pemblokiran",
    blocking_mode_description:
      "Pilih jenis konten eksternal yang akan diblokir",
    trackers_only: "Hanya pelacak",
    images_only: "Hanya gambar",
    images_and_trackers: "Gambar dan pelacak",
    html_content_section_title: "Konten HTML",
    html_rendering_mode_label: "Blokir tampilan HTML",
    html_rendering_mode_description:
      "Tampilkan email masuk sebagai teks biasa untuk mencegah pelacakan, pemalsuan tata letak, dan phishing visual",
    prefer_plain_text_label: "Utamakan teks biasa",
    prefer_plain_text_description:
      "Jika pengirim menyertakan versi teks biasa, buka versi tersebut alih-alih versi HTML. Email tanpa versi teks biasa tetap ditampilkan seperti biasa.",
    plain_text_compose_label: "Tulis email dalam teks biasa",
    plain_text_compose_description:
      "Pesan baru, balasan, dan email terusan dimulai dalam format teks biasa. Anda tetap dapat mengubah format setiap pesan melalui bilah alat.",
    images_section_title: "Gambar",
    block_remote_images_label: "Blokir gambar jarak jauh",
    block_remote_images_description:
      "Cegah email memuat gambar yang dihosting di server eksternal",
    remote_image_loading: "Pemuatan gambar jarak jauh",
    remote_image_loading_description:
      "Atur kapan gambar jarak jauh dimuat dalam email",
    remote_images_always: "Selalu muat",
    remote_images_ask: "Tanyakan sebelum memuat",
    remote_images_never: "Jangan pernah muat",
    image_cache_label: "Simpan gambar yang dimuat di perangkat ini",
    image_cache_description:
      "Simpan gambar yang Anda muat dalam keadaan terenkripsi di perangkat ini, sehingga saat pesan dibuka kembali tidak ada permintaan yang dikirim kepada pengirim.",
    image_prefetch_label: "Muat gambar saat email diterima",
    image_prefetch_description:
      "Ambil gambar melalui Aster segera setelah email baru tiba di perangkat ini, sehingga pengirim tidak dapat mengetahui kapan Anda membukanya.",
    image_prefetch_unavailable:
      "Tersedia saat gambar jarak jauh dimuat otomatis dan gambar tersimpan diaktifkan.",
    image_cache_clear_label: "Gambar tersimpan",
    image_cache_clear_description:
      "Hapus semua gambar yang tersimpan di perangkat ini.",
    image_cache_clear_button: "Bersihkan",
    image_cache_cleared: "Gambar tersimpan dihapus",
    tracking_protection_title: "Perlindungan pelacakan",
    tracking_protection_enabled: "Aktifkan perlindungan pelacakan",
    tracking_protection_enabled_description:
      "Blokir elemen pelacak yang disematkan dalam email untuk melindungi privasi Anda",
    block_spy_pixels: "Blokir piksel pelacak",
    block_spy_pixels_description:
      "Blokir piksel pelacak tak terlihat yang memberi tahu pengirim saat Anda membuka email",
    block_tracking_links: "Bersihkan tautan pelacakan",
    block_tracking_links_description:
      "Hapus parameter pelacakan dari tautan dalam email",
    block_remote_fonts_label: "Blokir font jarak jauh",
    block_remote_fonts_description:
      "Cegah email memuat font dari server eksternal",
    block_remote_css_label: "Blokir CSS jarak jauh",
    trusted_image_domains_label: "Domain gambar tepercaya",
    trusted_image_domains_description:
      "Gambar dimuat otomatis di email terverifikasi dari domain ini.",
    trusted_image_domains_empty:
      "Anda belum memercayai domain apa pun. Untuk menambahkannya, buka email dengan gambar tersembunyi.",
    trusted_image_domains_full:
      "Anda dapat memercayai hingga {{max}} domain. Untuk menambahkan yang lain, hapus satu di Pengaturan.",
    trusted_image_domains_remove: "Hapus {{domain}}",
    block_remote_css_description:
      "Cegah email memuat stylesheet dari server eksternal",
    strip_exif_on_compose_label: "Hapus metadata gambar",
    strip_exif_on_compose_description:
      "Hapus EXIF dan metadata lain dari gambar sebelum dikirim untuk melindungi lokasi dan informasi perangkat Anda",
    error_reports_title: "Laporan kesalahan",
    send_error_reports_label: "Kirim laporan kesalahan",
    send_error_reports_description:
      "Saat terjadi kegagalan, Aster Mail mengirim laporan singkat yang berisi kode kesalahan, nama fitur, bagian aplikasi yang sedang Anda gunakan, versi aplikasi, dan platform Anda. Laporan tidak pernah menyertakan pesan, kontak, alamat email, atau kata sandi Anda.",
    account_protection_title: "Perlindungan akun",
    account_protection_weak: "Lemah",
    account_protection_fair: "Cukup",
    account_protection_partial: "Sebagian",
    account_protection_strong: "Kuat",
    account_protection_hint_weak:
      "Akun Anda berisiko. Aktifkan lebih banyak opsi perlindungan sekarang.",
    account_protection_hint_fair: "Akun Anda memerlukan perlindungan tambahan.",
    account_protection_hint_partial:
      "Aktifkan lebih banyak opsi untuk perlindungan yang lebih kuat.",
    account_protection_hint_strong: "Akun Anda terlindungi dengan baik.",
    account_security_percent_title: "Keamanan akun Anda {{percent}}%",
    account_security_review_subtitle:
      "Periksa pengaturan keamanan akun secara berkala dan perbarui kata sandi Anda.",
    account_security_dismiss: "Tutup",
    account_security_review_cta: "Periksa keamanan",
    account_security_dont_show_again: "Jangan tampilkan lagi",
    account_security_hide_title: "Sembunyikan skor keamanan?",
    account_security_hide_message:
      "Skor keamanan tidak lagi muncul di pengaturan Keamanan Anda.",
    protection_breakdown_title: "Rincian perlindungan",
    security_center_recommended: "Tindakan yang disarankan",
    security_center_protected: "Terlindungi",
    security_center_all_clear: "Semua perlindungan sudah aktif.",
    security_center_met_of_total: "{{met}} dari {{total}} perlindungan aktif",
    security_center_account: "Akun Anda",
    security_center_protection_score: "Skor perlindungan",
    security_center_encryption_title: "Enkripsi ujung ke ujung",
    security_center_encryption_detail:
      "Email, kontak, dan file Anda dienkripsi di perangkat sebelum sampai ke Aster.",
    security_center_identity_key: "Kunci identitas",
    criterion_two_factor: "Autentikasi dua faktor",
    criterion_passkey: "Passkey terdaftar",
    criterion_recovery_codes: "Kode pemulihan tersimpan",
    criterion_recovery_email: "Email pemulihan terverifikasi",
    criterion_auto_lock: "Kunci otomatis",
    criterion_login_alerts: "Peringatan masuk",
    criterion_read_receipts_off: "Tanda terima baca nonaktif",
    send_read_receipts_label: "Kirim tanda terima baca",
    send_read_receipts_description:
      "Beri tahu pengirim saat Anda membuka pesan mereka.",
    criterion_forward_secrecy: "Kerahasiaan ke depan",
    action_recommended: "Tindakan disarankan",
    two_step_verification_enabled_description:
      "Akun Anda mewajibkan kode verifikasi selain kata sandi.",
    two_step_verification_security_key_description:
      "Aktif, menggunakan kunci keamanan atau passkey. Setiap kali masuk, Anda mengonfirmasi dengan kunci selain kata sandi.",
    two_step_verification_both_description:
      "Aktif, menggunakan aplikasi autentikator dan kunci keamanan. Setiap kali masuk, Anda mengonfirmasi dengan kode atau kunci selain kata sandi.",
    two_step_verification_recommendation:
      "Aktifkan verifikasi dua langkah untuk menjaga keamanan akun meskipun kata sandi Anda dicuri.",
    no_passkeys_recommendation:
      "Tambahkan passkey untuk masuk lebih cepat dan aman menggunakan biometrik atau PIN perangkat.",
    password_weak_recommendation:
      "Kata sandi Anda dapat dibuat lebih kuat. Pertimbangkan untuk menggantinya dengan kata sandi yang lebih panjang dan unik.",
    login_alerts_off_recommendation:
      "Aktifkan peringatan masuk agar Anda mendapat notifikasi setiap kali perangkat baru masuk ke akun.",
    enable_undo_send: "Aktifkan urungkan pengiriman",
    sent_mail: "Email terkirim",
    save_sent_copies: "Simpan email terkirim",
    save_sent_copies_description:
      "Simpan salinan setiap pesan yang Anda kirim di folder Terkirim. Jika dinonaktifkan, Aster Mail tidak menyimpan salinan pesan setelah terkirim.",
    save_sent_copies_failed:
      "Tidak dapat memperbarui pengaturan email terkirim. Coba lagi.",
    undo_send_delay_description:
      "Tunda pengiriman email agar Anda dapat mengurungkannya jika diperlukan",
    cancellation_period: "Periode pembatalan",
    cancellation_period_description:
      "Jangka waktu untuk membatalkan email yang dikirim ({{min}}–{{max}} detik)",
    protected_folders: "Folder terlindungi",
    protected_folders_description:
      "Atur perilaku folder yang dilindungi kata sandi",
    folder_lock_mode: "Mode kunci folder",
    folder_lock_mode_description:
      "Pilih kapan folder terlindungi harus dikunci",
    lock_mode_session: "Terbuka selama sesi",
    lock_mode_on_leave: "Kunci saat ditinggalkan",
    auto_save_recipients: "Simpan otomatis penerima terbaru",
    auto_save_recipients_description:
      "Ingat alamat email yang pernah Anda kirimi pesan agar penulisan email lebih cepat",
    auto_save_recipients_to_contacts:
      "Simpan otomatis penerima terbaru ke kontak",
    auto_save_recipients_to_contacts_description:
      "Tambahkan alamat email yang Anda kirimi pesan sebagai kontak secara otomatis",
    disable_recent_recipients_title: "Nonaktifkan penerima terbaru?",
    disable_recent_recipients_description:
      "Semua penerima terbaru yang tersimpan akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.",
    disable_and_clear: "Nonaktifkan dan hapus data",
    confirmations: "Konfirmasi",
    confirm_actions_description:
      "Minta konfirmasi sebelum melakukan tindakan berikut",
    confirm_delete: "Konfirmasi penghapusan",
    confirm_delete_description:
      "Konfirmasikan sebelum memindahkan email ke Sampah",
    confirm_permanent_delete: "Konfirmasi penghapusan permanen",
    confirm_permanent_delete_description:
      "Konfirmasikan sebelum menghapus email secara permanen",
    confirm_archive: "Konfirmasi pengarsipan",
    confirm_archive_description: "Konfirmasikan sebelum mengarsipkan email",
    confirm_spam: "Konfirmasi spam",
    confirm_spam_description:
      "Konfirmasikan sebelum menandai email sebagai spam",

    advanced: "Lanjutan",
    advanced_description: "Pengaturan untuk pengguna tingkat lanjut",
    developer_mode: "Mode pengembang",
    developer_mode_description:
      "Tampilkan tab Pengembang dengan informasi build, status kriptografi, dan alat debug",
    launch_at_login: "Buka Aster Mail saat Anda masuk",
    launch_at_login_description:
      "Aster Mail dimulai saat Anda masuk ke komputer, sehingga email baru diterima tanpa harus membuka aplikasi terlebih dahulu.",
    start_minimized: "Mulai dalam keadaan diminimalkan",
    start_minimized_description:
      "Saat Aster Mail dibuka ketika Anda masuk, aplikasi berjalan di latar belakang tanpa jendela. Untuk membukanya, klik ikonnya di area notifikasi atau bilah menu.",
    launch_at_login_move_to_applications:
      "Untuk membuka Aster Mail saat Anda masuk, pindahkan aplikasi ke folder Applications terlebih dahulu.",
    launch_at_login_reason:
      "Buka Aster Mail saat Anda masuk agar email baru diterima di latar belakang.",
    close_to_tray: "Tetap berjalan saat jendela ditutup",
    close_to_tray_description:
      "Aster Mail tetap berjalan di area notifikasi sehingga email baru masih diterima. Nonaktifkan opsi ini agar aplikasi berhenti saat jendela ditutup.",
    hide_dock_on_close: "Sembunyikan dari Dock saat jendela ditutup",
    hide_dock_on_close_description:
      "Saat jendela ditutup, Aster Mail menghilang dari Dock dan pengalih aplikasi, tetapi tetap berjalan di bilah menu. Untuk membukanya kembali, klik ikonnya di bilah menu.",
    default_email_app: "Aplikasi email default",
    default_email_app_description:
      "Buka tautan mailto: di Aster Mail, bukan di aplikasi email default Anda",
    default_email_app_desktop_description:
      "Buka tautan email dari browser dan aplikasi lain di Aster Mail",
    default_email_app_confirm_in_settings:
      "Untuk menyelesaikan, pilih Aster Mail sebagai aplikasi email di jendela pengaturan sistem yang terbuka.",
    default_email_app_change_in_settings:
      "Untuk berhenti membuka tautan email di Aster Mail, pilih aplikasi email lain di jendela pengaturan sistem yang terbuka.",
    time_format: "Format waktu",
    time_format_description: "Pilih cara waktu ditampilkan",
    twelve_hours: "12 jam",
    twenty_four_hours: "24 jam",
    email_view_mode: "Mode tampilan email",
    email_view_description: "Pilih cara email dibuka saat Anda mengekliknya",
    popup: "Pop-up",
    popup_description:
      "Dibuka dalam pop-up yang dapat dipindahkan dan diubah ukurannya",
    close_popup_on_outside_click: "Tutup pop-up dengan mengeklik di luar",
    close_popup_on_outside_click_description:
      "Saat email dibuka dalam pop-up, mengeklik area di luar pop-up akan menutupnya",
    open_popup_maximized: "Buka pop-up dalam layar penuh",
    open_popup_maximized_description:
      "Saat email dibuka dalam pop-up, pop-up akan memenuhi layar",
    split_view: "Tampilan terbagi",
    split_view_description:
      "Menampilkan daftar email dan pratinjau berdampingan",
    full_page: "Halaman penuh",
    full_page_description:
      "Buka email dalam tampilan selebar penuh tanpa daftar kotak masuk",
    thread_count_position: "Posisi lencana jumlah utas",
    thread_count_position_description:
      "Pilih posisi lencana jumlah utas relatif terhadap nama pengirim",
    thread_count_left: "Di kiri pengirim",
    thread_count_right: "Di kanan pengirim",
    compose_window_mode: "Mode jendela penulisan",
    compose_window_mode_description:
      "Pilih cara jendela penulisan dibuka secara default",
    compose_mode_default: "Default - pop-up mengambang",
    compose_mode_fullscreen: "Selalu layar penuh",
    compose_mode_minimized: "Mulai dalam keadaan diminimalkan",
    default_sender_group: "Pengiriman",
    default_sender_group_description:
      "Pilih alamat yang digunakan sebagai pengirim pesan baru.",
    default_sender_title: "Pengirim default",
    default_sender_description:
      "Pesan baru dimulai dari alamat ini. Balasan menggunakan alamat yang menerima pesan.",
    default_sender_no_addresses: "Tidak ada alamat lain",
    default_sender_summary: "Used when you start a new message.",
    default_sender_info_title: "How your sender address is chosen",
    default_sender_info_description:
      "New messages start from the address you pick here. You can still change it in the From field while you write. When you reply, Aster uses the address the message was sent to, so your reply comes from the address the sender wrote to.",
    display_address_title: "Alamat tampilan",
    display_address_description:
      "Tampilkan alias atau alamat domain di akun Anda.",
    display_address_info:
      "Pilih alias atau alamat domain yang ditampilkan akun Anda. Anda tetap masuk dengan alamat Aster Anda. Tersedia di paket Supernova dan Family.",
    display_address_no_addresses:
      "Tambahkan alias atau alamat domain kustom untuk memilih alamat tampilan.",
    display_address_locked_description:
      "Tersedia di paket Supernova dan Family.",
    display_address_owner_only:
      "Hanya pemilik paket Family yang dapat memilih alamat tampilan.",
    compose_defaults_title: "Pemformatan default",
    compose_defaults_description:
      "Pilih tampilan pesan baru, balasan, dan email terusan saat mulai ditulis.",
    compose_default_font_size: "Ukuran font default",
    compose_default_font_size_description:
      "Pesan baru dimulai dengan ukuran ini. Anda tetap dapat mengubah ukuran saat menulis.",
    compose_default_font_color: "Warna teks default",
    compose_default_font_color_description:
      "Pesan baru dimulai dengan warna ini. Pilih default tema agar mengikuti tema aplikasi.",
    compose_default_font_color_picker_label: "Pilih warna teks default",
    compose_default_font_color_theme: "Default tema",
    compose_default_font_color_reset: "Gunakan default tema",
    compose_spellcheck: "Periksa ejaan",
    compose_spellcheck_description:
      "Menggarisbawahi kata yang salah eja di subjek dan pesan saat Anda mengetik.",
    reply_defaults_title: "Balasan",
    reply_defaults_description: "Pilih isi awal untuk balasan baru.",
    reply_include_quoted: "Sertakan teks kutipan",
    reply_include_quoted_description:
      "Mulai setiap balasan dengan kutipan pesan asli di bawah teks Anda.",
    reply_prefix_subject: "Tambahkan Re: pada subjek",
    reply_prefix_subject_description:
      "Tambahkan Re: di depan subjek asli saat Anda membalas.",
    build_info: "Informasi build",
    release: "Rilis",
    build: "Build",
    environment: "Lingkungan",
    platform: "Platform",
    crypto_status: "Status kriptografi",
    vault: "Brankas",
    loaded: "Dimuat",
    not_loaded: "Belum dimuat",
    passphrase: "Kata sandi",
    cached: "Tersimpan di cache",
    not_cached: "Tidak tersimpan di cache",
    key_age: "Usia kunci",
    wkd: "WKD",
    published: "Diterbitkan",
    not_published: "Tidak diterbitkan",
    keyserver: "Server kunci",
    session_account: "Sesi dan akun",
    user_id: "ID pengguna",
    session_duration: "Durasi sesi",
    user_agent: "User agent",
    email_statistics: "Statistik email",
    total_emails: "Total email",
    archived: "Diarsipkan",
    custom_folders: "Folder khusus",
    storage: "Penyimpanan",
    performance: "Performa",
    page_load: "Pemuatan halaman",
    dom_ready: "DOM siap",
    js_heap: "Heap JS",
    screen: "Layar",
    viewport: "Area pandang",
    network: "Jaringan",
    status: "Status",
    online: "Daring",
    connection: "Koneksi",
    speed: "Kecepatan",
    latency: "Latensi",
    service_worker: "Service worker",
    local_storage: "LocalStorage",
    session_storage: "SessionStorage",
    indexed_db: "IndexedDB",
    actions: "Tindakan",
    export_debug_report: "Ekspor laporan debug",
    refresh_crypto_status: "Segarkan status kriptografi",
    force_reload: "Muat ulang paksa",
    unregister_service_workers: "Batalkan pendaftaran service worker",
    clear_cache_reload: "Hapus semua cache dan muat ulang",
    clear_cache_confirm_message:
      "Tindakan ini menghapus data cache di perangkat ini dan memuat ulang Aster Mail. Anda mungkin perlu masuk kembali.",
    iconic_sounds: "Suara khas",
    iconic_sounds_description:
      "Putar suara Aster saat Anda mengirim atau mengurungkan email, memulai pesan, melampirkan file, mengarsipkan atau memindahkan email, serta saat terjadi kesalahan.",
    notification_sound: "Suara notifikasi",
    current_plan: "Paket saat ini",
    free: "Gratis",
    or_pay_with_card: "Atau bayar dengan kartu",
    cardholder_name_placeholder: "Nama lengkap",
    billing_postal_placeholder: "12345",
    available_plans: "Paket yang tersedia",
    current: "Saat ini",
    manage_payment: "Kelola pembayaran",
    reactivate: "Aktifkan kembali",
    manage_plan: "Kelola paket",
    manage_plan_description: "Ubah langganan Anda",
    change_plan: "Ubah paket",
    change_plan_description:
      "Tingkatkan, turunkan, atau ganti periode penagihan",
    cancel_plan: "Batalkan paket",
    cancel_plan_warning:
      "Anda tetap dapat menggunakan fitur premium hingga akhir periode penagihan. Setelah itu, paket Anda beralih ke Gratis. Email, kontak, dan pengaturan tetap tersimpan.",
    billing_history: "Riwayat tagihan",
    billing_addons_subtitle: "Tambahkan ruang, pertahankan paket",
    billing_support_subtitle: "Kirim pesan kepada tim",
    billing_upsell_title: "Dapatkan lebih banyak dengan {{name}}",
    billing_upsell_price: "Mulai dari {{price}} per bulan, ditagih tahunan",
    billing_advantages_title_paid: "Yang termasuk dalam paket Anda",
    billing_advantages_title_free: "Yang Anda dapatkan dengan {{name}}",
    billing_see_all_features: "Lihat semua fitur {{name}}",
    billing_compare_all_plans_subtitle:
      "Paket perorangan dan keluarga, bulanan atau tahunan",
    billing_usage_upgrade_hint: "Tingkatkan paket untuk ruang tambahan",
    usage_in_use: "{{current}} digunakan",
    billing_credits_subtitle: "Saldo dan pengisian",
    billing_academic_subtitle: "Hemat dengan email sekolah",
    billing_history_empty:
      "Belum ada faktur. Pembayaran akan muncul di sini setelah tagihan pertama.",
    billing_invoice_count: "{{count}} faktur",
    billing_invoice_count_one: "{{count}} faktur",
    billing_invoice_count_other: "{{count}} faktur",
    billing_addons_active_count: "{{count}} aktif",
    billing_addons_active_count_one: "{{count}} aktif",
    billing_addons_active_count_other: "{{count}} aktif",
    academic_status_none: "Belum diterapkan",
    academic_status_pending: "Menunggu verifikasi",
    academic_status_verified: "Terverifikasi",
    billing_plan_heading: "Paket",
    billing_status_active: "Aktif",
    billing_status_renews: "Diperpanjang {{date}}",
    billing_status_pauses: "Dijeda {{date}}",
    billing_status_lifetime: "Seumur hidup",
    billing_lifetime_note:
      "Paket ini tidak pernah diperpanjang dan Anda tidak perlu membayarnya lagi. Untuk mengubahnya, hubungi dukungan Aster.",
    billing_status_ending: "Berakhir {{date}}",
    billing_status_attention: "Pembayaran perlu diperhatikan",
    billing_member_since: "Menjadi anggota sejak {{date}}",
    billing_keep_title: "Pertahankan paket Anda",
    billing_payment_method: "Metode pembayaran",
    billing_switch_yearly_subtitle:
      "{{monthly}}/bln, ditagih {{yearly}} per tahun",
    billing_save_amount: "Hemat {{amount}}",
    billing_term_heading: "Periode penagihan",
    billing_pay_yearly: "Bayar tahunan",
    billing_pay_monthly: "Bayar bulanan",
    billing_billed_yearly_total: "Ditagih {{amount}} per tahun",
    billing_billed_monthly: "Ditagih setiap bulan",
    billing_save_percent: "Hemat {{percent}}%",
    billing_select_plan_hint: "Pilih paket untuk melanjutkan",
    billing_addon_active: "Aktif",
    billing_addon_ending: "Segera berakhir",
    billing_addon_ends: "Berakhir {{date}}",
    billing_add_storage_summary: "Tambahkan penyimpanan {{size}}",
    billing_storage_status_ok: "Ruang masih banyak",
    billing_storage_status_near: "Hampir penuh",
    billing_storage_status_full: "Tindakan diperlukan",
    billing_storage_status_full_tip:
      "You have reached the limit for your plan. Upgrade to add more.",
    billing_storage_status_near_tip:
      "You are close to the limit for your plan.",
    billing_upgrade_note: "Batalkan kapan saja. Email Anda tetap tersimpan.",
    billing_thanks_title: "Terima kasih telah mendukung Aster",
    billing_thanks_body:
      "Dukungan Anda membantu tim kecil terus mengembangkan Aster.",
    billing_thanks_free_title: "Terima kasih telah menggunakan Aster",
    billing_thanks_free_body:
      "Aster dikembangkan dengan penuh perhatian oleh tim kecil. Tingkatkan paket kapan pun Anda membutuhkan lebih banyak penyimpanan, alias, atau domain khusus.",
    billing_hide_plans: "Sembunyikan paket",
    billing_cancel_notice_title: "Paket Anda dijadwalkan untuk dibatalkan",
    billing_cancel_notice_body:
      "Paket Anda berakhir pada {{date}}. Setelah itu, akun Anda akan beralih ke paket Gratis.",
    billing_renewals_heading: "Perpanjangan",
    billing_amount: "Jumlah",
    billing_desc_payment_failed: "Pembayaran gagal",
    billing_desc_refund_processed: "Pengembalian dana diproses",

    billing_desc_payment_disputed: "Pembayaran disengketakan: {{reason}}",
    billing_desc_crypto_payment:
      "{{plan}}, periode {{months}} bulan, dibayar dengan {{currency}} di {{chain}}",
    billing_desc_crypto_credit:
      "{{plan}}, periode {{months}} bulan, dikreditkan dalam {{currency}} di {{chain}}",
    billing_desc_crypto_prepaid:
      "{{plan}}, periode {{months}} bulan, dibayar di muka dengan kripto",
    credit_desc_applied_invoice: "Digunakan untuk membayar faktur",
    credit_desc_applied_storage: "Digunakan untuk add-on penyimpanan",
    credit_desc_applied_subscription_checkout:
      "Digunakan saat pembayaran langganan",
    credit_desc_applied_subscription_payment:
      "Digunakan untuk pembayaran langganan",
    credit_desc_returned_checkout_not_started:
      "Dikembalikan karena proses pembayaran tidak dapat dimulai",
    credit_desc_returned_checkout_incomplete:
      "Dikembalikan karena proses pembayaran tidak diselesaikan",
    credit_desc_returned_payment_failed:
      "Dikembalikan karena pembayaran tertunda gagal",
    credit_desc_reversed_invoice_voided: "Dibatalkan karena faktur dibatalkan",
    credit_desc_reversed_refunded:
      "Dibatalkan karena pembelian dikembalikan dananya atau disengketakan",
    credit_desc_referral_commission: "Komisi referral dari langganan teman",
    credit_desc_reversal_crypto_overpayment:
      "Pembalikan kredit kelebihan pembayaran kripto",
    credit_desc_reversal_prepaid_residual:
      "Pembalikan kredit sisa dari pergantian paket prabayar",
    credit_desc_unused_prepaid: "Sisa waktu prabayar dari paket sebelumnya",
    credit_desc_purchased: "Membeli kredit senilai {{amount}}",
    credit_desc_referral_reversed: "Komisi referral dibatalkan: {{reason}}",
    credit_desc_install_bonus: "Bonus pemasangan aplikasi desktop",
    credit_desc_crypto_overpayment:
      "Kredit kelebihan pembayaran kripto dalam {{currency}} di {{chain}}",
    storage_limit_exceeded: "Penyimpanan Anda penuh.",
    storage_limit_description:
      "Email baru dijeda sampai Anda mengosongkan ruang. Untuk menerima email lagi, hapus beberapa email atau tingkatkan paket. Email yang sudah ada tetap aman.",
    cancel_subscription: "Batalkan langganan",
    cancel_subscription_description:
      "Langganan Anda tetap aktif hingga akhir periode penagihan saat ini. Setelah itu, akun Anda beralih ke paket Gratis.",
    keep_plan: "Pertahankan paket",
    cancelling: "Membatalkan...",
    continue_to_checkout: "Lanjutkan ke pembayaran",
    redirect_payment_description:
      "Anda akan dialihkan ke penyedia pembayaran aman kami untuk menyelesaikan pembelian.",
    billing_unavailable:
      "Pembayaran sementara tidak tersedia. Coba lagi dalam beberapa menit.",
    checkout_rate_limited:
      "Terlalu banyak percobaan. Tunggu satu menit, lalu coba lagi.",
    checkout_already_active:
      "Anda sudah memiliki langganan aktif. Segarkan halaman untuk melihatnya.",
    checkout_session_mismatch:
      "Sesi ini dimulai melalui jaringan atau browser yang berbeda. Keluar, masuk kembali, lalu coba lagi.",
    checkout_family_group_member:
      "Anda sudah menjadi anggota grup keluarga. Keluar dari grup tersebut sebelum membuat grup baru.",
    checkout_family_plan_active:
      "Paket keluarga Anda sudah aktif. Segarkan halaman untuk melihatnya.",
    checkout_crypto_open_invoice_limit:
      "Terlalu banyak faktur kripto yang masih terbuka. Selesaikan atau batalkan salah satunya, lalu coba lagi.",
    checkout_crypto_active_card:
      "Batalkan langganan kartu Anda sebelum membayar dengan kripto.",
    checkout_unpaid_subscription:
      "Faktur terakhir Anda belum dibayar. Selesaikan pembayaran di Pengaturan > Tagihan, lalu coba lagi.",
    checkout_pending_cancellation:
      "Langganan Anda dijadwalkan untuk dibatalkan. Aktifkan kembali perpanjangan sebelum mengubah paket.",
    checkout_duplicate_subscription:
      "Anda sudah memiliki langganan ini. Segarkan halaman untuk melihatnya.",
    checkout_provider_unreachable:
      "Penyedia pembayaran kami tidak merespons. Tunggu satu menit, lalu coba lagi. Tidak ada dana yang ditagih.",
    checkout_sca_required:
      "Bank Anda perlu mengonfirmasi pembayaran ini. Ikuti petunjuk dari bank, lalu coba lagi.",
    checkout_card_declined:
      "Bank Anda menolak kartu ini. Gunakan kartu lain atau hubungi bank Anda.",
    checkout_collection_failed:
      "Pembayaran tidak dapat ditagih. Perbarui metode pembayaran di Pengaturan > Tagihan, lalu coba lagi.",
    plan_not_available:
      "Paket ini sedang tidak tersedia untuk dibeli. Pilih paket lain atau coba lagi nanti.",
    failed_checkout:
      "Halaman pembayaran tidak dapat dibuka. Coba lagi. Tagihan Anda tidak berubah.",
    checkout_welcome: "Selamat datang di Aster. Langganan Anda sudah aktif.",
    card_declined_title: "Pembayaran kartu terakhir Anda gagal",
    card_declined_insufficient_funds:
      "Bank Anda menolak pembayaran karena saldo tidak mencukupi. Coba kartu lain atau bayar dengan kripto di bawah.",
    card_declined_expired_card:
      "Kartu Anda sudah kedaluwarsa. Gunakan kartu dengan tanggal kedaluwarsa yang masih berlaku atau bayar dengan kripto di bawah.",
    card_declined_card_details:
      "Salah satu detail kartu tidak cocok. Periksa nomor, tanggal kedaluwarsa, dan kode keamanan, atau bayar dengan kripto di bawah.",
    card_declined_card_not_supported:
      "Bank Anda tidak mendukung pembayaran ini. Banyak kartu prabayar tidak dapat digunakan untuk langganan. Coba kartu debit atau kredit, atau bayar dengan kripto di bawah.",
    card_declined_contact_bank:
      "Bank Anda menolak pembayaran tanpa memberi tahu alasannya. Hubungi bank atau bayar dengan kripto di bawah.",
    card_declined_authentication_required:
      "Bank Anda meminta Anda menyetujui pembayaran, tetapi pembayaran tidak disetujui. Coba lagi dan setujui saat bank meminta, atau bayar dengan kripto di bawah.",
    card_declined_try_again:
      "Bank Anda tidak dapat memproses pembayaran saat itu. Tunggu beberapa menit lalu coba lagi, atau bayar dengan kripto di bawah.",
    card_declined_limit_exceeded:
      "Pembayaran melebihi batas pengeluaran kartu Anda. Minta bank Anda menaikkan batasnya, gunakan kartu lain, atau bayar dengan kripto di bawah.",
    checkout_decline_insufficient_funds:
      "Bank Anda menolak pembayaran karena saldo tidak mencukupi. Tidak ada dana yang ditagih. Coba kartu atau metode pembayaran lain.",
    checkout_decline_expired_card:
      "Kartu ini sudah kedaluwarsa. Tidak ada dana yang ditagih. Masukkan kartu dengan tanggal kedaluwarsa yang masih berlaku atau pilih metode pembayaran lain.",
    checkout_decline_card_details:
      "Beberapa detail kartu tidak cocok dengan data di bank Anda. Periksa nomor kartu, tanggal kedaluwarsa, kode keamanan, dan kode pos, lalu coba lagi.",
    checkout_decline_card_not_supported:
      "Bank Anda tidak mengizinkan kartu ini untuk pembayaran langganan, dan banyak kartu prabayar tidak didukung. Tidak ada dana yang ditagih. Coba kartu debit atau kredit, atau pilih metode pembayaran lain.",
    checkout_decline_contact_bank:
      "Bank Anda menolak pembayaran. Tidak ada dana yang ditagih. Coba kartu atau metode pembayaran lain, atau minta bank menyetujui pembayaran ini lalu coba lagi.",
    checkout_decline_try_again:
      "Bank Anda tidak dapat memproses pembayaran saat ini. Tidak ada dana yang ditagih. Tunggu sebentar, lalu coba lagi.",
    checkout_decline_limit_exceeded:
      "Pembayaran ini melebihi batas pengeluaran kartu Anda. Tidak ada yang ditagih. Minta bank Anda menaikkan batasnya, atau coba kartu atau metode pembayaran lain.",
    checkout_decline_switch_card: "Bayar dengan kartu",
    checkout_decline_switch_wallet: "Bayar dengan Apple Pay atau Google Pay",
    checkout_decline_switch_cashapp: "Bayar dengan Cash App",
    checkout_decline_switch_crypto: "Bayar dengan kripto",
    checkout_too_many_attempts:
      "Bank Anda menolak beberapa percobaan, sehingga pembayaran untuk proses ini dijeda. Tidak ada dana yang ditagih. Tutup halaman pembayaran dan coba lagi nanti, atau bayar dengan kripto.",
    crypto_pay_button: "Bayar dengan kripto",
    crypto_summary_plan: "Paket",
    crypto_summary_addon: "Add-on",
    crypto_summary_length: "Durasi",
    crypto_modal_title: "Bayar dengan kripto",
    crypto_term_1mo: "1 bulan",
    crypto_term_3mo: "3 bulan",
    crypto_term_6mo: "6 bulan",
    crypto_term_12mo: "1 tahun",
    crypto_term_24mo: "2 tahun",
    crypto_modal_price: "{{amount}}",
    crypto_modal_confirm: "Lanjutkan ke pembayaran",
    crypto_price_unavailable:
      "Harga kripto untuk paket ini tidak tersedia. Hubungi dukungan.",
    crypto_charged_in_usd: "Ditagih dalam USD.",
    crypto_rate_notice:
      "Saat Anda memilih koin, kami mengunci kurs dan menampilkan jumlah pasti yang harus dikirim. Kurs berlaku selama 60 menit di setiap jaringan. Tidak ada dana yang diambil sampai Anda mengirim pembayaran sendiri.",
    crypto_exchange_warning:
      "Kirim pembayaran dari dompet yang Anda kendalikan. Jika Anda mengirim dana dari bursa atau layanan swap, pembayaran berasal dari alamat yang bukan milik Anda dan kami tidak dapat mencocokkannya dengan pesanan. Selesaikan pembayaran dalam batas waktu yang ditampilkan pada halaman pembayaran.",
    crypto_energy_toggle: "Penggunaan energi jaringan ini",
    crypto_energy_btc:
      "Bitcoin: diperkirakan 700 hingga 1.400 kWh per transaksi. Sumber: Cambridge Bitcoin Electricity Consumption Index, 2026.",
    crypto_energy_eth:
      "Ethereum: diperkirakan 0,01 hingga 0,05 kWh per transaksi. Jaringan yang melakukan penyelesaian di Ethereum, seperti Base, menggunakan lebih sedikit lagi. Sumber: Ethereum Foundation, mengutip CCRI, 2026.",
    crypto_energy_l2:
      "Jaringan yang menggabungkan transaksi dan menyelesaikannya bersama-sama di Ethereum, seperti Base, menggunakan energi jauh lebih sedikit daripada transaksi di jaringan utama Ethereum. Kami tidak memiliki sumber primer yang cukup kuat untuk mendukung satu angka, jadi kami tidak menerbitkannya.",
    crypto_energy_xmr:
      "Monero: menggunakan proof-of-work yang ditambang dengan prosesor umum. Kami belum menemukan angka terkini yang dapat kami pertanggungjawabkan, jadi kami tidak menerbitkannya.",
    crypto_energy_caveat:
      "Angka ini merupakan perkiraan pihak ketiga, bukan hasil pengukuran kami sendiri, dan angka per transaksi masih diperdebatkan. Kami tidak membuat klaim lingkungan untuk metode pembayaran mana pun.",
    crypto_native_continue: "Lanjutkan",
    crypto_native_choose_method: "Pilih cara pembayaran",
    crypto_native_loading_coins: "Memuat opsi pembayaran...",
    crypto_native_on_chain: "di {{chain}}",
    crypto_native_recommended: "Direkomendasikan",
    crypto_native_resume_selected: "Dipilih",
    crypto_native_status_underpaid: "Dibayar sebagian",
    crypto_native_what_happens: "Progres pembayaran",
    crypto_native_stripe_option: "Bayar dengan stablecoin",
    crypto_native_stripe_desc:
      "USDC dan stablecoin lainnya melalui pemroses pembayaran kami",
    crypto_native_too_many_open:
      "Terlalu banyak faktur kripto yang belum selesai. Selesaikan atau batalkan salah satunya terlebih dahulu.",
    crypto_native_daily_limit:
      "Anda membuat terlalu banyak faktur kripto hari ini. Coba lagi nanti.",
    crypto_native_invoice_title: "Bayar dengan {{coin}}",
    crypto_native_awaiting_body:
      "Kirim jumlah yang tepat ke alamat di bawah. Halaman ini akan diperbarui secara otomatis.",
    crypto_native_received_title: "Pembayaran diterima",
    crypto_native_received_body:
      "Jumlah penuh sudah diterima dan sedang diproses. Anda tidak perlu mengirim pembayaran lagi.",
    crypto_native_send_exactly: "Kirim tepat",
    crypto_native_send_remaining: "Kirim sisanya",
    crypto_native_to_address: "Ke alamat ini",
    crypto_native_open_wallet: "Buka di dompet",
    crypto_native_status_processing: "Sedang diproses",
    crypto_native_hint_processing:
      "Pembayaran ini sedang diproses. Halaman akan diperbarui otomatis, jadi Anda tidak perlu melakukan apa pun.",
    crypto_native_copy_invoice_ref: "Salin referensi faktur",
    crypto_native_no_wallet_handler:
      "Tidak ada aplikasi dompet yang terbuka. Salin alamat ini dan tempelkan ke dompet Anda.",
    crypto_native_copied: "Disalin ke papan klip",
    crypto_native_network_warning:
      "Kirim hanya {{coin}} melalui jaringan {{chain}}. Mengirim aset lain atau menggunakan jaringan berbeda akan mengakibatkan hilangnya dana.",
    crypto_native_usd_value_label: "Jumlah yang harus dibayar",
    crypto_native_usd_total_label: "Total faktur",
    crypto_native_rate_locked:
      "Kurs Anda terkunci sampai faktur ini kedaluwarsa.",
    crypto_native_rate_label: "Kurs",
    crypto_native_last_checked_label: "Terakhir diperiksa",
    crypto_native_rate_value: "Kurs yang digunakan: 1 {{coin}} = {{rate}}",
    crypto_native_commit_notice:
      "Pilih koin untuk mengunci kurs. Setelah itu, Anda mengirim pembayaran sendiri dari dompet milik Anda.",
    crypto_native_expires_in: "Kedaluwarsa dalam {{time}}",
    crypto_native_status_awaiting: "Menunggu pembayaran",
    crypto_native_status_detected: "Pembayaran terdeteksi",
    crypto_native_status_confirming: "Mengonfirmasi ({{current}}/{{required}})",
    crypto_native_status_confirming_short: "Mengonfirmasi",
    crypto_native_status_credited: "Pembayaran diterima",
    crypto_native_underpaid_body:
      "Kami menerima {{received}} dari {{expected}} {{coin}}. Kirim sisa {{remaining}} {{coin}} ke alamat yang sama untuk menyelesaikan faktur ini.",
    crypto_native_manual_review: "Sedang ditinjau",
    crypto_native_manual_review_body:
      "Pembayaran Anda perlu diperiksa secara manual. Kredit akan ditambahkan ke akun Anda sebentar lagi.",
    crypto_native_transaction: "Transaksi",
    crypto_native_refund_notice:
      "Jika Anda mengirim lebih dari jumlah yang harus dibayar, sisanya akan ditambahkan ke saldo akun Aster Anda dalam dolar AS.",
    crypto_native_cancel_invoice: "Batalkan faktur ini",
    crypto_native_cancel_failed:
      "Faktur ini tidak dapat dibatalkan. Coba lagi.",
    crypto_native_cancel_has_payment:
      "Faktur ini sudah menerima pembayaran, sehingga tidak dapat dibatalkan lagi.",
    crypto_native_paid_title: "Pembayaran selesai",
    crypto_native_paid_body: "Paket Anda sekarang aktif. Terima kasih.",
    crypto_native_paid_body_addon:
      "Add-on penyimpanan Anda sekarang aktif. Terima kasih.",
    crypto_native_go_to_inbox: "Buka kotak masuk",
    crypto_native_view_billing: "Kembali ke tagihan",
    crypto_native_invoice_cancelled: "Faktur dibatalkan",
    crypto_native_expired_title: "Faktur ini sudah kedaluwarsa",
    crypto_native_expired_body:
      "Kurs berubah, sehingga periode pembayaran ini sudah berakhir. Mulai pembayaran baru untuk melanjutkan.",
    crypto_native_cancelled_body:
      "Pembayaran ini dibatalkan. Tidak ada dana yang ditagih. Anda dapat memulai pembayaran baru kapan saja.",
    crypto_native_start_new_payment: "Mulai pembayaran baru",
    crypto_native_check_now: "Periksa sekarang",
    crypto_native_checking: "Memeriksa",

    crypto_native_check_no_change:
      "Pembayaran Anda belum terlihat, tetapi kami terus memantaunya.",
    crypto_native_check_updated: "Status pembayaran diperbarui: {{status}}",
    crypto_native_check_failed:
      "Tidak dapat terhubung ke jaringan. Pembayaran Anda tidak terpengaruh. Coba lagi sebentar.",
    crypto_native_last_checked: "Terakhir diperiksa pada {{time}}",
    crypto_native_copy_amount: "Salin jumlah",
    crypto_native_copy_address: "Salin alamat",
    crypto_native_verify_address:
      "Sebelum mengirim, cocokkan alamat di layar dompet Anda dengan alamat yang ditampilkan di sini. Hanya alamat ini yang dipantau untuk pesanan Anda.",
    crypto_native_fee_headroom:
      "Jika dompet memotong biaya jaringan dari jumlah yang Anda masukkan, tambahkan sedikit agar jumlah penuh diterima.",
    crypto_native_network_only:
      "Kirim hanya {{coin}} melalui jaringan {{chain}}",
    crypto_native_tip_unrecoverable:
      "Dana yang dikirim melalui jaringan lain tidak dapat dipulihkan.",
    crypto_native_tip_check_address:
      "Periksa alamat di dompet Anda sebelum mengirim.",
    crypto_native_tip_fee:
      "Jika dompet memotong biaya dari jumlah yang Anda masukkan, kirim sedikit lebih banyak.",
    crypto_native_expired_do_not_send:
      "Jangan kirim dana ke alamat pada faktur ini. Dana yang dikirim sekarang harus diperiksa secara manual sebelum dapat dikreditkan.",
    crypto_native_not_found: "Faktur ini tidak ditemukan",
    crypto_native_unavailable: "Pembayaran tidak dapat dimuat",
    crypto_native_unavailable_body:
      "Tidak dapat terhubung ke server. Periksa koneksi, lalu coba lagi. Pembayaran Anda tidak terpengaruh.",
    crypto_native_pending_banner:
      "Ada pembayaran kripto yang sedang berlangsung",
    crypto_native_pending_banner_action: "Lanjutkan pembayaran",
    crypto_native_pending_banner_multi:
      "Ada {{count}} pembayaran kripto yang sedang berlangsung",
    crypto_native_back_hint:
      "Faktur ini masih terbuka. Anda dapat melanjutkannya kapan saja dari bagian Tagihan.",
    crypto_native_scan_hint: "Pindai dengan aplikasi dompet Anda",
    crypto_native_scan_hint_address_only:
      "Pindai dengan aplikasi dompet, lalu masukkan {{amount}} secara manual",
    crypto_native_network_label: "Jaringan",
    crypto_native_confirmations_label: "Konfirmasi",
    crypto_native_confirmations_value: "{{current}} dari {{required}}",
    crypto_native_received_label: "Jumlah yang sudah diterima",
    crypto_native_invoice_ref_label: "Faktur",
    crypto_native_paying_with_label: "Membayar dengan",
    crypto_native_cancel_confirm_title: "Batalkan faktur ini?",
    crypto_native_cancel_confirm_body:
      "Alamat pembayaran tidak lagi dipantau. Jangan kirim dana ke alamat tersebut setelah pembatalan. Anda dapat memulai pembayaran baru kapan saja.",
    crypto_native_hint_awaiting:
      "Kami memeriksa jaringan untuk menemukan transaksi Anda secara otomatis.",
    crypto_native_hint_detected:
      "Transaksi Anda sudah masuk ke jaringan dan sedang menunggu untuk dimasukkan ke blok.",
    crypto_native_hint_confirming:
      "Menunggu konfirmasi jaringan. Paket Anda akan aktif setelah semua konfirmasi selesai.",
    crypto_native_hint_confirming_addon:
      "Menunggu konfirmasi jaringan. Add-on penyimpanan Anda akan aktif setelah semua konfirmasi selesai.",
    crypto_native_hint_credited: "Terkonfirmasi. Paket Anda sudah aktif.",
    crypto_native_hint_credited_addon:
      "Terkonfirmasi. Add-on penyimpanan Anda sudah aktif.",
    crypto_native_time_remaining: "Sisa waktu",
    crypto_native_expiring_soon:
      "Waktu tersisa kurang dari 5 menit. Jika periode ini berakhir sebelum pembayaran diterima, Anda dapat memulai pembayaran baru dengan kurs saat itu.",
    crypto_native_hint_underpaid:
      "Kirim sisa jumlah yang ditampilkan di atas ke alamat yang sama untuk menyelesaikan pembayaran.",
    crypto_native_hint_manual_review:
      "Tim kami sedang memeriksa pembayaran ini. Anda tidak perlu melakukan tindakan lain.",
    crypto_native_connection_lost:
      "Koneksi terputus. Mencoba kembali secara otomatis.",
    crypto_native_coins_unavailable:
      "Opsi pembayaran kripto tidak dapat dimuat.",
    crypto_native_copy_tx_hash: "Salin hash transaksi",
    crypto_native_expiry_progress: "Sisa waktu sebelum faktur ini kedaluwarsa",
    crypto_native_confirmations_progress: "Konfirmasi jaringan",
    crypto_paid_until: "Dibayar hingga {{date}} (kripto)",
    crypto_no_renew_notice:
      "Pembelian dengan kripto tidak diperpanjang otomatis.",
    special_offer_crypto_one_payment:
      "Diskon {{percent}}% hanya berlaku untuk pembayaran ini. Pembayaran kripto berikutnya menggunakan harga normal. Untuk mendapatkan diskon selama setahun penuh, pilih durasi 12 bulan.",
    crypto_renew_link: "Perpanjang dengan kripto",
    crypto_success_toast: "Pembayaran kripto diterima. Paket Anda sudah aktif.",
    crypto_cancelled_toast: "Pembayaran kripto dibatalkan.",
    failed_billing_portal:
      "Portal tagihan tidak dapat dibuka. Coba lagi. Paket Anda tidak berubah.",
    subscription_cancelled:
      "Langganan dibatalkan. Langganan tetap aktif hingga akhir periode penagihan.",
    failed_cancel_subscription:
      "Langganan tidak dapat dibatalkan. Coba lagi. Paket Anda masih aktif.",
    subscription_reactivated: "Langganan diaktifkan kembali",
    failed_reactivate: "Paket tidak dapat diaktifkan kembali. Coba lagi.",
    payment_failed_warning:
      "Tagihan terakhir ke metode pembayaran Anda gagal. Agar paket tetap aktif, perbarui metode pembayaran di Pengaturan > Tagihan. Email Anda tidak terpengaruh.",
    grace_period_remaining:
      "Anda memiliki {{days}} hari untuk memperbarui metode pembayaran sebelum paket beralih ke Gratis.",
    update_payment_method: "Perbarui metode pembayaran",
    payment_past_due_pay_body:
      "Bayar tagihan yang terbuka untuk mempertahankan {{plan}}. Anda dapat membayar dengan kartu apa pun, dan email Anda tidak terpengaruh.",
    payment_past_due_pay_body_days:
      "Bayar tagihan yang terbuka dalam {{days}} hari untuk mempertahankan {{plan}}. Setelah itu, paket Anda beralih ke Free. Anda dapat membayar dengan kartu apa pun, dan email Anda tidak terpengaruh.",
    currency: "Mata uang",
    select_currency: "Pilih mata uang",
    prices_in_usd_note:
      "Harga ditampilkan dalam USD. Jumlah akhir ditentukan saat pembayaran.",
    prices_converted_note:
      "Harga dikonversi dari dolar AS dan bersifat perkiraan. Jumlah pasti, termasuk biaya konversi, akan ditampilkan saat pembayaran.",
    switch_to_yearly: "Beralih ke tahunan",
    switch_to_monthly: "Beralih ke bulanan",
    switch_billing_confirm: "Ubah siklus penagihan",
    switch_billing_description:
      "Siklus penagihan berubah seketika. Kredit atau tagihan prorata akan diterapkan pada faktur berikutnya.",
    switch_billing_savings:
      "Beralih ke penagihan tahunan menghemat {{amount}} per tahun.",
    plan_change_confirm_title: "Konfirmasikan perubahan paket",
    plan_change_confirm_description:
      "Tingkatkan ke {{plan}}. Sisa waktu paket saat ini akan dikreditkan ke paket baru.",
    plan_change_credit: "Kredit dari paket saat ini",
    yearly_switch_description:
      "Paket Anda kini beralih ke penagihan tahunan. Hari ini Anda membayar harga tahunan, dikurangi kredit untuk sisa bulan ini yang belum terpakai.",
    yearly_switch_credit: "Kredit untuk sisa bulan ini",
    yearly_switch_discount_ends:
      "Diskon Anda saat ini tidak berlaku untuk penagihan tahunan, jadi jumlah di atas tidak termasuk diskon tersebut.",
    yearly_switch_preview_failed:
      "Jumlah yang harus dibayar hari ini tidak dapat dimuat. Tutup jendela ini dan coba lagi.",
    plan_change_due_today: "Harus dibayar hari ini",
    plan_change_preview_failed: "Rincian harga tidak dapat dimuat. Coba lagi.",
    plan_change_confirm_button: "Konfirmasi dan bayar",
    plan_change_confirming: "Memproses...",
    promo_error_invalid:
      "Kode promo tidak valid. Periksa kodenya, lalu coba lagi.",
    promo_error_expired:
      "Kode promo sudah kedaluwarsa atau tidak lagi tersedia.",
    promo_error_not_for_plan:
      "Kode promo ini tidak berlaku untuk paket tersebut.",
    promo_error_not_for_plan_change:
      "Kode promo ini tidak dapat digunakan saat Anda mengubah paket.",
    promo_error_discount_active:
      "Langganan Anda sudah memiliki diskon, sehingga Anda tidak dapat menambahkan kode promo lain.",
    promo_error_same_plan:
      "Anda sudah menggunakan paket ini. Kode promo berlaku saat Anda beralih ke paket lain.",
    promo_error_not_upgrade:
      "Kode promo hanya berlaku saat Anda meningkatkan ke paket yang lebih tinggi.",
    promo_error_card_only:
      "Kode promo ini hanya berlaku untuk pembayaran dengan kartu.",
    promo_error_with_credits:
      "Anda tidak dapat menggunakan kode promo dan kredit akun dalam pembayaran yang sama.",
    promo_error_not_for_addon: "Kode promo tidak dapat digunakan untuk add-on.",
    promo_error_generic:
      "Kode promo tidak dapat diperiksa. Coba lagi sebentar.",
    plan_change_discount_amount: "Diskon {{amount}}",
    plan_change_discount_once: "Diskon {{discount}} untuk pembayaran ini",
    plan_change_discount_forever: "Diskon {{discount}} untuk setiap pembayaran",
    plan_change_discount_months: "Diskon {{discount}} selama {{count}} bulan",
    plan_change_discount_months_one:
      "Diskon {{discount}} selama {{count}} bulan",
    plan_change_discount_months_other:
      "Diskon {{discount}} selama {{count}} bulan",
    plan_change_discount_label: "Kode promo {{code}}",
    plan_change_price_before_discount: "Harga sebelum diskon",
    plan_change_promo_applied:
      "{{code}} diterapkan. Anda menghemat {{amount}} hari ini.",
    plan_change_promo_remove: "Hapus",
    family_plan_title: "Paket keluarga",
    family_plan_subtitle: "Kelola anggota dan penyimpanan grup keluarga",
    family_members: "Anggota",
    family_storage_pool: "Kumpulan penyimpanan",
    family_storage_allocated: "{{used}} dari {{total}} dialokasikan",
    family_invite_member: "Undang anggota",
    family_invite_link: "Salin tautan undangan",
    family_invite_by_email: "Undang melalui email",
    family_invite_email_placeholder: "member@example.com",
    family_invite_storage: "Penyimpanan untuk anggota ini",
    family_invite_send: "Kirim undangan",
    family_invite_copy_link: "Salin tautan",
    family_invite_sent: "Undangan terkirim",
    family_invite_link_copied: "Tautan undangan disalin",
    family_invite_expires: "Kedaluwarsa {{date}}",
    family_invite_pending: "Menunggu",
    family_invite_revoke: "Cabut",
    family_invitations_heading: "Undangan paket keluarga",
    family_invitation_message:
      "{{ name }} mengundang Anda bergabung dengan paket {{ plan }}",
    family_invitation_accept: "Terima",
    family_invitation_decline: "Tolak",
    family_invitation_join: "Gabung ke paket",
    family_invitation_joined: "Anda bergabung dengan paket {{ plan }}",
    family_invitation_declined: "Undangan ditolak",
    family_invitation_changed:
      "Undangan ini berubah. Tinjau undangan, lalu coba lagi.",
    family_invitation_retry:
      "Aster tidak dapat dihubungi. Periksa koneksi Anda, lalu coba lagi.",
    family_invitation_gone:
      "Undangan ini sudah kedaluwarsa, dibatalkan, atau sudah digunakan. Minta pemilik paket mengirim undangan baru.",
    family_invitation_full:
      "Tidak ada tempat lagi di paket ini. Minta {{ name }} menyediakan tempat, lalu coba lagi.",
    family_invitation_unavailable:
      "Anda tidak dapat bergabung dengan paket ini sekarang. Tanyakan detailnya kepada {{ name }}.",
    family_invitation_other_family:
      "Anda sudah berada di paket keluarga milik {{ name }}. Untuk menerima undangan ini, keluar dari paket itu terlebih dahulu.",
    family_invitation_own_family:
      "Anda sudah memiliki paket keluarga sendiri. Untuk menerima undangan ini, alihkan atau batalkan paket Anda terlebih dahulu.",
    family_invitation_not_eligible:
      "Kotak surat bersama tidak dapat bergabung dengan paket keluarga. Untuk menerima undangan ini, gunakan akun pribadi Anda.",
    family_invitation_other_account_title: "Undangan ini untuk akun lain",
    family_invitation_other_account:
      "Anda masuk sebagai {{ email }}. Untuk bergabung, beralih ke akun yang diundang.",
    family_invitation_switch: "Beralih ke {{ email }}",
    family_invitation_use_another: "Gunakan akun lain",
    family_invitation_already_member: "Anda sudah berada di paket keluarga ini",
    family_invitation_signed_out:
      "Untuk bergabung, masuk atau buat akun. Anda ditambahkan ke paket segera setelah masuk.",
    family_invitation_confirm_title: "Gabung ke paket {{ plan }}?",
    family_invitation_ends_card:
      "Paket {{ plan }} Anda berakhir begitu Anda bergabung, dan Anda tidak ditagih lagi. Sisa waktunya tidak dikembalikan.",
    family_invitation_ends_app_store:
      "Paket {{ plan }} Anda berakhir begitu Anda bergabung. Langganan App Store Anda tidak dibatalkan, jadi batalkan di App Store untuk menghentikan tagihan berikutnya.",
    family_invitation_ends_google_play:
      "Paket {{ plan }} Anda berakhir begitu Anda bergabung. Langganan Google Play Anda tidak dibatalkan, jadi batalkan di Google Play untuk menghentikan tagihan berikutnya.",
    family_invitation_ends_prepaid:
      "Paket {{ plan }} Anda berakhir begitu Anda bergabung. Sisa waktu prabayar hangus dan tidak dikembalikan.",
    family_invitation_ends_lifetime:
      "Paket {{ plan }} seumur hidup Anda berakhir begitu Anda bergabung dan tidak dikembalikan.",
    family_invitation_shares_address:
      "{{ name }} akan melihat alamat utama Anda, {{ email }}.",
    family_invitation_open_link:
      "Tautan ini hanya berfungsi sekali. Jika Anda bergabung, tautan digunakan untuk {{ email }}.",
    family_invitation_two_factor:
      "Keluarga ini mewajibkan autentikasi dua faktor. Jika milik Anda nonaktif, aktifkan setelah bergabung.",
    family_invitation_info_title: "Arti bergabung",
    family_invitation_info_features:
      "Anda mendapatkan fitur paket di akun Anda sendiri, dan pemilik paket yang membayarnya.",
    family_invitation_info_visible:
      "Pemilik paket melihat alamat utama Anda, kapan Anda bergabung, berapa banyak penyimpanan yang Anda gunakan, dan apakah autentikasi dua faktor aktif. Anggota lain melihat hal yang sama, kecuali autentikasi dua faktor.",
    family_invitation_info_private:
      "Pemilik paket tidak dapat membaca email atau melihat kata sandi Anda.",
    family_invitation_info_rules:
      "Pemilik paket dapat menetapkan aturan keamanan dan memilih berapa lama spam dan sampah disimpan.",
    family_invitation_info_paid_plan:
      "Jika Anda sudah membayar suatu paket, paket itu berakhir begitu Anda bergabung, dan sisa waktunya tidak dikembalikan dananya. Jika Anda berlangganan melalui App Store atau Google Play, batalkan juga langganannya di sana, karena bergabung tidak membatalkannya.",
    family_invitation_storage: "Termasuk penyimpanan {{ size }} untuk Anda",
    family_invitation_storage_shared: "Termasuk penyimpanan bersama",
    family_invite_self:
      "Anda tidak dapat mengundang diri sendiri. Masukkan alamat orang lain.",
    family_invite_member_exists:
      "Orang ini sudah berada di paket keluarga Anda.",
    family_join_benefits_heading: "Yang Anda dapatkan",
    family_join_benefit_private_inbox:
      "Kotak masuk pribadi terenkripsi milik Anda",
    family_join_benefit_separate: "Terpisah dari anggota keluarga lainnya",
    family_join_benefit_e2e: "Email terenkripsi ujung ke ujung",
    family_join_benefit_no_tracking: "Tanpa iklan, tanpa pelacakan",
    family_join_signed_in_as: "Masuk sebagai {{ email }}",
    family_join_invalid_title: "Undangan ini tidak tersedia",
    family_join_terms_prefix: "Dengan bergabung, Anda menyetujui",
    family_join_terms_link: "Ketentuan Layanan",
    family_join_terms_and: "dan",
    family_join_privacy_link: "Kebijakan Privasi",
    family_member_owner: "Pemilik",
    family_member_member: "Anggota",
    family_member_grace: "Masa tenggang",
    family_member_storage: "{{used}} dari {{limit}} digunakan",
    family_remove_member: "Hapus anggota",
    family_remove_confirm_title: "Hapus {{name}}?",
    family_remove_confirm_body:
      "{{name}} tetap memiliki akses selama 30 hari sebelum paketnya beralih ke Gratis. Email dan datanya tetap menjadi miliknya.",
    family_remove_confirm_action: "Hapus anggota",
    family_transfer_admin: "Alihkan administrator",
    family_transfer_confirm_title: "Alihkan administrator kepada {{name}}?",
    family_transfer_confirm_body:
      "{{name}} menjadi pemilik grup dan mengelola tagihan. Anda menjadi anggota biasa.",
    family_transfer_confirm_action: "Alihkan administrator",
    family_leave: "Keluar dari paket keluarga",
    family_leave_confirm_title: "Keluar dari paket keluarga?",
    family_leave_confirm_body:
      "Anda tetap memiliki akses selama 30 hari sebelum paket Anda beralih ke Gratis. Email dan data tetap menjadi milik Anda.",
    family_leave_confirm_action: "Keluar",
    family_join_title: "Bergabung dengan paket keluarga Aster Mail",
    family_join_create_account: "Buat akun dan bergabung",
    family_join_login: "Masuk dan bergabung",
    invite_title_named: "{{ name }} mengundang Anda ke Aster",
    invite_title_generic: "Anda diundang ke Aster",
    invite_subtitle:
      "Email dan kalender privat dengan enkripsi ujung ke ujung. Hanya Anda yang memegang kuncinya, sehingga tidak seorang pun, termasuk kami, dapat membaca email Anda.",
    invite_storage_line:
      "Anda berdua mendapatkan tambahan penyimpanan {{ amount }}",
    invite_storage_note:
      "Daftar melalui tautan ini. Penyimpanan akan ditambahkan ke kedua akun setelah Anda mulai menggunakan akun Anda.",
    invite_discount_line:
      "Daftar sekarang dan dapatkan diskon {{ percent }}% untuk paket pertama Anda.",

    invite_discount_note:
      "Tambahan diskon {{ percent }}% jika Anda meningkatkan paket nanti.",
    invite_benefits_heading: "Yang Anda dapatkan",
    invite_benefit_zero_access: "Email dan kalender terenkripsi ujung ke ujung",
    invite_benefit_no_ads:
      "Tanpa iklan, tanpa pelacakan, dan tanpa penjualan data",
    invite_benefit_open_source:
      "Kode sumber terbuka yang dapat ditinjau siapa saja",
    invite_cta_create_account: "Klaim diskon {{ percent }}% saya",
    invite_cta_create_account_storage: "Buat akun gratis saya",
    invite_cta_sign_in: "Sudah punya akun? Masuk",
    invite_not_found_title: "Tautan undangan ini tidak tersedia",
    invite_not_found_body:
      "Tautan mungkin sudah kedaluwarsa atau tidak benar. Anda tetap dapat membuat akun Aster Mail gratis.",
    invite_not_found_cta_register: "Buat akun",
    invite_not_found_cta_sign_in: "Masuk",
    family_plan_grace:
      "Paket ini sedang dalam masa tenggang dan akan berakhir pada {{date}}.",
    family_storage_edit: "Edit penyimpanan",
    family_storage_save: "Simpan",
    family_seats_used: "{{used}} dari {{max}} kursi digunakan",
    plan_type_individual: "Perorangan",
    plan_type_family: "Keluarga",
    family_duo_tagline: "2 anggota - pasangan",
    family_plan_tagline: "Hingga 6 anggota",
    family_shared_aliases: "Alias keluarga bersama",
    family_feat_members_2: "2 anggota dengan akun terpisah",
    family_feat_members_6: "Hingga 6 anggota dengan akun terpisah",
    family_feat_everything_nova: "Semua fitur Nova untuk setiap anggota",
    family_feat_everything_supernova:
      "Semua fitur Supernova untuk setiap anggota",
    family_feat_pool_1tb:
      "Penyimpanan bersama 1 TB, dialokasikan secara privat per anggota",
    family_feat_pool_3tb:
      "Penyimpanan bersama 3 TB, dialokasikan secara privat per anggota",
    family_feat_invite: "Undang melalui tautan atau email",
    family_feat_domain_sharing: "Berbagi domain antaranggota",
    family_feat_security_policies: "Kebijakan keamanan (wajibkan 2FA)",
    family_feat_admin_transfer: "Alihkan peran administrator",
    family_feat_org_groups: "Grup organisasi dan milis distribusi",
    family_feat_activity_log: "Log aktivitas dan jejak audit",
    family_feat_org_filters: "Filter email untuk seluruh organisasi",
    family_feat_retention: "Kebijakan retensi data",
    family_feat_storage_controls: "Kontrol penyimpanan per anggota",
    family_admin_controls: "Kontrol penyimpanan administrator per anggota",
    family_tab_overview: "Ringkasan",
    family_tab_members: "Anggota",
    family_tab_groups: "Grup",
    family_tab_activity: "Aktivitas",
    family_tab_filters: "Filter",
    family_tab_domains: "Domain",
    family_tab_security: "Keamanan",
    family_tab_retention: "Retensi",
    family_groups_empty: "Belum ada grup.",
    family_groups_create: "Buat",
    family_groups_name_placeholder: "Nama grup",
    family_groups_email_prefix_placeholder: "Awalan email (opsional)",
    family_groups_no_members: "Belum ada anggota.",
    family_groups_add_member: "Tambahkan anggota",
    family_groups_created: "Grup dibuat",
    family_groups_deleted: "Grup dihapus",
    family_groups_member_added: "Anggota ditambahkan",
    family_groups_member_removed: "Anggota dihapus",
    family_groups_load_failed: "Grup tidak dapat dimuat. Coba lagi.",
    family_groups_create_failed: "Grup tidak dapat dibuat. Coba lagi.",
    family_groups_delete_failed: "Grup tidak dapat dihapus. Coba lagi.",
    family_activity_events: "{{count}} peristiwa",
    family_activity_events_plural: "{{count}} peristiwa",
    family_activity_all_events: "Semua peristiwa",
    family_activity_empty: "Belum ada aktivitas.",
    family_activity_load_more: "Muat lebih banyak",
    family_activity_load_failed: "Aktivitas tidak dapat dimuat. Coba lagi.",
    family_filters_subtitle:
      "Filter berlaku untuk kotak masuk semua anggota keluarga.",
    family_filters_new: "Filter baru",
    family_filters_name_placeholder: "Nama filter",
    family_filters_value_placeholder: "Nilai (domain, email, kata kunci)",
    family_filters_field_from: "Pengirim (dari)",
    family_filters_field_to: "Penerima (kepada)",
    family_filters_field_domain: "Domain",
    family_filters_field_subject: "Subjek",
    family_filters_action_trash: "Pindahkan ke Sampah",
    family_filters_action_block: "Blokir",
    family_filters_action_archive: "Arsipkan",
    family_filters_action_mark_read: "Tandai sudah dibaca",
    family_filters_create: "Buat filter",
    family_filters_empty: "Belum ada filter organisasi.",
    family_filters_created: "Filter dibuat",
    family_filters_deleted: "Filter dihapus",
    family_filters_load_failed: "Filter tidak dapat dimuat. Coba lagi.",
    family_filters_create_failed: "Filter tidak dapat dibuat. Coba lagi.",
    family_domains_subtitle:
      "Bagikan domain khusus agar anggota keluarga dapat membuat alias di domain tersebut.",
    family_domains_empty:
      "Tidak ditemukan domain khusus. Anggota dapat menambahkan domain melalui pengaturan Alias dan domain.",
    family_domains_share: "Bagikan",
    family_domains_shared: "Domain dibagikan",
    family_domains_share_failed: "Domain tidak dapat dibagikan. Coba lagi.",
    family_domains_load_failed: "Domain tidak dapat dimuat. Coba lagi.",
    family_domains_select_member: "Pilih anggota...",
    family_security_require_2fa: "Wajibkan autentikasi dua faktor",
    family_security_require_2fa_hint:
      "Semua anggota harus mengaktifkan 2FA untuk mengakses akun mereka",
    family_security_allow_imap: "Izinkan akses IMAP/SMTP",
    family_security_allow_imap_hint:
      "Anggota dapat menghubungkan klien email pihak ketiga melalui Aster Bridge",
    family_security_block_forwarding: "Blokir penerusan eksternal",
    family_security_block_forwarding_hint:
      "Cegah anggota meneruskan email secara otomatis ke luar keluarga",
    family_security_grace_label: "Masa tenggang untuk anggota baru",
    family_security_grace_hint:
      "Jumlah hari sebelum 2FA diwajibkan setelah bergabung",
    family_security_max_sessions: "Maksimum sesi aktif per anggota",
    family_security_max_sessions_hint:
      "Batasi jumlah perangkat yang dapat masuk secara bersamaan. Kosongkan untuk tanpa batas.",
    family_security_session_timeout: "Keluar otomatis setelah",
    family_security_session_timeout_hint:
      "Keluarkan anggota setelah tidak aktif selama N jam.",
    family_security_save: "Simpan kebijakan keamanan",
    family_security_saved: "Kebijakan keamanan disimpan",
    family_security_save_failed:
      "Kebijakan keamanan tidak dapat disimpan. Coba lagi.",
    family_security_load_failed:
      "Pengaturan keamanan tidak dapat dimuat. Coba lagi.",
    family_security_compliance: "Kepatuhan anggota",
    family_security_warning_2fa:
      "{{count}} anggota belum mengaktifkan autentikasi dua faktor",
    family_security_warning_2fa_plural:
      "{{count}} anggota belum mengaktifkan 2FA",
    family_retention_subtitle:
      "Musnahkan pesan lama secara otomatis setelah jumlah hari tertentu. Kosongkan untuk menyimpannya selamanya.",
    family_retention_trash: "Sampah",
    family_retention_trash_hint: "Hapus email di Sampah secara otomatis",
    family_retention_spam: "Spam",
    family_retention_spam_hint: "Hapus spam secara otomatis (default 30 hari)",
    family_retention_sent: "Terkirim",
    family_retention_sent_hint: "Hapus email terkirim secara otomatis",
    family_retention_all_mail: "Semua email",
    family_retention_all_mail_hint: "Batas maksimum untuk semua pesan",
    family_retention_enforce: "Terapkan untuk semua anggota",
    family_retention_enforce_hint:
      "Terapkan kebijakan ini ke setiap akun dalam keluarga",
    family_retention_save: "Simpan kebijakan retensi",
    family_retention_saved: "Kebijakan retensi disimpan",
    family_retention_save_failed:
      "Kebijakan retensi tidak dapat disimpan. Coba lagi.",
    family_retention_load_failed:
      "Pengaturan retensi tidak dapat dimuat. Coba lagi.",
    fam_org_tab_overview: "Ringkasan",
    fam_org_tab_members: "Anggota",
    fam_kids_tab: "Anak",
    fam_kids_title: "Alamat khusus untuk anak",
    fam_kids_subtitle:
      "Cadangkan alamat untuk anak Anda sekarang, lalu biarkan mereka menyelesaikan penyiapan nanti dengan kata sandi sendiri.",
    fam_kids_seats_used: "{{used}} dari {{max}} kursi keluarga digunakan",
    fam_kids_reserve_btn: "Cadangkan alamat",
    fam_kids_seats_full:
      "Grup keluarga Anda sudah penuh. Kosongkan satu kursi untuk mencadangkan alamat lain.",
    fam_kids_empty: "Belum ada alamat yang dicadangkan.",
    fam_kids_username_label: "Alamat",
    fam_kids_username_ph: "nama pengguna anak",
    fam_kids_info_title: "Alamat anak yang dicadangkan",
    fam_kids_info_desc:
      "Alamat ini dicadangkan untuk anak Anda dan diblokir agar tidak digunakan orang lain. Nantinya, anak Anda atau Anda dapat menyelesaikan penyiapan dengan kata sandi privat. Ini akan membuat akun sungguhan dengan enkripsi tanpa akses penyedia yang otomatis bergabung ke keluarga Anda.",
    fam_kids_nickname_label: "Nama panggilan (opsional)",
    fam_kids_nickname_ph: "misalnya, Johnny",
    fam_kids_storage_label: "Penyimpanan untuk alamat ini",
    fam_kids_checking: "Memeriksa ketersediaan...",
    fam_kids_available: "Tersedia",
    fam_kids_taken: "Sudah digunakan",
    fam_kids_reserved_taken: "Sudah dicadangkan",
    fam_kids_invalid: "Nama pengguna tidak valid",
    fam_kids_consent_label:
      "Saya mengonfirmasi bahwa saya adalah orang tua atau wali sah anak ini dan menyetujui pembuatan akun untuknya.",
    fam_kids_consent_required:
      "Konfirmasikan persetujuan orang tua untuk melanjutkan.",
    fam_kids_link_hint:
      "Siapa pun yang memiliki tautan klaim dapat menyiapkan alamat ini. Bagikan hanya kepada anak Anda, dan buat ulang tautan jika bocor.",
    fam_kids_create: "Cadangkan",
    fam_kids_creating: "Mencadangkan...",
    fam_kids_cancel: "Batal",
    fam_kids_created: "Alamat dicadangkan · tautan klaim disalin",
    fam_kids_address_reserved: "Alamat dicadangkan",
    fam_kids_create_failed:
      "Alamat tersebut tidak dapat dicadangkan. Coba lagi.",
    fam_kids_copy_link: "Salin tautan klaim",
    fam_kids_link_copied: "Tautan klaim disalin",
    fam_kids_regenerate: "Buat ulang tautan",
    fam_kids_regenerated: "Tautan klaim baru dibuat",
    fam_kids_setup_now: "Siapkan sekarang",
    fam_kids_release: "Lepaskan",
    fam_kids_released: "Reservasi dilepaskan",
    fam_kids_release_confirm:
      "Lepaskan alamat yang dicadangkan ini? Alamat akan tersedia kembali untuk semua orang.",
    fam_kids_status_reserved: "Dicadangkan",
    fam_kids_status_claimed: "Aktif",
    fam_kids_claimed_active:
      "Akun selesai disiapkan dan bergabung dengan keluarga",
    fam_kids_load_failed: "Reservasi tidak dapat dimuat. Coba lagi.",
    fam_kids_claim_setup_for: "Menyiapkan {{address}}",
    fam_kids_claim_intro:
      "Pilih kata sandi untuk menyelesaikan penyiapan alamat keluarga ini.",
    fam_kids_claim_invalid_title: "Tautan ini tidak lagi valid",
    fam_kids_claim_invalid_body:
      "Tautan klaim sudah kedaluwarsa, pernah digunakan, atau telah dicabut. Minta pemilik keluarga membuat tautan baru.",
    fam_kids_claim_signed_in_title: "Anda masuk ke akun lain",
    fam_kids_claim_signed_in_body:
      "Tautan ini menyiapkan akun anak yang baru. Buka tautan dalam jendela privat atau penyamaran, atau salin ke perangkat anak Anda.",
    fam_kids_release_modal_title: "Lepaskan alamat ini?",
    fam_kids_release_modal_body:
      "{{address}} akan tersedia untuk didaftarkan siapa saja. Tindakan ini tidak dapat dibatalkan.",
    fam_kids_release_btn: "Lepaskan",
    fam_org_tab_groups: "Grup",
    fam_org_tab_activity: "Aktivitas",
    fam_org_tab_filters: "Filter",
    fam_org_tab_domains: "Domain",
    fam_org_tab_security: "Keamanan",
    fam_org_tab_retention: "Retensi data",
    fam_org_groups_name_placeholder: "Nama grup",
    fam_org_groups_prefix_placeholder: "Awalan",
    fam_org_groups_domain_placeholder: "Pilih domain",
    fam_org_groups_create: "Buat",
    fam_org_groups_info_title: "Grup organisasi",
    fam_org_groups_info_desc:
      "Grup menggabungkan beberapa anggota di bawah satu alamat bersama. Email yang dikirim ke alamat grup akan diterima semua anggotanya. Ini cocok untuk kotak masuk bersama seperti keluarga@ atau orangtua@. Awalan email bersifat opsional.",
    fam_org_groups_prefix_hint:
      "Masukkan awalan untuk menetapkan alamat email grup",
    fam_org_groups_address_preview: "Alamat grup: ",
    fam_org_groups_address_in_use:
      "Alamat tersebut sudah digunakan oleh alias atau grup lain",
    fam_org_groups_empty_title: "Belum ada grup",
    fam_org_groups_empty_desc:
      "Buat grup untuk mengarahkan email ke beberapa anggota keluarga sekaligus.",
    fam_org_groups_has_email_title: "Memiliki alamat email",
    fam_org_member_groups_empty_title: "Belum ada grup",

    fam_org_member_groups_empty_desc:
      "Anda belum ditambahkan ke grup mana pun.",
    fam_org_groups_default_domain: "@your-domain.com",
    fam_org_groups_delete: "Hapus grup",
    fam_org_groups_no_members: "Belum ada anggota.",
    fam_org_groups_add_someone: "Tambahkan seseorang",
    fam_org_groups_remove: "Hapus",
    fam_org_groups_remove_from_group: "Hapus dari grup",
    fam_org_groups_select_member: "Pilih anggota...",
    fam_org_groups_add: "Tambahkan",
    fam_org_groups_cancel: "Batal",
    fam_org_groups_add_member: "Tambahkan anggota",
    fam_org_groups_delete_title: "Hapus grup?",
    fam_org_groups_delete_body:
      "Grup dan semua anggotanya akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.",
    fam_org_groups_delete_confirm: "Hapus grup",
    fam_org_groups_created: "Grup dibuat",
    fam_org_groups_deleted: "Grup dihapus",
    fam_org_groups_member_added: "Anggota ditambahkan",
    fam_org_groups_member_removed: "Anggota dihapus",
    fam_org_groups_load_failed: "Grup tidak dapat dimuat",
    fam_org_groups_members_load_failed: "Anggota tidak dapat dimuat",
    fam_org_groups_create_failed: "Grup tidak dapat dibuat",
    fam_org_groups_delete_failed: "Grup tidak dapat dihapus",
    fam_org_groups_remove_failed: "Anggota tidak dapat dihapus",
    fam_org_groups_add_failed: "Anggota tidak dapat ditambahkan",
    fam_org_groups_search_placeholder: "Cari anggota...",
    fam_org_groups_no_available: "Tidak ada anggota yang dapat ditambahkan",
    fam_org_event_member_joined: "Anggota bergabung",
    fam_org_event_member_removed: "Anggota dihapus",
    fam_org_event_member_left: "Anggota keluar",
    fam_org_event_admin_transferred: "Administrator dialihkan",
    fam_org_event_group_created: "Grup dibuat",
    fam_org_event_group_deleted: "Grup dihapus",
    fam_org_event_group_member_added: "Anggota grup ditambahkan",
    fam_org_event_group_member_removed: "Anggota grup dihapus",
    fam_org_event_filter_created: "Filter dibuat",
    fam_org_event_domain_shared: "Domain dibagikan",
    fam_org_event_retention_updated: "Retensi diperbarui",
    fam_org_event_security_policy_updated: "Keamanan diperbarui",
    fam_org_event_invite_sent: "Undangan dikirim",
    fam_org_event_invite_revoked: "Undangan dicabut",
    fam_org_event_storage_updated: "Penyimpanan diperbarui",
    fam_org_event_security_notify_sent: "Pengingat 2FA dikirim",
    fam_org_event_address_reserved: "Alamat dicadangkan",
    fam_org_event_reservation_released: "Reservasi dilepaskan",
    fam_org_event_shared_mailbox_created: "Kotak surat bersama dibuat",
    fam_org_event_shared_mailbox_deleted: "Kotak surat bersama dihapus",
    fam_org_event_shared_mailbox_grant_added:
      "Akses kotak surat bersama diberikan",
    fam_org_event_shared_mailbox_grant_revoked:
      "Akses kotak surat bersama dihapus",
    fam_org_event_shared_mailbox_rotated: "Kunci kotak surat bersama dirotasi",
    fam_org_event_consent_request_created: "Persetujuan diminta",
    fam_org_event_consent_declined: "Persetujuan ditolak",
    fam_org_event_consent_all_accepted: "Proses persetujuan selesai",
    fam_org_activity_address_reserved:
      "{{actor}} mencadangkan alamat untuk seorang anak",
    fam_org_activity_reservation_released:
      "{{actor}} melepaskan alamat yang dicadangkan",
    fam_org_activity_shared_mailbox_created:
      "{{actor}} membuat kotak surat bersama",
    fam_org_activity_shared_mailbox_deleted:
      "{{actor}} menghapus kotak surat bersama",
    fam_org_activity_shared_mailbox_grant_added:
      "{{actor}} memberikan akses ke kotak surat bersama",
    fam_org_activity_shared_mailbox_grant_revoked:
      "{{actor}} menghapus akses ke kotak surat bersama",
    fam_org_activity_shared_mailbox_rotated:
      "{{actor}} merotasi kunci kotak surat bersama",
    fam_org_activity_group_member_added:
      "{{actor}} menambahkan {{target}} ke grup",
    fam_org_activity_group_member_added_generic:
      "{{actor}} menambahkan anggota ke grup",
    fam_org_activity_group_member_removed:
      "{{actor}} menghapus {{target}} dari grup",
    fam_org_activity_group_member_removed_generic:
      "{{actor}} menghapus anggota dari grup",
    fam_org_activity_consent_request_created: "{{actor}} meminta persetujuan",
    fam_org_activity_consent_declined:
      "{{actor}} menolak permintaan persetujuan",
    fam_org_activity_consent_all_accepted:
      "Semua orang menerima permintaan persetujuan",
    fam_org_activity_someone: "Seseorang",
    fam_org_activity_member_joined: "{{target}} bergabung dengan keluarga",
    fam_org_activity_member_joined_generic: "Seorang anggota bergabung",
    fam_org_activity_member_removed: "{{actor}} menghapus {{target}}",
    fam_org_activity_member_removed_generic:
      "{{actor}} menghapus seorang anggota",
    fam_org_activity_member_left: "{{target}} keluar dari keluarga",
    fam_org_activity_member_left_generic: "Seorang anggota keluar",
    fam_org_activity_admin_transferred:
      "{{actor}} mengalihkan peran administrator kepada {{target}}",
    fam_org_activity_admin_transferred_generic:
      "{{actor}} mengalihkan peran administrator",
    fam_org_activity_group_created: "{{actor}} membuat grup",
    fam_org_activity_group_deleted: "{{actor}} menghapus grup",
    fam_org_activity_filter_created: "{{actor}} membuat filter",
    fam_org_activity_domain_shared:
      "{{actor}} membagikan domain kepada {{target}}",
    fam_org_activity_domain_shared_generic: "{{actor}} membagikan domain",
    fam_org_activity_retention_updated:
      "{{actor}} memperbarui kebijakan retensi",
    fam_org_activity_security_policy_updated:
      "{{actor}} memperbarui kebijakan keamanan",
    fam_org_activity_security_notify_sent:
      "{{actor}} mengirim pengingat 2FA kepada anggota",
    fam_org_activity_invite_sent: "{{actor}} mengundang {{target}}",
    fam_org_activity_invite_sent_generic: "{{actor}} mengirim undangan",
    fam_org_activity_invite_revoked:
      "{{actor}} mencabut undangan untuk {{target}}",
    fam_org_activity_invite_revoked_generic: "{{actor}} mencabut undangan",
    fam_org_activity_storage_updated:
      "{{actor}} memperbarui penyimpanan untuk {{target}}",
    fam_org_activity_storage_updated_generic:
      "{{actor}} memperbarui penyimpanan",
    fam_org_activity_events: "{{count}} peristiwa",
    fam_org_activity_events_plural: "{{count}} peristiwa",
    fam_org_activity_all_events: "Semua peristiwa",
    fam_org_activity_search_placeholder: "Cari aktivitas...",
    fam_org_activity_empty_title: "Belum ada aktivitas",
    fam_org_activity_empty_desc:
      "Aktivitas bergabungnya anggota, perubahan keamanan, dan tindakan administratif akan muncul di sini.",
    fam_org_activity_cat_member_joins: "Anggota bergabung",
    fam_org_activity_cat_security_changes: "Perubahan keamanan",
    fam_org_activity_cat_filter_updates: "Pembaruan filter",
    fam_org_activity_cat_domain_sharing: "Berbagi domain",
    fam_org_activity_cat_storage_changes: "Perubahan penyimpanan",
    fam_org_activity_cat_invite_activity: "Aktivitas undangan",
    fam_org_activity_load_more: "Muat lebih banyak",
    fam_org_activity_load_failed: "Aktivitas tidak dapat dimuat",
    fam_org_filter_field_from: "Pengirim",
    fam_org_filter_field_to: "Penerima",
    fam_org_filter_field_domain: "Domain",
    fam_org_filter_field_subject: "Subjek",
    fam_org_filter_field_ip: "IP pengirim",
    fam_org_filter_action_trash: "Pindahkan ke Sampah",
    fam_org_filter_action_block: "Blokir",
    fam_org_filter_action_archive: "Arsipkan",
    fam_org_filter_action_tag: "Beri label",
    fam_org_filter_action_redirect: "Alihkan",
    fam_org_filter_disable: "Nonaktifkan filter",
    fam_org_filter_enable: "Aktifkan filter",
    fam_org_filter_delete: "Hapus filter",
    fam_org_filters_heading: "Filter seluruh organisasi",
    fam_org_filters_info_title: "Filter seluruh organisasi",
    fam_org_filters_info_desc:
      "Aturan untuk email masuk keluarga Anda. Aster Mail menyimpan aturan ini, tetapi tidak menerapkannya pada pesan.",
    fam_org_filters_new: "Filter baru",
    fam_org_filters_subtitle:
      "Aster Mail menyimpan filter ini, tetapi tidak menerapkannya pada pesan.",
    fam_org_filters_modal_title: "Filter organisasi baru",
    fam_org_filters_modal_desc:
      "Aster Mail menyimpan filter ini, tetapi tidak menerapkannya pada pesan.",
    fam_org_filters_name_label: "Nama filter",
    fam_org_filters_name_placeholder: "misalnya, Blokir domain spam",
    fam_org_filters_condition_label: "Kondisi",
    fam_org_filters_condition_info_title: "Kondisi",
    fam_org_filters_condition_info_desc:
      "Pilih bagian email masuk yang akan dicocokkan (pengirim, penerima, subjek, domain, atau IP pengirim), lalu tentukan nilai yang dicari. Aster Mail menyimpan filter ini, tetapi tidak menerapkannya pada pesan.",
    fam_org_filters_field_from_option: "Pengirim (dari)",
    fam_org_filters_field_to_option: "Penerima (kepada)",
    fam_org_filters_field_domain_option: "Domain",
    fam_org_filters_field_subject_option: "Subjek",
    fam_org_filters_field_ip_option: "IP pengirim",
    fam_org_filters_value_placeholder: "nilai, domain, kata kunci...",
    fam_org_filters_action_label: "Tindakan",
    fam_org_filters_action_info_title: "Tindakan",
    fam_org_filters_action_info_desc:
      "Tentukan tindakan untuk email yang cocok dengan kondisi: pindahkan ke Sampah, blokir pengirim, arsipkan, beri label, atau alihkan ke alamat lain. Aster Mail menyimpan filter ini, tetapi tidak menerapkannya pada pesan.",
    fam_org_filters_action_trash_option: "Pindahkan ke Sampah",
    fam_org_filters_action_block_option: "Blokir pengirim",
    fam_org_filters_action_archive_option: "Arsipkan",
    fam_org_filters_action_tag_option: "Beri label",
    fam_org_filters_action_redirect_option: "Alihkan",
    fam_org_filters_cancel: "Batal",
    fam_org_filters_create: "Buat filter",
    fam_org_filters_empty_title: "Belum ada filter seluruh organisasi",
    fam_org_filters_empty_desc:
      "Filter yang Anda simpan untuk paket keluarga muncul di sini.",
    fam_org_filters_created: "Filter dibuat",
    fam_org_filters_deleted: "Filter dihapus",
    fam_org_filters_load_failed: "Filter tidak dapat dimuat",
    fam_org_filters_create_failed: "Filter tidak dapat dibuat",
    fam_org_filters_update_failed: "Filter tidak dapat diperbarui",
    fam_org_filters_delete_failed: "Filter tidak dapat dihapus",
    fam_org_domains_subtitle:
      "Bagikan domain khusus agar anggota keluarga dapat membuat alias di domain tersebut.",
    fam_org_domains_loading: "Memuat...",
    fam_org_domains_empty_title: "Tidak ada domain khusus dalam keluarga ini",
    fam_org_domains_empty_desc:
      "Domain khusus memungkinkan anggota keluarga mengirim email dari alamat @yourdomain.com milik sendiri.",
    fam_org_domains_add_domain: "Tambahkan domain",
    fam_org_domains_verified: "Terverifikasi",
    fam_org_domains_unverified: "Belum terverifikasi",
    fam_org_domains_owned_by: "Dimiliki oleh {{name}}",
    fam_org_domains_share: "Bagikan",
    fam_org_domains_share_enabled_title: "Bagikan kepada anggota",
    fam_org_domains_share_disabled_title:
      "Verifikasi DKIM terlebih dahulu untuk mengaktifkan berbagi",
    fam_org_domains_add_member_placeholder: "Tambahkan anggota...",
    fam_org_domains_add_btn: "Tambahkan",
    fam_org_domains_done: "Selesai",
    fam_org_domains_shared_with: "Saat ini dibagikan kepada",
    fam_org_domains_revoke: "Cabut",
    fam_org_domains_shared: "Domain dibagikan",
    fam_org_domains_revoked: "Berbagi domain dicabut",
    fam_org_domains_share_failed: "Domain tidak dapat dibagikan",
    fam_org_domains_revoke_failed: "Berbagi domain tidak dapat dicabut",
    fam_org_domains_load_failed: "Domain tidak dapat dimuat",
    fam_org_2fa_banner:
      "{{count}} anggota belum mengaktifkan autentikasi dua faktor",
    fam_org_2fa_banner_plural: "{{count}} anggota belum mengaktifkan 2FA",
    fam_org_2fa_send_reminder: "Kirim pengingat",
    fam_org_2fa_sending: "Mengirim...",
    fam_org_2fa_reminder_sent: "Pengingat terkirim",
    fam_org_2fa_reminder_sent_toast:
      "Pengingat dikirim kepada {{count}} anggota",
    fam_org_2fa_reminder_sent_toast_one:
      "Pengingat dikirim kepada {{count}} anggota",
    fam_org_2fa_reminder_rate_limited:
      "Pengingat baru saja dikirim. Anda dapat mengirim pengingat lagi dalam 24 jam.",
    fam_org_2fa_reminder_failed: "Pengingat tidak dapat dikirim",
    fam_org_2fa_dismiss: "Tutup",
    fam_org_2fa_summary:
      "{{withCount}} dari {{total}} anggota telah mengaktifkan 2FA",
    fam_org_sec_require_2fa: "Wajibkan autentikasi dua faktor",
    fam_org_sec_require_2fa_desc:
      "Semua anggota harus mengaktifkan 2FA untuk mengakses akun mereka",
    fam_org_sec_require_2fa_info_title: "Wajibkan autentikasi dua faktor",
    fam_org_sec_require_2fa_info_desc:
      "Anggota akan diminta menyiapkan autentikasi dua faktor dan tidak dapat mengakses kotak surat sampai selesai. Sangat disarankan untuk setiap paket keluarga.",
    fam_org_sec_active: "Aktif",

    fam_org_sec_grace: "Masa tenggang untuk anggota baru",
    fam_org_sec_grace_desc:
      "Jumlah hari sebelum 2FA diwajibkan setelah bergabung",
    fam_org_sec_grace_info_title: "Masa tenggang untuk anggota baru",
    fam_org_sec_grace_info_desc:
      "Jumlah hari anggota baru dapat menggunakan akun sebelum 2FA diwajibkan. Atur ke 0 untuk mewajibkannya segera setelah bergabung.",
    fam_org_sec_days: "hari",
    fam_org_sec_max_sessions: "Maksimum sesi aktif per anggota",
    fam_org_sec_max_sessions_desc:
      "Batasi jumlah perangkat yang dapat masuk secara bersamaan. Kosongkan untuk tanpa batas.",
    fam_org_sec_max_sessions_info_title: "Maksimum sesi aktif per anggota",
    fam_org_sec_max_sessions_info_desc:
      "Jumlah maksimum perangkat atau browser yang dapat digunakan anggota untuk masuk secara bersamaan. Jika batas terlampaui, sesi yang paling lama akan dikeluarkan.",
    fam_org_sec_no_limit: "Tanpa batas",
    fam_org_sec_sessions: "sesi",
    fam_org_sec_auto_signout: "Keluar otomatis setelah",
    fam_org_sec_auto_signout_desc:
      "Keluarkan anggota setelah tidak aktif selama N jam.",
    fam_org_sec_auto_signout_info_title: "Keluar otomatis setelah",
    fam_org_sec_auto_signout_info_desc:
      "Keluarkan anggota secara otomatis setelah tidak aktif selama jumlah jam ini, sehingga mereka harus masuk kembali. Kosongkan untuk menonaktifkan batas waktu.",
    fam_org_sec_never: "Tidak pernah",
    fam_org_sec_hours: "jam",
    fam_org_sec_member_notice:
      "Aturan keamanan ini ditetapkan oleh pemilik paket dan berlaku untuk akun Anda.",
    fam_org_sec_saving: "Menyimpan...",
    fam_org_sec_saved: "Pengaturan keamanan diperbarui",
    fam_org_sec_unsaved: "Ada perubahan yang belum disimpan",
    fam_org_sec_discard: "Buang",
    fam_org_sec_apply: "Terapkan perubahan",
    fam_org_sec_confirm_title: "Terapkan pengaturan keamanan?",
    fam_org_sec_confirm_desc:
      "Perubahan ini akan langsung berlaku untuk semua anggota.",
    fam_org_sec_confirm_on: "Aktif",
    fam_org_sec_confirm_off: "Nonaktif",
    fam_org_sec_confirm_cancel: "Batal",
    fam_org_sec_confirm_apply: "Terapkan",
    fam_org_sec_loading: "Memuat...",
    fam_org_sec_compliance: "Kepatuhan anggota",
    fam_org_sec_2fa_badge: "2FA",
    fam_org_sec_no_2fa_badge: "Tanpa 2FA",
    fam_org_sec_imap_badge: "IMAP",
    fam_org_sec_session_count: "{{count}} sesi aktif",
    fam_org_sec_session_count_plural: "{{count}} sesi aktif",
    fam_org_sec_no_sessions: "Tidak ada sesi aktif",
    fam_org_sec_last_seen: "terakhir terlihat {{time}}",
    fam_org_sec_never_signed_in: "Belum pernah masuk",
    fam_org_sec_load_failed: "Pengaturan keamanan tidak dapat dimuat",
    fam_org_sec_save_failed: "Perubahan tidak dapat disimpan",
    fam_org_ret_intro:
      'Atur berapa hari email tetap berada di Sampah dan Spam sebelum dihapus permanen. Jika Anda mengosongkan kolom, paket keluarga tidak menetapkan batas. Batas hanya berlaku saat "Terapkan untuk semua anggota" aktif.',
    fam_org_ret_loading: "Memuat...",
    fam_org_ret_trash: "Sampah",
    fam_org_ret_trash_hint: "Hapus email di Sampah secara otomatis",
    fam_org_ret_trash_info:
      "Pesan dihapus secara permanen setelah jumlah hari ini sejak dipindahkan ke Sampah.",
    fam_org_ret_spam: "Spam",
    fam_org_ret_spam_hint: "Hapus spam secara otomatis (default 30 hari)",
    fam_org_ret_spam_info:
      "Pesan di Spam dimusnahkan setelah jumlah hari ini. Kebanyakan penyedia menggunakan 30 hari sebagai default.",
    fam_org_ret_sent: "Terkirim",
    fam_org_ret_sent_hint: "Disimpan, tetapi tidak diberlakukan",
    fam_org_ret_sent_info:
      "Aster Mail menyimpan batas ini, tetapi tidak menghapus email terkirim karenanya.",
    fam_org_ret_all_mail: "Semua email",
    fam_org_ret_all_mail_hint: "Disimpan, tetapi tidak diberlakukan",
    fam_org_ret_all_mail_info:
      "Aster Mail menyimpan batas ini, tetapi tidak menghapus email apa pun karenanya.",
    fam_org_ret_off: "Nonaktif",
    fam_org_ret_days: "hari",
    fam_org_ret_enforce: "Terapkan untuk semua anggota",
    fam_org_ret_enforce_info_title: "Terapkan untuk semua anggota",
    fam_org_ret_enforce_info_desc:
      "Saat pengaturan ini aktif, batas Sampah dan Spam berlaku untuk akun Anda, dan Aster Mail meminta anggota menerimanya. Batas mulai berlaku 7 hari setelah anggota menerimanya. Saat nonaktif, Aster Mail menyimpan batas ini, tetapi tidak menerapkannya pada akun mana pun.",
    fam_org_ret_enforce_on_desc:
      "Aktif. Batas Sampah dan Spam berlaku untuk akun Anda dan untuk anggota yang menerimanya.",
    fam_org_ret_enforce_off_desc:
      "Nonaktif. Aster Mail menyimpan batas ini, tetapi tidak menerapkannya pada akun mana pun.",
    fam_org_ret_saving: "Menyimpan...",
    fam_org_ret_confirm_title: "Terapkan retensi untuk semua anggota?",
    fam_org_ret_confirm_body:
      "Email di Sampah dan Spam yang melewati batas ini dihapus permanen dari akun Anda. Saat seseorang bergabung dengan paket keluarga Anda, Aster Mail memintanya menerima batas ini, yang mulai berlaku di akunnya 7 hari kemudian. Anda tidak dapat memulihkan email yang dihapus.",
    fam_org_ret_confirm_cancel: "Batal",
    fam_org_ret_confirm_action: "Terapkan untuk semua anggota",
    fam_org_ret_load_failed: "Pengaturan retensi tidak dapat dimuat",
    fam_org_ret_save_failed: "Perubahan tidak dapat disimpan",
    controlled_by_family_admin: "Dikendalikan oleh administrator keluarga",
    fam_consent_title: "Persetujuan anggota diperlukan",
    fam_consent_body:
      "Perubahan ini berlaku untuk seluruh paket keluarga Anda. Permintaan persetujuan akan dikirim kepada {{count}} anggota. Perubahan hanya berlaku setelah semua anggota menyetujuinya.",
    fam_consent_cancel: "Batal",
    fam_consent_send: "Kirim permintaan persetujuan",
    fam_consent_sent_toast:
      "Permintaan persetujuan dikirim kepada semua anggota",
    fam_consent_send_failed: "Permintaan persetujuan tidak dapat dikirim",
    fam_consent_banner:
      "Perubahan dari admin keluarga menunggu persetujuan Anda: {{count}}",
    fam_consent_member_title: "Permintaan persetujuan administrator",
    fam_consent_member_from: "Diminta oleh {{name}}",
    fam_consent_member_accept: "Terima",
    fam_consent_member_decline: "Tolak",
    fam_consent_member_accepted_toast: "Perubahan disetujui",
    fam_consent_member_declined_toast: "Perubahan ditolak",
    family_rule_join:
      "Paket keluarga ini menghapus email lama di Sampah dan Spam secara permanen. Jika bergabung, Anda menerima batas ini untuk akun Anda.",
    family_rule_line: "{{name}}: {{value}}",
    family_rule_not_set: "Paket keluarga tidak menetapkan batas",
    family_rule_changed:
      "Aturan penghapusan keluarga berubah. Tinjau batas baru sebelum melanjutkan.",
    family_rule_claim_title: "Tinjau aturan penghapusan keluarga",
    family_rule_claim_body:
      "Paket keluarga ini menghapus email lama di Sampah dan Spam secara permanen. Jika melanjutkan, Anda menerima batas ini untuk akun baru Anda.",
    family_rule_claim_accept: "Terima dan lanjutkan",
    fam_rule_question_title: "Aturan penghapusan dari paket keluarga Anda",
    fam_rule_question_body:
      "Admin keluarga Anda menetapkan batas untuk email di Sampah dan Spam. Jika Anda menerima, email yang melewati batas ini dihapus permanen dari akun Anda, mulai 7 hari setelah Anda menerima. Ini termasuk email yang sudah Anda miliki.",
    fam_rule_question_earlier:
      "Batas yang Anda terima sebelumnya berlaku hingga 7 hari setelah Anda menerima batas baru.",
    fam_rule_question_decline:
      "Jika Anda menolak, hanya batas Anda sendiri yang berlaku. Batas itu bisa lebih pendek daripada batas keluarga, sehingga email dihapus lebih cepat.",
    fam_rule_accepted_toast: "Aturan penghapusan diterima",
    fam_rule_declined_toast:
      "Aturan penghapusan ditolak. Batas Anda sendiri berlaku.",
    fam_rule_wait_title: "Aturan penghapusan mulai berlaku pada {{date}}",
    fam_rule_wait_body:
      "Anda menerima batas ini. Mulai {{date}}, email lama di Sampah dan Spam dihapus permanen dari akun Anda berdasarkan aturan ini.",
    fam_rule_wait_note:
      "Jika Anda membatalkan, aturan ini tidak mulai berlaku, dan batas yang berlaku untuk akun Anda hari ini tetap berlaku. Batas tersebut bisa lebih singkat daripada batas keluarga, sehingga email dihapus lebih cepat.",
    fam_rule_decline_waiting:
      "Jika Anda menolak, aturan yang Anda terima sebelumnya tidak mulai berlaku, dan batas yang berlaku untuk akun Anda hari ini tetap berlaku. Batas tersebut bisa lebih singkat daripada batas keluarga, sehingga email dihapus lebih cepat.",
    fam_rule_wait_cancel: "Batalkan aturan",
    fam_rule_canceled_toast: "Aturan penghapusan dibatalkan",
    fam_rule_decline_keeps:
      "Jika Anda menolak, batas yang Anda terima sebelumnya tetap berlaku.",
    fam_rule_decline_legacy:
      "Akun Anda sudah mengikuti batas dari paket keluarga. Jika Anda menolak, batas Anda sendiri yang berlaku. Batas itu bisa lebih singkat daripada batas keluarga, sehingga email dihapus lebih cepat.",
    fam_rule_declined_earlier_toast:
      "Aturan penghapusan ditolak. Batas yang Anda terima sebelumnya tetap berlaku.",
    fam_consent_retention_warning:
      "Jika perubahan ini diterapkan, email di Sampah dan Spam yang melewati batas baru dihapus permanen dari akun Anda, termasuk email yang sudah Anda miliki. Penghapusan dimulai 7 hari setelah perubahan diterapkan.",
    fam_consent_retention_binds:
      "Jika perubahan ini diterapkan, batas keluarga untuk Sampah dan Spam berlaku untuk Anda, meskipun Anda pernah menolaknya. Email yang melewati batas tersebut kemudian dihapus permanen dari akun Anda.",
    fam_consent_not_enforced:
      "{{name}}: pengaturan ini disimpan, tetapi Aster Mail tidak memberlakukannya.",
    fam_consent_filter_not_enforced:
      "Filter ini disimpan, tetapi Aster Mail tidak menerapkannya pada email masuk.",
    fam_consent_unknown_title: "Permintaan perubahan pada paket keluarga Anda",
    fam_consent_unreadable:
      "Aster Mail tidak dapat menampilkan detail perubahan ini, jadi Anda tidak dapat menerimanya. Anda dapat menolaknya.",
    fam_consent_filter_type: "Jenis",
    fam_consent_filter_allow: "Izinkan",
    fam_consent_filter_scope: "Berlaku untuk",
    fam_consent_filter_scope_all: "Semua orang dalam keluarga",
    fam_consent_filter_scope_members: "Hanya anggota",
    fam_consent_answer_failed: "Tidak dapat menyimpan jawaban Anda. Coba lagi.",
    fam_consent_change: "{{name}}: dari {{old}} menjadi {{new}}",
    fam_consent_note: "Catatan dari administrator: {{note}}",
    fam_consent_withdrawn: "Permintaan ini ditarik. Anda tidak perlu menjawab.",
    fam_consent_changed: "Permintaan ini berubah. Tinjau dan jawab lagi.",
    fam_consent_gone: "Permintaan ini sudah diselesaikan atau kedaluwarsa.",
    fam_consent_imap: "Akses IMAP dan SMTP",
    fam_consent_forwarding: "Blokir penerusan ke alamat eksternal",
    fam_ret_member_answers:
      "Jawaban anggota: {{accepted}} menerima, {{waiting}} menunggu, {{declined}} menolak",
    fam_ret_save_withdraws:
      "Menyimpan perubahan di sini akan menarik semua permintaan persetujuan yang masih terbuka untuk batas ini.",
    fam_org_event_consent_request_cancelled: "Permintaan persetujuan ditarik",
    fam_org_activity_consent_request_cancelled:
      "Permintaan persetujuan ditarik setelah tindakan oleh {{actor}}",
    fam_ret_unsaved_consent:
      "Perubahan memerlukan persetujuan anggota sebelum disimpan",
    fam_ret_request_consent: "Minta persetujuan",
    fam_consent_retention_desc:
      "Perbarui kebijakan retensi data yang memengaruhi semua akun anggota",
    fam_consent_filter_create_desc:
      "Tambahkan aturan filter untuk semua anggota organisasi",
    fam_consent_filter_enable_desc:
      "Aktifkan aturan filter untuk semua anggota organisasi",
    fam_consent_security_desc:
      "Perbarui kebijakan keamanan yang memengaruhi semua akun anggota",
    fam_org_member_storage_updated: "Penyimpanan diperbarui",
    fam_org_member_save: "Simpan",
    fam_org_member_cancel: "Batal",
    fam_org_member_no_2fa: "Tanpa 2FA",
    fam_org_member_last_seen: "Terakhir terlihat {{time}}",
    fam_org_member_pool_remaining:
      "Tersisa {{count}} GB dalam kumpulan penyimpanan",
    fam_org_invite_pool_title: "Kumpulan penyimpanan keluarga",
    fam_org_invite_alloc: "Dialokasikan",
    fam_org_invite_this_member: "Anggota ini",
    fam_org_invite_available: "Tersedia",
    fam_org_invite_over: "Melebihi batas kumpulan",
    fam_org_action_failed: "Terjadi kesalahan. Coba lagi.",
    fam_org_invite_exists:
      "Sudah ada undangan tertunda untuk alamat email ini.",
    fam_org_captcha_required: "Untuk mengirim undangan, selesaikan captcha.",
    fam_org_invite_summary:
      "Anggota ini mendapatkan {{member}}. Tersisa {{free}} dari kumpulan keluarga {{pool}} untuk anggota lainnya.",
    fam_org_invite_summary_over:
      "{{member}} melebihi kapasitas kumpulan penyimpanan keluarga. Hanya {{avail}} yang tersedia, jadi pilih jumlah yang lebih kecil.",
    fam_org_time_never_seen: "Belum pernah terlihat",
    fam_org_time_just_now: "baru saja",
    fam_org_time_minutes: "{{count}} menit lalu",
    fam_org_time_hour: "{{count}} jam lalu",
    fam_org_time_hours: "{{count}} jam lalu",
    fam_org_time_yesterday: "Kemarin",
    fam_org_time_days: "{{count}} hari lalu",
    fam_org_time_month: "{{count}} bulan lalu",
    fam_org_time_months: "{{count}} bulan lalu",
    fam_org_time_year: "{{count}} tahun lalu",
    fam_org_time_years: "{{count}} tahun lalu",
    fam_org_time_today: "hari ini",
    fam_org_time_one_day_ago: "1 hari lalu",
    fam_org_grace_banner:
      "Paket keluarga Anda berakhir pada {{date}}. Perpanjang untuk mempertahankan akses.",
    fam_org_grace_banner_expired:
      "Paket keluarga Anda berakhir pada {{date}}. Perpanjang untuk memulihkan akses.",
    fam_org_grace_banner_soon:
      "Paket keluarga Anda akan segera berakhir. Perpanjang untuk mempertahankan akses.",
    fam_org_cancelled_banner:
      "Paket keluarga Anda dibatalkan. Anggota akan kehilangan akses.",
    fam_org_manage_billing: "Kelola tagihan",
    fam_org_heading: "Keluarga",
    fam_org_status_active: "Aktif",
    fam_org_status_expiring: "Segera berakhir",
    fam_org_status_expired: "Kedaluwarsa",
    fam_org_status_cancelled: "Dibatalkan",
    fam_org_members_count:
      "{{used}} dari {{max}} kursi digunakan · {{count}} kursi tersedia",
    fam_org_members_count_plural:
      "{{used}} dari {{max}} kursi digunakan · {{seats}} kursi tersedia",
    fam_seats_breakdown:
      "{{members}} anggota, {{invites}} undangan, {{reserved}} alamat dicadangkan",
    fam_org_setting_up: "Menyiapkan paket keluarga Anda...",
    fam_org_refresh: "Segarkan",
    fam_org_left_title: "Anda telah keluar dari paket keluarga",
    fam_org_left_desc:
      "Akun Anda tetap aktif. Anda dapat bergabung kembali kapan saja dengan undangan baru.",
    fam_org_checklist_title: "Mulai gunakan paket keluarga",
    fam_org_checklist_subscribe: "Berlangganan paket keluarga",
    fam_org_checklist_invite: "Undang anggota pertama",
    fam_org_checklist_security: "Tinjau pengaturan keamanan",
    fam_org_back_to_family: "Keluarga",
    fam_org_section_people: "Orang",
    fam_org_section_controls: "Kontrol",
    fam_org_meter_seats: "Kursi",
    fam_org_meter_assigned: "Penyimpanan dialokasikan",
    fam_org_unassigned_value: "{{size}} belum dialokasikan",
    fam_org_you_manage: "Anda mengelola paket ini",
    fam_org_you_are_member: "Anda adalah anggota paket ini",
    fam_org_leave_desc: "Hapus akun Anda dari paket keluarga ini",
    fam_org_invite_title: "Undang seseorang",
    fam_org_row_members_desc: "Undang orang dan kelola penyimpanan mereka",
    fam_org_row_kids_desc: "Buat alamat untuk anak",
    fam_org_row_shared_desc:
      "Kotak surat yang dapat digunakan beberapa anggota",
    fam_org_row_groups_desc:
      "Alamat yang mengirimkan email ke beberapa anggota",
    fam_org_row_filters_desc: "Aturan yang berlaku untuk email semua anggota",
    fam_org_row_domains_desc: "Domain khusus yang dibagikan kepada anggota",
    fam_org_row_security_desc:
      "Persyaratan autentikasi dua faktor dan proses masuk",
    fam_org_row_retention_desc: "Lama penyimpanan email keluarga",
    fam_org_row_activity_desc: "Perubahan terbaru pada paket keluarga",
    fam_org_n_members: "{{count}} anggota",
    fam_org_n_members_one: "{{count}} anggota",
    fam_org_n_members_other: "{{count}} anggota",
    fam_org_n_invites: "{{count}} undangan",
    fam_org_n_invites_one: "{{count}} undangan",
    fam_org_n_invites_other: "{{count}} undangan",
    fam_org_n_reserved: "{{count}} alamat dicadangkan",
    fam_org_n_reserved_one: "{{count}} alamat dicadangkan",
    fam_org_n_reserved_other: "{{count}} alamat dicadangkan",
    fam_org_assigned_of_total: "{{used}} dari {{total}} dialokasikan",
    fam_org_stat_members: "Anggota",
    fam_org_stat_storage_used: "Penyimpanan terpakai",
    fam_org_stat_unassigned: "Belum dialokasikan",
    fam_org_stat_seats_available: "{{count}} kursi tersedia",
    fam_org_stat_seats_available_plural: "{{count}} kursi tersedia",
    fam_org_stat_pending: "{{count}} tertunda",
    fam_org_stat_of_total: "dari total {{total}}",
    fam_org_preview_more: "+{{count}} lagi",
    fam_org_preview_owner: "Pemilik",
    fam_org_preview_manage: "Kelola",
    fam_org_summary_security: "Keamanan",
    fam_org_summary_checking: "Memeriksa kepatuhan...",
    fam_org_summary_all_2fa: "Semua anggota telah mengaktifkan 2FA",
    fam_org_summary_partial_2fa:
      "{{compliant}}/{{total}} telah mengaktifkan 2FA",
    fam_org_seats_full_notice:
      "Semua 2 kursi telah digunakan. Tingkatkan ke paket Keluarga untuk menampung hingga 6 anggota.",
    fam_org_upgrade: "Tingkatkan paket",
    fam_org_manage_billing_plan: "Kelola tagihan dan perubahan paket",
    fam_org_no_members_title: "Belum ada anggota",
    fam_org_no_members_desc:
      "Undang seseorang untuk berbagi paket keluarga ini",
    fam_org_members_info_title: "Anggota",

    fam_org_members_info_desc:
      "Semua anggota paket keluarga Anda. Setiap anggota memiliki akun terenkripsi yang terpisah. Sebagai pemilik, Anda dapat mengundang orang, mengatur alokasi penyimpanan setiap anggota, mengalihkan kepemilikan, atau menghapus anggota.",
    fam_org_add_member: "Tambahkan anggota",
    fam_org_gb: "GB",
    fam_org_revoke_link_first: "Cabut tautan yang sudah ada terlebih dahulu",
    fam_org_storage_used_label: "{{size}} digunakan",
    fam_org_storage_remaining_label: "{{size}} tersisa",
    fam_org_invite_cancel: "Batal",
    fam_org_invite_allocated: "{{count}} GB dialokasikan",
    fam_org_invite_sent_ago: "Dikirim {{time}}",
    fam_org_wizard_welcome: "Selamat datang di paket keluarga",
    fam_org_wizard_setup_desc: "Panduan penyiapan paket keluarga",
    fam_org_wizard_storage_summary:
      "{{storage}} penyimpanan bersama - hingga {{count}} anggota",
    fam_org_wizard_feat_members: "Anggota",
    fam_org_wizard_feat_members_desc:
      "Undang hingga {{count}} orang dan atur penyimpanan setiap anggota",
    fam_org_wizard_feat_security: "Keamanan",
    fam_org_wizard_feat_security_desc:
      "Wajibkan 2FA, batasi sesi, dan blokir penerusan",
    fam_org_wizard_feat_groups: "Grup",
    fam_org_wizard_feat_groups_desc:
      "Arahkan email ke beberapa anggota sekaligus",
    fam_org_wizard_feat_filters: "Filter",
    fam_org_wizard_feat_filters_desc:
      "Aturan blokir, arsip, dan label untuk seluruh organisasi",
    fam_org_wizard_feat_domains: "Domain",
    fam_org_wizard_feat_domains_desc: "Bagikan domain khusus kepada anggota",
    fam_org_wizard_feat_retention: "Retensi",
    fam_org_wizard_feat_retention_desc:
      "Hapus Sampah, spam, dan email lama secara otomatis",
    fam_org_wizard_not_now: "Nanti saja",
    fam_org_wizard_get_started: "Mulai",
    fam_org_wizard_invite_title: "Undang anggota pertama Anda",
    fam_org_wizard_invite_desc:
      "Mereka akan menerima email berisi tautan untuk bergabung.",
    fam_org_wizard_member_placeholder: "member@example.com",
    fam_org_wizard_storage_label: "Penyimpanan untuk anggota ini",
    fam_org_wizard_pool_remaining:
      "Tersisa {{count}} GB dalam kumpulan penyimpanan",
    fam_org_wizard_back: "Kembali",
    fam_org_wizard_skip: "Lewati untuk sekarang",
    fam_org_wizard_send_invite: "Kirim undangan",
    fam_org_wizard_done_title_sent: "Undangan terkirim. Jelajahi paket Anda.",
    fam_org_wizard_done_title: "Jelajahi paket keluarga Anda",
    fam_org_wizard_done_desc_sent:
      "Undangan dikirim ke {{email}}. Mereka memiliki waktu 7 hari untuk menerimanya.",
    fam_org_wizard_done_desc:
      "Berikut semua hal yang dapat Anda atur melalui tab di atas.",
    fam_org_wizard_invite_sent_to: "Undangan dikirim ke {{email}}",
    fam_org_wizard_grid_security: "Keamanan",
    fam_org_wizard_grid_security_desc:
      "Wajibkan 2FA dan atur batas sesi untuk semua anggota",
    fam_org_wizard_grid_groups: "Grup",
    fam_org_wizard_grid_groups_desc:
      "Buat kotak masuk bersama yang mengarahkan email ke beberapa anggota",
    fam_org_wizard_grid_filters: "Filter",
    fam_org_wizard_grid_filters_desc:
      "Blokir pengirim dan terapkan aturan di semua kotak masuk anggota",
    fam_org_wizard_grid_domains: "Domain",
    fam_org_wizard_grid_domains_desc:
      "Bagikan domain khusus agar anggota dapat mengirim email darinya",
    fam_org_wizard_grid_retention: "Retensi",
    fam_org_wizard_grid_retention_desc:
      "Atur jadwal penghapusan otomatis untuk Sampah, spam, dan email terkirim",
    fam_org_wizard_grid_activity: "Log aktivitas",
    fam_org_wizard_grid_activity_desc:
      "Lihat setiap tindakan administrator: undangan, penghapusan anggota, dan perubahan kebijakan",
    fam_org_wizard_done: "Selesai",
    fam_org_plan_upgraded: "Paket ditingkatkan",
    fam_org_invalid_email: "Masukkan alamat email yang valid",
    fam_org_invalid_storage: "Masukkan jumlah penyimpanan minimal 1 GB",
    fam_org_invite_revoked_toast: "Undangan dicabut",
    fam_org_member_removed_toast: "Anggota dihapus",
    fam_org_admin_transferred_toast: "Peran administrator dialihkan",
    family_per_member: "Per anggota",
    family_seat_upgrade_msg:
      "Semua {{count}} kursi telah digunakan. Tingkatkan ke paket Keluarga untuk menampung hingga 6 anggota.",
    family_billing_section: "Tagihan",
    family_billing_empty: "Belum ada riwayat tagihan.",
    family_billing_view_all: "Lihat semua tagihan",
    family_setting_up: "Menyiapkan paket keluarga Anda...",
    family_storage_updated: "Penyimpanan diperbarui",
    family_plan_billing_notice:
      "Anda menggunakan paket {{plan_name}}. Kelola anggota, penyimpanan, dan pengaturan di tab Keluarga.",
    go_to_family_settings: "Buka pengaturan Keluarga",
    switch_billing_loss:
      "Beralih ke penagihan bulanan akan menambah biaya sebesar {{amount}} per tahun.",
    billing_switched: "Siklus penagihan diubah",
    failed_switch_billing:
      "Siklus penagihan tidak dapat diubah. Coba lagi. Siklus saat ini tetap aktif.",
    current_billing_interval: "Ditagih {{interval}}",
    switching_billing: "Mengubah...",
    daily: "Harian",
    weekly: "Mingguan",
    biweekly: "Dua mingguan",
    monthly: "Bulanan",
    unlimited: "Tanpa batas",
    test_notification: "Notifikasi uji",
    test_notification_body: "Ini adalah notifikasi uji dari Aster Mail",
    five_minutes: "5 menit",
    fifteen_minutes: "15 menit",
    thirty_minutes: "30 menit",
    one_hour: "1 jam",
    two_hours: "2 jam",
    four_hours: "4 jam",
    eight_hours: "8 jam",
    five_keys: "5 kunci",
    ten_keys: "10 kunci",
    twenty_five_keys: "25 kunci",
    auto_lock_after: "Kunci otomatis setelah tidak aktif selama {{duration}}",
    hours: "{{count}} jam",
    hours_one: "{{count}} jam",
    days: "{{count}} hari",
    days_one: "{{count}} hari",
    failed_get_auth_data: "Informasi masuk Anda tidak dapat dimuat. Coba lagi.",
    downgrade: "Turunkan paket",
    upgrade: "Tingkatkan paket",
    downgrade_scheduled:
      "Penurunan paket dijadwalkan pada akhir periode saat ini",
    upgrade_to: "Tingkatkan ke {{name}}",
    get_plan: "Dapatkan {{name}}",
    save_percent: "Hemat {{percent}}%",
    downgrade_to: "Turunkan ke {{name}}",
    billing_banner_title: "Dapatkan lebih banyak dengan Aster",
    billing_banner_subtitle:
      "Tingkatkan paket atau beli penyimpanan tambahan untuk terus melindungi privasi Anda.",
    billing_banner_cta: "Jelajahi opsi",
    storage_addons: "Penyimpanan tambahan",
    storage_addons_monthly_note:
      "Add-on diperpanjang setiap bulan dan ditagih terpisah dari paket Anda. Jika membayar dengan kripto, Anda dapat memilih durasi pembayaran di muka.",
    storage_addons_yearly_note:
      "Add-on diperpanjang setiap tahun dan ditagih terpisah dari paket Anda. Jika membayar dengan kripto, Anda dapat memilih durasi pembayaran di muka.",
    storage_addon_supernova_nudge:
      "Jika membutuhkan lebih dari 1 TB, pertimbangkan Supernova yang mencakup penyimpanan 5 TB.",
    storage_addon_add_size: "Tambahkan {{size}}",
    storage_addon_usage_near:
      "Penyimpanan Anda hampir penuh. Tambahkan ruang agar tetap dapat menerima email.",
    storage_addon_usage_full:
      "Penyimpanan Anda penuh. Tambahkan ruang agar tetap dapat menerima email.",
    bill_addon_summary: "{size} penyimpanan tambahan",
    bill_addon_pick_size: "Pilih jumlah yang ingin ditambahkan",
    storage_addons_description:
      "Untuk mendapatkan lebih banyak ruang, tambahkan penyimpanan terenkripsi ke akun Anda.",
    per_month_short: "/bln",
    add_storage: "Tambahkan penyimpanan",
    popular: "Populer",
    best_value: "Paling hemat",
    storage_purchase_coming_soon: "Add-on penyimpanan belum tersedia.",
    purchase_addon: "Beli add-on",
    addon_purchased: "Add-on penyimpanan dibeli.",
    subscription_activated: "Langganan diaktifkan.",
    cancel_addon: "Batalkan",
    addon_cancelled: "Add-on penyimpanan dibatalkan.",
    active_addons: "Add-on aktif Anda",
    no_active_addons: "Tidak ada add-on penyimpanan yang aktif.",
    addon_limit_one_active:
      "Anda sudah memiliki add-on penyimpanan aktif. Batalkan add-on tersebut sebelum membeli yang baru.",
    confirm_cancel_addon: "Batalkan add-on penyimpanan",
    confirm_cancel_addon_description:
      "Batalkan add-on penyimpanan ini? Penyimpanan tambahan tetap tersedia hingga akhir periode penagihan saat ini.",
    addon_purchase_failed:
      "Pembelian add-on tidak dapat dimulai. Coba lagi. Tagihan Anda tidak berubah.",
    addon_cancel_failed:
      "Add-on penyimpanan tidak dapat dibatalkan. Coba lagi. Add-on Anda masih aktif.",
    addon_purchase_success: "Mengalihkan ke halaman pembayaran...",
    addon_checkout_opened: "Selesaikan pembelian di tab baru.",
    plan_recommended: "Direkomendasikan",
    plan_top_tier_title: "Anda menggunakan paket tertinggi",
    plan_top_tier_note:
      "{{plan}} menyediakan penyimpanan paling besar di antara semua paket. Jika suatu saat membutuhkan ruang tambahan, Anda dapat membelinya.",
    plan_add_storage_link: "Tambahkan penyimpanan",
    plan_current_title: "Anda menggunakan {{plan}}",
    plan_current_note:
      "Anda telah menggunakan {{percent}}% penyimpanan, jadi masih ada banyak ruang.",
    plan_storage_tight_note:
      "Anda telah menggunakan {{percent}}% penyimpanan. {{plan}} menyediakan ruang lebih besar.",
    money_back_guarantee: "Jaminan uang kembali 30 hari",
    plan_every_plan_includes:
      "Semua paket mencakup enkripsi ujung ke ujung, penyimpanan tanpa akses penyedia, dan aplikasi sumber terbuka.",
    cancel_anytime: "Batalkan kapan saja",
    billed_annually: "ditagih tahunan",
    save_annually_hint: "Hemat 20% dengan paket tahunan",
    per_year_short: "/thn",
    save_yearly: "Hemat {{amount}}",
    plan_most_popular: "Paling populer",
    plan_billed_monthly: "Ditagih bulanan",
    billing_monthly: "Bulanan",
    billing_yearly: "Tahunan",
    subscribe: "Berlangganan",
    free_plan_includes: "3 alias · 1 domain khusus",
    upgrade_for_more:
      "Tingkatkan paket untuk mendapatkan lebih banyak penyimpanan, alias, dan fitur",
    free_upgrade_title: "Dapatkan lebih banyak dengan {{plan}}",
    free_upgrade_price_note: "Paket mulai dari {{price}} per bulan.",
    upgrade_for_more_short: "Tingkatkan untuk mendapatkan lebih banyak",
    plans_coming_soon: "Langganan paket belum tersedia.",
    free_plan_description:
      "Paket berbayar menyediakan lebih banyak penyimpanan, alias, dan domain khusus.",
    free_plan_banner_title: "Anda menggunakan paket Gratis",
    plan_f_storage: "{{value}} penyimpanan terenkripsi",
    plan_f_attachments: "Lampiran hingga {{value}}",
    plan_f_aliases: "{{value}} alias email",
    plan_f_domains: "{{value}} domain khusus",
    plan_f_send_limit: "{{value}} email per hari",
    plan_f_templates: "{{value}} templat email",
    plan_f_read_receipts: "Tanda terima baca",
    plan_tip_attachments:
      "Total ukuran semua lampiran dalam satu pesan. Satu file dapat berukuran hingga 50 MB.",
    plan_tip_signed_in_accounts:
      "Jumlah akun Aster yang dapat tetap masuk secara bersamaan di perangkat yang sama. Setiap akun tetap memiliki langganan sendiri; saat beralih akun, Anda akan diminta memasukkan kata sandi akun tersebut.",
    plan_tip_send_limit:
      "Menghitung alamat di luar Aster dan diatur ulang setiap hari pada pukul 00.00 UTC. Akun baru memulai dengan batas lebih rendah dan mencapai batas penuh selama minggu pertama.",
    plan_tip_ghost_aliases:
      "Kirim email dari alamat acak agar penerima tidak dapat melacaknya kembali ke identitas asli Anda.",
    plan_tip_smart_folders:
      "Atur email secara otomatis ke dalam folder berdasarkan aturan yang Anda tentukan.",
    plan_tip_folder_lock:
      "Kunci folder sensitif dengan kata sandi terpisah untuk lapisan keamanan tambahan.",
    plan_tip_sender_pinning:
      "Batasi alias untuk pengirim tertentu - hanya mereka yang dapat menghubungi Anda melalui alias tersebut.",
    plan_tip_alias_rules:
      "Blokir atau pindahkan email ke Sampah berdasarkan pengirim atau subjek, untuk setiap alias.",
    plan_tip_reverse_alias:
      "Balas email apa pun tanpa mengungkapkan alamat asli Anda.",

    plan_tip_alias_directory:
      "Email yang dikirim ke apa pun.key@{{domain}} akan membuat alias baru secara otomatis.",
    plan_tip_instant_alias_delete:
      "Hapus alias dan kedaluwarsakan alias samaran seketika. Supernova melewati masa tunggu 30 hari.",
    plan_tip_zero_knowledge:
      "Kami tidak dapat membaca email tersimpan Anda, bahkan jika diwajibkan. Kunci Anda dienkripsi dengan kata sandi sebelum disimpan, sehingga kami tidak pernah melihatnya dalam bentuk tidak terenkripsi.",
    plan_tip_tracker_protection:
      "Piksel pelacak tak terlihat dihapus sebelum email masuk ke kotak masuk Anda.",
    plan_tip_key_rotation:
      "Rotasikan kunci enkripsi secara otomatis secara berkala untuk keamanan yang lebih kuat.",
    plan_tip_imap_smtp:
      "Hubungkan Apple Mail, Thunderbird, Outlook, atau klien IMAP apa pun. Didukung oleh aplikasi pendamping Aster Bridge yang berjalan di perangkat Anda.",
    plan_tip_external_accounts:
      "Hubungkan dan sinkronkan email dari penyedia eksternal seperti Gmail atau Outlook langsung di Aster melalui IMAP atau POP3.",
    plan_tip_carddav:
      "Sinkronkan kontak ke Contacts di macOS dan iOS, DAVx5 di Android, atau klien CardDAV apa pun. Didukung oleh aplikasi pendamping Aster Bridge yang berjalan di perangkat Anda.",
    plan_tip_alias_avatars:
      "Atur foto profil unik untuk setiap alias dan alamat domain khusus.",
    plan_f_custom_themes: "Tema khusus",
    plan_f_smart_folders: "Folder pintar",
    plan_f_imap_smtp: "Akses IMAP dan SMTP",
    plan_f_imap_smtp_bridge:
      "Akses aplikasi email (IMAP dan SMTP) melalui Aster Bridge",
    plan_f_bridge_hint:
      "Berjalan melalui aplikasi pendamping Aster Bridge di perangkat Anda.",
    plan_f_external_accounts: "Akun eksternal (IMAP dan POP3)",
    plan_f_signed_in_accounts: "Akun yang masuk",
    plan_f_caldav: "Sinkronisasi kalender di semua perangkat",
    plan_f_encrypted_exports: "Ekspor terenkripsi",
    plan_f_hardware_keys: "Kunci keamanan perangkat keras",
    plan_f_api_access: "Akses API",
    plan_f_support_email: "Dukungan melalui email",
    plan_f_support_priority: "Dukungan prioritas",
    plan_f_tracker_protection: "Perlindungan pelacak",
    plan_f_support_dedicated: "Dukungan langsung khusus",
    plan_f_ghost_aliases: "{{value}} alias samaran per bulan",
    plan_f_signatures: "{{value}} tanda tangan HTML",
    plan_f_mail_rules: "{{value}} filter dan aturan email",
    plan_f_unlimited_folders: "Folder dan label tanpa batas",
    plan_f_unlimited_filters: "Filter khusus tanpa batas",
    plan_f_vacation_reply: "Balasan otomatis saat liburan",
    plan_f_catch_all: "Alamat email catch-all",
    plan_f_auto_forwarding: "Penerusan otomatis",
    plan_f_subscription_manager: "Pengelola langganan",
    plan_f_carddav_import: "Impor kontak CardDAV",
    plan_f_contact_merge: "Panduan penggabungan kontak",
    plan_f_encrypted_export: "Ekspor terenkripsi",
    plan_f_password_folders: "Folder yang dilindungi kata sandi",
    plan_f_custom_key_rotation: "Interval rotasi kunci khusus",
    plan_f_multi_accounts: "{{value}} akun sekaligus",
    feature_linked_accounts: "Akun tertaut",
    plan_f_receipt_tracking: "Pelacakan tanda terima dan pengiriman",
    plan_f_early_access: "Akses awal ke fitur baru",
    plan_desc_ghost_aliases:
      "Kirim dari alamat acak yang menyembunyikan identitas Anda",
    plan_desc_advanced_aliases:
      "Avatar, pembatasan pengirim, dan aturan per alias",
    plan_desc_catch_all:
      "Terima email yang dikirim ke alamat apa pun di domain Anda",
    plan_desc_apps: "Hubungkan aplikasi email apa pun melalui Aster Bridge",
    plan_desc_vanguard: "Pertahanan tambahan terhadap phishing dan pelacak",
    plan_desc_smart_folders:
      "Folder yang terisi otomatis berdasarkan aturan Anda",
    plan_desc_folder_lock: "Lindungi folder pribadi dengan kata sandi kedua",
    plan_desc_external_accounts: "Baca kotak surat lain di dalam Aster",
    plan_desc_alias_directory:
      "Alias baru dibuat secara otomatis saat email masuk",
    plan_desc_multi_accounts: "Tetap masuk ke beberapa akun sekaligus",
    plan_desc_instant_alias_delete: "Hapus alias tanpa masa tunggu 30 hari",
    plan_desc_encrypted_exports: "Unduh email sebagai arsip terenkripsi",
    plan_desc_support_dedicated:
      "Obrolan langsung dengan petugas yang mengenal akun Anda",
    plan_desc_early_access:
      "Coba fitur baru sebelum tersedia untuk semua orang",
    plan_feat_storage_50: "Penyimpanan terenkripsi 50 GB",
    plan_feat_storage_500: "Penyimpanan terenkripsi 500 GB",
    plan_feat_storage_5tb: "Penyimpanan terenkripsi 5 TB",
    plan_feat_aliases_15: "15 alias email",
    plan_feat_aliases_unlimited: "Alias email tanpa batas",
    plan_feat_domains_5: "5 domain khusus",
    plan_feat_domains_30: "30 domain khusus",
    plan_feat_domains_unlimited: "Domain khusus tanpa batas",
    plan_feat_attachments_50: "Lampiran 50 MB",
    plan_feat_attachments_100: "Lampiran 100 MB",
    plan_feat_attachments_250: "Lampiran 250 MB",
    plan_feat_mail_rules_unlimited: "Aturan email tanpa batas",
    plan_feat_e2ee: "Enkripsi ujung ke ujung",
    plan_feat_zero_knowledge: "Arsitektur tanpa akses penyedia",
    plan_feat_tracker: "Pemblokiran pelacak dan gambar jarak jauh",
    plan_feat_advanced_aliases: "Alias lanjutan",
    plan_feat_catch_all: "Alamat email catch-all",
    plan_feat_auto_forward: "Penerusan otomatis dan balasan saat liburan",
    plan_feat_priority_support: "Dukungan prioritas",
    plan_feat_imap_smtp:
      "Gunakan aplikasi email favorit Anda (melalui Aster Bridge)",
    plan_feat_folder_lock: "Penguncian folder",
    plan_feat_smart_folders: "Folder pintar",
    plan_feat_vanguard: "Aster Vanguard",
    plan_feat_read_receipts: "Tanda terima baca",
    plan_f_unlimited_contacts: "Kontak tanpa batas",
    plan_f_unlimited_snoozed: "Email tertunda tanpa batas",
    plan_f_unlimited_scheduled: "Pengiriman terjadwal tanpa batas",
    plan_f_auto_delete_spam: "Hapus spam dan Sampah secara otomatis",
    plan_f_quiet_hours: "Jam tenang",
    plan_f_alias_avatars: "Avatar khusus untuk alias dan domain",
    category_advanced_aliases: "Alias lanjutan",
    feature_extra_alias_domains: "Domain alias tambahan",
    feature_alias_sender_pinning: "Pembatasan pengirim",
    feature_per_alias_rules: "Aturan per alias (blokir dan filter)",
    feature_alias_stats_restore: "Statistik dan pemulihan alias",
    feature_soft_delete_restore: "Penghapusan sementara dan pemulihan",
    feature_alias_directory: "Pembuatan alias otomatis melalui direktori",
    feature_instant_alias_delete: "Penghapusan alias seketika",
    feature_reverse_alias: "Balas melalui alias",
    encrypted_storage_suffix: "penyimpanan terenkripsi",
    email_aliases_suffix: "alias email",
    custom_domains_suffix: "domain khusus",
    attachments_suffix: "lampiran",
    mail_rules_suffix: "aturan email",
    f_e2ee: "Enkripsi ujung ke ujung",
    f_zero_knowledge: "Arsitektur tanpa akses penyedia",
    f_tracker_protection_long: "Pemblokiran pelacak dan gambar jarak jauh",
    f_auto_forward: "Penerusan otomatis dan balasan saat liburan",
    f_folder_lock: "Penguncian folder",
    storage_approaching_title: "Penyimpanan mulai penuh.",
    storage_approaching_description:
      "Anda telah menggunakan lebih dari 75% penyimpanan. Agar tidak kehabisan ruang, hapus beberapa email lama atau tingkatkan paket.",
    storage_warning_title: "Ruang penyimpanan Anda hampir habis.",
    storage_warning_description:
      "Anda telah menggunakan lebih dari 90% penyimpanan. Agar tetap dapat menerima email, hapus beberapa email atau tingkatkan paket.",
    storage_overview_description:
      "Lihat apa yang menggunakan ruang penyimpanan Anda dan hapus yang tidak diperlukan.",
    storage_promo_title: "Hemat untuk penyimpanan tambahan",
    storage_promo_body:
      "Dapatkan diskon {{percent}}% untuk {{months}} bulan pertama penyimpanan tambahan.",
    storage_promo_body_singular:
      "Dapatkan diskon {{percent}}% untuk bulan pertama penyimpanan tambahan.",
    storage_promo_note:
      "Diskon hanya berlaku untuk add-on penyimpanan pertama Anda.",
    storage_select_option_first:
      "Pilih opsi terlebih dahulu untuk membeli penyimpanan tambahan.",
    storage_promo_cta: "Lihat add-on",
    storage_used_of_total: "{{used}} dari {{total}} digunakan",
    storage_hero_title: "Aster storage",
    inbox_footer_legal: "Hukum",
    inbox_footer_terms: "Ketentuan",
    inbox_footer_privacy: "Privasi",
    inbox_footer_other_device_activity:
      "Aktivitas terakhir di perangkat lain: {{time}}",
    inbox_footer_only_this_device: "Hanya perangkat ini yang masuk",
    storage_nudge_almost_title: "Penyimpanan hampir penuh",
    storage_nudge_critical_title: "Penyimpanan Anda hampir habis",
    storage_nudge_full_title: "Penyimpanan Anda penuh",
    storage_nudge_offer:
      "Dapatkan tambahan {{size}} seharga {{price}} per bulan",
    storage_nudge_offer_generic:
      "Tingkatkan paket untuk mendapatkan lebih banyak penyimpanan",
    storage_nudge_body:
      "Saat penyimpanan penuh, Anda tidak dapat mengirim atau mengimpor email.",
    storage_nudge_full_body:
      "Anda tidak dapat mengirim atau mengimpor email sampai ruang tersedia. Email yang sudah ada tetap aman.",
    storage_nudge_free_up: "Kosongkan ruang",
    storage_nudge_get_storage: "Dapatkan penyimpanan",
    storage_free_space: "{{size}} kosong, {{percent}} penyimpanan digunakan",
    storage_breakdown_title: "Penggunaan penyimpanan",
    storage_breakdown_empty: "Belum ada yang menggunakan penyimpanan Anda.",
    storage_col_category: "Kategori",
    storage_col_items: "Item",
    storage_items_count: "{{count}} item",
    storage_items_count_one: "{{count}} item",
    storage_col_size: "Ukuran",
    storage_col_share: "Bagian",
    storage_capacity_title: "Kapasitas",
    storage_included_with_plan: "Termasuk dalam paket",
    storage_from_addons: "Dari add-on",
    storage_family_allocation: "Alokasi keluarga Anda",
    storage_member_allocation_title: "Alokasi penyimpanan keluarga",
    storage_manage_family: "Kelola keluarga",
    storage_unassigned: "{{size}} belum dialokasikan",
    storage_family_plan_shared: "Paket Anda mencakup {{size}} yang dibagi dengan keluarga Anda.",
    storage_total_capacity: "Total kapasitas",
    storage_available: "Tersedia",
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
    storage_cleanup_done: "Ruang penyimpanan dikosongkan",
    storage_cleanup_failed:
      "Ruang penyimpanan tidak dapat dikosongkan. Coba lagi.",
    storage_cleanup_confirm:
      "Tindakan ini menghapus permanen {{count}} item dan mengosongkan {{size}}. Anda tidak dapat mengurungkannya.",
    storage_locked_title: "Penyimpanan Anda penuh.",
    storage_locked_description:
      "Email baru dijeda sampai Anda mengosongkan ruang. Untuk menerima email lagi, hapus beberapa email atau tingkatkan paket. Email yang sudah ada tetap aman.",
    storage_locked_bounce_warning:
      "Email masuk akan ditolak dalam {{days}} hari jika Anda tidak mengosongkan ruang. Agar tetap dapat menerima email, hapus beberapa email atau tingkatkan paket.",
    storage_full:
      "Penyimpanan Anda penuh. Untuk menyediakan ruang, tingkatkan paket atau hapus beberapa email.",
    plan_limit_reached:
      "Anda telah mencapai batas paket saat ini. Tingkatkan paket atau hapus beberapa item untuk menyediakan ruang.",
    upgrade_to_unlock: "Tingkatkan paket untuk mendapatkan lebih banyak",
    usage_overview: "Ringkasan penggunaan",
    usage_overview_description: "Pantau penggunaan fitur paket Anda saat ini.",
    usage_aliases: "Alias email",
    usage_domains: "Domain khusus",
    usage_templates: "Templat email",
    usage_signatures: "Tanda tangan",
    usage_ghost_aliases: "Alias samaran bulan ini",
    usage_storage: "Penyimpanan",
    usage_of: "{{current}} dari {{limit}}",
    usage_unlimited: "Tanpa batas",
    usage_at_limit: "Mencapai batas",
    usage_loading: "Memuat data penggunaan...",
    usage_filters: "Filter khusus",
    usage_custom_categories: "Kategori khusus",
    upgrade_headroom_title: "Dapatkan lebih banyak {{resource}}",
    upgrade_headroom_subtitle:
      "Anda menggunakan {{current}} dari {{max}} {{resource}} di {{plan}}. Tingkatkan paket untuk menaikkan batas.",
    upgrade_modal_title: "Anda telah mencapai batas paket",
    plan_picker_limit_subtitle:
      "Anda telah mencapai batas {{resource}} pada paket {{plan}}.",
    plan_picker_generic_subtitle: "Anda telah mencapai salah satu batas paket.",
    plan_picker_storage_subtitle:
      "Email baru dijeda sampai Anda mengosongkan ruang atau meningkatkan paket.",
    plan_picker_family_link: "Lihat paket keluarga",
    plan_picker_individual_link: "Lihat paket perorangan",
    plan_required_for_aliases:
      "Paket {{plan}} diperlukan untuk menambah alias email",
    plan_required_for_domains:
      "Paket {{plan}} diperlukan untuk menambah domain khusus",
    plan_required_for_templates:
      "Paket {{plan}} diperlukan untuk menambah templat email",
    plan_required_for_signatures:
      "Paket {{plan}} diperlukan untuk menambah tanda tangan",
    plan_required_for_filters:
      "Paket {{plan}} diperlukan untuk menambah filter khusus",
    plan_required_for_categories:
      "Paket {{plan}} diperlukan untuk menggunakan kategori khusus",
    plan_required_for_linked_accounts:
      "Paket {{plan}} diperlukan untuk menambah akun yang masuk",
    plan_required_for_synced_accounts:
      "Paket {{plan}} diperlukan untuk menambah akun yang disinkronkan",
    plan_required_for_send_only_accounts:
      "Paket {{plan}} diperlukan untuk menambah akun khusus pengiriman",
    plan_required_for_folders:
      "Paket {{plan}} diperlukan untuk menambah folder",
    plan_required_for_storage:
      "Paket {{plan}} diperlukan untuk menambah penyimpanan",
    plan_required_for_advanced_aliases:
      "Paket {{plan}} diperlukan untuk pengaturan alias lanjutan",
    plan_required_for_alias_photos:
      "Paket {{plan}} diperlukan untuk foto alias",
    plan_required_for_alias_rules:
      "Paket {{plan}} diperlukan untuk aturan alias",
    plan_required_for_external_relay:
      "Paket {{plan}} diperlukan untuk relay eksternal",
    plan_required_for_auto_delete:
      "Paket {{plan}} diperlukan untuk pembersihan spam dan Sampah otomatis",
    plan_required_for_auto_forwarding:
      "Paket {{plan}} diperlukan untuk penerusan otomatis",
    plan_required_for_catch_all:
      "Paket {{plan}} diperlukan untuk alamat catch-all",
    plan_required_for_priority_support:
      "Paket {{plan}} diperlukan untuk dukungan prioritas",
    recovery_codes_backup_ahead:
      "Kode pemulihan Anda tidak dapat disimpan karena perangkat ini memiliki cadangan pemulihan yang lebih baru daripada server. Hubungi dukungan untuk mendapatkan bantuan.",
    unsubscribe_confirm: "Konfirmasi berhenti berlangganan",
    unsubscribe_confirm_enabled:
      "Konfirmasi sebelum membuka halaman berhenti berlangganan pengirim",
    unsubscribe_confirm_disabled:
      "Halaman berhenti berlangganan terbuka tanpa konfirmasi",
    download_location: "Lokasi unduhan",
    download_location_description:
      "Pilih folder tempat file yang Anda unduh disimpan.",
    download_location_change: "Ubah",
    download_location_reset: "Atur ulang",
    download_location_changed:
      "Unduhan sekarang disimpan ke folder yang Anda pilih.",
    download_location_reset_done:
      "Unduhan sekarang disimpan ke folder Unduhan Anda.",
    download_location_unwritable:
      "Anda tidak dapat menyimpan unduhan ke folder ini. Pilih folder lain.",
    download_location_unavailable:
      "Folder ini tidak tersedia, sehingga unduhan disimpan ke folder Unduhan Anda sampai folder ini tersedia lagi.",
    import_too_large_skipped:
      "{{count}} email melebihi batas {{limit}} MB dan tidak diimpor",
    import_too_large_skipped_one:
      "{{count}} email melebihi batas {{limit}} MB dan tidak diimpor",
    import_failure_read_failed: "{{count}} tidak dapat dibaca dari file",
    import_failure_prepare_failed:
      "{{count}} tidak dapat disiapkan untuk impor",
    import_failure_server_rejected: "{{count}} tidak diterima oleh server",
    import_failure_upload_failed:
      "{{count}} tidak dapat diunggah. Periksa koneksi Anda.",
    import_reason_too_large: "Terlalu besar untuk diimpor",
    import_reason_unreadable_encoding: "Encoding teks tidak dapat dibaca",
    import_reason_missing_sender: "Tidak ada alamat pengirim",
    import_reason_empty_message: "Tidak ada subjek, isi, atau lampiran",
    import_reason_unsupported_file: "Bukan file email",
    import_reason_unrecognized_format: "Format file tidak dikenali",
    import_reason_no_messages: "Tidak ada pesan di file",
    import_reason_parse_failed: "Tidak dapat dibaca sebagai email",
    import_reason_read_failed: "File tidak dapat dibuka",
    import_reason_duplicate: "Sudah ada di kotak surat Anda",
    import_reason_draft_skipped: "Draf atau obrolan, tidak diimpor",
    import_reason_trash_skipped: "Di Sampah, tidak diimpor",
    import_reason_encryption_failed: "Tidak dapat dienkripsi",
    import_reason_upload_failed: "Gagal mengunggah",
    import_reason_server_rejected: "Ditolak oleh server",
    import_reason_unconfirmed: "Unggahan tidak terkonfirmasi. Impor file lagi.",
    import_reason_storage_full: "Penyimpanan Anda penuh",
    import_reason_cancelled: "Impor dibatalkan",
    import_skipped_list_title: "Tidak diimpor ({{count}})",
    import_download_report: "Unduh daftar",
    import_report_file: "File",
    import_report_message: "Pesan",
    import_report_reason: "Alasan",
    import_report_message_number: "Pesan {{number}}",
    import_retry_failed: "Coba lagi yang gagal",
    alias_delivery_log_from: "Dari {{sender}}",
    show_reply_buttons: "Tampilkan tombol balas",
    show_reply_buttons_description:
      "Tampilkan tombol Balas dan Teruskan di bawah setiap pesan. Anda tetap dapat membalas dari menu pesan atau dengan pintasan keyboard.",
    show_inbox_footer: "Tampilkan footer daftar email",
    show_inbox_footer_description:
      "Tampilkan penggunaan penyimpanan, tautan hukum, dan aktivitas perangkat terbaru di bawah daftar email Anda.",
    screener_tab: "Penyaring pengirim",
    screener_title: "Penyaring pengirim",
    screener_description:
      "Tahan email dari orang yang belum pernah menulis kepada Anda sampai Anda memutuskan.",
    screener_hold: "Tahan email dari pengirim baru",
    screener_hold_description:
      "Semua orang yang sudah ada di kotak surat Anda tetap bisa menghubungi Anda.",
    screener_scope: "Saring email yang dikirim ke",
    screener_scope_description:
      "Alias dengan penyematan pengirim dilewati, karena penyematan sudah menentukan siapa yang bisa menghubunginya.",
    screener_scope_all: "Semua alamat",
    screener_scope_some: "Hanya beberapa alamat",
    screener_scope_pinned:
      "Penyematan pengirim sudah menentukan siapa yang bisa menghubungi alias ini",
    screener_scope_none: "Pilih setidaknya satu alamat, atau saring semuanya.",
    screener_undecided: "Jika Anda tidak memutuskan",
    screener_undecided_description:
      "Apa yang terjadi pada email dari pengirim yang tidak pernah Anda putuskan.",
    screener_undecided_keep: "Tetap menunggu",
    screener_undecided_30: "Hapus setelah 30 hari",
    screener_undecided_90: "Hapus setelah 90 hari",
    screener_notify: "Beri tahu saya tentang pengirim baru",
    screener_notify_description:
      "Dapatkan notifikasi saat ada orang baru yang menunggu.",
    screener_bypass_title: "Loloskan tanpa bertanya",
    screener_bypass_description:
      "Email dari orang-orang ini melewati penyaring.",
    screener_bypass_contacts: "Orang di kontak Anda",
    screener_bypass_contacts_description:
      "Diperiksa di perangkat Anda. Kontak Anda tidak pernah keluar dari perangkat.",
    screener_bypass_sent_to: "Orang yang pernah Anda kirimi email",
    screener_bypass_replies: "Balasan untuk email yang Anda kirim",
    screener_bypass_allowlist: "Pengirim di daftar izin Anda",
    screener_decisions_title: "Keputusan Anda",
    screener_decisions_description:
      "Ubah keputusan tentang siapa pun yang Anda izinkan atau blokir.",
    screener_decisions_search: "Cari pengirim...",
    screener_decisions_empty: "Anda belum memutuskan tentang siapa pun.",
    screener_decisions_no_match:
      "Tidak ada pengirim yang cocok dengan pencarian Anda.",
    screener_decision_let_in: "Diizinkan",
    screener_decision_block: "Diblokir sepenuhnya",
    screener_decision_spam: "Dikirim ke Spam",
    screener_decision_label: "Keputusan untuk {{email}}",
    screener_decisions_more: "Tampilkan lainnya",
    screener_decisions_failed: "Keputusan Anda tidak dapat dimuat.",
    screener_decision_changed: "Keputusan diperbarui",
    screener_footer:
      "Pengirim yang Anda izinkan tetap melewati filter spam. Pengirim yang Anda blokir juga muncul di Diblokir.",
    screener_settings_failed: "Pengaturan penyaring tidak dapat dimuat.",
  },
  plan_pricing: {
    title: "Satu paket untuk semua layanan Aster",
    subtitle:
      "Setiap paket mencakup email dan kalender terenkripsi ujung ke ujung, dan setiap paket berbayar disertai jaminan uang kembali 30 hari.",
    tabs_label: "Jenis paket",
    tab_personal: "Aster Personal",
    tab_family: "Aster Family",
    billing_label: "Periode penagihan",
    monthly: "Bulanan",
    annual: "Tahunan",
    save_note: "Hemat hingga {{ percent }}% dengan bayar tahunan",
    most_popular: "Paling populer",
    free_no_card: "Gratis selamanya. Tanpa kartu.",
    per_month_annual: "per bulan, ditagih {{ amount }} per tahun",
    per_month_monthly: "per bulan, ditagih setiap bulan",
    save_per_year: "Anda hemat {{ amount }} per tahun",
    save_if_annual: "Hemat {{ amount }} dengan penagihan tahunan",
    cta_free: "Mulai gratis",
    cta_plan: "Pilih {{ plan }}",
    card_guarantee: "Jaminan uang kembali 30 hari",
    apps_label: "Aplikasi yang disertakan",
    list_first: "{{ plan }} mencakup:",
    list_next: "Semua yang ada di {{ plan }}, ditambah:",
    up_to: "Hingga {{ number }}",
    unlimited: "Tidak terbatas",
    storage: "penyimpanan terenkripsi",
    shared_storage: "penyimpanan bersama",
    accounts: "akun terpisah",
    alias_one: "alias email",
    aliases: "alias email",
    domain_one: "domain kustom",
    domains: "domain kustom",
    external_account_one: "akun email terhubung",
    external_accounts: "akun email terhubung",
    folders: "folder, label, dan aturan email",
    attachments: "lampiran",
    calendar_one_booking: "kalender dan 1 halaman pemesanan",
    calendar_bookings: "kalender dan {{ booking }} halaman pemesanan",
    privacy: "Enkripsi ujung ke ujung dan pemblokiran pelacak",
    bridge: "Gunakan email Aster Anda di aplikasi email lain",
    vanguard: "Kunci aplikasi Aster Vanguard dan Lockdown Mode",
    display_address: "Domain atau alias sebagai alamat utama",
    family_aliases: "Alias keluarga bersama",
    notes_line:
      "Harga dalam dolar AS. Paket berbayar pertama Anda disertai jaminan uang kembali 30 hari, dan Anda bisa membatalkan kapan saja.",
    compare_all: "Bandingkan semua fitur",
    discounts_line:
      "Pelajar, mahasiswa, dan jurnalis mendapat diskon 30% untuk Star, Nova, dan Supernova selama 12 bulan setelah verifikasi.",
    discounts_link: "Lihat apakah Anda memenuhi syarat",
    shared_line:
      "Untuk berbagi paket, pilih Duo untuk dua orang atau Family untuk hingga enam orang.",
    shared_link: "Bandingkan Duo dan Family",
  },
};
