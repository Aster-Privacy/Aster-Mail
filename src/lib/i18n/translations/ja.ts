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
export const ja = {
  common: {
    safety_number_compare: "安全番号を比べる",
    safety_number_section_title: "暗号化",
    safety_number: "安全番号",
    safety_number_not_verified: "未確認",
    safety_number_verified: "確認済み",
    safety_number_status_changed: "変更あり",
    safety_number_changed: "安全番号が変更されました",
    safety_number_description:
      "暗号化されたメールを {{name}} だけが読めることを確認するには、対面または通話で、{{name}} のデバイスに表示される数字とこの数字を比べてください。",
    safety_number_changed_description:
      "{{name}} の暗号鍵が変更されました。メールは引き続き暗号化されています。{{name}} の鍵をほかの誰も持っていないことを確認するには、安全番号をもう一度比べてください。",
    safety_number_unavailable:
      "現在、安全番号を表示できません。しばらくしてからもう一度お試しください。",
    safety_number_copy: "番号をコピー",
    safety_number_mark_verified: "確認済みにする",
    safety_number_clear: "確認を解除",
    safety_number_record_unreadable:
      "この連絡先の保存済みの確認情報は、このデバイスで読み取れません。削除してから、安全番号をもう一度比較してください。",
    safety_number_save_failed:
      "確認を保存できませんでした。もう一度お試しください。",
    safety_number_check_again: "もう一度確認",
    safety_number_unchecked_description:
      "Aster は、以前の確認内容から {{name}} の暗号化キーを確認できません。{{name}} を確認済みのままにするには、安全番号をもう一度比べてください。",
    safety_number_unchecked_send_title: "先に安全番号を比べますか？",
    safety_number_unchecked_send_description:
      "Aster は、以前の確認内容から {{name}} の暗号化キーを確認できません。比べずにこのメッセージを送信すると、{{name}} は未確認のままになり、次回も確認を求められます。",
    safety_number_send_once: "このメッセージを送信",
    safety_number_unbound_remove:
      "{{name}}の現在の暗号化キーをアカウントと照合できないため、確認できません。比較を求められないようにするには、確認を削除してください。",
    safety_number_unbound:
      "この連絡先の暗号化キーがアカウントと一致しないため、この安全番号はまだ確認できません。メッセージを送信してから、もう一度お試しください。",
    couldnt_load: "読み込めませんでした。",
    try_again_action: "再試行",
    merge_primary_label: "メイン",
    merge_make_primary: "メインにする",
    merge_primary_description:
      "メインの連絡先の情報が残り、すべてのメールアドレスがまとめられます。ほかの連絡先はゴミ箱に移動します。",
    add_group: "グループを追加",
    add_to_group: "グループに追加",
    added_to_group: "グループに追加しました",
    app_lock_attempts_remaining_one: "残り {{count}} 回",
    bulk_create_hint:
      "1 行に 1 件の連絡先を入力します。名前とメールアドレスをまとめて保存するには、アドレスを山かっこで囲みます。",
    bulk_create_placeholder: "Ada Lovelace <ada@example.com>",
    bulk_create_ready: "{{count}} 件の連絡先を作成できます",
    change_history: "変更履歴",
    change_photo: "写真を変更",
    clear_selection: "選択を解除",
    contact_change_undone: "変更を元に戻しました",
    contact_moved_to_trash: "連絡先をゴミ箱に移動しました",
    contact_restored: "連絡先を復元しました",
    contacts_created: "{{count}} 件の連絡先を作成しました",
    contacts_deleted_one: "{{count}} 件の連絡先を削除しました",
    contacts_exported: "連絡先を書き出しました",
    contacts_in_trash_notice: "ゴミ箱の連絡先は 30 日後に完全に削除されます。",
    contacts_moved_to_trash: "連絡先をゴミ箱に移動しました",
    contacts_starred_one: "{{count}} 件の連絡先にスターを付けました",
    contacts_unstarred_one: "{{count}} 件の連絡先のスターを外しました",
    contacts_updated_stat: "更新済み",
    conversations_added_label_one:
      "{{count}}件の会話にラベル {{label}} を追加しました",
    conversations_marked_as_not_spam_bulk_one:
      "{{count}}件の会話を迷惑メールではないとして報告しました",
    conversations_marked_as_read_bulk_one: "{{count}}件の会話を既読にしました",
    conversations_marked_as_spam_bulk_one:
      "{{count}}件の会話を迷惑メールとして報告しました",
    conversations_marked_as_unread_bulk_one:
      "{{count}}件の会話を未読にしました",
    conversations_moved_to_folder_one:
      "{{count}}件の会話を {{folder}} に移動しました",
    conversations_moved_to_inbox_bulk_one:
      "{{count}}件の会話を受信トレイに移動しました",
    conversations_removed_from_folder_one:
      "{{count}}件の会話を {{folder}} から削除しました",
    conversations_removed_label_one:
      "{{count}}件の会話からラベル {{label}} を削除しました",
    conversations_restored_bulk_one: "{{count}}件の会話を復元しました",
    conversations_snoozed_bulk_one: "{{count}}件の会話をスヌーズしました",
    conversations_starred_bulk_one: "{{count}}件の会話にスターを付けました",
    conversations_unstarred_bulk_one: "{{count}}件の会話のスターを外しました",
    create_contact: "連絡先を作成",
    create_multiple_contacts: "複数の連絡先を作成",
    days_ago_long_one: "{{count}}日前",
    days_remaining_one: "残り {{count}}日",
    delete_contacts: "連絡先を削除",
    delete_contacts_confirmation_one:
      "{{count}} 件の連絡先を削除しますか。この操作は取り消せません。",
    delete_group: "グループを削除",
    deselect_contact: "連絡先の選択を解除",
    discard: "破棄",
    drafts_deleted_one: "{{count}}件の下書きを完全に削除しました",
    email_count_one: "{{count}} 件のメール",
    emails_added_to_folder_one: "{{count}}件のメールを{{folder}}に追加しました",
    emails_archived_one: "{{count}}件のメールをアーカイブしました",
    emails_from_senders_archived_one:
      "{{senders}} からの {{count}} 件のメールをアーカイブしました",
    emails_from_senders_deleted_one:
      "{{senders}} からの {{count}} 件のメールを削除しました",
    emails_marked_as_read_one: "{{count}}件のメールを既読にしました",
    emails_moved_to_trash_one: "{{count}}件のメールをゴミ箱に移動しました",
    emails_permanently_deleted_one: "{{count}}件のメールを完全に削除しました",
    emails_snoozed_until_one:
      "{{count}}件のメールを{{time}}までスヌーズしました",
    emails_starred_one: "{{count}}件のメールにスターを付けました",
    emails_unstarred_one: "{{count}}件のメールのスターを外しました",
    emails_will_reappear_one:
      "{{count}} 件のメールは {{time}} に再表示されます",
    export_selection_vcf: "vCard として書き出す",
    failed_to_add_to_group: "連絡先をグループに追加できませんでした。",
    failed_to_delete_group: "グループを削除できませんでした。",
    failed_to_load_groups: "グループを読み込めませんでした。",
    failed_to_move_to_trash: "連絡先をゴミ箱に移動できませんでした。",
    file_count_one: "{{count}} 個のファイル",
    frequent_contacts: "よく使う連絡先",
    frequent_contacts_hint:
      "最もよくメールをやり取りする相手がここに表示されます。",
    group_contact_count: "{{count}} 件の連絡先",
    group_member_count: "メンバー {{count}} 人",
    group_created: "グループを作成しました",
    group_deleted: "グループを削除しました",
    open_group_label: "グループ「{{name}}」を開く、{{count}}",
    add_members: "メンバーを追加",
    add_members_count: "{{count}}件を追加",
    add_members_title: "{{name}}にメンバーを追加",
    add_members_none_left: "すべての連絡先がすでにこのグループに入っています。",
    edit_group: "グループを編集",
    group_empty_add_hint:
      "このグループに連絡先を追加するには、「メンバーを追加」を選択します。",
    group_members_label: "{{name}}のメンバー",
    group_empty_title: "このグループに連絡先はありません",
    group_name: "グループ名",
    groups: "グループ",
    hours_ago_long_one: "{{count}}時間前",
    hours_remaining_one: "残り {{count}}時間",
    images_count_one: "{{count}} 件の画像",
    import_no_group: "グループなし",
    import_select_all: "すべて選択",
    in_x_minutes_one: "{{count}}分後",
    manage_contacts: "連絡先を管理",
    merge_and_fix: "統合して修正",
    minutes_ago_long_one: "{{count}}分前",
    minutes_remaining_one: "残り {{count}}分",
    months_ago_long_one: "{{count}}か月前",
    more_aliases_one: "他 {{count}} 件のエイリアス",
    more_folders_one: "他 {{count}} 件のフォルダ",
    more_labels_one: "他 {{count}} 件のラベル",
    n_conversations_archived_one: "{{count}}件の会話をアーカイブしました",
    n_conversations_moved_to_trash_one:
      "{{ count }}件の会話をゴミ箱に移動しました",
    newsletters_archived_one: "{{count}}件のニュースレターをアーカイブしました",
    no_contacts_in_trash: "ゴミ箱は空です",
    no_duplicates_found: "修正が必要な重複はありません",
    no_email: "メールアドレスなし",
    no_frequent_contacts: "よく使う連絡先はまだありません",
    no_groups_match: "検索に一致するグループはありません",
    no_other_contacts: "ほかの連絡先はありません",
    security_center: "セキュリティセンター",
    other_contacts: "その他",
    other_contacts_hint:
      "メールから保存され、まだ名前のないアドレスがここに表示されます。",
    preview_contact: "連絡先をプレビュー",
    print_contacts: "連絡先を印刷",
    search_groups: "グループを検索",
    select_contact: "連絡先を選択",
    sender_count_one: "{{count}} 人の送信者",
    share_contact: "連絡先を共有",
    some_contacts_not_created: "一部の連絡先を作成できませんでした。",
    spam_emails_moved_to_trash_one:
      "{{count}}件の迷惑メールをゴミ箱に移動しました",
    spam_emails_permanently_deleted_one:
      "{{count}}件の迷惑メールを完全に削除しました",
    taps_to_developer_mode_one: "開発者モードまであと {{count}} 回タップ",
    trash_days_left: "残り {{count}} 日",
    undo_change: "変更を元に戻す",
    weeks_ago_long_one: "{{count}}週間前",
    weeks_remaining_one: "残り {{count}}週間",
    delete_folder_account_password: "アカウントのパスワード",
    delete_folder_step_up_hint:
      "このフォルダはパスワードで保護されています。削除するにはアカウントのパスワードを入力してください。",
    delete_folder_totp_code: "2ファクタ認証コード",
    delete_folder_purge_option: "中のメールを完全に削除する",
    delete_folder_purge_warning:
      "完全に削除したメールはすべてのデバイスから消え、復元できません。",
    delete_folder_purge_acknowledge:
      "このメールを復元できないことを理解しました。",
    delete_folder_purged_items:
      "フォルダを削除し、{count} 件のメッセージを完全に削除しました。",
    delete_folder_deleted_no_purge:
      "フォルダを削除しました。中のメールはアカウントに残ります。",
    delete_folder_password_required:
      "アカウントのパスワードを入力してください。",
    delete_folder_totp_required: "2ファクタ認証コードを入力してください。",
    mail_key_upgrade_title: "保存済みのメールを更新しています",
    mail_key_upgrade_running:
      "Aster Mail は保存済みのメッセージを現在の鍵で再暗号化しています。完了するまでこのウィンドウを開いたままにしてください。",
    mail_key_upgrade_progress: "{count} 件のメッセージを確認しました",
    mail_key_upgrade_failed:
      "Aster Mail は保存済みのメッセージの更新を完了できませんでした。メールは変更されていません。接続を確認してから、もう一度お試しください。",
    mail_key_upgrade_retry: "再試行",
    mail_key_upgrade_done_title: "一部の古いメッセージを開けません",
    mail_key_upgrade_skipped:
      "{count} 件のメッセージをまだ更新できていません。",
    mail_key_upgrade_unreadable:
      "現在の鍵では {count} 件の古いメッセージを開けません。ほかのメールは通常どおり使用でき、削除されたものはありません。これらのメッセージを開くには、リカバリーコード、以前のパスワード、または鍵ファイルでデータを復元してください。",
    mail_key_upgrade_unreadable_info_title:
      "一部のメッセージがロックされている理由",
    mail_key_upgrade_unreadable_info:
      "Aster Mail は、アカウントに属する鍵でメールを暗号化します。パスワードの変更やアカウントの復元の後、古いメッセージには以前の鍵が必要な場合があります。データを復元すると、その鍵が再び追加されます。すべてのメッセージを開ける場合は、このウインドウを閉じてかまいません。",
    delete_folder_verification_failed:
      "パスワードとコードを確認して、もう一度お試しください。",
    qr_code: "QRコード",
    profile_picture_removed: "プロフィール写真を削除しました",
    failed_remove_profile_picture:
      "プロフィール画像を削除できませんでした。もう一度お試しください。",
    remove_photo: "写真を削除",
    profile_picture_title: "プロフィール写真を変更",
    profile_picture_gallery: "ギャラリーから選択",
    profile_picture_gallery_hint: "Asterの背景から1つ選びます",
    profile_picture_upload: "デバイスからアップロード",
    profile_picture_upload_hint: "JPEG、PNG、WebP、5 MBまで",
    profile_picture_gallery_failed:
      "ギャラリーを読み込めませんでした。接続を確認して、もう一度お試しください。",
    profile_picture_categories: "ギャラリーのカテゴリ",
    profile_picture_cat_all: "すべて",
    profile_picture_cat_space: "宇宙",
    profile_picture_cat_night_sky: "夜空",
    profile_picture_cat_water: "水",
    profile_picture_cat_planets: "惑星",
    profile_picture_cat_landscapes: "風景",
    profile_picture_cat_forest: "森",
    profile_picture_cat_cities: "都市",
    profile_picture_cat_aurora: "オーロラ",
    profile_picture_cat_mountains: "山",
    profile_picture_cat_ocean: "海",
    profile_picture_cat_desert: "砂漠",
    profile_picture_credit:
      "写真: {{credit}}。トリミングとサイズ変更を行っています。",
    toggle_alias: "このエイリアスを有効または無効にする",
    enter_passphrase: "パスフレーズを入力してください",
    app_name: "Aster Mail",
    loading_stuck: "通常より時間がかかっています",
    boot_failed_title: "Aster Mail を読み込めませんでした",
    boot_failed_text: "接続を確認して、もう一度お試しください。",
    boot_clear_cache: "キャッシュを消去して再読み込み",
    reload_page: "再読み込み",
    loading: "読み込み中...",
    save: "保存",
    cancel: "キャンセル",
    delete: "削除",
    edit: "編集",
    create: "作成",
    search: "検索",
    close: "閉じる",
    confirm: "確認",
    contact_support: "サポートに問い合わせる",
    back: "戻る",
    next: "次へ",
    previous: "前へ",
    done: "完了",
    yes: "はい",
    no: "いいえ",
    ok: "OK",
    retry: "再試行",
    refresh: "更新",
    copy: "コピー",
    copied: "コピーしました",
    inactive: "無効",
    download: "ダウンロード",
    upload: "アップロード",
    unsupported_image_type:
      "このファイル形式には対応していません。画像を PNG、JPEG、WebP、または GIF として保存してから、もう一度お試しください。",
    csv_too_large:
      "この CSV は 10,000 行を超えています。すべてインポートするには、より小さなファイルに分割してそれぞれをインポートしてください。",
    export: "エクスポート",
    import: "インポート",
    select_all: "すべて選択",
    deselect_all: "すべて選択解除",
    no_results: "結果が見つかりません",
    show_more: "もっと表示",
    show_less: "表示を減らす",
    contacts: "連絡先",
    send_feedback_to_aster: "Aster にフィードバックを送信",
    folders: "フォルダ",
    add_to_folders: "フォルダに追加",
    more: "その他",
    less: "表示を減らす",
    mail: "メール",
    labels: "ラベル",
    no_folders_yet: "フォルダはまだありません",
    no_labels_yet: "ラベルはまだありません",
    label_unable_to_decrypt: "復号できません",
    aliases: "エイリアス",
    no_aliases_yet: "エイリアスはまだありません",
    storage_used: "使用済みストレージ",
    storage_under_one_percent: "1% 未満",
    upgrade: "アップグレード",
    of: "/",
    page: "ページ",
    aster_mail: "Aster Mail",
    aster_domains: "Aster Domains",
    aster_apps: "Aster のアプリ",
    app_name_mail: "メール",
    app_name_calendar: "カレンダー",
    app_current_tip: "{{app}}(現在)",
    app_description_mail: "エンドツーエンド暗号化メール",
    app_you_are_here: "表示中",
    app_description_calendar: "エンドツーエンド暗号化カレンダー",
    app_description_domains: "Buy and manage your domains",
    aster_account: "マイ Aster アカウント",
    signs_in_as: "Aster アドレス: {{email}}",
    workspace_title: "{{name}}のワークスペース | Aster Mail",
    create_folder: "フォルダを作成",
    create_label: "ラベルを作成",
    more_folders: "他{{count}}件のフォルダ",
    more_labels: "他{{count}}件のラベル",
    saved: "保存しました",
    settings_not_saved: "保存されていません",
    saving: "保存中...",
    searching: "検索中...",
    update: "更新",
    add: "追加",
    resend: "再送信",
    verified: "認証済み",
    not_verified: "未認証",
    reset_all_settings: "すべての設定をリセット",
    restore_defaults_description: "すべての設定をデフォルト値に戻します",
    reset_confirm_message:
      "すべての設定をリセットしますか？すべての設定がデフォルト値に戻ります。",
    all_settings_reset: "すべての設定がデフォルトにリセットされました",
    delete_account: "アカウントを削除",
    erase_all_data: "すべてのコンテンツとデータを完全に消去します",
    display_name_visible: "ワークスペースの他のメンバーに表示される名前",
    inactivity_window: "未使用期間",
    inactivity_window_description:
      "この月数のあいだ使われなかった無料アカウントは完全に削除されます。警告は Aster の受信トレイと復旧用メールアドレスに送られます。",
    inactivity_window_info_title: "未使用ポリシーの仕組み",
    inactivity_window_info_description:
      "設定した期間アカウントにアクティビティがない場合、アカウントはすべてのデータとともに完全に削除されます。アクティビティには、ウェブ、デスクトップ、モバイル、Bridge のいずれかのクライアントからのサインインが含まれます。非アクティブな状態が {{first}}、{{second}}、{{final}} 続いた時点で、Aster の受信箱と復旧用メールアドレスの両方に警告メールが送信されます。有料プランの加入者はこのポリシーの対象外です。",
    inactivity_window_step_up_description:
      "安全のため、未使用期間を変更するにはパスワードを確認してください。",
    inactivity_window_months: "{{n}} か月",
    inactivity_window_saved: "未使用期間を更新しました",
    recovery_email: "復旧用メールアドレス",
    recovery_email_description:
      "アカウントの復旧に使用されるメールアドレスです",
    recovery_email_modal_description:
      "アクセスできなくなった場合にアカウントを復旧するために使用されます。",
    recovery_email_readable_notice:
      "このアドレスに確認メッセージとパスワードのリセットメッセージを送信するため、Aster Mail はサーバー上にこのアドレスの読み取り可能なコピーを保持します。",
    enter_recovery_email: "復旧用メールアドレスを入力",
    enter_valid_email: "有効なメールアドレスを入力してください",
    failed_to_save:
      "変更が保存されませんでした。接続を確認して、もう一度お試しください。以前の状態はそのまま残っています。",
    verification_sent:
      "{{email}}に確認メールを送信しました。受信トレイを確認し、リンクをクリックして認証してください。",
    verification_email_sent: "確認メールを送信しました",
    failed_verification_email:
      "認証メールを送信できませんでした。しばらくしてからもう一度お試しください。アカウントに変更はありません。",
    profile_picture_updated: "プロフィール画像を更新しました",
    failed_save_profile_picture:
      "新しいプロフィール画像を保存できませんでした。もう一度お試しください。以前の画像が引き続き表示されます。",
    failed_upload_image: "もう一度お試しください。",
    valid_image_error:
      "このファイルは対応している画像ではありません。JPEG、PNG、WebP のいずれかのファイルを使用してください。",
    image_size_error:
      "この画像は 5 MB の上限を超えています。より小さい画像か、圧縮した画像を使用してください。",
    recovery_conflict:
      "このアドレスはすでに上限の20件のAsterアカウントで使われています。別のアドレスを使ってください。",
    copied_to_clipboard: "クリップボードにコピーしました",
    address_copied_to_clipboard: "アドレスをクリップボードにコピーしました",
    offline: "オフライン",
    offline_features_limited:
      "現在オフラインです。接続が戻るまで、一部の機能は利用できません。",
    back_online: "オンラインに復帰",
    dont_ask_again: "今後表示しない",
    enable: "有効にする",
    test: "テスト",
    preview: "プレビュー",
    general: "一般",
    name: "名前",
    description: "説明",
    color: "色",
    rename: "名前を変更",
    remove: "削除",
    apply: "適用",
    manage: "管理",
    undo: "元に戻す",
    undo_all: "{count} 件すべて元に戻す",
    send_now: "今すぐ送信",
    create_subfolder: "サブフォルダを作成",
    mute_notifications: "通知をミュート",
    unmute_notifications: "ミュートを解除",
    notifications_muted: "通知はミュート中",
    remove_lock: "ロックを解除",
    lock: "ロック",
    folder_password_settings: "パスワード設定",
    lock_all_folders: "保護されたフォルダをすべてロック",
    lock_all_folders_description:
      "現在ロック解除されている保護フォルダをすべてロックします",
    folder_locked_notice: "フォルダをロックしました",
    folders_locked_notice: "保護されたフォルダをロックしました",
    change_color: "色を変更",
    delete_folder: "フォルダを削除",
    edit_reschedule: "編集と再スケジュール",
    reschedule: "再スケジュール",
    send_time_updated: "送信時刻を更新しました",
    cancel_scheduled: "スケジュールをキャンセル",
    unlock_folder: "フォルダのロックを解除",
    lock_folder: "フォルダをロック",
    extra_protection_layer: "フォルダのパスワード",
    lock_folder_description:
      "フォルダを開くにはこのパスワードが必要です。フォルダ内のメールは、ほかのメールと同じ暗号化で保護されます。",
    unlock_folder_description:
      "フォルダのパスワードを削除します。フォルダ内のメールの暗号化は変わりません。",
    lock_extra_security:
      "パスワードはいつでも削除できます。",
    rename_folder: "フォルダの名前を変更",
    rename_folder_description: "このフォルダの新しい名前を入力してください",
    folder_name: "フォルダ名",
    move_folder: "フォルダを移動",
    move_folder_description: "新しい親フォルダを選択",
    select_parent_folder: "親フォルダを選択",
    top_level_no_parent: "トップレベル（親なし）",
    parent_folder: "親フォルダ",
    create_sublabel: "サブラベルを作成",
    move_label: "ラベルを移動",
    move_label_description: "このラベルの新しい親ラベルを選択",
    select_parent_label: "親ラベルを選択",
    parent_label: "親ラベル",
    no_parent_label: "トップレベル（親なし）",
    failed_to_move_label:
      "このラベルを移動できませんでした。もう一度お試しください。",
    label_delete_keeps_sublabels:
      "サブラベルは削除されず、1 つ上の階層に移動します。",
    move_up: "上へ移動",
    hide_from_sidebar: "サイドバーから非表示",
    show_in_sidebar: "サイドバーに表示",
    hidden_from_sidebar: "サイドバーで非表示",
    alias_hidden_from_sidebar_toast:
      "エイリアスをサイドバーから非表示にしました",
    alias_shown_in_sidebar_toast: "エイリアスをサイドバーに表示しました",
    aliases_all_hidden_from_sidebar:
      "すべてのエイリアスがサイドバーで非表示になっています。",
    labels_sorted_a_to_z: "ラベルを A から Z の順に並べ替えました",
    move_down: "下へ移動",
    sort_a_to_z: "名前順で並べ替え",
    folders_sorted_a_to_z: "フォルダを名前順に並べ替えました",
    move_to: "移動先",
    change_folder_color: "フォルダの色を変更",
    select_a_color: "色を選択",
    delete_folder_warning:
      "フォルダを削除します。この操作は元に戻せません。中のメールはアカウントに残りますが、このフォルダには分類されなくなります。",
    delete_folder_subfolders: " サブフォルダはトップレベルに移動されます。",
    delete_folder_confirm: "このフォルダを削除してもよろしいですか",
    collapse_all: "すべて折りたたむ",
    expand_all: "すべて展開",
    unsubscribed_successfully: "配信停止しました",
    unsubscribe_error_manual:
      "自動で購読解除できませんでした。送信者のサイトで購読解除するには、「リンクを開く」を選択してください。",
    one_click_unsubscribe_available: "ワンクリック配信停止が利用可能",
    email_unsubscribe_available: "メールでの配信停止が利用可能",
    unsubscribe_link_available: "配信停止リンクが利用可能",
    folder_name_too_long:
      "フォルダ名は {{max}} 文字までです。短い名前を使用してください。",
    folder_already_exists:
      "同じ名前のフォルダがすでにあります。別の名前を選択してください。",
    label_name_too_long:
      "ラベル名は {{max}} 文字までです。短い名前を使用してください。",
    label_already_exists:
      "同じ名前のラベルがすでにあります。別の名前を選択してください。",
    saved_at_time: "{{ time }} に保存",
    saved_on_date: "{{ date }} に保存",
    now: "今",
    new_message: "新規メッセージ",
    expand: "展開",
    collapse: "折りたたむ",
    minimize: "最小化",
    fullscreen: "全画面表示",
    exit_fullscreen: "全画面表示を終了",
    delete_draft: "下書きを削除",
    remove_formatting: "書式を削除",
    remove_formatting_warning:
      "プレーンテキストに切り替えると、この下書きの書式がすべて削除され、元に戻せません。他の下書きには影響ありません。",
    seconds: "秒",
    password_protected: "パスワード保護",
    open_menu: "メニューを開く",
    collapse_sidebar: "サイドバーを折りたたむ",
    expand_sidebar: "サイドバーを展開",
    close_menu: "メニューを閉じる",
    keyboard_shortcuts: "キーボードショートカット",
    skip_to_content: "メインコンテンツにスキップ",
    main_navigation: "メインナビゲーション",
    enable_shortcuts: "ショートカットを有効にする",
    shortcuts_disabled_message:
      "キーボードショートカットはオフになっています。使用するには、設定 > アクセシビリティでオンにしてください。",
    navigation: "ナビゲーション",
    actions: "アクション",
    global: "グローバル",
    search_emojis: "絵文字を検索...",
    skin_tone: "肌の色",
    skin_tone_default: "デフォルト",
    skin_tone_light: "明るい",
    skin_tone_medium_light: "やや明るい",
    skin_tone_medium: "中間",
    skin_tone_medium_dark: "やや暗い",
    skin_tone_dark: "暗い",
    wrap: "折り返す",
    unwrap: "折り返しを解除",
    source_copied_to_clipboard: "ソースをクリップボードにコピーしました",
    phone: "電話",
    company: "会社",
    street: "番地",
    city: "市区町村",
    state: "都道府県",
    country: "国",
    birthday: "誕生日",
    birthday_month: "月",
    birthday_day: "日",
    birthday_year_optional: "年（任意）",
    notes: "メモ",
    hide_notes: "メモを非表示",
    sender_note_load_failed: "メモを読み込めませんでした。",
    sender_note_save_failed: "メモを保存できませんでした。",
    favorite: "お気に入り",
    favorited: "お気に入り済み",
    added_to_favorites: "お気に入りに追加しました",
    removed_from_favorites: "お気に入りから削除しました",
    favorites: "お気に入り",
    has_email: "メールあり",
    has_phone: "電話番号あり",
    has_company: "会社あり",
    recently_added: "最近追加",
    sort: "並べ替え",
    delete_contact: "連絡先を削除",
    delete_selected_contacts: "選択した連絡先を削除",
    search_contacts: "連絡先を検索...",
    later_today: "今日中",
    tomorrow: "明日",
    this_weekend: "今週末",
    next_week: "来週",
    next_month: "来月",
    tomorrow_morning: "明日の朝",
    in_one_hour: "1時間後",
    tonight: "今夜",
    tomorrow_afternoon: "明日の午後",
    monday_morning: "月曜の朝",
    search_senders: "送信者を検索...",
    no_senders_found: "送信者が見つかりません",
    no_emails_to_process: "処理するメールがありません",
    archive_emails_from_sender: "送信者のメールをアーカイブ",
    delete_emails_from_sender: "送信者のメールを削除",
    move_emails_from_sender: "送信者のメールを移動",
    compose_new_email: "新規メールを作成",
    refresh_inbox: "受信トレイを更新",
    inbox_refreshed: "受信トレイを更新しました",
    upgrade_plan: "プランをアップグレード",
    alias_limit_reached: "エイリアスの上限に達しました",
    delete_alias: "エイリアスを削除",
    delete_domain: "ドメインを削除",
    delete_address: "アドレスを削除",
    copy_address: "アドレスをコピー",
    copy_value: "値をコピー",
    enter_password_prompt: "パスワードを入力",
    two_fa_code_placeholder: "6桁の2FAコード",
    export_private_key: "秘密鍵をエクスポート",
    regenerate_recovery_codes: "リカバリーコードを再生成",
    search_index: "検索インデックス",
    deleting: "削除中...",
    search_forwarding_rules: "転送ルールを検索...",
    search_allowlist: "許可リストを検索...",
    search_blocked_senders: "ブロックした送信者を検索...",
    enter_email_to_block: "ブロックするメールアドレスを入力...",
    am: "午前",
    pm: "午後",
    twitter: "Twitter",
    verifying: "確認中...",
    continue: "続行",
    processing: "処理中...",
    action_cannot_be_undone: "この操作は元に戻せません。",
    discard_changes_title: "変更を破棄しますか？",
    discard_changes_message:
      "変更は保存されていません。今閉じると変更は失われます。",
    select_placeholder: "選択...",
    processing_count: "{{completed}}/{{total}}を処理中...",
    add_to_contacts: "連絡先に追加",
    work: "仕事",
    personal: "個人",
    family: "家族",
    other: "その他",
    basic: "基本",
    details: "詳細",
    address: "住所",
    social: "ソーシャル",
    photo: "写真",
    files: "ファイル",
    fields: "フィールド",
    first_name: "名",
    last_name: "姓",
    email: "メール",
    job_title: "役職",
    postal_code: "郵便番号",
    website: "ウェブサイト",
    first_name_placeholder: "太郎",
    last_name_placeholder: "山田",
    middle_name: "ミドルネーム",
    title: "敬称",
    name_suffix: "名前の接尾辞",
    phonetic_first_name: "名（フリガナ）",
    phonetic_middle_name: "ミドルネーム（フリガナ）",
    phonetic_last_name: "姓（フリガナ）",
    nickname: "ニックネーム",
    role: "役割",
    department: "部署",
    comment: "コメント",
    pronouns: "代名詞",
    dates: "日付",
    related_people: "関連する人",
    related_person: "関連する人",
    event: "イベント",
    instant_messenger: "インスタントメッセンジャー",
    social_networks: "ソーシャルネットワーク",
    websites: "ウェブサイト",
    instant_messengers: "インスタントメッセンジャー",
    add_more: "別の項目を追加",
    hide: "非表示",
    username: "ユーザー名",
    identity: "アイデンティティ",
    communication: "コミュニケーション",
    web_security: "ウェブとセキュリティ",
    type_home: "自宅",
    type_work: "勤務先",
    type_other: "その他",
    type_personal: "個人",
    type_custom: "カスタム",
    custom_label: "ラベル",
    share_as_text: "テキストで共有",
    share_as_vcard: "vCard で共有",
    importing_progress: "{{total}} 件中 {{current}} 件をインポート中",
    entry_type: "種類",
    add_address: "住所を追加",
    type_mobile: "携帯",
    type_fax: "FAX",
    type_pager: "ポケベル",
    type_anniversary: "記念日",
    type_graduation: "卒業",
    type_wedding: "結婚",
    type_assistant: "アシスタント",
    type_manager: "マネージャー",
    type_spouse: "配偶者",
    type_partner: "パートナー",
    type_child: "子",
    type_parent: "親",
    type_sibling: "兄弟姉妹",
    type_friend: "友人",
    type_relative: "親族",
    type_mother: "母",
    type_father: "父",
    type_brother: "兄弟",
    type_sister: "姉妹",
    relations: "関係",
    add_relation: "関係を追加",
    remove_relation: "関係を削除",
    relation_type: "関係の種類",
    social_link_placeholder: "リンクまたはユーザー名",
    type_twitter: "X (Twitter)",
    type_linkedin: "LinkedIn",
    type_github: "GitHub",
    type_instagram: "Instagram",
    type_facebook: "Facebook",
    type_mastodon: "Mastodon",
    type_bluesky: "Bluesky",
    type_private: "プライベート",
    type_blog: "ブログ",
    type_signal: "Signal",
    type_matrix: "Matrix",
    type_telegram: "Telegram",
    type_whatsapp: "WhatsApp",
    type_xmpp: "XMPP",
    email_placeholder: "email@example.com",
    phone_placeholder: "+81 90 1234 5678",
    company_placeholder: "株式会社サンプル",
    job_title_placeholder: "ソフトウェアエンジニア",
    notes_placeholder: "この連絡先についてのメモを追加...",
    address_placeholder: "東京都渋谷区1-2-3",
    city_placeholder: "東京",
    state_placeholder: "東京都",
    postal_code_placeholder: "150-0001",
    country_placeholder: "日本",
    website_placeholder: "https://example.com",
    delete_contact_confirmation:
      "{{name}}を削除しますか？この操作は元に戻せません。",
    delete_contacts_confirmation:
      "{{count}}件の連絡先を削除してもよろしいですか？この操作は元に戻せません。",
    add_new_field_type: "新しいフィールドタイプを追加",
    field_name_placeholder: "フィールド名...",
    skip: "スキップ",
    password_strength_weak: "弱い",
    password_strength_fair: "普通",
    password_strength_strong: "強い",
    password_strength_very_secure: "非常に安全",
    password_strength_very_secure_tip:
      "Your password is long and unique enough to resist guessing.",
    selected: "選択済み",
    are_you_sure: "よろしいですか？",
    go_back: "戻る",
    continue_anyway: "続行する",
    set_as_default: "デフォルトに設定",
    billing_alert_body:
      "お支払いが完了しませんでした。まもなくアクセスが制限されます。",
    billing_alert_body_days:
      "お支払いが完了しませんでした。{{days}}日後にアクセスが制限されます。",
    billing_alert_action: "支払う",
    billing_confirm_body:
      "銀行が次回のお支払いの承認を求めています。プランを有効なままにするには承認してください。",
    billing_confirm_action: "支払いを承認",
    dismiss: "閉じる",
    web_sandbox_off_title:
      "Web コンテンツはシステムのサンドボックスなしで実行されています",
    web_sandbox_off_body:
      "このコンピュータでは Aster Mail が bubblewrap サンドボックスを起動できないため、Web コンテンツはサンドボックスなしで実行されています。再度有効にするには、bubblewrap パッケージをインストールし、非特権ユーザー名前空間を許可してから Aster Mail を再起動してください。",
    load_content: "読み込む",
    open_link: "リンクを開く",
    zoom_in: "拡大",
    zoom_out: "縮小",
    zoom_to_fit: "ウインドウに合わせる",
    no_icon: "アイコンなし",
    icon_group_essentials: "基本",
    icon_group_mail: "メール",
    icon_group_money: "お金",
    icon_group_work: "仕事",
    icon_group_school: "学校",
    color_red: "レッド",
    color_orange: "オレンジ",
    color_amber: "アンバー",
    color_yellow: "イエロー",
    color_lime: "ライム",
    color_green: "グリーン",
    color_emerald: "エメラルド",
    color_teal: "ティール",
    color_cyan: "シアン",
    color_sky: "スカイ",
    color_blue: "ブルー",
    color_indigo: "インディゴ",
    color_violet: "バイオレット",
    color_purple: "パープル",
    color_fuchsia: "フクシア",
    color_pink: "ピンク",
    color_rose: "ローズ",
    color_custom: "カスタムカラー",
    color_brightness: "明るさ",
    color_hex: "16進カラー",
    color_hex_invalid: "#3b82f6 のような16進カラーを入力してください",
    tag_icon_tag: "タグ",
    tag_icon_folder: "フォルダ",
    tag_icon_star: "スター",
    tag_icon_bookmark: "ブックマーク",
    tag_icon_flag: "フラグ",
    tag_icon_check: "チェック",
    tag_icon_bell: "ベル",
    tag_icon_heart: "ハート",
    tag_icon_sparkles: "キラキラ",
    tag_icon_fire: "炎",
    tag_icon_bolt: "稲妻",
    tag_icon_clock: "時計",
    tag_icon_info: "情報",
    tag_icon_warning: "警告",
    tag_icon_envelope: "封筒",
    tag_icon_at: "アットマーク",
    tag_icon_chat: "チャット",
    tag_icon_send: "送信",
    tag_icon_draft: "下書き",
    tag_icon_document: "書類",
    tag_icon_archive: "アーカイブ",
    tag_icon_trash: "ゴミ箱",
    tag_icon_shield: "盾",
    tag_icon_lock: "ロック",
    tag_icon_eye_slash: "非表示",
    tag_icon_currency: "通貨",
    tag_icon_money: "お金",
    tag_icon_bank: "銀行",
    tag_icon_card: "カード",
    tag_icon_wallet: "財布",
    tag_icon_receipt: "レシート",
    tag_icon_chart: "グラフ",
    tag_icon_cart: "カート",
    tag_icon_gift: "ギフト",
    tag_icon_ticket: "チケット",
    tag_icon_crypto: "暗号資産",
    tag_icon_briefcase: "ブリーフケース",
    tag_icon_building: "建物",
    tag_icon_user: "人",
    tag_icon_users: "人々",
    tag_icon_calendar: "カレンダー",
    tag_icon_clipboard: "クリップボード",
    tag_icon_presentation: "プレゼンテーション",
    tag_icon_trophy: "トロフィー",
    tag_icon_code: "コード",
    tag_icon_key: "鍵",
    tag_icon_link: "リンク",
    tag_icon_graduation: "卒業帽",
    tag_icon_book: "本",
    tag_icon_pencil: "鉛筆",
    tag_icon_calculator: "電卓",
    tag_icon_beaker: "ビーカー",
    tag_icon_language: "言語",
    pronouns_placeholder: "彼女、彼",
    tag_icon_package: "荷物",
    tag_icon_home: "ホーム",
    tag_icon_truck: "トラック",
    tag_icon_map_pin: "地図ピン",
    tag_icon_camera: "カメラ",
    tag_icon_music: "音楽",
    tag_icon_cloud: "雲",
    tag_icon_sun: "太陽",
    tag_icon_moon: "月",
    tag_icon_globe: "地球",
    tag_icon_phone: "電話",
    tag_icon_news: "ニュース",
    tag_icon_bulb: "電球",
    tag_icon_tools: "ツール",
    tag_icon_ban: "ブロック",
    icon_group_everyday: "日常",
    random: "ランダム",
    custom: "カスタム",
    standard: "標準",
    host: "ホスト",
    value: "値",
    priority: "優先度",
    instructions: "手順",
    tip: "ヒント",
    step_x_of_y: "ステップ{{current}}/{{total}}",
    not_detected: "検出されませんでした",
    navigate: "移動",
    commands_count: "{{count}}件のコマンド",
    no_commands_found: "コマンドが見つかりません",
    type_command_or_search: "コマンドまたは検索語を入力...",
    failed_to_load_emails:
      "受信箱を読み込めませんでした。引き下げて更新するか、もう一度お試しください。サーバー上のメールは安全です。",
    no_emails_match_criteria: "条件に一致するメールがありません",
    failed_to_update_emails:
      "変更を保存できませんでした。もう一度お試しください。メール自体は変更されていません。",
    failed_to_archive_emails:
      "アーカイブを完了できませんでした。もう一度お試しください。メールは受信トレイに残っています。",
    failed_to_unarchive_emails:
      "受信トレイへの移動を完了できませんでした。もう一度お試しください。メールはアーカイブに残っています。",
    keyboard_shortcut_label: "キーボードショートカット: {shortcut}",
    something_went_wrong_try_again:
      "問題が発生しました。しばらくしてからもう一度お試しください。",
    something_went_wrong: "エラーが発生しました。",
    unexpected_error_refresh:
      "問題が発生しました。続行するにはページを再読み込みしてください。",
    unsupported_browser: "対応していないブラウザです。",
    unsupported_browser_detail: "別のブラウザをお試しください。",
    try_again: "もう一度試す",
    view_status: "ステータスを表示",
    error_details: "エラーの詳細",
    unable_to_display_email: "このメールは現在表示できません。",
    email_render_error:
      "このデバイスでこのメールを表示できませんでした。もう一度開くか、生のソースを表示してください。受信箱には影響ありません。",
    unable_to_load_composer: "コンポーザーが読み込まれませんでした。",
    composer_load_error:
      "コンポーザーを読み込めませんでした。このウィンドウを閉じて、もう一度開いてください。下書きは保存されています。",
    enter_field_value: "{{field}}を入力...",
    no_matching_labels: "一致するラベルがありません",
    and: "と",
    emails_marked_as_read: "{{count}}件のメールを既読にしました",
    emails_archived: "{{count}}件のメールをアーカイブしました",
    emails_moved_to_trash: "{{count}}件のメールをゴミ箱に移動しました",
    emails_starred: "{{count}}件のメールにスターを付けました",
    emails_unstarred: "{{count}}件のメールのスターを外しました",
    emails_permanently_deleted: "{{count}}件のメールを完全に削除しました",
    drafts_deleted: "{{count}}件の下書きを完全に削除しました",
    spam_emails_moved_to_trash:
      "{{count}}件のスパムメールをゴミ箱に移動しました",
    trash_already_empty: "ゴミ箱は既に空です",
    remaining: "残り",
    creating: "作成中...",
    adding: "追加中...",
    checking: "確認中...",
    host_name: "ホスト名",
    dns_required: "必須",
    dns_recommended: "推奨",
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
      "これは既存の MX レコードを置き換えます。以前のメールプロバイダーの MX レコードを削除しないと、新しいメールは Aster に届きません。",
    dns_caveat_spf_single_record_other_senders:
      "ドメインに設定できる v=spf1 で始まる TXT レコードは 1 つだけです。すでにある場合は、2 つ目を追加せず、既存のレコードに {{include}} を追加してください。",
    dns_caveat_dmarc_add_after_spf_dkim:
      "これは最後に追加し、SPF と DKIM の検証が済んでから公開してください。早すぎると自分のメールが迷惑メールに入る場合があります。",
    dns_caveat_dkim_long_value:
      "この値は 255 文字を超えています。Shopify など一部の DNS ホストは、これほど長い値を受け付けません。拒否された場合は、短いキーを使用してください。",
    dkim_short_key_button: "短いキーを使用",
    dkim_short_key_confirm:
      "Aster はこのドメインの DKIM キーを、255 文字に収まる 1024 ビットのキーに置き換えます。レコードの名前と値の両方が変わるため、DNS ホストで新しいレコードを追加し、古いレコードを削除してください。",
    dkim_short_key_confirm_button: "キーを置き換える",
    dkim_short_key_working: "キーを置き換えています",
    dkim_short_key_done:
      "新しい DKIM キーを作成しました。DNS ホストで新しいレコードを追加してください。",
    dkim_short_key_done_auto: "新しい DKIM キーを作成し、DNS に公開しました。",
    dkim_short_key_wait: "数秒待ってから、もう一度お試しください。",
    dns_propagation_note:
      "DNSの変更が反映されるまで最大48時間かかる場合があります",
    post: "投稿",
    link_copied: "リンクをクリップボードにコピーしました",
    invite_sent: "招待を送信しました",
    sent_copy_missing: "メールは送信されましたが、送信済みフォルダにコピーを保存できませんでした。",
    email_sent: "メールを送信しました。",
    undo_send_already_sent: "元に戻せませんでした。送信済みです。",
    undo_send_failed: "元に戻せませんでした。もう一度お試しください。",
    draft_saved_as_copy:
      "この下書きは別の場所で変更されたため、入力した内容は新しい下書きとして保存されました。",
    draft_held_for_account:
      "この下書きは別のアカウントのものです。保存するには、そのアカウントに切り替えてください。",
    undo_send_other_account:
      "このメッセージを取り消すには、送信したアカウントに切り替えてください。",
    scheduled_edit_other_account:
      "この予約メッセージを編集するには、予約したアカウントに切り替えてください。",
    undo_send_held_for_account:
      "メッセージは送信されませんでした。作成したアカウントに切り替えると、再び開きます。",
    send_now_other_account:
      "このメッセージを今すぐ送信するには、作成したアカウントに切り替えてください。",
    draft_account_unknown:
      "この下書きがどのアカウントのものか判別できないため、保存されませんでした。閉じる前にメッセージをコピーしてください。",
    send_reopened_on_switch:
      "アカウントを切り替えたため、メッセージは送信されませんでした。確認して送信できるよう、もう一度開いています。",
    send_lost_on_switch:
      "アカウントの切り替え時に送信中のメッセージがキャンセルされ、Aster はそれを再度開けませんでした。",
    undo_send_opens_in_mailbox:
      "メッセージは送信されませんでした。準備ができ次第、Aster がもう一度開きます。",
    send_kept_as_draft:
      "アカウントの切り替え中のため、メッセージは送信されませんでした。下書きとして開いたままなので、少し待ってから送信できます。",
    held_send_attachments_missing:
      "メッセージを再度開きましたが、添付ファイルを保持できませんでした。送信する前にもう一度追加してください。",
    undo_send_account_unknown:
      "メッセージは送信されませんでした。どのアカウントのメッセージか Aster が判断できないため、再度開けませんでした。",
    undo_send_failed_offline: "元に戻せませんでした。接続を確認してください。",
    undo_send_too_late: "このメッセージは送信済みのため、取り消せません。",
    email_sent_successfully: "メールの送信に成功しました",
    scheduled_email_cancelled: "予約メールをキャンセルしました",
    scheduled_cancel_draft_failed:
      "下書きを保存できなかったため、このメールは予約されたままです。もう一度お試しください。",
    scheduled_discard_warning:
      "このメールの下書きは保存できません。保存せずに取り消すと、本文は元に戻せません。",
    scheduled_cancel_without_saving: "保存せずに取り消す",
    scheduled_cancel_failed:
      "この予約メールはキャンセルされませんでした。もう一度お試しください。",
    scheduled_cancel_partial:
      "一部の予約メールはキャンセルされませんでした。もう一度お試しください。",
    email_snoozed: "メールをスヌーズしました",
    email_unsnoozed: "メールのスヌーズを解除しました",
    failed_to_snooze:
      "このメールをスヌーズできませんでした。もう一度お試しください。メールは受信トレイに残っています。",
    failed_to_unsnooze:
      "このメールを受信トレイに戻せませんでした。もう一度お試しください。",
    conversation_moved_to_trash: "会話をゴミ箱に移動しました",
    conversation_archived: "会話をアーカイブしました",
    conversation_marked_as_spam: "会話をスパムとしてマークしました",
    failed_to_mark_as_spam: "もう一度お試しください。",
    failed_to_snooze_conversations: "もう一度お試しください。",
    marked_as_read_toast: "既読にしました",
    marked_as_unread_toast: "未読にしました",
    email_permanently_deleted: "メールを完全に削除しました",
    pinned_toast: "ピン留めしました",
    unpinned_toast: "ピン留めを解除しました",
    starred_toast: "スターを付けました",
    unstarred_toast: "スターを外しました",
    restored_from_trash: "ゴミ箱から復元しました",
    marked_as_not_spam: "スパムではないとマークしました",
    moved_to_inbox_toast: "受信トレイに移動しました",
    copied_successfully: "コピーしました",
    unlock: "ロック解除",
    regenerate: "再生成",
    recipient: "宛先",
    sending_soon: "まもなく送信...",
    in_x_minutes: "{{count}}分後",
    never: "なし",
    just_now: "たった今",
    today: "今日",
    yesterday: "昨日",
    today_at_time: "今日 {{time}}",
    yesterday_at_time: "昨日 {{time}}",
    tomorrow_at_time: "明日 {{time}}",
    date_at_time: "{{date}} {{time}}",
    in_parentheses: "（{{text}}）",
    snooze_expired: "このメールのスヌーズが終了しました。",
    minutes_remaining: "残り {{count}} 分",
    hours_remaining: "残り {{count}} 時間",
    days_remaining: "残り {{count}} 日",
    weeks_remaining: "残り {{count}} 週間",
    minutes_ago_short: "{{count}} 分前",
    hours_ago_short: "{{count}} 時間前",
    days_ago_short: "{{count}} 日前",
    weeks_ago_short: "{{count}} 週間前",
    months_ago_short: "{{count}} か月前",
    years_ago_short: "{{count}} 年前",
    x_days_ago: "{{count}} 日前",
    minutes_ago_long: "{{count}} 分前",
    hours_ago_long: "{{count}} 時間前",
    days_ago_long: "{{count}} 日前",
    weeks_ago_long: "{{count}} 週間前",
    months_ago_long: "{{count}} か月前",
    active: "アクティブ",
    paused: "一時停止",
    unnamed_contact: "名前のない連絡先",
    unnamed: "名前なし",
    same_email: "同じメールアドレス",
    same_phone: "同じ電話番号",
    unknown: "不明",
    text_type: "テキスト",
    date_type: "日付",
    number_type: "数値",
    phone_type: "電話",
    email_type: "メール",
    failed_to_fetch_contacts:
      "連絡先を読み込めませんでした。もう一度お試しください。保存済みの連絡先は安全です。",
    failed_to_delete_contact: "もう一度お試しください。",
    contact_deleted: "連絡先を削除しました",
    contact_saved: "連絡先を保存しました",
    contact_created: "連絡先を作成しました",
    failed_to_create_contact: "もう一度お試しください。",
    failed_to_save_contact:
      "この連絡先への変更を保存できませんでした。もう一度お試しください。以前のバージョンが残っています。",
    failed_to_delete_contacts: "もう一度お試しください。",
    failed_to_update_favorites: "もう一度お試しください。",
    failed_to_read_file:
      "このファイルを読み取れませんでした。別のファイルをお試しください。",
    import_failed:
      "インポートを完了できませんでした。もう一度お試しください。既存のデータは変更されていません。",
    scan_failed: "もう一度お試しください。",
    failed_to_load_custom_fields: "もう一度お試しください。",
    failed_to_create_field: "もう一度お試しください。",
    delete_custom_field_title: "カスタムフィールドを削除しますか？",
    delete_custom_field_message:
      "このフィールドを削除すると、すべての連絡先からその値も削除されます。この操作は元に戻せません。",
    failed_to_delete_field: "もう一度お試しください。",
    failed_to_save_value:
      "変更を保存できませんでした。もう一度お試しください。以前の値が残っています。",
    never_synced: "同期したことがありません",
    last_sync_successful: "前回の同期に成功しました",
    last_sync_failed:
      "前回の同期が完了しませんでした。Aster が自動的に再試行します。",
    failed_to_forward:
      "転送を送信できませんでした。もう一度お試しください。下書きは保存されています。",
    failed_to_schedule:
      "予約を保存できませんでした。もう一度お試しください。下書きは安全です。",
    sync_failed:
      "同期が完了しませんでした。Aster が自動的に再試行します。両側のメールは安全です。",
    clearing: "クリア中...",
    clear: "クリア",
    clear_all: "すべてクリア",
    loading_more: "さらに読み込み中...",
    verify: "確認",
    add_domain: "ドメインを追加",
    removed_from_folder: "{{folder}}から削除しました",
    moved_to_folder: "{{folder}}に移動しました",
    removed_label: "ラベル{{label}}を削除しました",
    added_label: "ラベル{{label}}を追加しました",
    spam_emails_permanently_deleted:
      "{{count}}件のスパムメールを完全に削除しました",
    trash_emptied: "ゴミ箱を空にしました",
    spam_empty_failed:
      "迷惑メールを空にできませんでした。少ししてからもう一度お試しください。削除されたものはありません。",
    conversations_marked_as_spam_bulk:
      "{{count}}件の会話をスパムとしてマークしました",
    conversations_restored_bulk: "{{count}}件の会話を復元しました",
    failed_to_restore_conversations:
      "これらのスレッドを復元できませんでした。もう一度お試しください。",
    conversations_snoozed_bulk: "{{count}}件の会話をスヌーズしました",
    conversations_marked_as_read_bulk: "{{count}}件の会話を既読にしました",
    conversations_marked_as_unread_bulk: "{{count}}件の会話を未読にしました",
    conversations_removed_from_folder:
      "{{count}}件の会話を{{folder}}から削除しました",
    conversations_moved_to_folder:
      "{{count}}件の会話を{{folder}}に移動しました",
    conversations_removed_label:
      "{{count}}件の会話: ラベル{{label}}を削除しました",
    conversations_added_label:
      "{{count}}件の会話: ラベル{{label}}を追加しました",
    already_in_folder: "既に{{folder}}にあります",
    cannot_move_from_view: "このビューからはメッセージを移動できません。",
    already_has_label: "既にラベル{{label}}が付いています",
    contact_details: "連絡先の詳細",
    history: "履歴",
    all_mail: "すべてのメール",
    import_contacts: "連絡先をインポート",
    import_contacts_short: "インポート",
    import_choose_file_desc:
      "連絡先をインポートするファイルを選択してください。対応形式：vCard (.vcf) およびCSV。",
    click_to_select_file: "クリックしてファイルを選択",
    or_drag_and_drop: "またはドラッグ＆ドロップ",
    map_csv_columns: "CSVの列を連絡先フィールドにマッピング：",
    import_complete: "インポート完了",
    contacts_imported_desc: "連絡先がインポートされました",
    importing: "インポート中...",
    imported: "インポート済み",
    skipped: "スキップ済み",
    failed: "失敗",
    disable: "無効にする",
    sync: "同期",
    unknown_time: "不明な時刻",
    relationship: "関係",
    no_contact_selected: "連絡先が選択されていません",
    select_contact_hint: "リストから連絡先を選択して詳細を表示してください",
    export_all: "すべてエクスポート",
    no_contacts: "連絡先がありません",
    failed_to_load_contacts: "連絡先を読み込めませんでした。",
    mass_email_limited: "最初の {{count}} 件のアドレスのみ追加されました。",
    add_contacts_hint: "連絡先を追加して開始してください",
    add_contact: "連絡先を追加",
    file_too_large: "ファイルは{{size}}未満である必要があります",
    delete_failed: "もう一度お試しください。",
    download_failed: "もう一度お試しください。",
    download_complete: "ダウンロードが完了しました",
    downloaded_file: "{{file_name}} をダウンロードしました",
    open_file: "開く",
    show_in_folder: "フォルダに表示",
    show_in_finder: "Finder に表示",
    download_open_failed:
      "このファイルを開けませんでした。移動または削除された可能性があります。",
    download_reveal_failed:
      "このファイルを表示できませんでした。移動または削除された可能性があります。",
    attachment_locked:
      "この添付ファイルは、暗号化キーがこのデバイスで利用できないため開けません。",
    attachment_content_mismatch:
      "この添付ファイルは一緒に届いたメッセージと一致しないため、開かれませんでした。",
    attach_public_key: "公開鍵を添付",
    no_public_key_for_address: "このアドレスの公開鍵がありません",
    public_key_not_attached:
      "このアドレスでは公開鍵を利用できないため、添付されませんでした",
    scheduled_no_public_key: "送信予約したメールには公開鍵は含まれません",
    scheduled_no_attachments:
      "予約送信のメールにはまだ添付ファイルを含められません。今すぐ送信するか、ファイルを削除して予約してください。",
    scheduled_connected_account:
      "接続済みアカウントでは送信予約を利用できません。今すぐ送信するか、Aster のアドレスを選んでください。",
    connected_account_no_protection:
      "接続済みアカウントでは、暗号化、パスワード保護、有効期限付きのメールを送信できません。このメッセージを送信するには、Aster のアドレスを選択するか、これらのオプションをオフにしてください。",
    message_expiry_passed:
      "このメッセージの有効期限はすでに過ぎています。新しい日時を選択するか、有効期限を削除してから、もう一度送信してください。",
    draft_options_need_upgrade:
      "ご利用のプランには、この下書きに設定された有効期限またはパスワードが含まれていません。送信する前に、プランをアップグレードするか、これらを削除してください。",
    reply_password_unsupported:
      "クイック返信ではメッセージのパスワードを使用できません。パスワードを保持するには、下書きからこの返信を開いてください。ここから送信するには、パスワードを削除してください。",
    message_changed_before_send:
      "送信前にメッセージが変更されたため、送信されませんでした。内容を確認してから、もう一度お試しください。",
    quick_reply_options_unsupported:
      "クイック返信ではメッセージのパスワードや有効期限を使用できません。これらを保持するには、下書きからこの返信を開いて送信してください。",
    quick_reply_schedule_unsupported:
      "クイック返信は送信予約できません。予約した時刻を保持するには、下書きからこの返信を開いて送信してください。",
    draft_options_missing:
      "この下書きのパスワードまたは有効期限は設定されていません。別のデバイスまたは以前のバージョンのアプリで下書きが変更されました。送信する前にこれらのオプションを確認してください。",
    draft_options_send_title: "これらのオプションなしで送信しますか？",
    draft_options_send_both:
      "この下書きはパスワードと有効期限付きで保存されましたが、このコピーには含まれていません。維持するには、キャンセルしてもう一度設定してください。",
    draft_options_send_password:
      "この下書きはパスワード付きで保存されましたが、このコピーには含まれていません。維持するには、キャンセルしてもう一度設定してください。",
    draft_options_send_expiry:
      "この下書きは有効期限付きで保存されましたが、このコピーには含まれていません。維持するには、キャンセルしてもう一度設定してください。",
    draft_options_send_confirm: "オプションなしで送信",
    draft_files_missing:
      "この下書きの一部のファイルを読み込めなかったか、保存できませんでした。送信する前に、必要なファイルが添付されていることを確認してください。",
    draft_files_missing_named:
      "次のファイルを読み込めなかったか、保存できませんでした: {{names}}。送信する前に、必要なファイルが添付されていることを確認してください。",
    draft_files_missing_count:
      "読み込めなかったか保存できなかったファイルの数: {{count}}。送信する前に、必要なファイルが添付されていることを確認してください。",
    draft_files_send_title: "見つからないファイルなしで送信しますか？",
    draft_files_options_send_title:
      "これらのオプションとファイルなしで送信しますか？",
    draft_files_send_confirm: "含めずに送信",
    draft_origin_notice: "この下書きをあなたが作成したことを Aster Mail は確認できません。送信する前に、宛先、本文、ファイルを確認してください。",
    draft_origin_send_title: "この下書きを送信しますか？",
    draft_origin_send_message: "この下書きをあなたが作成したことを Aster Mail は確認できません。本文とここに表示されているすべてのアドレスに心当たりがある場合にのみ送信してください。",
    draft_origin_send_confirm: "下書きを送信",
    draft_origin_label: "未確認",
    scheduled_no_expiry:
      "予約送信のメールはまだ有効期限を設定できません。すぐに送信するか、有効期限を削除して予約してください。",
    scheduled_too_far_ahead:
      "予約送信は最大 28 日先まで設定できます。もっと早い日時を選択してください。",
    scheduled_requires_encryption:
      "暗号化の必須設定がオンになっており、外部アドレスへの予約送信メールはエンドツーエンドで暗号化されません。このメッセージを今すぐ送信するか、設定で暗号化の必須設定をオフにしてください。",
    scheduled_no_pgp:
      "外部アドレスへの予約送信メールでは、まだ PGP 暗号化を使用できません。暗号化するには、このメッセージを今すぐ送信してください。",
    expiry_no_pgp:
      "有効期限付きの外部アドレス宛てメールでは PGP 暗号化を使用できません。このメッセージを PGP で暗号化するには、有効期限を削除してください。",
    offline_password_protected_unavailable:
      "オフラインの間はパスワード保護されたメールをキューに追加できません。再接続したら、メッセージを送信してください。",
    offline_settings_unavailable:
      "設定を読み込めなかったため、メッセージは送信されませんでした。再接続したら、もう一度お試しください。",
    cannot_send_key_changed_offline:
      "このメッセージの送信待ちの間に受信者の暗号鍵が変更されたため、送信されませんでした。",
    cannot_send_outside_unconfirmed:
      "受信者のアドレスが現在 Aster の外部にあるため、このメッセージは送信されませんでした。エンドツーエンド暗号化なしで送信するには、もう一度送信し、Aster の確認に同意してください。",
    failed_to_merge_contacts:
      "統合を完了できませんでした。もう一度お試しください。元の連絡先は変更されていません。",
    enter_valid_emails: "有効なメールアドレスを入力してください",
    enter_contact_details: "連絡先の詳細を入力",
    select_valid_image: "JPEG、PNG、WebP、またはGIF画像を選択してください",
    image_too_large:
      "この画像は 10 MB の上限を超えています。より小さい画像か、圧縮した画像を使用してください。",
    failed_to_upload_photo: "もう一度お試しください。",
    contact_photo: "連絡先の写真",
    failed_to_delete_account:
      "アカウントを削除できませんでした。もう一度お試しください。",
    no_emails_older_than_30_days: "30日以上前のメールはありません",
    no_newsletters_found: "アーカイブするニュースレターが見つかりません",
    newsletters_archived: "{{count}}件のニュースレターをアーカイブしました",
    reported_as_phishing: "フィッシングとして報告しました",
    pinned_to_top: "トップにピン留めしました",
    emails_snoozed_until: "{{count}}件のメールを{{time}}までスヌーズしました",
    emails_from_senders_archived:
      "{{senders}} からの {{count}} 件のメールをアーカイブしました",
    emails_from_senders_deleted:
      "{{senders}} からの {{count}} 件のメールを削除しました",
    emails_added_to_folder: "{{count}}件のメールを{{folder}}に追加しました",
    failed_to_snooze_emails:
      "これらのメールをスヌーズできませんでした。もう一度お試しください。メールは受信トレイに残っています。",
    failed_to_copy: "もう一度お試しください。",
    error_copied_to_clipboard: "エラーをクリップボードにコピーしました",
    failed_to_update_contact:
      "連絡先の変更を保存できませんでした。もう一度お試しください。以前のバージョンが残っています。",
    failed_to_block_sender:
      "この送信者をブロックできませんでした。もう一度お試しください。",
    failed_to_rename_folder:
      "このフォルダーの名前を変更できませんでした。もう一度お試しください。フォルダーとメールは変更されていません。",
    failed_to_change_folder_color: "もう一度お試しください。",
    failed_to_delete_folder:
      "このフォルダーを削除できませんでした。もう一度お試しください。フォルダー内のメールは安全です。",
    failed_to_move_folder: "もう一度お試しください。",
    failed_to_update_folder_encryption:
      "フォルダーのロック設定を変更できませんでした。もう一度お試しください。フォルダーは以前のままです。",
    failed_to_rename_label: "もう一度お試しください。",
    failed_to_change_label_color: "もう一度お試しください。",
    failed_to_change_label_icon: "もう一度お試しください。",
    failed_to_delete_label:
      "このラベルを削除できませんでした。もう一度お試しください。メールには影響ありません。",
    failed_to_create_label: "もう一度お試しください。",
    failed_to_create_folder_error: "もう一度お試しください。",
    folder_plan_limit_reached:
      "現在のプランのフォルダ上限に達しました。さらに作成するにはアップグレードしてください。",
    authenticate_to_send: "メール送信のために認証してください",
    send_authentication_failed:
      "認証が完了しなかったため、このメールは送信されませんでした。",
    failed_to_send_reply:
      "この返信を送信できませんでした。もう一度お試しください。下書きは保存されています。",
    failed_to_delete_draft: "もう一度お試しください。",
    failed_to_update_rule:
      "このルールを保存できませんでした。もう一度お試しください。以前のバージョンが引き続き有効です。",
    failed_to_send_verification:
      "認証メールを送信できませんでした。しばらくしてからもう一度お試しください。",
    failed_to_load_email:
      "このメールを読み込めませんでした。",
    failed_to_decrypt_email:
      "このデバイスでこのメールを開けませんでした。ページを更新してください。それでも失敗する場合は、サインアウトしてから再度サインインしてください。",
    failed_to_disable_2fa:
      "2 段階認証をオフにできませんでした。もう一度お試しください。アカウントは引き続き保護されています。",
    removed_from_contacts: "連絡先から削除しました",
    added_to_contacts: "連絡先に追加しました",
    senders_emails_count: "{{senders}} ({{emails}})",
    no_read_emails_to_archive: "アーカイブする既読メールがありません",
    no_unread_emails: "未読メールがありません",
    email_copied: "メールをコピーしました",
    message_id_copied: "メッセージIDをコピーしました",
    draft_deleted: "下書きを完全に削除しました",
    no_recipients: "宛先なし",
    sync_complete: "同期完了",
    sync_timeout:
      "同期が予想より時間がかかっており、まだ実行中の可能性があります。",
    session_expired_login:
      "セッションが終了しました。続行するには、もう一度サインインしてください。データと下書きはサーバーに保存されています。",
    session_expired_refresh:
      "セッションが終了しました。再度サインインするには、ページを更新してください。データは安全です。",
    email_in_locked_folder:
      "このメールはロックしたフォルダ内にあります。開くには、フォルダのロックを解除してください。",
    no_vault_available:
      "このデバイスに秘密鍵が読み込まれていません。ロックを解除するには、再度サインインしてください。サーバー上の鍵には変更ありません。",
    offline_action_queued:
      "オフラインです。この操作はキューに追加され、再接続すると完了します。",
    failed_to_update: "もう一度お試しください。",
    failed_to_fetch_tags: "もう一度お試しください。",
    failed_to_fetch_folders: "もう一度お試しください。",
    failed_to_unlock_folder:
      "このフォルダのロックを解除できませんでした。パスワードを確認して、もう一度お試しください。フォルダの中身は安全です。",
    incorrect_password:
      "パスワードが正しくありません。もう一度お試しください。アカウントはロックされていません。",
    folder_no_password_protection:
      "このフォルダには現在パスワードが設定されておらず、変更するものがありません。",
    password_already_set:
      "このフォルダにはすでにパスワードが設定されています。更新するには、「パスワードを変更」を使用してください。",
    folder_must_be_unlocked:
      "この設定を変更するには、先にフォルダのロックを解除してください。",
    cannot_remove_vault_password:
      "Vault フォルダには常に専用のパスワードが必要で、この保護は解除できません。",
    failed_to_load_snoozed_emails:
      "スヌーズ中のメールを読み込めませんでした。もう一度お試しください。メールはサーバー上で安全に保管されています。",
    unexpected_error: "問題が発生しました。もう一度お試しください。",
    failed_to_load_drafts:
      "下書きを読み込めませんでした。もう一度お試しください。保存済みの下書きは安全です。",
    failed_to_load_scheduled_emails:
      "予約済みのメールを読み込めませんでした。もう一度お試しください。送信予定は変わっていません。",
    value_too_long:
      "この値は長さの上限を超えています。短い値を入力してください。",
    please_enter_valid_domain:
      "有効なドメインではありません。example.com のような形式で入力してください。",
    please_enter_valid_email:
      "有効なメールアドレスではありません。name@example.com のような形式で入力してください。",
    email_local_part_too_long:
      "@ より前の部分が長すぎます。短いアドレスを使用してください。",
    forwarding_rule_updated: "転送ルールを更新しました",
    forwarding_rule_created: "転送ルールを作成しました",
    email_sent_via_external: "外部アカウント経由でメールを送信しました。",
    encryption_keys_rotated: "暗号化キーをローテーションしました",
    failed_to_retrieve_key:
      "サーバーから現在のキーを取得できませんでした。もう一度お試しください。",
    sending: "送信中...",
    in_one_minute: "1分後",
    marketing: "マーケティング",
    operation: "運用",
    folder_label: "フォルダ",
    please_enter_valid_url:
      "有効なウェブアドレスではありません。https://example.com のような完全なリンクを入力してください。",
    contact_import_hint:
      "会社名または電話番号だけでも登録できます。読み込む前に各連絡先を確認できます。",
    contact_import_auto: "自動",
    contact_import_skips:
      "次のレコードに連絡先情報が見つかりませんでした：{{records}}。項目の対応を確認するか、会社名または電話番号を追加してください。",
    csv_file_empty:
      "この CSV には行がありません。別のファイルをお試しください。",
    label_name_cannot_be_empty: "このラベルの名前を入力してください。",
    folder_name_cannot_be_empty: "このフォルダの名前を入力してください。",
    please_enter_password: "続行するにはパスワードを入力してください。",
    rotation_failed:
      "鍵の更新が完了しませんでした。パスワードを確認して、もう一度お試しください。以前の鍵は引き続き使え、データは安全です。",
    delete_account_error:
      "アカウントを削除できませんでした。しばらくしてからもう一度お試しください。問題が続く場合は、hello@astermail.org までご連絡ください。",
    encryption_vault_not_available:
      "このデバイスでは秘密鍵がロックされています。ロックを解除するには、再度サインインしてください。サーバー上の鍵には変更ありません。",
    email_data_missing:
      "このメールの内容を読み込めませんでした。受信箱からもう一度開いてください。受信箱には変更ありません。",
    message_temporarily_unavailable:
      "このメッセージは一時的に利用できません。しばらくしてからもう一度お試しください。",
    show_older_messages: "以前のメッセージを表示",
    attachment_temporarily_unavailable:
      "この添付ファイルは一時的に利用できません。しばらくしてからもう一度お試しください。",
    unavailable_try_again: "もう一度試す",
    later: "後で",
    welcome_to_aster: "Aster Mailへようこそ",
    purchase_thank_you:
      "ご購入ありがとうございます。サブスクリプションが有効になりました。",
    view_billing_settings: "請求設定を表示",
    welcome_description:
      "このツアーは約1分で、使い始めに役立つ4つの機能を紹介します。",
    organize_with_folders: "フォルダで整理する",
    organize_folders_description:
      "メールをフォルダにドラッグして整理できます。複数選択してまとめて移動することもできます。フォルダを追加するには、フォルダの横の + をクリックします。",
    customize_settings_description:
      "設定では、エイリアスの追加、独自ドメインの接続、2ファクタ認証の有効化ができます。",
    youre_ready: "準備完了",
    youre_ready_description:
      "メールは暗号化して保存され、鍵はあなただけが持っています。? を押すと、いつでもすべてのキーボードショートカットを確認できます。",
    skip_tour: "ツアーをスキップ",
    get_started: "はじめる",
    step: "ステップ",
    protected_in_transit: "転送中は保護されています",
    encryption_available: "暗号化が利用できます",
    encryption_available_desc:
      "この受信者には、Aster が検証できない公開鍵サーバー上の鍵があります。このメッセージをエンドツーエンドで暗号化するには、鍵アイコンをクリックしてください。",
    click_to_encrypt: "クリックしてこのメッセージをエンドツーエンドで暗号化",
    click_to_disable_encryption:
      "暗号化済み - クリックするとこのメッセージでは無効になります",
    encryption_on_click_to_turn_off:
      "このメッセージでは暗号化がオンになっています。クリックするとオフになります。",
    encryption_status_unknown: "暗号化の状態を確認できません",
    encryption_status_unknown_desc:
      "この受信者の鍵を確認できませんでした。もう一度お試しいただくと、このメッセージをエンドツーエンドで暗号化できるかどうかを確認できます。",
    end_to_end_encrypted_label: "エンドツーエンド暗号化",
    encrypted_in_transit_stored: "転送中も保管中も暗号化されています。",
    encrypted_in_transit_from_aster:
      "このメッセージはAsterからのもので、Asterは送信時に内容を把握していました。転送中は保護されていますが、エンドツーエンドでは暗号化されていません。",
    only_you_and_sender: "あなたと送信者だけがこのメールを読めます。",
    only_you_and_sender_details_from_server:
      "あなたと送信者だけがこのメールを読めます。送信者名、宛先、日付はサーバーから提供されるため、エンドツーエンド暗号化の対象ではありません。",
    encrypted_to_you_unconfirmed_sender:
      "このメッセージはあなたの公開鍵で暗号化されています。送信者の身元は確認されていません。",
    only_you_can_read_contacts:
      "連絡先を読めるのはあなただけです。Aster はこのデータを見ることができません。",
    failed_to_send_email:
      "このメールを送信できませんでした。もう一度お試しください。下書きは保存されています。",
    failed_to_send_external_email:
      "リンクした外部アカウントからこのメールを送信できませんでした。もう一度お試しください。下書きは保存されています。",
    external_account_token_missing:
      "送信に使うには、連携している外部アカウントの再接続が必要です。再接続するには、設定 > 連携アカウントに移動してください。",
    failed_to_send_via_external:
      "リンクした外部アカウントから送信できませんでした。もう一度お試しください。下書きは保存されています。",
    offline_change_failed: "オフライン中に行った変更を保存できませんでした。",
    storage_key_saved_chats_pending:
      "保存されたチャットデータの一部を新しい鍵に移行できなかったため、Aster Mail は以前の鍵も引き続き受け付けます。Aster Mail は移行を再試行し続けます。",
    storage_key_saved_items_pending:
      "保存済みの一部の項目をまだ更新できないため、古い鍵が引き続き使用されています。毎日再試行します。",
    storage_key_update_pending:
      "Aster Mail は保存済みデータを保護するキーの更新を完了できませんでした。変更は引き続き保存され、Aster Mail はバックグラウンドで再試行を続けます。",
    offline_send_failed: "オフライン中に作成したメールを送信できませんでした。",
    offline_send_in_drafts:
      "外部アドレス宛てのメールでは、有効期限と PGP 暗号化を同時に使用できません。このメールは下書きに戻りました。送信する前に、有効期限と暗号化の選択を確認してください。",
    offline_send_expired_in_drafts:
      "このメールの有効期限が過ぎています。メールは下書きに戻りました。送信する前に、新しい有効期限を選ぶか、有効期限を削除してください。",
    offline_email_queued:
      "オフラインです。このメールは再接続すると送信されます。",
    failed_to_queue_offline:
      "このメールを後で送信するためのキューに追加できませんでした。もう一度お試しください。下書きは保存されています。",
    password_needs_outside_recipients_only:
      "パスワード保護は、すべての受信者が他のメールプロバイダを使用している場合にのみ機能します。Aster ユーザーを含めるには、パスワード保護をオフにするか、別のメッセージを送信してください。",
    failed_to_schedule_email:
      "予約を保存できませんでした。もう一度お試しください。下書きは保存されています。",
    failed_to_restore_draft:
      "この下書きを復元できませんでした。もう一度開いてお試しください。他の下書きには影響ありません。",
    failed_to_undo_spam: "取り消せませんでした。手動で元に戻してください。",
    conversation_moved_to_trash_toast: "会話をゴミ箱に移動しました",
    failed_to_undo_trash: "取り消せませんでした。手動で元に戻してください。",
    message_archived: "メッセージをアーカイブしました",
    message_moved_to_trash: "メッセージをゴミ箱に移動しました",
    message_marked_as_spam: "メッセージをスパムとしてマークしました",
    undo_failed: "もう一度お試しください。",
    expired: "期限切れ",
    expires_in: "有効期限：",
    report_phishing: "フィッシングを報告",
    suspicious: "不審",
    dangerous: "危険",
    click_to_edit: "クリックして編集",
    write_your_message: "メッセージを入力...",
    write_your_reply: "返信を入力...",
    switch_to_rich_text: "リッチテキストに切り替え",
    switch_to_plain_text: "プレーンテキストに切り替え",
    plain_text_label: "プレーンテキスト",
    font_size_label: "フォントサイズ",
    font_family_label: "フォント",
    font_family_default: "既定のフォント",
    font_family_monospace: "等幅",
    table_insert: "表を挿入",
    table_options: "表のオプション",
    table_rows: "行",
    table_columns: "列",
    table_show_borders: "罫線を表示",
    table_insert_row_above: "上に行を挿入",
    table_insert_row_below: "下に行を挿入",
    table_insert_column_before: "前に列を挿入",
    table_insert_column_after: "後に列を挿入",
    table_delete_row: "行を削除",
    table_delete_column: "列を削除",
    table_delete: "表を削除",
    table_add_row: "行を追加",
    table_remove_row: "行を減らす",
    table_add_column: "列を追加",
    table_remove_column: "列を減らす",
    table_insert_confirm: "挿入",
    enter_url_display_text: "URLと任意の表示テキストを入力",
    emoji: "絵文字",
    recipients: "宛先",
    encrypted_attachment: "暗号化された添付ファイル",
    forward_attachments_changed:
      "一部の添付ファイルは元のメッセージと一緒に送信されたファイルと一致しないため、このメッセージには含まれていません。",
    forward_attachments_locked:
      "一部の添付ファイルは暗号化キーがないため、このメッセージには含まれていません。",
    forward_attachments_unavailable:
      "一部の添付ファイルをこのメッセージに追加できませんでした。",
    image: "画像",
    system_email_tip: "Aster からのシステムメールです",
    chip_folder_tip: "フォルダ: {{folder}}",
    chip_label_tip: "ラベル: {{label}}",
    chip_domain_tip: "{{domain}} のアドレス宛てに送信",
    system: "システム",
    failed_to_permanently_delete: "もう一度お試しください。",
    failed_to_delete_emails: "もう一度お試しください。",
    failed_to_mark_as_read: "もう一度お試しください。",
    failed_to_mark_as_unread: "もう一度お試しください。",
    n_conversations_archived: "{{ count }}件の会話をアーカイブしました",
    n_conversations_archived_other: "{{count}}件の会話をアーカイブしました",
    n_conversations_moved_to_trash: "{{ count }}件の会話をゴミ箱に移動しました",
    n_conversations_moved_to_trash_other:
      "{{count}}件の会話をゴミ箱に移動しました",
    n_conversations_marked_as_spam:
      "{{ count }}件の会話をスパムとしてマークしました",
    external_only: "外部のみ",
    all_accounts: "すべてのアカウント",
    failed_to_rotate_keys:
      "鍵の更新を完了できませんでした。もう一度お試しください。以前の鍵は引き続き使え、データは安全です。",
    rotation_plan_required:
      "現在のプランにはカスタムキーローテーションが含まれていません。キーをローテーションするにはプランをアップグレードしてください。",
    rotation_keys_rejected:
      "Aster が新しいキーを受け付けられませんでした。アプリを再読み込みして、もう一度お試しください。",
    rotation_server_unavailable:
      "Aster に接続できません。接続を確認して、もう一度お試しください。",
    rotation_key_generation_failed:
      "お使いのデバイスで新しいキーを作成できませんでした。ほかのタブを閉じて、もう一度お試しください。",
    rotation_identity_out_of_date:
      "アカウントの ID キーが古いため、キーの更新を完了できませんでした。お使いのデバイスで Aster アプリをアップデートして、もう一度お試しください。それでも解決しない場合は、サポートにお問い合わせください。",
    read: "既読",
    or_conjunction: "または",
    press_label: "押す",
    anywhere_to_open_shortcuts: "任意の場所でこのウィンドウを開きます",
    showing_shortcuts_for: "ショートカットの表示対象",
    emoji_smileys: "スマイリー",
    emoji_gestures: "ジェスチャー",
    emoji_symbols: "記号",
    emoji_animals: "動物",
    emoji_food: "食べ物",
    emoji_travel: "旅行",
    emoji_objects: "物",
    emoji_activities: "アクティビティ",
    emoji_flags: "旗",
    no_emojis_found: "絵文字が見つかりません",
    emoji_recent: "最近使用",
    item_copied: "{{ label }}をコピーしました",
    copied_item: "{{ label }}をコピーしました",
    blocked_email: "{{ email }}をブロックしました",
    unblocked_email: "{{ email }}のブロックを解除しました",
    removed_from_allowlist: "{{ email }}を許可リストから削除しました",
    added_to_allowlist: "{{ email }}を許可リストに追加しました",
    no_content: "内容なし",
    unblocked_count_senders: "{{ count }}人の送信者のブロックを解除しました",
    removed_count_from_allowlist: "{{ count }}件を許可リストから削除しました",
    failed_to_add_label: "もう一度お試しください。",
    failed_to_remove_label: "もう一度お試しください。",
    failed_to_move_email:
      "このメールを移動できませんでした。もう一度お試しください。メールは元の場所に安全に残っています。",
    failed_to_add_labels: "もう一度お試しください。",
    failed_to_remove_labels: "もう一度お試しください。",
    failed_to_copy_to_clipboard: "もう一度お試しください。",
    add_note_placeholder: "メモを追加...",
    add_private_note_placeholder: "プライベートメモを追加...",
    search_anything: "何でも検索...",
    add_recipient: "宛先を追加",
    enter_folder_name: "フォルダ名を入力",
    search_labels: "ラベルを検索",
    enter_label_name: "ラベル名を入力",
    leaving_aster_mail: "Aster Mailを離れます",
    link_dialog_title: "このリンクを開きますか？",
    unsubscribe_dialog_title: "配信停止ページを開きますか？",
    unsubscribe_dialog_body:
      "このページは送信者が運営しています。開くと、あなたのアドレスが有効であることが送信者に伝わります。配信停止の前に確認を求められる場合があります。",
    unsubscribe_dialog_open: "ページを開く",
    link_dialog_body:
      "このリンクは Aster Mail の外部にある Web ページを開きます。",
    link_dialog_lockdown_title: "ロックダウンモードではリンクは開きません",
    link_dialog_lockdown_body:
      "ロックダウンモードでは、サイトに IP アドレスが知られないようにリンクを開きません。代わりにアドレスをコピーできます。",
    link_dialog_mail_title: "メールアプリを開きますか？",
    link_dialog_mail_body:
      "このリンクは、デバイスのメールアプリでこのアドレス宛ての新規メッセージを作成します。",
    link_dialog_blocked_title: "このリンクは開けません",
    link_dialog_blocked_body:
      "この種類のリンクはコードを実行したり行き先を隠したりできるため、Aster Mail では開きません。",
    link_dialog_show_full: "完全なアドレスを表示",
    link_dialog_copy: "リンクをコピー",
    link_dialog_warnings_label: "開く前に確認してください",
    link_dialog_warning_http:
      "この Web ページは安全な接続を使用していないため、同じネットワーク上の他の人が送信内容を見たり変更したりできます。",
    link_dialog_warning_lookalike:
      "このアドレスは {{host}} と表示されることもあります。異なる文字体系の文字が混在しているため、別の Web サイトのように見える場合があります。",
    link_dialog_warning_mismatch:
      "リンクのテキストには {{shown}} と表示されていますが、実際には {{site}} が開きます。",
    link_dialog_warning_ip:
      "このリンクは Web サイト名ではなく数字のアドレスを使用しているため、ページの運営者がわかりにくくなっています。",
    link_dialog_full_address: "完全なアドレス",
    unlock_aster_mail: "Aster Mailのロックを解除",
    aster_mail_locked: "Aster Mailはロックされています",
    merge_contacts: "連絡先を結合",
    contact_sync: "連絡先の同期",
    sync_confirm_title: "連絡先を同期",
    sync_confirm_message:
      "モバイルの連絡先をAsterに同期しますか？デバイスの新しい連絡先がインポートされます。",
    sync_button: "同期",
    server_url: "サーバーURL",
    from_label: "差出人：",
    to_label: "宛先：",
    cc_label: "Cc：",
    bcc_label: "Bcc：",
    received_on_label: "受信アドレス:",
    date_label: "日付：",
    subject_label: "件名：",
    send_at_label: "送信日時：",
    received: "受信済み",
    remove_from_contacts: "連絡先から削除",
    messages_from_sender: "この送信者からのメッセージ",
    app_lock: "アプリロック",
    app_locked: "Aster Mailはロックされています",
    wrong_pin: "PINが正しくありません",
    app_lock_locked_out: "試行回数が多すぎます",
    app_lock_server_unreachable:
      "現在 Aster Mail で PIN を確認できません。接続を確認するか、パスワードでロックを解除してください。",
    app_lock_unlock_with_password: "パスワードでロック解除",
    app_lock_use_pin: "PIN を使用",
    app_lock_enter_password: "パスワードを入力",
    app_lock_wrong_password:
      "パスワードが正しくありません。もう一度お試しください。",
    app_lock_try_again_later:
      "試行回数が多すぎます。しばらく待ってから、もう一度お試しください。",
    app_lock_pin_reset:
      "このデバイスのアプリロックがオフになりました。サインインを求められたらパスワードを使用し、設定で新しい PIN を設定してください。",
    app_lock_attempts_remaining: "残り {{count}} 回",
    app_lock_try_again_in: "{{s}}秒後に再試行",
    duress_confirm_title: "本当によろしいですか。",
    duress_confirm_subtitle: "端末内のデータを消去",
    duress_confirm_desc:
      "この端末に保存されたメール、鍵、セッションデータをすべて消去し、サインアウトします。",
    duress_confirm_detail:
      "アカウントと暗号化されたデータは Aster のサーバーに安全に残ります。いつでもサインインし直せます。",
    duress_confirm_proceed: "端末内のデータを消去",
    push_notifications: "プッシュ通知",
    enabled: "有効",
    haptic_feedback: "触覚フィードバック",
    offline_queue: "オフラインキュー",
    pending_actions: "保留中のアクション",
    create_new_label: "新しいラベルを作成",
    subtotal: "小計",
    shipping: "配送",
    tax: "税金",
    discount: "割引",
    copy_source: "ソースをコピー",
    forwarded_message: "転送されたメッセージ",
    forwarded_message_header: "---------- 転送されたメッセージ ---------",
    display_name_example: "山田太郎",
    blocked_content_count: "ブロックされたコンテンツ（{{count}}件）",
    pick_snooze_time: "スヌーズ時間を選択",
    time_label: "時刻：",
    select_date: "日付を選択",
    choose_specific_expiration: "特定の有効期限を選択",
    choose_specific_time: "特定の時間を選択",
    to_me: "私宛",
    decrypting: "復号中...",
    tracking_pixels: "トラッキングピクセル",
    fonts: "フォント",
    stylesheets: "スタイルシート",
    font: "フォント",
    stylesheet: "スタイルシート",
    tracking_pixel: "トラッキングピクセル",
    image_blocked: "画像はブロックされました",
    tracking_pixel_blocked: "トラッキングピクセルはブロックされました",
    tracking_pixels_count: "{{count}}個のトラッキングピクセル",
    me: "自分",
    notification_banner_message:
      "新着メールの通知を受け取るには、デスクトップ通知をオンにしてください",
    notification_banner_allow: "許可する",
    subscriptions: "購読管理",
    unsubscribed_count: "購読解除済み（{{count}}）",
    one_click_unsubscribe: "ワンクリック購読解除に対応",
    no_unsubscribed_senders: "購読解除した送信者はいません",
    total: "合計",
    learn_more: "詳しく見る",
    buy_more_storage: "ストレージを追加購入",
    save_failed:
      "変更が保存されませんでした。接続を確認して、もう一度お試しください。以前の状態はそのまま残っています。",
    block: "ブロック",
    state_province: "都道府県",
    message_end_to_end_encrypted: "このメッセージはエンドツーエンドで暗号化されています。",
    files_end_to_end_encrypted:
      "これらのファイルはエンドツーエンドで暗号化されています。",
    files_protected_in_transit:
      "これらのファイルは転送中に保護・暗号化されていました。",
    changed_file_title: "このファイルは一致しません",
    changed_file_desc:
      "このファイルは、このメッセージと一緒に送信されたファイルと一致しないため、置き換えられた可能性があります。心当たりがない場合は、開かないでください。",
    file_unverified_desc:
      "このファイルがインポート後に変更されていないことを Aster では確認できません。",
    files_outside_encrypted_label: "暗号化されたメッセージ外",
    files_outside_encrypted:
      "これらのファイルは暗号化されたメッセージに含まれていません。送信者を信頼できる場合にのみ開いてください。",
    duplicate_send_blocked:
      "このメッセージは送信されたばかりです。もう一度送信する前に、送信済みフォルダを確認してください。",
    empty_body_error: "送信する前に、件名か本文を入力してください。",
    subject_too_long:
      "件名が 998 文字の上限を超えています。短い件名にしてください。",
    notification_banner_no_thanks: "いいえ、結構です",
    locked_data_banner_message:
      "以前の暗号化データの一部がロックされています。",
    locked_data_banner_action: "データを復元",
    locked_data_banner_dismiss: "閉じる",
    saved_contact_keys_title: "保存された連絡先の鍵を Aster Mail で開けません",
    saved_contact_keys_body:
      "連絡先用に保存された鍵はこのデバイスに残っていますが、今回のサインインでは開けません。鍵が開くまで、どの連絡先も確認済みとして表示されず、Aster の連絡先にメッセージを送信できません。",
    saved_contact_keys_start_over_note:
      "最初からやり直すと、保存された鍵がこのデバイスから削除され、連絡先をもう一度確認する必要があります。",
    saved_contact_keys_keep: "鍵を残す",
    saved_contact_keys_start_over: "最初からやり直す",
    saved_contact_keys_account: "保存されたこれらの鍵は {{email}} のものです。",
    saved_contact_keys_retry_note:
      "鍵を残すと、次に Aster Mail を開いたときにもう一度試します。",
    saved_contact_keys_not_you_note:
      "パスワードをリセットしていない場合は、保存された鍵を残してください。このアカウントからサインアウトすると、鍵はこのデバイスから削除されます。",
    saved_contact_keys_remove_note:
      "これらの鍵の使用をやめるには、このデバイスからこのアカウントを削除してください。アカウントを削除すると、保存された鍵も削除されます。",
    external_account_health_banner_reauth:
      "{{email}} の同期が停止しました。再開するには再度サインインしてください。",
    external_account_health_banner_failing:
      "{{email}} は 1 日以上同期されていません。",
    external_account_health_banner_multiple:
      "一部の外部アカウントの同期が停止しています。",
    external_account_health_banner_action: "確認",
    external_account_health_banner_dismiss: "閉じる",
    locked_mail_after_reset:
      "このメールは、パスワードをリセットする前の鍵で暗号化されています。読むには、以前のパスワードまたは以前の復旧コードで古いデータを復元してください。",
    recover_data_title: "データを復元",
    recover_data_description:
      "パスワードの変更またはリセット前のデータのロックを解除するには、その時に使用していたパスワードを入力してください。",
    recover_data_button: "復元",
    recover_data_success: "以前のデータのロックが解除されました。",
    recover_data_no_match:
      "そのパスワードではデータのロックを解除できませんでした。別の以前のパスワードをお試しください。",
    recover_data_current_password:
      "これは現在のパスワードです。最後にパスワードを変更する前に使っていたパスワードを入力してください。",
    recover_data_unrecoverable_note:
      "復元できるのは、パスワードの変更またはリセットによってロックされたデータだけです。パスワードを一度も変更またはリセットしていない場合、ロックされた項目は復元できません。送信者に再送を依頼してください。",
    recover_data_code_description:
      "パスワードのリセット前のメールのロックを解除するには、リセット前に保存したリカバリーコードのいずれかを入力してください。",
    recover_data_code_no_match:
      "そのコードではデータのロックを解除できませんでした。リセット前に保存したコードを入力してください。",
    recover_data_partial:
      "以前のメールの一部のロックが解除されました。残りを解除するには、以前のパスワードを入力してください。",
    recover_data_no_room:
      "古いデータの一部のロックを解除しました。アカウントに残りの古い鍵を追加する空きがないため、それらの鍵は保存されたまま、ロックされた状態になります。",
    recover_data_password_partial:
      "古いデータの一部のロックを解除しました。残りのロックを解除するには、別の以前のパスワード、リカバリーコード、または鍵ファイルを試してください。",
    recover_data_rate_limited:
      "試行回数が多すぎます。30分待ってから、もう一度お試しください。",
    recover_data_failed:
      "一部のデータのロックを解除できませんでした。接続を確認して、もう一度お試しください。",
    recover_data_key_file_label: "鍵ファイル",
    recover_data_key_file_description:
      "Aster からエクスポートした秘密鍵で以前のメールのロックを解除するには、.asc ファイルを選択します。PGP で暗号化されたメールのロックも解除するには、鍵をエクスポートしたときのアカウントのパスワードを入力します。",
    recover_data_choose_file: "ファイルを選択",
    recover_data_key_file_password: "エクスポート時のパスワード (任意)",
    recover_data_key_file_invalid:
      "このファイルはエクスポートされた秘密鍵ではありません。Aster からダウンロードした .asc ファイルを選択してください。",
    recover_data_key_file_wrong_password:
      "このパスワードでは鍵ファイルのロックを解除できません。鍵をエクスポートしたときのアカウントのパスワードを入力してください。",
    recover_data_key_file_already: "この鍵はすでにアカウントにあります。",
    recover_data_key_file_success: "鍵ファイルをインポートしました。",
    recover_data_key_file_success_locked:
      "鍵ファイルをインポートしました。PGP で暗号化されたメールのロックも解除するには、鍵をエクスポートしたときのアカウントのパスワードを入力してもう一度インポートしてください。",
    payment_past_due_message:
      "前回のお支払いを処理できませんでした。プランを継続するには、お支払い方法を更新してください。",
    payment_past_due_message_days:
      "前回のお支払いを処理できませんでした。プランを継続するには、{{days}}日以内にお支払い方法を更新してください。",
    payment_past_due_action: "支払いを更新",
    pay_now: "今すぐ支払う",
    payment_past_due_pay_message:
      "前回の支払いが完了しませんでした。{{plan}} を継続するには今すぐお支払いください。",
    payment_past_due_pay_message_days:
      "前回の支払いが完了しませんでした。{{plan}} を継続するには {{days}} 日以内にお支払いください。",
    ghost_label: "ゴースト",
    ghost_mode_tooltip:
      "Ghostモードで送信されました。あなたの本当のアドレスは非表示でした。",
    bounced_label: "差し戻し",
    failed_label: "失敗",
    scheduled_label: "予約済み",
    error_label: "エラー",
    message_source: "メッセージソース",
    message_not_found: "メッセージが見つかりません",
    reply_label: "返信",
    forward_label: "転送",
    carbon_copy: "CC",
    blind_carbon_copy: "BCC",
    terms_of_service: "利用規約",
    privacy_policy: "プライバシーポリシー",
    invite_encrypted_email: "友達を招待して暗号化メールを試してもらいましょう",
    password_set: "パスワードが設定されました",
    sending_as: "送信元",
    auto_expire_after: "自動有効期限",
    n_days: "{{count}}日",
    change_password_label: "パスワードを変更",
    set_password_label: "パスワードを設定",
    require_password_expiry:
      "有効期限後にこのメールを閲覧するにはパスワードが必要です。",
    enter_password_optional: "パスワードを入力（任意）",
    developer_label: "開発者",
    developer_mode_enabled: "開発者モードが有効になりました",
    developer_mode_disabled: "開発者モードが無効になりました",
    taps_to_developer_mode: "あと{{count}}回タップで開発者モード",
    service_workers_unregistered: "Service Workerの登録を解除しました",
    disable_developer_mode: "開発者モードを無効にする",
    storage_keys: "ストレージキー",
    no_contacts_found_device: "デバイスに連絡先が見つかりません",
    no_new_contacts_imported: "新しい連絡先はインポートされませんでした",
    sender_blocked: "送信者をブロックしました",
    snooze_label: "スヌーズ",
    linkedin: "LinkedIn",
    twitter_x: "Twitter / X（旧Twitter）",
    github: "GitHub",
    social_links: "ソーシャルリンク",
    attachments_label: "添付ファイル",
    custom_fields_label: "カスタムフィールド",
    contact_1: "連絡先 1",
    contact_2: "連絡先 2",
    phone_colon: "電話：",
    address_colon: "住所：",
    icon_label: "アイコン",
    color_label: "色",
    icon_optional: "アイコン（任意）",
    label_preview: "ラベルプレビュー",
    verify_setup: "セットアップを確認",
    share_aster_mail_label: "Aster Mailを共有",
    more_actions: "その他の操作",
    compose_email_label: "メールを作成",
    open_menu_label: "メニューを開く",
    edit_contact: "連絡先を編集",
    new_contact: "新しい連絡先",
    contact_needs_identity: "名前、メールアドレス、または電話番号を入力してください",
    empty: "空",
    disabled: "無効",
    ghost_mode_title: "ゴーストモード",
    ghost_mode_description:
      "使い捨てエイリアスから返信します。実際のアドレスは表示されません。",
    edit_folder: "フォルダを編集",
    edit_label: "ラベルを編集",
    communication_history: "コミュニケーション履歴",
    no_email_history: "この連絡先とのメール履歴はまだありません",
    load_more: "もっと読み込む",
    selected_count: "{{ count }} 件を選択中",
    call: "通話",
    email_section: "メール",
    phone_section: "電話",
    work_section: "勤務先",
    birthday_section: "誕生日",
    address_section: "住所",
    social_section: "ソーシャル",
    notes_section: "メモ",
    name_section: "名前",
    delete_confirm_phrase: "アカウントを削除",
    legal_agree_prefix:
      "アカウントを作成すると、次に同意したものとみなされます:",
    and_word: "と",
    external_link_warning:
      "Aster から外部サイトに移動しようとしています。リンク先を信頼できる場合にのみ、このリンクを開いてください。",
    dont_show_warning_again: "この警告を今後表示しない",
    unknown_label: "不明",
    n_hours: "{{ count }} 時間",
    one_day: "1 日",
    vault_locked: "ボルトがロックされています",
    unlock_vault_to_view:
      "連絡先を表示するにはボルトのロックを解除してください",
    delete_contact_confirm:
      "この連絡先を完全に削除しますか？この操作は元に戻せません。",
    delete_contacts_confirm:
      "この連絡先を完全に削除しますか？この操作は元に戻せません。",
    this_contact: "この連絡先",
    all_done: "すべて完了",
    continue_label: "続行",
    send_invite_via_email: "メールで招待を送信",
    copy_invite_link: "招待リンクをコピー",
    share_on_social: "ソーシャルで共有",
    check_out_aster_mail:
      "Aster Mail をぜひお試しください。メールをもっと快適に管理できます。",
    n_lines: "{{ count }} 行",
    hide_details: "詳細を非表示",
    show_details: "詳細を表示",
    not_phishing: "フィッシングではない",
    auth_fail_banner_title: "送信者を確認できませんでした。",
    auth_fail_banner_body:
      "Aster はこのメールが表示されているアドレスから届いたものか確認できず、偽装されている可能性があります。リンクや添付ファイルを開く前に、別の手段で送信者を確認してください。アカウントには影響ありません。",
    shipment_update: "配送状況の更新",
    track_package: "荷物を追跡",
    tracking_number: "追跡番号",
    estimated_delivery: "配達予定日",
    view_blocked_content_details: "ブロックされたコンテンツの詳細を表示",
    n_images: "{{ count }} 件の画像",
    n_items: "{{ count }} 件のアイテム",
    ctrl_click_to_open: "Ctrl+クリックで開く",
    user_id_label: "ユーザー ID",
    platform_label: "プラットフォーム",
    viewport_label: "ビューポート",
    screen_label: "画面",
    user_agent_label: "ユーザーエージェント",
    cc_bcc_label: "Cc/Bcc",
    secured_by_aster_mail: "保護元",
    press_shortcut_to_send: "⌘+Enter で送信",
    session_expired_sign_in:
      "セッションが終了しました。続行するには、もう一度サインインしてください。データと下書きはサーバーに保存されています。",
    signed_out_inactivity:
      "アカウント保護のため、しばらく操作がなかったのでサインアウトしました。続行するには、もう一度サインインしてください。",
    emails_snoozed: "メールをスヌーズしました",
    emails_will_reappear: "{{count}} 件のメールは {{time}} に再表示されます",
    snoozing_emails: "メールをスヌーズ中...",
    no_senders_with_multiple_emails: "複数のメールがある送信者はいません",
    count_emails: "{{count}} 件のメール",
    snooze_until: "スヌーズ期限",
    select_destination_folder: "移動先のフォルダを選択",
    no_folders_available: "利用できるフォルダがありません",
    submitting: "送信中...",
    suspended_alert: "このアカウントは{terms}に違反する方法で使用されました。",
    suspended_alert_terms: "Aster 利用規約",
    suspended_since_with_deletion:
      "このアカウントは {date} に利用できなくなりました。{deletion_date} 以降、削除の対象になる場合があります。",
    suspended_since: "このアカウントは {date} に利用できなくなりました。",
    suspended_reason_bulk_email:
      "このアカウントから、受信者の同意のない大量のメールが送信されました。",
    suspended_reason_impersonation:
      "このアカウントは、個人や企業へのなりすまし、または他者を欺く目的で使用されました。",
    suspended_reason_too_many_accounts:
      "このアカウントは、1人が所有できるアカウント数を超えています。",
    suspended_title: "このアカウントは停止されています",
    suspended_appeal_hint:
      "誤りだと思われる場合は、異議申し立てを送信できます。Aster はすべての異議申し立てを確認し、メールで返信します。",
    suspended_download_hint:
      "データのコピーは引き続きダウンロードできます。メールはこのデバイス上でのみ復号されるため、エクスポートを他の人が読むことはできません。",
    suspended_download: "データをダウンロード",
    suspended_start_appeal: "異議申し立てを開始",
    suspended_limited_access:
      "このアカウントが停止されている間は、異議申し立て、データのダウンロード、サインアウトのみ行えます。",
    settings_disabled_suspended:
      "アカウントが停止されている間、設定は無効になっています。異議申し立てや詳細については、hello@astermail.org までご連絡ください。",
    new_email_body: "新しいメールが届いています",
    new_emails_body_one: "{{count}}件の新しいメールがあります",
    new_emails_body: "{{count}}件の新しいメールがあります",
    new_emails_body_other: "{{count}}件の新しいメールがあります",
    create_ghost_alias: "ゴーストエイリアスを作成",
    hide_real_address_expiry: "実際のアドレスを隠す（{{days}}日で有効期限）",
    sender_group_primary: "プライマリ",
    sender_group_aliases: "エイリアス",
    sender_group_custom_domains: "カスタムドメイン",
    sender_group_external: "外部アカウント",
    sender_group_ghost: "ゴースト",
    sender_search_or_type: "検索するか、新しいアドレスを入力",
    sender_group_new_address: "新しいアドレス",
    sender_invalid_typed_address:
      "{{domain}} の有効なアドレスを入力してください",
    sender_type_alias: "エイリアス",
    sender_type_domain: "ドメイン",
    sender_type_external: "外部",
    sender_type_ghost: "ゴースト",
    recovery_email_label: "復旧用メール",
    check_spam_folder_note:
      "メールが届きませんか？迷惑メールフォルダをご確認ください。リンクは 24 時間で期限切れになります。",
    job_title_at_company: "{{ company }} の {{ job_title }}",
    export_all_contacts: "すべての連絡先をエクスポート",
    export_filtered_count: "絞り込みをエクスポート ({{ count }})",
    no_contacts_yet: "連絡先はまだありません",
    add_contacts_quick_email_hint:
      "よくやり取りする相手にメールを送れるよう、連絡先を追加しましょう",
    no_contacts_match: '"{{ query }}" に一致する連絡先はありません',
    contact_count_one: "{{ count }} 件の連絡先",
    contact_count_other: "{{count}} 件の連絡先",
    n_of_n_contacts: "{{ total }} 件中 {{ filtered }} 件",
    contact_groups: "グループ",
    new_group: "新しいグループ",
    create_contact_group: "グループを作成",
    rename_contact_group: "グループ名を変更",
    delete_contact_group: "グループを削除",
    contact_group_name: "グループ名",
    enter_contact_group_name: "グループ名を入力してください",
    manage_contact_groups: "グループを管理",
    no_contact_groups_yet: "グループはまだありません",
    contact_group_name_too_long:
      "グループ名は {{ max }} 文字以内で入力してください。",
    contact_group_already_exists: "この名前のグループはすでにあります。",
    contact_group_limit_reached: "グループは {{ max }} 件まで作成できます。",
    failed_to_fetch_contact_groups:
      "グループを読み込めませんでした。もう一度お試しください。",
    failed_to_save_contact_group:
      "グループを保存できませんでした。もう一度お試しください。",
    failed_to_create_contact_group:
      "グループを作成できませんでした。もう一度お試しください。",
    failed_to_update_contact_groups:
      "グループのメンバーを更新できませんでした。",
    contacts_added_to_group: "{{count}} 件の連絡先をグループに追加しました",
    contacts_added_to_group_other:
      "{{count}} 件の連絡先をグループに追加しました",
    contacts_removed_from_group:
      "{{count}} 件の連絡先をグループから削除しました",
    contacts_removed_from_group_other:
      "{{count}} 件の連絡先をグループから削除しました",
    send_email: "メールを送信",
    folder_preview: "フォルダのプレビュー",
    rename_label: "ラベルの名前を変更",
    rename_label_description: "このラベルの新しい名前を入力してください",
    change_label_color: "ラベルの色を変更",
    change_label_icon: "ラベルのアイコンを変更",
    select_an_icon: "アイコンを選択",
    delete_label: "ラベルを削除",
    label_permanently_deleted_warning:
      "このラベルが付いているすべてのメールからラベルを削除します。この操作は元に戻せません。メール自体はアカウントに残ります。",
    confirm_delete_label: "このラベルを削除してもよろしいですか",
    add_another_email_count: "別のメールを追加 ({{current}}/{{max}})",
    n_messages_count: "{{count}} 件のメッセージ",
    n_messages_count_one: "{{count}} 件のメッセージ",
    n_messages_count_other: "{{count}} 件のメッセージ",
    unable_to_decrypt: "このメッセージを開けませんでした。",
    decrypt_session_expired_message:
      "このデバイスでこのメッセージを開けませんでした。多くの場合、セッションが終了したことが原因です。サーバー上のメッセージと鍵には変更ありません。",
    decrypt_try_sign_out:
      "鍵を再読み込みするには、サインアウトしてから再度サインインしてください。それでも開けない場合は、hello@astermail.org までご連絡ください。",
    allow_sender: "許可リストに追加",
    remove_from_allowlist_action: "許可リストから削除",
    failed_to_allow_sender:
      "この送信者を許可リストに追加できませんでした。もう一度お試しください。",
    press_enter: "Enter",
    press_enter_to_view_all: "Enterキーを押してすべての結果を表示",
    stop: "停止",
    not_now: "今はしない",
    profile: "プロフィール",
    sending_in_seconds: "{{seconds}}秒後に送信...",
    sending_in_one_second: "1秒後に送信...",
    message_will_be_sent_shortly: "まもなくメッセージを送信します",
    more_aliases: "他{{count}}件のエイリアス",
    more_information: "詳細情報",
    remove_recovery_email: "復旧用メールアドレスを削除",
    step_up_description:
      "セキュリティのため、続行するにはパスワードを確認してください。",
    step_up_error:
      "パスワードまたは確認コードが正しくありません。もう一度お試しください。",
    step_up_key_needs_browser:
      "デスクトップアプリではセキュリティキーやパスキーを使用できません。この変更を行うには、ブラウザで Aster を開いてください。",
    step_up_security_key_hint:
      "パスワードを入力すると、セキュリティキーによる確認を求められます。",
    security_key_add_step_up_hint:
      "パスワードを入力したら、すでにアカウントに登録されているセキュリティキーで確認します。新しいキーは次の手順で追加します。",
    security_key_add_ready:
      "追加するセキュリティキーを接続してから、「続行」を選択します。",
    security_key_confirmation_expired:
      "確認の有効期限が切れました。続けるには、もう一度パスワードを確認してください。",
    security_key_error_canceled:
      "セキュリティキーのリクエストがキャンセルされました。準備ができたら、もう一度お試しください。",
    security_key_error_timed_out:
      "セキュリティキーのリクエストがタイムアウトしました。もう一度試し、ブラウザに求められたらキーにタッチしてください。",
    security_key_error_already_registered:
      "このセキュリティキーはすでにアカウントに登録されています。別のキーを使用してください。",
    security_key_error_not_supported:
      "このブラウザまたはこのページではセキュリティキーを使用できません。別のブラウザをお試しください。",
    security_key_error_needs_pin:
      "このセキュリティキーではリクエストを完了できません。キーにPINが設定されていない場合は、PINを設定してからもう一度お試しください。",
    security_key_error_not_recognized:
      "アカウントに登録済みのセキュリティキーを確認できませんでした。新しいキーではなく、すでに追加したキーを接続して、もう一度お試しください。",
    security_key_error_failed:
      "セキュリティキーで問題が発生しました。もう一度お試しください。",
    recovery_email_removed: "復旧用メールアドレスを削除しました",
    recovery_email_hidden: "このアカウントに保存済み",
    recovery_email_delivery_description:
      "このアドレスでパスワードのリセットやアカウントに関するメッセージを受け取るには、Aster Mail がサーバー上に読み取り可能なコピーを保持する必要があります。",
    recovery_email_delivery_allow: "復元用メールを許可",
    recovery_email_delivery_allowed: "このアドレスの復元用メールはオンです。",
    recovery_email_delivery_failed:
      "復元用メールをオンにできませんでした。もう一度お試しください。",
    failed_save_profile_color: "もう一度お試しください。",
    alias_avatar_updated: "エイリアスのアバターを更新しました",
    alias_avatar_removed: "エイリアスのアバターを削除しました",
    failed_update_alias_avatar: "もう一度お試しください。",
    alias_display_name_updated: "表示名を更新しました",
    failed_update_alias_display_name: "もう一度お試しください。",
    display_name_too_long:
      "この表示名は長さの上限を超えています。短い名前を使用してください。",
    add_display_name_placeholder: "表示名を追加",
    edit_display_name: "表示名を編集",
    alias_note_updated: "メモを更新しました",
    alias_websites_updated: "ウェブサイトを更新しました",
    failed_update_alias_websites:
      "ウェブサイトを保存できませんでした。もう一度お試しください。",
    alias_website_invalid:
      "有効なウェブサイトのアドレスではないようです。example.com のような形式をお試しください。",
    alias_websites_limit_reached:
      "エイリアスごとに最大 10 件のウェブサイトを保存できます。",
    add_alias_website: "ウェブサイトを追加",
    add_alias_website_placeholder: "登録したウェブサイトを追加",
    alias_add_details: "詳細を追加",
    alias_websites_count: "{{count}}件のウェブサイト",
    remove_alias_website: "ウェブサイトを削除",
    failed_update_alias_note: "もう一度お試しください。",
    alias_note_too_long:
      "このメモは長さの上限を超えています。短いメモにしてください。",
    add_alias_note_placeholder: "メモを追加",
    edit_alias_note: "メモを編集",
    change_alias_avatar: "プロフィール写真を変更",
    remove_alias_avatar: "プロフィール写真を削除",
    alias_avatars_locked:
      "カスタムアバターは有料プランで利用できます。有効にするにはアップグレードしてください。",
    image_load_failed:
      "この画像を読み込めませんでした。ページを更新してください。",
    image_processing_failed:
      "この画像を準備できませんでした。別のファイルをお試しください。",
    change_icon: "アイコンを変更",
    scanning_mailbox: "メールボックスをスキャン中...",
    marking_as_read_count: "{{completed}}/{{total}}件を既読にしています...",
    account_limit_reached:
      "このネットワークのアカウント上限に達しました。心当たりがない場合は hello@astermail.org にご連絡ください。",
    account_suspended: "アカウントが停止されています。",
    action_undone: "操作を取り消しました",
    adding_file_would_exceed_limit:
      '"{{name}}" を追加すると添付ファイルが {{size}} の上限を超えます。先にファイルを削除するか、別のメールで送信してください。',
    advanced_toolbar: "詳細",
    all_short: "すべて",
    and_n_more: "他{{count}}件...",
    auth_fail_tooltip_dkim:
      "送信者の署名が見つからないか一致しないため、Aster は配送中にメッセージが改ざんされていないか確認できません。",
    auth_fail_tooltip_dmarc:
      "このドメイン自身のポリシーにより、このようなメッセージは拒否するよう指示されています。",
    auth_fail_tooltip_intro:
      "このメッセージは次の送信者チェックに失敗しました：",
    auth_fail_tooltip_spf:
      "このメッセージを送信したサーバーは、差出人のドメインで承認された送信者ではありません。",
    back_to_inbox: "受信トレイに戻る",
    blocked_items_count: "{{count}}件",
    click_to_add_value: "クリックして値を追加...",
    contacts_deleted: "{{ count }}件の連絡先を削除しました",
    contacts_starred: "{{ count }}件の連絡先にスターを付けました",
    contacts_unstarred: "{{ count }}件の連絡先のスターを外しました",
    conversations_starred_bulk: "{{count}}件の会話にスターを付けました",
    conversations_unstarred_bulk: "{{count}}件の会話のスターを外しました",
    conversations_moved_to_inbox_bulk:
      "{{count}}件の会話を受信トレイに移動しました",
    conversations_marked_as_not_spam_bulk:
      "{{count}}件の会話を迷惑メールではないとしてマークしました",
    bulk_action_partially_applied:
      "{{total}}件中{{count}}件の会話を更新しました。残りは変更されていません。",
    bulk_action_truncated:
      "この操作は最初の{{count}}件のメッセージを処理しました。残りを処理するには、もう一度実行してください。",
    bulk_action_continues_in_background:
      "残りのメッセージはバックグラウンドで更新中です。",
    custom_fields: "カスタムフィールド",
    device_revoked:
      "このデバイスはアカウントから削除され、サインアウトされました。心当たりがない場合は、astermail.org/security でパスワードをすぐに変更してください。",
    draft_category: "下書き",
    failed_to_change_folder_password:
      "フォルダーのパスワードを変更できませんでした。もう一度お試しください。以前のパスワードが引き続き使えます。",
    failed_to_read_named_file:
      '"{{name}}" を読み取れませんでした。別のファイルをお試しください。',
    failed_to_remove_folder_password:
      "フォルダーのパスワードを削除できませんでした。もう一度お試しください。フォルダーはロックされたままです。",
    failed_to_set_folder_password:
      "フォルダーのパスワードを保存できませんでした。もう一度お試しください。フォルダーの内容は変更されていません。",
    file_already_attached: '"{{name}}" はすでにこのメールに添付されています。',
    metadata_not_removed:
      "{{names}} から隠しメタデータを削除できませんでした。ファイルはそのまま添付されました。",
    file_exceeds_max_size:
      '"{{name}}" は 1 ファイルあたりの上限 {{size}} を超えています。より小さいファイルを使用するか、代わりにリンクを共有してください。',
    file_exceeds_max_size_upgradable:
      '"{{name}}" は現在のプランの上限 {{size}} を超えています。プランをアップグレードすると {{max_size}} まで送れます。',
    folder_fallback: "フォルダ",
    health_check_failed: "もう一度お試しください。",
    images_count: "{{count}} 件の画像",
    import_n_contacts: "{{count}}件の連絡先をインポート",
    import_one_contact: "1件の連絡先をインポート",
    label_fallback: "ラベル",
    label_system_archive: "アーカイブ",
    label_system_drafts: "下書き",
    label_system_inbox: "受信トレイ",
    label_system_sent: "送信済み",
    label_system_spam: "スパム",
    label_system_trash: "ゴミ箱",
    n_contacts_imported: "{{ count }}件の連絡先をインポートしました",
    n_more: "+{{count}}件",
    n_more_recipients: "+{{count}}件",
    no_custom_fields_yet: "カスタムフィールドはまだ定義されていません",
    on_separator: "で",
    onboarding_checklist_domain_heading: "カスタムドメインを使う",
    onboarding_checklist_domain_badge: "任意",
    onboarding_checklist_domain_get: "カスタムドメインを取得",
    onboarding_checklist_domain_existing: "お持ちのドメインを使う",
    onboarding_checklist_hide_forever: "チュートリアルリストを今後表示しない",
    onboarding_checklist_shortcuts: "キーボードショートカット",
    onboarding_checklist_open: "チュートリアルリストを表示",
    onboarding_checklist_close: "チュートリアルリストを閉じる",
    onboarding_checklist_task_done: "完了",
    onboarding_checklist_first_email: "最初のメールを送信",
    recovery_reminder_title: "アカウントに戻る手段を追加",
    recovery_reminder_body:
      "Aster はパスワードでメールを暗号化するため、誰もパスワードを再設定できません。アクセスを保つために復旧用メールアドレスを追加してください。",
    recovery_reminder_action: "復旧用メールを追加",
    recovery_reminder_later: "あとで",
    recovery_reminder_dont_show_again: "今後表示しない",
    recovery_email_reminder: "復旧用メールのリマインダー",
    recovery_email_reminder_description:
      "復旧用メールを追加するまで、お使いのデバイスにリマインダーを表示します。",
    two_factor_prompt_banner: "二要素認証でアカウントを保護しましょう。",
    two_factor_prompt_action: "オンにする",
    two_factor_prompt_later: "後で",
    recovery_codes_reminder_title: "リカバリーコードを保存",
    recovery_codes_reminder_body:
      "Aster はパスワードでメールを暗号化するため、誰もパスワードを再設定できません。暗号化されたメールに戻る手段はリカバリーコードだけです。",
    recovery_codes_reminder_action: "リカバリーコードを取得",
    recovery_codes_low_reminder_title: "リカバリーコードが残りわずかです",
    recovery_codes_low_reminder_body:
      "各コードは一度だけ使えます。残りは {{count}} 個です。ロックアウトされないよう新しいコードを取得してください。",
    recovery_codes_low_reminder_action: "新しいコードを取得",
    recovery_codes_refresh_title: "新しいリカバリーコードを取得してください",
    recovery_codes_refresh_body:
      "現在のリカバリーコードは古くなっています。新しいコードを取得して、安全な場所に保存してください。新しいコードを取得すると、古いコードは使えなくなります。",
    recovery_phrase_migrate_title: "リカバリーコードに切り替え",
    recovery_phrase_migrate_body:
      "リカバリーフレーズは廃止されます。今のうちにリカバリーコードを取得して、アカウントを復旧できるようにしてください。",
    recovery_phrase_migrate_action: "コードを取得",
    plan_prompt_title: "無料プランをご利用中です",
    plan_prompt_body:
      "有料プランでは、容量が増え、独自ドメインと無制限のエイリアスを使えます。",
    plan_prompt_action: "プランを見る",
    plan_prompt_dismiss: "閉じる",
    onboarding_checklist_import_mail: "古いメールをインポート",
    onboarding_checklist_install_app: "アプリをインストール",
    onboarding_checklist_recovery_method: "復旧方法を追加",
    onboarding_checklist_title: "開始する",
    one_email: "1件のメール",
    pending_deletion_cancelling: "キャンセル中...",
    family_2fa_title: "2 要素認証が必要です",
    family_2fa_body:
      "ファミリープランでは 2 要素認証が必要です。このアカウントを引き続き使用するには、2 要素認証をオンにしてください。",
    family_2fa_action: "2 要素認証をオンにする",
    family_2fa_sign_out: "サインアウト",
    pending_deletion_days:
      "アカウントは {{days}} 日後に削除される予定です。アカウントを残してメールへのアクセスを戻すには、削除をキャンセルしてください。",
    pending_deletion_body:
      "お使いのアカウントは削除が予定されています。削除をキャンセルすると、アカウントを保持してメールへのアクセスを回復できます。",
    pending_deletion_sign_out: "サインアウト",
    pending_deletion_error:
      "アカウントを復元できませんでした。もう一度お試しください。",
    pending_deletion_keep: "アカウントを保持する",
    pending_deletion_title: "アカウントの削除が予定されています",
    permission_denied:
      "その操作を行う権限がありません。心当たりがない場合は管理者にお問い合わせください。",
    pin_preferred_sender: "優先送信者としてピン留め",
    print_bcc: "Bcc：",
    print_cc: "Cc：",
    print_date: "日付：",
    print_email_title: "メール",
    print_from: "差出人：",
    print_no_subject: "（件名なし）",
    print_to: "宛先：",
    recovery_pdf_account: "アカウント：",
    recovery_pdf_code_used_once: "各リカバリーコードは1回のみ使用できます",
    recovery_pdf_footer: "Aster Mail - エンドツーエンド暗号化メール",
    recovery_pdf_generated: "生成日：",
    recovery_pdf_important_warning: "重要",
    recovery_pdf_keep_safe: "この書類を安全に保管してください",
    recovery_pdf_no_digital: "デジタルで保存したり他人と共有しないでください",
    recovery_pdf_store_secure:
      "この書類を安全な場所（金庫、貸金庫など）に保管してください",
    recovery_pdf_title: "Aster リカバリーコード",
    recovery_pdf_unrecoverable:
      "これらのコードがないと、パスワードを忘れた場合にアカウントに戻ることができず、暗号化されたメールは永久に失われます。",
    recovery_pdf_used: "使用済み",
    recovery_pdf_your_codes: "リカバリーコード",
    recovery_text_code_used_on: "コード {{ number }} 使用日：____________",
    recovery_text_keep_safe: "このファイルを安全に保管してください",
    recovery_text_mark_used: "使用済みにする：",
    recovery_text_no_share: "他人に共有しないでください",
    recovery_text_store_secure: "このファイルを安全な場所に保管してください",
    recovery_text_title: "ASTER MAIL リカバリーコード",
    recovery_text_unrecoverable:
      "これらのコードがないと、パスワードを忘れた場合にアカウントに戻ることができません。",
    recovery_text_your_codes: "リカバリーコード：",
    save_recovery_codes_dialog: "リカバリーコードを保存",
    save_recovery_codes_title: "Aster Mail リカバリーコード",
    scheduled_category: "予約済み",
    search_failed_try_again:
      "検索が完了しませんでした。しばらくしてからもう一度お試しください。",
    search_load_failed_try_again:
      "検索用にメールを読み込めませんでした。もう一度お試しください。メールは安全です。",
    select_label: "選択",
    select_none: "なし",
    select_read: "既読",
    select_starred: "スター付き",
    select_unread: "未読",
    select_unstarred: "スターなし",
    sender_invalid: "送信者の署名が一致しませんでした",
    sender_invalid_desc:
      "このメッセージは署名されていますが、その署名は送信者が公開している ID と一致しません。改ざんされたか、別の人が送信した可能性があります。重要な内容に対応する前に、別の手段で確認してください。",
    sender_invalid_short: "署名が一致しません",
    sender_no_keys: "この送信者の本人確認ができませんでした",
    sender_no_keys_desc:
      "この送信者の本人確認情報を取得できなかったため、Aster はメッセージがその人から届いたものか確認できません。機密性の高い内容には注意してください。",
    sender_unsigned: "送信者はこのメールに署名していません",
    sender_unsigned_desc:
      "このメッセージは署名されていないため、Aster はこの送信者から届いたものか確認できません。機密性の高い内容には注意してください。",
    sender_signed: "署名あり",
    sender_signed_desc:
      "このメッセージは送信者の公開鍵で確認できる署名が付いています。ただし、件名、送信者名、宛先、日付が署名の対象かどうかは Aster では確認できません。",
    sender_verified: "送信者を確認しました",
    sender_verified_desc:
      "このメッセージの署名が送信者の公開鍵と一致しています。",
    simple_toolbar: "シンプル",
    star_selected: "スターを付ける",
    switch_to_advanced: "詳細表示に切り替え",
    switch_to_simple: "シンプル表示に切り替え",
    time_days_short: "日",
    time_hours_short: "時",
    time_minutes_short: "分",
    time_seconds_short: "秒",
    to_recipient: "宛先",
    trash_empty_failed:
      "ゴミ箱を空にできませんでした。しばらくしてからもう一度お試しください。何も削除されていません。",
    uncategorized: "未分類",
    unknown_error: "問題が発生しました。もう一度お試しください。",
    unknown_merchant: "不明な販売者",
    unsaved_changes_title: "変更を破棄しますか？",
    unsaved_changes_body:
      "入力した内容は保存されていません。ここでフォームを閉じると、内容は失われます。",
    unknown_sender: "不明",
    unlock_with_biometry: "{{name}}でロック解除",
    unpin_preferred_sender: "優先送信者のピン留めを解除",
    use_biometry_to_unlock: "{{name}}でロック解除",
    wkd_encrypted_description:
      "受信者が公開している公開鍵で暗号化されています。",
    x_of_y: "{{ current }} / {{ total }}",
    yourname_placeholder: "ユーザー名",
    or: "または",
    help: "ヘルプ",
    go_to_inbox: "受信トレイへ",
    removing: "削除しています...",
    upgrade_tooltip: "ストレージ、エイリアス、独自ドメインを増やせます",
    dns_host_leave_blank: "空欄のままにする",
    dns_host_provider_hint:
      "{{provider}} はホスト欄にこの形式を使います。表示どおりにコピーしてください。",
    dns_host_zone_hint:
      "このホスト名は、DNS レコードを管理しているドメイン {{zone}} からの相対名です。",
    dns_full_record_name: "レコードの完全な名前",
    purchase_congrats_title: "おめでとうございます",
    recipient_key_outdated: "受信者の鍵が古くなっています",
    recipient_key_outdated_desc:
      "この受信者が公開している鍵は期限切れか無効なため、エンドツーエンドで暗号化できません。送信中のみ保護されます。",
    post_quantum_unavailable_title: "耐量子暗号なしで送信しますか。",
    post_quantum_send_anyway: "それでも送信",
    key_trust_change_title: "暗号化鍵が変更されました",
    key_trust_change_message:
      "前回の取得以降に {{recipients}} の暗号化鍵が変更されました。送信する前に、別の手段で受信者と新しいフィンガープリントを確認してください。",
    key_trust_change_detail:
      "{{email}}：以前は {{prior}}、現在は {{current}}。",
    key_trust_unreadable_message:
      "このデバイスで {{recipients}} の保存済み暗号鍵を読み取れません。送信する前に、別の手段で受信者と現在のフィンガープリントを確認してください。",
    key_trust_unreadable_detail: "{{email}}：現在は {{current}}。",
    key_trust_own_message:
      "あなたのアドレス {{recipients}} の暗号鍵が変更されました。鍵をリセットしたり新しいデバイスを設定したりしていない場合は、新しい鍵を信頼しないでください。",
    key_trust_change_confirm: "新しい鍵を信頼する",
    key_trust_missing_title: "暗号化鍵が見つかりません",
    key_trust_missing_message:
      "このデバイスには {{recipients}} の暗号化鍵が保存されていましたが、現在は鍵を取得できません。続行すると、このメッセージはエンドツーエンド暗号化なしで送信されます。送信する前に、別の手段で受信者に確認してください。",
    key_trust_missing_detail: "{{email}}: 以前は {{prior}}。",
    key_trust_missing_unreadable_detail:
      "{{email}}: 保存済みの鍵を読み取れません。",
    key_trust_missing_confirm: "暗号化せずに送信",
    key_trust_external_title: "エンドツーエンド暗号化なしで送信しますか？",
    key_trust_external_message:
      "このデバイスには {{recipients}} のエンドツーエンド暗号化の記録がありますが、サーバーは現在 Aster 外のアドレスと報告しています。続行すると、このメッセージはエンドツーエンド暗号化なしで送信され、サーバーが内容を読み取れます。送信する前に、別の手段で受信者に確認してください。",
    key_trust_account_key_detail:
      "{{email}} のアカウントキー: 以前は {{prior}}、現在は {{current}}。",
    key_trust_identity_key_detail:
      "{{email}} の ID キー: 以前は {{prior}}、現在は {{current}}。",
    key_trust_account_key_new_detail:
      "{{email}} のアカウントキー: 現在は {{current}}、これまで未確認。",
    key_trust_identity_key_new_detail:
      "{{email}} の ID キー: 現在は {{current}}、これまで未確認。",
    key_trust_first_files_title: "初めてのファイル送信",
    key_trust_first_files_message:
      "このデバイスから {{recipients}} にファイルを送信するのは初めてです。先に暗号化鍵を確認するには、別の方法で相手とフィンガープリントを照合してください。照合せずに続けることもできます。",
    key_trust_earlier_contact_title: "ファイルを送信する前に鍵を確認",
    key_trust_earlier_contact_message:
      "{{recipients}} の暗号化鍵を確認するには、別の方法で相手とフィンガープリントを照合してください。照合せずに続けることもできます。Aster Mail は、この更新より前からの連絡先について 1 回確認することがあります。",
    key_trust_unconfirmed_title: "暗号化鍵が未確認です",
    key_trust_unconfirmed_message:
      "このデバイスでは {{recipients}} の暗号化鍵がまだ確認されていません。続ける前に、別の方法で相手とフィンガープリントを照合してください。",
    key_trust_unconfirmed_detail:
      "{{email}} の現在のフィンガープリント: {{current}}。",
    key_trust_undated_detail:
      "{{email}} の新しい鍵の署名日は確認できませんが、以前に保存した鍵には署名日がありました。",
    key_trust_account_only_detail:
      "{{email}} から受信したメールでは Aster の暗号化が使われていましたが、現在公開されているのはアカウントキーのみです。",
    key_trust_unsigned_detail:
      "この新しい鍵は、{{email}} について保存したアカウントキーで確認できませんでした。連絡先がアカウントをリセットした場合や、アカウントキーを更新した場合にも起こりますが、別の人が鍵を公開した可能性もあります。信頼する前に、別の方法で {{email}} に連絡し、鍵を比較してください。この鍵を信頼すると、以前に行った安全番号の確認は無効になります。",
    key_trust_unconfirmed_confirm: "鍵を信頼する",
    post_quantum_downgrade_title:
      "想定される耐量子鍵がない状態で送信しますか。",
    post_quantum_downgrade_message:
      "{{recipients}} は耐量子鍵を公開していますが、このメッセージ用に Aster が確認できる耐量子鍵は見つかりませんでした。サーバーの問題のほか、鍵の取得が改ざんされた可能性もあります。耐量子保護を維持するには、キャンセルして後でもう一度お試しください。",
    post_quantum_unverified_message:
      "Aster が {{recipients}} の耐量子鍵を確認できなかったため、このメールは標準のエンドツーエンド暗号化しか使えません。しばらくしてからもう一度お試しいただくか、相手に Aster を開いて鍵を再公開してもらってください。",
    post_quantum_unavailable_message:
      "{{recipients}} はまだ耐量子鍵を公開していないため、このメールは標準のエンドツーエンド暗号化しか使えません。相手に Aster を開くかアプリを更新してもらうと、耐量子保護が戻ります。",
    too_many_attachments:
      "1 通のメールに添付できるのは {{count}} 個までです。残りは別のメールで送ってください。",
    more_folders_other: "他 {{count}} 件のフォルダ",
    more_labels_other: "他 {{count}} 件のラベル",
    more_aliases_other: "他 {{count}} 件のエイリアス",
    in_x_minutes_other: "{{count}}分後",
    minutes_remaining_other: "残り {{count}}分",
    hours_remaining_other: "残り {{count}}時間",
    days_remaining_other: "残り {{count}}日",
    weeks_remaining_other: "残り {{count}}週間",
    minutes_ago_long_other: "{{count}}分前",
    hours_ago_long_other: "{{count}}時間前",
    days_ago_long_other: "{{count}}日前",
    weeks_ago_long_other: "{{count}}週間前",
    months_ago_long_other: "{{count}}か月前",
    emails_marked_as_read_other: "{{count}}件のメールを既読にしました",
    emails_archived_other: "{{count}}件のメールをアーカイブしました",
    emails_moved_to_trash_other: "{{count}}件のメールをゴミ箱に移動しました",
    emails_starred_other: "{{count}}件のメールにスターを付けました",
    emails_unstarred_other: "{{count}}件のメールのスターを外しました",
    emails_permanently_deleted_other: "{{count}}件のメールを完全に削除しました",
    emails_snoozed_until_other:
      "{{count}}件のメールを {{time}} までスヌーズしました",
    emails_added_to_folder_other:
      "{{count}}件のメールを {{folder}} に追加しました",
    emails_will_reappear_other:
      "{{count}}件のメールは {{time}} に再表示されます",
    drafts_deleted_other: "{{count}}件の下書きを完全に削除しました",
    spam_emails_moved_to_trash_other:
      "{{count}}件の迷惑メールをゴミ箱に移動しました",
    spam_emails_permanently_deleted_other:
      "{{count}}件の迷惑メールを完全に削除しました",
    newsletters_archived_other:
      "{{count}}件のニュースレターをアーカイブしました",
    conversations_marked_as_spam_bulk_other:
      "{{count}}件の会話を迷惑メールとして報告しました",
    conversations_restored_bulk_other: "{{count}}件の会話を復元しました",
    conversations_snoozed_bulk_other: "{{count}}件の会話をスヌーズしました",
    conversations_marked_as_read_bulk_other:
      "{{count}}件の会話を既読にしました",
    conversations_marked_as_unread_bulk_other:
      "{{count}}件の会話を未読にしました",
    conversations_starred_bulk_other: "{{count}}件の会話にスターを付けました",
    conversations_unstarred_bulk_other: "{{count}}件の会話のスターを外しました",
    conversations_moved_to_inbox_bulk_other:
      "{{count}}件の会話を受信トレイに移動しました",
    conversations_marked_as_not_spam_bulk_other:
      "{{count}}件の会話を迷惑メールではないとして報告しました",
    conversations_removed_from_folder_other:
      "{{count}}件の会話を {{folder}} から削除しました",
    conversations_moved_to_folder_other:
      "{{count}}件の会話を {{folder}} に移動しました",
    conversations_removed_label_other:
      "{{count}}件の会話からラベル {{label}} を削除しました",
    conversations_added_label_other:
      "{{count}}件の会話にラベル {{label}} を追加しました",
    contacts_deleted_other: "{{count}} 件の連絡先を削除しました",
    contacts_starred_other: "{{count}} 件の連絡先にスターを付けました",
    contacts_unstarred_other: "{{count}} 件の連絡先のスターを外しました",
    taps_to_developer_mode_other: "開発者モードまであと {{count}} 回タップ",
    delete_contacts_confirmation_other:
      "{{count}} 件の連絡先を削除しますか。この操作は取り消せません。",
    sender_count_other: "{{count}} 人の送信者",
    email_count_other: "{{count}} 件のメール",
    file_count_other: "{{count}} 個のファイル",
    emails_from_senders_archived_other:
      "{{senders}} からの {{count}} 件のメールをアーカイブしました",
    emails_from_senders_deleted_other:
      "{{senders}} からの {{count}} 件のメールを削除しました",
    app_lock_attempts_remaining_other: "残り {{count}} 回",
    sender_count: "{{count}} 人の送信者",
    email_count: "{{count}} 件のメール",
    file_count: "{{count}} 個のファイル",
    images_count_other: "{{count}} 件の画像",
    contact_count: "{{count}} 件の連絡先",
    tray_show: "Aster Mail を表示",
    tray_quit: "終了",
    tray_troubleshooting: "表示の問題 (ウインドウが白または黒のとき)",
    tray_compat_on: "互換モードを使って再起動 (設定は保持されます)",
    tray_compat_off: "ハードウェアアクセラレーションを使って再起動 (既定)",
    tray_display_reset: "表示キャッシュを消去して再起動",
    push_new_message: "新着メッセージがあります",
    new_reaction_body: "新しいリアクションがあります",
    too_many_recipients_in_field:
      "宛先、Cc、Bcc の各欄には最大 {{max}} 件のアドレスを入力できます。このメールを送信するには、一部のアドレスを 2 通目のメールに移してください。",
    too_many_recipients_in_message:
      "1 通のメールには、宛先、Cc、Bcc を合わせて最大 {{max}} 件のアドレスを入力できます。宛先を分けて複数のメールにしてください。",
    credit_balance_changed:
      "お支払い画面を開いている間にクレジット残高が変わりました。お支払いを閉じてやり直すと、現在の残高を適用できます。",
    add_new_group: "新しいグループ",
    checking_for_keys: "鍵を確認しています",
    compose_to_selection: "選択した連絡先に作成",
    contact_encryption_info:
      "連絡先が検証済みの公開鍵を公開している場合、Aster はその連絡先へのメールを自動で暗号化します。",
    contacts_merged: "連絡先を統合しました",
    delete_group_confirmation:
      "「{{name}}」を削除すると、グループだけが削除されます。連絡先はアドレス帳に残ります。",
    discard_new_contact_message:
      "作成中の連絡先はまだ保存されていません。ここで別の連絡先を開くと失われます。",
    duplicates_found: "重複した連絡先が見つかりました",
    email_group: "グループにメールを送信",
    export_selection_csv: "CSV として書き出す",
    export_selection: "選択項目を書き出す",
    failed_to_remove_from_group: "連絡先をグループから削除できませんでした。",
    group_empty_hint:
      "このグループに追加するには、「連絡先」タブで連絡先を選び、「グループに追加」を使います。",
    group_modal_description:
      "複数の連絡先にまとめてメールを送るためのグループを作成します。",
    import_add_to_group: "読み込んだ連絡先をグループに追加",
    import_clear_all: "すべて解除",
    import_search_placeholder: "読み込む連絡先を検索",
    import_selected_count: "{{total}} 件中 {{selected}} 件を選択中",
    merge: "統合",
    merge_contacts_hint:
      "残す情報を選びます。ほかの連絡先はゴミ箱に移動します。",
    merge_keeps_this: "この情報を保持",
    merged_contact_preview: "統合後の連絡先",
    no_contact_changes: "変更はまだありません",
    no_contact_details:
      "この連絡先にはまだ情報がありません。「編集」で追加できます。",
    no_groups_yet: "グループはまだありません",
    no_published_key: "公開されている鍵はありません",
    open_contacts: "連絡先を開く",
    remove_from_group: "グループから削除",
    removed_from_group: "グループから削除しました",
    review_duplicates: "重複した連絡先を確認",
    review: "確認",
    add_to_favorites: "お気に入りに追加",
    remove_from_favorites: "お気に入りから削除",
    duplicates_found_hint:
      "統合すると、1 人につき 1 件の連絡先にまとまります。",
    share_contact_via_email: "新規メールに添付",
    share_contact_device: "他のアプリで共有",
    biometry_fingerprint: "指紋認証",
    biometry_face_recognition: "顔認証",
    biometry_iris: "虹彩認証",
    biometry_generic: "生体認証",
    share_via: "共有方法",
    zip_archive: "ZIP アーカイブ",
  },
  settings: {
    referral_load_failed: "招待の詳細を読み込めませんでした。",
    sandbox_off_by_setting_notice:
      "環境変数によって無効にされているため、このウインドウはサンドボックスなしで動作しています。",
    sandbox_off_notice:
      "このウインドウはサンドボックスなしで動作しています。サンドボックスを有効にするには、bubblewrap をインストールしてから Aster Mail を再起動してください。",
    bill_thanks_title: "Aster をご支援いただきありがとうございます",
    bill_thanks_body:
      "皆さまのご支援により、小さなチームが Aster を作り続けることができます。",
    bill_thanks_free_title: "Aster をご利用いただきありがとうございます",
    bill_thanks_free_body:
      "小さなチームが Aster を丁寧に作っています。ストレージ、エイリアス、カスタムドメインがもっと必要になったら、いつでもアップグレードできます。",
    bill_attachments: "添付ファイル",
    bill_dedicated_support: "専任サポート",
    bill_early_access: "新機能への早期アクセス",
    bill_encrypted_export: "暗号化エクスポート",
    bill_external_accounts: "外部アカウント",
    bill_key_rotation: "鍵のローテーション",
    bill_members: "メンバー",
    bill_priority_support: "優先サポート",
    bill_protected_folders: "保護されたフォルダ",
    bill_receipt_tracking: "領収書の追跡",
    bill_shared_aliases: "共有エイリアス",
    bill_shared_storage: "共有ストレージ",
    bill_tracker_protection: "トラッカー保護",
    bill_action_required: "対応が必要です",
    bill_add_funds: "残高を追加",
    bill_add_funds_body:
      "カードに請求される前に、クレジットで更新料と追加オプションを支払います。",
    bill_add_more_storage: "ストレージを追加",
    bill_aliases: "エイリアス",
    bill_all_good: "問題ありません",
    bill_almost_at_limit: "上限間近",
    bill_almost_full: "ほぼ満杯",
    bill_billed_monthly: "毎月請求されます。いつでも解約できます。",
    bill_billed_yearly: "{{total}} を年に一度請求",
    bill_bonus: "+{{amount}} ボーナス",
    bill_buy: "購入",
    bill_cancels_on: "{{date}} に終了",
    bill_compare_plans: "プランを比較",
    bill_credits: "クレジット",
    bill_current_plan: "現在のプラン",
    bill_custom_domains: "カスタムドメイン",
    bill_family: "ファミリー",
    bill_history: "請求履歴",
    bill_individual: "個人",
    bill_limit_reached: "上限に達しました",
    bill_manage_plan: "プランを管理",
    bill_of: "{{used}} / {{limit}}",
    bill_paid_until_crypto: "{{date}} まで支払い済み",
    bill_pay_monthly: "月払い",
    bill_pay_with_card: "カードで支払う",
    bill_pay_with_crypto: "暗号資産で支払う",
    bill_pay_yearly: "年払い",
    bill_payment: "支払い方法",
    bill_payment_subtitle: "カードと請求先情報",
    bill_plans: "プラン",
    bill_recent_transactions: "最近の取引",
    bill_recommended: "おすすめ",
    bill_renew_with_crypto: "暗号資産で更新",
    bill_renews_on: "{{date}} に更新",
    bill_save_percent: "{{percent}}% お得",
    bill_status_active: "有効",
    bill_status_canceled: "解約済み",
    bill_status_ends: "{{date}} に終了",
    bill_status_payment_needed: "支払いが必要です",
    bill_top_up: "チャージ",
    bill_top_ups_unavailable: "現在チャージはご利用いただけません。",
    bill_up_to: "最大 {{count}}",
    bill_update_payment: "更新",
    bill_upgrade: "アップグレード",
    bill_use_credits_renewals: "更新にクレジットを使う",
    bill_use_credits_renewals_body:
      "カードに請求される前に残高が適用されます。",
    alias_sent_mail_label: "送信済みメール",
    alias_sent_mail_desc: "このアドレスから送信したメールを確認できます。",
    account_pause_tooltip: "同期を一時停止",
    account_paused_tooltip: "このアカウントの同期は一時停止しています。",
    account_resume_tooltip: "同期を再開",
    alias_export_summary_one: "{{files}} に {{count}} 件のエントリ。",
    allowed_senders_count_one: "{{count}} 件の許可済み送信者",
    app_lock_attempts_remaining_one: "残り {{count}} 回",
    app_password_required: "アプリパスワードが必要です",
    blocked_senders_count_one: "{{count}} 件のブロック済み送信者",
    category_newsletters: "ニュースレター",
    deleted_emails_count_one: "{{count}} 件のメールを削除しました",
    edit_account_tooltip: "アカウントを編集",
    email_count_one: "{{count}} 件のメール",
    export_complete_errors_one:
      "{{count}} 件のメッセージをエクスポートできませんでした。",
    export_complete_skipped_attachments_one:
      "{{count}} 件の添付ファイルを復号できなかったため、このアーカイブには含まれていません。",
    export_complete_changed_attachments_one:
      "{{count}} 件の添付ファイルがメッセージと一緒に送信されたファイルと一致しませんが、このアーカイブには含まれています。",
    export_complete_skipped_undecryptable_one:
      "{{count}} 件のメッセージを復号できなかったため、このアーカイブには含まれていません。",
    external_account_count_one: "{{count}} 件の外部アカウント",
    fam_consent_body_one:
      "この変更はファミリープラン全体が対象です。Aster が {{count}} 人のメンバーに同意リクエストを送信します。全員が同意した後に変更が適用されます。",
    fam_org_2fa_banner_one:
      "{{count}} 人のメンバーが二要素認証を有効にしていません",
    fam_org_activity_events_one: "{{count}} 件のイベント",
    fam_org_members_count_one:
      "{{max}} 席中 {{used}} 席を使用中 · 空き {{count}} 席",
    fam_org_sec_session_count_one: "{{count}} 件のアクティブなセッション",
    fam_org_stat_seats_available_one: "{{count}} 席の空き",
    family_activity_events_one: "{{count}} 件のイベント",
    family_security_warning_2fa_one:
      "{{count}} 人のメンバーが二要素認証を有効にしていません",
    forwarding_rules_count_one: "{{count}} 件の転送ルール",
    gmail_sync_continue: "続ける",
    gmail_sync_open_google: "アカウント設定を開く",
    gmail_sync_step_1: "2 段階認証が無効な場合は、アカウントで有効にします。",
    gmail_sync_step_3:
      "メールの設定で、「すべてのメール」「送信済みメール」と各ラベルの「IMAP で表示」を選択し、フォルダ サイズの制限を「制限しない」に設定します。",
    gmail_sync_step_4:
      "メールアドレスを入力し、アプリパスワードを Aster に貼り付けます。",
    gmail_wizard_connect: "メールボックスを接続",
    gmail_wizard_password_label: "アプリパスワード",
    gmail_wizard_progress: "ステップ {{current}}/{{total}}",
    gmail_wizard_reveal_password: "アプリパスワードを表示",
    gmail_wizard_step_1_action: "2 段階認証を開く",
    gmail_wizard_step_1_title: "2 段階認証を有効にする",
    gmail_wizard_step_3_title: "すべてのメールを利用可能にする",
    gmail_wizard_step_4_title: "メールアドレスを入力する",
    not_synced_tooltip: "このアカウントはまだ同期していません。",
    plan_domains_count_one: "{{count}} 件のドメイン",
    purge_confirm_message_one:
      "{{email}} からインポートした {{count}} 件のメールを完全に削除します。この操作は取り消せません。",
    remove_account_tooltip: "アカウントを削除",
    show_reply_buttons: "返信ボタンを表示",
    show_reply_buttons_description:
      "各メッセージの下に「返信」と「転送」ボタンを表示します。メッセージメニューやキーボードショートカットからも返信できます。",
    show_inbox_footer: "メール一覧のフッターを表示",
    show_inbox_footer_description:
      "メール一覧の下にストレージ使用量、法的リンク、最近のデバイスのアクティビティを表示します。",
    show_side_panel: "サイドパネルを表示",
    sign_out_everywhere_success_one:
      "他の {{count}} 件のセッションからサインアウトしました",
    sync_now_tooltip: "今すぐ同期",
    vacation_n_replies_sent_one: "{{count}} 件の返信を送信しました",
    purge_locked_folder_on_delete: "保護フォルダの中身を完全に削除",
    purge_locked_folder_on_delete_description:
      "パスワード保護されたフォルダを削除するとき、中のメールの完全削除をあらかじめ選択します",
    settings_view_mode: "設定の表示",
    settings_view_mode_description: "設定を全画面またはポップアップで開く",
    quick_settings: "設定",
    see_all_settings: "すべての設定を表示",
    quick_inbox_list: "受信トレイの一覧",
    quick_layout: "レイアウト",
    quick_pane_hidden: "非表示",
    quick_more_appearance: "その他のテーマ",
    quick_preview_text: "プレビューテキスト",
    quick_sender_pictures: "送信者の画像",
    quick_inbox_categories: "受信トレイのカテゴリ",
    quick_manage_categories: "カテゴリを管理",
    quick_categories_turned_on: "受信トレイのカテゴリをオンにしました",
    quick_categories_turned_off: "受信トレイのカテゴリをオフにしました",
    sender_pictures: "送信者の画像",
    date_headers: "グループの見出し",
    date_headers_description:
      "メールを「今日」「先週」などの見出しで、差出人順に並べたときは差出人ごとにまとめます。見出しからグループを折りたためます。",
    sender_pictures_description:
      "受信トレイの各メッセージの横に送信者の写真またはイニシャルを表示します。",
    sender_logos: "企業のロゴ",
    sender_logos_description:
      "メールを送ってくる企業のロゴを表示します。Aster Mail は送信者のドメインを使い、自社サーバー経由で各ロゴを取得します。",
    fam_welcome_step1_title: "ファミリープランへようこそ",
    fam_welcome_step1_desc:
      "家族一人ひとりが、あなたのものとは別の、プライベートで暗号化された受信トレイを持てます。",
    fam_welcome_step1_point1:
      "各メンバーが自分専用の @{{domain}} アドレスを取得",
    fam_welcome_step1_point2:
      "メンバー同士のメールは見えません",
    fam_welcome_step1_point3: "Aster アカウント間の耐量子暗号化",
    fam_welcome_step2_title: "1つのストレージプールを自由に管理",
    fam_welcome_step2_desc:
      "プランには共有ストレージプールが含まれます。各メンバーへの割り当てを決めて、いつでも調整できます。",
    fam_welcome_step2_point1: "招待時に各メンバーへストレージを割り当て",
    fam_welcome_step2_point2: "スライダーでメンバー間のストレージを移動",
    fam_welcome_step2_point3: "メンバーに見えるのは自分の使用量だけ",
    fam_welcome_step3_title: "家族全員のセキュリティ",
    fam_welcome_step3_desc:
      "全メンバーに適用されるポリシーを設定できます。2FA の強制、セッションの制限、アクセスの管理が可能です。",
    fam_welcome_step3_point1: "全メンバーに2要素認証を必須化",
    fam_welcome_step3_point2:
      "セッションタイムアウトとデバイス数の上限を一括設定",
    fam_welcome_step3_point3:
      "アクティビティログとコンプライアンスを一目で確認",
    fam_welcome_summary: "{{count}}人のメンバー · {{storage}}",
    fam_welcome_setup: "ファミリーを設定",
    fam_welcome_step_aria: "ステップ{{number}}: {{title}}",
    account_recovery_title: "アカウントの復旧",
    account_recovery_desc:
      "パスワードを忘れた場合にアカウントへ戻り、暗号化されたデータのロックを解除するための手段です。",
    recovery_status_protected: "完全復元が保護されています",
    recovery_status_protected_desc:
      "データ復旧の手段が設定されています。パスワードを忘れても、暗号化されたメールが失われることはありません。",
    recovery_status_at_risk: "リスクあり：オフラインの復旧手段がありません",
    recovery_status_at_risk_desc:
      "リカバリーコードがない状態でパスワードを忘れると、暗号化されたメールは永久にロックされます。",
    recovery_codes_row: "リカバリーコード",
    recovery_codes_row_desc:
      "アカウントと暗号化されたデータをすべて復元する一回限りのコードです。",
    recovery_codes_generate: "コードを取得",
    recovery_codes_regenerate: "新しいコードを取得",
    recovery_codes_regenerate_warning:
      "新しいコードを取得すると、現在のコードは使えなくなります。",
    recovery_codes_show: "コードを表示",
    recovery_codes_get_new_title: "新しいリカバリーコードを取得しますか？",
    recovery_codes_confirm_title: "本人確認",
    recovery_codes_confirm_desc:
      "リカバリーコードを表示するにはパスワードを入力してください。",
    recovery_codes_title: "リカバリーコード",
    recovery_codes_status:
      "{{date}} に作成。{{total}} 個中 {{remaining}} 個が残っています。",
    recovery_codes_short_notice:
      "お使いのリカバリーコードは、以前の短い形式です。引き続き使用できます。保護を強化するには、都合のよいときに新しいコードを取得してください。",
    recovery_codes_mismatch_notice:
      "保存されているリカバリーコードがこのアカウントと一致しないため、リカバリー用バックアップを更新できません。解決するには、新しいコードを取得してください。取得するまで何も変更されません。",
    recovery_codes_unconfirmed_notice:
      "新しい復旧コードは確認されていないため、保存したコピーは使わないでください。新しいコードを取得し、パスワードを入力して完了してください。",
    recovery_codes_low:
      "リカバリーコードが残りわずかです。ロックアウトされないよう新しいコードを取得してください。",
    recovery_codes_used: "使用済み",
    recovery_codes_unavailable:
      "このデバイスにはコードが保存されていません。表示するには新しいコードを取得してください。",
    recovery_method_active: "有効",
    recovery_method_not_set: "未設定",
    recovery_codes_saved_confirm:
      "閉じる前に新しいコードを保存してください。表示されるのは一度だけです。",
    recovery_codes_saved_checkbox:
      "リカバリーコードを安全な場所に保存しました。",
    recovery_codes_backup_ahead:
      "このデバイスにはサーバーより新しいリカバリーバックアップがあるため、リカバリーコードを保存できませんでした。サポートにお問い合わせください。",
    recovery_codes_archived_pending:
      "保存中にアカウントの古いキーが変更されたため、リカバリーコードを保存できませんでした。もう一度お試しください。",
    recovery_codes_archived_rate_limited:
      "リカバリーコードの試行回数が上限に達しました。30分待ってから、もう一度お試しください。",
    recovery_codes_archived_kept:
      "現在のリカバリーコードでは、アカウントの一部の古いキーを開けません。古いメールへのアクセスを維持するには、以前に保存したコードでそれらのキーを復元してから、新しいコードを作成してください。",
    recovery_codes_save_failed:
      "リカバリーコードをサーバーに保存できませんでした。もう一度お試しください。",
    recovery_codes_required_save_desc:
      "新しいコードは安全な場所に保存してください。次の手順でパスワードを確認するまで、このコードは使えません。それまでは現在のコードを引き続き使えます。",
    recovery_codes_required_verify_desc:
      "新しいコードの使用を開始するには、パスワードを入力してください。その後、以前のコードは使えなくなります。",
    recovery_codes_required_action: "コードを置き換える",
    recovery_codes_required_done: "新しいリカバリーコードが有効になりました。",
    recovery_codes_already_replaced:
      "リカバリーコードは別のデバイスですでに置き換えられています。",
    legacy_phrase_row: "リカバリーフレーズ（旧方式）",
    legacy_phrase_row_desc:
      "既存のリカバリーフレーズは引き続き有効です。今後はリカバリーコードを使用します。",
    recovery_email_row_moved_hint:
      "リカバリーメールの設定は「セキュリティ > アカウントの復旧」に移動しました",
    phrase_wrap_save_failed:
      "リカバリーフレーズをサーバーに保存できませんでした。もう一度お試しください。",
    smtp_tokens: "SMTP、IMAP、POP3、JMAP",
    smtp_tokens_description:
      "お好きなメールクライアントやアプリを接続できます。IMAP、POP3、SMTP、JMAP をすべて使うには上の Aster Bridge アプリを使用してください（メールはお使いのデバイス上で復号されます）。認証済みのカスタムドメインアドレスから送信するだけのアプリやスクリプトには、下で送信専用の SMTP 認証情報を作成できます。",
    smtp_tokens_popover_description:
      "SMTP トークンは、認証済みのカスタムドメインアドレスの 1 つに紐づいた送信専用のパスワードです。自動化されたシステムやスクリプト、サードパーティのサービスから標準の SMTP でメールを送信する際に使用します。",
    smtp_tokens_empty: "SMTP トークンはまだありません。",
    smtp_tokens_upgrade_title: "ご自身のアプリから送信する",
    smtp_tokens_upgrade_description:
      "認証済みのカスタムドメイン向けに、送信専用の SMTP 認証情報を生成します。Star 以上でご利用いただけます。",
    smtp_tokens_upgrade_cta: "Star にアップグレード",
    smtp_tokens_no_domain_title:
      "まず認証済みのカスタムドメインを追加してください",
    smtp_tokens_no_domain_description:
      "SMTP トークンは、認証済みのカスタムドメインアドレスにのみ紐づけられます。カスタムドメインを追加して認証すると、ご利用を開始できます。",
    smtp_tokens_add_domain_cta: "カスタムドメインを追加",
    smtp_token_generate: "トークンを生成",
    smtp_token_create_title: "SMTP トークンを生成",
    smtp_token_create_description:
      "このトークンに名前を付け、メールの送信元として使用する認証済みのアドレスを選択してください。",
    smtp_token_name_label: "名前",
    smtp_token_name_placeholder: "例：ニュースレター送信用",
    smtp_token_address_label: "送信元",
    smtp_token_address_hint:
      "このトークンで送信したメールは、このアドレスから送られたものとして表示されます。",
    smtp_token_create_failed:
      "トークンを作成できませんでした。もう一度お試しください。",
    smtp_token_error_forbidden:
      "このアドレスのトークンを作成できませんでした。プランに SMTP トークンが含まれていること、トークンの上限に達していないこと、アドレスが有効でドメインが確認済みであることを確認してください。",
    smtp_token_error_plan_required:
      "SMTP トークンには有料プランが必要です。トークンを作成するには、プランをアップグレードしてください。",
    smtp_token_error_limit_reached:
      "トークンの上限に達しました。別のトークンを作成するには、使用していないトークンを取り消してください。",
    smtp_token_error_unavailable:
      "このアカウントでは SMTP トークンを利用できません。サポートが必要な場合は、サポートにお問い合わせください。",
    smtp_token_error_address_disabled:
      "このアドレスは無効になっています。トークンを作成するには、先にアドレスを有効にしてください。",
    smtp_token_error_address_unverified:
      "このアドレスは SMTP トークンに使用できません。有効で確認済みのカスタムドメインのアドレスであることを確認してください。",
    smtp_token_error_conflict:
      "このアドレスにはすでに有効なトークンが存在します。新しいトークンを生成するには、まず既存のトークンを取り消してください。",
    smtp_token_ready_title: "トークンを作成しました",
    smtp_token_ready_description:
      "今すぐ、これらの設定をメールクライアントまたはアプリにコピーしてください。パスワードは一度しか表示されず、後から再度取得することはできません。",
    smtp_token_host: "ホスト",
    smtp_token_port: "ポート",
    smtp_token_security: "セキュリティ",
    smtp_token_username: "ユーザー名",
    smtp_token_password: "パスワード",
    smtp_token_copy_all: "すべてコピー",
    smtp_token_last_used: "最終使用",
    smtp_token_never_used: "なし",
    smtp_token_details_title: "設定の詳細",
    smtp_token_details_description:
      "この設定を使って、メールクライアントやアプリを接続します。",
    smtp_token_password_hidden: "非表示",
    smtp_token_password_hidden_note:
      "パスワードはトークンの生成時に一度だけ表示され、再表示はできません。パスワードが手元にない場合は、このトークンを取り消して新しいトークンを生成してください。",
    smtp_token_rename_title: "トークンの名前を変更",
    smtp_token_rename_description:
      "名前を変更しても、パスワードやアプリ側の設定は変わりません。",
    smtp_token_renamed_toast: "トークンの名前を変更しました",
    smtp_token_rename_failed:
      "トークンの名前を変更できませんでした。もう一度お試しください。",
    smtp_token_rename_unavailable:
      "名前の変更はまだ利用できません。しばらくしてからもう一度お試しください。",
    smtp_token_rename_invalid: "64文字以内の名前を入力してください。",
    smtp_token_revoke_title: "トークンを取り消しますか？",
    smtp_token_revoke_message:
      "これにより {{ name }} が完全に取り消されます。このトークンを使用しているアプリは、以後メールを送信できなくなります。",
    smtp_token_revoked_toast: "SMTP トークンを取り消しました",
    smtp_token_revoke_failed_toast:
      "SMTP トークンを取り消せませんでした。もう一度お試しください。",
    smtp_token_not_e2e_title:
      "SMTP トークンで送信したメッセージはエンドツーエンドで暗号化されません",
    smtp_token_not_e2e_body:
      "SMTP トークンを通じて送信したメールは、転送中は TLS によって保護され、当社のサーバー上ではゼロアクセス暗号化で保管されますが、エンドツーエンドで暗号化されるわけではありません。Aster は、Aster アプリの外部から発信されたメールにエンドツーエンド暗号化を適用することはできません。SMTP トークンは、エンドツーエンド暗号化が不要な自動メールやトランザクションメールにのみご利用ください。",
    fam_org_sec_member_notice:
      "これらのセキュリティルールはプランオーナーによって設定され、あなたのアカウントに適用されます。",
    fam_org_sec_saved: "セキュリティ設定が更新されました",
    fam_org_sec_unsaved: "未保存の変更があります",
    fam_org_sec_discard: "破棄",
    fam_org_sec_apply: "変更を適用",
    fam_org_sec_confirm_title: "セキュリティ設定を適用しますか？",
    fam_org_sec_confirm_desc:
      "これらの変更はすぐにすべてのメンバーに適用されます。",
    fam_org_sec_confirm_on: "オン",
    fam_org_sec_confirm_off: "オフ",
    fam_org_sec_confirm_cancel: "キャンセル",
    fam_org_sec_confirm_apply: "適用",
    fam_org_event_group_member_added: "グループメンバーを追加",
    fam_org_event_group_member_removed: "グループメンバーを削除",
    fam_org_captcha_required: "招待を送信するには認証を完了してください。",
    fam_org_left_title: "ファミリープランから退出しました",
    fam_org_left_desc:
      "アカウントは引き続き有効です。新しい招待でいつでも再参加できます。",
    fam_org_invite_summary:
      "このメンバーには {{member}} が割り当てられます。{{pool}} のファミリープールのうち {{free}} が他のメンバー用に残ります。",
    fam_org_invite_summary_over:
      "{{member}} はファミリープールの容量を超えています。利用可能なのは {{avail}} のみです。より小さい値を選んでください。",
    fam_org_action_failed: "問題が発生しました。もう一度お試しください。",
    fam_org_invite_exists: "このメールアドレス宛ての招待はすでに保留中です。",
    plan_desc_ghost_aliases: "身元を隠すランダムなアドレスから送信できます",
    plan_desc_advanced_aliases:
      "アバター、送信者の固定、エイリアスごとのルール",
    plan_desc_catch_all: "独自ドメインのどのアドレス宛のメールも受け取れます",
    plan_desc_apps: "Aster Bridge で好きなメールアプリを接続できます",
    plan_desc_vanguard: "フィッシングとトラッカーへの追加の防御",
    plan_desc_smart_folders: "ルールに従って自動的に振り分けられるフォルダ",
    plan_desc_folder_lock: "プライベートなフォルダを別のパスワードで保護",
    plan_desc_external_accounts: "ほかのメールボックスを Aster 内で読めます",
    plan_desc_alias_directory:
      "メールの到着に合わせて新しいエイリアスを自動作成",
    plan_desc_multi_accounts:
      "複数のアカウントに同時にサインインしたままにできます",
    plan_desc_instant_alias_delete: "30 日待たずにエイリアスを削除できます",
    plan_desc_encrypted_exports: "メールを暗号化アーカイブとしてダウンロード",
    plan_desc_support_dedicated: "アカウントを把握した担当者とのライブチャット",
    plan_desc_early_access: "新機能をいち早く試せます",
    plan_feat_storage_50: "50 GB の暗号化ストレージ",
    plan_feat_storage_500: "500 GB の暗号化ストレージ",
    plan_feat_storage_5tb: "5 TB の暗号化ストレージ",
    plan_feat_aliases_15: "15 個 のメールエイリアス",
    plan_feat_aliases_unlimited: "無制限 のメールエイリアス",
    plan_feat_domains_5: "5 個 のカスタムドメイン",
    plan_feat_domains_30: "30 個 のカスタムドメイン",
    plan_feat_domains_unlimited: "無制限 のカスタムドメイン",
    plan_feat_attachments_50: "50 MB の添付ファイル",
    plan_feat_attachments_100: "100 MB の添付ファイル",
    plan_feat_attachments_250: "250 MB の添付ファイル",
    plan_feat_mail_rules_unlimited: "無制限 のメールルール",
    plan_feat_e2ee: "エンドツーエンド暗号化",
    plan_feat_zero_knowledge: "ゼロアクセスアーキテクチャ",
    plan_feat_tracker: "トラッカーと外部画像のブロック",
    plan_feat_advanced_aliases: "高度なエイリアス",
    plan_feat_catch_all: "キャッチオールメールアドレス",
    plan_feat_auto_forward: "自動転送と不在返信",
    plan_feat_priority_support: "優先サポート",
    plan_feat_imap_smtp: "お好みのメールソフトを使う (Aster Bridge 経由)",
    plan_feat_folder_lock: "フォルダロック",
    plan_feat_smart_folders: "スマートフォルダ",
    plan_feat_vanguard: "Aster Vanguard",
    plan_feat_read_receipts: "開封確認",
    fam_org_invite_pool_title: "ファミリーストレージプール",
    fam_org_invite_alloc: "割り当て済み",
    fam_org_invite_this_member: "このメンバー",
    fam_org_invite_available: "利用可能",
    fam_org_invite_over: "プール上限を超過",
    app_lock_attempts_remaining: "残り {{count}} 回",
    app_lock_choose_mode: "ロックの種類を選択",
    app_lock_mode_numeric: "数字PIN",
    app_lock_mode_numeric_desc: "数字のコードを使用します",
    app_lock_mode_text: "テキストパスフレーズ",
    app_lock_mode_text_desc: "カスタムパスフレーズを使用します",
    app_lock_set_passphrase: "パスフレーズを設定",
    app_lock_confirm_passphrase: "パスフレーズを確認",
    app_lock_text_placeholder: "パスフレーズを入力",
    app_lock_passphrase_mismatch:
      "パスフレーズが一致しません。もう一度お試しください。",
    app_lock_passphrase_too_short: "パスフレーズは4文字以上で入力してください",
    duress_pin: "緊急用 PIN",
    duress_pin_description:
      "入力するとロック解除ではなく端末内のデータを消去する非表示の PIN",
    duress_pin_setup: "設定",
    duress_pin_change: "緊急用 PIN を変更",
    duress_pin_remove: "削除",
    duress_pin_verify_identity: "本人確認",
    duress_pin_verify_identity_desc:
      "緊急用 PIN を設定するには、アカウントのパスワードを入力してください。",
    duress_pin_verify_identity_totp_desc:
      "アカウントのパスワードと 2 要素認証コードを入力してください。",
    duress_pin_password_label: "アカウントのパスワード",
    duress_pin_totp_label: "2 要素認証コード",
    duress_pin_set: "緊急用 PIN を設定",
    duress_pin_confirm: "緊急用 PIN を確認",
    duress_pin_enabled_toast: "緊急用 PIN を設定しました",
    duress_pin_disabled_toast: "緊急用 PIN を削除しました",
    duress_pin_cleared_length_change:
      "ロック形式が変わったため、緊急用 PIN を削除しました。再度設定してください。",
    duress_pin_changed_toast: "緊急用 PIN を更新しました",
    duress_pin_matches_regular: "緊急用 PIN は通常の PIN と同じにできません",
    duress_pin_enter_to_remove:
      "緊急用 PIN を削除するには、その PIN を入力してください",
    duress_pin_invalid_credentials:
      "パスワードまたは認証コードが正しくありません",
    duress_pin_how_it_works: "緊急用 PIN の仕組み",
    duress_pin_how_it_works_body:
      "ロック画面でこの PIN を入力すると、Aster Mail はこの端末に保存されたデータをすぐに消去し、サインアウトします。アカウントは削除されません。暗号化されたメールとデータは Aster のサーバーに残り、サインインし直せば元に戻ります。",
    duress_pin_confirm_setup: "緊急用 PIN を設定",
    inbox_categories: "受信トレイのカテゴリ",
    inbox_categories_short: "受信トレイをタブに分類します",
    inbox_categories_description:
      "受信トレイをセール、ソーシャル、通知などのタブに分類します。分類はお使いのデバイス上で非公開に行われ、カテゴリがサーバーに送信されることはありません。",
    categories_title: "カテゴリ",
    categories_description:
      "受信トレイに表示するカテゴリタブを選択し、独自のカテゴリを作成できます。分類はすべてお使いのデバイス上でローカルに行われます。",
    category_forums: "ディスカッション",
    category_finance: "金融",
    category_travel: "旅行",
    category_shopping: "ショッピング",
    category_info_primary:
      "他のカテゴリに一致しないすべてのメール。常に有効です。",
    category_info_promotions: "マーケティングメール、特典、セール情報。",
    category_info_social: "ソーシャルネットワークやコミュニティからの通知。",
    category_info_updates: "領収書、確認メール、サービス通知。",
    category_info_forums:
      "メーリングリスト、フォーラム、ディスカッショングループからのメッセージ。",
    category_info_finance: "銀行や金融サービスからの明細書、請求書、通知。",
    category_info_travel:
      "航空会社、ホテル、配車サービスからの予約、旅程、確認メール。",
    category_info_shopping: "注文確認、配送状況の更新、配達通知。",
    category_info_custom: "このカテゴリのカスタムルールに一致するメール。",
    muted_categories: "ミュート中のカテゴリ",
    muted_categories_description:
      "カテゴリをオンにすると、その通知をミュートします。ミュートしたカテゴリもメールを受信し、受信トレイに表示されます。",
    muted_categories_empty:
      "ミュートするカテゴリを選ぶには、受信トレイのカテゴリをオンにします。",
    learn_from_moves: "移動から学習",
    learn_from_moves_description:
      "メールをカテゴリに移動したときに、その送信者からの今後のメールも同じカテゴリに振り分けるかどうかを選べます。選択内容は暗号化されたままで、Aster と共有されることはありません。",
    forget_learned_senders: "学習した送信者を消去（{{count}}）",
    forget_learned_senders_one: "学習した送信者を消去（{{count}}）",
    forget_learned_senders_title: "学習した送信者を消去しますか？",
    forget_learned_senders_description:
      "これらの送信者からのメールは再び自動で振り分けられます。自分で移動したメールはそのままです。",
    forget_learned_senders_confirm: "消去",
    custom_categories_title: "カスタムカテゴリ",
    custom_categories_tutorial:
      "自分だけのカテゴリを作りましょう。送信者のドメインや件名のキーワードでメールを振り分けます。",
    custom_category_locked_badge: "ロック中",
    add_category: "カテゴリを追加",
    no_custom_categories: "カスタムカテゴリはまだありません。",
    category_name_required: "このカテゴリの名前を入力してください。",
    category_rule_required:
      "一致させるドメインまたはキーワードを少なくとも1つ追加してください。",
    template_name_required: "このテンプレートの名前を入力してください。",
    template_content_required: "このテンプレートの内容を入力してください。",
    category_domains_invalid:
      "無効なドメイン: {{list}}。example.com のような実際のドメインを使用してください。",
    category_keywords_invalid:
      "無効なキーワード: {{list}}。通常の単語のみを使用してください。",
    category_expand: "展開",
    category_collapse: "折りたたむ",
    delete_category_title: "カテゴリを削除しますか?",
    delete_category_description:
      "「{{name}}」を完全に削除します。この操作は元に戻せません。",
    custom_categories_locked: "作成したカテゴリにメールを振り分けます。",
    custom_categories_limit_reached:
      "プランのカスタムカテゴリの上限に達しました。アップグレードするとさらに追加できます。",
    edit_custom_category: "カテゴリを編集",
    new_custom_category: "新しいカテゴリ",
    category_name: "名前",
    category_name_placeholder: "例: ニュースレター",
    category_icon: "アイコン",
    category_color: "色",
    category_color_accent: "アクセント",
    category_color_blue: "ブルー",
    category_color_green: "グリーン",
    category_color_amber: "アンバー",
    category_color_violet: "バイオレット",
    category_color_teal: "ティール",
    category_color_cyan: "シアン",
    category_color_rose: "ローズ",
    category_color_pink: "ピンク",
    category_color_slate: "スレート",
    category_match_domains: "送信者ドメインを一致させる",
    category_match_domains_placeholder: "example.com, news.example.org",
    category_match_domains_help:
      "送信者ドメインをカンマ区切りで入力してください。これらのドメインからのメールはこのカテゴリに分類されます。",
    category_match_keywords: "件名のキーワードを一致させる",
    category_match_keywords_placeholder: "ニュースレター, ダイジェスト",
    category_match_keywords_help:
      "カンマ区切りの単語を入力してください。件名にいずれかが含まれる場合、そのメールはこのカテゴリに分類されます。",
    category_tutorial_text:
      "ヒント: カスタムカテゴリは、送信者のドメインまたは件名にキーワードのいずれかが含まれる場合に一致します。カスタムカテゴリは組み込みのカテゴリより先にチェックされるため、常に優先されます。",
    html_content_section_title: "HTMLコンテンツ",
    html_rendering_mode_label: "HTMLレンダリングをブロック",
    html_rendering_mode_description:
      "受信メールをプレーンテキストで表示し、トラッキング、レイアウトの偽装、視覚的なフィッシングを防ぎます",
    prefer_plain_text_label: "プレーンテキストを優先",
    prefer_plain_text_description:
      "送信者がプレーンテキスト版を含めている場合は、HTML版の代わりにそちらを開きます。プレーンテキスト版のないメールは通常どおり表示されます。",
    plain_text_compose_label: "プレーンテキストで作成",
    plain_text_compose_description:
      "新規メッセージ、返信、転送はプレーンテキストで始まります。メッセージごとにツールバーから切り替えることもできます。",
    family_plan_title: "ファミリープラン",
    family_plan_subtitle:
      "ファミリーグループのメンバーとストレージを管理します",
    family_members: "メンバー",
    family_storage_pool: "ストレージプール",
    family_storage_allocated: "{{total}}中{{used}}を割り当て済み",
    family_invite_member: "メンバーを招待",
    family_invite_link: "招待リンクをコピー",
    family_invite_by_email: "メールで招待",
    family_invite_email_placeholder: "member@example.com",
    family_invite_storage: "このメンバーのストレージ",
    family_invite_send: "招待を送信",
    family_invite_copy_link: "リンクをコピー",
    family_invite_sent: "招待を送信しました",
    family_invite_link_copied: "招待リンクをコピーしました",
    family_invite_expires: "有効期限 {{date}}",
    family_invite_pending: "保留中",
    family_invite_revoke: "取り消す",
    family_invitations_heading: "ファミリープランへの招待",
    family_invitation_message: "{{ name }}さんから{{ plan }}プランへの招待が届いています",
    family_invitation_accept: "承諾",
    family_invitation_decline: "辞退",
    family_invitation_join: "プランに参加",
    family_invitation_joined: "{{ plan }}プランに参加しました",
    family_invitation_declined: "招待を辞退しました",
    family_invitation_changed: "この招待の内容が変わりました。確認してから、もう一度お試しください。",
    family_invitation_retry: "Asterに接続できませんでした。接続を確認してから、もう一度お試しください。",
    family_invitation_gone:
      "この招待は期限切れか、取り消し済みか、使用済みです。プランのオーナーに新しい招待を送ってもらってください。",
    family_invitation_full:
      "このプランには空きがありません。{{ name }}さんに空きを作ってもらってから、もう一度お試しください。",
    family_invitation_unavailable:
      "現在、このプランには参加できません。詳しくは{{ name }}さんにお問い合わせください。",
    family_invitation_other_family:
      "すでに{{ name }}さんのファミリープランに参加しています。この招待を承諾するには、先にそのプランから退出してください。",
    family_invitation_own_family:
      "すでにご自身のファミリープランをお持ちです。この招待を承諾するには、先にプランを譲渡するか解約してください。",
    family_invitation_not_eligible:
      "共有メールボックスはファミリープランに参加できません。この招待を承諾するには、個人用アカウントを使用してください。",
    family_invitation_other_account_title: "この招待は別のアカウント宛てです",
    family_invitation_other_account:
      "{{ email }}としてサインインしています。参加するには、招待されたアカウントに切り替えてください。",
    family_invitation_switch: "{{ email }}に切り替える",
    family_invitation_use_another: "別のアカウントを使用",
    family_invitation_already_member: "すでにこのファミリープランに参加しています",
    family_invitation_signed_out:
      "参加するには、サインインするかアカウントを作成してください。サインインするとすぐにプランに追加されます。",
    family_invitation_confirm_title: "{{ plan }}プランに参加しますか？",
    family_invitation_ends_card:
      "参加すると、現在の{{ plan }}プランはすぐに終了し、以後の請求はありません。残りの期間は返金されません。",
    family_invitation_ends_app_store:
      "参加すると、現在の{{ plan }}プランはすぐに終了します。App Storeのサブスクリプションは解約されないため、今後の請求を止めるにはApp Storeで解約してください。",
    family_invitation_ends_google_play:
      "参加すると、現在の{{ plan }}プランはすぐに終了します。Google Playの定期購入は解約されないため、今後の請求を止めるにはGoogle Playで解約してください。",
    family_invitation_ends_prepaid:
      "参加すると、現在の{{ plan }}プランはすぐに終了します。前払いした残りの期間は失われ、返金されません。",
    family_invitation_ends_lifetime: "参加すると、永久版の{{ plan }}プランはすぐに終了し、返金されません。",
    family_invitation_shares_address:
      "{{ name }}さんにメインのアドレス（{{ email }}）が表示されます。",
    family_invitation_open_link: "このリンクは1回だけ使用できます。参加すると、{{ email }}用に使用されます。",
    family_invitation_two_factor: "このファミリーでは2要素認証が必要です。オフの場合は、参加後にオンにしてください。",
    family_invitation_info_title: "参加するとどうなるか",
    family_invitation_info_features:
      "ご自身のアカウントでプランの機能を利用でき、料金はプランの所有者が支払います。",
    family_invitation_info_visible:
      "プランの所有者には、メインのアドレス、参加日、ストレージの使用量、二要素認証がオンかどうかが表示されます。ほかのメンバーには、二要素認証を除く同じ情報が表示されます。",
    family_invitation_info_private:
      "プランの所有者があなたのメールを読んだり、パスワードを見たりすることはできません。",
    family_invitation_info_rules:
      "プランの所有者は、セキュリティのルールと、スパムやゴミ箱の保存期間を設定できます。",
    family_invitation_info_paid_plan:
      "すでに有料プランをご利用の場合、そのプランは参加するとすぐに終了し、残りの期間は返金されません。App StoreまたはGoogle Playで定期購入した場合は、参加しても解約されないため、該当するストアでも解約してください。",
    family_invitation_storage: "{{ size }}の専用ストレージが含まれます",
    family_invitation_storage_shared: "共有ストレージが含まれます",
    family_invite_self: "自分自身を招待することはできません。別の人のアドレスを入力してください。",
    family_invite_member_exists: "この人はすでにファミリープランに参加しています。",
    family_join_benefits_heading: "利用できる特典",
    family_join_benefit_private_inbox:
      "あなた専用のプライベートな暗号化受信トレイ",
    family_join_benefit_separate: "他の家族メンバーとは分離",
    family_join_benefit_e2e: "エンドツーエンドで暗号化されたメール",
    family_join_benefit_no_tracking: "広告なし、追跡なし",
    family_join_signed_in_as: "{{ email }} としてログイン中",
    family_member_owner: "オーナー",
    family_member_member: "メンバー",
    family_member_grace: "猶予期間",
    family_member_storage: "{{limit}}中{{used}}を使用",
    family_remove_member: "メンバーを削除",
    family_remove_confirm_title: "{{name}}を削除しますか？",
    family_remove_confirm_body:
      "{{name}}はプランが無料版に戻るまで30日間アクセスできます。メールとデータはご本人に残ります。",
    family_remove_confirm_action: "メンバーを削除",
    family_transfer_admin: "管理者を移譲",
    family_transfer_confirm_title: "管理者権限を{{name}}に移譲しますか？",
    family_transfer_confirm_body:
      "{{name}}がグループのオーナーとなり、請求を管理します。あなたは通常のメンバーになります。",
    family_transfer_confirm_action: "管理者を移譲",
    family_leave: "ファミリープランから退出",
    family_leave_confirm_title: "ファミリープランから退出しますか？",
    family_leave_confirm_body:
      "プランが無料版に戻るまで30日間アクセスできます。メールとデータはご本人に残ります。",
    family_leave_confirm_action: "退出",
    family_join_title: "Aster Mailのファミリープランに参加",
    family_join_create_account: "アカウントを作成して参加",
    family_join_login: "サインインして参加",
    invite_title_named: "{{ name }} さんが Aster Mail に招待しました",
    invite_title_generic: "Aster Mail に招待されました",
    invite_subtitle:
      "Aster Mail はゼロアクセス、エンドツーエンド暗号化のメールサービスです。メールは、あなただけが持つ鍵で暗号化して保存されます。",
    invite_discount_line:
      "今すぐ登録すると、最初のプランが {{ percent }}% オフになります。",
    invite_benefits_heading: "得られるもの",
    invite_benefit_zero_access: "ゼロアクセス、エンドツーエンド暗号化メール",
    invite_benefit_no_ads: "広告なし、トラッキングなし",
    invite_benefit_open_source: "オープンソースで誰でもコードを確認可能",
    invite_cta_create_account: "{{ percent }}%割引を受け取る",
    invite_cta_sign_in: "すでにアカウントをお持ちですか？サインイン",
    invite_not_found_title: "この招待リンクは利用できません",
    invite_not_found_body:
      "リンクの期限が切れているか、正しくない可能性があります。無料の Aster Mail アカウントを作成することもできます。",
    invite_not_found_cta_register: "アカウントを作成",
    invite_not_found_cta_sign_in: "サインイン",
    family_join_invalid_title: "この招待は利用できません",
    family_join_terms_prefix: "参加すると、以下に同意したことになります",
    family_join_terms_link: "利用規約",
    family_join_terms_and: "および",
    family_join_privacy_link: "プライバシーポリシー",
    family_plan_grace: "このプランは猶予期間中で、{{date}}に終了します。",
    family_storage_edit: "ストレージを編集",
    family_storage_save: "保存",
    family_seats_used: "{{max}}席中{{used}}席を使用",
    plan_type_individual: "個人",
    plan_type_family: "ファミリー",
    family_duo_tagline: "2人 - カップル・パートナー向け",
    family_plan_tagline: "最大6人まで",
    family_shared_aliases: "共有ファミリーエイリアス",
    family_feat_members_2: "2人のメンバー、個別のアカウント",
    family_feat_members_6: "最大6人のメンバー、個別のアカウント",
    family_feat_everything_nova: "Novaのすべての機能をメンバー全員に",
    family_feat_everything_supernova: "Supernovaのすべての機能をメンバー全員に",
    family_feat_pool_1tb: "1TBの共有容量をメンバーごとに非公開で割り当て",
    family_feat_pool_3tb: "3TBの共有容量をメンバーごとに非公開で割り当て",
    family_feat_invite: "リンクまたはメールで招待",
    family_feat_domain_sharing: "メンバー間でドメインを共有",
    family_feat_security_policies: "セキュリティポリシー（2FAの強制）",
    family_feat_admin_transfer: "管理者ロールの移譲",
    family_feat_org_groups: "組織グループと配信リスト",
    family_feat_activity_log: "アクティビティログと監査証跡",
    family_feat_org_filters: "組織全体のメールフィルタ",
    family_feat_retention: "データ保持ポリシー",
    family_feat_storage_controls: "メンバーごとのストレージ管理",
    family_admin_controls: "メンバーごとの管理者ストレージ管理",
    family_tab_overview: "概要",
    family_tab_members: "メンバー",
    family_tab_groups: "グループ",
    family_tab_activity: "アクティビティ",
    family_tab_filters: "フィルター",
    family_tab_domains: "ドメイン",
    family_tab_security: "セキュリティ",
    family_tab_retention: "保存期間",
    family_groups_empty: "グループはまだありません。",
    family_groups_create: "作成",
    family_groups_name_placeholder: "グループ名",
    family_groups_email_prefix_placeholder: "メールのプレフィックス（任意）",
    family_groups_no_members: "メンバーはまだいません。",
    family_groups_add_member: "メンバーを追加",
    family_groups_created: "グループを作成しました",
    family_groups_deleted: "グループを削除しました",
    family_groups_member_added: "メンバーを追加しました",
    family_groups_member_removed: "メンバーを削除しました",
    family_groups_load_failed:
      "グループを読み込めませんでした。もう一度お試しください。",
    family_groups_create_failed:
      "グループを作成できませんでした。もう一度お試しください。",
    family_groups_delete_failed:
      "グループを削除できませんでした。もう一度お試しください。",
    family_activity_events: "{{count}} 件のイベント",
    family_activity_events_plural: "{{count}}件のイベント",
    family_activity_all_events: "すべてのイベント",
    family_activity_empty: "アクティビティはまだありません。",
    family_activity_load_more: "さらに読み込む",
    family_activity_load_failed:
      "アクティビティを読み込めませんでした。もう一度お試しください。",
    family_filters_subtitle:
      "フィルターはすべてのファミリーメンバーの受信トレイに適用されます。",
    family_filters_new: "新しいフィルター",
    family_filters_name_placeholder: "フィルター名",
    family_filters_value_placeholder:
      "値（ドメイン、メールアドレス、キーワード）",
    family_filters_field_from: "差出人（from）",
    family_filters_field_to: "宛先（to）",
    family_filters_field_domain: "ドメイン",
    family_filters_field_subject: "件名",
    family_filters_action_trash: "ゴミ箱に移動",
    family_filters_action_block: "ブロック",
    family_filters_action_archive: "アーカイブ",
    family_filters_action_mark_read: "既読にする",
    family_filters_create: "フィルターを作成",
    family_filters_empty: "組織フィルターはまだありません。",
    family_filters_created: "フィルターを作成しました",
    family_filters_deleted: "フィルターを削除しました",
    family_filters_load_failed:
      "フィルターを読み込めませんでした。もう一度お試しください。",
    family_filters_create_failed:
      "フィルターを作成できませんでした。もう一度お試しください。",
    family_domains_subtitle:
      "カスタムドメインを共有すると、ファミリーメンバーがそのドメインでエイリアスを作成できます。",
    family_domains_empty:
      "カスタムドメインが見つかりません。メンバーは「エイリアスとドメイン」設定でドメインを追加できます。",
    family_domains_share: "共有",
    family_domains_shared: "ドメインを共有しました",
    family_domains_share_failed:
      "ドメインを共有できませんでした。もう一度お試しください。",
    family_domains_load_failed:
      "ドメインを読み込めませんでした。もう一度お試しください。",
    family_domains_select_member: "メンバーを選択...",
    family_security_require_2fa: "2FAを必須にする",
    family_security_require_2fa_hint:
      "すべてのメンバーがアカウントにアクセスするには2FAを有効にする必要があります",
    family_security_allow_imap: "IMAP/SMTPアクセスを許可",
    family_security_allow_imap_hint:
      "メンバーはAster Bridge経由でサードパーティのメールクライアントを接続できます",
    family_security_block_forwarding: "外部への転送をブロック",
    family_security_block_forwarding_hint:
      "メンバーがファミリー外へメールを自動転送するのを防ぎます",
    family_security_grace_label: "新規メンバーの猶予期間",
    family_security_grace_hint: "参加後に2FAが強制されるまでの日数",
    family_security_max_sessions: "メンバーごとの最大アクティブセッション数",
    family_security_max_sessions_hint:
      "同時にサインインできるデバイス数を制限します。制限しない場合は空欄にしてください。",
    family_security_session_timeout: "自動サインアウトまでの時間",
    family_security_session_timeout_hint:
      "操作のない状態がN時間続いたメンバーをサインアウトします。",
    family_security_save: "セキュリティポリシーを保存",
    family_security_saved: "セキュリティポリシーを保存しました",
    family_security_save_failed:
      "セキュリティポリシーを保存できませんでした。もう一度お試しください。",
    family_security_load_failed:
      "セキュリティ設定を読み込めませんでした。もう一度お試しください。",
    family_security_compliance: "メンバーのコンプライアンス",
    family_security_warning_2fa:
      "{{count}} 人のメンバーが二要素認証を有効にしていません",
    family_security_warning_2fa_plural:
      "{{count}}人のメンバーが2FAを有効にしていません",
    family_retention_subtitle:
      "指定した日数を過ぎた古いメッセージを自動的に消去します。ずっと保存する場合は空欄にしてください。",
    family_retention_trash: "ゴミ箱",
    family_retention_trash_hint: "ゴミ箱のメールを自動削除します",
    family_retention_spam: "迷惑メール",
    family_retention_spam_hint: "迷惑メールを自動削除します（既定は30日）",
    family_retention_sent: "送信済み",
    family_retention_sent_hint: "送信済みメールを自動削除します",
    family_retention_all_mail: "すべてのメール",
    family_retention_all_mail_hint: "すべてのメッセージに対する上限",
    family_retention_enforce: "すべてのメンバーに適用",
    family_retention_enforce_hint:
      "これらのポリシーをこのファミリー内のすべてのアカウントに適用します",
    family_retention_save: "保存ポリシーを保存",
    family_retention_saved: "保存ポリシーを保存しました",
    family_retention_save_failed:
      "保存ポリシーを保存できませんでした。もう一度お試しください。",
    family_retention_load_failed:
      "保存期間設定を読み込めませんでした。もう一度お試しください。",
    family_per_member: "メンバーごと",
    family_seat_upgrade_msg:
      "{{count}}席すべてを使用しています。最大6人まで利用できるファミリープランにアップグレードしてください。",
    family_billing_section: "請求",
    family_billing_empty: "請求履歴はまだありません。",
    family_billing_view_all: "すべての請求を表示",
    family_setting_up: "ファミリープランを設定しています...",
    family_storage_updated: "ストレージを更新しました",
    family_plan_billing_notice:
      "現在{{plan_name}}プランをご利用中です。メンバー、ストレージ、設定はファミリータブで管理できます。",
    go_to_family_settings: "ファミリー設定へ移動",
    category_advanced_aliases: "高度なエイリアス",
    feature_extra_alias_domains: "追加のエイリアスドメイン",
    feature_alias_sender_pinning: "送信者の固定",
    feature_per_alias_rules: "エイリアスごとのルール（ブロックとフィルター）",
    feature_alias_stats_restore: "エイリアスの統計と復元",
    feature_soft_delete_restore: "ソフト削除と復元",
    feature_alias_directory: "ディレクトリの自動作成",
    feature_instant_alias_delete: "エイリアスの即時削除",
    feature_reverse_alias: "エイリアスから返信",
    first_addon_discount_applied:
      "最初の {{months}} か月が {{percent}}% オフになります",
    first_addon_discount_applied_singular:
      "最初の 1 か月が {{percent}}% オフになります",
    credits_will_be_applied: "お支払い時に{{amount}}のクレジットが適用されます",
    minimize_sidebar: "サイドバーを最小化",
    minimize_sidebar_description:
      "サイドバーをアイコンに折りたたんでスペースを節約します",
    create_alias_display_name_label: "表示名（任意）",
    create_alias_display_name_placeholder: "送信者名として表示されます",
    create_alias_note_label: "メモ（任意）",
    create_alias_note_placeholder: "あなただけが閲覧できます",
    alias_availability_on_save: "利用可能かどうかは保存時に確認されます。",
    alias_decrypt_failed_title: "このエイリアスを復号できませんでした",
    alias_decrypt_failed_hint:
      "このデバイスでは詳細を利用できません。解決するには、再度サインインするか、キーを復元してください。",
    alias_orphaned_title: "このエイリアスは引き続きメールを受信します",
    alias_orphaned_hint:
      "ラベルは以前のパスワードで暗号化されているため、この端末では読み取れません。アドレスを覚えていれば、ラベルを復元できます。このアドレス宛てのメールは引き続き届き、届いたメッセージのヘッダーで完全なアドレスを確認できます。",
    alias_restore_action: "このエイリアスを復元",
    alias_restore_prompt:
      "アドレスを入力してください。Aster がこのエイリアスと照合してからラベルを復元します。",
    alias_restore_placeholder: "アドレス",
    alias_restore_confirm: "復元",
    alias_restore_mismatch:
      "このアドレスはエイリアスと一致しません。届いたメッセージのヘッダーを確認してください。",
    alias_restore_failed:
      "エイリアスを復元できませんでした。もう一度お試しください。",
    recently_deleted_load_failed:
      "最近削除したエイリアスを読み込めませんでした。もう一度お試しください。",
    ghost_aliases_info:
      "ゴーストエイリアスは一時的なもので、自動的に期限切れになるため、整理する必要はありません。1回限りの登録や、恒久的なアドレスを使いたくない場面でご利用ください。",
    recently_deleted_aliases_title: "最近削除した項目",
    recently_deleted_aliases_description:
      "削除したエイリアスを復元します。削除したエイリアスは一定期間保持されます。",
    recently_deleted_aliases_empty: "最近削除したエイリアスはありません",
    alias_deleted_at: "削除日 {{ date }}",
    restore_alias_action: "復元",
    alias_restored: "エイリアスを復元しました",
    failed_restore_alias:
      "このエイリアスを復元できませんでした。もう一度お試しください。",
    recently_deleted_empty_trash: "ゴミ箱を空にする",
    delete_alias_permanently_action: "完全に削除",
    purge_alias_confirm_title: "エイリアスを完全に削除しますか？",
    purge_alias_confirm_message:
      "{{ address }} を完全に削除しますか？この操作は取り消せません。アドレスはあなたのアカウントに予約されたままになるため、他の誰も取得することはできません。",
    alias_purged: "エイリアスを完全に削除しました",
    failed_purge_alias:
      "このエイリアスを削除できませんでした。もう一度お試しください。",
    empty_trash_confirm_title: "最近削除した項目を空にしますか？",
    empty_trash_confirm_message:
      "最近削除した項目にある {{ count }} 件のエイリアスをすべて完全に削除しますか？この操作は取り消せません。アドレスはあなたのアカウントに予約されたままになるため、他の誰も取得することはできません。",
    trash_emptied: "最近削除した項目を空にしました",
    failed_empty_trash:
      "最近削除した項目を空にできませんでした。もう一度お試しください。",
    recently_deleted_directories_title: "最近削除した項目",
    recently_deleted_directories_description:
      "削除したディレクトリを復元できます。削除されたディレクトリは復元されるまで新しいメールを受信しません。",
    directory_restored: "ディレクトリを復元しました",
    failed_restore_directory:
      "このディレクトリを復元できませんでした。もう一度お試しください。",
    purge_directory_confirm_title: "ディレクトリを完全に削除しますか？",
    purge_directory_confirm_message:
      "{{ key }}@{{ domain }} を完全に削除しますか？この操作は取り消せません。ディレクトリはアカウントに予約されたままになるため、他の人が取得することはできません。",
    directory_purged: "ディレクトリを完全に削除しました",
    failed_purge_directory:
      "ディレクトリを削除できませんでした。もう一度お試しください。",
    empty_directory_trash_confirm_message:
      "「最近削除した項目」内の {{ count }} 件のディレクトリをすべて完全に削除しますか？この操作は取り消せません。ディレクトリはアカウントに予約されたままになるため、他の人が取得することはできません。",
    alias_stats_title: "統計",
    alias_stats_received: "{{ count }}件受信",
    alias_stats_forwarded: "{{ count }}件転送",
    alias_stats_blocked: "{{ count }}件ブロック",
    alias_stats_replied: "{{ count }}件返信",
    alias_stats_created: "作成日 {{ date }}",
    alias_generate_random: "ランダムなエイリアスを生成",
    alias_pin: "エイリアスをピン留め",
    alias_unpin: "エイリアスのピン留めを解除",
    alias_pinned_toast: "エイリアスをピン留めしました",
    alias_unpinned_toast: "エイリアスのピン留めを解除しました",
    alias_advanced: "詳細設定",
    alias_advanced_hide: "詳細設定を隠す",
    alias_advanced_show: "詳細設定",
    alias_details_title: "詳細",
    alias_display_name_label: "表示名",
    alias_note_label: "メモ",
    alias_details_description:
      "このエイリアスに名前を付け、使い道をメモします。",
    alias_display_name_desc:
      "このエイリアスから送信するときに差出人名として表示されます。",
    alias_note_desc: "このエイリアスの用途を記す非公開のメモです。",
    alias_websites_desc: "このエイリアスで登録したサイトです。",
    alias_watch_label: "予期しない送信者を知らせる",
    alias_watch_desc:
      "送信者が上のウェブサイトと一致しないときにメモを表示します。少数のサイトだけで使うエイリアスに向いています。",
    alias_stats_description: "このエイリアスが扱ったメールの量です。",
    alias_usage_used_of: "エイリアス {{ max }} 件中 {{ used }} 件を使用中",
    alias_usage_unlock: "無制限にする",
    alias_usage_nudge:
      "有料プランには無制限のエイリアス、独自ドメイン、エイリアスルール、送信者ピン留めが含まれます。",
    alias_sender_pin_mode_label: "モード",
    alias_feature_locked_stats:
      "このエイリアスのアクティビティを見るにはプランをアップグレードしてください。",
    alias_feature_locked_delivery_log:
      "ブロックされたメールを見るにはプランをアップグレードしてください。",
    alias_paid_badge: "有料",
    alias_field_display_name_label: "表示名",
    alias_field_note_label: "メモ",
    alias_field_websites_label: "ウェブサイト",
    alias_sender_pinning_title: "送信者の固定",
    alias_sender_pinning_info:
      "このエイリアスにメールを送れる相手を選択します。「オフ」では誰でも送信できます。「最初の送信者に固定」では、このエイリアスに最初にメールを送った相手からのメールのみを受け取るため、1回限りの登録に適しています。「許可リスト」では、追加した相手からのメールのみを受け取ります。",
    alias_sender_pinning_description:
      "このエイリアスに到達できる送信者を管理します。",
    alias_sender_pin_mode_off: "オフ",
    alias_sender_pin_mode_off_hint: "誰からのメールも受け取ります。",
    alias_sender_pin_mode_lock_first: "最初の送信者に固定",
    alias_sender_pin_mode_lock_first_hint:
      "このエイリアスに最初の送信者がメールを送った後は、その送信者からのメールのみを受け取ります。",
    alias_sender_pin_mode_allowlist: "許可リスト",
    alias_sender_pin_mode_allowlist_hint:
      "以下に追加した送信者のみ受け取ります。",
    alias_sender_add: "送信者を追加",
    alias_sender_add_from_contacts: "連絡先から追加",
    alias_sender_pick_title: "連絡先から送信者を追加",
    alias_sender_pick_description:
      "このアドレスに送信できる相手を選択します。選んだ連絡先は許可リストに追加され、いつでも削除できます。",
    alias_sender_pick_select_all: "すべて選択",
    alias_sender_pick_selected: "{{count}}件選択中",
    alias_sender_pick_already_added: "追加済み",
    alias_sender_pick_blocked: "ブロック中",
    alias_sender_pick_no_contacts_title:
      "メールアドレスのある連絡先がありません",
    alias_sender_pick_no_contacts_description:
      "メールアドレス付きで保存した連絡先がここに表示されます。",
    alias_sender_pick_all_added: "すべての連絡先がすでにこのリストにあります。",
    alias_sender_pick_limit: "一度に追加できる送信者は{{count}}件までです。",
    alias_sender_pick_submit: "送信者を追加",
    alias_sender_pick_submit_count: "{{count}}件の送信者を追加",
    alias_sender_pick_added: "{{count}}件の送信者を追加しました",
    alias_sender_pick_partial:
      "{{total}}件中{{added}}件の送信者を追加しました。残りは選択されたままなので、もう一度お試しください。",
    alias_sender_pick_address_count: "{{count}}件のアドレス",
    alias_sender_email_placeholder: "sender@example.com",
    alias_sender_list_empty: "固定された送信者はまだいません。",
    alias_sender_unknown: "固定された送信者",
    alias_sender_added: "送信者を追加しました",
    alias_sender_removed: "送信者を削除しました",
    alias_sender_add_failed:
      "この送信者を追加できませんでした。もう一度お試しください。",
    alias_sender_invalid: "有効なメールアドレスを入力してください。",
    alias_pin_mode_updated: "送信者の固定を更新しました",
    alias_toggle_failed:
      "エイリアスを更新できませんでした。もう一度お試しください。",
    alias_enabled_toast: "エイリアスを有効にしました",
    alias_disabled_toast: "エイリアスを無効にしました",
    alias_delete_failed:
      "エイリアスを削除できませんでした。もう一度お試しください。",
    domain_address_delete_failed:
      "アドレスを削除できませんでした。もう一度お試しください。",
    domain_delete_failed:
      "ドメインを削除できませんでした。もう一度お試しください。",
    aliases_load_failed:
      "エイリアスを読み込めませんでした。もう一度お試しください。",
    alias_rules_title: "ルール",
    alias_rules_info:
      "ルールは、メールが受信トレイに届く前に処理します。送信者や件名に基づいて、メッセージをブロックしたり、ゴミ箱に移動したり、ラベルを付けたりできます。",
    alias_rules_description:
      "条件に一致する受信メールに対してアクションを実行します。",
    alias_rules_empty: "ルールはまだありません。",
    alias_rule_add: "ルールを追加",
    alias_rule_save: "ルールを保存",
    alias_rule_added: "ルールを追加しました",
    alias_rule_removed: "ルールを削除しました",
    alias_rule_updated: "ルールを更新しました",
    alias_rule_save_failed:
      "このルールを保存できませんでした。もう一度お試しください。",
    alias_rule_when: "条件",
    alias_rule_then: "アクション",
    alias_rule_add_condition: "条件を追加",
    alias_rule_field_all: "すべてのフィールド",
    alias_rule_field_from: "差出人",
    alias_rule_field_to: "宛先",
    alias_rule_field_subject: "件名",
    alias_rule_op_contains: "を含む",
    alias_rule_op_equals: "と一致する",
    alias_rule_op_starts_with: "で始まる",
    alias_rule_op_ends_with: "で終わる",
    alias_rule_op_matches_regex: "正規表現に一致する",
    alias_rule_value_placeholder: "値",
    alias_rule_action_block: "ブロック",
    alias_rule_action_to_trash: "ゴミ箱に移動",
    alias_rule_action_label: "ラベルを適用",
    alias_rule_action_banner: "バナーを表示",
    alias_rule_action_subject_mask: "件名をマスク",
    alias_rule_action_auto_reply: "自動返信",
    alias_rule_action_label_placeholder: "ラベル",
    alias_rule_action_banner_placeholder: "バナーのテキスト",
    alias_rule_action_subject_mask_placeholder: "置き換える件名",
    alias_rule_action_auto_reply_placeholder: "自動返信メッセージ",
    alias_rule_needs_action: "アクションを少なくとも1つ選択してください。",
    alias_contacts_title: "リバース連絡先",
    alias_contacts_info:
      "このエイリアスから相手にメールを送るには、ここに追加してください。相手にはあなたのエイリアスが送信者として表示されるため、実際のアドレスは非公開のまま保たれます。他の連絡先に影響を与えずに、個別の連絡先をブロックできます。",
    alias_contacts_description:
      "連絡先ごとのリバースエイリアスの背後にいる送信者を追跡し、個別にブロックできます。",
    alias_contacts_empty: "連絡先はまだありません。",
    alias_contact_add: "連絡先を追加",
    alias_contact_email_placeholder: "contact@example.com",
    alias_contact_unknown: "連絡先",
    alias_contact_added: "連絡先を追加しました",
    alias_contact_removed: "連絡先を削除しました",
    alias_contact_add_failed:
      "この連絡先を追加できませんでした。もう一度お試しください。",
    alias_contact_block: "ブロック",
    alias_contact_unblock: "ブロックを解除",
    alias_contact_blocked: "ブロック済み",
    alias_delivery_log_title: "ブロックしたメールのログ",
    alias_delivery_log_info:
      "受信トレイに届く前にブロックされたメールです。記録は30日間保持されます。",
    alias_delivery_log_empty: "過去30日間にブロックされたメールはありません。",
    alias_delivery_log_reason_sender_pin: "送信者フィルターによりブロック",
    alias_delivery_log_reason_alias_rule: "ルールにより破棄",
    alias_delivery_log_reason_alias_disabled: "エイリアスが無効でした",
    alias_delivery_log_reason_unknown: "ブロック済み",
    alias_delivery_log_from: "{{sender}} から",
    alias_delivery_title: "配信",
    alias_delivery_folder: "配送先",
    alias_delivery_folder_desc:
      "このエイリアス宛てのメールは、選んだフォルダーに届きます。既定は受信トレイです。",
    alias_delivery_folder_info:
      "このエイリアス宛のメールは、ルールなしで選択したフォルダーに届きます。メッセージに一致するメールルールがある場合は、ルールのフォルダーが優先されます。",
    alias_delivery_folder_error:
      "この設定を保存できませんでした。もう一度お試しください。",
    alias_delivery_folder_missing: "削除されたフォルダー",
    alias_delivery_label: "ラベル",
    alias_delivery_label_desc:
      "このエイリアス宛のすべてのメールにラベルを付けます。",
    alias_delivery_label_info:
      "このエイリアス宛のメールには、ルールなしで自動的にラベルが付きます。ラベルはメッセージの配信先に関係なく適用されます。",
    alias_delivery_label_none: "ラベルなし",
    alias_delivery_label_missing: "削除されたラベル",
    alias_apply_existing: "既存のメールに実行",
    alias_apply_existing_desc:
      "このエイリアスがすでに受信したメールを、選択したフォルダとラベルに整理します。",
    alias_apply_existing_cancel: "停止",
    alias_apply_existing_started:
      "配信設定を既存のメールに適用しています。処理はバックグラウンドで実行されます。",
    alias_apply_existing_failed:
      "この設定の適用を開始できませんでした。もう一度お試しください。",
    alias_apply_existing_cancel_failed:
      "この処理を停止できませんでした。もう一度お試しください。",
    alias_apply_existing_queued: "待機中...",
    alias_apply_existing_progress:
      "適用中: {{scanned}} 件をスキャン、{{applied}} 件を更新",
    alias_apply_existing_progress_total:
      "適用中: {{total}} 件中 {{scanned}} 件をスキャン、{{applied}} 件を更新",
    alias_apply_existing_done:
      "完了: {{scanned}} 件をスキャン、{{applied}} 件を更新",
    alias_apply_existing_canceled: "停止しました: {{applied}} 件を更新",
    alias_apply_existing_error:
      "既存のメールにこの設定を適用できませんでした。もう一度お試しください。",
    alias_apply_existing_unavailable:
      "アカウント内にあるメールは迷惑メールに移動できません。",
    alias_apply_existing_confirm_folder_label:
      "このエイリアスがすでに受信したメールは {{folder}} に移動し、ラベル「{{label}}」が付きます。ゴミ箱と迷惑メールにあるメールはそのままです。",
    alias_apply_existing_confirm_folder:
      "このエイリアスがすでに受信したメールは {{folder}} に移動します。ゴミ箱と迷惑メールにあるメールはそのままです。",
    alias_apply_existing_confirm_label:
      "このエイリアスがすでに受信したメールにラベル「{{label}}」が付きます。ゴミ箱と迷惑メールにあるメールはそのままです。",
    alias_delivery_label_error:
      "この設定を保存できませんでした。もう一度お試しください。",
    alias_delivery_rule_note:
      "ルール「{{ rule }}」は、このエイリアスのメールをすでに {{ target }} に移動しています。",
    alias_delivery_rule_conflict:
      "ルール「{{ rule }}」がこのエイリアスのメールを {{ rule_target }} に移動するため、{{ target }} には届きません。",
    alias_delivery_label_rule_note:
      "ルール「{{ rule }}」は、このエイリアスのメールにすでに {{ target }} を付けています。",
    alias_delivery_label_rule_conflict:
      "ルール「{{ rule }}」はこのエイリアスのメールに {{ target }} ではなく {{ rule_target }} を付けます。",
    alias_relay_title: "配信",
    alias_relay_description: "このエイリアス宛のメールの配信方法を選択します。",
    alias_relay_mode_native: "ネイティブ",
    alias_relay_mode_native_hint:
      "メールは暗号化されたAsterのメールボックス内に保持されます。",
    alias_relay_mode_relay: "リレー",
    alias_relay_mode_relay_hint:
      "あなたが管理する外部アドレスにメールを転送します。",
    alias_relay_not_private_warning:
      "外部アドレスへのリレーは、エンドツーエンドでプライベートではありません。転送先のプロバイダーは転送されたメールを読むことができます。",
    alias_relay_destinations_title: "転送先",
    alias_relay_destination_empty: "転送先はまだありません。",
    alias_relay_destination_unknown: "転送先",
    alias_relay_destination_placeholder: "you@external.com",
    alias_relay_destination_add: "転送先を追加",
    alias_relay_destination_added: "転送先を追加しました",
    alias_relay_destination_removed: "転送先を削除しました",
    alias_relay_destination_add_failed:
      "この転送先を追加できませんでした。もう一度お試しください。",
    alias_relay_pgp_key: "PGP公開鍵（任意）",
    alias_relay_pgp_key_placeholder: "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    alias_relay_strip_trackers: "トラッカーを除去",
    alias_relay_keep_copy: "このメールボックスにコピーを残す",
    alias_relay_mode_updated: "配信モードを更新しました",
    alias_directories_title: "ディレクトリ",
    alias_directories_info:
      "キーワードを選ぶと、anything.キーワード@{{domain}} 宛のメールで、アプリを開かなくても新しいエイリアスが自動的に作成されます。毎回新しいアドレスを考えずにサービスへ登録できます。",
    alias_directories_description:
      "anything.<key>@{{domain}} 宛のメールが自動的にエイリアスを作成します。",
    alias_directories_empty: "ディレクトリはまだありません。",
    alias_directory_key_label: "ディレクトリキー",
    alias_directory_key_placeholder: "shopping",
    alias_directory_create: "ディレクトリを作成",
    alias_directory_created: "ディレクトリを作成しました",
    alias_directory_available: "このディレクトリは使用可能です。",
    alias_directory_not_available: "このディレクトリは既に使用されています。",
    alias_directory_removed: "ディレクトリを削除しました",
    alias_directory_separator_hint:
      "ディレクトリ名の前には、ドット、スラッシュ、プラス記号、番号記号のいずれも使えます。",
    alias_bulk_enabled: "選択したエイリアスをオンにしました。",
    alias_bulk_disabled: "選択したエイリアスをオフにしました。",
    alias_bulk_update_partial_failed:
      "{{total}} 件中 {{count}} 件のエイリアスを更新できませんでした。",
    alias_bulk_delete_partial_failed:
      "{{total}} 件中 {{count}} 件のエイリアスを削除できませんでした。エイリアスは作成から 30 日後に削除できます。",
    alias_directory_create_failed:
      "このディレクトリを作成できませんでした。もう一度お試しください。",
    alias_directory_auto_create: "エイリアスを自動作成",
    alias_directory_pattern_hint:
      "anything.{{ key }}@{{ domain }} 宛に送信すると新しいエイリアスが作成されます。",
    alias_directory_color: "色",
    alias_directory_updated: "ディレクトリを更新しました",
    alias_feature_locked_directories:
      "ディレクトリ内のアドレスは、最初にメールを受信した時点でエイリアスになります。",
    alias_feature_locked_rules:
      "エイリアスルールを使用するにはプランをアップグレードしてください。",
    alias_feature_locked_relay:
      "外部リレーを使用するにはプランをアップグレードしてください。",
    alias_feature_locked_contacts:
      "リバースエイリアスの連絡先を使用するにはプランをアップグレードしてください。",
    alias_feature_locked_sender_pinning:
      "送信者の固定を使用するにはプランをアップグレードしてください。",
    requires_plan: "{{plan}} が必要です",
    alias_domain_group_extra: "追加ドメイン",
    alias_domain_requires_plan:
      "このドメインは {{plan}} プラン以上でご利用いただけます。",
    alias_feature_locked_view_plans: "プランを表示",
    alias_feature_locked_upgrade_plan: "プランをアップグレード",
    alias_feature_locked_upgrade_cta: "アップグレード",
    feature_requires_upgrade:
      "この機能を使用するには、プランのアップグレードが必要です。",
    alias_rule_cancel: "キャンセル",
    alias_rule_close: "ルールビルダーを閉じる",
    alias_rule_field_label: "フィールド",
    alias_rule_operator_label: "条件",
    alias_rule_value_label: "値",
    alias_rule_new_title: "新しいルール",
    alias_rule_edit_title: "ルールを編集",
    alias_rule_save_changes: "変更を保存",
    alias_rule_needs_condition: "条件を少なくとも1つ追加してください。",
    alias_rule_match_all_emails: "すべてのメールに一致",
    alias_tab_aliases: "エイリアス",
    alias_tab_domains: "ドメイン",
    alias_tab_directories: "ディレクトリ",
    alias_tab_ghost: "ゴーストエイリアス",
    alias_tab_sending: "送信",
    sending_blocks_title: "送信",
    sending_blocks_description:
      "メールを送信できるアドレスを選択します。アドレスの送信をオフにしても、メールは引き続き受信できます。",
    sending_blocks_search_placeholder: "アドレスを検索",
    sending_blocks_empty: "エイリアスやドメインアドレスはまだありません。",
    sending_blocks_sending_allowed: "送信可能",
    sending_blocks_toggle_label: "{{ email }} からの送信を許可",
    sending_blocks_update_failed:
      "このアドレスの送信設定を更新できませんでした。もう一度お試しください。",
    encryption_pq_heading: "耐量子保護",
    encryption_pq_detail:
      "双方の Aster アカウントに互換性のある鍵がある場合、アプリは従来の鍵合意と ML-KEM-768 を組み合わせ、HKDF-SHA-256 で共有シークレットを導出します。これにより、将来の量子攻撃からメッセージを保護できます。",
    encryption_pq_compatibility:
      "Aster 以外の互換性のある受信者には、標準の OpenPGP を引き続き利用できます。耐量子保護には、受信者の互換性のある鍵が必要です。",
    export_private_key_confirm: "リスクを理解し、秘密鍵を安全に保管します。",
    ghost_aliases_send_explanation: "作成画面で一時的な送信用アドレスを作成し、メインアドレスを非公開に保てます。",
    ghost_aliases_receive_explanation:
      "返信や継続的なやり取りも可能です。受信専用のメールには、通常のエイリアスを使用してください。",
    ghost_aliases_policy_explanation:
      "作成したエイリアスの責任はあなたにあります。Aster は不正利用を調査し、規約に基づいてアカウントを制限する場合があります。",
    sending_blocks_primary_always_enabled: "メインアドレスでは常に送信が有効です。",
    sending_blocks_primary_label: "メインアドレス",
    sending_blocks_all_disabled:
      "すべてのアドレスで送信がオフになっているため、メールを送信できません。メールを送信するには、少なくとも 1 つのアドレスで送信をオンにしてください。",
    alias_tab_preferences: "設定",
    alias_search_placeholder: "エイリアスを検索...",
    alias_filter_all: "すべて",
    alias_filter_enabled: "有効",
    alias_filter_disabled: "無効",
    alias_filter_hidden: "非表示",
    alias_sort_label: "並べ替え",
    alias_sort_newest: "新しい順",
    alias_sort_oldest: "古い順",
    alias_sort_az: "アドレス A–Z",
    alias_sort_za: "アドレス Z–A",
    alias_sort_recent: "最終受信",
    alias_last_received: "最終受信 {{time}}",
    alias_never_received: "まだメールを受信していません",
    alias_bulk_edit: "一括編集",
    alias_bulk_selected: "{{count}}件選択中",
    alias_bulk_enable: "有効化",
    alias_bulk_disable: "無効化",
    alias_bulk_delete: "削除",
    alias_bulk_select_all: "すべて選択",
    alias_format_words: "単語",
    alias_format_uuid: "UUID",
    alias_directory_separator: "区切り文字",
    alias_export_csv: "CSVをエクスポート",
    alias_export_title: "エイリアスをエクスポート",
    alias_export_description:
      "含める項目を選択してください。ファイルはブラウザ内で作成され、当社のサーバーに送信されることはありません。",
    alias_export_format_csv: "CSV(表計算)",
    alias_export_format_json: "JSON",
    alias_export_confirm_description:
      "ダウンロードする内容を確認してください。",
    alias_export_source_aliases: "エイリアス",
    alias_export_source_domain_addresses: "カスタムドメインのアドレス",
    alias_export_source_directories: "ディレクトリ",
    alias_export_source_ghost: "ゴーストエイリアス",
    alias_export_source_count: "{{count}} 件",
    alias_export_choose_columns: "列を選択（{{count}} 件選択中）",
    alias_export_hide_columns: "列を隠す",
    alias_export_include_label: "含める項目",
    alias_export_columns_button: "列",
    alias_export_format_label: "ファイル形式",
    alias_export_column_address: "アドレス",
    alias_export_column_display_name: "表示名",
    alias_export_column_note: "メモ",
    alias_export_column_websites: "ウェブサイト",
    alias_export_column_enabled: "有効",
    alias_export_column_created_at: "作成日",
    alias_export_column_directory: "ディレクトリ",
    alias_export_column_domain: "ドメイン",
    alias_export_column_auto_create: "自動作成",
    alias_export_column_color: "色",
    alias_export_column_expires_at: "有効期限",
    alias_export_warning_title: "このファイルは暗号化されていません",
    alias_export_warning_body:
      "開いた人は、含まれるすべてのエイリアス、メモ、ウェブサイトを読むことができます。パスワードマネージャーか暗号化されたドライブに保管してください。",
    alias_export_summary: "{{files}} に {{count}} 件のエントリ。",
    alias_export_download: "ダウンロード",
    alias_export_incomplete:
      "{{total}} 件中 {{loaded}} 件のエイリアスしか読み込まれていません。エイリアスを再読み込みしてからもう一度お試しください。",
    alias_export_undecryptable:
      "{{count}} 件のエイリアスを復号できなかったため、含まれていません。",
    alias_export_undecryptable_ghost:
      "{{count}} 件のゴーストエイリアスを復号できなかったため、含まれていません。",
    alias_export_load_failed:
      "ディレクトリまたはゴーストエイリアスを読み込めませんでした。",
    alias_export_failed:
      "エイリアスをエクスポートできませんでした。何もダウンロードされていません。",
    alias_import_csv: "エイリアスをインポート",
    alias_import_progress: "{{total}}件中{{current}}件をインポート中...",
    alias_import_done: "{{count}}件のエイリアスをインポートしました。",
    alias_import_skipped: "{{skipped}}件スキップしました（非対応ドメイン）。",
    alias_import_title: "エイリアスをインポート",
    alias_import_drop_hint:
      "CSV、テキストリスト、JSONエクスポートのいずれかをここにドロップするか、ファイルを選択してください",
    alias_import_choose_file: "ファイルを選択",
    alias_import_preview_title: "プレビュー",
    alias_import_will_import: "インポート対象",
    alias_import_already_exists: "既に存在します",
    alias_import_unsupported_domain: "非対応のドメイン",
    alias_import_skip_existing: "既存をスキップ",
    alias_import_update_existing: "無効な場合は再度有効化",
    alias_import_confirm: "{{count}}件のエイリアスをインポート",
    alias_import_summary_created: "{{count}}件インポート済み",
    alias_import_summary_re_enabled: "{{count}}件を再度有効化しました",
    alias_import_summary_skipped: "{{count}}件は既に存在しました",
    alias_import_summary_invalid: "{{count}}件が無効",
    alias_import_summary_unselected: "{{count}}件は未選択",
    alias_import_summary_failed: "{{count}}件失敗しました",
    alias_import_failed_hint:
      "アドレスがすでに使用されている場合 (別の Aster Mail アカウントでの使用を含む)、過去に使用されていた場合、またはプランのエイリアス上限に達している場合は、インポートできません。",
    alias_import_error_no_aliases:
      "このファイルにインポート可能なエイリアスが見つかりませんでした。",
    alias_import_protonpass_encrypted_error:
      "このProton Passのエクスポートは暗号化されています。Proton Passで「暗号化なしでエクスポート」を使用してから、再度インポートしてください。",
    alias_import_target_domain: "インポート先",
    alias_import_invalid: "無効",
    alias_import_col_address: "アドレス",
    alias_import_col_status: "ステータス",
    alias_pref_section: "設定",
    alias_pref_default_domain: "既定のドメイン",
    alias_pref_default_domain_desc:
      "新しいエイリアスを作成する際に使用するドメインです。",
    alias_pref_sender_format: "送信者の表示形式",
    alias_pref_sender_format_desc:
      "エイリアスにメールが転送される際の送信者名の表示方法です。",
    alias_pref_sender_via: "名前 via メール",
    alias_pref_sender_at: "名前 - メール at ドメイン",
    alias_pref_readable_reverse: "リバースエイリアスに送信者を含める",
    alias_pref_readable_reverse_desc:
      "新しいリバースエイリアスに送信者のアドレスを使用し、誰がメールしてきたか一目で分かるようにします。",
    alias_pref_always_expand: "常にエイリアスの詳細を表示",
    alias_pref_always_expand_desc:
      "歯車アイコンの後ろに隠さず、既定でエイリアスの設定パネル全体を表示します。",
    alias_pref_unsubscribe_action: "配信停止ボタンの動作",
    alias_pref_unsubscribe_action_desc:
      "転送されたメールで配信停止ボタンをクリックしたときの動作です。",
    alias_pref_unsubscribe_preserve: "元のポリシーを使用",
    alias_pref_unsubscribe_disable_alias: "エイリアスを無効化",
    alias_pref_unsubscribe_block_contact: "送信者をブロック",
    alias_pref_disabled_response: "ブロックしたメールへの応答",
    alias_pref_disabled_response_desc:
      "ブロックした送信者からメールが届いたときや、無効にしたエイリアスやアドレスにメールが送られたときの動作です。",
    alias_pref_disabled_ignore: "無言で無視",
    alias_pref_disabled_reject: "拒否（バウンス）",
    alias_pref_delete_action: "エイリアスを削除するとき",
    alias_pref_delete_action_desc:
      "削除したエイリアスをゴミ箱に移動する（30日間復元可能）か、すぐに削除するかを選択します。",
    alias_pref_sender_format_info:
      "転送メールで送信者名がどのように表示されるか。",
    alias_pref_readable_reverse_info:
      "オンにすると、逆引きエイリアスのアドレスに送信者のメールアドレスが含まれ、誰からのメールか一目でわかります。",
    alias_pref_always_expand_info:
      "各エイリアスの設定パネルを歯車アイコンに隠さず、常に自動で表示します。",
    alias_pref_unsubscribe_action_info:
      "転送メールで配信停止ボタンを押したときの動作。",
    alias_pref_disabled_response_info:
      "無視を選ぶと、送信者には何も通知されません。ブロックした送信者のメールは、迷惑メールへの移動など、ブロック設定に従って処理されます。無効にしたエイリアスやアドレス宛てのメールは破棄されます。拒否を選ぶと、メールは受け取りを拒否され、送信者には配信できなかったことが通知されます。",
    alias_pref_delete_action_info:
      "ゴミ箱に移動すると、削除したエイリアスは30日間復元できます。すぐに削除すると完全に削除されます。",
    alias_pref_delete_trash: "ゴミ箱に移動",
    alias_pref_delete_immediate: "すぐに削除",
    alias_activity_title: "アクティビティ（過去14日間）",
    alias_activity_received: "{{count}}件受信",
    alias_activity_forwarded: "{{count}}件転送",
    alias_activity_blocked: "{{count}}件ブロック",
    alias_activity_empty: "まだアクティビティがありません",
    alias_transfer: "エイリアスを移譲",
    alias_transfer_title: "エイリアスを移譲",
    alias_transfer_warning:
      "移譲すると、このエイリアスにアクセスできなくなります。",
    alias_transfer_recipient_label: "受取人のメールアドレス",
    alias_transfer_recipient_placeholder: "user@astermail.org",
    alias_transfer_confirm: "移譲",
    alias_transfer_success: "エイリアスを移譲しました。",
    low_network_mode_section_title: "パフォーマンス",
    low_network_mode_label: "低ネットワークモード",
    low_network_mode_description:
      "プロフィール写真、ファビコン、外部画像、メールの先読みをスキップします。すべてのメールはプレーンテキストで表示されます。低速または従量制の接続で便利です。",
    low_network_mode_active_banner: "低ネットワークモードが有効です",
    info_saved_images_title: "保存された画像とは",
    info_saved_images_description:
      "メッセージを開くと、Aster はその画像を暗号化してこのデバイスに保存します。そのため、もう一度開いても送信者に接続しません。消去するとこのデバイスの空き容量が増えますが、メールは削除されません。画像を含むメッセージを次に開いたときに、画像が再度ダウンロードされます。",
    info_low_network_mode_title: "低ネットワークモードでは何が行われますか？",
    info_low_network_mode_description:
      "低速または従量制の接続でもAsterを使えるよう、不要なネットワークリクエストをすべてブロックします。プロフィール写真、送信者のロゴ、ドメインのファビコン、メール内の外部画像、メールの先読み、カスタムフォント、添付ファイルのプレビュー、通知音をオフにします。すべてのメールはプレーンテキストで表示され、メールのスレッドは4件までに制限されます。2GやSave-Data接続では、低ネットワークモードが自動的にオンになります。URLに ?low_bandwidth=1 を付けてオンにすることもできます。",
    fam_org_tab_overview: "概要",
    fam_org_tab_members: "メンバー",
    fam_org_tab_groups: "グループ",
    fam_org_tab_activity: "アクティビティ",
    fam_org_tab_filters: "フィルター",
    fam_org_tab_domains: "ドメイン",
    fam_org_tab_security: "セキュリティ",
    fam_org_tab_retention: "データ保持",
    fam_org_groups_name_placeholder: "グループ名",
    fam_org_groups_prefix_placeholder: "プレフィックス",
    fam_org_groups_domain_placeholder: "ドメインを選択",
    fam_org_groups_create: "作成",
    fam_org_groups_info_title: "組織グループ",
    fam_org_groups_info_desc:
      "グループは複数のメンバーを1つの共有アドレスにまとめます。グループのアドレス宛てに送信されたメールは、所属する全メンバーに配信されます。family@ や parents@ のような共有受信トレイに便利です。メールプレフィックスは任意です。",
    fam_org_groups_prefix_hint:
      "グループのメールアドレスを割り当てるには、プレフィックスを入力してください",
    fam_org_groups_address_preview: "グループアドレス: ",
    fam_org_groups_address_in_use:
      "そのアドレスはすでにエイリアスまたは別のグループで使用されています",
    fam_org_groups_empty_title: "グループはまだありません",
    fam_org_groups_empty_desc:
      "グループを作成して、複数の家族メンバーへ一度にメールを振り分けましょう。",
    fam_org_groups_has_email_title: "メールアドレスあり",
    fam_org_member_groups_empty_title: "グループはまだありません",
    fam_org_member_groups_empty_desc:
      "まだどのグループにも追加されていません。",
    fam_org_groups_default_domain: "@your-domain.com",
    fam_org_groups_delete: "グループを削除",
    fam_org_groups_no_members: "メンバーがいません。",
    fam_org_groups_add_someone: "メンバーを追加",
    fam_org_groups_remove: "削除",
    fam_org_groups_remove_from_group: "グループから削除",
    fam_org_groups_select_member: "メンバーを選択...",
    fam_org_groups_add: "追加",
    fam_org_groups_cancel: "キャンセル",
    fam_org_groups_add_member: "メンバーを追加",
    fam_org_groups_delete_title: "グループを削除しますか？",
    fam_org_groups_delete_body:
      "このグループを完全に削除し、所属する全メンバーを除外します。この操作は元に戻せません。",
    fam_org_groups_delete_confirm: "グループを削除",
    fam_org_groups_created: "グループを作成しました",
    fam_org_groups_deleted: "グループを削除しました",
    fam_org_groups_member_added: "メンバーを追加しました",
    fam_org_groups_member_removed: "メンバーを削除しました",
    fam_org_groups_load_failed: "グループを読み込めませんでした",
    fam_org_groups_members_load_failed: "メンバーを読み込めませんでした",
    fam_org_groups_create_failed: "グループを作成できませんでした",
    fam_org_groups_delete_failed: "グループを削除できませんでした",
    fam_org_groups_remove_failed: "メンバーを削除できませんでした",
    fam_org_groups_add_failed: "メンバーを追加できませんでした",
    fam_org_groups_search_placeholder: "メンバーを検索...",
    fam_org_groups_no_available: "追加できるメンバーがいません",
    fam_org_event_member_joined: "メンバーが参加しました",
    fam_org_event_member_removed: "メンバーを削除しました",
    fam_org_event_member_left: "メンバーが退出しました",
    fam_org_event_admin_transferred: "管理者を移譲しました",
    fam_org_event_group_created: "グループを作成しました",
    fam_org_event_group_deleted: "グループを削除しました",
    fam_org_event_filter_created: "フィルターを作成しました",
    fam_org_event_domain_shared: "ドメインを共有しました",
    fam_org_event_retention_updated: "保持設定を更新しました",
    fam_org_event_security_policy_updated: "セキュリティを更新しました",
    fam_org_event_invite_sent: "招待を送信しました",
    fam_org_event_invite_revoked: "招待を取り消しました",
    fam_org_event_storage_updated: "ストレージを更新しました",
    fam_org_event_security_notify_sent: "2FA のリマインダーを送信しました",
    fam_org_activity_someone: "誰か",
    fam_org_activity_member_joined: "{{target}} が家族に参加しました",
    fam_org_activity_member_joined_generic: "メンバーが参加しました",
    fam_org_activity_member_removed: "{{actor}} が {{target}} を削除しました",
    fam_org_activity_member_removed_generic:
      "{{actor}} がメンバーを削除しました",
    fam_org_activity_member_left: "{{target}} が家族から退出しました",
    fam_org_activity_member_left_generic: "メンバーが退出しました",
    fam_org_activity_admin_transferred:
      "{{actor}} が管理者権限を {{target}} に移譲しました",
    fam_org_activity_admin_transferred_generic:
      "{{actor}} が管理者権限を移譲しました",
    fam_org_activity_group_created: "{{actor}} がグループを作成しました",
    fam_org_activity_group_deleted: "{{actor}} がグループを削除しました",
    fam_org_activity_filter_created: "{{actor}} がフィルターを作成しました",
    fam_org_activity_domain_shared:
      "{{actor}} が {{target}} とドメインを共有しました",
    fam_org_activity_domain_shared_generic:
      "{{actor}} がドメインを共有しました",
    fam_org_activity_retention_updated:
      "{{actor}} が保持ポリシーを更新しました",
    fam_org_activity_security_policy_updated:
      "{{actor}} がセキュリティポリシーを更新しました",
    fam_org_activity_security_notify_sent:
      "{{actor}} がメンバーに 2FA のリマインダーを送信しました",
    fam_org_activity_invite_sent: "{{actor}} が {{target}} を招待しました",
    fam_org_activity_invite_sent_generic: "{{actor}} が招待を送信しました",
    fam_org_activity_invite_revoked:
      "{{actor}} が {{target}} の招待を取り消しました",
    fam_org_activity_invite_revoked_generic: "{{actor}} が招待を取り消しました",
    fam_org_activity_storage_updated:
      "{{actor}} が {{target}} のストレージを更新しました",
    fam_org_activity_storage_updated_generic:
      "{{actor}} がストレージを更新しました",
    fam_org_activity_events: "{{count}} 件のイベント",
    fam_org_activity_events_plural: "{{count}} 件のイベント",
    fam_org_activity_search_placeholder: "アクティビティを検索...",
    fam_org_activity_all_events: "すべてのイベント",
    fam_org_activity_empty_title: "アクティビティはまだありません",
    fam_org_activity_empty_desc:
      "メンバーの参加、セキュリティの変更、管理操作がここに表示されます。",
    fam_org_activity_cat_member_joins: "メンバーの参加",
    fam_org_activity_cat_security_changes: "セキュリティの変更",
    fam_org_activity_cat_filter_updates: "フィルターの更新",
    fam_org_activity_cat_domain_sharing: "ドメインの共有",
    fam_org_activity_cat_storage_changes: "ストレージの変更",
    fam_org_activity_cat_invite_activity: "招待のアクティビティ",
    fam_org_activity_load_more: "さらに読み込む",
    fam_org_activity_load_failed: "アクティビティを読み込めませんでした",
    fam_org_filter_field_from: "送信者",
    fam_org_filter_field_to: "受信者",
    fam_org_filter_field_domain: "ドメイン",
    fam_org_filter_field_subject: "件名",
    fam_org_filter_field_ip: "送信者 IP",
    fam_org_filter_action_trash: "ゴミ箱へ移動",
    fam_org_filter_action_block: "ブロック",
    fam_org_filter_action_archive: "アーカイブ",
    fam_org_filter_action_tag: "タグ付け",
    fam_org_filter_action_redirect: "リダイレクト",
    fam_org_filter_disable: "フィルターを無効化",
    fam_org_filter_enable: "フィルターを有効化",
    fam_org_filter_delete: "フィルターを削除",
    fam_org_filters_heading: "組織全体のフィルター",
    fam_org_filters_info_title: "組織全体のフィルター",
    fam_org_filters_info_desc:
      "ファミリーの受信メール用のルールです。Aster Mailはこれらのルールを保存しますが、メッセージには適用しません。",
    fam_org_filters_new: "新しいフィルター",
    fam_org_filters_subtitle:
      "Aster Mailはこれらのフィルターを保存しますが、メッセージには適用しません。",
    fam_org_filters_modal_title: "新しい組織全体のフィルター",
    fam_org_filters_modal_desc:
      "Aster Mailはこのフィルターを保存しますが、メッセージには適用しません。",
    fam_org_filters_name_label: "フィルター名",
    fam_org_filters_name_placeholder: "例：スパムドメインをブロック",
    fam_org_filters_condition_label: "条件",
    fam_org_filters_condition_info_title: "条件",
    fam_org_filters_condition_info_desc:
      "受信メールのどの部分（送信者、受信者、件名、ドメイン、送信者 IP）を照合するかと、検索する値を選択します。Aster Mailはこのフィルターを保存しますが、メッセージには適用しません。",
    fam_org_filters_field_from_option: "送信者（from）",
    fam_org_filters_field_to_option: "受信者（to）",
    fam_org_filters_field_domain_option: "ドメイン",
    fam_org_filters_field_subject_option: "件名",
    fam_org_filters_field_ip_option: "送信者 IP",
    fam_org_filters_value_placeholder: "値、ドメイン、キーワード...",
    fam_org_filters_action_label: "アクション",
    fam_org_filters_action_info_title: "アクション",
    fam_org_filters_action_info_desc:
      "条件に一致したメールの処理方法：ゴミ箱へ移動、送信者をブロック、アーカイブ、タグ付け、または別のアドレスへリダイレクトします。Aster Mailはこのフィルターを保存しますが、メッセージには適用しません。",
    fam_org_filters_action_trash_option: "ゴミ箱へ移動",
    fam_org_filters_action_block_option: "送信者をブロック",
    fam_org_filters_action_archive_option: "アーカイブ",
    fam_org_filters_action_tag_option: "タグ付け",
    fam_org_filters_action_redirect_option: "リダイレクト",
    fam_org_filters_cancel: "キャンセル",
    fam_org_filters_create: "フィルターを作成",
    fam_org_filters_empty_title: "組織全体のフィルターはありません",
    fam_org_filters_empty_desc:
      "ファミリープラン用に保存したフィルターがここに表示されます。",
    fam_org_filters_created: "フィルターを作成しました",
    fam_org_filters_deleted: "フィルターを削除しました",
    fam_org_filters_load_failed: "フィルターを読み込めませんでした",
    fam_org_filters_create_failed: "フィルターを作成できませんでした",
    fam_org_filters_update_failed: "フィルターを更新できませんでした",
    fam_org_filters_delete_failed: "フィルターを削除できませんでした",
    fam_org_domains_subtitle:
      "カスタムドメインを共有して、家族メンバーがそのドメインでエイリアスを作成できるようにします。",
    fam_org_domains_loading: "読み込み中...",
    fam_org_domains_empty_title: "この家族にはカスタムドメインがありません",
    fam_org_domains_empty_desc:
      "カスタムドメインを使うと、家族メンバーが自分の @yourdomain.com アドレスから送信できます。",
    fam_org_domains_add_domain: "ドメインを追加",
    fam_org_domains_verified: "検証済み",
    fam_org_domains_unverified: "未検証",
    fam_org_domains_owned_by: "{{name}} が所有",
    fam_org_domains_share: "共有",
    fam_org_domains_share_enabled_title: "メンバーと共有",
    fam_org_domains_share_disabled_title:
      "共有を有効にするにはまず DKIM を検証してください",
    fam_org_domains_add_member_placeholder: "メンバーを追加...",
    fam_org_domains_add_btn: "追加",
    fam_org_domains_done: "完了",
    fam_org_domains_shared_with: "現在の共有先",
    fam_org_domains_revoke: "取り消し",
    fam_org_domains_shared: "ドメインを共有しました",
    fam_org_domains_revoked: "ドメインの共有を取り消しました",
    fam_org_domains_share_failed: "ドメインを共有できませんでした",
    fam_org_domains_revoke_failed: "ドメインの共有を取り消せませんでした",
    fam_org_domains_load_failed: "ドメインを読み込めませんでした",
    fam_org_2fa_banner:
      "{{count}} 人のメンバーが二要素認証を有効にしていません",
    fam_org_2fa_banner_plural:
      "{{count}} 人のメンバーが 2FA を有効にしていません",
    fam_org_2fa_send_reminder: "リマインダーを送信",
    fam_org_2fa_sending: "送信中...",
    fam_org_2fa_reminder_sent: "リマインダーを送信しました",
    fam_org_2fa_reminder_sent_toast:
      "{{count}} 人のメンバーにリマインダーを送信しました",
    fam_org_2fa_reminder_rate_limited:
      "リマインダーは最近すでに送信されています。次回は24時間後に送信できます。",
    fam_org_2fa_reminder_failed: "リマインダーを送信できませんでした",
    fam_org_2fa_dismiss: "閉じる",
    fam_org_2fa_summary:
      "{{total}} 人中 {{withCount}} 人のメンバーが 2FA を有効にしています",
    fam_org_sec_require_2fa: "二段階認証を必須にする",
    fam_org_sec_require_2fa_desc:
      "アカウントにアクセスするには、すべてのメンバーが 2FA を有効にする必要があります",
    fam_org_sec_require_2fa_info_title: "二段階認証を必須にする",
    fam_org_sec_require_2fa_info_desc:
      "メンバーは二段階認証の設定を求められ、設定するまでメールボックスにアクセスできません。すべての家族プランで強く推奨されます。",
    fam_org_sec_active: "有効",
    fam_org_sec_grace: "新規メンバーの猶予期間",
    fam_org_sec_grace_desc: "参加後に 2FA が強制されるまでの日数",
    fam_org_sec_grace_info_title: "新規メンバーの猶予期間",
    fam_org_sec_grace_info_desc:
      "新しく参加したメンバーが 2FA が必須になる前にアカウントを使用できる日数です。参加時に即座に必須とするには 0 に設定します。",
    fam_org_sec_days: "日",
    fam_org_sec_max_sessions: "メンバーあたりの最大アクティブセッション数",
    fam_org_sec_max_sessions_desc:
      "同時にサインインできるデバイス数を制限します。制限なしの場合は空欄にします。",
    fam_org_sec_max_sessions_info_title:
      "メンバーあたりの最大アクティブセッション数",
    fam_org_sec_max_sessions_info_desc:
      "メンバーが同時にサインインできるデバイスまたはブラウザの最大数です。制限を超えると、最も古いセッションがサインアウトされます。",
    fam_org_sec_no_limit: "制限なし",
    fam_org_sec_sessions: "セッション",
    fam_org_sec_auto_signout: "自動サインアウトまでの時間",
    fam_org_sec_auto_signout_desc:
      "N 時間操作がない場合にメンバーをサインアウトします。",
    fam_org_sec_auto_signout_info_title: "自動サインアウトまでの時間",
    fam_org_sec_auto_signout_info_desc:
      "操作がないまま指定した時間が経過すると、メンバーを自動的にサインアウトし、再度サインインするよう求めます。タイムアウトしないようにするには空欄にします。",
    fam_org_sec_never: "なし",
    fam_org_sec_hours: "時間",
    fam_org_sec_saving: "保存中...",
    fam_org_sec_loading: "読み込み中...",
    fam_org_sec_compliance: "メンバーのコンプライアンス",
    fam_org_sec_2fa_badge: "2FA",
    fam_org_sec_no_2fa_badge: "2FA なし",
    fam_org_sec_imap_badge: "IMAP",
    fam_org_sec_session_count: "{{count}} 件のアクティブなセッション",
    fam_org_sec_session_count_plural: "{{count}} 件のアクティブセッション",
    fam_org_sec_no_sessions: "アクティブなセッションはありません",
    fam_org_sec_last_seen: "最終アクセス {{time}}",
    fam_org_sec_never_signed_in: "サインインしたことがありません",
    fam_org_sec_load_failed: "セキュリティ設定を読み込めませんでした",
    fam_org_sec_save_failed: "変更を保存できませんでした",
    fam_org_ret_intro:
      "メールが完全に削除されるまでゴミ箱とスパムに残る日数を設定します。空欄にすると、ファミリープランは期限を設定しません。期限は「すべてのメンバーに強制」がオンの場合にのみ適用されます。",
    fam_org_ret_loading: "読み込み中...",
    fam_org_ret_trash: "ゴミ箱",
    fam_org_ret_trash_hint: "ゴミ箱のメールを自動削除",
    fam_org_ret_trash_info:
      "メッセージはゴミ箱に移動してから指定した日数が過ぎると完全に削除されます。",
    fam_org_ret_spam: "スパム",
    fam_org_ret_spam_hint: "スパムを自動削除（デフォルト30日）",
    fam_org_ret_spam_info:
      "スパム内のメッセージは指定した日数の経過後に削除されます。ほとんどのプロバイダーはデフォルトで30日です。",
    fam_org_ret_sent: "送信済み",
    fam_org_ret_sent_hint: "保存されますが、強制されません",
    fam_org_ret_sent_info:
      "Aster Mailはこの期限を保存しますが、これによって送信済みメールを削除することはありません。",
    fam_org_ret_all_mail: "すべてのメール",
    fam_org_ret_all_mail_hint: "保存されますが、強制されません",
    fam_org_ret_all_mail_info:
      "Aster Mailはこの期限を保存しますが、これによってメールを削除することはありません。",
    fam_org_ret_off: "オフ",
    fam_org_ret_days: "日",
    fam_org_ret_enforce: "すべてのメンバーに強制",
    fam_org_ret_enforce_info_title: "すべてのメンバーに強制",
    fam_org_ret_enforce_info_desc:
      "この設定がオンの場合、ゴミ箱とスパムの期限はご自身のアカウントに適用され、Aster Mailはメンバーに承認を求めます。期限は、メンバーが承認してから7日後に始まります。オフの場合、Aster Mailは期限を保存しますが、どのアカウントにも適用しません。",
    fam_org_ret_enforce_on_desc:
      "オンです。ゴミ箱とスパムの期限は、ご自身のアカウントと、承認したメンバーに適用されます。",
    fam_org_ret_enforce_off_desc:
      "オフです。Aster Mailはこれらの期限を保存しますが、どのアカウントにも適用しません。",
    fam_org_ret_saving: "保存中...",
    fam_org_ret_confirm_title: "すべてのメンバーに保持を強制しますか？",
    fam_org_ret_confirm_body:
      "ゴミ箱とスパムにあるこれらの期限より古いメールは、ご自身のアカウントから完全に削除されます。誰かがファミリープランに参加すると、Aster Mailはその人に期限の承認を求め、期限は7日後にその人のアカウントで始まります。削除されたメールは復元できません。",
    fam_org_ret_confirm_cancel: "キャンセル",
    fam_org_ret_confirm_action: "すべてのメンバーに強制",
    fam_org_ret_load_failed: "保持設定を読み込めませんでした",
    fam_org_ret_save_failed: "変更を保存できませんでした",
    controlled_by_family_admin: "ファミリー管理者が管理しています",
    fam_consent_title: "メンバーの同意が必要",
    fam_consent_body:
      "この変更はファミリープラン全体が対象です。{{count}}人のメンバーに同意リクエストが送信されます。すべてのメンバーが承認するまで変更は反映されません。",
    fam_consent_cancel: "キャンセル",
    fam_consent_send: "同意リクエストを送信",
    fam_consent_sent_toast: "すべてのメンバーに同意リクエストを送信しました",
    fam_consent_send_failed: "同意リクエストを送信できませんでした",
    fam_consent_banner: "ファミリー管理者の変更が承認を待っています: {{count}}",
    fam_consent_member_title: "管理者の同意リクエスト",
    fam_consent_member_from: "{{name}}からのリクエスト",
    fam_consent_member_accept: "承認",
    fam_consent_member_decline: "拒否",
    fam_consent_member_accepted_toast: "変更が承認されました",
    fam_consent_member_declined_toast: "変更が拒否されました",
    family_rule_join:
      "このファミリープランでは、ゴミ箱とスパムの古いメールが完全に削除されます。参加すると、お使いのアカウントにこの期限を適用することに同意したことになります。",
    family_rule_line: "{{name}}: {{value}}",
    family_rule_not_set: "ファミリープランによる期限の設定なし",
    family_rule_changed:
      "ファミリーの削除ルールが変更されました。続ける前に新しい期限を確認してください。",
    family_rule_claim_title: "ファミリーの削除ルールを確認",
    family_rule_claim_body:
      "このファミリープランでは、ゴミ箱とスパムの古いメールが完全に削除されます。続けると、新しいアカウントにこの期限を適用することに同意したことになります。",
    family_rule_claim_accept: "同意して続ける",
    fam_rule_question_title: "ファミリープランの削除ルール",
    fam_rule_question_body:
      "ファミリーの管理者がゴミ箱とスパムのメールに期限を設定しました。承認すると、この期限より古いメールは、承認から7日後以降、アカウントから完全に削除されます。すでにあるメールも対象です。",
    fam_rule_question_earlier:
      "以前に承認した期限は、新しい期限を承認してから7日後まで適用されます。",
    fam_rule_question_decline:
      "拒否すると、ご自身で設定した期限のみが適用されます。ファミリーの期限より短い場合は、メールがより早く削除されます。",
    fam_rule_accepted_toast: "削除ルールを承認しました",
    fam_rule_declined_toast:
      "削除ルールを拒否しました。ご自身の期限が適用されます。",
    fam_rule_wait_title: "削除ルールは{{date}}に開始します",
    fam_rule_wait_body:
      "この期限を承認しました。{{date}}以降、ゴミ箱とスパムの古いメールは、このルールに従ってアカウントから完全に削除されます。",
    fam_rule_wait_note:
      "キャンセルすると、このルールは開始されず、現在アカウントに適用されている期限がそのまま続きます。その期限はファミリーの期限より短い場合があり、その場合メールはより早く削除されます。",
    fam_rule_decline_waiting:
      "拒否すると、以前に承認したルールは開始されず、現在アカウントに適用されている期限がそのまま続きます。その期限はファミリーの期限より短い場合があり、その場合メールはより早く削除されます。",
    fam_rule_wait_cancel: "ルールをキャンセル",
    fam_rule_canceled_toast: "削除ルールをキャンセルしました",
    fam_rule_decline_keeps:
      "拒否した場合、以前に承認した期限がそのまま適用されます。",
    fam_rule_decline_legacy:
      "このアカウントには、すでにファミリープランの期限が適用されています。拒否すると、代わりにご自身の期限が適用されます。ファミリーの期限より短い場合があり、その場合はメールがより早く削除されます。",
    fam_rule_declined_earlier_toast:
      "削除ルールを拒否しました。以前に承認した期限がそのまま適用されます。",
    fam_consent_retention_warning:
      "この変更が適用されると、ゴミ箱とスパムにある新しい期限より古いメールは、すでにあるメールも含めてアカウントから完全に削除されます。削除は、変更が適用されてから7日後に始まります。",
    fam_consent_retention_binds:
      "この変更が適用されると、以前に拒否した場合でも、ゴミ箱とスパムに関するファミリーの期限が適用されます。その場合、その期限より古いメールはアカウントから完全に削除されます。",
    fam_consent_not_enforced:
      "{{name}}: この設定は保存されますが、Aster Mailによる強制は行われません。",
    fam_consent_filter_not_enforced:
      "このフィルターは保存されますが、Aster Mailは受信メールに適用しません。",
    fam_consent_unknown_title: "ファミリープランの変更リクエスト",
    fam_consent_unreadable:
      "Aster Mailはこの変更の詳細を表示できないため、承認できません。拒否することはできます。",
    fam_consent_filter_type: "種類",
    fam_consent_filter_allow: "許可",
    fam_consent_filter_scope: "適用対象",
    fam_consent_filter_scope_all: "ファミリー全員",
    fam_consent_filter_scope_members: "メンバーのみ",
    fam_consent_answer_failed:
      "回答を保存できませんでした。もう一度お試しください。",
    fam_consent_change: "{{name}}: {{old}}から{{new}}に変更",
    fam_consent_note: "管理者からのメモ: {{note}}",
    fam_consent_withdrawn:
      "このリクエストは取り下げられました。回答は不要です。",
    fam_consent_changed:
      "このリクエストは変更されました。内容を確認して、もう一度回答してください。",
    fam_consent_gone:
      "このリクエストはすでに処理されたか、期限が切れています。",
    fam_consent_imap: "IMAPとSMTPのアクセス",
    fam_consent_forwarding: "外部アドレスへの転送をブロック",
    fam_ret_member_answers:
      "メンバーの回答: 承認 {{accepted}}、回答待ち {{waiting}}、拒否 {{declined}}",
    fam_ret_save_withdraws:
      "ここで変更を保存すると、この期限に関する未回答の同意リクエストが取り下げられます。",
    fam_org_event_consent_request_cancelled: "同意リクエストの取り下げ",
    fam_org_activity_consent_request_cancelled:
      "{{actor}} の操作の後、同意の依頼が取り下げられました",
    fam_ret_unsaved_consent: "変更を保存するにはメンバーの同意が必要です",
    fam_ret_request_consent: "同意をリクエスト",
    fam_consent_retention_desc:
      "すべてのメンバーアカウントに影響するデータ保持ポリシーを更新",
    fam_consent_filter_create_desc:
      "組織の全メンバー向けのフィルタールールを追加",
    fam_consent_filter_enable_desc:
      "組織の全メンバー向けのフィルタールールを有効化",
    fam_consent_security_desc:
      "すべてのメンバーアカウントに影響するセキュリティポリシーを更新",
    fam_org_member_storage_updated: "ストレージを更新しました",
    fam_org_member_save: "保存",
    fam_org_member_cancel: "キャンセル",
    fam_org_member_no_2fa: "2FA なし",
    fam_org_member_last_seen: "最終アクセス {{time}}",
    fam_org_member_pool_remaining: "プールに {{count}} GB 残っています",
    fam_org_time_never_seen: "未ログイン",
    fam_org_time_just_now: "たった今",
    fam_org_time_minutes: "{{count}} 分前",
    fam_org_time_hour: "{{count}} 時間前",
    fam_org_time_hours: "{{count}} 時間前",
    fam_org_time_yesterday: "昨日",
    fam_org_time_days: "{{count}} 日前",
    fam_org_time_month: "{{count}} か月前",
    fam_org_time_months: "{{count}} か月前",
    fam_org_time_year: "{{count}} 年前",
    fam_org_time_years: "{{count}} 年前",
    fam_org_time_today: "今日",
    fam_org_time_one_day_ago: "1 日前",
    fam_org_grace_banner:
      "ファミリープランは {{date}} に期限切れになります。アクセスを維持するには更新してください",
    fam_org_grace_banner_expired:
      "ファミリープランは {{date}} に期限切れになりました。アクセスを回復するには更新してください",
    fam_org_grace_banner_soon:
      "ファミリープランはまもなく期限切れになります。アクセスを維持するには更新してください",
    fam_org_cancelled_banner:
      "ファミリープランはキャンセルされました。メンバーはアクセスできなくなります",
    fam_org_manage_billing: "請求を管理",
    fam_org_heading: "ファミリー",
    fam_org_status_active: "有効",
    fam_org_status_expiring: "期限切れ間近",
    fam_org_status_expired: "期限切れ",
    fam_org_status_cancelled: "キャンセル済み",
    fam_org_members_count:
      "{{max}} 席中 {{used}} 席を使用中 · 空き {{count}} 席",
    fam_org_members_count_plural:
      "{{max}} 席中 {{used}} 席使用中 · 空き {{seats}} 席",
    fam_seats_breakdown:
      "メンバー {{members}} 人、招待 {{invites}} 件、予約アドレス {{reserved}} 件",
    fam_org_setting_up: "ファミリープランを設定しています...",
    fam_org_refresh: "更新",
    fam_org_checklist_title: "ファミリープランを始めましょう",
    fam_org_checklist_subscribe: "ファミリープランに登録する",
    fam_org_checklist_invite: "最初のメンバーを招待する",
    fam_org_checklist_security: "セキュリティ設定を確認する",
    fam_org_back_to_family: "ファミリー",
    fam_org_section_people: "メンバー",
    fam_org_section_controls: "管理",
    fam_org_meter_seats: "シート",
    fam_org_meter_assigned: "割り当て済みストレージ",
    fam_org_unassigned_value: "未割り当て {{size}}",
    fam_org_you_manage: "このプランを管理しています",
    fam_org_you_are_member: "このプランのメンバーです",
    fam_org_leave_desc: "このファミリープランから自分のアカウントを外す",
    fam_org_invite_title: "招待する",
    fam_org_row_members_desc: "ユーザーを招待してストレージを管理します",
    fam_org_row_kids_desc: "子ども用のアドレスを作成します",
    fam_org_row_shared_desc: "複数のメンバーが使えるメールボックス",
    fam_org_row_groups_desc: "複数のメンバーに配信されるアドレス",
    fam_org_row_filters_desc: "すべてのメンバーのメールに適用されるルール",
    fam_org_row_domains_desc: "メンバーと共有するカスタムドメイン",
    fam_org_row_security_desc: "2 要素認証とサインインの要件",
    fam_org_row_retention_desc: "ファミリーのメールを保存する期間",
    fam_org_row_activity_desc: "ファミリープランの最近の変更",
    fam_org_n_members: "メンバー {{count}} 人",
    fam_org_n_members_one: "メンバー {{count}} 人",
    fam_org_n_members_other: "メンバー {{count}} 人",
    fam_org_n_invites: "招待 {{count}} 件",
    fam_org_n_invites_one: "招待 {{count}} 件",
    fam_org_n_invites_other: "招待 {{count}} 件",
    fam_org_n_reserved: "予約済みアドレス {{count}} 件",
    fam_org_n_reserved_one: "予約済みアドレス {{count}} 件",
    fam_org_n_reserved_other: "予約済みアドレス {{count}} 件",
    fam_org_assigned_of_total: "{{total}} 中 {{used}} を割り当て済み",
    fam_org_stat_members: "メンバー",
    fam_org_stat_storage_used: "使用中のストレージ",
    fam_org_stat_unassigned: "未割り当て",
    fam_org_stat_seats_available: "{{count}} 席の空き",
    fam_org_stat_seats_available_plural: "残り {{count}} 席",
    fam_org_stat_pending: "{{count}} 件保留中",
    fam_org_stat_of_total: "合計 {{total}} 件中",
    fam_org_preview_more: "他 {{count}} 人",
    fam_org_preview_owner: "オーナー",
    fam_org_preview_manage: "管理",
    fam_org_summary_security: "セキュリティ",
    fam_org_summary_checking: "コンプライアンスを確認しています...",
    fam_org_summary_all_2fa: "全メンバーが2FAを設定済み",
    fam_org_summary_partial_2fa:
      "{{total}} 人中 {{compliant}} 人が2FAを設定済み",
    fam_org_seats_full_notice:
      "2席すべてが使用中です。最大6人まで利用できるファミリープランにアップグレードしてください。",
    fam_org_upgrade: "アップグレード",
    fam_org_manage_billing_plan: "請求とプラン変更を管理",
    fam_org_no_members_title: "メンバーがまだいません",
    fam_org_no_members_desc:
      "このファミリープランを共有する人を招待してください",
    fam_org_members_info_title: "メンバー",
    fam_org_members_info_desc:
      "ファミリープランの全メンバーです。各メンバーはそれぞれ独立した暗号化アカウントを持ちます。オーナーは、メンバーの招待、各メンバーのストレージ割り当ての設定、オーナー権限の譲渡、メンバーの削除を行えます。",
    fam_org_add_member: "メンバーを追加",
    fam_org_gb: "GB",
    fam_org_revoke_link_first: "先に既存のリンクを取り消してください",
    fam_org_storage_used_label: "{{size}} 使用中",
    fam_org_storage_remaining_label: "残り {{size}}",
    fam_org_invite_cancel: "キャンセル",
    fam_org_invite_allocated: "{{count}} GB 割り当て済み",
    fam_org_invite_sent_ago: "{{time}} に送信",
    fam_org_wizard_welcome: "ファミリープランへようこそ",
    fam_org_wizard_setup_desc: "ファミリープラン設定ウィザード",
    fam_org_wizard_storage_summary:
      "{{storage}} の共有ストレージ - 最大 {{count}} 人まで",
    fam_org_wizard_feat_members: "メンバー",
    fam_org_wizard_feat_members_desc:
      "最大 {{count}} 人を招待し、メンバーごとのストレージを設定",
    fam_org_wizard_feat_security: "セキュリティ",
    fam_org_wizard_feat_security_desc:
      "2FAの必須化、セッション制限、転送のブロック",
    fam_org_wizard_feat_groups: "グループ",
    fam_org_wizard_feat_groups_desc: "複数のメンバーに一度にメールを振り分け",
    fam_org_wizard_feat_filters: "フィルター",
    fam_org_wizard_feat_filters_desc:
      "組織全体のブロック、アーカイブ、タグ付けルール",
    fam_org_wizard_feat_domains: "ドメイン",
    fam_org_wizard_feat_domains_desc: "メンバー間でカスタムドメインを共有",
    fam_org_wizard_feat_retention: "保持期間",
    fam_org_wizard_feat_retention_desc:
      "ゴミ箱、迷惑メール、古いメールを自動削除",
    fam_org_wizard_not_now: "後で",
    fam_org_wizard_get_started: "始める",
    fam_org_wizard_invite_title: "最初のメンバーを招待する",
    fam_org_wizard_invite_desc: "参加用のリンクを記載したメールが届きます。",
    fam_org_wizard_member_placeholder: "member@example.com",
    fam_org_wizard_storage_label: "このメンバーのストレージ",
    fam_org_wizard_pool_remaining: "プールに {{count}} GB 残っています",
    fam_org_wizard_back: "戻る",
    fam_org_wizard_skip: "今はスキップ",
    fam_org_wizard_send_invite: "招待を送信",
    fam_org_wizard_done_title_sent:
      "招待を送信しました。プランを確認しましょう。",
    fam_org_wizard_done_title: "ファミリープランを確認しましょう",
    fam_org_wizard_done_desc_sent:
      "{{email}} に招待を送信しました。受諾期限は7日間です。",
    fam_org_wizard_done_desc:
      "上のタブから設定できる項目をすべてご紹介します。",
    fam_org_wizard_invite_sent_to: "{{email}} に招待を送信しました",
    fam_org_wizard_grid_security: "セキュリティ",
    fam_org_wizard_grid_security_desc:
      "全メンバーに2FAを必須化し、セッション制限を設定",
    fam_org_wizard_grid_groups: "グループ",
    fam_org_wizard_grid_groups_desc:
      "複数のメンバーに振り分ける共有受信トレイを作成",
    fam_org_wizard_grid_filters: "フィルター",
    fam_org_wizard_grid_filters_desc:
      "送信者をブロックし、全メンバーの受信トレイにルールを適用",
    fam_org_wizard_grid_domains: "ドメイン",
    fam_org_wizard_grid_domains_desc:
      "カスタムドメインを共有し、メンバーがそこから送信できるように設定",
    fam_org_wizard_grid_retention: "保持期間",
    fam_org_wizard_grid_retention_desc:
      "ゴミ箱、迷惑メール、送信済みメールの自動削除スケジュールを設定",
    fam_org_wizard_grid_activity: "アクティビティログ",
    fam_org_wizard_grid_activity_desc:
      "招待、削除、ポリシー変更など、すべての管理操作を確認",
    fam_org_wizard_done: "完了",
    fam_org_plan_upgraded: "プランをアップグレードしました",
    fam_org_invalid_email: "有効なメールアドレスを入力してください",
    fam_org_invalid_storage: "1 GB 以上のストレージ容量を入力してください",
    fam_org_invite_revoked_toast: "招待を取り消しました",
    fam_org_member_removed_toast: "メンバーを削除しました",
    fam_org_admin_transferred_toast: "管理者権限を譲渡しました",
    title: "設定",
    general: "一般",
    account: "アカウント",
    appearance: "外観",
    security: "セキュリティ",
    security_description: "プライバシーとセキュリティの設定",
    notifications: "通知",
    notifications_denied_help:
      "ブラウザが通知をブロックしています。ブラウザのサイト設定でオンにしてください。",
    preferences: "設定",
    compose: "作成",
    templates: "テンプレート",
    feedback: "フィードバック",
    feedback_description: "改善のためのご意見をお聞かせください",
    language: "言語",
    language_description: "お好みの言語を選択してください",
    theme: "テーマ",
    theme_description: "お好みの配色を選択してください",
    theme_light: "ライト",
    theme_dark: "ダーク",
    theme_system: "システム",
    color_theme: "カラーテーマ",
    color_theme_description:
      "アプリのプリセットカラーパレットを選択してください",
    color_theme_default: "デフォルト",
    color_theme_purple: "パープル",
    color_theme_green: "グリーン",
    color_theme_rose: "ローズ",
    color_theme_orange: "オレンジ",
    color_theme_teal: "ティール",
    color_theme_indigo: "インディゴ",
    color_theme_amber: "アンバー",
    color_theme_cyan: "シアン",
    color_theme_slate: "スレート",
    color_theme_aster_blue: "Aster Blue",
    color_theme_lime: "ライム",
    color_theme_fuchsia: "フクシア",
    custom_theme_title: "カスタムテーマ",
    custom_theme_description:
      "自分だけのカラーパレットを作成できます。パレットは端末上に保存されます",
    custom_theme_colors_title: "テーマカラー",
    custom_theme_color_label: "ベースカラー",
    language_format_title: "言語と表示形式",
    custom_theme_active: "現在適用中",
    custom_theme_inactive: "色を選んでカスタムテーマを適用してください",
    custom_theme_role_accent: "アクセント",
    custom_theme_role_accent_hover: "アクセント(ホバー)",
    custom_theme_role_background: "背景",
    custom_theme_role_background_secondary: "背景(セカンダリ)",
    custom_theme_role_sidebar: "サイドバー",
    custom_theme_role_text: "テキスト",
    custom_theme_role_text_secondary: "テキスト(セカンダリ)",
    custom_theme_role_border: "枠線",
    custom_theme_reset_role: "自動に戻す",
    custom_theme_reset_all: "すべて自動に戻す",
    font_choice_title: "フォント",
    font_choice_description: "アプリ全体で使用するフォントを選択してください",
    font_option_default: "Asterデフォルト",
    font_option_system: "システムUI",
    writing_font_title: "作成時のフォント",
    writing_font_description:
      "メールを作成するときに表示されるフォントです。受信者の表示は変わりません。",
    email_font_choice_title: "メールのフォント",
    email_font_choice_description: "メールの表示に使うフォント",
    email_font_option_match_app: "アプリと同じ",
    email_address: "メールアドレス",
    email_address_description: "プライマリメールアドレス",
    display_name: "表示名",
    display_name_description: "受信者に表示される名前",
    signature: "署名",
    signature_description: "メール署名の設定",
    signature_disabled: "無効",
    signature_enabled: "有効",
    signature_custom: "カスタム",
    custom_signature: "カスタム署名",
    time_zone: "タイムゾーン",
    time_zone_description:
      "すべてのデバイスでメールの時刻を表示するときに使うタイムゾーン",
    time_zone_auto: "自動（デバイスのタイムゾーン）",
    time_zone_search_placeholder: "都市または地域を検索",
    time_zone_no_results: "一致するタイムゾーンがありません",
    time_zone_show_all: "すべてのタイムゾーンを表示",
    date_format: "日付形式",
    date_format_description: "日付の表示方法",
    calendar_invitations: "カレンダーの招待",
    calendar_invitations_description:
      "招待をカレンダーに追加するタイミングを選択します",
    calendar_invitations_when_responding: "返信したとき",
    calendar_invitations_on_open: "招待を開いたとき",
    week_starts_on: "週の始まり",
    week_starts_on_description:
      "日付ピッカーと Aster Calendar で週の始まりにする曜日を選択します",
    density: "表示密度",
    density_description: "アイテムの間隔を調整します",
    density_comfortable: "ゆったり",
    density_compact: "コンパクト",
    auto_save_drafts: "下書きの自動保存",
    auto_save_drafts_description: "作成中に下書きを自動的に保存します",
    desktop_notifications: "デスクトップ通知",
    desktop_notifications_description: "新着メールの通知を受け取ります",
    email_notifications: "メール通知",
    email_notifications_description: "メールのサマリーを受け取ります",
    sound: "サウンド",
    sound_description: "新着メールのサウンドを再生します",
    two_factor_auth: "二要素認証",
    two_factor_auth_description: "セキュリティの追加レイヤーを設定します",
    encryption_keys: "暗号化キー",
    encryption_keys_description: "暗号化キーはメモリに安全に保存されています",
    end_to_end_encryption: "エンドツーエンド暗号化",
    always_on: "常にオン",
    your_encryption_key: "あなたのOpenPGPキー",
    key_fingerprint: "確認コード",
    external_key_title: "独自の OpenPGP キー",
    external_key_description:
      "ほかのアプリで使っているキーを読み込みます。Aster Mail はこのキーで暗号化されたメールを読むために使用し、公開すると Aster 外のユーザーもキーを見つけられます。",
    external_key_none: "キーは読み込まれていません。",
    external_key_import: "キーを読み込む",
    external_key_import_title: "OpenPGP キーを読み込む",
    external_key_import_description:
      "秘密鍵を含むファイルを選択してください。キーがこのデバイスから送信される前に、Aster Mail はアカウントのキーでキーを暗号化します。",
    external_key_file_label: "キーファイル",
    external_key_choose_file: "ファイルを選択",
    external_key_passphrase_label: "キーのパスフレーズ",
    external_key_passphrase_hint:
      "キーにパスフレーズがある場合は、ここに入力してください。Aster Mail はパスフレーズを保存しません。",
    external_key_check: "続ける",
    external_key_review_title: "キーを確認",
    external_key_review_description:
      "キーを読み込む前に、以下の内容を確認してください。",
    external_key_algorithm: "アルゴリズム",
    external_key_expiry: "有効期限",
    external_key_never_expires: "無期限",
    external_key_expires_on: "{{date}} に期限切れ",
    external_key_expires_soon:
      "このキーは {{date}} に期限切れになります。暗号化されたメールを引き続き受け取るには、キーを作成したアプリで有効期限を延長してから、ここでキーを置き換えてください。",
    external_key_expires_soon_short: "まもなく期限切れ",
    external_key_warning_rsa_2048:
      "このキーは 2048 ビット RSA を使用しており、現在の推奨基準を下回っています。より強力なキーの作成を検討してください。",
    external_key_changes_title: "Aster Mail はキーに次の変更を加えます。",
    external_key_change_preferences:
      "送信者が強力な暗号化を使うように、アルゴリズムの優先設定を更新します。",
    external_key_change_user_id: "{{address}} をキーに追加します。",
    external_key_change_attributes: "キーに添付された写真を削除します。",
    external_key_change_certifications:
      "ほかのユーザーによる署名を削除します。",
    external_key_change_user_ids_removed:
      "期限切れまたは失効した ID を削除します。",
    external_key_change_subkeys_removed: "無効なサブキーを削除します。",
    external_key_replace_warning:
      "キーを置き換えると、現在のキーは削除されます。古いキーで暗号化されたメールは、すべてのデバイスで読めなくなります。",
    external_key_imported: "キーを読み込みました",
    external_key_your_key: "読み込んだキー",
    external_key_published: "公開中",
    external_key_not_published: "非公開",
    external_key_publish_label: "外部の送信者向けに公開",
    external_key_publish_description:
      "{{address}} を検索した Aster 外のユーザーはこのキーを見つけ、あなた宛てのメールの暗号化に使用します。",
    external_key_stop_publishing: "公開を停止",
    external_key_published_toast: "キーを公開しました",
    external_key_unpublished_toast: "キーの公開を停止しました",
    external_key_replace: "キーを置き換える",
    external_key_delete: "キーを削除",
    external_key_delete_title: "読み込んだキーを削除しますか？",
    external_key_delete_message:
      "外部の送信者がこのキーで暗号化したメールは、すべてのデバイスで読めなくなります。この操作は元に戻せません。",
    external_key_deleted_toast: "キーを削除しました",
    external_key_devices_not_ready:
      "一部のデバイスではまだこのキーを使用できません。これらのデバイスで Aster Mail をアップデートしてから、もう一度お試しください。",
    external_key_device_row: "{{platform}}、最終アクティブ {{date}}",
    external_key_needs_reimport:
      "Aster Mail はこのデバイスで読み込んだキーを開けません。このキーで暗号化されたメールを引き続き読むには、キーをもう一度読み込んでください。",
    external_key_needs_upgrade:
      "独自のキーを読み込むには、先にパスワードを変更してください。変更すると、この機能に必要なキー形式にアカウントがアップグレードされます。",
    external_key_open_password_settings: "パスワード設定を開く",
    external_key_export_public: "公開鍵をエクスポート",
    external_key_device_android: "Android",
    external_key_device_ios: "iOS",
    external_key_device_desktop: "デスクトップアプリ",
    external_key_device_web: "Web",
    external_key_device_bridge: "Aster Bridge",
    external_key_device_other: "その他のデバイス",
    external_key_uid_mismatch:
      "このキーには {{address}} が含まれていないため、公開されていません。公開するには、キーを作成したアプリでこのアドレスを含むユーザー ID を追加してから、キーをもう一度インポートしてください。",
    external_key_error_unreadable:
      "Aster Mail はこのファイルを読み取れません。OpenPGP 秘密鍵を含むファイルを選択してください。",
    external_key_error_read_file:
      "Aster Mail はこのファイルを開けません。もう一度お試しください。",
    external_key_error_not_private:
      "このファイルには公開鍵が含まれています。秘密鍵を含むファイルを選択してください。",
    external_key_error_unsupported_version:
      "Aster Mail はこのキーのバージョンに対応していません。バージョン 4 のキーを使用してください。",
    external_key_error_unsupported_algorithm:
      "Aster Mail は RSA キーと Curve25519 キーに対応しています。このキーは別のアルゴリズムを使用しています。",
    external_key_error_weak_rsa:
      "この RSA キーは 2048 ビット未満です。より強力なキーを使用してください。",
    external_key_error_stub_key:
      "このキーには秘密部分の一部が含まれていません。スマートカードに保存している場合は、完全なコピーをエクスポートしてください。",
    external_key_error_passphrase_required:
      "このキーにはパスフレーズがあります。続けるにはパスフレーズを入力してください。",
    external_key_error_wrong_passphrase: "パスフレーズが正しくありません。",
    external_key_error_expired:
      "このキーは期限切れです。キーを作成したアプリで有効期限を延長してから、もう一度読み込んでください。",
    external_key_error_revoked: "このキーは失効しているため、読み込めません。",
    external_key_revocation_saved:
      "失効を保存しました。鍵は公開されなくなりました。",
    external_key_error_invalid_signature: "このキーの自己署名が無効です。",
    external_key_error_weak_signature:
      "このキーは弱いハッシュアルゴリズムで署名されています。SHA-256 以上で署名し直してください。",
    external_key_error_no_encryption_subkey:
      "このキーにはメールを暗号化できるサブキーがありません。",
    external_key_error_fingerprint_changed:
      "Aster Mail はフィンガープリントを変更せずにこのキーを準備できません。別のキーをお試しください。",
    external_key_error_exists:
      "読み込んだキーがすでにあります。別のキーを使用するには、置き換えてください。",
    external_key_error_generic: "問題が発生しました。もう一度お試しください。",
    key_publish_step_up_title: "パスワードを確認",
    key_publish_step_up_renewal_description:
      "暗号化キーが更新されました。新しいキーを公開して暗号化メールを受け取れるようにするには、パスワードを入力してください。",
    key_publish_step_up_external_description:
      "キーを公開して他のユーザーが見つけられるようにするには、パスワードを入力してください。",
    key_publish_step_up_repair_description:
      "アカウントの ID キーを更新してキーの更新を完了するには、パスワードを入力してください。",
    protection_change_step_up_description:
      "この変更を行うには、パスワードを確認してください。",
    key_publish_step_up_confirm: "キーを公開",
    external_key_error_step_up:
      "キーを公開するには、パスワードを確認してもう一度お試しください。",
    external_key_error_file_too_large:
      "このファイルは 1 MB を超えています。キーだけが含まれるファイルを選択してください。",
    external_key_error_rsa_too_large:
      "この RSA キーは 4096 ビットを超えています。Aster Mail が対応する RSA キーは 4096 ビットまでです。",
    external_key_error_invalid_key_material:
      "このキーの秘密部分が公開部分と一致しないため、ファイルが破損している可能性があります。キーを改めてエクスポートしてから、もう一度お試しください。",
    external_key_error_no_user_id:
      "このキーには有効なユーザー ID がありません。キーを作成したアプリでユーザー ID を追加してから、もう一度読み込んでください。",
    external_key_error_aster_key:
      "これは Aster Mail がアカウント用に作成したキーです。別のアプリで作成したキーを読み込んでください。",
    external_key_error_bad_challenge:
      "確認リクエストの有効期限が切れました。もう一度お試しください。",
    external_key_error_bad_signature:
      "このキーがあなたのものであることを Aster Mail で確認できませんでした。正しいキーファイルを選択したか確認してから、もう一度お試しください。",
    external_key_error_not_available:
      "お使いのアカウントでは、独自のキーを読み込む機能を利用できません。",
    external_key_error_account_changed:
      "キーの保存中にアカウントが切り替わりました。使用するアカウントに戻してから、もう一度お試しください。",
    external_key_error_key_changed:
      "読み込んだキーが別のデバイスで変更されました。このウインドウを閉じて、もう一度お試しください。",
    external_key_error_stop_publishing:
      "Aster Mail でキーの公開を停止できませんでした。もう一度お試しください。",
    external_key_revocation_confirm_title: "失効したキーを保存しますか？",
    external_key_revocation_confirm_message:
      "このファイルは読み込んだキーを失効させます。保存すると Aster Mail はキーの公開を停止し、ほかのユーザーはこのキーで新しいメールを暗号化して送れなくなります。受信済みのメールは引き続き読めます。",
    external_key_revocation_confirm: "失効を保存",
    external_key_loading: "キーの設定を読み込んでいます",
    external_key_expired_short: "期限切れ",
    info_fingerprint_title: "このコードは何ですか?",
    info_fingerprint_description:
      "暗号化キーから作成された短いコードです。メールをやり取りする相手がこのコードを自分側のコードと照合して一致すれば、お互いのメッセージが非公開で改ざんされていないことを確認できます。",
    info_active_key_title: "有効なキー",
    info_active_key_description:
      "Aster はこのキーでメールを暗号化し、署名します。以前のキーも保存されるため、過去のメッセージも読めます。",
    copy_fingerprint: "確認コードをコピー",
    copy_public_key: "公開鍵をコピー",
    view_public_key: "公開鍵を表示",
    failed_download_codes:
      "リカバリーコードをダウンロードできませんでした。もう一度お試しください。",
    export_keys: "キーとリカバリーコードのエクスポート",
    recovery_codes: "リカバリーコード",
    changes_saved_automatically: "変更は自動的に保存されます",
    reset: "リセット",
    behavior: "動作",
    behavior_description: "アプリの動作をカスタマイズします",
    developer: "開発者",
    developer_description: "開発ツールとデバッグ情報",
    updates: "アップデート",
    updates_description:
      "アプリのアップデートを確認し、自動アップデートを設定します",
    updates_check_now: "アップデートを確認",
    updates_checking: "アップデートを確認しています...",
    updates_up_to_date: "最新バージョンです",
    updates_check_failed:
      "アップデートを確認できませんでした。しばらくしてからもう一度お試しください。",
    updates_install_failed:
      "アップデートをインストールできませんでした。もう一度お試しいただくか、astermail.org/download から最新版をダウンロードしてください。",
    updates_available: "アップデートがあります: {{version}}",
    updates_current_version: "現在のバージョン: {{version}}",
    updates_install_and_restart: "インストールして再起動",
    updates_installing: "アップデートをダウンロード中... {{percent}}%",
    updates_downloading: "アップデートをダウンロード中...",
    updates_last_checked: "最終確認: {{when}}",
    updates_never_checked: "未確認",
    updates_auto_label: "アップデートを自動的に確認",
    updates_auto_description:
      "Aster Mail が新しいバージョンを探し、インストールできるときにお知らせします。",
    updates_release_notes: "リリースノート",
    updates_banner_title: "Aster Mail {{version}} が利用できます",
    updates_banner_action: "今すぐインストール",
    updates_unsupported: "アップデートは OS またはブラウザが管理します",
    updates_dismiss: "あとで",
    updates_card_preparing: "アップデートを準備中",
    updates_card_preparing_detail: "ダウンロードを開始しています",
    updates_card_downloading: "Aster Mail {{version}} をダウンロード中",
    updates_card_size: "{{downloaded}} / {{total}}",
    updates_card_installing: "アップデートをインストール中",
    updates_card_installing_detail: "まもなく Aster Mail が再起動します。",
    updates_card_failed: "アップデートをインストールできませんでした",
    updates_card_failed_detail: "接続を確認してもう一度お試しください。",
    updates_card_available_detail:
      "インストールを完了するために Aster Mail が再起動します。",
    updates_time_left_moment: "まもなく完了",
    updates_time_left_seconds: "残り約 {{seconds}} 秒",
    updates_time_left_minutes: "残り約 {{minutes}} 分",
    updates_try_again: "再試行",
    updates_whats_new: "新機能",
    billing: "請求",
    billing_description: "サブスクリプションと支払い方法の管理",
    undo_send: "送信取り消し",
    undo_send_description:
      "メールが送信されるまでの待機時間を設定して、送信を取り消せるようにします",
    blocked: "ブロック済み",
    blocked_description: "ブロックした送信者の管理",
    accessibility: "アクセシビリティ",
    encryption: "暗号化",
    aliases_and_domains: "エイリアスとドメイン",
    ghost_aliases: "ゴーストエイリアス",
    snooze: "スヌーズ",
    mail_management: "メール管理",
    change_appearance: "Asterの外観を変更",
    security_settings: "セキュリティ設定",
    login_alerts_sessions_title: "サインインアラートとセッション",
    manage_security_description:
      "アカウントのセキュリティと認証の設定を管理します",
    session_timeout: "セッションタイムアウト",
    session_timeout_disabled: "セッションタイムアウトは無効です",
    timeout_duration: "タイムアウト時間",
    timeout_logout_description:
      "この時間操作がないとサインアウトされ、再度サインインする必要があります。",
    login_alerts: "サインインアラート",
    login_alerts_description: "新しいサインインの通知を受け取ります",
    recent_sign_ins: "最近のサインイン",
    no_sign_in_history: "サインイン履歴はまだありません",
    external_link_warnings: "外部リンクの警告",
    unsubscribe_confirm: "配信停止の確認",
    unsubscribe_confirm_enabled: "送信者の配信停止ページを開く前に確認する",
    unsubscribe_confirm_disabled: "配信停止ページを確認なしで開きます",
    external_link_warning_enabled:
      "メール内の外部リンクを開く前に警告を表示します",
    external_link_warning_disabled: "リンクは確認なしで直接開きます",
    ipfs_attachment_storage: "IPFS添付ファイルストレージ",
    ipfs_enabled_description:
      "添付ファイルはAsterのプライベートIPFSストアに保存されます",
    ipfs_disabled_description:
      "添付ファイルをAsterのプライベートIPFSストアに保存",
    forward_secrecy: "前方秘匿性",
    forward_secrecy_disable_title: "前方秘匿性をオフにしますか？",
    forward_secrecy_disable_message:
      "新しいメッセージでローテーション鍵が使われなくなるため、後から漏えいした鍵でより多くのメールが復号される可能性があります。いつでもオンに戻せます。",
    login_alerts_disable_title: "サインインアラートをオフにしますか？",
    login_alerts_disable_message:
      "新しいデバイスがアカウントにサインインしたときのメールが届かなくなります。",
    turn_off_action: "オフにする",
    forward_secrecy_enabled_description:
      "キーは{{frequency}}ごとにローテーションされます",
    forward_secrecy_disabled_description:
      "セキュリティ強化のために暗号化キーを自動的にローテーションします",
    forward_secrecy_setup_failed:
      "前方秘匿性を有効にできませんでした。接続を確認してやり直してください。",
    current_key_status: "現在のキーの状態",
    age: "経過時間",
    fingerprint: "フィンガープリント",
    pgp_key_checking: "PGP鍵を確認しています...",
    pgp_key_found: "PGP鍵が見つかりました",
    pgp_key_not_found: "PGP鍵は登録されていません",
    pgp_key_discovered_via: "{source} 経由で検出",
    key_rotation_interval: "キーローテーション間隔",
    key_history_limit: "キー履歴の上限",
    key_history_description:
      "古いキーは古いメールの復号のために保持されます。完全な履歴を保持するには無制限に設定してください。",
    rotate_keys_now: "今すぐキーをローテーション",
    rotate_keys_description:
      "暗号化キーを手動でローテーションします。古いメールは引き続き読めます。",
    rotate_keys_button: "更新",
    password: "パスワード",
    change_password: "パスワードを変更",
    change_password_description: "アカウントのパスワードを変更します",
    password_last_updated: "最終更新日: {{date}}",
    current_password: "現在のパスワード",
    new_password: "新しいパスワード",
    confirm_new_password: "新しいパスワードの確認",
    enter_current_password: "現在のパスワードを入力",
    enter_new_password: "新しいパスワードを入力",
    confirm_new_password_placeholder: "新しいパスワードを確認",
    passwords_do_not_match: "パスワードが一致しません",
    password_min_length: "パスワードは8文字以上である必要があります",
    password_max_length: "パスワードは128文字未満である必要があります",
    user_not_found: "ユーザーが見つかりません",
    session_expired_sign_in:
      "セッションが期限切れです。再度サインインしてください。",
    current_password_incorrect: "現在のパスワードが正しくありません",
    failed_change_password:
      "パスワードを変更できませんでした。もう一度お試しください。",
    plan_badge_star: "Star",
    plan_badge_nova: "Nova",
    plan_badge_supernova: "Supernova",
    plan_badge_aria: "{{plan}} 加入者",
    plan_badge_thanks: "{{plan}} をご利用いただきありがとうございます。",
    alias_reencrypt_failed:
      "エイリアスの一つを安全に再暗号化できなかったため、パスワードは変更されていません。該当のエイリアスを削除してから再度お試しいただくか、サポートまでお問い合わせください。",
    contact_reencrypt_failed:
      "連絡先の一つを安全に再暗号化できなかったため、パスワードは変更されていません。該当の連絡先を削除してから再度お試しいただくか、サポートまでお問い合わせください。",
    password_change_client_upgrade_required:
      "このバージョンの Aster Mail ではパスワードを変更できません。最新バージョンに更新してから、もう一度お試しください。",
    password_change_reencryption_incomplete:
      "一部のエイリアスの再暗号化が完了しなかったため、パスワードは変更されませんでした。もう一度お試しいただき、解決しない場合はサポートにご連絡ください。",
    password_change_fingerprint_mismatch:
      "このセッションは別のネットワークまたはブラウザで開始されたため、Aster Mail はパスワードを変更しませんでした。変更するには、サインアウトしてから再度サインインし、もう一度お試しください。",
    password_change_identity_continuity_required:
      "変更すると以前のメッセージに必要な暗号鍵が削除されるため、Aster Mail はパスワードを変更しませんでした。もう一度試すには、サインアウトしてから再度サインインし、パスワードを変更してください。",
    password_change_data_not_carried:
      "暗号化されたデータの一部を引き継げなかったため、Aster Mail はパスワードを変更しませんでした。失われたデータはありません。もう一度試すには、サインアウトして再度サインインし、パスワードを変更してください。",
    password_change_vault_changed:
      "パスワードの変更中に別のデバイスで暗号鍵が変更されたため、Aster Mail はパスワードを変更しませんでした。もう一度お試しください。",
    password_change_code_hint:
      "任意。承認済みの Guard デバイスでは、認証アプリのコードを入力すると、保留せずにすぐ変更が適用されます。",
    password_change_vault_out_of_date:
      "パスワードが別のデバイスで変更されたため、このセッションは最新ではありません。パスワードを変更するには、サインアウトしてから現在のパスワードで再度サインインしてください。",
    update_password: "パスワードを更新",
    updating: "更新中...",
    password_change_encrypted_data_warning:
      "パスワード変更時にラベル、署名、テンプレートが再暗号化されます。この処理中に接続が切れると、そのデータは復元できません。",
    password_change_background_reencrypt_failed:
      "パスワードは変更されましたが、送信済みメールと設定の一部の再暗号化が完了していません。メールや設定が読めない場合はサポートにご連絡ください。",
    previous_password: "以前のパスワード",
    password_change_sent_mail_locked:
      "パスワードが変更されました。{{count}} 件の送信済みメールは以前のパスワードで暗号化されており、更新されませんでした。ロックを解除するには、受信トレイ上部のバナーで「データを復元」を選択してください。",
    password_changed_signing_out:
      "パスワードを変更しました。サインアウトしています...",
    password_changed_success: "パスワードを変更しました",
    session_security: "セッションセキュリティ",
    browsers_and_devices: "ブラウザとデバイス",
    session_privacy_description:
      "プライバシーのため、セッションの詳細やデバイス情報は追跡しません",
    sign_out_everywhere: "他のすべてのデバイスからサインアウト",
    signing_out: "サインアウト中...",
    sign_out_description:
      "他のすべてのデバイスとブラウザからサインアウトされます",
    sign_out_everywhere_confirm:
      "他のすべての場所からサインアウトしますか？他のすべてのアクティブなセッションが終了します。",
    sign_out_everywhere_success:
      "他の{{count}}件のセッションからサインアウトしました",
    failed_sign_out:
      "他のセッションからサインアウトできませんでした。もう一度お試しください。",
    active_now: "現在アクティブ",
    minutes_ago: "{{count}}分前",
    hours_ago: "{{count}}時間前",
    days_ago: "{{count}}日前",
    this_device: "このデバイス",
    signed_in_date: "{{date}}にサインイン",
    sign_out: "サインアウト",
    sign_out_all_other: "他のすべてのセッションからサインアウト",
    sign_out_session_confirm: "このセッションからサインアウトしますか？",
    no_active_sessions: "アクティブなセッションが見つかりません",
    failed_load_sessions:
      "セッションを読み込めませんでした。もう一度お試しください。",
    failed_load_security_status:
      "セキュリティ設定を読み込めませんでした。もう一度お試しください。",
    load_more_sessions: "さらに{{count}}件のセッションを表示",
    two_fa_enabled: "有効（残りバックアップコード{{count}}個）",
    two_fa_add_security: "2FAでセキュリティの追加レイヤーを設定します",
    basics_section_title: "基本",
    two_step_verification: "二段階認証",
    two_step_verification_description:
      "パスワードに加えて確認コードを要求することをお勧めします。",
    authenticator_app: "2FA認証アプリ",
    enable_2fa: "2FAを有効にする",
    setup_2fa: "設定する",
    notifications_configure: "通知の受信方法とタイミングを設定します",
    notifications_enabled: "通知が有効です",
    notifications_blocked: "通知がブロックされています",
    notifications_not_supported: "サポートされていません",
    permission_required: "権限が必要です",
    notifications_enabled_description:
      "新着メールのデスクトップ通知を受信します",
    notifications_blocked_description:
      "ブラウザの設定で通知を有効にしてください",
    notifications_unsupported_description:
      "お使いのブラウザは通知をサポートしていません",
    permission_required_description: "通知を受信するには権限を許可してください",
    channels: "チャンネル",
    desktop: "デスクトップ",
    show_desktop_notifications: "デスクトップ通知を表示",
    blocked_by_browser: "ブラウザによりブロックされています",
    blocked_by_os: "システムの通知設定でオンにしてください",
    open_system_notification_settings: "設定を開く",
    sound_new_notifications: "新しい通知のサウンドを再生",
    badge_count_setting: "未読バッジ",
    badge_count_setting_description: "アプリアイコンに未読件数を表示します",
    push: "プッシュ",
    push_subscribe_failed:
      "通知はオンですが、バックグラウンド配信を設定できませんでした。Aster Mail を開いている間だけ通知が届きます。",
    push_notifications_description: "モバイルでプッシュ通知を受信します",
    events: "イベント",
    new_emails: "新着メール",
    new_email_description: "新しいメールを受信したとき",
    replies: "返信",
    replies_description: "誰かがあなたのメールに返信したとき",
    toast_position: "通知の表示位置",
    toast_position_description: "通知ポップアップが画面のどこに表示されるか",
    toast_position_top: "上部",
    toast_position_top_right: "右上",
    toast_position_middle: "中央",
    toast_position_bottom_right: "右下",
    toast_position_top_left: "左上",
    toast_position_bottom_left: "左下",
    toast_duration: "通知の表示時間",
    toast_duration_description: "通知が画面に表示される時間",
    toast_duration_default: "標準 (2秒)",
    toast_duration_long: "長い (5秒)",
    toast_duration_longer: "さらに長い (10秒)",
    toast_duration_longest: "最長 (20秒)",
    notification_content: "表示内容",
    notification_content_description:
      "新着メールの通知に表示する内容を選択します",
    notification_content_full: "差出人と件名",
    notification_content_sender: "差出人のみ",
    notification_content_hidden: "差出人も件名も表示しない",
    send_test_notification: "テスト通知を送信",
    test_notification_blocked:
      "テストするにはデスクトップ通知を有効にしてください。",
    quiet_hours: "おやすみ時間",
    enable_quiet_hours: "おやすみ時間を有効にする",
    mute_notifications_description: "設定した時間帯の通知をミュートします",
    from: "開始",
    to: "終了",
    behavior_shortcuts: "動作とショートカット",
    mark_as_read: "既読にする",
    mark_as_read_description: "メールを既読にするタイミング",
    emails_per_page: "1ページあたりのメール数",
    emails_per_page_description:
      "受信トレイ、アーカイブ、その他のフォルダーで1ページに表示するメール数",
    continuous_scrolling: "連続スクロール",
    continuous_scrolling_description:
      "ページに分けて表示する代わりに、スクロールに合わせてメールを読み込みます",
    immediately: "すぐに",
    after_1_second: "1秒後",
    after_3_seconds: "3秒後",
    never_manual: "なし（手動のみ）",
    auto_advance: "アーカイブまたは削除後",
    reactions_enabled: "リアクション",
    reactions_enabled_description:
      "絵文字でメッセージにリアクションし、他の人のリアクションを表示します",
    auto_advance_description:
      "読んでいるメールをアーカイブまたは削除した後に開くメール",
    auto_advance_next: "次のメールへ移動",
    auto_advance_previous: "前のメールへ移動",
    auto_advance_back: "メール一覧に戻る",
    reading_pane_position: "閲覧ペインの位置",
    reading_pane_description: "メールのプレビューを表示する場所",
    right_side: "右側",
    bottom: "下部",
    hidden_click_to_open: "非表示（クリックして開く）",
    default_reply: "デフォルトの返信",
    default_reply_description: "メールに返信する際のデフォルトアクション",
    reply_to_sender: "送信者に返信",
    reply_to_all: "全員に返信",
    force_dark_mode_emails: "メールのダークモードを強制",
    force_dark_mode_emails_description:
      "Aster がダークテーマのとき、メールの元のスタイルを上書きしてダークモードでメール内容を表示します",
    translation: "翻訳",
    translate_incoming: "受信メールを翻訳",
    translate_incoming_description:
      "他の言語で書かれたメッセージをお使いの端末で翻訳します。",
    translate_incoming_info:
      "翻訳はセルフホストのモデルを使い、すべてお使いの端末で実行されます。読んだ内容が翻訳サービスに送信されることはありません。",
    translate_off: "オフ",
    translate_ask: "毎回確認",
    translate_always: "常に翻訳",
    translate_my_languages: "読める言語",
    translate_my_languages_description:
      "すでに読める言語です。「毎回確認」モードでは、Aster はこれらの翻訳を提案しません。「常に翻訳」モードでも翻訳しないままにするには、「翻訳しない言語」に追加してください。",
    translate_never_languages: "翻訳しない言語",
    translate_never_languages_description:
      "これらの言語のメールは、どのモードでも翻訳しません。",
    translate_add_language: "言語を追加",
    translate_auto_detected: "お使いのデバイスから自動検出",
    translate_confirm_title: "翻訳を有効にしますか？",
    translate_confirm_description:
      "Aster はデバイス上でメールを翻訳するため、読んだ内容が翻訳サービスに送信されることはありません。ある言語から初めて翻訳するときに、Aster は 20〜55 MB の言語パックをダウンロードし、このデバイスに保存します。パックはいつでも削除できます。",
    translate_confirm_enable: "有効にする",
    translation_packs: "ダウンロード済みの言語パック",
    translation_packs_description:
      "言語パックはこのデバイスに保存されます。空き容量を増やすにはパックを削除してください。その言語を次に翻訳するときに Aster が再度ダウンロードします。",
    translation_packs_empty: "言語パックはまだダウンロードされていません。",
    translation_packs_total: "このデバイスで {{size}} 使用中",
    translation_packs_remove: "削除",
    translation_packs_remove_all: "すべて削除",
    translation_packs_unavailable:
      "このブラウザは言語パックを保存できないため、Aster は翻訳のたびにダウンロードします。",

    block_external_content: "外部コンテンツをブロック",
    block_external_content_description:
      "読み込むことを選択するまで外部コンテンツをブロックします",
    blocking_mode: "ブロックモード",
    blocking_mode_description: "ブロックする外部コンテンツを選択します",
    trackers_only: "トラッカーのみ",
    images_only: "画像のみ",
    images_and_trackers: "画像とトラッカー",
    enable_undo_send: "送信取り消しを有効にする",
    sent_mail: "送信済みメール",
    save_sent_copies: "送信済みメールを保存",
    save_sent_copies_description:
      "送信したメッセージのコピーを送信済みフォルダに保存します。オフにすると、Aster Mail は配信後のメッセージのコピーを保持しません。",
    save_sent_copies_failed:
      "送信済みメールの設定を更新できませんでした。もう一度お試しください。",
    undo_send_delay_description:
      "必要に応じて取り消しできるようにメール送信を遅延させます",
    cancellation_period: "キャンセル期間",
    cancellation_period_description:
      "送信したメールをキャンセルできる時間枠（{{min}}〜{{max}}秒）",
    protected_folders: "保護されたフォルダ",
    protected_folders_description:
      "パスワード保護されたフォルダの動作を設定します",
    folder_lock_mode: "フォルダロックモード",
    folder_lock_mode_description:
      "保護されたフォルダをロックするタイミングを選択します",
    lock_mode_session: "セッション中はロック解除",
    lock_mode_on_leave: "離れるとロック",
    auto_save_recipients_to_contacts: "最近の受信者を連絡先に自動保存",
    auto_save_recipients_to_contacts_description:
      "送信先のメールアドレスを自動的に連絡先として追加します",
    confirmations: "確認",
    confirm_actions_description: "これらの操作の前に確認を求めます",
    confirm_delete: "削除の確認",
    confirm_delete_description: "メールをゴミ箱に移動する前に確認します",
    confirm_permanent_delete: "完全削除の確認",
    confirm_permanent_delete_description:
      "メールを完全に削除する前に確認します",
    confirm_archive: "アーカイブの確認",
    confirm_archive_description: "メールをアーカイブする前に確認します",
    confirm_spam: "スパムの確認",
    confirm_spam_description: "メールをスパムとしてマークする前に確認します",
    advanced: "詳細設定",
    advanced_description: "上級ユーザー向けの設定",
    developer_mode: "開発者モード",
    developer_mode_description:
      "ビルド情報、暗号化ステータス、デバッグツールを含む開発者タブを表示します",
    launch_at_login: "サインイン時に Aster Mail を開く",
    launch_at_login_description:
      "コンピュータにサインインすると Aster Mail が起動するため、アプリを開かなくても新着メールが届きます。",
    start_minimized: "最小化して起動",
    start_minimized_description:
      "サインイン時に開いた Aster Mail は、ウィンドウを表示せずにバックグラウンドで動作します。開くには、通知領域またはメニューバーのアイコンをクリックします。",
    launch_at_login_move_to_applications:
      "サインイン時に Aster Mail を開くには、先に「アプリケーション」フォルダへ移動してください。",
    launch_at_login_reason:
      "新着メールをバックグラウンドで受け取るため、サインイン時に Aster Mail を開きます。",
    close_to_tray: "ウィンドウを閉じても実行を続ける",
    close_to_tray_description:
      "Aster Mail が通知領域に残り、新着メールを受け取り続けます。ウィンドウを閉じたときに終了するには、これをオフにします。",
    hide_dock_on_close: "ウィンドウを閉じたときに Dock から隠す",
    hide_dock_on_close_description:
      "ウィンドウを閉じると、Aster Mail は Dock と App スイッチャーから消え、メニューバーで動作し続けます。再び開くには、メニューバーのアイコンをクリックします。",
    download_location: "ダウンロード先",
    download_location_description:
      "ダウンロードしたファイルを保存するフォルダを選択します。",
    download_location_change: "変更",
    download_location_reset: "リセット",
    download_location_changed:
      "ダウンロードは選択したフォルダに保存されるようになりました。",
    download_location_reset_done:
      "ダウンロードは「ダウンロード」フォルダに保存されるようになりました。",
    download_location_unwritable:
      "このフォルダにはダウンロードを保存できません。別のフォルダを選択してください。",
    download_location_unavailable:
      "このフォルダを利用できないため、利用できるようになるまでダウンロードは「ダウンロード」フォルダに保存されます。",
    time_format: "時刻形式",
    time_format_description: "時刻の表示方法を選択します",
    twelve_hours: "12時間制",
    twenty_four_hours: "24時間制",
    email_view_mode: "メール表示モード",
    email_view_description: "メールをクリックしたときの表示方法を選択します",
    popup: "ポップアップ",
    popup_description: "ドラッグ・リサイズ可能なポップアップで開きます",
    close_popup_on_outside_click: "外側をクリックしてポップアップを閉じる",
    close_popup_on_outside_click_description:
      "メールをポップアップで開いているとき、ポップアップの外側をクリックすると閉じます",
    open_popup_maximized: "ポップアップを全画面で開く",
    open_popup_maximized_description:
      "メールをポップアップで開くとき、ポップアップが画面全体に表示されます",
    split_view: "分割表示",
    split_view_description: "メールリストとプレビューを並べて表示します",
    full_page: "全画面",
    full_page_description: "受信トレイリストなしでメールを全幅で開きます",
    thread_count_position: "スレッド数バッジの位置",
    thread_count_position_description:
      "スレッド数バッジが送信者名に対してどこに表示されるかを選択します",
    thread_count_left: "送信者の左",
    thread_count_right: "送信者の右",
    compose_window_mode: "メール作成ウィンドウのモード",
    compose_window_mode_description:
      "作成ウィンドウのデフォルトの開き方を選択します",
    compose_mode_default: "デフォルト - フローティングポップアップ",
    compose_mode_fullscreen: "常にフルスクリーン",
    compose_mode_minimized: "最小化して開始",
    default_sender_group: "送信",
    default_sender_group_description:
      "新しいメッセージの送信元にするアドレスを選びます。",
    default_sender_title: "既定の送信者",
    default_sender_description:
      "新しいメッセージはこのアドレスから送信されます。返信には、メッセージが届いたアドレスが使われます。",
    default_sender_no_addresses: "ほかのアドレスがありません",
    default_sender_summary: "Used when you start a new message.",
    default_sender_info_title: "How your sender address is chosen",
    default_sender_info_description:
      "New messages start from the address you pick here. You can still change it in the From field while you write. When you reply, Aster uses the address the message was sent to, so your reply comes from the address the sender wrote to.",
    display_address_title: "表示アドレス",
    display_address_description:
      "エイリアスまたはドメインのアドレスをアカウントに表示します。",
    display_address_info:
      "アカウントに表示するエイリアスまたはドメインのアドレスを選択します。サインインには引き続き Aster アドレスを使います。Supernova プランと Family プランで利用できます。",
    display_address_no_addresses:
      "表示アドレスを選ぶには、エイリアスまたはカスタムドメインのアドレスを追加してください。",
    display_address_locked_description:
      "Supernova プランと Family プランで利用できます。",
    display_address_owner_only:
      "表示アドレスを選択できるのは Family プランの所有者のみです。",
    compose_defaults_title: "デフォルトの書式",
    compose_defaults_description:
      "新規メッセージ、返信、転送を書き始めるときの見た目を選択します。",
    compose_default_font_size: "デフォルトの文字サイズ",
    compose_default_font_size_description:
      "新規メッセージはこのサイズで始まります。作成中にサイズを変更することもできます。",
    compose_default_font_color: "デフォルトの文字色",
    compose_default_font_color_description:
      "新規メッセージはこの色で始まります。アプリのテーマに合わせるには、テーマのデフォルトを選択します。",
    compose_default_font_color_picker_label: "デフォルトの文字色を選択",
    compose_default_font_color_theme: "テーマのデフォルト",
    compose_default_font_color_reset: "テーマのデフォルトを使用",
    compose_spellcheck: "スペルチェック",
    compose_spellcheck_description:
      "入力中に件名と本文のスペルミスに下線を表示します。",
    reply_defaults_title: "返信",
    reply_defaults_description: "新しい返信の開始内容を選択します。",
    reply_include_quoted: "引用文を含める",
    reply_include_quoted_description:
      "すべての返信が、入力欄の下に引用された元のメッセージで始まります。",
    reply_prefix_subject: "件名に Re: を追加",
    reply_prefix_subject_description:
      "返信するときに元の件名の前に Re: を付けます。",
    build_info: "ビルド情報",
    release: "リリース",
    build: "ビルド",
    environment: "環境",
    platform: "プラットフォーム",
    crypto_status: "暗号化ステータス",
    vault: "保管庫",
    loaded: "読み込み済み",
    not_loaded: "未読み込み",
    passphrase: "パスワード",
    cached: "キャッシュ済み",
    not_cached: "未キャッシュ",
    key_age: "キーの経過時間",
    wkd: "WKD",
    published: "公開済み",
    not_published: "未公開",
    keyserver: "キーサーバー",
    session_account: "セッションとアカウント",
    user_id: "ユーザーID",
    session_duration: "セッション時間",
    user_agent: "ユーザーエージェント",
    email_statistics: "メール統計",
    total_emails: "メール合計",
    archived: "アーカイブ済み",
    custom_folders: "カスタムフォルダ",
    storage: "ストレージ",
    performance: "パフォーマンス",
    page_load: "ページ読み込み",
    dom_ready: "DOM準備完了",
    js_heap: "JSヒープ",
    screen: "画面",
    viewport: "ビューポート",
    network: "ネットワーク",
    status: "ステータス",
    online: "オンライン",
    connection: "接続",
    speed: "速度",
    latency: "レイテンシ",
    service_worker: "サービスワーカー",
    local_storage: "ローカルストレージ",
    session_storage: "セッションストレージ",
    indexed_db: "IndexedDB",
    actions: "アクション",
    export_debug_report: "デバッグレポートをエクスポート",
    refresh_crypto_status: "暗号化ステータスを更新",
    force_reload: "強制リロード",
    unregister_service_workers: "サービスワーカーの登録を解除",
    clear_cache_reload: "すべてのキャッシュをクリアしてリロード",
    clear_cache_confirm_message:
      "この操作でこのデバイスのキャッシュデータを削除し、Aster Mail を再読み込みします。再度サインインが必要になる場合があります。",
    iconic_sounds: "Iconic Sounds",
    iconic_sounds_description:
      "メールの送信と送信の取り消し、メッセージの作成開始、ファイルの添付、メールのアーカイブや移動、エラーの発生時に Aster のサウンドを再生します。",
    notification_sound: "通知音",
    current_plan: "現在のプラン",
    free: "無料",
    available_plans: "利用可能なプラン",
    current: "現在",
    manage_payment: "支払い管理",
    reactivate: "再有効化",
    manage_plan: "プランを管理",
    manage_plan_description: "サブスクリプションの変更を行います",
    cancel_plan_warning:
      "今回の請求期間の終わりまでプレミアム機能を引き続き使え、その後プランは無料に戻ります。メール、連絡先、設定はそのまま残ります。",
    cancel_plan: "プランをキャンセル",
    billing_history: "請求履歴",
    billing_status_active: "有効",
    billing_status_renews: "{{date}} に更新",
    billing_status_pauses: "{{date}} に一時停止",
    billing_status_lifetime: "永久",
    billing_lifetime_note:
      "このプランは更新されず、今後お支払いは発生しません。変更するには、Aster サポートにお問い合わせください。",
    billing_status_ending: "{{date}} に終了",
    billing_status_attention: "お支払いに確認が必要です",
    billing_member_since: "{{date}} からのメンバー",
    billing_keep_title: "プランを継続する",
    billing_payment_method: "お支払い方法",
    billing_switch_yearly_subtitle: "月額 {{monthly}}、年額 {{yearly}} で請求",
    billing_save_amount: "{{amount}} お得",
    billing_term_heading: "請求期間",
    billing_pay_yearly: "年払い",
    billing_pay_monthly: "月払い",
    billing_billed_yearly_total: "年額 {{amount}} で請求",
    billing_billed_monthly: "毎月請求",
    billing_save_percent: "{{percent}}% お得",
    billing_select_plan_hint: "続けるにはプランを選択してください",
    billing_addon_active: "有効",
    billing_addon_ending: "終了予定",
    billing_addon_ends: "{{date}} に終了",
    billing_add_storage_summary: "{{size}} の容量を追加",
    billing_storage_status_ok: "十分な空き容量があります",
    billing_storage_status_near: "ほぼ満杯",
    billing_storage_status_full: "対応が必要",
    billing_storage_status_full_tip:
      "You have reached the limit for your plan. Upgrade to add more.",
    billing_storage_status_near_tip:
      "You are close to the limit for your plan.",
    billing_upgrade_note: "いつでも解約できます。メールはあなたのものです。",
    billing_thanks_title: "Aster をご支援いただきありがとうございます",
    billing_thanks_body:
      "皆さまのご支援により、小さなチームが Aster を作り続けることができます。",
    billing_thanks_free_title: "Aster をご利用いただきありがとうございます",
    billing_thanks_free_body:
      "小さなチームが丁寧に Aster を作っています。容量やエイリアス、独自ドメインが必要になったら、いつでもアップグレードできます。",
    billing_addons_subtitle: "容量を追加、プランはそのまま",
    billing_support_subtitle: "チームにメッセージを送る",
    billing_upsell_title: "{{name}} でさらに便利に",
    billing_upsell_price: "月額 {{price}} から（年払い）",
    billing_advantages_title_paid: "プランに含まれるもの",
    billing_advantages_title_free: "{{name}} で利用できるもの",
    billing_see_all_features: "{{name}} のすべての機能を見る",
    billing_compare_all_plans_subtitle:
      "個人向けと家族向け、月払いまたは年払い",
    billing_usage_upgrade_hint: "アップグレードして枠を増やす",
    usage_in_use: "{{current}} 件使用中",
    billing_credits_subtitle: "残高とチャージ",
    billing_academic_subtitle: "学校のメールで割引",
    billing_history_empty:
      "請求書はまだありません。初回の請求後にここに表示されます。",
    billing_invoice_count: "{{count}} 件の請求書",
    billing_invoice_count_one: "{{count}} 件の請求書",
    billing_invoice_count_other: "{{count}} 件の請求書",
    billing_addons_active_count: "{{count}} 件有効",
    billing_addons_active_count_one: "{{count}} 件有効",
    billing_addons_active_count_other: "{{count}} 件有効",
    academic_status_none: "未申請",
    academic_status_pending: "確認待ち",
    academic_status_verified: "確認済み",
    billing_plan_heading: "プラン",
    billing_hide_plans: "プランを非表示",
    billing_cancel_notice_title: "プランは解約予定です",
    billing_cancel_notice_body:
      "プランは {{date}} に終了します。その後、アカウントは無料プランに移行します。",
    billing_renewals_heading: "更新",
    billing_amount: "金額",
    billing_desc_payment_failed: "支払いに失敗しました",
    billing_desc_refund_processed: "返金を処理しました",
    billing_desc_payment_disputed:
      "支払いに異議が申し立てられました: {{reason}}",
    billing_desc_crypto_payment:
      "{{plan}}、{{months}}か月分、{{chain}} 上の {{currency}} で支払い",
    billing_desc_crypto_credit:
      "{{plan}}、{{months}}か月分、{{chain}} 上の {{currency}} で入金",
    billing_desc_crypto_prepaid: "{{plan}}、{{months}}か月分、暗号資産で前払い",
    credit_desc_applied_invoice: "請求に適用されました",
    credit_desc_applied_storage: "ストレージアドオンに適用されました",
    credit_desc_applied_subscription_checkout:
      "サブスクリプションの購入に適用されました",
    credit_desc_applied_subscription_payment:
      "サブスクリプションの支払いに適用されました",
    credit_desc_returned_checkout_not_started:
      "支払い手続きを開始できなかったため返却されました",
    credit_desc_returned_checkout_incomplete:
      "支払い手続きが完了しなかったため返却されました",
    credit_desc_returned_payment_failed:
      "遅延した支払いが失敗したため返却されました",
    credit_desc_reversed_invoice_voided:
      "請求が無効になったため取り消されました",
    credit_desc_reversed_refunded:
      "購入が返金または異議申し立てされたため取り消されました",
    credit_desc_referral_commission: "友達のサブスクリプションによる紹介報酬",
    credit_desc_reversal_crypto_overpayment:
      "暗号資産の過払いクレジットの取り消し",
    credit_desc_reversal_prepaid_residual:
      "前払いプラン変更クレジットの取り消し",
    credit_desc_unused_prepaid: "以前のプランの未使用分",
    credit_desc_purchased: "{{amount}} 分のクレジットを購入",
    credit_desc_referral_reversed: "紹介報酬が取り消されました: {{reason}}",
    credit_desc_install_bonus: "デスクトップアプリのインストール特典",
    credit_desc_crypto_overpayment:
      "{{chain}} 上の {{currency}} 過払いクレジット",
    storage_limit_exceeded: "ストレージが満杯です。",
    storage_limit_description:
      "空き容量ができるまで、新着メールの受信は一時停止されます。再び受信するには、メールを削除するか、プランをアップグレードしてください。既存のメールは安全です。",
    cancel_subscription: "サブスクリプションをキャンセル",
    cancel_subscription_description:
      "サブスクリプションは現在の請求期間の終了まで有効です。その後、アカウントは無料プランに移行します。",
    keep_plan: "プランを維持",
    cancelling: "キャンセル中...",
    continue_to_checkout: "お支払いに進む",
    redirect_payment_description:
      "安全な決済プロバイダーにリダイレクトされ、購入が完了します。",
    billing_unavailable:
      "支払いは一時的にご利用いただけません。数分後にもう一度お試しください。",
    checkout_rate_limited:
      "試行回数が多すぎます。1分ほど待ってからもう一度お試しください。",
    checkout_already_active:
      "有効なサブスクリプションがすでにあります。ページを更新すると表示されます。",
    checkout_session_mismatch:
      "このセッションは別のネットワークまたはブラウザで開始されました。サインアウトしてから、もう一度サインインしてお試しください。",
    checkout_family_group_member:
      "すでにファミリーグループに参加しています。新しいグループを作成する前に、現在のグループから退出してください。",
    checkout_family_plan_active:
      "ファミリープランはすでに有効です。ページを更新すると表示されます。",
    checkout_crypto_open_invoice_limit:
      "未処理の暗号資産の請求が多すぎます。いずれかを完了するかキャンセルしてから、もう一度お試しください。",
    checkout_crypto_active_card:
      "暗号資産で支払う前に、カードのサブスクリプションをキャンセルしてください。",
    checkout_unpaid_subscription:
      "前回の請求が未払いです。設定の請求で支払ってから、もう一度お試しください。",
    checkout_pending_cancellation:
      "サブスクリプションはキャンセル予定です。プランを変更する前に、自動更新をオンに戻してください。",
    checkout_duplicate_subscription:
      "このサブスクリプションはすでにご利用中です。ページを更新すると表示されます。",
    checkout_provider_unreachable:
      "決済プロバイダが応答していません。1分ほど待ってからもう一度お試しください。請求は発生していません。",
    checkout_sca_required:
      "この支払いには銀行の確認が必要です。銀行の案内に従ってから、もう一度お試しください。",
    checkout_card_declined:
      "銀行がカードを拒否しました。別のカードを使うか、銀行にお問い合わせください。",
    checkout_collection_failed:
      "支払いを受け取れませんでした。設定の請求でお支払い方法を更新してから、もう一度お試しください。",
    plan_not_available:
      "このプランは現在ご購入いただけません。別のプランを選択するか、後ほど改めてご確認ください。",
    failed_checkout:
      "チェックアウトを開けませんでした。もう一度お試しください。請求内容は変更されていません。",
    failed_billing_portal:
      "請求ポータルを開けませんでした。もう一度お試しください。プランは変更されていません。",
    subscription_cancelled:
      "サブスクリプションをキャンセルしました。請求期間の終了までは引き続き有効です。",
    failed_cancel_subscription:
      "サブスクリプションを解約できませんでした。もう一度お試しください。プランは引き続き有効です。",
    subscription_reactivated: "サブスクリプションを再有効化しました",
    failed_reactivate: "プランを再開できませんでした。もう一度お試しください。",
    payment_failed_warning:
      "前回のお支払い方法への請求が通りませんでした。プランを継続するには、設定の請求からお支払い方法を更新してください。メールには影響ありません。",
    prices_in_usd_note:
      "表示価格は米ドルです。最終金額はチェックアウト時に決定されます。",
    prices_converted_note:
      "価格は米ドルから換算した概算です。換算手数料を含む正確な金額はお支払い時に表示されます。",
    daily: "毎日",
    weekly: "毎週",
    biweekly: "隔週",
    monthly: "毎月",
    unlimited: "無制限",
    test_notification: "テスト通知",
    test_notification_body: "これはAster Mailからのテスト通知です",
    five_minutes: "5分",
    fifteen_minutes: "15分",
    thirty_minutes: "30分",
    one_hour: "1時間",
    two_hours: "2時間",
    four_hours: "4時間",
    eight_hours: "8時間",
    five_keys: "5キー",
    ten_keys: "10キー",
    twenty_five_keys: "25キー",
    auto_lock_after: "{{duration}}の非アクティブ後に自動ロック",
    hours: "{{count}}時間",
    days: "{{count}}日",
    failed_get_auth_data:
      "サインイン情報を読み込めませんでした。もう一度お試しください。",
    downgrade: "ダウングレード",
    upgrade_to: "{{name}}にアップグレード",
    get_plan: "{{name}} を選ぶ",
    save_percent: "{{percent}}% お得",
    downgrade_to: "{{name}}にダウングレード",
    payment: "支払い",
    cancels: "キャンセル日",
    renews: "更新日",
    your_feedback: "フィードバックを送信",
    feedback_placeholder: "アイデアや見つけた問題を説明してください",
    feedback_not_encrypted:
      "フィードバックはエンドツーエンドで暗号化されません。パスワード、復元コード、その他の個人情報は含めないでください。",
    feedback_support_notice:
      "このフォームは、フィードバック、アイデア、バグの報告用です。ご質問やアカウントに関するサポートについては、サポートチーム（{{ email }}）までメールでお問い合わせください。",
    feedback_intro:
      "アイデアの共有、バグの報告、Aster チームへのご意見をお送りください。フィードバックではサポートへの問い合わせは作成されません。サポートや返信が必要な場合は、サポートにお問い合わせください。",
    support_intro:
      "アカウントや請求、解決できない問題についてサポートが必要な場合は、サポートチームにメールでお問い合わせください。",
    support_email_label: "サポートにメールする",
    support_help_label: "ヘルプセンター",
    support_help_desc: "ガイドやよくある質問への回答を確認できます。",
    support_status_label: "サービスの状況",
    support_status_desc: "Aster Mail で障害が発生していないか確認できます。",
    support_security_label: "セキュリティの問題を報告",
    sending: "送信中...",
    send_feedback_button: "フィードバックを送信",
    thank_you_feedback: "フィードバックありがとうございます！",
    feedback_category_general: "フィードバック",
    feedback_category_idea: "アイデア",
    feedback_category_bug: "バグ",
    too_many_requests:
      "操作が速すぎます。少し待ってからもう一度お試しください。",
    please_log_in_feedback:
      "フィードバックを送信するには、サインインしてください。",
    failed_send_feedback:
      "フィードバックを送信できませんでした。もう一度お試しください。",
    other_ways_to_reach: "サポートに問い合わせる",
    reset_to_defaults: "デフォルトに戻す",
    section_reset: "セクションをデフォルトにリセットしました",
    reset_all_confirm: "すべての設定をデフォルトにリセットしますか？",
    reset_section_confirm: "このセクションをリセットしますか？",
    reset_all_type_confirm:
      "すべての設定がリセットされます。確認するにはRESETと入力してください。",
    type_to_confirm: "確認するには{{text}}と入力してください。",
    confirm_reset: "リセットを確認",
    delete_account_title: "アカウントを削除",
    delete_account_permanent: "この操作は恒久的で元に戻すことはできません",
    delete_account_description:
      "すべてのメール、フォルダ、連絡先、暗号化キーが完全に削除されます。このアカウントに関連するデータを復旧することはできません。",
    type_delete_confirm: "削除を確認するには次を入力してください",
    type_to_confirm_placeholder: "確認するために入力",
    enter_password_confirm: "確認のためパスワードを入力してください：",
    verifying_credentials: "認証情報を確認中...",
    failed_verify_credentials:
      "パスワードが正しくありません。もう一度お試しください。アカウントは変更されていません。",
    deleting_account: "アカウントを削除中...",
    failed_delete_account:
      "アカウントを削除できませんでした。パスワードを確認して、もう一度お試しください。アカウントに変更はありません。",
    error_deleting_account:
      "アカウントを削除できませんでした。しばらくしてからもう一度お試しください。問題が続く場合は、hello@astermail.org までご連絡ください。",
    "connection.title": "接続",
    "connection.description": "Asterサービスへの接続方法を選択します",
    "connection.title_info":
      "Aster はサーバーへの複数のルートをサポートします。選択したルートによって、あなたの IP アドレスを誰が見られるか、リクエストがどのように届くかが変わります。メッセージはいずれの場合もエンドツーエンドで暗号化されたままです。",
    "connection.direct": "直接",
    "connection.direct_description":
      "お使いのデバイスが Aster のサーバーに直接接続します。最も高速な方法ですが、Aster から IP アドレスが見えます。",
    "connection.tor": "Tor",
    "connection.tor_description":
      "Torネットワーク経由でトラフィックをルーティングします",
    "connection.tor_snowflake": "Tor (Snowflake)",
    "connection.tor_snowflake_description":
      "検閲回避のためにSnowflakeブリッジを使用します",
    "connection.cdn_relay": "CDNリレー",
    "connection.cdn_relay_description":
      "リクエストは、Aster が Cloudflare 上で運用するリレーを経由して Aster のサーバーに届きます。お使いのネットワークからは通常の CDN トラフィックのように見えるため、Aster がブロックされている環境で役立つことがあります。Aster には引き続き IP アドレスが見えます。IP アドレスを Aster から隠すには、Tor を使用してください。",
    "connection.status_connected": "接続済み",
    "connection.status_connecting": "接続中...",
    "connection.status_error": "接続が切れたため、自動的に再試行しています。",
    "connection.status_disconnected": "切断済み",
    "connection.tor_unavailable_fallback":
      "Aster Mail では Tor を利用できないため、現在は直接接続しています。Tor を使うには、Tor Browser で Aster Mail を開いてください。",
    "connection.relay_unavailable_fallback":
      "このアドレスでは CDNリレーを利用できないため、現在は直接接続しています。",
    "connection.tor_blocked":
      "Tor が無効なので、トラフィックの漏洩を防ぐため Aster がこのリクエストをブロックしました。許可するには、Tor を有効にしてください。",
    "connection.tor_blocked_connecting":
      "Tor がまだ接続中なので、トラフィックの漏洩を防ぐため Aster がこのリクエストをブロックしました。Tor の接続が完了してから、もう一度お試しください。",
    "connection.requires_native_app":
      "デスクトップおよびモバイルアプリで利用可能",
    "connection.requires_desktop_app": "デスクトップアプリで利用可能",
    "connection.coming_soon": "近日公開",
    "connection.tor_warning":
      "すべてのトラフィックはTorネットワークを経由します。パフォーマンスが低下することがあります。",
    domain_ownership_verification: "ドメイン所有権の確認",
    txt_record: "TXTレコード",
    mail_routing: "メールルーティング",
    mx_record: "MXレコード",
    sender_policy_framework: "送信者ポリシーフレームワーク",
    spf_record: "SPFレコード（TXT）",
    email_signing: "メール署名",
    dkim_record: "DKIMレコード（TXT）",
    email_authentication_policy: "メール認証ポリシー",
    dmarc_record: "DMARCレコード（TXT）",
    tls_reporting: "TLS レポート",
    tlsrpt_record: "TLS-RPT レコード",
    tlsrpt_description:
      "ドメインへの暗号化配信に失敗すると、受信側のサーバーから毎日の概要が届くため、ユーザーより先に問題に気づけます。",
    dns_instruction_set_tlsrpt_host:
      "下に表示されているホスト名をホスト欄にコピーします",
    dns_instruction_set_tlsrpt_value: "TLS-RPT の値を表示どおりに貼り付けます",
    optional_step: "任意",
    gmail_import: "Gmail",
    gmail_import_description: "Google TakeoutからのMBOX",
    outlook_import: "Outlook",
    outlook_import_description: "PST、MBOX、またはEMLファイル",
    protonmail_import: "ProtonMail",
    protonmail_import_description: "MBOXまたはEMLエクスポート",
    any_email_import: "その他のメール",
    any_email_import_description: "MBOX、EML、CSV、PSTファイル",
    search_history: "検索履歴",
    folders_limit: "フォルダ",
    onboarding_compose_title: "最初のメールを書く",
    onboarding_compose_description:
      "受信トレイのどこでも C を押すと、メールの作成を始められます。Aster は送信前にお使いのデバイス上でメッセージを暗号化します。",
    onboarding_search_title: "プライバシーを保ったまま検索",
    onboarding_search_description:
      "/ を押すと検索に直接移動します。キーボードから手を離さずに、送信者、日付、添付ファイルで絞り込めます。",
    delete_imported_emails_confirm: "インポートしたメールを削除しますか？",
    import_delete_warning:
      "このインポートで取り込んだメールが完全に削除されます。元に戻すことはできません。",
    all_emails_filter: "すべてのメール",
    choose_label_color: "ラベルの色を選択",
    hex_color_value: "16進数カラーコード",
    fetch_imap_folders: "IMAPフォルダを取得",
    imap_folder_selection: "IMAPフォルダの選択",
    fetch_folders_instruction:
      "「フォルダを取得」をクリックして利用可能なIMAPフォルダを読み込みます。",
    test_incoming_connection: "受信メール接続をテスト",
    test_smtp_connection: "SMTP接続をテスト",
    show_sync_error_details: "同期エラーの詳細を表示",
    disable_two_factor_auth: "二要素認証を無効にする",
    disable_2fa_description:
      "2FA を無効にするには、認証コードとパスワードを入力してください。アカウントのセキュリティが低下します。",
    authenticator_code: "認証コード",
    disabling: "無効化中...",
    disable_2fa: "2FA を無効にする",
    setup_two_factor_auth: "二要素認証を設定する",
    view_guide: "ガイドを見る",
    two_factor_guide_title: "二要素認証の仕組み",
    two_factor_guide_step_app:
      "スマートフォンで好みの認証アプリを開いてください。",
    two_factor_guide_step_scan:
      "アプリでQRコードをスキャンするか、スキャンできない場合は秘密鍵を手動で入力します。",
    two_factor_guide_step_code:
      "設定を完了するには、アプリが生成した6桁のコードを下に入力します。",
    verify_2fa_setup:
      "認証アプリの6桁のコードを入力してセットアップを確認します",
    two_factor_auth_enabled: "二要素認証が有効になりました",
    backup_code_security_note:
      "各バックアップコードは一度しか使用できません。安全に保管してください。",
    delete_alias_confirmation:
      "このエイリアスを削除しますか？この操作は元に戻せません。",
    alias_too_new_title: "このエイリアスはまだ削除できません",
    alias_too_new_message:
      "新しいエイリアスは作成後 30 日間有効なままになります。このエイリアスは {{date}} から削除できます。すぐに削除するには、Supernova にアップグレードしてください。",
    ghost_alias_too_new_title:
      "このゴーストエイリアスはまだ期限切れにできません",
    ghost_alias_too_new_message:
      "新しいゴーストエイリアスは作成後 30 日間有効なままになります。このエイリアスは {{date}} から期限切れにできます。すぐに期限切れにするには、Supernova にアップグレードしてください。",
    delete_signature_confirmation:
      "この署名を削除しますか？この操作は元に戻せません。",
    delete_domain_confirmation:
      "このドメインを削除しますか？この操作は元に戻せません。",
    delete_address_confirmation:
      "このアドレスを削除しますか？この操作は元に戻せません。",
    colorblind_protanopia: "第一色覚異常",
    enable_undo_send_label: "送信取り消しを有効にする",
    cancellation_period_label: "キャンセル期間（秒）",
    delete_your_account: "アカウントを削除する",
    auto_discover_keys_title: "受信者のキーを自動検出",
    encrypt_by_default_title: "デフォルトで暗号化",
    encrypt_by_default_description:
      "受信者が検証済みの鍵を公開している場合に自動で暗号化します",
    require_encryption_title: "暗号化を必須にする",
    require_encryption_description:
      "既知のキーを持つ受信者への非暗号化送信を防止します",
    show_encryption_indicators_title: "暗号化インジケーターを表示",
    show_encryption_indicators_description:
      "暗号化されたメッセージにロックアイコンを表示します",
    publish_keys_wkd_title: "WKDにキーを公開",
    alias_pgp_title: "エイリアスでPGPを使用",
    alias_pgp_description:
      "オフにすると、エイリアスから送信するメールには、アカウントとの関連を示すPGP署名や鍵の情報が含まれません。",
    publish_keys_wkd_description:
      "プライマリアドレスのキーをWeb Key Directoryで検出可能にします。",
    publish_keys_wkd_not_covered:
      "WKDは、エイリアスやカスタムドメインのアドレスのキーを公開しません。対象外: {{addresses}}",
    publish_to_keyservers_title: "キーサーバーに公開",
    publish_to_keyservers_description:
      "公開キーサーバーでキーを検索可能にします",
    info_forward_secrecy_title: "前方秘匿性とは？",
    info_forward_secrecy_description:
      "暗号化鍵はスケジュールに従って自動的にローテーションされるため、1つの鍵が漏えいしても解読される新しいメールの範囲は限られます。すべてのデバイスでメールを読めるようにするため、アカウントには以前の鍵とメッセージのコピーがパスワードで保護された状態で保存されます。そのため、パスワードを入手した人は過去のメールを読むことができます。",
    info_key_rotation_interval_title: "鍵ローテーション間隔",
    info_key_rotation_interval_description:
      "暗号化鍵をローテーションする頻度です。頻度を上げるほど安全ですが、オーバーヘッドが少し増えます。ほとんどの方には1週間が適しています。",
    info_key_history_limit_title: "鍵履歴の上限",
    info_key_history_limit_description:
      "古いメールを復号できるようにAsterが保持する古い鍵の数。低すぎると古いメッセージが読めなくなる場合があります。",
    info_wkd_title: "WKDとは？",
    info_wkd_description:
      "ThunderbirdやProtonなどのメールアプリが自動的に公開鍵を見つけられるようにする標準です。手動での鍵交換なしに暗号化メールを受信できます。",
    info_keyservers_title: "鍵サーバーとは？",
    info_keyservers_description:
      "PGP鍵をメールアドレスで検索できる公開ディレクトリです。ここに公開すると、誰でもあなたの鍵を見つけられます。ほとんどの鍵サーバーでは、公開後に鍵を完全に削除できません。",
    keyserver_urls_title: "鍵サーバーURL",
    keyserver_urls_description:
      "デフォルト (keys.openpgp.org) に加えて検索・公開する追加の鍵サーバー",
    keyserver_url_placeholder: "https://keys.example.com",
    keyserver_add: "追加",
    keyserver_remove: "削除",
    keyserver_defaults_label: "デフォルト鍵サーバー",
    keyserver_custom_label: "カスタム鍵サーバー",
    keyserver_invalid_url: "有効なHTTPS URLを入力してください",
    keyserver_saved: "鍵サーバーリストを保存しました",
    keyserver_publication_status: "公開状況",
    keyserver_status_published: "公開済み",
    keyserver_status_not_published: "未公開",
    keyserver_status_awaiting: "確認待ち",
    keyserver_status_failed: "失敗",
    keyserver_tip_published:
      "Your public key is listed on keyservers. People who look up your address can find it and encrypt mail to you.",
    keyserver_tip_not_published:
      "Your public key is not listed on any keyserver yet. Nobody can find it by searching, so publish it only if you want people to encrypt mail to you with a key lookup.",
    keyserver_tip_awaiting:
      "A keyserver sent a confirmation email. Open it and confirm to finish publishing your key.",
    keyserver_tip_failed:
      "Publishing your key did not work. Try again in a few minutes.",
    keyserver_awaiting_hint:
      "鍵はアップロードされました。keys.openpgp.org からの確認メールを受信トレイで確認し、リンクをクリックして公開を完了してください。",
    keyserver_failed_hint:
      "鍵サーバーが鍵を拒否しました。もう一度公開してみてください。",
    keyserver_publish_btn: "鍵を公開",
    keyserver_republish_btn: "鍵を再公開",
    keyserver_permanent_warning:
      "一度公開した鍵は、ほとんどの鍵サーバーから完全に削除できません。",
    keyserver_addresses_title: "公開するアドレス",
    keyserver_addresses_hint:
      "公開鍵と一緒に掲載するアドレスを選択します。選択したアドレスが同じ鍵を使っていることは誰でも確認できます。鍵サーバーは各アドレスに確認メールを送信します。",
    keyserver_key_update_failed:
      "選択したアドレスを鍵に追加できませんでした。もう一度お試しください。",
    keyserver_add_custom_label: "カスタムサーバーを追加",
    info_require_encryption_title: "暗号化を必須にする",
    info_require_encryption_description:
      "エンドツーエンドで暗号化できるメールのみ送信します。受信者にPGP鍵がない場合、メッセージは送信されません。",
    info_storage_format_title: "ストレージ形式",
    info_storage_format_description:
      "Aster Serverは、暗号化されたメールをAsterの標準ストレージに保存します。プライベートIPFSは、同じくAsterのサーバー上で動作するコンテンツアドレス型のストアに保存します。どちらの場合も、復号できるのはあなたの鍵だけです。",
    info_block_fonts_title: "リモートフォントをブロックする理由",
    info_block_fonts_description:
      "メールは外部サーバーからフォントを読み込む場合があります。その際、送信者のサーバーはあなたのIPアドレスと開封時刻を取得します。",
    info_block_css_title: "リモートスタイルシートをブロックする理由",
    info_block_css_description:
      "メール内のCSSファイルは隠しトラッカーとして機能します。読み込むと送信者のサーバーにIP、開封時刻、デバイスが伝わります。",
    info_strip_exif_title: "画像メタデータとは？",
    info_strip_exif_description:
      "スマートフォンやカメラで撮影した写真には、GPS座標、デバイスモデル、タイムスタンプ、レンズ情報などの隠しデータが埋め込まれています。画像を送信すると、このデータも一緒に送られます。Asterはアップロード前にこれらを削除するため、受信者にはピクセルだけが届きます。",
    info_spy_pixels_title: "スパイピクセルとは？",
    info_spy_pixels_description:
      "メールに隠された1x1の不可視画像です。読み込まれると送信者はIPアドレス、開封時刻、デバイスタイプを確認できます。Asterは読み込まれる前に削除します。",
    info_folder_lock_mode_title: "フォルダーロックモード",
    info_folder_lock_mode_description:
      "セッションはアプリを閉じるとフォルダーをロックします。離脱時は別の場所に移動するとすぐにロックされ、戻るたびにパスワードが必要です。",
    info_block_remote_images_title: "リモート画像をブロックする理由",
    info_block_remote_images_description:
      "メールが外部サーバーから画像を読み込むと、送信者はIPアドレスと開封時刻を確認できます。ブロックするとその情報を守れます。",
    info_remote_image_loading_title: "画像読み込みオプション",
    info_remote_image_loading_description:
      "しない：常にブロック。確認：毎回プロンプトを表示。常に：確認なしで読み込む。画像ブロック設定の例外を管理します。",
    info_tracking_protection_title: "トラッキング保護",
    info_tracking_protection_description:
      "メールを開いたときに、送信者へ情報が送られるのを防ぎます。送信者はトラッキングピクセル、フォント、CSSを使って、誰がいつメールを開いたかを記録します。",
    info_block_tracking_links_title: "トラッキングリンクとは？",
    info_block_tracking_links_description:
      "宣伝メールはリンクに utm_source、fbclid、gclid などの隠しタグを付けます。これらは、どのキャンペーンから来たかを送信者に伝え、クリックしたことを知らせます。Aster はメール内のすべてのリンクからこれらを取り除くため、リンクは同じページを開きつつ送信者には何も伝えません。",
    info_two_factor_auth_title: "二要素認証",
    info_two_factor_auth_description:
      "ログイン時に2番目のセキュリティ層を追加します。パスワードの後、認証アプリから6桁のコードを入力します。",
    info_session_timeout_title: "セッションタイムアウト",
    info_session_timeout_description:
      "一定時間操作がないと自動的にログアウトします。共有PCや離席時の保護に役立ちます。",
    info_login_alerts_title: "サインインアラート",
    info_login_alerts_description:
      "新しいデバイスや場所からアカウントにサインインされた際にメールで通知します。不正アクセスの早期発見に役立ちます。",
    info_external_link_warnings_title: "外部リンクの警告",
    info_external_link_warnings_description:
      "Aster外部のリンクを開く前に警告を表示します。クリック前にフィッシングの試みを特定するのに役立ちます。",
    info_auto_discover_keys_title: "鍵の自動検出",
    info_auto_discover_keys_description:
      "メッセージの作成中に、WKD、DANE、Autocrypt、公開鍵サーバーで受信者の公開鍵を検索します。 Aster 外からの署名付きメールを開くと、署名を確認するために送信者の鍵も検索されます。ロックダウンモードでは検索されません。",
    info_encrypt_by_default_title: "デフォルトで暗号化",
    info_encrypt_by_default_description:
      "受信者の鍵が WKD または DANE を通じて本人のドメインから、または Autocrypt から取得された場合、送信メールを自動で暗号化します。公開鍵サーバーにしかない鍵は Aster では検証できません。その鍵を使うには、メッセージの鍵アイコンをクリックしてください。",
    info_show_encryption_indicators_title: "暗号化インジケーター",
    info_show_encryption_indicators_description:
      "メールに鍵アイコンを表示し、メッセージが暗号化済み、署名済み、またはどちらでもないかを示すため、保護されている内容をひと目で確認できます。",
    info_force_dark_mode_title: "メールのダークモード強制",
    info_force_dark_mode_description:
      "Aster がダークテーマのとき、メールのスタイルを暗い背景と明るいテキストに書き換えます。明るい白いメールが目に辛い場合に便利です。",
    info_undo_send_title: "送信取り消し",
    info_undo_send_description:
      "送信後に短い間キャンセルできる時間を提供します。タイマーが終わるまで実際には送信されません。",
    info_spam_sensitivity_title: "スパム感度",
    info_spam_sensitivity_description:
      "高はより多くのスパムを検出しますが、正常なメールを誤って判定する場合があります。低はより多くのメールを通過させ、誤検知が少なくなります。中はほとんどの方に適しています。",
    info_conversation_grouping_title: "会話のグループ化",
    info_conversation_grouping_description:
      "同じ件名のメールを1つのスレッドにまとめます。個別のメッセージをスクロールせずに会話を追いやすくなります。",
    one_click_unsubscribe_supported: "ワンクリック購読解除に対応",
    open_unsubscribe_page: "購読解除ページを開く",
    font_size: "文字サイズ",
    vision: "視覚",
    color_vision: "色覚",
    reading: "読みやすさ",
    motion_layout: "アニメーションとレイアウト",
    high_contrast: "ハイコントラスト",
    high_contrast_description: "テキストと背景のコントラストを強くします",
    reduce_transparency: "透明度を下げる",
    reduce_transparency_description:
      "ぼかし効果を削除し、オーバーレイの不透明度を上げます",
    underline_links: "リンクに下線を付ける",
    underline_links_description:
      "リンクの識別を容易にするために常に下線を表示します",
    dyslexia_friendly_font: "ディスレクシア対応フォント",
    dyslexia_friendly_font_description:
      "読みやすさのために設計されたOpenDyslexicフォントを使用します",
    text_spacing: "テキスト間隔",
    text_spacing_description: "行の高さ、文字間隔、単語間隔を広げます",
    reduce_motion: "モーションを軽減",
    reduce_motion_description: "アニメーションとトランジションを最小限にします",
    compact_mode: "コンパクトモード",
    compact_mode_description: "間隔を狭くしてより多くのコンテンツを表示します",
    enable_shortcuts_description:
      "アプリ全体でキーボードショートカットを使用します",
    font_size_small: "小",
    font_size_default: "デフォルト",
    font_size_large: "大",
    font_size_extra_large: "特大",
    colorblind_none: "なし",
    colorblind_deuteranopia: "第二色覚異常",
    colorblind_tritanopia: "第三色覚異常",
    colorblind_achromatopsia: "グレースケール",
    create_email_alias: "メールエイリアスを作成",
    email_aliases: "メールエイリアス",
    custom_domains_label: "カスタムドメイン",
    standard_aliases: "標準",
    create_alias: "エイリアスを作成",
    alias_address: "エイリアスアドレス",
    generate_random: "ランダム生成",
    alias_copied: "エイリアスをクリップボードにコピーしました",
    address_copied: "アドレスをクリップボードにコピーしました",
    set_as_primary: "プライマリアドレスに設定",
    primary_badge: "プライマリ",
    primary_address_label: "プライマリアドレス",
    change_address: "アドレスを変更",
    address_change_title: "アドレスを変更する",
    address_change_intro_lead: "続ける前に、何が変わるかをお読みください。",
    address_change_keep_old_title: "{{email}} はそのまま使えます",
    address_change_keep_old_body:
      "そのアドレス宛てのメールは引き続き受信トレイに届き、すべてのデバイスでサインインにも使えます。",
    address_change_no_limit_title: "以前のアドレスはあなたのものです",
    address_change_no_limit_body:
      "エイリアスの上限には含まれず、ほかの人が取得することはできず、削除もできません。",
    address_change_once_title: "30 日に 1 回の変更",
    address_change_once_body: "この変更のあと、次は {{date}} に変更できます。",
    address_change_effect_alias_title: "{{email}} はエイリアスではなくなります",
    address_change_effect_alias_body:
      "このエイリアスに設定したルール、転送、署名、リバースエイリアスはすべて削除されます。このアドレス宛のメールは、メインアドレスとして引き続き届きます。",
    address_change_permanent_title: "この操作は元に戻せません",
    address_change_permanent_body:
      "{{email}} を再びメインのアドレスにすることはできません。",
    address_change_pick_title: "新しいアドレスを選ぶ",
    address_change_use_alias: "エイリアスから選ぶ",
    address_change_alias_placeholder: "エイリアスを選択",
    address_change_alias_search: "エイリアスを検索",
    address_change_alias_no_results: "検索に一致するエイリアスはありません。",
    address_change_use_new: "新しいアドレスを入力する",
    address_change_name_rule:
      "3～40 文字の英数字またはドットを使ってください。ドットは先頭と末尾には置けず、連続もできません。",
    address_change_name_placeholder: "yourname",
    primary_address_info:
      "Supernova プランと Family プランでは、アドレスを 30 日に 1 回変更できます。以前のアドレスはあなたのものです。引き続きメールを受信し、サインインにも使えます。",
    primary_address_info_new_domain:
      "aster.me の提供開始前に登録した場合は、どのプランでも 1 回、アドレスを無料で aster.me に変更できます。Supernova プランと Family プランでは、アドレスを 30 日に 1 回変更できます。以前のアドレスはあなたのものです。引き続きメールを受信し、サインインにも使えます。",
    address_change_checking: "利用できるか確認しています",
    address_change_available: "{{email}} は利用できます",
    address_change_unavailable: "{{email}} は利用できません",
    address_change_same_as_current: "すでにお使いのアドレスです",
    address_change_check_failed:
      "このアドレスを確認できませんでした。しばらくしてからもう一度お試しください。",
    address_change_review_title: "変更内容を確認する",
    address_change_from: "現在",
    address_change_to: "変更後",
    address_change_effect_sending:
      "送信するメッセージは {{email}} から届きます。",
    address_change_effect_key:
      "暗号鍵はそのままで、2 つ目の識別情報として {{email}} が追加されます。",
    address_change_effect_signed_in: "どのデバイスでもサインインしたままです。",
    address_change_effect_final:
      "この変更は取り消せません。続けるには、新しいアドレスを入力してください。",
    address_change_type_to_confirm: "確認のため {{email}} と入力してください",
    address_change_password_title: "本人確認",
    address_change_password_body: "続けるには、パスワードを入力してください。",
    address_change_code_resent: "新しいコードを送信しました。",
    address_change_code_title: "確認コードを入力",
    address_change_code_inbox_tab:
      "受信トレイは新しいタブで開き、このウィンドウは開いたままになります。",
    address_change_resume: "アドレスの変更を完了する",
    address_change_code_body:
      "{{email}} に届いた 6 桁のコードを確認してください。15 分で期限が切れます。",
    address_change_code_label: "確認コード",
    address_change_done_title: "アドレスが {{email}} になりました",
    address_change_done_body:
      "{{email}} は引き続きメールを受信し、サインインにも使えます。",
    address_change_done_partial:
      "アドレスは変更されましたが、暗号化キーの更新が完了していません。完了するまで、新しいアドレスはキーに含まれません。",
    address_change_updating_key: "暗号鍵を更新しています",
    address_change_failed:
      "アドレスを変更できませんでした。もう一度お試しください。",
    address_change_code_too_many:
      "誤ったコードの入力が多すぎます。新しいコードを受け取るには、変更を最初からやり直してください。",
    address_change_code_expired:
      "このコードは有効期限が切れています。新しいコードを受け取るには、変更を最初からやり直してください。",
    address_change_taken_now:
      "そのアドレスは既に使われています。別のアドレスを選んでください。",
    address_change_code_invalid: "このコードは正しくありません。",
    address_change_locked_plan:
      "アドレスの変更は Supernova と Family の機能です。",
    address_change_locked_cooldown: "{{date}} にアドレスを再び変更できます。",
    address_change_locked_cooldown_unknown:
      "過去 30 日以内にアドレスを変更したため、まだ変更できません。",
    address_change_once_unknown: "この変更のあと、次は 30 日後に変更できます。",
    address_change_free_title: "aster.me への移行は無料です",
    address_change_free_body:
      "どのプランでも 1 回行えます。以降の変更には、ご利用のプランの制限が適用されます。",
    address_change_free_info:
      "どのプランでも 1 回、アドレスを無料で aster.me に変更できます。以前のアドレスはあなたのものです。引き続きメールを受信し、サインインにも使えます。",
    address_change_password_wrong: "このパスワードは正しくありません。",
    address_change_not_eligible: "今はアドレスを変更できません。",
    address_change_too_many_requests:
      "アドレス変更の開始が多すぎます。1 時間後にもう一度お試しください。",
    address_change_resend_too_soon:
      "次のコードをリクエストする前に少しお待ちください。",
    address_change_send_failed:
      "コードを送信できませんでした。数分後にもう一度お試しください。",
    address_change_invalid_address:
      "このアドレスは使用できません。別のアドレスを選んでください。",
    address_change_locked_account_kind:
      "アドレスを変更できるのは個人アカウントのみです。",
    address_change_locked_custom_domain:
      "独自ドメインのアドレスはここでは変更できません。",
    address_change_locked_unavailable: "アドレスの変更は現在利用できません。",
    address_change_eligibility_failed:
      "アドレスを変更できるかどうかを確認できませんでした。",
    address_change_domain_label: "ドメイン",
    primary_address_set: "プライマリアドレスを更新しました",
    primary_address_reset: "既定のアドレスに戻す",
    also_receives_at: "{{email}} でも受信します",
    alias_grace_days: "残り{{days}}日",
    domain_grace_days: "残り{{days}}日",
    domain_grace_upgrade_hint:
      "このドメインを維持するにはアップグレードしてください",
    domain_shared_by: "{{owner}} が共有",
    domain_shared_hint:
      "このドメインはファミリープランの他のメンバーのものです。設定を変更できるのは所有者だけです。",
    domain_shared_label: "共有",
    alias_reserved: "予約済み",
    alias_original_label: "元のアドレス",
    alias_original_hint:
      "エイリアスの上限には含まれません。引き続きメールを受信できるように、常に有効です。",
    alias_grace_upgrade_hint:
      "このエイリアスを維持するにはアップグレードしてください",
    alias_reserved_upgrade_hint:
      "このエイリアスを再有効化するにはアップグレードしてください",
    invalid_address: "有効なメールアドレスを入力してください。",
    alias_already_taken:
      "このエイリアスはすでに使われています。別のエイリアスをお試しください。",
    alias_create_failed:
      "このエイリアスを作成できませんでした。もう一度お試しください。ほかのエイリアスは変更されていません。",
    alias_generate_failed:
      "エイリアスを生成できませんでした。もう一度お試しください。",
    alias_invalid:
      "このエイリアスは無効です。英数字、ドット、アンダースコア、ハイフンのみを使用してください。",
    domain_not_available:
      "このドメインは現在ご利用いただけません。別のドメインをお試しください。",
    failed_create_address:
      "このアドレスを保存できませんでした。もう一度お試しください。",
    domain_limit_reached: "ドメインの上限に達しました",
    add_custom_domain: "カスタムドメインを追加",
    domain_name_label: "ドメイン名",
    invalid_domain: "有効なドメインを入力してください。",
    failed_add_domain:
      "このドメインを追加できませんでした。もう一度お試しください。ほかのドメインは変更されていません。",
    configure_dns_for: "{{domain}}のDNSを設定",
    dns_instruction_login:
      "ドメインレジストラまたはDNSプロバイダーにサインインしてください",
    dns_instruction_navigate: "ドメインのDNS管理に移動してください",
    dns_instruction_add_txt:
      "以下に表示されるホストと値で新しいTXTレコードを追加してください",
    dns_instruction_save_wait: "変更を保存し、反映を待ちます",
    dns_instruction_add_mx: "DNS設定で新しいMXレコードを追加してください",
    dns_instruction_set_priority:
      "以下に表示される優先度とメールサーバーを設定してください",
    dns_instruction_save: "変更を保存してください",
    dns_instruction_add_txt_settings:
      "DNS設定で新しいTXTレコードを追加してください",
    dns_instruction_set_spf:
      "以下に表示されるSPFレコードに値を設定してください",
    dns_instruction_merge_spf:
      "既にSPFレコードがある場合は、既存のレコードにinclude:ディレクティブを追加してください",
    dns_instruction_set_dkim: "以下に表示されるDKIMキーに値を設定してください",
    dns_instruction_set_dmarc_host:
      "下に表示されているホスト名をホスト欄にコピーします",
    dns_instruction_set_dmarc_value:
      "以下に表示されるDMARCポリシーに値を設定してください",
    edit_external_account: "外部アカウントを編集",
    add_external_account: "外部アカウントを追加",
    edit_account: "アカウントを編集",
    save_account: "アカウントを保存",
    update_account_button: "アカウントを更新",
    security_manual: "手動",
    security_auto: "自動",
    security_implicit: "暗黙的",
    security_none_warning:
      "暗号化しない場合、パスワードとメールは Aster と他のプロバイダーの間を保護されずに送信される可能性があります。",
    security_none: "なし",
    email_required: "メールアドレスを入力してください。",
    valid_email_required:
      "有効なメールアドレスを入力してください（例: name@example.com）。",
    incoming_server_required: "受信メールサーバーを入力してください。",
    private_address_error:
      "ローカルやプライベートのアドレスではなく、公開されているメールサーバーを入力してください。プロバイダーから提供された公開ホスト名を使用してください。",
    username_required: "このアカウントのユーザー名を入力してください。",
    password_required: "このアカウントのパスワードを入力してください。",
    connection_timeout_error: "5 〜 120 秒のタイムアウトを入力してください。",
    fill_server_first:
      "接続をテストするには、先にサーバー、ユーザー名、パスワードを入力してください。",
    fill_smtp_first:
      "送信サーバーをテストするには、先にその情報を入力してください。",
    fill_connection_first:
      "接続をテストするには、先に接続情報を入力してください。",
    connection_test_failed:
      "接続テストに失敗しました。下のサーバー、ポート、パスワードを確認してください。保存済みの接続は変更されていません。",
    account_updated: "アカウントを更新しました",
    account_added: "アカウントを追加しました",
    account_settings_not_saved:
      "アカウントは保存されましたが、同期設定と詳細設定は保存されませんでした",
    failed_update_account:
      "このアカウントを更新できませんでした。もう一度お試しください。以前の設定が引き続き有効です。",
    failed_add_account:
      "このアカウントを追加できませんでした。もう一度お試しください。",
    switch_failed:
      "アカウントを切り替えられませんでした。もう一度お試しください。",
    unexpected_error: "問題が発生しました。もう一度お試しください。",
    failed_sync:
      "同期が完了しませんでした。Aster Mail が自動的に再試行します。両側のメールは安全です。",
    failed_delete_emails_external:
      "リンクしたアカウントからこれらのメールを削除できませんでした。もう一度お試しください。",
    failed_fetch_folders_external:
      "リンクしたアカウントのフォルダーを読み込めませんでした。もう一度お試しください。",
    external_sign_in_rejected:
      "メールサーバーがこのユーザー名とパスワードを受け付けませんでした。もう一度確認してください。プロバイダでアプリパスワードが必要な場合は、そちらを入力してください。",
    external_mailbox_access_off:
      "メールプロバイダはサインインを受け付けましたが、メールボックスを開きませんでした。このアカウントを使用するには、メールアカウントの設定で IMAP アクセスをオンにしてから、もう一度お試しください。",
    external_server_unreachable:
      "Aster Mail はこのメールサーバーに接続できませんでした。サーバー名、ポート、セキュリティ設定を確認してから、もう一度お試しください。",
    external_reconnect_required:
      "このアカウントに保存されたサインイン情報は、プロバイダで受け付けられなくなりました。引き続き使用するには、アカウントを再接続してください。",
    external_message_rejected:
      "このアカウントのメールサーバーがこのメッセージの送信を拒否しました。",
    external_send_reconnect_required:
      "このアカウントから送信するには、アカウントを再接続して Aster Mail にメールの送信を許可してください。",
    external_provider_not_ready:
      "プロバイダはサインインを受け付けましたが、Aster Mail 用のメールボックスはまだ開かれていません。数分待ってから、もう一度お試しください。",
    oauth_folder_picker_title: "同期するフォルダを選択",
    oauth_folder_picker_description:
      "Aster Mail は選択したフォルダのメールのみをコピーします。受信トレイは選択済みです。",
    oauth_folder_picker_load_failed:
      "このアカウントのフォルダを読み込めませんでした。",
    oauth_folder_picker_none_selected: "フォルダを 1 つ以上選択してください。",
    oauth_folder_picker_start: "同期を開始",
    show_password_toggle: "パスワードを表示",
    hide_password_toggle: "パスワードを非表示",
    hide_smtp_password: "SMTPパスワードを非表示",
    show_smtp_password: "SMTPパスワードを表示",
    please_enter_password: "続行するにはパスワードを入力してください。",
    please_enter_2fa_code:
      "認証アプリに表示されている現在のコードを入力してください。",
    invalid_2fa_code:
      "そのコードは一致しません。認証アプリに表示されている現在のコードを入力してください。",
    incorrect_password_error:
      "パスワードが正しくありません。もう一度お試しください。アカウントはロックされていません。",
    failed_retrieve_auth:
      "サインイン情報を読み込めませんでした。もう一度お試しください。",
    failed_verify_password:
      "パスワードが正しくありません。もう一度お試しください。",
    failed_export_private_key:
      "鍵をエクスポートできませんでした。もう一度お試しください。鍵は変更されていません。",
    type_regenerate: "regenerateと入力",
    client_side_encryption: "クライアントサイド暗号化",
    client_side_encryption_description:
      "すべての暗号化はデータがデバイスから送信される前にブラウザ内で行われます",
    zero_knowledge_storage: "ゼロアクセスストレージ",
    zero_knowledge_storage_description:
      "保存されたメールは、あなただけが持つ鍵で暗号化されます。",
    email_content_attachments: "メール本文と添付ファイル",
    folder_names_structure: "フォルダ名と構造",
    drafts_signatures: "下書きと署名",
    contact_information_label: "連絡先情報",
    auto_discover_keys_description:
      "作成中に WKD、DANE、鍵サーバーで受信者の鍵を検索します",
    key_published_wkd: "WKDにキーを公開しました",
    key_removed_wkd: "WKDからキーを削除しました",
    failed_publish_wkd:
      "公開鍵を公開ディレクトリに公開できませんでした。もう一度お試しください。鍵は変更されていません。",
    failed_remove_wkd:
      "鍵を公開ディレクトリから削除できませんでした。もう一度お試しください。",
    key_published_keyserver: "キーサーバーにキーを公開しました",
    keyserver_publish_unconfirmed:
      "公開リクエストを送信しましたが、状態を確認できませんでした。",
    failed_publish_keyserver:
      "公開鍵を鍵サーバーに公開できませんでした。もう一度お試しください。",
    mailto_unregister_manual:
      "Aster Mail で mailto リンクを開かないようにするには、ブラウザの設定でハンドラを削除します。",
    failed_save_setting:
      "この設定を保存できませんでした。もう一度お試しください。",
    keys_cannot_remove_keyservers:
      "公開鍵サーバーに鍵を公開すると、後から削除することはできません。公開する前に慎重にご検討ください。",
    copied_to_clipboard: "クリップボードにコピーしました",
    category_storage_limits: "ストレージと制限",
    category_email_features: "メール機能",
    category_organization: "整理",
    category_security_plans: "セキュリティ",
    category_privacy: "プライバシー",
    category_import_export: "インポートとエクスポート",
    category_support: "サポート",
    category_apps_integrations: "アプリと統合",
    feature_secure_storage: "セキュアストレージ",
    feature_max_attachment: "最大添付ファイルサイズ",
    feature_daily_send_limit: "1日の送信制限",
    feature_email_retention: "メール保持期間",
    feature_e2e_encryption: "エンドツーエンド暗号化",
    feature_zero_knowledge: "ゼロアクセスアーキテクチャ",
    feature_email_aliases: "メールエイリアス",
    feature_custom_domains: "カスタムドメイン",
    feature_scheduled_sending: "予約送信",
    feature_undo_send: "送信取り消し",
    feature_read_receipts: "開封確認",
    feature_email_templates: "メールテンプレート",
    feature_auto_responder: "自動応答",
    feature_smart_folders: "スマートフォルダ",
    feature_advanced_search: "高度な検索",
    feature_contacts: "連絡先",
    feature_contact_groups: "連絡先グループ",
    feature_two_factor: "二要素認証",
    feature_recovery_codes: "リカバリーコード",
    feature_password_folders: "パスワード保護フォルダ",
    feature_session_management: "セッション管理",
    feature_login_notifications: "サインイン通知",
    feature_encrypted_exports: "暗号化エクスポート",
    feature_hardware_key: "ハードウェアキーサポート",
    feature_no_ads: "広告なし",
    feature_no_tracking: "トラッキングなし",
    feature_anonymous_signup: "匿名サインアップ",
    feature_tor_support: "Torサポート",
    feature_link_tracking: "リンクトラッキング保護",
    feature_remote_image_blocking: "リモート画像ブロック",
    feature_import_gmail: "Gmailからインポート",
    feature_import_outlook: "Outlookからインポート",
    feature_export_emails: "メールのエクスポート",
    feature_export_contacts: "連絡先のエクスポート",
    feature_help_center: "ヘルプセンターへのアクセス",
    feature_community_forum: "コミュニティフォーラム",
    feature_email_support: "メールサポート",
    feature_priority_support: "優先サポート",
    feature_response_time: "応答時間",
    feature_web_app: "Webアプリ",
    feature_android_app: "Androidアプリ",
    feature_desktop_app: "デスクトップアプリ",
    feature_browser_extension: "ブラウザ拡張機能",
    feature_caldav: "Aster Calendar",
    feature_labels: "ラベル",
    feature_mbox_import: "MBOXインポート",
    feature_two_factor_auth: "二要素認証",
    feature_password_protected_folders: "パスワード保護フォルダ",
    feature_link_tracking_protection: "リンクトラッキング保護",
    feature_ios_app: "iOSアプリ",
    feature_imap_smtp: "IMAP/SMTPアクセス",
    feature_caldav_calendar: "Aster Calendar",
    feature_api_access: "APIアクセス",
    feature_100_emails: "100通のメール",
    feature_200_emails: "200通のメール",
    feature_500_emails: "500通のメール",
    feature_10_seconds: "10秒",
    feature_30_seconds: "30秒",
    feature_60_seconds: "60秒",
    feature_30_days: "30日",
    feature_1_year: "1年",
    feature_48_hours: "48時間",
    feature_24_hours: "24時間",
    plan_personal: "パーソナル",
    plan_starter: "スターター",
    plan_pro: "プロ",
    plan_free: "無料",
    per_month: "/月",
    for_life: "永久",
    back_to_plans: "プランに戻る",
    compare_all_features: "すべての機能を比較",
    continue_with_plan: "{{plan}}で続行",
    select_your_plan: "プランを選択",
    plan_features: "{{plan}}の機能",
    all_plans_include_privacy:
      "すべてのプランにコアプライバシーとセキュリティ機能が含まれています。",
    upgrade_downgrade_anytime:
      "設定からいつでもアップグレードまたはダウングレードできます。",
    features: "機能",
    protect_folder: "フォルダを保護",
    unlock_folder: "フォルダのロックを解除",
    change_folder_password: "パスワードを変更",
    remove_folder_password: "パスワードを削除",
    folder_password: "フォルダのパスワード",
    set_password: "パスワードを設定",
    unlock_button: "ロック解除",
    update_password_button: "パスワードを更新",
    remove_protection: "保護を削除",
    submit: "送信",
    enter_strong_password: "強力なパスワードを入力",
    re_enter_password: "パスワードを再入力",
    keep_saved_password: "空欄のままにすると保存されたパスワードを使用します",
    enter_your_password: "パスワードを入力してください",
    enter_current_password_folder: "現在のパスワードを入力",
    enter_new_password_folder: "新しいパスワードを入力",
    re_enter_new_password: "新しいパスワードを再入力",
    enter_password_to_confirm: "確認のためパスワードを入力",
    password_min_8: "8 文字以上で入力してください。",
    passwords_do_not_match_folder:
      "パスワードが一致しません。もう一度入力してください。",
    choose_stronger_password:
      "このパスワードは強度が不十分です。より長く、変化に富んだパスワードを使用してください。",
    enter_password_required: "続行するにはパスワードを入力してください。",
    enter_current_password_required: "現在のパスワードを入力してください。",
    new_password_min_8: "8 文字以上で入力してください。",
    new_passwords_do_not_match:
      "パスワードが一致しません。もう一度入力してください。",
    choose_stronger_new_password:
      "このパスワードは強度が不十分です。より長く、変化に富んだパスワードを使用してください。",
    enter_password_confirm_required:
      "続行するにはパスワードを入力してください。",
    no_password_recovery_title: "このパスワードは復元できません。",
    no_password_recovery_desc:
      "このパスワードを忘れた場合、誰もこのフォルダを復元できません。安全な場所に保管してください。",
    folder_protected_desc:
      "このフォルダは保護されています。コンテンツにアクセスするにはパスワードを入力してください。",
    remove_protection_warning_title: "このフォルダのパスワードを解除します。",
    remove_protection_warning_desc:
      "解除後は、アカウントにサインインしている人なら誰でも、別途パスワードを入力せずにこのフォルダを読めるようになります。アカウント自体がしっかり保護されていることを確認してください。",
    password_strength_label: "パスワード強度",
    all_emails_conversations: "すべてのメールと会話",
    drafts_templates: "下書きとテンプレート",
    custom_folders_labels: "カスタムフォルダとラベル",
    contacts_address_book: "連絡先とアドレス帳",
    account_preferences_settings: "アカウント設定と環境設定",
    encryption_keys_security: "暗号化キーとセキュリティデータ",
    delete_confirmation_word: "DELETE",
    type_delete_placeholder: "ここに{word}と入力",
    enter_your_password_placeholder: "パスワードを入力してください",
    all_info_permanently_deleted: "すべての情報が完全に削除されます。",
    macos: "macOS",
    windows_linux: "Windows/Linux",
    font_size_description:
      "メールの文字と、アプリ内の一部の文字のサイズを変更します。すべてを大きくするには、ブラウザのズーム機能を使用してください。",
    font_size_reset: "リセット",
    font_size_decrease: "文字を小さく",
    font_size_increase: "文字を大きく",
    font_size_description_desktop:
      "メールの文字と、アプリ内の一部の文字のサイズを変更します。すべてを大きくするには、「外観」の「インターフェイスのサイズ」を変更してください。",
    interface_zoom: "インターフェイスのサイズ",
    interface_zoom_description:
      "アプリ全体の文字、アイコン、余白を拡大または縮小します。",
    interface_zoom_shortcut:
      "キーボードでサイズを変更するには、Ctrl+プラスまたはCtrl+マイナスを押します。元のサイズに戻すには、Ctrl+0を押します。",
    interface_zoom_shortcut_mac:
      "キーボードでサイズを変更するには、command+プラスまたはcommand+マイナスを押します。元のサイズに戻すには、command+0を押します。",
    vision_description: "視認性とコントラストを改善するための設定",
    color_vision_description:
      "色覚の違いに対応するためにカラーフィルターを適用します",
    reading_description: "読みやすさのためにフォントと間隔を調整します",
    motion_layout_description:
      "アニメーションとインターフェースの密度を制御します",
    keyboard_shortcuts_description:
      "一般的な操作にキーボードショートカットを使用します",
    manage_encryption_description: "暗号化キーとアカウントの復旧を管理します",
    password_required_title: "パスワードが必要です",
    enter_password_view_settings:
      "暗号化設定を表示するにはパスワードを入力してください",
    created_date: "作成日 {{date}}",
    export_public_key_label: "公開鍵をエクスポート",
    export_private_key_label: "秘密鍵をエクスポート",
    export_private_key_warning:
      "ファイルは安全な場所に保管し、絶対に共有しないでください。ファイルを持つ人は誰でもあなたのメールを読めます。",
    export_two_factor_hint:
      "このアカウントは二要素認証を使用しています。続けるには、認証アプリに表示されている現在のコードを入力してください。",
    verify_identity_export:
      "秘密鍵をエクスポートするには本人確認を行ってください",
    two_fa_code_label: "2FAコード",
    codes_remaining_count: "残り{{remaining}}/{{total}}",
    codes_used_count: "{{used}}個使用済み",
    running_low_warning:
      "リカバリーコードの残りが少なくなっています。新しいセットを生成して、安全な場所に保管してください。",
    download_pdf: "PDFをダウンロード",
    regenerate_codes_label: "コードを再生成",
    regenerate_codes_warning:
      "新しいコードを生成すると、現在のリカバリーコードはすぐに使えなくなります。このウィンドウを閉じる前に、新しいセットを安全な場所に保存してください。",
    end_to_end_encrypted: "エンドツーエンド暗号化",
    all_data_protected: "保存されたメールは、あなただけが持つ鍵で暗号化されます。Aster は宛先や時刻などの配信情報を確認できます。",
    pgp_compatible: "PGP互換",
    pgp_compatible_description:
      "PGPを使用している誰にでも暗号化されたメールを送信できます。",
    emails_decrypted: "復号されたメール",
    last_decryption: "最終復号",
    encryption_behavior: "暗号化の動作",
    control_encryption_description: "メールに暗号化を適用する方法を制御します",
    encryption_title: "暗号化",
    alias_limit_all_used:
      "現在のプランで {{count}} 個中 {{used}} 個のエイリアスを使用しています。",
    alias_forwards_description:
      "受信トレイに転送される新しいアドレスを作成します。",
    address_label: "アドレス",
    display_name_sender_note:
      "このエイリアスから返信する際に送信者名として表示されます。",
    aliases_description:
      "メインの受信トレイに転送される別のメールアドレスを作成します。プライバシーの保護や受信メールの整理に使用できます。",
    twin_address_reserved: "あなた用に予約済み",
    twin_address_available: "利用可能",
    twin_address_reserved_multiple: "{{ count }} 個のドメインで予約済み",
    twin_address_create: "エイリアスを作成",
    twin_address_dismiss: "閉じる",
    custom_domain_addresses_note:
      "認証済みのカスタムドメインでもアドレスを作成できます。",
    alias_taken_try_different:
      "このエイリアスは既に使用されています。別の名前を試してください。",
    upgrade_plan_more_aliases:
      "プランをアップグレードすると、より多くのエイリアスを作成でき、さらに多くの機能を利用できます。",
    upgrade_plan_more_domains:
      "プランをアップグレードすると、より多くのドメインを追加でき、さらに多くの機能を利用できます。",
    custom_domains_not_available: "カスタムドメインは利用できません",
    no_aliases_yet:
      "追加のエイリアスはまだありません。プライバシーを保護するために作成しましょう。",
    no_domains_yet: "カスタムドメインはまだありません",
    add_first_domain: "最初のカスタムドメインを追加して開始しましょう",
    continue_setup: "セットアップを続行",
    verified_count: "{{count}}/5 認証済み",
    domain_receives_mail_send_pending:
      "メールを受信できます。このドメインから送信するには、設定を完了してください。",
    used_count: "{{current}} / {{max}} 使用済み",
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
    alias_usage_remaining: "プランの残りエイリアスは{{count}}個です",
    alias_usage_remaining_other: "プランの残りエイリアスは{{count}}個です",
    alias_cap_upsell_benefit:
      "{{plan}}なら月額{{price}}でエイリアスを{{aliases}}個使えます。",
    alias_cap_upsell_benefit_unlimited:
      "{{plan}}なら月額{{price}}でエイリアスを無制限に使えます。",
    alias_cap_upsell_alternative:
      "さらに必要な場合は、{{plan}}がエイリアスの上限をなくします。",
    alias_cap_upsell_title: "エイリアスを増やす",
    alias_cap_upsell_cta: "{{plan}}にアップグレード",
    special_offer_button: "特別オファー",
    special_offer_title: "プライベートなメールを半額で",
    special_offer_subtitle: "最初の12か月が50%オフ",
    special_offer_terms: "最初の{{months}}か月が{{percent}}%オフ",
    special_offer_price_period: "月額",
    special_offer_save_badge: "{{percent}}%オフ",
    special_offer_unavailable:
      "このオファーは終了しました。通常価格でアップグレードできます。",
    special_offer_checkout_error:
      "決済を開始できませんでした。もう一度お試しください。",
    special_offer_was_price: "以前は月額{{price}}",
    special_offer_original_price: "通常価格：{{price}}",
    special_offer_cta: "{{percent}}%オフで始める",
    special_offer_feature_aliases: "エイリアス無制限",
    special_offer_feature_vanguard: "Vanguardで強化されたセキュリティ",
    special_offer_feature_storage: "500 GBの暗号化ストレージ",
    special_offer_why_body:
      "Aster は小さなチームで運営する独立した企業で、皆さまのご支援は私たちにとって大きな意味があります。サブスクリプションはサービスの運営を支え、Aster を毎日丁寧に開発し続けることを可能にしています。このオファーで、より気軽に始めていただけます。",
    special_offer_why_label: "このオファーを提供する理由",
    special_offer_feature_vanguard_body:
      "アプリロックと高度なプライバシー保護。",
    special_offer_feature_domains_body:
      "独自ドメインのアドレスから送信できます。",
    special_offer_feature_domains: "カスタムドメイン最大30個",
    special_offer_feature_storage_body:
      "何年分ものメールとファイルを保存できます。",
    special_offer_feature_aliases_body:
      "サイトごとに専用のアドレスを使えます。",
    special_offer_fine_print:
      "最初の{{months}}か月は月額{{offer_price}}です。その後は、設定で解約するまで月額{{price}}で更新されます。",
    special_offer_dismiss: "このオファーを今後表示しない",
    special_offer_dismissed_toast: "今後は表示しません。",
    special_offer_success_title:
      "ありがとうございます。Nova をご利用いただけます。",
    special_offer_success_body:
      "ご登録ありがとうございます。皆さまのご支援が私たちの大きな励みです。",
    special_offer_hero_duration: "{{months}}か月間",
    special_offer_price_period_year: "年額",
    special_offer_hero_duration_year: "最初の1年間",
    special_offer_fine_print_year:
      "最初の1年間は{{offer_price}}です。その後は、設定で解約するまで年額{{price}}で更新されます。",
    special_offer_billing_period: "請求期間",
    special_offer_black_friday_title:
      "ブラックフライデー:{{months}}か月間{{percent}}%オフ",
    special_offer_black_friday_body:
      "年間プラン、またはStar以外の月間プランを、最初の{{months}}か月間{{percent}}%オフでご利用いただけます。",
    holiday_offer_hero_off: "オフ",
    holiday_offer_hero_first_months: "最初の{{months}}か月間",
    holiday_offer_title: "ホリデーオファー: {{months}}か月間{{percent}}%オフ",
    holiday_offer_body:
      "年間プラン、またはStar以外の月間プランを、最初の{{months}}か月間{{percent}}%オフでご利用いただけます。",
    holiday_offer_mode_label: "オファーの対象",
    holiday_offer_for_me: "自分用",
    holiday_offer_as_gift: "ギフトとして",
    holiday_gift_choose_plan: "贈るプランを選択",
    holiday_gift_for_term: "{{term}}間",
    gift_term_1_month: "1か月",
    gift_term_3_months: "3か月",
    gift_term_6_months: "6か月",
    gift_term_1_year: "1年",
    gift_length_label: "ギフトの期間",
    gift_star_min_term: "3か月以上で利用できます",
    gift_button_hide: "ギフトボタンを非表示",
    gift_button_dont_show: "ギフトボタンを今後表示しない",
    gift_button_hidden_toast: "ギフトボタンを非表示にしました。",
    gift_error_limit_reached:
      "このオファーで購入できるギフトの上限に達しました。",
    gift_error_checkouts_open:
      "未完了のギフト購入が複数あります。しばらくしてからもう一度お試しください。",
    gift_error_unavailable: "現在ギフトはご利用いただけません。",
    gift_error_already_redeemed: "このギフトはすでに受け取り済みです。",
    gift_error_void: "このギフトは無効になりました。",
    gift_error_not_found:
      "このギフトリンクは無効です。リンク全体をコピーしたか確認してください。",
    gift_error_own_purchase:
      "ご自身で購入したギフトは受け取れません。贈る相手にリンクを送ってください。",
    gift_error_recipient_has_plan:
      "このアカウントにはすでに有料プランがあります。ギフトを使うには、無料プランのアカウントでサインインしてください。",
    gift_error_generic: "問題が発生しました。もう一度お試しください。",
    gift_status_ready: "送信可能",
    gift_status_redeemed: "受け取り済み",
    gift_status_void: "無効",
    gift_link_copied: "ギフトリンクをコピーしました",
    gift_row_title: "{{plan}}（{{term}}間）",
    gift_copy_link: "リンクをコピー",
    gift_buy_unavailable: "現在ギフトは販売していません。",
    gift_purchase_received:
      "ご購入ありがとうございます。まもなくここにギフトリンクが表示されます。",
    gift_purchase_cancelled: "お支払いをキャンセルしました。請求はありません。",
    gift_back_to_mail: "メールに戻る",
    gift_page_title: "ギフト",
    gift_page_body:
      "各リンクを贈る相手に送ってください。相手はサインインするかアカウントを作成して受け取ります。",
    gift_pending:
      "お支払いを確認しています。まもなくここにギフトリンクが表示されます。",
    gift_buy_title: "ギフトを贈る",
    gift_redeem_unavailable_title: "このギフトは利用できません",
    gift_redeemed_title: "{{plan}}が使えるようになりました",
    gift_redeemed_body: "ギフトは今後{{term}}間有効です。",
    gift_open_mail: "Aster Mailを開く",
    gift_redeem_title: "Aster {{plan}}のギフトが届きました",
    gift_redeem_body:
      "Aster {{plan}}の{{term}}分が贈られました。受け取るには、無料プランのアカウントでサインインしてください。",
    gift_redeem_cta: "ギフトを受け取る",
    gift_redeem_fine_print: "ギフトはサインイン中のアカウントに適用されます。",
    gift_create_account: "アカウントを作成",
    gift_sign_in: "サインイン",
    gift_billing_entry_title: "Asterをギフトで贈る",
    gift_billing_entry_body:
      "ほかの人のためにAsterを購入し、受け取り用のリンクを送れます。",
    gift_billing_entry_cta: "ギフトを贈る",
    gift_hero_line: "Asterを{{percent}}%オフで贈る",
    gift_modal_title: "Asterを贈る",
    gift_page_headline: "Asterを{{percent}}%オフで贈る",
    gift_recipient_benefit:
      "広告のない、暗号化されたプライベートな受信トレイとカレンダーを使えます。",
    gift_offer_ends_on: "オファー終了日: {{date}}",
    gift_features_title: "{{plan}}で使える機能",
    gift_cta_full: "{{plan}}の{{term}}分を{{price}}で贈る",
    gift_how_it_works:
      "お支払いは1回のみです。ギフトが更新されることはありません。",
    gift_page_lead:
      "エンドツーエンド暗号化で保護されたプライベートなメールとカレンダーを、友人や家族に贈れます。プランと期間を選んで1回お支払いいただき、ギフトリンクを送ってください。Asterには広告も投資家もないため、すべてのギフトが今後の開発を支えます。",
    gift_history_title: "あなたのギフト",
    special_offer_ends_in: "終了まであと{{time}}",
    special_offer_not_on_star_monthly: "Starの月間プランは対象外です",
    special_offer_renews_at: "{{months}}か月後は{{price}}で更新されます",
    special_offer_prices_in_usd:
      "価格は米ドル (USD) で表示されており、お支払いも米ドルで行われます。",
    special_offer_success_title_plan:
      "ありがとうございます。{{plan}}をご利用中です。",
    special_offer_choose_plan: "プランを選択",
    plan_billing_terms:
      "サブスクリプションは、解約するまで通常価格で自動的に更新されます。設定からいつでも解約できます。",
    upgrade_offer_note: "{{percent}}%の割引は決済時に適用されます。",
    dns_records_for_domain: "このドメインのDNSレコード：",
    add_dns_records_description:
      "所有権を確認しメールを有効にするには、ドメインレジストラに以下のDNSレコードを追加してください：",
    domains_description:
      "アドレスを作成し、自分のドメインからメールを送信するためにドメインを追加します。認証済みのドメインはエイリアスドメインセレクターに表示されます。",
    domains_page_description:
      "Aster Mail で自分のドメインを使用できます。すでに所有しているドメインを追加するか、新しいドメインを購入すると、Aster Mail が DNS を設定します。認証済みのドメインはエイリアスドメインセレクターに表示されます。",
    add_or_buy_domain: "ドメインを追加または購入",
    add_domain_you_own: "所有しているドメインを追加",
    buy_new_domain: "新しいドメインを購入",
    search_domains_placeholder: "ドメインを検索",
    no_matching_domains: "検索に一致するドメインはありません。",
    domains_send_receive_description:
      "メールの送受信のためにドメインを追加します。認証を完了するにはドメインのDNS設定にアクセスする必要があります。",
    verification_failed_retry: "認証に失敗しました。もう一度お試しください。",
    dns_propagation_close_note:
      "DNSの変更が反映されるまで最大48時間かかる場合があります。このウィザードを閉じて後で確認できます。",
    configure_dns_description:
      "各ステップに従ってドメインを設定してください。AsterはDNS経由でレコードを直接確認します。",
    domain_input_description:
      "ドメイン名を入力してください。追加後、Aster がDNSセットアップを案内します。",
    domain_limit_all_used:
      "現在のプランの{{count}}個のドメインをすべて使用しました。",
    domain_limit_all_used_one:
      "現在のプランには 1 つのドメインが含まれており、すでに使用中です。",
    domain_without_www_note: "wwwやhttps://なしでドメインを入力してください",
    catch_all_label: "キャッチオール",
    bimi_adj_added_title: "タイトルを追加しました。",
    bimi_adj_converted_inline_styles:
      "インラインスタイルを属性に変換しました。",
    bimi_adj_derived_view_box: "viewBox を追加しました。",
    bimi_adj_removed_doctype: "文書型宣言を削除しました。",
    bimi_adj_removed_editor_data: "エディタのデータを削除しました。",
    bimi_adj_removed_metadata: "メタデータを削除しました。",
    bimi_adj_removed_position: "位置のオフセットを削除しました。",
    bimi_adj_removed_size: "固定の幅と高さを削除しました。",
    bimi_adj_removed_unsupported_attributes:
      "サポートされていない属性を削除しました。",
    bimi_adj_set_tiny_ps_profile: "SVG プロファイルを Tiny PS に設定しました。",
    bimi_adjustments_title: "要件を満たすため、Aster がファイルを調整しました:",
    bimi_auto_checking:
      "このページを開いている間、Aster がレコードを自動的に確認します。",
    bimi_check_again: "再確認",
    bimi_checking: "確認中",
    bimi_choose_file: "ファイルを選択",
    bimi_dmarc_invalid:
      "DMARC レコードを読み取れません。有効なレコードに置き換えてください。",
    bimi_dmarc_missing:
      "p=quarantine または p=reject を含む DMARC レコードを追加してください。",
    bimi_dmarc_not_enforced:
      "DMARC ポリシーを p=quarantine または p=reject に変更してください。",
    bimi_dmarc_organization_not_enforced:
      "親ドメインの DMARC ポリシーも quarantine または reject である必要があります。",
    bimi_dmarc_partial:
      "DMARC レコードから pct タグを削除するか、100 に設定してください。",
    bimi_dmarc_ready: "DMARC ポリシーは quarantine または reject です。",
    bimi_dmarc_subdomain_policy_none:
      "DMARC レコードの sp タグを quarantine または reject に変更してください。",
    bimi_drop_here: "SVG ロゴをここにドラッグしてください。",
    bimi_err_doctype_entities:
      "このファイルはカスタムエンティティを宣言しています。これは許可されていません。",
    bimi_err_empty: "画像が空です。",
    bimi_err_external_reference:
      "このファイルは外部リソースにリンクしています。これは許可されていません。",
    bimi_err_invalid_reference:
      "このファイルには壊れた内部参照が含まれています。",
    bimi_err_invalid_value:
      "このファイルには許可されていない属性値が含まれています。",
    bimi_err_malformed: "このファイルは有効な SVG ではありません。",
    bimi_err_missing_view_box:
      "画像に viewBox がありません。viewBox を含めて書き出してください。",
    bimi_err_not_square:
      "ロゴが正方形ではありません。幅と高さを同じにしてください。",
    bimi_err_not_svg: "このファイルは SVG 画像ではありません。",
    bimi_err_not_utf8:
      "このファイルはテキスト形式の SVG ファイルではありません。",
    bimi_err_raster_image:
      "このファイルには埋め込みのビットマップ画像が含まれています。ベクター図形のみを使用してください。",
    bimi_err_script_content:
      "このファイルにはスクリプトが含まれています。これは許可されていません。",
    bimi_err_text_not_outlined:
      "ロゴにテキストが含まれています。書き出す前にテキストをアウトライン化してください。",
    bimi_err_too_complex:
      "画像が複雑すぎます。簡略化してから、もう一度書き出してください。",
    bimi_err_too_large: "ファイルが大きすぎます。",
    bimi_err_unsupported_element:
      "このファイルには許可されていない要素が含まれています。",
    bimi_err_unsupported_style:
      "このファイルでは、フィルタ、マスク、スタイルシートなど、許可されていないスタイルや効果が使用されています。",
    bimi_error_domain_not_active:
      "ロゴを公開する前に、このドメインの設定を完了してください。",
    bimi_error_file_too_large: "ファイルが 64 KB を超えています。",
    bimi_error_logo_required: "公開する前にロゴをアップロードしてください。",
    bimi_error_not_svg_file: "SVG ファイルを選択してください。",
    bimi_error_throttled: "しばらく待ってから、もう一度お試しください。",
    bimi_errors_title: "このファイルはブランドロゴとして使用できません:",
    bimi_last_checked: "最終確認: {time}",
    bimi_logo_public_note:
      "ロゴは公開されます。あなたのメールを受け取った人は誰でも表示できます。",
    bimi_logo_ready: "ロゴは要件を満たしています。",
    bimi_managed_note:
      "このドメインは Aster で購入されたため、DNS レコードは自動的に追加されます。",
    bimi_preview_alt: "ブランドロゴのプレビュー",
    bimi_preview_dark: "ダーク",
    bimi_preview_inbox_subject: "最新のお知らせ",
    bimi_preview_inbox_title: "受信トレイでの表示",
    bimi_preview_light: "ライト",
    bimi_publish: "ロゴを公開",
    bimi_publishing: "公開中",
    bimi_record_conflict:
      "このドメインには別の BIMI レコードが存在します。このレコードだけが残るように、もう一方を削除してください。",
    bimi_record_external:
      "既存の BIMI レコードは別のホストを指しています。Aster のホスティングを使用するには、このレコードに置き換えてください。",
    bimi_record_host: "ホスト",
    bimi_record_missing:
      "レコードはまだ確認できません。DNS の変更が反映されるまで最大 48 時間かかる場合があります。",
    bimi_record_removed:
      "Aster はこのレコードを検出できなくなりました。DNS プロバイダで再度追加してください。",
    bimi_record_published: "レコードは公開されています。",
    bimi_record_title: "DNS プロバイダでこのレコードを追加してください",
    bimi_record_type: "タイプ",
    bimi_copy_field: "{field}をコピー",
    bimi_record_value: "値",
    bimi_replace_logo: "ロゴを置き換える",
    bimi_req_auth_fail:
      "まず、このドメインの SPF レコードと DKIM レコードを確認してください。",
    bimi_req_auth_ok: "SPF と DKIM は確認済みです。",
    bimi_req_auth_title: "メール認証",
    bimi_req_dmarc_title: "DMARC の適用",
    bimi_req_not_checked: "まだ確認されていません。",
    bimi_requirements_title: "要件",
    bimi_row_attention:
      "ロゴは公開されていますが、満たされていない要件があります。",
    bimi_row_draft: "ロゴの準備ができました。公開すると使用を開始できます。",
    bimi_row_external:
      "このドメインには、別のホストを指す BIMI レコードがあります。",
    bimi_row_inactive:
      "ブランドロゴを追加するには、このドメインの設定を完了してください。",
    bimi_row_live: "ロゴは公開されています。",
    bimi_row_off:
      "ブランドロゴに対応した受信トレイで、メールの横にロゴを表示します。",
    bimi_row_pending: "DNS レコードを追加してから、もう一度確認してください。",
    bimi_row_pending_managed:
      "DNS レコードを公開しています。数分かかる場合があります。",
    bimi_rule_safe: "スクリプトや外部リンクを含まない",
    bimi_rule_size: "Aster による最適化後に 32 KB 以下",
    bimi_rule_square: "正方形で、幅と高さが同じ",
    bimi_rule_svg: "SVG ファイル",
    bimi_rule_vector: "ベクター図形のみで、テキストはアウトライン化済み",
    bimi_rules_title: "ファイルの要件",
    bimi_set_up: "設定",
    bimi_state_attention: "要対応",
    bimi_state_draft: "未公開",
    bimi_state_external: "外部で管理",
    bimi_state_live: "公開中",
    bimi_state_pending: "DNS 待ち",
    bimi_step_logo: "ロゴ",
    bimi_step_of: "ステップ {current}/{total}",
    bimi_step_publish: "公開",
    bimi_title: "ブランドロゴ",
    mta_sts_title: "MTA-STS",
    mta_sts_set_up: "設定",
    mta_sts_state_locked: "有料プラン",
    mta_sts_state_retiring: "無効化中",
    mta_sts_state_pending_dns: "DNS を待機中",
    mta_sts_state_pending_certificate: "証明書を発行中",
    mta_sts_state_live: "有効",
    mta_sts_state_attention: "要確認",
    mta_sts_row_off: "このドメイン宛てのメールに暗号化接続を必須にします。",
    mta_sts_row_locked:
      "ホスト型 MTA-STS は Nova、Supernova、Duo、Family で利用できます。",
    mta_sts_row_retiring:
      "ポリシーを無効にしています。送信者のキャッシュの有効期限が切れると、暗号化は必須ではなくなります。",
    mta_sts_row_pending_dns:
      "MTA-STS の設定に表示されている DNS レコードを追加してください。",
    mta_sts_row_pending_dns_managed:
      "Aster が DNS レコードを追加しています。数分かかる場合があります。",
    mta_sts_row_pending_certificate:
      "DNS レコードは設定済みです。Aster が証明書を発行しています。",
    mta_sts_row_live: "送信者はポリシーを見つけて利用できます。",
    mta_sts_row_attention:
      "変更がありました。MTA-STS の設定を開いて確認してください。",
    mta_sts_row_inactive:
      "MTA-STS を設定するには、まずこのドメインを認証してください。",
    mta_sts_attention_plan:
      "ご利用のプランにはホスト型 MTA-STS が含まれていません。ポリシーを維持するには、プランをアップグレードしてください。",
    mta_sts_attention_domain:
      "このドメインは認証されていないため、Aster はポリシーを配信していません。再度配信するには、ドメインを認証してください。",
    mta_sts_attention_certificate:
      "Aster はポリシーホストの証明書を発行できませんでした。CNAME レコードが表示された値と一致していることを確認してから、もう一度確認してください。",
    mta_sts_attention_records:
      "1 つ以上の DNS レコードが見つからないか、一致していません。表示された値に合わせて更新してください。",
    mta_sts_record_policy_host: "ポリシーホスト",
    mta_sts_record_policy_id: "ポリシー ID",
    mta_sts_record_tls_reporting: "TLS レポート",
    mta_sts_record_optional: "任意",
    mta_sts_status_ok: "検出済み",
    mta_sts_status_missing: "未検出",
    mta_sts_status_wrong: "不一致",
    mta_sts_status_stale: "古い ID",
    mta_sts_status_multiple: "複数のレコード",
    mta_sts_error_throttled:
      "変更の頻度が高すぎます。数分待ってから、もう一度お試しください。",
    mta_sts_error_registrar:
      "Aster はレジストラの DNS レコードを更新できませんでした。しばらくしてから、もう一度お試しください。",
    mta_sts_error_record_conflict:
      "このドメインには別の MTA-STS レコードがすでにあります。削除してから、もう一度お試しください。",
    mta_sts_error_domain_in_use:
      "このドメインの MTA-STS は別のアカウントですでに設定されています。",
    mta_sts_error_capacity:
      "現在、Aster は新しい MTA-STS ポリシーを設定できません。しばらくしてから、もう一度お試しください。",
    mta_sts_error_not_verified:
      "MTA-STS を有効にする前に、このドメインを認証してください。",
    mta_sts_error_unsupported:
      "このドメインではホスト型 MTA-STS を利用できません。",
    mta_sts_error_not_enabled:
      "このドメインでは MTA-STS が有効になっていません。",
    mta_sts_locked_description:
      "ホスト型 MTA-STS は、ほかのメールサーバーに対し、暗号化された接続でのみお使いのドメインへメールを配信するよう伝えます。Nova、Supernova、Duo、Family で利用できます。",
    mta_sts_intro:
      "MTA-STS は、ほかのメールサーバーに対し、暗号化され検証された接続でのみお使いのドメインへメールを配信するよう伝えます。ポリシーファイルとその証明書は Aster がホストします。",
    mta_sts_mode_label: "モード",
    mta_sts_mode_testing: "テスト",
    mta_sts_mode_testing_description:
      "送信者は接続の問題を報告しますが、安全な接続に失敗してもメールを配信します。まずこのモードから始めてください。",
    mta_sts_mode_enforce: "強制",
    mta_sts_mode_enforce_description:
      "送信者は安全に接続できない場合、メールを配信しません。",
    mta_sts_turn_on: "有効にする",
    mta_sts_turning_on: "有効にしています",
    mta_sts_save_mode: "モードを保存",
    mta_sts_records_title: "DNS レコード",
    mta_sts_records_description:
      "これらのレコードを DNS プロバイダで追加してください。Aster が自動的に確認します。",
    mta_sts_records_managed:
      "このドメインの DNS は Aster が管理しており、これらのレコードを自動的に追加します。",
    mta_sts_tls_reporting_description:
      "TLS レポートのレコードは任意です。接続の問題を Aster に報告するよう送信者に依頼します。",
    mta_sts_certificate_pending:
      "Aster がポリシーホストの証明書を発行しています。通常は数分で完了します。",
    mta_sts_live_message: "ポリシーは {url} で公開されています。",
    mta_sts_policy_preview: "ポリシーファイル",
    mta_sts_retiring_message:
      "MTA-STS を無効にしています。{date} までは送信者にモード none のポリシーが配信され、その後 Aster は配信を停止します。MTA-STS を維持するには、もう一度有効にしてください。",
    mta_sts_turn_off: "MTA-STS を無効にする",
    mta_sts_turn_off_description:
      "送信者のキャッシュ済みポリシーの有効期限が切れると、暗号化接続は必須ではなくなります。",
    mta_sts_turn_off_title: "MTA-STS を無効にしますか？",
    mta_sts_turn_off_body:
      "送信者がキャッシュを更新できるよう、Aster はモード none のポリシーを 8 日間配信してから配信を停止します。その後、DNS レコードを削除できます。",
    mta_sts_turn_off_confirm: "無効にする",
    mta_sts_check_again: "もう一度確認",
    mta_sts_checking: "確認中",
    mta_sts_last_checked: "最終確認: {date}",
    mta_sts_plan_feature: "ホスト型 MTA-STS",
    mta_sts_plan_feature_description:
      "Aster がカスタムドメインの MTA-STS ポリシーをホストするため、送信者は暗号化された接続でのみメールを配信します。",
    bimi_turn_off: "オフにする",
    bimi_turn_off_body:
      "ロゴのホスティングはすぐに停止し、受信トレイには代わりにデフォルトのアイコンが表示されます。",
    bimi_turn_off_confirm: "オフにする",
    bimi_turn_off_description: "受信トレイでのロゴ表示を停止します。",
    bimi_turn_off_remove_record:
      "DNS プロバイダから default._bimi の TXT レコードを削除してください。",
    bimi_turn_off_title: "ブランドロゴをオフにしますか?",
    bimi_uploading: "アップロード中",
    bimi_verified_mark_note:
      "受信トレイによっては、認証済みマーク証明書を持つドメインにのみブランドロゴを表示します。",
    catch_all_description:
      "このドメインの任意のアドレスに送信されたメールを受信します",
    set_host_root:
      "ホストを@に設定してください。ドメイン名はプロバイダーが自動的に追加するため、入力しないでください。",
    use_exact_host:
      "以下に表示される正確なホスト/名前を使用してください（セレクタープレフィックスを含む）",
    verification_description:
      "TXTレコードを追加してこのドメインの所有権を証明してください。他のレコードが確認される前にこれが必要です。",
    mx_description:
      "受信メールをAsterのメールサーバーにルーティングします。このレコードがないと、カスタムドメインでメールを受信できません。",
    spf_description:
      "ドメインに代わってAsterがメールを送信することを許可します。これにより、メールがスパムとしてマークされるのを防ぎます。",
    dkim_description:
      "ドメインから送信されたメールが本物で改ざんされていないことを確認するための暗号署名を追加します。",
    dmarc_description:
      "SPFまたはDKIMチェックに失敗したメールの受信サーバーでの処理方法を定義します。これにより、ドメインのなりすましを防ぎます。",
    verification_help:
      "ほとんどのレジストラにはDNSまたはゾーンエディターセクションがあります。「レコードの追加」や「DNSの管理」などのオプションを探してください。レコードタイプとしてTXTを選択してください。",
    mx_help:
      "MXレコードは、ドメイン宛てのメールの配送先を他のメールサーバーに伝えます。優先度の数値はサーバーが試される順序を決め、数値が小さいものから順に試されます。",
    spf_help:
      "SPFレコードはドメインのメール送信が許可されているメールサーバーを指定するTXTレコードです。ドメインごとにSPFレコードは1つだけ存在する必要があります。",
    dkim_help:
      "DKIMはEd25519暗号署名を使用します。Asterを通じて送信される各メールは秘密鍵で署名され、受信サーバーはDNS内のこの公開鍵を使用して署名を確認します。",
    dmarc_help:
      "DMARCはSPFとDKIMを基にして、認証されていないメールの処理方法を制御します。「quarantine」ポリシーは受信者に疑わしいメールをスパムとしてフラグするよう指示します。",
    host_required: "{{label}}のホストを入力してください。",
    host_invalid_characters:
      "{{label}} サーバー名に無効な文字が含まれています。mail.example.com のようにホスト名のみを入力してください。",
    host_private_address:
      "ローカルやプライベートのアドレスではなく、公開されているメールサーバーを入力してください。プロバイダーから提供された公開ホスト名を使用してください。",
    incoming_server_invalid:
      "有効なサーバーアドレスではありません。imap.example.com のようにホスト名のみを入力してください。",
    incoming_port_error: "1 〜 65535 のポート番号を入力してください。",
    incoming_mail_server: "受信メールサーバー",
    smtp_server: "SMTPサーバー",
    smtp_server_required: "SMTPサーバーのホストを入力してください。",
    smtp_server_invalid:
      "有効な送信サーバーではありません。smtp.example.com のようにホスト名のみを入力してください。",
    smtp_private_address_error:
      "ローカルやプライベートのアドレスではなく、公開されているメールサーバーを入力してください。プロバイダーから提供された公開ホスト名を使用してください。",
    smtp_port_error: "1 〜 65535 のポート番号を入力してください。",
    smtp_username_required: "SMTPユーザー名を入力してください。",
    smtp_password_required: "SMTPパスワードを入力してください。",
    label_color_invalid:
      "この色は使用できません。パレットから選択してください。",
    smtp_test_failed:
      "送信サーバーのテストに失敗しました。下のサーバー、ポート、パスワードを確認してください。",
    deleted_emails_count: "{{count}}件のメールを削除しました",
    edit_external_account_description:
      "外部アカウントの設定を更新します。認証情報を変更するには、もう一度入力してください。",
    add_external_account_description:
      "外部のPOP3またはIMAPアカウントを接続してメールをインポートします。",
    account_info: "アカウント情報",
    incoming_mail: "受信メール",
    protocol: "プロトコル",
    server_host: "サーバーホスト",
    port: "ポート",
    username: "ユーザー名",
    use_tls: "TLSを使用",
    outgoing_mail_smtp: "送信メール（SMTP）",
    same_as_incoming: "受信と同じ",
    smtp_server_host: "SMTPサーバーホスト",
    smtp_username: "SMTPユーザー名",
    smtp_password: "SMTPパスワード",
    label: "ラベル",
    label_name: "ラベル名",
    label_color: "ラベルの色",
    label_name_placeholder: "例：仕事用メール",
    sync_settings: "同期設定",
    sync_frequency: "同期頻度",
    imap_folders: "IMAPフォルダ",
    fetch_folders: "フォルダを取得",
    msgs: "通",
    new: "新着",
    showing_folders: "{{total}}件中{{shown}}件のフォルダを表示",
    no_folders_found: "フォルダが見つかりません。",
    advanced_settings: "詳細設定",
    tls_method: "TLS方式",
    connection_timeout: "接続タイムアウト（秒）",
    import_existing_mail: "既存のメールをインポート",
    import_existing_mail_off:
      "アカウントを追加した後に届いたメールだけを取り込みます。",
    import_existing_mail_on: "アカウントにすでにあるメールもインポートします。",
    test_connection: "接続をテスト",
    test_smtp: "SMTPをテスト",
    syncing: "同期中...",
    syncing_progress: "同期中（{{processed}}/{{total}}）",
    fetching_emails: "メールを取得中...",
    sync_failed:
      "同期が完了しませんでした。Aster Mail が自動的に再試行します。両側のメールは安全です。",
    not_synced: "未同期",
    sync_failed_detail:
      "{{time}} の前回の同期は完了しませんでした。もう一度お試しいただくか、アカウントのパスワードを確認してください。",
    external_accounts: "外部アカウント",
    external_accounts_description:
      "外部のメールアカウントを接続して、他のプロバイダーからメールをインポートして送信できます。",
    add_account: "アカウントを追加",
    remove_account: "アカウントを削除",
    no_external_accounts: "外部アカウントはありません",
    no_external_accounts_description:
      "外部のメールアカウントを接続して、他のプロバイダーからメールをインポートして送信しましょう",
    external_account_count: "{{count}}件の外部アカウント",
    external_account_health_summary: "同期の状態",
    external_account_health_ok: "正常",
    external_account_health_failing: "エラー",
    external_account_health_reauth: "サインインが必要",
    email_count: "{{count}}件のメール",
    purge_confirm_message:
      "{{email}}からインポートした{{count}}件のメールをすべて完全に削除します。この操作は元に戻せません。",
    this_account: "このアカウント",
    storage_limit_reached: "ストレージの上限に達しました",
    auto_forward_title: "自動転送",
    forwarding_conditions_newer:
      "このルールは、このバージョンのアプリが対応していないフィルタを使用しています。フィルタを変更するには、アプリを再読み込みするかアップデートしてください。",
    forwarding_conditions_unreadable:
      "この条件を読み取れないため、このルールはメールを転送しません。ルールを編集または削除してください。",
    forwarding_unreadable_badge: "転送していません",
    forwarding_addresses_changed:
      "このルールは、ここに表示されていないアドレスにも転送します。再読み込みしてから、もう一度ルールを編集してください。",
    forwarding_failed_badge: "配信されていません",
    forwarding_failed_encryption:
      "暗号化を必須にするがオンになっていますが、{{ address }} には PGP 鍵がないため、メッセージは転送されません。暗号化設定で暗号化を必須にするをオフにするか、受信者の公開鍵を追加してください。",
    forwarding_failed_generic:
      "{{ address }} への前回の転送に失敗しました: {{ error }}",
    forwarding_failed_count: "転送されなかったメッセージ: {{ count }}",
    forwarding_pending_verification: "確認待ち",
    resend_verification_email: "確認メールを再送信",
    forwarding_awaiting_verification:
      "転送を開始するには、{{ addresses }} に送信されたコードを入力してください。",
    forwarding_verification_sent:
      "確認メールを {{ address }} に送信しました。確認後に転送が始まります。",
    forwarding_verification_resent:
      "確認メールを {{ address }} に再送信しました",
    forwarding_confirmed_success:
      "宛先を確認しました。転送が有効になりました。",
    forwarding_confirmed_failed:
      "この確認リンクは無効か期限切れです。ルールから新しいリンクを送信してください。",
    forwarding_enter_code: "{{ address }} の確認コード",
    forwarding_code_placeholder: "8 桁のコード",
    forwarding_confirm_code: "確認",
    forwarding_resend_code: "コードを再送信",
    forwarding_code_confirmed:
      "{{ address }} を確認しました。このアドレスへの転送が有効になりました。",
    forwarding_code_invalid:
      "コードが正しくありません。確認メールを確認して、もう一度お試しください。",
    forwarding_code_expired:
      "このコードは有効期限が切れています。確認メールを再送信して新しいコードを取得してください。",
    forwarding_code_attempts_exhausted:
      "誤ったコードの入力回数が多すぎます。確認メールを再送信して新しいコードを取得してください。",
    forwarding_send_failed:
      "{{ address }} に確認メールを送信できませんでした。再送信してもう一度お試しください。",
    forwarding_send_rejected:
      "{{ address }} のメールサーバーが確認メールを拒否しました。アドレスを確認してから再送信してください。",
    auto_forward_description:
      "条件に基づいて受信メールを他のアドレスに自動転送します。Asterのサーバーは受信時にメールを確認し、条件にはメッセージの本文と添付ファイルの詳細を含めることができます。この確認でメールの内容が保存されたりログに記録されたりすることはなく、エンドツーエンドで暗号化されたメールの内容は読み取れません。",
    add_rule: "ルールを追加",
    edit_forwarding_rule: "転送ルールを編集",
    create_forwarding_rule: "転送ルールを作成",
    no_forwarding_rules: "転送ルールはありません",
    create_rule_description:
      "メールを他のアドレスに自動転送するルールを作成します",
    try_different_search: "別の検索語を試してください",
    allowlist_title: "許可リスト",
    allowlist_description:
      "許可した送信者からのメールはスパムとしてマークされません。",
    add_to_allowlist: "許可リストに追加",
    allowlist_popup_description:
      "この送信者またはドメインからのメールはスパムとしてマークされず、常に受信トレイに届きます。",
    entire_domain: "ドメイン全体",
    unreadable_entry_title: "読み取れない項目",
    unreadable_entry_hint:
      "このデバイスではこの項目を読み取れません。削除するまで適用されたままです。",
    unreadable_entries_notice:
      "一部の項目はこのデバイスで読み取れないため、ここには表示されません。",
    external_accounts_limit_reached:
      "接続できるアカウントは最大 {{count}} つです。別のアカウントを追加するには、まず 1 つ削除してください。",
    ext_v2_smtp_verify_failed:
      "SMTP サーバーがサインインを拒否しました。サーバー、ポート、ユーザー名、パスワードを確認して、もう一度お試しください。",
    ext_v2_send_only_credentials_invalid:
      "送信設定の一部が無効です。各項目を確認して、もう一度お試しください。",
    ext_v2_mode_invalid: "このアカウントの種類はサポートされていません。",
    ext_v2_mode_unavailable:
      "このアカウントの種類はご利用のアカウントでは使用できません。",
    ext_v2_from_not_verified:
      "このアカウントからは、確認済みのアドレスでのみ送信できます。",
    ext_v2_account_paused_send:
      "このアカウントは一時停止中のため、送信できません。再開するには、プランをアップグレードするか、別のアカウントを削除してください。",
    ext_v2_account_changed:
      "編集中にこのアカウントが変更されました。ページを再読み込みして、もう一度お試しください。",
    ext_v2_test_throttled:
      "接続テストの回数が多すぎます。数分待ってから、もう一度お試しください。",
    ext_v2_send_only_limit_reached:
      "ご利用のプランの送信専用アカウントの上限に達しました。",
    ext_v2_sync_limit_reached:
      "ご利用のプランの同期アカウントの上限に達しました。",
    ext_v2_protocol_tooltip_smtp: "アカウントの SMTP サーバー経由で送信します",
    ext_v2_send_only_badge: "送信専用",
    ext_v2_send_only_tooltip:
      "Aster Mail はこのアドレスから送信しますが、メールは取得しません。",
    ext_v2_plan_paused_badge: "一時停止中",
    ext_v2_plan_paused_tooltip:
      "このアカウントはプランの上限を超えているため、一時停止されています。再開するには、プランをアップグレードしてください。",
    ext_v2_sync_limit_footer:
      "同期アカウントの上限に達しました。送信専用アカウントは引き続き追加できます。",
    ext_v2_send_only_limit_footer:
      "送信専用アカウントの上限に達しました。同期アカウントは引き続き追加できます。",
    ext_v2_mode_chooser_title: "アカウントを追加",
    ext_v2_mode_chooser_description:
      "Aster Mail でこのアカウントをどのように使うか選択してください。",
    ext_v2_mode_sync_title: "メールを同期",
    ext_v2_mode_sync_description:
      "Aster Mail がアカウントからメールを取得し、そのアカウントから送信することもできます。",
    ext_v2_mode_send_only_title: "送信専用",
    ext_v2_mode_send_only_description:
      "アドレスの SMTP サーバー経由で送信します。Aster Mail がメールを取得することはありません。",
    ext_v2_upgrade_badge: "アップグレード",
    ext_v2_send_only_add_title: "送信専用アカウントを追加",
    ext_v2_send_only_edit_title: "送信専用アカウントを編集",
    ext_v2_send_only_description:
      "メールプロバイダの SMTP 情報を入力してください。Aster Mail はパスワードを暗号化し、このアカウントからメールを取得することはありません。",
    ext_v2_from_address: "差出人アドレス",
    ext_v2_from_name: "表示名",
    ext_v2_send_only_verify_note:
      "保存すると、Aster Mail は SMTP サーバーにサインインしてこの情報を確認します。",
    ext_v2_send_only_verifying: "確認中...",
    ext_v2_field_host_invalid: "有効な SMTP サーバー名を入力してください。",
    ext_v2_field_port_invalid:
      "ポート 465、587、または 2525 を使用してください。",
    ext_v2_field_username_invalid: "有効なユーザー名を入力してください。",
    ext_v2_field_password_invalid: "有効なパスワードを入力してください。",
    ext_v2_field_from_address_invalid:
      "有効なメールアドレスを入力してください。",
    ext_v2_field_from_name_invalid:
      "表示名は 1 行で、128 文字以内にしてください。",
    ext_v2_usage_send_only_accounts: "送信専用アカウント",
    ext_v2_oauth_limit_reason:
      "ご利用のプランの外部アカウントの上限に達しました。",
    ext_v2_upgrade_send_only_note:
      "プランをアップグレードすると、送信専用アカウントをさらに追加できます。",
    ext_v2_plan_free_import: "1、一方向の取り込み",
    ext_v2_plan_tip_external_accounts:
      "IMAP または POP3 で、ほかのメールアカウントのメールを Aster Mail に取り込みます。Free プランでは、1 つのアカウントのメールを一方向で取り込みます。",
    ext_v2_plan_f_send_only_accounts: "送信専用アカウント",
    ext_v2_plan_tip_send_only_accounts:
      "別のアドレスから、その SMTP サーバー経由で送信します。Aster Mail がこれらのアカウントのメールを取得することはありません。",
    ext_v2_plan_f_two_way_sync: "双方向同期",
    ext_v2_plan_tip_two_way_sync:
      "Aster Mail でメールを既読にしたり、スターを付けたり、移動や削除をしたりすると、同じ変更がもう一方のアカウントにも反映されます。",
    ext_v2_plan_f_instant_sync: "即時同期",
    ext_v2_plan_tip_instant_sync:
      "ほかのアカウントの新着メールは、スケジュールを待たずに配信と同時に届きます。",
    ext_v2_plan_f_source_cleanup: "元のアカウントから削除",
    ext_v2_plan_tip_source_cleanup:
      "メールが Aster Mail に安全に保存されたら、もう一方のアカウントから古いコピーを削除します。",
    ext_v2_plan_f_catch_all_send: "任意のキャッチオールアドレスから送信",
    ext_v2_plan_tip_catch_all_send:
      "キャッチオールを有効にしたカスタムドメインの任意のアドレスから送信や返信ができます。",
    ext_v2_plan_f_custom_domain_primary: "カスタムドメインをメインアドレスに",
    ext_v2_plan_tip_custom_domain_primary:
      "独自ドメインのアドレスをアカウントのメインアドレスにできます。",
    ext_v2_plan_feat_external_accounts:
      "双方向同期の外部アカウント {{value}} 件",
    ext_v2_plan_desc_external_accounts:
      "双方向同期、即時配信、元のアカウントの古いメールの整理",
    ext_v2_plan_synced_accounts_suffix: "外部アカウント (双方向同期)",
    ext_v2_rule_field_source: "受信経路",
    ext_v2_rule_source_aster: "Aster のアドレス",
    ext_v2_notify_sources_title: "受信元",
    ext_v2_notify_sources_description:
      "新着メールを通知する受信元を選択します。",
    ext_v2_notify_source_all: "すべての新着メール",
    ext_v2_notify_source_none: "なし",
    ext_v2_notify_source_save_failed:
      "通知設定を保存できませんでした。もう一度お試しください。",
    ext_v2_source_removed: "削除された受信元",
    ext_v2_source_device: "デバイスからの読み込み",
    ext_v2_source_forwarding: "転送されたメール",
    ext_v2_protocol_tooltip_oauth:
      "プロバイダにサインインして接続されています。Aster Mail がパスワードを見ることはありません。",
    ext_v2_all_limits_footer:
      "同期アカウントと送信専用アカウントの上限に達しました。追加するには、アカウントを削除するかプランをアップグレードしてください。",
    ext_v2_usage_synced_accounts: "同期アカウント",
    ext_v2_usage_over_limit_note:
      "プランの上限を超えたアカウントは一時停止されています。再開するには、プランをアップグレードするかアカウントを削除してください。",
    ext_v2_label_description:
      "Aster Mail はこのアカウントのメールにこのラベルを付けます。",
    ext_v2_folders_inbox_note:
      "受信トレイは常に同期されます。同期したいほかのフォルダを選択してください。",
    ext_v2_tls_description: "サーバーへの接続を暗号化します。",
    ext_v2_smtp_same_description:
      "受信メールのユーザー名とパスワードで送信サーバーにサインインします。",
    ext_v2_folders_selected: "{{total}} 件中 {{selected}} 件を選択",
    ext_v2_sync_frequency_description:
      "Aster Mail がこのアカウントの新着メールを確認する頻度です。",
    ext_v2_advanced_description: "暗号化方式と接続タイムアウト。",
    ext_v2_tls_method_description: "サーバーへの接続の暗号化方式です。",
    ext_v2_timeout_description: "接続が失敗するまでサーバーを待つ秒数です。",
    ext_v2_two_way_needs_imap:
      "双方向同期は、IMAP アカウントとサインインで接続したアカウントでのみ利用できます。",
    ext_v2_two_way_unverified:
      "双方向同期をオンにするには、まずこのアカウントへの接続をテストしてください。",
    ext_v2_two_way_needs_folders:
      "双方向同期をオンにするには、まず同期するフォルダを選択してください。",
    ext_v2_cleanup_needs_two_way:
      "サーバー上のメールを整理するには、まず双方向同期をオンにしてください。",
    ext_v2_two_way_title: "双方向同期",
    ext_v2_two_way_label: "変更をこのアカウントに反映する",
    ext_v2_two_way_description:
      "Aster でメールを既読にしたり、フラグを付けたり、移動や削除をしたりすると、同じ変更が {{email}} にも反映されます。",
    ext_v2_two_way_on: "双方向同期はオンです。",
    ext_v2_two_way_off: "双方向同期はオフです。",
    ext_v2_two_way_confirm_title: "双方向同期をオンにしますか？",
    ext_v2_two_way_confirm_message:
      "Aster でメールを既読にする、フラグを付ける、移動する、または削除すると、同じ変更が {{email}} にも反映されます。Aster で削除したメッセージは {{email}} でもゴミ箱に移動します。",
    ext_v2_two_way_confirm_action: "オンにする",
    ext_v2_two_way_matching:
      "Aster は既存のメールを {{email}} と照合しています。これまでに {{count}} 件のメッセージを照合しました。",
    ext_v2_two_way_pending: "{{count}} 件の変更が同期待ちです。",
    ext_v2_two_way_failing:
      "{{count}} 件の変更が {{email}} に反映されませんでした。Aster が自動的に再試行します。",
    ext_v2_two_way_up_to_date: "すべての変更が同期済みです。",
    ext_v2_two_way_paused_no_trash:
      "Aster が {{email}} のゴミ箱フォルダを見つけられないため、双方向同期は一時停止しています。",
    ext_v2_cleanup_title: "サーバーのクリーンアップ",
    ext_v2_cleanup_description:
      "Aster が保存した後、{{email}} の古いメールをゴミ箱に移動します。フラグ付きのメールはそのまま残ります。",
    ext_v2_cleanup_label: "メールをゴミ箱に移動するまでの期間",
    ext_v2_cleanup_never: "しない",
    ext_v2_cleanup_days: "{{count}} 日後",
    ext_v2_cleanup_review_title: "最初のクリーンアップを確認",
    ext_v2_cleanup_review_description:
      "Aster が何かを移動する前に、最初のクリーンアップの対象を確認してください。",
    ext_v2_cleanup_preview: "確認",
    ext_v2_cleanup_summary_count:
      "{{count}} 件のメッセージが {{email}} のゴミ箱に移動されます。",
    ext_v2_cleanup_summary_none:
      "移動の対象になるほど古いメッセージはまだありません。対象になるとクリーンアップが実行されます。",
    ext_v2_cleanup_summary_oldest: "最も古いメッセージ：{{date}}",
    ext_v2_cleanup_summary_folders: "フォルダ：{{folders}}",
    ext_v2_cleanup_skipped_flagged:
      "フラグ付きの {{count}} 件のメッセージはそのまま残ります。",
    ext_v2_cleanup_skipped_no_id:
      "Aster が確実に照合できないため、{{count}} 件のメッセージはそのまま残ります。",
    ext_v2_cleanup_confirm: "クリーンアップをオンにする",
    ext_v2_cleanup_active:
      "{{count}} 日より古いメールは、Aster が保存した後に {{email}} のゴミ箱に移動されます。",
    ext_v2_cleanup_confirmed: "サーバーのクリーンアップはオンです。",
    ext_v2_cleanup_saved: "クリーンアップの設定を保存しました。",
    ext_v2_cleanup_paused_plan:
      "ご利用のプランに含まれていないため、クリーンアップは一時停止しています。",
    ext_v2_cleanup_paused_no_trash:
      "Aster が {{email}} のゴミ箱フォルダを見つけられないため、クリーンアップは一時停止しています。",
    ext_v2_cleanup_history: "クリーンアップ履歴",
    ext_v2_cleanup_history_empty: "まだクリーンアップは実行されていません。",
    ext_v2_cleanup_run_moved:
      "{{eligible}} 件中 {{moved}} 件のメッセージを移動しました",
    ext_v2_cleanup_run_skipped: "{{count}} 件スキップ",
    ext_v2_cleanup_run_in_progress: "実行中",
    ext_v2_forwarding_title: "転送用アドレス",
    ext_v2_forwarding_description:
      "{{email}} のパスワードを共有せずにメールを受信できます。このアドレスに送信されたメールには {{label}} ラベルが付きます。",
    ext_v2_forwarding_step_copy: "上のアドレスをコピーします。",
    ext_v2_forwarding_step_add:
      "{{email}} の設定で、このアドレスにメールを転送するように設定します。",
    ext_v2_forwarding_step_confirm:
      "{{email}} から確認メッセージが送信された場合、{{label}} ラベルが付いて Aster に届きます。",
    ext_v2_forwarding_create: "アドレスを作成",
    ext_v2_forwarding_created: "転送用アドレスを作成しました。",
    ext_v2_forwarding_last_received: "最後の受信：{{date}}",
    ext_v2_forwarding_never_received: "まだメールを受信していません",
    ext_v2_forwarding_hidden:
      "このアドレスはこのデバイスでは表示できません。新しいアドレスを取得するには、置き換えてください。",
    ext_v2_forwarding_replace: "置き換える",
    ext_v2_forwarding_replace_title: "転送用アドレスを置き換えますか？",
    ext_v2_forwarding_replace_message:
      "Aster は新しいアドレスを作成し、古いアドレスでのメールの受け付けを停止します。その後、{{email}} の転送設定を更新してください。",
    ext_v2_forwarding_replaced: "転送用アドレスを置き換えました。",
    ext_v2_forwarding_remove: "削除",
    ext_v2_forwarding_remove_title: "転送用アドレスを削除しますか？",
    ext_v2_forwarding_remove_message:
      "Aster はこのアドレスでのメールの受け付けを停止します。受信済みのメールは Aster に残ります。",
    ext_v2_forwarding_removed: "転送用アドレスを削除しました。",
    ext_v2_forwarding_limit:
      "ご利用のプランの転送用アドレスの上限に達しました。",
    no_allowed_senders: "許可した送信者はいません",
    add_senders_allowlist_hint:
      "送信者やドメインを追加して、メールが常に受信トレイに届くようにします",
    allowed_senders_count: "{{count}}件の許可した送信者",
    added_on_date: "{{date}}に追加",
    enter_domain_placeholder: "ドメインを入力（例：company.com）",
    enter_email_placeholder: "メールアドレスを入力...",
    remove_count: "削除（{{count}}）",
    select_import_source: "メールのインポート元を選択してください",
    back_to_providers: "← プロバイダーに戻る",
    drop_files_here: "ここにファイルをドロップ",
    drag_drop_files: "ファイルをここにドラッグ＆ドロップしてください",
    supported_import_formats: "MBOX、EML、CSV、PSTファイルに対応しています",
    import_file_attachments_note:
      "有料プランでは、ファイルからのインポートでメッセージと添付ファイルが取り込まれます。無料プランでは、メッセージのみが取り込まれ、添付ファイルは含まれません。",
    browse_files: "ファイルを参照",
    importing_emails_progress: "メールをインポート中...",
    emails_of_total: "{{total}}件中{{current}}件のメール",
    cancel_import: "インポートをキャンセル",
    emails_imported_count: "{{count}}件のメールをインポートしました",
    duplicates_skipped: "{{count}}件の重複をスキップしました",
    import_attachments_filled:
      "以前にインポートした {{count}} 件のメッセージに添付ファイルを追加しました",
    import_attachment_daily_limit:
      "本日のインポート添付ファイルの上限に達したため、一部のメッセージは添付ファイルなしでインポートされました。追加するには、明日同じファイルをもう一度インポートしてください。",
    import_review_attachments_free:
      "{{count}} 件のメッセージに添付ファイルがあります。無料プランでは、これらのメッセージは添付ファイルなしで取り込まれます。添付ファイルも取り込むには、インポートする前にアップグレードしてください。",
    import_attachments_skipped_free:
      "無料プランのファイルインポートには添付ファイルが含まれないため、{{count}} 件のメッセージは添付ファイルなしで取り込まれました。添付ファイルを追加するには、アップグレードしてから同じファイルをもう一度インポートしてください。メッセージが重複することはありません。",
    import_attachments_skipped_retry:
      "{{count}} 件のメッセージは添付ファイルなしで取り込まれました。添付ファイルを追加するには、後で同じファイルをもう一度インポートしてください。メッセージが重複することはありません。",
    import_review_ready: "{{count}} 件のメールをインポートできます。",
    import_review_ready_one: "{{count}} 件のメールをインポートできます。",
    import_review_trash_found:
      "そのうち {{count}} 件は以前のアカウントのゴミ箱にありました。移動先を選択してください。",
    import_review_trash_found_one:
      "そのうち {{count}} 件は以前のアカウントのゴミ箱にありました。移動先を選択してください。",
    import_review_trash_label: "ゴミ箱のメッセージ",
    import_trash_mode_archive: "アーカイブに移動",
    import_trash_mode_archive_hint: "削除せずに受信トレイから外します。",
    import_trash_mode_trash: "ゴミ箱に残す",
    import_trash_mode_trash_hint:
      "Aster はゴミ箱のメッセージを 30 日後に完全に削除します。",
    import_trash_mode_skip: "インポートしない",
    import_trash_mode_skip_hint: "今回のインポートから除外します。",
    import_review_spam_note:
      "迷惑メールの {{count}} 件は迷惑メールフォルダに入ります。",
    import_review_spam_note_one:
      "迷惑メールの {{count}} 件は迷惑メールフォルダに入ります。",
    import_review_start: "インポートを開始",
    import_trash_archived:
      "以前のゴミ箱の {{count}} 件のメールはアーカイブにあります",
    import_trash_archived_one:
      "以前のゴミ箱の {{count}} 件のメールはアーカイブにあります",
    import_trash_kept:
      "{{count}} 件のメールはゴミ箱にあり、30 日後に完全に削除されます",
    import_trash_kept_one:
      "{{count}} 件のメールはゴミ箱にあり、30 日後に完全に削除されます",
    import_trash_skipped:
      "以前のゴミ箱の {{count}} 件のメールをスキップしました",
    import_trash_skipped_one:
      "以前のゴミ箱の {{count}} 件のメールをスキップしました",
    import_drafts_chats_skipped:
      "{{count}}件の下書きとチャットをスキップしました",
    import_invalid_skipped:
      "差出人または内容のない{{count}}件のメッセージをスキップしました",
    import_too_large_skipped:
      "{{count}} 件のメールは {{limit}} MB の上限を超えているため、インポートされませんでした",
    import_folder_hint:
      "メールが見つかりませんか？スパムと送信済みフォルダを確認してください。インポートされたメールがそこに分類されている場合があります。",
    n_failed_count: "{{count}} 件失敗",
    import_failure_read_failed: "ファイルから読み取れなかった項目: {{count}}",
    import_failure_prepare_failed:
      "インポートの準備ができなかった項目: {{count}}",
    import_failure_server_rejected: "サーバーが受け付けなかった項目: {{count}}",
    import_failure_upload_failed:
      "アップロードできなかった項目: {{count}}。接続を確認してください。",
    import_reason_too_large: "大きすぎるためインポートできません",
    import_reason_unreadable_encoding:
      "テキストのエンコードを読み取れませんでした",
    import_reason_missing_sender: "送信者アドレスがありません",
    import_reason_empty_message: "件名、本文、添付ファイルがありません",
    import_reason_unsupported_file: "メールファイルではありません",
    import_reason_unrecognized_format: "ファイル形式を認識できません",
    import_reason_no_messages: "ファイルにメッセージが見つかりません",
    import_reason_parse_failed: "メールとして読み取れませんでした",
    import_reason_read_failed: "ファイルを開けませんでした",
    import_reason_duplicate: "すでにメールボックスにあります",
    import_reason_draft_skipped:
      "下書きまたはチャットのため、インポートしませんでした",
    import_reason_trash_skipped: "ゴミ箱にあるため、インポートしませんでした",
    import_reason_encryption_failed: "暗号化できませんでした",
    import_reason_upload_failed: "アップロードに失敗しました",
    import_reason_server_rejected: "サーバーに拒否されました",
    import_reason_unconfirmed:
      "アップロードを確認できませんでした。もう一度インポートしてください。",
    import_reason_storage_full: "ストレージがいっぱいです",
    import_reason_cancelled: "インポートをキャンセルしました",
    import_skipped_list_title: "インポートされなかった項目（{{count}}）",
    import_download_report: "リストをダウンロード",
    import_report_file: "ファイル",
    import_report_message: "メッセージ",
    import_report_reason: "理由",
    import_report_message_number: "メッセージ {{number}}",
    import_retry_failed: "失敗した項目を再試行",
    import_folders_skipped:
      "{{count}} 件のフォルダを作成できなかったため、その中のメールは受信トレイに入っています。",
    import_folders_skipped_other:
      "{{count}} 件のフォルダを作成できなかったため、その中のメールは受信トレイに入っています。",
    import_folders_skipped_plural:
      "{{count}} 件のフォルダを作成できなかったため、その中のメールは受信トレイに入っています。",
    import_labels_created: "{{count}} 件のラベルを作成しました",
    import_labels_skipped:
      "{{count}} 件のラベルを作成できなかったため、該当するメールはラベルなしでインポートされます。",
    storage_quota_reached:
      "ストレージが満杯です。追加のインポート用に空きを作るには、プランをアップグレードするか、メールを削除してください。",
    no_emails_in_file:
      "選択したファイルにメールが見つかりませんでした。各ファイルがサポートされている形式 (MBOX、EML、CSV、PST) であることを確認してください。",
    import_failed:
      "インポートを完了できませんでした。もう一度お試しください。既存のデータは変更されていません。",
    failed_to_parse_file:
      "このファイルを読み取れませんでした。別のファイルをお試しください。",
    plan_storage_value: "{{value}}のストレージ",
    plan_aliases_count: "{{count}}個のエイリアス",
    plan_domains_count: "{{count}}個のドメイン",
    forwarding_rules_count: "{{count}}件の転送ルール",
    keeps_copy: "コピーを保持",
    vacation_reply_title: "不在時自動返信",
    vacation_reply_description:
      "不在時に受信メールへの自動返信を設定します。送信者と受信者のメタデータのみを使用し、メール内容にはアクセスしません。",
    vacation_reply_subject: "件名",
    vacation_reply_body: "メッセージ",
    vacation_reply_start_date: "開始日",
    vacation_reply_end_date: "終了日",
    vacation_reply_external_only: "外部の送信者にのみ返信",
    vacation_reply_enabled: "自動返信が有効",
    vacation_reply_disabled: "自動返信が一時停止中",
    vacation_reply_save: "保存",
    vacation_reply_delete: "削除",
    vacation_reply_delete_title: "不在返信を削除しますか？",
    vacation_reply_delete_message: "不在返信とそのスケジュールが削除されます。",
    delete_forwarding_rule_title: "転送ルールを削除しますか？",
    delete_forwarding_rule_message:
      "このルールに一致するメールは転送されなくなります。",
    vacation_reply_empty: "自動返信が設定されていません",
    vacation_reply_saved: "自動返信を保存しました",
    vacation_reply_deleted: "自動返信を削除しました",
    vacation_reply_toggled_on: "自動返信をオンにしました",
    vacation_reply_toggled_off: "自動返信をオフにしました",
    blocked_senders_title: "ブロックした送信者",
    blocked_senders_description:
      "ブロックした送信者からのメールは自動的に受信トレイからフィルタリングされます。",
    block_sender_popup_description:
      "この送信者からのメールは自動的に受信トレイからフィルタリングされます。",
    no_blocked_senders: "ブロックした送信者はいません",
    block_senders_hint:
      "プロフィールメニューから送信者をブロックして受信トレイからフィルタリングします",
    blocked_senders_count: "{{count}}人のブロックした送信者",
    blocked_date: "ブロック日 {{date}}",
    block_dialog_title_sender: "{{sender}} をブロックしますか？",
    block_dialog_title_domain: "{{domain}} をブロックしますか？",
    block_mode_block: "完全にブロック",
    block_mode_block_description:
      "この送信者からのメッセージは配信されません。迷惑メールを含め、どのフォルダにも表示されません。",
    block_mode_spam: "迷惑メールに送る",
    block_mode_spam_description:
      "この送信者からのメッセージは迷惑メールフォルダに移動します。",
    block_move_existing: "この送信者からの既存のメッセージもゴミ箱に移動する",
    block_move_existing_count:
      "この送信者からの既存のメッセージ {{count}} 件もゴミ箱に移動する",
    block_restore_hint_days: "{{count}} 日間はゴミ箱から復元できます。",
    block_restore_hint: "ゴミ箱から復元できます。",
    block_also_report: "迷惑メールとしても報告する",
    blocked_senders_mode_description:
      "ブロックした送信者とドメインからのメールは、それぞれに選んだオプションに応じて、配信されないか迷惑メールに移動します。ドメインをブロックすると、そのサブドメインもブロックされます。",
    block_default_mode: "新しいブロックのデフォルト",
    blocked_mode_block_label: "完全にブロック済み",
    blocked_mode_spam_label: "迷惑メールに送信",
    block_mode_label: "ブロックオプション",
    unblock_new_mail_only: "ブロックの解除は新しいメールにのみ適用されます。",
    block_moved_to_trash: "{{count}} 件のメッセージをゴミ箱に移動しました",
    block_move_partial:
      "一部の既存のメッセージをゴミ箱に移動できませんでした。後でもう一度お試しください。",
    block_system_sender_refused:
      "Aster のシステムメッセージはブロックできません。",
    block_mode_updated: "ブロックオプションを更新しました",
    snooze_description:
      "不要な購読をスヌーズします。スヌーズした送信者は、Aster が自動的に受信トレイから除外します。",
    active_count: "アクティブ（{{count}}）",
    snoozed_count: "スヌーズ中（{{count}}）",
    snooze_count: "スヌーズ（{{count}}）",
    scan_inbox: "受信トレイをスキャン",
    scanning_progress: "スキャン中（{{processed}}/{{total}}）",
    no_snoozed_senders: "スヌーズした送信者はいません",
    no_subscriptions_detected: "購読は検出されませんでした",
    delete_selected_subscriptions: "削除 ({{count}})",
    delete_subscriptions_title: "{{count}} 件の購読を削除しますか?",
    delete_subscriptions_body:
      "削除した項目は復元できません。送信者から再びメールが届くと、このリストに再び表示されます。",
    bulk_unsubscribe_pages_note:
      "ウェブサイトを使う送信者は次に一覧表示されるので、1 件ずつ完了できます。",
    bulk_unsubscribe_position: "{{current}} / {{total}}",
    bulk_unsubscribe_pages_title: "各ウェブサイトで完了する",
    bulk_unsubscribe_pages_body:
      "これらの送信者は自動リクエストを受け付けていません。ページを開いて配信を停止し、完了としてマークしてください。",
    bulk_unsubscribe_mark_done: "完了としてマーク",
    bulk_unsubscribe_summary_title: "配信停止の結果",
    bulk_unsubscribe_summary_automatic: "自動で配信停止",
    bulk_unsubscribe_summary_website: "ウェブサイトで配信停止",
    bulk_unsubscribe_summary_skipped: "スキップ",
    bulk_unsubscribe_summary_failed: "配信停止できませんでした",
    bulk_unsubscribe_summary_note:
      "スキップした送信者と配信停止できなかった送信者は、アクティブの一覧に残ります。",
    subscriptions_deleted: "{{count}} 件の購読を削除しました",
    delete_subscriptions_failed:
      "選択した購読を削除できませんでした。もう一度お試しください。",
    snoozed_appear_here: "スヌーズした送信者はここに表示されます",
    scan_inbox_description:
      "ニュースレターやマーケティングメールを検出するには、「受信トレイをスキャン」をクリックしてください",
    emails_count: "{{count}}通のメール",
    newsletter: "ニュースレター",
    social: "ソーシャル",
    transactional: "トランザクション",
    other: "その他",
    email_signature_title: "メール署名",
    email_signature_description:
      "メール署名を作成・管理します。すべての署名はエンドツーエンドで暗号化されます。",
    signature_mode: "署名モード",
    signature_off: "オフ",
    signature_auto: "自動",
    signature_manual: "手動",
    signature_off_description: "メールに署名は追加されません。",
    signature_auto_description:
      "デフォルトの署名が新しいメールに自動的に追加されます。",
    signature_manual_description:
      "メールを作成するときに、手動で署名を挿入できます。",
    your_signatures: "あなたの署名（{{count}}）",
    add_signature: "署名を追加",
    signature_name: "署名の名前",
    signature_name_placeholder: "例：仕事用、個人用、フォーマル",
    signature_content: "署名の内容",
    signature_content_placeholder:
      "よろしくお願いいたします\nお名前\nyour@email.com",
    signature_name_required: "この署名の名前を入力してください。",
    signature_content_required: "この署名の内容を入力してください。",
    signature_image_too_large:
      "この画像は署名に追加するには大きすぎます。小さい画像を選択してください。",
    signature_too_large:
      "署名が大きすぎるため保存できません。画像を削除するか、テキストを短くしてください。",
    signature_image_invalid:
      "追加できるのは PNG、JPEG、GIF、WebP の画像のみです。",
    signature_image_failed:
      "この画像を追加できませんでした。別のファイルをお試しください。",
    signature_divider_limit:
      "署名に追加できる区切り線は最大 {{count}} 本です。",
    plain_text_hint: "プレーンテキストのみ。改行で書式設定してください。",
    update_signature: "署名を更新",
    create_signature: "署名を作成",
    no_signatures_yet: "署名はまだありません",
    no_signatures_description:
      "最初の署名を作成してメールをカスタマイズしましょう。",
    default_badge: "デフォルト",
    signature_placement: "署名の配置",
    signature_placement_description: "返信で署名が表示される位置を選択します",
    below_quoted_text: "引用テキストの下",
    below_quoted_description: "署名は引用メッセージの後に表示されます",
    above_quoted_text: "引用テキストの上",
    above_quoted_description: "署名は引用メッセージの前に表示されます",
    signature_other_addresses: "その他のすべてのアドレス",
    signature_used_for_other: "その他のすべてのアドレスで使用",
    signature_used_by: "{{addresses}} で使用",
    signature_used_by_name: "{{name}} で使用",
    signature_not_used: "自動では使用されません",
    signature_default_help: "変更するには、別の署名でこの項目をオンにしてください",
    signature_primary_address: "メインアドレス",
    signature_address_off: "オフ",
    signature_moves_from: "保存すると {{name}} からここに移動します",
    signature_duplicate: "複製",
    signature_copy_name: "{{name}}（コピー）",
    signature_stays_in_list: "このアドレスの署名は一覧に残ります。",
    signatures_stay_with_addresses: "署名は同じメールアドレスに残ります。",
    address_change_effect_alias_body_keeps_signatures: "このエイリアスに設定したルール、転送、リバースエイリアスはすべて削除されます。このアドレス宛のメールは、メインアドレスとして引き続き届きます。",
    signature_alias: "適用先",
    signature_placement_inherit: "グローバル設定を使用",
    signature_alias_conflict_error:
      "このエイリアスはすでに別の署名で使われています。別のエイリアスを選択してください。",
    email_templates_title: "メールテンプレート",
    email_templates_description:
      "再利用可能なメールテンプレートを作成・管理します。すべてのテンプレートはエンドツーエンドで暗号化されます。",
    your_templates: "あなたのテンプレート（{{count}}）",
    add_template: "テンプレートを追加",
    template_name: "テンプレート名",
    template_name_placeholder: "例：会議のリクエスト",
    category: "カテゴリ",
    category_placeholder: "例：仕事、個人",
    template_content: "テンプレートの内容",
    template_content_placeholder:
      "[名前]様\n\n会議の日程を調整したいのですが...\n\nよろしくお願いいたします",
    placeholders_hint:
      "[名前]や[日付]などのプレースホルダーを使用して、メールごとに内容をカスタマイズできます。",
    update_template: "テンプレートを更新",
    create_template: "テンプレートを作成",
    no_templates_yet: "テンプレートはまだありません",
    no_templates_description:
      "最初のテンプレートを作成してメール作成を効率化しましょう。",
    spam_filtering_title: "スパムフィルタリング",
    spam_filtering_description: "スパムの検出と管理方法を設定します。",
    spam_sensitivity: "スパム感度",
    auto_delete_spam_after: "スパムの自動削除期間",
    auto_delete_trash_after: "ゴミ箱の自動削除期間",
    auto_delete_trash_description:
      "メールはゴミ箱に移動してからこの期間が過ぎると完全に削除されます。",
    spam_delete_hint: "この期間を過ぎたスパムメールは完全に削除されます",
    save_changes: "変更を保存",
    spam_low: "低",
    spam_low_description: "明らかなスパムのみフィルタリングされます",
    spam_medium: "中",
    spam_medium_description: "バランスの取れたフィルタリング",
    spam_high: "高",
    spam_high_description:
      "積極的なフィルタリング、一部の正当なメールがキャッチされる場合があります",
    retention_7_days: "7日",
    retention_14_days: "14日",
    retention_30_days: "30日",
    retention_60_days: "60日",
    retention_90_days: "90日",
    retention_days_count: "{{ days }}日",
    retention_180_days: "180日",
    retention_365_days: "365日",
    retention_never: "なし（永久保存）",
    import_emails_title: "メールをインポート",
    import_add_another: "別のアカウントを追加",
    import_choose_source: "取り込み元を選択",
    import_emails_description:
      "Gmail、Outlook、その他のメールサービスからメールを移行できます。アップロードしたファイルはデバイス上で暗号化され、接続したアカウントのメールは保存前に Aster のサーバーで暗号化されます。",
    import_emails_button: "メールをインポート",
    recent_imports: "最近のインポート",
    status_pending: "保留中",
    status_in_progress: "進行中",
    status_completed: "完了",
    status_failed: "失敗",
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
    status_cancelled: "キャンセル済み",
    status_interrupted: "中断",
    import_interrupted_hint:
      "残りを追加するには、同じファイルをもう一度インポートしてください。メールボックスにすでにあるメッセージは Aster Mail がスキップします。",
    import_interrupted_error:
      "このインポートは完了前に停止しました。残りを追加するには、同じファイルをもう一度インポートしてください。メールボックスにすでにあるメッセージは Aster Mail がスキップします。",
    just_now: "たった今",
    source_import: "{{source}}のインポート",
    imported_skipped: "{{imported}}件インポート{{skipped}}",
    export_import_settings_title: "設定のエクスポートとインポート",
    export_import_settings_description:
      "設定をバックアップするか、別のアカウントに転送します",
    export_settings: "設定をエクスポート",
    import_settings_button: "設定をインポート",
    invalid_settings_format:
      "このファイルは想定している設定の形式と一致しません。別のエクスポートファイルをお試しください。現在の設定は変更されていません。",
    settings_imported: "設定をインポートしました",
    rule_name_optional: "ルール名（任意）",
    rule_name_placeholder: "例：仕事のメール、ニュースレターのバックアップ...",
    conditions: "条件",
    value_placeholder: "値...",
    add_condition: "条件を追加",
    and_logic_hint:
      "複数の条件はAND論理を使用します。すべてが一致する必要があります",
    forward_to: "転送先",
    email_address_input_placeholder: "メールアドレスを入力...",
    add_another_address: "別のアドレスを追加",
    keep_copy_inbox: "受信トレイにコピーを保持",
    save_rule: "ルールを保存",
    all_emails_option: "すべてのメール",
    from_option: "差出人",
    to_option: "宛先",
    subject_option: "件名",
    contains_option: "を含む",
    equals_option: "と一致する",
    starts_with_option: "で始まる",
    ends_with_option: "で終わる",
    matches_regex_option: "正規表現に一致する",
    account_diagnostics: "アカウント診断",
    connection_status: "接続ステータス",
    imap_label: "IMAP",
    smtp_label: "SMTP",
    last_checked: "最終確認：{{time}}",
    error_details: "エラーの詳細",
    consecutive_failures: "{{count}} 回連続で失敗",
    server_capabilities: "サーバー機能",
    tls_information: "TLS情報",
    run_health_check: "ヘルスチェックを実行",
    connection_failed:
      "接続できませんでした。設定を確認して、もう一度お試しください。",
    removed_forwarding_rule: "転送ルール「{{ name }}」を削除しました",
    removed_forwarding_rules_count: "{{ count }}件の転送ルールを削除しました",
    customize_toolbar: "ツールバーをカスタマイズ",
    customize_toolbar_description:
      "下部ツールバーに表示するアクションを選択します。",
    toolbar_dots_hint: "三点メニューには常にすべてのオプションが表示されます。",
    toolbar_section_quick_actions: "クイックアクション",
    toolbar_section_organize: "整理",
    haptic_feedback_title: "触覚フィードバック",
    haptic_feedback_label: "重要な操作時に振動",
    swipe_actions: "スワイプアクション",
    swipe_left: "左にスワイプ",
    swipe_right: "右にスワイプ",
    swipe_none: "なし",
    swipe_toggle_read: "既読または未読にする",
    swipe_actions_description:
      "メールを左右にスワイプしたときの動作を選択します。",
    badges_title: "バッジ",
    badges_description: "獲得したバッジを表示します。",
    badges_description_full:
      "アカウントで獲得したバッジはプロフィールに表示され、メールにも表示できます。",
    no_encryption_key: "暗号化キーがありません",
    encryption_key_load_failed:
      "暗号化キーを読み込めませんでした。接続を確認してもう一度お試しください。",
    no_encryption_key_description: "暗号化キーは自動的に生成されます",
    encryption_banner_title: "秘密鍵のロックを解除できるのはあなただけです",
    encryption_banner_subtitle:
      "Aster はメールを暗号化して保存するため、私たちはメールを読むことができません。Aster ユーザー間のメールも、送信前にお使いのデバイスで暗号化されます。",
    encryption_banner_you: "あなた",
    encryption_banner_recipient: "受信者",
    storage_format_description:
      "暗号化されたファイルと静的コンテンツの保存先を選択します。",
    storage_format_title: "ストレージ形式",
    storage_format_aster_server: "Aster サーバー",
    storage_format_decentralized_ipfs: "プライベートIPFS",
    storage_format_ipfs_confirm_description:
      "エンドツーエンド暗号化のIPFSに切り替えてもよろしいですか？",
    storage_format_ipfs_confirm_title: "IPFSストレージに切り替え",
    choose_notification_events: "通知を受け取るイベントを選択してください",
    quiet_hours_schedule: "スケジュール",
    quiet_hours_schedule_description: "おやすみ時間の開始と終了を設定します",
    conversation_grouping: "会話のグループ化",
    conversation_grouping_description: "同じ会話のメールをまとめて表示します",
    conversation_grouping_confirm_title: "会話のグループ化をオフにしますか？",
    conversation_grouping_confirm_description:
      "各メールが返信とまとめられず、受信トレイに個別のアイテムとして表示されます。スレッドを追いにくくなる場合があります。",
    show_message_size: "メッセージサイズを表示",
    relative_dates: "相対的な日付",
    relative_dates_description:
      "最近のメールに日付ではなく「今日」「昨日」と表示します",
    info_relative_dates_title: "相対的な日付",
    info_relative_dates_description:
      "オンにすると、今日と昨日のメールは「今日」「昨日」と表示されます。オフにすると、メール一覧、メール本文、印刷のいずれでも送受信した日付と時刻が常に表示されます。",
    emoji_skin_tone: "絵文字の肌の色",
    emoji_skin_tone_description:
      "リアクションと絵文字ピッカーで使う人物や手の絵文字の肌の色",
    info_emoji_skin_tone_title: "絵文字の肌の色",
    info_emoji_skin_tone_description:
      "人物や手の絵文字に使う肌の色を選びます。選んだ色は絵文字ピッカーと送信するリアクションに適用され、すべてのデバイスで同期されます。肌の色がない絵文字は変わりません。",
    compose_from_selected_alias: "選択中のエイリアスで作成",
    compose_from_selected_alias_description:
      "サイドバーで開いているエイリアスを新規メッセージの差出人にします",
    info_compose_from_selected_alias_title: "選択中のエイリアスで作成",
    info_compose_from_selected_alias_description:
      "オンにすると、サイドバーでエイリアスを開いている間に作成を始めた新規メッセージは、そのエイリアスから送信されます。返信、転送、下書きは元の差出人のままです。差出人アドレスは送信前に変更できます。",
    show_alias_indicators: "エイリアスインジケーターを表示",
    show_alias_indicators_description:
      "エイリアス宛てに届いたメッセージに印を付けます",
    show_message_size_description:
      "受信トレイのリストに各メールのサイズを表示します",
    auto_save_recipients: "最近の受信者を自動保存",
    auto_save_recipients_description:
      "送信先のメールアドレスを自動的に記憶して作成を高速化します",
    disable_recent_recipients_title: "最近の受信者を無効にしますか？",
    disable_recent_recipients_description:
      "保存されたすべての最近の受信者データが完全に削除されます。この操作は元に戻せません。",
    disable_and_clear: "無効にしてデータを消去",
    default_email_app: "デフォルトのメールアプリ",
    default_email_app_description:
      "デフォルトのメールアプリの代わりにAster Mailでmailto:リンクを開きます",
    default_email_app_desktop_description:
      "ブラウザやほかのアプリのメールリンクをAster Mailで開きます",
    default_email_app_confirm_in_settings:
      "完了するには、開いたシステム設定のウィンドウでメールアプリとしてAster Mailを選択してください。",
    default_email_app_change_in_settings:
      "メールリンクをAster Mailで開かないようにするには、開いたシステム設定のウィンドウで別のメールアプリを選択してください。",
    allow_sender: "送信者を許可",
    sender_added_to_allowlist: "送信者を許可リストに追加しました",
    change_plan: "プランを変更",
    change_plan_description:
      "請求ポータルからサブスクリプションのアップグレードまたはダウングレードを行えます",
    checkout_welcome:
      "Aster へようこそ。サブスクリプションが有効になりました。",
    grace_period_remaining:
      "プランが無料に戻るまで、お支払い方法を更新できる残り日数は {{days}} 日です。",
    update_payment_method: "お支払い方法を更新",
    payment_past_due_pay_body:
      "{{plan}} を継続するには未払いの請求書をお支払いください。どのカードでも支払えます。メールには影響しません。",
    payment_past_due_pay_body_days:
      "{{plan}} を継続するには {{days}} 日以内に未払いの請求書をお支払いください。期限を過ぎるとプランは Free に変わります。どのカードでも支払えます。メールには影響しません。",
    currency: "通貨",
    select_currency: "通貨を選択",
    switch_to_yearly: "年払いに切り替え",
    switch_to_monthly: "月払いに切り替え",
    switch_billing_confirm: "請求サイクルを切り替える",
    switch_billing_description:
      "請求サイクルは直ちに切り替わります。日割り計算のクレジットまたは請求が次回の請求書に適用されます。",
    switch_billing_savings:
      "年払いに切り替えると、年間{{amount}}お得になります。",
    plan_change_confirm_title: "プラン変更の確認",
    plan_change_confirm_description:
      "{{plan}}にアップグレードします。現在のプランの残り期間がクレジットとして適用されます。",
    plan_change_credit: "現在のプランからのクレジット",
    yearly_switch_description:
      "プランは今すぐ年額請求に切り替わります。本日、年額料金から今月の未使用分のクレジットを差し引いた金額をお支払いいただきます。",
    yearly_switch_credit: "今月の残り期間のクレジット",
    yearly_switch_discount_ends:
      "現在の割引は年額請求には適用されないため、上記の金額には含まれていません。",
    yearly_switch_preview_failed:
      "本日のお支払い金額を読み込めませんでした。このウィンドウを閉じてもう一度お試しください。",
    plan_change_due_today: "本日のお支払い",
    plan_change_preview_failed:
      "料金の内訳を読み込めませんでした。もう一度お試しください。",
    plan_change_confirm_button: "確認して支払う",
    plan_change_confirming: "処理中...",
    promo_error_invalid:
      "このプロモーションコードは無効です。コードを確認して、もう一度お試しください。",
    promo_error_expired:
      "このプロモーションコードは有効期限が切れているか、利用できなくなっています。",
    promo_error_not_for_plan:
      "このプロモーションコードはこのプランには適用されません。",
    promo_error_not_for_plan_change:
      "このプロモーションコードはプラン変更時には使用できません。",
    promo_error_discount_active:
      "サブスクリプションにはすでに割引が適用されているため、別のプロモーションコードは追加できません。",
    promo_error_same_plan:
      "すでにこのプランをご利用中です。プロモーションコードは別のプランに変更するときに適用されます。",
    promo_error_not_upgrade:
      "プロモーションコードは上位プランにアップグレードするときに適用されます。",
    promo_error_card_only:
      "このプロモーションコードはカード払いでのみ使用できます。",
    promo_error_with_credits:
      "同じ支払いでプロモーションコードとアカウントクレジットを併用することはできません。",
    promo_error_not_for_addon:
      "プロモーションコードはアドオンには使用できません。",
    promo_error_generic:
      "プロモーションコードを確認できませんでした。しばらくしてからもう一度お試しください。",
    plan_change_discount_amount: "{{amount}}オフ",
    plan_change_discount_once: "今回のお支払いで{{discount}}",
    plan_change_discount_forever: "毎回のお支払いで{{discount}}",
    plan_change_discount_months: "{{count}}か月間{{discount}}",
    plan_change_discount_months_one: "{{count}}か月間{{discount}}",
    plan_change_discount_months_other: "{{count}}か月間{{discount}}",
    plan_change_discount_label: "プロモーションコード {{code}}",
    plan_change_price_before_discount: "割引前の価格",
    plan_change_promo_applied:
      "{{code}} を適用しました。本日 {{amount}} お得になります。",
    plan_change_promo_remove: "削除",
    billing_switched: "請求サイクルを切り替えました",
    failed_switch_billing:
      "請求サイクルを変更できませんでした。もう一度お試しください。現在のサイクルが引き続き有効です。",
    current_billing_interval: "{{interval}}請求",
    switching_billing: "切り替え中...",
    billing_banner_subtitle:
      "プランをアップグレードするか追加ストレージを購入して、プライバシーを保護しましょう。",
    billing_banner_title: "Aster でもっと便利に",
    billing_banner_cta: "オプションを見る",
    storage_addons: "追加ストレージ",
    storage_addons_monthly_note:
      "アドオンは毎月更新され、プランとは別に請求されます。暗号資産で支払う場合は、前払いする期間を選べます。",
    storage_addons_yearly_note:
      "アドオンは毎年更新され、プランとは別に請求されます。暗号資産で支払う場合は、前払いする期間を選べます。",
    storage_addon_supernova_nudge:
      "1 TB を超える容量が必要な場合は、5 TB のストレージが含まれる Supernova をご検討ください。",
    storage_addon_add_size: "{{size}} を追加",
    storage_addon_usage_near:
      "ストレージの空き容量が残りわずかです。メールを引き続き受信するには、容量を追加してください。",
    storage_addon_usage_full:
      "ストレージがいっぱいです。メールを引き続き受信するには、容量を追加してください。",
    bill_addon_summary: "追加ストレージ {size}",
    bill_addon_pick_size: "追加する容量を選択してください",
    storage_addons_description:
      "容量を増やすには、アカウントに暗号化ストレージを追加してください。",
    storage_purchase_coming_soon: "ストレージアドオンは近日公開予定です。",
    per_month_short: "/月",
    add_storage: "ストレージを追加",
    popular: "人気",
    best_value: "お得",
    purchase_addon: "アドオンを購入",
    addon_purchased: "ストレージアドオンを購入しました。",
    cancel_addon: "キャンセル",
    addon_cancelled: "ストレージアドオンをキャンセルしました。",
    active_addons: "有効なアドオン",
    no_active_addons: "有効なストレージアドオンはありません。",
    confirm_cancel_addon: "ストレージアドオンをキャンセル",
    confirm_cancel_addon_description:
      "このストレージアドオンをキャンセルしますか？追加ストレージは現在の請求期間の終了まで利用できます。",
    addon_purchase_failed:
      "アドオンの購入を開始できませんでした。もう一度お試しください。請求内容は変更されていません。",
    addon_cancel_failed:
      "ストレージのアドオンを解約できませんでした。もう一度お試しください。アドオンは引き続き有効です。",
    addon_purchase_success: "チェックアウトにリダイレクトしています...",
    addon_checkout_opened: "新しいタブで購入を完了してください。",
    plan_recommended: "おすすめ",
    plan_top_tier_title: "最上位プランをご利用中です",
    plan_top_tier_note:
      "{{plan}}はすべてのプランの中で最大の容量を含みます。さらに容量が必要な場合は、追加ストレージを購入できます。",
    plan_add_storage_link: "ストレージを追加",
    plan_current_title: "{{plan}}をご利用中です",
    plan_current_note:
      "ストレージの{{percent}}%を使用しています。まだ十分な空きがあります。",
    plan_storage_tight_note:
      "ストレージの{{percent}}%を使用しています。{{plan}}ならもっと余裕があります。",
    per_year_short: "/年",
    save_yearly: "{{amount}}お得",
    plan_most_popular: "一番人気",
    plan_billed_monthly: "月払い",
    billing_monthly: "月払い",
    billing_yearly: "年払い",
    subscribe: "登録する",
    free_plan_includes: "エイリアス3つ · カスタムドメイン1つ",
    upgrade_for_more:
      "アップグレードすると、ストレージ、エイリアス、機能が増えます",
    free_upgrade_title: "{{plan}} でもっと使える",
    free_upgrade_price_note: "プランは月額 {{price}} から。",
    upgrade_for_more_short: "アップグレードで機能を拡張",
    plans_coming_soon: "プランのサブスクリプションは近日公開予定です。",
    free_plan_description:
      "有料プランでは、ストレージとエイリアスが増え、カスタムドメインも使えます。",
    free_plan_banner_title: "無料プランをご利用中です",
    plan_f_storage: "{{value}}の暗号化ストレージ",
    plan_f_attachments: "最大{{value}}の添付ファイル",
    plan_f_aliases: "{{value}}のメールエイリアス",
    plan_f_domains: "{{value}}のカスタムドメイン",
    plan_f_send_limit: "1日{{value}}通のメール送信",
    plan_f_templates: "{{value}}のメールテンプレート",
    plan_f_read_receipts: "開封確認",
    plan_tip_attachments:
      "1 通あたりの添付ファイルの合計サイズです。1 ファイルは最大 50 MB です。",
    plan_tip_signed_in_accounts:
      "同じデバイスで同時にサインインしておける Aster アカウントの数です。各アカウントは独自のサブスクリプションのままで、切り替えるときはそのアカウントのパスワードを求められます。",
    plan_tip_send_limit:
      "Aster 以外のアドレスを数え、毎日 00:00 UTC にリセットされます。新しいアカウントはより低い上限から始まり、最初の 1 週間で上限まで引き上げられます。",
    plan_tip_ghost_aliases:
      "ランダム化されたアドレスからメールを送ることで、受信者が本当のあなたを追跡できないようにします。",
    plan_tip_smart_folders:
      "定義したルールに基づき、メールを自動でフォルダに振り分けます。",
    plan_tip_folder_lock:
      "機密のフォルダを別パスワードでロックして、もう一段のセキュリティを追加します。",
    plan_tip_sender_pinning:
      "エイリアスを特定の送信者専用にします。そのエイリアス宛てに送信できるのは、指定した送信者だけです。",
    plan_tip_alias_rules:
      "エイリアスごとに、送信者や件名に応じてメールをブロックしたりゴミ箱に移動したりできます。",
    plan_tip_reverse_alias:
      "本当のアドレスを明かさずに、どのメールにも返信できます。",
    plan_tip_alias_directory:
      "anything.key@{{domain}} 宛てのメールで、新しいエイリアスが自動的に作成されます。",
    plan_tip_instant_alias_delete:
      "エイリアスの削除とゴーストエイリアスの失効をすぐに実行できます。Supernova では30日間の削除待機がありません。",
    plan_tip_zero_knowledge:
      "強制されても、保存されたメールを私たちが読むことはできません。鍵は保存前にパスワードで暗号化されるため、暗号化されていない状態で私たちが目にすることはありません。",
    plan_tip_tracker_protection:
      "見えないトラッキングピクセルは、メールが受信箱に届く前に除去されます。",
    plan_tip_key_rotation:
      "暗号鍵を定期的に自動でローテーションし、セキュリティを強化します。",
    plan_tip_imap_smtp:
      "Apple Mail、Thunderbird、Outlook など、任意の IMAP クライアントを接続できます。お使いのデバイスで動作するコンパニオンアプリ Aster Bridge を使用します。",
    plan_tip_external_accounts:
      "Gmail や Outlook などの外部プロバイダーのメールを、IMAP または POP3 経由で Aster 内で直接連携・同期します。",
    plan_tip_carddav:
      "連絡先を macOS と iOS の連絡先アプリ、Android の DAVx5、または任意の CardDAV クライアントと同期できます。お使いのデバイスで動作するコンパニオンアプリ Aster Bridge を使用します。",
    plan_tip_alias_avatars:
      "各エイリアスとカスタムドメインのアドレスに固有のプロフィール画像を設定できます",
    plan_f_custom_themes: "カスタムテーマ",
    plan_f_smart_folders: "スマートフォルダ",
    plan_f_imap_smtp: "IMAP & SMTPアクセス",
    plan_f_imap_smtp_bridge:
      "Aster Bridge を使ったメールソフトからのアクセス (IMAP と SMTP)",
    plan_f_bridge_hint:
      "お使いの端末の Aster Bridge コンパニオンアプリを介して動作します。",
    plan_f_external_accounts: "外部アカウント (IMAP & POP3)",
    plan_f_caldav: "デバイス間のカレンダー同期",
    plan_f_encrypted_exports: "暗号化エクスポート",
    plan_f_hardware_keys: "ハードウェアセキュリティキー",
    plan_f_api_access: "APIアクセス",
    plan_f_support_email: "メールサポート",
    plan_f_support_priority: "優先サポート",
    plan_f_support_dedicated: "専属ライブサポート",
    plan_f_ghost_aliases: "月{{value}}のGhostエイリアス",
    plan_f_signatures: "{{value}}のHTML署名",
    plan_f_unlimited_folders: "無制限のフォルダとラベル",
    plan_f_unlimited_filters: "無制限のカスタムフィルター",
    plan_f_vacation_reply: "不在自動返信",
    plan_f_catch_all: "キャッチオールメールアドレス",
    plan_f_auto_forwarding: "自動転送",
    plan_f_subscription_manager: "サブスクリプション管理",
    plan_f_carddav_import: "CardDAV連絡先インポート",
    plan_f_contact_merge: "連絡先結合ウィザード",
    plan_f_encrypted_export: "暗号化エクスポート",
    plan_f_password_folders: "パスワード保護フォルダ",
    plan_f_custom_key_rotation: "カスタム鍵ローテーション間隔",
    plan_f_multi_accounts: "{{value}}のマルチアカウント",
    feature_linked_accounts: "リンクされたアカウント",
    plan_f_receipt_tracking: "領収書・配送追跡",
    plan_f_early_access: "新機能への早期アクセス",
    plan_f_unlimited_contacts: "無制限の連絡先",
    plan_f_unlimited_snoozed: "無制限のスヌーズメール",
    plan_f_unlimited_scheduled: "無制限の予約送信",
    plan_f_auto_delete_spam: "スパム・ゴミ箱の自動削除",
    plan_f_quiet_hours: "おやすみモード",
    storage_approaching_title: "ストレージが残り少なくなっています。",
    storage_approaching_description:
      "ストレージの 75 % 以上を使用しています。容量不足を避けるには、古いメールを削除するか、プランをアップグレードしてください。",
    storage_warning_title: "ストレージの残量が少なくなっています。",
    storage_warning_description:
      "ストレージの 90 % 以上を使用しています。メールを引き続き受信するには、メールを削除するか、プランをアップグレードしてください。",
    storage_overview_description:
      "何が容量を使っているかを確認して、不要なものを削除できます。",
    storage_promo_title: "追加ストレージがお得です",
    storage_promo_body:
      "追加ストレージの最初の {{months}} か月が {{percent}}% オフになります。",
    storage_promo_body_singular:
      "追加ストレージの初月が {{percent}}% オフになります。",
    storage_promo_note: "割引は最初のストレージアドオンのみに適用されます。",
    storage_select_option_first:
      "ストレージを追加するには、最初にオプションを選択します。",
    storage_promo_cta: "アドオンを見る",
    storage_used_of_total: "{{total}} 中 {{used}} を使用",
    storage_hero_title: "Aster storage",
    inbox_footer_legal: "法的情報",
    inbox_footer_terms: "利用規約",
    inbox_footer_privacy: "プライバシー",
    inbox_footer_other_device_activity:
      "別のデバイスでの最終アクティビティ: {{time}}",
    inbox_footer_only_this_device: "サインインしているのはこのデバイスのみです",
    storage_nudge_almost_title: "ストレージの空き容量がわずかです",
    storage_nudge_critical_title: "ストレージがほぼいっぱいです",
    storage_nudge_full_title: "ストレージがいっぱいです",
    storage_nudge_offer: "月額 {{price}} で {{size}} を追加",
    storage_nudge_offer_generic: "プランをアップグレードしてストレージを増やす",
    storage_nudge_body:
      "ストレージがいっぱいになると、メールの送信やインポートができなくなります。",
    storage_nudge_full_body:
      "空き容量を確保するまで、メールの送信やインポートはできません。既存のメールは安全です。",
    storage_nudge_free_up: "空き容量を増やす",
    storage_nudge_get_storage: "ストレージを追加",
    storage_free_space: "残り {{size}}、ストレージの {{percent}} を使用中",
    storage_breakdown_title: "ストレージの使用状況",
    storage_breakdown_empty: "まだストレージを使用していません。",
    storage_col_category: "カテゴリ",
    storage_col_items: "アイテム数",
    storage_items_count: "{{count}} 件",
    storage_items_count_one: "{{count}} 件",
    storage_col_size: "サイズ",
    storage_col_share: "割合",
    storage_capacity_title: "容量",
    storage_included_with_plan: "プランに含まれる容量",
    storage_from_addons: "アドオン分",
    storage_family_allocation: "あなたのファミリー割り当て",
    storage_member_allocation_title: "ファミリーのストレージ割り当て",
    storage_manage_family: "ファミリーを管理",
    storage_unassigned: "未割り当て: {{size}}",
    storage_family_plan_shared: "プランには {{size}} が含まれ、ファミリー全体で共有されます。",
    storage_total_capacity: "合計容量",
    storage_available: "空き容量",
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
    storage_cleanup_done: "ストレージを解放しました",
    storage_cleanup_failed:
      "空き容量を作成できませんでした。もう一度お試しください。",
    storage_cleanup_confirm:
      "{{count}} 件を完全に削除して {{size}} を解放します。この操作は取り消せません。",
    storage_locked_title: "ストレージが満杯です。",
    storage_locked_description:
      "空き容量ができるまで、新着メールの受信は一時停止されます。再び受信するには、メールを削除するか、プランをアップグレードしてください。既存のメールは安全です。",
    storage_locked_bounce_warning:
      "空き容量を確保しないと、{{days}} 日後に受信メールは差し戻されます。メールを引き続き受信するには、メールを削除するか、プランをアップグレードしてください。",
    storage_full:
      "ストレージが満杯です。空きを作るには、プランをアップグレードするか、メールを削除してください。",
    plan_limit_reached:
      "現在のプランの上限に達しました。プランをアップグレードするか、一部の項目を削除して空きを作ってください。",
    upgrade_to_unlock: "アップグレードで機能を拡張",
    usage_overview: "使用状況の概要",
    usage_overview_description: "プラン機能の現在の使用状況を確認できます。",
    usage_aliases: "メールエイリアス",
    usage_domains: "カスタムドメイン",
    usage_templates: "メールテンプレート",
    usage_signatures: "署名",
    usage_ghost_aliases: "今月のゴーストエイリアス",
    usage_storage: "ストレージ",
    usage_linked_accounts: "サインイン中のアカウント",
    upgrade_linked_accounts_note:
      "お使いのアカウントには影響ありません。この上限は、このデバイスで同時にサインインした状態を保てるアカウントの数です。",
    upgrade_linked_accounts_link: "複数アカウントの仕組みを見る",
    usage_of: "{{current}} / {{limit}}",
    usage_unlimited: "無制限",
    usage_at_limit: "上限に達しました",
    usage_loading: "使用状況を読み込み中...",
    promo_code: "プロモーションコード",
    promo_code_placeholder: "プロモーションコードを入力",
    apply_promo: "適用",
    promo_applied: "プロモーションコードを適用しました",
    promo_invalid:
      "このプロモコードは有効ではありません。コードを確認して、もう一度お試しください。",
    promo_expired: "このプロモコードはすでに有効期限が切れています。",
    promo_already_used:
      "このプロモコードは、このアカウントですでに使用済みです。",
    promo_discount_percent: "{{value}}%オフ",
    promo_discount_fixed: "${{value}}オフ",
    promo_validating: "検証中...",
    promo_applying: "適用中...",
    promo_apply: "適用",
    checkout_title: "購入を完了",
    checkout_term_title: "契約期間",
    checkout_term_save: "{{amount}} お得",
    checkout_term_per_month: "{{amount}}/月",
    checkout_term_crypto_only: "暗号資産のみ",
    billing_onion_card_notice:
      "カードで支払うには app.astermail.org にサインインしてください。このアドレスでは暗号資産で支払います。",
    checkout_card_term_unavailable:
      "2年契約は暗号資産でのお支払い時にご利用いただけます。",
    checkout_term_total: "合計 {{amount}}",
    checkout_method_description: "支払い方法を選択してください。",
    checkout_method_card_note: "キャンセルするまで自動的に更新されます。",
    checkout_method_crypto_note:
      "選択した期間分を一度だけ支払います。自動更新はありません。",
    checkout_method_title: "支払い方法",
    checkout_description:
      "お支払い情報を入力してサブスクリプションに登録してください。",
    autorenew_notice:
      "サブスクリプションは解約するまで {amount} で自動更新されます。次回の請求を止めるには、更新日より前に「設定」で解約してください。",
    autorenew_notice_short:
      "カードでお支払いの場合、プランは自動更新されます。次回の請求を止めるには、更新日より前に「設定」で解約してください。",
    payment_complete: "お支払い完了",
    payment_success: "お支払いが完了しました",
    payment_failed:
      "お支払い方法に請求できませんでした。もう一度試すか、設定 > 請求でお支払い方法を更新してください。",
    payment_activation_pending:
      "お支払いは完了しましたが、プランはまだ有効になっていません。少し待ってからページを更新してください。それでも有効にならない場合はサポートにご連絡ください。",
    payment_details: "お支払い情報",
    processing_payment: "お支払いを処理中...",
    subscribe_now: "今すぐ登録",
    stripe_secure_notice:
      "Stripeによる安全な決済。お支払い情報は暗号化されています。",
    preparing_checkout: "チェックアウトを準備中...",
    stripe_not_configured: "決済システムが設定されていません。",
    try_again: "もう一度試す",
    view_all_features: "すべての機能を見る",
    plan_everything_in: "{{plan}}のすべての機能に加えて",
    compare_features_show: "プランごとに機能を比較",
    compare_features_hide: "比較を非表示",
    plan_compare_included: "含まれる",
    plan_compare_not_included: "含まれない",
    compare_plans: "すべてのプランを比較",
    feature: "機能",
    manage_payment_methods: "お支払い方法を管理",
    payment_methods_title: "お支払い方法",
    payment_methods_description: "保存されたお支払い方法を管理します",
    add_payment_method: "お支払い方法を追加",
    default_card: "デフォルト",
    card_expires: "有効期限",
    adding_card: "追加中...",
    card_added: "お支払い方法を追加しました",
    payment_retry_succeeded:
      "お支払いが完了しました。プランは引き続き有効です。",
    payment_retry_failed:
      "銀行がこのカードを承認しませんでした。別のお支払い方法をお試しください。",
    card_removed: "お支払い方法を削除しました",
    default_updated: "デフォルトのお支払い方法を更新しました",
    payment_settled:
      "デフォルトのお支払い方法を更新しました。未払い残高のお支払いが完了しました。",
    payment_still_due:
      "カードを保存しましたが、未払い残高のお支払いは完了していません。プランを維持するには別のカードをお試しください。",
    no_payment_methods: "保存されたお支払い方法はありません",
    save_card: "カードを保存",
    cancel_reason_title: "ご解約の前に",
    cancel_reason_description:
      "解約を決めた理由をお聞かせください。任意ですが、改善に役立ちます。",
    cancel_reason_too_expensive: "料金が高い",
    cancel_reason_not_using: "あまり使っていない",
    cancel_reason_missing_feature: "必要な機能がない",
    cancel_reason_switched_provider: "他のサービスに乗り換えた",
    cancel_reason_bugs: "不具合や問題が多い",
    cancel_reason_privacy_trust: "プライバシーや信頼性への不安",
    cancel_reason_just_testing: "試しに使っていただけ",
    cancel_reason_other: "その他の理由",
    cancel_reason_delivery_problems: "メールの配信に問題がある",
    cancel_reason_payment_issue: "支払いや請求に問題がある",
    cancel_reason_no_auto_renew: "自動更新を希望しない",
    cancel_reason_duplicate_account: "別の Aster アカウントがある",
    cancel_reason_placeholder_delivery_problems:
      "送信や受信ができなかったのはどのメッセージですか。",
    cancel_reason_placeholder_payment_issue:
      "支払いでどのような問題がありましたか。",
    cancel_reason_placeholder_no_auto_renew:
      "どのような支払い方法をご希望ですか。",
    cancel_reason_placeholder_duplicate_account:
      "もう一方のアカウントを使い続ける理由は何ですか。",
    cancel_reason_text_placeholder: "他に伝えたいことがあれば（任意）",
    cancel_reason_placeholder_too_expensive: "いくらなら妥当だと感じましたか。",
    cancel_reason_placeholder_not_using:
      "どうなっていれば使い続けていましたか。",
    cancel_reason_placeholder_missing_feature: "必要な機能を教えてください。",
    cancel_reason_placeholder_switched_provider:
      "どのサービスに移りましたか。決め手は何でしたか。",
    cancel_reason_placeholder_bugs: "いちばん困った問題はどれですか。",
    cancel_reason_placeholder_privacy_trust: "何が不安につながりましたか。",
    cancel_reason_placeholder_just_testing: "何を確かめたかったですか。",
    cancel_reason_placeholder_other: "解約を決めた理由を教えてください。",
    cancel_not_cancellable:
      "このサブスクリプションはアプリから解約できません。解約はサポートにお問い合わせください。",
    cancel_failed:
      "プランは解約されていません。請求内容は変わっていないので、もう一度お試しください。",
    cancel_reason_continue: "次へ",
    cancel_impact_title: "解約するとどうなるか",
    cancel_impact_description: "プランは {{date}} まで有効です。その後:",
    cancel_impact_description_nodate: "現在の請求期間が終了すると:",
    cancel_impact_loading: "アカウントへの影響を確認しています...",
    cancel_impact_unavailable:
      "詳細を読み込めませんでした。このままキャンセルできます。",
    cancel_impact_storage:
      "ストレージが {{current}} から {{after}} に減ります。",
    cancel_impact_storage_over:
      "現在 {{used}} を使用しており、上限を超えています。超過している間は受信メールが拒否され、7日後は完全に拒否されます。",
    cancel_impact_aliases:
      "{{count}} 件のエイリアスが {{days}} 日後にメールの受信を停止します。",
    cancel_impact_domains: "{{count}} 件のカスタムドメインが停止されます。",
    cancel_impact_catch_all: "キャッチオールアドレスが無効になります。",
    cancel_impact_templates:
      "{{count}} 件のメールテンプレートが無効になります。",
    cancel_impact_signatures: "{{count}} 件の署名が無効になります。",
    cancel_impact_family:
      "{{count}} 人の家族メンバーが {{days}} 日間の猶予期間に移行します。",
    cancel_impact_family_addresses:
      "{{count}} 件の予約済み家族アドレスが解放されます。",
    cancel_impact_features: "{{count}} 件の有料機能が無効になります。",
    cancel_impact_reactivate_hint:
      "削除されるものはありません。再登録すると、新しいプランの上限の範囲で無効化された項目が復元されます。",
    cancel_impact_continue: "解約手続きに進む",
    cancel_offer_yearly_title: "年払いに切り替える",
    cancel_offer_yearly_description:
      "プランはそのままで、年払いにすると料金が下がります。",
    cancel_offer_both_title: "料金を抑える方法",
    cancel_offer_both_description:
      "現在のプランを年払いにするか、料金の低いプランに変更して、アカウントをそのまま使えます。",
    cancel_offer_yearly_body:
      "{{plan}}を年払いで月あたり{{price}}で使い続けられます。月払いと比べて年間{{amount}}お得です。",
    cancel_offer_yearly_heading: "{{plan}}（年払い）",
    cancel_offer_per_month: "/月",
    cancel_offer_yearly_billed:
      "年に1回 {{total}} のお支払い。月払いより {{amount}} お得です。",
    cancel_offer_downgrade_detail:
      "メール、エイリアス、設定はそのまま残ります。",
    cancel_offer_save_badge: "{{amount}} お得",
    cancel_offer_title: "小さいプランに変更する",
    cancel_offer_description:
      "料金の低いプランに変更して、アカウントをそのまま使えます。",
    cancel_offer_body:
      "{{plan}} は月額 {{price}} です。メール、エイリアス、設定はそのまま残ります。",
    cancel_offer_switch: "{{plan}} に変更",
    cancel_offer_hint:
      "小さいプランの上限を超えているものは、解約した場合と同じように無効になります。",
    cancel_offer_continue: "解約手続きを続ける",
    cancel_now: "サブスクリプションを解約",
    cancel_see_options: "プランを続ける方法を見る",
    public_cancel_title: "プランを解約",
    public_cancel_description:
      "サインインせずにプランを解約するには、アカウントのアドレスを入力してください。確認用リンクを記載したメールが届きます。",
    public_cancel_address_label: "Aster Mail アドレス",
    public_cancel_submit: "解約リンクを送信",
    public_cancel_done_title: "受信トレイを確認してください",
    public_cancel_done_body:
      "このアドレスにここで解約できるプランがある場合、その受信トレイと復旧用メールアドレスに確認用リンクが送信されます。24時間以内にリンクを開いて解約を完了してください。",
    public_cancel_store_note:
      "Google Play または App Store で登録した場合は、そのストアのサブスクリプション設定で解約してください。",
    public_cancel_invalid: "有効なアドレスを入力してください。",
    public_cancel_error:
      "リクエストを送信できませんでした。もう一度お試しください。",
    public_cancel_rate_limited:
      "リクエストが多すぎます。しばらくしてからお試しください。",
    public_cancel_sign_in: "サインインする",
    public_cancel_reason_label: "解約の理由（任意）",
    public_cancel_confirm_title: "解約を確認",
    public_cancel_ends_on: "{{plan}}プランは{{date}}に終了します。",
    public_cancel_ends_period:
      "{{plan}}プランは現在の請求期間の終了時に終了します。",
    public_cancel_confirm_note:
      "それまではすべての機能を利用でき、今後の請求はありません。",
    public_cancel_confirm_button: "プランを解約",
    public_cancel_keep: "プランを継続",
    public_cancel_alternatives:
      "代わりにプランを一時停止したり低価格のプランに変更したりするには、サインインして［請求］を開いてください。",
    public_cancel_confirmed_title: "プランを解約しました",
    public_cancel_confirmed_note:
      "確認メールを受信トレイに送信しています。プランを継続する場合は、サインインして［請求］を開き、［再開］をクリックしてください。",
    public_cancel_already_title: "このプランはすでに解約されています",
    public_cancel_link_invalid_title: "このリンクは使用できません",
    public_cancel_link_invalid_body:
      "解約リンクは1回のみ有効で、24時間後に期限切れになります。新しいリンクを受け取るには、アドレスをもう一度入力してください。",
    public_cancel_request_again: "新しいリンクを受け取る",
    pause_offer_title: "代わりにプランを一時停止",
    pause_offer_description: "何も失わずに最長 3 か月間休止できます。",
    pause_offer_body:
      "{{date}} までは {{plan}} をご利用いただけます。一時停止中は請求されず、アカウントには無料プランの上限が適用され、アドレスは引き続きメールを受信します。何も削除されません。",
    pause_offer_length_label: "一時停止の期間",
    pause_length_1: "1 か月",
    pause_length_2: "2 か月",
    pause_length_3: "3 か月",
    pause_offer_resume_on: "{{date}} に請求が自動的に再開されます。",
    pause_offer_action: "代わりに一時停止",
    pause_offer_scheduled_toast:
      "一時停止を予約しました。{{date}} に請求が再開されます。",
    pause_offer_failed:
      "プランを一時停止できませんでした。もう一度お試しください。",
    save_offer_title: "代わりに割引価格で",
    save_offer_description:
      "プランをそのまま使い続けながら、しばらくの間お支払いを減らせます。",
    save_offer_body:
      "今後 {{count}} 回の月額支払いが {{percent}}% オフで {{plan}} を継続できます。メール、アドレス、設定はそのまま残ります。",
    save_offer_action: "{{percent}}% オフでプランを継続",
    save_offer_hint:
      "割引期間が終わると、プランは通常価格で更新されます。この特典は 1 アカウントにつき 1 回限りです。",
    save_offer_applied_toast:
      "割引が適用されました。今後 {{count}} 回の月額支払いが {{percent}}% 安くなります。",
    save_offer_failed: "割引を適用できませんでした。もう一度お試しください。",
    pause_cancel_note:
      "プランは一時停止中のため、解約はすぐに反映され、請求は再開されません。",
    pause_scheduled_title: "一時停止を予約済み",
    pause_scheduled_body:
      "プランは {{start}} に一時停止し、{{end}} に請求が再開されます。それまでは何も変わりません。",
    pause_active_title: "{{date}} まで一時停止中",
    pause_active_body:
      "一時停止中は請求されず、アカウントには無料プランの上限が適用されます。メール、アドレス、設定はそのまま残ります。",
    pause_resume_action: "再開",
    pause_cancel_scheduled_action: "一時停止を取り消す",
    pause_resumed_toast: "プランが再び有効になりました。",
    pause_schedule_cleared_toast:
      "一時停止を取り消しました。プランは通常どおり更新されます。",
    pause_resume_failed:
      "プランを再開できませんでした。もう一度お試しください。",
    cancel_final_title: "解約の確認",
    cancel_final_description:
      "{{plan}} プランは解約され、{{date}} に終了します。それまでは引き続きすべて利用できます。",
    cancel_final_description_nodate:
      "{{plan}} プランは現在の請求期間の終了時に解約されます。それまでは引き続きすべて利用できます。",
    cancel_final_confirm: "プランを解約する",
    cancel_confirm_title: "サブスクリプションをキャンセル",
    cancel_enter_password:
      "キャンセルを確認するためにパスワードを入力してください：",
    cancel_password_placeholder: "パスワードを入力",
    cancel_confirm_button: "サブスクリプションをキャンセル",
    cancel_password_required:
      "キャンセルの意思を確認するためにパスワードが必要です。",
    cancel_confirm_description:
      "サブスクリプションをキャンセルしますか？プランは現在の請求期間の終了まで有効です。",
    cancel_password_error:
      "プランをキャンセルできませんでした。パスワードを確認して、もう一度お試しください。プランと請求に変更はありません。",
    credits: "クレジット",
    credits_description:
      "紹介、プロモーションコード、ギフトカードでクレジットを獲得できます。クレジットはプランの更新に使用できます。",
    credit_balance: "クレジット残高",
    use_credits_for_renewals: "更新にクレジットを使用",
    use_credits_for_renewals_description:
      "プランやアドオンの更新にクレジット残高を自動的に適用します。残高が全額をカバーできない場合、差額はお支払い方法に請求されます。",
    credits_toggle_updated: "クレジット設定を更新しました",
    credits_toggle_failed:
      "この設定を保存できませんでした。もう一度お試しください。以前の値が引き続き有効です。",
    credits_earn_first:
      "この機能をオンにするには、クレジットを獲得してください",
    recent_transactions: "最近の取引",
    view_all_transactions: "すべて表示",
    no_credits_yet:
      "まだクレジットがありません。紹介やギフトカードでクレジットを獲得できます。",
    credit_type_referral_reward: "紹介報酬",
    credit_type_referral_commission: "紹介コミッション",
    credit_type_admin_grant: "ボーナス",
    credit_type_promo: "プロモーション",
    credit_type_renewal_deduction: "更新",
    credit_type_reversal: "取消",
    credit_type_purchase: "購入",
    top_up_credits: "チャージ",
    checkout_abandon_confirm: "支払いをキャンセル",
    checkout_abandon_keep: "支払いを続ける",
    checkout_abandon_message:
      "請求はキャンセルされ、料金は発生しません。いつでもやり直せます。",
    checkout_abandon_title: "この支払いをキャンセルしますか？",
    checkout_add_promo: "プロモーションコードを追加",
    checkout_amount_due: "お支払い金額",
    checkout_offer_switch_term: "{{term}} に切り替えると {{percent}}% オフ",
    checkout_offer_switch_crypto: "暗号資産で支払うと {{percent}}% オフ",
    checkout_offer_switch_card: "カードで支払うと {{percent}}% オフ",
    checkout_offer_renewal:
      "{{months}} か月間は月額 {{offer_price}}、その後は月額 {{price}}",
    checkout_card_details: "カード情報",
    checkout_full_features_title: "{{plan}} の機能",
    checkout_leave_warning:
      "支払いの手続き中です。ここで離れると、支払いは完了しません。",
    checkout_pay_amount: "{{amount}} を支払う",
    checkout_review_title: "確認して支払う",
    checkout_what_you_get: "含まれるもの",
    credits_method_card_note:
      "支払いが完了するとすぐにクレジットが追加されます。",
    credits_method_crypto_note:
      "暗号資産で一度だけ支払います。チェーン上で支払いが確認されるとクレジットが追加されます。",
    offer_modal_action: "この特典を受け取る",
    offer_modal_badge: "{{percent}}% オフ",
    new_domain_title: "aster.me へようこそ",
    new_domain_keep_title: "現在のアドレスは引き続き使えます",
    new_domain_move_title: "無料で aster.me に移行",
    new_domain_move_action: "アドレスを変更",
    new_domain_cx_title: "aster.cx は引き続き使えます",
    new_domain_terms_title: "利用規約の更新",
    new_domain_terms_action: "規約を読む",
    new_domain_support_title: "移行を応援する",
    offer_modal_dismiss: "後で",
    new_domain_intro:
      "aster.me は Aster Mail の新しいメインドメインです。mail.aster.me と app.astermail.org のどちらでサインインしても、同じメールボックスが表示されます。",
    new_domain_keep_body:
      "{{address}} は何も変わりません。これまでどおりメールの送受信に使えます。連絡先への通知やアカウントの更新は必要ありません。",
    new_domain_move_body:
      "お使いの名前は確保されています。どのプランでも 1 回、メインアドレスを {{address}} に変更でき、以前のアドレスもそのまま使えます。",
    new_domain_move_body_any:
      "どのプランでも 1 回、メインアドレスを aster.me の利用可能な名前に変更でき、以前のアドレスもそのまま使えます。",
    new_domain_cx_body:
      "お使いのアカウントでは aster.cx をこれまでどおり利用できます。新しいアカウントで aster.cx エイリアスを使うには有料プランが必要です。",
    new_domain_terms_body:
      "新しいウェブサイトに合わせて、利用規約を更新します。更新後の規約は、aster.me を含む Aster のすべての製品とドメインを対象とします。",
    new_domain_support_body:
      "Aster はこのドメインに {{amount}} を投資しました。Aster を応援していただける場合は、有料プランをお選びください。",
    new_domain_support_paid:
      "Aster はこのドメインに {{amount}} を投資しました。お客様の有料プランがこの取り組みを支えています。ありがとうございます。",
    offer_modal_fine_print:
      "コード {{code}} は支払い時に適用されます。1 アカウントにつき 1 回まで。",
    offer_modal_first_year_note:
      "年額請求です。初年度は {{first}} です。割引期間の終了後は、解約するまで年額 {{price}} で自動更新されます。",
    offer_modal_price_note: "割引は支払い時に適用されます。",
    offer_modal_subtitle: "{{plan}} をより安く利用できます。",
    offer_modal_title: "プランが {{percent}}% お得",
    offer_upgrade_description: "割引を使うプランを選んでください。",
    offer_upgrade_title: "特典が届いています",
    plan_cat_advanced_aliases: "高度なエイリアス",
    plan_cat_contacts: "連絡先",
    plan_cat_general: "一般",
    plan_cat_mail: "メール",
    plan_cat_security: "セキュリティ",
    plan_cat_subscriptions: "定期購読",
    plan_cat_support: "サポート",
    plan_cat_vanguard: "Vanguard",
    plan_f_alias_bulk: "エイリアスの一括操作",
    plan_f_alias_csv: "エイリアスの CSV 書き出し",
    plan_f_alias_import: "エイリアスの取り込み",
    plan_f_alias_no_cooldown: "エイリアス作成の待ち時間なし",
    plan_f_alias_pin: "エイリアスのピン留め",
    plan_f_alias_transfer: "エイリアスの移動",
    plan_f_allowlist: "許可する差出人",
    plan_f_biometric: "生体認証でロック解除",
    plan_f_blocked_senders: "ブロックした差出人",
    plan_f_contact_import: "連絡先の取り込み",
    plan_f_contact_sync: "連絡先の同期（CardDAV）",
    plan_f_contacts: "暗号化された連絡先",
    plan_f_cross_platform: "Web、デスクトップ、Android、iOS のアプリ",
    plan_f_custom_categories: "カスタム受信トレイカテゴリ",
    plan_f_email_export: "メールの書き出し",
    plan_f_email_import: "メールの取り込み",
    plan_f_expiration: "有効期限付きメール",
    plan_f_folder_auto_clean: "フォルダの自動整理",
    plan_f_folders: "フォルダとラベル",
    plan_f_sort_folders: "フォルダを名前順に並べ替え",
    plan_f_key_management: "鍵の管理",
    plan_f_link_warnings: "不審なリンクの警告",
    plan_f_one_click_unsub: "ワンクリックで配信停止",
    plan_f_password_emails: "パスワード保護されたメール",
    plan_f_pgp: "PGP 暗号化",
    plan_f_phishing: "フィッシング対策",
    plan_f_quick_alias_reply: "エイリアスからのクイック返信",
    plan_f_scheduled_send: "予約送信",
    plan_f_snooze: "メールのスヌーズ",
    plan_f_sub_categories: "定期購読のカテゴリ",
    plan_f_sub_scanner: "定期購読スキャナ",
    plan_f_vanguard_app_lock: "アプリロック",
    plan_f_vanguard_lockdown_mode: "ロックダウンモード",
    plan_f_wkd: "Web Key Directory",
    plan_tip_alias_bulk:
      "多数のエイリアスをまとめて有効化、無効化、削除できます。",
    plan_tip_alias_csv:
      "すべてのエイリアスを、ルールと状態を含めて CSV ファイルに書き出せます。",
    plan_tip_alias_import: "他社のエイリアスを 1 ステップで移行できます。",
    plan_tip_alias_no_cooldown:
      "待ち時間なしでエイリアスを続けて作成できます。",
    plan_tip_alias_pin: "よく使うエイリアスをリストの先頭に固定できます。",
    plan_tip_alias_transfer:
      "エイリアスを自分の別の Aster アカウントに移動できます。",
    plan_tip_allowlist: "フィルタで止まる差出人でも、指定すれば受信できます。",
    plan_tip_contact_sync:
      "macOS と iOS の連絡先、Android の DAVx5、その他の CardDAV クライアントと連絡先を同期できます。デバイスに Aster Bridge アプリが必要です。",
    plan_tip_custom_categories:
      "独自の受信トレイタブを作り、どのメールを振り分けるか決められます。",
    plan_tip_email_export:
      "どこでも開ける標準形式のアーカイブとしてメールをダウンロードできます。",
    plan_tip_email_import:
      "他社のメールを IMAP 経由でフォルダ構成のまま移行できます。",
    plan_tip_expiration:
      "指定した日付を過ぎると、受信者側の表示からメールが削除されます。",
    plan_tip_extra_alias_domains:
      "astermail.org 以外の Aster ドメインでもエイリアスを作成できます。",
    plan_tip_extra_alias_domains_new_domain:
      "aster.me と astermail.org 以外の Aster ドメインでもエイリアスを作成できます。",
    plan_tip_folder_auto_clean:
      "設定した期間より古いメールを、フォルダごとに削除します。",
    plan_tip_sub_scanner:
      "登録済みのニュースレターやサービスを洗い出し、1 か所でまとめて解除できます。",
    plan_tip_vanguard_app_lock:
      "Aster を開くたびに、デバイスのパスコードまたは生体認証を求めます。",
    plan_tip_vanguard_lockdown_mode:
      "オフにするまで、リモートコンテンツ、外部リンク、新しい差出人をブロックします。",
    plan_tip_wkd:
      "自分のドメインで公開鍵を公開すると、誰でもそれを見つけて暗号化したメールを送れます。",
    stripe_secure_short: "Stripe による保護",
    upgrade_external_accounts_note:
      "プランをアップグレードすると、外部アカウントをさらに接続できます。",
    usage_external_accounts: "外部アカウント",
    top_up_credits_description:
      "アカウントにクレジットを追加します。クレジットはプランの更新時に自動で使われます。",
    credit_packages_loading: "パッケージを読み込んでいます...",
    credit_packages_failed: "クレジットパッケージを読み込めませんでした。",
    credit_package_bonus: "ボーナス +{{ bonus }}",
    credit_package_total: "合計 {{ total }}",
    buy_credits: "クレジットを購入",
    buy_credits_crypto: "暗号資産で支払う",
    buying_credits: "移動しています...",
    credit_purchase_error:
      "購入手続きを開始できませんでした。もう一度お試しください。",
    credit_pay_card: "カード",
    credit_pay_crypto: "暗号資産",
    credits_added_to_account: "クレジットをアカウントに追加しました。",
    in_credits: "のクレジット",
    credit_transactions: "クレジット取引",
    referral_program: "紹介プログラム",
    referral_program_description:
      "友だちを Aster Mail に招待しましょう。相手がアカウントを使い始めると、お二人ともストレージが {{ amount }} 増えます。",
    your_referral_link: "あなたの紹介リンク",
    copy_link: "リンクをコピー",
    link_copied: "リンクをクリップボードにコピーしました",
    total_referrals: "紹介数合計",
    pending_referrals: "保留中",
    completed_referrals: "完了",
    credits_earned: "獲得クレジット",
    referral_not_eligible: "現在、紹介プログラムはご利用いただけません。",
    referral_not_eligible_description: "後でもう一度お試しください。",
    referral_loading: "紹介情報を読み込み中...",
    referral_history: "紹介履歴",
    no_referrals_yet: "招待はまだありません。リンクを共有して始めましょう。",
    referral_status_pending: "保留中",
    referral_status_completed: "完了",
    referral_reward_info:
      "あなたと友だちのそれぞれにストレージが {{ amount }} 追加されます。相手がアカウントを数日使うと追加され、Aster Mail を使い続けているあいだはあなたのアカウントに残ります。",
    referral_commission_info:
      "紹介した方がサブスクリプションを継続する限り、すべてのお支払いの{{ percent }}%を獲得できます。",
    referral_max_credits: "最大獲得額：年間 {{ value }}",
    referral_gauge_earned_label: "獲得額",
    total_earned: "獲得合計",
    affiliate_program: "アフィリエイトプログラム",
    partner_headline: "販売ごとに20～30%の報酬を獲得",
    partner_description:
      "レビューサイト、ブログ、チャンネル、代理店を運営している場合は、アカウントクレジットの代わりに現金報酬を申し込めます。紹介した購読者が購読を続けている間、ウェブでの支払いごとに報酬を受け取れます。",
    partner_apply: "より高い報酬に申し込む",
    partner_contact_higher: "さらに高い料率を問い合わせる",
    partner_contact: "お問い合わせ",
    partner_contact_subject: "アフィリエイトプログラム",
    partner_pending_title: "お申し込みを審査しています",
    partner_pending_description:
      "{{ date }}にお申し込みいただきました。お申し込みに記載されたメールアドレスに返信します。",
    partner_apply_title: "アフィリエイトプログラムに申し込む",
    partner_apply_description:
      "会社の概要と、Asterの紹介方法をお知らせください。",
    partner_field_company: "会社名",
    partner_field_website: "ウェブサイト",
    partner_field_contact_name: "お名前",
    partner_field_contact_email: "メールアドレス",
    partner_field_site_type: "運営しているもの",
    partner_field_audience: "月間の訪問者数またはフォロワー数",
    partner_field_commission: "報酬率",
    partner_field_plan: "Asterの宣伝方法",
    partner_company_placeholder: "サンプルレビュー",
    partner_contact_name_placeholder: "山田 薫",
    partner_plan_placeholder: "プライベートメールのガイドにAsterを追加し、動画でレビューします。",
    partner_site_type_review_site: "レビューサイトまたは比較サイト",
    partner_site_type_blog: "ブログまたは出版物",
    partner_site_type_video: "動画またはSNSチャンネル",
    partner_site_type_agency: "代理店またはコンサルティング会社",
    partner_site_type_other: "その他",
    partner_audience_under_10k: "10,000未満",
    partner_audience_10k_100k: "10,000～100,000",
    partner_audience_100k_1m: "100,000～100万",
    partner_audience_over_1m: "100万超",
    partner_commission_20: "20%",
    partner_commission_30: "30%",
    partner_commission_higher: "30%超",
    partner_choose: "選択してください",
    partner_higher_rate_hint:
      "希望する料率と、リーチできる読者層を計画に記載してください。",
    device_type_desktop: "デスクトップ",
    device_type_mobile: "モバイル",
    device_type_web: "ウェブブラウザ",
    partner_plan_hint:
      "Asterを掲載するページ、リスト、動画を記載してください。",
    partner_apply_note:
      "この情報は審査のみに使用します。報酬の上限は暦月あたり5,000ドルです。パートナーは、Asterを宣伝するすべての場所で報酬を受け取っていることを開示する必要があります。",
    partner_send: "申し込みを送信",
    partner_sent: "申し込みを送信しました",
    partner_error_company: "会社名を入力してください。",
    partner_error_website:
      "example.comのように、ウェブサイトのアドレスをすべて入力してください。",
    partner_error_contact_name: "お名前を入力してください。",
    partner_error_choice: "選択してください。",
    partner_error_plan: "計画を20文字以上で入力してください。",
    partner_error_rate_limited:
      "本日の申し込み回数の上限に達しました。明日もう一度お試しください。",
    partner_error_send:
      "申し込みを送信できませんでした。もう一度試すか、hello@astermail.orgにメールでご連絡ください。",
    affiliate_status_title: "アフィリエイトパートナーステータス",
    affiliate_status_description:
      "あなたはAster Mailアフィリエイトプログラムに登録されており、あなたが紹介した購読者が購読を継続している限り、その支払いのたびに{{ percent }}%の手数料を獲得します。",
    affiliate_commission_rate: "手数料率",
    affiliate_total_earned: "獲得合計",
    affiliate_amount_owed: "未払い金額",
    affiliate_paid_out: "支払済み",
    affiliate_brand_badge: "ブランドアフィリエイト",
    affiliate_your_link_label: "あなたのアフィリエイトリンク",
    affiliate_lifetime_cap: "月間獲得上限：{{ value }}",
    affiliate_cap_resets_in: "{{ days }} 日後にリセット",
    affiliate_info_hint_cap_title: "月間獲得上限",
    affiliate_info_hint_cap:
      "アフィリエイト報酬は暦月ごとに {{ value }} が上限です。上限に達すると、翌月開始時に自動的にリセットされるまで（あと {{ days }} 日）、それ以上の報酬は発生しません。",
    affiliate_info_hint_paid_out_title: "支払い済み",
    affiliate_info_hint_paid_out:
      "これまでに完了したすべての支払いリクエストを通じてお客様に支払われた報酬の合計額です。この数値は毎月リセットされません。",
    affiliate_info_hint_owed_title: "未払い金額",
    affiliate_info_hint_owed:
      "現在の未払い報酬残高です。これは次回の支払いとしてリクエストできる金額で、リクエストするまで積み立てられます。",
    affiliate_info_title: "プログラム規約",
    affiliate_info_step_commission:
      "手数料は、適用される税金や手数料を差し引く前の購読者の支払い額の{{ percent }}%の割合で発生します。これは継続的なもので、初回の支払いだけでなく、紹介した購読者が購読を継続している限り、更新のたびに支払われる金額に対しても手数料を獲得できます。",
    affiliate_info_step_cap:
      "獲得総額は、ブランドアフィリエイト1名あたり暦月ごとに{{ value }}が上限となります。この上限は毎月の初めに自動的にリセットされ、月間上限に達すると、それ以上の手数料は発生しません。",
    affiliate_info_step_payout:
      "支払いをリクエストするには、未払い残高が最低5ドル必要です。支払いリクエストは弊社チームによって手動で確認され、承認後は通常3〜5営業日以内に処理されます。",
    affiliate_info_step_disclosure:
      "ブランドアフィリエイトは、適用される広告開示規則に従い、プログラムを宣伝する場所において、Aster Mailとのアフィリエイト関係を明確に開示する必要があります。",
    affiliate_info_step_tax:
      "お客様の管轄区域におけるアフィリエイト収入に対する税金の申告および納付については、お客様ご自身の責任となります。",
    affiliate_info_step_tax_reporting:
      "1暦年におけるコミッション収益の合計が $2,000 以上に達した場合、当社はお客様の収益を該当する税務当局に報告する義務があります。そのために、記入済みのW-9（米国人の場合）またはW-8BEN（非米国人の場合）をお客様から取得する必要があり、これを受領するまで以降の支払いは一時停止されます。有効な書類が提出されない場合、税法により、今後の支払いの一部を源泉徴収することが求められる場合があります。該当する場合は、弊社より直接ご連絡いたします。",
    affiliate_info_step_account_binding:
      "アフィリエイトおよびブランドパートナーのステータスは、単一のAster Mailアカウントにのみ紐付けられます。同一の個人または団体が保有する複数のアカウント間で付与、譲渡、または複製することはできません。",
    affiliate_info_footer_note:
      "本規約はご登録日より効力を有し、随時更新される場合があります。コミッション率、月間上限額、または支払い条件に影響を与える重要な変更を行う場合、実施前に（アプリ内またはメールで）直接お知らせします。その通知後もプログラムへの参加を継続された場合、変更に同意したものとみなされます。",
    affiliate_payout_processing_note:
      "お支払いは手動で確認され、通常3～5営業日以内に処理されます。",
    affiliate_payout_email_subject: "アフィリエイト支払いリクエスト",
    affiliate_payout_instructions:
      "以下から支払いをリクエストしてください。hello@astermail.org 宛の入力済みメールを自動で開きます。",
    affiliate_copy_template: "支払いをリクエスト",
    affiliate_template_copied: "支払いリクエストを作成しました",
    affiliate_payout_email_body:
      "こんにちは、\n\nアフィリエイトのお支払いをリクエストしたいです。\n\nリクエストID：{{ request_id }}\n手数料率：{{ commission_percent }}%\n獲得合計：{{ total_earned }}\n既払い額：{{ total_paid_out }}\n未払い金額：{{ outstanding }}\n\n次のステップを教えてください。\n\nよろしくお願いします",
    affiliate_nothing_owed: "現在リクエストできる未払いの支払いはありません。",
    affiliate_payout_request_failed:
      "支払いリクエストを作成できませんでした。もう一度お試しください。",
    affiliate_email_link_button: "メールリンク",
    affiliate_payout_amount_label: "リクエストする金額",
    affiliate_payout_amount_max: "最大",
    affiliate_payout_amount_invalid:
      "リクエストする有効な金額を入力してください。",
    affiliate_payout_amount_exceeds: "その金額は未払い残高を超えています。",
    affiliate_payout_amount_below_minimum: "最低支払い金額は5ドルです。",
    affiliate_learn_more_irs_confirm_title: "Aster Mailを離れますか？",
    affiliate_learn_more_irs_confirm:
      "新しいタブでIRSのウェブサイト（irs.gov）に移動しようとしています。",
    affiliate_payout_history_title: "支払い履歴",
    affiliate_payout_history_empty: "まだ支払いリクエストはありません。",
    affiliate_payout_status_pending: "保留中",
    affiliate_payout_status_accepted: "支払い済み",
    affiliate_payout_status_rejected: "却下",
    affiliate_payout_requested_on: "{{ date }} にリクエスト",
    billing_address: "請求先住所",
    billing_address_description: "請求書に表示される請求先情報を追加します。",
    company_name: "会社名",
    vat_number: "VAT番号",
    address_line1: "住所1",
    address_line2: "住所2",
    city: "市区町村",
    state_province: "都道府県",
    postal_code: "郵便番号",
    country: "国",
    save_address: "住所を保存",
    address_saved: "請求先住所を保存しました",
    address_save_failed:
      "請求先住所を保存できませんでした。もう一度お試しください。以前の住所が残っています。",
    saving: "保存中...",
    redeem: "引き換え",
    redeeming: "引き換え中...",
    data_export: "データをエクスポート",
    data_export_description:
      "メール、連絡先、設定を含むすべてのデータのコピーをダウンロードします。",
    request_export: "エクスポートをリクエスト",
    requesting_export: "リクエスト中...",
    export_requested:
      "エクスポートをリクエストしました。準備ができたらメールでお知らせします。",
    export_ready: "エクスポートのダウンロード準備ができました。",
    export_processing: "エクスポートを準備中...",
    download_export: "ダウンロード",
    export_failed:
      "エクスポートを開始できませんでした。もう一度お試しください。メールは変更されていません。",
    biennial: "2年",
    all_star_features: "Starのすべての機能に加えて：",
    all_nova_features: "Novaのすべての機能に加えて：",
    yahoo_import: "Yahoo Mail",
    yahoo_import_description: "MBOXまたはEMLエクスポート",
    icloud_import: "iCloud Mail",
    icloud_import_description: "MBOXまたはEMLエクスポート",
    manual_import: "手動インポート",
    manual_import_description: "MBOX、EML、またはPSTファイルをアップロード",
    mbox_import: "MBOX",
    eml_import: "EML",
    delete_signature_title: "署名を削除",
    delete_signature_message:
      "この署名を削除しますか？この操作は元に戻せません。",
    delete_template_title: "テンプレートを削除",
    delete_template_message:
      "このテンプレートを削除しますか？この操作は元に戻せません。",
    password_label: "パスワード",
    two_factor_code_label: "二要素認証コード",
    type_delete_to_confirm: "確認するには{word}と入力してください",
    deleting_label: "削除中...",
    delete_account_button: "アカウントを削除",
    alias_is_available: "このエイリアスは使用可能です。",
    alias_not_available: "このエイリアスは使用できません。",
    checking_availability: "使用可能か確認中...",
    domain_promo_title: "独自のカスタムドメインを使用",
    domain_promo_subtitle:
      "ドメインをリンクして、独自のパーソナライズされたアドレスでメールの送受信ができます",
    domain_purchase_banner_title: "独自のメールドメインを取得",
    domain_purchase_banner_subtitle:
      "検索して購入すれば数秒でメール受信を開始。DNSは自動で設定されます。",
    domain_purchase_banner_cta: "ドメインを購入",
    domain_purchase_title: "ドメインを購入",
    domain_purchase_search_placeholder: "ドメイン名を検索",
    domain_purchase_per_year: "{{price}}/年",
    domain_purchase_term_total: "合計 {{price}}",
    domain_purchase_how_heading: "仕組み",
    domain_purchase_spec_heading: "ドメインの詳細",
    domain_purchase_spec_registrar_value: "NameSilo(ICANN 認定)",
    domain_purchase_spec_transfer: "移管ロック",
    domain_purchase_spec_transfer_value: "ICANN の規則により登録後 60 日間",
    domain_purchase_spec_records: "追加できる DNS レコード",
    domain_purchase_spec_setup: "設定にかかる時間",
    domain_purchase_spec_setup_value: "お支払いから約 1 分",
    domain_purchase_after_heading: "お支払い後の流れ",
    domain_purchase_how_search_title: "名前を検索",
    domain_purchase_how_search_desc:
      "Aster は取り扱うすべてのドメイン末尾を確認し、それぞれの初年度価格と更新価格を表示します。",
    domain_purchase_how_pay_title: "安全に支払う",
    domain_purchase_how_pay_desc:
      "1～3 年を選び、Stripe の決済ページで支払います。支払い前に更新価格を確認できます。",
    domain_purchase_how_live_title: "使い始める",
    domain_purchase_how_live_desc:
      "Aster がドメインを登録し、メール用の DNS レコードを追加して、約 1 分で新しいアドレスを作れる状態にします。",
    domain_purchase_faq_heading: "よくある質問",
    domain_purchase_faq_registrar_q: "ドメインはどこで登録されますか？",
    domain_purchase_faq_registrar_a:
      "Aster が ICANN 認定レジストラの NameSilo を通じて登録します。後で別のレジストラに移管するには、サポートにお問い合わせください。ICANN は新規登録を最初の 60 日間ロックします。",
    domain_purchase_faq_renew_q: "更新はどのように行われますか？",
    domain_purchase_faq_renew_a:
      "自動更新がオンの場合、Aster が価格をメールでお知らせし、ドメインの有効期限の 30 日前に保存済みのカードに請求します。オフにして自分で更新することもできます。",
    domain_purchase_faq_web_q: "ドメインをウェブサイトに使えますか？",
    domain_purchase_faq_web_a:
      "はい。DNS 管理で、ドメインをウェブサイトに向けたり、ほかのレコードを追加したりできます。",
    domain_purchase_faq_refund_q: "返金を受けられますか？",
    domain_purchase_faq_refund_a:
      "ドメインが作成された時点で登録は確定します。Aster が登録する前にドメインが利用できなくなった場合は、支払いが自動的に返金されます。",
    domain_purchase_faq_own_q: "すでにドメインをお持ちですか？",
    domain_purchase_faq_own_a:
      "設定の「ドメイン」で追加してください。現在のレジストラで追加する DNS レコードを Aster が表示します。",
    domain_purchase_taken: "取得済み",
    domain_purchase_unchecked: "確認できません",
    domain_purchase_unchecked_hint:
      "現在このドメインを確認できません。しばらくしてからもう一度お試しください。",
    domain_purchase_no_results: "利用可能なドメインが見つかりません",
    domain_purchase_renews_at: "更新料 {{price}}/年",
    domain_purchase_years: "登録期間",
    domain_purchase_search_hint:
      "名前またはドメイン全体を入力してください（例: yourname.com）。",
    domain_purchase_status_available: "取得可能",
    domain_purchase_taken_note:
      "このドメインはすでに登録されています。下のほかの末尾をお試しください。",
    domain_purchase_not_offered: "取り扱いなし",
    domain_purchase_tld_not_offered:
      "Aster では .{{tld}} ドメインを販売していません。下のほかの末尾をお試しください。",
    domain_purchase_first_year: "初年度",
    domain_purchase_first_year_then: "初年度、以降は年額 {{price}}",
    domain_purchase_per_year_note: "年額",
    domain_purchase_col_domain: "ドメイン",
    domain_purchase_col_renewal: "更新料",
    domain_purchase_select: "選択",
    domain_purchase_select_domain: "{{domain}} を選択",
    domain_purchase_other_endings: "その他の末尾",
    domain_purchase_no_results_hint: "別の単語か、短い名前をお試しください。",
    domain_purchase_included_privacy_desc:
      "レジストリが許可している場合、氏名と連絡先は公開 WHOIS レコードに掲載されません。",
    domain_purchase_included_dns_desc:
      "メール用の DNS レコードはすべて Aster が追加します。",
    domain_purchase_included_addresses_title: "ドメインのアドレス",
    domain_purchase_included_addresses_desc:
      "ドメインにアドレスを作成できます。アドレスはプランの上限数に含まれます。",
    domain_purchase_renewal_heading: "更新",
    domain_purchase_included_renewal_desc:
      "自動で更新するか、期限が切れる前にご自身で更新してください。",
    domain_purchase_renews_on:
      "{{date}} に期限切れになります。年額 {{price}} で自動更新されます。",
    domain_purchase_expires_on_many:
      "これらのドメインの有効期限は{{date}}です。保持するには、それまでに合計で年額{{price}}で更新してください。",
    domain_purchase_expires_on:
      "{{date}} に期限切れになります。ドメインを維持するには、それまでに年額 {{price}} で更新してください。",
    domain_purchase_card_note:
      "お支払いは Stripe の安全な決済ページで行います。",
    domain_purchase_one_year: "1年",
    domain_purchase_n_years: "{{count}}年",
    domain_purchase_pay_with: "支払い方法",
    domain_purchase_pay_card: "カード",
    domain_purchase_buy: "{{price}}で購入",
    domain_purchase_error:
      "購入を完了できませんでした。もう一度お試しください。",
    domain_purchase_error_taken:
      "このドメインはたった今取得されました。別のドメインを選んでください。",
    domain_purchase_error_item_taken:
      "{{domain}} はたった今取得されました。注文から削除して、もう一度お試しください。",
    domain_purchase_error_order_not_allowed:
      "現在、お使いのアカウントではこの注文を利用できません。ドメインの数を減らすか、登録期間を短くするか、サポートにお問い合わせください。",
    domain_purchase_error_limit:
      "ご利用中のプランのドメイン数の上限に達しました。追加するにはアップグレードしてください。",
    domain_purchase_error_slow_down:
      "現在、ドメインの注文が多すぎます。進行中の注文を完了するか、しばらくお待ちください。",
    domain_purchase_setting_up_label: "お待ちください。設定しています",
    domain_purchase_agree_label:
      "{{aster}}、{{registrar}}、{{icann}} に同意します。",
    domain_purchase_agree_details:
      "Aster は ICANN 認定レジストラの NameSilo を通じて {{domain}} をお客様に代わって登録します。ドメインの作成後は登録を取り消せません。",
    domain_purchase_agree_required: "続行するには規約に同意してください。",
    domain_purchase_detail_renewal: "更新",
    domain_purchase_detail_term: "登録期間",
    domain_purchase_detail_term_value: "1～3 年",
    domain_purchase_detail_email: "メール",
    domain_purchase_detail_email_value: "Aster Mail ですぐに使えます",
    domain_purchase_taken_short: "他の人が登録済み",
    domain_purchase_unchecked_short: "しばらくしてからもう一度お試しください",
    domain_purchase_progress_title: "{{domain}} を設定中",
    domain_purchase_step_payment: "支払い完了",
    domain_purchase_step_registering: "ドメインを確保しています",
    domain_purchase_step_dns: "DNS レコードを設定しています",
    domain_purchase_step_activating: "メールボックスを準備しています",
    domain_purchase_step_done: "ドメイン有効",
    domain_purchase_done_note:
      "このドメインでアドレスを作成できるようになりました。",
    domain_purchase_slow_note:
      "通常より時間がかかっています。バックグラウンドで完了し、メールでお知らせします。",
    domain_purchase_refunded:
      "登録前にこのドメインが取得されてしまいました。お支払いは返金されました。",
    domain_purchase_try_instead: "代わりにこちらはいかがですか",
    domain_purchase_empty_subtitle:
      "単語、名前、またはドメイン全体を入力してください。販売しているすべての末尾を調べて、利用可能なものを表示します。",
    domain_purchase_empty_included:
      "すべてのドメインに設定済みの DNS と無制限のアドレスが付き、レジストリが許可する場合は WHOIS 保護も付きます。",
    domain_purchase_terms_inline:
      "ドメインは NameSilo を通じて登録されます。ご購入により、{{aster}}、{{registrar}}、および{{icann}}に同意したものとみなされます。ドメインの作成後、登録は取り消せません。",
    domain_purchase_empty_title: "名前を入力して検索を開始",
    domain_purchase_search_failed:
      "検索を完了できませんでした。もう一度お試しください。",
    domain_purchase_search_rate_limited:
      "検索回数が多すぎます。1分後にもう一度お試しください。",
    domain_purchase_retry: "再試行",
    domain_purchase_step_choose: "名前を選ぶ",
    domain_purchase_step_checkout: "支払い",
    domain_purchase_step_activate: "利用開始",
    domain_purchase_steps_label: "購入の手順",
    domain_dns_checked: "レコードを確認しました",
    domain_dns_records_load_failed:
      "このドメインのレコードを読み込めませんでした。",
    domain_dns_record_found: "検出",
    domain_dns_record_missing: "未検出",
    domain_dns_check_records: "レコードを確認",
    domain_dns_filter_placeholder: "ドメインを絞り込む",
    domain_dns_preview_title: "Aster が追加するレコード",
    domain_dns_preview_desc:
      "ドメインを購入すると、メールがすぐに使えるように Aster がこれらのレコードを作成します。ウェブサイトや他のサービス用のレコードも追加できます。",
    domain_dns_preview_mx:
      "ドメイン宛てのメールを Aster の受信トレイに届けます。",
    domain_dns_preview_spf:
      "ドメインからメールを送信できるサーバーを指定します。",
    domain_dns_preview_dkim:
      "送信メールに署名し、他のプロバイダが検証できるようにします。",
    domain_dns_preview_dmarc:
      "ドメインを偽装したメールの扱いを他のプロバイダに伝えます。",
    domain_settings_defaults_title: "すべてのドメインに含まれるもの",
    domain_settings_registrar: "レジストラ",
    domain_settings_registrar_desc:
      "ICANN 認定レジストラの NameSilo。ドメインを移管するにはサポートにお問い合わせください。",
    domain_settings_payments: "支払い",
    domain_dns_connect_domain: "所有ドメインを接続",
    domain_dns_empty_desc:
      "ドメインを購入するか所有ドメインを接続すると、ここでDNSレコードを管理できます。",
    domain_dns_empty_title: "ドメインはまだありません",
    domain_dns_filter_empty: "条件に一致するドメインはありません。",
    domain_dns_connected_desc:
      "これらのドメインは別のDNSプロバイダを使用しています。そちらにレコードを追加してから、ここで確認してください。",
    domain_dns_connected_title: "接続済みのドメイン",
    domain_dns_status_ready: "すべてのレコードを検出",
    domain_dns_status_partial: "{{total}}件中{{found}}件のレコードを検出",
    domain_dns_show_records: "レコードを表示",
    domain_dns_hide_records: "レコードを非表示",
    domain_dns_expires_soon:
      "{{date}}に期限切れになり、自動更新されません。ドメインを維持するには更新してください。",
    domain_purchase_intro_title: "メールドメインを探す",
    domain_purchase_intro_sub:
      "2つの質問に答えると、利用可能なドメインが表示されます。",
    domain_purchase_intro_name_q:
      "どんな名前にしますか？ビジネス名、プロジェクト名、あなたの名前でも。",
    domain_purchase_intro_name_ph:
      "harborcoffee や alexcarter のように名前を入力してください",
    domain_purchase_intro_tld_q: "お好みの末尾はありますか？",
    domain_purchase_intro_cta: "利用可能なドメインを表示",
    domain_purchase_intro_skip: "スキップして検索",
    domain_purchase_intro_replay: "ガイド付きスタートを再表示",
    domain_purchase_intro_examples: "または例から始める",
    domain_purchase_intro_tld_title: "次に末尾を選びましょう",
    domain_purchase_intro_tld_sub:
      "末尾によって価格とアドレスの印象が変わります。迷ったら「すべて」のままにすると、条件に合うものをすべて確認できます。",
    domain_purchase_results_for: "{{name}} の検索結果",
    domain_purchase_results_for_sub:
      "ドメインを選択してください。購入は1分ほどで完了し、完了するとすぐに新しいアドレスでメールを受信できます。",
    domain_purchase_change_name: "名前を変更",
    domain_purchase_purchased_desc:
      "Asterで購入したドメインはここに表示され、自動的にカスタムドメインとして機能します。名前を選んで支払えば、すぐに使い始められます。",
    domain_purchase_filter_price: "上限価格",
    domain_purchase_filter_price_any: "指定なし",
    domain_purchase_more_suggestions: "他の候補を生成",
    domain_purchase_sort_by: "並び替え",
    domain_purchase_results_heading: "検索結果",
    domain_purchase_total_results: "合計 {{count}} 件",
    domain_purchase_total_results_one: "合計 {{count}} 件",
    domain_purchase_save_percent: "{{percent}}% お得",
    domain_purchase_cart: "カート",
    domain_purchase_add_to_cart_short: "カートに追加",
    domain_purchase_cart_empty: "カートは空です",
    domain_purchase_cart_empty_hint:
      "名前を検索して「カートに追加」を選択してください。",
    domain_purchase_cart_first_year: "初年度の合計",
    domain_purchase_nav_pricing: "料金",
    domain_purchase_nav_connect: "ドメインを接続",
    domain_purchase_nav_search: "ドメインを検索",
    domain_purchase_pricing_filter: "末尾で絞り込む",
    domain_purchase_pricing_empty: "一致する末尾はありません。",
    domain_purchase_sample_prices:
      "{{name}} の料金例です。実際の料金はご希望のドメインを検索してご確認ください。",
    domain_transfer_in_support: "ドメイン移管についてサポートに問い合わせる",
    domain_transfer_in_subject: "Aster へのドメイン移管について",
    domain_purchase_prices_failed:
      "料金を読み込めませんでした。しばらくしてからもう一度お試しください。",
    domain_purchase_withdrawal_notice:
      "Aster はお支払い後すぐに登録を開始します。ドメインの登録後は、注文の撤回や返金はできません。",
    domain_purchase_auto_renew_consent:
      "ドメインの更新時に、毎年 {{price}} をカードに請求することを Aster に許可します。自動更新は「マイドメイン」でいつでもオフにできます。",
    domain_purchase_cart_aria: "カート、{{count}} 件のドメイン",
    domain_purchase_cart_aria_one: "カート、{{count}} 件のドメイン",
    domain_purchase_add_to_cart: "{{domain}} をカートに追加",
    domain_purchase_remove_from_cart: "{{domain}} をカートから削除",
    domain_purchase_checkout: "購入手続きへ",
    domain_purchase_one_domain: "1 件のドメイン",
    domain_purchase_n_domains: "{{count}} 件のドメイン",
    domain_purchase_cart_full:
      "カートには最大 {{count}} 件のドメインを入れられます。",
    domain_purchase_search_button: "検索",
    domain_purchase_popular_endings: "人気のドメイン末尾",
    domain_purchase_pricing_heading: "ドメイン料金",
    domain_purchase_col_ending: "末尾",
    domain_purchase_col_register: "登録",
    domain_purchase_placeholder_tld: "{{tld}} ドメインを検索",
    domain_purchase_order_summary: "注文内容",
    domain_purchase_summary_whois: "WHOISプライバシー",
    domain_purchase_summary_dns: "DNS自動設定",
    domain_purchase_summary_included: "込み",
    domain_purchase_summary_not_available: "利用不可",
    domain_purchase_total_today: "本日の合計",
    domain_purchase_secure_checkout: "Stripeによる安全な決済",
    domain_purchase_my_domains: "マイドメイン",
    domain_purchase_nav_group: "ドメイン",
    domain_purchase_nav_dns: "DNS 管理",
    domain_purchase_dns_desc:
      "Aster で購入したドメインの DNS レコードを編集します。",
    domain_purchase_dns_empty_desc:
      "ドメインを購入すると、ここで DNS レコードを管理できます。",
    domain_purchase_settings_renewal_title: "更新",
    domain_purchase_settings_renewal_desc:
      "有効期限の前に自動更新するドメインを選択します。",
    domain_purchase_settings_addresses_title: "アドレスと送信",
    domain_purchase_settings_addresses_desc:
      "設定でアドレスの作成、キャッチオールの設定、DNS の状態の確認ができます。",
    domain_purchase_orders_error:
      "ドメインを読み込めませんでした。もう一度お試しください。",
    domain_purchase_hero_title: "メールに使うドメインを見つける",
    domain_purchase_hero_title_accent: "ドメイン",
    domain_purchase_tld_kind_generic: "汎用ドメインです。誰でも登録できます。",
    domain_purchase_tld_kind_https:
      "汎用ドメインです。ウェブサイトには HTTPS が必要ですが、メールは通常どおり使えます。",
    domain_purchase_tld_kind_country_open:
      "{{country}}の国別コードで、世界中の誰でも登録できます。",
    domain_purchase_tld_kind_country_local:
      "{{country}}の国別コードです。レジストリが現地の住所や拠点を求める場合があります。",
    domain_purchase_tld_info_label: ".{{tld}} について",
    domain_purchase_hero_sub:
      "名前を検索すると、Aster がメール用にドメインを設定します。",
    domain_purchase_buy_action: "購入",
    domain_purchase_buy_domain: "{{domain}} を購入",
    domain_purchase_included_heading: "ドメインに含まれるすべての機能",
    domain_purchase_renew: "更新",
    domain_purchase_manage: "管理",
    domain_purchase_manage_description:
      "この登録内容を確認し、期限が切れる前に更新してください。",
    domain_purchase_manage_status: "ステータス",
    domain_purchase_manage_status_active: "有効",
    domain_purchase_manage_status_expiring: "まもなく期限切れ",
    domain_purchase_manage_registered: "登録日",
    domain_purchase_manage_expires: "有効期限",
    domain_purchase_manage_term: "契約期間",
    domain_purchase_manage_paid: "支払い額",
    domain_purchase_manage_auto_renew_note:
      "このドメインは自動更新されません。使い続けるには、有効期限までに更新してください。",
    domain_purchase_auto_renew_label: "自動的に更新",
    domain_purchase_auto_renew_hint:
      "Aster は年に 1 回カードに請求し、各請求の 15 日前に料金をメールでお知らせします。自動更新は「マイドメイン」でいつでもオフにできます。",
    domain_purchase_manage_auto_renew_on_note:
      "Aster は有効期限の 30 日前に保存済みのカードに請求し、その 15 日前に料金をメールでお知らせします。",
    domain_purchase_manage_auto_renew_error:
      "自動更新を変更できませんでした。もう一度お試しください。",
    domain_purchase_manage_dns: "DNS を管理",
    domain_purchase_manage_support_note:
      "請求や返金についてのご質問は、サポートに問い合わせてください。",
    domain_purchase_manage_support_subject: "{{domain}} に関するお問い合わせ",
    domain_manage_tab_registration: "登録",
    domain_manage_summary_renews: "{{date}} まで有効。自動で更新されます。",
    domain_manage_summary_expires:
      "{{date}} まで有効。保持するにはそれまでに更新してください。",
    domain_manage_summary_lapsed: "{{date}} に期限切れになりました。",
    domain_manage_dns_note:
      "ウェブサイト、認証、その他のサービス用のレコードを追加できます。変更は通常 1 時間以内に反映されます。",
    domain_manage_dns_unavailable:
      "このドメインの DNS は Aster でホストされていないため、登録先でレコードを管理してください。",
    domain_manage_open_mail_setup: "メール設定を開く",
    domain_manage_renew_title: "今すぐ更新",
    domain_manage_renew_hint:
      "更新日を待たずに、次の期間の料金を今すぐ支払います。",
    domain_manage_details_title: "詳細",
    domain_manage_renewal_title: "更新",
    domain_manage_help_title: "移管とサポート",
    domain_manage_support_hint:
      "このドメインの請求、移管、DNS についてはサポートチームにメールしてください。",
    domain_manage_back_to_list: "マイドメインに戻る",
    domain_manage_missing_title: "ドメインが見つかりません",
    domain_manage_missing_desc:
      "このドメインはアカウントにないか、読み込めませんでした。一覧に戻ってもう一度お試しください。",
    domain_manage_dns_unavailable_title: "DNS はここでは管理されていません",
    domain_transfer_button: "移管",
    domain_transfer_title: "ドメインを移管",
    domain_transfer_hint:
      "このドメインを別のレジストラに移管します。移管コードはサポートから Aster の受信トレイに届きます。",
    domain_transfer_message:
      "{{domain}} を他のレジストラに移すには、移管コードが必要です。続行すると、Aster がサポート宛てのメールを開きます。サポートはリクエストがこのアカウントからのものであることを確認してから、コードを Aster の受信トレイに送信します。移管は通常、新しいレジストラで手続きを開始してから 5 から 7 日かかります。",
    domain_transfer_locked_message:
      "レジストラでは、登録から {{count}} 日以内の移管は認められていません。{{domain}} の移管は {{date}} 以降にリクエストできます。",
    domain_transfer_confirm: "サポートに連絡",
    domain_transfer_email_subject: "{{domain}} の移管リクエスト",
    domain_transfer_email_body:
      "{{domain}} を他のレジストラに移管したいと考えています。移管コードをこのアドレスに送信してください。\n\n注文 ID: {{order_id}}\n新しいレジストラ:",
    purchased_dns_title: "DNS レコード",
    purchased_dns_lock_frozen:
      "このドメインの編集は一時停止されています。詳しくはサポートに問い合わせてください。",
    purchased_dns_lock_payment:
      "このドメインの支払いが取り消されたため、編集はオフになっています。",
    purchased_dns_lock_lapsed:
      "このドメインの有効期限が切れたため、編集はオフになっています。変更するには更新してください。",
    purchased_dns_lock_suspended:
      "このドメインは停止されているため、編集はオフになっています。",
    purchased_dns_lock_editing_off: "これらのレコードは表示できますが、現在は編集できません。",
    purchased_dns_no_zone:
      "Aster はこのドメインの DNS レコードを管理していません。変更するには、サポートにお問い合わせください。",
    purchased_dns_unlock_title: "本人確認",
    purchased_dns_add: "レコードを追加",
    purchased_dns_add_title: "レコードを追加",
    purchased_dns_edit_title: "レコードを編集",
    purchased_dns_added: "レコードを追加しました",
    purchased_dns_updated: "レコードを更新しました",
    purchased_dns_deleted: "レコードを削除しました",
    purchased_dns_delete_title: "レコードを削除しますか?",
    purchased_dns_delete_message:
      "{{name}} の {{type}} レコードは、削除後まもなく名前解決されなくなります。",
    purchased_dns_edit_record: "{{name}} の {{type}} レコードを編集",
    purchased_dns_copy_record: "{{name}} の {{type}} レコードの値をコピー",
    purchased_dns_mail_group_tip:
      "メールが引き続き機能するよう、これらのレコードは Aster が管理しています。編集や削除はできません。",
    purchased_dns_empty: "まだレコードを追加していません。",
    purchased_dns_limit_reached:
      "このドメインのレコード数は上限の {{count}} 件に達しています。追加するには 1 件削除してください。",
    purchased_dns_col_type: "タイプ",
    purchased_dns_col_name: "名前",
    purchased_dns_col_content: "内容",
    purchased_dns_col_ttl: "TTL",
    purchased_dns_col_actions: "操作",
    purchased_dns_host_hint:
      "ドメイン自体には @ を使用するか、www などのサブドメインを入力してください。",
    purchased_dns_field_ipv4: "IPv4 アドレス",
    purchased_dns_field_ipv6: "IPv6 アドレス",
    purchased_dns_field_target: "ターゲット",
    purchased_dns_field_content: "内容",
    purchased_dns_field_mail_server: "メールサーバー",
    purchased_dns_field_caa_value: "値",
    purchased_dns_field_priority: "優先度",
    purchased_dns_field_weight: "重み",
    purchased_dns_field_port: "ポート",
    purchased_dns_field_flags: "フラグ",
    purchased_dns_field_tag: "タグ",
    purchased_dns_ttl_one_hour: "1 時間",
    purchased_dns_ttl_hours: "{{count}} 時間",
    purchased_dns_ttl_one_day: "1 日",
    purchased_dns_ttl_days: "{{count}} 日",
    purchased_dns_error_required: "この項目を入力してください。",
    purchased_dns_error_host:
      "有効な名前を入力してください。使用できるのは英字、数字、ハイフン、アンダースコアで、各ラベルは 63 文字までです。",
    purchased_dns_error_protected_host:
      "この名前は Aster Mail のレコード用に予約されています。",
    purchased_dns_error_apex_mx:
      "ドメイン自体のメールレコードは Aster が管理しています。代わりにサブドメインに MX レコードを追加してください。",
    purchased_dns_error_apex_cname:
      "CNAME レコードはドメイン自体には使用できません。代わりに A または AAAA レコードを使用してください。",
    purchased_dns_error_apex_spf:
      "Aster はこのドメインの SPF レコードをすでに公開しています。1 つのドメインに設定できるのは 1 つだけです。",
    purchased_dns_error_value: "値を確認して、もう一度お試しください。",
    purchased_dns_error_ip: "有効な IP アドレスを入力してください。",
    purchased_dns_error_ipv4:
      "203.0.113.10 のような有効な IPv4 アドレスを入力してください。",
    purchased_dns_error_ipv6:
      "2001:db8::1 のような有効な IPv6 アドレスを入力してください。",
    purchased_dns_error_private_ip:
      "パブリック IP アドレスを入力してください。プライベート、ローカル、予約済みのアドレスにはインターネットから到達できません。",
    purchased_dns_error_target:
      "example.com のような有効なホスト名を入力してください。",
    purchased_dns_error_cname_self:
      "CNAME レコードは自身の名前を指すことはできません。",
    purchased_dns_error_cname_conflict:
      "CNAME レコードがある名前には、他のレコードを設定できません。先に他のレコードを削除するか、別の名前を選択してください。",
    purchased_dns_error_txt_length: "TXT の内容は 2,048 文字までです。",
    purchased_dns_error_txt_chars:
      "TXT の内容には標準の印刷可能文字のみ使用でき、引用符とバックスラッシュは使用できません。",
    purchased_dns_error_ttl: "リストから TTL を選択してください。",
    purchased_dns_error_priority:
      "優先度は 0 から 65535 の範囲で入力してください。",
    purchased_dns_error_weight:
      "重みは 0 から 65535 の範囲で入力してください。",
    purchased_dns_error_port:
      "ポートは 1 から 65535 の範囲で入力してください。",
    purchased_dns_error_srv_host:
      "SRV の名前は、_sip._tcp のようにサービスとプロトコルで始まります。",
    purchased_dns_error_caa_flags:
      "フラグには 0 または 128 を選択してください。",
    purchased_dns_error_caa_tag:
      "タグには issue、issuewild、iodef のいずれかを選択してください。",
    purchased_dns_error_caa_value:
      "引用符、バックスラッシュを含まない 255 文字以内の値を入力してください。",
    purchased_dns_error_duplicate: "このレコードはすでに存在します。",
    purchased_dns_error_too_many:
      "このドメインのレコード数は上限に達しています。追加するには 1 件削除してください。",
    purchased_dns_error_protected_record:
      "このレコードは Aster が管理しているため、変更できません。",
    purchased_dns_error_type_change:
      "レコードのタイプは変更できません。代わりに削除して新しいレコードを追加してください。",
    purchased_dns_error_locked: "このドメインの編集はオフです。",
    purchased_dns_error_busy: "レジストラが混み合っています。",
    purchased_dns_error_not_found: "このレコードはもう存在しません。",
    purchased_dns_error_rate_limited: "変更の頻度が高すぎます。",
    purchased_dns_error_retry_in:
      "{{message}} {{count}} 秒後にもう一度お試しください。",
    purchased_dns_ttl_seconds: "{{count}} 秒",
    purchased_dns_filter_placeholder: "レコードを絞り込む",
    purchased_dns_filter_no_results: "フィルタに一致するレコードはありません。",
    purchased_dns_keep_editing: "編集を続ける",
    purchased_dns_error_unlock_failed:
      "編集をオンにできませんでした。もう一度お試しください。",
    purchased_dns_error_generic:
      "変更を保存できませんでした。もう一度お試しください。",
    purchased_dns_load_failed:
      "DNS レコードを読み込めませんでした。もう一度お試しください。",
    purchased_dns_records_count: "{{count}} 件のレコード",
    purchased_dns_records_filtered: "{{count}} 件中 {{shown}} 件",
    purchased_dns_managed: "Aster Mail が管理",
    domain_purchase_exact_match: "完全一致",
    domain_purchase_included_with: "含まれるもの:",
    domain_purchase_done_next: "その他のオプション",
    domain_purchase_done_eyebrow: "購入が完了しました",
    domain_purchase_done_renews: "{{date}} まで登録済み",
    domain_purchase_done_address_hint:
      "you@{{domain}} でメールを送受信できます。",
    domain_purchase_done_dns_hint:
      "ドメインをウェブサイトに向けるか、ほかのレコードを追加します。",
    domain_purchase_done_registration: "登録情報を表示",
    domain_purchase_done_registration_hint:
      "更新、自動更新、移管の設定を確認します。",
    purchased_dns_unlock_description:
      "DNS レコードの変更を保存するには、本人確認を行ってください。15 分間は再度確認されません。",
    domain_purchase_filter_all: "すべて",
    domain_purchase_filter_available: "利用可能",
    domain_purchase_filter_taken: "取得済み",
    domain_purchase_sort_label: "並べ替え",
    domain_purchase_sort_relevance: "関連度",
    domain_purchase_sort_price_low: "価格が安い順",
    domain_purchase_sort_price_high: "価格が高い順",
    domain_purchase_sort_az: "名前 (A-Z)",
    domain_purchase_sort_discount: "割引率が高い順",
    domain_purchase_show_more: "さらに結果を表示",
    domain_purchase_results_count: "{{count}}件の結果",
    domain_purchase_discount_tooltip:
      "レジストラによる初年度セール価格です。以降は年 {{price}} で更新されます。",
    domain_purchase_purchased_info:
      "ここには、Asterを通じて購入したドメインが表示されます。レジストリが許可する場合はWHOISプライバシー付きで登録し、メール用DNSをすべて自動設定するので、すぐにアドレスを作成できます。更新はお客様の承認がある場合のみ行われます。後で他のレジストラへ移管したい場合は、サポートチームが移管を承ります。ICANNの規定により、新規登録は最初の60日間は移管できません。",
    domain_purchase_dont_have:
      "ドメインをお持ちでない場合は、こちらで購入できます。",
    domain_purchase_sort_price: "価格が安い順",
    domain_purchase_leave_title: "Aster Mailを離れますか？",
    domain_purchase_leave_message:
      "このリンクは新しいタブで {{host}} を開きます。",
    domain_purchase_purchased_label: "購入したドメイン",
    domain_purchase_purchased_empty: "購入したドメインはまだありません",
    domain_purchase_renewal_empty_desc:
      "After you buy a domain, you can turn on automatic renewal here so it never lapses.",
    domain_purchase_purchased_expires: "{{date}} に期限切れ",
    domain_purchase_purchased_in_progress: "設定中...",
    domain_purchase_purchased_awaiting: "支払い待ち",
    domain_purchase_awaiting_note:
      "お支払いはまだ確認できていません。チェックアウトを完了して注文を確定するか、このウィンドウを閉じて後で「購入したドメイン」からお支払いください。",
    domain_purchase_done_warmup:
      "ドメインのDNSがインターネット全体に反映されるまで最大1時間かかることがあり、大手メールプロバイダーは新しいドメインを最初は慎重に扱います。ドメインの実績が増えるにつれて到達率は向上します。",
    domain_purchase_create_first_address: "最初のアドレスを作成",
    domain_purchase_progress_note:
      "{{domain}} を準備しています。通常は 1 分ほどで完了します。",
    domain_purchase_complete_cta: "購入を完了",
    domain_purchase_open_checkout: "決済ページを再度開く",
    domain_purchase_cancel_payment_title: "この支払いをキャンセルしますか？",
    domain_purchase_cancel_payment_message:
      "カスタムドメインのこの支払いを本当にキャンセルしますか？",
    domain_purchase_cancel_payment_confirm: "支払いをキャンセル",
    domain_purchase_cancel_payment_keep: "支払いを続ける",
    domain_purchase_purchased_lapsed: "期限切れ - 再購入",
    domain_purchase_error_paused:
      "ドメインの購入は数分間停止しています。しばらくしてからもう一度お試しください。",
    domain_purchase_error_not_allowed:
      "このドメインは現在このアカウントではご購入いただけません。別の名前をお試しになるか、サポートにご連絡ください。",
    domain_purchase_order_expired:
      "この注文は支払い前に期限切れになりました。新しく購入手続きを開始してください。",
    domain_purchase_order_lapsed:
      "このドメインは有効期限を迎え、現在は無効です。もう一度購入すると復活できます。",
    domain_purchase_terms_notice:
      "Asterはレジストラパートナーを通じてお客様に代わりドメインを登録し、更新料金は支払い前に必ず表示されます。万一ドメインを失効させてしまった場合は、取り戻すためにレジストラの復旧手数料がかかることがあります。",
    domain_purchase_terms_aster: "Aster利用規約",
    domain_purchase_terms_registrar: "NameSilo利用規約",
    domain_purchase_terms_icann: "ICANN登録者の権利と責任",
    domain_purchase_detail_privacy_title: "標準でプライベート",
    domain_purchase_detail_public_whois_title: "WHOIS 情報は公開",
    domain_purchase_whois_public_notice:
      ".{{tld}} のレジストリは WHOIS プライバシーを許可していません。Aster は会社の連絡先情報でドメインを登録するため、あなたの個人情報は公開されません。",
    domain_purchase_detail_setup_title: "設定不要",
    domain_purchase_detail_instant_title: "数秒で利用可能",
    domain_purchase_detail_ownership_title: "あなたのもの",
    domain_promo_cta: "ドメインをリンク",
    vacation_reply_edit: "不在返信を編集",
    vacation_reply_setup: "不在返信を設定",
    show_badges_in_signature: "メールにバッジを表示",
    show_badges_in_signature_description:
      "送信メールの署名エリアにバッジを表示します。",
    import_how_it_works: "使い方",
    regroup_conversations_title: "スレッド",
    regroup_conversations_label: "インポートしたスレッドをまとめ直す",
    regroup_conversations_description:
      "インポートしたメールの返信が別々のメッセージとして表示される場合、Aster がメールを再確認し、各返信を元のスレッドにまとめます。",
    regroup_conversations_button: "まとめ直す",
    regroup_conversations_done: "スレッドは最新の状態です。",
    regroup_conversations_failed:
      "スレッドをまとめ直せませんでした。しばらくしてからもう一度お試しください。",
    import_oauth_title: "アカウントを接続",
    import_oauth_description:
      "アカウントを接続すると、アーカイブ済みのメール、送信済みのメール、ラベルを含むすべてのメールをインポートできます。Gmail はアプリパスワードで、Outlook はアカウントへのログインで接続します。メールボックスが大きい場合は、完了まで数日かかることがあります。",
    import_labels_title: "複数のラベルが付いたメッセージ",
    import_labels_description:
      "もう一方のアカウントでラベルを使っている場合、1 通のメッセージに複数のラベルが付いていることがあります。Aster は各メッセージを 1 つのフォルダに入れ、元のラベルごとに Aster ラベルを追加するので、どのラベルからでもメッセージを見つけられます。",
    import_manual_title: "手動インポート",
    import_manual_step_1:
      "現在のプロバイダーからMBOX、EML、またはPSTファイルとしてメールをエクスポートします",
    import_manual_step_2:
      "GmailはGoogle Takeoutを使用してください。OutlookはPSTまたはMBOXでエクスポートします",
    import_manual_step_3:
      "上でプロバイダーを選択し、「手動」をクリックしてファイルをアップロードします",
    import_manual_step_4: "メールはデバイス上で暗号化されてから保存されます",
    import_oauth_button: "OAuth",
    import_manual_button: "手動",
    import_oauth_coming_soon: "近日公開",
    connected_accounts_title: "接続済みアカウント",
    connected_accounts_fallback_name: "接続済みアカウント",
    connected_accounts_none: "接続済みアカウントはありません",
    connected_accounts_last_sync: "最終同期：{{ time }}",
    connected_accounts_never_synced: "未同期",
    connected_accounts_emails: "{{ count }}通のメール",
    connected_accounts_syncing: "同期中...",
    connected_accounts_sync_now: "今すぐ同期",
    connected_accounts_disconnect: "切断",
    connected_accounts_error:
      "この連携アカウントの同期に問題が発生しています。Aster Mail が自動的に再試行します。",
    connected_accounts_app_password_needed:
      "サインインできませんでした。このアカウントには通常のパスワードではなくアプリパスワードが必要です。",
    connected_accounts_password_reauth_needed:
      "サインインできませんでした。アカウントを編集してパスワードを更新してください。",
    connected_accounts_reauth_needed:
      "同期を続けるには、「再接続」をクリックしてもう一度サインインしてください。",
    connected_accounts_reconnect: "再接続",
    connected_accounts_enabled: "有効",
    connected_accounts_disabled: "無効",
    oauth_import_success: "{{ provider }}アカウントを接続しました",
    oauth_import_error:
      "アカウントを接続できませんでした: {{reason}}。もう一度お試しいただくか、別のプロバイダーを選択してください。",
    oauth_import_loading: "{{ provider }}に接続中...",
    feature_locked:
      "これは {{plan}} プランの機能です。利用するにはアップグレードしてください。",
    available_on_plan: "{{plan}}以上でご利用いただけます",
    vacation_reply_locked:
      "不在時自動返信を設定して、外出中に自動返信を送信できます",
    catch_all_locked:
      "キャッチオールでドメインの任意のアドレス宛てのメールを受信できます",
    auto_forward_locked: "受信メールを自動的に別のアドレスに転送します",
    subscription_manager_locked:
      "ニュースレターの購読を管理し、一括で購読解除できます",
    quiet_hours_locked: "選んだ時間帯の通知をミュートします。",
    folder_lock_locked: "機密フォルダを追加のパスワードで保護します",
    key_rotation_locked:
      "暗号化キーの自動ローテーション間隔をカスタマイズできます",
    receipt_tracking_locked: "レシートメールから購入情報を自動的に抽出します",
    carddav_locked: "CardDAV対応サービスから連絡先をインポート",
    contact_merge_locked: "重複する連絡先を結合",
    encrypted_export_locked: "エンドツーエンド暗号化でデータをエクスポート",
    mail_section: "メール",
    about: "アプリについて",
    scan_qr_code_description:
      "お好みの認証アプリでQRコードをスキャンしてください",
    cant_scan_enter_manually:
      "スキャンできない場合はこのコードを手動で入力してください：",
    save_backup_codes_description:
      "これらのバックアップコードを安全な場所に保存してください。認証デバイスを紛失した場合にアカウントにアクセスするために使用できます。",
    two_factor_other_devices_signed_out:
      "Aster はほかのデバイスからサインアウトしました。再び使うには、サインインして認証 App のコードを入力してください。",
    copy_all_codes: "すべてのコードをコピー",
    backup_codes: "バックアップコード",
    regenerate_backup_codes: "バックアップコードを再生成",
    regenerate_backup_codes_description:
      "残りのコードを 10 個の新しい使い捨てバックアップコードに置き換えます。",
    backup_codes_regenerated: "新しいバックアップコードを生成しました",
    authenticator_or_backup_code: "認証コードまたはバックアップコード",
    disable_2fa_code_hint:
      "認証アプリの 6 桁のコードを入力してください。認証アプリが使えない場合はバックアップコードのいずれかを入力できます。",
    rotate_encryption_keys: "暗号化鍵をローテーション",
    key_rotation_required: "鍵のローテーションが必要です",
    forward_secrecy_protection: "前方秘匿性の保護",
    keys_rotated_successfully: "鍵をローテーションしました",
    encryption_keys_updated: "暗号化鍵が更新されました",
    current_key_age: "現在の鍵の経過日数",
    rotate_keys_description_manual:
      "暗号化鍵をローテーションするにはパスワードを入力してください。",
    rotate_keys_description_required:
      "暗号化鍵のローテーション時期です。パスワードを入力して新しい鍵を生成してください。",
    rotating: "ローテーション中...",
    rotate_keys: "鍵をローテーション",
    key_rotation_prune_warning:
      "今ローテーションすると、最も古い鍵が{{count}}個削除されます。これらの鍵だけで暗号化されたメールは開けなくなり、この操作は元に戻せません。",
    key_rotation_history_kept:
      "以前の鍵はアカウントに保存されるため、既存のメールは引き続き読めます。",
    bulk_unsubscribe: "一括配信停止",
    senders_unsubscribed: "{{ count }} 件の送信者の配信を停止しました",
    opened_in_browser:
      "アーカイブ済み: {{ count }} 件 - 手動確認が必要な場合があります",
    could_not_unsubscribe: "配信停止できなかったもの: {{ count }} 件",
    some_messages_not_archived: "一部のメッセージはアーカイブされませんでした",
    unsubscribing: "配信停止中...",
    scanning: "スキャン中...",
    all_clear: "問題なし",
    no_subscriptions_found: "購読は見つかりませんでした",
    add_security_key: "セキュリティキーを追加",
    addon_limit_one_active:
      "すでに有効なストレージアドオンがあります。新しいものを購入する前にキャンセルしてください。",
    alias_local_part_placeholder: "myalias",
    allowlist_tab: "許可リスト",
    attachments_suffix: "添付ファイル",
    auto_delete_spam_description:
      "この期間より古いスパムメールは完全に削除されます。",
    auto_forward_tab_label: "自動転送",
    billing_postal: "郵便番号",
    billing_postal_placeholder: "150-0001",
    trusted_image_domains_label: "画像を信頼するドメイン",
    trusted_image_domains_description:
      "これらのドメインから届いた確認済みのメールでは、画像が自動的に読み込まれます。",
    trusted_image_domains_empty: "信頼するドメインはありません。追加するには、画像が非表示になっているメールを開きます。",
    trusted_image_domains_full:
      "信頼できるドメインは {{max}} 件までです。別のドメインを追加するには、設定で 1 件削除してください。",
    trusted_image_domains_remove: "{{domain}} を削除",
    block_remote_css_description:
      "外部サーバーからのスタイルシートの読み込みをブロックします",
    block_remote_css_label: "リモートCSSをブロック",
    strip_exif_on_compose_label: "画像メタデータを削除",
    strip_exif_on_compose_description:
      "送信前に画像から EXIF などのメタデータを削除し、位置情報やデバイス情報を保護します",
    error_reports_title: "エラーレポート",
    send_error_reports_label: "エラーレポートを送信",
    send_error_reports_description:
      "問題が発生すると、Aster Mail はエラーコード、機能名、使用していたアプリの画面、アプリのバージョン、プラットフォームを含む短いレポートを送信します。レポートにメッセージ、連絡先、メールアドレス、パスワードが含まれることはありません。",
    account_protection_title: "アカウント保護",
    account_protection_weak: "弱い",
    account_protection_fair: "普通",
    account_protection_partial: "一部",
    account_protection_strong: "強い",
    account_protection_hint_weak:
      "アカウントが危険な状態です。今すぐ保護オプションを有効にしてください。",
    account_protection_hint_fair: "アカウントにはより多くの保護が必要です。",
    account_protection_hint_partial:
      "より強力な保護のためにオプションを追加してください。",
    account_protection_hint_strong: "アカウントは十分に保護されています。",
    account_security_percent_title:
      "アカウントのセキュリティは {{percent}}% です",
    account_security_review_subtitle:
      "アカウントのセキュリティ設定を定期的に確認し、パスワードを更新してください。",
    account_security_dismiss: "閉じる",
    account_security_review_cta: "セキュリティを確認",
    account_security_dont_show_again: "今後表示しない",
    account_security_hide_title: "セキュリティスコアを非表示にしますか？",
    account_security_hide_message: "セキュリティスコアはセキュリティ設定に表示されなくなります。",
    protection_breakdown_title: "保護の詳細",
    security_center_recommended: "推奨される操作",
    security_center_protected: "保護済み",
    security_center_all_clear: "すべての保護が有効です。",
    security_center_met_of_total: "{{total}}件中{{met}}件の保護が有効",
    security_center_account: "アカウント",
    security_center_protection_score: "保護スコア",
    security_center_encryption_title: "エンドツーエンド暗号化",
    security_center_encryption_detail:
      "メール、連絡先、ファイルは Aster に届く前にデバイス上で暗号化されます。",
    security_center_identity_key: "ID キー",
    criterion_two_factor: "二段階認証",
    criterion_recovery_email: "確認済みの回復メール",
    criterion_auto_lock: "自動ロック",
    criterion_login_alerts: "サインインアラート",
    criterion_forward_secrecy: "前方秘匿性",
    action_recommended: "対応をおすすめします",
    two_step_verification_enabled_description:
      "アカウントにはパスワードに加えて確認コードが必要です。",
    two_step_verification_security_key_description:
      "セキュリティキーまたはパスキーで有効です。サインインのたびに、パスワードに加えてキーで確認します。",
    two_step_verification_both_description:
      "認証アプリとセキュリティキーで有効です。サインインのたびに、パスワードに加えてコードまたはキーで確認します。",
    two_step_verification_recommendation:
      "パスワードが盗まれてもアカウントを安全に保つため、二段階認証を有効にしてください。",
    no_passkeys_recommendation:
      "デバイスの生体認証やPINを使ったより速く安全なサインインのために、パスキーを追加してください。",
    password_weak_recommendation:
      "パスワードをより強力にすることをおすすめします。より長く一意なパスワードへの変更をご検討ください。",
    login_alerts_off_recommendation:
      "新しいデバイスでアカウントにサインインした際に通知を受け取るには、サインインアラートをオンにしてください。",
    block_remote_fonts_description:
      "外部サーバーからのフォントの読み込みをブロックします",
    block_remote_fonts_label: "リモートフォントをブロック",
    block_remote_images_description:
      "外部サーバーからの画像の読み込みをブロックします",
    block_remote_images_label: "リモート画像をブロック",
    block_spy_pixels: "スパイピクセルをブロック",
    block_spy_pixels_description:
      "メールを開いたときに送信者に通知する不可視のトラッキングピクセルをブロックします",
    block_tracking_links: "トラッキングリンクを削除",
    block_tracking_links_description:
      "メール内のリンクからトラッキングパラメーターを削除します",
    blocked_tab: "ブロック済み",
    browser_on_os: "{{ browser }} / {{ os }}",
    card_cvc: "セキュリティコード",
    card_expiry: "有効期限",
    card_number: "カード番号",
    cardholder_name: "カード名義人",
    cardholder_name_placeholder: "フルネーム",
    cashapp_redirect_notice:
      "この支払いを承認するためにCash Appにリダイレクトされます。承認後、こちらに戻って完了させてください。",
    catch_all_disabled: "キャッチオールをオフにしました",
    catch_all_enabled_toast: "キャッチオールをオンにしました",
    checkout_billing_email: "請求用メールアドレス",
    checkout_billing_postal: "郵便番号",
    checkout_card_cvc: "CVC",
    checkout_card_expiry: "有効期限",
    checkout_card_number: "カード番号",
    checkout_cardholder_name: "カード名義人",
    checkout_iban: "IBAN",
    checkout_method_card: "カード",
    checkout_method_cashapp: "Cash App",
    checkout_method_crypto: "仮想通貨",
    checkout_method_sepa: "SEPA",
    checkout_method_wallet: "Apple / Google Pay",
    checkout_pay_now: "今すぐ支払う",
    composing_and_replies: "作成と返信",
    confirm_remove_key: "このセキュリティキーを削除しますか？",
    connect_modal_description:
      "{{ provider }} にサインインして、メールを Aster にインポートします。Aster のサーバーが {{ provider }} からメッセージをダウンロードし、保存する前に暗号化します。",
    connect_modal_privacy_note:
      "Aster が要求するのは受信トレイのインポートに必要なメールへのアクセスのみで、メッセージをスキャンしたり販売したりすることはありません。",
    connect_modal_title: "{{ provider }}をAsterに接続",
    connect_provider_name_google: "Gmail",
    connect_provider_name_microsoft: "Outlook",
    connect_provider_name_yahoo: "Yahoo",
    connect_sign_in_google: "Googleでサインイン",
    connect_sign_in_microsoft: "Microsoftでサインイン",
    connect_sign_in_yahoo: "Yahooでサインイン",
    connected_accounts_no_new_emails: "同期する新しいメールはありません",
    conversation_order: "会話の順序",
    conversation_order_description: "会話スレッド内のメッセージの順序",
    credit_task_earned: "獲得済み",
    credit_task_ios_hint_coming: "近日公開",
    credit_task_ios_title: "iOS用Asterアプリをダウンロード",
    credit_task_refer_cta: "招待",
    credit_task_refer_hint:
      "友達が登録した後、そのすべてのお支払いの一定割合を獲得できます。",
    credit_task_refer_title: "友達をAsterに紹介する",
    credit_type_install_android: "Androidインストール",
    credit_type_install_desktop: "デスクトップインストール",
    credit_type_install_ios: "iOSインストール",
    credit_type_refunded: "返金",
    credit_type_spent: "使用",
    credit_type_clawback: "回収",
    credit_type_admin_removal: "削除",
    credit_type_crypto_overpayment: "過払い",
    credit_type_crypto_overpayment_reversal: "過払い取消",
    credit_type_prepaid_switch_residual: "プラン変更",
    credit_type_prepaid_switch_residual_reversal: "プラン変更の取り消し",
    credits_balance_label: "利用可能残高",
    credits_balance_note:
      "クレジットは有料プランの購入と更新に自動的に適用されます。",
    credits_shop_plans: "プランを見る",
    credits_subtitle:
      "さまざまなタスクを完了してAsterクレジットを獲得しましょう。",
    credits_title: "クレジット",
    crypto_cancelled_toast: "仮想通貨での支払いをキャンセルしました。",
    crypto_modal_confirm: "支払いに進む",
    crypto_price_unavailable:
      "このプランの暗号資産価格はご利用いただけません。サポートまでお問い合わせください。",
    crypto_charged_in_usd: "米ドルで請求されます。",
    crypto_native_continue: "続ける",
    crypto_native_choose_method: "支払い方法を選択",
    crypto_native_loading_coins: "支払いオプションを読み込んでいます...",
    crypto_native_on_chain: "{{chain}} 上",
    crypto_native_recommended: "おすすめ",
    crypto_native_resume_selected: "選択中",
    crypto_native_status_underpaid: "一部支払い済み",
    crypto_native_what_happens: "支払いの進行状況",
    crypto_native_stripe_option: "ステーブルコインで支払う",
    crypto_native_stripe_desc:
      "決済代行を通じて USDC などのステーブルコインでお支払いいただけます",
    crypto_native_too_many_open:
      "未完了の暗号資産の請求が多すぎます。まず一つを完了するかキャンセルしてください。",
    crypto_native_daily_limit:
      "本日作成した暗号資産の請求が多すぎます。しばらくしてからお試しください。",
    crypto_native_invoice_title: "{{coin}} で支払う",
    crypto_native_awaiting_body:
      "下記のアドレスに正確な金額を送金してください。このページは自動的に更新されます。",
    crypto_native_received_title: "入金を受け取りました",
    crypto_native_received_body:
      "全額を受け取り、現在処理中です。追加のお支払いは必要ありません。",
    crypto_native_send_exactly: "正確に送金する金額",
    crypto_native_send_remaining: "残りの送金額",
    crypto_native_to_address: "送金先アドレス",
    crypto_native_open_wallet: "ウォレットで開く",
    crypto_native_status_processing: "処理中",
    crypto_native_hint_processing:
      "この支払いは処理中です。このページは自動で更新されるため、操作は不要です。",
    crypto_native_copy_invoice_ref: "請求書の参照番号をコピー",
    crypto_native_no_wallet_handler:
      "ウォレットアプリが開きませんでした。アドレスをコピーしてウォレットに貼り付けてください。",
    crypto_native_copied: "クリップボードにコピーしました",
    crypto_native_network_warning:
      "{{chain}} ネットワークの {{coin}} のみを送金してください。他の資産を送金したり、別のネットワークを使用したりすると資金を失います。",
    crypto_native_usd_value_label: "お支払い金額",
    crypto_native_usd_total_label: "請求合計",
    crypto_native_rate_locked:
      "レートはこの請求が期限切れになるまで固定されます。",
    crypto_native_expires_in: "残り {{time}} で期限切れ",
    crypto_native_status_awaiting: "入金待ち",
    crypto_native_status_detected: "入金を検出しました",
    crypto_native_status_confirming: "承認中 ({{current}}/{{required}})",
    crypto_native_status_confirming_short: "承認中",
    crypto_native_status_credited: "入金を受け取りました",
    crypto_native_underpaid_body:
      "{{expected}} {{coin}} のうち {{received}} を受け取りました。この請求を完了するには、残りの {{remaining}} {{coin}} を同じアドレスに送金してください。",
    crypto_native_manual_review: "確認中",
    crypto_native_manual_review_body:
      "お支払いの手動確認が必要です。まもなくアカウントに反映されます。",
    crypto_native_transaction: "トランザクション",
    crypto_native_refund_notice:
      "支払額を超えて送金した場合、超過分は米ドルで Aster アカウントの残高に加算されます。",
    crypto_native_cancel_invoice: "この請求をキャンセル",
    crypto_native_cancel_failed:
      "この請求をキャンセルできませんでした。もう一度お試しください。",
    crypto_native_cancel_has_payment:
      "この請求はすでに入金を受け取っているため、キャンセルできません。",
    crypto_native_paid_title: "お支払いが完了しました",
    crypto_native_paid_body: "プランが有効になりました。ありがとうございます。",
    crypto_native_paid_body_addon:
      "ストレージアドオンが有効になりました。ありがとうございます。",
    crypto_native_go_to_inbox: "受信トレイへ",
    crypto_native_view_billing: "請求に戻る",
    crypto_native_invoice_cancelled: "請求をキャンセルしました",
    crypto_native_expired_title: "この請求は期限切れです",
    crypto_native_expired_body:
      "レートは変動するため、この支払い受付は終了しました。続けるには新しい支払いを開始してください。",
    crypto_native_cancelled_body:
      "この支払いはキャンセルされました。請求は発生していません。いつでも新しい支払いを開始できます。",
    crypto_native_start_new_payment: "新しい支払いを開始",
    crypto_native_check_now: "今すぐ確認",
    crypto_native_checking: "確認中",
    crypto_native_check_no_change:
      "まだお支払いを確認できていませんが、引き続き確認しています。",
    crypto_native_check_updated: "支払い状況を更新しました: {{status}}",
    crypto_native_check_failed:
      "ネットワークに接続できませんでした。支払いには影響ありません。しばらくしてからもう一度お試しください。",
    crypto_native_last_checked: "最終確認: {{time}}",
    crypto_native_copy_amount: "金額をコピー",
    crypto_native_copy_address: "アドレスをコピー",
    crypto_native_verify_address:
      "送金前に、ウォレットの画面に表示されたアドレスとここに表示されたアドレスを照合してください。ご注文で監視しているのはこのアドレスのみです。",
    crypto_native_fee_headroom:
      "ウォレットがネットワーク手数料を入力額から差し引く場合は、満額が届くよう少し多めに入力してください。",
    crypto_native_network_only:
      "{{chain}} ネットワークで {{coin}} のみを送金してください",
    crypto_native_tip_unrecoverable:
      "別のネットワークで送金した資金は回収できません。",
    crypto_native_tip_check_address:
      "送金する前にウォレットでアドレスを確認してください。",
    crypto_native_tip_fee:
      "ウォレットが金額から手数料を差し引く場合は、少し多めに送金してください。",
    crypto_native_expired_do_not_send:
      "この請求のアドレスには送金しないでください。今送金された資金は、反映される前に手動確認が必要になります。",
    crypto_native_not_found: "この請求が見つかりませんでした",
    crypto_native_unavailable: "支払いを読み込めませんでした",
    crypto_native_unavailable_body:
      "サーバーに接続できませんでした。接続を確認して再試行してください。お支払いには影響ありません。",
    crypto_native_pending_banner: "進行中の暗号資産の支払いがあります",
    crypto_native_pending_banner_action: "支払いを再開",
    crypto_native_pending_banner_multi:
      "進行中の暗号資産の支払いが{{count}}件あります",
    crypto_native_back_hint:
      "この請求はまだ有効です。請求からいつでも再開できます。",
    crypto_native_scan_hint: "ウォレットアプリで読み取ってください",
    crypto_native_scan_hint_address_only:
      "ウォレットアプリでスキャンし、{{amount}} を手動で入力してください",
    crypto_native_network_label: "ネットワーク",
    crypto_native_confirmations_label: "承認数",
    crypto_native_confirmations_value: "{{required}} 件中 {{current}} 件",
    crypto_native_received_label: "受取済みの金額",
    crypto_native_invoice_ref_label: "請求",
    crypto_native_paying_with_label: "支払い方法",
    crypto_native_cancel_confirm_title: "この請求をキャンセルしますか？",
    crypto_native_cancel_confirm_body:
      "支払いアドレスの監視を停止します。キャンセル後はこのアドレスに送金しないでください。新しい支払いはいつでも開始できます。",
    crypto_native_hint_awaiting:
      "お客様の取引をネットワーク上で自動的に確認しています。",
    crypto_native_hint_detected:
      "取引がネットワークに到達し、ブロックへの取り込みを待っています。",
    crypto_native_hint_confirming:
      "ネットワークの承認を待っています。承認が完了するとプランが有効になります。",
    crypto_native_hint_confirming_addon:
      "ネットワークの承認を待っています。完了するとストレージアドオンが有効になります。",
    crypto_native_hint_credited: "承認されました。プランが有効です。",
    crypto_native_hint_credited_addon:
      "承認されました。ストレージアドオンが有効です。",
    crypto_native_time_remaining: "残り時間",
    crypto_native_expiring_soon:
      "残り5分未満です。お支払いが届く前にこの受付時間が終了した場合は、現在のレートで新しいお支払いを開始できます。",
    crypto_native_hint_underpaid:
      "上記の残額を同じアドレスに送金して、この支払いを完了してください。",
    crypto_native_hint_manual_review:
      "この支払いは当社チームが確認中です。お客様の操作は不要です。",
    crypto_native_connection_lost:
      "接続が切断されました。自動的に再試行しています。",
    crypto_native_coins_unavailable:
      "暗号資産の支払い方法を読み込めませんでした。",
    crypto_native_copy_tx_hash: "トランザクションハッシュをコピー",
    crypto_native_expiry_progress: "この請求が期限切れになるまでの残り時間",
    crypto_native_confirmations_progress: "ネットワークの承認数",
    crypto_modal_price: "{{amount}}",
    crypto_summary_plan: "プラン",
    crypto_summary_addon: "オプション",
    crypto_summary_length: "期間",
    crypto_modal_title: "仮想通貨で支払う",
    crypto_no_renew_notice: "仮想通貨での購入は自動更新されません。",
    special_offer_crypto_one_payment:
      "{{percent}}%オフはこのお支払いにのみ適用され、以降の暗号資産でのお支払いは通常価格になります。1年間割引を受けるには、12か月を選択してください。",
    crypto_paid_until: "{{date}}まで有効（仮想通貨）",
    card_declined_title: "前回のカード決済が完了しませんでした",
    card_declined_insufficient_funds:
      "口座の残高が不足していたため、銀行が決済を拒否しました。別のカードを試すか、下の暗号資産でお支払いください。",
    card_declined_expired_card:
      "カードの有効期限が切れています。有効期限内のカードを使うか、下の暗号資産でお支払いください。",
    card_declined_card_details:
      "カード情報のいずれかが一致しませんでした。番号、有効期限、セキュリティコードを確認するか、下の暗号資産でお支払いください。",
    card_declined_card_not_supported:
      "銀行がこの決済に対応していません。プリペイドカードの多くはサブスクリプションに使えません。デビットカードまたはクレジットカードを試すか、下の暗号資産でお支払いください。",
    card_declined_contact_bank:
      "銀行が理由を示さずに決済を拒否しました。銀行にお問い合わせいただくか、下の暗号資産でお支払いください。",
    card_declined_authentication_required:
      "銀行から支払いの承認を求められましたが、承認されませんでした。もう一度お試しのうえ、銀行から求められたら承認するか、下の暗号資産でお支払いください。",
    card_declined_try_again:
      "銀行はその時点で支払いを処理できませんでした。数分待ってからもう一度お試しいただくか、下の暗号資産でお支払いください。",
    card_declined_limit_exceeded:
      "支払いがカードの利用限度額を超えました。銀行に限度額の引き上げを依頼するか、別のカードを使うか、下の暗号資産でお支払いください。",
    checkout_decline_insufficient_funds:
      "残高不足のため、銀行が支払いを拒否しました。請求は発生していません。別のカードまたは支払い方法をお試しください。",
    checkout_decline_expired_card:
      "このカードは有効期限が切れています。請求は発生していません。有効なカードを入力するか、別の支払い方法を選択してください。",
    checkout_decline_card_details:
      "カード情報の一部が銀行の登録内容と一致しません。カード番号、有効期限、セキュリティコード、郵便番号を確認して、もう一度お試しください。",
    checkout_decline_card_not_supported:
      "このカードは銀行によりサブスクリプションでの利用が許可されていません。多くのプリペイドカードも対象外です。請求は発生していません。デビットカードかクレジットカード、または別の支払い方法をお試しください。",
    checkout_decline_contact_bank:
      "銀行が支払いを拒否しました。請求は発生していません。別のカードまたは支払い方法を使うか、銀行に支払いの承認を依頼してから、もう一度お試しください。",
    checkout_decline_try_again:
      "銀行は現在この支払いを処理できません。請求は発生していません。しばらく待ってから、もう一度お試しください。",
    checkout_decline_limit_exceeded:
      "この支払いはカードの利用限度額を超えています。請求は発生していません。銀行に限度額の引き上げを依頼するか、別のカードまたは支払い方法をお試しください。",
    checkout_decline_switch_card: "カードで支払う",
    checkout_decline_switch_wallet: "Apple Pay または Google Pay で支払う",
    checkout_decline_switch_cashapp: "Cash App で支払う",
    checkout_decline_switch_crypto: "暗号資産で支払う",
    checkout_too_many_attempts:
      "銀行が複数回の支払いを拒否したため、このチェックアウトでの支払いを一時停止しました。請求は発生していません。チェックアウトを閉じて後でもう一度お試しいただくか、暗号資産で支払ってください。",
    crypto_pay_button: "仮想通貨で支払う",
    crypto_pay_now: "仮想通貨で支払う",
    crypto_renew_link: "仮想通貨で更新",
    crypto_select_term:
      "期間を選択してください。USDCで一括払いとなり、プランは期間の終了まで有効です。自動更新はされません。",
    crypto_success_toast:
      "仮想通貨でのお支払いを受け付けました。プランが有効になりました。",
    crypto_term_12mo: "1年",
    crypto_term_1mo: "1ヶ月",
    crypto_term_24mo: "2年",
    crypto_term_3mo: "3ヶ月",
    crypto_term_6mo: "6ヶ月",
    custom_domains_suffix: "カスタムドメイン",
    delete_domain_cooldown:
      "このドメインを削除すると、30日間は再追加できません。",
    delete_domain_title: "{{domain}} を削除しますか？",
    delete_domain_warning:
      "このドメインの全アドレスは削除直後からメールを受信できなくなります。この操作は元に戻せません。",
    desktop_bridge_description_short:
      "お使いのコンピュータ用のAster Bridgeをダウンロードしてください。",
    desktop_bridge_description:
      "Thunderbird、Apple Mail、Outlook、またはその他のIMAP/JMAPクライアントでAsterを使用できます。Aster Bridgeはお使いのコンピュータで動作し、そこでメールを復号してメールクライアントに渡します。",
    desktop_bridge_install_hint:
      "Aster Bridge をインストールして起動しておく必要があります。設定 > Bridge からダウンロードしてください。",
    desktop_bridge_not_opened:
      "Aster Bridge が開きませんでした。インストールされて起動していることを確認するか、設定 > Bridge からダウンロードしてください。",
    desktop_bridge_opening: "Aster Bridge を開いています...",
    desktop_bridge_set_up: "{{ client }}をセットアップ",
    bridge: "Bridge",
    bridge_description:
      "Aster を IMAP または SMTP 対応のメールソフトに接続します",
    bridge_download_windows: "Windows 版をダウンロード",
    bridge_download_msi: "MSI",
    bridge_app_name: "Aster Bridge",
    bridge_windows_name: "Windows",
    bridge_windows_desc:
      "インストーラーをダウンロードして、Windows パソコンで Aster Bridge を実行します。",
    bridge_linux_name: "Linux",
    bridge_linux_desc:
      "主要なディストリビューション向けに AppImage、.deb、.rpm パッケージを用意しています。",
    bridge_linux_cta: "AppImage をダウンロード",
    bridge_linux_deb_link: ".deb",
    bridge_linux_rpm_link: ".rpm",
    bridge_linux_pacman_link: "Arch Linux",
    bridge_linux_appimage_arm64_link: "AppImage",
    bridge_linux_deb_arm64_link: ".deb",
    bridge_linux_rpm_arm64_link: ".rpm",
    bridge_other_formats: "その他の形式",
    bridge_arch_x64: "x86-64",
    bridge_arch_arm64: "ARM64",
    bridge_format_msi_desc: "グループ ポリシーで管理するインストール向け",
    bridge_format_appimage_desc: "ほとんどのディストリビューションで動作します",
    bridge_format_deb_desc: "Debian、Ubuntu とその派生",
    bridge_format_rpm_desc: "Fedora、RHEL、openSUSE",
    bridge_format_pacman_desc: "Arch Linux とその派生",
    bridge_download_started: "ダウンロードを開始しました",
    bridge_download_failed:
      "ダウンロードを開始できませんでした。もう一度お試しください。",
    bridge_support_help_desc: "セットアップガイドとよくある質問への回答",
    bridge_support_discord_desc: "チームや他の Aster ユーザーに質問できます",
    bridge_support_reddit_desc: "お知らせを確認して、話題に参加できます",
    bridge_support_github_desc: "ソースコードを確認して、問題を報告できます",
    bridge_all_platforms: "すべてのプラットフォーム",
    bridge_upgrade_headline: "{{ plan }} でお気に入りのメールアプリを使う",
    bridge_upgrade_benefit_clients:
      "他のほぼすべてのメールアプリにも対応しています。IMAP と SMTP をサポートしていれば、Aster Bridge で利用できます。",
    bridge_upgrade_benefit_local:
      "ローカルで動作するため、メールは暗号化されたままです",
    bridge_upgrade_benefit_platforms: "Windows、macOS、Linux で利用できます",
    bridge_upgrade_benefit_cli: "サーバー向けのコマンドライン版が含まれます",
    bridge_cli_download_windows: "Windows用アーカイブをダウンロード",
    bridge_cli_download_macos: "macOS用アーカイブをダウンロード",
    bridge_cli_download_linux: "Linux用アーカイブをダウンロード",
    bridge_cli_install_hint:
      "お使いのプラットフォーム用のアーカイブをダウンロードし、展開してバイナリを PATH に移動します。",
    bridge_cli_install_hint_windows:
      "アーカイブをダウンロードし、展開してフォルダを PATH に追加します。",
    bridge_cli_copy_command: "インストールコマンドをコピー",
    bridge_cli_shell_powershell: "PowerShell",
    bridge_cli_shell_terminal: "ターミナル",
    bridge_upgrade_summary:
      "Aster Bridge は Star 以上のすべてのプランに含まれています。",
    bridge_cli_docs_link: "コマンドラインガイドを読む",
    bridge_cli_name: "コマンドライン",
    bridge_cli_desc:
      "ウインドウなしで同じサーバを実行します。サーバ上でも SSH 経由でも使えます。",
    bridge_cli_windows_link: "Windows",
    bridge_cli_macos_link: "macOS",
    bridge_cli_linux_link: "Linux (x86-64)",
    bridge_cli_linux_arm64_link: "Linux (ARM64)",
    bridge_macos_name: "macOS",
    bridge_macos_desc:
      "Apple シリコンと Intel の Mac に対応したユニバーサル DMG をダウンロードします。",
    bridge_macos_cta: "macOS 版をダウンロード",
    bridge_coming_soon: "近日公開",
    bridge_info_link: "詳しく見る",
    bridge_popover_description:
      "お使いのコンピュータで動作する軽量なアプリです。メールをローカルで復号し、標準のIMAPとSMTPで利用できるようにするため、どのメールクライアントからでも接続できます。",
    bridge_installations: "接続済みインストール",
    bridge_installations_description:
      "各エントリはアカウントにペアリングされたBridgeアプリです。失効させると、そのインストールを使用するすべてのメールクライアントが切断されます。",
    bridge_installations_empty: "Bridgeのインストールが接続されていません。",
    bridge_revoke_title: "インストールを失効させますか？",
    bridge_revoke_message:
      "{{ name }}とそれを使用するすべてのメールクライアントが切断されます。Bridgeを再ペアリングすることで再接続できます。",
    bridge_revoke_all_message:
      "すべてのBridgeインストールとそれを使用するメールクライアントが切断されます。",
    bridge_active_now: "現在アクティブ",
    bridge_support_title: "お困りですか？",
    bridge_support_description:
      "メールクライアントでのAster Bridge設定についてサポートを受けてください。",
    bridge_support_help: "ヘルプセンター",
    bridge_support_discord: "Discordコミュニティ",
    bridge_support_x: "Xでフォロー",
    bridge_support_github: "GitHub",
    bridge_support_reddit: "Reddit",
    desktop_bridge_title: "デスクトップメールクライアント",
    desktop_bridge_upgrade_cta: "Starにアップグレード",
    desktop_bridge_upgrade_description:
      "Aster BridgeでApple Mail、Thunderbird、またはOutlookをAsterに接続できます。Starプラン以上でご利用いただけます。",
    desktop_bridge_upgrade_title: "お好みのメールクライアントを使用",
    dev_active_count: "{{count}}件アクティブ",
    dev_checking: "確認中...",
    dev_databases_count_one: "{{count}}個のデータベース",
    dev_databases_count_other: "{{count}} 件のデータベース",
    dev_days_ago: "{{count}}日前",
    dev_encryption_label: "暗号化",
    dev_hours_ago: "{{count}}時間前",
    dev_key_exchange_label: "鍵交換",
    dev_keys_count: "{{count}}個の鍵",
    dev_less_than_one_hour: "1時間未満",
    dev_loaded_ago: "{{time}}前に読み込み",
    dev_minutes_ago: "{{count}}分前",
    dev_none: "なし",
    dev_none_registered: "登録なし",
    dev_password_kdf_label: "パスワードKDF",
    dev_seconds_ago: "{{count}}秒前",
    dev_signatures_label: "署名",
    dev_unavailable: "利用不可",
    dev_unknown: "不明",
    dev_unregistered: "未登録",
    dev_unsupported: "非対応",
    disconnect_button: "切断",
    disconnect_confirm:
      "このアカウントを切断しますか？このアカウントから同期済みのメールは、削除を選択しない限り受信トレイに残ります。",
    disconnect_delete_messages_label: "インポートしたメッセージも削除する",
    disconnect_delete_messages_label_count:
      "インポートした{{ count }}件のメールも削除する",
    disconnect_success: "アカウントを切断しました",
    disconnect_deleted_success:
      "アカウントを切断し、{{ count }}件のメールを削除しました",
    disconnect_title: "アカウントを切断",
    discount_first_month: "最初の1ヶ月",
    discount_first_year: "最初の1年",
    dkim_rotated:
      "DKIMキーをローテーションしました。以下の新しいDNSレコードをレジストラに追加してください。",
    dkim_rotated_warning_body:
      "ローテーションによりセレクターが変わるため、以下のホスト名は古いDKIMレコードと異なります。このホストに新しいTXTレコードを作成してください。古いレコードは編集しないでください。確認が成功するまで古いレコードを残してから、その後削除できます。",
    dkim_rotated_warning_title: "新しいDNSレコードとして追加してください",
    domain_pending_hint:
      "DNSレコードを設定してドメインを確認するには、「セットアップを続行」をクリックしてください。",
    domain_placeholder: "example.com",
    downgrade_scheduled:
      "現在の請求期間終了時にダウングレードが予定されています",
    email_aliases_suffix: "メールエイリアス",
    email_label: "メール：",
    encrypted_storage_suffix: "暗号化ストレージ",
    error_tip_dkim:
      "署名レコードは長いため、値全体を途中で切らずに貼り付けてください。",
    error_tip_dmarc:
      "一部のDNSプロバイダーはドメインを自動追加します。_dmarc.yourdomain.comではなく、ホストとして_dmarcのみを使用してください。",
    error_tip_mx:
      "MXレコードには優先度10が必要で、上記のメールサーバーを指定する必要があります。",
    error_tip_spf:
      "すでにSPFレコードがある場合は、上記のものと統合してください。SPFレコードが2つあると、互いに打ち消し合います。",
    error_tip_txt:
      "TXTレコードには上記の正確な値が必要です。DNS変更が反映されるまで数分かかることがあります。",
    external_accounts_tab: "外部アカウント",
    f_auto_forward: "自動転送・不在時返信",
    f_e2ee: "エンドツーエンド暗号化",
    f_folder_lock: "フォルダロック",
    f_tracker_protection_long: "トラッカーとリモート画像のブロック",
    f_zero_knowledge: "ゼロアクセスアーキテクチャ",
    failed_create_import_job:
      "インポートを開始できませんでした。もう一度お試しください。既存のメールは安全です。",
    failed_to_load_allowlist:
      "許可リストを読み込めませんでした。もう一度お試しください。",
    failed_to_load_blocklist:
      "ブロックリストを読み込めませんでした。もう一度お試しください。",
    feature_tracker_protection: "トラッカー保護",
    ghost_alias_active: "アクティブ",
    ghost_alias_expire_now: "期限切れにする",
    ghost_alias_expire_confirm_title:
      "このゴーストエイリアスを失効させますか？",
    ghost_alias_expire_confirm_message_named:
      "{{address}} は期限切れになると復元できません。猶予期間は{{date}}までです。",
    delete_aliases_confirmation_count:
      "{{count}} 件のエイリアスを削除しますか？この操作は元に戻せません。",
    delete_alias_confirmation_named:
      "{{address}} を削除しますか？この操作は元に戻せません。",
    delete_address_confirmation_named:
      "{{address}} を削除しますか？この操作は元に戻せません。",
    alias_directory_delete_title: "ディレクトリを削除",
    alias_directory_delete_message:
      "ディレクトリ {{address}} を削除しますか？このパターンの新しいアドレス宛のメールは届かなくなります。このディレクトリですでに作成されたエイリアスは引き続き使えます。",
    ghost_alias_expire_confirm_message:
      "このエイリアスは期限切れになると復元できません。猶予期間は{{date}}までです。",
    ghost_alias_max_extension_toast:
      "このゴーストエイリアスは最大有効期間の90日に達しているため、これ以上延長できません。",
    ghost_alias_expired_grace: "期限切れ（猶予期間中）",
    ghost_alias_expires_in: "{{ days }}日後に期限切れ",
    ghost_alias_extend: "延長",
    ghost_alias_grace_until: "{{ date }}まで猶予期間",
    ghost_aliases_description:
      "ゴーストモードで作成した使い捨てエイリアスです。本当のアドレスは非表示のままです。",
    ghost_aliases_empty:
      "ゴーストエイリアスはまだありません。作成時にゴーストモードを使用してください。",
    ghost_aliases_compose_cta: "ゴーストモードで作成",
    ghost_aliases_this_month: "今月{{ count }}件",
    ghost_aliases_usage_tip:
      "使用済みのゴーストエイリアス {{current}} / {{max}}",
    ghost_aliases_title: "ゴーストエイリアス",
    images_section_title: "画像",
    import_delete_confirm_description:
      "このジョブでインポートしたすべてのメールを削除します。後で再度インポートでき、その際にスキップされるメールはありません。この操作は元に戻せません。",
    import_delete_confirm_title: "インポートしたメールを削除",
    import_folder_prep_status:
      "フォルダーを準備しています... ({{done}}/{{total}})",
    import_source_csv: "CSV",
    import_source_eml: "EML",
    import_source_gmail: "Gmail",
    import_source_mbox: "MBOX",
    import_source_outlook: "Outlook",
    import_source_pst: "PST",
    import_stage_cancel: "キャンセル",
    import_stage_importing_emails: "メールをインポート中...",
    import_stage_setting_up_folders: "フォルダを設定中...",
    import_status_cancelled: "キャンセル済み",
    import_status_completed: "完了",
    import_status_failed: "失敗",
    import_status_pending: "保留中",
    import_status_processing: "処理中",
    instructions_for_provider: "{{ provider }}の手順",
    invoice_status_disputed: "異議申し立て中",
    invoice_status_draft: "下書き",
    invoice_status_failed: "失敗",
    invoice_status_open: "未払い",
    invoice_status_paid: "支払済み",
    invoice_status_pending: "処理中",
    invoice_status_refunded: "返金済み",
    invoice_status_reversed: "取り消し済み",
    invoice_status_uncollectible: "回収不能",
    invoice_status_void: "無効",
    invoice_status_voided: "無効",
    key_name_placeholder: "例：YubiKey 5、MacBook Touch ID",
    key_source_autocrypt: "Autocrypt",
    key_source_cached: "キャッシュ済み",
    key_source_dane: "DANE",
    key_source_keyserver: "公開キーサーバー",
    key_source_unknown: "不明",
    key_source_aster: "Aster Mail",
    key_source_wkd: "Web Key Directory",
    last_used: "最終使用",
    mail_rules_suffix: "メールルール",
    n_minutes: "{{ count }}分",
    n_skipped: "{{ count }}件スキップ",
    name_your_key: "セキュリティキーに名前を付けてください",
    navigation_panel: "ナビゲーションパネル",
    need_help_link: "お困りですか？",
    never_used: "未使用",
    newest_first: "新しい順",
    no_security_keys: "登録済みのセキュリティキーはありません",
    security_keys_desktop_note:
      "セキュリティキーは app.astermail.org の Aster ウェブ版で追加できます。ここでは既存のキーの確認と削除ができます。",
    passkeys_desktop_note:
      "パスキーは app.astermail.org の Aster ウェブ版で追加できます。ここでは既存のパスキーの確認と削除ができます。",
    passkeys_open_in_browser: "ブラウザで開く",
    app_lock_pin: "PINロック",
    app_lock_pin_description:
      "このブラウザで Aster Mail を表示する前に PIN を求めます。このデバイスを使うほかの人からメールを隠しますが、ここに保存されたデータは暗号化しません。",
    app_lock_choose_digits: "PIN桁数を選択",
    app_lock_digits_4: "4桁",
    app_lock_digits_6: "6桁",
    app_lock_digits_8: "8桁",
    app_lock_set_pin: "PINを設定",
    app_lock_confirm_pin: "PINを確認",
    app_lock_pin_mismatch: "PINが一致しません。再試行してください。",
    app_lock_enabled_toast: "アプリロックを有効化しました",
    app_lock_disabled_toast: "アプリロックを無効化しました",
    app_lock_change_pin: "PINを変更",
    app_lock_enter_to_disable: "ロックを解除するPINを入力してください",
    app_lock_enter_to_change: "続行するには現在のPINを入力してください",
    app_lock_wrong_pin: "PINが正しくありません",
    app_lock_locked_out_for:
      "試行回数が多すぎます。{{s}}秒後にもう一度お試しください。",
    vanguard_title: "Aster Vanguard",
    vanguard_description:
      "ジャーナリスト、活動家、リスクの高いアカウントのための高度な保護機能です。",
    vanguard_info:
      "Aster Vanguard は、ジャーナリスト、活動家、弁護士など、リスクの高い方のための追加の保護機能です。PINアプロックとロックダウンモードが含まれます。",
    vanguard_active: "Vanguard 有効",
    vanguard_learn_more: "詳細を見る",
    vanguard_enable: "Vanguardを有効にする",
    vanguard_disable: "Vanguardを無効にする",
    vanguard_requires_nova: "Novaプラン以上が必要",
    vanguard_upgrade_cta: "Novaにアップグレード",
    vanguard_what_you_get: "利用できる機能:",
    vanguard_feature_app_lock: "PINアプリロック",
    vanguard_feature_app_lock_desc: "離席時にPINでアプリをロック",
    vanguard_feature_enhanced_monitoring: "強化されたセキュリティ監視",
    vanguard_feature_enhanced_monitoring_desc: "アカウントへの追加保護",
    vanguard_confirm_disable_title: "Aster Vanguardを無効にしますか？",
    vanguard_confirm_disable_desc:
      "PINアプロックが削除され、その他の Vanguard の保護機能もオフになります。Vanguard はいつでも再びオンにできます。",
    vanguard_enabled_toast: "Aster Vanguardが有効になりました",
    vanguard_disabled_toast: "Aster Vanguardが無効になりました",
    lockdown_title: "ロックダウンモード",
    lockdown_description:
      "外部コンテンツをブロックし、通知のプレビューを非表示にし、リアルタイム同期を一時停止して、リンクを開かないようにします。リンクのコピーは引き続きできます。",
    lockdown_active: "ロックダウンモード有効",
    lockdown_enable: "ロックダウンモードをオンにする",
    lockdown_disable: "ロックダウンモードをオフにする",
    lockdown_enabled_toast: "ロックダウンモードをオンにしました",
    lockdown_disabled_toast: "ロックダウンモードをオフにしました",
    lockdown_confirm_disable_title: "ロックダウンモードをオフにしますか。",
    lockdown_confirm_disable_desc:
      "外部コンテンツ、リンク、通知のプレビューが再び使えるようになります。ロックダウンモードはいつでも再びオンにできます。",
    lockdown_notification_generic: "新着メッセージ",
    lockdown_content_blocked_note: "ロックダウンモード有効",
    lockdown_link_warning_title: "外部リンクを開こうとしています",
    lockdown_link_warning_body: "次の相手にあなたの IP アドレスが伝わります:",
    lockdown_info:
      "ロックダウンモードでは、読んでいるメールが他のサーバーに接続しないようにします。外部の画像、フォント、スタイルは読み込まれず、通知にメッセージの内容は表示されず、リアルタイム同期は一時停止します。リンクは開きませんが、コピーはできます。",
    lockdown_badge: "ロックダウン",
    lockdown_must_disable_first:
      "Vanguard をオフにするには、先にロックダウンモードをオフにしてください。",
    oauth_folders_error:
      "フォルダーの設定を完了できませんでした。もう一度お試しください。",
    oauth_folders_partial:
      "{{count}}件のフォルダの設定が完了しませんでした。残りは使用できます。",
    oauth_folders_ready: "フォルダを同期しました",
    oauth_reason_account_creation_failed:
      "リンクしたアカウントの設定を完了できませんでした。もう一度お試しください。",
    oauth_reason_email_not_found:
      "プロバイダからメールアドレスを取得できませんでした。もう一度お試しください。それでも失敗する場合は、手動の IMAP 設定をご利用ください。",
    oauth_reason_session_expired:
      "サインインのセッションが期限切れになりました。もう一度お試しください。",
    oauth_reason_wrong_account:
      "この接続は別の Aster Mail アカウントから開始されました。そのアカウントでサインインして、もう一度お試しください。",
    oauth_reason_encryption_error:
      "接続を保護できませんでした。もう一度お試しください。問題が続く場合は、hello@astermail.org までご連絡ください。",
    oauth_reason_expired_state:
      "接続リンクの有効期限が切れました。最初からやり直して、もう一度接続してください。",
    oauth_reason_internal_error:
      "サーバーで問題が発生しました。しばらくしてからもう一度お試しください。",
    oauth_reason_invalid_provider:
      "このプロバイダーは認識されません。リストからサポートされているプロバイダーを選択してください。",
    oauth_reason_invalid_state:
      "接続セッションが無効になりました。最初からやり直して、もう一度接続してください。",
    oauth_reason_missing_code:
      "プロバイダ側でサインインが完了しませんでした。もう一度お試しください。",
    oauth_reason_missing_state:
      "接続リクエストを確認できませんでした。最初からやり直して、もう一度お試しください。",
    oauth_reason_provider_denied:
      "相手のプロバイダーが接続を受け付けませんでした。もう一度接続するか、そのプロバイダーでアカウントを確認してください。",
    oauth_reason_provider_not_configured:
      "このプロバイダーはAsterにまだ設定されていません。サポートが必要な場合は、hello@astermail.org までご連絡ください。",
    oauth_reason_token_exchange_failed:
      "接続を完了できませんでした。もう一度お試しください。ほかのアカウントは変更されていません。",
    oauth_reason_unknown: "問題が発生しました。もう一度お試しください。",
    oauth_setting_up_folders: "フォルダを設定中...",
    oldest_first: "古い順",
    or_pay_with_card: "またはカードで支払う",
    finish_plan_setup_title: "{{plan}} プランの設定を完了",
    finish_plan_setup_message:
      "お支払いの前にチェックアウトを閉じました。完了するまで、アカウントは無料プランのままです。",
    finish_plan_setup_action: "設定を完了",
    yearly_switch_title: "年額プランに切り替えて年間 {{amount}} 節約できます",
    yearly_switch_body:
      "現在は月額 {{monthly}} をお支払いです。年額プランなら月あたり {{yearly_monthly}} になり、次回の請求はお支払い済みの期間分が調整されます。",
    yearly_switch_action: "年額プランに切り替える",
    win_back_offer_title: "{{discount}} をご用意しています",
    win_back_offer_expires_today: "ご利用は本日までです。",
    win_back_offer_expires_tomorrow: "明日で終了します。",
    win_back_offer_expires_in: "あと {{days}} 日で終了します。",
    win_back_offer_auto_applied:
      "割引はすでにアカウントに適用済みなので、チェックアウト時に自動で反映されます。コード {{code}}。",
    win_back_offer_action: "プランを選ぶ",
    payment_processing_delayed:
      "お支払いを処理中です。有効化には少し時間がかかることがあります。",
    pdf: "PDF",
    per_two_years: "/2年",
    plan_f_alias_avatars: "カスタムエイリアスとドメインのアバター",
    plan_f_mail_rules: "{{value}}件のメールフィルターとルール",
    plan_f_signed_in_accounts: "サインイン済みアカウント",
    plan_f_tracker_protection: "トラッカー保護",
    promo_forever: "サブスクリプションの期間中ずっと適用",
    promo_once_reverts:
      "{{period}}のみ適用され、その後{{price}}{{interval}}に戻ります",
    promo_then_reverts: "{{months}}ヶ月後に{{price}}{{interval}}に戻ります",
    provider_cf_add_mx:
      "「レコードを追加」をクリックし、MXを選択して優先度と以下の値を入力してください",
    provider_cf_add_record:
      "「レコードを追加」をクリックし、TXTを選択して以下の値を貼り付けてください",
    provider_cf_add_txt_record:
      "「レコードを追加」をクリックし、TXTを選択して以下の値を貼り付けてください",
    provider_cf_login: "Cloudflareダッシュボードにサインイン",
    provider_cf_save: "「保存」をクリック",
    provider_cf_select_domain: "ドメインを選択し、DNS > レコードに移動",
    provider_gd_add_mx:
      "「追加」をクリックし、MXを選択して優先度と以下の値を入力してください",
    provider_gd_add_record:
      "「追加」をクリックし、TXTを選択して以下の値を入力してください",
    provider_gd_add_txt:
      "「追加」をクリックし、TXTを選択して以下の値を入力してください",
    provider_gd_login: "GoDaddyアカウントにサインイン",
    provider_gd_manage_dns: "マイプロダクト > ドメイン > DNS > 管理に移動",
    provider_gd_save: "「保存」をクリック",
    provider_nc_add_mx:
      "「新しいレコードを追加」をクリックし、MXを選択して優先度と以下の値を入力してください",
    provider_nc_add_record:
      "「新しいレコードを追加」をクリックし、TXTを選択して以下の値を入力してください",
    provider_nc_add_txt:
      "「新しいレコードを追加」をクリックし、TXTを選択して以下の値を入力してください",
    provider_nc_advanced_dns: "ドメインリスト > ドメイン > Advanced DNSに移動",
    provider_nc_login: "Namecheapアカウントにサインイン",
    provider_nc_save: "「すべての変更を保存」をクリック",
    reading_and_conversations: "閲覧と会話",
    record_not_detected:
      "このDNSレコードはまだ見つかりません。変更が反映されるまで数分かかることがあるため、しばらくしてからもう一度確認してください。",
    academic_discount_title: "学生・ジャーナリスト割引",
    academic_discount_description:
      "認証済みの学生・ジャーナリストは個人プランが30%オフ。",
    academic_intro:
      "学術メールアドレスを認証すると、Star・Nova・Supernovaプランに使える30%割引コードを受け取れます。",
    academic_email_placeholder: "you@university.edu",
    academic_send_verification: "認証メールを送信",
    academic_sending: "送信中...",
    academic_verification_sent:
      "認証メールを送信しました。学術メールの受信箱を確認してください。",
    academic_pending_title: "認証待ち",
    academic_pending_description:
      "学術メール宛に認証リンクを送信しました。リンクは24時間で失効します。",
    academic_resend: "メールを再送",
    academic_resend_cooldown: "{{ seconds }}秒後に再送可能",
    academic_code_ready_title: "割引コード",
    academic_use_at_checkout:
      "コードは決済時に自動適用されます。手動での入力も可能です。",
    academic_terms: "個人プランが12か月間30%オフ。90日以内にご利用ください。",
    academic_verified_toast:
      "学術メールを認証しました。割引コードの準備ができました。",
    academic_failed_toast:
      "メールアドレスを認証できませんでした。リンクの有効期限が切れている可能性があります。新しいリンクをリクエストしてください。",
    academic_invalid_email:
      "学術機関のメールアドレス（.edu や .ac.uk で終わるアドレスなど）を使用してください。大学が別のドメインを使用している場合は、サポートにお問い合わせください。",
    academic_email_in_use: "この学術メールは既に割引に使用されています。",
    academic_request_failed:
      "認証メールを送信できませんでした。もう一度お試しください。",
    academic_copy_failed: "コードをコピーできませんでした。",
    academic_captcha_required: "キャプチャ認証を完了してください。",
    academic_captcha_unavailable:
      "Aster Mail は現在リクエストを確認できません。しばらくしてからもう一度お試しいただくか、Web から割引をリクエストしてください。",
    academic_too_many_attempts:
      "確認リクエストの送信回数が多すぎます。しばらくしてからもう一度お試しください。",
    academic_no_pending_request:
      "確認リクエストは保留中ではなくなりました。学術機関のメールアドレスをもう一度入力してください。",
    academic_journalist_hint:
      "ジャーナリストの方は、記者証を添えてサポートまでご連絡ください。",
    refer_a_friend: "友達を紹介",
    referral_email_body:
      "こんにちは。\n\nしばらく Aster Mail を使っていますが、とても気に入っています。メールはあなただけが持つ鍵で暗号化して保存されるので、運営者もメールボックスを読めません。\n\n試してみたい場合は、こちらが私の招待リンクです。\n\n{{ referral_link }}\n\nあなたが使い始めると二人ともストレージが {{ amount }} 増えるので、あなたにもメリットがあります。\n\nそれでは",
    referral_email_subject: "Aster Mail を使ってみませんか",
    referral_how_it_works: "仕組み",
    referral_loading_contacts: "連絡先を読み込み中...",
    referral_no_contacts:
      "連絡先が見つかりません。先に連絡先を追加してください。",
    referral_rewards: "報酬",
    referral_step_earn:
      "お二人ともストレージが {{ amount }} 追加されます（最大 {{ max }}）。",
    referral_step_share: "招待リンクを友だちや家族、同僚に共有します。",
    referral_step_signup:
      "相手があなたのリンクでアカウントを作成し、使い始めます。",
    registered: "登録済み",
    remote_image_loading: "リモート画像の読み込み",
    remote_image_loading_description:
      "メール内のリモート画像を読み込むタイミングを設定します",
    remote_images_always: "常に読み込む",
    remote_images_ask: "読み込む前に確認",
    remote_images_never: "読み込まない",
    image_cache_label: "読み込んだ画像をこのデバイスに保存",
    image_cache_description:
      "読み込んだ画像をこのデバイスに暗号化して保存するため、メッセージを再度開いても送信者には何も送信されません。",
    image_prefetch_label: "メールの受信時に画像を読み込む",
    image_prefetch_description:
      "新しいメールがこのデバイスに届くとすぐに Aster 経由で画像を取得するため、送信者はメールを開いたタイミングを知ることができません。",
    image_prefetch_unavailable:
      "リモート画像を自動で読み込み、画像の保存がオンのときに利用できます。",
    image_cache_clear_label: "保存した画像",
    image_cache_clear_description:
      "このデバイスに保存したすべての画像を削除します。",
    image_cache_clear_button: "消去",
    image_cache_cleared: "保存した画像を消去しました",
    remove_key: "キーを削除",
    rotate_dkim_description:
      "新しいDKIM署名キーを生成します。レジストラに公開する必要がある新しいホスト名のDNSレコードが作成されます。",
    rotate_dkim_key: "DKIMキーをローテーション",
    rotate_label: "ローテーション",
    rotate_dkim_description_managed:
      "新しいDKIM署名キーを生成します。DNSレコードはAster Mailが自動で更新します。",
    rotate_dkim_confirm_title: "DKIMキーをローテーションしますか？",
    rotate_dkim_confirm_managed:
      "Aster Mailが{{domain}}の新しいDKIMキーを作成し、DNSレコードを自動的に更新します。変更は必要ありません。",
    rotate_dkim_confirm_manual:
      "Aster Mailが{{domain}}の新しいDKIMキーを作成し、すぐにそのキーでメールに署名します。DNSプロバイダで新しいTXTレコードを追加してください。公開されるまで、送信したメールのDKIMチェックが失敗する場合があります。",
    dkim_rotated_auto_published:
      "DKIMキーをローテーションしました。Aster MailがDNSレコードを更新しました。",
    security_key_registered: "セキュリティキーを登録しました",
    security_key_removed: "セキュリティキーを削除しました",
    security_keys: "セキュリティキー",
    security_keys_description:
      "サインインにハードウェアセキュリティキーまたはパスキーを使用します",
    select_color: "色{{name}}を選択",
    send_referral_to_contacts: "すべての連絡先にメールを送る",
    show_signature_separator: "署名セパレーター",
    show_signature_separator_description:
      "送信メールの署名の上に「--」区切り線を追加します。",
    show_aster_branding: "Aster Mailのウォーターマーク",
    show_aster_branding_description:
      "送信メールの下部に「Aster Mailで保護」を表示します。",
    show_aster_branding_free_note:
      "ウォーターマークを削除するには有料プランにアップグレードしてください。",
    sidebar_width: "サイドバーの幅",
    sidebar_width_description: "ナビゲーションサイドバーの幅を調整します。",
    smtp_host_placeholder: "smtp.example.com",
    spam_filter_enabled: "スパムフィルタリングをオンにする",
    spam_filter_enabled_description:
      "スパムを自動的に検出してスパムフォルダに振り分けます。手動で管理する場合はオフにしてください。",
    spam_settings_load_failed:
      "迷惑メール設定を読み込めなかったため、ここの値はアカウントの設定と異なる場合があります。",
    dev_mode_needs_unlock:
      "開発者モードを変更するにはボールトのロックを解除してください。",
    translate_languages_keep_one: "翻訳用の言語を 1 つ以上残してください。",
    spam_sensitivity_description:
      "スパムフィルターが疑わしいメールをどの程度積極的にキャッチするかを設定します。",
    status_active: "アクティブ",
    status_dns_pending: "DNS保留中",
    status_suspended: "停止中",
    status_verifying: "確認中",
    stop_sync_description:
      "同期を停止しますか？インポート済みのメールはメールボックスに残ります。",
    stop_sync_title: "同期を停止しますか？",
    storage_format_ipfs_hint:
      "プライベートIPFSは、暗号化されたファイルをコンテンツのハッシュに基づいてAster自身のサーバーに保存します。公開IPFSネットワークには接続されておらず、ファイルを復号できるのはあなたの鍵だけです。",
    subscription_activated: "サブスクリプションが有効になりました。",
    switch_billing_loss: "月払いに切り替えると年間{{amount}}余分にかかります。",
    sync_15_min: "15分",
    sync_1_hour: "1時間",
    sync_2_hours: "2時間",
    sync_30_min: "30分",
    sync_5_min: "5分",
    sync_6_hours: "6時間",
    sync_progress_count:
      "{{ total }}件中{{ processed }}件のメールをインポートしました",
    sync_progress_preparing: "インポートを準備中...",
    sync_checking_new: "新着メールを確認中…",
    sync_result_imported: "{{ count }}件の新着メールをインポートしました",
    sync_result_up_to_date: "最新の状態です。新着メールはありません。",
    sync_stopped: "同期を停止しました",
    purging_progress:
      "インポートしたメールを削除中… {{ total }}件中{{ current }}件",
    purging_simple: "インポートしたメールを削除中…",
    time_format_12h: "12時間制（午後1:30）",
    time_format_24h: "24時間制（13:30）",
    tracking_protection_enabled: "トラッキング保護を有効にする",
    tracking_protection_enabled_description:
      "メールに埋め込まれたトラッキング要素をブロックしてプライバシーを守ります",
    tracking_protection_title: "トラッキング保護",
    trusted_2fa_description:
      "信頼済みとしてマークしたデバイスは30日間2FAのプロンプトをスキップします。パスワードを変更するとすべての信頼済みデバイスが即座に無効になります。",
    trusted_2fa_empty: "信頼済みデバイスはありません。",
    trusted_2fa_expires: "{{when}}に期限切れ",
    trusted_2fa_last_used: "最終使用：{{when}}",
    trusted_2fa_revoke: "取り消す",
    trusted_2fa_revoke_all: "すべての信頼済みデバイスを取り消す",
    trusted_2fa_revoke_confirm:
      "この端末では次回のサインイン時に確認コードが必要になります。",
    trusted_2fa_revoke_all_confirm:
      "すべての信頼済み端末で次回のサインイン時に確認コードが必要になります。",
    trusted_2fa_revoked_all_toast: "すべての信頼済みデバイスを取り消しました",
    trusted_2fa_revoked_toast: "信頼済みデバイスを取り消しました",
    trusted_2fa_title: "信頼済み2FAデバイス",
    trusted_devices: "信頼済みデバイス",
    trusted_devices_created: "ペアリング済み",
    trusted_devices_description:
      "アカウントとペアリング済みのデスクトップおよびモバイルアプリです。デバイスを取り消すとサインアウトしてローカルの保管庫キーが削除されます。",
    trusted_devices_empty: "ペアリング済みデバイスはまだありません。",
    trusted_devices_last_seen: "最終確認",
    trusted_devices_never: "なし",
    trusted_devices_revoke: "取り消す",
    trusted_devices_revoke_all: "すべて取り消す",
    trusted_devices_revoke_all_confirm: "すべてのデバイスを取り消しますか？",
    trusted_devices_revoked_all_toast: "すべてのデバイスを取り消しました",
    trusted_devices_revoke_confirm: "{{ name }}を取り消しますか？",
    two_factor_auth_disabled: "二要素認証を無効にしました",
    upgrade: "アップグレード",
    upgrade_buy_storage: "ストレージを購入",
    upgrade_generic_resource: "プランの上限",
    upgrade_inline_card_description:
      "空きを作るには、プランをアップグレードするか、一部の項目を削除してください。",
    upgrade_inline_card_title: "プランの上限に達しました",
    upgrade_modal_description_generic:
      "現在のプランの上限に達しました。アップグレードすると上限が増えます。",
    upgrade_modal_description_specific:
      "{{plan}}プランの{{resource}}の上限に達しました。アップグレードすると上限が増えます。",
    upgrade_headroom_title: "{{resource}}をさらに追加",
    upgrade_headroom_subtitle:
      "{{plan}}で{{resource}}を{{max}}件中{{current}}件使用しています。アップグレードすると上限が増えます。",
    upgrade_modal_title: "プランの上限に達しました",
    plan_picker_limit_subtitle: "{{plan}} の {{resource}} の上限に達しました。",
    plan_picker_generic_subtitle: "プランの上限に達しました。",
    plan_picker_storage_subtitle:
      "空き容量を確保するかアップグレードするまで、新着メールは一時停止されます。",
    plan_picker_family_link: "ファミリープランを見る",
    plan_picker_individual_link: "個人プランを見る",
    plan_required_for_aliases:
      "メールエイリアスを増やすには{{plan}}プランが必要です",
    plan_required_for_domains:
      "カスタムドメインを増やすには{{plan}}プランが必要です",
    plan_required_for_templates:
      "メールテンプレートを増やすには{{plan}}プランが必要です",
    plan_required_for_signatures: "署名を増やすには{{plan}}プランが必要です",
    plan_required_for_filters:
      "カスタムフィルタを増やすには{{plan}}プランが必要です",
    plan_required_for_categories: "カスタムカテゴリに{{plan}}プランが必要です",
    plan_required_for_linked_accounts:
      "サインインできるアカウントを増やすには{{plan}}プランが必要です",
    plan_required_for_synced_accounts:
      "同期アカウントを増やすには{{plan}}プランが必要です",
    plan_required_for_send_only_accounts:
      "送信専用アカウントを増やすには{{plan}}プランが必要です",
    plan_required_for_folders: "フォルダを増やすには{{plan}}プランが必要です",
    plan_required_for_storage: "ストレージを増やすには{{plan}}プランが必要です",
    plan_required_for_advanced_aliases:
      "エイリアスの詳細設定に{{plan}}プランが必要です",
    plan_required_for_alias_photos:
      "エイリアスの写真に{{plan}}プランが必要です",
    plan_required_for_alias_rules:
      "エイリアスのルールに{{plan}}プランが必要です",
    plan_required_for_external_relay: "外部リレーに{{plan}}プランが必要です",
    plan_required_for_auto_delete:
      "迷惑メールとゴミ箱の自動削除に{{plan}}プランが必要です",
    plan_required_for_auto_forwarding: "自動転送に{{plan}}プランが必要です",
    plan_required_for_catch_all:
      "キャッチオールアドレスに{{plan}}プランが必要です",
    plan_required_for_priority_support:
      "優先サポートに{{plan}}プランが必要です",
    plan_required_for_quiet_hours: "おやすみ時間に{{plan}}プランが必要です",
    plan_required_for_remove_branding:
      "Aster のブランド表示の削除に{{plan}}プランが必要です",
    plan_required_for_vacation_reply:
      "休暇中の自動返信に{{plan}}プランが必要です",
    plan_required_for_directories:
      "エイリアスディレクトリに{{plan}}プランが必要です",
    plan_required_for_contact_merge:
      "重複した連絡先の統合に{{plan}}プランが必要です",
    plan_required_for_key_rotation:
      "カスタム鍵ローテーションに{{plan}}プランが必要です",
    plan_required_for_encrypted_export:
      "暗号化エクスポートに{{plan}}プランが必要です",
    plan_required_for_mta_sts: "MTA-STS ホスティングに{{plan}}プランが必要です",
    plan_required_for_locked_folders:
      "パスワード保護フォルダに{{plan}}プランが必要です",
    plan_required_for_dedicated_support:
      "専任サポートに{{plan}}プランが必要です",
    plan_required_for_early_access: "早期アクセスに{{plan}}プランが必要です",
    plan_required_for_receipt_tracking:
      "領収書と配送の追跡に{{plan}}プランが必要です",
    plan_required_for_primary_renames:
      "メインアドレスの変更に{{plan}}プランが必要です",
    plan_required_for_display_address:
      "表示アドレスを選ぶには {{plan}} プランが必要です",
    plan_required_for_sender_pinning: "差出人の固定に{{plan}}プランが必要です",
    plan_required_for_reverse_contacts:
      "リバース連絡先を増やすには{{plan}}プランが必要です",
    upgrade_perk_aliases: "より多くのエイリアスとカスタムドメイン",
    upgrade_perk_domains: "高度なフィルター、署名、テンプレート",
    upgrade_perk_features: "不在時返信、予約送信など",
    upgrade_perk_storage: "数年分のメールのためのストレージ追加",
    upgrade_view_plans: "プランを見る",
    usage_filters: "カスタムフィルター",
    usage_custom_categories: "カスタムカテゴリ",
    username_placeholder: "user@example.com",
    vacation_n_replies_sent: "{{count}} 件の返信を送信しました",
    vacation_one_reply_sent: "1件返信済み",
    vacation_reply_count_one: "{{count}}件返信済み",
    vacation_reply_count_other: "{{count}} 件の返信を送信しました",
    vacation_reply_last: "最終：{{date}}",
    vacation_reply_tab_label: "不在時返信",
    verify_all_records: "すべてのレコードを確認",
    view_dns_records: "DNSレコードを表示",
    export: "エクスポート",
    export_title: "メールをエクスポート",
    export_description:
      "メールボックスを標準MBOXファイルまたは個別の.EMLメッセージのフォルダとしてダウンロードします。",
    export_start_button: "エクスポートを開始",
    export_step_reauth_title: "パスワードを確認",
    export_reauth_prompt:
      "データをエクスポートするには、アカウントのパスワードを入力してください。",
    export_reauth_submit: "承認",
    export_reauth_failed:
      "パスワードが正しくありません。もう一度お試しください。",
    export_step_verify_title: "本人確認",
    export_verify_description:
      "エクスポートを準備するには、アカウントのパスワードを確認してください。",
    export_verify_submit: "確認",
    export_security_section_title: "確認が必要です",
    export_security_password_row_title: "アカウントのパスワードと2FA",
    export_security_password_row_body:
      "エクスポートのたびにパスワードを確認し、2FAが有効な場合は認証コードも確認します。",
    export_security_vault_row_title: "このデバイスでのパスワード確認",
    export_security_vault_row_body:
      "Aster Mail は、エクスポート用にメールを復号する前に、このデバイス上でパスワードを確認します。",
    export_security_vault_row_help:
      "この確認はこのデバイス上でのみ行われます。サインインに使うパスワードと同じもので、このデバイスの暗号化キーのロック解除にも使われます。",
    export_security_required_badge: "必須",
    export_security_password_required_tip:
      "この手順は省略できません。エクスポートのたびにパスワードの入力が必要です。2 要素認証が有効な場合は認証コードも必要です。",
    export_security_vault_required_tip:
      "この確認は省略できません。このデバイスでパスワードが一致するまで、エクスポートはロックされたままです。",
    domain_empty_address_prefix: "you",
    plan_features_see_other_plans: "他のプランの機能を見る",
    export_warning_title: "続行する前に",
    export_warning_body:
      "エクスポートされたファイルにはメッセージが暗号化されていない形式で含まれます。クラウド同期（OneDrive、iCloud、Dropbox）を含め、このコンピューター上のファイルを読み取るものはすべてそれを読める可能性があります。同期されていない場所に保存してください。",
    export_warning_confirm: "理解しました、続行します",
    export_step_scope_title: "エクスポート対象",
    export_scope_mail_title: "メール",
    export_scope_mail_body:
      "すべてのメッセージと添付ファイルを標準のmboxまたは.eml形式でエクスポートします。",
    export_scope_mail_help:
      "MBOXはすべてのメッセージを1つのファイルにまとめます。.EMLはメッセージごとに別々のファイルとして保存します。どちらの形式もほとんどのデスクトップメールクライアントで使用できます。",
    export_scope_contacts_title: "連絡先",
    export_scope_contacts_body:
      "アドレス帳をvCard 4.0（Apple、Google、Thunderbirdなどにインポート可能）と完全なJSONでエクスポートします。",
    export_scope_contacts_help:
      "vCard 4.0はほとんどのアプリが直接インポートできる汎用の連絡先形式です。追加のJSONファイルにはvCardが保存できない項目が保持されます。",
    export_scope_settings_title: "設定とルール",
    export_scope_settings_body:
      "エイリアス、署名、テンプレート、メールルール、ブロック済みと許可済みの送信者、フォルダ、その他のアカウントデータをエクスポートします。",
    export_scope_preset_all: "アカウント全体",
    export_scope_preset_custom: "カスタム選択",
    export_scope_folders_label: "フォルダ",
    export_scope_labels_label: "ラベル",
    export_scope_date_range: "日付範囲",
    export_scope_date_from: "開始日",
    export_scope_date_to: "終了日",
    export_scope_empty_warning: "現在の選択に一致するメッセージがありません。",
    export_step_format_title: "形式を選択",
    export_format_mbox_name: "MBOX（単一ファイル）",
    export_format_mbox_hint:
      "Thunderbird、mutt、Apple Mail、その他のデスクトップクライアントで開けるメールボックスファイルです。",
    export_format_eml_name: "個別の.EMLファイル",
    export_format_eml_hint:
      "選択したフォルダに1メッセージにつき1つの.emlファイルを作成します。各ファイルは添付ファイルを含む標準のRFC 5322メッセージです。",
    export_step_destination_title: "保存先を選択",
    export_destination_pick_file: "ファイルの保存場所を選択",
    export_destination_pick_folder: "フォルダを選択",
    export_destination_fallback_notice:
      "お使いのブラウザはディスクへの直接保存に対応していないため、完了時にエクスポートが単一ファイルとしてダウンロードされます。",
    export_destination_chosen: "保存先：{{ location }}",
    export_step_progress_title: "エクスポート中",
    export_progress_messages: "{{ total }}件中{{ processed }}件のメッセージ",
    export_progress_current_folder: "現在のフォルダ：{{ folder }}",
    export_progress_bytes_written: "{{ bytes }}書き込み済み",
    export_progress_working: "エクスポートを作成しています。",
    export_progress_eta: "残り約{{ duration }}",
    export_cancel: "エクスポートをキャンセル",
    export_cancelled_partial_saved:
      "エクスポートをキャンセルしました。部分的なファイルは{{ location }}に保存されています。",
    export_step_complete_title: "エクスポート完了",
    export_step_incomplete_title: "エクスポートが完了しませんでした",
    export_incomplete_summary:
      "エクスポートが停止するまでに {{ total }} 件中 {{ count }} 件のメッセージをエクスポートしました。",
    export_progress_messages_unknown_total:
      "{{ processed }}件のメッセージをエクスポート済み",
    export_complete_summary_unknown_total:
      "{{ count }}件のメッセージをエクスポートしました。",
    export_incomplete_summary_unknown_total:
      "エクスポートが停止するまでに{{ count }}件のメッセージをエクスポートしました。",
    export_incomplete_partial_saved:
      "ファイルには、ここまでにエクスポートしたメッセージが含まれています。",
    export_complete_data_only: "エクスポートの準備ができました。",
    export_complete_summary:
      "{{ total }}件中{{ count }}件のメッセージをエクスポートしました。",
    export_complete_errors:
      "{{ count }}件のメッセージをエクスポートできませんでした。",
    export_complete_bytes: "合計サイズ：{{ bytes }}",
    export_complete_location: "保存先：{{ location }}",
    export_complete_skipped_undecryptable:
      "{{ count }} 件のメッセージを復号できなかったため、このアーカイブには含まれていません。",
    export_complete_skipped_attachments:
      "{{ count }} 件の添付ファイルを復号できなかったため、このアーカイブには含まれていません。",
    export_complete_changed_attachments:
      "{{ count }} 件の添付ファイルがメッセージと一緒に送信されたファイルと一致しませんが、このアーカイブには含まれています。",
    export_complete_errors_in_mbox_hint:
      "エラーログがメールボックスファイルの末尾に追記されています。",
    export_error_write_partial:
      "エクスポートが途中で停止しました。ファイルには、ここまでにエクスポートしたメッセージが含まれています。",
    export_error_write_fatal:
      "選択した保存先に書き込めなかったため、エクスポートを停止しました。",
    export_error_no_vault:
      "暗号化保管庫がロックされています。エクスポートするには再度サインインしてください。",
    export_error_no_messages_match: "選択に一致するメッセージがありません。",
    export_rate_limited_paused:
      "サーバー制限を遵守するために一時停止しています。",
    search_placeholder: "設定を検索...",
    theme_sync_across_devices: "デバイス間でテーマを同期",
    theme_sync_across_devices_description:
      "オフにすると、この端末だけ別のテーマを使えます。",
    hide_scrollbars: "スクロールバーを非表示",
    hide_scrollbars_description:
      "すべてのデバイスでスクロールバーを非表示にします。リストやメッセージは引き続きスクロールできます。",
    product_updates: "製品のお知らせ",
    product_updates_description:
      "Aster が注目の機能を公開したときにお知らせが届きます",
    product_updates_info:
      "セキュリティとポリシーのお知らせは、この設定がオフでも常に届きます。Aster はこれらのメールを開いたかクリックしたかを記録しません。",
    product_updates_turned_off:
      "製品のお知らせはオフです。ここでオンに戻せます。",
    product_updates_save_failed:
      "製品のお知らせの設定を保存できませんでした。もう一度お試しください。",
    special_offers: "特別オファー",
    special_offers_description:
      "割引されたプランのオファーをアプリ内でときどき表示します。オフにすると、オファーは表示されず、オファーの結果にも含まれません。",
    special_offers_save_failed:
      "特別オファーの設定を保存できませんでした。もう一度お試しください。",
    criterion_passkey: "パスキー登録済み",
    criterion_recovery_codes: "リカバリーコードを保存済み",
    criterion_read_receipts_off: "開封確認オフ",
    send_read_receipts_label: "開封確認を送信",
    send_read_receipts_description:
      "送信者に、メッセージを開いた時点を知らせます。",
    alias_captcha_required:
      "エイリアスを作成するには CAPTCHA を完了してください。",
    attach_public_key_title: "すべてのメールに公開鍵を添付",
    attach_public_key_description: "送信元アドレスの鍵がある場合に、PGP公開鍵を.ascファイルとして追加します。送信予約したメールには含まれません。",
    obscure_subject_title: "暗号化メールの件名を隠す",
    obscure_subject_description:
      "メールが暗号化されているとき、表示される件名を三点に置き換え、本当の件名は暗号化部分に含めます",
    info_obscure_subject_title: "暗号化メールの件名を隠す",
    info_obscure_subject_description:
      "件名は通常、暗号化されずに送られるため、メールを取り扱う相手は誰でも読めます。この設定をオンにすると、暗号化メールは件名の代わりに三点を付けて送信され、本当の件名は暗号化部分で保護されます。保護ヘッダーに対応したメールソフトを使う受信者には本当の件名が表示されます。それ以外の人は一覧では三点だけを見て、件名は本文の先頭で確認します。この点を受け入れられる場合のみオンにしてください。",
    browse_folder: "フォルダを選択",
    money_back_guarantee: "30 日間の返金保証",
    plan_every_plan_includes:
      "すべてのプランにエンドツーエンド暗号化、ゼロアクセスストレージ、オープンソースのアプリが含まれます。",
    cancel_anytime: "いつでも解約できます",
    billed_annually: "年額請求",
    save_annually_hint: "年額プランなら 20% お得",
    billing_checkout_cancelled:
      "購入手続きをキャンセルしました。請求は発生していません。設定からいつでもやり直せます。",
    upgrade_resume_title: "アップグレードの完了",
    upgrade_resume_description:
      "お支払いが完了する前にチェックアウトを終了しました。続きから再開できます。",
    referral_your_discount: "あなたの割引",
    referral_discount_active: "有効",
    referral_discount_redeemed: "利用済み",
    referral_discount_expired: "期限切れ",
    referral_discount_auto_apply:
      "購入手続きで自動的に適用されます。入力は不要です。",
    referral_discount_expires: "{{ date }} に期限切れ",
    invite_storage_line: "お二人ともストレージが {{ amount }} 増えます",
    invite_storage_note:
      "このリンクから無料アカウントを作成してください。あなたが使い始めると、両方のアカウントにストレージが追加されます。",
    invite_discount_note:
      "さらに、有料プランに変更する場合は {{ percent }}% 割引になります。",
    invite_cta_create_account_storage: "無料アカウントを作成",
    invite_friends: "友だちを招待",
    invite_sidebar_earned: "{{ amount }} 獲得",
    referral_storage_headline:
      "友だちが参加するたびにストレージが {{ amount }} 増えます",
    referral_storage_subhead:
      "友だちにも {{ amount }} が付きます。相手がアカウントを使い始めると追加され、最大 {{ max }} までです。",
    referral_storage_earned_badge: "{{ amount }} 獲得",
    referral_active_referrals: "有効",
    referral_share_button: "招待を共有",
    referral_show_qr: "QR コードを表示",
    referral_hide_qr: "QR コードを非表示",
    referral_qr_hint:
      "スマートフォンのカメラをこのコードに向けると招待が開きます。",
    referral_qr_alt: "Aster Mail の招待リンクの QR コード",
    referral_share_title: "Aster Mail で一緒に使いませんか",
    referral_share_message:
      "エンドツーエンドで暗号化されたメールのために Aster Mail を使っています。私のリンクから参加すると、二人ともストレージが {{ amount }} 増えます。",
    referral_shared: "招待を共有しました",
    referral_message_copied: "招待メッセージをコピーしました",
    referral_bonus_gauge_label: "獲得したストレージ",
    referral_bonus_max: "上限: {{ value }}",
    referral_status_active: "有効",
    referral_email_all_contacts_hint:
      "アドレス帳のすべての連絡先にメッセージを 1 通送ります。",
    referral_claim_title: "招待を受けましたか",
    referral_claim_description:
      "招待に記載されたコードを入力すると、お二人ともストレージが {{ amount }} 増えます。追加できるのは {{ date }} までです。",
    referral_claim_placeholder: "招待コード",
    referral_claim_button: "コードを追加",
    referral_claim_success:
      "招待を追加しました。Aster Mail を数日使うとストレージが追加されます。",
    referral_claim_invalid: "その招待コードは無効です。",
    referral_commission_headline: "友達の支払いごとに {{ percent }}% を獲得",
    referral_commission_subhead:
      "リンクを共有しましょう。友達が有料プランに登録すると、登録が続く限り、その支払いの一部があなたに入ります。",
    referral_step_earn_commission:
      "友達が有料プランに登録すると、その支払いごとに {{ percent }}% を獲得できます。",
    referral_share_message_plain:
      "エンドツーエンド暗号化メールの Aster Mail を使っています。私のリンクから参加してください。",
    referral_email_body_plain:
      "こんにちは。\n\nしばらく Aster Mail を使っていますが、とても気に入っています。メールはあなただけが持つ鍵で暗号化して保存されるので、運営者もメールボックスを読めません。\n\n試してみたい場合は、こちらが私の招待リンクです。\n\n{{ referral_link }}\n\nそれでは",
    referral_claim_window_closed:
      "このアカウントに招待コードを追加できる期間は終了しました。",
    referral_claim_already: "このアカウントにはすでに招待が登録されています。",
    referral_claim_self: "自分の招待コードは使えません。",
    domain_purchase_not_released:
      "ドメインの購入はまだ利用できません。今後のアップデートで対応します。",
    domain_step_ownership_title: "このドメインの所有者であることを証明する",
    domain_step_mx_title: "独自ドメインでメールを受信する",
    domain_step_spf_title: "Aster があなたの代わりにメールを送れるようにする",
    domain_step_dkim_title: "送信メールに署名する",
    domain_step_dmarc_title: "他人によるなりすましを防ぐ",
    domain_step_tlsrpt_title: "暗号化エラーのレポートを受け取る",
    domain_health_ok_title: "{{domain}} は正常に動作しています",
    domain_connect_field_type: "タイプ",
    domain_connect_host_blank: "空欄のままにするか @ を入力",
    domain_connect_at_hint:
      "@ は {{domain}} そのものを表します。DNS ホストが @ を受け付けない場合は、この欄を空欄にしてください。",
    domain_connect_status_found: "検出済み",
    domain_connect_record_found: "レコードが見つかりました",
    domain_connect_moving_next: "次のステップに進みます",
    domain_connect_not_found_title: "まだ見つかりません",
    domain_connect_not_found_body:
      "DNS の変更が反映されるまで数分かかることがあります。しばらくしてからもう一度確認してください。",
    domain_connect_progress: "{{verified}} of {{total}} records verified.",
    domain_connect_using_domain: "Aster は {{domain}} を使用します",
    domain_connect_howto_signin:
      "ドメインの DNS を管理しているサービスにサインインします。通常はドメインを購入した会社です。",
    domain_connect_howto_open: "DNS 設定を開き、新しいレコードを追加します。",
    domain_connect_howto_fill:
      "レコードの種類に {{type}} を選び、上のホスト名と値を対応する欄にコピーします。",
    domain_connect_howto_fill_mx:
      "レコードの種類に MX を選び、上のホスト名、優先度、メールサーバーを対応する欄にコピーします。",
    domain_connect_howto_save:
      "レコードを保存し、「今すぐ確認」をクリックします。",
    domain_connect_ownership_description:
      "この TXT レコードを追加すると、Aster はドメインがあなたのものであることを確認できます。このレコードが見つかると、ほかのレコードも確認されます。",
    domain_connect_status_missing: "まだ見つかりません",
    domain_connect_status_checking: "確認中",
    domain_connect_status_waiting: "未確認",
    domain_connect_how_to: "追加方法",
    domain_connect_intro:
      "お持ちのドメインをメールアドレスに使用できます。次にいくつかの DNS レコードを追加すると、Aster が確認します。",
    domain_connect_no_domain: "ドメインをお持ちでない場合",
    domain_connect_buy_link: "Aster で購入",
    domain_connect_title: "{{domain}} を接続",
    domain_connect_done_title: "{{domain}} が接続されました",
    domain_connect_done_body:
      "ドメインの準備ができました。このドメインを使うアドレスを作成できます。",
    domain_connect_saved_note: "必須レコードはすべて設定されています。",
    domain_connect_finish_later: "後で完了する",
    domain_connect_check_now: "今すぐ確認",
    domain_health_ok_body:
      "このドメインでメールを送受信できます。メールは署名されているため受信トレイに届きます。",
    domain_health_warning_title:
      "メールは使えますが、迷惑メールに振り分けられる可能性があります",
    domain_health_warning_body:
      "このドメインでメールを受信できています。送信メールも信頼されるよう、下の項目を完了してください。",
    domain_health_critical_title: "メールを受信できていません",
    domain_health_critical_body:
      "このドメイン宛てのメールが Aster に届いていません。下の項目を修正すると、数分で配信が再開します。",
    domain_health_unknown_title: "DNS を読み取れませんでした",
    domain_health_unknown_body:
      "通常はレコードが最近変更され、まだ反映されていないためです。Aster が引き続き確認します。",
    domain_health_recheck: "今すぐ確認",
    domain_health_checking: "確認中",
    domain_health_last_checked: "最終確認: {{when}}",
    domain_health_auto_checking: "数秒ごとに自動で再確認します",
    domain_check_mx_label: "メールの受信",
    domain_check_spf_label: "送信の許可",
    domain_check_dkim_label: "メールの署名",
    domain_check_dmarc_label: "なりすまし対策",
    domain_check_mx_pass:
      "このドメイン宛てのメールは Aster の受信トレイに届きます。",
    domain_check_spf_pass:
      "Aster があなたの代わりに送るメールを他社も受け入れます。",
    domain_check_dkim_pass:
      "送信メールは署名されているため、偽造とは扱われません。",
    domain_check_dmarc_pass:
      "他の人があなたのドメインを装ってメールを送ることはできません。",
    domain_check_unknown:
      "このレコードはまだ読み取れていません。確認を続けています。",
    domain_check_generic_failure:
      "このレコードはまだ正しく設定されていません。下のレコードを追加すると解決します。",
    domain_reason_mx_missing:
      "まだ誰もあなたにメールを送れません。ドメインにメールの経路がないため、メッセージは送信者に返送されます。",
    domain_reason_mx_points_elsewhere:
      "メールは Aster ではなく以前のプロバイダに届いています。古い MX レコードを削除すると、この受信トレイに届きます。",
    domain_reason_mx_shared:
      "この MX レコードの優先度が Aster と同じかそれより高いため、一部のメールが Aster ではなく {{detail}} に届く可能性があります。すべてのメールがこの受信トレイに届くように、このレコードを削除してください。",
    domain_reason_spf_missing:
      "Aster があなたの代わりに送信できることを他社に伝える設定がないため、送信メールが拒否されたり迷惑メール扱いになったりします。",
    domain_reason_spf_missing_include:
      "ドメインには SPF レコードがありますが、Aster が含まれていません。Aster を追加しないと送信メールが拒否される場合があります。",
    domain_reason_spf_duplicate_records:
      "SPF レコードが複数あります。プロバイダはすべて無視するため、1 つのレコードにまとめてください。",
    domain_reason_dkim_missing_or_stale:
      "送信メールが署名されていないため、偽造のように見えます。署名レコードを追加すると信頼されます。",
    domain_hint_dkim_truncated:
      "DKIM レコードが途中で切れています。DNS ホストが値を 255 文字に制限している場合に起こります。値全体を貼り付けるか、短いキーを使用してください。",
    domain_hint_dkim_quoted:
      "DKIM レコードに引用符が含まれています。引用符を削除し、値を 1 行で貼り付けてください。",
    domain_hint_dkim_other_key:
      "DKIM レコードに別のキーが入っています。値をここに表示されているものに置き換えてください。",
    domain_reason_dmarc_missing:
      "誰でもあなたのドメインを装ってメールを送れます。上の 2 つが動作したら、このレコードを追加してください。",
    domain_fix_show_record: "追加するレコードを表示",
    domain_fix_hide_record: "レコードを隠す",
    domain_provider_detected: "DNS は {{provider}} が管理しています",
    domain_provider_open: "{{provider}} を開く",
    crypto_rate_notice:
      "通貨を選ぶと為替レートを固定し、送金すべき正確な金額を表示します。レートはすべてのネットワークで 60 分間有効です。ご自身で送金するまで、料金は一切かかりません。",
    crypto_exchange_warning:
      "ご自身が管理するウォレットからお支払いください。取引所やスワップサービスから送金すると、支払いはご自身のものではないアドレスから届くため、決済事業者が注文と照合できません。決済ページに表示された時間内にお支払いを完了してください。",
    crypto_energy_toggle: "これらのネットワークのエネルギー消費",
    crypto_energy_btc:
      "ビットコイン: 1件あたり推定700〜1,400 kWh。出典: Cambridge Bitcoin Electricity Consumption Index、2026年。",
    crypto_energy_eth:
      "イーサリアム: 1件あたり推定0.01〜0.05 kWh。Base などイーサリアム上で決済するネットワークはさらに少なくなります。出典: Ethereum Foundation（CCRI を引用）、2026年。",
    crypto_energy_l2:
      "Base のように取引をまとめて Ethereum 上で一括決済するネットワークは、Ethereum メインネットの取引よりも大幅に消費が少なくなります。単一の数値を示せる一次情報源がないため、数値は公表していません。",
    crypto_energy_xmr:
      "Monero: プルーフ・オブ・ワークを採用し、汎用プロセッサでマイニングされます。裏付けできる最新の数値が見つからないため、公表していません。",
    crypto_energy_caveat:
      "これらは第三者による推定値で、当社の測定値ではありません。1件あたりの数値には異論もあります。当社はいずれの支払い方法についても環境に関する主張を行いません。",
    crypto_native_rate_label: "為替レート",
    crypto_native_last_checked_label: "最終確認",
    crypto_native_rate_value: "適用レート: 1 {{coin}} = {{rate}}",
    crypto_native_commit_notice:
      "コインを選ぶとレートが固定されます。その後、ご自分のウォレットから送金してください。",
    feature_1000_emails: "メール 1,000 通",
    fam_kids_tab: "子ども",
    fam_kids_title: "子ども用に予約したアドレス",
    fam_kids_subtitle:
      "お子さま用のアドレスを今すぐ確保し、あとでお子さま自身のパスワードで設定を完了できます。",
    fam_kids_seats_used: "ファミリー枠 {{max}} 件中 {{used}} 件を使用中",
    fam_kids_reserve_btn: "アドレスを予約",
    fam_kids_seats_full:
      "ファミリーグループが満員です。別のアドレスを予約するには枠を空けてください。",
    fam_kids_empty: "予約済みのアドレスはまだありません。",
    fam_kids_username_label: "アドレス",
    fam_kids_username_ph: "お子さまのユーザー名",
    fam_kids_info_title: "予約済みの子ども用アドレス",
    fam_kids_info_desc:
      "アドレスはお子さま用に確保され、他の人は登録できません。あとでお子さままたはご自身が非公開のパスワードで設定を完了すると、本物のゼロアクセスアカウントが作成され、ファミリーに自動的に参加します。",
    fam_kids_nickname_label: "ニックネーム (任意)",
    fam_kids_nickname_ph: "例: たろう",
    fam_kids_storage_label: "このアドレスのストレージ",
    fam_kids_checking: "利用できるか確認中...",
    fam_kids_available: "利用できます",
    fam_kids_taken: "すでに使われています",
    fam_kids_reserved_taken: "すでに予約済みです",
    fam_kids_invalid: "有効なユーザー名ではありません",
    fam_kids_consent_label:
      "私はこの子どもの親または法定後見人であり、アカウント作成に同意します。",
    fam_kids_consent_required: "続けるには保護者の同意を確認してください。",
    fam_kids_link_hint:
      "リンクを持つ人は誰でもこのアドレスを設定できます。お子さまだけに共有し、漏れた場合は再生成してください。",
    fam_kids_create: "予約",
    fam_kids_creating: "予約しています...",
    fam_kids_cancel: "キャンセル",
    fam_kids_created: "アドレスを予約しました · リンクをコピーしました",
    fam_kids_address_reserved: "アドレスを予約しました",
    fam_kids_create_failed:
      "そのアドレスを予約できませんでした。もう一度お試しください。",
    fam_kids_copy_link: "設定リンクをコピー",
    fam_kids_link_copied: "設定リンクをコピーしました",
    fam_kids_regenerate: "リンクを再生成",
    fam_kids_regenerated: "新しいリンクを生成しました",
    fam_kids_setup_now: "今すぐ設定",
    fam_kids_release: "解放",
    fam_kids_released: "予約を解放しました",
    fam_kids_release_confirm:
      "この予約済みアドレスを解放しますか。誰でも登録できる状態に戻ります。",
    fam_kids_status_reserved: "予約済み",
    fam_kids_status_claimed: "有効",
    fam_kids_claimed_active: "アカウントを設定し、ファミリーに参加しました",
    fam_kids_load_failed:
      "予約を読み込めませんでした。もう一度お試しください。",
    fam_kids_claim_setup_for: "{{address}} を設定しています",
    fam_kids_claim_intro:
      "パスワードを設定して、このファミリーアドレスの設定を完了してください。",
    fam_kids_claim_invalid_title: "このリンクは無効になりました",
    fam_kids_claim_invalid_body:
      "このリンクは期限切れか、使用済みか、取り消されています。ファミリーの管理者に新しいリンクを依頼してください。",
    fam_kids_claim_signed_in_title: "別のアカウントにサインインしています",
    fam_kids_claim_signed_in_body:
      "このリンクは新しい子ども用アカウントを設定します。プライベートウィンドウで開くか、リンクをコピーしてお子さまの端末で使ってください。",
    fam_kids_release_modal_title: "このアドレスを解放しますか。",
    fam_kids_release_modal_body:
      "{{address}} は誰でも登録できる状態に戻ります。この操作は取り消せません。",
    fam_kids_release_btn: "解放",
    fam_org_event_address_reserved: "アドレスを予約",
    fam_org_event_reservation_released: "予約を解放",
    fam_org_event_shared_mailbox_created: "共有メールボックスを作成",
    fam_org_event_shared_mailbox_deleted: "共有メールボックスを削除",
    fam_org_event_shared_mailbox_grant_added:
      "共有メールボックスへのアクセスを許可",
    fam_org_event_shared_mailbox_grant_revoked:
      "共有メールボックスへのアクセスを削除",
    fam_org_event_shared_mailbox_rotated:
      "共有メールボックスの鍵をローテーション",
    fam_org_event_consent_request_created: "同意を依頼",
    fam_org_event_consent_declined: "同意を辞退",
    fam_org_event_consent_all_accepted: "同意が完了",
    fam_org_activity_address_reserved:
      "{{actor}} が子ども用のアドレスを予約しました",
    fam_org_activity_reservation_released:
      "{{actor}} が予約済みアドレスを解放しました",
    fam_org_activity_shared_mailbox_created:
      "{{actor}} が共有メールボックスを作成しました",
    fam_org_activity_shared_mailbox_deleted:
      "{{actor}} が共有メールボックスを削除しました",
    fam_org_activity_shared_mailbox_grant_added:
      "{{actor}} が共有メールボックスへのアクセスを許可しました",
    fam_org_activity_shared_mailbox_grant_revoked:
      "{{actor}} が共有メールボックスへのアクセスを削除しました",
    fam_org_activity_shared_mailbox_rotated:
      "{{actor}} が共有メールボックスの鍵をローテーションしました",
    fam_org_activity_group_member_added:
      "{{actor}} が {{target}} をグループに追加しました",
    fam_org_activity_group_member_added_generic:
      "{{actor}} がメンバーをグループに追加しました",
    fam_org_activity_group_member_removed:
      "{{actor}} が {{target}} をグループから削除しました",
    fam_org_activity_group_member_removed_generic:
      "{{actor}} がメンバーをグループから削除しました",
    fam_org_activity_consent_request_created: "{{actor}} が同意を依頼しました",
    fam_org_activity_consent_declined: "{{actor}} が同意の依頼を辞退しました",
    fam_org_activity_consent_all_accepted: "全員が同意の依頼を承認しました",
    color_theme_pink: "ピンク",
    color_theme_emerald: "エメラルド",
    color_theme_black: "ブラック",
    sign_out_everywhere_success_other:
      "他の {{count}} 件のセッションからサインアウトしました",
    deleted_emails_count_other: "{{count}} 件のメールを削除しました",
    external_account_count_other: "{{count}} 件の外部アカウント",
    email_count_other: "{{count}} 件のメール",
    allowed_senders_count_other: "{{count}} 件の許可済み送信者",
    blocked_senders_count_other: "{{count}} 件のブロック済み送信者",
    plan_domains_count_other: "{{count}} 件のドメイン",
    forwarding_rules_count_other: "{{count}} 件の転送ルール",
    export_complete_errors_other:
      "{{count}} 件のメッセージをエクスポートできませんでした。",
    export_complete_skipped_undecryptable_other:
      "{{count}} 件のメッセージを復号できなかったため、このアーカイブには含まれていません。",
    export_complete_skipped_attachments_other:
      "{{count}} 件の添付ファイルを復号できなかったため、このアーカイブには含まれていません。",
    export_complete_changed_attachments_other:
      "{{count}} 件の添付ファイルがメッセージと一緒に送信されたファイルと一致しませんが、このアーカイブには含まれています。",
    fam_consent_body_other:
      "この変更はファミリープラン全体が対象です。Aster が {{count}} 人のメンバーに同意リクエストを送信します。全員が同意した後に変更が適用されます。",
    purge_confirm_message_other:
      "{{email}} からインポートした {{count}} 件のメールを完全に削除します。この操作は取り消せません。",
    alias_export_summary_other: "{{files}} に {{count}} 件のエントリ。",
    app_lock_attempts_remaining_other: "残り {{count}} 回",
    vacation_reply_count: "{{count}} 件の返信を送信しました",
    vacation_n_replies_sent_other: "{{count}} 件の返信を送信しました",
    dev_databases_count: "{{count}} 件のデータベース",
    fam_org_activity_events_other: "{{count}} 件のイベント",
    family_activity_events_other: "{{count}} 件のイベント",
    fam_org_2fa_banner_other:
      "{{count}} 人のメンバーが二要素認証を有効にしていません",
    family_security_warning_2fa_other:
      "{{count}} 人のメンバーが二要素認証を有効にしていません",
    fam_org_sec_session_count_other: "{{count}} 件のアクティブなセッション",
    fam_org_stat_seats_available_other: "{{count}} 席の空き",
    fam_org_members_count_other:
      "{{max}} 席中 {{used}} 席を使用中 · 空き {{count}} 席",
    account_enabled_tooltip: "このアカウントは同期しています。",
    app_password_create_link: "アプリパスワードを作成",
    category_info_newsletters: "登録している更新情報とメーリングリストです。",
    category_info_transactions:
      "ストアやサービスからの注文、支払い、領収書です。",
    category_transactions: "購入",
    gmail_app_password_notice:
      "このプロバイダはアプリパスワードを必要とします。通常のアカウントのパスワードは使えません。",
    gmail_sync_intro:
      "Aster は、アーカイブ済みのメール、送信済みのメール、ラベルを含むすべてのメールをインポートします。接続するには、アプリパスワードを作成して Aster に貼り付けます。",
    gmail_sync_note_unavailable:
      "アプリパスワードが表示されない場合は、2 段階認証を有効にしてからもう一度確認してください。セキュリティ キーのみを使用するアカウント、高度な保護機能プログラムに登録しているアカウント、一部の職場や学校のアカウントでは、アプリパスワードを使用できません。",
    gmail_sync_setup_button: "手順を表示",
    gmail_sync_step_2: "アプリパスワードを作成してコピーします。",
    gmail_sync_title: "アプリパスワードを作成する",
    gmail_wizard_app_password_error_body:
      "通常のアカウントのパスワードはここでは使えません。2 段階認証を有効にし、アプリパスワードを作成して、上に貼り付けてください。",
    gmail_wizard_app_password_error_title:
      "このパスワードは受け付けられませんでした",
    gmail_wizard_step_1_body:
      "アプリパスワードを作成するには、アカウントで 2 段階認証を有効にする必要があります。すでに有効な場合は、次のステップに進みます。",
    gmail_wizard_step_2_body:
      "「アプリ パスワード」ページで Aster などの名前を入力し、「作成」をクリックします。表示される 16 文字のパスワードは一度しか表示されないため、コピーしておきます。",
    gmail_wizard_step_2_title: "アプリパスワードを作成する",
    gmail_wizard_step_3_body:
      "Aster がインポートできるメールは、メールの設定によって決まります。「ラベル」タブで、「すべてのメール」「送信済みメール」と各ラベルの「IMAP で表示」を選択します。「メール転送と POP/IMAP」タブで、フォルダ サイズの制限を「制限しない」に設定し、「変更を保存」をクリックします。",
    gmail_wizard_step_4_body:
      "アプリパスワードを作成したアカウントのアドレスを使用します。",
    gmail_wizard_step_3_labels_action: "ラベルの設定を開く",
    gmail_wizard_step_3_imap_action: "IMAP の設定を開く",
    gmail_wizard_step_5_title: "アプリパスワードを貼り付ける",
    gmail_wizard_step_5_body:
      "アプリパスワードを下に貼り付けます。スペースは含めても含めなくてもかまいません。Aster はパスワードを暗号化して保存し、このメールボックスの同期にのみ使用します。",
    gmail_wizard_import_note:
      "Aster は、アーカイブ済みのメール、送信済みのメール、ラベルを含むすべてのメールをインポートします。メールボックスが大きい場合は数日かかることがありますが、その間も Aster を使用できます。",
    gmail_wizard_title: "メールボックスを接続する",
    last_sync_tooltip: "このアカウントを最後に同期した時刻",
    protocol_desc_imap:
      "新着メールとフォルダを取り込みます。変更は反映されません。",
    protocol_desc_pop3: "受信トレイの新着メールのみを取り込みます。",
    protocol_tooltip_imap:
      "Aster はこのアカウントから新着メールとフォルダを取り込みます。削除などの変更はどちらの方向にも反映されません。",
    protocol_tooltip_jmap:
      "JMAP は対応するプロバイダがまだ少ない、新しい同期プロトコルです。",
    protocol_tooltip_pop3:
      "Aster はこのアカウントの受信トレイから新着メールのみを取り込みます。削除などの変更はどちらの方向にも反映されません。",
    show_side_panel_description:
      "連絡先やそのほかのツールを、メールの横のパネルに表示します。",
    sidebar_layout: "サイドバーのレイアウト",
    sidebar_layout_description:
      "サイドバーのセクションの順序と、表示するセクションを選択します。",
    reset_sidebar_layout: "レイアウトをリセット",
    sidebar_mail_section_description:
      "受信トレイは常にサイドバーに表示されます。",
    sidebar_mail_items: "メールの項目",
    sidebar_mail_items_description:
      "「メール」セクションに表示するメールボックスを選択します。",
    sidebar_show_all_folders: "すべてのフォルダを表示",
    sidebar_show_all_folders_description:
      "サイドバーに最初の5件だけでなく、すべてのフォルダを表示します。",
    sidebar_spam_unread_count: "スパムに未読数を表示",
    sidebar_spam_unread_count_description: "スパム内の未読メッセージ数を表示し、そこに入った本物のメールを見逃さないようにします。",
    sidebar_label_unread_count: "ラベルに未読数を表示",
    sidebar_label_unread_count_description:
      "各ラベルにある未読の会話の数を表示します。",
    sidebar_move_section_up: "{{name}}を上に移動",
    sidebar_move_section_down: "{{name}}を下に移動",
    screener_tab: "スクリーナー",
    screener_title: "スクリーナー",
    screener_description: "初めての人からのメールを、判断するまで保留します。",
    screener_hold: "新しい送信者からのメールを保留",
    screener_hold_description:
      "すでにメールボックスにいる人からのメールは、これまでどおり届きます。",
    screener_scope: "スクリーニングする宛先",
    screener_scope_description:
      "送信者固定を使うエイリアスは対象外です。固定設定がすでに届く相手を決めているためです。",
    screener_scope_all: "すべてのアドレス",
    screener_scope_some: "一部のアドレスのみ",
    screener_scope_pinned:
      "送信者固定がこのエイリアスに届く相手をすでに決めています",
    screener_scope_none:
      "アドレスを1つ以上選ぶか、すべてを対象にしてください。",
    screener_undecided: "判断しなかった場合",
    screener_undecided_description:
      "判断しないままの送信者からのメールをどうするか。",
    screener_undecided_keep: "待ち続ける",
    screener_undecided_30: "30日後に削除",
    screener_undecided_90: "90日後に削除",
    screener_notify: "新しい送信者を通知",
    screener_notify_description:
      "新しい人が待っているときに通知を受け取ります。",
    screener_bypass_title: "確認せずに通す",
    screener_bypass_description:
      "この人たちからのメールはスクリーナーを通りません。",
    screener_bypass_contacts: "連絡先にいる人",
    screener_bypass_contacts_description:
      "この端末で確認します。連絡先が端末の外に出ることはありません。",
    screener_bypass_sent_to: "メールを送ったことがある人",
    screener_bypass_replies: "送信したメールへの返信",
    screener_bypass_allowlist: "許可リストの送信者",
    screener_decisions_title: "あなたの判断",
    screener_decisions_description:
      "許可またはブロックした相手について、判断を変更できます。",
    screener_decisions_search: "送信者を検索...",
    screener_decisions_empty: "まだ誰についても判断していません。",
    screener_decisions_no_match: "検索に一致する送信者はいません。",
    screener_decision_let_in: "許可",
    screener_decision_block: "完全にブロック",
    screener_decision_spam: "スパムに送る",
    screener_decision_label: "{{email}} への判断",
    screener_decisions_more: "さらに表示",
    screener_decisions_failed: "判断を読み込めませんでした。",
    screener_decision_changed: "判断を更新しました",
    screener_footer:
      "許可した送信者も、引き続きスパムフィルターを通ります。ブロックした送信者は「ブロック済み」にも表示されます。",
    screener_settings_failed: "スクリーナーの設定を読み込めませんでした。",
  },
  mail: {
    move_to_to_field: "宛先に移動",
    move_to_cc_field: "Ccに移動",
    move_to_bcc_field: "Bccに移動",
    recipient_options: "{email} のオプション",
    edit_recipient_address: "受信者のアドレスを編集",
    remove_recipient: "{email} を削除",
    resize_reading_pane: "閲覧ウィンドウのサイズを変更",
    image_size_prompt_title: "このメッセージの画像サイズを縮小しますか？",
    image_size_prompt_description:
      "小さい画像はより速く送信でき、他のメールプロバイダのサイズ制限内に収まります。元のサイズではすべての細部が保たれます。",
    image_size_reduce: "画像サイズを縮小",
    image_size_original: "元のサイズを保持",
    link_menu_open: "リンクを開く",
    link_menu_copy: "リンクをコピー",
    image_viewer_title: "画像",
    image_menu_view: "画像を表示",
    image_menu_copy_link: "リンクのアドレスをコピー",
    image_menu_copy: "画像をコピー",
    image_menu_save: "画像を保存",
    image_copied: "画像をクリップボードにコピーしました",
    image_copy_failed: "画像をコピーできませんでした。もう一度お試しください。",
    image_save_failed: "画像を保存できませんでした。もう一度お試しください。",
    alias_view_sent: "送信済みメールを表示",
    alias_direction_label: "メールの方向",
    alias_direction_all: "すべて",
    alias_direction_received: "受信",
    alias_direction_sent: "送信済み",
    alias_sent_indexing: "以前の送信済みメールを現在インデックス中です。",
    bulk_archive_title_one: "1 件のメールをアーカイブしますか。",
    bulk_delete_title_one: "1 件のメールを完全に削除しますか。",
    bulk_spam_title_one: "1 件のメールを迷惑メールとして報告しますか。",
    bulk_trash_title_one: "1 件のメールをゴミ箱に移動しますか。",
    more_folders_count_one: "他 {{count}} 件のフォルダ",
    move_n_conversations_one: "{{count}}件の会話を移動",
    param_removed_from_n_links_one:
      "{{count}} 件のリンクから {{param}} を削除しました",
    sender_rule_confirm: "ルールを作成",
    sender_identity_rotated:
      "この送信者の暗号化 ID は、前回メッセージをやり取りしたときから変更されています。心当たりがない場合は、別の方法で本人に確認してください。",
    sender_identity_downgraded:
      "この送信者のメッセージは耐量子暗号で保護されなくなりました。心当たりがない場合は、別の方法で本人に確認してください。",
    accept_handshake_change: "変更を承認",
    accept_handshake_change_failed:
      "変更を保存できませんでした。もう一度試すには、「変更を承認」を選択してください。",
    recipient_handshake_lowered:
      "{{email}} は以前の暗号化バージョンに切り替わりました。Aster Bridge などのアプリを追加するとこうなります。メッセージは引き続きエンドツーエンドで暗号化され、耐量子保護も維持されます。心当たりがない場合は、別の方法で本人に確認してください。",
    recipient_handshake_unsigned:
      "Aster は {{email}} の鍵のアカウント署名を確認できませんでした。機密性の高い内容を送る前に、別の方法で本人であることを確認してください。",
    recipient_handshake_older_opening:
      "{{email}} からのメッセージは以前の暗号化バージョンを使用していました。Aster Bridge などのアプリから送信するとこうなります。お互いのメッセージは引き続きエンドツーエンドで暗号化され、耐量子保護も維持されます。心当たりがない場合は、別の方法で本人に確認してください。",
    recipient_lane_key_missing:
      "Aster は {{email}} の現在の復旧キーを見つけられないため、この相手へのメッセージには復旧用コピーが含まれません。メッセージはエンドツーエンドで暗号化されたままです。心当たりがない場合は、別の方法で相手に確認してください。",
    recipient_identity_downgraded:
      "{{email}} 宛てのメッセージは耐量子暗号で保護されなくなりました。心当たりがない場合は、別の方法で本人に確認してください。",
    sender_identity_unreadable:
      "このデバイスでこの送信者の保存済み暗号鍵を読み取れないため、このメッセージを検証できません。再び検証できるようにするには、別の方法で相手に鍵を確認してから、「新しい鍵を信頼」を選択してください。",
    repeated_delivery:
      "このメッセージは複数回届きました。2 通目に心当たりがない場合は、別の方法で差出人に確認してください。",
    sender_identity_unverified:
      "このメッセージがこの送信者から送られたことを検証できません。心当たりがない場合は、別の方法で相手に確認してください。",
    sender_identity_mismatch:
      "このメッセージは、この送信者が公開している鍵と一致しない鍵で暗号化されています。別の方法で相手に鍵を確認するまで、このメッセージを信頼しないでください。",
    recipient_identity_changed:
      "{{email}} の暗号鍵が変更されました。心当たりがない場合は、機密情報を送信する前に別の方法で本人に確認してください。",
    message_password_requirements:
      "12 文字以上で、数字、記号、または大文字と小文字の両方を含めてください。",
    recipient_identity_unconfirmed:
      "このデバイスでは {{email}} の暗号化鍵がまだ確認されていません。いつでも確認できます。",
    recipient_identity_untrusted:
      "{{email}} の暗号鍵が変更され、新しい鍵を確認できません。このアドレスに送信するには、別の方法で相手に変更を確認してから、「新しい鍵を信頼」を選択してください。",
    recipient_identity_unverifiable:
      "{{email}} の公開キーは署名の検証に失敗したため、使用できません。後でもう一度お試しください。問題が続く場合は、別の方法で相手に連絡してください。",
    recipient_identity_retired:
      "{{email}} に提示された暗号化キーは置き換え済みの古いキーのため、信頼できません。このアドレスに送信するには、別の方法で現在のキーを確認してください。",
    sender_identity_retired:
      "この送信者の暗号化キーは置き換え済みの古いキーのため、信頼できません。別の方法で現在のキーを確認してください。",
    trust_new_key: "新しい鍵を信頼",
    trust_new_key_failed:
      "暗号化キーが変更されたか確認できなかったため、信頼されませんでした。現在のキーを確認するには、もう一度お試しください。",
    load_all_thread_messages: "すべてのメッセージを読み込む",
    move_to_category: "カテゴリに移動",
    menu_applies_to_selection: "選択した {count} 件に適用",
    menu_applies_to_all: "すべての {count} 件のメッセージに適用",
    moved_to_category: "カテゴリに移動しました",
    drop_to_move_here: "ここにドロップして移動",
    tab_new_count: "新着",
    tab_unread_count: "未読 {{count}} 件",
    category_empty_primary_title: "受信トレイには何もありません",
    category_empty_primary_desc:
      "個人的なメッセージや会話がここに表示されます。",
    category_empty_promotions_title: "セールはありません",
    category_empty_promotions_desc:
      "セールや販促メールは、他のメールと分けてここに表示されます。",
    category_empty_social_title: "ソーシャルの更新はありません",
    category_empty_social_desc:
      "ソーシャルネットワークやコミュニティからのメッセージがここに表示されます。",
    category_empty_updates_title: "通知はありません",
    category_empty_updates_desc: "領収書、確認、請求はここに表示されます。",
    category_empty_forums_title: "ディスカッションはありません",
    category_empty_forums_desc:
      "メーリングリストやディスカッショングループからのメッセージがここに表示されます。",
    category_empty_finance_title: "金融関連のメールはありません",
    category_empty_finance_desc:
      "銀行や金融サービスからの明細書、請求書、通知がここに表示されます。",
    category_empty_travel_title: "旅行関連のメールはありません",
    category_empty_travel_desc: "予約、旅程、確認メールがここに表示されます。",
    category_empty_shopping_title: "ショッピング関連のメールはありません",
    category_empty_shopping_desc:
      "注文確認や配送状況の更新がここに表示されます。",
    category_empty_newsletters_title: "ニュースレターはありません",
    category_empty_newsletters_desc:
      "登録したニュースレターやメーリングリストがここに表示されます。",
    category_empty_transactions_title: "買い物のメールはありません",
    category_empty_transactions_desc:
      "ストアやサービスからの注文、支払い、領収書がここに表示されます。",
    filter_empty_title: "このフィルタに一致するメッセージはありません",
    filter_empty_clear: "フィルタを解除",
    category_empty_custom_desc:
      "このカテゴリのルールに一致するメールがここに表示されます。",
    block_sender_on_alias: "エイリアスで送信者をブロック",
    block_sender_on_alias_success: "{{alias}}で{{sender}}をブロックしました",
    block_sender_on_alias_failed:
      "この送信者をブロックできませんでした。もう一度お試しください。",
    block_sender_on_alias_tooltip:
      "この送信者が{{alias}}に届かないようにブロックします",
    encrypted_message_unavailable:
      "このメッセージを復号できませんでした。送信者が古い鍵を使用した可能性があります。",
    pgp_password_protected_title: "パスワードで保護されたメール",
    pgp_password_protected_description:
      "送信者がこのメールをパスワードで暗号化しています。共有されたパスワードを入力すると閲覧できます。",
    pgp_password_placeholder: "パスワード",
    pgp_password_decrypt: "復号",
    pgp_password_decrypting: "復号しています...",
    pgp_password_incorrect:
      "このパスワードでは復号できませんでした。送信者に確認して、もう一度お試しください。",
    inbox: "受信トレイ",
    sent: "送信済み",
    drafts: "下書き",
    starred: "スター付き",
    archive: "アーカイブ",
    archive_action: "アーカイブ",
    spam: "スパム",
    trash: "ゴミ箱",
    scheduled: "予約済み",
    snoozed: "スヌーズ中",
    all_mail: "すべてのメール",
    compose: "作成",
    primary: "メイン",
    social: "ソーシャル",
    promotions: "プロモーション",
    updates: "アップデート",
    forums: "フォーラム",
    purchases: "購入",
    all: "すべて",
    reply: "返信",
    reply_all: "全員に返信",
    react: "リアクション",
    you_reacted_with: "{{emoji}} でリアクションしました",
    reaction_sent: "リアクションを送信しました",
    reacted_with: "{{name}} が {{emoji}} でリアクションしました",
    forward: "転送",
    to: "宛先",
    cc: "Cc",
    bcc: "Bcc",
    subject: "件名",
    from: "差出人",
    date: "日付",
    attachments: "添付ファイル",
    translation_offer: "このメッセージは{{language}}です。",
    translation_translate: "翻訳",
    translation_translate_to: "{{language}}に翻訳",
    translation_message_language: "メッセージの言語",
    translation_offer_download:
      "このメッセージは{{language}}です。翻訳すると言語パックをダウンロードします。",
    translation_translate_download: "翻訳（{{size}} をダウンロード）",
    translation_in_progress: "お使いの端末で翻訳しています…",
    translation_translated_from: "お使いの端末で{{language}}から翻訳しました。",
    translation_limited_quality: "この言語の翻訳品質は低くなる場合があります。",
    translation_show_original: "原文を表示",
    translation_show_translation: "翻訳を表示",
    translation_showing_original: "元のメッセージを表示しています。",
    translation_unavailable: "このメッセージは翻訳できませんでした。",

    no_subject: "（件名なし）",
    no_messages: "メッセージがありません",
    unread: "未読",
    mark_as_read: "既読にする",
    mark_as_unread: "未読にする",
    find_emails_from: "{{sender}}からのメールを検索",
    move_to: "移動先",
    label: "ラベル",
    send: "送信",
    discard: "破棄",
    save_draft: "下書きを保存",
    back: "戻る",
    archiving: "アーカイブ中...",
    mark_as_spam: "スパムとしてマーク",
    marking_as_spam: "スパムとしてマーク中...",
    move_to_trash: "ゴミ箱に移動",
    moving_to_trash: "ゴミ箱に移動中...",
    delete_permanently: "完全に削除",
    deleting_permanently: "完全に削除中...",
    sending_in: "送信まで",
    press_to_undo: "で取り消し",
    tap_undo_to_cancel: "取り消しボタンをタップしてキャンセル",
    cancel_sending: "メールの送信をキャンセル",
    send_immediately: "メールを即座に送信",
    new_message: "新規メッセージ",
    expand_compose: "作成ウィンドウを展開",
    minimize_compose: "作成ウィンドウを最小化",
    resize_compose: "作成ウィンドウのサイズを変更",
    resize_image: "画像のサイズを変更",
    image_options: "画像のオプション",
    image_size_small: "小",
    image_size_best_fit: "最適",
    image_size_actual: "元のサイズ",
    image_edit_alt_text: "代替テキストを編集",
    image_alt_text_label: "代替テキスト",
    close_compose: "作成ウィンドウを閉じる",
    enter_fullscreen: "全画面表示にする",
    exit_fullscreen: "全画面表示を終了",
    draft: "下書き",
    to_label: "宛先",
    cc_label: "Cc",
    bcc_label: "Bcc",
    encrypted: "暗号化済み",
    snooze: "スヌーズ",
    unsnooze: "スヌーズ解除",
    pin: "ピン留め",
    pin_to_top: "トップにピン留め",
    unpin: "ピン留め解除",
    mute: "ミュート",
    print: "印刷",
    view_source: "ソースを表示",
    show_plain_text: "プレーンテキストで表示",
    show_original: "元の形式で表示",
    share: "共有",
    removing_returns_to_sent: "フォルダから削除すると、送信済みに戻ります。",
    move_to_folder: "フォルダに移動",
    apply_label: "ラベルを適用",
    select: "選択",
    selected: "選択済み",
    mark_all_read: "すべて既読にする",
    empty_trash: "ゴミ箱を空にする",
    empty_spam: "スパムを空にする",
    report_phishing: "フィッシングを報告",
    not_spam: "スパムではない",
    not_spam_reports_domains:
      "このメッセージの送信者とリンクのドメイン、および送信者のアドレスのハッシュが Aster に報告されます。",
    pending_send_failed: "このメッセージを送信できませんでした。",
    pending_send_offline:
      "接続を待っています。オンラインに戻るとこのメッセージが送信されます。",
    offline_saved_copy:
      "オフラインです。これはこのデバイスに保存されているコピーです。",
    send_failed_title: "このメッセージは配信されませんでした。",
    send_failed_help:
      "アドレスを確認してから、メッセージをもう一度送信してください。",
    spam_reasons_title: "このメッセージはスパムに移動されました",
    spam_reason_content_analysis:
      "このメッセージの内容はスパムの可能性があります",
    spam_reason_spf_fail: "送信者がSPF検証に失敗しました",
    spam_reason_dkim_fail: "メッセージがDKIM署名の検証に失敗しました",
    spam_reason_dmarc_fail: "送信者のドメインがDMARC認証に失敗しました",
    spam_reason_missing_headers:
      "メッセージに標準的なメールヘッダーがありません",
    spam_reason_reply_to_mismatch: "返信先アドレスが送信者と一致しません",
    spam_reason_future_dated: "メッセージの日付が未来になっています",
    spam_reason_phishing_url:
      "フィッシングのブロックリストに登録されたリンクが含まれています",
    spam_reason_phishing_domain:
      "フィッシングに関連するドメインへのリンクが含まれています",
    spam_reason_user_spam_learning:
      "この送信者のドメインからのスパムを以前に報告しています",
    spam_reason_global_domain_reputation:
      "送信者のドメインの評価が低くなっています",
    spam_reason_auth_hard_fail: "送信者を認証できませんでした",
    spam_reason_sender_marked_spam: "この送信者をスパムとしてマークしました",
    block_sender: "送信者をブロック",
    block_sender_spam_warning:
      "この送信者からの新しいメールは迷惑メールに振り分けられます。後でブロックリストから解除できます。",
    block_sender_confirm_message:
      "{{email}}をブロックしますか？この送信者からのメールは届かなくなります。",
    unblock_sender: "送信者のブロックを解除",
    unsubscribe: "購読解除",
    copy_code: "コードをコピー",
    copy_code_value: "コード {{code}} をコピー",
    code_card_title: "コード",
    code_card_caption: "Aster がこのコードをお使いのデバイス上で検出しました。",
    copy_subject: "件名をコピー",
    code_copied: "コードをコピーしました",
    subject_copied: "件名をコピーしました",
    edit_draft: "下書きを編集",
    schedule: "予約",
    scheduling: "予約中",
    saved: "保存済み",
    write_message: "メッセージを入力...",
    show_quoted_text: "引用テキストを表示",
    hide_quoted_text: "引用テキストを非表示",
    remove_quoted_text: "引用テキストを削除",
    edit_quoted_text: "引用テキストを編集",
    quoted_text_removed: "引用テキストを削除しました",
    restore_quoted_text: "元に戻す",
    quote_withheld: "元のテキストは暗号化されたメッセージのものであるため、含まれていません。",
    reply_without_quote: "この返信には元のテキストが含まれていません。",
    include_quoted_text: "テキストを含める",
    quote_withheld_with_attachments:
      "元のテキストと添付ファイルは暗号化されたメッセージのものであるため、含まれていません。添付ファイル: {{names}}",
    include_text_and_attachments: "テキストと添付ファイルを含める",
    quote_check_recipients: "元のテキストは暗号化されたメッセージのものです。送信する前に宛先を確認してください。",
    confirm_quote_recipients: "宛先を確定",
    quote_choice_title: "元のテキストを含めますか?",
    quote_choice_body: "このテキストは暗号化されたメッセージのものです。含めると、送信先の全員が読めるようになります。",
    quote_choice_body_with_attachments:
      "このテキストと添付ファイルは暗号化されたメッセージのものです。含めると、送信先の全員が読めるようになります。添付ファイル: {{names}}",
    leave_out_quoted_text: "含めない",
    attach_encrypted_title: "このメッセージを添付しますか?",
    attach_encrypted_body:
      "このメッセージは暗号化された状態で届きました。添付されるコピーは復号されているため、送信先の全員が読むことができます。",
    attach_message_action: "添付",
    show_forwarded: "転送メッセージを表示",
    hide_forwarded: "転送メッセージを非表示",
    delete_this_draft: "この下書きを削除しますか？",
    all_emails: "すべてのメール",
    unread_only: "未読のみ",
    read_only: "既読のみ",
    with_attachments: "添付ファイル付き",
    filter: "フィルター",
    views: "表示",
    quick_actions: "クイックアクション",
    archive_all_read_emails: "すべての既読メールをアーカイブ",
    delete_emails_older_than_30_days: "30日以上前のメールを削除",
    sender_actions: "送信者アクション",
    archive_all_from_sender: "送信者のすべてをアーカイブ...",
    delete_all_from_sender: "送信者のすべてを削除...",
    move_all_from_sender: "送信者のすべてを移動先...",
    smart_actions: "スマートアクション",
    snooze_similar_emails: "類似メールをスヌーズ",
    bulk_unsubscribe: "一括購読解除",
    archive_all_newsletters: "すべてのニュースレターをアーカイブ",
    scanning_for_newsletters: "ニュースレターを検索中...",
    archiving_newsletters: "ニュースレターをアーカイブ中...",
    mark_all_read_confirm_title: "すべて既読にしますか？",
    mark_all_read_confirm_message:
      "受信トレイ内のすべての未読メールが既読としてマークされます。",
    archive_all_read_confirm_title: "既読メールをすべてアーカイブしますか？",
    archive_all_read_confirm_message:
      "受信トレイ内のすべての既読メールがアーカイブされます。直後であれば元に戻せます。",
    delete_old_confirm_title: "30日以上前のメールを削除しますか？",
    delete_old_confirm_message:
      "30日以上前のすべてのメールがゴミ箱に移動されます。直後であれば元に戻せます。",
    delete_all: "すべて削除",
    archive_subtitle: "メールをアーカイブして受信トレイを整理しましょう",
    trash_subtitle: "削除されたメールはここに表示されます",
    compose_email: "メールを作成",
    one_hour_option: "1時間",
    twenty_four_hours_option: "24時間",
    seven_days_option: "7日",
    thirty_days_option: "30日",
    search_messages: "メッセージを検索...",
    search_by_sender: "送信者で検索",
    filter_by_attachments: "添付ファイルでフィルター",
    filter_by_status: "ステータスでフィルター",
    search_by_recipient: "受信者で検索",
    search_in_subject: "件名で検索",
    searching: "検索中...",
    empty_trash_button: "ゴミ箱を空にする",
    empty_spam_button: "スパムを空にする",
    archived_label: "アーカイブ済み",
    write_reply: "返信を入力...",
    trash_messages_confirmation:
      "選択したメッセージはゴミ箱に移動し、そこから復元できます。",
    delete_messages_title: "メッセージを削除",
    delete_messages_confirmation:
      "選択したメッセージを完全に削除します。この操作は元に戻せません。",
    confirm_bulk_action_scope_description_one:
      "{{scope}} 内の 1 件のメールが対象になります。",
    confirm_bulk_action_count_description_one: "1 件のメールが対象になります。",
    remove_from_folder: "フォルダから削除",
    remove_label: "ラベルを削除",
    confirm_bulk_action_title: "一括操作の確認",
    bulk_action_index_not_ready:
      "このタブはまだインデックス作成中です。しばらくしてからもう一度お試しください。",
    bulk_action_index_building:
      "このタブはまだインデックスを作成中です。準備ができ次第操作を開始します。",
    bulk_action_index_capped:
      "このタブには一度に更新できないほど多くのスレッドがあります。スレッドを選択してやり直してください。",
    archive_messages_confirmation: "選択したメッセージをアーカイブしますか？",
    spam_email_sender_message:
      "このメッセージは、この表示にある同じ送信者からの他のメッセージとともに迷惑メールに移動します。この送信者からの新しいメッセージも迷惑メールに振り分けられます。",
    mark_spam_title: "スパムとしてマークしますか？",
    mark_spam_confirmation: "選択したメッセージをスパムとしてマークしますか？",
    archive_email_title: "メールをアーカイブしますか？",
    delete_email_confirmation:
      "このメールを完全に削除します。この操作は元に戻せません。",
    empty_trash_confirmation:
      "ゴミ箱内のすべてのアイテムを完全に削除します。この操作は元に戻せません。",
    empty_tag_subtitle: "このタグのラベルが付いたメールはここに表示されます",
    self_destructs_in: "{{time}}後に自動削除",
    expires_in_time: "あと {{time}} で期限切れ",
    cancel_scheduled_confirmation:
      "この予約送信メールを取り消します。この操作は元に戻せませんが、下書きは保存されます。",
    shipping_label_created: "ラベル作成済み",
    shipping_shipped: "発送済み",
    shipping_in_transit: "輸送中",
    shipping_out_for_delivery: "配達中",
    shipping_delivered: "配達完了",
    shipping_delivery_exception: "配達例外",
    shipping_status_unknown: "ステータス不明",
    bold: "太字",
    italic: "斜体",
    underline: "下線",
    strikethrough: "取り消し線",
    blockquote: "引用",
    horizontal_rule: "水平線",
    bullet_list: "箇条書きリスト",
    numbered_list: "番号付きリスト",
    insert_link: "リンクを挿入",
    insert_image: "画像を挿入",
    attach_file: "ファイルを添付",
    text_alignment: "テキスト配置",
    text_formatting: "テキスト書式",
    align_left: "左揃え",
    align_center: "中央揃え",
    align_right: "右揃え",
    add_file: "ファイルを追加",
    drop_to_attach: "ここにドロップして添付",
    attaching_original_files: "元のファイルを添付しています",
    compose_total_size: "合計サイズ",
    display_text_placeholder: "表示テキスト",
    url_placeholder: "https://example.com",
    schedule_send: "送信を予約",
    insert_template: "テンプレートを挿入",
    insert_signature: "署名を挿入",
    no_signature: "署名なし",
    self_destruct: "自動削除",
    self_destruct_after: "自動削除までの時間",
    self_destruct_tooltip:
      "このメールはタイマーの期限が切れると完全に削除されます",
    search_history: "検索履歴",
    search_error: "検索を完了できませんでした。もう一度お試しください。",
    delete_draft_confirmation: "この下書きと未保存の変更を完全に削除します。",
    plain_text_warning:
      "プレーンテキストに切り替えると、この下書きの書式設定がすべて削除され、元に戻せません。他の下書きには影響ありません。",
    remove_formatting: "書式を削除",
    font_color: "文字色",
    highlight_color: "ハイライト色",
    remove_highlight: "ハイライトを解除",
    write_message_placeholder: "メッセージを入力",
    enter_password_placeholder: "パスワードを入力...",
    folder: "フォルダ",
    empty_inbox_title: "受信トレイは空です",
    empty_inbox_subtitle: "新着メッセージはここに表示されます",
    empty_all_title: "ここにはまだメールがありません",
    empty_all_subtitle:
      "迷惑メールとゴミ箱を除く、アカウント内のすべてのメールがここに表示されます",
    empty_sent_title: "送信済みメッセージはありません",
    empty_sent_subtitle: "送信したメッセージはここに表示されます",
    empty_drafts_title: "下書きはありません",
    empty_drafts_subtitle: "作成中の下書きはここに表示されます",
    empty_starred_title: "スター付きメッセージはありません",
    empty_starred_subtitle: "重要なメールにスターを付けてすぐに見つけましょう",
    empty_archive_title: "アーカイブはありません",
    empty_spam_title: "スパムはありません",
    empty_spam_subtitle:
      "迷惑メールとしてマークされたメールがここに表示されます",
    empty_trash_title: "ゴミ箱は空です",
    empty_folder_title: "このフォルダは空です",
    empty_folder_subtitle: "メールをここに移動して整理しましょう",
    empty_tag_title: "このラベルのメールはありません",
    empty_folder_named_title: "{{name}}は空です",
    empty_tag_named_title: "ラベル「{{name}}」のメールはありません",
    empty_alias_named_title: "{{name}}のメールはありません",
    empty_default_subtitle: "まだ表示するものはありません",
    add_label: "ラベルを追加",
    later_today_snooze: "今日中（4時間後）",
    tomorrow_snooze: "明日（午前9時）",
    this_weekend_snooze: "今週末",
    next_week_snooze: "来週",
    next_month_snooze: "来月",
    pick_date_time: "日時を選択",
    restore: "復元",
    move_to_inbox: "受信トレイに移動",
    report_spam: "スパムを報告",
    clear_selection: "選択を解除",
    archive_email_question: "メールをアーカイブしますか？",
    move_to_trash_question: "ゴミ箱に移動しますか？",
    archive_email_message: "このメールはアーカイブフォルダに移動されます。",
    trash_email_message: "このメールはゴミ箱に移動されます。",
    toggle_filters: "フィルターを切り替え",
    save_search: "この検索を保存",
    clear_search_data: "検索データをクリア",
    cancel_scheduled_email: "予約メールをキャンセル",
    email_content: "メールの内容",
    remove_attachment: "添付ファイルを削除",
    keep_scheduled: "予約を維持",
    cancelling: "キャンセル中...",
    cancel_email: "メールをキャンセル",
    go_to_inbox: "受信トレイへ",
    go_to_sent: "送信済みへ",
    go_to_drafts: "下書きへ",
    go_to_starred: "スター付きへ",
    go_to_archive: "アーカイブへ",
    go_to_trash: "ゴミ箱へ",
    go_to_spam: "スパムへ",
    go_to_scheduled: "予約済みへ",
    go_to_all_mail: "すべてのメールへ",
    view_inbox: "受信トレイを表示",
    view_sent: "送信済みメールを表示",
    view_drafts: "下書きメールを表示",
    view_starred: "スター付きメールを表示",
    view_archived: "アーカイブしたメールを表示",
    view_deleted: "削除したメールを表示",
    view_spam: "スパムメールを表示",
    view_scheduled: "予約メールを表示",
    view_all_mail: "すべてのメールを表示",
    start_new_message: "新しいメッセージを作成開始",
    mark_all_unread_as_read: "すべての未読メールを既読にする",
    move_read_to_archive: "すべての既読メールをアーカイブに移動",
    move_old_to_trash: "古いメールをゴミ箱に移動",
    star_all_unread: "すべての未読メールにスターを付ける",
    add_star_unread: "すべての未読メッセージにスターを追加",
    remove_all_stars: "すべてのスターを削除",
    unstar_all: "すべてのスター付きメールのスターを外す",
    permanently_delete_trash: "ゴミ箱のすべてのアイテムを完全に削除",
    move_spam_to_trash: "すべてのスパムメールをゴミ箱に移動",
    check_new_emails: "新着メールを確認",
    switch_to_light: "ライトモードに切り替え",
    switch_to_dark: "ダークモードに切り替え",
    toggle_theme: "ライトとダークテーマを切り替え",
    open_settings: "設定を開く",
    configure_preferences: "設定をカスタマイズ",
    view_keyboard_shortcuts: "すべてのキーボードショートカットを表示",
    log_out_label: "サインアウト",
    log_out_account: "アカウントからサインアウト",
    category_navigation: "ナビゲーション",
    category_mail: "メール",
    category_view: "表示",
    sort_relevance: "関連度",
    sort_newest: "新しい順",
    sort_oldest: "古い順",
    sort_sender: "送信者名",
    filter_today: "今日",
    filter_yesterday: "昨日",
    filter_this_week: "今週",
    filter_last_week: "先週",
    filter_this_month: "今月",
    filter_last_month: "先月",
    date_group_today: "今日",
    date_group_yesterday: "昨日",
    date_group_this_week: "今週",
    date_group_last_week: "先週",
    date_group_this_month: "今月",
    date_group_last_month: "先月",
    date_group_older: "それ以前",
    sender_group_unknown: "不明な差出人",
    filter_has_attachment: "添付ファイルあり",
    filter_unread: "未読",
    filter_starred: "スター付き",
    filter_attachments: "添付ファイル",
    mark_read_title: "既読にする",
    mark_unread_title: "未読にする",
    star_title: "スターを付ける",
    unstar_title: "スターを外す",
    has_attachments_search: "添付ファイルあり",
    has_pdf_search: "PDFファイルあり",
    unread_emails_search: "未読メール",
    starred_emails_search: "スター付きメール",
    in_sent_folder: "送信済みフォルダ内",
    after_date_search: "日付以降",
    search_exact_match: "完全一致",
    from_today_search: "今日から",
    exclude_sender: "送信者を除外",
    please_enter_name: "名前を入力してください",
    contact: "連絡先",
    emails: "メール",
    recent_searches: "最近の検索",
    saved_searches: "保存した検索",
    result_cache: "結果キャッシュ",
    query: "クエリ",
    enter_search_name: "この検索の名前を入力...",
    no_results_for: "“{{query}}”の結果はありません",
    try_search_operators: "演算子を使って検索を絞り込んでみてください",
    search_operators: "検索演算子",
    search_by_sender_subject_content: "送信者、件名、または内容で検索",
    has_attachments: "添付ファイルあり",
    search_in: "検索対象",
    from_date: "開始日",
    to_date: "終了日",
    no_results_found: "結果が見つかりません",
    search_filters_active:
      "フィルターが有効です。解除すると、より多くの結果が表示されます。",
    clear_filters: "フィルターを解除",
    chip_date_range: "{{ from }}～{{ to }}",
    view_all_results: "“{{query}}”のすべての結果を表示",
    folders: "フォルダ",
    showing_results: "{{total}}件中{{shown}}件の結果を表示",
    indexing: "インデックス作成中",
    active_filters: "アクティブなフィルター：",
    quick_filters: "クイックフィルター：",
    larger_than_search: "5 MBより大きい",
    navigate: "移動",
    load_more_results: "さらに結果を読み込む（残り{{remaining}}件）",
    contacts: "連絡先",
    scheduled_for: "予約日時",
    scheduled_send_failed_sending_disabled:
      "差出人アドレスの送信がオフになっているため、この予約メッセージは送信されませんでした。送信するには、設定でそのアドレスの送信をオンにしてから、もう一度予約してください。",
    scheduled_send_failed:
      "このメッセージを送信できませんでした。新しい送信時刻を選んでもう一度お試しください。",
    spam_email_message: "このメールはスパムフォルダに移動されます。",
    delete_permanently_question: "完全に削除しますか？",
    empty_spam_folder_question: "スパムフォルダを空にしますか？",
    empty_spam_description:
      "迷惑メールフォルダ内の {{count}} 件のメッセージをすべて完全に削除します。この操作は元に戻せません。",
    empty_trash_question: "ゴミ箱を空にしますか？",
    empty_trash_description:
      "ゴミ箱内の {{count}} 件のメッセージをすべて完全に削除します。この操作は元に戻せません。",
    folder_not_found_title: "このフォルダが見つかりませんでした",
    folder_not_found_subtitle:
      "このフォルダは削除されたか、存在しない可能性があります。サイドバーから別のフォルダを選択してください。",
    tag_not_found_title: "このラベルが見つかりませんでした",
    tag_not_found_subtitle:
      "このラベルは削除されたか、存在しない可能性があります。サイドバーから別のラベルを選択してください。",
    folder_locked_title: "このフォルダはロックされています。",
    enter_password_to_access:
      "「{{folder}}」を開くには、パスワードを入力してください。",
    shortcut_next_email: "次のメール",
    shortcut_previous_email: "前のメール",
    shortcut_open_email: "メールを開く",
    shortcut_close_back: "閉じる / リストに戻る",
    shortcut_delete_trash: "削除 / ゴミ箱に移動",
    shortcut_star_unstar: "スターを付ける / 外す",
    shortcut_compose_new: "新しいメールを作成",
    shortcut_search: "検索",
    shortcut_command_palette: "コマンドパレット",
    shortcut_show_shortcuts: "ショートカットを表示",
    shortcut_section_writing: "作成中",
    shortcut_focus_to: "「宛先」欄に移動",
    shortcut_focus_from: "「差出人」欄に移動",
    shortcut_focus_subject: "件名に移動",
    shortcut_add_cc: "Cc の受信者を追加",
    shortcut_add_bcc: "Bcc の受信者を追加",
    shortcut_next_field: "次の項目",
    shortcut_previous_field: "前の項目",
    shortcut_indent: "インデントを増やす",
    shortcut_outdent: "インデントを減らす",
    shortcut_paste_plain: "書式なしで貼り付け",
    shortcut_redo: "やり直し",
    important: "重要",
    sent_by_me: "自分が送信",
    most_recent: "最新順",
    use_arrows_to_navigate: "上の矢印を使用してページ間を移動できます",
    end_of_results: "結果の最後",
    open_in_new_window: "新しいウィンドウで開く",
    add_password: "パスワードを追加",
    require_password_to_view: "閲覧にパスワードを要求",
    pick_expiration: "有効期限を選択",
    set_expiration: "有効期限を設定",
    password_description:
      "受信者がメールを表示するには、このパスワードが必要です",
    no_password: "パスワードなし",
    replying_to: "{{name}}に返信中",
    reply_sent_successfully: "返信を送信しました",
    successfully_unsubscribed: "購読を解除しました",
    unsubscribe_failed:
      "購読を解除できませんでした。後でもう一度お試しください。",
    unsubscribe_on_website:
      "この送信者の購読は、送信者のウェブサイトで解除してください。",
    unsubscribe_not_confirmed:
      "送信者から確認が得られませんでした。送信者のウェブサイトで購読を解除してください。",
    unsubscribe_use_email_link: "メール内の購読解除リンクを使用してください。",
    unsubscribe_some_need_website:
      "一部の送信者は、送信者のウェブサイトで購読を解除する必要があります。",
    open_page: "ページを開く",
    stop_receiving_from: "メールの受信を停止：",
    send_email: "メールを送信",
    order_number: "注文番号 #{{id}}",
    items: "商品",
    more_items_count: "+{{count}}件の商品",
    card_ending_in: "カード下4桁 {{last_four}}",
    purchase_extraction_privacy:
      "メールからローカルで抽出されており、サーバーには何も送信されていません。",
    receipt_from: "{{merchant}}からの領収書",
    receipt_number: "領収書 #{{id}}",
    receipt_review_looks_right: "正しい",
    receipt_review_not_right: "間違っていますか？",
    receipt_review_title: "内容を修正",
    receipt_review_hide: "このカードを非表示",
    receipt_review_saved:
      "領収書の詳細を更新しました。この送信者からの今後の領収書には修正後の名前が使われます。",
    receipt_review_thanks: "フィードバックをありがとうございます",
    view_receipt: "領収書を表示",
    view_order: "注文を表示",
    receipt_payment: "支払い",
    order_from: "{{merchant}}からの注文",
    package_from: "{{carrier}}からの荷物",
    order_details: "注文の詳細",
    ordered_on: "{{date}}に注文",
    merchant: "販売店",
    merchant_placeholder: "店舗名または会社名",
    add_subject_placeholder: "件名を追加",
    order_number_label: "注文番号",
    show_details: "詳細を表示",
    hide_details: "詳細を非表示",
    tracking_number: "追跡番号",
    delivered_on: "{{date}}に配達済み",
    expected_by: "{{date}}までに到着予定",
    shipped_on: "{{date}}に発送",
    shipment_update: "配送状況の更新",
    track_package: "荷物を追跡",
    external_content_blocked: "外部コンテンツをブロック（{{message}}）",
    message_deleted: "このメッセージは削除されました",
    unknown_recipient: "（不明な受信者）",
    lines_count: "{{count}}行",
    message_label: "件のメッセージ",
    messages_label: "件のメッセージ",
    star: "スターを付ける",
    unstar: "スターを外す",
    mark_unread: "未読にする",
    mark_read: "既読にする",
    verified_sender: "認証済みのドメイン",
    verified_sender_desc:
      "Aster のサーバーが、送信者が {{domain}} を所有していることを確認しました。",
    sender_warning_title: "送信者のアドレスを確認してください",
    sender_warning_address_in_name:
      "送信者名には {{claimed}} と表示されていますが、このメッセージは {{address}} から届いています。",
    sender_warning_lookalike_name:
      "送信者名は {{claimed}} に見えるように書かれていますが、このメッセージは {{address}} から届いています。",
    sender_warning_brand_name:
      "送信者名には {{claimed}} とありますが、このメッセージは {{address}} から届いています。これは {{claimed}} が使用しているアドレスとして確認されていません。",
    sender_warning_home_brand_name:
      "このメッセージは Aster からのものではありません。{{address}} から届いています。Aster がメールでパスワードやリカバリーフレーズを尋ねることはありません。",
    sender_warning_lookalike_domain:
      "ドメイン {{domain}} は {{claimed}} に似ていますが、別のドメインです。",
    sender_contact_notice:
      "この送信者は連絡先の {{name}} と同じ名前ですが、別のアドレスを使用しています。",
    sender_reply_to_notice:
      "このメッセージへの返信は {{address}} に送られます。これは送信者とは別のドメインのアドレスです。",
    email_auth_unverified: "未確認",
    email_auth_unverified_desc:
      "Aster は {{domain}} がこのメッセージを送信したことを確認できませんでした。リンクや添付ファイルを開く前に、送信者に心当たりがあるか確認してください。",
    email_auth_label: "送信元の確認：{{verdict}}",
    email_auth_partial: "確認結果が不確か",
    email_auth_partial_desc:
      "{{domain}} について、一部のチェックで通常と異なる結果が出ました。リンクや添付ファイルには注意してください。",
    email_auth_failed: "送信元の確認に失敗",
    email_auth_failed_desc:
      "このメッセージは、{{domain}} から送信されたことを確認するチェックに失敗しました。なりすましの可能性があります。",
    email_auth_source: "メッセージの受信時に Aster が確認しました。",
    email_auth_details_label: "認証：",
    email_auth_status_pass: "合格",
    email_auth_status_fail: "不合格",
    email_auth_status_none: "未使用",
    email_auth_status_missing: "未確認",
    mailed_by_label: "送信元サーバー:",
    signed_by_label: "署名者:",
    reply_to_label: "返信先:",
    authentication_section: "認証",
    reply_to_other_domain: "返信は送信者とは別のドメインに届きます。",
    mailing_list_label: "メーリングリスト:",
    list_unsubscribe_available: "配信停止リンクあり",
    email_auth_summary_authenticated:
      "このメッセージを {{domain}} が送信したことを確認しました。",
    email_auth_summary_unverified:
      "このメッセージを {{domain}} が送信したことは確認できませんでした。",
    email_auth_summary_unavailable: "このメッセージの認証結果はありません。",
    email_auth_spf_pass:
      "送信サーバーはこのドメインのメールを送信することを許可されています。",
    email_auth_spf_fail:
      "送信サーバーはこのドメインのメールを送信することを許可されていません。",
    email_auth_dkim_pass:
      "署名は有効です。署名後にメッセージは変更されていません。",
    email_auth_dkim_fail: "署名が無効か、署名後にメッセージが変更されました。",
    email_auth_dmarc_pass:
      "メッセージは送信者ドメインのポリシーを満たしています。",
    email_auth_dmarc_fail:
      "メッセージは送信者ドメインのポリシーを満たしていません。送信者が名乗っている本人ではない可能性があります。",
    email_auth_check_none: "送信者のドメインはこのチェックを使用していません。",
    email_auth_check_missing: "このチェックの結果は記録されていません。",
    email_auth_check_other: "チェックの結果が通常と異なります: {{value}}。",
    header_help_received:
      "このメッセージが届くまでに経由したサーバーです。一番上が最新です。",
    header_help_return_path:
      "不達通知の送信先です。SPF はこのアドレスのドメインを確認します。",
    header_help_authentication_results:
      "チェックしたサーバーが記録した SPF、DKIM、DMARC の結果です。",
    header_help_received_spf:
      "SPF の結果です。送信サーバーがこのドメインのメールを送信できるかを示します。",
    header_help_dkim_signature:
      "送信ドメインが付けた署名で、メッセージの変更を検出できます。",
    header_help_arc:
      "転送サービスやメーリングリストが中継したときに、元のチェック結果を保持します。",
    header_help_message_id: "送信者がこのメッセージに付けた一意の識別子です。",
    header_help_list_unsubscribe:
      "このメーリングリストの配信を停止する方法です。",
    header_help_spam: "迷惑メールフィルターの判定とスコアです。",
    header_added_before_aster: "Aster に届く前に追加 - 未検証",
    headers_formatted: "整形",
    headers_raw: "未加工",
    headers_view_label: "ヘッダーの表示",
    copy_message_id: "メッセージIDをコピー",
    hide_source: "ソースを非表示",
    view_dark_mode: "ダークモードで表示",
    exit_dark_mode: "ダークモードを終了",
    view_all_dark_mode: "すべてダークモードで表示",
    exit_all_dark_mode: "すべてダークモードを終了",
    sent_label: "送信済み",
    scheduled_label: "予約済み",
    trashed_label: "ゴミ箱",
    spam_label: "スパム",
    spam_tip_general: "このメッセージはスパムフォルダにあります。",
    spam_tip_moved: "このメッセージは受信後にスパムに移動されました。",
    spam_tip_sender: "この差出人からのメッセージは、スパムに振り分けるように設定されています。",
    spam_tip_rule: "ルールまたはアドレスの設定により、このメッセージはスパムに振り分けられました。",
    spam_tip_filter: "スパムフィルターが、このメッセージをスパムの可能性が高いと判定しました。",
    spam_tip_filter_unconfirmed:
      "スパムフィルターがこのメッセージを検出しました。また、差出人を確認するチェックにも合格していません。",
    spam_tip_caution: "差出人を信頼できる場合を除き、リンクや添付ファイルを開いたり、個人情報を伝えたりしないでください。",
    attachment_chips_more: "+{{count}}件",
    page_of_total: "{{total}}ページ中{{current}}ページ",
    page_jump_newest: "最新",
    page_jump_oldest: "最古",
    page_jump_go_to: "ページへ移動",
    page_jump_input: "ページ番号",
    page_jump_invalid: "1から{{total}}までのページを入力してください",
    total_pages_label: "{{count}}ページ",
    loading_preview: "プレビューを読み込み中…",
    preview_failed:
      "プレビューを読み込めませんでした。表示するには、メールを開いてください。",
    pdf_preview_failed:
      "このPDFはここに表示できません。開くにはダウンロードしてください。",
    pdf_password_title: "このPDFはパスワードで保護されています",
    pdf_password_description:
      "このPDFを表示するには、パスワードを入力してください。パスワードはこのデバイスから送信されません。",
    pdf_password_label: "PDFのパスワード",
    pdf_password_incorrect:
      "パスワードが正しくありません。もう一度お試しください。",
    pdf_password_submit: "開く",
    pdf_password_protected: "パスワード保護",
    move_n_conversations: "{{ count }}件の会話を移動",
    move_n_conversations_other: "{{count}}件の会話を移動",
    view_message: "メッセージを表示",
    open_full_view: "全画面表示で開く",
    blocking: "ブロック中...",
    block: "ブロック",
    unsubscribe_title: "登録解除",
    unsubscribe_from_sender_title: "{{name}} の配信を停止しますか?",
    unsubscribe_from_list_title: "このリストの配信を停止しますか?",
    unsubscribe_one_click_body:
      "Aster Mail が配信停止のリクエストを代わりに送信します。",
    unsubscribe_mailto_body:
      "Aster Mail が配信停止のメールを代わりに送信します。",
    unsubscribe_link_body:
      "この送信者は自社のウェブサイトで配信停止を受け付けています。",
    unsubscribe_senders_title: "{{count}} 件の送信者の配信を停止しますか?",
    unsubscribe_bulk_body:
      "Aster Mail は、受け付けている各送信者に配信停止のリクエストを送信します。",
    unsubscribe_confirm_message: "このメーリングリストの購読を解除しますか？",
    manual_unsubscribe_link: "手動登録解除リンク：",
    max_composers_warning:
      "作成ウィンドウは同時に 3 つまで開けます。新しく開くには、1 つ閉じてください。下書きは保存されています。",
    empty_snoozed_title: "スヌーズ中のメールはありません",
    empty_snoozed_subtitle: "スヌーズしたメールはここに表示されます",
    empty_scheduled_title: "予約送信はありません",
    empty_scheduled_subtitle:
      "後で送信するよう予約したメールがここに表示されます",
    empty_alias_title: "このエイリアスのメールはまだありません",
    empty_alias_subtitle:
      "このエイリアス宛て、またはこのエイリアスから送信したメールがここに表示されます",
    list_loading: "読み込み中",
    list_offline_waiting:
      "オフラインです。再接続するとメールが読み込まれます。",
    list_load_failed_title: "メールを読み込めませんでした",
    all_on_page_selected:
      "このページの {{ count }} 件の会話がすべて選択されています。",
    select_all_in_folder: "「{{ folder }}」の {{ count }} 件の会話をすべて選択",
    select_all_in_folder_unknown: "「{{ folder }}」の会話をすべて選択",
    all_in_folder_selected_unknown:
      "「{{ folder }}」の会話がすべて選択されています。",
    all_in_folder_selected: "{{ count }} 件の会話がすべて選択されています。",
    reply_subject_prefix: "Re:",
    reply_from_mismatch_title: "別のアドレスから返信しますか？",
    reply_from_mismatch_message:
      "このメールは {{ received }} で受信しましたが、返信は {{ selected }} から送信されます。別のアドレスから返信すると、そのアドレスが送信者に知られたり、返信が拒否されたりする可能性があります。",
    reply_from_mismatch_use_received: "受信アドレスを使用",
    sending_disabled_badge: "送信無効",
    shake_feedback_prompt: "うまく動かない点がありますか？お知らせください。",
    shake_feedback_send: "フィードバックを送信",
    shake_feedback_dismiss: "今はしない",
    reply_from_mismatch_banner:
      "このメールは {{ received }} で受信しましたが、返信は {{ selected }} から送信されます。",
    reply_from_mismatch_banner_switch: "{{ received }} から送信",
    reply_from_mismatch_send_anyway: "そのまま送信",
    reply_from_unknown_title: "差出人アドレスを確認してください",
    reply_from_unknown_message:
      "このメールをどのアドレスで受信したかを Aster は特定できません。返信は {{ selected }} から送信されます。別のアドレスから送信するには、キャンセルして先にアドレスを選択してください。",
    forward_subject_prefix: "Fwd:",
    forward_as_attachment: "添付ファイルとして転送",
    forward_as_attachment_failed:
      "このメールを添付できませんでした。もう一度お試しください。",
    priority: "優先度",
    priority_high: "高",
    priority_normal: "標準",
    priority_low: "低",
    high_priority: "優先度: 高",
    low_priority: "優先度: 低",
    edit_subject: "件名を編集",
    reset_subject: "件名をリセット",
    field_not_editable: "このフィールドは編集できません",
    reply_quote_header: "{{ date }}、{{ name }} は次のように書きました：",
    download_file_named: "{{ filename }} をダウンロード",
    to_recipients_prefix: "{{ recipients }} 宛て",
    received_on_prefix: "{{ address }} で受信",
    received_via_alias: "エイリアス {{ address }} に配信",
    alias_sender_leaked_title:
      "このアドレスは漏洩または販売された可能性があります",
    alias_sender_unexpected:
      "{{ domain }} は、{{ address }} に保存したウェブサイトに含まれていません。",
    alias_sender_ghost:
      "{{ domain }} があなたのゴーストエイリアス {{ address }} にメールを送りましたが、あなたはこの会話でまだ何も送信していません。",
    alias_sender_disable: "このアドレスを無効にする",
    alias_sender_approve: "この送信者は問題ない",
    exact_sent: "送信: {{ date }}",
    exact_received: "受信: {{ date }}",
    forwarded_via: "{{ address }} 経由",
    forwarded_by_label: "転送元",
    new_reaction: "新しいリアクション",
    trash_auto_delete_notice:
      "メッセージはゴミ箱に移動してから {{ days }} 日後に削除されます。",
    spam_auto_delete_notice:
      "スパムのメッセージは {{ days }} 日後に削除されます。",
    trash_auto_delete_notice_family:
      "メッセージは、ファミリー管理者の設定により、ゴミ箱に移動してから {{ days }} 日後に削除されます。",
    spam_auto_delete_notice_family:
      "スパムのメッセージは、ファミリー管理者の設定により {{ days }} 日後に削除されます。",
    insert_link_title: "リンクを挿入",
    add_link_to_selection: "「{{text}}」にリンクを追加",
    url_label: "URL",
    link_text_optional: "リンクテキスト（任意）",
    advanced_search: "詳細",
    load_external_content: "外部コンテンツを読み込む",
    external_content_hidden: "外部コンテンツは非表示です",
    show_external_content: "コンテンツを表示",
    trackers_blocked_count: "ブロックしたトラッカー: {{count}}",
    trackers_stay_blocked:
      "コンテンツを表示してもトラッカーはブロックされたままです。",
    always_load_images_from: "{{domain}} からの画像を常に読み込む",
    image_loading_settings: "画像の設定",
    image: "画像",
    images: "画像",
    tracker: "トラッカー",
    trackers: "トラッカー",
    font: "フォント",
    fonts: "フォント",
    stylesheet: "スタイルシート",
    tracking_protection: "トラッキング保護",
    spy_pixels_blocked: "スパイピクセルをブロック",
    links_cleaned: "リンクを消去",
    email_is_clean: "このメールではトラッキング要素は検出されませんでした。",
    param_removed_from_n_links:
      "{{count}} 件のリンクから {{param}} を削除しました",
    n_blocked: "{{count}} 件ブロック",
    official_sender: "Aster公式アドレス",
    official_sender_desc:
      "このメッセージはAsterの公式アドレスから送信されています。Asterがメールでパスワードやリカバリーフレーズを尋ねることはありません。",
    system_sender_no_replies:
      "このアドレスは自動送信専用のため、返信を受け取れません。",
    message_details: "メッセージの詳細",
    message_headers: "メッセージヘッダー",
    message_id_label: "メッセージ ID：",
    size_label: "サイズ：",
    encryption_label: "暗号化：",
    format_label: "形式：",
    format_html: "HTML",
    format_plain_text: "プレーンテキスト",
    format_html_and_plain_text: "HTML とプレーンテキスト",
    location_label: "場所：",
    zero_access_encrypted: "エンドツーエンド暗号化",
    download_headers: "ダウンロード",
    copy_headers: "コピー",
    headers_copied: "ヘッダーをコピーしました",
    no_raw_headers: "このメッセージには生のヘッダーがありません。",
    show_headers: "完全なヘッダーを表示",
    hide_headers: "ヘッダーを非表示",
    show_trimmed_content: "省略された内容を表示",
    bounced: "送達失敗",
    delivered: "配信済み",
    n_messages: "{{ count }} 件のメッセージ",
    attachment_singular: "添付ファイル",
    load_attachments: "添付ファイルを読み込む",
    forwarded_count: "{{ count }} 件転送",
    forwarded_count_k: "{{ count }}k 件転送",
    last_forwarded: "最終：{{ date }}",
    notification_new_email: "{{ sender }} からの新着メール",
    notification_reply: "{{ sender }} が返信しました",
    notification_mention: "{{ sender }} があなたをメンションしました",
    filter_not_prefix: "以外の",
    filter_from: "差出人：{{ value }}",
    filter_to: "宛先：{{ value }}",
    filter_contact: "連絡先：{{ value }}",
    filter_subject: "件名：{{ value }}",
    filter_no_attachments: "添付ファイルなし",
    filter_has_type: "{{ type }} あり",
    filter_no_type: "{{ type }} なし",
    filter_type_pdf: "PDF",
    filter_type_image: "画像",
    filter_type_document: "ドキュメント",
    filter_type_spreadsheet: "スプレッドシート",
    filter_type_video: "動画",
    filter_type_audio: "音声",
    filter_type_archive: "アーカイブ",
    filter_read: "既読",
    filter_not_starred: "スターなし",
    filter_in: "場所：{{ value }}",
    filter_before: "以前：{{ value }}",
    filter_after: "以降：{{ value }}",
    filter_date: "日付：{{ value }}",
    filter_label: "ラベル：{{ value }}",
    filter_folder: "フォルダ：{{ value }}",
    filter_filename: "ファイル名：{{ value }}",
    filter_id: "ID：{{ value }}",
    filter_larger: "サイズ大：{{ value }}",
    filter_smaller: "サイズ小：{{ value }}",
    filter_size: "サイズ：{{ value }}",
    search_scope_label: "検索",
    search_scope_all: "すべてのメール",
    search_from_placeholder: "name@example.com",
    search_to_placeholder: "name@example.com",
    search_subject_placeholder: "件名に含まれる語句",
    search_has_words_placeholder: "メッセージ内の語句",
    search_does_not_have_placeholder: "除外する語句",
    search_has_words: "含む言葉",
    search_section_message: "メール",
    search_section_filters: "フィルタ",
    search_does_not_have: "含まない言葉",
    search_size_label: "サイズ",
    search_size_op: "サイズ比較",
    search_size_unit: "サイズ単位",
    search_size_greater: "より大きい",
    search_size_less: "より小さい",
    search_date_within: "日付範囲",
    search_within_any: "すべての期間",
    search_within_1_day: "1 日",
    search_within_3_days: "3 日",
    search_within_1_week: "1 週間",
    search_within_2_weeks: "2 週間",
    search_within_1_month: "1 か月",
    search_within_3_months: "3 か月",
    search_within_6_months: "6 か月",
    search_within_1_year: "1 年",
    search_message_content: "メッセージ内容を検索",
    create_filter: "フィルターを作成",
    search_placeholder_hint: "メール、連絡先、フォルダを検索",
    try_adjusting_filters:
      "フィルターを調整するか別のキーワードで検索してください",
    no_emails_match_query: "“{{query}}” に一致するメールはありません",
    showing_results_for: "“{{corrected}}” の検索結果を表示しています",
    search_instead_for: "代わりに “{{original}}” を検索",
    more_folders_count: "+{{count}} 件のフォルダ",
    folder_item_count: "{{count}} 件",
    folder_item_count_singular: "{{count}} 件",
    indexing_messages: "メッセージをインデックス中...",
    message_download_status:
      "メッセージのダウンロード状況: {{total}}件中{{done}}件",
    message_download_count: "ダウンロード済みのメッセージ: {{done}}件",
    estimated_time_remaining: "推定残り時間: {{duration}}",
    download_paused: "ダウンロードを一時停止中",
    pause_download_action: "一時停止",
    resume_download_action: "再開",
    search_index_title: "メールをインデックス中",
    search_index_paused_title: "インデックス作成を一時停止中",
    search_index_progress: "{{total}} 件中 {{done}} 件をインデックス済み",
    search_index_progress_unknown: "{{done}} 件をインデックス済み",
    search_index_why:
      "メールはエンドツーエンドで暗号化されているため、検索できるのはお使いのデバイスだけです。Aster はメッセージ一覧をダウンロードし、送信者、件名、日付を復号して、このブラウザに保存される非公開のインデックスを作ります。インデックスはサインインするブラウザやデバイスごとに一度作成され、その後はメールの受信、変更、削除に合わせて静かに更新されます。処理中でも一致したメールは表示され、いつでも一時停止できます。",
    search_index_why_content:
      "本文検索がオンのため、メッセージの本文もインデックスに含まれます。そのぶん時間がかかり、このデバイスの保存領域を多く使います。",
    search_index_resume: "再開",
    search_searching_title: "メールを検索中",
    search_index_preparing: "プライベートインデックスを準備しています",
    search_index_eta_under_minute: "残り1分未満",
    search_index_eta_minutes: "残り約{{value}}分",
    search_index_eta_hours: "残り約{{value}}時間",
    search_index_live_hint: "一致するメールは見つかり次第表示されます。",
    search_searching_more: "ほかのメールを検索中",
    search_index_why_label: "検索にインデックスが必要な理由",
    searching_message_content: "メッセージ内容を検索",
    search_taking_too_long: "検索に時間がかかっています",
    search_refine_terms: "より具体的な語句で検索を絞り込んでみてください。",
    refine_your_search_action: "検索条件を絞り込む",
    turn_off_indexing_action: "インデックス作成をオフにする",
    search_message_content_help: "メッセージ内容検索について",
    search_message_content_help_body:
      "メッセージはエンドツーエンドで暗号化されているため、テキスト検索を行うにはこのデバイスにダウンロードしてインデックスを作成する必要があります。かなりのストレージを使用する場合があります。インデックスはこのデバイスから外に出ることはなく、サインアウト時に削除されます。",
    op_search_by_sender: "送信者で検索",
    op_search_by_recipient: "受信者で検索",
    op_search_in_subject: "件名で検索",
    op_has_attachments: "添付ファイルあり",
    op_has_pdf: "PDF添付あり",
    op_has_image: "画像添付あり",
    op_has_document: "ドキュメント添付あり",
    op_has_spreadsheet: "スプレッドシート添付あり",
    op_has_video: "動画添付あり",
    op_has_audio: "音声添付あり",
    op_has_archive: "アーカイブ添付あり",
    op_unread_emails: "未読メール",
    op_starred_emails: "スター付きメール",
    op_read_emails: "既読メール",
    op_in_inbox: "受信トレイ内",
    op_in_sent: "送信済みフォルダ内",
    op_in_trash: "ゴミ箱内",
    op_in_drafts: "下書き内",
    chip_any_time: "すべての期間",
    chip_last_7_days: "過去7日間",
    chip_last_30_days: "過去30日間",
    chip_last_6_months: "過去6か月",
    chip_last_year: "過去1年",
    chip_older_than_year: "1年以上前",
    chip_custom_range: "期間を指定",
    chip_has_attachment: "添付ファイルあり",
    chip_attachment_image: "画像",
    chip_attachment_document: "ドキュメント",
    chip_attachment_pdf: "PDF",
    chip_attachment_video: "動画",
    chip_is_unread: "未読",
    chip_name_or_email: "名前またはメールアドレス",
    chip_no_people: "一致する連絡先がありません",
    chip_advanced_search: "詳細検索",
    chip_everywhere: "すべての場所",
    chip_everywhere_hint: "スパムとゴミ箱を含む",
    spam_trash_hidden_notice:
      "迷惑メールとゴミ箱に検索条件に一致するメールがあります。",
    search_index_partial:
      "このデバイスではメールのインデックス作成がまだ完了していないため、一部のメッセージが検索結果に表示されない場合があります。",
    search_index_incomplete:
      "このデバイスで検索インデックスの一部を読み取れなかったため、この結果に含まれていないメールがある可能性があります。",
    view_spam_trash_messages: "メールを表示",
    search_scope_anywhere: "メール、迷惑メール、ゴミ箱",
    op_in_anywhere: "迷惑メールとゴミ箱を含むすべて",
    op_before_date: "日付以前（YYYY-MM-DD）",
    op_after_date: "日付以降（YYYY-MM-DD）",
    op_from_today: "今日から",
    op_from_yesterday: "昨日から",
    op_from_this_week: "今週から",
    op_from_last_week: "先週から",
    op_from_this_month: "今月から",
    op_from_last_month: "先月から",
    op_larger_than: "サイズ以上（例：5mb）",
    op_smaller_than: "サイズ以下（例：1mb）",
    op_size_range: "サイズ範囲（例：1mb-10mb）",
    op_search_filename: "添付ファイル名を検索",
    op_search_by_label: "ラベルで検索",
    op_search_by_folder: "フォルダで検索",
    op_search_by_message_id: "メッセージIDで検索",
    op_exclude_sender: "送信者を除外",
    op_without_attachments: "添付ファイルなし",
    keep_subscription: "購読を続ける",
    open_unsubscribe_page: "購読解除ページを開く",
    sort_by: "並べ替え",
    sort_date: "日付",
    sort_field_sender: "差出人",
    sort_field_subject: "件名",
    sort_field_size: "サイズ",
    sort_a_to_z: "A→Z",
    sort_z_to_a: "Z→A",
    sort_largest_first: "大きい順",
    sort_smallest_first: "小さい順",
    sort_waiting_for_index:
      "検索のインデックス作成が終わると使えます（{{percent}}%）",
    sort_not_with_categories: "受信トレイのカテゴリ使用中は使えません",
    sort_only_by_date_here: "ここでは日付順のみ",
    list_load_more_failed: "メールをこれ以上読み込めませんでした。",
    newest_first: "新しい順",
    oldest_first: "古い順",
    archive_conversation_count: "スレッドをアーカイブ（{{count}} 件）",
    move_conversation_to_trash_count: "スレッドをゴミ箱に移動（{{count}} 件）",
    translation_unsupported: "{{language}} はまだ対応していません。",
    translation_unsupported_info_title: "翻訳されなかった理由",
    translation_unavailable_info_title: "翻訳されなかった理由",
    translation_unsupported_info_body:
      "翻訳はすべて端末内で行われるため、Aster が同梱している言語パックでのみ動作します。{{language}} のパックはまだなく、サーバーには何も送信されていません。",
    translation_unsupported_info_body_list:
      "翻訳はすべて端末内で行われるため、Aster が同梱している言語パックでのみ動作します。{{language}} のパックはまだありません。現在利用できるのは {{languages}} です。サーバーには何も送信されていません。",
    translation_unavailable_info_body:
      "端末内の翻訳エンジンがこのメールを処理しきれませんでした。これは、言語パックのダウンロード中である場合や、複数の言語が混在している場合、名前・数字・リンクが大半を占めている場合に起こることがあります。サーバーには何も送信されていません。",
    more_folders_count_other: "他 {{count}} 件のフォルダ",
    more_messages_count: "他 {{count}} 件のメッセージ",
    more_messages_count_one: "他 {{count}} 件のメッセージ",
    more_messages_count_other: "他 {{count}} 件のメッセージ",
    reply_to_name: "{{name}} さんに返信",
    reply_all_to_name: "{{name}} さんと全員に返信",
    forward_message_heading: "メッセージを転送",
    param_removed_from_n_links_other:
      "{{count}} 件のリンクから {{param}} を削除しました",
    bulk_archive_title: "{{count}} 件のメールをアーカイブしますか。",
    bulk_archive_title_other: "{{count}} 件のメールをアーカイブしますか。",
    bulk_delete_title: "{{count}} 件のメールを完全に削除しますか。",
    bulk_delete_title_other: "{{count}} 件のメールを完全に削除しますか。",
    bulk_spam_title: "{{count}} 件のメールを迷惑メールとして報告しますか。",
    bulk_spam_title_other:
      "{{count}} 件のメールを迷惑メールとして報告しますか。",
    bulk_trash_title: "{{count}} 件のメールをゴミ箱に移動しますか。",
    bulk_trash_title_other: "{{count}} 件のメールをゴミ箱に移動しますか。",
    confirm_bulk_action_count_description:
      "{{count}} 件のメールすべてが対象になります。",
    confirm_bulk_action_count_description_other:
      "{{count}} 件のメールすべてが対象になります。",
    confirm_bulk_action_scope_description:
      "{{scope}} 内の {{count}} 件のメールすべてが対象になります。",
    confirm_bulk_action_scope_description_other:
      "{{scope}} 内の {{count}} 件のメールすべてが対象になります。",
    sender_rule_created:
      "この送信者からの新しいメールは、今後 {{category}} に届きます。",
    sender_rule_name: "{{sender}} を {{category}} に",
    sender_rule_offer:
      "{{sender}} からのメールを {{category}} によく移動しています。今後は自動的に振り分けますか。",
    category_future_prompt_one:
      "{{category}} に移動しました。{{sender}} からの今後のメッセージにも適用しますか？",
    category_future_prompt_many:
      "{{category}} に移動しました。これら {{count}} 件の送信者からの今後のメッセージにも適用しますか？",
    category_future_done_one:
      "{{sender}} からの今後のメッセージは {{category}} に振り分けられます。",
    category_future_done_many:
      "これら {{count}} 件の送信者からの今後のメッセージは {{category}} に振り分けられます。",
    screener_everyone_at: "@{{domain}} の全員",
    screener_result_let_in:
      "{{who}} を許可しました。{{count}} 件のメールを{{place}}に移動しました。",
    screener_result_let_in_one:
      "{{who}} を許可しました。{{count}} 件のメールを{{place}}に移動しました。",
    screener_result_blocked:
      "{{who}} をブロックしました。{{count}} 件のメールをゴミ箱に移動しました。",
    screener_result_blocked_one:
      "{{who}} をブロックしました。{{count}} 件のメールをゴミ箱に移動しました。",
    screener_result_spam:
      "{{who}} をスパムにしました。{{count}} 件のメールをスパムに移動しました。",
    screener_result_spam_one:
      "{{who}} をスパムにしました。{{count}} 件のメールをスパムに移動しました。",
    screener_sender_gone: "この送信者は別のデバイスで処理済みです。",
    screener_undo_failed: "元に戻せませんでした。もう一度お試しください。",
    screener_banner_title: "{{count}} 人の新しい送信者が待っています",
    screener_banner_title_one: "{{count}} 人の新しい送信者が待っています",
    screener_banner_body:
      "判断するまでメールは保留されます。最も古いものは {{count}} 日待っています。",
    screener_banner_body_one:
      "判断するまでメールは保留されます。最も古いものは {{count}} 日待っています。",
    screener_banner_body_today:
      "判断するまでメールは保留されます。最も古いものは今日届きました。",
    screener_review: "送信者を確認",
    screener_title: "新しい送信者",
    screener_subtitle:
      "{{count}} 人が待っています（古い順）。送信者に判断が伝わることはありません。",
    screener_subtitle_one:
      "{{count}} 人が待っています。送信者に判断が伝わることはありません。",
    screener_back_to_inbox: "受信トレイに戻る",
    screener_let_in: "許可",
    screener_block: "ブロック",
    screener_let_in_options: "{{name}} の許可オプション",
    screener_block_options: "{{name}} のブロックオプション",
    screener_menu_who: "対象",
    screener_menu_deliver_to: "配信先",
    screener_menu_their_mail: "メールの扱い",
    screener_only_address: "{{address}} のみ",
    screener_everyone_at_domain: "@{{domain}} の全員",
    screener_block_completely: "完全にブロック",
    screener_block_completely_hint:
      "保留中のメールはゴミ箱に移動し、今後のメールは配信されません。",
    screener_block_spam: "スパムに送る",
    screener_block_spam_hint: "保留中と今後のメールはスパムに移動します。",
    screener_waiting_days: "{{count}} 日待っています",
    screener_waiting_days_one: "{{count}} 日待っています",
    screener_waiting_today: "今日届きました",
    screener_show_all: "{{count}} 件のメールをすべて表示",
    screener_show_fewer: "表示を減らす",
    screener_more_hidden: "ほかの {{count}} 件のメールはここに表示できません。",
    screener_more_hidden_one:
      "ほかの {{count}} 件のメールはここに表示できません。",
    screener_no_preview: "このメールはここに表示できません。",
    screener_read_only:
      "プレーンテキストで表示しています。送信者を許可するまでリンクと画像はオフのままです。",
    screener_empty_title: "待っている人はいません",
    screener_empty_body: "新しい送信者はここと受信トレイに表示されます。",
    screener_off_title: "送信者スクリーナーはオフです",
    screener_off_body:
      "オンにすると、初めてメールを送ってきた人のメールを保留できます。",
    screener_open_settings: "スクリーナーの設定",
    screener_load_failed: "新しい送信者を読み込めませんでした。",
    screener_shortcut_let_in: "許可",
    screener_shortcut_block: "ブロック",
    screener_shortcut_move: "次へ／前へ",
    screener_shortcut_undo: "元に戻す",
    screener_deciding: "選択を保存しています",
    screener_more_choices: "{{name}} のその他の操作",
  },
  auth: {
    mail_mobile_platforms: "iPhone、iPad、Android",
    mail_desktop_platforms: "Windows、Mac、Linux",
    download_apps_sync_note:
      "メール、連絡先、設定は、サインインしたすべてのデバイスで同期されます。",
    custom_domain_later_note: "ドメインはあとから「設定」で追加できます。",
    notifications_private_note: "受け取る通知は「設定」でいつでも選べます。",
    turn_on_notifications: "通知をオンにする",
    recovery_codes_only_way:
      "Aster はパスワードを見ることも、メールを読むこともできません。パスワードを忘れた場合、アカウントの復旧にはこれらのコードが必要です。",
    password_requirements: "パスワードの条件",
    account_chooser_title: "アカウントを選択",
    account_chooser_body: "このアドレスは、このデバイスでサインインしているどのアカウントとも一致しません。続行するアカウントを選択してください。",
    account_chooser_signed_out_body:
      "続行するには、このデバイスに保存されているアカウントを選択してください。",
    account_chooser_empty: "このデバイスでサインインしているアカウントはありません。",
    passkey_verification: "パスキーで認証",
    use_passkey_or_key:
      "このデバイス、パスワードマネージャー、またはセキュリティキーにあるパスキーを使用します",
    use_passkey_instead: "代わりにパスキーを使用",
    sign_in: "サインイン",
    sign_out: "サインアウト",
    sign_up: "サインアップ",
    your_accounts: "アカウント",
    greeting: "こんにちは、{{name}} さん",
    greeting_morning: "おはようございます",
    greeting_afternoon: "こんにちは",
    greeting_evening: "こんばんは",
    greeting_comma: "、",
    greeting_night: "夜更けに",
    manage_account: "Asterアカウントを管理",
    sign_out_all: "すべてのアカウントからサインアウト",
    session_expired_tag: "セッション期限切れ",
    default_account: "既定",
    change_photo: "写真を変更",
    add_another_account: "別のアカウントを追加",
    resubscribe_to_aster: "Asterに再登録",
    switch_to_account: "このアカウントに切り替える",
    remove_account: "このデバイスから削除",
    account_limit_for_plan:
      "現在のプランでは最大 {{max}} 個のアカウントにサインインできます。さらに追加するにはアップグレードしてください。",
    email: "メール",
    password: "パスワード",
    confirm_password: "パスワードの確認",
    forgot_password: "パスワードをお忘れですか？",
    reset_password: "パスワードをリセット",
    remember_me: "ログイン状態を保持する",
    create_account: "アカウントを作成",
    already_have_account: "既にアカウントをお持ちですか？",
    dont_have_account: "アカウントをお持ちでないですか？",
    terms_of_service: "利用規約",
    privacy_policy: "プライバシーポリシー",
    username: "ユーザー名",
    sign_in_to_aster: "Asterにサインイン",
    enter_credentials:
      "アカウントにアクセスするための認証情報を入力してください",
    signing_in: "サインイン中...",
    keep_signed_in: "サインイン状態を維持",
    back_to_inbox: "受信トレイに戻る",
    back_to_link_device: "デバイスを連携に戻る",
    enter_password_placeholder: "パスワードを入力してください",
    authenticating: "認証中...",
    fetching_auth_data: "認証データを取得中...",
    verifying_credentials: "認証情報を確認中...",
    sign_in_enhanced_unavailable:
      "Aster Mail はこのアカウントで強化されたサインイン保護を使用できなかったため、まだサインインしていません。別のデバイスでパスワードを変更した場合は、もう一度サインインすると標準の保護で続行できます。",
    sign_in_older_method_requested:
      "サーバーがこのデバイスに、アカウントで以前のサインイン方法を使うよう求めたため、まだサインインしていません。別のデバイスでパスワードを変更した場合を除き、これは起こらないはずです。パスワードを変更した場合は、もう一度サインインして続行してください。変更していない場合は、このデバイスでサインインせず、サポートにお問い合わせください。",
    sign_in_standard_protection:
      "強化されたサインイン保護は現在利用できないため、標準の保護でサインインしました。",
    sign_in_enhanced_required:
      "Aster Mail は強化されたサインイン保護を使用できなかったため、サインインしていません。このデバイスは、このアカウントに強化された保護でのみサインインします。数分後にもう一度お試しください。",
    checkout_link_expired:
      "このサインインリンクは有効期限が切れています。ユーザー名とパスワードでサインインしてください。",
    decrypting_vault: "キー保管庫を復号中...",
    getting_user_info: "ユーザー情報を取得中...",
    checkout_confirm_title: "サインインを完了",
    checkout_confirm_description:
      "購入が完了しました。メールボックスを開くには、{{email}} として続行してください。",
    checkout_confirm_description_crypto:
      "アカウントの準備ができました。支払いを完了するには、{{email}} として続行してください。",
    enter_backup_code: "バックアップコードを入力",
    backup_code_length_error:
      "バックアップコードは 12 文字です（旧形式は 8 文字）。コードを確認して、もう一度お試しください。",
    two_fa_temporarily_locked:
      "失敗回数が多すぎます。2 段階認証は約 15 分間ロックされます。",
    two_fa_code_already_used:
      "このコードは使用済みです。認証アプリに新しいコードが表示されるのを待ってから、もう一度お試しください。",
    too_many_2fa_attempts:
      "2FA の試行回数が多すぎます。数分待ってから、もう一度お試しください。",
    sign_in_session_expired:
      "サインインセッションの有効期限が切れました。戻って再度サインインしてください。",
    backup_codes_remaining_after_login:
      "残りのバックアップコード: {{count}} 個",
    backup_code_description:
      "バックアップコードの1つを入力してサインインしてください",
    backup_code_single_use: "各バックアップコードは一度しか使用できません",
    backup_code_placeholder: "XXXX-XXXX-XXXX",
    use_authenticator_instead: "代わりに認証アプリを使用",
    recovery_code_in_backup_field:
      "これはバックアップコードではなく、リカバリーコードです。このコードを使うには、リカバリーコードでパスワードをリセットしてください。",
    reset_with_recovery_code: "リカバリーコードでリセット",
    no_backup_codes_title: "パスキーを使わずにサインイン",
    no_backup_codes_description:
      "バックアップコードは認証アプリと一緒に発行されますが、このアカウントでは認証アプリを使用していません。パスキーを使わずにサインインするには、リカバリーコードのいずれかでパスワードをリセットしてください。メール、連絡先、設定はそのまま残り、リセット後に新しいパスキーを追加できます。",
    try_passkey_again: "もう一度パスキーを試す",
    two_factor_auth_title: "二要素認証",
    enter_2fa_code: "認証アプリの6桁のコードを入力してください",
    use_backup_code_instead: "代わりにバックアップコードを使用",
    recovery_codes_warning:
      "リカバリーコードがないと、パスワードを忘れた場合に誰もこのアカウントを取り戻すことはできず、暗号化されたデータも永久に失われます。保存せずに続行しますか?",
    create_aster_account: "Asterアカウントを作成",
    create_your_free_account: "無料アカウントを作成する",
    one_account_all_services:
      "すべてのAsterサービスに使える1つのアカウント。無料、安全、プライベート。",
    create_free_account: "無料アカウントを作成",
    sign_in_existing: "既存のアカウントにサインイン",
    your_new_aster_address: "あなたの新しい Aster Mail アドレス",
    profile_color: "プロフィールカラー",
    secure_your_account: "アカウントを保護する",
    create_strong_password:
      "アカウントを保護するための強力なパスワードを作成してください",
    setting_up_account: "アカウントを設定中",
    save_recovery_codes: "リカバリーコードを保存してください",
    store_codes_safely:
      "パスワードマネージャーや印刷したコピーなど、安全な場所に保管してください。各コードは一度だけ使用できます。",
    download_key: "キーをダウンロード",
    download_as_text: "テキストとしてダウンロード",
    recovery_download_failed:
      "ファイルをダウンロードできませんでした。もう一度お試しください。",
    add_backup_email: "バックアップメールを追加",
    skip_for_now: "今はスキップ",
    create_your_account: "アカウントを作成",
    welcome_workspace_subtitle:
      "Asterへようこそ。ユーザー名を選んで始めましょう。",
    username_placeholder: "ユーザー名",
    switch_domain: "ドメインを切り替える",
    sign_in_domain_hint:
      "アドレスのドメインを選んでください。わからない場合はどちらでも構いません。",
    terms_footer_continue:
      "続行すると、Asterの以下の文書を読み、同意したものとみなされます。",
    terms_footer_next:
      "上の「次へ」をクリックすると、Asterの以下の文書を読み、同意したものとみなされます。",
    create_a_password: "パスワードを作成",
    recommend_strong_password:
      "大文字、小文字、数字を含む 12 文字以上を使用してください",
    downloading: "ダウンロード中...",
    copy_key: "キーをコピー",
    copy_codes: "コードをコピー",
    copy_codes_to_clipboard: "クリップボードにコピー",
    password_recovery_email: "パスワード復旧用メール",
    recovery_email_step_desc:
      "リカバリーコードを紛失してもアカウントに戻れるよう、メールアドレスを追加してください。",
    download_apps_title: "モバイルアプリとデスクトップアプリをダウンロード",
    download_apps_desc: "どのデバイスでも受信トレイを持ち歩けます。",
    mail_mobile: "Mail Mobile",
    mail_mobile_desc:
      "スマートフォンで暗号化されたメールを読み、送信できます。",
    mail_desktop: "Mail Desktop",
    mail_desktop_desc: "Windows、macOS、Linux 向けのデスクトップアプリ。",
    notifications_step_title: "ブラウザ通知をオンにする",
    notifications_step_desc:
      "このタブがバックグラウンドにあっても、新着メールを通知で受け取れます。",
    notifications_turned_on: "通知がオンになりました",
    notifications_blocked_hint:
      "通知がブロックされています。オンにするには、ブラウザの設定でこのサイトの通知を許可してください。",
    notifications_sample_body: "新着メールが届くと、このような通知が届きます。",
    notification_preview_title: "新着メッセージ",
    notification_preview_body: "受信トレイに新しいメッセージがあります。",
    turn_on: "オンにする",
    addresses_step_title: "用途別のアドレスを作成",
    addresses_step_desc:
      "仕事、ニュースレター、買い物用に追加のアドレスを作成できます。すべて同じ受信トレイに届きます。",
    address_n: "アドレス {{n}}",
    address_must_begin_end_alphanumeric:
      "メールアドレスは英字または数字で始まり、英字または数字で終わる必要があります。",
    addresses_step_check_failed:
      "セキュリティチェックを完了できませんでした。もう一度お試しいただくか、この手順をスキップしてください。",
    custom_domain_step_title: "カスタムドメインでアドレスをパーソナライズ",
    custom_domain_step_desc:
      "自分のドメインのアドレスでメールを送受信できます。",
    custom_domain_own: "所有しているドメインを設定",
    custom_domain_own_desc: "任意のレジストラのドメインを数分で接続できます。",
    custom_domain_new: "新しいドメインを取得",
    custom_domain_new_desc: "Asterを離れずにドメインを検索して購入できます。",
    recovery_email_required_gate_title: "復旧用メールアドレスが必要です",
    recovery_email_required_gate_desc:
      "追加アカウントを作成するには回復用メールアドレスが必要です。これによりすべてのアカウントが保護されます。",
    username_min_length: "3 文字以上で入力してください",
    username_max_length: "40 文字未満で入力してください。",
    username_alphanumeric:
      "英数字とドットが使えます。ドットは先頭・末尾・連続では使用できません。",
    username_not_available:
      "このユーザー名は使用できません。別の名前をお試しください。",
    password_req_length: "8文字以上",
    password_req_uppercase: "大文字1文字",
    password_req_lowercase: "小文字1文字",
    password_req_number: "数字1文字",
    password_max_length_register: "128 文字未満で入力してください。",
    password_invalid_chars: "標準的なキーボード文字のみを使用してください。",
    password_error_length: "パスワードは 8 文字以上にしてください。",
    password_error_length_register: "パスワードは 12 文字以上にしてください。",
    complete_captcha_first:
      "続行するにはセキュリティチェックを完了してください。",
    password_error_uppercase: "大文字を 1 文字以上含めてください。",
    password_error_lowercase: "小文字を 1 文字以上含めてください。",
    password_error_number: "数字を 1 文字以上含めてください。",
    password_hint_length: "12文字以上にしてください",
    password_hint_case: "大文字と小文字の両方を含めてください",
    password_hint_number: "数字を1つ以上含めてください",
    password_hint_confirm: "確認のためもう一度入力してください",
    password_hint_good: "このパスワードは使用できます",
    password_rule_length: "12 文字以上",
    password_rule_case: "大文字と小文字",
    password_rule_number: "数字を 1 文字以上",
    passwords_match: "パスワードが一致しています",
    download_codes_pdf: "PDF としてダウンロード",
    passwords_do_not_match_register:
      "パスワードが一致しません。もう一度入力してください。",
    registration_failed:
      "サインアップが完了せず、アカウントは作成されていません。最初からやり直して、もう一度お試しください。",
    recovery_codes_copied: "リカバリーコードをコピーしました",
    recovery_code_copied: "リカバリーコードをコピーしました",
    click_eye_reveal: "まず目のアイコンをクリックしてコードを表示してください",
    continue_without_download: "ダウンロードせずに続行",
    please_enter_recovery_email:
      "リカバリーメールを入力してください。パスワードを忘れた場合に、アカウントへのアクセスを回復するために使用できます。",
    please_enter_valid_email:
      "有効なメールアドレスを入力してください（例: name@example.com）。",
    recovery_email_conflict:
      "このアドレスはすでに上限の20件のAsterアカウントで使われています。別のアドレスを使ってください。",
    failed_save_recovery_email:
      "復旧用メールアドレスを保存できませんでした。もう一度お試しください。現在の復旧の設定は変更されていません。",
    recovery_phrase_title: "リカバリーフレーズを保存してください",
    recovery_phrase_desc:
      "この12個の単語は、パスワードを忘れた場合にアカウントとすべての暗号化されたメールを完全に復元できる唯一の手段です。順番どおりに書き留めて、オフラインの安全な場所に保管してください。",
    recovery_phrase_copied: "リカバリーフレーズをコピーしました",
    recovery_phrase_reveal:
      "まず目のアイコンをクリックしてフレーズを表示してください",
    recovery_phrase_saved_checkbox:
      "リカバリーフレーズを安全な場所に保存しました",
    recovery_phrase_skip_warning:
      "リカバリーフレーズがない状態でパスワードを忘れると、暗号化されたメールとエイリアスは永久に失われます。保存せずに続行しますか？",
    recovery_phrase_confirm_title: "リカバリーフレーズの確認",
    recovery_phrase_confirm_desc:
      "フレーズを保存したことを確認するため、正しい単語を選択してください。",
    recovery_phrase_confirm_word_prompt: "単語 {n}",
    recovery_phrase_confirm_error:
      "一致しない単語があります。保存したフレーズを確認して、もう一度お試しください。",
    recovery_phrase_skip_check: "保存済みなので、この確認をスキップする",
    forgot_method_full_restore: "完全復元",
    forgot_method_access_only: "アクセスのみ",
    forgot_method_phrase_title: "リカバリーフレーズを使用する",
    forgot_method_phrase_desc:
      "12単語のフレーズを入力してください。すべてのメール、エイリアス、設定が復元されます。",
    forgot_method_code_title: "リカバリーコードを使用する",
    forgot_method_code_desc:
      "ASTER リカバリーコードのいずれかを入力してください。すべてのメール、エイリアス、設定が復元されます。",
    forgot_method_email_title: "リセットリンクをメールで受け取る",
    forgot_method_email_desc:
      "アカウントへのアクセスを取り戻します。リセット前の暗号化されたメールは、後でフレーズまたはコードが見つからない限り、再び読むことはできません。",
    phrase_recovery_failed:
      "このフレーズはこのアカウントと一致しません。単語とメールアドレスを確認してください。",
    reset_second_factor_title: "本人確認",
    reset_second_factor_description:
      "このアカウントは 2 段階認証を使用しています。パスワードをリセットする前に、2 つ目の認証要素を確認してください。",
    reset_second_factor_backup_description:
      "続行するには、バックアップコードのいずれかを入力してください。",
    reset_second_factor_key_description:
      "続行するには、このアカウントに登録されているセキュリティキーまたはパスキーを使用してください。",
    reset_second_factor_use_key: "代わりにセキュリティキーを使用する",
    reset_second_factor_use_key_button: "セキュリティキーで続行",
    no_ads_no_tracking: "広告なし、トラッキングなし",
    use_8_characters: "8文字以上を使用してください",
    try_12_characters: "より良いセキュリティのために12文字以上をお試しください",
    mix_case: "大文字と小文字を混ぜてください",
    add_numbers: "数字を追加してください",
    password_weak: "弱い",
    password_fair: "普通",
    password_good: "良い",
    password_strong: "強い",
    please_enter_email_address: "メールアドレスを入力してください。",
    please_enter_recovery_code: "リカバリーコードを 1 つ入力してください。",
    invalid_recovery_code:
      "そのコードはこのアカウントと一致しません。保存した一覧と照らし合わせて、もう一度入力してください。スペースや大文字・小文字は区別されません。",
    recovery_locked_out:
      "このアカウントでは復元の試行が多すぎました。{{time}}後に再度お試しください。コードはどれも使用されていないため、すべて残っています。",
    invalid_backup_code:
      "このバックアップコードは一致しません。各コードは1回だけ使えるため、リストの次の未使用コードをお試しください。",
    new_password_placeholder: "新しいパスワード",
    confirm_password_placeholder: "パスワードの確認",
    email_address_placeholder: "メールアドレス",
    recovery_failed:
      "アカウントを復旧できませんでした。最初からやり直して、もう一度お試しください。アカウントは変更されていません。",
    add_special_characters: "特殊文字を追加してください（!@#$%）",
    recovery_code_retired:
      "この復旧コードは、現在は使えない古いセットのものです。最新のセットのコードを入力してください。",
    recovery_backup_older:
      "この復元コードで開けるバックアップは、アカウントの鍵より古いものです。最新のセットのコードを入力してください。",
    recovery_codes_start_with_aster:
      "リカバリーコードは ASTER-XXXX-XXXX-XXXX-XXXX の形式です。以前のコードは ASTER-XXXX-XXXX-XXXX の形式です。コードを確認して、もう一度入力してください。",
    verifying_recovery_code: "リカバリーコードを確認中...",
    recovery_session_expired:
      "このリカバリーセッションは終了しました。もう一度リカバリーを開始してください。アカウントは変更されていません。",
    recovery_code_incomplete:
      "このコードは文字が不足しています。保存したリストに記載されているとおりにコード全体を入力してください。",
    recovery_already_finished:
      "このリカバリーはすでに完了しています（別のウインドウで完了した可能性があります）。新しいパスワードでサインインするか、別のリカバリーコードを入力してください。",
    recovery_enter_address: "Aster のアドレスを入力してください。",
    recovery_password_changed: "新しいパスワードが設定されました。",
    recovery_codes_lost_body:
      "このページが再読み込みされたため、新しいリカバリーコードは再表示できません。サインイン後、セキュリティ設定で新しいリカバリーコードを作成してください。",
    recovering_account_data: "アカウントデータを復旧中...",
    generating_new_encryption_keys: "新しい暗号化キーを生成中...",
    creating_new_recovery_codes: "新しいリカバリーコードを作成中...",
    encrypting_vault_new_password: "新しいパスワードで保管庫を暗号化中...",
    creating_new_recovery_backup: "新しい復旧バックアップを作成中...",
    saving_new_credentials: "新しい認証情報を保存中...",
    recover_your_account: "アカウントの復旧",
    enter_email_associated:
      "復旧したいアカウントのアドレスを入力してください。",
    back_to_sign_in: "サインインに戻る",
    email_me_reset_link: "リセットリンクをメールで送信",
    reset_link_sent_title: "メールを確認してください",
    resend_reset_link: "リンクを再送信",
    reset_link_sent_desc:
      "このアカウントに確認済みのリカバリーメールがある場合、Asterがリセット用のリンクを送信しました。リンクは30分で期限切れになります。メールが見つからない場合は、迷惑メールフォルダを確認してください。",
    sending_reset_link: "リセットリンクを送信中...",
    reset_your_password: "パスワードをリセット",
    reset_choose_new_password:
      "アカウントの新しいパスワードを選択してください。",
    reset_current_password: "現在のパスワード",
    reset_current_password_keeps_keys:
      "現在のパスワードを入力すると、暗号鍵はそのまま保持され、メールも引き続き読めます。わからない場合は、代わりに復元コードを使用してください。",
    reset_current_password_required:
      "現在のパスワードを入力するか、代わりに復元コードを使用してください。",
    reset_legacy_login_salt:
      "現在のパスワードで以前のメールを保持するには、以前に Aster を使用したデバイスでこのリセットリンクを開いてください。それができない場合は、代わりに復元コードを使用してください。",
    reset_lost_everything: "パスワードと復元コードを紛失しました",
    reset_remember_password: "パスワードを覚えています",
    reset_lost_everything_warning:
      "パスワードまたは復元コードがないと、Aster は暗号鍵のロックを解除できません。リセットすると新しい鍵が作成され、後で以前のパスワードまたは復元コードが見つからない限り、既存のメールは読めなくなります。",
    reset_lost_everything_confirm:
      "既存のメールが読めなくなることを理解しました",
    reset_lost_everything_confirm_required:
      "パスワードなしでリセットするには、既存のメールが読めなくなることを理解したことを確認してください。",
    reset_current_password_optional: "現在のパスワード（任意）",
    reset_current_password_hint:
      "現在のパスワードを覚えている場合はここに入力すると、サインイン直後から以前のメールを利用できます。空欄のままにした場合は、後からリカバリーコードで以前のメールのロックを解除できます。",
    reset_unlocking_earlier_mail: "以前のメールのロックを解除しています...",
    reset_use_recovery_code: "代わりにリカバリーコードを使用",
    reset_new_codes_desc:
      "これらのコードを安全な場所に保存してください。古いコードも保管してください。そのうちの1つで、サインイン後に以前のメールのロックを解除できます。",
    reset_invalid_or_expired:
      "このリセットリンクは無効か、期限が切れています。新しいリンクをリクエストしてください。",
    request_new_reset_link: "新しいリセットリンクをリクエスト",
    set_new_password: "新しいパスワードを設定",
    resetting_password: "パスワードをリセット中...",
    enter_recovery_code: "リカバリーコードを入力",
    enter_recovery_code_desc:
      "アカウント作成時に保存したリカバリーコードのいずれかを入力してください。",
    create_new_password: "新しいパスワードを作成",
    choose_strong_password: "アカウントの強力なパスワードを選択してください",
    recovering_your_account: "アカウントを復旧中",
    please_dont_close:
      "Aster がアカウントを復旧している間は、このウィンドウを閉じないでください。",
    save_new_recovery_codes: "新しいリカバリーコードを保存してください",
    old_codes_invalidated:
      "以前のリカバリーコードは使えなくなりました。このウィンドウを閉じる前に、新しいセットを安全な場所に保存してください。",
    n_recovery_codes: "{{count}}個のリカバリーコード",
    recovery_code_already_used:
      "このコードはすでに使用されています。各コードは1回だけ使えるため、保存したリストから別のコードを入力してください。",
    recovery_code_replaced:
      "このコードは置き換え済みの古いセットのものです。最新の保存したリストからコードを入力してください。",
    try_another_way: "別の方法を試す",
    recovery_email_label: "Aster のアドレス",
    recovery_domain_hint: "アカウントのドメインを選択してください。",
    recovery_code_label: "リカバリーコード",
    recovery_code_hint:
      "各コードは 1 回だけ使えます。コードの形式は ASTER-XXXX-XXXX-XXXX-XXXX です。以前のコードは ASTER-XXXX-XXXX-XXXX の形式です。",
    change_account: "別のアドレスを使う",
    change_account_desc: "別の Aster アカウントを復元します。",
    support_step_title: "サポートに問い合わせる",
    support_step_desc:
      "Aster は暗号化されたデータを読み取れないため、リカバリーコードまたは復旧用メールなしで解除できる人はいません。サポートがアカウントを確認し、次の手順を案内します。",
    support_email_action: "サポートにメールする",
    support_help_center: "ヘルプセンターを開く",
    other_ways_title: "リカバリー方法を選択",
    other_ways_desc: "アカウントに戻る方法を選択してください。",
    other_way_code_title: "リカバリーコードを使う",
    other_way_code_desc: "保存したコードのいずれかを入力します。",
    other_way_email_title: "リカバリーメールでリセットする",
    other_way_email_desc:
      "Asterがリカバリーメールにリンクを送信し、新しいパスワードを選択できるようにします。",
    other_way_none_title: "どれも持っていない",
    other_way_none_desc:
      "サポートにお問い合わせください。次の手順をご案内します。",
    reset_account_title: "リカバリーメールでリセットする",
    reset_account_desc:
      "Asterがリカバリーメールにリンクを送信します。リンクを開いて新しいパスワードを選択してください。以前のメールは、リカバリーコードまたは以前のパスワードでロックを解除するまで暗号化されたままです。",
    send_reset_link: "リセットリンクを送信",
    print_codes: "印刷",
    codes_copied: "コードをコピーしました。",
    i_saved_these_codes: "これらのコードを保存しました",
    recovered_account_address:
      "アカウントのアドレスは {{address}} です。サインインにはこのアドレスを使用してください。",
    review_security_title: "セキュリティを確認する",
    review_security_desc: "パスワードが変更され、アカウントが復元されました。",
    review_devices_signed_out: "他のデバイスからログアウトしました。",
    review_two_step_off: "2 段階認証はオフです。",
    review_turn_on: "オンにする",
    review_recovery_email_kept: "リカバリーメールは設定されたままです。",
    review_no_recovery_email: "リカバリーメールはありません。",
    review_add: "追加",
    recovery_previous_password_placeholder: "以前のパスワードを入力",
    recovery_previous_password_body:
      "暗号鍵は、今回のリセット前に使用していたパスワードで引き続き保護されています。メールを読める状態に保つには、その以前のパスワードを入力してください。鍵は変わらず、今後は新しいパスワードで保護されます。",
    recovery_previous_password_required:
      "以前のパスワードを入力するか、「覚えていません」を選択してください。",
    recovery_previous_password_incorrect:
      "そのパスワードでは暗号鍵のロックを解除できません。確認してもう一度お試しください。",
    recovery_previous_password_forgot: "覚えていません",
    recovery_previous_password_use: "以前のパスワードを入力する",
    recovery_previous_password_skipped_warning:
      "新しい暗号鍵が作成されるため、これから届くメールは読むことができます。以前のメールは、「データを復元」を選択して以前のパスワードを入力するまでロックされたままです。",
    older_recovery_backup_title: "このリカバリーバックアップを使用しますか？",
    older_recovery_backup_message:
      "サーバー上のリカバリーバックアップは、このデバイスで最後に保存したものより古い可能性があります。古いバージョンのアプリでリカバリーコードを作成したり、パスワードをリセットしたりした場合に、このような状態になることがあります。続けると、すべてのデバイスでこのバックアップのキーが使用され、新しいメッセージの一部が開けない場合があります。これらの操作をしていない場合や、よくわからない場合は、「キャンセル」を選択してサポートにお問い合わせください。",
    older_recovery_backup_confirm: "このバックアップを使用",
    older_recovery_backup_refused:
      "サーバー上のリカバリーバックアップは、このデバイスで最後に保存したものより古いものです。サポートにお問い合わせください。",
    review_keys_left_locked:
      "アカウントに新しい暗号鍵が設定されました。以前のメールを読むには、バナーの「データを復元」を選択し、以前のパスワードを入力してください。",
    review_codes_left: "リカバリーコードは残り {{count}} 個です。",
    review_codes_left_other: "リカバリーコードは残り {{count}} 個です。",
    import_mail_step_title: "メールを一緒に持ってくる",
    import_mail_step_desc:
      "別のアカウントのメッセージを Aster に移行します。アップロードしたファイルはデバイス上で暗号化され、接続したアカウントのメールは保存前に Aster のサーバーで暗号化されます。",
    import_mail_skip: "空の受信トレイで始める",
    import_mail_privacy_note: "後から設定で取り込むこともできます。",
    password_reset_successful: "パスワードがリセットされました",
    account_recovered_sign_in:
      "新しいパスワードでサインインしてください。サインイン後、リカバリーコードまたは以前のパスワードで以前のメールのロックを解除できます。",
    check_your_inbox: "受信トレイを確認してください",
    generating_encryption_keys: "暗号化キーを生成中...",
    creating_identity_keypair: "IDキーペアを作成中...",
    creating_signed_prekey: "署名済み事前キーを作成中...",
    generating_recovery_codes: "リカバリーコードを生成中...",
    encrypting_key_vault: "キー保管庫を暗号化中...",
    creating_recovery_backup: "復旧バックアップを作成中...",
    preparing_pgp_key: "PGPキーを準備中...",
    creating_your_account: "アカウントを作成中...",
    setup_taking_longer:
      "通常より時間がかかっています。アカウントの設定が完了するまで、このページを開いたままにしてください。",
    by_continuing: "続行すると、以下に同意したことになります",
    copyright: "© {{year}} Aster Communications Inc.",
    display_name_optional: "表示名（任意）",
    compare_all_features: "すべての機能を比較",
    encryption_keys_local:
      "秘密鍵は保存される前にこのデバイス上でパスワードを使って暗号化されるため、Aster が読み取ることはできません。",
    optional_backup_email_desc:
      "他のプロバイダーの復旧用メールを追加してください。これは任意ですが、アカウント復旧のために推奨されます。",
    verification_email_sent_to_desc:
      "{{email}}に確認リンクを送信しました。リンクをクリックして確認してください。",
    waiting_for_verification: "確認を待っています...",
    resend_verification_email: "確認メールを再送信",
    resend_in_seconds: "{{seconds}}秒後に再送信",
    skip_verification: "確認をスキップ",
    recovery_email_required_notice:
      "スパム防止のため復旧用メールアドレスが必要です。",
    abuse_flagged_message:
      "セキュリティシステムにより、現在このネットワークからの新規登録は停止されています。誤りだと思われる場合は、hello@aster.me までご連絡ください。",
    abuse_blocked_device:
      "この端末では、作成できる Aster アカウントの上限に達しています。心当たりがない場合は、参照番号を添えて hello@aster.me にお問い合わせください。",
    abuse_blocked_network:
      "セキュリティシステムにより、現在このネットワークからの新規登録は一時停止されています。時間をおいてもう一度お試しいただくか、別のネットワークに切り替えるか、VPN をオフにしてください。誤りだと思われる場合は、hello@aster.me までご連絡ください。",
    abuse_blocked_proof:
      "ブラウザがセキュリティチェックを完了できませんでした。アプリを更新するかページを再読み込みしてから、もう一度お試しください。繰り返し発生する場合は、hello@aster.me までご連絡ください。",
    abuse_blocked_risk:
      "セキュリティシステムでこの登録を確認できませんでした。確認をご希望の場合は、参照番号を添えて hello@aster.me にお問い合わせください。",
    abuse_block_reference: "参照番号: {{reference}}",
    install_limit_title:
      "このデバイスで作成できるアカウント数の上限に達しました",
    install_limit_body:
      "各デバイスで作成できる無料アカウントの数には上限があり、このデバイスはその上限に達しています。続けるには、お持ちのアカウントにサインインするか、いずれかのアカウントをアップグレードしてアカウントを追加してください。",
    install_limit_sign_in: "サインイン",
    install_limit_upgrade: "アップグレード",
    setup_address_available: "このアドレスは使用できます",
    setup_address_taken: "このアドレスはすでに使われています",
    setup_alias_available: "このエイリアスは使用できます",
    setup_alias_taken: "このエイリアスはすでに使われています",
    setup_name_label: "表示名",
    setup_source_title: "以前のメールをインポートしますか？",
    setup_source_question: "これまでのメールを Aster に移せます。",
    setup_source_other: "その他",
    setup_source_new: "新しく始めたい",
    setup_source_old_placeholder: "name@example.com",
    setup_source_old_address: "以前のメールアドレス",
    setup_source_private: "お使いの端末上で確認します。",
    setup_guide_skip: "やり方はわかっています",
    setup_guide_show: "手順を見る",
    setup_guide_open: "{{provider}} を開く",
    setup_guide_next: "次へ",
    setup_guide_step: "ステップ {{current}}/{{total}}",
    setup_guide_two_title: "2 段階認証プロセスを有効にする",
    setup_guide_two_body: "Aster がメールをコピーする前に、Google で有効にする必要があります。すでに有効な場合は「次へ」を選択してください。",
    setup_guide_sign_in: "{{provider}} にログインします",
    setup_guide_two_select: "「2 段階認証プロセスを有効にする」を選択します",
    setup_guide_two_return: "手順に沿って設定し、ここに戻ります",
    setup_guide_code_title: "{{provider}} でコードを取得する",
    setup_guide_code_body: "このコードは「アプリパスワード」と呼ばれます。普段のパスワードを使わずに、Aster がメールをコピーできます。",
    setup_guide_gmail_create: "アプリ名に「Aster」と入力し、「作成」を選択します",
    setup_guide_yahoo_create: "「外部接続」で「アプリパスワードを作成」を選択します",
    setup_guide_yahoo_generate: "「Aster」と入力し、「パスワードを生成」を選択します",
    setup_guide_icloud_open: "「アプリ用パスワード」を選択します",
    setup_guide_icloud_generate: "「アプリ用パスワードを生成」を選択し、「Aster」と入力します",
    setup_guide_copy: "コードをコピーします",
    setup_guide_example: "例: 「{{example}}」",
    setup_guide_missing: "見つからない場合、アカウントでアプリパスワードを使えない可能性があります。代わりにメールファイルを使用できます。",
    setup_guide_export_title: "{{provider}} からメールをダウンロードする",
    setup_guide_export_body: "この手順にはパソコンが必要です。",
    setup_guide_proton_get: "Proton Mail のエクスポートツールをダウンロードして開きます",
    setup_guide_proton_run: "ログインし、「B」と入力して Enter キーを押し、次に「yes」と入力して Enter キーを押します",
    setup_guide_proton_files: "完了したら、そのパソコンの Aster で EML ファイルをインポートします",
    setup_guide_proton_button: "エクスポートツールを入手",
    setup_guide_other_find: "以前のメールの設定で「エクスポート」または「ダウンロード」を探します",
    setup_guide_other_format: "形式を選べる場合は、MBOX または EML を選択します",
    setup_guide_other_choose: "ダウンロードが完了したら、ここでファイルを選択します",
    setup_guide_outlook_body: "Microsoft にログインし、「承諾」を選択してください。Aster が以前のメールをコピーします。",
    setup_bring_title: "以前のメールを移行する",
    setup_bring_old_provider: "以前のプロバイダ",
    setup_bring_sign_in: "{{provider}}でサインイン",
    setup_bring_sign_in_body: "{{provider}}の以前のメールをAsterにコピーします。",
    setup_bring_file: "メールファイルを選択",
    setup_bring_file_body: "{{provider}}から書き出したメール（MBOXまたはEMLファイル）をアップロードします。",
    setup_bring_started: "インポートを開始しました。バックグラウンドで実行されます。",
    setup_bring_storage: "メールは{{total}} GBあります。新しいものから10 GBを先に移行します。残りの{{rest}} GBを移行するにはアップグレードしてください。",
    setup_bring_see_plans: "プランを見る",
    setup_bring_not_now: "今はしない",
    setup_bring_change: "別のプロバイダを選択",
    setup_import_progress: "{{total}}件中{{done}}件をインポート中",
    setup_bring_email: "{{provider}}のアドレス",
    setup_bring_password_hint: "普段のパスワードはここでは使えません。",
    setup_bring_connect: "{{provider}}を接続",
    setup_bring_limit:
      "ご利用のプランでは、これ以上アカウントを接続できません。代わりにメールファイルを選択できます。",
    setup_bring_sign_in_failed: "アカウントを接続できませんでした。もう一度お試しください。",
    setup_bring_password_refused:
      "このパスワードは受け付けられませんでした。アプリパスワードを作成して、ここに貼り付けてください。",
    setup_bring_failed: "接続できませんでした。アドレスとアプリパスワードを確認して、もう一度お試しください。",
    setup_bring_popup: "ブラウザがサインイン画面をブロックしました。ポップアップを許可して、もう一度お試しください。",
    setup_import_starting: "インポートを開始しています",
    setup_import_done: "インポートが完了しました",
    setup_mode_title: "{{provider}}からどのメールを取り込みますか？",
    setup_mode_all: "すべてのメール",
    setup_mode_all_tip: "以前のメールと新着メール。",
    setup_mode_new: "新着メールのみ",
    setup_mode_new_tip: "これから届くメール。",
    setup_mode_done: "{{provider}}に接続しました",
    setup_import_failed: "インポートが停止しました。再開するには、もう一度接続してください。",
    setup_mail_title: "メールを設定する",
    setup_stage_keys: "暗号化キーを作成しています",
    setup_stage_lock: "パスワードで鍵を保護しています",
    setup_stage_inbox: "受信トレイを準備しています",
    setup_mail_subtitle: "おすすめの設定です。自由に変更できます。",
    setup_mail_images: "リモート画像をブロック",
    setup_mail_images_tip: "メールを開いたことが送信者に知られません。",
    setup_mail_notify: "通知",
    setup_mail_notify_tip: "新着メールをお知らせします。",
    setup_mail_conversation: "スレッド表示",
    setup_mail_conversation_tip: "返信は最初のメールとまとめて表示されます。",
    setup_mail_undo: "送信取り消し",
    setup_mail_undo_tip: "送信後に間違いを取り消せます。",
    setup_mail_seconds: "{{count}}秒",
    setup_mail_signature: "署名",
    setup_mail_signature_tip: "送信するすべてのメールの末尾に署名を追加します。",
    setup_mail_two_factor: "2段階サインイン",
    setup_mail_two_factor_tip: "ログイン時にコードを確認します。",
    setup_mail_two_factor_now: "今すぐ設定",
    setup_alias_title: "エイリアス",
    setup_alias_count: "{{limit}}件中{{used}}件を使用中",
    setup_alias_help: "エイリアスは、ショップやサイト用の別のアドレスです。",
    setup_alias_own: "自分で作成",
    setup_mail_later: "これらは「設定」でいつでも変更できます。",
    setup_mail_continue: "この設定を使う",
    onboarding_address_label: "Aster アドレス",
    onboarding_address_subtitle:
      "アドレスを選んでください。1 つの Aster アカウントで、すべての Aster サービスを利用できます。",
    install_limit_sign_in_desc: "既存のアカウントを使用します。",
    install_limit_upgrade_desc:
      "有料プランでは、このデバイスでさらにアカウントを作成できます。サインインしてからプランを選んでください。",
    sign_up_temporarily_unavailable:
      "現在、新規登録を一時的にご利用いただけません。数分後にもう一度お試しください。",
    account_created_sign_in_pending:
      "アカウントの準備はできていますが、まだサインインしていません。復元コードを保存してから、続行してサインインしてください。",
    contact_support: "サポートに連絡",
    recovery_email_verified: "復旧用メールアドレスが確認されました",
    recovery_email_verified_desc:
      "復旧用メールアドレスが確認され、アカウントにリンクされました。",
    verification_failed: "メールアドレスを確認できませんでした。",
    verification_failed_desc:
      "このリンクは有効期限が切れたか、無効になっています。アカウント設定から新しい確認メールを送信してください。",
    go_to_inbox: "受信トレイへ",
    end_to_end_encrypted: "エンドツーエンド暗号化",
    browser_login_title: "ブラウザでサインイン",
    browser_login_desc:
      "ブラウザで Aster Mail を開いて設定を表示し、このコードを入力してスマートフォンを連携してください。",
    browser_login_expires_in: "有効期限: ",
    browser_login_generate_new: "新しいコードを生成",
    browser_login_sign_in_password: "代わりにパスワードでサインイン",
    log_in: "サインイン",
    welcome_subtitle:
      "あなたのために暗号化され、他の誰にも読めない、現代のメール。",
    email_copied: "メールをコピーしました",
    pair_device_cancel: "キャンセル",
    pair_device_failed:
      "ペアリングを完了できませんでした。デスクトップアプリから最初からやり直してください。アカウントは変更されていません。",
    device_code_title: "このデバイスをリンク",
    device_code_for_account:
      "{{email}} にサインインするには、そのアカウントでこのコードを承認してください。別のアカウントで承認すると、その別のアカウントにサインインします。",
    device_code_any_account:
      "このコードを承認したアカウントにサインインします。",
    device_code_instruction:
      "app.astermail.org/link-device でこのコードを入力してアカウントをリンクしてください。",
    device_code_copy: "コードをコピー",
    device_code_open_browser: "ブラウザを開く",
    device_code_expired: "このコードは有効期限が切れました。",
    device_code_expired_description:
      "このコードは有効期限が切れました。デスクトップアプリから新しいコードを取得してください。",
    device_code_get_new: "新しいコードを取得",
    device_code_waiting: "確認を待っています",
    device_code_expires_in: "有効期限",
    link_device_title: "デバイスをリンク",
    link_device_enter_code:
      "リンクするアプリに表示されているリンクコードを入力してください。",
    link_device_code_placeholder: "XXXX-XXXX",
    link_device_verify_button: "続行",
    link_device_confirm_prompt: "このデバイスをアカウントにリンクしますか？",
    link_device_confirm_button: "デバイスをリンク",
    link_device_confirming: "デバイスをリンク中...",
    link_device_cancel: "キャンセル",
    link_device_desktop: "新しいデバイス",
    link_device_extension: "ブラウザ拡張機能",
    link_device_extension_grant_notice:
      "リンクすると、{{device}} の Aster Companion が {{email}} のアドレスとエイリアスにアクセスできるようになり、ウェブサイトへの入力や新しいエイリアスの作成ができます。",
    device_fingerprint: "デバイスのフィンガープリント",
    device_fingerprint_copy: "デバイスのフィンガープリントをコピー",
    link_device_grant_notice:
      "リンクすると、{{device}} のアプリが {{email}} に完全にアクセスできるようになります。メールと暗号鍵も含まれます。",
    link_device_own_device_warning:
      "ご自身のデバイスの Aster アプリでこの操作を開始した場合にのみ続行してください。このコードをほかの人から受け取った場合は、デバイスをリンクしないでください。",
    link_device_fingerprint_enter:
      "リンクするアプリに表示されているデバイスのフィンガープリントを入力してください。アプリによっては確認コードと表示されます。",
    link_device_fingerprint_placeholder: "XXXX XXXX XXXX XXXX XXXX",
    link_device_fingerprint_mismatch:
      "このリンクコードのデバイスと一致しません。リンクするアプリの表示と 1 文字ずつ比べてから、もう一度お試しください。それでも一致しない場合は、デバイスをリンクしないでください。",
    link_device_fingerprint_link_mismatch:
      "このページを開いたリンクは、このリンクコードとは別のデバイスのものであるため、ここではデバイスをリンクできません。リンクするアプリで新しいコードを取得して、もう一度お試しください。",
    link_device_update_required:
      "リンクする端末で Aster をアップデートしてから、もう一度お試しください。",
    link_device_update_desktop:
      "アプリに表示されない場合は、アプリで「このデバイスを確認」を選択してください。このオプションがない場合は、アプリをアップデートしてから、もう一度お試しください。",
    device_code_fingerprint_required_hint:
      "デバイスをリンクする前に、ブラウザでこのデバイスのフィンガープリントの入力が求められます。",
    device_code_verify_toggle: "このデバイスを確認",
    link_device_fingerprint_hint:
      "新しいデバイスに表示されている確認コードを入力してください。デスクトップアプリでは、「このデバイスを確認」を選択すると表示されます。",
    link_device_fingerprint_incomplete:
      "デバイスをリンクするには、新しいデバイスの確認コードをすべて入力してください。",
    device_code_fingerprint_hint:
      "このデバイスをリンクするには、すでにサインインしているデバイスでこのコードを入力してください。",
    link_device_change_account: "アカウントを切り替える",
    link_device_choose_account: "アカウントを選択",
    link_device_choose_account_description: "新しいデバイスをリンクします",
    link_device_choose_account_note:
      "暗号鍵は、デバイス間で転送される間も暗号化されたままです。",
    link_device_use_another_account: "別のアカウントを使用",
    link_device_use_this_account: "このアカウントを使用",
    link_device_other_accounts: "別のアカウントに切り替える",
    hub_accounts_or_password: "またはパスワードでサインイン",
    hub_account_password_required: "パスワードが必要です",
    hub_account_link_failed:
      "このアカウントで続行するには、パスワードを入力してください。",
    link_device_success: "デバイスがリンクされました",
    link_proof_title: "もう一方のデバイスのコードを入力",
    link_proof_description:
      "このデバイスを承認すると、もう一方のデバイスに 16 文字のコードが表示されます。アカウントのキーがそのデバイスから届いたことを確認するには、ここにコードを入力してください。",
    link_proof_label: "確認コード",
    link_proof_mismatch:
      "コードが一致しません。もう一方のデバイスのコードを確認して、もう一度お試しください。それでも一致しない場合は、「新しいコードを取得」を選択して最初からやり直してください。",
    link_proof_none: "もう一方のデバイスにコードが表示されなかった",
    link_proof_skip_title: "コードなしで続けますか？",
    link_proof_skip_description:
      "以前のバージョンの Aster Mail ではコードが表示されません。コードがない場合、アカウントのキーがもう一方のデバイスから届いたことをこのアプリで確認できません。もう一方のデバイスにエラーまたはコードが表示された場合、新しいデバイスのサインインが自動的に完了すると表示された場合、または最新バージョンの Aster Mail を使用している場合は、続行しないでください。代わりに、戻って「新しいコードを取得」を選択してください。",
    link_proof_opened_hint:
      "もう一方のデバイスにコードが表示されなかった場合は、「新しいコードを取得」を選択してください。その後、このアプリからブラウザを開かずに、もう一方のデバイスで新しいコードを手動で入力してください。",
    link_proof_skip_confirm: "コードなしで続ける",
    link_proof_approver_hint:
      "新しいデバイスでコードを求められたら、このコードを入力してください。コードを求められない場合、このコードは必要ありません。新しいデバイスのサインインが完了するまで、このページを開いたままにしてください。",
    link_proof_approver_failed:
      "新しいデバイスでコードを求められた場合は、そのデバイスで続行しないでください。新しいデバイスで「新しいコードを取得」を選択してから、もう一度リンクしてください。",
    link_proof_automatic:
      "新しいデバイスのサインインは自動的に完了します。コードを求められた場合は、そのデバイスで「新しいコードを取得」を選択して最初からやり直してください。",
    link_device_success_description:
      "デバイスがリンクされました。このタブを閉じることができます。",
    link_device_invalid_code:
      "リンクコードは 8 文字です。コードを確認して、もう一度お試しください。",
    link_device_expired_code:
      "このコードは期限切れか、一致しませんでした。リンクするアプリに表示されている現在のコードを使用してください。",
    link_device_failed:
      "デバイスをリンクできませんでした。最初からやり直して、もう一度お試しください。アカウントは変更されていません。",
    link_keys_locked_title: "キーリングがロックされています",
    link_keys_locked_description:
      "Aster Mail はこのデバイスの鍵をシステムのキーリングに保存していますが、キーリングを開けません。キーリングのロックを解除してから、もう一度お試しください。",
    link_device_again: "このデバイスをもう一度リンク",
    link_keys_no_keyring_title: "利用できるキーリングがありません",
    link_keys_no_keyring_description:
      "Aster Mail はこのデバイスの鍵を保護するためにシステムのキーリングを必要としますが、保存できません。キーリングが設定され、ロックが解除されていることを確認してから、もう一度お試しください。Linux では、Secret Service を有効にした GNOME Keyring、KWallet、または KeePassXC を使用してください。",
    link_keys_failed_title: "このデバイスの鍵を準備できていません",
    link_keys_failed_description:
      "Aster Mail はこのデバイスのリンクに必要な鍵を準備できません。もう一度お試しください。繰り返し発生する場合は、下の参照コードを添えてサポートにお問い合わせください。",
    link_code_offline_title: "Aster Mail に接続できません",
    link_code_offline_description:
      "このデバイスはリンクコードを取得するために接続できません。インターネット接続を確認してから、もう一度お試しください。",
    link_code_rate_limited_title: "試行回数が多すぎます",
    link_code_rate_limited_description:
      "1 分待ってから、もう一度お試しください。",
    link_code_failed_title: "リンクコードを取得できません",
    link_code_failed_description:
      "Aster Mail は現在このデバイスのコードを作成できません。もう一度お試しください。繰り返し発生する場合は、下の参照コードを添えてサポートにお問い合わせください。",
    link_device_try_again:
      "うまくいきませんでした。最初からやり直して、もう一度お試しください。",
    trust_this_device_30_days: "このデバイスを 30 日間信頼する",
    passkey_sign_in: "パスキーでサインイン",
    use_another_method: "別の確認方法を使用",
    webauthn_not_supported:
      "このブラウザはセキュリティキーに対応していません。別のブラウザをお試しいただくか、パスワードでサインインしてください。",
    username_taken_during_signup:
      "登録中にこのアドレスは使用されました。続行するには別のユーザー名を選んでください。",
    username_check_rate_limited:
      "確認したアドレスが多すぎます。しばらくしてからもう一度お試しください。",
    username_in_use:
      "このユーザー名はすでに使用されています。別のものをお試しください。",
    plan_selection_title: "プランを選択",
    plan_selection_subtitle:
      "ご希望のプランをお選びください。いつでも変更またはキャンセルできます。",
    plan_continue_as_free: "無料のまま続ける",
    academic_offer_sent:
      "{{ email }} に認証リンクを送信しました。クリックすると設定の「請求」に割引コードが表示されます。",
    academic_offer_headline: "学生・ジャーナリストの方へ",
    academic_offer_subline:
      "Star・Nova・Supernovaが1年間30%オフ。学生の方は大学メールを入力すると認証リンクをお送りします。",
    academic_offer_cta: "認証リンクを送信",
    academic_offer_not_now: "今はしない",
    academic_offer_journalist_link: "ジャーナリストです",
    academic_offer_student_link: "学生です",
    academic_offer_sent_title: "受信箱を確認",
    academic_offer_continue: "続ける",
    academic_offer_j_step1: "アカウント作成を完了する",
    academic_offer_j_step2:
      "記者証・スタッフページ・署名記事のリンクを添えて hello@astermail.org へメール",
    academic_offer_j_step3: "30%オフのコードが設定の「請求」に表示されます",
    plan_star_description:
      "より多くのストレージ、より多くのエイリアス、最大5つのカスタムドメイン。",
    plan_nova_description:
      "より多くのストレージ、カスタムドメイン、無制限のエイリアス。",
    plan_supernova_description: "最大ストレージ、すべて無制限、専用サポート。",
    plan_duo_description:
      "2人で共有できる暗号化ストレージと、まとめて1つの請求。",
    plan_family_description:
      "最大6人で共有できる暗号化ストレージと、まとめて1つの請求。",
    plan_starter_description:
      "日常的な個人利用に十分なストレージとエイリアス。",
    plan_pro_description: "パワーユーザー向けの大容量ストレージとエイリアス。",
    plan_view_full_features: "機能一覧を見る",
    plan_footer_reassurance:
      "すべてのプランにゼロアクセス暗号化、広告なし、30 日間の返金保証が含まれています。いつでも変更またはキャンセルできます。",
    plan_recommended: "おすすめ",
    plan_select: "選択",
    plan_loading: "プランを読み込み中...",
    verification_success_title: "メールが確認されました",
    verification_success_desc:
      "復旧用メールアドレスが確認されました。このタブを閉じて別のウィンドウに戻ることができます。",
    close_this_tab: "このタブを閉じる",
    last_updated: "最終更新：{{date}}",
    backup_email_placeholder: "backup@email.com",
    remove_photo: "写真を削除",
    captcha_load_failed:
      "セキュリティチェックを読み込めませんでした。接続状況やコンテンツブロッカーを確認して、もう一度お試しください。",
    academic_verified_signin_note:
      "学生であることを確認しました。サインインすると、お支払い時に 30% の割引が適用されます。",
    academic_failed_signin_note:
      "この確認リンクは期限切れか、すでに使用されています。サインインして、請求設定から新しいリンクを申請してください。",
    link_device_upgrade_required_toast:
      "Bridge デバイスの連携には Star 以上のプランが必要です。アップグレードして続けてください。",
    link_device_upgrade_title:
      "このデバイスを連携するにはアップグレードが必要です",
    link_device_upgrade_description:
      "デスクトップ版 Bridge をアカウントに接続するには Star 以上のプランが必要です。下からプランを選択すると、お支払い後にデバイスが連携されます。",
    link_device_already_linked:
      "このデバイスは別のアカウントに連携済みです。先にそちらで連携を解除してから、もう一度お試しください。",
    link_device_rate_limited:
      "試行回数が多すぎます。1 分ほど待ってから、もう一度お試しください。",
    link_device_account_suspended:
      "このアカウントは停止中のため、現在は新しいデバイスを連携できません。サポートにお問い合わせください。",
    link_device_step_up_canceled:
      "本人確認を閉じたため、デバイスはまだリンクされていません。リンクするには、もう一度「デバイスをリンク」を選択してください。",
    plan_academic_discount_note:
      "メールアドレスの確認が済むと、お支払い時に 30% の割引が自動で適用されます。",
    plan_referral_discount_note: "紹介割引はお支払い時に自動で適用されます。",
    plan_referral_discount_percent_note:
      "{{percent}}% の紹介割引は下に適用済みです。",
    academic_verified_title: "確認が完了しました",
    academic_verified_body:
      "30% の学割が確定しました。プラン画面を開いています...",
    academic_verified_continue: "プランを選ぶ",
    academic_offer_sending_title: "確認リンクを送信しています",
    academic_offer_sending_body:
      "30% 割引の確認リンクを {{ email }} に送信しています。",
    offer_welcome_badge_student: "学割 30%",
    offer_welcome_badge_journalist: "ジャーナリスト割引 30%",
    offer_welcome_headline: "30% 割引を受け取る",
    offer_welcome_subline_student:
      "無料アカウントを作成し、学生用メールアドレスを確認すると、12 か月間どの有料プランも 30% 割引になります。",
    offer_welcome_subline_journalist:
      "無料アカウントを作成し、報道関係者であることを確認すると、12 か月間どの有料プランも 30% 割引になります。",
  },
  passkeys: {
    window_prompt_title: "新しいウィンドウで続行",
    window_prompt_message:
      "このブラウザでは、このページでパスキーを使用できません。完了するには、app.astermail.org の Aster Mail ウィンドウで続行してください。",
    relay_title: "パスキーで確認",
    relay_body:
      "{{app}} がパスキーまたはセキュリティキーでの確認を求めています。{{app}} でこの操作を始めた場合にのみ続行してください。",
    relay_unavailable:
      "パスキーを使うには、Aster アプリからこのウィンドウを開いてください。このウィンドウは閉じてかまいません。",
    relay_done: "このウィンドウは閉じてかまいません。",
    passkey_setup_cancelled: "パスキーの設定をキャンセルしました。",
    security_key_not_found:
      "認証がキャンセルされたか、このデバイスで利用できる認証機能がありません。",
    no_platform_authenticator:
      "このデバイスでは Windows Hello が設定されていません。Windowsの設定 > アカウント > サインインオプション に移動して、PIN、指紋認証、または顔認証を追加してください。",
    saved_to_password_manager:
      "パスキーをパスワードマネージャーに保存しました。代わりにWindows Helloを使用するには、パスワードマネージャーのダイアログが表示されたら閉じてください。",
    passkey_hint:
      "Windows Hello、Face ID、またはTouch IDを使用します。パスワードマネージャーが開いた場合は、そこに保存するか、拡張機能を一時停止してWindows Helloを直接使用できます。",
    security_key_hint:
      "Windows Hello、YubiKey、またはパスワードマネージャーを使用して第2要素を追加します。",
    section_title: "パスキーとセキュリティキー",
    section_description:
      "パスキーを使うと、デバイスの生体認証や PIN ですばやく安全にサインインできます。セキュリティキーは、デバイスの認証機能を 2 番目の要素として使います。",
    add_passkey: "パスキーを追加",
    add_security_key: "セキュリティキーを追加",
    no_passkeys: "登録されたパスキーやセキュリティキーはありません",
    passkey_badge: "パスキー",
    security_key_badge: "セキュリティキー",
    registered: "追加日",
    last_used: "最終使用",
    never_used: "未使用",
    remove: "削除",
    delete_passkey_title: "パスキーを削除しますか？",
    delete_passkey_description:
      "「{{name}}」はアカウントから削除されます。今後このパスキーでサインインできなくなります。",
    delete_security_key_title: "セキュリティキーを削除しますか？",
    other_devices_signed_out:
      "Aster はほかのデバイスからサインアウトしました。再び使うには、サインインしてセキュリティキーで確認してください。",
    remove_last_key_step_up_title: "最後のセキュリティキーを削除しますか？",
    remove_last_key_step_up_description:
      "これはアカウントに残る最後の 2 要素です。削除するには、パスワードを入力してください。",
    delete_security_key_description:
      "「{{name}}」はアカウントから削除されます。今後は第二要素として使用できなくなります。",
    removed: "パスキーを削除しました",
    register_success: "パスキーを登録しました",
    registering: "登録中…",
    not_supported:
      "お使いのブラウザはパスキーに対応していません。Chrome、Safari、Firefox などの新しいブラウザをお試しください。",
    sign_in_with_passkey: "パスキーでサインイン",
    authenticating: "認証中…",
    vault_needs_password:
      "初回のみ、保管庫を復号するためにパスワードを入力してください。",
    unnamed_passkey: "パスキー",
    unnamed_security_key: "セキュリティキー",
    rename: "名前を変更",
    rename_saved: "名前を更新しました",
    rename_unavailable:
      "現在、名前の変更を利用できないため、名前は変更されませんでした。後でもう一度お試しください。",
    name_not_saved:
      "キーは追加されましたが、名前は保存されませんでした。名前の変更が利用できるようになったら、後で名前を付けられます。",
  },
  errors: {
    sending_limited: "送信が制限されています",
    sending_limited_body: "通常とは異なるアクティビティを確認しているため、このアカウントからの送信を制限しています。すべてのメールの閲覧、検索、書き出しは引き続きご利用いただけます。",
    sending_limited_body_verify: "通常とは異なるアクティビティを確認しているため、このアカウントからの送信を制限しています。すべてのメールの閲覧、検索、書き出しは引き続きご利用いただけます。有料プランにアップグレードすると、アカウントが確認され、送信が再び有効になります。",
    sending_limited_verify_action: "アップグレードして確認",
    alias_removed_for_safety: "安全のため削除済み",
    alias_removed_for_safety_body: "このエイリアスは、ほかの人になりすますために使われる可能性があると判断されたため、削除されました。",
    alias_sending_disabled: "このエイリアスからの送信はオフになっています。このエイリアスから送信するには、先に送信をオンにしてください。",
    auth_salt_collision:
      "サーバーが安全でない値を送信したため、サインインを中止しました。何もロック解除されていません。再試行する前にサポートに問い合わせてください。",
    legacy_login_salt_new_device:
      "アカウントのセキュリティ更新を完了するには、以前 Aster を使用したデバイスでサインインしてください。それができない場合は、リカバリーキーでパスワードをリセットしてください。",
    upload_too_large:
      "アップロードするデータが大きすぎます。続けるには、ファイルを削除するか小さくしてからやり直してください。",
    failed_remove_reaction:
      "リアクションを削除できませんでした。もう一度お試しください。",
    cannot_react_own_message: "自分のメッセージにはリアクションできません。",
    cannot_react_draft:
      "下書きや予約送信のメッセージにはリアクションできません。",
    cannot_react_spam_or_trash:
      "迷惑メールまたはゴミ箱のメッセージにはリアクションできません。",
    cannot_react_reply_to:
      "返信先アドレスが設定されたメッセージにはリアクションできません。",
    cannot_react_too_many_recipients:
      "受信者が20人を超えるメッセージにはリアクションできません。",
    cannot_react_bcc: "BCCで受け取ったメッセージにはリアクションできません。",
    cannot_react_too_many_emojis:
      "このメッセージのリアクションは上限に達しています。",
    cannot_react_limit:
      "1件のメッセージに追加できるリアクションは2つまでです。別のリアクションを追加するには、自分のリアクションを1つ削除してください。",
    cannot_react_no_recipient:
      "このメッセージには、リアクションの送信先となる送信者がいません。",
    cannot_react_require_encryption:
      "「暗号化を必須にする」がオンの間は、Aster 以外のユーザーからのメッセージにリアクションできません。",
    failed_send_reaction:
      "リアクションを送信できませんでした。もう一度お試しください。",
    reactions_disabled: "設定でリアクションが無効になっています。",
    pending_email_verification:
      "メールを確認し、認証リンクをクリックしてこのアカウントを有効化してください。",
    generic: "問題が発生しました。もう一度お試しください。",
    network:
      "サーバーに接続できませんでした。接続を確認して、もう一度お試しください。",
    unauthorized:
      "この操作を行う権限がありません。誤りだと思われる場合は、管理者にお問い合わせください。",
    not_found: "見つかりませんでした。移動または削除された可能性があります。",
    validation: "ハイライトされた項目を確認して、もう一度お試しください。",
    server:
      "サーバー側で問題が発生しました。しばらくしてからもう一度お試しください。",
    timeout:
      "リクエストがタイムアウトしました。接続を確認して、もう一度お試しください。",
    rate_limit:
      "操作の回数が多すぎます。少し待ってからもう一度お試しください。",
    invalid_credentials:
      "メールアドレスまたはパスワードが正しくありません。もう一度試すか、astermail.org/reset でパスワードをリセットしてください。",
    invalid_credentials_new_domain:
      "メールアドレスまたはパスワードが正しくありません。まだ @aster.me に切り替えていない場合は、@astermail.org または @aster.cx のアドレスでサインインしてください。",
    session_expired:
      "セッションが終了しました。続行するには、もう一度サインインしてください。データと下書きはサーバーに保存されています。",
    try_again: "もう一度お試しください。",
    sign_in_domain_unsupported:
      "登録時の astermail.org または aster.cx のアドレスでサインインしてください。独自ドメインのアドレスも同じアカウントに届きます。",
    sign_in_domain_unsupported_new_domain:
      "登録時の aster.me、astermail.org、または aster.cx のアドレスでサインインしてください。独自ドメインのアドレスも同じアカウントに届きます。",
    invalid_username: "3 〜 40 文字のユーザー名を入力してください。",
    enter_password: "続行するには、パスワードを入力してください。",
    password_too_long:
      "このパスワードは長すぎます。短いパスワードを使用してください。",
    account_not_found:
      "その名前のアカウントは見つかりませんでした。スペルを確認するか、astermail.org/reset でパスワードをリセットしてください。",
    login_failed:
      "サインインを完了できませんでした。もう一度お試しください。アカウントはロックされていません。",
    decrypt_failed:
      "そのパスワードでは、このデバイスで鍵を解除できませんでした。もう一度お試しください。繰り返し失敗する場合は、astermail.org/reset でリカバリーコードを使用してください。サーバー上のデータは変更されていません。",
    send_limit_reached:
      "1 日の送信上限に達しました。{{time}} 後にもう一度お試しください。下書きは保存されています。",
    ip_blocked:
      "サインインの失敗回数が多すぎます。{{time}} 待ってから、もう一度お試しください。アカウントはロックされていません。",
    an_error_occurred: "問題が発生しました。もう一度お試しください。",
    failed_to_block_sender:
      "この送信者をブロックできませんでした。もう一度お試しください。",
    failed_to_snooze:
      "このメールをスヌーズできませんでした。もう一度お試しください。メールは受信トレイに残っています。",
    ghost_alias_not_found:
      "このスレッドのゴーストエイリアスが見つかりませんでした。",
    failed_to_resolve_ghost_alias:
      "このスレッドのゴーストエイリアスを読み込めませんでした。もう一度お試しください。",
    ghost_alias_rate_limit:
      "今月分のゴーストエイリアスをすべて使い切りました。追加するには、プランをアップグレードするか、毎月のリセットをお待ちください。",
    ghost_alias_already_exists:
      "このゴーストエイリアスはすでにアカウントに登録されています。",
    failed_to_create_ghost_alias:
      "このゴーストエイリアスを保存できませんでした。もう一度お試しください。ほかのエイリアスは変更されていません。",
    ghost_expiry_extend_only:
      "ゴーストエイリアスの有効期限は延長のみでき、短縮はできません。",
    ghost_expiry_update_failed:
      "有効期限を更新できませんでした。もう一度お試しください。",
    failed_to_activate_ghost_mode:
      "ゴーストモードをオンにできませんでした。もう一度お試しください。",
    wrong_vault_password:
      "そのパスワードではこのデバイスの鍵を解除できませんでした。もう一度お試しください。それでも失敗する場合は、astermail.org/reset でリカバリーコードを使用してください。サーバー上のデータに変更はありません。",
    vault_tampered:
      "このデバイスの暗号化データが Aster の想定と一致しません。改ざんの可能性があります。確認するには、「設定」>「セキュリティ」に移動してください。警告が再び表示される場合は、hello@astermail.org にご連絡ください。サーバー上のデータは変更されていません。",
    vault_version_drift:
      "Aster が暗号化ストレージを以前のバージョンからアップグレードしています。データは安全で、この処理は一度だけ行われます。",
    vault_missing_key:
      "このストレージの読み取りに必要なデバイス鍵が見つかりませんでした。このデバイスを再度リンクするには、サインアウトして再度サインインしてください。サーバー上のデータは変更されていません。",
    wrong_folder_password:
      "フォルダーのパスワードが正しくありません。もう一度お試しください。フォルダーはロックされたままです。",
    folder_password_wait:
      "フォルダーのパスワードの試行回数が多すぎます。{{time}} 待ってから、もう一度お試しください。",
    wrong_external_account_password:
      "外部アカウントのパスワードが一致しませんでした。設定で確認してから、もう一度お試しください。保存された接続情報は変更されていません。",
    decrypt_wrong_key:
      "このデバイスにはこのメールを読むための正しい鍵がありません。サインアウトして再度サインインしてください。サーバー上のメールは安全です。",
    decrypt_corrupt_ciphertext:
      "このメールはサーバー上にありますが、ダウンロード中に破損しました。更新して、もう一度お試しください。繰り返し失敗する場合は、hello@astermail.org にお問い合わせください。",
    decrypt_sender_error:
      "送信者はこのメールを Aster で読み取れない形式で暗号化しています。送信者に再送を依頼してください。他のメールには影響ありません。",
    metadata_undecryptable_change:
      "このデバイスではこのメッセージの詳細を開けないため、変更は保存されません。鍵を再読み込みするには、サインアウトして再度サインインしてください。サーバー上のメッセージは変わりません。",
    no_unsubscribe_method:
      "この送信者は配信停止ヘッダーを含めていません。配信停止するには、メール内のリンクを使用するか、迷惑メールとしてマークしてください。",
    invalid_unsubscribe_address:
      "この送信者の配信停止アドレスは無効です。配信停止するには、メール内のリンクを使用してください。",
    tor_unsupported_platform:
      "Aster Mail では Tor を利用できません。Tor を使うには、Tor Browser で Aster Mail を開いてください。",
    tor_native_only:
      "Aster Mail では Tor を利用できません。Tor を使うには、Tor Browser で Aster Mail を開いてください。",
    tor_plugin_missing:
      "Aster Mail では Tor を利用できません。Tor を使うには、Tor Browser で Aster Mail を開いてください。",
    cdn_relay_misconfigured:
      "このビルドでは CDN リレーが設定されていません。設定で直接接続に切り替えてください。サポートが必要な場合は、hello@astermail.org までご連絡ください。",
    device_repair_required:
      "このデバイスの鍵が見つかりません。デスクトップアプリからデバイスを再ペアリングしてください。アカウントとデータに変更はありません。",
    device_challenge_mismatch:
      "このデバイスのアイデンティティ確認が一致しませんでした。改ざんの可能性があります。デスクトップアプリから再ペアリングいただけます。警告が再び表示される場合は hello@astermail.org までご連絡いただけます。",
    metadata_migration_stalled:
      "何度か試みましたが、ローカルストレージのアップグレードを完了できませんでした。接続を確認して、Aster を開き直してください。サーバー上のメールは安全です。",
    failed_to_queue_email:
      "このメールを送信キューに追加できませんでした。もう一度お試しください。下書きは保存されています。",
    failed_to_send_queued:
      "このメールを送信できませんでした。もう一度お試しください。下書きは保存されています。",
    failed_to_send_external_queued:
      "リンクした外部アカウントからこのメールを送信できませんでした。もう一度お試しください。下書きは保存されています。",
    authentication_failed:
      "サインインを完了できませんでした。もう一度お試しください。アカウントはロックされていません。",
    failed_to_snooze_email:
      "このメールをスヌーズできませんでした。もう一度お試しください。メールは受信トレイに残っています。",
    failed_to_snooze_emails:
      "これらのメールをスヌーズできませんでした。もう一度お試しください。",
    failed_to_unsnooze_email:
      "このメールを受信トレイに戻せませんでした。もう一度お試しください。",
    failed_to_list_snoozed:
      "スヌーズ中のメールを読み込めませんでした。もう一度お試しください。メールはサーバー上で安全に保管されています。",
    auth_required: "続行するには、サインインしてください。",
    no_permission:
      "その操作を行う権限がありません。誤りだと思われる場合は、管理者にお問い合わせください。",
    invalid_request:
      "そのリクエストを処理できませんでした。ページを更新して、もう一度お試しください。",
    conflict:
      "別の場所で先に変更されました。最新版を表示するには、更新してください。",
    rate_limited:
      "操作の回数が多すぎます。少し待ってからもう一度お試しください。",
    internal_error:
      "サーバー側で問題が発生しました。しばらくしてからもう一度お試しください。",
    connection_failed:
      "サーバーに接続できませんでした。接続を確認して、もう一度お試しください。",
    request_timeout:
      "リクエストがタイムアウトしました。接続を確認して、もう一度お試しください。",
    unexpected_error: "問題が発生しました。もう一度お試しください。",
    encryption_keys_not_loaded:
      "このデバイスで秘密鍵がロックされています。解除するには、パスワードを入力してください。サーバー上の鍵は変更されていません。",
    session_expired_reenter:
      "セッションが終了しました。続行するには、パスワードを入力してください。作業内容は保存されています。",
    encryption_keys_unavailable:
      "このデバイスで秘密鍵がロックされています。解除するには、パスワードを入力してください。サーバー上の鍵は変更されていません。",
    crypto_module_unavailable:
      "このデバイスで暗号化を読み込めませんでした。ページを再読み込みしてください。繰り返し発生する場合は、接続を確認してください。",
    ratchet_key_generation_failed:
      "このデバイスで暗号鍵を作成できなかったため、アカウントは作成されませんでした。もう一度お試しください。繰り返し発生する場合は、ページを再読み込みしてください。",
    session_expired_send:
      "メールを送信する前にセッションが終了しました。送信するには、もう一度サインインしてください。下書きは保存されています。",
    send_verification_required:
      "このメールを送信するには、確認を完了してください。下書きは保存されています。",
    failed_encrypt_envelope:
      "送信のためにこのメールを保護できませんでした。もう一度お試しください。下書きは保存されています。",
    pgp_attachments_too_large:
      "添付ファイルが大きすぎるため、受信者の PGP 鍵で暗号化できません。このメールを送信するには、添付ファイルの合計を {{size}} 未満にしてください。下書きは保存されています。",
    failed_pgp_encrypt:
      "受信者の PGP 鍵でこのメールを暗号化できませんでした。もう一度お試しください。下書きは保存されています。",
    no_authenticated_account:
      "このデバイスにサインイン済みのアカウントが見つかりませんでした。続行するには、サインインしてください。",
    daily_limit_reached:
      "1 日の送信上限に達しました。{{time}} 後にもう一度お試しください。下書きは保存されています。",
    that_provider: "このプロバイダ",
    too_many_recipients:
      "このメッセージの宛先が多すぎます。お使いのアカウントは一度に{{max}}件まで送信でき、この上限は最初の1週間で上がります。小分けにして送信してください。下書きは保存されています。",
    recipient_concentration:
      "{{domain}}宛ての1時間あたりの送信上限に達しました。単一のプロバイダに一度に大量のメッセージを送ると、メールサーバーがブロックされます。{{time}}後にもう一度お試しください。下書きは保存されています。",
    attachments_too_large:
      "添付ファイルの合計が {{size}} を超えています。これはご利用のプランで1通のメッセージに添付できる上限です。送信するには、ファイルを削除するか小さくしてください。下書きは保存されています。",
    too_many_attachments:
      "このメッセージの添付ファイルが {{max}} 件を超えています。これは1通のメッセージに添付できる上限です。送信するには、添付ファイルをいくつか削除してください。下書きは保存されています。",
    failed_send_email:
      "このメールを送信できませんでした。もう一度お試しください。下書きは保存されています。",
    cannot_send_no_keys:
      "必須の暗号化がオンになっていますが、Aster には {{recipients}} の鍵がありません。送信するには、鍵を共有してもらうか、設定で必須の暗号化をオフにしてください。下書きは保存されています。",
    sender_address_refused:
      "Asterは「差出人」欄のアドレスからこのメッセージを送信できませんでした。送信するには、別のアドレスを選択してください。下書きは保存されています。",
    cannot_send_no_recipient_keys:
      "必須の暗号化がオンになっていますが、どの受信者の鍵も登録されていません。送信するには、鍵を共有してもらうか、設定で必須の暗号化をオフにしてください。下書きは保存されています。",
    recipient_keys_unavailable:
      "{{recipients}} の暗号化キーが見つかりません。アドレスが正しいことを確認してから、もう一度お試しください。下書きは保存されています。",
    recipient_not_on_aster:
      "{{recipients}} を使用している Aster Mail アカウントはありません。スペルを確認してから、もう一度お試しください。下書きは保存されています。",
    cannot_send_no_recovery_key:
      "受信者のアカウントに読み取り用の鍵がないため、Aster はこのメッセージをまだ送信できません。いずれかの端末で Aster を開くかアプリを更新して鍵を更新してもらい、もう一度お試しください。下書きは保存されています。",
    message_password_too_weak:
      "メッセージのパスワードが弱すぎるため、メッセージは送信されませんでした。12 文字以上で、数字、記号、または大文字と小文字の両方を含めてください。",
    recipient_key_untrusted:
      "受信者の暗号鍵が変更されたため、メッセージは送信されませんでした。送信するには、別の方法で相手に変更を確認してから、「新しい鍵を信頼」を選択してください。",
    recipient_key_unconfirmed:
      "このデバイスで受信者の暗号化鍵が確認されていないため、メッセージは送信されませんでした。送信するには、もう一度試し、別の方法で相手とフィンガープリントを照合してから、「鍵を信頼する」を選択してください。",
    recipient_handshake_weaker:
      "受信者の暗号鍵の保護レベルが以前より低くなっているため、メッセージは送信されませんでした。相手に Aster を開くかアプリを更新するよう依頼してから、もう一度お試しください。",
    sent_copy_files_pending:
      "メッセージは送信されましたが、添付ファイルはまだ送信済みにありません。保存を完了するには、後でもう一度 Aster Mail を開いてください。",
    sent_copy_files_failed:
      "メッセージは送信されましたが、添付ファイルを送信済みに保存できませんでした。",
    sent_copy_keys_missing:
      "アカウントの暗号化キーが公開されていないため、送信済みにあるこのメッセージのコピーは他のデバイスで開けない場合があります。",
    recipient_lane_key_refused:
      "受信者が公開している暗号鍵が検証に失敗したため、メッセージは送信されませんでした。相手が Aster を開いて新しい鍵を公開するまで、再送信はできません。下書きは保存されています。",
    recipient_key_unchecked:
      "受信者の安全番号をもう一度比べる必要があるため、メッセージは送信されませんでした。連絡先を開き、安全番号を選択して、番号を比べてください。下書きは保存されています。",
    recipient_verification_unreadable:
      "受信者の安全番号の確認情報をこのデバイスで読み取れないため、メッセージは送信されませんでした。連絡先を開き、安全番号を選択して、確認を削除してください。下書きは保存されています。",
    recipient_key_unreadable:
      "このデバイスで受信者の保存済み暗号鍵を読み取れないため、メッセージは送信されませんでした。送信するには、別の方法で相手に鍵を確認してから、「新しい鍵を信頼」を選択してください。",
    conversation_state_unconfirmed:
      "この会話の最新の暗号化状態を確認できなかったため、メッセージは送信されませんでした。接続を確認して、もう一度お試しください。下書きは保存されています。",
    conversation_state_storage_failed:
      "このデバイスでこの会話の暗号化状態を読み取りまたは保存できなかったため、メッセージは送信されませんでした。もう一度送信してください。下書きは保存されています。",
    conversation_state_busy:
      "送信中に別のウィンドウまたはデバイスがこの会話を更新したため、メッセージは送信されませんでした。もう一度送信してください。下書きは保存されています。",
    recipient_bundle_unreadable:
      "受信者が公開している暗号鍵を読み取れなかったため、メッセージは送信されませんでした。しばらくしてからもう一度お試しください。下書きは保存されています。",
    conversation_state_missing:
      "この会話の暗号化状態がサーバーにないため、メッセージは送信されませんでした。復元するには、サインアウトしてもう一度サインインしてください。下書きは保存されています。",
    key_trust_check_failed:
      "受信者の暗号鍵を確認できなかったため、メッセージは送信されませんでした。接続を確認して、もう一度お試しください。",
    recipient_classification_unavailable:
      "{{recipients}} への配信方法を確認できませんでした。接続を確認して、もう一度お試しください。",
    failed_send_external:
      "リンクした外部アカウントからこのメールを送信できませんでした。もう一度お試しください。下書きは保存されています。",
    failed_queue_email:
      "このメールを送信キューに追加できませんでした。もう一度お試しください。下書きは保存されています。",
    no_active_account:
      "このデバイスにサインイン済みのアカウントが見つかりませんでした。続行するには、サインインしてください。",
    failed_queue_reply:
      "この返信を送信キューに追加できませんでした。もう一度お試しください。下書きは保存されています。",
    no_recipients: "送信する前に、宛先を 1 件以上追加してください。",
    failed_queue_forward:
      "この転送を送信キューに追加できませんでした。もう一度お試しください。下書きは保存されています。",
    failed_send:
      "このメールを送信できませんでした。もう一度お試しください。下書きは保存されています。",
    send_unconfirmed:
      "Aster はこのメールの送信を確認できませんでした。もう一度送信する前に送信済みを確認してください。下書きは保存されています。",
    scheduled_unverifiable:
      "この予約メールは検証できないため、キャンセルのみ可能です。",
    scheduled_may_have_sent:
      "この予約メールは既に送信された可能性があるため、キャンセルされませんでした。送信済みを確認してください。",
    incorrect_password:
      "パスワードが正しくありません。もう一度お試しください。アカウントはロックされていません。",
    no_keys_available:
      "このデバイスで秘密鍵がロックされています。解除するには、パスワードを入力してください。サーバー上の鍵は変更されていません。",
    session_expired_login:
      "セッションが終了しました。続行するには、もう一度サインインしてください。データと下書きはサーバーに保存されています。",
    saved_accounts_unavailable:
      "現在、保存されたアカウントを読み込めません。アカウントはこのデバイスに残っています。",
    session_identity_mismatch:
      "このデバイスは別のアカウントでサインインしていたため、アカウントを分けるために Aster がサインアウトしました。もう一度サインインしてください。データは変更されていません。",
    vault_rolled_back:
      "サーバーから送られた暗号化キーのコピーは、このデバイスで最後に使用したものより古いため、Aster Mail は使用しませんでした。サポートにお問い合わせください。",
    key_material_unavailable:
      "このデバイスで秘密鍵がロックされています。解除するには、パスワードを入力してください。サーバー上の鍵は変更されていません。",
    storage_compromised:
      "このデバイスの暗号化データが Aster の想定と一致しません。改ざんの可能性があります。サインアウトして再度サインインしてください。警告が再び表示される場合は、すぐに hello@astermail.org にご連絡ください。サーバー上のデータは変更されていません。",
    registration_failed:
      "サインアップが完了せず、アカウントは作成されていません。最初からやり直して、もう一度お試しください。",
    registration_cancelled: "サインアップがキャンセルされました",
    authentication_failed_webauthn:
      "パスキーでサインインできませんでした。もう一度お試しいただくか、別の確認方法を使用してください。",
    passkey_sign_in_not_found:
      "パスキーでのサインインがキャンセルされたか、このアカウントのパスキーが見つかりませんでした。もう一度お試しいただくか、別の確認方法を使用してください。",
    passkey_sign_in_timed_out:
      "パスキーでのサインインがタイムアウトしました。もう一度お試しいただき、デバイスで求められたら確認してください。",
    passkey_sign_in_not_supported:
      "このブラウザでは、このページでパスキーを使用できません。別のブラウザを試すか、別の確認方法を使用してください。",
    authentication_cancelled: "認証がキャンセルされました",
    alias_empty: "エイリアス名を入力してください。",
    alias_too_short: "3 文字以上で入力してください。",
    alias_too_long: "64 文字以下で入力してください。",
    alias_consecutive_dots: "エイリアスに連続したドットは使用できません。",
    alias_numeric_only: "エイリアス名は数字のみにできません。",
    alias_not_available:
      "このエイリアスは既に使用されています。別のものをお試しください。",
    alias_invalid_chars:
      "英字、数字、ドット、アンダースコア、ハイフンのみを使用してください。",
    domain_empty: "ドメイン名を入力してください。",
    domain_too_long:
      "このドメインは長すぎます。短いドメインを使用してください。",
    domain_reserved:
      "ここでは astermail.org と aster.cx は使用できません。お持ちの別のドメインを使用してください。",
    domain_reserved_new_domain:
      "ここでは aster.me、astermail.org、aster.cx は使用できません。お持ちの別のドメインを使用してください。",
    domain_invalid_format: "有効なドメインを入力してください。",
    domain_www_prefix: "wwwなしでドメインを入力してください。",
    domain_invalid_label:
      "このドメインの一部が長すぎるか短すぎます。ドメインを確認して、もう一度お試しください。",
    domain_invalid_chars:
      "このドメインには使用できない文字が含まれています。スペルを確認して、もう一度お試しください。",
    address_empty: "アドレスの @ より前の部分を入力してください。",
    address_too_short: "1 文字以上入力してください。",
    address_too_long: "64 文字以下で入力してください。",
    address_invalid_chars:
      "英字、数字、ドット、アンダースコア、ハイフンのみを使用してください。",
    address_consecutive_dots: "アドレスに連続したドットは使用できません。",
    address_numeric_only: "アドレスは数字のみにできません。",
    max_accounts:
      "同時にサインインできるアカウントは {{max}} 個までです。別のアカウントを追加するには、1 つ削除してください。",
    account_already_added:
      "このアカウントはすでにこのデバイスでサインインしています。アカウントメニューから切り替えてください。",
    client_upgrade_required:
      "アカウントを引き続き使用するには、Aster Mail を最新バージョンにアップデートしてください。",
    failed_encrypt_draft:
      "このデバイスに下書きを安全に保存できませんでした。もう一度お試しください。入力した本文は作成画面に残っています。",
    failed_decrypt_draft:
      "この下書きをこのデバイスで開けませんでした。サインアウトして再度サインインしてから、もう一度お試しください。",
    version_conflict:
      "別の場所で先に変更されました。最新版を表示するには、更新してください。",
    file_too_large:
      "このファイルは {{size}} MB で、{{limit}} MB の上限を超えています。小さいファイルをお試しください。",
    no_emails_in_mbox:
      "この MBOX ファイルには読み取れるメールがありません。別のエクスポートをお試しください。",
    no_emails_in_pst:
      "この PST ファイルには読み取れるメールがありません。別のエクスポートをお試しください。",
    no_data_in_csv:
      "この CSV にはデータ行がありません。別のファイルをお試しください。",
    email_skipped_size:
      "メール {{number}} は {{limit}} MB の上限を超えているためスキップされました。インポートの残りは続行しています。",
    failed_parse_email:
      "メール {{number}} を読み取れませんでした：{{error}}。インポートの残りは続行しています。",
    failed_parse_pst:
      "この PST ファイル内のメッセージを読み取れませんでした：{{error}}。代わりに Outlook から MBOX としてエクスポートしてください。",
    pst_conversion_required:
      "Aster は PST ファイルを直接読み取れません。インポートするには、Outlook からメールを MBOX または個別の EML ファイルとしてエクスポートしてください。",
    failed_parse_pst_file:
      "この PST ファイルを読み取れませんでした：{{error}}。メールクライアントから MBOX としてエクスポートして、もう一度お試しください。",
    no_valid_emails_csv:
      "この CSV に使用できるメールが見つかりませんでした。ファイルには from、to、subject、body、date などの列が必要です。ヘッダーを確認して、もう一度お試しください。",
    failed_parse_csv:
      "この CSV を読み取れませんでした：{{error}}。ファイルを確認して、もう一度お試しください。",
    failed_parse_eml:
      "この EML を読み取れませんでした：{{error}}。ファイルを確認して、もう一度お試しください。",
    row_skipped:
      "行 {{number}} は必須フィールドが不足していたためスキップされました。インポートの残りは続行しています。",
    emails_skipped_invalid:
      "送信者または本文がない {{count}} 件のメールをスキップしました。残りはインポートされました。",
    unrecognized_format:
      "Aster は {{name}} を読み込めません。対応形式は MBOX、EML、CSV、PST です。いずれかの形式で保存してからもう一度お試しください。",
    unknown_error: "問題が発生しました。もう一度お試しください。",
    health_check_failed: "もう一度お試しください。",
    unexpected_health_check_error:
      "診断中にエラーが発生しました。もう一度お試しください。",
    all_emails_rejected:
      "このファイルの {{count}} 件のメールは、いずれも送信者または本文がなかったためすべてスキップされ、何もインポートされませんでした。元のエクスポートを確認して、もう一度お試しください。",
    post_quantum_unavailable:
      "Aster アカウント間のメールは耐量子暗号で保護されますが、{{recipients}} はまだ耐量子鍵を公開していません。相手に Aster を開くかアプリを更新してもらってから、もう一度お試しください。下書きは保存されています。",
    post_quantum_unverified:
      "Aster アカウント間のメールは耐量子暗号で保護されますが、Aster は {{recipients}} の耐量子鍵を確認できませんでした。しばらくしてからもう一度お試しいただくか、相手に Aster を開いてもらってください。下書きは保存されています。",
    post_quantum_downgraded:
      "{{recipients}} は耐量子鍵を公開していますが、このメッセージ用に Aster が確認できる耐量子鍵は見つかりませんでした。サーバーの問題のほか、鍵の取得が改ざんされた可能性もあります。後でもう一度お試しください。下書きは保存されています。",
    load_failed: "読み込めませんでした。もう一度お試しください。",
    data_integrity_failed:
      "このデータは整合性チェックに失敗したため、読み込まれませんでした。",
    note_too_large:
      "このメモは長すぎます。短くしてからもう一度お試しください。",
    number_out_of_range: "{{min}}から{{max}}までの整数を入力してください。",
    invalid_date: "有効な日付を入力してください。",
  },
  folder_retention: {
    title: "フォルダの自動整理",
    subtitle:
      "フォルダ内の古いメールを自動で削除します。スター付きとピン留めのメールは常に残ります。",
    add: "自動整理を追加",
    empty_title: "自動整理するフォルダはまだありません",
    empty_description:
      "フォルダと保存期間を選ぶと、自動で整理された状態を保てます。",
    edit_title: "フォルダの自動整理",
    folder: "フォルダ",
    select_folder: "フォルダを選択",
    no_folders: "自動整理を使うには、先にカスタムフォルダを作成してください。",
    retention_period: "次の日数より古いメールを削除",
    days_suffix: "日",
    mode: "整理するときの動作",
    mode_trash: "ゴミ箱に移動",
    mode_trash_hint: "約 30 日間は復元できます",
    mode_permanent: "完全に削除",
    mode_permanent_hint: "元に戻せません",
    mode_archive: "アーカイブに移動",
    mode_archive_hint: "受信トレイから外れますが、保存され復元できます",
    enabled: "有効",
    preview_some: "次回の実行で約 {{count}} 件のメールが整理されます。",
    preview_none: "現在このルールに一致するメールはありません。",
    keeps_note: "スター付きとピン留めのメールは常に残ります。",
    save: "保存",
    cancel: "キャンセル",
    delete: "削除",
    remove: "削除",
    permanent_confirm:
      "このフォルダ内の {{days}} 日より古いメールを完全に削除しますか？元に戻せません。",
    summary_older_than: "{{days}} 日より古い",
    summary_trash: "ゴミ箱へ",
    summary_permanent: "完全に削除",
    summary_archive: "アーカイブへ",
    card_badge: "自動整理",
    disabled_badge: "オフ",
    upgrade_title: "フォルダの自動整理は有料機能です",
    upgrade_body:
      "Star 以上にアップグレードすると、フォルダを自動で整理できます。",
    save_failed:
      "自動整理のルールを保存できませんでした。もう一度お試しください。",
    load_failed:
      "自動整理のルールを読み込めませんでした。もう一度お試しください。",
    deleted_toast: "自動整理のルールを削除しました。",
    saved_toast: "自動整理のルールを保存しました。",
  },
  mail_rules: {
    expr_empty_expression: "保存する前に式を入力してください。",
    expr_unterminated_string: "値の閉じ引用符が抜けています。",
    expr_unexpected_char: "文字「{{value}}」はここでは使用できません。",
    expr_unexpected_token:
      "「{{value}}」はここでは想定されていません。つづり、引用符、かっこを確認してください。",
    expr_expected_rparen: "閉じかっこが抜けています。",
    expr_expected_field:
      "ここには from.address、subject、has_attachment などのフィールド名を入力してください。",
    expr_unknown_field:
      "「{{value}}」は使用できるフィールドではありません。from.address、subject、body、has_attachment、spam_score、date_received をお試しください。",
    expr_too_many_sources:
      "このルールに含められるソースは最大 {{value}} 件です。",
    expr_expected_operator:
      "ここには is、contains、ends_with、greater_than などの演算子を入力してください。",
    expr_expected_string:
      '引用符で囲んだ値を入力してください。例: "example.com"',
    expr_expected_number: "ここには数値を入力してください。",
    expr_invalid_number: "その数値は有効ではありません。",
    expr_expected_is: "ここには「is」という語が必要です。",
    expr_expected_bool_value: "ここには true または false を入力してください。",
    expr_expected_bool_value_got:
      "「{{value}}」ではなく、true または false を入力してください。",
    expr_expected_auth_value:
      "ここには pass、fail、none、missing のいずれかを入力してください。",
    expr_expected_auth_value_got:
      "「{{value}}」ではなく、pass、fail、none、missing のいずれかを入力してください。",
    expr_expected_numeric_op:
      "ここには >、<、=、equals などの数値比較を入力してください。",
    expr_expected_date_op:
      "ここには older_than_days または newer_than_days を入力してください。",
    expr_expected_date_op_got:
      "「{{value}}」ではなく、older_than_days または newer_than_days を入力してください。",
    expr_bad_address_op:
      "演算子「{{value}}」はアドレスフィールドでは使えません。is、contains、starts_with、ends_with、matches_domain、matches_regex をお試しください。",
    expr_bad_text_op:
      "演算子「{{value}}」はテキストフィールドでは使えません。is、contains、starts_with、ends_with、is_empty、matches_regex をお試しください。",
    expr_bad_attachment_op:
      "演算子「{{value}}」は添付ファイル名では使えません。contains、ends_with、matches_regex をお試しください。",
    expr_unhandled_field: "このフィールドはここでは使用できません。",
    expr_misplaced_case_flag:
      "case_sensitive は引用符で囲んだテキスト値の後にのみ置けます。",
    expr_internal_error:
      "この式を読み取れませんでした。構文を確認して、もう一度お試しください。",
    expr_server_rejected:
      "式のこの部分は保存できません。構文を確認して、もう一度お試しください。",
    expr_line_col: "（{{line}} 行、{{col}} 列）",
    editor_description: "ルールに名前を付けて、動作を指定します。",
    editor_server_notice:
      "ルールは Aster のサーバーで実行されるため、Aster はその条件とアクションを読み取れます。",
    drag_handle: "ドラッグハンドル",
    title: "メールルール",
    subtitle: "受信メールを自動的に整理します。",
    new_rule: "新しいルール",
    at_limit_upgrade:
      "プランのメールルール上限に達しました。アップグレードして追加できます。",
    rule_limit_reached: "メールルールの上限に達しました",
    rule_limit_body:
      "プランのメールルール上限に達しました。アップグレードして追加できます。",
    edit_rule: "ルールを編集",
    create_rule: "ルールを作成",
    save_rule: "ルールを保存",
    cancel: "キャンセル",
    delete: "削除",
    rule_name_placeholder: "ルール名",
    rule_color: "色",
    when_mail_matches: "メールが一致する条件",
    match_all: "すべての条件",
    match_any: "いずれかの条件",
    do_this: "実行するアクション",
    add_condition: "条件を追加",
    apply_to_existing: "既存のメールに今すぐ適用",
    apply_to_existing_started:
      "このルールを既存のメールに適用しています。処理はバックグラウンドで実行されます。",
    apply_to_existing_failed:
      "このルールの適用を開始できませんでした。もう一度お試しください。",
    apply_to_existing_cancel: "適用を停止",
    apply_to_existing_cancel_failed:
      "この実行を停止できませんでした。もう一度お試しください。",
    apply_to_existing_queued: "待機中...",
    apply_to_existing_progress:
      "適用中: {{scanned}} 件確認、{{applied}} 件更新",
    apply_to_existing_progress_total:
      "適用中: {{total}} 件中 {{scanned}} 件確認、{{applied}} 件更新",
    apply_to_existing_done: "完了: {{scanned}} 件確認、{{applied}} 件更新",
    apply_to_existing_done_encrypted:
      "完了: {{scanned}} 件確認、{{applied}} 件更新。暗号化された {{count}} 件はお使いのデバイスでしか読めないため、このルールではスキップされました。",
    apply_to_existing_done_encrypted_one:
      "完了: {{scanned}} 件確認、{{applied}} 件更新。暗号化された {{count}} 件はお使いのデバイスでしか読めないため、このルールではスキップされました。",
    apply_to_existing_done_encrypted_other:
      "完了: {{scanned}} 件確認、{{applied}} 件更新。暗号化された {{count}} 件はお使いのデバイスでしか読めないため、このルールではスキップされました。",
    apply_to_existing_canceled: "停止しました: {{applied}} 件更新",
    apply_to_existing_canceled_encrypted:
      "停止しました: {{applied}} 件更新。暗号化された {{count}} 件はお使いのデバイスでしか読めないため、このルールではスキップされました。",
    apply_to_existing_canceled_encrypted_one:
      "停止しました: {{applied}} 件更新。暗号化された {{count}} 件はお使いのデバイスでしか読めないため、このルールではスキップされました。",
    apply_to_existing_canceled_encrypted_other:
      "停止しました: {{applied}} 件更新。暗号化された {{count}} 件はお使いのデバイスでしか読めないため、このルールではスキップされました。",
    apply_to_existing_error:
      "既存のメールへの適用に失敗しました。もう一度お試しください。",
    local_apply_running:
      "このデバイスで暗号化メッセージを確認中: {{total}} 件中 {{checked}} 件、{{applied}} 件更新",
    local_apply_done:
      "このデバイスで確認した暗号化メッセージ: {{checked}} 件、{{applied}} 件更新。",
    local_apply_unreadable: "復号できなかったメッセージ: {{unreadable}} 件。",
    local_apply_stopped:
      "暗号化メッセージの確認を停止しました: {{checked}} 件確認、{{applied}} 件更新。",
    local_apply_failed:
      "一部の暗号化メッセージを更新できませんでした。もう一度お試しください。",
    local_apply_unsupported:
      "このルールはサーバーでしか確認できない条件を使用しているため、暗号化メッセージを振り分けられません。",
    empty_title: "ルールはまだありません",
    empty_description:
      "最初のルールを作成して受信メールを自動的に整理しましょう。",
    empty_cta: "ルールを作成",
    applied_count: "{{count}} 件のメッセージに適用済み",
    field_from: "差出人",
    field_to: "宛先/Cc/Bcc",
    field_subject: "件名",
    field_body: "本文",
    field_has_attachment: "添付ファイルあり",
    op_is: "が",
    op_contains: "を含む",
    op_is_not: "でない",
    op_starts_with: "で始まる",
    op_yes: "はい",
    op_no: "いいえ",
    action_move_to: "移動先",
    action_apply_label: "ラベルを適用",
    action_apply_labels: "ラベルを適用",
    alias_delivery_conflict:
      "エイリアス {{ alias }} は {{ alias_target }} に配信されますが、このルールは {{ rule_target }} に送るため、ルールが優先されます。",
    alias_label_conflict:
      "エイリアス {{ alias }} はメールに {{ alias_target }} を付けます。このルールはさらに {{ rule_target }} を付けます。",
    action_mark_as: "マーク",
    action_star: "スター",
    action_skip_inbox: "受信トレイをスキップ",
    action_delete: "削除",
    action_forward: "転送",
    action_auto_reply: "自動返信",
    action_pin: "ピン留め",
    action_snooze: "スヌーズ",
    action_categorize: "カテゴリ分け",
    action_notify: "通知",
    field_reply_to: "返信先",
    field_cc: "Cc",
    field_bcc: "Bcc",
    field_any_recipient: "任意の受信者",
    field_header: "ヘッダー",
    field_list_id: "List-ID",
    field_attachment_name: "添付ファイル名",
    field_is_reply: "返信である",
    field_is_forward: "転送である",
    field_is_auto_submitted: "自動送信",
    field_has_calendar_invite: "カレンダー招待あり",
    field_has_list_id: "List-ID あり",
    field_attachment_size: "添付ファイルサイズ",
    field_total_size: "合計サイズ",
    field_recipient_count: "受信者数",
    field_spam_score: "スパムスコア",
    field_date_received: "受信日時",
    field_dkim_result: "DKIM 結果",
    field_spf_result: "SPF 結果",
    field_dmarc_result: "DMARC 結果",
    op_does_not_contain: "を含まない",
    op_ends_with: "で終わる",
    op_is_empty: "が空である",
    op_matches_regex: "正規表現に一致",
    op_matches_domain: "ドメインに一致",
    op_does_not_match_domain: "ドメインに一致しない",
    op_greater_than: "より大きい",
    op_less_than: "より小さい",
    op_equals: "と等しい",
    op_older_than_days: "より古い（日数）",
    op_newer_than_days: "より新しい（日数）",
    regex_backreference:
      "\\1 のような後方参照はサポートされていません。使わずにパターンを書き直してください。",
    regex_lookaround:
      "先読みと後読みはサポートされていません。使わずにパターンを書き直してください。",
    regex_invalid:
      "この正規表現パターンは有効ではありません。構文を確認して、もう一度お試しください。",
    regex_empty: "保存する前に正規表現パターンが必要です。",
    regex_too_complex:
      "この正規表現は複雑すぎるため保存できません。繰り返しや選択肢を減らして、もう一度お試しください。",
    regex_invalid_reason: "この正規表現は無効です: {{reason}}",
    regex_too_long:
      "この正規表現は長すぎます。短くして、もう一度お試しください。",
    last_condition_required:
      "このルールを保存する前に、条件を 1 つ以上追加してください。",
    last_action_required:
      "このルールを保存する前に、アクションを 1 つ以上追加してください。",
    read: "既読",
    unread: "未読",
    none: "なし",
    no_labels: "ラベルなし",
    no_labels_create_hint:
      "ラベルがまだありません。サイドバーから作成してください。",
    delete_rule_title: "ルールを削除しますか？",
    delete_rule_body:
      "このルールによる受信メールのフィルタリングは行われなくなります。",
    menu_enable: "有効化",
    menu_disable: "無効化",
    menu_duplicate: "複製",
    menu_delete: "削除",
    menu_run_on_existing: "既存のメールに実行",
    and_label: "かつ",
    or_label: "または",
    value_placeholder: "値",
    pick_folder: "フォルダを選択",
    pick_labels: "ラベルを選択",
    load_failed:
      "ルールを読み込めませんでした。もう一度お試しください。保存済みのルールは安全です。",
    save_failed:
      "このルールを保存できませんでした。もう一度お試しください。以前のバージョンが引き続き有効です。",
    reorder_failed:
      "新しい順序を保存できませんでした。もう一度お試しください。ルールは以前の順序で実行されます。",
    rule_delete_failed:
      "このルールを削除できませんでした。もう一度お試しください。ルールは引き続き有効です。",
    snooze_needs_future: "未来の日時を選んでください。",
    match_case: "大文字小文字を区別",
    header_name_placeholder: "ヘッダー名",
    value_unit_bytes: "B",
    value_unit_kb: "KB",
    value_unit_mb: "MB",
    value_unit_gb: "GB",
    value_unit_days: "日",
    auth_pass: "合格",
    auth_fail: "失敗",
    auth_none: "なし",
    auth_missing: "なし",
    category_primary: "メイン",
    category_important: "重要",
    category_promotions: "セール",
    category_social: "ソーシャル",
    category_updates: "通知",
    category_forums: "ディスカッション",
    template_placeholder: "テンプレート",
    forward_to_placeholder: "alice@example.com",
    snooze_1_hour: "1 時間",
    snooze_1_day: "1 日",
    snooze_3_days: "3 日",
    snooze_1_week: "1 週間",
    snooze_custom: "カスタム日時",
    notify_on: "オン",
    notify_off: "オフ",
    pin_label: "ピン留め",
    add_action: "アクションを追加",
    more_actions: "その他のアクション",
    coming_soon: "近日公開",
    untitled_rule_name: "無題のルール",
    hint_name_required: "このルールの名前を入力してください。",
    hint_conditions_required:
      "このルールを保存する前に、条件を 1 つ以上追加してください。",
    hint_actions_required:
      "このルールを保存する前に、アクションを 1 つ以上追加してください。",
    hint_condition_incomplete:
      "このルールを保存する前にすべての条件を入力してください。",
    hint_forward_required: "転送先のメールアドレスを入力してください。",
    hint_snooze_required: "スヌーズ日時を選択してください。",
    hint_categorize_required: "カテゴリを選択してください。",
    hint_move_to_required: "移動先のフォルダーを選択してください。",
    hint_labels_required: "ラベルを 1 つ以上選択してください。",
    name_label: "名前",
    editor_mode_label: "エディターモード",
    apply_existing_on_create: "既存のメールにも適用",
    create_from_message: "このメッセージからルールを作成",
    search_placeholder: "ルールを検索",
    no_search_results: "検索に一致するルールはありません。",
    status_off: "オフ",
    move_up: "上へ移動",
    move_down: "下へ移動",
    edit_rule_named: "ルール {{name}} を編集",
    toggle_rule_named: "ルール {{name}} のオン/オフを切り替え",
    more_actions_named: "{{name}} のその他の操作",
    limit_notice: "ご利用のプランには最大 {{limit}} 件のルールが含まれます。",
    copy_name: "{{name}} (コピー)",
    rule_duplicated: "ルールを複製しました",
    duplicate_failed: "ルールを複製できませんでした。もう一度お試しください。",
    rule_deleted: "ルール {{name}} を削除しました",
    delete_failed: "ルールを削除できませんでした。もう一度お試しください。",
    toggle_failed: "ルールを更新できませんでした。もう一度お試しください。",
    toggle_from_script:
      "このルールはスクリプトによるものです。オン/オフを切り替えるには、スクリプトを編集してください。",
    summary_when: "条件",
    summary_then: "処理",
    summary_and: "かつ",
    summary_or: "または",
    summary_not: "{{condition}} ではない",
    summary_quoted: "「{{value}}」",
    summary_condition: "{{field}} {{operator}} {{value}}",
    summary_condition_no_value: "{{field}} {{operator}}",
    summary_bool_no: "{{field}}: いいえ",
    summary_header_field: "ヘッダー {{name}}",
    summary_missing_value: "(値なし)",
    summary_older_than_days: "{{formatted}} 日より前",
    summary_newer_than_days: "過去 {{formatted}} 日以内に受信",
    summary_no_conditions: "条件なし",
    summary_no_actions: "操作なし",
    summary_move_to: "{{folder}} に移動",
    summary_apply_labels: "ラベル {{labels}} を追加",
    summary_mark_read: "既読にする",
    summary_mark_unread: "未読にする",
    summary_forward: "{{address}} に転送",
    summary_categorize: "{{category}} に分類",
    summary_notify_on: "通知する",
    summary_notify_off: "通知しない",
    remove_action: "アクションを削除",
    field_section_recipient: "受信者 / 送信者",
    field_section_content: "コンテンツ",
    field_section_attachments: "添付ファイル",
    field_section_properties: "プロパティ",
    field_section_authentication: "認証",
    your_rules: "ルール（{{count}} 件）",
    pick_an_action: "アクションを選択",
    pick_a_field: "フィールドを選択",
    tab_visual: "ビジュアル",
    tab_expression: "式",
    expression_placeholder:
      'from.address is "alice@example.com" and subject contains "領収書"',
    expression_parse_error:
      "この式は有効ではありません。構文を確認して、もう一度お試しください。",
    cannot_render_visual:
      "このルールにはビジュアルエディターで表示できないネストした条件があります。編集するには、式ビューを使用してください。",
    templates_button: "テンプレート",
    templates_title: "ルールのテンプレート",
    templates_subtitle:
      "用意されたルールから始めて、保存する前に調整できます。",
    templates_search_placeholder: "テンプレートを検索",
    templates_empty: "検索条件に一致するテンプレートはありません。",
    templates_use: "テンプレートを使う",
    templates_customize: "入力が必要です",
    templates_category_organize: "整理",
    templates_category_cleanup: "クリーンアップ",
    templates_category_priority: "優先度",
    templates_category_security: "セキュリティ",
    tpl_folder_auto_clean_name: "フォルダの自動整理",
    tpl_folder_auto_clean_desc:
      "指定した日数を過ぎたメールをフォルダから自動で削除します。スター付きとピン留めのメールは常に残ります。",
    tpl_newsletters_name: "ニュースレターを仕分け",
    tpl_newsletters_desc:
      "メーリングリストからのメール（List-Id ヘッダーを持つもの）をニュースレターカテゴリに振り分けます。",
    tpl_social_name: "ソーシャル通知をまとめる",
    tpl_social_desc:
      "送信者が Facebook、LinkedIn、X/Twitter、Instagram の場合、メールをソーシャルカテゴリに移動します。",
    tpl_promotions_name: "セールを振り分け",
    tpl_promotions_desc:
      "件名にセール、割引、クーポン、「% オフ」が含まれる場合、メールをセールカテゴリに移動します。",
    tpl_calendar_name: "カレンダーの招待をまとめる",
    tpl_calendar_desc:
      "メールにカレンダーの招待（.ics）が含まれる場合、通知カテゴリに振り分けます。",
    tpl_large_attachments_name: "大きな添付ファイルを目印にする",
    tpl_large_attachments_desc:
      "添付ファイルが 10 MB を超えるメールを、指定したフォルダに移動します。保存する前にフォルダを選んでください。",
    tpl_no_reply_name: "自動送信メールを整理",
    tpl_no_reply_desc:
      "自動生成されたメール（no-reply 送信者など、Auto-Submitted ヘッダーを持つもの）を通知に振り分けます。",
    tpl_receipts_name: "領収書をアーカイブ",
    tpl_receipts_desc:
      "件名に領収書、請求書、注文確認が含まれる場合、受信トレイをスキップして通知に振り分けます。",
    tpl_vip_sender_name: "重要な送信者にスターを付ける",
    tpl_vip_sender_desc:
      "指定した送信者からメールが届いたら、スターを付けて通知します。保存する前に送信者のアドレスを入力してください。",
    tpl_keyword_star_name: "キーワードでスターを付ける",
    tpl_keyword_star_desc:
      "件名に指定した語が含まれる場合、そのメールにスターを付けます。保存する前にキーワードを入力してください。",
    tpl_auth_failures_name: "疑わしいメールを保留",
    tpl_auth_failures_desc:
      "メールが SPF、DKIM、DMARC の検証に失敗した場合（なりすましのよくある兆候）、受信トレイに入れず既読にします。",
    script_title: "Sieve スクリプト",
    script_subtitle: "作成またはインポートした Sieve スクリプトで新着メールを振り分けます。",
    script_card_description: "スクリプトで新着メールを振り分けます。選択すると表示や編集ができます。",
    script_load_failed: "スクリプトを読み込めませんでした。選択してもう一度お試しください。",
    script_rule_name: "Sieve スクリプト {{number}}",
    script_turn_on: "スクリプトをオンにする",
    script_import: "ファイルをインポート",
    script_export: "エクスポート",
    script_export_this: "このスクリプト",
    script_export_rules: "その他のメールルール (Sieve 形式)",
    script_line: "{{line}} 行目: {{message}}",
    script_effects_title: "このスクリプトの動作",
    script_effect_folders: "メールの移動先: {{folders}}",
    script_effect_create: "保存時に作成するフォルダ: {{folders}}",
    script_effect_trash: "破棄したメールをゴミ箱に移動します",
    script_effect_read: "メールを既読にします",
    script_effect_star: "メールにスターを付けます",
    script_no_effect: "このスクリプトではすべてのメールが受信トレイに残るため、保存する内容がありません。",
    script_warning_late_flag: "このフラグはメッセージの振り分け後にあるため、効果がありません。",
    script_warning_unreachable: "この部分は実行されません。",
    script_warning_no_effect: "この部分には効果がありません。",
    script_notes_title: "スクリプトによる振り分けについて",
    script_note_aster: "スクリプトは Aster の外部から届く新着メールを振り分けます。他の Aster アドレスからのメッセージは振り分けられません。",
    script_note_spam: "スパムと判定されたメールは、スクリプトで別のフォルダに振り分けてもスパムに残ります。",
    script_note_other_rules: "その他のメールルールは引き続き実行されます。",
    script_over_limit: "このスクリプトには {{needed}} 個のメールルールが必要ですが、プランの残りは {{available}} 個です。スクリプトを短くするか、プランをアップグレードしてください。",
    script_out_of_date: "有効なフィルターがこのスクリプトと一致していません。更新するには、スクリプトを保存してください。",
    script_unreadable: "スクリプトのテキストは表示できませんが、フィルターは引き続き動作しています。置き換えるには、新しいスクリプトを入力して保存してください。削除するには、[削除] を選択してください。",
    script_saved: "スクリプトを保存しました。",
    script_save_failed: "スクリプトを保存できませんでした。もう一度お試しください。",
    script_changed: "このスクリプトは別の場所で変更されました。その内容を置き換えるには、もう一度保存してください。",
    script_changed_elsewhere: "このスクリプトは別の場所で変更されました。もう一度お試しください。",
    script_too_many_saves: "保存回数が多すぎます。1 分待ってからもう一度お試しください。",
    script_folder_failed: "フォルダ「{{name}}」を作成できませんでした。もう一度お試しください。",
    script_deleted: "スクリプトを削除しました。",
    script_delete_failed: "スクリプトを削除できませんでした。もう一度お試しください。",
    script_delete_title: "スクリプトを削除しますか?",
    script_delete_message: "新着メールはこのスクリプトで振り分けられなくなります。この操作は元に戻せません。",
    script_import_failed: "このファイルを読み取れませんでした。Sieve スクリプトを含むテキストファイルを選択してください。",
    script_replace_title: "スクリプトを置き換えますか?",
    script_replace_message: "エディタのテキストがインポートしたファイルの内容に置き換わります。",
    script_replace_confirm: "置き換える",
    script_skipped_title: "エクスポートできないルールがあります",
    script_skipped_message: "次のルールはファイルに含まれません。その他のルールはすべて含まれます。",
    script_skipped_all: "Sieve 形式でエクスポートできるルールがありません。",
    script_skipped_off: "{{name}} (オフ)",
    script_skipped_unsupported: "{{name}} (Sieve に対応する機能がありません)",
    script_folder_suggestion: "「{{name}}」のことですか?",
    script_problem_too_large: "スクリプトが大きすぎます。上限は 32 KB です。",
    script_problem_character: "この行に使用できない文字が含まれています。",
    script_problem_unexpected: "この行のテキストはここでは使用できません。",
    script_problem_unclosed_text: "閉じる引用符またはピリオドがありません。",
    script_problem_unclosed_comment: "コメントが閉じられていません。",
    script_problem_semicolon: "セミコロンがありません。",
    script_problem_unclosed_block: "閉じる波かっこがありません。",
    script_problem_nesting: "条件の入れ子が深すぎます。",
    script_problem_text_length: "テキストが長すぎます。",
    script_problem_list_length: "リストの項目が多すぎます。",
    script_problem_number: "数値が正しくありません。",
    script_problem_require_first: "「require」をスクリプトの先頭に移動してください。",
    script_problem_extension: "拡張機能「{{name}}」には対応していません。",
    script_problem_not_required: "使用するには、スクリプトの先頭の「require」に「{{name}}」を追加してください。",
    script_problem_command: "コマンド「{{name}}」には対応していません。",
    script_problem_test: "テスト「{{name}}」には対応していません。",
    script_problem_option: "オプション「{{name}}」には対応していません。",
    script_problem_arguments: "「{{name}}」の書き方が正しくありません。",
    script_problem_comparison: "比較方法「{{name}}」には対応していません。",
    script_problem_header_name: "ヘッダー名「{{name}}」が正しくありません。",
    script_problem_address_header: "ヘッダー「{{name}}」は「address」では使用できません。",
    script_problem_flag: "フラグ「{{name}}」には対応していません。",
    script_problem_wildcards: "パターンのワイルドカードが多すぎます。",
    script_problem_folder_missing: "フォルダ「{{name}}」は存在しません。",
    script_problem_folder_ambiguous: "「{{name}}」に一致するフォルダが複数あります。いずれかの名前を変更してください。",
    script_problem_folder_label: "「{{name}}」はラベルです。スクリプトでメールを移動できるのはフォルダのみです。",
    script_problem_folder_closed: "スクリプトでメールを「{{name}}」に移動することはできません。",
    script_problem_two_folders: "同じメッセージの移動先が 2 つになる場合があります。1 つ目の後に「stop;」を追加してください。",
    script_problem_discards_all: "このスクリプトはすべてのメールを破棄します。「discard」の前に条件を追加してください。",
    script_problem_complex: "スクリプトが複雑すぎます。短くするか、条件を減らしてください。",
    script_problem_rule_count: "スクリプトのアクションが多すぎます。短くしてください。",
  },
  badges: {
    title: "バッジ",
    description: "あなたが集めた個人的なアクセント。",
    not_earned: "まだ獲得していません",
    active_badge: "アクティブなバッジ",
    none: "なし",
    show_on_profile: "プロフィールに表示",
    show_on_profile_description:
      "アクティブなバッジを他の Aster ユーザーに表示します。",
    show_in_signature: "署名に表示",
    show_in_signature_description:
      "送信メールの署名にアクティブなバッジを含めます。",
    granted_at: "{date} に獲得",
    empty_state: "まだバッジを見つけていません。",
    claim_failed: "このバッジを保存できませんでした。もう一度お試しください。",
  },
  secure_view: {
    preview: "プレビュー",
    preview_attachment: "{{name}} をプレビュー",
    download_attachment: "{{name}} をダウンロード",
    text_preview_truncated:
      "このプレビューには最初の 1 MB が表示されます。すべてを見るにはファイルをダウンロードしてください。",
    media_unsupported:
      "このブラウザではこのファイルを再生できません。ダウンロードして開いてください。",
    expires_on: "{{date}} に期限切れ",
    powered_by_prefix: "安全に送信",
    title: "セキュアメッセージ",
    from: "差出人",
    expires: "有効期限",
    expired:
      "このセキュアメッセージは有効期限が切れており、利用できなくなりました。",
    password_prompt:
      "このメッセージは保護されています。表示するにはパスワードを入力してください。",
    password_label: "パスワード",
    view_button: "メッセージを表示",
    unlocking: "ロック解除中...",
    wrong_password: "パスワードが正しくありません。もう一度お試しください。",
    locked: "試行回数が多すぎます。しばらくしてからもう一度お試しください。",
    decrypt_failed: "このメッセージを復号できませんでした。",
    loading: "読み込み中...",
    not_found: "このセキュアメッセージが見つかりませんでした。",
    attachments: "添付ファイル",
    download: "ダウンロード",
    deleted: "このセキュアメッセージは削除されており、利用できなくなりました。",
    reply_label: "返信を送る",
    reply_placeholder: "返信を入力...",
    reply_button: "返信を送信",
    reply_sending: "送信中...",
    reply_sent: "返信を送信しました。",
    reply_failed: "返信を送信できませんでした。もう一度お試しください。",
    reply_not_encrypted_notice:
      "この返信はエンドツーエンドで暗号化されません。パスワードなどの個人情報は含めないでください。",
    reply_limit_reached: "このメッセージは返信の上限に達しました。",
    delete_button: "メッセージを削除",
    delete_confirm_prompt:
      "このメッセージを削除しますか？この操作は元に戻せません。",
    delete_confirm_yes: "削除",
    delete_confirm_no: "キャンセル",
    delete_failed:
      "このメッセージを削除できませんでした。もう一度お試しください。",
  },
  compose: {},
  shared_mailboxes: {
    tab_label: "共有メールボックス",
    create: "作成",
    created: "共有メールボックスを作成しました",
    create_failed:
      "共有メールボックスを作成できませんでした。もう一度お試しください。",
    create_hint:
      "共有メールボックス {{count}}/{{max}}。アクセス権のある全員が同じアドレスで送受信できます。",
    limit_reached:
      "ご利用のプランでは最大 {{max}} 個の共有メールボックスを作成できます。",
    address_placeholder: "family",
    empty_title: "共有メールボックスはまだありません",
    empty_desc:
      "family@{{domain}} のようなアドレスを作成すると、家族全員が追加のパスワードなしで送受信できます。",
    frozen: "凍結中",
    rotation_needed: "アクセスを更新",
    rotation_explainer:
      "このメールボックスへのアクセスを失ったメンバーがいます。鍵を更新して、削除されたメンバーが新しいメールを開けないようにしてください。",
    rotate: "鍵を更新",
    rotated: "メールボックスの鍵を更新しました",
    rotate_conflict:
      "鍵の更新中にメンバー一覧が変更されました。Aster が一覧を更新しました。もう一度鍵を更新してください。",
    grant_revoked_open_mailbox:
      "アクセス権を削除しました。キーの更新を完了するには、メールボックスを開いてください。",
    rotated_open_mailbox:
      "メールボックスのパスワードを更新しました。キーの更新を完了するには、メールボックスを開いてください。",
    revoke_rotation_pending:
      "アクセスを削除しましたが、鍵を更新できませんでした。完了するには、「鍵を更新」をタップしてください。それまでメンバーはアクセスを保持します。",
    created_grant_pending:
      "メールボックスを作成しましたが、Aster はあなたのアクセスを設定できませんでした。使用するには、メールボックスの行を開いて自分にアクセスを付与してください。",
    load_failed_retry:
      "共有メールボックスを読み込めませんでした。タップしてもう一度お試しください。",
    open: "開く",
    grant_added: "アクセスを許可しました",
    grant_revoked: "アクセスを削除しました",
    has_access: "アクセス可",
    give_access: "アクセスを許可",
    always_has_access: "オーナー",
    members_heading: "このメールボックスを使えるメンバー",
    storage_line: "{{total}} 中 {{used}} 使用",
    deleted: "共有メールボックスを削除しました",
    delete_confirm_button: "メールボックスを削除",
    delete_confirm_message:
      "{{address}} を削除しますか？このアドレスはメールを受信できなくなり、再登録もできません。",
    delete_confirm_title: "共有メールボックスの削除",
    access_unavailable: "この共有メールボックスは利用できなくなりました",
    member_key_untrusted:
      "メンバーの暗号化キーが変更されたか確認できなかったため、アクセスは更新されませんでした。続行するには、別の方法でそのメンバーと新しい鍵を確認し、そのメンバーとの会話で「新しい鍵を信頼」を選んでから、もう一度お試しください。",
    member_key_unconfirmed:
      "このデバイスでメンバーの暗号化鍵が確認されていないため、アクセス権は更新されませんでした。続けるには、もう一度試し、別の方法で相手とフィンガープリントを照合してから、「鍵を信頼する」を選択してください。",
    granter_key_unconfirmed:
      "このメールボックスを共有したメンバーの暗号化キーが確認前に変更されたため、共有メールボックスを開けませんでした。もう一度試し、承認する前に別の方法でその人と新しいフィンガープリントを照合してください。",
    granter_prompt_title: "共有メールボックスを承認しますか？",
    granter_prompt_message:
      "{{granter}} が {{mailbox}} をあなたと共有しました。この人からこのメールボックスが共有される予定の場合のみ承認してください。",
    granter_prompt_fingerprint: "{{granter}} の暗号化キーのフィンガープリント",
    granter_prompt_scope:
      "承認する前に、直接会う、電話するなど別の方法で、このフィンガープリントをその人と照合してください。承認すると、このデバイスでは、この人があなたと共有するメールボックスをこのキーで開けるようになります。この人に送るメールの暗号化方法は変わりません。",
    granter_prompt_accept: "承認",
    granter_prompt_decline: "拒否",
    granter_declined:
      "共有メールボックスは閉じたままです。あとで設定から開くことができます。",
    shared_by: "共有元: {{email}}",
    awaiting_confirmation: "確認が必要",
    granter_changed_title: "暗号化キーが変更されました",
    granter_changed_message:
      "{{mailbox}} をあなたと共有した {{granter}} の暗号化キーが、承認後に変更されました。アカウントがリセットされた場合に起こりますが、別の人がこのメールボックスを開こうとしている可能性もあります。新しいキーは、別の方法でこの人に確認してから承認してください。",
    granter_previous_fingerprint: "以前のフィンガープリント",
    granter_new_fingerprint: "新しいフィンガープリント",
    granter_changed_accept: "新しいキーを承認",
    granter_address_warning:
      "このアドレスには隠し文字または通常と異なる文字が含まれています。ここには表示されないため、承認する前にアドレスをよく確認してください。",
    granter_access_unverified:
      "この共有メールボックスはこのデバイスで検証できなかったため、閉じたままです。あとでもう一度試すか、共有したメンバーにもう一度共有するよう依頼してください。",
    access_unverified_tag: "未検証",
    unknown_member_access:
      "ファミリープランの有効なメンバーではない人がこのメールボックスにアクセスできるため、鍵は更新されませんでした。Aster サポートにお問い合わせください。",
    renew_confirm_message:
      "あなたと、ここに表示されているメンバーが {{address}} の新しい鍵を受け取ります。除外したい人がいる場合は、キャンセルして、先にその人のアクセス権を削除してください。",
  },
  found_us: {
    banner_message:
      "Aster Mail を最初に知ったきっかけは何ですか？質問は 1 つだけで、回答は任意です。",
    banner_answer: "回答する",
    banner_dismiss: "閉じる",
    remind_later: "来週もう一度表示",
    dont_ask: "今後表示しない",
    modal_title: "Aster Mail を最初に知ったきっかけは何ですか？",
    modal_subtitle:
      "いちばん近いものを選んでください。きっかけを教えていただくと、小さなチームがプライバシーを大切にする人たちにより広く届けられるようになります。",
    source_reddit: "Reddit",
    source_youtube: "YouTube の動画やクリエイター",
    source_friend: "友人、家族、同僚",
    source_invite_link: "誰かから届いた招待リンク",
    source_search_engine: "Web 検索",
    source_comparison_site: "メールサービスを比較するサイト",
    source_privacy_directory: "プライバシーに関するガイドやディレクトリ",
    source_article: "記事、ブログ、ニュースレター",
    source_app_store: "Google Play、App Store、F-Droid",
    source_github: "GitHub",
    source_social_media: "Mastodon、Bluesky、X などの SNS",
    source_short_video: "TikTok や Instagram の短い動画",
    source_forum: "フォーラム、Discord サーバー、グループチャット",
    source_ai_assistant: "AI アシスタントやチャットボット",
    source_other: "その他",
    other_label: "Aster Mail をどこで知りましたか？",
    other_placeholder: "例：ポッドキャスト",
    char_count: "{{used}}/{{max}}",
    pick_one_error:
      "回答を送信するには選択肢を選ぶか、スキップを選択してください。",
    other_required_error:
      "どこで知ったかを入力するか、別の選択肢を選んでください。",
    privacy_note:
      "回答はアカウントやアドレスとは切り離して保存されるため、あなたと結び付けられることはありません。",
    skip: "スキップ",
    send: "送信",
    thanks: "教えていただきありがとうございます。",
    send_failed:
      "回答を送信できませんでした。しばらくしてからもう一度お試しください。",
  },
  review_prompt: {
    banner_message:
      "Trustpilot で Aster Mail をレビューできます。レビューは公開され、このお知らせは一度だけ表示されます。",
    banner_open: "Trustpilot を開く",
    banner_dismiss: "今はしない",
    opens_in_new_tab: "Trustpilot を新しいタブで開きます",
  },
  survey: {
    banner_message:
      "1 回限りのアンケートで Aster の改善にご協力ください。所要時間は約1分で、回答は非公開のまま、共有されることはありません。",
    banner_take: "アンケートに回答",
    banner_dismiss: "閉じる",
    remind_tomorrow: "明日リマインド",
    dismiss_forever: "今後表示しない",
    modal_title: "Aster Mail アンケート",
    modal_subtitle: "一度きり、約1分です。自由記述の質問は任意です。",
    q_source: "Aster Mail を最初にどこで知りましたか?",
    source_reddit: "Reddit",
    source_youtube: "YouTube やコンテンツクリエイター",
    source_tiktok_instagram: "TikTok または Instagram",
    source_friend: "友人や口コミ",
    source_twitter: "X / Twitter",
    source_privacy_directory:
      "プライバシーディレクトリ (Privacy Guides、PRISM Break、awesome-privacy)",
    source_search_engine: "検索エンジン",
    q_signup_reason: "登録時に主に何を求めていましたか?",
    signup_e2ee: "エンドツーエンド暗号化",
    signup_leave_big_tech: "ビッグテックからの脱却",
    signup_open_source: "オープンソース",
    signup_specific_feature: "特定の機能",
    signup_price: "価格",
    signup_curiosity: "好奇心",
    q_stood_out: "他の選択肢と比べて Aster の何が最も際立っていましたか?",
    stood_openpgp: "標準の OpenPGP、鍵はどこでも使える",
    stood_post_quantum: "耐量子暗号",
    stood_open_source: "オープンソース (AGPL)",
    stood_germany: "ドイツでホスティング",
    stood_price: "価格",
    stood_ui: "UI / カスタマイズ性",
    q_upgrade_blocker:
      "有料プランへのアップグレードを妨げているものは何ですか?",
    q_upgrade_trigger:
      "最終的に有料プランへアップグレードした決め手は何ですか?",
    trigger_storage: "ストレージが足りなくなった",
    trigger_feature: "特定の機能が欲しかった",
    trigger_support_mission: "ミッション / プロジェクトを支援するため",
    trigger_switched_fully: "他のプロバイダーから完全に乗り換えた",
    q_plan_reason: "{{plan}} プランを選んだ理由は何ですか?",
    q_cancel_reason: "どんなことがあればプランを解約しますか?",
    q_hesitation: "プラン購入前の最大のためらいは何でしたか?",
    hesitation_price: "価格",
    hesitation_trust: "まだ信頼できるか確信がなかった",
    hesitation_missing_feature: "足りない機能があった",
    hesitation_longevity: "Aster が続くのか不安だった",
    hesitation_none: "特にためらいはなかった",
    option_other: "その他",
    other_placeholder: "詳しく教えてください",
    open_placeholder: "回答を入力",
    optional_label: "任意",
    required_error: "この質問に回答してください",
    submit: "送信",
    submit_failed: "アンケートを送信できませんでした。もう一度お試しください。",
    submitted_thanks:
      "ありがとうございます。いただいたフィードバックは Aster Mail の改善に役立てています。すべての回答に目を通しています。",
  },
  calendar: {
    change_not_saved: "この変更は保存されませんでした。",
    panel_open_calendar: "カレンダーを開く",
    panel_load_failed: "カレンダーを読み込めませんでした。",
    panel_try_again: "再試行",
    panel_signed_out: "カレンダーを表示するには、サインインしてください。",
    panel_keys_loading:
      "アカウントのロック解除が完了すると、カレンダーが表示されます。",
    panel_locked:
      "カレンダーを表示するには、Aster Mail のロックを解除してください。",
    panel_no_calendars:
      "まだカレンダーがありません。作成するには、Aster Calendar を開いてください。",
    panel_no_calendars_title: "カレンダーはまだありません",
    panel_no_calendars_hint:
      "ここに予定を表示するには、Aster Calendar でカレンダーを作成してください。",
    panel_unavailable: "Aster Calendar は現在利用できません。",
    panel_refresh_failed:
      "カレンダーを更新できませんでした。保存済みの予定を表示しています。",
    panel_up_next: "次の予定",
    panel_up_next_now: "進行中",
    panel_up_next_in_minutes: "{count} 分後",
    panel_up_next_empty: "今後 7 日間に予定はありません",
    panel_no_events: "予定はありません",
    panel_previous_month: "前の月",
    panel_next_month: "次の月",
    panel_open_event: "カレンダーで開く",
    panel_previous_day: "前日",
    panel_next_day: "翌日",
    panel_show_month: "月を表示",
    panel_hide_month: "月を非表示",
    panel_empty_day:
      "予定はありません。予定を追加するには、時間をクリックします。",
    panel_upcoming: "今後の予定",
    birthday_title: "{{name}} の誕生日",
    panel_save_failed: "予定を保存できませんでした。もう一度お試しください。",
    panel_show_less: "表示を減らす",
    panel_timeline_hint:
      "1 日のタイムライン。予定を追加するには、時間をクリックするかドラッグします。",
    invite_yes: "参加",
    invite_maybe: "未定",
    invite_no: "不参加",
    invite_status_going: "参加します",
    invite_status_maybe: "参加するかもしれません",
    invite_status_declined: "参加しません",
    invite_change_response: "変更",
    invite_added_toast: "カレンダーに追加しました",
    invite_declined_toast: "この招待を辞退しました",
    invite_save_failed: "カレンダーに保存できませんでした",
    invite_saved_locally: "暗号化されたカレンダーに保存しました",
    calendar: "カレンダー",
    month: "月",
    week: "週",
    day: "日",
    agenda: "予定リスト",
    today: "今日",
    previous_period: "前へ",
    next_period: "次へ",
    search_events: "予定を検索",
    only_you_can_read_calendar:
      "カレンダーを読めるのはあなただけです。予定はデバイスから送信される前に暗号化されます。",
    all_day: "終日",
    more_events: "他 {{count}} 件",
    no_upcoming_events: "予定はありません",
    no_upcoming_events_hint: "作成した予定がここに表示されます。",
    new_event: "新規予定",
    edit_event: "予定を編集",
    delete_event: "予定を削除",
    delete_event_confirmation:
      "「{{title}}」を削除しますか。元に戻すことはできません。",
    event_title: "タイトル",
    event_title_placeholder: "タイトルを追加",
    starts: "開始",
    ends: "終了",
    location: "場所",
    location_placeholder: "場所を追加",
    description: "説明",
    description_placeholder: "メモを追加",
    reminder: "通知",
    reminder_none: "通知なし",
    reminder_at_start: "開始時刻",
    reminder_minutes_before: "{{count}} 分前",
    title_required: "この予定のタイトルを追加してください",
    invalid_dates: "有効な開始時刻と終了時刻を入力してください",
    end_before_start: "終了時刻が開始時刻より前です",
    weekday_sun: "日",
    weekday_mon: "月",
    weekday_tue: "火",
    weekday_wed: "水",
    weekday_thu: "木",
    weekday_fri: "金",
    weekday_sat: "土",
    calendar_navigation: "カレンダーナビゲーション",
    aster_calendar: "Aster カレンダー",
    back_to_mail: "Mail に戻る",
    my_calendars: "マイカレンダー",
    attendee_accepted: "参加",
    attendee_declined: "辞退",
    attendee_pending: "返信待ち",
    attendee_tentative: "未定",
    invite_body_canceled:
      "{{organizer}} さんが「{{title}}」をキャンセルしました。",
    invite_body_footer:
      "別のカレンダーアプリから返答するには、添付の invite.ics ファイルを開いてください。",
    invite_body_intro:
      "{{organizer}} さんから「{{title}}」への招待が届いています。",
    invite_body_organizer: "主催者: {{organizer}}",
    invite_body_reply:
      "{{name}} さんが「{{title}}」に「{{response}}」と返答しました。",
    invite_body_updated: "{{organizer}} さんが「{{title}}」を更新しました。",
    invite_body_when: "日時: {{when}}",
    invite_body_where: "場所: {{where}}",
    invite_canceled_subject: "キャンセル: {{title}} @ {{range}}",
    invite_card_add: "カレンダーに追加",
    invite_card_cancel: "キャンセルされた予定",
    invite_card_canceled_chip: "キャンセル済み",
    invite_card_guests: "ゲスト",
    invite_card_in_calendar: "カレンダーに登録済み",
    invite_card_loading: "招待を読み込んでいます...",
    invite_card_organizer_label: "主催者: {{name}}",
    invite_card_organizer_self: "この予定の主催者はあなたです。",
    invite_card_remove_canceled: "キャンセルされた予定を削除",
    invite_card_removed_toast: "予定をカレンダーから削除しました。",
    invite_card_reply: "招待への返答",
    invite_card_reply_no_event: "この予定はカレンダーにありません。",
    invite_card_reply_recorded: "この返答を予定に反映しました。",
    invite_card_reply_unchanged: "この返信で予定は変更されていません。",
    invite_card_reply_unmatched:
      "この返信はこの予定のゲストからではないため、予定は変更されていません。",
    invite_card_request: "招待",
    invite_card_unverified_sender:
      "Aster はこの招待が {{email}} から送信されたことを確認できません。カレンダーに追加したりリンクを開いたりする前に、送信者が信頼できることを確認してください。",
    invite_card_update: "更新された招待",
    invite_card_update_unmatched:
      "このメッセージはこの予定の主催者からではないため、予定は変更されていません。",
    invite_card_you: "自分",
    invite_card_reply_sent: "返答を主催者に送信しました。",
    invite_reply_subject: "{{response}}: {{title}} @ {{range}}",
    invite_subject: "招待: {{title}} @ {{range}}",
    invite_updated_subject: "更新された招待: {{title}} @ {{range}}",
    invite_your_response: "あなたの返答",
    untitled_event: "(タイトルなし)",
    invite_card_join: "会議に参加",
    invite_card_calendar_failed:
      "返答は送信されましたが、Aster はこの予定をカレンダーに追加できませんでした。",
    invite_card_reply_send_failed:
      "返答を送信できませんでした。もう一度お試しください。",
    invite_card_reply_address_unavailable:
      "この招待を受け取ったアドレスからメールを送信できないため、Aster は返答を送信しませんでした。返答するには、そのアドレスを再度有効にしてください。",
    invite_card_organizer_mismatch:
      "この招待は {{sender}} から送信されましたが、主催者は {{organizer}} と記載されています。心当たりがない場合は、返答する前に主催者に確認してください。",
    invite_card_reply_confirm:
      "返答は送信者の {{sender}} ではなく、{{organizer}} に送信されます。この主催者を信頼できる場合にのみ送信してください。",
    invite_card_reply_from: "{{address}} から返信します。",
    invite_card_reply_from_confirm:
      "この招待をどのアドレスで受け取ったかを Aster は判別できません。{{organizer}} には、返答が {{address}} から届いたことが表示されます。",
    invite_card_reply_confirm_send: "返答を送信",
  },
  settings_search: {
    two_factor: "2要素認証",
    account_recovery: "アカウントの復旧",
    actions: "アクション",
    active_sessions: "アクティブなセッション",
    add_ons: "アドオン",
    advanced: "詳細設定",
    allowlist: "許可リスト",
    animations: "アニメーション",
    app_lock: "アプリロック",
    auto_archive: "自動アーカイブ",
    auto_forward: "自動転送",
    auto_label: "自動ラベル",
    auto_clean: "自動クリーンアップ",
    auto_logout: "自動サインアウト",
    auto_update: "自動アップデート",
    badge: "バッジ",
    badge_count: "バッジの件数",
    block: "ブロック",
    bug_report: "不具合の報告",
    build_info: "ビルド情報",
    changelog: "変更履歴",
    checkup: "点検",
    children: "子ども",
    code: "コード",
    composing_and_replies: "作成と返信",
    configuration: "構成",
    confirmations: "確認",
    connect_apple_mail: "Apple Mailに接続",
    contact_support: "サポートに問い合わせる",
    content_protection: "コンテンツの保護",
    control: "操作",
    create: "作成",
    create_ghost_alias: "ゴーストエイリアスを作成",
    credits: "クレジット",
    crypto: "暗号資産",
    custom: "カスタム",
    custom_domain: "カスタムドメイン",
    dns_records: "DNSレコード",
    danger_zone: "危険な操作",
    dark_mode: "ダークモード",
    desktop: "デスクトップ",
    device: "デバイス",
    directories: "ディレクトリ",
    display: "表示",
    domains: "ドメイン",
    download: "ダウンロード",
    duration: "時間",
    duress_pin: "緊急用PIN",
    edit: "編集",
    email: "メール",
    email_forwarding: "メールの転送",
    email_summary: "メールの要約",
    events: "イベント",
    export: "書き出し",
    external_accounts: "外部アカウント",
    features: "機能",
    format: "書式",
    forward: "転送",
    generate: "生成",
    ghost_aliases: "ゴーストエイリアス",
    gmail: "Gmail",
    hardware_keys: "セキュリティキー",
    imap: "IMAP",
    invite: "招待",
    invoices: "請求書",
    key_rotation: "鍵の更新",
    keyboard: "キーボード",
    keyboard_shortcuts: "キーボードショートカット",
    keys: "鍵",
    language: "言語",
    language_and_format: "言語と書式",
    layout: "レイアウト",
    links: "リンク",
    logs: "ログ",
    manage: "管理",
    members: "メンバー",
    motion_and_layout: "モーションとレイアウト",
    navigation_panel: "ナビゲーションパネル",
    notification_sound: "通知音",
    outlook: "Outlook",
    passkeys: "パスキー",
    password: "パスワード",
    password_protected_folders: "パスワードで保護されたフォルダ",
    payment: "支払い",
    payment_method: "支払い方法",
    performance: "パフォーマンス",
    plan: "プラン",
    position: "位置",
    profile: "プロフィール",
    proton: "Proton",
    push: "プッシュ通知",
    quiet_hours: "サイレント時間",
    reading: "閲覧",
    reading_and_conversations: "閲覧とスレッド",
    reading_pane: "閲覧ペイン",
    recovery: "復旧",
    referral_code: "紹介コード",
    rename_hardware_key: "セキュリティキーの名前を変更",
    revoke_smtp_token: "SMTPトークンを失効",
    revoke_device: "デバイスを失効",
    smtp_settings: "SMTPの設定",
    security: "セキュリティ",
    sending: "送信",
    session: "セッション",
    sessions: "セッション一覧",
    settings: "設定",
    setup: "初期設定",
    sound: "サウンド",
    spam: "迷惑メール",
    stats: "統計",
    storage: "ストレージ",
    storage_add_on: "ストレージのアドオン",
    subscriptions: "サブスクリプション",
    support: "サポート",
    swipe: "スワイプ",
    test: "テスト",
    text: "テキスト",
    theme: "テーマ",
    threading: "スレッド",
    tokens: "トークン",
    tracking_protection: "トラッキング防止",
    translation: "翻訳",
    undo_send: "送信の取り消し",
    vacation_reply: "不在時の自動返信",
    vanguard: "Vanguard",
    vision: "視覚",
  },
  guard: {
    step_up_title: "本人確認",
    step_up_description:
      "Guard の設定を変更するには、パスワードを入力してください。",
    step_up_confirm: "続ける",
    step_up_use_passkey: "代わりにパスキーを使用",
    sign_in_waiting_title: "このサインインを承認",
    sign_in_waiting_description:
      "すでにサインインしているデバイスで Aster Mail を開き、このリクエストを承認してください。",
    sign_in_number_label: "あなたの番号",
    sign_in_match_number:
      "スマートフォンまたは承認済みの別のデバイスで Aster Mail を開き、この番号を入力してください。",
    sign_in_starting: "リクエストを開始しています…",
    sign_in_completing:
      "サインインが承認されたので、Aster がサインインを進めています…",
    sign_in_paused:
      "試行回数が多すぎるため、このリクエストは一時停止しています。まもなく再開します。",
    sign_in_denied: "このサインインはもう一方のデバイスで拒否されました。",
    sign_in_expired:
      "もう一度サインインすると、デバイスに新しいリクエストが送信されます。",
    sign_in_error:
      "Aster はこのリクエストを完了できませんでした。やり直すには、もう一度サインインしてください。",
    sign_in_denied_title: "サインインが拒否されました",
    sign_in_expired_title: "リクエストの期限が切れました",
    sign_in_error_title: "サインインを完了できませんでした",
    sign_in_use_code: "代わりに Guard コードを使用",
    sign_in_code_label: "Guard コード",
    sign_in_code_hint:
      "もう一方のデバイスで「設定」>「Guard」を開くと、5 文字のコードが表示されます。",
    sign_in_code_submit: "続ける",
    sign_in_code_wrong:
      "このコードは使用できませんでした。もう一方のデバイスを確認して、もう一度お試しください。",
    sign_in_use_rescue: "レスキューコードを使用",
    sign_in_rescue_label: "レスキューコード",
    sign_in_rescue_hint:
      "レスキューコード全体を、5 つのグループすべてまとめて入力してください。72 時間の待機後にアカウントが開き、お使いのデバイスで停止することもできます。",
    sign_in_rescue_submit: "レスキューを開始",
    sign_in_rescue_invalid:
      "このレスキューコードは使用できませんでした。確認して、もう一度お試しください。",
    sign_in_rescue_incomplete:
      "入力されたのはレスキューコードの一部だけです。レスキューコードは 25 文字の 1 つのコードなので、5 つのグループすべてをまとめて入力してください。",
    sign_in_rescue_not_allowed:
      "このサインインからはレスキューを開始できません。前の画面に戻り、パスワードでサインインしてから、もう一度お試しください。",
    sign_in_rescue_paused:
      "試行回数が多すぎます。15分待ってから、レスキューコードをもう一度入力してください。",
    sign_in_rescue_in_progress:
      "このアカウントではすでにレスキューが進行中です。完了時期はメールで確認できます。",
    sign_in_rescue_failed:
      "レスキューを開始できませんでした。接続を確認して、もう一度お試しください。",
    sign_in_rescue_only:
      "このサインインを承認できるデバイスがありません。アカウントに戻るには、レスキューコードを入力してください。",
    sign_in_code_or_rescue:
      "このサインインを承認できるデバイスがありません。いずれかのデバイスの Aster Guard に表示されるコードを入力するか、レスキューコードを使用してください。",
    sign_in_no_approver_title: "本人確認",
    setup_on_phone:
      "Aster Guard をオンにするには、スマートフォンで Aster Mail アプリを開き、「設定」>「Aster Guard」に移動します。その後は、スマートフォンで新しいサインインを承認します。",
    setup_on_phone_done: "OK",
    error_setup_on_phone:
      "Aster Guard をオンにするには、スマートフォンで Aster Mail アプリを開き、「設定」>「Aster Guard」に移動します。ここではオンにできません。",
    error_phone_device_required:
      "この設定をオンにするには、まず Aster Mail アプリでスマートフォンを Aster Guard に追加してください。",
    error_no_approver:
      "これを承認できる Aster Guard デバイスがありません。サインアウトしてからもう一度サインインし、レスキューコードを使用してください。",
    sign_in_no_method:
      "このサインインを承認できるデバイスがなく、アカウントにレスキューコードもありません。アカウントに戻るには、復旧キーでパスワードをリセットしてください。",
    sign_in_on_hold:
      "複数のリクエストに応答がなかったため、このアカウントのサインインは一時停止されています。約1時間後にもう一度お試しください。",
    sign_in_rescue_started:
      "レスキューを開始しました。{{date}} 以降にサインインできます。それまでは、サインイン済みのどのデバイスからでも停止できます。",
    sign_in_back: "サインインに戻る",
    link_device_needs_approver:
      "このアカウントでは Guard がオンになっているため、新しいデバイスは Guard を設定したデバイスで承認する必要があります。Guard を設定したデバイスで Aster を開き、もう一度お試しください。",
    link_device_keys_changed:
      "リンク中にデバイスの鍵が変更されました。新しいコードでやり直してください。",
    link_device_replace_old:
      "このデバイスは古い鍵でアカウントにリンク済みです。もう一度リンクするには、まず古いリンクを取り消してください。",
    link_device_replace_button: "古いリンクを取り消して続行",
    link_device_replace_failed:
      "古いリンクを取り消せませんでした。設定 > セキュリティ > 信頼済みデバイスで取り消してから、もう一度お試しください。",
    link_device_replace_held:
      "アカウントを保護するため、Aster Guard が古いリンクの削除を保留しています。保留が終わったら、このデバイスをもう一度リンクしてください。",
    link_device_not_allowed:
      "このデバイスは古い鍵でアカウントにリンク済みです。設定 > セキュリティ > 信頼済みデバイスで取り消してから、もう一度リンクしてください。",
    mail_app_activates_at:
      "アカウントがこのデバイスを承認しました。{{date}} に有効になり、その時点でサインインします。Aster を開いたままにしてください。",
    mail_app_activation_title: "このデバイスが有効になるのを待っています",
    approve_title: "サインインしようとしているのはあなたですか？",
    approve_description:
      "新しいデバイスがあなたのアカウントにサインインしようとしています。このサインインを開始したのがあなたの場合にのみ承認してください。",
    approve_device_label: "デバイス",
    approve_location_label: "場所",
    approve_time_label: "時刻",
    approve_device: "{{os}} の {{browser}}",
    approve_unknown_device: "不明なデバイス",
    approve_device_named: "名前:「{{name}}」",
    approve_number_label: "新しいデバイスに表示されている番号を入力",
    approve_confirm: "承認",
    approve_deny: "拒否",
    approve_wrong_number:
      "番号が一致しません。新しいデバイスを確認して、もう一度お試しください。",
    approve_request_ended:
      "このサインインリクエストは終了しました。サインインするには、新しいデバイスでやり直してください。",
    approve_number_rejected:
      "番号が一致しないため、Guard はこのサインインを拒否しました。サインインするには、新しいデバイスでやり直してください。",
    approve_unlock_first:
      "承認するには、まずこのデバイスで Aster のロックを解除してください。",
    approve_keys_changed:
      "新しいデバイスの鍵が変更されたため、Aster は承認できません。そのデバイスで新しいサインインを開始してください。",
    approve_error:
      "Aster は応答を送信できませんでした。もう一度お試しください。",
    approve_approved: "新しいデバイスを承認しました",
    approve_denied: "サインインを拒否しました",
    push_sign_in:
      "新しいデバイスがあなたのアカウントへのサインインを求めています。Aster Mail を開いて確認してください。",
    push_activity:
      "アカウントに新しい Aster Guard のアクティビティがあります。Aster Mail を開いて確認してください。",
    push_ended: "アカウントへのサインインリクエストが終了しました。",
    switch_account_title: "別のアカウントへのサインインリクエスト",
    switch_account_message:
      "{{email}} へのサインインリクエストが待機中です。確認するにはそのアカウントに切り替えてください。",
    switch_account_confirm: "アカウントを切り替える",
    link_device_step_up_failed:
      "Aster Guard はこの承認のための本人確認ができませんでした。もう一度お試しください。",
    code_title: "Guard コード",
    code_description:
      "新しいデバイスで Guard コードを求められたら、そのデバイスにこのコードを入力してください。コードは 30 秒ごとに変わります。",
    code_copy: "コピー",
    code_copied: "Guard コードをコピーしました",
    code_unavailable:
      "このデバイスには Guard コードがありません。ここに表示するには、すでに Aster Guard があるデバイスからこのデバイスを承認してください。",
    code_seconds_left: "{{seconds}} 秒後に変更",
    setup_step_counter: "ステップ {{step}}/3",
    setup_choose_title: "保護機能を選択",
    setup_choose_description:
      "Aster Guard は、重要なアカウント変更が反映される前に、信頼できるデバイスで確認を求めます。これらの設定は後で変更できます。",
    setup_new_device_approval: "新しいデバイスを承認",
    setup_new_device_approval_description:
      "新しいデバイスは、すでに使用しているデバイスで承認した後にのみサインインできます。",
    setup_approve_mail_apps: "メールアプリを承認",
    setup_approve_mail_apps_description:
      "新しい Bridge 接続と SMTP トークンは、承認した後にのみ使用できます。",
    setup_hold_changes: "重要な変更を保留",
    setup_hold_changes_description:
      "重要な変更は反映されるまで待機するため、自分が行っていない変更を取り消す時間があります。",
    setup_scope_forwarding: "転送とメールルール",
    setup_scope_recovery_password: "復旧オプションとパスワード",
    setup_scope_security_export: "セキュリティ設定とデータのエクスポート",
    setup_recovery_wait: "アカウント復旧に待機時間を追加",
    setup_recovery_wait_description:
      "アカウント復旧は 72 時間待機し、承認済みのデバイスで停止できます。",
    setup_rescue_title: "レスキューコードを保存",
    setup_rescue_description:
      "承認済みのデバイスをすべて失った場合、このコードを使うと 72 時間の待機後に Aster Guard をオフにできます。Aster で再表示することはできないため、安全な場所に保管してください。",
    setup_rescue_copied: "レスキューコードをコピーしました",
    setup_rescue_file_heading: "Aster Guard レスキューコード",
    setup_rescue_one_code:
      "これは 1 つのコードで、5 つの別々のコードではありません。使用するときは 25 文字すべてを入力してください。",
    setup_rescue_saved: "レスキューコードを安全な場所に保存しました",
    setup_rescue_confirm_label:
      "保存したことを確認するため、レスキューコードの最後の 5 文字を入力してください",
    setup_confirm_title: "Aster Guard をオンにする",
    setup_confirm_description:
      "完了するには、本人確認を行ってください。このデバイスが最初の承認済みデバイスになります。",
    setup_confirm_button: "オンにする",
    setup_already_on:
      "このアカウントでは Aster Guard がすでにオンになっています。",
    setup_error:
      "Aster Guard をオンにできませんでした。もう一度お試しください。",
    setup_wrong_credentials:
      "パスワードまたはコードが正しくありません。もう一度お試しください。",
    setup_code_used:
      "このコードはすでに使用されています。新しいコードが表示されるまで待ってから、もう一度お試しください。",
    setup_locked:
      "試行回数が多すぎます。数分待ってから、もう一度お試しください。",
    setup_done_title: "Aster Guard がオンになりました",
    setup_done_description:
      "新しいデバイスでサインインするときは、ここで承認するか、下の Guard コードを入力してください。",
    section_title: "Aster Guard",
    section_description:
      "信頼できるデバイスから、新しいデバイスを承認し、重要な変更を保留します。",
    section_set_up: "設定",
    section_off: "オフ",
    section_on: "オン",
    switches_error:
      "Aster は Guard の設定を変更できませんでした。もう一度お試しください。",
    switches_joined: "このブラウザでサインインを承認できるようになりました。",
    switches_paused_until:
      "拒否されたリクエストが繰り返されたため、承認の確認は {{time}} まで一時停止しています。",
    switches_recovery_wait_pending:
      "待機期間が終了すると、復旧の待機時間がアカウント復旧の保護を開始します。",
    switches_no_rescue_code:
      "アカウントにレスキューコードがありません。コードがないと、承認用のデバイスをすべて失った場合にアカウントに戻れなくなります。",
    switches_single_approver:
      "サインインを承認できるデバイスは 1 台だけです。そのデバイスを失うと、アカウントに戻るにはレスキューコードが必要になります。アカウントへのアクセスを維持するには、承認用のデバイスをもう 1 台追加し、レスキューコードを安全な場所に保管してください。",
    rescue_row_title: "レスキューコード",
    rescue_row_body:
      "コードを紛失した場合や、他の人に見られた可能性がある場合は、新しいコードを作成してください。",
    rescue_rotate_button: "新しいコードを作成",
    rescue_rotate_title: "新しいレスキューコードを作成",
    rescue_rotate_description:
      "新しいコードが有効になると、古いコードは使えなくなります。Aster では再表示できないため、新しいコードは安全な場所に保管してください。",
    rescue_rotate_confirm: "このコードを使用",
    rescue_rotate_applied: "新しいレスキューコードが有効になりました。",
    rescue_rotate_held: "新しいレスキューコードは {{time}} に有効になります。",
    rescue_rotate_error:
      "新しいレスキューコードを作成できませんでした。もう一度お試しください。",
    switches_not_an_approver:
      "このブラウザではサインインの承認や Guard の変更ができません。ここで変更するには、承認用デバイスとして追加してください。",
    switches_locked_reason: "これを変更できるのは承認デバイスだけです。",
    section_info_title: "Aster Guard について",
    section_info_description:
      "Aster Guard は、新しいサインインをすべて信頼済みのデバイスで承認し、危険な変更は取り消せるように保留します。これらの設定は、サインインを承認するデバイスからのみ変更できます。スイッチが淡色表示の場合、このブラウザはまだ承認デバイスではありません。信頼済みのデバイスから追加してください。",
    switches_add_this_browser: "このブラウザを追加",
    switches_join_waiting:
      "すでにサインインを承認できるデバイスで、次の番号を入力してください：",
    switches_join_failed:
      "このブラウザは追加されませんでした。もう一度お試しください。",
    switches_turning_off_at: "{{time}} にオフになります",
    devices_title: "承認用デバイス",
    devices_this_device: "このデバイス",
    devices_added_at: "{{time}} に追加",
    devices_remove: "削除",
    devices_remove_title: "このデバイスを削除しますか？",
    devices_remove_this_device:
      "このデバイスはサインインの承認を停止し、Guard の設定も変更できなくなります。",
    devices_remove_held: "このデバイスは {{time}} に削除されます。",
    devices_remove_error:
      "Aster はデバイスを削除できませんでした。もう一度お試しください。",
    devices_removed: "デバイスを削除しました",
    held_title: "確認待ち",
    held_applies_at: "{{time}} に反映（{{left}}）",
    held_skip: "今すぐ確認",
    held_cancelled: "変更を取り消しました。",
    held_skipped: "変更を適用しました。",
    held_error:
      "Aster はこの変更を更新できませんでした。もう一度お試しください。",
    held_already_ended:
      "この変更はすでに終了しているため、取り消すものはありませんでした。",
    held_stale:
      "リクエスト後にアカウントが変更されたため、Aster はこの変更を適用できませんでした。",
    held_toast: "{{time}} まで保留中",
    held_toast_confirm:
      "この端末でこの変更を確認すると、すぐに適用されます。確認しない場合は {{time}} に適用されます。",
    held_view: "表示",
    held_kind_forwarding_change: "転送の変更",
    held_kind_mail_rule_change: "メールルールの変更",
    held_kind_mail_app_activation: "新しいメールアプリ",
    held_kind_guard_device_remove: "承認用デバイスの削除",
    held_kind_recovery_email_change: "復旧用メールアドレスの変更",
    held_kind_recovery_phone_change: "復旧用電話番号の変更",
    held_kind_password_change: "パスワードの変更",
    held_kind_second_factor_off: "2 要素認証がオフ",
    held_kind_data_export: "データのエクスポート",
    held_kind_pgp_export: "PGP 鍵のエクスポート",
    held_kind_guard_switches_off: "Guard の保護がオフ",
    held_kind_account_recovery: "アカウント復旧",
    held_kind_rescue: "Guard レスキュー",
    held_kind_rescue_code_rotation: "新しいレスキューコード",
    held_kind_unknown: "アカウントの変更",
    not_me: "自分ではありません",
    panic_title: "アカウントを保護",
    panic_description:
      "Guard は、このデバイスより前に承認されていないすべてのセッションとデバイスをサインアウトし、新しい承認用デバイスを削除し、保留中の変更を取り消して、サインインの確認を 1 時間停止します。",
    panic_confirm: "アカウントを保護",
    panic_done_title: "アカウントは保護されました",
    panic_done_info_title: "何が起きたか",
    panic_done_info_description:
      "別の人がアカウントを使っている可能性があると Aster Guard に伝えました。その人を締め出すため、Guard はこのデバイスより前に承認されていないセッションをすべてサインアウトし、後から追加された承認デバイスを削除し、保留中の変更をすべてキャンセルしました。メール、連絡先、設定はそのままです。侵入した人がパスワードを知っている可能性があるため、次にパスワードを変更してください。",
    panic_done_description:
      "Guard がアカウントを保護しました。変更された内容は次のとおりです。",
    panic_signed_out_sessions: "サインアウトしたセッション：{{count}}",
    panic_removed_devices: "削除したデバイス：{{count}}",
    panic_cancelled_changes: "取り消した変更：{{count}}",
    panic_change_password: "パスワードを変更",
    panic_password_later:
      "パスワードを変更するには、7 日以上承認用デバイスとして使われているデバイスを使用してください。",
    panic_error:
      "Aster はアカウントを保護できませんでした。もう一度お試しください。",
    panic_needs_approver:
      "これを使うには、承認用デバイスのいずれかで Aster Mail を開いてください。",
    recovery_held_title: "復旧は保留中です",
    recovery_held_body:
      "Guard はアカウント復旧を 72 時間保留します。承認用デバイスが停止しない限り、新しいパスワードは {{time}} に有効になります。",
    rescue_waiting_title: "レスキュー進行中",
    rescue_applied_title: "レスキュー完了",
    rescue_applied_body:
      "Aster Guard はオフになりました。パスワードでサインインし、アカウントを保護するために Guard をもう一度設定してください。",
    rescue_sign_in: "サインイン",
    rescue_stopped_title: "レスキューは停止されました",
    rescue_stopped_body:
      "アカウントにサインインしているデバイスがこのレスキューを停止したため、Aster Guard はオンのままです。",
    veto_title: "レスキューを停止",
    veto_working: "レスキューを停止しています…",
    veto_done_title: "レスキューは停止されました",
    veto_done_body:
      "レスキューは停止され、Aster Guard はオンのままです。アカウントを安全に保つため、パスワードを変更してください。",
    veto_invalid: "このリンクは期限切れか、すでに使用されています。",
    veto_error:
      "レスキューを停止できませんでした。もう一度お試しいただくか、承認済みのデバイスでサインインして停止してください。",
    veto_sign_in: "サインインへ",
    veto_prompt:
      "Aster Guard をオフにする、またはアカウントを復旧する操作に心当たりがない場合は、今すぐリクエストを停止してください。Aster Guard はオンのままです。",
    veto_confirm: "リクエストを停止",
    rescue_banner: "Aster Guard をオフにするレスキューが開始されました。",
    rescue_banner_stop: "レスキューを停止",
    rescue_banner_stopped:
      "レスキューを停止しました。Aster Guard はオンのままです。あなたが開始したものでない場合は、すぐにパスワードを変更してください。",
    rescue_banner_error:
      "レスキューを停止できませんでした。もう一度お試しください。",
    criterion_guard: "Aster Guard による新しいデバイスの承認",
    criterion_guard_turning_off: "オフに切り替え中",
    approve_request_label: "サインインリクエストの詳細",
    approve_expires_in: "残り {{time}}",
    approve_expired_chip: "期限切れ",
    approve_approved_body: "新しいデバイスでサインインを完了できます。",
    approve_denied_body:
      "新しいデバイスはサインインできません。サインインしようとしたのがあなたでない場合は、アカウントを守るためにパスワードを変更してください。",
    approve_unknown_location: "不明な場所",
    held_empty_title: "保留中の変更はありません",
    held_empty_body:
      "Guard が重要な変更を保留すると、ここに表示され、取り消すことができます。",
    held_count: "保留中：{{count}}",
    held_status_chip: "保留中",
    held_urgent_chip: "要確認",
    held_urgent_body:
      "心当たりがない場合は、今すぐ取り消してアカウントを保護してください。",
    held_progress_label: "待機期間",
    setup_hold_scopes_title: "保留する変更",
    panic_will_sign_out:
      "新しいセッションと未承認のセッションをすべてサインアウト",
    panic_will_remove_devices:
      "このデバイスより後に追加された承認デバイスを削除",
    panic_will_cancel_changes: "保留中の変更をすべてキャンセル",
    section_protections_count: "{{total}} 件中 {{on}} 件の保護がオン",
    section_on_description:
      "承認済みのデバイスがサインインと重要な変更を保護します。",
    intro_title: "Aster Guard",
    intro_lead:
      "Aster Guard では、新しいサインインはすべてご自身のデバイスで承認され、危険な変更は取り消せるように一定時間保留されます。",
    intro_approve_title: "新しいサインインを承認",
    intro_approve_body:
      "新しいデバイスに表示された数字を、信頼できるスマートフォンで入力します。",
    intro_hold_title: "リスクのある変更を保留",
    intro_hold_body:
      "パスワード、復旧、転送の変更は、信頼できる端末で確認するまで保留されるので、止めることができます。",
    intro_rescue_title: "レスキューコードを保管",
    intro_rescue_body:
      "すべてのデバイスを失っても、レスキューコードを使えばアカウントに戻れます。Aster の担当者が代わりに Guard をオフにすることはできません。",
    intro_note:
      "Aster Guard はすべてのプランで無料で使え、設定は 1 分ほどで終わります。",
    intro_start: "Aster Guard を設定",
    intro_not_now: "後で",
    section_header_on: "Aster Guard はオンです",
    section_header_off: "Aster Guard はオフです",
    section_header_on_description:
      "新しいサインインには、いずれかのデバイスでの承認が必要です。",
    section_more_devices: "+{{count}}",
    section_protections_title: "保護機能",
    section_off_description:
      "Aster Guard はオフです。設定すると、信頼できるデバイスから新しいデバイスを承認できます。",
    setup_scope_forwarding_description:
      "新しい転送先アドレスとメールルールの変更は、待機期間の後に適用されます。",
    setup_scope_recovery_password_description:
      "パスワードの変更と新しい復旧用メールアドレスや電話番号は、待機期間の後に適用されます。",
    setup_scope_security_export_description:
      "2 要素認証のオフとデータや鍵のエクスポートは、待機期間の後に適用されます。",
    panic_sessions_label: "件のセッションをサインアウト",
    panic_sessions_label_one: "件のセッションをサインアウト",
    panic_sessions_label_other: "件のセッションをサインアウト",
    panic_devices_label: "台のデバイスを削除",
    panic_devices_label_one: "台のデバイスを削除",
    panic_devices_label_other: "台のデバイスを削除",
    panic_changes_label: "件の変更を取り消し",
    panic_changes_label_one: "件の変更を取り消し",
    panic_changes_label_other: "件の変更を取り消し",
    error_paused:
      "試行回数が多すぎるため、Aster Guard はこのリクエストを一時停止しました。{{time}} に再試行できます。",
    error_paused_soon:
      "試行回数が多すぎるため、Aster Guard はこのリクエストを一時停止しました。しばらくしてからもう一度お試しください。",
    error_too_many:
      "現在、このアカウントへのサインインリクエストが多すぎます。{{time}} に再試行できます。",
    error_too_many_soon:
      "現在、このアカウントへのリクエストが多すぎます。しばらく待ってから、もう一度お試しください。",
    error_request_gone:
      "このリクエストは期限切れか、別のデバイスですでに応答済みです。",
    error_device_required:
      "この操作は承認済みデバイスでのみ行えます。Aster Guard で承認したデバイスを使用してください。",
    error_not_allowed:
      "このデバイスではその操作を行えません。別の承認済みデバイスを使用してください。",
    error_disabled:
      "このアカウントでは Aster Guard がオフになっているため、承認するものはありません。",
    error_request_conflict:
      "別のデバイスが同時にこのリクエストを変更しました。ページを更新して、もう一度お試しください。",
    error_last_device:
      "これは Aster Guard で唯一の承認済みデバイスのため、削除やサインアウトはできません。先に別のデバイスを承認するか、Aster Guard をオフにしてください。",
    error_backup_device_required:
      "Aster Guard をオンにするには、まずスマートフォンや別のコンピュータなど、2 台目のデバイスで Aster にサインインしてください。",
    step_phone_title: "スマートフォンでオンにする",
    step_phone_body: "Aster Mail を開き、設定 > Aster Guard に移動します。",
    step_device_title: "2 台目のデバイスを追加",
    step_device_body: "予備として、別のスマートフォンかパソコンでサインインします。",
    error_device_pending:
      "このデバイスは {{time}} からリクエストを承認できます。",
    error_device_pending_soon:
      "このデバイスはまだ承認されていません。数分後にリクエストを承認できるようになります。",
    error_held:
      "アカウントを保護するため、Aster Guard はこの変更を保留しています。キャンセルしない限り、{{time}} に適用されます。",
    error_held_soon:
      "アカウントを保護するため、Aster Guard はこの変更を保留しています。キャンセルしない限り、まもなく適用されます。",
    error_upgrade:
      "このバージョンの Aster Mail は古くなっています。アプリをアップデートしてから、もう一度お試しください。",
    error_action_invalid:
      "Aster Guard はこのデバイスの署名を確認できませんでした。ページを再読み込みして、もう一度お試しください。",
    error_step_up: "続行するには、もう一度本人確認を行ってください。",
    step_up_password_wrong: "パスワードが正しくありません。",
    step_up_password_wrong_held:
      "パスワードが正しくありません。パスワードの変更が保留中の間は、新しいパスワードではなく現在のパスワードを入力してください。",
    step_up_code_wrong:
      "認証コードが正しくありません。認証アプリに表示されている現在のコードを入力してください。",
    step_up_code_required:
      "認証アプリに表示されている6桁のコードを入力してください。",
    step_up_key_failed:
      "セキュリティキーを確認できませんでした。もう一度お試しください。",
    step_up_attempts_left:
      "アカウントが15分間ロックされるまで、あと{{count}}回試せます。",
    step_up_attempts_left_one:
      "アカウントが15分間ロックされるまで、あと1回試せます。",
    step_up_attempts_left_other:
      "アカウントが15分間ロックされるまで、あと{{count}}回試せます。",
    step_up_locked:
      "誤った試行が多すぎるため、アカウントはロックされています。{{time}}に再度お試しください。",
    step_up_locked_soon:
      "誤った試行が多すぎます。しばらく待ってから、もう一度お試しください。",
    step_up_description_password_held:
      "パスワードの変更が保留中です。本人確認のため、新しいパスワードではなく現在のパスワードを入力してください。認証アプリを使用している場合は、そのコードも入力してください。",
    error_device_keys:
      "このデバイスの Aster Guard キーが無効です。このデバイスを Aster Guard から削除してから、もう一度追加してください。",
    error_device_unknown:
      "Aster Guard はこのデバイスを認識できません。Aster Guard の設定で、もう一度追加してください。",
    error_veto_invalid:
      "このレスキューはすでに完了したか停止されたため、停止できません。",
    error_offline: "オフラインです。接続を確認して、もう一度お試しください。",
    sign_in_paused_until:
      "試行回数が多すぎるため、このリクエストは {{time}} まで一時停止されています。",
    sign_in_again: "もう一度サインイン",
    sign_in_on_hold_title: "サインインは一時停止中です",
    sign_in_on_hold_until:
      "複数のリクエストに応答がなかったため、このアカウントのサインインは一時停止されています。{{time}} に再試行できます。",
    switches_join_denied:
      "もう一方のデバイスで、このブラウザを追加するリクエストが拒否されました。",
    switches_join_expired:
      "このブラウザを追加するリクエストの期限が切れました。もう一度試して、もう一方のデバイスで承認してください。",
    setup_who_for:
      "Aster Guard はリスクの高いアカウント向けです。設定後は、新しいサインインのたびに承認済みデバイスでの承認が必要になり、Aster Guard をオフにするには 24 時間かかります。",
    setup_only_device_warning:
      "このブラウザが唯一の承認済みデバイスになります。このブラウザにアクセスできなくなった場合、サインインにはレスキューコードが必要です。",
    setup_carry_device_tip:
      "設定後に、スマートフォンなど、いつも持ち歩いているデバイスを承認してください。",
    intro_hold_timing_body:
      "パスワードとセキュリティの変更は 24 時間、転送とメールルールは 1 時間、復旧の変更は 72 時間待機するため、その間に停止できます。",
    setup_progress_keys: "ステップ 1/3: このデバイスのキーを作成しています",
    setup_progress_server:
      "ステップ 2/3: アカウントの Aster Guard をオンにしています",
    setup_progress_device:
      "ステップ 3/3: このデバイスを承認済みとして保存しています",
    setup_retry: "再試行",
  },
  settings_keywords: {
    date_headers:
      "日付, 見出し, グループ, セクション, 今日, 昨日, 週, 月, それ以前, 折りたたむ, 差出人, 送信者",
    theme_dark: "ダーク, ダークモード, ナイトモード, 黒背景, テーマ",
    theme_light: "ライト, ライトモード, 白背景, テーマ",
    theme_system: "システム, システムテーマ, 自動テーマ, 端末に合わせる",
    theme_sync_across_devices:
      "テーマの同期, デバイス間で同期, デバイスごとのテーマ, 端末別テーマ, 個別テーマ",
    hide_scrollbars: "スクロールバー, スクロールバーを非表示, スクロール",
    custom_theme_colors_title:
      "テーマカラー, 配色, 紫, 緑, ローズ, オレンジ, ティール, インディゴ, 青, ピンク, 黒, oled, アクセントカラー",
    custom_theme_title:
      "カスタムテーマ, カスタムカラー, パレット, ベースカラー, プレミアムテーマ, starplan",
    font_choice_title:
      "フォント, フォント切り替え, 書体, フォントファミリー, starplan",
    writing_font_title: "作成フォント, 入力フォント",
    email_font_choice_title:
      "メールのフォント, 等幅フォント, 本文フォント, 閲覧用フォント, courier",
    density: "表示密度, レイアウト密度, コンパクト, 標準, ゆったり",
    settings_search_language: "言語, ロケール, 地域, 表示言語",
    date_format: "日付形式, 日付の表示, 年月日, dd/mm/yyyy, mm/dd/yyyy",
    time_format: "時刻形式, 12時間表示, 24時間表示, 時計",
    time_zone: "タイムゾーン, 時間帯, utc, 地域, 現地時間",
    alias_display_name_label:
      "表示名, 名前の変更, ユーザー名, プロフィール写真, アバター, アイコン変更",
    common_recovery_email_label:
      "復旧用メール, 予備のメールアドレス, リセット用メール, パスワードを忘れた",
    session_timeout:
      "セッションタイムアウト, 自動ログアウト, 無操作タイムアウト, 自動サインアウト",
    timeout_duration: "セッションの長さ, 自動サインアウトまでの時間, アイドル時間, 非アクティブ時間",
    key_rotation_interval: "鍵の自動ローテーション, ローテーションの間隔, 鍵の使用期間, ローテーション頻度",
    key_history_limit: "古い鍵, 以前の鍵を保持, 鍵のアーカイブ, 鍵の数",
    common_delete_account:
      "アカウント削除, 退会, アカウント解約, アカウントを閉じる",
    font_size: "文字サイズ, フォントサイズ, 文字を大きく, 拡大, ズーム",
    reduce_motion:
      "視差効果を減らす, アニメーション, トランジション, 動きを減らす",
    high_contrast: "ハイコントラスト, コントラスト, 見やすさ, アクセシビリティ",
    common_change_password_label:
      "パスワード変更, パスワードのリセット, パスワード更新",
    criterion_two_factor:
      "2段階認証, 二要素認証, 2FA, TOTP, 認証アプリ, ワンタイムパスワード, google authenticator",
    settings_search_passkeys:
      "パスキー, FIDO, webauthn, 生体認証, Face ID, Touch ID, 指紋, ハードウェアセキュリティキー, YubiKey, セキュリティキー, USBキー, パスキー名の変更",
    backup_codes: "バックアップコード, リカバリーコード, ワンタイムコード",
    settings_search_account_recovery:
      "アカウント復旧, アカウントの回復, パスワードを忘れた, 復旧方法",
    feature_recovery_codes:
      "リカバリーコード, コードの再生成, バックアップコード, リカバリーフレーズ, ワンタイムコード",
    settings_search_active_sessions:
      "アクティブなセッション, すべてのデバイスからログアウト, 全端末サインアウト, ログイン履歴",
    link_device:
      "デバイスを追加, デバイスをペアリング, 別のデバイスでサインイン, デバイスコード",
    account_security_review_cta:
      "セキュリティを確認, セキュリティ診断, 保護スコア, アカウント保護",
    export_public_key_label:
      "公開鍵のエクスポート, 公開鍵のダウンロード, 公開鍵の共有, 鍵のアルゴリズム, ecc, curve25519, rsa",
    export_private_key_label:
      "秘密鍵のエクスポート, 秘密鍵のダウンロード, 秘密鍵のバックアップ, 鍵のインポート, 鍵のアップロード, 鍵の復元",
    rotate_keys_now:
      "今すぐ鍵をローテーション, 暗号鍵の更新, 鍵のローテーション, 新しい鍵, 鍵の再生成",
    feature_recovery_codes_encryption:
      "リカバリーコード, コードの再生成, バックアップコード",
    storage_format_title: "保存形式, ストレージ形式, ipfs, 分散型",
    attach_public_key_title: "公開鍵を添付, 鍵を共有, PGP鍵ファイル, asc",
    obscure_subject_title:
      "件名を隠す, 暗号化された件名, 保護ヘッダー, 暗号化メールの件名非表示",
    trusted_devices:
      "信頼済みデバイス, 信頼できるデバイス, 記憶されたデバイス, デバイス一覧",
    trusted_devices_revoke:
      "取り消し, デバイスの取り消し, デバイスを削除, 信頼を解除",
    sign_out_all_other:
      "他のすべてのセッションからサインアウト, 他のデバイスからログアウト, すべてサインアウト",
    create_alias:
      "エイリアスを作成, 新しいエイリアス, エイリアス追加, 捨てアド, マスクメール",
    settings_search_custom_domain:
      "カスタムドメイン, 独自ドメイン, ドメイン追加, ドメイン設定",
    domain_purchase_banner_cta:
      "ドメインを購入, ドメイン登録, ドメイン検索, 新しいドメイン",
    verify_all_records:
      "すべてのレコードを確認, ドメイン認証, ドメインの確認, DNS設定",
    settings_search_dns_records: "DNSレコード, MXレコード, DKIM, SPF, DMARC",
    common_delete_alias:
      "エイリアスを削除, エイリアスの削除, エイリアスを無効化",
    current_plan: "現在のプラン, プラン, サブスクリプション, 契約内容",
    manage_plan:
      "プランの管理, プランのアップグレード, アップグレード, プラン変更, pro, star, supernova",
    cancel_subscription:
      "サブスクリプションの解約, 解約, キャンセル, ダウングレード",
    settings_search_payment_method:
      "支払い方法, クレジットカード, カードを追加, カード情報の更新",
    billing_history: "請求履歴, 請求書, 領収書, 支払い履歴",
    settings_search_storage_add_on:
      "ストレージ追加オプション, ストレージ購入, 容量追加, 追加容量",
    your_referral_link: "紹介リンク, 紹介コード, 招待コード, コードを共有",
    copy_link: "リンクをコピー, 友達を招待, 紹介, 共有",
    gmail_import:
      "Gmail, Gmailからインポート, Googleからインポート, Gmailから移行",
    outlook_import:
      "Outlook, Outlookからインポート, Microsoftからインポート, Outlookから移行",
    manual_import:
      "手動インポート, IMAPからインポート, POP3インポート, メール移行, mbox, eml, Proton, ProtonMail",
    bridge_app_name:
      "Aster Bridge, Bridgeのダウンロード, インストーラー, デスクトップBridge, Thunderbird, Apple Mail, Macのメール",
    bridge_cli_name:
      "コマンドライン, CLI, ターミナル, ヘッドレス, SSH, サーバー, aster-bridge",
    smtp_tokens:
      "SMTP設定, SMTPサーバー, SMTPポート, 送信メール, IMAP設定, IMAPサーバー, 受信メール, POP3, JMAP",
    settings_search_connect_apple_mail:
      "Apple Mailに接続, Apple Mailの設定, Macのメール",
    common_push_notifications: "プッシュ通知, 通知をオン, 通知をオフ",
    desktop_notifications: "デスクトップ通知, ブラウザ通知, システム通知",
    ext_v2_notify_sources_title:
      "通知元, 外部アカウント, 接続済みアカウント, アカウント通知",
    notification_sound:
      "通知音, 新着メールの音, サウンド, 音を鳴らす, ミュート",
    iconic_sounds:
      "おなじみのサウンド, 効果音, 通知音, 送信音, 送信取り消し, Asterサウンド",
    badge_count_setting:
      "未読バッジ, バッジの数, アプリアイコンのバッジ, 未読数",
    toast_position:
      "通知の位置, ポップアップの位置, トーストの位置, 右上, 右下, 左上, 左下",
    add_signature: "署名を追加, 新しい署名, 署名を作成",
    signature_mode:
      "署名モード, 署名の編集, HTML署名, リッチテキスト, テキスト署名, 自動, 手動",
    create_template: "テンプレートを作成, 新しいテンプレート, テンプレート追加",
    email_templates_title:
      "メールテンプレート, 定型文, テンプレートの管理, テンプレートの編集, テンプレートの削除",
    settings_search_reading_pane:
      "閲覧ウィンドウ, プレビューウィンドウ, 分割表示",
    settings_view_mode:
      "設定の表示, 設定ポップアップ, 設定を全画面表示, 設定ウィンドウ, 設定を開く",
    feature_undo_send: "送信取り消し, 送信の取り消し, メールの取り消し",
    family_filters_action_mark_read: "既読にする, 既読, 未読",
    auto_advance:
      "アーカイブまたは削除の後, 自動で次へ, 次のメール, 次を開く, 自動で開く",
    swipe_actions: "スワイプ操作, スワイプジェスチャー, 左スワイプ, 右スワイプ",
    alias_pref_unsubscribe_block_contact:
      "送信者をブロック, ブロックリスト, 受信拒否, 迷惑な送信者",
    settings_search_allowlist:
      "許可リスト, ホワイトリスト, 安全な送信者, 信頼できる送信者",
    mail_rules_create_rule:
      "ルールを作成, ルール追加, 新しいフィルタ, フィルタ作成, フィルタ, メールフィルタ, メールの整理, 振り分け",
    settings_search_auto_label: "自動ラベル, 自動ラベル付け, メールにタグ付け",
    settings_search_auto_archive: "自動アーカイブ, 自動でアーカイブ",
    mail_move_to_folder: "フォルダに移動, 移動, フォルダ, 整理",
    smtp_token_generate:
      "トークンを生成, SMTPトークン, SMTPパスワード, アプリパスワード, トークン作成, トークンの取り消し, トークン削除",
    your_feedback:
      "フィードバックを送信, ご意見, バグ報告, 不具合の報告, 機能リクエスト, 機能の提案",
    other_ways_to_reach:
      "サポートに連絡, ヘルプ, お問い合わせ, サポートチケット",
    developer_mode: "開発者モード, デバッグモード, 開発モード",
    network: "ネットワーク, リクエストログ, APIログ, 接続状況",
    updates_check_now: "アップデートを確認, 今すぐ更新, 新しいバージョン",
    settings_search_auto_update: "自動アップデート, 自動更新, 自動的に更新",
    updates_release_notes: "リリースノート, 更新履歴, 新機能, 変更点",
    storage_member_allocation_title:
      "家族のストレージ, メンバーの容量, 容量の割り当て",
    family_invite_member: "メンバーを招待, 家族を招待, メンバー追加",
    fam_org_tab_members: "メンバー, 家族メンバー, メンバーの管理",
    fam_kids_tab:
      "子ども, 子どものアカウント, キッズアカウント, 子供用アカウント",
    email_view_mode:
      "メールの表示モード, ポップアップ, 分割表示, 全画面, メールを開く, 閲覧レイアウト",
    close_popup_on_outside_click:
      "外側をクリックしてポップアップを閉じる, ポップアップ, 外側クリック, 閉じる",
    open_popup_maximized: "ポップアップ, 全画面, 最大化",
    compose_window_mode:
      "作成ウィンドウのモード, フローティング, 全画面で作成, 最小化, 作成レイアウト",
    reduce_transparency: "透明度を下げる, 透明度, ぼかし, 不透明",
    underline_links: "リンクに下線, リンク, 下線, アンダーライン",
    dyslexia_friendly_font:
      "ディスレクシア対応フォント, ディスレクシア, 読字障害, OpenDyslexic, 読みやすいフォント",
    text_spacing: "文字間隔, 字間, 行の高さ, 行間, 間隔",
    compact_mode: "コンパクトモード, 表示密度, 間隔, より多く表示",
    common_enable_shortcuts:
      "ショートカットを有効化, キーボードショートカット, ホットキー, キー割り当て, キーボード操作, スクリーンリーダー, アクセシビリティ",
    common_keyboard_shortcuts:
      "キーボードショートカット, ショートカット一覧, ホットキー一覧, すべてのショートカットを表示",
    low_network_mode_label:
      "低速回線モード, ネットワーク, パフォーマンス, 低速接続, 従量制, データセーバー, テキストのみ, 帯域幅, オフライン",
    primary_address_label: "メインアドレス, メールアドレス, 主アドレス",
    change_address:
      "アドレスの変更, 名前変更, 新しいアドレス, メールアドレス変更",
    common_inactivity_window:
      "無操作時間, 自動ログアウト, セッションタイムアウト, 非アクティブ",
    common_reset_all_settings:
      "すべての設定をリセット, 初期設定, デフォルトに戻す, 初期化",
    settings_search_quiet_hours:
      "通知停止時間, おやすみモード, 通知オフ, 消音, スケジュール, ミュート時間",
    toast_duration:
      "通知の表示時間, ポップアップの表示時間, トーストの表示時間, 表示する長さ",
    notification_content:
      "プライバシー, 差出人を隠す, 件名を隠す, 通知のプレビュー, ロック画面, 内容",
    new_emails: "新着メール, 新着メールの通知, 受信通知",
    replies: "返信, 返信の通知",
    send_test_notification: "テスト通知を送信, テスト通知, 通知を試す",
    muted_categories:
      "ミュートしたカテゴリ, カテゴリをミュート, お得情報, ニュースレター, ソーシャル, 通知, 購入, ディスカッション, 金融, 旅行, ショッピング, プロモーション, 更新",
    translate_incoming: "受信メールを翻訳, 翻訳, 自動翻訳, 言語, bergamot",
    translate_my_languages: "読める言語, 理解できる言語, 翻訳しない",
    translate_never_languages: "翻訳しない言語, 翻訳をスキップ, 言語を除外",
    translation_packs:
      "ダウンロード済みの言語パック, 言語パック, ダウンロード, ストレージ, オフライン, モデルを削除",
    conversation_grouping:
      "スレッド表示, 会話表示, スレッド, メールをまとめる, スレッドごとにグループ化",
    conversation_order: "会話の並び順, 古い順, 新しい順, スレッドの順序",
    thread_count_position:
      "スレッド件数バッジの位置, スレッド件数, バッジの位置",
    reading_pane_position:
      "閲覧ウィンドウの位置, プレビューウィンドウ, 右側, 下, 非表示",
    force_dark_mode_emails:
      "メールを強制的にダークモード, ダークメール, メールの色を反転, メールのダークモード",
    sidebar_width: "サイドバーの幅, サイドバーのサイズ, パネルの幅",
    minimize_sidebar:
      "サイドバーを最小化, サイドバーを折りたたむ, サイドバーを隠す",
    show_reply_buttons: "返信ボタン, 転送ボタン, 返信を非表示, すっきり",
    show_inbox_footer: "フッター, ストレージバー, フッターを非表示, 下部バー",
    show_side_panel:
      "サイドパネルを表示, 連絡先パネル, サイドパネル, サイドパネルをオフ",
    sidebar_layout:
      "サイドバーのレイアウト, サイドバーの並べ替え, フォルダを非表示, ラベルを非表示, エイリアスを非表示, 左パネル",
    default_reply: "デフォルトの返信, 全員に返信, 送信者に返信",
    auto_save_recipients_to_contacts:
      "最近の宛先を連絡先に自動保存, 連絡先の自動保存, 最近の宛先, アドレス帳",
    reactions_enabled: "リアクション, 絵文字リアクション, emoji, いいね",
    emoji_skin_tone: "絵文字の肌の色, emoji, 肌の色, リアクション, 手, 色",
    purge_locked_folder_on_delete:
      "保護フォルダの内容を完全消去, フォルダを消去, メールを破棄, 保護フォルダを削除, 完全削除",
    protected_folders:
      "保護フォルダ, フォルダのパスワード, フォルダをロック, フォルダロックモード, ロック解除",
    folder_lock_mode:
      "フォルダロックモード, 離れたらロック, セッション中はロック解除",
    cancellation_period:
      "取り消し可能時間, 送信取り消しの猶予, 取り消し時間, 秒, 送信の遅延, 遅延送信, 予約送信",
    confirm_delete: "削除の確認, 削除前に確認, 削除する前に確認",
    confirm_permanent_delete: "完全に削除の確認, 完全に削除する前に確認",
    confirm_archive: "アーカイブの確認, アーカイブ前に確認",
    confirm_spam: "迷惑メールの確認, 迷惑メール報告前に確認",
    spam_filter_enabled:
      "迷惑メールフィルタを有効化, 迷惑メールフィルタ, スパムフィルタ, 迷惑メール, スパム設定, フィルタの感度, 低 中 高",
    tracking_protection_enabled:
      "トラッキング防止を有効化, トラッカーをブロック, プライバシー保護, 追跡防止",
    block_spy_pixels:
      "スパイピクセルをブロック, トラッキングピクセル, スパイピクセル, 1x1ピクセル, 開封確認",
    block_tracking_links:
      "トラッキングリンクを除去, utm, リンク追跡, パラメータを削除",
    remote_image_loading:
      "外部画像の読み込み, 外部画像をブロック, 画像を読み込む, リモート画像, 読み込み前に確認",
    block_remote_fonts_label:
      "外部フォントをブロック, 外部フォント, Webフォント",
    block_remote_css_label:
      "外部CSSをブロック, 外部スタイルシート, リモートスタイル",
    image_cache_label: "画像キャッシュ, 保存された画像, 画像を保持",
    image_prefetch_label:
      "画像の事前読み込み, 受信時に画像を読み込む, 開封トラッキング",
    image_cache_clear_label: "保存された画像を消去, 画像キャッシュを削除",
    strip_exif_on_compose_label:
      "画像のメタデータを削除, EXIF, メタデータ除去, 画像のプライバシー, 位置情報",
    send_error_reports_label:
      "エラーレポートを送信, テレメトリ, 診断, クラッシュレポート",
    prefer_plain_text_label:
      "テキスト形式を優先, プレーンテキスト版, テキスト代替, multipart",
    html_rendering_mode_label: "HTML表示をブロック, テキストのみ, HTMLを無効化",
    settings_search_app_lock:
      "アプリロック, PINロック, アプリをロック, PINコード",
    settings_search_duress_pin: "強要時PIN, パニックPIN, 偽PIN, 脅迫",
    plan_feat_vanguard:
      "Aster Vanguard, Vanguard, 高度な保護, ロックダウン, ロックダウンモード",
    info_login_alerts_title:
      "ログイン通知, 新しいログインの通知, サインイン通知",
    external_link_warnings:
      "外部リンクの警告, リンクの警告, 不審なリンク, リンクの確認",
    unsubscribe_confirm: "配信停止, 配信停止の確認, メーリングリスト",
    settings_search_vacation_reply:
      "不在時の自動返信, 自動返信, 不在通知, 休暇, 留守",
    auto_forward_tab_label:
      "自動転送, 転送, メール転送, メールを転送, すべてのメールを転送, リダイレクト",
    settings_search_external_accounts:
      "外部アカウント, 連携アカウント, Gmail同期, メールの取得, 他のメールボックス",
    export_title:
      "メールをエクスポート, メールのダウンロード, メールのバックアップ, mbox, eml, 連絡先のエクスポート, 購読管理, 配信停止, ニュースレター, メーリングリスト",
    folder_retention_add:
      "自動クリーンアップを追加, フォルダの自動整理, 保存期間, 自動削除, 古いメールを削除, 期限切れ",
    inbox_categories:
      "受信トレイのカテゴリ, タブ, カテゴリタブ, 受信トレイの分類, メイン, お得情報, ニュースレター, ソーシャル, 通知, 購入, 金融, 旅行, ショッピング, プロモーション",
    learn_from_category_moves:
      "学習, 学習した送信者, カテゴリを記憶, 自動振り分け, 送信者カテゴリ, 消去, 学習した送信者をクリア, 学習したカテゴリをリセット",
    custom_categories_title:
      "カスタムカテゴリ, カテゴリを追加, 新しいカテゴリ, カスタムタブ",
    settings_search_ghost_aliases:
      "ゴーストエイリアス, ゴーストモード, 期限付きエイリアス, 使い捨てメール, 捨てアド, 匿名アドレス, メールアドレスを隠す, 匿名メール",
    ghost_aliases_compose_cta: "ゴーストモードで作成, ゴースト作成, 匿名で送信",
    settings_search_directories:
      "ディレクトリ, ディレクトリキー, エイリアスの自動作成, ワイルドカードエイリアス, キャッチオール",
    catch_all_label:
      "キャッチオール, キャッチオールアドレス, ワイルドカード, 任意のアドレス",
    settings_search_credits:
      "クレジット, クレジット残高, チャージ, 紹介クレジット, 取引履歴, 更新にクレジットを使用",
    settings_search_build_info:
      "ビルド情報, バージョン, リリース, ビルド番号, 環境, プラットフォーム",
    crypto_status:
      "暗号化の状態, 保管庫, フィンガープリント, 鍵の経過期間, WKD, 鍵サーバー, KDF",
    email_statistics: "メールの統計, メール総数, 使用容量, 未読数",
    service_worker: "Service Worker, SW, キャッシュ, PWA, オフライン",
    vision: "視覚, 見やすさ, コントラスト, 視力, ロービジョン",
    reading: "読みやすさ, 読書, テキスト, 読み心地",
    motion_layout:
      "動きとレイアウト, アニメーション, モーション, レイアウト, 表示密度",
    low_network_mode_section_title:
      "パフォーマンス, 速度, 遅い, 速い, データ通信",
    display_name:
      "表示名, 名前, フルネーム, あなたの名前, 送信者名, プロフィール",
    badges_show_on_profile: "プロフィールに表示, バッジ, プロフィール, 称号",
    badges_show_in_signature: "署名に表示, バッジ, 署名, 称号",
    badges_active_badge: "使用中のバッジ, バッジ, 称号, 実績, バッジを選択",
    common_recovery_email:
      "復旧用メールアドレス, 復旧用メール, 予備のメールアドレス, リセット用メール, パスワードを忘れた",
    recovery_email_reminder:
      "復旧用メールのリマインダー, 復旧リマインダー, リマインダーを非表示, 今後表示しない",
    auth_display_name_optional:
      "表示名, 名前, フルネーム, あなたの名前, 送信者名, プロフィール",
    auth_profile_color: "プロフィールの色, アバターの色, イニシャルの色",
    alias_delivery_folder:
      "配信先, フォルダ, 振り分け先, エイリアス宛メールの振り分け",
    alias_delivery_label: "ラベル, タグ, エイリアスのラベル",
    alias_apply_existing:
      "既存のメールに適用, 既存のメール, 過去のメールを整理, 古いメッセージに適用",
    alias_note_label: "メモ, 備考, コメント, 説明",
    alias_watch_label: "警告, 通知, 予期しない送信者, 流出したアドレス, 迷惑メール",
    common_websites: "ウェブサイト, サイト, 登録したサイト, 使用ドメイン",
    alias_sent_mail_label: "送信済みメール, エイリアスから送信, 送信",
    alias_rules_title:
      "ルール, エイリアスのルール, フィルタ, エイリアスのフィルタ",
    alias_sender_pin_mode_label:
      "モード, 送信者を固定, 送信者の固定, 許可する送信者, 送信者をロック",
    alias_pref_section:
      "環境設定, エイリアスの設定, エイリアスのデフォルト, エイリアスのオプション",
    alias_pref_default_domain:
      "デフォルトのドメイン, エイリアスのドメイン, 新しいエイリアスのドメイン",
    alias_pref_sender_format:
      "送信者の表示形式, 送信者の形式, 差出人名, 転送された送信者, 表示形式",
    alias_pref_readable_reverse:
      "リバースエイリアスに送信者を含める, リバースエイリアス, 返信用エイリアス, 送信者アドレス",
    alias_pref_unsubscribe_action:
      "配信停止ボタンの動作, 配信停止, 購読解除ボタン, ニュースレター",
    alias_pref_disabled_response:
      "ブロックしたメールへの応答, バウンス, 受信拒否, ブロックしたメール, 無効なエイリアス",
    alias_pref_delete_action:
      "エイリアスを削除するとき, エイリアスを削除, エイリアスの削除, エイリアスのゴミ箱",
    sending_blocks_title:
      "エイリアスの送信, エイリアスから送信, 送信を無効化, 送信をブロック, 受信のみ",
    email_aliases:
      "メールエイリアス, エイリアス, 別名アドレス, マスクメール, 転送用アドレス",
    alias_directories_title:
      "ディレクトリ, 自動作成, ワイルドカード, キャッチオールエイリアス",
    allowlist_title:
      "許可リスト, ホワイトリスト, 安全な送信者, 信頼できる送信者, 迷惑メールにしない",
    interface_zoom:
      "インターフェイスのサイズ, ズーム, 拡大縮小, UIサイズ, 表示倍率, 大きく, 小さく",
    theme: "テーマ, ダークモード, ライトモード, ナイトモード, 配色, 外観",
    language_format_title:
      "言語と形式, 言語, ロケール, 地域, 日付形式, 時刻形式",
    language: "言語, ロケール, 翻訳, 表示言語, 地域",
    week_starts_on:
      "週の始まり, 週の開始日, 月曜日, 日曜日, 土曜日, カレンダー",
    auto_forward_title: "自動転送, 転送, メールを転送, リダイレクト",
    reading_and_conversations:
      "閲覧と会話, 閲覧, 会話, スレッド, 受信トレイの表示",
    calendar_invitations: "カレンダー, 招待, 会議, 予定, 自動追加",
    mark_as_read: "既読にする, 既読状態, 未読, 既読, 開封確認, 遅延",
    emails_per_page:
      "1ページあたりのメール数, 表示件数, ページあたり, ページ送り, 一覧の長さ",
    continuous_scrolling:
      "無限スクロール, 連続スクロール, 連続リスト, ページ, ページ分割, さらに読み込む",
    relative_dates: "相対日付, 今日, 昨日, タイムスタンプ, 日付, 時刻",
    show_alias_indicators:
      "エイリアスの表示, エイリアス, インジケーター, バッジ, 配信先",
    sender_pictures:
      "送信者の画像, アバター, 写真, アイコン, イニシャル, プロフィール",
    sender_logos:
      "企業ロゴ, 会社, ロゴ, ファビコン, ブランド, ブランドアイコン",
    translation: "翻訳, 翻訳する, 言語, 外国語",
    navigation_panel:
      "ナビゲーションパネル, サイドバー, ナビゲーション, 左パネル, フォルダ",
    composing_and_replies: "作成と返信, メール作成, 書く, 返信",
    compose_from_selected_alias:
      "選択したエイリアスから作成, エイリアス, 差出人, 送信者, 新規メッセージ",
    undo_send: "送信取り消し, メールの取り消し, 遅延送信, 送信をキャンセル",
    enable_undo_send:
      "送信取り消しを有効化, メールの取り消し, 遅延送信, 送信をキャンセル",
    sent_mail: "送信済み, 送信済みのコピー, 送信済みメールを保存",
    save_sent_copies: "送信済み, 送信済みのコピー, 送信済みメールを保存",
    confirmations: "確認, 実行前に確認, 確認ダイアログ, よろしいですか",
    spam_filtering_title: "迷惑メールフィルタ, 迷惑メール, スパム, フィルタ",
    spam_sensitivity: "迷惑メールの感度, スパムレベル, 厳しさ, 低, 中, 高",
    auto_delete_spam_after:
      "迷惑メールの自動削除, 迷惑メールを削除, 迷惑メールを空にする, 迷惑メールの保存期間",
    mail_trash: "ゴミ箱, 削除済みアイテム, 削除したメール",
    auto_delete_trash_after:
      "ゴミ箱の自動削除, ゴミ箱を空にする, ゴミ箱を削除, ゴミ箱の保存期間",
    advanced: "詳細設定, 高度な設定, デスクトップアプリ, 起動",
    default_email_app: "既定のメールアプリ, mailto, デフォルトのメールアプリ, 既定のクライアント",
    launch_at_login: "サインイン時にAster Mailを開く, 起動時, 自動起動, スタートアップ, ログイン時に開く",
    start_minimized: "最小化して起動, 最小化, バックグラウンド, 起動時に非表示, トレイ",
    close_to_tray: "ウィンドウを閉じても実行を続ける, トレイ, システムトレイ, バックグラウンド, 常駐",
    hide_dock_on_close: "ウィンドウを閉じたらDockから隠す, Dock, メニューバー, アプリスイッチャー, アプリを隠す",
    download_location: "ダウンロード, フォルダ, 保存先, 保存場所, ダウンロードパス, 添付ファイル, download, folder",
    sidebar_mail_items: "メール項目, サイドバー, メールボックス, フォルダ, フォルダを表示, フォルダを非表示",
    sidebar_show_all_folders: "フォルダ, すべてのフォルダを表示, その他のフォルダ, フォルダを展開, サイドバー",
    sidebar_spam_unread_count: "スパム, 迷惑メール, 未読, 件数, カウンター, サイドバー",
    sidebar_label_unread_count:
      "ラベル, タグ, 未読, 件数, カウンター, サイドバー",
    quick_preview_text: "プレビューテキスト, プレビュー, 本文の抜粋, メッセージのプレビュー, プレビュー行数",
    signature: "署名, 結びの言葉, フッター",
    haptic_feedback_title:
      "触覚フィードバック, 振動, バイブレーション, ハプティクス",
    haptic_feedback_label:
      "重要な操作で振動, 触覚フィードバック, 振動, バイブレーション",
    customize_toolbar:
      "ツールバーのカスタマイズ, ツールバー, 操作, ボタン, クイック操作",
    academic_discount_title:
      "学生とジャーナリスト割引, 学割, 学生, ジャーナリスト, 教育, 割引, 学校",
    change_plan:
      "プランの変更, アップグレード, ダウングレード, プラン切り替え, サブスクリプション",
    billing_payment_method:
      "支払い方法, クレジットカード, カード, 支払い, カード情報の更新, PayPal",
    switch_to_yearly: "年払いに切り替え, 年間プラン, 年額, 請求間隔, 節約",
    switch_to_monthly: "月払いに切り替え, 月額, 月間プラン, 請求間隔",
    cancel_plan:
      "プランを解約, 解約, サブスクリプションの解約, ダウングレード, 支払いを停止",
    use_credits_for_renewals:
      "更新にクレジットを使用, クレジット, 更新, 契約更新, クレジット残高",
    recent_transactions: "最近の取引, 取引, 履歴, クレジット履歴, 支払い",
    credits: "クレジット, クレジット残高, チャージ, 残高",
    billing_renewals_heading: "更新, 契約更新, 自動更新, 次回の支払い",
    billing_plan_heading: "プラン, サブスクリプション, 現在のプラン, 契約内容",
    fam_org_manage_billing:
      "請求の管理, 家族の請求, 家族の支払い, ファミリープラン",
    family_leave:
      "ファミリープランから脱退, 家族から抜ける, ファミリーを退出, 自分を削除",
    fam_org_add_member: "メンバーを追加, 招待, 家族メンバー, 利用枠",
    family_members: "メンバー, 家族メンバー, 利用者, 利用枠",
    fam_org_filters_new: "新しいフィルタ, 家族向けフィルタ, 組織のフィルタ",
    fam_org_sec_require_2fa:
      "2段階認証を必須にする, 2FAを必須化, 二要素認証の強制, 家族のセキュリティ",
    fam_org_sec_grace:
      "新メンバーの猶予期間, 猶予期間, 新しいメンバー, 設定期間",
    fam_org_sec_max_sessions:
      "メンバーごとの最大セッション数, セッション制限, 最大セッション数, メンバーごとのデバイス数",
    fam_org_sec_auto_signout:
      "自動サインアウトまでの時間, 自動ログアウト, セッションタイムアウト, 無操作",
    referral_program: "紹介プログラム, 紹介, 友達を招待, コードを共有",
    add_storage:
      "ストレージを追加, ストレージ購入, 容量追加, 追加容量, ストレージ追加オプション",
    storage: "ストレージ, 容量, 空き容量, クォータ, 使用量",
    available_plans:
      "利用可能なプラン, プラン, 料金, アップグレード, 料金プラン",
    compare_plans:
      "すべてのプランを比較, プランの比較, 料金, プランの機能, アップグレード",
    common_contact_support:
      "サポートに連絡, サポート, ヘルプ, お問い合わせ, 請求に関する質問",
    blocked_senders_title:
      "ブロックした送信者, ブロック, ブロックリスト, ブラックリスト, 受信拒否, ブロックしたアドレス",
    bridge_installations:
      "接続済みのインストール, Bridgeデバイス, インストール, ペアリング済み, Bridgeの取り消し",
    bridge_support_title:
      "お困りですか, Bridgeのヘルプ, 設定のヘルプ, トラブルシューティング",
    categories_title: "カテゴリ, タブ, 受信トレイのタブ, 分類",
    default_sender_group: "送信, 差出人アドレス, 送信者",
    compose_defaults_title: "デフォルトの書式, 書式, 作成スタイル",
    plain_text_compose_label:
      "テキスト形式で作成, プレーンテキスト, リッチテキスト, HTML, 形式, 作成",
    compose_default_font_size:
      "デフォルトの文字サイズ, フォントサイズ, 文字サイズ, 作成, デフォルトのフォント",
    compose_default_font_color:
      "デフォルトの文字色, フォントの色, 文字色, 作成, デフォルトの色",
    compose_spellcheck: "スペル, スペルチェック, 赤い下線, 誤字, spelling",
    reply_defaults_title: "返信, 返信の設定, 引用",
    reply_include_quoted:
      "引用テキストを含める, 引用, 引用テキスト, 元のメッセージ, 返信",
    reply_prefix_subject: "件名にRe:を付ける, Re, 件名の接頭辞, 返信の件名",
    default_sender_title:
      "デフォルトの差出人, 差出人アドレス, 送信者として送信, エイリアス, ID",
    display_address_title:
      "表示アドレス, 表示されるアドレス, アカウントのアドレス, カスタムドメイン, エイリアス",
    build_info: "ビルド情報, バージョン, ビルド, リリース, ビルド番号",
    session_account:
      "セッションとアカウント, セッション, アカウントID, デバッグセッション",
    performance: "パフォーマンス, メモリ, 速度, 指標",
    actions: "操作, 開発者向け操作, キャッシュを消去, リセット, デバッグ",
    alias_tab_domains: "ドメイン, カスタムドメイン, 独自ドメイン",
    domain_purchase_purchased_label:
      "購入したドメイン, 購入済みドメイン, 登録済みドメイン",
    encryption_behavior:
      "暗号化の動作, 暗号化, PGP, OpenPGP, エンドツーエンド暗号化",
    auto_discover_keys_title:
      "宛先の鍵を自動検出, WKD, DANE, 鍵サーバー, 鍵の検索, 宛先の鍵",
    encrypt_by_default_title:
      "デフォルトで暗号化, 常に暗号化, PGP, 自動で暗号化",
    require_encryption_title:
      "暗号化を必須にする, 暗号化必須, 暗号化されていないメールをブロック, PGPを強制",
    show_encryption_indicators_title:
      "暗号化インジケーターを表示, 鍵アイコン, 暗号化バッジ, インジケーター",
    publish_keys_wkd_title:
      "鍵をWKDで公開, WKD, Web鍵ディレクトリ, 鍵を公開, 公開鍵",
    alias_pgp_title: "エイリアス, PGP, 署名, 公開鍵, 鍵の共有",
    publish_to_keyservers_title:
      "鍵サーバーに公開, 鍵サーバー, keys.openpgp.org, 鍵を公開",
    keyserver_addresses_title:
      "公開するアドレス, 鍵サーバー, アドレスを公開, 公開鍵のアドレス",
    key_fingerprint: "確認コード, フィンガープリント, 鍵の指紋, 鍵ID",
    external_key_algorithm:
      "アルゴリズム, 暗号アルゴリズム, RSA, ECC, curve25519",
    external_key_expiry: "有効期限, 期限切れ, 失効, 鍵の有効期間",
    external_key_title:
      "自分のOpenPGP鍵, PGP, OpenPGP, GPG, 鍵のインポート, 自分の鍵, 外部の鍵, 秘密鍵",
    external_key_your_key:
      "インポートした鍵, インポート済みの鍵, PGP鍵, 自分の鍵",
    external_key_publish_label:
      "外部の送信者向けに公開, 鍵を公開, 外部の送信者, WKD, 公開鍵",
    external_key_stop_publishing: "公開を停止, 鍵の公開を停止, 鍵を非公開",
    encryption_keys: "暗号鍵, 鍵, PGP鍵, 鍵ペア",
    your_encryption_key:
      "OpenPGP鍵, PGP鍵, OpenPGP, 公開鍵, フィンガープリント",
    current_key_status:
      "現在の鍵の状態, 鍵のステータス, 鍵の経過期間, 現在の鍵",
    export_step_scope_title:
      "エクスポートする内容, エクスポート範囲, データを選択",
    export_scope_settings_title:
      "設定とルール, 設定のエクスポート, ルールのエクスポート, 設定のバックアップ",
    export_security_section_title:
      "確認が必要, 本人確認, 認証, エクスポートのセキュリティ",
    export_security_password_row_title:
      "アカウントのパスワードと2FA, パスワード, 2FA, エクスポートの確認",
    support_email_label:
      "メールサポート, サポートのメールアドレス, お問い合わせ, ヘルプ",
    support_help_label:
      "ヘルプセンター, よくある質問, FAQ, ガイド, ドキュメント, ナレッジベース",
    support_status_label: "サービスの状態, ステータス, 障害, 停止, 稼働状況",
    support_security_label:
      "セキュリティの問題を報告, セキュリティ報告, 脆弱性, バグバウンティ, 責任ある開示",
    folder_retention_title:
      "フォルダの自動クリーンアップ, 保存期間, 自動削除, フォルダの整理, 古いメールを削除",
    mail_rules_templates_button:
      "テンプレート, ルールのテンプレート, プリセットルール, 例",
    ghost_aliases_title:
      "ゴーストエイリアス, ゴーストモード, 使い捨てメール, 捨てアド",
    import_emails_title:
      "メールをインポート, インポート, 移行, メールの引っ越し, メールを移す",
    connected_accounts_title:
      "接続済みアカウント, 連携アカウント, リンクされたアカウント, 外部メールボックス",
    recent_imports:
      "最近のインポート, インポート履歴, 過去のインポート, インポートの状況",
    mail_rules_script: "sieve, フィルタースクリプト, フィルターのインポート, フィルターのエクスポート",
    import_how_it_works: "仕組み, インポートのヘルプ, インポートの方法",
    regroup_conversations_title: "再グループ化, スレッド, 会話, 返信をまとめる",
    regroup_conversations_label:
      "再グループ化, 会話を結合, スレッドを修正, インポートしたメール",
    mail_rules_title: "メールルール, フィルタ, ルール, 振り分け, 整理, 自動化",
    notifications: "通知, アラート, お知らせ",
    desktop: "デスクトップ, デスクトップ通知, ブラウザ通知, システム通知",
    push: "プッシュ, プッシュ通知, モバイル通知, スマホの通知",
    events: "イベント, 通知イベント, 通知する内容",
    product_updates:
      "製品アップデート, ニュース, お知らせ, リリースノート, 製品情報",
    special_offers:
      "特別オファー, キャンペーン, お得情報, 割引, プロモーション, マーケティング",
    quiet_hours:
      "通知停止時間, おやすみモード, 通知オフ, 消音, スケジュール, ミュート時間",
    enable_quiet_hours:
      "通知停止時間を有効化, おやすみモード, 通知オフ, ミュート",
    channels: "チャネル, 通知チャネル, プッシュ, デスクトップ",
    sound_new_notifications:
      "新しい通知でサウンドを再生, サウンド, 通知音, 音声",
    referral_your_discount: "あなたの割引, 割引, 紹介割引, 節約",
    affiliate_program:
      "アフィリエイトプログラム, アフィリエイト, パートナー, 報酬, 収益",
    referral_claim_title:
      "招待されましたか, 招待コード, 紹介特典を受け取る, コードを引き換え",
    send_referral_to_contacts:
      "すべての連絡先にメール, 連絡先にメール, 連絡先を招待, 紹介を共有",
    referral_how_it_works: "仕組み, 紹介の仕組み, 紹介のヘルプ",
    referral_rewards: "特典, 報酬, ボーナス, 無料ストレージ, 獲得",
    referral_history: "紹介履歴, 招待した友達, 過去の紹介",
    account_recovery_title:
      "アカウント復旧, 復旧, アカウントの回復, パスワードを忘れた, 復旧方法",
    recovery_codes_show: "コードを表示, リカバリーコード, バックアップコード",
    common_recover_data_title:
      "データを復元, データの回復, ロックされたデータ, 古いメールのロック解除",
    app_lock_pin:
      "PINアプリロック, PIN, アプリロック, アプリをロック, PINコード, パスコード",
    basics_section_title:
      "基本, 基本設定, パスワード, アカウントのセキュリティ",
    duress_pin: "強要時PIN, パニックPIN, 偽PIN, 脅迫, 強要",
    security_keys:
      "セキュリティキー, YubiKey, FIDO, webauthn, パスキー, ハードウェアキー",
    password: "パスワード, パスワード変更, パスワードのリセット, パスフレーズ",
    change_password:
      "パスワード変更, パスワード, パスワードのリセット, パスフレーズ",
    browsers_and_devices:
      "ブラウザとデバイス, セッション, デバイス, ブラウザ, サインイン中, サインアウト",
    trusted_2fa_title:
      "信頼済みの2FAデバイス, 信頼済みデバイス, デバイスを記憶, 2FAをスキップ",
    authenticator_app:
      "2FA認証アプリ, 2FA, 2段階認証, OTP, TOTP, 認証アプリ, 多要素認証",
    two_factor_auth:
      "2段階認証, 二要素認証, 2FA, OTP, TOTP, 認証アプリ, 多要素認証",
    login_alerts_sessions_title:
      "ログイン通知とセッション, ログイン通知, セッション, サインイン通知",
    login_alerts: "ログイン通知, 新しいサインイン, サインインの通知",
    session_security:
      "セッションのセキュリティ, セッションタイムアウト, セッション",
    recent_sign_ins: "最近のサインイン, サインイン履歴, ログイン履歴",
    forward_secrecy:
      "前方秘匿性, フォワードシークレシー, ラチェット, 鍵のローテーション, PFS",
    encryption: "暗号化, PGP, OpenPGP, 鍵, エンドツーエンド暗号化",
    tracking_protection_title:
      "トラッキング防止, トラッカー, 追跡, スパイピクセル, プライバシー",
    images_section_title: "画像, 外部画像, 写真, 画像を読み込む",
    trusted_image_domains_label: "信頼するドメイン, 画像を常に読み込む, 許可したドメイン, 画像の例外",
    block_remote_images_label:
      "外部画像をブロック, リモート画像, 画像を読み込む, 外部画像, 画像をブロック",
    html_content_section_title:
      "HTMLコンテンツ, HTML, リッチコンテンツ, スタイル, フォント",
    error_reports_title: "エラーレポート, クラッシュレポート, テレメトリ, 診断",
    vanguard_title: "Aster Vanguard, Vanguard, ロックダウン, 高度な保護",
    email_signature_title: "メール署名, 署名, 結びの言葉, フッター",
    show_badges_in_signature:
      "メールにバッジを表示, バッジ, 署名のバッジ, 称号",
    signature_placement: "署名の位置, 引用の上, 引用の下, 配置",
    show_signature_separator: "署名の区切り線, 区切り線, ダッシュ, 署名線",
    show_aster_branding:
      "Aster Mailの透かし, 透かし, ブランド表示, Asterから送信, フッター",
    sound: "サウンド, 音, 音声, 通知音, 音量",
    storage_breakdown_title:
      "ストレージの使用内訳, ストレージ使用量, 容量を使っているもの, 内訳",
    storage_capacity_title: "容量, クォータ, ストレージの上限, 空き容量",
    desktop_bridge_upgrade_title:
      "お気に入りのメールクライアントを使用, Bridge, メールクライアント, IMAP, SMTP, デスクトップクライアント",
    desktop_bridge_title:
      "デスクトップメールクライアント, Bridge, メールクライアント, IMAP, SMTP, メールソフト",
    updates: "アップデート, 更新, 新しいバージョン, アプリの更新",
    updates_auto_label: "アップデートを自動で確認, 自動アップデート, 自動更新",
    vacation_reply_title: "不在時の自動返信, 自動返信, 不在通知, 休暇, 留守",
    build: "ビルド, バージョン, ビルド番号, リリース",
    auth_privacy_policy:
      "プライバシーポリシー, 個人情報保護方針, データポリシー, 法的情報",
    auth_terms_of_service: "利用規約, 規約, サービス規約, 法的情報",
    mail_view_keyboard_shortcuts:
      "すべてのキーボードショートカットを表示, キーボードショートカット, ホットキー, キー割り当て",
    trusted_devices_revoke_all:
      "すべて取り消し, デバイスをすべて削除, すべての信頼を解除",
    screener_title: "スクリーナー, 新しい送信者, 不明な送信者, 初めての送信者",
    screener_hold: "メールを保留, 隔離, 送信者を承認",
    screener_scope: "エイリアス, アドレス, 対象アドレス",
    screener_undecided: "自動削除, 期限, 整理",
    screener_notify: "新しい送信者の通知, アラート",
    screener_bypass_title: "スクリーナーをスキップ, 信頼済み, 例外",
    screener_bypass_contacts: "アドレス帳, 知り合い",
    screener_bypass_sent_to: "送信済み, 送信メール",
    screener_bypass_replies: "返信, 会話, スレッド",
    screener_bypass_allowlist: "ホワイトリスト, 安全な送信者",
    screener_decisions_title: "許可, ブロックした送信者, 判断を変更",
  },
  plan_pricing: {
    title: "すべての Aster サービスを 1 つのプランで",
    subtitle:
      "どのプランにもエンドツーエンド暗号化のメールとカレンダーが含まれ、すべての有料プランに 30 日間返金保証が付いています。",
    tabs_label: "プランの種類",
    tab_personal: "Aster Personal",
    tab_family: "Aster Family",
    billing_label: "お支払い期間",
    monthly: "月払い",
    annual: "年払い",
    save_note: "年払いなら最大 {{ percent }}% お得",
    most_popular: "一番人気",
    free_no_card: "ずっと無料。カード登録は不要です。",
    per_month_annual: "/ 月 (年額 {{ amount }} を一括請求)",
    per_month_monthly: "/ 月 (毎月請求)",
    save_per_year: "年間 {{ amount }} お得",
    save_if_annual: "年払いなら {{ amount }} お得",
    cta_free: "無料で始める",
    cta_plan: "{{ plan }} を始める",
    card_guarantee: "30 日間返金保証",
    apps_label: "含まれるアプリ",
    list_first: "{{ plan }} に含まれるもの:",
    list_next: "{{ plan }} のすべてに加えて:",
    up_to: "最大 {{ number }}",
    unlimited: "無制限",
    storage: "の暗号化ストレージ",
    shared_storage: "の共有ストレージ",
    accounts: "個の独立したアカウント",
    alias_one: "個のメールエイリアス",
    aliases: "個のメールエイリアス",
    domain_one: "個の独自ドメイン",
    domains: "個の独自ドメイン",
    external_account_one: "個の連携メールアカウント",
    external_accounts: "個の連携メールアカウント",
    folders: "個のフォルダー、ラベル、メールルール",
    attachments: "の添付ファイル",
    calendar_one_booking: "個のカレンダーと 1 個の予約ページ",
    calendar_bookings: "個のカレンダーと {{ booking }} 個の予約ページ",
    privacy: "エンドツーエンド暗号化とトラッカーブロック",
    bridge: "ほかのメールアプリで Aster のメールを利用",
    vanguard: "Aster Vanguard のアプリロックとロックダウンモード",
    display_address: "ドメインやエイリアスをメインアドレスに",
    family_aliases: "共有のファミリーエイリアス",
    notes_line:
      "価格は米ドル表示です。初めての有料プランには 30 日間返金保証が付き、いつでも解約できます。",
    compare_all: "すべての機能を比較",
    discounts_line:
      "学生とジャーナリストは、認証後 12 か月間、Star、Nova、Supernova が 30% オフになります。",
    discounts_link: "対象かどうかを確認",
    shared_line:
      "プランを共有するなら、2 人向けの Duo か、最大 6 人で使える Family をお選びください。",
    shared_link: "Duo と Family を比較",
  },
};
