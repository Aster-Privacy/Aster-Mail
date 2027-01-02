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
export const ko = {
  common: {
    safety_number_compare: "안전 번호 비교",
    safety_number_section_title: "암호화",
    safety_number: "안전 번호",
    safety_number_not_verified: "확인되지 않음",
    safety_number_verified: "확인됨",
    safety_number_status_changed: "변경됨",
    safety_number_changed: "안전 번호가 변경됨",
    safety_number_description:
      "{{name}}님만 암호화된 메일을 읽을 수 있는지 확인하려면 직접 만나거나 통화하면서 이 숫자를 {{name}}님의 기기에 표시된 숫자와 비교하세요.",
    safety_number_changed_description:
      "{{name}}님의 암호화 키가 변경되었습니다. 메일은 계속 암호화됩니다. 다른 사람이 {{name}}님의 키를 갖고 있지 않은지 확인하려면 안전 번호를 다시 비교하세요.",
    safety_number_unavailable:
      "지금은 안전 번호를 사용할 수 없습니다. 나중에 다시 시도하세요.",
    safety_number_copy: "번호 복사",
    safety_number_mark_verified: "확인됨으로 표시",
    safety_number_clear: "확인 해제",
    safety_number_record_unreadable:
      "이 연락처의 저장된 확인 정보를 이 기기에서 읽을 수 없습니다. 삭제한 다음 안전 번호를 다시 비교하세요.",
    safety_number_save_failed:
      "확인 상태가 저장되지 않았습니다. 다시 시도하세요.",
    safety_number_check_again: "다시 확인",
    safety_number_unchecked_description:
      "Aster가 이전 확인 내용으로는 {{name}}님의 암호화 키를 확인할 수 없습니다. {{name}}님을 확인됨 상태로 유지하려면 안전 번호를 다시 비교하세요.",
    safety_number_unchecked_send_title: "먼저 안전 번호를 비교할까요?",
    safety_number_unchecked_send_description:
      "Aster가 이전 확인 내용으로는 {{name}}님의 암호화 키를 확인할 수 없습니다. 비교하지 않고 이 메시지를 보내면 {{name}}님은 확인되지 않은 상태로 남고 다음에 다시 묻습니다.",
    safety_number_send_once: "이 메시지 보내기",
    safety_number_unbound_remove:
      "{{name}}님의 현재 암호화 키가 계정과 일치하는지 확인할 수 없어 검증할 수 없습니다. 비교 요청을 중단하려면 검증을 삭제하세요.",
    safety_number_unbound:
      "이 연락처의 암호화 키가 계정과 일치하지 않아 아직 이 안전 번호를 확인할 수 없습니다. 메시지를 보낸 후 다시 시도하세요.",
    couldnt_load: "불러오지 못했습니다.",
    try_again_action: "다시 시도",
    merge_primary_label: "기본",
    merge_make_primary: "기본으로 설정",
    merge_primary_description:
      "기본 연락처의 정보가 유지되고 모든 이메일 주소가 합쳐집니다. 나머지 연락처는 휴지통으로 이동합니다.",
    add_group: "그룹 추가",
    add_new_group: "새 그룹",
    add_to_group: "그룹에 추가",
    added_to_group: "그룹에 추가함",
    app_lock_attempts_remaining_one: "{{count}}회 남음",
    bulk_create_hint:
      "한 줄에 연락처 하나씩 입력합니다. 이름과 이메일 주소를 함께 저장하려면 주소를 꺾쇠괄호로 감쌉니다.",
    bulk_create_placeholder: "Ada Lovelace <ada@example.com>",
    bulk_create_ready: "연락처 {{count}}개를 만들 준비가 되었습니다",
    change_history: "변경 기록",
    change_photo: "사진 변경",
    clear_selection: "선택 해제",
    compose_to_selection: "선택한 연락처에 메일 쓰기",
    contacts_created: "연락처 {{count}}개를 만듦",
    contacts_deleted_one: "연락처 {{count}}개를 삭제했습니다",
    contacts_starred_one: "연락처 {{count}}개에 별표를 표시했습니다",
    contacts_unstarred_one: "연락처 {{count}}개의 별표를 해제했습니다",
    contacts_updated_stat: "업데이트됨",
    conversations_added_label_one:
      "{{count}}개의 대화에 라벨 {{label}}을(를) 추가했습니다",
    conversations_marked_as_not_spam_bulk_one:
      "{{count}}개의 대화를 스팸 아님으로 표시했습니다",
    conversations_marked_as_read_bulk_one:
      "{{count}}개의 대화를 읽음으로 표시했습니다",
    conversations_marked_as_spam_bulk_one:
      "{{count}}개의 대화를 스팸으로 표시했습니다",
    conversations_marked_as_unread_bulk_one:
      "{{count}}개의 대화를 읽지 않음으로 표시했습니다",
    conversations_moved_to_folder_one:
      "{{count}}개의 대화를 {{folder}}(으)로 옮겼습니다",
    conversations_moved_to_inbox_bulk_one:
      "{{count}}개의 대화를 받은편지함으로 옮겼습니다",
    conversations_removed_from_folder_one:
      "{{count}}개의 대화를 {{folder}}에서 제거했습니다",
    conversations_removed_label_one:
      "{{count}}개의 대화에서 라벨 {{label}}을(를) 제거했습니다",
    conversations_restored_bulk_one: "{{count}}개의 대화를 복원했습니다",
    conversations_snoozed_bulk_one:
      "{{count}}개의 대화를 다시 알림으로 설정했습니다",
    conversations_starred_bulk_one: "{{count}}개의 대화에 별표를 표시했습니다",
    conversations_unstarred_bulk_one:
      "{{count}}개의 대화의 별표를 해제했습니다",
    create_contact: "연락처 만들기",
    create_multiple_contacts: "여러 연락처 만들기",
    days_ago_long_one: "{{count}}일 전",
    days_remaining_one: "{{count}}일 남음",
    delete_contacts: "연락처 삭제",
    delete_contacts_confirmation_one:
      "연락처 {{count}}개를 삭제할까요? 이 작업은 되돌릴 수 없습니다.",
    delete_group: "그룹 삭제",
    deselect_contact: "연락처 선택 해제",
    drafts_deleted_one: "{{count}}개의 임시보관 메일을 영구 삭제했습니다",
    email_count_one: "메일 {{count}}개",
    email_group: "그룹에 메일 쓰기",
    emails_added_to_folder_one:
      "{{count}}개의 메일을 {{folder}}에 추가했습니다",
    emails_archived_one: "{{count}}개의 메일을 보관했습니다",
    emails_from_senders_archived_one:
      "{{senders}}의 메일 {{count}}개를 보관했습니다",
    emails_from_senders_deleted_one:
      "{{senders}}의 메일 {{count}}개를 삭제했습니다",
    emails_marked_as_read_one: "{{count}}개의 메일을 읽음으로 표시했습니다",
    emails_moved_to_trash_one: "{{count}}개의 메일을 휴지통으로 옮겼습니다",
    emails_permanently_deleted_one: "{{count}}개의 메일을 영구 삭제했습니다",
    emails_snoozed_until_one:
      "{{count}}개의 메일을 {{time}}까지 다시 알림으로 설정했습니다",
    emails_starred_one: "{{count}}개의 메일에 별표를 표시했습니다",
    emails_unstarred_one: "{{count}}개의 메일의 별표를 해제했습니다",
    emails_will_reappear_one: "{{count}}개의 메일이 {{time}}에 다시 표시됩니다",
    export_selection_vcf: "vCard로 내보내기",
    failed_to_add_to_group: "연락처를 그룹에 추가하지 못했습니다.",
    failed_to_delete_group: "그룹을 삭제하지 못했습니다.",
    failed_to_load_groups: "그룹을 불러오지 못했습니다.",
    failed_to_move_to_trash: "연락처를 휴지통으로 옮기지 못했습니다.",
    failed_to_remove_from_group: "연락처를 그룹에서 제거하지 못했습니다.",
    file_count_one: "파일 {{count}}개",
    frequent_contacts: "자주 사용",
    frequent_contacts_hint:
      "메일을 가장 자주 주고받는 사람이 여기에 표시됩니다.",
    group_contact_count: "연락처 {{count}}개",
    group_member_count: "멤버 {{count}}명",
    group_empty_title: "이 그룹에 연락처가 없습니다",
    group_name: "그룹 이름",
    groups: "그룹",
    hours_ago_long_one: "{{count}}시간 전",
    hours_remaining_one: "{{count}}시간 남음",
    images_count_one: "이미지 {{count}}개",
    import_add_to_group: "가져온 연락처를 그룹에 추가",
    import_clear_all: "모두 지우기",
    import_no_group: "그룹 없음",
    import_search_placeholder: "가져올 연락처 검색",
    import_select_all: "모두 선택",
    in_x_minutes_one: "{{count}}분 후",
    manage_contacts: "연락처 관리",
    merge: "병합",
    merge_and_fix: "병합 및 수정",
    merged_contact_preview: "병합된 연락처",
    minutes_ago_long_one: "{{count}}분 전",
    minutes_remaining_one: "{{count}}분 남음",
    months_ago_long_one: "{{count}}개월 전",
    more_aliases_one: "별칭 {{count}}개 더",
    more_folders_one: "폴더 {{count}}개 더",
    more_labels_one: "라벨 {{count}}개 더",
    n_conversations_archived_one: "{{count}}개의 대화를 보관했습니다",
    n_conversations_moved_to_trash_one:
      "{{count}}개의 대화를 휴지통으로 옮겼습니다",
    newsletters_archived_one: "{{count}}개의 뉴스레터을 보관했습니다",
    no_contact_changes: "아직 변경 사항이 없습니다",
    no_contacts_in_trash: "휴지통이 비어 있습니다",
    no_duplicates_found: "수정할 중복 연락처가 없습니다",
    no_email: "이메일 주소 없음",
    no_frequent_contacts: "자주 사용하는 연락처가 아직 없습니다",
    no_groups_match: "검색과 일치하는 그룹이 없습니다",
    no_groups_yet: "아직 그룹이 없습니다",
    no_other_contacts: "다른 연락처가 없습니다",
    no_published_key: "게시된 키 없음",
    security_center: "보안 센터",
    open_contacts: "연락처 열기",
    other_contacts: "기타",
    other_contacts_hint:
      "메일에서 저장되었지만 아직 이름이 없는 주소가 여기에 표시됩니다.",
    preview_contact: "연락처 미리 보기",
    print_contacts: "연락처 인쇄",
    remove_from_group: "그룹에서 제거",
    removed_from_group: "그룹에서 제거함",
    search_groups: "그룹 검색",
    select_contact: "연락처 선택",
    sender_count_one: "발신자 {{count}}명",
    share_contact: "연락처 공유",
    some_contacts_not_created: "일부 연락처를 만들지 못했습니다.",
    spam_emails_moved_to_trash_one:
      "{{count}}개의 스팸 메일을 휴지통으로 옮겼습니다",
    spam_emails_permanently_deleted_one:
      "{{count}}개의 스팸 메일을 영구 삭제했습니다",
    taps_to_developer_mode_one: "개발자 모드까지 {{count}}번 남았습니다",
    trash_days_left: "{{count}}일 남음",
    undo_change: "변경 실행 취소",
    weeks_ago_long_one: "{{count}}주 전",
    weeks_remaining_one: "{{count}}주 남음",
    delete_folder_account_password: "계정 비밀번호",
    delete_folder_step_up_hint:
      "이 폴더는 비밀번호로 보호되어 있습니다. 삭제하려면 계정 비밀번호를 입력하세요.",
    delete_folder_totp_code: "2단계 인증 코드",
    delete_folder_purge_option: "안에 있는 메일을 영구 삭제",
    delete_folder_purge_warning:
      "영구 삭제된 메일은 모든 기기에서 사라지며 복구할 수 없습니다.",
    delete_folder_purge_acknowledge: "이 메일을 복구할 수 없음을 이해합니다.",
    delete_folder_purged_items:
      "폴더를 삭제하고 {count}개의 메시지를 영구 삭제했습니다.",
    delete_folder_deleted_no_purge:
      "폴더를 삭제했습니다. 안에 있던 메일은 계정에 남아 있습니다.",
    delete_folder_password_required: "계정 비밀번호를 입력하세요.",
    delete_folder_totp_required: "2단계 인증 코드를 입력하세요.",
    mail_key_upgrade_title: "저장된 메일 업데이트 중",
    mail_key_upgrade_running:
      "Aster Mail이 저장된 메시지를 현재 키로 다시 암호화하고 있습니다. 완료될 때까지 이 창을 열어 두세요.",
    mail_key_upgrade_progress: "메시지 {count}개 확인됨",
    mail_key_upgrade_failed:
      "Aster Mail이 저장된 메시지 업데이트를 완료하지 못했습니다. 메일은 변경되지 않았습니다. 연결을 확인한 후 다시 시도하세요.",
    mail_key_upgrade_retry: "다시 시도",
    mail_key_upgrade_done_title: "일부 이전 메시지를 열 수 없습니다",
    mail_key_upgrade_skipped:
      "메시지 {count}개를 아직 업데이트하지 못했습니다.",
    mail_key_upgrade_unreadable:
      "현재 키로는 이전 메시지 {count}개를 열 수 없습니다. 나머지 메일은 평소처럼 작동하며 삭제된 항목은 없습니다. 이 메시지를 열려면 복구 코드, 이전 비밀번호 또는 키 파일로 데이터를 복구하세요.",
    mail_key_upgrade_unreadable_info_title: "일부 메시지가 잠긴 이유",
    mail_key_upgrade_unreadable_info:
      "Aster Mail은 계정에 속한 키로 메일을 암호화합니다. 비밀번호를 변경하거나 계정을 복구한 후에도 이전 메시지에는 예전 키가 필요할 수 있습니다. 데이터를 복구하면 해당 키가 다시 추가됩니다. 모든 메시지를 열 수 있다면 이 창을 닫아도 됩니다.",
    delete_folder_verification_failed:
      "비밀번호와 코드를 확인한 뒤 다시 시도하세요.",
    qr_code: "QR 코드",
    profile_picture_removed: "프로필 사진이 삭제되었습니다",
    failed_remove_profile_picture:
      "프로필 사진을 삭제하지 못했습니다. 다시 시도하세요.",
    remove_photo: "사진 삭제",
    profile_picture_title: "프로필 사진 변경",
    profile_picture_gallery: "갤러리에서 선택",
    profile_picture_gallery_hint: "Aster 배경 중 하나를 선택하세요",
    profile_picture_upload: "기기에서 업로드",
    profile_picture_upload_hint: "JPEG, PNG 또는 WebP, 최대 5MB",
    profile_picture_gallery_failed:
      "갤러리를 불러오지 못했습니다. 연결을 확인한 후 다시 시도하세요.",
    profile_picture_categories: "갤러리 카테고리",
    profile_picture_cat_all: "전체",
    profile_picture_cat_space: "우주",
    profile_picture_cat_night_sky: "밤하늘",
    profile_picture_cat_water: "물",
    profile_picture_cat_planets: "행성",
    profile_picture_cat_landscapes: "풍경",
    profile_picture_cat_forest: "숲",
    profile_picture_cat_cities: "도시",
    profile_picture_cat_aurora: "오로라",
    profile_picture_cat_mountains: "산",
    profile_picture_cat_ocean: "바다",
    profile_picture_cat_desert: "사막",
    profile_picture_credit: "사진: {{credit}}. 자르고 크기를 조정했습니다.",
    toggle_alias: "이 별칭 사용 또는 사용 안 함",
    enter_passphrase: "암호문을 입력하세요",
    app_name: "Aster Mail",
    loading_stuck: "평소보다 오래 걸리고 있습니다",
    boot_failed_title: "Aster Mail을 불러오지 못했습니다",
    boot_failed_text: "연결을 확인한 후 다시 시도하세요.",
    boot_clear_cache: "캐시 지우고 다시 불러오기",
    reload_page: "새로고침",
    loading: "로딩 중...",
    save: "저장",
    cancel: "취소",
    delete: "삭제",
    edit: "편집",
    create: "만들기",
    search: "검색",
    close: "닫기",
    confirm: "확인",
    contact_support: "지원팀에 문의",
    back: "뒤로",
    next: "다음",
    previous: "이전",
    done: "완료",
    yes: "예",
    no: "아니오",
    ok: "확인",
    retry: "재시도",
    refresh: "새로고침",
    copy: "복사",
    copied: "복사됨",
    inactive: "비활성",
    download: "다운로드",
    upload: "업로드",
    unsupported_image_type:
      "이 파일 형식은 지원하지 않습니다. 이미지를 PNG, JPEG, WebP 또는 GIF로 저장한 뒤 다시 시도하세요.",
    csv_too_large:
      "이 CSV는 10,000행을 넘습니다. 모든 행을 가져오려면 작은 파일로 나눠 각각 가져오세요.",
    export: "내보내기",
    import: "가져오기",
    select_all: "모두 선택",
    deselect_all: "모두 선택 해제",
    no_results: "결과를 찾을 수 없습니다",
    show_more: "더 보기",
    show_less: "접기",
    contacts: "연락처",
    send_feedback_to_aster: "Aster에 의견 보내기",
    folders: "폴더",
    add_to_folders: "폴더에 추가",
    more: "더 보기",
    less: "간략히",
    mail: "메일",
    labels: "라벨",
    no_folders_yet: "아직 폴더가 없습니다",
    no_labels_yet: "아직 라벨이 없습니다",
    label_unable_to_decrypt: "복호화할 수 없음",
    aliases: "별칭",
    no_aliases_yet: "아직 별칭이 없습니다",
    storage_used: "사용된 저장 공간",
    storage_under_one_percent: "1% 미만",
    upgrade: "업그레이드",
    of: "중",
    page: "페이지",
    aster_mail: "Aster Mail",
    aster_domains: "Aster Domains",
    aster_apps: "Aster 앱",
    app_name_mail: "메일",
    app_name_calendar: "캘린더",
    app_current_tip: "{{app}} (현재)",
    app_description_mail: "종단 간 암호화 이메일",
    app_you_are_here: "사용 중",
    app_description_calendar: "종단 간 암호화 캘린더",
    app_description_domains: "Buy and manage your domains",
    aster_account: "내 Aster 계정",
    signs_in_as: "Aster 주소: {{email}}",
    workspace_title: "{{name}}의 워크스페이스 | Aster Mail",
    create_folder: "폴더 만들기",
    create_label: "라벨 만들기",
    more_folders: "{{count}}개의 추가 폴더",
    more_labels: "{{count}}개의 추가 라벨",
    saved: "저장됨",
    settings_not_saved: "저장되지 않음",
    saving: "저장 중...",
    searching: "검색 중...",
    update: "업데이트",
    add: "추가",
    resend: "재전송",
    verified: "인증됨",
    not_verified: "미인증",
    reset_all_settings: "모든 설정 초기화",
    restore_defaults_description: "모든 환경설정을 기본값으로 복원합니다",
    reset_confirm_message:
      "모든 설정을 초기화할까요? 모든 환경설정이 기본값으로 복원됩니다.",
    all_settings_reset: "모든 설정이 기본값으로 초기화되었습니다",
    delete_account: "계정 삭제",
    erase_all_data: "모든 콘텐츠와 데이터를 영구적으로 삭제합니다",
    display_name_visible: "워크스페이스의 다른 사용자에게 표시되는 이름",
    inactivity_window: "미사용 기간",
    inactivity_window_description:
      "이 개월 수 동안 사용하지 않은 무료 계정은 영구 삭제됩니다. 경고는 Aster 받은편지함과 복구 이메일로 전송됩니다.",
    inactivity_window_info_title: "미사용 정책 작동 방식",
    inactivity_window_info_description:
      "설정한 기간 동안 계정에 활동이 없으면 계정과 모든 데이터가 영구적으로 삭제됩니다. 활동에는 웹, 데스크톱, 모바일, Bridge 등 모든 클라이언트에서의 로그인이 포함됩니다. 비활성 기간이 {{first}}, {{second}}, {{final}}에 이르면 Aster 받은편지함과 복구 이메일로 경고 이메일이 발송됩니다. 유료 구독자는 이 정책에서 제외됩니다.",
    inactivity_window_step_up_description:
      "보안을 위해 비밀번호를 확인해야 미사용 기간을 변경할 수 있습니다.",
    inactivity_window_months: "{{n}}개월",
    inactivity_window_saved: "미사용 기간을 업데이트했습니다",
    recovery_email: "복구 이메일 주소",
    recovery_email_description: "이 이메일은 계정 복구에 사용됩니다",
    recovery_email_modal_description:
      "이 이메일은 계정에 접근할 수 없을 때 복구하는 데 사용됩니다.",
    recovery_email_readable_notice:
      "이 주소로 인증 메시지와 비밀번호 재설정 메시지를 보내기 위해 Aster Mail은 서버에 이 주소의 읽을 수 있는 사본을 보관합니다.",
    enter_recovery_email: "복구 이메일 입력",
    enter_valid_email: "유효한 이메일을 입력하세요",
    failed_to_save:
      "변경 사항이 저장되지 않았습니다. 연결을 확인하고 다시 시도하세요. 이전 버전은 그대로 있습니다.",
    verification_sent:
      "인증 이메일이 {{email}}로 전송되었습니다. 받은 편지함을 확인하고 링크를 클릭하여 인증하세요.",
    verification_email_sent: "인증 이메일 전송됨",
    failed_verification_email:
      "인증 이메일을 보낼 수 없습니다. 잠시 후 다시 시도하세요. 계정은 변경되지 않았습니다.",
    profile_picture_updated: "프로필 사진이 업데이트되었습니다",
    failed_save_profile_picture:
      "새 프로필 사진을 저장하지 못했습니다. 다시 시도하세요. 이전 사진이 계속 표시됩니다.",
    failed_upload_image: "다시 시도하세요.",
    valid_image_error:
      "이 파일은 지원되는 이미지가 아닙니다. JPEG, PNG 또는 WebP 파일을 사용하세요.",
    image_size_error:
      "이 이미지는 5 MB 제한을 넘습니다. 더 작거나 압축된 이미지를 사용하세요.",
    recovery_conflict:
      "이 주소는 이미 최대 20개의 Aster 계정에 사용되고 있습니다. 다른 주소를 사용하세요.",
    copied_to_clipboard: "클립보드에 복사됨",
    address_copied_to_clipboard: "주소가 클립보드에 복사됨",
    offline: "오프라인",
    offline_features_limited:
      "지금은 오프라인 상태입니다. 다시 연결될 때까지 일부 기능은 작동하지 않습니다.",
    back_online: "다시 온라인",
    dont_ask_again: "다시 묻지 않기",
    enable: "활성화",
    test: "테스트",
    preview: "미리보기",
    general: "일반",
    name: "이름",
    description: "설명",
    color: "색상",
    rename: "이름 변경",
    remove: "제거",
    apply: "적용",
    manage: "관리",
    undo: "실행 취소",
    undo_all: "{count}개 모두 실행 취소",
    send_now: "지금 보내기",
    create_subfolder: "하위 폴더 만들기",
    mute_notifications: "알림 음소거",
    unmute_notifications: "음소거 해제",
    notifications_muted: "알림 음소거됨",
    remove_lock: "잠금 해제",
    lock: "잠금",
    folder_password_settings: "비밀번호 설정",
    lock_all_folders: "보호된 폴더 모두 잠그기",
    lock_all_folders_description: "현재 잠금 해제된 보호 폴더를 모두 잠급니다",
    folder_locked_notice: "폴더를 잠갔습니다",
    folders_locked_notice: "보호된 폴더를 잠갔습니다",
    change_color: "색상 변경",
    change_icon: "아이콘 변경",
    more_information: "자세한 정보",
    delete_folder: "폴더 삭제",
    edit_reschedule: "편집 및 일정 변경",
    reschedule: "일정 변경",
    send_time_updated: "보내는 시간이 업데이트되었습니다",
    cancel_scheduled: "예약 취소",
    unlock_folder: "폴더 잠금 해제",
    lock_folder: "폴더 잠금",
    extra_protection_layer: "폴더 비밀번호",
    lock_folder_description:
      "폴더를 열려면 이 비밀번호가 필요합니다. 폴더 안의 메일은 다른 메일과 같은 방식으로 암호화됩니다.",
    unlock_folder_description:
      "폴더 비밀번호가 제거됩니다. 안의 메일은 같은 방식으로 암호화된 상태를 유지합니다.",
    lock_extra_security:
      "비밀번호는 언제든지 제거할 수 있습니다.",
    rename_folder: "폴더 이름 바꾸기",
    rename_folder_description: "이 폴더의 새 이름을 입력하세요",
    folder_name: "폴더 이름",
    move_folder: "폴더 이동",
    move_folder_description: "새 상위 폴더 선택",
    select_parent_folder: "상위 폴더 선택",
    top_level_no_parent: "최상위 (상위 없음)",
    parent_folder: "상위 폴더",
    create_sublabel: "하위 라벨 만들기",
    move_label: "라벨 이동",
    move_label_description: "이 라벨의 새 상위 라벨 선택",
    select_parent_label: "상위 라벨 선택",
    parent_label: "상위 라벨",
    no_parent_label: "최상위 (상위 라벨 없음)",
    failed_to_move_label: "이 라벨을 이동하지 못했습니다. 다시 시도하세요.",
    label_delete_keeps_sublabels:
      "하위 라벨은 삭제되지 않고 한 단계 위로 이동합니다.",
    move_up: "위로 이동",
    hide_from_sidebar: "사이드바에서 숨기기",
    show_in_sidebar: "사이드바에 표시",
    hidden_from_sidebar: "사이드바에서 숨김",
    alias_hidden_from_sidebar_toast: "별칭을 사이드바에서 숨겼습니다",
    alias_shown_in_sidebar_toast: "별칭을 사이드바에 표시했습니다",
    aliases_all_hidden_from_sidebar:
      "모든 별칭이 사이드바에서 숨겨져 있습니다.",
    labels_sorted_a_to_z: "라벨을 A부터 Z 순으로 정렬했습니다",
    move_down: "아래로 이동",
    sort_a_to_z: "이름순 정렬",
    folders_sorted_a_to_z: "폴더를 이름순으로 정렬했습니다",
    move_to: "이동",
    change_folder_color: "폴더 색상 변경",
    select_a_color: "색상 선택",
    delete_folder_warning:
      "폴더가 삭제됩니다. 이 작업은 되돌릴 수 없습니다. 안에 있던 이메일은 계정에 그대로 남지만 더 이상 이 폴더에 분류되지 않습니다.",
    delete_folder_subfolders: " 하위 폴더는 최상위로 이동됩니다.",
    delete_folder_confirm: "정말로 폴더를 삭제하시겠습니까",
    collapse_all: "모두 접기",
    expand_all: "모두 펼치기",
    unsubscribed_successfully: "구독을 해제했습니다",
    unsubscribe_error_manual:
      "자동으로 구독을 해지할 수 없습니다. 발신자 사이트에서 구독을 해지하려면 링크 열기를 선택하세요.",
    one_click_unsubscribe_available: "원클릭 구독 해제 가능",
    email_unsubscribe_available: "이메일 구독 해제 가능",
    unsubscribe_link_available: "구독 해제 링크 사용 가능",
    folder_name_too_long:
      "폴더 이름은 {{max}}자까지 가능합니다. 더 짧은 이름을 사용하세요.",
    folder_already_exists:
      "같은 이름의 폴더가 이미 있습니다. 다른 이름을 선택하세요.",
    label_name_too_long:
      "라벨 이름은 {{max}}자까지 가능합니다. 더 짧은 이름을 사용하세요.",
    label_already_exists:
      "같은 이름의 라벨이 이미 있습니다. 다른 이름을 선택하세요.",
    saved_at_time: "{{ time }}에 저장됨",
    saved_on_date: "{{ date }}에 저장됨",
    now: "지금",
    new_message: "새 메시지",
    expand: "확장",
    collapse: "축소",
    minimize: "최소화",
    fullscreen: "전체 화면",
    exit_fullscreen: "전체 화면 나가기",
    delete_draft: "임시 저장 삭제",
    remove_formatting: "서식 제거",
    remove_formatting_warning:
      "일반 텍스트로 전환하면 이 임시 저장 메일의 모든 서식이 제거되며, 복원할 수 없습니다. 다른 임시 저장 메일에는 영향이 없습니다.",
    seconds: "초",
    password_protected: "비밀번호로 보호됨",
    open_menu: "메뉴 열기",
    collapse_sidebar: "사이드바 접기",
    expand_sidebar: "사이드바 펼치기",
    close_menu: "메뉴 닫기",
    keyboard_shortcuts: "키보드 단축키",
    skip_to_content: "본문으로 건너뛰기",
    main_navigation: "기본 탐색",
    enable_shortcuts: "단축키 활성화",
    shortcuts_disabled_message:
      "키보드 단축키가 꺼져 있습니다. 사용하려면 설정 > 접근성에서 켜세요.",
    navigation: "탐색",
    actions: "작업",
    global: "전역",
    search_emojis: "이모지 검색...",
    skin_tone: "피부톤",
    skin_tone_default: "기본",
    skin_tone_light: "밝은 톤",
    skin_tone_medium_light: "약간 밝은 톤",
    skin_tone_medium: "중간 톤",
    skin_tone_medium_dark: "약간 어두운 톤",
    skin_tone_dark: "어두운 톤",
    wrap: "줄바꿈",
    unwrap: "줄바꿈 해제",
    source_copied_to_clipboard: "소스가 클립보드에 복사됨",
    phone: "전화번호",
    company: "회사",
    street: "거리",
    city: "도시",
    state: "주/도",
    country: "국가",
    birthday: "생일",
    birthday_month: "월",
    birthday_day: "일",
    birthday_year_optional: "연도(선택 사항)",
    notes: "메모",
    hide_notes: "메모 숨기기",
    sender_note_load_failed: "메모를 불러오지 못했습니다.",
    sender_note_save_failed: "메모를 저장하지 못했습니다.",
    favorite: "즐겨찾기",
    favorited: "즐겨찾기에 추가됨",
    added_to_favorites: "즐겨찾기에 추가했습니다",
    removed_from_favorites: "즐겨찾기에서 제거했습니다",
    favorites: "즐겨찾기",
    has_email: "이메일 있음",
    has_phone: "전화번호 있음",
    has_company: "회사 있음",
    recently_added: "최근 추가됨",
    sort: "정렬",
    delete_contact: "연락처 삭제",
    delete_selected_contacts: "선택한 연락처 삭제",
    search_contacts: "연락처 검색...",
    later_today: "오늘 나중에",
    tomorrow: "내일",
    this_weekend: "이번 주말",
    next_week: "다음 주",
    next_month: "다음 달",
    tomorrow_morning: "내일 아침",
    in_one_hour: "1시간 후",
    tonight: "오늘 밤",
    tomorrow_afternoon: "내일 오후",
    monday_morning: "월요일 아침",
    search_senders: "발신자 검색...",
    no_senders_found: "발신자를 찾을 수 없습니다",
    no_emails_to_process: "처리할 이메일이 없습니다",
    archive_emails_from_sender: "발신자의 이메일 보관",
    delete_emails_from_sender: "발신자의 이메일 삭제",
    move_emails_from_sender: "발신자의 이메일 이동",
    compose_new_email: "새 이메일 작성",
    refresh_inbox: "받은 편지함 새로고침",
    inbox_refreshed: "받은 편지함을 새로고침했습니다",
    upgrade_plan: "플랜 업그레이드",
    alias_limit_reached: "별칭 제한에 도달했습니다",
    delete_alias: "별칭 삭제",
    delete_domain: "도메인 삭제",
    delete_address: "주소 삭제",
    copy_address: "주소 복사",
    copy_value: "값 복사",
    enter_password_prompt: "비밀번호 입력",
    two_fa_code_placeholder: "6자리 2FA 코드",
    export_private_key: "개인 키 내보내기",
    regenerate_recovery_codes: "복구 코드 재생성",
    search_index: "검색 인덱스",
    deleting: "삭제 중...",
    search_forwarding_rules: "전달 규칙 검색...",
    search_allowlist: "허용 목록 검색...",
    search_blocked_senders: "차단된 발신자 검색...",
    enter_email_to_block: "차단할 이메일 주소를 입력하세요...",
    am: "오전",
    pm: "오후",
    twitter: "Twitter",
    verifying: "확인 중...",
    continue: "계속",
    processing: "처리 중...",
    action_cannot_be_undone: "이 작업은 되돌릴 수 없습니다.",
    discard_changes_title: "변경사항을 버릴까요?",
    discard_changes_message:
      "변경사항이 저장되지 않았습니다. 지금 닫으면 변경사항이 사라집니다.",
    select_placeholder: "선택...",
    processing_count: "{{completed}}/{{total}} 처리 중...",
    add_to_contacts: "연락처에 추가",
    work: "직장",
    personal: "개인",
    family: "가족",
    other: "기타",
    basic: "기본",
    details: "세부 사항",
    address: "주소",
    social: "소셜",
    photo: "사진",
    files: "파일",
    fields: "필드",
    first_name: "이름",
    last_name: "성",
    email: "이메일",
    job_title: "직함",
    postal_code: "우편번호",
    website: "웹사이트",
    first_name_placeholder: "길동",
    last_name_placeholder: "홍",
    middle_name: "중간 이름",
    title: "직함",
    name_suffix: "이름 접미사",
    phonetic_first_name: "이름 (발음)",
    phonetic_middle_name: "중간 이름 (발음)",
    phonetic_last_name: "성 (발음)",
    nickname: "별명",
    role: "역할",
    department: "부서",
    comment: "메모",
    pronouns: "대명사",
    dates: "날짜",
    related_people: "관련된 사람",
    related_person: "관련된 사람",
    event: "이벤트",
    instant_messenger: "인스턴트 메신저",
    social_networks: "소셜 네트워크",
    websites: "웹사이트",
    instant_messengers: "인스턴트 메신저",
    add_more: "하나 더 추가",
    hide: "숨기기",
    username: "사용자 이름",
    identity: "신원",
    communication: "통신",
    web_security: "웹 및 보안",
    type_home: "자택",
    type_work: "직장",
    type_other: "기타",
    type_personal: "개인",
    type_custom: "사용자 지정",
    custom_label: "레이블",
    share_as_text: "텍스트로 공유",
    share_as_vcard: "vCard로 공유",
    importing_progress: "{{total}}개 중 {{current}}개 가져오는 중",
    entry_type: "유형",
    add_address: "주소 추가",
    type_mobile: "휴대전화",
    type_fax: "팩스",
    type_pager: "호출기",
    type_anniversary: "기념일",
    type_graduation: "졸업",
    type_wedding: "결혼",
    type_assistant: "비서",
    type_manager: "관리자",
    type_spouse: "배우자",
    type_partner: "파트너",
    type_child: "자녀",
    type_parent: "부모",
    type_sibling: "형제자매",
    type_friend: "친구",
    type_relative: "친척",
    type_mother: "어머니",
    type_father: "아버지",
    type_brother: "형제",
    type_sister: "자매",
    relations: "관계",
    add_relation: "관계 추가",
    remove_relation: "관계 삭제",
    relation_type: "관계 유형",
    social_link_placeholder: "링크 또는 사용자 이름",
    type_twitter: "X (Twitter)",
    type_linkedin: "LinkedIn",
    type_github: "GitHub",
    type_instagram: "Instagram",
    type_facebook: "Facebook",
    type_mastodon: "Mastodon",
    type_bluesky: "Bluesky",
    type_private: "비공개",
    type_blog: "블로그",
    type_signal: "Signal",
    type_matrix: "Matrix",
    type_telegram: "Telegram",
    type_whatsapp: "WhatsApp",
    type_xmpp: "XMPP",
    email_placeholder: "email@example.com",
    phone_placeholder: "+82 10 1234 5678",
    company_placeholder: "아스터 주식회사",
    job_title_placeholder: "소프트웨어 엔지니어",
    notes_placeholder: "이 연락처에 대한 메모를 추가하세요...",
    address_placeholder: "서울시 강남구 테헤란로 123",
    city_placeholder: "서울",
    state_placeholder: "서울특별시",
    postal_code_placeholder: "06100",
    country_placeholder: "대한민국",
    website_placeholder: "https://example.com",
    delete_contact_confirmation:
      "{{name}}을(를) 삭제할까요? 이 작업은 되돌릴 수 없습니다.",
    delete_contacts_confirmation:
      "{{count}}개의 연락처를 삭제하시겠습니까? 이 작업은 취소할 수 없습니다.",
    add_new_field_type: "새 필드 유형 추가",
    field_name_placeholder: "필드 이름...",
    skip: "건너뛰기",
    password_strength_weak: "약함",
    password_strength_fair: "보통",
    password_strength_strong: "강함",
    password_strength_very_secure: "매우 안전함",
    password_strength_very_secure_tip:
      "Your password is long and unique enough to resist guessing.",
    selected: "선택됨",
    are_you_sure: "정말로 하시겠습니까?",
    go_back: "뒤로 가기",
    continue_anyway: "계속 진행",
    set_as_default: "기본값으로 설정",
    billing_alert_body: "결제가 완료되지 않았습니다. 곧 액세스가 제한됩니다.",
    billing_alert_body_days:
      "결제가 완료되지 않았습니다. {{days}}일 후에 액세스가 제한됩니다.",
    billing_alert_action: "결제하기",
    billing_confirm_body:
      "은행에서 다음 결제 승인을 요청합니다. 요금제를 계속 사용하려면 승인하세요.",
    billing_confirm_action: "결제 승인",
    dismiss: "닫기",
    web_sandbox_off_title: "웹 콘텐츠가 시스템 샌드박스 없이 실행되고 있습니다",
    web_sandbox_off_body:
      "이 컴퓨터에서는 Aster Mail이(가) bubblewrap 샌드박스를 시작할 수 없어 웹 콘텐츠가 샌드박스 없이 실행됩니다. 다시 켜려면 bubblewrap 패키지를 설치하고 권한 없는 사용자 네임스페이스를 허용한 다음 Aster Mail을(를) 다시 시작하세요.",
    load_content: "로드",
    open_link: "링크 열기",
    zoom_in: "확대",
    zoom_out: "축소",
    zoom_to_fit: "창에 맞추기",
    no_icon: "아이콘 없음",
    icon_group_essentials: "기본",
    icon_group_mail: "메일",
    icon_group_money: "돈",
    icon_group_work: "업무",
    icon_group_school: "학교",
    color_red: "빨강",
    color_orange: "주황",
    color_amber: "호박색",
    color_yellow: "노랑",
    color_lime: "라임",
    color_green: "초록",
    color_emerald: "에메랄드",
    color_teal: "청록",
    color_cyan: "시안",
    color_sky: "하늘색",
    color_blue: "파랑",
    color_indigo: "인디고",
    color_violet: "보라",
    color_purple: "자주",
    color_fuchsia: "푸크시아",
    color_pink: "분홍",
    color_rose: "로즈",
    color_custom: "사용자 지정 색상",
    color_brightness: "밝기",
    color_hex: "16진수 색상",
    color_hex_invalid: "#3b82f6 같은 16진수 색상을 입력하세요",
    tag_icon_tag: "태그",
    tag_icon_folder: "폴더",
    tag_icon_star: "별",
    tag_icon_bookmark: "북마크",
    tag_icon_flag: "깃발",
    tag_icon_check: "체크",
    tag_icon_bell: "벨",
    tag_icon_heart: "하트",
    tag_icon_sparkles: "반짝임",
    tag_icon_fire: "불",
    tag_icon_bolt: "번개",
    tag_icon_clock: "시계",
    tag_icon_info: "정보",
    tag_icon_warning: "경고",
    tag_icon_envelope: "봉투",
    tag_icon_at: "골몭이표",
    tag_icon_chat: "채팅",
    tag_icon_send: "보내기",
    tag_icon_draft: "임시보관",
    tag_icon_document: "문서",
    tag_icon_archive: "보관함",
    tag_icon_trash: "휴지통",
    tag_icon_shield: "방패",
    tag_icon_lock: "자물쇠",
    tag_icon_eye_slash: "숨김",
    tag_icon_currency: "통화",
    tag_icon_money: "돈",
    tag_icon_bank: "은행",
    tag_icon_card: "카드",
    tag_icon_wallet: "지갑",
    tag_icon_receipt: "영수증",
    tag_icon_chart: "차트",
    tag_icon_cart: "장바구니",
    tag_icon_gift: "선물",
    tag_icon_ticket: "티\ucf13",
    tag_icon_crypto: "암호화폐",
    tag_icon_briefcase: "서류가방",
    tag_icon_building: "건물",
    tag_icon_user: "사람",
    tag_icon_users: "사람들",
    tag_icon_calendar: "캘린더",
    tag_icon_clipboard: "클립보드",
    tag_icon_presentation: "프레젠테이션",
    tag_icon_trophy: "트로피",
    tag_icon_code: "코드",
    tag_icon_key: "열쇠",
    tag_icon_link: "링크",
    tag_icon_graduation: "학사모",
    tag_icon_book: "책",
    tag_icon_pencil: "연필",
    tag_icon_calculator: "계산기",
    tag_icon_beaker: "비커",
    tag_icon_language: "언어",
    pronouns_placeholder: "그녀, 그",
    tag_icon_package: "소포",
    tag_icon_home: "홈",
    tag_icon_truck: "트럭",
    tag_icon_map_pin: "지도 핀",
    tag_icon_camera: "카메라",
    tag_icon_music: "음악",
    tag_icon_cloud: "구름",
    tag_icon_sun: "해",
    tag_icon_moon: "달",
    tag_icon_globe: "지구",
    tag_icon_phone: "전화",
    tag_icon_news: "뉴스",
    tag_icon_bulb: "전구",
    tag_icon_tools: "도구",
    tag_icon_ban: "차단됨",
    icon_group_everyday: "일상",
    random: "무작위",
    custom: "사용자 정의",
    standard: "표준",
    host: "호스트",
    value: "값",
    priority: "우선 순위",
    instructions: "안내",
    tip: "팁",
    step_x_of_y: "단계 {{current}}/{{total}}",
    not_detected: "감지되지 않음",
    navigate: "이동",
    commands_count: "{{count}}개의 명령",
    no_commands_found: "명령을 찾을 수 없습니다",
    type_command_or_search: "명령어를 입력하거나 검색하세요...",
    failed_to_load_emails:
      "받은편지함을 불러오지 못했습니다. 당겨서 새로고침하거나 다시 시도하세요. 서버의 메일은 안전합니다.",
    no_emails_match_criteria: "이 조건에 맞는 이메일이 없습니다",
    failed_to_update_emails:
      "변경 사항을 저장하지 못했습니다. 다시 시도하세요. 이메일 자체는 변경되지 않았습니다.",
    failed_to_archive_emails:
      "보관하지 못했습니다. 다시 시도하세요. 이메일은 아직 받은편지함에 있습니다.",
    failed_to_unarchive_emails:
      "받은편지함으로 이동하지 못했습니다. 다시 시도하세요. 이메일은 아직 보관함에 있습니다.",
    keyboard_shortcut_label: "키보드 단축키: {shortcut}",
    something_went_wrong_try_again:
      "문제가 발생했습니다. 잠시 후 다시 시도하세요.",
    something_went_wrong: "오류가 발생했습니다.",
    unexpected_error_refresh:
      "문제가 발생했습니다. 계속하려면 페이지를 새로고침하세요.",
    unsupported_browser: "지원하지 않는 브라우저입니다.",
    unsupported_browser_detail: "다른 브라우저를 사용해 보세요.",
    try_again: "다시 시도",
    view_status: "상태 보기",
    error_details: "오류 세부 정보",
    unable_to_display_email: "지금은 이 이메일을 표시할 수 없습니다.",
    email_render_error:
      "이 기기에서 이 이메일을 표시할 수 없습니다. 다시 열거나 원본을 확인해 보세요. 받은편지함에는 영향이 없습니다.",
    unable_to_load_composer: "작성기가 불러와지지 않았습니다.",
    composer_load_error:
      "작성기를 불러오지 못했습니다. 이 창을 닫고 다시 여세요. 임시 저장 메일은 저장되어 있습니다.",
    enter_field_value: "{{field}} 입력...",
    no_matching_labels: "일치하는 라벨이 없습니다",
    and: "그리고",
    emails_marked_as_read: "{{count}}개의 이메일이 읽음으로 표시됨",
    emails_archived: "{{count}}개의 이메일이 보관됨",
    emails_moved_to_trash: "{{count}}개의 이메일이 휴지통으로 이동됨",
    emails_starred: "{{count}}개의 이메일에 별표 표시됨",
    emails_unstarred: "{{count}}개의 이메일에서 별표 해제됨",
    emails_permanently_deleted: "{{count}}개의 이메일이 영구 삭제됨",
    drafts_deleted: "{{count}}개의 임시 저장이 영구 삭제됨",
    spam_emails_moved_to_trash: "{{count}}개의 스팸 이메일이 휴지통으로 이동됨",
    trash_already_empty: "휴지통이 이미 비어 있습니다",
    remaining: "남음",
    creating: "생성 중...",
    adding: "추가 중...",
    checking: "확인 중...",
    host_name: "호스트 이름",
    dns_required: "필수",
    dns_recommended: "권장",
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
      "기존 MX 레코드를 대체합니다. 이전 메일 제공업체의 MX 레코드를 제거하지 않으면 새 메일이 Aster에 도달하지 않습니다.",
    dns_caveat_spf_single_record_other_senders:
      "도메인에는 v=spf1로 시작하는 TXT 레코드가 하나만 있어야 합니다. 이미 있다면 두 번째 레코드를 추가하지 말고 기존 레코드에 {{include}}를 추가하세요.",
    dns_caveat_dmarc_add_after_spf_dkim:
      "이 항목은 마지막에, SPF와 DKIM이 모두 확인된 뒤에 추가하세요. 너무 일찍 게시하면 본인 메일이 스팸으로 갈 수 있습니다.",
    dns_caveat_dkim_long_value:
      "이 값은 255자를 넘습니다. Shopify 같은 일부 DNS 호스트는 이렇게 긴 값을 받지 않습니다. 사용하는 호스트에서 거부되면 더 짧은 키를 사용하세요.",
    dkim_short_key_button: "더 짧은 키 사용",
    dkim_short_key_confirm:
      "Aster가 이 도메인의 DKIM 키를 255자 안에 들어가는 1024비트 키로 바꿉니다. 레코드 이름과 값이 모두 바뀌므로 DNS 호스트에 새 레코드를 추가하고 이전 레코드를 삭제하세요.",
    dkim_short_key_confirm_button: "키 바꾸기",
    dkim_short_key_working: "키를 바꾸는 중",
    dkim_short_key_done:
      "새 DKIM 키를 만들었습니다. DNS 호스트에 새 레코드를 추가하세요.",
    dkim_short_key_done_auto: "새 DKIM 키를 만들어 DNS에 게시했습니다.",
    dkim_short_key_wait: "몇 초 기다린 후 다시 시도하세요.",
    dns_propagation_note:
      "DNS 변경 사항이 전파되는 데 최대 48시간이 걸릴 수 있습니다",
    post: "게시",
    link_copied: "링크가 클립보드에 복사됨",
    invite_sent: "초대를 보냈습니다",
    sent_copy_missing: "이메일을 보냈지만 보낸편지함에 사본을 저장하지 못했습니다.",
    email_sent: "이메일 전송됨.",
    undo_send_already_sent: "실행 취소하지 못했습니다. 이미 전송되었습니다.",
    undo_send_failed: "실행 취소하지 못했습니다. 다시 시도하세요.",
    draft_saved_as_copy:
      "이 임시 보관 메일이 다른 곳에서 변경되어, 작성한 내용을 새 임시 보관 메일로 저장했습니다.",
    draft_held_for_account:
      "이 임시 보관 메일은 다른 계정에 속합니다. 저장하려면 해당 계정으로 다시 전환하세요.",
    undo_send_other_account:
      "이 메일을 실행 취소하려면 보낸 계정으로 다시 전환하세요.",
    scheduled_edit_other_account:
      "이 예약 메시지를 편집하려면 예약한 계정으로 다시 전환하세요.",
    undo_send_held_for_account:
      "메일이 전송되지 않았습니다. 작성한 계정으로 다시 전환하면 다시 열립니다.",
    send_now_other_account:
      "이 메일을 지금 보내려면 작성한 계정으로 다시 전환하세요.",
    draft_account_unknown:
      "이 임시 보관 메일이 어느 계정에 속하는지 알 수 없어 저장되지 않았습니다. 닫기 전에 메일 내용을 복사하세요.",
    send_reopened_on_switch:
      "계정을 전환하여 메시지가 전송되지 않았습니다. 검토 후 보낼 수 있도록 다시 열었습니다.",
    send_lost_on_switch:
      "계정을 전환할 때 보내던 메시지가 취소되었으며 Aster가 이를 다시 열 수 없었습니다.",
    undo_send_opens_in_mailbox:
      "메시지가 전송되지 않았습니다. Aster가 가능한 한 빨리 다시 엽니다.",
    send_kept_as_draft:
      "계정을 전환하는 중이어서 메시지가 전송되지 않았습니다. 임시 보관함 상태로 열려 있으니 잠시 후에 보낼 수 있습니다.",
    held_send_attachments_missing:
      "메시지가 다시 열렸지만 첨부 파일을 유지하지 못했습니다. 보내기 전에 다시 추가하세요.",
    undo_send_account_unknown:
      "메시지가 전송되지 않았습니다. Aster가 어느 계정의 메시지인지 알 수 없어 다시 열 수 없었습니다.",
    undo_send_failed_offline: "실행 취소하지 못했습니다. 연결을 확인하세요.",
    undo_send_too_late: "이 메시지는 이미 전송되어 취소할 수 없습니다.",
    email_sent_successfully: "이메일이 성공적으로 전송되었습니다",
    scheduled_email_cancelled: "예약된 이메일이 취소되었습니다",
    scheduled_cancel_draft_failed:
      "임시보관함에 저장할 수 없어 이 이메일은 계속 예약되어 있습니다. 다시 시도하세요.",
    scheduled_discard_warning:
      "이 이메일의 임시보관본을 저장할 수 없습니다. 저장하지 않고 취소하면 내용을 복구할 수 없습니다.",
    scheduled_cancel_without_saving: "저장하지 않고 취소",
    scheduled_cancel_failed:
      "이 예약 이메일이 취소되지 않았습니다. 다시 시도하세요.",
    scheduled_cancel_partial:
      "일부 예약 이메일이 취소되지 않았습니다. 다시 시도하세요.",
    email_snoozed: "이메일 다시 알림 설정됨",
    email_unsnoozed: "이메일 다시 알림 해제됨",
    failed_to_snooze:
      "이 이메일에 다시 알림을 설정하지 못했습니다. 다시 시도하세요. 이메일은 아직 받은편지함에 있습니다.",
    failed_to_unsnooze:
      "이 이메일을 받은편지함으로 되돌리지 못했습니다. 다시 시도하세요.",
    conversation_moved_to_trash: "대화가 휴지통으로 이동됨",
    conversation_archived: "대화가 보관됨",
    conversation_marked_as_spam: "대화가 스팸으로 표시됨",
    failed_to_mark_as_spam:
      "이 이메일을 스팸으로 이동하지 못했습니다. 다시 시도하세요.",
    failed_to_snooze_conversations:
      "대화에 다시 알림을 설정하지 못했습니다. 다시 시도하세요.",
    marked_as_read_toast: "읽음으로 표시됨",
    marked_as_unread_toast: "읽지 않음으로 표시됨",
    email_permanently_deleted: "이메일이 영구 삭제되었습니다",
    pinned_toast: "고정됨",
    unpinned_toast: "고정 해제됨",
    starred_toast: "별표 표시됨",
    unstarred_toast: "별표 해제됨",
    restored_from_trash: "휴지통에서 복원됨",
    marked_as_not_spam: "스팸이 아닌 것으로 표시됨",
    moved_to_inbox_toast: "받은 편지함으로 이동됨",
    copied_successfully: "성공적으로 복사됨",
    unlock: "잠금 해제",
    regenerate: "재생성",
    recipient: "수신자",
    sending_soon: "곧 전송됩니다...",
    in_x_minutes: "{{count}}분 후",
    never: "사용 안 함",
    just_now: "방금",
    today: "오늘",
    yesterday: "어제",
    today_at_time: "오늘 {{time}}",
    yesterday_at_time: "어제 {{time}}",
    tomorrow_at_time: "내일 {{time}}",
    date_at_time: "{{date}} {{time}}",
    in_parentheses: "({{text}})",
    snooze_expired: "이 이메일의 다시 알림이 종료되었습니다.",
    minutes_remaining: "{{count}}분 남음",
    hours_remaining: "{{count}}시간 남음",
    days_remaining: "{{count}}일 남음",
    weeks_remaining: "{{count}}주 남음",
    minutes_ago_short: "{{count}}분 전",
    hours_ago_short: "{{count}}시간 전",
    days_ago_short: "{{count}}일 전",
    weeks_ago_short: "{{count}}주 전",
    months_ago_short: "{{count}}개월 전",
    years_ago_short: "{{count}}년 전",
    x_days_ago: "{{count}}일 전",
    minutes_ago_long: "{{count}}분 전",
    hours_ago_long: "{{count}}시간 전",
    days_ago_long: "{{count}}일 전",
    weeks_ago_long: "{{count}}주 전",
    months_ago_long: "{{count}}개월 전",
    active: "활성",
    paused: "일시정지",
    unnamed_contact: "이름 없는 연락처",
    unnamed: "이름 없음",
    same_email: "동일한 이메일",
    same_phone: "동일한 전화번호",
    unknown: "알 수 없음",
    text_type: "텍스트",
    date_type: "날짜",
    number_type: "숫자",
    phone_type: "전화번호",
    email_type: "이메일",
    failed_to_fetch_contacts:
      "연락처를 불러오지 못했습니다. 다시 시도하세요. 저장된 연락처는 안전합니다.",
    failed_to_delete_contact:
      "이 연락처를 삭제하지 못했습니다. 다시 시도하세요.",
    contact_deleted: "연락처가 삭제되었습니다",
    contact_saved: "연락처가 저장되었습니다",
    contact_created: "연락처가 생성되었습니다",
    failed_to_create_contact: "다시 시도하세요.",
    failed_to_save_contact:
      "이 연락처의 변경 사항을 저장하지 못했습니다. 다시 시도하세요. 이전 버전이 그대로 있습니다.",
    failed_to_delete_contacts: "연락처를 삭제하지 못했습니다. 다시 시도하세요.",
    failed_to_update_favorites:
      "즐겨찾기를 업데이트하지 못했습니다. 다시 시도하세요.",
    failed_to_read_file:
      "이 파일을 읽을 수 없습니다. 다른 파일을 사용해 보세요.",
    import_failed:
      "가져오기가 완료되지 않았습니다. 다시 시도하세요. 기존 데이터는 변경되지 않았습니다.",
    scan_failed: "다시 시도하세요.",
    failed_to_load_custom_fields:
      "사용자 지정 필드를 불러오지 못했습니다. 다시 시도하세요.",
    failed_to_create_field:
      "이 사용자 지정 필드를 저장하지 못했습니다. 다시 시도하세요.",
    delete_custom_field_title: "사용자 정의 필드를 삭제하시겠습니까?",
    delete_custom_field_message:
      "이 필드를 삭제하면 모든 연락처에서 해당 값도 함께 삭제됩니다. 이 작업은 실행 취소할 수 없습니다.",
    failed_to_delete_field:
      "이 사용자 지정 필드를 삭제하지 못했습니다. 다시 시도하세요.",
    failed_to_save_value:
      "변경 사항을 저장하지 못했습니다. 다시 시도하세요. 이전 값이 그대로 있습니다.",
    never_synced: "동기화된 적 없음",
    last_sync_successful: "마지막 동기화 성공",
    last_sync_failed:
      "최근 동기화가 완료되지 않았습니다. Aster가 자동으로 다시 시도합니다.",
    failed_to_forward:
      "전달 메일을 보내지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    failed_to_schedule:
      "예약을 저장하지 못했습니다. 다시 시도하세요. 임시 보관함의 메일은 안전합니다.",
    sync_failed:
      "동기화가 완료되지 않았습니다. Aster가 자동으로 다시 시도합니다. 양쪽의 메일은 안전합니다.",
    clearing: "지우는 중...",
    clear: "지우기",
    clear_all: "모두 지우기",
    loading_more: "더 로드 중...",
    verify: "인증",
    add_domain: "도메인 추가",
    removed_from_folder: "{{folder}}에서 제거됨",
    moved_to_folder: "{{folder}}로 이동됨",
    removed_label: "{{label}} 라벨 제거됨",
    added_label: "{{label}} 라벨 추가됨",
    spam_emails_permanently_deleted: "{{count}}개의 스팸 이메일이 영구 삭제됨",
    trash_emptied: "휴지통이 비워졌습니다",
    spam_empty_failed:
      "스팸을 비울 수 없습니다. 잠시 후 다시 시도하세요. 아무것도 제거되지 않았습니다.",
    conversations_marked_as_spam_bulk: "{{count}}개의 대화가 스팸으로 표시됨",
    conversations_restored_bulk: "{{count}}개의 대화가 복원됨",
    failed_to_restore_conversations:
      "대화를 복원하지 못했습니다. 다시 시도하세요.",
    conversations_snoozed_bulk: "{{count}}개의 대화가 다시 알림 설정됨",
    conversations_marked_as_read_bulk: "{{count}}개의 대화가 읽음으로 표시됨",
    conversations_marked_as_unread_bulk:
      "{{count}}개의 대화가 읽지 않음으로 표시됨",
    conversations_removed_from_folder:
      "{{count}}개의 대화가 {{folder}}에서 제거됨",
    conversations_moved_to_folder: "{{count}}개의 대화가 {{folder}}로 이동됨",
    conversations_removed_label: "{{count}}개의 대화: {{label}} 라벨 제거됨",
    conversations_added_label: "{{count}}개의 대화: {{label}} 라벨 추가됨",
    already_in_folder: "이미 {{folder}}에 있습니다",
    cannot_move_from_view: "이 화면에서는 메시지를 이동할 수 없습니다.",
    already_has_label: "이미 {{label}} 라벨이 있습니다",
    contact_details: "연락처 세부 정보",
    history: "기록",
    all_mail: "전체 메일",
    import_contacts: "연락처 가져오기",
    import_contacts_short: "가져오기",
    import_choose_file_desc:
      "가져올 연락처 파일을 선택하세요. 지원 형식: vCard (.vcf) 및 CSV.",
    click_to_select_file: "파일을 선택하려면 클릭하세요",
    or_drag_and_drop: "또는 끌어서 놓기",
    map_csv_columns: "CSV 열을 연락처 필드에 매핑:",
    import_complete: "가져오기 완료",
    contacts_imported_desc: "연락처를 가져왔습니다",
    importing: "가져오는 중...",
    imported: "가져옴",
    skipped: "건너뜀",
    failed: "실패",
    disable: "비활성화",
    sync: "동기화",
    unknown_time: "알 수 없는 시간",
    relationship: "관계",
    no_contact_selected: "선택된 연락처 없음",
    select_contact_hint: "목록에서 연락처를 선택하여 세부 정보를 확인하세요",
    export_all: "모두 내보내기",
    no_contacts: "연락처 없음",
    failed_to_load_contacts: "연락처를 불러오지 못했습니다.",
    mass_email_limited: "처음 {{count}}개 주소만 추가되었습니다.",
    add_contacts_hint: "시작하려면 연락처를 추가하세요",
    add_contact: "연락처 추가",
    file_too_large: "파일은 {{size}}보다 작아야 합니다.",
    delete_failed: "다시 시도하세요.",
    download_failed: "다운로드가 완료되지 않았습니다. 다시 시도하세요.",
    download_complete: "다운로드 완료",
    downloaded_file: "{{file_name}} 다운로드됨",
    open_file: "열기",
    show_in_folder: "폴더에서 보기",
    show_in_finder: "Finder에서 보기",
    download_open_failed:
      "이 파일을 열 수 없습니다. 이동되었거나 삭제되었을 수 있습니다.",
    download_reveal_failed:
      "이 파일을 표시할 수 없습니다. 이동되었거나 삭제되었을 수 있습니다.",
    attachment_locked:
      "이 첨부 파일의 암호화 키를 이 기기에서 사용할 수 없어 열 수 없습니다.",
    attachment_content_mismatch:
      "이 첨부 파일이 함께 도착한 메시지와 일치하지 않아 열지 않았습니다.",
    attach_public_key: "공개 키 첨부",
    no_public_key_for_address: "이 주소의 공개 키가 없습니다",
    public_key_not_attached:
      "이 주소에서는 공개 키를 사용할 수 없어 첨부되지 않았습니다",
    scheduled_no_public_key: "예약 메일에는 공개 키가 포함되지 않습니다",
    scheduled_no_attachments:
      "예약 메일에는 아직 첨부 파일을 포함할 수 없습니다. 지금 보내거나 파일을 제거한 후 예약하세요.",
    scheduled_connected_account:
      "연결된 계정에서는 예약 보내기를 사용할 수 없습니다. 지금 보내거나 Aster 주소를 선택하세요.",
    connected_account_no_protection:
      "연결된 계정에서는 암호화되거나 비밀번호로 보호되거나 만료 기한이 있는 이메일을 보낼 수 없습니다. 이 메시지를 보내려면 Aster 주소를 선택하거나 이 옵션을 끄세요.",
    message_expiry_passed:
      "이 메시지의 만료 시간이 지났습니다. 새 시간을 선택하거나 만료를 지운 다음 다시 보내세요.",
    draft_options_need_upgrade:
      "현재 요금제에는 이 임시 보관 메일에 설정된 만료 또는 비밀번호가 포함되어 있지 않습니다. 보내기 전에 요금제를 업그레이드하거나 해당 설정을 지우세요.",
    reply_password_unsupported:
      "빠른 답장은 메시지 비밀번호를 지원하지 않습니다. 비밀번호를 유지하려면 임시 보관함에서 이 답장을 여세요. 여기에서 보내려면 비밀번호를 지우세요.",
    message_changed_before_send:
      "보내기 전에 메시지가 변경되어 전송되지 않았습니다. 메시지를 확인한 후 다시 시도하세요.",
    quick_reply_options_unsupported:
      "빠른 답장은 메시지 비밀번호나 만료를 지원하지 않습니다. 이 설정을 유지하려면 임시 보관함에서 이 답장을 열어 보내세요.",
    quick_reply_schedule_unsupported:
      "빠른 답장은 예약할 수 없습니다. 예약 시간을 유지하려면 임시 보관함에서 이 답장을 열어 보내세요.",
    draft_options_missing:
      "이 임시 보관 메일의 비밀번호 또는 만료가 더 이상 설정되어 있지 않습니다. 다른 기기나 이전 버전의 앱에서 임시 보관 메일이 변경되었습니다. 보내기 전에 이 옵션을 확인하세요.",
    draft_options_send_title: "이 옵션 없이 보내시겠습니까?",
    draft_options_send_both:
      "이 임시 저장 메일은 비밀번호와 만료 날짜가 설정된 상태로 저장되었지만 이 사본에는 없습니다. 유지하려면 취소한 후 다시 설정하세요.",
    draft_options_send_password:
      "이 임시 저장 메일은 비밀번호가 설정된 상태로 저장되었지만 이 사본에는 없습니다. 유지하려면 취소한 후 다시 설정하세요.",
    draft_options_send_expiry:
      "이 임시 저장 메일은 만료 날짜가 설정된 상태로 저장되었지만 이 사본에는 없습니다. 유지하려면 취소한 후 다시 설정하세요.",
    draft_options_send_confirm: "옵션 없이 보내기",
    draft_files_missing:
      "이 임시 저장 메일의 일부 파일을 불러오거나 저장하지 못했습니다. 보내기 전에 필요한 파일이 첨부되어 있는지 확인하세요.",
    draft_files_missing_named:
      "다음 파일을 불러오거나 저장하지 못했습니다: {{names}}. 보내기 전에 필요한 파일이 첨부되어 있는지 확인하세요.",
    draft_files_missing_count:
      "불러오거나 저장하지 못한 파일 수: {{count}}. 보내기 전에 필요한 파일이 첨부되어 있는지 확인하세요.",
    draft_files_send_title: "누락된 파일 없이 보내시겠습니까?",
    draft_files_options_send_title: "이 옵션과 파일 없이 보내시겠습니까?",
    draft_files_send_confirm: "제외하고 보내기",
    draft_origin_notice: "Aster Mail은 이 임시보관 메일을 직접 작성하셨는지 확인할 수 없습니다. 보내기 전에 받는 사람, 내용, 파일을 확인하세요.",
    draft_origin_send_title: "이 임시보관 메일을 보낼까요?",
    draft_origin_send_message: "Aster Mail은 이 임시보관 메일을 직접 작성하셨는지 확인할 수 없습니다. 내용과 여기에 표시된 모든 주소를 알고 있는 경우에만 보내세요.",
    draft_origin_send_confirm: "임시보관 메일 보내기",
    draft_origin_label: "확인되지 않음",
    scheduled_no_expiry:
      "예약 메일은 아직 만료를 사용할 수 없습니다. 지금 보내거나 만료를 지우고 예약하세요.",
    scheduled_too_far_ahead:
      "예약 이메일은 최대 28일 후까지 보낼 수 있습니다. 더 이른 시간을 선택하세요.",
    scheduled_requires_encryption:
      "필수 암호화가 켜져 있으며, 외부 주소로 보내는 예약 이메일은 종단 간 암호화되지 않습니다. 이 메시지를 지금 보내거나 설정에서 필수 암호화를 끄세요.",
    scheduled_no_pgp:
      "외부 주소로 보내는 예약 이메일은 아직 PGP 암호화를 사용할 수 없습니다. 암호화하려면 이 메시지를 지금 보내세요.",
    expiry_no_pgp:
      "만료되는 외부 주소 이메일은 PGP 암호화를 사용할 수 없습니다. 이 메시지를 PGP로 암호화하려면 만료를 제거하세요.",
    offline_password_protected_unavailable:
      "오프라인 상태에서는 암호로 보호된 이메일을 대기열에 추가할 수 없습니다. 다시 연결되면 메시지를 보내세요.",
    offline_settings_unavailable:
      "설정을 불러올 수 없어 메시지를 보내지 않았습니다. 다시 연결되면 다시 시도하세요.",
    cannot_send_key_changed_offline:
      "이 메시지가 전송을 기다리는 동안 수신자의 암호화 키가 변경되어 전송되지 않았습니다.",
    cannot_send_outside_unconfirmed:
      "수신자의 주소가 이제 Aster 외부에 있어 이 메시지를 보내지 않았습니다. 종단 간 암호화 없이 보내려면 다시 보내고 Aster가 물을 때 확인하세요.",
    failed_to_merge_contacts:
      "병합이 완료되지 않았습니다. 다시 시도하세요. 원래 연락처는 변경되지 않았습니다.",
    enter_valid_emails: "유효한 이메일 주소를 입력하세요",
    enter_contact_details: "연락처 세부 정보 입력",
    select_valid_image: "JPEG, PNG, WebP 또는 GIF 이미지를 선택하세요",
    image_too_large:
      "이 이미지는 10 MB 제한을 넘습니다. 더 작거나 압축된 이미지를 사용하세요.",
    failed_to_upload_photo: "다시 시도하세요.",
    contact_photo: "연락처 사진",
    failed_to_delete_account: "계정을 삭제할 수 없습니다. 다시 시도하세요.",
    no_emails_older_than_30_days: "30일 이상 된 이메일이 없습니다",
    no_newsletters_found: "보관할 뉴스레터를 찾을 수 없습니다",
    newsletters_archived: "{{count}}개의 뉴스레터가 보관됨",
    reported_as_phishing: "피싱으로 신고됨",
    pinned_to_top: "상단에 고정됨",
    emails_snoozed_until:
      "{{count}}개의 이메일이 {{time}}까지 다시 알림 설정됨",
    emails_from_senders_archived:
      "{{senders}}의 메일 {{count}}개를 보관했습니다",
    emails_from_senders_deleted:
      "{{senders}}의 메일 {{count}}개를 삭제했습니다",
    emails_added_to_folder: "{{count}}개의 이메일이 {{folder}}에 추가됨",
    failed_to_snooze_emails:
      "이메일에 다시 알림을 설정하지 못했습니다. 다시 시도하세요. 이메일은 아직 받은편지함에 있습니다.",
    failed_to_copy: "다시 시도하세요.",
    error_copied_to_clipboard: "오류가 클립보드에 복사됨",
    failed_to_update_contact:
      "연락처 변경 사항을 저장하지 못했습니다. 다시 시도하세요. 이전 버전이 그대로 있습니다.",
    failed_to_block_sender: "이 발신자를 차단하지 못했습니다. 다시 시도하세요.",
    failed_to_rename_folder:
      "이 폴더의 이름을 바꾸지 못했습니다. 다시 시도하세요. 폴더와 이메일은 변경되지 않았습니다.",
    failed_to_change_folder_color:
      "폴더 색상을 업데이트하지 못했습니다. 다시 시도하세요.",
    failed_to_delete_folder:
      "이 폴더를 삭제하지 못했습니다. 다시 시도하세요. 폴더 안의 이메일은 안전합니다.",
    failed_to_move_folder: "다시 시도하세요.",
    failed_to_update_folder_encryption:
      "폴더 잠금 설정이 변경되지 않았습니다. 다시 시도하세요. 폴더는 그대로입니다.",
    failed_to_rename_label: "다시 시도하세요.",
    failed_to_change_label_color:
      "라벨 색상을 업데이트하지 못했습니다. 다시 시도하세요.",
    failed_to_change_label_icon:
      "라벨 아이콘을 업데이트하지 못했습니다. 다시 시도하세요.",
    failed_to_delete_label:
      "이 라벨을 삭제하지 못했습니다. 다시 시도하세요. 이메일은 영향을 받지 않았습니다.",
    failed_to_create_label: "다시 시도하세요.",
    failed_to_create_folder_error: "다시 시도하세요.",
    folder_plan_limit_reached:
      "현재 요금제의 폴더 한도에 도달했습니다. 더 만들려면 업그레이드하세요.",
    authenticate_to_send: "이메일을 보내려면 인증하세요",
    send_authentication_failed:
      "인증이 완료되지 않아 이 메일이 전송되지 않았습니다.",
    failed_to_send_reply:
      "이 답장을 보내지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    failed_to_delete_draft: "다시 시도하세요.",
    failed_to_update_rule:
      "이 규칙을 저장하지 못했습니다. 다시 시도하세요. 이전 버전이 계속 적용됩니다.",
    failed_to_send_verification:
      "인증 이메일을 보낼 수 없습니다. 잠시 후 다시 시도하세요.",
    failed_to_load_email:
      "이 이메일을 불러오지 못했습니다.",
    failed_to_decrypt_email:
      "이 기기에서 이 이메일을 열 수 없습니다. 페이지를 새로고침하세요. 계속 실패하면 로그아웃한 후 다시 로그인하세요.",
    failed_to_disable_2fa:
      "2단계 인증을 끌 수 없습니다. 다시 시도하세요. 계정은 여전히 보호됩니다.",
    removed_from_contacts: "연락처에서 제거됨",
    added_to_contacts: "연락처에 추가됨",
    senders_emails_count: "{{senders}} ({{emails}})",
    no_read_emails_to_archive: "보관할 읽은 이메일이 없습니다",
    no_unread_emails: "읽지 않은 이메일이 없습니다",
    email_copied: "이메일 복사됨",
    message_id_copied: "메시지 ID 복사됨",
    draft_deleted: "임시 저장이 영구 삭제됨",
    no_recipients: "받는 사람 없음",
    sync_complete: "동기화 완료",
    sync_timeout: "동기화가 예상보다 오래 걸리며 아직 실행 중일 수 있습니다.",
    session_expired_login:
      "세션이 종료되었습니다. 계속하려면 다시 로그인하세요. 데이터와 임시 저장 메일은 서버에 저장되어 있습니다.",
    session_expired_refresh:
      "세션이 종료되었습니다. 다시 로그인하려면 페이지를 새로고침하세요. 데이터는 안전합니다.",
    email_in_locked_folder:
      "이 이메일은 잠근 폴더에 있습니다. 열려면 폴더의 잠금을 해제하세요.",
    no_vault_available:
      "이 기기에 비공개 키가 불러와져 있지 않습니다. 키의 잠금을 해제하려면 다시 로그인하세요. 서버의 키는 그대로입니다.",
    offline_action_queued:
      "오프라인 상태입니다. 이 작업은 대기열에 추가되었으며 다시 연결되면 완료됩니다.",
    failed_to_update: "다시 시도하세요.",
    failed_to_fetch_tags: "다시 시도하세요.",
    failed_to_fetch_folders: "다시 시도하세요.",
    failed_to_unlock_folder:
      "이 폴더를 잠금 해제할 수 없습니다. 비밀번호를 확인하고 다시 시도하세요. 폴더 내용은 안전합니다.",
    incorrect_password:
      "비밀번호가 올바르지 않습니다. 다시 시도하세요. 계정은 잠기지 않았습니다.",
    folder_no_password_protection:
      "이 폴더에는 현재 비밀번호가 설정되어 있지 않아, 바꿀 것이 없습니다.",
    password_already_set:
      "이 폴더에는 이미 비밀번호가 있습니다. 변경하려면 비밀번호 변경을 사용하세요.",
    folder_must_be_unlocked:
      "이 설정을 변경하려면 먼저 폴더의 잠금을 해제하세요.",
    cannot_remove_vault_password:
      "보관함 폴더는 항상 자체 비밀번호가 필요하며, 이 보호는 제거할 수 없습니다.",
    failed_to_load_snoozed_emails:
      "다시 알림 설정된 이메일을 불러오지 못했습니다. 다시 시도하세요. 서버에 안전하게 있습니다.",
    unexpected_error: "문제가 발생했습니다. 다시 시도하세요.",
    failed_to_load_drafts:
      "임시 보관함을 불러오지 못했습니다. 다시 시도하세요. 저장된 임시 메일은 안전합니다.",
    failed_to_load_scheduled_emails:
      "예약된 이메일을 불러오지 못했습니다. 다시 시도하세요. 예약대로 전송됩니다.",
    value_too_long: "이 값은 길이 제한을 넘습니다. 더 짧은 값을 사용하세요.",
    please_enter_valid_domain:
      "유효한 도메인이 아닙니다. example.com과 같은 도메인을 입력하세요.",
    please_enter_valid_email:
      "유효한 이메일 주소가 아닙니다. name@example.com과 같은 주소를 입력하세요.",
    email_local_part_too_long:
      "@ 앞부분이 너무 깁니다. 더 짧은 주소를 사용하세요.",
    forwarding_rule_updated: "전달 규칙이 업데이트되었습니다",
    forwarding_rule_created: "전달 규칙이 생성되었습니다",
    email_sent_via_external: "외부 계정을 통해 이메일이 전송되었습니다.",
    encryption_keys_rotated: "암호화 키가 교체되었습니다",
    failed_to_retrieve_key:
      "서버에서 현재 키를 가져오지 못했습니다. 다시 시도하세요.",
    sending: "전송 중...",
    in_one_minute: "1분 후",
    marketing: "마케팅",
    operation: "운영",
    folder_label: "폴더",
    please_enter_valid_url:
      "유효한 웹 주소가 아닙니다. https://example.com과 같은 전체 링크를 입력하세요.",
    contact_import_hint:
      "회사 이름이나 전화번호만 있어도 됩니다. 가져오기 전에 각 연락처를 확인할 수 있습니다.",
    contact_import_auto: "자동",
    contact_import_skips:
      "다음 항목에서 연락처 정보를 찾지 못했습니다: {{records}}. 필드 연결을 확인하거나 회사명 또는 전화번호를 추가하세요.",
    csv_file_empty: "이 CSV에는 행이 없습니다. 다른 파일을 사용해 보세요.",
    label_name_cannot_be_empty: "이 라벨의 이름을 입력하세요.",
    folder_name_cannot_be_empty: "이 폴더의 이름을 입력하세요.",
    please_enter_password: "계속하려면 비밀번호를 입력하세요.",
    rotation_failed:
      "키 갱신이 완료되지 않았습니다. 비밀번호를 확인하고 다시 시도하세요. 기존 키는 계속 작동하며 데이터는 안전합니다.",
    delete_account_error:
      "계정을 삭제할 수 없습니다. 잠시 후 다시 시도하세요. 문제가 계속되면 hello@astermail.org로 문의하세요.",
    encryption_vault_not_available:
      "이 기기에서 비공개 키가 잠겨 있습니다. 잠금을 해제하려면 다시 로그인하세요. 서버의 키는 변경되지 않았습니다.",
    email_data_missing:
      "이 이메일의 내용을 불러올 수 없습니다. 받은편지함에서 다시 여세요. 받은편지함은 변경되지 않았습니다.",
    message_temporarily_unavailable:
      "이 메시지를 일시적으로 사용할 수 없습니다. 잠시 후 다시 시도하세요.",
    show_older_messages: "이전 메시지 표시",
    attachment_temporarily_unavailable:
      "이 첨부 파일을 일시적으로 사용할 수 없습니다. 잠시 후 다시 시도하세요.",
    unavailable_try_again: "다시 시도",
    later: "나중에",
    welcome_to_aster: "Aster Mail에 오신 것을 환영합니다",
    purchase_thank_you: "구매해 주셔서 감사합니다. 구독이 활성화되었습니다.",
    view_billing_settings: "결제 설정 보기",
    welcome_description:
      "이 둘러보기는 약 1분 걸리며, 시작하는 데 도움이 되는 네 가지 기능을 안내합니다.",
    organize_with_folders: "폴더로 정리하기",
    organize_folders_description:
      "메일을 폴더로 끌어다 놓아 정리하거나, 여러 개를 선택해 한 번에 옮길 수 있습니다. 폴더를 추가하려면 폴더 옆의 +를 클릭하세요.",
    customize_settings_description:
      "설정에서 별칭을 추가하고, 사용자 지정 도메인을 연결하고, 2단계 인증을 켤 수 있습니다.",
    youre_ready: "준비되었습니다",
    youre_ready_description:
      "메일은 암호화되어 저장되며 키는 회원님만 가지고 있습니다. 아무 때나 ?를 누르면 모든 키보드 단축키를 볼 수 있습니다.",
    skip_tour: "둘러보기 건너뛰기",
    get_started: "시작하기",
    step: "단계",
    protected_in_transit: "전송 중 보호됨",
    encryption_available: "암호화 사용 가능",
    encryption_available_desc:
      "이 수신자는 Aster가 검증할 수 없는 공개 키 서버의 키를 가지고 있습니다. 이 메시지를 종단 간 암호화하려면 자물쇠를 클릭하세요.",
    click_to_encrypt: "클릭하면 이 메시지를 종단간 암호화합니다",
    click_to_disable_encryption: "암호화됨 - 클릭하면 이 메시지에서 해제됩니다",
    encryption_on_click_to_turn_off:
      "이 메시지에 암호화가 켜져 있습니다. 클릭하면 꺼집니다.",
    encryption_status_unknown: "암호화 상태를 확인할 수 없음",
    encryption_status_unknown_desc:
      "이 수신자의 키를 확인하지 못했습니다. 이 메시지를 종단 간 암호화할 수 있는지 확인하려면 다시 시도하세요.",
    end_to_end_encrypted_label: "종단간 암호화됨",
    encrypted_in_transit_stored: "전송 및 저장 시 암호화됩니다.",
    encrypted_in_transit_from_aster:
      "이 메시지는 Aster에서 보낸 것이므로 Aster는 보낼 때 그 내용을 알고 있었습니다. 전송 중에는 보호되지만 종단간 암호화되지는 않습니다.",
    only_you_and_sender: "나와 발신자만 이 내용을 읽을 수 있습니다.",
    only_you_and_sender_details_from_server:
      "나와 발신자만 이 내용을 읽을 수 있습니다. 발신자 이름, 수신자, 날짜는 서버에서 제공되며 종단간 암호화로 보호되지 않습니다.",
    encrypted_to_you_unconfirmed_sender:
      "이 메시지는 내 공개 키로 암호화되었습니다. 발신자의 신원은 확인되지 않았습니다.",
    only_you_can_read_contacts:
      "연락처는 오직 나만 읽을 수 있습니다. Aster는 이 데이터를 볼 수 없습니다.",
    failed_to_send_email:
      "이 이메일을 보내지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    failed_to_send_external_email:
      "연결된 외부 계정으로 이 이메일을 보내지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    external_account_token_missing:
      "연결된 외부 계정으로 보내려면 먼저 다시 연결해야 합니다. 다시 연결하려면 설정 > 연결된 계정으로 이동하세요.",
    failed_to_send_via_external:
      "연결된 외부 계정으로 보낼 수 없습니다. 다시 시도하세요. 임시 저장 메일은 저장되어 있습니다.",
    offline_change_failed:
      "오프라인 상태에서 변경한 내용을 저장하지 못했습니다.",
    storage_key_saved_chats_pending:
      "저장된 일부 채팅 데이터를 새 키로 옮길 수 없어 Aster Mail에서 이전 키를 계속 허용합니다. Aster Mail은 계속 시도합니다.",
    storage_key_saved_items_pending:
      "저장된 일부 항목을 아직 업데이트할 수 없어 이전 키가 계속 사용됩니다. 매일 다시 시도합니다.",
    storage_key_update_pending:
      "Aster Mail에서 저장된 데이터를 보호하는 키의 업데이트를 완료하지 못했습니다. 변경 사항은 계속 저장되며, Aster Mail은 백그라운드에서 계속 재시도합니다.",
    offline_send_failed: "오프라인 상태에서 작성한 이메일을 보내지 못했습니다.",
    offline_send_in_drafts:
      "외부 주소로 보내는 이메일에는 만료와 PGP 암호화를 함께 사용할 수 없습니다. 이 이메일은 임시 보관함으로 돌아갔습니다. 보내기 전에 만료 시간과 암호화 선택을 확인하세요.",
    offline_send_expired_in_drafts:
      "이 이메일의 만료 시간이 지났습니다. 이메일은 임시 보관함으로 돌아갔습니다. 보내기 전에 새 만료 시간을 선택하거나 만료 설정을 삭제하세요.",
    offline_email_queued:
      "오프라인 상태입니다. 이 이메일은 다시 연결되면 발송됩니다.",
    failed_to_queue_offline:
      "이 이메일을 나중에 보내도록 대기열에 추가할 수 없습니다. 다시 시도하세요. 임시 저장 메일은 저장되어 있습니다.",
    password_needs_outside_recipients_only:
      "비밀번호 보호는 모든 수신자가 다른 이메일 서비스를 사용할 때만 작동합니다. Aster 사용자를 포함하려면 비밀번호 보호를 끄거나 별도의 메시지를 보내세요.",
    failed_to_schedule_email:
      "예약을 저장하지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    failed_to_restore_draft:
      "이 임시 저장 메일을 복원할 수 없습니다. 다시 열어 보세요. 다른 임시 저장 메일에는 영향이 없습니다.",
    failed_to_undo_spam: "되돌릴 수 없습니다. 직접 원래 위치로 옮기세요.",
    conversation_moved_to_trash_toast: "대화가 휴지통으로 이동됨",
    failed_to_undo_trash: "되돌릴 수 없습니다. 직접 원래 위치로 옮기세요.",
    message_archived: "메시지 보관됨",
    message_moved_to_trash: "메시지가 휴지통으로 이동됨",
    message_marked_as_spam: "메시지가 스팸으로 표시됨",
    undo_failed: "다시 시도하세요.",
    expired: "만료됨",
    expires_in: "만료까지 ",
    report_phishing: "피싱 신고",
    suspicious: "의심스러움",
    dangerous: "위험",
    click_to_edit: "편집하려면 클릭",
    write_your_message: "메시지를 작성하세요...",
    write_your_reply: "답장을 작성하세요...",
    switch_to_rich_text: "서식 있는 텍스트로 전환",
    switch_to_plain_text: "일반 텍스트로 전환",
    plain_text_label: "일반 텍스트",
    font_size_label: "글꼴 크기",
    font_family_label: "글꼴",
    font_family_default: "기본 글꼴",
    font_family_monospace: "고정폭",
    table_insert: "표 삽입",
    table_options: "표 옵션",
    table_rows: "행",
    table_columns: "열",
    table_show_borders: "테두리 표시",
    table_insert_row_above: "위에 행 삽입",
    table_insert_row_below: "아래에 행 삽입",
    table_insert_column_before: "앞에 열 삽입",
    table_insert_column_after: "뒤에 열 삽입",
    table_delete_row: "행 삭제",
    table_delete_column: "열 삭제",
    table_delete: "표 삭제",
    table_add_row: "행 추가",
    table_remove_row: "행 제거",
    table_add_column: "열 추가",
    table_remove_column: "열 제거",
    table_insert_confirm: "삽입",
    enter_url_display_text: "URL과 선택적 표시 텍스트를 입력하세요",
    emoji: "이모지",
    recipients: "수신자",
    encrypted_attachment: "암호화된 첨부 파일",
    forward_attachments_changed:
      "일부 첨부 파일이 원본 메시지와 함께 보낸 파일과 일치하지 않아 이 메시지에 포함되지 않았습니다.",
    forward_attachments_locked:
      "일부 첨부 파일은 암호화 키가 없어 이 메시지에 포함되지 않습니다.",
    forward_attachments_unavailable:
      "일부 첨부 파일을 이 메시지에 추가하지 못했습니다.",
    image: "이미지",
    system_email_tip: "Aster에서 보낸 시스템 메일입니다",
    chip_folder_tip: "폴더: {{folder}}",
    chip_label_tip: "라벨: {{label}}",
    chip_domain_tip: "{{domain}} 주소로 전송됨",
    system: "시스템",
    failed_to_permanently_delete:
      "항목을 삭제하지 못했습니다. 다시 시도하세요.",
    failed_to_delete_emails: "이메일을 삭제하지 못했습니다. 다시 시도하세요.",
    failed_to_mark_as_read:
      "이메일이 아직 읽지 않음으로 표시되어 있습니다. 다시 시도하세요.",
    failed_to_mark_as_unread:
      "이메일이 아직 읽음으로 표시되어 있습니다. 다시 시도하세요.",
    n_conversations_archived: "{{ count }}개의 대화가 보관됨",
    n_conversations_archived_other: "{{count}}개의 대화를 보관했습니다",
    n_conversations_moved_to_trash: "{{ count }}개의 대화가 휴지통으로 이동됨",
    n_conversations_moved_to_trash_other:
      "{{count}}개의 대화를 휴지통으로 옮겼습니다",
    n_conversations_marked_as_spam: "{{ count }}개의 대화가 스팸으로 표시됨",
    external_only: "외부 전용",
    all_accounts: "모든 계정",
    failed_to_rotate_keys:
      "키 갱신이 완료되지 않았습니다. 다시 시도하세요. 기존 키는 계속 작동하며 데이터는 안전합니다.",
    rotation_plan_required:
      "현재 요금제에는 사용자 지정 키 교체가 포함되어 있지 않습니다. 키를 교체하려면 요금제를 업그레이드하세요.",
    rotation_keys_rejected:
      "Aster가 새 키를 받아들이지 못했습니다. 앱을 다시 불러온 후 다시 시도하세요.",
    rotation_server_unavailable:
      "Aster에 연결할 수 없습니다. 연결을 확인하고 다시 시도하세요.",
    rotation_key_generation_failed:
      "기기에서 새 키를 만들지 못했습니다. 다른 탭을 닫고 다시 시도하세요.",
    rotation_identity_out_of_date:
      "계정 ID 키가 오래되어 키 새로 고침을 완료하지 못했습니다. 기기에서 Aster 앱을 업데이트한 후 다시 시도하세요. 계속 문제가 발생하면 지원팀에 문의하세요.",
    read: "읽음",
    or_conjunction: "또는",
    press_label: "누르기",
    anywhere_to_open_shortcuts: "아무 곳에서나 이 창을 열 수 있습니다",
    showing_shortcuts_for: "단축키 표시 대상",
    emoji_smileys: "스마일리",
    emoji_gestures: "제스처",
    emoji_symbols: "기호",
    emoji_animals: "동물",
    emoji_food: "음식",
    emoji_travel: "여행",
    emoji_objects: "사물",
    emoji_activities: "활동",
    emoji_flags: "깃발",
    no_emojis_found: "이모지를 찾을 수 없습니다",
    emoji_recent: "최근 사용",
    item_copied: "{{ label }} 복사됨",
    copied_item: "{{ label }} 복사됨",
    blocked_email: "{{ email }} 차단됨",
    unblocked_email: "{{ email }} 차단 해제됨",
    removed_from_allowlist: "허용 목록에서 {{ email }} 제거됨",
    added_to_allowlist: "허용 목록에 {{ email }} 추가됨",
    no_content: "내용 없음",
    unblocked_count_senders: "{{ count }}명의 발신자 차단 해제됨",
    removed_count_from_allowlist: "허용 목록에서 {{ count }}개 제거됨",
    failed_to_add_label: "다시 시도하세요.",
    failed_to_remove_label: "다시 시도하세요.",
    failed_to_move_email:
      "이 이메일을 이동하지 못했습니다. 다시 시도하세요. 이메일은 원래 위치에 안전하게 있습니다.",
    failed_to_add_labels: "다시 시도하세요.",
    failed_to_remove_labels: "라벨을 삭제하지 못했습니다. 다시 시도하세요.",
    failed_to_copy_to_clipboard:
      "클립보드에 복사되지 않았습니다. 다시 시도하세요.",
    add_note_placeholder: "메모 추가...",
    add_private_note_placeholder: "비공개 메모 추가...",
    search_anything: "무엇이든 검색...",
    add_recipient: "수신자 추가",
    enter_folder_name: "폴더 이름 입력",
    search_labels: "라벨 검색",
    enter_label_name: "라벨 이름 입력",
    leaving_aster_mail: "Aster Mail을 떠납니다",
    link_dialog_title: "이 링크를 열까요?",
    unsubscribe_dialog_title: "수신 거부 페이지를 열까요?",
    unsubscribe_dialog_body:
      "이 페이지는 발신자가 운영합니다. 페이지를 열면 주소가 사용 중이라는 사실이 발신자에게 전달되며, 수신 거부 전에 확인을 요청할 수 있습니다.",
    unsubscribe_dialog_open: "페이지 열기",
    link_dialog_body: "이 링크는 Aster Mail 외부의 웹 페이지를 엽니다.",
    link_dialog_lockdown_title: "차단 모드에서는 링크가 열리지 않습니다",
    link_dialog_lockdown_body:
      "차단 모드는 사이트가 IP 주소를 볼 수 없도록 링크를 열지 않습니다. 대신 주소를 복사할 수 있습니다.",
    link_dialog_mail_title: "이메일 앱을 열까요?",
    link_dialog_mail_body:
      "이 링크는 기기의 이메일 앱에서 이 주소로 보내는 새 메시지를 만듭니다.",
    link_dialog_blocked_title: "이 링크를 열 수 없습니다",
    link_dialog_blocked_body:
      "이 유형의 링크는 코드를 실행하거나 이동할 곳을 숨길 수 있어서 Aster Mail에서 열지 않습니다.",
    link_dialog_show_full: "전체 주소 보기",
    link_dialog_copy: "링크 복사",
    link_dialog_warnings_label: "열기 전에 확인하세요",
    link_dialog_warning_http:
      "이 웹 페이지는 보안 연결을 사용하지 않으므로 같은 네트워크의 다른 사람이 보내는 내용을 보거나 바꿀 수 있습니다.",
    link_dialog_warning_lookalike:
      "이 주소는 {{host}}(으)로 표시될 수도 있습니다. 서로 다른 문자 체계의 글자가 섞여 있어 다른 웹사이트처럼 보일 수 있습니다.",
    link_dialog_warning_mismatch:
      "링크 텍스트에는 {{shown}}(이)라고 표시되지만 실제로는 {{site}}을(를) 엽니다.",
    link_dialog_warning_ip:
      "이 링크는 웹사이트 이름 대신 숫자 주소를 사용하므로 페이지 운영자를 알기 어렵습니다.",
    link_dialog_full_address: "전체 주소",
    unlock_aster_mail: "Aster Mail 잠금 해제",
    aster_mail_locked: "Aster Mail이 잠겨 있습니다",
    merge_contacts: "연락처 병합",
    contact_sync: "연락처 동기화",
    sync_confirm_title: "연락처 동기화",
    sync_confirm_message:
      "모바일 연락처를 Aster에 동기화할까요? 기기의 새 연락처를 가져옵니다.",
    sync_button: "동기화",
    server_url: "서버 URL",
    from_label: "보낸 사람:",
    to_label: "받는 사람:",
    cc_label: "참조:",
    bcc_label: "숨은 참조:",
    received_on_label: "수신 주소:",
    date_label: "날짜:",
    subject_label: "제목:",
    send_at_label: "보낼 시간:",
    received: "수신됨",
    remove_from_contacts: "연락처에서 제거",
    messages_from_sender: "이 발신자의 메시지",
    app_lock: "앱 잠금",
    app_locked: "Aster Mail이 잠겨 있습니다",
    wrong_pin: "PIN이 올바르지 않습니다",
    app_lock_locked_out: "시도 횟수 초과",
    app_lock_server_unreachable:
      "지금은 Aster Mail에서 PIN을 확인할 수 없습니다. 연결을 확인하거나 비밀번호로 잠금을 해제하세요.",
    app_lock_unlock_with_password: "비밀번호로 잠금 해제",
    app_lock_use_pin: "PIN 사용",
    app_lock_enter_password: "비밀번호 입력",
    app_lock_wrong_password: "비밀번호가 올바르지 않습니다. 다시 시도하세요.",
    app_lock_try_again_later:
      "시도 횟수가 너무 많습니다. 잠시 후 다시 시도하세요.",
    app_lock_pin_reset:
      "이 기기에서 앱 잠금이 해제되었습니다. 로그인하라는 메시지가 표시되면 비밀번호를 사용한 다음 설정에서 새 PIN을 설정하세요.",
    app_lock_attempts_remaining: "{{count}}회 남음",
    app_lock_try_again_in: "{{s}}초 후 재시도",
    duress_confirm_title: "계속하시겠습니까?",
    duress_confirm_subtitle: "로컬 데이터 삭제",
    duress_confirm_desc:
      "이 기기에 저장된 메일과 키, 세션 데이터를 모두 지우고 로그아웃합니다.",
    duress_confirm_detail:
      "계정과 암호화된 데이터는 Aster 서버에 안전하게 남아 있습니다. 언제든 다시 로그인하면 됩니다.",
    duress_confirm_proceed: "로컬 데이터 삭제",
    push_notifications: "푸시 알림",
    enabled: "활성화됨",
    haptic_feedback: "햅틱 피드백",
    offline_queue: "오프라인 대기열",
    pending_actions: "대기 중인 작업",
    create_new_label: "새 라벨 만들기",
    subtotal: "소계",
    shipping: "배송",
    tax: "세금",
    discount: "할인",
    copy_source: "소스 복사",
    forwarded_message: "전달된 메시지",
    forwarded_message_header: "---------- 전달된 메시지 ---------",
    display_name_example: "홍길동",
    blocked_content_count: "차단된 콘텐츠 ({{count}})",
    pick_snooze_time: "다시 알림 시간 선택",
    time_label: "시간:",
    select_date: "날짜 선택",
    choose_specific_expiration: "특정 만료 시간 선택",
    choose_specific_time: "특정 시간 선택",
    to_me: "나에게",
    decrypting: "복호화 중...",
    tracking_pixels: "추적 픽셀",
    fonts: "글꼴",
    stylesheets: "스타일시트",
    font: "글꼴",
    stylesheet: "스타일시트",
    tracking_pixel: "추적 픽셀",
    image_blocked: "이미지 차단됨",
    tracking_pixel_blocked: "추적 픽셀 차단됨",
    tracking_pixels_count: "추적 픽셀 {{count}}개",
    me: "나",
    notification_banner_message:
      "새 이메일 알림을 받으려면 데스크톱 알림을 켜세요",
    notification_banner_allow: "허용",
    subscriptions: "구독",
    unsubscribed_count: "구독 취소됨 ({{count}})",
    one_click_unsubscribe: "원클릭 구독 취소 지원",
    no_unsubscribed_senders: "구독 취소된 발신자 없음",
    total: "합계",
    learn_more: "자세히 알아보기",
    buy_more_storage: "저장 공간 추가 구매",
    save_failed:
      "변경 사항이 저장되지 않았습니다. 연결을 확인하고 다시 시도하세요. 이전 버전은 그대로 있습니다.",
    block: "차단",
    state_province: "시/도",
    message_end_to_end_encrypted: "이 메시지는 종단간 암호화되어 있습니다.",
    files_end_to_end_encrypted: "이 파일은 종단간 암호화되어 있습니다.",
    files_protected_in_transit:
      "이 파일은 전송 중에 보호되고 암호화되었습니다.",
    changed_file_title: "이 파일이 일치하지 않음",
    changed_file_desc:
      "이 파일은 이 메시지와 함께 보낸 파일과 일치하지 않으므로 교체되었을 수 있습니다. 알 수 없는 파일이면 열지 마세요.",
    file_unverified_desc:
      "Aster는 이 파일이 가져온 이후 변경되지 않았는지 확인할 수 없습니다.",
    files_outside_encrypted_label: "암호화된 메시지에 포함되지 않음",
    files_outside_encrypted:
      "이 파일은 암호화된 메시지에 포함되어 있지 않습니다. 보낸 사람을 신뢰하는 경우에만 여세요.",
    duplicate_send_blocked:
      "이 메일은 방금 발송되었습니다. 다시 보내기 전에 보낸편지함을 확인하세요.",
    empty_body_error: "보내기 전에 제목이나 본문을 추가하세요.",
    subject_too_long:
      "제목이 998자 제한을 넘습니다. 더 짧은 제목을 사용하세요.",
    notification_banner_no_thanks: "괜찮습니다",
    locked_data_banner_message: "이전에 암호화된 데이터 일부가 잠겨 있습니다.",
    locked_data_banner_action: "데이터 복구",
    locked_data_banner_dismiss: "닫기",
    saved_contact_keys_title:
      "Aster Mail에서 저장된 연락처 키를 열 수 없습니다",
    saved_contact_keys_body:
      "연락처용으로 저장된 키는 이 기기에 그대로 있지만 이번 로그인으로는 열 수 없습니다. 키가 열릴 때까지 어떤 연락처도 확인됨으로 표시되지 않으며 Aster 연락처에 메시지를 보낼 수 없습니다.",
    saved_contact_keys_start_over_note:
      "처음부터 다시 시작하면 저장된 키가 이 기기에서 삭제되며 연락처를 다시 확인해야 합니다.",
    saved_contact_keys_keep: "저장된 키 유지",
    saved_contact_keys_start_over: "처음부터 다시 시작",
    saved_contact_keys_account: "저장된 이 키는 {{email}} 계정의 것입니다.",
    saved_contact_keys_retry_note:
      "키를 유지하면 다음에 Aster Mail을 열 때 다시 시도합니다.",
    saved_contact_keys_not_you_note:
      "비밀번호를 재설정하지 않았다면 저장된 키를 유지하세요. 이 계정에서 로그아웃하면 이 기기에서 키가 삭제됩니다.",
    saved_contact_keys_remove_note:
      "이 키 사용을 중지하려면 이 기기에서 이 계정을 제거하세요. 계정을 제거하면 저장된 키도 삭제됩니다.",
    external_account_health_banner_reauth:
      "{{email}} 동기화가 중단되었습니다. 다시 로그인하면 재개됩니다.",
    external_account_health_banner_failing:
      "{{email}}이(가) 하루 넘게 동기화되지 않았습니다.",
    external_account_health_banner_multiple:
      "일부 외부 계정의 동기화가 중단되었습니다.",
    external_account_health_banner_action: "확인",
    external_account_health_banner_dismiss: "닫기",
    locked_mail_after_reset:
      "이 이메일은 비밀번호를 재설정하기 전의 키로 암호화되었습니다. 읽으려면 이전 비밀번호나 이전 복구 코드로 이전 데이터를 복구하세요.",
    recover_data_title: "데이터 복구",
    recover_data_description:
      "비밀번호 변경 또는 재설정 이전의 데이터를 잠금 해제하려면 당시 사용하던 비밀번호를 입력하세요.",
    recover_data_button: "복구",
    recover_data_success: "이전 데이터의 잠금이 해제되었습니다.",
    recover_data_no_match:
      "이 비밀번호로 잠금 해제된 데이터가 없습니다. 다른 이전 비밀번호를 사용해 보세요.",
    recover_data_current_password:
      "현재 비밀번호입니다. 마지막으로 비밀번호를 변경하기 전에 사용하던 비밀번호를 입력하세요.",
    recover_data_unrecoverable_note:
      "복구는 비밀번호 변경 또는 재설정으로 잠긴 데이터에만 적용됩니다. 비밀번호를 변경하거나 재설정한 적이 없다면 잠긴 항목은 복구할 수 없으며, 보낸 사람에게 다시 보내 달라고 요청할 수 있습니다.",
    recover_data_code_description:
      "비밀번호 재설정 이전의 메일을 잠금 해제하려면 재설정 전에 저장한 복구 코드 중 하나를 입력하세요.",
    recover_data_code_no_match:
      "해당 코드로 잠금 해제된 데이터가 없습니다. 재설정 전에 저장한 코드를 입력하세요.",
    recover_data_partial:
      "이전 메일의 일부가 잠금 해제되었습니다. 나머지를 잠금 해제하려면 이전 비밀번호를 입력하세요.",
    recover_data_no_room:
      "이전 데이터의 일부가 잠금 해제되었습니다. 계정에 나머지 이전 키를 추가할 공간이 없어 해당 키는 저장된 상태로 잠겨 있습니다.",
    recover_data_password_partial:
      "이전 데이터의 일부가 잠금 해제되었습니다. 나머지를 잠금 해제하려면 다른 이전 비밀번호, 복구 코드 또는 키 파일을 사용해 보세요.",
    recover_data_rate_limited:
      "시도 횟수가 너무 많습니다. 30분 후에 다시 시도하세요.",
    recover_data_failed:
      "일부 데이터를 잠금 해제하지 못했습니다. 연결을 확인하고 다시 시도하세요.",
    recover_data_key_file_label: "키 파일",
    recover_data_key_file_description:
      "Aster에서 내보낸 개인 키로 이전 메일의 잠금을 해제하려면 .asc 파일을 선택하세요. PGP로 암호화된 메일의 잠금도 해제하려면 키를 내보낼 때의 계정 비밀번호를 입력하세요.",
    recover_data_choose_file: "파일 선택",
    recover_data_key_file_password: "내보낼 때의 비밀번호(선택 사항)",
    recover_data_key_file_invalid:
      "이 파일은 내보낸 개인 키가 아닙니다. Aster에서 다운로드한 .asc 파일을 선택하세요.",
    recover_data_key_file_wrong_password:
      "이 비밀번호로는 키 파일의 잠금을 해제할 수 없습니다. 키를 내보낼 때의 계정 비밀번호를 입력하세요.",
    recover_data_key_file_already: "이 키는 이미 계정에 있습니다.",
    recover_data_key_file_success: "키 파일을 가져왔습니다.",
    recover_data_key_file_success_locked:
      "키 파일을 가져왔습니다. PGP로 암호화된 메일의 잠금도 해제하려면 키를 내보낼 때의 계정 비밀번호로 다시 가져오세요.",
    payment_past_due_message:
      "지난 결제가 처리되지 않았습니다. 요금제를 유지하려면 결제 수단을 업데이트하세요.",
    payment_past_due_message_days:
      "지난 결제가 처리되지 않았습니다. 요금제를 유지하려면 {{days}}일 이내에 결제 수단을 업데이트하세요.",
    payment_past_due_action: "결제 업데이트",
    pay_now: "지금 결제",
    payment_past_due_pay_message:
      "마지막 결제가 완료되지 않았습니다. {{plan}}을(를) 유지하려면 지금 결제하세요.",
    payment_past_due_pay_message_days:
      "마지막 결제가 완료되지 않았습니다. {{plan}}을(를) 유지하려면 {{days}}일 이내에 결제하세요.",
    ghost_label: "고스트",
    ghost_mode_tooltip:
      "고스트 모드로 전송되었습니다. 실제 주소가 숨겨졌습니다.",
    bounced_label: "반송됨",
    failed_label: "실패",
    scheduled_label: "예약됨",
    error_label: "오류",
    message_source: "메시지 소스",
    message_not_found: "메시지를 찾을 수 없습니다",
    reply_label: "답장",
    forward_label: "전달",
    carbon_copy: "참조",
    blind_carbon_copy: "숨은 참조",
    terms_of_service: "서비스 이용약관",
    privacy_policy: "개인정보 처리방침",
    invite_encrypted_email:
      "친구를 초대해 암호화된 이메일을 사용해 보게 하세요",
    password_set: "비밀번호 설정됨",
    sending_as: "다음으로 전송 중",
    auto_expire_after: "자동 만료",
    n_days: "{{count}}일",
    change_password_label: "비밀번호 변경",
    set_password_label: "비밀번호 설정",
    require_password_expiry:
      "만료 후 이 이메일을 보려면 비밀번호가 필요합니다.",
    enter_password_optional: "비밀번호 입력 (선택사항)",
    developer_label: "개발자",
    developer_mode_enabled: "개발자 모드 활성화됨",
    developer_mode_disabled: "개발자 모드 비활성화됨",
    taps_to_developer_mode: "개발자 모드까지 {{count}}번 탭",
    service_workers_unregistered: "서비스 워커 등록 해제됨",
    disable_developer_mode: "개발자 모드 비활성화",
    storage_keys: "저장소 키",
    no_contacts_found_device: "기기에서 연락처를 찾을 수 없습니다",
    no_new_contacts_imported: "새로 가져온 연락처가 없습니다",
    sender_blocked: "발신자가 차단되었습니다",
    snooze_label: "다시 알림",
    linkedin: "LinkedIn",
    twitter_x: "Twitter/X",
    github: "GitHub",
    social_links: "소셜 링크",
    attachments_label: "첨부 파일",
    custom_fields_label: "사용자 정의 필드",
    contact_1: "연락처 1",
    contact_2: "연락처 2",
    phone_colon: "전화번호:",
    address_colon: "주소:",
    icon_label: "아이콘",
    color_label: "색상",
    icon_optional: "아이콘 (선택사항)",
    label_preview: "라벨 미리보기",
    verify_setup: "설정 확인",
    share_aster_mail_label: "Aster Mail 공유",
    more_actions: "더 많은 작업",
    compose_email_label: "이메일 작성",
    open_menu_label: "메뉴 열기",
    edit_contact: "연락처 편집",
    new_contact: "새 연락처",
    contact_needs_identity: "이름, 이메일 또는 전화번호를 추가하세요",
    empty: "비어 있음",
    disabled: "비활성화됨",
    ghost_mode_title: "고스트 모드",
    ghost_mode_description:
      "일회용 별칭으로 답장합니다. 실제 주소는 숨겨집니다.",
    edit_folder: "폴더 편집",
    edit_label: "라벨 편집",
    communication_history: "연락 기록",
    no_email_history: "이 연락처와 주고받은 이메일이 없습니다",
    load_more: "더 불러오기",
    selected_count: "{{ count }}개 선택됨",
    call: "전화",
    email_section: "이메일",
    phone_section: "전화",
    work_section: "직장",
    birthday_section: "생일",
    address_section: "주소",
    social_section: "소셜",
    notes_section: "메모",
    name_section: "이름",
    delete_confirm_phrase: "내 계정 삭제",
    legal_agree_prefix: "계정을 만들면 다음에 동의하는 것입니다:",
    and_word: "및",
    external_link_warning:
      "Aster를 떠나 외부 사이트로 이동하려고 합니다. 신뢰할 수 있는 사이트인 경우에만 이 링크를 여세요.",
    dont_show_warning_again: "이 경고를 다시 표시하지 않기",
    unknown_label: "알 수 없음",
    n_hours: "{{ count }}시간",
    one_day: "1일",
    vault_locked: "보관함 잠김",
    unlock_vault_to_view: "연락처를 보려면 보관함 잠금을 해제하세요",
    delete_contact_confirm:
      "이 연락처를 영구적으로 삭제할까요? 이 작업은 되돌릴 수 없습니다.",
    delete_contacts_confirm:
      "이 연락처를 영구적으로 삭제할까요? 이 작업은 되돌릴 수 없습니다.",
    this_contact: "이 연락처",
    all_done: "모두 완료",
    continue_label: "계속",
    send_invite_via_email: "이메일로 초대 보내기",
    copy_invite_link: "초대 링크 복사",
    share_on_social: "소셜에 공유",
    check_out_aster_mail:
      "Aster Mail을 사용해 보세요. 이메일을 더 잘 관리하는 방법입니다.",
    n_lines: "{{ count }}줄",
    hide_details: "세부정보 숨기기",
    show_details: "세부정보 표시",
    not_phishing: "피싱이 아님",
    auth_fail_banner_title: "보낸 사람을 확인할 수 없습니다.",
    auth_fail_banner_body:
      "Aster가 이 이메일이 표시된 주소에서 발송되었는지 확인할 수 없으며, 위장되었을 수 있습니다. 링크나 첨부 파일을 열기 전에 다른 경로로 보낸 사람을 확인하세요. 계정에는 영향이 없습니다.",
    shipment_update: "배송 업데이트",
    track_package: "배송 추적",
    tracking_number: "송장 번호",
    estimated_delivery: "예상 배송일",
    view_blocked_content_details: "차단된 콘텐츠 세부정보 보기",
    n_images: "이미지 {{ count }}개",
    n_items: "{{ count }}개",
    ctrl_click_to_open: "Ctrl+클릭으로 열기",
    user_id_label: "사용자 ID",
    platform_label: "플랫폼",
    viewport_label: "뷰포트",
    screen_label: "화면",
    user_agent_label: "사용자 에이전트",
    cc_bcc_label: "참조/숨은 참조",
    secured_by_aster_mail: "보안 제공:",
    press_shortcut_to_send: "⌘+Enter로 보내기",
    session_expired_sign_in:
      "세션이 종료되었습니다. 계속하려면 다시 로그인하세요. 데이터와 임시 저장 메일은 서버에 저장되어 있습니다.",
    signed_out_inactivity:
      "계정을 보호하기 위해 일정 시간 활동이 없어 로그아웃되었습니다. 계속하려면 다시 로그인하세요.",
    emails_snoozed: "이메일을 다시 알림 설정함",
    emails_will_reappear: "{{count}}개의 이메일이 {{time}}에 다시 표시됩니다",
    snoozing_emails: "이메일을 다시 알림 설정 중...",
    no_senders_with_multiple_emails: "여러 이메일을 보낸 발신자가 없습니다",
    count_emails: "이메일 {{count}}개",
    snooze_until: "다시 알림 시간",
    select_destination_folder: "대상 폴더 선택",
    no_folders_available: "사용 가능한 폴더가 없습니다",
    submitting: "제출 중...",
    suspended_alert: "이 계정은 {terms}에 위배되는 방식으로 사용되었습니다.",
    suspended_alert_terms: "Aster 서비스 약관",
    suspended_since_with_deletion:
      "이 계정은 {date}부터 사용할 수 없습니다. {deletion_date}부터 삭제 대상이 될 수 있습니다.",
    suspended_since: "이 계정은 {date}부터 사용할 수 없습니다.",
    suspended_reason_bulk_email:
      "이 계정에서 수신자가 요청하지 않은 대량 이메일을 보냈습니다.",
    suspended_reason_impersonation:
      "이 계정은 개인이나 기업을 사칭하거나 다른 사람을 속이는 데 사용되었습니다.",
    suspended_reason_too_many_accounts:
      "이 계정은 한 사람이 보유할 수 있는 계정 수를 초과합니다.",
    suspended_title: "이 계정은 정지되었습니다",
    suspended_appeal_hint:
      "오류라고 생각되면 이의 신청을 제출할 수 있습니다. Aster는 모든 이의 신청을 검토하고 이메일로 답변합니다.",
    suspended_download_hint:
      "데이터 사본은 계속 다운로드할 수 있습니다. 메일은 이 기기에서만 복호화되므로 다른 사람은 내보낸 파일을 읽을 수 없습니다.",
    suspended_download: "데이터 다운로드",
    suspended_start_appeal: "이의 신청 시작",
    suspended_limited_access:
      "이 계정이 정지된 동안에는 이의 신청, 데이터 다운로드, 로그아웃만 할 수 있습니다.",
    settings_disabled_suspended:
      "계정이 정지된 동안에는 설정이 꺼져 있습니다. 이의를 신청하거나 자세한 내용을 확인하려면 hello@astermail.org로 문의하세요.",
    new_email_body: "새 이메일이 도착했습니다",
    new_emails_body_one: "새 이메일 {{count}}통이 도착했습니다",
    new_emails_body: "새 이메일 {{count}}통이 도착했습니다",
    new_emails_body_other: "새 이메일 {{count}}통이 도착했습니다",
    create_ghost_alias: "고스트 별칭 만들기",
    hide_real_address_expiry: "실제 주소 숨기기 ({{days}}일 후 만료)",
    sender_group_primary: "기본",
    sender_group_aliases: "별칭",
    sender_group_custom_domains: "사용자 도메인",
    sender_group_external: "외부 계정",
    sender_group_ghost: "고스트",
    sender_search_or_type: "검색하거나 새 주소 입력",
    sender_group_new_address: "새 주소",
    sender_invalid_typed_address: "{{domain}}의 올바른 주소를 입력하세요",
    sender_type_alias: "별칭",
    sender_type_domain: "도메인",
    sender_type_external: "외부",
    sender_type_ghost: "고스트",
    recovery_email_label: "복구 이메일",
    check_spam_folder_note:
      "이메일을 받지 못했나요? 스팸 폴더를 확인하세요. 링크는 24시간 후 만료됩니다.",
    job_title_at_company: "{{ company }}의 {{ job_title }}",
    export_all_contacts: "모든 연락처 내보내기",
    export_filtered_count: "필터링된 항목 내보내기 ({{ count }})",
    no_contacts_yet: "아직 연락처가 없습니다",
    add_contacts_quick_email_hint:
      "자주 연락하는 사람에게 이메일을 보내려면 연락처를 추가하세요",
    no_contacts_match: '"{{ query }}"와 일치하는 연락처가 없습니다.',
    contact_count_one: "연락처 {{ count }}개",
    contact_count_other: "연락처 {{count}}개",
    n_of_n_contacts: "{{ total }}개 중 {{ filtered }}개",
    contact_groups: "그룹",
    new_group: "새 그룹",
    create_contact_group: "그룹 만들기",
    rename_contact_group: "그룹 이름 변경",
    delete_contact_group: "그룹 삭제",
    contact_group_name: "그룹 이름",
    enter_contact_group_name: "그룹 이름을 입력하세요",
    manage_contact_groups: "그룹 관리",
    no_contact_groups_yet: "아직 그룹이 없습니다",
    contact_group_name_too_long:
      "그룹 이름은 최대 {{ max }}자까지 입력할 수 있습니다.",
    contact_group_already_exists: "같은 이름의 그룹이 이미 있습니다.",
    contact_group_limit_reached:
      "그룹은 최대 {{ max }}개까지 만들 수 있습니다.",
    failed_to_fetch_contact_groups:
      "그룹을 불러오지 못했습니다. 다시 시도하세요.",
    failed_to_save_contact_group:
      "그룹을 저장하지 못했습니다. 다시 시도하세요.",
    failed_to_create_contact_group:
      "그룹을 만들지 못했습니다. 다시 시도하세요.",
    failed_to_update_contact_groups: "그룹 구성원을 업데이트하지 못했습니다.",
    contacts_added_to_group: "연락처 {{count}}개를 그룹에 추가했습니다",
    contacts_added_to_group_other: "연락처 {{count}}개를 그룹에 추가했습니다",
    contacts_removed_from_group: "연락처 {{count}}개를 그룹에서 삭제했습니다",
    contacts_removed_from_group_other:
      "연락처 {{count}}개를 그룹에서 삭제했습니다",
    send_email: "이메일 보내기",
    folder_preview: "폴더 미리보기",
    rename_label: "라벨 이름 바꾸기",
    rename_label_description: "이 라벨의 새 이름을 입력하세요",
    change_label_color: "라벨 색상 변경",
    change_label_icon: "라벨 아이콘 변경",
    select_an_icon: "아이콘 선택",
    delete_label: "라벨 삭제",
    label_permanently_deleted_warning:
      "이 라벨이 달린 모든 이메일에서 라벨이 제거됩니다. 이 작업은 되돌릴 수 없습니다. 이메일 자체는 계정에 그대로 남습니다.",
    confirm_delete_label: "정말로 라벨을 삭제하시겠습니까",
    add_another_email_count: "이메일 추가 ({{current}}/{{max}})",
    n_messages_count: "메시지 {{count}}개",
    n_messages_count_one: "메시지 {{count}}개",
    n_messages_count_other: "메시지 {{count}}개",
    unable_to_decrypt: "이 메시지를 열 수 없습니다",
    decrypt_session_expired_message:
      "이 기기에서 이 메시지를 열 수 없습니다. 세션이 종료된 경우 흔히 발생합니다. 서버의 메시지와 키는 변경되지 않았습니다.",
    decrypt_try_sign_out:
      "키를 다시 불러오려면 로그아웃한 후 다시 로그인하세요. 그래도 메시지가 열리지 않으면 hello@astermail.org로 문의하세요.",
    pin_preferred_sender: "선호 발신자로 고정",
    unpin_preferred_sender: "선호 발신자 고정 해제",
    pending_deletion_title: "계정 삭제 예약됨",
    pending_deletion_days:
      "계정이 {{days}}일 후 삭제될 예정입니다. 계정을 유지하고 메일에 다시 접근하려면 삭제를 취소하세요.",
    pending_deletion_body:
      "계정 삭제가 예약되어 있습니다. 삭제를 취소하면 계정을 유지하고 메일에 다시 접근할 수 있습니다.",
    pending_deletion_sign_out: "로그아웃",
    pending_deletion_error: "계정을 복원하지 못했습니다. 다시 시도하세요.",
    pending_deletion_keep: "계정 유지",
    pending_deletion_cancelling: "취소 중...",
    family_2fa_title: "이중 인증이 필요합니다",
    family_2fa_body:
      "가족 요금제에는 이중 인증이 필요합니다. 이 계정을 계속 사용하려면 이중 인증을 켜세요.",
    family_2fa_action: "이중 인증 켜기",
    family_2fa_sign_out: "로그아웃",
    n_more_recipients: "+{{count}}명 더",
    unknown_error: "문제가 발생했습니다. 다시 시도하세요.",
    unsaved_changes_title: "변경 사항을 버릴까요?",
    unsaved_changes_body:
      "입력한 내용이 저장되지 않았습니다. 지금 이 양식을 닫으면 내용이 사라집니다.",
    unknown_sender: "알 수 없음",
    unknown_merchant: "알 수 없는 판매자",
    uncategorized: "분류 없음",
    draft_category: "임시 저장",
    scheduled_category: "예약됨",
    health_check_failed: "진단이 완료되지 않았습니다. 다시 시도하세요.",
    print_from: "보낸 사람:",
    print_to: "받는 사람:",
    print_cc: "참조:",
    print_bcc: "숨은 참조:",
    print_date: "날짜:",
    print_no_subject: "(제목 없음)",
    print_email_title: "이메일",
    recovery_pdf_title: "Aster 복구 코드",
    recovery_pdf_keep_safe: "이 문서를 안전하게 보관하세요",
    recovery_pdf_account: "계정:",
    recovery_pdf_generated: "생성일:",
    recovery_pdf_important_warning: "중요",
    recovery_pdf_code_used_once: "각 복구 코드는 한 번만 사용할 수 있습니다",
    recovery_pdf_store_secure:
      "안전한 장소(금고, 안전 금고함)에 이 문서를 보관하세요",
    recovery_pdf_no_digital: "디지털로 저장하거나 다른 사람과 공유하지 마세요",
    recovery_pdf_unrecoverable:
      "이 코드 없이는 비밀번호를 잊었을 때 계정에 다시 들어올 수 없으며, 암호화된 메일은 영영 잃게 됩니다.",
    recovery_pdf_your_codes: "복구 코드",
    recovery_pdf_used: "사용됨",
    recovery_pdf_footer: "Aster Mail - 종단간 암호화 이메일",
    recovery_text_title: "ASTER MAIL 복구 코드",
    recovery_text_keep_safe: "이 파일을 안전하게 보관하세요",
    recovery_text_store_secure: "안전한 장소에 이 파일을 보관하세요",
    recovery_text_no_share: "다른 사람과 공유하지 마세요",
    recovery_text_unrecoverable:
      "이 코드 없이는 비밀번호를 잊었을 때 계정에 다시 들어올 수 없습니다.",
    recovery_text_your_codes: "복구 코드:",
    recovery_text_mark_used: "사용된 코드 표시:",
    recovery_text_code_used_on: "코드 {{ number }} 사용일: ____________",
    custom_fields: "사용자 정의 필드",
    no_custom_fields_yet: "아직 정의된 사용자 정의 필드가 없습니다",
    and_n_more: "{{count}}개 더...",
    one_email: "이메일 1개",
    use_biometry_to_unlock: "{{name}}(으)로 잠금 해제",
    unlock_with_biometry: "{{name}}(으)로 잠금 해제",
    images_count: "이미지 {{count}}개",
    blocked_items_count: "{{count}}개 항목",
    n_more: "+{{count}}개 더",
    x_of_y: "{{ total }} 중 {{ current }}",
    back_to_inbox: "받은 편지함으로",
    to_recipient: "받는 사람",
    on_separator: "~에",
    time_days_short: "일",
    time_hours_short: "시",
    time_minutes_short: "분",
    time_seconds_short: "초",
    folder_fallback: "폴더",
    label_fallback: "라벨",
    permission_denied:
      "해당 작업을 할 권한이 없습니다. 잘못된 것 같으면 관리자에게 문의하세요.",
    n_contacts_imported: "{{ count }}개 연락처 가져옴",
    yourname_placeholder: "yourname",
    contacts_deleted: "{{ count }}개 연락처 삭제됨",
    contacts_starred: "{{ count }}개 연락처 별표 표시됨",
    contacts_unstarred: "{{ count }}개 연락처 별표 해제됨",
    auth_fail_tooltip_intro: "이 메시지는 다음 발신자 검사에 실패했습니다:",
    auth_fail_tooltip_spf:
      "이 메시지를 보낸 서버는 보낸 사람 줄 도메인의 승인된 발신자가 아닙니다.",
    auth_fail_tooltip_dkim:
      "발신자 서명이 없거나 일치하지 않아 Aster가 전송 중 메시지가 변경되지 않았는지 확인할 수 없습니다.",
    auth_fail_tooltip_dmarc:
      "이 도메인 자체의 정책은 이 같은 메시지를 거부해야 한다고 명시합니다.",
    label_system_inbox: "받은 편지함",
    label_system_sent: "보낸 편지함",
    label_system_drafts: "임시 보관함",
    label_system_trash: "휴지통",
    label_system_spam: "스팸",
    label_system_archive: "보관함",
    onboarding_checklist_title: "시작하기",
    onboarding_checklist_install_app: "앱 설치",
    onboarding_checklist_import_mail: "이전 메일 가져오기",
    onboarding_checklist_recovery_method: "복구 방법 추가",
    onboarding_checklist_domain_heading: "맞춤 도메인 사용",
    onboarding_checklist_domain_badge: "선택 사항",
    onboarding_checklist_domain_get: "맞춤 도메인 구입",
    onboarding_checklist_domain_existing: "보유한 도메인 사용",
    onboarding_checklist_hide_forever: "튜토리얼 목록 영구적으로 숨기기",
    onboarding_checklist_shortcuts: "키보드 단축키",
    onboarding_checklist_open: "튜토리얼 목록 표시",
    onboarding_checklist_close: "튜토리얼 목록 닫기",
    onboarding_checklist_task_done: "완료됨",
    onboarding_checklist_first_email: "첫 번째 이메일 보내기",
    recovery_reminder_title: "계정으로 돌아올 방법 추가",
    recovery_reminder_body:
      "Aster는 비밀번호로 메일을 암호화하므로 누구도 대신 재설정할 수 없습니다. 접근을 유지하려면 복구 이메일을 추가하세요.",
    recovery_reminder_action: "복구 이메일 추가",
    recovery_reminder_later: "나중에",
    recovery_reminder_dont_show_again: "다시 보지 않기",
    recovery_email_reminder: "복구 이메일 알림",
    recovery_email_reminder_description:
      "복구 이메일을 추가할 때까지 기기에 알림을 표시합니다.",
    two_factor_prompt_banner: "2단계 인증으로 계정을 보호하세요.",
    two_factor_prompt_action: "켜기",
    two_factor_prompt_later: "나중에",
    recovery_codes_reminder_title: "복구 코드 저장",
    recovery_codes_reminder_body:
      "Aster는 비밀번호로 메일을 암호화하므로 누구도 대신 재설정할 수 없습니다. 암호화된 메일로 돌아가는 유일한 방법은 복구 코드입니다.",
    recovery_codes_reminder_action: "복구 코드 받기",
    recovery_codes_low_reminder_title: "복구 코드가 얼마 남지 않았습니다",
    recovery_codes_low_reminder_body:
      "각 코드는 한 번만 사용할 수 있으며 {{count}}개가 남았습니다. 계정이 잠기지 않도록 새 코드를 받으세요.",
    recovery_codes_low_reminder_action: "새 코드 받기",
    recovery_codes_refresh_title: "새 복구 코드를 받으세요",
    recovery_codes_refresh_body:
      "현재 복구 코드는 오래된 코드입니다. 새 코드를 받아 안전한 곳에 저장하세요. 새 코드를 받으면 이전 코드는 더 이상 작동하지 않습니다.",
    recovery_phrase_migrate_title: "복구 코드로 전환",
    recovery_phrase_migrate_body:
      "복구 문구는 곧 사라집니다. 계정을 계속 복구할 수 있도록 지금 복구 코드를 받으세요.",
    recovery_phrase_migrate_action: "코드 받기",
    plan_prompt_title: "무료 요금제를 사용 중입니다",
    plan_prompt_body:
      "유료 요금제에서는 저장 공간이 늘어나고 맞춤 도메인과 무제한 별칭을 사용할 수 있습니다.",
    plan_prompt_action: "요금제 보기",
    plan_prompt_dismiss: "닫기",
    device_revoked:
      "이 기기가 계정에서 제거되어 로그아웃되었습니다. 본인이 아니라면 astermail.org/security에서 즉시 비밀번호를 변경하세요.",
    allow_sender: "허용 목록에 추가",
    remove_from_allowlist_action: "허용 목록에서 제거",
    failed_to_allow_sender:
      "이 발신자를 허용 목록에 추가하지 못했습니다. 다시 시도하세요.",
    press_enter: "Enter",
    press_enter_to_view_all: "Enter 키를 눌러 모든 결과 보기",
    stop: "중지",
    more_aliases: "{{count}}개의 추가 별칭",
    profile: "프로필",
    sending_in_seconds: "{{seconds}}초 후에 전송됩니다...",
    sending_in_one_second: "1초 후에 전송됩니다...",
    message_will_be_sent_shortly: "메시지가 곧 전송됩니다",
    remove_recovery_email: "복구 이메일 제거",
    step_up_description: "보안을 위해 계속하려면 비밀번호를 확인하세요.",
    step_up_error:
      "비밀번호 또는 인증 코드가 올바르지 않습니다. 다시 시도하세요.",
    step_up_key_needs_browser:
      "데스크톱 앱에서는 보안 키나 패스키를 사용할 수 없습니다. 이 변경을 하려면 브라우저에서 Aster를 여세요.",
    step_up_security_key_hint:
      "비밀번호를 입력하면 보안 키로 추가 인증을 진행하게 됩니다.",
    security_key_add_step_up_hint:
      "비밀번호를 입력한 후 계정에 이미 등록된 보안 키로 인증하세요. 새 키는 다음 단계에서 추가합니다.",
    security_key_add_ready: "추가할 보안 키를 연결한 다음 '계속'을 선택하세요.",
    security_key_confirmation_expired:
      "확인이 만료되었습니다. 계속하려면 비밀번호를 다시 확인하세요.",
    security_key_error_canceled:
      "보안 키 요청이 취소되었습니다. 준비되면 다시 시도하세요.",
    security_key_error_timed_out:
      "보안 키 요청 시간이 초과되었습니다. 다시 시도하고 브라우저에서 요청하면 키를 터치하세요.",
    security_key_error_already_registered:
      "이 보안 키는 이미 계정에 등록되어 있습니다. 다른 키를 사용하세요.",
    security_key_error_not_supported:
      "이 브라우저 또는 이 페이지에서는 보안 키를 사용할 수 없습니다. 다른 브라우저를 사용해 보세요.",
    security_key_error_needs_pin:
      "이 보안 키로는 요청을 완료할 수 없습니다. 키에 PIN이 없으면 PIN을 설정한 후 다시 시도하세요.",
    security_key_error_not_recognized:
      "계정에 이미 등록된 보안 키를 확인하지 못했습니다. 새 키가 아니라 이미 추가한 키를 연결한 후 다시 시도하세요.",
    security_key_error_failed:
      "보안 키에 문제가 발생했습니다. 다시 시도하세요.",
    recovery_email_removed: "복구 이메일이 제거되었습니다",
    recovery_email_hidden: "이 계정에 저장됨",
    recovery_email_delivery_description:
      "이 주소로 비밀번호 재설정 및 계정 메시지를 받으려면 Aster Mail이 서버에 이 주소의 읽을 수 있는 사본을 보관해야 합니다.",
    recovery_email_delivery_allow: "복구 메일 허용",
    recovery_email_delivery_allowed: "이 주소에 복구 메일이 켜져 있습니다.",
    recovery_email_delivery_failed:
      "복구 메일을 켤 수 없습니다. 다시 시도하세요.",
    failed_save_profile_color:
      "색상 선택을 저장하지 못했습니다. 다시 시도하세요.",
    image_load_failed:
      "이 이미지를 불러오지 못했습니다. 페이지를 새로고침해 보세요.",
    image_processing_failed:
      "이 이미지를 준비할 수 없습니다. 다른 파일을 사용해 보세요.",
    alias_avatar_updated: "별칭 아바타가 업데이트되었습니다",
    alias_avatar_removed: "별칭 아바타가 제거되었습니다",
    failed_update_alias_avatar:
      "별칭 아바타를 업데이트하지 못했습니다. 다시 시도하세요.",
    alias_display_name_updated: "표시 이름이 업데이트되었습니다",
    failed_update_alias_display_name:
      "표시 이름을 업데이트하지 못했습니다. 다시 시도하세요.",
    display_name_too_long:
      "이 표시 이름은 길이 제한을 넘습니다. 더 짧은 이름을 사용하세요.",
    add_display_name_placeholder: "표시 이름 추가",
    edit_display_name: "표시 이름 편집",
    alias_note_updated: "메모가 업데이트되었습니다",
    alias_websites_updated: "웹사이트가 업데이트되었습니다",
    failed_update_alias_websites:
      "웹사이트를 저장하지 못했습니다. 다시 시도하세요.",
    alias_website_invalid:
      "유효한 웹사이트 주소가 아닌 것 같습니다. example.com 같은 형식을 사용해 보세요.",
    alias_websites_limit_reached:
      "별칭당 최대 10개의 웹사이트를 저장할 수 있습니다.",
    add_alias_website: "웹사이트 추가",
    add_alias_website_placeholder: "가입한 웹사이트를 추가하세요",
    alias_add_details: "세부정보 추가",
    alias_websites_count: "웹사이트 {{count}}개",
    remove_alias_website: "웹사이트 제거",
    failed_update_alias_note: "다시 시도하세요.",
    alias_note_too_long:
      "이 메모는 길이 제한을 넘습니다. 더 짧은 메모를 사용하세요.",
    add_alias_note_placeholder: "메모 추가",
    edit_alias_note: "메모 편집",
    change_alias_avatar: "프로필 사진 변경",
    remove_alias_avatar: "프로필 사진 제거",
    alias_avatars_locked:
      "맞춤 아바타는 유료 플랜에서 사용할 수 있습니다. 사용하려면 업그레이드하세요.",
    not_now: "나중에",
    scanning_mailbox: "메일함 검색 중...",
    marking_as_read_count:
      "{{total}}개 중 {{completed}}개를 읽음으로 표시 중...",
    trash_empty_failed:
      "휴지통을 비울 수 없습니다. 잠시 후 다시 시도하세요. 아무것도 제거되지 않았습니다.",
    conversations_starred_bulk: "{{count}}개의 대화에 별표 표시됨",
    conversations_unstarred_bulk: "{{count}}개의 대화에서 별표 해제됨",
    conversations_moved_to_inbox_bulk:
      "{{count}}개의 대화가 받은편지함으로 이동됨",
    conversations_marked_as_not_spam_bulk:
      "{{count}}개의 대화가 스팸이 아님으로 표시됨",
    bulk_action_partially_applied:
      "{{total}}개 중 {{count}}개의 대화가 업데이트되었습니다. 나머지는 변경되지 않았습니다.",
    bulk_action_truncated:
      "이번 작업은 처음 {{count}}개의 메일을 처리했습니다. 나머지를 처리하려면 다시 실행하세요.",
    bulk_action_continues_in_background:
      "나머지 메일은 백그라운드에서 계속 업데이트되고 있습니다.",
    select_none: "없음",
    select_read: "읽음",
    select_unread: "읽지 않음",
    select_starred: "별표",
    select_unstarred: "별표 없음",
    select_label: "선택",
    simple_toolbar: "간단",
    advanced_toolbar: "고급",
    switch_to_simple: "간단 모드로 전환",
    switch_to_advanced: "고급 모드로 전환",
    star_selected: "별표",
    all_short: "전체",
    search_failed_try_again:
      "검색이 완료되지 않았습니다. 잠시 후 다시 시도하세요.",
    search_load_failed_try_again:
      "검색할 이메일을 불러오지 못했습니다. 다시 시도하세요. 메일은 안전합니다.",
    failed_to_set_folder_password:
      "폴더 비밀번호를 저장하지 못했습니다. 다시 시도하세요. 폴더 내용은 변경되지 않았습니다.",
    failed_to_change_folder_password:
      "폴더 비밀번호가 변경되지 않았습니다. 다시 시도하세요. 기존 비밀번호를 계속 사용할 수 있습니다.",
    failed_to_remove_folder_password:
      "폴더 비밀번호를 제거하지 못했습니다. 다시 시도하세요. 폴더는 잠긴 상태로 유지됩니다.",
    wkd_encrypted_description: "수신자의 공개된 공개 키로 암호화됩니다.",
    sender_verified: "발신자 인증됨",
    sender_verified_desc: "이 메시지의 서명이 발신자의 공개된 키와 일치합니다.",
    sender_invalid: "발신자 서명이 일치하지 않음",
    sender_invalid_desc:
      "이 메시지는 서명되어 있지만 서명이 발신자가 공개한 신원과 일치하지 않습니다. 변조되었거나 다른 사람이 보냈을 수 있습니다. 중요한 내용에 따라 행동하기 전에 다른 경로로 확인하세요.",
    sender_invalid_short: "서명 불일치",
    sender_no_keys: "이 발신자의 신원을 확인할 수 없었습니다",
    sender_no_keys_desc:
      "이 발신자의 신원을 조회할 수 없어 Aster가 메시지가 이 발신자에게서 왔는지 확인할 수 없습니다. 메시지에 포함된 민감한 내용에 주의하세요.",
    sender_unsigned: "발신자가 이 이메일에 서명하지 않음",
    sender_unsigned_desc:
      "이 메시지는 서명되지 않아 Aster가 이 발신자에게서 왔는지 확인할 수 없습니다. 메시지에 포함된 민감한 내용에 주의하세요.",
    sender_signed: "서명됨",
    sender_signed_desc:
      "이 메시지는 발신자가 공개한 키로 서명되었습니다. Aster는 서명이 제목, 발신자 이름, 수신자, 날짜까지 포함하는지 확인할 수 없습니다.",
    action_undone: "작업이 취소되었습니다",
    file_exceeds_max_size:
      '"{{name}}"은(는) {{size}} 단일 파일 제한을 넘습니다. 더 작은 파일을 사용하거나 대신 링크를 공유하세요.',
    file_exceeds_max_size_upgradable:
      '"{{name}}"은(는) 현재 요금제의 {{size}} 제한을 넘습니다. 업그레이드하면 {{max_size}}까지 늘어납니다.',
    adding_file_would_exceed_limit:
      '"{{name}}"을(를) 추가하면 첨부 파일이 {{size}} 제한을 넘습니다. 먼저 파일을 제거하거나 별도의 이메일로 보내세요.',
    file_already_attached:
      '"{{name}}"은(는) 이미 이 이메일에 첨부되어 있습니다.',
    metadata_not_removed:
      "{{names}}에서 숨겨진 메타데이터를 제거하지 못했습니다. 파일이 변경되지 않은 상태로 첨부되었습니다.",
    failed_to_read_named_file:
      '"{{name}}"을(를) 읽을 수 없습니다. 다른 파일을 사용해 보세요.',
    account_suspended: "계정이 정지된 상태입니다.",
    account_limit_reached:
      "이 네트워크의 계정 제한에 도달했습니다. 잘못된 것 같으면 hello@astermail.org로 문의하세요.",
    save_recovery_codes_title: "Aster Mail 복구 코드",
    save_recovery_codes_dialog: "복구 코드 저장",
    click_to_add_value: "값을 추가하려면 클릭...",
    import_one_contact: "연락처 1개 가져오기",
    import_n_contacts: "연락처 {{count}}개 가져오기",
    or: "또는",
    help: "도움말",
    go_to_inbox: "받은편지함으로 이동",
    removing: "삭제하는 중...",
    upgrade_tooltip: "저장 공간과 별칭, 사용자 지정 도메인을 더 늘리세요",
    dns_host_leave_blank: "비워 두기",
    dns_host_provider_hint:
      "{{provider}}은(는) 호스트 항목에 이 형식을 사용합니다. 표시된 그대로 복사하세요.",
    dns_host_zone_hint:
      "이 호스트 이름은 DNS 레코드를 관리하는 도메인인 {{zone}} 기준의 상대 이름입니다.",
    dns_full_record_name: "레코드 전체 이름",
    purchase_congrats_title: "축하합니다",
    recipient_key_outdated: "받는 사람의 키가 오래되었습니다",
    recipient_key_outdated_desc:
      "이 받는 사람이 공개한 키가 만료되었거나 유효하지 않아 종단 간 암호화를 할 수 없습니다. 전송 중에만 보호됩니다.",
    post_quantum_unavailable_title: "양자 내성 암호 없이 보낼까요?",
    post_quantum_send_anyway: "그래도 보내기",
    key_trust_change_title: "암호화 키가 변경됨",
    key_trust_change_message:
      "마지막 조회 이후 {{recipients}}의 암호화 키가 바뀌었습니다. 보내기 전에 다른 경로로 수신자와 새 지문을 확인하세요.",
    key_trust_change_detail: "{{email}}: 이전 {{prior}}, 현재 {{current}}.",
    key_trust_unreadable_message:
      "이 기기에서 {{recipients}}의 저장된 암호화 키를 읽을 수 없습니다. 보내기 전에 다른 경로로 수신자와 현재 지문을 확인하세요.",
    key_trust_unreadable_detail: "{{email}}: 현재 {{current}}.",
    key_trust_own_message:
      "내 주소 {{recipients}}의 암호화 키가 변경되었습니다. 키를 재설정하거나 새 기기를 설정하지 않았다면 새 키를 신뢰하지 마세요.",
    key_trust_change_confirm: "새 키 신뢰",
    key_trust_missing_title: "암호화 키를 찾을 수 없음",
    key_trust_missing_message:
      "이 기기에 {{recipients}}의 암호화 키가 저장되어 있었지만 지금은 사용할 수 있는 키가 없습니다. 계속하면 이 메시지는 종단 간 암호화 없이 전송됩니다. 보내기 전에 다른 경로로 수신자에게 확인하세요.",
    key_trust_missing_detail: "{{email}}: 이전 {{prior}}.",
    key_trust_missing_unreadable_detail:
      "{{email}}: 저장된 키를 읽을 수 없습니다.",
    key_trust_missing_confirm: "암호화 없이 보내기",
    key_trust_external_title: "종단 간 암호화 없이 보낼까요?",
    key_trust_external_message:
      "이 기기에 {{recipients}}의 종단 간 암호화 기록이 있지만 서버가 이제 Aster 외부 주소라고 알립니다. 계속하면 이 메시지는 종단 간 암호화 없이 전송되며 서버가 내용을 읽을 수 있습니다. 보내기 전에 다른 경로로 수신자에게 확인하세요.",
    key_trust_account_key_detail:
      "{{email}} 계정 키: 이전 {{prior}}, 현재 {{current}}.",
    key_trust_identity_key_detail:
      "{{email}} ID 키: 이전 {{prior}}, 현재 {{current}}.",
    key_trust_account_key_new_detail:
      "{{email}} 계정 키: 현재 {{current}}, 이전에 확인되지 않음.",
    key_trust_identity_key_new_detail:
      "{{email}} ID 키: 현재 {{current}}, 이전에 확인되지 않음.",
    key_trust_first_files_title: "첫 파일 전송",
    key_trust_first_files_message:
      "이 기기에서 {{recipients}}에게 파일을 보낸 적이 없습니다. 먼저 암호화 키를 확인하려면 다른 방법으로 상대방과 지문을 비교하세요. 비교하지 않고 계속할 수도 있습니다.",
    key_trust_earlier_contact_title: "파일을 보내기 전에 키 확인",
    key_trust_earlier_contact_message:
      "{{recipients}}의 암호화 키를 확인하려면 다른 방법으로 상대방과 지문을 비교하세요. 비교하지 않고 계속할 수도 있습니다. Aster Mail은 이 업데이트 전부터 있던 연락처에 대해 한 번 물을 수 있습니다.",
    key_trust_unconfirmed_title: "암호화 키가 확인되지 않음",
    key_trust_unconfirmed_message:
      "이 기기에서 {{recipients}}의 암호화 키를 아직 확인하지 않았습니다. 계속하기 전에 다른 방법으로 상대방과 지문을 비교하세요.",
    key_trust_unconfirmed_detail: "{{email}}의 현재 지문: {{current}}.",
    key_trust_undated_detail:
      "{{email}}의 새 키는 서명 날짜를 확인할 수 없지만, 이전에 저장한 키에는 서명 날짜가 있었습니다.",
    key_trust_account_only_detail:
      "받은 메일에서 {{email}} 님은 Aster 암호화를 사용했지만, 지금은 계정 키만 게시되어 있습니다.",
    key_trust_unsigned_detail:
      "{{email}}에 대해 저장한 계정 키로 이 새 키를 확인할 수 없습니다. 연락처가 계정을 재설정하거나 계정 키를 갱신하면 이런 일이 생기지만, 다른 사람이 키를 게시했을 수도 있습니다. 신뢰하기 전에 다른 방법으로 {{email}}에 연락하여 키를 비교하세요. 이 키를 신뢰하면 이전에 한 안전 번호 확인은 더 이상 유효하지 않습니다.",
    key_trust_unconfirmed_confirm: "키 신뢰",
    post_quantum_downgrade_title: "예상된 양자 내성 키 없이 보낼까요?",
    post_quantum_downgrade_message:
      "{{recipients}} 계정은 양자 내성 키를 게시하지만, Aster가 이 메시지에 대해 확인할 수 있는 키를 찾지 못했습니다. 서버 문제일 수도 있고 키 조회가 조작되었을 수도 있습니다. 양자 내성 보호를 유지하려면 취소하고 나중에 다시 시도하세요.",
    post_quantum_unverified_message:
      "Aster가 {{recipients}}님의 양자 내성 키를 확인하지 못해 이 메일은 표준 종단 간 암호화만 사용할 수 있습니다. 잠시 후 다시 시도하거나 상대방에게 Aster를 열어 키를 다시 게시해 달라고 요청하세요.",
    post_quantum_unavailable_message:
      "{{recipients}}님이 아직 양자 내성 키를 게시하지 않아 이 메일은 표준 종단 간 암호화만 사용할 수 있습니다. 상대방에게 Aster를 열거나 앱을 업데이트해 달라고 요청하세요.",
    too_many_attachments:
      "메일 한 통에 첨부할 수 있는 파일은 {{count}}개입니다. 나머지는 다른 메일로 보내세요.",
    more_folders_other: "폴더 {{count}}개 더",
    more_labels_other: "라벨 {{count}}개 더",
    more_aliases_other: "별칭 {{count}}개 더",
    in_x_minutes_other: "{{count}}분 후",
    minutes_remaining_other: "{{count}}분 남음",
    hours_remaining_other: "{{count}}시간 남음",
    days_remaining_other: "{{count}}일 남음",
    weeks_remaining_other: "{{count}}주 남음",
    minutes_ago_long_other: "{{count}}분 전",
    hours_ago_long_other: "{{count}}시간 전",
    days_ago_long_other: "{{count}}일 전",
    weeks_ago_long_other: "{{count}}주 전",
    months_ago_long_other: "{{count}}개월 전",
    emails_marked_as_read_other: "{{count}}개의 메일을 읽음으로 표시했습니다",
    emails_archived_other: "{{count}}개의 메일을 보관했습니다",
    emails_moved_to_trash_other: "{{count}}개의 메일을 휴지통으로 옮겼습니다",
    emails_starred_other: "{{count}}개의 메일에 별표를 표시했습니다",
    emails_unstarred_other: "{{count}}개의 메일의 별표를 해제했습니다",
    emails_permanently_deleted_other: "{{count}}개의 메일을 영구 삭제했습니다",
    emails_snoozed_until_other:
      "{{count}}개의 메일을 {{time}}까지 다시 알림으로 설정했습니다",
    emails_added_to_folder_other:
      "{{count}}개의 메일을 {{folder}}에 추가했습니다",
    emails_will_reappear_other:
      "{{count}}개의 메일이 {{time}}에 다시 표시됩니다",
    drafts_deleted_other: "{{count}}개의 임시보관 메일을 영구 삭제했습니다",
    spam_emails_moved_to_trash_other:
      "{{count}}개의 스팸 메일을 휴지통으로 옮겼습니다",
    spam_emails_permanently_deleted_other:
      "{{count}}개의 스팸 메일을 영구 삭제했습니다",
    newsletters_archived_other: "{{count}}개의 뉴스레터을 보관했습니다",
    conversations_marked_as_spam_bulk_other:
      "{{count}}개의 대화를 스팸으로 표시했습니다",
    conversations_restored_bulk_other: "{{count}}개의 대화를 복원했습니다",
    conversations_snoozed_bulk_other:
      "{{count}}개의 대화를 다시 알림으로 설정했습니다",
    conversations_marked_as_read_bulk_other:
      "{{count}}개의 대화를 읽음으로 표시했습니다",
    conversations_marked_as_unread_bulk_other:
      "{{count}}개의 대화를 읽지 않음으로 표시했습니다",
    conversations_starred_bulk_other:
      "{{count}}개의 대화에 별표를 표시했습니다",
    conversations_unstarred_bulk_other:
      "{{count}}개의 대화의 별표를 해제했습니다",
    conversations_moved_to_inbox_bulk_other:
      "{{count}}개의 대화를 받은편지함으로 옮겼습니다",
    conversations_marked_as_not_spam_bulk_other:
      "{{count}}개의 대화를 스팸 아님으로 표시했습니다",
    conversations_removed_from_folder_other:
      "{{count}}개의 대화를 {{folder}}에서 제거했습니다",
    conversations_moved_to_folder_other:
      "{{count}}개의 대화를 {{folder}}(으)로 옮겼습니다",
    conversations_removed_label_other:
      "{{count}}개의 대화에서 라벨 {{label}}을(를) 제거했습니다",
    conversations_added_label_other:
      "{{count}}개의 대화에 라벨 {{label}}을(를) 추가했습니다",
    contacts_deleted_other: "연락처 {{count}}개를 삭제했습니다",
    contacts_starred_other: "연락처 {{count}}개에 별표를 표시했습니다",
    contacts_unstarred_other: "연락처 {{count}}개의 별표를 해제했습니다",
    taps_to_developer_mode_other: "개발자 모드까지 {{count}}번 남았습니다",
    delete_contacts_confirmation_other:
      "연락처 {{count}}개를 삭제할까요? 이 작업은 되돌릴 수 없습니다.",
    sender_count_other: "발신자 {{count}}명",
    email_count_other: "메일 {{count}}개",
    file_count_other: "파일 {{count}}개",
    emails_from_senders_archived_other:
      "{{senders}}의 메일 {{count}}개를 보관했습니다",
    emails_from_senders_deleted_other:
      "{{senders}}의 메일 {{count}}개를 삭제했습니다",
    app_lock_attempts_remaining_other: "{{count}}회 남음",
    sender_count: "발신자 {{count}}명",
    email_count: "메일 {{count}}개",
    file_count: "파일 {{count}}개",
    images_count_other: "이미지 {{count}}개",
    contact_count: "연락처 {{count}}개",
    tray_show: "Aster Mail 보기",
    tray_quit: "종료",
    tray_troubleshooting: "화면 문제 (창이 비거나 검게 보일 때)",
    tray_compat_on: "호환 모드로 다시 시작 (설정이 유지됩니다)",
    tray_compat_off: "하드웨어 가속으로 다시 시작 (기본값)",
    tray_display_reset: "디스플레이 캐시를 지우고 다시 시작",
    push_new_message: "새 메시지가 있습니다",
    new_reaction_body: "새 반응이 있습니다",
    too_many_recipients_in_field:
      "받는 사람, 참조, 숨은 참조 각 항목에는 최대 {{max}}개의 주소를 넣을 수 있습니다. 이 메시지를 보내려면 일부 주소를 두 번째 메시지로 옮기세요.",
    too_many_recipients_in_message:
      "메시지 한 통에는 받는 사람, 참조, 숨은 참조를 합쳐 최대 {{max}}개의 주소를 넣을 수 있습니다. 목록을 더 작은 메시지로 나누세요.",
    credit_balance_changed:
      "결제 화면이 열려 있는 동안 크레딧 잔액이 변경되었습니다. 결제를 닫고 다시 시작하면 현재 잔액을 적용할 수 있습니다.",
    checking_for_keys: "키를 확인하는 중",
    contact_change_undone: "변경을 실행 취소함",
    contact_encryption_info:
      "연락처가 검증된 공개 키를 게시하면 Aster가 해당 연락처에게 보내는 메일을 자동으로 암호화합니다.",
    contact_moved_to_trash: "연락처를 휴지통으로 옮김",
    contact_restored: "연락처를 복원함",
    contacts_exported: "연락처를 내보냄",
    contacts_in_trash_notice:
      "휴지통에 있는 연락처는 30일 후에 완전히 삭제됩니다.",
    contacts_merged: "연락처를 병합함",
    contacts_moved_to_trash: "연락처를 휴지통으로 옮김",
    delete_group_confirmation:
      "“{{name}}”을(를) 삭제하면 그룹만 사라집니다. 연락처는 주소록에 그대로 남습니다.",
    discard: "취소",
    discard_new_contact_message:
      "작성 중인 연락처가 아직 저장되지 않았습니다. 지금 다른 연락처를 열면 내용이 사라집니다.",
    duplicates_found: "중복된 연락처를 찾음",
    export_selection_csv: "CSV로 내보내기",
    export_selection: "선택 항목 내보내기",
    group_created: "그룹을 만듦",
    group_deleted: "그룹을 삭제함",
    open_group_label: "{{name}} 그룹 열기, {{count}}",
    add_members: "멤버 추가",
    add_members_count: "{{count}}명 추가",
    add_members_title: "{{name}}에 멤버 추가",
    add_members_none_left: "모든 연락처가 이미 이 그룹에 있습니다.",
    edit_group: "그룹 편집",
    group_empty_add_hint:
      "이 그룹에 연락처를 추가하려면 멤버 추가를 선택하세요.",
    group_members_label: "{{name}} 멤버",
    group_empty_hint:
      "이 그룹을 채우려면 연락처 탭에서 연락처를 선택하고 그룹에 추가를 사용합니다.",
    group_modal_description:
      "여러 연락처에 한 번에 메일을 보내려면 그룹을 만듭니다.",
    import_selected_count: "{{total}}개 중 {{selected}}개 선택됨",
    merge_contacts_hint:
      "보관할 정보를 선택합니다. 나머지 연락처는 휴지통으로 이동합니다.",
    merge_keeps_this: "보관함",
    no_contact_details:
      "이 연락처에는 아직 정보가 없습니다. 편집을 눌러 추가하세요.",
    review_duplicates: "중복 연락처 검토",
    review: "검토",
    add_to_favorites: "즐겨찾기에 추가",
    remove_from_favorites: "즐겨찾기에서 삭제",
    duplicates_found_hint: "병합하면 한 사람당 연락처가 하나만 남습니다.",
    share_contact_via_email: "새 메일에 첨부",
    share_contact_device: "다른 앱으로 공유",
    biometry_fingerprint: "지문",
    biometry_face_recognition: "얼굴 인식",
    biometry_iris: "홍채",
    biometry_generic: "생체 인증",
    share_via: "공유 방법",
    zip_archive: "ZIP 압축 파일",
  },
  settings: {
    referral_load_failed: "초대 정보를 불러오지 못했습니다.",
    sandbox_off_by_setting_notice:
      "환경 변수가 샌드박스를 껐기 때문에 이 창은 샌드박스 없이 실행 중입니다.",
    sandbox_off_notice:
      "이 창은 샌드박스 없이 실행 중입니다. 샌드박스를 켜려면 bubblewrap을 설치한 다음 Aster Mail을(를) 다시 시작하세요.",
    bill_thanks_title: "Aster를 지원해 주셔서 감사합니다",
    bill_thanks_body:
      "여러분의 지원 덕분에 작은 팀이 Aster를 계속 만들어 갈 수 있습니다.",
    bill_thanks_free_title: "Aster를 사용해 주셔서 감사합니다",
    bill_thanks_free_body:
      "작은 팀이 정성껏 Aster를 만들고 있습니다. 더 많은 저장 공간, 별칭, 사용자 지정 도메인이 필요할 때 언제든 업그레이드하세요.",
    bill_attachments: "첨부파일",
    bill_dedicated_support: "전담 지원",
    bill_early_access: "새 기능 우선 이용",
    bill_encrypted_export: "암호화된 내보내기",
    bill_external_accounts: "외부 계정",
    bill_key_rotation: "키 교체",
    bill_members: "구성원",
    bill_priority_support: "우선 지원",
    bill_protected_folders: "보호된 폴더",
    bill_receipt_tracking: "영수증 추적",
    bill_shared_aliases: "공유 별칭",
    bill_shared_storage: "공유 저장 공간",
    bill_tracker_protection: "추적기 차단",
    bill_action_required: "조치 필요",
    bill_add_funds: "잔액 충전",
    bill_add_funds_body:
      "카드에 청구되기 전에 크레딧으로 갱신과 추가 옵션 비용을 결제합니다.",
    bill_add_more_storage: "저장 공간 추가",
    bill_aliases: "별칭",
    bill_all_good: "이상 없음",
    bill_almost_at_limit: "한도 임박",
    bill_almost_full: "거의 가득 참",
    bill_billed_monthly: "매월 청구됩니다. 언제든지 해지할 수 있습니다.",
    bill_billed_yearly: "{{total}} 연 1회 청구",
    bill_bonus: "+{{amount}} 보너스",
    bill_buy: "구매",
    bill_cancels_on: "{{date}}에 종료",
    bill_compare_plans: "요금제 비교",
    bill_credits: "크레딧",
    bill_current_plan: "현재 요금제",
    bill_custom_domains: "사용자 지정 도메인",
    bill_family: "가족",
    bill_history: "결제 내역",
    bill_individual: "개인",
    bill_limit_reached: "한도 도달",
    bill_manage_plan: "요금제 관리",
    bill_of: "{{limit}} 중 {{used}}",
    bill_paid_until_crypto: "{{date}}까지 결제됨",
    bill_pay_monthly: "월간 결제",
    bill_pay_with_card: "카드로 결제",
    bill_pay_with_crypto: "암호화폐로 결제",
    bill_pay_yearly: "연간 결제",
    bill_payment: "결제 수단",
    bill_payment_subtitle: "카드 및 결제 정보",
    bill_plans: "요금제",
    bill_recent_transactions: "최근 거래",
    bill_recommended: "추천",
    bill_renew_with_crypto: "암호화폐로 갱신",
    bill_renews_on: "{{date}}에 갱신",
    bill_save_percent: "{{percent}}% 절약",
    bill_status_active: "활성",
    bill_status_canceled: "해지됨",
    bill_status_ends: "{{date}} 종료",
    bill_status_payment_needed: "결제 필요",
    bill_top_up: "충전",
    bill_top_ups_unavailable: "지금은 충전을 이용할 수 없습니다.",
    bill_up_to: "최대 {{count}}개",
    bill_update_payment: "업데이트",
    bill_upgrade: "업그레이드",
    bill_use_credits_renewals: "갱신에 크레딧 사용",
    bill_use_credits_renewals_body:
      "카드에 청구되기 전에 잔액이 먼저 적용됩니다.",
    alias_sent_mail_label: "보낸 메일",
    alias_sent_mail_desc: "이 주소에서 보낸 메일을 확인합니다.",
    account_resume_tooltip: "동기화 재개",
    alias_export_summary_one: "{{files}}에 걸쳐 항목 {{count}}개.",
    allowed_senders_count_one: "허용된 발신자 {{count}}명",
    app_lock_attempts_remaining_one: "{{count}}회 남음",
    app_password_create_link: "앱 비밀번호 만들기",
    app_password_required: "앱 비밀번호 필요",
    blocked_senders_count_one: "차단된 발신자 {{count}}명",
    category_newsletters: "뉴스레터",
    category_transactions: "구매",
    deleted_emails_count_one: "메일 {{count}}개를 삭제했습니다",
    edit_account_tooltip: "계정 편집",
    email_count_one: "메일 {{count}}개",
    export_complete_errors_one: "메시지 {{count}}개를 내보내지 못했습니다.",
    export_complete_skipped_attachments_one:
      "첨부 파일 {{count}}개를 복호화하지 못해 이 보관 파일에서 제외했습니다.",
    export_complete_changed_attachments_one:
      "첨부 파일 {{count}}개가 메시지와 함께 보낸 파일과 일치하지 않지만 이 보관 파일에는 포함되어 있습니다.",
    export_complete_skipped_undecryptable_one:
      "메시지 {{count}}개를 복호화하지 못해 이 보관 파일에서 제외했습니다.",
    external_account_count_one: "외부 계정 {{count}}개",
    fam_consent_body_one:
      "이 변경은 가족 요금제 전체에 해당합니다. 구성원 {{count}}명에게 동의 요청이 전송됩니다. 모든 구성원이 수락해야 변경이 적용됩니다.",
    fam_org_2fa_banner_one:
      "구성원 {{count}}명이 2단계 인증을 사용하지 않습니다",
    fam_org_activity_events_one: "이벤트 {{count}}개",
    fam_org_members_count_one:
      "좌석 {{max}}개 중 {{used}}개 사용 중 · 사용 가능 {{count}}개",
    fam_org_sec_session_count_one: "활성 세션 {{count}}개",
    fam_org_stat_seats_available_one: "사용 가능한 좌석 {{count}}개",
    family_activity_events_one: "이벤트 {{count}}개",
    family_security_warning_2fa_one:
      "구성원 {{count}}명이 2단계 인증을 사용하지 않습니다",
    forwarding_rules_count_one: "전달 규칙 {{count}}개",
    gmail_sync_continue: "계속",
    gmail_sync_open_google: "계정 설정 열기",
    gmail_sync_step_3:
      "메일 설정에서 전체보관함, 보낸편지함, 각 라벨의 'IMAP에 표시'를 선택하고 폴더 크기 제한을 '제한하지 않음'으로 설정합니다.",
    gmail_sync_step_4:
      "이메일 주소를 입력하고 앱 비밀번호를 Aster에 붙여 넣습니다.",
    gmail_sync_title: "앱 비밀번호 만들기",
    gmail_wizard_connect: "메일함 연결",
    gmail_wizard_password_label: "앱 비밀번호",
    gmail_wizard_progress: "{{total}}단계 중 {{current}}단계",
    gmail_wizard_reveal_password: "앱 비밀번호 표시",
    gmail_wizard_step_1_action: "2단계 인증 열기",
    gmail_wizard_step_2_title: "앱 비밀번호를 만듭니다",
    gmail_wizard_step_3_body:
      "Aster가 가져올 수 있는 메일은 메일 설정에 따라 달라집니다. '라벨' 탭에서 전체보관함, 보낸편지함, 각 라벨의 'IMAP에 표시'를 선택합니다. '전달 및 POP/IMAP' 탭에서 폴더 크기 제한을 '제한하지 않음'으로 설정하고 '변경사항 저장'을 클릭합니다.",
    gmail_wizard_step_3_title: "모든 메일을 사용할 수 있게 합니다",
    gmail_wizard_step_4_title: "이메일 주소를 입력합니다",
    not_synced_tooltip: "이 계정은 아직 동기화되지 않았습니다.",
    plan_domains_count_one: "도메인 {{count}}개",
    purge_confirm_message_one:
      "{{email}}에서 가져온 메일 {{count}}개를 영구 삭제합니다. 이 작업은 되돌릴 수 없습니다.",
    remove_account_tooltip: "계정 제거",
    show_reply_buttons: "답장 버튼 표시",
    show_reply_buttons_description:
      "각 메시지 아래에 답장 및 전달 버튼을 표시합니다. 메시지 메뉴나 키보드 단축키로도 답장할 수 있습니다.",
    show_inbox_footer: "메일 목록 바닥글 표시",
    show_inbox_footer_description:
      "메일 목록 아래에 저장 공간 사용량, 법적 링크, 최근 기기 활동을 표시합니다.",
    show_side_panel: "사이드 패널 표시",
    sign_out_everywhere_success_one:
      "다른 세션 {{count}}개에서 로그아웃했습니다",
    sync_now_tooltip: "지금 동기화",
    vacation_n_replies_sent_one: "답장 {{count}}개를 보냈습니다",
    purge_locked_folder_on_delete: "보호된 폴더 내용 완전 삭제",
    purge_locked_folder_on_delete_description:
      "비밀번호로 보호된 폴더를 삭제할 때 안의 메일을 영구 삭제하도록 미리 선택합니다",
    settings_view_mode: "설정 보기",
    settings_view_mode_description: "설정을 전체 페이지 또는 팝업 창으로 열기",
    quick_settings: "설정",
    see_all_settings: "모든 설정 보기",
    quick_inbox_list: "받은편지함 목록",
    quick_layout: "레이아웃",
    quick_pane_hidden: "숨김",
    quick_more_appearance: "테마 더보기",
    quick_preview_text: "미리보기 텍스트",
    quick_sender_pictures: "보낸사람 사진",
    quick_inbox_categories: "받은편지함 카테고리",
    quick_manage_categories: "카테고리 관리",
    quick_categories_turned_on: "받은편지함 카테고리를 켰습니다",
    quick_categories_turned_off: "받은편지함 카테고리를 껐습니다",
    sender_pictures: "보낸사람 사진",
    date_headers: "그룹 제목",
    date_headers_description:
      "이메일을 오늘, 지난주 같은 제목 아래로, 보낸 사람순으로 정렬하면 보낸 사람별로 묶습니다. 제목으로 각 그룹을 접을 수 있습니다.",
    sender_pictures_description:
      "받은편지함의 각 메시지 옆에 보낸사람의 사진 또는 이니셜을 표시합니다.",
    sender_logos: "회사 로고",
    sender_logos_description:
      "메일을 보내는 회사의 로고를 표시합니다. Aster Mail은 보낸사람의 도메인으로 서버를 통해 각 로고를 가져옵니다.",
    fam_welcome_step1_title: "가족 요금제에 오신 것을 환영합니다",
    fam_welcome_step1_desc:
      "가족 구성원 모두가 내 받은편지함과 분리된 자신만의 비공개 암호화 받은편지함을 갖게 됩니다.",
    fam_welcome_step1_point1:
      "각 구성원이 자신만의 @{{domain}} 주소를 받습니다",
    fam_welcome_step1_point2:
      "구성원끼리 서로의 이메일을 볼 수 없습니다",
    fam_welcome_step1_point3: "Aster 계정 간 양자 내성 암호화",
    fam_welcome_step2_title: "하나의 저장 공간, 직접 관리",
    fam_welcome_step2_desc:
      "요금제에 공유 저장 공간이 포함되어 있습니다. 각 구성원에게 얼마를 줄지 정하고 언제든지 조정하세요.",
    fam_welcome_step2_point1: "초대할 때 각 구성원에게 저장 공간을 할당",
    fam_welcome_step2_point2: "슬라이더로 구성원 간 저장 공간 이동",
    fam_welcome_step2_point3: "구성원은 자신의 사용량만 볼 수 있습니다",
    fam_welcome_step3_title: "온 가족을 위한 보안",
    fam_welcome_step3_desc:
      "모든 구성원에게 적용되는 정책을 설정하세요. 2FA 강제, 세션 제한, 접근 제어가 가능합니다.",
    fam_welcome_step3_point1: "모든 구성원에게 2단계 인증 요구",
    fam_welcome_step3_point2: "가족 전체에 세션 시간 제한과 기기 제한 설정",
    fam_welcome_step3_point3: "활동 로그와 준수 현황을 한눈에 확인",
    fam_welcome_summary: "구성원 {{count}}명 · {{storage}}",
    fam_welcome_setup: "가족 설정하기",
    fam_welcome_step_aria: "{{number}}단계: {{title}}",
    smtp_tokens: "SMTP, IMAP, POP3 및 JMAP",
    smtp_tokens_description:
      "원하는 메일 클라이언트나 앱을 연결하세요. IMAP, POP3, SMTP 및 JMAP에 모두 접근하려면 위의 Aster Bridge 앱을 사용하세요(메일은 기기에서 복호화됩니다). 인증된 사용자 지정 도메인 주소에서 발송만 하면 되는 앱과 스크립트에는 아래에서 발송 전용 SMTP 자격 증명을 생성하세요.",
    smtp_tokens_popover_description:
      "SMTP 토큰은 인증된 사용자 지정 도메인 주소 중 하나에 연결된 발신 전용 비밀번호입니다. 자동화 시스템, 스크립트 또는 제3자 서비스에서 표준 SMTP를 통해 메일을 보낼 때 사용합니다.",
    smtp_tokens_empty: "아직 SMTP 토큰이 없습니다.",
    smtp_tokens_upgrade_title: "직접 만든 앱에서 메일 보내기",
    smtp_tokens_upgrade_description:
      "인증된 사용자 지정 도메인을 위한 발신 전용 SMTP 자격 증명을 생성합니다. Star 이상에서 사용할 수 있습니다.",
    smtp_tokens_upgrade_cta: "Star로 업그레이드",
    smtp_tokens_no_domain_title: "먼저 인증된 사용자 지정 도메인을 추가하세요",
    smtp_tokens_no_domain_description:
      "SMTP 토큰은 인증된 사용자 지정 도메인 주소에만 연결할 수 있습니다. 사용자 지정 도메인을 추가하고 인증하여 시작하세요.",
    smtp_tokens_add_domain_cta: "사용자 지정 도메인 추가",
    smtp_token_generate: "토큰 생성",
    smtp_token_create_title: "SMTP 토큰 생성",
    smtp_token_create_description:
      "이 토큰의 이름을 지정하고 메일을 보낼 인증된 주소를 선택합니다.",
    smtp_token_name_label: "이름",
    smtp_token_name_placeholder: "예: 뉴스레터 발신자",
    smtp_token_address_label: "보내는 주소",
    smtp_token_address_hint:
      "이 토큰으로 보낸 메일은 이 주소에서 온 것으로 표시됩니다.",
    smtp_token_create_failed: "토큰을 만들 수 없었습니다. 다시 시도하세요.",
    smtp_token_error_forbidden:
      "이 주소에 대한 토큰을 생성할 수 없습니다. 요금제에 SMTP 토큰이 포함되어 있는지, 토큰 한도에 도달하지 않았는지, 주소가 켜져 있고 도메인이 인증되었는지 확인하세요.",
    smtp_token_error_plan_required:
      "SMTP 토큰에는 유료 요금제가 필요합니다. 토큰을 생성하려면 요금제를 업그레이드하세요.",
    smtp_token_error_limit_reached:
      "토큰 한도에 도달했습니다. 다른 토큰을 생성하려면 더 이상 사용하지 않는 토큰을 폐기하세요.",
    smtp_token_error_unavailable:
      "이 계정에서는 SMTP 토큰을 사용할 수 없습니다. 도움이 필요하면 지원팀에 문의하세요.",
    smtp_token_error_address_disabled:
      "이 주소는 꺼져 있습니다. 이 주소의 토큰을 생성하려면 먼저 주소를 켜세요.",
    smtp_token_error_address_unverified:
      "이 주소는 SMTP 토큰에 사용할 수 없습니다. 활성 상태이고 인증된 사용자 지정 도메인의 주소인지 확인하세요.",
    smtp_token_error_conflict:
      "이 주소에 대한 활성 토큰이 이미 존재합니다. 새 토큰을 생성하려면 먼저 폐기하세요.",
    smtp_token_ready_title: "토큰이 생성되었습니다",
    smtp_token_ready_description:
      "지금 이 설정을 메일 클라이언트나 앱에 복사하세요. 비밀번호는 한 번만 표시되며 나중에 다시 확인할 수 없습니다.",
    smtp_token_host: "호스트",
    smtp_token_port: "포트",
    smtp_token_security: "보안",
    smtp_token_username: "사용자 이름",
    smtp_token_password: "비밀번호",
    smtp_token_copy_all: "모두 복사",
    smtp_token_last_used: "마지막 사용",
    smtp_token_never_used: "없음",
    smtp_token_details_title: "설정 세부 정보",
    smtp_token_details_description:
      "이 설정을 사용해 메일 클라이언트나 앱을 연결하세요.",
    smtp_token_password_hidden: "숨김",
    smtp_token_password_hidden_note:
      "암호는 토큰을 생성할 때 한 번만 표시되며 다시 볼 수 없습니다. 암호가 더 이상 없다면 이 토큰을 취소하고 새 토큰을 생성하세요.",
    smtp_token_rename_title: "토큰 이름 변경",
    smtp_token_rename_description:
      "이름을 변경해도 암호나 앱의 설정은 바뀌지 않습니다.",
    smtp_token_renamed_toast: "토큰 이름을 변경했습니다",
    smtp_token_rename_failed:
      "토큰 이름을 변경할 수 없습니다. 다시 시도하세요.",
    smtp_token_rename_unavailable:
      "이름 변경은 아직 사용할 수 없습니다. 나중에 다시 시도하세요.",
    smtp_token_rename_invalid: "64자 이내의 이름을 입력하세요.",
    smtp_token_revoke_title: "토큰을 폐기하시겠습니까?",
    smtp_token_revoke_message:
      "{{ name }}이(가) 영구적으로 폐기됩니다. 이를 사용하는 모든 앱은 더 이상 메일을 보낼 수 없게 됩니다.",
    smtp_token_revoked_toast: "SMTP 토큰이 폐기되었습니다",
    smtp_token_revoke_failed_toast:
      "SMTP 토큰을 폐기할 수 없습니다. 다시 시도하세요.",
    smtp_token_not_e2e_title:
      "SMTP 토큰으로 보낸 메시지는 종단간 암호화되지 않습니다",
    smtp_token_not_e2e_body:
      "SMTP 토큰을 통해 보낸 이메일은 전송 중에는 TLS로 보호되고 당사 서버에는 무접근 암호화로 저장되지만, 종단간 암호화되지는 않습니다. Aster는 Aster 앱 외부에서 발신되는 메일에는 종단간 암호화를 적용할 수 없습니다. 종단간 암호화가 필요하지 않은 자동화 메일이나 거래 메일에만 SMTP 토큰을 사용하세요.",
    fam_org_sec_member_notice:
      "이 보안 규칙은 플랜 소유자가 설정하며 귀하의 계정에 적용됩니다.",
    fam_org_sec_saved: "보안 설정이 업데이트되었습니다",
    fam_org_sec_unsaved: "저장되지 않은 변경 사항이 있습니다",
    fam_org_sec_discard: "취소",
    fam_org_sec_apply: "변경 사항 적용",
    fam_org_sec_confirm_title: "보안 설정을 적용하시겠습니까?",
    fam_org_sec_confirm_desc: "이 변경 사항은 모든 구성원에게 즉시 적용됩니다.",
    fam_org_sec_confirm_on: "켜기",
    fam_org_sec_confirm_off: "끄기",
    fam_org_sec_confirm_cancel: "취소",
    fam_org_sec_confirm_apply: "적용",
    fam_org_event_group_member_added: "그룹 구성원 추가됨",
    fam_org_event_group_member_removed: "그룹 구성원 제거됨",
    fam_org_captcha_required: "초대를 보내려면 캡차를 완료하세요.",
    fam_org_left_title: "가족 요금제에서 나갔습니다",
    fam_org_left_desc:
      "계정은 계속 활성 상태입니다. 새 초대를 받으면 언제든 다시 참여할 수 있습니다.",
    fam_org_invite_summary:
      "이 구성원에게 {{member}}가 할당됩니다. {{pool}} 가족 풀 중 {{free}}가 다른 구성원을 위해 남습니다.",
    fam_org_invite_summary_over:
      "{{member}}는 가족 풀 용량을 초과합니다. {{avail}}만 사용할 수 있으므로 더 작은 값을 선택하세요.",
    fam_org_action_failed: "문제가 발생했습니다. 다시 시도하세요.",
    fam_org_invite_exists: "이 이메일 주소로 보낸 초대가 이미 대기 중입니다.",
    plan_desc_ghost_aliases: "신원을 감추는 임의 주소로 보냅니다",
    plan_desc_advanced_aliases: "아바타, 발신자 고정, 별칭별 규칙",
    plan_desc_catch_all: "내 도메인의 모든 주소로 온 메일을 받습니다",
    plan_desc_apps: "Aster Bridge로 원하는 메일 앱을 연결합니다",
    plan_desc_vanguard: "피싱과 추적기에 대한 추가 방어",
    plan_desc_smart_folders: "규칙에 따라 스스로 채워지는 폴더",
    plan_desc_folder_lock: "비공개 폴더를 두 번째 비밀번호로 잠급니다",
    plan_desc_external_accounts: "다른 메일함을 Aster 안에서 읽습니다",
    plan_desc_alias_directory: "메일이 도착하면 새 별칭이 만들어집니다",
    plan_desc_multi_accounts: "여러 계정에 동시에 로그인한 상태를 유지합니다",
    plan_desc_instant_alias_delete: "30일을 기다리지 않고 별칭을 삭제합니다",
    plan_desc_encrypted_exports: "메일을 암호화된 보관 파일로 내려받습니다",
    plan_desc_support_dedicated: "내 계정을 아는 담당자와의 실시간 채팅",
    plan_desc_early_access: "새 기능을 누구보다 먼저 사용해 보세요",
    plan_feat_storage_50: "50GB 암호화 저장 공간",
    plan_feat_storage_500: "500GB 암호화 저장 공간",
    plan_feat_storage_5tb: "5TB 암호화 저장 공간",
    plan_feat_aliases_15: "15개 이메일 별칭",
    plan_feat_aliases_unlimited: "무제한 이메일 별칭",
    plan_feat_domains_5: "5개 맞춤 도메인",
    plan_feat_domains_30: "30개 맞춤 도메인",
    plan_feat_domains_unlimited: "무제한 맞춤 도메인",
    plan_feat_attachments_50: "50MB 첨부 파일",
    plan_feat_attachments_100: "100MB 첨부 파일",
    plan_feat_attachments_250: "250MB 첨부 파일",
    plan_feat_mail_rules_unlimited: "무제한 메일 규칙",
    plan_feat_e2ee: "종단간 암호화",
    plan_feat_zero_knowledge: "제로 액세스 아키텍처",
    plan_feat_tracker: "추적기 & 원격 이미지 차단",
    plan_feat_advanced_aliases: "고급 별칭",
    plan_feat_catch_all: "캐치올 이메일 주소",
    plan_feat_auto_forward: "자동 전달 & 부재중 회신",
    plan_feat_priority_support: "우선 지원",
    plan_feat_imap_smtp: "원하는 메일 앱 사용(Aster Bridge 이용)",
    plan_feat_folder_lock: "폴더 잠금",
    plan_feat_smart_folders: "스마트 폴더",
    plan_feat_vanguard: "Aster Vanguard",
    plan_feat_read_receipts: "읽음 확인",
    fam_org_invite_pool_title: "가족 저장공간 풀",
    fam_org_invite_alloc: "할당됨",
    fam_org_invite_this_member: "이 구성원",
    fam_org_invite_available: "사용 가능",
    fam_org_invite_over: "풀 한도 초과",
    app_lock_attempts_remaining: "{{count}}회 남음",
    app_lock_choose_mode: "잠금 유형 선택",
    app_lock_mode_numeric: "숫자 PIN",
    app_lock_mode_numeric_desc: "숫자 코드 사용",
    app_lock_mode_text: "텍스트 암호문",
    app_lock_mode_text_desc: "사용자 지정 암호문 사용",
    app_lock_set_passphrase: "암호문 설정",
    app_lock_confirm_passphrase: "암호문 확인",
    app_lock_text_placeholder: "암호문 입력",
    app_lock_passphrase_mismatch:
      "암호문이 일치하지 않습니다. 다시 시도하세요.",
    app_lock_passphrase_too_short: "암호문은 최소 4자 이상이어야 합니다",
    duress_pin: "강제 상황용 PIN",
    duress_pin_description:
      "잠금을 해제하는 대신 로컬 데이터를 지우는 숨겨진 PIN",
    duress_pin_setup: "설정",
    duress_pin_change: "강제 상황용 PIN 변경",
    duress_pin_remove: "삭제",
    duress_pin_verify_identity: "본인 확인",
    duress_pin_verify_identity_desc:
      "강제 상황용 PIN을 설정하려면 계정 비밀번호를 입력하세요.",
    duress_pin_verify_identity_totp_desc:
      "계정 비밀번호와 2단계 인증 코드를 입력하세요.",
    duress_pin_password_label: "계정 비밀번호",
    duress_pin_totp_label: "2단계 인증 코드",
    duress_pin_set: "강제 상황용 PIN 설정",
    duress_pin_confirm: "강제 상황용 PIN 확인",
    duress_pin_enabled_toast: "강제 상황용 PIN을 설정했습니다",
    duress_pin_disabled_toast: "강제 상황용 PIN을 삭제했습니다",
    duress_pin_cleared_length_change:
      "잠금 형식이 바뀌어 강제 상황용 PIN을 삭제했습니다. 다시 설정하세요.",
    duress_pin_changed_toast: "강제 상황용 PIN을 업데이트했습니다",
    duress_pin_matches_regular: "강제 상황용 PIN은 일반 PIN과 같을 수 없습니다",
    duress_pin_enter_to_remove:
      "강제 상황용 PIN을 삭제하려면 해당 PIN을 입력하세요",
    duress_pin_invalid_credentials:
      "비밀번호 또는 인증 코드가 올바르지 않습니다",
    duress_pin_how_it_works: "강제 상황용 PIN 작동 방식",
    duress_pin_how_it_works_body:
      "잠금 화면에서 이 PIN을 입력하면 Aster Mail이 이 기기에 저장된 모든 데이터를 즉시 지우고 로그아웃합니다. 계정은 삭제되지 않습니다. 암호화된 메일과 데이터는 Aster 서버에 남아 있으며, 다시 로그인하면 복원할 수 있습니다.",
    duress_pin_confirm_setup: "강제 상황용 PIN 설정",
    inbox_categories: "받은편지함 카테고리",
    inbox_categories_short: "받은편지함을 탭으로 분류",
    inbox_categories_description:
      "받은편지함을 할인, 소셜, 알림 등의 탭으로 분류합니다. 분류는 기기에서 비공개로 이루어지며 카테고리는 서버로 전송되지 않습니다.",
    categories_title: "카테고리",
    categories_description:
      "받은편지함에 표시할 카테고리 탭을 선택하고 나만의 카테고리를 만드세요. 모든 분류는 기기에서 로컬로 이루어집니다.",
    category_forums: "토론",
    category_finance: "금융",
    category_travel: "여행",
    category_shopping: "쇼핑",
    category_info_primary:
      "다른 카테고리에 해당하지 않는 모든 메일입니다. 항상 켜져 있습니다.",
    category_info_promotions: "마케팅 메일, 프로모션, 할인 정보입니다.",
    category_info_social: "소셜 네트워크와 커뮤니티에서 온 알림입니다.",
    category_info_updates: "영수증, 확인 메일, 서비스 알림입니다.",
    category_info_forums: "메일링 리스트, 포럼, 토론 그룹에서 온 메시지입니다.",
    category_info_finance: "은행 및 금융 서비스의 명세서, 청구서, 알림입니다.",
    category_info_travel:
      "항공사, 호텔, 차량 공유 서비스의 예약, 일정, 확인 메일입니다.",
    category_info_shopping: "주문 확인, 배송 업데이트, 배달 알림입니다.",
    category_info_custom:
      "이 카테고리의 사용자 지정 규칙과 일치하는 메일입니다.",
    muted_categories: "음소거된 카테고리",
    muted_categories_description:
      "카테고리를 켜면 해당 알림이 음소거됩니다. 음소거된 카테고리도 메일을 계속 받고 받은 편지함에 표시됩니다.",
    muted_categories_empty:
      "음소거할 카테고리를 선택하려면 받은 편지함 카테고리를 켜세요.",
    learn_from_moves: "이동한 메일에서 학습",
    learn_from_moves_description:
      "메일을 카테고리로 이동할 때 해당 발신자의 이후 메일도 그 카테고리로 보낼지 선택할 수 있습니다. 선택 내용은 암호화된 상태로 유지되며 Aster와 공유되지 않습니다.",
    forget_learned_senders: "학습한 발신자 지우기({{count}})",
    forget_learned_senders_one: "학습한 발신자 지우기({{count}})",
    forget_learned_senders_title: "학습한 발신자를 지우시겠습니까?",
    forget_learned_senders_description:
      "이 발신자의 메일은 다시 자동으로 분류됩니다. 직접 이동한 메일은 그대로 유지됩니다.",
    forget_learned_senders_confirm: "지우기",
    custom_categories_title: "사용자 지정 카테고리",
    custom_categories_tutorial:
      "나만의 카테고리를 만드세요. 발신자 도메인이나 제목 키워드로 메일을 분류합니다.",
    custom_category_locked_badge: "잠김",
    add_category: "카테고리 추가",
    no_custom_categories: "아직 사용자 지정 카테고리가 없습니다.",
    category_name_required: "이 카테고리의 이름을 입력하세요.",
    category_rule_required:
      "일치시킬 도메인이나 키워드를 하나 이상 추가하세요.",
    template_name_required: "이 템플릿의 이름을 입력하세요.",
    template_content_required: "이 템플릿의 내용을 입력하세요.",
    category_domains_invalid:
      "유효하지 않은 도메인: {{list}}. example.com과 같은 실제 도메인을 사용하세요.",
    category_keywords_invalid:
      "유효하지 않은 키워드: {{list}}. 일반 단어만 사용하세요.",
    category_expand: "확장",
    category_collapse: "축소",
    delete_category_title: "카테고리를 삭제하시겠습니까?",
    delete_category_description:
      "“{{name}}”이(가) 영구적으로 삭제됩니다. 이 작업은 되돌릴 수 없습니다.",
    custom_categories_locked: "직접 만든 카테고리로 메일을 분류합니다.",
    custom_categories_limit_reached:
      "요금제의 사용자 지정 카테고리 한도에 도달했습니다. 더 추가하려면 업그레이드하세요.",
    edit_custom_category: "카테고리 편집",
    new_custom_category: "새 카테고리",
    category_name: "이름",
    category_name_placeholder: "예: 뉴스레터",
    category_icon: "아이콘",
    category_color: "색상",
    category_color_accent: "강조색",
    category_color_blue: "파랑",
    category_color_green: "초록",
    category_color_amber: "호박색",
    category_color_violet: "보라",
    category_color_teal: "청록",
    category_color_cyan: "시안",
    category_color_rose: "로즈",
    category_color_pink: "분홍",
    category_color_slate: "슬레이트",
    category_match_domains: "발신자 도메인 일치",
    category_match_domains_placeholder: "example.com, news.example.org",
    category_match_domains_help:
      "발신자 도메인을 쉼표로 구분하여 입력하세요. 이 도메인에서 온 메일은 이 카테고리로 분류됩니다.",
    category_match_keywords: "제목 키워드 일치",
    category_match_keywords_placeholder: "뉴스레터, 다이제스트",
    category_match_keywords_help:
      "단어를 쉼표로 구분하세요. 제목에 하나라도 포함되면 해당 메일은 이 카테고리로 분류됩니다.",
    category_tutorial_text:
      "팁: 사용자 지정 카테고리는 발신자 도메인 또는 제목에 키워드가 포함되어 있으면 일치합니다. 사용자 지정 카테고리는 기본 카테고리보다 먼저 확인되므로 항상 우선순위를 가집니다.",
    html_content_section_title: "HTML 콘텐츠",
    html_rendering_mode_label: "HTML 렌더링 차단",
    html_rendering_mode_description:
      "추적, 레이아웃 위조, 시각적 피싱을 방지하기 위해 수신 이메일을 일반 텍스트로 표시합니다",
    prefer_plain_text_label: "일반 텍스트 우선",
    prefer_plain_text_description:
      "보낸 사람이 일반 텍스트 버전을 포함한 경우 HTML 버전 대신 해당 버전을 엽니다. 일반 텍스트 버전이 없는 이메일은 평소대로 표시됩니다.",
    plain_text_compose_label: "일반 텍스트로 작성",
    plain_text_compose_description:
      "새 메시지, 답장, 전달이 일반 텍스트로 시작합니다. 메시지마다 도구 모음에서 전환할 수 있습니다.",
    family_plan_title: "가족 요금제",
    family_plan_subtitle: "가족 그룹 구성원과 저장 공간을 관리하세요",
    family_members: "구성원",
    family_storage_pool: "저장 공간 풀",
    family_storage_allocated: "{{total}} 중 {{used}} 할당됨",
    family_invite_member: "구성원 초대",
    family_invite_link: "초대 링크 복사",
    family_invite_by_email: "이메일로 초대",
    family_invite_email_placeholder: "member@example.com",
    family_invite_storage: "이 구성원의 저장 공간",
    family_invite_send: "초대 보내기",
    family_invite_copy_link: "링크 복사",
    family_invite_sent: "초대를 보냈습니다",
    family_invite_link_copied: "초대 링크가 복사되었습니다",
    family_invite_expires: "{{date}}에 만료",
    family_invite_pending: "대기 중",
    family_invite_revoke: "취소",
    family_invitations_heading: "가족 요금제 초대",
    family_invitation_message: "{{ name }} 님이 {{ plan }} 요금제에 초대했습니다",
    family_invitation_accept: "수락",
    family_invitation_decline: "거절",
    family_invitation_join: "요금제 참여",
    family_invitation_joined: "{{ plan }} 요금제에 참여했습니다",
    family_invitation_declined: "초대를 거절했습니다",
    family_invitation_changed: "초대 내용이 변경되었습니다. 확인한 후 다시 시도하세요.",
    family_invitation_retry: "Aster에 연결할 수 없습니다. 연결을 확인한 후 다시 시도하세요.",
    family_invitation_gone:
      "이 초대는 만료되었거나 취소되었거나 이미 사용되었습니다. 요금제 소유자에게 새 초대를 요청하세요.",
    family_invitation_full:
      "이 요금제에는 남은 자리가 없습니다. {{ name }} 님에게 자리를 마련해 달라고 요청한 후 다시 시도하세요.",
    family_invitation_unavailable:
      "지금은 이 요금제에 참여할 수 없습니다. 자세한 내용은 {{ name }} 님에게 문의하세요.",
    family_invitation_other_family:
      "이미 {{ name }} 님의 가족 요금제에 속해 있습니다. 이 초대를 수락하려면 먼저 해당 요금제에서 나가세요.",
    family_invitation_own_family:
      "이미 본인 소유의 가족 요금제가 있습니다. 이 초대를 수락하려면 먼저 요금제를 이전하거나 취소하세요.",
    family_invitation_not_eligible:
      "공유 사서함은 가족 요금제에 참여할 수 없습니다. 이 초대를 수락하려면 개인 계정을 사용하세요.",
    family_invitation_other_account_title: "다른 계정에 보낸 초대입니다",
    family_invitation_other_account:
      "{{ email }} 계정으로 로그인되어 있습니다. 참여하려면 초대받은 계정으로 전환하세요.",
    family_invitation_switch: "{{ email }} 계정으로 전환",
    family_invitation_use_another: "다른 계정 사용",
    family_invitation_already_member: "이미 이 가족 요금제에 속해 있습니다",
    family_invitation_signed_out: "참여하려면 로그인하거나 계정을 만드세요. 로그인하면 바로 요금제에 추가됩니다.",
    family_invitation_confirm_title: "{{ plan }} 요금제에 참여할까요?",
    family_invitation_ends_card:
      "참여하면 현재 {{ plan }} 요금제가 바로 종료되고 더 이상 청구되지 않습니다. 남은 기간은 환불되지 않습니다.",
    family_invitation_ends_app_store:
      "참여하면 현재 {{ plan }} 요금제가 바로 종료됩니다. App Store 구독은 취소되지 않으므로 이후 청구를 막으려면 App Store에서 취소하세요.",
    family_invitation_ends_google_play:
      "참여하면 현재 {{ plan }} 요금제가 바로 종료됩니다. Google Play 구독은 취소되지 않으므로 이후 청구를 막으려면 Google Play에서 취소하세요.",
    family_invitation_ends_prepaid:
      "참여하면 현재 {{ plan }} 요금제가 바로 종료됩니다. 남은 선불 기간은 사라지며 환불되지 않습니다.",
    family_invitation_ends_lifetime:
      "참여하면 평생 {{ plan }} 요금제가 바로 종료되며 환불되지 않습니다.",
    family_invitation_shares_address:
      "{{ name }} 님에게 기본 주소 {{ email }}이 표시됩니다.",
    family_invitation_open_link:
      "이 링크는 한 번만 사용할 수 있습니다. 참여하면 {{ email }} 계정에 사용됩니다.",
    family_invitation_two_factor: "이 가족은 2단계 인증이 필요합니다. 꺼져 있다면 참여한 후에 켜세요.",
    family_invitation_info_title: "참여하면 달라지는 점",
    family_invitation_info_features:
      "본인 계정에서 요금제 기능을 사용할 수 있으며, 비용은 요금제 소유자가 지불합니다.",
    family_invitation_info_visible:
      "요금제 소유자는 기본 주소, 참여한 날짜, 저장 공간 사용량, 2단계 인증이 켜져 있는지를 볼 수 있습니다. 다른 구성원은 2단계 인증을 제외한 같은 정보를 볼 수 있습니다.",
    family_invitation_info_private:
      "요금제 소유자는 메일을 읽거나 비밀번호를 볼 수 없습니다.",
    family_invitation_info_rules:
      "요금제 소유자는 보안 규칙과 스팸 및 휴지통 보관 기간을 설정할 수 있습니다.",
    family_invitation_info_paid_plan:
      "이미 유료 요금제를 사용 중이라면 참여하는 즉시 종료되며 남은 기간은 환불되지 않습니다. App Store 또는 Google Play에서 구독했다면 참여해도 구독이 취소되지 않으므로 해당 스토어에서도 취소하세요.",
    family_invitation_storage: "전용 저장 공간 {{ size }} 포함",
    family_invitation_storage_shared: "공유 저장 공간 포함",
    family_invite_self: "본인은 초대할 수 없습니다. 다른 사람의 주소를 입력하세요.",
    family_invite_member_exists: "이 사람은 이미 가족 요금제에 속해 있습니다.",
    family_join_benefits_heading: "받을 수 있는 혜택",
    family_join_benefit_private_inbox: "나만의 비공개 암호화 받은편지함",
    family_join_benefit_separate: "다른 가족 구성원과 분리됨",
    family_join_benefit_e2e: "종단 간 암호화 이메일",
    family_join_benefit_no_tracking: "광고 없음, 추적 없음",
    family_join_signed_in_as: "{{ email }}(으)로 로그인됨",
    family_member_owner: "소유자",
    family_member_member: "구성원",
    family_member_grace: "유예 기간",
    family_member_storage: "{{limit}} 중 {{used}} 사용됨",
    family_remove_member: "구성원 제거",
    family_remove_confirm_title: "{{name}} 님을 삭제하시겠어요?",
    family_remove_confirm_body:
      "{{name}} 님은 요금제가 무료로 전환되기 전까지 30일간 이용할 수 있습니다. 메일과 데이터는 그대로 유지됩니다.",
    family_remove_confirm_action: "구성원 제거",
    family_transfer_admin: "관리자 이전",
    family_transfer_confirm_title: "{{name}} 님에게 관리자를 이전하시겠어요?",
    family_transfer_confirm_body:
      "{{name}} 님이 그룹 소유자가 되어 결제를 관리하게 됩니다. 회원님은 일반 구성원이 됩니다.",
    family_transfer_confirm_action: "관리자 이전",
    family_leave: "가족 요금제 나가기",
    family_leave_confirm_title: "가족 요금제를 나가시겠어요?",
    family_leave_confirm_body:
      "요금제가 무료로 전환되기 전까지 30일간 이용할 수 있습니다. 메일과 데이터는 그대로 유지됩니다.",
    family_leave_confirm_action: "나가기",
    family_join_title: "Aster Mail에서 가족 요금제 참여",
    family_join_create_account: "계정 만들고 참여하기",
    family_join_login: "로그인하고 참여하기",
    invite_title_named: "{{ name }} 님이 Aster Mail에 초대했습니다",
    invite_title_generic: "Aster Mail에 초대되었습니다",
    invite_subtitle:
      "Aster Mail은 제로 액세스, 종단 간 암호화 이메일입니다. 메일은 당신만 가진 키로 암호화되어 저장됩니다.",
    invite_discount_line:
      "지금 가입하면 첫 플랜을 {{ percent }}% 할인받을 수 있습니다.",
    invite_benefits_heading: "제공되는 혜택",
    invite_benefit_zero_access: "제로 액세스, 종단 간 암호화 이메일",
    invite_benefit_no_ads: "광고 없음, 추적 없음",
    invite_benefit_open_source: "누구나 코드를 확인할 수 있는 오픈소스",
    invite_cta_create_account: "{{ percent }}% 할인 받기",
    invite_cta_sign_in: "이미 계정이 있으신가요? 로그인",
    invite_not_found_title: "이 초대 링크를 사용할 수 없습니다",
    invite_not_found_body:
      "링크가 만료되었거나 잘못되었을 수 있습니다. 그래도 무료로 Aster Mail 계정을 만들 수 있습니다.",
    invite_not_found_cta_register: "계정 만들기",
    invite_not_found_cta_sign_in: "로그인",
    family_join_invalid_title: "이 초대를 사용할 수 없습니다",
    family_join_terms_prefix: "참여하면 다음에 동의하는 것입니다",
    family_join_terms_link: "서비스 약관",
    family_join_terms_and: "및",
    family_join_privacy_link: "개인정보 처리방침",
    family_plan_grace: "이 요금제는 유예 기간이며 {{date}}에 종료됩니다.",
    family_storage_edit: "저장 공간 편집",
    family_storage_save: "저장",
    family_seats_used: "{{max}}석 중 {{used}}석 사용됨",
    plan_type_individual: "개인",
    plan_type_family: "가족",
    family_duo_tagline: "2명 - 커플 및 파트너",
    family_plan_tagline: "최대 6명",
    family_shared_aliases: "공유 가족 별칭",
    family_feat_members_2: "구성원 2명, 개별 계정",
    family_feat_members_6: "최대 6명, 개별 계정",
    family_feat_everything_nova: "모든 구성원에게 Nova의 모든 기능",
    family_feat_everything_supernova: "모든 구성원에게 Supernova의 모든 기능",
    family_feat_pool_1tb: "1TB 공유 용량, 구성원별 비공개 할당",
    family_feat_pool_3tb: "3TB 공유 용량, 구성원별 비공개 할당",
    family_feat_invite: "링크 또는 이메일로 초대",
    family_feat_domain_sharing: "구성원 간 도메인 공유",
    family_feat_security_policies: "보안 정책(2FA 적용)",
    family_feat_admin_transfer: "관리자 역할 이전",
    family_feat_org_groups: "조직 그룹 및 메일링 리스트",
    family_feat_activity_log: "활동 로그 및 감사 추적",
    family_feat_org_filters: "조직 전체 메일 필터",
    family_feat_retention: "데이터 보존 정책",
    family_feat_storage_controls: "구성원별 저장 공간 관리",
    family_admin_controls: "구성원별 관리자 저장 공간 제어",
    family_tab_overview: "개요",
    family_tab_members: "구성원",
    family_tab_groups: "그룹",
    family_tab_activity: "활동",
    family_tab_filters: "필터",
    family_tab_domains: "도메인",
    family_tab_security: "보안",
    family_tab_retention: "보존",
    family_groups_empty: "아직 그룹이 없습니다.",
    family_groups_create: "만들기",
    family_groups_name_placeholder: "그룹 이름",
    family_groups_email_prefix_placeholder: "이메일 접두사 (선택 사항)",
    family_groups_no_members: "아직 구성원이 없습니다.",
    family_groups_add_member: "구성원 추가",
    family_groups_created: "그룹이 생성되었습니다",
    family_groups_deleted: "그룹이 삭제되었습니다",
    family_groups_member_added: "구성원이 추가되었습니다",
    family_groups_member_removed: "구성원이 삭제되었습니다",
    family_groups_load_failed: "그룹을 불러오지 못했습니다. 다시 시도하세요.",
    family_groups_create_failed: "그룹을 만들지 못했습니다. 다시 시도하세요.",
    family_groups_delete_failed: "그룹을 삭제하지 못했습니다. 다시 시도하세요.",
    family_activity_events: "이벤트 {{count}}개",
    family_activity_events_plural: "이벤트 {{count}}건",
    family_activity_all_events: "모든 이벤트",
    family_activity_empty: "아직 활동이 없습니다.",
    family_activity_load_more: "더 보기",
    family_activity_load_failed: "활동을 불러오지 못했습니다. 다시 시도하세요.",
    family_filters_subtitle:
      "필터는 모든 가족 구성원의 받은편지함에 적용됩니다.",
    family_filters_new: "새 필터",
    family_filters_name_placeholder: "필터 이름",
    family_filters_value_placeholder: "값 (도메인, 이메일, 키워드)",
    family_filters_field_from: "보낸 사람 (from)",
    family_filters_field_to: "받는 사람 (to)",
    family_filters_field_domain: "도메인",
    family_filters_field_subject: "제목",
    family_filters_action_trash: "휴지통으로 이동",
    family_filters_action_block: "차단",
    family_filters_action_archive: "보관",
    family_filters_action_mark_read: "읽음으로 표시",
    family_filters_create: "필터 만들기",
    family_filters_empty: "아직 조직 필터가 없습니다.",
    family_filters_created: "필터가 생성되었습니다",
    family_filters_deleted: "필터가 삭제되었습니다",
    family_filters_load_failed: "필터를 불러오지 못했습니다. 다시 시도하세요.",
    family_filters_create_failed: "필터를 만들지 못했습니다. 다시 시도하세요.",
    family_domains_subtitle:
      "사용자 지정 도메인을 공유하여 가족 구성원이 해당 도메인에서 별칭을 만들 수 있도록 하세요.",
    family_domains_empty:
      "사용자 지정 도메인을 찾을 수 없습니다. 구성원은 별칭 및 도메인 설정에서 도메인을 추가할 수 있습니다.",
    family_domains_share: "공유",
    family_domains_shared: "도메인이 공유되었습니다",
    family_domains_share_failed:
      "도메인을 공유하지 못했습니다. 다시 시도하세요.",
    family_domains_load_failed:
      "도메인을 불러오지 못했습니다. 다시 시도하세요.",
    family_domains_select_member: "구성원 선택...",
    family_security_require_2fa: "2단계 인증 필수",
    family_security_require_2fa_hint:
      "모든 구성원은 계정에 접근하려면 2FA를 사용 설정해야 합니다",
    family_security_allow_imap: "IMAP/SMTP 접근 허용",
    family_security_allow_imap_hint:
      "구성원이 Aster Bridge를 통해 타사 이메일 클라이언트를 연결할 수 있습니다",
    family_security_block_forwarding: "외부 전달 차단",
    family_security_block_forwarding_hint:
      "구성원이 메일을 가족 외부로 자동 전달하지 못하도록 합니다",
    family_security_grace_label: "신규 구성원 유예 기간",
    family_security_grace_hint: "참여 후 2FA가 적용되기까지의 일수",
    family_security_max_sessions: "구성원당 최대 활성 세션",
    family_security_max_sessions_hint:
      "동시 기기 로그인을 제한합니다. 제한 없음으로 두려면 비워 두세요.",
    family_security_session_timeout: "다음 시간 후 자동 로그아웃",
    family_security_session_timeout_hint:
      "구성원을 N시간 동안 활동이 없으면 로그아웃합니다.",
    family_security_save: "보안 정책 저장",
    family_security_saved: "보안 정책이 저장되었습니다",
    family_security_save_failed:
      "보안 정책을 저장하지 못했습니다. 다시 시도하세요.",
    family_security_load_failed:
      "보안 설정을 불러오지 못했습니다. 다시 시도하세요.",
    family_security_compliance: "구성원 준수 현황",
    family_security_warning_2fa:
      "구성원 {{count}}명이 2단계 인증을 사용하지 않습니다",
    family_security_warning_2fa_plural:
      "구성원 {{count}}명이 2FA를 사용 설정하지 않았습니다",
    family_retention_subtitle:
      "지정한 일수가 지나면 오래된 메시지를 자동 삭제합니다. 영구 보관하려면 비워 두세요.",
    family_retention_trash: "휴지통",
    family_retention_trash_hint: "휴지통의 메일 자동 삭제",
    family_retention_spam: "스팸",
    family_retention_spam_hint: "스팸 자동 삭제 (기본 30일)",
    family_retention_sent: "보낸편지함",
    family_retention_sent_hint: "보낸 메일 자동 삭제",
    family_retention_all_mail: "전체 메일",
    family_retention_all_mail_hint: "모든 메시지에 대한 강제 제한",
    family_retention_enforce: "모든 구성원에게 적용",
    family_retention_enforce_hint: "이 정책을 이 가족의 모든 계정에 적용합니다",
    family_retention_save: "보존 정책 저장",
    family_retention_saved: "보존 정책이 저장되었습니다",
    family_retention_save_failed:
      "보존 정책을 저장하지 못했습니다. 다시 시도하세요.",
    family_retention_load_failed:
      "보존 설정을 불러오지 못했습니다. 다시 시도하세요.",
    family_per_member: "구성원당",
    family_seat_upgrade_msg:
      "{{count}}석을 모두 사용했습니다. 최대 6명까지 가능한 가족 요금제로 업그레이드하세요.",
    family_billing_section: "결제",
    family_billing_empty: "아직 결제 내역이 없습니다.",
    family_billing_view_all: "모든 결제 보기",
    family_setting_up: "가족 요금제를 설정하는 중...",
    family_storage_updated: "저장 공간이 업데이트되었습니다",
    family_plan_billing_notice:
      "{{plan_name}} 요금제를 사용 중입니다. 가족 탭에서 구성원, 저장 공간, 설정을 관리하세요.",
    go_to_family_settings: "가족 설정으로 이동",
    category_advanced_aliases: "고급 별칭",
    feature_extra_alias_domains: "추가 별칭 도메인",
    feature_alias_sender_pinning: "발신자 고정",
    feature_per_alias_rules: "별칭별 규칙 (차단 및 필터)",
    feature_alias_stats_restore: "별칭 통계 및 복원",
    feature_soft_delete_restore: "소프트 삭제 및 복원",
    feature_alias_directory: "디렉터리 자동 생성",
    feature_instant_alias_delete: "별칭 즉시 삭제",
    feature_reverse_alias: "별칭으로 답장",
    first_addon_discount_applied:
      "첫 {{months}}개월을 {{percent}}% 할인받습니다",
    first_addon_discount_applied_singular: "첫 달을 {{percent}}% 할인받습니다",
    credits_will_be_applied: "결제 시 {{amount}}의 크레딧이 적용됩니다",
    minimize_sidebar: "사이드바 최소화",
    minimize_sidebar_description:
      "공간을 절약하기 위해 사이드바를 아이콘으로 축소합니다",
    create_alias_display_name_label: "표시 이름 (선택 사항)",
    create_alias_display_name_placeholder: "발신자 이름으로 표시됨",
    create_alias_note_label: "메모 (선택 사항)",
    create_alias_note_placeholder: "회원님만 볼 수 있습니다",
    alias_availability_on_save: "사용 가능 여부는 저장할 때 확인됩니다.",
    alias_decrypt_failed_title: "이 별칭을 복호화할 수 없습니다",
    alias_decrypt_failed_hint:
      "이 기기에서는 세부 정보를 사용할 수 없습니다. 문제를 해결하려면 다시 로그인하거나 키를 복원하세요.",
    alias_orphaned_title: "이 별칭은 계속 메일을 받습니다",
    alias_orphaned_hint:
      "라벨이 이전 비밀번호로 암호화되어 있어 이 기기에서는 읽을 수 없습니다. 주소를 기억한다면 라벨을 복원할 수 있습니다. 이 주소로 보낸 메일은 계속 도착하며, 도착한 메시지의 헤더에서 전체 주소를 확인할 수 있습니다.",
    alias_restore_action: "이 별칭 복원",
    alias_restore_prompt:
      "주소를 입력하세요. Aster가 이 별칭과 대조한 다음 라벨을 복원합니다.",
    alias_restore_placeholder: "주소",
    alias_restore_confirm: "복원",
    alias_restore_mismatch:
      "이 주소는 별칭과 일치하지 않습니다. 도착한 메시지의 헤더를 확인하세요.",
    alias_restore_failed: "별칭을 복원하지 못했습니다. 다시 시도하세요.",
    recently_deleted_load_failed:
      "최근 삭제한 별칭을 불러오지 못했습니다. 다시 시도하세요.",
    ghost_aliases_info:
      "고스트 별칭은 임시 주소이며 자동으로 만료되므로 따로 정리할 필요가 없습니다. 일회성 가입이나 영구 주소를 원하지 않는 곳에 사용하세요.",
    recently_deleted_aliases_title: "최근에 삭제됨",
    recently_deleted_aliases_description:
      "삭제한 별칭을 복원하세요. 삭제된 별칭은 제한된 기간 동안 보관됩니다.",
    recently_deleted_aliases_empty: "최근에 삭제된 별칭이 없습니다",
    alias_deleted_at: "{{ date }}에 삭제됨",
    restore_alias_action: "복원",
    alias_restored: "별칭이 복원되었습니다",
    failed_restore_alias: "이 별칭을 복원하지 못했습니다. 다시 시도하세요.",
    recently_deleted_empty_trash: "휴지통 비우기",
    delete_alias_permanently_action: "영구 삭제",
    purge_alias_confirm_title: "별칭을 영구적으로 삭제하시겠습니까?",
    purge_alias_confirm_message:
      "{{ address }}을(를) 영구적으로 삭제하시겠습니까? 이 작업은 취소할 수 없습니다. 주소는 계정에 예약된 상태로 유지되므로 다른 사람이 절대 사용할 수 없습니다.",
    alias_purged: "별칭이 영구적으로 삭제되었습니다",
    failed_purge_alias: "이 별칭을 삭제하지 못했습니다. 다시 시도하세요.",
    empty_trash_confirm_title: "최근 삭제된 항목을 비우시겠습니까?",
    empty_trash_confirm_message:
      "최근 삭제됨에 있는 {{ count }}개의 별칭을 모두 영구적으로 삭제하시겠습니까? 이 작업은 취소할 수 없습니다. 주소는 계정에 예약된 상태로 유지되므로 다른 사람이 사용할 수 없습니다.",
    trash_emptied: "최근 삭제된 항목을 비웠습니다",
    failed_empty_trash: "최근 삭제됨을 비우지 못했습니다. 다시 시도하세요.",
    recently_deleted_directories_title: "최근 삭제됨",
    recently_deleted_directories_description:
      "삭제한 디렉터리를 복원하세요. 삭제된 디렉터리는 복원될 때까지 새 메일을 받지 않습니다.",
    directory_restored: "디렉터리가 복원되었습니다",
    failed_restore_directory:
      "이 디렉터리를 복원하지 못했습니다. 다시 시도하세요.",
    purge_directory_confirm_title: "디렉터리를 영구 삭제할까요?",
    purge_directory_confirm_message:
      "{{ key }}@{{ domain }}을(를) 영구 삭제할까요? 이 작업은 되돌릴 수 없습니다. 디렉터리는 계정에 예약된 상태로 유지되어 다른 사람이 가져갈 수 없습니다.",
    directory_purged: "디렉터리가 영구 삭제되었습니다",
    failed_purge_directory:
      "이 디렉터리를 삭제하지 못했습니다. 다시 시도하세요.",
    empty_directory_trash_confirm_message:
      "최근 삭제됨의 디렉터리 {{ count }}개를 모두 영구 삭제할까요? 이 작업은 되돌릴 수 없습니다. 디렉터리는 계정에 예약된 상태로 유지되어 다른 사람이 가져갈 수 없습니다.",
    alias_stats_title: "통계",
    alias_stats_received: "{{ count }}건 수신",
    alias_stats_forwarded: "{{ count }}건 전달",
    alias_stats_blocked: "{{ count }}건 차단",
    alias_stats_replied: "{{ count }}건 답장",
    alias_stats_created: "생성일 {{ date }}",
    alias_generate_random: "무작위 별칭 생성",
    alias_pin: "별칭 고정",
    alias_unpin: "별칭 고정 해제",
    alias_pinned_toast: "별칭이 고정되었습니다",
    alias_unpinned_toast: "별칭 고정이 해제되었습니다",
    alias_advanced: "고급",
    alias_advanced_hide: "고급 숨기기",
    alias_advanced_show: "고급 설정",
    alias_details_title: "세부정보",
    alias_display_name_label: "표시 이름",
    alias_note_label: "메모",
    alias_details_description:
      "이 별칭에 이름을 붙이고 어디에 쓰는지 메모하세요.",
    alias_display_name_desc:
      "이 별칭으로 메일을 보낼 때 보내는 사람 이름으로 표시됩니다.",
    alias_note_desc: "이 별칭의 용도를 적어 두는 비공개 메모입니다.",
    alias_websites_desc: "이 별칭으로 가입한 사이트입니다.",
    alias_watch_label: "예상치 못한 발신자 알림",
    alias_watch_desc:
      "발신자가 위 웹사이트와 일치하지 않으면 메모를 표시합니다. 몇몇 사이트에서만 사용하는 별칭에 적합합니다.",
    alias_stats_description: "이 별칭이 처리한 메일 양입니다.",
    alias_usage_used_of: "별칭 {{ max }}개 중 {{ used }}개 사용",
    alias_usage_unlock: "무제한으로 전환",
    alias_usage_nudge:
      "유료 플랜에는 무제한 별칭, 사용자 지정 도메인, 별칭 규칙, 발신자 고정이 포함됩니다.",
    alias_sender_pin_mode_label: "모드",
    alias_feature_locked_stats:
      "이 별칭의 활동을 보려면 플랜을 업그레이드하세요.",
    alias_feature_locked_delivery_log:
      "차단된 메일을 보려면 플랜을 업그레이드하세요.",
    alias_paid_badge: "유료",
    alias_field_display_name_label: "표시 이름",
    alias_field_note_label: "메모",
    alias_field_websites_label: "웹사이트",
    alias_sender_pinning_title: "발신자 고정",
    alias_sender_pinning_info:
      "이 별칭으로 메일을 보낼 수 있는 사람을 선택하세요. 사용 안 함을 선택하면 누구나 연락할 수 있습니다. 첫 발신자로 잠금은 이 별칭에 처음 메일을 보낸 사람의 메일만 받으므로 일회성 가입에 적합합니다. 허용 목록은 추가한 사람의 메일만 받습니다.",
    alias_sender_pinning_description:
      "이 별칭에 도달할 수 있는 발신자를 제어합니다.",
    alias_sender_pin_mode_off: "사용 안 함",
    alias_sender_pin_mode_off_hint: "누구에게서나 메일을 수신합니다.",
    alias_sender_pin_mode_lock_first: "첫 발신자로 잠금",
    alias_sender_pin_mode_lock_first_hint:
      "첫 발신자가 이 별칭에 메일을 보낸 후에는 해당 발신자의 메일만 수신됩니다.",
    alias_sender_pin_mode_allowlist: "허용 목록",
    alias_sender_pin_mode_allowlist_hint: "아래에 추가한 발신자만 수신됩니다.",
    alias_sender_add: "발신자 추가",
    alias_sender_add_from_contacts: "연락처에서 추가",
    alias_sender_pick_title: "연락처에서 발신자 추가",
    alias_sender_pick_description:
      "이 주소로 보낼 수 있는 사람을 선택하세요. 선택한 연락처는 허용 목록에 추가되며 언제든지 삭제할 수 있습니다.",
    alias_sender_pick_select_all: "모두 선택",
    alias_sender_pick_selected: "{{count}}개 선택됨",
    alias_sender_pick_already_added: "이미 추가됨",
    alias_sender_pick_blocked: "차단됨",
    alias_sender_pick_no_contacts_title: "이메일 주소가 있는 연락처가 없습니다",
    alias_sender_pick_no_contacts_description:
      "이메일 주소와 함께 저장한 연락처가 여기에 표시됩니다.",
    alias_sender_pick_all_added: "모든 연락처가 이미 이 목록에 있습니다.",
    alias_sender_pick_limit:
      "한 번에 최대 {{count}}명의 발신자를 추가할 수 있습니다.",
    alias_sender_pick_submit: "발신자 추가",
    alias_sender_pick_submit_count: "발신자 {{count}}명 추가",
    alias_sender_pick_added: "발신자 {{count}}명을 추가했습니다",
    alias_sender_pick_partial:
      "발신자 {{total}}명 중 {{added}}명을 추가했습니다. 나머지는 선택된 상태로 남아 있으니 다시 시도하세요.",
    alias_sender_pick_address_count: "주소 {{count}}개",
    alias_sender_email_placeholder: "sender@example.com",
    alias_sender_list_empty: "아직 고정된 발신자가 없습니다.",
    alias_sender_unknown: "고정된 발신자",
    alias_sender_added: "발신자가 추가되었습니다",
    alias_sender_removed: "발신자가 삭제되었습니다",
    alias_sender_add_failed:
      "이 발신자를 추가하지 못했습니다. 다시 시도하세요.",
    alias_sender_invalid: "유효한 이메일 주소를 입력하세요.",
    alias_pin_mode_updated: "발신자 고정이 업데이트되었습니다",
    alias_toggle_failed: "별칭을 업데이트하지 못했습니다. 다시 시도하세요.",
    alias_enabled_toast: "별칭이 활성화되었습니다",
    alias_disabled_toast: "별칭이 비활성화되었습니다",
    alias_delete_failed: "별칭을 삭제하지 못했습니다. 다시 시도하세요.",
    domain_address_delete_failed:
      "주소를 삭제하지 못했습니다. 다시 시도하세요.",
    domain_delete_failed: "도메인을 삭제하지 못했습니다. 다시 시도하세요.",
    aliases_load_failed: "별칭을 불러오지 못했습니다. 다시 시도하세요.",
    alias_rules_title: "규칙",
    alias_rules_info:
      "규칙은 메일이 받은편지함에 도착하기 전에 처리합니다. 발신자나 제목에 따라 메시지를 차단하거나, 휴지통으로 옮기거나, 라벨을 적용할 수 있습니다.",
    alias_rules_description:
      "조건에 일치하는 수신 메일에 대해 작업을 실행합니다.",
    alias_rules_empty: "아직 규칙이 없습니다.",
    alias_rule_add: "규칙 추가",
    alias_rule_save: "규칙 저장",
    alias_rule_added: "규칙이 추가되었습니다",
    alias_rule_removed: "규칙이 삭제되었습니다",
    alias_rule_updated: "규칙이 업데이트되었습니다",
    alias_rule_save_failed: "이 규칙을 저장하지 못했습니다. 다시 시도하세요.",
    alias_rule_when: "조건",
    alias_rule_then: "작업",
    alias_rule_add_condition: "조건 추가",
    alias_rule_field_all: "모든 필드",
    alias_rule_field_from: "보낸 사람",
    alias_rule_field_to: "받는 사람",
    alias_rule_field_subject: "제목",
    alias_rule_op_contains: "포함",
    alias_rule_op_equals: "일치",
    alias_rule_op_starts_with: "다음으로 시작",
    alias_rule_op_ends_with: "다음으로 끝남",
    alias_rule_op_matches_regex: "정규식 일치",
    alias_rule_value_placeholder: "값",
    alias_rule_action_block: "차단",
    alias_rule_action_to_trash: "휴지통으로 이동",
    alias_rule_action_label: "라벨 적용",
    alias_rule_action_banner: "배너 표시",
    alias_rule_action_subject_mask: "제목 가리기",
    alias_rule_action_auto_reply: "자동 답장",
    alias_rule_action_label_placeholder: "라벨",
    alias_rule_action_banner_placeholder: "배너 텍스트",
    alias_rule_action_subject_mask_placeholder: "대체 제목",
    alias_rule_action_auto_reply_placeholder: "자동 답장 메시지",
    alias_rule_needs_action: "작업을 하나 이상 선택하세요.",
    alias_contacts_title: "역방향 연락처",
    alias_contacts_info:
      "이 별칭에서 누군가에게 이메일을 보내려면 여기에 추가하세요. 상대방에게는 회원님의 별칭이 발신자로 표시되어 실제 주소가 비공개로 유지됩니다. 나머지에 영향을 주지 않고 개별 연락처를 차단할 수 있습니다.",
    alias_contacts_description:
      "연락처별 역방향 별칭 뒤의 발신자를 추적하고 개별적으로 차단합니다.",
    alias_contacts_empty: "아직 연락처가 없습니다.",
    alias_contact_add: "연락처 추가",
    alias_contact_email_placeholder: "contact@example.com",
    alias_contact_unknown: "연락처",
    alias_contact_added: "연락처가 추가되었습니다",
    alias_contact_removed: "연락처가 삭제되었습니다",
    alias_contact_add_failed:
      "이 연락처를 추가하지 못했습니다. 다시 시도하세요.",
    alias_contact_block: "차단",
    alias_contact_unblock: "차단 해제",
    alias_contact_blocked: "차단됨",
    alias_delivery_log_title: "차단된 메일 로그",
    alias_delivery_log_info:
      "받은편지함에 도달하기 전에 차단된 이메일입니다. 항목은 30일간 보관됩니다.",
    alias_delivery_log_empty: "지난 30일 동안 차단된 이메일이 없습니다.",
    alias_delivery_log_reason_sender_pin: "발신자 필터에 의해 차단됨",
    alias_delivery_log_reason_alias_rule: "규칙에 의해 삭제됨",
    alias_delivery_log_reason_alias_disabled: "별칭이 사용 중지됨",
    alias_delivery_log_reason_unknown: "차단됨",
    alias_delivery_log_from: "{{sender}}에서",
    alias_delivery_title: "전달",
    alias_delivery_folder: "받을 위치",
    alias_delivery_folder_desc:
      "이 별칭으로 보낸 메일은 선택한 폴더로 이동합니다. 기본값은 받은편지함입니다.",
    alias_delivery_folder_info:
      "이 별칭으로 오는 메일은 규칙 없이도 선택한 폴더로 들어갑니다. 메시지와 일치하는 메일 규칙이 있으면 규칙의 폴더가 우선합니다.",
    alias_delivery_folder_error: "설정을 저장하지 못했습니다. 다시 시도하세요.",
    alias_delivery_folder_missing: "삭제된 폴더",
    alias_delivery_label: "라벨",
    alias_delivery_label_desc:
      "이 별칭으로 도착하는 모든 메일에 라벨을 지정합니다.",
    alias_delivery_label_info:
      "이 별칭으로 오는 메일에는 규칙 없이 자동으로 라벨이 붙습니다. 메시지가 어느 폴더에 도착하든 라벨이 적용됩니다.",
    alias_delivery_label_none: "라벨 없음",
    alias_delivery_label_missing: "삭제된 라벨",
    alias_apply_existing: "기존 메일에 실행",
    alias_apply_existing_desc:
      "이 별칭이 이미 받은 메일을 선택한 폴더와 라벨로 정리합니다.",
    alias_apply_existing_cancel: "중지",
    alias_apply_existing_started:
      "배달 설정을 기존 메일에 적용하고 있습니다. 백그라운드에서 실행됩니다.",
    alias_apply_existing_failed:
      "이 설정 적용을 시작하지 못했습니다. 다시 시도하세요.",
    alias_apply_existing_cancel_failed:
      "이 작업을 중지하지 못했습니다. 다시 시도하세요.",
    alias_apply_existing_queued: "대기 중...",
    alias_apply_existing_progress:
      "적용 중: {{scanned}}개 검사, {{applied}}개 업데이트",
    alias_apply_existing_progress_total:
      "적용 중: {{total}}개 중 {{scanned}}개 검사, {{applied}}개 업데이트",
    alias_apply_existing_done:
      "완료: {{scanned}}개 검사, {{applied}}개 업데이트",
    alias_apply_existing_canceled: "중지됨: {{applied}}개 업데이트",
    alias_apply_existing_error:
      "기존 메일에 이 설정을 적용하지 못했습니다. 다시 시도하세요.",
    alias_apply_existing_unavailable:
      "계정에 이미 있는 메일은 스팸으로 옮길 수 없습니다.",
    alias_apply_existing_confirm_folder_label:
      "이 별칭이 이미 받은 메일이 {{folder}}(으)로 이동하고 {{label}} 라벨이 붙습니다. 휴지통과 스팸에 있는 메일은 그대로 유지됩니다.",
    alias_apply_existing_confirm_folder:
      "이 별칭이 이미 받은 메일이 {{folder}}(으)로 이동합니다. 휴지통과 스팸에 있는 메일은 그대로 유지됩니다.",
    alias_apply_existing_confirm_label:
      "이 별칭이 이미 받은 메일에 {{label}} 라벨이 붙습니다. 휴지통과 스팸에 있는 메일은 그대로 유지됩니다.",
    alias_delivery_label_error: "설정을 저장하지 못했습니다. 다시 시도하세요.",
    alias_delivery_rule_note:
      '메일 규칙 "{{ rule }}"이(가) 이미 이 별칭의 메일을 {{ target }}(으)로 옮깁니다.',
    alias_delivery_rule_conflict:
      '메일 규칙 "{{ rule }}"이(가) 이 별칭의 메일을 {{ rule_target }}(으)로 옮기므로 {{ target }}에 도착하지 않습니다.',
    alias_delivery_label_rule_note:
      '메일 규칙 "{{ rule }}"이(가) 이미 이 별칭의 메일에 {{ target }}을(를) 지정합니다.',
    alias_delivery_label_rule_conflict:
      '메일 규칙 "{{ rule }}"은(는) 이 별칭의 메일에 {{ target }}이(가) 아닌 {{ rule_target }}을(를) 지정합니다.',
    alias_relay_title: "전송",
    alias_relay_description: "이 별칭으로 오는 메일의 전송 방식을 선택하세요.",
    alias_relay_mode_native: "네이티브",
    alias_relay_mode_native_hint:
      "메일이 암호화된 Aster 사서함 내부에 유지됩니다.",
    alias_relay_mode_relay: "릴레이",
    alias_relay_mode_relay_hint:
      "회원님이 관리하는 외부 주소로 메일을 전달합니다.",
    alias_relay_not_private_warning:
      "외부 주소로 릴레이하는 것은 종단 간 비공개가 아닙니다. 대상 제공업체가 전달된 메일을 읽을 수 있습니다.",
    alias_relay_destinations_title: "전달 대상",
    alias_relay_destination_empty: "아직 대상이 없습니다.",
    alias_relay_destination_unknown: "대상",
    alias_relay_destination_placeholder: "you@external.com",
    alias_relay_destination_add: "대상 추가",
    alias_relay_destination_added: "대상이 추가되었습니다",
    alias_relay_destination_removed: "대상이 삭제되었습니다",
    alias_relay_destination_add_failed:
      "이 대상을 추가하지 못했습니다. 다시 시도하세요.",
    alias_relay_pgp_key: "PGP 공개 키 (선택 사항)",
    alias_relay_pgp_key_placeholder: "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    alias_relay_strip_trackers: "추적기 제거",
    alias_relay_keep_copy: "이 사서함에 사본 보관",
    alias_relay_mode_updated: "전송 모드가 업데이트되었습니다",
    alias_directories_title: "디렉터리",
    alias_directories_info:
      "키워드를 선택하면 anything.keyword@{{domain}}로 오는 메일이 앱을 열지 않아도 새 별칭을 자동으로 만듭니다. 매번 새 주소를 만들지 않고 서비스에 가입할 때 사용하세요.",
    alias_directories_description:
      "anything.<key>@{{domain}}로 오는 메일이 자동으로 별칭을 생성합니다.",
    alias_directories_empty: "아직 디렉터리가 없습니다.",
    alias_directory_key_label: "디렉터리 키",
    alias_directory_key_placeholder: "shopping",
    alias_directory_create: "디렉터리 만들기",
    alias_directory_created: "디렉터리가 생성되었습니다",
    alias_directory_available: "이 디렉터리는 사용 가능합니다.",
    alias_directory_not_available: "이 디렉터리는 이미 사용 중입니다.",
    alias_directory_removed: "디렉터리가 삭제되었습니다",
    alias_directory_separator_hint:
      "디렉터리 이름 앞에는 마침표, 슬래시, 더하기 기호, 우물 정 기호를 사용할 수 있습니다.",
    alias_bulk_enabled: "선택한 별칭이 켜져 있습니다.",
    alias_bulk_disabled: "선택한 별칭이 꺼져 있습니다.",
    alias_bulk_update_partial_failed:
      "별칭 {{total}}개 중 {{count}}개를 업데이트하지 못했습니다.",
    alias_bulk_delete_partial_failed:
      "별칭 {{total}}개 중 {{count}}개를 삭제하지 못했습니다. 별칭은 만든 지 30일 후에 삭제할 수 있습니다.",
    alias_directory_create_failed:
      "이 디렉터리를 만들지 못했습니다. 다시 시도하세요.",
    alias_directory_auto_create: "별칭 자동 생성",
    alias_directory_pattern_hint:
      "anything.{{ key }}@{{ domain }}로 보내 새 별칭을 만드세요.",
    alias_directory_color: "색상",
    alias_directory_updated: "디렉터리가 업데이트되었습니다",
    alias_feature_locked_directories:
      "디렉터리의 각 주소는 처음 메일을 받을 때 별칭이 됩니다.",
    alias_feature_locked_rules:
      "별칭 규칙을 사용하려면 요금제를 업그레이드하세요.",
    alias_feature_locked_relay:
      "외부 릴레이를 사용하려면 요금제를 업그레이드하세요.",
    alias_feature_locked_contacts:
      "역방향 별칭 연락처를 사용하려면 요금제를 업그레이드하세요.",
    alias_feature_locked_sender_pinning:
      "발신자 고정을 사용하려면 요금제를 업그레이드하세요.",
    requires_plan: "{{plan}} 필요",
    alias_domain_group_extra: "추가 도메인",
    alias_domain_requires_plan:
      "이 도메인은 {{plan}} 플랜 이상에서 사용할 수 있습니다.",
    alias_feature_locked_view_plans: "요금제 보기",
    alias_feature_locked_upgrade_plan: "요금제 업그레이드",
    alias_feature_locked_upgrade_cta: "업그레이드",
    feature_requires_upgrade:
      "이 기능을 사용하려면 플랜을 업그레이드해야 합니다.",
    alias_rule_cancel: "취소",
    alias_rule_close: "규칙 작성기 닫기",
    alias_rule_field_label: "필드",
    alias_rule_operator_label: "조건",
    alias_rule_value_label: "값",
    alias_rule_new_title: "새 규칙",
    alias_rule_edit_title: "규칙 편집",
    alias_rule_save_changes: "변경 사항 저장",
    alias_rule_needs_condition: "조건을 하나 이상 추가하세요.",
    alias_rule_match_all_emails: "모든 이메일 일치",
    alias_tab_aliases: "별칭",
    alias_tab_domains: "도메인",
    alias_tab_directories: "디렉터리",
    alias_tab_ghost: "고스트 별칭",
    alias_tab_sending: "보내기",
    sending_blocks_title: "보내기",
    sending_blocks_description:
      "메일을 보낼 수 있는 주소를 선택하세요. 주소의 보내기를 끄더라도 메일은 계속 받을 수 있습니다.",
    sending_blocks_search_placeholder: "주소 검색",
    sending_blocks_empty: "아직 별칭이나 도메인 주소가 없습니다.",
    sending_blocks_sending_allowed: "보내기 허용됨",
    sending_blocks_toggle_label: "{{ email }}에서 보내기 허용",
    sending_blocks_update_failed:
      "이 주소의 보내기 설정을 업데이트하지 못했습니다. 다시 시도하세요.",
    encryption_pq_heading: "양자 내성 보호",
    encryption_pq_detail:
      "두 Aster 계정 모두 호환되는 키를 가지고 있으면 앱은 기존 키 합의와 ML-KEM-768을 결합하고 HKDF-SHA-256으로 공유 비밀을 도출합니다. 이를 통해 향후 양자 공격으로부터 메시지를 보호할 수 있습니다.",
    encryption_pq_compatibility:
      "Aster 외부의 호환되는 수신자에게는 표준 OpenPGP를 계속 사용할 수 있습니다. 양자 내성 보호에는 호환되는 수신자 키가 필요합니다.",
    export_private_key_confirm: "위험을 이해하며 개인 키를 안전하게 보관하겠습니다.",
    ghost_aliases_send_explanation: "작성 화면에서 임시 발신 주소를 만들어 기본 주소를 비공개로 유지하세요.",
    ghost_aliases_receive_explanation:
      "답장과 계속되는 대화도 가능합니다. 수신 전용 메일에는 일반 별칭을 사용하세요.",
    ghost_aliases_policy_explanation:
      "직접 만든 별칭에 대한 책임은 사용자에게 있습니다. Aster는 약관에 따라 악용을 조사하고 계정을 제한할 수 있습니다.",
    sending_blocks_primary_always_enabled: "기본 주소에서는 항상 보내기가 활성화되어 있습니다.",
    sending_blocks_primary_label: "기본 주소",
    sending_blocks_all_disabled:
      "모든 주소에서 보내기가 꺼져 있어 메일을 보낼 수 없습니다. 메일을 보내려면 하나 이상의 주소에서 보내기를 켜세요.",
    alias_tab_preferences: "환경설정",
    alias_search_placeholder: "별칭 검색...",
    alias_filter_all: "전체",
    alias_filter_enabled: "사용 설정됨",
    alias_filter_disabled: "사용 중지됨",
    alias_filter_hidden: "숨김",
    alias_sort_label: "정렬",
    alias_sort_newest: "최신순",
    alias_sort_oldest: "오래된순",
    alias_sort_az: "주소 A–Z",
    alias_sort_za: "주소 Z–A",
    alias_sort_recent: "최근 수신",
    alias_last_received: "최근 수신 {{time}}",
    alias_never_received: "아직 받은 메일이 없습니다",
    alias_bulk_edit: "일괄 편집",
    alias_bulk_selected: "{{count}}개 선택됨",
    alias_bulk_enable: "사용 설정",
    alias_bulk_disable: "사용 중지",
    alias_bulk_delete: "삭제",
    alias_bulk_select_all: "전체 선택",
    alias_format_words: "단어",
    alias_format_uuid: "UUID",
    alias_directory_separator: "구분자",
    alias_export_csv: "CSV 내보내기",
    alias_export_title: "별칭 내보내기",
    alias_export_description:
      "포함할 항목을 선택하세요. 파일은 브라우저에서 생성되며 서버로 전송되지 않습니다.",
    alias_export_format_csv: "CSV(스프레드시트)",
    alias_export_format_json: "JSON",
    alias_export_confirm_description: "다운로드할 내용을 확인하세요.",
    alias_export_source_aliases: "별칭",
    alias_export_source_domain_addresses: "사용자 도메인 주소",
    alias_export_source_directories: "디렉터리",
    alias_export_source_ghost: "고스트 별칭",
    alias_export_source_count: "{{count}}개 항목",
    alias_export_choose_columns: "열 선택({{count}}개 선택됨)",
    alias_export_hide_columns: "열 숨기기",
    alias_export_include_label: "포함할 항목",
    alias_export_columns_button: "열",
    alias_export_format_label: "파일 형식",
    alias_export_column_address: "주소",
    alias_export_column_display_name: "표시 이름",
    alias_export_column_note: "메모",
    alias_export_column_websites: "웹사이트",
    alias_export_column_enabled: "사용",
    alias_export_column_created_at: "생성일",
    alias_export_column_directory: "디렉터리",
    alias_export_column_domain: "도메인",
    alias_export_column_auto_create: "자동 생성",
    alias_export_column_color: "색상",
    alias_export_column_expires_at: "만료일",
    alias_export_warning_title: "이 파일은 암호화되지 않았습니다",
    alias_export_warning_body:
      "파일을 여는 사람은 모든 별칭, 메모, 웹사이트를 읽을 수 있습니다. 비밀번호 관리자나 암호화된 드라이브에 보관하세요.",
    alias_export_summary: "{{files}}에 걸쳐 항목 {{count}}개.",
    alias_export_download: "다운로드",
    alias_export_incomplete:
      "별칭 {{total}}개 중 {{loaded}}개만 불러왔습니다. 별칭을 다시 불러온 뒤 시도하세요.",
    alias_export_undecryptable:
      "별칭 {{count}}개를 복호화하지 못해 포함되지 않았습니다.",
    alias_export_undecryptable_ghost:
      "고스트 별칭 {{count}}개를 복호화하지 못해 포함되지 않았습니다.",
    alias_export_load_failed:
      "디렉터리 또는 고스트 별칭을 불러오지 못했습니다.",
    alias_export_failed:
      "별칭을 내보내지 못했습니다. 아무것도 다운로드되지 않았습니다.",
    alias_import_csv: "별칭 가져오기",
    alias_import_progress: "{{total}}개 중 {{current}}개 가져오는 중...",
    alias_import_done: "별칭 {{count}}개를 가져왔습니다.",
    alias_import_skipped: "{{skipped}}개 건너뜀 (지원되지 않는 도메인).",
    alias_import_title: "별칭 가져오기",
    alias_import_drop_hint:
      "CSV, 텍스트 목록 또는 JSON 내보내기 파일을 여기에 놓거나 파일을 선택하세요",
    alias_import_choose_file: "파일 선택",
    alias_import_preview_title: "미리보기",
    alias_import_will_import: "가져올 항목",
    alias_import_already_exists: "이미 존재함",
    alias_import_unsupported_domain: "지원되지 않는 도메인",
    alias_import_skip_existing: "기존 항목 건너뛰기",
    alias_import_update_existing: "사용 중지된 경우 다시 사용 설정",
    alias_import_confirm: "별칭 {{count}}개 가져오기",
    alias_import_summary_created: "{{count}}개 가져옴",
    alias_import_summary_re_enabled: "{{count}}개 다시 사용 설정됨",
    alias_import_summary_skipped: "{{count}}개 이미 존재함",
    alias_import_summary_invalid: "{{count}}개 유효하지 않음",
    alias_import_summary_unselected: "{{count}}개 선택 안 됨",
    alias_import_summary_failed: "{{count}}개 실패",
    alias_import_failed_hint:
      "주소가 이미 사용 중이거나(다른 Aster Mail 계정 포함), 이전에 사용된 적이 있거나, 요금제의 별칭 한도에 도달한 경우에는 가져올 수 없습니다.",
    alias_import_error_no_aliases:
      "이 파일에서 가져올 수 있는 별칭을 찾을 수 없습니다.",
    alias_import_protonpass_encrypted_error:
      "이 Proton Pass 내보내기는 암호화되어 있습니다. Proton Pass에서 '암호화 없이 내보내기'를 사용한 후 다시 가져오세요.",
    alias_import_target_domain: "가져올 대상",
    alias_import_invalid: "유효하지 않음",
    alias_import_col_address: "주소",
    alias_import_col_status: "상태",
    alias_pref_section: "환경설정",
    alias_pref_default_domain: "기본 도메인",
    alias_pref_default_domain_desc: "새 별칭을 만들 때 사용되는 도메인입니다.",
    alias_pref_sender_format: "발신자 표시 형식",
    alias_pref_sender_format_desc:
      "메일이 별칭으로 전달될 때 발신자 이름이 표시되는 방식입니다.",
    alias_pref_sender_via: "이름 via 이메일",
    alias_pref_sender_at: "이름 - 이메일 at 도메인",
    alias_pref_readable_reverse: "역방향 별칭에 발신자 포함",
    alias_pref_readable_reverse_desc:
      "새 역방향 별칭은 발신자의 주소를 사용하므로 누가 이메일을 보내는지 한눈에 알 수 있습니다.",
    alias_pref_always_expand: "항상 별칭 세부 정보 표시",
    alias_pref_always_expand_desc:
      "톱니바퀴 아이콘 뒤에 숨기는 대신 전체 별칭 설정 패널을 기본으로 표시합니다.",
    alias_pref_unsubscribe_action: "수신 거부 버튼 동작",
    alias_pref_unsubscribe_action_desc:
      "전달된 이메일에서 수신 거부 버튼을 클릭할 때 발생하는 동작입니다.",
    alias_pref_unsubscribe_preserve: "원래 정책 사용",
    alias_pref_unsubscribe_disable_alias: "별칭 사용 중지",
    alias_pref_unsubscribe_block_contact: "발신자 차단",
    alias_pref_disabled_response: "차단된 메일에 대한 응답",
    alias_pref_disabled_response_desc:
      "차단한 발신자가 메일을 보내거나 누군가 비활성화된 별칭 또는 주소로 메일을 보낼 때의 동작입니다.",
    alias_pref_disabled_ignore: "조용히 무시",
    alias_pref_disabled_reject: "거부 (반송)",
    alias_pref_delete_action: "별칭을 삭제할 때",
    alias_pref_delete_action_desc:
      "삭제된 별칭을 휴지통으로 보낼지(30일간 복구 가능) 즉시 삭제할지 선택하세요.",
    alias_pref_sender_format_info:
      "전달된 이메일에서 발신자 이름이 표시되는 방식입니다.",
    alias_pref_readable_reverse_info:
      "켜면 역방향 별칭 주소에 발신자의 이메일이 포함되어 누가 보냈는지 한눈에 알 수 있습니다.",
    alias_pref_always_expand_info:
      "각 별칭의 전체 설정 패널을 톱니바퀴 아이콘 뒤에 숨기지 않고 자동으로 표시합니다.",
    alias_pref_unsubscribe_action_info:
      "전달된 이메일에서 구독 취소 버튼을 클릭할 때 일어나는 동작입니다.",
    alias_pref_disabled_response_info:
      "무시를 선택하면 발신자에게 아무것도 알리지 않습니다. 차단한 발신자의 메일은 스팸으로 이동하는 등 차단 설정에 따라 처리되고, 비활성화된 별칭이나 주소로 온 메일은 삭제됩니다. 거부를 선택하면 메일 수신이 거부되고 발신자는 메일이 전달되지 않았다는 알림을 받습니다.",
    alias_pref_delete_action_info:
      "휴지통으로 이동하면 삭제된 별칭을 30일간 복구할 수 있습니다. 즉시 삭제하면 영구히 제거됩니다.",
    alias_pref_delete_trash: "휴지통으로 이동",
    alias_pref_delete_immediate: "즉시 삭제",
    alias_activity_title: "활동 (지난 14일)",
    alias_activity_received: "{{count}}건 수신",
    alias_activity_forwarded: "{{count}}건 전달",
    alias_activity_blocked: "{{count}}건 차단",
    alias_activity_empty: "아직 활동 없음",
    alias_transfer: "별칭 이전",
    alias_transfer_title: "별칭 이전",
    alias_transfer_warning: "이전하면 이 별칭에 더 이상 접근할 수 없습니다.",
    alias_transfer_recipient_label: "받는 사람 이메일",
    alias_transfer_recipient_placeholder: "user@astermail.org",
    alias_transfer_confirm: "이전",
    alias_transfer_success: "별칭이 이전되었습니다.",
    low_network_mode_section_title: "성능",
    low_network_mode_label: "저속 네트워크 모드",
    low_network_mode_description:
      "프로필 사진, 파비콘, 외부 이미지, 이메일 미리 불러오기를 건너뛰고 모든 이메일을 일반 텍스트로 표시합니다. 느리거나 데이터 제한이 있는 연결에서 유용합니다.",
    low_network_mode_active_banner: "저속 네트워크 모드 활성화됨",
    info_saved_images_title: "저장된 이미지란 무엇인가요?",
    info_saved_images_description:
      "메시지를 열면 Aster가 이미지를 암호화하여 이 기기에 저장하므로, 메시지를 다시 열어도 발신자에게 연결되지 않습니다. 지우면 이 기기의 공간이 확보되며 메일은 삭제되지 않습니다. 이미지가 포함된 메시지를 다음에 열 때 이미지가 다시 다운로드됩니다.",
    info_low_network_mode_title: "저속 네트워크 모드는 무엇을 하나요?",
    info_low_network_mode_description:
      "느리거나 데이터 제한이 있는 연결에서 Aster를 사용할 수 있도록 모든 비필수 네트워크 요청을 차단합니다. 프로필 사진, 발신자 로고, 도메인 파비콘, 이메일 내 외부 이미지, 이메일 미리 불러오기, 사용자 지정 글꼴, 첨부 파일 미리보기, 알림 소리를 끕니다. 모든 이메일은 일반 텍스트로 표시되며, 이메일 스레드는 메시지 4개로 제한됩니다. 2G 또는 데이터 절약 연결에서는 이 모드가 자동으로 켜집니다. URL에 ?low_bandwidth=1을 추가하여 켤 수도 있습니다.",
    fam_org_tab_overview: "개요",
    fam_org_tab_members: "구성원",
    fam_org_tab_groups: "그룹",
    fam_org_tab_activity: "활동",
    fam_org_tab_filters: "필터",
    fam_org_tab_domains: "도메인",
    fam_org_tab_security: "보안",
    fam_org_tab_retention: "데이터 보존",
    fam_org_groups_name_placeholder: "그룹 이름",
    fam_org_groups_prefix_placeholder: "접두사",
    fam_org_groups_domain_placeholder: "도메인 선택",
    fam_org_groups_create: "만들기",
    fam_org_groups_info_title: "조직 그룹",
    fam_org_groups_info_desc:
      "그룹은 여러 구성원을 하나의 공유 주소로 묶습니다. 그룹 주소로 보낸 메일은 그룹의 모든 구성원에게 전달되며, family@ 또는 parents@ 같은 공유 받은편지함에 유용합니다. 이메일 접두사는 선택 사항입니다.",
    fam_org_groups_prefix_hint:
      "그룹 이메일 주소를 지정하려면 접두사를 입력하세요",
    fam_org_groups_address_preview: "그룹 주소: ",
    fam_org_groups_address_in_use:
      "해당 주소는 이미 별칭이나 다른 그룹에서 사용 중입니다",
    fam_org_groups_empty_title: "아직 그룹이 없습니다",
    fam_org_groups_empty_desc:
      "여러 가족 구성원에게 한 번에 메일을 라우팅하려면 그룹을 만드세요.",
    fam_org_groups_has_email_title: "이메일 주소 있음",
    fam_org_member_groups_empty_title: "아직 그룹 없음",
    fam_org_member_groups_empty_desc: "아직 어떤 그룹에도 추가되지 않았습니다.",
    fam_org_groups_default_domain: "@your-domain.com",
    fam_org_groups_delete: "그룹 삭제",
    fam_org_groups_no_members: "구성원이 없습니다.",
    fam_org_groups_add_someone: "구성원 추가",
    fam_org_groups_remove: "제거",
    fam_org_groups_remove_from_group: "그룹에서 제거",
    fam_org_groups_select_member: "구성원 선택...",
    fam_org_groups_add: "추가",
    fam_org_groups_cancel: "취소",
    fam_org_groups_add_member: "구성원 추가",
    fam_org_groups_delete_title: "그룹을 삭제하시겠습니까?",
    fam_org_groups_delete_body:
      "그룹이 영구적으로 삭제되고 모든 구성원이 제거됩니다. 이 작업은 되돌릴 수 없습니다.",
    fam_org_groups_delete_confirm: "그룹 삭제",
    fam_org_groups_created: "그룹이 생성되었습니다",
    fam_org_groups_deleted: "그룹이 삭제되었습니다",
    fam_org_groups_member_added: "구성원이 추가되었습니다",
    fam_org_groups_member_removed: "구성원이 제거되었습니다",
    fam_org_groups_load_failed: "그룹을 불러오지 못했습니다",
    fam_org_groups_members_load_failed: "구성원을 불러오지 못했습니다",
    fam_org_groups_create_failed: "그룹을 만들지 못했습니다",
    fam_org_groups_delete_failed: "그룹을 삭제하지 못했습니다",
    fam_org_groups_remove_failed: "구성원을 제거하지 못했습니다",
    fam_org_groups_add_failed: "구성원을 추가하지 못했습니다",
    fam_org_groups_search_placeholder: "구성원 검색...",
    fam_org_groups_no_available: "추가할 수 있는 구성원이 없습니다",
    fam_org_event_member_joined: "구성원 참여",
    fam_org_event_member_removed: "구성원 제거됨",
    fam_org_event_member_left: "구성원 탈퇴",
    fam_org_event_admin_transferred: "관리자 이전",
    fam_org_event_group_created: "그룹 생성됨",
    fam_org_event_group_deleted: "그룹 삭제됨",
    fam_org_event_filter_created: "필터 생성됨",
    fam_org_event_domain_shared: "도메인 공유됨",
    fam_org_event_retention_updated: "보존 정책 업데이트됨",
    fam_org_event_security_policy_updated: "보안 업데이트됨",
    fam_org_event_invite_sent: "초대 전송됨",
    fam_org_event_invite_revoked: "초대 취소됨",
    fam_org_event_storage_updated: "저장 용량 업데이트됨",
    fam_org_event_security_notify_sent: "2FA 알림 전송됨",
    fam_org_activity_someone: "누군가",
    fam_org_activity_member_joined: "{{target}}님이 가족에 참여했습니다",
    fam_org_activity_member_joined_generic: "구성원이 참여했습니다",
    fam_org_activity_member_removed:
      "{{actor}}님이 {{target}}님을 제거했습니다",
    fam_org_activity_member_removed_generic:
      "{{actor}}님이 구성원을 제거했습니다",
    fam_org_activity_member_left: "{{target}}님이 가족을 떠났습니다",
    fam_org_activity_member_left_generic: "구성원이 떠났습니다",
    fam_org_activity_admin_transferred:
      "{{actor}}님이 {{target}}님에게 관리자 권한을 이전했습니다",
    fam_org_activity_admin_transferred_generic:
      "{{actor}}님이 관리자 권한을 이전했습니다",
    fam_org_activity_group_created: "{{actor}}님이 그룹을 만들었습니다",
    fam_org_activity_group_deleted: "{{actor}}님이 그룹을 삭제했습니다",
    fam_org_activity_filter_created: "{{actor}}님이 필터를 만들었습니다",
    fam_org_activity_domain_shared:
      "{{actor}}님이 {{target}}님과 도메인을 공유했습니다",
    fam_org_activity_domain_shared_generic:
      "{{actor}}님이 도메인을 공유했습니다",
    fam_org_activity_retention_updated:
      "{{actor}}님이 보존 정책을 업데이트했습니다",
    fam_org_activity_security_policy_updated:
      "{{actor}}님이 보안 정책을 업데이트했습니다",
    fam_org_activity_security_notify_sent:
      "{{actor}}님이 구성원들에게 2FA 알림을 보냈습니다",
    fam_org_activity_invite_sent: "{{actor}}님이 {{target}}님을 초대했습니다",
    fam_org_activity_invite_sent_generic: "{{actor}}님이 초대를 보냈습니다",
    fam_org_activity_invite_revoked:
      "{{actor}}님이 {{target}}님에 대한 초대를 취소했습니다",
    fam_org_activity_invite_revoked_generic:
      "{{actor}}님이 초대를 취소했습니다",
    fam_org_activity_storage_updated:
      "{{actor}}님이 {{target}}님의 저장 용량을 업데이트했습니다",
    fam_org_activity_storage_updated_generic:
      "{{actor}}님이 저장 용량을 업데이트했습니다",
    fam_org_activity_events: "이벤트 {{count}}개",
    fam_org_activity_events_plural: "이벤트 {{count}}개",
    fam_org_activity_search_placeholder: "활동 검색...",
    fam_org_activity_all_events: "모든 이벤트",
    fam_org_activity_empty_title: "아직 활동이 없습니다",
    fam_org_activity_empty_desc:
      "구성원 참여, 보안 변경, 관리 작업이 여기에 표시됩니다.",
    fam_org_activity_cat_member_joins: "구성원 참여",
    fam_org_activity_cat_security_changes: "보안 변경",
    fam_org_activity_cat_filter_updates: "필터 업데이트",
    fam_org_activity_cat_domain_sharing: "도메인 공유",
    fam_org_activity_cat_storage_changes: "저장 용량 변경",
    fam_org_activity_cat_invite_activity: "초대 활동",
    fam_org_activity_load_more: "더 보기",
    fam_org_activity_load_failed: "활동을 불러오지 못했습니다",
    fam_org_filter_field_from: "보낸 사람",
    fam_org_filter_field_to: "받는 사람",
    fam_org_filter_field_domain: "도메인",
    fam_org_filter_field_subject: "제목",
    fam_org_filter_field_ip: "보낸 사람 IP",
    fam_org_filter_action_trash: "휴지통으로 이동",
    fam_org_filter_action_block: "차단",
    fam_org_filter_action_archive: "보관",
    fam_org_filter_action_tag: "태그",
    fam_org_filter_action_redirect: "전달",
    fam_org_filter_disable: "필터 비활성화",
    fam_org_filter_enable: "필터 활성화",
    fam_org_filter_delete: "필터 삭제",
    fam_org_filters_heading: "조직 전체 필터",
    fam_org_filters_info_title: "조직 전체 필터",
    fam_org_filters_info_desc:
      "가족의 수신 메일을 위한 규칙입니다. Aster Mail은 이 규칙을 저장하지만 메시지에 적용하지 않습니다.",
    fam_org_filters_new: "새 필터",
    fam_org_filters_subtitle:
      "Aster Mail은 이 필터들을 저장하지만 메시지에 적용하지 않습니다.",
    fam_org_filters_modal_title: "새 조직 전체 필터",
    fam_org_filters_modal_desc:
      "Aster Mail은 이 필터를 저장하지만 메시지에 적용하지 않습니다.",
    fam_org_filters_name_label: "필터 이름",
    fam_org_filters_name_placeholder: "예: 스팸 도메인 차단",
    fam_org_filters_condition_label: "조건",
    fam_org_filters_condition_info_title: "조건",
    fam_org_filters_condition_info_desc:
      "수신 이메일에서 일치시킬 부분(보낸 사람, 받는 사람, 제목, 도메인 또는 보낸 사람 IP)과 찾을 값을 선택하세요. Aster Mail은 이 필터를 저장하지만 메시지에 적용하지 않습니다.",
    fam_org_filters_field_from_option: "보낸 사람 (from)",
    fam_org_filters_field_to_option: "받는 사람 (to)",
    fam_org_filters_field_domain_option: "도메인",
    fam_org_filters_field_subject_option: "제목",
    fam_org_filters_field_ip_option: "보낸 사람 IP",
    fam_org_filters_value_placeholder: "값, 도메인, 키워드...",
    fam_org_filters_action_label: "작업",
    fam_org_filters_action_info_title: "작업",
    fam_org_filters_action_info_desc:
      "조건과 일치하는 메일에 대해 수행할 작업입니다. 휴지통으로 이동, 발신자 차단, 보관, 태그 지정 또는 다른 주소로 전달할 수 있습니다. Aster Mail은 이 필터를 저장하지만 메시지에 적용하지 않습니다.",
    fam_org_filters_action_trash_option: "휴지통으로 이동",
    fam_org_filters_action_block_option: "발신자 차단",
    fam_org_filters_action_archive_option: "보관",
    fam_org_filters_action_tag_option: "태그",
    fam_org_filters_action_redirect_option: "전달",
    fam_org_filters_cancel: "취소",
    fam_org_filters_create: "필터 만들기",
    fam_org_filters_empty_title: "조직 전체 필터가 없습니다",
    fam_org_filters_empty_desc:
      "가족 요금제용으로 저장한 필터가 여기에 표시됩니다.",
    fam_org_filters_created: "필터가 생성되었습니다",
    fam_org_filters_deleted: "필터가 삭제되었습니다",
    fam_org_filters_load_failed: "필터를 불러오지 못했습니다",
    fam_org_filters_create_failed: "필터를 만들지 못했습니다",
    fam_org_filters_update_failed: "필터를 업데이트하지 못했습니다",
    fam_org_filters_delete_failed: "필터를 삭제하지 못했습니다",
    fam_org_domains_subtitle:
      "가족 구성원이 별칭을 만들 수 있도록 사용자 지정 도메인을 공유하세요.",
    fam_org_domains_loading: "불러오는 중...",
    fam_org_domains_empty_title: "이 가족에 사용자 지정 도메인이 없습니다",
    fam_org_domains_empty_desc:
      "사용자 지정 도메인을 사용하면 가족 구성원이 자신의 @yourdomain.com 주소에서 메일을 보낼 수 있습니다.",
    fam_org_domains_add_domain: "도메인 추가",
    fam_org_domains_verified: "확인됨",
    fam_org_domains_unverified: "미확인",
    fam_org_domains_owned_by: "{{name}}님 소유",
    fam_org_domains_share: "공유",
    fam_org_domains_share_enabled_title: "구성원과 공유",
    fam_org_domains_share_disabled_title:
      "공유를 활성화하려면 먼저 DKIM을 확인하세요",
    fam_org_domains_add_member_placeholder: "구성원 추가...",
    fam_org_domains_add_btn: "추가",
    fam_org_domains_done: "완료",
    fam_org_domains_shared_with: "현재 공유 대상",
    fam_org_domains_revoke: "취소",
    fam_org_domains_shared: "도메인이 공유되었습니다",
    fam_org_domains_revoked: "도메인 공유가 취소되었습니다",
    fam_org_domains_share_failed: "도메인을 공유하지 못했습니다",
    fam_org_domains_revoke_failed: "도메인 공유를 취소하지 못했습니다",
    fam_org_domains_load_failed: "도메인을 불러오지 못했습니다",
    fam_org_2fa_banner: "구성원 {{count}}명이 2단계 인증을 사용하지 않습니다",
    fam_org_2fa_banner_plural:
      "{{count}}명의 구성원이 2FA를 활성화하지 않았습니다",
    fam_org_2fa_send_reminder: "알림 보내기",
    fam_org_2fa_sending: "보내는 중...",
    fam_org_2fa_reminder_sent: "알림이 전송되었습니다",
    fam_org_2fa_reminder_sent_toast:
      "{{count}}명의 구성원에게 알림을 보냈습니다",
    fam_org_2fa_reminder_rate_limited:
      "최근에 이미 알림을 보냈습니다. 24시간 후에 다시 보낼 수 있습니다.",
    fam_org_2fa_reminder_failed: "알림을 보내지 못했습니다",
    fam_org_2fa_dismiss: "닫기",
    fam_org_2fa_summary:
      "전체 {{total}}명 중 {{withCount}}명의 구성원이 2FA를 활성화했습니다",
    fam_org_sec_require_2fa: "2단계 인증 필수",
    fam_org_sec_require_2fa_desc:
      "모든 구성원은 계정에 접근하려면 2FA를 활성화해야 합니다",
    fam_org_sec_require_2fa_info_title: "2단계 인증 필수",
    fam_org_sec_require_2fa_info_desc:
      "구성원은 2단계 인증을 설정하라는 메시지를 받으며, 설정하기 전까지 받은편지함에 접근할 수 없습니다. 모든 가족 요금제에 강력히 권장됩니다.",
    fam_org_sec_active: "활성",
    fam_org_sec_grace: "신규 구성원 유예 기간",
    fam_org_sec_grace_desc: "참여 후 2FA가 적용되기까지의 일수",
    fam_org_sec_grace_info_title: "신규 구성원 유예 기간",
    fam_org_sec_grace_info_desc:
      "새로 참여한 구성원이 2FA가 필수가 되기 전까지 계정을 사용할 수 있는 일수입니다. 참여 즉시 요구하려면 0으로 설정하세요.",
    fam_org_sec_days: "일",
    fam_org_sec_max_sessions: "구성원당 최대 활성 세션",
    fam_org_sec_max_sessions_desc:
      "동시 기기 로그인을 제한합니다. 제한 없음으로 두려면 비워 두세요.",
    fam_org_sec_max_sessions_info_title: "구성원당 최대 활성 세션",
    fam_org_sec_max_sessions_info_desc:
      "한 구성원이 동시에 로그인할 수 있는 기기 또는 브라우저의 최대 수입니다. 한도를 초과하면 가장 오래된 세션이 로그아웃됩니다.",
    fam_org_sec_no_limit: "제한 없음",
    fam_org_sec_sessions: "세션",
    fam_org_sec_auto_signout: "다음 시간 후 자동 로그아웃",
    fam_org_sec_auto_signout_desc:
      "N시간 동안 활동이 없으면 구성원을 로그아웃합니다.",
    fam_org_sec_auto_signout_info_title: "다음 시간 후 자동 로그아웃",
    fam_org_sec_auto_signout_info_desc:
      "이 시간만큼 활동이 없으면 구성원을 자동으로 로그아웃하여 다시 로그인하도록 합니다. 시간 초과를 사용하지 않으려면 비워 두세요.",
    fam_org_sec_never: "안 함",
    fam_org_sec_hours: "시간",
    fam_org_sec_saving: "저장 중...",
    fam_org_sec_loading: "불러오는 중...",
    fam_org_sec_compliance: "구성원 준수 현황",
    fam_org_sec_2fa_badge: "2FA",
    fam_org_sec_no_2fa_badge: "2FA 없음",
    fam_org_sec_imap_badge: "IMAP",
    fam_org_sec_session_count: "활성 세션 {{count}}개",
    fam_org_sec_session_count_plural: "활성 세션 {{count}}개",
    fam_org_sec_no_sessions: "활성 세션 없음",
    fam_org_sec_last_seen: "마지막 접속 {{time}}",
    fam_org_sec_never_signed_in: "로그인한 적 없음",
    fam_org_sec_load_failed: "보안 설정을 불러오지 못했습니다",
    fam_org_sec_save_failed: "변경 사항을 저장하지 못했습니다",
    fam_org_ret_intro:
      "메일이 영구적으로 삭제되기 전에 휴지통과 스팸에 보관되는 일수를 설정하세요. 입력란을 비워 두면 가족 요금제에서 기한을 설정하지 않습니다. 기한은 '모든 구성원에게 적용'이(가) 켜져 있을 때만 적용됩니다.",
    fam_org_ret_loading: "불러오는 중...",
    fam_org_ret_trash: "휴지통",
    fam_org_ret_trash_hint: "휴지통 메일 자동 삭제",
    fam_org_ret_trash_info:
      "메시지는 휴지통으로 이동한 후 이 일수가 지나면 영구적으로 제거됩니다.",
    fam_org_ret_spam: "스팸",
    fam_org_ret_spam_hint: "스팸 자동 삭제 (기본 30일)",
    fam_org_ret_spam_info:
      "스팸의 메시지는 이 일수가 지나면 삭제됩니다. 대부분의 제공업체는 기본값이 30일입니다.",
    fam_org_ret_sent: "보낸편지함",
    fam_org_ret_sent_hint: "저장되지만 강제로 적용되지 않음",
    fam_org_ret_sent_info:
      "Aster Mail은 이 기한을 저장하지만 이 때문에 보낸 메일을 삭제하지 않습니다.",
    fam_org_ret_all_mail: "전체 메일",
    fam_org_ret_all_mail_hint: "저장되지만 강제로 적용되지 않음",
    fam_org_ret_all_mail_info:
      "Aster Mail은 이 기한을 저장하지만 이 때문에 메일을 삭제하지 않습니다.",
    fam_org_ret_off: "꺼짐",
    fam_org_ret_days: "일",
    fam_org_ret_enforce: "모든 구성원에게 적용",
    fam_org_ret_enforce_info_title: "모든 구성원에게 적용",
    fam_org_ret_enforce_info_desc:
      "이 설정이 켜져 있으면 휴지통과 스팸 기한이 내 계정에 적용되고, Aster Mail이 구성원에게 기한을 수락하도록 요청합니다. 기한은 구성원이 수락하고 7일 후에 시작됩니다. 꺼져 있으면 Aster Mail은 기한을 저장하지만 어떤 계정에도 적용하지 않습니다.",
    fam_org_ret_enforce_on_desc:
      "켜짐. 휴지통과 스팸 기한이 내 계정과 기한을 수락한 구성원에게 적용됩니다.",
    fam_org_ret_enforce_off_desc:
      "꺼짐. Aster Mail은 이 기한을 저장하지만 어떤 계정에도 적용하지 않습니다.",
    fam_org_ret_saving: "저장 중...",
    fam_org_ret_confirm_title: "모든 구성원에게 보존을 적용하시겠습니까?",
    fam_org_ret_confirm_body:
      "휴지통과 스팸에서 이 기한보다 오래된 메일은 내 계정에서 영구적으로 삭제됩니다. 누군가 가족 요금제에 참여하면 Aster Mail이 기한을 수락하도록 요청하며, 기한은 7일 후 그 사람의 계정에서 시작됩니다. 삭제된 메일은 복구할 수 없습니다.",
    fam_org_ret_confirm_cancel: "취소",
    fam_org_ret_confirm_action: "모든 구성원에게 적용",
    fam_org_ret_load_failed: "보존 설정을 불러오지 못했습니다",
    fam_org_ret_save_failed: "변경 사항을 저장하지 못했습니다",
    controlled_by_family_admin: "가족 관리자가 관리",
    fam_consent_title: "구성원 동의 필요",
    fam_consent_body:
      "이 변경은 가족 요금제 전체에 해당합니다. {{count}}명의 구성원에게 동의 요청이 전송됩니다. 모든 구성원이 수락한 후에만 변경 사항이 적용됩니다.",
    fam_consent_cancel: "취소",
    fam_consent_send: "동의 요청 전송",
    fam_consent_sent_toast: "모든 구성원에게 동의 요청이 전송되었습니다",
    fam_consent_send_failed: "동의 요청을 보내지 못했습니다",
    fam_consent_banner:
      "가족 관리자의 변경 사항이 승인을 기다리고 있습니다: {{count}}",
    fam_consent_member_title: "관리자 동의 요청",
    fam_consent_member_from: "{{name}}이(가) 요청",
    fam_consent_member_accept: "수락",
    fam_consent_member_decline: "거절",
    fam_consent_member_accepted_toast: "변경 사항이 수락되었습니다",
    fam_consent_member_declined_toast: "변경 사항이 거절되었습니다",
    family_rule_join:
      "이 가족 요금제는 휴지통과 스팸의 오래된 메일을 영구적으로 삭제합니다. 참여하면 내 계정에 이 기한을 적용하는 데 동의하게 됩니다.",
    family_rule_line: "{{name}}: {{value}}",
    family_rule_not_set: "가족 요금제에서 설정한 기한 없음",
    family_rule_changed:
      "가족의 삭제 규칙이 변경되었습니다. 계속하기 전에 새 기한을 확인하세요.",
    family_rule_claim_title: "가족의 삭제 규칙 확인",
    family_rule_claim_body:
      "이 가족 요금제는 휴지통과 스팸의 오래된 메일을 영구적으로 삭제합니다. 계속하면 새 계정에 이 기한을 적용하는 데 동의하게 됩니다.",
    family_rule_claim_accept: "동의하고 계속",
    fam_rule_question_title: "가족 요금제의 삭제 규칙",
    fam_rule_question_body:
      "가족 관리자가 휴지통과 스팸의 메일에 기한을 설정했습니다. 수락하면 이 기한보다 오래된 메일이 수락 7일 후부터 계정에서 영구적으로 삭제됩니다. 이미 있는 메일도 포함됩니다.",
    fam_rule_question_earlier:
      "이전에 수락한 기한은 새 기한을 수락하고 7일이 지날 때까지 적용됩니다.",
    fam_rule_question_decline:
      "거절하면 직접 설정한 기한만 적용됩니다. 가족의 기한보다 짧을 수 있으며, 그런 경우 메일이 더 빨리 삭제됩니다.",
    fam_rule_accepted_toast: "삭제 규칙을 수락했습니다",
    fam_rule_declined_toast:
      "삭제 규칙을 거절했습니다. 본인의 기한이 적용됩니다.",
    fam_rule_wait_title: "삭제 규칙이 {{date}}에 시작됩니다",
    fam_rule_wait_body:
      "이 기한을 수락했습니다. {{date}}부터 휴지통과 스팸의 오래된 메일이 이 규칙에 따라 계정에서 영구적으로 삭제됩니다.",
    fam_rule_wait_note:
      "취소하면 이 규칙이 시작되지 않으며 현재 계정에 적용되는 기한이 그대로 유지됩니다. 이 기한은 가족의 기한보다 짧을 수 있으며, 그러면 메일이 더 일찍 삭제됩니다.",
    fam_rule_decline_waiting:
      "거절하면 이전에 수락한 규칙이 시작되지 않으며 현재 계정에 적용되는 기한이 그대로 유지됩니다. 이 기한은 가족의 기한보다 짧을 수 있으며, 그러면 메일이 더 일찍 삭제됩니다.",
    fam_rule_wait_cancel: "규칙 취소",
    fam_rule_canceled_toast: "삭제 규칙을 취소했습니다",
    fam_rule_decline_keeps: "거절하면 이전에 수락한 기한이 그대로 유지됩니다.",
    fam_rule_decline_legacy:
      "이 계정에는 이미 가족 요금제의 기한이 적용되고 있습니다. 거절하면 대신 본인의 기한이 적용됩니다. 본인의 기한이 가족의 기한보다 짧을 수 있으며, 그러면 메일이 더 일찍 삭제됩니다.",
    fam_rule_declined_earlier_toast:
      "삭제 규칙을 거절했습니다. 이전에 수락한 기한이 그대로 유지됩니다.",
    fam_consent_retention_warning:
      "이 변경 사항이 적용되면 휴지통과 스팸에서 새 기한보다 오래된 메일이 이미 있는 메일을 포함하여 계정에서 영구적으로 삭제됩니다. 삭제는 변경 사항이 적용되고 7일 후에 시작됩니다.",
    fam_consent_retention_binds:
      "이 변경 사항이 적용되면 이전에 거절했더라도 휴지통과 스팸에 대한 가족의 기한이 적용됩니다. 그러면 그 기한보다 오래된 메일이 계정에서 영구적으로 삭제됩니다.",
    fam_consent_not_enforced:
      "{{name}}: 이 설정은 저장되지만 Aster Mail에서 강제로 적용하지 않습니다.",
    fam_consent_filter_not_enforced:
      "이 필터는 저장되지만 Aster Mail에서 수신 메일에 적용하지 않습니다.",
    fam_consent_unknown_title: "가족 요금제 변경 요청",
    fam_consent_unreadable:
      "Aster Mail에서 이 변경 사항의 세부 정보를 표시할 수 없어 수락할 수 없습니다. 거절할 수는 있습니다.",
    fam_consent_filter_type: "유형",
    fam_consent_filter_allow: "허용",
    fam_consent_filter_scope: "적용 대상",
    fam_consent_filter_scope_all: "가족 모두",
    fam_consent_filter_scope_members: "구성원만",
    fam_consent_answer_failed: "응답을 저장할 수 없습니다. 다시 시도하세요.",
    fam_consent_change: "{{name}}: {{old}}에서 {{new}}(으)로 변경",
    fam_consent_note: "관리자의 메모: {{note}}",
    fam_consent_withdrawn: "이 요청은 철회되었습니다. 응답하지 않아도 됩니다.",
    fam_consent_changed: "이 요청이 변경되었습니다. 확인한 후 다시 응답하세요.",
    fam_consent_gone: "이 요청은 이미 처리되었거나 만료되었습니다.",
    fam_consent_imap: "IMAP 및 SMTP 액세스",
    fam_consent_forwarding: "외부 주소로 전달 차단",
    fam_ret_member_answers:
      "구성원 응답: 수락 {{accepted}}, 대기 {{waiting}}, 거절 {{declined}}",
    fam_ret_save_withdraws:
      "여기에서 변경 사항을 저장하면 이 기한에 대해 진행 중인 동의 요청이 철회됩니다.",
    fam_org_event_consent_request_cancelled: "동의 요청 철회됨",
    fam_org_activity_consent_request_cancelled:
      "{{actor}}님의 작업 후 동의 요청이 철회되었습니다",
    fam_ret_unsaved_consent: "저장하기 전에 구성원의 동의가 필요합니다",
    fam_ret_request_consent: "동의 요청",
    fam_consent_retention_desc:
      "모든 구성원 계정에 영향을 미치는 데이터 보존 정책 업데이트",
    fam_consent_filter_create_desc: "조직의 모든 구성원을 위한 필터 규칙 추가",
    fam_consent_filter_enable_desc: "조직의 모든 구성원을 위한 필터 규칙 사용",
    fam_consent_security_desc:
      "모든 구성원 계정에 영향을 미치는 보안 정책 업데이트",
    fam_org_member_storage_updated: "저장 용량이 업데이트되었습니다",
    fam_org_member_save: "저장",
    fam_org_member_cancel: "취소",
    fam_org_member_no_2fa: "2FA 없음",
    fam_org_member_last_seen: "마지막 접속 {{time}}",
    fam_org_member_pool_remaining: "풀에 {{count}} GB 남음",
    fam_org_time_never_seen: "접속 기록 없음",
    fam_org_time_just_now: "방금 전",
    fam_org_time_minutes: "{{count}}분 전",
    fam_org_time_hour: "{{count}}시간 전",
    fam_org_time_hours: "{{count}}시간 전",
    fam_org_time_yesterday: "어제",
    fam_org_time_days: "{{count}}일 전",
    fam_org_time_month: "{{count}}개월 전",
    fam_org_time_months: "{{count}}개월 전",
    fam_org_time_year: "{{count}}년 전",
    fam_org_time_years: "{{count}}년 전",
    fam_org_time_today: "오늘",
    fam_org_time_one_day_ago: "1일 전",
    fam_org_grace_banner:
      "가족 요금제가 {{date}}에 만료됩니다. 계속 이용하려면 갱신하세요.",
    fam_org_grace_banner_expired:
      "가족 요금제가 {{date}}에 만료되었습니다. 다시 이용하려면 갱신하세요.",
    fam_org_grace_banner_soon:
      "가족 요금제가 곧 만료됩니다. 계속 이용하려면 갱신하세요.",
    fam_org_cancelled_banner:
      "가족 요금제가 취소되었습니다. 구성원이 접근 권한을 잃게 됩니다.",
    fam_org_manage_billing: "결제 관리",
    fam_org_heading: "가족",
    fam_org_status_active: "활성",
    fam_org_status_expiring: "만료 예정",
    fam_org_status_expired: "만료됨",
    fam_org_status_cancelled: "취소됨",
    fam_org_members_count:
      "좌석 {{max}}개 중 {{used}}개 사용 중 · 사용 가능 {{count}}개",
    fam_org_members_count_plural:
      "{{max}}석 중 {{used}}석 사용 중 · {{seats}}석 사용 가능",
    fam_seats_breakdown:
      "구성원 {{members}}명, 초대 {{invites}}건, 예약 주소 {{reserved}}건",
    fam_org_setting_up: "가족 요금제를 설정하는 중...",
    fam_org_refresh: "새로 고침",
    fam_org_checklist_title: "가족 요금제 시작하기",
    fam_org_checklist_subscribe: "가족 요금제 구독하기",
    fam_org_checklist_invite: "첫 구성원 초대하기",
    fam_org_checklist_security: "보안 설정 검토하기",
    fam_org_back_to_family: "가족",
    fam_org_section_people: "사용자",
    fam_org_section_controls: "관리",
    fam_org_meter_seats: "좌석",
    fam_org_meter_assigned: "할당된 저장 공간",
    fam_org_unassigned_value: "미할당 {{size}}",
    fam_org_you_manage: "이 요금제를 관리하고 있습니다",
    fam_org_you_are_member: "이 요금제의 구성원입니다",
    fam_org_leave_desc: "이 가족 요금제에서 내 계정 제거",
    fam_org_invite_title: "초대하기",
    fam_org_row_members_desc: "사용자를 초대하고 저장 공간을 관리합니다",
    fam_org_row_kids_desc: "자녀용 주소를 만듭니다",
    fam_org_row_shared_desc: "여러 구성원이 함께 쓰는 메일함",
    fam_org_row_groups_desc: "여러 구성원에게 전달되는 주소",
    fam_org_row_filters_desc: "모든 구성원의 메일에 적용되는 규칙",
    fam_org_row_domains_desc: "구성원과 공유하는 사용자 지정 도메인",
    fam_org_row_security_desc: "2단계 인증 및 로그인 요구 사항",
    fam_org_row_retention_desc: "가족 메일을 보관하는 기간",
    fam_org_row_activity_desc: "가족 요금제의 최근 변경 사항",
    fam_org_n_members: "구성원 {{count}}명",
    fam_org_n_members_one: "구성원 {{count}}명",
    fam_org_n_members_other: "구성원 {{count}}명",
    fam_org_n_invites: "초대 {{count}}건",
    fam_org_n_invites_one: "초대 {{count}}건",
    fam_org_n_invites_other: "초대 {{count}}건",
    fam_org_n_reserved: "예약된 주소 {{count}}개",
    fam_org_n_reserved_one: "예약된 주소 {{count}}개",
    fam_org_n_reserved_other: "예약된 주소 {{count}}개",
    fam_org_assigned_of_total: "{{total}} 중 {{used}} 할당됨",
    fam_org_stat_members: "구성원",
    fam_org_stat_storage_used: "사용된 저장 공간",
    fam_org_stat_unassigned: "미할당",
    fam_org_stat_seats_available: "사용 가능한 좌석 {{count}}개",
    fam_org_stat_seats_available_plural: "좌석 {{count}}개 사용 가능",
    fam_org_stat_pending: "{{count}}건 대기 중",
    fam_org_stat_of_total: "총 {{total}}개 중",
    fam_org_preview_more: "+{{count}}명 더",
    fam_org_preview_owner: "소유자",
    fam_org_preview_manage: "관리",
    fam_org_summary_security: "보안",
    fam_org_summary_checking: "준수 여부 확인 중...",
    fam_org_summary_all_2fa: "모든 구성원이 2FA를 사용 중",
    fam_org_summary_partial_2fa: "{{total}}명 중 {{compliant}}명이 2FA 사용",
    fam_org_seats_full_notice:
      "좌석 2개를 모두 사용했습니다. 최대 6명까지 이용하려면 가족 요금제로 업그레이드하세요.",
    fam_org_upgrade: "업그레이드",
    fam_org_manage_billing_plan: "결제 및 요금제 변경 관리",
    fam_org_no_members_title: "아직 구성원이 없습니다",
    fam_org_no_members_desc: "이 가족 요금제를 함께 사용할 사람을 초대하세요",
    fam_org_members_info_title: "구성원",
    fam_org_members_info_desc:
      "가족 요금제에 속한 모든 사람입니다. 각 구성원은 별도의 암호화된 계정을 갖습니다. 소유자로서 사람을 초대하고, 각 구성원의 저장 공간 할당량을 설정하고, 소유권을 이전하거나 구성원을 제거할 수 있습니다.",
    fam_org_add_member: "구성원 추가",
    fam_org_gb: "GB",
    fam_org_revoke_link_first: "기존 링크를 먼저 취소하세요",
    fam_org_storage_used_label: "{{size}} 사용됨",
    fam_org_storage_remaining_label: "{{size}} 남음",
    fam_org_invite_cancel: "취소",
    fam_org_invite_allocated: "{{count}} GB 할당됨",
    fam_org_invite_sent_ago: "{{time}}에 전송됨",
    fam_org_wizard_welcome: "가족 요금제에 오신 것을 환영합니다",
    fam_org_wizard_setup_desc: "가족 요금제 설정 마법사",
    fam_org_wizard_storage_summary:
      "{{storage}} 공유 저장 공간 - 최대 {{count}}명",
    fam_org_wizard_feat_members: "구성원",
    fam_org_wizard_feat_members_desc:
      "최대 {{count}}명을 초대하고 구성원별 저장 공간을 설정하세요",
    fam_org_wizard_feat_security: "보안",
    fam_org_wizard_feat_security_desc: "2FA 요구, 세션 제한, 전달 차단",
    fam_org_wizard_feat_groups: "그룹",
    fam_org_wizard_feat_groups_desc: "여러 구성원에게 한 번에 이메일 라우팅",
    fam_org_wizard_feat_filters: "필터",
    fam_org_wizard_feat_filters_desc: "조직 전체 차단, 보관, 태그 지정 규칙",
    fam_org_wizard_feat_domains: "도메인",
    fam_org_wizard_feat_domains_desc: "구성원 간에 사용자 지정 도메인 공유",
    fam_org_wizard_feat_retention: "보존",
    fam_org_wizard_feat_retention_desc: "휴지통, 스팸, 오래된 메일 자동 삭제",
    fam_org_wizard_not_now: "나중에",
    fam_org_wizard_get_started: "시작하기",
    fam_org_wizard_invite_title: "첫 구성원 초대하기",
    fam_org_wizard_invite_desc: "참여 링크가 포함된 이메일을 받게 됩니다.",
    fam_org_wizard_member_placeholder: "member@example.com",
    fam_org_wizard_storage_label: "이 구성원의 저장 공간",
    fam_org_wizard_pool_remaining: "풀에 {{count}} GB 남음",
    fam_org_wizard_back: "뒤로",
    fam_org_wizard_skip: "지금은 건너뛰기",
    fam_org_wizard_send_invite: "초대 보내기",
    fam_org_wizard_done_title_sent: "초대를 보냈습니다. 요금제를 살펴보세요.",
    fam_org_wizard_done_title: "가족 요금제 살펴보기",
    fam_org_wizard_done_desc_sent:
      "{{email}}에게 초대를 보냈습니다. 수락까지 7일이 주어집니다.",
    fam_org_wizard_done_desc: "위 탭에서 설정할 수 있는 모든 항목입니다.",
    fam_org_wizard_invite_sent_to: "{{email}}에게 초대를 보냈습니다",
    fam_org_wizard_grid_security: "보안",
    fam_org_wizard_grid_security_desc:
      "모든 구성원에게 2FA를 요구하고 세션 제한을 설정하세요",
    fam_org_wizard_grid_groups: "그룹",
    fam_org_wizard_grid_groups_desc:
      "여러 구성원에게 라우팅되는 공유 받은편지함을 만드세요",
    fam_org_wizard_grid_filters: "필터",
    fam_org_wizard_grid_filters_desc:
      "발신자를 차단하고 모든 구성원 받은편지함에 규칙을 적용하세요",
    fam_org_wizard_grid_domains: "도메인",
    fam_org_wizard_grid_domains_desc:
      "사용자 지정 도메인을 공유하여 구성원이 해당 도메인으로 보낼 수 있도록 하세요",
    fam_org_wizard_grid_retention: "보존",
    fam_org_wizard_grid_retention_desc:
      "휴지통, 스팸, 보낸 메일의 자동 삭제 일정을 설정하세요",
    fam_org_wizard_grid_activity: "활동 로그",
    fam_org_wizard_grid_activity_desc:
      "초대, 제거, 정책 변경 등 모든 관리자 작업을 확인하세요",
    fam_org_wizard_done: "완료",
    fam_org_plan_upgraded: "요금제가 업그레이드되었습니다",
    fam_org_invalid_email: "유효한 이메일 주소를 입력하세요",
    fam_org_invalid_storage: "1GB 이상의 저장 용량을 입력하세요",
    fam_org_invite_revoked_toast: "초대가 취소되었습니다",
    fam_org_member_removed_toast: "구성원이 제거되었습니다",
    fam_org_admin_transferred_toast: "관리자 권한이 이전되었습니다",
    title: "설정",
    account_recovery_title: "계정 복구",
    account_recovery_desc:
      "비밀번호를 잊었을 때 계정에 다시 들어가고 암호화된 데이터를 잠금 해제할 수 있는 방법입니다.",
    recovery_status_protected: "전체 복원 보호됨",
    recovery_status_protected_desc:
      "데이터 복구 수단이 있습니다. 비밀번호를 잊어도 암호화된 메일을 잃지 않습니다.",
    recovery_status_at_risk: "위험: 오프라인 복구 수단 없음",
    recovery_status_at_risk_desc:
      "복구 코드가 없으면, 비밀번호를 잊는 순간 암호화된 메일이 영구적으로 잠깁니다.",
    recovery_codes_row: "복구 코드",
    recovery_codes_row_desc:
      "계정과 암호화된 모든 데이터를 복구하는 일회용 코드입니다.",
    recovery_codes_generate: "코드 받기",
    recovery_codes_regenerate: "새 코드 받기",
    recovery_codes_regenerate_warning:
      "새 코드를 받으면 현재 코드는 바로 사용할 수 없습니다.",
    recovery_codes_show: "코드 보기",
    recovery_codes_get_new_title: "새 복구 코드를 받으시겠습니까?",
    recovery_codes_confirm_title: "본인 확인",
    recovery_codes_confirm_desc: "복구 코드를 보려면 비밀번호를 입력하세요.",
    recovery_codes_title: "복구 코드",
    recovery_codes_status:
      "{{date}}에 생성됨. {{total}}개 중 {{remaining}}개 남음.",
    recovery_codes_short_notice:
      "복구 코드가 이전의 더 짧은 형식입니다. 계속 사용할 수 있습니다. 보호를 강화하려면 편할 때 새 코드를 받으세요.",
    recovery_codes_mismatch_notice:
      "저장된 복구 코드가 이 계정과 일치하지 않아 복구 백업을 업데이트할 수 없습니다. 해결하려면 새 코드를 받으세요. 그전에는 아무것도 바뀌지 않습니다.",
    recovery_codes_unconfirmed_notice:
      "새 복구 코드가 확인되지 않았으므로 저장한 사본을 믿지 마세요. 새 코드를 받고 비밀번호를 입력해 완료하세요.",
    recovery_codes_low:
      "복구 코드가 얼마 남지 않았습니다. 계정이 잠기지 않도록 새 코드를 받으세요.",
    recovery_codes_used: "사용됨",
    recovery_codes_unavailable:
      "이 기기에는 코드가 저장되어 있지 않습니다. 보려면 새 코드를 받으세요.",
    recovery_method_active: "활성",
    recovery_method_not_set: "설정 안 됨",
    recovery_codes_saved_confirm:
      "닫기 전에 새 코드를 저장하세요. 한 번만 표시됩니다.",
    recovery_codes_saved_checkbox: "복구 코드를 안전한 곳에 저장했습니다.",
    recovery_codes_backup_ahead:
      "이 기기에 서버보다 최신 복구 백업이 있어 복구 코드를 저장하지 못했습니다. 지원팀에 문의하세요.",
    recovery_codes_archived_pending:
      "저장하는 동안 계정의 이전 키가 변경되어 복구 코드를 저장할 수 없습니다. 다시 시도하세요.",
    recovery_codes_archived_rate_limited:
      "계정의 복구 코드 시도 횟수가 한도에 도달했습니다. 30분 후에 다시 시도하세요.",
    recovery_codes_archived_kept:
      "현재 복구 코드로는 계정의 일부 이전 키를 열 수 없습니다. 이전 메일에 계속 접근하려면 이전에 저장한 코드로 해당 키를 복원한 다음 새 코드를 만드세요.",
    recovery_codes_save_failed:
      "복구 코드를 서버에 저장하지 못했습니다. 다시 시도하세요.",
    recovery_codes_required_save_desc:
      "새 코드를 안전한 곳에 저장하세요. 다음 단계에서 비밀번호를 확인하기 전까지는 사용할 수 없습니다. 그때까지는 현재 코드가 계속 작동합니다.",
    recovery_codes_required_verify_desc:
      "새 코드를 사용하려면 비밀번호를 입력하세요. 그 후에는 이전 코드가 작동하지 않습니다.",
    recovery_codes_required_action: "코드 교체",
    recovery_codes_required_done: "새 복구 코드가 활성화되었습니다.",
    recovery_codes_already_replaced:
      "복구 코드가 이미 다른 기기에서 교체되었습니다.",
    legacy_phrase_row: "복구 문구 (기존)",
    legacy_phrase_row_desc:
      "기존 복구 문구는 계속 유효합니다. 이제는 복구 코드를 사용합니다.",
    recovery_email_row_moved_hint:
      "복구 이메일 설정은 보안 > 계정 복구로 이동했습니다",
    phrase_wrap_save_failed:
      "복구 문구를 서버에 저장하지 못했습니다. 다시 시도하세요.",
    general: "일반",
    account: "계정",
    appearance: "외관",
    security: "보안",
    trusted_devices: "신뢰할 수 있는 기기",
    trusted_devices_description:
      "계정에 페어링된 데스크톱 및 모바일 앱입니다. 기기를 취소하면 로그아웃되고 로컬 볼트 키가 삭제됩니다.",
    trusted_devices_empty: "아직 페어링된 기기가 없습니다.",
    trusted_devices_revoke: "취소",
    trusted_devices_never: "없음",
    trusted_devices_created: "페어링됨",
    trusted_devices_last_seen: "마지막 확인",
    trusted_devices_revoke_confirm: "{{ name }}을(를) 취소하시겠습니까?",
    trusted_devices_revoke_all: "모두 취소",
    trusted_devices_revoke_all_confirm: "모든 기기의 신뢰를 취소할까요?",
    trusted_devices_revoked_all_toast: "모든 기기가 해지되었습니다",
    bridge: "Bridge",
    bridge_description: "Aster를 모든 IMAP 또는 SMTP 메일 앱에 연결하세요",
    bridge_download_windows: "Windows용 다운로드",
    bridge_download_msi: "MSI",
    bridge_app_name: "Aster Bridge",
    bridge_windows_name: "Windows",
    bridge_windows_desc:
      "설치 프로그램을 내려받아 Windows 컴퓨터에서 Aster Bridge를 실행하세요.",
    bridge_linux_name: "Linux",
    bridge_linux_desc:
      "주요 배포판을 위한 AppImage, .deb, .rpm 패키지를 제공합니다.",
    bridge_linux_cta: "AppImage 다운로드",
    bridge_linux_deb_link: ".deb",
    bridge_linux_rpm_link: ".rpm",
    bridge_linux_pacman_link: "Arch Linux",
    bridge_linux_appimage_arm64_link: "AppImage",
    bridge_linux_deb_arm64_link: ".deb",
    bridge_linux_rpm_arm64_link: ".rpm",
    bridge_other_formats: "기타 형식",
    bridge_arch_x64: "x86-64",
    bridge_arch_arm64: "ARM64",
    bridge_format_msi_desc: "그룹 정책으로 관리하는 설치용",
    bridge_format_appimage_desc: "대부분의 배포판에서 실행됩니다",
    bridge_format_deb_desc: "Debian, Ubuntu 및 파생 배포판",
    bridge_format_rpm_desc: "Fedora, RHEL, openSUSE",
    bridge_format_pacman_desc: "Arch Linux 및 파생 배포판",
    bridge_download_started: "다운로드를 시작했습니다",
    bridge_download_failed: "다운로드를 시작하지 못했습니다. 다시 시도하세요.",
    bridge_support_help_desc: "설정 가이드와 자주 묻는 질문에 대한 답변",
    bridge_support_discord_desc: "팀과 다른 Aster 사용자에게 질문하세요",
    bridge_support_reddit_desc: "공지를 확인하고 토론에 참여하세요",
    bridge_support_github_desc: "소스 코드를 확인하고 문제를 신고하세요",
    bridge_all_platforms: "모든 플랫폼",
    bridge_upgrade_headline: "{{ plan }}(으)로 즐겨 쓰는 이메일 앱 사용하기",
    bridge_upgrade_benefit_clients:
      "그 밖의 거의 모든 이메일 앱도 지원합니다. IMAP과 SMTP를 지원하면 Aster Bridge에서 작동합니다.",
    bridge_upgrade_benefit_local:
      "로컬에서 실행되므로 메일이 암호화된 상태로 유지됩니다",
    bridge_upgrade_benefit_platforms:
      "Windows, macOS, Linux에서 사용할 수 있습니다",
    bridge_upgrade_benefit_cli: "서버용 명령줄 버전이 포함됩니다",
    bridge_cli_download_windows: "Windows 아카이브 다운로드",
    bridge_cli_download_macos: "macOS 아카이브 다운로드",
    bridge_cli_download_linux: "Linux 아카이브 다운로드",
    bridge_cli_install_hint:
      "사용 중인 플랫폼용 아카이브를 다운로드하고 압축을 푼 다음 바이너리를 PATH로 옮깁니다.",
    bridge_cli_install_hint_windows:
      "아카이브를 다운로드하고 압축을 푼 다음 폴더를 PATH에 추가합니다.",
    bridge_cli_copy_command: "설치 명령 복사",
    bridge_cli_shell_powershell: "PowerShell",
    bridge_cli_shell_terminal: "터미널",
    bridge_upgrade_summary:
      "Aster Bridge는 Star 및 모든 상위 요금제에 포함되어 있습니다.",
    bridge_cli_docs_link: "명령줄 가이드 읽기",
    bridge_cli_name: "명령줄",
    bridge_cli_desc:
      "창 없이 동일한 서버를 실행합니다. 서버에서도 SSH로도 사용할 수 있습니다.",
    bridge_cli_windows_link: "Windows",
    bridge_cli_macos_link: "macOS",
    bridge_cli_linux_link: "Linux (x86-64)",
    bridge_cli_linux_arm64_link: "Linux (ARM64)",
    bridge_macos_name: "macOS",
    bridge_macos_desc:
      "Apple 실리콘과 Intel Mac에서 모두 쓸 수 있는 유니버설 DMG를 내려받으세요.",
    bridge_macos_cta: "macOS용 다운로드",
    bridge_coming_soon: "곧 제공",
    bridge_info_link: "자세히 알아보기",
    bridge_popover_description:
      "컴퓨터에서 실행되는 가벼운 앱입니다. 메일을 로컬에서 복호화하고 표준 IMAP 및 SMTP로 제공하므로 어떤 메일 클라이언트든 연결할 수 있습니다.",
    bridge_installations: "연결된 설치",
    bridge_installations_description:
      "각 항목은 계정에 연결된 Bridge 앱입니다. 취소하면 해당 설치를 사용하는 모든 메일 클라이언트 연결이 끊깁니다.",
    bridge_installations_empty: "연결된 Bridge 설치가 없습니다.",
    bridge_revoke_title: "설치를 취소하시겠습니까?",
    bridge_revoke_message:
      "{{ name }}와 이를 사용하는 모든 메일 클라이언트가 연결 해제됩니다. Bridge를 다시 연결하면 재연결할 수 있습니다.",
    bridge_revoke_all_message:
      "모든 Bridge 설치와 이를 사용하는 메일 클라이언트가 연결 해제됩니다.",
    bridge_active_now: "현재 활성 중",
    bridge_support_title: "도움이 필요하신가요?",
    bridge_support_description:
      "메일 클라이언트로 Aster Bridge를 설정하는 데 도움을 받으세요.",
    bridge_support_help: "도움말 센터",
    bridge_support_discord: "Discord 커뮤니티",
    bridge_support_x: "X에서 팔로우",
    bridge_support_github: "GitHub",
    bridge_support_reddit: "Reddit",
    desktop_bridge_title: "데스크톱 메일 클라이언트",
    desktop_bridge_description_short: "컴퓨터용 Aster Bridge를 다운로드하세요.",
    desktop_bridge_description:
      "Thunderbird, Apple Mail, Outlook 또는 IMAP/JMAP 클라이언트와 함께 Aster를 사용하세요. Aster Bridge는 컴퓨터에서 실행되며 그곳에서 메일을 복호화한 뒤 메일 클라이언트로 전달합니다.",
    desktop_bridge_set_up: "{{ client }} 설정",
    desktop_bridge_install_hint:
      "Aster Bridge가 설치되어 실행 중이어야 합니다. 설정 > Bridge에서 다운로드하세요.",
    desktop_bridge_not_opened:
      "Aster Bridge가 열리지 않았습니다. 설치되어 실행 중인지 확인하거나 설정 > Bridge에서 다운로드하세요.",
    desktop_bridge_opening: "Aster Bridge를 여는 중...",
    desktop_bridge_upgrade_title: "좋아하는 메일 클라이언트 사용",
    desktop_bridge_upgrade_description:
      "Aster Bridge를 통해 Apple Mail, Thunderbird 또는 Outlook을 Aster에 연결하세요. Star 이상 플랜에서 이용 가능합니다.",
    desktop_bridge_upgrade_cta: "Star로 업그레이드",
    security_description: "개인정보 보호 및 보안 환경설정",
    notifications: "알림",
    notifications_denied_help:
      "브라우저가 알림을 차단하고 있습니다. 브라우저의 사이트 설정에서 켜세요.",
    preferences: "환경설정",
    compose: "작성",
    templates: "템플릿",
    feedback: "피드백",
    feedback_description: "개선할 수 있는 방법을 알려주세요",
    language: "언어",
    language_description: "선호하는 언어를 선택하세요",
    theme: "테마",
    theme_description: "선호하는 색상 구성을 선택하세요",
    theme_light: "라이트",
    theme_dark: "다크",
    theme_system: "시스템",
    color_theme: "색상 테마",
    color_theme_description: "앱에 사용할 사전 설정 색상 팔레트를 선택하세요",
    color_theme_default: "기본값",
    color_theme_purple: "퍼플",
    color_theme_green: "그린",
    color_theme_rose: "로즈",
    color_theme_orange: "오렌지",
    color_theme_teal: "틸",
    color_theme_indigo: "인디고",
    color_theme_amber: "앰버",
    color_theme_cyan: "시안",
    color_theme_slate: "슬레이트",
    color_theme_aster_blue: "Aster Blue",
    color_theme_lime: "라임",
    color_theme_fuchsia: "푸크시아",
    custom_theme_title: "커스텀 테마",
    custom_theme_description: "나만의 색상 팔레트를 만들어 기기에 저장하세요",
    custom_theme_colors_title: "테마 색상",
    custom_theme_color_label: "기본 색상",
    language_format_title: "언어 및 형식",
    custom_theme_active: "현재 적용됨",
    custom_theme_inactive: "색상을 선택하여 커스텀 테마를 적용하세요",
    custom_theme_role_accent: "강조색",
    custom_theme_role_accent_hover: "강조색(호버)",
    custom_theme_role_background: "배경",
    custom_theme_role_background_secondary: "배경(보조)",
    custom_theme_role_sidebar: "사이드바",
    custom_theme_role_text: "텍스트",
    custom_theme_role_text_secondary: "텍스트(보조)",
    custom_theme_role_border: "테두리",
    custom_theme_reset_role: "자동으로 재설정",
    custom_theme_reset_all: "모두 자동으로 재설정",
    font_choice_title: "글꼴",
    font_choice_description: "앱 전체에서 사용할 글꼴을 선택하세요",
    font_option_default: "Aster 기본 글꼴",
    font_option_system: "시스템 UI",
    writing_font_title: "작성 글꼴",
    writing_font_description:
      "메일을 작성할 때 보이는 글꼴입니다. 받는 사람에게 보이는 모습은 바뀌지 않습니다.",
    email_font_choice_title: "메일 글꼴",
    email_font_choice_description: "메일을 읽을 때 사용하는 글꼴",
    email_font_option_match_app: "앱과 동일",
    email_address: "이메일 주소",
    email_address_description: "기본 이메일 주소",
    display_name: "표시 이름",
    display_name_description: "수신자에게 표시되는 이름",
    signature: "서명",
    signature_description: "이메일 서명 설정",
    signature_disabled: "비활성화됨",
    signature_enabled: "활성화됨",
    signature_custom: "사용자 정의",
    custom_signature: "사용자 정의 서명",
    time_zone: "시간대",
    time_zone_description:
      "모든 기기에서 이메일 시간을 표시하는 데 사용할 시간대",
    time_zone_auto: "자동 (기기 시간대)",
    time_zone_search_placeholder: "도시 또는 지역 검색",
    time_zone_no_results: "일치하는 표준 시간대가 없습니다",
    time_zone_show_all: "모든 표준 시간대 표시",
    date_format: "날짜 형식",
    date_format_description: "날짜 표시 방식",
    calendar_invitations: "캘린더 초대",
    calendar_invitations_description:
      "초대를 캘린더에 추가할 시점을 선택하세요",
    calendar_invitations_when_responding: "응답할 때",
    calendar_invitations_on_open: "초대를 열 때",
    week_starts_on: "한 주의 시작 요일",
    week_starts_on_description:
      "날짜 선택기와 Aster Calendar에서 한 주가 시작되는 요일을 선택합니다",
    density: "밀도",
    density_description: "항목 간격 조정",
    density_comfortable: "편안함",
    density_compact: "컴팩트",
    auto_save_drafts: "임시 저장 메일 자동 저장",
    auto_save_drafts_description: "작성 중 자동으로 임시 저장합니다",
    desktop_notifications: "데스크톱 알림",
    desktop_notifications_description: "새 이메일에 대한 알림을 받습니다",
    email_notifications: "이메일 알림",
    email_notifications_description: "이메일 요약을 받습니다",
    sound: "소리",
    sound_description: "새 이메일에 대해 소리를 재생합니다",
    two_factor_auth: "2단계 인증",
    two_factor_auth_description: "추가 보안 계층을 추가합니다",
    encryption_keys: "암호화 키",
    encryption_keys_description: "암호화 키는 메모리에 안전하게 저장됩니다",
    end_to_end_encryption: "종단간 암호화",
    always_on: "항상 켜짐",
    your_encryption_key: "내 OpenPGP 키",
    key_fingerprint: "확인 코드",
    external_key_title: "내 OpenPGP 키 사용",
    external_key_description:
      "다른 앱에서 이미 사용하는 키를 가져옵니다. Aster Mail은 이 키로 암호화된 메일을 읽는 데 키를 사용하며, 키를 게시하면 Aster 외부 사용자도 키를 찾을 수 있습니다.",
    external_key_none: "가져온 키가 없습니다.",
    external_key_import: "키 가져오기",
    external_key_import_title: "OpenPGP 키 가져오기",
    external_key_import_description:
      "개인 키가 들어 있는 파일을 선택하세요. 키가 이 기기를 떠나기 전에 Aster Mail이 계정 키로 키를 암호화합니다.",
    external_key_file_label: "키 파일",
    external_key_choose_file: "파일 선택",
    external_key_passphrase_label: "키 암호",
    external_key_passphrase_hint:
      "키에 암호가 있으면 여기에 입력하세요. Aster Mail은 암호를 저장하지 않습니다.",
    external_key_check: "계속",
    external_key_review_title: "키 검토",
    external_key_review_description:
      "키를 가져오기 전에 다음 정보를 확인하세요.",
    external_key_algorithm: "알고리즘",
    external_key_expiry: "만료",
    external_key_never_expires: "만료되지 않음",
    external_key_expires_on: "{{date}}에 만료",
    external_key_expires_soon:
      "이 키는 {{date}}에 만료됩니다. 암호화된 메일을 계속 받으려면 키를 만든 앱에서 만료일을 연장한 다음 여기에서 키를 교체하세요.",
    external_key_expires_soon_short: "곧 만료",
    external_key_warning_rsa_2048:
      "이 키는 2048비트 RSA를 사용하므로 현재 권장 기준보다 낮습니다. 더 강력한 키를 만드는 것을 고려하세요.",
    external_key_changes_title: "Aster Mail이 키를 다음과 같이 변경합니다.",
    external_key_change_preferences:
      "발신자가 강력한 암호화를 사용하도록 알고리즘 기본 설정을 업데이트합니다.",
    external_key_change_user_id: "키에 {{address}}을(를) 추가합니다.",
    external_key_change_attributes: "키에 첨부된 사진을 제거합니다.",
    external_key_change_certifications: "다른 사람의 서명을 제거합니다.",
    external_key_change_user_ids_removed:
      "만료되었거나 폐기된 ID를 제거합니다.",
    external_key_change_subkeys_removed: "유효하지 않은 하위 키를 제거합니다.",
    external_key_replace_warning:
      "키를 교체하면 현재 키가 삭제됩니다. 이전 키로 암호화된 메일은 모든 기기에서 읽을 수 없게 됩니다.",
    external_key_imported: "키를 가져왔습니다",
    external_key_your_key: "가져온 키",
    external_key_published: "게시됨",
    external_key_not_published: "게시되지 않음",
    external_key_publish_label: "외부 발신자에게 게시",
    external_key_publish_description:
      "{{address}}을(를) 조회하는 Aster 외부 사용자는 이 키를 찾아 나에게 보내는 메일을 암호화하는 데 사용합니다.",
    external_key_stop_publishing: "게시 중지",
    external_key_published_toast: "키를 게시했습니다",
    external_key_unpublished_toast: "키 게시를 중지했습니다",
    external_key_replace: "키 교체",
    external_key_delete: "키 삭제",
    external_key_delete_title: "가져온 키를 삭제할까요?",
    external_key_delete_message:
      "외부 발신자가 이 키로 암호화한 메일은 모든 기기에서 읽을 수 없게 됩니다. 이 작업은 실행 취소할 수 없습니다.",
    external_key_deleted_toast: "키를 삭제했습니다",
    external_key_devices_not_ready:
      "일부 기기에서 아직 이 키를 사용할 수 없습니다. 해당 기기에서 Aster Mail을 업데이트한 다음 다시 시도하세요.",
    external_key_device_row: "{{platform}}, 마지막 활동 {{date}}",
    external_key_needs_reimport:
      "Aster Mail이 이 기기에서 가져온 키를 열 수 없습니다. 이 키로 암호화된 메일을 계속 읽으려면 키를 다시 가져오세요.",
    external_key_needs_upgrade:
      "내 키를 가져오려면 먼저 비밀번호를 변경하세요. 비밀번호를 변경하면 계정이 이 기능에 필요한 키 형식으로 업그레이드됩니다.",
    external_key_open_password_settings: "비밀번호 설정 열기",
    external_key_export_public: "공개 키 내보내기",
    external_key_device_android: "Android",
    external_key_device_ios: "iOS",
    external_key_device_desktop: "데스크톱 앱",
    external_key_device_web: "웹",
    external_key_device_bridge: "Aster Bridge",
    external_key_device_other: "기타 기기",
    external_key_uid_mismatch:
      "이 키에는 {{address}}이(가) 포함되어 있지 않아 게시되지 않았습니다. 게시하려면 키를 만든 앱에서 이 주소가 포함된 사용자 ID를 추가한 다음 키를 다시 가져오세요.",
    external_key_error_unreadable:
      "Aster Mail이 이 파일을 읽을 수 없습니다. OpenPGP 개인 키가 들어 있는 파일을 선택하세요.",
    external_key_error_read_file:
      "Aster Mail이 이 파일을 열 수 없습니다. 다시 시도하세요.",
    external_key_error_not_private:
      "이 파일에는 공개 키가 들어 있습니다. 개인 키가 들어 있는 파일을 선택하세요.",
    external_key_error_unsupported_version:
      "Aster Mail은 이 키 버전을 지원하지 않습니다. 버전 4 키를 사용하세요.",
    external_key_error_unsupported_algorithm:
      "Aster Mail은 RSA 및 Curve25519 키를 지원합니다. 이 키는 다른 알고리즘을 사용합니다.",
    external_key_error_weak_rsa:
      "이 RSA 키는 2048비트보다 짧습니다. 더 강력한 키를 사용하세요.",
    external_key_error_stub_key:
      "이 키에는 개인 부분이 모두 들어 있지 않습니다. 스마트 카드에 보관하는 경우 전체 사본을 내보내세요.",
    external_key_error_passphrase_required:
      "이 키에는 암호가 있습니다. 계속하려면 암호를 입력하세요.",
    external_key_error_wrong_passphrase: "암호가 올바르지 않습니다.",
    external_key_error_expired:
      "이 키는 만료되었습니다. 키를 만든 앱에서 만료일을 연장한 다음 다시 가져오세요.",
    external_key_error_revoked: "이 키는 폐기되어 가져올 수 없습니다.",
    external_key_revocation_saved:
      "폐기가 저장되었습니다. 이제 키가 게시되지 않습니다.",
    external_key_error_invalid_signature:
      "이 키의 자체 서명이 유효하지 않습니다.",
    external_key_error_weak_signature:
      "이 키는 약한 해시 알고리즘으로 서명되었습니다. SHA-256 이상으로 다시 서명하세요.",
    external_key_error_no_encryption_subkey:
      "이 키에는 메일을 암호화할 수 있는 하위 키가 없습니다.",
    external_key_error_fingerprint_changed:
      "Aster Mail은 지문을 변경하지 않고는 이 키를 준비할 수 없습니다. 다른 키를 사용해 보세요.",
    external_key_error_exists:
      "이미 가져온 키가 있습니다. 다른 키를 사용하려면 교체하세요.",
    external_key_error_generic: "문제가 발생했습니다. 다시 시도하세요.",
    key_publish_step_up_title: "비밀번호 확인",
    key_publish_step_up_renewal_description:
      "암호화 키가 갱신되었습니다. 다른 사람이 암호화된 메일을 보낼 수 있도록 새 키를 게시하려면 비밀번호를 입력하세요.",
    key_publish_step_up_external_description:
      "다른 사람이 키를 찾을 수 있도록 게시하려면 비밀번호를 입력하세요.",
    key_publish_step_up_repair_description:
      "계정 ID 키를 업데이트하고 키 새로 고침을 완료하려면 암호를 입력하세요.",
    protection_change_step_up_description:
      "이 변경을 적용하려면 비밀번호를 확인하세요.",
    key_publish_step_up_confirm: "키 게시",
    external_key_error_step_up:
      "키를 게시하려면 비밀번호를 확인한 후 다시 시도하세요.",
    external_key_error_file_too_large:
      "이 파일은 1MB보다 큽니다. 키만 들어 있는 파일을 선택하세요.",
    external_key_error_rsa_too_large:
      "이 RSA 키는 4096비트보다 깁니다. Aster Mail은 최대 4096비트의 RSA 키를 지원합니다.",
    external_key_error_invalid_key_material:
      "이 키의 개인 부분이 공개 부분과 일치하지 않아 파일이 손상되었을 수 있습니다. 키를 새로 내보낸 다음 다시 시도하세요.",
    external_key_error_no_user_id:
      "이 키에 유효한 사용자 ID가 없습니다. 키를 만든 앱에서 사용자 ID를 추가한 다음 다시 가져오세요.",
    external_key_error_aster_key:
      "Aster Mail이 계정용으로 만든 키입니다. 다른 앱에서 만든 키를 가져오세요.",
    external_key_error_bad_challenge:
      "확인 요청이 만료되었습니다. 다시 시도하세요.",
    external_key_error_bad_signature:
      "Aster Mail에서 이 키가 사용자의 키인지 확인하지 못했습니다. 올바른 키 파일을 선택했는지 확인한 다음 다시 시도하세요.",
    external_key_error_not_available:
      "이 계정에서는 직접 만든 키를 가져올 수 없습니다.",
    external_key_error_account_changed:
      "키를 저장하는 동안 계정이 바뀌었습니다. 사용할 계정으로 돌아간 다음 다시 시도하세요.",
    external_key_error_key_changed:
      "가져온 키가 다른 기기에서 변경되었습니다. 이 창을 닫고 다시 시도하세요.",
    external_key_error_stop_publishing:
      "Aster Mail에서 키 게시를 중지하지 못했습니다. 다시 시도하세요.",
    external_key_revocation_confirm_title: "폐기된 키를 저장하시겠습니까?",
    external_key_revocation_confirm_message:
      "이 파일은 가져온 키를 폐기합니다. 저장하면 Aster Mail이 키 게시를 중지하며, 다른 사람이 이 키로 새 메일을 암호화해 보낼 수 없습니다. 이미 받은 메일은 계속 읽을 수 있습니다.",
    external_key_revocation_confirm: "폐기 저장",
    external_key_loading: "키 설정을 불러오는 중",
    external_key_expired_short: "만료됨",
    info_fingerprint_title: "이 코드는 무엇인가요?",
    info_fingerprint_description:
      "암호화 키로 만들어진 짧은 코드입니다. 메일을 주고받는 상대방이 이 코드를 자신의 코드와 비교했을 때 일치하면, 두 사람 모두 메시지가 비공개이며 조작되지 않았음을 확신할 수 있습니다.",
    info_active_key_title: "활성 키",
    info_active_key_description:
      "Aster는 이 키로 이메일을 암호화하고 서명합니다. 이전 키도 저장되므로 예전 메시지를 계속 읽을 수 있습니다.",
    copy_fingerprint: "확인 코드 복사",
    copy_public_key: "공개 키 복사",
    view_public_key: "공개 키 보기",
    failed_download_codes:
      "복구 코드를 다운로드할 수 없습니다. 다시 시도하세요.",
    export_keys: "키 및 복구 코드 내보내기",
    recovery_codes: "복구 코드",
    changes_saved_automatically: "변경 사항이 자동으로 저장됩니다",
    reset: "초기화",
    behavior: "동작",
    behavior_description: "앱 동작 방식을 맞춤 설정합니다",
    developer: "개발자",
    developer_description: "개발 도구 및 디버깅 정보",
    updates: "업데이트",
    updates_description: "앱 업데이트를 확인하고 자동 업데이트를 설정합니다",
    updates_check_now: "업데이트 확인",
    updates_checking: "업데이트 확인 중...",
    updates_up_to_date: "최신 버전을 사용 중입니다",
    updates_check_failed:
      "업데이트를 확인하지 못했습니다. 잠시 후에 다시 시도하세요.",
    updates_install_failed:
      "업데이트를 설치할 수 없습니다. 다시 시도하거나 astermail.org/download에서 최신 버전을 다운로드하세요.",
    updates_available: "업데이트 가능: {{version}}",
    updates_current_version: "현재 버전: {{version}}",
    updates_install_and_restart: "설치 후 재시작",
    updates_installing: "업데이트 다운로드 중... {{percent}}%",
    updates_downloading: "업데이트 다운로드 중...",
    updates_last_checked: "마지막 확인: {{when}}",
    updates_never_checked: "확인한 적 없음",
    updates_auto_label: "업데이트 자동 확인",
    updates_auto_description:
      "Aster Mail이 새 버전을 찾아 설치할 수 있을 때 알려줍니다.",
    updates_release_notes: "릴리스 노트",
    updates_banner_title: "Aster Mail {{version}}을 사용할 수 있습니다",
    updates_banner_action: "지금 설치",
    updates_unsupported: "업데이트는 운영 체제 또는 브라우저에서 관리합니다",
    updates_dismiss: "나중에",
    updates_card_preparing: "업데이트 준비 중",
    updates_card_preparing_detail: "다운로드 시작 중",
    updates_card_downloading: "Aster Mail {{version}} 다운로드 중",
    updates_card_size: "{{downloaded}} / {{total}}",
    updates_card_installing: "업데이트 설치 중",
    updates_card_installing_detail: "Aster Mail이 곧 다시 시작됩니다.",
    updates_card_failed: "업데이트를 설치하지 못했습니다",
    updates_card_failed_detail: "연결을 확인한 후 다시 시도하세요.",
    updates_card_available_detail:
      "설치를 완료하기 위해 Aster Mail이 다시 시작됩니다.",
    updates_time_left_moment: "거의 완료됨",
    updates_time_left_seconds: "약 {{seconds}}초 남음",
    updates_time_left_minutes: "약 {{minutes}}분 남음",
    updates_try_again: "다시 시도",
    updates_whats_new: "새로운 기능",
    billing: "결제",
    billing_description: "구독 및 결제 방법을 관리합니다",
    undo_send: "보내기 취소",
    undo_send_description:
      "이메일이 발송되기 전에 지연 시간을 설정해 보내기를 취소할 수 있습니다",
    blocked: "차단됨",
    blocked_description: "차단된 발신자를 관리합니다",
    accessibility: "접근성",
    encryption: "암호화",
    aliases_and_domains: "별칭 및 도메인",
    ghost_aliases: "고스트 별칭",
    snooze: "다시 알림",
    mail_management: "메일 관리",
    change_appearance: "Aster의 외관을 변경합니다",
    security_settings: "보안 설정",
    login_alerts_sessions_title: "로그인 알림 및 세션",
    manage_security_description: "계정 보안 및 인증 환경설정을 관리합니다",
    session_timeout: "세션 시간 초과",
    session_timeout_disabled: "세션 시간 초과가 비활성화되어 있습니다",
    timeout_duration: "시간 초과 기간",
    timeout_logout_description:
      "이 기간 동안 활동이 없으면 로그아웃되며 다시 로그인해야 합니다.",
    login_alerts: "로그인 알림",
    login_alerts_description: "계정에 새로운 로그인이 있으면 알림을 받습니다",
    recent_sign_ins: "최근 로그인",
    no_sign_in_history: "아직 로그인 기록이 없습니다",
    external_link_warnings: "외부 링크 경고",
    unsubscribe_confirm: "수신 거부 확인",
    unsubscribe_confirm_enabled: "발신자의 수신 거부 페이지를 열기 전에 확인",
    unsubscribe_confirm_disabled: "수신 거부 페이지가 확인 없이 열립니다",
    external_link_warning_enabled:
      "이메일의 외부 링크를 열기 전에 경고를 표시합니다",
    external_link_warning_disabled: "확인 없이 링크가 바로 열립니다",
    ipfs_attachment_storage: "IPFS 첨부 파일 저장소",
    ipfs_enabled_description:
      "첨부 파일이 Aster의 비공개 IPFS 저장소에 저장됩니다",
    ipfs_disabled_description:
      "첨부 파일을 Aster의 비공개 IPFS 저장소에 저장합니다",
    forward_secrecy: "전방 비밀성",
    forward_secrecy_disable_title: "순방향 비밀성을 끌까요?",
    forward_secrecy_disable_message:
      "새 메시지에 순환 키가 더 이상 사용되지 않으므로, 나중에 유출된 키로 더 많은 메일이 열릴 수 있습니다. 언제든지 다시 켤 수 있습니다.",
    login_alerts_disable_title: "로그인 알림을 끌까요?",
    login_alerts_disable_message:
      "새 기기가 계정에 로그인할 때 이메일을 받지 않게 됩니다.",
    turn_off_action: "끄기",
    forward_secrecy_enabled_description: "키가 {{frequency}}마다 교체됩니다",
    forward_secrecy_disabled_description:
      "보안 강화를 위해 자동으로 암호화 키를 교체합니다",
    forward_secrecy_setup_failed:
      "순방향 비밀성을 켜지 못했습니다. 연결을 확인하고 다시 시도하세요.",
    current_key_status: "현재 키 상태",
    age: "경과 시간",
    fingerprint: "지문",
    pgp_key_checking: "PGP 키를 확인하는 중...",
    pgp_key_found: "PGP 키를 찾았습니다",
    pgp_key_not_found: "등록된 PGP 키가 없습니다",
    pgp_key_discovered_via: "{source}을(를) 통해 발견됨",
    key_rotation_interval: "키 교체 주기",
    key_history_limit: "키 기록 제한",
    key_history_description:
      "이전 이메일을 복호화하기 위해 이전 키가 보관됩니다. 전체 기록을 위해 무제한으로 설정하세요.",
    rotate_keys_now: "지금 키 교체",
    rotate_keys_description:
      "수동으로 암호화 키를 교체합니다. 이전 이메일은 계속 읽을 수 있습니다.",
    rotate_keys_button: "교체",
    password: "비밀번호",
    change_password: "비밀번호 변경",
    change_password_description: "계정 비밀번호를 변경합니다",
    password_last_updated: "마지막 업데이트: {{date}}",
    current_password: "현재 비밀번호",
    new_password: "새 비밀번호",
    confirm_new_password: "새 비밀번호 확인",
    enter_current_password: "현재 비밀번호 입력",
    enter_new_password: "새 비밀번호 입력",
    confirm_new_password_placeholder: "새 비밀번호 확인",
    passwords_do_not_match: "비밀번호가 일치하지 않습니다",
    password_min_length: "비밀번호는 최소 8자 이상이어야 합니다",
    password_max_length: "비밀번호는 128자 미만이어야 합니다",
    user_not_found: "사용자를 찾을 수 없습니다",
    session_expired_sign_in: "세션이 만료되었습니다. 다시 로그인하세요.",
    current_password_incorrect: "현재 비밀번호가 올바르지 않습니다",
    failed_change_password: "비밀번호를 변경할 수 없습니다. 다시 시도하세요.",
    plan_badge_star: "Star",
    plan_badge_nova: "Nova",
    plan_badge_supernova: "Supernova",
    plan_badge_aria: "{{plan}} 구독자",
    plan_badge_thanks: "{{plan}} 구독자가 되어 주셔서 감사합니다.",
    alias_reencrypt_failed:
      "별칭 중 하나를 안전하게 재암호화할 수 없어 비밀번호가 변경되지 않았습니다. 해당 별칭을 제거한 후 다시 시도하거나 지원팀에 문의하세요.",
    contact_reencrypt_failed:
      "연락처 중 하나를 안전하게 재암호화할 수 없어 비밀번호가 변경되지 않았습니다. 해당 연락처를 제거한 후 다시 시도하거나 지원팀에 문의하세요.",
    password_change_client_upgrade_required:
      "이 버전의 Aster Mail에서는 비밀번호를 변경할 수 없습니다. 최신 버전으로 업데이트한 다음 다싈 시도해 주세요.",
    password_change_reencryption_incomplete:
      "일부 별칭의 재암호화가 완료되지 않아 비밀번호가 변경되지 않았습니다. 다시 시도하고, 계속 발생하면 지원팀에 문의해 주세요.",
    password_change_fingerprint_mismatch:
      "이 세션은 다른 네트워크 또는 브라우저에서 시작되었으므로 Aster Mail이 비밀번호를 변경하지 않았습니다. 비밀번호를 변경하려면 로그아웃한 후 다시 로그인하고 시도해 주세요.",
    password_change_identity_continuity_required:
      "변경하면 이전 메시지에 필요한 암호화 키가 제거되므로 Aster Mail이 비밀번호를 변경하지 않았습니다. 다시 시도하려면 로그아웃한 후 다시 로그인하고 비밀번호를 변경해 주세요.",
    password_change_data_not_carried:
      "암호화된 데이터 일부를 옮기지 못해 Aster Mail에서 비밀번호를 변경하지 않았습니다. 손실된 데이터는 없습니다. 다시 시도하려면 로그아웃한 뒤 다시 로그인하고 비밀번호를 변경하세요.",
    password_change_vault_changed:
      "비밀번호를 변경하는 동안 다른 기기에서 암호화 키가 변경되어 Aster Mail이 비밀번호를 변경하지 않았습니다. 다시 시도하세요.",
    password_change_code_hint:
      "선택 사항입니다. 승인된 Guard 기기에서 인증 앱 코드를 입력하면 변경 사항이 보류되지 않고 바로 적용됩니다.",
    password_change_vault_out_of_date:
      "다른 기기에서 비밀번호가 변경되어 이 세션은 최신 상태가 아닙니다. 비밀번호를 변경하려면 로그아웃한 후 현재 비밀번호로 다시 로그인해 주세요.",
    update_password: "비밀번호 업데이트",
    updating: "업데이트 중...",
    password_change_encrypted_data_warning:
      "비밀번호를 변경하면 라벨, 서명, 템플릿이 재암호화됩니다. 이 과정 중 연결이 끊기면 해당 데이터는 복구할 수 없습니다.",
    password_change_background_reencrypt_failed:
      "비밀번호가 변경되었지만 보낸 메일과 설정 일부가 다시 암호화되지 않았습니다. 메일이나 설정이 읽힐 수 없는 상태라면 고객 지원에 문의하세요.",
    previous_password: "이전 비밀번호",
    password_change_sent_mail_locked:
      "비밀번호가 변경되었습니다. 보낸 이메일 {{count}}개가 이전 비밀번호로 암호화되어 있어 업데이트되지 않았습니다. 잠금 해제하려면 받은편지함 상단 배너에서 데이터 복구를 선택하세요.",
    password_changed_signing_out: "비밀번호가 변경되었습니다. 로그아웃 중...",
    password_changed_success: "비밀번호를 변경했습니다",
    session_security: "세션 보안",
    browsers_and_devices: "브라우저 및 기기",
    session_privacy_description:
      "개인정보 보호를 위해 세션 세부 정보나 기기 정보를 추적하지 않습니다",
    sign_out_everywhere: "다른 모든 곳에서 로그아웃",
    signing_out: "로그아웃 중...",
    sign_out_description: "다른 모든 기기와 브라우저에서 로그아웃됩니다",
    sign_out_everywhere_confirm:
      "다른 모든 곳에서 로그아웃할까요? 다른 모든 활성 세션이 종료됩니다.",
    sign_out_everywhere_success: "다른 세션 {{count}}개에서 로그아웃됨",
    failed_sign_out: "다른 세션을 로그아웃할 수 없습니다. 다시 시도하세요.",
    active_now: "현재 활성",
    minutes_ago: "{{count}}분 전",
    hours_ago: "{{count}}시간 전",
    days_ago: "{{count}}일 전",
    this_device: "현재 기기",
    signed_in_date: "{{date}}에 로그인",
    sign_out: "로그아웃",
    sign_out_all_other: "다른 모든 세션 로그아웃",
    sign_out_session_confirm: "이 세션을 로그아웃할까요?",
    no_active_sessions: "활성 세션이 없습니다",
    failed_load_sessions: "세션을 불러오지 못했습니다. 다시 시도하세요.",
    failed_load_security_status:
      "보안 설정을 불러오지 못했습니다. 다시 시도하세요.",
    load_more_sessions: "{{count}}개 세션 더 불러오기",
    two_fa_enabled: "활성화됨 (백업 코드 {{count}}개 남음)",
    two_fa_add_security: "2FA로 추가 보안 계층을 추가하세요",
    basics_section_title: "기본",
    two_step_verification: "2단계 인증",
    two_step_verification_description:
      "비밀번호 외에 인증 코드를 요구하는 것을 권장합니다.",
    authenticator_app: "2FA 인증 앱",
    enable_2fa: "2FA 활성화",
    setup_2fa: "설정",
    notifications_configure: "알림을 받는 방법과 시기를 설정합니다",
    notifications_enabled: "알림 활성화됨",
    notifications_blocked: "알림 차단됨",
    notifications_not_supported: "지원되지 않음",
    permission_required: "권한 필요",
    notifications_enabled_description:
      "새 이메일에 대한 데스크톱 알림을 받습니다",
    notifications_blocked_description: "브라우저 설정에서 알림을 활성화하세요",
    notifications_unsupported_description:
      "브라우저가 알림을 지원하지 않습니다",
    permission_required_description: "알림을 받으려면 권한을 부여하세요",
    channels: "채널",
    desktop: "데스크톱",
    show_desktop_notifications: "데스크톱 알림 표시",
    blocked_by_browser: "브라우저에 의해 차단됨",
    blocked_by_os: "시스템 알림 설정에서 켜세요",
    open_system_notification_settings: "설정 열기",
    sound_new_notifications: "새 알림에 대해 소리 재생",
    badge_count_setting: "읽지 않음 배지",
    badge_count_setting_description:
      "앱 아이콘에 읽지 않은 메일 수를 표시합니다",
    push: "푸시",
    push_subscribe_failed:
      "알림이 켜져 있지만 백그라운드 전송을 설정하지 못했습니다. Aster Mail이 열려 있는 동안에만 알림을 받습니다.",
    push_notifications_description: "모바일에서 푸시 알림을 받습니다",
    events: "이벤트",
    new_emails: "새 이메일",
    new_email_description: "새 이메일을 받을 때",
    replies: "답장",
    replies_description: "누군가가 이메일에 답장할 때",
    toast_position: "알림 위치",
    toast_position_description: "알림 팝업이 화면에 표시되는 위치",
    toast_position_top: "위쪽",
    toast_position_top_right: "오른쪽 위",
    toast_position_middle: "중앙",
    toast_position_bottom_right: "오른쪽 아래",
    toast_position_top_left: "왼쪽 위",
    toast_position_bottom_left: "왼쪽 아래",
    toast_duration: "알림 표시 시간",
    toast_duration_description: "알림이 화면에 표시되는 시간",
    toast_duration_default: "기본 (2초)",
    toast_duration_long: "길게 (5초)",
    toast_duration_longer: "더 길게 (10초)",
    toast_duration_longest: "가장 길게 (20초)",
    notification_content: "표시 내용",
    notification_content_description:
      "새 이메일 알림에 표시할 내용을 선택하세요",
    notification_content_full: "보낸 사람 및 제목",
    notification_content_sender: "보낸 사람만",
    notification_content_hidden: "보낸 사람과 제목 숨김",
    send_test_notification: "테스트 알림 보내기",
    test_notification_blocked: "테스트하려면 데스크톱 알림을 켜세요.",
    quiet_hours: "방해 금지 시간",
    enable_quiet_hours: "방해 금지 시간 활성화",
    mute_notifications_description: "설정된 시간 동안 알림을 음소거합니다",
    from: "시작",
    to: "종료",
    behavior_shortcuts: "동작 및 단축키",
    mark_as_read: "읽음으로 표시",
    mark_as_read_description: "이메일을 읽음으로 표시할 시점",
    emails_per_page: "페이지당 이메일 수",
    emails_per_page_description:
      "받은편지함, 보관함 및 기타 폴더에서 페이지당 표시되는 이메일 수",
    continuous_scrolling: "연속 스크롤",
    continuous_scrolling_description:
      "페이지로 나누어 표시하는 대신 스크롤할 때 메일을 더 불러옵니다",
    immediately: "즉시",
    after_1_second: "1초 후",
    after_3_seconds: "3초 후",
    never_manual: "사용 안 함 (수동만)",
    auto_advance: "보관 또는 삭제 후",
    reactions_enabled: "반응",
    reactions_enabled_description:
      "이모지로 메시지에 반응하고 다른 사람의 반응을 볼 수 있습니다",
    auto_advance_description:
      "읽고 있는 이메일을 보관하거나 삭제한 후 열 이메일",
    auto_advance_next: "다음 이메일로 이동",
    auto_advance_previous: "이전 이메일로 이동",
    auto_advance_back: "이메일 목록으로 돌아가기",
    reading_pane_position: "읽기 창 위치",
    reading_pane_description: "이메일 미리보기를 표시할 위치",
    right_side: "오른쪽",
    bottom: "하단",
    hidden_click_to_open: "숨김 (클릭하여 열기)",
    default_reply: "기본 답장",
    default_reply_description: "이메일에 답장할 때 기본 작업",
    reply_to_sender: "발신자에게 답장",
    reply_to_all: "전체 답장",
    force_dark_mode_emails: "이메일 다크 모드 강제",
    force_dark_mode_emails_description:
      "Aster가 다크 테마를 사용하는 동안 이메일의 원래 스타일을 무시하고 다크 모드로 이메일 콘텐츠를 렌더링합니다",
    translation: "번역",
    translate_incoming: "받은 메일 번역",
    translate_incoming_description:
      "다른 언어로 작성된 메시지를 기기에서 번역합니다.",
    translate_incoming_info:
      "번역은 자체 호스팅 모델을 사용하여 전적으로 기기에서 실행됩니다. 읽는 내용은 번역 서비스로 전송되지 않습니다.",
    translate_off: "끄기",
    translate_ask: "매번 확인",
    translate_always: "항상 번역",
    translate_my_languages: "읽는 언어",
    translate_my_languages_description:
      "이미 읽을 수 있는 언어입니다. '매번 확인' 모드에서는 Aster가 이 언어의 번역을 제안하지 않습니다. '항상 번역' 모드에서도 그대로 두려면 '번역하지 않을 언어'에 추가하세요.",
    translate_never_languages: "번역하지 않을 언어",
    translate_never_languages_description:
      "이 언어의 메일은 어떤 모드에서도 번역하지 않습니다.",
    translate_add_language: "언어 추가",
    translate_auto_detected: "기기에서 자동 감지됨",
    translate_confirm_title: "번역을 켤까요?",
    translate_confirm_description:
      "Aster는 기기에서 메일을 번역하므로 읽는 내용이 번역 서비스로 전송되지 않습니다. 어떤 언어에서 처음 번역할 때 Aster가 20~55MB 크기의 언어 팩을 다운로드해 이 기기에 보관합니다. 언제든지 팩을 제거할 수 있습니다.",
    translate_confirm_enable: "켜기",
    translation_packs: "다운로드한 언어 팩",
    translation_packs_description:
      "언어 팩은 이 기기에 저장됩니다. 공간을 확보하려면 팩을 제거하세요. 해당 언어를 다시 번역할 때 Aster가 다시 다운로드합니다.",
    translation_packs_empty: "아직 다운로드한 언어 팩이 없습니다.",
    translation_packs_total: "이 기기에서 {{size}} 사용 중",
    translation_packs_remove: "제거",
    translation_packs_remove_all: "모두 제거",
    translation_packs_unavailable:
      "이 브라우저는 언어 팩을 저장할 수 없으므로 Aster가 번역할 때마다 다운로드합니다.",

    block_external_content: "외부 콘텐츠 차단",
    block_external_content_description:
      "로드하기 전까지 외부 콘텐츠를 차단합니다",
    blocking_mode: "차단 모드",
    blocking_mode_description: "차단할 외부 콘텐츠를 선택합니다",
    trackers_only: "추적기만",
    images_only: "이미지만",
    images_and_trackers: "이미지 및 추적기",
    enable_undo_send: "보내기 취소 활성화",
    sent_mail: "보낸 메일",
    save_sent_copies: "보낸 메일 저장",
    save_sent_copies_description:
      "보낸 모든 메시지의 사본을 보낸 편지함에 보관합니다. 이 옵션을 끄면 Aster Mail은 메시지가 전달된 후 사본을 보관하지 않습니다.",
    save_sent_copies_failed:
      "보낸 메일 설정을 업데이트할 수 없습니다. 다시 시도하세요.",
    undo_send_delay_description:
      "필요 시 취소할 수 있도록 이메일 전송을 지연합니다",
    cancellation_period: "취소 기간",
    cancellation_period_description:
      "보낸 이메일을 취소할 수 있는 시간 ({{min}}-{{max}}초)",
    protected_folders: "보호된 폴더",
    protected_folders_description: "비밀번호로 보호된 폴더의 동작을 설정합니다",
    folder_lock_mode: "폴더 잠금 모드",
    folder_lock_mode_description: "보호된 폴더를 잠글 시점을 선택합니다",
    lock_mode_session: "세션 동안 잠금 해제",
    lock_mode_on_leave: "떠날 때 잠금",
    auto_save_recipients_to_contacts: "최근 수신자를 연락처에 자동 저장",
    auto_save_recipients_to_contacts_description:
      "보내는 이메일 주소를 자동으로 연락처에 추가합니다",
    confirmations: "확인",
    confirm_actions_description: "다음 작업 전에 확인을 요청합니다",
    confirm_delete: "삭제 확인",
    confirm_delete_description: "이메일을 휴지통으로 이동하기 전에 확인합니다",
    confirm_permanent_delete: "영구 삭제 확인",
    confirm_permanent_delete_description:
      "이메일을 영구 삭제하기 전에 확인합니다",
    confirm_archive: "보관 확인",
    confirm_archive_description: "이메일을 보관하기 전에 확인합니다",
    confirm_spam: "스팸 확인",
    confirm_spam_description: "이메일을 스팸으로 표시하기 전에 확인합니다",
    advanced: "고급",
    advanced_description: "고급 사용자를 위한 설정",
    developer_mode: "개발자 모드",
    developer_mode_description:
      "빌드 정보, 암호화 상태 및 디버그 도구가 있는 개발자 탭을 표시합니다",
    launch_at_login: "로그인할 때 Aster Mail 열기",
    launch_at_login_description:
      "컴퓨터에 로그인하면 Aster Mail이 시작되므로 앱을 먼저 열지 않아도 새 메일이 도착합니다.",
    start_minimized: "최소화 상태로 시작",
    start_minimized_description:
      "로그인할 때 열린 Aster Mail은 창 없이 백그라운드에서 실행됩니다. 열려면 알림 영역이나 메뉴 막대에서 아이콘을 클릭하세요.",
    launch_at_login_move_to_applications:
      "로그인할 때 Aster Mail을 열려면 먼저 응용 프로그램 폴더로 옮기세요.",
    launch_at_login_reason:
      "새 메일을 백그라운드에서 받기 위해 로그인할 때 Aster Mail을 엽니다.",
    close_to_tray: "창을 닫아도 계속 실행",
    close_to_tray_description:
      "Aster Mail이 알림 영역에 남아 새 메일을 계속 받습니다. 창을 닫을 때 종료하려면 끄세요.",
    hide_dock_on_close: "창을 닫으면 Dock에서 숨기기",
    hide_dock_on_close_description:
      "창을 닫으면 Aster Mail이 Dock과 앱 전환기에서 사라지고 메뉴 막대에서 계속 실행됩니다. 다시 열려면 메뉴 막대의 아이콘을 클릭하세요.",
    download_location: "다운로드 위치",
    download_location_description:
      "다운로드한 파일을 저장할 폴더를 선택합니다.",
    download_location_change: "변경",
    download_location_reset: "재설정",
    download_location_changed: "이제 다운로드가 선택한 폴더에 저장됩니다.",
    download_location_reset_done: "이제 다운로드가 다운로드 폴더에 저장됩니다.",
    download_location_unwritable:
      "이 폴더에는 다운로드를 저장할 수 없습니다. 다른 폴더를 선택하세요.",
    download_location_unavailable:
      "이 폴더를 사용할 수 없으므로 다시 사용할 수 있을 때까지 다운로드가 다운로드 폴더에 저장됩니다.",
    time_format: "시간 형식",
    time_format_description: "시간 표시 방식을 선택합니다",
    twelve_hours: "12시간",
    twenty_four_hours: "24시간",
    email_view_mode: "이메일 보기 모드",
    email_view_description: "이메일을 클릭했을 때 여는 방식을 선택합니다",
    popup: "팝업",
    popup_description: "크기 조절 및 이동 가능한 팝업으로 엽니다",
    close_popup_on_outside_click: "바깥쪽을 클릭하여 팝업 닫기",
    close_popup_on_outside_click_description:
      "이메일이 팝업으로 열려 있을 때 팝업 바깥 아무 곳이나 클릭하면 팝업이 닫힙니다",
    open_popup_maximized: "팝업을 전체 화면으로 열기",
    open_popup_maximized_description:
      "이메일이 팝업으로 열릴 때 팝업이 화면 전체를 채웁니다",
    split_view: "분할 보기",
    split_view_description: "이메일 목록과 미리보기를 나란히 표시합니다",
    full_page: "전체 페이지",
    full_page_description: "받은 편지함 목록 없이 전체 너비로 이메일을 엽니다",
    thread_count_position: "스레드 수 배지 위치",
    thread_count_position_description:
      "발신자 이름을 기준으로 스레드 수 배지가 표시될 위치를 선택하세요",
    thread_count_left: "발신자 왼쪽",
    thread_count_right: "발신자 오른쪽",
    compose_window_mode: "작성 창 모드",
    compose_window_mode_description:
      "작성 창이 기본적으로 열리는 방식을 선택하세요",
    compose_mode_default: "기본 - 플로팅 팝업",
    compose_mode_fullscreen: "항상 전체 화면",
    compose_mode_minimized: "최소화로 시작",
    default_sender_group: "보내기",
    default_sender_group_description: "새 메일을 보낼 주소를 선택하세요.",
    default_sender_title: "기본 보내는 주소",
    default_sender_description:
      "새 메일은 이 주소에서 시작합니다. 답장에는 메일을 받은 주소를 사용합니다.",
    default_sender_no_addresses: "다른 주소 없음",
    default_sender_summary: "Used when you start a new message.",
    default_sender_info_title: "How your sender address is chosen",
    default_sender_info_description:
      "New messages start from the address you pick here. You can still change it in the From field while you write. When you reply, Aster uses the address the message was sent to, so your reply comes from the address the sender wrote to.",
    display_address_title: "표시 주소",
    display_address_description: "계정에 별칭이나 도메인 주소를 표시합니다.",
    display_address_info:
      "계정에 표시할 별칭이나 도메인 주소를 선택합니다. 로그인은 계속 Aster 주소로 합니다. Supernova 및 Family 요금제에서 사용할 수 있습니다.",
    display_address_no_addresses:
      "표시 주소를 선택하려면 별칭이나 맞춤 도메인 주소를 추가하세요.",
    display_address_locked_description:
      "Supernova 및 Family 요금제에서 사용할 수 있습니다.",
    display_address_owner_only:
      "Family 요금제 소유자만 표시 주소를 선택할 수 있습니다.",
    compose_defaults_title: "기본 서식",
    compose_defaults_description:
      "새 메시지, 답장, 전달을 쓰기 시작할 때의 모양을 선택하세요.",
    compose_default_font_size: "기본 글자 크기",
    compose_default_font_size_description:
      "새 메시지가 이 크기로 시작합니다. 작성하는 중에도 크기를 변경할 수 있습니다.",
    compose_default_font_color: "기본 글자 색",
    compose_default_font_color_description:
      "새 메시지가 이 색으로 시작합니다. 앱 테마를 따르려면 테마 기본값을 선택하세요.",
    compose_default_font_color_picker_label: "기본 글자 색 선택",
    compose_default_font_color_theme: "테마 기본값",
    compose_default_font_color_reset: "테마 기본값 사용",
    compose_spellcheck: "맞춤법 검사",
    compose_spellcheck_description:
      "입력하는 동안 제목과 본문의 맞춤법 오류에 밑줄을 표시합니다.",
    reply_defaults_title: "답장",
    reply_defaults_description: "새 답장이 무엇으로 시작할지 선택합니다.",
    reply_include_quoted: "인용된 텍스트 포함",
    reply_include_quoted_description:
      "모든 답장이 작성 영역 아래에 인용된 원본 메시지로 시작합니다.",
    reply_prefix_subject: "제목에 Re: 추가",
    reply_prefix_subject_description:
      "답장할 때 원본 제목 앞에 Re: 를 붙입니다.",
    build_info: "빌드 정보",
    release: "릴리스",
    build: "빌드",
    environment: "환경",
    platform: "플랫폼",
    crypto_status: "암호화 상태",
    vault: "금고",
    loaded: "로드됨",
    not_loaded: "로드되지 않음",
    passphrase: "비밀번호",
    cached: "캐시됨",
    not_cached: "캐시되지 않음",
    key_age: "키 경과 시간",
    wkd: "WKD",
    published: "게시됨",
    not_published: "게시되지 않음",
    keyserver: "키서버",
    session_account: "세션 및 계정",
    user_id: "사용자 ID",
    session_duration: "세션 지속 시간",
    user_agent: "사용자 에이전트",
    email_statistics: "이메일 통계",
    total_emails: "전체 이메일",
    archived: "보관됨",
    custom_folders: "사용자 정의 폴더",
    storage: "저장 공간",
    performance: "성능",
    page_load: "페이지 로드",
    dom_ready: "DOM 준비",
    js_heap: "JS 힙",
    screen: "화면",
    viewport: "뷰포트",
    network: "네트워크",
    status: "상태",
    online: "온라인",
    connection: "연결이 끊겼습니다. 자동으로 다시 시도하고 있습니다.",
    speed: "속도",
    latency: "지연 시간",
    service_worker: "서비스 워커",
    local_storage: "로컬 저장소",
    session_storage: "세션 저장소",
    indexed_db: "IndexedDB",
    actions: "작업",
    export_debug_report: "디버그 보고서 내보내기",
    refresh_crypto_status: "암호화 상태 새로고침",
    force_reload: "강제 새로고침",
    unregister_service_workers: "서비스 워커 등록 해제",
    clear_cache_reload: "모든 캐시 지우기 및 새로고침",
    clear_cache_confirm_message:
      "이 기기의 캐시 데이터를 지우고 Aster Mail을 다시 불러옵니다. 다시 로그인해야 할 수 있습니다.",
    iconic_sounds: "Iconic Sounds",
    iconic_sounds_description:
      "메일을 보내거나 보내기를 취소할 때, 메시지를 시작할 때, 파일을 첨부할 때, 메일을 보관하거나 이동할 때, 오류가 표시될 때 Aster 사운드를 재생합니다.",
    notification_sound: "알림음",
    current_plan: "현재 플랜",
    free: "무료",
    available_plans: "사용 가능한 플랜",
    current: "현재",
    manage_payment: "결제 관리",
    reactivate: "재활성화",
    manage_plan: "플랜 관리",
    manage_plan_description: "구독을 변경합니다",
    cancel_plan_warning:
      "이번 결제 주기가 끝날 때까지는 프리미엄 기능을 그대로 사용할 수 있으며, 이후로는 요금제가 무료로 전환됩니다. 메일, 연락처, 설정은 그대로 보관됩니다.",
    cancel_plan: "플랜 취소",
    billing_history: "결제 내역",
    billing_plan_heading: "요금제",
    billing_hide_plans: "요금제 숨기기",
    billing_cancel_notice_title: "요금제가 해지될 예정입니다",
    billing_cancel_notice_body:
      "요금제가 {{date}}에 종료됩니다. 이후 계정은 무료 요금제로 전환됩니다.",
    billing_status_active: "활성",
    billing_status_renews: "{{date}}에 갱신",
    billing_status_pauses: "{{date}}에 일시 중지",
    billing_status_lifetime: "평생",
    billing_lifetime_note:
      "이 요금제는 갱신되지 않으며 다시 결제할 필요가 없습니다. 변경하려면 Aster 지원팀에 문의하세요.",
    billing_status_ending: "{{date}}에 종료",
    billing_status_attention: "결제 확인이 필요합니다",
    billing_member_since: "{{date}}부터 회원",
    billing_keep_title: "플랜 유지하기",
    billing_payment_method: "결제 수단",
    billing_switch_yearly_subtitle: "월 {{monthly}}, 연 {{yearly}} 청구",
    billing_save_amount: "{{amount}} 절약",
    billing_term_heading: "결제 주기",
    billing_pay_yearly: "연간 결제",
    billing_pay_monthly: "월간 결제",
    billing_billed_yearly_total: "연 {{amount}} 청구",
    billing_billed_monthly: "매월 청구",
    billing_save_percent: "{{percent}}% 절약",
    billing_select_plan_hint: "계속하려면 플랜을 선택하세요",
    billing_addon_active: "활성",
    billing_addon_ending: "종료 예정",
    billing_addon_ends: "{{date}}에 종료",
    billing_add_storage_summary: "{{size}} 저장 공간 추가",
    billing_storage_status_ok: "공간 충분",
    billing_storage_status_near: "거의 가득 참",
    billing_storage_status_full: "조치 필요",
    billing_storage_status_full_tip:
      "You have reached the limit for your plan. Upgrade to add more.",
    billing_storage_status_near_tip:
      "You are close to the limit for your plan.",
    billing_upgrade_note:
      "언제든 해지할 수 있습니다. 메일은 계속 여러분의 것입니다.",
    billing_thanks_title: "Aster를 후원해 주셔서 감사합니다",
    billing_thanks_body:
      "여러분의 후원 덕분에 작은 팀이 Aster를 계속 만들어 갈 수 있습니다.",
    billing_thanks_free_title: "Aster를 사용해 주셔서 감사합니다",
    billing_thanks_free_body:
      "작은 팀이 정성껏 Aster를 만들고 있습니다. 더 많은 저장 공간, 별칭, 사용자 지정 도메인이 필요하면 언제든 업그레이드하세요.",
    billing_addons_subtitle: "공간 추가, 플랜은 그대로",
    billing_support_subtitle: "팀에 메시지 보내기",
    billing_upsell_title: "{{name}}로 더 많은 기능 이용",
    billing_upsell_price: "월 {{price}}부터, 연간 청구",
    billing_advantages_title_paid: "내 요금제에 포함된 항목",
    billing_advantages_title_free: "{{name}}에서 제공하는 항목",
    billing_see_all_features: "{{name}}의 모든 기능 보기",
    billing_compare_all_plans_subtitle: "개인 및 가족 요금제, 월간 또는 연간",
    billing_usage_upgrade_hint: "업그레이드하여 여유 공간 확보",
    usage_in_use: "{{current}}개 사용 중",
    billing_credits_subtitle: "잔액 및 충전",
    billing_academic_subtitle: "학교 이메일로 할인 받기",
    billing_history_empty:
      "아직 청구서가 없습니다. 첫 결제 후 여기에 표시됩니다.",
    billing_invoice_count: "청구서 {{count}}건",
    billing_invoice_count_one: "청구서 {{count}}건",
    billing_invoice_count_other: "청구서 {{count}}건",
    billing_addons_active_count: "{{count}}개 사용 중",
    billing_addons_active_count_one: "{{count}}개 사용 중",
    billing_addons_active_count_other: "{{count}}개 사용 중",
    academic_status_none: "신청 안 함",
    academic_status_pending: "확인 대기 중",
    academic_status_verified: "확인됨",
    billing_renewals_heading: "갱신",
    billing_amount: "금액",
    billing_desc_payment_failed: "결제에 실패했습니다",
    billing_desc_refund_processed: "환불이 처리되었습니다",
    billing_desc_payment_disputed: "결제 이의 제기: {{reason}}",
    billing_desc_crypto_payment:
      "{{plan}}, {{months}}개월 이용, {{chain}}의 {{currency}}로 결제",
    billing_desc_crypto_credit:
      "{{plan}}, {{months}}개월 이용, {{chain}}의 {{currency}}로 적립",
    billing_desc_crypto_prepaid:
      "{{plan}}, {{months}}개월 이용, 암호화폐로 선결제",
    credit_desc_applied_invoice: "청구서에 적용됨",
    credit_desc_applied_storage: "저장 공간 추가 상품에 적용됨",
    credit_desc_applied_subscription_checkout: "구독 결제에 적용됨",
    credit_desc_applied_subscription_payment: "구독 요금 결제에 적용됨",
    credit_desc_returned_checkout_not_started: "결제를 시작할 수 없어 반환됨",
    credit_desc_returned_checkout_incomplete: "결제가 완료되지 않아 반환됨",
    credit_desc_returned_payment_failed: "지연된 결제가 실패하여 반환됨",
    credit_desc_reversed_invoice_voided: "청구서가 취소되어 되돌려짐",
    credit_desc_reversed_refunded: "구매가 환불되거나 이의 제기되어 되돌려짐",
    credit_desc_referral_commission: "친구의 구독으로 받은 추천 수수료",
    credit_desc_reversal_crypto_overpayment: "암호화폐 초과 결제 크레딧 취소",
    credit_desc_reversal_prepaid_residual: "선불 요금제 변경 크레딧 취소",
    credit_desc_unused_prepaid: "이전 요금제의 사용하지 않은 기간",
    credit_desc_purchased: "{{amount}} 상당의 크레딧 구매",
    credit_desc_referral_reversed: "추천 수수료가 취소됨: {{reason}}",
    credit_desc_install_bonus: "데스크톱 앱 설치 보너스",
    credit_desc_crypto_overpayment: "{{chain}}의 {{currency}} 초과 결제 크레딧",
    storage_limit_exceeded: "저장 공간이 가득 찼습니다.",
    storage_limit_description:
      "공간을 비울 때까지 새 메일 수신이 일시 중지됩니다. 메일을 다시 받으려면 이메일 일부를 삭제하거나 요금제를 업그레이드하세요. 기존 메일은 안전합니다.",
    cancel_subscription: "구독 취소",
    cancel_subscription_description:
      "현재 결제 기간이 끝날 때까지 구독이 유지됩니다. 이후 계정이 무료 플랜으로 전환됩니다.",
    keep_plan: "플랜 유지",
    cancelling: "취소 중...",
    continue_to_checkout: "결제 진행",
    redirect_payment_description:
      "구매를 완료하기 위해 안전한 결제 제공업체로 이동합니다.",
    billing_unavailable:
      "결제를 일시적으로 사용할 수 없습니다. 몇 분 후에 다시 시도하세요.",
    checkout_rate_limited:
      "시도 횟수가 너무 많습니다. 잠시 기다린 후 다시 시도하세요.",
    checkout_already_active:
      "이미 활성 구독이 있습니다. 페이지를 새로 고치면 표시됩니다.",
    checkout_session_mismatch:
      "이 세션은 다른 네트워크나 브라우저에서 시작되었습니다. 로그아웃한 후 다시 로그인하고 시도하세요.",
    checkout_family_group_member:
      "이미 가족 그룹에 속해 있습니다. 새 그룹을 만들기 전에 현재 그룹에서 나가세요.",
    checkout_family_plan_active:
      "가족 요금제가 이미 사용 중입니다. 페이지를 새로 고치면 표시됩니다.",
    checkout_crypto_open_invoice_limit:
      "처리 중인 암호화폐 청구서가 너무 많습니다. 하나를 완료하거나 취소한 후 다시 시도하세요.",
    checkout_crypto_active_card:
      "암호화폐로 결제하기 전에 카드 구독을 취소하세요.",
    checkout_unpaid_subscription:
      "마지막 청구서가 결제되지 않았습니다. 설정의 결제에서 납부한 후 다시 시도하세요.",
    checkout_pending_cancellation:
      "구독이 취소 예정입니다. 요금제를 변경하기 전에 자동 갱신을 다시 켜세요.",
    checkout_duplicate_subscription:
      "이 구독을 이미 사용 중입니다. 페이지를 새로 고치면 표시됩니다.",
    checkout_provider_unreachable:
      "결제 서비스가 응답하지 않습니다. 잠시 기다린 후 다시 시도하세요. 청구된 금액은 없습니다.",
    checkout_sca_required:
      "이 결제는 은행 확인이 필요합니다. 은행 안내에 따른 후 다시 시도하세요.",
    checkout_card_declined:
      "은행에서 카드를 거절했습니다. 다른 카드를 사용하거나 은행에 문의하세요.",
    checkout_collection_failed:
      "결제를 처리하지 못했습니다. 설정의 결제에서 결제 수단을 업데이트한 후 다시 시도하세요.",
    plan_not_available:
      "이 요금제는 지금 구매할 수 없습니다. 다른 요금제를 선택하거나 나중에 다시 확인하세요.",
    failed_checkout:
      "결제 페이지를 열 수 없습니다. 다시 시도하세요. 결제 정보는 변경되지 않았습니다.",
    failed_billing_portal:
      "결제 포털을 열지 못했습니다. 다시 시도하세요. 요금제는 변경되지 않았습니다.",
    subscription_cancelled:
      "구독이 취소되었습니다. 결제 기간이 끝날 때까지 계속 이용할 수 있습니다.",
    failed_cancel_subscription:
      "구독을 취소할 수 없습니다. 다시 시도하세요. 요금제는 계속 활성 상태입니다.",
    subscription_reactivated: "구독이 재활성화되었습니다",
    failed_reactivate: "요금제를 다시 활성화하지 못했습니다. 다시 시도하세요.",
    daily: "매일",
    weekly: "매주",
    biweekly: "격주",
    monthly: "매월",
    unlimited: "무제한",
    test_notification: "테스트 알림",
    test_notification_body: "Aster Mail의 테스트 알림입니다",
    five_minutes: "5분",
    fifteen_minutes: "15분",
    thirty_minutes: "30분",
    one_hour: "1시간",
    two_hours: "2시간",
    four_hours: "4시간",
    eight_hours: "8시간",
    five_keys: "5개의 키",
    ten_keys: "10개의 키",
    twenty_five_keys: "25개의 키",
    auto_lock_after: "{{duration}} 비활성 후 자동 잠금",
    hours: "{{count}}시간",
    days: "{{count}}일",
    failed_get_auth_data: "로그인 정보를 불러오지 못했습니다. 다시 시도하세요.",
    downgrade: "다운그레이드",
    upgrade: "업그레이드",
    upgrade_to: "{{name}}으로 업그레이드",
    get_plan: "{{name}} 선택",
    save_percent: "{{percent}}% 절약",
    downgrade_to: "{{name}}으로 다운그레이드",
    payment: "결제",
    cancels: "취소",
    renews: "갱신",
    your_feedback: "피드백 보내기",
    feedback_placeholder: "아이디어나 발견한 문제를 설명해 주세요",
    feedback_not_encrypted:
      "피드백은 종단 간 암호화되지 않으므로 비밀번호, 복구 코드 또는 기타 개인 정보를 포함하지 마세요.",
    feedback_support_notice:
      "이 양식은 피드백, 아이디어, 버그 신고용입니다. 질문이 있거나 계정 관련 도움이 필요하면 대신 지원팀({{ email }})으로 이메일을 보내세요.",
    feedback_intro:
      "아이디어를 공유하거나 버그를 신고하거나 Aster 팀에 의견을 알려 주세요. 피드백은 지원 요청을 생성하지 않으므로 도움이나 답변이 필요하면 지원팀에 문의하세요.",
    support_intro:
      "계정, 결제 또는 해결할 수 없는 문제에 대한 도움이 필요하면 지원팀에 이메일을 보내세요.",
    support_email_label: "지원팀에 이메일 보내기",
    support_help_label: "고객센터",
    support_help_desc: "가이드와 자주 묻는 질문에 대한 답변을 찾아보세요.",
    support_status_label: "서비스 상태",
    support_status_desc: "Aster Mail에 장애가 있는지 확인하세요.",
    support_security_label: "보안 문제 신고",
    sending: "전송 중...",
    send_feedback_button: "피드백 보내기",
    thank_you_feedback: "피드백 감사합니다!",
    feedback_category_general: "피드백",
    feedback_category_idea: "아이디어",
    feedback_category_bug: "버그",
    too_many_requests:
      "너무 빠르게 시도하고 있습니다. 잠시 후 다시 시도하세요.",
    please_log_in_feedback: "피드백을 보내려면 로그인하세요.",
    failed_send_feedback: "피드백을 보내지 못했습니다. 다시 시도하세요.",
    other_ways_to_reach: "지원팀에 문의",
    reset_to_defaults: "기본값으로 초기화",
    section_reset: "섹션이 기본값으로 초기화되었습니다",
    reset_all_confirm: "모든 설정을 기본값으로 초기화하시겠습니까?",
    reset_section_confirm: "이 섹션을 초기화하시겠습니까?",
    reset_all_type_confirm:
      "모든 환경설정이 초기화됩니다. 확인하려면 RESET을 입력하세요.",
    type_to_confirm: "확인하려면 {{text}}을(를) 입력하세요.",
    confirm_reset: "초기화 확인",
    delete_account_title: "계정 삭제",
    delete_account_permanent: "이 작업은 영구적이며 되돌릴 수 없습니다",
    delete_account_description:
      "모든 이메일, 폴더, 연락처 및 암호화 키가 영구적으로 삭제됩니다. 이 계정과 관련된 데이터를 복구할 수 없습니다.",
    type_delete_confirm: "삭제를 확인하려면 다음을 입력하세요",
    type_to_confirm_placeholder: "확인을 위해 입력",
    enter_password_confirm: "확인을 위해 비밀번호를 입력하세요:",
    verifying_credentials: "자격 증명 확인 중...",
    failed_verify_credentials:
      "비밀번호가 올바르지 않습니다. 다시 시도하세요. 계정은 변경되지 않았습니다.",
    deleting_account: "계정 삭제 중...",
    failed_delete_account:
      "계정을 삭제할 수 없습니다. 비밀번호를 확인하고 다시 시도하세요. 계정은 변경되지 않았습니다.",
    error_deleting_account:
      "계정을 삭제할 수 없습니다. 잠시 후 다시 시도하세요. 문제가 계속되면 hello@astermail.org로 문의하세요.",
    "connection.title": "연결",
    "connection.description": "Aster 서비스에 연결하는 방법을 선택하세요",
    "connection.title_info":
      "Aster 는 서버로 가는 여러 경로를 지원합니다. 선택한 경로에 따라 누가 IP 주소를 볼 수 있는지, 요청이 어떻게 도달하는지가 달라집니다. 어느 쪽이든 메시지는 종단 간 암호화된 상태로 유지됩니다.",
    "connection.direct": "직접 연결",
    "connection.direct_description":
      "기기가 Aster 서버에 직접 연결됩니다. 가장 빠른 옵션이지만 Aster가 IP 주소를 볼 수 있습니다.",
    "connection.tor": "Tor",
    "connection.tor_description": "Tor 네트워크를 통해 트래픽을 라우팅합니다",
    "connection.tor_snowflake": "Snowflake를 사용하는 Tor",
    "connection.tor_snowflake_description":
      "검열 저항을 위해 Snowflake 브리지를 사용합니다",
    "connection.cdn_relay": "CDN 릴레이",
    "connection.cdn_relay_description":
      "요청이 Aster 서버에 도달하기 전에 Aster가 Cloudflare에서 운영하는 릴레이를 거칩니다. 사용 중인 네트워크에서는 이 트래픽이 일반 CDN 트래픽처럼 보이므로 Aster가 차단된 곳에서 도움이 될 수 있습니다. Aster는 여전히 IP 주소를 볼 수 있습니다. Aster에 IP 주소를 숨기려면 Tor를 사용하세요.",
    "connection.status_connected": "연결됨",
    "connection.status_connecting": "연결 중...",
    "connection.status_error":
      "연결이 끊겼습니다. 자동으로 다시 연결하는 중입니다.",
    "connection.status_disconnected": "연결 끊김",
    "connection.tor_unavailable_fallback":
      "Aster Mail에서는 Tor를 사용할 수 없어 현재 직접 연결되어 있습니다. Tor를 사용하려면 Tor Browser에서 Aster Mail을 여세요.",
    "connection.relay_unavailable_fallback":
      "이 주소에서는 CDN 릴레이를 사용할 수 없어 현재 직접 연결되어 있습니다.",
    "connection.tor_blocked":
      "Tor가 꺼져 있어 트래픽 유출을 막기 위해 Aster가 이 요청을 차단했습니다. 요청을 허용하려면 Tor를 켜세요.",
    "connection.tor_blocked_connecting":
      "Tor가 아직 연결 중이어서 트래픽 유출을 막기 위해 Aster가 이 요청을 차단했습니다. Tor가 연결될 때까지 기다린 후 다시 시도하세요.",
    "connection.tor_warning":
      "모든 트래픽이 Tor 네트워크를 통해 전달됩니다. 성능이 느려질 수 있습니다.",
    "connection.requires_native_app": "데스크톱 및 모바일 앱에서 사용 가능",
    "connection.requires_desktop_app": "데스크톱 앱에서 사용 가능",
    "connection.coming_soon": "출시 예정",
    domain_ownership_verification: "도메인 소유권 확인",
    txt_record: "TXT 레코드",
    mail_routing: "메일 라우팅",
    mx_record: "MX 레코드",
    sender_policy_framework: "발신자 정책 프레임워크",
    spf_record: "SPF 레코드 (TXT)",
    email_signing: "이메일 서명",
    dkim_record: "DKIM 레코드 (TXT)",
    email_authentication_policy: "이메일 인증 정책",
    dmarc_record: "DMARC 레코드 (TXT)",
    tls_reporting: "TLS 보고",
    tlsrpt_record: "TLS-RPT 레코드",
    tlsrpt_description:
      "도메인으로의 암호화 전송이 실패하면 수신 서버가 매일 요약을 보내므로 사용자보다 먼저 문제를 발견할 수 있습니다.",
    dns_instruction_set_tlsrpt_host:
      "아래에 표시된 호스트 이름을 호스트 항목에 복사하세요",
    dns_instruction_set_tlsrpt_value: "TLS-RPT 값을 표시된 그대로 붙여넣으세요",
    optional_step: "선택",
    gmail_import: "Gmail",
    gmail_import_description: "Google Takeout의 MBOX",
    outlook_import: "Outlook",
    outlook_import_description: "PST, MBOX 또는 EML 파일",
    protonmail_import: "ProtonMail",
    protonmail_import_description: "MBOX 또는 EML 내보내기",
    any_email_import: "모든 이메일",
    any_email_import_description: "MBOX, EML, CSV, PST 파일",
    search_history: "검색 기록",
    folders_limit: "폴더",
    onboarding_compose_title: "첫 메일 작성하기",
    onboarding_compose_description:
      "받은편지함에서 C를 누르면 작성이 시작됩니다. Aster는 메일을 보내기 전에 기기에서 암호화합니다.",
    onboarding_search_title: "비공개로 무엇이든 찾기",
    onboarding_search_description:
      "/를 누르면 검색으로 바로 이동합니다. 키보드에서 손을 떼지 않고 보낸 사람, 날짜, 첨부 파일로 좁힐 수 있습니다.",
    delete_imported_emails_confirm: "가져온 이메일을 삭제하시겠습니까?",
    import_delete_warning:
      "이 가져오기로 추가된 메일이 영구적으로 삭제됩니다. 되돌릴 수 없습니다.",
    all_emails_filter: "모든 이메일",
    choose_label_color: "라벨 색상 선택",
    hex_color_value: "16진수 색상 값",
    fetch_imap_folders: "IMAP 폴더 가져오기",
    imap_folder_selection: "IMAP 폴더 선택",
    fetch_folders_instruction:
      '"폴더 가져오기"를 클릭하여 사용 가능한 IMAP 폴더를 로드하세요.',
    test_incoming_connection: "수신 메일 연결 테스트",
    test_smtp_connection: "SMTP 연결 테스트",
    show_sync_error_details: "동기화 오류 세부 정보 보기",
    disable_two_factor_auth: "이중 인증 비활성화",
    disable_2fa_description:
      "2FA를 비활성화하려면 인증 코드와 비밀번호를 입력하세요. 이렇게 하면 계정 보안이 낮아집니다.",
    authenticator_code: "인증 코드",
    disabling: "비활성화 중...",
    disable_2fa: "2FA 비활성화",
    setup_two_factor_auth: "이중 인증 설정",
    view_guide: "가이드 보기",
    two_factor_guide_title: "이중 인증 작동 방식",
    two_factor_guide_step_app: "휴대폰에서 원하는 인증 앱을 엽니다.",
    two_factor_guide_step_scan:
      "앱으로 QR 코드를 스캔하거나, 스캔할 수 없는 경우 비밀 키를 직접 입력하세요.",
    two_factor_guide_step_code:
      "설정을 완료하려면 앱에서 생성된 6자리 코드를 아래에 입력하세요.",
    verify_2fa_setup: "설정을 확인하려면 인증 앱의 6자리 코드를 입력하세요",
    two_factor_auth_enabled: "이중 인증이 활성화되었습니다",
    backup_code_security_note:
      "각 백업 코드는 한 번만 사용할 수 있습니다. 안전하게 보관하세요.",
    delete_alias_confirmation:
      "이 별칭을 삭제할까요? 이 작업은 되돌릴 수 없습니다.",
    alias_too_new_title: "이 별칭은 아직 삭제할 수 없습니다",
    alias_too_new_message:
      "새 별칭은 30일 동안 활성 상태로 유지됩니다. 이 별칭은 {{date}}부터 삭제할 수 있으며, Supernova로 업그레이드하면 별칭을 바로 삭제할 수 있습니다.",
    ghost_alias_too_new_title: "이 고스트 별칭은 아직 만료시킬 수 없습니다",
    ghost_alias_too_new_message:
      "새 고스트 별칭은 30일 동안 활성 상태로 유지됩니다. 이 고스트 별칭은 {{date}}부터 만료시킬 수 있으며, Supernova로 업그레이드하면 고스트 별칭을 바로 만료시킬 수 있습니다.",
    delete_signature_confirmation:
      "이 서명을 삭제할까요? 이 작업은 되돌릴 수 없습니다.",
    delete_domain_confirmation:
      "이 도메인을 삭제할까요? 이 작업은 되돌릴 수 없습니다.",
    delete_address_confirmation:
      "이 주소를 삭제할까요? 이 작업은 되돌릴 수 없습니다.",
    colorblind_protanopia: "적색맹",
    enable_undo_send_label: "보내기 취소 활성화",
    cancellation_period_label: "취소 기간 (초)",
    delete_your_account: "계정 삭제하기",
    auto_discover_keys_title: "수신자 키 자동 검색",
    encrypt_by_default_title: "기본 암호화",
    encrypt_by_default_description:
      "수신자가 검증된 키를 게시하면 자동으로 암호화",
    require_encryption_title: "암호화 필수",
    require_encryption_description:
      "알려진 키가 있는 수신자에게 암호화되지 않은 전송을 방지합니다",
    show_encryption_indicators_title: "암호화 표시기 표시",
    show_encryption_indicators_description:
      "암호화된 메시지에 잠금 아이콘을 표시합니다",
    publish_keys_wkd_title: "WKD에 키 게시",
    alias_pgp_title: "별칭에서 PGP 사용",
    alias_pgp_description:
      "이 옵션을 끄면 별칭으로 보내는 메일에 계정과 연결되는 PGP 서명이나 키 정보가 포함되지 않습니다.",
    publish_keys_wkd_description:
      "Web Key Directory를 통해 기본 주소의 키를 검색 가능하게 합니다.",
    publish_keys_wkd_not_covered:
      "WKD는 별칭이나 사용자 도메인 주소의 키를 게시하지 않습니다. 포함되지 않음: {{addresses}}",
    publish_to_keyservers_title: "키서버에 게시",
    publish_to_keyservers_description:
      "공개 키서버에서 키를 찾을 수 있게 합니다",
    info_forward_secrecy_title: "전방 비밀성이란?",
    info_forward_secrecy_description:
      "암호화 키는 일정에 따라 자동으로 교체되므로 유출된 키 하나로 열 수 있는 새 메일이 제한됩니다. 모든 기기에서 메일을 읽을 수 있도록 계정은 이전 키와 메시지 사본을 비밀번호로 보호하여 보관합니다. 따라서 비밀번호를 얻은 사람은 과거 메일을 계속 읽을 수 있습니다.",
    info_key_rotation_interval_title: "키 교체 간격",
    info_key_rotation_interval_description:
      "암호화 키가 얼마나 자주 교체되는지입니다. 더 자주 교체할수록 안전하지만 오버헤드가 약간 증가합니다. 대부분에게 1주일이 좋은 기본값입니다.",
    info_key_history_limit_title: "키 기록 제한",
    info_key_history_limit_description:
      "이전 이메일을 계속 복호화할 수 있도록 Aster가 보관하는 이전 키의 수입니다. 너무 낮게 설정하면 마지막 키 교체 이전의 메시지를 읽지 못할 수 있습니다.",
    info_wkd_title: "WKD란?",
    info_wkd_description:
      "Thunderbird나 Proton 같은 이메일 앱이 공개 키를 자동으로 찾을 수 있게 하는 표준입니다. 수동 키 교환 없이 암호화 메일을 받을 수 있습니다.",
    info_keyservers_title: "키 서버란?",
    info_keyservers_description:
      "이메일 주소로 PGP 키를 검색할 수 있는 공개 디렉터리입니다. 여기에 게시하면 누구나 내 키를 찾을 수 있습니다. 대부분의 키 서버에서는 게시한 키를 완전히 삭제할 수 없습니다.",
    keyserver_urls_title: "키 서버 URL",
    keyserver_urls_description:
      "기본 서버(keys.openpgp.org) 외에 검색하고 게시할 추가 키 서버",
    keyserver_url_placeholder: "https://keys.example.com",
    keyserver_add: "추가",
    keyserver_remove: "제거",
    keyserver_defaults_label: "기본 키 서버",
    keyserver_custom_label: "사용자 지정 키 서버",
    keyserver_invalid_url: "유효한 HTTPS URL을 입력하세요",
    keyserver_saved: "키 서버 목록이 저장되었습니다",
    keyserver_publication_status: "게시 상태",
    keyserver_status_published: "게시됨",
    keyserver_status_not_published: "게시 안 됨",
    keyserver_status_awaiting: "확인 대기 중",
    keyserver_status_failed: "실패",
    keyserver_tip_published:
      "Your public key is listed on keyservers. People who look up your address can find it and encrypt mail to you.",
    keyserver_tip_not_published:
      "Your public key is not listed on any keyserver yet. Nobody can find it by searching, so publish it only if you want people to encrypt mail to you with a key lookup.",
    keyserver_tip_awaiting:
      "A keyserver sent a confirmation email. Open it and confirm to finish publishing your key.",
    keyserver_tip_failed:
      "Publishing your key did not work. Try again in a few minutes.",
    keyserver_awaiting_hint:
      "키가 업로드되었습니다. 받은 편지함에서 keys.openpgp.org의 확인 메일을 찾아 링크를 클릭하여 게시를 완료하세요.",
    keyserver_failed_hint: "키 서버가 키를 거부했습니다. 다시 게시해 보세요.",
    keyserver_publish_btn: "키 게시",
    keyserver_republish_btn: "키 재게시",
    keyserver_permanent_warning:
      "게시된 키는 대부분의 키 서버에서 완전히 삭제할 수 없습니다.",
    keyserver_addresses_title: "게시할 주소",
    keyserver_addresses_hint:
      "공개 키와 함께 표시할 주소를 선택하세요. 선택한 주소가 하나의 키를 함께 사용한다는 것을 누구나 볼 수 있습니다. 키 서버가 각 주소로 확인 이메일을 보냅니다.",
    keyserver_key_update_failed:
      "선택한 주소를 키에 추가하지 못했습니다. 다시 시도하세요.",
    keyserver_add_custom_label: "사용자 지정 서버 추가",
    info_require_encryption_title: "암호화 필수",
    info_require_encryption_description:
      "엔드투엔드로 암호화할 수 있는 이메일만 보냅니다. 수신자에게 PGP 키가 없으면 메시지가 전송되지 않습니다.",
    info_storage_format_title: "저장 형식",
    info_storage_format_description:
      "Aster 서버는 암호화된 이메일을 Aster의 표준 저장소에 보관합니다. 비공개 IPFS는 역시 Aster 서버에서 실행되는 콘텐츠 주소 기반 저장소에 보관합니다. 어느 경우든 사용자의 키로만 복호화할 수 있습니다.",
    info_block_fonts_title: "원격 폰트를 차단하는 이유",
    info_block_fonts_description:
      "이메일은 외부 서버에서 폰트를 로드할 수 있습니다. 로드 시 발신자 서버가 IP 주소와 이메일 열람 시간을 확인합니다.",
    info_block_css_title: "원격 스타일시트를 차단하는 이유",
    info_block_css_description:
      "이메일의 CSS 파일은 숨겨진 추적기처럼 작동합니다. 로드 시 발신자 서버에 IP, 열람 시간, 기기 정보가 전달됩니다.",
    info_strip_exif_title: "이미지 메타데이터란?",
    info_strip_exif_description:
      "스마트폰과 카메라로 찍은 사진에는 GPS 좌표, 기기 모델, 타임스탬프, 렌즈 정보 등 숨겨진 데이터가 포함됩니다. 이미지를 보내면 이 데이터도 함께 전송됩니다. Aster는 업로드 전에 이를 제거해 수신자가 픽셀만 볼 수 있도록 합니다.",
    info_spy_pixels_title: "스파이 픽셀이란?",
    info_spy_pixels_description:
      "이메일에 숨겨진 1x1 크기의 보이지 않는 이미지입니다. 로드 시 발신자가 IP, 열람 시간, 기기 유형을 확인합니다. Aster는 로드 전에 제거합니다.",
    info_folder_lock_mode_title: "폴더 잠금 모드",
    info_folder_lock_mode_description:
      "세션 모드는 앱을 닫을 때 폴더를 잠급니다. 이탈 모드는 다른 곳으로 이동하는 즉시 잠그며 돌아올 때마다 비밀번호가 필요합니다.",
    info_block_remote_images_title: "원격 이미지를 차단하는 이유",
    info_block_remote_images_description:
      "이메일이 외부 서버에서 이미지를 로드하면 발신자가 IP 주소와 열람 시간을 볼 수 있습니다. 차단하면 해당 정보를 보호할 수 있습니다.",
    info_remote_image_loading_title: "이미지 로드 옵션",
    info_remote_image_loading_description:
      "안 함: 항상 차단. 묻기: 매번 프롬프트 표시. 항상: 묻지 않고 로드. 이미지 차단 설정의 예외를 관리합니다.",
    info_tracking_protection_title: "추적 차단",
    info_tracking_protection_description:
      "이메일을 열 때 발신자에게 정보가 전송되지 않도록 막습니다. 발신자는 추적 픽셀, 폰트, CSS를 사용하여 누가 언제 이메일을 열었는지 기록합니다.",
    info_block_tracking_links_title: "추적 링크란?",
    info_block_tracking_links_description:
      "마케팅 이메일은 링크에 utm_source, fbclid, gclid 같은 숨겨진 태그를 붙입니다. 이 태그는 어떤 캠페인에서 왔는지 발신자에게 알려 주고 링크를 클릭했다는 사실도 알립니다. Aster는 메일의 모든 링크에서 이런 태그를 제거하므로 링크는 같은 페이지를 열면서도 아무것도 알리지 않습니다.",
    info_two_factor_auth_title: "이중 인증",
    info_two_factor_auth_description:
      "로그인에 두 번째 보안 레이어를 추가합니다. 비밀번호 입력 후 인증 앱에서 6자리 코드를 입력합니다.",
    info_session_timeout_title: "세션 시간 초과",
    info_session_timeout_description:
      "비활성 상태가 일정 시간 지속되면 자동으로 로그아웃됩니다. 공유 컴퓨터 사용 시 또는 자리를 비울 때 유용합니다.",
    info_login_alerts_title: "로그인 알림",
    info_login_alerts_description:
      "새 기기나 위치에서 계정에 로그인될 때마다 이메일로 알림을 보냅니다. 무단 접근을 조기에 발견하는 데 도움이 됩니다.",
    info_external_link_warnings_title: "외부 링크 경고",
    info_external_link_warnings_description:
      "Aster 외부로 이동하는 링크를 열기 전에 경고를 표시합니다. 클릭 전에 피싱 시도를 파악하는 데 도움이 됩니다.",
    info_auto_discover_keys_title: "키 자동 검색",
    info_auto_discover_keys_description:
      "메시지를 작성하는 동안 WKD, DANE, Autocrypt 및 공개 키 서버에서 수신자의 공개 키를 검색합니다. Aster 외부에서 온 서명된 메일을 열면 서명 확인을 위해 보낸 사람의 키도 조회합니다. 잠금 모드에서는 조회하지 않습니다.",
    info_encrypt_by_default_title: "기본 암호화",
    info_encrypt_by_default_description:
      "수신자의 키가 WKD 또는 DANE를 통해 수신자 자신의 도메인에서 오거나 Autocrypt에서 오면 보내는 메일을 자동으로 암호화합니다. 공개 키 서버에만 있는 키는 Aster가 검증할 수 없으므로, 그런 키를 사용하려면 메시지에서 자물쇠를 클릭하세요.",
    info_show_encryption_indicators_title: "암호화 표시",
    info_show_encryption_indicators_description:
      "이메일에 자물쇠 아이콘을 표시하여 메시지가 암호화되었는지, 서명되었는지, 둘 다 아닌지 알려주므로 보호 여부를 한눈에 확인할 수 있습니다.",
    info_force_dark_mode_title: "이메일 강제 다크 모드",
    info_force_dark_mode_description:
      "Aster가 다크 테마를 사용하는 동안 이메일 스타일을 어두운 배경과 밝은 텍스트로 재작성합니다. 밝은 흰색 이메일이 눈에 부담될 때 유용합니다.",
    info_undo_send_title: "보내기 취소",
    info_undo_send_description:
      "이메일을 보낸 후 취소할 수 있는 짧은 시간을 제공합니다. 타이머가 끝날 때까지 실제로 전송되지 않습니다.",
    info_spam_sensitivity_title: "스팸 민감도",
    info_spam_sensitivity_description:
      "높음은 스팸을 더 많이 잡지만 가끔 정상 이메일을 스팸으로 표시할 수 있습니다. 낮음은 오탐이 적은 대신 더 많은 메일을 통과시킵니다. 대부분의 사용자에게는 중간이 적합합니다.",
    info_conversation_grouping_title: "대화 그룹화",
    info_conversation_grouping_description:
      "같은 제목의 이메일을 하나의 스레드로 묶습니다. 개별 메시지를 스크롤하지 않고도 대화를 쉽게 따라갈 수 있습니다.",
    one_click_unsubscribe_supported: "원클릭 구독 취소 지원",
    open_unsubscribe_page: "구독 취소 페이지 열기",
    font_size: "텍스트 크기",
    vision: "시각",
    color_vision: "색각",
    reading: "읽기",
    motion_layout: "모션 및 레이아웃",
    high_contrast: "고대비",
    high_contrast_description: "텍스트와 배경 간의 대비를 높입니다",
    reduce_transparency: "투명도 줄이기",
    reduce_transparency_description:
      "블러 효과를 제거하고 오버레이 불투명도를 높입니다",
    underline_links: "링크 밑줄",
    underline_links_description:
      "쉬운 식별을 위해 항상 링크에 밑줄을 표시합니다",
    dyslexia_friendly_font: "난독증 친화적 글꼴",
    dyslexia_friendly_font_description:
      "가독성을 위해 설계된 OpenDyslexic 서체를 사용합니다",
    text_spacing: "텍스트 간격",
    text_spacing_description: "줄 높이, 자간 및 단어 간격을 늘립니다",
    reduce_motion: "모션 줄이기",
    reduce_motion_description: "애니메이션과 전환 효과를 최소화합니다",
    compact_mode: "컴팩트 모드",
    compact_mode_description: "더 적은 간격으로 더 많은 콘텐츠를 표시합니다",
    enable_shortcuts_description: "앱 전체에서 키보드 단축키를 사용합니다",
    font_size_small: "작게",
    font_size_default: "기본",
    font_size_large: "크게",
    font_size_extra_large: "매우 크게",
    colorblind_none: "없음",
    colorblind_deuteranopia: "녹색맹",
    colorblind_tritanopia: "청색맹",
    colorblind_achromatopsia: "회색조",
    create_email_alias: "이메일 별칭 만들기",
    email_aliases: "이메일 별칭",
    custom_domains_label: "사용자 정의 도메인",
    standard_aliases: "표준",
    create_alias: "별칭 만들기",
    alias_address: "별칭 주소",
    generate_random: "무작위 생성",
    alias_copied: "별칭이 클립보드에 복사됨",
    address_copied: "주소가 클립보드에 복사됨",
    set_as_primary: "기본 주소로 설정",
    primary_badge: "기본",
    primary_address_label: "기본 주소",
    change_address: "주소 변경",
    address_change_title: "주소 변경하기",
    address_change_intro_lead: "계속하기 전에 무엇이 바뀔는지 읽어 보세요.",
    address_change_keep_old_title: "{{email}}은 계속 사용할 수 있습니다",
    address_change_keep_old_body:
      "그 주소로 보낸 메일은 계속 받은편지함에 도착하고, 모든 기기에서 그대로 로그인할 수 있습니다.",
    address_change_no_limit_title: "이전 주소는 계속 내 것입니다",
    address_change_no_limit_body:
      "별칭 한도에 포함되지 않고, 다른 사람이 가져갈 수 없으며, 삭제할 수도 없습니다.",
    address_change_once_title: "30일에 한 번 변경",
    address_change_once_body:
      "이번 변경 후에는 {{date}}에 다시 변경할 수 있습니다.",
    address_change_effect_alias_title:
      "{{email}}은(는) 더 이상 별칭이 아닙니다",
    address_change_effect_alias_body:
      "이 별칭에 설정한 규칙, 전달, 서명, 역방향 별칭이 모두 삭제됩니다. 이 주소로 보낸 메일은 이제 기본 주소로 계속 도착합니다.",
    address_change_permanent_title: "이 작업은 되돌릴 수 없습니다",
    address_change_permanent_body:
      "{{email}}은 다시 기본 주소가 될 수 없습니다.",
    address_change_pick_title: "새 주소 선택",
    address_change_use_alias: "별칭 중에서 선택",
    address_change_alias_placeholder: "별칭 선택",
    address_change_alias_search: "별칭 검색",
    address_change_alias_no_results: "검색과 일치하는 별칭이 없습니다.",
    address_change_use_new: "새 주소 직접 입력",
    address_change_name_rule:
      "3자에서 40자의 영문, 숫자, 점을 사용하세요. 점은 맨 앞이나 맨 뒤에 올 수 없고, 점을 연속해서 쓸 수도 없습니다.",
    address_change_name_placeholder: "yourname",
    primary_address_info:
      "Supernova 및 Family 요금제에서는 30일에 한 번 주소를 변경할 수 있습니다. 이전 주소는 계속 내 것입니다. 메일을 계속 받고 로그인에도 쓸 수 있습니다.",
    primary_address_info_new_domain:
      "aster.me 출시 전에 가입했다면 모든 요금제에서 주소를 aster.me로 한 번 무료로 변경할 수 있습니다. Supernova 및 Family 요금제에서는 30일에 한 번 주소를 변경할 수 있습니다. 이전 주소는 계속 내 것입니다. 메일을 계속 받고 로그인에도 쓸 수 있습니다.",
    address_change_checking: "사용 가능 여부 확인 중",
    address_change_available: "{{email}}을 사용할 수 있습니다",
    address_change_unavailable: "{{email}}은 사용할 수 없습니다",
    address_change_same_as_current: "이미 사용 중인 주소입니다",
    address_change_check_failed:
      "주소를 확인하지 못했습니다. 잠시 후 다시 시도하세요.",
    address_change_review_title: "변경 내용 확인",
    address_change_from: "현재",
    address_change_to: "변경 후",
    address_change_effect_sending: "보내는 메시지는 {{email}}에서 발송됩니다.",
    address_change_effect_key:
      "암호화 키는 그대로 유지되고 {{email}}이 두 번째 신원으로 추가됩니다.",
    address_change_effect_signed_in: "모든 기기에서 로그인 상태가 유지됩니다.",
    address_change_effect_final:
      "이 변경은 되돌릴 수 없습니다. 계속하려면 새 주소를 입력하세요.",
    address_change_type_to_confirm: "확인하려면 {{email}}을 입력하세요",
    address_change_password_title: "본인 확인",
    address_change_password_body: "계속하려면 비밀번호를 입력하세요.",
    address_change_code_resent: "새 코드를 보냈습니다.",
    address_change_code_title: "확인 코드 입력",
    address_change_code_inbox_tab:
      "받은편지함은 새 탭에서 열리고 이 창은 열린 상태로 유지됩니다.",
    address_change_resume: "주소 변경 마치기",
    address_change_code_body:
      "{{email}}에서 6자리 코드를 확인하세요. 15분 후에 만료됩니다.",
    address_change_code_label: "확인 코드",
    address_change_done_title: "주소가 {{email}}으로 변경되었습니다",
    address_change_done_body:
      "{{email}}은 계속 메일을 받고 로그인에도 계속 사용할 수 있습니다.",
    address_change_done_partial:
      "주소는 변경되었지만 암호화 키 업데이트가 끝나지 않았습니다. 그때까지 새 주소는 키에 포함되지 않습니다.",
    address_change_updating_key: "암호화 키를 업데이트하는 중",
    address_change_failed: "주소를 변경하지 못했습니다. 다시 시도하세요.",
    address_change_code_too_many:
      "잘못된 코드를 너무 여러 번 입력했습니다. 새 코드를 받으려면 변경을 다시 시작하세요.",
    address_change_code_expired:
      "코드가 만료되었습니다. 새 코드를 받으려면 변경을 다시 시작하세요.",
    address_change_taken_now:
      "다른 사람이 먼저 그 주소를 가져갔습니다. 다른 주소를 선택하세요.",
    address_change_code_invalid: "코드가 올바르지 않습니다.",
    address_change_locked_plan: "주소 변경은 Supernova 및 Family 기능입니다.",
    address_change_locked_cooldown:
      "{{date}}에 주소를 다시 변경할 수 있습니다.",
    address_change_locked_cooldown_unknown:
      "지난 30일 안에 주소를 변경해서 아직 다시 변경할 수 없습니다.",
    address_change_once_unknown:
      "이번 변경 후에는 30일 뒤에 다시 변경할 수 있습니다.",
    address_change_free_title: "aster.me로의 이동은 무료입니다",
    address_change_free_body:
      "모든 요금제에서 한 번 할 수 있습니다. 이후 변경에는 사용 중인 요금제의 한도가 적용됩니다.",
    address_change_free_info:
      "모든 요금제에서 주소를 aster.me로 한 번 무료로 변경할 수 있습니다. 이전 주소는 계속 내 것입니다. 메일을 계속 받고 로그인에도 쓸 수 있습니다.",
    address_change_password_wrong: "비밀번호가 올바르지 않습니다.",
    address_change_not_eligible: "지금은 주소를 변경할 수 없습니다.",
    address_change_too_many_requests:
      "주소 변경을 너무 많이 시작했습니다. 1시간 후에 다시 시도하세요.",
    address_change_resend_too_soon:
      "다른 코드를 요청하기 전에 잠시 기다리세요.",
    address_change_send_failed:
      "코드를 보내지 못했습니다. 몇 분 후에 다시 시도하세요.",
    address_change_invalid_address:
      "사용할 수 없는 주소입니다. 다른 주소를 선택하세요.",
    address_change_locked_account_kind:
      "개인 계정만 주소를 변경할 수 있습니다.",
    address_change_locked_custom_domain:
      "직접 소유한 도메인의 주소는 여기서 변경할 수 없습니다.",
    address_change_locked_unavailable: "지금은 주소 변경을 사용할 수 없습니다.",
    address_change_eligibility_failed:
      "주소를 변경할 수 있는지 확인하지 못했습니다.",
    address_change_domain_label: "도메인",
    primary_address_set: "기본 주소가 업데이트되었습니다",
    primary_address_reset: "기본 주소로 재설정",
    also_receives_at: "{{email}}에서도 수신합니다",
    alias_grace_days: "{{days}}일 남음",
    domain_grace_days: "{{days}}일 남음",
    domain_grace_upgrade_hint: "이 도메인을 유지하려면 업그레이드하세요",
    domain_shared_by: "{{owner}} 님이 공유",
    domain_shared_hint:
      "이 도메인은 가족 요금제의 다른 구성원 소유입니다. 소유자만 설정을 변경할 수 있습니다.",
    domain_shared_label: "공유됨",
    alias_reserved: "예약됨",
    alias_original_label: "원래 주소",
    alias_original_hint:
      "별칭 한도에 포함되지 않으며, 메일을 계속 받을 수 있도록 항상 켜져 있습니다.",
    alias_grace_upgrade_hint: "이 별칭을 유지하려면 업그레이드하세요",
    alias_reserved_upgrade_hint: "이 별칭을 다시 활성화하려면 업그레이드하세요",
    invalid_address: "유효한 이메일 주소를 입력하세요.",
    alias_already_taken:
      "이 별칭은 이미 사용 중입니다. 다른 별칭을 사용해 보세요.",
    alias_create_failed:
      "이 별칭을 만들지 못했습니다. 다시 시도하세요. 다른 별칭은 변경되지 않았습니다.",
    alias_generate_failed: "별칭을 생성하지 못했습니다. 다시 시도하세요.",
    alias_invalid:
      "이 별칭은 유효하지 않습니다. 영문자, 숫자, 점, 밑줄, 하이픈만 사용하세요.",
    domain_not_available:
      "이 도메인은 지금 사용할 수 없습니다. 다른 도메인을 사용해 보세요.",
    failed_create_address: "이 주소를 저장하지 못했습니다. 다시 시도하세요.",
    domain_limit_reached: "도메인 제한에 도달했습니다",
    add_custom_domain: "사용자 정의 도메인 추가",
    domain_name_label: "도메인 이름",
    invalid_domain: "유효한 도메인을 입력하세요.",
    failed_add_domain:
      "이 도메인을 추가하지 못했습니다. 다시 시도하세요. 다른 도메인은 변경되지 않았습니다.",
    configure_dns_for: "{{domain}}에 대한 DNS 설정",
    dns_instruction_login: "도메인 등록 기관 또는 DNS 제공업체에 로그인하세요",
    dns_instruction_navigate: "도메인의 DNS 관리로 이동하세요",
    dns_instruction_add_txt:
      "아래 표시된 호스트와 값으로 새 TXT 레코드를 추가하세요",
    dns_instruction_save_wait: "변경 사항을 저장하고 전파를 기다리세요",
    dns_instruction_add_mx: "DNS 설정에서 새 MX 레코드를 추가하세요",
    dns_instruction_set_priority:
      "아래에 표시된 대로 우선 순위와 메일 서버를 설정하세요",
    dns_instruction_save: "변경 사항을 저장하세요",
    dns_instruction_add_txt_settings: "DNS 설정에서 새 TXT 레코드를 추가하세요",
    dns_instruction_set_spf: "아래에 표시된 SPF 레코드로 값을 설정하세요",
    dns_instruction_merge_spf:
      "이미 SPF 레코드가 있는 경우 기존 레코드에 include: 디렉티브를 추가하세요",
    dns_instruction_set_dkim: "아래에 표시된 DKIM 키로 값을 설정하세요",
    dns_instruction_set_dmarc_host:
      "아래에 표시된 호스트 이름을 호스트 항목에 복사하세요",
    dns_instruction_set_dmarc_value:
      "아래에 표시된 DMARC 정책으로 값을 설정하세요",
    edit_external_account: "외부 계정 편집",
    add_external_account: "외부 계정 추가",
    edit_account: "계정 편집",
    save_account: "계정 저장",
    update_account_button: "계정 업데이트",
    security_manual: "수동",
    security_auto: "자동",
    security_implicit: "암묵적",
    security_none_warning:
      "암호화하지 않으면 비밀번호와 메일이 Aster와 다른 제공업체 사이에서 보호 없이 전송될 수 있습니다.",
    security_none: "없음",
    email_required: "이메일 주소를 입력하세요.",
    valid_email_required:
      "name@example.com과 같은 유효한 이메일 주소를 입력하세요.",
    incoming_server_required: "수신 메일 서버를 입력하세요.",
    private_address_error:
      "로컬이나 사설 주소가 아닌 공개 메일 서버를 입력하세요. 제공업체가 알려준 공개 호스트 이름을 사용하세요.",
    username_required: "이 계정의 사용자 이름을 입력하세요.",
    password_required: "이 계정의 비밀번호를 입력하세요.",
    connection_timeout_error: "5초에서 120초 사이의 시간 제한을 입력하세요.",
    fill_server_first:
      "연결을 테스트하려면 먼저 서버, 사용자 이름, 비밀번호를 입력하세요.",
    fill_smtp_first: "발신 서버를 테스트하려면 먼저 서버 정보를 입력하세요.",
    fill_connection_first: "연결을 테스트하려면 먼저 연결 정보를 입력하세요.",
    connection_test_failed:
      "연결 테스트에 실패했습니다. 아래의 서버, 포트, 비밀번호를 확인하세요. 저장된 연결은 변경되지 않았습니다.",
    account_updated: "계정이 업데이트되었습니다",
    account_added: "계정이 추가되었습니다",
    account_settings_not_saved:
      "계정은 저장됐지만 동기화 및 고급 설정은 저장되지 않았습니다",
    failed_update_account:
      "이 계정을 업데이트하지 못했습니다. 다시 시도하세요. 이전 설정이 계속 적용됩니다.",
    failed_add_account: "이 계정을 추가하지 못했습니다. 다시 시도하세요.",
    switch_failed: "계정을 전환하지 못했습니다. 다시 시도하세요.",
    unexpected_error: "문제가 발생했습니다. 다시 시도하세요.",
    failed_sync:
      "동기화가 완료되지 않았습니다. Aster Mail이 자동으로 다시 시도하며, 양쪽의 메일은 안전합니다.",
    failed_delete_emails_external:
      "연결된 계정에서 이메일을 삭제하지 못했습니다. 다시 시도하세요.",
    failed_fetch_folders_external:
      "연결된 계정의 폴더를 불러오지 못했습니다. 다시 시도하세요.",
    external_sign_in_rejected:
      "메일 서버가 이 사용자 이름과 비밀번호를 허용하지 않았습니다. 다시 확인하세요. 제공업체에서 앱 비밀번호를 요구하면 대신 앱 비밀번호를 입력하세요.",
    external_mailbox_access_off:
      "이메일 제공업체가 로그인은 수락했지만 메일함을 열지 않았습니다. 이 계정을 사용하려면 이메일 계정 설정에서 IMAP 액세스를 켠 다음 다시 시도하세요.",
    external_server_unreachable:
      "Aster Mail이 이 메일 서버에 연결하지 못했습니다. 서버 이름, 포트, 보안 설정을 확인한 후 다시 시도하세요.",
    external_reconnect_required:
      "제공업체가 이 계정에 저장된 로그인 정보를 더 이상 허용하지 않습니다. 계속 사용하려면 계정을 다시 연결하세요.",
    external_message_rejected:
      "이 계정의 메일 서버가 이 메시지 전송을 거부했습니다.",
    external_send_reconnect_required:
      "이 계정에서 보내려면 계정을 다시 연결하고 Aster Mail이 메일을 보내도록 허용하세요.",
    external_provider_not_ready:
      "제공업체가 로그인을 수락했지만 아직 Aster Mail용 메일함을 열지 않았습니다. 몇 분 후에 다시 시도하세요.",
    oauth_folder_picker_title: "동기화할 폴더 선택",
    oauth_folder_picker_description:
      "Aster Mail은 선택한 폴더의 메일만 복사합니다. 받은편지함은 이미 선택되어 있습니다.",
    oauth_folder_picker_load_failed: "이 계정의 폴더를 불러올 수 없습니다.",
    oauth_folder_picker_none_selected: "폴더를 하나 이상 선택하세요.",
    oauth_folder_picker_start: "동기화 시작",
    show_password_toggle: "비밀번호 표시",
    hide_password_toggle: "비밀번호 숨기기",
    hide_smtp_password: "SMTP 비밀번호 숨기기",
    show_smtp_password: "SMTP 비밀번호 표시",
    please_enter_password: "계속하려면 비밀번호를 입력하세요.",
    please_enter_2fa_code: "인증 앱의 현재 코드를 입력하세요.",
    invalid_2fa_code:
      "코드가 일치하지 않습니다. 인증 앱의 현재 코드를 입력하세요.",
    incorrect_password_error:
      "비밀번호가 올바르지 않습니다. 다시 시도하세요. 계정은 잠기지 않았습니다.",
    failed_retrieve_auth: "로그인 정보를 불러오지 못했습니다. 다시 시도하세요.",
    failed_verify_password: "비밀번호가 올바르지 않습니다. 다시 시도하세요.",
    failed_export_private_key:
      "키를 내보내지 못했습니다. 다시 시도하세요. 키는 변경되지 않았습니다.",
    type_regenerate: "regenerate를 입력하세요",
    client_side_encryption: "클라이언트 측 암호화",
    client_side_encryption_description:
      "모든 암호화는 데이터가 기기를 떠나기 전에 브라우저에서 수행됩니다",
    zero_knowledge_storage: "제로 액세스 저장소",
    zero_knowledge_storage_description:
      "저장된 메일은 본인만 가진 키로 암호화됩니다.",
    email_content_attachments: "이메일 내용 및 첨부 파일",
    folder_names_structure: "폴더 이름 및 구조",
    drafts_signatures: "임시 저장 및 서명",
    contact_information_label: "연락처 정보",
    auto_discover_keys_description:
      "작성하는 동안 WKD, DANE 및 키 서버에서 수신자 키 검색",
    key_published_wkd: "WKD에 키가 게시되었습니다",
    key_removed_wkd: "WKD에서 키가 제거되었습니다",
    failed_publish_wkd:
      "공개 키를 공개 디렉터리에 게시하지 못했습니다. 다시 시도하세요. 키는 변경되지 않았습니다.",
    failed_remove_wkd:
      "공개 디렉터리에서 키를 삭제하지 못했습니다. 다시 시도하세요.",
    key_published_keyserver: "키서버에 키가 게시되었습니다",
    keyserver_publish_unconfirmed:
      "게시 요청을 보냈지만 상태를 확인할 수 없습니다.",
    failed_publish_keyserver:
      "공개 키를 키 서버에 게시하지 못했습니다. 다시 시도하세요.",
    mailto_unregister_manual:
      "Aster Mail이 mailto 링크를 열지 않도록 하려면 브라우저 설정에서 처리기를 제거하세요.",
    failed_save_setting: "이 설정을 저장하지 못했습니다. 다시 시도하세요.",
    keys_cannot_remove_keyservers:
      "공개 키 서버에 게시된 키는 삭제할 수 없습니다. 게시하기 전에 신중하게 고려하세요.",
    copied_to_clipboard: "클립보드에 복사됨",
    category_storage_limits: "저장 공간 및 제한",
    category_email_features: "이메일 기능",
    category_organization: "정리",
    category_security_plans: "보안",
    category_privacy: "개인정보",
    category_import_export: "가져오기 및 내보내기",
    category_support: "지원",
    category_apps_integrations: "앱 및 통합",
    feature_secure_storage: "보안 저장 공간",
    feature_max_attachment: "최대 첨부 파일 크기",
    feature_daily_send_limit: "일일 전송 제한",
    feature_email_retention: "이메일 보존 기간",
    feature_e2e_encryption: "종단간 암호화",
    feature_zero_knowledge: "제로 액세스 아키텍처",
    feature_email_aliases: "이메일 별칭",
    feature_custom_domains: "사용자 정의 도메인",
    feature_scheduled_sending: "예약 전송",
    feature_undo_send: "보내기 취소",
    feature_read_receipts: "읽음 확인",
    feature_email_templates: "이메일 템플릿",
    feature_auto_responder: "자동 응답기",
    feature_smart_folders: "스마트 폴더",
    feature_advanced_search: "고급 검색",
    feature_contacts: "연락처",
    feature_contact_groups: "연락처 그룹",
    feature_two_factor: "이중 인증",
    feature_recovery_codes: "복구 코드",
    feature_password_folders: "비밀번호 보호 폴더",
    feature_session_management: "세션 관리",
    feature_login_notifications: "로그인 알림",
    feature_encrypted_exports: "암호화된 내보내기",
    feature_hardware_key: "하드웨어 키 지원",
    feature_no_ads: "광고 없음",
    feature_no_tracking: "추적 없음",
    feature_anonymous_signup: "익명 가입",
    feature_tor_support: "Tor 지원",
    feature_link_tracking: "링크 추적 보호",
    feature_remote_image_blocking: "원격 이미지 차단",
    feature_import_gmail: "Gmail에서 가져오기",
    feature_import_outlook: "Outlook에서 가져오기",
    feature_export_emails: "이메일 내보내기",
    feature_export_contacts: "연락처 내보내기",
    feature_help_center: "고객 센터 접근",
    feature_community_forum: "커뮤니티 포럼",
    feature_email_support: "이메일 지원",
    feature_priority_support: "우선 지원",
    feature_response_time: "응답 시간",
    feature_web_app: "웹 앱",
    feature_android_app: "안드로이드 앱",
    feature_desktop_app: "데스크톱 앱",
    feature_browser_extension: "브라우저 확장 프로그램",
    feature_caldav: "Aster Calendar",
    feature_labels: "라벨",
    feature_mbox_import: "MBOX 가져오기",
    feature_two_factor_auth: "이중 인증",
    feature_password_protected_folders: "비밀번호 보호 폴더",
    feature_link_tracking_protection: "링크 추적 보호",
    feature_ios_app: "iOS 앱",
    feature_imap_smtp: "IMAP/SMTP 접근",
    feature_caldav_calendar: "Aster Calendar",
    feature_api_access: "API 접근",
    feature_100_emails: "100개의 이메일",
    feature_200_emails: "200개의 이메일",
    feature_500_emails: "500개의 이메일",
    feature_10_seconds: "10초",
    feature_30_seconds: "30초",
    feature_60_seconds: "60초",
    feature_30_days: "30일",
    feature_1_year: "1년",
    feature_48_hours: "48시간",
    feature_24_hours: "24시간",
    plan_personal: "개인",
    plan_starter: "스타터",
    plan_pro: "프로",
    plan_free: "무료",
    per_month: "/월",
    for_life: "평생",
    back_to_plans: "플랜으로 돌아가기",
    compare_all_features: "모든 기능 비교",
    continue_with_plan: "{{plan}}으로 계속",
    select_your_plan: "플랜 선택",
    plan_features: "{{plan}} 기능",
    all_plans_include_privacy:
      "모든 플랜에는 핵심 개인정보 보호 및 보안 기능이 포함됩니다.",
    upgrade_downgrade_anytime:
      "설정에서 언제든지 업그레이드 또는 다운그레이드할 수 있습니다.",
    features: "기능",
    protect_folder: "폴더 보호",
    unlock_folder: "폴더 잠금 해제",
    change_folder_password: "비밀번호 변경",
    remove_folder_password: "비밀번호 제거",
    folder_password: "폴더 비밀번호",
    set_password: "비밀번호 설정",
    unlock_button: "잠금 해제",
    update_password_button: "비밀번호 업데이트",
    remove_protection: "보호 제거",
    submit: "제출",
    enter_strong_password: "강력한 비밀번호를 입력하세요",
    re_enter_password: "비밀번호를 다시 입력하세요",
    keep_saved_password: "비워 두면 저장된 비밀번호가 유지됩니다",
    enter_your_password: "비밀번호를 입력하세요",
    enter_current_password_folder: "현재 비밀번호 입력",
    enter_new_password_folder: "새 비밀번호 입력",
    re_enter_new_password: "새 비밀번호 다시 입력",
    enter_password_to_confirm: "확인을 위해 비밀번호를 입력하세요",
    password_min_8: "8자 이상 입력하세요.",
    passwords_do_not_match_folder:
      "비밀번호가 일치하지 않습니다. 다시 입력하세요.",
    choose_stronger_password:
      "이 비밀번호는 약합니다. 더 길거나 다양한 문자를 조합한 비밀번호를 사용하세요.",
    enter_password_required: "계속하려면 비밀번호를 입력하세요.",
    enter_current_password_required: "현재 비밀번호를 입력하세요.",
    new_password_min_8: "8자 이상 입력하세요.",
    new_passwords_do_not_match:
      "비밀번호가 일치하지 않습니다. 다시 입력하세요.",
    choose_stronger_new_password:
      "이 비밀번호는 약합니다. 더 길거나 다양한 문자를 조합한 비밀번호를 사용하세요.",
    enter_password_confirm_required: "계속하려면 비밀번호를 입력하세요.",
    no_password_recovery_title: "이 비밀번호는 복구할 수 없습니다.",
    no_password_recovery_desc:
      "이 비밀번호를 잊으면 아무도 이 폴더를 복구해 줄 수 없습니다. 안전한 곳에 보관하세요.",
    folder_protected_desc:
      "이 폴더는 보호되어 있습니다. 내용에 접근하려면 비밀번호를 입력하세요.",
    remove_protection_warning_title: "이 폴더의 비밀번호 제거",
    remove_protection_warning_desc:
      "이후에는 계정에 로그인한 누구나 별도의 비밀번호 없이 이 폴더를 읽을 수 있습니다. 계정 자체가 잘 보호되어 있는지 확인하세요.",
    password_strength_label: "비밀번호 강도",
    all_emails_conversations: "모든 이메일 및 대화",
    drafts_templates: "임시 저장 및 템플릿",
    custom_folders_labels: "사용자 정의 폴더 및 라벨",
    contacts_address_book: "연락처 및 주소록",
    account_preferences_settings: "계정 환경설정 및 설정",
    encryption_keys_security: "암호화 키 및 보안 데이터",
    delete_confirmation_word: "DELETE",
    type_delete_placeholder: "여기에 {word}를 입력하세요",
    enter_your_password_placeholder: "비밀번호를 입력하세요",
    macos: "macOS",
    windows_linux: "Windows/Linux",
    font_size_description:
      "이메일 텍스트와 앱의 일부 텍스트 크기를 변경합니다. 모든 항목을 크게 보려면 브라우저의 확대/축소 기능을 사용하세요.",
    font_size_reset: "재설정",
    font_size_decrease: "텍스트 작게",
    font_size_increase: "텍스트 크게",
    font_size_description_desktop:
      "이메일 텍스트와 앱의 일부 텍스트 크기를 변경합니다. 모든 항목을 크게 보려면 외관에서 인터페이스 크기를 변경하세요.",
    interface_zoom: "인터페이스 크기",
    interface_zoom_description:
      "앱 전체의 텍스트, 아이콘, 간격을 크게 또는 작게 표시합니다.",
    interface_zoom_shortcut:
      "키보드로 크기를 변경하려면 Ctrl+더하기 또는 Ctrl+빼기를 누르세요. 원래 크기로 되돌리려면 Ctrl+0을 누르세요.",
    interface_zoom_shortcut_mac:
      "키보드로 크기를 변경하려면 Command+더하기 또는 Command+빼기를 누르세요. 원래 크기로 되돌리려면 Command+0을 누르세요.",
    vision_description: "가시성과 대비 개선을 위한 설정",
    color_vision_description:
      "색각 결함에 맞게 인터페이스를 조정하기 위한 색상 필터를 적용합니다",
    reading_description: "가독성을 높이도록 글꼴과 간격을 조정합니다",
    motion_layout_description: "애니메이션과 인터페이스 밀도를 제어합니다",
    keyboard_shortcuts_description:
      "일반적인 작업에 키보드 단축키를 사용합니다",
    manage_encryption_description: "암호화 키 및 계정 복구를 관리합니다",
    password_required_title: "비밀번호 필요",
    enter_password_view_settings: "암호화 설정을 보려면 비밀번호를 입력하세요",
    created_date: "{{date}} 생성됨",
    export_public_key_label: "공개 키 내보내기",
    export_private_key_label: "개인 키 내보내기",
    export_private_key_warning:
      "파일을 안전한 곳에 보관하고 절대 공유하지 마세요. 파일을 가진 사람은 누구나 메일을 읽을 수 있습니다.",
    export_two_factor_hint:
      "계정에 2단계 인증이 설정되어 있습니다. 계속하려면 인증 앱의 현재 코드를 입력하세요.",
    verify_identity_export: "개인 키를 내보내려면 본인 확인이 필요합니다",
    two_fa_code_label: "2FA 코드",
    codes_remaining_count: "{{total}}개 중 {{remaining}}개 남음",
    codes_used_count: "{{used}}개 사용됨",
    running_low_warning:
      "복구 코드가 얼마 남지 않았습니다. 새 코드를 생성하여 안전한 곳에 보관하세요.",
    download_pdf: "PDF 다운로드",
    regenerate_codes_label: "코드 재생성",
    regenerate_codes_warning:
      "새 코드를 생성하는 즉시 현재 복구 코드는 작동하지 않습니다. 이 창을 닫기 전에 새 코드를 안전한 곳에 저장하세요. 입력란에",
    end_to_end_encrypted: "종단간 암호화됨",
    all_data_protected: "저장된 메일은 본인만 가진 키로 암호화됩니다. Aster는 주소와 시간 같은 전송 정보를 볼 수 있습니다.",
    pgp_compatible: "PGP 호환",
    pgp_compatible_description:
      "PGP를 사용하는 누구에게나 암호화된 이메일을 보내세요.",
    emails_decrypted: "복호화된 이메일",
    last_decryption: "마지막 복호화",
    encryption_behavior: "암호화 동작",
    control_encryption_description:
      "이메일에 암호화가 적용되는 방식을 제어합니다",
    encryption_title: "암호화",
    alias_limit_all_used:
      "현재 플랜에서 {{count}}개 중 {{used}}개의 별칭을 사용했습니다.",
    alias_forwards_description: "받은 편지함으로 전달되는 새 주소를 만드세요.",
    address_label: "주소",
    display_name_sender_note:
      "이 별칭으로 답장할 때 발신자 이름으로 표시됩니다.",
    aliases_description:
      "기본 받은 편지함으로 전달되는 대체 이메일 주소를 만드세요. 개인정보를 보호하거나 수신 메일을 정리하는 데 사용하세요.",
    twin_address_reserved: "회원님 전용으로 예약됨",
    twin_address_available: "사용 가능",
    twin_address_reserved_multiple: "{{ count }}개 도메인에서 예약됨",
    twin_address_create: "별칭 만들기",
    twin_address_dismiss: "닫기",
    custom_domain_addresses_note:
      "인증된 사용자 정의 도메인에서도 주소를 만들 수 있습니다.",
    alias_taken_try_different:
      "이 별칭은 이미 사용 중입니다. 다른 이름을 시도하세요.",
    upgrade_plan_more_aliases:
      "더 많은 별칭을 만들고 더 많은 기능을 사용하려면 플랜을 업그레이드하세요.",
    upgrade_plan_more_domains:
      "더 많은 도메인을 추가하고 더 많은 기능을 사용하려면 플랜을 업그레이드하세요.",
    custom_domains_not_available: "사용자 정의 도메인을 사용할 수 없습니다",
    no_aliases_yet:
      "아직 추가 별칭이 없습니다. 개인정보를 보호하기 위해 하나를 만드세요.",
    no_domains_yet: "아직 사용자 정의 도메인이 없습니다",
    add_first_domain: "첫 번째 사용자 정의 도메인을 추가하여 시작하세요",
    continue_setup: "설정 계속",
    verified_count: "{{count}}/5 인증됨",
    domain_receives_mail_send_pending:
      "메일을 받을 수 있습니다. 이 도메인에서 보내려면 설정을 완료하세요.",
    used_count: "{{current}} / {{max}} 사용됨",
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
    alias_usage_remaining: "플랜에 별칭 {{count}}개가 남았습니다",
    alias_usage_remaining_other: "플랜에 별칭 {{count}}개가 남았습니다",
    alias_cap_upsell_benefit:
      "{{plan}}에서는 월 {{price}}에 별칭 {{aliases}}개를 사용할 수 있습니다.",
    alias_cap_upsell_benefit_unlimited:
      "{{plan}}에서는 월 {{price}}에 별칭을 무제한으로 사용할 수 있습니다.",
    alias_cap_upsell_alternative:
      "더 필요하면 {{plan}}이 별칭 제한을 없애 줍니다.",
    alias_cap_upsell_title: "별칭 더 받기",
    alias_cap_upsell_cta: "{{plan}}으로 업그레이드",
    special_offer_button: "특별 혜택",
    special_offer_title: "프라이빗 메일을 반값에",
    special_offer_subtitle: "첫 12개월 50% 할인",
    special_offer_terms: "첫 {{months}}개월 {{percent}}% 할인",
    special_offer_price_period: "월",
    special_offer_save_badge: "{{percent}}% 할인",
    special_offer_unavailable:
      "이 혜택은 더 이상 제공되지 않습니다. 일반 가격으로 업그레이드할 수 있습니다.",
    special_offer_checkout_error:
      "결제를 시작하지 못했습니다. 다시 시도하세요.",
    special_offer_was_price: "이전 가격 월 {{price}}",
    special_offer_original_price: "정가: {{price}}",
    special_offer_cta: "{{percent}}% 할인 받기",
    special_offer_feature_aliases: "무제한 별칭",
    special_offer_feature_vanguard: "Vanguard로 강화된 보안",
    special_offer_feature_storage: "500GB 암호화 저장공간",
    special_offer_why_body:
      "Aster는 작은 팀으로 운영되는 독립 기업이며, 여러분의 지원은 저희에게 큰 의미가 있습니다. 구독은 서비스 운영을 유지하고 저희가 매일 정성껏 Aster를 발전시켜 나갈 수 있게 해 줍니다. 이 혜택으로 더 쉽게 시작할 수 있습니다.",
    special_offer_why_label: "이 혜택을 드리는 이유",
    special_offer_feature_vanguard_body: "앱 잠금과 고급 개인정보 보호.",
    special_offer_feature_domains_body: "내 도메인의 주소로 메일을 보내세요.",
    special_offer_feature_domains: "최대 30개의 사용자 지정 도메인",
    special_offer_feature_storage_body:
      "수년간의 메일과 파일을 담을 수 있는 공간입니다.",
    special_offer_feature_aliases_body: "사이트마다 별도의 주소를 사용하세요.",
    special_offer_fine_print:
      "처음 {{months}}개월 동안 월 {{offer_price}}을 결제합니다. 이후에는 설정에서 취소할 때까지 월 {{price}}으로 갱신됩니다.",
    special_offer_dismiss: "이 혜택 다시 보지 않기",
    special_offer_dismissed_toast: "다시 표시하지 않습니다.",
    special_offer_success_title:
      "감사합니다. 이제 Nova를 이용하실 수 있습니다.",
    special_offer_success_body:
      "구독해 주셔서 감사합니다. 보내주신 응원은 저희에게 큰 힘이 됩니다.",
    special_offer_hero_duration: "{{months}}개월 동안",
    special_offer_price_period_year: "연",
    special_offer_hero_duration_year: "첫 1년 동안",
    special_offer_fine_print_year:
      "첫 1년 동안 {{offer_price}}을 결제합니다. 이후에는 설정에서 취소할 때까지 연 {{price}}으로 갱신됩니다.",
    special_offer_billing_period: "결제 주기",
    special_offer_black_friday_title:
      "블랙 프라이데이: {{months}}개월간 {{percent}}% 할인",
    special_offer_black_friday_body:
      "모든 연간 요금제 또는 Star를 제외한 모든 월간 요금제를 처음 {{months}}개월 동안 {{percent}}% 할인된 가격에 이용하세요.",
    holiday_offer_hero_off: "할인",
    holiday_offer_hero_first_months: "처음 {{months}}개월 동안",
    holiday_offer_title: "연말 혜택: {{months}}개월 동안 {{percent}}% 할인",
    holiday_offer_body:
      "모든 연간 요금제 또는 Star를 제외한 모든 월간 요금제의 처음 {{months}}개월을 {{percent}}% 할인받으세요.",
    holiday_offer_mode_label: "혜택 대상",
    holiday_offer_for_me: "나를 위해",
    holiday_offer_as_gift: "선물로",
    holiday_gift_choose_plan: "선물할 요금제 선택",
    holiday_gift_for_term: "{{term}}",
    gift_term_1_month: "1개월",
    gift_term_3_months: "3개월",
    gift_term_6_months: "6개월",
    gift_term_1_year: "1년",
    gift_length_label: "선물 기간",
    gift_star_min_term: "3개월 이상부터 선택할 수 있습니다",
    gift_button_hide: "선물 버튼 숨기기",
    gift_button_dont_show: "선물 버튼 다시 표시하지 않기",
    gift_button_hidden_toast: "선물 버튼을 숨겼습니다.",
    gift_error_limit_reached:
      "이 혜택으로 구매할 수 있는 최대 선물 수에 도달했습니다.",
    gift_error_checkouts_open:
      "완료되지 않은 선물 결제가 여러 개 있습니다. 나중에 다시 시도하세요.",
    gift_error_unavailable: "지금은 선물을 이용할 수 없습니다.",
    gift_error_already_redeemed: "이미 사용된 선물입니다.",
    gift_error_void: "더 이상 유효하지 않은 선물입니다.",
    gift_error_not_found:
      "유효하지 않은 선물 링크입니다. 링크 전체를 복사했는지 확인하세요.",
    gift_error_own_purchase:
      "직접 구매한 선물은 사용할 수 없습니다. 받는 분에게 링크를 보내세요.",
    gift_error_recipient_has_plan:
      "이 계정에는 이미 유료 요금제가 있습니다. 이 선물을 사용하려면 무료 요금제 계정으로 로그인하세요.",
    gift_error_generic: "문제가 발생했습니다. 다시 시도하세요.",
    gift_status_ready: "보낼 준비 완료",
    gift_status_redeemed: "사용됨",
    gift_status_void: "유효하지 않음",
    gift_link_copied: "선물 링크를 복사했습니다",
    gift_row_title: "{{plan}} {{term}}",
    gift_copy_link: "링크 복사",
    gift_buy_unavailable: "지금은 선물을 판매하지 않습니다.",
    gift_purchase_received:
      "구매해 주셔서 감사합니다. 잠시 후 이곳에 선물 링크가 표시됩니다.",
    gift_purchase_cancelled:
      "결제가 취소되었습니다. 요금이 청구되지 않았습니다.",
    gift_back_to_mail: "Mail로 돌아가기",
    gift_page_title: "선물",
    gift_page_body:
      "각 링크를 받을 사람에게 보내세요. 받는 사람은 로그인하거나 계정을 만들어 선물을 받습니다.",
    gift_pending: "결제를 확인하는 중입니다. 곧 이곳에 선물 링크가 표시됩니다.",
    gift_buy_title: "선물하기",
    gift_redeem_unavailable_title: "이 선물은 사용할 수 없습니다",
    gift_redeemed_title: "이제 {{plan}}을(를) 이용할 수 있습니다",
    gift_redeemed_body: "선물은 앞으로 {{term}} 동안 적용됩니다.",
    gift_open_mail: "Aster Mail 열기",
    gift_redeem_title: "Aster {{plan}}을(를) 선물받았습니다",
    gift_redeem_body:
      "누군가 Aster {{plan}} {{term}}을(를) 선물했습니다. 선물을 받으려면 무료 요금제 계정으로 로그인하세요.",
    gift_redeem_cta: "선물 사용하기",
    gift_redeem_fine_print: "선물은 현재 로그인한 계정에 적용됩니다.",
    gift_create_account: "계정 만들기",
    gift_sign_in: "로그인",
    gift_billing_entry_title: "Aster 선물하기",
    gift_billing_entry_body:
      "다른 사람을 위해 Aster를 구매하고 받을 수 있는 링크를 보내세요.",
    gift_billing_entry_cta: "선물하기",
    gift_hero_line: "Aster를 {{percent}}% 저렴하게 선물하기",
    gift_modal_title: "Aster 선물하기",
    gift_page_headline: "Aster를 {{percent}}% 저렴하게 선물하기",
    gift_recipient_benefit:
      "광고 없는 비공개 암호화 받은편지함과 캘린더를 받습니다.",
    gift_offer_ends_on: "{{date}}에 혜택 종료",
    gift_features_title: "{{plan}}에 포함된 기능",
    gift_cta_full: "{{plan}} {{term}}을(를) {{price}}에 선물하기",
    gift_how_it_works: "한 번만 결제합니다. 선물은 갱신되지 않습니다.",
    gift_page_lead:
      "친구나 가족에게 엔드투엔드 암호화로 보호되는 비공개 이메일과 비공개 캘린더를 선물하세요. 요금제와 기간을 선택하고 한 번 결제한 다음 선물 링크를 보내면 됩니다. Aster에는 광고도 투자자도 없으므로 모든 선물이 앞으로의 개발에 도움이 됩니다.",
    gift_history_title: "내 선물",
    special_offer_ends_in: "{{time}} 후 종료",
    special_offer_not_on_star_monthly: "Star 월간 요금제에는 적용되지 않습니다",
    special_offer_renews_at: "{{months}}개월 후 {{price}}로 갱신됩니다",
    special_offer_prices_in_usd:
      "가격은 미국 달러(USD)로 표시되며, 결제도 미국 달러로 이루어집니다.",
    special_offer_success_title_plan:
      "감사합니다. 이제 {{plan}}을(를) 이용 중입니다.",
    special_offer_choose_plan: "요금제 선택",
    plan_billing_terms:
      "구독은 취소할 때까지 표준 요금으로 자동 갱신됩니다. 설정에서 언제든지 취소할 수 있습니다.",
    upgrade_offer_note: "{{percent}}% 할인은 결제 시 적용됩니다.",
    dns_records_for_domain: "이 도메인의 DNS 레코드:",
    add_dns_records_description:
      "소유권을 확인하고 이메일을 활성화하려면 도메인 등록 기관에 이 DNS 레코드를 추가하세요:",
    domains_description:
      "자신의 도메인을 추가하여 주소를 만들고 도메인에서 이메일을 보내세요. 인증된 도메인은 별칭 도메인 선택기에 표시됩니다.",
    domains_page_description:
      "Aster Mail에서 자신의 도메인을 사용하세요. 이미 소유한 도메인을 추가하거나 새 도메인을 구입하면 Aster Mail이 DNS를 설정합니다. 인증된 도메인은 별칭 도메인 선택기에 표시됩니다.",
    add_or_buy_domain: "도메인 추가 또는 구입",
    add_domain_you_own: "소유한 도메인 추가",
    buy_new_domain: "새 도메인 구입",
    search_domains_placeholder: "내 도메인 검색",
    no_matching_domains: "검색과 일치하는 도메인이 없습니다.",
    domains_send_receive_description:
      "이메일을 보내고 받기 위해 자신의 도메인을 추가하세요. 인증을 완료하려면 도메인의 DNS 설정에 접근해야 합니다.",
    verification_failed_retry: "인증에 실패했습니다. 다시 시도하세요.",
    dns_propagation_close_note:
      "DNS 변경 사항이 전파되는 데 최대 48시간이 걸릴 수 있습니다. 이 마법사를 닫고 나중에 인증할 수 있습니다.",
    configure_dns_description:
      "각 단계를 따라 도메인을 설정하세요. Aster는 DNS를 통해 직접 레코드를 확인합니다.",
    domain_input_description:
      "도메인 이름을 입력하세요. 추가하면 Aster가 DNS 설정을 안내합니다.",
    domain_limit_all_used:
      "현재 플랜의 {{count}}개 도메인을 모두 사용했습니다.",
    domain_limit_all_used_one:
      "현재 요금제에는 도메인 1개가 포함되어 있으며 이미 사용 중입니다.",
    domain_without_www_note: "www 또는 https:// 없이 도메인을 입력하세요",
    catch_all_label: "캐치올",
    bimi_adj_added_title: "제목을 추가했습니다.",
    bimi_adj_converted_inline_styles: "인라인 스타일을 속성으로 변환했습니다.",
    bimi_adj_derived_view_box: "viewBox를 추가했습니다.",
    bimi_adj_removed_doctype: "문서 유형 선언을 삭제했습니다.",
    bimi_adj_removed_editor_data: "편집기 데이터를 삭제했습니다.",
    bimi_adj_removed_metadata: "메타데이터를 삭제했습니다.",
    bimi_adj_removed_position: "위치 오프셋을 삭제했습니다.",
    bimi_adj_removed_size: "고정된 너비와 높이를 삭제했습니다.",
    bimi_adj_removed_unsupported_attributes:
      "지원되지 않는 속성을 삭제했습니다.",
    bimi_adj_set_tiny_ps_profile: "SVG 프로필을 Tiny PS로 설정했습니다.",
    bimi_adjustments_title: "Aster가 요구 사항에 맞게 파일을 조정했습니다.",
    bimi_auto_checking:
      "이 페이지가 열려 있는 동안 Aster가 레코드를 자동으로 확인합니다.",
    bimi_check_again: "다시 확인",
    bimi_checking: "확인 중",
    bimi_choose_file: "파일 선택",
    bimi_dmarc_invalid:
      "DMARC 레코드를 읽을 수 없습니다. 올바른 레코드로 교체하세요.",
    bimi_dmarc_missing:
      "p=quarantine 또는 p=reject가 포함된 DMARC 레코드를 추가하세요.",
    bimi_dmarc_not_enforced:
      "DMARC 정책을 p=quarantine 또는 p=reject로 변경하세요.",
    bimi_dmarc_organization_not_enforced:
      "상위 도메인의 DMARC 정책도 quarantine 또는 reject여야 합니다.",
    bimi_dmarc_partial:
      "DMARC 레코드에서 pct 태그를 삭제하거나 100으로 설정하세요.",
    bimi_dmarc_ready: "DMARC 정책이 quarantine 또는 reject입니다.",
    bimi_dmarc_subdomain_policy_none:
      "DMARC 레코드의 sp 태그를 quarantine 또는 reject로 변경하세요.",
    bimi_drop_here: "SVG 로고를 여기로 드래그하세요.",
    bimi_err_doctype_entities:
      "파일에 허용되지 않는 사용자 지정 엔터티가 선언되어 있습니다.",
    bimi_err_empty: "이미지가 비어 있습니다.",
    bimi_err_external_reference:
      "파일이 허용되지 않는 외부 리소스에 연결되어 있습니다.",
    bimi_err_invalid_reference: "파일에 손상된 내부 참조가 있습니다.",
    bimi_err_invalid_value: "파일에 허용되지 않는 속성 값이 포함되어 있습니다.",
    bimi_err_malformed: "올바른 SVG 파일이 아닙니다.",
    bimi_err_missing_view_box:
      "이미지에 viewBox가 없습니다. viewBox를 포함하여 내보내세요.",
    bimi_err_not_square:
      "로고가 정사각형이 아닙니다. 너비와 높이를 같게 만드세요.",
    bimi_err_not_svg: "SVG 이미지가 아닙니다.",
    bimi_err_not_utf8: "텍스트 형식의 SVG 파일이 아닙니다.",
    bimi_err_raster_image:
      "파일에 비트맵 이미지가 포함되어 있습니다. 벡터 도형만 사용하세요.",
    bimi_err_script_content:
      "파일에 허용되지 않는 스크립트가 포함되어 있습니다.",
    bimi_err_text_not_outlined:
      "로고에 텍스트가 포함되어 있습니다. 내보내기 전에 텍스트를 윤곽선으로 변환하세요.",
    bimi_err_too_complex:
      "이미지가 너무 복잡합니다. 단순화한 다음 다시 내보내세요.",
    bimi_err_too_large: "파일이 너무 큽니다.",
    bimi_err_unsupported_element:
      "파일에 허용되지 않는 요소가 포함되어 있습니다.",
    bimi_err_unsupported_style:
      "파일에 필터, 마스크, 스타일시트 등 허용되지 않는 스타일이나 효과가 사용되었습니다.",
    bimi_error_domain_not_active:
      "로고를 게시하기 전에 이 도메인 설정을 완료하세요.",
    bimi_error_file_too_large: "파일이 64 KB보다 큽니다.",
    bimi_error_logo_required: "게시하기 전에 로고를 업로드하세요.",
    bimi_error_not_svg_file: "SVG 파일을 선택하세요.",
    bimi_error_throttled: "잠시 후 다시 시도하세요.",
    bimi_errors_title: "이 파일은 브랜드 로고로 사용할 수 없습니다.",
    bimi_last_checked: "마지막 확인: {time}",
    bimi_logo_public_note:
      "로고는 공개됩니다. 내 메일을 받는 모든 사람이 로고를 볼 수 있습니다.",
    bimi_logo_ready: "로고가 요구 사항을 충족합니다.",
    bimi_managed_note:
      "Aster에서 구입한 도메인이므로 DNS 레코드가 자동으로 추가됩니다.",
    bimi_preview_alt: "브랜드 로고 미리보기",
    bimi_preview_dark: "다크",
    bimi_preview_inbox_subject: "최신 소식",
    bimi_preview_inbox_title: "받은편지함에서 보이는 모습",
    bimi_preview_light: "라이트",
    bimi_publish: "로고 게시",
    bimi_publishing: "게시 중",
    bimi_record_conflict:
      "이 도메인에 다른 BIMI 레코드가 있습니다. 이 레코드만 남도록 다른 레코드를 삭제하세요.",
    bimi_record_external:
      "기존 BIMI 레코드가 다른 호스트를 가리킵니다. Aster 호스팅을 사용하려면 이 레코드로 교체하세요.",
    bimi_record_host: "호스트",
    bimi_record_missing:
      "레코드가 아직 표시되지 않습니다. DNS 변경 사항이 반영되는 데 최대 48시간이 걸릴 수 있습니다.",
    bimi_record_removed:
      "Aster에서 이 레코드를 더 이상 찾을 수 없습니다. DNS 제공업체에서 다시 추가하세요.",
    bimi_record_published: "레코드가 게시되었습니다.",
    bimi_record_title: "DNS 제공업체에서 이 레코드를 추가하세요",
    bimi_record_type: "유형",
    bimi_copy_field: "{field} 복사",
    bimi_record_value: "값",
    bimi_replace_logo: "로고 교체",
    bimi_req_auth_fail: "먼저 이 도메인의 SPF 및 DKIM 레코드를 확인하세요.",
    bimi_req_auth_ok: "SPF와 DKIM이 확인되었습니다.",
    bimi_req_auth_title: "메일 인증",
    bimi_req_dmarc_title: "DMARC 적용",
    bimi_req_not_checked: "아직 확인하지 않았습니다.",
    bimi_requirements_title: "요구 사항",
    bimi_row_attention:
      "로고가 게시되었지만 더 이상 충족되지 않는 요구 사항이 있습니다.",
    bimi_row_draft:
      "로고가 준비되었습니다. 게시하면 사용을 시작할 수 있습니다.",
    bimi_row_external:
      "이 도메인에는 다른 호스트를 가리키는 BIMI 레코드가 있습니다.",
    bimi_row_inactive: "브랜드 로고를 추가하려면 이 도메인 설정을 완료하세요.",
    bimi_row_live: "로고가 게시되었습니다.",
    bimi_row_off:
      "브랜드 로고를 지원하는 받은편지함에서 메일 옆에 로고를 표시합니다.",
    bimi_row_pending: "DNS 레코드를 추가한 다음 다시 확인하세요.",
    bimi_row_pending_managed:
      "DNS 레코드를 게시하는 중입니다. 몇 분 정도 걸릴 수 있습니다.",
    bimi_rule_safe: "스크립트나 외부 링크 없음",
    bimi_rule_size: "Aster가 최적화한 후 32KB 이하",
    bimi_rule_square: "너비와 높이가 같은 정사각형",
    bimi_rule_svg: "SVG 파일",
    bimi_rule_vector: "벡터 도형만 사용하고 텍스트는 윤곽선으로 변환",
    bimi_rules_title: "파일 요구 사항",
    bimi_set_up: "설정",
    bimi_state_attention: "확인 필요",
    bimi_state_draft: "게시되지 않음",
    bimi_state_external: "외부에서 관리됨",
    bimi_state_live: "활성",
    bimi_state_pending: "DNS 대기 중",
    bimi_step_logo: "로고",
    bimi_step_of: "{total}단계 중 {current}단계",
    bimi_step_publish: "게시",
    bimi_title: "브랜드 로고",
    mta_sts_title: "MTA-STS",
    mta_sts_set_up: "설정",
    mta_sts_state_locked: "유료 요금제",
    mta_sts_state_retiring: "끄는 중",
    mta_sts_state_pending_dns: "DNS 대기 중",
    mta_sts_state_pending_certificate: "인증서 발급 중",
    mta_sts_state_live: "활성",
    mta_sts_state_attention: "확인 필요",
    mta_sts_row_off: "이 도메인으로 보내는 메일에 암호화된 연결을 요구합니다.",
    mta_sts_row_locked:
      "호스팅 MTA-STS는 Nova, Supernova, Duo, Family에서 사용할 수 있습니다.",
    mta_sts_row_retiring:
      "정책을 끄는 중입니다. 발신자의 캐시된 사본이 만료되면 더 이상 암호화를 요구하지 않습니다.",
    mta_sts_row_pending_dns: "MTA-STS 설정에 표시된 DNS 레코드를 추가하세요.",
    mta_sts_row_pending_dns_managed:
      "Aster가 DNS 레코드를 추가하고 있습니다. 몇 분 정도 걸릴 수 있습니다.",
    mta_sts_row_pending_certificate:
      "DNS 레코드가 준비되었습니다. Aster가 인증서를 발급하고 있습니다.",
    mta_sts_row_live: "발신자가 정책을 찾아 사용할 수 있습니다.",
    mta_sts_row_attention:
      "변경 사항이 있습니다. MTA-STS 설정을 열어 확인하세요.",
    mta_sts_row_inactive: "MTA-STS를 설정하려면 먼저 이 도메인을 인증하세요.",
    mta_sts_attention_plan:
      "현재 요금제에는 호스팅 MTA-STS가 포함되어 있지 않습니다. 정책을 유지하려면 요금제를 업그레이드하세요.",
    mta_sts_attention_domain:
      "이 도메인이 인증되지 않아 Aster가 정책을 제공하지 않습니다. 다시 제공하려면 도메인을 인증하세요.",
    mta_sts_attention_certificate:
      "Aster가 정책 호스트의 인증서를 발급하지 못했습니다. CNAME 레코드가 표시된 값과 일치하는지 확인한 다음 다시 확인하세요.",
    mta_sts_attention_records:
      "하나 이상의 DNS 레코드가 없거나 일치하지 않습니다. 표시된 값에 맞게 업데이트하세요.",
    mta_sts_record_policy_host: "정책 호스트",
    mta_sts_record_policy_id: "정책 ID",
    mta_sts_record_tls_reporting: "TLS 보고",
    mta_sts_record_optional: "선택 사항",
    mta_sts_status_ok: "확인됨",
    mta_sts_status_missing: "아직 없음",
    mta_sts_status_wrong: "일치하지 않음",
    mta_sts_status_stale: "이전 ID",
    mta_sts_status_multiple: "레코드가 여러 개임",
    mta_sts_error_throttled:
      "변경을 너무 빠르게 하고 있습니다. 몇 분 후에 다시 시도하세요.",
    mta_sts_error_registrar:
      "Aster가 등록 기관의 DNS 레코드를 업데이트하지 못했습니다. 나중에 다시 시도하세요.",
    mta_sts_error_record_conflict:
      "이 도메인에 다른 MTA-STS 레코드가 이미 있습니다. 해당 레코드를 삭제한 다음 다시 시도하세요.",
    mta_sts_error_domain_in_use:
      "이 도메인의 MTA-STS는 다른 계정에서 이미 설정되어 있습니다.",
    mta_sts_error_capacity:
      "지금은 Aster가 새 MTA-STS 정책을 설정할 수 없습니다. 나중에 다시 시도하세요.",
    mta_sts_error_not_verified: "MTA-STS를 켜기 전에 이 도메인을 인증하세요.",
    mta_sts_error_unsupported:
      "이 도메인은 호스팅 MTA-STS를 사용할 수 없습니다.",
    mta_sts_error_not_enabled: "이 도메인에 MTA-STS가 켜져 있지 않습니다.",
    mta_sts_locked_description:
      "호스팅 MTA-STS는 다른 메일 서버가 암호화된 연결로만 내 도메인에 메일을 전달하도록 알립니다. Nova, Supernova, Duo, Family에서 사용할 수 있습니다.",
    mta_sts_intro:
      "MTA-STS는 다른 메일 서버가 암호화되고 검증된 연결로만 내 도메인에 메일을 전달하도록 알립니다. 정책 파일과 인증서는 Aster가 대신 호스팅합니다.",
    mta_sts_mode_label: "모드",
    mta_sts_mode_testing: "테스트",
    mta_sts_mode_testing_description:
      "발신자는 연결 문제를 보고하지만 안전한 연결에 실패해도 메일을 전달합니다. 이 모드로 시작하세요.",
    mta_sts_mode_enforce: "강제",
    mta_sts_mode_enforce_description:
      "발신자는 안전하게 연결할 수 없으면 메일을 전달하지 않습니다.",
    mta_sts_turn_on: "켜기",
    mta_sts_turning_on: "켜는 중",
    mta_sts_save_mode: "모드 저장",
    mta_sts_records_title: "DNS 레코드",
    mta_sts_records_description:
      "DNS 제공업체에서 이 레코드를 추가하세요. Aster가 자동으로 확인합니다.",
    mta_sts_records_managed:
      "이 도메인의 DNS는 Aster가 관리하며 이 레코드를 대신 추가합니다.",
    mta_sts_tls_reporting_description:
      "TLS 보고 레코드는 선택 사항입니다. 발신자에게 연결 문제를 Aster에 보고하도록 요청합니다.",
    mta_sts_certificate_pending:
      "Aster가 정책 호스트의 인증서를 발급하고 있습니다. 보통 몇 분 정도 걸립니다.",
    mta_sts_live_message: "정책이 {url}에서 활성화되었습니다.",
    mta_sts_policy_preview: "정책 파일",
    mta_sts_retiring_message:
      "MTA-STS를 끄는 중입니다. {date}까지 발신자는 none 모드의 정책을 받으며, 그 후 Aster가 정책 제공을 중단합니다. MTA-STS를 유지하려면 다시 켜세요.",
    mta_sts_turn_off: "MTA-STS 끄기",
    mta_sts_turn_off_description:
      "발신자의 캐시된 정책이 만료되면 더 이상 암호화된 연결을 요구하지 않습니다.",
    mta_sts_turn_off_title: "MTA-STS를 끄시겠습니까?",
    mta_sts_turn_off_body:
      "발신자가 캐시된 사본을 업데이트할 수 있도록 Aster가 8일 동안 none 모드의 정책을 제공한 후 제공을 중단합니다. 그 후에 DNS 레코드를 삭제할 수 있습니다.",
    mta_sts_turn_off_confirm: "끄기",
    mta_sts_check_again: "다시 확인",
    mta_sts_checking: "확인 중",
    mta_sts_last_checked: "마지막 확인: {date}",
    mta_sts_plan_feature: "호스팅 MTA-STS",
    mta_sts_plan_feature_description:
      "Aster가 맞춤 도메인의 MTA-STS 정책을 호스팅하므로 발신자는 암호화된 연결로만 메일을 전달합니다.",
    bimi_turn_off: "끄기",
    bimi_turn_off_body:
      "로고 호스팅이 즉시 중단되며 받은편지함에는 대신 기본 아이콘이 표시됩니다.",
    bimi_turn_off_confirm: "끄기",
    bimi_turn_off_description: "받은편지함에 로고 표시를 중지합니다.",
    bimi_turn_off_remove_record:
      "DNS 제공업체에서 default._bimi TXT 레코드를 삭제하세요.",
    bimi_turn_off_title: "브랜드 로고를 끄시겠습니까?",
    bimi_uploading: "업로드 중",
    bimi_verified_mark_note:
      "일부 받은편지함은 인증된 마크 인증서가 있는 도메인에만 브랜드 로고를 표시합니다.",
    catch_all_description: "이 도메인의 모든 주소로 보낸 이메일을 수신합니다",
    set_host_root:
      "호스트를 @로 설정하세요. 제공업체가 도메인 이름을 자동으로 추가하므로 도메인 이름은 입력하지 마세요.",
    use_exact_host:
      "아래 표시된 정확한 호스트/이름을 사용하세요 (선택자 접두사 포함)",
    verification_description:
      "TXT 레코드를 추가하여 이 도메인의 소유권을 증명하세요. 다른 레코드를 확인하기 전에 필수입니다.",
    mx_description:
      "수신 이메일을 Aster의 메일 서버로 라우팅합니다. 이 레코드가 없으면 사용자 정의 도메인에서 이메일을 받을 수 없습니다.",
    spf_description:
      "도메인을 대신하여 Aster가 이메일을 보낼 수 있도록 승인합니다. 이메일이 스팸으로 표시되는 것을 방지합니다.",
    dkim_description:
      "도메인에서 보낸 이메일이 진짜이고 변조되지 않았는지 확인하기 위한 암호화 서명을 추가합니다.",
    dmarc_description:
      "SPF 또는 DKIM 검사에 실패한 이메일을 수신 서버가 처리하는 방법을 정의합니다. 도메인이 스푸핑되는 것을 방지합니다.",
    verification_help:
      '대부분의 등록 기관에는 DNS 또는 영역 편집기 섹션이 있습니다. "레코드 추가" 또는 "DNS 관리"와 같은 옵션을 찾으세요. 레코드 유형으로 TXT를 선택하세요.',
    mx_help:
      "MX 레코드는 다른 메일 서버에 도메인의 이메일을 어디로 배달할지 알려줍니다. 우선순위 번호는 서버를 시도하는 순서를 정하며, 낮은 번호부터 시도합니다.",
    spf_help:
      "SPF 레코드는 도메인에 대한 이메일 전송이 승인된 메일 서버를 지정하는 TXT 레코드입니다. 도메인당 하나의 SPF 레코드만 있어야 합니다.",
    dkim_help:
      "DKIM은 Ed25519 암호화 서명을 사용합니다. Aster를 통해 보낸 각 이메일은 개인 키로 서명되며, 수신 서버는 DNS의 이 공개 키를 사용하여 서명을 확인합니다.",
    dmarc_help:
      'DMARC는 SPF와 DKIM을 기반으로 인증되지 않은 이메일이 처리되는 방식을 제어합니다. "quarantine" 정책은 수신자에게 의심스러운 이메일을 스팸으로 표시하도록 지시합니다.',
    host_required: "{{label}} 호스트를 입력하세요.",
    host_invalid_characters:
      "{{label}} 서버 이름에 사용할 수 없는 문자가 있습니다. mail.example.com과 같이 호스트 이름만 입력하세요.",
    host_private_address:
      "로컬이나 사설 주소가 아닌 공개 메일 서버를 입력하세요. 제공업체가 알려준 공개 호스트 이름을 사용하세요.",
    incoming_server_invalid:
      "유효한 서버 주소가 아닙니다. imap.example.com과 같이 호스트 이름만 입력하세요.",
    incoming_port_error: "1에서 65535 사이의 포트 번호를 입력하세요.",
    incoming_mail_server: "수신 메일 서버",
    smtp_server: "SMTP 서버",
    smtp_server_required: "SMTP 서버 호스트를 입력하세요.",
    smtp_server_invalid:
      "유효한 발신 서버가 아닙니다. smtp.example.com과 같이 호스트 이름만 입력하세요.",
    smtp_private_address_error:
      "로컬이나 사설 주소가 아닌 공개 메일 서버를 입력하세요. 제공업체가 알려준 공개 호스트 이름을 사용하세요.",
    smtp_port_error: "1에서 65535 사이의 포트 번호를 입력하세요.",
    smtp_username_required: "SMTP 사용자 이름을 입력하세요.",
    smtp_password_required: "SMTP 비밀번호를 입력하세요.",
    label_color_invalid:
      "이 색상은 사용할 수 없습니다. 팔레트에서 색상을 선택하세요.",
    smtp_test_failed:
      "발신 서버 테스트에 실패했습니다. 아래의 서버, 포트, 비밀번호를 확인하세요.",
    deleted_emails_count: "{{count}}개의 이메일이 삭제됨",
    edit_external_account_description:
      "외부 계정 설정을 업데이트합니다. 자격 증명을 변경하려면 다시 입력하세요.",
    add_external_account_description:
      "이메일을 가져오기 위해 외부 POP3 또는 IMAP 계정을 연결합니다.",
    account_info: "계정 정보",
    incoming_mail: "수신 메일",
    protocol: "프로토콜",
    server_host: "서버 호스트",
    port: "포트",
    username: "사용자 이름",
    use_tls: "TLS 사용",
    outgoing_mail_smtp: "발신 메일 (SMTP)",
    same_as_incoming: "수신과 동일",
    smtp_server_host: "SMTP 서버 호스트",
    smtp_username: "SMTP 사용자 이름",
    smtp_password: "SMTP 비밀번호",
    label: "라벨",
    label_name: "라벨 이름",
    label_color: "라벨 색상",
    label_name_placeholder: "예: 직장 메일",
    sync_settings: "동기화 설정",
    sync_frequency: "동기화 빈도",
    imap_folders: "IMAP 폴더",
    fetch_folders: "폴더 가져오기",
    msgs: "메시지",
    new: "새로운",
    showing_folders: "{{total}}개 중 {{shown}}개 폴더 표시",
    no_folders_found: "폴더를 찾을 수 없습니다.",
    advanced_settings: "고급 설정",
    tls_method: "TLS 방식",
    connection_timeout: "연결 시간 초과 (초)",
    import_existing_mail: "기존 메일 가져오기",
    import_existing_mail_off: "계정을 추가한 뒤에 도착하는 메일만 가져옵니다.",
    import_existing_mail_on: "계정에 이미 있는 메일도 가져옵니다.",
    test_connection: "연결 테스트",
    test_smtp: "SMTP 테스트",
    syncing: "동기화 중...",
    syncing_progress: "동기화 중 ({{processed}}/{{total}})",
    fetching_emails: "이메일 가져오는 중...",
    sync_failed:
      "동기화가 완료되지 않았습니다. Aster Mail이 자동으로 다시 시도하며, 양쪽의 메일은 안전합니다.",
    not_synced: "동기화되지 않음",
    sync_failed_detail:
      "{{time}}의 최근 동기화가 완료되지 않았습니다. 다시 시도하거나 계정 비밀번호를 확인하세요.",
    external_accounts: "외부 계정",
    external_accounts_description:
      "외부 이메일 계정을 연결하여 다른 제공업체에서 이메일을 가져오고 보내세요.",
    add_account: "계정 추가",
    remove_account: "계정 제거",
    no_external_accounts: "외부 계정 없음",
    no_external_accounts_description:
      "다른 제공업체에서 이메일을 가져오고 보내기 위해 외부 이메일 계정을 연결하세요",
    external_account_count: "{{count}}개의 외부 계정",
    external_account_health_summary: "동기화 상태",
    external_account_health_ok: "정상",
    external_account_health_failing: "오류",
    external_account_health_reauth: "로그인 필요",
    email_count: "{{count}}개의 이메일",
    purge_confirm_message:
      "{{email}}에서 가져온 {{count}}개의 이메일이 영구적으로 삭제됩니다. 이 작업은 취소할 수 없습니다.",
    this_account: "이 계정",
    storage_limit_reached: "저장 공간 제한에 도달했습니다",
    auto_forward_title: "자동 전달",
    forwarding_conditions_newer:
      "이 규칙은 이 앱 버전에서 지원하지 않는 필터를 사용합니다. 필터를 변경하려면 앱을 새로고침하거나 업데이트하세요.",
    forwarding_conditions_unreadable:
      "이 조건을 읽을 수 없어 이 규칙은 메일을 전달하지 않습니다. 규칙을 편집하거나 제거하세요.",
    forwarding_unreadable_badge: "전달 안 함",
    forwarding_addresses_changed:
      "이 규칙은 여기에 표시되지 않은 주소로도 전달합니다. 새로고침한 다음 규칙을 다시 편집하세요.",
    forwarding_failed_badge: "전달되지 않음",
    forwarding_failed_encryption:
      "암호화 필수가 켜져 있지만 {{ address }}에 PGP 키가 없어 메시지가 전달되지 않습니다. 암호화 설정에서 암호화 필수를 끄거나 수신자의 공개 키를 추가하세요.",
    forwarding_failed_generic:
      "{{ address }}(으)로의 마지막 전달에 실패했습니다: {{ error }}",
    forwarding_failed_count: "전달되지 않은 메시지: {{ count }}",
    forwarding_pending_verification: "확인 대기 중",
    resend_verification_email: "확인 이메일 다시 보내기",
    forwarding_awaiting_verification:
      "전달을 시작하려면 {{ addresses }}(으)로 보낸 코드를 입력하세요.",
    forwarding_verification_sent:
      "확인 이메일을 {{ address }}(으)로 보냈습니다. 확인 후 전달이 시작됩니다.",
    forwarding_verification_resent:
      "확인 이메일을 {{ address }}(으)로 다시 보냈습니다",
    forwarding_confirmed_success:
      "주소를 확인했습니다. 전달이 활성화되었습니다.",
    forwarding_confirmed_failed:
      "이 확인 링크는 유효하지 않거나 만료되었습니다. 규칙에서 새로 보내세요.",
    forwarding_enter_code: "{{ address }}의 확인 코드",
    forwarding_code_placeholder: "8자리 코드",
    forwarding_confirm_code: "확인",
    forwarding_resend_code: "코드 다시 보내기",
    forwarding_code_confirmed:
      "{{ address }} 주소가 확인되었습니다. 이제 이 주소로 전달됩니다.",
    forwarding_code_invalid:
      "코드가 올바르지 않습니다. 확인 이메일을 확인하고 다시 시도하세요.",
    forwarding_code_expired:
      "이 코드는 만료되었습니다. 확인 이메일을 다시 보내 새 코드를 받으세요.",
    forwarding_code_attempts_exhausted:
      "잘못된 코드를 너무 많이 입력했습니다. 확인 이메일을 다시 보내 새 코드를 받으세요.",
    forwarding_send_failed:
      "{{ address }}(으)로 확인 이메일을 보내지 못했습니다. 다시 보내서 재시도하세요.",
    forwarding_send_rejected:
      "{{ address }}의 메일 서버가 확인 이메일을 거부했습니다. 주소를 확인한 후 다시 보내세요.",
    auto_forward_description:
      "조건에 따라 수신 이메일을 다른 주소로 자동으로 전달합니다. Aster 서버는 이메일이 도착하면 확인하며, 조건에는 메시지 본문과 첨부 파일 정보가 포함될 수 있습니다. 이 확인 과정에서 이메일 내용은 저장되거나 로그에 기록되지 않으며, 종단간 암호화된 이메일의 내용은 읽을 수 없습니다.",
    add_rule: "규칙 추가",
    edit_forwarding_rule: "전달 규칙 편집",
    create_forwarding_rule: "전달 규칙 만들기",
    no_forwarding_rules: "전달 규칙 없음",
    create_rule_description:
      "이메일을 다른 주소로 자동 전달하는 규칙을 만드세요",
    try_different_search: "다른 검색어를 시도해 보세요",
    allowlist_title: "허용 목록",
    allowlist_description:
      "허용된 발신자의 이메일은 스팸으로 표시되지 않습니다.",
    add_to_allowlist: "허용 목록에 추가",
    entire_domain: "전체 도메인",
    unreadable_entry_title: "읽을 수 없는 항목",
    unreadable_entry_hint:
      "이 기기에서는 이 항목을 읽을 수 없습니다. 삭제할 때까지는 계속 적용됩니다.",
    unreadable_entries_notice:
      "일부 항목은 이 기기에서 읽을 수 없어 여기에 표시되지 않습니다.",
    external_accounts_limit_reached:
      "최대 {{count}}개의 계정을 연결할 수 있습니다. 다른 계정을 추가하려면 먼저 하나를 제거하세요.",
    ext_v2_smtp_verify_failed:
      "SMTP 서버가 로그인을 거부했습니다. 서버, 포트, 사용자 이름, 비밀번호를 확인한 후 다시 시도하세요.",
    ext_v2_send_only_credentials_invalid:
      "일부 발송 정보가 올바르지 않습니다. 각 항목을 확인한 후 다시 시도하세요.",
    ext_v2_mode_invalid: "이 계정 유형은 지원되지 않습니다.",
    ext_v2_mode_unavailable: "이 계정 유형은 현재 계정에서 사용할 수 없습니다.",
    ext_v2_from_not_verified: "이 계정에서는 인증된 주소로만 보낼 수 있습니다.",
    ext_v2_account_paused_send:
      "이 계정은 일시 중지되어 메일을 보낼 수 없습니다. 다시 사용하려면 요금제를 업그레이드하거나 다른 계정을 제거하세요.",
    ext_v2_account_changed:
      "편집하는 동안 이 계정이 변경되었습니다. 페이지를 새로고침한 후 다시 시도하세요.",
    ext_v2_test_throttled:
      "연결 테스트 횟수가 너무 많습니다. 몇 분 후에 다시 시도하세요.",
    ext_v2_send_only_limit_reached:
      "요금제의 발송 전용 계정 한도에 도달했습니다.",
    ext_v2_sync_limit_reached: "요금제의 동기화 계정 한도에 도달했습니다.",
    ext_v2_protocol_tooltip_smtp: "계정의 SMTP 서버를 통해 보냅니다",
    ext_v2_send_only_badge: "발송 전용",
    ext_v2_send_only_tooltip:
      "Aster Mail은 이 주소로 메일을 보내지만 메일을 가져오지는 않습니다.",
    ext_v2_plan_paused_badge: "일시 중지됨",
    ext_v2_plan_paused_tooltip:
      "이 계정은 요금제 한도를 초과하여 일시 중지되었습니다. 다시 사용하려면 요금제를 업그레이드하세요.",
    ext_v2_sync_limit_footer:
      "동기화 계정 한도에 도달했습니다. 발송 전용 계정은 계속 추가할 수 있습니다.",
    ext_v2_send_only_limit_footer:
      "발송 전용 계정 한도에 도달했습니다. 동기화 계정은 계속 추가할 수 있습니다.",
    ext_v2_mode_chooser_title: "계정 추가",
    ext_v2_mode_chooser_description:
      "Aster Mail이 이 계정을 어떻게 사용할지 선택하세요.",
    ext_v2_mode_sync_title: "메일 동기화",
    ext_v2_mode_sync_description:
      "Aster Mail이 계정에서 메일을 가져오고 해당 계정으로 보낼 수도 있습니다.",
    ext_v2_mode_send_only_title: "발송 전용",
    ext_v2_mode_send_only_description:
      "주소의 SMTP 서버를 통해 보냅니다. Aster Mail은 이 계정의 메일을 가져오지 않습니다.",
    ext_v2_upgrade_badge: "업그레이드",
    ext_v2_send_only_add_title: "발송 전용 계정 추가",
    ext_v2_send_only_edit_title: "발송 전용 계정 편집",
    ext_v2_send_only_description:
      "이메일 제공업체의 SMTP 정보를 입력하세요. Aster Mail은 비밀번호를 암호화하며 이 계정의 메일을 가져오지 않습니다.",
    ext_v2_from_address: "보내는 주소",
    ext_v2_from_name: "표시 이름",
    ext_v2_send_only_verify_note:
      "저장하면 Aster Mail이 SMTP 서버에 로그인하여 이 정보를 확인합니다.",
    ext_v2_send_only_verifying: "확인 중...",
    ext_v2_field_host_invalid: "올바른 SMTP 서버 이름을 입력하세요.",
    ext_v2_field_port_invalid: "포트 465, 587 또는 2525를 사용하세요.",
    ext_v2_field_username_invalid: "올바른 사용자 이름을 입력하세요.",
    ext_v2_field_password_invalid: "올바른 비밀번호를 입력하세요.",
    ext_v2_field_from_address_invalid: "올바른 이메일 주소를 입력하세요.",
    ext_v2_field_from_name_invalid:
      "표시 이름은 한 줄이어야 하며 128자 이하여야 합니다.",
    ext_v2_usage_send_only_accounts: "발송 전용 계정",
    ext_v2_oauth_limit_reason: "요금제의 외부 계정 한도에 도달했습니다.",
    ext_v2_upgrade_send_only_note:
      "업그레이드하면 발송 전용 계정을 더 추가할 수 있습니다.",
    ext_v2_plan_free_import: "1개, 단방향 가져오기",
    ext_v2_plan_tip_external_accounts:
      "IMAP 또는 POP3로 다른 이메일 계정의 메일을 Aster Mail로 가져옵니다. Free 요금제에서는 한 계정의 메일을 단방향으로 가져옵니다.",
    ext_v2_plan_f_send_only_accounts: "발송 전용 계정",
    ext_v2_plan_tip_send_only_accounts:
      "다른 주소의 SMTP 서버를 통해 해당 주소로 보냅니다. Aster Mail은 이 계정의 메일을 가져오지 않습니다.",
    ext_v2_plan_f_two_way_sync: "양방향 동기화",
    ext_v2_plan_tip_two_way_sync:
      "Aster Mail에서 메일을 읽거나, 별표를 표시하거나, 이동하거나, 삭제하면 다른 계정에도 같은 변경이 적용됩니다.",
    ext_v2_plan_f_instant_sync: "즉시 동기화",
    ext_v2_plan_tip_instant_sync:
      "다른 계정의 새 메일이 일정에 따르지 않고 전달되는 즉시 도착합니다.",
    ext_v2_plan_f_source_cleanup: "원본에서 삭제",
    ext_v2_plan_tip_source_cleanup:
      "메일이 Aster Mail에 안전하게 저장되면 다른 계정에서 오래된 사본을 삭제합니다.",
    ext_v2_plan_f_catch_all_send: "모든 캐치올 주소에서 보내기",
    ext_v2_plan_tip_catch_all_send:
      "캐치올이 켜진 사용자 지정 도메인의 모든 주소에서 보내고 답장할 수 있습니다.",
    ext_v2_plan_f_custom_domain_primary: "사용자 지정 도메인을 기본 주소로",
    ext_v2_plan_tip_custom_domain_primary:
      "내 도메인의 주소를 계정의 기본 주소로 설정합니다.",
    ext_v2_plan_feat_external_accounts: "양방향 동기화 외부 계정 {{value}}개",
    ext_v2_plan_desc_external_accounts:
      "양방향 동기화, 즉시 전달, 원본의 오래된 메일 정리",
    ext_v2_plan_synced_accounts_suffix: "외부 계정 (양방향 동기화)",
    ext_v2_rule_field_source: "수신 경로",
    ext_v2_rule_source_aster: "Aster 주소",
    ext_v2_notify_sources_title: "소스",
    ext_v2_notify_sources_description: "새 메일 알림을 받을 소스를 선택하세요.",
    ext_v2_notify_source_all: "모든 새 메일",
    ext_v2_notify_source_none: "없음",
    ext_v2_notify_source_save_failed:
      "알림 설정이 저장되지 않았습니다. 다시 시도하세요.",
    ext_v2_source_removed: "삭제된 소스",
    ext_v2_source_device: "기기에서 가져오기",
    ext_v2_source_forwarding: "전달된 메일",
    ext_v2_protocol_tooltip_oauth:
      "제공업체에 로그인하여 연결되었습니다. Aster Mail은 비밀번호를 볼 수 없습니다.",
    ext_v2_all_limits_footer:
      "동기화 계정과 발송 전용 계정 한도에 도달했습니다. 다른 계정을 추가하려면 계정을 삭제하거나 요금제를 업그레이드하세요.",
    ext_v2_usage_synced_accounts: "동기화 계정",
    ext_v2_usage_over_limit_note:
      "요금제 한도를 초과한 계정은 일시 중지됩니다. 다시 사용하려면 요금제를 업그레이드하거나 계정을 삭제하세요.",
    ext_v2_label_description:
      "Aster Mail은 이 계정의 메일에 이 라벨을 추가합니다.",
    ext_v2_folders_inbox_note:
      "받은편지함은 항상 동기화됩니다. 동기화할 다른 폴더를 선택하세요.",
    ext_v2_tls_description: "서버 연결을 암호화합니다.",
    ext_v2_smtp_same_description:
      "받는 메일 사용자 이름과 비밀번호로 보내는 서버에 로그인합니다.",
    ext_v2_folders_selected: "{{total}}개 중 {{selected}}개 선택됨",
    ext_v2_sync_frequency_description:
      "Aster Mail이 이 계정의 새 메일을 확인하는 빈도입니다.",
    ext_v2_advanced_description: "암호화 방식 및 연결 시간 제한.",
    ext_v2_tls_method_description: "서버 연결을 암호화하는 방식입니다.",
    ext_v2_timeout_description:
      "연결이 실패하기 전까지 서버를 기다리는 시간(초)입니다.",
    ext_v2_two_way_needs_imap:
      "양방향 동기화는 IMAP 계정과 로그인으로 연결한 계정에서만 작동합니다.",
    ext_v2_two_way_unverified:
      "양방향 동기화를 켜려면 먼저 이 계정의 연결을 테스트하세요.",
    ext_v2_two_way_needs_folders:
      "양방향 동기화를 켜려면 먼저 동기화할 폴더를 선택하세요.",
    ext_v2_cleanup_needs_two_way:
      "서버의 메일을 정리하려면 먼저 양방향 동기화를 켜세요.",
    ext_v2_two_way_title: "양방향 동기화",
    ext_v2_two_way_label: "변경 사항을 이 계정에 다시 보내기",
    ext_v2_two_way_description:
      "Aster에서 메일을 읽거나, 플래그를 지정하거나, 이동하거나, 삭제하면 {{email}}에도 같은 변경이 적용됩니다.",
    ext_v2_two_way_on: "양방향 동기화가 켜져 있습니다.",
    ext_v2_two_way_off: "양방향 동기화가 꺼져 있습니다.",
    ext_v2_two_way_confirm_title: "양방향 동기화를 켜시겠습니까?",
    ext_v2_two_way_confirm_message:
      "Aster에서 메일을 읽거나, 플래그를 지정하거나, 이동하거나, 삭제하면 {{email}}에도 같은 변경이 적용됩니다. Aster에서 삭제한 메시지는 {{email}}에서도 휴지통으로 이동합니다.",
    ext_v2_two_way_confirm_action: "켜기",
    ext_v2_two_way_matching:
      "Aster가 기존 메일을 {{email}}의 메일과 대조하고 있습니다. 지금까지 메시지 {{count}}개를 대조했습니다.",
    ext_v2_two_way_pending:
      "변경 사항 {{count}}개가 동기화를 기다리고 있습니다.",
    ext_v2_two_way_failing:
      "변경 사항 {{count}}개가 {{email}}에 반영되지 않았습니다. Aster가 자동으로 다시 시도합니다.",
    ext_v2_two_way_up_to_date: "모든 변경 사항이 동기화되었습니다.",
    ext_v2_two_way_paused_no_trash:
      "Aster가 {{email}}에서 휴지통 폴더를 찾을 수 없어 양방향 동기화가 일시 중지되었습니다.",
    ext_v2_cleanup_title: "서버 정리",
    ext_v2_cleanup_description:
      "Aster가 저장한 후 {{email}}의 오래된 메일을 휴지통으로 이동합니다. 플래그가 지정된 메일은 그대로 유지됩니다.",
    ext_v2_cleanup_label: "메일을 휴지통으로 이동하는 시점",
    ext_v2_cleanup_never: "안 함",
    ext_v2_cleanup_days: "{{count}}일 후",
    ext_v2_cleanup_review_title: "첫 정리 검토",
    ext_v2_cleanup_review_description:
      "Aster가 메일을 이동하기 전에 첫 정리에 포함되는 항목을 확인하세요.",
    ext_v2_cleanup_preview: "검토",
    ext_v2_cleanup_summary_count:
      "메시지 {{count}}개가 {{email}}의 휴지통으로 이동됩니다.",
    ext_v2_cleanup_summary_none:
      "아직 이동할 만큼 오래된 메시지가 없습니다. 해당하는 메시지가 생기면 정리가 실행됩니다.",
    ext_v2_cleanup_summary_oldest: "가장 오래된 메시지: {{date}}",
    ext_v2_cleanup_summary_folders: "폴더: {{folders}}",
    ext_v2_cleanup_skipped_flagged:
      "플래그가 지정된 메시지 {{count}}개는 그대로 유지됩니다.",
    ext_v2_cleanup_skipped_no_id:
      "Aster가 정확하게 대조할 수 없어 메시지 {{count}}개는 그대로 유지됩니다.",
    ext_v2_cleanup_confirm: "정리 켜기",
    ext_v2_cleanup_active:
      "{{count}}일보다 오래된 메일은 Aster가 저장한 후 {{email}}의 휴지통으로 이동됩니다.",
    ext_v2_cleanup_confirmed: "서버 정리가 켜졌습니다.",
    ext_v2_cleanup_saved: "정리 설정이 저장되었습니다.",
    ext_v2_cleanup_paused_plan:
      "요금제에 포함되어 있지 않아 정리가 일시 중지되었습니다.",
    ext_v2_cleanup_paused_no_trash:
      "Aster가 {{email}}에서 휴지통 폴더를 찾을 수 없어 정리가 일시 중지되었습니다.",
    ext_v2_cleanup_history: "정리 기록",
    ext_v2_cleanup_history_empty: "아직 실행된 정리가 없습니다.",
    ext_v2_cleanup_run_moved: "메시지 {{eligible}}개 중 {{moved}}개 이동됨",
    ext_v2_cleanup_run_skipped: "{{count}}개 건너뜀",
    ext_v2_cleanup_run_in_progress: "진행 중",
    ext_v2_forwarding_title: "전달 주소",
    ext_v2_forwarding_description:
      "비밀번호를 공유하지 않고 {{email}}의 메일을 받으세요. 이 주소로 보낸 메일에는 {{label}} 라벨이 추가됩니다.",
    ext_v2_forwarding_step_copy: "위 주소를 복사하세요.",
    ext_v2_forwarding_step_add:
      "{{email}}의 설정에서 이 주소로 메일을 전달하도록 설정하세요.",
    ext_v2_forwarding_step_confirm:
      "{{email}}에서 확인 메시지를 보내면 {{label}} 라벨이 추가되어 Aster에 도착합니다.",
    ext_v2_forwarding_create: "주소 만들기",
    ext_v2_forwarding_created: "전달 주소를 만들었습니다.",
    ext_v2_forwarding_last_received: "마지막 수신: {{date}}",
    ext_v2_forwarding_never_received: "아직 받은 메일이 없습니다",
    ext_v2_forwarding_hidden:
      "이 기기에서는 이 주소를 표시할 수 없습니다. 새 주소를 받으려면 주소를 교체하세요.",
    ext_v2_forwarding_replace: "교체",
    ext_v2_forwarding_replace_title: "전달 주소를 교체할까요?",
    ext_v2_forwarding_replace_message:
      "Aster가 새 주소를 만들고 이전 주소로 오는 메일은 더 이상 받지 않습니다. 그런 다음 {{email}}에서 전달 설정을 업데이트하세요.",
    ext_v2_forwarding_replaced: "전달 주소를 교체했습니다.",
    ext_v2_forwarding_remove: "삭제",
    ext_v2_forwarding_remove_title: "전달 주소를 삭제할까요?",
    ext_v2_forwarding_remove_message:
      "Aster가 이 주소로 오는 메일을 더 이상 받지 않습니다. 이미 받은 메일은 Aster에 그대로 남습니다.",
    ext_v2_forwarding_removed: "전달 주소를 삭제했습니다.",
    ext_v2_forwarding_limit: "요금제의 전달 주소 한도에 도달했습니다.",
    no_allowed_senders: "허용된 발신자가 없습니다",
    add_senders_allowlist_hint:
      "발신자 또는 도메인을 추가하여 이메일이 항상 받은 편지함에 도착하도록 하세요",
    allowed_senders_count: "허용된 발신자 {{count}}명",
    added_on_date: "{{date}}에 추가됨",
    enter_domain_placeholder: "도메인 입력 (예: company.com)",
    enter_email_placeholder: "이메일 주소 입력...",
    remove_count: "제거 ({{count}})",
    select_import_source: "이메일이 어디에서 오는지 선택하세요",
    back_to_providers: "← 제공업체로 돌아가기",
    drop_files_here: "여기에 파일을 놓으세요",
    drag_drop_files: "파일을 여기로 끌어다 놓으세요",
    supported_import_formats: "MBOX, EML, CSV, PST 파일을 지원합니다",
    import_file_attachments_note:
      "유료 요금제에서는 파일 가져오기로 메시지와 첨부 파일을 함께 가져옵니다. 무료 요금제에서는 첨부 파일 없이 메시지만 가져옵니다.",
    browse_files: "파일 찾아보기",
    importing_emails_progress: "이메일 가져오는 중...",
    emails_of_total: "{{total}}개 중 {{current}}개 이메일",
    cancel_import: "가져오기 취소",
    emails_imported_count: "{{count}}개 이메일 가져옴",
    duplicates_skipped: "{{count}}개 중복 건너뜀",
    import_attachments_filled:
      "이전에 가져온 메시지 {{count}}개에 첨부 파일을 추가했습니다",
    import_attachment_daily_limit:
      "오늘 가져올 수 있는 첨부 파일 한도에 도달하여 일부 메시지는 첨부 파일 없이 가져왔습니다. 첨부 파일을 추가하려면 내일 같은 파일을 다시 가져오세요.",
    import_review_attachments_free:
      "메시지 {{count}}개에 첨부 파일이 있습니다. 무료 요금제에서는 이 메시지를 첨부 파일 없이 가져옵니다. 첨부 파일을 유지하려면 가져오기 전에 업그레이드하세요.",
    import_attachments_skipped_free:
      "무료 요금제의 파일 가져오기에는 첨부 파일이 포함되지 않아 메시지 {{count}}개를 첨부 파일 없이 가져왔습니다. 첨부 파일을 추가하려면 업그레이드한 후 같은 파일을 다시 가져오세요. 메시지는 중복되지 않습니다.",
    import_attachments_skipped_retry:
      "메시지 {{count}}개를 첨부 파일 없이 가져왔습니다. 첨부 파일을 추가하려면 나중에 같은 파일을 다시 가져오세요. 메시지는 중복되지 않습니다.",
    import_review_ready: "{{count}}개의 이메일을 가져올 준비가 되었습니다.",
    import_review_ready_one: "{{count}}개의 이메일을 가져올 준비가 되었습니다.",
    import_review_trash_found:
      "그중 {{count}}개는 이전 계정의 휴지통에 있었습니다. 어디에 둘지 선택하세요.",
    import_review_trash_found_one:
      "그중 {{count}}개는 이전 계정의 휴지통에 있었습니다. 어디에 둘지 선택하세요.",
    import_review_trash_label: "휴지통의 메시지",
    import_trash_mode_archive: "보관함으로 이동",
    import_trash_mode_archive_hint: "삭제하지 않고 받은편지함에서 뺍니다.",
    import_trash_mode_trash: "휴지통에 유지",
    import_trash_mode_trash_hint:
      "Aster는 휴지통의 메시지를 30일 후 영구 삭제합니다.",
    import_trash_mode_skip: "가져오지 않음",
    import_trash_mode_skip_hint: "이번 가져오기에서 제외합니다.",
    import_review_spam_note:
      "스팸의 이메일 {{count}}개는 스팸 폴더로 이동합니다.",
    import_review_spam_note_one:
      "스팸의 이메일 {{count}}개는 스팸 폴더로 이동합니다.",
    import_review_start: "가져오기 시작",
    import_trash_archived:
      "이전 휴지통의 이메일 {{count}}개가 보관함에 있습니다",
    import_trash_archived_one:
      "이전 휴지통의 이메일 {{count}}개가 보관함에 있습니다",
    import_trash_kept:
      "이메일 {{count}}개가 휴지통에 있으며 30일 후 영구 삭제됩니다",
    import_trash_kept_one:
      "이메일 {{count}}개가 휴지통에 있으며 30일 후 영구 삭제됩니다",
    import_trash_skipped: "이전 휴지통의 이메일 {{count}}개를 건너뛰었습니다",
    import_trash_skipped_one:
      "이전 휴지통의 이메일 {{count}}개를 건너뛰었습니다",
    import_drafts_chats_skipped: "임시 보관 메일 및 채팅 {{count}}개 건너뜀",
    import_invalid_skipped: "보낸 사람이나 내용이 없는 메일 {{count}}개 건너뜀",
    import_too_large_skipped:
      "{{count}}개의 메일이 {{limit}} MB 제한을 초과하여 가져오지 못했습니다",
    import_folder_hint:
      "일부 이메일을 찾을 수 없나요? 스팸 및 보낸 편지함 폴더를 확인하세요 - 가져온 이메일이 그곳에 정렬되어 있을 수 있습니다.",
    n_failed_count: "{{count}}개 실패",
    import_failure_read_failed: "파일에서 읽지 못한 항목: {{count}}",
    import_failure_prepare_failed: "가져오기를 준비하지 못한 항목: {{count}}",
    import_failure_server_rejected: "서버에서 받아들이지 않은 항목: {{count}}",
    import_failure_upload_failed:
      "업로드하지 못한 항목: {{count}}. 연결을 확인하세요.",
    import_reason_too_large: "가져오기에는 너무 큽니다",
    import_reason_unreadable_encoding: "텍스트 인코딩을 읽을 수 없습니다",
    import_reason_missing_sender: "보낸 사람 주소가 없습니다",
    import_reason_empty_message: "제목, 본문, 첨부 파일이 없습니다",
    import_reason_unsupported_file: "이메일 파일이 아닙니다",
    import_reason_unrecognized_format: "파일 형식을 인식할 수 없습니다",
    import_reason_no_messages: "파일에서 메시지를 찾을 수 없습니다",
    import_reason_parse_failed: "이메일로 읽을 수 없습니다",
    import_reason_read_failed: "파일을 열 수 없습니다",
    import_reason_duplicate: "이미 메일함에 있습니다",
    import_reason_draft_skipped: "임시 보관 또는 채팅, 가져오지 않음",
    import_reason_trash_skipped: "휴지통에 있음, 가져오지 않음",
    import_reason_encryption_failed: "암호화할 수 없습니다",
    import_reason_upload_failed: "업로드 실패",
    import_reason_server_rejected: "서버에서 거부됨",
    import_reason_unconfirmed:
      "업로드가 확인되지 않았습니다. 파일을 다시 가져오세요.",
    import_reason_storage_full: "저장 공간이 가득 찼습니다",
    import_reason_cancelled: "가져오기 취소됨",
    import_skipped_list_title: "가져오지 않은 항목 ({{count}})",
    import_download_report: "목록 다운로드",
    import_report_file: "파일",
    import_report_message: "메시지",
    import_report_reason: "사유",
    import_report_message_number: "메시지 {{number}}",
    import_retry_failed: "실패한 항목 다시 시도",
    import_folders_skipped:
      "폴더 {{count}}개를 만들지 못해 해당 메일은 받은 편지함에 있습니다.",
    import_folders_skipped_other:
      "폴더 {{count}}개를 만들지 못해 해당 메일은 받은 편지함에 있습니다.",
    import_folders_skipped_plural:
      "폴더 {{count}}개를 만들지 못해 해당 메일은 받은 편지함에 있습니다.",
    import_labels_created: "라벨 {{count}}개 생성됨",
    import_labels_skipped:
      "라벨 {{count}}개를 만들지 못해 해당 메일은 라벨 없이 가져옵니다.",
    storage_quota_reached:
      "저장 공간이 가득 찼습니다. 더 가져올 공간을 확보하려면 요금제를 업그레이드하거나 이메일을 일부 삭제하세요.",
    no_emails_in_file:
      "선택한 파일에서 메일을 찾지 못했습니다. 각 파일이 지원되는 형식(MBOX, EML, CSV, PST)인지 확인하세요.",
    import_failed:
      "가져오기가 완료되지 않았습니다. 다시 시도하세요. 기존 데이터는 변경되지 않았습니다.",
    failed_to_parse_file:
      "이 파일을 읽지 못했습니다. 다른 파일을 사용해 보세요.",
    plan_storage_value: "{{value}} 저장 공간",
    plan_aliases_count: "{{count}}개 별칭",
    plan_domains_count: "{{count}}개 도메인",
    forwarding_rules_count: "{{count}}개의 전달 규칙",
    keeps_copy: "사본 보관",
    vacation_reply_title: "부재중 자동 응답",
    vacation_reply_description:
      "부재 시 수신 이메일에 대한 자동 응답을 설정합니다. 발신자 및 수신자 메타데이터만 사용하며 이메일 내용에는 접근하지 않습니다.",
    vacation_reply_subject: "제목",
    vacation_reply_body: "메시지",
    vacation_reply_start_date: "시작 날짜",
    vacation_reply_end_date: "종료 날짜",
    vacation_reply_external_only: "외부 발신자에게만 응답",
    vacation_reply_enabled: "자동 응답 활성화됨",
    vacation_reply_disabled: "자동 응답 일시 중지됨",
    vacation_reply_save: "저장",
    vacation_reply_delete: "삭제",
    vacation_reply_delete_title: "부재 중 자동 회신을 삭제할까요?",
    vacation_reply_delete_message: "부재 중 자동 회신과 일정이 제거됩니다.",
    delete_forwarding_rule_title: "전달 규칙을 제거할까요?",
    delete_forwarding_rule_message:
      "이 규칙과 일치하는 메일은 더 이상 전달되지 않습니다.",
    vacation_reply_empty: "자동 응답이 설정되지 않았습니다",
    vacation_reply_saved: "자동 응답이 저장되었습니다",
    vacation_reply_deleted: "자동 응답이 삭제되었습니다",
    vacation_reply_toggled_on: "자동 응답을 켰습니다",
    vacation_reply_toggled_off: "자동 응답을 껐습니다",
    blocked_senders_title: "차단된 발신자",
    blocked_senders_description:
      "차단된 발신자의 이메일은 자동으로 받은 편지함에서 필터링됩니다.",
    no_blocked_senders: "차단된 발신자 없음",
    block_senders_hint:
      "프로필 메뉴에서 발신자를 차단하여 받은 편지함에서 이메일을 필터링하세요",
    blocked_senders_count: "{{count}}명의 차단된 발신자",
    blocked_date: "{{date}} 차단됨",
    block_dialog_title_sender: "{{sender}} 님을 차단할까요?",
    block_dialog_title_domain: "{{domain}} 을(를) 차단할까요?",
    block_mode_block: "완전히 차단",
    block_mode_block_description:
      "이 발신자의 메시지는 전달되지 않습니다. 스팸을 포함한 어떤 폴더에도 표시되지 않습니다.",
    block_mode_spam: "스팸으로 보내기",
    block_mode_spam_description: "이 발신자의 메시지는 스팸 폴더로 이동합니다.",
    block_move_existing: "이 발신자의 기존 메시지도 휴지통으로 이동",
    block_move_existing_count:
      "이 발신자의 기존 메시지 {{count}}개도 휴지통으로 이동",
    block_restore_hint_days: "{{count}}일 동안 휴지통에서 복원할 수 있습니다.",
    block_restore_hint: "휴지통에서 복원할 수 있습니다.",
    block_also_report: "스팸으로도 신고",
    blocked_senders_mode_description:
      "차단한 발신자와 도메인의 메일은 각각 선택한 옵션에 따라 전달되지 않거나 스팸으로 이동합니다. 도메인을 차단하면 하위 도메인도 차단됩니다.",
    block_default_mode: "새 차단의 기본값",
    blocked_mode_block_label: "완전히 차단됨",
    blocked_mode_spam_label: "스팸으로 보냄",
    block_mode_label: "차단 옵션",
    unblock_new_mail_only: "차단 해제는 새 메일에만 적용됩니다.",
    block_moved_to_trash: "메시지 {{count}}개를 휴지통으로 이동했습니다",
    block_move_partial:
      "일부 기존 메시지를 휴지통으로 이동하지 못했습니다. 나중에 다시 시도하세요.",
    block_system_sender_refused: "Aster 시스템 메시지는 차단할 수 없습니다.",
    block_mode_updated: "차단 옵션이 업데이트되었습니다",
    snooze_description:
      "원치 않는 구독을 일시 중지하세요. Aster가 다시 알림 설정된 발신자를 받은 편지함에서 자동으로 걸러냅니다.",
    active_count: "활성 ({{count}})",
    snoozed_count: "다시 알림 ({{count}})",
    snooze_count: "다시 알림 ({{count}})",
    scan_inbox: "받은 편지함 스캔",
    scanning_progress: "스캔 중 ({{processed}}/{{total}})",
    no_snoozed_senders: "다시 알림 설정된 발신자 없음",
    no_subscriptions_detected: "구독이 감지되지 않았습니다",
    delete_selected_subscriptions: "삭제 ({{count}})",
    delete_subscriptions_title: "구독 {{count}}개를 삭제하시겠습니까?",
    delete_subscriptions_body:
      "삭제한 항목은 복원할 수 없습니다. 발신자가 다시 메일을 보내면 이 목록에 다시 표시됩니다.",
    bulk_unsubscribe_pages_note:
      "웹사이트를 사용하는 발신자는 다음에 표시되므로 하나씩 마무리할 수 있습니다.",
    bulk_unsubscribe_position: "{{total}}개 중 {{current}}",
    bulk_unsubscribe_pages_title: "각 웹사이트에서 마무리하기",
    bulk_unsubscribe_pages_body:
      "이 발신자는 자동 요청을 받지 않습니다. 페이지를 열어 구독을 해지한 다음 완료로 표시하세요.",
    bulk_unsubscribe_mark_done: "완료로 표시",
    bulk_unsubscribe_summary_title: "구독 해지 결과",
    bulk_unsubscribe_summary_automatic: "자동으로 해지됨",
    bulk_unsubscribe_summary_website: "웹사이트에서 해지됨",
    bulk_unsubscribe_summary_skipped: "건너뜀",
    bulk_unsubscribe_summary_failed: "해지할 수 없음",
    bulk_unsubscribe_summary_note:
      "건너뛰었거나 해지할 수 없었던 발신자는 활성 목록에 남아 있습니다.",
    subscriptions_deleted: "구독 {{count}}개를 삭제했습니다",
    delete_subscriptions_failed:
      "선택한 구독을 삭제하지 못했습니다. 다시 시도하세요.",
    snoozed_appear_here: "다시 알림 설정한 발신자가 여기에 표시됩니다",
    scan_inbox_description:
      "뉴스레터 및 마케팅 이메일을 감지하려면 받은 편지함 스캔을 클릭하세요",
    emails_count: "{{count}}개의 이메일",
    newsletter: "뉴스레터",
    social: "소셜",
    transactional: "거래",
    other: "기타",
    email_signature_title: "이메일 서명",
    email_signature_description:
      "이메일 서명을 만들고 관리하세요. 모든 서명은 종단간 암호화됩니다.",
    signature_mode: "서명 모드",
    signature_off: "끄기",
    signature_auto: "자동",
    signature_manual: "수동",
    signature_off_description: "서명이 이메일에 추가되지 않습니다.",
    signature_auto_description: "기본 서명이 새 이메일에 자동으로 추가됩니다.",
    signature_manual_description:
      "이메일을 작성할 때 수동으로 서명을 삽입할 수 있습니다.",
    your_signatures: "내 서명 ({{count}})",
    add_signature: "서명 추가",
    signature_name: "서명 이름",
    signature_name_placeholder: "예: 직장, 개인, 공식",
    signature_content: "서명 내용",
    signature_content_placeholder: "감사합니다,\n이름\nyour@email.com",
    signature_name_required: "이 서명의 이름을 입력하세요.",
    signature_content_required: "이 서명의 내용을 입력하세요.",
    signature_image_too_large:
      "이 이미지는 서명에 추가하기에 너무 큽니다. 더 작은 이미지를 선택하세요.",
    signature_too_large:
      "서명이 너무 커서 저장할 수 없습니다. 이미지를 제거하거나 텍스트를 줄이세요.",
    signature_image_invalid:
      "PNG, JPEG, GIF, WebP 이미지만 추가할 수 있습니다.",
    signature_image_failed:
      "이미지를 추가하지 못했습니다. 다른 파일을 사용해 보세요.",
    signature_divider_limit:
      "서명에는 최대 {{count}}개의 구분선을 넣을 수 있습니다.",
    plain_text_hint:
      "일반 텍스트만 가능합니다. 서식을 위해 줄 바꿈을 사용하세요.",
    update_signature: "서명 업데이트",
    create_signature: "서명 만들기",
    no_signatures_yet: "아직 서명이 없습니다",
    no_signatures_description:
      "이메일을 개인화하기 위해 첫 번째 서명을 만드세요.",
    default_badge: "기본",
    signature_placement: "서명 위치",
    signature_placement_description:
      "답장에서 서명이 표시되는 위치를 선택합니다",
    below_quoted_text: "인용문 아래",
    below_quoted_description: "인용된 메시지 뒤에 서명이 표시됩니다",
    above_quoted_text: "인용문 위",
    above_quoted_description: "인용된 메시지 앞에 서명이 표시됩니다",
    signature_other_addresses: "기타 모든 주소",
    signature_used_for_other: "기타 모든 주소에 사용",
    signature_used_by: "{{addresses}}에서 사용",
    signature_used_by_name: "{{name}}에서 사용",
    signature_not_used: "자동으로 사용되지 않음",
    signature_default_help: "변경하려면 다른 서명에서 이 항목을 켜세요",
    signature_primary_address: "기본 주소",
    signature_address_off: "꺼짐",
    signature_moves_from: "저장하면 {{name}}에서 여기로 이동합니다",
    signature_duplicate: "복제",
    signature_copy_name: "{{name}} (사본)",
    signature_stays_in_list: "이 주소의 서명은 목록에 남습니다.",
    signatures_stay_with_addresses: "서명은 같은 이메일 주소에 유지됩니다.",
    address_change_effect_alias_body_keeps_signatures: "이 별칭에 설정한 규칙, 전달, 역방향 별칭이 모두 삭제됩니다. 이 주소로 보낸 메일은 이제 기본 주소로 계속 도착합니다.",
    signature_alias: "적용 대상",
    signature_placement_inherit: "전역 설정 사용",
    signature_alias_conflict_error:
      "이 별칭은 이미 다른 서명에 사용되고 있습니다. 다른 별칭을 선택하세요.",
    email_templates_title: "이메일 템플릿",
    email_templates_description:
      "재사용 가능한 이메일 템플릿을 만들고 관리하세요. 모든 템플릿은 종단간 암호화됩니다.",
    your_templates: "내 템플릿 ({{count}})",
    add_template: "템플릿 추가",
    template_name: "템플릿 이름",
    template_name_placeholder: "예: 회의 요청",
    category: "카테고리",
    category_placeholder: "예: 직장, 개인",
    template_content: "템플릿 내용",
    template_content_placeholder:
      "안녕하세요 [이름]님,\n\n회의 일정을 잡고 싶습니다...\n\n감사합니다",
    placeholders_hint:
      "[이름], [날짜]와 같은 자리 표시자를 사용해 이메일마다 내용을 맞춤 설정하세요.",
    update_template: "템플릿 업데이트",
    create_template: "템플릿 만들기",
    no_templates_yet: "아직 템플릿이 없습니다",
    no_templates_description:
      "이메일 작성을 빠르게 하기 위해 첫 번째 템플릿을 만드세요.",
    spam_filtering_title: "스팸 필터링",
    spam_filtering_description: "스팸 감지 및 관리 방법을 설정합니다.",
    spam_sensitivity: "스팸 감도",
    auto_delete_spam_after: "일정 기간 후 스팸 자동 삭제",
    auto_delete_trash_after: "일정 기간 후 휴지통 자동 삭제",
    auto_delete_trash_description:
      "이메일은 휴지통으로 이동한 후 이 기간이 지나면 영구적으로 삭제됩니다.",
    spam_delete_hint: "이 기간보다 오래된 스팸 이메일은 영구적으로 삭제됩니다",
    save_changes: "변경 사항 저장",
    spam_low: "낮음",
    spam_low_description: "명백한 스팸만 필터링됩니다",
    spam_medium: "보통",
    spam_medium_description: "균형 잡힌 필터링",
    spam_high: "높음",
    spam_high_description:
      "공격적인 필터링으로, 일부 정상 이메일이 필터링될 수 있습니다",
    retention_7_days: "7일",
    retention_14_days: "14일",
    retention_30_days: "30일",
    retention_60_days: "60일",
    retention_90_days: "90일",
    retention_days_count: "{{ days }}일",
    retention_180_days: "180일",
    retention_365_days: "365일",
    retention_never: "삭제 안 함 (영구 보관)",
    import_emails_title: "이메일 가져오기",
    import_add_another: "다른 계정 추가",
    import_choose_source: "가져올 곳 선택",
    import_emails_description:
      "Gmail, Outlook 또는 다른 이메일 서비스에서 이메일을 가져오세요. 업로드한 파일은 기기에서 암호화되고, 연결된 계정의 메일은 저장되기 전에 Aster 서버에서 암호화됩니다.",
    import_emails_button: "이메일 가져오기",
    recent_imports: "최근 가져오기",
    status_pending: "대기 중",
    status_in_progress: "진행 중",
    status_completed: "완료됨",
    status_failed: "실패",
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
    status_cancelled: "취소됨",
    status_interrupted: "중단됨",
    import_interrupted_hint:
      "나머지를 추가하려면 같은 파일을 다시 가져오세요. Aster Mail은 메일함에 이미 있는 메시지를 건너뜁니다.",
    import_interrupted_error:
      "이 가져오기는 완료되기 전에 중지되었습니다. 나머지를 추가하려면 같은 파일을 다시 가져오세요. Aster Mail은 메일함에 이미 있는 메시지를 건너뜁니다.",
    just_now: "방금",
    source_import: "{{source}} 가져오기",
    imported_skipped: "{{imported}} 가져옴{{skipped}}",
    export_import_settings_title: "설정 내보내기 및 가져오기",
    export_import_settings_description:
      "설정을 백업하거나 다른 계정으로 이전합니다",
    export_settings: "설정 내보내기",
    import_settings_button: "설정 가져오기",
    invalid_settings_format:
      "이 파일은 예상한 설정 형식과 일치하지 않습니다. 다른 내보내기 파일을 사용해 보세요. 현재 설정은 변경되지 않았습니다.",
    settings_imported: "설정을 가져왔습니다",
    rule_name_optional: "규칙 이름 (선택사항)",
    rule_name_placeholder: "예: 업무 이메일, 뉴스레터 백업...",
    conditions: "조건",
    value_placeholder: "값...",
    add_condition: "조건 추가",
    and_logic_hint: "여러 조건은 AND 논리를 사용합니다. 모두 일치해야 합니다",
    forward_to: "전달 대상",
    email_address_input_placeholder: "이메일 주소를 입력하세요...",
    add_another_address: "다른 주소 추가",
    keep_copy_inbox: "받은 편지함에 사본 보관",
    save_rule: "규칙 저장",
    all_emails_option: "모든 이메일",
    from_option: "보낸 사람",
    to_option: "받는 사람",
    subject_option: "제목",
    contains_option: "포함",
    equals_option: "일치",
    starts_with_option: "시작",
    ends_with_option: "끝",
    matches_regex_option: "정규식 일치",
    account_diagnostics: "계정 진단",
    connection_status: "연결 상태",
    imap_label: "IMAP",
    smtp_label: "SMTP",
    last_checked: "마지막 확인: {{time}}",
    error_details: "오류 세부 정보",
    consecutive_failures: "{{count}}회 연속 실패",
    server_capabilities: "서버 기능",
    tls_information: "TLS 정보",
    run_health_check: "상태 확인 실행",
    connection_failed: "연결하지 못했습니다. 설정을 확인하고 다시 시도하세요.",
    removed_forwarding_rule: '"{{ name }}" 전달 규칙이 제거되었습니다',
    removed_forwarding_rules_count:
      "{{ count }}개의 전달 규칙이 제거되었습니다",
    customize_toolbar: "도구 모음 사용자 정의",
    customize_toolbar_description: "하단 도구 모음에 표시할 작업을 선택하세요.",
    toolbar_dots_hint: "점 세 개 메뉴에는 항상 모든 옵션이 표시됩니다.",
    toolbar_section_quick_actions: "빠른 작업",
    toolbar_section_organize: "정리",
    haptic_feedback_title: "햅틱 피드백",
    haptic_feedback_label: "중요한 작업 시 진동",
    swipe_actions: "스와이프 동작",
    swipe_left: "왼쪽 스와이프",
    swipe_right: "오른쪽 스와이프",
    swipe_none: "없음",
    swipe_toggle_read: "읽음 또는 읽지 않음으로 표시",
    swipe_actions_description:
      "이메일에서 왼쪽 또는 오른쪽으로 스와이프할 때 수행할 작업을 선택하세요.",
    badges_title: "배지",
    badges_description: "획득한 배지를 보여주세요.",
    badges_description_full:
      "계정에서 획득한 배지가 프로필에 표시되며 선택적으로 이메일에도 표시됩니다.",
    no_encryption_key: "암호화 키 없음",
    encryption_key_load_failed:
      "암호화 키를 불러오지 못했습니다. 연결 상태를 확인하고 다시 시도하세요.",
    no_encryption_key_description: "암호화 키가 자동으로 생성됩니다",
    encryption_banner_title: "개인 키는 사용자만 잠금 해제할 수 있습니다",
    encryption_banner_subtitle:
      "Aster는 메일을 암호화하여 저장하므로 저희는 메일을 읽을 수 없습니다. Aster 사용자 간의 메일도 전송 전에 기기에서 암호화됩니다.",
    encryption_banner_you: "나",
    encryption_banner_recipient: "수신자",
    storage_format_title: "저장 형식",
    storage_format_description:
      "암호화된 파일과 정적 콘텐츠를 저장할 위치를 선택하세요.",
    storage_format_aster_server: "Aster 서버",
    storage_format_decentralized_ipfs: "비공개 IPFS",
    storage_format_ipfs_confirm_title: "IPFS 저장소로 전환",
    storage_format_ipfs_confirm_description:
      "종단간 암호화된 IPFS로 전환하시겠습니까?",
    choose_notification_events: "알림을 트리거할 이벤트를 선택하세요",
    quiet_hours_schedule: "스케줄",
    quiet_hours_schedule_description:
      "방해 금지 시간의 시작 및 종료 시간을 설정하세요",
    conversation_grouping: "대화 그룹화",
    conversation_grouping_description: "같은 대화의 이메일을 함께 그룹화합니다",
    conversation_grouping_confirm_title: "대화 그룹화를 끌까요?",
    conversation_grouping_confirm_description:
      "각 이메일이 답장과 함께 묶이지 않고 받은편지함에 별도 항목으로 표시됩니다. 스레드를 따라가기 어려울 수 있습니다.",
    show_message_size: "메시지 크기 표시",
    relative_dates: "상대 날짜",
    relative_dates_description:
      "최근 메일에 날짜 대신 오늘과 어제를 표시합니다",
    info_relative_dates_title: "상대 날짜",
    info_relative_dates_description:
      "켜면 오늘과 어제에 주고받은 메일이 오늘, 어제로 표시됩니다. 끄면 메일 목록과 메일 본문, 인쇄물에서 메일을 보내거나 받은 날짜와 시간이 항상 표시됩니다.",
    emoji_skin_tone: "이모티콘 피부톤",
    emoji_skin_tone_description:
      "반응과 이모티콘 선택기에서 사람 및 손 이모티콘에 사용할 피부톤",
    info_emoji_skin_tone_title: "이모티콘 피부톤",
    info_emoji_skin_tone_description:
      "사람 및 손 이모티콘에 사용할 피부톤을 선택하세요. 선택한 피부톤은 이모티콘 선택기와 보내는 반응에 적용되며 모든 기기에 동기화됩니다. 피부톤이 없는 이모티콘은 그대로 유지됩니다.",
    compose_from_selected_alias: "선택한 별칭으로 작성",
    compose_from_selected_alias_description:
      "새 메시지에 사이드바에서 열어 둔 별칭을 보낸 사람으로 사용합니다",
    info_compose_from_selected_alias_title: "선택한 별칭으로 작성",
    info_compose_from_selected_alias_description:
      "이 옵션을 켜면 사이드바에서 별칭을 연 상태로 작성한 새 메시지가 해당 별칭으로 전송됩니다. 답장, 전달, 임시 보관 메일은 기존 보낸 사람을 유지하며, 보내기 전에 보낸 사람 주소를 변경할 수 있습니다.",
    show_alias_indicators: "별칭 표시 보기",
    show_alias_indicators_description: "별칭으로 도착한 메시지에 표시합니다",
    show_message_size_description:
      "받은 편지함 목록에서 각 이메일의 크기를 표시합니다",
    auto_save_recipients: "최근 수신자 자동 저장",
    auto_save_recipients_description:
      "빠른 작성을 위해 보낸 이메일 주소를 자동으로 기억합니다",
    disable_recent_recipients_title: "최근 수신자를 비활성화하시겠습니까?",
    disable_recent_recipients_description:
      "저장된 모든 최근 수신자가 영구적으로 삭제됩니다. 이 작업은 되돌릴 수 없습니다.",
    disable_and_clear: "비활성화 및 데이터 삭제",
    default_email_app: "기본 이메일 앱",
    default_email_app_description:
      "기본 이메일 앱 대신 Aster Mail에서 mailto: 링크를 엽니다",
    default_email_app_desktop_description:
      "브라우저와 다른 앱의 이메일 링크를 Aster Mail에서 엽니다",
    default_email_app_confirm_in_settings:
      "완료하려면 열린 시스템 설정 창에서 이메일 앱으로 Aster Mail을 선택하세요.",
    default_email_app_change_in_settings:
      "이메일 링크를 Aster Mail에서 열지 않으려면 열린 시스템 설정 창에서 다른 이메일 앱을 선택하세요.",
    change_plan: "플랜 변경",
    change_plan_description:
      "결제 포털을 통해 구독을 업그레이드하거나 다운그레이드하세요",
    checkout_welcome: "Aster에 오신 것을 환영합니다. 구독이 활성화되었습니다.",
    payment_failed_warning:
      "결제 수단에 대한 마지막 결제가 처리되지 않았습니다. 요금제를 유지하려면 설정의 결제에서 결제 수단을 업데이트하세요. 메일에는 영향이 없습니다.",
    grace_period_remaining:
      "요금제가 무료로 전환되기까지 결제 수단을 업데이트할 수 있는 기간이 {{days}}일 남았습니다.",
    update_payment_method: "결제 수단 업데이트",
    payment_past_due_pay_body:
      "{{plan}}을(를) 유지하려면 미결제 청구서를 결제하세요. 어떤 카드로든 결제할 수 있으며 메일에는 영향이 없습니다.",
    payment_past_due_pay_body_days:
      "{{plan}}을(를) 유지하려면 {{days}}일 이내에 미결제 청구서를 결제하세요. 이후에는 요금제가 Free로 바뀝니다. 어떤 카드로든 결제할 수 있으며 메일에는 영향이 없습니다.",
    currency: "통화",
    select_currency: "통화 선택",
    prices_in_usd_note:
      "가격은 USD로 표시됩니다. 최종 금액은 결제 시 결정됩니다.",
    prices_converted_note:
      "가격은 미국 달러에서 환산한 대략적인 금액입니다. 환전 수수료를 포함한 정확한 금액은 결제 시 표시됩니다.",
    switch_to_yearly: "연간 결제로 전환",
    switch_to_monthly: "월간 결제로 전환",
    switch_billing_confirm: "결제 주기 전환",
    switch_billing_description:
      "결제 주기가 즉시 전환됩니다. 비례 배분된 크레딧 또는 청구가 다음 인보이스에 적용됩니다.",
    switch_billing_savings: "연간 결제로 전환하면 연 {{amount}} 절약됩니다.",
    plan_change_confirm_title: "플랜 변경 확인",
    plan_change_confirm_description:
      "{{plan}}으로 업그레이드합니다. 현재 플랜의 남은 기간이 새 플랜에 크레딧으로 적용됩니다.",
    plan_change_credit: "현재 플랜 크레딧",
    yearly_switch_description:
      "요금제가 지금 연간 결제로 전환됩니다. 오늘 연간 요금에서 이번 달 미사용 기간에 대한 크레딧을 뺀 금액을 결제합니다.",
    yearly_switch_credit: "이번 달 남은 기간 크레딧",
    yearly_switch_discount_ends:
      "현재 할인은 연간 결제에 적용되지 않으므로 위 금액에 포함되지 않습니다.",
    yearly_switch_preview_failed:
      "오늘 결제할 금액을 불러오지 못했습니다. 이 창을 닫고 다시 시도하세요.",
    plan_change_due_today: "오늘 결제 금액",
    plan_change_preview_failed:
      "요금 내역을 불러오지 못했습니다. 다시 시도하세요.",
    plan_change_confirm_button: "확인 및 결제",
    plan_change_confirming: "처리 중...",
    promo_error_invalid:
      "유효하지 않은 프로모션 코드입니다. 코드를 확인한 후 다시 시도하세요.",
    promo_error_expired:
      "만료되었거나 더 이상 사용할 수 없는 프로모션 코드입니다.",
    promo_error_not_for_plan: "이 프로모션 코드는 이 플랜에 적용되지 않습니다.",
    promo_error_not_for_plan_change:
      "이 프로모션 코드는 플랜을 변경할 때 사용할 수 없습니다.",
    promo_error_discount_active:
      "구독에 이미 할인이 적용되어 있어 다른 프로모션 코드를 추가할 수 없습니다.",
    promo_error_same_plan:
      "이미 이 플랜을 사용 중입니다. 프로모션 코드는 다른 플랜으로 변경할 때 적용됩니다.",
    promo_error_not_upgrade:
      "프로모션 코드는 상위 플랜으로 업그레이드할 때 적용됩니다.",
    promo_error_card_only:
      "이 프로모션 코드는 카드 결제에서만 사용할 수 있습니다.",
    promo_error_with_credits:
      "같은 결제에 프로모션 코드와 계정 크레딧을 함께 사용할 수 없습니다.",
    promo_error_not_for_addon:
      "프로모션 코드는 부가 기능에 사용할 수 없습니다.",
    promo_error_generic:
      "프로모션 코드를 확인할 수 없습니다. 잠시 후 다시 시도하세요.",
    plan_change_discount_amount: "{{amount}} 할인",
    plan_change_discount_once: "이번 결제에 {{discount}}",
    plan_change_discount_forever: "모든 결제에 {{discount}}",
    plan_change_discount_months: "{{count}}개월 동안 {{discount}}",
    plan_change_discount_months_one: "{{count}}개월 동안 {{discount}}",
    plan_change_discount_months_other: "{{count}}개월 동안 {{discount}}",
    plan_change_discount_label: "프로모션 코드 {{code}}",
    plan_change_price_before_discount: "할인 전 가격",
    plan_change_promo_applied:
      "{{code}} 코드가 적용되었습니다. 오늘 {{amount}}을(를) 절약합니다.",
    plan_change_promo_remove: "삭제",
    billing_switched: "결제 주기가 전환되었습니다",
    failed_switch_billing:
      "결제 주기를 전환할 수 없습니다. 다시 시도하세요. 현재 주기가 계속 적용됩니다.",
    current_billing_interval: "{{interval}} 결제",
    switching_billing: "전환 중...",
    billing_banner_title: "Aster로 더 많은 기능 이용하기",
    billing_banner_subtitle:
      "플랜을 업그레이드하거나 추가 저장 공간을 구매하여 개인정보를 보호하세요.",
    billing_banner_cta: "옵션 살펴보기",
    storage_addons: "추가 저장 공간",
    storage_addons_monthly_note:
      "추가 저장 공간은 매월 갱신되며 요금제와 별도로 청구됩니다. 암호화폐로 결제하면 선결제 기간을 직접 선택할 수 있습니다.",
    storage_addons_yearly_note:
      "애드온은 매년 갱신되며 요금제와 별도로 청구됩니다. 암호화폐로 결제하면 선불 기간을 선택할 수 있습니다.",
    storage_addon_supernova_nudge:
      "1TB보다 많은 용량이 필요하다면 5TB 저장 공간이 포함된 Supernova를 고려해 보세요.",
    storage_addon_add_size: "{{size}} 추가",
    storage_addon_usage_near:
      "저장 공간이 거의 가득 찼습니다. 메일을 계속 받으려면 공간을 추가하세요.",
    storage_addon_usage_full:
      "저장 공간이 가득 찼습니다. 메일을 계속 받으려면 공간을 추가하세요.",
    bill_addon_summary: "추가 저장 공간 {size}",
    bill_addon_pick_size: "추가할 용량을 선택하세요",
    storage_addons_description:
      "더 많은 공간이 필요하면 계정에 암호화된 저장 공간을 추가하세요.",
    per_month_short: "/월",
    add_storage: "저장 공간 추가",
    popular: "인기",
    best_value: "최고 가치",
    storage_purchase_coming_soon: "저장 공간 추가 기능이 곧 제공됩니다.",
    purchase_addon: "추가 기능 구매",
    addon_purchased: "저장 공간 추가 기능을 구매했습니다.",
    cancel_addon: "취소",
    addon_cancelled: "저장 공간 추가 기능이 취소되었습니다.",
    active_addons: "활성 추가 기능",
    no_active_addons: "활성 저장 공간 추가 기능이 없습니다.",
    confirm_cancel_addon: "저장 공간 추가 기능 취소",
    confirm_cancel_addon_description:
      "이 저장 공간 추가 기능을 취소할까요? 현재 결제 기간이 끝날 때까지 추가 저장 공간을 사용할 수 있습니다.",
    addon_purchase_failed:
      "추가 기능 구매를 시작하지 못했습니다. 다시 시도하세요. 결제 정보는 변경되지 않았습니다.",
    addon_cancel_failed:
      "저장 공간 추가 기능을 취소하지 못했습니다. 다시 시도하세요. 추가 기능은 계속 활성 상태입니다.",
    addon_purchase_success: "결제 페이지로 이동 중...",
    addon_checkout_opened: "새 탭에서 구매를 완료하세요.",
    plan_recommended: "추천",
    plan_top_tier_title: "최상위 요금제를 사용 중입니다",
    plan_top_tier_note:
      "{{plan}}은 모든 요금제 중 가장 큰 저장 공간을 포함합니다. 공간이 더 필요하면 추가 저장 공간을 구매할 수 있습니다.",
    plan_add_storage_link: "저장 공간 추가",
    plan_current_title: "{{plan}} 요금제를 사용 중입니다",
    plan_current_note:
      "저장 공간의 {{percent}}%를 사용했으며, 아직 여유가 넉넉합니다.",
    plan_storage_tight_note:
      "저장 공간의 {{percent}}%를 사용했습니다. {{plan}}에서는 공간이 더 넉넉합니다.",
    per_year_short: "/년",
    save_yearly: "{{amount}} 절약",
    plan_most_popular: "가장 인기",
    plan_billed_monthly: "매월 청구",
    billing_monthly: "월간",
    billing_yearly: "연간",
    subscribe: "구독",
    free_plan_includes: "별칭 3개 · 사용자 정의 도메인 1개",
    upgrade_for_more:
      "업그레이드하고 더 많은 저장 공간, 별칭, 기능을 이용하세요",
    free_upgrade_title: "{{plan}}(으)로 더 많은 기능 사용",
    free_upgrade_price_note: "요금제는 월 {{price}}부터 시작합니다.",
    upgrade_for_more_short: "업그레이드하고 더 많이 이용하기",
    plans_coming_soon: "플랜 구독이 곧 제공됩니다.",
    free_plan_description:
      "유료 요금제에는 더 많은 저장 공간과 별칭, 사용자 지정 도메인이 포함됩니다.",
    free_plan_banner_title: "무료 플랜을 사용 중입니다",
    plan_f_storage: "{{value}} 암호화된 저장 공간",
    plan_f_attachments: "최대 {{value}} 첨부 파일",
    plan_f_aliases: "{{value}}개 이메일 별칭",
    plan_f_domains: "{{value}}개 사용자 정의 도메인",
    plan_f_send_limit: "일일 {{value}}개 이메일",
    plan_f_templates: "{{value}}개 이메일 템플릿",
    plan_f_read_receipts: "읽음 확인",
    plan_tip_attachments:
      "메일 한 통의 총 첨부 파일 크기입니다. 파일 하나는 최대 50MB입니다.",
    plan_tip_signed_in_accounts:
      "동일한 기기에서 동시에 로그인을 유지할 수 있는 Aster 계정 수. 각 계정은 자체 구독으로 유지되며, 전환할 때 해당 계정의 비밀번호를 요청합니다.",
    plan_tip_send_limit:
      "Aster 외부 주소를 기준으로 세며, 매일 00:00 UTC에 초기화됩니다. 새 계정은 더 낮은 한도로 시작해 첫 주 동안 전체 한도까지 올라갑니다.",
    plan_tip_ghost_aliases:
      "무작위 주소에서 이메일을 보내 수신자가 귀하의 실제 신원으로 추적할 수 없도록 하십시오.",
    plan_tip_smart_folders:
      "정의한 규칙에 따라 이메일을 자동으로 폴더에 정리하십시오.",
    plan_tip_folder_lock:
      "민감한 폴더를 별도의 비밀번호로 잠궈 추가 보안 계층을 제공하십시오.",
    plan_tip_sender_pinning:
      "별칭을 특정 발신자에게만 허용하세요. 해당 발신자만 이 별칭으로 연락할 수 있습니다.",
    plan_tip_alias_rules:
      "별칭별로 발신자나 제목에 따라 이메일을 차단하거나 휴지통으로 보내세요.",
    plan_tip_reverse_alias:
      "실제 주소를 드러내지 않고 어떤 이메일에든 답장하세요.",
    plan_tip_alias_directory:
      "anything.key@{{domain}}로 온 메일은 새 별칭을 자동으로 만듭니다.",
    plan_tip_instant_alias_delete:
      "별칭을 삭제하고 고스트 별칭을 바로 만료시키세요. Supernova는 30일 대기를 건너뜁니다.",
    plan_tip_zero_knowledge:
      "강요를 받더라도 저희는 저장된 메일을 읽을 수 없습니다. 키는 저장되기 전에 비밀번호로 암호화되므로 저희는 암호화되지 않은 키를 볼 수 없습니다.",
    plan_tip_tracker_protection:
      "보이지 않는 추적 픽셀이 이메일이 받은편지함에 도달하기 전에 제거됩니다.",
    plan_tip_key_rotation:
      "강력한 보안을 위해 정기적인 간격으로 암호화 키를 자동 회전하십시오.",
    plan_tip_imap_smtp:
      "Apple Mail, Thunderbird, Outlook 또는 모든 IMAP 클라이언트를 연결하세요. 기기에서 실행되는 Aster Bridge 보조 앱으로 작동합니다.",
    plan_tip_external_accounts:
      "Gmail이나 Outlook과 같은 외부 제공자의 이메일을 IMAP 또는 POP3를 통해 Aster에 직접 연결하고 동기화하십시오.",
    plan_tip_carddav:
      "연락처를 macOS 및 iOS의 연락처, Android의 DAVx5 또는 모든 CardDAV 클라이언트와 동기화하세요. 기기에서 실행되는 Aster Bridge 보조 앱으로 작동합니다.",
    plan_tip_alias_avatars:
      "각 별칭 및 맞춤 도메인 주소에 고유한 프로필 사진을 설정하세요.",
    plan_f_custom_themes: "커스텀 테마",
    plan_f_smart_folders: "스마트 폴더",
    plan_f_imap_smtp: "IMAP 및 SMTP 접근",
    plan_f_imap_smtp_bridge: "Aster Bridge를 통한 메일 앱 접근 (IMAP 및 SMTP)",
    plan_f_bridge_hint: "기기의 Aster Bridge 동반 앱을 통해 실행됩니다.",
    plan_f_external_accounts: "외부 계정 (IMAP & POP3)",
    plan_f_signed_in_accounts: "로그인된 계정",
    plan_f_caldav: "기기 간 캘린더 동기화",
    plan_f_encrypted_exports: "암호화된 내보내기",
    plan_f_hardware_keys: "하드웨어 보안 키",
    plan_f_api_access: "API 접근",
    plan_f_support_email: "이메일 지원",
    plan_f_support_priority: "우선 지원",
    plan_f_support_dedicated: "전담 실시간 지원",
    plan_f_ghost_aliases: "월 {{value}}개 고스트 별칭",
    plan_f_signatures: "{{value}}개 HTML 서명",
    plan_f_unlimited_folders: "무제한 폴더 및 라벨",
    plan_f_unlimited_filters: "무제한 사용자 정의 필터",
    plan_f_vacation_reply: "부재중 자동 응답",
    plan_f_catch_all: "캐치올 이메일 주소",
    plan_f_auto_forwarding: "자동 전달",
    plan_f_subscription_manager: "구독 관리자",
    plan_f_carddav_import: "CardDAV 연락처 가져오기",
    plan_f_contact_merge: "연락처 병합 마법사",
    plan_f_encrypted_export: "암호화된 내보내기",
    plan_f_password_folders: "비밀번호 보호 폴더",
    plan_f_custom_key_rotation: "사용자 정의 키 교체 주기",
    plan_f_multi_accounts: "{{value}}개 멀티 계정",
    feature_linked_accounts: "연결된 계정",
    plan_f_receipt_tracking: "영수증 및 배송 추적",
    plan_f_early_access: "새 기능 조기 접근",
    plan_f_unlimited_contacts: "무제한 연락처",
    plan_f_unlimited_snoozed: "무제한 다시 알림 이메일",
    plan_f_unlimited_scheduled: "무제한 예약 전송",
    plan_f_auto_delete_spam: "스팸 및 휴지통 자동 삭제",
    plan_f_quiet_hours: "방해 금지 시간",
    storage_approaching_title: "저장 공간이 차오르고 있습니다.",
    storage_approaching_description:
      "저장 공간의 75%를 넘게 사용했습니다. 공간이 부족해지지 않도록 오래된 이메일 일부를 삭제하거나 요금제를 업그레이드하세요.",
    storage_warning_title: "저장 공간이 얼마 남지 않았습니다.",
    storage_warning_description:
      "저장 공간의 90%를 넘게 사용했습니다. 메일을 계속 받으려면 이메일 일부를 삭제하거나 요금제를 업그레이드하세요.",
    storage_overview_description:
      "무엇이 저장 공간을 차지하는지 확인하고 필요 없는 항목을 정리하세요.",
    storage_promo_title: "추가 저장 공간 할인",
    storage_promo_body:
      "추가 저장 공간 첫 {{months}}개월을 {{percent}}% 할인받으세요.",
    storage_promo_body_singular:
      "추가 저장 공간 첫 달을 {{percent}}% 할인받으세요.",
    storage_promo_note: "할인은 첫 저장 공간 애드온에만 적용됩니다.",
    storage_select_option_first:
      "저장 공간을 더 구입하려면 먼저 옵션을 선택하세요.",
    storage_promo_cta: "추가 상품 보기",
    storage_used_of_total: "{{total}} 중 {{used}} 사용",
    storage_hero_title: "Aster storage",
    inbox_footer_legal: "법적 고지",
    inbox_footer_terms: "약관",
    inbox_footer_privacy: "개인정보",
    inbox_footer_other_device_activity: "다른 기기의 마지막 활동: {{time}}",
    inbox_footer_only_this_device: "이 기기에만 로그인되어 있습니다",
    storage_nudge_almost_title: "저장용량이 거의 찼습니다",
    storage_nudge_critical_title: "저장용량이 거의 남지 않았습니다",
    storage_nudge_full_title: "저장용량이 가득 찼습니다",
    storage_nudge_offer: "월 {{price}}에 {{size}} 추가",
    storage_nudge_offer_generic: "요금제를 업그레이드하여 저장용량 늘리기",
    storage_nudge_body:
      "저장용량이 가득 차면 메일을 보내거나 가져올 수 없습니다.",
    storage_nudge_full_body:
      "공간을 확보할 때까지 메일을 보내거나 가져올 수 없습니다. 기존 메일은 안전합니다.",
    storage_nudge_free_up: "공간 확보",
    storage_nudge_get_storage: "저장용량 추가",
    storage_free_space: "{{size}} 남음, 저장 공간의 {{percent}} 사용 중",
    storage_breakdown_title: "저장 공간 사용 내역",
    storage_breakdown_empty: "아직 저장 공간을 사용하지 않았습니다.",
    storage_col_category: "카테고리",
    storage_col_items: "항목",
    storage_items_count: "{{count}}개",
    storage_items_count_one: "{{count}}개",
    storage_col_size: "크기",
    storage_col_share: "비율",
    storage_capacity_title: "용량",
    storage_included_with_plan: "요금제 제공 용량",
    storage_from_addons: "추가 상품 용량",
    storage_family_allocation: "내 가족 할당량",
    storage_member_allocation_title: "가족 저장 공간 할당",
    storage_manage_family: "가족 관리",
    storage_unassigned: "{{size}} 할당되지 않음",
    storage_family_plan_shared: "요금제에 포함된 {{size}}는 가족 전체가 함께 사용합니다.",
    storage_total_capacity: "총 용량",
    storage_available: "사용 가능",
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
    storage_cleanup_done: "저장 공간을 확보했습니다",
    storage_cleanup_failed: "공간을 확보하지 못했습니다. 다시 시도하세요.",
    storage_cleanup_confirm:
      "{{count}}개 항목을 영구히 삭제하고 {{size}}를 확보합니다. 되돌릴 수 없습니다.",
    storage_locked_title: "저장 공간이 가득 찼습니다.",
    storage_locked_description:
      "공간을 비울 때까지 새 메일 수신이 일시 중지됩니다. 메일을 다시 받으려면 이메일 일부를 삭제하거나 요금제를 업그레이드하세요. 기존 메일은 안전합니다.",
    storage_locked_bounce_warning:
      "공간을 비우지 않으면 {{days}}일 후부터 수신 메일이 반송됩니다. 메일을 계속 받으려면 이메일 일부를 삭제하거나 요금제를 업그레이드하세요.",
    storage_full:
      "저장 공간이 가득 찼습니다. 공간을 만들려면 요금제를 업그레이드하거나 이메일을 일부 제거하세요.",
    plan_limit_reached:
      "현재 요금제의 한도에 도달했습니다. 요금제를 업그레이드하거나 일부 항목을 삭제해 공간을 확보하세요.",
    upgrade_to_unlock: "업그레이드하고 더 많이 이용하기",
    usage_overview: "사용량 개요",
    usage_overview_description: "플랜 기능 전반의 현재 사용량을 추적합니다.",
    usage_aliases: "이메일 별칭",
    usage_domains: "사용자 정의 도메인",
    usage_templates: "이메일 템플릿",
    usage_signatures: "서명",
    usage_ghost_aliases: "이번 달 고스트 별칭",
    usage_storage: "저장 공간",
    usage_linked_accounts: "로그인된 계정",
    upgrade_linked_accounts_note:
      "계정에는 영향이 없습니다. 이 한도는 이 기기에서 동시에 로그인 상태로 유지할 수 있는 계정 수입니다.",
    upgrade_linked_accounts_link: "여러 계정이 작동하는 방식 알아보기",
    usage_of: "{{limit}} 중 {{current}}",
    usage_unlimited: "무제한",
    usage_at_limit: "한도에 도달",
    usage_loading: "사용량 데이터 로드 중...",
    promo_code: "프로모션 코드",
    promo_code_placeholder: "프로모션 코드 입력",
    apply_promo: "적용",
    promo_applied: "프로모션 코드가 적용되었습니다",
    promo_invalid:
      "이 프로모션 코드는 유효하지 않습니다. 코드를 확인하고 다시 시도하세요.",
    promo_expired: "이 프로모션 코드는 더 이상 유효하지 않습니다.",
    promo_already_used: "이 프로모션 코드는 이미 계정에 사용한 코드입니다.",
    promo_discount_percent: "{{value}}% 할인",
    promo_discount_fixed: "${{value}} 할인",
    promo_validating: "확인 중...",
    promo_applying: "적용 중...",
    promo_apply: "적용",
    checkout_title: "구매 완료",
    checkout_term_title: "구독 기간",
    checkout_term_save: "{{amount}} 절약",
    checkout_term_per_month: "{{amount}}/월",
    checkout_term_crypto_only: "암호화폐 전용",
    billing_onion_card_notice:
      "카드로 결제하려면 app.astermail.org에 로그인하세요. 이 주소에서는 암호화폐로 결제합니다.",
    checkout_card_term_unavailable:
      "2년 약정은 암호화폐로 결제할 때 이용할 수 있습니다.",
    checkout_term_total: "총 {{amount}}",
    checkout_method_description: "결제 방법을 선택하세요.",
    checkout_method_card_note: "취소할 때까지 자동으로 갱신됩니다.",
    checkout_method_crypto_note:
      "선택한 기간만큼 한 번만 결제합니다. 자동 갱신은 없습니다.",
    checkout_method_title: "결제 수단",
    checkout_description: "구독하려면 결제 정보를 입력하세요.",
    autorenew_notice:
      "구독은 해지할 때까지 {amount}으로 자동 갱신됩니다. 다음 결제를 방지하려면 갱신일 전에 설정에서 해지하세요.",
    autorenew_notice_short:
      "카드로 결제하면 요금제가 자동으로 갱신됩니다. 다음 결제를 방지하려면 갱신일 전에 설정에서 해지하세요.",
    payment_complete: "결제 완료",
    payment_success: "결제 성공",
    payment_failed:
      "결제 수단으로 결제할 수 없습니다. 다시 시도하거나 설정 > 결제에서 결제 수단을 업데이트하세요.",
    payment_activation_pending:
      "결제는 완료되었지만 요금제가 아직 활성화되지 않았습니다. 잠시 후 페이지를 새로 고침하세요. 그래도 활성화되지 않으면 고객 지원에 문의하세요.",
    payment_details: "결제 세부 정보",
    processing_payment: "결제 처리 중...",
    subscribe_now: "지금 구독",
    stripe_secure_notice: "Stripe로 보호됩니다. 결제 정보는 암호화됩니다.",
    preparing_checkout: "결제 준비 중...",
    stripe_not_configured: "결제 시스템이 설정되지 않았습니다.",
    try_again: "다시 시도",
    view_all_features: "모든 기능 보기",
    plan_everything_in: "{{plan}}의 모든 기능에 더해",
    compare_features_show: "요금제별 기능 비교",
    compare_features_hide: "비교 숨기기",
    plan_compare_included: "포함",
    plan_compare_not_included: "포함되지 않음",
    compare_plans: "모든 플랜 비교",
    feature: "기능",
    manage_payment_methods: "결제 수단 관리",
    payment_methods_title: "결제 수단",
    payment_methods_description: "저장된 결제 수단을 관리합니다",
    add_payment_method: "결제 수단 추가",
    default_card: "기본",
    card_expires: "만료",
    adding_card: "추가 중...",
    card_added: "결제 수단이 추가되었습니다",
    payment_retry_succeeded: "결제가 완료되었습니다. 요금제가 계속 유지됩니다.",
    payment_retry_failed:
      "은행에서 이 카드를 거절했습니다. 다른 결제 수단을 사용해 보세요.",
    card_removed: "결제 수단이 제거되었습니다",
    default_updated: "기본 결제 수단이 업데이트되었습니다",
    payment_settled:
      "기본 결제 수단이 업데이트되었습니다. 미결제 금액이 결제되었습니다.",
    payment_still_due:
      "카드가 저장되었지만 미결제 금액이 결제되지 않았습니다. 요금제를 유지하려면 다른 카드를 사용해 보세요.",
    no_payment_methods: "저장된 결제 수단이 없습니다",
    save_card: "카드 저장",
    cancel_reason_title: "떠나시기 전에",
    cancel_reason_description:
      "해지를 결정하신 이유는 무엇인가요? 선택 사항이며 개선에 도움이 됩니다.",
    cancel_reason_too_expensive: "너무 비쌈",
    cancel_reason_not_using: "충분히 사용하지 않음",
    cancel_reason_missing_feature: "필요한 기능이 없음",
    cancel_reason_switched_provider: "다른 서비스로 옮김",
    cancel_reason_bugs: "버그나 문제가 너무 많음",
    cancel_reason_privacy_trust: "개인정보나 신뢰에 대한 우려",
    cancel_reason_just_testing: "그냥 사용해 본 것뿐",
    cancel_reason_other: "다른 이유",
    cancel_reason_delivery_problems: "메일 전송 문제",
    cancel_reason_payment_issue: "결제 또는 청구 문제",
    cancel_reason_no_auto_renew: "자동 갱신을 원하지 않음",
    cancel_reason_duplicate_account: "다른 Aster 계정이 있음",
    cancel_reason_placeholder_delivery_problems:
      "어떤 메일이 전송되지 않았거나 도착하지 않았나요?",
    cancel_reason_placeholder_payment_issue: "결제에 어떤 문제가 있었나요?",
    cancel_reason_placeholder_no_auto_renew:
      "어떤 방식으로 결제하고 싶으신가요?",
    cancel_reason_placeholder_duplicate_account:
      "다른 계정을 계속 쓰시는 이유는 무엇인가요?",
    cancel_reason_text_placeholder: "덧붙이실 말씀이 있나요? (선택)",
    cancel_reason_placeholder_too_expensive: "어느 정도 가격이면 적당했을까요?",
    cancel_reason_placeholder_not_using: "어떻게 하면 자주 쓰게 되었을까요?",
    cancel_reason_placeholder_missing_feature: "어떤 기능이 필요하신가요?",
    cancel_reason_placeholder_switched_provider:
      "어떤 서비스로 옮기셨고, 무엇이 결정적이었나요?",
    cancel_reason_placeholder_bugs: "가장 불편했던 문제는 무엇인가요?",
    cancel_reason_placeholder_privacy_trust: "무엇 때문에 걱정되셨나요?",
    cancel_reason_placeholder_just_testing: "무엇을 확인하고 싶으셨나요?",
    cancel_reason_placeholder_other: "해지를 결정하신 이유는 무엇인가요?",
    cancel_not_cancellable:
      "이 구독은 앱에서 해지할 수 없습니다. 해지하려면 고객지원에 문의하세요.",
    cancel_failed:
      "요금제가 해지되지 않았습니다. 결제 내용은 그대로이니 다시 시도해 보세요.",
    cancel_reason_continue: "계속",
    cancel_impact_title: "취소하면 달라지는 점",
    cancel_impact_description: "플랜은 {{date}}까지 유지됩니다. 그 이후:",
    cancel_impact_description_nodate: "현재 결제 주기가 끝나면:",
    cancel_impact_loading: "계정에 어떤 변화가 있는지 확인하는 중...",
    cancel_impact_unavailable:
      "세부 정보를 불러오지 못했습니다. 그래도 취소할 수 있습니다.",
    cancel_impact_storage:
      "저장 용량이 {{current}}에서 {{after}}로 줄어듭니다.",
    cancel_impact_storage_over:
      "현재 {{used}}을(를) 사용 중이며 한도를 초과했습니다. 초과하는 동안 수신 메일이 거부되고, 7일 후에는 영구적으로 거부됩니다.",
    cancel_impact_aliases:
      "별칭 {{count}}개가 {{days}}일 후 메일 수신을 중단합니다.",
    cancel_impact_domains: "사용자 지정 도메인 {{count}}개가 정지됩니다.",
    cancel_impact_catch_all: "캐치올 주소가 해제됩니다.",
    cancel_impact_templates: "이메일 템플릿 {{count}}개가 비활성화됩니다.",
    cancel_impact_signatures: "서명 {{count}}개가 비활성화됩니다.",
    cancel_impact_family:
      "가족 구성원 {{count}}명이 {{days}}일 유예 기간으로 전환됩니다.",
    cancel_impact_family_addresses:
      "예약된 가족 주소 {{count}}개가 해제됩니다.",
    cancel_impact_features: "유료 기능 {{count}}개가 꺼집니다.",
    cancel_impact_reactivate_hint:
      "삭제되는 항목은 없습니다. 다시 구독하면 새 플랜 한도 내에서 비활성화된 항목이 복원됩니다.",
    cancel_impact_continue: "취소 계속하기",
    cancel_offer_yearly_title: "대신 연간 결제로 변경",
    cancel_offer_yearly_description:
      "요금제를 유지하면서 연간 결제로 더 적게 낼 수 있습니다.",
    cancel_offer_both_title: "비용을 줄이는 방법",
    cancel_offer_both_description:
      "현재 요금제를 연간 결제로 바꾸거나, 더 저렴한 요금제로 변경하고 계정을 그대로 사용할 수 있습니다.",
    cancel_offer_yearly_body:
      "연간 결제로 {{plan}}을(를) 월 {{price}}에 계속 사용하세요. 월간 결제보다 연간 {{amount}}을(를) 절약합니다.",
    cancel_offer_yearly_heading: "{{plan}}, 연간 결제",
    cancel_offer_per_month: "/월",
    cancel_offer_yearly_billed:
      "1년에 한 번 {{total}} 결제. 월간 결제보다 {{amount}} 절약됩니다.",
    cancel_offer_downgrade_detail: "메일, 별칭, 설정은 그대로 유지됩니다.",
    cancel_offer_save_badge: "{{amount}} 절약",
    cancel_offer_title: "대신 더 작은 요금제로 변경",
    cancel_offer_description:
      "더 저렴한 요금제로 변경하고 계정을 그대로 사용할 수 있습니다.",
    cancel_offer_body:
      "{{plan}}은(는) 월 {{price}}입니다. 메일, 별칭, 설정은 그대로 유지됩니다.",
    cancel_offer_switch: "{{plan}}(으)로 변경",
    cancel_offer_hint:
      "더 작은 요금제의 한도를 초과하는 항목은 해지할 때와 동일하게 사용 중지됩니다.",
    cancel_offer_continue: "해지 계속하기",
    cancel_now: "구독 해지",
    cancel_see_options: "요금제를 유지하는 방법 보기",
    public_cancel_title: "요금제 해지",
    public_cancel_description:
      "로그인하지 않고 요금제를 해지하려면 계정 주소를 입력하세요. 확인 링크가 담긴 이메일을 받게 됩니다.",
    public_cancel_address_label: "Aster Mail 주소",
    public_cancel_submit: "해지 링크 보내기",
    public_cancel_done_title: "받은편지함을 확인하세요",
    public_cancel_done_body:
      "이 주소에 여기서 해지할 수 있는 요금제가 있으면 받은편지함과 복구 이메일로 확인 링크가 전송됩니다. 24시간 안에 링크를 열어 해지를 완료하세요.",
    public_cancel_store_note:
      "Google Play 또는 App Store에서 구독한 경우 해당 스토어의 구독 설정에서 해지하세요.",
    public_cancel_invalid: "올바른 주소를 입력하세요.",
    public_cancel_error: "요청을 보내지 못했습니다. 다시 시도하세요.",
    public_cancel_rate_limited: "요청이 너무 많습니다. 나중에 다시 시도하세요.",
    public_cancel_sign_in: "대신 로그인",
    public_cancel_reason_label: "해지 사유(선택 사항)",
    public_cancel_confirm_title: "해지 확인",
    public_cancel_ends_on: "{{plan}} 요금제는 {{date}}에 종료됩니다.",
    public_cancel_ends_period:
      "{{plan}} 요금제는 현재 청구 기간이 끝날 때 종료됩니다.",
    public_cancel_confirm_note:
      "그때까지 모든 기능을 계속 사용할 수 있으며 더 이상 요금이 청구되지 않습니다.",
    public_cancel_confirm_button: "요금제 해지",
    public_cancel_keep: "요금제 유지",
    public_cancel_alternatives:
      "대신 요금제를 일시 중지하거나 더 저렴한 가격으로 바꾸려면 로그인한 후 결제를 여세요.",
    public_cancel_confirmed_title: "요금제가 해지되었습니다",
    public_cancel_confirmed_note:
      "확인 메일이 받은편지함으로 전송되고 있습니다. 요금제를 유지하려면 로그인하고 결제를 연 다음 다시 활성화를 클릭하세요.",
    public_cancel_already_title: "이 요금제는 이미 해지되었습니다",
    public_cancel_link_invalid_title: "이 링크는 더 이상 작동하지 않습니다",
    public_cancel_link_invalid_body:
      "해지 링크는 한 번만 작동하며 24시간 후에 만료됩니다. 새 링크를 받으려면 주소를 다시 입력하세요.",
    public_cancel_request_again: "새 링크 받기",
    pause_offer_title: "대신 요금제를 일시 중지하세요",
    pause_offer_description:
      "아무것도 잃지 않고 최대 3개월 동안 쉴 수 있습니다.",
    pause_offer_body:
      "{{date}}까지 {{plan}}을(를) 계속 사용할 수 있습니다. 일시 중지 기간에는 요금이 청구되지 않고, 계정에는 무료 요금제 한도가 적용되며, 주소는 계속 메일을 받습니다. 아무것도 삭제되지 않습니다.",
    pause_offer_length_label: "일시 중지 기간",
    pause_length_1: "1개월",
    pause_length_2: "2개월",
    pause_length_3: "3개월",
    pause_offer_resume_on: "{{date}}에 결제가 자동으로 다시 시작됩니다.",
    pause_offer_action: "대신 일시 중지",
    pause_offer_scheduled_toast:
      "일시 중지가 예약되었습니다. {{date}}에 결제가 다시 시작됩니다.",
    pause_offer_failed: "요금제를 일시 중지하지 못했습니다. 다시 시도하세요.",
    save_offer_title: "대신 더 낮은 가격으로",
    save_offer_description:
      "요금제를 유지하면서 한동안 더 적게 결제할 수 있습니다.",
    save_offer_body:
      "다음 {{count}}번의 월 결제에 {{percent}}% 할인을 받고 {{plan}} 요금제를 유지하세요. 메일, 주소, 설정은 그대로 유지됩니다.",
    save_offer_action: "{{percent}}% 할인으로 요금제 유지",
    save_offer_hint:
      "할인이 끝나면 요금제는 정상 가격으로 갱신됩니다. 이 혜택은 계정당 한 번만 사용할 수 있습니다.",
    save_offer_applied_toast:
      "할인이 적용되었습니다. 다음 {{count}}번의 월 결제가 {{percent}}% 줄어듭니다.",
    save_offer_failed: "할인을 적용하지 못했습니다. 다시 시도하세요.",
    pause_cancel_note:
      "요금제가 일시 중지된 상태이므로 취소가 즉시 적용되며 결제는 다시 시작되지 않습니다.",
    pause_scheduled_title: "일시 중지 예약됨",
    pause_scheduled_body:
      "요금제가 {{start}}에 일시 중지되고 {{end}}에 결제가 다시 시작됩니다. 그때까지는 아무것도 바뀌지 않습니다.",
    pause_active_title: "{{date}}까지 일시 중지됨",
    pause_active_body:
      "일시 중지 기간에는 요금이 청구되지 않으며 계정에는 무료 요금제 한도가 적용됩니다. 메일, 주소, 설정은 그대로 유지됩니다.",
    pause_resume_action: "다시 시작",
    pause_cancel_scheduled_action: "일시 중지 취소",
    pause_resumed_toast: "요금제가 다시 활성화되었습니다.",
    pause_schedule_cleared_toast:
      "일시 중지가 취소되었으며 요금제는 평소대로 갱신됩니다.",
    pause_resume_failed: "요금제를 다시 시작하지 못했습니다. 다시 시도하세요.",
    cancel_final_title: "취소 확인",
    cancel_final_description:
      "{{plan}} 플랜이 취소되며 {{date}}에 종료됩니다. 그때까지는 모든 기능을 계속 사용할 수 있습니다.",
    cancel_final_description_nodate:
      "{{plan}} 플랜이 현재 결제 주기가 끝날 때 취소됩니다. 그때까지는 모든 기능을 계속 사용할 수 있습니다.",
    cancel_final_confirm: "내 플랜 취소",
    cancel_confirm_title: "구독 취소",
    cancel_confirm_description:
      "구독을 취소할까요? 현재 결제 기간이 끝날 때까지 플랜이 활성 상태로 유지됩니다.",
    cancel_enter_password: "취소를 확인하려면 비밀번호를 입력하세요:",
    cancel_password_placeholder: "비밀번호를 입력하세요",
    cancel_confirm_button: "구독 취소",
    cancel_password_required: "비밀번호로 취소 의사를 확인합니다.",
    cancel_password_error:
      "요금제를 취소할 수 없습니다. 비밀번호를 확인하고 다시 시도하세요. 요금제와 결제 정보는 변경되지 않았습니다.",
    credits: "크레딧",
    credits_description:
      "추천, 프로모션 코드, 기프트 카드를 통해 크레딧을 적립하세요. 크레딧은 플랜 갱신에 사용할 수 있습니다.",
    credit_balance: "크레딧 잔액",
    use_credits_for_renewals: "갱신에 크레딧 사용",
    use_credits_for_renewals_description:
      "플랜 및 추가 기능 갱신에 크레딧 잔액을 자동으로 적용합니다. 잔액이 전체 금액을 충당하지 못하면 나머지는 결제 수단으로 청구됩니다.",
    credits_toggle_updated: "크레딧 설정이 업데이트되었습니다",
    credits_toggle_failed:
      "이 설정을 저장하지 못했습니다. 다시 시도하세요. 이전 값이 계속 적용됩니다.",
    credits_earn_first: "이 기능을 활성화하려면 먼저 크레딧을 적립하세요",
    recent_transactions: "최근 거래",
    view_all_transactions: "모두 보기",
    no_credits_yet:
      "아직 크레딧이 없습니다. 추천이나 기프트 카드를 통해 크레딧을 적립하세요.",
    credit_type_referral_reward: "추천",
    credit_type_referral_commission: "수수료",
    credit_type_admin_grant: "보너스",
    credit_type_promo: "프로모션",
    credit_type_renewal_deduction: "갱신",
    credit_type_reversal: "취소",
    credit_type_purchase: "구매",
    top_up_credits: "충전",
    checkout_abandon_confirm: "결제 취소",
    checkout_abandon_keep: "계속 결제하기",
    checkout_abandon_message:
      "청구서가 취소되고 아무 금액도 청구되지 않습니다. 언제든지 다시 시작할 수 있습니다.",
    checkout_abandon_title: "이 결제를 취소할까요?",
    checkout_add_promo: "프로모션 코드 추가",
    checkout_amount_due: "결제 금액",
    checkout_offer_switch_term: "{{term}}(으)로 바꾸면 {{percent}}% 할인",
    checkout_offer_switch_crypto: "암호화폐로 결제하면 {{percent}}% 할인",
    checkout_offer_switch_card: "카드로 결제하면 {{percent}}% 할인",
    checkout_offer_renewal:
      "{{months}}개월 동안 월 {{offer_price}}, 이후 월 {{price}}",
    checkout_card_details: "카드 정보",
    checkout_full_features_title: "{{plan}} 기능",
    checkout_leave_warning:
      "진행 중인 결제가 있습니다. 지금 나가면 결제가 완료되지 않습니다.",
    checkout_pay_amount: "{{amount}} 결제",
    checkout_review_title: "확인 후 결제",
    checkout_what_you_get: "제공 내용",
    credits_method_card_note: "결제가 승인되는 즉시 크레딧이 추가됩니다.",
    credits_method_crypto_note:
      "암호화폐로 한 번만 결제합니다. 체인에서 결제가 확인되면 크레딧이 추가됩니다.",
    offer_modal_action: "혜택 받기",
    offer_modal_badge: "{{percent}}% 할인",
    new_domain_title: "aster.me에 오신 것을 환영합니다",
    new_domain_keep_title: "기존 주소는 계속 작동합니다",
    new_domain_move_title: "무료로 aster.me로 이동",
    new_domain_move_action: "주소 변경",
    new_domain_cx_title: "aster.cx는 계속 사용할 수 있습니다",
    new_domain_terms_title: "서비스 이용약관 업데이트",
    new_domain_terms_action: "약관 읽기",
    new_domain_support_title: "도메인 이전 후원하기",
    offer_modal_dismiss: "나중에",
    new_domain_intro:
      "aster.me는 Aster Mail의 새로운 기본 도메인입니다. mail.aster.me 또는 app.astermail.org에서 로그인하면 같은 메일함이 표시됩니다.",
    new_domain_keep_body:
      "{{address}} 주소는 아무것도 바뀌지 않습니다. 계속 이 주소로 메일을 보내고 받을 수 있으며, 연락처에 알리거나 계정을 업데이트할 필요가 없습니다.",
    new_domain_move_body:
      "사용 중인 이름이 예약되어 있습니다. 모든 요금제에서 기본 주소를 {{address}}(으)로 한 번 변경할 수 있으며 기존 주소도 유지됩니다.",
    new_domain_move_body_any:
      "모든 요금제에서 기본 주소를 aster.me의 사용 가능한 이름으로 한 번 변경할 수 있으며 기존 주소도 유지됩니다.",
    new_domain_cx_body:
      "이 계정에서는 aster.cx를 제한 없이 계속 사용할 수 있습니다. 새 계정에서 aster.cx 별칭을 사용하려면 유료 요금제가 필요합니다.",
    new_domain_terms_body:
      "새 웹사이트와 함께 서비스 이용약관을 업데이트합니다. 업데이트된 약관은 aster.me를 포함한 모든 Aster 제품과 도메인에 적용됩니다.",
    new_domain_support_body:
      "Aster는 이 도메인에 {{amount}}를 투자했습니다. Aster를 후원하려면 유료 요금제를 선택하세요.",
    new_domain_support_paid:
      "Aster는 이 도메인에 {{amount}}를 투자했습니다. 이용 중인 유료 요금제가 이 작업에 도움이 됩니다. 감사합니다.",
    offer_modal_fine_print:
      "코드 {{code}}는 결제 시 적용됩니다. 계정당 한 번 사용할 수 있습니다.",
    offer_modal_first_year_note:
      "연간 청구됩니다. 첫해에는 {{first}}를 결제합니다. 할인이 끝나면 취소할 때까지 연 {{price}}에 플랜이 갱신됩니다.",
    offer_modal_price_note: "할인은 결제 시 적용됩니다.",
    offer_modal_subtitle: "더 낮은 가격으로 {{plan}}(으)로 옮겨 보세요.",
    offer_modal_title: "요금제를 {{percent}}% 절약하세요",
    offer_upgrade_description: "할인을 사용할 요금제를 선택하세요.",
    offer_upgrade_title: "혜택이 기다리고 있습니다",
    plan_cat_advanced_aliases: "고급 별칭",
    plan_cat_contacts: "연락처",
    plan_cat_general: "일반",
    plan_cat_mail: "메일",
    plan_cat_security: "보안",
    plan_cat_subscriptions: "구독",
    plan_cat_support: "지원",
    plan_cat_vanguard: "Vanguard",
    plan_f_alias_bulk: "별칭 일괄 작업",
    plan_f_alias_csv: "별칭 CSV 내보내기",
    plan_f_alias_import: "별칭 가져오기",
    plan_f_alias_no_cooldown: "별칭 생성 대기 시간 없음",
    plan_f_alias_pin: "별칭 고정",
    plan_f_alias_transfer: "별칭 이전",
    plan_f_allowlist: "허용 발신자 목록",
    plan_f_biometric: "생체 인식 잠금 해제",
    plan_f_blocked_senders: "차단된 발신자",
    plan_f_contact_import: "연락처 가져오기",
    plan_f_contact_sync: "연락처 동기화(CardDAV)",
    plan_f_contacts: "암호화된 연락처",
    plan_f_cross_platform: "웹, 데스크탑, Android, iOS 앱",
    plan_f_custom_categories: "맞춤 받은편지함 카테고리",
    plan_f_email_export: "메일 내보내기",
    plan_f_email_import: "메일 가져오기",
    plan_f_expiration: "만료되는 메일",
    plan_f_folder_auto_clean: "폴더 자동 정리",
    plan_f_folders: "폴더 및 라벨",
    plan_f_sort_folders: "폴더 이름순 정렬",
    plan_f_key_management: "키 관리",
    plan_f_link_warnings: "의심스러운 링크 경고",
    plan_f_one_click_unsub: "원클릭 수신 거부",
    plan_f_password_emails: "비밀번호로 보호된 메일",
    plan_f_pgp: "PGP 암호화",
    plan_f_phishing: "피싱 보호",
    plan_f_quick_alias_reply: "별칭으로 빠른 답장",
    plan_f_scheduled_send: "예약 발송",
    plan_f_snooze: "메일 다시 알림",
    plan_f_sub_categories: "구독 카테고리",
    plan_f_sub_scanner: "구독 스캐너",
    plan_f_vanguard_app_lock: "앱 잠금",
    plan_f_vanguard_lockdown_mode: "잠금 모드",
    plan_f_wkd: "웹 키 디렉터리",
    plan_tip_alias_bulk:
      "여러 별칭을 한 번에 켜거나 끄거나 삭제할 수 있습니다.",
    plan_tip_alias_csv:
      "모든 별칭을 규칙과 상태까지 포함해 CSV 파일로 내보낼 수 있습니다.",
    plan_tip_alias_import: "다른 제공업체의 별칭을 한 번에 옮겨올 수 있습니다.",
    plan_tip_alias_no_cooldown: "기다리지 않고 별칭을 연달아 만들 수 있습니다.",
    plan_tip_alias_pin:
      "가장 자주 쓰는 별칭을 목록 맨 위에 고정할 수 있습니다.",
    plan_tip_alias_transfer:
      "별칭을 본인의 다른 Aster 계정으로 옮길 수 있습니다.",
    plan_tip_allowlist: "필터가 막을 발신자라도 지정하면 메일이 도착합니다.",
    plan_tip_contact_sync:
      "macOS와 iOS의 연락처, Android의 DAVx5, 그 밖의 CardDAV 클라이언트와 연락처를 동기화합니다. 기기에 Aster Bridge 앱이 필요합니다.",
    plan_tip_custom_categories:
      "받은편지함 탭을 직접 만들고 각 탭에 어떤 메일이 들어올지 정할 수 있습니다.",
    plan_tip_email_export:
      "어디서나 열 수 있는 표준 아카이브로 메일을 내려받을 수 있습니다.",
    plan_tip_email_import:
      "IMAP으로 다른 제공업체의 메일을 폴더 구조 그대로 가져올 수 있습니다.",
    plan_tip_expiration:
      "지정한 날짜가 지나면 받는 사람 화면에서 메일이 삭제됩니다.",
    plan_tip_extra_alias_domains:
      "astermail.org 외의 Aster 도메인에서도 별칭을 만들 수 있습니다.",
    plan_tip_extra_alias_domains_new_domain:
      "aster.me와 astermail.org 외의 Aster 도메인에서도 별칭을 만들 수 있습니다.",
    plan_tip_folder_auto_clean:
      "설정한 기간보다 오래된 메일을 폴더별로 삭제합니다.",
    plan_tip_sub_scanner:
      "구독한 뉴스레터와 서비스를 모두 찾아 한곳에서 해지할 수 있습니다.",
    plan_tip_vanguard_app_lock:
      "Aster를 열 때마다 기기 암호나 생체 인식을 요구합니다.",
    plan_tip_vanguard_lockdown_mode:
      "직접 끌 때까지 원격 콘텐츠, 외부 링크, 새 발신자를 차단합니다.",
    plan_tip_wkd:
      "내 도메인에 공개 키를 게시하면 누구나 키를 찾아 암호화된 메일을 보낼 수 있습니다.",
    stripe_secure_short: "Stripe 보안 결제",
    upgrade_external_accounts_note:
      "요금제를 업그레이드하면 외부 계정을 더 연결할 수 있습니다.",
    usage_external_accounts: "외부 계정",
    top_up_credits_description:
      "계정에 크레딧을 추가하세요. 크레딧은 요금제 갱신에 자동으로 사용됩니다.",
    credit_packages_loading: "패키지를 불러오는 중...",
    credit_packages_failed: "크레딧 패키지를 불러오지 못했습니다.",
    credit_package_bonus: "보너스 +{{ bonus }}",
    credit_package_total: "총 {{ total }}",
    buy_credits: "크레딧 구매",
    buy_credits_crypto: "암호화폐로 결제",
    buying_credits: "이동하는 중...",
    credit_purchase_error: "결제를 시작하지 못했습니다. 다시 시도하세요.",
    credit_pay_card: "카드",
    credit_pay_crypto: "암호화폐",
    credits_added_to_account: "크레딧이 계정에 추가되었습니다.",
    in_credits: "크레딧",
    credit_transactions: "크레딧 거래",
    referral_program: "추천 프로그램",
    referral_program_description:
      "친구를 Aster Mail에 초대하세요. 친구가 계정을 사용하기 시작하면 두 사람 모두 저장 공간 {{ amount }}을(를) 받습니다.",
    your_referral_link: "내 추천 링크",
    copy_link: "링크 복사",
    link_copied: "링크가 클립보드에 복사됨",
    total_referrals: "전체 추천",
    pending_referrals: "대기 중",
    completed_referrals: "완료됨",
    credits_earned: "적립된 크레딧",
    referral_not_eligible: "현재 추천을 사용할 수 없습니다.",
    referral_not_eligible_description: "나중에 다시 시도하세요.",
    referral_loading: "추천 정보 로드 중...",
    referral_history: "추천 기록",
    no_referrals_yet: "아직 초대가 없습니다. 링크를 공유해 시작하세요.",
    referral_status_pending: "대기 중",
    referral_status_completed: "완료됨",
    referral_reward_info:
      "나와 친구가 각각 저장 공간 {{ amount }}을(를) 받습니다. 친구가 계정을 며칠 사용하면 저장 공간이 지급되고, 친구가 Aster Mail을 계속 쓰는 동안 내 계정에 유지됩니다.",
    referral_commission_info:
      "추천인이 구독을 유지하는 한 모든 결제의 {{ percent }}%를 적립합니다.",
    referral_max_credits: "최대 수익: 연간 {{ value }}",
    referral_gauge_earned_label: "적립액",
    total_earned: "총 적립액",
    affiliate_program: "제휴 프로그램",
    partner_headline: "판매마다 20~30% 수익 받기",
    partner_description:
      "리뷰 사이트, 블로그, 채널 또는 대행사를 운영한다면 계정 크레딧 대신 현금 수수료를 신청하세요. 추천한 구독자가 구독을 유지하는 동안 웹 결제마다 수수료를 받습니다.",
    partner_apply: "더 높은 수익 신청하기",
    partner_contact_higher: "더 높은 요율 문의",
    partner_contact: "문의하기",
    partner_contact_subject: "제휴 프로그램",
    partner_pending_title: "신청을 검토하고 있습니다",
    partner_pending_description:
      "{{ date }}에 신청했습니다. 신청서에 적은 주소로 이메일 답변을 보내 드립니다.",
    partner_apply_title: "제휴 프로그램 신청",
    partner_apply_description:
      "회사 소개와 Aster을 어떻게 소개할지 알려 주세요.",
    partner_field_company: "회사",
    partner_field_website: "웹사이트",
    partner_field_contact_name: "이름",
    partner_field_contact_email: "이메일 주소",
    partner_field_site_type: "운영 중인 매체",
    partner_field_audience: "월간 방문자 또는 팔로워",
    partner_field_commission: "수수료율",
    partner_field_plan: "Aster 홍보 계획",
    partner_company_placeholder: "예시 리뷰",
    partner_contact_name_placeholder: "김지우",
    partner_plan_placeholder: "제 비공개 이메일 가이드에 Aster를 추가하고 동영상으로 리뷰하겠습니다.",
    partner_site_type_review_site: "리뷰 또는 비교 사이트",
    partner_site_type_blog: "블로그 또는 간행물",
    partner_site_type_video: "동영상 또는 소셜 채널",
    partner_site_type_agency: "대행사 또는 컨설팅 회사",
    partner_site_type_other: "기타",
    partner_audience_under_10k: "10,000 미만",
    partner_audience_10k_100k: "10,000~100,000",
    partner_audience_100k_1m: "100,000~100만",
    partner_audience_over_1m: "100만 초과",
    partner_commission_20: "20%",
    partner_commission_30: "30%",
    partner_commission_higher: "30% 초과",
    partner_choose: "옵션 선택",
    partner_higher_rate_hint:
      "계획에 원하는 요율과 도달할 수 있는 독자층을 적어 주세요.",
    device_type_desktop: "데스크톱",
    device_type_mobile: "모바일",
    device_type_web: "웹 브라우저",
    partner_plan_hint: "Aster이 실릴 페이지, 목록 또는 동영상을 적어 주세요.",
    partner_apply_note:
      "이 정보는 신청 검토에만 사용합니다. 수수료는 월 5,000달러로 제한되며, 파트너는 Aster을 홍보하는 모든 곳에서 수수료를 받는다는 사실을 밝혀야 합니다.",
    partner_send: "신청서 보내기",
    partner_sent: "신청서를 보냈습니다",
    partner_error_company: "회사 이름을 입력하세요.",
    partner_error_website:
      "example.com과 같은 전체 웹사이트 주소를 입력하세요.",
    partner_error_contact_name: "이름을 입력하세요.",
    partner_error_choice: "옵션을 선택하세요.",
    partner_error_plan: "계획을 20자 이상으로 설명하세요.",
    partner_error_rate_limited:
      "오늘 신청 한도에 도달했습니다. 내일 다시 시도하세요.",
    partner_error_send:
      "신청서를 보내지 못했습니다. 다시 시도하거나 hello@astermail.org로 이메일을 보내세요.",
    affiliate_status_title: "제휴 파트너 상태",
    affiliate_status_description:
      "귀하는 Aster Mail 제휴 프로그램에 등록되어 있으며, 귀하가 추천한 구독자가 구독을 유지하는 동안 발생하는 모든 결제에 대해 {{ percent }}% 수수료를 받습니다.",
    affiliate_commission_rate: "커미션 비율",
    affiliate_total_earned: "총 적립액",
    affiliate_amount_owed: "지급 예정 금액",
    affiliate_paid_out: "지급 완료",
    affiliate_brand_badge: "브랜드 어필리에이트",
    affiliate_your_link_label: "내 제휴 링크",
    affiliate_lifetime_cap: "월별 최대 수익: {{ value }}",
    affiliate_cap_resets_in: "{{ days }}일 후 재설정",
    affiliate_info_hint_cap_title: "월별 최대 수익 한도",
    affiliate_info_hint_cap:
      "제휴 수수료는 달력상 한 달 기준 {{ value }}로 제한됩니다. 한도에 도달하면 다음 달 시작 시 자동으로 재설정될 때까지({{ days }}일 후) 더 이상 수수료가 적립되지 않습니다.",
    affiliate_info_hint_paid_out_title: "지급 완료",
    affiliate_info_hint_paid_out:
      "완료된 모든 출금 요청을 통해 귀하에게 이미 지급된 총 수수료 금액입니다. 이 수치는 매월 재설정되지 않습니다.",
    affiliate_info_hint_owed_title: "미지급 금액",
    affiliate_info_hint_owed:
      "현재 미지급된 수수료 잔액입니다. 이는 다음 출금으로 요청할 수 있는 금액이며, 요청할 때까지 계속 누적됩니다.",
    affiliate_info_title: "프로그램 약관",
    affiliate_info_step_commission:
      "수수료는 구독자의 결제 금액(해당 세금 및 수수료 제외)의 {{ percent }}% 비율로 발생합니다. 이는 반복적으로 지급됩니다: 첫 결제뿐만 아니라, 추천한 구독자가 구독을 유지하는 동안 발생하는 모든 갱신 결제에 대해 수수료를 받습니다.",
    affiliate_info_step_cap:
      "브랜드 제휴사 1인당 매월 총 수익은 {{ value }}로 제한됩니다. 이 한도는 매월 시작 시 자동으로 재설정되며, 월간 한도에 도달하면 추가 수수료가 발생하지 않습니다.",
    affiliate_info_step_payout:
      "지급을 요청하려면 최소 5달러의 미지급 잔액이 필요합니다. 지급 요청은 당사 팀에서 수동으로 검토하며, 승인 후 일반적으로 영업일 기준 3~5일 이내에 처리됩니다.",
    affiliate_info_step_disclosure:
      "브랜드 제휴사는 관련 광고 공개 규정에 따라 프로그램을 홍보하는 모든 곳에서 Aster Mail과의 제휴 관계를 명확히 공개해야 합니다.",
    affiliate_info_step_tax:
      "귀하는 관할 지역에서 제휴 수익에 대해 발생하는 모든 세금을 신고하고 납부할 단독 책임이 있습니다.",
    affiliate_info_step_tax_reporting:
      "귀하의 총 수수료 수익이 역년 기준 $2,000 이상에 도달하는 경우, 당사는 귀하의 수익을 관련 세무 당국에 신고해야 합니다. 이를 위해 작성이 완료된 W-9(미국인의 경우) 또는 W-8BEN(비미국인의 경우) 서식을 보관해야 하며, 이를 수령할 때까지 추가 지급은 보류됩니다. 유효한 서식이 제공되지 않을 경우, 세법에 따라 향후 지급액의 일부를 원천징수해야 할 수 있습니다. 이 사항이 귀하에게 해당하는 경우 당사가 직접 연락드립니다.",
    affiliate_info_step_account_binding:
      "제휴 및 브랜드 파트너 자격은 단 하나의 Aster Mail 계정에만 연결됩니다. 동일한 개인 또는 단체가 소유한 여러 계정에 부여, 이전 또는 복제할 수 없습니다.",
    affiliate_info_footer_note:
      "본 약관은 등록일부터 적용되며 수시로 업데이트될 수 있습니다. 수수료율, 월간 한도 또는 지급 조건에 영향을 미치는 중대한 변경 사항이 있을 경우, 적용 전에 (앱 내 또는 이메일로) 직접 안내해 드립니다. 해당 안내 이후에도 프로그램에 계속 참여하는 경우 변경 사항에 동의한 것으로 간주됩니다.",
    affiliate_payout_processing_note:
      "지급은 수동으로 검토되며 보통 영업일 기준 3~5일 이내에 처리됩니다.",
    affiliate_payout_email_subject: "제휴 지급 요청",
    affiliate_payout_instructions:
      "아래에서 지급을 요청하세요. hello@astermail.org로 보낼 미리 작성된 이메일을 열어드립니다.",
    affiliate_copy_template: "지급 요청",
    affiliate_template_copied: "지급 요청이 생성되었습니다",
    affiliate_payout_email_body:
      "안녕하세요,\n\n제휴 지급을 요청하고 싶습니다.\n\n요청 ID: {{ request_id }}\n커미션 비율: {{ commission_percent }}%\n총 적립액: {{ total_earned }}\n이미 지급됨: {{ total_paid_out }}\n지급 예정 금액: {{ outstanding }}\n\n다음 단계를 알려주세요.\n\n감사합니다",
    affiliate_nothing_owed: "아직 요청할 수 있는 미지급 금액이 없습니다.",
    affiliate_payout_request_failed:
      "지급 요청을 만들지 못했습니다. 다시 시도하세요.",
    affiliate_email_link_button: "이메일 링크",
    affiliate_payout_amount_label: "요청 금액",
    affiliate_payout_amount_max: "최대",
    affiliate_payout_amount_invalid: "요청할 유효한 금액을 입력하세요.",
    affiliate_payout_amount_exceeds: "해당 금액이 미지급 잔액을 초과합니다.",
    affiliate_payout_amount_below_minimum: "최소 지급 금액은 5달러입니다.",
    affiliate_learn_more_irs_confirm_title: "Aster Mail을 나가시겠습니까?",
    affiliate_learn_more_irs_confirm:
      "새 탭에서 IRS 웹사이트(irs.gov)로 이동하려고 합니다.",
    affiliate_payout_history_title: "지급 내역",
    affiliate_payout_history_empty: "아직 지급 요청이 없습니다.",
    affiliate_payout_status_pending: "대기 중",
    affiliate_payout_status_accepted: "지급됨",
    affiliate_payout_status_rejected: "거절됨",
    affiliate_payout_requested_on: "{{ date }}에 요청됨",
    billing_address: "청구 주소",
    billing_address_description:
      "인보이스에 표시될 청구 세부 정보를 추가하세요.",
    company_name: "회사명",
    vat_number: "사업자등록번호",
    address_line1: "주소 1",
    address_line2: "주소 2",
    city: "시/군/구",
    state_province: "시/도",
    postal_code: "우편번호",
    country: "국가",
    save_address: "주소 저장",
    address_saved: "청구 주소가 저장되었습니다",
    address_save_failed:
      "청구지 주소를 저장하지 못했습니다. 다시 시도하세요. 이전 주소가 그대로 있습니다.",
    saving: "저장 중...",
    redeem: "사용",
    redeeming: "사용 중...",
    data_export: "데이터 내보내기",
    data_export_description:
      "이메일, 연락처 및 설정을 포함한 모든 데이터의 사본을 다운로드합니다.",
    request_export: "내보내기 요청",
    requesting_export: "요청 중...",
    export_requested:
      "내보내기가 요청되었습니다. 준비되면 이메일을 받게 됩니다.",
    export_ready: "내보내기를 다운로드할 준비가 되었습니다.",
    export_processing: "내보내기를 준비 중...",
    download_export: "다운로드",
    export_failed:
      "내보내기를 시작하지 못했습니다. 다시 시도하세요. 메일은 변경되지 않았습니다.",
    biennial: "2년",
    all_star_features: "Star의 모든 기능 포함:",
    all_nova_features: "Nova의 모든 기능 포함:",
    yahoo_import: "Yahoo 메일",
    yahoo_import_description: "MBOX 또는 EML 내보내기",
    icloud_import: "iCloud 메일",
    icloud_import_description: "MBOX 또는 EML 내보내기",
    manual_import: "수동 가져오기",
    manual_import_description: "MBOX, EML 또는 PST 파일 업로드",
    mbox_import: "MBOX",
    eml_import: "EML",
    delete_signature_title: "서명 삭제",
    delete_signature_message:
      "이 서명을 삭제할까요? 이 작업은 되돌릴 수 없습니다.",
    delete_template_title: "템플릿 삭제",
    delete_template_message:
      "이 템플릿을 삭제할까요? 이 작업은 되돌릴 수 없습니다.",
    all_info_permanently_deleted: "모든 정보가 영구적으로 삭제됩니다.",
    password_label: "비밀번호",
    two_factor_code_label: "이중 인증 코드",
    type_delete_to_confirm: "확인하려면 {word}를 입력하세요",
    deleting_label: "삭제 중...",
    delete_account_button: "계정 삭제",
    alias_is_available: "이 별칭은 사용 가능합니다.",
    alias_not_available: "이 별칭은 사용할 수 없습니다.",
    checking_availability: "사용 가능 여부 확인 중...",
    domain_promo_title: "사용자 정의 도메인 사용",
    domain_promo_subtitle:
      "도메인을 연결하여 개인화된 주소로 이메일을 보내고 받으세요",
    domain_purchase_banner_title: "나만의 이메일 도메인 만들기",
    domain_purchase_banner_subtitle:
      "검색하고 구매하면 몇 초 만에 메일 수신 시작. DNS는 자동으로 설정됩니다.",
    domain_purchase_banner_cta: "도메인 구매",
    domain_purchase_title: "도메인 구매",
    domain_purchase_search_placeholder: "도메인 이름 검색",
    domain_purchase_per_year: "{{price}}/년",
    domain_purchase_term_total: "총 {{price}}",
    domain_purchase_how_heading: "이용 방법",
    domain_purchase_spec_heading: "도메인 세부 정보",
    domain_purchase_spec_registrar_value: "NameSilo, ICANN 인증",
    domain_purchase_spec_transfer: "이전 잠금",
    domain_purchase_spec_transfer_value: "ICANN 규정에 따라 등록 후 60일",
    domain_purchase_spec_records: "추가할 수 있는 DNS 레코드",
    domain_purchase_spec_setup: "설정 시간",
    domain_purchase_spec_setup_value: "결제 후 약 1분",
    domain_purchase_after_heading: "결제 후 진행 과정",
    domain_purchase_how_search_title: "이름 검색",
    domain_purchase_how_search_desc:
      "Aster는 판매하는 모든 도메인 확장자를 확인하고 각각의 첫해 가격과 갱신 가격을 보여 줍니다.",
    domain_purchase_how_pay_title: "안전하게 결제",
    domain_purchase_how_pay_desc:
      "1~3년을 선택하고 Stripe 결제 페이지에서 결제합니다. 결제 전에 갱신 가격을 확인할 수 있습니다.",
    domain_purchase_how_live_title: "사용 시작",
    domain_purchase_how_live_desc:
      "Aster가 도메인을 등록하고 메일 DNS 레코드를 추가해 약 1분 만에 새 주소를 만들 수 있도록 준비합니다.",
    domain_purchase_faq_heading: "자주 묻는 질문",
    domain_purchase_faq_registrar_q: "도메인은 어디에 등록되나요?",
    domain_purchase_faq_registrar_a:
      "Aster가 ICANN 인증 등록 기관인 NameSilo를 통해 등록합니다. 나중에 다른 등록 기관으로 옮기려면 지원팀에 문의하세요. ICANN은 새 등록을 처음 60일 동안 잠급니다.",
    domain_purchase_faq_renew_q: "갱신은 어떻게 되나요?",
    domain_purchase_faq_renew_a:
      "자동 갱신을 켜면 Aster가 가격을 이메일로 알려 드린 뒤 도메인 만료 30일 전에 저장된 카드로 결제합니다. 자동 갱신을 끄고 직접 갱신할 수도 있습니다.",
    domain_purchase_faq_web_q: "도메인을 웹사이트에 사용할 수 있나요?",
    domain_purchase_faq_web_a:
      "네. DNS 관리에서 도메인을 웹사이트로 연결하거나 다른 레코드를 추가할 수 있습니다.",
    domain_purchase_faq_refund_q: "환불받을 수 있나요?",
    domain_purchase_faq_refund_a:
      "도메인이 생성되면 등록은 확정됩니다. Aster가 등록하기 전에 도메인을 사용할 수 없게 되면 결제 금액이 자동으로 환불됩니다.",
    domain_purchase_faq_own_q: "이미 도메인이 있으신가요?",
    domain_purchase_faq_own_a:
      "설정의 도메인에서 추가하세요. 현재 등록 기관에 추가할 DNS 레코드를 Aster가 보여 줍니다.",
    domain_purchase_taken: "사용 불가",
    domain_purchase_unchecked: "확인 불가",
    domain_purchase_unchecked_hint:
      "지금은 이 도메인을 확인할 수 없습니다. 나중에 다시 시도해 주세요.",
    domain_purchase_no_results: "사용 가능한 도메인이 없습니다",
    domain_purchase_renews_at: "갱신 요금 {{price}}/년",
    domain_purchase_years: "등록 기간",
    domain_purchase_search_hint:
      "이름이나 전체 도메인을 입력하세요(예: yourname.com).",
    domain_purchase_status_available: "등록 가능",
    domain_purchase_taken_note:
      "이미 등록된 도메인입니다. 아래의 다른 확장자를 시도해 보세요.",
    domain_purchase_not_offered: "제공하지 않음",
    domain_purchase_tld_not_offered:
      "Aster는 .{{tld}} 도메인을 판매하지 않습니다. 아래의 다른 확장자를 시도해 보세요.",
    domain_purchase_first_year: "첫해",
    domain_purchase_first_year_then: "첫해, 이후 연 {{price}}",
    domain_purchase_per_year_note: "연간",
    domain_purchase_col_domain: "도메인",
    domain_purchase_col_renewal: "갱신 가격",
    domain_purchase_select: "선택",
    domain_purchase_select_domain: "{{domain}} 선택",
    domain_purchase_other_endings: "더 많은 확장자",
    domain_purchase_no_results_hint:
      "다른 단어나 더 짧은 이름을 시도해 보세요.",
    domain_purchase_included_privacy_desc:
      "레지스트리가 허용하는 경우 이름과 연락처가 공개 WHOIS 기록에 표시되지 않습니다.",
    domain_purchase_included_dns_desc:
      "Aster가 메일용 DNS 레코드를 모두 추가합니다.",
    domain_purchase_included_addresses_title: "도메인 주소",
    domain_purchase_included_addresses_desc:
      "도메인에 주소를 만드세요. 주소는 요금제의 주소 한도에 포함됩니다.",
    domain_purchase_renewal_heading: "갱신",
    domain_purchase_included_renewal_desc:
      "자동으로 갱신하거나 만료 전에 직접 갱신하세요.",
    domain_purchase_renews_on:
      "{{date}}에 만료됩니다. 연 {{price}}에 자동으로 갱신됩니다.",
    domain_purchase_expires_on_many:
      "이 도메인들은 {{date}}에 만료됩니다. 계속 보유하려면 그 전에 총 연 {{price}}에 갱신하세요.",
    domain_purchase_expires_on:
      "{{date}}에 만료됩니다. 도메인을 유지하려면 그 전에 연 {{price}}에 갱신하세요.",
    domain_purchase_card_note:
      "결제는 안전한 Stripe 결제 페이지에서 진행됩니다.",
    domain_purchase_one_year: "1년",
    domain_purchase_n_years: "{{count}}년",
    domain_purchase_pay_with: "결제 수단",
    domain_purchase_pay_card: "카드",
    domain_purchase_buy: "{{price}}에 구매",
    domain_purchase_error: "구매를 완료하지 못했습니다. 다시 시도해 주세요.",
    domain_purchase_error_taken:
      "방금 다른 사용자가 이 도메인을 등록했습니다. 다른 도메인을 선택해 주세요.",
    domain_purchase_error_item_taken:
      "방금 다른 사용자가 {{domain}} 도메인을 등록했습니다. 주문에서 삭제한 후 다시 시도해 주세요.",
    domain_purchase_error_order_not_allowed:
      "현재 이 계정에서는 이 주문을 이용할 수 없습니다. 도메인 수를 줄이거나 더 짧은 기간을 선택하거나 지원팀에 문의해 주세요.",
    domain_purchase_error_limit:
      "현재 요금제의 도메인 한도에 도달했습니다. 더 추가하려면 업그레이드해 주세요.",
    domain_purchase_error_slow_down:
      "지금은 도메인 주문이 너무 많습니다. 진행 중인 주문을 완료하거나 잠시 기다려 주세요.",
    domain_purchase_setting_up_label: "잠시 기다려 주세요. 설정하고 있습니다",
    domain_purchase_agree_label:
      "{{aster}}, {{registrar}}, {{icann}}에 동의합니다.",
    domain_purchase_agree_details:
      "Aster는 ICANN 인증 등록 대행자인 NameSilo를 통해 {{domain}}을(를) 대신 등록합니다. 도메인이 생성되면 등록은 최종 확정됩니다.",
    domain_purchase_agree_required: "계속하려면 약관에 동의하세요.",
    domain_purchase_detail_renewal: "갱신",
    domain_purchase_detail_term: "등록 기간",
    domain_purchase_detail_term_value: "1~3년",
    domain_purchase_detail_email: "이메일",
    domain_purchase_detail_email_value: "Aster Mail에서 바로 사용 가능",
    domain_purchase_taken_short: "다른 사람이 등록함",
    domain_purchase_unchecked_short: "잠시 후 다시 시도하세요",
    domain_purchase_progress_title: "{{domain}} 설정 중",
    domain_purchase_step_payment: "결제 완료",
    domain_purchase_step_registering: "도메인을 확보하는 중",
    domain_purchase_step_dns: "DNS 레코드를 설정하는 중",
    domain_purchase_step_activating: "메일함을 준비하는 중",
    domain_purchase_step_done: "도메인 활성화됨",
    domain_purchase_done_note: "이제 이 도메인에서 주소를 만들 수 있습니다.",
    domain_purchase_slow_note:
      "평소보다 오래 걸리고 있습니다. 백그라운드에서 완료한 후 이메일로 알려드리겠습니다.",
    domain_purchase_refunded:
      "등록하기 전에 이 도메인을 사용할 수 없게 되었습니다. 결제가 환불되었습니다.",
    domain_purchase_try_instead: "대신 이런 이름은 어떠세요",
    domain_purchase_empty_subtitle:
      "단어, 이름 또는 전체 도메인을 입력하세요. 판매 중인 모든 확장자를 확인해 사용 가능한 것을 보여드립니다.",
    domain_purchase_empty_included:
      "모든 도메인에 자동 설정된 DNS와 무제한 주소가 포함되며, 레지스트리가 허용하는 경우 WHOIS 비공개도 포함됩니다.",
    domain_purchase_terms_inline:
      "도메인은 NameSilo를 통해 등록됩니다. 구매하면 {{aster}}, {{registrar}} 및 {{icann}}에 동의하게 됩니다. 도메인이 생성되면 등록은 취소할 수 없습니다.",
    domain_purchase_empty_title: "검색할 이름을 입력하세요",
    domain_purchase_search_failed:
      "검색을 완료하지 못했습니다. 다시 시도해 주세요.",
    domain_purchase_search_rate_limited:
      "검색 횟수가 너무 많습니다. 1분 후에 다시 시도해 주세요.",
    domain_purchase_retry: "다시 시도",
    domain_purchase_step_choose: "이름 선택",
    domain_purchase_step_checkout: "결제",
    domain_purchase_step_activate: "사용 시작",
    domain_purchase_steps_label: "구매 단계",
    domain_dns_checked: "레코드를 확인했습니다",
    domain_dns_records_load_failed: "이 도메인의 레코드를 불러올 수 없습니다.",
    domain_dns_record_found: "발견됨",
    domain_dns_record_missing: "아직 없음",
    domain_dns_check_records: "레코드 확인",
    domain_dns_filter_placeholder: "도메인 필터",
    domain_dns_preview_title: "Aster가 추가하는 레코드",
    domain_dns_preview_desc:
      "도메인을 구매하면 메일이 바로 작동하도록 Aster가 이 레코드를 만듭니다. 웹사이트나 다른 서비스용 레코드도 함께 추가할 수 있습니다.",
    domain_dns_preview_mx:
      "도메인으로 보낸 메일을 Aster 받은편지함으로 전달합니다.",
    domain_dns_preview_spf: "도메인에서 메일을 보낼 수 있는 서버를 지정합니다.",
    domain_dns_preview_dkim:
      "보내는 메일에 서명해 다른 제공업체가 확인할 수 있게 합니다.",
    domain_dns_preview_dmarc:
      "도메인을 사칭한 메일의 처리 방법을 다른 제공업체에 알립니다.",
    domain_settings_defaults_title: "모든 도메인에 포함",
    domain_settings_registrar: "등록 기관",
    domain_settings_registrar_desc:
      "ICANN 인증 등록 기관인 NameSilo입니다. 도메인을 이전하려면 지원팀에 문의하세요.",
    domain_settings_payments: "결제",
    domain_dns_connect_domain: "보유한 도메인 연결",
    domain_dns_empty_desc:
      "도메인을 구매하거나 보유한 도메인을 연결하면 여기에서 DNS 레코드를 관리할 수 있습니다.",
    domain_dns_empty_title: "아직 도메인이 없습니다",
    domain_dns_filter_empty: "필터와 일치하는 도메인이 없습니다.",
    domain_dns_connected_desc:
      "이 도메인은 다른 DNS 제공업체를 사용합니다. 그곳에 이 레코드를 추가한 다음 여기에서 확인하세요.",
    domain_dns_connected_title: "연결된 도메인",
    domain_dns_status_ready: "모든 레코드 발견",
    domain_dns_status_partial: "레코드 {{total}}개 중 {{found}}개 발견",
    domain_dns_show_records: "레코드 표시",
    domain_dns_hide_records: "레코드 숨기기",
    domain_dns_expires_soon:
      "{{date}}에 만료되며 자동으로 갱신되지 않습니다. 도메인을 유지하려면 갱신하세요.",
    domain_purchase_intro_title: "이메일 도메인 찾기",
    domain_purchase_intro_sub:
      "두 가지 질문에 답하면 사용 가능한 도메인을 확인할 수 있습니다.",
    domain_purchase_intro_name_q:
      "어떤 이름을 원하시나요? 비즈니스, 프로젝트 또는 본인 이름도 좋습니다.",
    domain_purchase_intro_name_ph:
      "harborcoffee 또는 alexcarter처럼 이름을 입력하세요",
    domain_purchase_intro_tld_q: "선호하는 확장자가 있나요?",
    domain_purchase_intro_cta: "사용 가능한 도메인 보기",
    domain_purchase_intro_skip: "건너뛰고 직접 검색",
    domain_purchase_intro_replay: "가이드 시작 다시 보기",
    domain_purchase_intro_examples: "또는 예시로 시작하기",
    domain_purchase_intro_tld_title: "이제 도메인 확장자를 선택하세요",
    domain_purchase_intro_tld_sub:
      "확장자에 따라 가격과 주소의 느낌이 달라집니다. 잘 모르겠다면 전체로 두고 조건에 맞는 모든 항목을 확인하세요.",
    domain_purchase_results_for: "{{name}} 검색 결과",
    domain_purchase_results_for_sub:
      "도메인을 선택하세요. 결제는 1분 정도 걸리며, 완료하는 즉시 새 주소로 메일을 받을 수 있습니다.",
    domain_purchase_change_name: "이름 변경",
    domain_purchase_purchased_desc:
      "Aster를 통해 구매한 도메인은 여기에 표시되며 자동으로 커스텀 도메인으로 작동합니다. 이름을 고르고 결제하면 바로 사용할 수 있습니다.",
    domain_purchase_filter_price: "최대 가격",
    domain_purchase_filter_price_any: "모든 가격",
    domain_purchase_more_suggestions: "아이디어 더 생성",
    domain_purchase_sort_by: "정렬 기준",
    domain_purchase_results_heading: "검색 결과",
    domain_purchase_total_results: "총 {{count}}개 결과",
    domain_purchase_total_results_one: "총 {{count}}개 결과",
    domain_purchase_save_percent: "{{percent}}% 할인",
    domain_purchase_cart: "장바구니",
    domain_purchase_add_to_cart_short: "장바구니에 추가",
    domain_purchase_cart_empty: "장바구니가 비어 있습니다",
    domain_purchase_cart_empty_hint:
      "이름을 검색하고 장바구니에 추가를 선택하세요.",
    domain_purchase_cart_first_year: "첫해 합계",
    domain_purchase_nav_pricing: "가격",
    domain_purchase_nav_connect: "도메인 연결",
    domain_purchase_nav_search: "도메인 검색",
    domain_purchase_pricing_filter: "확장자 필터",
    domain_purchase_pricing_empty: "검색과 일치하는 확장자가 없습니다.",
    domain_purchase_sample_prices:
      "{{name}}의 예시 가격입니다. 원하는 도메인을 검색해 가격을 확인하세요.",
    domain_transfer_in_support: "도메인 이전에 대해 고객 지원팀에 문의하기",
    domain_transfer_in_subject: "Aster로 도메인 이전",
    domain_purchase_prices_failed:
      "가격을 불러오지 못했습니다. 나중에 다시 시도하세요.",
    domain_purchase_withdrawal_notice:
      "Aster는 결제 즉시 등록을 시작합니다. 도메인이 등록된 후에는 주문을 철회하거나 환불받을 수 없습니다.",
    domain_purchase_auto_renew_consent:
      "도메인이 갱신될 때마다 매년 카드로 {{price}}를 청구하도록 Aster에 승인합니다. 자동 갱신은 내 도메인에서 언제든지 끌 수 있습니다.",
    domain_purchase_cart_aria: "장바구니, 도메인 {{count}}개",
    domain_purchase_cart_aria_one: "장바구니, 도메인 {{count}}개",
    domain_purchase_add_to_cart: "{{domain}}을(를) 장바구니에 추가",
    domain_purchase_remove_from_cart: "{{domain}}을(를) 장바구니에서 제거",
    domain_purchase_checkout: "결제하기",
    domain_purchase_one_domain: "도메인 1개",
    domain_purchase_n_domains: "도메인 {{count}}개",
    domain_purchase_cart_full:
      "장바구니에는 도메인을 최대 {{count}}개까지 담을 수 있습니다.",
    domain_purchase_search_button: "검색",
    domain_purchase_popular_endings: "인기 도메인 확장자",
    domain_purchase_pricing_heading: "도메인 가격",
    domain_purchase_col_ending: "확장자",
    domain_purchase_col_register: "등록",
    domain_purchase_placeholder_tld: "{{tld}} 도메인 검색",
    domain_purchase_order_summary: "주문 요약",
    domain_purchase_summary_whois: "WHOIS 개인정보 보호",
    domain_purchase_summary_dns: "자동 DNS 설정",
    domain_purchase_summary_included: "포함",
    domain_purchase_summary_not_available: "사용할 수 없음",
    domain_purchase_total_today: "오늘 결제 금액",
    domain_purchase_secure_checkout: "Stripe 보안 결제",
    domain_purchase_my_domains: "내 도메인",
    domain_purchase_nav_group: "도메인",
    domain_purchase_nav_dns: "DNS 관리",
    domain_purchase_dns_desc:
      "Aster에서 구입한 도메인의 DNS 레코드를 편집합니다.",
    domain_purchase_dns_empty_desc:
      "도메인을 구입하면 여기에서 DNS 레코드를 관리할 수 있습니다.",
    domain_purchase_settings_renewal_title: "갱신",
    domain_purchase_settings_renewal_desc:
      "만료되기 전에 자동으로 갱신할 도메인을 선택하세요.",
    domain_purchase_settings_addresses_title: "주소 및 보내기",
    domain_purchase_settings_addresses_desc:
      "설정에서 주소를 만들고, 캐치올을 설정하고, DNS 상태를 확인하세요.",
    domain_purchase_orders_error:
      "도메인을 불러오지 못했습니다. 다시 시도하세요.",
    domain_purchase_hero_title: "이메일에 사용할 도메인 찾기",
    domain_purchase_hero_title_accent: "도메인",
    domain_purchase_tld_kind_generic:
      "일반 도메인입니다. 누구나 등록할 수 있습니다.",
    domain_purchase_tld_kind_https:
      "일반 도메인입니다. 웹사이트는 HTTPS를 사용해야 하며 이메일은 평소처럼 작동합니다.",
    domain_purchase_tld_kind_country_open:
      "{{country}} 국가 코드이며 전 세계 누구나 등록할 수 있습니다.",
    domain_purchase_tld_kind_country_local:
      "{{country}} 국가 코드입니다. 레지스트리에서 현지 주소나 거점을 요구할 수 있습니다.",
    domain_purchase_tld_info_label: ".{{tld}} 정보",
    domain_purchase_hero_sub:
      "이름을 검색하면 Aster가 메일용 도메인을 설정합니다.",
    domain_purchase_buy_action: "구매",
    domain_purchase_buy_domain: "{{domain}} 구매",
    domain_purchase_included_heading: "도메인에 포함된 모든 기능",
    domain_purchase_renew: "갱신",
    domain_purchase_manage: "관리",
    domain_purchase_manage_description:
      "이 등록 정보를 확인하고 만료 전에 갱신하세요.",
    domain_purchase_manage_status: "상태",
    domain_purchase_manage_status_active: "활성",
    domain_purchase_manage_status_expiring: "곧 만료",
    domain_purchase_manage_registered: "등록일",
    domain_purchase_manage_expires: "만료일",
    domain_purchase_manage_term: "기간",
    domain_purchase_manage_paid: "결제 금액",
    domain_purchase_manage_auto_renew_note:
      "이 도메인은 자동으로 갱신되지 않습니다. 계속 사용하려면 만료일 전에 갱신하세요.",
    domain_purchase_auto_renew_label: "자동으로 갱신",
    domain_purchase_auto_renew_hint:
      "Aster는 1년에 한 번 카드로 결제하며, 결제 15일 전에 가격을 이메일로 알려 드립니다. 자동 갱신은 내 도메인에서 언제든지 끌 수 있습니다.",
    domain_purchase_manage_auto_renew_on_note:
      "Aster는 만료일 30일 전에 저장된 카드로 결제하며, 그보다 15일 전에 가격을 이메일로 알려 드립니다.",
    domain_purchase_manage_auto_renew_error:
      "자동 갱신을 변경하지 못했습니다. 다시 시도하세요.",
    domain_purchase_manage_dns: "DNS 관리",
    domain_purchase_manage_support_note:
      "결제 또는 환불에 관한 질문은 지원팀에 문의하세요.",
    domain_purchase_manage_support_subject: "{{domain}} 관련 문의",
    domain_manage_tab_registration: "등록",
    domain_manage_summary_renews: "{{date}}까지 활성. 자동으로 갱신됩니다.",
    domain_manage_summary_expires:
      "{{date}}까지 활성. 유지하려면 그 전에 갱신하세요.",
    domain_manage_summary_lapsed: "{{date}}에 만료되었습니다.",
    domain_manage_dns_note:
      "웹사이트, 인증 및 기타 서비스용 레코드를 추가하세요. 변경 사항은 보통 1시간 이내에 적용됩니다.",
    domain_manage_dns_unavailable:
      "Aster가 이 도메인의 DNS를 호스팅하지 않으므로 등록한 곳에서 레코드를 관리하세요.",
    domain_manage_open_mail_setup: "메일 설정 열기",
    domain_manage_renew_title: "지금 갱신",
    domain_manage_renew_hint:
      "갱신일을 기다리지 않고 다음 기간 요금을 지금 결제합니다.",
    domain_manage_details_title: "세부 정보",
    domain_manage_renewal_title: "갱신",
    domain_manage_help_title: "이전 및 지원",
    domain_manage_support_hint:
      "이 도메인의 결제, 이전 또는 DNS에 대해 팀에 이메일을 보내세요.",
    domain_manage_back_to_list: "내 도메인으로 돌아가기",
    domain_manage_missing_title: "도메인을 찾을 수 없음",
    domain_manage_missing_desc:
      "이 도메인이 계정에 없거나 불러올 수 없습니다. 목록으로 돌아가 다시 시도하세요.",
    domain_manage_dns_unavailable_title: "DNS는 여기에서 관리되지 않습니다",
    domain_transfer_button: "이전",
    domain_transfer_title: "도메인 이전",
    domain_transfer_hint:
      "이 도메인을 다른 등록 기관으로 옮깁니다. 지원팀이 이전 코드를 Aster 받은편지함으로 보냅니다.",
    domain_transfer_message:
      "{{domain}}을(를) 다른 등록기관으로 옮기려면 이전 코드가 필요합니다. 계속하면 Aster가 지원팀에 보낼 이메일을 엽니다. 지원팀은 요청이 이 계정에서 왔는지 확인한 후 코드를 Aster 받은편지함으로 보내 드립니다. 이전은 보통 새 등록기관에서 시작한 후 5~7일이 걸립니다.",
    domain_transfer_locked_message:
      "등록기관은 등록 후 {{count}}일 이내의 이전을 허용하지 않습니다. {{domain}} 이전은 {{date}}부터 요청할 수 있습니다.",
    domain_transfer_confirm: "지원팀에 문의",
    domain_transfer_email_subject: "{{domain}} 이전 요청",
    domain_transfer_email_body:
      "{{domain}}을(를) 다른 등록기관으로 이전하고 싶습니다. 이전 코드를 이 주소로 보내 주세요.\n\n주문 ID: {{order_id}}\n새 등록기관:",
    purchased_dns_title: "DNS 레코드",
    purchased_dns_lock_frozen:
      "이 도메인의 편집이 일시 중지되었습니다. 자세한 내용은 지원팀에 문의하세요.",
    purchased_dns_lock_payment:
      "이 도메인의 결제가 취소되어 편집이 꺼져 있습니다.",
    purchased_dns_lock_lapsed:
      "이 도메인이 만료되어 편집이 꺼져 있습니다. 변경하려면 갱신하세요.",
    purchased_dns_lock_suspended: "이 도메인이 정지되어 편집이 꺼져 있습니다.",
    purchased_dns_lock_editing_off: "이 레코드를 볼 수 있지만 지금은 편집할 수 없습니다.",
    purchased_dns_no_zone:
      "Aster는 이 도메인의 DNS 레코드를 관리하지 않습니다. 변경하려면 지원팀에 문의하세요.",
    purchased_dns_unlock_title: "본인 확인",
    purchased_dns_add: "레코드 추가",
    purchased_dns_add_title: "레코드 추가",
    purchased_dns_edit_title: "레코드 편집",
    purchased_dns_added: "레코드를 추가했습니다",
    purchased_dns_updated: "레코드를 업데이트했습니다",
    purchased_dns_deleted: "레코드를 삭제했습니다",
    purchased_dns_delete_title: "레코드를 삭제할까요?",
    purchased_dns_delete_message:
      "{{name}}의 {{type}} 레코드는 삭제 후 곧 확인되지 않습니다.",
    purchased_dns_edit_record: "{{name}}의 {{type}} 레코드 편집",
    purchased_dns_copy_record: "{{name}}의 {{type}} 레코드 값 복사",
    purchased_dns_mail_group_tip:
      "이메일이 계속 작동하도록 Aster가 이 레코드를 관리합니다. 편집하거나 삭제할 수 없습니다.",
    purchased_dns_empty: "아직 추가한 레코드가 없습니다.",
    purchased_dns_limit_reached:
      "이 도메인의 레코드가 최대 개수인 {{count}}개에 도달했습니다. 새로 추가하려면 하나를 삭제하세요.",
    purchased_dns_col_type: "유형",
    purchased_dns_col_name: "이름",
    purchased_dns_col_content: "내용",
    purchased_dns_col_ttl: "TTL",
    purchased_dns_col_actions: "작업",
    purchased_dns_host_hint:
      "도메인 자체에는 @를 사용하거나 www 같은 하위 도메인을 입력하세요.",
    purchased_dns_field_ipv4: "IPv4 주소",
    purchased_dns_field_ipv6: "IPv6 주소",
    purchased_dns_field_target: "대상",
    purchased_dns_field_content: "내용",
    purchased_dns_field_mail_server: "메일 서버",
    purchased_dns_field_caa_value: "값",
    purchased_dns_field_priority: "우선 순위",
    purchased_dns_field_weight: "가중치",
    purchased_dns_field_port: "포트",
    purchased_dns_field_flags: "플래그",
    purchased_dns_field_tag: "태그",
    purchased_dns_ttl_one_hour: "1시간",
    purchased_dns_ttl_hours: "{{count}}시간",
    purchased_dns_ttl_one_day: "1일",
    purchased_dns_ttl_days: "{{count}}일",
    purchased_dns_error_required: "이 필드를 입력하세요.",
    purchased_dns_error_host:
      "올바른 이름을 입력하세요. 문자, 숫자, 하이픈, 밑줄을 사용할 수 있으며 레이블당 최대 63자입니다.",
    purchased_dns_error_protected_host:
      "이 이름은 Aster Mail 레코드용으로 예약되어 있습니다.",
    purchased_dns_error_apex_mx:
      "도메인 자체의 메일 레코드는 Aster가 관리합니다. 대신 하위 도메인에 MX 레코드를 추가하세요.",
    purchased_dns_error_apex_cname:
      "CNAME 레코드는 도메인 자체에 사용할 수 없습니다. 대신 A 또는 AAAA 레코드를 사용하세요.",
    purchased_dns_error_apex_spf:
      "Aster가 이미 이 도메인의 SPF 레코드를 게시하고 있으며, 도메인에는 하나만 있을 수 있습니다.",
    purchased_dns_error_value: "값을 확인하고 다시 시도하세요.",
    purchased_dns_error_ip: "올바른 IP 주소를 입력하세요.",
    purchased_dns_error_ipv4:
      "203.0.113.10과 같은 올바른 IPv4 주소를 입력하세요.",
    purchased_dns_error_ipv6:
      "2001:db8::1과 같은 올바른 IPv6 주소를 입력하세요.",
    purchased_dns_error_private_ip:
      "공용 IP 주소를 입력하세요. 사설, 로컬, 예약된 주소는 인터넷에서 접근할 수 없습니다.",
    purchased_dns_error_target:
      "example.com과 같은 올바른 호스트 이름을 입력하세요.",
    purchased_dns_error_cname_self:
      "CNAME 레코드는 자기 자신의 이름을 가리킬 수 없습니다.",
    purchased_dns_error_cname_conflict:
      "CNAME 레코드가 있는 이름에는 다른 레코드를 둘 수 없습니다. 먼저 다른 레코드를 삭제하거나 다른 이름을 선택하세요.",
    purchased_dns_error_txt_length:
      "TXT 내용은 최대 2,048자까지 입력할 수 있습니다.",
    purchased_dns_error_txt_chars:
      "TXT 내용에는 따옴표나 백슬래시를 제외한 일반적인 인쇄 가능 문자만 사용할 수 있습니다.",
    purchased_dns_error_ttl: "목록에서 TTL을 선택하세요.",
    purchased_dns_error_priority: "0에서 65535 사이의 우선 순위를 입력하세요.",
    purchased_dns_error_weight: "0에서 65535 사이의 가중치를 입력하세요.",
    purchased_dns_error_port: "1에서 65535 사이의 포트를 입력하세요.",
    purchased_dns_error_srv_host:
      "SRV 이름은 _sip._tcp처럼 서비스와 프로토콜로 시작합니다.",
    purchased_dns_error_caa_flags: "플래그로 0 또는 128을 선택하세요.",
    purchased_dns_error_caa_tag:
      "태그로 issue, issuewild, iodef 중 하나를 선택하세요.",
    purchased_dns_error_caa_value:
      "따옴표, 백슬래시 없이 최대 255자로 값을 입력하세요.",
    purchased_dns_error_duplicate: "이 레코드는 이미 있습니다.",
    purchased_dns_error_too_many:
      "이 도메인의 레코드가 최대 개수에 도달했습니다. 새로 추가하려면 하나를 삭제하세요.",
    purchased_dns_error_protected_record:
      "Aster가 관리하는 레코드이므로 변경할 수 없습니다.",
    purchased_dns_error_type_change:
      "레코드 유형은 변경할 수 없습니다. 대신 삭제하고 새 레코드를 추가하세요.",
    purchased_dns_error_locked: "이 도메인의 편집이 꺼져 있습니다.",
    purchased_dns_error_busy: "등록기관이 사용 중입니다.",
    purchased_dns_error_not_found: "이 레코드는 더 이상 존재하지 않습니다.",
    purchased_dns_error_rate_limited: "변경 속도가 너무 빠릅니다.",
    purchased_dns_error_retry_in:
      "{{message}} {{count}}초 후에 다시 시도하세요.",
    purchased_dns_ttl_seconds: "{{count}}초",
    purchased_dns_filter_placeholder: "레코드 필터링",
    purchased_dns_filter_no_results: "필터와 일치하는 레코드가 없습니다.",
    purchased_dns_keep_editing: "계속 편집",
    purchased_dns_error_unlock_failed:
      "편집을 켤 수 없습니다. 다시 시도하세요.",
    purchased_dns_error_generic:
      "변경 사항을 저장하지 못했습니다. 다시 시도하세요.",
    purchased_dns_load_failed:
      "DNS 레코드를 불러오지 못했습니다. 다시 시도하세요.",
    purchased_dns_records_count: "레코드 {{count}}개",
    purchased_dns_records_filtered: "{{count}}개 중 {{shown}}개",
    purchased_dns_managed: "Aster Mail에서 관리",
    domain_purchase_exact_match: "정확히 일치",
    domain_purchase_included_with: "포함 항목:",
    domain_purchase_done_next: "기타 옵션",
    domain_purchase_done_eyebrow: "구매 완료",
    domain_purchase_done_renews: "{{date}}까지 등록됨",
    domain_purchase_done_address_hint:
      "you@{{domain}} 주소로 메일을 주고받으세요.",
    domain_purchase_done_dns_hint:
      "도메인을 웹사이트에 연결하거나 다른 레코드를 추가하세요.",
    domain_purchase_done_registration: "등록 정보 보기",
    domain_purchase_done_registration_hint:
      "갱신, 자동 갱신, 이전 옵션을 확인하세요.",
    purchased_dns_unlock_description:
      "DNS 레코드 변경 사항을 저장하려면 본인 확인을 해 주세요. 15분 동안은 다시 묻지 않습니다.",
    domain_purchase_filter_all: "전체",
    domain_purchase_filter_available: "사용 가능",
    domain_purchase_filter_taken: "사용 중",
    domain_purchase_sort_label: "정렬",
    domain_purchase_sort_relevance: "관련성",
    domain_purchase_sort_price_low: "가격: 낮은 순",
    domain_purchase_sort_price_high: "가격: 높은 순",
    domain_purchase_sort_az: "이름: A-Z 순",
    domain_purchase_sort_discount: "할인율 높은 순",
    domain_purchase_show_more: "더 많은 결과 보기",
    domain_purchase_results_count: "결과 {{count}}개",
    domain_purchase_discount_tooltip:
      "등록기관의 첫해 할인 가격입니다. 이후에는 연 {{price}}에 갱신됩니다.",
    domain_purchase_purchased_info:
      "Aster를 통해 구매한 도메인이 여기에 표시됩니다. 레지스트리가 허용하는 경우 WHOIS 개인정보 보호와 함께 등록해 드리고 메일 DNS를 모두 자동으로 설정하므로 바로 주소를 만들 수 있습니다. 각 도메인은 회원님이 승인할 때만 갱신됩니다. 나중에 도메인을 다른 등록기관으로 이전하고 싶다면 지원팀이 이전을 처리해 드립니다. ICANN 규정에 따라 신규 등록은 첫 60일 동안 이전이 잠깁니다.",
    domain_purchase_dont_have: "도메인이 없으신가요? 여기에서 구매하세요.",
    domain_purchase_sort_price: "낮은 가격순",
    domain_purchase_leave_title: "Aster Mail을 떠나시겠어요?",
    domain_purchase_leave_message: "이 링크는 새 탭에서 {{host}}을(를) 엽니다.",
    domain_purchase_purchased_label: "구매한 도메인",
    domain_purchase_purchased_empty: "구매한 도메인이 아직 없습니다",
    domain_purchase_renewal_empty_desc:
      "After you buy a domain, you can turn on automatic renewal here so it never lapses.",
    domain_purchase_purchased_expires: "{{date}} 만료",
    domain_purchase_purchased_in_progress: "설정 중...",
    domain_purchase_purchased_awaiting: "결제 대기 중",
    domain_purchase_awaiting_note:
      "아직 결제가 확인되지 않았습니다. 결제를 완료해 주문을 마치거나, 이 창을 닫고 나중에 구매한 도메인에서 결제할 수 있습니다.",
    domain_purchase_done_warmup:
      "도메인의 DNS가 인터넷에 전파되는 데 최대 1시간이 걸릴 수 있으며, 대형 메일 제공업체는 새 도메인을 처음에는 신중하게 다룹니다. 도메인 이력이 쌓일수록 전달률이 좋아집니다.",
    domain_purchase_create_first_address: "첫 주소 만들기",
    domain_purchase_progress_note:
      "{{domain}}을(를) 준비하고 있습니다. 보통 1분 정도 걸립니다.",
    domain_purchase_complete_cta: "구매 완료하기",
    domain_purchase_open_checkout: "결제 페이지 다시 열기",
    domain_purchase_cancel_payment_title: "이 결제를 취소할까요?",
    domain_purchase_cancel_payment_message:
      "맞춤 도메인에 대한 이 결제를 정말 취소하시겠어요?",
    domain_purchase_cancel_payment_confirm: "결제 취소",
    domain_purchase_cancel_payment_keep: "결제 유지",
    domain_purchase_purchased_lapsed: "만료됨 - 다시 구매",
    domain_purchase_error_paused:
      "도메인 구매가 몇 분 동안 일시 중지되었습니다. 잠시 후 다시 시도해 주세요.",
    domain_purchase_error_not_allowed:
      "이 도메인은 현재 회원님 계정에서 구매할 수 없습니다. 다른 이름을 사용하거나 지원팀에 문의해 주세요.",
    domain_purchase_order_expired:
      "이 주문은 결제 전에 만료되었습니다. 새로 구매를 시작해 주세요.",
    domain_purchase_order_lapsed:
      "이 도메인은 만료일이 지나 더 이상 활성 상태가 아닙니다. 다시 구매하면 되찾을 수 있습니다.",
    domain_purchase_terms_notice:
      "Aster는 등록기관 파트너를 통해 회원님 대신 도메인을 등록하며, 갱신 요금은 결제 전에 항상 표시됩니다. 도메인을 만료되도록 두신 경우, 되찾으려면 등록기관의 복구 수수료가 부과될 수 있습니다.",
    domain_purchase_terms_aster: "Aster 서비스 약관",
    domain_purchase_terms_registrar: "NameSilo 이용약관",
    domain_purchase_terms_icann: "ICANN 등록자의 권리와 책임",
    domain_purchase_detail_privacy_title: "기본적으로 비공개",
    domain_purchase_detail_public_whois_title: "WHOIS 정보 공개",
    domain_purchase_whois_public_notice:
      ".{{tld}} 레지스트리는 WHOIS 비공개를 허용하지 않습니다. Aster는 회사 연락처 정보로 도메인을 등록하므로 개인정보는 공개되지 않습니다.",
    domain_purchase_detail_setup_title: "설정 불필요",
    domain_purchase_detail_instant_title: "몇 초 만에 준비 완료",
    domain_purchase_detail_ownership_title: "온전히 내 것",
    domain_promo_cta: "도메인 연결",
    allowlist_popup_description:
      "이 발신자 또는 도메인의 이메일은 스팸으로 표시되지 않으며 항상 받은 편지함에 도착합니다.",
    allow_sender: "발신자 허용",
    sender_added_to_allowlist: "발신자가 허용 목록에 추가되었습니다",
    vacation_reply_edit: "부재중 자동 응답 편집",
    vacation_reply_setup: "부재중 자동 응답 설정",
    block_sender_popup_description:
      "이 발신자의 이메일은 자동으로 받은 편지함에서 필터링됩니다.",
    show_badges_in_signature: "이메일에 배지 표시",
    show_badges_in_signature_description:
      "발신 이메일의 서명 영역에 배지를 표시합니다.",
    import_how_it_works: "작동 방식",
    regroup_conversations_title: "대화",
    regroup_conversations_label: "가져온 대화 다시 묶기",
    regroup_conversations_description:
      "가져온 메일의 답장이 별도의 메시지로 표시되면 Aster가 메일을 다시 확인하고 각 답장을 해당 대화로 묶습니다.",
    regroup_conversations_button: "다시 묶기",
    regroup_conversations_done: "대화가 최신 상태입니다.",
    regroup_conversations_failed:
      "대화를 다시 묶지 못했습니다. 잠시 후 다시 시도하세요.",
    import_oauth_title: "계정 연결",
    import_oauth_description:
      "계정을 연결하면 보관처리된 메일, 보낸 메일, 라벨을 포함한 모든 메일을 가져옵니다. Gmail은 앱 비밀번호로, Outlook은 계정 로그인으로 연결합니다. 메일함이 크면 완료까지 며칠이 걸릴 수 있습니다.",
    import_labels_title: "라벨이 여러 개인 메시지",
    import_labels_description:
      "다른 계정에서 라벨을 사용하는 경우 메시지 하나에 라벨이 여러 개 있을 수 있습니다. Aster는 각 메시지를 폴더 하나에 넣고 원래 라벨마다 Aster 라벨을 추가하므로 어느 라벨에서든 메시지를 찾을 수 있습니다.",
    import_manual_title: "수동 가져오기",
    import_manual_step_1:
      "현재 이메일 제공업체에서 MBOX, EML 또는 PST 파일로 이메일을 내보내세요",
    import_manual_step_2:
      "Gmail의 경우 Google Takeout을 사용하세요. Outlook의 경우 PST 또는 MBOX로 내보내세요",
    import_manual_step_3:
      '위에서 제공업체를 선택하고 "수동"을 클릭하여 파일을 업로드하세요',
    import_manual_step_4: "이메일은 저장되기 전에 기기에서 암호화됩니다",
    import_oauth_button: "OAuth",
    import_manual_button: "수동",
    import_oauth_coming_soon: "곧 제공됩니다",
    connected_accounts_title: "연결된 계정",
    connected_accounts_fallback_name: "연결된 계정",
    connected_accounts_none: "연결된 계정 없음",
    connected_accounts_last_sync: "마지막 동기화: {{ time }}",
    connected_accounts_never_synced: "동기화된 적 없음",
    connected_accounts_emails: "{{ count }}개 이메일",
    connected_accounts_syncing: "동기화 중...",
    connected_accounts_sync_now: "지금 동기화",
    connected_accounts_disconnect: "연결 끊기",
    connected_accounts_error:
      "이 연결된 계정의 동기화에 문제가 있습니다. Aster Mail이 자동으로 다시 시도합니다.",
    connected_accounts_app_password_needed:
      "로그인하지 못했습니다. 이 계정에는 일반 비밀번호가 아니라 앱 비밀번호가 필요합니다.",
    connected_accounts_password_reauth_needed:
      "로그인하지 못했습니다. 계정을 편집해 비밀번호를 업데이트하세요.",
    connected_accounts_reauth_needed:
      "동기화를 계속하려면 다시 연결을 클릭하고 다시 로그인하세요.",
    connected_accounts_reconnect: "다시 연결",
    connected_accounts_enabled: "활성화됨",
    connected_accounts_disabled: "비활성화됨",
    oauth_import_success: "{{ provider }} 계정이 연결되었습니다",
    oauth_import_error:
      "계정을 연결하지 못했습니다: {{reason}}. 다시 시도하거나 다른 제공업체를 선택하세요.",
    oauth_import_loading: "{{ provider }}에 연결 중...",
    feature_locked:
      "이 기능은 {{plan}} 요금제에 포함됩니다. 사용하려면 업그레이드하세요.",
    available_on_plan: "{{plan}} 이상에서 사용 가능",
    vacation_reply_locked:
      "부재중 자동 응답으로 자리를 비울 때 자동 답장을 보낼 수 있습니다",
    catch_all_locked: "캐치올은 도메인의 모든 주소로 보낸 이메일을 수신합니다",
    auto_forward_locked: "수신 이메일을 다른 주소로 자동 전달합니다",
    subscription_manager_locked:
      "뉴스레터 구독을 관리하고 일괄 구독 취소합니다",
    quiet_hours_locked: "선택한 시간 동안 알림을 무음으로 설정합니다.",
    carddav_locked: "CardDAV 호환 서비스에서 연락처를 가져옵니다",
    contact_merge_locked: "중복 연락처를 병합합니다",
    encrypted_export_locked: "종단간 암호화로 데이터를 내보냅니다",
    folder_lock_locked: "추가 비밀번호로 민감한 폴더를 보호합니다",
    key_rotation_locked: "자동 암호화 키 교체의 사용자 정의 주기를 설정합니다",
    receipt_tracking_locked:
      "영수증 이메일에서 자동으로 구매 세부 정보를 추출합니다",
    mail_section: "메일",
    about: "정보",
    scan_qr_code_description: "원하는 인증 앱으로 QR 코드를 스캔하세요",
    cant_scan_enter_manually:
      "스캔할 수 없나요? 이 코드를 수동으로 입력하세요:",
    save_backup_codes_description:
      "이 백업 코드를 안전한 곳에 저장하세요. 인증 기기를 분실한 경우 계정에 접근하는 데 사용할 수 있습니다.",
    two_factor_other_devices_signed_out:
      "Aster가 다른 기기에서 로그아웃했습니다. 다시 사용하려면 로그인한 다음 인증 앱의 코드를 입력하십시오.",
    copy_all_codes: "모든 코드 복사",
    backup_codes: "백업 코드",
    regenerate_backup_codes: "백업 코드 재생성",
    regenerate_backup_codes_description:
      "남은 코드를 10개의 새 일회용 백업 코드로 교체합니다.",
    backup_codes_regenerated: "새 백업 코드가 생성되었습니다",
    authenticator_or_backup_code: "인증 코드 또는 백업 코드",
    disable_2fa_code_hint:
      "인증 앱의 6자리 코드를 입력하세요. 인증 앱을 더 이상 사용할 수 없다면 백업 코드 중 하나를 입력할 수 있습니다.",
    rotate_encryption_keys: "암호화 키 교체",
    key_rotation_required: "키 교체 필요",
    forward_secrecy_protection: "순방향 비밀성 보호",
    keys_rotated_successfully: "키가 교체되었습니다",
    encryption_keys_updated: "암호화 키가 업데이트되었습니다",
    current_key_age: "현재 키 사용 기간",
    rotate_keys_description_manual:
      "암호화 키를 교체하려면 비밀번호를 입력하세요.",
    rotate_keys_description_required:
      "암호화 키 교체 시기가 되었습니다. 새 키를 생성하려면 비밀번호를 입력하세요.",
    rotating: "교체 중...",
    rotate_keys: "키 교체",
    key_rotation_prune_warning:
      "지금 교체하면 가장 오래된 키 {{count}}개가 삭제됩니다. 이후에는 이 키로만 암호화된 메일을 열 수 없으며, 이 작업은 되돌릴 수 없습니다.",
    key_rotation_history_kept:
      "계정에 이전 키가 보관되므로 기존 메일은 계속 읽을 수 있습니다.",
    bulk_unsubscribe: "일괄 구독 해제",
    senders_unsubscribed: "발신자 {{ count }}명 구독 해제됨",
    opened_in_browser: "{{ count }}개 보관됨 - 수동 확인이 필요할 수 있습니다",
    could_not_unsubscribe: "{{ count }}개는 구독 해제할 수 없었습니다",
    some_messages_not_archived: "일부 메시지가 보관되지 않았습니다",
    unsubscribing: "구독 해제 중...",
    scanning: "스캔 중...",
    all_clear: "모두 완료",
    no_subscriptions_found: "구독을 찾을 수 없습니다",
    security_keys: "보안 키",
    security_keys_description: "하드웨어 보안 키 또는 패스키로 로그인",
    add_security_key: "보안 키 추가",
    no_security_keys: "등록된 보안 키 없음",
    security_keys_desktop_note:
      "보안 키는 app.astermail.org의 Aster 웹 앱에서 추가할 수 있습니다. 여기에서는 기존 키를 보고 삭제할 수 있습니다.",
    passkeys_desktop_note:
      "패스키는 app.astermail.org의 Aster 웹 앱에서 추가할 수 있습니다. 여기에서는 기존 패스키를 보고 삭제할 수 있습니다.",
    passkeys_open_in_browser: "브라우저에서 열기",
    app_lock_pin: "PIN 앱 잠금",
    app_lock_pin_description:
      "이 브라우저에서 Aster Mail을 표시하기 전에 PIN을 요청합니다. 이 기기를 사용하는 다른 사람에게서 메일을 숨기지만, 여기에 저장된 데이터를 암호화하지는 않습니다.",
    app_lock_choose_digits: "PIN 자릿수 선택",
    app_lock_digits_4: "4자리",
    app_lock_digits_6: "6자리",
    app_lock_digits_8: "8자리",
    app_lock_set_pin: "PIN 설정",
    app_lock_confirm_pin: "PIN 확인",
    app_lock_pin_mismatch: "PIN이 일치하지 않습니다. 다시 시도하세요.",
    app_lock_enabled_toast: "앱 잠금 활성화됨",
    app_lock_disabled_toast: "앱 잠금 비활성화됨",
    app_lock_change_pin: "PIN 변경",
    app_lock_enter_to_disable: "잠금을 비활성화하려면 PIN을 입력하세요",
    app_lock_enter_to_change: "계속하려면 현재 PIN을 입력하세요",
    app_lock_wrong_pin: "PIN이 올바르지 않습니다",
    app_lock_locked_out_for:
      "시도 횟수를 초과했습니다. {{s}}초 후에 다시 시도하세요.",
    vanguard_title: "Aster Vanguard",
    vanguard_description:
      "기자, 활동가 및 고위험 계정을 위한 고급 보호 기능입니다.",
    vanguard_info:
      "Aster Vanguard는 기자, 활동가, 변호사 등 위험이 큰 모든 사람을 위한 추가 보호 기능입니다. PIN 앱 잠금과 차단 모드가 포함됩니다.",
    vanguard_active: "Vanguard 활성",
    vanguard_learn_more: "자세히 알아보기",
    vanguard_enable: "Vanguard 활성화",
    vanguard_disable: "Vanguard 비활성화",
    vanguard_requires_nova: "Nova 플랜 이상 필요",
    vanguard_upgrade_cta: "Nova로 업그레이드",
    vanguard_what_you_get: "제공되는 기능:",
    vanguard_feature_app_lock: "PIN 앱 잠금",
    vanguard_feature_app_lock_desc: "자리를 비울 때 PIN으로 앱 잠금",
    vanguard_feature_enhanced_monitoring: "강화된 보안 모니터링",
    vanguard_feature_enhanced_monitoring_desc: "계정에 대한 추가 보호 기능",
    vanguard_confirm_disable_title: "Aster Vanguard를 비활성화할까요?",
    vanguard_confirm_disable_desc:
      "PIN 앱 잠금이 제거되고 다른 Vanguard 보호 기능도 꺼집니다. Vanguard는 언제든지 다시 켤 수 있습니다.",
    vanguard_enabled_toast: "Aster Vanguard가 활성화되었습니다",
    vanguard_disabled_toast: "Aster Vanguard가 비활성화되었습니다",
    lockdown_title: "차단 모드",
    lockdown_description:
      "외부 콘텐츠를 차단하고, 알림 미리보기를 숨기고, 실시간 동기화를 일시 중지하며, 링크가 열리지 않게 합니다. 링크 복사는 계속할 수 있습니다.",
    lockdown_active: "차단 모드 사용 중",
    lockdown_enable: "차단 모드 켜기",
    lockdown_disable: "차단 모드 끄기",
    lockdown_enabled_toast: "차단 모드를 켰습니다",
    lockdown_disabled_toast: "차단 모드를 껐습니다",
    lockdown_confirm_disable_title: "차단 모드를 끌까요?",
    lockdown_confirm_disable_desc:
      "외부 콘텐츠, 링크, 알림 미리보기가 다시 작동합니다. 차단 모드는 언제든지 다시 켤 수 있습니다.",
    lockdown_notification_generic: "새 메시지",
    lockdown_content_blocked_note: "차단 모드 사용 중",
    lockdown_link_warning_title: "외부 링크를 여는 중",
    lockdown_link_warning_body: "다음에게 IP 주소가 노출됩니다:",
    lockdown_info:
      "차단 모드는 읽고 있는 메일이 다른 서버에 연결하지 못하게 합니다. 외부 이미지, 글꼴, 스타일이 로드되지 않고, 알림에 메시지 내용이 표시되지 않으며, 실시간 동기화가 일시 중지됩니다. 링크는 열리지 않지만 복사할 수 있습니다.",
    lockdown_badge: "차단",
    lockdown_must_disable_first: "Vanguard를 끄려면 먼저 차단 모드를 끄세요.",
    security_key_registered: "보안 키가 등록되었습니다",
    security_key_removed: "보안 키가 제거되었습니다",
    name_your_key: "보안 키 이름 입력",
    key_name_placeholder: "예: YubiKey 5, MacBook Touch ID",
    registered: "등록됨",
    last_used: "마지막 사용",
    never_used: "사용된 적 없음",
    remove_key: "키 제거",
    confirm_remove_key: "이 보안 키를 제거할까요?",
    storage_format_ipfs_hint:
      "비공개 IPFS는 암호화된 파일을 콘텐츠 해시 기준으로 Aster 자체 서버에 저장합니다. 공개 IPFS 네트워크에 연결되어 있지 않으며, 파일은 사용자의 키로만 복호화할 수 있습니다.",
    trusted_2fa_title: "신뢰할 수 있는 2FA 기기",
    trusted_2fa_description:
      "신뢰할 수 있는 것으로 표시한 기기는 30일간 2FA 입력을 건너뜁니다. 비밀번호를 변경하면 모든 신뢰 기기가 즉시 무효화됩니다.",
    trusted_2fa_empty: "신뢰할 수 있는 기기가 없습니다.",
    trusted_2fa_revoke: "취소",
    trusted_2fa_revoke_all: "모든 신뢰 기기 취소",
    trusted_2fa_revoke_confirm:
      "이 기기는 다음 로그인 시 인증 코드를 요구합니다.",
    trusted_2fa_revoke_all_confirm:
      "모든 신뢰할 수 있는 기기는 다음 로그인 시 인증 코드를 요구합니다.",
    trusted_2fa_revoked_toast: "신뢰 기기가 취소되었습니다",
    trusted_2fa_revoked_all_toast: "모든 신뢰 기기가 취소되었습니다",
    trusted_2fa_last_used: "{{when}}에 마지막 사용",
    trusted_2fa_expires: "{{when}}에 만료",
    reading_and_conversations: "읽기 및 대화",
    composing_and_replies: "작성 및 답장",
    conversation_order: "대화 순서",
    conversation_order_description: "대화 스레드에서 메시지 순서",
    oldest_first: "오래된 것 먼저",
    newest_first: "최신 것 먼저",
    images_section_title: "이미지",
    block_remote_images_label: "원격 이미지 차단",
    block_remote_images_description:
      "외부 서버에 호스팅된 이미지를 이메일에서 불러오지 않습니다",
    remote_image_loading: "원격 이미지 로드",
    remote_image_loading_description:
      "이메일에서 원격 이미지를 불러오는 시기 설정",
    remote_images_always: "항상 로드",
    remote_images_ask: "로드 전 확인",
    remote_images_never: "절대 로드 안 함",
    image_cache_label: "불러온 이미지를 이 기기에 보관",
    image_cache_description:
      "불러온 이미지를 이 기기에 암호화하여 저장하므로 메시지를 다시 열어도 발신자에게 아무것도 전송되지 않습니다.",
    image_prefetch_label: "메일이 도착하면 이미지 불러오기",
    image_prefetch_description:
      "새 메일이 이 기기에 도착하는 즉시 Aster를 통해 이미지를 가져오므로 발신자는 메일을 언제 열었는지 알 수 없습니다.",
    image_prefetch_unavailable:
      "원격 이미지를 자동으로 불러오고 이미지 저장이 켜져 있을 때 사용할 수 있습니다.",
    image_cache_clear_label: "저장된 이미지",
    image_cache_clear_description: "이 기기에 저장된 모든 이미지를 삭제합니다.",
    image_cache_clear_button: "지우기",
    image_cache_cleared: "저장된 이미지를 지웠습니다",
    tracking_protection_title: "추적 방지",
    tracking_protection_enabled: "추적 방지 활성화",
    tracking_protection_enabled_description:
      "개인정보 보호를 위해 이메일에 포함된 추적 요소를 차단합니다",
    block_spy_pixels: "스파이 픽셀 차단",
    block_spy_pixels_description:
      "이메일을 열면 발신자에게 알리는 보이지 않는 추적 픽셀을 차단합니다",
    block_tracking_links: "추적 링크 정리",
    block_tracking_links_description:
      "이메일 링크에서 추적 매개변수를 제거합니다",
    block_remote_fonts_label: "원격 글꼴 차단",
    block_remote_fonts_description:
      "외부 서버에서 글꼴을 불러오는 이메일을 차단합니다",
    block_remote_css_label: "원격 CSS 차단",
    trusted_image_domains_label: "신뢰하는 이미지 도메인",
    trusted_image_domains_description: "이 도메인에서 온 인증된 이메일에서는 이미지를 자동으로 불러옵니다.",
    trusted_image_domains_empty: "신뢰하는 도메인이 없습니다. 추가하려면 이미지가 숨겨진 이메일을 여세요.",
    trusted_image_domains_full:
      "도메인은 최대 {{max}}개까지 신뢰할 수 있습니다. 다른 도메인을 추가하려면 설정에서 하나를 삭제하세요.",
    trusted_image_domains_remove: "{{domain}} 삭제",
    block_remote_css_description:
      "외부 서버에서 스타일시트를 불러오는 이메일을 차단합니다",
    strip_exif_on_compose_label: "이미지 메타데이터 제거",
    strip_exif_on_compose_description:
      "위치 및 기기 정보 보호를 위해 이미지 전송 전 EXIF 등 메타데이터를 제거합니다",
    error_reports_title: "오류 보고서",
    send_error_reports_label: "오류 보고서 보내기",
    send_error_reports_description:
      "문제가 발생하면 Aster Mail이 오류 코드, 기능 이름, 사용 중이던 앱 영역, 앱 버전, 플랫폼이 담긴 짧은 보고서를 보냅니다. 보고서에는 메시지, 연락처, 이메일 주소, 비밀번호가 절대 포함되지 않습니다.",
    account_protection_title: "계정 보호",
    account_protection_weak: "약함",
    account_protection_fair: "보통",
    account_protection_partial: "부분",
    account_protection_strong: "강함",
    account_protection_hint_weak:
      "계정이 위험합니다. 지금 보호 옵션을 활성화하세요.",
    account_protection_hint_fair: "계정에 더 많은 보호가 필요합니다.",
    account_protection_hint_partial:
      "더 강한 보호를 위해 더 많은 옵션을 활성화하세요.",
    account_protection_hint_strong: "계정이 잘 보호되어 있습니다.",
    account_security_percent_title: "계정 보안 수준: {{percent}}%",
    account_security_review_subtitle:
      "계정 보안 설정을 정기적으로 검토하고 비밀번호를 업데이트하세요.",
    account_security_dismiss: "닫기",
    account_security_review_cta: "보안 검토",
    account_security_dont_show_again: "다시 보지 않기",
    account_security_hide_title: "보안 점수를 숨길까요?",
    account_security_hide_message: "보안 점수가 더 이상 보안 설정에 표시되지 않습니다.",
    protection_breakdown_title: "보호 세부 정보",
    security_center_recommended: "권장 작업",
    security_center_protected: "보호됨",
    security_center_all_clear: "모든 보호 기능이 켜져 있습니다.",
    security_center_met_of_total: "보호 기능 {{total}}개 중 {{met}}개 켜짐",
    security_center_account: "내 계정",
    security_center_protection_score: "보호 점수",
    security_center_encryption_title: "종단 간 암호화",
    security_center_encryption_detail:
      "메일, 연락처, 파일은 Aster에 도달하기 전에 기기에서 암호화됩니다.",
    security_center_identity_key: "신원 키",
    criterion_two_factor: "이중 인증",
    criterion_recovery_email: "인증된 복구 이메일",
    criterion_auto_lock: "자동 잠금",
    criterion_login_alerts: "로그인 알림",
    criterion_forward_secrecy: "순방향 비밀성",
    action_recommended: "조치 권장",
    two_step_verification_enabled_description:
      "계정에 비밀번호 외에 인증 코드가 필요합니다.",
    two_step_verification_security_key_description:
      "보안 키 또는 패스키로 켜져 있습니다. 로그인할 때마다 비밀번호와 함께 키로 확인합니다.",
    two_step_verification_both_description:
      "인증 앱과 보안 키로 켜져 있습니다. 로그인할 때마다 비밀번호와 함께 코드 또는 키로 확인합니다.",
    two_step_verification_recommendation:
      "비밀번호가 유출되더라도 계정을 안전하게 유지하려면 2단계 인증을 켜세요.",
    no_passkeys_recommendation:
      "기기의 생체 인증 또는 PIN을 사용해 더 빠르고 안전하게 로그인하려면 패스키를 추가하세요.",
    password_weak_recommendation:
      "비밀번호가 취약할 수 있습니다. 더 길고 고유한 비밀번호로 변경하는 것을 고려하세요.",
    login_alerts_off_recommendation:
      "새 기기가 계정에 로그인할 때 알림을 받으려면 로그인 알림을 켜세요.",
    or_pay_with_card: "또는 카드로 결제",
    cardholder_name_placeholder: "성명",
    billing_postal_placeholder: "12345",
    card_declined_title: "지난 카드 결제가 완료되지 않았습니다",
    card_declined_insufficient_funds:
      "계좌 잔액이 부족해 은행이 결제를 거절했습니다. 다른 카드를 사용하거나 아래에서 암호화폐로 결제하세요.",
    card_declined_expired_card:
      "카드 유효기간이 지났습니다. 유효기간이 남은 카드를 사용하거나 아래에서 암호화폐로 결제하세요.",
    card_declined_card_details:
      "카드 정보 중 하나가 일치하지 않습니다. 번호, 유효기간, 보안 코드를 확인하거나 아래에서 암호화폐로 결제하세요.",
    card_declined_card_not_supported:
      "은행이 이 결제를 지원하지 않습니다. 선불 카드는 대부분 구독에 사용할 수 없습니다. 체크카드나 신용카드를 사용하거나 아래에서 암호화폐로 결제하세요.",
    card_declined_contact_bank:
      "은행이 이유를 알려주지 않고 결제를 거절했습니다. 은행에 문의하거나 아래에서 암호화폐로 결제하세요.",
    card_declined_authentication_required:
      "은행에서 결제 승인을 요청했지만 승인되지 않았습니다. 다시 시도하고 은행에서 요청하면 승인하거나, 아래에서 암호화폐로 결제하세요.",
    card_declined_try_again:
      "은행이 당시 결제를 처리하지 못했습니다. 몇 분 후 다시 시도하거나, 아래에서 암호화폐로 결제하세요.",
    card_declined_limit_exceeded:
      "결제 금액이 카드 사용 한도를 초과했습니다. 은행에 한도 상향을 요청하거나, 다른 카드를 사용하거나, 아래에서 암호화폐로 결제하세요.",
    checkout_decline_insufficient_funds:
      "계좌 잔액이 부족하여 은행에서 결제를 거절했습니다. 청구된 금액은 없습니다. 다른 카드나 결제 수단을 사용해 보세요.",
    checkout_decline_expired_card:
      "이 카드는 유효 기간이 지났습니다. 청구된 금액은 없습니다. 유효한 카드를 입력하거나 다른 결제 수단을 선택하세요.",
    checkout_decline_card_details:
      "일부 카드 정보가 은행에 등록된 정보와 일치하지 않습니다. 카드 번호, 유효 기간, 보안 코드, 우편번호를 확인한 후 다시 시도하세요.",
    checkout_decline_card_not_supported:
      "은행에서 이 카드의 구독 결제를 허용하지 않으며, 많은 선불카드가 지원되지 않습니다. 청구된 금액은 없습니다. 체크카드나 신용카드 또는 다른 결제 수단을 사용해 보세요.",
    checkout_decline_contact_bank:
      "은행에서 결제를 거절했습니다. 청구된 금액은 없습니다. 다른 카드나 결제 수단을 사용하거나, 은행에 결제 승인을 요청한 후 다시 시도하세요.",
    checkout_decline_try_again:
      "은행에서 지금 결제를 처리할 수 없습니다. 청구된 금액은 없습니다. 잠시 후 다시 시도하세요.",
    checkout_decline_limit_exceeded:
      "이 결제는 카드 사용 한도를 초과합니다. 청구된 금액은 없습니다. 은행에 한도 상향을 요청하거나 다른 카드 또는 결제 수단을 사용해 보세요.",
    checkout_decline_switch_card: "카드로 결제하기",
    checkout_decline_switch_wallet: "Apple Pay 또는 Google Pay로 결제하기",
    checkout_decline_switch_cashapp: "Cash App으로 결제하기",
    checkout_decline_switch_crypto: "암호화폐로 결제하기",
    checkout_too_many_attempts:
      "은행에서 여러 번 결제를 거절하여 이 결제 창에서는 결제가 일시 중지되었습니다. 청구된 금액은 없습니다. 결제 창을 닫고 나중에 다시 시도하거나 암호화폐로 결제하세요.",
    crypto_pay_button: "암호화폐로 결제",
    crypto_summary_plan: "요금제",
    crypto_summary_addon: "부가 기능",
    crypto_summary_length: "기간",
    crypto_modal_title: "암호화폐로 결제",
    crypto_term_1mo: "1개월",
    crypto_term_3mo: "3개월",
    crypto_term_6mo: "6개월",
    crypto_term_12mo: "1년",
    crypto_term_24mo: "2년",
    crypto_modal_price: "{{amount}}",
    crypto_modal_confirm: "결제로 진행",
    crypto_price_unavailable:
      "이 요금제는 암호화폐 가격을 사용할 수 없습니다. 고객 지원에 문의하세요.",
    crypto_charged_in_usd: "USD로 청구됩니다.",
    crypto_native_continue: "계속",
    crypto_native_choose_method: "결제 방법 선택",
    crypto_native_loading_coins: "결제 옵션을 불러오는 중...",
    crypto_native_on_chain: "{{chain}} 네트워크",
    crypto_native_recommended: "추천",
    crypto_native_resume_selected: "선택됨",
    crypto_native_status_underpaid: "부분 결제됨",
    crypto_native_what_happens: "결제 진행 상황",
    crypto_native_stripe_option: "스테이블코인으로 결제",
    crypto_native_stripe_desc:
      "결제 대행사를 통해 USDC 등 스테이블코인으로 결제하세요",
    crypto_native_too_many_open:
      "완료되지 않은 암호화폐 인보이스가 너무 많습니다. 먼저 하나를 완료하거나 취소하세요.",
    crypto_native_daily_limit:
      "오늘 생성한 암호화폐 인보이스가 너무 많습니다. 나중에 다시 시도하세요.",
    crypto_native_invoice_title: "{{coin}}(으)로 결제",
    crypto_native_awaiting_body:
      "아래 주소로 정확한 금액을 보내세요. 이 페이지는 자동으로 업데이트됩니다.",
    crypto_native_received_title: "결제 수신됨",
    crypto_native_received_body:
      "전액이 수신되어 처리 중입니다. 추가로 결제하지 않으셔도 됩니다.",
    crypto_native_send_exactly: "정확히 보낼 금액",
    crypto_native_send_remaining: "남은 금액 보내기",
    crypto_native_to_address: "받는 주소",
    crypto_native_open_wallet: "지갑에서 열기",
    crypto_native_status_processing: "처리 중",
    crypto_native_hint_processing:
      "이 결제는 처리 중입니다. 이 페이지는 자동으로 업데이트되므로 따로 하실 일은 없습니다.",
    crypto_native_copy_invoice_ref: "청구서 참조 번호 복사",
    crypto_native_no_wallet_handler:
      "지갑 앱이 열리지 않았습니다. 주소를 복사해 지갑에 붙여넣으세요.",
    crypto_native_copied: "클립보드에 복사됨",
    crypto_native_network_warning:
      "{{chain}} 네트워크의 {{coin}}만 보내세요. 다른 자산을 보내거나 다른 네트워크를 사용하면 자금을 잃게 됩니다.",
    crypto_native_usd_value_label: "결제 금액",
    crypto_native_usd_total_label: "청구 총액",
    crypto_native_rate_locked: "환율은 이 청구서가 만료될 때까지 고정됩니다.",
    crypto_native_expires_in: "{{time}} 후 만료",
    crypto_native_status_awaiting: "결제 대기 중",
    crypto_native_status_detected: "결제 감지됨",
    crypto_native_status_confirming: "승인 중 ({{current}}/{{required}})",
    crypto_native_status_confirming_short: "승인 중",
    crypto_native_status_credited: "결제 완료",
    crypto_native_underpaid_body:
      "{{expected}} {{coin}} 중 {{received}}을(를) 받았습니다. 이 청구서를 완료하려면 남은 {{remaining}} {{coin}}을(를) 같은 주소로 보내세요.",
    crypto_native_manual_review: "검토 중",
    crypto_native_manual_review_body:
      "결제에 수동 확인이 필요합니다. 곧 계정에 반영해 드리겠습니다.",
    crypto_native_transaction: "트랜잭션",
    crypto_native_refund_notice:
      "청구 금액보다 많이 보내면 초과분은 미국 달러로 Aster 계정 잔액에 적립됩니다.",
    crypto_native_cancel_invoice: "이 청구서 취소",
    crypto_native_cancel_failed:
      "이 청구서를 취소하지 못했습니다. 다시 시도하세요.",
    crypto_native_cancel_has_payment:
      "이 청구서는 이미 결제가 접수되어 더 이상 취소할 수 없습니다.",
    crypto_native_paid_title: "결제 완료",
    crypto_native_paid_body: "요금제가 활성화되었습니다. 감사합니다.",
    crypto_native_paid_body_addon:
      "스토리지 추가 용량이 활성화되었습니다. 감사합니다.",
    crypto_native_go_to_inbox: "받은편지함으로 이동",
    crypto_native_view_billing: "결제 정보로 돌아가기",
    crypto_native_invoice_cancelled: "청구서가 취소되었습니다",
    crypto_native_expired_title: "이 청구서는 만료되었습니다",
    crypto_native_expired_body:
      "환율이 변동하므로 이 결제 창은 마감되었습니다. 계속하려면 새 결제를 시작하세요.",
    crypto_native_cancelled_body:
      "이 결제는 취소되었습니다. 청구된 금액은 없습니다. 준비되면 언제든지 새 결제를 시작할 수 있습니다.",
    crypto_native_start_new_payment: "새 결제 시작",
    crypto_native_check_now: "지금 확인",
    crypto_native_checking: "확인 중",
    crypto_native_check_no_change:
      "아직 결제를 확인하지 못했지만 계속 확인하고 있습니다.",
    crypto_native_check_updated: "결제 상태가 업데이트되었습니다: {{status}}",
    crypto_native_check_failed:
      "네트워크에 연결하지 못했습니다. 결제에는 영향이 없습니다. 잠시 후 다시 시도하세요.",
    crypto_native_last_checked: "마지막 확인 {{time}}",
    crypto_native_copy_amount: "금액 복사",
    crypto_native_copy_address: "주소 복사",
    crypto_native_verify_address:
      "보내기 전에 지갑 화면의 주소와 여기 표시된 주소를 대조하세요. 주문에 대해 모니터링하는 주소는 이 주소뿐입니다.",
    crypto_native_fee_headroom:
      "지갑이 입력한 금액에서 네트워크 수수료를 차감한다면, 전액이 도착하도록 조금 더 넉넉히 보내세요.",
    crypto_native_network_only: "{{chain}} 네트워크에서 {{coin}}만 보내세요",
    crypto_native_tip_unrecoverable:
      "다른 네트워크로 보낸 자금은 복구할 수 없습니다.",
    crypto_native_tip_check_address: "보내기 전에 지갑에서 주소를 확인하세요.",
    crypto_native_tip_fee:
      "지갑이 금액에서 수수료를 차감한다면 조금 더 보내세요.",
    crypto_native_expired_do_not_send:
      "이 청구서의 주소로 보내지 마세요. 지금 보낸 자금은 반영되기 전에 수동 검토가 필요합니다.",
    crypto_native_not_found: "이 청구서를 찾을 수 없습니다",
    crypto_native_unavailable: "결제를 불러오지 못했습니다",
    crypto_native_unavailable_body:
      "서버에 연결하지 못했습니다. 연결을 확인한 후 다시 시도하세요. 결제에는 영향이 없습니다.",
    crypto_native_pending_banner: "진행 중인 암호화폐 결제가 있습니다",
    crypto_native_pending_banner_action: "결제 재개",
    crypto_native_pending_banner_multi:
      "진행 중인 암호화폐 결제가 {{count}}건 있습니다",
    crypto_native_back_hint:
      "이 청구서는 아직 유효합니다. 결제 정보에서 언제든지 다시 진행할 수 있습니다.",
    crypto_native_scan_hint: "지갑 앱으로 스캔하세요",
    crypto_native_scan_hint_address_only:
      "지갑 앱으로 스캔한 다음 {{amount}}을(를) 직접 입력하세요",
    crypto_native_network_label: "네트워크",
    crypto_native_confirmations_label: "승인 수",
    crypto_native_confirmations_value: "{{required}}회 중 {{current}}회",
    crypto_native_received_label: "현재까지 받은 금액",
    crypto_native_invoice_ref_label: "청구서",
    crypto_native_paying_with_label: "결제 수단",
    crypto_native_cancel_confirm_title: "이 청구서를 취소할까요?",
    crypto_native_cancel_confirm_body:
      "결제 주소 모니터링이 중단됩니다. 취소 후에는 이 주소로 자금을 보내지 마세요. 새 결제는 언제든지 시작할 수 있습니다.",
    crypto_native_hint_awaiting:
      "네트워크에서 거래를 자동으로 확인하고 있습니다.",
    crypto_native_hint_detected:
      "거래가 네트워크에 도달했으며 블록에 포함되기를 기다리고 있습니다.",
    crypto_native_hint_confirming:
      "네트워크 승인을 기다리는 중입니다. 승인이 끝나면 요금제가 활성화됩니다.",
    crypto_native_hint_confirming_addon:
      "네트워크 승인을 기다리는 중입니다. 승인이 끝나면 스토리지 추가 용량이 활성화됩니다.",
    crypto_native_hint_credited: "승인되었습니다. 요금제가 활성화되었습니다.",
    crypto_native_hint_credited_addon:
      "승인되었습니다. 스토리지 추가 용량이 활성 상태입니다.",
    crypto_native_time_remaining: "남은 시간",
    crypto_native_expiring_soon:
      "5분 미만 남았습니다. 결제가 도착하기 전에 이 시간이 끝나면 현재 환율로 새 결제를 시작할 수 있습니다.",
    crypto_native_hint_underpaid:
      "위에 표시된 잔액을 동일한 주소로 보내 이 결제를 완료하세요.",
    crypto_native_hint_manual_review:
      "저희 팀이 이 결제를 검토하고 있습니다. 추가로 하실 일은 없습니다.",
    crypto_native_connection_lost:
      "연결이 끊겼습니다. 자동으로 다시 시도하고 있습니다.",
    crypto_native_coins_unavailable:
      "암호화폐 결제 수단을 불러오지 못했습니다.",
    crypto_native_copy_tx_hash: "트랜잭션 해시 복사",
    crypto_native_expiry_progress: "이 청구서가 만료되기까지 남은 시간",
    crypto_native_confirmations_progress: "네트워크 승인 수",
    crypto_paid_until: "{{date}}까지 결제됨 (암호화폐)",
    crypto_no_renew_notice: "암호화폐 구매는 자동 갱신되지 않습니다.",
    special_offer_crypto_one_payment:
      "{{percent}}% 할인은 이번 결제에만 적용되며, 이후 암호화폐 결제는 정상가로 청구됩니다. 1년 내내 할인을 받으려면 12개월을 선택하세요.",
    crypto_renew_link: "암호화폐로 갱신",
    crypto_success_toast: "암호화폐 결제 완료. 플랜이 활성화되었습니다.",
    crypto_cancelled_toast: "암호화폐 결제가 취소되었습니다.",
    switch_billing_loss:
      "월간 결제로 전환하면 연간 {{amount}}를 더 지불하게 됩니다.",
    downgrade_scheduled: "현재 기간 종료 시 다운그레이드 예약됨",
    subscription_activated: "구독이 활성화되었습니다.",
    addon_limit_one_active:
      "이미 활성화된 스토리지 추가 기능이 있습니다. 새 것을 구매하기 전에 취소해 주세요.",
    plan_f_tracker_protection: "추적기 방지",
    plan_f_mail_rules: "{{value}}개 메일 필터 및 규칙",
    plan_f_alias_avatars: "맞춤 별칭 및 도메인 아바타",
    encrypted_storage_suffix: "암호화 저장 공간",
    email_aliases_suffix: "이메일 별칭",
    custom_domains_suffix: "사용자 도메인",
    attachments_suffix: "첨부 파일",
    mail_rules_suffix: "메일 규칙",
    f_e2ee: "종단간 암호화",
    f_zero_knowledge: "무접근 아키텍처",
    f_tracker_protection_long: "추적기 및 원격 이미지 차단",
    f_auto_forward: "자동 전달 및 휴가 답장",
    f_folder_lock: "폴더 잠금",
    usage_filters: "맞춤 필터",
    usage_custom_categories: "맞춤 카테고리",
    upgrade_headroom_title: "{{resource}} 더 받기",
    upgrade_headroom_subtitle:
      "{{plan}}에서 {{resource}} {{max}}개 중 {{current}}개를 사용하고 있습니다. 업그레이드하면 한도가 늘어납니다.",
    upgrade_modal_title: "플랜 한도에 도달했습니다",
    plan_picker_limit_subtitle: "{{plan}}의 {{resource}} 한도에 도달했습니다.",
    plan_picker_generic_subtitle: "플랜 한도에 도달했습니다.",
    plan_picker_storage_subtitle:
      "공간을 확보하거나 업그레이드할 때까지 새 메일 수신이 일시 중지됩니다.",
    plan_picker_family_link: "가족 플랜 보기",
    plan_picker_individual_link: "개인 플랜 보기",
    plan_required_for_aliases: "이메일 별칭을 늘리려면 {{plan}} 플랜 필요",
    plan_required_for_domains:
      "사용자 지정 도메인을 늘리려면 {{plan}} 플랜 필요",
    plan_required_for_templates: "이메일 템플릿을 늘리려면 {{plan}} 플랜 필요",
    plan_required_for_signatures: "서명을 늘리려면 {{plan}} 플랜 필요",
    plan_required_for_filters: "사용자 지정 필터를 늘리려면 {{plan}} 플랜 필요",
    plan_required_for_categories: "사용자 지정 카테고리에 {{plan}} 플랜 필요",
    plan_required_for_linked_accounts:
      "로그인 계정을 늘리려면 {{plan}} 플랜 필요",
    plan_required_for_synced_accounts:
      "동기화 계정을 늘리려면 {{plan}} 플랜 필요",
    plan_required_for_send_only_accounts:
      "발신 전용 계정을 늘리려면 {{plan}} 플랜 필요",
    plan_required_for_folders: "폴더를 늘리려면 {{plan}} 플랜 필요",
    plan_required_for_storage: "저장 공간을 늘리려면 {{plan}} 플랜 필요",
    plan_required_for_advanced_aliases: "고급 별칭 설정에 {{plan}} 플랜 필요",
    plan_required_for_alias_photos: "별칭 사진에 {{plan}} 플랜 필요",
    plan_required_for_alias_rules: "별칭 규칙에 {{plan}} 플랜 필요",
    plan_required_for_external_relay: "외부 릴레이에 {{plan}} 플랜 필요",
    plan_required_for_auto_delete:
      "스팸 및 휴지통 자동 정리에 {{plan}} 플랜 필요",
    plan_required_for_auto_forwarding: "자동 전달에 {{plan}} 플랜 필요",
    plan_required_for_catch_all: "캐치올 주소에 {{plan}} 플랜 필요",
    plan_required_for_priority_support: "우선 지원에 {{plan}} 플랜 필요",
    plan_required_for_quiet_hours: "방해 금지 시간에 {{plan}} 플랜 필요",
    plan_required_for_remove_branding: "Aster 브랜딩 제거에 {{plan}} 플랜 필요",
    plan_required_for_vacation_reply: "부재중 자동 회신에 {{plan}} 플랜 필요",
    plan_required_for_directories: "별칭 디렉터리에 {{plan}} 플랜 필요",
    plan_required_for_contact_merge: "중복 연락처 병합에 {{plan}} 플랜 필요",
    plan_required_for_key_rotation: "사용자 지정 키 교체에 {{plan}} 플랜 필요",
    plan_required_for_encrypted_export:
      "암호화된 내보내기에 {{plan}} 플랜 필요",
    plan_required_for_mta_sts: "MTA-STS 호스팅에 {{plan}} 플랜 필요",
    plan_required_for_locked_folders: "암호로 보호된 폴더에 {{plan}} 플랜 필요",
    plan_required_for_dedicated_support: "전담 지원에 {{plan}} 플랜 필요",
    plan_required_for_early_access: "얼리 액세스에 {{plan}} 플랜 필요",
    plan_required_for_receipt_tracking:
      "영수증 및 배송 추적에 {{plan}} 플랜 필요",
    plan_required_for_primary_renames: "기본 주소 변경에 {{plan}} 플랜 필요",
    plan_required_for_display_address:
      "표시 주소를 선택하려면 {{plan}} 요금제가 필요합니다",
    plan_required_for_sender_pinning: "발신자 고정에 {{plan}} 플랜 필요",
    plan_required_for_reverse_contacts:
      "역방향 연락처를 늘리려면 {{plan}} 플랜 필요",
    upgrade_modal_description_specific:
      "{{plan}} 플랜의 {{resource}} 한도에 도달했습니다. 더 많이 이용하려면 업그레이드하세요.",
    upgrade_modal_description_generic:
      "현재 플랜의 한도에 도달했습니다. 업그레이드하면 더 많이 이용할 수 있습니다.",
    upgrade_generic_resource: "플랜 한도",
    upgrade_perk_storage: "수년간의 메일을 위한 더 많은 저장 공간",
    upgrade_perk_aliases: "더 많은 별칭과 사용자 도메인",
    upgrade_perk_domains: "고급 필터, 서명 및 템플릿",
    upgrade_perk_features: "휴가 답장, 예약 발송 등",
    upgrade_view_plans: "플랜 보기",
    upgrade_buy_storage: "저장 공간 구매",
    upgrade_inline_card_title: "플랜 한도에 도달했습니다",
    upgrade_inline_card_description:
      "공간을 확보하려면 플랜을 업그레이드하거나 일부 항목을 제거하세요.",
    promo_then_reverts: "{{months}}개월 후 {{price}}{{interval}}로 돌아갑니다",
    promo_once_reverts:
      "{{period}}에만 적용되며, 이후 {{price}}{{interval}}로 돌아갑니다",
    promo_forever: "구독 기간 동안 계속 적용됩니다",
    discount_first_year: "첫 해",
    discount_first_month: "첫 달",
    finish_plan_setup_title: "{{plan}} 요금제 설정 마치기",
    finish_plan_setup_message:
      "결제를 마치기 전에 결제 화면을 닫았습니다. 설정을 마칠 때까지 계정은 무료 요금제로 유지됩니다.",
    finish_plan_setup_action: "설정 마치기",
    yearly_switch_title: "연간 요금제로 바꾸고 매년 {{amount}}을 아끼세요",
    yearly_switch_body:
      "지금은 매월 {{monthly}}을 결제합니다. 연간 요금제에서는 월 {{yearly_monthly}} 수준이며, 다음 청구서는 이미 결제한 기간만큼 조정됩니다.",
    yearly_switch_action: "연간 요금제로 바꾸기",
    win_back_offer_title: "{{discount}} 혜택이 기다리고 있습니다",
    win_back_offer_expires_today: "오늘이 사용할 수 있는 마지막 날입니다.",
    win_back_offer_expires_tomorrow: "내일 종료됩니다.",
    win_back_offer_expires_in: "{{days}}일 뒤에 종료됩니다.",
    win_back_offer_auto_applied:
      "할인이 이미 계정에 적용되어 있어 결제 시 자동으로 반영됩니다. 코드 {{code}}.",
    win_back_offer_action: "요금제 선택",
    payment_processing_delayed:
      "결제 처리 중입니다. 활성화되기까지 잠시 시간이 걸릴 수 있습니다.",
    card_number: "카드 번호",
    card_expiry: "유효기간",
    card_cvc: "보안 코드",
    cardholder_name: "카드 소유자 이름",
    billing_postal: "우편번호",
    checkout_method_card: "카드",
    checkout_method_wallet: "Apple/Google Pay",
    checkout_method_sepa: "SEPA",
    checkout_method_cashapp: "Cash App",
    checkout_method_crypto: "암호화폐",
    crypto_pay_now: "암호화폐로 결제",
    crypto_select_term:
      "기간을 선택하세요. USDC로 한 번 청구되며, 기간이 끝날 때까지 플랜이 활성 상태로 유지됩니다. 자동으로 갱신되지 않습니다.",
    cashapp_redirect_notice:
      "이 결제를 승인하기 위해 Cash App으로 리디렉션됩니다. 승인 후 여기로 돌아오면 완료됩니다.",
    checkout_card_number: "카드 번호",
    checkout_card_expiry: "유효기간",
    checkout_card_cvc: "CVC",
    checkout_cardholder_name: "카드 소유자 이름",
    checkout_iban: "IBAN",
    checkout_billing_email: "결제 이메일",
    checkout_billing_postal: "우편번호",
    checkout_pay_now: "지금 결제",
    credit_type_install_android: "Android 설치",
    credit_type_install_desktop: "데스크톱 설치",
    credit_type_install_ios: "iOS 설치",
    credit_type_refunded: "환불",
    credit_type_spent: "사용",
    credit_type_clawback: "회수",
    credit_type_admin_removal: "삭제",
    credit_type_crypto_overpayment: "초과 결제",
    credit_type_crypto_overpayment_reversal: "초과 결제 취소",
    credit_type_prepaid_switch_residual: "요금제 변경",
    credit_type_prepaid_switch_residual_reversal: "요금제 변경 취소",
    academic_discount_title: "학생 및 기자 할인",
    academic_discount_description: "인증된 학생과 기자는 개인 요금제 30% 할인.",
    academic_intro:
      "학교 이메일 주소를 인증하면 Star, Nova, Supernova 요금제에 사용할 수 있는 개인 30% 할인 코드를 받습니다.",
    academic_email_placeholder: "you@university.edu",
    academic_send_verification: "인증 메일 보내기",
    academic_sending: "보내는 중...",
    academic_verification_sent:
      "인증 메일을 보냈습니다. 학교 메일함을 확인하세요.",
    academic_pending_title: "인증 대기 중",
    academic_pending_description:
      "학교 이메일로 인증 링크를 보냈습니다. 링크는 24시간 후 만료됩니다.",
    academic_resend: "메일 다시 보내기",
    academic_resend_cooldown: "{{ seconds }}초 후 재전송",
    academic_code_ready_title: "할인 코드",
    academic_use_at_checkout:
      "코드는 결제 시 자동 적용되며 직접 입력할 수도 있습니다.",
    academic_terms: "개인 요금제 12개월간 30% 할인. 90일 이내에 사용하세요.",
    academic_verified_toast:
      "학교 이메일이 인증되었습니다. 할인 코드가 준비되었습니다.",
    academic_failed_toast:
      "이메일을 인증하지 못했습니다. 링크가 만료되었을 수 있습니다. 새 링크를 요청하세요.",
    academic_invalid_email:
      "학교 이메일 주소(예: .edu, .ac.kr)를 사용하세요. 다른 도메인을 쓰는 학교라면 지원팀에 문의하세요.",
    academic_email_in_use: "이 학교 이메일은 이미 할인에 사용되었습니다.",
    academic_request_failed: "인증 메일을 보낼 수 없었습니다. 다시 시도하세요.",
    academic_copy_failed: "코드를 복사할 수 없었습니다.",
    academic_captcha_required: "캡차 인증을 완료하세요.",
    academic_captcha_unavailable:
      "Aster Mail에서 지금 요청을 확인할 수 없습니다. 나중에 다시 시도하거나 웹에서 할인을 요청하세요.",
    academic_too_many_attempts:
      "인증 요청을 너무 많이 보냈습니다. 나중에 다시 시도하세요.",
    academic_no_pending_request:
      "인증 요청이 더 이상 대기 중이 아닙니다. 학교 이메일을 다시 입력하세요.",
    academic_journalist_hint:
      "기자이신가요? 기자증과 함께 지원팀에 문의하면 코드를 받을 수 있습니다.",
    refer_a_friend: "친구 추천",
    referral_how_it_works: "작동 방식",
    referral_step_share: "초대 링크를 친구, 가족, 동료에게 공유하세요.",
    referral_step_signup: "친구가 내 링크로 계정을 만들고 사용하기 시작합니다.",
    referral_step_earn:
      "두 사람 모두 저장 공간 {{ amount }}을(를) 받으며, 최대 {{ max }}까지 쌓입니다.",
    referral_rewards: "보상",
    credits_title: "크레딧",
    credits_subtitle: "다양한 작업 완료로 Aster 크레딧을 적립하세요.",
    credits_balance_label: "사용 가능한 잔액",
    credits_balance_note:
      "크레딧은 유료 플랜 구매 및 갱신 시 자동으로 적용됩니다.",
    credits_shop_plans: "플랜 구경하기",
    credit_task_refer_title: "친구를 Aster에 추천하기",
    credit_task_refer_hint:
      "친구가 구독하면 친구의 모든 결제에서 일정 비율을 적립합니다.",
    credit_task_refer_cta: "초대",
    credit_task_ios_title: "iOS용 Aster 앱 다운로드",
    credit_task_ios_hint_coming: "곧 출시 예정",
    credit_task_earned: "적립됨",
    send_referral_to_contacts: "모든 연락처에 이메일 보내기",
    referral_email_subject: "Aster Mail을 사용해 보세요",
    referral_email_body:
      "안녕하세요.\n\n한동안 Aster Mail을 쓰고 있는데 아주 마음에 듭니다. 메일이 본인만 가진 키로 암호화되어 저장되기 때문에 서비스를 운영하는 쪽도 메일함을 읽을 수 없습니다.\n\n한번 써보고 싶다면 제 초대 링크입니다.\n\n{{ referral_link }}\n\n사용을 시작하면 두 사람 모두 저장 공간 {{ amount }}을(를) 받으니 그쪽에도 이득입니다.\n\n감사합니다",
    referral_no_contacts: "연락처가 없습니다. 먼저 연락처를 추가하세요.",
    referral_loading_contacts: "연락처 불러오는 중...",
    two_factor_auth_disabled: "이중 인증이 비활성화되었습니다",
    feature_tracker_protection: "추적기 방지",
    domain_pending_hint:
      "DNS 레코드를 구성하고 도메인을 확인하려면 설정 계속을 클릭하세요.",
    failed_to_load_allowlist:
      "허용 목록을 불러오지 못했습니다. 다시 시도하세요.",
    failed_to_load_blocklist:
      "차단 목록을 불러오지 못했습니다. 다시 시도하세요.",
    show_signature_separator: "서명 구분선",
    show_signature_separator_description:
      "발신 이메일의 서명 위에 '--' 구분선을 추가합니다.",
    show_aster_branding: "Aster 브랜딩 표시",
    show_aster_branding_description:
      "발신 이메일에 'Secured by Aster Mail' 서명을 포함합니다",
    show_aster_branding_free_note: "무료 플랜에서는 항상 표시됩니다",
    spam_filter_enabled: "스팸 필터 켜기",
    spam_filter_enabled_description:
      "스팸을 자동으로 감지해 스팸 폴더로 분류합니다. 스팸을 직접 관리하려면 이 기능을 끄세요.",
    spam_settings_load_failed:
      "스팸 설정을 불러오지 못했습니다. 표시된 값이 계정 설정과 다를 수 있습니다.",
    dev_mode_needs_unlock:
      "개발자 모드를 변경하려면 보관함의 잠금을 해제하세요.",
    translate_languages_keep_one: "번역에 사용할 언어를 하나 이상 남겨 두세요.",
    spam_sensitivity_description:
      "낮을수록 정상 이메일을 스팸으로 표시할 가능성이 낮아집니다",
    auto_delete_spam_description:
      "30일 이상 된 스팸 이메일을 자동으로 삭제합니다",
    connected_accounts_no_new_emails: "새 이메일 없음",
    sync_progress_count: "{{processed}} / {{total}} 이메일 가져옴",
    sync_progress_preparing: "준비 중...",
    sync_checking_new: "새 메일 확인 중…",
    sync_result_imported: "새 이메일 {{ count }}개를 가져왔습니다",
    sync_result_up_to_date: "최신 상태입니다. 새 이메일이 없습니다.",
    sync_stopped: "동기화가 중지되었습니다",
    purging_progress: "가져온 이메일 삭제 중… {{ total }}개 중 {{ current }}개",
    purging_simple: "가져온 이메일 삭제 중…",
    disconnect_title: "계정 연결 해제",
    disconnect_confirm:
      "이 계정의 연결을 해제하시겠습니까? 삭제를 선택하지 않으면 이 계정에서 동기화된 이메일은 받은 편지함에 그대로 남습니다.",
    disconnect_button: "연결 해제",
    disconnect_delete_messages_label: "가져온 메시지 삭제",
    disconnect_delete_messages_label_count:
      "가져온 이메일 {{ count }}개도 삭제",
    disconnect_success: "계정이 연결 해제되었습니다",
    disconnect_deleted_success: "계정 연결 해제됨, 이메일 {{ count }}개 삭제됨",
    stop_sync_title: "동기화 중지",
    stop_sync_description:
      "동기화를 중지하시겠습니까? 이미 가져온 이메일은 메일함에 그대로 남습니다.",
    connect_modal_title: "{{provider}}를 Aster에 연결",
    connect_modal_description:
      "{{ provider }}에 로그인하여 메일을 Aster로 가져옵니다. Aster 서버가 {{ provider }}에서 메시지를 다운로드하고 저장하기 전에 암호화합니다.",
    connect_modal_privacy_note:
      "Aster는 받은편지함을 가져오는 데 필요한 메일 접근 권한만 요청하며, 메시지를 검사하거나 판매하지 않습니다.",
    connect_provider_name_google: "Gmail",
    connect_provider_name_microsoft: "Outlook",
    connect_provider_name_yahoo: "Yahoo",
    connect_sign_in_google: "Google로 로그인",
    connect_sign_in_microsoft: "Microsoft로 로그인",
    connect_sign_in_yahoo: "Yahoo로 로그인",
    oauth_reason_provider_denied:
      "상대 제공업체가 연결을 수락하지 않았습니다. 다시 연결하거나 해당 제공업체에서 계정을 확인하세요.",
    oauth_reason_missing_code:
      "제공업체 측에서 로그인이 완료되지 않았습니다. 다시 시도하세요.",
    oauth_reason_missing_state:
      "연결 요청을 확인하지 못했습니다. 처음부터 다시 시도하세요.",
    oauth_reason_internal_error:
      "서버에 문제가 발생했습니다. 잠시 후 다시 시도하세요.",
    oauth_reason_invalid_state:
      "연결 세션이 더 이상 유효하지 않습니다. 처음부터 다시 연결하세요.",
    oauth_reason_expired_state:
      "연결 링크가 만료되었습니다. 처음부터 다시 연결하세요.",
    oauth_reason_invalid_provider:
      "인식할 수 없는 제공업체입니다. 목록에서 지원되는 제공업체를 선택하세요.",
    oauth_reason_provider_not_configured:
      "이 제공업체는 아직 Aster에 설정되어 있지 않습니다. 도움이 필요하면 hello@astermail.org로 문의하세요.",
    oauth_reason_token_exchange_failed:
      "연결이 완료되지 않았습니다. 다시 시도하세요. 다른 계정은 변경되지 않았습니다.",
    oauth_reason_encryption_error:
      "연결을 보호하지 못했습니다. 다시 시도하세요. 문제가 계속되면 hello@astermail.org로 문의하세요.",
    oauth_reason_account_creation_failed:
      "연결된 계정 설정을 완료하지 못했습니다. 다시 시도하세요.",
    oauth_reason_email_not_found:
      "제공업체에서 이메일 주소를 가져오지 못했습니다. 다시 시도하세요. 계속 실패하면 수동 IMAP 옵션을 사용하세요.",
    oauth_reason_session_expired:
      "로그인 세션이 만료되었습니다. 다시 시도하세요.",
    oauth_reason_unknown: "문제가 발생했습니다. 다시 시도하세요.",
    oauth_reason_wrong_account:
      "이 연결은 다른 Aster Mail 계정에서 시작되었습니다. 해당 계정으로 로그인한 후 다시 시도하세요.",
    oauth_setting_up_folders: "폴더 설정 중...",
    oauth_folders_ready: "폴더가 동기화되었습니다",
    oauth_folders_error: "폴더 설정을 완료하지 못했습니다. 다시 시도하세요.",
    oauth_folders_partial:
      "{{count}}개 폴더 설정이 완료되지 않았으며, 나머지는 사용 준비가 됩니다.",
    import_stage_setting_up_folders: "폴더 설정 중...",
    import_stage_importing_emails: "이메일 가져오는 중...",
    import_stage_cancel: "가져오기 취소",
    instructions_for_provider: "{{provider}} 안내",
    record_not_detected:
      "아직 이 DNS 레코드를 찾지 못했습니다. 변경 사항이 반영되는 데 몇 분이 걸릴 수 있으니 잠시 후 다시 확인하세요.",
    error_tip_txt: "DNS에 TXT 레코드가 추가되었는지 확인하세요.",
    error_tip_mx: "DNS에 MX 레코드가 올바르게 설정되었는지 확인하세요.",
    error_tip_spf:
      "SPF 레코드가 이미 있다면 위의 레코드와 병합하세요. SPF 레코드가 두 개 있으면 서로 무효화됩니다.",
    error_tip_dkim:
      "서명 레코드가 깁니다. 값 전체를 잘리지 않게 붙여넣었는지 확인하세요.",
    error_tip_dmarc:
      "일부 DNS 제공업체는 도메인을 자동으로 붙입니다. 호스트에는 _dmarc.yourdomain.com이 아니라 _dmarc만 입력하세요.",
    verify_all_records: "모든 레코드 확인",
    need_help_link: "도움이 필요하신가요?",
    catch_all_enabled_toast: "수신 전체 주소를 켰습니다",
    catch_all_disabled: "수신 전체 주소를 껐습니다",
    rotate_dkim_key: "DKIM 키 교체",
    rotate_dkim_description:
      "DKIM 서명 키를 교체합니다. DNS 레코드를 업데이트해야 합니다.",
    rotate_label: "교체",
    rotate_dkim_description_managed:
      "새 DKIM 서명 키를 생성합니다. Aster Mail이 DNS 레코드를 자동으로 업데이트합니다.",
    rotate_dkim_confirm_title: "DKIM 키를 교체할까요?",
    rotate_dkim_confirm_managed:
      "Aster Mail이 {{domain}}의 새 DKIM 키를 만들고 DNS 레코드를 자동으로 업데이트합니다. 따로 변경할 필요가 없습니다.",
    rotate_dkim_confirm_manual:
      "Aster Mail이 {{domain}}의 새 DKIM 키를 만들고 즉시 이 키로 메일에 서명합니다. DNS 제공업체에서 새 TXT 레코드를 추가하세요. 레코드를 게시하기 전까지는 보내는 메일의 DKIM 검사가 실패할 수 있습니다.",
    dkim_rotated_auto_published:
      "DKIM 키를 교체했습니다. Aster Mail이 DNS 레코드를 업데이트했습니다.",
    dkim_rotated:
      "DKIM 키가 교체되었습니다. 도메인 등록 기관에 아래의 새 DNS 레코드를 추가하세요.",
    dkim_rotated_warning_title: "DNS 업데이트 필요",
    dkim_rotated_warning_body:
      "새 DKIM 키가 생성되었습니다. 이메일 서명이 작동하려면 도메인 DNS에서 DKIM 레코드를 업데이트해야 합니다.",
    view_dns_records: "DNS 레코드 보기",
    delete_domain_title: "{{domain}}을(를) 삭제하시겠습니까?",
    delete_domain_warning:
      "도메인을 삭제하는 즉시 이 도메인의 모든 주소가 메일을 받지 못하게 됩니다. 이 작업은 되돌릴 수 없습니다.",
    delete_domain_cooldown:
      "이 도메인을 삭제하면 30일 동안 다시 추가할 수 없습니다.",
    provider_cf_login: "Cloudflare에 로그인하세요",
    provider_cf_select_domain:
      "도메인을 선택한 다음 DNS > Records로 이동하세요",
    provider_cf_add_record:
      "Add Record를 클릭하고 TXT를 선택한 다음 아래 값을 붙여넣으세요",
    provider_cf_save: "변경 사항 저장",
    provider_cf_add_mx:
      "Add Record를 클릭하고 MX를 선택한 다음 우선순위를 설정하고 아래 값을 붙여넣으세요",
    provider_cf_add_txt_record:
      "Add Record를 클릭하고 TXT를 선택한 다음 아래 값을 붙여넣으세요",
    provider_gd_login: "GoDaddy에 로그인하세요",
    provider_gd_manage_dns: "DNS 관리로 이동하세요",
    provider_gd_add_record:
      "Add를 클릭하고 TXT를 선택한 다음 아래 값을 입력하세요",
    provider_gd_save: "저장",
    provider_gd_add_mx:
      "Add를 클릭하고 MX를 선택한 다음 우선순위를 설정하고 아래 값을 입력하세요",
    provider_gd_add_txt:
      "Add를 클릭하고 TXT를 선택한 다음 아래 값을 입력하세요",
    provider_nc_login: "Namecheap에 로그인하세요",
    provider_nc_advanced_dns: "고급 DNS로 이동하세요",
    provider_nc_add_record:
      "Add New Record를 클릭하고 TXT를 선택한 다음 아래 값을 입력하세요",
    provider_nc_save: "변경 사항 저장",
    provider_nc_add_mx:
      "Add New Record를 클릭하고 MX를 선택한 다음 우선순위를 설정하고 아래 값을 입력하세요",
    provider_nc_add_txt:
      "Add New Record를 클릭하고 TXT를 선택한 다음 아래 값을 입력하세요",
    vacation_reply_count_one: "{{count}}개 답장 발송됨",
    vacation_reply_count_other: "답장 {{count}}개를 보냈습니다",
    vacation_reply_last: "마지막: {{date}}",
    dev_unknown: "알 수 없음",
    dev_unavailable: "사용 불가",
    dev_unsupported: "지원되지 않음",
    dev_none_registered: "등록된 항목 없음",
    dev_unregistered: "등록되지 않음",
    dev_checking: "확인 중...",
    dev_none: "없음",
    dev_less_than_one_hour: "1시간 미만",
    dev_loaded_ago: "{{time}}에 불러옴",
    dev_active_count: "활성: {{count}}",
    dev_databases_count_one: "{{count}}개 데이터베이스",
    dev_databases_count_other: "데이터베이스 {{count}}개",
    dev_keys_count: "키: {{count}}",
    dev_seconds_ago: "{{count}}초 전",
    dev_minutes_ago: "{{count}}분 전",
    dev_hours_ago: "{{count}}시간 전",
    dev_days_ago: "{{count}}일 전",
    dev_encryption_label: "암호화",
    dev_key_exchange_label: "키 교환",
    dev_signatures_label: "서명",
    dev_password_kdf_label: "비밀번호 KDF",
    select_color: "{{name}} 색상 선택",
    failed_create_import_job:
      "가져오기를 시작하지 못했습니다. 다시 시도하세요. 기존 이메일은 안전합니다.",
    alias_local_part_placeholder: "별칭",
    username_placeholder: "사용자 이름",
    smtp_host_placeholder: "smtp.example.com",
    domain_placeholder: "example.com",
    ghost_aliases_title: "고스트 별칭",
    ghost_aliases_this_month: "이번 달 {{ count }}개",
    ghost_aliases_usage_tip: "사용한 고스트 별칭 {{current}}/{{max}}개",
    ghost_aliases_description: "실제 주소를 숨기는 일회용 이메일 별칭입니다.",
    ghost_aliases_empty:
      "아직 고스트 별칭이 없습니다. 작성할 때 고스트 모드를 사용하면 만들 수 있습니다.",
    ghost_aliases_compose_cta: "고스트 모드로 작성",
    ghost_alias_active: "활성",
    ghost_alias_expires_in: "{{ days }}일 후 만료",
    ghost_alias_extend: "연장",
    ghost_alias_expire_now: "지금 만료",
    ghost_alias_expire_confirm_title: "이 고스트 별칭을 만료할까요?",
    ghost_alias_expire_confirm_message_named:
      "{{address}}이(가) 만료되면 복구할 수 없습니다. 유예 기간은 {{date}}까지입니다.",
    delete_aliases_confirmation_count:
      "별칭 {{count}}개를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.",
    delete_alias_confirmation_named:
      "{{address}}을(를) 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.",
    delete_address_confirmation_named:
      "{{address}}을(를) 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.",
    alias_directory_delete_title: "디렉터리 삭제",
    alias_directory_delete_message:
      "{{address}} 디렉터리를 삭제하시겠습니까? 이 패턴의 새 주소로 오는 메일은 더 이상 도착하지 않습니다. 이미 만들어진 별칭은 계속 작동합니다.",
    ghost_alias_expire_confirm_message:
      "이 별칭이 만료되면 복구할 수 없습니다. 유예 기간은 {{date}}까지입니다.",
    ghost_alias_max_extension_toast:
      "이 고스트 별칭은 이미 최대 수명인 90일에 도달하여 더 이상 연장할 수 없습니다.",
    ghost_alias_expired_grace: "만료됨 (유예 기간)",
    ghost_alias_grace_until: "{{date}}까지 이메일 수신",
    external_accounts_tab: "외부 계정",
    blocked_tab: "차단됨",
    allowlist_tab: "허용 목록",
    auto_forward_tab_label: "자동 전달",
    vacation_reply_tab_label: "부재중 자동 응답",
    per_two_years: "/2년",
    browser_on_os: "{{os}}의 {{browser}}",
    n_skipped: "{{count}}개 건너뜀",
    sync_5_min: "5분마다",
    sync_15_min: "15분마다",
    sync_30_min: "30분마다",
    sync_1_hour: "1시간마다",
    sync_2_hours: "2시간마다",
    sync_6_hours: "6시간마다",
    n_minutes: "{{count}}분",
    email_label: "이메일",
    time_format_12h: "12시간",
    time_format_24h: "24시간",
    vacation_n_replies_sent: "답장 {{count}}개를 보냈습니다",
    vacation_one_reply_sent: "1개 답장 발송됨",
    status_active: "활성",
    status_verifying: "확인 중",
    status_dns_pending: "DNS 대기 중",
    status_suspended: "정지됨",
    key_source_wkd: "WKD",
    key_source_keyserver: "공개 키 서버",
    key_source_autocrypt: "Autocrypt",
    key_source_dane: "DANE",
    key_source_cached: "캐시됨",
    key_source_unknown: "알 수 없음",
    key_source_aster: "Aster Mail",
    invoice_status_disputed: "이의 제기됨",
    invoice_status_draft: "초안",
    invoice_status_failed: "실패",
    invoice_status_open: "열림",
    invoice_status_paid: "결제됨",
    invoice_status_pending: "대기 중",
    invoice_status_refunded: "환불됨",
    invoice_status_reversed: "취소됨",
    invoice_status_uncollectible: "수금 불가",
    invoice_status_void: "무효",
    invoice_status_voided: "무효 처리됨",
    pdf: "PDF",
    import_status_completed: "완료",
    import_status_failed: "실패",
    import_status_processing: "처리 중",
    import_status_pending: "대기 중",
    import_status_cancelled: "취소됨",
    import_delete_confirm_title: "가져온 이메일 삭제",
    import_delete_confirm_description:
      "이 가져오기 작업으로 가져온 모든 이메일을 삭제합니다. 나중에 빠짐없이 다시 가져올 수 있습니다. 이 작업은 되돌릴 수 없습니다.",
    import_source_gmail: "Gmail",
    import_source_outlook: "Outlook",
    import_source_mbox: "MBOX",
    import_source_pst: "PST",
    import_source_csv: "CSV",
    import_source_eml: "EML",
    navigation_panel: "탐색 패널",
    sidebar_width: "사이드바 너비",
    sidebar_width_description: "사이드바의 너비를 조정합니다",
    import_folder_prep_status: "폴더 준비 중... ({{done}}/{{total}})",
    export: "내보내기",
    export_title: "데이터 내보내기",
    export_description:
      "이메일, 연락처, 설정을 포함한 모든 데이터의 사본을 다운로드하세요.",
    export_start_button: "내보내기 시작",
    export_step_reauth_title: "비밀번호 확인",
    export_reauth_prompt: "데이터를 내보내려면 계정 비밀번호를 입력하세요.",
    export_reauth_submit: "확인",
    export_reauth_failed: "비밀번호가 올바르지 않습니다. 다시 시도하세요.",
    export_step_verify_title: "본인 확인",
    export_verify_description:
      "내보내기를 준비하려면 계정 비밀번호를 확인하세요.",
    export_verify_submit: "확인",
    export_security_section_title: "확인 필요",
    export_security_password_row_title: "계정 비밀번호 및 2FA",
    export_security_password_row_body:
      "내보내기 전마다 비밀번호를, 2FA가 켜져 있으면 인증 코드도 확인합니다.",
    export_security_vault_row_title: "이 기기에서 비밀번호 확인",
    export_security_vault_row_body:
      "Aster Mail은 내보내기를 위해 메일을 복호화하기 전에 이 기기에서 비밀번호를 확인합니다.",
    export_security_vault_row_help:
      "이 확인은 이 기기에서만 이루어집니다. 로그인할 때 사용하는 비밀번호와 같으며, 이 기기에서 암호화 키의 잠금도 해제합니다.",
    export_security_required_badge: "필수",
    export_security_password_required_tip:
      "이 단계는 건너뛸 수 없습니다. 내보낼 때마다 비밀번호를 입력해야 하며, 2FA가 켜져 있으면 인증 코드도 입력해야 합니다.",
    export_security_vault_required_tip:
      "이 확인은 건너뛸 수 없습니다. 이 기기에서 비밀번호가 일치할 때까지 내보내기가 잠깁니다.",
    domain_empty_address_prefix: "you",
    plan_features_see_other_plans: "다른 요금제의 기능 보기",
    export_warning_title: "계속하기 전에",
    export_warning_body:
      "내보낸 파일에는 메시지가 암호화되지 않은 상태로 포함됩니다. 클라우드 동기화(OneDrive, iCloud, Dropbox)를 포함해 이 컴퓨터의 파일을 읽을 수 있는 모든 프로그램이 이 파일을 읽을 수 있습니다. 동기화되지 않는 위치에 저장하세요.",
    export_warning_confirm: "이해했습니다, 계속하기",
    export_step_scope_title: "내보낼 내용 선택",
    export_scope_mail_title: "이메일",
    export_scope_mail_body:
      "표준 MBOX 또는 .eml 형식의 모든 메시지와 첨부 파일입니다.",
    export_scope_mail_help:
      "MBOX는 모든 메시지를 하나의 파일로 묶고, .EML은 메시지를 개별 파일로 저장합니다. 두 형식 모두 대부분의 데스크톱 메일 클라이언트에서 사용할 수 있습니다.",
    export_scope_contacts_title: "연락처",
    export_scope_contacts_body:
      "주소록을 vCard 4.0(Apple, Google, Thunderbird 등에서 가져오기 가능)과 전체 JSON으로 내보냅니다.",
    export_scope_contacts_help:
      "vCard 4.0은 대부분의 앱이 직접 가져올 수 있는 범용 연락처 형식입니다. 추가 JSON 파일에는 vCard가 저장할 수 없는 필드가 보존됩니다.",
    export_scope_settings_title: "설정 및 규칙",
    export_scope_settings_body:
      "별칭, 서명, 템플릿, 메일 규칙, 차단 및 허용된 발신자, 폴더와 기타 계정 데이터입니다.",
    export_scope_preset_all: "모두",
    export_scope_preset_custom: "사용자 정의",
    export_scope_folders_label: "폴더",
    export_scope_labels_label: "라벨",
    export_scope_date_range: "날짜 범위",
    export_scope_date_from: "시작 날짜",
    export_scope_date_to: "종료 날짜",
    export_scope_empty_warning: "내보낼 항목을 하나 이상 선택하세요",
    export_step_format_title: "형식 선택",
    export_format_mbox_name: "MBOX",
    export_format_mbox_hint: "Thunderbird, Apple Mail과 호환됩니다",
    export_format_eml_name: "EML",
    export_format_eml_hint:
      "선택한 폴더에 메시지마다 .eml 파일 하나가 생성됩니다. 각 파일은 첨부 파일이 포함된 RFC 5322 표준 메시지입니다.",
    export_step_destination_title: "저장 위치 선택",
    export_destination_pick_file: "파일 선택",
    export_destination_pick_folder: "폴더 선택",
    export_destination_fallback_notice:
      "이 브라우저는 디스크에 직접 저장할 수 없으므로, 내보내기가 완료되면 단일 파일로 다운로드됩니다.",
    export_destination_chosen: "저장 위치: {{ location }}",
    export_step_progress_title: "내보내는 중...",
    export_progress_messages: "{{ processed }} / {{ total }} 메시지",
    export_progress_current_folder: "현재 폴더: {{folder}}",
    export_progress_bytes_written: "쓴 용량: {{bytes}}",
    export_progress_working: "내보내기를 준비하고 있습니다.",
    export_progress_eta: "남은 시간 약 {{ duration }}",
    export_cancel: "내보내기 취소",
    export_cancelled_partial_saved:
      "내보내기가 취소되었습니다. 일부 파일이 {{ location }}에 보관되었습니다.",
    export_step_complete_title: "내보내기 완료",
    export_step_incomplete_title: "내보내기가 완료되지 않았습니다",
    export_incomplete_summary:
      "내보내기가 중단되기 전까지 메시지 {{ total }}개 중 {{ count }}개를 내보냈습니다.",
    export_progress_messages_unknown_total: "메시지 {{ processed }}개 내보냄",
    export_complete_summary_unknown_total:
      "메시지 {{ count }}개를 내보냈습니다.",
    export_incomplete_summary_unknown_total:
      "내보내기가 중단되기 전까지 메시지 {{ count }}개를 내보냈습니다.",
    export_incomplete_partial_saved:
      "파일에는 지금까지 내보낸 메시지가 들어 있습니다.",
    export_complete_data_only: "내보내기가 준비되었습니다.",
    export_complete_summary:
      "{{total}}개 중 {{count}}개 메시지를 내보냈습니다.",
    export_complete_errors: "오류: {{count}}개",
    export_complete_bytes: "총 크기: {{bytes}}",
    export_complete_location: "저장 위치: {{location}}",
    export_complete_skipped_undecryptable:
      "메시지 {{ count }}개를 복호화하지 못해 이 아카이브에서 제외되었습니다.",
    export_complete_skipped_attachments:
      "첨부 파일 {{ count }}개를 복호화하지 못해 이 아카이브에서 제외되었습니다.",
    export_complete_changed_attachments:
      "첨부 파일 {{ count }}개가 메시지와 함께 보낸 파일과 일치하지 않지만 이 보관 파일에는 포함되어 있습니다.",
    export_complete_errors_in_mbox_hint:
      "일부 메시지를 내보내지 못했습니다. 다시 시도하면 됩니다.",
    export_error_write_partial:
      "내보내기가 도중에 중단되었습니다. 파일에는 지금까지 내보낸 메시지가 들어 있습니다.",
    export_error_write_fatal:
      "선택한 위치에 쓰지 못해 내보내기가 중지되었습니다.",
    export_error_no_vault:
      "암호화 보관함이 잠겨 있습니다. 내보내려면 다시 로그인하세요.",
    export_error_no_messages_match: "선택한 조건에 맞는 메시지가 없습니다.",
    export_rate_limited_paused:
      "내보내기가 일시 중지되었습니다. 잠시 후 자동으로 재개됩니다.",
    search_placeholder: "설정 검색...",
    theme_sync_across_devices: "기기 간 테마 동기화",
    theme_sync_across_devices_description:
      "끄면 이 기기에서만 다른 테마를 쓸 수 있습니다.",
    hide_scrollbars: "스크롤 막대 숨기기",
    hide_scrollbars_description:
      "모든 기기에서 스크롤 막대를 숨깁니다. 목록과 메시지는 계속 스크롤할 수 있습니다.",
    product_updates: "제품 소식",
    product_updates_description:
      "Aster가 주요 업데이트를 출시하면 소식을 받습니다",
    product_updates_info:
      "보안 및 정책 공지는 이 설정이 꺼져 있어도 항상 전달됩니다. Aster는 이 메일을 열었는지 클릭했는지 기록하지 않습니다.",
    product_updates_turned_off:
      "제품 소식이 꺼져 있습니다. 여기에서 다시 켤 수 있습니다.",
    product_updates_save_failed:
      "제품 소식 설정을 저장하지 못했습니다. 다시 시도하세요.",
    special_offers: "특별 혜택",
    special_offers_description:
      "할인된 요금제 혜택을 앱에서 가끔 표시합니다. 끄면 혜택이 표시되지 않으며 혜택 결과에도 포함되지 않습니다.",
    special_offers_save_failed:
      "특별 혜택 설정을 저장하지 못했습니다. 다시 시도하세요.",
    criterion_passkey: "패스키 등록됨",
    criterion_recovery_codes: "복구 코드 저장됨",
    criterion_read_receipts_off: "읽음 확인 꺼짐",
    send_read_receipts_label: "읽음 확인 보내기",
    send_read_receipts_description:
      "보낸 사람에게 메시지를 언제 열었는지 알립니다.",
    alias_captcha_required: "별칭을 만들려면 캡차를 완료하세요.",
    attach_public_key_title: "모든 메일에 공개 키 첨부",
    attach_public_key_description: "보내는 주소의 키가 있으면 PGP 공개 키를 .asc 파일로 추가합니다. 예약 메일에는 포함되지 않습니다.",
    obscure_subject_title: "암호화 메일의 제목 숨기기",
    obscure_subject_description:
      "메시지가 암호화되면 보이는 제목을 점 세 개로 바꾸고, 실제 제목은 암호화된 부분에 담습니다",
    info_obscure_subject_title: "암호화 메일의 제목 숨기기",
    info_obscure_subject_description:
      "제목은 보통 암호화되지 않은 채 전달되므로 메일을 처리하는 누구나 읽을 수 있습니다. 이 설정을 켜면 암호화된 메시지는 제목 자리에 점 세 개를 넣어 전송되고, 실제 제목은 암호화된 부분에서 보호됩니다. 보호된 헤더를 지원하는 메일 앱을 쓰는 받는 사람은 실제 제목을 봅니다. 그렇지 않은 사람은 목록에서 점 세 개만 보고 메시지 맨 위에서 제목을 확인합니다. 이 절충을 받아들일 때만 켜세요.",
    browse_folder: "폴더 선택",
    money_back_guarantee: "30일 환불 보장",
    plan_every_plan_includes:
      "모든 요금제에 종단 간 암호화, 제로 액세스 저장소, 오픈 소스 앱이 포함됩니다.",
    cancel_anytime: "언제든지 해지 가능",
    billed_annually: "연간 청구",
    save_annually_hint: "연간 결제로 20% 절약",
    billing_checkout_cancelled:
      "결제를 취소했습니다. 청구된 금액은 없습니다. 설정에서 언제든 다시 시도할 수 있습니다.",
    upgrade_resume_title: "업그레이드를 완료하세요",
    upgrade_resume_description:
      "결제를 완료하기 전에 결제 페이지를 나갔습니다. 중단한 부분부터 이어서 진행할 수 있습니다.",
    referral_your_discount: "내 할인",
    referral_discount_active: "사용 가능",
    referral_discount_redeemed: "사용됨",
    referral_discount_expired: "만료됨",
    referral_discount_auto_apply:
      "결제 시 자동으로 적용되므로 따로 입력할 필요가 없습니다.",
    referral_discount_expires: "{{ date }}에 만료",
    invite_storage_line: "두 사람 모두 저장 공간 {{ amount }}을(를) 받습니다",
    invite_storage_note:
      "이 링크로 무료 계정을 만드세요. 계정을 사용하기 시작하면 두 계정 모두에 저장 공간이 지급됩니다.",
    invite_discount_note:
      "나중에 유료 요금제로 바꾸면 {{ percent }}% 할인도 받습니다.",
    invite_cta_create_account_storage: "무료 계정 만들기",
    invite_friends: "친구 초대",
    invite_sidebar_earned: "{{ amount }} 획득",
    referral_storage_headline:
      "친구가 가입할 때마다 저장 공간 {{ amount }}을(를) 받으세요",
    referral_storage_subhead:
      "친구도 {{ amount }}을(를) 받습니다. 친구가 계정을 사용하기 시작하면 지급되며 최대 {{ max }}까지입니다.",
    referral_storage_earned_badge: "{{ amount }} 획득",
    referral_active_referrals: "활성",
    referral_share_button: "초대 공유",
    referral_show_qr: "QR 코드 보기",
    referral_hide_qr: "QR 코드 숨기기",
    referral_qr_hint: "휴대폰 카메라를 이 코드에 비추면 초대가 열립니다.",
    referral_qr_alt: "Aster Mail 초대 링크 QR 코드",
    referral_share_title: "Aster Mail에서 함께해요",
    referral_share_message:
      "저는 종단 간 암호화 메일을 쓰려고 Aster Mail을 사용합니다. 제 링크로 가입하면 두 사람 모두 저장 공간 {{ amount }}을(를) 받습니다.",
    referral_shared: "초대를 공유했습니다",
    referral_message_copied: "초대 메시지를 복사했습니다",
    referral_bonus_gauge_label: "획득한 저장 공간",
    referral_bonus_max: "최대: {{ value }}",
    referral_status_active: "활성",
    referral_email_all_contacts_hint:
      "주소록의 모든 연락처에 메시지를 한 통씩 보냅니다.",
    referral_claim_title: "초대를 받으셨나요?",
    referral_claim_description:
      "초대에 있는 코드를 입력하면 두 사람 모두 저장 공간 {{ amount }}을(를) 받습니다. {{ date }}까지 추가할 수 있습니다.",
    referral_claim_placeholder: "초대 코드",
    referral_claim_button: "코드 추가",
    referral_claim_success:
      "초대를 추가했습니다. Aster Mail을 며칠 사용하면 저장 공간이 지급됩니다.",
    referral_claim_invalid: "유효하지 않은 초대 코드입니다.",
    referral_commission_headline: "친구가 결제할 때마다 {{ percent }}% 적립",
    referral_commission_subhead:
      "링크를 공유하세요. 친구가 구독하면 구독이 유지되는 동안 결제 금액의 일부를 받습니다.",
    referral_step_earn_commission:
      "친구가 구독하면 결제할 때마다 {{ percent }}%를 받습니다.",
    referral_share_message_plain:
      "저는 종단 간 암호화 이메일 Aster Mail을 사용합니다. 제 링크로 가입하세요.",
    referral_email_body_plain:
      "안녕하세요.\n\n한동안 Aster Mail을 쓰고 있는데 아주 마음에 듭니다. 메일이 본인만 가진 키로 암호화되어 저장되기 때문에 서비스를 운영하는 쪽도 메일함을 읽을 수 없습니다.\n\n한번 써보고 싶다면 제 초대 링크입니다.\n\n{{ referral_link }}\n\n감사합니다",
    referral_claim_window_closed:
      "이 계정에 초대 코드를 추가할 수 있는 기간이 끝났습니다.",
    referral_claim_already: "이 계정에는 이미 초대가 등록되어 있습니다.",
    referral_claim_self: "자신의 초대 코드는 사용할 수 없습니다.",
    domain_purchase_not_released:
      "도메인 구매는 아직 제공되지 않습니다. 향후 업데이트에서 제공될 예정입니다.",
    domain_step_ownership_title: "이 도메인의 소유자임을 증명하세요",
    domain_step_mx_title: "내 도메인으로 메일 받기",
    domain_step_spf_title: "Aster가 나를 대신해 메일을 보내도록 허용",
    domain_step_dkim_title: "보내는 메일에 서명하기",
    domain_step_dmarc_title: "다른 사람이 나를 사칭하지 못하게 하기",
    domain_step_tlsrpt_title: "암호화 실패 보고서 받기",
    domain_health_ok_title: "{{domain}}이(가) 정상 작동합니다",
    domain_connect_field_type: "유형",
    domain_connect_host_blank: "비워 두거나 @ 입력",
    domain_connect_at_hint:
      "@는 {{domain}} 자체를 뜻합니다. DNS 호스트가 @를 받지 않으면 이 필드를 비워 두세요.",
    domain_connect_status_found: "찾음",
    domain_connect_record_found: "레코드를 찾았습니다",
    domain_connect_moving_next: "다음 단계로 이동합니다",
    domain_connect_not_found_title: "아직 찾을 수 없음",
    domain_connect_not_found_body:
      "DNS 변경 사항이 반영되기까지 몇 분 정도 걸릴 수 있습니다. 잠시 후 다시 확인하세요.",
    domain_connect_progress: "{{verified}} of {{total}} records verified.",
    domain_connect_using_domain: "Aster는 {{domain}}을(를) 사용합니다",
    domain_connect_howto_signin:
      "도메인의 DNS를 관리하는 곳에 로그인하세요. 보통 도메인을 구입한 회사입니다.",
    domain_connect_howto_open: "DNS 설정을 열고 새 레코드를 추가하세요.",
    domain_connect_howto_fill:
      "레코드 유형으로 {{type}}을(를) 선택한 다음 위의 호스트 이름과 값을 해당 필드에 복사하세요.",
    domain_connect_howto_fill_mx:
      "레코드 유형으로 MX를 선택한 다음 위의 호스트 이름, 우선순위, 메일 서버를 해당 필드에 복사하세요.",
    domain_connect_howto_save: "레코드를 저장한 다음 지금 확인을 클릭하세요.",
    domain_connect_ownership_description:
      "Aster가 도메인 소유를 확인할 수 있도록 이 TXT 레코드를 추가하세요. 이 레코드가 확인되면 나머지 레코드를 확인합니다.",
    domain_connect_status_missing: "아직 찾지 못함",
    domain_connect_status_checking: "확인 중",
    domain_connect_status_waiting: "아직 확인 안 됨",
    domain_connect_how_to: "추가 방법",
    domain_connect_intro:
      "보유한 도메인을 이메일 주소에 사용하세요. 다음으로 DNS 레코드 몇 개를 추가하면 Aster가 확인합니다.",
    domain_connect_no_domain: "도메인이 없으신가요?",
    domain_connect_buy_link: "Aster에서 구입",
    domain_connect_title: "{{domain}} 연결",
    domain_connect_done_title: "{{domain}}이(가) 연결됨",
    domain_connect_done_body:
      "도메인이 준비되었습니다. 이제 이 도메인을 사용하는 주소를 만들 수 있습니다.",
    domain_connect_saved_note: "필수 레코드가 모두 있습니다.",
    domain_connect_finish_later: "나중에 완료",
    domain_connect_check_now: "지금 확인",
    domain_health_ok_body:
      "이 도메인으로 메일을 주고받을 수 있으며, 메시지가 서명되어 받은편지함에 도착합니다.",
    domain_health_warning_title:
      "메일은 작동하지만 스팸으로 분류될 수 있습니다",
    domain_health_warning_body:
      "이 도메인으로 메일을 받고 있습니다. 아래 항목을 완료하면 보내는 메일도 신뢰받습니다.",
    domain_health_critical_title: "메일을 받지 못하고 있습니다",
    domain_health_critical_body:
      "이 도메인으로 보낸 메일이 Aster에 도착하지 않습니다. 아래 항목을 고치면 몇 분 안에 수신이 재개됩니다.",
    domain_health_unknown_title: "DNS를 읽지 못했습니다",
    domain_health_unknown_body:
      "보통 레코드가 최근에 변경되어 아직 전파되지 않았다는 뜻입니다. Aster가 계속 확인합니다.",
    domain_health_recheck: "지금 확인",
    domain_health_checking: "확인 중",
    domain_health_last_checked: "마지막 확인: {{when}}",
    domain_health_auto_checking: "몇 초마다 자동으로 다시 확인합니다",
    domain_check_mx_label: "메일 수신",
    domain_check_spf_label: "보내기 권한",
    domain_check_dkim_label: "메시지 서명",
    domain_check_dmarc_label: "사칭 방지",
    domain_check_mx_pass:
      "이 도메인으로 보낸 메일이 Aster 받은편지함에 도착합니다.",
    domain_check_spf_pass:
      "다른 제공업체가 Aster가 대신 보내는 메일을 수락합니다.",
    domain_check_dkim_pass: "보내는 메일이 서명되어 위조로 간주되지 않습니다.",
    domain_check_dmarc_pass:
      "다른 사람이 내 도메인인 척 메일을 보낼 수 없습니다.",
    domain_check_unknown:
      "아직 이 레코드를 읽지 못했습니다. 계속 확인 중입니다.",
    domain_check_generic_failure:
      "이 레코드가 아직 올바르게 설정되지 않았습니다. 아래 레코드를 추가하면 해결됩니다.",
    domain_reason_mx_missing:
      "아직 아무도 메일을 보낼 수 없습니다. 도메인에 메일 경로가 없어 메시지가 보낸 사람에게 반송됩니다.",
    domain_reason_mx_points_elsewhere:
      "메일이 Aster가 아니라 이전 제공업체로 갑니다. 기존 MX 레코드를 삭제하면 이 편지함으로 도착합니다.",
    domain_reason_mx_shared:
      "이 MX 레코드의 우선순위가 Aster와 같거나 더 높아서 일부 메일이 Aster 대신 {{detail}}(으)로 전달될 수 있습니다. 모든 메일이 이 받은편지함에 도착하도록 해당 레코드를 삭제하세요.",
    domain_reason_spf_missing:
      "Aster가 대신 보낼 수 있다는 표시가 없어, 보내는 메일이 거부되거나 스팸으로 표시될 수 있습니다.",
    domain_reason_spf_missing_include:
      "도메인에 SPF 레코드가 있지만 Aster가 포함되어 있지 않습니다. Aster를 추가하지 않으면 보내는 메일이 거부될 수 있습니다.",
    domain_reason_spf_duplicate_records:
      "SPF 레코드가 두 개 이상입니다. 제공업체는 모두 무시하므로 하나의 레코드로 합치세요.",
    domain_reason_dkim_missing_or_stale:
      "보내는 메일에 서명이 없어 위조처럼 보입니다. 서명 레코드를 추가하면 신뢰받습니다.",
    domain_hint_dkim_truncated:
      "DKIM 레코드가 잘려 있습니다. DNS 호스트가 값을 255자로 제한하면 이런 일이 생깁니다. 전체 값을 붙여 넣거나 더 짧은 키를 사용하세요.",
    domain_hint_dkim_quoted:
      "DKIM 레코드에 따옴표가 들어 있습니다. 따옴표를 지우고 값을 한 줄로 붙여 넣으세요.",
    domain_hint_dkim_other_key:
      "DKIM 레코드에 다른 키가 들어 있습니다. 값을 여기에 표시된 값으로 바꾸세요.",
    domain_reason_dmarc_missing:
      "누구나 내 도메인인 척 메일을 보낼 수 있습니다. 위 두 항목이 작동하면 이 레코드를 추가하세요.",
    domain_fix_show_record: "추가할 레코드 보기",
    domain_fix_hide_record: "레코드 숨기기",
    domain_provider_detected: "DNS는 {{provider}}에서 관리합니다",
    domain_provider_open: "{{provider}} 열기",
    crypto_rate_notice:
      "코인을 선택하면 환율을 고정하고 보내야 할 정확한 금액을 알려드립니다. 환율은 모든 네트워크에서 60분 동안 유지됩니다. 직접 결제를 보내기 전까지는 아무것도 청구되지 않습니다.",
    crypto_exchange_warning:
      "직접 관리하는 지갑에서 결제하세요. 거래소나 스왑 서비스에서 자금을 보내면 본인 소유가 아닌 주소에서 결제가 도착하므로 결제 처리업체가 주문과 대조할 수 없습니다. 결제 페이지에 표시된 시간 안에 결제를 완료하세요.",
    crypto_energy_toggle: "이 네트워크들의 에너지 사용량",
    crypto_energy_btc:
      "비트코인: 거래당 약 700~1,400kWh로 추정됩니다. 출처: Cambridge Bitcoin Electricity Consumption Index, 2026.",
    crypto_energy_eth:
      "이더리움: 거래당 약 0.01~0.05kWh로 추정되며, Base처럼 이더리움에서 정산하는 네트워크는 이보다 더 적습니다. 출처: Ethereum Foundation, CCRI 인용, 2026.",
    crypto_energy_l2:
      "Base처럼 거래를 묶어 이더리움에서 한꺼번에 정산하는 네트워크는 이더리움 메인넷 거래보다 훨씬 적게 소비합니다. 하나의 수치를 제시할 만한 1차 출처가 없어 수치는 공개하지 않습니다.",
    crypto_energy_xmr:
      "모네로: 작업 증명 방식이며 범용 프로세서로 채굴합니다. 신뢰할 만한 최신 수치를 찾지 못해 공개하지 않습니다.",
    crypto_energy_caveat:
      "모두 제3자의 추정치이며 저희가 측정한 값이 아니고, 거래당 수치에는 이견이 있습니다. 저희는 어떤 결제 수단에 대해서도 환경 관련 주장을 하지 않습니다.",
    crypto_native_rate_label: "환율",
    crypto_native_last_checked_label: "마지막 확인",
    crypto_native_rate_value: "적용 환율: 1 {{coin}} = {{rate}}",
    crypto_native_commit_notice:
      "코인을 선택하면 환율이 고정됩니다. 그 다음 본인 지갑에서 직접 결제를 보내세요.",
    feature_1000_emails: "메일 1,000통",
    fam_kids_tab: "자녀",
    fam_kids_title: "자녀용 예약 주소",
    fam_kids_subtitle:
      "지금 자녀용 주소를 확보해 두고, 나중에 자녀가 직접 비밀번호를 만들어 설정을 마치게 하세요.",
    fam_kids_seats_used: "가족 좌석 {{max}}개 중 {{used}}개 사용 중",
    fam_kids_reserve_btn: "주소 예약하기",
    fam_kids_seats_full:
      "가족 그룹이 가득 찼습니다. 다른 주소를 예약하려면 좌석을 비우세요.",
    fam_kids_empty: "아직 예약된 주소가 없습니다.",
    fam_kids_username_label: "주소",
    fam_kids_username_ph: "자녀의 사용자 이름",
    fam_kids_info_title: "예약한 자녀 주소",
    fam_kids_info_desc:
      "주소는 자녀를 위해 확보되며 다른 사람은 사용할 수 없습니다. 나중에 자녀 또는 보호자가 비공개 비밀번호로 설정을 마칩니다. 그러면 가족에 자동으로 참여하는 실제 제로 액세스 계정이 만들어집니다.",
    fam_kids_nickname_label: "별명(선택)",
    fam_kids_nickname_ph: "예: 민준",
    fam_kids_storage_label: "이 주소의 저장 공간",
    fam_kids_checking: "사용 가능 여부 확인 중...",
    fam_kids_available: "사용 가능",
    fam_kids_taken: "이미 사용 중",
    fam_kids_reserved_taken: "이미 예약됨",
    fam_kids_invalid: "올바른 사용자 이름이 아닙니다",
    fam_kids_consent_label:
      "저는 이 아동의 부모 또는 법정 대리인이며 계정 생성에 동의합니다.",
    fam_kids_consent_required: "계속하려면 보호자 동의를 확인하세요.",
    fam_kids_link_hint:
      "이 링크가 있으면 누구나 이 주소를 설정할 수 있습니다. 자녀에게만 공유하고, 유출되면 새로 만드세요.",
    fam_kids_create: "예약",
    fam_kids_creating: "예약하는 중...",
    fam_kids_cancel: "취소",
    fam_kids_created: "주소를 예약했습니다 · 링크를 복사했습니다",
    fam_kids_address_reserved: "주소를 예약했습니다",
    fam_kids_create_failed: "해당 주소를 예약하지 못했습니다. 다시 시도하세요.",
    fam_kids_copy_link: "설정 링크 복사",
    fam_kids_link_copied: "설정 링크를 복사했습니다",
    fam_kids_regenerate: "링크 다시 만들기",
    fam_kids_regenerated: "새 링크를 만들었습니다",
    fam_kids_setup_now: "지금 설정",
    fam_kids_release: "해제",
    fam_kids_released: "예약을 해제했습니다",
    fam_kids_release_confirm:
      "이 예약 주소를 해제할까요? 다시 누구나 사용할 수 있게 됩니다.",
    fam_kids_status_reserved: "예약됨",
    fam_kids_status_claimed: "활성",
    fam_kids_claimed_active: "계정을 설정하고 가족에 참여했습니다",
    fam_kids_load_failed: "예약을 불러오지 못했습니다. 다시 시도하세요.",
    fam_kids_claim_setup_for: "{{address}} 설정 중",
    fam_kids_claim_intro: "비밀번호를 정해 이 가족 주소 설정을 마치세요.",
    fam_kids_claim_invalid_title: "이 링크는 더 이상 유효하지 않습니다",
    fam_kids_claim_invalid_body:
      "이 링크는 만료되었거나 이미 사용되었거나 취소되었습니다. 가족 관리자에게 새 링크를 요청하세요.",
    fam_kids_claim_signed_in_title: "다른 계정에 로그인되어 있습니다",
    fam_kids_claim_signed_in_body:
      "이 링크는 새 자녀 계정을 설정합니다. 시크릿 창에서 열거나 링크를 복사해 자녀 기기에서 사용하세요.",
    fam_kids_release_modal_title: "이 주소를 해제할까요?",
    fam_kids_release_modal_body:
      "{{address}}는 누구나 등록할 수 있게 됩니다. 되돌릴 수 없습니다.",
    fam_kids_release_btn: "해제",
    fam_org_event_address_reserved: "주소 예약됨",
    fam_org_event_reservation_released: "예약 해제됨",
    fam_org_event_shared_mailbox_created: "공유 사서함 생성됨",
    fam_org_event_shared_mailbox_deleted: "공유 사서함 삭제됨",
    fam_org_event_shared_mailbox_grant_added: "공유 사서함 접근 권한 부여됨",
    fam_org_event_shared_mailbox_grant_revoked: "공유 사서함 접근 권한 해제됨",
    fam_org_event_shared_mailbox_rotated: "공유 사서함 키 교체됨",
    fam_org_event_consent_request_created: "동의 요청됨",
    fam_org_event_consent_declined: "동의 거절됨",
    fam_org_event_consent_all_accepted: "동의 완료됨",
    fam_org_activity_address_reserved:
      "{{actor}}님이 자녀용 주소를 예약했습니다",
    fam_org_activity_reservation_released:
      "{{actor}}님이 예약 주소를 해제했습니다",
    fam_org_activity_shared_mailbox_created:
      "{{actor}}님이 공유 사서함을 만들었습니다",
    fam_org_activity_shared_mailbox_deleted:
      "{{actor}}님이 공유 사서함을 삭제했습니다",
    fam_org_activity_shared_mailbox_grant_added:
      "{{actor}}님이 공유 사서함 접근 권한을 부여했습니다",
    fam_org_activity_shared_mailbox_grant_revoked:
      "{{actor}}님이 공유 사서함 접근 권한을 해제했습니다",
    fam_org_activity_shared_mailbox_rotated:
      "{{actor}}님이 공유 사서함 키를 교체했습니다",
    fam_org_activity_group_member_added:
      "{{actor}}님이 {{target}}님을 그룹에 추가했습니다",
    fam_org_activity_group_member_added_generic:
      "{{actor}}님이 그룹에 구성원을 추가했습니다",
    fam_org_activity_group_member_removed:
      "{{actor}}님이 {{target}}님을 그룹에서 제외했습니다",
    fam_org_activity_group_member_removed_generic:
      "{{actor}}님이 그룹에서 구성원을 제외했습니다",
    fam_org_activity_consent_request_created:
      "{{actor}}님이 동의를 요청했습니다",
    fam_org_activity_consent_declined: "{{actor}}님이 동의 요청을 거절했습니다",
    fam_org_activity_consent_all_accepted: "모두가 동의 요청을 수락했습니다",
    color_theme_pink: "핑크",
    color_theme_emerald: "에메랄드",
    color_theme_black: "블랙",
    sign_out_everywhere_success_other:
      "다른 세션 {{count}}개에서 로그아웃했습니다",
    deleted_emails_count_other: "메일 {{count}}개를 삭제했습니다",
    external_account_count_other: "외부 계정 {{count}}개",
    email_count_other: "메일 {{count}}개",
    allowed_senders_count_other: "허용된 발신자 {{count}}명",
    blocked_senders_count_other: "차단된 발신자 {{count}}명",
    plan_domains_count_other: "도메인 {{count}}개",
    forwarding_rules_count_other: "전달 규칙 {{count}}개",
    export_complete_errors_other: "메시지 {{count}}개를 내보내지 못했습니다.",
    export_complete_skipped_undecryptable_other:
      "메시지 {{count}}개를 복호화하지 못해 이 보관 파일에서 제외했습니다.",
    export_complete_skipped_attachments_other:
      "첨부 파일 {{count}}개를 복호화하지 못해 이 보관 파일에서 제외했습니다.",
    export_complete_changed_attachments_other:
      "첨부 파일 {{count}}개가 메시지와 함께 보낸 파일과 일치하지 않지만 이 보관 파일에는 포함되어 있습니다.",
    fam_consent_body_other:
      "이 변경은 가족 요금제 전체에 해당합니다. 구성원 {{count}}명에게 동의 요청이 전송됩니다. 모든 구성원이 수락해야 변경이 적용됩니다.",
    purge_confirm_message_other:
      "{{email}}에서 가져온 메일 {{count}}개를 모두 영구 삭제합니다. 이 작업은 되돌릴 수 없습니다.",
    alias_export_summary_other: "{{files}}에 걸쳐 항목 {{count}}개.",
    app_lock_attempts_remaining_other: "{{count}}회 남음",
    vacation_reply_count: "답장 {{count}}개를 보냈습니다",
    vacation_n_replies_sent_other: "답장 {{count}}개를 보냈습니다",
    dev_databases_count: "데이터베이스 {{count}}개",
    fam_org_activity_events_other: "이벤트 {{count}}개",
    family_activity_events_other: "이벤트 {{count}}개",
    fam_org_2fa_banner_other:
      "구성원 {{count}}명이 2단계 인증을 사용하지 않습니다",
    family_security_warning_2fa_other:
      "구성원 {{count}}명이 2단계 인증을 사용하지 않습니다",
    fam_org_sec_session_count_other: "활성 세션 {{count}}개",
    fam_org_stat_seats_available_other: "사용 가능한 좌석 {{count}}개",
    fam_org_members_count_other:
      "좌석 {{max}}개 중 {{used}}개 사용 중 · 사용 가능 {{count}}개",
    account_enabled_tooltip: "이 계정은 동기화되고 있습니다.",
    account_pause_tooltip: "동기화 일시 정지",
    account_paused_tooltip: "이 계정의 동기화가 일시 정지되었습니다.",
    category_info_newsletters: "구독 중인 소식과 메일링 리스트입니다.",
    category_info_transactions:
      "스토어와 서비스에서 온 주문, 결제, 영수증입니다.",
    gmail_app_password_notice:
      "이 제공업체는 앱 비밀번호를 요구합니다. 일반 계정 비밀번호는 사용할 수 없습니다.",
    gmail_sync_intro:
      "Aster는 보관처리된 메일, 보낸 메일, 라벨을 포함한 모든 메일을 가져옵니다. 연결하려면 앱 비밀번호를 만들어 Aster에 붙여 넣습니다.",
    gmail_sync_note_unavailable:
      "앱 비밀번호가 보이지 않으면 2단계 인증을 켠 후 다시 확인하세요. 보안 키만 사용하는 계정, 고급 보호 프로그램에 등록된 계정, 일부 직장 또는 학교 계정에서는 앱 비밀번호를 사용할 수 없습니다.",
    gmail_sync_setup_button: "단계 보기",
    gmail_sync_step_1: "2단계 인증이 꺼져 있으면 계정에서 켭니다.",
    gmail_sync_step_2: "앱 비밀번호를 만들어 복사합니다.",
    gmail_wizard_app_password_error_body:
      "일반 계정 비밀번호는 여기서 작동하지 않습니다. 2단계 인증을 켜고 앱 비밀번호를 만든 다음 위에 붙여넣으세요.",
    gmail_wizard_app_password_error_title: "이 비밀번호는 사용할 수 없습니다",
    gmail_wizard_step_1_body:
      "앱 비밀번호를 만들려면 계정에서 2단계 인증이 켜져 있어야 합니다. 이미 켜져 있으면 다음 단계로 이동합니다.",
    gmail_wizard_step_1_title: "2단계 인증을 켭니다",
    gmail_wizard_step_2_body:
      "'앱 비밀번호' 페이지에서 Aster 같은 이름을 입력하고 '만들기'를 클릭합니다. 표시되는 16자리 비밀번호는 한 번만 표시되므로 복사해 둡니다.",
    gmail_wizard_step_4_body: "앱 비밀번호를 만든 계정의 주소를 사용합니다.",
    gmail_wizard_step_3_labels_action: "라벨 설정 열기",
    gmail_wizard_step_3_imap_action: "IMAP 설정 열기",
    gmail_wizard_step_5_title: "앱 비밀번호를 붙여 넣습니다",
    gmail_wizard_step_5_body:
      "앱 비밀번호를 아래에 붙여 넣습니다. 공백은 있어도 없어도 됩니다. Aster는 비밀번호를 암호화해 저장하고 이 메일함을 동기화할 때만 사용합니다.",
    gmail_wizard_import_note:
      "Aster는 보관처리된 메일, 보낸 메일, 라벨을 포함한 모든 메일을 가져옵니다. 메일함이 크면 며칠이 걸릴 수 있으며, 그동안에도 Aster를 계속 사용할 수 있습니다.",
    gmail_wizard_title: "메일함 연결하기",
    last_sync_tooltip: "이 계정을 마지막으로 동기화한 시간",
    protocol_desc_imap:
      "새 메일과 폴더를 가져옵니다. 변경 사항은 반영되지 않습니다.",
    protocol_desc_pop3: "받은편지함의 새 메일만 가져옵니다.",
    protocol_tooltip_imap:
      "Aster는 이 계정에서 새 메일과 폴더를 가져옵니다. 삭제 등의 변경 사항은 어느 쪽으로도 반영되지 않습니다.",
    protocol_tooltip_jmap:
      "JMAP은 아직 지원하는 제공업체가 적은 최신 동기화 프로토콜입니다.",
    protocol_tooltip_pop3:
      "Aster는 이 계정의 받은편지함에서 새 메일만 가져옵니다. 삭제 등의 변경 사항은 어느 쪽으로도 반영되지 않습니다.",
    show_side_panel_description:
      "연락처와 기타 도구를 메일 옆 패널에 표시합니다.",
    sidebar_layout: "사이드바 레이아웃",
    sidebar_layout_description:
      "사이드바 섹션의 순서와 표시할 섹션을 선택합니다.",
    reset_sidebar_layout: "레이아웃 재설정",
    sidebar_mail_section_description:
      "받은편지함은 항상 사이드바에 표시됩니다.",
    sidebar_mail_items: "메일 항목",
    sidebar_mail_items_description: "메일 섹션에 표시할 편지함을 선택합니다.",
    sidebar_show_all_folders: "모든 폴더 표시",
    sidebar_show_all_folders_description:
      "사이드바에 처음 5개만이 아니라 모든 폴더를 표시합니다.",
    sidebar_spam_unread_count: "스팸에 읽지 않은 메일 수 표시",
    sidebar_spam_unread_count_description: "스팸에 읽지 않은 메시지가 몇 개인지 표시하여 그곳에 들어간 실제 메일을 놓치지 않게 합니다.",
    sidebar_label_unread_count: "라벨에 읽지 않은 메일 수 표시",
    sidebar_label_unread_count_description:
      "라벨마다 읽지 않은 대화가 몇 개인지 표시합니다.",
    sidebar_move_section_up: "{{name}} 위로 이동",
    sidebar_move_section_down: "{{name}} 아래로 이동",
    screener_tab: "발신자 확인",
    screener_title: "발신자 확인",
    screener_description:
      "처음 메일을 보낸 사람의 메일을 결정할 때까지 보류합니다.",
    screener_hold: "새 발신자의 메일 보류",
    screener_hold_description:
      "이미 메일함에 있는 사람의 메일은 계속 받습니다.",
    screener_scope: "확인할 받는 주소",
    screener_scope_description:
      "발신자 고정을 쓰는 별칭은 제외됩니다. 고정 설정이 이미 누가 보낼 수 있는지 정하기 때문입니다.",
    screener_scope_all: "모든 주소",
    screener_scope_some: "일부 주소만",
    screener_scope_pinned:
      "발신자 고정이 이 별칭에 누가 보낼 수 있는지 이미 정합니다",
    screener_scope_none: "주소를 하나 이상 선택하거나 모두 확인하세요.",
    screener_undecided: "결정하지 않으면",
    screener_undecided_description:
      "결정하지 않은 발신자의 메일을 어떻게 할지 정합니다.",
    screener_undecided_keep: "계속 기다리기",
    screener_undecided_30: "30일 후 삭제",
    screener_undecided_90: "90일 후 삭제",
    screener_notify: "새 발신자 알림",
    screener_notify_description: "새로운 사람이 기다리면 알림을 받습니다.",
    screener_bypass_title: "묻지 않고 통과",
    screener_bypass_description:
      "이 사람들의 메일은 발신자 확인을 거치지 않습니다.",
    screener_bypass_contacts: "연락처에 있는 사람",
    screener_bypass_contacts_description:
      "기기에서 확인합니다. 연락처는 기기 밖으로 나가지 않습니다.",
    screener_bypass_sent_to: "내가 메일을 보낸 사람",
    screener_bypass_replies: "내가 보낸 메일에 대한 답장",
    screener_bypass_allowlist: "허용 목록의 발신자",
    screener_decisions_title: "내 결정",
    screener_decisions_description:
      "허용하거나 차단한 사람에 대한 결정을 바꿀 수 있습니다.",
    screener_decisions_search: "발신자 검색...",
    screener_decisions_empty: "아직 결정한 발신자가 없습니다.",
    screener_decisions_no_match: "검색과 일치하는 발신자가 없습니다.",
    screener_decision_let_in: "허용됨",
    screener_decision_block: "완전히 차단됨",
    screener_decision_spam: "스팸으로 보냄",
    screener_decision_label: "{{email}}에 대한 결정",
    screener_decisions_more: "더 보기",
    screener_decisions_failed: "결정을 불러오지 못했습니다.",
    screener_decision_changed: "결정이 업데이트되었습니다",
    screener_footer:
      "허용한 발신자도 스팸 필터는 계속 거칩니다. 차단한 발신자는 차단됨에도 표시됩니다.",
    screener_settings_failed: "발신자 확인 설정을 불러오지 못했습니다.",
  },
  mail: {
    move_to_to_field: "받는 사람으로 이동",
    move_to_cc_field: "참조로 이동",
    move_to_bcc_field: "숨은 참조로 이동",
    recipient_options: "{email} 옵션",
    edit_recipient_address: "받는 사람 주소 편집",
    remove_recipient: "{email} 삭제",
    resize_reading_pane: "읽기 창 크기 조정",
    image_size_prompt_title: "이 메시지의 이미지 크기를 줄일까요?",
    image_size_prompt_description:
      "작은 이미지는 더 빠르게 전송되며 다른 이메일 제공업체의 크기 제한을 넘지 않습니다. 원본 크기는 모든 세부 정보를 유지합니다.",
    image_size_reduce: "이미지 크기 줄이기",
    image_size_original: "원본 크기 유지",
    link_menu_open: "링크 열기",
    link_menu_copy: "링크 복사",
    image_viewer_title: "이미지",
    image_menu_view: "이미지 보기",
    image_menu_copy_link: "링크 주소 복사",
    image_menu_copy: "이미지 복사",
    image_menu_save: "이미지 저장",
    image_copied: "이미지를 클립보드에 복사했습니다",
    image_copy_failed: "이미지를 복사하지 못했습니다. 다시 시도하세요.",
    image_save_failed: "이미지를 저장하지 못했습니다. 다시 시도하세요.",
    alias_view_sent: "보낸 메일 보기",
    alias_direction_label: "이메일 방향",
    alias_direction_all: "전체",
    alias_direction_received: "받은 이메일",
    alias_direction_sent: "보낸 이메일",
    alias_sent_indexing: "이전에 보낸 이메일을 아직 색인하고 있습니다.",
    bulk_archive_title_one: "메일 1개를 보관할까요?",
    bulk_delete_title_one: "메일 1개를 완전히 삭제할까요?",
    bulk_spam_title_one: "메일 1개를 스팸으로 신고할까요?",
    bulk_trash_title_one: "메일 1개를 휴지통으로 옮길까요?",
    more_folders_count_one: "폴더 {{count}}개 더",
    move_n_conversations_one: "{{count}}개 대화 이동",
    param_removed_from_n_links_one:
      "링크 {{count}}개에서 {{param}}을(를) 제거했습니다",
    sender_rule_confirm: "규칙 만들기",
    sender_rule_name: "{{sender}}을(를) {{category}}(으)로",
    sender_identity_rotated:
      "이 발신자의 암호화 ID가 마지막으로 메시지를 주고받은 이후 변경되었습니다. 예상하지 못한 변경이라면 다른 방법으로 상대방에게 확인하세요.",
    sender_identity_downgraded:
      "이 발신자의 메시지에 더 이상 양자 내성 보호가 적용되지 않습니다. 예상하지 못한 변경이라면 다른 방법으로 상대방에게 확인하세요.",
    accept_handshake_change: "변경 수락",
    accept_handshake_change_failed:
      "변경 사항을 저장하지 못했습니다. 다시 시도하려면 변경 수락을 선택하세요.",
    recipient_handshake_lowered:
      "{{email}}님이 이전 암호화 버전으로 전환했습니다. Aster Bridge 같은 앱을 추가하면 이렇게 됩니다. 메시지는 계속 종단 간 암호화되며 양자 내성 보호도 유지됩니다. 예상하지 못한 변경이라면 다른 방법으로 상대방에게 확인하세요.",
    recipient_handshake_unsigned:
      "Aster에서 {{email}}의 키에 있는 계정 서명을 확인할 수 없습니다. 민감한 내용을 보내기 전에 다른 방법으로 상대방의 신원을 확인하세요.",
    recipient_handshake_older_opening:
      "{{email}}님의 메시지가 이전 암호화 버전을 사용했습니다. Aster Bridge 같은 앱에서 보내면 이렇게 됩니다. 주고받는 메시지는 계속 종단 간 암호화되며 양자 내성 보호도 유지됩니다. 예상하지 못한 변경이라면 다른 방법으로 상대방에게 확인하세요.",
    recipient_lane_key_missing:
      "Aster에서 {{email}}의 현재 복구 키를 찾을 수 없어, 이 사람에게 보내는 메시지에 복구 사본이 포함되지 않습니다. 메시지는 계속 종단 간 암호화됩니다. 예상하지 못한 일이라면 다른 방법으로 확인하세요.",
    recipient_identity_downgraded:
      "{{email}}에게 보내는 메시지에 더 이상 양자 내성 보호가 적용되지 않습니다. 예상하지 못한 변경이라면 다른 방법으로 상대방에게 확인하세요.",
    sender_identity_unreadable:
      "이 기기에서 이 발신자의 저장된 암호화 키를 읽을 수 없어 이 메시지를 확인할 수 없습니다. 메시지를 다시 확인하려면 다른 방법으로 상대방에게 키를 확인한 다음 새 키 신뢰를 선택하세요.",
    repeated_delivery:
      "이 메시지가 두 번 이상 도착했습니다. 두 번째 사본을 예상하지 못했다면 다른 방법으로 발신자에게 확인하세요.",
    sender_identity_unverified:
      "이 메시지가 이 발신자에게서 왔는지 확인할 수 없습니다. 예상하지 못한 메시지라면 다른 방법으로 상대방에게 확인하세요.",
    sender_identity_mismatch:
      "이 메시지는 이 발신자가 게시한 키와 일치하지 않는 키로 암호화되었습니다. 다른 방법으로 상대방의 키를 확인하기 전까지 이 메시지를 신뢰하지 마세요.",
    recipient_identity_changed:
      "{{email}}의 암호화 키가 변경되었습니다. 예상하지 못한 변경이라면 민감한 정보를 보내기 전에 다른 방법으로 상대방에게 확인하세요.",
    message_password_requirements:
      "12자 이상을 사용하고 숫자, 기호 또는 대문자와 소문자를 모두 포함하세요.",
    recipient_identity_unconfirmed:
      "이 기기에서 {{email}}의 암호화 키를 아직 확인하지 않았습니다. 언제든지 확인할 수 있습니다.",
    recipient_identity_untrusted:
      "{{email}}의 암호화 키가 변경되었으며 새 키를 확인할 수 없습니다. 이 주소로 보내려면 다른 방법으로 상대방에게 변경 사항을 확인한 다음 새 키 신뢰를 선택하세요.",
    recipient_identity_unverifiable:
      "{{email}} 님의 게시된 키가 서명 확인을 통과하지 못해 사용할 수 없습니다. 나중에 다시 시도하세요. 문제가 계속되면 다른 방법으로 연락하세요.",
    recipient_identity_retired:
      "{{email}}에 제공된 암호화 키는 교체된 이전 키이므로 신뢰할 수 없습니다. 이 주소로 보내려면 다른 방법으로 현재 키를 확인하세요.",
    sender_identity_retired:
      "이 발신자의 암호화 키는 교체된 이전 키이므로 신뢰할 수 없습니다. 다른 방법으로 현재 키를 확인하세요.",
    trust_new_key: "새 키 신뢰",
    trust_new_key_failed:
      "암호화 키가 변경되었거나 확인할 수 없어 신뢰하지 않았습니다. 현재 키를 검토하려면 다시 시도하세요.",
    load_all_thread_messages: "모든 메시지 불러오기",
    move_to_category: "카테고리로 이동",
    menu_applies_to_selection: "선택한 {count}개에 적용",
    menu_applies_to_all: "전체 {count}개 메일에 적용",
    moved_to_category: "카테고리로 이동됨",
    drop_to_move_here: "여기에 놓아 이동",
    tab_new_count: "신규",
    tab_unread_count: "읽지 않음 {{count}}개",
    category_empty_primary_title: "받은편지함에 아무것도 없습니다",
    category_empty_primary_desc: "개인 메시지와 대화가 여기에 표시됩니다.",
    category_empty_promotions_title: "할인 없음",
    category_empty_promotions_desc:
      "할인 및 마케팅 이메일이 나머지 메일과 분리되어 여기에 표시됩니다.",
    category_empty_social_title: "소셜 업데이트 없음",
    category_empty_social_desc:
      "소셜 네트워크와 커뮤니티의 메시지가 여기에 표시됩니다.",
    category_empty_updates_title: "알림 없음",
    category_empty_updates_desc: "영수증, 확인, 청구서가 여기에 표시됩니다.",
    category_empty_forums_title: "토론 없음",
    category_empty_forums_desc:
      "메일링 리스트와 토론 그룹의 메시지가 여기에 표시됩니다.",
    category_empty_finance_title: "금융 메일 없음",
    category_empty_finance_desc:
      "은행 및 금융 서비스의 명세서, 청구서, 알림이 여기에 표시됩니다.",
    category_empty_travel_title: "여행 메일 없음",
    category_empty_travel_desc: "예약, 일정, 확인 메일이 여기에 표시됩니다.",
    category_empty_shopping_title: "쇼핑 메일 없음",
    category_empty_shopping_desc:
      "주문 확인 및 배송 업데이트가 여기에 표시됩니다.",
    category_empty_newsletters_title: "뉴스레터 없음",
    category_empty_newsletters_desc:
      "구독한 뉴스레터와 메일링 리스트가 여기에 표시됩니다.",
    category_empty_transactions_title: "구매 내역 없음",
    category_empty_transactions_desc:
      "상점과 서비스에서 온 주문, 결제, 영수증이 여기에 표시됩니다.",
    filter_empty_title: "이 필터와 일치하는 메시지가 없습니다",
    filter_empty_clear: "필터 지우기",
    category_empty_custom_desc:
      "이 카테고리의 규칙과 일치하는 메일이 여기에 표시됩니다.",
    block_sender_on_alias: "별칭에서 발신자 차단",
    block_sender_on_alias_success:
      "{{alias}}에서 {{sender}}을(를) 차단했습니다",
    block_sender_on_alias_failed:
      "이 발신자를 차단하지 못했습니다. 다시 시도하세요.",
    block_sender_on_alias_tooltip:
      "이 발신자가 {{alias}}에 도달하지 못하도록 차단",
    encrypted_message_unavailable:
      "이 메시지를 복호화하지 못했습니다. 발신자가 오래된 키를 사용했을 수 있습니다.",
    pgp_password_protected_title: "비밀번호로 보호된 메일",
    pgp_password_protected_description:
      "보낸 사람이 이 메일을 비밀번호로 암호화했습니다. 전달받은 비밀번호를 입력하면 내용을 볼 수 있습니다.",
    pgp_password_placeholder: "비밀번호",
    pgp_password_decrypt: "복호화",
    pgp_password_decrypting: "복호화 중...",
    pgp_password_incorrect:
      "비밀번호가 일치하지 않습니다. 보낸 사람에게 확인한 뒤 다시 시도하세요.",
    inbox: "받은 편지함",
    sent: "보낸 편지함",
    drafts: "임시 보관함",
    starred: "별표 표시",
    archive: "보관함",
    archive_action: "보관",
    spam: "스팸",
    trash: "휴지통",
    scheduled: "예약됨",
    snoozed: "다시 알림",
    all_mail: "전체 메일",
    compose: "작성",
    primary: "기본",
    social: "소셜",
    promotions: "프로모션",
    updates: "업데이트",
    forums: "포럼",
    purchases: "구매",
    all: "전체",
    reply: "답장",
    reply_all: "전체 답장",
    react: "반응하기",
    you_reacted_with: "{{emoji}} 반응을 남겼습니다",
    reaction_sent: "반응을 보냈습니다",
    reacted_with: "{{name}}님이 {{emoji}} 반응을 남겼습니다",
    forward: "전달",
    to: "받는 사람",
    cc: "참조",
    bcc: "숨은 참조",
    subject: "제목",
    from: "보낸 사람",
    date: "날짜",
    attachments: "첨부 파일",
    translation_offer: "이 메시지는 {{language}}입니다.",
    translation_translate: "번역",
    translation_translate_to: "{{language}}(으)로 번역",
    translation_message_language: "메시지 언어",
    translation_offer_download:
      "이 메시지는 {{language}}입니다. 번역하면 언어 팩을 다운로드합니다.",
    translation_translate_download: "번역({{size}} 다운로드)",
    translation_in_progress: "기기에서 번역 중…",
    translation_translated_from: "기기에서 {{language}}에서 번역됨.",
    translation_limited_quality: "이 언어는 번역 품질이 낮을 수 있습니다.",
    translation_show_original: "원문 보기",
    translation_show_translation: "번역 보기",
    translation_showing_original: "원본 메시지를 표시하고 있습니다.",
    translation_unavailable: "이 메시지를 번역하지 못했습니다.",

    no_subject: "(제목 없음)",
    no_messages: "메시지 없음",
    unread: "읽지 않음",
    mark_as_read: "읽음으로 표시",
    mark_as_unread: "읽지 않음으로 표시",
    find_emails_from: "{{sender}}의 이메일 찾기",
    move_to: "이동",
    label: "라벨",
    send: "보내기",
    discard: "버리기",
    save_draft: "임시 저장",
    back: "뒤로",
    archiving: "보관 중...",
    mark_as_spam: "스팸으로 표시",
    marking_as_spam: "스팸으로 표시 중...",
    move_to_trash: "휴지통으로 이동",
    moving_to_trash: "휴지통으로 이동 중...",
    delete_permanently: "영구 삭제",
    deleting_permanently: "영구 삭제 중...",
    sending_in: "전송까지",
    press_to_undo: "취소하려면",
    tap_undo_to_cancel: "취소하려면 실행 취소 버튼을 탭하세요",
    cancel_sending: "이메일 전송 취소",
    send_immediately: "이메일 즉시 전송",
    new_message: "새 메시지",
    expand_compose: "작성 창 확장",
    minimize_compose: "작성 창 최소화",
    resize_compose: "작성 창 크기 조절",
    resize_image: "이미지 크기 조절",
    image_options: "이미지 옵션",
    image_size_small: "작게",
    image_size_best_fit: "맞춤",
    image_size_actual: "원본 크기",
    image_edit_alt_text: "대체 텍스트 수정",
    image_alt_text_label: "대체 텍스트",
    close_compose: "작성 창 닫기",
    enter_fullscreen: "전체 화면으로 전환",
    exit_fullscreen: "전체 화면 나가기",
    draft: "임시 저장",
    to_label: "받는 사람",
    cc_label: "Cc",
    bcc_label: "숨은 참조",
    encrypted: "암호화됨",
    snooze: "다시 알림",
    unsnooze: "다시 알림 해제",
    pin: "고정",
    pin_to_top: "상단에 고정",
    unpin: "고정 해제",
    mute: "음소거",
    print: "인쇄",
    view_source: "소스 보기",
    show_plain_text: "일반 텍스트로 보기",
    show_original: "원본 보기",
    share: "공유",
    removing_returns_to_sent: "폴더에서 삭제하면 보낸편지함으로 돌아갑니다.",
    move_to_folder: "폴더로 이동",
    apply_label: "라벨 적용",
    select: "선택",
    selected: "선택됨",
    mark_all_read: "모두 읽음으로 표시",
    empty_trash: "휴지통 비우기",
    empty_spam: "스팸 비우기",
    report_phishing: "피싱 신고",
    not_spam: "스팸 아님",
    not_spam_reports_domains:
      "이 메시지의 발신자 도메인과 링크 도메인, 발신자 주소의 해시가 Aster에 보고됩니다.",
    pending_send_failed: "이 메시지를 보낼 수 없습니다.",
    pending_send_offline:
      "연결을 기다리는 중입니다. 다시 온라인 상태가 되면 이 메시지가 전송됩니다.",
    offline_saved_copy: "오프라인 상태입니다. 이 기기에 저장된 사본입니다.",
    send_failed_title: "이 메시지가 전달되지 않았습니다.",
    send_failed_help: "주소를 확인한 다음 메시지를 다시 보내십시오.",
    spam_reasons_title: "이 메시지는 스팸으로 이동되었습니다",
    spam_reason_content_analysis: "이 메시지의 내용이 스팸으로 보입니다",
    spam_reason_spf_fail: "발신자가 SPF 검증에 실패했습니다",
    spam_reason_dkim_fail: "메시지가 DKIM 서명 검증에 실패했습니다",
    spam_reason_dmarc_fail: "발신자의 도메인이 DMARC 인증에 실패했습니다",
    spam_reason_missing_headers: "메시지에 표준 이메일 헤더가 없습니다",
    spam_reason_reply_to_mismatch: "회신 주소가 발신자와 일치하지 않습니다",
    spam_reason_future_dated: "메시지 날짜가 미래로 되어 있습니다",
    spam_reason_phishing_url:
      "피싱 차단 목록에 등록된 링크가 포함되어 있습니다",
    spam_reason_phishing_domain: "피싱과 관련된 도메인으로 연결됩니다",
    spam_reason_user_spam_learning:
      "이전에 이 발신자의 도메인에서 온 스팸을 신고했습니다",
    spam_reason_global_domain_reputation:
      "발신자의 도메인 평판이 좋지 않습니다",
    spam_reason_auth_hard_fail: "발신자를 인증할 수 없습니다",
    spam_reason_sender_marked_spam: "이 발신자를 스팸으로 표시했습니다",
    block_sender: "발신자 차단",
    unblock_sender: "발신자 차단 해제",
    unsubscribe: "구독 취소",
    copy_code: "코드 복사",
    copy_code_value: "코드 {{code}} 복사",
    code_card_title: "코드",
    code_card_caption: "Aster가 이 코드를 기기에서 찾았습니다.",
    copy_subject: "제목 복사",
    code_copied: "코드를 복사했습니다",
    subject_copied: "제목을 복사했습니다",
    edit_draft: "임시 저장 편집",
    schedule: "예약",
    scheduling: "예약 중",
    saved: "저장됨",
    write_message: "메시지를 작성하세요...",
    show_quoted_text: "인용문 표시",
    hide_quoted_text: "인용문 숨기기",
    remove_quoted_text: "인용문 제거",
    edit_quoted_text: "인용문 편집",
    quoted_text_removed: "인용문이 제거됨",
    restore_quoted_text: "복원",
    quote_withheld: "원본 텍스트는 암호화된 메시지에서 가져온 것이므로 포함되지 않았습니다.",
    reply_without_quote: "이 답장에는 원본 텍스트가 포함되지 않았습니다.",
    include_quoted_text: "텍스트 포함",
    quote_withheld_with_attachments:
      "원본 텍스트와 첨부 파일은 암호화된 메시지에서 가져온 것이므로 포함되지 않았습니다. 첨부 파일: {{names}}",
    include_text_and_attachments: "텍스트 및 첨부 파일 포함",
    quote_check_recipients: "원본 텍스트는 암호화된 메시지에서 가져온 것입니다. 보내기 전에 수신자를 확인하세요.",
    confirm_quote_recipients: "수신자 확인",
    quote_choice_title: "원본 텍스트를 포함할까요?",
    quote_choice_body: "이 텍스트는 암호화된 메시지에서 가져온 것입니다. 포함하면 받는 사람 모두가 읽을 수 있습니다.",
    quote_choice_body_with_attachments:
      "이 텍스트와 첨부 파일은 암호화된 메시지에서 가져온 것입니다. 포함하면 받는 사람 모두가 읽을 수 있습니다. 첨부 파일: {{names}}",
    leave_out_quoted_text: "포함하지 않음",
    attach_encrypted_title: "이 메시지를 첨부할까요?",
    attach_encrypted_body:
      "이 메시지는 암호화된 상태로 수신되었습니다. 첨부되는 사본은 복호화되어 있으므로 받는 사람 모두가 읽을 수 있습니다.",
    attach_message_action: "첨부",
    show_forwarded: "전달 내용 표시",
    hide_forwarded: "전달 내용 숨기기",
    delete_this_draft: "이 임시 저장을 삭제하시겠습니까?",
    all_emails: "모든 이메일",
    unread_only: "읽지 않은 것만",
    read_only: "읽은 것만",
    with_attachments: "첨부 파일 있음",
    filter: "필터",
    views: "보기",
    quick_actions: "빠른 작업",
    archive_all_read_emails: "읽은 이메일 모두 보관",
    delete_emails_older_than_30_days: "30일 이상 된 이메일 삭제",
    sender_actions: "발신자 작업",
    archive_all_from_sender: "발신자의 모든 이메일 보관...",
    delete_all_from_sender: "발신자의 모든 이메일 삭제...",
    move_all_from_sender: "발신자의 모든 이메일 이동...",
    smart_actions: "스마트 작업",
    snooze_similar_emails: "유사한 이메일 다시 알림",
    bulk_unsubscribe: "대량 구독 취소",
    archive_all_newsletters: "모든 뉴스레터 보관",
    scanning_for_newsletters: "뉴스레터 검색 중...",
    archiving_newsletters: "뉴스레터 보관 중...",
    mark_all_read_confirm_title: "모두 읽음으로 표시하시겠습니까?",
    mark_all_read_confirm_message:
      "받은편지함의 모든 읽지 않은 이메일이 읽음으로 표시됩니다.",
    archive_all_read_confirm_title: "읽은 이메일을 모두 보관하시겠습니까?",
    archive_all_read_confirm_message:
      "받은편지함의 모든 읽은 이메일이 보관됩니다. 직후에 취소할 수 있습니다.",
    delete_old_confirm_title: "30일 이상 지난 이메일을 삭제하시겠습니까?",
    delete_old_confirm_message:
      "30일이 지난 모든 이메일이 휴지통으로 이동됩니다. 직후에 취소할 수 있습니다.",
    delete_all: "모두 삭제",
    archive_subtitle:
      "받은 편지함을 깔끔하게 유지하기 위해 이메일을 보관하세요",
    trash_subtitle: "삭제된 이메일이 여기에 표시됩니다",
    compose_email: "이메일 작성",
    one_hour_option: "1시간",
    twenty_four_hours_option: "24시간",
    seven_days_option: "7일",
    thirty_days_option: "30일",
    search_messages: "메시지 검색...",
    search_by_sender: "발신자로 검색",
    filter_by_attachments: "첨부 파일로 필터링",
    filter_by_status: "상태로 필터링",
    search_by_recipient: "수신자로 검색",
    search_in_subject: "제목에서 검색",
    searching: "검색 중...",
    empty_trash_button: "휴지통 비우기",
    empty_spam_button: "스팸 비우기",
    archived_label: "보관됨",
    write_reply: "답장을 작성하세요...",
    trash_messages_confirmation:
      "선택한 메시지는 휴지통으로 이동하며 거기에서 복원할 수 있습니다.",
    delete_messages_title: "메시지 삭제",
    delete_messages_confirmation:
      "선택한 메시지가 영구적으로 삭제됩니다. 이 작업은 되돌릴 수 없습니다.",
    confirm_bulk_action_scope_description_one:
      "{{scope}}에 있는 메일 1개에 적용됩니다.",
    confirm_bulk_action_count_description_one: "메일 1개에 적용됩니다.",
    remove_from_folder: "폴더에서 제거",
    confirm_bulk_action_title: "일괄 작업 확인",
    bulk_action_index_not_ready:
      "이 탭은 아직 색인 중입니다. 잠시 후 다시 시도하세요.",
    bulk_action_index_building:
      "이 탭은 아직 색인 중입니다. 색인이 준비되는 대로 작업이 시작됩니다.",
    bulk_action_index_capped:
      "이 탭에는 한 번에 업데이트하기에 너무 많은 대화가 있습니다. 대화를 선택한 다음 다시 시도하세요.",
    archive_messages_confirmation: "선택한 메시지를 보관하시겠습니까?",
    spam_email_sender_message:
      "이 메시지는 현재 보기에 있는 같은 보낸사람의 다른 메시지와 함께 스팸으로 이동합니다. 이 보낸사람의 새 메시지도 스팸으로 들어갑니다.",
    mark_spam_title: "스팸으로 표시하시겠습니까?",
    mark_spam_confirmation: "선택한 메시지를 스팸으로 표시하시겠습니까?",
    archive_email_title: "이메일을 보관하시겠습니까?",
    delete_email_confirmation:
      "이 이메일이 영구적으로 삭제됩니다. 이 작업은 되돌릴 수 없습니다.",
    empty_trash_confirmation:
      "휴지통의 모든 항목이 영구적으로 삭제됩니다. 이 작업은 되돌릴 수 없습니다.",
    empty_tag_subtitle: "이 태그가 붙은 이메일이 여기에 표시됩니다",
    self_destructs_in: "{{time}} 후에 자동 삭제됩니다",
    expires_in_time: "{{time}} 후 만료",
    cancel_scheduled_confirmation:
      "예약된 이메일을 취소합니다. 이 작업은 되돌릴 수 없지만 임시 저장 메일은 보관됩니다.",
    shipping_label_created: "라벨 생성됨",
    shipping_shipped: "발송됨",
    shipping_in_transit: "배송 중",
    shipping_out_for_delivery: "배달 중",
    shipping_delivered: "배달 완료",
    shipping_delivery_exception: "배달 예외",
    shipping_status_unknown: "상태 알 수 없음",
    bold: "굵게",
    italic: "기울임꼴",
    underline: "밑줄",
    strikethrough: "취소선",
    blockquote: "인용문",
    horizontal_rule: "가로선",
    bullet_list: "글머리 기호 목록",
    numbered_list: "번호 매기기 목록",
    insert_link: "링크 삽입",
    insert_image: "이미지 삽입",
    attach_file: "파일 첨부",
    text_alignment: "텍스트 정렬",
    text_formatting: "텍스트 서식",
    align_left: "왼쪽 정렬",
    align_center: "가운데 정렬",
    align_right: "오른쪽 정렬",
    add_file: "파일 추가",
    drop_to_attach: "여기에 놓아 첨부",
    attaching_original_files: "원본 파일을 첨부하는 중",
    compose_total_size: "전체 크기",
    display_text_placeholder: "표시 텍스트",
    url_placeholder: "https://example.com",
    schedule_send: "예약 전송",
    insert_template: "템플릿 삽입",
    insert_signature: "서명 삽입",
    no_signature: "서명 없음",
    self_destruct: "자동 삭제",
    self_destruct_after: "자동 삭제 시간",
    search_history: "검색 기록",
    search_error: "검색을 완료하지 못했습니다. 다시 시도하세요.",
    delete_draft_confirmation:
      "이 임시 저장 메일과 저장되지 않은 변경 사항이 영구적으로 삭제됩니다.",
    plain_text_warning:
      "일반 텍스트로 전환하면 이 임시 저장 메일의 모든 서식이 제거되며 복원할 수 없습니다. 다른 임시 저장 메일에는 영향이 없습니다.",
    remove_formatting: "서식 제거",
    font_color: "글자 색상",
    highlight_color: "강조 색상",
    remove_highlight: "강조 제거",
    write_message_placeholder: "메시지 작성",
    enter_password_placeholder: "비밀번호 입력...",
    folder: "폴더",
    empty_inbox_title: "받은 편지함이 비어 있습니다",
    empty_inbox_subtitle: "새 메시지가 여기에 표시됩니다",
    empty_all_title: "아직 메일이 없습니다",
    empty_all_subtitle:
      "스팸과 휴지통을 제외한 계정의 모든 메일이 여기에 표시됩니다",
    empty_sent_title: "보낸 메시지 없음",
    empty_sent_subtitle: "보낸 메시지가 여기에 표시됩니다",
    empty_drafts_title: "임시 저장 없음",
    empty_drafts_subtitle: "작성 중인 임시 저장이 여기에 표시됩니다",
    empty_starred_title: "별표 표시된 메시지 없음",
    empty_starred_subtitle: "중요한 이메일에 별표를 표시하여 빠르게 찾으세요",
    empty_archive_title: "보관된 항목 없음",
    empty_spam_title: "스팸 없음",
    empty_spam_subtitle: "스팸으로 표시된 메일이 여기에 표시됩니다",
    empty_trash_title: "휴지통이 비어 있습니다",
    empty_folder_title: "이 폴더는 비어 있습니다",
    empty_folder_subtitle: "이메일을 여기로 이동하여 정리하세요",
    empty_tag_title: "이 라벨이 있는 이메일 없음",
    empty_folder_named_title: "{{name}} 비어 있음",
    empty_tag_named_title: "{{name}} 라벨이 있는 이메일 없음",
    empty_alias_named_title: "{{name}}의 이메일 없음",
    empty_default_subtitle: "아직 표시할 내용이 없습니다",
    add_label: "라벨 추가",
    later_today_snooze: "오늘 나중에 (4시간)",
    tomorrow_snooze: "내일 (오전 9시)",
    this_weekend_snooze: "이번 주말",
    next_week_snooze: "다음 주",
    next_month_snooze: "다음 달",
    pick_date_time: "날짜 및 시간 선택",
    restore: "복원",
    move_to_inbox: "받은 편지함으로 이동",
    report_spam: "스팸 신고",
    clear_selection: "선택 해제",
    archive_email_question: "이메일을 보관하시겠습니까?",
    move_to_trash_question: "휴지통으로 이동하시겠습니까?",
    archive_email_message: "이 이메일은 보관함으로 이동됩니다.",
    trash_email_message: "이 이메일은 휴지통으로 이동됩니다.",
    toggle_filters: "필터 전환",
    save_search: "이 검색 저장",
    clear_search_data: "검색 데이터 지우기",
    cancel_scheduled_email: "예약된 이메일 취소",
    email_content: "이메일 내용",
    remove_attachment: "첨부 파일 제거",
    keep_scheduled: "예약 유지",
    cancelling: "취소 중...",
    cancel_email: "이메일 취소",
    go_to_inbox: "받은 편지함으로 이동",
    go_to_sent: "보낸 편지함으로 이동",
    go_to_drafts: "임시 보관함으로 이동",
    go_to_starred: "별표 표시로 이동",
    go_to_archive: "보관함으로 이동",
    go_to_trash: "휴지통으로 이동",
    go_to_spam: "스팸으로 이동",
    go_to_scheduled: "예약됨으로 이동",
    go_to_all_mail: "전체 메일로 이동",
    view_inbox: "받은 편지함 보기",
    view_sent: "보낸 이메일 보기",
    view_drafts: "임시 저장 보기",
    view_starred: "별표 표시된 이메일 보기",
    view_archived: "보관된 이메일 보기",
    view_deleted: "삭제된 이메일 보기",
    view_spam: "스팸 이메일 보기",
    view_scheduled: "예약된 이메일 보기",
    view_all_mail: "모든 이메일 보기",
    start_new_message: "새 메시지 작성 시작",
    mark_all_unread_as_read: "읽지 않은 모든 이메일을 읽음으로 표시",
    move_read_to_archive: "읽은 모든 이메일을 보관함으로 이동",
    move_old_to_trash: "오래된 이메일을 휴지통으로 이동",
    star_all_unread: "읽지 않은 모든 이메일에 별표 표시",
    add_star_unread: "읽지 않은 모든 메시지에 별표 추가",
    remove_all_stars: "모든 별표 제거",
    unstar_all: "모든 별표 표시 이메일에서 별표 해제",
    permanently_delete_trash: "휴지통의 모든 항목 영구 삭제",
    move_spam_to_trash: "모든 스팸 이메일을 휴지통으로 이동",
    check_new_emails: "새 이메일 확인",
    switch_to_light: "라이트 모드로 전환",
    switch_to_dark: "다크 모드로 전환",
    toggle_theme: "라이트와 다크 테마 간 전환",
    open_settings: "설정 열기",
    configure_preferences: "환경설정 구성",
    view_keyboard_shortcuts: "모든 키보드 단축키 보기",
    log_out_label: "로그아웃",
    log_out_account: "계정에서 로그아웃",
    category_navigation: "탐색",
    category_mail: "메일",
    category_view: "보기",
    sort_relevance: "관련성",
    sort_newest: "최신순",
    sort_oldest: "오래된순",
    sort_sender: "발신자 이름",
    filter_today: "오늘",
    filter_yesterday: "어제",
    filter_this_week: "이번 주",
    filter_last_week: "지난주",
    filter_this_month: "이번 달",
    filter_last_month: "지난달",
    date_group_today: "오늘",
    date_group_yesterday: "어제",
    date_group_this_week: "이번 주",
    date_group_last_week: "지난주",
    date_group_this_month: "이번 달",
    date_group_last_month: "지난달",
    date_group_older: "이전",
    sender_group_unknown: "알 수 없는 보낸 사람",
    filter_has_attachment: "첨부파일 있음",
    filter_unread: "읽지 않음",
    filter_starred: "별표 표시",
    filter_attachments: "첨부 파일",
    mark_read_title: "읽음 표시",
    mark_unread_title: "읽지 않음 표시",
    star_title: "별표",
    unstar_title: "별표 해제",
    has_attachments_search: "첨부 파일 있음",
    has_pdf_search: "PDF 파일 있음",
    unread_emails_search: "읽지 않은 이메일",
    starred_emails_search: "별표 표시된 이메일",
    in_sent_folder: "보낸 편지함에",
    after_date_search: "날짜 이후",
    search_exact_match: "정확히 일치",
    from_today_search: "오늘부터",
    exclude_sender: "발신자 제외",
    please_enter_name: "이름을 입력하세요",
    contact: "연락처",
    emails: "이메일",
    recent_searches: "최근 검색",
    saved_searches: "저장된 검색",
    result_cache: "결과 캐시",
    query: "검색어",
    enter_search_name: "이 검색의 이름을 입력하세요...",
    no_results_for: "“{{query}}”에 대한 결과 없음",
    try_search_operators: "연산자를 사용하여 검색을 세분화해 보세요",
    search_operators: "검색 연산자",
    search_by_sender_subject_content: "발신자, 제목 또는 내용으로 검색",
    has_attachments: "첨부 파일 있음",
    search_in: "검색 대상",
    from_date: "시작 날짜",
    to_date: "종료 날짜",
    no_results_found: "결과를 찾을 수 없습니다",
    search_filters_active:
      "필터가 적용되어 있습니다. 필터를 지우면 더 많은 결과를 볼 수 있습니다.",
    clear_filters: "필터 지우기",
    chip_date_range: "{{ from }} ~ {{ to }}",
    view_all_results: "“{{query}}”에 대한 모든 결과 보기",
    folders: "폴더",
    showing_results: "{{total}}개 중 {{shown}}개 결과 표시",
    indexing: "인덱싱",
    active_filters: "활성 필터:",
    quick_filters: "빠른 필터:",
    larger_than_search: "5MB 이상",
    navigate: "이동",
    load_more_results: "더 많은 결과 로드 ({{remaining}}개 남음)",
    contacts: "연락처",
    scheduled_for: "예약 시간",
    scheduled_send_failed_sending_disabled:
      "보낸 사람 주소의 보내기가 꺼져 있어 이 예약 메시지를 보내지 못했습니다. 보내려면 설정에서 해당 주소의 보내기를 켠 다음 다시 예약하세요.",
    scheduled_send_failed:
      "이 메시지를 보내지 못했습니다. 새 보내기 시간을 선택해 다시 시도하세요.",
    spam_email_message: "이 이메일은 스팸 폴더로 이동됩니다.",
    delete_permanently_question: "영구 삭제하시겠습니까?",
    empty_spam_folder_question: "스팸 폴더를 비우시겠습니까?",
    empty_spam_description:
      "스팸의 메시지 {{count}}개가 모두 영구적으로 삭제됩니다. 이 작업은 되돌릴 수 없습니다.",
    empty_trash_question: "휴지통을 비우시겠습니까?",
    empty_trash_description:
      "휴지통의 메시지 {{count}}개가 모두 영구적으로 삭제됩니다. 이 작업은 되돌릴 수 없습니다.",
    folder_not_found_title: "이 폴더를 찾지 못했습니다",
    folder_not_found_subtitle:
      "이 폴더는 삭제되었거나 처음부터 없었을 수 있습니다. 사이드바에서 다른 폴더를 선택하세요.",
    tag_not_found_title: "이 라벨을 찾지 못했습니다",
    tag_not_found_subtitle:
      "이 라벨은 삭제되었거나 처음부터 없었을 수 있습니다. 사이드바에서 다른 라벨을 선택하세요.",
    folder_locked_title: "이 폴더는 잠겨 있습니다.",
    enter_password_to_access:
      '"{{folder}}"을(를) 열려면 비밀번호를 입력하세요.',
    shortcut_next_email: "다음 이메일",
    shortcut_previous_email: "이전 이메일",
    shortcut_open_email: "이메일 열기",
    shortcut_close_back: "닫기 / 목록으로 돌아가기",
    shortcut_delete_trash: "삭제 / 휴지통",
    shortcut_star_unstar: "별표 / 별표 해제",
    shortcut_compose_new: "새 이메일 작성",
    shortcut_search: "검색",
    shortcut_command_palette: "명령 팔레트",
    shortcut_show_shortcuts: "단축키 표시",
    shortcut_section_writing: "작성 중",
    shortcut_focus_to: "받는 사람 필드로 이동",
    shortcut_focus_from: "보낸 사람 필드로 이동",
    shortcut_focus_subject: "제목으로 이동",
    shortcut_add_cc: "참조 받는 사람 추가",
    shortcut_add_bcc: "숨은 참조 받는 사람 추가",
    shortcut_next_field: "다음 필드",
    shortcut_previous_field: "이전 필드",
    shortcut_indent: "들여쓰기",
    shortcut_outdent: "내어쓰기",
    shortcut_paste_plain: "일반 텍스트로 붙여넣기",
    shortcut_redo: "다시 실행",
    important: "중요",
    sent_by_me: "내가 보낸",
    most_recent: "가장 최근",
    use_arrows_to_navigate: "위의 화살표를 사용하여 페이지 간 이동하세요",
    end_of_results: "결과 끝",
    open_in_new_window: "새 창에서 열기",
    add_password: "비밀번호 추가",
    require_password_to_view: "보기에 비밀번호 필요",
    pick_expiration: "만료 선택",
    set_expiration: "만료 설정",
    password_description: "수신자가 이메일을 보려면 이 비밀번호가 필요합니다",
    no_password: "비밀번호 없음",
    replying_to: "{{name}}에게 답장 중",
    reply_sent_successfully: "답장을 보냈습니다",
    successfully_unsubscribed: "구독 취소됨",
    unsubscribe_failed: "구독을 취소하지 못했습니다. 나중에 다시 시도하세요.",
    unsubscribe_on_website: "보낸 사람의 웹사이트에서 구독을 취소하세요.",
    unsubscribe_not_confirmed:
      "보낸 사람이 확인하지 않았습니다. 웹사이트에서 구독을 취소하세요.",
    unsubscribe_use_email_link: "이메일에 있는 구독 취소 링크를 사용하세요.",
    unsubscribe_some_need_website:
      "일부 보낸 사람은 웹사이트에서 구독을 취소해야 합니다.",
    open_page: "페이지 열기",
    keep_subscription: "구독 유지",
    open_unsubscribe_page: "구독 취소 페이지 열기",
    stop_receiving_from: "다음으로부터 이메일 수신 중지",
    send_email: "이메일 보내기",
    order_number: "주문 #{{id}}",
    items: "항목",
    more_items_count: "+{{count}}개 더 보기",
    card_ending_in: "{{last_four}}(으)로 끝나는 카드",
    purchase_extraction_privacy:
      "이메일에서 로컬로 추출되며, 서버로 전송되는 것은 없습니다.",
    receipt_from: "{{merchant}} 영수증",
    receipt_number: "영수증 #{{id}}",
    receipt_review_looks_right: "맞아요",
    receipt_review_not_right: "틀린가요?",
    receipt_review_title: "세부 정보 수정",
    receipt_review_hide: "이 카드 숨기기",
    receipt_review_saved:
      "영수증 세부정보가 업데이트되었습니다. 이 발신자의 다음 영수증부터 수정된 이름이 사용됩니다.",
    receipt_review_thanks: "의견을 보내 주셔서 감사합니다",
    view_receipt: "영수증 보기",
    view_order: "주문 보기",
    receipt_payment: "결제",
    order_from: "{{merchant}} 주문",
    package_from: "{{carrier}} 배송",
    order_details: "주문 세부정보",
    ordered_on: "{{date}} 주문",
    merchant: "판매자",
    merchant_placeholder: "매장 또는 회사 이름",
    add_subject_placeholder: "제목 추가",
    order_number_label: "주문 번호",
    show_details: "세부정보 표시",
    hide_details: "세부정보 숨기기",
    tracking_number: "송장 번호",
    delivered_on: "{{date}} 배달 완료",
    expected_by: "{{date}} 도착 예정",
    shipped_on: "{{date}} 발송",
    shipment_update: "배송 업데이트",
    track_package: "배송 추적",
    external_content_blocked: "외부 콘텐츠 차단됨 ({{message}})",
    message_deleted: "이 메시지는 삭제되었습니다",
    unknown_recipient: "(알 수 없는 수신자)",
    lines_count: "{{count}}줄",
    message_label: "메시지",
    messages_label: "메시지",
    star: "별표",
    unstar: "별표 해제",
    mark_unread: "읽지 않음으로 표시",
    mark_read: "읽음으로 표시",
    verified_sender: "인증된 도메인",
    verified_sender_desc:
      "Aster 서버가 발신자가 {{domain}}을(를) 소유하고 있음을 확인했습니다.",
    sender_warning_title: "발신자 주소를 확인하세요",
    sender_warning_address_in_name:
      "발신자 이름에는 {{claimed}}(이)라고 표시되지만, 이 메시지는 {{address}}에서 보냈습니다.",
    sender_warning_lookalike_name:
      "발신자 이름이 {{claimed}}처럼 보이도록 작성되었지만, 이 메시지는 {{address}}에서 보냈습니다.",
    sender_warning_brand_name:
      "발신자 이름에 {{claimed}}이(가) 포함되어 있지만, 이 메시지는 {{address}}에서 보냈으며 이 주소는 {{claimed}}이(가) 사용하는 것으로 알려진 주소가 아닙니다.",
    sender_warning_home_brand_name:
      "이 메시지는 Aster에서 보낸 것이 아닙니다. {{address}}에서 보냈습니다. Aster는 이메일로 비밀번호나 복구 문구를 요청하지 않습니다.",
    sender_warning_lookalike_domain:
      "도메인 {{domain}}은(는) {{claimed}}와(과) 비슷해 보이지만 다른 도메인입니다.",
    sender_contact_notice:
      "이 발신자는 연락처 {{name}}와(과) 이름이 같지만 다른 주소를 사용합니다.",
    sender_reply_to_notice:
      "이 메시지에 대한 답장은 {{address}}(으)로 전송되며, 이 주소는 발신자와 다른 도메인에 속합니다.",
    email_auth_unverified: "확인되지 않음",
    email_auth_unverified_desc:
      "Aster가 {{domain}}에서 이 메시지를 보냈는지 확인하지 못했습니다. 링크나 첨부 파일을 열기 전에 아는 발신자인지 확인하세요.",
    email_auth_label: "발신자 확인: {{verdict}}",
    email_auth_partial: "검사 결과 불확실",
    email_auth_partial_desc:
      "일부 검사에서 {{domain}}에 대해 비정상적인 결과가 나왔습니다. 링크와 첨부 파일은 주의해서 여는 것이 좋습니다.",
    email_auth_failed: "발신자 확인 실패",
    email_auth_failed_desc:
      "이 메시지는 {{domain}}에서 보냈음을 확인하는 검사를 통과하지 못했습니다. 위조된 메시지일 수 있습니다.",
    email_auth_source: "메시지가 도착했을 때 Aster가 확인했습니다.",
    email_auth_details_label: "인증:",
    email_auth_status_pass: "통과",
    email_auth_status_fail: "실패",
    email_auth_status_none: "사용 안 함",
    email_auth_status_missing: "검사 안 됨",
    mailed_by_label: "발송 서버:",
    signed_by_label: "서명:",
    reply_to_label: "회신 주소:",
    authentication_section: "인증",
    reply_to_other_domain: "회신이 보낸 사람과 다른 도메인으로 갑니다.",
    mailing_list_label: "메일링 리스트:",
    list_unsubscribe_available: "구독 취소 링크 포함",
    email_auth_summary_authenticated:
      "검사 결과 {{domain}}에서 이 메시지를 보낸 것으로 확인되었습니다.",
    email_auth_summary_unverified:
      "검사로는 {{domain}}에서 이 메시지를 보냈는지 확인할 수 없었습니다.",
    email_auth_summary_unavailable: "이 메시지의 인증 결과가 없습니다.",
    email_auth_spf_pass:
      "발송 서버가 이 도메인의 메일을 보낼 수 있도록 허용되어 있습니다.",
    email_auth_spf_fail:
      "발송 서버가 이 도메인의 메일을 보낼 수 있도록 허용되어 있지 않습니다.",
    email_auth_dkim_pass:
      "서명이 유효하므로 서명 후 메시지가 변경되지 않았습니다.",
    email_auth_dkim_fail:
      "서명이 유효하지 않거나 서명 후 메시지가 변경되었습니다.",
    email_auth_dmarc_pass: "메시지가 보낸 사람 도메인의 정책을 충족합니다.",
    email_auth_dmarc_fail:
      "메시지가 보낸 사람 도메인의 정책을 충족하지 않습니다. 보낸 사람이 주장하는 사람이 아닐 수 있습니다.",
    email_auth_check_none: "보낸 사람의 도메인은 이 검사를 사용하지 않습니다.",
    email_auth_check_missing: "이 검사에 대해 기록된 결과가 없습니다.",
    email_auth_check_other: "검사 결과가 일반적이지 않습니다: {{value}}.",
    header_help_received:
      "이 메시지가 전달되는 동안 거친 서버입니다. 맨 위가 가장 최근입니다.",
    header_help_return_path:
      "반송 메일이 가는 주소입니다. SPF는 이 주소의 도메인을 검사합니다.",
    header_help_authentication_results:
      "검사한 서버가 기록한 SPF, DKIM, DMARC 결과입니다.",
    header_help_received_spf:
      "SPF 결과: 발송 서버가 이 도메인의 메일을 보낼 수 있는지 나타냅니다.",
    header_help_dkim_signature:
      "발송 도메인이 추가한 서명으로, 메시지 변경을 감지할 수 있습니다.",
    header_help_arc:
      "전달 서비스나 메일링 리스트가 메시지를 넘길 때 원래 검사 결과를 보존합니다.",
    header_help_message_id: "보낸 사람이 이 메시지에 붙인 고유 식별자입니다.",
    header_help_list_unsubscribe:
      "이 메일링 리스트의 구독을 취소하는 방법입니다.",
    header_help_spam: "스팸 필터의 판정과 점수입니다.",
    header_added_before_aster: "Aster에 도착하기 전에 추가됨 - 확인되지 않음",
    headers_formatted: "서식 적용",
    headers_raw: "원본",
    headers_view_label: "헤더 보기",
    copy_message_id: "메시지 ID 복사",
    hide_source: "소스 숨기기",
    view_dark_mode: "다크 모드로 보기",
    exit_dark_mode: "다크 모드 종료",
    view_all_dark_mode: "모두 다크 모드로 보기",
    exit_all_dark_mode: "모두 다크 모드 종료",
    sent_label: "보낸 편지함",
    scheduled_label: "예약됨",
    trashed_label: "삭제됨",
    spam_label: "스팸",
    spam_tip_general: "이 메시지는 스팸 폴더에 있습니다.",
    spam_tip_moved: "이 메시지는 도착한 후 스팸으로 이동되었습니다.",
    spam_tip_sender: "이 발신자의 메시지를 스팸으로 보내도록 선택했습니다.",
    spam_tip_rule: "규칙 또는 주소 설정에 따라 이 메시지가 스팸으로 이동되었습니다.",
    spam_tip_filter: "스팸 필터가 이 메시지를 스팸일 가능성이 높은 것으로 표시했습니다.",
    spam_tip_filter_unconfirmed:
      "스팸 필터가 이 메시지를 표시했으며, 발신자를 확인하는 검사도 통과하지 못했습니다.",
    spam_tip_caution: "발신자를 신뢰하지 않는다면 링크나 첨부 파일을 열거나 개인 정보를 공유하지 마세요.",
    attachment_chips_more: "+{{count}}개 더",
    page_of_total: "{{total}} 중 {{current}} 페이지",
    page_jump_newest: "최신",
    page_jump_oldest: "가장 오래됨",
    page_jump_go_to: "페이지로 이동",
    page_jump_input: "페이지 번호",
    page_jump_invalid: "1에서 {{total}} 사이의 페이지를 입력하세요",
    total_pages_label: "{{count}} 페이지",
    loading_preview: "미리보기 로드 중…",
    preview_failed: "미리보기를 불러오지 못했습니다. 이메일을 열어 확인하세요.",
    pdf_preview_failed:
      "이 PDF는 여기에 표시할 수 없습니다. 열려면 다운로드하세요.",
    pdf_password_title: "이 PDF는 암호로 보호되어 있습니다",
    pdf_password_description:
      "이 PDF를 보려면 암호를 입력하세요. 암호는 이 기기에만 남습니다.",
    pdf_password_label: "PDF 암호",
    pdf_password_incorrect: "암호가 올바르지 않습니다. 다시 시도하세요.",
    pdf_password_submit: "열기",
    pdf_password_protected: "암호 보호됨",
    move_n_conversations: "{{ count }}개 대화 이동",
    move_n_conversations_other: "{{count}}개 대화 이동",
    view_message: "메시지 보기",
    open_full_view: "전체 보기로 열기",
    block_sender_spam_warning:
      "이 보낸 사람의 새 이메일은 스팸으로 이동합니다. 나중에 차단 목록에서 차단을 해제할 수 있습니다.",
    block_sender_confirm_message:
      "{{email}}을(를) 차단하시겠습니까? 더 이상 이메일을 받지 않습니다.",
    blocking: "차단 중...",
    block: "차단",
    unsubscribe_title: "구독 취소",
    unsubscribe_from_sender_title: "{{name}} 구독을 해지할까요?",
    unsubscribe_from_list_title: "이 목록의 구독을 해지할까요?",
    unsubscribe_one_click_body: "Aster Mail이 구독 해지 요청을 대신 보냅니다.",
    unsubscribe_mailto_body: "Aster Mail이 구독 해지 이메일을 대신 보냅니다.",
    unsubscribe_link_body: "이 발신자는 웹사이트에서 구독 해지를 처리합니다.",
    unsubscribe_senders_title: "발신자 {{count}}명의 구독을 해지할까요?",
    unsubscribe_bulk_body:
      "Aster Mail이 요청을 받는 각 발신자에게 구독 해지 요청을 보냅니다.",
    unsubscribe_confirm_message: "이 메일링 리스트의 구독을 취소하시겠습니까?",
    manual_unsubscribe_link: "수동 구독 취소 링크:",
    max_composers_warning:
      "작성 창은 최대 세 개까지 동시에 열 수 있습니다. 새 창을 열려면 하나를 닫으세요. 임시 저장 메일은 보관됩니다.",
    self_destruct_tooltip:
      "이 이메일은 타이머가 만료된 후 영구적으로 삭제됩니다",
    empty_snoozed_title: "다시 알림 설정된 이메일 없음",
    empty_snoozed_subtitle: "다시 알림 설정된 이메일이 여기에 표시됩니다",
    empty_scheduled_title: "예약된 메일 없음",
    empty_scheduled_subtitle:
      "나중에 보내도록 예약한 이메일이 여기에 표시됩니다",
    empty_alias_title: "이 별칭의 메일이 아직 없습니다",
    empty_alias_subtitle: "이 별칭으로 받거나 보낸 메일이 여기에 표시됩니다",
    list_loading: "불러오는 중",
    list_offline_waiting:
      "오프라인 상태입니다. 다시 연결되면 메일을 불러옵니다.",
    list_load_failed_title: "메일을 불러오지 못했습니다",
    all_on_page_selected:
      "이 페이지의 모든 {{ count }}개 대화가 선택되었습니다.",
    select_all_in_folder: "{{ folder }}의 모든 {{ count }}개 대화 선택",
    select_all_in_folder_unknown: "{{ folder }}의 모든 대화 선택",
    all_in_folder_selected_unknown:
      "{{ folder }}의 모든 대화가 선택되었습니다.",
    all_in_folder_selected: "모든 {{ count }}개 대화가 선택되었습니다.",
    reply_subject_prefix: "Re:",
    reply_from_mismatch_title: "다른 주소로 답장할까요?",
    reply_from_mismatch_message:
      "이 이메일은 {{ received }}에서 수신했지만 답장은 {{ selected }}에서 전송됩니다. 다른 주소로 답장하면 해당 주소가 발신자에게 노출되거나 답장이 거부될 수 있습니다.",
    reply_from_mismatch_use_received: "수신 주소 사용",
    sending_disabled_badge: "보내기 비활성화됨",
    shake_feedback_prompt: "제대로 작동하지 않는 부분이 있나요? 알려 주세요.",
    shake_feedback_send: "의견 보내기",
    shake_feedback_dismiss: "괜찮습니다",
    reply_from_mismatch_banner:
      "이 이메일은 {{ received }}(으)로 받았지만 답장은 {{ selected }}에서 보내집니다.",
    reply_from_mismatch_banner_switch: "{{ received }}에서 보내기",
    reply_from_mismatch_send_anyway: "그대로 보내기",
    reply_from_unknown_title: "보내는 주소를 확인하세요",
    reply_from_unknown_message:
      "Aster가 이 이메일을 받은 주소를 확인할 수 없습니다. 답장은 {{ selected }}에서 전송됩니다. 다른 주소에서 보내려면 취소한 다음 먼저 주소를 선택하세요.",
    forward_subject_prefix: "Fwd:",
    forward_as_attachment: "첨부 파일로 전달",
    forward_as_attachment_failed:
      "이 이메일을 첨부하지 못했습니다. 다시 시도하세요.",
    priority: "중요도",
    priority_high: "높음",
    priority_normal: "보통",
    priority_low: "낮음",
    high_priority: "높은 중요도",
    low_priority: "낮은 중요도",
    edit_subject: "제목 편집",
    reset_subject: "제목 초기화",
    field_not_editable: "이 필드는 편집할 수 없습니다",
    reply_quote_header: "{{date}}, {{name}} 작성:",
    download_file_named: "{{filename}} 다운로드",
    to_recipients_prefix: "{{ recipients }}에게",
    received_on_prefix: "{{ address }}(으)로 수신",
    received_via_alias: "별칭 {{ address }}(으)로 전달됨",
    alias_sender_leaked_title: "이 주소가 유출되었거나 판매되었을 수 있습니다",
    alias_sender_unexpected:
      "{{ domain }}은(는) {{ address }}에 저장한 웹사이트가 아닙니다.",
    alias_sender_ghost:
      "{{ domain }}에서 고스트 별칭 {{ address }}(으)로 메일을 보냈지만, 이 대화에서 보낸 메일이 없습니다.",
    alias_sender_disable: "이 주소 끄기",
    alias_sender_approve: "이 발신자는 괜찮음",
    exact_sent: "보냄: {{ date }}",
    exact_received: "받음: {{ date }}",
    forwarded_via: "{{ address }} 경유",
    forwarded_by_label: "전달자",
    new_reaction: "새 반응",
    load_external_content: "외부 콘텐츠 불러오기",
    external_content_hidden: "외부 콘텐츠가 숨겨져 있습니다",
    show_external_content: "콘텐츠 표시",
    trackers_blocked_count: "차단된 추적기: {{count}}",
    trackers_stay_blocked: "콘텐츠를 표시해도 추적기는 계속 차단됩니다.",
    always_load_images_from: "{{domain}}의 이미지 항상 불러오기",
    image_loading_settings: "이미지 설정",
    image: "이미지",
    images: "이미지",
    tracker: "추적기",
    trackers: "추적기",
    font: "글꼴",
    fonts: "글꼴",
    stylesheet: "스타일시트",
    trash_auto_delete_notice:
      "메시지는 휴지통으로 이동한 후 {{ days }}일이 지나면 삭제됩니다.",
    spam_auto_delete_notice: "스팸의 메시지는 {{ days }}일 후 삭제됩니다.",
    trash_auto_delete_notice_family:
      "메시지는 가족 관리자 설정에 따라 휴지통으로 이동한 후 {{ days }}일이 지나면 삭제됩니다.",
    spam_auto_delete_notice_family:
      "스팸의 메시지는 가족 관리자 설정에 따라 {{ days }}일 후 삭제됩니다.",
    insert_link_title: "링크 삽입",
    add_link_to_selection: '"{{text}}"에 링크 추가',
    url_label: "URL",
    link_text_optional: "링크 텍스트 (선택사항)",
    advanced_search: "고급 검색",
    search_scope_label: "검색 범위",
    search_scope_all: "모든 메일",
    search_from_placeholder: "보낸 사람...",
    search_to_placeholder: "받는 사람...",
    search_subject_placeholder: "제목에 포함된 단어",
    search_has_words_placeholder: "메시지에 포함된 단어",
    search_does_not_have_placeholder: "제외할 단어",
    search_has_words: "포함하는 단어",
    search_section_message: "메일",
    search_section_filters: "필터",
    search_does_not_have: "포함하지 않는 단어",
    search_size_label: "크기",
    search_size_op: "보다",
    search_size_unit: "MB",
    search_size_greater: "크다",
    search_size_less: "작다",
    search_date_within: "날짜 범위",
    search_within_any: "언제든지",
    search_within_1_day: "1일",
    search_within_3_days: "3일",
    search_within_1_week: "1주일",
    search_within_2_weeks: "2주일",
    search_within_1_month: "1개월",
    search_within_3_months: "3개월",
    search_within_6_months: "6개월",
    search_within_1_year: "1년",
    search_message_content: "메시지 내용 검색",
    create_filter: "필터 만들기",
    search_placeholder_hint: "검색어 입력...",
    try_adjusting_filters: "필터를 조정하거나 다른 검색어로 검색해 보세요",
    no_emails_match_query: '"{{query}}"와 일치하는 이메일이 없습니다',
    showing_results_for: '"{{corrected}}" 검색 결과를 표시합니다',
    search_instead_for: '대신 "{{original}}" 검색',
    more_folders_count: "{{count}}개 폴더 더",
    folder_item_count: "{{count}}개 항목",
    folder_item_count_singular: "{{count}}개 항목",
    indexing_messages: "메시지 인덱싱 중...",
    message_download_status: "메시지 다운로드 상태: {{total}}개 중 {{done}}개",
    message_download_count: "다운로드한 메시지: {{done}}개",
    estimated_time_remaining: "예상 남은 시간: {{duration}}",
    download_paused: "다운로드 일시중지됨",
    pause_download_action: "일시중지",
    resume_download_action: "재개",
    search_index_title: "메일 색인 중",
    search_index_paused_title: "색인 일시정지됨",
    search_index_progress: "{{total}}개 중 {{done}}개 색인됨",
    search_index_progress_unknown: "{{done}}개 색인됨",
    search_index_why:
      "메일이 종단 간 암호화되어 있으므로 사용자의 기기에서만 검색할 수 있습니다. Aster는 메시지 목록을 다운로드하고 보낸 사람, 제목, 날짜를 해독하여 이 브라우저에만 보관되는 비공개 색인을 만듭니다. 색인은 로그인하는 브라우저나 기기마다 한 번 만들어지며, 이후 메일이 도착하거나 바뀌거나 삭제될 때 조용히 업데이트됩니다. 진행 중에도 일치하는 결과가 표시되며 언제든지 일시 중지할 수 있습니다.",
    search_index_why_content:
      "내용 검색이 켜져 있어 메시지 본문도 색인됩니다. 시간이 더 걸리고 이 기기의 저장 공간을 더 사용합니다.",
    search_index_resume: "재개",
    search_searching_title: "메일 검색 중",
    search_index_preparing: "비공개 색인을 준비하는 중",
    search_index_eta_under_minute: "1분 미만 남음",
    search_index_eta_minutes: "약 {{value}}분 남음",
    search_index_eta_hours: "약 {{value}}시간 남음",
    search_index_live_hint: "일치하는 메일은 찾는 즉시 표시됩니다.",
    search_searching_more: "더 많은 메일 검색 중",
    search_index_why_label: "검색에 색인이 필요한 이유",
    searching_message_content: "메시지 내용 검색",
    search_taking_too_long: "검색에 시간이 너무 오래 걸립니다",
    search_refine_terms: "더 구체적인 검색어로 검색 범위를 좁혀 보세요.",
    refine_your_search_action: "검색어 다듬기",
    turn_off_indexing_action: "색인 생성 끄기",
    search_message_content_help: "메시지 내용 검색",
    search_message_content_help_body:
      "메시지는 엔드투엔드 암호화되어 있으므로 본문을 검색하려면 먼저 이 기기에 다운로드하고 색인을 만들어야 합니다. 저장 공간을 많이 사용할 수 있습니다. 색인은 이 기기를 벗어나지 않으며 로그아웃하면 삭제됩니다.",
    op_search_by_sender: "발신자로 검색",
    op_search_by_recipient: "수신자로 검색",
    op_search_in_subject: "제목에서 검색",
    op_has_attachments: "첨부 파일 있음",
    op_has_pdf: "PDF 있음",
    op_has_image: "이미지 있음",
    op_has_document: "문서 있음",
    op_has_spreadsheet: "스프레드시트 있음",
    op_has_video: "동영상 있음",
    op_has_audio: "오디오 있음",
    op_has_archive: "압축 파일 있음",
    op_unread_emails: "읽지 않은 이메일",
    op_starred_emails: "별표 표시된 이메일",
    op_read_emails: "읽은 이메일",
    op_in_inbox: "받은 편지함",
    op_in_sent: "보낸 편지함",
    op_in_trash: "휴지통",
    op_in_drafts: "임시 보관함",
    chip_any_time: "모든 기간",
    chip_last_7_days: "최근 7일",
    chip_last_30_days: "최근 30일",
    chip_last_6_months: "최근 6개월",
    chip_last_year: "최근 1년",
    chip_older_than_year: "1년 이전",
    chip_custom_range: "기간 지정",
    chip_has_attachment: "첨부파일 있음",
    chip_attachment_image: "이미지",
    chip_attachment_document: "문서",
    chip_attachment_pdf: "PDF",
    chip_attachment_video: "동영상",
    chip_is_unread: "읽지 않음",
    chip_name_or_email: "이름 또는 이메일",
    chip_no_people: "일치하는 사람이 없습니다",
    chip_advanced_search: "고급 검색",
    chip_everywhere: "모든 위치",
    chip_everywhere_hint: "스팸 및 휴지통 포함",
    spam_trash_hidden_notice:
      "스팸과 휴지통에 검색과 일치하는 메일이 있습니다.",
    search_index_partial:
      "이 기기에서 메일 색인이 아직 완료되지 않아 일부 메시지가 검색 결과에서 누락될 수 있습니다.",
    search_index_incomplete:
      "이 기기에서 검색 색인의 일부를 읽지 못했으므로 이 결과에서 일부 메일이 빠졌을 수 있습니다.",
    view_spam_trash_messages: "메일 보기",
    search_scope_anywhere: "메일, 스팸, 휴지통",
    op_in_anywhere: "스팸과 휴지통을 포함한 전체",
    op_before_date: "날짜 이전",
    op_after_date: "날짜 이후",
    op_from_today: "오늘",
    op_from_yesterday: "어제",
    op_from_this_week: "이번 주",
    op_from_last_week: "지난 주",
    op_from_this_month: "이번 달",
    op_from_last_month: "지난 달",
    op_larger_than: "보다 크다",
    op_smaller_than: "보다 작다",
    op_size_range: "크기 범위",
    op_search_filename: "파일 이름으로 검색",
    op_search_by_label: "라벨로 검색",
    op_search_by_folder: "폴더로 검색",
    op_search_by_message_id: "메시지 ID로 검색",
    op_exclude_sender: "발신자 제외",
    op_without_attachments: "첨부 파일 없음",
    tracking_protection: "추적 방지",
    spy_pixels_blocked: "스파이 픽셀 차단됨",
    links_cleaned: "링크 정리됨",
    email_is_clean: "이 이메일에서 추적 요소가 감지되지 않았습니다.",
    param_removed_from_n_links: "{{count}}개 링크에서 {{param}} 제거됨",
    n_blocked: "{{count}}개 차단됨",
    official_sender: "Aster 공식 주소",
    official_sender_desc:
      "이 메시지는 Aster 공식 주소에서 발송되었습니다. Aster는 이메일로 비밀번호나 복구 문구를 요청하지 않습니다.",
    system_sender_no_replies:
      "이 주소는 자동 메시지를 보내며 답장을 받을 수 없습니다.",
    message_details: "메시지 세부 정보",
    message_headers: "메시지 헤더",
    message_id_label: "메시지 ID",
    size_label: "크기",
    encryption_label: "암호화",
    format_label: "형식",
    format_html: "HTML",
    format_plain_text: "일반 텍스트",
    format_html_and_plain_text: "HTML 및 일반 텍스트",
    location_label: "위치",
    zero_access_encrypted: "종단간 암호화됨",
    download_headers: "헤더 다운로드",
    copy_headers: "헤더 복사",
    headers_copied: "헤더가 복사되었습니다",
    no_raw_headers: "원시 헤더를 사용할 수 없습니다",
    show_headers: "헤더 표시",
    hide_headers: "헤더 숨기기",
    show_trimmed_content: "잘린 내용 표시",
    bounced: "반송됨",
    delivered: "전달됨",
    n_messages: "{{count}}개 메시지",
    attachment_singular: "첨부 파일 1개",
    load_attachments: "첨부 파일 불러오기",
    forwarded_count: "{{count}}회 전달됨",
    forwarded_count_k: "{{count}}k회 전달됨",
    last_forwarded: "마지막: {{ date }}",
    notification_new_email: "{{ sender }}님의 새 이메일",
    notification_reply: "{{ sender }}님이 답장했습니다",
    notification_mention: "{{ sender }}님이 회원님을 언급했습니다",
    filter_not_prefix: "아님:",
    filter_from: "보낸 사람: {{ value }}",
    filter_to: "받는 사람: {{ value }}",
    filter_contact: "연락처: {{ value }}",
    filter_subject: "제목: {{ value }}",
    filter_no_attachments: "첨부 파일 없음",
    filter_has_type: "{{ type }} 있음",
    filter_no_type: "{{ type }} 없음",
    filter_type_pdf: "PDF",
    filter_type_image: "이미지",
    filter_type_document: "문서",
    filter_type_spreadsheet: "스프레드시트",
    filter_type_video: "동영상",
    filter_type_audio: "오디오",
    filter_type_archive: "압축 파일",
    filter_read: "읽음",
    filter_not_starred: "별표 없음",
    filter_in: "폴더: {{ value }}",
    filter_before: "이전: {{ value }}",
    filter_after: "이후: {{ value }}",
    filter_date: "날짜: {{ value }}",
    filter_label: "라벨: {{ value }}",
    filter_folder: "폴더: {{ value }}",
    filter_filename: "파일 이름: {{ value }}",
    filter_id: "ID: {{ value }}",
    filter_larger: "보다 큼: {{ value }}",
    filter_smaller: "보다 작음: {{ value }}",
    filter_size: "크기: {{ value }}",
    sort_by: "정렬 기준",
    sort_date: "날짜",
    sort_field_sender: "보낸 사람",
    sort_field_subject: "제목",
    sort_field_size: "크기",
    sort_a_to_z: "가나다순",
    sort_z_to_a: "가나다 역순",
    sort_largest_first: "큰 순서",
    sort_smallest_first: "작은 순서",
    sort_waiting_for_index:
      "검색 색인이 끝나면 사용할 수 있습니다({{percent}}%)",
    sort_not_with_categories:
      "받은편지함 카테고리 사용 중에는 사용할 수 없습니다",
    sort_only_by_date_here: "여기서는 날짜순만 가능",
    list_load_more_failed: "메일을 더 불러오지 못했습니다.",
    newest_first: "최신순",
    oldest_first: "오래된순",
    archive_conversation_count: "대화 보관({{count}}개)",
    move_conversation_to_trash_count: "대화를 휴지통으로 이동({{count}}개)",
    translation_unsupported: "{{language}}은(는) 아직 지원하지 않습니다.",
    translation_unsupported_info_title: "번역되지 않은 이유",
    translation_unavailable_info_title: "번역되지 않은 이유",
    translation_unsupported_info_body:
      "번역은 전적으로 기기에서 이뤄지므로 Aster가 제공하는 언어 팩에서만 작동합니다. {{language}} 팩은 아직 없으며, 서버로 전송된 내용도 없습니다.",
    translation_unsupported_info_body_list:
      "번역은 전적으로 기기에서 이뤄지므로 Aster가 제공하는 언어 팩에서만 작동합니다. {{language}} 팩은 아직 없습니다. 지금 사용할 수 있는 언어: {{languages}}. 서버로 전송된 내용은 없습니다.",
    translation_unavailable_info_body:
      "기기 내 번역기가 이 메일을 끝까지 처리하지 못했습니다. 언어 팩을 아직 내려받는 중이거나, 메일에 여러 언어가 섞여 있거나, 대부분 이름, 숫자, 링크로 이뤄진 경우에 이런 일이 생길 수 있습니다. 서버로 전송된 내용은 없습니다.",
    more_folders_count_other: "폴더 {{count}}개 더",
    more_messages_count: "메시지 {{count}}개 더",
    more_messages_count_one: "메시지 {{count}}개 더",
    more_messages_count_other: "메시지 {{count}}개 더",
    reply_to_name: "{{name}}님에게 답장",
    reply_all_to_name: "{{name}}님 및 전체에게 답장",
    forward_message_heading: "메시지 전달",
    param_removed_from_n_links_other:
      "링크 {{count}}개에서 {{param}}을(를) 제거했습니다",
    bulk_archive_title: "메일 {{count}}개를 보관할까요?",
    bulk_archive_title_other: "메일 {{count}}개를 보관할까요?",
    bulk_delete_title: "메일 {{count}}개를 완전히 삭제할까요?",
    bulk_delete_title_other: "메일 {{count}}개를 완전히 삭제할까요?",
    bulk_spam_title: "메일 {{count}}개를 스팸으로 신고할까요?",
    bulk_spam_title_other: "메일 {{count}}개를 스팸으로 신고할까요?",
    bulk_trash_title: "메일 {{count}}개를 휴지통으로 옮길까요?",
    bulk_trash_title_other: "메일 {{count}}개를 휴지통으로 옮길까요?",
    confirm_bulk_action_count_description:
      "메일 {{count}}개 전체에 적용됩니다.",
    confirm_bulk_action_count_description_other:
      "메일 {{count}}개 전체에 적용됩니다.",
    confirm_bulk_action_scope_description:
      "{{scope}}에 있는 메일 {{count}}개 전체에 적용됩니다.",
    confirm_bulk_action_scope_description_other:
      "{{scope}}에 있는 메일 {{count}}개 전체에 적용됩니다.",
    remove_label: "레이블 제거",
    sender_rule_created:
      "이제 이 발신자의 새 메일은 {{category}}(으)로 들어옵니다.",
    sender_rule_offer:
      "{{sender}}의 메일을 {{category}}(으)로 자주 옮기고 있습니다. 자동으로 처리할까요?",
    category_future_prompt_one:
      "{{category}}(으)로 이동했습니다. {{sender}}의 이후 메시지에도 적용할까요?",
    category_future_prompt_many:
      "{{category}}(으)로 이동했습니다. 이 발신자 {{count}}명의 이후 메시지에도 적용할까요?",
    category_future_done_one:
      "{{sender}}의 이후 메시지는 {{category}}(으)로 이동합니다.",
    category_future_done_many:
      "이 발신자 {{count}}명의 이후 메시지는 {{category}}(으)로 이동합니다.",
    screener_everyone_at: "@{{domain}}의 모든 발신자",
    screener_result_let_in:
      "{{who}}을(를) 허용했습니다. 이메일 {{count}}개를 {{place}}(으)로 옮겼습니다.",
    screener_result_let_in_one:
      "{{who}}을(를) 허용했습니다. 이메일 {{count}}개를 {{place}}(으)로 옮겼습니다.",
    screener_result_blocked:
      "{{who}}을(를) 차단했습니다. 이메일 {{count}}개를 휴지통으로 옮겼습니다.",
    screener_result_blocked_one:
      "{{who}}을(를) 차단했습니다. 이메일 {{count}}개를 휴지통으로 옮겼습니다.",
    screener_result_spam:
      "{{who}}을(를) 스팸으로 보냈습니다. 이메일 {{count}}개를 스팸으로 옮겼습니다.",
    screener_result_spam_one:
      "{{who}}을(를) 스팸으로 보냈습니다. 이메일 {{count}}개를 스팸으로 옮겼습니다.",
    screener_sender_gone: "이 발신자는 다른 기기에서 이미 처리되었습니다.",
    screener_undo_failed: "실행 취소하지 못했습니다. 다시 시도하세요.",
    screener_banner_title: "새 발신자 {{count}}명이 기다리고 있습니다",
    screener_banner_title_one: "새 발신자 {{count}}명이 기다리고 있습니다",
    screener_banner_body:
      "결정할 때까지 메일이 보류됩니다. 가장 오래된 메일은 {{count}}일째 기다리고 있습니다.",
    screener_banner_body_one:
      "결정할 때까지 메일이 보류됩니다. 가장 오래된 메일은 {{count}}일째 기다리고 있습니다.",
    screener_banner_body_today:
      "결정할 때까지 메일이 보류됩니다. 가장 오래된 메일은 오늘 도착했습니다.",
    screener_review: "발신자 검토",
    screener_title: "새 발신자",
    screener_subtitle:
      "{{count}}명 대기 중, 오래된 순. 발신자는 내 결정을 알 수 없습니다.",
    screener_subtitle_one:
      "{{count}}명 대기 중. 발신자는 내 결정을 알 수 없습니다.",
    screener_back_to_inbox: "받은 편지함으로 돌아가기",
    screener_let_in: "허용",
    screener_block: "차단",
    screener_let_in_options: "{{name}} 허용 옵션",
    screener_block_options: "{{name}} 차단 옵션",
    screener_menu_who: "대상",
    screener_menu_deliver_to: "받을 위치",
    screener_menu_their_mail: "메일 처리",
    screener_only_address: "{{address}}만",
    screener_everyone_at_domain: "@{{domain}}의 모든 발신자",
    screener_block_completely: "완전히 차단",
    screener_block_completely_hint:
      "대기 중인 메일은 휴지통으로 이동하고 이후 메일은 전달되지 않습니다.",
    screener_block_spam: "스팸으로 보내기",
    screener_block_spam_hint: "대기 중인 메일과 이후 메일이 스팸으로 갑니다.",
    screener_waiting_days: "{{count}}일째 대기 중",
    screener_waiting_days_one: "{{count}}일째 대기 중",
    screener_waiting_today: "오늘 도착",
    screener_show_all: "이메일 {{count}}개 모두 보기",
    screener_show_fewer: "간단히 보기",
    screener_more_hidden: "이메일 {{count}}개는 여기에서 볼 수 없습니다.",
    screener_more_hidden_one: "이메일 {{count}}개는 여기에서 볼 수 없습니다.",
    screener_no_preview: "이 이메일은 여기에서 볼 수 없습니다.",
    screener_read_only:
      "일반 텍스트로 표시됩니다. 발신자를 허용할 때까지 링크와 이미지는 꺼져 있습니다.",
    screener_empty_title: "대기 중인 발신자 없음",
    screener_empty_body: "새 발신자는 여기와 받은 편지함에 표시됩니다.",
    screener_off_title: "발신자 확인이 꺼져 있습니다",
    screener_off_body: "처음 메일을 보낸 사람의 메일을 보류하려면 켜세요.",
    screener_open_settings: "발신자 확인 설정",
    screener_load_failed: "새 발신자를 불러오지 못했습니다.",
    screener_shortcut_let_in: "허용",
    screener_shortcut_block: "차단",
    screener_shortcut_move: "다음 또는 이전",
    screener_shortcut_undo: "실행 취소",
    screener_deciding: "선택을 저장하는 중",
    screener_more_choices: "{{name}} 추가 옵션",
  },
  auth: {
    mail_mobile_platforms: "iPhone, iPad 및 Android",
    mail_desktop_platforms: "Windows, Mac 및 Linux",
    download_apps_sync_note:
      "메일, 연락처, 설정이 로그인한 모든 기기에서 동기화됩니다.",
    custom_domain_later_note: "나중에 설정에서 도메인을 추가할 수 있습니다.",
    notifications_private_note:
      "받을 알림은 설정에서 언제든지 선택할 수 있습니다.",
    turn_on_notifications: "알림 켜기",
    recovery_codes_only_way:
      "Aster는 비밀번호를 볼 수 없고 메일을 읽을 수도 없습니다. 비밀번호를 잊어버리면 계정을 복구하는 데 이 코드가 필요합니다.",
    password_requirements: "비밀번호 요구 사항",
    account_chooser_title: "계정 선택",
    account_chooser_body: "이 주소는 이 기기에 로그인된 계정과 일치하지 않습니다. 계속하려면 계정을 선택하세요.",
    account_chooser_signed_out_body:
      "계속하려면 이 기기에 저장된 계정을 선택하세요.",
    account_chooser_empty: "이 기기에 로그인된 계정이 없습니다.",
    passkey_verification: "패스키로 인증",
    use_passkey_or_key:
      "이 기기, 비밀번호 관리자 또는 보안 키에 있는 패스키를 사용하세요",
    use_passkey_instead: "대신 패스키 사용",
    sign_in: "로그인",
    sign_out: "로그아웃",
    sign_up: "가입",
    your_accounts: "내 계정",
    greeting: "안녕하세요, {{name}}님",
    greeting_morning: "좋은 아침이에요",
    greeting_afternoon: "좋은 오후예요",
    greeting_evening: "좋은 저녁이에요",
    greeting_comma: ",",
    greeting_night: "늦은 밤이에요",
    manage_account: "Aster 계정 관리",
    sign_out_all: "모든 계정에서 로그아웃",
    session_expired_tag: "세션 만료됨",
    default_account: "기본",
    change_photo: "사진 변경",
    add_another_account: "다른 계정 추가",
    resubscribe_to_aster: "Aster 다시 구독하기",
    switch_to_account: "이 계정으로 전환",
    email_copied: "이메일 복사됨",
    remove_account: "이 기기에서 제거",
    account_limit_for_plan:
      "현재 요금제는 최대 {{max}}개의 로그인 계정을 허용합니다. 더 추가하려면 업그레이드하세요.",
    email: "이메일",
    password: "비밀번호",
    confirm_password: "비밀번호 확인",
    forgot_password: "비밀번호를 잊으셨나요?",
    reset_password: "비밀번호 재설정",
    remember_me: "로그인 상태 유지",
    create_account: "계정 만들기",
    already_have_account: "이미 계정이 있으신가요?",
    dont_have_account: "계정이 없으신가요?",
    terms_of_service: "서비스 이용약관",
    privacy_policy: "개인정보 처리방침",
    username: "사용자 이름",
    sign_in_to_aster: "Aster에 로그인",
    enter_credentials: "계정에 접근하려면 자격 증명을 입력하세요",
    signing_in: "로그인 중...",
    keep_signed_in: "로그인 상태 유지",
    back_to_inbox: "받은 편지함으로 돌아가기",
    back_to_link_device: "기기 연결으로 돌아가기",
    enter_password_placeholder: "비밀번호를 입력하세요",
    authenticating: "인증 중...",
    fetching_auth_data: "인증 데이터 가져오는 중...",
    verifying_credentials: "자격 증명 확인 중...",
    sign_in_enhanced_unavailable:
      "Aster Mail에서 이 계정에 강화된 로그인 보호를 사용할 수 없어 아직 로그인되지 않았습니다. 다른 기기에서 암호를 변경했다면 다시 로그인하여 표준 보호로 계속하세요.",
    sign_in_older_method_requested:
      "서버가 이 기기에 계정의 이전 로그인 방법을 사용하도록 요청했기 때문에 아직 로그인되지 않았습니다. 다른 기기에서 비밀번호를 변경한 경우가 아니라면 이런 일은 일어나지 않아야 합니다. 비밀번호를 변경했다면 다시 로그인하여 계속하세요. 변경하지 않았다면 이 기기에서 로그인하지 말고 지원팀에 문의하세요.",
    sign_in_standard_protection:
      "강화된 로그인 보호를 지금 사용할 수 없어 표준 보호로 로그인했습니다.",
    sign_in_enhanced_required:
      "Aster Mail에서 강화된 로그인 보호를 사용할 수 없어 로그인되지 않았습니다. 이 기기는 강화된 보호로만 이 계정에 로그인합니다. 몇 분 후에 다시 시도하세요.",
    checkout_link_expired:
      "이 로그인 링크가 만료되었습니다. 사용자 이름과 비밀번호로 로그인하세요.",
    decrypting_vault: "키 금고 복호화 중...",
    getting_user_info: "사용자 정보 가져오는 중...",
    checkout_confirm_title: "로그인 완료",
    checkout_confirm_description:
      "구매가 완료되었습니다. 메일함을 열려면 {{email}}(으)로 계속하세요.",
    checkout_confirm_description_crypto:
      "계정이 준비되었습니다. 결제를 완료하려면 {{email}}(으)로 계속하세요.",
    enter_backup_code: "백업 코드 입력",
    backup_code_length_error:
      "백업 코드는 12자입니다(이전 코드는 8자). 코드를 확인하고 다시 시도하세요.",
    two_fa_temporarily_locked:
      "실패 횟수가 너무 많습니다. 2단계 인증이 약 15분 동안 잠겼습니다.",
    two_fa_code_already_used:
      "이 코드는 방금 사용되었습니다. 인증 앱에 새 코드가 표시될 때까지 기다린 후 다시 시도하세요.",
    too_many_2fa_attempts:
      "2FA 시도가 너무 많습니다. 몇 분 기다린 후 다시 시도하세요.",
    sign_in_session_expired:
      "로그인 세션이 만료되었습니다. 돌아가서 다시 로그인하세요.",
    backup_codes_remaining_after_login: "남은 백업 코드 {{count}}개",
    backup_code_description: "로그인하려면 백업 코드 중 하나를 입력하세요",
    backup_code_single_use: "각 백업 코드는 한 번만 사용할 수 있습니다",
    backup_code_placeholder: "XXXX-XXXX-XXXX",
    use_authenticator_instead: "대신 인증 앱 사용",
    recovery_code_in_backup_field:
      "백업 코드가 아니라 복구 코드입니다. 이 코드를 사용하려면 복구 코드로 비밀번호를 재설정하세요.",
    reset_with_recovery_code: "복구 코드로 재설정",
    no_backup_codes_title: "패스키 없이 로그인",
    no_backup_codes_description:
      "백업 코드는 인증 앱과 함께 제공되는데, 이 계정은 인증 앱을 사용하지 않습니다. 패스키 없이 로그인하려면 복구 코드 중 하나로 비밀번호를 재설정하세요. 메일, 연락처, 설정은 그대로 유지되며 이후 새 패스키를 추가할 수 있습니다.",
    try_passkey_again: "패스키 다시 시도",
    two_factor_auth_title: "이중 인증",
    enter_2fa_code: "인증 앱의 6자리 코드를 입력하세요",
    use_backup_code_instead: "대신 백업 코드 사용",
    recovery_codes_warning:
      "복구 코드가 없으면, 비밀번호를 잊었을 때 아무도 이 계정을 다시 열어줄 수 없으며 암호화된 데이터는 영영 되돌릴 수 없습니다. 저장하지 않고 계속하시겠습니까?",
    create_aster_account: "Aster 계정 만들기",
    create_your_free_account: "무료 계정 만들기",
    one_account_all_services:
      "모든 Aster 서비스를 위한 하나의 계정. 무료, 안전하며 비공개입니다.",
    create_free_account: "무료 계정 만들기",
    sign_in_existing: "기존 계정에 로그인",
    your_new_aster_address: "새 Aster Mail 주소",
    profile_color: "프로필 색상",
    secure_your_account: "계정 보호",
    create_strong_password: "계정을 보호하기 위한 강력한 비밀번호를 만드세요",
    setting_up_account: "계정 설정 중",
    save_recovery_codes: "복구 코드 저장",
    store_codes_safely:
      "비밀번호 관리자나 인쇄물처럼 안전한 곳에 보관하세요. 각 코드는 한 번만 사용할 수 있습니다.",
    download_key: "키 다운로드",
    download_as_text: "텍스트로 다운로드",
    recovery_download_failed:
      "파일을 다운로드하지 못했습니다. 다시 시도해 주세요.",
    add_backup_email: "백업 이메일 추가",
    skip_for_now: "지금은 건너뛰기",
    create_your_account: "계정 만들기",
    welcome_workspace_subtitle:
      "Aster에 오신 것을 환영합니다. 사용자 이름을 선택해 시작하세요.",
    username_placeholder: "사용자 이름",
    switch_domain: "도메인 전환",
    sign_in_domain_hint:
      "주소에 있는 도메인을 선택하세요. 잘 모르겠다면 둘 중 아무거나 선택해도 됩니다.",
    terms_footer_continue:
      "계속하면 Aster의 다음 문서를 읽고 동의한 것으로 간주됩니다.",
    terms_footer_next:
      "위의 다음을 클릭하면 Aster의 다음 문서를 읽고 동의한 것으로 간주됩니다.",
    create_a_password: "비밀번호 만들기",
    recommend_strong_password:
      "대문자, 소문자, 숫자를 포함해 12자 이상 사용하세요",
    downloading: "다운로드 중...",
    copy_key: "키 복사",
    copy_codes: "코드 복사",
    copy_codes_to_clipboard: "클립보드에 복사",
    password_recovery_email: "비밀번호 복구 이메일",
    recovery_email_step_desc:
      "복구 코드를 분실해도 계정에 다시 들어갈 수 있도록 이메일 주소를 추가하세요.",
    download_apps_title: "모바일 및 데스크톱 앱 다운로드",
    download_apps_desc: "모든 기기에서 받은편지함을 이용하세요.",
    mail_mobile: "Mail Mobile",
    mail_mobile_desc: "휴대폰에서 암호화된 이메일을 읽고 보내세요.",
    mail_desktop: "Mail Desktop",
    mail_desktop_desc: "Windows, macOS, Linux용 데스크톱 앱.",
    notifications_step_title: "브라우저 알림 켜기",
    notifications_step_desc:
      "이 탭이 백그라운드에 있어도 새 메일이 도착하면 알림을 받으세요.",
    notifications_turned_on: "알림이 켜졌습니다",
    notifications_blocked_hint:
      "알림이 차단되어 있습니다. 알림을 켜려면 브라우저 설정에서 이 사이트의 알림을 허용하세요.",
    notifications_sample_body:
      "새 메일이 도착하면 이와 같은 알림을 받게 됩니다.",
    notification_preview_title: "새 메시지",
    notification_preview_body: "받은편지함에 새 메시지가 있습니다.",
    turn_on: "켜기",
    addresses_step_title: "용도별 주소 만들기",
    addresses_step_desc:
      "업무, 뉴스레터, 쇼핑용 주소를 추가하세요. 모두 같은 받은편지함으로 도착합니다.",
    address_n: "주소 {{n}}",
    address_must_begin_end_alphanumeric:
      "이메일 주소는 문자 또는 숫자로 시작하고 끝나야 합니다.",
    addresses_step_check_failed:
      "보안 확인을 완료하지 못했습니다. 다시 시도하거나 이 단계를 건너뛰세요.",
    custom_domain_step_title: "사용자 지정 도메인으로 주소 개인화",
    custom_domain_step_desc: "내 소유 도메인의 주소로 메일을 주고받으세요.",
    custom_domain_own: "이미 소유한 도메인 설정",
    custom_domain_own_desc:
      "어떤 등록기관의 도메인이든 몇 분 안에 연결할 수 있습니다.",
    custom_domain_new: "새 도메인 구매",
    custom_domain_new_desc: "Aster를 떠나지 않고 도메인을 검색하고 구매하세요.",
    recovery_email_required_gate_title: "복구 이메일 필요",
    recovery_email_required_gate_desc:
      "추가 계정을 만들려면 복구 이메일이 필요합니다. 이를 통해 모든 계정을 보호할 수 있습니다.",
    username_min_length: "3자 이상 입력하세요",
    username_max_length: "40자 미만으로 입력하세요.",
    username_alphanumeric:
      "영문자, 숫자, 점을 사용할 수 있습니다. 점은 처음, 끝, 연속으로 쓸 수 없습니다.",
    username_not_available:
      "이 사용자 이름은 사용할 수 없습니다. 다른 이름을 입력하세요.",
    password_req_length: "최소 8자",
    password_req_uppercase: "대문자 하나",
    password_req_lowercase: "소문자 하나",
    password_req_number: "숫자 하나",
    password_max_length_register: "128자 미만으로 입력하세요.",
    password_invalid_chars: "표준 키보드 문자만 사용하세요.",
    password_error_length: "비밀번호는 8자 이상이어야 합니다.",
    password_error_length_register: "비밀번호는 12자 이상이어야 합니다.",
    complete_captcha_first: "계속하려면 보안 확인을 완료하세요.",
    password_error_uppercase: "대문자를 하나 이상 포함하세요.",
    password_error_lowercase: "소문자를 하나 이상 포함하세요.",
    password_error_number: "숫자를 하나 이상 포함하세요.",
    password_hint_length: "12자 이상 사용하세요",
    password_hint_case: "대문자와 소문자를 모두 넣으세요",
    password_hint_number: "숫자를 하나 이상 넣으세요",
    password_hint_confirm: "확인을 위해 다시 입력하세요",
    password_hint_good: "사용할 수 있는 비밀번호입니다",
    password_rule_length: "12자 이상",
    password_rule_case: "대문자와 소문자",
    password_rule_number: "숫자 1개 이상",
    passwords_match: "비밀번호가 일치합니다",
    download_codes_pdf: "PDF로 다운로드",
    passwords_do_not_match_register:
      "비밀번호가 일치하지 않습니다. 다시 입력하세요.",
    registration_failed:
      "가입이 완료되지 않아 계정이 생성되지 않았습니다. 처음부터 다시 시도하세요.",
    recovery_codes_copied: "복구 코드가 복사되었습니다",
    recovery_code_copied: "복구 코드가 복사되었습니다",
    click_eye_reveal: "먼저 눈 아이콘을 클릭하여 코드를 표시하세요",
    continue_without_download: "다운로드 없이 계속",
    please_enter_recovery_email:
      "복구 이메일을 입력하세요. 비밀번호를 잊었을 때 이 이메일로 계정에 다시 접근할 수 있습니다.",
    please_enter_valid_email:
      "name@example.com과 같은 유효한 이메일 주소를 입력하세요.",
    recovery_email_conflict:
      "이 주소는 이미 최대 20개의 Aster 계정에 사용되고 있습니다. 다른 주소를 사용하세요.",
    failed_save_recovery_email:
      "복구 이메일을 저장하지 못했습니다. 다시 시도하세요. 현재 복구 설정은 변경되지 않았습니다.",
    recovery_phrase_title: "복구 문구를 저장하세요",
    recovery_phrase_desc:
      "이 12개 단어는 비밀번호를 잊었을 때 계정과 모든 암호화된 메일을 완전히 복원할 수 있는 유일한 방법입니다. 순서대로 적어 안전한 오프라인 장소에 보관하세요.",
    recovery_phrase_copied: "복구 문구가 복사되었습니다",
    recovery_phrase_reveal: "먼저 눈 아이콘을 클릭하여 문구를 표시하세요",
    recovery_phrase_saved_checkbox: "복구 문구를 안전한 곳에 저장했습니다",
    recovery_phrase_skip_warning:
      "복구 문구가 없으면, 비밀번호를 잊는 순간 암호화된 메일과 별칭을 영영 잃게 됩니다. 저장하지 않고 계속하시겠습니까?",
    recovery_phrase_confirm_title: "복구 문구 확인",
    recovery_phrase_confirm_desc:
      "문구를 저장했는지 확인하기 위해 올바른 단어를 선택하세요.",
    recovery_phrase_confirm_word_prompt: "단어 #{n}",
    recovery_phrase_confirm_error:
      "일치하지 않는 단어가 있습니다. 저장한 문구를 확인하고 다시 시도하세요.",
    recovery_phrase_skip_check: "저장했습니다. 이 확인 건너뛰기",
    forgot_method_full_restore: "전체 복원",
    forgot_method_access_only: "접근만 가능",
    forgot_method_phrase_title: "복구 문구 사용",
    forgot_method_phrase_desc:
      "12개 단어 문구를 입력하세요. 모든 메일, 별칭, 설정이 복원됩니다.",
    forgot_method_code_title: "복구 코드 사용",
    forgot_method_code_desc:
      "ASTER 복구 코드 중 하나를 입력하세요. 모든 메일, 별칭, 설정이 복원됩니다.",
    forgot_method_email_title: "재설정 링크 이메일로 받기",
    forgot_method_email_desc:
      "계정에 다시 접근할 수 있습니다. 재설정 이전의 암호화된 메일은 나중에 문구나 코드를 찾지 못하는 한 다시 읽을 수 없습니다.",
    phrase_recovery_failed:
      "이 문구는 이 계정과 일치하지 않습니다. 단어와 이메일 주소를 확인하세요.",
    reset_second_factor_title: "본인 확인",
    reset_second_factor_description:
      "이 계정은 2단계 인증을 사용합니다. 비밀번호를 재설정하기 전에 두 번째 인증 수단을 확인하세요.",
    reset_second_factor_backup_description:
      "계속하려면 백업 코드 중 하나를 입력하세요.",
    reset_second_factor_key_description:
      "계속하려면 이 계정에 등록된 보안 키 또는 패스키를 사용하세요.",
    reset_second_factor_use_key: "대신 보안 키 사용",
    reset_second_factor_use_key_button: "보안 키로 계속",
    no_ads_no_tracking: "광고 없음, 추적 없음",
    use_8_characters: "최소 8자를 사용하세요",
    try_12_characters: "보안 강화를 위해 12자 이상을 사용해 보세요",
    mix_case: "대문자와 소문자를 섞으세요",
    add_numbers: "숫자를 추가하세요",
    password_weak: "약함",
    password_fair: "보통",
    password_good: "좋음",
    password_strong: "강함",
    please_enter_email_address: "이메일 주소를 입력하세요.",
    please_enter_recovery_code: "복구 코드 중 하나를 입력하세요.",
    invalid_recovery_code:
      "이 코드는 이 계정과 일치하지 않습니다. 저장한 목록과 비교해 다시 입력하세요. 띄어쓰기와 대소문자는 구분하지 않습니다.",
    recovery_locked_out:
      "이 계정에서 복구 시도가 너무 많았습니다. {{time}} 후에 다시 시도할 수 있습니다. 코드는 하나도 사용되지 않았으므로 모두 그대로 남아 있습니다.",
    invalid_backup_code:
      "이 백업 코드가 일치하지 않습니다. 코드는 한 번만 사용할 수 있으니 목록에서 사용하지 않은 다음 코드를 사용해 보세요.",
    new_password_placeholder: "새 비밀번호",
    confirm_password_placeholder: "비밀번호 확인",
    email_address_placeholder: "이메일 주소",
    recovery_failed:
      "계정 복구를 완료하지 못했습니다. 처음부터 다시 시도하세요. 계정은 변경되지 않았습니다.",
    add_special_characters: "특수 문자를 추가하세요 (!@#$%)",
    recovery_code_retired:
      "이 복구 코드는 더 이상 사용할 수 없는 이전 세트의 코드입니다. 최신 세트의 코드를 입력하세요.",
    recovery_backup_older:
      "이 복구 코드로 여는 백업은 계정 키보다 오래되었습니다. 최신 세트의 코드를 입력하세요.",
    recovery_codes_start_with_aster:
      "복구 코드는 ASTER-XXXX-XXXX-XXXX-XXXX 형식입니다. 이전 코드는 ASTER-XXXX-XXXX-XXXX 형식입니다. 코드를 확인하고 다시 입력하세요.",
    verifying_recovery_code: "복구 코드 확인 중...",
    recovery_session_expired:
      "이 복구 세션은 종료되었습니다. 복구를 다시 시작하세요. 계정은 변경되지 않았습니다.",
    recovery_code_incomplete:
      "이 코드에 문자가 빠져 있습니다. 저장한 목록에 있는 그대로 전체 코드를 입력하세요.",
    recovery_already_finished:
      "이 복구는 이미 완료되었습니다. 다른 창에서 완료되었을 수 있습니다. 새 비밀번호로 로그인하거나 다른 복구 코드를 입력하세요.",
    recovery_enter_address: "Aster 주소를 입력하세요.",
    recovery_password_changed: "새 비밀번호가 설정되었습니다.",
    recovery_codes_lost_body:
      "이 페이지가 새로 고쳐져 새 복구 코드를 다시 표시할 수 없습니다. 로그인한 후 보안 설정에서 새 복구 코드를 만드세요.",
    recovering_account_data: "계정 데이터 복구 중...",
    generating_new_encryption_keys: "새 암호화 키 생성 중...",
    creating_new_recovery_codes: "새 복구 코드 생성 중...",
    encrypting_vault_new_password: "새 비밀번호로 금고 암호화 중...",
    creating_new_recovery_backup: "새 복구 백업 생성 중...",
    saving_new_credentials: "새 자격 증명 저장 중...",
    recover_your_account: "계정 복구",
    enter_email_associated: "복구하려는 계정의 주소를 입력하세요.",
    back_to_sign_in: "로그인으로 돌아가기",
    email_me_reset_link: "재설정 링크를 이메일로 보내기",
    reset_link_sent_title: "이메일을 확인하세요",
    resend_reset_link: "링크 다시 보내기",
    reset_link_sent_desc:
      "이 계정에 인증된 복구 이메일이 있으면 Aster이 재설정 링크를 보냈습니다. 링크는 30분 후에 만료됩니다. 이메일이 보이지 않으면 스팸 폴더를 확인하세요.",
    sending_reset_link: "재설정 링크 전송 중...",
    reset_your_password: "비밀번호 재설정",
    reset_choose_new_password: "계정의 새 비밀번호를 선택하세요.",
    reset_current_password: "현재 비밀번호",
    reset_current_password_keeps_keys:
      "현재 비밀번호를 입력하면 암호화 키가 그대로 유지되고 메일도 계속 읽을 수 있습니다. 모르는 경우 대신 복구 코드를 사용하세요.",
    reset_current_password_required:
      "현재 비밀번호를 입력하거나 대신 복구 코드를 사용하세요.",
    reset_legacy_login_salt:
      "현재 비밀번호로 이전 메일을 유지하려면 이전에 Aster를 사용한 기기에서 이 재설정 링크를 여세요. 그렇게 할 수 없다면 대신 복구 코드를 사용하세요.",
    reset_lost_everything: "비밀번호와 복구 코드를 잃어버렸습니다",
    reset_remember_password: "비밀번호를 기억합니다",
    reset_lost_everything_warning:
      "비밀번호나 복구 코드가 없으면 Aster이 암호화 키를 잠금 해제할 수 없습니다. 재설정하면 새 키가 생성되며, 나중에 이전 비밀번호나 복구 코드를 찾지 않는 한 기존 메일은 읽을 수 없게 됩니다.",
    reset_lost_everything_confirm:
      "기존 메일을 읽을 수 없게 된다는 것을 이해합니다",
    reset_lost_everything_confirm_required:
      "비밀번호 없이 재설정하려면 기존 메일을 읽을 수 없게 된다는 것을 이해했는지 확인하세요.",
    reset_current_password_optional: "현재 비밀번호(선택 사항)",
    reset_current_password_hint:
      "현재 비밀번호를 기억한다면 여기에 입력하세요. 로그인하는 즉시 이전 메일을 계속 사용할 수 있습니다. 비워 두면 나중에 복구 코드로 이전 메일을 잠금 해제할 수 있습니다.",
    reset_unlocking_earlier_mail: "이전 메일을 잠금 해제하는 중...",
    reset_use_recovery_code: "대신 복구 코드 사용",
    reset_new_codes_desc:
      "이 코드를 안전한 곳에 저장하세요. 이전 코드도 보관하세요. 그중 하나로 로그인한 후 이전 메일의 잠금을 해제할 수 있습니다.",
    reset_invalid_or_expired:
      "이 재설정 링크는 유효하지 않거나 만료되었습니다. 새 링크를 요청해 주세요.",
    request_new_reset_link: "새 재설정 링크 요청",
    set_new_password: "새 비밀번호 설정",
    resetting_password: "비밀번호 재설정 중...",
    enter_recovery_code: "복구 코드 입력",
    enter_recovery_code_desc:
      "계정을 만들 때 저장한 복구 코드 중 하나를 입력하세요.",
    create_new_password: "새 비밀번호 만들기",
    choose_strong_password: "계정을 위한 강력한 비밀번호를 선택하세요",
    recovering_your_account: "계정 복구 중",
    please_dont_close: "Aster가 계정을 복구하는 동안 이 창을 열어 두세요.",
    save_new_recovery_codes: "새 복구 코드 저장",
    old_codes_invalidated:
      "기존 복구 코드는 더 이상 작동하지 않습니다. 이 창을 닫기 전에 새 코드를 안전한 곳에 저장하세요.",
    n_recovery_codes: "{{count}}개의 복구 코드",
    recovery_code_already_used:
      "이 코드는 이미 사용되었습니다. 각 코드는 한 번만 사용할 수 있으므로 저장한 목록에서 다른 코드를 입력하세요.",
    recovery_code_replaced:
      "이 코드는 교체한 이전 세트의 코드입니다. 가장 최근에 저장한 목록에서 코드를 입력하세요.",
    try_another_way: "다른 방법 사용",
    recovery_email_label: "Aster 주소",
    recovery_domain_hint: "계정에 해당하는 도메인을 선택하세요.",
    recovery_code_label: "복구 코드",
    recovery_code_hint:
      "각 코드는 한 번만 사용할 수 있습니다. 코드 형식은 ASTER-XXXX-XXXX-XXXX-XXXX입니다. 이전 코드는 ASTER-XXXX-XXXX-XXXX 형식입니다.",
    change_account: "다른 주소 사용",
    change_account_desc: "다른 Aster 계정을 복구합니다.",
    support_step_title: "고객 지원에 문의",
    support_step_desc:
      "Aster은 암호화된 데이터를 읽을 수 없으므로 복구 코드나 복구 이메일 없이는 누구도 잠금을 해제할 수 없습니다. 고객 지원이 계정을 확인하고 다음 단계를 안내합니다.",
    support_email_action: "고객 지원에 이메일 보내기",
    support_help_center: "도움말 센터 열기",
    other_ways_title: "복구 방법 선택",
    other_ways_desc: "계정에 다시 로그인할 방법을 선택하세요.",
    other_way_code_title: "복구 코드 사용",
    other_way_code_desc: "저장한 코드 중 하나를 입력하세요.",
    other_way_email_title: "복구 이메일로 재설정",
    other_way_email_desc:
      "Aster이 복구 이메일로 링크를 보내 새 비밀번호를 선택할 수 있게 합니다.",
    other_way_none_title: "해당하는 항목이 없음",
    other_way_none_desc: "고객 지원에 문의하면 다음 단계를 안내해 드립니다.",
    reset_account_title: "복구 이메일로 재설정",
    reset_account_desc:
      "Aster이 복구 이메일로 링크를 보냅니다. 링크를 열어 새 비밀번호를 선택하세요. 이전 메일은 복구 코드나 이전 비밀번호로 잠금을 해제할 때까지 암호화된 상태로 유지됩니다.",
    send_reset_link: "재설정 링크 보내기",
    print_codes: "인쇄",
    codes_copied: "코드를 복사했습니다.",
    i_saved_these_codes: "이 코드를 저장했습니다",
    recovered_account_address:
      "계정 주소는 {{address}}입니다. 이 주소로 로그인하세요.",
    review_security_title: "보안 검토",
    review_security_desc: "비밀번호가 변경되었고 계정이 복구되었습니다.",
    review_devices_signed_out: "다른 기기에서 로그아웃되었습니다.",
    review_two_step_off: "2단계 인증이 꺼져 있습니다.",
    review_turn_on: "사용 설정",
    review_recovery_email_kept: "복구 이메일이 그대로 설정되어 있습니다.",
    review_no_recovery_email: "복구 이메일이 없습니다.",
    review_add: "추가",
    recovery_previous_password_placeholder: "이전 비밀번호 입력",
    recovery_previous_password_body:
      "암호화 키는 이번 재설정 전에 사용하던 비밀번호로 계속 보호되고 있습니다. 메일을 읽을 수 있도록 유지하려면 이전 비밀번호를 입력하세요. 키는 그대로 유지되며 이제부터 새 비밀번호로 보호됩니다.",
    recovery_previous_password_required:
      "이전 비밀번호를 입력하거나 기억나지 않음을 선택하세요.",
    recovery_previous_password_incorrect:
      "이 비밀번호로는 암호화 키를 잠금 해제할 수 없습니다. 확인 후 다시 시도하세요.",
    recovery_previous_password_forgot: "기억나지 않음",
    recovery_previous_password_use: "이전 비밀번호 입력하기",
    recovery_previous_password_skipped_warning:
      "새 암호화 키가 만들어지므로 지금부터 받는 메일을 읽을 수 있습니다. 이전 메일은 데이터 복구를 선택하고 이전 비밀번호를 입력할 때까지 잠겨 있습니다.",
    older_recovery_backup_title: "이 복구 백업을 사용할까요?",
    older_recovery_backup_message:
      "서버에 있는 복구 백업이 이 기기에서 마지막으로 저장한 백업보다 오래되었을 수 있습니다. 이전 버전의 앱에서 복구 코드를 만들었거나 비밀번호를 재설정한 경우에 이런 일이 생길 수 있습니다. 계속하면 모든 기기에서 이 백업의 키를 사용하며 일부 최신 메시지가 열리지 않을 수 있습니다. 이러한 작업을 하지 않았거나 확실하지 않다면 취소를 선택하고 지원팀에 문의하세요.",
    older_recovery_backup_confirm: "이 백업 사용",
    older_recovery_backup_refused:
      "서버에 있는 복구 백업이 이 기기에서 마지막으로 저장한 백업보다 오래되었습니다. 지원팀에 문의하세요.",
    review_keys_left_locked:
      "계정에 새 암호화 키가 있습니다. 이전 메일을 읽으려면 배너에서 데이터 복구를 선택하고 이전 비밀번호를 입력하세요.",
    review_codes_left: "복구 코드가 {{count}}개 남았습니다.",
    review_codes_left_other: "복구 코드가 {{count}}개 남았습니다.",
    import_mail_step_title: "메일을 함께 가져오세요",
    import_mail_step_desc:
      "다른 계정의 메시지를 Aster로 옮깁니다. 업로드한 파일은 기기에서 암호화되고, 연결된 계정의 메일은 저장되기 전에 Aster 서버에서 암호화됩니다.",
    import_mail_skip: "빈 받은편지함으로 시작",
    import_mail_privacy_note: "나중에 설정에서 가져올 수도 있습니다.",
    password_reset_successful: "비밀번호가 재설정되었습니다",
    account_recovered_sign_in:
      "새 비밀번호로 로그인하세요. 로그인한 후 복구 코드나 이전 비밀번호로 이전 메일의 잠금을 해제할 수 있습니다.",
    check_your_inbox: "받은 편지함을 확인하세요",
    generating_encryption_keys: "암호화 키 생성 중...",
    creating_identity_keypair: "신원 키 쌍 생성 중...",
    creating_signed_prekey: "서명된 사전 키 생성 중...",
    generating_recovery_codes: "복구 코드 생성 중...",
    encrypting_key_vault: "키 금고 암호화 중...",
    creating_recovery_backup: "복구 백업 생성 중...",
    preparing_pgp_key: "PGP 키 준비 중...",
    creating_your_account: "계정 생성 중...",
    setup_taking_longer:
      "평소보다 오래 걸리고 있습니다. 계정 설정이 끝날 때까지 이 페이지를 열어 두세요.",
    by_continuing: "계속하면 다음에 동의하게 됩니다",
    copyright: "© {{year}} Aster Communications Inc.",
    display_name_optional: "표시 이름 (선택사항)",
    compare_all_features: "모든 기능 비교",
    encryption_keys_local:
      "개인 키는 저장되기 전에 이 기기에서 비밀번호로 암호화되므로 Aster가 읽을 수 없습니다.",
    optional_backup_email_desc:
      "다른 제공업체의 복구 이메일을 추가하세요. 선택사항이지만 계정 복구를 위해 권장됩니다.",
    verification_email_sent_to_desc:
      "{{email}}로 인증 링크를 보냈습니다. 링크를 클릭하여 인증하세요.",
    waiting_for_verification: "인증 대기 중...",
    resend_verification_email: "인증 이메일 재전송",
    resend_in_seconds: "{{seconds}}초 후 재전송",
    skip_verification: "인증 건너뛰기",
    recovery_email_required_notice:
      "스팸 방지를 위해 복구 이메일이 필요합니다.",
    abuse_flagged_message:
      "보안 시스템이 당분간 이 네트워크에서의 신규 가입을 중단했습니다. 잘못되었다고 생각되면 hello@aster.me로 문의하세요.",
    abuse_blocked_device:
      "이 기기에서 만들 수 있는 Aster 계정 수가 이미 최대치에 도달했습니다. 오류라고 생각되면 참조 번호와 함께 hello@aster.me로 문의하세요.",
    abuse_blocked_network:
      "보안 시스템이 이 네트워크에서의 신규 가입을 일시적으로 중지했습니다. 나중에 다시 시도하거나, 다른 네트워크로 전환하거나, VPN을 끄세요. 잘못되었다고 생각되면 hello@aster.me로 문의하세요.",
    abuse_blocked_proof:
      "브라우저가 보안 확인을 완료하지 못했습니다. 앱을 업데이트하거나 페이지를 새로 고친 뒤 다시 시도하세요. 계속 반복되면 hello@aster.me로 문의하세요.",
    abuse_blocked_risk:
      "보안 시스템이 이 가입을 확인하지 못했습니다. 검토를 요청하려면 참조 번호와 함께 hello@aster.me로 문의하세요.",
    abuse_block_reference: "참조 번호: {{reference}}",
    install_limit_title: "이 기기의 계정 한도에 도달했습니다",
    install_limit_body:
      "기기마다 만들 수 있는 무료 계정 수가 정해져 있으며, 이 기기는 그 한도에 도달했습니다. 계속하려면 이미 있는 계정으로 로그인하거나, 계정 중 하나를 업그레이드하여 계정을 더 추가하세요.",
    install_limit_sign_in: "로그인",
    install_limit_upgrade: "업그레이드",
    setup_address_available: "사용할 수 있는 주소입니다",
    setup_address_taken: "이미 사용 중인 주소입니다",
    setup_alias_available: "사용할 수 있는 별칭입니다",
    setup_alias_taken: "이미 사용 중인 별칭입니다",
    setup_name_label: "표시 이름",
    setup_source_title: "이전 메일을 가져오시겠습니까?",
    setup_source_question: "예전 메일을 Aster로 그대로 가져올 수 있습니다.",
    setup_source_other: "기타",
    setup_source_new: "새로 시작할게요",
    setup_source_old_placeholder: "name@example.com",
    setup_source_old_address: "이전 이메일 주소",
    setup_source_private: "기기에서 확인합니다.",
    setup_guide_skip: "방법을 알고 있어요",
    setup_guide_show: "방법 보기",
    setup_guide_open: "{{provider}} 열기",
    setup_guide_next: "다음",
    setup_guide_step: "{{total}}단계 중 {{current}}단계",
    setup_guide_two_title: "2단계 인증 사용 설정",
    setup_guide_two_body: "Aster가 메일을 복사하려면 Google에서 이 기능을 켜야 합니다. 이미 켜져 있으면 다음을 선택하세요.",
    setup_guide_sign_in: "{{provider}}에 로그인하세요",
    setup_guide_two_select: "2단계 인증 사용을 선택하세요",
    setup_guide_two_return: "안내를 따른 다음 여기로 돌아오세요",
    setup_guide_code_title: "{{provider}}에서 코드 받기",
    setup_guide_code_body: "이 코드를 앱 비밀번호라고 합니다. 실제 비밀번호 없이도 Aster가 메일을 복사할 수 있습니다.",
    setup_guide_gmail_create: "앱 이름에 Aster를 입력하고 만들기를 선택하세요",
    setup_guide_yahoo_create: "외부 연결에서 앱 비밀번호 만들기를 선택하세요",
    setup_guide_yahoo_generate: "Aster를 입력하고 비밀번호 생성을 선택하세요",
    setup_guide_icloud_open: "앱 암호를 선택하세요",
    setup_guide_icloud_generate: "앱 암호 생성을 선택하고 Aster를 입력하세요",
    setup_guide_copy: "코드를 복사하세요",
    setup_guide_example: "예: “{{example}}”",
    setup_guide_missing: "찾을 수 없나요? 계정에서 앱 비밀번호를 허용하지 않을 수 있습니다. 대신 메일 파일을 사용할 수 있습니다.",
    setup_guide_export_title: "{{provider}}에서 메일 다운로드",
    setup_guide_export_body: "이 단계에는 컴퓨터가 필요합니다.",
    setup_guide_proton_get: "Proton Mail 내보내기 도구를 다운로드하고 여세요",
    setup_guide_proton_run: "로그인하고 B를 입력한 뒤 Enter 키를 누르고, yes를 입력한 뒤 다시 Enter 키를 누르세요",
    setup_guide_proton_files: "완료되면 해당 컴퓨터의 Aster에서 EML 파일을 가져오세요",
    setup_guide_proton_button: "내보내기 도구 받기",
    setup_guide_other_find: "이전 이메일 설정에서 내보내기 또는 다운로드를 찾으세요",
    setup_guide_other_format: "형식을 선택할 수 있으면 MBOX 또는 EML을 선택하세요",
    setup_guide_other_choose: "다운로드가 끝나면 여기에서 파일을 선택하세요",
    setup_guide_outlook_body: "Microsoft에 로그인하고 수락을 선택하세요. Aster가 이전 이메일을 복사합니다.",
    setup_bring_title: "이전 메일 옮기기",
    setup_bring_old_provider: "이전 제공업체",
    setup_bring_sign_in: "{{provider}}(으)로 로그인",
    setup_bring_sign_in_body: "{{provider}}의 이전 이메일을 Aster로 복사하세요.",
    setup_bring_file: "메일 파일 선택",
    setup_bring_file_body: "{{provider}}에서 내보낸 메일(MBOX 또는 EML 파일)을 업로드하세요.",
    setup_bring_started: "가져오기가 시작되었습니다. 백그라운드에서 진행됩니다.",
    setup_bring_storage: "메일이 {{total}}GB 있습니다. 최신 10GB를 먼저 가져옵니다. 나머지 {{rest}}GB를 가져오려면 업그레이드하세요.",
    setup_bring_see_plans: "요금제 보기",
    setup_bring_not_now: "나중에 하기",
    setup_bring_change: "다른 제공업체 선택",
    setup_import_progress: "{{total}}개 중 {{done}}개 이메일 가져오는 중",
    setup_bring_email: "{{provider}} 주소",
    setup_bring_password_hint: "평소에 쓰는 비밀번호는 여기에서 사용할 수 없습니다.",
    setup_bring_connect: "{{provider}} 연결",
    setup_bring_limit:
      "현재 요금제에서는 계정을 더 연결할 수 없습니다. 대신 메일 파일을 선택할 수 있습니다.",
    setup_bring_sign_in_failed: "계정을 연결하지 못했습니다. 다시 시도하세요.",
    setup_bring_password_refused:
      "이 비밀번호를 사용할 수 없습니다. 앱 비밀번호를 만들어 여기에 붙여넣으세요.",
    setup_bring_failed: "연결할 수 없습니다. 주소와 앱 비밀번호를 확인한 후 다시 시도하세요.",
    setup_bring_popup: "브라우저가 로그인 창을 차단했습니다. 팝업을 허용한 후 다시 시도하세요.",
    setup_import_starting: "가져오기를 시작하는 중",
    setup_import_done: "가져오기가 완료되었습니다",
    setup_mode_title: "{{provider}}에서 어떤 메일을 가져올까요?",
    setup_mode_all: "모든 메일",
    setup_mode_all_tip: "이전 메일과 새 메일.",
    setup_mode_new: "새 메일만",
    setup_mode_new_tip: "지금부터 도착하는 메일.",
    setup_mode_done: "{{provider}} 연결됨",
    setup_import_failed: "가져오기가 중단되었습니다. 다시 시작하려면 다시 연결하세요.",
    setup_mail_title: "메일 설정",
    setup_stage_keys: "암호화 키를 만드는 중",
    setup_stage_lock: "비밀번호로 키를 보호하는 중",
    setup_stage_inbox: "받은편지함을 준비하는 중",
    setup_mail_subtitle: "권장 설정입니다. 원하는 항목을 바꾸세요.",
    setup_mail_images: "원격 이미지 차단",
    setup_mail_images_tip: "보낸 사람은 언제 이메일을 열었는지 알 수 없습니다.",
    setup_mail_notify: "알림",
    setup_mail_notify_tip: "새 메일이 도착하면 알려 드립니다.",
    setup_mail_conversation: "대화 보기",
    setup_mail_conversation_tip: "답장이 첫 이메일과 함께 묶입니다.",
    setup_mail_undo: "보내기 취소",
    setup_mail_undo_tip: "보낸 뒤에도 실수를 바로잡으세요.",
    setup_mail_seconds: "{{count}}초",
    setup_mail_signature: "서명",
    setup_mail_signature_tip: "보내는 모든 이메일 끝에 서명을 추가합니다.",
    setup_mail_two_factor: "2단계 로그인",
    setup_mail_two_factor_tip: "로그인할 때 코드를 확인합니다.",
    setup_mail_two_factor_now: "지금 설정",
    setup_alias_title: "내 별칭",
    setup_alias_count: "{{limit}}개 중 {{used}}개 사용",
    setup_alias_help: "별칭은 쇼핑몰과 사이트에 쓰는 별도의 주소입니다.",
    setup_alias_own: "직접 만들기",
    setup_mail_later: "설정에서 언제든지 바꿀 수 있습니다.",
    setup_mail_continue: "이 설정 사용",
    onboarding_address_label: "Aster 주소",
    onboarding_address_subtitle:
      "주소를 선택하세요. 하나의 Aster 계정으로 모든 Aster 서비스를 이용할 수 있습니다.",
    install_limit_sign_in_desc: "이미 있는 계정을 사용합니다.",
    install_limit_upgrade_desc:
      "유료 요금제를 사용하면 이 기기에서 더 많은 계정을 만들 수 있습니다. 로그인한 다음 요금제를 선택하세요.",
    sign_up_temporarily_unavailable:
      "지금은 가입을 일시적으로 사용할 수 없습니다. 몇 분 후에 다시 시도하세요.",
    account_created_sign_in_pending:
      "계정은 준비되었지만 아직 로그인되지 않았습니다. 복구 코드를 저장한 다음 계속해서 로그인하세요.",
    contact_support: "지원팀에 문의하세요",
    recovery_email_verified: "복구 이메일이 인증되었습니다",
    recovery_email_verified_desc:
      "복구 이메일이 인증되어 계정에 연결되었습니다.",
    verification_failed: "이메일을 인증하지 못했습니다.",
    verification_failed_desc:
      "이 링크는 만료되었거나 더 이상 유효하지 않습니다. 계정 설정에서 새 인증 이메일을 보내세요.",
    go_to_inbox: "받은 편지함으로 이동",
    end_to_end_encrypted: "종단간 암호화됨",
    browser_login_title: "브라우저로 로그인",
    browser_login_desc:
      "브라우저에서 Aster Mail을 열고 설정으로 이동한 뒤 이 코드를 입력하여 휴대폰을 연결하세요.",
    browser_login_expires_in: "만료까지 ",
    browser_login_generate_new: "새 코드 생성",
    browser_login_sign_in_password: "비밀번호로 로그인하기",
    log_in: "로그인",
    welcome_subtitle:
      "현대적인 이메일, 나를 위해 암호화되어 다른 누구도 읽을 수 없습니다.",
    pair_device_cancel: "취소",
    pair_device_failed:
      "페어링을 완료하지 못했습니다. 데스크톱 앱에서 처음부터 다시 시작하세요. 계정은 변경되지 않았습니다.",
    device_code_title: "기기 코드",
    device_code_for_account:
      "{{email}} 계정에 로그인하려면 해당 계정에서 이 코드를 승인하세요. 다른 계정에서 승인하면 그 다른 계정으로 로그인됩니다.",
    device_code_any_account: "이 코드를 승인한 계정으로 로그인됩니다.",
    device_code_instruction:
      "브라우저에서 Aster Mail을 열고 설정으로 이동한 뒤 이 코드를 입력하여 기기를 페어링하세요.",
    device_code_copy: "코드 복사",
    device_code_open_browser: "브라우저에서 열기",
    device_code_expired: "코드가 만료되었습니다",
    device_code_expired_description:
      "이 코드가 만료되었습니다. 데스크톱 앱에서 새 코드를 받으세요.",
    device_code_get_new: "새 코드 받기",
    device_code_waiting: "확인 대기 중",
    device_code_expires_in: "만료까지",
    link_device_title: "기기 연결",
    link_device_enter_code: "연결하려는 앱에 표시된 연결 코드를 입력하세요.",
    link_device_code_placeholder: "코드 입력",
    link_device_verify_button: "확인",
    link_device_confirm_prompt: "이 기기를 계정과 연결하시겠습니까?",
    link_device_confirm_button: "연결",
    link_device_confirming: "연결 중...",
    link_device_cancel: "취소",
    link_device_desktop: "새 기기",
    link_device_extension: "브라우저 확장 프로그램",
    link_device_extension_grant_notice:
      "연결하면 {{device}}의 Aster Companion이 {{email}}의 주소와 별칭에 접근할 수 있게 되어, 웹사이트에 입력하고 새 별칭을 만들 수 있습니다.",
    device_fingerprint: "기기 지문",
    device_fingerprint_copy: "기기 지문 복사",
    link_device_grant_notice:
      "연결하면 {{device}}의 앱이 메일과 암호화 키를 포함해 {{email}}에 대한 전체 접근 권한을 갖게 됩니다.",
    link_device_own_device_warning:
      "본인 기기의 Aster 앱에서 직접 이 과정을 시작한 경우에만 계속하세요. 다른 사람에게서 이 코드를 받았다면 기기를 연결하지 마세요.",
    link_device_fingerprint_enter:
      "연결하려는 앱에 표시된 기기 지문을 입력하세요. 일부 앱에서는 인증 코드라고 표시합니다.",
    link_device_fingerprint_placeholder: "XXXX XXXX XXXX XXXX XXXX",
    link_device_fingerprint_mismatch:
      "이 연결 코드의 기기와 일치하지 않습니다. 연결하려는 앱과 한 글자씩 비교한 다음 다시 시도하세요. 그래도 일치하지 않으면 기기를 연결하지 마세요.",
    link_device_fingerprint_link_mismatch:
      "이 페이지를 연 링크가 이 연결 코드와 다른 기기의 것이어서 여기에서 기기를 연결할 수 없습니다. 연결하려는 앱에서 새 코드를 받은 후 다시 시도하세요.",
    link_device_update_required:
      "연결할 기기에서 Aster를 업데이트한 후 다시 시도하세요.",
    link_device_update_desktop:
      "앱에 표시되지 않으면 앱에서 이 기기 확인을 선택하세요. 앱에 이 옵션이 없으면 앱을 업데이트한 다음 다시 시도하세요.",
    device_code_fingerprint_required_hint:
      "기기를 연결하기 전에 브라우저에서 이 기기 지문을 요청합니다.",
    device_code_verify_toggle: "이 기기 확인",
    link_device_fingerprint_hint:
      "새 기기에 표시된 확인 코드를 입력하세요. 데스크톱 앱에서는 이 기기 확인을 선택하면 볼 수 있습니다.",
    link_device_fingerprint_incomplete:
      "기기를 연결하려면 새 기기의 전체 확인 코드를 입력하세요.",
    device_code_fingerprint_hint:
      "이 기기를 연결하려면 이미 로그인한 기기에서 이 코드를 입력하세요.",
    link_device_change_account: "계정 변경",
    link_device_choose_account: "계정 선택",
    link_device_choose_account_description: "새 기기를 연결합니다",
    link_device_choose_account_note:
      "암호화 키는 기기 간에 전송되는 동안에도 암호화된 상태로 유지됩니다.",
    link_device_use_another_account: "다른 계정 사용",
    link_device_use_this_account: "이 계정 사용",
    link_device_other_accounts: "다른 계정으로 전환",
    hub_accounts_or_password: "또는 비밀번호로 로그인",
    hub_account_password_required: "비밀번호 필요",
    hub_account_link_failed: "이 계정으로 계속하려면 비밀번호를 입력하세요.",
    link_device_success: "기기가 연결되었습니다",
    link_proof_title: "다른 기기의 코드 입력",
    link_proof_description:
      "이 기기를 승인하면 다른 기기에 16자리 코드가 표시됩니다. 계정 키가 그 기기에서 온 것인지 확인하려면 여기에 코드를 입력하세요.",
    link_proof_label: "확인 코드",
    link_proof_mismatch:
      "코드가 일치하지 않습니다. 다른 기기의 코드와 비교한 후 다시 시도하세요. 계속 일치하지 않으면 새 코드 받기를 선택하여 처음부터 다시 시작하세요.",
    link_proof_none: "다른 기기에 코드가 표시되지 않음",
    link_proof_skip_title: "코드 없이 계속할까요?",
    link_proof_skip_description:
      "이전 버전의 Aster Mail은 코드를 표시하지 않습니다. 코드가 없으면 이 앱은 계정 키가 다른 기기에서 온 것인지 확인할 수 없습니다. 다른 기기에 오류나 코드가 표시되었거나, 새 기기의 로그인이 자동으로 완료된다고 표시되었거나, 다른 기기가 최신 버전의 Aster Mail을 사용 중이라면 계속하지 마세요. 대신 돌아가서 새 코드 받기를 선택하세요.",
    link_proof_opened_hint:
      "다른 기기에 코드가 표시되지 않았다면 새 코드 받기를 선택하세요. 그런 다음 이 앱에서 브라우저를 열지 말고 다른 기기에 새 코드를 직접 입력하세요.",
    link_proof_skip_confirm: "코드 없이 계속",
    link_proof_approver_hint:
      "새 기기에서 코드를 요청하면 이 코드를 입력하세요. 코드를 요청하지 않으면 이 코드가 필요하지 않습니다. 새 기기에서 로그인이 완료될 때까지 이 페이지를 열어 두세요.",
    link_proof_approver_failed:
      "새 기기에서 코드를 요청하면 그 기기에서 계속하지 마세요. 새 기기에서 새 코드 받기를 선택한 다음 다시 연결하세요.",
    link_proof_automatic:
      "새 기기의 로그인은 자동으로 완료됩니다. 새 기기에서 코드를 요청하면 그 기기에서 새 코드 받기를 선택하고 처음부터 다시 시작하세요.",
    link_device_success_description:
      "기기가 연결되었습니다. 이 탭을 닫아도 됩니다.",
    link_device_invalid_code:
      "연결 코드는 8자입니다. 코드를 확인하고 다시 시도하세요.",
    link_device_expired_code:
      "이 코드는 만료되었거나 일치하지 않습니다. 연결하려는 앱에 표시된 현재 코드를 사용하세요.",
    link_device_failed:
      "기기를 연결하지 못했습니다. 처음부터 다시 시도하세요. 계정은 변경되지 않았습니다.",
    link_keys_locked_title: "키링이 잠겨 있습니다",
    link_keys_locked_description:
      "Aster Mail은 이 기기의 키를 시스템 키링에 보관하지만 키링을 열 수 없습니다. 키링 잠금을 해제한 후 다시 시도하세요.",
    link_device_again: "이 기기 다시 연결",
    link_keys_no_keyring_title: "사용할 수 있는 키링이 없습니다",
    link_keys_no_keyring_description:
      "Aster Mail은 이 기기의 키를 보호하기 위해 시스템 키링이 필요하지만 키링에 저장할 수 없습니다. 키링이 설정되어 있고 잠금이 해제되어 있는지 확인한 후 다시 시도하세요. Linux에서는 Secret Service를 켠 GNOME Keyring, KWallet 또는 KeePassXC를 사용하세요.",
    link_keys_failed_title: "이 기기의 키가 준비되지 않았습니다",
    link_keys_failed_description:
      "Aster Mail이 이 기기를 연결하는 데 필요한 키를 준비할 수 없습니다. 다시 시도하고, 계속 발생하면 아래 참조 코드와 함께 지원팀에 문의하세요.",
    link_code_offline_title: "Aster Mail에 연결할 수 없습니다",
    link_code_offline_description:
      "이 기기가 연결 코드를 받기 위해 연결할 수 없습니다. 인터넷 연결을 확인한 후 다시 시도하세요.",
    link_code_rate_limited_title: "시도 횟수가 너무 많습니다",
    link_code_rate_limited_description: "1분 기다린 후 다시 시도하세요.",
    link_code_failed_title: "연결 코드를 받을 수 없습니다",
    link_code_failed_description:
      "Aster Mail이 지금 이 기기의 코드를 만들 수 없습니다. 다시 시도하고, 계속 발생하면 아래 참조 코드와 함께 지원팀에 문의하세요.",
    link_device_try_again: "작동하지 않았습니다. 처음부터 다시 시도하세요.",
    trust_this_device_30_days: "이 기기를 30일간 신뢰",
    passkey_sign_in: "패스키로 로그인",
    use_another_method: "다른 방법 사용",
    webauthn_not_supported:
      "이 브라우저는 보안 키를 지원하지 않습니다. 다른 브라우저를 사용하거나 비밀번호로 로그인하세요.",
    username_taken_during_signup:
      "가입하는 동안 이 주소가 사용되었습니다. 계속하려면 다른 사용자 이름을 선택하세요.",
    username_check_rate_limited:
      "너무 많은 주소를 확인했습니다. 나중에 다시 시도하세요.",
    username_in_use:
      "이 사용자 이름은 이미 사용 중입니다. 다른 이름을 선택하세요.",
    plan_selection_title: "플랜 선택",
    plan_selection_subtitle:
      "필요에 맞는 플랜을 선택하세요. 언제든지 변경할 수 있습니다.",
    plan_continue_as_free: "무료 플랜으로 계속",
    academic_offer_sent:
      "{{ email }}(으)로 인증 링크를 보냈습니다. 클릭하면 설정의 결제 항목에 할인 코드가 표시됩니다.",
    academic_offer_headline: "학생 또는 기자이신가요?",
    academic_offer_subline:
      "Star, Nova, Supernova를 1년간 30% 할인. 학생: 대학 이메일을 입력하면 인증 링크를 보내드립니다.",
    academic_offer_cta: "인증 링크 보내기",
    academic_offer_not_now: "나중에",
    academic_offer_journalist_link: "기자입니다",
    academic_offer_student_link: "학생입니다",
    academic_offer_sent_title: "메일함을 확인하세요",
    academic_offer_continue: "계속",
    academic_offer_j_step1: "계정 만들기를 완료하세요",
    academic_offer_j_step2:
      "기자증, 소속 페이지 또는 기사 링크와 함께 hello@astermail.org 로 메일을 보내세요",
    academic_offer_j_step3: "30% 코드가 설정의 결제 항목에 표시됩니다",
    plan_star_description:
      "더 많은 저장 공간, 더 많은 별칭, 최대 5개의 사용자 지정 도메인.",
    plan_nova_description: "고급 기능과 우선 지원이 필요한 파워 유저를 위해.",
    plan_supernova_description: "팀이나 사업을 위한 무제한 모든 것.",
    plan_duo_description:
      "두 사람이 함께 쓰는 암호화 저장 공간과 하나의 청구서.",
    plan_family_description:
      "최대 6명이 함께 쓰는 암호화 저장 공간과 하나의 청구서.",
    plan_starter_description: "일상적인 개인 사용에 넭넭한 저장 공간과 별칭.",
    plan_pro_description: "고급 사용자를 위한 넭넭한 저장 공간과 별칭.",
    plan_view_full_features: "모든 기능 보기",
    plan_recommended: "추천",
    plan_footer_reassurance:
      "모든 요금제에는 무접근 암호화가 포함되며 광고가 없고 30일 환불 보장이 제공됩니다. 언제든지 변경하거나 취소할 수 있습니다.",
    plan_select: "선택",
    plan_loading: "플랜 불러오는 중...",
    verification_success_title: "이메일이 인증되었습니다",
    verification_success_desc:
      "복구 이메일이 성공적으로 인증되어 계정에 연결되었습니다.",
    close_this_tab: "이 탭 닫기",
    last_updated: "최종 업데이트: {{date}}",
    backup_email_placeholder: "backup@example.com",
    remove_photo: "사진 삭제",
    captcha_load_failed:
      "보안 확인을 불러오지 못했습니다. 연결 상태나 콘텐츠 차단 프로그램을 확인한 뒤 다시 시도하세요.",
    academic_verified_signin_note:
      "학생 인증이 완료되었습니다. 로그인하면 결제 시 30% 할인이 적용됩니다.",
    academic_failed_signin_note:
      "이 인증 링크는 만료되었거나 이미 사용되었습니다. 로그인한 뒤 결제 설정에서 새 링크를 요청하세요.",
    link_device_upgrade_required_toast:
      "Bridge 기기를 연결하려면 Star 이상 요금제가 필요합니다. 업그레이드한 뒤 계속하세요.",
    link_device_upgrade_title: "이 기기를 연결하려면 업그레이드하세요",
    link_device_upgrade_description:
      "데스크톱 Bridge를 계정에 연결하려면 Star 이상 요금제가 필요합니다. 아래에서 요금제를 선택하면 결제 후 기기가 연결됩니다.",
    link_device_already_linked:
      "이 기기는 다른 계정에 이미 연결되어 있습니다. 해당 계정에서 연결을 해제한 뒤 다시 시도하세요.",
    link_device_rate_limited:
      "시도 횟수가 너무 많습니다. 1분 정도 기다린 뒤 다시 시도하세요.",
    link_device_account_suspended:
      "이 계정은 정지된 상태여서 지금은 새 기기를 연결할 수 없습니다. 이 문제를 해결하려면 지원팀에 문의하세요.",
    link_device_step_up_canceled:
      "본인 확인을 닫아서 기기가 아직 연결되지 않았습니다. 연결하려면 연결을 다시 선택하세요.",
    plan_academic_discount_note:
      "이메일 인증이 끝나면 결제 시 30% 할인이 자동으로 적용됩니다.",
    plan_referral_discount_note: "추천 할인은 결제 시 자동으로 적용됩니다.",
    plan_referral_discount_percent_note:
      "{{percent}}% 추천 할인이 아래에 이미 적용되어 있습니다.",
    academic_verified_title: "인증이 완료되었습니다",
    academic_verified_body:
      "30% 학생 할인이 확정되었습니다. 요금제 화면으로 이동합니다...",
    academic_verified_continue: "요금제 선택",
    academic_offer_sending_title: "인증 링크를 보내는 중",
    academic_offer_sending_body:
      "30% 할인 인증 링크를 {{ email }}(으)로 보내는 중입니다.",
    offer_welcome_badge_student: "학생 30% 할인",
    offer_welcome_badge_journalist: "기자 30% 할인",
    offer_welcome_headline: "30% 할인 받기",
    offer_welcome_subline_student:
      "무료 계정을 만든 뒤 학교 이메일을 인증하면 12개월 동안 모든 유료 요금제를 30% 할인받습니다.",
    offer_welcome_subline_journalist:
      "무료 계정을 만든 뒤 언론인 자격을 인증하면 12개월 동안 모든 유료 요금제를 30% 할인받습니다.",
  },
  passkeys: {
    window_prompt_title: "새 창에서 계속",
    window_prompt_message:
      "이 브라우저는 이 페이지에서 패스키를 사용할 수 없습니다. 완료하려면 app.astermail.org의 Aster Mail 창에서 계속하세요.",
    relay_title: "패스키로 확인",
    relay_body:
      "{{app}}에서 패스키 또는 보안 키로 확인하도록 요청하고 있습니다. {{app}}에서 직접 시작한 경우에만 계속하세요.",
    relay_unavailable: "패스키를 사용하려면 Aster 앱에서 이 창을 여세요. 이 창을 닫아도 됩니다.",
    relay_done: "이 창을 닫아도 됩니다.",
    passkey_setup_cancelled: "패스키 설정이 취소되었습니다.",
    security_key_not_found:
      "인증이 취소되었거나 이 기기에서 사용할 수 있는 인증 수단이 없습니다.",
    no_platform_authenticator:
      "이 장치에 Windows Hello가 설정되어 있지 않습니다. Windows 설정 > 계정 > 로그인 옵션으로 이동하여 PIN, 지문 또는 얼굴 인식을 추가하세요.",
    saved_to_password_manager:
      "패스키가 비밀번호 관리자에 저장되었습니다. 대신 Windows Hello를 사용하려면 비밀번호 관리자 대화 상자가 나타날 때 닫으세요.",
    passkey_hint:
      "Windows Hello, Face ID 또는 Touch ID를 사용합니다. 비밀번호 관리자가 열리면 거기에 저장하거나 확장 프로그램을 일시 중지하여 Windows Hello를 직접 사용할 수 있습니다.",
    security_key_hint:
      "Windows Hello, YubiKey 또는 비밀번호 관리자를 사용하여 두 번째 인증 요소를 추가합니다.",
    section_title: "패스키 및 보안 키",
    section_description:
      "패스키를 사용하면 기기의 생체 인식이나 PIN으로 빠르고 안전하게 로그인할 수 있습니다. 보안 키는 기기의 인증 도구를 2단계 인증 수단으로 사용합니다.",
    add_passkey: "패스키 추가",
    add_security_key: "보안 키 추가",
    no_passkeys: "등록된 패스키나 보안 키가 없습니다",
    passkey_badge: "패스키",
    security_key_badge: "보안 키",
    registered: "추가됨",
    last_used: "마지막 사용",
    never_used: "사용한 적 없음",
    remove: "제거",
    delete_passkey_title: "패스키를 삭제할까요?",
    delete_passkey_description:
      '"{{name}}"이(가) 계정에서 제거됩니다. 더 이상 이 패스키로 로그인할 수 없습니다.',
    delete_security_key_title: "보안 키를 삭제할까요?",
    other_devices_signed_out:
      "Aster가 다른 기기에서 로그아웃했습니다. 다시 사용하려면 로그인한 다음 보안 키로 확인하십시오.",
    remove_last_key_step_up_title: "마지막 보안 키를 제거할까요?",
    remove_last_key_step_up_description:
      "계정에 남은 마지막 2단계 인증 수단입니다. 제거하려면 비밀번호를 입력하십시오.",
    delete_security_key_description:
      '"{{name}}"이(가) 계정에서 제거됩니다. 더 이상 2차 인증 수단으로 사용할 수 없습니다.',
    removed: "패스키를 제거했습니다",
    register_success: "패스키를 등록했습니다",
    registering: "등록 중…",
    not_supported:
      "이 브라우저는 패스키를 지원하지 않습니다. Chrome, Safari, Firefox 같은 최신 브라우저를 사용해 보세요.",
    sign_in_with_passkey: "패스키로 로그인",
    authenticating: "인증 중…",
    vault_needs_password:
      "처음 한 번은 비밀번호를 입력해 보관함을 복호화해야 합니다.",
    unnamed_passkey: "패스키",
    unnamed_security_key: "보안 키",
    rename: "이름 바꾸기",
    rename_saved: "이름이 업데이트되었습니다",
    rename_unavailable:
      "지금은 이름을 변경할 수 없어 이름이 변경되지 않았습니다. 나중에 다시 시도하세요.",
    name_not_saved:
      "키가 추가되었지만 이름은 저장되지 않았습니다. 나중에 이름 변경을 사용할 수 있게 되면 이름을 지정할 수 있습니다.",
  },
  errors: {
    sending_limited: "보내기가 제한되었습니다",
    sending_limited_body: "평소와 다른 활동을 검토하는 동안 이 계정에서 보내기를 제한했습니다. 모든 메일을 계속 읽고 검색하고 내보낼 수 있습니다.",
    sending_limited_body_verify: "평소와 다른 활동을 검토하는 동안 이 계정에서 보내기를 제한했습니다. 모든 메일을 계속 읽고 검색하고 내보낼 수 있습니다. 유료 요금제로 업그레이드하면 계정이 인증되고 보내기가 다시 켜집니다.",
    sending_limited_verify_action: "업그레이드하여 인증",
    alias_removed_for_safety: "안전을 위해 삭제됨",
    alias_removed_for_safety_body: "이 별칭은 다른 사람을 사칭하는 데 사용될 수 있는 것으로 보여 삭제되었습니다.",
    alias_sending_disabled: "이 별칭에서 보내기가 꺼져 있습니다. 이 별칭으로 보내려면 먼저 보내기를 켜세요.",
    auth_salt_collision:
      "서버가 안전하지 않은 값을 보내 로그인이 중단되었으며 아무것도 잠금 해제되지 않았습니다. 다시 시도하기 전에 지원팀에 문의하세요.",
    legacy_login_salt_new_device:
      "계정의 보안 업데이트를 완료하려면 이전에 Aster를 사용한 기기에서 로그인하세요. 그럴 수 없다면 복구 키로 비밀번호를 재설정하세요.",
    upload_too_large:
      "업로드 용량이 너무 큽니다. 계속하려면 파일을 삭제하거나 크기를 줄인 다음 다시 시도하세요.",
    failed_remove_reaction: "반응을 삭제하지 못했습니다. 다시 시도하세요.",
    cannot_react_own_message: "자신의 메시지에는 반응할 수 없습니다.",
    cannot_react_draft: "임시 보관 또는 예약된 메시지에는 반응할 수 없습니다.",
    cannot_react_spam_or_trash:
      "스팸 또는 휴지통의 메시지에는 반응할 수 없습니다.",
    cannot_react_reply_to: "회신 주소가 있는 메시지에는 반응할 수 없습니다.",
    cannot_react_too_many_recipients:
      "수신자가 20명을 넘는 메시지에는 반응할 수 없습니다.",
    cannot_react_bcc: "숨은 참조로 받은 메시지에는 반응할 수 없습니다.",
    cannot_react_too_many_emojis:
      "이 메시지에는 이미 최대 개수의 반응이 있습니다.",
    cannot_react_limit:
      "메시지 하나에 반응을 최대 2개까지 추가할 수 있습니다. 다른 반응을 추가하려면 내 반응 중 하나를 삭제하세요.",
    cannot_react_no_recipient: "이 메시지에는 반응을 보낼 발신자가 없습니다.",
    cannot_react_require_encryption:
      "암호화 필수가 켜져 있는 동안에는 Aster 외부 사용자의 메시지에 반응할 수 없습니다.",
    failed_send_reaction: "반응을 보내지 못했습니다. 다시 시도하세요.",
    reactions_disabled: "설정에서 반응이 꺼져 있습니다.",
    pending_email_verification:
      "이메일을 확인하고 인증 링크를 클릭하여 이 계정을 활성화하세요.",
    generic: "문제가 발생했습니다. 다시 시도하세요.",
    network: "서버에 연결하지 못했습니다. 연결을 확인하고 다시 시도하세요.",
    unauthorized:
      "이 작업을 수행할 권한이 없습니다. 오류라고 생각되면 관리자에게 문의하세요.",
    not_found:
      "해당 항목을 찾지 못했습니다. 이동되었거나 삭제되었을 수 있습니다.",
    validation: "강조 표시된 항목을 확인하고 다시 시도하세요.",
    server: "서버에 문제가 발생했습니다. 잠시 후 다시 시도하세요.",
    timeout: "요청 시간이 초과되었습니다. 연결을 확인하고 다시 시도하세요.",
    rate_limit: "너무 자주 시도했습니다. 잠시 후 다시 시도하세요.",
    invalid_credentials:
      "이메일 또는 비밀번호가 올바르지 않습니다. 다시 시도하거나 astermail.org/reset에서 비밀번호를 재설정하세요.",
    invalid_credentials_new_domain:
      "이메일 또는 비밀번호가 올바르지 않습니다. 아직 @aster.me로 전환하지 않았다면 @astermail.org 또는 @aster.cx 주소로 로그인하세요.",
    session_expired:
      "세션이 종료되었습니다. 계속하려면 다시 로그인하세요. 데이터와 임시 저장 메일은 서버에 저장되어 있습니다.",
    try_again: "다시 시도하세요.",
    sign_in_domain_unsupported:
      "가입할 때 사용한 astermail.org 또는 aster.cx 주소로 로그인하세요. 직접 보유한 도메인의 주소도 같은 계정으로 연결됩니다.",
    sign_in_domain_unsupported_new_domain:
      "가입할 때 사용한 aster.me, astermail.org 또는 aster.cx 주소로 로그인하세요. 직접 보유한 도메인의 주소도 같은 계정으로 연결됩니다.",
    invalid_username: "3자에서 40자 사이의 사용자 이름을 입력하세요.",
    enter_password: "계속하려면 비밀번호를 입력하세요.",
    password_too_long:
      "이 비밀번호는 너무 깁니다. 더 짧은 비밀번호를 사용하세요.",
    account_not_found:
      "해당 이름의 계정을 찾을 수 없습니다. 철자를 확인하거나 astermail.org/reset에서 비밀번호를 재설정하세요.",
    login_failed:
      "로그인하지 못했습니다. 다시 시도하세요. 계정은 잠기지 않았습니다.",
    decrypt_failed:
      "이 비밀번호로 이 기기의 키를 잠금 해제하지 못했습니다. 다시 시도하세요. 계속 실패하면 astermail.org/reset에서 복구 코드를 사용하세요. 서버의 데이터는 변경되지 않았습니다.",
    send_limit_reached:
      "일일 발송 한도에 도달했습니다. {{time}} 후에 다시 시도하세요. 임시 저장 메일은 보관됩니다.",
    ip_blocked:
      "로그인 실패 횟수가 너무 많습니다. {{time}} 기다린 뒤 다시 시도하세요. 계정은 잠기지 않았습니다.",
    an_error_occurred: "문제가 발생했습니다. 다시 시도하세요.",
    failed_to_block_sender: "이 발신자를 차단하지 못했습니다. 다시 시도하세요.",
    failed_to_snooze:
      "이 이메일에 다시 알림을 설정하지 못했습니다. 다시 시도하세요. 이메일은 아직 받은편지함에 있습니다.",
    ghost_alias_not_found: "이 스레드의 고스트 별칭을 찾지 못했습니다.",
    failed_to_resolve_ghost_alias:
      "이 스레드의 고스트 별칭을 불러오지 못했습니다. 다시 시도하세요.",
    ghost_alias_rate_limit:
      "이번 달 고스트 별칭을 모두 사용했습니다. 더 사용하려면 요금제를 업그레이드하거나 매월 초기화를 기다리세요.",
    ghost_alias_already_exists: "이 고스트 별칭은 이미 계정에 있습니다.",
    failed_to_create_ghost_alias:
      "이 고스트 별칭을 저장하지 못했습니다. 다시 시도하세요. 다른 별칭은 변경되지 않았습니다.",
    ghost_expiry_extend_only:
      "고스트 별칭의 만료 기간은 늘릴 수만 있고 줄일 수는 없습니다.",
    ghost_expiry_update_failed:
      "만료 기간을 업데이트하지 못했습니다. 다시 시도하세요.",
    failed_to_activate_ghost_mode:
      "고스트 모드를 켜지 못했습니다. 다시 시도하세요.",
    wrong_vault_password:
      "그 비밀번호로는 이 기기의 키를 잠금 해제할 수 없습니다. 다시 시도하세요. 계속 실패하면 astermail.org/reset에서 복구 코드를 사용하세요. 서버의 데이터는 변경되지 않았습니다.",
    vault_tampered:
      "이 기기의 암호화된 데이터가 Aster가 예상한 것과 일치하지 않으며, 이는 변조의 징후일 수 있습니다. 확인하려면 설정 > 보안으로 이동하세요. 경고가 다시 나타나면 hello@astermail.org로 문의하세요. 서버의 데이터는 변경되지 않았습니다.",
    vault_version_drift:
      "Aster가 이전 버전의 암호화 저장소를 업그레이드하고 있습니다. 데이터는 안전하며, 이 과정은 한 번만 진행됩니다.",
    vault_missing_key:
      "이 저장소를 읽는 데 필요한 기기 키를 찾지 못했습니다. 이 기기를 다시 연결하려면 로그아웃한 뒤 다시 로그인하세요. 서버의 데이터는 변경되지 않았습니다.",
    wrong_folder_password:
      "폴더 비밀번호가 올바르지 않습니다. 다시 시도하세요. 폴더는 잠긴 상태로 유지됩니다.",
    folder_password_wait:
      "폴더 비밀번호 시도 횟수가 너무 많습니다. {{time}} 기다린 뒤 다시 시도하세요.",
    wrong_external_account_password:
      "외부 계정의 비밀번호가 일치하지 않습니다. 설정에서 확인한 뒤 다시 시도하세요. 저장된 연결은 변경되지 않았습니다.",
    decrypt_wrong_key:
      "이 기기에는 이 이메일을 읽을 올바른 키가 없습니다. 로그아웃한 뒤 다시 로그인하세요. 이메일은 서버에 안전하게 있습니다.",
    decrypt_corrupt_ciphertext:
      "이 이메일은 서버에 있지만 다운로드 중에 손상되었습니다. 새로 고친 뒤 다시 시도하세요. 계속 실패하면 hello@astermail.org로 문의하세요.",
    decrypt_sender_error:
      "발신자가 이 이메일을 Aster에서 읽을 수 없는 형식으로 암호화했습니다. 발신자에게 다시 보내 달라고 요청하세요. 다른 이메일에는 영향이 없습니다.",
    metadata_undecryptable_change:
      "이 기기에서는 이 메시지의 세부 정보를 열 수 없어 변경사항이 저장되지 않습니다. 키를 다시 불러오려면 로그아웃한 다음 다시 로그인하세요. 서버의 메시지는 그대로입니다.",
    no_unsubscribe_method:
      "이 발신자는 수신거부 헤더를 포함하지 않았습니다. 수신거부하려면 이메일 본문의 링크를 사용하거나 스팸으로 표시하세요.",
    invalid_unsubscribe_address:
      "이 발신자의 수신거부 주소가 유효하지 않습니다. 수신거부하려면 이메일 본문의 링크를 사용하세요.",
    tor_unsupported_platform:
      "Aster Mail에서는 Tor를 사용할 수 없습니다. Tor를 사용하려면 Tor Browser에서 Aster Mail을 여세요.",
    tor_native_only:
      "Aster Mail에서는 Tor를 사용할 수 없습니다. Tor를 사용하려면 Tor Browser에서 Aster Mail을 여세요.",
    tor_plugin_missing:
      "Aster Mail에서는 Tor를 사용할 수 없습니다. Tor를 사용하려면 Tor Browser에서 Aster Mail을 여세요.",
    cdn_relay_misconfigured:
      "이 빌드에는 CDN 릴레이가 구성되어 있지 않습니다. 설정에서 직접 연결로 전환하세요. 도움이 필요하면 hello@astermail.org로 문의하세요.",
    device_repair_required:
      "이 기기의 키가 없습니다. 데스크톱 앱에서 기기를 다시 페어링하세요. 계정과 데이터는 변경되지 않았습니다.",
    device_challenge_mismatch:
      "이 기기의 신원 확인이 일치하지 않았습니다. 변조의 가능성이 있습니다. 데스크톱 앱에서 다시 페어링하면 되고, 경고가 계속되면 hello@astermail.org으로 문의하면 됩니다.",
    metadata_migration_stalled:
      "여러 차례 시도했지만 로컬 저장소 업그레이드를 마치지 못했습니다. 연결을 확인하고 Aster를 다시 여세요. 서버의 메일은 안전합니다.",
    failed_to_queue_email:
      "이 이메일을 전송 대기열에 추가하지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    failed_to_send_queued:
      "이 이메일을 보내지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    failed_to_send_external_queued:
      "연결된 외부 계정으로 이 이메일을 보내지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    authentication_failed:
      "로그인하지 못했습니다. 다시 시도하세요. 계정은 잠기지 않았습니다.",
    failed_to_snooze_email:
      "이 이메일에 다시 알림을 설정하지 못했습니다. 다시 시도하세요. 이메일은 아직 받은편지함에 있습니다.",
    failed_to_unsnooze_email:
      "이 이메일을 받은편지함으로 되돌리지 못했습니다. 다시 시도하세요.",
    failed_to_list_snoozed:
      "다시 알림 설정된 이메일을 불러오지 못했습니다. 다시 시도하세요. 서버에 안전하게 있습니다.",
    auth_required: "계속하려면 로그인하세요.",
    no_permission:
      "이 작업을 수행할 권한이 없습니다. 오류라고 생각되면 관리자에게 문의하세요.",
    invalid_request:
      "요청을 처리할 수 없습니다. 페이지를 새로고침하고 다시 시도하세요.",
    conflict:
      "다른 곳에서 먼저 변경되었습니다. 최신 버전을 보려면 새로고침하세요.",
    rate_limited: "너무 자주 시도했습니다. 잠시 후 다시 시도하세요.",
    internal_error: "서버에 문제가 발생했습니다. 잠시 후 다시 시도하세요.",
    request_timeout:
      "요청 시간이 초과되었습니다. 연결을 확인하고 다시 시도하세요.",
    encryption_keys_not_loaded:
      "이 기기에서 개인 키가 잠겨 있습니다. 잠금을 해제하려면 비밀번호를 입력하세요. 서버의 키는 변경되지 않았습니다.",
    session_expired_reenter:
      "세션이 종료되었습니다. 계속하려면 비밀번호를 입력하세요. 작업 내용은 저장되었습니다.",
    encryption_keys_unavailable:
      "이 기기에서 개인 키가 잠겨 있습니다. 잠금을 해제하려면 비밀번호를 입력하세요. 서버의 키는 변경되지 않았습니다.",
    crypto_module_unavailable:
      "이 기기에서 암호화를 불러오지 못했습니다. 페이지를 새로고침하세요. 계속 발생하면 연결을 확인하세요.",
    ratchet_key_generation_failed:
      "이 기기에서 암호화 키를 만들지 못해 계정이 생성되지 않았습니다. 다시 시도하고, 계속 발생하면 페이지를 새로고침하세요.",
    session_expired_send:
      "이메일을 보내기 전에 세션이 종료되었습니다. 보내려면 다시 로그인하세요. 임시 보관함에 저장되었습니다.",
    send_verification_required:
      "이 이메일을 보내려면 인증을 완료하세요. 임시 보관함에 저장되었습니다.",
    failed_encrypt_envelope:
      "이 이메일을 보낼 수 있도록 보호하지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    pgp_attachments_too_large:
      "첨부 파일이 너무 커서 수신자의 PGP 키로 암호화할 수 없습니다. 이 이메일을 보내려면 첨부 파일 합계를 {{size}} 미만으로 줄이세요. 임시 보관함에 저장되었습니다.",
    failed_pgp_encrypt:
      "수신자의 PGP 키로 이 이메일을 암호화하지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    no_authenticated_account:
      "이 기기에서 로그인된 계정을 찾을 수 없습니다. 계속하려면 로그인하세요.",
    daily_limit_reached:
      "일일 발송 한도에 도달했습니다. {{time}} 후에 다시 시도하세요. 임시 저장 메일은 보관됩니다.",
    that_provider: "이 사업자",
    too_many_recipients:
      "이 메일의 받는 사람이 너무 많습니다. 이 계정은 한 번에 {{max}}명까지 보낼 수 있으며, 이 한도는 첫 주 동안 올라갑니다. 여러 번에 나눠 보내세요. 임시보관함에 저장되었습니다.",
    recipient_concentration:
      "{{domain}} 주소로 보낼 수 있는 시간당 한도에 도달했습니다. 한 사업자에게 한 번에 이렇게 많은 메일을 보내면 메일 서버가 차단됩니다. {{time}} 후에 다시 시도하세요. 임시보관함에 저장되었습니다.",
    attachments_too_large:
      "첨부파일 크기의 합계가 현재 요금제의 메일 한 통 한도인 {{size}}을(를) 넘습니다. 보내려면 파일을 삭제하거나 크기를 줄이세요. 초안이 저장되었습니다.",
    too_many_attachments:
      "이 메일의 첨부파일이 메일 한 통 한도인 {{max}}개를 넘습니다. 보내려면 첨부파일 일부를 삭제하세요. 초안이 저장되었습니다.",
    failed_send_email:
      "이 이메일을 보내지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    cannot_send_no_keys:
      "필수 암호화가 켜져 있지만 Aster에 {{recipients}}의 키가 없습니다. 보내려면 키 공유를 요청하거나 설정에서 필수 암호화를 끄세요. 임시 보관함에 저장되었습니다.",
    sender_address_refused:
      "Aster가 보낸 사람 필드의 주소로 이 메시지를 보낼 수 없습니다. 메시지를 보내려면 다른 주소를 선택하세요. 초안은 저장되어 있습니다.",
    cannot_send_no_recipient_keys:
      "필수 암호화가 켜져 있지만 수신자 중 누구도 등록된 키가 없습니다. 보내려면 수신자에게 키 공유를 요청하거나 설정에서 필수 암호화를 끄세요. 임시 보관함에 저장되었습니다.",
    recipient_keys_unavailable:
      "{{recipients}}에 사용할 수 있는 암호화 키가 없습니다. 주소가 올바른지 확인한 후 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    recipient_not_on_aster:
      "{{recipients}}을(를) 사용하는 Aster Mail 계정이 없습니다. 철자를 확인한 후 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    cannot_send_no_recovery_key:
      "받는 사람의 계정에 읽는 데 필요한 키가 없어 Aster가 아직 이 메시지를 보낼 수 없습니다. 아무 기기에서 Aster를 열거나 앱을 업데이트해 키를 갱신하도록 요청한 다음 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    message_password_too_weak:
      "메시지 암호가 너무 약해 메시지를 보내지 않았습니다. 12자 이상을 사용하고 숫자, 기호 또는 대문자와 소문자를 모두 포함하세요.",
    recipient_key_untrusted:
      "수신자의 암호화 키가 변경되어 메시지를 보내지 않았습니다. 보내려면 다른 방법으로 상대방에게 변경 사항을 확인한 다음 새 키 신뢰를 선택하세요.",
    recipient_key_unconfirmed:
      "이 기기에서 수신자의 암호화 키를 확인하지 않아 메시지를 보내지 않았습니다. 보내려면 다시 시도하고 다른 방법으로 상대방과 지문을 비교한 다음 키 신뢰를 선택하세요.",
    recipient_handshake_weaker:
      "수신자의 암호화 키가 이전보다 낮은 수준의 보호를 제공하므로 메시지를 보내지 않았습니다. 상대방에게 Aster를 열거나 앱을 업데이트해 달라고 요청한 다음 다시 시도하세요.",
    sent_copy_files_pending:
      "메시지를 보냈지만 첨부파일이 아직 보낸편지함에 없습니다. 저장을 마치려면 나중에 Aster Mail을 다시 여세요.",
    sent_copy_files_failed:
      "메시지를 보냈지만 첨부파일을 보낸편지함에 저장하지 못했습니다.",
    sent_copy_keys_missing:
      "계정에 게시된 암호화 키가 없어서 보낸편지함에 있는 이 메시지의 사본이 다른 기기에서 열리지 않을 수 있습니다.",
    recipient_lane_key_refused:
      "수신자가 게시한 암호화 키가 검증을 통과하지 못해 메시지를 보내지 않았습니다. 상대방이 Aster를 열어 새 키를 게시하기 전까지는 다시 보내도 전송되지 않습니다. 임시 저장본은 보관되어 있습니다.",
    recipient_key_unchecked:
      "수신자의 안전 번호를 다시 비교해야 해서 메시지를 보내지 않았습니다. 연락처를 열고 안전 번호를 선택한 다음 번호를 비교하세요. 임시 보관함에 저장되었습니다.",
    recipient_verification_unreadable:
      "받는 사람의 저장된 안전 번호 확인 정보를 이 기기에서 읽을 수 없어 메시지를 보내지 않았습니다. 연락처를 열고 안전 번호를 선택한 다음 확인을 삭제하세요. 임시보관 메일은 저장되었습니다.",
    recipient_key_unreadable:
      "이 기기에서 수신자의 저장된 암호화 키를 읽을 수 없어 메시지를 보내지 않았습니다. 보내려면 다른 방법으로 상대방에게 키를 확인한 다음 새 키 신뢰를 선택하세요.",
    conversation_state_unconfirmed:
      "이 대화의 최신 암호화 상태를 확인할 수 없어 메시지를 보내지 않았습니다. 연결을 확인하고 다시 시도하세요. 임시 보관 메일은 저장되었습니다.",
    conversation_state_storage_failed:
      "이 기기에서 이 대화의 암호화 상태를 읽거나 저장할 수 없어 메시지를 보내지 않았습니다. 다시 보내 보세요. 임시 보관 메일은 저장되었습니다.",
    conversation_state_busy:
      "보내는 중에 다른 창이나 기기가 이 대화를 업데이트하여 메시지를 보내지 않았습니다. 다시 보내 보세요. 임시 보관 메일은 저장되었습니다.",
    recipient_bundle_unreadable:
      "수신자가 게시한 암호화 키를 읽을 수 없어 메시지를 보내지 않았습니다. 나중에 다시 시도하세요. 임시 보관 메일은 저장되었습니다.",
    conversation_state_missing:
      "서버에 이 대화의 암호화 상태가 없어 메시지를 보내지 않았습니다. 복원하려면 로그아웃한 후 다시 로그인하세요. 임시 보관 메일은 저장되었습니다.",
    key_trust_check_failed:
      "수신자의 암호화 키를 확인할 수 없어 메시지를 보내지 않았습니다. 연결을 확인하고 다시 시도하세요.",
    recipient_classification_unavailable:
      "{{recipients}}에게 전달할 방법을 확인할 수 없습니다. 연결을 확인하고 다시 시도하세요.",
    failed_send_external:
      "연결된 외부 계정으로 이 이메일을 보내지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    failed_queue_email:
      "이 이메일을 전송 대기열에 추가하지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    no_active_account:
      "이 기기에서 로그인된 계정을 찾을 수 없습니다. 계속하려면 로그인하세요.",
    failed_queue_reply:
      "이 답장을 전송 대기열에 추가하지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    failed_queue_forward:
      "이 전달 메일을 전송 대기열에 추가하지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    failed_send:
      "이 이메일을 보내지 못했습니다. 다시 시도하세요. 임시 보관함에 저장되었습니다.",
    send_unconfirmed:
      "Aster에서 이 이메일이 전송되었는지 확인하지 못했습니다. 다시 시도하기 전에 보낸 편지함을 확인하세요. 임시 보관함에 저장되었습니다.",
    scheduled_unverifiable:
      "이 예약 이메일은 확인할 수 없으므로 취소만 할 수 있습니다.",
    scheduled_may_have_sent:
      "이 예약된 이메일은 이미 전송되었을 수 있어 취소되지 않았습니다. 보낸 편지함을 확인하세요.",
    no_keys_available:
      "이 기기에서 개인 키가 잠겨 있습니다. 잠금을 해제하려면 비밀번호를 입력하세요. 서버의 키는 변경되지 않았습니다.",
    saved_accounts_unavailable:
      "지금은 저장된 계정을 읽을 수 없습니다. 계정은 이 기기에 그대로 있습니다.",
    session_identity_mismatch:
      "이 기기가 다른 계정으로 로그인되어 있어, 계정을 분리하기 위해 Aster가 로그아웃했습니다. 다시 로그인하세요. 데이터는 변경되지 않았습니다.",
    vault_rolled_back:
      "서버가 보낸 암호화 키 사본이 이 기기에서 마지막으로 사용한 것보다 오래되어 Aster Mail이 사용하지 않았습니다. 도움이 필요하면 지원팀에 문의하세요.",
    key_material_unavailable:
      "이 기기에서 개인 키가 잠겨 있습니다. 잠금을 해제하려면 비밀번호를 입력하세요. 서버의 키는 변경되지 않았습니다.",
    storage_compromised:
      "이 기기의 암호화된 데이터가 Aster가 예상한 것과 일치하지 않으며, 이는 변조의 징후일 수 있습니다. 로그아웃한 뒤 다시 로그인하세요. 경고가 다시 나타나면 즉시 hello@astermail.org로 문의하세요. 서버의 데이터는 변경되지 않았습니다.",
    registration_cancelled: "가입이 취소되었습니다.",
    authentication_failed_webauthn:
      "패스키로 로그인하지 못했습니다. 다시 시도하거나 다른 인증 방법을 사용하세요.",
    passkey_sign_in_not_found:
      "패스키 로그인이 취소되었거나 이 계정의 패스키를 찾을 수 없습니다. 다시 시도하거나 다른 인증 방법을 사용하세요.",
    passkey_sign_in_timed_out:
      "패스키 로그인 시간이 초과되었습니다. 다시 시도하고 기기에서 요청하면 확인하세요.",
    passkey_sign_in_not_supported:
      "이 브라우저에서는 이 페이지에서 패스키를 사용할 수 없습니다. 다른 브라우저를 사용하거나 다른 인증 방법을 사용하세요.",
    authentication_cancelled: "인증이 취소되었습니다.",
    alias_empty: "별칭 이름을 입력하세요.",
    alias_too_short: "3자 이상 입력하세요.",
    alias_too_long: "64자 이하로 입력하세요.",
    alias_consecutive_dots: "별칭에 연속된 점(.)이 포함될 수 없습니다.",
    alias_numeric_only: "별칭 이름은 숫자만으로 구성될 수 없습니다.",
    alias_invalid_chars:
      "별칭은 영문자, 숫자, 점, 밑줄, 하이픈만 사용할 수 있습니다.",
    domain_empty: "도메인 이름을 입력하세요.",
    domain_too_long: "이 도메인은 너무 깁니다. 더 짧은 도메인을 사용하세요.",
    domain_reserved:
      "astermail.org와 aster.cx는 여기에 사용할 수 없습니다. 소유한 다른 도메인을 사용하세요.",
    domain_reserved_new_domain:
      "aster.me, astermail.org, aster.cx는 여기에 사용할 수 없습니다. 소유한 다른 도메인을 사용하세요.",
    domain_invalid_format: "유효한 도메인을 입력하세요.",
    domain_www_prefix: "www 없이 도메인을 입력하세요.",
    domain_invalid_label:
      "이 도메인의 한 부분이 너무 길거나 짧습니다. 도메인을 확인하고 다시 시도하세요.",
    domain_invalid_chars:
      "이 도메인에 허용되지 않는 문자가 있습니다. 철자를 확인하고 다시 시도하세요.",
    address_empty: "주소에서 @ 앞부분을 입력하세요.",
    address_too_short: "한 글자 이상 입력하세요.",
    address_too_long: "64자 이하로 입력하세요.",
    address_invalid_chars: "영문자, 숫자, 점, 밑줄, 하이픈만 사용하세요.",
    address_consecutive_dots: "주소에 연속된 점(.)이 포함될 수 없습니다.",
    address_numeric_only: "주소는 숫자만으로 구성될 수 없습니다.",
    max_accounts:
      "최대 {{max}}개 계정에 동시에 로그인할 수 있습니다. 다른 계정을 추가하려면 하나를 제거하세요.",
    account_already_added:
      "이 계정은 이미 이 기기에 로그인되어 있습니다. 계정 메뉴에서 전환하세요.",
    client_upgrade_required:
      "계정을 계속 사용하려면 Aster Mail을 최신 버전으로 업데이트하세요.",
    failed_encrypt_draft:
      "이 기기에 임시 저장본을 안전하게 저장하지 못했습니다. 다시 시도하세요. 입력한 내용은 작성 창에 그대로 있습니다.",
    failed_decrypt_draft:
      "이 기기에서 이 임시 저장 메일을 열지 못했습니다. 로그아웃한 뒤 다시 로그인하고 다시 시도하세요.",
    version_conflict:
      "다른 곳에서 먼저 변경되었습니다. 최신 버전을 보려면 새로고침하세요.",
    no_emails_in_mbox:
      "이 MBOX 파일에 읽을 수 있는 이메일이 없습니다. 다른 내보내기 파일을 사용해 보세요.",
    no_emails_in_pst:
      "이 PST 파일에 읽을 수 있는 이메일이 없습니다. 다른 내보내기 파일을 사용해 보세요.",
    no_data_in_csv: "이 CSV 파일에 행이 없습니다. 다른 파일을 사용해 보세요.",
    email_skipped_size:
      "이메일 {{number}}번이 {{limit}} MB 제한을 초과하여 건너뜠습니다. 나머지 가져오기는 계속됩니다.",
    failed_parse_email:
      "이메일 {{number}}번을 읽을 수 없었습니다: {{error}}. 나머지 가져오기는 계속됩니다.",
    failed_parse_pst:
      "이 PST 파일의 메시지를 읽지 못했습니다: {{error}}. 대신 Outlook에서 MBOX로 내보내세요.",
    pst_conversion_required:
      "Aster는 PST 파일을 직접 읽을 수 없습니다. 가져오려면 Outlook에서 이메일을 MBOX 또는 개별 EML 파일로 내보내세요.",
    failed_parse_pst_file:
      "이 PST 파일을 읽지 못했습니다: {{error}}. 이메일 클라이언트에서 MBOX로 내보낸 뒤 다시 시도하세요.",
    no_valid_emails_csv:
      "이 CSV에서 사용할 수 있는 이메일을 찾지 못했습니다. 파일에는 from, to, subject, body, date 같은 열이 필요합니다. 열 제목을 확인하고 다시 시도하세요.",
    failed_parse_csv:
      "이 CSV를 읽을 수 없습니다: {{error}}. 파일을 확인하고 다시 시도하세요.",
    failed_parse_eml:
      "이 EML을 읽을 수 없습니다: {{error}}. 파일을 확인하고 다시 시도하세요.",
    row_skipped:
      "{{number}}번 행이 필수 항목이 없어 건너뜠습니다. 나머지 가져오기는 계속됩니다.",
    emails_skipped_invalid: "{{count}}개 이메일이 유효하지 않아 건너뜠습니다.",
    unrecognized_format:
      "Aster가 {{name}}을(를) 읽을 수 없습니다. 지원되는 형식은 MBOX, EML, CSV, PST입니다. 이 중 하나로 저장한 후 다시 시도하세요.",
    unexpected_health_check_error:
      "진단 중 오류가 발생했습니다. 다시 시도하세요.",
    all_emails_rejected:
      "이 파일의 이메일 {{count}}개가 모두 발신자나 본문이 없어 건너뛰었으므로 아무것도 가져오지 않았습니다. 원본 내보내기 파일을 확인하고 다시 시도하세요.",
    alias_not_available:
      "이 별칭은 이미 사용 중입니다. 다른 별칭을 사용해 보세요.",
    connection_failed:
      "서버에 연결하지 못했습니다. 연결을 확인하고 다시 시도하세요.",
    failed_to_snooze_emails:
      "이 이메일들에 다시 알림을 설정하지 못했습니다. 다시 시도하세요.",
    file_too_large:
      "이 파일의 크기는 {{size}} MB로 {{limit}} MB 제한을 초과합니다. 더 작은 파일을 사용해 보세요.",
    health_check_failed: "진단이 완료되지 않았습니다. 다시 시도하세요.",
    incorrect_password:
      "비밀번호가 올바르지 않습니다. 다시 시도하세요. 계정은 잠기지 않았습니다.",
    no_recipients: "보내기 전에 수신자를 한 명 이상 추가하세요.",
    registration_failed:
      "가입이 완료되지 않아 계정이 생성되지 않았습니다. 처음부터 다시 시도하세요.",
    session_expired_login:
      "세션이 종료되었습니다. 계속하려면 다시 로그인하세요. 데이터와 임시 저장 메일은 서버에 저장되어 있습니다.",
    unexpected_error: "문제가 발생했습니다. 다시 시도하세요.",
    unknown_error: "문제가 발생했습니다. 다시 시도하세요.",
    post_quantum_unavailable:
      "Aster 계정 간 메일은 양자 내성 암호로 보호되지만 {{recipients}}님은 아직 양자 내성 키를 게시하지 않았습니다. 상대방에게 Aster를 열거나 앱을 업데이트해 달라고 요청한 뒤 다시 시도하세요. 임시보관한 메일은 저장되어 있습니다.",
    post_quantum_unverified:
      "Aster 계정 간 메일은 양자 내성 암호로 보호되지만 Aster가 {{recipients}}님의 양자 내성 키를 확인하지 못했습니다. 잠시 후 다시 시도하거나 상대방에게 Aster를 열어 달라고 요청하세요. 임시보관한 메일은 저장되어 있습니다.",
    post_quantum_downgraded:
      "{{recipients}} 계정은 양자 내성 키를 게시하지만, Aster가 이 메시지에 대해 확인할 수 있는 키를 찾지 못했습니다. 서버 문제일 수도 있고 키 조회가 조작되었을 수도 있습니다. 나중에 다시 시도하세요. 임시보관한 메일은 저장되어 있습니다.",
    load_failed: "불러오지 못했습니다. 다시 시도하세요.",
    data_integrity_failed:
      "이 데이터는 무결성 검사를 통과하지 못해 불러오지 않았습니다.",
    note_too_large: "메모가 너무 깁니다. 줄인 후 다시 시도하세요.",
    number_out_of_range: "{{min}}에서 {{max}} 사이의 정수를 입력하세요.",
    invalid_date: "올바른 날짜를 입력하세요.",
  },
  folder_retention: {
    title: "폴더 자동 정리",
    subtitle:
      "폴더에서 오래된 메일을 자동으로 삭제합니다. 별표 표시하거나 고정한 메일은 항상 유지됩니다.",
    add: "자동 정리 추가",
    empty_title: "자동 정리 중인 폴더가 없습니다",
    empty_description:
      "폴더와 보관 기간을 선택하면 자동으로 정돈된 상태를 유지합니다.",
    edit_title: "폴더 자동 정리",
    folder: "폴더",
    select_folder: "폴더 선택",
    no_folders: "자동 정리를 사용하려면 먼저 사용자 폴더를 만드세요.",
    retention_period: "다음 기간보다 오래된 메일 삭제",
    days_suffix: "일",
    mode: "정리할 때",
    mode_trash: "휴지통으로 이동",
    mode_trash_hint: "약 30일 동안 복구할 수 있습니다",
    mode_permanent: "영구 삭제",
    mode_permanent_hint: "되돌릴 수 없습니다",
    mode_archive: "보관함으로 이동",
    mode_archive_hint: "받은편지함에서 사라지지만 보관되고 복구할 수 있습니다",
    enabled: "활성화됨",
    preview_some: "다음 실행 때 약 {{count}}개의 메일이 정리됩니다.",
    preview_none: "현재 이 규칙에 해당하는 메일이 없습니다.",
    keeps_note: "별표 표시하거나 고정한 메일은 항상 유지됩니다.",
    save: "저장",
    cancel: "취소",
    delete: "삭제",
    remove: "제거",
    permanent_confirm:
      "이 폴더에서 {{days}}일보다 오래된 메일을 영구 삭제할까요? 되돌릴 수 없습니다.",
    summary_older_than: "{{days}}일보다 오래됨",
    summary_trash: "휴지통으로",
    summary_permanent: "영구 삭제",
    summary_archive: "보관함으로",
    card_badge: "자동 정리",
    disabled_badge: "꺼짐",
    upgrade_title: "폴더 자동 정리는 유료 기능입니다",
    upgrade_body:
      "Star 이상으로 업그레이드하면 폴더를 자동으로 정리할 수 있습니다.",
    save_failed: "자동 정리 규칙을 저장하지 못했습니다. 다시 시도하세요.",
    load_failed: "자동 정리 규칙을 불러오지 못했습니다. 다시 시도하세요.",
    deleted_toast: "자동 정리 규칙을 삭제했습니다.",
    saved_toast: "자동 정리 규칙을 저장했습니다.",
  },
  mail_rules: {
    expr_empty_expression: "저장하기 전에 표현식을 입력하세요.",
    expr_unterminated_string: "값에 닫는 따옴표가 없습니다.",
    expr_unexpected_char: '"{{value}}" 문자는 여기에서 사용할 수 없습니다.',
    expr_unexpected_token:
      '"{{value}}"은(는) 여기에 올 수 없습니다. 철자, 따옴표, 괄호를 확인하세요.',
    expr_expected_rparen: "닫는 괄호가 없습니다.",
    expr_expected_field:
      "여기에 from.address, subject, has_attachment 같은 필드 이름을 입력하세요.",
    expr_unknown_field:
      '"{{value}}"은(는) 사용할 수 있는 필드가 아닙니다. from.address, subject, body, has_attachment, spam_score, date_received를 사용해 보세요.',
    expr_too_many_sources:
      "이 규칙에는 소스를 최대 {{value}}개까지 포함할 수 있습니다.",
    expr_expected_operator:
      "여기에 is, contains, ends_with, greater_than 같은 연산자를 입력하세요.",
    expr_expected_string: '따옴표로 묶은 값을 입력하세요. 예: "example.com"',
    expr_expected_number: "여기에 숫자를 입력하세요.",
    expr_invalid_number: "숫자가 올바르지 않습니다.",
    expr_expected_is: '여기에는 "is"라는 단어가 와야 합니다.',
    expr_expected_bool_value: "여기에 true 또는 false를 입력하세요.",
    expr_expected_bool_value_got:
      '여기에는 "{{value}}"이(가) 아니라 true 또는 false를 입력하세요.',
    expr_expected_auth_value:
      "여기에 pass, fail, none 또는 missing을 입력하세요.",
    expr_expected_auth_value_got:
      '여기에는 "{{value}}"이(가) 아니라 pass, fail, none 또는 missing을 입력하세요.',
    expr_expected_numeric_op:
      "여기에 >, <, = 또는 equals 같은 숫자 비교를 입력하세요.",
    expr_expected_date_op:
      "여기에 older_than_days 또는 newer_than_days를 입력하세요.",
    expr_expected_date_op_got:
      '여기에는 "{{value}}"이(가) 아니라 older_than_days 또는 newer_than_days를 입력하세요.',
    expr_bad_address_op:
      '"{{value}}" 연산자는 주소 필드에서 작동하지 않습니다. is, contains, starts_with, ends_with, matches_domain, matches_regex를 사용해 보세요.',
    expr_bad_text_op:
      '"{{value}}" 연산자는 텍스트 필드에서 작동하지 않습니다. is, contains, starts_with, ends_with, is_empty, matches_regex를 사용해 보세요.',
    expr_bad_attachment_op:
      '"{{value}}" 연산자는 첨부 파일 이름에서 작동하지 않습니다. contains, ends_with, matches_regex를 사용해 보세요.',
    expr_unhandled_field: "이 필드는 여기에서 사용할 수 없습니다.",
    expr_misplaced_case_flag:
      "case_sensitive는 따옴표로 묶은 텍스트 값 뒤에만 올 수 있습니다.",
    expr_internal_error:
      "이 표현식을 읽을 수 없습니다. 구문을 확인한 후 다시 시도하세요.",
    expr_server_rejected:
      "식의 이 부분을 저장할 수 없습니다. 구문을 확인하고 다시 시도하세요.",
    expr_line_col: "({{line}}행, {{col}}열)",
    editor_description: "규칙에 이름을 붙이고 할 일을 지정하세요.",
    editor_server_notice:
      "규칙은 Aster 서버에서 실행되므로 Aster가 규칙의 조건과 작업을 읽을 수 있습니다.",
    drag_handle: "드래그 핸들",
    title: "메일 규칙",
    subtitle: "수신 메일을 자동으로 정리합니다.",
    new_rule: "새 규칙",
    at_limit_upgrade:
      "플랜의 메일 규칙 한도에 도달했습니다. 더 추가하려면 업그레이드하세요.",
    rule_limit_reached: "메일 규칙 한도 도달",
    rule_limit_body:
      "플랜의 메일 규칙 한도에 도달했습니다. 더 추가하려면 업그레이드하세요.",
    edit_rule: "규칙 편집",
    create_rule: "규칙 만들기",
    save_rule: "규칙 저장",
    cancel: "취소",
    delete: "삭제",
    rule_name_placeholder: "규칙 이름",
    rule_color: "색상",
    when_mail_matches: "메일이 일치하는 경우",
    match_all: "모든 조건",
    match_any: "임의 조건",
    do_this: "이 작업 수행",
    add_condition: "조건 추가",
    apply_to_existing: "기존 메일에 지금 적용",
    apply_to_existing_started:
      "이 규칙을 기존 메일에 적용하는 중입니다. 백그라운드에서 실행됩니다.",
    apply_to_existing_failed:
      "이 규칙 적용을 시작하지 못했습니다. 다시 시도하세요.",
    apply_to_existing_cancel: "적용 중지",
    apply_to_existing_cancel_failed:
      "이 실행을 중지하지 못했습니다. 다시 시도하세요.",
    apply_to_existing_queued: "대기 중...",
    apply_to_existing_progress:
      "적용 중: {{scanned}}개 확인, {{applied}}개 업데이트",
    apply_to_existing_progress_total:
      "적용 중: {{total}}개 중 {{scanned}}개 확인, {{applied}}개 업데이트",
    apply_to_existing_done: "완료: {{scanned}}개 확인, {{applied}}개 업데이트",
    apply_to_existing_done_encrypted:
      "완료: {{scanned}}개 확인, {{applied}}개 업데이트. 암호화된 {{count}}개는 사용자의 기기에서만 읽을 수 있어 이 규칙에서 건너뛰었습니다.",
    apply_to_existing_done_encrypted_one:
      "완료: {{scanned}}개 확인, {{applied}}개 업데이트. 암호화된 {{count}}개는 사용자의 기기에서만 읽을 수 있어 이 규칙에서 건너뛰었습니다.",
    apply_to_existing_done_encrypted_other:
      "완료: {{scanned}}개 확인, {{applied}}개 업데이트. 암호화된 {{count}}개는 사용자의 기기에서만 읽을 수 있어 이 규칙에서 건너뛰었습니다.",
    apply_to_existing_canceled: "중지됨: {{applied}}개 업데이트",
    apply_to_existing_canceled_encrypted:
      "중지됨: {{applied}}개 업데이트. 암호화된 {{count}}개는 사용자의 기기에서만 읽을 수 있어 이 규칙에서 건너뛰었습니다.",
    apply_to_existing_canceled_encrypted_one:
      "중지됨: {{applied}}개 업데이트. 암호화된 {{count}}개는 사용자의 기기에서만 읽을 수 있어 이 규칙에서 건너뛰었습니다.",
    apply_to_existing_canceled_encrypted_other:
      "중지됨: {{applied}}개 업데이트. 암호화된 {{count}}개는 사용자의 기기에서만 읽을 수 있어 이 규칙에서 건너뛰었습니다.",
    apply_to_existing_error:
      "기존 메일에 적용하지 못했습니다. 다시 시도하세요.",
    local_apply_running:
      "이 기기에서 암호화된 메시지 확인 중: {{total}}개 중 {{checked}}개, {{applied}}개 업데이트",
    local_apply_done:
      "이 기기에서 확인한 암호화된 메시지: {{checked}}개, {{applied}}개 업데이트.",
    local_apply_unreadable: "복호화하지 못한 메시지: {{unreadable}}개.",
    local_apply_stopped:
      "암호화된 메시지 확인을 중지했습니다: {{checked}}개 확인, {{applied}}개 업데이트.",
    local_apply_failed:
      "일부 암호화된 메시지를 업데이트하지 못했습니다. 다시 시도하세요.",
    local_apply_unsupported:
      "이 규칙은 서버에서만 확인할 수 있는 조건을 사용하므로 암호화된 메시지를 분류할 수 없습니다.",
    empty_title: "아직 규칙이 없습니다",
    empty_description: "첫 번째 규칙을 만들어 수신 메일을 자동으로 정리하세요.",
    empty_cta: "규칙 만들기",
    applied_count: "{{count}}개 메시지에 적용됨",
    field_from: "보낸 사람",
    field_to: "받는 사람/참조/숨은 참조",
    field_subject: "제목",
    field_body: "본문",
    field_has_attachment: "첨부 파일 있음",
    op_is: "이다",
    op_contains: "포함한다",
    op_is_not: "아니다",
    op_starts_with: "시작한다",
    op_yes: "예",
    op_no: "아니오",
    action_move_to: "이동",
    action_apply_label: "라벨 적용",
    action_apply_labels: "라벨 적용",
    alias_delivery_conflict:
      "별칭 {{ alias }}은(는) {{ alias_target }}(으)로 배달되지만, 이 규칙은 {{ rule_target }}(으)로 보내며 규칙이 우선합니다.",
    alias_label_conflict:
      "별칭 {{ alias }}은(는) 메일에 {{ alias_target }}을(를) 지정하며, 이 규칙은 {{ rule_target }}도 추가합니다.",
    action_mark_as: "표시",
    action_star: "별표",
    action_skip_inbox: "받은 편지함 건너뜀",
    action_delete: "삭제",
    action_forward: "전달",
    action_auto_reply: "자동 답장",
    action_pin: "고정",
    action_snooze: "다시 알림",
    action_categorize: "분류",
    action_notify: "알림",
    field_reply_to: "답장 대상",
    field_cc: "참조",
    field_bcc: "숨은 참조",
    field_any_recipient: "모든 수신자",
    field_header: "헤더",
    field_list_id: "List-ID",
    field_attachment_name: "첨부 파일 이름",
    field_is_reply: "답장임",
    field_is_forward: "전달임",
    field_is_auto_submitted: "자동 제출됨",
    field_has_calendar_invite: "캘린더 초대 있음",
    field_has_list_id: "List-ID 있음",
    field_attachment_size: "첨부 파일 크기",
    field_total_size: "총 크기",
    field_recipient_count: "수신자 수",
    field_spam_score: "스팸 점수",
    field_date_received: "수신 날짜",
    field_dkim_result: "DKIM 결과",
    field_spf_result: "SPF 결과",
    field_dmarc_result: "DMARC 결과",
    op_does_not_contain: "포함하지 않는다",
    op_ends_with: "끝난다",
    op_is_empty: "비어 있다",
    op_matches_regex: "정규식 일치",
    op_matches_domain: "도메인 일치",
    op_does_not_match_domain: "도메인 불일치",
    op_greater_than: "보다 크다",
    op_less_than: "보다 작다",
    op_equals: "같다",
    op_older_than_days: "이전 (일)",
    op_newer_than_days: "이후 (일)",
    regex_backreference:
      "\\1 같은 역참조는 지원되지 않습니다. 사용하지 않고 패턴을 다시 작성하세요.",
    regex_lookaround:
      "전방 탐색과 후방 탐색은 지원되지 않습니다. 사용하지 않고 패턴을 다시 작성하세요.",
    regex_invalid:
      "이 정규식 패턴은 유효하지 않습니다. 구문을 확인하고 다시 시도하세요.",
    regex_empty: "저장하기 전에 정규식 패턴이 필요합니다.",
    regex_too_complex:
      "이 정규식 패턴은 너무 복잡해서 저장할 수 없습니다. 반복이나 대안을 줄인 후 다시 시도하세요.",
    regex_invalid_reason: "이 정규식 패턴이 올바르지 않습니다: {{reason}}",
    regex_too_long: "이 정규식이 너무 깁니다. 줄인 뒤 다시 시도하세요.",
    last_condition_required:
      "이 규칙을 저장하기 전에 조건을 하나 이상 추가하세요.",
    last_action_required:
      "이 규칙을 저장하기 전에 작업을 하나 이상 추가하세요.",
    read: "읽음",
    unread: "읽지 않음",
    none: "없음",
    no_labels: "라벨 없음",
    no_labels_create_hint: "아직 라벨이 없습니다. 사이드바에서 만드세요.",
    delete_rule_title: "규칙을 삭제하시겠습니까?",
    delete_rule_body: "수신 메일이 이 규칙으로 더 이상 필터링되지 않습니다.",
    menu_enable: "활성화",
    menu_disable: "비활성화",
    menu_duplicate: "복제",
    menu_delete: "삭제",
    menu_run_on_existing: "기존 메일에 실행",
    and_label: "그리고",
    or_label: "또는",
    value_placeholder: "값",
    pick_folder: "폴더 선택",
    pick_labels: "라벨 선택",
    load_failed:
      "규칙을 불러오지 못했습니다. 다시 시도하세요. 저장된 규칙은 안전합니다.",
    save_failed:
      "이 규칙을 저장하지 못했습니다. 다시 시도하세요. 이전 버전이 계속 적용됩니다.",
    reorder_failed:
      "새 순서를 저장하지 못했습니다. 다시 시도하세요. 규칙은 이전 순서대로 계속 실행됩니다.",
    rule_delete_failed:
      "이 규칙을 삭제하지 못했습니다. 다시 시도하세요. 규칙이 계속 적용됩니다.",
    snooze_needs_future: "미래의 날짜와 시간을 선택하세요.",
    match_case: "대소문자 구분",
    header_name_placeholder: "헤더 이름",
    value_unit_bytes: "B",
    value_unit_kb: "KB",
    value_unit_mb: "MB",
    value_unit_gb: "GB",
    value_unit_days: "일",
    auth_pass: "통과",
    auth_fail: "실패",
    auth_none: "없음",
    auth_missing: "누락",
    category_primary: "기본",
    category_important: "중요",
    category_promotions: "할인",
    category_social: "소셜",
    category_updates: "알림",
    category_forums: "토론",
    template_placeholder: "템플릿",
    forward_to_placeholder: "alice@example.com",
    snooze_1_hour: "1시간",
    snooze_1_day: "1일",
    snooze_3_days: "3일",
    snooze_1_week: "1주일",
    snooze_custom: "사용자 지정 날짜",
    notify_on: "켜짐",
    notify_off: "꺼짐",
    pin_label: "고정",
    add_action: "작업 추가",
    more_actions: "더 많은 작업",
    coming_soon: "곧 제공 예정",
    untitled_rule_name: "제목 없는 규칙",
    hint_name_required: "이 규칙의 이름을 입력하세요.",
    hint_conditions_required:
      "이 규칙을 저장하기 전에 조건을 하나 이상 추가하세요.",
    hint_actions_required:
      "이 규칙을 저장하기 전에 작업을 하나 이상 추가하세요.",
    hint_condition_incomplete:
      "이 규칙을 저장하기 전에 모든 조건을 완성하세요.",
    hint_forward_required: "전달할 이메일 주소를 입력하세요.",
    hint_snooze_required: "다시 알림 날짜를 선택하세요.",
    hint_categorize_required: "분류를 선택하세요.",
    hint_move_to_required: "이동할 폴더를 선택하세요.",
    hint_labels_required: "라벨을 하나 이상 선택하세요.",
    name_label: "이름",
    editor_mode_label: "편집기 모드",
    apply_existing_on_create: "이미 받은 메일에도 적용",
    create_from_message: "이 메시지로 규칙 만들기",
    search_placeholder: "규칙 검색",
    no_search_results: "검색과 일치하는 규칙이 없습니다.",
    status_off: "꺼짐",
    move_up: "위로 이동",
    move_down: "아래로 이동",
    edit_rule_named: "규칙 {{name}} 편집",
    toggle_rule_named: "규칙 {{name}} 켜기 또는 끄기",
    more_actions_named: "{{name}}에 대한 추가 작업",
    limit_notice: "요금제에 최대 {{limit}}개의 규칙이 포함됩니다.",
    copy_name: "{{name}} (사본)",
    rule_duplicated: "규칙을 복제했습니다",
    duplicate_failed: "규칙을 복제하지 못했습니다. 다시 시도하세요.",
    rule_deleted: "규칙 {{name}}을(를) 삭제했습니다",
    delete_failed: "규칙을 삭제하지 못했습니다. 다시 시도하세요.",
    toggle_failed: "규칙을 업데이트하지 못했습니다. 다시 시도하세요.",
    toggle_from_script:
      "이 규칙은 스크립트에서 만들어졌습니다. 켜거나 끄려면 스크립트를 편집하세요.",
    summary_when: "조건",
    summary_then: "작업",
    summary_and: "그리고",
    summary_or: "또는",
    summary_not: "{{condition}} 아님",
    summary_quoted: '"{{value}}"',
    summary_condition: "{{field}} {{operator}} {{value}}",
    summary_condition_no_value: "{{field}} {{operator}}",
    summary_bool_no: "{{field}}: 아니요",
    summary_header_field: "헤더 {{name}}",
    summary_missing_value: "(값 없음)",
    summary_older_than_days: "{{formatted}}일보다 오래됨",
    summary_newer_than_days: "최근 {{formatted}}일 이내에 받음",
    summary_no_conditions: "조건 없음",
    summary_no_actions: "작업 없음",
    summary_move_to: "{{folder}}(으)로 이동",
    summary_apply_labels: "라벨 {{labels}} 추가",
    summary_mark_read: "읽음으로 표시",
    summary_mark_unread: "읽지 않음으로 표시",
    summary_forward: "{{address}}(으)로 전달",
    summary_categorize: "{{category}}(으)로 분류",
    summary_notify_on: "알림 받기",
    summary_notify_off: "알림 받지 않기",
    remove_action: "작업 제거",
    field_section_recipient: "수신자 / 발신자",
    field_section_content: "내용",
    field_section_attachments: "첨부 파일",
    field_section_properties: "속성",
    field_section_authentication: "인증",
    your_rules: "내 규칙 ({{count}})",
    pick_an_action: "작업 선택",
    pick_a_field: "필드 선택",
    tab_visual: "시각적",
    tab_expression: "표현식",
    expression_placeholder:
      'from.address is "alice@example.com" and subject contains "영수증"',
    expression_parse_error:
      "이 표현식은 유효하지 않습니다. 구문을 확인하고 다시 시도하세요.",
    cannot_render_visual:
      "이 규칙에는 시각적 편집기에서 표시할 수 없는 중첩된 조건이 있습니다. 편집하려면 표현식 보기를 사용하세요.",
    templates_button: "템플릿",
    templates_title: "규칙 템플릿",
    templates_subtitle:
      "미리 만들어 둔 규칙에서 시작해 저장하기 전에 원하는 대로 바꾸세요.",
    templates_search_placeholder: "템플릿 검색",
    templates_empty: "검색과 일치하는 템플릿이 없습니다.",
    templates_use: "템플릿 사용",
    templates_customize: "입력이 필요합니다",
    templates_category_organize: "정리",
    templates_category_cleanup: "정리하기",
    templates_category_priority: "우선순위",
    templates_category_security: "보안",
    tpl_folder_auto_clean_name: "폴더 자동 정리",
    tpl_folder_auto_clean_desc:
      "지정한 일수가 지난 메일을 폴더에서 자동으로 삭제합니다. 별표 표시하거나 고정한 메일은 항상 유지됩니다.",
    tpl_newsletters_name: "뉴스레터 분류",
    tpl_newsletters_desc:
      "메일링 리스트에서 온 메일(List-Id 헤더가 있는 메일)을 뉴스레터 카테고리로 분류합니다.",
    tpl_social_name: "소셜 알림 모으기",
    tpl_social_desc:
      "보낸 사람이 Facebook, LinkedIn, X/Twitter, Instagram이면 메일을 소셜 카테고리로 옮깁니다.",
    tpl_promotions_name: "할인 메일 걸러내기",
    tpl_promotions_desc:
      "제목에 세일, 할인, 쿠폰, “% 할인”이 있으면 메일을 할인 카테고리로 옮깁니다.",
    tpl_calendar_name: "캘린더 초대 모으기",
    tpl_calendar_desc:
      "메일에 캘린더 초대(.ics)가 있으면 알림 카테고리로 분류합니다.",
    tpl_large_attachments_name: "큰 첨부 파일 표시",
    tpl_large_attachments_desc:
      "첨부 파일이 10MB보다 큰 메일을 지정한 폴더로 옮깁니다. 저장하기 전에 폴더를 선택하세요.",
    tpl_no_reply_name: "자동 발송 메일 정리",
    tpl_no_reply_desc:
      "자동으로 생성된 메일(Auto-Submitted 헤더가 있는 no-reply 발신자 등)을 알림으로 분류합니다.",
    tpl_receipts_name: "영수증 보관",
    tpl_receipts_desc:
      "제목에 영수증, 청구서, 주문 확인이 있으면 받은편지함을 건너뛰고 알림으로 분류합니다.",
    tpl_vip_sender_name: "중요한 발신자에 별표 표시",
    tpl_vip_sender_desc:
      "지정한 발신자에게서 메일이 오면 별표를 표시하고 알림을 보냅니다. 저장하기 전에 발신자 주소를 입력하세요.",
    tpl_keyword_star_name: "키워드로 별표 표시",
    tpl_keyword_star_desc:
      "제목에 지정한 단어가 있으면 메일에 별표를 표시합니다. 저장하기 전에 키워드를 입력하세요.",
    tpl_auth_failures_name: "의심스러운 메일 보류",
    tpl_auth_failures_desc:
      "메일이 SPF, DKIM, DMARC 검사를 통과하지 못하면(스푸핑의 흔한 신호) 받은편지함에 넣지 않고 읽음으로 표시합니다.",
    script_title: "Sieve 스크립트",
    script_subtitle: "직접 작성하거나 가져온 Sieve 스크립트로 새 메일을 필터링하세요.",
    script_card_description: "스크립트로 새 메일을 필터링합니다. 보거나 편집하려면 선택하세요.",
    script_load_failed: "스크립트를 불러오지 못했습니다. 다시 시도하려면 선택하세요.",
    script_rule_name: "Sieve 스크립트 {{number}}",
    script_turn_on: "스크립트 켜기",
    script_import: "파일 가져오기",
    script_export: "내보내기",
    script_export_this: "이 스크립트",
    script_export_rules: "다른 메일 규칙(Sieve 형식)",
    script_line: "{{line}}번째 줄: {{message}}",
    script_effects_title: "이 스크립트가 하는 일",
    script_effect_folders: "메일을 이동할 위치: {{folders}}",
    script_effect_create: "저장할 때 만드는 폴더: {{folders}}",
    script_effect_trash: "폐기한 메일을 휴지통으로 이동",
    script_effect_read: "메일을 읽음으로 표시",
    script_effect_star: "메일에 별표 표시",
    script_no_effect: "이 스크립트는 모든 메일을 받은편지함에 그대로 두므로 저장할 내용이 없습니다.",
    script_warning_late_flag: "이 플래그는 메시지를 폴더로 옮긴 뒤에 나오므로 효과가 없습니다.",
    script_warning_unreachable: "이 부분은 실행되지 않습니다.",
    script_warning_no_effect: "이 부분은 효과가 없습니다.",
    script_notes_title: "스크립트 필터링 정보",
    script_note_aster: "스크립트는 Aster 외부에서 온 새 메일을 필터링합니다. 다른 Aster 주소에서 온 메시지는 필터링하지 않습니다.",
    script_note_spam: "스팸으로 표시된 메일은 스크립트가 다른 폴더로 옮기더라도 스팸에 남습니다.",
    script_note_other_rules: "다른 메일 규칙은 계속 실행됩니다.",
    script_over_limit: "이 스크립트에는 메일 규칙 {{needed}}개가 필요하며 플랜에 {{available}}개가 남아 있습니다. 스크립트를 줄이거나 플랜을 업그레이드하세요.",
    script_out_of_date: "활성 필터가 이 스크립트와 일치하지 않습니다. 업데이트하려면 스크립트를 저장하세요.",
    script_unreadable: "스크립트 텍스트를 표시할 수 없지만 필터는 계속 작동합니다. 바꾸려면 새 스크립트를 입력하고 저장하세요. 제거하려면 삭제를 선택하세요.",
    script_saved: "스크립트를 저장했습니다.",
    script_save_failed: "스크립트를 저장하지 못했습니다. 다시 시도하세요.",
    script_changed: "이 스크립트가 다른 곳에서 변경되었습니다. 해당 버전을 내 버전으로 바꾸려면 다시 저장하세요.",
    script_changed_elsewhere: "이 스크립트가 다른 곳에서 변경되었습니다. 다시 시도하세요.",
    script_too_many_saves: "너무 여러 번 저장했습니다. 1분 후에 다시 시도하세요.",
    script_folder_failed: "\"{{name}}\" 폴더를 만들지 못했습니다. 다시 시도하세요.",
    script_deleted: "스크립트를 삭제했습니다.",
    script_delete_failed: "스크립트를 삭제하지 못했습니다. 다시 시도하세요.",
    script_delete_title: "스크립트를 삭제할까요?",
    script_delete_message: "새 메일이 더 이상 이 스크립트로 필터링되지 않습니다. 이 작업은 취소할 수 없습니다.",
    script_import_failed: "이 파일을 읽지 못했습니다. Sieve 스크립트가 포함된 텍스트 파일을 선택하세요.",
    script_replace_title: "스크립트를 바꿀까요?",
    script_replace_message: "가져온 파일이 편집기의 텍스트를 대체합니다.",
    script_replace_confirm: "바꾸기",
    script_skipped_title: "일부 규칙을 내보낼 수 없습니다",
    script_skipped_message: "다음 규칙은 파일에 포함되지 않습니다. 다른 규칙은 모두 포함됩니다.",
    script_skipped_all: "Sieve로 내보낼 수 있는 규칙이 없습니다.",
    script_skipped_off: "{{name}}(꺼짐)",
    script_skipped_unsupported: "{{name}}(Sieve에 해당 기능 없음)",
    script_folder_suggestion: "\"{{name}}\"을(를) 의미하셨나요?",
    script_problem_too_large: "스크립트가 너무 큽니다. 제한은 32KB입니다.",
    script_problem_character: "이 줄에 허용되지 않는 문자가 있습니다.",
    script_problem_unexpected: "이 줄의 텍스트는 여기에 사용할 수 없습니다.",
    script_problem_unclosed_text: "닫는 따옴표나 마침표가 없습니다.",
    script_problem_unclosed_comment: "주석이 닫히지 않았습니다.",
    script_problem_semicolon: "세미콜론이 없습니다.",
    script_problem_unclosed_block: "닫는 중괄호가 없습니다.",
    script_problem_nesting: "조건이 너무 깊게 중첩되었습니다.",
    script_problem_text_length: "텍스트가 너무 깁니다.",
    script_problem_list_length: "목록에 항목이 너무 많습니다.",
    script_problem_number: "숫자가 올바르지 않습니다.",
    script_problem_require_first: "\"require\"를 스크립트 맨 위로 옮기세요.",
    script_problem_extension: "\"{{name}}\" 확장은 지원되지 않습니다.",
    script_problem_not_required: "사용하려면 스크립트 맨 위의 \"require\"에 \"{{name}}\"을(를) 추가하세요.",
    script_problem_command: "\"{{name}}\" 명령은 지원되지 않습니다.",
    script_problem_test: "\"{{name}}\" 테스트는 지원되지 않습니다.",
    script_problem_option: "\"{{name}}\" 옵션은 지원되지 않습니다.",
    script_problem_arguments: "\"{{name}}\"의 형식이 올바르지 않습니다.",
    script_problem_comparison: "\"{{name}}\" 비교는 지원되지 않습니다.",
    script_problem_header_name: "헤더 이름 \"{{name}}\"이(가) 올바르지 않습니다.",
    script_problem_address_header: "\"{{name}}\" 헤더는 \"address\"와 함께 사용할 수 없습니다.",
    script_problem_flag: "\"{{name}}\" 플래그는 지원되지 않습니다.",
    script_problem_wildcards: "패턴에 와일드카드가 너무 많습니다.",
    script_problem_folder_missing: "\"{{name}}\" 폴더가 없습니다.",
    script_problem_folder_ambiguous: "\"{{name}}\"과(와) 일치하는 폴더가 여러 개입니다. 그중 하나의 이름을 바꾸세요.",
    script_problem_folder_label: "\"{{name}}\"은(는) 라벨입니다. 스크립트는 메일을 폴더로만 옮길 수 있습니다.",
    script_problem_folder_closed: "스크립트는 메일을 \"{{name}}\"(으)로 옮길 수 없습니다.",
    script_problem_two_folders: "같은 메시지가 두 곳으로 갈 수 있습니다. 첫 번째 뒤에 \"stop;\"을 추가하세요.",
    script_problem_discards_all: "이 스크립트는 모든 메일을 폐기합니다. \"discard\" 앞에 조건을 추가하세요.",
    script_problem_complex: "스크립트가 너무 복잡합니다. 줄이거나 조건을 적게 사용하세요.",
    script_problem_rule_count: "스크립트에 작업이 너무 많습니다. 줄이세요.",
  },
  badges: {
    title: "배지",
    description: "당신이 모은 개인적인 디테일.",
    not_earned: "아직 획득하지 못했습니다",
    active_badge: "활성 배지",
    none: "없음",
    show_on_profile: "프로필에 표시",
    show_on_profile_description:
      "활성 배지를 다른 Aster 사용자에게 표시합니다.",
    show_in_signature: "서명에 표시",
    show_in_signature_description: "발신 이메일 서명에 활성 배지를 포함합니다.",
    granted_at: "{date}에 획득",
    empty_state: "아직 배지를 찾지 못했습니다.",
    claim_failed: "이 배지를 저장하지 못했습니다. 다시 시도하세요.",
  },
  secure_view: {
    preview: "미리 보기",
    preview_attachment: "{{name}} 미리 보기",
    download_attachment: "{{name}} 다운로드",
    text_preview_truncated:
      "이 미리 보기에는 처음 1MB만 표시됩니다. 전체 내용을 보려면 파일을 다운로드하세요.",
    media_unsupported:
      "브라우저에서 이 파일을 재생할 수 없습니다. 다운로드해서 여세요.",
    expires_on: "{{date}}에 만료",
    powered_by_prefix: "다음을 통해 안전하게 전송됨:",
    title: "보안 메시지",
    from: "보낸 사람",
    expires: "만료",
    expired: "이 보안 메시지는 만료되어 더 이상 사용할 수 없습니다.",
    password_prompt:
      "이 메시지는 보호되어 있습니다. 보려면 비밀번호를 입력하세요.",
    password_label: "비밀번호",
    view_button: "메시지 보기",
    unlocking: "잠금 해제 중...",
    wrong_password: "비밀번호가 올바르지 않습니다. 다시 시도하세요.",
    locked: "시도 횟수가 너무 많습니다. 나중에 다시 시도하세요.",
    decrypt_failed: "이 메시지를 복호화하지 못했습니다.",
    loading: "불러오는 중...",
    not_found: "이 보안 메시지를 찾을 수 없습니다.",
    attachments: "첨부 파일",
    download: "다운로드",
    deleted: "이 보안 메시지는 삭제되어 더 이상 사용할 수 없습니다.",
    reply_label: "답장 보내기",
    reply_placeholder: "답장을 입력하세요...",
    reply_button: "답장 보내기",
    reply_sending: "보내는 중...",
    reply_sent: "답장이 전송되었습니다.",
    reply_failed: "답장을 보내지 못했습니다. 다시 시도하세요.",
    reply_not_encrypted_notice:
      "이 답장은 종단간 암호화되지 않습니다. 비밀번호나 기타 개인 정보를 포함하지 마세요.",
    reply_limit_reached: "이 메시지는 답장 한도에 도달했습니다.",
    delete_button: "메시지 삭제",
    delete_confirm_prompt:
      "이 메시지를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.",
    delete_confirm_yes: "삭제",
    delete_confirm_no: "취소",
    delete_failed: "이 메시지를 삭제하지 못했습니다. 다시 시도하세요.",
  },
  compose: {},
  shared_mailboxes: {
    tab_label: "공유 메일함",
    create: "만들기",
    created: "공유 메일함을 만들었습니다",
    create_failed: "공유 메일함을 만들지 못했습니다. 다시 시도하세요.",
    create_hint:
      "공유 메일함 {{count}}/{{max}}. 접근 권한이 있는 모두가 같은 주소로 읽고 보냅니다.",
    limit_reached:
      "현재 요금제에서는 공유 메일함을 최대 {{max}}개까지 만들 수 있습니다.",
    address_placeholder: "family",
    empty_title: "아직 공유 메일함이 없습니다",
    empty_desc:
      "family@{{domain}} 같은 주소를 만들면 온 가족이 추가 비밀번호 없이 읽고 보낼 수 있습니다.",
    frozen: "동결됨",
    rotation_needed: "접근 권한 업데이트",
    rotation_explainer:
      "이 메일함에 대한 접근 권한을 잃은 구성원이 있습니다. 키를 갱신하여 제거된 구성원이 새 메일을 열 수 없도록 하세요.",
    rotate: "키 갱신",
    rotated: "메일함 키를 갱신했습니다",
    rotate_conflict:
      "키를 갱신하는 동안 구성원 목록이 변경되었습니다. Aster가 목록을 새로 고쳤습니다. 키 갱신을 다시 시도하세요.",
    grant_revoked_open_mailbox:
      "액세스 권한을 제거했습니다. 키 갱신을 완료하려면 메일함을 여세요.",
    rotated_open_mailbox:
      "메일함 비밀번호를 갱신했습니다. 키 갱신을 완료하려면 메일함을 여세요.",
    revoke_rotation_pending:
      "접근 권한을 제거했지만 키를 갱신하지 못했습니다. 완료하려면 키 갱신를 누르세요. 그때까지 구성원은 접근 권한을 유지합니다.",
    created_grant_pending:
      "메일함을 만들었지만 Aster가 접근 권한을 설정하지 못했습니다. 사용하려면 메일함 행을 열어 본인에게 접근 권한을 부여하세요.",
    load_failed_retry:
      "공유 메일함을 불러오지 못했습니다. 다시 시도하려면 누르세요.",
    open: "열기",
    grant_added: "접근 권한을 부여했습니다",
    grant_revoked: "접근 권한을 제거했습니다",
    has_access: "접근 가능",
    give_access: "접근 권한 주기",
    always_has_access: "소유자",
    members_heading: "이 메일함을 사용할 수 있는 사람",
    storage_line: "{{total}} 중 {{used}} 사용",
    deleted: "공유 메일함을 삭제했습니다",
    delete_confirm_button: "메일함 삭제",
    delete_confirm_message:
      "{{address}}을(를) 삭제할까요? 이 주소는 더 이상 메일을 받지 못하며 다시 등록할 수 없습니다.",
    delete_confirm_title: "공유 메일함 삭제",
    access_unavailable: "이 공유 메일함은 더 이상 사용할 수 없습니다",
    member_key_untrusted:
      "구성원의 암호화 키가 변경되었거나 확인할 수 없어 액세스가 업데이트되지 않았습니다. 계속하려면 다른 방법으로 해당 구성원과 새 키를 확인하고, 해당 구성원과의 대화에서 새 키 신뢰를 선택한 다음 다시 시도하세요.",
    member_key_unconfirmed:
      "이 기기에서 구성원의 암호화 키를 확인하지 않아 액세스 권한을 업데이트하지 않았습니다. 계속하려면 다시 시도하고 다른 방법으로 상대방과 지문을 비교한 다음 키 신뢰를 선택하세요.",
    granter_key_unconfirmed:
      "이 사서함을 공유한 구성원의 암호화 키가 확인 전에 변경되어 공유 사서함이 열리지 않았습니다. 다시 시도하고, 수락하기 전에 다른 방법으로 해당 사용자와 새 지문을 비교하세요.",
    granter_prompt_title: "공유 사서함을 수락할까요?",
    granter_prompt_message:
      "{{granter}} 님이 {{mailbox}} 사서함을 공유했습니다. 이 사용자에게서 이 사서함을 받을 예정인 경우에만 수락하세요.",
    granter_prompt_fingerprint: "{{granter}}의 암호화 키 지문",
    granter_prompt_scope:
      "수락하기 전에 직접 만나거나 전화하는 등 다른 방법으로 이 지문을 해당 사용자와 비교하세요. 수락하면 이 기기에서 이 키로 이 사용자가 공유하는 사서함을 열 수 있습니다. 이 사용자에게 보내는 메일의 암호화 방식은 바뀌지 않습니다.",
    granter_prompt_accept: "수락",
    granter_prompt_decline: "거절",
    granter_declined:
      "공유 사서함이 닫힌 상태로 유지됩니다. 나중에 설정에서 열 수 있습니다.",
    shared_by: "공유한 사용자: {{email}}",
    awaiting_confirmation: "확인 필요",
    granter_changed_title: "암호화 키가 변경됨",
    granter_changed_message:
      "{{mailbox}} 사서함을 공유한 {{granter}} 님의 암호화 키가 수락한 이후 변경되었습니다. 계정을 재설정하면 이런 일이 생기지만, 다른 사람이 이 사서함을 열려고 한다는 뜻일 수도 있습니다. 다른 방법으로 이 사용자에게 확인한 후에만 새 키를 수락하세요.",
    granter_previous_fingerprint: "이전 지문",
    granter_new_fingerprint: "새 지문",
    granter_changed_accept: "새 키 수락",
    granter_address_warning:
      "이 주소에 숨겨진 문자나 일반적이지 않은 문자가 포함되어 있습니다. 여기에는 표시되지 않으므로 수락하기 전에 주소를 꼼꼼히 확인하세요.",
    granter_access_unverified:
      "이 기기에서 이 공유 사서함을 확인할 수 없어 닫힌 상태로 유지됩니다. 나중에 다시 시도하거나 공유한 구성원에게 다시 공유해 달라고 요청하세요.",
    access_unverified_tag: "확인되지 않음",
    unknown_member_access:
      "패밀리 요금제의 활성 구성원이 아닌 사람이 이 메일함에 액세스할 수 있어 키가 갱신되지 않았습니다. Aster 지원팀에 문의하세요.",
    renew_confirm_message:
      "나와 여기에 표시된 사람들이 {{address}}의 새 키를 받습니다. 제외할 사람이 있으면 취소한 다음 먼저 그 사람의 접근 권한을 제거하세요.",
  },
  found_us: {
    banner_message:
      "Aster Mail을 처음 어떻게 알게 되셨나요? 질문은 하나이며 선택 사항입니다.",
    banner_answer: "답변하기",
    banner_dismiss: "닫기",
    remind_later: "다음 주에 다시 알림",
    dont_ask: "다시 묻지 않기",
    modal_title: "Aster Mail을 처음 어떻게 알게 되셨나요?",
    modal_subtitle:
      "가장 가까운 항목을 골라 주세요. 어떻게 오셨는지 알면 작은 팀이 개인정보를 중요하게 여기는 더 많은 분께 닿을 수 있습니다.",
    source_reddit: "Reddit",
    source_youtube: "YouTube 동영상 또는 크리에이터",
    source_friend: "친구, 가족 또는 동료",
    source_invite_link: "누군가 보내 준 초대 링크",
    source_search_engine: "웹 검색",
    source_comparison_site: "이메일 서비스를 비교하는 사이트",
    source_privacy_directory: "개인정보 보호 가이드 또는 디렉터리",
    source_article: "기사, 블로그 또는 뉴스레터",
    source_app_store: "Google Play, App Store 또는 F-Droid",
    source_github: "GitHub",
    source_social_media: "Mastodon, Bluesky, X 또는 다른 소셜 앱",
    source_short_video: "TikTok 또는 Instagram의 짧은 동영상",
    source_forum: "포럼, Discord 서버 또는 그룹 채팅",
    source_ai_assistant: "AI 어시스턴트 또는 챗봇",
    source_other: "기타",
    other_label: "Aster Mail을 어디에서 알게 되셨나요?",
    other_placeholder: "예: 팟캐스트",
    char_count: "{{used}}/{{max}}",
    pick_one_error: "답변을 보내려면 항목을 고르거나 건너뛰기를 선택하세요.",
    other_required_error:
      "어디에서 알게 되셨는지 알려 주시거나 다른 항목을 고르세요.",
    privacy_note:
      "답변은 계정이나 주소와 연결되지 않은 채 따로 저장되므로 회원님과 연결될 수 없습니다.",
    skip: "건너뛰기",
    send: "보내기",
    thanks: "알려 주셔서 감사합니다.",
    send_failed: "답변을 보내지 못했습니다. 잠시 후 다시 시도하세요.",
  },
  review_prompt: {
    banner_message:
      "Trustpilot에서 Aster Mail을 평가할 수 있습니다. 리뷰는 공개되며 이 안내는 한 번만 표시됩니다.",
    banner_open: "Trustpilot 열기",
    banner_dismiss: "괜찮습니다",
    opens_in_new_tab: "Trustpilot을 새 탭에서 엽니다",
  },
  survey: {
    banner_message:
      "한 번만 진행되는 설문에 참여하여 Aster 개선에 도움을 주세요. 약 1분 정도 걸리며, 답변은 비공개로 유지되고 절대 공유되지 않습니다.",
    banner_take: "설문 참여",
    banner_dismiss: "닫기",
    remind_tomorrow: "내일 다시 알림",
    dismiss_forever: "다시 묻지 않기",
    modal_title: "Aster Mail 설문조사",
    modal_subtitle:
      "한 번만 진행되며 약 1분 소요됩니다. 주관식 질문은 선택 사항입니다.",
    q_source: "Aster Mail을 처음 어디에서 알게 되셨나요?",
    source_reddit: "Reddit",
    source_youtube: "YouTube 또는 콘텐츠 크리에이터",
    source_tiktok_instagram: "TikTok 또는 Instagram",
    source_friend: "친구 또는 입소문",
    source_twitter: "X / Twitter",
    source_privacy_directory:
      "프라이버시 디렉터리 (Privacy Guides, PRISM Break, awesome-privacy)",
    source_search_engine: "검색 엔진",
    q_signup_reason: "가입할 때 주로 무엇을 찾고 계셨나요?",
    signup_e2ee: "종단 간 암호화",
    signup_leave_big_tech: "빅테크에서 벗어나기",
    signup_open_source: "오픈 소스",
    signup_specific_feature: "특정 기능",
    signup_price: "가격",
    signup_curiosity: "호기심",
    q_stood_out: "다른 서비스와 비교해 Aster의 어떤 점이 가장 돋보였나요?",
    stood_openpgp: "표준 OpenPGP, 키를 어디서나 사용 가능",
    stood_post_quantum: "양자 내성 암호화",
    stood_open_source: "오픈 소스 (AGPL)",
    stood_germany: "독일 호스팅",
    stood_price: "가격",
    stood_ui: "UI / 커스터마이징",
    q_upgrade_blocker: "유료 플랜으로 업그레이드하지 않는 이유는 무엇인가요?",
    q_upgrade_trigger:
      "결국 유료 플랜으로 업그레이드하게 된 계기는 무엇인가요?",
    trigger_storage: "저장 공간 부족",
    trigger_feature: "특정 기능이 필요했음",
    trigger_support_mission: "미션 / 프로젝트 지원",
    trigger_switched_fully: "다른 서비스에서 완전히 이전함",
    q_plan_reason: "{{plan}} 플랜을 선택한 이유는 무엇인가요?",
    q_cancel_reason: "어떤 경우에 플랜을 해지하시겠어요?",
    q_hesitation: "플랜 구매 전 가장 큰 망설임은 무엇이었나요?",
    hesitation_price: "가격",
    hesitation_trust: "아직 신뢰할 수 있을지 확신이 없었음",
    hesitation_missing_feature: "부족한 기능",
    hesitation_longevity: "Aster가 계속 운영될지 궁금했음",
    hesitation_none: "특별한 망설임 없음",
    option_other: "기타",
    other_placeholder: "자세히 알려주세요",
    open_placeholder: "답변 입력",
    optional_label: "선택",
    required_error: "이 질문에 답해 주세요",
    submit: "제출",
    submit_failed: "설문을 제출하지 못했습니다. 다시 시도해 주세요.",
    submitted_thanks:
      "감사합니다. 보내주신 의견은 Aster Mail 개선에 도움이 되며, 모든 답변을 꼼꼼히 읽습니다.",
  },
  calendar: {
    change_not_saved: "이 변경사항이 저장되지 않았습니다.",
    panel_open_calendar: "캘린더 열기",
    panel_load_failed: "캘린더를 불러오지 못했습니다.",
    panel_try_again: "다시 시도",
    panel_signed_out: "캘린더를 보려면 로그인하세요.",
    panel_keys_loading: "계정 잠금 해제가 끝나면 캘린더가 표시됩니다.",
    panel_locked: "캘린더를 보려면 Aster Mail 잠금을 해제하세요.",
    panel_no_calendars:
      "아직 캘린더가 없습니다. 캘린더를 만들려면 Aster Calendar를 여세요.",
    panel_no_calendars_title: "아직 캘린더가 없습니다",
    panel_no_calendars_hint:
      "여기에서 일정을 보려면 Aster Calendar에서 캘린더를 만드세요.",
    panel_unavailable: "지금은 Aster Calendar를 사용할 수 없습니다.",
    panel_refresh_failed:
      "캘린더를 새로 고치지 못했습니다. 저장된 일정을 보고 있습니다.",
    panel_up_next: "다음 일정",
    panel_up_next_now: "진행 중",
    panel_up_next_in_minutes: "{count}분 후",
    panel_up_next_empty: "앞으로 7일 동안 일정이 없습니다",
    panel_no_events: "일정 없음",
    panel_previous_month: "이전 달",
    panel_next_month: "다음 달",
    panel_open_event: "캘린더에서 열기",
    panel_previous_day: "이전 날",
    panel_next_day: "다음 날",
    panel_show_month: "월 표시",
    panel_hide_month: "월 숨기기",
    panel_empty_day:
      "예정된 일정이 없습니다. 일정을 추가하려면 시간을 클릭하세요.",
    panel_upcoming: "예정",
    birthday_title: "{{name}}님의 생일",
    panel_save_failed: "일정을 저장할 수 없습니다. 다시 시도하세요.",
    panel_show_less: "간단히 보기",
    panel_timeline_hint:
      "하루 타임라인입니다. 일정을 추가하려면 시간을 클릭하거나 드래그하세요.",
    invite_yes: "예",
    invite_maybe: "미정",
    invite_no: "아니요",
    invite_status_going: "참석합니다",
    invite_status_maybe: "참석할 수도 있습니다",
    invite_status_declined: "참석하지 않습니다",
    invite_change_response: "변경",
    invite_added_toast: "캘린더에 추가되었습니다",
    invite_declined_toast: "이 초대를 거절했습니다",
    invite_save_failed: "캘린더에 저장할 수 없습니다",
    invite_saved_locally: "암호화된 캘린더에 저장되었습니다",
    calendar: "캘린더",
    month: "월",
    week: "주",
    day: "일",
    agenda: "일정 목록",
    today: "오늘",
    previous_period: "이전",
    next_period: "다음",
    search_events: "일정 검색",
    only_you_can_read_calendar:
      "캘린더는 회원님만 읽을 수 있습니다. 일정은 기기를 떠나기 전에 암호화됩니다.",
    all_day: "종일",
    more_events: "+{{count}}개 더",
    no_upcoming_events: "일정 없음",
    no_upcoming_events_hint: "만든 일정이 여기에 표시됩니다.",
    new_event: "새 일정",
    edit_event: "일정 수정",
    delete_event: "일정 삭제",
    delete_event_confirmation:
      "“{{title}}”을(를) 삭제할까요? 실행을 취소할 수 없습니다.",
    event_title: "제목",
    event_title_placeholder: "제목 추가",
    starts: "시작",
    ends: "종료",
    location: "위치",
    location_placeholder: "위치 추가",
    description: "설명",
    description_placeholder: "메모 추가",
    reminder: "알림",
    reminder_none: "알림 없음",
    reminder_at_start: "시작 시간에",
    reminder_minutes_before: "{{count}}분 전",
    title_required: "이 일정의 제목을 입력하세요",
    invalid_dates: "올바른 시작 시간과 종료 시간을 입력하세요",
    end_before_start: "종료 시간이 시작 시간보다 빠릅니다",
    weekday_sun: "일",
    weekday_mon: "월",
    weekday_tue: "화",
    weekday_wed: "수",
    weekday_thu: "목",
    weekday_fri: "금",
    weekday_sat: "토",
    calendar_navigation: "캘린더 탐색",
    aster_calendar: "Aster 캘린더",
    back_to_mail: "Mail로 돌아가기",
    my_calendars: "내 캘린더",
    attendee_accepted: "참석",
    attendee_declined: "거절",
    attendee_pending: "응답 대기 중",
    attendee_tentative: "미정",
    invite_body_canceled: "{{organizer}}님이 {{title}}을(를) 취소했습니다.",
    invite_body_footer:
      "다른 캘린더 앱에서 응답하려면 첨부된 invite.ics 파일을 여세요.",
    invite_body_intro: "{{organizer}}님이 {{title}}에 초대했습니다.",
    invite_body_organizer: "주최자: {{organizer}}",
    invite_body_reply:
      "{{name}}님이 {{title}}에 {{response}}(으)로 응답했습니다.",
    invite_body_updated: "{{organizer}}님이 {{title}}을(를) 업데이트했습니다.",
    invite_body_when: "일시: {{when}}",
    invite_body_where: "장소: {{where}}",
    invite_canceled_subject: "취소됨: {{title}} @ {{range}}",
    invite_card_add: "캘린더에 추가",
    invite_card_cancel: "취소된 일정",
    invite_card_canceled_chip: "취소됨",
    invite_card_guests: "게스트",
    invite_card_in_calendar: "캘린더에 있음",
    invite_card_loading: "초대를 읽는 중...",
    invite_card_organizer_label: "주최자: {{name}}",
    invite_card_organizer_self: "이 일정의 주최자는 회원님입니다.",
    invite_card_remove_canceled: "취소된 일정 삭제",
    invite_card_removed_toast: "캘린더에서 일정을 제거했습니다.",
    invite_card_reply: "초대에 대한 응답",
    invite_card_reply_no_event: "이 일정은 캘린더에 없습니다.",
    invite_card_reply_recorded: "이 응답이 일정에 반영되었습니다.",
    invite_card_reply_unchanged: "이 회신으로 일정이 변경되지 않았습니다.",
    invite_card_reply_unmatched:
      "이 회신은 이 일정의 참석자가 보낸 것이 아니므로 일정이 변경되지 않았습니다.",
    invite_card_request: "초대",
    invite_card_unverified_sender:
      "Aster에서 이 초대가 {{email}}에서 보낸 것인지 확인할 수 없습니다. 캘린더에 추가하거나 링크를 열기 전에 보낸 사람을 신뢰할 수 있는지 확인하세요.",
    invite_card_update: "업데이트된 초대",
    invite_card_update_unmatched:
      "이 메시지는 이 일정의 주최자가 보낸 것이 아니므로 일정이 변경되지 않았습니다.",
    invite_card_you: "나",
    invite_card_reply_sent: "주최자에게 응답을 보냈습니다.",
    invite_reply_subject: "{{response}}: {{title}} @ {{range}}",
    invite_subject: "초대: {{title}} @ {{range}}",
    invite_updated_subject: "업데이트된 초대: {{title}} @ {{range}}",
    invite_your_response: "내 응답",
    untitled_event: "(제목 없음)",
    invite_card_join: "회의 참가",
    invite_card_calendar_failed:
      "답장은 전송되었지만 Aster가 이 일정을 캘린더에 추가하지 못했습니다.",
    invite_card_reply_send_failed: "답장을 보내지 못했습니다. 다시 시도하세요.",
    invite_card_reply_address_unavailable:
      "이 초대를 받은 주소로 메일을 보낼 수 없어 Aster가 답장을 보내지 않았습니다. 답장하려면 해당 주소를 다시 켜세요.",
    invite_card_organizer_mismatch:
      "이 초대는 {{sender}}에서 보냈지만 주최자는 {{organizer}}(으)로 표시되어 있습니다. 예상하지 못한 경우 응답하기 전에 주최자에게 확인하세요.",
    invite_card_reply_confirm:
      "응답은 보낸 사람({{sender}})이 아닌 {{organizer}}에게 전송됩니다. 이 주최자를 신뢰하는 경우에만 보내세요.",
    invite_card_reply_from: "{{address}} 주소로 회신합니다.",
    invite_card_reply_from_confirm:
      "Aster에서 어느 주소로 이 초대를 받았는지 확인할 수 없습니다. {{organizer}}님에게는 응답이 {{address}}에서 온 것으로 표시됩니다.",
    invite_card_reply_confirm_send: "응답 보내기",
  },
  settings_search: {
    two_factor: "2단계 인증",
    account_recovery: "계정 복구",
    actions: "작업",
    active_sessions: "활성 세션",
    add_ons: "추가 기능",
    advanced: "고급",
    allowlist: "허용 목록",
    animations: "애니메이션",
    app_lock: "앱 잠금",
    auto_archive: "자동 보관",
    auto_forward: "자동 전달",
    auto_label: "자동 라벨",
    auto_clean: "자동 정리",
    auto_logout: "자동 로그아웃",
    auto_update: "자동 업데이트",
    badge: "배지",
    badge_count: "배지 개수",
    block: "차단",
    bug_report: "버그 신고",
    build_info: "빌드 정보",
    changelog: "변경 사항",
    checkup: "점검",
    children: "자녀",
    code: "코드",
    composing_and_replies: "작성 및 답장",
    configuration: "구성",
    confirmations: "확인",
    connect_apple_mail: "Apple Mail 연결",
    contact_support: "지원팀에 문의",
    content_protection: "콘텐츠 보호",
    control: "제어",
    create: "만들기",
    create_ghost_alias: "고스트 별칭 만들기",
    credits: "크레딧",
    crypto: "암호화폐",
    custom: "사용자 지정",
    custom_domain: "사용자 지정 도메인",
    dns_records: "DNS 레코드",
    danger_zone: "위험 구역",
    dark_mode: "다크 모드",
    desktop: "데스크탑",
    device: "기기",
    directories: "디렉터리",
    display: "표시",
    domains: "도메인",
    download: "다운로드",
    duration: "지속 시간",
    duress_pin: "비상 PIN",
    edit: "편집",
    email: "메일",
    email_forwarding: "메일 전달",
    email_summary: "메일 요약",
    events: "이벤트",
    export: "내보내기",
    external_accounts: "외부 계정",
    features: "기능",
    format: "서식",
    forward: "전달",
    generate: "생성",
    ghost_aliases: "고스트 별칭",
    gmail: "Gmail",
    hardware_keys: "보안 키",
    imap: "IMAP",
    invite: "초대",
    invoices: "인보이스",
    key_rotation: "키 교체",
    keyboard: "키보드",
    keyboard_shortcuts: "키보드 단축키",
    keys: "키",
    language: "언어",
    language_and_format: "언어 및 형식",
    layout: "레이아웃",
    links: "링크",
    logs: "로그",
    manage: "관리",
    members: "구성원",
    motion_and_layout: "모션 및 레이아웃",
    navigation_panel: "탐색 패널",
    notification_sound: "알림음",
    outlook: "Outlook",
    passkeys: "패스키",
    password: "비밀번호",
    password_protected_folders: "비밀번호로 보호된 폴더",
    payment: "결제",
    payment_method: "결제 수단",
    performance: "성능",
    plan: "요금제",
    position: "위치",
    profile: "프로필",
    proton: "Proton",
    push: "푸시",
    quiet_hours: "방해 금지 시간",
    reading: "읽기",
    reading_and_conversations: "읽기 및 대화",
    reading_pane: "읽기 창",
    recovery: "복구",
    referral_code: "추천 코드",
    rename_hardware_key: "보안 키 이름 변경",
    revoke_smtp_token: "SMTP 토큰 취소",
    revoke_device: "기기 취소",
    smtp_settings: "SMTP 설정",
    security: "보안",
    sending: "전송",
    session: "세션",
    sessions: "세션 목록",
    settings: "설정",
    setup: "초기 설정",
    sound: "소리",
    spam: "스팸",
    stats: "통계",
    storage: "저장 공간",
    storage_add_on: "저장 공간 추가 기능",
    subscriptions: "구독",
    support: "지원",
    swipe: "스와이프",
    test: "테스트",
    text: "텍스트",
    theme: "테마",
    threading: "스레드",
    tokens: "토큰",
    tracking_protection: "추적 방지",
    translation: "번역",
    undo_send: "전송 취소",
    vacation_reply: "부재중 자동 답장",
    vanguard: "Vanguard",
    vision: "시각",
  },
  guard: {
    step_up_title: "본인 확인",
    step_up_description: "Guard 설정을 변경하려면 비밀번호를 입력하세요.",
    step_up_confirm: "계속",
    step_up_use_passkey: "대신 패스키 사용",
    sign_in_waiting_title: "이 로그인 승인",
    sign_in_waiting_description:
      "이미 로그인된 기기에서 Aster Mail을 열고 이 요청을 승인하세요.",
    sign_in_number_label: "내 번호",
    sign_in_match_number:
      "휴대전화나 승인된 다른 기기에서 Aster Mail을 연 다음 이 번호를 입력하세요.",
    sign_in_starting: "요청을 시작하는 중…",
    sign_in_completing: "로그인이 승인되어 Aster가 로그인을 진행하고 있습니다…",
    sign_in_paused:
      "시도 횟수가 너무 많아 이 요청이 일시 중지되었습니다. 잠시 후 계속됩니다.",
    sign_in_denied: "다른 기기에서 이 로그인이 거부되었습니다.",
    sign_in_expired: "다시 로그인하면 기기로 새 요청이 전송됩니다.",
    sign_in_error:
      "Aster가 이 요청을 완료하지 못했습니다. 다시 시도하려면 다시 로그인하세요.",
    sign_in_denied_title: "로그인이 거부됨",
    sign_in_expired_title: "요청이 만료됨",
    sign_in_error_title: "로그인을 완료하지 못함",
    sign_in_use_code: "대신 Guard 코드 사용",
    sign_in_code_label: "Guard 코드",
    sign_in_code_hint:
      "다른 기기에서 설정 > Guard를 열면 5자리 코드를 볼 수 있습니다.",
    sign_in_code_submit: "계속",
    sign_in_code_wrong:
      "코드가 맞지 않습니다. 다른 기기를 확인하고 다시 시도하세요.",
    sign_in_use_rescue: "복구 코드 사용",
    sign_in_rescue_label: "복구 코드",
    sign_in_rescue_hint:
      "복구 코드 전체를 다섯 그룹 모두 함께 입력하세요. 72시간 대기 후 계정이 열리며, 내 기기에서 이를 중지할 수 있습니다.",
    sign_in_rescue_submit: "복구 시작",
    sign_in_rescue_invalid:
      "복구 코드가 맞지 않습니다. 확인하고 다시 시도하세요.",
    sign_in_rescue_incomplete:
      "복구 코드의 일부만 입력했습니다. 복구 코드는 25자로 된 하나의 코드이므로 다섯 그룹을 모두 함께 입력하세요.",
    sign_in_rescue_not_allowed:
      "이 로그인에서는 복구를 시작할 수 없습니다. 돌아가서 비밀번호로 로그인한 후 다시 시도하세요.",
    sign_in_rescue_paused:
      "시도 횟수가 너무 많습니다. 15분 후에 복구 코드를 다시 입력하세요.",
    sign_in_rescue_in_progress:
      "이 계정의 복구가 이미 진행 중입니다. 완료 시점은 이메일에서 확인하세요.",
    sign_in_rescue_failed:
      "복구를 시작하지 못했습니다. 연결을 확인하고 다시 시도하세요.",
    sign_in_rescue_only:
      "이 로그인을 승인할 수 있는 기기가 없으므로 복구 코드를 입력해 다시 로그인하세요.",
    sign_in_code_or_rescue:
      "이 로그인을 승인할 수 있는 기기가 없습니다. 기기 중 하나의 Aster Guard에 표시된 코드를 입력하거나 복구 코드를 사용하세요.",
    sign_in_no_approver_title: "본인 확인",
    setup_on_phone:
      "Aster Guard를 켜려면 휴대폰에서 Aster Mail 앱을 열고 설정 > Aster Guard로 이동하세요. 그러면 휴대폰에서 새 로그인을 승인합니다.",
    setup_on_phone_done: "OK",
    error_setup_on_phone:
      "Aster Guard를 켜려면 휴대폰에서 Aster Mail 앱을 열고 설정 > Aster Guard로 이동하세요. 여기서는 켤 수 없습니다.",
    error_phone_device_required:
      "이 설정을 켜려면 먼저 Aster Mail 앱에서 휴대폰을 Aster Guard에 추가하세요.",
    error_no_approver:
      "이를 승인할 수 있는 Aster Guard 기기가 없습니다. 로그아웃한 다음 다시 로그인하여 복구 코드를 사용하세요.",
    sign_in_no_method:
      "이 로그인을 승인할 수 있는 기기가 없고 계정에 복구 코드도 없습니다. 다시 로그인하려면 복구 키로 비밀번호를 재설정하세요.",
    sign_in_on_hold:
      "여러 요청에 응답이 없어 이 계정의 로그인이 일시 중지되었습니다. 약 1시간 후에 다시 시도하세요.",
    sign_in_rescue_started:
      "복구가 시작되었습니다. {{date}} 이후에 로그인할 수 있습니다. 그 전까지는 로그인된 기기 중 어느 기기에서든 중지할 수 있습니다.",
    sign_in_back: "로그인으로 돌아가기",
    link_device_needs_approver:
      "이 계정은 Guard가 켜져 있어 Guard를 사용하는 기기에서 새 기기를 승인해야 합니다. Guard를 설정한 기기에서 Aster를 열고 다시 시도하세요.",
    link_device_keys_changed:
      "연결하는 동안 기기 키가 변경되었습니다. 새 코드로 다시 시작하세요.",
    link_device_replace_old:
      "이 기기는 이전 키로 이미 계정에 연결되어 있습니다. 다시 연결하려면 먼저 이전 연결을 취소하세요.",
    link_device_replace_button: "이전 연결 취소 후 계속",
    link_device_replace_failed:
      "이전 연결을 취소하지 못했습니다. 설정 > 보안 > 신뢰할 수 있는 기기에서 취소한 다음 다시 시도하세요.",
    link_device_replace_held:
      "계정을 보호하기 위해 Aster Guard가 이전 연결 삭제를 보류하고 있습니다. 보류가 끝나면 이 기기를 다시 연결하세요.",
    link_device_not_allowed:
      "이 기기는 이전 키로 이미 계정에 연결되어 있습니다. 설정 > 보안 > 신뢰할 수 있는 기기에서 취소한 다음 다시 연결하세요.",
    mail_app_activates_at:
      "계정에서 이 기기를 승인했습니다. {{date}}에 켜지며 그때 로그인합니다. Aster를 열어 두세요.",
    mail_app_activation_title: "이 기기가 켜지기를 기다리는 중",
    approve_title: "직접 로그인하고 있나요?",
    approve_description:
      "새 기기가 계정에 로그인하려고 합니다. 직접 시작한 로그인인 경우에만 승인하세요.",
    approve_device_label: "기기",
    approve_location_label: "위치",
    approve_time_label: "시간",
    approve_device: "{{os}}의 {{browser}}",
    approve_unknown_device: "알 수 없는 기기",
    approve_device_named: "이름: '{{name}}'",
    approve_number_label: "새 기기에 표시된 번호를 입력하세요",
    approve_confirm: "승인",
    approve_deny: "거부",
    approve_wrong_number:
      "번호가 일치하지 않습니다. 새 기기를 확인하고 다시 시도하세요.",
    approve_request_ended:
      "이 로그인 요청이 종료되었습니다. 로그인하려면 새 기기에서 다시 시작하세요.",
    approve_number_rejected:
      "번호가 일치하지 않아 Guard가 이 로그인을 거부했습니다. 로그인하려면 새 기기에서 다시 시작하세요.",
    approve_unlock_first:
      "승인하려면 먼저 이 기기에서 Aster 잠금을 해제하세요.",
    approve_keys_changed:
      "새 기기의 키가 변경되어 Aster가 승인할 수 없습니다. 해당 기기에서 새 로그인을 시작하세요.",
    approve_error: "Aster가 응답을 보내지 못했습니다. 다시 시도하세요.",
    approve_approved: "새 기기가 승인됨",
    approve_denied: "로그인이 거부됨",
    push_sign_in:
      "새 기기가 계정에 로그인하려고 합니다. Aster Mail을 열어 확인하세요.",
    push_activity:
      "계정에 새 Aster Guard 활동이 있습니다. Aster Mail을 열어 확인하세요.",
    push_ended: "계정의 로그인 요청이 종료되었습니다.",
    switch_account_title: "다른 계정의 로그인 요청",
    switch_account_message:
      "{{email}}에 대한 로그인 요청이 대기 중입니다. 확인하려면 해당 계정으로 전환하세요.",
    switch_account_confirm: "계정 전환",
    link_device_step_up_failed:
      "Aster Guard가 이 승인에 대한 본인 확인을 하지 못했습니다. 다시 시도하세요.",
    code_title: "Guard 코드",
    code_description:
      "새 기기에서 Guard 코드를 요청하면 해당 기기에 이 코드를 입력하세요. 코드는 30초마다 바뀝니다.",
    code_copy: "복사",
    code_copied: "Guard 코드가 복사됨",
    code_unavailable:
      "이 기기에는 Guard 코드가 없습니다. 여기에 표시하려면 이미 Aster Guard가 있는 기기에서 이 기기를 승인하세요.",
    code_seconds_left: "{{seconds}}초 후 변경",
    setup_step_counter: "{{step}}/3단계",
    setup_choose_title: "보호 기능 선택",
    setup_choose_description:
      "Aster Guard는 중요한 계정 변경 사항이 적용되기 전에 신뢰하는 기기에서 확인합니다. 이 설정은 나중에 변경할 수 있습니다.",
    setup_new_device_approval: "새 기기 승인",
    setup_new_device_approval_description:
      "새 기기는 이미 사용 중인 기기에서 승인한 후에만 로그인할 수 있습니다.",
    setup_approve_mail_apps: "메일 앱 승인",
    setup_approve_mail_apps_description:
      "새 Bridge 연결과 SMTP 토큰은 승인한 후에만 작동합니다.",
    setup_hold_changes: "민감한 변경 보류",
    setup_hold_changes_description:
      "민감한 변경 사항은 적용되기 전에 대기하므로, 직접 하지 않은 변경을 취소할 시간이 있습니다.",
    setup_scope_forwarding: "전달 및 메일 규칙",
    setup_scope_recovery_password: "복구 옵션 및 비밀번호",
    setup_scope_security_export: "보안 설정 및 데이터 내보내기",
    setup_recovery_wait: "계정 복구에 대기 시간 추가",
    setup_recovery_wait_description:
      "계정 복구는 72시간 대기하며, 승인된 기기에서 이를 중지할 수 있습니다.",
    setup_rescue_title: "복구 코드 저장",
    setup_rescue_description:
      "승인된 기기를 모두 잃어버리면 이 코드로 72시간 대기 후 Aster Guard를 끌 수 있습니다. Aster에서 다시 표시할 수 없으므로 안전한 곳에 보관하세요.",
    setup_rescue_copied: "복구 코드가 복사됨",
    setup_rescue_file_heading: "Aster Guard 복구 코드",
    setup_rescue_one_code:
      "이것은 하나의 코드이며, 다섯 개의 별도 코드가 아닙니다. 사용할 때는 25자를 모두 입력하세요.",
    setup_rescue_saved: "복구 코드를 안전한 곳에 저장했습니다",
    setup_rescue_confirm_label:
      "저장했는지 확인하기 위해 복구 코드의 마지막 5자를 입력하세요",
    setup_confirm_title: "Aster Guard 켜기",
    setup_confirm_description:
      "완료하려면 본인 확인을 하세요. 이 기기가 첫 번째 승인된 기기가 됩니다.",
    setup_confirm_button: "켜기",
    setup_already_on: "이 계정에는 Aster Guard가 이미 켜져 있습니다.",
    setup_error: "Aster Guard를 켜지 못했습니다. 다시 시도하세요.",
    setup_wrong_credentials:
      "비밀번호 또는 코드가 올바르지 않습니다. 다시 시도하세요.",
    setup_code_used:
      "이미 사용된 코드입니다. 새 코드가 표시되면 다시 시도하세요.",
    setup_locked: "시도 횟수가 너무 많습니다. 몇 분 후에 다시 시도하세요.",
    setup_done_title: "Aster Guard가 켜졌습니다",
    setup_done_description:
      "새 기기에서 로그인하면 여기에서 승인하거나 아래의 Guard 코드를 입력하세요.",
    section_title: "Aster Guard",
    section_description:
      "신뢰하는 기기에서 새 기기를 승인하고 민감한 변경을 보류합니다.",
    section_set_up: "설정",
    section_off: "끔",
    section_on: "켬",
    switches_error:
      "Aster가 Guard 설정을 변경하지 못했습니다. 다시 시도하세요.",
    switches_joined: "이제 이 브라우저에서 로그인을 승인할 수 있습니다.",
    switches_paused_until:
      "거부된 요청이 반복되어 승인 알림이 {{time}}까지 일시 중지되었습니다.",
    switches_recovery_wait_pending:
      "대기 기간이 끝나면 복구 대기 시간이 계정 복구를 보호하기 시작합니다.",
    switches_no_rescue_code:
      "계정에 복구 코드가 없습니다. 복구 코드가 없으면 승인 기기를 모두 잃어버렸을 때 다시 들어갈 수 없습니다.",
    switches_single_approver:
      "로그인을 승인할 수 있는 기기가 한 대뿐입니다. 이 기기를 잃어버리면 다시 들어가려면 복구 코드가 필요합니다. 계정에 계속 접근하려면 두 번째 승인 기기를 추가하고 복구 코드를 안전한 곳에 보관하세요.",
    rescue_row_title: "복구 코드",
    rescue_row_body:
      "코드를 잃어버렸거나 다른 사람이 봤다고 생각되면 새 코드를 만드세요.",
    rescue_rotate_button: "새 코드 만들기",
    rescue_rotate_title: "새 복구 코드 만들기",
    rescue_rotate_description:
      "새 코드가 적용되면 이전 코드는 더 이상 작동하지 않습니다. Aster에서 다시 표시할 수 없으므로 새 코드를 안전한 곳에 보관하세요.",
    rescue_rotate_confirm: "이 코드 사용",
    rescue_rotate_applied: "새 복구 코드가 활성화되었습니다.",
    rescue_rotate_held: "새 복구 코드는 {{time}}에 적용됩니다.",
    rescue_rotate_error: "새 복구 코드를 만들 수 없습니다. 다시 시도하세요.",
    switches_not_an_approver:
      "이 브라우저에서는 로그인을 승인하거나 Guard를 변경할 수 없습니다. 여기에서 변경하려면 승인 기기로 추가하세요.",
    switches_locked_reason: "승인 기기만 이 설정을 변경할 수 있습니다.",
    section_info_title: "Aster Guard 정보",
    section_info_description:
      "Aster Guard는 새 로그인을 모두 신뢰하는 기기에서 승인하게 하고, 위험한 변경은 중단할 수 있도록 보류합니다. 로그인을 승인하는 기기에서만 이 설정을 변경할 수 있습니다. 스위치가 흐리게 표시되면 이 브라우저는 아직 승인 기기가 아니므로 신뢰하는 기기에서 추가하세요.",
    switches_add_this_browser: "이 브라우저 추가",
    switches_join_waiting:
      "이미 로그인을 승인할 수 있는 기기에서 다음 번호를 입력하세요:",
    switches_join_failed: "이 브라우저가 추가되지 않았습니다. 다시 시도하세요.",
    switches_turning_off_at: "{{time}}에 꺼짐",
    devices_title: "승인 기기",
    devices_this_device: "이 기기",
    devices_added_at: "{{time}}에 추가됨",
    devices_remove: "제거",
    devices_remove_title: "이 기기를 제거할까요?",
    devices_remove_this_device:
      "이 기기는 더 이상 로그인을 승인하지 않으며 Guard 설정도 변경할 수 없습니다.",
    devices_remove_held: "이 기기는 {{time}}에 제거됩니다.",
    devices_remove_error:
      "Aster가 기기를 제거하지 못했습니다. 다시 시도하세요.",
    devices_removed: "기기가 제거됨",
    held_title: "확인 대기 중",
    held_applies_at: "{{time}}에 적용({{left}})",
    held_skip: "지금 확인",
    held_cancelled: "변경이 취소되었습니다.",
    held_skipped: "변경이 적용되었습니다.",
    held_error: "Aster가 이 변경을 업데이트하지 못했습니다. 다시 시도하세요.",
    held_already_ended: "이 변경은 이미 종료되어 취소할 항목이 없었습니다.",
    held_stale:
      "요청 후 계정이 변경되어 Aster가 이 변경을 적용하지 못했습니다.",
    held_toast: "{{time}}까지 보류 중",
    held_toast_confirm:
      "이 기기에서 변경을 확인하면 바로 적용됩니다. 확인하지 않으면 {{time}}에 적용됩니다.",
    held_view: "보기",
    held_kind_forwarding_change: "전달 변경",
    held_kind_mail_rule_change: "메일 규칙 변경",
    held_kind_mail_app_activation: "새 메일 앱",
    held_kind_guard_device_remove: "승인 기기 제거",
    held_kind_recovery_email_change: "복구 이메일 변경",
    held_kind_recovery_phone_change: "복구 전화번호 변경",
    held_kind_password_change: "비밀번호 변경",
    held_kind_second_factor_off: "2단계 인증 끔",
    held_kind_data_export: "데이터 내보내기",
    held_kind_pgp_export: "PGP 키 내보내기",
    held_kind_guard_switches_off: "Guard 보호 끔",
    held_kind_account_recovery: "계정 복구",
    held_kind_rescue: "Guard 복구",
    held_kind_rescue_code_rotation: "새 복구 코드",
    held_kind_unknown: "계정 변경",
    not_me: "제가 아닙니다",
    panic_title: "계정 보호",
    panic_description:
      "Guard는 이 기기보다 먼저 승인되지 않은 모든 세션과 기기를 로그아웃하고, 더 최근의 승인 기기를 제거하며, 보류 중인 변경을 취소하고, 로그인 알림을 1시간 동안 일시 중지합니다.",
    panic_confirm: "계정 보호",
    panic_done_title: "계정이 보호되었습니다",
    panic_done_info_title: "무슨 일이 있었나요",
    panic_done_info_description:
      "다른 사람이 계정을 사용하고 있을 수 있다고 Aster Guard에 알렸습니다. 그 사람을 차단하기 위해 Guard는 이 기기보다 먼저 승인되지 않은 세션을 모두 로그아웃하고, 이후 추가된 승인 기기를 제거하고, 보류 중인 변경을 모두 취소했습니다. 메일, 연락처, 설정은 그대로입니다. 침입한 사람이 비밀번호를 알 수 있으므로 이제 비밀번호를 변경하세요.",
    panic_done_description:
      "Guard가 계정을 보호했으며, 변경된 내용은 다음과 같습니다.",
    panic_signed_out_sessions: "로그아웃된 세션: {{count}}",
    panic_removed_devices: "제거된 기기: {{count}}",
    panic_cancelled_changes: "취소된 변경: {{count}}",
    panic_change_password: "비밀번호 변경",
    panic_password_later:
      "비밀번호를 변경하려면 7일 이상 승인 기기로 사용된 기기를 이용하세요.",
    panic_error: "Aster가 계정을 보호하지 못했습니다. 다시 시도하세요.",
    panic_needs_approver:
      "이 기능을 사용하려면 승인 기기 중 하나에서 Aster Mail을 여세요.",
    recovery_held_title: "복구가 보류됨",
    recovery_held_body:
      "Guard는 계정 복구를 72시간 동안 보류합니다. 승인 기기에서 중지하지 않으면 새 비밀번호가 {{time}}에 적용됩니다.",
    rescue_waiting_title: "복구 진행 중",
    rescue_applied_title: "복구 완료",
    rescue_applied_body:
      "Aster Guard가 꺼졌습니다. 비밀번호로 로그인한 다음, 계정을 보호하려면 Guard를 다시 설정하세요.",
    rescue_sign_in: "로그인",
    rescue_stopped_title: "복구가 중지됨",
    rescue_stopped_body:
      "계정에 로그인된 기기가 이 복구를 중지했으므로 Aster Guard는 계속 켜져 있습니다.",
    veto_title: "복구 중지",
    veto_working: "복구를 중지하는 중…",
    veto_done_title: "복구가 중지됨",
    veto_done_body:
      "복구가 중지되었으며 Aster Guard는 계속 켜져 있습니다. 계정을 안전하게 지키려면 비밀번호를 변경하세요.",
    veto_invalid: "이 링크는 만료되었거나 이미 사용되었습니다.",
    veto_error:
      "복구를 중지하지 못했습니다. 다시 시도하거나 승인된 기기에서 로그인해 중지하세요.",
    veto_sign_in: "로그인으로 이동",
    veto_prompt:
      "Aster Guard를 끄거나 계정을 복구하도록 요청하지 않았다면 지금 요청을 중지하세요. Aster Guard는 계속 켜져 있습니다.",
    veto_confirm: "요청 중지",
    rescue_banner: "누군가 Aster Guard를 끄는 복구를 시작했습니다.",
    rescue_banner_stop: "복구 중지",
    rescue_banner_stopped:
      "복구를 중지했으며 Aster Guard는 계속 켜져 있습니다. 직접 시작한 것이 아니라면 즉시 비밀번호를 변경하세요.",
    rescue_banner_error: "복구를 중지하지 못했습니다. 다시 시도하세요.",
    criterion_guard: "Aster Guard로 새 기기 승인",
    criterion_guard_turning_off: "끄는 중",
    approve_request_label: "로그인 요청 세부정보",
    approve_expires_in: "{{time}} 후 만료",
    approve_expired_chip: "만료됨",
    approve_approved_body: "이제 새 기기에서 로그인을 완료할 수 있습니다.",
    approve_denied_body:
      "새 기기는 로그인할 수 없습니다. 직접 로그인하려던 것이 아니라면 계정을 안전하게 지키기 위해 비밀번호를 변경하세요.",
    approve_unknown_location: "알 수 없는 위치",
    held_empty_title: "보류 중인 변경 사항 없음",
    held_empty_body:
      "Guard가 민감한 변경 사항을 보류하면 여기에 표시되며 취소할 수 있습니다.",
    held_count: "보류 중: {{count}}",
    held_status_chip: "보류 중",
    held_urgent_chip: "확인 필요",
    held_urgent_body: "직접 시작하지 않았다면 지금 취소하고 계정을 보호하세요.",
    held_progress_label: "대기 기간",
    setup_hold_scopes_title: "보류할 변경 사항",
    panic_will_sign_out: "최근 또는 미승인 세션을 모두 로그아웃",
    panic_will_remove_devices: "이 기기 이후 추가된 승인 기기 제거",
    panic_will_cancel_changes: "보류 중인 변경을 모두 취소",
    section_protections_count: "보호 기능 {{total}}개 중 {{on}}개 켜짐",
    section_on_description:
      "승인된 기기가 로그인과 중요한 변경 사항을 보호합니다.",
    intro_title: "Aster Guard",
    intro_lead:
      "Aster Guard를 사용하면 새 로그인은 모두 내 기기에서 승인하고, 위험한 변경은 중단할 수 있도록 일정 시간 대기합니다.",
    intro_approve_title: "새 로그인 승인",
    intro_approve_body: "새 기기에 표시된 숫자를 신뢰하는 휴대폰에 입력하세요.",
    intro_hold_title: "위험한 변경 보류",
    intro_hold_body:
      "비밀번호, 복구, 전달 변경은 신뢰하는 기기에서 확인할 때까지 대기하므로 중지할 수 있습니다.",
    intro_rescue_title: "복구 코드 보관",
    intro_rescue_body:
      "모든 기기를 잃어도 복구 코드로 계정에 다시 들어올 수 있으며, Aster의 누구도 사용자 대신 Guard를 끌 수 없습니다.",
    intro_note:
      "Aster Guard는 모든 요금제에서 무료이며, 설정은 1분 정도면 끝납니다.",
    intro_start: "Aster Guard 설정",
    intro_not_now: "나중에",
    section_header_on: "Aster Guard 켜짐",
    section_header_off: "Aster Guard 꺼짐",
    section_header_on_description:
      "새 로그인은 내 기기 중 하나의 승인이 필요합니다.",
    section_more_devices: "+{{count}}",
    section_protections_title: "보호 기능",
    section_off_description:
      "Aster Guard가 꺼져 있습니다. 신뢰하는 기기에서 새 기기를 승인하도록 설정하세요.",
    setup_scope_forwarding_description:
      "새 전달 주소와 메일 규칙 변경 사항은 대기 후에 적용됩니다.",
    setup_scope_recovery_password_description:
      "비밀번호 변경과 새 복구 이메일 또는 전화번호는 대기 후에 적용됩니다.",
    setup_scope_security_export_description:
      "2단계 인증 끄기와 데이터 또는 키 내보내기는 대기 후에 적용됩니다.",
    panic_sessions_label: "개 세션 로그아웃됨",
    panic_sessions_label_one: "개 세션 로그아웃됨",
    panic_sessions_label_other: "개 세션 로그아웃됨",
    panic_devices_label: "대 기기 제거됨",
    panic_devices_label_one: "대 기기 제거됨",
    panic_devices_label_other: "대 기기 제거됨",
    panic_changes_label: "개 변경 사항 취소됨",
    panic_changes_label_one: "개 변경 사항 취소됨",
    panic_changes_label_other: "개 변경 사항 취소됨",
    error_paused:
      "시도 횟수가 너무 많아 Aster Guard가 이 요청을 일시 중지했습니다. {{time}}에 다시 시도할 수 있습니다.",
    error_paused_soon:
      "시도 횟수가 너무 많아 Aster Guard가 이 요청을 일시 중지했습니다. 잠시 후 다시 시도하세요.",
    error_too_many:
      "지금 이 계정에 로그인 요청이 너무 많습니다. {{time}}에 다시 시도할 수 있습니다.",
    error_too_many_soon:
      "지금 이 계정에 요청이 너무 많습니다. 잠시 기다린 후 다시 시도하세요.",
    error_request_gone:
      "이 요청은 만료되었거나 다른 기기에서 이미 응답했습니다.",
    error_device_required:
      "승인된 기기에서만 할 수 있습니다. Aster Guard에서 승인한 기기를 사용하세요.",
    error_not_allowed:
      "이 기기에서는 할 수 없습니다. 다른 승인된 기기를 사용하세요.",
    error_disabled:
      "이 계정에서 Aster Guard가 꺼져 있어 승인할 항목이 없습니다.",
    error_request_conflict:
      "다른 기기에서 같은 시간에 이 요청을 변경했습니다. 페이지를 새로 고치고 다시 시도하세요.",
    error_last_device:
      "Aster Guard에서 승인된 유일한 기기이므로 제거하거나 로그아웃할 수 없습니다. 먼저 다른 기기를 승인하거나 Aster Guard를 끄세요.",
    error_backup_device_required:
      "Aster Guard를 켜려면 먼저 휴대폰이나 다른 컴퓨터 같은 두 번째 기기에서 Aster에 로그인하세요.",
    step_phone_title: "휴대전화에서 켜기",
    step_phone_body: "Aster Mail을 열고 설정 > Aster Guard로 이동합니다.",
    step_device_title: "두 번째 기기 추가",
    step_device_body: "백업용으로 다른 휴대전화나 컴퓨터에서 로그인하세요.",
    error_device_pending: "이 기기는 {{time}}부터 요청을 승인할 수 있습니다.",
    error_device_pending_soon:
      "이 기기는 아직 승인되지 않았습니다. 몇 분 후에 요청을 승인할 수 있습니다.",
    error_held:
      "계정을 보호하기 위해 Aster Guard가 이 변경을 보류하고 있습니다. 취소하지 않으면 {{time}}에 적용됩니다.",
    error_held_soon:
      "계정을 보호하기 위해 Aster Guard가 이 변경을 보류하고 있습니다. 취소하지 않으면 곧 적용됩니다.",
    error_upgrade:
      "이 버전의 Aster Mail은 오래되었습니다. 앱을 업데이트한 후 다시 시도하세요.",
    error_action_invalid:
      "Aster Guard가 이 기기의 서명을 확인하지 못했습니다. 페이지를 다시 불러오고 다시 시도하세요.",
    error_step_up: "계속하려면 본인 확인을 다시 하세요.",
    step_up_password_wrong: "비밀번호가 올바르지 않습니다.",
    step_up_password_wrong_held:
      "비밀번호가 올바르지 않습니다. 비밀번호 변경이 보류 중인 동안에는 새 비밀번호가 아닌 현재 비밀번호를 입력하세요.",
    step_up_code_wrong:
      "인증 코드가 올바르지 않습니다. 인증 앱에 표시된 현재 코드를 입력하세요.",
    step_up_code_required: "인증 앱에 표시된 6자리 코드를 입력하세요.",
    step_up_key_failed: "보안 키를 확인하지 못했습니다. 다시 시도하세요.",
    step_up_attempts_left:
      "계정이 15분 동안 잠기기 전까지 {{count}}번 더 시도할 수 있습니다.",
    step_up_attempts_left_one:
      "계정이 15분 동안 잠기기 전까지 1번 더 시도할 수 있습니다.",
    step_up_attempts_left_other:
      "계정이 15분 동안 잠기기 전까지 {{count}}번 더 시도할 수 있습니다.",
    step_up_locked:
      "잘못된 시도가 너무 많아 계정이 잠겼습니다. {{time}}에 다시 시도할 수 있습니다.",
    step_up_locked_soon:
      "잘못된 시도가 너무 많습니다. 잠시 기다린 후 다시 시도하세요.",
    step_up_description_password_held:
      "비밀번호 변경이 보류 중입니다. 본인 확인을 위해 새 비밀번호가 아닌 현재 비밀번호를 입력하세요. 인증 앱을 사용한다면 그 코드도 입력하세요.",
    error_device_keys:
      "이 기기의 Aster Guard 키가 유효하지 않습니다. 이 기기를 Aster Guard에서 제거한 후 다시 추가하세요.",
    error_device_unknown:
      "Aster Guard가 이 기기를 인식하지 못합니다. Aster Guard 설정에서 다시 추가하세요.",
    error_veto_invalid:
      "이 복구는 이미 완료되었거나 중지되어 더 이상 중지할 수 없습니다.",
    error_offline: "오프라인 상태입니다. 연결을 확인하고 다시 시도하세요.",
    sign_in_paused_until:
      "시도 횟수가 너무 많아 이 요청은 {{time}}까지 일시 중지됩니다.",
    sign_in_again: "다시 로그인",
    sign_in_on_hold_title: "로그인 일시 중지됨",
    sign_in_on_hold_until:
      "여러 요청에 응답이 없어 이 계정의 로그인이 일시 중지되었습니다. {{time}}에 다시 시도할 수 있습니다.",
    switches_join_denied: "다른 기기에서 이 브라우저 추가 요청을 거부했습니다.",
    switches_join_expired:
      "이 브라우저 추가 요청이 만료되었습니다. 다시 시도한 후 다른 기기에서 승인하세요.",
    setup_who_for:
      "Aster Guard는 위험도가 높은 계정을 위한 기능입니다. 설정 후에는 새로 로그인할 때마다 승인한 기기에서 승인해야 하며, Aster Guard를 끄는 데 24시간이 걸립니다.",
    setup_only_device_warning:
      "이 브라우저가 유일한 승인된 기기가 됩니다. 이 브라우저에 접근할 수 없게 되면 로그인할 때 복구 코드가 필요합니다.",
    setup_carry_device_tip:
      "설정 후에는 휴대폰처럼 항상 가지고 다니는 기기를 승인하세요.",
    intro_hold_timing_body:
      "비밀번호 및 보안 변경은 24시간, 전달 및 메일 규칙은 1시간, 복구 변경은 72시간 동안 대기하므로 그동안 중지할 수 있습니다.",
    setup_progress_keys: "1/3단계: 이 기기의 키를 만드는 중",
    setup_progress_server: "2/3단계: 계정에서 Aster Guard를 켜는 중",
    setup_progress_device: "3/3단계: 이 기기를 승인된 기기로 저장하는 중",
    setup_retry: "다시 시도",
  },
  settings_keywords: {
    date_headers:
      "날짜, 제목, 그룹, 섹션, 오늘, 어제, 주, 달, 이전, 접기, 보낸 사람, 발신자",
    theme_dark: "다크, 다크 모드, 야간 모드, 어두운 테마, 테마",
    theme_light: "라이트, 라이트 모드, 밝은 테마, 테마",
    theme_system: "시스템, 시스템 테마, 자동 테마, 기기 설정에 맞춤",
    theme_sync_across_devices:
      "테마 동기화, 기기 간 테마 동기화, 기기별 테마, 기기 테마, 개별 테마",
    hide_scrollbars: "스크롤 막대, 스크롤바, 스크롤 막대 숨기기, 스크롤",
    custom_theme_colors_title:
      "테마 색상, 색상 테마, 보라색, 초록색, 로즈, 주황색, 청록색, 남색, 파란색, 분홍색, 검은색, oled, 강조 색상",
    custom_theme_title:
      "사용자 지정 테마, 맞춤 색상, 팔레트, 기본 색상, 프리미엄 테마, starplan",
    font_choice_title: "글꼴, 폰트, 글꼴 변경, 서체, 글꼴 패밀리, starplan",
    writing_font_title: "작성 글꼴, 편집기 글꼴",
    email_font_choice_title:
      "이메일 글꼴, 고정폭 글꼴, 본문 글꼴, 읽기 글꼴, courier",
    density: "밀도, 레이아웃 밀도, 좁게, 보통, 넓게",
    settings_search_language: "언어, 로캘, 지역, 표시 언어",
    date_format: "날짜 형식, 날짜 표시, 연월일, dd/mm/yyyy, mm/dd/yyyy",
    time_format: "시간 형식, 12시간제, 24시간제, 시계",
    time_zone: "시간대, 표준시간대, utc, 지역, 현지 시간",
    alias_display_name_label:
      "표시 이름, 이름 변경, 사용자 이름, 프로필 사진, 아바타, 사진 변경",
    common_recovery_email_label:
      "복구 이메일, 보조 이메일, 재설정 이메일, 비밀번호 찾기",
    session_timeout:
      "세션 시간 초과, 자동 로그아웃, 비활성 시간 초과, 자동으로 로그아웃",
    timeout_duration: "세션 길이, 로그아웃까지 시간, 유휴 시간, 비활성 시간",
    key_rotation_interval: "키 자동 교체, 교체 주기, 키 사용 기간, 교체 빈도",
    key_history_limit: "이전 키, 이전 키 보관, 키 보관함, 키 개수",
    common_delete_account: "계정 삭제, 회원 탈퇴, 계정 해지, 계정 제거",
    font_size: "텍스트 크기, 글자 크기, 글꼴 크기, 큰 글씨, 확대",
    reduce_motion: "동작 줄이기, 애니메이션, 전환 효과, 움직임 줄이기",
    high_contrast: "고대비, 대비, 가독성, 접근성",
    common_change_password_label:
      "비밀번호 변경, 비밀번호 재설정, 비밀번호 업데이트",
    criterion_two_factor:
      "2단계 인증, 이중 인증, 2FA, TOTP, 인증 앱, 일회용 비밀번호, google authenticator",
    settings_search_passkeys:
      "패스키, FIDO, webauthn, 생체 인증, Face ID, Touch ID, 지문, 하드웨어 보안 키, YubiKey, 보안 키, USB 키, 패스키 이름 변경",
    backup_codes: "백업 코드, 복구 코드, 일회용 코드",
    settings_search_account_recovery:
      "계정 복구, 계정 되찾기, 비밀번호 찾기, 복구 방법",
    feature_recovery_codes:
      "복구 코드, 코드 재생성, 백업 코드, 복구 문구, 일회용 코드",
    settings_search_active_sessions:
      "활성 세션, 모든 기기에서 로그아웃, 전체 로그아웃, 로그인 기록",
    link_device: "기기 추가, 기기 페어링, 다른 기기에서 로그인, 기기 코드",
    account_security_review_cta: "보안 점검, 보안 검토, 보호 점수, 계정 보호",
    export_public_key_label:
      "공개 키 내보내기, 공개 키 다운로드, 공개 키 공유, 키 알고리즘, ecc, curve25519, rsa",
    export_private_key_label:
      "개인 키 내보내기, 개인 키 다운로드, 개인 키 백업, 키 가져오기, 키 업로드, 키 복원",
    rotate_keys_now: "지금 키 교체, 암호화 키 교체, 키 순환, 새 키, 키 재생성",
    feature_recovery_codes_encryption: "복구 코드, 코드 재생성, 백업 코드",
    storage_format_title: "저장 형식, 스토리지 형식, ipfs, 탈중앙화",
    attach_public_key_title: "공개 키 첨부, 내 키 공유, PGP 키 파일, asc",
    obscure_subject_title:
      "제목 숨기기, 암호화된 제목, 보호된 헤더, 암호화 메일 제목 숨김",
    trusted_devices: "신뢰할 수 있는 기기, 신뢰 기기, 기억된 기기, 기기 목록",
    trusted_devices_revoke: "취소, 기기 취소, 기기 제거, 신뢰 해제",
    sign_out_all_other:
      "다른 모든 세션에서 로그아웃, 다른 기기 로그아웃, 모든 곳에서 로그아웃",
    create_alias: "별칭 만들기, 새 별칭, 별칭 추가, 가상 이메일, 마스킹 이메일",
    settings_search_custom_domain:
      "사용자 지정 도메인, 내 도메인, 도메인 추가, 도메인 설정",
    domain_purchase_banner_cta:
      "도메인 구매, 도메인 등록, 도메인 검색, 새 도메인",
    verify_all_records: "모든 레코드 확인, 도메인 인증, 도메인 확인, DNS 설정",
    settings_search_dns_records: "DNS 레코드, MX 레코드, DKIM, SPF, DMARC",
    common_delete_alias: "별칭 삭제, 별칭 제거, 별칭 비활성화",
    current_plan: "현재 요금제, 요금제, 구독, 등급",
    manage_plan:
      "요금제 관리, 요금제 업그레이드, 업그레이드, 요금제 변경, pro, star, supernova",
    cancel_subscription: "구독 취소, 해지, 취소, 다운그레이드",
    settings_search_payment_method:
      "결제 수단, 결제 방법, 신용카드, 카드 추가, 카드 변경",
    billing_history: "결제 내역, 청구서, 영수증, 이전 결제",
    settings_search_storage_add_on:
      "저장 공간 추가 옵션, 저장 공간 구매, 추가 저장 공간, 용량 추가",
    your_referral_link: "추천 링크, 추천 코드, 초대 코드, 코드 공유",
    copy_link: "링크 복사, 친구 초대, 추천, 공유",
    gmail_import: "Gmail, Gmail에서 가져오기, Google 가져오기, Gmail 이전",
    outlook_import:
      "Outlook, Outlook에서 가져오기, Microsoft 가져오기, Outlook 이전",
    manual_import:
      "수동 가져오기, IMAP 가져오기, POP3 가져오기, 메일 이전, mbox, eml, Proton, ProtonMail",
    bridge_app_name:
      "Aster Bridge, Bridge 다운로드, 설치 프로그램, 데스크톱 Bridge, Thunderbird, Apple Mail, Mac 메일",
    bridge_cli_name: "명령줄, CLI, 터미널, 헤드리스, SSH, 서버, aster-bridge",
    smtp_tokens:
      "SMTP 설정, SMTP 서버, SMTP 포트, 보내는 메일, IMAP 설정, IMAP 서버, 받는 메일, POP3, JMAP",
    settings_search_connect_apple_mail:
      "Apple Mail 연결, Apple Mail 설정, Mac 메일",
    common_push_notifications: "푸시 알림, 알림 켜기, 알림 끄기",
    desktop_notifications: "데스크톱 알림, 브라우저 알림, 시스템 알림",
    ext_v2_notify_sources_title: "알림 소스, 외부 계정, 연결된 계정, 계정 알림",
    notification_sound: "알림 소리, 새 메일 소리, 알림음, 소리 재생, 음소거",
    iconic_sounds:
      "시그니처 사운드, 효과음, 알림음, 전송 소리, 전송 취소, Aster 사운드",
    badge_count_setting:
      "읽지 않음 배지, 배지 개수, 앱 아이콘 배지, 읽지 않은 메일 수",
    toast_position:
      "알림 위치, 팝업 위치, 토스트 위치, 오른쪽 위, 오른쪽 아래, 왼쪽 위, 왼쪽 아래",
    add_signature: "서명 추가, 새 서명, 서명 만들기",
    signature_mode:
      "서명 모드, 서명 편집, HTML 서명, 서식 있는 텍스트, 일반 텍스트 서명, 자동, 수동",
    create_template: "템플릿 만들기, 새 템플릿, 템플릿 추가",
    email_templates_title:
      "이메일 템플릿, 템플릿 관리, 템플릿 편집, 템플릿 삭제",
    settings_search_reading_pane: "읽기 창, 미리보기 창, 분할 보기",
    settings_view_mode:
      "설정 보기, 설정 팝업, 설정 전체 화면, 설정 창, 설정 열기",
    feature_undo_send: "전송 취소, 보내기 취소, 메일 회수",
    family_filters_action_mark_read: "읽음으로 표시, 읽음, 읽지 않음",
    auto_advance:
      "보관 또는 삭제 후, 자동으로 다음, 다음 메일, 다음 메일 열기, 자동 열기",
    swipe_actions: "스와이프 동작, 스와이프 제스처, 밀어서 동작",
    alias_pref_unsubscribe_block_contact:
      "발신자 차단, 차단 목록, 수신 거부, 스팸 발신자",
    settings_search_allowlist:
      "허용 목록, 화이트리스트, 안전한 발신자, 신뢰하는 발신자",
    mail_rules_create_rule:
      "규칙 만들기, 규칙 추가, 새 필터, 필터 만들기, 필터, 메일 필터, 메일 정리, 분류",
    settings_search_auto_label: "자동 라벨, 자동 라벨 지정, 메일 태그",
    settings_search_auto_archive: "자동 보관, 자동으로 보관",
    mail_move_to_folder: "폴더로 이동, 이동, 폴더, 정리",
    smtp_token_generate:
      "토큰 생성, SMTP 토큰, SMTP 비밀번호, 앱 비밀번호, 토큰 만들기, 토큰 취소, 토큰 삭제",
    your_feedback:
      "피드백 보내기, 의견 보내기, 버그 신고, 오류 신고, 기능 요청, 기능 제안",
    other_ways_to_reach: "지원팀 문의, 도움 받기, 지원 티켓, 문의하기",
    developer_mode: "개발자 모드, 디버그 모드, 개발 모드",
    network: "네트워크, 요청 로그, API 로그, 연결 상태",
    updates_check_now: "업데이트 확인, 지금 업데이트, 새 버전",
    settings_search_auto_update: "자동 업데이트, 자동으로 업데이트",
    updates_release_notes: "릴리스 노트, 변경 사항, 새로운 기능, 업데이트 내역",
    storage_member_allocation_title:
      "가족 저장 공간, 구성원 저장 공간, 저장 공간 할당",
    family_invite_member: "구성원 초대, 가족 초대, 구성원 추가",
    fam_org_tab_members: "구성원, 가족 구성원, 구성원 관리",
    fam_kids_tab: "자녀, 자녀 계정, 어린이 계정, 아이 계정",
    email_view_mode:
      "이메일 보기 모드, 팝업, 분할 보기, 전체 페이지, 이메일 열기, 읽기 레이아웃",
    close_popup_on_outside_click:
      "바깥을 클릭하여 팝업 닫기, 팝업, 바깥 클릭, 팝업 닫기",
    open_popup_maximized: "팝업, 전체 화면, 최대화",
    compose_window_mode:
      "작성 창 모드, 플로팅 창, 전체 화면 작성, 최소화된 작성 창, 작성 레이아웃",
    reduce_transparency: "투명도 줄이기, 투명도, 흐림 효과, 불투명",
    underline_links: "링크에 밑줄, 링크, 밑줄",
    dyslexia_friendly_font:
      "난독증 친화 글꼴, 난독증, OpenDyslexic, 읽기 쉬운 글꼴",
    text_spacing: "텍스트 간격, 자간, 줄 높이, 행간, 간격",
    compact_mode: "컴팩트 모드, 밀도, 간격, 더 많은 내용 표시",
    common_enable_shortcuts:
      "단축키 사용, 키보드 단축키, 핫키, 키 바인딩, 키보드 탐색, 스크린 리더, 접근성",
    common_keyboard_shortcuts:
      "키보드 단축키, 단축키 목록, 핫키 목록, 모든 단축키 보기",
    low_network_mode_label:
      "저속 네트워크 모드, 네트워크, 성능, 느린 연결, 데이터 요금제, 데이터 절약, 일반 텍스트, 대역폭, 오프라인",
    primary_address_label: "기본 주소, 이메일 주소, 대표 주소",
    change_address: "주소 변경, 이름 바꾸기, 새 주소, 이메일 변경",
    common_inactivity_window:
      "비활성 시간, 자동 로그아웃, 세션 시간 초과, 비활성",
    common_reset_all_settings:
      "모든 설정 초기화, 기본값, 기본값으로 복원, 초기화",
    settings_search_quiet_hours:
      "방해 금지 시간, 방해 금지, 무음, 일정, 알림 끄는 시간",
    toast_duration:
      "알림 지속 시간, 팝업 표시 시간, 토스트 지속 시간, 표시 시간",
    notification_content:
      "개인정보, 보낸 사람 숨기기, 제목 숨기기, 알림 미리보기, 잠금 화면, 내용",
    new_emails: "새 이메일, 새 메일 알림, 수신 메일 알림",
    replies: "답장, 답장 알림",
    send_test_notification: "테스트 알림 보내기, 테스트 알림, 알림 시험",
    muted_categories:
      "음소거된 카테고리, 카테고리 음소거, 할인, 뉴스레터, 소셜, 알림, 구매, 토론, 금융, 여행, 쇼핑, 프로모션, 업데이트",
    translate_incoming: "받은 메일 번역, 번역, 자동 번역, 언어, bergamot",
    translate_my_languages: "읽을 수 있는 언어, 아는 언어, 번역 안 함",
    translate_never_languages: "번역하지 않을 언어, 번역 건너뛰기, 언어 제외",
    translation_packs:
      "다운로드한 언어 팩, 언어 팩, 다운로드, 저장 공간, 오프라인, 모델 제거",
    conversation_grouping:
      "대화 묶기, 스레드, 스레드 보기, 메일 묶기, 스레드별 그룹화, 대화형 보기",
    conversation_order: "대화 순서, 오래된 순, 최신 순, 스레드 순서",
    thread_count_position: "스레드 개수 배지 위치, 스레드 개수, 배지 위치",
    reading_pane_position: "읽기 창 위치, 미리보기 창, 오른쪽, 아래쪽, 숨김",
    force_dark_mode_emails:
      "이메일에 다크 모드 강제 적용, 어두운 이메일, 이메일 색상 반전, 이메일 다크 모드",
    sidebar_width: "사이드바 너비, 사이드바 크기, 패널 너비",
    minimize_sidebar: "사이드바 최소화, 사이드바 접기, 사이드바 숨기기",
    show_reply_buttons: "답장 버튼, 전달 버튼, 답장 숨기기, 깔끔하게",
    show_inbox_footer: "바닥글, 저장 공간 막대, 바닥글 숨기기, 하단 막대",
    show_side_panel: "측면 패널 표시, 연락처 패널, 측면 패널, 측면 패널 끄기",
    sidebar_layout:
      "사이드바 레이아웃, 사이드바 순서 변경, 폴더 숨기기, 라벨 숨기기, 별칭 숨기기, 왼쪽 패널",
    default_reply: "기본 답장, 전체 답장, 발신자에게 답장",
    auto_save_recipients_to_contacts:
      "최근 수신자를 연락처에 자동 저장, 연락처 자동 저장, 최근 수신자, 주소록",
    reactions_enabled: "반응, 이모지 반응, emoji, 좋아요",
    emoji_skin_tone: "이모지 피부색, emoji, 피부색, 반응, 손, 색상",
    purge_locked_folder_on_delete:
      "보호된 폴더 내용 완전 삭제, 폴더 비우기, 메일 파기, 보호된 폴더 삭제, 영구 삭제",
    protected_folders:
      "보호된 폴더, 폴더 비밀번호, 폴더 잠금, 폴더 잠금 모드, 잠금 해제",
    folder_lock_mode: "폴더 잠금 모드, 나갈 때 잠금, 세션 동안 잠금 해제",
    cancellation_period:
      "취소 가능 시간, 전송 취소 지연, 취소 시간, 초, 전송 지연, 지연 전송, 예약 전송",
    confirm_delete: "삭제 확인, 삭제 전에 확인, 삭제 전 묻기",
    confirm_permanent_delete: "영구 삭제 확인, 영구 삭제 전에 확인",
    confirm_archive: "보관 확인, 보관 전에 확인, 보관 전 묻기",
    confirm_spam: "스팸 확인, 스팸 신고 전에 확인, 스팸 처리 전 묻기",
    spam_filter_enabled:
      "스팸 필터 사용, 스팸 필터, 정크 메일, 스팸 메일, 스팸 설정, 스팸 민감도, 낮음 보통 높음",
    tracking_protection_enabled:
      "추적 방지 사용, 추적기 차단, 개인정보 보호, 추적 방지",
    block_spy_pixels:
      "스파이 픽셀 차단, 추적 픽셀, 스파이 픽셀, 1x1 픽셀, 열람 추적",
    block_tracking_links: "추적 링크 정리, utm, 링크 추적, 매개변수 제거",
    remote_image_loading:
      "원격 이미지 불러오기, 원격 이미지 차단, 이미지 불러오기, 외부 이미지, 불러오기 전에 묻기",
    block_remote_fonts_label: "원격 글꼴 차단, 외부 글꼴, 웹 글꼴",
    block_remote_css_label: "원격 CSS 차단, 외부 스타일시트, 원격 스타일",
    image_cache_label: "이미지 캐시, 저장된 이미지, 이미지 보관",
    image_prefetch_label:
      "이미지 미리 불러오기, 수신 시 이미지 불러오기, 열람 추적",
    image_cache_clear_label: "저장된 이미지 지우기, 이미지 캐시 삭제",
    strip_exif_on_compose_label:
      "이미지 메타데이터 제거, EXIF, 메타데이터 삭제, 이미지 개인정보, 위치 정보",
    send_error_reports_label:
      "오류 보고서 보내기, 원격 분석, 진단, 충돌 보고서",
    prefer_plain_text_label:
      "일반 텍스트 우선, 일반 텍스트 버전, 텍스트 대체, multipart",
    html_rendering_mode_label: "HTML 렌더링 차단, 일반 텍스트만, HTML 끄기",
    settings_search_app_lock: "앱 잠금, PIN 잠금, 앱 잠그기, PIN 코드",
    settings_search_duress_pin: "강압 PIN, 비상 PIN, 가짜 PIN, 협박",
    plan_feat_vanguard:
      "Aster Vanguard, Vanguard, 고급 보호, 잠금 모드, 락다운",
    info_login_alerts_title: "로그인 알림, 새 로그인 알림, 로그인 경고",
    external_link_warnings:
      "외부 링크 경고, 링크 경고, 의심스러운 링크, 링크 확인",
    unsubscribe_confirm: "구독 취소, 구독 취소 확인, 메일링 리스트",
    settings_search_vacation_reply:
      "부재중 자동 응답, 자동 응답, 부재중, 휴가, 자리 비움 메시지",
    auto_forward_tab_label:
      "자동 전달, 전달, 메일 전달, 이메일 전달, 모든 메일 전달, 메일 리디렉션",
    settings_search_external_accounts:
      "외부 계정, 연결된 계정, Gmail 동기화, 메일 가져오기, 다른 메일함",
    export_title:
      "이메일 내보내기, 메일 다운로드, 이메일 백업, mbox, eml, 연락처 내보내기, 구독 관리, 수신 거부, 뉴스레터, 메일링 리스트",
    folder_retention_add:
      "자동 정리 추가, 폴더 자동 정리, 보존 기간, 자동 삭제, 폴더 정리, 오래된 메일 삭제, 메일 만료",
    inbox_categories:
      "받은편지함 카테고리, 탭, 카테고리 탭, 받은편지함 분류, 기본, 할인, 뉴스레터, 소셜, 알림, 구매, 금융, 여행, 쇼핑, 프로모션",
    learn_from_category_moves:
      "학습, 학습한 발신자, 카테고리 기억, 자동 분류, 발신자 카테고리, 지우기, 학습한 발신자 삭제, 학습한 카테고리 초기화",
    custom_categories_title:
      "사용자 지정 카테고리, 카테고리 추가, 새 카테고리, 맞춤 탭",
    settings_search_ghost_aliases:
      "고스트 별칭, 고스트 모드, 만료되는 별칭, 임시 이메일, 일회용 이메일, 익명 주소, 이메일 숨기기, 익명 이메일",
    ghost_aliases_compose_cta: "고스트 모드로 작성, 고스트 작성, 익명 전송",
    settings_search_directories:
      "디렉터리, 디렉터리 키, 별칭 자동 생성, 와일드카드 별칭, 모두 받기 디렉터리",
    catch_all_label: "모두 받기, 캐치올 주소, catch-all, 와일드카드, 모든 주소",
    settings_search_credits:
      "크레딧, 크레딧 잔액, 충전, 추천 크레딧, 거래 내역, 갱신에 크레딧 사용",
    settings_search_build_info:
      "빌드 정보, 버전, 릴리스, 빌드 번호, 환경, 플랫폼",
    crypto_status: "암호화 상태, 보관함, 지문, 키 사용 기간, WKD, 키 서버, KDF",
    email_statistics:
      "이메일 통계, 전체 이메일 수, 사용 중인 저장 공간, 읽지 않은 메일 수",
    service_worker: "Service Worker, SW, 캐시, PWA, 오프라인",
    vision: "시각, 가시성, 대비, 시력, 저시력",
    reading: "읽기, 가독성, 텍스트, 읽기 편의",
    motion_layout: "동작 및 레이아웃, 애니메이션, 모션, 레이아웃, 밀도",
    low_network_mode_section_title: "성능, 속도, 느림, 빠름, 데이터",
    display_name: "표시 이름, 이름, 전체 이름, 내 이름, 발신자 이름, 프로필",
    badges_show_on_profile: "프로필에 표시, 배지, 프로필, 휘장",
    badges_show_in_signature: "서명에 표시, 배지, 서명, 휘장",
    badges_active_badge: "사용 중인 배지, 배지, 휘장, 업적, 배지 선택",
    common_recovery_email:
      "복구 이메일 주소, 복구 이메일, 보조 이메일, 재설정 이메일, 비밀번호 찾기",
    recovery_email_reminder:
      "복구 이메일 알림, 복구 알림, 알림 숨기기, 다시 보지 않기",
    auth_display_name_optional:
      "표시 이름, 이름, 전체 이름, 내 이름, 발신자 이름, 프로필",
    auth_profile_color: "프로필 색상, 아바타 색상, 이니셜 색상",
    alias_delivery_folder: "전달 위치, 폴더, 대상 폴더, 별칭 메일 분류",
    alias_delivery_label: "라벨, 태그, 별칭 라벨",
    alias_apply_existing:
      "기존 메일에 적용, 기존 메일, 이전 메일 정리, 이전 메시지에 적용",
    alias_note_label: "메모, 비고, 코멘트, 설명",
    alias_watch_label: "경고, 알림, 예상치 못한 발신자, 유출된 주소, 스팸",
    common_websites: "웹사이트, 사이트, 가입한 사이트, 사용한 도메인",
    alias_sent_mail_label: "보낸 메일, 별칭으로 보낸 메일, 발신",
    alias_rules_title: "규칙, 별칭 규칙, 필터, 별칭 필터",
    alias_sender_pin_mode_label:
      "모드, 발신자 고정, 발신자 지정, 허용된 발신자, 발신자 잠금",
    alias_pref_section: "환경설정, 별칭 환경설정, 별칭 기본값, 별칭 옵션",
    alias_pref_default_domain: "기본 도메인, 별칭 도메인, 새 별칭 도메인",
    alias_pref_sender_format:
      "발신자 표시 형식, 발신자 형식, 보낸 사람 이름, 전달된 발신자, 표시 형식",
    alias_pref_readable_reverse:
      "역방향 별칭에 발신자 포함, 역방향 별칭, 답장 별칭, 발신자 주소",
    alias_pref_unsubscribe_action:
      "구독 취소 버튼 동작, 구독 취소, 수신 거부 버튼, 뉴스레터",
    alias_pref_disabled_response:
      "차단된 메일에 대한 응답, 반송, 거부, 차단된 메일, 비활성화된 별칭",
    alias_pref_delete_action:
      "별칭을 삭제할 때, 별칭 삭제, 별칭 제거, 별칭 휴지통",
    sending_blocks_title:
      "별칭 보내기, 별칭으로 보내기, 보내기 끄기, 발신 차단, 수신 전용",
    email_aliases: "이메일 별칭, 별칭, 대체 주소, 마스킹 이메일, 전달 주소",
    alias_directories_title: "디렉터리, 자동 생성, 와일드카드, 모두 받기 별칭",
    allowlist_title:
      "허용 목록, 화이트리스트, 안전한 발신자, 신뢰하는 발신자, 스팸 처리 안 함",
    interface_zoom:
      "인터페이스 크기, 확대/축소, 배율, UI 크기, 화면 배율, 크게, 작게",
    theme: "테마, 다크 모드, 라이트 모드, 야간 모드, 색 구성표, 화면 모드",
    language_format_title:
      "언어 및 형식, 언어, 로캘, 지역, 날짜 형식, 시간 형식",
    language: "언어, 로캘, 번역, 인터페이스 언어, 지역",
    week_starts_on:
      "한 주의 시작 요일, 주 시작일, 월요일, 일요일, 토요일, 캘린더",
    auto_forward_title: "자동 전달, 전달, 이메일 전달, 메일 리디렉션",
    reading_and_conversations:
      "읽기 및 대화, 읽기, 대화, 스레드, 받은편지함 표시",
    calendar_invitations: "캘린더, 초대, 회의, 일정, 자동 추가",
    mark_as_read:
      "읽음으로 표시, 읽음 상태, 읽지 않음, 읽음 처리, 읽음 확인, 지연",
    emails_per_page:
      "페이지당 이메일 수, 페이지 크기, 페이지당, 페이지 나누기, 목록 길이",
    continuous_scrolling:
      "무한 스크롤, 연속 스크롤, 연속 목록, 페이지, 페이지 나누기, 더 불러오기",
    relative_dates: "상대 날짜, 오늘, 어제, 타임스탬프, 날짜, 시간",
    show_alias_indicators: "별칭 표시기 보기, 별칭, 표시기, 배지, 전달 대상",
    sender_pictures: "발신자 사진, 아바타, 사진, 이미지, 이니셜, 프로필",
    sender_logos: "회사 로고, 회사, 로고, 파비콘, 브랜드, 브랜드 아이콘",
    translation: "번역, 번역하기, 언어, 외국어",
    navigation_panel: "탐색 패널, 사이드바, 탐색, 왼쪽 패널, 폴더",
    composing_and_replies: "작성 및 답장, 메일 작성, 쓰기, 답장",
    compose_from_selected_alias:
      "선택한 별칭으로 작성, 별칭, 보낸 사람, 발신자, 새 메시지",
    undo_send: "전송 취소, 메일 회수, 지연 전송, 보내기 취소",
    enable_undo_send: "전송 취소 사용, 메일 회수, 지연 전송, 보내기 취소",
    sent_mail: "보낸 편지함, 보낸 메일 사본, 보낸 메일 저장",
    save_sent_copies: "보낸 편지함, 보낸 메일 사본, 보낸 메일 저장",
    confirmations: "확인, 실행 전에 묻기, 확인 메시지, 정말 하시겠습니까",
    spam_filtering_title: "스팸 필터링, 스팸, 정크 메일, 필터, 스팸 필터",
    spam_sensitivity: "스팸 민감도, 스팸 수준, 엄격, 낮음, 보통, 높음",
    auto_delete_spam_after:
      "스팸 자동 삭제, 스팸 삭제, 스팸함 비우기, 스팸 보존 기간",
    mail_trash: "휴지통, 삭제된 항목, 지운 메일",
    auto_delete_trash_after:
      "휴지통 자동 삭제, 휴지통 비우기, 휴지통 삭제, 휴지통 보존 기간",
    advanced: "고급, 고급 설정, 데스크톱 앱, 시작",
    default_email_app: "기본 이메일 앱, mailto, 기본 메일 앱, 기본 클라이언트",
    launch_at_login:
      "로그인할 때 Aster Mail 열기, 시작 시 실행, 자동 실행, 부팅 시 실행",
    start_minimized:
      "최소화 상태로 시작, 최소화, 백그라운드, 시작 시 숨김, 트레이",
    close_to_tray:
      "창을 닫아도 계속 실행, 트레이, 시스템 트레이, 백그라운드, 닫기",
    hide_dock_on_close:
      "창을 닫으면 Dock에서 숨기기, Dock, 메뉴 막대, 앱 전환기, 앱 숨기기",
    download_location:
      "다운로드, 폴더, 저장 위치, 저장 경로, 다운로드 경로, 첨부파일, download, folder",
    sidebar_mail_items:
      "메일 항목, 사이드바, 메일함, 폴더, 폴더 표시, 폴더 숨기기",
    sidebar_show_all_folders:
      "폴더, 모든 폴더 표시, 더 많은 폴더, 폴더 펼치기, 사이드바",
    sidebar_spam_unread_count: "스팸, 정크, 읽지 않음, 개수, 카운터, 사이드바",
    sidebar_label_unread_count: "라벨, 태그, 읽지 않음, 개수, 카운터, 사이드바",
    quick_preview_text: "미리보기 텍스트, 미리보기, 본문 요약, 메시지 미리보기, 미리보기 줄 수",
    signature: "서명, 맺음말, 바닥글",
    haptic_feedback_title: "햅틱 피드백, 햅틱, 진동, 진동 피드백",
    haptic_feedback_label: "중요한 동작에 진동, 햅틱, 진동",
    customize_toolbar: "도구 모음 사용자화, 툴바, 동작, 버튼, 빠른 동작",
    academic_discount_title:
      "학생 및 기자 할인, 학생, 기자, 교육, 학생 할인, 할인, 학교",
    change_plan: "요금제 변경, 업그레이드, 다운그레이드, 요금제 전환, 구독",
    billing_payment_method:
      "결제 수단, 신용카드, 카드, 결제, 카드 변경, PayPal",
    switch_to_yearly: "연간 결제로 전환, 연간, 연 결제, 결제 주기, 비용 절약",
    switch_to_monthly: "월간 결제로 전환, 월간, 월 결제, 결제 주기",
    cancel_plan: "요금제 취소, 취소, 구독 취소, 다운그레이드, 결제 중지",
    use_credits_for_renewals:
      "갱신에 크레딧 사용, 크레딧, 갱신, 구독 갱신, 크레딧 잔액",
    recent_transactions: "최근 거래, 거래 내역, 기록, 크레딧 내역, 결제",
    credits: "크레딧, 크레딧 잔액, 충전, 잔액",
    billing_renewals_heading: "갱신, 구독 갱신, 자동 갱신, 다음 결제",
    billing_plan_heading: "요금제, 구독, 현재 요금제, 등급",
    fam_org_manage_billing: "결제 관리, 가족 결제, 가족 청구, 가족 요금제",
    family_leave: "가족 요금제 나가기, 가족 탈퇴, 가족 그룹 나가기, 나를 제거",
    fam_org_add_member: "구성원 추가, 초대, 가족 구성원, 좌석",
    family_members: "구성원, 가족 구성원, 사용자, 좌석",
    fam_org_filters_new: "새 필터, 가족 필터, 조직 필터",
    fam_org_sec_require_2fa:
      "2단계 인증 필수, 2FA 필수, 이중 인증 강제, 가족 보안",
    fam_org_sec_grace: "새 구성원 유예 기간, 유예 기간, 새 구성원, 설정 시간",
    fam_org_sec_max_sessions:
      "구성원당 최대 활성 세션, 세션 제한, 최대 세션 수, 구성원당 기기 수",
    fam_org_sec_auto_signout:
      "자동 로그아웃 시간, 자동 로그아웃, 세션 시간 초과, 비활성",
    referral_program: "추천 프로그램, 추천, 친구 초대, 코드 공유",
    add_storage:
      "저장 공간 추가, 저장 공간 구매, 추가 저장 공간, 용량 늘리기, 저장 공간 추가 옵션",
    storage: "저장 공간, 용량, 할당량, 디스크, 사용량",
    available_plans: "사용 가능한 요금제, 요금제, 가격, 업그레이드, 등급",
    compare_plans:
      "모든 요금제 비교, 요금제 비교, 가격, 요금제 기능, 업그레이드",
    common_contact_support: "지원팀 문의, 고객 지원, 도움말, 문의, 결제 문의",
    blocked_senders_title:
      "차단된 발신자, 차단, 차단 목록, 블랙리스트, 수신 거부, 차단된 주소",
    bridge_installations:
      "연결된 설치, Bridge 기기, 설치, 페어링됨, Bridge 취소",
    bridge_support_title:
      "도움이 필요하신가요, Bridge 도움말, 설정 도움말, 문제 해결",
    categories_title: "카테고리, 탭, 받은편지함 탭, 분류",
    default_sender_group: "보내기, 보낸 사람 주소, 발신자",
    compose_defaults_title: "기본 서식, 서식, 작성 스타일",
    plain_text_compose_label:
      "일반 텍스트로 작성, 일반 텍스트, 서식 있는 텍스트, HTML, 형식, 작성",
    compose_default_font_size:
      "기본 글꼴 크기, 글꼴 크기, 글자 크기, 작성, 기본 글꼴",
    compose_default_font_color:
      "기본 텍스트 색상, 글꼴 색상, 글자 색, 작성, 기본 색상",
    compose_spellcheck: "맞춤법, 맞춤법 검사, 빨간 밑줄, 오타, spelling",
    reply_defaults_title: "답장, 답장 설정, 인용",
    reply_include_quoted: "인용문 포함, 인용, 인용된 텍스트, 원본 메시지, 답장",
    reply_prefix_subject: "제목에 Re: 추가, Re, 제목 접두사, 답장 제목",
    default_sender_title:
      "기본 발신자, 보낸 사람 주소, 다른 이름으로 보내기, 별칭, ID",
    display_address_title: "표시 주소, 계정 주소, 사용자 지정 도메인, 별칭",
    build_info: "빌드 정보, 버전, 빌드, 릴리스, 빌드 번호",
    session_account: "세션 및 계정, 세션, 계정 ID, 디버그 세션",
    performance: "성능, 메모리, 속도, 지표",
    actions: "작업, 개발자 작업, 캐시 지우기, 초기화, 디버그",
    alias_tab_domains: "도메인, 사용자 지정 도메인, 내 도메인",
    domain_purchase_purchased_label:
      "구매한 도메인, 구입한 도메인, 등록된 도메인",
    encryption_behavior: "암호화 동작, 암호화, PGP, OpenPGP, 종단 간 암호화",
    auto_discover_keys_title:
      "수신자 키 자동 검색, WKD, DANE, 키 서버, 키 조회, 수신자 키",
    encrypt_by_default_title: "기본으로 암호화, 항상 암호화, PGP, 자동 암호화",
    require_encryption_title:
      "암호화 필수, 암호화 요구, 암호화되지 않은 메일 차단, PGP 강제",
    show_encryption_indicators_title:
      "암호화 표시기 보기, 자물쇠 아이콘, 암호화 배지, 표시기",
    publish_keys_wkd_title:
      "WKD에 키 게시, WKD, 웹 키 디렉터리, 키 게시, 공개 키",
    alias_pgp_title: "별칭, PGP, 서명, 공개 키, 키 공유",
    publish_to_keyservers_title:
      "키 서버에 게시, 키 서버, keys.openpgp.org, 키 게시",
    keyserver_addresses_title: "게시할 주소, 키 서버, 주소 게시, 공개 키 주소",
    key_fingerprint: "확인 코드, 지문, 키 지문, 키 ID",
    external_key_algorithm: "알고리즘, 암호화 알고리즘, RSA, ECC, curve25519",
    external_key_expiry: "만료, 만료일, 유효 기간, 키 유효 기간",
    external_key_title:
      "내 OpenPGP 키, PGP, OpenPGP, GPG, 키 가져오기, 내 키, 외부 키, 개인 키",
    external_key_your_key: "가져온 키, 가져오기한 키, PGP 키, 내 키",
    external_key_publish_label:
      "외부 발신자용으로 게시, 키 게시, 외부 발신자, WKD, 공개 키",
    external_key_stop_publishing: "게시 중지, 키 게시 취소, 키 숨기기",
    encryption_keys: "암호화 키, 키, PGP 키, 키 쌍",
    your_encryption_key: "OpenPGP 키, PGP 키, OpenPGP, 공개 키, 지문",
    current_key_status: "현재 키 상태, 키 상태, 키 사용 기간, 현재 키",
    export_step_scope_title: "내보낼 항목, 내보내기 범위, 데이터 선택",
    export_scope_settings_title:
      "설정 및 규칙, 설정 내보내기, 규칙 내보내기, 설정 백업",
    export_security_section_title: "확인 필요, 인증, 본인 확인, 내보내기 보안",
    export_security_password_row_title:
      "계정 비밀번호 및 2FA, 비밀번호, 2FA, 내보내기 확인",
    support_email_label: "이메일 지원, 지원 이메일, 문의, 도움말, 지원 주소",
    support_help_label:
      "도움말 센터, 자주 묻는 질문, FAQ, 가이드, 문서, 지식 베이스",
    support_status_label: "서비스 상태, 상태, 장애, 서비스 중단, 가동 시간",
    support_security_label:
      "보안 문제 신고, 보안 신고, 취약점, 버그 바운티, 책임 있는 공개",
    folder_retention_title:
      "폴더 자동 정리, 보존 기간, 자동 삭제, 폴더 정리, 오래된 메일 삭제",
    mail_rules_script: "sieve, 필터 스크립트, 필터 가져오기, 필터 내보내기",
    mail_rules_templates_button: "템플릿, 규칙 템플릿, 미리 설정된 규칙, 예시",
    ghost_aliases_title: "고스트 별칭, 고스트 모드, 임시 이메일, 일회용 이메일",
    import_emails_title:
      "이메일 가져오기, 가져오기, 이전, 메일 옮기기, 이메일 이전",
    connected_accounts_title:
      "연결된 계정, 연동 계정, 링크된 계정, 외부 메일함",
    recent_imports:
      "최근 가져오기, 가져오기 기록, 이전 가져오기, 가져오기 상태",
    import_how_it_works: "작동 방식, 가져오기 도움말, 가져오기 방법",
    regroup_conversations_title: "다시 그룹화, 대화, 스레드, 답장 묶기",
    regroup_conversations_label:
      "다시 그룹화, 대화 병합, 스레드 수정, 가져온 메일",
    mail_rules_title: "메일 규칙, 필터, 규칙, 정리, 분류, 자동화",
    notifications: "알림, 경고, 알림 받기",
    desktop: "데스크톱, 데스크톱 알림, 브라우저 알림, 시스템 알림",
    push: "푸시, 푸시 알림, 모바일 알림, 휴대폰 알림",
    events: "이벤트, 알림 이벤트, 알림 받을 항목",
    product_updates: "제품 업데이트, 소식, 공지사항, 릴리스 노트, 제품 소식",
    special_offers: "특별 혜택, 혜택, 할인, 프로모션, 마케팅",
    quiet_hours: "방해 금지 시간, 방해 금지, 무음, 일정, 알림 끄는 시간",
    enable_quiet_hours: "방해 금지 시간 사용, 방해 금지, 무음, 음소거",
    channels: "채널, 알림 채널, 푸시, 데스크톱",
    sound_new_notifications:
      "새 알림에 소리 재생, 소리, 알림음, 오디오, 알림 소리",
    referral_your_discount: "내 할인, 할인, 추천 할인, 절약",
    affiliate_program: "제휴 프로그램, 제휴, 파트너, 수수료, 수익",
    referral_claim_title:
      "초대받으셨나요, 초대 코드, 추천 혜택 받기, 코드 사용",
    send_referral_to_contacts:
      "모든 연락처에 이메일 보내기, 연락처에 이메일, 연락처 초대, 추천 공유",
    referral_how_it_works: "작동 방식, 추천 방식, 추천 도움말",
    referral_rewards: "보상, 보너스, 무료 저장 공간, 적립",
    referral_history: "추천 내역, 초대한 친구, 이전 추천",
    account_recovery_title:
      "계정 복구, 복구, 계정 되찾기, 비밀번호 찾기, 복구 방법",
    recovery_codes_show: "코드 보기, 복구 코드, 백업 코드",
    common_recover_data_title:
      "데이터 복구, 데이터 되찾기, 잠긴 데이터, 이전 메일 잠금 해제",
    app_lock_pin: "PIN 앱 잠금, PIN, 앱 잠금, 앱 잠그기, PIN 코드, 암호",
    basics_section_title: "기본, 기본 설정, 비밀번호, 계정 보안",
    duress_pin: "강압 PIN, 비상 PIN, 가짜 PIN, 협박, 강요",
    security_keys: "보안 키, YubiKey, FIDO, webauthn, 패스키, 하드웨어 키",
    password: "비밀번호, 비밀번호 변경, 비밀번호 재설정, 암호 문구",
    change_password: "비밀번호 변경, 비밀번호, 비밀번호 재설정, 암호 문구",
    browsers_and_devices:
      "브라우저 및 기기, 세션, 기기, 브라우저, 로그인됨, 로그아웃",
    trusted_2fa_title:
      "신뢰할 수 있는 2FA 기기, 신뢰 기기, 기기 기억, 2FA 건너뛰기",
    authenticator_app:
      "2FA 인증기, 2FA, 이중 인증, OTP, TOTP, 인증 앱, 다중 인증",
    two_factor_auth:
      "2단계 인증, 이중 인증, 2FA, OTP, TOTP, 인증 앱, 다중 인증",
    login_alerts_sessions_title:
      "로그인 알림 및 세션, 로그인 알림, 세션, 로그인 경고",
    login_alerts: "로그인 알림, 새 로그인, 로그인 통지",
    session_security: "세션 보안, 세션 시간 초과, 세션",
    recent_sign_ins: "최근 로그인, 로그인 기록, 로그인 내역",
    forward_secrecy: "순방향 비밀성, 전방 보안, 래칫, 키 교체, PFS",
    encryption: "암호화, PGP, OpenPGP, 키, 종단 간 암호화",
    tracking_protection_title: "추적 방지, 추적기, 추적, 스파이 픽셀, 개인정보",
    images_section_title: "이미지, 원격 이미지, 사진, 이미지 불러오기",
    trusted_image_domains_label: "신뢰하는 도메인, 이미지 항상 불러오기, 허용된 도메인, 이미지 예외",
    block_remote_images_label:
      "원격 이미지 차단, 원격 이미지, 이미지 불러오기, 외부 이미지, 이미지 차단",
    html_content_section_title:
      "HTML 콘텐츠, HTML, 서식 있는 콘텐츠, 스타일, 글꼴",
    error_reports_title: "오류 보고서, 충돌 보고서, 원격 분석, 진단",
    vanguard_title: "Aster Vanguard, Vanguard, 잠금 모드, 고급 보호",
    email_signature_title: "이메일 서명, 서명, 맺음말, 바닥글",
    show_badges_in_signature: "이메일에 배지 표시, 배지, 서명 배지, 휘장",
    signature_placement: "서명 위치, 인용문 위, 인용문 아래, 배치",
    show_signature_separator: "서명 구분선, 구분선, 대시, 서명 줄",
    show_aster_branding:
      "Aster Mail 워터마크, 워터마크, 브랜딩, Aster로 보냄, 바닥글",
    sound: "소리, 사운드, 오디오, 알림음, 음량",
    storage_breakdown_title:
      "저장 공간을 사용 중인 항목, 저장 공간 사용량, 용량 사용 항목, 세부 내역",
    storage_capacity_title: "용량, 할당량, 저장 공간 한도, 공간",
    desktop_bridge_upgrade_title:
      "원하는 메일 클라이언트 사용, Bridge, 메일 클라이언트, IMAP, SMTP, 데스크톱 클라이언트",
    desktop_bridge_title:
      "데스크톱 메일 클라이언트, Bridge, 메일 클라이언트, IMAP, SMTP, 메일 프로그램",
    updates: "업데이트, 새 버전, 앱 업그레이드",
    updates_auto_label:
      "자동으로 업데이트 확인, 자동 업데이트, 자동으로 업데이트",
    vacation_reply_title:
      "부재중 자동 응답, 자동 응답, 부재중, 자리 비움 메시지, 휴가",
    build: "빌드, 버전, 빌드 번호, 릴리스",
    auth_privacy_policy:
      "개인정보 처리방침, 개인정보 보호정책, 데이터 정책, 법률 정보",
    auth_terms_of_service: "서비스 약관, 이용약관, 약관, 법률 정보",
    mail_view_keyboard_shortcuts:
      "모든 키보드 단축키 보기, 키보드 단축키, 핫키, 키 바인딩",
    trusted_devices_revoke_all: "모두 취소, 모든 기기 제거, 모든 신뢰 해제",
    screener_title: "발신자 확인, 새 발신자, 알 수 없는 발신자, 첫 메일",
    screener_hold: "메일 보류, 격리, 발신자 승인",
    screener_scope: "별칭, 주소, 어떤 주소",
    screener_undecided: "자동 삭제, 만료, 정리",
    screener_notify: "새 발신자 알림, 경고",
    screener_bypass_title: "확인 건너뛰기, 신뢰, 예외",
    screener_bypass_contacts: "주소록, 아는 사람",
    screener_bypass_sent_to: "보낸 메일, 발신",
    screener_bypass_replies: "답장, 대화, 스레드",
    screener_bypass_allowlist: "화이트리스트, 안전한 발신자",
    screener_decisions_title: "허용, 차단한 발신자, 결정 변경",
  },
  plan_pricing: {
    title: "모든 Aster 서비스를 하나의 요금제로",
    subtitle:
      "모든 요금제에 종단간 암호화 메일과 캘린더가 포함되며, 모든 유료 요금제는 30일 환불을 보장합니다.",
    tabs_label: "요금제 유형",
    tab_personal: "Aster 개인용",
    tab_family: "Aster Family",
    billing_label: "결제 주기",
    monthly: "월간",
    annual: "연간",
    save_note: "연간 결제 시 최대 {{ percent }}% 절약",
    most_popular: "가장 인기 있는 요금제",
    free_no_card: "평생 무료. 카드 필요 없음.",
    per_month_annual: "/월, 연간 {{ amount }} 청구",
    per_month_monthly: "/월, 매월 청구",
    save_per_year: "연간 {{ amount }} 절약",
    save_if_annual: "연간 결제 시 {{ amount }} 절약",
    cta_free: "무료로 시작",
    cta_plan: "{{ plan }} 시작하기",
    card_guarantee: "30일 환불 보장",
    apps_label: "포함된 앱",
    list_first: "{{ plan }}에 포함:",
    list_next: "{{ plan }}의 모든 기능과 추가로:",
    up_to: "최대 {{ number }}",
    unlimited: "무제한",
    storage: "암호화된 저장 공간",
    shared_storage: "공유 저장 공간",
    accounts: "개별 계정",
    alias_one: "이메일 별칭",
    aliases: "이메일 별칭",
    domain_one: "맞춤 도메인",
    domains: "맞춤 도메인",
    external_account_one: "연결된 메일 계정",
    external_accounts: "연결된 메일 계정",
    folders: "폴더, 라벨, 메일 규칙",
    attachments: "첨부 파일",
    calendar_one_booking: "캘린더 및 예약 페이지 1개",
    calendar_bookings: "캘린더 및 예약 페이지 {{ booking }}",
    privacy: "종단간 암호화 및 추적기 차단",
    bridge: "다른 메일 앱에서 Aster 이메일 사용",
    vanguard: "Aster Vanguard 앱 잠금 및 잠금 모드",
    display_address: "도메인 또는 별칭을 기본 주소로 사용",
    family_aliases: "공유 가족 별칭",
    notes_line:
      "가격은 미국 달러 기준입니다. 첫 유료 요금제에는 30일 환불 보장이 적용되며 언제든지 해지할 수 있습니다.",
    compare_all: "모든 기능 비교",
    discounts_line:
      "학생과 기자는 인증 후 12개월 동안 Star, Nova, Supernova를 30% 할인받습니다.",
    discounts_link: "할인 대상인지 확인하기",
    shared_line:
      "요금제를 함께 쓰려면 두 명은 Duo, 최대 6명은 Family를 선택하세요.",
    shared_link: "Duo와 Family 비교",
  },
};
