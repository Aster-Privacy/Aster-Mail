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

export const en: Translations = {
  common: {
    safety_number_compare: "Compare safety numbers",
    safety_number_section_title: "Encryption",
    safety_number: "Safety number",
    safety_number_not_verified: "Not verified",
    safety_number_verified: "Verified",
    safety_number_status_changed: "Changed",
    safety_number_changed: "Safety number changed",
    safety_number_description:
      "To make sure only {{name}} can read your encrypted mail, compare these numbers with the ones on {{name}}’s device, in person or on a call.",
    safety_number_changed_description:
      "{{name}}’s encryption keys changed. Your mail is still encrypted. To make sure no one else holds {{name}}’s keys, compare safety numbers again.",
    safety_number_unavailable:
      "The safety number isn’t available right now. Try again later.",
    safety_number_copy: "Copy number",
    safety_number_mark_verified: "Mark as verified",
    safety_number_clear: "Remove verification",
    safety_number_record_unreadable:
      "The saved verification for this contact can’t be read on this device. Remove it, then compare the safety number again.",
    safety_number_save_failed: "The verification wasn’t saved. Try again.",
    safety_number_check_again: "Check again",
    safety_number_unchecked_description:
      "Aster can’t confirm {{name}}’s encryption key from your earlier check. To keep {{name}} marked as verified, compare safety numbers again.",
    safety_number_unchecked_send_title: "Compare safety numbers first?",
    safety_number_unchecked_send_description:
      "Aster can’t confirm the encryption key for {{name}} from your earlier check. If you send this message without comparing, {{name}} stays unverified and Aster asks again next time.",
    safety_number_send_once: "Send this message",
    safety_number_unbound_remove:
      "Aster can’t match {{name}}’s current encryption key to their account, so you can’t verify it. To stop being asked to compare, remove the verification.",
    safety_number_unbound:
      "You can’t verify this safety number yet because this contact’s encryption keys don’t match their account. Send them a message, then try again.",
    couldnt_load: "Couldn't load.",
    try_again_action: "Try again",
    merge_primary_label: "Primary",
    merge_make_primary: "Make primary",
    merge_primary_description:
      "The primary contact keeps its details and gains every email address. The other contacts move to Trash.",
    delete_folder_account_password: "Account password",
    delete_folder_step_up_hint:
      "This folder is password protected. Enter your account password to delete it.",
    delete_folder_totp_code: "Two-factor authentication code",
    delete_folder_purge_option: "Permanently destroy the mail inside",
    delete_folder_purge_warning:
      "Purged mail is destroyed on every device and cannot be recovered.",
    delete_folder_purge_acknowledge:
      "I understand that this mail cannot be recovered.",
    delete_folder_purged_items:
      "Deleted the folder and permanently destroyed {count} messages.",
    delete_folder_purged_items_one:
      "Deleted the folder and permanently destroyed {count} message.",
    delete_folder_deleted_no_purge:
      "Deleted the folder. The mail inside stays in your account.",
    delete_folder_password_required: "Enter your account password.",
    delete_folder_totp_required: "Enter your two-factor authentication code.",
    mail_key_upgrade_title: "Updating your saved mail",
    mail_key_upgrade_running:
      "Aster Mail is re-encrypting your saved messages with your current keys. Keep this window open until it finishes.",
    mail_key_upgrade_progress: "{count} messages checked",
    mail_key_upgrade_progress_one: "{count} message checked",
    mail_key_upgrade_failed:
      "Aster Mail couldn't finish updating your saved messages. Your mail is unchanged. Check your connection, then try again.",
    mail_key_upgrade_retry: "Try again",
    mail_key_upgrade_done_title: "Some older messages can't be opened",
    mail_key_upgrade_skipped: "{count} messages couldn't be updated yet.",
    mail_key_upgrade_skipped_one: "{count} message couldn't be updated yet.",
    mail_key_upgrade_unreadable:
      "Your current keys can't open {count} older messages. The rest of your mail works as usual, and nothing was deleted. To open these messages, recover your data with a recovery code, a previous password, or a key file.",
    mail_key_upgrade_unreadable_one:
      "Your current keys can't open {count} older message. The rest of your mail works as usual, and nothing was deleted. To open this message, recover your data with a recovery code, a previous password, or a key file.",
    mail_key_upgrade_unreadable_info_title: "Why some messages are locked",
    mail_key_upgrade_unreadable_info:
      "Aster Mail encrypts your mail with keys that belong to your account. After a password change or an account recovery, older messages can still need an earlier key. When you recover your data, that key is added back. If you can open all your messages, you can close this window.",
    delete_folder_verification_failed:
      "Check your password and code, then try again.",
    qr_code: "QR code",
    app_name: "Aster Mail",
    loading: "Loading...",
    loading_stuck: "This is taking longer than usual",
    boot_failed_title: "Aster Mail couldn't load",
    boot_failed_text: "Check your connection, then try again.",
    boot_clear_cache: "Clear cache and reload",
    reload_page: "Reload",
    press_enter: "Enter",
    press_enter_to_view_all: "Press Enter to view all results",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    create: "Create",
    search: "Search",
    close: "Close",
    confirm: "Confirm",
    contact_support: "Contact support",
    back: "Back",
    next: "Next",
    previous: "Previous",
    done: "Done",
    yes: "Yes",
    no: "No",
    ok: "OK",
    stop: "Stop",
    retry: "Retry",
    learn_more: "Learn more",
    refresh: "Refresh",
    copy: "Copy",
    copied: "Copied",
    inactive: "Inactive",
    download: "Download",
    upload: "Upload",
    unsupported_image_type:
      "This file type is not supported. Save the image as PNG, JPEG, WebP, or GIF and try again.",
    csv_too_large:
      "This CSV has more than 10,000 rows. To import all of them, split it into smaller files and import each one.",
    export: "Export",
    import: "Import",
    select_all: "Select all",
    deselect_all: "Deselect all",
    no_results: "No results found",
    show_more: "Show more",
    show_less: "Show less",
    contacts: "Contacts",
    send_feedback_to_aster: "Send feedback to Aster",
    folders: "Folders",
    add_to_folders: "Add to folders",
    more: "More",
    less: "Less",
    mail: "Mail",
    labels: "Labels",
    no_folders_yet: "No folders yet",
    no_labels_yet: "No labels yet",
    label_unable_to_decrypt: "Unable to decrypt",
    aliases: "Aliases",
    no_aliases_yet: "No aliases yet",
    storage_used: "Storage used",
    storage_under_one_percent: "<1%",
    buy_more_storage: "Buy more storage",
    upgrade: "Upgrade",
    upgrade_tooltip: "Get more storage, aliases, and custom domains",
    help: "Help",
    removing: "Removing...",
    of: "of",
    page: "Page",
    aster_mail: "Aster Mail",
    aster_domains: "Aster Domains",
    aster_apps: "Aster apps",
    app_name_mail: "Mail",
    app_name_calendar: "Calendar",
    app_current_tip: "{{app}} (Current)",
    app_description_mail: "End-to-end encrypted email",
    app_you_are_here: "You're here",
    app_description_calendar: "End-to-end encrypted calendar",
    app_description_domains: "Buy and manage your domains",
    aster_account: "My Aster account",
    signs_in_as: "Aster address: {{email}}",
    workspace_title: "{{name}}'s workspace | Aster Mail",
    create_folder: "Create folder",
    create_label: "Create label",
    more_folders: "{{count}} more folders",
    more_labels: "{{count}} more labels",
    more_aliases: "{{count}} more aliases",
    profile: "Profile",
    sending_in_seconds: "Sending in {{seconds}} seconds...",
    sending_in_one_second: "Sending in 1 second...",
    message_will_be_sent_shortly: "Your message will be sent shortly",
    saved: "Saved",
    settings_not_saved: "Not saved",
    saving: "Saving...",
    save_failed:
      "Your changes didn't save. Check your connection and try again. The earlier version is still there.",
    searching: "Searching...",
    update: "Update",
    add: "Add",
    block: "Block",
    resend: "Resend",
    verified: "Verified",
    not_verified: "Not verified",
    reset_all_settings: "Reset all settings",
    restore_defaults_description:
      "Restore all preferences to their default values",
    reset_confirm_message:
      "Reset all settings? This restores all your preferences to their default values.",
    all_settings_reset: "All settings reset to defaults",
    delete_account: "Delete account",
    erase_all_data: "Erase all your content and data permanently",
    display_name_visible: "The name others in your workspace will see",
    inactivity_window: "Inactivity window",
    inactivity_window_description:
      "Free accounts inactive for this many months will be permanently deleted. Warnings are sent to your Aster inbox and recovery email.",
    inactivity_window_info_title: "How the inactivity policy works",
    inactivity_window_info_description:
      "If your account has no activity for the duration you set, it's permanently deleted along with all your data. Activity includes signing in from any client: web, desktop, mobile, or Bridge. You receive warning emails after {{first}}, {{second}}, and {{final}} of inactivity, sent to both your Aster inbox and your recovery email. Paid subscribers are exempt from this policy.",
    inactivity_window_step_up_description:
      "For your security, confirm your password to change your inactivity window.",
    inactivity_window_months: "{{n}} months",
    inactivity_window_saved: "Inactivity window updated",
    recovery_email: "Recovery email address",
    recovery_email_description:
      "This is the email used to recover your account",
    recovery_email_modal_description:
      "This email will be used to recover your account if you lose access.",
    recovery_email_readable_notice:
      "To send verification and password reset messages to this address, Aster Mail keeps a readable copy of it on the server.",
    enter_recovery_email: "Enter recovery email",
    enter_valid_email: "Enter a valid email",
    failed_to_save:
      "Your changes didn't save. Check your connection and try again. The earlier version is still there.",
    verification_sent:
      "Verification email sent to {{email}}. Check your inbox and click the link to verify.",
    verification_email_sent: "Verification email sent",
    failed_verification_email:
      "Couldn't send the verification email. Try again in a moment. Your account is unchanged.",
    remove_recovery_email: "Remove recovery email",
    step_up_description:
      "For your security, confirm your password to continue.",
    step_up_error: "Incorrect password or verification code. Try again.",
    step_up_key_needs_browser:
      "The desktop app can't use security keys or passkeys. To make this change, open Aster in your browser.",
    step_up_security_key_hint:
      "After you enter your password, you'll be asked to verify with your security key.",
    security_key_add_step_up_hint:
      "After you enter your password, verify with a security key that's already on your account. You add the new key in the next step.",
    security_key_add_ready:
      "Connect the security key you want to add, then select Continue.",
    security_key_confirmation_expired:
      "Your confirmation expired. Confirm your password again to continue.",
    security_key_error_canceled:
      "The security key request was canceled. Try again when you're ready.",
    security_key_error_timed_out:
      "The security key request timed out. Try again and touch your key when your browser asks.",
    security_key_error_already_registered:
      "This security key is already on your account. Use a different key.",
    security_key_error_not_supported:
      "Security keys aren't available in this browser or on this page. Try a different browser.",
    security_key_error_needs_pin:
      "This security key can't complete the request. If the key has no PIN, set one up, then try again.",
    security_key_error_not_recognized:
      "Aster couldn't verify a security key that's already on your account. Connect a key you've already added, not a new one, then try again.",
    security_key_error_failed:
      "Something went wrong with the security key. Try again.",
    recovery_email_removed: "Recovery email removed",
    recovery_email_hidden: "Saved on this account",
    recovery_email_delivery_description:
      "To get password reset and account messages at this address, Aster Mail needs to keep a readable copy of it on the server.",
    recovery_email_delivery_allow: "Allow recovery mail",
    recovery_email_delivery_allowed: "Recovery mail is on for this address.",
    recovery_email_delivery_failed:
      "Couldn't turn on recovery mail. Try again.",
    profile_picture_updated: "Profile picture updated",
    profile_picture_removed: "Profile picture removed",
    failed_save_profile_picture:
      "Your new profile picture did not save. Try again. The old picture is still showing.",
    failed_remove_profile_picture:
      "Your profile picture could not be removed. Try again.",
    remove_photo: "Remove photo",
    profile_picture_title: "Change profile picture",
    profile_picture_gallery: "Choose from gallery",
    profile_picture_gallery_hint: "Pick one of the Aster backgrounds",
    profile_picture_upload: "Upload from device",
    profile_picture_upload_hint: "JPEG, PNG, or WebP, up to 5 MB",
    profile_picture_gallery_failed:
      "The gallery didn't load. Check your connection, and then try again.",
    profile_picture_categories: "Gallery categories",
    profile_picture_cat_all: "All",
    profile_picture_cat_space: "Space",
    profile_picture_cat_night_sky: "Night sky",
    profile_picture_cat_water: "Water",
    profile_picture_cat_planets: "Planets",
    profile_picture_cat_landscapes: "Landscapes",
    profile_picture_cat_forest: "Forest",
    profile_picture_cat_cities: "Cities",
    profile_picture_cat_aurora: "Aurora",
    profile_picture_cat_mountains: "Mountains",
    profile_picture_cat_ocean: "Ocean",
    profile_picture_cat_desert: "Desert",
    profile_picture_credit: "Photo: {{credit}}. Cropped and resized.",
    failed_save_profile_color: "Your color choice did not save. Try again.",
    failed_upload_image: "The upload did not finish. Try again.",
    image_load_failed: "This image didn't load. Try refreshing the page.",
    image_processing_failed:
      "Couldn't prepare this image. Try a different file.",
    valid_image_error:
      "This file isn't a supported image. Use a JPEG, PNG, or WebP file.",
    image_size_error:
      "This image is over the 5 MB limit. Use a smaller or compressed image.",
    alias_avatar_updated: "Alias avatar updated",
    alias_avatar_removed: "Alias avatar removed",
    failed_update_alias_avatar: "Your alias avatar did not update. Try again.",
    alias_display_name_updated: "Display name updated",
    failed_update_alias_display_name:
      "Your display name did not update. Try again.",
    display_name_too_long:
      "This display name is over the length limit. Use a shorter name.",
    add_display_name_placeholder: "Add display name",
    edit_display_name: "Edit display name",
    alias_note_updated: "Note updated",
    alias_websites_updated: "Websites updated",
    failed_update_alias_websites: "Couldn't save websites. Try again.",
    alias_website_invalid:
      "That does not look like a valid website address. Try something like example.com.",
    alias_websites_limit_reached: "You can save up to 10 websites per alias.",
    add_alias_website: "Add website",
    add_alias_website_placeholder: "Add a website you signed up on",
    alias_add_details: "Add details",
    alias_websites_count: "{{count}} websites",
    remove_alias_website: "Remove website",
    failed_update_alias_note: "Your note did not save. Try again.",
    alias_note_too_long:
      "This note is over the length limit. Use a shorter note.",
    add_alias_note_placeholder: "Add note",
    edit_alias_note: "Edit note",
    toggle_alias: "Enable or disable this alias",
    change_alias_avatar: "Change profile picture",
    remove_alias_avatar: "Remove profile picture",
    alias_avatars_locked:
      "Custom avatars are available on paid plans. Upgrade to turn them on.",
    recovery_conflict:
      "That address already protects the maximum of 20 Aster accounts. Use a different address.",
    copied_to_clipboard: "Copied to clipboard",
    address_copied_to_clipboard: "Address copied to clipboard",
    offline: "Offline",
    offline_features_limited:
      "You are offline right now. Some features will not work until you reconnect.",
    back_online: "Back online",
    dont_ask_again: "Don't ask again",
    not_now: "Not now",
    enable: "Enable",
    test: "Test",
    preview: "Preview",
    general: "General",
    name: "Name",
    description: "Description",
    color: "Color",
    rename: "Rename",
    remove: "Remove",
    apply: "Apply",
    manage: "Manage",
    undo: "Undo",
    undo_all: "Undo all {count}",
    send_now: "Send now",
    create_subfolder: "Create subfolder",
    mute_notifications: "Mute notifications",
    unmute_notifications: "Unmute notifications",
    notifications_muted: "Notifications muted",
    remove_lock: "Remove lock",
    lock: "Lock",
    folder_password_settings: "Password settings",
    lock_all_folders: "Lock all protected folders",
    lock_all_folders_description:
      "Locks every protected folder that is open now",
    folder_locked_notice: "Folder locked",
    folders_locked_notice: "Protected folders locked",
    change_color: "Change color",
    change_icon: "Change icon",
    more_information: "More information",
    delete_folder: "Delete folder",
    edit_reschedule: "Edit & reschedule",
    reschedule: "Reschedule",
    send_time_updated: "Send time updated",
    cancel_scheduled: "Cancel scheduled",
    unlock_folder: "Unlock folder",
    lock_folder: "Lock folder",
    extra_protection_layer: "Folder password",
    lock_folder_description:
      "You'll need this password to open the folder. Its mail keeps the same encryption as the rest of your mail.",
    unlock_folder_description:
      "This removes the folder password. The mail inside keeps the same encryption.",
    lock_extra_security:
      "You can remove the password at any time.",
    rename_folder: "Rename folder",
    rename_folder_description: "Enter a new name for this folder",
    folder_name: "Folder name",
    move_folder: "Move folder",
    move_folder_description: "Choose a new parent for this folder",
    select_parent_folder: "Select parent folder",
    top_level_no_parent: "Top level (no parent)",
    parent_folder: "Parent folder",
    create_sublabel: "Create sublabel",
    move_label: "Move label",
    move_label_description: "Choose a new parent for this label",
    select_parent_label: "Select parent label",
    parent_label: "Parent label",
    no_parent_label: "Top level (no parent)",
    failed_to_move_label: "This label was not moved. Try again.",
    label_delete_keeps_sublabels:
      "Sublabels are not deleted. They move up one level.",
    move_up: "Move up",
    hide_from_sidebar: "Hide from sidebar",
    show_in_sidebar: "Show in sidebar",
    hidden_from_sidebar: "Hidden from sidebar",
    alias_hidden_from_sidebar_toast: "Alias hidden from the sidebar",
    alias_shown_in_sidebar_toast: "Alias shown in the sidebar",
    aliases_all_hidden_from_sidebar:
      "All your aliases are hidden from the sidebar.",
    labels_sorted_a_to_z: "Labels sorted A to Z",
    move_down: "Move down",
    sort_a_to_z: "Sort A to Z",
    folders_sorted_a_to_z: "Folders sorted A to Z",
    move_to: "Move to",
    change_folder_color: "Change folder color",
    select_a_color: "Select a color",
    delete_folder_warning:
      "This deletes the folder. You can't undo this. The emails inside stay in your account but are no longer filed under this folder.",
    delete_folder_subfolders: " Subfolders will be moved to the top level.",
    delete_folder_confirm: "Are you sure you want to delete the folder",
    collapse_all: "Collapse all",
    expand_all: "Expand all",
    unsubscribed_successfully: "Unsubscribed successfully",
    unsubscribe_error_manual:
      "Couldn't unsubscribe for you. To unsubscribe on the sender's site, select Open link.",
    one_click_unsubscribe_available: "One-click unsubscribe available",
    email_unsubscribe_available: "Email unsubscribe available",
    unsubscribe_link_available: "Unsubscribe link available",
    folder_name_too_long:
      "Folder names are limited to {{max}} characters. Use a shorter name.",
    folder_already_exists:
      "You already have a folder with this name. Choose another name.",
    label_name_too_long:
      "Label names are limited to {{max}} characters. Use a shorter name.",
    label_already_exists:
      "You already have a label with this name. Choose another name.",
    saved_at_time: "Saved at {{ time }}",
    saved_on_date: "Saved {{ date }}",
    now: "Now",
    new_message: "New message",
    expand: "Expand",
    collapse: "Collapse",
    minimize: "Minimize",
    fullscreen: "Fullscreen",
    exit_fullscreen: "Exit fullscreen",
    delete_draft: "Delete draft",
    remove_formatting: "Remove formatting",
    remove_formatting_warning:
      "Switching to plain text removes all formatting from this draft, and you can't restore it. Your other drafts aren't affected.",
    seconds: "seconds",
    password_protected: "Password protected",
    open_menu: "Open menu",
    collapse_sidebar: "Collapse sidebar",
    expand_sidebar: "Expand sidebar",
    close_menu: "Close menu",
    keyboard_shortcuts: "Keyboard shortcuts",
    skip_to_content: "Skip to main content",
    main_navigation: "Main navigation",
    enable_shortcuts: "Enable shortcuts",
    shortcuts_disabled_message:
      "Keyboard shortcuts are turned off. To use them, turn them on in Settings > Accessibility.",
    navigation: "Navigation",
    actions: "Actions",
    global: "Global",
    search_emojis: "Search emojis...",
    skin_tone: "Skin tone",
    skin_tone_default: "Default",
    skin_tone_light: "Light",
    skin_tone_medium_light: "Medium-light",
    skin_tone_medium: "Medium",
    skin_tone_medium_dark: "Medium-dark",
    skin_tone_dark: "Dark",
    wrap: "Wrap",
    unwrap: "Unwrap",
    source_copied_to_clipboard: "Source copied to clipboard",
    phone: "Phone",
    company: "Company",
    street: "Street",
    city: "City",
    state: "State",
    country: "Country",
    birthday: "Birthday",
    birthday_month: "Month",
    birthday_day: "Day",
    birthday_year_optional: "Year (optional)",
    notes: "Notes",
    hide_notes: "Hide notes",
    sender_note_load_failed: "Your note did not load.",
    sender_note_save_failed: "Your note was not saved.",
    favorite: "Favorite",
    favorited: "Favorited",
    added_to_favorites: "Added to favorites",
    removed_from_favorites: "Removed from favorites",
    favorites: "Favorites",
    has_email: "Has email",
    has_phone: "Has phone",
    has_company: "Has company",
    recently_added: "Recently added",
    sort: "Sort",
    delete_contact: "Delete contact",
    delete_selected_contacts: "Delete selected contacts",
    search_contacts: "Search contacts...",
    later_today: "Later today",
    tomorrow: "Tomorrow",
    this_weekend: "This weekend",
    next_week: "Next week",
    next_month: "Next month",
    tomorrow_morning: "Tomorrow morning",
    in_one_hour: "In one hour",
    tonight: "Tonight",
    tomorrow_afternoon: "Tomorrow afternoon",
    monday_morning: "Monday morning",
    search_senders: "Search senders...",
    no_senders_found: "No senders found",
    no_emails_to_process: "No emails to process",
    archive_emails_from_sender: "Archive emails from sender",
    delete_emails_from_sender: "Delete emails from sender",
    move_emails_from_sender: "Move emails from sender",
    compose_new_email: "Compose new email",
    refresh_inbox: "Refresh inbox",
    inbox_refreshed: "Inbox refreshed",
    upgrade_plan: "Upgrade plan",
    alias_limit_reached: "Alias limit reached",
    delete_alias: "Delete alias",
    delete_domain: "Delete domain",
    delete_address: "Delete address",
    copy_address: "Copy address",
    copy_value: "Copy value",
    enter_password_prompt: "Enter password",
    two_fa_code_placeholder: "6-digit 2FA code",
    export_private_key: "Export private key",
    regenerate_recovery_codes: "Regenerate recovery codes",
    search_index: "Search index",
    deleting: "Deleting...",
    search_forwarding_rules: "Search forwarding rules...",
    search_allowlist: "Search allowlist...",
    search_blocked_senders: "Search blocked senders...",
    enter_email_to_block: "Enter email address to block...",
    am: "AM",
    pm: "PM",
    twitter: "Twitter",
    verifying: "Verifying...",
    continue: "Continue",
    processing: "Processing...",
    action_cannot_be_undone: "This cannot be undone.",
    discard: "Discard",
    discard_new_contact_message:
      "The contact you started isn’t saved yet. If you open another contact now, you lose it.",
    discard_changes_title: "Discard changes?",
    discard_changes_message:
      "Your changes have not been saved. If you close now, you lose them.",
    select_placeholder: "Select...",
    processing_count: "Processing {{completed}} of {{total}}...",
    scanning_mailbox: "Scanning mailbox...",
    marking_as_read_count: "Marking {{completed}} of {{total}} as read...",
    add_to_contacts: "Add to contacts",
    work: "Work",
    personal: "Personal",
    family: "Family",
    other: "Other",
    basic: "Basic",
    details: "Details",
    address: "Address",
    social: "Social",
    photo: "Photo",
    files: "Files",
    fields: "Fields",
    first_name: "First name",
    last_name: "Last name",
    email: "Email",
    job_title: "Job title",
    postal_code: "Postal code",
    state_province: "State / Province",
    website: "Website",
    first_name_placeholder: "First name",
    last_name_placeholder: "Last name",
    middle_name: "Middle name",
    title: "Title",
    name_suffix: "Name suffix",
    phonetic_first_name: "Phonetic first name",
    phonetic_middle_name: "Phonetic middle name",
    phonetic_last_name: "Phonetic last name",
    nickname: "Nickname",
    role: "Role",
    department: "Department",
    comment: "Comment",
    pronouns: "Pronouns",
    dates: "Dates",
    related_people: "Related people",
    related_person: "Related person",
    event: "Event",
    instant_messenger: "Instant messenger",
    social_networks: "Social networks",
    websites: "Websites",
    instant_messengers: "Instant messengers",
    add_more: "Add another",
    hide: "Hide",
    username: "Username",
    identity: "Identity",
    communication: "Communication",
    web_security: "Web & security",
    type_home: "Home",
    type_work: "Work",
    type_other: "Other",
    type_personal: "Personal",
    type_custom: "Custom",
    custom_label: "Label",
    share_as_text: "Share as text",
    share_as_vcard: "Share as vCard",
    importing_progress: "Importing {{current}} of {{total}}",
    entry_type: "Type",
    add_address: "Add address",
    type_mobile: "Mobile",
    type_fax: "Fax",
    type_pager: "Pager",
    type_anniversary: "Anniversary",
    type_graduation: "Graduation",
    type_wedding: "Wedding",
    type_assistant: "Assistant",
    type_manager: "Manager",
    type_spouse: "Spouse",
    type_partner: "Partner",
    type_child: "Child",
    type_parent: "Parent",
    type_sibling: "Sibling",
    type_friend: "Friend",
    type_relative: "Relative",
    type_mother: "Mother",
    type_father: "Father",
    type_brother: "Brother",
    type_sister: "Sister",
    relations: "Relations",
    add_relation: "Add relation",
    remove_relation: "Remove relation",
    relation_type: "Relation type",
    social_link_placeholder: "Link or username",
    type_twitter: "X (Twitter)",
    type_linkedin: "LinkedIn",
    type_github: "GitHub",
    type_instagram: "Instagram",
    type_facebook: "Facebook",
    type_mastodon: "Mastodon",
    type_bluesky: "Bluesky",
    type_private: "Private",
    type_blog: "Blog",
    type_signal: "Signal",
    type_matrix: "Matrix",
    type_telegram: "Telegram",
    type_whatsapp: "WhatsApp",
    type_xmpp: "XMPP",
    email_placeholder: "email@example.com",
    phone_placeholder: "+1 555 123 4567",
    company_placeholder: "Company name",
    job_title_placeholder: "Software Engineer",
    notes_placeholder: "Add notes about this contact...",
    address_placeholder: "123 Main Street",
    city_placeholder: "San Francisco",
    state_placeholder: "California",
    postal_code_placeholder: "94102",
    country_placeholder: "United States",
    website_placeholder: "https://example.com",
    delete_contact_confirmation: "Delete {{name}}? This can't be undone.",
    delete_contacts_confirmation:
      "Delete {{count}} contact(s)? This can't be undone.",
    add_new_field_type: "Add new field type",
    field_name_placeholder: "Field name...",
    skip: "Skip",
    password_strength_weak: "Weak",
    password_strength_fair: "Fair",
    password_strength_strong: "Strong",
    password_strength_very_secure: "Very secure",
    password_strength_very_secure_tip:
      "Your password is long and unique enough to resist guessing.",
    selected: "selected",
    are_you_sure: "Are you sure?",
    go_back: "Go back",
    continue_anyway: "Continue anyway",
    set_as_default: "Set as default",
    billing_alert_body:
      "Your payment didn't go through. Your access will be limited soon.",
    billing_alert_body_days:
      "Your payment didn't go through. Your access will be limited in {{days}} days.",
    billing_alert_action: "Pay",
    billing_confirm_body:
      "Your bank needs you to approve your next payment. Approve it to keep your plan active.",
    billing_confirm_action: "Approve payment",
    dismiss: "Dismiss",
    web_sandbox_off_title: "Web content runs without the system sandbox",
    web_sandbox_off_body:
      "On this computer, Aster Mail can't start the bubblewrap sandbox, so web content runs without it. To turn it back on, install the bubblewrap package and allow unprivileged user namespaces, then restart Aster Mail.",
    load_content: "Load",
    open_link: "Open link",
    zoom_in: "Zoom in",
    zoom_out: "Zoom out",
    zoom_to_fit: "Zoom to fit",
    no_icon: "No icon",
    icon_group_essentials: "Essentials",
    icon_group_mail: "Mail",
    icon_group_money: "Money",
    icon_group_work: "Work",
    icon_group_school: "School",
    color_red: "Red",
    color_orange: "Orange",
    color_amber: "Amber",
    color_yellow: "Yellow",
    color_lime: "Lime",
    color_green: "Green",
    color_emerald: "Emerald",
    color_teal: "Teal",
    color_cyan: "Cyan",
    color_sky: "Sky",
    color_blue: "Blue",
    color_indigo: "Indigo",
    color_violet: "Violet",
    color_purple: "Purple",
    color_fuchsia: "Fuchsia",
    color_pink: "Pink",
    color_rose: "Rose",
    color_custom: "Custom color",
    color_brightness: "Brightness",
    color_hex: "Hex color",
    color_hex_invalid: "Enter a hex color like #3b82f6",
    tag_icon_tag: "Tag",
    tag_icon_folder: "Folder",
    tag_icon_star: "Star",
    tag_icon_bookmark: "Bookmark",
    tag_icon_flag: "Flag",
    tag_icon_check: "Check",
    tag_icon_bell: "Bell",
    tag_icon_heart: "Heart",
    tag_icon_sparkles: "Sparkles",
    tag_icon_fire: "Fire",
    tag_icon_bolt: "Bolt",
    tag_icon_clock: "Clock",
    tag_icon_info: "Info",
    tag_icon_warning: "Warning",
    tag_icon_envelope: "Envelope",
    tag_icon_at: "At sign",
    tag_icon_chat: "Chat",
    tag_icon_send: "Send",
    tag_icon_draft: "Draft",
    tag_icon_document: "Document",
    tag_icon_archive: "Archive",
    tag_icon_trash: "Trash",
    tag_icon_shield: "Shield",
    tag_icon_lock: "Lock",
    tag_icon_eye_slash: "Hidden",
    tag_icon_currency: "Currency",
    tag_icon_money: "Money",
    tag_icon_bank: "Bank",
    tag_icon_card: "Card",
    tag_icon_wallet: "Wallet",
    tag_icon_receipt: "Receipt",
    tag_icon_chart: "Chart",
    tag_icon_cart: "Cart",
    tag_icon_gift: "Gift",
    tag_icon_ticket: "Ticket",
    tag_icon_crypto: "Crypto",
    tag_icon_briefcase: "Briefcase",
    tag_icon_building: "Building",
    tag_icon_user: "Person",
    tag_icon_users: "People",
    tag_icon_calendar: "Calendar",
    tag_icon_clipboard: "Clipboard",
    tag_icon_presentation: "Presentation",
    tag_icon_trophy: "Trophy",
    tag_icon_code: "Code",
    tag_icon_key: "Key",
    tag_icon_link: "Link",
    tag_icon_graduation: "Graduation cap",
    tag_icon_book: "Book",
    tag_icon_pencil: "Pencil",
    tag_icon_calculator: "Calculator",
    tag_icon_beaker: "Beaker",
    tag_icon_language: "Language",
    pronouns_placeholder: "they/them",
    tag_icon_package: "Package",
    tag_icon_home: "Home",
    tag_icon_truck: "Truck",
    tag_icon_map_pin: "Map pin",
    tag_icon_camera: "Camera",
    tag_icon_music: "Music",
    tag_icon_cloud: "Cloud",
    tag_icon_sun: "Sun",
    tag_icon_moon: "Moon",
    tag_icon_globe: "Globe",
    tag_icon_phone: "Phone",
    tag_icon_news: "News",
    tag_icon_bulb: "Lightbulb",
    tag_icon_tools: "Tools",
    tag_icon_ban: "Blocked",
    icon_group_everyday: "Everyday",
    random: "Random",
    custom: "Custom",
    standard: "Standard",
    host: "Host",
    value: "Value",
    priority: "Priority",
    instructions: "Instructions",
    tip: "Tip",
    step_x_of_y: "Step {{current}} of {{total}}",
    not_detected: "Not detected",
    navigate: "Navigate",
    commands_count: "{{count}} commands",
    commands_count_one: "{{count}} command",
    no_commands_found: "No commands found",
    type_command_or_search: "Type a command or search...",
    failed_to_load_emails:
      "Your inbox didn't load. Pull to refresh or try again. Your mail on the server is safe.",
    no_emails_match_criteria: "No emails match these criteria",
    failed_to_update_emails:
      "These changes did not save. Try again. The emails themselves are unchanged.",
    failed_to_archive_emails:
      "The archive did not finish. Try again. The emails are still in your inbox.",
    failed_to_unarchive_emails:
      "Moving to the inbox did not finish. Try again. The emails are still archived.",
    keyboard_shortcut_label: "Keyboard shortcut: {shortcut}",
    something_went_wrong_try_again:
      "Something went wrong. Try again in a moment.",
    something_went_wrong: "Something went wrong.",
    unexpected_error_refresh:
      "Something went wrong. Refresh the page to continue.",
    unsupported_browser: "Unsupported browser.",
    unsupported_browser_detail: "Try a different browser.",
    try_again: "Try again",
    view_status: "View status",
    error_details: "Error details",
    unable_to_display_email: "Can't show this email right now.",
    email_render_error:
      "Couldn't display this email on this device. Try opening it again, or view the raw source. Your inbox is unaffected.",
    unable_to_load_composer: "The composer did not load.",
    composer_load_error:
      "The composer didn't load. Close this window and open it again. Your draft is saved.",
    enter_field_value: "Enter {{field}}...",
    no_matching_labels: "No matching labels",
    and: "and",
    emails_marked_as_read: "{{count}} email(s) marked as read",
    emails_archived: "{{count}} email(s) archived",
    emails_moved_to_trash: "{{count}} email(s) moved to trash",
    emails_starred: "{{count}} email(s) starred",
    emails_unstarred: "{{count}} email(s) unstarred",
    emails_permanently_deleted: "{{count}} email(s) permanently deleted",
    drafts_deleted: "{{count}} draft(s) permanently deleted",
    spam_emails_moved_to_trash: "{{count}} spam email(s) moved to trash",
    trash_already_empty: "Trash is already empty",
    remaining: "remaining",
    creating: "Creating...",
    adding: "Adding...",
    checking: "Checking...",
    host_name: "Host name",
    dns_required: "Required",
    dns_recommended: "Recommended",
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
      "This replaces any existing MX records. Remove your old mail provider's MX records or new mail will not reach Aster.",
    dns_caveat_spf_single_record_other_senders:
      "Your domain can have only one TXT record that starts with v=spf1. If you already have one, add {{include}} to it instead of adding a second record.",
    dns_caveat_dmarc_add_after_spf_dkim:
      "Add this last, after SPF and DKIM both verify. Publishing it early can send your own mail to spam.",
    dns_caveat_dkim_long_value:
      "This value is longer than 255 characters. Some DNS hosts, such as Shopify, don't accept values this long. If yours rejects it, use a shorter key.",
    dkim_short_key_button: "Use a shorter key",
    dkim_short_key_confirm:
      "Aster replaces this domain's DKIM key with a 1024-bit key that fits in 255 characters. The record name and value both change, so add the new record at your DNS host and delete the old one.",
    dkim_short_key_confirm_button: "Replace key",
    dkim_short_key_working: "Replacing key",
    dkim_short_key_done:
      "New DKIM key created. Add the new record at your DNS host.",
    dkim_short_key_done_auto: "New DKIM key created and published to your DNS.",
    dkim_short_key_wait: "Wait a few seconds, then try again.",
    dns_host_leave_blank: "Leave blank",
    dns_host_provider_hint:
      "{{provider}} uses this format for the host field. Copy it exactly as shown.",
    dns_host_zone_hint:
      "This host name is relative to {{zone}}, the domain where you manage DNS records.",
    dns_full_record_name: "Full record name",
    dns_propagation_note: "DNS changes may take up to 48 hours to propagate",
    post: "Post",
    link_copied: "Link copied to clipboard",
    invite_sent: "Invite sent",
    sent_copy_missing: "Email sent, but a copy couldn't be saved to your Sent folder.",
    email_sent: "Email sent.",
    undo_send_already_sent: "Undo failed. Already sent.",
    undo_send_failed: "Undo failed. Try again.",
    draft_saved_as_copy:
      "This draft changed somewhere else, so your text was saved as a new draft.",
    draft_held_for_account:
      "This draft belongs to another account. Switch back to that account to save it.",
    undo_send_other_account:
      "To undo this message, switch back to the account that sent it.",
    scheduled_edit_other_account:
      "To edit this scheduled message, switch back to the account that scheduled it.",
    undo_send_held_for_account:
      "The message wasn't sent. It reopens when you switch back to the account that wrote it.",
    send_now_other_account:
      "To send this message now, switch back to the account that wrote it.",
    draft_account_unknown:
      "Aster can't tell which account this draft belongs to, so it wasn't saved. Copy your message before you close it.",
    send_reopened_on_switch:
      "Your message wasn't sent because you switched accounts. It's open again so you can review and send it.",
    send_lost_on_switch:
      "A message you were sending was canceled when you switched accounts, and Aster couldn't reopen it.",
    undo_send_opens_in_mailbox:
      "Your message wasn't sent. Aster opens it again as soon as it can.",
    send_kept_as_draft:
      "Your message wasn't sent because your account is still switching. It stays open as a draft, so you can send it in a moment.",
    held_send_attachments_missing:
      "Your message is open again, but its attachments couldn't be kept. Add them again before you send it.",
    undo_send_account_unknown:
      "Your message wasn't sent. Aster can't tell which account it belongs to, so it couldn't be reopened.",
    undo_send_failed_offline: "Undo failed. Check your connection.",
    undo_send_too_late: "This message was already sent and can’t be recalled.",
    email_sent_successfully: "Email sent successfully",
    scheduled_email_cancelled: "Scheduled email canceled",
    scheduled_cancel_draft_failed:
      "Couldn't save a draft, so this email is still scheduled. Try again.",
    scheduled_discard_warning:
      "A draft of this email can't be saved. If you cancel it without saving, you can't get its text back.",
    scheduled_cancel_without_saving: "Cancel without saving",
    scheduled_cancel_failed: "This scheduled email wasn't canceled. Try again.",
    scheduled_cancel_partial:
      "Some scheduled emails weren't canceled. Try again.",
    email_snoozed: "Email snoozed",
    email_unsnoozed: "Email unsnoozed",
    failed_to_snooze:
      "This email did not snooze. Try again. It is still in your inbox.",
    failed_to_unsnooze: "This email did not return to your inbox. Try again.",
    conversation_moved_to_trash: "Conversation moved to trash",
    conversation_archived: "Conversation archived",
    conversation_marked_as_spam: "Conversation marked as spam",
    failed_to_mark_as_spam: "This email did not move to spam. Try again.",
    failed_to_snooze_conversations:
      "These conversations did not snooze. Try again.",
    marked_as_read_toast: "Marked as read",
    marked_as_unread_toast: "Marked as unread",
    email_permanently_deleted: "Email permanently deleted",
    pinned_toast: "Pinned",
    unpinned_toast: "Unpinned",
    starred_toast: "Starred",
    unstarred_toast: "Unstarred",
    restored_from_trash: "Restored from trash",
    marked_as_not_spam: "Marked as not spam",
    moved_to_inbox_toast: "Moved to inbox",
    copied_successfully: "Copied successfully",
    unlock: "Unlock",
    regenerate: "Regenerate",
    recipient: "Recipient",
    sending_soon: "Sending soon...",
    in_x_minutes: "In {{count}} minute(s)",
    never: "Never",
    just_now: "Just now",
    today: "Today",
    yesterday: "Yesterday",
    today_at_time: "Today at {{time}}",
    yesterday_at_time: "Yesterday at {{time}}",
    tomorrow_at_time: "Tomorrow at {{time}}",
    date_at_time: "{{date}} at {{time}}",
    in_parentheses: "({{text}})",
    snooze_expired: "The snooze on this email has ended.",
    minutes_remaining: "{{count}} minute(s) remaining",
    hours_remaining: "{{count}} hour(s) remaining",
    days_remaining: "{{count}} day(s) remaining",
    weeks_remaining: "{{count}} week(s) remaining",
    minutes_ago_short: "{{count}}m ago",
    hours_ago_short: "{{count}}h ago",
    days_ago_short: "{{count}}d ago",
    weeks_ago_short: "{{count}}w ago",
    months_ago_short: "{{count}}mo ago",
    years_ago_short: "{{count}}y ago",
    x_days_ago: "{{count}} days ago",
    minutes_ago_long: "{{count}} minute(s) ago",
    hours_ago_long: "{{count}} hour(s) ago",
    days_ago_long: "{{count}} day(s) ago",
    weeks_ago_long: "{{count}} week(s) ago",
    months_ago_long: "{{count}} month(s) ago",
    active: "Active",
    paused: "Paused",
    unnamed_contact: "Unnamed contact",
    unnamed: "Unnamed",
    same_email: "Same email",
    same_phone: "Same phone",
    unknown: "Unknown",
    text_type: "Text",
    date_type: "Date",
    number_type: "Number",
    phone_type: "Phone",
    email_type: "Email",
    failed_to_fetch_contacts:
      "Your contacts did not load. Try again. Your saved contacts are safe.",
    failed_to_delete_contact: "This contact was not removed. Try again.",
    contact_deleted: "Contact deleted",
    contact_saved: "Contact saved",
    contact_created: "Contact created",
    failed_to_create_contact: "This contact was not saved. Try again.",
    failed_to_save_contact:
      "Your changes to this contact did not save. Try again. The earlier version is still there.",
    failed_to_delete_contacts: "These contacts were not removed. Try again.",
    failed_to_update_favorites: "Your favorites did not update. Try again.",
    failed_to_read_file: "Couldn't read this file. Try a different one.",
    import_failed:
      "The import did not finish. Try again. Your existing data is unchanged.",
    scan_failed: "The scan did not finish. Try again.",
    failed_to_load_custom_fields:
      "These custom fields did not load. Try again.",
    failed_to_create_field: "This custom field was not saved. Try again.",
    delete_custom_field_title: "Delete custom field?",
    delete_custom_field_message:
      "Deleting this field also removes its values from every contact. You cannot undo this.",
    failed_to_delete_field: "This custom field was not removed. Try again.",
    failed_to_save_value:
      "Your change did not save. Try again. The previous value is still there.",
    never_synced: "Never synced",
    last_sync_successful: "Last sync successful",
    last_sync_failed:
      "The last sync didn't finish. Aster retries automatically.",
    failed_to_forward:
      "The forward did not send. Try again. Your draft is saved.",
    failed_to_schedule:
      "The schedule did not save. Try again. Your draft is safe.",
    sync_failed:
      "The sync didn't finish. Aster retries automatically. Your mail on each side is safe.",
    clearing: "Clearing...",
    clear: "Clear",
    clear_all: "Clear all",
    loading_more: "Loading more...",
    verify: "Verify",
    add_domain: "Add domain",
    removed_from_folder: "Removed from {{folder}}",
    moved_to_folder: "Moved to {{folder}}",
    removed_label: "Removed label {{label}}",
    added_label: "Added label {{label}}",
    spam_emails_permanently_deleted:
      "{{count}} spam email(s) permanently deleted",
    trash_emptied: "Trash emptied",
    trash_empty_failed:
      "Couldn't empty Trash. Try again in a moment. Nothing was removed.",
    spam_empty_failed:
      "Couldn't empty Spam. Try again in a moment. Nothing was removed.",
    conversations_marked_as_spam_bulk:
      "{{count}} conversation(s) marked as spam",
    conversations_restored_bulk: "{{count}} conversation(s) restored",
    failed_to_restore_conversations:
      "These conversations were not restored. Try again.",
    conversations_snoozed_bulk: "{{count}} conversation(s) snoozed",
    conversations_marked_as_read_bulk:
      "{{count}} conversation(s) marked as read",
    conversations_marked_as_unread_bulk:
      "{{count}} conversation(s) marked as unread",
    conversations_starred_bulk: "{{count}} conversation(s) starred",
    conversations_unstarred_bulk: "{{count}} conversation(s) unstarred",
    conversations_moved_to_inbox_bulk:
      "{{count}} conversation(s) moved to inbox",
    conversations_marked_as_not_spam_bulk:
      "{{count}} conversation(s) marked as not spam",
    bulk_action_partially_applied:
      "{{count}} of {{total}} conversations updated. The rest were not changed.",
    bulk_action_truncated:
      "This run covered the first {{count}} messages. Run it again to cover the rest.",
    bulk_action_continues_in_background:
      "The remaining messages are still updating in the background.",
    select_none: "None",
    select_read: "Read",
    select_unread: "Unread",
    select_starred: "Starred",
    select_unstarred: "Unstarred",
    select_label: "Select",
    simple_toolbar: "Simple",
    advanced_toolbar: "Advanced",
    switch_to_simple: "Switch to simple",
    switch_to_advanced: "Switch to advanced",
    star_selected: "Star",
    all_short: "All",
    conversations_removed_from_folder:
      "{{count}} conversation(s) removed from {{folder}}",
    conversations_moved_to_folder:
      "{{count}} conversation(s) moved to {{folder}}",
    conversations_removed_label:
      "{{count}} conversation(s): removed label {{label}}",
    conversations_added_label:
      "{{count}} conversation(s): added label {{label}}",
    already_in_folder: "Already in {{folder}}",
    cannot_move_from_view: "You can’t move messages from this view.",
    already_has_label: "Already labeled {{label}}",
    contact_details: "Contact details",
    history: "History",
    all_mail: "All mail",
    import_contacts: "Import contacts",
    import_contacts_short: "Import",
    import_choose_file_desc:
      "Choose a file to import contacts from. Supported formats: vCard (.vcf) and CSV.",
    click_to_select_file: "Click to select file",
    or_drag_and_drop: "or drag and drop",
    map_csv_columns: "Match the columns in your file to contact fields.",
    import_complete: "Import complete",
    contacts_imported_desc: "Your contacts have been imported",
    importing: "Importing...",
    imported: "Imported",
    skipped: "Skipped",
    failed: "Failed",
    disable: "Disable",
    sync: "Sync",
    unknown_time: "unknown time",
    relationship: "Relationship",
    no_contact_selected: "No contact selected",
    select_contact_hint: "Select a contact from the list to view their details",
    export_all: "Export all",
    no_contacts: "No contacts",
    failed_to_load_contacts: "Contacts did not load.",
    mass_email_limited: "Only the first {{count}} addresses were added.",
    add_contacts_hint: "Add contacts to get started",
    add_contact: "Add contact",
    file_too_large: "File must be smaller than {{size}}",
    delete_failed: "This item was not removed. Try again.",
    download_failed: "This download did not finish. Try again.",
    download_complete: "Download complete",
    downloaded_file: "Downloaded {{file_name}}",
    open_file: "Open",
    show_in_folder: "Show in folder",
    show_in_finder: "Show in Finder",
    download_open_failed:
      "This file couldn't be opened. It may have been moved or deleted.",
    download_reveal_failed:
      "This file couldn't be shown. It may have been moved or deleted.",
    attachment_locked:
      "This attachment can't be opened because its encryption key isn't available on this device.",
    attachment_content_mismatch:
      "This attachment doesn't match the message it came with, so it wasn't opened.",
    attach_public_key: "Attach public key",
    no_public_key_for_address: "No public key for this address",
    public_key_not_attached:
      "Your public key isn't available for this address, so it wasn't attached",
    scheduled_no_public_key: "Scheduled emails don't include your public key",
    scheduled_no_attachments:
      "Scheduled emails can't include attachments yet. Send now, or remove the files to schedule it.",
    scheduled_connected_account:
      "Scheduled sending isn't available for connected accounts. Send this message now, or choose an Aster address.",
    connected_account_no_protection:
      "Connected accounts can't send encrypted, password-protected, or expiring emails. To send this message, choose an Aster address or turn off these options.",
    message_expiry_passed:
      "The expiration time for this message has passed. Choose a new time or remove it, then send again.",
    draft_options_need_upgrade:
      "Your plan doesn't include the expiration or password set on this draft. Before you send, upgrade your plan or remove them.",
    reply_password_unsupported:
      "Quick replies don't support a message password. To keep the password, open this reply from Drafts. To send it here, remove the password.",
    message_changed_before_send:
      "Your message changed while you were sending it, so it wasn't sent. Review it, then try again.",
    quick_reply_options_unsupported:
      "Quick replies don't support a message password or expiration. To keep them, open this reply from Drafts and send it there.",
    quick_reply_schedule_unsupported:
      "Quick replies can't be scheduled. To keep the scheduled time, open this reply from Drafts and send it there.",
    draft_options_missing:
      "The password or expiration on this draft is no longer set. The draft was changed on another device or in an older version of the app. Check these options before you send.",
    draft_options_send_title: "Send without these options?",
    draft_options_send_both:
      "This draft was saved with a password and an expiration date, but they aren't in this copy. To keep them, cancel and set them again.",
    draft_options_send_password:
      "This draft was saved with a password, but it isn't in this copy. To keep it, cancel and set it again.",
    draft_options_send_expiry:
      "This draft was saved with an expiration date, but it isn't in this copy. To keep it, cancel and set it again.",
    draft_options_send_confirm: "Send without them",
    draft_files_missing:
      "Some files from this draft couldn't be loaded or saved. Before you send, check that the files you need are attached.",
    draft_files_missing_named:
      "These files couldn't be loaded or saved: {{names}}. Before you send, check that the files you need are attached.",
    draft_files_missing_count:
      "Number of files that couldn't be loaded or saved: {{count}}. Before you send, check that the files you need are attached.",
    draft_files_send_title: "Send without the missing files?",
    draft_files_options_send_title: "Send without these options and files?",
    draft_files_send_confirm: "Send without them",
    draft_origin_notice: "Aster Mail can't confirm that you wrote this draft. Before you send it, check the recipients, the message, and any files.",
    draft_origin_send_title: "Send this draft?",
    draft_origin_send_message: "Aster Mail can't confirm that you wrote this draft. Send it only if you recognize the message and every address listed here.",
    draft_origin_send_confirm: "Send draft",
    draft_origin_label: "Not confirmed",
    scheduled_no_expiry:
      "Scheduled emails can't use an expiry yet. Send now, or remove the expiry to schedule it.",
    scheduled_too_far_ahead:
      "Scheduled emails can go out at most 28 days ahead. Choose an earlier time.",
    scheduled_requires_encryption:
      "You have required encryption turned on, and scheduled emails to outside addresses aren't end-to-end encrypted. Send this message now, or turn off required encryption in Settings.",
    scheduled_no_pgp:
      "Scheduled emails to outside addresses can't use PGP encryption yet. Send this message now to encrypt it.",
    expiry_no_pgp:
      "Expiring emails to outside addresses can't use PGP encryption. To encrypt this message with PGP, remove the expiry.",
    offline_password_protected_unavailable:
      "You can't queue password-protected emails while you're offline. When you're connected again, send the message.",
    offline_settings_unavailable:
      "Your settings couldn't be loaded, so the message wasn't sent. When you're connected again, try again.",
    cannot_send_key_changed_offline:
      "A recipient's encryption key changed while this message was waiting to send, so it wasn't sent.",
    cannot_send_outside_unconfirmed:
      "A recipient's address is now outside Aster, so this message wasn't sent. To send it without end-to-end encryption, send it again and confirm when Aster asks.",
    failed_to_merge_contacts:
      "The merge did not complete. Try again. Your original contacts are unchanged.",
    enter_valid_emails: "Enter valid email addresses",
    enter_contact_details: "Enter contact details",
    select_valid_image: "Select a JPEG, PNG, WebP, or GIF image",
    image_too_large:
      "This image is over the 10 MB limit. Use a smaller or compressed image.",
    failed_to_upload_photo: "This photo did not upload. Try again.",
    contact_photo: "Contact photo",
    failed_to_delete_account: "Couldn't delete your account. Try again.",
    no_emails_older_than_30_days: "No emails older than 30 days",
    no_newsletters_found: "No newsletters found to archive",
    newsletters_archived: "{{count}} newsletter(s) archived",
    reported_as_phishing: "Reported as phishing",
    pinned_to_top: "Pinned to top",
    emails_snoozed_until: "{{count}} email(s) snoozed until {{time}}",
    emails_from_senders_archived: "Archived {{count}} emails from {{senders}}",
    emails_from_senders_deleted: "Deleted {{count}} emails from {{senders}}",
    emails_added_to_folder: "{{count}} email(s) added to {{folder}}",
    failed_to_snooze_emails:
      "These emails did not snooze. Try again. They are still in your inbox.",
    failed_to_copy: "Nothing was copied. Try again.",
    error_copied_to_clipboard: "Error copied to clipboard",
    failed_to_update_contact:
      "Your contact changes did not save. Try again. The earlier version is still there.",
    failed_to_block_sender: "Couldn't block this sender. Try again.",
    failed_to_rename_folder:
      "This folder was not renamed. Try again. The folder and its emails are unchanged.",
    failed_to_change_folder_color:
      "The folder color did not update. Try again.",
    failed_to_delete_folder:
      "This folder was not removed. Try again. Your emails inside it are safe.",
    failed_to_move_folder: "This folder was not moved. Try again.",
    failed_to_update_folder_encryption:
      "The folder lock setting did not change. Try again. The folder stays as it was.",
    failed_to_rename_label: "This label was not renamed. Try again.",
    failed_to_change_label_color: "The label color did not update. Try again.",
    failed_to_change_label_icon: "The label icon did not update. Try again.",
    failed_to_delete_label:
      "This label was not removed. Try again. Your emails are unaffected.",
    failed_to_create_label: "This label was not saved. Try again.",
    failed_to_create_folder_error: "This folder was not saved. Try again.",
    folder_plan_limit_reached:
      "You've reached the folder limit for your current plan. Upgrade to create more folders.",
    authenticate_to_send: "Authenticate to send email",
    send_authentication_failed:
      "Authentication did not finish, so this email was not sent.",
    failed_to_send_reply:
      "This reply did not send. Try again. Your draft is saved.",
    failed_to_delete_draft: "This draft was not removed. Try again.",
    failed_to_update_rule:
      "This rule did not save. Try again. The earlier version is still active.",
    failed_to_send_verification:
      "Couldn't send the verification email. Try again in a moment.",
    failed_to_load_email:
      "This email didn't load.",
    failed_to_decrypt_email:
      "Couldn't open this email on this device. Refresh the page. If it keeps failing, sign out and sign back in.",
    failed_to_disable_2fa:
      "Couldn't turn off two-factor authentication. Try again. Your account is still protected.",
    removed_from_contacts: "Removed from contacts",
    added_to_contacts: "Added to contacts",
    senders_emails_count: "{{senders}} ({{emails}})",
    no_read_emails_to_archive: "No read emails to archive",
    no_unread_emails: "No unread emails",
    email_copied: "Email copied",
    message_id_copied: "Message ID copied",
    draft_deleted: "Draft permanently deleted",
    no_recipients: "No recipients",
    sync_complete: "Sync complete",
    sync_timeout:
      "Sync is taking longer than expected and may still be running.",
    session_expired_login:
      "Your session has ended. Sign in again to continue. Your data and drafts are saved on the server.",
    session_expired_refresh:
      "Your session has ended. Refresh the page to sign in again. Your data is safe.",
    email_in_locked_folder:
      "This email is in a folder you locked. To open it, unlock the folder.",
    no_vault_available:
      "Your private keys aren't loaded on this device. To unlock them, sign in again. Your keys on the server are untouched.",
    offline_action_queued:
      "You're offline. This action is queued and finishes when you reconnect.",
    failed_to_update: "This change did not save. Try again.",
    search_failed_try_again: "Search didn't finish. Try again in a moment.",
    search_load_failed_try_again:
      "Couldn't load your emails for search. Try again. Your mail is safe.",
    failed_to_fetch_tags: "Your labels did not load. Try again.",
    failed_to_fetch_folders: "Your folders did not load. Try again.",
    failed_to_unlock_folder:
      "Couldn't unlock this folder. Check your password and try again. The folder contents are safe.",
    failed_to_set_folder_password:
      "The folder password did not save. Try again. The folder contents are unchanged.",
    failed_to_change_folder_password:
      "The folder password did not change. Try again. The old password still works.",
    failed_to_remove_folder_password:
      "Couldn't remove the folder password. Try again. The folder stays locked.",
    incorrect_password:
      "Incorrect password. Try again. Your account isn't locked.",
    folder_no_password_protection:
      "This folder does not currently have a password, so there is nothing to change.",
    password_already_set:
      "This folder already has a password. To update it, use Change password.",
    folder_must_be_unlocked: "To change this setting, unlock the folder first.",
    cannot_remove_vault_password:
      "Your Vault folder always needs its own password, and this protection cannot be removed.",
    failed_to_load_snoozed_emails:
      "Your snoozed emails did not load. Try again. They are safe on the server.",
    unexpected_error: "Something went wrong. Try again.",
    failed_to_load_drafts:
      "Your drafts did not load. Try again. Your saved drafts are safe.",
    failed_to_load_scheduled_emails:
      "Your scheduled emails didn't load. Try again. They're still scheduled to send.",
    value_too_long: "This value is over the length limit. Use a shorter value.",
    please_enter_valid_domain:
      "This isn't a valid domain. Enter a domain like example.com.",
    please_enter_valid_email:
      "This isn't a valid email address. Enter an address like name@example.com.",
    email_local_part_too_long:
      "The part before the @ is too long. Use a shorter address.",
    forwarding_rule_updated: "Forwarding rule updated",
    forwarding_rule_created: "Forwarding rule created",
    email_sent_via_external: "Email sent via external account.",
    encryption_keys_rotated: "Encryption keys rotated",
    failed_to_retrieve_key:
      "Couldn't get your current key from the server. Try again.",
    sending: "Sending...",
    in_one_minute: "In 1 min",
    marketing: "Marketing",
    operation: "Operation",
    folder_label: "Folder",
    please_enter_valid_url:
      "This isn't a valid web address. Enter a full link like https://example.com.",
    contact_import_hint:
      "A company name or phone number is enough. You can review each contact before importing.",
    contact_import_auto: "Automatic",
    contact_import_skips:
      "We couldn’t find contact details for {{records}}. Check the fields or add a company name or phone number.",
    csv_file_empty: "This CSV has no rows. Try a different file.",
    label_name_cannot_be_empty: "Enter a name for this label.",
    folder_name_cannot_be_empty: "Enter a name for this folder.",
    please_enter_password: "Enter your password to continue.",
    rotation_failed:
      "The key refresh did not finish. Check your password and try again. Your old keys still work and your data is safe.",
    delete_account_error:
      "Couldn't delete your account. Try again in a moment. If the problem continues, contact hello@astermail.org.",
    encryption_vault_not_available:
      "Your private keys are locked on this device. To unlock them, sign in again. Your keys on the server are unchanged.",
    email_data_missing:
      "Couldn't load the contents of this email. Open it again from your inbox. Your inbox is unchanged.",
    message_temporarily_unavailable:
      "This message is temporarily unavailable. Try again in a moment.",
    show_older_messages: "Show older messages",
    attachment_temporarily_unavailable:
      "This attachment is temporarily unavailable. Try again in a moment.",
    unavailable_try_again: "Try again",
    later: "Later",
    welcome_to_aster: "Welcome to Aster Mail",
    purchase_thank_you:
      "Thank you for your purchase. Your subscription is now active.",
    purchase_congrats_title: "Purchase complete",
    go_to_inbox: "Go to inbox",
    view_billing_settings: "View billing settings",
    welcome_description:
      "This tour takes about a minute and covers four features that help you get started.",
    organize_with_folders: "Organize with folders",
    organize_folders_description:
      "Drag a message onto a folder to file it, or select several and move them together. To add a folder, click the + next to Folders.",
    customize_settings_description:
      "Settings is where you add an alias, connect a custom domain, and turn on two-factor authentication.",
    youre_ready: "You're ready",
    youre_ready_description:
      "Your mail is stored encrypted, and only you hold the keys. Press ? at any time to see every keyboard shortcut.",
    skip_tour: "Skip tour",
    get_started: "Get started",
    step: "Step",
    protected_in_transit: "Protected in transit",
    recipient_key_outdated: "Recipient's key is outdated",
    recipient_key_outdated_desc:
      "This recipient's published key is expired or invalid, so the message cannot be end-to-end encrypted. It will be sent protected in transit only.",
    encryption_available: "Encryption available",
    encryption_available_desc:
      "This recipient has a key on a public keyserver that Aster can't verify. To encrypt this message end-to-end, click the padlock.",
    click_to_encrypt: "Click to encrypt this message end-to-end",
    click_to_disable_encryption:
      "Encrypted - click to turn off for this message",
    encryption_on_click_to_turn_off:
      "Encryption is turned on for this message. Click to turn it off.",
    encryption_status_unknown: "Encryption status unavailable",
    encryption_status_unknown_desc:
      "Couldn't check this recipient's keys. Try again to see whether this message can be end-to-end encrypted.",
    end_to_end_encrypted_label: "End-to-end encrypted",
    encrypted_in_transit_stored: "Encrypted in transit and stored encrypted.",
    encrypted_in_transit_from_aster:
      "This message is from Aster, so Aster knew its contents when sending it. It's protected in transit, but not end-to-end encrypted.",
    only_you_and_sender: "Only you and the sender can read this.",
    only_you_and_sender_details_from_server:
      "Only you and the sender can read this. The server supplies the sender's name, the recipients, and the date, so end-to-end encryption doesn't cover them.",
    encrypted_to_you_unconfirmed_sender:
      "This message was encrypted with your public key. The sender's identity isn't confirmed.",
    only_you_can_read_contacts:
      "Only you can read your contacts. Aster cannot see this data.",
    wkd_encrypted_description:
      "Encrypted with the recipient's published public key.",
    message_end_to_end_encrypted: "This message is end-to-end encrypted.",
    files_end_to_end_encrypted: "These files are end-to-end encrypted.",
    files_protected_in_transit:
      "These files were protected and encrypted in transit.",
    changed_file_title: "This file doesn't match",
    changed_file_desc:
      "This file doesn't match the one sent with this message, so it may have been replaced. If you don't recognize it, don't open it.",
    file_unverified_desc:
      "Aster can't confirm that this file is unchanged since you imported it.",
    files_outside_encrypted_label: "Not in the encrypted message",
    files_outside_encrypted:
      "These files aren't part of the encrypted message. Open them only if you trust the sender.",
    sender_verified: "Sender verified",
    sender_verified_desc:
      "The signature on this message matches the sender's published key.",
    sender_invalid: "Sender signature did not match",
    sender_invalid_desc:
      "This message is signed, but the signature doesn't match the identity the sender publishes. It may have been altered or sent by someone else. Before you act on anything important, confirm it through another channel.",
    sender_invalid_short: "Signature mismatch",
    sender_no_keys: "Couldn't check this sender's identity",
    sender_no_keys_desc:
      "Couldn't look up this sender's identity, so Aster can't confirm the message came from them. Be careful with anything sensitive in it.",
    sender_unsigned: "Sender did not sign this email",
    sender_unsigned_desc:
      "This message isn't signed, so Aster can't confirm it came from this sender. Be careful with anything sensitive in it.",
    sender_signed: "Signed",
    sender_signed_desc:
      "This message is signed with the sender's published key. Aster can't confirm that the signature covers the subject, sender name, recipients, or date.",
    failed_to_send_email:
      "This email did not send. Try again. Your draft is saved.",
    failed_to_send_external_email:
      "This email did not send through your linked outside account. Try again. Your draft is saved.",
    external_account_token_missing:
      "Your linked outside account needs to be reconnected before you can send through it. To reconnect it, go to Settings > Connected accounts.",
    failed_to_send_via_external:
      "Couldn't send through your linked outside account. Try again. Your draft is saved.",
    offline_change_failed: "A change you made while offline couldn't be saved.",
    storage_key_saved_chats_pending:
      "Some saved chat data couldn't be moved to your new key, so Aster Mail still accepts your older key. Aster Mail keeps trying.",
    storage_key_saved_items_pending:
      "Some saved items couldn't be updated yet, so an older key stays in use. Aster tries again daily.",
    storage_key_update_pending:
      "Aster Mail couldn't finish updating the key that protects your saved data. Your changes still save, and Aster Mail keeps trying in the background.",
    offline_send_failed: "An email you wrote while offline couldn't be sent.",
    offline_send_in_drafts:
      "Emails to outside addresses can't both expire and use PGP encryption. This email is back in Drafts. Before you send it, check its expiration time and encryption choice.",
    offline_send_expired_in_drafts:
      "The expiration time for this email has passed. The email is back in Drafts. Before you send it, choose a new expiration time or remove it.",
    offline_email_queued:
      "You're offline. This email sends when you reconnect.",
    failed_to_queue_offline:
      "Couldn't queue this email to send later. Try again. Your draft is saved.",
    password_needs_outside_recipients_only:
      "Password protection works only when every recipient uses another email provider. To include Aster users, turn off password protection or send them a separate message.",
    post_quantum_unavailable_title: "Send without post-quantum encryption?",
    post_quantum_unavailable_message:
      "{{recipients}} has not published post-quantum keys yet, so this message can only use standard end-to-end encryption. Ask them to open Aster or update their app to turn post-quantum protection back on.",
    post_quantum_send_anyway: "Send anyway",
    key_trust_change_title: "Encryption key changed",
    key_trust_change_message:
      "The encryption key for {{recipients}} changed since the last lookup. Check the new fingerprint with the recipient over another channel before you send.",
    key_trust_change_detail: "{{email}}: was {{prior}}, now {{current}}.",
    key_trust_unreadable_message:
      "The saved encryption key for {{recipients}} can't be read on this device. Check the current fingerprint with the recipient over another channel before you send.",
    key_trust_unreadable_detail: "{{email}}: now {{current}}.",
    key_trust_own_message:
      "The encryption key for your address {{recipients}} changed. If you didn't reset your keys or set up a new device, don't trust the new key.",
    key_trust_change_confirm: "Trust new key",
    key_trust_missing_title: "Encryption key not found",
    key_trust_missing_message:
      "{{recipients}} had an encryption key saved on this device, but no key is available now. If you continue, this message is sent without end-to-end encryption. Check with the recipient over another channel before you send.",
    key_trust_missing_detail: "{{email}}: was {{prior}}.",
    key_trust_missing_unreadable_detail:
      "{{email}}: the saved key can't be read.",
    key_trust_missing_confirm: "Send without encryption",
    key_trust_external_title: "Send without end-to-end encryption?",
    key_trust_external_message:
      "This device has an end-to-end encryption record for {{recipients}}, but the server now reports an address outside Aster. If you continue, this message is sent without end-to-end encryption, and the server can read it. Check with the recipient over another channel before you send.",
    key_trust_account_key_detail:
      "{{email}} account key: was {{prior}}, now {{current}}.",
    key_trust_identity_key_detail:
      "{{email}} identity key: was {{prior}}, now {{current}}.",
    key_trust_account_key_new_detail:
      "{{email}} account key: now {{current}}, not confirmed before.",
    key_trust_identity_key_new_detail:
      "{{email}} identity key: now {{current}}, not confirmed before.",
    key_trust_first_files_title: "Sending files for the first time",
    key_trust_first_files_message:
      "You haven't sent files to {{recipients}} from this device before. To check their encryption key first, compare the fingerprint with them another way. You can also continue without comparing.",
    key_trust_earlier_contact_title: "Check the key before you send files",
    key_trust_earlier_contact_message:
      "To check the encryption key for {{recipients}}, compare the fingerprint with them another way. You can also continue without comparing. Aster Mail may ask this once for a contact you had before this update.",
    key_trust_unconfirmed_title: "Encryption key not confirmed",
    key_trust_unconfirmed_message:
      "This device hasn't confirmed the encryption key for {{recipients}}. Before you continue, compare the fingerprint with them another way.",
    key_trust_unconfirmed_detail:
      "Current fingerprint for {{email}}: {{current}}.",
    key_trust_undated_detail:
      "The signing date of the new key for {{email}} can't be confirmed, but a key you saved earlier had one.",
    key_trust_account_only_detail:
      "{{email}} used Aster encryption in mail you received, but only an account key is published for them now.",
    key_trust_unsigned_detail:
      "This new key couldn't be confirmed with the account key you saved for {{email}}. This happens when a contact resets their account or renews their account keys, but someone else might also have published the key. Before you trust it, contact {{email}} another way and compare the key. If you trust it, an earlier safety number check no longer counts.",
    key_trust_unconfirmed_confirm: "Trust key",
    post_quantum_downgrade_title:
      "Send without the expected post-quantum keys?",
    post_quantum_downgrade_message:
      "{{recipients}} publishes post-quantum keys, but Aster found none it can confirm for this message. A server problem can cause this, and so can tampering with the key lookup. To keep post-quantum protection, cancel and try again later.",
    post_quantum_unverified_message:
      "Aster could not confirm post-quantum keys for {{recipients}}, so this message can only use standard end-to-end encryption. Try again in a moment, or ask them to open Aster to republish their keys.",
    empty_body_error:
      "Add a subject or message text before you send.",
    duplicate_send_blocked:
      "This message just went out. Check your Sent folder before you send it again.",
    subject_too_long:
      "Your subject is over the 998-character limit. Use a shorter subject.",
    failed_to_schedule_email:
      "The schedule did not save. Try again. Your draft is saved.",
    failed_to_restore_draft:
      "Couldn't restore this draft. Try opening it again. Your other drafts are unaffected.",
    failed_to_undo_spam: "Couldn't undo that. Move it back manually.",
    conversation_moved_to_trash_toast: "Conversation moved to trash",
    failed_to_undo_trash: "Couldn't undo that. Move it back manually.",
    message_archived: "Message archived",
    message_moved_to_trash: "Message moved to trash",
    message_marked_as_spam: "Message marked as spam",
    undo_failed: "Undo did not work. Try again.",
    action_undone: "Action undone",
    expired: "Expired",
    expires_in: "Expires in ",
    report_phishing: "Report phishing",
    suspicious: "Suspicious",
    dangerous: "Dangerous",
    click_to_edit: "Click to edit",
    write_your_message: "Write your message...",
    write_your_reply: "Write your reply...",
    switch_to_rich_text: "Switch to rich text",
    switch_to_plain_text: "Switch to plain text",
    plain_text_label: "Plain text",
    font_size_label: "Font size",
    font_family_label: "Font",
    font_family_default: "Default font",
    font_family_monospace: "Monospace",
    table_insert: "Insert table",
    table_options: "Table options",
    table_rows: "Rows",
    table_columns: "Columns",
    table_show_borders: "Show borders",
    table_insert_row_above: "Insert row above",
    table_insert_row_below: "Insert row below",
    table_insert_column_before: "Insert column before",
    table_insert_column_after: "Insert column after",
    table_delete_row: "Delete row",
    table_delete_column: "Delete column",
    table_delete: "Delete table",
    table_add_row: "Add a row",
    table_remove_row: "Remove a row",
    table_add_column: "Add a column",
    table_remove_column: "Remove a column",
    table_insert_confirm: "Insert",
    enter_url_display_text: "Enter a URL and optional display text",
    emoji: "Emoji",
    recipients: "Recipients",
    encrypted_attachment: "Encrypted attachment",
    forward_attachments_changed:
      "Some attachments don't match the files sent with the original message, so they aren't included in this message.",
    forward_attachments_locked:
      "Some attachments are missing their encryption keys, so they aren't included in this message.",
    forward_attachments_unavailable:
      "Some attachments couldn't be added to this message.",
    image: "Image",
    system_email_tip: "This is a system email from Aster",
    chip_folder_tip: "Folder: {{folder}}",
    chip_label_tip: "Label: {{label}}",
    chip_domain_tip: "Sent to an address at {{domain}}",
    system: "System",
    failed_to_permanently_delete: "These items were not removed. Try again.",
    failed_to_delete_emails: "These emails were not removed. Try again.",
    failed_to_mark_as_read: "These emails are still marked unread. Try again.",
    failed_to_mark_as_unread: "These emails are still marked read. Try again.",
    n_conversations_archived: "{{ count }} conversations archived",
    n_conversations_archived_one: "{{count}} conversation archived",
    n_conversations_archived_other: "{{count}} conversations archived",
    n_conversations_moved_to_trash: "{{ count }} conversations moved to trash",
    n_conversations_moved_to_trash_one: "{{count}} conversation moved to trash",
    n_conversations_moved_to_trash_other:
      "{{count}} conversations moved to trash",
    n_conversations_marked_as_spam: "{{ count }} conversations marked as spam",
    n_conversations_marked_as_spam_one:
      "{{ count }} conversation marked as spam",
    external_only: "External only",
    all_accounts: "All accounts",
    failed_to_rotate_keys:
      "The key refresh did not finish. Try again. Your old keys still work and your data is safe.",
    rotation_plan_required:
      "Your plan does not include custom key rotation. Upgrade your plan to rotate your keys.",
    rotation_keys_rejected:
      "Aster could not accept the new keys. Reload the app and try again.",
    rotation_server_unavailable:
      "Aster could not be reached. Check your connection and try again.",
    rotation_key_generation_failed:
      "Your device could not create the new keys. Close other tabs and try again.",
    rotation_identity_out_of_date:
      "Your account identity key is out of date, so the key refresh did not finish. Update the Aster app on your devices and try again. If it still does not work, contact support.",
    read: "Read",
    or_conjunction: "or",
    press_label: "Press",
    anywhere_to_open_shortcuts: "anywhere to open this window",
    showing_shortcuts_for: "Showing shortcuts for",
    emoji_smileys: "Smileys",
    emoji_gestures: "Gestures",
    emoji_symbols: "Symbols",
    emoji_animals: "Animals",
    emoji_food: "Food",
    emoji_travel: "Travel",
    emoji_objects: "Objects",
    emoji_activities: "Activities",
    emoji_flags: "Flags",
    no_emojis_found: "No emojis found",
    emoji_recent: "Recently used",
    item_copied: "{{ label }} copied",
    copied_item: "Copied {{ label }}",
    blocked_email: "Blocked {{ email }}",
    unblocked_email: "Unblocked {{ email }}",
    removed_from_allowlist: "Removed {{ email }} from allowlist",
    added_to_allowlist: "Added {{ email }} to allowlist",
    no_content: "No content",
    unblocked_count_senders: "Unblocked {{ count }} senders",
    unblocked_count_senders_one: "Unblocked {{ count }} sender",
    removed_count_from_allowlist: "Removed {{ count }} from allowlist",
    failed_to_add_label: "This label was not added. Try again.",
    failed_to_remove_label: "This label was not removed. Try again.",
    failed_to_move_email:
      "This email did not move. Try again. The email is safe where it was.",
    failed_to_add_labels: "These labels were not added. Try again.",
    failed_to_remove_labels: "These labels were not removed. Try again.",
    failed_to_copy_to_clipboard:
      "Nothing was copied to your clipboard. Try again.",
    add_note_placeholder: "Add a note...",
    add_private_note_placeholder: "Add a private note...",
    search_anything: "Search anything...",
    add_recipient: "Add recipient",
    enter_folder_name: "Enter folder name",
    search_labels: "Search labels",
    enter_label_name: "Enter label name",
    leaving_aster_mail: "Leaving Aster Mail",
    link_dialog_title: "Open this link?",
    unsubscribe_dialog_title: "Open the unsubscribe page?",
    unsubscribe_dialog_body:
      "The sender runs this page. Opening it tells the sender that your address is active, and the page might ask you to confirm before it unsubscribes you.",
    unsubscribe_dialog_open: "Open page",
    link_dialog_body: "This link opens a webpage outside Aster Mail.",
    link_dialog_lockdown_title: "Links don't open in Lockdown Mode",
    link_dialog_lockdown_body:
      "Lockdown Mode keeps links closed so the site can't see your IP address. You can copy the address instead.",
    link_dialog_mail_title: "Open your email app?",
    link_dialog_mail_body:
      "This link starts a new message to this address in your device's email app.",
    link_dialog_blocked_title: "This link can't be opened",
    link_dialog_blocked_body:
      "Aster Mail doesn't open this type of link because it can run code or hide where it leads.",
    link_dialog_show_full: "Show full address",
    link_dialog_copy: "Copy link",
    link_dialog_warnings_label: "Check before you open",
    link_dialog_warning_http:
      "This webpage doesn't use a secure connection, so others on the network can see or change what you send.",
    link_dialog_warning_lookalike:
      "This address can also appear as {{host}}. It mixes letters from different alphabets, which can make it look like another website.",
    link_dialog_warning_mismatch:
      "The link text shows {{shown}}, but the link opens {{site}}.",
    link_dialog_warning_ip:
      "This link uses a numeric address instead of a website name, so it's harder to tell who runs the webpage.",
    link_dialog_full_address: "Full address",
    unlock_aster_mail: "Unlock Aster Mail",
    aster_mail_locked: "Aster Mail is locked",
    merge_contacts: "Merge contacts",
    contact_sync: "Contact sync",
    sync_confirm_title: "Sync contacts",
    sync_confirm_message:
      "Sync your mobile contacts to Aster? New contacts from your device are imported.",
    sync_button: "Sync",
    server_url: "Server URL",
    from_label: "From:",
    to_label: "To:",
    cc_label: "Cc:",
    bcc_label: "Bcc:",
    received_on_label: "Received on:",
    date_label: "Date:",
    subject_label: "Subject:",
    send_at_label: "Send at:",
    received: "Received",
    remove_from_contacts: "Remove from contacts",
    messages_from_sender: "Messages from this sender",
    app_lock: "App lock",
    push_notifications: "Push notifications",
    enabled: "Enabled",
    haptic_feedback: "Haptic feedback",
    offline_queue: "Offline queue",
    pending_actions: "Pending actions",
    create_new_label: "Create new label",
    subtotal: "Subtotal",
    shipping: "Shipping",
    tax: "Tax",
    discount: "Discount",
    copy_source: "Copy source",
    forwarded_message: "Forwarded message",
    forwarded_message_header: "---------- Forwarded message ---------",
    display_name_example: "Your name",
    blocked_content_count: "Blocked content ({{count}})",
    pick_snooze_time: "Pick snooze time",
    time_label: "Time:",
    select_date: "Select date",
    choose_specific_expiration: "Choose a specific expiration",
    choose_specific_time: "Choose a specific time",
    to_me: "to me",
    decrypting: "Decrypting...",
    tracking_pixels: "tracking pixels",
    fonts: "fonts",
    stylesheets: "stylesheets",
    font: "Font",
    stylesheet: "Stylesheet",
    tracking_pixel: "Tracking pixel",
    image_blocked: "Image blocked",
    tracking_pixel_blocked: "Tracking pixel blocked",
    tracking_pixels_count: "{{count}} tracking pixels",
    tracking_pixels_count_one: "{{count}} tracking pixel",
    me: "Me",
    notification_banner_message:
      "Turn on desktop notifications to get alerts for new emails",
    notification_banner_allow: "Allow",
    notification_banner_no_thanks: "No thanks",
    locked_data_banner_message: "Some of your older encrypted data is locked.",
    locked_data_banner_action: "Recover data",
    locked_data_banner_dismiss: "Dismiss",
    saved_contact_keys_title: "Aster Mail can't open your saved contact keys",
    saved_contact_keys_body:
      "The keys saved for your contacts are still on this device, but this sign-in can't open them. Until they open, no contact shows as verified, and you can't send messages to Aster contacts.",
    saved_contact_keys_start_over_note:
      "If you start over, the saved keys are deleted from this device, and you have to verify your contacts again.",
    saved_contact_keys_keep: "Keep saved keys",
    saved_contact_keys_start_over: "Start over",
    saved_contact_keys_account: "These saved keys belong to {{email}}.",
    saved_contact_keys_retry_note:
      "If you keep them, Aster Mail tries again the next time you open it.",
    saved_contact_keys_not_you_note:
      "If you didn't reset your password, keep the saved keys. Signing out of this account deletes them from this device.",
    saved_contact_keys_remove_note:
      "To stop using these keys, remove this account from this device. Removing the account deletes its saved keys.",
    external_account_health_banner_reauth:
      "{{email}} stopped syncing. Sign in again to resume.",
    external_account_health_banner_failing:
      "{{email}} has not synced for over a day.",
    external_account_health_banner_multiple:
      "Some external accounts have stopped syncing.",
    external_account_health_banner_action: "Review",
    external_account_health_banner_dismiss: "Dismiss",
    locked_mail_after_reset:
      "This email was encrypted with the keys you had before your password reset. To read it, recover your older data with your old password or an old recovery code.",
    recover_data_title: "Recover data",
    recover_data_description:
      "To unlock data from before a password change or reset, enter the password you used at that time.",
    recover_data_button: "Recover",
    recover_data_success: "Your older data is unlocked.",
    recover_data_no_match:
      "That password didn't unlock any data. Try another previous password.",
    recover_data_current_password:
      "That's your current password. Enter a password you used before your last password change.",
    recover_data_unrecoverable_note:
      "Recovery works only for data locked by a password change or reset. If you never changed or reset your password, locked items can't be recovered, and you can ask the sender to send them again.",
    recover_data_code_description:
      "To unlock mail from before a password reset, enter one of the recovery codes you saved before the reset.",
    recover_data_code_no_match:
      "That code didn't unlock any data. Enter a code you saved before the reset.",
    recover_data_partial:
      "Some of your earlier mail is unlocked. To unlock the rest, enter your previous password.",
    recover_data_no_room:
      "Some of your older data is unlocked. Your account has no room for the rest of your older keys, so they stay saved but locked.",
    recover_data_password_partial:
      "Some of your older data is unlocked. To unlock the rest, try another previous password, a recovery code, or a key file.",
    recover_data_rate_limited:
      "Too many attempts. Wait 30 minutes, then try again.",
    recover_data_failed:
      "Some data couldn't be unlocked. Check your connection and try again.",
    recover_data_key_file_label: "Key file",
    recover_data_key_file_description:
      "To unlock older mail with a private key you exported from Aster, choose the .asc file. To also unlock PGP-encrypted mail, enter the password your account had when you exported the key.",
    recover_data_choose_file: "Choose file",
    recover_data_key_file_password: "Password at export (optional)",
    recover_data_key_file_invalid:
      "This file isn't an exported private key. Choose the .asc file you downloaded from Aster.",
    recover_data_key_file_wrong_password:
      "That password doesn't unlock this key file. Enter the password your account had when you exported the key.",
    recover_data_key_file_already: "This key is already on your account.",
    recover_data_key_file_success: "Your key file is imported.",
    recover_data_key_file_success_locked:
      "Your key file is imported. To also unlock PGP-encrypted mail, import it again with the password your account had when you exported the key.",
    payment_past_due_message:
      "Your last payment didn't go through. Update your payment method to keep your plan.",
    payment_past_due_message_days:
      "Your last payment didn't go through. Update your payment method within {{days}} days to keep your plan.",
    payment_past_due_action: "Update payment",
    pay_now: "Pay now",
    payment_past_due_pay_message:
      "Your last payment didn't go through. Pay now to keep {{plan}}.",
    payment_past_due_pay_message_days:
      "Your last payment didn't go through. Pay within {{days}} days to keep {{plan}}.",
    subscriptions: "Subscriptions",
    unsubscribed_count: "Unsubscribed ({{count}})",
    one_click_unsubscribe: "One-click unsubscribe supported",
    no_unsubscribed_senders: "No unsubscribed senders yet",
    total: "Total",
    ghost_label: "Ghost",
    ghost_mode_tooltip: "Sent via Ghost Mode. Your real address was hidden.",
    bounced_label: "Bounced",
    failed_label: "Failed",
    scheduled_label: "Scheduled",
    error_label: "Error",
    message_source: "Message source",
    message_not_found: "Message not found",
    reply_label: "Reply",
    forward_label: "Forward",
    carbon_copy: "Carbon copy",
    blind_carbon_copy: "Blind carbon copy",
    terms_of_service: "Terms of Service",
    privacy_policy: "Privacy Policy",
    invite_encrypted_email: "Invite friends to try encrypted email",
    password_set: "Password set",
    sending_as: "Sending as",
    auto_expire_after: "Auto-expire after",
    n_days: "{{count}} days",
    change_password_label: "Change password",
    set_password_label: "Set password",
    require_password_expiry:
      "Require a password to view this email after it expires.",
    enter_password_optional: "Enter password (optional)",
    developer_label: "Developer",
    developer_mode_enabled: "Developer mode enabled",
    developer_mode_disabled: "Developer mode disabled",
    taps_to_developer_mode: "{{count}} tap(s) to developer mode",
    service_workers_unregistered: "Service workers unregistered",
    disable_developer_mode: "Disable developer mode",
    storage_keys: "Storage keys",
    no_contacts_found_device: "No contacts found on device",
    no_new_contacts_imported: "No new contacts imported",
    sender_blocked: "Sender blocked",
    snooze_label: "Snooze",
    linkedin: "LinkedIn",
    twitter_x: "Twitter / X",
    github: "GitHub",
    social_links: "Social links",
    attachments_label: "Attachments",
    custom_fields_label: "Custom fields",
    contact_1: "Contact 1",
    contact_2: "Contact 2",
    phone_colon: "Phone:",
    address_colon: "Address:",
    icon_label: "Icon",
    color_label: "Color",
    icon_optional: "Icon (optional)",
    label_preview: "Label preview",
    verify_setup: "Verify setup",
    share_aster_mail_label: "Share Aster Mail",
    more_actions: "More actions",
    compose_email_label: "Compose email",
    open_menu_label: "Open menu",
    edit_contact: "Edit contact",
    new_contact: "New contact",
    contact_needs_identity: "Add a name, email, or phone number",
    empty: "Empty",
    disabled: "Disabled",
    ghost_mode_title: "Ghost Mode",
    ghost_mode_description:
      "Reply from a disposable alias. Your real address stays hidden.",
    edit_folder: "Edit folder",
    edit_label: "Edit label",
    communication_history: "Communication history",
    no_email_history: "No email history with this contact yet",
    load_more: "Load more",
    selected_count: "{{ count }} selected",
    call: "Call",
    email_section: "Email",
    phone_section: "Phone",
    work_section: "Work",
    birthday_section: "Birthday",
    address_section: "Address",
    social_section: "Social",
    notes_section: "Notes",
    name_section: "Name",
    delete_confirm_phrase: "delete my account",
    legal_agree_prefix: "By creating an account, you agree to our",
    and_word: "and",
    external_link_warning:
      "You're about to leave Aster for an outside site. Open this link only if you trust the destination.",
    dont_show_warning_again: "Don't show this warning again",
    unknown_label: "Unknown",
    n_hours: "{{ count }} hours",
    one_day: "1 day",
    vault_locked: "Vault locked",
    unlock_vault_to_view: "Unlock your vault to view contacts",
    delete_contact_confirm:
      "Delete this contact permanently? This can't be undone.",
    delete_contacts_confirm:
      "Delete this contact permanently? This can't be undone.",
    this_contact: "this contact",
    all_done: "All done",
    continue_label: "Continue",
    send_invite_via_email: "Send invite via email",
    copy_invite_link: "Copy invite link",
    share_on_social: "Share on social",
    check_out_aster_mail:
      "I use Aster Mail for private, encrypted email. You can try it too.",
    n_lines: "{{ count }} lines",
    n_lines_one: "{{ count }} line",
    hide_details: "Hide details",
    show_details: "Show details",
    not_phishing: "Not phishing",
    auth_fail_banner_title: "Couldn't confirm the sender.",
    auth_fail_banner_body:
      "Aster couldn't confirm that this email came from the address shown, and it may be spoofed. Before you open links or attachments, verify the sender through another channel. Your account isn't affected.",
    shipment_update: "Shipment update",
    track_package: "Track package",
    tracking_number: "Tracking number",
    estimated_delivery: "Estimated delivery",
    view_blocked_content_details: "View blocked content details",
    n_images: "{{ count }} images",
    n_items: "{{ count }} items",
    n_items_one: "{{ count }} item",
    ctrl_click_to_open: "Ctrl+Click to open",
    user_id_label: "User ID",
    platform_label: "Platform",
    viewport_label: "Viewport",
    screen_label: "Screen",
    user_agent_label: "User agent",
    cc_bcc_label: "Cc/Bcc",
    secured_by_aster_mail: "Secured by",
    press_shortcut_to_send: "Press ⌘+Enter to send",
    session_expired_sign_in:
      "Your session has ended. Sign in again to continue. Your data and drafts are saved on the server.",
    signed_out_inactivity:
      "You were signed out after a period of inactivity to protect your account. Sign in again to continue.",
    device_revoked:
      "This device was removed from your account, and you have been signed out. If this was not you, change your password right away at astermail.org/security.",
    emails_snoozed: "Emails snoozed",
    emails_will_reappear: "{{count}} email(s) will reappear {{time}}",
    snoozing_emails: "Snoozing emails...",
    no_senders_with_multiple_emails: "No senders with multiple emails",
    count_emails: "{{count}} emails",
    snooze_until: "Snooze until",
    select_destination_folder: "Select destination folder",
    no_folders_available: "No folders available",
    submitting: "Submitting...",
    suspended_alert:
      "This account was used in a way that goes against the {terms}.",
    suspended_alert_terms: "Aster Terms of Service",
    suspended_since_with_deletion:
      "This account became unavailable on {date}. Starting on {deletion_date}, it may be considered for deletion.",
    suspended_since: "This account became unavailable on {date}.",
    suspended_reason_bulk_email: "This account sent unsolicited bulk email.",
    suspended_reason_impersonation:
      "This account was used to impersonate a person or business, or to deceive people.",
    suspended_reason_too_many_accounts:
      "This account goes over the number of accounts one person can have.",
    suspended_title: "This account is suspended",
    suspended_appeal_hint:
      "If you think this is a mistake, you can submit an appeal. Aster reviews every appeal and replies by email.",
    suspended_download_hint:
      "You can still download a copy of your data. Your mail is decrypted on this device only, so nobody else can read the export.",
    suspended_download: "Download your data",
    suspended_start_appeal: "Start appeal",
    suspended_limited_access:
      "While this account is suspended, you can start an appeal, download your data, or sign out.",
    pending_deletion_title: "Account scheduled for deletion",
    pending_deletion_body:
      "Your account is scheduled for deletion. Cancel the deletion to keep your account and restore access to your mail.",
    pending_deletion_days:
      "Your account is scheduled for deletion in {{days}} days. Cancel the deletion to keep your account and restore access to your mail.",
    pending_deletion_sign_out: "Sign out",
    pending_deletion_error: "Your account could not be restored. Try again.",
    pending_deletion_keep: "Keep my account",
    pending_deletion_cancelling: "Canceling...",
    family_2fa_title: "Two-factor authentication required",
    family_2fa_body:
      "Your family plan requires two-factor authentication. Turn it on to keep using this account.",
    family_2fa_action: "Turn on two-factor authentication",
    family_2fa_sign_out: "Sign out",
    settings_disabled_suspended:
      "Settings are turned off while your account is suspended. To appeal or get more details, contact hello@astermail.org.",
    new_email_body: "You have a new email",
    new_emails_body_one: "You have {{count}} new email",
    new_emails_body: "You have {{count}} new emails",
    new_emails_body_other: "You have {{count}} new emails",
    create_ghost_alias: "Create ghost alias",
    hide_real_address_expiry: "Hide your real address ({{days}}d expiry)",
    sender_group_primary: "Primary",
    sender_group_aliases: "Aliases",
    sender_group_custom_domains: "Custom domains",
    sender_group_external: "External accounts",
    sender_group_ghost: "Ghost",
    sender_search_or_type: "Search or type a new address",
    sender_group_new_address: "New address",
    sender_invalid_typed_address: "Enter a valid address on {{domain}}",
    sender_type_alias: "Alias",
    sender_type_domain: "Domain",
    sender_type_external: "External",
    sender_type_ghost: "Ghost",
    pin_preferred_sender: "Pin as preferred sender",
    unpin_preferred_sender: "Unpin preferred sender",
    recovery_email_label: "Recovery email",
    check_spam_folder_note:
      "Didn't get the email? Check your spam folder. The link expires in 24 hours.",
    job_title_at_company: "{{ job_title }} at {{ company }}",
    export_all_contacts: "Export all contacts",
    export_filtered_count: "Export filtered ({{ count }})",
    no_contacts_yet: "No contacts yet",
    add_contacts_quick_email_hint:
      "Add contacts to email the people you message often",
    no_contacts_match: 'No contacts match "{{ query }}"',
    contact_count_one: "{{count}} contact",
    contact_count_other: "{{count}} contacts",
    n_of_n_contacts: "{{ filtered }} of {{ total }}",
    contact_groups: "Groups",
    new_group: "New group",
    create_contact_group: "Create group",
    rename_contact_group: "Rename group",
    delete_contact_group: "Delete group",
    contact_group_name: "Group name",
    enter_contact_group_name: "Enter a group name",
    manage_contact_groups: "Manage groups",
    no_contact_groups_yet: "No groups yet",
    contact_group_name_too_long:
      "Group names can be up to {{ max }} characters.",
    contact_group_already_exists: "A group with this name already exists.",
    contact_group_limit_reached: "You can create up to {{ max }} groups.",
    failed_to_fetch_contact_groups: "Groups did not load. Try again.",
    failed_to_save_contact_group: "The group did not save. Try again.",
    failed_to_create_contact_group: "The group was not created. Try again.",
    failed_to_update_contact_groups: "Group membership did not update.",
    contacts_added_to_group: "{{count}} contacts added to the group",
    contacts_added_to_group_one: "{{count}} contact added to the group",
    contacts_added_to_group_other: "{{count}} contacts added to the group",
    contacts_removed_from_group: "{{count}} contacts removed from the group",
    contacts_removed_from_group_one: "{{count}} contact removed from the group",
    contacts_removed_from_group_other:
      "{{count}} contacts removed from the group",
    send_email: "Send email",
    folder_preview: "Folder preview",
    rename_label: "Rename label",
    rename_label_description: "Enter a new name for this label",
    change_label_color: "Change label color",
    change_label_icon: "Change label icon",
    select_an_icon: "Select an icon",
    delete_label: "Delete label",
    label_permanently_deleted_warning:
      "This removes the label from every email that has it. You can't undo this. The emails themselves stay in your account.",
    confirm_delete_label: "Are you sure you want to delete the label",
    add_another_email_count: "Add another email ({{current}}/{{max}})",
    n_messages_count: "{{count}} messages",
    n_messages_count_one: "{{count}} message",
    n_messages_count_other: "{{count}} messages",
    unable_to_decrypt: "Couldn't open this message",
    decrypt_session_expired_message:
      "Couldn't open this message on this device. This often happens when your session has ended. Your message and keys on the server are unchanged.",
    decrypt_try_sign_out:
      "To reload your keys, sign out and sign back in. If the message still doesn't open, contact hello@astermail.org.",
    n_more_recipients: "+{{count}} more",
    file_exceeds_max_size:
      '"{{name}}" is over the {{size}} single-file limit. Use a smaller file or share a link instead.',
    file_exceeds_max_size_upgradable:
      '"{{name}}" is over the {{size}} single-file limit on your plan. Upgrading raises it to {{max_size}}.',
    adding_file_would_exceed_limit:
      'Adding "{{name}}" would put your attachments over the {{size}} limit. Remove a file first, or send it in a separate email.',
    too_many_attachments:
      "One email can have {{count}} attachments. Send the rest in a separate email.",
    file_already_attached: '"{{name}}" is already attached to this email.',
    metadata_not_removed:
      "Couldn't remove hidden metadata from {{names}}. The file was attached unchanged.",
    failed_to_read_named_file:
      'Couldn\'t read "{{name}}". Try a different file.',
    unknown_error: "Something went wrong. Try again.",
    unsaved_changes_title: "Discard your changes?",
    unsaved_changes_body:
      "The details you entered aren't saved. If you close this form now, you lose them.",
    unknown_sender: "Unknown",
    unknown_merchant: "Unknown merchant",
    uncategorized: "Uncategorized",
    draft_category: "Draft",
    scheduled_category: "Scheduled",
    account_suspended: "Your account is suspended.",
    account_limit_reached:
      "You have reached the account limit for this network. If this looks wrong, contact hello@astermail.org.",
    health_check_failed: "The diagnostic did not finish. Try again.",
    print_from: "From:",
    print_to: "To:",
    print_cc: "Cc:",
    print_bcc: "Bcc:",
    print_date: "Date:",
    print_no_subject: "(No subject)",
    print_email_title: "Email",
    save_recovery_codes_title: "Aster Mail recovery codes",
    save_recovery_codes_dialog: "Save recovery codes",
    recovery_pdf_title: "Aster recovery codes",
    recovery_pdf_keep_safe: "KEEP THIS DOCUMENT SAFE AND SECURE",
    recovery_pdf_account: "Account:",
    recovery_pdf_generated: "Generated:",
    recovery_pdf_important_warning: "Important",
    recovery_pdf_code_used_once: "Each code works once.",
    recovery_pdf_store_secure:
      "Keep this page somewhere safe, such as a locked drawer.",
    recovery_pdf_no_digital: "Do NOT store digitally or share with anyone",
    recovery_pdf_unrecoverable:
      "Without these codes, no one can get you back into your account if you forget your password, and your encrypted mail would be lost for good.",
    recovery_pdf_your_codes: "Your recovery codes",
    recovery_pdf_used: "Used",
    recovery_pdf_footer: "Aster Mail - End-to-end encrypted email",
    recovery_text_title: "ASTER MAIL RECOVERY CODES",
    recovery_text_keep_safe: "KEEP THIS FILE SAFE AND SECURE",
    recovery_text_store_secure: "Store this file in a secure location",
    recovery_text_no_share: "Do NOT share with anyone",
    recovery_text_unrecoverable:
      "Without these codes, no one can get you back into your account if you forget your password.",
    recovery_text_your_codes: "YOUR RECOVERY CODES:",
    recovery_text_mark_used: "Mark codes as used:",
    recovery_text_code_used_on: "Code {{ number }} used on: ____________",
    custom_fields: "Custom fields",
    click_to_add_value: "Click to add value...",
    no_custom_fields_yet: "No custom fields defined yet",
    and_n_more: "And {{count}} more...",
    import_one_contact: "Import 1 contact",
    import_n_contacts: "Import {{count}} contacts",
    one_email: "1 email",
    use_biometry_to_unlock: "Use {{name}} to unlock",
    unlock_with_biometry: "Unlock with {{name}}",
    app_locked: "Aster Mail is locked",
    enter_passphrase: "Enter your passphrase",
    wrong_pin: "Incorrect PIN",
    app_lock_locked_out: "Too many incorrect attempts",
    app_lock_server_unreachable:
      "Aster Mail can't check your PIN right now. Check your connection, or unlock with your password.",
    app_lock_unlock_with_password: "Unlock with password",
    app_lock_use_pin: "Use PIN instead",
    app_lock_enter_password: "Enter your password",
    app_lock_wrong_password: "Incorrect password. Try again.",
    app_lock_try_again_later:
      "Too many attempts. Wait a moment, then try again.",
    app_lock_pin_reset:
      "App lock was turned off on this device. If you're asked to sign in, use your password, then set a new PIN in Settings.",
    app_lock_attempts_remaining: "{{count}} attempts remaining",
    app_lock_try_again_in: "Try again in {{s}}s",
    duress_confirm_title: "Are you sure?",
    duress_confirm_subtitle: "Erase local data",
    duress_confirm_desc:
      "This erases all mail, keys, and session data stored on this device and signs you out.",
    duress_confirm_detail:
      "Your account and encrypted data remain safely on Aster's servers. You can sign back in at any time to restore access.",
    duress_confirm_proceed: "Erase local data",
    images_count: "{{count}} images",
    blocked_items_count: "{{count}} items",
    n_more: "+{{count}} more",
    x_of_y: "{{ current }} of {{ total }}",
    back_to_inbox: "Back to Inbox",
    to_recipient: "to",
    on_separator: "on",
    time_days_short: "d",
    time_hours_short: "h",
    time_minutes_short: "m",
    time_seconds_short: "s",
    folder_fallback: "folder",
    label_fallback: "label",
    permission_denied:
      "You don't have permission to do that. If this looks wrong, contact your admin.",
    n_contacts_imported: "{{ count }} contacts imported",
    n_contacts_imported_one: "{{ count }} contact imported",
    yourname_placeholder: "yourname",
    allow_sender: "Add to allowlist",
    remove_from_allowlist_action: "Remove from allowlist",
    failed_to_allow_sender:
      "This sender was not added to your allowlist. Try again.",
    contacts_deleted: "{{ count }} contact(s) deleted",
    contacts_starred: "{{ count }} contact(s) starred",
    contacts_unstarred: "{{ count }} contact(s) unstarred",
    auth_fail_tooltip_intro: "This message failed these sender checks:",
    auth_fail_tooltip_spf:
      "The server that sent this is not an approved sender for the domain in the From line.",
    auth_fail_tooltip_dkim:
      "The sender's signature is missing or doesn't match, so Aster can't confirm the message wasn't changed in transit.",
    auth_fail_tooltip_dmarc:
      "This domain's own policy says messages like this one should be rejected.",
    label_system_inbox: "Inbox",
    label_system_sent: "Sent",
    label_system_drafts: "Drafts",
    label_system_trash: "Trash",
    label_system_spam: "Spam",
    label_system_archive: "Archive",
    onboarding_checklist_title: "Get started",
    onboarding_checklist_install_app: "Install the app",
    onboarding_checklist_import_mail: "Import your old mail",
    onboarding_checklist_recovery_method: "Add a recovery method",
    onboarding_checklist_domain_heading: "Use a custom domain",
    onboarding_checklist_domain_badge: "Optional",
    onboarding_checklist_domain_get: "Get a custom domain",
    onboarding_checklist_domain_existing: "Use a domain you own",
    onboarding_checklist_hide_forever: "Permanently hide tutorial list",
    onboarding_checklist_shortcuts: "Keyboard shortcuts",
    onboarding_checklist_open: "Show tutorial list",
    onboarding_checklist_close: "Close tutorial list",
    onboarding_checklist_task_done: "Completed",
    onboarding_checklist_first_email: "Send your first email",
    recovery_reminder_title: "Add a way back into your account",
    recovery_reminder_body:
      "Aster encrypts your mail with your password, so no one can reset it for you. Add a recovery email to keep a way in.",
    recovery_reminder_action: "Add recovery email",
    recovery_reminder_later: "Later",
    recovery_reminder_dont_show_again: "Don't show again",
    recovery_email_reminder: "Recovery email reminder",
    recovery_email_reminder_description:
      "Shows a reminder on your devices until you add a recovery email.",
    two_factor_prompt_banner:
      "Protect your account with two-factor authentication.",
    two_factor_prompt_action: "Turn on",
    two_factor_prompt_later: "Not now",
    recovery_codes_reminder_title: "Save your recovery codes",
    recovery_codes_reminder_body:
      "Aster encrypts your mail with your password, so no one can reset it for you. Recovery codes are the only way back into your encrypted mail.",
    recovery_codes_reminder_action: "Get recovery codes",
    recovery_codes_low_reminder_title: "You are running low on recovery codes",
    recovery_codes_low_reminder_body:
      "Each code works once, and you have {{count}} left. Get new codes so you do not get locked out.",
    recovery_codes_low_reminder_action: "Get new codes",
    recovery_codes_refresh_title: "Get new recovery codes",
    recovery_codes_refresh_body:
      "Your recovery codes are out of date. Get new codes and save them somewhere safe. Once you have the new codes, the old ones no longer work.",
    recovery_phrase_migrate_title: "Switch to recovery codes",
    recovery_phrase_migrate_body:
      "Recovery phrases are going away. Get recovery codes now so you can still recover your account.",
    recovery_phrase_migrate_action: "Get codes",
    plan_prompt_title: "You're on the free plan",
    plan_prompt_body:
      "Paid plans add more storage, custom domains, and unlimited aliases.",
    plan_prompt_action: "See plans",
    plan_prompt_dismiss: "Dismiss",
    or: "or",
    more_folders_one: "{{count}} more folder",
    more_folders_other: "{{count}} more folders",
    more_labels_one: "{{count}} more label",
    more_labels_other: "{{count}} more labels",
    more_aliases_one: "{{count}} more alias",
    more_aliases_other: "{{count}} more aliases",
    in_x_minutes_one: "In {{count}} minute",
    in_x_minutes_other: "In {{count}} minutes",
    minutes_remaining_one: "{{count}} minute remaining",
    minutes_remaining_other: "{{count}} minutes remaining",
    hours_remaining_one: "{{count}} hour remaining",
    hours_remaining_other: "{{count}} hours remaining",
    days_remaining_one: "{{count}} day remaining",
    days_remaining_other: "{{count}} days remaining",
    weeks_remaining_one: "{{count}} week remaining",
    weeks_remaining_other: "{{count}} weeks remaining",
    minutes_ago_long_one: "{{count}} minute ago",
    minutes_ago_long_other: "{{count}} minutes ago",
    hours_ago_long_one: "{{count}} hour ago",
    hours_ago_long_other: "{{count}} hours ago",
    days_ago_long_one: "{{count}} day ago",
    days_ago_long_other: "{{count}} days ago",
    weeks_ago_long_one: "{{count}} week ago",
    weeks_ago_long_other: "{{count}} weeks ago",
    months_ago_long_one: "{{count}} month ago",
    months_ago_long_other: "{{count}} months ago",
    emails_marked_as_read_one: "{{count}} email marked as read",
    emails_marked_as_read_other: "{{count}} emails marked as read",
    emails_archived_one: "{{count}} email archived",
    emails_archived_other: "{{count}} emails archived",
    emails_moved_to_trash_one: "{{count}} email moved to trash",
    emails_moved_to_trash_other: "{{count}} emails moved to trash",
    emails_starred_one: "{{count}} email starred",
    emails_starred_other: "{{count}} emails starred",
    emails_unstarred_one: "{{count}} email unstarred",
    emails_unstarred_other: "{{count}} emails unstarred",
    emails_permanently_deleted_one: "{{count}} email permanently deleted",
    emails_permanently_deleted_other: "{{count}} emails permanently deleted",
    emails_snoozed_until_one: "{{count}} email snoozed until {{time}}",
    emails_snoozed_until_other: "{{count}} emails snoozed until {{time}}",
    emails_added_to_folder_one: "{{count}} email added to {{folder}}",
    emails_added_to_folder_other: "{{count}} emails added to {{folder}}",
    emails_will_reappear_one: "{{count}} email will reappear {{time}}",
    emails_will_reappear_other: "{{count}} emails will reappear {{time}}",
    drafts_deleted_one: "{{count}} draft permanently deleted",
    drafts_deleted_other: "{{count}} drafts permanently deleted",
    spam_emails_moved_to_trash_one: "{{count}} spam email moved to trash",
    spam_emails_moved_to_trash_other: "{{count}} spam emails moved to trash",
    spam_emails_permanently_deleted_one:
      "{{count}} spam email permanently deleted",
    spam_emails_permanently_deleted_other:
      "{{count}} spam emails permanently deleted",
    newsletters_archived_one: "{{count}} newsletter archived",
    newsletters_archived_other: "{{count}} newsletters archived",
    conversations_marked_as_spam_bulk_one:
      "{{count}} conversation marked as spam",
    conversations_restored_bulk_one: "{{count}} conversation restored",
    conversations_snoozed_bulk_one: "{{count}} conversation snoozed",
    conversations_marked_as_read_bulk_one:
      "{{count}} conversation marked as read",
    conversations_marked_as_unread_bulk_one:
      "{{count}} conversation marked as unread",
    conversations_starred_bulk_one: "{{count}} conversation starred",
    conversations_unstarred_bulk_one: "{{count}} conversation unstarred",
    conversations_moved_to_inbox_bulk_one:
      "{{count}} conversation moved to inbox",
    conversations_marked_as_not_spam_bulk_one:
      "{{count}} conversation marked as not spam",
    conversations_removed_from_folder_one:
      "{{count}} conversation removed from {{folder}}",
    conversations_moved_to_folder_one:
      "{{count}} conversation moved to {{folder}}",
    conversations_removed_label_one:
      "{{count}} conversation: removed label {{label}}",
    conversations_added_label_one:
      "{{count}} conversation: added label {{label}}",
    conversations_marked_as_spam_bulk_other:
      "{{count}} conversations marked as spam",
    conversations_restored_bulk_other: "{{count}} conversations restored",
    conversations_snoozed_bulk_other: "{{count}} conversations snoozed",
    conversations_marked_as_read_bulk_other:
      "{{count}} conversations marked as read",
    conversations_marked_as_unread_bulk_other:
      "{{count}} conversations marked as unread",
    conversations_starred_bulk_other: "{{count}} conversations starred",
    conversations_unstarred_bulk_other: "{{count}} conversations unstarred",
    conversations_moved_to_inbox_bulk_other:
      "{{count}} conversations moved to inbox",
    conversations_marked_as_not_spam_bulk_other:
      "{{count}} conversations marked as not spam",
    conversations_removed_from_folder_other:
      "{{count}} conversations removed from {{folder}}",
    conversations_moved_to_folder_other:
      "{{count}} conversations moved to {{folder}}",
    conversations_removed_label_other:
      "{{count}} conversations: removed label {{label}}",
    conversations_added_label_other:
      "{{count}} conversations: added label {{label}}",
    contacts_deleted_one: "{{count}} contact deleted",
    contacts_deleted_other: "{{count}} contacts deleted",
    contacts_starred_one: "{{count}} contact starred",
    contacts_starred_other: "{{count}} contacts starred",
    contacts_unstarred_one: "{{count}} contact unstarred",
    contacts_unstarred_other: "{{count}} contacts unstarred",
    taps_to_developer_mode_one: "{{count}} tap to developer mode",
    taps_to_developer_mode_other: "{{count}} taps to developer mode",
    delete_contacts_confirmation_one:
      "Delete {{count}} contact? This can't be undone.",
    delete_contacts_confirmation_other:
      "Delete {{count}} contacts? This can't be undone.",
    sender_count_one: "{{count}} sender",
    sender_count_other: "{{count}} senders",
    email_count_one: "{{count}} email",
    email_count_other: "{{count}} emails",
    file_count_one: "{{count}} file",
    file_count_other: "{{count}} files",
    emails_from_senders_archived_one:
      "Archived {{count}} email from {{senders}}",
    emails_from_senders_archived_other:
      "Archived {{count}} emails from {{senders}}",
    emails_from_senders_deleted_one: "Deleted {{count}} email from {{senders}}",
    emails_from_senders_deleted_other:
      "Deleted {{count}} emails from {{senders}}",
    app_lock_attempts_remaining_one: "{{count}} attempt remaining",
    app_lock_attempts_remaining_other: "{{count}} attempts remaining",
    sender_count: "{{count}} senders",
    email_count: "{{count}} emails",
    file_count: "{{count}} files",
    images_count_one: "{{count}} image",
    images_count_other: "{{count}} images",
    contact_count: "{{count}} contacts",
    tray_show: "Show Aster Mail",
    tray_quit: "Quit",
    tray_troubleshooting: "Display problems (blank or black window)",
    tray_compat_on: "Use compatibility mode and restart (stays on)",
    tray_compat_off: "Use hardware acceleration and restart (default)",
    tray_display_reset: "Clear display cache and restart",
    push_new_message: "You have a new message",
    new_reaction_body: "You have a new reaction",
    too_many_recipients_in_field:
      "Each of the To, Cc, and Bcc fields can have up to {{max}} addresses. To send this message, move some addresses to a second message.",
    too_many_recipients_in_message:
      "One message can have up to {{max}} addresses across To, Cc, and Bcc. Split the list into smaller messages.",
    credit_balance_changed:
      "Your credit balance changed while checkout was open. Close checkout and start again to apply the credits you have now.",
    add_group: "Add group",
    create_contact: "Create contact",
    create_multiple_contacts: "Create multiple contacts",
    bulk_create_hint:
      "Add one contact per line. To save an email address with a name, put the address in angle brackets.",
    bulk_create_placeholder: "Ada Lovelace <ada@example.com>",
    bulk_create_ready: "{{count}} ready to create",
    contacts_created: "{{count}} contacts created",
    contacts_created_one: "{{count}} contact created",
    some_contacts_not_created: "Some contacts couldn’t be created.",
    manage_contacts: "Manage contacts",
    merge_and_fix: "Merge and fix",
    no_duplicates_found: "No duplicates to fix",
    frequent_contacts: "Frequent",
    other_contacts: "Other",
    no_frequent_contacts: "No frequent contacts yet",
    frequent_contacts_hint: "The contacts you write to most often appear here.",
    no_other_contacts: "No other contacts",
    other_contacts_hint:
      "Addresses saved from your mail that have no name yet appear here.",
    add_new_group: "New group",
    add_to_group: "Add to group",
    added_to_group: "Added to group",
    delete_group_confirmation:
      "Deleting “{{name}}” removes the group. The contacts in it stay in your address book.",
    email_group: "Write to group",
    no_contact_details:
      "This contact has no details yet. Choose Edit to add some.",
    failed_to_remove_from_group: "Couldn’t remove the contact from the group.",
    group_empty_hint:
      "To fill this group, select contacts on the Contacts tab and choose Add to group.",
    group_empty_title: "No contacts in this group",
    remove_from_group: "Remove from group",
    removed_from_group: "Removed from group",
    change_history: "Change history",
    change_photo: "Change photo",
    checking_for_keys: "Checking for keys…",
    clear_selection: "Clear selection",
    compose_to_selection: "Write to selected",
    contact_change_undone: "Change undone",
    contact_encryption_info:
      "When a contact publishes a verified public key, Aster encrypts your mail to them automatically.",
    contact_moved_to_trash: "Contact moved to Trash",
    contact_restored: "Contact restored",
    contacts_exported: "Contacts exported",
    contacts_in_trash_notice:
      "Contacts in Trash are deleted permanently after 30 days.",
    contacts_merged: "Contacts merged",
    contacts_moved_to_trash: "Contacts moved to Trash",
    contacts_updated_stat: "Updated",
    delete_contacts: "Delete contacts",
    delete_group: "Delete group",
    deselect_contact: "Deselect contact",
    duplicates_found: "Duplicates found",
    export_selection_vcf: "Export as vCard",
    export_selection_csv: "Export as CSV",
    export_selection: "Export selection",
    failed_to_add_to_group: "Couldn’t add the contact to the group.",
    failed_to_delete_group: "Couldn’t delete the group.",
    failed_to_load_groups: "Couldn’t load your groups.",
    failed_to_move_to_trash: "Couldn’t move the contact to Trash.",
    group_contact_count: "{{count}} contacts",
    group_contact_count_one: "{{count}} contact",
    group_member_count: "{{count}} members",
    group_member_count_one: "{{count}} member",
    group_created: "Group created",
    group_deleted: "Group deleted",
    open_group_label: "Open group {{name}}, {{count}}",
    add_members: "Add members",
    add_members_count: "Add {{count}}",
    add_members_title: "Add members to {{name}}",
    add_members_none_left: "Every contact is already in this group.",
    edit_group: "Edit group",
    group_empty_add_hint: "To add contacts to this group, choose Add members.",
    group_members_label: "Members of {{name}}",
    group_modal_description:
      "Create groups to write to several contacts at once.",
    group_name: "Group name",
    groups: "Groups",
    import_add_to_group: "Add imported contacts to a group",
    import_clear_all: "Clear all",
    import_no_group: "No group",
    import_search_placeholder: "Search contacts to import",
    import_select_all: "Select all",
    import_selected_count: "{{selected}} of {{total}} selected",
    merge: "Merge",
    merge_contacts_hint:
      "Choose the details to keep. The other contacts move to Trash.",
    merge_keeps_this: "Kept",
    merged_contact_preview: "Merged contact",
    no_contact_changes: "No changes yet",
    no_contacts_in_trash: "Trash is empty",
    no_email: "No email address",
    no_groups_match: "No groups match your search",
    no_groups_yet: "No groups yet",
    no_published_key: "No published key",
    security_center: "Security center",
    open_contacts: "Open contacts",
    preview_contact: "Preview contact",
    print_contacts: "Print contacts",
    review_duplicates: "Review duplicates",
    review: "Review",
    add_to_favorites: "Add to favorites",
    remove_from_favorites: "Remove from favorites",
    duplicates_found_hint: "Merge them so each person has one contact.",
    search_groups: "Search groups",
    select_contact: "Select contact",
    share_contact: "Share contact",
    share_contact_via_email: "Attach to a new email",
    share_contact_device: "Share with another app",
    trash_days_left: "{{count}} days left",
    trash_days_left_one: "{{count}} day left",
    undo_change: "Undo change",
    biometry_fingerprint: "fingerprint",
    biometry_face_recognition: "face recognition",
    biometry_iris: "iris",
    biometry_generic: "biometrics",
    share_via: "Share via",
    zip_archive: "ZIP archive",
  },
  settings: {
    referral_load_failed: "Couldn't load your invite details.",
    sandbox_off_by_setting_notice:
      "This window is running without its sandbox because an environment variable turned it off.",
    sandbox_off_notice:
      "This window is running without its sandbox. To turn the sandbox on, install bubblewrap, and then restart Aster Mail.",
    bill_thanks_title: "Thanks for supporting Aster",
    bill_thanks_body: "Your support helps a small team keep building Aster.",
    bill_thanks_free_title: "Thanks for using Aster",
    bill_thanks_free_body:
      "A small team builds Aster with care. Upgrade whenever you need more storage, aliases, or custom domains.",
    bill_attachments: "Attachments",
    bill_dedicated_support: "Dedicated support",
    bill_early_access: "Early access to new features",
    bill_encrypted_export: "Encrypted export",
    bill_external_accounts: "External accounts",
    bill_key_rotation: "Key rotation",
    bill_members: "Members",
    bill_priority_support: "Priority support",
    bill_protected_folders: "Protected folders",
    bill_receipt_tracking: "Receipt tracking",
    bill_shared_aliases: "Shared aliases",
    bill_shared_storage: "Shared storage",
    bill_tracker_protection: "Tracker protection",
    bill_action_required: "Action required",
    bill_add_funds: "Add funds",
    bill_add_funds_body:
      "Credits pay for renewals and add-ons before your card is charged.",
    bill_add_more_storage: "Add more storage",
    bill_aliases: "Aliases",
    bill_all_good: "All good",
    bill_almost_at_limit: "Almost at limit",
    bill_almost_full: "Almost full",
    bill_billed_monthly: "Billed every month. Cancel anytime.",
    bill_billed_yearly: "{{total}} billed once a year",
    bill_bonus: "+{{amount}} bonus",
    bill_buy: "Buy",
    bill_cancels_on: "Ends on {{date}}",
    bill_compare_plans: "Compare plans",
    bill_credits: "Credits",
    bill_current_plan: "Current plan",
    bill_custom_domains: "Custom domains",
    bill_family: "Family",
    bill_history: "Billing history",
    bill_individual: "Individual",
    bill_limit_reached: "Limit reached",
    bill_manage_plan: "Manage plan",
    bill_of: "{{used}} of {{limit}}",
    bill_paid_until_crypto: "Paid until {{date}}",
    bill_pay_monthly: "Pay monthly",
    bill_pay_with_card: "Pay with card",
    bill_pay_with_crypto: "Pay with crypto",
    bill_pay_yearly: "Pay yearly",
    bill_payment: "Payment method",
    bill_payment_subtitle: "Cards and billing details",
    bill_plans: "Plans",
    bill_recent_transactions: "Recent transactions",
    bill_recommended: "Recommended",
    bill_renew_with_crypto: "Renew with crypto",
    bill_renews_on: "Renews on {{date}}",
    bill_save_percent: "Save {{percent}}%",
    bill_status_active: "Active",
    bill_status_canceled: "Canceled",
    bill_status_ends: "Ends {{date}}",
    bill_status_payment_needed: "Payment needed",
    bill_top_up: "Top up",
    bill_top_ups_unavailable: "Top-ups aren't available right now.",
    bill_up_to: "Up to {{count}}",
    bill_update_payment: "Update",
    bill_upgrade: "Upgrade",
    bill_use_credits_renewals: "Use credits for renewals",
    bill_use_credits_renewals_body:
      "Your balance is applied before your card is charged.",
    alias_sent_mail_label: "Sent mail",
    alias_sent_mail_desc: "See the messages you sent from this address.",
    purge_locked_folder_on_delete: "Purge protected folder contents",
    purge_locked_folder_on_delete_description:
      "Preselect permanent destruction of the mail inside when you delete a password-protected folder",
    settings_view_mode: "Settings view",
    settings_view_mode_description:
      "Open settings as a full page or a popup window",
    quick_settings: "Settings",
    see_all_settings: "See all settings",
    quick_inbox_list: "Inbox list",
    quick_layout: "Layout",
    quick_pane_hidden: "Hidden",
    quick_more_appearance: "More themes",
    quick_preview_text: "Preview text",
    quick_sender_pictures: "Sender pictures",
    quick_inbox_categories: "Inbox categories",
    quick_manage_categories: "Manage categories",
    quick_categories_turned_on: "Inbox categories turned on",
    quick_categories_turned_off: "Inbox categories turned off",
    sender_pictures: "Sender pictures",
    date_headers: "Group headers",
    date_headers_description:
      "Group emails under headers such as Today and Last week, or under each sender when sorted by sender. Select a header to collapse or expand its group.",
    sender_pictures_description:
      "Show the sender's photo or initials next to each message in your inbox.",
    sender_logos: "Company logos",
    sender_logos_description:
      "Show logos for companies that email you. Aster Mail gets each logo through its server using the sender's domain.",
    fam_welcome_step1_title: "Welcome to your family plan",
    fam_welcome_step1_desc:
      "Everyone in your family gets their own private, encrypted inbox, separate from yours.",
    fam_welcome_step1_point1:
      "Each member gets their own @{{domain}} address",
    fam_welcome_step1_point2:
      "Members can't see each other's email",
    fam_welcome_step1_point3: "Post-quantum encryption between Aster accounts",
    fam_welcome_step2_title: "One storage pool, you control it",
    fam_welcome_step2_desc:
      "Your plan comes with a shared pool of storage. Decide how much each member gets and adjust any time.",
    fam_welcome_step2_point1:
      "Allocate storage to each member when you invite them",
    fam_welcome_step2_point2: "Move storage between members with a slider",
    fam_welcome_step2_point3: "Members only see their own usage - nothing else",
    fam_welcome_step3_title: "Security for the whole family",
    fam_welcome_step3_desc:
      "Set policies that apply to every member: enforce 2FA, limit sessions, and control access.",
    fam_welcome_step3_point1:
      "Require two-factor authentication for all members",
    fam_welcome_step3_point2: "Set session timeouts and device limits org-wide",
    fam_welcome_step3_point3:
      "View activity logs and member compliance at a glance",
    fam_welcome_summary: "{{count}} members · {{storage}}",
    fam_welcome_setup: "Set up family",
    fam_welcome_step_aria: "Step {{number}}: {{title}}",
    title: "Settings",
    search_placeholder: "Search settings...",
    account_recovery_title: "Account recovery",
    account_recovery_desc:
      "Methods that get you back into your account and unlock your encrypted data if you forget your password.",
    recovery_status_protected: "Full restore protected",
    recovery_status_protected_desc:
      "You have a data recovery method. If you forget your password, you won't lose your encrypted mail.",
    recovery_status_at_risk: "At risk: no offline recovery method",
    recovery_status_at_risk_desc:
      "Without recovery codes, forgetting your password permanently locks your encrypted mail.",
    recovery_codes_row: "Recovery codes",
    recovery_codes_row_desc:
      "One-time codes that restore your account and all encrypted data.",
    recovery_codes_generate: "Get codes",
    recovery_codes_regenerate: "Get new codes",
    recovery_codes_regenerate_warning:
      "Your current codes stop working as soon as you get new ones.",
    recovery_codes_show: "Show codes",
    recovery_codes_get_new_title: "Get new recovery codes?",
    recovery_codes_confirm_title: "Confirm it's you",
    recovery_codes_confirm_desc:
      "Enter your password to see your recovery codes.",
    recovery_codes_title: "Your recovery codes",
    recovery_codes_status: "Created {{date}}. {{remaining}} of {{total}} left.",
    recovery_codes_short_notice:
      "Your recovery codes use an older, shorter format. They still work. For stronger protection, get new codes when it suits you.",
    recovery_codes_mismatch_notice:
      "Your saved recovery codes don't match this account, so your recovery backup can't update. To fix this, get new codes. Nothing changes until you do.",
    recovery_codes_unconfirmed_notice:
      "Your new recovery codes aren't confirmed, so don't rely on any copy you saved. Get new codes and enter your password to finish.",
    recovery_codes_low:
      "You are running low on recovery codes. Get new codes so you do not get locked out.",
    recovery_codes_used: "Used",
    recovery_codes_unavailable:
      "Your codes are not stored on this device. Get new codes to see them.",
    recovery_method_active: "Active",
    recovery_method_not_set: "Not set",
    recovery_codes_saved_confirm:
      "Save the new codes before closing. They are shown only once.",
    recovery_codes_saved_checkbox: "I saved my recovery codes in a safe place.",
    recovery_codes_backup_ahead:
      "Your recovery codes could not be saved because this device has a newer recovery backup than the server. Contact support for help.",
    recovery_codes_archived_pending:
      "Your recovery codes could not be saved because older keys on your account changed during the save. Try again.",
    recovery_codes_archived_rate_limited:
      "Your account has reached the limit for recovery code attempts. Wait 30 minutes, then try again.",
    recovery_codes_archived_kept:
      "Your current recovery codes can't open some older keys on your account. To keep access to older mail, restore those keys with the codes you saved earlier, then create new codes.",
    recovery_codes_save_failed:
      "Your recovery codes could not be saved to the server. Try again.",
    recovery_codes_required_save_desc:
      "Save these new codes in a safe place. They don't work until you confirm your password in the next step. Until then, your current codes keep working.",
    recovery_codes_required_verify_desc:
      "To start using your new codes, enter your password. Your previous codes stop working after that.",
    recovery_codes_required_action: "Replace codes",
    recovery_codes_required_done: "Your new recovery codes are active.",
    recovery_codes_already_replaced:
      "Your recovery codes were already replaced on another device.",
    legacy_phrase_row: "Recovery phrase (legacy)",
    legacy_phrase_row_desc:
      "Your existing recovery phrase remains valid. Recovery codes replace it going forward.",
    recovery_email_row_moved_hint:
      "Recovery email settings moved to Security > Account recovery",
    phrase_wrap_save_failed:
      "Your recovery phrase could not be saved to the server. Try again.",
    general: "General",
    account: "Account",
    appearance: "Appearance",
    security: "Security",
    trusted_devices: "Trusted devices",
    trusted_devices_description:
      "Desktop and mobile apps you've paired with your account. Revoking a device signs it out and deletes its local vault key.",
    trusted_devices_empty: "No paired devices yet.",
    trusted_devices_revoke: "Revoke",
    trusted_devices_never: "Never",
    trusted_devices_created: "Paired",
    trusted_devices_last_seen: "Last seen",
    trusted_devices_revoke_confirm: "Revoke {{ name }}?",
    trusted_devices_revoke_all: "Revoke all",
    trusted_devices_revoke_all_confirm: "Revoke all devices?",
    trusted_devices_revoked_all_toast: "All devices revoked",
    bridge: "Bridge",
    bridge_app_name: "Aster Bridge",
    bridge_description: "Connect Aster to any IMAP or SMTP mail client",
    bridge_download_windows: "Download for Windows",
    bridge_download_msi: "MSI",
    bridge_windows_name: "Windows",
    bridge_windows_desc:
      "Download the installer and run Aster Bridge on your Windows machine.",
    bridge_linux_name: "Linux",
    bridge_linux_desc:
      "AppImage, .deb, and .rpm packages available for all major distributions.",
    bridge_linux_cta: "Download AppImage",
    bridge_linux_deb_link: ".deb",
    bridge_linux_rpm_link: ".rpm",
    bridge_linux_pacman_link: "Arch Linux",
    bridge_linux_appimage_arm64_link: "AppImage",
    bridge_linux_deb_arm64_link: ".deb",
    bridge_linux_rpm_arm64_link: ".rpm",
    bridge_other_formats: "Other formats",
    bridge_arch_x64: "x86-64",
    bridge_arch_arm64: "ARM64",
    bridge_format_msi_desc: "For managed installs with Group Policy",
    bridge_format_appimage_desc: "Runs on most distributions",
    bridge_format_deb_desc: "Debian, Ubuntu, and derivatives",
    bridge_format_rpm_desc: "Fedora, RHEL, and openSUSE",
    bridge_format_pacman_desc: "Arch Linux and derivatives",
    bridge_download_started: "Download started",
    bridge_download_failed: "The download didn't start. Try again.",
    bridge_support_help_desc: "Setup guides and answers to common questions",
    bridge_support_discord_desc: "Ask the team and other people who use Aster",
    bridge_support_reddit_desc: "Follow announcements and join discussions",
    bridge_support_github_desc: "Read the source code and report an issue",
    bridge_all_platforms: "All platforms",
    bridge_upgrade_headline: "Use your favorite email client with {{ plan }}",
    bridge_upgrade_benefit_clients:
      "Plus almost every other email app. If it supports IMAP and SMTP, it works with Aster Bridge.",
    bridge_upgrade_benefit_local: "Runs locally, so your mail stays encrypted",
    bridge_upgrade_benefit_platforms: "Available on Windows, macOS, and Linux",
    bridge_upgrade_benefit_cli: "Includes a command-line version for servers",
    bridge_cli_install_hint_windows:
      "Download the archive, then extract it and add the folder to your PATH.",
    bridge_cli_name: "Command line",
    bridge_cli_desc:
      "Run aster-bridge without a window, on a server or over SSH.",
    bridge_cli_download_windows: "Download Windows archive",
    bridge_cli_download_macos: "Download macOS archive",
    bridge_cli_download_linux: "Download Linux archive",
    bridge_cli_install_hint:
      "Download the archive for your platform, then extract it and move the binary onto your PATH.",
    bridge_cli_copy_command: "Copy the install commands",
    bridge_cli_shell_powershell: "PowerShell",
    bridge_cli_shell_terminal: "Terminal",
    bridge_upgrade_summary:
      "Aster Bridge is included with Star and every higher plan.",
    bridge_cli_docs_link: "Read the command-line guide",
    bridge_cli_windows_link: "Windows",
    bridge_cli_macos_link: "macOS",
    bridge_cli_linux_link: "Linux (x86-64)",
    bridge_cli_linux_arm64_link: "Linux (ARM64)",
    bridge_macos_name: "macOS",
    bridge_macos_desc:
      "Download the universal DMG for Apple Silicon and Intel Macs.",
    bridge_macos_cta: "Download for macOS",
    bridge_coming_soon: "Coming soon",
    bridge_info_link: "Learn more",
    bridge_popover_description:
      "A lightweight app that runs on your computer. It decrypts your mail locally and makes it available over standard IMAP and SMTP, so any mail client can connect to it.",
    desktop_bridge_title: "Desktop mail client",
    desktop_bridge_description_short:
      "Download Aster Bridge for your computer.",
    desktop_bridge_description:
      "Use Aster with Thunderbird, Apple Mail, Outlook, or any IMAP/JMAP client. Aster Bridge runs on your computer, decrypts your mail there, and passes it to your mail client.",
    desktop_bridge_set_up: "Set up {{ client }}",
    desktop_bridge_install_hint:
      "Aster Bridge must be installed and running. Download it from Settings > Bridge.",
    desktop_bridge_not_opened:
      "Aster Bridge didn't open. Make sure it's installed and running, or download it from Settings > Bridge.",
    desktop_bridge_opening: "Opening Aster Bridge...",
    desktop_bridge_upgrade_title: "Use your favorite mail client",
    desktop_bridge_upgrade_description:
      "Connect Apple Mail, Thunderbird, or Outlook to Aster with Aster Bridge. Available on Star and above.",
    desktop_bridge_upgrade_cta: "Upgrade to Star",
    bridge_installations: "Connected installations",
    bridge_installations_description:
      "Each entry is a Bridge app paired to your account. Revoking it disconnects all mail clients using that installation.",
    bridge_installations_empty: "No Bridge installations connected.",
    bridge_revoke_title: "Revoke installation?",
    bridge_revoke_message:
      "This will disconnect {{ name }} and all mail clients using it. You can reconnect by pairing Bridge again.",
    bridge_revoke_all_message:
      "This will disconnect all Bridge installations and any mail clients using them.",
    bridge_active_now: "Active now",
    bridge_support_title: "Need help?",
    bridge_support_description:
      "Get help setting up Aster Bridge with your mail client.",
    bridge_support_help: "Help center",
    bridge_support_discord: "Discord community",
    bridge_support_x: "Follow on X",
    bridge_support_github: "GitHub",
    bridge_support_reddit: "Reddit",
    smtp_tokens: "SMTP, IMAP, POP3 & JMAP",
    smtp_tokens_description:
      "Connect any mail client or app. Use the Aster Bridge app above for full IMAP, POP3, SMTP, and JMAP access (your mail is decrypted on your device), or generate a send-only SMTP credential below for apps and scripts that only need to send from your verified custom-domain addresses.",
    smtp_tokens_popover_description:
      "An SMTP token is a send-only password bound to one of your verified custom-domain addresses. Use it to send mail from automated systems, scripts, or third-party services over standard SMTP.",
    smtp_tokens_empty: "No SMTP tokens yet.",
    smtp_tokens_upgrade_title: "Send from your own apps",
    smtp_tokens_upgrade_description:
      "Generate send-only SMTP credentials for your verified custom domains. Available on Star and above.",
    smtp_tokens_upgrade_cta: "Upgrade to Star",
    smtp_tokens_no_domain_title: "Add a verified custom domain first",
    smtp_tokens_no_domain_description:
      "SMTP tokens can only be bound to a verified custom-domain address. Add and verify a custom domain to get started.",
    smtp_tokens_add_domain_cta: "Add a custom domain",
    smtp_token_generate: "Generate token",
    smtp_token_create_title: "Generate SMTP token",
    smtp_token_create_description:
      "Name this token and choose the verified address it can send mail from.",
    smtp_token_name_label: "Name",
    smtp_token_name_placeholder: "e.g. Newsletter sender",
    smtp_token_address_label: "Send from",
    smtp_token_address_hint:
      "Mail sent with this token will appear to come from this address.",
    smtp_token_create_failed: "Couldn't create the token. Try again.",
    smtp_token_error_forbidden:
      "Couldn't create a token for this address. Make sure that your plan includes SMTP tokens, that you haven't reached your token limit, and that the address is turned on and its domain is verified.",
    smtp_token_error_plan_required:
      "SMTP tokens require a paid plan. To create a token, upgrade your plan.",
    smtp_token_error_limit_reached:
      "You've reached your token limit. To create another token, revoke one that you no longer use.",
    smtp_token_error_unavailable:
      "SMTP tokens aren't available for this account. If you need help, contact support.",
    smtp_token_error_address_disabled:
      "This address is turned off. To create a token for it, turn on the address first.",
    smtp_token_error_address_unverified:
      "This address can't be used for SMTP tokens. Make sure that it belongs to a custom domain that is active and verified.",
    smtp_token_error_conflict:
      "An active token already exists for this address. Revoke it first to generate a new one.",
    smtp_token_ready_title: "Token created",
    smtp_token_ready_description:
      "Copy these settings into your mail client or app now. The password is shown only once and can't be retrieved later.",
    smtp_token_host: "Host",
    smtp_token_port: "Port",
    smtp_token_security: "Security",
    smtp_token_username: "Username",
    smtp_token_password: "Password",
    smtp_token_copy_all: "Copy all",
    smtp_token_last_used: "Last used",
    smtp_token_never_used: "Never",
    smtp_token_details_title: "Setup details",
    smtp_token_details_description:
      "Use these settings to connect your mail client or app.",
    smtp_token_password_hidden: "Hidden",
    smtp_token_password_hidden_note:
      "The password appears only once, when you generate the token, and can't be shown again. If you no longer have it, revoke this token and generate a new one.",
    smtp_token_rename_title: "Rename token",
    smtp_token_rename_description:
      "Renaming doesn't change the password or the settings in your apps.",
    smtp_token_renamed_toast: "Token renamed",
    smtp_token_rename_failed: "Couldn't rename the token. Try again.",
    smtp_token_rename_unavailable:
      "Renaming isn't available yet. Try again later.",
    smtp_token_rename_invalid: "Enter a name with up to 64 characters.",
    smtp_token_revoke_title: "Revoke token?",
    smtp_token_revoke_message:
      "This will permanently revoke {{ name }}. Any app using it will no longer be able to send mail.",
    smtp_token_revoked_toast: "SMTP token revoked",
    smtp_token_revoke_failed_toast:
      "Couldn't revoke the SMTP token. Try again.",
    smtp_token_not_e2e_title:
      "Messages sent with SMTP tokens are not end-to-end encrypted",
    smtp_token_not_e2e_body:
      "Email sent through an SMTP token is protected by TLS while in transit and stored with zero-access encryption on our servers, but it is not end-to-end encrypted. Aster cannot apply end-to-end encryption to mail that originates outside the Aster apps. Only use SMTP tokens for automated or transactional mail where end-to-end encryption is not required.",
    security_description: "Privacy and security preferences",
    notifications: "Notifications",
    notifications_denied_help:
      "Notifications are blocked by your browser. Enable them in your browser site settings to turn them on.",
    preferences: "Preferences",
    compose: "Compose",
    templates: "Templates",
    feedback: "Feedback",
    feedback_description: "Let us know how we can improve",
    language: "Language",
    language_description: "Choose your preferred language",
    theme: "Theme",
    theme_description: "Select your preferred color scheme",
    theme_light: "Light",
    theme_dark: "Dark",
    theme_system: "System",
    theme_sync_across_devices: "Sync theme across devices",
    theme_sync_across_devices_description:
      "Turn this off to keep a separate theme on this device.",
    hide_scrollbars: "Hide scroll bars",
    hide_scrollbars_description:
      "Hides scroll bars on all your devices. You can still scroll through lists and messages.",
    color_theme: "Color theme",
    color_theme_description: "Choose a preset color palette for the app",
    color_theme_default: "Default",
    color_theme_purple: "Purple",
    color_theme_green: "Green",
    color_theme_rose: "Rose",
    color_theme_orange: "Orange",
    color_theme_teal: "Teal",
    color_theme_indigo: "Indigo",
    color_theme_amber: "Amber",
    color_theme_cyan: "Cyan",
    color_theme_slate: "Slate",
    color_theme_aster_blue: "Aster Blue",
    color_theme_lime: "Lime",
    color_theme_fuchsia: "Fuchsia",
    color_theme_emerald: "Emerald",
    color_theme_pink: "Pink",
    color_theme_black: "Black",
    custom_theme_title: "Custom theme",
    custom_theme_description:
      "Build your own color palette, stored on your device",
    custom_theme_colors_title: "Theme colors",
    custom_theme_color_label: "Base color",
    language_format_title: "Language & format",
    custom_theme_active: "Currently applied",
    custom_theme_inactive: "Pick a color to apply your custom theme",
    custom_theme_role_accent: "Accent",
    custom_theme_role_accent_hover: "Accent (hover)",
    custom_theme_role_background: "Background",
    custom_theme_role_background_secondary: "Background (secondary)",
    custom_theme_role_sidebar: "Sidebar",
    custom_theme_role_text: "Text",
    custom_theme_role_text_secondary: "Text (secondary)",
    custom_theme_role_border: "Border",
    custom_theme_reset_role: "Reset to automatic",
    custom_theme_reset_all: "Reset all to automatic",
    font_choice_title: "Font",
    font_choice_description: "Choose the font used across the app",
    font_option_default: "Aster default",
    font_option_system: "System UI",
    writing_font_title: "Writing font",
    writing_font_description:
      "Font you see while writing an email. It does not change what recipients see.",
    email_font_choice_title: "Email font",
    email_font_choice_description: "Font used when reading emails",
    email_font_option_match_app: "Match app font",
    email_address: "Email address",
    email_address_description: "Your primary email address",
    badges_title: "Badges",
    badges_description: "Show off badges you've earned.",
    badges_description_full:
      "Badges earned on your account are displayed on your profile and optionally in emails.",
    display_name: "Display name",
    display_name_description: "Name shown to recipients",
    signature: "Signature",
    signature_description: "Email signature settings",
    signature_disabled: "Disabled",
    signature_enabled: "Enabled",
    signature_custom: "Custom",
    custom_signature: "Custom signature",
    time_zone: "Time zone",
    time_zone_description:
      "Time zone used to display email times on all your devices",
    time_zone_auto: "Automatic (device time zone)",
    time_zone_search_placeholder: "Search for a city or region",
    time_zone_no_results: "No matching time zones",
    time_zone_show_all: "Show all time zones",
    date_format: "Date format",
    date_format_description: "How dates are displayed",
    calendar_invitations: "Calendar invitations",
    calendar_invitations_description:
      "Choose when an invitation is added to your calendar",
    calendar_invitations_when_responding: "When you respond",
    calendar_invitations_on_open: "When you open the invitation",
    week_starts_on: "First day of the week",
    week_starts_on_description:
      "Choose the day that starts the week in date pickers and in Aster Calendar",
    density: "Density",
    density_description: "Adjust the spacing of items",
    density_comfortable: "Comfortable",
    density_compact: "Compact",
    auto_save_drafts: "Auto-save drafts",
    auto_save_drafts_description: "Automatically save drafts while composing",
    desktop_notifications: "Desktop notifications",
    desktop_notifications_description: "Receive notifications for new emails",
    email_notifications: "Email notifications",
    email_notifications_description: "Receive email summaries",
    sound: "Sound",
    sound_description: "Play sound for new emails",
    two_factor_auth: "Two-factor authentication",
    two_factor_auth_description: "Add an extra layer of security",
    security_keys: "Security keys",
    security_keys_description:
      "Use hardware security keys or passkeys to sign in",
    add_security_key: "Add security key",
    no_security_keys: "No security keys registered",
    security_keys_desktop_note:
      "Security keys can be added in the Aster web app at app.astermail.org. You can still view and remove existing keys here.",
    passkeys_desktop_note:
      "Passkeys can be added in the Aster web app at app.astermail.org. You can still view and remove existing passkeys here.",
    passkeys_open_in_browser: "Open in browser",
    security_key_registered: "Security key registered",
    security_key_removed: "Security key removed",
    name_your_key: "Name your security key",
    key_name_placeholder: "e.g. YubiKey 5, MacBook Touch ID",
    registered: "Registered",
    last_used: "Last used",
    never_used: "Never used",
    remove_key: "Remove key",
    confirm_remove_key: "Remove this security key?",
    app_lock_pin: "PIN app lock",
    app_lock_pin_description:
      "Asks for a PIN before showing Aster Mail in this browser. It hides your mail from other people who use this device, but it doesn't encrypt the data stored here.",
    app_lock_choose_digits: "Choose PIN length",
    app_lock_digits_4: "4 digits",
    app_lock_digits_6: "6 digits",
    app_lock_digits_8: "8 digits",
    app_lock_set_pin: "Set PIN",
    app_lock_confirm_pin: "Confirm PIN",
    app_lock_pin_mismatch: "PINs do not match. Try again.",
    app_lock_enabled_toast: "App lock enabled",
    app_lock_disabled_toast: "App lock disabled",
    app_lock_change_pin: "Change PIN",
    app_lock_enter_to_disable: "Enter your PIN to disable app lock",
    app_lock_enter_to_change: "Enter your current PIN to continue",
    app_lock_wrong_pin: "Incorrect PIN",
    app_lock_attempts_remaining: "{{count}} attempts remaining",
    app_lock_locked_out_for: "Too many attempts. Try again in {{s}}s.",
    app_lock_choose_mode: "Choose lock type",
    app_lock_mode_numeric: "Numeric PIN",
    app_lock_mode_numeric_desc: "Use a number code",
    app_lock_mode_text: "Text passphrase",
    app_lock_mode_text_desc: "Use a custom passphrase",
    app_lock_set_passphrase: "Set passphrase",
    app_lock_confirm_passphrase: "Confirm passphrase",
    app_lock_text_placeholder: "Enter passphrase",
    app_lock_passphrase_mismatch: "Passphrases do not match. Try again.",
    app_lock_passphrase_too_short: "Passphrase must be at least 4 characters",
    duress_pin: "Duress PIN",
    duress_pin_description:
      "A hidden PIN that erases local data instead of unlocking",
    duress_pin_setup: "Set up",
    duress_pin_change: "Change duress PIN",
    duress_pin_remove: "Remove",
    duress_pin_verify_identity: "Verify your identity",
    duress_pin_verify_identity_desc:
      "Enter your account password to set up a duress PIN.",
    duress_pin_verify_identity_totp_desc:
      "Enter your account password and 2FA code.",
    duress_pin_password_label: "Account password",
    duress_pin_totp_label: "2FA code",
    duress_pin_set: "Set duress PIN",
    duress_pin_confirm: "Confirm duress PIN",
    duress_pin_enabled_toast: "Duress PIN set",
    duress_pin_disabled_toast: "Duress PIN removed",
    duress_pin_cleared_length_change:
      "Your duress PIN was removed because the lock format changed. Set it up again.",
    duress_pin_changed_toast: "Duress PIN updated",
    duress_pin_matches_regular: "Duress PIN cannot match your regular PIN",
    duress_pin_enter_to_remove: "Enter your duress PIN to remove it",
    duress_pin_invalid_credentials: "Incorrect password or 2FA code",
    duress_pin_how_it_works: "How your duress PIN works",
    duress_pin_how_it_works_body:
      "If you enter this PIN on the lock screen, Aster Mail immediately erases all locally stored data from this device and signs you out. Your account isn't deleted. Your encrypted mail and data stay on Aster's servers, and you can restore them by signing in again.",
    duress_pin_confirm_setup: "Set up duress PIN",
    vanguard_title: "Aster Vanguard",
    vanguard_description:
      "Advanced protection for journalists, activists, and high-risk accounts.",
    vanguard_info:
      "Aster Vanguard adds extra protection for journalists, activists, lawyers, and anyone at higher risk. It includes a PIN app lock and Lockdown Mode.",
    vanguard_active: "Vanguard active",
    vanguard_learn_more: "Learn more",
    vanguard_enable: "Enable Vanguard",
    vanguard_disable: "Disable Vanguard",
    vanguard_requires_nova: "Nova+",
    vanguard_upgrade_cta: "Upgrade to Nova+",
    vanguard_what_you_get: "What you get:",
    vanguard_feature_app_lock: "PIN app lock",
    vanguard_feature_app_lock_desc:
      "Lock the app with a PIN when you step away",
    vanguard_feature_enhanced_monitoring: "Enhanced security monitoring",
    vanguard_feature_enhanced_monitoring_desc:
      "Additional protections for your account",
    vanguard_confirm_disable_title: "Disable Aster Vanguard?",
    vanguard_confirm_disable_desc:
      "Your PIN app lock is removed and the other Vanguard protections turn off. You can turn Vanguard on again at any time.",
    vanguard_enabled_toast: "Aster Vanguard enabled",
    vanguard_disabled_toast: "Aster Vanguard disabled",
    lockdown_title: "Lockdown Mode",
    lockdown_description:
      "Blocks external content, hides notification previews, pauses real-time sync, and keeps links from opening. You can still copy links.",
    lockdown_active: "Lockdown active",
    lockdown_enable: "Enable Lockdown Mode",
    lockdown_disable: "Disable Lockdown Mode",
    lockdown_enabled_toast: "Lockdown Mode enabled",
    lockdown_disabled_toast: "Lockdown Mode disabled",
    lockdown_confirm_disable_title: "Disable Lockdown Mode?",
    lockdown_confirm_disable_desc:
      "External content, links, and notification previews work again. You can turn Lockdown Mode on again at any time.",
    lockdown_notification_generic: "New message",
    lockdown_content_blocked_note: "Lockdown Mode active",
    lockdown_link_warning_title: "Opening external link",
    lockdown_link_warning_body: "This will reveal your IP address to:",
    lockdown_info:
      "Lockdown Mode keeps the mail you read from contacting other servers. External images, fonts, and styles don't load, notifications don't show message content, and real-time sync is paused. Links don't open, but you can copy them.",
    lockdown_badge: "Lockdown",
    lockdown_must_disable_first:
      "To turn off Vanguard, first turn off Lockdown Mode.",
    encryption_keys: "Encryption keys",
    encryption_keys_description:
      "Your encryption keys are stored securely in memory",
    no_encryption_key: "No encryption key",
    encryption_key_load_failed:
      "Couldn't load your encryption key. Check your connection and try again.",
    no_encryption_key_description:
      "Your encryption key will be generated automatically",
    end_to_end_encryption: "End-to-end encryption",
    always_on: "Always on",
    your_encryption_key: "OpenPGP key",
    key_fingerprint: "Verification code",
    external_key_title: "Your own OpenPGP key",
    external_key_description:
      "Import a key you already use in other apps. Aster Mail uses it to read mail encrypted to that key, and when you publish it, people outside Aster can find it.",
    external_key_none: "You haven't imported a key.",
    external_key_import: "Import key",
    external_key_import_title: "Import your OpenPGP key",
    external_key_import_description:
      "Choose the file that contains your private key. Aster Mail encrypts the key with your account keys before it leaves this device.",
    external_key_file_label: "Key file",
    external_key_choose_file: "Choose file",
    external_key_passphrase_label: "Key passphrase",
    external_key_passphrase_hint:
      "If your key has a passphrase, enter it here. Aster Mail doesn't store it.",
    external_key_check: "Continue",
    external_key_review_title: "Review your key",
    external_key_review_description:
      "Check these details before you import the key.",
    external_key_algorithm: "Algorithm",
    external_key_expiry: "Expires",
    external_key_never_expires: "Never expires",
    external_key_expires_on: "Expires {{date}}",
    external_key_expires_soon:
      "This key expires on {{date}}. To keep receiving encrypted mail, extend the expiry in the app where you created the key, then replace it here.",
    external_key_expires_soon_short: "Expires soon",
    external_key_warning_rsa_2048:
      "This key uses 2048-bit RSA, which is below current recommendations. Consider creating a stronger key.",
    external_key_changes_title: "Aster Mail makes these changes to the key:",
    external_key_change_preferences:
      "Updates the algorithm preferences so senders use strong encryption.",
    external_key_change_user_id: "Adds {{address}} to the key.",
    external_key_change_attributes: "Removes photos attached to the key.",
    external_key_change_certifications: "Removes signatures from other people.",
    external_key_change_user_ids_removed:
      "Removes expired or revoked identities.",
    external_key_change_subkeys_removed: "Removes subkeys that aren't valid.",
    external_key_replace_warning:
      "Replacing the key deletes your current one. Mail encrypted to the old key becomes unreadable on every device.",
    external_key_imported: "Key imported",
    external_key_your_key: "Imported key",
    external_key_published: "Published",
    external_key_not_published: "Not published",
    external_key_publish_label: "Publish for external senders",
    external_key_publish_description:
      "People outside Aster who look up {{address}} find this key and use it to encrypt mail to you.",
    external_key_stop_publishing: "Stop publishing",
    external_key_published_toast: "Key published",
    external_key_unpublished_toast: "Key no longer published",
    external_key_replace: "Replace key",
    external_key_delete: "Delete key",
    external_key_delete_title: "Delete your imported key?",
    external_key_delete_message:
      "Mail that outside senders encrypted to this key becomes unreadable on every device. You can't undo this.",
    external_key_deleted_toast: "Key deleted",
    external_key_devices_not_ready:
      "Some of your devices can't use this key yet. Update Aster Mail on these devices, then try again.",
    external_key_device_row: "{{platform}}, last active {{date}}",
    external_key_needs_reimport:
      "Aster Mail can't open your imported key on this device. To keep reading mail encrypted to it, import the key again.",
    external_key_needs_upgrade:
      "To import your own key, change your password first. Changing it upgrades your account to the key format this feature needs.",
    external_key_open_password_settings: "Open password settings",
    external_key_export_public: "Export public key",
    external_key_device_android: "Android",
    external_key_device_ios: "iOS",
    external_key_device_desktop: "Desktop app",
    external_key_device_web: "Web",
    external_key_device_bridge: "Aster Bridge",
    external_key_device_other: "Other device",
    external_key_uid_mismatch:
      "This key doesn't include {{address}}, so it isn't published. To publish it, add a user ID with this address in the app where you created the key, then import the key again.",
    external_key_error_unreadable:
      "Aster Mail can't read this file. Choose a file that contains an OpenPGP private key.",
    external_key_error_read_file: "Aster Mail can't open this file. Try again.",
    external_key_error_not_private:
      "This file contains a public key. Choose the file that contains your private key.",
    external_key_error_unsupported_version:
      "Aster Mail doesn't support this key version. Use a version 4 key.",
    external_key_error_unsupported_algorithm:
      "Aster Mail supports RSA and Curve25519 keys. This key uses another algorithm.",
    external_key_error_weak_rsa:
      "This RSA key is shorter than 2048 bits. Use a stronger key.",
    external_key_error_stub_key:
      "This key doesn't contain all of its private parts. If you keep it on a smart card, export a full copy instead.",
    external_key_error_passphrase_required:
      "This key has a passphrase. Enter it to continue.",
    external_key_error_wrong_passphrase: "The passphrase is incorrect.",
    external_key_error_expired:
      "This key has expired. Extend its expiry in the app where you created it, then import it again.",
    external_key_error_revoked: "This key is revoked, so you can't import it.",
    external_key_revocation_saved:
      "Revocation saved. Your key is no longer published.",
    external_key_error_invalid_signature:
      "This key has an invalid self-signature.",
    external_key_error_weak_signature:
      "This key is signed with a weak hash algorithm. Sign it again with SHA-256 or stronger.",
    external_key_error_no_encryption_subkey:
      "This key has no subkey that can encrypt mail.",
    external_key_error_fingerprint_changed:
      "Aster Mail can't prepare this key without changing its fingerprint. Try another key.",
    external_key_error_exists:
      "You already have an imported key. To use a different one, replace it.",
    external_key_error_generic: "Something went wrong. Try again.",
    key_publish_step_up_title: "Confirm your password",
    key_publish_step_up_renewal_description:
      "Your encryption key was renewed. To publish the new key so people can send you encrypted mail, enter your password.",
    key_publish_step_up_external_description:
      "To publish your key so people can find it, enter your password.",
    key_publish_step_up_repair_description:
      "To update your account identity key and finish the key refresh, enter your password.",
    protection_change_step_up_description:
      "To make this change, confirm your password.",
    key_publish_step_up_confirm: "Publish key",
    external_key_error_step_up:
      "To publish your key, confirm your password and try again.",
    external_key_error_file_too_large:
      "This file is larger than 1 MB. Choose the file that contains only your key.",
    external_key_error_rsa_too_large:
      "This RSA key is longer than 4096 bits. Aster Mail supports RSA keys up to 4096 bits.",
    external_key_error_invalid_key_material:
      "The private part of this key doesn't match its public part, so the file might be damaged. Export a new copy of the key and try again.",
    external_key_error_no_user_id:
      "This key has no valid user ID. Add one in the app where you created the key, then import it again.",
    external_key_error_aster_key:
      "This is a key that Aster Mail created for your account. Import a key that you created in another app.",
    external_key_error_bad_challenge:
      "The verification request expired. Try again.",
    external_key_error_bad_signature:
      "Aster Mail couldn't verify that this key belongs to you. Check that you chose the right key file, then try again.",
    external_key_error_not_available:
      "Importing your own key isn't available for your account.",
    external_key_error_account_changed:
      "You switched accounts while the key was saving. Switch back to the account you want to use, then try again.",
    external_key_error_key_changed:
      "Your imported key changed on another device. Close this window and try again.",
    external_key_error_stop_publishing:
      "Aster Mail couldn't stop publishing your key. Try again.",
    external_key_revocation_confirm_title: "Save the revoked key?",
    external_key_revocation_confirm_message:
      "This file revokes your imported key. When you save it, Aster Mail stops publishing the key, and people can't use it to encrypt new mail to you. You can still read mail you already received.",
    external_key_revocation_confirm: "Save revocation",
    external_key_loading: "Loading your key settings",
    external_key_expired_short: "Expired",
    info_fingerprint_title: "What's this code?",
    info_fingerprint_description:
      "A short code created from your encryption key. If someone you email compares it with the code on their end and it matches, you can both be sure your messages are private and haven't been tampered with.",
    info_active_key_title: "Active key",
    info_active_key_description:
      "Aster uses this key to encrypt and sign your email. Keys you used before stay saved, so you can still read older messages.",
    copy_fingerprint: "Copy verification code",
    copy_public_key: "Copy public key",
    view_public_key: "View public key",
    failed_download_codes: "Couldn't download recovery codes. Try again.",
    export_keys: "Export keys & recovery codes",
    recovery_codes: "Recovery codes",
    changes_saved_automatically: "Changes are saved automatically",
    reset: "Reset",
    behavior: "Behavior",
    behavior_description: "Customize how the app behaves",
    developer: "Developer",
    developer_description: "Development tools and debugging information",
    updates: "Updates",
    updates_description:
      "Check for application updates and configure auto-update",
    updates_check_now: "Check for updates",
    updates_checking: "Checking for updates...",
    updates_up_to_date: "You're on the latest version",
    updates_check_failed: "Couldn't check for updates. Try again in a moment.",
    updates_install_failed:
      "Couldn't install the update. Try again, or download the latest version from astermail.org/download.",
    updates_available: "Update available: {{version}}",
    updates_current_version: "Current version: {{version}}",
    updates_install_and_restart: "Install and restart",
    updates_installing: "Downloading update... {{percent}}%",
    updates_downloading: "Downloading update...",
    updates_last_checked: "Last checked {{when}}",
    updates_never_checked: "Never checked",
    updates_auto_label: "Check for updates automatically",
    updates_auto_description:
      "Aster Mail looks for new versions and tells you when one is ready to install.",
    updates_release_notes: "Release notes",
    updates_banner_title: "Aster Mail {{version}} is available",
    updates_banner_action: "Install now",
    updates_unsupported:
      "Updates are managed by your operating system or browser",
    updates_dismiss: "Later",
    updates_card_preparing: "Preparing update",
    updates_card_preparing_detail: "Starting the download",
    updates_card_downloading: "Downloading Aster Mail {{version}}",
    updates_card_size: "{{downloaded}} of {{total}}",
    updates_card_installing: "Installing update",
    updates_card_installing_detail: "Aster Mail restarts in a moment.",
    updates_card_failed: "Couldn't install the update",
    updates_card_failed_detail: "Check your connection and try again.",
    updates_card_available_detail: "Aster Mail restarts to finish installing.",
    updates_time_left_moment: "Almost done",
    updates_time_left_seconds: "About {{seconds}} sec left",
    updates_time_left_minutes: "About {{minutes}} min left",
    updates_try_again: "Try again",
    updates_whats_new: "What's new",
    billing: "Billing",
    billing_description: "Manage your subscription and payment methods",
    undo_send: "Undo send",
    undo_send_description:
      "Set a delay before email is sent so you can undo it",
    blocked: "Blocked",
    blocked_description: "Manage blocked senders",
    accessibility: "Accessibility",
    encryption: "Encryption",
    aliases_and_domains: "Aliases & domains",
    ghost_aliases: "Ghost aliases",
    snooze: "Snooze",
    mail_management: "Mail management",
    change_appearance: "Change the appearance of Aster",
    encryption_banner_title: "Aster Encryption",
    encryption_pq_heading: "Post-quantum protection",
    encryption_pq_detail:
      "When both Aster accounts have compatible keys, the app combines classical key agreement with ML-KEM-768 and derives a shared secret using HKDF-SHA-256. This helps protect messages against future quantum attacks.",
    encryption_pq_compatibility:
      "Standard OpenPGP remains available for compatible recipients outside Aster. Post-quantum protection requires compatible recipient keys.",
    encryption_banner_subtitle:
      "Your stored mail is encrypted with keys only you can unlock. Messages between Aster users are end-to-end encrypted on your device before sending.",
    encryption_banner_you: "You",
    encryption_banner_recipient: "Recipient",
    security_settings: "Security settings",
    login_alerts_sessions_title: "Sign-in alerts & sessions",
    manage_security_description:
      "Manage your account security and authentication preferences",
    session_timeout: "Session timeout",
    session_timeout_disabled: "Session timeout is disabled",
    timeout_duration: "Timeout duration",
    timeout_logout_description:
      "After this period of inactivity, you're signed out and need to sign in again.",
    login_alerts: "Sign-in alerts",
    login_alerts_description: "Get notified of new sign-ins to your account",
    recent_sign_ins: "Recent sign-ins",
    no_sign_in_history: "No sign-in history yet",
    external_link_warnings: "External link warnings",
    unsubscribe_confirm: "Unsubscribe confirmation",
    unsubscribe_confirm_enabled:
      "Confirm before opening a sender's unsubscribe page",
    unsubscribe_confirm_disabled: "Unsubscribe pages open without confirmation",
    external_link_warning_enabled:
      "Show a warning before opening external links in emails",
    external_link_warning_disabled: "Links open directly without confirmation",
    ipfs_attachment_storage: "IPFS attachment storage",
    ipfs_enabled_description:
      "Attachments are stored in Aster's private IPFS store",
    ipfs_disabled_description:
      "Store attachments in Aster's private IPFS store",
    storage_format_title: "Storage format",
    storage_format_description:
      "Choose where your encrypted files and static content are stored.",
    storage_format_aster_server: "Aster server",
    storage_format_decentralized_ipfs: "Private IPFS",
    storage_format_ipfs_confirm_title: "Switch to IPFS storage",
    storage_format_ipfs_confirm_description:
      "Are you sure you want to switch to end-to-end encrypted IPFS?",
    storage_format_ipfs_hint:
      "Private IPFS stores your encrypted files by content hash on Aster's own servers. It isn't connected to the public IPFS network, and only your keys can decrypt your files.",
    forward_secrecy: "Forward secrecy",
    forward_secrecy_disable_title: "Turn off forward secrecy?",
    forward_secrecy_disable_message:
      "New messages stop using rotating keys, so a key that leaks later can unlock more of your mail. You can turn it back on at any time.",
    login_alerts_disable_title: "Turn off sign-in alerts?",
    login_alerts_disable_message:
      "You stop getting an email when a new device signs in to your account.",
    turn_off_action: "Turn off",
    forward_secrecy_enabled_description: "Keys rotate {{frequency}}",
    forward_secrecy_disabled_description:
      "Automatically rotate encryption keys for enhanced security",
    forward_secrecy_setup_failed:
      "Couldn't turn on forward secrecy. Check your connection and try again.",
    current_key_status: "Current key status",
    age: "Age",
    fingerprint: "Fingerprint",
    pgp_key_checking: "Checking for a PGP key...",
    pgp_key_found: "PGP key found",
    pgp_key_not_found: "No PGP key on file",
    pgp_key_discovered_via: "Discovered via {source}",
    key_rotation_interval: "Key rotation interval",
    key_history_limit: "Key history limit",
    key_history_description:
      "Old keys are kept to decrypt older emails. Set to unlimited for full history.",
    rotate_keys_now: "Rotate keys now",
    rotate_keys_description:
      "Replace your current key with a new one. You can still read older email.",
    rotate_keys_button: "Rotate",
    password: "Password",
    change_password: "Change password",
    change_password_description: "Change your account password",
    password_last_updated: "Last updated {{date}}.",
    current_password: "Current password",
    new_password: "New password",
    confirm_new_password: "Confirm new password",
    enter_current_password: "Enter current password",
    enter_new_password: "Enter new password",
    confirm_new_password_placeholder: "Confirm new password",
    passwords_do_not_match: "Passwords do not match",
    password_min_length: "Password must be at least 8 characters",
    password_max_length: "Password must be less than 128 characters",
    user_not_found: "User not found",
    session_expired_sign_in: "Your session expired. Sign in again.",
    current_password_incorrect: "Current password is incorrect",
    failed_change_password: "Couldn't change your password. Try again.",
    plan_badge_star: "Star",
    plan_badge_nova: "Nova",
    plan_badge_supernova: "Supernova",
    plan_badge_aria: "{{plan}} subscriber",
    plan_badge_thanks: "Thank you for being a {{plan}} subscriber.",
    alias_reencrypt_failed:
      "Couldn't safely re-encrypt one of your aliases, so your password didn't change. Remove the affected alias and try again, or contact support.",
    contact_reencrypt_failed:
      "Couldn't safely re-encrypt one of your contacts, so your password didn't change. Remove the affected contact and try again, or contact support.",
    password_change_client_upgrade_required:
      "This version of Aster Mail can't change your password. Update to the latest version, then try again.",
    password_change_reencryption_incomplete:
      "Some of your aliases didn't finish re-encrypting, so your password didn't change. Try again, and contact support if this keeps happening.",
    password_change_fingerprint_mismatch:
      "This session started on a different network or browser, so Aster Mail didn't change your password. To change it, sign out, sign back in, and try again.",
    password_change_identity_continuity_required:
      "Aster Mail didn't change your password because the change would remove encryption keys your older messages need. To try again, sign out, sign back in, and change your password.",
    password_change_data_not_carried:
      "Aster Mail didn't change your password because some of your encrypted data could not be carried over to it. Nothing was lost. To try again, sign out, sign back in, and change your password.",
    password_change_vault_changed:
      "Your encryption keys changed on another device while you were changing your password, so Aster Mail didn't change it. Try again.",
    password_change_code_hint:
      "Optional. On an approved Guard device, a code from your authenticator app applies the change right away instead of holding it.",
    password_change_vault_out_of_date:
      "Your password was changed on another device, so this session is out of date. To change your password, sign out and sign back in with your current password.",
    update_password: "Update password",
    updating: "Updating...",
    password_change_encrypted_data_warning:
      "Your labels, signatures, and templates are re-encrypted when you change your password. If your connection drops during this, that data cannot be recovered.",
    password_change_background_reencrypt_failed:
      "Your password changed, but some of your sent mail and settings did not finish re-encrypting. Contact support if any mail or settings look unreadable.",
    previous_password: "Previous password",
    password_change_sent_mail_locked:
      "Your password changed. {{count}} sent emails were encrypted with an earlier password and did not update. To unlock them, select Recover data in the banner at the top of your inbox.",
    password_changed_signing_out: "Password changed. Signing you out...",
    password_changed_success: "Password changed",
    session_security: "Session security",
    browsers_and_devices: "Browsers and devices",
    session_privacy_description:
      "For your privacy, we don't track session details or device information",
    sign_out_everywhere: "Sign out everywhere else",
    signing_out: "Signing out...",
    sign_out_description:
      "This will sign you out of all other devices and browsers",
    sign_out_everywhere_confirm:
      "Sign out everywhere else? This ends all other active sessions.",
    sign_out_everywhere_success: "Signed out of {{count}} other session(s)",
    failed_sign_out: "Couldn't sign out other sessions. Try again.",
    active_now: "Active now",
    minutes_ago: "{{count}} minutes ago",
    minutes_ago_one: "{{count}} minute ago",
    hours_ago: "{{count}} hours ago",
    hours_ago_one: "{{count}} hour ago",
    days_ago: "{{count}} days ago",
    days_ago_one: "{{count}} day ago",
    this_device: "This device",
    signed_in_date: "Signed in {{date}}",
    sign_out: "Sign out",
    sign_out_all_other: "Sign out all other sessions",
    sign_out_session_confirm: "Sign out this session?",
    no_active_sessions: "No active sessions found",
    trusted_2fa_title: "Trusted 2FA devices",
    trusted_2fa_description:
      "Devices you marked as trusted skip the 2FA prompt for 30 days. A password change instantly invalidates every trusted device.",
    trusted_2fa_empty: "No trusted devices.",
    trusted_2fa_revoke: "Revoke",
    trusted_2fa_revoke_all: "Revoke all trusted devices",
    trusted_2fa_revoke_confirm:
      "This device will need a verification code the next time you sign in.",
    trusted_2fa_revoke_all_confirm:
      "Every trusted device will need a verification code the next time it signs in.",
    trusted_2fa_revoked_toast: "Trusted device revoked",
    trusted_2fa_revoked_all_toast: "All trusted devices revoked",
    trusted_2fa_last_used: "Last used {{when}}",
    trusted_2fa_expires: "Expires {{when}}",
    failed_load_sessions: "Couldn't load sessions. Try again.",
    failed_load_security_status:
      "Couldn't load your security settings. Try again.",
    load_more_sessions: "Load {{count}} more sessions",
    load_more_sessions_one: "Load {{count}} more session",
    two_fa_enabled: "Enabled ({{count}} backup codes remaining)",
    two_fa_enabled_one: "Enabled ({{count}} backup code remaining)",
    two_fa_add_security: "Add an extra layer of security with 2FA",
    basics_section_title: "Basics",
    two_step_verification: "Two-step verification",
    two_step_verification_description:
      "We recommend requiring a verification code in addition to your password.",
    authenticator_app: "2FA authenticator",
    enable_2fa: "Enable 2FA",
    setup_2fa: "Set up",
    notifications_configure: "Configure how and when you receive notifications",
    notifications_enabled: "Notifications enabled",
    notifications_blocked: "Notifications blocked",
    notifications_not_supported: "Not supported",
    permission_required: "Permission required",
    notifications_enabled_description:
      "You'll receive desktop notifications for new emails",
    notifications_blocked_description:
      "Enable notifications in your browser settings",
    notifications_unsupported_description:
      "Your browser doesn't support notifications",
    permission_required_description:
      "Grant permission to receive notifications",
    channels: "Channels",
    desktop: "Desktop",
    show_desktop_notifications: "Show desktop notifications",
    blocked_by_browser: "Blocked by browser",
    blocked_by_os: "Enable in system notification settings",
    open_system_notification_settings: "Open settings",
    sound_new_notifications: "Play sound for new notifications",
    badge_count_setting: "Unread badge",
    badge_count_setting_description: "Show the unread count on the app icon",
    push: "Push",
    push_subscribe_failed:
      "Notifications are on, but background delivery couldn't be set up. You get notifications only while Aster Mail is open.",
    push_notifications_description: "Receive push notifications on mobile",
    events: "Events",
    new_emails: "New emails",
    new_email_description: "When you receive a new email",
    replies: "Replies",
    replies_description: "When someone replies to your email",
    product_updates: "Product updates",
    product_updates_description:
      "Get a message when Aster releases a notable update",
    product_updates_info:
      "Security and policy announcements always arrive, even when this is off. Aster doesn't record whether you open or click these messages.",
    product_updates_turned_off:
      "Product updates are off. You can turn them back on here.",
    product_updates_save_failed:
      "Your product updates setting didn't save. Try again.",
    special_offers: "Special offers",
    special_offers_description:
      "Show occasional discounted plan offers in the app. When this is off, you don't see offers and aren't counted in offer results.",
    special_offers_save_failed:
      "Your special offers setting didn't save. Try again.",
    toast_position: "Notification position",
    toast_position_description: "Where notification popups appear on screen",
    toast_position_top: "Top",
    toast_position_top_right: "Top right",
    toast_position_middle: "Middle",
    toast_position_bottom_right: "Bottom right",
    toast_position_top_left: "Top left",
    toast_position_bottom_left: "Bottom left",
    toast_duration: "Notification duration",
    toast_duration_description: "How long notification popups stay on screen",
    toast_duration_default: "Default (2s)",
    toast_duration_long: "Long (5s)",
    toast_duration_longer: "Longer (10s)",
    toast_duration_longest: "Longest (20s)",
    notification_content: "Show",
    notification_content_description:
      "Choose what new email notifications reveal",
    notification_content_full: "Sender and subject",
    notification_content_sender: "Sender only",
    notification_content_hidden: "No sender or subject",
    send_test_notification: "Send test notification",
    test_notification_blocked: "Enable desktop notifications to test them.",
    choose_notification_events: "Choose which events trigger notifications",
    quiet_hours: "Quiet hours",
    enable_quiet_hours: "Enable quiet hours",
    mute_notifications_description: "Mute notifications during set times",
    quiet_hours_schedule: "Schedule",
    quiet_hours_schedule_description:
      "Set the start and end times for quiet hours",
    from: "From",
    to: "To",
    behavior_shortcuts: "Behavior & shortcuts",
    reading_and_conversations: "Reading & conversations",
    composing_and_replies: "Composing & replies",
    conversation_order: "Conversation order",
    conversation_order_description:
      "Order of messages in a conversation thread",
    oldest_first: "Oldest first",
    newest_first: "Newest first",
    mark_as_read: "Mark as read",
    mark_as_read_description: "When to mark emails as read",
    emails_per_page: "Emails per page",
    emails_per_page_description:
      "Number of emails shown per page in Inbox, Archive, and other folders",
    continuous_scrolling: "Continuous scrolling",
    continuous_scrolling_description:
      "Load more emails as you scroll instead of showing them in pages",
    immediately: "Immediately",
    after_1_second: "After 1 second",
    after_3_seconds: "After 3 seconds",
    never_manual: "Never (manual only)",
    auto_advance: "After archiving or deleting",
    auto_advance_description:
      "Which email to open after you archive or delete the one you're reading",
    reactions_enabled: "Reactions",
    reactions_enabled_description:
      "Allow reacting to messages with emoji and show reactions from others",
    auto_advance_next: "Go to next email",
    auto_advance_previous: "Go to previous email",
    auto_advance_back: "Return to email list",
    reading_pane_position: "Reading pane position",
    reading_pane_description: "Where to show the email preview",
    right_side: "Right side",
    bottom: "Bottom",
    hidden_click_to_open: "Hidden (click to open)",
    default_reply: "Default reply",
    default_reply_description: "Default action when replying to emails",
    reply_to_sender: "Reply to sender",
    reply_to_all: "Reply to all",
    conversation_grouping: "Conversation grouping",
    conversation_grouping_description:
      "Group emails in the same conversation together",
    inbox_categories: "Inbox categories",
    inbox_categories_short: "Sort your inbox into tabs",
    inbox_categories_description:
      "Sorts your inbox into tabs such as Deals, Social, and Notifications. Sorting happens privately on your device - categories are never sent to the server.",
    categories_title: "Categories",
    categories_description:
      "Choose which category tabs appear in your inbox and create your own. All sorting happens locally on your device.",
    category_forums: "Discussions",
    category_finance: "Finance",
    category_travel: "Travel",
    category_shopping: "Shopping",
    category_info_primary:
      "Everything that doesn't match another category. Always on.",
    category_info_promotions: "Marketing emails, offers, and deals.",
    category_info_social: "Notifications from social networks and communities.",
    category_info_updates:
      "Receipts, confirmations, and service notifications.",
    category_info_forums:
      "Messages from mailing lists, forums, and discussion groups.",
    category_info_finance:
      "Statements, invoices, and alerts from banks and financial services.",
    category_info_travel:
      "Bookings, itineraries, and confirmations from airlines, hotels, and rideshare.",
    category_info_shopping:
      "Order confirmations, shipping updates, and delivery notices.",
    category_info_custom:
      "Emails matching your custom rules for this category.",
    muted_categories: "Muted categories",
    muted_categories_description:
      "Turn on a category to silence its notifications. Muted categories still receive mail and appear in your inbox.",
    muted_categories_empty:
      "Turn on inbox categories to choose which ones to mute.",
    learn_from_moves: "Learn from your moves",
    learn_from_moves_description:
      "When you move an email to a category, you can choose to send future email from that sender there too. Your choices stay encrypted and are never shared with us.",
    forget_learned_senders: "Forget {{count}} learned senders",
    forget_learned_senders_one: "Forget {{count}} learned sender",
    forget_learned_senders_title: "Forget learned senders?",
    forget_learned_senders_description:
      "Email from these senders is sorted automatically again. Email you moved yourself stays where you put it.",
    forget_learned_senders_confirm: "Forget",
    custom_categories_title: "Custom categories",
    custom_categories_tutorial:
      "Make a category of your own. Match mail by sender domain or a subject keyword.",
    custom_category_locked_badge: "Locked",
    add_category: "Add category",
    no_custom_categories: "No custom categories yet.",
    category_name_required: "Enter a name for this category.",
    category_rule_required: "Add at least one domain or keyword to match.",
    template_name_required: "Enter a name for this template.",
    template_content_required: "Add some content for this template.",
    category_domains_invalid:
      "Not valid domains: {{list}}. Use a real domain like example.com.",
    category_keywords_invalid:
      "Not valid keywords: {{list}}. Use plain words only.",
    category_expand: "Expand",
    category_collapse: "Collapse",
    delete_category_title: "Delete category?",
    delete_category_description:
      "This permanently deletes “{{name}}”. You can't undo this.",
    custom_categories_locked: "Sort mail into categories you create.",
    custom_categories_limit_reached:
      "You've reached your plan's custom category limit. Upgrade for more.",
    edit_custom_category: "Edit category",
    new_custom_category: "New category",
    category_name: "Name",
    category_name_placeholder: "e.g. Newsletters",
    category_icon: "Icon",
    category_color: "Color",
    category_color_accent: "Accent",
    category_color_blue: "Blue",
    category_color_green: "Green",
    category_color_amber: "Amber",
    category_color_violet: "Violet",
    category_color_teal: "Teal",
    category_color_cyan: "Cyan",
    category_color_rose: "Rose",
    category_color_pink: "Pink",
    category_color_slate: "Slate",
    category_match_domains: "Match sender domains",
    category_match_domains_placeholder: "example.com, news.example.org",
    category_match_domains_help:
      "Comma-separated list of sender domains. Emails from these domains go into this category.",
    category_match_keywords: "Match subject keywords",
    category_match_keywords_placeholder: "newsletter, digest",
    category_match_keywords_help:
      "Comma-separated words. If any appear in the subject line, the email goes into this category.",
    category_tutorial_text:
      "Tip: a custom category matches when the sender's domain or the subject contains any of your keywords. Custom categories are checked before built-in ones, so they always take priority.",
    conversation_grouping_confirm_title: "Turn off conversation grouping?",
    conversation_grouping_confirm_description:
      "Each email appears as a separate item in your inbox instead of being grouped with its replies. This can make threads harder to follow.",
    show_message_size: "Show message size",
    relative_dates: "Relative dates",
    relative_dates_description:
      "Show Today and Yesterday on recent messages instead of the date",
    info_relative_dates_title: "Relative dates",
    info_relative_dates_description:
      "When this is on, messages from today and yesterday show as Today and Yesterday. Turn it off to always show the date and time a message was sent or received, in the message list, in the message itself, and on printouts.",
    emoji_skin_tone: "Emoji skin tone",
    emoji_skin_tone_description:
      "Skin tone for people and hand emoji in reactions and the emoji picker",
    info_emoji_skin_tone_title: "Emoji skin tone",
    info_emoji_skin_tone_description:
      "Choose the skin tone you want for people and hand emoji. Your choice applies to the emoji picker and to the reactions you send, and it syncs to all your devices. Emoji that have no skin tones stay the same.",
    compose_from_selected_alias: "Compose from selected alias",
    compose_from_selected_alias_description:
      "New messages use the alias you have open in the sidebar as the sender",
    info_compose_from_selected_alias_title: "Compose from selected alias",
    info_compose_from_selected_alias_description:
      "When this is on, a new message that you start while an alias is open in the sidebar is sent from that alias. Replies, forwards, and drafts keep their own sender, and you can still change the From address before you send.",
    show_alias_indicators: "Show alias indicators",
    show_alias_indicators_description:
      "Mark messages that arrived through one of your aliases",
    show_message_size_description:
      "Display the size of each email in the inbox list",
    force_dark_mode_emails: "Force dark mode for emails",
    force_dark_mode_emails_description:
      "Render email content in dark mode while Aster uses the dark theme, overriding the email's original styling",
    translation: "Translation",
    translate_incoming: "Translate incoming mail",
    translate_incoming_description:
      "Translate messages written in other languages on your device.",
    translate_incoming_info:
      "Translation runs entirely on your device using self-hosted models. Nothing you read is ever sent to a translation service.",
    translate_off: "Off",
    translate_ask: "Ask each time",
    translate_always: "Always translate",
    translate_my_languages: "Languages you read",
    translate_my_languages_description:
      "Languages you already read. In Ask mode, Aster won't offer to translate these. To keep a language untouched in Always mode too, add it to Never translate.",
    translate_never_languages: "Never translate",
    translate_never_languages_description:
      "Never translate mail in these languages, in any mode.",
    translate_add_language: "Add language",
    translate_auto_detected: "Auto-detected from your device",
    translate_confirm_title: "Turn on translation?",
    translate_confirm_description:
      "Aster translates mail on your device, so nothing you read is sent to a translation service. The first time you translate from a language, Aster downloads a language pack of 20 to 55 MB and keeps it on this device. You can remove packs at any time.",
    translate_confirm_enable: "Turn on",
    translation_packs: "Downloaded language packs",
    translation_packs_description:
      "Language packs are stored on this device. Remove a pack to free up space. Aster downloads it again the next time you translate that language.",
    translation_packs_empty: "You haven't downloaded any language packs yet.",
    translation_packs_total: "{{size}} used on this device",
    translation_packs_remove: "Remove",
    translation_packs_remove_all: "Remove all",
    translation_packs_unavailable:
      "This browser can't store language packs, so Aster downloads them each time you translate.",

    block_external_content: "Block external content",
    block_external_content_description:
      "Block external content until you choose to load it",
    blocking_mode: "Blocking mode",
    blocking_mode_description: "Choose what type of external content to block",
    trackers_only: "Trackers only",
    images_only: "Images only",
    images_and_trackers: "Images and trackers",
    html_content_section_title: "HTML content",
    html_rendering_mode_label: "Block HTML rendering",
    html_rendering_mode_description:
      "Show incoming emails as plain text to prevent tracking, layout spoofing, and visual phishing",
    prefer_plain_text_label: "Prefer plain text",
    prefer_plain_text_description:
      "When the sender includes a plain text version, open it instead of the HTML version. Emails without one display normally.",
    plain_text_compose_label: "Compose in plain text",
    plain_text_compose_description:
      "New messages, replies, and forwards start in plain text. You can still switch each message from the toolbar.",
    images_section_title: "Images",
    block_remote_images_label: "Block remote images",
    block_remote_images_description:
      "Prevent emails from loading images hosted on external servers",
    remote_image_loading: "Remote image loading",
    remote_image_loading_description:
      "Control when remote images are loaded in emails",
    remote_images_always: "Always load",
    remote_images_ask: "Ask before loading",
    remote_images_never: "Never load",
    image_cache_label: "Keep loaded images on this device",
    image_cache_description:
      "Saves the images you load, encrypted on this device, so opening a message again sends nothing to the sender.",
    image_prefetch_label: "Load images when mail arrives",
    image_prefetch_description:
      "Fetches images through Aster as soon as new mail reaches this device, so senders can't tell when you open it.",
    image_prefetch_unavailable:
      "Available when remote images load automatically and saved images are on.",
    image_cache_clear_label: "Saved images",
    image_cache_clear_description: "Removes every image saved on this device.",
    image_cache_clear_button: "Clear",
    image_cache_cleared: "Saved images cleared",
    tracking_protection_title: "Tracking protection",
    tracking_protection_enabled: "Enable tracking protection",
    tracking_protection_enabled_description:
      "Block tracking elements embedded in emails to protect your privacy",
    block_spy_pixels: "Block spy pixels",
    block_spy_pixels_description:
      "Block invisible tracking pixels that notify senders when you open an email",
    block_tracking_links: "Clean tracking links",
    block_tracking_links_description:
      "Remove tracking parameters from links in emails",
    block_remote_fonts_label: "Block remote fonts",
    block_remote_fonts_description:
      "Prevent emails from loading fonts from external servers",
    block_remote_css_label: "Block remote CSS",
    trusted_image_domains_label: "Trusted image domains",
    trusted_image_domains_description:
      "Images load automatically in verified emails from these domains.",
    trusted_image_domains_empty:
      "You haven't trusted any domains. To add one, open an email with hidden images.",
    trusted_image_domains_full:
      "You can trust up to {{max}} domains. To add another, remove one in Settings.",
    trusted_image_domains_remove: "Remove {{domain}}",
    block_remote_css_description:
      "Prevent emails from loading stylesheets from external servers",
    strip_exif_on_compose_label: "Strip image metadata",
    strip_exif_on_compose_description:
      "Remove EXIF and other metadata from images before sending to protect your location and device information",
    error_reports_title: "Error reports",
    send_error_reports_label: "Send error reports",
    send_error_reports_description:
      "When something fails, Aster Mail sends a short report with an error code, the feature name, the area of the app you were in, the app version, and your platform. Reports never include your messages, contacts, email addresses, or passwords.",
    account_protection_title: "Account protection",
    account_protection_weak: "Weak",
    account_protection_fair: "Fair",
    account_protection_partial: "Partial",
    account_protection_strong: "Strong",
    account_protection_hint_weak:
      "Your account is at risk. Enable more protection options now.",
    account_protection_hint_fair: "Your account needs more protection.",
    account_protection_hint_partial:
      "Enable more options for stronger protection.",
    account_protection_hint_strong: "Your account is well protected.",
    account_security_percent_title: "Your account security is {{percent}}%",
    account_security_review_subtitle:
      "Review your account security settings regularly, and update your password.",
    account_security_dismiss: "Dismiss",
    account_security_review_cta: "Review security",
    account_security_dont_show_again: "Don't show again",
    account_security_hide_title: "Hide the security score?",
    account_security_hide_message:
      "The security score no longer appears in your Security settings.",
    protection_breakdown_title: "Protection breakdown",
    security_center_recommended: "Recommended actions",
    security_center_protected: "Protected",
    security_center_all_clear: "Every protection is turned on.",
    security_center_met_of_total: "{{met}} of {{total}} protections on",
    security_center_account: "Your account",
    security_center_protection_score: "Protection score",
    security_center_encryption_title: "End-to-end encryption",
    security_center_encryption_detail:
      "Your mail, contacts, and files are encrypted on your device before they reach Aster.",
    security_center_identity_key: "Identity key",
    criterion_two_factor: "Two-factor authentication",
    criterion_passkey: "Passkey registered",
    criterion_recovery_codes: "Recovery codes saved",
    criterion_recovery_email: "Verified recovery email",
    criterion_auto_lock: "Auto-lock",
    criterion_login_alerts: "Sign-in alerts",
    criterion_read_receipts_off: "Read receipts off",
    send_read_receipts_label: "Send read receipts",
    send_read_receipts_description:
      "Let senders know when you open their messages.",
    criterion_forward_secrecy: "Forward secrecy",
    action_recommended: "Action recommended",
    two_step_verification_enabled_description:
      "Your account requires a verification code in addition to your password.",
    two_step_verification_security_key_description:
      "On, using a security key or passkey. You confirm each sign-in with your key in addition to your password.",
    two_step_verification_both_description:
      "On, using an authenticator app and a security key. You confirm each sign-in with a code or your key in addition to your password.",
    two_step_verification_recommendation:
      "Turn on two-step verification to keep your account safe even if your password is stolen.",
    no_passkeys_recommendation:
      "Add a passkey for faster, more secure sign-in using your device's biometrics or PIN.",
    password_weak_recommendation:
      "Your password could be stronger. Consider changing it to something longer and more unique.",
    login_alerts_off_recommendation:
      "Turn on sign-in alerts to get notified whenever a new device signs in to your account.",
    enable_undo_send: "Enable undo send",
    sent_mail: "Sent mail",
    save_sent_copies: "Save sent mail",
    save_sent_copies_description:
      "Keep a copy of each message you send in the Sent folder. When this is off, Aster Mail keeps no copy of messages after they're delivered.",
    save_sent_copies_failed:
      "Couldn't update your sent mail setting. Try again.",
    undo_send_delay_description:
      "Delay sending emails so you can undo if needed",
    cancellation_period: "Cancellation period",
    cancellation_period_description:
      "Time window to cancel a sent email ({{min}}-{{max}} seconds)",
    protected_folders: "Protected folders",
    protected_folders_description:
      "Configure how password-protected folders behave",
    folder_lock_mode: "Folder lock mode",
    folder_lock_mode_description: "Choose when protected folders should lock",
    lock_mode_session: "Unlocked for session",
    lock_mode_on_leave: "Lock on leave",
    auto_save_recipients: "Auto-save recent recipients",
    auto_save_recipients_description:
      "Automatically remember email addresses you send to for faster composing",
    auto_save_recipients_to_contacts: "Auto-save recent recipients to contacts",
    auto_save_recipients_to_contacts_description:
      "Automatically add email addresses you send to as contacts",
    disable_recent_recipients_title: "Disable recent recipients?",
    disable_recent_recipients_description:
      "This permanently deletes all saved recent recipients. You can't undo this.",
    disable_and_clear: "Disable & clear data",
    confirmations: "Confirmations",
    confirm_actions_description: "Ask for confirmation before these actions",
    confirm_delete: "Confirm delete",
    confirm_delete_description: "Confirm before moving emails to Trash",
    confirm_permanent_delete: "Confirm permanent delete",
    confirm_permanent_delete_description:
      "Confirm before permanently deleting emails",
    confirm_archive: "Confirm archive",
    confirm_archive_description: "Confirm before archiving emails",
    confirm_spam: "Confirm spam",
    confirm_spam_description: "Confirm before marking emails as spam",
    advanced: "Advanced",
    advanced_description: "Settings for power users",
    developer_mode: "Developer mode",
    developer_mode_description:
      "Show the Developer tab with build info, crypto status, and debug tools",
    launch_at_login: "Open Aster Mail when you sign in",
    launch_at_login_description:
      "Aster Mail starts when you sign in to your computer, so new mail arrives without opening the app first.",
    start_minimized: "Start minimized",
    start_minimized_description:
      "When Aster Mail opens at sign-in, it stays in the background without a window. To open it, click its icon in the notification area or menu bar.",
    launch_at_login_move_to_applications:
      "To open Aster Mail when you sign in, move it to the Applications folder first.",
    launch_at_login_reason:
      "Open Aster Mail when you sign in so new mail arrives in the background.",
    close_to_tray: "Keep running when you close the window",
    close_to_tray_description:
      "Aster Mail stays in the notification area so new mail still arrives. Turn this off to quit when you close the window.",
    hide_dock_on_close: "Hide from the Dock when you close the window",
    hide_dock_on_close_description:
      "When you close the window, Aster Mail leaves the Dock and the app switcher and keeps running in the menu bar. To open it again, click its icon in the menu bar.",
    download_location: "Download location",
    download_location_description:
      "Choose the folder where your downloaded files are saved.",
    download_location_change: "Change",
    download_location_reset: "Reset",
    download_location_changed: "Downloads now save to the folder you chose.",
    download_location_reset_done:
      "Downloads now save to your Downloads folder.",
    download_location_unwritable:
      "You can't save downloads to this folder. Choose a different folder.",
    download_location_unavailable:
      "This folder isn't available, so downloads save to your Downloads folder until it's back.",
    default_email_app: "Default email app",
    default_email_app_description:
      "Open mailto: links in Aster Mail instead of your default email app",
    default_email_app_desktop_description:
      "Open email links from your browser and other apps in Aster Mail",
    default_email_app_confirm_in_settings:
      "To finish, choose Aster Mail as your email app in the system settings window that opened.",
    default_email_app_change_in_settings:
      "To stop opening email links in Aster Mail, choose another email app in the system settings window that opened.",
    time_format: "Time format",
    time_format_description: "Choose how time is displayed",
    twelve_hours: "12 hours",
    twenty_four_hours: "24 hours",
    email_view_mode: "Email view mode",
    email_view_description: "Choose how emails open when you click on them",
    popup: "Popup",
    popup_description: "Opens in a draggable popup that can be resized",
    close_popup_on_outside_click: "Close popup by clicking outside",
    close_popup_on_outside_click_description:
      "When emails open in a popup, clicking anywhere outside the popup closes it",
    open_popup_maximized: "Open popup in full screen",
    open_popup_maximized_description:
      "When emails open in a popup, the popup fills the screen",
    split_view: "Split view",
    split_view_description: "Shows email list and preview side by side",
    full_page: "Full page",
    full_page_description: "Opens email in full-width view without inbox list",
    thread_count_position: "Thread count badge position",
    thread_count_position_description:
      "Choose where the thread count badge appears relative to the sender name",
    thread_count_left: "Left of sender",
    thread_count_right: "Right of sender",
    compose_window_mode: "Compose window mode",
    compose_window_mode_description:
      "Choose how the compose window opens by default",
    compose_mode_default: "Default - floating popup",
    compose_mode_fullscreen: "Always full screen",
    compose_mode_minimized: "Start minimized",
    default_sender_group: "Sending",
    default_sender_group_description:
      "Choose which of your addresses new messages come from.",
    default_sender_title: "Default sender",
    default_sender_description:
      "New messages start from this address. Replies use the address the message was sent to.",
    default_sender_no_addresses: "No other addresses",
    default_sender_summary: "Used when you start a new message.",
    default_sender_info_title: "How your sender address is chosen",
    default_sender_info_description:
      "New messages start from the address you pick here. You can still change it in the From field while you write. When you reply, Aster uses the address the message was sent to, so your reply comes from the address the sender wrote to.",
    display_address_title: "Display address",
    display_address_description:
      "Show an alias or domain address on your account.",
    display_address_info:
      "Choose the alias or domain address your account shows. You still sign in with your Aster address. Available on Supernova and Family plans.",
    display_address_no_addresses:
      "Add an alias or a custom domain address to choose a display address.",
    display_address_locked_description:
      "Available on Supernova and Family plans.",
    display_address_owner_only:
      "Only the Family plan owner can choose a display address.",
    compose_defaults_title: "Default formatting",
    compose_defaults_description:
      "Choose how new messages, replies, and forwards look when you start writing.",
    compose_default_font_size: "Default font size",
    compose_default_font_size_description:
      "New messages start at this size. You can still change the size while you write.",
    compose_default_font_color: "Default text color",
    compose_default_font_color_description:
      "New messages start in this color. Choose the theme default to follow your app theme.",
    compose_default_font_color_picker_label: "Choose a default text color",
    compose_default_font_color_theme: "Theme default",
    compose_default_font_color_reset: "Use theme default",
    compose_spellcheck: "Check spelling",
    compose_spellcheck_description:
      "Underline misspelled words in the subject and message as you type.",
    reply_defaults_title: "Replies",
    reply_defaults_description: "Choose what a new reply starts with.",
    reply_include_quoted: "Include quoted text",
    reply_include_quoted_description:
      "Start every reply with the original message quoted below your text.",
    reply_prefix_subject: "Add Re: to the subject",
    reply_prefix_subject_description:
      "Put Re: in front of the original subject when you reply.",
    build_info: "Build info",
    release: "Release",
    build: "Build",
    environment: "Environment",
    platform: "Platform",
    crypto_status: "Cryptographic status",
    vault: "Vault",
    loaded: "Loaded",
    not_loaded: "Not loaded",
    passphrase: "Password",
    cached: "Cached",
    not_cached: "Not cached",
    key_age: "Key age",
    wkd: "WKD",
    published: "Published",
    not_published: "Not published",
    keyserver: "Keyserver",
    session_account: "Session & account",
    user_id: "User ID",
    session_duration: "Session duration",
    user_agent: "User agent",
    email_statistics: "Email statistics",
    total_emails: "Total emails",
    archived: "Archived",
    custom_folders: "Custom folders",
    storage: "Storage",
    performance: "Performance",
    page_load: "Page load",
    dom_ready: "DOM ready",
    js_heap: "JS heap",
    screen: "Screen",
    viewport: "Viewport",
    network: "Network",
    status: "Status",
    online: "Online",
    connection: "Connection",
    speed: "Speed",
    latency: "Latency",
    service_worker: "Service worker",
    local_storage: "LocalStorage",
    session_storage: "SessionStorage",
    indexed_db: "IndexedDB",
    actions: "Actions",
    export_debug_report: "Export debug report",
    refresh_crypto_status: "Refresh crypto status",
    force_reload: "Force reload",
    unregister_service_workers: "Unregister service workers",
    clear_cache_reload: "Clear all cache & reload",
    clear_cache_confirm_message:
      "This clears cached data on this device and reloads Aster Mail. You might need to sign in again.",
    iconic_sounds: "Iconic sounds",
    iconic_sounds_description:
      "Play Aster sounds when you send or undo mail, start a message, attach files, archive or move mail, and see an error.",
    notification_sound: "Notification sound",
    current_plan: "Current plan",
    free: "Free",
    or_pay_with_card: "Or pay with card",
    cardholder_name_placeholder: "Full name",
    billing_postal_placeholder: "12345",
    available_plans: "Available plans",
    current: "Current",
    manage_payment: "Manage payment",
    reactivate: "Reactivate",
    manage_plan: "Manage plan",
    manage_plan_description: "Make changes to your subscription",
    change_plan: "Change plan",
    change_plan_description: "Upgrade, downgrade, or switch billing interval",
    cancel_plan: "Cancel plan",
    cancel_plan_warning:
      "You will keep premium features until the end of this billing period, and then your plan moves to Free. Your mail, contacts, and settings stay with you.",
    billing_history: "Billing history",
    billing_addons_subtitle: "Add space, keep your plan",
    billing_support_subtitle: "Send the team a message",
    billing_upsell_title: "Get more with {{name}}",
    billing_upsell_price: "From {{price}} a month, billed yearly",
    billing_advantages_title_paid: "What your plan includes",
    billing_advantages_title_free: "What you get with {{name}}",
    billing_see_all_features: "See all {{name}} features",
    billing_compare_all_plans_subtitle:
      "Individual and family plans, monthly or yearly",
    billing_usage_upgrade_hint: "Upgrade for higher limits",
    usage_in_use: "{{current}} in use",
    billing_credits_subtitle: "Balance and top-ups",
    billing_academic_subtitle: "Save with a school email",
    billing_history_empty:
      "No invoices yet. Your payments appear here after your first charge.",
    billing_invoice_count: "{{count}} invoices",
    billing_invoice_count_one: "{{count}} invoice",
    billing_invoice_count_other: "{{count}} invoices",
    billing_addons_active_count: "{{count}} active",
    billing_addons_active_count_one: "{{count}} active",
    billing_addons_active_count_other: "{{count}} active",
    academic_status_none: "Not applied",
    academic_status_pending: "Waiting for verification",
    academic_status_verified: "Verified",
    billing_plan_heading: "Plan",
    billing_status_active: "Active",
    billing_status_renews: "Renews {{date}}",
    billing_status_pauses: "Pauses {{date}}",
    billing_status_lifetime: "Lifetime",
    billing_lifetime_note:
      "This plan never renews, and you never pay for it again. To change it, contact Aster support.",
    billing_status_ending: "Ends {{date}}",
    billing_status_attention: "Payment needs attention",
    billing_member_since: "Member since {{date}}",
    billing_keep_title: "Keep your plan",
    billing_payment_method: "Payment method",
    billing_switch_yearly_subtitle: "{{monthly}}/mo, billed {{yearly}} a year",
    billing_save_amount: "Save {{amount}}",
    billing_term_heading: "Billing period",
    billing_pay_yearly: "Pay yearly",
    billing_pay_monthly: "Pay monthly",
    billing_billed_yearly_total: "Billed {{amount}} a year",
    billing_billed_monthly: "Billed every month",
    billing_save_percent: "Save {{percent}}%",
    billing_select_plan_hint: "Select a plan to continue",
    billing_addon_active: "Active",
    billing_addon_ending: "Ending",
    billing_addon_ends: "Ends {{date}}",
    billing_add_storage_summary: "Add {{size}} of storage",
    billing_storage_status_ok: "Plenty of space",
    billing_storage_status_near: "Almost full",
    billing_storage_status_full: "Action required",
    billing_storage_status_full_tip:
      "You have reached the limit for your plan. Upgrade to add more.",
    billing_storage_status_near_tip:
      "You are close to the limit for your plan.",
    billing_upgrade_note: "Cancel anytime. Your mail stays with you.",
    billing_thanks_title: "Thanks for supporting Aster",
    billing_thanks_body: "Your support helps a small team keep building Aster.",
    billing_thanks_free_title: "Thanks for using Aster",
    billing_thanks_free_body:
      "A small team builds Aster with care. Upgrade whenever you need more storage, aliases, or custom domains.",
    billing_hide_plans: "Hide plans",
    billing_cancel_notice_title: "Your plan is set to cancel",
    billing_cancel_notice_body:
      "Your plan ends on {{date}}. After that, your account moves to the free plan.",
    billing_renewals_heading: "Renewals",
    billing_amount: "Amount",
    billing_desc_payment_failed: "Payment failed",
    billing_desc_refund_processed: "Refund processed",
    billing_desc_payment_disputed: "Payment disputed: {{reason}}",
    billing_desc_crypto_payment:
      "{{plan}}, {{months}}-month term, paid with {{currency}} on {{chain}}",
    billing_desc_crypto_credit:
      "{{plan}}, {{months}}-month term, credited in {{currency}} on {{chain}}",
    billing_desc_crypto_prepaid:
      "{{plan}}, {{months}}-month term, prepaid with crypto",
    credit_desc_applied_invoice: "Applied to an invoice",
    credit_desc_applied_storage: "Applied to a storage add-on",
    credit_desc_applied_subscription_checkout:
      "Applied to a subscription checkout",
    credit_desc_applied_subscription_payment:
      "Applied to a subscription payment",
    credit_desc_returned_checkout_not_started:
      "Returned because checkout could not start",
    credit_desc_returned_checkout_incomplete:
      "Returned because checkout was not completed",
    credit_desc_returned_payment_failed:
      "Returned because the delayed payment failed",
    credit_desc_reversed_invoice_voided:
      "Reversed because the invoice was voided",
    credit_desc_reversed_refunded:
      "Reversed because the purchase was refunded or disputed",
    credit_desc_referral_commission:
      "Referral commission from a friend's subscription",
    credit_desc_reversal_crypto_overpayment:
      "Reversal of a crypto overpayment credit",
    credit_desc_reversal_prepaid_residual:
      "Reversal of a prepaid switch credit",
    credit_desc_unused_prepaid: "Unused prepaid time from your previous plan",
    credit_desc_purchased: "Purchased {{amount}} in credits",
    credit_desc_referral_reversed: "Referral commission reversed: {{reason}}",
    credit_desc_install_bonus: "Install bonus for the desktop app",
    credit_desc_crypto_overpayment:
      "Crypto overpayment credit in {{currency}} on {{chain}}",
    storage_limit_exceeded: "Your storage is full.",
    storage_limit_description:
      "New mail is paused until you free up space. To receive mail again, delete some emails or upgrade your plan. Your existing mail is safe.",
    cancel_subscription: "Cancel subscription",
    cancel_subscription_description:
      "Your subscription stays active until the end of the current billing period. After that, your account moves to the free plan.",
    keep_plan: "Keep plan",
    cancelling: "Canceling...",
    continue_to_checkout: "Continue to checkout",
    redirect_payment_description:
      "You will be redirected to our secure payment provider to complete your purchase.",
    billing_unavailable:
      "Payments are temporarily unavailable. Try again in a few minutes.",
    checkout_rate_limited: "Too many attempts. Wait a minute, then try again.",
    checkout_already_active:
      "You already have an active subscription. Refresh the page to see it.",
    checkout_session_mismatch:
      "Your session started on a different network or browser. Sign out, sign back in, and try again.",
    checkout_family_group_member:
      "You already belong to a family group. Leave it before you create a new one.",
    checkout_family_plan_active:
      "Your family plan is already active. Refresh the page to see it.",
    checkout_crypto_open_invoice_limit:
      "You have too many open crypto invoices. Finish or cancel one, then try again.",
    checkout_crypto_active_card:
      "Cancel your card subscription before you pay with crypto.",
    checkout_unpaid_subscription:
      "Your last invoice is unpaid. Settle it in Settings, Billing, then try again.",
    checkout_pending_cancellation:
      "Your subscription is set to cancel. Turn renewal back on before you change plans.",
    checkout_duplicate_subscription:
      "You already have this subscription. Refresh the page to see it.",
    checkout_provider_unreachable:
      "Our payment provider is not responding. Wait a minute, then try again. Nothing was charged.",
    checkout_sca_required:
      "Your bank needs to confirm this payment. Follow the prompt from your bank, then try again.",
    checkout_card_declined:
      "Your bank declined the card. Use another card, or contact your bank.",
    checkout_collection_failed:
      "Couldn't collect the payment. Update your payment method in Settings, Billing, then try again.",
    plan_not_available:
      "This plan isn't available for purchase right now. Choose another plan, or check back later.",
    failed_checkout:
      "Couldn't open checkout. Try again. Your billing is unchanged.",
    checkout_welcome: "Welcome to Aster. Your subscription is active.",
    card_declined_title: "Your last card payment did not go through",
    card_declined_insufficient_funds:
      "Your bank declined the payment because the account did not have enough funds. Try another card, or pay with crypto below.",
    card_declined_expired_card:
      "Your card has expired. Use a card with a current expiration date, or pay with crypto below.",
    card_declined_card_details:
      "One of the card details did not match. Check the number, expiration date, and security code, or pay with crypto below.",
    card_declined_card_not_supported:
      "Your bank does not support this payment. Many prepaid cards cannot be used for a subscription. Try a debit or credit card, or pay with crypto below.",
    card_declined_contact_bank:
      "Your bank declined the payment without telling us why. Contact your bank, or pay with crypto below.",
    card_declined_authentication_required:
      "Your bank asked you to approve the payment, and it was not approved. Try again and approve it when your bank asks, or pay with crypto below.",
    card_declined_try_again:
      "Your bank could not process the payment at the time. Wait a few minutes and try again, or pay with crypto below.",
    card_declined_limit_exceeded:
      "The payment was over your card's spending limit. Ask your bank to raise the limit, use another card, or pay with crypto below.",
    checkout_decline_insufficient_funds:
      "Your bank declined the payment because the account does not have enough funds. Nothing was charged. Try another card or payment method.",
    checkout_decline_expired_card:
      "This card has expired. Nothing was charged. Enter a card with a current expiration date, or choose another payment method.",
    checkout_decline_card_details:
      "Some card details do not match what your bank has on file. Check the card number, expiration date, security code, and postal code, then try again.",
    checkout_decline_card_not_supported:
      "Your bank does not allow this card for subscription payments, and many prepaid cards are not supported. Nothing was charged. Try a debit or credit card, or choose another payment method.",
    checkout_decline_contact_bank:
      "Your bank declined the payment. Nothing was charged. Try another card or payment method, or ask your bank to approve the payment and try again.",
    checkout_decline_try_again:
      "Your bank could not process the payment right now. Nothing was charged. Wait a moment, then try again.",
    checkout_decline_limit_exceeded:
      "This payment is over your card's spending limit. Nothing was charged. Ask your bank to raise the limit, or try another card or payment method.",
    checkout_decline_switch_card: "Pay with a card instead",
    checkout_decline_switch_wallet: "Pay with Apple Pay or Google Pay instead",
    checkout_decline_switch_cashapp: "Pay with Cash App instead",
    checkout_decline_switch_crypto: "Pay with crypto instead",
    checkout_too_many_attempts:
      "Your bank declined several attempts, so payments are paused for this checkout. Nothing was charged. Close checkout and try again later, or pay with crypto.",
    crypto_pay_button: "Pay with crypto",
    crypto_summary_plan: "Plan",
    crypto_summary_addon: "Add-on",
    crypto_summary_length: "Length",
    crypto_modal_title: "Pay with crypto",
    crypto_term_1mo: "1 month",
    crypto_term_3mo: "3 months",
    crypto_term_6mo: "6 months",
    crypto_term_12mo: "1 year",
    crypto_term_24mo: "2 years",
    crypto_modal_price: "{{amount}}",
    crypto_modal_confirm: "Continue to payment",
    crypto_price_unavailable:
      "Crypto pricing isn't available for this plan. Contact support.",
    crypto_charged_in_usd: "Charged in USD.",
    crypto_rate_notice:
      "When you pick a coin, we lock an exchange rate and show you the exact amount to send. The rate holds for 60 minutes on every network. Nothing is taken from you until you send the payment yourself.",
    crypto_exchange_warning:
      "Pay from a wallet you control. If you send funds from an exchange or a swap service, the payment comes from an address that isn't yours, and we can't match it to your order. Complete the payment within the time the checkout page shows.",
    crypto_energy_toggle: "Energy use of these networks",
    crypto_energy_btc:
      "Bitcoin: an estimated 700 to 1,400 kWh per transaction. Source: Cambridge Bitcoin Electricity Consumption Index, 2026.",
    crypto_energy_eth:
      "Ethereum: an estimated 0.01 to 0.05 kWh per transaction, and networks that settle on it, such as Base, use less again. Source: Ethereum Foundation, citing CCRI, 2026.",
    crypto_energy_l2:
      "Networks that batch transactions and settle them together on Ethereum, such as Base, use materially less than an Ethereum mainnet transaction. We have no primary source we would stand behind for a single number, so we do not publish one.",
    crypto_energy_xmr:
      "Monero: proof-of-work, mined on general-purpose processors. We have not found a current figure we would stand behind, so we do not publish one.",
    crypto_energy_caveat:
      "These are third-party estimates rather than our own measurements, and per-transaction figures are contested. We make no environmental claim about any payment method.",
    crypto_native_continue: "Continue",
    crypto_native_choose_method: "Choose how to pay",
    crypto_native_loading_coins: "Loading payment options...",
    crypto_native_on_chain: "on {{chain}}",
    crypto_native_recommended: "Recommended",
    crypto_native_resume_selected: "Selected",
    crypto_native_status_underpaid: "Partially paid",
    crypto_native_what_happens: "Payment progress",
    crypto_native_stripe_option: "Pay by stablecoin",
    crypto_native_stripe_desc:
      "USDC and other stablecoins through our payment processor",
    crypto_native_too_many_open:
      "You have too many unfinished crypto invoices. Finish or cancel one first.",
    crypto_native_daily_limit:
      "You've created too many crypto invoices today. Try again later.",
    crypto_native_invoice_title: "Pay with {{coin}}",
    crypto_native_awaiting_body:
      "Send the exact amount to the address below. This page updates automatically.",
    crypto_native_received_title: "Payment received",
    crypto_native_received_body:
      "The full amount has been received and is being processed. No further payment is needed.",
    crypto_native_send_exactly: "Send exactly",
    crypto_native_send_remaining: "Send the remaining",
    crypto_native_to_address: "To this address",
    crypto_native_open_wallet: "Open in wallet",
    crypto_native_status_processing: "Processing",
    crypto_native_hint_processing:
      "This payment is being processed. This page updates on its own, so there is nothing you need to do.",
    crypto_native_copy_invoice_ref: "Copy invoice reference",
    crypto_native_no_wallet_handler:
      "No wallet app opened. Copy the address and paste it into your wallet instead.",
    crypto_native_copied: "Copied to clipboard",
    crypto_native_network_warning:
      "Send only {{coin}} on the {{chain}} network. Sending any other asset or using another network will result in loss of funds.",
    crypto_native_usd_value_label: "Amount due",
    crypto_native_usd_total_label: "Invoice total",
    crypto_native_rate_locked:
      "Your rate is locked until this invoice expires.",
    crypto_native_rate_label: "Exchange rate",
    crypto_native_last_checked_label: "Last checked",
    crypto_native_rate_value: "Rate used: 1 {{coin}} = {{rate}}",
    crypto_native_commit_notice:
      "Pick a coin to lock your exchange rate. You then send the payment yourself, from your own wallet.",
    crypto_native_expires_in: "Expires in {{time}}",
    crypto_native_status_awaiting: "Waiting for payment",
    crypto_native_status_detected: "Payment detected",
    crypto_native_status_confirming: "Confirming ({{current}}/{{required}})",
    crypto_native_status_confirming_short: "Confirming",
    crypto_native_status_credited: "Payment received",
    crypto_native_underpaid_body:
      "We received {{received}} of {{expected}} {{coin}}. Send the remaining {{remaining}} {{coin}} to the same address to finish this invoice.",
    crypto_native_manual_review: "Under review",
    crypto_native_manual_review_body:
      "Your payment needs a manual check. We'll credit your account shortly.",
    crypto_native_transaction: "Transaction",
    crypto_native_refund_notice:
      "If you send more than the amount due, the extra goes to your Aster account balance in US dollars.",
    crypto_native_cancel_invoice: "Cancel this invoice",
    crypto_native_cancel_failed: "Couldn't cancel this invoice. Try again.",
    crypto_native_cancel_has_payment:
      "This invoice has already received a payment, so it can no longer be canceled.",
    crypto_native_paid_title: "Payment complete",
    crypto_native_paid_body: "Your plan is now active. Thank you.",
    crypto_native_paid_body_addon:
      "Your storage add-on is now active. Thank you.",
    crypto_native_go_to_inbox: "Go to inbox",
    crypto_native_view_billing: "Back to billing",
    crypto_native_invoice_cancelled: "Invoice canceled",
    crypto_native_expired_title: "This invoice has expired",
    crypto_native_expired_body:
      "Rates change, so this payment window has closed. Start a new payment to continue.",
    crypto_native_cancelled_body:
      "This payment was canceled. Nothing was charged. You can start a new payment whenever you're ready.",
    crypto_native_start_new_payment: "Start a new payment",
    crypto_native_check_now: "Check now",
    crypto_native_checking: "Checking",
    crypto_native_check_no_change:
      "We haven't seen your payment yet, but we're still watching.",
    crypto_native_check_updated: "Payment status updated: {{status}}",
    crypto_native_check_failed:
      "Couldn't reach the network. Your payment isn't affected. Try again in a moment.",
    crypto_native_last_checked: "Last checked at {{time}}",
    crypto_native_copy_amount: "Copy amount",
    crypto_native_copy_address: "Copy address",
    crypto_native_verify_address:
      "Check the address on your wallet screen against the one shown here before you send. Only this address is monitored for your order.",
    crypto_native_fee_headroom:
      "If your wallet takes its network fee out of the amount you enter, add a little extra so the full amount arrives.",
    crypto_native_network_only: "Send only {{coin}} on the {{chain}} network",
    crypto_native_tip_unrecoverable:
      "Funds sent on another network can't be recovered.",
    crypto_native_tip_check_address:
      "Check the address in your wallet before you send.",
    crypto_native_tip_fee:
      "If your wallet takes its fee from the amount, send a little extra.",
    crypto_native_expired_do_not_send:
      "Do not send to the address on this invoice. Funds sent now need a manual review before they can be credited.",
    crypto_native_not_found: "We couldn't find this invoice",
    crypto_native_unavailable: "Couldn't load payment",
    crypto_native_unavailable_body:
      "Couldn't reach the server. Check your connection and try again. Your payment isn't affected.",
    crypto_native_pending_banner: "You have a crypto payment in progress",
    crypto_native_pending_banner_action: "Resume payment",
    crypto_native_pending_banner_multi:
      "You have {{count}} crypto payments in progress",
    crypto_native_back_hint:
      "This invoice is still open. You can pick it back up from Billing at any time.",
    crypto_native_scan_hint: "Scan with your wallet app",
    crypto_native_scan_hint_address_only:
      "Scan with your wallet app, then enter {{amount}} manually",
    crypto_native_network_label: "Network",
    crypto_native_confirmations_label: "Confirmations",
    crypto_native_confirmations_value: "{{current}} of {{required}}",
    crypto_native_received_label: "Received so far",
    crypto_native_invoice_ref_label: "Invoice",
    crypto_native_paying_with_label: "Paying with",
    crypto_native_cancel_confirm_title: "Cancel this invoice?",
    crypto_native_cancel_confirm_body:
      "The payment address stops being monitored. Don't send funds to it after you cancel. You can start a new payment at any time.",
    crypto_native_hint_awaiting:
      "We check the network for your transaction automatically.",
    crypto_native_hint_detected:
      "Your transaction has reached the network and is waiting to be included in a block.",
    crypto_native_hint_confirming:
      "Waiting for network confirmations. Your plan activates when they complete.",
    crypto_native_hint_confirming_addon:
      "Waiting for network confirmations. Your storage add-on activates when they complete.",
    crypto_native_hint_credited: "Confirmed. Your plan is active.",
    crypto_native_hint_credited_addon:
      "Confirmed. Your storage add-on is active.",
    crypto_native_time_remaining: "Time remaining",
    crypto_native_expiring_soon:
      "Under 5 minutes left. If this window closes before your payment arrives, you can start a new one at the current rate.",
    crypto_native_hint_underpaid:
      "Send the remaining amount shown above to the same address to finish this payment.",
    crypto_native_hint_manual_review:
      "Our team is reviewing this payment. No further action is needed from you.",
    crypto_native_connection_lost: "Connection lost. Retrying automatically.",
    crypto_native_coins_unavailable: "Couldn't load crypto payment options.",
    crypto_native_copy_tx_hash: "Copy transaction hash",
    crypto_native_expiry_progress: "Time remaining before this invoice expires",
    crypto_native_confirmations_progress: "Network confirmations",
    crypto_paid_until: "Paid until {{date}} (crypto)",
    crypto_no_renew_notice: "Crypto purchases do not auto-renew.",
    special_offer_crypto_one_payment:
      "The {{percent}}% discount covers this payment only, and later crypto payments are at the regular price. To get the discount for a full year, choose 12 months.",
    crypto_renew_link: "Renew with crypto",
    crypto_success_toast: "Crypto payment received. Your plan is active.",
    crypto_cancelled_toast: "Crypto payment canceled.",
    failed_billing_portal:
      "Couldn't open the billing portal. Try again. Your plan is unchanged.",
    subscription_cancelled:
      "Subscription canceled. It stays active until the end of the billing period.",
    failed_cancel_subscription:
      "Couldn't cancel your subscription. Try again. Your plan is still active.",
    subscription_reactivated: "Subscription reactivated",
    failed_reactivate: "Couldn't reactivate your plan. Try again.",
    payment_failed_warning:
      "The last charge to your payment method didn't go through. To keep your plan, update it in Settings, Billing. Your mail isn't affected.",
    grace_period_remaining:
      "You have {{days}} days to update your payment method before your plan moves to Free.",
    update_payment_method: "Update payment method",
    payment_past_due_pay_body:
      "Pay the open invoice to keep {{plan}}. You can pay with any card, and your mail isn't affected.",
    payment_past_due_pay_body_days:
      "Pay the open invoice within {{days}} days to keep {{plan}}. After that, your plan moves to Free. You can pay with any card, and your mail isn't affected.",
    currency: "Currency",
    select_currency: "Select currency",
    prices_in_usd_note:
      "Prices shown in USD. Final amount determined at checkout.",
    prices_converted_note:
      "Prices are converted from US dollars and are approximate. You see the exact amount, including the conversion fee, at checkout.",
    switch_to_yearly: "Switch to yearly",
    switch_to_monthly: "Switch to monthly",
    switch_billing_confirm: "Switch billing cycle",
    switch_billing_description:
      "Your billing cycle switches immediately. A prorated credit or charge is applied to your next invoice.",
    switch_billing_savings:
      "Switching to yearly billing saves you {{amount}} per year.",
    plan_change_confirm_title: "Confirm plan change",
    plan_change_confirm_description:
      "Upgrade to {{plan}}. Your unused plan time is credited toward your new plan.",
    plan_change_credit: "Credit from current plan",
    yearly_switch_description:
      "Your plan moves to yearly billing now. You pay the yearly price today, minus a credit for the unused part of this month.",
    yearly_switch_credit: "Credit for the rest of this month",
    yearly_switch_discount_ends:
      "Your current discount doesn't carry over to yearly billing, so the amount above doesn't include it.",
    yearly_switch_preview_failed:
      "The amount due today couldn't load. Close this window and try again.",
    plan_change_due_today: "Due today",
    plan_change_preview_failed: "Couldn't load the price breakdown. Try again.",
    plan_change_confirm_button: "Confirm and pay",
    plan_change_confirming: "Processing...",
    promo_error_invalid:
      "That promo code isn't valid. Check the code and try again.",
    promo_error_expired:
      "That promo code has expired or is no longer available.",
    promo_error_not_for_plan: "That promo code doesn't apply to this plan.",
    promo_error_not_for_plan_change:
      "That promo code can't be used when you change plans.",
    promo_error_discount_active:
      "Your subscription already has a discount, so you can't add another promo code.",
    promo_error_same_plan:
      "You're already on this plan. Promo codes apply when you move to a different plan.",
    promo_error_not_upgrade:
      "Promo codes apply when you upgrade to a higher plan.",
    promo_error_card_only: "That promo code works only with card payments.",
    promo_error_with_credits:
      "You can't use a promo code and account credit on the same payment.",
    promo_error_not_for_addon: "Promo codes can't be used on add-ons.",
    promo_error_generic:
      "Your promo code couldn't be checked. Try again in a moment.",
    plan_change_discount_amount: "{{amount}} off",
    plan_change_discount_once: "{{discount}} on this payment",
    plan_change_discount_forever: "{{discount}} on every payment",
    plan_change_discount_months: "{{discount}} for {{count}} months",
    plan_change_discount_months_one: "{{discount}} for {{count}} month",
    plan_change_discount_months_other: "{{discount}} for {{count}} months",
    plan_change_discount_label: "Promo code {{code}}",
    plan_change_price_before_discount: "Price before discount",
    plan_change_promo_applied:
      "{{code}} is applied. You save {{amount}} today.",
    plan_change_promo_remove: "Remove",
    family_plan_title: "Family plan",
    family_plan_subtitle: "Manage your family group members and storage",
    family_members: "Members",
    family_storage_pool: "Storage pool",
    family_storage_allocated: "{{used}} of {{total}} allocated",
    family_invite_member: "Invite member",
    family_invite_link: "Copy invite link",
    family_invite_by_email: "Invite by email",
    family_invite_email_placeholder: "member@example.com",
    family_invite_storage: "Storage for this member",
    family_invite_send: "Send invite",
    family_invite_copy_link: "Copy link",
    family_invite_sent: "Invite sent",
    family_invite_link_copied: "Invite link copied",
    family_invite_expires: "Expires {{date}}",
    family_invite_pending: "Pending",
    family_invite_revoke: "Revoke",
    family_invitations_heading: "Family plan invitations",
    family_invitation_message:
      "{{ name }} invited you to join the {{ plan }} plan",
    family_invitation_accept: "Accept",
    family_invitation_decline: "Decline",
    family_invitation_join: "Join plan",
    family_invitation_joined: "You joined the {{ plan }} plan",
    family_invitation_declined: "Invitation declined",
    family_invitation_changed:
      "This invitation changed. Review it, and then try again.",
    family_invitation_retry:
      "We couldn't reach Aster. Check your connection, and then try again.",
    family_invitation_gone:
      "This invitation expired, was canceled, or was already used. Ask the plan owner to send a new one.",
    family_invitation_full:
      "This plan has no room left. Ask {{ name }} to make room, and then try again.",
    family_invitation_unavailable:
      "You can't join this plan right now. Ask {{ name }} for details.",
    family_invitation_other_family:
      "You're already on a family plan owned by {{ name }}. To accept this invitation, leave that plan first.",
    family_invitation_own_family:
      "You already own a family plan. To accept this invitation, transfer or cancel your plan first.",
    family_invitation_not_eligible:
      "A shared mailbox can't join a family plan. To accept this invitation, use your personal account.",
    family_invitation_other_account_title:
      "This invitation is for another account",
    family_invitation_other_account:
      "You're signed in as {{ email }}. To join, switch to the account that was invited.",
    family_invitation_switch: "Switch to {{ email }}",
    family_invitation_use_another: "Use another account",
    family_invitation_already_member: "You're already on this family plan",
    family_invitation_signed_out:
      "To join, sign in or create an account. You're added to the plan as soon as you're signed in.",
    family_invitation_confirm_title: "Join the {{ plan }} plan?",
    family_invitation_ends_card:
      "Your {{ plan }} plan ends as soon as you join, and you aren't charged for it again. The remaining time isn't refunded.",
    family_invitation_ends_app_store:
      "Your {{ plan }} plan ends as soon as you join. Joining doesn't cancel your App Store subscription, so cancel it in the App Store to stop future charges.",
    family_invitation_ends_google_play:
      "Your {{ plan }} plan ends as soon as you join. Joining doesn't cancel your Google Play subscription, so cancel it in Google Play to stop future charges.",
    family_invitation_ends_prepaid:
      "Your {{ plan }} plan ends as soon as you join. You lose the prepaid time that's left, and it isn't refunded.",
    family_invitation_ends_lifetime:
      "Your lifetime {{ plan }} plan ends as soon as you join, and it isn't refunded.",
    family_invitation_shares_address:
      "{{ name }} will see your main address, {{ email }}.",
    family_invitation_open_link:
      "This link works once. If you join, it's used for {{ email }}.",
    family_invitation_two_factor:
      "This family requires two-factor authentication. If yours is off, turn it on after you join.",
    family_invitation_info_title: "What joining means",
    family_invitation_info_features:
      "You get the plan's features in your own account, and the plan owner pays for them.",
    family_invitation_info_visible:
      "The plan owner sees your main address, when you joined, how much storage you use, and whether two-factor authentication is on. Other members see the same, except for two-factor authentication.",
    family_invitation_info_private:
      "The plan owner can't read your mail or see your password.",
    family_invitation_info_rules:
      "The plan owner can set security rules and choose how long spam and trash are kept.",
    family_invitation_info_paid_plan:
      "If you already pay for a plan, it ends as soon as you join, and the remaining time isn't refunded. If you subscribed through the App Store or Google Play, also cancel the subscription there, because joining doesn't cancel it.",
    family_invitation_storage: "Includes {{ size }} of storage for you",
    family_invitation_storage_shared: "Includes shared storage",
    family_invite_self:
      "You can't invite yourself. Enter another person's address.",
    family_invite_member_exists: "This person is already on your family plan.",
    family_join_benefits_heading: "What you get",
    family_join_benefit_private_inbox: "Your own private, encrypted inbox",
    family_join_benefit_separate: "Separate from other family members",
    family_join_benefit_e2e: "End-to-end encrypted email",
    family_join_benefit_no_tracking: "No ads, no tracking",
    family_join_signed_in_as: "Signed in as {{ email }}",
    family_join_invalid_title: "This invitation isn't available",
    family_join_terms_prefix: "By joining, you agree to our",
    family_join_terms_link: "Terms of Service",
    family_join_terms_and: "and",
    family_join_privacy_link: "Privacy Policy",
    family_member_owner: "Owner",
    family_member_member: "Member",
    family_member_grace: "Grace period",
    family_member_storage: "{{used}} of {{limit}} used",
    family_remove_member: "Remove member",
    family_remove_confirm_title: "Remove {{name}}?",
    family_remove_confirm_body:
      "{{name}} will have 30 days of access before their plan reverts to Free. Their mail and data stay with them.",
    family_remove_confirm_action: "Remove member",
    family_transfer_admin: "Transfer admin",
    family_transfer_confirm_title: "Transfer admin to {{name}}?",
    family_transfer_confirm_body:
      "{{name}} becomes the group owner and manages billing. You become a regular member.",
    family_transfer_confirm_action: "Transfer admin",
    family_leave: "Leave family plan",
    family_leave_confirm_title: "Leave family plan?",
    family_leave_confirm_body:
      "You will have 30 days of access before your plan reverts to Free. Your mail and data stay with you.",
    family_leave_confirm_action: "Leave",
    family_join_title: "Join a family plan on Aster Mail",
    family_join_create_account: "Create account & join",
    family_join_login: "Sign in & join",
    invite_title_named: "{{ name }} invited you to Aster",
    invite_title_generic: "You are invited to Aster",
    invite_subtitle:
      "Private email and calendar with end-to-end encryption. Only you hold the keys, so nobody else can read your mail, including us.",
    invite_storage_line: "You both get {{ amount }} of extra storage",
    invite_storage_note:
      "Sign up with this link. The storage is added to both accounts once you start using yours.",
    invite_discount_line:
      "Sign up now and get {{ percent }}% off your first plan.",
    invite_discount_note: "Plus {{ percent }}% off if you upgrade later.",
    invite_benefits_heading: "What you get",
    invite_benefit_zero_access: "End-to-end encrypted email and calendar",
    invite_benefit_no_ads: "No ads, no tracking, and no data selling",
    invite_benefit_open_source: "Open-source code anyone can review",
    invite_cta_create_account: "Claim my {{ percent }}% discount",
    invite_cta_create_account_storage: "Create my free account",
    invite_cta_sign_in: "Already have an account? Sign in",
    invite_not_found_title: "This invite link isn't available",
    invite_not_found_body:
      "It may have expired, or the link may be incorrect. You can still create a free Aster Mail account.",
    invite_not_found_cta_register: "Create your account",
    invite_not_found_cta_sign_in: "Sign in",
    family_plan_grace:
      "This plan is in a grace period and will end on {{date}}.",
    family_storage_edit: "Edit storage",
    family_storage_save: "Save",
    family_seats_used: "{{used}} of {{max}} seats used",
    plan_type_individual: "Individual",
    plan_type_family: "Family",
    family_duo_tagline: "2 members - couples & partners",
    family_plan_tagline: "Up to 6 members",
    family_shared_aliases: "Shared family aliases",
    family_feat_members_2: "2 members, separate accounts",
    family_feat_members_6: "Up to 6 members, separate accounts",
    family_feat_everything_nova: "Everything in Nova, for every member",
    family_feat_everything_supernova:
      "Everything in Supernova, for every member",
    family_feat_pool_1tb: "1 TB shared pool, privately allocated per member",
    family_feat_pool_3tb: "3 TB shared pool, privately allocated per member",
    family_feat_invite: "Invite by link or email",
    family_feat_domain_sharing: "Domain sharing across members",
    family_feat_security_policies: "Security policies (2FA enforcement)",
    family_feat_admin_transfer: "Admin role transfer",
    family_feat_org_groups: "Org groups and distribution lists",
    family_feat_activity_log: "Activity log and audit trail",
    family_feat_org_filters: "Org-wide email filters",
    family_feat_retention: "Data retention policies",
    family_feat_storage_controls: "Per-member storage controls",
    family_admin_controls: "Admin storage controls per member",
    family_tab_overview: "Overview",
    family_tab_members: "Members",
    family_tab_groups: "Groups",
    family_tab_activity: "Activity",
    family_tab_filters: "Filters",
    family_tab_domains: "Domains",
    family_tab_security: "Security",
    family_tab_retention: "Retention",
    family_groups_empty: "No groups yet.",
    family_groups_create: "Create",
    family_groups_name_placeholder: "Group name",
    family_groups_email_prefix_placeholder: "Email prefix (optional)",
    family_groups_no_members: "No members yet.",
    family_groups_add_member: "Add member",
    family_groups_created: "Group created",
    family_groups_deleted: "Group deleted",
    family_groups_member_added: "Member added",
    family_groups_member_removed: "Member removed",
    family_groups_load_failed: "Couldn't load groups. Try again.",
    family_groups_create_failed: "Couldn't create the group. Try again.",
    family_groups_delete_failed: "Couldn't delete the group. Try again.",
    family_activity_events: "{{count}} events",
    family_activity_events_plural: "{{count}} events",
    family_activity_all_events: "All events",
    family_activity_empty: "No activity yet.",
    family_activity_load_more: "Load more",
    family_activity_load_failed: "Couldn't load activity. Try again.",
    family_filters_subtitle: "Filters apply to all family members' inboxes.",
    family_filters_new: "New filter",
    family_filters_name_placeholder: "Filter name",
    family_filters_value_placeholder: "Value (domain, email, keyword)",
    family_filters_field_from: "Sender (from)",
    family_filters_field_to: "Recipient (to)",
    family_filters_field_domain: "Domain",
    family_filters_field_subject: "Subject",
    family_filters_action_trash: "Move to trash",
    family_filters_action_block: "Block",
    family_filters_action_archive: "Archive",
    family_filters_action_mark_read: "Mark as read",
    family_filters_create: "Create filter",
    family_filters_empty: "No org filters yet.",
    family_filters_created: "Filter created",
    family_filters_deleted: "Filter deleted",
    family_filters_load_failed: "Couldn't load filters. Try again.",
    family_filters_create_failed: "Couldn't create the filter. Try again.",
    family_domains_subtitle:
      "Share custom domains so family members can create aliases on them.",
    family_domains_empty:
      "No custom domains found. Members can add domains in Aliases & domains settings.",
    family_domains_share: "Share",
    family_domains_shared: "Domain shared",
    family_domains_share_failed: "Couldn't share the domain. Try again.",
    family_domains_load_failed: "Couldn't load domains. Try again.",
    family_domains_select_member: "Select member...",
    family_security_require_2fa: "Require two-factor authentication",
    family_security_require_2fa_hint:
      "All members must enable 2FA to access their accounts",
    family_security_allow_imap: "Allow IMAP/SMTP access",
    family_security_allow_imap_hint:
      "Members can connect third-party email clients through Aster Bridge",
    family_security_block_forwarding: "Block external forwarding",
    family_security_block_forwarding_hint:
      "Prevent members from auto-forwarding mail outside the family",
    family_security_grace_label: "Grace period for new members",
    family_security_grace_hint: "Days before 2FA is enforced after joining",
    family_security_max_sessions: "Max active sessions per member",
    family_security_max_sessions_hint:
      "Limit simultaneous device sign-ins. Leave blank for no limit.",
    family_security_session_timeout: "Auto sign-out after",
    family_security_session_timeout_hint:
      "Sign members out after N hours of inactivity.",
    family_security_save: "Save security policy",
    family_security_saved: "Security policy saved",
    family_security_save_failed:
      "Couldn't save the security policy. Try again.",
    family_security_load_failed: "Couldn't load security settings. Try again.",
    family_security_compliance: "Member compliance",
    family_security_warning_2fa:
      "{{count}} members haven't enabled two-factor authentication",
    family_security_warning_2fa_plural:
      "{{count}} members have not enabled 2FA",
    family_retention_subtitle:
      "Auto-purge old messages after a set number of days. Leave blank to keep forever.",
    family_retention_trash: "Trash",
    family_retention_trash_hint: "Auto-delete trashed mail",
    family_retention_spam: "Spam",
    family_retention_spam_hint: "Auto-delete spam (default 30 days)",
    family_retention_sent: "Sent",
    family_retention_sent_hint: "Auto-delete sent mail",
    family_retention_all_mail: "All mail",
    family_retention_all_mail_hint: "Hard limit on all messages",
    family_retention_enforce: "Enforce on all members",
    family_retention_enforce_hint:
      "Apply these policies to every account in this family",
    family_retention_save: "Save retention policy",
    family_retention_saved: "Retention policy saved",
    family_retention_save_failed:
      "Couldn't save the retention policy. Try again.",
    family_retention_load_failed:
      "Couldn't load retention settings. Try again.",
    fam_org_tab_overview: "Overview",
    fam_org_tab_members: "Members",
    fam_kids_tab: "Kids",
    fam_kids_title: "Reserved addresses for kids",
    fam_kids_subtitle:
      "Hold an address for your child now and let them finish setup later with their own password.",
    fam_kids_seats_used: "{{used}} of {{max}} family seats used",
    fam_kids_reserve_btn: "Reserve an address",
    fam_kids_seats_full:
      "Your family group is full. Free a seat to reserve another address.",
    fam_kids_empty: "No reserved addresses yet.",
    fam_kids_username_label: "Address",
    fam_kids_username_ph: "their username",
    fam_kids_info_title: "Reserved kid addresses",
    fam_kids_info_desc:
      "The address is held for your child and blocked from anyone else. Later, your child or you finish setup with a private password. This creates a real zero-access account that joins your family automatically.",
    fam_kids_nickname_label: "Nickname (optional)",
    fam_kids_nickname_ph: "e.g. Johnny",
    fam_kids_storage_label: "Storage for this address",
    fam_kids_checking: "Checking availability...",
    fam_kids_available: "Available",
    fam_kids_taken: "Already taken",
    fam_kids_reserved_taken: "Already reserved",
    fam_kids_invalid: "Not a valid username",
    fam_kids_consent_label:
      "I confirm I am this child's parent or legal guardian and consent to creating an account for them.",
    fam_kids_consent_required: "Confirm parental consent to continue.",
    fam_kids_link_hint:
      "Anyone with the claim link can set up this address. Share it only with your child, and regenerate it if it leaks.",
    fam_kids_create: "Reserve",
    fam_kids_creating: "Reserving...",
    fam_kids_cancel: "Cancel",
    fam_kids_created: "Address reserved · claim link copied",
    fam_kids_address_reserved: "Address reserved",
    fam_kids_create_failed: "Couldn't reserve that address. Try again.",
    fam_kids_copy_link: "Copy claim link",
    fam_kids_link_copied: "Claim link copied",
    fam_kids_regenerate: "Regenerate link",
    fam_kids_regenerated: "New claim link generated",
    fam_kids_setup_now: "Set up now",
    fam_kids_release: "Release",
    fam_kids_released: "Reservation released",
    fam_kids_release_confirm:
      "Release this reserved address? It becomes available to everyone again.",
    fam_kids_status_reserved: "Reserved",
    fam_kids_status_claimed: "Active",
    fam_kids_claimed_active: "Account set up and joined to your family",
    fam_kids_load_failed: "Couldn't load reservations. Try again.",
    fam_kids_claim_setup_for: "Setting up {{address}}",
    fam_kids_claim_intro:
      "Choose a password to finish setting up this family address.",
    fam_kids_claim_invalid_title: "This link is no longer valid",
    fam_kids_claim_invalid_body:
      "This claim link has expired, was already used, or was withdrawn. Ask the family owner for a new link.",
    fam_kids_claim_signed_in_title: "You're signed in to another account",
    fam_kids_claim_signed_in_body:
      "This link sets up a new child account. Open it in a private or incognito window, or copy it to use on your child's device.",
    fam_kids_release_modal_title: "Release this address?",
    fam_kids_release_modal_body:
      "{{address}} becomes available for anyone to register. This can't be undone.",
    fam_kids_release_btn: "Release",
    fam_org_tab_groups: "Groups",
    fam_org_tab_activity: "Activity",
    fam_org_tab_filters: "Filters",
    fam_org_tab_domains: "Domains",
    fam_org_tab_security: "Security",
    fam_org_tab_retention: "Data retention",
    fam_org_groups_name_placeholder: "Group name",
    fam_org_groups_prefix_placeholder: "Prefix",
    fam_org_groups_domain_placeholder: "Select domain",
    fam_org_groups_create: "Create",
    fam_org_groups_info_title: "Org groups",
    fam_org_groups_info_desc:
      "A group bundles several members under one shared address. Mail sent to the group's address is delivered to every member in it, which works well for shared inboxes like family@ or parents@. The email prefix is optional.",
    fam_org_groups_prefix_hint: "Type a prefix to assign a group email address",
    fam_org_groups_address_preview: "Group address: ",
    fam_org_groups_address_in_use:
      "That address is already in use by an alias or another group",
    fam_org_groups_empty_title: "No groups yet",
    fam_org_groups_empty_desc:
      "Create a group to route email to multiple family members at once.",
    fam_org_groups_has_email_title: "Has email address",
    fam_org_member_groups_empty_title: "No groups yet",
    fam_org_member_groups_empty_desc:
      "You have not been added to any groups yet.",
    fam_org_groups_default_domain: "@your-domain.com",
    fam_org_groups_delete: "Delete group",
    fam_org_groups_no_members: "No members.",
    fam_org_groups_add_someone: "Add someone",
    fam_org_groups_remove: "Remove",
    fam_org_groups_remove_from_group: "Remove from group",
    fam_org_groups_select_member: "Select member...",
    fam_org_groups_add: "Add",
    fam_org_groups_cancel: "Cancel",
    fam_org_groups_add_member: "Add member",
    fam_org_groups_delete_title: "Delete group?",
    fam_org_groups_delete_body:
      "This permanently deletes the group and removes all its members. This can't be undone.",
    fam_org_groups_delete_confirm: "Delete group",
    fam_org_groups_created: "Group created",
    fam_org_groups_deleted: "Group deleted",
    fam_org_groups_member_added: "Member added",
    fam_org_groups_member_removed: "Member removed",
    fam_org_groups_load_failed: "Couldn't load groups",
    fam_org_groups_members_load_failed: "Couldn't load members",
    fam_org_groups_create_failed: "Couldn't create the group",
    fam_org_groups_delete_failed: "Couldn't delete the group",
    fam_org_groups_remove_failed: "Couldn't remove the member",
    fam_org_groups_add_failed: "Couldn't add the member",
    fam_org_groups_search_placeholder: "Search members...",
    fam_org_groups_no_available: "No available members to add",
    fam_org_event_member_joined: "Member joined",
    fam_org_event_member_removed: "Member removed",
    fam_org_event_member_left: "Member left",
    fam_org_event_admin_transferred: "Admin transferred",
    fam_org_event_group_created: "Group created",
    fam_org_event_group_deleted: "Group deleted",
    fam_org_event_group_member_added: "Group member added",
    fam_org_event_group_member_removed: "Group member removed",
    fam_org_event_filter_created: "Filter created",
    fam_org_event_domain_shared: "Domain shared",
    fam_org_event_retention_updated: "Retention updated",
    fam_org_event_security_policy_updated: "Security updated",
    fam_org_event_invite_sent: "Invite sent",
    fam_org_event_invite_revoked: "Invite revoked",
    fam_org_event_storage_updated: "Storage updated",
    fam_org_event_security_notify_sent: "2FA reminder sent",
    fam_org_event_address_reserved: "Address reserved",
    fam_org_event_reservation_released: "Reservation released",
    fam_org_event_shared_mailbox_created: "Shared mailbox created",
    fam_org_event_shared_mailbox_deleted: "Shared mailbox deleted",
    fam_org_event_shared_mailbox_grant_added: "Shared mailbox access granted",
    fam_org_event_shared_mailbox_grant_revoked: "Shared mailbox access removed",
    fam_org_event_shared_mailbox_rotated: "Shared mailbox keys rotated",
    fam_org_event_consent_request_created: "Consent requested",
    fam_org_event_consent_declined: "Consent declined",
    fam_org_event_consent_all_accepted: "Consent completed",
    fam_org_activity_address_reserved:
      "{{actor}} reserved an address for a kid",
    fam_org_activity_reservation_released:
      "{{actor}} released a reserved address",
    fam_org_activity_shared_mailbox_created:
      "{{actor}} created a shared mailbox",
    fam_org_activity_shared_mailbox_deleted:
      "{{actor}} deleted a shared mailbox",
    fam_org_activity_shared_mailbox_grant_added:
      "{{actor}} gave access to a shared mailbox",
    fam_org_activity_shared_mailbox_grant_revoked:
      "{{actor}} removed access to a shared mailbox",
    fam_org_activity_shared_mailbox_rotated:
      "{{actor}} rotated shared mailbox keys",
    fam_org_activity_group_member_added:
      "{{actor}} added {{target}} to a group",
    fam_org_activity_group_member_added_generic:
      "{{actor}} added a member to a group",
    fam_org_activity_group_member_removed:
      "{{actor}} removed {{target}} from a group",
    fam_org_activity_group_member_removed_generic:
      "{{actor}} removed a member from a group",
    fam_org_activity_consent_request_created: "{{actor}} requested consent",
    fam_org_activity_consent_declined: "{{actor}} declined a consent request",
    fam_org_activity_consent_all_accepted:
      "Everyone accepted the consent request",
    fam_org_activity_someone: "Someone",
    fam_org_activity_member_joined: "{{target}} joined the family",
    fam_org_activity_member_joined_generic: "A member joined",
    fam_org_activity_member_removed: "{{actor}} removed {{target}}",
    fam_org_activity_member_removed_generic: "{{actor}} removed a member",
    fam_org_activity_member_left: "{{target}} left the family",
    fam_org_activity_member_left_generic: "A member left",
    fam_org_activity_admin_transferred:
      "{{actor}} transferred admin to {{target}}",
    fam_org_activity_admin_transferred_generic: "{{actor}} transferred admin",
    fam_org_activity_group_created: "{{actor}} created a group",
    fam_org_activity_group_deleted: "{{actor}} deleted a group",
    fam_org_activity_filter_created: "{{actor}} created a filter",
    fam_org_activity_domain_shared: "{{actor}} shared a domain with {{target}}",
    fam_org_activity_domain_shared_generic: "{{actor}} shared a domain",
    fam_org_activity_retention_updated: "{{actor}} updated retention policy",
    fam_org_activity_security_policy_updated:
      "{{actor}} updated security policy",
    fam_org_activity_security_notify_sent:
      "{{actor}} sent a 2FA reminder to members",
    fam_org_activity_invite_sent: "{{actor}} invited {{target}}",
    fam_org_activity_invite_sent_generic: "{{actor}} sent an invite",
    fam_org_activity_invite_revoked: "{{actor}} revoked invite for {{target}}",
    fam_org_activity_invite_revoked_generic: "{{actor}} revoked an invite",
    fam_org_activity_storage_updated:
      "{{actor}} updated storage for {{target}}",
    fam_org_activity_storage_updated_generic: "{{actor}} updated storage",
    fam_org_activity_events: "{{count}} events",
    fam_org_activity_events_plural: "{{count}} events",
    fam_org_activity_all_events: "All events",
    fam_org_activity_search_placeholder: "Search activity...",
    fam_org_activity_empty_title: "No activity yet",
    fam_org_activity_empty_desc:
      "Member joins, security changes, and administrative actions appear here.",
    fam_org_activity_cat_member_joins: "Member joins",
    fam_org_activity_cat_security_changes: "Security changes",
    fam_org_activity_cat_filter_updates: "Filter updates",
    fam_org_activity_cat_domain_sharing: "Domain sharing",
    fam_org_activity_cat_storage_changes: "Storage changes",
    fam_org_activity_cat_invite_activity: "Invite activity",
    fam_org_activity_load_more: "Load more",
    fam_org_activity_load_failed: "Couldn't load activity",
    fam_org_filter_field_from: "Sender",
    fam_org_filter_field_to: "Recipient",
    fam_org_filter_field_domain: "Domain",
    fam_org_filter_field_subject: "Subject",
    fam_org_filter_field_ip: "Sender IP",
    fam_org_filter_action_trash: "Move to trash",
    fam_org_filter_action_block: "Block",
    fam_org_filter_action_archive: "Archive",
    fam_org_filter_action_tag: "Tag",
    fam_org_filter_action_redirect: "Redirect",
    fam_org_filter_disable: "Disable filter",
    fam_org_filter_enable: "Enable filter",
    fam_org_filter_delete: "Delete filter",
    fam_org_filters_heading: "Org-wide filters",
    fam_org_filters_info_title: "Org-wide filters",
    fam_org_filters_info_desc:
      "Rules for your family's incoming mail. Aster Mail saves these rules, but doesn't apply them to messages.",
    fam_org_filters_new: "New filter",
    fam_org_filters_subtitle:
      "Aster Mail saves these filters, but doesn't apply them to messages.",
    fam_org_filters_modal_title: "New org-wide filter",
    fam_org_filters_modal_desc:
      "Aster Mail saves this filter, but doesn't apply it to messages.",
    fam_org_filters_name_label: "Filter name",
    fam_org_filters_name_placeholder: "e.g. Block spam domain",
    fam_org_filters_condition_label: "Condition",
    fam_org_filters_condition_info_title: "Condition",
    fam_org_filters_condition_info_desc:
      "Pick which part of an incoming email to match (sender, recipient, subject, domain, or sender IP) and the value to look for. Aster Mail saves this filter, but doesn't apply it to messages.",
    fam_org_filters_field_from_option: "Sender (from)",
    fam_org_filters_field_to_option: "Recipient (to)",
    fam_org_filters_field_domain_option: "Domain",
    fam_org_filters_field_subject_option: "Subject",
    fam_org_filters_field_ip_option: "Sender IP",
    fam_org_filters_value_placeholder: "value, domain, keyword...",
    fam_org_filters_action_label: "Action",
    fam_org_filters_action_info_title: "Action",
    fam_org_filters_action_info_desc:
      "What to do with mail that matches the condition: move it to Trash, block the sender, archive it, tag it, or redirect it to another address. Aster Mail saves this filter, but doesn't apply it to messages.",
    fam_org_filters_action_trash_option: "Move to trash",
    fam_org_filters_action_block_option: "Block sender",
    fam_org_filters_action_archive_option: "Archive",
    fam_org_filters_action_tag_option: "Tag",
    fam_org_filters_action_redirect_option: "Redirect",
    fam_org_filters_cancel: "Cancel",
    fam_org_filters_create: "Create filter",
    fam_org_filters_empty_title: "No org-wide filters",
    fam_org_filters_empty_desc:
      "Filters that you save for your family plan appear here.",
    fam_org_filters_created: "Filter created",
    fam_org_filters_deleted: "Filter deleted",
    fam_org_filters_load_failed: "Couldn't load filters",
    fam_org_filters_create_failed: "Couldn't create the filter",
    fam_org_filters_update_failed: "Couldn't update the filter",
    fam_org_filters_delete_failed: "Couldn't delete the filter",
    fam_org_domains_subtitle:
      "Share custom domains so family members can create aliases on them.",
    fam_org_domains_loading: "Loading...",
    fam_org_domains_empty_title: "No custom domains in this family",
    fam_org_domains_empty_desc:
      "Custom domains let family members send from their own @yourdomain.com addresses.",
    fam_org_domains_add_domain: "Add a domain",
    fam_org_domains_verified: "Verified",
    fam_org_domains_unverified: "Unverified",
    fam_org_domains_owned_by: "Owned by {{name}}",
    fam_org_domains_share: "Share",
    fam_org_domains_share_enabled_title: "Share with members",
    fam_org_domains_share_disabled_title: "Verify DKIM first to enable sharing",
    fam_org_domains_add_member_placeholder: "Add a member...",
    fam_org_domains_add_btn: "Add",
    fam_org_domains_done: "Done",
    fam_org_domains_shared_with: "Currently shared with",
    fam_org_domains_revoke: "Revoke",
    fam_org_domains_shared: "Domain shared",
    fam_org_domains_revoked: "Domain share revoked",
    fam_org_domains_share_failed: "Couldn't share the domain",
    fam_org_domains_revoke_failed: "Couldn't revoke the domain share",
    fam_org_domains_load_failed: "Couldn't load domains",
    fam_org_2fa_banner:
      "{{count}} members haven't enabled two-factor authentication",
    fam_org_2fa_banner_plural: "{{count}} members haven't enabled 2FA",
    fam_org_2fa_send_reminder: "Send reminder",
    fam_org_2fa_sending: "Sending...",
    fam_org_2fa_reminder_sent: "Reminder sent",
    fam_org_2fa_reminder_sent_toast: "Reminder sent to {{count}} members",
    fam_org_2fa_reminder_sent_toast_one: "Reminder sent to {{count}} member",
    fam_org_2fa_reminder_rate_limited:
      "A reminder was already sent recently. You can send another in 24 hours.",
    fam_org_2fa_reminder_failed: "Couldn't send the reminder",
    fam_org_2fa_dismiss: "Dismiss",
    fam_org_2fa_summary: "{{withCount}} of {{total}} members have 2FA enabled",
    fam_org_sec_require_2fa: "Require two-factor authentication",
    fam_org_sec_require_2fa_desc:
      "All members must enable 2FA to access their accounts",
    fam_org_sec_require_2fa_info_title: "Require two-factor authentication",
    fam_org_sec_require_2fa_info_desc:
      "Members will be prompted to set up two-factor authentication and cannot access their mailbox until they do. Strongly recommended for every family plan.",
    fam_org_sec_active: "Active",
    fam_org_sec_grace: "Grace period for new members",
    fam_org_sec_grace_desc: "Days before 2FA is enforced after joining",
    fam_org_sec_grace_info_title: "Grace period for new members",
    fam_org_sec_grace_info_desc:
      "How many days a newly joined member can use their account before 2FA becomes mandatory. Set to 0 to require it immediately on join.",
    fam_org_sec_days: "days",
    fam_org_sec_max_sessions: "Max active sessions per member",
    fam_org_sec_max_sessions_desc:
      "Limit simultaneous device sign-ins. Leave blank for no limit.",
    fam_org_sec_max_sessions_info_title: "Max active sessions per member",
    fam_org_sec_max_sessions_info_desc:
      "The maximum number of devices or browsers a member can be signed in on at once. When the limit is exceeded, the oldest session is signed out.",
    fam_org_sec_no_limit: "No limit",
    fam_org_sec_sessions: "sessions",
    fam_org_sec_auto_signout: "Auto sign-out after",
    fam_org_sec_auto_signout_desc:
      "Sign members out after N hours of inactivity.",
    fam_org_sec_auto_signout_info_title: "Auto sign-out after",
    fam_org_sec_auto_signout_info_desc:
      "Automatically sign members out after this many hours without activity, so they have to sign in again. Leave blank to never time out.",
    fam_org_sec_never: "Never",
    fam_org_sec_hours: "hours",
    fam_org_sec_member_notice:
      "These security rules are set by your plan owner and apply to your account.",
    fam_org_sec_saving: "Saving...",
    fam_org_sec_saved: "Security settings updated",
    fam_org_sec_unsaved: "You have unsaved changes",
    fam_org_sec_discard: "Discard",
    fam_org_sec_apply: "Apply changes",
    fam_org_sec_confirm_title: "Apply security settings?",
    fam_org_sec_confirm_desc:
      "These changes will apply to all members immediately.",
    fam_org_sec_confirm_on: "On",
    fam_org_sec_confirm_off: "Off",
    fam_org_sec_confirm_cancel: "Cancel",
    fam_org_sec_confirm_apply: "Apply",
    fam_org_sec_loading: "Loading...",
    fam_org_sec_compliance: "Member compliance",
    fam_org_sec_2fa_badge: "2FA",
    fam_org_sec_no_2fa_badge: "No 2FA",
    fam_org_sec_imap_badge: "IMAP",
    fam_org_sec_session_count: "{{count}} active sessions",
    fam_org_sec_session_count_plural: "{{count}} active sessions",
    fam_org_sec_no_sessions: "No active sessions",
    fam_org_sec_last_seen: "last seen {{time}}",
    fam_org_sec_never_signed_in: "Never signed in",
    fam_org_sec_load_failed: "Couldn't load security settings",
    fam_org_sec_save_failed: "Couldn't save changes",
    fam_org_ret_intro:
      'Set how many days mail stays in Trash and Spam before it\'s permanently deleted. If you leave a field blank, the family plan sets no limit. The limits apply only when "Enforce on all members" is on.',
    fam_org_ret_loading: "Loading...",
    fam_org_ret_trash: "Trash",
    fam_org_ret_trash_hint: "Auto-delete trashed mail",
    fam_org_ret_trash_info:
      "Messages are permanently removed this many days after they move to Trash.",
    fam_org_ret_spam: "Spam",
    fam_org_ret_spam_hint: "Auto-delete spam (default 30 days)",
    fam_org_ret_spam_info:
      "Messages in Spam are purged after this many days. Most providers default to 30.",
    fam_org_ret_sent: "Sent",
    fam_org_ret_sent_hint: "Saved, but not enforced",
    fam_org_ret_sent_info:
      "Aster Mail saves this limit, but doesn't delete sent mail because of it.",
    fam_org_ret_all_mail: "All mail",
    fam_org_ret_all_mail_hint: "Saved, but not enforced",
    fam_org_ret_all_mail_info:
      "Aster Mail saves this limit, but doesn't delete any mail because of it.",
    fam_org_ret_off: "Off",
    fam_org_ret_days: "days",
    fam_org_ret_enforce: "Enforce on all members",
    fam_org_ret_enforce_info_title: "Enforce on all members",
    fam_org_ret_enforce_info_desc:
      "When this setting is on, the Trash and Spam limits apply to your account, and Aster Mail asks members to accept them. The limits start 7 days after a member accepts. When it's off, Aster Mail saves the limits, but doesn't apply them to any account.",
    fam_org_ret_enforce_on_desc:
      "On. The Trash and Spam limits apply to your account and to members who accept them.",
    fam_org_ret_enforce_off_desc:
      "Off. Aster Mail saves these limits, but doesn't apply them to any account.",
    fam_org_ret_saving: "Saving...",
    fam_org_ret_confirm_title: "Enforce retention on all members?",
    fam_org_ret_confirm_body:
      "Mail in Trash and Spam older than these limits is permanently deleted from your account. When someone joins your family plan, Aster Mail asks them to accept the limits, which start on their account 7 days later. You can't recover deleted mail.",
    fam_org_ret_confirm_cancel: "Cancel",
    fam_org_ret_confirm_action: "Enforce on all members",
    fam_org_ret_load_failed: "Couldn't load retention settings",
    fam_org_ret_save_failed: "Couldn't save changes",
    controlled_by_family_admin: "Controlled by a family admin",
    fam_consent_title: "Member consent required",
    fam_consent_body:
      "This change is for your whole family plan. A consent request will be sent to {{count}} member(s). The change will only take effect once all members have accepted.",
    fam_consent_cancel: "Cancel",
    fam_consent_send: "Send consent request",
    fam_consent_sent_toast: "Consent request sent to all members",
    fam_consent_send_failed: "Couldn't send the consent request",
    fam_consent_banner:
      "Changes from your family admin are waiting for your approval: {{count}}",
    fam_consent_member_title: "Admin consent requests",
    fam_consent_member_from: "Requested by {{name}}",
    fam_consent_member_accept: "Accept",
    fam_consent_member_decline: "Decline",
    fam_consent_member_accepted_toast: "Change accepted",
    fam_consent_member_declined_toast: "Change declined",
    family_rule_join:
      "This family plan permanently deletes old mail from Trash and Spam. If you join, you accept these limits for your account.",
    family_rule_line: "{{name}}: {{value}}",
    family_rule_not_set: "No limit set by the family plan",
    family_rule_changed:
      "The family's deletion rule changed. Review the new limits before you continue.",
    family_rule_claim_title: "Review the family's deletion rule",
    family_rule_claim_body:
      "This family plan permanently deletes old mail from Trash and Spam. If you continue, you accept these limits for your new account.",
    family_rule_claim_accept: "Accept and continue",
    fam_rule_question_title: "Deletion rule from your family plan",
    fam_rule_question_body:
      "Your family admin set limits for mail in Trash and Spam. If you accept, mail older than these limits is permanently deleted from your account, starting 7 days after you accept. This includes mail you already have.",
    fam_rule_question_earlier:
      "The limits you accepted earlier apply until 7 days after you accept the new ones.",
    fam_rule_question_decline:
      "If you decline, only your own limits apply. They can be shorter than the family's limits, and then mail is deleted sooner.",
    fam_rule_accepted_toast: "Deletion rule accepted",
    fam_rule_declined_toast: "Deletion rule declined. Your own limits apply.",
    fam_rule_wait_title: "Deletion rule starts on {{date}}",
    fam_rule_wait_body:
      "You accepted these limits. Starting on {{date}}, older mail in Trash and Spam is permanently deleted from your account under this rule.",
    fam_rule_wait_note:
      "If you cancel, this rule doesn't start, and the limits that apply to your account today stay in place. They can be shorter than the family's limits, and then mail is deleted sooner.",
    fam_rule_decline_waiting:
      "If you decline, the rule you accepted earlier doesn't start, and the limits that apply to your account today stay in place. They can be shorter than the family's limits, and then mail is deleted sooner.",
    fam_rule_wait_cancel: "Cancel rule",
    fam_rule_canceled_toast: "Deletion rule canceled",
    fam_rule_decline_keeps:
      "If you decline, the limits you accepted earlier stay in place.",
    fam_rule_decline_legacy:
      "Your account already follows limits from the family plan. If you decline, your own limits apply instead. They can be shorter than the family's limits, and then mail is deleted sooner.",
    fam_rule_declined_earlier_toast:
      "Deletion rule declined. The limits you accepted earlier stay in place.",
    fam_consent_retention_warning:
      "If this change is applied, mail in Trash and Spam older than the new limits is permanently deleted from your account, including mail you already have. Deletion starts 7 days after the change is applied.",
    fam_consent_retention_binds:
      "If this change is applied, the family's limits for Trash and Spam apply to you, even if you declined them earlier. Mail older than those limits is then permanently deleted from your account.",
    fam_consent_not_enforced:
      "{{name}}: this setting is saved, but Aster Mail doesn't enforce it.",
    fam_consent_filter_not_enforced:
      "This filter is saved, but Aster Mail doesn't apply it to incoming mail.",
    fam_consent_unknown_title: "Requested change to your family plan",
    fam_consent_unreadable:
      "Aster Mail can't show the details of this change, so you can't accept it. You can decline it.",
    fam_consent_filter_type: "Type",
    fam_consent_filter_allow: "Allow",
    fam_consent_filter_scope: "Applies to",
    fam_consent_filter_scope_all: "Everyone in the family",
    fam_consent_filter_scope_members: "Members only",
    fam_consent_answer_failed: "Couldn't save your answer. Try again.",
    fam_consent_change: "{{name}}: from {{old}} to {{new}}",
    fam_consent_note: "Note from the admin: {{note}}",
    fam_consent_withdrawn:
      "This request was withdrawn. You don't need to answer.",
    fam_consent_changed: "This request changed. Review it and answer again.",
    fam_consent_gone: "This request was already settled or expired.",
    fam_consent_imap: "IMAP and SMTP access",
    fam_consent_forwarding: "Block forwarding to external addresses",
    fam_ret_member_answers:
      "Member answers: {{accepted}} accepted, {{waiting}} waiting, {{declined}} declined",
    fam_ret_save_withdraws:
      "Saving a change here withdraws any open consent request for these limits.",
    fam_org_event_consent_request_cancelled: "Consent request withdrawn",
    fam_org_activity_consent_request_cancelled:
      "A consent request was withdrawn after an action by {{actor}}",
    fam_ret_unsaved_consent: "Changes require member consent before saving",
    fam_ret_request_consent: "Request consent",
    fam_consent_retention_desc:
      "Update data retention policy affecting all member accounts",
    fam_consent_filter_create_desc:
      "Add an org-wide filter rule for all members",
    fam_consent_filter_enable_desc:
      "Enable an org-wide filter rule for all members",
    fam_consent_security_desc:
      "Update security policy affecting all member accounts",
    fam_org_member_storage_updated: "Storage updated",
    fam_org_member_save: "Save",
    fam_org_member_cancel: "Cancel",
    fam_org_member_no_2fa: "No 2FA",
    fam_org_member_last_seen: "Last seen {{time}}",
    fam_org_member_pool_remaining: "{{count}} GB remaining in pool",
    fam_org_invite_pool_title: "Family storage pool",
    fam_org_invite_alloc: "Allocated",
    fam_org_invite_this_member: "This member",
    fam_org_invite_available: "Available",
    fam_org_invite_over: "Over pool limit",
    fam_org_action_failed: "Something went wrong. Try again.",
    fam_org_invite_exists:
      "There's already a pending invite for this email address.",
    fam_org_captcha_required: "To send an invite, complete the captcha.",
    fam_org_invite_summary:
      "This member gets {{member}}. {{free}} of your {{pool}} family pool will remain for everyone else.",
    fam_org_invite_summary_over:
      "{{member}} is more than your family pool can hold. Only {{avail}} is available, so choose a smaller amount.",
    fam_org_time_never_seen: "Never seen",
    fam_org_time_just_now: "just now",
    fam_org_time_minutes: "{{count}} minutes ago",
    fam_org_time_hour: "{{count}} hour ago",
    fam_org_time_hours: "{{count}} hours ago",
    fam_org_time_yesterday: "Yesterday",
    fam_org_time_days: "{{count}} days ago",
    fam_org_time_month: "{{count}} month ago",
    fam_org_time_months: "{{count}} months ago",
    fam_org_time_year: "{{count}} year ago",
    fam_org_time_years: "{{count}} years ago",
    fam_org_time_today: "today",
    fam_org_time_one_day_ago: "1 day ago",
    fam_org_grace_banner:
      "Your family plan expires {{date}}. Renew it to keep access.",
    fam_org_grace_banner_expired:
      "Your family plan expired {{date}}. Renew it to restore access.",
    fam_org_grace_banner_soon:
      "Your family plan expires soon. Renew it to keep access.",
    fam_org_cancelled_banner:
      "Your family plan was canceled. Members will lose access.",
    fam_org_manage_billing: "Manage billing",
    fam_org_heading: "Family",
    fam_org_status_active: "Active",
    fam_org_status_expiring: "Expiring",
    fam_org_status_expired: "Expired",
    fam_org_status_cancelled: "Canceled",
    fam_org_members_count:
      "{{used}} of {{max}} seats used · {{count}} seats available",
    fam_org_members_count_plural:
      "{{used}} of {{max}} seats used · {{seats}} seats available",
    fam_seats_breakdown:
      "{{members}} members, {{invites}} invitations, {{reserved}} reserved addresses",
    fam_org_setting_up: "Setting up your family plan...",
    fam_org_refresh: "Refresh",
    fam_org_left_title: "You've left the family plan",
    fam_org_left_desc:
      "Your account is still active. You can rejoin any time with a new invite.",
    fam_org_checklist_title: "Get started with your family plan",
    fam_org_checklist_subscribe: "Subscribe to a family plan",
    fam_org_checklist_invite: "Invite your first member",
    fam_org_checklist_security: "Review security settings",
    fam_org_back_to_family: "Family",
    fam_org_section_people: "People",
    fam_org_section_controls: "Controls",
    fam_org_meter_seats: "Seats",
    fam_org_meter_assigned: "Assigned storage",
    fam_org_unassigned_value: "{{size}} unassigned",
    fam_org_you_manage: "You manage this plan",
    fam_org_you_are_member: "You're a member of this plan",
    fam_org_leave_desc: "Remove your account from this family plan",
    fam_org_invite_title: "Invite someone",
    fam_org_row_members_desc: "Invite people and manage their storage",
    fam_org_row_kids_desc: "Create addresses for children",
    fam_org_row_shared_desc: "Mailboxes that several members can use",
    fam_org_row_groups_desc: "Addresses that deliver to several members",
    fam_org_row_filters_desc: "Rules that apply to every member's mail",
    fam_org_row_domains_desc: "Custom domains shared with members",
    fam_org_row_security_desc: "Two-factor and sign-in requirements",
    fam_org_row_retention_desc: "How long the family's mail is kept",
    fam_org_row_activity_desc: "Recent changes across the family plan",
    fam_org_n_members: "{{count}} members",
    fam_org_n_members_one: "{{count}} member",
    fam_org_n_members_other: "{{count}} members",
    fam_org_n_invites: "{{count}} invitations",
    fam_org_n_invites_one: "{{count}} invitation",
    fam_org_n_invites_other: "{{count}} invitations",
    fam_org_n_reserved: "{{count}} reserved addresses",
    fam_org_n_reserved_one: "{{count}} reserved address",
    fam_org_n_reserved_other: "{{count}} reserved addresses",
    fam_org_assigned_of_total: "{{used}} of {{total}} assigned",
    fam_org_stat_members: "Members",
    fam_org_stat_storage_used: "Storage used",
    fam_org_stat_unassigned: "Unassigned",
    fam_org_stat_seats_available: "{{count}} seats available",
    fam_org_stat_seats_available_plural: "{{count}} seats available",
    fam_org_stat_pending: "{{count}} pending",
    fam_org_stat_of_total: "of {{total}} total",
    fam_org_preview_more: "+{{count}} more",
    fam_org_preview_owner: "Owner",
    fam_org_preview_manage: "Manage",
    fam_org_summary_security: "Security",
    fam_org_summary_checking: "Checking compliance...",
    fam_org_summary_all_2fa: "All members have 2FA",
    fam_org_summary_partial_2fa: "{{compliant}}/{{total}} have 2FA",
    fam_org_seats_full_notice:
      "All 2 seats used. Upgrade to the Family plan for up to 6 members.",
    fam_org_upgrade: "Upgrade",
    fam_org_manage_billing_plan: "Manage billing & plan changes",
    fam_org_no_members_title: "No members yet",
    fam_org_no_members_desc: "Invite someone to share this family plan",
    fam_org_members_info_title: "Members",
    fam_org_members_info_desc:
      "Everyone on your family plan. Each member gets their own separate, encrypted account. As the owner you can invite people, set each member's storage allocation, transfer ownership, or remove members.",
    fam_org_add_member: "Add member",
    fam_org_gb: "GB",
    fam_org_revoke_link_first: "Revoke the existing link first",
    fam_org_storage_used_label: "{{size}} used",
    fam_org_storage_remaining_label: "{{size}} remaining",
    fam_org_invite_cancel: "Cancel",
    fam_org_invite_allocated: "{{count}} GB allocated",
    fam_org_invite_sent_ago: "Sent {{time}}",
    fam_org_wizard_welcome: "Welcome to your family plan",
    fam_org_wizard_setup_desc: "Family plan setup wizard",
    fam_org_wizard_storage_summary:
      "{{storage}} shared storage - up to {{count}} members",
    fam_org_wizard_feat_members: "Members",
    fam_org_wizard_feat_members_desc:
      "Invite up to {{count}} people, set per-member storage",
    fam_org_wizard_feat_security: "Security",
    fam_org_wizard_feat_security_desc:
      "Require 2FA, limit sessions, block forwarding",
    fam_org_wizard_feat_groups: "Groups",
    fam_org_wizard_feat_groups_desc: "Route email to multiple members at once",
    fam_org_wizard_feat_filters: "Filters",
    fam_org_wizard_feat_filters_desc:
      "Org-wide block, archive, and tagging rules",
    fam_org_wizard_feat_domains: "Domains",
    fam_org_wizard_feat_domains_desc: "Share custom domains across members",
    fam_org_wizard_feat_retention: "Retention",
    fam_org_wizard_feat_retention_desc: "Auto-delete trash, spam, and old mail",
    fam_org_wizard_not_now: "Not now",
    fam_org_wizard_get_started: "Get started",
    fam_org_wizard_invite_title: "Invite your first member",
    fam_org_wizard_invite_desc: "They'll receive an email with a link to join.",
    fam_org_wizard_member_placeholder: "member@example.com",
    fam_org_wizard_storage_label: "Storage for this member",
    fam_org_wizard_pool_remaining: "{{count}} GB remaining in pool",
    fam_org_wizard_back: "Back",
    fam_org_wizard_skip: "Skip for now",
    fam_org_wizard_send_invite: "Send invite",
    fam_org_wizard_done_title_sent: "Invite sent. Explore your plan.",
    fam_org_wizard_done_title: "Explore your family plan",
    fam_org_wizard_done_desc_sent:
      "Invite sent to {{email}}. They have 7 days to accept.",
    fam_org_wizard_done_desc:
      "Here's everything you can configure from the tabs above.",
    fam_org_wizard_invite_sent_to: "Invite sent to {{email}}",
    fam_org_wizard_grid_security: "Security",
    fam_org_wizard_grid_security_desc:
      "Require 2FA and set session limits for all members",
    fam_org_wizard_grid_groups: "Groups",
    fam_org_wizard_grid_groups_desc:
      "Create shared inboxes that route to multiple members",
    fam_org_wizard_grid_filters: "Filters",
    fam_org_wizard_grid_filters_desc:
      "Block senders and apply rules across all member inboxes",
    fam_org_wizard_grid_domains: "Domains",
    fam_org_wizard_grid_domains_desc:
      "Share a custom domain so members can send from it",
    fam_org_wizard_grid_retention: "Retention",
    fam_org_wizard_grid_retention_desc:
      "Set auto-delete schedules for trash, spam, and sent mail",
    fam_org_wizard_grid_activity: "Activity log",
    fam_org_wizard_grid_activity_desc:
      "See every admin action: invites, removals, policy changes",
    fam_org_wizard_done: "Done",
    fam_org_plan_upgraded: "Plan upgraded",
    fam_org_invalid_email: "Enter a valid email address",
    fam_org_invalid_storage: "Enter a storage amount of at least 1 GB",
    fam_org_invite_revoked_toast: "Invite revoked",
    fam_org_member_removed_toast: "Member removed",
    fam_org_admin_transferred_toast: "Admin transferred",
    family_per_member: "Per member",
    family_seat_upgrade_msg:
      "All {{count}} seats used. Upgrade to the Family plan for up to 6 members.",
    family_billing_section: "Billing",
    family_billing_empty: "No billing history yet.",
    family_billing_view_all: "View all billing",
    family_setting_up: "Setting up your family plan...",
    family_storage_updated: "Storage updated",
    family_plan_billing_notice:
      "You're on the {{plan_name}} plan. Manage members, storage, and settings in the Family tab.",
    go_to_family_settings: "Go to Family settings",
    switch_billing_loss:
      "Switching to monthly billing costs you an extra {{amount}} per year.",
    billing_switched: "Billing cycle switched",
    failed_switch_billing:
      "Couldn't switch your billing cycle. Try again. Your current cycle is still active.",
    current_billing_interval: "Billed {{interval}}",
    switching_billing: "Switching...",
    daily: "Daily",
    weekly: "Weekly",
    biweekly: "Biweekly",
    monthly: "Monthly",
    unlimited: "Unlimited",
    test_notification: "Test notification",
    test_notification_body: "This is a test notification from Aster Mail",
    five_minutes: "5 minutes",
    fifteen_minutes: "15 minutes",
    thirty_minutes: "30 minutes",
    one_hour: "1 hour",
    two_hours: "2 hours",
    four_hours: "4 hours",
    eight_hours: "8 hours",
    five_keys: "5 keys",
    ten_keys: "10 keys",
    twenty_five_keys: "25 keys",
    auto_lock_after: "Automatically lock after {{duration}} of inactivity",
    hours: "{{count}} hours",
    hours_one: "{{count}} hour",
    days: "{{count}} days",
    days_one: "{{count}} day",
    failed_get_auth_data: "Couldn't load your sign-in info. Try again.",
    downgrade: "Downgrade",
    upgrade: "Upgrade",
    downgrade_scheduled: "Downgrade scheduled for end of current period",
    upgrade_to: "Upgrade to {{name}}",
    get_plan: "Get {{name}}",
    save_percent: "Save {{percent}}%",
    downgrade_to: "Downgrade to {{name}}",
    billing_banner_title: "Get more with Aster",
    billing_banner_subtitle:
      "Upgrade your plan or purchase additional storage to keep your privacy protected.",
    billing_banner_cta: "Explore options",
    storage_addons: "Additional storage",
    storage_addons_monthly_note:
      "Add-ons renew every month and are billed separately from your plan. If you pay with crypto, you choose how long to prepay.",
    storage_addons_yearly_note:
      "Add-ons renew every year and are billed separately from your plan. If you pay with crypto, you choose how long to prepay.",
    storage_addon_supernova_nudge:
      "If you need more than 1 TB, consider Supernova, which includes 5 TB of storage.",
    storage_addon_add_size: "Add {{size}}",
    storage_addon_usage_near:
      "Your storage is almost full. Add more space to keep receiving mail.",
    storage_addon_usage_full:
      "Your storage is full. Add more space to keep receiving mail.",
    bill_addon_summary: "{size} of extra storage",
    bill_addon_pick_size: "Choose how much to add",
    storage_addons_description:
      "To get more space, add encrypted storage to your account.",
    per_month_short: "/mo",
    add_storage: "Add storage",
    popular: "Popular",
    best_value: "Best value",
    storage_purchase_coming_soon: "Storage add-ons aren't available yet.",
    purchase_addon: "Purchase add-on",
    addon_purchased: "Storage add-on purchased.",
    subscription_activated: "Subscription activated.",
    cancel_addon: "Cancel",
    addon_cancelled: "Storage add-on canceled.",
    active_addons: "Your active add-ons",
    no_active_addons: "No active storage add-ons.",
    addon_limit_one_active:
      "You already have an active storage add-on. Cancel it before purchasing a new one.",
    confirm_cancel_addon: "Cancel storage add-on",
    confirm_cancel_addon_description:
      "Cancel this storage add-on? Your extra storage stays available until the end of the current billing period.",
    addon_purchase_failed:
      "Couldn't start the add-on purchase. Try again. Your billing is unchanged.",
    addon_cancel_failed:
      "Couldn't cancel your storage add-on. Try again. Your add-on is still active.",
    addon_purchase_success: "Redirecting to checkout...",
    addon_checkout_opened: "Complete your purchase in the new tab.",
    plan_recommended: "Recommended",
    plan_top_tier_title: "You're on the top plan",
    plan_top_tier_note:
      "{{plan}} includes the most storage of any plan. If you ever need more room, you can add extra storage.",
    plan_add_storage_link: "Add more storage",
    plan_current_title: "You're on {{plan}}",
    plan_current_note:
      "You've used {{percent}}% of your storage, so you have room to spare.",
    plan_storage_tight_note:
      "You've used {{percent}}% of your storage. {{plan}} gives you more room.",
    money_back_guarantee: "30-day money-back guarantee",
    plan_every_plan_includes:
      "Every plan includes end-to-end encryption, zero-access storage, and open-source apps.",
    cancel_anytime: "Cancel anytime",
    billed_annually: "billed annually",
    save_annually_hint: "Save 20% with yearly",
    per_year_short: "/yr",
    save_yearly: "Save {{amount}}",
    plan_most_popular: "Most popular",
    plan_billed_monthly: "Billed monthly",
    billing_monthly: "Monthly",
    billing_yearly: "Yearly",
    subscribe: "Subscribe",
    free_plan_includes: "3 aliases \u00b7 1 custom domain",
    upgrade_for_more: "Upgrade for more storage, aliases, and features",
    free_upgrade_title: "Get more with {{plan}}",
    free_upgrade_price_note: "Plans start at {{price}} a month.",
    upgrade_for_more_short: "Upgrade for more",
    plans_coming_soon: "Plan subscriptions aren't available yet.",
    free_plan_description:
      "Paid plans add more storage, more aliases, and custom domains.",
    free_plan_banner_title: "You\u2019re on the Free plan",
    plan_f_storage: "{{value}} encrypted storage",
    plan_f_attachments: "Up to {{value}} attachments",
    plan_f_aliases: "{{value}} email aliases",
    plan_f_domains: "{{value}} custom domains",
    plan_f_send_limit: "{{value}} daily emails",
    plan_f_templates: "{{value}} email templates",
    plan_f_read_receipts: "Read receipts",
    plan_tip_attachments:
      "The total size of all attachments on one message. A single file can be up to 50 MB.",
    plan_tip_signed_in_accounts:
      "How many Aster accounts you can keep signed in on the same device at the same time. Each account remains its own subscription; switching between them prompts for that account's password.",
    plan_tip_send_limit:
      "Counts addresses outside Aster and resets daily at 00:00 UTC. New accounts start lower and reach the full limit during their first week.",
    plan_tip_ghost_aliases:
      "Send emails from a randomized address so recipients can never trace it back to your real identity.",
    plan_tip_smart_folders:
      "Automatically organize emails into folders based on rules you define.",
    plan_tip_folder_lock:
      "Lock sensitive folders behind a separate password for an extra layer of security.",
    plan_tip_sender_pinning:
      "Lock an alias to specific senders - only they can reach you through it.",
    plan_tip_alias_rules:
      "Block or trash emails per alias based on sender or subject.",
    plan_tip_reverse_alias:
      "Reply to any email without revealing your real address.",
    plan_tip_alias_directory:
      "Mail sent to anything.key@{{domain}} creates a new alias automatically.",
    plan_tip_instant_alias_delete:
      "Delete aliases and expire ghost aliases right away. Supernova skips the 30-day wait.",
    plan_tip_zero_knowledge:
      "We can't read your stored mail, even if compelled to. Your keys are encrypted with your password before they're stored, so we never see them unencrypted.",
    plan_tip_tracker_protection:
      "Invisible tracking pixels are stripped before emails reach your inbox.",
    plan_tip_key_rotation:
      "Automatically rotate your encryption keys at regular intervals for stronger security.",
    plan_tip_imap_smtp:
      "Connect Apple Mail, Thunderbird, Outlook, or any IMAP client. Powered by the Aster Bridge companion app running on your device.",
    plan_tip_external_accounts:
      "Link and sync emails from external providers like Gmail or Outlook directly in Aster via IMAP or POP3.",
    plan_tip_carddav:
      "Sync your contacts to Contacts on macOS and iOS, DAVx5 on Android, or any CardDAV client. Powered by the Aster Bridge companion app running on your device.",
    plan_tip_alias_avatars:
      "Set unique profile pictures for each alias and custom domain address.",
    plan_f_custom_themes: "Custom themes",
    plan_f_smart_folders: "Smart folders",
    plan_f_imap_smtp: "IMAP & SMTP access",
    plan_f_imap_smtp_bridge: "Mail-app access (IMAP & SMTP) via Aster Bridge",
    plan_f_bridge_hint:
      "Runs through the Aster Bridge companion app on your device.",
    plan_f_external_accounts: "External accounts (IMAP & POP3)",
    plan_f_signed_in_accounts: "Signed-in accounts",
    plan_f_caldav: "Calendar sync across your devices",
    plan_f_encrypted_exports: "Encrypted exports",
    plan_f_hardware_keys: "Hardware security keys",
    plan_f_api_access: "API access",
    plan_f_support_email: "Email support",
    plan_f_support_priority: "Priority support",
    plan_f_tracker_protection: "Tracker protection",
    plan_f_support_dedicated: "Dedicated live support",
    plan_f_ghost_aliases: "{{value}} ghost aliases/month",
    plan_f_signatures: "{{value}} HTML signatures",
    plan_f_mail_rules: "{{value}} mail filters & rules",
    plan_f_unlimited_folders: "Unlimited folders & labels",
    plan_f_unlimited_filters: "Unlimited custom filters",
    plan_f_vacation_reply: "Vacation auto-reply",
    plan_f_catch_all: "Catch-all email address",
    plan_f_auto_forwarding: "Automatic forwarding",
    plan_f_subscription_manager: "Subscription manager",
    plan_f_carddav_import: "CardDAV contact import",
    plan_f_contact_merge: "Contact merge wizard",
    plan_f_encrypted_export: "Encrypted export",
    plan_f_password_folders: "Password-protected folders",
    plan_f_custom_key_rotation: "Custom key rotation intervals",
    plan_f_multi_accounts: "{{value}} multi-accounts",
    feature_linked_accounts: "Linked accounts",
    plan_f_receipt_tracking: "Receipt & shipping tracking",
    plan_f_early_access: "Early access to new features",
    plan_desc_ghost_aliases:
      "Send from a random address that hides your identity",
    plan_desc_advanced_aliases: "Avatars, sender pinning, and per-alias rules",
    plan_desc_catch_all: "Receive mail sent to any address at your domain",
    plan_desc_apps: "Connect any mail app through Aster Bridge",
    plan_desc_vanguard: "Extra defense against phishing and trackers",
    plan_desc_smart_folders: "Folders that fill themselves from your rules",
    plan_desc_folder_lock: "Lock private folders behind a second password",
    plan_desc_external_accounts: "Read your other mailboxes inside Aster",
    plan_desc_alias_directory: "New aliases are created as mail arrives",
    plan_desc_multi_accounts: "Stay signed in to several accounts at once",
    plan_desc_instant_alias_delete: "Remove aliases without the 30-day wait",
    plan_desc_encrypted_exports: "Download your mail as an encrypted archive",
    plan_desc_support_dedicated:
      "Live chat with a contact who knows your account",
    plan_desc_early_access: "Try new features before everyone else",
    plan_feat_storage_50: "50 GB encrypted storage",
    plan_feat_storage_500: "500 GB encrypted storage",
    plan_feat_storage_5tb: "5 TB encrypted storage",
    plan_feat_aliases_15: "15 email aliases",
    plan_feat_aliases_unlimited: "Unlimited email aliases",
    plan_feat_domains_5: "5 custom domains",
    plan_feat_domains_30: "30 custom domains",
    plan_feat_domains_unlimited: "Unlimited custom domains",
    plan_feat_attachments_50: "50 MB attachments",
    plan_feat_attachments_100: "100 MB attachments",
    plan_feat_attachments_250: "250 MB attachments",
    plan_feat_mail_rules_unlimited: "Unlimited mail rules",
    plan_feat_e2ee: "End-to-end encryption",
    plan_feat_zero_knowledge: "Zero-access architecture",
    plan_feat_tracker: "Tracker & remote-image blocking",
    plan_feat_advanced_aliases: "Advanced aliases",
    plan_feat_catch_all: "Catch-all email address",
    plan_feat_auto_forward: "Auto-forward & vacation reply",
    plan_feat_priority_support: "Priority support",
    plan_feat_imap_smtp: "Use your favorite mail app (via Aster Bridge)",
    plan_feat_folder_lock: "Folder locking",
    plan_feat_smart_folders: "Smart folders",
    plan_feat_vanguard: "Aster Vanguard",
    plan_feat_read_receipts: "Read receipts",
    plan_f_unlimited_contacts: "Unlimited contacts",
    plan_f_unlimited_snoozed: "Unlimited snoozed emails",
    plan_f_unlimited_scheduled: "Unlimited scheduled sends",
    plan_f_auto_delete_spam: "Auto-delete spam & trash",
    plan_f_quiet_hours: "Quiet hours",
    plan_f_alias_avatars: "Custom alias & domain avatars",
    category_advanced_aliases: "Advanced aliases",
    feature_extra_alias_domains: "Extra alias domains",
    feature_alias_sender_pinning: "Sender pinning",
    feature_per_alias_rules: "Per-alias rules (block & filter)",
    feature_alias_stats_restore: "Alias stats & restore",
    feature_soft_delete_restore: "Soft-delete & restore",
    feature_alias_directory: "Directory auto-create",
    feature_instant_alias_delete: "Instant alias deletion",
    feature_reverse_alias: "Reply from alias",
    encrypted_storage_suffix: "encrypted storage",
    email_aliases_suffix: "email aliases",
    custom_domains_suffix: "custom domains",
    attachments_suffix: "attachments",
    mail_rules_suffix: "mail rules",
    f_e2ee: "End-to-end encryption",
    f_zero_knowledge: "Zero-access architecture",
    f_tracker_protection_long: "Tracker & remote-image blocking",
    f_auto_forward: "Auto-forward & vacation reply",
    f_folder_lock: "Folder locking",
    storage_approaching_title: "Storage is filling up.",
    storage_approaching_description:
      "You've used over 75% of your storage. To avoid running out, delete some old emails or upgrade your plan.",
    storage_warning_title: "You are running low on storage.",
    storage_warning_description:
      "You've used over 90% of your storage. To keep receiving mail, delete some emails or upgrade your plan.",
    storage_overview_description:
      "See what's using your space and clear out what you don't need.",
    storage_promo_title: "Save on more storage",
    storage_promo_body:
      "Get {{percent}}% off your first {{months}} months of extra storage.",
    storage_promo_body_singular:
      "Get {{percent}}% off your first month of extra storage.",
    storage_promo_note:
      "The discount applies to your first storage add-on only.",
    storage_select_option_first: "To buy more storage, select an option first.",
    storage_promo_cta: "See add-ons",
    storage_used_of_total: "{{used}} of {{total}} used",
    storage_hero_title: "Aster storage",
    inbox_footer_legal: "Legal",
    inbox_footer_terms: "Terms",
    inbox_footer_privacy: "Privacy",
    inbox_footer_other_device_activity:
      "Last activity on another device: {{time}}",
    inbox_footer_only_this_device: "Only this device is signed in",
    storage_nudge_almost_title: "Storage is almost full",
    storage_nudge_critical_title: "You're almost out of storage",
    storage_nudge_full_title: "Your storage is full",
    storage_nudge_offer: "Get {{size}} more for {{price}} a month",
    storage_nudge_offer_generic: "Upgrade your plan to get more storage",
    storage_nudge_body:
      "When your storage fills up, you can't send or import mail.",
    storage_nudge_full_body:
      "You can't send or import mail until you free up space. Your existing mail is safe.",
    storage_nudge_free_up: "Free up space",
    storage_nudge_get_storage: "Get storage",
    storage_free_space: "{{size}} free, {{percent}} of your storage used",
    storage_breakdown_title: "What's using your storage",
    storage_breakdown_empty: "Nothing is using your storage yet.",
    storage_col_category: "Category",
    storage_col_items: "Items",
    storage_items_count: "{{count}} items",
    storage_items_count_one: "{{count}} item",
    storage_col_size: "Size",
    storage_col_share: "Share",
    storage_capacity_title: "Capacity",
    storage_included_with_plan: "Included with your plan",
    storage_from_addons: "From add-ons",
    storage_family_allocation: "Your family allocation",
    storage_member_allocation_title: "Family storage allocation",
    storage_manage_family: "Manage family",
    storage_unassigned: "{{size}} not assigned",
    storage_family_plan_shared: "Your plan includes {{size}}, shared across your family.",
    storage_total_capacity: "Total capacity",
    storage_available: "Available",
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
    storage_cleanup_done: "Storage freed",
    storage_cleanup_failed: "Couldn't free up space. Try again.",
    storage_cleanup_confirm:
      "This permanently deletes {{count}} items and frees {{size}}. You can't undo this.",
    storage_locked_title: "Your storage is full.",
    storage_locked_description:
      "New mail is paused until you free up space. To receive mail again, delete some emails or upgrade your plan. Your existing mail is safe.",
    storage_locked_bounce_warning:
      "Incoming mail will be turned away in {{days}} days unless you free up space. To keep receiving mail, delete some emails or upgrade your plan.",
    storage_full:
      "Your storage is full. To make room, upgrade your plan or remove some emails.",
    plan_limit_reached:
      "You have reached the limit for your current plan. Upgrade your plan or remove some items to make room.",
    upgrade_to_unlock: "Upgrade for more",
    usage_overview: "Usage overview",
    usage_overview_description:
      "Track your current usage across plan features.",
    usage_aliases: "Email aliases",
    usage_domains: "Custom domains",
    usage_templates: "Email templates",
    usage_signatures: "Signatures",
    usage_ghost_aliases: "Ghost aliases this month",
    usage_storage: "Storage",
    usage_of: "{{current}} of {{limit}}",
    usage_unlimited: "Unlimited",
    usage_at_limit: "At limit",
    usage_loading: "Loading usage data...",
    usage_filters: "Custom filters",
    usage_custom_categories: "Custom categories",
    upgrade_headroom_title: "Get more {{resource}}",
    upgrade_headroom_subtitle:
      "You're using {{current}} of {{max}} {{resource}} on {{plan}}. Upgrade to raise the limit.",
    upgrade_modal_title: "You've reached your plan limit",
    plan_picker_limit_subtitle:
      "You reached the {{resource}} limit on {{plan}}.",
    plan_picker_generic_subtitle: "You reached a limit on your plan.",
    plan_picker_storage_subtitle:
      "New mail is paused until you free up space or upgrade.",
    plan_picker_family_link: "See family plans",
    plan_picker_individual_link: "See individual plans",
    plan_required_for_aliases: "{{plan}} plan required for more email aliases",
    plan_required_for_domains: "{{plan}} plan required for more custom domains",
    plan_required_for_templates:
      "{{plan}} plan required for more email templates",
    plan_required_for_signatures: "{{plan}} plan required for more signatures",
    plan_required_for_filters: "{{plan}} plan required for more custom filters",
    plan_required_for_categories:
      "{{plan}} plan required for custom categories",
    plan_required_for_linked_accounts:
      "{{plan}} plan required for more signed-in accounts",
    plan_required_for_synced_accounts:
      "{{plan}} plan required for more synced accounts",
    plan_required_for_send_only_accounts:
      "{{plan}} plan required for more send-only accounts",
    plan_required_for_folders: "{{plan}} plan required for more folders",
    plan_required_for_storage: "{{plan}} plan required for more storage",
    plan_required_for_advanced_aliases:
      "{{plan}} plan required for advanced alias settings",
    plan_required_for_alias_photos: "{{plan}} plan required for alias photos",
    plan_required_for_alias_rules: "{{plan}} plan required for alias rules",
    plan_required_for_external_relay:
      "{{plan}} plan required for external relay",
    plan_required_for_auto_delete:
      "{{plan}} plan required for automatic spam and trash cleanup",
    plan_required_for_auto_forwarding:
      "{{plan}} plan required for auto-forwarding",
    plan_required_for_catch_all:
      "{{plan}} plan required for catch-all addresses",
    plan_required_for_priority_support:
      "{{plan}} plan required for priority support",
    plan_required_for_quiet_hours: "{{plan}} plan required for Quiet Hours",
    plan_required_for_remove_branding:
      "{{plan}} plan required for removing Aster branding",
    plan_required_for_vacation_reply:
      "{{plan}} plan required for vacation replies",
    plan_required_for_directories:
      "{{plan}} plan required for alias directories",
    plan_required_for_contact_merge:
      "{{plan}} plan required for merging duplicate contacts",
    plan_required_for_key_rotation:
      "{{plan}} plan required for custom key rotation",
    plan_required_for_encrypted_export:
      "{{plan}} plan required for encrypted export",
    plan_required_for_mta_sts: "{{plan}} plan required for MTA-STS hosting",
    plan_required_for_locked_folders:
      "{{plan}} plan required for password-protected folders",
    plan_required_for_dedicated_support:
      "{{plan}} plan required for dedicated support",
    plan_required_for_early_access: "{{plan}} plan required for early access",
    plan_required_for_receipt_tracking:
      "{{plan}} plan required for receipt and shipping tracking",
    plan_required_for_primary_renames:
      "{{plan}} plan required for changing your primary address",
    plan_required_for_display_address:
      "{{plan}} plan required for choosing a display address",
    plan_required_for_sender_pinning:
      "{{plan}} plan required for sender pinning",
    plan_required_for_reverse_contacts:
      "{{plan}} plan required for more reverse contacts",
    upgrade_modal_description_specific:
      "You've reached the {{resource}} limit on the {{plan}} plan. Upgrade to get more.",
    upgrade_modal_description_generic:
      "You've reached a limit on your current plan. Upgrade to get more.",
    usage_linked_accounts: "Signed-in accounts",
    upgrade_linked_accounts_note:
      "Your accounts aren't affected. This limit is how many accounts this device keeps signed in at the same time.",
    upgrade_linked_accounts_link: "Read how multiple accounts work",
    upgrade_generic_resource: "Plan limit",
    upgrade_perk_storage: "More storage for years of mail",
    upgrade_perk_aliases: "More aliases and custom domains",
    upgrade_perk_domains: "Advanced filters, signatures, and templates",
    upgrade_perk_features: "Vacation replies, scheduled send, and more",
    upgrade_view_plans: "View plans",
    upgrade_buy_storage: "Buy storage",
    upgrade_inline_card_title: "You've reached your plan limit",
    upgrade_inline_card_description:
      "To make room, upgrade your plan or remove some items.",
    promo_code: "Promo code",
    promo_code_placeholder: "Enter promo code",
    apply_promo: "Apply",
    promo_applied: "Promo code applied",
    promo_invalid:
      "This promo code is not valid. Check the code and try again.",
    promo_expired: "This promo code is no longer active.",
    promo_already_used: "You've already used this promo code on your account.",
    promo_discount_percent: "{{value}}% off",
    promo_discount_fixed: "${{value}} off",
    promo_validating: "Validating...",
    promo_applying: "Applying...",
    promo_apply: "Apply",
    promo_then_reverts:
      "Then reverts to {{price}}{{interval}} after {{months}} months",
    promo_once_reverts:
      "Applies to your {{period}} only, then reverts to {{price}}{{interval}}",
    promo_forever: "Applied for the lifetime of the subscription",
    discount_first_year: "First year",
    discount_first_month: "First month",
    checkout_title: "Complete your purchase",
    checkout_term_title: "Subscription length",
    checkout_term_save: "Save {{amount}}",
    checkout_term_per_month: "{{amount}}/month",
    checkout_term_crypto_only: "Crypto only",
    billing_onion_card_notice:
      "To pay by card, sign in at app.astermail.org. Payments on this address use crypto.",
    checkout_card_term_unavailable:
      "The 2-year term is available when you pay with crypto.",
    checkout_term_total: "{{amount}} total",
    checkout_method_description: "Choose how you want to pay.",
    checkout_method_card_note: "Renews automatically until you cancel.",
    checkout_method_crypto_note:
      "Pay once for the length you choose. Nothing renews automatically.",
    checkout_method_title: "Payment method",
    checkout_description: "Enter your payment details to subscribe.",
    autorenew_notice:
      "Your subscription renews automatically at {amount} until you cancel it. To avoid the next charge, cancel in Settings before your renewal date.",
    autorenew_notice_short:
      "Your plan renews automatically when you pay by card. To avoid the next charge, cancel in Settings before your renewal date.",
    payment_complete: "Payment complete",
    payment_success: "Payment successful",
    billing_checkout_cancelled:
      "Checkout canceled. Nothing was charged. You can try again anytime from Settings.",
    upgrade_resume_title: "Finish your upgrade",
    upgrade_resume_description:
      "You left checkout before paying. Pick up where you left off.",
    payment_failed:
      "Couldn't charge your payment method. Try again, or update your payment method in Settings > Billing.",
    finish_plan_setup_title: "Finish setting up your {{plan}} plan",
    finish_plan_setup_message:
      "You closed checkout before paying. Your account stays on the free plan until you finish.",
    finish_plan_setup_action: "Finish setting up",
    yearly_switch_title: "Switch to yearly and save {{amount}} a year",
    yearly_switch_body:
      "You pay {{monthly}} a month now. On the yearly plan that works out to {{yearly_monthly}} a month, and your next invoice is adjusted for the time you already paid for.",
    yearly_switch_action: "Switch to yearly",
    win_back_offer_title: "Your {{discount}} is waiting",
    win_back_offer_expires_today: "This is the last day to use it.",
    win_back_offer_expires_tomorrow: "It ends tomorrow.",
    win_back_offer_expires_in: "It ends in {{days}} days.",
    win_back_offer_auto_applied:
      "The discount is on your account, so checkout applies it for you. Code {{code}}.",
    win_back_offer_action: "Choose a plan",
    payment_activation_pending:
      "Your payment went through, but your plan is not active yet. Refresh in a moment. If it stays inactive, contact support.",
    payment_processing_delayed:
      "Your payment is being processed. It may take a moment to activate.",
    payment_details: "Payment details",
    card_number: "Card number",
    card_expiry: "Expiration",
    card_cvc: "Security code",
    cardholder_name: "Name on card",
    billing_postal: "ZIP / Postal code",
    processing_payment: "Processing payment...",
    subscribe_now: "Subscribe now",
    stripe_secure_notice: "Secured by Stripe. Your payment info is encrypted.",
    preparing_checkout: "Preparing checkout...",
    first_addon_discount_applied:
      "Your first {{months}} months are {{percent}}% off",
    first_addon_discount_applied_singular:
      "Your first month is {{percent}}% off",
    credits_will_be_applied:
      "{{amount}} in credits will be applied at checkout",
    checkout_method_card: "Card",
    checkout_method_wallet: "Apple / Google Pay",
    checkout_method_sepa: "SEPA",
    checkout_method_cashapp: "Cash App",
    checkout_method_crypto: "Crypto",
    crypto_pay_now: "Pay with crypto",
    crypto_select_term:
      "Select a term. You're charged once in USDC, and your plan stays active until the end of the term. It doesn't renew automatically.",
    cashapp_redirect_notice:
      "You'll be redirected to Cash App to approve this payment. Return here once approved to finish.",
    checkout_card_number: "Card number",
    checkout_card_expiry: "Expiry",
    checkout_card_cvc: "CVC",
    checkout_cardholder_name: "Cardholder name",
    checkout_iban: "IBAN",
    checkout_billing_email: "Billing email",
    checkout_billing_postal: "Postal code",
    checkout_pay_now: "Pay now",
    stripe_not_configured: "Payment system is not configured.",
    try_again: "Try again",
    view_all_features: "View all features",
    plan_everything_in: "Everything in {{plan}}, plus",
    compare_features_show: "Compare features by plan",
    compare_features_hide: "Hide comparison",
    plan_compare_included: "Included",
    plan_compare_not_included: "Not included",
    compare_plans: "Compare all plans",
    feature: "Feature",
    manage_payment_methods: "Manage payment methods",
    payment_methods_title: "Payment methods",
    payment_methods_description: "Manage your saved payment methods",
    add_payment_method: "Add payment method",
    default_card: "Default",
    card_expires: "Expires",
    adding_card: "Adding...",
    card_added: "Payment method added",
    payment_retry_succeeded:
      "Your payment went through. Your plan stays active.",
    payment_retry_failed:
      "Your bank declined the card. Try a different payment method.",
    card_removed: "Payment method removed",
    default_updated: "Default payment method updated",
    payment_settled:
      "Default payment method updated. Your outstanding balance is paid.",
    payment_still_due:
      "Your card is saved, but your outstanding balance was not paid. Try a different card to keep your plan.",
    no_payment_methods: "No payment methods saved",
    save_card: "Save card",
    cancel_reason_title: "Before you go",
    cancel_reason_description:
      "What made you decide to cancel? This is optional and helps us improve.",
    cancel_reason_too_expensive: "Too expensive",
    cancel_reason_not_using: "I am not using it enough",
    cancel_reason_missing_feature: "Missing a feature I need",
    cancel_reason_switched_provider: "Switched to another provider",
    cancel_reason_bugs: "Too many bugs or problems",
    cancel_reason_privacy_trust: "Privacy or trust concerns",
    cancel_reason_just_testing: "I was only testing it out",
    cancel_reason_other: "Another reason",
    cancel_reason_delivery_problems: "Email delivery problems",
    cancel_reason_payment_issue: "Payment or billing problems",
    cancel_reason_no_auto_renew: "I do not want automatic renewal",
    cancel_reason_duplicate_account: "I have another Aster account",
    cancel_reason_placeholder_delivery_problems:
      "Which messages failed to send or arrive?",
    cancel_reason_placeholder_payment_issue:
      "What went wrong with the payment?",
    cancel_reason_placeholder_no_auto_renew: "How would you prefer to pay?",
    cancel_reason_placeholder_duplicate_account:
      "Why are you keeping the other account?",
    cancel_reason_text_placeholder: "Anything you want to add? (optional)",
    cancel_reason_placeholder_too_expensive: "What price would have felt fair?",
    cancel_reason_placeholder_not_using:
      "What would have made this part of your routine?",
    cancel_reason_placeholder_missing_feature: "Which feature do you need?",
    cancel_reason_placeholder_switched_provider:
      "Which service did you move to, and what won you over?",
    cancel_reason_placeholder_bugs: "Which problem affected you most?",
    cancel_reason_placeholder_privacy_trust: "What raised the concern?",
    cancel_reason_placeholder_just_testing: "What were you hoping to find out?",
    cancel_reason_placeholder_other: "What made you decide to cancel?",
    cancel_not_cancellable:
      "This subscription can't be canceled in the app. Contact support to cancel it.",
    cancel_failed:
      "Your plan wasn't canceled. Your billing is unchanged, so you can try again.",
    cancel_reason_continue: "Continue",
    cancel_impact_title: "What changes if you cancel",
    cancel_impact_description:
      "Your plan stays active until {{date}}. After that:",
    cancel_impact_description_nodate: "When your current billing period ends:",
    cancel_impact_loading: "Checking what changes for your account...",
    cancel_impact_unavailable:
      "Couldn't load the details. You can still cancel.",
    cancel_impact_storage: "Storage drops from {{current}} to {{after}}.",
    cancel_impact_storage_over:
      "You are using {{used}}, which is over that limit. While you are over it, incoming mail is rejected, and after 7 days it is rejected permanently.",
    cancel_impact_aliases:
      "{{count}} aliases stop receiving mail {{days}} days later.",
    cancel_impact_aliases_one:
      "{{count}} alias stops receiving mail {{days}} days later.",
    cancel_impact_domains: "{{count}} custom domains are suspended.",
    cancel_impact_domains_one: "{{count}} custom domain is suspended.",
    cancel_impact_catch_all: "Catch-all addressing is turned off.",
    cancel_impact_templates: "{{count}} email templates are disabled.",
    cancel_impact_templates_one: "{{count}} email template is disabled.",
    cancel_impact_signatures: "{{count}} signatures are disabled.",
    cancel_impact_signatures_one: "{{count}} signature is disabled.",
    cancel_impact_family:
      "{{count}} family members move to a {{days}}-day grace period.",
    cancel_impact_family_one:
      "{{count}} family member moves to a {{days}}-day grace period.",
    cancel_impact_family_addresses:
      "{{count}} reserved family addresses are released.",
    cancel_impact_family_addresses_one:
      "{{count}} reserved family address is released.",
    cancel_impact_features: "{{count}} paid features are switched off.",
    cancel_impact_features_one: "{{count}} paid feature is switched off.",
    cancel_impact_reactivate_hint:
      "Nothing is deleted. Resubscribing restores what was disabled, up to your new plan's limits.",
    cancel_impact_continue: "Continue to cancel",
    cancel_offer_yearly_title: "Pay yearly instead",
    cancel_offer_yearly_description:
      "You can keep your plan and pay less by billing once a year.",
    cancel_offer_both_title: "Ways to pay less",
    cancel_offer_both_description:
      "You can pay yearly for your current plan, or move to a lower-priced plan and keep your account.",
    cancel_offer_yearly_body:
      "Keep {{plan}} for {{price}} a month, billed yearly. You save {{amount}} a year compared with monthly billing.",
    cancel_offer_yearly_heading: "{{plan}}, billed yearly",
    cancel_offer_per_month: "a month",
    cancel_offer_yearly_billed:
      "Billed {{total}} once a year. You save {{amount}} compared with monthly billing.",
    cancel_offer_downgrade_detail:
      "Your mail, aliases, and settings stay where they are.",
    cancel_offer_save_badge: "Save {{amount}}",
    cancel_offer_title: "A smaller plan instead",
    cancel_offer_description:
      "You can move to a lower-priced plan and keep your account.",
    cancel_offer_body:
      "{{plan}} is {{price}} a month. Your mail, aliases, and settings stay where they are.",
    cancel_offer_switch: "Switch to {{plan}}",
    cancel_offer_hint:
      "Anything above the smaller plan's limits is turned off the same way it would be if you canceled.",
    cancel_offer_continue: "Continue to cancel",
    cancel_now: "Cancel subscription",
    cancel_see_options: "See ways to keep my plan",
    public_cancel_title: "Cancel your plan",
    public_cancel_description:
      "To cancel a plan without signing in, enter the account address. You get an email with a link to confirm.",
    public_cancel_address_label: "Aster Mail address",
    public_cancel_submit: "Send cancellation link",
    public_cancel_done_title: "Check your inbox",
    public_cancel_done_body:
      "If this address has a plan you can cancel here, a confirmation link goes to its inbox and to its recovery email. Open the link within 24 hours to finish canceling.",
    public_cancel_store_note:
      "If you subscribed through Google Play or the App Store, cancel in that store's subscription settings.",
    public_cancel_invalid: "Enter a valid address.",
    public_cancel_error: "Your request didn't go through. Try again.",
    public_cancel_rate_limited: "Too many requests. Try again later.",
    public_cancel_sign_in: "Sign in instead",
    public_cancel_reason_label: "Reason for canceling (optional)",
    public_cancel_confirm_title: "Confirm your cancellation",
    public_cancel_ends_on: "Your {{plan}} plan ends on {{date}}.",
    public_cancel_ends_period:
      "Your {{plan}} plan ends at the end of the current billing period.",
    public_cancel_confirm_note:
      "You keep every feature until then, and you aren't charged again.",
    public_cancel_confirm_button: "Cancel my plan",
    public_cancel_keep: "Keep my plan",
    public_cancel_alternatives:
      "To pause your plan or switch to a lower price instead, sign in and open Billing.",
    public_cancel_confirmed_title: "Your plan is canceled",
    public_cancel_confirmed_note:
      "A confirmation is on its way to your inbox. To keep your plan after all, sign in, open Billing, and click Reactivate.",
    public_cancel_already_title: "This plan is already canceled",
    public_cancel_link_invalid_title: "This link doesn't work anymore",
    public_cancel_link_invalid_body:
      "Cancellation links work once and expire after 24 hours. To get a new link, enter your address again.",
    public_cancel_request_again: "Get a new link",
    pause_offer_title: "Pause your plan instead",
    pause_offer_description:
      "Take a break for up to 3 months without losing anything.",
    pause_offer_body:
      "You keep {{plan}} until {{date}}. While your plan is paused, you aren't charged, your account uses the free plan's limits, and your addresses keep receiving mail. Nothing is deleted.",
    pause_offer_length_label: "Pause length",
    pause_length_1: "1 month",
    pause_length_2: "2 months",
    pause_length_3: "3 months",
    pause_offer_resume_on: "Billing resumes automatically on {{date}}.",
    pause_offer_action: "Pause instead",
    pause_offer_scheduled_toast:
      "Your pause is scheduled. Billing resumes on {{date}}.",
    pause_offer_failed: "Couldn't pause your plan. Try again.",
    save_offer_title: "A lower price instead",
    save_offer_description: "You can keep your plan and pay less for a while.",
    save_offer_body:
      "Keep {{plan}} at {{percent}}% off for the next {{count}} monthly payments. Your mail, addresses, and settings stay as they are.",
    save_offer_body_one:
      "Keep {{plan}} at {{percent}}% off for your next monthly payment. Your mail, addresses, and settings stay as they are.",
    save_offer_action: "Keep my plan at {{percent}}% off",
    save_offer_hint:
      "After the discount ends, your plan renews at its regular price. This offer is available once per account.",
    save_offer_applied_toast:
      "Your discount is on. You pay {{percent}}% less for the next {{count}} monthly payments.",
    save_offer_applied_toast_one:
      "Your discount is on. You pay {{percent}}% less for your next monthly payment.",
    save_offer_failed: "Couldn't apply the discount. Try again.",
    pause_cancel_note:
      "Your plan is paused, so canceling takes effect right away and billing doesn't resume.",
    pause_scheduled_title: "Pause scheduled",
    pause_scheduled_body:
      "Your plan pauses on {{start}} and billing resumes on {{end}}. Until then, nothing changes.",
    pause_active_title: "Paused until {{date}}",
    pause_active_body:
      "You aren't charged while your plan is paused, and your account uses the free plan's limits. Your mail, addresses, and settings stay as they are.",
    pause_resume_action: "Resume",
    pause_cancel_scheduled_action: "Cancel pause",
    pause_resumed_toast: "Your plan is active again.",
    pause_schedule_cleared_toast:
      "Your pause is canceled, and your plan renews as usual.",
    pause_resume_failed: "Couldn't resume your plan. Try again.",
    cancel_final_title: "Confirm cancellation",
    cancel_final_description:
      "Your {{plan}} plan stays active until {{date}} and doesn't renew after that.",
    cancel_final_description_nodate:
      "Your {{plan}} plan stays active until the end of the current billing period and doesn't renew after that.",
    cancel_final_confirm: "Cancel my plan",
    cancel_confirm_title: "Cancel subscription",
    cancel_confirm_description:
      "Cancel your subscription? Your plan stays active until the end of the current billing period.",
    cancel_enter_password: "Enter your password to confirm cancellation:",
    cancel_password_placeholder: "Enter your password",
    cancel_confirm_button: "Cancel subscription",
    cancel_password_required: "Your password confirms you want to cancel.",
    cancel_password_error:
      "Couldn't cancel your plan. Check your password and try again. Your plan and billing are unchanged.",
    credits: "Credits",
    credits_description:
      "Earn credits through referrals, promo codes, and gift cards. Credits can be applied toward your plan renewals.",
    credit_balance: "Credit balance",
    use_credits_for_renewals: "Use credits for renewals",
    use_credits_for_renewals_description:
      "Automatically apply your credit balance toward plan and add-on renewals. If your balance doesn't cover the full amount, the remainder is charged to your payment method.",
    credits_toggle_updated: "Credit settings updated",
    credits_toggle_failed:
      "Couldn't save this setting. Try again. The previous value is still active.",
    credits_earn_first: "Earn credits to turn this on",
    recent_transactions: "Recent transactions",
    view_all_transactions: "View all",
    no_credits_yet:
      "No credits yet. Earn credits through referrals or gift cards.",
    credit_type_referral_reward: "Referral",
    credit_type_referral_commission: "Commission",
    credit_type_admin_grant: "Bonus",
    credit_type_promo: "Promo",
    credit_type_renewal_deduction: "Renewal",
    credit_type_reversal: "Reversal",
    credit_type_purchase: "Purchase",
    credit_type_install_android: "Android install",
    credit_type_install_desktop: "Desktop install",
    credit_type_install_ios: "iOS install",
    credit_type_refunded: "Refunded",
    credit_type_spent: "Spent",
    credit_type_clawback: "Clawback",
    credit_type_admin_removal: "Removal",
    credit_type_crypto_overpayment: "Overpayment",
    credit_type_crypto_overpayment_reversal: "Overpayment reversal",
    credit_type_prepaid_switch_residual: "Plan change",
    credit_type_prepaid_switch_residual_reversal: "Plan change reversal",
    top_up_credits: "Top up",
    top_up_credits_description:
      "Add credits to your account. Credits apply automatically toward plan renewals.",
    credit_packages_loading: "Loading packages...",
    credit_packages_failed: "Couldn't load credit packages.",
    credit_package_bonus: "+{{ bonus }} bonus",
    credit_package_total: "{{ total }} total",
    buy_credits: "Buy credits",
    buy_credits_crypto: "Pay with crypto",
    buying_credits: "Redirecting...",
    credit_purchase_error: "Couldn't start checkout. Try again.",
    credit_pay_card: "Card",
    credit_pay_crypto: "Crypto",
    credits_added_to_account: "Credits have been added to your account.",
    in_credits: "in credits",
    credit_transactions: "Credit transactions",
    academic_discount_title: "Student and journalist discount",
    academic_discount_description:
      "30% off individual plans for verified students and journalists.",
    academic_intro:
      "Verify your academic email address to receive a personal 30% discount code for Star, Nova, and Supernova plans.",
    academic_email_placeholder: "you@university.edu",
    academic_send_verification: "Send verification",
    academic_sending: "Sending...",
    academic_verification_sent:
      "Verification email sent. Check your academic inbox.",
    academic_pending_title: "Verification pending",
    academic_pending_description:
      "We sent a verification link to your academic email. The link expires in 24 hours.",
    academic_resend: "Resend email",
    academic_resend_cooldown: "Resend in {{ seconds }}s",
    academic_code_ready_title: "Your discount code",
    academic_use_at_checkout:
      "The code is applied automatically at checkout. You can also enter it manually.",
    academic_terms:
      "30% off for 12 months on individual plans. Redeem within 90 days.",
    academic_verified_toast:
      "Academic email verified. Your discount code is ready.",
    academic_failed_toast:
      "Couldn't verify your email. The link may have expired. Request a new one.",
    academic_invalid_email:
      "Use an academic email address, such as one ending in .edu or .ac.uk. If your university uses another domain, contact support.",
    academic_email_in_use:
      "This academic email is already used for a discount.",
    academic_request_failed: "Couldn't send the verification email. Try again.",
    academic_copy_failed: "Couldn't copy the code.",
    academic_captcha_required: "Complete the captcha challenge.",
    academic_captcha_unavailable:
      "Aster Mail can't verify your request right now. Try again later, or request the discount on the web.",
    academic_too_many_attempts:
      "You've sent too many verification requests. Try again later.",
    academic_no_pending_request:
      "Your verification request is no longer pending. Enter your academic email again.",
    academic_journalist_hint:
      "Journalist? Contact support with your press credentials to receive your code.",
    refer_a_friend: "Refer a friend",
    referral_program: "Referral program",
    referral_program_description:
      "Invite a friend to Aster Mail. You both get {{ amount }} of extra storage once they start using their account.",
    your_referral_link: "Your referral link",
    copy_link: "Copy link",
    link_copied: "Link copied to clipboard",
    total_referrals: "Total referrals",
    pending_referrals: "Pending",
    completed_referrals: "Completed",
    credits_earned: "Credits earned",
    referral_how_it_works: "How it works",
    referral_step_share:
      "Share your invite link with friends, family, or colleagues.",
    referral_step_signup:
      "They create an account with your link and start using it.",
    referral_step_earn:
      "You each get {{ amount }} of extra storage, up to {{ max }}.",
    referral_rewards: "Rewards",
    credits_title: "Credits",
    credits_subtitle: "Earn Aster credits by completing different tasks.",
    credits_balance_label: "Available balance",
    credits_balance_note:
      "Credit applies automatically to purchases and renewals on paid plans.",
    credits_shop_plans: "Shop plans",
    credit_task_refer_title: "Refer a friend to Aster",
    credit_task_refer_hint:
      "Earn a percentage of every payment your friend makes once they subscribe.",
    credit_task_refer_cta: "Invite",
    credit_task_ios_title: "Download the Aster app for iOS",
    credit_task_ios_hint_coming: "Coming soon",
    credit_task_earned: "Earned",
    referral_not_eligible: "Referrals are not available right now.",
    referral_not_eligible_description: "Try again later.",
    referral_loading: "Loading referral info...",
    referral_history: "Referral history",
    no_referrals_yet: "No invites yet. Share your link to get started.",
    referral_status_pending: "Pending",
    referral_status_completed: "Completed",
    referral_reward_info:
      "You and your friend each get {{ amount }} of extra storage. Storage arrives once they have used their account for a couple of days, and it stays on your account for as long as they keep using Aster Mail.",
    referral_commission_info:
      "You earn {{ percent }}% of every payment your referrals make, for as long as they stay subscribed.",
    referral_max_credits: "Maximum earnings: {{ value }} per year",
    referral_gauge_earned_label: "Earned",
    total_earned: "Total earned",
    send_referral_to_contacts: "Email all contacts",
    referral_email_subject: "You should try Aster Mail",
    referral_email_body:
      "Hey,\n\nI've been using Aster Mail for a while now and really like it. It stores your mail encrypted with keys that only you hold, so the people who run it can't read your mailbox.\n\nIf you want to give it a try, here's my invite link:\n\n{{ referral_link }}\n\nWe both get {{ amount }} of extra storage once you start using it, so you get something out of it too.\n\nCheers",
    referral_no_contacts: "No contacts found. Add contacts first.",
    referral_loading_contacts: "Loading contacts...",
    referral_your_discount: "Your discount",
    referral_discount_active: "Active",
    referral_discount_redeemed: "Redeemed",
    referral_discount_expired: "Expired",
    referral_discount_auto_apply:
      "Applied automatically at checkout. You don't need to enter it.",
    referral_discount_expires: "Expires {{ date }}",
    invite_friends: "Invite friends",
    invite_sidebar_earned: "{{ amount }} earned",
    referral_storage_headline:
      "Get {{ amount }} of storage for every friend who joins",
    referral_storage_subhead:
      "Your friend gets {{ amount }} too. Storage arrives once they start using their account, up to {{ max }}.",
    referral_storage_earned_badge: "{{ amount }} earned",
    referral_active_referrals: "Active",
    referral_share_button: "Share invite",
    referral_show_qr: "Show QR code",
    referral_hide_qr: "Hide QR code",
    referral_qr_hint: "Point a phone camera at this code to open the invite.",
    referral_qr_alt: "QR code for your Aster Mail invite link",
    referral_share_title: "Join me on Aster Mail",
    referral_share_message:
      "I use Aster Mail for end-to-end encrypted email. Join with my link and we both get {{ amount }} of extra storage.",
    referral_shared: "Invite shared",
    referral_message_copied: "Invite message copied",
    referral_bonus_gauge_label: "Storage earned",
    referral_bonus_max: "Maximum: {{ value }}",
    referral_status_active: "Active",
    referral_email_all_contacts_hint:
      "Sends one message to every contact in your address book.",
    referral_claim_title: "Were you invited?",
    referral_claim_description:
      "Paste the link or code a friend sent you, and you both get {{ amount }} of extra storage. You can add it until {{ date }}.",
    referral_claim_placeholder: "Invite code or link",
    referral_claim_button: "Add code",
    referral_claim_success:
      "Invite added. Your storage arrives once you have been using Aster Mail for a couple of days.",
    referral_claim_invalid: "That invite code isn't valid.",
    referral_commission_headline:
      "Earn {{ percent }}% of every payment your friends make",
    referral_commission_subhead:
      "Share your link. Once a friend subscribes, you earn a share of every payment they make, for as long as they stay subscribed.",
    referral_step_earn_commission:
      "Once they subscribe, you earn {{ percent }}% of every payment they make.",
    referral_share_message_plain:
      "I use Aster Mail for end-to-end encrypted email. Join with my link.",
    referral_email_body_plain:
      "Hey,\n\nI've been using Aster Mail for a while now and really like it. It stores your mail encrypted with keys that only you hold, so the people who run it can't read your mailbox.\n\nIf you want to give it a try, here's my invite link:\n\n{{ referral_link }}\n\nCheers",
    referral_claim_window_closed:
      "The window to add an invite code to this account has closed.",
    referral_claim_already: "This account already has an invite on it.",
    referral_claim_self: "You can't use your own invite code.",
    affiliate_program: "Affiliate program",
    partner_headline: "Earn 20 to 30 percent of every sale",
    partner_description:
      "If you run a review site, blog, channel, or agency, apply for cash commission instead of account credit. You earn it on every web payment a subscriber you refer makes, for as long as they stay subscribed.",
    partner_apply: "Apply to earn more",
    partner_contact_higher: "Ask about higher rates",
    partner_contact: "Contact us",
    partner_contact_subject: "Affiliate program",
    partner_pending_title: "Your application is under review",
    partner_pending_description:
      "You applied on {{ date }}. We reply by email to the address in your application.",
    partner_apply_title: "Apply to the affiliate program",
    partner_apply_description:
      "Tell us about your company and how you plan to feature Aster.",
    partner_field_company: "Company",
    partner_field_website: "Website",
    partner_field_contact_name: "Your name",
    partner_field_contact_email: "Email address",
    partner_field_site_type: "What you run",
    partner_field_audience: "Monthly visitors or followers",
    partner_field_commission: "Commission rate",
    partner_field_plan: "How you plan to promote Aster",
    partner_company_placeholder: "Example Reviews",
    partner_contact_name_placeholder: "Robin Taylor",
    partner_plan_placeholder:
      "I'll add Aster to my guide to private email and review it in a video.",
    partner_site_type_review_site: "Review or comparison site",
    partner_site_type_blog: "Blog or publication",
    partner_site_type_video: "Video or social channel",
    partner_site_type_agency: "Agency or consultancy",
    partner_site_type_other: "Something else",
    partner_audience_under_10k: "Under 10,000",
    partner_audience_10k_100k: "10,000 to 100,000",
    partner_audience_100k_1m: "100,000 to 1 million",
    partner_audience_over_1m: "Over 1 million",
    partner_commission_20: "20 percent",
    partner_commission_30: "30 percent",
    partner_commission_higher: "More than 30 percent",
    partner_choose: "Choose an option",
    partner_higher_rate_hint:
      "In your plan, tell us the rate you want and the audience you can reach.",
    device_type_desktop: "Desktop",
    device_type_mobile: "Mobile",
    device_type_web: "Web browser",
    partner_plan_hint:
      "Include the pages, lists, or videos where Aster would appear.",
    partner_apply_note:
      "We use these details only to review your application. Commission is capped at $5,000 per calendar month, and partners must disclose that they earn it wherever they promote Aster.",
    partner_send: "Send application",
    partner_sent: "Application sent",
    partner_error_company: "Enter your company name.",
    partner_error_website: "Enter a full website address, such as example.com.",
    partner_error_contact_name: "Enter your name.",
    partner_error_choice: "Choose an option.",
    partner_error_plan: "Describe your plan in at least 20 characters.",
    partner_error_rate_limited:
      "You've reached today's limit for applications. Try again tomorrow.",
    partner_error_send:
      "Your application wasn't sent. Try again, or email hello@astermail.org.",
    affiliate_status_title: "Affiliate partner status",
    affiliate_status_description:
      "You are enrolled in the Aster Mail Affiliate Program and earn {{ percent }}% commission on every payment made by subscribers you've referred, for as long as they remain subscribed.",
    affiliate_commission_rate: "Commission rate",
    affiliate_total_earned: "Total earned",
    affiliate_amount_owed: "Amount owed",
    affiliate_paid_out: "Paid out",
    affiliate_brand_badge: "Brand affiliate",
    affiliate_your_link_label: "Your affiliate link",
    affiliate_lifetime_cap: "Monthly earnings cap: {{ value }}",
    affiliate_cap_resets_in: "Resets in {{ days }} days",
    affiliate_info_hint_cap_title: "Monthly earnings cap",
    affiliate_info_hint_cap:
      "Affiliate commissions are capped at {{ value }} per calendar month. Once you reach the cap, no further commission accrues until it automatically resets at the start of the next month, in {{ days }} days.",
    affiliate_info_hint_paid_out_title: "Paid out",
    affiliate_info_hint_paid_out:
      "The total commission that has already been paid out to you across all completed payout requests. This figure does not reset each month.",
    affiliate_info_hint_owed_title: "Amount owed",
    affiliate_info_hint_owed:
      "Your current unpaid commission balance. This is the amount available to request as your next payout, and it accumulates until you request one.",
    affiliate_info_title: "Program terms",
    affiliate_info_step_commission:
      "Commission is earned at a rate of {{ percent }}% on the subscriber's payment amount, before applicable taxes and fees. This is recurring: you earn commission on every renewal payment made by a referred subscriber for as long as they remain subscribed, not only their first payment.",
    affiliate_info_step_cap:
      "Total earnings are capped at {{ value }} per calendar month per brand affiliate. The cap resets automatically at the start of each month, and no additional commission accrues once the monthly limit is reached.",
    affiliate_info_step_payout:
      "A $5 minimum outstanding balance is required to request a payout. Payout requests are reviewed manually by our team and, once approved, are typically processed within 3-5 business days.",
    affiliate_info_step_disclosure:
      "Brand affiliates are required to clearly disclose their affiliate relationship with Aster Mail wherever the program is promoted, in accordance with applicable advertising disclosure regulations.",
    affiliate_info_step_tax:
      "You are solely responsible for reporting and remitting any taxes owed on affiliate earnings in your jurisdiction.",
    affiliate_info_step_tax_reporting:
      "If your total commission earnings reach $2,000 or more in a calendar year, we are required to report your earnings to the applicable tax authority. To do this, we will need a completed W-9 (US persons) or W-8BEN (non-US persons) on file, and further payouts will be paused until we receive it. If a valid form isn't provided, tax law may require us to withhold a portion of future payouts. We will contact you directly if this applies to you.",
    affiliate_info_step_account_binding:
      "Affiliate and brand partner status is linked exclusively to a single Aster Mail account. It cannot be granted, transferred, or duplicated across multiple accounts belonging to the same individual or entity.",
    affiliate_info_footer_note:
      "These terms take effect on your enrollment date and may be updated periodically. If we make a material change that affects your commission rate, monthly cap, or payout terms, we will notify you directly (in-app or by email) before it takes effect. Continued participation after that notice constitutes acceptance of the change.",
    affiliate_payout_processing_note:
      "Payouts are reviewed manually and typically processed within 3-5 business days.",
    affiliate_payout_email_subject: "Affiliate payout request",
    affiliate_payout_instructions:
      "Request your payout below. We'll open a pre-filled email to hello@astermail.org for you.",
    affiliate_copy_template: "Request payout",
    affiliate_template_copied: "Payout request created",
    affiliate_payout_email_body:
      "Hi,\n\nI'd like to request my affiliate payout.\n\nRequest ID: {{ request_id }}\nCommission rate: {{ commission_percent }}%\nTotal earned: {{ total_earned }}\nAlready paid out: {{ total_paid_out }}\nAmount owed: {{ outstanding }}\n\nPlease let me know the next steps.\n\nThanks",
    affiliate_nothing_owed: "You have no outstanding payout to request yet.",
    affiliate_payout_request_failed:
      "Couldn't create a payout request. Try again.",
    affiliate_email_link_button: "Email link",
    affiliate_payout_amount_label: "Amount to request",
    affiliate_payout_amount_max: "Max",
    affiliate_payout_amount_invalid: "Enter a valid amount to request.",
    affiliate_payout_amount_exceeds:
      "That amount is more than your outstanding balance.",
    affiliate_payout_amount_below_minimum: "The minimum payout amount is $5.",
    affiliate_learn_more_irs_confirm_title: "Leave Aster Mail?",
    affiliate_learn_more_irs_confirm:
      "You're about to go to the IRS website (irs.gov) in a new tab.",
    affiliate_payout_history_title: "Payout history",
    affiliate_payout_history_empty: "No payout requests yet.",
    affiliate_payout_status_pending: "Pending",
    affiliate_payout_status_accepted: "Paid",
    affiliate_payout_status_rejected: "Rejected",
    affiliate_payout_requested_on: "Requested {{ date }}",
    billing_address: "Billing address",
    billing_address_description:
      "Add your billing details to appear on invoices.",
    company_name: "Company name",
    vat_number: "VAT number",
    address_line1: "Address line 1",
    address_line2: "Address line 2",
    city: "City",
    state_province: "State / Province",
    postal_code: "Postal code",
    country: "Country",
    save_address: "Save address",
    address_saved: "Billing address saved",
    address_save_failed:
      "Couldn't save your billing address. Try again. Your previous address is still saved.",
    saving: "Saving...",
    redeem: "Redeem",
    redeeming: "Redeeming...",
    data_export: "Export your data",
    data_export_description:
      "Download a copy of all your data, including emails, contacts, and settings.",
    request_export: "Request export",
    requesting_export: "Requesting...",
    export_requested:
      "Export requested. You'll receive an email when it's ready.",
    export_ready: "Your export is ready to download.",
    export_processing: "Export is being prepared...",
    download_export: "Download",
    export_failed:
      "Couldn't start your export. Try again. Your mail is unchanged.",
    biennial: "2-year",
    all_star_features: "Everything in Star, plus:",
    all_nova_features: "Everything in Nova, plus:",
    payment: "Payment",
    cancels: "Cancels",
    renews: "Renews",
    your_feedback: "Send feedback",
    feedback_placeholder: "Describe your idea or the problem you found",
    feedback_not_encrypted:
      "Feedback isn't end-to-end encrypted, so don't include passwords, recovery codes, or other private information.",
    feedback_support_notice:
      "This form is for feedback, ideas, and bug reports. For questions or help with your account, email the support team at {{ email }} instead.",
    feedback_intro:
      "Share an idea, report a bug, or tell the Aster team what you think. Feedback doesn't open a support request, so to get help or a reply, contact support.",
    support_intro:
      "For help with your account, billing, or a problem you can't solve, email the support team.",
    support_email_label: "Email support",
    support_help_label: "Help center",
    support_help_desc: "Find guides and answers to common questions.",
    support_status_label: "Service status",
    support_status_desc: "Check whether Aster Mail is having an outage.",
    support_security_label: "Report a security issue",
    sending: "Sending...",
    send_feedback_button: "Send feedback",
    thank_you_feedback: "Thanks for your feedback.",
    feedback_category_general: "Feedback",
    feedback_category_idea: "Idea",
    feedback_category_bug: "Bug",
    too_many_requests:
      "You're doing that too quickly. Wait a moment and try again.",
    please_log_in_feedback: "To send feedback, sign in.",
    failed_send_feedback: "Couldn't send your feedback. Try again.",
    other_ways_to_reach: "Contact support",
    reset_to_defaults: "Reset to defaults",
    section_reset: "Section reset to defaults",
    reset_all_confirm: "Reset all settings to defaults?",
    reset_section_confirm: "Reset this section?",
    reset_all_type_confirm:
      "This resets all your preferences. Type RESET to confirm.",
    type_to_confirm: "Type {{text}} to confirm.",
    confirm_reset: "Confirm reset",
    delete_account_title: "Delete account",
    delete_account_permanent: "This is permanent and can't be undone",
    delete_account_description:
      "All your emails, folders, contacts, and encryption keys will be permanently deleted. You will not be able to recover any data associated with this account.",
    type_delete_confirm: "To confirm deletion, type",
    type_to_confirm_placeholder: "Type to confirm",
    enter_password_confirm: "Enter your password to confirm:",
    verifying_credentials: "Verifying credentials...",
    failed_verify_credentials:
      "Incorrect password. Try again. Your account is unchanged.",
    deleting_account: "Deleting account...",
    failed_delete_account:
      "Couldn't delete your account. Check your password and try again. Your account is unchanged.",
    error_deleting_account:
      "Couldn't delete your account. Try again in a moment. If the problem continues, contact hello@astermail.org.",
    "connection.title": "Connection",
    "connection.description": "Choose how to connect to Aster services",
    "connection.title_info":
      "Aster supports more than one route to its servers. The route you pick changes who can see your IP address and how requests reach us. Your messages stay end-to-end encrypted either way.",
    "connection.direct": "Direct",
    "connection.direct_description":
      "Your device connects directly to Aster servers. This is the fastest option, but Aster can see your IP address.",
    "connection.tor": "Tor",
    "connection.tor_description": "Route traffic through the Tor network",
    "connection.tor_snowflake": "Tor with Snowflake",
    "connection.tor_snowflake_description":
      "Use Snowflake bridges for censorship resistance",
    "connection.cdn_relay": "CDN relay",
    "connection.cdn_relay_description":
      "Requests go through a relay that Aster runs on Cloudflare before they reach Aster servers. To your network, the traffic looks like regular CDN traffic, which can help where Aster is blocked. Aster still sees your IP address. To hide it from Aster, use Tor.",
    "connection.tor_warning":
      "All traffic will be routed through the Tor network. Expect slower performance.",
    "connection.status_connected": "Connected",
    "connection.status_connecting": "Connecting...",
    "connection.status_error": "Connection lost. Retrying automatically.",
    "connection.status_disconnected": "Disconnected",
    "connection.tor_unavailable_fallback":
      "Tor isn't available in Aster Mail, so your connection is now direct. To use Tor, open Aster Mail in Tor Browser.",
    "connection.relay_unavailable_fallback":
      "The CDN relay isn't available on this address, so your connection is now direct.",
    "connection.tor_blocked":
      "Tor is turned off, so Aster blocked this request to keep your traffic from leaking. To let it through, turn on Tor.",
    "connection.tor_blocked_connecting":
      "Tor is still connecting, so Aster blocked this request to keep your traffic from leaking. Wait for Tor to connect, then try again.",
    "connection.requires_native_app":
      "Available in the desktop and mobile apps",
    "connection.requires_desktop_app": "Available in the desktop app",
    "connection.coming_soon": "Coming soon",
    domain_ownership_verification: "Domain ownership verification",
    txt_record: "TXT record",
    mail_routing: "Mail routing",
    mx_record: "MX record",
    sender_policy_framework: "Sender policy framework",
    spf_record: "SPF record (TXT)",
    email_signing: "Email signing",
    dkim_record: "DKIM record (TXT)",
    email_authentication_policy: "Email authentication policy",
    dmarc_record: "DMARC record (TXT)",
    tls_reporting: "TLS reporting",
    tlsrpt_record: "TLS-RPT record",
    tlsrpt_description:
      "Receiving servers send you a daily summary when encrypted delivery to your domain fails, so you spot problems before your users do.",
    dns_instruction_set_tlsrpt_host:
      "Copy the host name shown below into the host field",
    dns_instruction_set_tlsrpt_value:
      "Paste the TLS-RPT value exactly as shown",
    optional_step: "Optional",
    gmail_import: "Gmail",
    gmail_import_description: "MBOX from Google Takeout",
    outlook_import: "Outlook",
    outlook_import_description: "PST, MBOX, or EML files",
    yahoo_import: "Yahoo Mail",
    yahoo_import_description: "MBOX or EML export",
    icloud_import: "iCloud Mail",
    icloud_import_description: "MBOX or EML export",
    protonmail_import: "ProtonMail",
    protonmail_import_description: "MBOX or EML export",
    any_email_import: "Any email",
    any_email_import_description: "MBOX, EML, CSV, PST files",
    manual_import: "Manual import",
    manual_import_description: "Upload MBOX, EML, or PST files",
    mbox_import: "MBOX",
    eml_import: "EML",
    search_history: "Search history",
    folders_limit: "Folders",
    onboarding_compose_title: "Write your first message",
    onboarding_compose_description:
      "Press C anywhere in your inbox to start writing. Aster encrypts the message on your device before it leaves.",
    onboarding_search_title: "Find anything, privately",
    onboarding_search_description:
      "Press / to jump straight to search. Narrow results by sender, date, or attachments without leaving the keyboard.",
    delete_imported_emails_confirm: "Delete imported emails?",
    import_delete_warning:
      "This permanently deletes the messages this import brought in. You can't undo this.",
    all_emails_filter: "All emails",
    choose_label_color: "Choose label color",
    hex_color_value: "Hex color value",
    fetch_imap_folders: "Fetch IMAP folders",
    imap_folder_selection: "IMAP folder selection",
    fetch_folders_instruction:
      'Click "Fetch Folders" to load available IMAP folders.',
    test_incoming_connection: "Test incoming mail connection",
    test_smtp_connection: "Test SMTP connection",
    show_sync_error_details: "Show sync error details",
    disable_two_factor_auth: "Disable two-factor authentication",
    disable_2fa_description:
      "Enter your authenticator code and password to disable 2FA. This makes your account less secure.",
    authenticator_code: "Authenticator code",
    disabling: "Disabling...",
    disable_2fa: "Disable 2FA",
    setup_two_factor_auth: "Set up two-factor authentication",
    verify_2fa_setup:
      "Enter the 6-digit code from your authenticator app to verify the setup",
    view_guide: "View guide",
    two_factor_guide_title: "How two-factor authentication works",
    two_factor_guide_step_app:
      "Open your authenticator app of choice on your phone.",
    two_factor_guide_step_scan:
      "Scan the QR code with the app, or enter the secret key manually if you can't scan.",
    two_factor_guide_step_code:
      "Enter the 6-digit code the app generates below to finish setup.",
    two_factor_auth_enabled: "Two-factor authentication enabled",
    two_factor_auth_disabled: "Two-factor authentication has been disabled",
    backup_code_security_note:
      "Each backup code can only be used once. Store them securely.",
    delete_alias_confirmation: "Delete this alias? This can't be undone.",
    alias_too_new_title: "This alias can't be deleted yet",
    alias_too_new_message:
      "New aliases stay active for 30 days. You can delete this one starting {{date}}, or upgrade to Supernova to delete aliases right away.",
    ghost_alias_too_new_title: "This ghost alias can't expire yet",
    ghost_alias_too_new_message:
      "New ghost aliases stay active for 30 days. You can expire this one starting {{date}}, or upgrade to Supernova to expire ghost aliases right away.",
    delete_signature_confirmation:
      "Delete this signature? This can't be undone.",
    delete_signature_title: "Delete signature",
    delete_signature_message: "Delete this signature? This can't be undone.",
    delete_template_title: "Delete template",
    delete_template_message: "Delete this template? This can't be undone.",
    delete_domain_confirmation: "Delete this domain? This can't be undone.",
    delete_address_confirmation: "Delete this address? This can't be undone.",
    colorblind_protanopia: "Protanopia",
    enable_undo_send_label: "Enable undo send",
    cancellation_period_label: "Cancellation period in seconds",
    delete_your_account: "Delete your account",
    auto_discover_keys_title: "Auto-discover recipient keys",
    encrypt_by_default_title: "Encrypt by default",
    encrypt_by_default_description:
      "Encrypt automatically when a recipient publishes a verified key",
    require_encryption_title: "Require encryption",
    require_encryption_description:
      "Prevent sending unencrypted to recipients with known keys",
    attach_public_key_title: "Attach public key to every email",
    attach_public_key_description: "Adds your public PGP key as an .asc file when you have a key for the sending address. Scheduled emails don't include it.",
    obscure_subject_title: "Hide subject on encrypted mail",
    obscure_subject_description:
      "Replace the visible subject with three dots when a message is encrypted, and carry the real subject inside the encrypted part",
    show_encryption_indicators_title: "Show encryption indicators",
    show_encryption_indicators_description:
      "Display lock icons on encrypted messages",
    publish_keys_wkd_title: "Publish keys to WKD",
    alias_pgp_title: "Use PGP with aliases",
    alias_pgp_description:
      "When this is off, mail you send from an alias carries no PGP signature or key details that link it to your account.",
    publish_keys_wkd_description:
      "Make the key for your primary address discoverable through Web Key Directory.",
    publish_keys_wkd_not_covered:
      "WKD doesn't publish keys for aliases or custom domain addresses. Not covered: {{addresses}}",
    publish_to_keyservers_title: "Publish to keyservers",
    publish_to_keyservers_description:
      "Make your keys findable on public keyservers",
    info_forward_secrecy_title: "What is forward secrecy?",
    info_forward_secrecy_description:
      "Your encryption keys rotate automatically on a schedule, which limits how much new mail a single leaked key can unlock. To keep your mail readable on all your devices, your account keeps your previous keys and copies of your messages, protected by your password. Anyone who gets your password can still read your past mail.",
    info_key_rotation_interval_title: "Key rotation interval",
    info_key_rotation_interval_description:
      "How often your encryption key rotates. Rotating more often is more secure but adds slightly more overhead. A week works well for most people.",
    info_key_history_limit_title: "Key history limit",
    info_key_history_limit_description:
      "How many old keys Aster keeps so you can still decrypt older emails. If you set it too low, messages from before the last rotation might become unreadable.",
    info_wkd_title: "What is WKD?",
    info_wkd_description:
      "A standard that lets email apps like Thunderbird or Proton automatically find your public key. People can send you encrypted mail without you needing to share your key manually.",
    info_keyservers_title: "What are keyservers?",
    info_keyservers_description:
      "Public directories where PGP keys are searchable by email. Publishing here lets anyone find your key. Most keyservers don't let you fully remove a key after it's published.",
    keyserver_urls_title: "Keyserver URLs",
    keyserver_urls_description:
      "Additional keyservers to search and publish to, beyond the defaults (keys.openpgp.org)",
    keyserver_url_placeholder: "https://keys.example.com",
    keyserver_add: "Add",
    keyserver_remove: "Remove",
    keyserver_defaults_label: "Default keyservers",
    keyserver_custom_label: "Custom keyservers",
    keyserver_invalid_url: "Enter a valid HTTPS URL",
    keyserver_saved: "Keyserver list saved",
    keyserver_publication_status: "Publication status",
    keyserver_status_published: "Published",
    keyserver_status_not_published: "Not published",
    keyserver_status_awaiting: "Awaiting confirmation",
    keyserver_status_failed: "Failed",
    keyserver_tip_published:
      "Your public key is listed on keyservers. People who look up your address can find it and encrypt mail to you.",
    keyserver_tip_not_published:
      "Your public key is not listed on any keyserver yet. Nobody can find it by searching, so publish it only if you want people to encrypt mail to you with a key lookup.",
    keyserver_tip_awaiting:
      "A keyserver sent a confirmation email. Open it and confirm to finish publishing your key.",
    keyserver_tip_failed:
      "Publishing your key did not work. Try again in a few minutes.",
    keyserver_awaiting_hint:
      "Your key was uploaded. Check your inbox for a confirmation email from keys.openpgp.org and click the link to finish publishing it.",
    keyserver_failed_hint:
      "The keyserver rejected your key. Try publishing again.",
    keyserver_publish_btn: "Publish key",
    keyserver_republish_btn: "Republish key",
    keyserver_permanent_warning:
      "Once published, keys cannot be fully removed from most keyservers.",
    keyserver_addresses_title: "Addresses to publish",
    keyserver_addresses_hint:
      "Select the addresses to list with your public key. Anyone can see that the selected addresses share one key. The keyserver sends a confirmation email to each address.",
    keyserver_key_update_failed:
      "Couldn't add the selected addresses to your key. Try again.",
    keyserver_add_custom_label: "Add custom keyserver",
    info_require_encryption_title: "Require encryption",
    info_require_encryption_description:
      "Only send emails that can be encrypted end-to-end. If a recipient doesn't have a PGP key, the message won't send. Only turn this on if you never email people outside of PGP.",
    info_obscure_subject_title: "Hide subject on encrypted mail",
    info_obscure_subject_description:
      "Email subjects normally travel unencrypted, so anyone handling the message can read them. When this is on, an encrypted message leaves with three dots in place of the subject, and the real subject is protected inside the encrypted part. Recipients whose mail app supports protected headers see the real subject. Everyone else sees three dots in their inbox list and finds the subject at the top of the message, so turn this on only if you accept that trade-off.",
    info_storage_format_title: "About storage format",
    info_storage_format_description:
      "Aster Server keeps your encrypted emails in Aster's standard storage. Private IPFS keeps them in a content-addressed store that also runs on Aster's servers. Either way, only your keys can decrypt them.",
    info_block_fonts_title: "Why block remote fonts?",
    info_block_fonts_description:
      "Emails can load fonts from outside servers. When they load, the sender's server sees your IP and knows you opened the message. It works like a tracking pixel, but with fonts.",
    info_block_css_title: "Why block remote stylesheets?",
    info_block_css_description:
      "Stylesheets in emails work like hidden trackers. Loading one tells the sender's server your IP, when you opened it, and what device you're on.",
    info_strip_exif_title: "What is image metadata?",
    info_strip_exif_description:
      "Photos taken on phones and cameras embed hidden data, such as GPS coordinates, device model, timestamp, and lens info. When you send an image, this data travels with it. Aster strips it before upload so recipients only see the pixels.",
    info_spy_pixels_title: "What are spy pixels?",
    info_spy_pixels_description:
      "Invisible 1x1 images hidden in emails. When they load, the sender sees your IP, when you opened the message, and your device type. Aster removes them before they can load.",
    info_folder_lock_mode_title: "Folder lock mode",
    info_folder_lock_mode_description:
      "Session locks the folder when you close the app or your session ends. On Leave locks it the moment you navigate away, so you'll need your password each time you come back.",
    info_block_remote_images_title: "Why block remote images?",
    info_block_remote_images_description:
      "When an email loads images from outside servers, the sender can see your IP address and when you opened it. Blocking them keeps that info private.",
    info_remote_image_loading_title: "Image loading options",
    info_remote_image_loading_description:
      "Never: always block images. Ask: show a prompt each time. Always: load without asking. This controls when exceptions are made to your image blocking setting.",
    info_tracking_protection_title: "Tracking protection",
    info_tracking_protection_description:
      "Stops emails from reporting back to the sender when you open them. Senders use tracking pixels, fonts, and CSS to record who opened their emails and when.",
    info_block_tracking_links_title: "What are tracking links?",
    info_block_tracking_links_description:
      "Marketing emails add hidden tags to their links, such as utm_source, fbclid, and gclid. Those tags tell the sender which campaign you came from and confirm that you clicked. Aster removes them from every link in a message, so the link still opens the same page without reporting back.",
    info_two_factor_auth_title: "Two-factor authentication",
    info_two_factor_auth_description:
      "Adds a second layer of sign-in security. After your password, you'll enter a 6-digit code from your authenticator app.",
    info_session_timeout_title: "Session timeout",
    info_session_timeout_description:
      "Automatically signs you out after a period of inactivity. Useful on shared computers or if you want protection when you walk away.",
    info_login_alerts_title: "Sign-in alerts",
    info_login_alerts_description:
      "Sends you an email whenever your account is signed in from a new device or location. This helps you catch unauthorized access early.",
    info_external_link_warnings_title: "External link warnings",
    info_external_link_warnings_description:
      "Shows a warning before opening any link that goes outside Aster. Helps you spot phishing attempts before you click through.",
    info_auto_discover_keys_title: "Auto-discover keys",
    info_auto_discover_keys_description:
      "Looks up your recipients' public keys through WKD, DANE, Autocrypt, and public keyservers while you write a message. When you open signed mail from outside Aster, the sender's key is also looked up to check the signature, except in Lockdown Mode.",
    info_encrypt_by_default_title: "Encrypt by default",
    info_encrypt_by_default_description:
      "Encrypts outgoing mail automatically when a recipient's key comes from their own domain through WKD or DANE, or from Autocrypt. Aster can't verify a key that's only on a public keyserver, so to use one, click the padlock in the message.",
    info_show_encryption_indicators_title: "Encryption indicators",
    info_show_encryption_indicators_description:
      "Shows a lock icon on emails to tell you whether a message is encrypted, signed, or neither, so you can see at a glance what's protected.",
    info_force_dark_mode_title: "Force dark mode emails",
    info_force_dark_mode_description:
      "While Aster uses the dark theme, rewrites email styles to use a dark background and light text. Useful if bright white emails are harsh on your eyes.",
    info_undo_send_title: "Undo send",
    info_undo_send_description:
      "Gives you a short window to cancel an email after you send it. Nothing goes out until the timer ends.",
    info_spam_sensitivity_title: "Spam sensitivity",
    info_spam_sensitivity_description:
      "High catches more spam but may occasionally flag real emails. Low lets more through with fewer false positives. Medium works well for most people.",
    info_conversation_grouping_title: "Conversation grouping",
    info_conversation_grouping_description:
      "Groups emails with the same subject into a single thread. Makes it easier to follow a conversation without scrolling through individual messages.",
    one_click_unsubscribe_supported: "One-click unsubscribe supported",
    open_unsubscribe_page: "Open unsubscribe page",
    font_size: "Text size",
    vision: "Vision",
    color_vision: "Color vision",
    reading: "Reading",
    motion_layout: "Motion & layout",
    high_contrast: "High contrast",
    high_contrast_description: "Increase contrast between text and backgrounds",
    reduce_transparency: "Reduce transparency",
    reduce_transparency_description:
      "Remove blur effects and increase overlay opacity",
    underline_links: "Underline links",
    underline_links_description:
      "Always underline links for easier identification",
    dyslexia_friendly_font: "Dyslexia-friendly font",
    dyslexia_friendly_font_description:
      "Use OpenDyslexic, a typeface designed for readability",
    text_spacing: "Text spacing",
    text_spacing_description:
      "Increase line height, letter spacing, and word spacing",
    reduce_motion: "Reduce motion",
    reduce_motion_description: "Minimize animations and transitions",
    compact_mode: "Compact mode",
    compact_mode_description: "Show more content with less spacing",
    minimize_sidebar: "Minimize sidebar",
    minimize_sidebar_description: "Collapse the sidebar to icons to save space",
    enable_shortcuts_description: "Use keyboard shortcuts throughout the app",
    font_size_small: "Small",
    font_size_default: "Default",
    font_size_large: "Large",
    font_size_extra_large: "Extra large",
    colorblind_none: "None",
    colorblind_deuteranopia: "Deuteranopia",
    colorblind_tritanopia: "Tritanopia",
    colorblind_achromatopsia: "Grayscale",
    create_email_alias: "Create email alias",
    email_aliases: "Email aliases",
    custom_domains_label: "Custom domains",
    standard_aliases: "Standard",
    create_alias: "Create alias",
    alias_address: "Alias address",
    generate_random: "Generate random",
    alias_copied: "Alias copied to clipboard",
    address_copied: "Address copied to clipboard",
    set_as_primary: "Set as primary address",
    primary_badge: "Primary",
    primary_address_label: "Primary address",
    change_address: "Change address",
    address_change_title: "Change your address",
    address_change_intro_lead: "Read what changes before you continue.",
    address_change_keep_old_title: "You keep {{email}}",
    address_change_keep_old_body:
      "Mail sent there still arrives in your inbox, and you can still sign in with it on every device.",
    address_change_no_limit_title: "Your old address stays yours",
    address_change_no_limit_body:
      "It does not count toward your alias limit, no one else can claim it, and it cannot be deleted.",
    address_change_once_title: "One change every 30 days",
    address_change_once_body:
      "After this change, you can change again on {{date}}.",
    address_change_effect_alias_title: "{{email}} stops being an alias",
    address_change_effect_alias_body:
      "Any rules, forwarding, signatures, and reverse aliases you set up for this alias are removed. Mail sent to the address keeps arriving, now as your primary address.",
    address_change_permanent_title: "You cannot undo this",
    address_change_permanent_body:
      "{{email}} cannot become your primary address again.",
    address_change_pick_title: "Pick your new address",
    address_change_use_alias: "Use one of your aliases",
    address_change_alias_placeholder: "Choose an alias",
    address_change_alias_search: "Search aliases",
    address_change_alias_no_results: "No aliases match your search.",
    address_change_use_new: "Choose a new address",
    address_change_name_rule:
      "Use 3 to 40 letters, numbers, or dots. A dot cannot start or end the address, and dots cannot repeat.",
    address_change_name_placeholder: "yourname",
    primary_address_info:
      "Supernova and Family plans let you change your address once every 30 days. Your old address stays yours: it keeps receiving mail and it still signs you in.",
    primary_address_info_new_domain:
      "If you joined before aster.me launched, you can change your address to aster.me once for free, on any plan. Supernova and Family plans let you change your address once every 30 days. Your old address stays yours: it keeps receiving mail and it still signs you in.",
    address_change_checking: "Checking availability",
    address_change_available: "{{email}} is available",
    address_change_unavailable: "{{email}} is not available",
    address_change_same_as_current: "That is already your address",
    address_change_check_failed:
      "Couldn't check that address. Try again in a moment.",
    address_change_review_title: "Review the change",
    address_change_from: "Now",
    address_change_to: "After",
    address_change_effect_sending: "Messages you send come from {{email}}.",
    address_change_effect_key:
      "Your encryption key stays the same and gains {{email}} as a second identity.",
    address_change_effect_signed_in: "You stay signed in everywhere.",
    address_change_effect_final:
      "The change is final. To continue, type your new address.",
    address_change_type_to_confirm: "Type {{email}} to confirm",
    address_change_password_title: "Confirm it's you",
    address_change_password_body: "To continue, enter your password.",
    address_change_code_resent: "New code sent.",
    address_change_code_title: "Enter your confirmation code",
    address_change_code_inbox_tab:
      "Go to inbox opens it in a new tab and keeps this window open.",
    address_change_resume: "Finish changing your address",
    address_change_code_body:
      "Check {{email}} for a 6-digit code. It expires in 15 minutes.",
    address_change_code_label: "Confirmation code",
    address_change_done_title: "Your address is now {{email}}",
    address_change_done_body:
      "{{email}} keeps receiving mail and still signs you in.",
    address_change_done_partial:
      "Your address changed, but your encryption key did not finish updating. Until it does, your new address is not on your key.",
    address_change_updating_key: "Updating your encryption key",
    address_change_failed: "Couldn't change your address. Try again.",
    address_change_code_too_many:
      "Too many incorrect codes. To get a new code, start the change again.",
    address_change_code_expired:
      "That code expired. To get a new one, start the change again.",
    address_change_taken_now:
      "Someone claimed that address first. Pick another one.",
    address_change_code_invalid: "That code is not correct.",
    address_change_locked_plan:
      "Changing your address is part of Supernova and Family.",
    address_change_locked_cooldown:
      "You can change your address again on {{date}}.",
    address_change_locked_cooldown_unknown:
      "You changed your address in the past 30 days, so you cannot change it again yet.",
    address_change_once_unknown:
      "After this change, you can change again in 30 days.",
    address_change_free_title: "Your move to aster.me is free",
    address_change_free_body:
      "You can do this once, on any plan. Later changes follow your plan's limit.",
    address_change_free_info:
      "You can change your address to aster.me once for free, on any plan. Your old address stays yours: it keeps receiving mail and it still signs you in.",
    address_change_password_wrong: "That password is not correct.",
    address_change_not_eligible: "You cannot change your address right now.",
    address_change_too_many_requests:
      "You started too many address changes. Try again in an hour.",
    address_change_resend_too_soon:
      "Wait a moment before you ask for another code.",
    address_change_send_failed:
      "Couldn't send the code. Try again in a few minutes.",
    address_change_invalid_address:
      "That address is not valid. Pick another one.",
    address_change_locked_account_kind:
      "Only personal accounts can change their address.",
    address_change_locked_custom_domain:
      "Addresses on your own domain cannot be changed here.",
    address_change_locked_unavailable:
      "Changing your address is not available right now.",
    address_change_eligibility_failed:
      "Couldn't check whether you can change your address.",
    address_change_domain_label: "Domain",
    primary_address_set: "Primary address updated",
    primary_address_reset: "Reset to your default address",
    also_receives_at: "Also receives at {{email}}",
    alias_grace_days: "{{days}}d remaining",
    domain_grace_days: "{{days}}d remaining",
    domain_grace_upgrade_hint: "Upgrade to keep this domain active",
    domain_shared_by: "Shared by {{owner}}",
    domain_shared_hint:
      "This domain belongs to another member of your family plan. Only the owner can change its settings.",
    domain_shared_label: "Shared",
    alias_reserved: "Reserved",
    alias_original_label: "Original address",
    alias_original_hint:
      "It doesn't count toward your alias limit, and it stays on so you keep receiving mail.",
    alias_grace_upgrade_hint: "Upgrade to keep this alias active",
    alias_reserved_upgrade_hint: "Upgrade to reactivate this alias",
    create_alias_display_name_label: "Display name (optional)",
    create_alias_display_name_placeholder: "Shown as the sender name",
    create_alias_note_label: "Note (optional)",
    create_alias_note_placeholder: "Only you can see this",
    alias_availability_on_save: "Availability is checked when you save.",
    alias_decrypt_failed_title: "This alias couldn't be decrypted",
    alias_decrypt_failed_hint:
      "Its details aren't available on this device. To fix this, sign in again or restore your keys.",
    alias_orphaned_title: "This alias still receives mail",
    alias_orphaned_hint:
      "Its label was encrypted with your previous password, so this device can't read it. If you remember the address, you can restore the label. Mail sent to this address still arrives, and you can see the full address in the header of any message it delivers.",
    alias_restore_action: "Restore this alias",
    alias_restore_prompt:
      "Enter the address. Aster checks it against this alias before restoring the label.",
    alias_restore_placeholder: "Address",
    alias_restore_confirm: "Restore",
    alias_restore_mismatch:
      "That address doesn't match this alias. Check the header of a message it delivered.",
    alias_restore_failed: "Couldn't restore the alias. Try again.",
    recently_deleted_load_failed:
      "Couldn't load your recently deleted aliases. Try again.",
    invalid_address: "Enter a valid email address.",
    alias_already_taken: "This alias is already in use. Try a different one.",
    alias_create_failed:
      "Couldn't create this alias. Try again. Your other aliases are unchanged.",
    alias_captcha_required: "To create an alias, complete the captcha.",
    alias_generate_failed: "Couldn't generate an alias. Try again.",
    alias_invalid:
      "This alias isn't valid. Use only letters, numbers, dots, underscores, and hyphens.",
    domain_not_available:
      "This domain isn't available right now. Try a different one.",
    failed_create_address: "Couldn't save this address. Try again.",
    domain_limit_reached: "Domain limit reached",
    add_custom_domain: "Add custom domain",
    domain_name_label: "Domain name",
    invalid_domain: "Enter a valid domain.",
    failed_add_domain:
      "Couldn't add this domain. Try again. Your other domains are unchanged.",
    configure_dns_for: "Configure DNS for {{domain}}",
    dns_instruction_login: "Sign in to your domain registrar or DNS provider",
    dns_instruction_navigate: "Go to DNS management for your domain",
    dns_instruction_add_txt:
      "Add a new TXT record with the host and value shown below",
    dns_instruction_save_wait: "Save your changes and wait for propagation",
    dns_instruction_add_mx: "Add a new MX record in your DNS settings",
    dns_instruction_set_priority:
      "Set the priority and mail server as shown below",
    dns_instruction_save: "Save your changes",
    dns_instruction_add_txt_settings:
      "Add a new TXT record in your DNS settings",
    dns_instruction_set_spf: "Set the value to the SPF record shown below",
    dns_instruction_merge_spf:
      "If you already have an SPF record, add the include: directive to your existing record",
    dns_instruction_set_dkim: "Set the value to the DKIM key shown below",
    dns_instruction_set_dmarc_host:
      "Copy the host name shown below into the host field",
    dns_instruction_set_dmarc_value:
      "Set the value to the DMARC policy shown below",
    edit_external_account: "Edit external account",
    add_external_account: "Add external account",
    edit_account: "Edit account",
    save_account: "Save account",
    update_account_button: "Update account",
    security_manual: "Manual",
    security_auto: "Auto",
    security_implicit: "Implicit",
    security_none_warning:
      "With no encryption, your password and mail can travel unprotected between Aster and your other provider.",
    security_none: "None",
    email_required: "Enter an email address.",
    valid_email_required: "Enter a valid email address, like name@example.com.",
    incoming_server_required: "Enter the incoming mail server.",
    private_address_error:
      "Enter a public mail server, not a local or private address. Use the public hostname your provider gave you.",
    username_required: "Enter a username for this account.",
    password_required: "Enter a password for this account.",
    connection_timeout_error: "Enter a timeout between 5 and 120 seconds.",
    fill_server_first:
      "To test the connection, enter the server, username, and password first.",
    fill_smtp_first: "To test the outgoing server, enter its details first.",
    fill_connection_first:
      "To test the connection, enter the connection details first.",
    connection_test_failed:
      "The connection test failed. Check the server, port, and password below. Your saved connection is unchanged.",
    account_updated: "Account updated",
    account_added: "Account added",
    account_settings_not_saved:
      "Account saved, but its sync and advanced settings did not save",
    failed_update_account:
      "Couldn't update this account. Try again. Your earlier settings are still active.",
    failed_add_account: "Couldn't add this account. Try again.",
    switch_failed: "Couldn't switch accounts. Try again.",
    unexpected_error: "Something went wrong. Try again.",
    failed_sync:
      "The sync didn't finish. Aster Mail tries again automatically, and your mail on both sides is safe.",
    failed_delete_emails_external:
      "Couldn't remove these emails from your linked account. Try again.",
    failed_fetch_folders_external:
      "Couldn't load folders from your linked account. Try again.",
    external_sign_in_rejected:
      "The mail server didn't accept this username and password. Check them again. If your provider requires an app password, enter that instead.",
    external_mailbox_access_off:
      "Your email provider accepted the sign-in but didn't open the mailbox. To use this account, turn on IMAP access in your email account settings, and then try again.",
    external_server_unreachable:
      "Aster Mail couldn't connect to this mail server. Check the server name, port, and security setting, then try again.",
    external_reconnect_required:
      "Your provider no longer accepts the saved sign-in for this account. To keep using it, reconnect the account.",
    external_message_rejected:
      "The mail server for this account refused to send this message.",
    external_send_reconnect_required:
      "To send from this account, reconnect it and allow Aster Mail to send mail.",
    external_provider_not_ready:
      "Your provider accepted the sign-in but hasn't opened the mailbox for Aster Mail yet. Wait a few minutes, then try again.",
    oauth_folder_picker_title: "Choose folders to sync",
    oauth_folder_picker_description:
      "Aster Mail copies mail only from the folders you select. Inbox is selected for you.",
    oauth_folder_picker_load_failed:
      "Couldn't load the folders for this account.",
    oauth_folder_picker_none_selected: "Select at least one folder.",
    oauth_folder_picker_start: "Start sync",
    show_password_toggle: "Show password",
    hide_password_toggle: "Hide password",
    hide_smtp_password: "Hide SMTP password",
    show_smtp_password: "Show SMTP password",
    please_enter_password: "Enter your password to continue.",
    please_enter_2fa_code:
      "Enter the current code from your authenticator app.",
    invalid_2fa_code:
      "That code doesn't match. Enter the current code from your authenticator app.",
    incorrect_password_error:
      "Incorrect password. Try again. Your account isn't locked.",
    failed_retrieve_auth: "Couldn't load your sign-in info. Try again.",
    failed_verify_password: "Incorrect password. Try again.",
    failed_export_private_key:
      "Couldn't export your key. Try again. Your key is unchanged.",
    type_regenerate: "Type regenerate",
    client_side_encryption: "Client-side encryption",
    client_side_encryption_description:
      "All encryption happens in your browser before data leaves your device",
    zero_knowledge_storage: "Zero-access storage",
    zero_knowledge_storage_description:
      "Your stored mail is encrypted with keys only you hold.",
    email_content_attachments: "Email content & attachments",
    folder_names_structure: "Folder names & structure",
    drafts_signatures: "Drafts & signatures",
    contact_information_label: "Contact information",
    auto_discover_keys_description:
      "Look up recipient keys through WKD, DANE, and keyservers as you write",
    key_published_wkd: "Key published to WKD",
    key_removed_wkd: "Key removed from WKD",
    failed_publish_wkd:
      "Couldn't publish your public key to the public directory. Try again. Your keys are unchanged.",
    failed_remove_wkd:
      "Couldn't remove your key from the public directory. Try again.",
    key_published_keyserver: "Key published to keyserver",
    keyserver_publish_unconfirmed:
      "Publish request sent, but the status could not be confirmed.",
    failed_publish_keyserver:
      "Couldn't publish your public key to the keyserver. Try again.",
    mailto_unregister_manual:
      "To stop Aster Mail from opening mailto links, remove the handler in your browser settings.",
    failed_save_setting: "Couldn't save this setting. Try again.",
    keys_cannot_remove_keyservers:
      "Once a key is on a public keyserver, it can't be removed. Consider this carefully before you publish.",
    copied_to_clipboard: "Copied to clipboard",
    category_storage_limits: "Storage & limits",
    category_email_features: "Email features",
    category_organization: "Organization",
    category_security_plans: "Security",
    category_privacy: "Privacy",
    category_import_export: "Import & export",
    category_support: "Support",
    category_apps_integrations: "Apps & integrations",
    feature_secure_storage: "Secure storage",
    feature_max_attachment: "Max attachment size",
    feature_daily_send_limit: "Daily send limit",
    feature_email_retention: "Email retention",
    feature_e2e_encryption: "End-to-end encryption",
    feature_zero_knowledge: "Zero-access architecture",
    feature_email_aliases: "Email aliases",
    feature_custom_domains: "Custom domains",
    feature_scheduled_sending: "Scheduled sending",
    feature_undo_send: "Undo send",
    feature_read_receipts: "Read receipts",
    feature_email_templates: "Email templates",
    feature_auto_responder: "Auto-responder",
    feature_smart_folders: "Smart folders",
    feature_advanced_search: "Advanced search",
    feature_contacts: "Contacts",
    feature_contact_groups: "Contact groups",
    feature_two_factor: "Two-factor authentication",
    feature_recovery_codes: "Recovery codes",
    feature_password_folders: "Password-protected folders",
    feature_session_management: "Session management",
    feature_login_notifications: "Sign-in notifications",
    feature_encrypted_exports: "Encrypted exports",
    feature_hardware_key: "Hardware key support",
    feature_no_ads: "No ads",
    feature_no_tracking: "No tracking",
    feature_anonymous_signup: "Anonymous sign-up",
    feature_tor_support: "Tor support",
    feature_link_tracking: "Link tracking protection",
    feature_remote_image_blocking: "Remote image blocking",
    feature_tracker_protection: "Tracker protection",
    feature_import_gmail: "Import from Gmail",
    feature_import_outlook: "Import from Outlook",
    feature_export_emails: "Export emails",
    feature_export_contacts: "Export contacts",
    feature_help_center: "Help center access",
    feature_community_forum: "Community forum",
    feature_email_support: "Email support",
    feature_priority_support: "Priority support",
    feature_response_time: "Response time",
    feature_web_app: "Web app",
    feature_android_app: "Android app",
    feature_desktop_app: "Desktop app",
    feature_browser_extension: "Browser extension",
    feature_caldav: "Aster Calendar",
    feature_labels: "Labels",
    feature_mbox_import: "MBOX import",
    feature_two_factor_auth: "Two-factor authentication",
    feature_password_protected_folders: "Password-protected folders",
    feature_link_tracking_protection: "Link tracking protection",
    feature_ios_app: "iOS app",
    feature_imap_smtp: "IMAP/SMTP access",
    feature_caldav_calendar: "Aster Calendar",
    feature_api_access: "API access",
    feature_100_emails: "100 emails",
    feature_200_emails: "200 emails",
    feature_1000_emails: "1,000 emails",
    feature_500_emails: "500 emails",
    feature_10_seconds: "10 seconds",
    feature_30_seconds: "30 seconds",
    feature_60_seconds: "60 seconds",
    feature_30_days: "30 days",
    feature_1_year: "1 year",
    feature_48_hours: "48 hours",
    feature_24_hours: "24 hours",
    plan_personal: "Personal",
    plan_starter: "Starter",
    plan_pro: "Pro",
    plan_free: "Free",
    per_month: "/month",
    for_life: "for life",
    back_to_plans: "Back to plans",
    compare_all_features: "Compare all features",
    continue_with_plan: "Continue with {{plan}}",
    select_your_plan: "Select your plan",
    plan_features: "{{plan}} features",
    all_plans_include_privacy:
      "All plans include our core privacy and security features.",
    upgrade_downgrade_anytime:
      "Upgrade or downgrade anytime from your settings.",
    features: "Features",
    protect_folder: "Protect folder",
    unlock_folder: "Unlock folder",
    change_folder_password: "Change password",
    remove_folder_password: "Remove password",
    folder_password: "Folder password",
    set_password: "Set password",
    unlock_button: "Unlock",
    update_password_button: "Update password",
    remove_protection: "Remove protection",
    submit: "Submit",
    enter_strong_password: "Enter a strong password",
    re_enter_password: "Re-enter your password",
    keep_saved_password: "Leave blank to keep the saved password",
    enter_your_password: "Enter your password",
    enter_current_password_folder: "Enter current password",
    enter_new_password_folder: "Enter new password",
    re_enter_new_password: "Re-enter new password",
    enter_password_to_confirm: "Enter your password to confirm",
    password_min_8: "Use at least 8 characters.",
    passwords_do_not_match_folder:
      "The passwords don't match. Enter them again.",
    choose_stronger_password:
      "This password is weak. Use a longer or more varied password.",
    enter_password_required: "Enter your password to continue.",
    enter_current_password_required: "Enter your current password.",
    new_password_min_8: "Use at least 8 characters.",
    new_passwords_do_not_match: "The passwords don't match. Enter them again.",
    choose_stronger_new_password:
      "This password is weak. Use a longer or more varied password.",
    enter_password_confirm_required: "Enter your password to continue.",
    no_password_recovery_title: "This password can't be recovered.",
    no_password_recovery_desc:
      "If you forget this password, no one can recover this folder for you. Store it somewhere safe.",
    folder_protected_desc:
      "This folder is protected. Enter your password to access its contents.",
    remove_protection_warning_title: "Remove this folder's password",
    remove_protection_warning_desc:
      "After this, anyone signed in to your account can read this folder without a separate password. Make sure your account itself is well protected.",
    password_strength_label: "Password strength",
    all_emails_conversations: "All emails and conversations",
    drafts_templates: "Drafts and templates",
    custom_folders_labels: "Custom folders and labels",
    contacts_address_book: "Contacts and address book",
    account_preferences_settings: "Account preferences and settings",
    encryption_keys_security: "Encryption keys and security data",
    delete_confirmation_word: "DELETE",
    type_delete_placeholder: "Type {word} here",
    enter_your_password_placeholder: "Enter your password",
    all_info_permanently_deleted:
      "All your information will be permanently deleted.",
    password_label: "Password",
    two_factor_code_label: "Two-factor code",
    type_delete_to_confirm: "Type {word} to confirm",
    deleting_label: "Deleting...",
    delete_account_button: "Delete account",
    macos: "macOS",
    windows_linux: "Windows/Linux",
    font_size_description:
      "Changes the size of email text and some text in the app. To make everything larger, use your browser's zoom.",
    font_size_reset: "Reset",
    font_size_decrease: "Smaller text",
    font_size_increase: "Larger text",
    font_size_description_desktop:
      "Changes the size of email text and some text in the app. To make everything larger, change Interface size in Appearance.",
    interface_zoom: "Interface size",
    interface_zoom_description:
      "Makes text, icons, and spacing larger or smaller across the app.",
    interface_zoom_shortcut:
      "To change the size with your keyboard, press Control+Plus or Control+Minus. To reset it, press Control+0.",
    interface_zoom_shortcut_mac:
      "To change the size with your keyboard, press Command+Plus or Command+Minus. To reset it, press Command+0.",
    vision_description: "Settings for improved visibility and contrast",
    color_vision_description:
      "Apply color filters to adapt the interface for color vision deficiencies",
    reading_description: "Adjust font and spacing to improve readability",
    motion_layout_description: "Control animations and interface density",
    keyboard_shortcuts_description: "Use keyboard shortcuts for common actions",
    manage_encryption_description:
      "Manage your encryption keys and account recovery",
    password_required_title: "Password required",
    enter_password_view_settings:
      "Enter your password to view encryption settings",
    created_date: "Created {{date}}",
    export_public_key_label: "Export public key",
    export_private_key_label: "Export private key",
    verify_identity_export:
      "Your private key unlocks every message sent to you. Enter your password to download it as a file.",
    export_private_key_confirm:
      "I understand the risks and will keep my private key secure.",
    export_private_key_warning:
      "Keep the file somewhere safe and never share it. Anyone who has it can read your mail.",
    export_two_factor_hint:
      "Your account uses two-factor authentication. Enter the current code from your authenticator app to continue.",
    two_fa_code_label: "Verification code",
    codes_remaining_count: "{{remaining}} of {{total}} remaining",
    codes_used_count: "{{used}} used",
    running_low_warning:
      "You're running low on recovery codes. Generate a new set and store it somewhere safe.",
    download_pdf: "Download PDF",
    regenerate_codes_label: "Regenerate codes",
    regenerate_codes_warning:
      "Your current recovery codes stop working as soon as you generate new ones. Save the new set somewhere safe before you close this window. Type",
    end_to_end_encrypted: "End-to-end encrypted",
    all_data_protected:
      "Your stored mail is encrypted with keys only you hold. Aster can see delivery details such as addresses and times.",
    pgp_compatible: "PGP compatible",
    pgp_compatible_description: "Send encrypted emails to anyone using PGP.",
    emails_decrypted: "Emails decrypted",
    last_decryption: "Last decryption",
    encryption_behavior: "Encryption behavior",
    control_encryption_description:
      "Control how encryption is applied to your emails",
    encryption_title: "Encryption",
    alias_limit_all_used:
      "You\u2019ve used {{used}} of {{count}} aliases on your current plan.",
    alias_forwards_description:
      "Create a new address that forwards to your inbox.",
    address_label: "Address",
    display_name_sender_note:
      "Shown as the sender name when you reply from this alias.",
    aliases_description:
      "Create alternate email addresses that forward to your main inbox. Use them to protect your privacy or organize incoming mail.",
    twin_address_reserved: "Reserved for you",
    twin_address_available: "Available to you",
    twin_address_reserved_multiple: "Reserved for you on {{ count }} domains",
    twin_address_create: "Create alias",
    twin_address_dismiss: "Dismiss",
    custom_domain_addresses_note:
      "You can also create addresses on your verified custom domains.",
    alias_taken_try_different:
      "This alias is already taken. Try a different name.",
    alias_is_available: "This alias is available.",
    alias_not_available: "This alias is not available.",
    checking_availability: "Checking availability...",
    upgrade_plan_more_aliases:
      "Upgrade your plan to create more aliases and get more features.",
    upgrade_plan_more_domains:
      "Upgrade your plan to add more domains and get more features.",
    custom_domains_not_available: "Custom domains not available",
    no_aliases_yet:
      "No additional aliases yet. Create one to protect your privacy.",
    no_domains_yet: "No domains yet",
    add_first_domain: "Add your first custom domain to get started",
    continue_setup: "Continue setup",
    domain_pending_hint:
      "To configure your DNS records and verify your domain, click Continue setup.",
    verified_count: "{{count}}/5 verified",
    domain_receives_mail_send_pending:
      "Receives mail. To send from it, finish setup.",
    used_count: "{{current}} / {{max}} used",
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
      "Aster registers it for you. No registrar account needed.",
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
    alias_usage_remaining: "{{count}} aliases left on your plan",
    alias_usage_remaining_one: "{{count}} alias left on your plan",
    alias_usage_remaining_other: "{{count}} aliases left on your plan",
    alias_cap_upsell_benefit:
      "{{plan}} gives you {{aliases}} aliases for {{price}} per month.",
    alias_cap_upsell_benefit_unlimited:
      "{{plan}} gives you unlimited aliases for {{price}} per month.",
    alias_cap_upsell_alternative:
      "{{plan}} removes the alias limit if you need more.",
    alias_cap_upsell_title: "Get more aliases",
    alias_cap_upsell_cta: "Upgrade to {{plan}}",
    special_offer_button: "Special offer",
    special_offer_title: "Private mail, half the price",
    special_offer_subtitle: "50% off your first 12 months",
    special_offer_terms: "{{percent}}% off your first {{months}} months",
    special_offer_price_period: "per month",
    special_offer_save_badge: "Save {{percent}}%",
    special_offer_unavailable:
      "This offer is no longer available. You can still upgrade at the regular price.",
    special_offer_checkout_error: "Couldn't start checkout. Try again.",
    special_offer_was_price: "Was {{price}} per month",
    special_offer_original_price: "Original price: {{price}}",
    special_offer_cta: "Claim {{percent}}% off",
    special_offer_feature_aliases: "Unlimited aliases",
    special_offer_feature_vanguard: "Advanced security with Vanguard",
    special_offer_feature_storage: "500 GB of encrypted storage",
    special_offer_why_body:
      "Aster is an independent company run by a small team, and your support means a lot to us. Subscriptions keep the service running and let us keep building Aster with care every day. This offer makes it easier to get started.",
    special_offer_why_label: "Why this offer?",
    special_offer_feature_vanguard_body:
      "App lock and advanced privacy protection.",
    special_offer_feature_domains_body:
      "Send from addresses on your own domains.",
    special_offer_feature_domains: "Up to 30 custom domains",
    special_offer_feature_storage_body: "Room for years of mail and files.",
    special_offer_feature_aliases_body: "Give each site its own address.",
    special_offer_fine_print:
      "You pay {{offer_price}} per month for the first {{months}} months. Your plan then renews at {{price}} per month until you cancel it in Settings.",
    special_offer_dismiss: "Don't show this offer again",
    special_offer_dismissed_toast: "We won't show you this again.",
    special_offer_success_title: "Thank you. You're on Nova.",
    special_offer_success_body:
      "Thank you for subscribing. Your support means a lot to us.",
    special_offer_hero_duration: "for {{months}} months",
    special_offer_price_period_year: "per year",
    special_offer_hero_duration_year: "for your first year",
    special_offer_fine_print_year:
      "You pay {{offer_price}} for your first year. Your plan then renews at {{price}} per year until you cancel it in Settings.",
    special_offer_billing_period: "Billing period",
    special_offer_black_friday_title:
      "Black Friday: {{percent}}% off for {{months}} months",
    special_offer_black_friday_body:
      "Get {{percent}}% off any yearly plan, or any monthly plan except Star, for your first {{months}} months.",
    holiday_offer_hero_off: "OFF",
    holiday_offer_hero_first_months: "for your first {{months}} months",
    holiday_offer_title:
      "Holiday offer: {{percent}}% off for {{months}} months",
    holiday_offer_body:
      "Get {{percent}}% off your first {{months}} months on any yearly plan, or on any monthly plan except Star.",
    holiday_offer_mode_label: "Who the offer is for",
    holiday_offer_for_me: "For me",
    holiday_offer_as_gift: "As a gift",
    holiday_gift_choose_plan: "Choose a plan to give",
    holiday_gift_for_term: "for {{term}}",
    gift_term_1_month: "1 month",
    gift_term_3_months: "3 months",
    gift_term_6_months: "6 months",
    gift_term_1_year: "1 year",
    gift_length_label: "Gift length",
    gift_star_min_term: "Available for 3 months or longer",
    gift_button_hide: "Hide the gift button",
    gift_button_dont_show: "Don't show the gift button again",
    gift_button_hidden_toast: "The gift button is hidden.",
    gift_error_limit_reached:
      "You've bought the maximum number of gifts for this offer.",
    gift_error_checkouts_open:
      "You have several unfinished gift checkouts. Try again later.",
    gift_error_unavailable: "Gifts aren't available right now.",
    gift_error_already_redeemed: "This gift has already been redeemed.",
    gift_error_void: "This gift is no longer valid.",
    gift_error_not_found:
      "This gift link isn't valid. Check that you copied the whole link.",
    gift_error_own_purchase:
      "You can't redeem a gift you bought. Send the link to the person it's for.",
    gift_error_recipient_has_plan:
      "This account already has a paid plan. To use this gift, sign in with an account on the free plan.",
    gift_error_generic: "Something went wrong. Try again.",
    gift_status_ready: "Ready to send",
    gift_status_redeemed: "Redeemed",
    gift_status_void: "No longer valid",
    gift_link_copied: "Gift link copied",
    gift_row_title: "{{plan}} for {{term}}",
    gift_copy_link: "Copy link",
    gift_buy_unavailable: "Gifts aren't on sale right now.",
    gift_purchase_received:
      "Thanks for your purchase. Your gift link appears here in a moment.",
    gift_purchase_cancelled: "Checkout canceled. You weren't charged.",
    gift_back_to_mail: "Back to Mail",
    gift_page_title: "Gifts",
    gift_page_body:
      "Send each link to the person it's for. They sign in or create an account to redeem it.",
    gift_pending:
      "Your payment is being confirmed. Your gift link appears here shortly.",
    gift_buy_title: "Give a gift",
    gift_redeem_unavailable_title: "This gift isn't available",
    gift_redeemed_title: "You now have {{plan}}",
    gift_redeemed_body: "Your gift covers {{term}}.",
    gift_open_mail: "Open Aster Mail",
    gift_redeem_title: "You've been given Aster {{plan}}",
    gift_redeem_body:
      "Someone gave you {{term}} of Aster {{plan}}. To redeem it, sign in with an account on the free plan.",
    gift_redeem_cta: "Redeem gift",
    gift_redeem_fine_print:
      "The gift applies to the account you're signed in to.",
    gift_create_account: "Create an account",
    gift_sign_in: "Sign in",
    gift_billing_entry_title: "Give Aster as a gift",
    gift_billing_entry_body:
      "Buy Aster for someone and send them a link to redeem it.",
    gift_billing_entry_cta: "Give a gift",
    gift_hero_line: "Gift Aster for {{percent}}% less",
    gift_modal_title: "Gift someone Aster",
    gift_page_headline: "Give Aster for {{percent}}% less",
    gift_recipient_benefit:
      "They get a private, encrypted inbox and calendar with no ads.",
    gift_offer_ends_on: "Offer ends {{date}}",
    gift_features_title: "What they get with {{plan}}",
    gift_cta_full: "Give {{term}} of {{plan}} for {{price}}",
    gift_how_it_works: "Pay once. The gift never renews.",
    gift_page_lead:
      "Give a friend or family member private email and a private calendar, protected with end-to-end encryption. Choose a plan and a length, pay once, and send them the gift link. Aster has no ads and no investors, so every gift helps fund what comes next.",
    gift_history_title: "Your gifts",
    special_offer_ends_in: "Ends in {{time}}",
    special_offer_not_on_star_monthly: "Not available on Star monthly",
    special_offer_renews_at: "Renews at {{price}} after {{months}} months",
    special_offer_prices_in_usd:
      "Prices are in US dollars (USD), the currency you pay in.",
    special_offer_success_title_plan: "Thank you. You're on {{plan}}.",
    special_offer_choose_plan: "Choose a plan",
    plan_billing_terms:
      "Subscriptions renew automatically at the standard rate until you cancel. Cancel at any time in Settings.",
    upgrade_offer_note: "Your {{percent}}% discount is applied at checkout.",
    dns_records_for_domain: "DNS records for this domain:",
    add_dns_records_description:
      "Add these DNS records to your domain registrar to verify ownership and enable email:",
    domain_promo_title: "Use your own custom domain",
    domain_promo_subtitle:
      "Link your domain to send and receive email with your own personalized address",
    domain_purchase_banner_title: "Get your own email domain",
    domain_purchase_banner_subtitle:
      "Search, buy, and start receiving mail in seconds. DNS is set up for you.",
    domain_purchase_banner_cta: "Buy a domain",
    domain_purchase_title: "Buy a domain",
    domain_purchase_search_placeholder: "Search for a domain name",
    domain_purchase_per_year: "{{price}}/yr",
    domain_purchase_term_total: "{{price}} total",
    domain_purchase_how_heading: "How it works",
    domain_purchase_spec_heading: "Domain details",
    domain_purchase_spec_registrar_value: "NameSilo, ICANN accredited",
    domain_purchase_spec_transfer: "Transfer lock",
    domain_purchase_spec_transfer_value:
      "60 days after registration, under ICANN rules",
    domain_purchase_spec_records: "DNS records you can add",
    domain_purchase_spec_setup: "Setup time",
    domain_purchase_spec_setup_value: "About a minute after payment",
    domain_purchase_after_heading: "After you pay",
    domain_purchase_how_search_title: "Search for a name",
    domain_purchase_how_search_desc:
      "Aster checks every ending it sells and shows the first-year and renewal price for each one.",
    domain_purchase_how_pay_title: "Pay securely",
    domain_purchase_how_pay_desc:
      "Choose 1 to 3 years and pay on a Stripe checkout page. You see the renewal price before you pay.",
    domain_purchase_how_live_title: "Start using it",
    domain_purchase_how_live_desc:
      "Aster registers the domain, adds the mail DNS records, and has it ready for new addresses in about a minute.",
    domain_purchase_faq_heading: "Common questions",
    domain_purchase_faq_registrar_q: "Where is the domain registered?",
    domain_purchase_faq_registrar_a:
      "Aster registers the domain for you through NameSilo, an ICANN-accredited registrar, so you never need a separate registrar account. If you want to move it to another registrar later, contact support. ICANN rules lock every new registration for its first 60 days, so a transfer can start only after that period ends.",
    domain_purchase_faq_renew_q: "How does renewal work?",
    domain_purchase_faq_renew_a:
      "With automatic renewal on, Aster emails you the renewal price ahead of time and then charges your saved card 30 days before the domain expires, so your addresses keep working without any action from you. If you prefer to stay in control, turn automatic renewal off and renew the domain yourself before it expires.",
    domain_purchase_faq_web_q: "Can I use the domain for a website?",
    domain_purchase_faq_web_a:
      "Yes. Your domain is not limited to email. In DNS management, you can point it at a website and add records for other services. Take care with the mail records Aster added, because changing or removing them can stop your addresses from sending and receiving.",
    domain_purchase_faq_refund_q: "Can I get a refund?",
    domain_purchase_faq_refund_a:
      "Registrations are final once the domain is created, so check the name before you pay. If the domain becomes unavailable before Aster registers it, your payment is refunded automatically and you do not need to contact support. You see the renewal price before you pay, so nothing changes later.",
    domain_purchase_faq_own_q: "Already have a domain?",
    domain_purchase_faq_own_a:
      "Yes. Add it in Settings under Domains, and Aster shows you the DNS records to add at your current registrar. Once they are in place, you can create addresses on the domain. The domain stays registered with your current provider, and you renew it there.",
    domain_purchase_taken: "Taken",
    domain_purchase_unchecked: "Couldn't check",
    domain_purchase_unchecked_hint:
      "Couldn't check this domain right now. Try again later.",
    domain_purchase_no_results: "No available domains found",
    domain_purchase_renews_at: "Renews at {{price}}/yr",
    domain_purchase_years: "Registration period",
    domain_purchase_search_hint:
      "Enter a name or a full domain, such as yourname.com.",
    domain_purchase_status_available: "Available",
    domain_purchase_taken_note:
      "This domain is already registered. Try one of the endings below.",
    domain_purchase_not_offered: "Not offered",
    domain_purchase_tld_not_offered:
      "Aster doesn't sell .{{tld}} domains. Try one of the endings below.",
    domain_purchase_first_year: "First year",
    domain_purchase_first_year_then: "First year, then {{price}} per year",
    domain_purchase_per_year_note: "Per year",
    domain_purchase_col_domain: "Domain",
    domain_purchase_col_renewal: "Renewal",
    domain_purchase_select: "Select",
    domain_purchase_select_domain: "Select {{domain}}",
    domain_purchase_other_endings: "More extensions",
    domain_purchase_no_results_hint: "Try a different word or a shorter name.",
    domain_purchase_included_privacy_desc:
      "Your contact details stay out of public WHOIS where the registry allows.",
    domain_purchase_included_dns_desc:
      "Aster adds every mail DNS record for you.",
    domain_purchase_included_addresses_title: "Addresses on your domain",
    domain_purchase_included_addresses_desc:
      "Create addresses on the domain. They count toward your plan's address limit.",
    domain_purchase_renewal_heading: "Renewal",
    domain_purchase_included_renewal_desc:
      "Renew automatically, or renew the domain yourself before it expires.",
    domain_purchase_renews_on:
      "Expires on {{date}}. Renews automatically at {{price}} per year.",
    domain_purchase_expires_on_many:
      "These domains expire on {{date}}. To keep them, renew them before then at {{price}} per year in total.",
    domain_purchase_expires_on:
      "Expires on {{date}}. To keep the domain, renew it before then at {{price}} per year.",
    domain_purchase_card_note: "You pay on a secure Stripe checkout page.",
    domain_purchase_one_year: "1 year",
    domain_purchase_n_years: "{{count}} years",
    domain_purchase_pay_with: "Pay with",
    domain_purchase_pay_card: "Card",
    domain_purchase_buy: "Buy for {{price}}",
    domain_purchase_error: "Couldn't complete the purchase. Try again.",
    domain_purchase_error_taken:
      "That domain was just taken. Pick another one.",
    domain_purchase_error_item_taken:
      "{{domain}} was just taken. Remove it from the order and try again.",
    domain_purchase_error_order_not_allowed:
      "This order isn't available on your account right now. Try fewer domains or a shorter period, or contact support.",
    domain_purchase_error_limit:
      "You have reached the domain limit for your plan. Upgrade to add more.",
    domain_purchase_error_slow_down:
      "Too many domain orders right now. Finish or wait for the ones in progress.",
    domain_purchase_error_paused:
      "Domain purchases are paused for a few minutes. Try again shortly.",
    domain_purchase_error_not_allowed:
      "This domain isn't available on your account right now. Try a different name or contact support.",
    domain_purchase_setting_up_label: "Please wait, we are setting it up",
    domain_purchase_agree_label:
      "I agree to the {{aster}}, the {{registrar}}, and the {{icann}}.",
    domain_purchase_agree_details:
      "Aster registers {{domain}} for you through NameSilo, an ICANN-accredited registrar. Registrations are final once the domain is created.",
    domain_purchase_agree_required: "Accept the terms to continue.",
    domain_purchase_detail_renewal: "Renewal",
    domain_purchase_detail_term: "Registration",
    domain_purchase_detail_term_value: "1 to 3 years",
    domain_purchase_detail_email: "Email",
    domain_purchase_detail_email_value: "Ready for Aster Mail",
    domain_purchase_taken_short: "Registered by someone else",
    domain_purchase_unchecked_short: "Try again in a moment",
    domain_purchase_progress_title: "Setting up {{domain}}",
    domain_purchase_step_payment: "Payment received",
    domain_purchase_step_registering: "Reserving your domain",
    domain_purchase_step_dns: "Setting up DNS records",
    domain_purchase_step_activating: "Getting your mailboxes ready",
    domain_purchase_step_done: "Domain active",
    domain_purchase_done_note: "You can now create addresses on this domain.",
    domain_purchase_slow_note:
      "Taking longer than usual. We'll finish in the background and email you when it's done.",
    domain_purchase_refunded:
      "This domain became unavailable before we could register it. Your payment has been refunded.",
    domain_purchase_order_expired:
      "This order expired before it was paid. Start a new purchase to get the domain.",
    domain_purchase_order_lapsed:
      "This domain reached its expiry date and is no longer active. Buy it again to bring it back.",
    domain_purchase_try_instead: "Try one of these instead",
    domain_purchase_empty_subtitle:
      "Enter a word, a name, or a full domain. We check every ending we sell and show you what's available.",
    domain_purchase_empty_included:
      "Every domain comes with DNS set up for you, unlimited addresses, and WHOIS privacy wherever the registry allows it.",
    domain_purchase_terms_inline:
      "Domains are registered through NameSilo. By buying, you accept the {{aster}}, {{registrar}}, and {{icann}}. Registrations are final once created.",
    domain_purchase_empty_title: "Enter a name to start searching",
    domain_purchase_search_failed: "Couldn't complete the search. Try again.",
    domain_purchase_search_rate_limited:
      "Too many searches. Try again in a minute.",
    domain_purchase_not_released:
      "Domain purchases aren't available yet. They're coming in a future update.",
    domain_purchase_retry: "Try again",
    domain_purchase_step_choose: "Choose a name",
    domain_purchase_step_checkout: "Checkout",
    domain_purchase_step_activate: "Go live",
    domain_purchase_steps_label: "Purchase steps",
    domain_dns_checked: "Records checked",
    domain_dns_records_load_failed:
      "Couldn't load the records for this domain.",
    domain_dns_record_found: "Found",
    domain_dns_record_missing: "Not found yet",
    domain_dns_check_records: "Check records",
    domain_dns_filter_placeholder: "Filter domains",
    domain_dns_preview_title: "Records Aster adds for you",
    domain_dns_preview_desc:
      "When you buy a domain, Aster creates these records so your mail works right away. You can add records for a website or other services next to them.",
    domain_dns_preview_mx:
      "Delivers mail sent to your domain to your Aster inbox.",
    domain_dns_preview_spf:
      "Lists the servers that can send mail from your domain.",
    domain_dns_preview_dkim:
      "Signs your outgoing mail so other providers can verify it.",
    domain_dns_preview_dmarc:
      "Tells other providers what to do with mail that fakes your domain.",
    domain_settings_defaults_title: "Included with every domain",
    domain_settings_registrar: "Registrar",
    domain_settings_registrar_desc:
      "NameSilo, an ICANN-accredited registrar. To transfer a domain, contact support.",
    domain_settings_payments: "Payments",
    domain_dns_connect_domain: "Connect a domain you own",
    domain_dns_empty_desc:
      "Buy a domain or connect one you own to manage its DNS records here.",
    domain_dns_empty_title: "No domains yet",
    domain_dns_filter_empty: "No domains match your filter.",
    domain_dns_connected_desc:
      "These domains use another DNS provider. Add these records there, then check them here.",
    domain_dns_connected_title: "Connected domains",
    domain_dns_status_ready: "All records found",
    domain_dns_status_partial: "{{found}} of {{total}} records found",
    domain_dns_show_records: "Show records",
    domain_dns_hide_records: "Hide records",
    domain_dns_expires_soon:
      "Expires on {{date}} and won't renew automatically. Renew it to keep the domain.",
    domain_purchase_intro_title: "Find your email domain",
    domain_purchase_intro_sub:
      "Answer two questions to see which domains are available.",
    domain_purchase_intro_name_q:
      "What name do you want? Your business, your project, or your own name.",
    domain_purchase_intro_name_ph:
      "Type a name, like harborcoffee or alexcarter",
    domain_purchase_intro_tld_q: "Any favorite ending?",
    domain_purchase_intro_cta: "Show available domains",
    domain_purchase_intro_skip: "Skip and search",
    domain_purchase_intro_replay: "Show the guided start again",
    domain_purchase_intro_examples: "Or start from an example",
    domain_purchase_intro_tld_title: "Now pick an ending",
    domain_purchase_intro_tld_sub:
      "The ending changes the price and the personality of your address. If you're not sure, leave it on All to see everything that fits.",
    domain_purchase_results_for: "Results for {{name}}",
    domain_purchase_results_for_sub:
      "Choose a domain. Checkout takes about a minute, and your new address can receive mail as soon as you finish.",
    domain_purchase_change_name: "Change name",
    domain_purchase_purchased_desc:
      "Domains you buy through Aster appear here and work as custom domains automatically. Pick a name, pay, and start using it right away.",
    domain_purchase_filter_price: "Max price",
    domain_purchase_filter_price_any: "Any price",
    domain_purchase_more_suggestions: "Generate more ideas",
    domain_purchase_sort_by: "Sort by",
    domain_purchase_results_heading: "Results",
    domain_purchase_total_results: "{{count}} total results",
    domain_purchase_total_results_one: "{{count}} total result",
    domain_purchase_save_percent: "Save {{percent}}%",
    domain_purchase_cart: "Cart",
    domain_purchase_add_to_cart_short: "Add to cart",
    domain_purchase_cart_empty: "Your cart is empty",
    domain_purchase_cart_empty_hint:
      "Search for a name and select Add to cart.",
    domain_purchase_cart_first_year: "Total for the first year",
    domain_purchase_nav_pricing: "Pricing",
    domain_purchase_nav_connect: "Connect a domain",
    domain_purchase_nav_search: "Search for a domain",
    domain_purchase_pricing_filter: "Filter endings",
    domain_purchase_pricing_empty: "No endings match your search.",
    domain_purchase_sample_prices:
      "Sample prices for {{name}}. Search for your domain to see its price.",
    domain_transfer_in_support: "Ask support about transferring a domain",
    domain_transfer_in_subject: "Transferring a domain to Aster",
    domain_purchase_prices_failed: "Prices didn't load. Try again later.",
    domain_purchase_withdrawal_notice:
      "Aster starts the registration as soon as you pay. After the domain is registered, you can't withdraw from the order or get a refund.",
    domain_purchase_auto_renew_consent:
      "You authorize Aster to charge your card {{price}} each year when the domain renews. You can turn off automatic renewal in My domains at any time.",
    domain_purchase_cart_aria: "Cart, {{count}} domains",
    domain_purchase_cart_aria_one: "Cart, {{count}} domain",
    domain_purchase_add_to_cart: "Add {{domain}} to cart",
    domain_purchase_remove_from_cart: "Remove {{domain}} from cart",
    domain_purchase_checkout: "Check out",
    domain_purchase_one_domain: "1 domain",
    domain_purchase_n_domains: "{{count}} domains",
    domain_purchase_cart_full: "Your cart holds up to {{count}} domains.",
    domain_purchase_search_button: "Search",
    domain_purchase_popular_endings: "Popular endings",
    domain_purchase_pricing_heading: "Domain pricing",
    domain_purchase_col_ending: "Ending",
    domain_purchase_col_register: "Register",
    domain_purchase_placeholder_tld: "Search for a {{tld}} domain",
    domain_purchase_order_summary: "Order summary",
    domain_purchase_summary_whois: "WHOIS privacy",
    domain_purchase_summary_dns: "Automatic DNS setup",
    domain_purchase_summary_included: "Included",
    domain_purchase_summary_not_available: "Not available",
    domain_purchase_total_today: "Total today",
    domain_purchase_secure_checkout: "Secure checkout by Stripe",
    domain_purchase_my_domains: "My domains",
    domain_purchase_nav_group: "Domains",
    domain_purchase_nav_dns: "DNS management",
    domain_purchase_dns_desc:
      "Edit the DNS records for the domains you bought through Aster.",
    domain_purchase_dns_empty_desc:
      "When you buy a domain, you can manage its DNS records here.",
    domain_purchase_settings_renewal_title: "Renewal",
    domain_purchase_settings_renewal_desc:
      "Choose which domains renew automatically before they expire.",
    domain_purchase_settings_addresses_title: "Addresses and sending",
    domain_purchase_settings_addresses_desc:
      "Create addresses, set up a catch-all, and check DNS health in Settings.",
    domain_purchase_orders_error: "Your domains didn't load. Try again.",
    domain_purchase_hero_title: "Find a domain for your email",
    domain_purchase_hero_title_accent: "domain",
    domain_purchase_tld_kind_generic: "Generic ending. Anyone can register it.",
    domain_purchase_tld_kind_https:
      "Generic ending. Websites on it must use HTTPS, and email works as usual.",
    domain_purchase_tld_kind_country_open:
      "Country code for {{country}}, open to anyone worldwide.",
    domain_purchase_tld_kind_country_local:
      "Country code for {{country}}. The registry may require a local address or presence.",
    domain_purchase_tld_info_label: "About .{{tld}}",
    domain_purchase_hero_sub:
      "Search for a name, and Aster sets up the domain for your mail.",
    domain_purchase_buy_action: "Buy",
    domain_purchase_buy_domain: "Buy {{domain}}",
    domain_purchase_included_heading: "Everything included with your domain",
    domain_purchase_renew: "Renew",
    domain_purchase_manage: "Manage",
    domain_purchase_manage_description:
      "Review this registration and renew it before it expires.",
    domain_purchase_manage_status: "Status",
    domain_purchase_manage_status_active: "Active",
    domain_purchase_manage_status_expiring: "Expires soon",
    domain_purchase_manage_registered: "Registered",
    domain_purchase_manage_expires: "Expires",
    domain_purchase_manage_term: "Term",
    domain_purchase_manage_paid: "Paid",
    domain_purchase_manage_auto_renew_note:
      "This domain doesn't renew automatically. To keep it, renew it before the expiration date.",
    domain_purchase_auto_renew_label: "Renew automatically",
    domain_purchase_auto_renew_hint:
      "Aster charges your card once a year and emails you the price 15 days before each charge. You can turn off automatic renewal in My domains at any time.",
    domain_purchase_manage_auto_renew_on_note:
      "Aster charges your saved card 30 days before the expiration date and emails you the price 15 days before that.",
    domain_purchase_manage_auto_renew_error:
      "Couldn't update automatic renewal. Try again.",
    domain_purchase_manage_dns: "Manage DNS",
    domain_purchase_manage_support_note:
      "For questions about billing or a refund, contact support.",
    domain_purchase_manage_support_subject: "Help with {{domain}}",
    domain_manage_tab_registration: "Registration",
    domain_manage_summary_renews:
      "Active until {{date}}. Renews automatically.",
    domain_manage_summary_expires:
      "Active until {{date}}. Renew it before then to keep it.",
    domain_manage_summary_lapsed: "Expired on {{date}}.",
    domain_manage_dns_note:
      "Add records for your website, verification, and other services. Changes usually take effect within an hour.",
    domain_manage_dns_unavailable:
      "Aster doesn't host the DNS for this domain, so you manage its records where you registered it.",
    domain_manage_open_mail_setup: "Open mail setup",
    domain_manage_renew_title: "Renew now",
    domain_manage_renew_hint:
      "Pay for the next term now instead of waiting for the renewal date.",
    domain_manage_details_title: "Details",
    domain_manage_renewal_title: "Renewal",
    domain_manage_help_title: "Transfer and support",
    domain_manage_support_hint:
      "Email our team about billing, transfers, or DNS for this domain.",
    domain_manage_back_to_list: "Back to My domains",
    domain_manage_missing_title: "Domain not found",
    domain_manage_missing_desc:
      "This domain isn't in your account or couldn't load. Go back to your list and try again.",
    domain_manage_dns_unavailable_title: "DNS isn't managed here",
    domain_transfer_button: "Transfer",
    domain_transfer_title: "Transfer domain",
    domain_transfer_hint:
      "Move this domain to another registrar. Support sends the transfer code to your Aster inbox.",
    domain_transfer_message:
      "To move {{domain}} to another registrar, you need a transfer code. When you continue, Aster opens an email to support. Support confirms the request came from this account, then sends the code to your Aster inbox. Transfers usually take 5 to 7 days after you start them at the new registrar.",
    domain_transfer_locked_message:
      "Registrars don't allow transfers within {{count}} days of registration. You can request a transfer for {{domain}} starting {{date}}.",
    domain_transfer_confirm: "Write to support",
    domain_transfer_email_subject: "Transfer request for {{domain}}",
    domain_transfer_email_body:
      "I want to transfer {{domain}} to another registrar. Send the transfer code to this address.\n\nOrder ID: {{order_id}}\nNew registrar:",
    purchased_dns_title: "DNS records",
    purchased_dns_lock_frozen:
      "Editing is paused for this domain. Contact support to learn more.",
    purchased_dns_lock_payment:
      "Editing is off because the payment for this domain was reversed.",
    purchased_dns_lock_lapsed:
      "Editing is off because this domain expired. Renew it to make changes.",
    purchased_dns_lock_suspended:
      "Editing is off because this domain is suspended.",
    purchased_dns_lock_editing_off:
      "You can view these records, but editing isn't available right now.",
    purchased_dns_no_zone:
      "Aster doesn't manage DNS records for this domain. To change them, contact support.",
    purchased_dns_unlock_title: "Confirm it's you",
    purchased_dns_add: "Add record",
    purchased_dns_add_title: "Add record",
    purchased_dns_edit_title: "Edit record",
    purchased_dns_added: "Record added",
    purchased_dns_updated: "Record updated",
    purchased_dns_deleted: "Record deleted",
    purchased_dns_delete_title: "Delete record?",
    purchased_dns_delete_message:
      "The {{type}} record for {{name}} stops resolving soon after you delete it.",
    purchased_dns_edit_record: "Edit {{type}} record for {{name}}",
    purchased_dns_copy_record: "Copy {{type}} record value for {{name}}",
    purchased_dns_mail_group_tip:
      "Aster manages these records so your email keeps working. You can't edit or delete them.",
    purchased_dns_empty: "You haven't added any records yet.",
    purchased_dns_limit_reached:
      "This domain has the maximum of {{count}} records. Delete one to add another.",
    purchased_dns_col_type: "Type",
    purchased_dns_col_name: "Name",
    purchased_dns_col_content: "Content",
    purchased_dns_col_ttl: "TTL",
    purchased_dns_col_actions: "Actions",
    purchased_dns_host_hint:
      "Use @ for the domain itself, or enter a subdomain like www.",
    purchased_dns_field_ipv4: "IPv4 address",
    purchased_dns_field_ipv6: "IPv6 address",
    purchased_dns_field_target: "Target",
    purchased_dns_field_content: "Content",
    purchased_dns_field_mail_server: "Mail server",
    purchased_dns_field_caa_value: "Value",
    purchased_dns_field_priority: "Priority",
    purchased_dns_field_weight: "Weight",
    purchased_dns_field_port: "Port",
    purchased_dns_field_flags: "Flags",
    purchased_dns_field_tag: "Tag",
    purchased_dns_ttl_one_hour: "1 hour",
    purchased_dns_ttl_hours: "{{count}} hours",
    purchased_dns_ttl_one_day: "1 day",
    purchased_dns_ttl_days: "{{count}} days",
    purchased_dns_error_required: "Fill in this field.",
    purchased_dns_error_host:
      "Enter a valid name. Use letters, numbers, hyphens, and underscores, with up to 63 characters per label.",
    purchased_dns_error_protected_host:
      "This name is reserved for Aster Mail records.",
    purchased_dns_error_apex_mx:
      "Mail records for the domain itself are managed by Aster. Add MX records on a subdomain instead.",
    purchased_dns_error_apex_cname:
      "A CNAME record can't use the domain itself. Use an A or AAAA record instead.",
    purchased_dns_error_apex_spf:
      "Aster already publishes an SPF record for this domain, and a domain can have only one.",
    purchased_dns_error_value: "Check the value and try again.",
    purchased_dns_error_ip: "Enter a valid IP address.",
    purchased_dns_error_ipv4: "Enter a valid IPv4 address, like 203.0.113.10.",
    purchased_dns_error_ipv6: "Enter a valid IPv6 address, like 2001:db8::1.",
    purchased_dns_error_private_ip:
      "Enter a public IP address. Private, local, and reserved addresses aren't reachable from the internet.",
    purchased_dns_error_target: "Enter a valid host name, like example.com.",
    purchased_dns_error_cname_self:
      "A CNAME record can't point to its own name.",
    purchased_dns_error_cname_conflict:
      "A name with a CNAME record can't have other records. Remove the other records first, or choose another name.",
    purchased_dns_error_txt_length:
      "TXT content can have up to 2,048 characters.",
    purchased_dns_error_txt_chars:
      "TXT content can only use standard printable characters, without quotation marks or backslashes.",
    purchased_dns_error_ttl: "Choose a TTL from the list.",
    purchased_dns_error_priority: "Enter a priority from 0 to 65535.",
    purchased_dns_error_weight: "Enter a weight from 0 to 65535.",
    purchased_dns_error_port: "Enter a port from 1 to 65535.",
    purchased_dns_error_srv_host:
      "An SRV name starts with the service and protocol, like _sip._tcp.",
    purchased_dns_error_caa_flags: "Choose 0 or 128 for flags.",
    purchased_dns_error_caa_tag:
      "Choose issue, issuewild, or iodef for the tag.",
    purchased_dns_error_caa_value:
      "Enter a value with up to 255 characters, without quotation marks or backslashes.",
    purchased_dns_error_duplicate: "This record already exists.",
    purchased_dns_error_too_many:
      "This domain has the maximum number of records. Delete one to add another.",
    purchased_dns_error_protected_record:
      "Aster manages this record, so you can't change it.",
    purchased_dns_error_type_change:
      "You can't change a record's type. Delete it and add a new record instead.",
    purchased_dns_error_locked: "Editing is off for this domain.",
    purchased_dns_error_busy: "The registrar is busy.",
    purchased_dns_error_not_found: "This record no longer exists.",
    purchased_dns_error_rate_limited: "You're making changes too quickly.",
    purchased_dns_error_retry_in: "{{message}} Try again in {{count}} seconds.",
    purchased_dns_error_retry_in_one:
      "{{message}} Try again in {{count}} second.",
    purchased_dns_ttl_seconds: "{{count}} seconds",
    purchased_dns_filter_placeholder: "Filter records",
    purchased_dns_filter_no_results: "No records match your filter.",
    purchased_dns_keep_editing: "Keep editing",
    purchased_dns_error_unlock_failed:
      "Editing couldn't be turned on. Try again.",
    purchased_dns_error_generic: "Couldn't save your change. Try again.",
    purchased_dns_load_failed: "Couldn't load DNS records. Try again.",
    purchased_dns_records_count: "{{count}} records",
    purchased_dns_records_filtered: "{{shown}} of {{count}}",
    purchased_dns_records_count_one: "{{count}} record",
    purchased_dns_managed: "Managed by Aster Mail",
    domain_purchase_exact_match: "Exact match",
    domain_purchase_included_with: "Included:",
    domain_purchase_done_next: "More options",
    domain_purchase_done_eyebrow: "Purchase complete",
    domain_purchase_done_renews: "Registered until {{date}}",
    domain_purchase_done_address_hint:
      "Send and receive mail at you@{{domain}}.",
    domain_purchase_done_dns_hint:
      "Point your domain at a website or add other records.",
    domain_purchase_done_registration: "View registration",
    domain_purchase_done_registration_hint:
      "Check renewal, auto-renew, and transfer options.",
    purchased_dns_unlock_description:
      "To save changes to your DNS records, confirm it's you. You won't be asked again for 15 minutes.",
    domain_purchase_filter_all: "All",
    domain_purchase_filter_available: "Available",
    domain_purchase_filter_taken: "Taken",
    domain_purchase_sort_label: "Sort",
    domain_purchase_sort_relevance: "Relevance",
    domain_purchase_sort_price_low: "Price: low to high",
    domain_purchase_sort_price_high: "Price: high to low",
    domain_purchase_sort_az: "Name: A to Z",
    domain_purchase_sort_discount: "Biggest discount",
    domain_purchase_show_more: "Show more results",
    domain_purchase_results_count: "{{count}} results",
    domain_purchase_discount_tooltip:
      "First-year sale price from our registrar. Renews at {{price}} per year after that.",
    domain_purchase_purchased_info:
      "These are domains you bought through Aster. We register them for you with WHOIS privacy wherever the registry allows it, set up all the mail DNS automatically, and you can create addresses on them right away. Each one renews only when you approve it. If you'd like to move a domain to another registrar later, our support team handles the transfer. ICANN locks new registrations for their first 60 days.",
    domain_purchase_dont_have: "Don't have a domain? Buy one here.",
    domain_purchase_sort_price: "Lowest price",
    domain_purchase_leave_title: "Leave Aster Mail?",
    domain_purchase_leave_message: "This link opens {{host}} in a new tab.",
    domain_purchase_purchased_label: "Purchased domains",
    domain_purchase_purchased_empty: "No purchased domains yet",
    domain_purchase_renewal_empty_desc:
      "After you buy a domain, you can turn on automatic renewal here so it never lapses.",
    domain_purchase_purchased_expires: "Expires {{date}}",
    domain_purchase_purchased_in_progress: "Setting up...",
    domain_purchase_purchased_awaiting: "Awaiting payment",
    domain_purchase_awaiting_note:
      "We haven't received your payment yet. Finish checkout to complete your order, or pay later from My domains.",
    domain_purchase_done_warmup:
      "It can take up to an hour for your domain's DNS to spread across the internet, and large mail providers treat new domains cautiously at first. Deliverability improves as your domain builds history.",
    domain_purchase_create_first_address: "Create your first address",
    domain_purchase_progress_note:
      "We're getting {{domain}} ready. This usually takes about a minute.",
    domain_purchase_complete_cta: "Complete purchase",
    domain_purchase_open_checkout: "Open checkout again",
    domain_purchase_cancel_payment_title: "Cancel this payment?",
    domain_purchase_cancel_payment_message:
      "Are you sure you want to cancel this payment for the custom domain?",
    domain_purchase_cancel_payment_confirm: "Cancel payment",
    domain_purchase_cancel_payment_keep: "Keep payment",
    domain_purchase_purchased_lapsed: "Expired - buy again",
    domain_purchase_terms_notice:
      "Aster registers the domain on your behalf through our registrar partner, and the renewal price is always shown before you pay. If you ever let a domain lapse, the registrar may charge a recovery fee to get it back.",
    domain_purchase_terms_aster: "Aster Terms of Service",
    domain_purchase_terms_registrar: "NameSilo terms and conditions",
    domain_purchase_terms_icann:
      "ICANN Registrants' Benefits and Responsibilities",
    domain_purchase_detail_privacy_title: "Private by default",
    domain_purchase_detail_public_whois_title: "Public WHOIS listing",
    domain_purchase_whois_public_notice:
      "The .{{tld}} registry doesn't allow WHOIS privacy. Aster registers the domain with its own company contact details, so your personal information isn't published.",
    domain_purchase_detail_setup_title: "Zero setup",
    domain_purchase_detail_instant_title: "Ready in seconds",
    domain_purchase_detail_ownership_title: "Yours to keep",
    domain_promo_cta: "Link your domain",
    domains_description:
      "Add your own domain to create addresses and send email from your domain. Verified domains appear in the alias domain selector.",
    domains_page_description:
      "Use your own domain with Aster Mail. Buy a new one and Aster Mail sets up DNS for you, or add a domain you already own.",
    add_or_buy_domain: "Add or buy domain",
    add_domain_you_own: "Add a domain you own",
    buy_new_domain: "Buy a new domain",
    search_domains_placeholder: "Search your domains",
    no_matching_domains: "No domains match your search.",
    domains_send_receive_description:
      "Add your own domain to send and receive email. You will need access to your domain\u2019s DNS settings to complete verification.",
    verification_failed_retry: "Verification failed. Try again.",
    dns_propagation_close_note:
      "Changes can take up to 48 hours to spread. You can close this window and verify later.",
    configure_dns_description:
      "Follow each step to set up your domain. Aster verifies records directly via DNS.",
    domain_step_ownership_title: "Prove you own this domain",
    domain_step_mx_title: "Receive email at your domain",
    domain_step_spf_title: "Let Aster send email for you",
    domain_step_dkim_title: "Sign your outgoing mail",
    domain_step_dmarc_title: "Stop others impersonating you",
    domain_step_tlsrpt_title: "Get encryption failure reports",
    domain_health_ok_title: "{{domain}} is working",
    domain_connect_field_type: "Type",
    domain_connect_host_blank: "Leave blank, or enter @",
    domain_connect_at_hint:
      "@ stands for {{domain}} itself. If your DNS host doesn’t accept @, leave this field blank.",
    domain_connect_status_found: "Found",
    domain_connect_record_found: "Record found",
    domain_connect_moving_next: "Going to the next step",
    domain_connect_not_found_title: "Not found yet",
    domain_connect_not_found_body:
      "Changes can take a few minutes to show up. Check again shortly.",
    domain_connect_progress: "{{verified}} of {{total}} records verified.",
    domain_connect_using_domain: "Aster uses {{domain}}",
    domain_connect_howto_signin:
      "Sign in where you manage DNS for your domain. This is usually the company you bought the domain from.",
    domain_connect_howto_open: "Open the DNS settings and add a new record.",
    domain_connect_howto_fill:
      "Choose {{type}} as the record type, then copy the host name and value from above into the matching fields.",
    domain_connect_howto_fill_mx:
      "Choose MX as the record type, then copy the host name, priority, and mail server from above into the matching fields.",
    domain_connect_howto_save: "Save the record, then click Check now.",
    domain_connect_ownership_description:
      "Add this TXT record so Aster can confirm the domain is yours. The other records are checked after this one is found.",
    domain_connect_status_missing: "Not found yet",
    domain_connect_status_checking: "Checking",
    domain_connect_status_waiting: "Not checked yet",
    domain_connect_how_to: "How to add it",
    domain_connect_intro:
      "Use a domain you already own for your email addresses. Next, you add a few DNS records, and Aster checks them for you.",
    domain_connect_no_domain: "Don't have a domain?",
    domain_connect_buy_link: "Buy one from Aster",
    domain_connect_title: "Connect {{domain}}",
    domain_connect_done_title: "{{domain}} is connected",
    domain_connect_done_body:
      "Your domain is ready. You can now create addresses that use it.",
    domain_connect_saved_note: "All required records are in place.",
    domain_connect_finish_later: "Finish later",
    domain_connect_check_now: "Check now",
    domain_health_ok_body:
      "You can send and receive mail on this domain, and your messages are signed so they land in the inbox.",
    domain_health_warning_title: "Mail works, but it may land in spam",
    domain_health_warning_body:
      "You are receiving mail on this domain. Finish the items below so the messages you send are trusted.",
    domain_health_critical_title: "You are not receiving email",
    domain_health_critical_body:
      "Mail sent to this domain is not reaching Aster. Fix the item below and delivery resumes within minutes.",
    domain_health_unknown_title: "Couldn't read your DNS",
    domain_health_unknown_body:
      "This usually means the records changed recently and haven't spread yet. Aster keeps checking.",
    domain_health_recheck: "Check now",
    domain_health_checking: "Checking",
    domain_health_last_checked: "Last checked at {{when}}",
    domain_health_auto_checking:
      "Checking again automatically every few seconds",
    domain_check_mx_label: "Receiving mail",
    domain_check_spf_label: "Permission to send",
    domain_check_dkim_label: "Message signing",
    domain_check_dmarc_label: "Spoofing protection",
    domain_check_mx_pass:
      "Email sent to this domain arrives in your Aster inbox.",
    domain_check_spf_pass:
      "Other providers accept mail that Aster sends for you.",
    domain_check_dkim_pass:
      "Your outgoing mail is signed, so it is not treated as forged.",
    domain_check_dmarc_pass:
      "Nobody else can send mail pretending to be your domain.",
    domain_check_unknown: "Couldn't read this record yet. Still checking.",
    domain_check_generic_failure:
      "This record is not set up correctly yet. Add the record below to fix it.",
    domain_reason_mx_missing:
      "Nobody can email you yet. Your domain has no mail route, so messages bounce back to the sender.",
    domain_reason_mx_points_elsewhere:
      "Mail is going to your old provider, not Aster. Remove the old MX records so messages reach this inbox.",
    domain_reason_mx_shared:
      "Some of your mail may go to {{detail}} instead of Aster, because that MX record has the same or higher priority. Remove it so all your mail reaches this inbox.",
    domain_reason_spf_missing:
      "Mail you send may be rejected or marked as spam, because nothing tells other providers that Aster can send for you.",
    domain_reason_spf_missing_include:
      "Your domain already has an SPF record, but it does not list Aster. Add Aster to it or your sent mail may be rejected.",
    domain_reason_spf_duplicate_records:
      "You have more than one SPF record. Providers ignore all of them, so merge them into a single record.",
    domain_reason_dkim_missing_or_stale:
      "Your outgoing mail is unsigned, which makes it look forged. Add the signing record so your mail is trusted.",
    domain_hint_dkim_truncated:
      "Your DKIM record is cut off, which can happen when a DNS host limits values to 255 characters. Paste the whole value, or use a shorter key.",
    domain_hint_dkim_quoted:
      "Your DKIM record contains quotation marks. Remove them and paste the value on one line.",
    domain_hint_dkim_other_key:
      "Your DKIM record holds a different key. Replace its value with the one shown here.",
    domain_reason_dmarc_missing:
      "Anyone can send email pretending to be your domain. Add this record once the two above are working.",
    domain_fix_show_record: "Show me the record to add",
    domain_fix_hide_record: "Hide record",
    domain_provider_detected: "Your DNS is managed by {{provider}}",
    domain_provider_open: "Open {{provider}}",
    domain_input_description:
      "Enter your domain name. After you add it, Aster guides you through DNS setup.",
    domain_limit_all_used:
      "You\u2019ve used all {{count}} domains on your current plan.",
    domain_limit_all_used_one:
      "Your current plan includes 1 domain, and you’re already using it.",
    domain_without_www_note: "Enter your domain without www or https://",
    catch_all_label: "Catch-all",
    bimi_adj_added_title: "Added a title.",
    bimi_adj_converted_inline_styles: "Converted inline styles to attributes.",
    bimi_adj_derived_view_box: "Added a viewBox.",
    bimi_adj_removed_doctype: "Removed the document type declaration.",
    bimi_adj_removed_editor_data: "Removed editor data.",
    bimi_adj_removed_metadata: "Removed metadata.",
    bimi_adj_removed_position: "Removed the position offset.",
    bimi_adj_removed_size: "Removed fixed width and height.",
    bimi_adj_removed_unsupported_attributes: "Removed unsupported attributes.",
    bimi_adj_set_tiny_ps_profile: "Set the SVG profile to Tiny PS.",
    bimi_adjustments_title:
      "Aster adjusted your file to meet the requirements:",
    bimi_auto_checking:
      "Aster checks for the record automatically while this page is open.",
    bimi_check_again: "Check again",
    bimi_checking: "Checking",
    bimi_choose_file: "Choose file",
    bimi_dmarc_invalid:
      "Your DMARC record can't be read. Replace it with a valid record.",
    bimi_dmarc_missing: "Add a DMARC record with p=quarantine or p=reject.",
    bimi_dmarc_not_enforced:
      "Change your DMARC policy to p=quarantine or p=reject.",
    bimi_dmarc_organization_not_enforced:
      "The DMARC policy of your parent domain must also be quarantine or reject.",
    bimi_dmarc_partial:
      "Remove the pct tag from your DMARC record, or set it to 100.",
    bimi_dmarc_ready: "Your DMARC policy is quarantine or reject.",
    bimi_dmarc_subdomain_policy_none:
      "Change the sp tag in your DMARC record to quarantine or reject.",
    bimi_drop_here: "Drag your SVG logo here.",
    bimi_err_doctype_entities:
      "The file declares custom entities, which aren't allowed.",
    bimi_err_empty: "The image is empty.",
    bimi_err_external_reference:
      "The file links to an external resource, which isn't allowed.",
    bimi_err_invalid_reference:
      "The file contains a broken internal reference.",
    bimi_err_invalid_value:
      "The file contains an attribute value that isn't allowed.",
    bimi_err_malformed: "The file isn't valid SVG.",
    bimi_err_missing_view_box:
      "The image has no viewBox. Export it with a viewBox.",
    bimi_err_not_square:
      "The logo isn't square. Make the width and height equal.",
    bimi_err_not_svg: "The file isn't an SVG image.",
    bimi_err_not_utf8: "The file isn't a text SVG file.",
    bimi_err_raster_image:
      "The file contains an embedded bitmap image. Use vector shapes only.",
    bimi_err_script_content: "The file contains a script, which isn't allowed.",
    bimi_err_text_not_outlined:
      "The logo contains text. Convert text to outlines before you export it.",
    bimi_err_too_complex:
      "The image is too complex. Simplify it and export again.",
    bimi_err_too_large: "The file is too large.",
    bimi_err_unsupported_element:
      "The file contains elements that aren't allowed.",
    bimi_err_unsupported_style:
      "The file uses styles or effects that aren't allowed, such as filters, masks, or style sheets.",
    bimi_error_domain_not_active:
      "Finish setting up this domain before you publish a logo.",
    bimi_error_file_too_large: "The file is larger than 64 KB.",
    bimi_error_logo_required: "Upload a logo before you publish.",
    bimi_error_not_svg_file: "Choose an SVG file.",
    bimi_error_throttled: "Wait a moment, then try again.",
    bimi_errors_title: "This file can't be used as a brand logo:",
    bimi_last_checked: "Last checked {time}",
    bimi_logo_public_note:
      "Your logo is public. Anyone who receives your mail can see it.",
    bimi_logo_ready: "Your logo meets the requirements.",
    bimi_managed_note:
      "Your domain was bought through Aster, so the DNS record is added for you.",
    bimi_preview_alt: "Preview of your brand logo",
    bimi_preview_dark: "Dark",
    bimi_preview_inbox_subject: "Your latest update",
    bimi_preview_inbox_title: "How it looks in the inbox",
    bimi_preview_light: "Light",
    bimi_publish: "Publish logo",
    bimi_publishing: "Publishing",
    bimi_record_conflict:
      "Another BIMI record exists for this domain. Remove it so only this record remains.",
    bimi_record_external:
      "The existing BIMI record points to another host. Replace it with this record to use Aster hosting.",
    bimi_record_host: "Host",
    bimi_record_missing:
      "The record isn't visible yet. DNS changes can take up to 48 hours.",
    bimi_record_removed:
      "Aster can't find this record anymore. Add it again at your DNS provider.",
    bimi_record_published: "The record is published.",
    bimi_record_title: "Add this record at your DNS provider",
    bimi_record_type: "Type",
    bimi_copy_field: "Copy {field}",
    bimi_record_value: "Value",
    bimi_replace_logo: "Replace logo",
    bimi_req_auth_fail:
      "Verify the SPF and DKIM records for this domain first.",
    bimi_req_auth_ok: "SPF and DKIM are verified.",
    bimi_req_auth_title: "Mail authentication",
    bimi_req_dmarc_title: "DMARC enforcement",
    bimi_req_not_checked: "Not checked yet.",
    bimi_requirements_title: "Requirements",
    bimi_row_attention:
      "Your logo is published, but a requirement is no longer met.",
    bimi_row_draft: "Your logo is ready. Publish it to start using it.",
    bimi_row_external:
      "This domain has a BIMI record that points to another host.",
    bimi_row_inactive: "Finish setting up this domain to add a brand logo.",
    bimi_row_live: "Your logo is published.",
    bimi_row_off:
      "Show your logo next to your mail in inboxes that support brand logos.",
    bimi_row_pending: "Add the DNS record, then check again.",
    bimi_row_pending_managed:
      "Your DNS record is being published. This can take a few minutes.",
    bimi_rule_safe: "No scripts or external links",
    bimi_rule_size: "32 KB or smaller after Aster optimizes it",
    bimi_rule_square: "Square, with equal width and height",
    bimi_rule_svg: "SVG file",
    bimi_rule_vector: "Vector shapes only, with text converted to outlines",
    bimi_rules_title: "File requirements",
    bimi_set_up: "Set up",
    bimi_state_attention: "Needs attention",
    bimi_state_draft: "Not published",
    bimi_state_external: "Managed elsewhere",
    bimi_state_live: "Live",
    bimi_state_pending: "Waiting for DNS",
    bimi_step_logo: "Logo",
    bimi_step_of: "Step {current} of {total}",
    bimi_step_publish: "Publish",
    bimi_title: "Brand logo",
    mta_sts_title: "MTA-STS",
    mta_sts_set_up: "Set up",
    mta_sts_state_locked: "Paid plans",
    mta_sts_state_retiring: "Turning off",
    mta_sts_state_pending_dns: "Waiting for DNS",
    mta_sts_state_pending_certificate: "Issuing certificate",
    mta_sts_state_live: "Live",
    mta_sts_state_attention: "Needs attention",
    mta_sts_row_off:
      "Require encrypted connections for mail sent to this domain.",
    mta_sts_row_locked:
      "Hosted MTA-STS is available on Nova, Supernova, Duo, and Family.",
    mta_sts_row_retiring:
      "Your policy is turning off. Senders stop requiring encryption when their cached copy expires.",
    mta_sts_row_pending_dns: "Add the DNS records shown in MTA-STS settings.",
    mta_sts_row_pending_dns_managed:
      "Aster is adding the DNS records for you. This can take a few minutes.",
    mta_sts_row_pending_certificate:
      "Your DNS records are in place. Aster is issuing a certificate.",
    mta_sts_row_live: "Senders can find your policy and use it.",
    mta_sts_row_attention:
      "Something changed. Open MTA-STS settings to review it.",
    mta_sts_row_inactive: "To set up MTA-STS, verify this domain first.",
    mta_sts_attention_plan:
      "Your plan doesn't include hosted MTA-STS. To keep your policy, upgrade your plan.",
    mta_sts_attention_domain:
      "This domain isn't verified, so Aster doesn't serve your policy. To serve it again, verify the domain.",
    mta_sts_attention_certificate:
      "Aster couldn't issue a certificate for your policy host. Check that the CNAME record matches the value shown, and then check again.",
    mta_sts_attention_records:
      "One or more DNS records are missing or don't match. Update them to match the values shown.",
    mta_sts_record_policy_host: "Policy host",
    mta_sts_record_policy_id: "Policy ID",
    mta_sts_record_tls_reporting: "TLS reporting",
    mta_sts_record_optional: "Optional",
    mta_sts_status_ok: "Found",
    mta_sts_status_missing: "Not found yet",
    mta_sts_status_wrong: "Doesn't match",
    mta_sts_status_stale: "Old ID",
    mta_sts_status_multiple: "More than one record",
    mta_sts_error_throttled:
      "You're making changes too quickly. Wait a few minutes, and then try again.",
    mta_sts_error_registrar:
      "Aster couldn't update the DNS records at your registrar. Try again later.",
    mta_sts_error_record_conflict:
      "This domain already has a different MTA-STS record. Remove it, and then try again.",
    mta_sts_error_domain_in_use:
      "MTA-STS is already set up for this domain in another account.",
    mta_sts_error_capacity:
      "Aster can't set up new MTA-STS policies right now. Try again later.",
    mta_sts_error_not_verified:
      "Verify this domain before you turn on MTA-STS.",
    mta_sts_error_unsupported: "This domain can't use hosted MTA-STS.",
    mta_sts_error_not_enabled: "MTA-STS isn't turned on for this domain.",
    mta_sts_locked_description:
      "Hosted MTA-STS tells other mail servers to deliver mail to your domain only over encrypted connections. It's available on Nova, Supernova, Duo, and Family.",
    mta_sts_intro:
      "MTA-STS tells other mail servers to deliver mail to your domain only over encrypted, verified connections. Aster hosts the policy file and its certificate for you.",
    mta_sts_mode_label: "Mode",
    mta_sts_mode_testing: "Testing",
    mta_sts_mode_testing_description:
      "Senders report connection problems but still deliver mail when a secure connection fails. Start with this mode.",
    mta_sts_mode_enforce: "Enforce",
    mta_sts_mode_enforce_description:
      "Senders don't deliver mail unless they can connect securely.",
    mta_sts_turn_on: "Turn on",
    mta_sts_turning_on: "Turning on",
    mta_sts_save_mode: "Save mode",
    mta_sts_records_title: "DNS records",
    mta_sts_records_description:
      "Add these records at your DNS provider. Aster checks them automatically.",
    mta_sts_records_managed:
      "Aster manages DNS for this domain and adds these records for you.",
    mta_sts_tls_reporting_description:
      "The TLS reporting record is optional. It asks senders to report connection problems to Aster.",
    mta_sts_certificate_pending:
      "Aster is issuing a certificate for your policy host. This usually takes a few minutes.",
    mta_sts_live_message: "Your policy is live at {url}.",
    mta_sts_policy_preview: "Policy file",
    mta_sts_retiring_message:
      "MTA-STS is turning off. Senders get a policy with mode none until {date}, and then Aster stops serving it. To keep MTA-STS, turn it on again.",
    mta_sts_turn_off: "Turn off MTA-STS",
    mta_sts_turn_off_description:
      "Senders stop requiring encrypted connections after their cached policy expires.",
    mta_sts_turn_off_title: "Turn off MTA-STS?",
    mta_sts_turn_off_body:
      "Aster serves a policy with mode none for 8 days so senders update their cached copy, and then stops serving it. After that, you can remove the DNS records.",
    mta_sts_turn_off_confirm: "Turn off",
    mta_sts_check_again: "Check again",
    mta_sts_checking: "Checking",
    mta_sts_last_checked: "Last checked {date}",
    mta_sts_plan_feature: "Hosted MTA-STS",
    mta_sts_plan_feature_description:
      "Aster hosts an MTA-STS policy for your custom domains, so senders deliver mail to you only over encrypted connections.",
    bimi_turn_off: "Turn off",
    bimi_turn_off_body:
      "Your logo stops being hosted right away and inboxes show a default icon instead.",
    bimi_turn_off_confirm: "Turn off",
    bimi_turn_off_description: "Stop showing your logo in inboxes.",
    bimi_turn_off_remove_record:
      "Remove the default._bimi TXT record from your DNS provider.",
    bimi_turn_off_title: "Turn off brand logo?",
    bimi_uploading: "Uploading",
    bimi_verified_mark_note:
      "Some inboxes only show brand logos for domains with a verified mark certificate.",
    catch_all_description: "Receive emails sent to any address at this domain",
    set_host_root:
      "Set the host to @. Don't enter your domain name, because your provider adds it automatically.",
    use_exact_host:
      "Use the exact host/name shown below (includes the selector prefix)",
    verification_description:
      "Prove you own this domain by adding a TXT record. This is required before any other records will be checked.",
    mx_description:
      "Route incoming emails to Aster\u2019s mail servers. Without this record, you cannot receive emails on your custom domain.",
    spf_description:
      "Authorize Aster to send emails on behalf of your domain. This prevents your emails from being marked as spam.",
    dkim_description:
      "Add a cryptographic signature to verify emails sent from your domain are authentic and haven\u2019t been tampered with.",
    dmarc_description:
      "Define how receiving servers should handle emails that fail SPF or DKIM checks. This protects your domain from being spoofed.",
    verification_help:
      'Most registrars have a DNS or Zone Editor section. Look for options like "Add Record" or "Manage DNS". Select TXT as the record type.',
    mx_help:
      "MX records tell other mail servers where to deliver email for your domain. The priority number sets the order in which servers are tried, with lower numbers first.",
    spf_help:
      "SPF records are TXT records that specify which mail servers are authorized to send email for your domain. Only one SPF record should exist per domain.",
    dkim_help:
      "DKIM uses Ed25519 cryptographic signatures. Each email sent through Aster will be signed with a private key, and receiving servers verify the signature using this public key in your DNS.",
    dmarc_help:
      'DMARC builds on SPF and DKIM to give you control over how unauthenticated emails are handled. The "quarantine" policy tells receivers to flag suspicious emails as spam.',
    host_required: "Enter the {{label}} host.",
    host_invalid_characters:
      "The {{label}} server name contains invalid characters. Enter the hostname on its own, like mail.example.com.",
    host_private_address:
      "Enter a public mail server, not a local or private address. Use the public hostname your provider gave you.",
    incoming_server_invalid:
      "This isn't a valid server address. Enter the hostname on its own, like imap.example.com.",
    incoming_port_error: "Enter a port number between 1 and 65535.",
    incoming_mail_server: "Incoming mail server",
    smtp_server: "SMTP server",
    smtp_server_required: "Enter the SMTP server host.",
    smtp_server_invalid:
      "This isn't a valid outgoing server. Enter the hostname on its own, like smtp.example.com.",
    smtp_private_address_error:
      "Enter a public mail server, not a local or private address. Use the public hostname your provider gave you.",
    smtp_port_error: "Enter a port number between 1 and 65535.",
    smtp_username_required: "Enter the SMTP username.",
    smtp_password_required: "Enter the SMTP password.",
    label_color_invalid:
      "This color isn't available. Choose one from the palette.",
    smtp_test_failed:
      "The outgoing server test failed. Check the server, port, and password below.",
    deleted_emails_count: "Deleted {{count}} email(s)",
    edit_external_account_description:
      "Update your external account settings. To change your credentials, enter them again.",
    add_external_account_description:
      "Connect an external POP3 or IMAP account to import emails.",
    account_info: "Account info",
    incoming_mail: "Incoming mail",
    protocol: "Protocol",
    server_host: "Server host",
    port: "Port",
    username: "Username",
    use_tls: "Use TLS",
    outgoing_mail_smtp: "Outgoing mail (SMTP)",
    same_as_incoming: "Same as incoming",
    smtp_server_host: "SMTP server host",
    smtp_username: "SMTP username",
    smtp_password: "SMTP password",
    label: "Label",
    label_name: "Label name",
    label_color: "Label color",
    label_name_placeholder: "e.g., Work mail",
    sync_settings: "Sync settings",
    sync_frequency: "Sync frequency",
    imap_folders: "IMAP folders",
    fetch_folders: "Fetch folders",
    msgs: "msgs",
    new: "new",
    showing_folders: "Showing {{shown}} of {{total}} folders",
    no_folders_found: "No folders found.",
    advanced_settings: "Advanced settings",
    tls_method: "TLS method",
    connection_timeout: "Connection timeout (seconds)",
    import_existing_mail: "Import existing mail",
    import_existing_mail_off:
      "Aster Mail imports only the mail that arrives after you add the account.",
    import_existing_mail_on:
      "Aster Mail also imports the mail that's already in the account.",
    test_connection: "Test connection",
    test_smtp: "Test SMTP",
    syncing: "Syncing...",
    syncing_progress: "Syncing ({{processed}}/{{total}})",
    fetching_emails: "Fetching emails...",
    sync_failed:
      "The sync didn't finish. Aster Mail tries again automatically, and your mail on each side is safe.",
    not_synced: "Not synced",
    sync_failed_detail:
      "The last sync at {{time}} didn't finish. Try again, or check your account password.",
    external_accounts: "External accounts",
    external_accounts_description:
      "Connect external email accounts to import and send emails from other providers.",
    add_account: "Add account",
    remove_account: "Remove account",
    no_external_accounts: "No external accounts",
    no_external_accounts_description:
      "Connect an external email account to import and send emails from other providers",
    external_account_count: "{{count}} external account(s)",
    external_account_health_summary: "Sync health",
    external_account_health_ok: "Healthy",
    external_account_health_failing: "Failing",
    external_account_health_reauth: "Sign-in needed",
    email_count: "{{count}} email(s)",
    purge_confirm_message:
      "This permanently deletes all {{count}} imported email(s) from {{email}}. This can't be undone.",
    this_account: "this account",
    storage_limit_reached: "Storage limit reached",
    auto_forward_title: "Auto-forward",
    forwarding_conditions_newer:
      "This rule uses filters that this version of the app doesn't support. To change the filters, refresh or update the app.",
    forwarding_conditions_unreadable:
      "These conditions can't be read, so this rule doesn't forward mail. Edit or remove the rule.",
    forwarding_unreadable_badge: "Not forwarding",
    forwarding_addresses_changed:
      "This rule also forwards to addresses that aren't shown here. Refresh, and then edit the rule again.",
    forwarding_failed_badge: "Not delivering",
    forwarding_failed_encryption:
      "Require encryption is turned on, but {{ address }} has no PGP key, so messages are not forwarded. Turn off Require encryption in the encryption settings, or add the recipient's public key.",
    forwarding_failed_generic:
      "The last forward to {{ address }} failed: {{ error }}",
    forwarding_failed_count: "Messages not forwarded: {{ count }}",
    forwarding_pending_verification: "Pending verification",
    resend_verification_email: "Resend verification email",
    forwarding_awaiting_verification:
      "Enter the code sent to {{ addresses }} to start forwarding.",
    forwarding_verification_sent:
      "Verification email sent to {{ address }}. Forwarding starts once it is confirmed.",
    forwarding_verification_resent:
      "Verification email resent to {{ address }}",
    forwarding_confirmed_success:
      "Destination verified. Forwarding is now active.",
    forwarding_confirmed_failed:
      "That verification link is invalid or has expired. Send a new one from the rule.",
    forwarding_enter_code: "Confirmation code for {{ address }}",
    forwarding_code_placeholder: "8-digit code",
    forwarding_confirm_code: "Confirm",
    forwarding_resend_code: "Resend code",
    forwarding_code_confirmed:
      "{{ address }} is confirmed. Forwarding to it is now active.",
    forwarding_code_invalid:
      "That code is incorrect. Check the confirmation email and try again.",
    forwarding_code_expired:
      "This code has expired. Resend the confirmation email to get a new code.",
    forwarding_code_attempts_exhausted:
      "Too many incorrect codes. Resend the confirmation email to get a new code.",
    forwarding_send_failed:
      "The confirmation email to {{ address }} couldn't be sent. Resend it to try again.",
    forwarding_send_rejected:
      "The mail server for {{ address }} rejected the confirmation email. Check the address, then resend it.",
    auto_forward_description:
      "Automatically forward incoming emails to other addresses based on conditions. Aster's servers check incoming emails as they arrive, and conditions can include the message text and attachment details. This check doesn't store or log the content of your emails, and it can't read the content of end-to-end encrypted emails.",
    add_rule: "Add rule",
    edit_forwarding_rule: "Edit forwarding rule",
    create_forwarding_rule: "Create forwarding rule",
    no_forwarding_rules: "No forwarding rules",
    create_rule_description:
      "Create a rule to automatically forward your emails to other addresses",
    try_different_search: "Try a different search term",
    allowlist_title: "Allowlist",
    allowlist_description:
      "Emails from allowed senders will never be marked as spam.",
    add_to_allowlist: "Add to allowlist",
    allowlist_popup_description:
      "Emails from this sender or domain will never be marked as spam and will always reach your inbox.",
    entire_domain: "Entire domain",
    unreadable_entry_title: "Unreadable entry",
    unreadable_entry_hint:
      "This device can't read this entry. It still applies until you delete it.",
    unreadable_entries_notice:
      "Some entries can't be read on this device, so they aren't shown here.",
    external_accounts_limit_reached:
      "You can connect up to {{count}} accounts. To add another, remove one first.",
    ext_v2_smtp_verify_failed:
      "The SMTP server rejected the sign-in. Check the server, port, username, and password, and try again.",
    ext_v2_send_only_credentials_invalid:
      "Some of the sending details are not valid. Check each field and try again.",
    ext_v2_mode_invalid: "This account type is not supported.",
    ext_v2_mode_unavailable:
      "This account type is not available for your account.",
    ext_v2_from_not_verified:
      "You can send from this account only with its verified address.",
    ext_v2_account_paused_send:
      "This account is paused, so you cannot send from it. To resume it, upgrade your plan or remove another account.",
    ext_v2_account_changed:
      "This account changed while you were editing it. Reload the page and try again.",
    ext_v2_test_throttled:
      "Too many connection tests. Wait a few minutes and try again.",
    ext_v2_send_only_limit_reached:
      "You have reached your plan's limit for send-only accounts.",
    ext_v2_sync_limit_reached:
      "You have reached your plan's limit for synced accounts.",
    ext_v2_protocol_tooltip_smtp: "Sends through the account's SMTP server",
    ext_v2_send_only_badge: "Send only",
    ext_v2_send_only_tooltip:
      "Aster Mail sends from this address but does not fetch its mail.",
    ext_v2_plan_paused_badge: "Paused",
    ext_v2_plan_paused_tooltip:
      "This account is over your plan's limit, so it is paused. To resume it, upgrade your plan.",
    ext_v2_sync_limit_footer:
      "You have reached the limit for synced accounts. You can still add send-only accounts.",
    ext_v2_send_only_limit_footer:
      "You have reached the limit for send-only accounts. You can still add synced accounts.",
    ext_v2_mode_chooser_title: "Add an account",
    ext_v2_mode_chooser_description:
      "Choose how Aster Mail works with this account.",
    ext_v2_mode_sync_title: "Sync mail",
    ext_v2_mode_sync_description:
      "Aster Mail fetches mail from the account and can send from it.",
    ext_v2_mode_send_only_title: "Send only",
    ext_v2_mode_send_only_description:
      "Send from the address through its SMTP server. Aster Mail never fetches its mail.",
    ext_v2_upgrade_badge: "Upgrade",
    ext_v2_send_only_add_title: "Add a send-only account",
    ext_v2_send_only_edit_title: "Edit send-only account",
    ext_v2_send_only_description:
      "Enter the SMTP details from your email provider. Aster Mail encrypts your password and never fetches mail from this account.",
    ext_v2_from_address: "From address",
    ext_v2_from_name: "Display name",
    ext_v2_send_only_verify_note:
      "When you save, Aster Mail signs in to the SMTP server to verify these details.",
    ext_v2_send_only_verifying: "Verifying...",
    ext_v2_field_host_invalid: "Enter a valid SMTP server name.",
    ext_v2_field_port_invalid: "Use port 465, 587, or 2525.",
    ext_v2_field_username_invalid: "Enter a valid username.",
    ext_v2_field_password_invalid: "Enter a valid password.",
    ext_v2_field_from_address_invalid: "Enter a valid email address.",
    ext_v2_field_from_name_invalid:
      "The display name must fit on one line and use 128 characters or fewer.",
    ext_v2_usage_send_only_accounts: "Send-only accounts",
    ext_v2_oauth_limit_reason:
      "You have reached your plan's limit for external accounts.",
    ext_v2_upgrade_send_only_note: "Upgrade to add more send-only accounts.",
    ext_v2_plan_free_import: "1, one-way",
    ext_v2_plan_tip_external_accounts:
      "Bring mail from your other email accounts into Aster Mail over IMAP or POP3. On the Free plan, Aster Mail imports mail from one account one way.",
    ext_v2_plan_f_send_only_accounts: "Send-only accounts",
    ext_v2_plan_tip_send_only_accounts:
      "Send from another address through its SMTP server. Aster Mail never fetches mail from these accounts.",
    ext_v2_plan_f_two_way_sync: "Two-way sync",
    ext_v2_plan_tip_two_way_sync:
      "When you read, star, move, or delete mail in Aster Mail, the same change happens in the other account.",
    ext_v2_plan_f_instant_sync: "Instant sync",
    ext_v2_plan_tip_instant_sync:
      "New mail from your other accounts arrives as soon as it is delivered, not on a schedule.",
    ext_v2_plan_f_source_cleanup: "Delete from source",
    ext_v2_plan_tip_source_cleanup:
      "After mail is safely in Aster Mail, remove older copies from the other account.",
    ext_v2_plan_f_catch_all_send: "Send from any catch-all address",
    ext_v2_plan_tip_catch_all_send:
      "Send and reply from any address at a custom domain that has catch-all turned on.",
    ext_v2_plan_f_custom_domain_primary: "Custom domain as primary address",
    ext_v2_plan_tip_custom_domain_primary:
      "Make an address at your own domain the primary address of your account.",
    ext_v2_plan_feat_external_accounts:
      "{{value}} external accounts with two-way sync",
    ext_v2_plan_desc_external_accounts:
      "Two-way sync, instant delivery, and cleanup of old mail at the source",
    ext_v2_plan_synced_accounts_suffix: "external accounts with two-way sync",
    ext_v2_rule_field_source: "Received through",
    ext_v2_rule_source_aster: "Aster address",
    ext_v2_notify_sources_title: "Sources",
    ext_v2_notify_sources_description:
      "Choose which sources notify you about new mail.",
    ext_v2_notify_source_all: "All new mail",
    ext_v2_notify_source_none: "None",
    ext_v2_notify_source_save_failed:
      "Your notification setting was not saved. Try again.",
    ext_v2_source_removed: "Removed source",
    ext_v2_source_device: "Device import",
    ext_v2_source_forwarding: "Forwarded mail",
    ext_v2_protocol_tooltip_oauth:
      "Connected by signing in with your provider. Aster Mail never sees your password.",
    ext_v2_all_limits_footer:
      "You have reached the limit for synced and send-only accounts. To add another, remove one or upgrade your plan.",
    ext_v2_usage_synced_accounts: "Synced accounts",
    ext_v2_usage_over_limit_note:
      "Accounts over your plan's limit are paused. To resume them, upgrade your plan or remove an account.",
    ext_v2_label_description:
      "Aster Mail adds this label to mail from this account.",
    ext_v2_folders_inbox_note:
      "Inbox always syncs. Choose any other folders you want to sync too.",
    ext_v2_tls_description: "Encrypt the connection to the server.",
    ext_v2_smtp_same_description:
      "Sign in to the outgoing server with your incoming mail username and password.",
    ext_v2_folders_selected: "{{selected}} of {{total}} selected",
    ext_v2_sync_frequency_description:
      "How often Aster Mail checks this account for new mail.",
    ext_v2_advanced_description: "Encryption method and connection timeout.",
    ext_v2_tls_method_description:
      "How the connection to the server is encrypted.",
    ext_v2_timeout_description:
      "Seconds to wait for the server before the connection fails.",
    ext_v2_two_way_needs_imap:
      "Two-way sync works with IMAP and signed-in accounts only.",
    ext_v2_two_way_unverified:
      "To turn on two-way sync, test the connection to this account first.",
    ext_v2_two_way_needs_folders:
      "To turn on two-way sync, choose the folders to sync first.",
    ext_v2_cleanup_needs_two_way:
      "To clean up mail on the server, turn on two-way sync first.",
    ext_v2_two_way_title: "Two-way sync",
    ext_v2_two_way_label: "Send changes back to this account",
    ext_v2_two_way_description:
      "When you read, flag, move, or delete mail in Aster, the same change happens in {{email}}.",
    ext_v2_two_way_on: "Two-way sync is on.",
    ext_v2_two_way_off: "Two-way sync is off.",
    ext_v2_two_way_confirm_title: "Turn on two-way sync?",
    ext_v2_two_way_confirm_message:
      "When you read, flag, move, or delete mail in Aster, the same change happens in {{email}}. Messages you delete in Aster also move to Trash in {{email}}.",
    ext_v2_two_way_confirm_action: "Turn on",
    ext_v2_two_way_matching:
      "Aster is matching existing mail with {{email}}. {{count}} messages matched so far.",
    ext_v2_two_way_pending: "{{count}} changes are waiting to sync.",
    ext_v2_two_way_failing:
      "{{count}} changes didn't reach {{email}}. Aster tries again automatically.",
    ext_v2_two_way_up_to_date: "All changes are in sync.",
    ext_v2_two_way_paused_no_trash:
      "Two-way sync is paused because Aster can't find a Trash folder in {{email}}.",
    ext_v2_cleanup_title: "Server cleanup",
    ext_v2_cleanup_description:
      "Moves older mail to Trash in {{email}} after Aster stores it. Flagged mail stays where it is.",
    ext_v2_cleanup_label: "Move mail to Trash after",
    ext_v2_cleanup_never: "Never",
    ext_v2_cleanup_days: "{{count}} days",
    ext_v2_cleanup_review_title: "Review the first cleanup",
    ext_v2_cleanup_review_description:
      "Before Aster moves anything, check what the first cleanup includes.",
    ext_v2_cleanup_preview: "Review",
    ext_v2_cleanup_summary_count:
      "{{count}} messages move to Trash in {{email}}.",
    ext_v2_cleanup_summary_none:
      "No messages are old enough to move yet. Cleanup runs once they are.",
    ext_v2_cleanup_summary_oldest: "Oldest message: {{date}}",
    ext_v2_cleanup_summary_folders: "Folders: {{folders}}",
    ext_v2_cleanup_skipped_flagged:
      "{{count}} flagged messages stay where they are.",
    ext_v2_cleanup_skipped_no_id:
      "{{count}} messages stay where they are because Aster can't match them reliably.",
    ext_v2_cleanup_confirm: "Turn on cleanup",
    ext_v2_cleanup_active:
      "Mail older than {{count}} days moves to Trash in {{email}} after Aster stores it.",
    ext_v2_cleanup_confirmed: "Server cleanup is on.",
    ext_v2_cleanup_saved: "Cleanup setting saved.",
    ext_v2_cleanup_paused_plan:
      "Cleanup is paused because your plan doesn't include it.",
    ext_v2_cleanup_paused_no_trash:
      "Cleanup is paused because Aster can't find a Trash folder in {{email}}.",
    ext_v2_cleanup_history: "Cleanup history",
    ext_v2_cleanup_history_empty: "No cleanups have run yet.",
    ext_v2_cleanup_run_moved: "Moved {{moved}} of {{eligible}} messages",
    ext_v2_cleanup_run_skipped: "{{count}} skipped",
    ext_v2_cleanup_run_in_progress: "In progress",
    ext_v2_forwarding_title: "Forwarding address",
    ext_v2_forwarding_description:
      "Receive mail from {{email}} without sharing its password. Mail sent to this address gets the {{label}} label.",
    ext_v2_forwarding_step_copy: "Copy the address above.",
    ext_v2_forwarding_step_add:
      "In the settings for {{email}}, forward mail to this address.",
    ext_v2_forwarding_step_confirm:
      "If {{email}} sends a confirmation message, it arrives in Aster with the {{label}} label.",
    ext_v2_forwarding_create: "Create address",
    ext_v2_forwarding_created: "Forwarding address created.",
    ext_v2_forwarding_last_received: "Last message received {{date}}",
    ext_v2_forwarding_never_received: "No mail received yet",
    ext_v2_forwarding_hidden:
      "This address can't be shown on this device. Replace it to get a new one.",
    ext_v2_forwarding_replace: "Replace",
    ext_v2_forwarding_replace_title: "Replace forwarding address?",
    ext_v2_forwarding_replace_message:
      "Aster creates a new address and stops accepting mail at the old one. Update the forwarding setting in {{email}} afterward.",
    ext_v2_forwarding_replaced: "Forwarding address replaced.",
    ext_v2_forwarding_remove: "Remove",
    ext_v2_forwarding_remove_title: "Remove forwarding address?",
    ext_v2_forwarding_remove_message:
      "Aster stops accepting mail at this address. Mail you already received stays in Aster.",
    ext_v2_forwarding_removed: "Forwarding address removed.",
    ext_v2_forwarding_limit:
      "You've reached your plan's limit for forwarding addresses.",
    no_allowed_senders: "No allowed senders",
    failed_to_load_allowlist: "Couldn't load your allowlist. Try again.",
    failed_to_load_blocklist: "Couldn't load your blocklist. Try again.",
    add_senders_allowlist_hint:
      "Add senders or domains to ensure their emails always reach your inbox",
    allow_sender: "Allow sender",
    sender_added_to_allowlist: "Sender added to allowlist",
    allowed_senders_count: "{{count}} allowed sender(s)",
    added_on_date: "Added {{date}}",
    enter_domain_placeholder: "Enter domain (e.g., company.com)",
    enter_email_placeholder: "Enter email address...",
    remove_count: "Remove ({{count}})",
    select_import_source: "Select where your emails are coming from",
    back_to_providers: "\u2190 Back to providers",
    drop_files_here: "Drop files here",
    drag_drop_files: "Drag and drop your files here",
    supported_import_formats: "Supports MBOX, EML, CSV, and PST files",
    import_file_attachments_note:
      "On paid plans, file imports bring in your messages with their attachments. On the free plan, file imports bring in your messages without attachments.",
    browse_files: "Browse files",
    browse_folder: "Select folder",
    importing_emails_progress: "Importing emails...",
    emails_of_total: "{{current}} of {{total}} emails",
    cancel_import: "Cancel import",
    emails_imported_count: "{{count}} emails imported",
    emails_imported_count_one: "{{count}} email imported",
    duplicates_skipped: "{{count}} duplicates skipped",
    duplicates_skipped_one: "{{count}} duplicate skipped",
    import_attachments_filled:
      "Added attachments to {{count}} messages you imported before",
    import_attachments_filled_one:
      "Added attachments to {{count}} message you imported before",
    import_attachment_daily_limit:
      "You reached today's limit for imported attachments, so some messages came in without them. To add them, import the same file again tomorrow.",
    import_review_attachments_free:
      "{{count}} messages have attachments. On the free plan, these messages come in without their attachments. To keep the attachments, upgrade before you import.",
    import_review_attachments_free_one:
      "{{count}} message has attachments. On the free plan, it comes in without its attachments. To keep the attachments, upgrade before you import.",
    import_attachments_skipped_free:
      "{{count}} messages came in without their attachments because file imports on the free plan don't include attachments. To add them, upgrade, and then import the same files again. Your messages aren't duplicated.",
    import_attachments_skipped_free_one:
      "{{count}} message came in without its attachments because file imports on the free plan don't include attachments. To add them, upgrade, and then import the same files again. Your messages aren't duplicated.",
    import_attachments_skipped_retry:
      "{{count}} messages came in without their attachments. To add them, import the same files again later. Your messages aren't duplicated.",
    import_attachments_skipped_retry_one:
      "{{count}} message came in without its attachments. To add them, import the same files again later. Your messages aren't duplicated.",
    import_review_ready: "{{count}} emails are ready to import.",
    import_review_ready_one: "{{count}} email is ready to import.",
    import_review_trash_found:
      "{{count}} of them were in Trash in your old account. Choose where to put them.",
    import_review_trash_found_one:
      "{{count}} of them was in Trash in your old account. Choose where to put it.",
    import_review_trash_label: "Messages from trash",
    import_trash_mode_archive: "Move to archive",
    import_trash_mode_archive_hint:
      "Keeps them out of your inbox without deleting them.",
    import_trash_mode_trash: "Keep in trash",
    import_trash_mode_trash_hint:
      "Aster permanently deletes messages in Trash after 30 days.",
    import_trash_mode_skip: "Don't import them",
    import_trash_mode_skip_hint: "Leaves them out of this import.",
    import_review_spam_note:
      "{{count}} emails from Spam go to your Spam folder.",
    import_review_spam_note_one:
      "{{count}} email from Spam goes to your Spam folder.",
    import_review_start: "Start import",
    import_trash_archived:
      "{{count}} emails from your old Trash are in Archive",
    import_trash_archived_one:
      "{{count}} email from your old Trash is in Archive",
    import_trash_kept:
      "{{count}} emails are in Trash and are permanently deleted after 30 days",
    import_trash_kept_one:
      "{{count}} email is in Trash and is permanently deleted after 30 days",
    import_trash_skipped: "{{count}} emails from your old Trash skipped",
    import_trash_skipped_one: "{{count}} email from your old Trash skipped",
    import_drafts_chats_skipped: "{{count}} drafts and chats skipped",
    import_drafts_chats_skipped_one: "{{count}} draft or chat skipped",
    import_invalid_skipped:
      "{{count}} messages with no sender or content skipped",
    import_invalid_skipped_one:
      "{{count}} message with no sender or content skipped",
    import_too_large_skipped:
      "{{count}} emails are over the {{limit}} MB limit and weren't imported",
    import_too_large_skipped_one:
      "{{count}} email is over the {{limit}} MB limit and wasn't imported",
    import_folder_hint:
      "Can't find some emails? Check your Spam and Sent folders - imported emails may be sorted there based on their content.",
    n_failed_count: "{{count}} failed",
    import_failure_read_failed: "{{count}} could not be read from the file",
    import_failure_prepare_failed: "{{count}} could not be prepared for import",
    import_failure_server_rejected: "{{count}} were not accepted by the server",
    import_failure_upload_failed:
      "{{count}} could not be uploaded. Check your connection.",
    import_reason_too_large: "Too large to import",
    import_reason_unreadable_encoding: "The text encoding could not be read",
    import_reason_missing_sender: "No sender address",
    import_reason_empty_message: "No subject, body, or attachments",
    import_reason_unsupported_file: "Not an email file",
    import_reason_unrecognized_format: "File format not recognized",
    import_reason_no_messages: "No messages found in the file",
    import_reason_parse_failed: "Could not be read as an email",
    import_reason_read_failed: "The file could not be opened",
    import_reason_duplicate: "Already in your mailbox",
    import_reason_draft_skipped: "Draft or chat, not imported",
    import_reason_trash_skipped: "In Trash, not imported",
    import_reason_encryption_failed: "Could not be encrypted",
    import_reason_upload_failed: "Upload failed",
    import_reason_server_rejected: "Rejected by the server",
    import_reason_unconfirmed: "Upload not confirmed. Import the file again.",
    import_reason_storage_full: "Your storage is full",
    import_reason_cancelled: "Import canceled",
    import_skipped_list_title: "Not imported ({{count}})",
    import_download_report: "Download list",
    import_report_file: "File",
    import_report_message: "Message",
    import_report_reason: "Reason",
    import_report_message_number: "Message {{number}}",
    import_retry_failed: "Retry failed",
    import_folders_skipped:
      "{{count}} folder couldn't be created, so its messages are in your inbox.",
    import_folders_skipped_one:
      "{{count}} folder couldn't be created, so its messages are in your inbox.",
    import_folders_skipped_other:
      "{{count}} folders couldn't be created, so their messages are in your inbox.",
    import_folders_skipped_plural:
      "{{count}} folders couldn't be created, so their messages are in your inbox.",
    import_labels_created: "{{count}} labels created",
    import_labels_created_one: "{{count}} label created",
    import_labels_skipped:
      "{{count}} labels couldn't be created, so their messages are imported without them.",
    import_labels_skipped_one:
      "{{count}} label couldn't be created, so its messages are imported without it.",
    storage_quota_reached:
      "Your storage is full. To make room for more imports, upgrade your plan or delete some emails.",
    no_emails_in_file:
      "No emails found in the selected files. Make sure each file is in a supported format (MBOX, EML, CSV, or PST).",
    import_failed:
      "The import didn't finish. Try again. Your existing data is unchanged.",
    failed_to_parse_file: "Couldn't read this file. Try a different file.",
    plan_storage_value: "{{value}} storage",
    plan_aliases_count: "{{count}} aliases",
    plan_domains_count: "{{count}} domain(s)",
    forwarding_rules_count: "{{count}} forwarding rule(s)",
    keeps_copy: "Keeps copy",
    vacation_reply_title: "Vacation reply",
    vacation_reply_description:
      "Set up an automatic reply for incoming emails when you're away. It uses only sender and recipient metadata and doesn't access email content.",
    vacation_reply_subject: "Subject",
    vacation_reply_body: "Message",
    vacation_reply_start_date: "Start date",
    vacation_reply_end_date: "End date",
    vacation_reply_external_only: "Only reply to external senders",
    vacation_reply_enabled: "Vacation reply active",
    vacation_reply_disabled: "Vacation reply paused",
    vacation_reply_save: "Save",
    vacation_reply_delete: "Delete",
    vacation_reply_delete_title: "Delete vacation reply?",
    vacation_reply_delete_message:
      "Your vacation reply and its schedule are removed.",
    delete_forwarding_rule_title: "Remove forwarding rule?",
    delete_forwarding_rule_message:
      "Mail that matches this rule stops being forwarded.",
    vacation_reply_empty: "No vacation reply configured",
    vacation_reply_saved: "Vacation reply saved",
    vacation_reply_deleted: "Vacation reply deleted",
    vacation_reply_edit: "Edit vacation reply",
    vacation_reply_setup: "Set up vacation reply",
    vacation_reply_toggled_on: "Vacation reply turned on",
    vacation_reply_toggled_off: "Vacation reply turned off",
    blocked_senders_title: "Blocked senders",
    blocked_senders_description:
      "Emails from blocked senders are automatically filtered from your inbox.",
    block_sender_popup_description:
      "Emails from this sender will be automatically filtered from your inbox.",
    no_blocked_senders: "No blocked senders",
    block_senders_hint:
      "Block senders from the profile menu to filter their emails from your inbox",
    blocked_senders_count: "{{count}} blocked sender(s)",
    blocked_date: "Blocked {{date}}",
    block_dialog_title_sender: "Block {{sender}}?",
    block_dialog_title_domain: "Block {{domain}}?",
    block_mode_block: "Block completely",
    block_mode_block_description:
      "Messages from this sender aren't delivered. They don't appear in any folder, including Spam.",
    block_mode_spam: "Send to Spam",
    block_mode_spam_description:
      "Messages from this sender go to your Spam folder.",
    block_move_existing:
      "Also move existing messages from this sender to Trash",
    block_move_existing_count:
      "Also move {{count}} existing messages from this sender to Trash",
    block_move_existing_count_one:
      "Also move {{count}} existing message from this sender to Trash",
    block_restore_hint_days:
      "You can restore them from Trash for {{count}} days.",
    block_restore_hint_days_one:
      "You can restore them from Trash for {{count}} day.",
    block_restore_hint: "You can restore them from Trash.",
    block_also_report: "Also report as spam",
    blocked_senders_mode_description:
      "Mail from blocked senders and domains isn't delivered to you, or goes to Spam, depending on the option you choose for each one. Blocking a domain also blocks its subdomains.",
    block_default_mode: "Default for new blocks",
    blocked_mode_block_label: "Blocked completely",
    blocked_mode_spam_label: "Sent to Spam",
    block_mode_label: "Block option",
    unblock_new_mail_only: "Unblocking affects new mail only.",
    block_moved_to_trash: "Moved {{count}} messages to Trash",
    block_moved_to_trash_one: "Moved {{count}} message to Trash",
    block_move_partial:
      "Some existing messages couldn't be moved to Trash. Try again later.",
    block_system_sender_refused: "You can't block Aster system messages.",
    block_mode_updated: "Block option updated",
    snooze_description:
      "Snooze unwanted subscriptions. Aster filters snoozed senders out of your inbox automatically.",
    active_count: "Active ({{count}})",
    snoozed_count: "Snoozed ({{count}})",
    snooze_count: "Snooze ({{count}})",
    scan_inbox: "Scan inbox",
    scanning_progress: "Scanning ({{processed}}/{{total}})",
    no_snoozed_senders: "No snoozed senders",
    no_subscriptions_detected: "No subscriptions detected",
    delete_selected_subscriptions: "Delete ({{count}})",
    delete_subscriptions_title: "Delete {{count}} subscriptions?",
    delete_subscriptions_title_one: "Delete {{count}} subscription?",
    delete_subscriptions_body:
      "You can't restore deleted entries. If a sender emails you again, it appears in this list again.",
    bulk_unsubscribe_pages_note:
      "Senders that use a website are listed next, so you can finish them one at a time.",
    bulk_unsubscribe_position: "{{current}} of {{total}}",
    bulk_unsubscribe_pages_title: "Finish on each website",
    bulk_unsubscribe_pages_body:
      "These senders don't accept automatic requests. Open the page, unsubscribe there, and then mark it as done.",
    bulk_unsubscribe_mark_done: "Mark as done",
    bulk_unsubscribe_summary_title: "Unsubscribe results",
    bulk_unsubscribe_summary_automatic: "Unsubscribed automatically",
    bulk_unsubscribe_summary_website: "Unsubscribed on the website",
    bulk_unsubscribe_summary_skipped: "Skipped",
    bulk_unsubscribe_summary_failed: "Couldn't unsubscribe",
    bulk_unsubscribe_summary_note:
      "Senders you skipped or couldn't unsubscribe from stay in your Active list.",
    subscriptions_deleted: "Deleted {{count}} subscriptions",
    subscriptions_deleted_one: "Deleted {{count}} subscription",
    delete_subscriptions_failed:
      "Couldn't delete the selected subscriptions. Try again.",
    snoozed_appear_here: "Senders you snooze appear here",
    scan_inbox_description:
      "To detect newsletters and marketing emails, click Scan inbox",
    emails_count: "{{count}} emails",
    newsletter: "Newsletter",
    social: "Social",
    transactional: "Transactional",
    other: "Other",
    email_signature_title: "Email signature",
    email_signature_description:
      "Create and manage your email signatures. All signatures are end-to-end encrypted.",
    show_badges_in_signature: "Show badges in emails",
    show_badges_in_signature_description:
      "Display your badges in the signature area of outgoing emails.",
    show_signature_separator: "Signature separator",
    show_signature_separator_description:
      "Add a '--' separator line above your signature in outgoing emails.",
    show_aster_branding: "Aster Mail watermark",
    show_aster_branding_description:
      "Show 'Secured by Aster Mail' at the bottom of outgoing emails.",
    show_aster_branding_free_note:
      "Upgrade to a paid plan to remove the watermark.",
    signature_mode: "Signature mode",
    signature_off: "Off",
    signature_auto: "Auto",
    signature_manual: "Manual",
    signature_off_description: "Signatures aren't added to your emails.",
    signature_auto_description:
      "Your default signature is added to new emails automatically.",
    signature_manual_description:
      "You can insert a signature manually when you write an email.",
    your_signatures: "Your signatures ({{count}})",
    add_signature: "Add signature",
    signature_name: "Signature name",
    signature_name_placeholder: "e.g., Work, Personal, Formal",
    signature_content: "Signature content",
    signature_content_placeholder: "Best regards,\nYour Name\nyour@email.com",
    signature_name_required: "Enter a name for this signature.",
    signature_content_required: "Add some content for this signature.",
    signature_image_too_large:
      "This image is too large to add to your signature. Choose a smaller image.",
    signature_too_large:
      "Your signature is too large to save. Remove an image or shorten the text.",
    signature_image_invalid:
      "Only PNG, JPEG, GIF, and WebP images can be added.",
    signature_image_failed: "Couldn't add that image. Try a different file.",
    signature_divider_limit:
      "A signature can include up to {{count}} dividers.",
    plain_text_hint: "Plain text only. Use line breaks for formatting.",
    update_signature: "Update signature",
    create_signature: "Create signature",
    no_signatures_yet: "No signatures yet",
    no_signatures_description:
      "Create your first signature to personalize your emails.",
    default_badge: "Default",
    signature_placement: "Signature placement",
    signature_placement_description:
      "Choose where your signature appears in replies",
    below_quoted_text: "Below quoted text",
    below_quoted_description: "Signature appears after the quoted message",
    above_quoted_text: "Above quoted text",
    above_quoted_description: "Signature appears before the quoted message",
    signature_other_addresses: "All other addresses",
    signature_used_for_other: "Used for all other addresses",
    signature_used_by: "Used by {{addresses}}",
    signature_used_by_name: "Used by {{name}}",
    signature_not_used: "Not used automatically",
    signature_default_help: "To change this, turn it on for another signature",
    signature_primary_address: "Primary address",
    signature_address_off: "Turned off",
    signature_moves_from: "Moves here from {{name}} when you save",
    signature_duplicate: "Duplicate",
    signature_copy_name: "{{name}} (copy)",
    signature_stays_in_list: "Its signature stays in your list.",
    signatures_stay_with_addresses: "Signatures stay with the same email addresses.",
    address_change_effect_alias_body_keeps_signatures: "Any rules, forwarding, and reverse aliases you set up for this alias are removed. Mail sent to the address keeps arriving, now as your primary address.",
    signature_alias: "Apply to",
    signature_placement_inherit: "Use global setting",
    signature_alias_conflict_error:
      "Another signature already uses this alias. Choose a different alias.",
    email_templates_title: "Email templates",
    email_templates_description:
      "Create and manage reusable email templates. All templates are end-to-end encrypted.",
    your_templates: "Your templates ({{count}})",
    add_template: "Add template",
    template_name: "Template name",
    template_name_placeholder: "e.g., Meeting Request",
    category: "Category",
    category_placeholder: "e.g., Work, Personal",
    template_content: "Template content",
    template_content_placeholder:
      "Hi [Name],\n\nI would like to schedule a meeting...\n\nBest regards",
    placeholders_hint:
      "Use placeholders like [Name] and [Date] to customize each email.",
    update_template: "Update template",
    create_template: "Create template",
    no_templates_yet: "No templates yet",
    no_templates_description:
      "Create your first template to speed up email composition.",
    spam_filtering_title: "Spam filtering",
    spam_filtering_description: "Configure how spam is detected and managed.",
    spam_filter_enabled: "Turn on spam filtering",
    spam_filter_enabled_description:
      "Automatically detect and filter spam into your spam folder. Turn this off if you prefer to manage spam manually.",
    spam_settings_load_failed:
      "Your spam settings did not load, so these values might not match your account.",
    dev_mode_needs_unlock: "Unlock your vault to change developer mode.",
    translate_languages_keep_one: "Keep at least one language for translation.",
    spam_sensitivity: "Spam sensitivity",
    spam_sensitivity_description:
      "Control how aggressively the spam filter catches suspicious emails.",
    auto_delete_spam_after: "Auto-delete spam after",
    auto_delete_trash_after: "Auto-delete trash after",
    auto_delete_trash_description:
      "Messages are permanently deleted this long after you move them to Trash.",
    auto_delete_spam_description:
      "Spam emails older than this will be permanently deleted.",
    spam_delete_hint: "Spam emails older than this will be permanently deleted",
    save_changes: "Save changes",
    spam_low: "Low",
    spam_low_description: "Only obvious spam is filtered",
    spam_medium: "Medium",
    spam_medium_description: "Balanced filtering",
    spam_high: "High",
    spam_high_description:
      "Aggressive filtering, may catch some legitimate emails",
    retention_7_days: "7 days",
    retention_14_days: "14 days",
    retention_30_days: "30 days",
    retention_60_days: "60 days",
    retention_90_days: "90 days",
    retention_days_count: "{{ days }} days",
    retention_180_days: "180 days",
    retention_365_days: "365 days",
    retention_never: "Never (keep forever)",
    import_emails_title: "Import emails",
    import_add_another: "Add another account",
    import_choose_source: "Choose a source",
    import_emails_description:
      "Bring your emails from Gmail, Outlook, or other email services. Files you upload are encrypted on your device, and mail from a connected account is encrypted by Aster's servers before it's stored.",
    import_emails_button: "Import emails",
    import_how_it_works: "How it works",
    regroup_conversations_title: "Conversations",
    regroup_conversations_label: "Regroup imported conversations",
    regroup_conversations_description:
      "If replies from imported mail appear as separate messages, Aster checks your mail again and groups each reply with its conversation.",
    regroup_conversations_button: "Regroup",
    regroup_conversations_done: "Your conversations are up to date.",
    regroup_conversations_failed:
      "Couldn't regroup your conversations. Try again in a moment.",
    import_oauth_title: "Connect an account",
    import_oauth_description:
      "Connect an account to import all of its mail, including archived mail, sent mail, and labels. Gmail connects with an app password, and Outlook connects when you sign in to your account. Large mailboxes can take a few days to finish.",
    import_labels_title: "Messages with several labels",
    import_labels_description:
      "If your other account uses labels, one message can have several. Aster puts each message in one folder and adds an Aster label for each of its labels, so you can find it under every label it had.",
    import_manual_title: "Manual import",
    import_manual_step_1:
      "Export your emails from your current provider as MBOX, EML, or PST files",
    import_manual_step_2:
      "For Gmail, use Google Takeout. For Outlook, export as PST or MBOX",
    import_manual_step_3:
      'Select your provider above and click "Manual" to upload your files',
    import_manual_step_4:
      "Your emails are encrypted on your device before being stored",
    import_oauth_button: "OAuth",
    import_manual_button: "Manual",
    import_oauth_coming_soon: "Coming soon",
    connected_accounts_title: "Connected accounts",
    connected_accounts_fallback_name: "Connected account",
    connected_accounts_none: "No connected accounts",
    connected_accounts_last_sync: "Last sync: {{ time }}",
    connected_accounts_never_synced: "Never synced",
    connected_accounts_emails: "{{ count }} emails",
    connected_accounts_emails_one: "{{ count }} email",
    connected_accounts_syncing: "Syncing...",
    connected_accounts_no_new_emails: "No new emails to sync",
    sync_progress_count: "{{ processed }} of {{ total }} emails imported",
    sync_progress_preparing: "Preparing import…",
    sync_checking_new: "Checking for new mail…",
    sync_result_imported: "{{ count }} new emails imported",
    sync_result_imported_one: "{{ count }} new email imported",
    sync_result_up_to_date: "Up to date. No new emails.",
    sync_stopped: "Sync stopped",
    purging_progress: "Deleting imported emails… {{ current }} of {{ total }}",
    purging_simple: "Deleting imported emails…",
    connected_accounts_sync_now: "Sync now",
    connected_accounts_disconnect: "Disconnect",
    disconnect_title: "Disconnect account",
    disconnect_confirm:
      "Disconnect this account? Synced emails from this account stay in your inbox unless you choose to delete them.",
    disconnect_button: "Disconnect",
    disconnect_delete_messages_label: "Also delete imported messages",
    disconnect_delete_messages_label_count:
      "Also delete its {{ count }} imported emails",
    disconnect_delete_messages_label_count_one:
      "Also delete its {{ count }} imported email",
    disconnect_success: "Account disconnected",
    disconnect_deleted_success:
      "Account disconnected, {{ count }} emails deleted",
    disconnect_deleted_success_one:
      "Account disconnected, {{ count }} email deleted",
    stop_sync_title: "Stop sync?",
    stop_sync_description:
      "Stop the sync? Emails that are already imported stay in your mailbox.",
    connected_accounts_error:
      "This linked account is having trouble syncing. Aster Mail tries again automatically.",
    connected_accounts_app_password_needed:
      "Sign-in failed. This account needs an app password, not your regular password.",
    connected_accounts_password_reauth_needed:
      "Sign-in failed. Edit the account to update the password.",
    connected_accounts_reauth_needed:
      "To keep syncing, click Reconnect and sign in again.",
    connected_accounts_reconnect: "Reconnect",
    connected_accounts_enabled: "Enabled",
    connected_accounts_disabled: "Disabled",
    oauth_import_success: "{{ provider }} account connected",
    oauth_import_error:
      "Couldn't connect your account: {{reason}}. Try again, or choose a different provider.",
    connect_modal_title: "Connect {{ provider }} to Aster",
    connect_modal_description:
      "Sign in to {{ provider }} to import your mail into Aster. Aster's servers download your messages from {{ provider }} and encrypt them before storing them.",
    connect_modal_privacy_note:
      "Aster requests only the mail access it needs to import your inbox, and never scans or sells your messages.",
    connect_provider_name_google: "Gmail",
    connect_provider_name_microsoft: "Outlook",
    connect_provider_name_yahoo: "Yahoo",
    connect_sign_in_google: "Sign in with Google",
    connect_sign_in_microsoft: "Sign in with Microsoft",
    connect_sign_in_yahoo: "Sign in with Yahoo",
    oauth_reason_provider_denied:
      "The other provider did not accept the connection. Try connecting again, or check the account with that provider.",
    oauth_reason_missing_code:
      "The sign-in did not finish on the provider's side. Try again.",
    oauth_reason_missing_state:
      "The connection request couldn't be verified. Start over and try again.",
    oauth_reason_internal_error:
      "Something went wrong on the server. Try again in a moment.",
    oauth_reason_invalid_state:
      "The connection session is no longer valid. Start over to connect again.",
    oauth_reason_expired_state:
      "The connection link expired. Start over to connect again.",
    oauth_reason_invalid_provider:
      "This provider isn't recognized. Choose a supported provider from the list.",
    oauth_reason_provider_not_configured:
      "This provider isn't set up on Aster yet. For help, contact hello@astermail.org.",
    oauth_reason_token_exchange_failed:
      "The connection didn't finish. Try again. Your other accounts are unchanged.",
    oauth_reason_encryption_error:
      "Couldn't secure the connection. Try again. If the problem continues, contact hello@astermail.org.",
    oauth_reason_account_creation_failed:
      "Couldn't finish setting up your linked account. Try again.",
    oauth_reason_email_not_found:
      "Couldn't get your email address from the provider. Try again. If it keeps failing, use the manual IMAP option instead.",
    oauth_reason_session_expired: "The sign-in session expired. Try again.",
    oauth_reason_wrong_account:
      "The connection was started from a different Aster Mail account. Sign in with that account and try again.",
    oauth_reason_unknown: "Something went wrong. Try again.",
    oauth_import_loading: "Connecting to {{ provider }}...",
    oauth_setting_up_folders: "Setting up folders...",
    oauth_folders_ready: "Folders synced",
    oauth_folders_error: "Couldn't finish setting up your folders. Try again.",
    oauth_folders_partial:
      "{{count}} folders did not finish setting up, and the rest are ready to use.",
    oauth_folders_partial_one:
      "{{count}} folder did not finish setting up, and the rest are ready to use.",
    import_stage_setting_up_folders: "Setting up folders",
    import_stage_importing_emails: "Importing emails",
    import_stage_cancel: "Cancel",
    recent_imports: "Recent imports",
    status_pending: "Pending",
    status_in_progress: "In progress",
    status_completed: "Completed",
    status_failed: "Failed",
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
    status_cancelled: "Canceled",
    status_interrupted: "Interrupted",
    import_interrupted_hint:
      "To add the rest, import the same file again. Aster Mail skips messages that are already in your mailbox.",
    import_interrupted_error:
      "This import stopped before it finished. To add the rest, import the same file again. Aster Mail skips messages that are already in your mailbox.",
    just_now: "Just now",
    source_import: "{{source}} import",
    imported_skipped: "{{imported}} imported{{skipped}}",
    export_import_settings_title: "Export & import settings",
    export_import_settings_description:
      "Back up your settings or transfer them to another account",
    export_settings: "Export settings",
    import_settings_button: "Import settings",
    invalid_settings_format:
      "This file doesn't match the expected settings format. Try a different export. Your current settings are unchanged.",
    settings_imported: "Settings imported",
    rule_name_optional: "Rule name (optional)",
    rule_name_placeholder: "e.g., Work emails, Newsletter backup...",
    conditions: "Conditions",
    value_placeholder: "Value...",
    add_condition: "Add condition",
    and_logic_hint: "Multiple conditions use AND logic, so all must match",
    forward_to: "Forward to",
    email_address_input_placeholder: "Enter email address...",
    add_another_address: "Add another address",
    keep_copy_inbox: "Keep a copy in my inbox",
    save_rule: "Save rule",
    all_emails_option: "All emails",
    from_option: "From",
    to_option: "To",
    subject_option: "Subject",
    contains_option: "contains",
    equals_option: "equals",
    starts_with_option: "starts with",
    ends_with_option: "ends with",
    matches_regex_option: "matches regex",
    account_diagnostics: "Account diagnostics",
    connection_status: "Connection status",
    imap_label: "IMAP",
    smtp_label: "SMTP",
    last_checked: "Last checked: {{time}}",
    error_details: "Error details",
    consecutive_failures: "{{count}} failures in a row",
    server_capabilities: "Server capabilities",
    tls_information: "TLS information",
    run_health_check: "Run health check",
    connection_failed: "Couldn't connect. Check your settings and try again.",
    removed_forwarding_rule: 'Removed forwarding rule "{{ name }}"',
    removed_forwarding_rules_count: "Removed {{ count }} forwarding rules",
    removed_forwarding_rules_count_one: "Removed {{ count }} forwarding rule",
    customize_toolbar: "Customize toolbar",
    customize_toolbar_description:
      "Choose which actions appear in the bottom toolbar.",
    toolbar_dots_hint: "The three-dot menu always appears with all options.",
    toolbar_section_quick_actions: "Quick actions",
    toolbar_section_organize: "Organize",
    haptic_feedback_title: "Haptic feedback",
    haptic_feedback_label: "Vibrate on important actions",
    swipe_actions: "Swipe actions",
    swipe_left: "Swipe left",
    swipe_right: "Swipe right",
    swipe_none: "None",
    swipe_toggle_read: "Mark as read or unread",
    swipe_actions_description:
      "Choose what happens when you swipe left or right on emails.",
    feature_locked: "This is part of the {{plan}} plan. Upgrade to turn it on.",
    available_on_plan: "Available on {{plan}} and above",
    vacation_reply_locked:
      "Vacation replies let you send automatic responses when you're away",
    catch_all_locked:
      "Catch-all receives emails sent to any address on your domain",
    auto_forward_locked:
      "Automatically forward incoming emails to another address",
    subscription_manager_locked:
      "Manage newsletter subscriptions and bulk unsubscribe",
    quiet_hours_locked: "Mute notifications during the hours you choose.",
    carddav_locked: "Import contacts from CardDAV-compatible services",
    contact_merge_locked: "Merge duplicate contacts",
    encrypted_export_locked: "Export your data with end-to-end encryption",
    folder_lock_locked: "Protect sensitive folders with an additional password",
    key_rotation_locked:
      "Set custom intervals for automatic encryption key rotation",
    receipt_tracking_locked:
      "Automatically extract purchase details from receipt emails",
    mail_section: "Mail",
    about: "About",
    scan_qr_code_description:
      "Scan the QR code with your authenticator app of choice",
    cant_scan_enter_manually: "Can't scan? Enter this code manually:",
    save_backup_codes_description:
      "Save these backup codes in a secure place. You can use them to access your account if you lose your authenticator device.",
    two_factor_other_devices_signed_out:
      "Aster signed you out on your other devices. To use them again, sign in and enter a code from your authenticator app.",
    copy_all_codes: "Copy codes",
    backup_codes: "Backup codes",
    regenerate_backup_codes: "Regenerate backup codes",
    regenerate_backup_codes_description:
      "Replace your remaining codes with 10 new single-use backup codes.",
    backup_codes_regenerated: "New backup codes generated",
    authenticator_or_backup_code: "Authenticator or backup code",
    disable_2fa_code_hint:
      "Enter a 6-digit authenticator code, or one of your backup codes if you no longer have your authenticator.",
    rotate_encryption_keys: "Rotate encryption keys",
    key_rotation_required: "Key rotation required",
    forward_secrecy_protection: "Forward secrecy protection",
    keys_rotated_successfully: "Keys rotated",
    encryption_keys_updated: "Your encryption keys have been updated",
    current_key_age: "Current key age",
    rotate_keys_description_manual:
      "Enter your password to rotate your encryption keys.",
    rotate_keys_description_required:
      "Your encryption keys are due for rotation. Enter your password to generate new keys.",
    rotating: "Rotating...",
    rotate_keys: "Rotate keys",
    key_rotation_prune_warning:
      "Rotating now removes your {{count}} oldest keys. You can't open mail encrypted only to those keys after this, and you can't undo it.",
    key_rotation_prune_warning_one:
      "Rotating now removes your oldest key. You can't open mail encrypted only to that key after this, and you can't undo it.",
    key_rotation_history_kept:
      "Your account keeps your previous keys, so the mail you already have stays readable.",
    bulk_unsubscribe: "Bulk unsubscribe",
    senders_unsubscribed: "{{ count }} senders unsubscribed",
    senders_unsubscribed_one: "{{ count }} sender unsubscribed",
    opened_in_browser:
      "{{ count }} archived - manual confirmation may be needed",
    could_not_unsubscribe: "{{ count }} could not be unsubscribed",
    some_messages_not_archived: "Some messages were not archived",
    unsubscribing: "Unsubscribing...",
    scanning: "Scanning...",
    all_clear: "All clear",
    no_subscriptions_found: "No subscriptions found",
    instructions_for_provider: "Instructions for {{ provider }}",
    record_not_detected:
      "Couldn't find this DNS record yet. Changes can take a few minutes to spread, so check back shortly.",
    error_tip_txt: "The TXT record needs the exact value shown above.",
    error_tip_mx:
      "The MX record needs priority 10 and should point at the mail server shown above.",
    error_tip_spf:
      "If an SPF record already exists, merge it with the one above. Two SPF records cancel each other out.",
    error_tip_dkim:
      "The signing record is long. Make sure you paste the whole value without cutting it off.",
    error_tip_dmarc:
      "Some DNS providers add your domain on their own. Enter _dmarc as the host, not _dmarc.yourdomain.com.",
    verify_all_records: "Verify all records",
    need_help_link: "Need help?",
    catch_all_enabled_toast: "Catch-all turned on",
    catch_all_disabled: "Catch-all turned off",
    rotate_dkim_key: "Rotate DKIM key",
    rotate_dkim_description:
      "Generate a new DKIM signing key. This creates a new DNS record at a new host name that you must publish at your registrar.",
    rotate_label: "Rotate",
    rotate_dkim_description_managed:
      "Generate a new DKIM signing key. Aster Mail updates the DNS record for you.",
    rotate_dkim_confirm_title: "Rotate the DKIM key?",
    rotate_dkim_confirm_managed:
      "Aster Mail creates a new DKIM key for {{domain}} and updates its DNS record for you. You don't need to change anything.",
    rotate_dkim_confirm_manual:
      "Aster Mail creates a new DKIM key for {{domain}} and signs your mail with it right away. Add the new TXT record at your DNS provider. Until you publish it, DKIM checks on the mail you send can fail.",
    dkim_rotated_auto_published:
      "DKIM key rotated. Aster Mail updated the DNS record for you.",
    dkim_rotated:
      "DKIM key rotated. Add the new DNS record below at your registrar.",
    dkim_rotated_warning_title: "Add this as a new DNS record",
    dkim_rotated_warning_body:
      "Rotation changes the selector, so the host name below is different from your old DKIM record. Create a new TXT record at this host. Do not edit the old record. Keep the old record in place until verification succeeds, then you can remove it.",
    view_dns_records: "View DNS records",
    delete_domain_title: "Delete {{domain}}?",
    delete_domain_warning:
      "Every address on this domain stops receiving mail as soon as you remove it. You can't undo this.",
    delete_domain_cooldown:
      "After you delete this domain, you can't add it back for 30 days.",
    provider_cf_login: "Sign in to the Cloudflare dashboard",
    provider_cf_select_domain: "Select your domain, then go to DNS > Records",
    provider_cf_add_record:
      "Click Add Record, select TXT, and paste the values below",
    provider_cf_save: "Click Save",
    provider_cf_add_mx:
      "Click Add Record, select MX, set priority, and paste the values below",
    provider_cf_add_txt_record:
      "Click Add Record, select TXT, and paste the values below",
    provider_gd_login: "Sign in to your GoDaddy account",
    provider_gd_manage_dns: "Go to My Products > your domain > DNS > Manage",
    provider_gd_add_record: "Click Add, select TXT, and enter the values below",
    provider_gd_save: "Click Save",
    provider_gd_add_mx:
      "Click Add, select MX, set priority, and enter the values below",
    provider_gd_add_txt: "Click Add, select TXT, and enter the values below",
    provider_nc_login: "Sign in to your Namecheap account",
    provider_nc_advanced_dns: "Go to Domain List > your domain > Advanced DNS",
    provider_nc_add_record:
      "Click Add New Record, select TXT, and enter the values below",
    provider_nc_save: "Click Save All Changes",
    provider_nc_add_mx:
      "Click Add New Record, select MX, set priority, and enter the values below",
    provider_nc_add_txt:
      "Click Add New Record, select TXT, and enter the values below",
    vacation_reply_count_one: "{{count}} reply sent",
    vacation_reply_count_other: "{{count}} replies sent",
    vacation_reply_last: "Last: {{date}}",
    dev_unknown: "Unknown",
    dev_unavailable: "Unavailable",
    dev_unsupported: "Unsupported",
    dev_none_registered: "None registered",
    dev_unregistered: "Unregistered",
    dev_checking: "Checking...",
    dev_none: "None",
    dev_less_than_one_hour: "< 1 hour",
    dev_loaded_ago: "loaded {{time}}",
    dev_active_count: "{{count}} active",
    dev_databases_count_one: "{{count}} database",
    dev_databases_count_other: "{{count}} databases",
    dev_keys_count: "{{count}} keys",
    dev_keys_count_one: "{{count}} key",
    dev_seconds_ago: "{{count}}s ago",
    dev_minutes_ago: "{{count}}m ago",
    dev_hours_ago: "{{count}}h ago",
    dev_days_ago: "{{count}}d ago",
    dev_encryption_label: "Encryption",
    dev_key_exchange_label: "Key exchange",
    dev_signatures_label: "Signatures",
    dev_password_kdf_label: "Password KDF",
    select_color: "Select color {{name}}",
    failed_create_import_job:
      "Couldn't start your import. Try again. Your existing emails are safe.",
    alias_local_part_placeholder: "myalias",
    username_placeholder: "user@example.com",
    smtp_host_placeholder: "smtp.example.com",
    domain_placeholder: "example.com",
    ghost_aliases_title: "Ghost aliases",
    ghost_aliases_send_explanation:
      "Create a temporary sending address in Compose to keep your primary address private.",
    ghost_aliases_receive_explanation:
      "Replies and ongoing conversations are welcome. For inbound-only mail, use regular aliases instead.",
    ghost_aliases_policy_explanation:
      "You are responsible for the aliases you create. Aster may investigate abuse and restrict accounts under its terms.",
    ghost_aliases_info:
      "Ghost aliases are temporary sending addresses created in Compose. Use regular aliases for inbound-only mail.",
    ghost_aliases_this_month: "{{ count }} this month",
    ghost_aliases_usage_tip: "{{current}} of {{max}} ghost aliases used",
    ghost_aliases_description:
      "Temporary sending addresses that keep your primary address private from recipients.",
    ghost_aliases_empty:
      "No ghost aliases yet. Use Ghost Mode when composing to create one.",
    ghost_aliases_compose_cta: "Compose with Ghost Mode",
    ghost_alias_active: "Active",
    ghost_alias_expires_in: "Expires in {{ days }} days",
    ghost_alias_extend: "Extend",
    ghost_alias_expire_now: "Expire",
    ghost_alias_max_extension_toast:
      "This ghost alias is already at its maximum lifetime of 90 days and can't be extended further.",
    ghost_alias_expire_confirm_title: "Expire this ghost alias?",
    ghost_alias_expire_confirm_message_named:
      "You can't recover {{address}} after it expires. Its grace period runs until {{date}}.",
    delete_aliases_confirmation_count:
      "Delete {{count}} aliases? This can't be undone.",
    delete_alias_confirmation_named:
      "Delete {{address}}? This can't be undone.",
    delete_address_confirmation_named:
      "Delete {{address}}? This can't be undone.",
    alias_directory_delete_title: "Delete directory",
    alias_directory_delete_message:
      "Delete the {{address}} directory? Mail to new addresses on this pattern stops arriving. Aliases this directory already created keep working.",
    ghost_alias_expire_confirm_message:
      "You can't recover this alias after it expires. Its grace period runs until {{date}}.",
    ghost_alias_expired_grace: "Expired (grace period)",
    ghost_alias_grace_until: "Grace period until {{ date }}",
    recently_deleted_aliases_title: "Recently deleted",
    recently_deleted_aliases_description:
      "Restore an alias you deleted. Deleted aliases are kept for a limited time.",
    recently_deleted_aliases_empty: "No recently deleted aliases",
    alias_deleted_at: "Deleted {{ date }}",
    restore_alias_action: "Restore",
    alias_restored: "Alias restored",
    failed_restore_alias: "Couldn't restore this alias. Try again.",
    recently_deleted_empty_trash: "Empty trash",
    delete_alias_permanently_action: "Delete permanently",
    purge_alias_confirm_title: "Delete alias permanently?",
    purge_alias_confirm_message:
      "Permanently delete {{ address }}? This cannot be undone. The address stays reserved to your account, so no one else can ever claim it.",
    alias_purged: "Alias permanently deleted",
    failed_purge_alias: "Couldn't delete this alias. Try again.",
    empty_trash_confirm_title: "Empty recently deleted?",
    empty_trash_confirm_message:
      "Permanently delete all {{ count }} aliases in Recently Deleted? This cannot be undone. The addresses stay reserved to your account, so no one else can claim them.",
    empty_trash_confirm_message_one:
      "Permanently delete {{ count }} alias in Recently Deleted? This cannot be undone. The address stays reserved to your account, so no one else can claim it.",
    trash_emptied: "Recently deleted emptied",
    failed_empty_trash: "Couldn't empty Recently Deleted. Try again.",
    recently_deleted_directories_title: "Recently deleted",
    recently_deleted_directories_description:
      "Restore a directory you deleted. Deleted directories stop catching new mail until restored.",
    directory_restored: "Directory restored",
    failed_restore_directory: "Couldn't restore this directory. Try again.",
    purge_directory_confirm_title: "Delete directory permanently?",
    purge_directory_confirm_message:
      "Permanently delete {{ key }}@{{ domain }}? This cannot be undone. The directory stays reserved to your account, so no one else can ever claim it.",
    directory_purged: "Directory permanently deleted",
    failed_purge_directory: "Couldn't delete this directory. Try again.",
    empty_directory_trash_confirm_message:
      "Permanently delete all {{ count }} directories in Recently Deleted? This cannot be undone. The directories stay reserved to your account, so no one else can claim them.",
    empty_directory_trash_confirm_message_one:
      "Permanently delete {{ count }} directory in Recently Deleted? This cannot be undone. The directory stays reserved to your account, so no one else can claim it.",
    alias_stats_title: "Stats",
    alias_stats_description: "How much mail this alias has handled.",
    alias_stats_received: "{{ count }} received",
    alias_stats_forwarded: "{{ count }} forwarded",
    alias_stats_blocked: "{{ count }} blocked",
    alias_stats_replied: "{{ count }} replied",
    alias_stats_created: "Created {{ date }}",
    alias_generate_random: "Generate random alias",
    alias_pin: "Pin alias",
    alias_unpin: "Unpin alias",
    alias_pinned_toast: "Alias pinned",
    alias_unpinned_toast: "Alias unpinned",
    alias_advanced: "Advanced",
    alias_advanced_hide: "Hide advanced",
    alias_advanced_show: "Advanced settings",
    alias_details_title: "Details",
    alias_display_name_label: "Display name",
    alias_note_label: "Note",
    alias_details_description: "Name this alias and note where you use it.",
    alias_display_name_desc:
      "Shown as the sender name when you write from this alias.",
    alias_note_desc: "A private reminder of what this alias is for.",
    alias_websites_desc: "Sites you signed up to with this alias.",
    alias_watch_label: "Warn me about unexpected senders",
    alias_watch_desc:
      "Shows a note when a sender doesn't match the websites above. Best for an alias you only use with a few sites.",
    alias_usage_used_of: "{{ used }} of {{ max }} aliases used",
    alias_usage_unlock: "Get unlimited",
    alias_usage_nudge:
      "Paid plans include unlimited aliases, custom domains, alias rules, and sender pinning.",
    alias_field_display_name_label: "Display name",
    alias_field_note_label: "Note",
    alias_field_websites_label: "Websites",
    alias_sender_pinning_title: "Sender pinning",
    alias_sender_pinning_info:
      "Choose who can send mail to this alias. With Off, anyone can reach you. Lock to first sender accepts mail only from whoever emails this alias first, which suits one-time sign-ups. Allowlist accepts mail only from people you add.",
    alias_sender_pinning_description:
      "Control which senders may reach this alias.",
    alias_sender_pin_mode_label: "Mode",
    alias_sender_pin_mode_off: "Off",
    alias_sender_pin_mode_off_hint: "Accept mail from anyone.",
    alias_sender_pin_mode_lock_first: "Lock to first sender",
    alias_sender_pin_mode_lock_first_hint:
      "After the first sender emails this alias, only that sender is accepted.",
    alias_sender_pin_mode_allowlist: "Allowlist",
    alias_sender_pin_mode_allowlist_hint:
      "Only the senders you add below are accepted.",
    alias_sender_add: "Add sender",
    alias_sender_add_from_contacts: "Add from contacts",
    alias_sender_pick_title: "Add senders from contacts",
    alias_sender_pick_description:
      "Choose who can send to this address. Each contact you pick is added to the allowlist, and you can remove it at any time.",
    alias_sender_pick_select_all: "Select all",
    alias_sender_pick_selected: "{{count}} selected",
    alias_sender_pick_selected_one: "{{count}} selected",
    alias_sender_pick_already_added: "Already added",
    alias_sender_pick_blocked: "Blocked",
    alias_sender_pick_no_contacts_title: "No contacts with an email address",
    alias_sender_pick_no_contacts_description:
      "Contacts you save with an email address appear here.",
    alias_sender_pick_all_added:
      "All of your contacts are already on this list.",
    alias_sender_pick_limit: "You can add up to {{count}} senders at a time.",
    alias_sender_pick_submit: "Add senders",
    alias_sender_pick_submit_count: "Add {{count}} senders",
    alias_sender_pick_submit_count_one: "Add {{count}} sender",
    alias_sender_pick_added: "Added {{count}} senders",
    alias_sender_pick_added_one: "Added {{count}} sender",
    alias_sender_pick_partial:
      "Added {{added}} of {{total}} senders. The rest are still selected, so you can try again.",
    alias_sender_pick_address_count: "{{count}} addresses",
    alias_sender_pick_address_count_one: "{{count}} address",
    alias_sender_email_placeholder: "sender@example.com",
    alias_sender_list_empty: "No pinned senders yet.",
    alias_sender_unknown: "Pinned sender",
    alias_sender_added: "Sender added",
    alias_sender_removed: "Sender removed",
    alias_sender_add_failed: "Couldn't add this sender. Try again.",
    alias_sender_invalid: "Enter a valid email address.",
    alias_pin_mode_updated: "Sender pinning updated",
    alias_toggle_failed: "Couldn't update the alias. Try again.",
    alias_enabled_toast: "Alias enabled",
    alias_disabled_toast: "Alias disabled",
    alias_delete_failed: "Couldn't delete the alias. Try again.",
    domain_address_delete_failed: "Couldn't delete the address. Try again.",
    domain_delete_failed: "Couldn't delete the domain. Try again.",
    aliases_load_failed: "Couldn't load your aliases. Try again.",
    alias_rules_title: "Rules",
    alias_rules_info:
      "Rules handle mail before it reaches your inbox. Based on the sender or the subject, a rule can block a message, move it to Trash, or apply a label.",
    alias_rules_description:
      "Run actions on incoming mail that matches your conditions.",
    alias_rules_empty: "No rules yet.",
    alias_rule_add: "Add rule",
    alias_rule_save: "Save rule",
    alias_rule_added: "Rule added",
    alias_rule_removed: "Rule removed",
    alias_rule_updated: "Rule updated",
    alias_rule_save_failed: "Couldn't save this rule. Try again.",
    alias_rule_when: "When",
    alias_rule_then: "Then",
    alias_rule_add_condition: "Add condition",
    alias_rule_field_all: "Any field",
    alias_rule_field_from: "From",
    alias_rule_field_to: "To",
    alias_rule_field_subject: "Subject",
    alias_rule_op_contains: "contains",
    alias_rule_op_equals: "equals",
    alias_rule_op_starts_with: "starts with",
    alias_rule_op_ends_with: "ends with",
    alias_rule_op_matches_regex: "matches regex",
    alias_rule_value_placeholder: "value",
    alias_rule_action_block: "Block",
    alias_rule_action_to_trash: "Move to trash",
    alias_rule_action_label: "Apply label",
    alias_rule_action_banner: "Show banner",
    alias_rule_action_subject_mask: "Mask subject",
    alias_rule_action_auto_reply: "Auto-reply",
    alias_rule_action_label_placeholder: "label",
    alias_rule_action_banner_placeholder: "banner text",
    alias_rule_action_subject_mask_placeholder: "replacement subject",
    alias_rule_action_auto_reply_placeholder: "auto-reply message",
    alias_rule_needs_action: "Pick at least one action.",
    alias_contacts_title: "Reverse contacts",
    alias_contacts_info:
      "To email someone from this alias, add them here. They see your alias as the sender, so your real address stays private. You can block individual contacts without affecting the rest.",
    alias_contacts_description:
      "Track senders behind a per-contact reverse alias and block them individually.",
    alias_contacts_empty: "No contacts yet.",
    alias_contact_add: "Add contact",
    alias_contact_email_placeholder: "contact@example.com",
    alias_contact_unknown: "Contact",
    alias_contact_added: "Contact added",
    alias_contact_removed: "Contact removed",
    alias_contact_add_failed: "Couldn't add this contact. Try again.",
    alias_contact_block: "Block",
    alias_contact_unblock: "Unblock",
    alias_contact_blocked: "Blocked",
    alias_delivery_log_title: "Blocked mail log",
    alias_delivery_log_info:
      "Emails blocked before they reached your inbox. Entries are kept for 30 days.",
    alias_delivery_log_empty: "No blocked emails in the last 30 days.",
    alias_delivery_log_reason_sender_pin: "Blocked by sender filter",
    alias_delivery_log_reason_alias_rule: "Dropped by rule",
    alias_delivery_log_reason_alias_disabled: "Alias was disabled",
    alias_delivery_log_reason_unknown: "Blocked",
    alias_delivery_log_from: "From {{sender}}",
    alias_delivery_title: "Delivery",
    alias_delivery_folder: "Deliver to",
    alias_delivery_folder_desc:
      "Mail sent to this alias goes to the folder you pick. Inbox is the default.",
    alias_delivery_folder_info:
      "Mail sent to this alias goes to the folder you pick, with no rule needed. If a mail rule matches the message, the rule's folder takes priority.",
    alias_delivery_folder_error: "Couldn't save that setting. Try again.",
    alias_delivery_folder_missing: "Deleted folder",
    alias_delivery_label: "Label",
    alias_delivery_label_desc:
      "Apply a label to every message that arrives at this alias.",
    alias_delivery_label_info:
      "Mail sent to this alias is labeled automatically, with no rule needed. The label is applied wherever the message lands.",
    alias_delivery_label_none: "No label",
    alias_delivery_label_missing: "Deleted label",
    alias_apply_existing: "Run on existing mail",
    alias_apply_existing_desc:
      "Sort mail this alias already received into the folder and label you chose.",
    alias_apply_existing_cancel: "Stop",
    alias_apply_existing_started:
      "Applying your delivery settings to existing mail. This runs in the background.",
    alias_apply_existing_failed:
      "Couldn't start applying these settings. Try again.",
    alias_apply_existing_cancel_failed: "Couldn't stop this run. Try again.",
    alias_apply_existing_queued: "Queued...",
    alias_apply_existing_progress:
      "Applying: {{scanned}} scanned, {{applied}} updated",
    alias_apply_existing_progress_total:
      "Applying: {{scanned}} of {{total}} scanned, {{applied}} updated",
    alias_apply_existing_done: "Done: {{scanned}} scanned, {{applied}} updated",
    alias_apply_existing_canceled: "Stopped: {{applied}} updated",
    alias_apply_existing_error:
      "Couldn't apply these settings to existing mail. Try again.",
    alias_apply_existing_unavailable:
      "Mail already in your account can't be moved to Spam.",
    alias_apply_existing_confirm_folder_label:
      "Mail this alias already received moves to {{folder}} and gets the {{label}} label. Mail in Trash and Spam stays where it is.",
    alias_apply_existing_confirm_folder:
      "Mail this alias already received moves to {{folder}}. Mail in Trash and Spam stays where it is.",
    alias_apply_existing_confirm_label:
      "Mail this alias already received gets the {{label}} label. Mail in Trash and Spam stays where it is.",
    alias_delivery_label_error: "Couldn't save that setting. Try again.",
    alias_delivery_rule_note:
      'Mail rule "{{ rule }}" already moves mail for this alias to {{ target }}.',
    alias_delivery_rule_conflict:
      'Mail rule "{{ rule }}" moves mail for this alias to {{ rule_target }}, so it doesn\'t land in {{ target }}.',
    alias_delivery_label_rule_note:
      'Mail rule "{{ rule }}" already labels mail for this alias with {{ target }}.',
    alias_delivery_label_rule_conflict:
      'Mail rule "{{ rule }}" labels mail for this alias with {{ rule_target }}, not {{ target }}.',
    alias_relay_title: "Delivery",
    alias_relay_description: "Choose how mail to this alias is delivered.",
    alias_relay_mode_native: "Native",
    alias_relay_mode_native_hint:
      "Mail stays inside your encrypted Aster mailbox.",
    alias_relay_mode_relay: "Relay",
    alias_relay_mode_relay_hint:
      "Forward mail to an external address you control.",
    alias_relay_not_private_warning:
      "Relaying to an external address isn't end-to-end private. The destination provider can read forwarded mail.",
    alias_relay_destinations_title: "Forward to",
    alias_relay_destination_empty: "No destinations yet.",
    alias_relay_destination_unknown: "Destination",
    alias_relay_destination_placeholder: "you@external.com",
    alias_relay_destination_add: "Add destination",
    alias_relay_destination_added: "Destination added",
    alias_relay_destination_removed: "Destination removed",
    alias_relay_destination_add_failed:
      "Couldn't add this destination. Try again.",
    alias_relay_pgp_key: "PGP public key (optional)",
    alias_relay_pgp_key_placeholder: "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    alias_relay_strip_trackers: "Strip trackers",
    alias_relay_keep_copy: "Keep a copy in this mailbox",
    alias_relay_mode_updated: "Delivery mode updated",
    alias_directories_title: "Directories",
    alias_directories_info:
      "Choose a keyword, and mail sent to anything.keyword@{{domain}} creates a new alias automatically, without opening the app. Use it to sign up for services without making up a new address each time.",
    alias_directories_description:
      "Create a directory, then use any address like anything.key@{{domain}}. Aster automatically creates an alias when that address receives its first email.",
    alias_directories_empty: "No directories yet.",
    alias_directory_key_label: "Directory key",
    alias_directory_key_placeholder: "shopping",
    alias_directory_create: "Create directory",
    alias_directory_created: "Directory created",
    alias_directory_available: "This directory is available.",
    alias_directory_not_available: "This directory is already taken.",
    alias_directory_removed: "Directory removed",
    alias_directory_create_failed: "Couldn't create this directory. Try again.",
    alias_directory_separator_hint:
      "A dot, slash, plus sign, or number sign all work before the directory name.",
    alias_bulk_enabled: "Selected aliases are on.",
    alias_bulk_disabled: "Selected aliases are off.",
    alias_bulk_update_partial_failed:
      "{{count}} of {{total}} aliases were not updated.",
    alias_bulk_update_partial_failed_one:
      "{{count}} of {{total}} aliases was not updated.",
    alias_bulk_delete_partial_failed:
      "{{count}} of {{total}} aliases were not deleted. You can delete an alias 30 days after you create it.",
    alias_bulk_delete_partial_failed_one:
      "{{count}} of {{total}} aliases was not deleted. You can delete an alias 30 days after you create it.",
    alias_directory_auto_create: "Auto-create aliases",
    alias_directory_pattern_hint:
      "Send to anything.{{ key }}@{{ domain }} to create a new alias.",
    alias_directory_color: "Color",
    alias_directory_updated: "Directory updated",
    alias_feature_locked_directories:
      "Aster automatically creates aliases for every address in your directory.",
    alias_feature_locked_rules: "Upgrade your plan to use alias rules.",
    alias_feature_locked_relay: "Upgrade your plan to use external relay.",
    alias_feature_locked_contacts:
      "Upgrade your plan to use reverse-alias contacts.",
    alias_feature_locked_sender_pinning:
      "Upgrade your plan to use sender pinning.",
    alias_feature_locked_stats:
      "Upgrade your plan to see activity for this alias.",
    alias_feature_locked_delivery_log:
      "Upgrade your plan to see what was blocked.",
    alias_paid_badge: "Paid",
    requires_plan: "Requires {{plan}}",
    alias_domain_group_extra: "Extra domains",
    alias_feature_locked_view_plans: "View plans",
    alias_feature_locked_upgrade_plan: "Upgrade plan",
    alias_feature_locked_upgrade_cta: "Upgrade",
    feature_requires_upgrade: "This feature requires an upgraded plan.",
    alias_rule_cancel: "Cancel",
    alias_rule_close: "Close rule builder",
    alias_rule_field_label: "Field",
    alias_rule_operator_label: "Condition",
    alias_rule_value_label: "Value",
    alias_rule_new_title: "New rule",
    alias_rule_edit_title: "Edit rule",
    alias_rule_save_changes: "Save changes",
    alias_rule_needs_condition: "Add at least one condition.",
    alias_rule_match_all_emails: "Match all emails",
    external_accounts_tab: "External accounts",
    blocked_tab: "Blocked",
    allowlist_tab: "Allowlist",
    auto_forward_tab_label: "Auto-forward",
    vacation_reply_tab_label: "Vacation reply",
    per_two_years: "/2yr",
    browser_on_os: "{{ browser }} on {{ os }}",
    n_skipped: "{{ count }} skipped",
    sync_5_min: "5 min",
    sync_15_min: "15 min",
    sync_30_min: "30 min",
    sync_1_hour: "1 hour",
    sync_2_hours: "2 hours",
    sync_6_hours: "6 hours",
    n_minutes: "{{ count }} minutes",
    email_label: "Email:",
    time_format_12h: "12-hour (1:30 PM)",
    time_format_24h: "24-hour (13:30)",
    vacation_n_replies_sent: "{{count}} replies sent",
    vacation_one_reply_sent: "1 reply sent",
    status_active: "Active",
    status_verifying: "Verifying",
    status_dns_pending: "DNS pending",
    status_suspended: "Suspended",
    key_source_wkd: "Web key directory",
    key_source_keyserver: "Public keyserver",
    key_source_autocrypt: "Autocrypt",
    key_source_dane: "DANE",
    key_source_cached: "Cached",
    key_source_unknown: "Unknown",
    key_source_aster: "Aster Mail",
    invoice_status_paid: "Paid",
    invoice_status_failed: "Failed",
    invoice_status_open: "Open",
    invoice_status_pending: "Pending",
    invoice_status_draft: "Draft",
    invoice_status_void: "Void",
    invoice_status_uncollectible: "Uncollectible",
    invoice_status_refunded: "Refunded",
    invoice_status_reversed: "Reversed",
    invoice_status_disputed: "Disputed",
    invoice_status_voided: "Voided",
    pdf: "PDF",
    import_status_completed: "Completed",
    import_status_failed: "Failed",
    import_status_processing: "Processing",
    import_status_pending: "Pending",
    import_status_cancelled: "Canceled",
    import_delete_confirm_title: "Delete this import?",
    import_delete_confirm_description:
      "This deletes all emails imported by this job. You can import them again later, and none of them are skipped. This can't be undone.",
    import_source_gmail: "Gmail",
    import_source_outlook: "Outlook",
    import_source_mbox: "MBOX",
    import_source_pst: "PST",
    import_source_csv: "CSV",
    import_source_eml: "EML",
    navigation_panel: "Navigation panel",
    sidebar_width: "Sidebar width",
    sidebar_width_description: "Adjust the width of the navigation sidebar.",
    import_folder_prep_status: "Preparing folders... ({{ done }}/{{ total }})",
    export: "Export",
    export_title: "Export emails",
    export_description:
      "Download your mailbox as a standard MBOX file or a folder of individual .EML messages.",
    export_start_button: "Start export",
    export_step_reauth_title: "Confirm your password",
    export_reauth_prompt: "To export your data, enter your account password.",
    export_reauth_submit: "Authorize",
    export_reauth_failed: "Incorrect password. Try again.",
    export_step_verify_title: "Verify it's you",
    export_verify_description:
      "To prepare your export, confirm your account password.",
    export_verify_submit: "Verify",
    export_security_section_title: "Verification required",
    export_security_password_row_title: "Account password and 2FA",
    export_security_password_row_body:
      "You'll confirm your password, and your authenticator code if 2FA is on, before every export.",
    export_security_vault_row_title: "Password check on this device",
    export_security_vault_row_body:
      "Aster Mail checks your password on this device before it decrypts your mail for export.",
    export_security_vault_row_help:
      "This check happens on this device only. It uses the same password you sign in with, which also unlocks your encryption keys here.",
    export_security_required_badge: "Required",
    export_security_password_required_tip:
      "You can't skip this step. Every export asks for your password, and your authenticator code if 2FA is on.",
    export_security_vault_required_tip:
      "You can't skip this check. The export stays locked until your password matches on this device.",
    domain_empty_address_prefix: "you",
    plan_features_see_other_plans: "See features on other plans",
    export_warning_title: "Before you continue",
    export_warning_body:
      "The exported file contains your messages in unencrypted form. Anything that reads files on this computer, including cloud sync (OneDrive, iCloud, Dropbox), can read it. Save it to a location that isn't synced.",
    export_warning_confirm: "I understand, continue",
    export_step_scope_title: "What to export",
    export_scope_mail_title: "Mail",
    export_scope_mail_body:
      "All your messages and attachments in standard MBOX or .eml format.",
    export_scope_mail_help:
      "MBOX bundles every message into one file; .EML saves each message as its own file. Both formats work with most desktop mail clients.",
    export_scope_contacts_title: "Contacts",
    export_scope_contacts_body:
      "Address book exported as vCard 4.0 (importable into Apple, Google, Thunderbird, etc.) plus full JSON.",
    export_scope_contacts_help:
      "vCard 4.0 is the universal contact format most apps import directly. The extra JSON file preserves fields vCard can't store.",
    export_scope_settings_title: "Settings and rules",
    export_scope_settings_body:
      "Aliases, signatures, templates, mail rules, blocked and allowed senders, folders, and other account data.",
    export_scope_preset_all: "Entire account",
    export_scope_preset_custom: "Custom selection",
    export_scope_folders_label: "Folders",
    export_scope_labels_label: "Labels",
    export_scope_date_range: "Date range",
    export_scope_date_from: "From",
    export_scope_date_to: "To",
    export_scope_empty_warning: "No messages match the current selection.",
    export_step_format_title: "Choose a format",
    export_format_mbox_name: "MBOX (single file)",
    export_format_mbox_hint:
      "One mailbox file that opens in Thunderbird, mutt, Apple Mail, and most desktop clients.",
    export_format_eml_name: "Individual .EML files",
    export_format_eml_hint:
      "One .eml file per message in a folder you pick. Each file is a standards-compliant RFC 5322 message with attachments inlined.",
    export_step_destination_title: "Pick a destination",
    export_destination_pick_file: "Choose file location",
    export_destination_pick_folder: "Choose folder",
    export_destination_fallback_notice:
      "Your browser can't save directly to disk, so the export downloads as a single file when it's complete.",
    export_destination_chosen: "Saving to: {{ location }}",
    export_step_progress_title: "Exporting",
    export_progress_messages: "{{ processed }} of {{ total }} messages",
    export_progress_current_folder: "Current folder: {{ folder }}",
    export_progress_bytes_written: "{{ bytes }} written",
    export_progress_working: "Working on your export.",
    export_progress_eta: "About {{ duration }} remaining",
    export_cancel: "Cancel export",
    export_cancelled_partial_saved:
      "Export canceled. Partial file kept at {{ location }}.",
    export_step_complete_title: "Export complete",
    export_step_incomplete_title: "Export didn't finish",
    export_complete_summary: "Exported {{ count }} of {{ total }} messages.",
    export_incomplete_summary:
      "Exported {{ count }} of {{ total }} messages before the export stopped.",
    export_progress_messages_unknown_total: "{{ processed }} messages exported",
    export_complete_summary_unknown_total: "Exported {{ count }} messages.",
    export_incomplete_summary_unknown_total:
      "Exported {{ count }} messages before the export stopped.",
    export_incomplete_partial_saved:
      "Your file contains the messages exported so far.",
    export_complete_data_only: "Your export is ready.",
    export_complete_errors: "{{ count }} message(s) could not be exported.",
    export_complete_bytes: "Total size: {{ bytes }}",
    export_complete_location: "Saved to: {{ location }}",
    export_complete_skipped_undecryptable:
      "{{ count }} message(s) couldn't be decrypted and were left out of this archive.",
    export_complete_skipped_attachments:
      "{{ count }} attachment(s) couldn't be decrypted and were left out of this archive.",
    export_complete_changed_attachments:
      "{{ count }} attachment(s) don't match the files sent with their messages. They're still included in this archive.",
    export_complete_errors_in_mbox_hint:
      "An error log was appended to the end of the mailbox file.",
    export_error_write_partial:
      "The export stopped early. Your file contains the messages exported so far.",
    export_error_write_fatal:
      "Couldn't write to the chosen destination, so the export stopped.",
    export_error_no_vault:
      "Your encryption vault is locked. To export, sign in again.",
    export_error_no_messages_match: "No messages match your selection.",
    export_rate_limited_paused: "Paused briefly to respect server limits.",
    alias_tab_aliases: "Aliases",
    alias_tab_domains: "Domains",
    alias_tab_directories: "Directories",
    alias_tab_ghost: "Ghost aliases",
    alias_tab_sending: "Sending",
    sending_blocks_title: "Sending",
    sending_blocks_description:
      "Choose which addresses can send mail. When you turn off sending for an address, it still receives mail.",
    sending_blocks_search_placeholder: "Search addresses",
    sending_blocks_empty: "You have no aliases or domain addresses yet.",
    sending_blocks_sending_allowed: "Sending allowed",
    sending_blocks_toggle_label: "Allow sending from {{ email }}",
    sending_blocks_update_failed:
      "Couldn't update sending for this address. Try again.",
    sending_blocks_primary_label: "Primary address",
    sending_blocks_primary_always_enabled:
      "Sending is always enabled for your primary address.",
    sending_blocks_all_disabled:
      "Sending is off for every address, so you can't send mail. To send mail, turn on sending for at least one address.",
    alias_tab_preferences: "Preferences",
    alias_search_placeholder: "Search aliases...",
    alias_filter_all: "All",
    alias_filter_enabled: "Enabled",
    alias_filter_disabled: "Disabled",
    alias_filter_hidden: "Hidden",
    alias_sort_label: "Sort aliases",
    alias_sort_newest: "Newest first",
    alias_sort_oldest: "Oldest first",
    alias_sort_az: "Address A–Z",
    alias_sort_za: "Address Z–A",
    alias_sort_recent: "Last received",
    alias_last_received: "Last received {{time}}",
    alias_never_received: "No mail received yet",
    alias_bulk_edit: "Bulk edit",
    alias_bulk_selected: "{{count}} selected",
    alias_bulk_enable: "Enable",
    alias_bulk_disable: "Disable",
    alias_bulk_delete: "Delete",
    alias_bulk_select_all: "Select all",
    alias_format_words: "Words",
    alias_format_uuid: "UUID",
    alias_directory_separator: "Separator",
    alias_export_csv: "Export CSV",
    alias_export_title: "Export aliases",
    alias_export_description:
      "Choose what to include. The file is built in your browser and never sent to our servers.",
    alias_export_format_csv: "CSV (spreadsheet)",
    alias_export_format_json: "JSON",
    alias_export_confirm_description: "Check what you are about to download.",
    alias_export_source_aliases: "Aliases",
    alias_export_source_domain_addresses: "Custom domain addresses",
    alias_export_source_directories: "Directories",
    alias_export_source_ghost: "Ghost aliases",
    alias_export_source_count: "{{count}} entries",
    alias_export_source_count_one: "{{count}} entry",
    alias_export_choose_columns: "Choose columns ({{count}} selected)",
    alias_export_hide_columns: "Hide columns",
    alias_export_include_label: "Include",
    alias_export_columns_button: "Columns",
    alias_export_format_label: "File format",
    alias_export_column_address: "Address",
    alias_export_column_display_name: "Display name",
    alias_export_column_note: "Note",
    alias_export_column_websites: "Websites",
    alias_export_column_enabled: "Enabled",
    alias_export_column_created_at: "Created",
    alias_export_column_directory: "Directory",
    alias_export_column_domain: "Domain",
    alias_export_column_auto_create: "Auto-create",
    alias_export_column_color: "Color",
    alias_export_column_expires_at: "Expires",
    alias_export_warning_title: "This file is not encrypted",
    alias_export_warning_body:
      "Anyone who opens it can read every alias, note, and website it contains. Keep it in your password manager or on an encrypted drive.",
    alias_export_summary: "{{count}} entries across {{files}}.",
    alias_export_download: "Download",
    alias_export_incomplete:
      "Only {{loaded}} of {{total}} aliases finished loading. Reload your aliases and try again so your backup is complete.",
    alias_export_undecryptable:
      "{{count}} aliases could not be decrypted and are not included.",
    alias_export_undecryptable_one:
      "{{count}} alias could not be decrypted and is not included.",
    alias_export_undecryptable_ghost:
      "{{count}} ghost aliases could not be decrypted and are not included.",
    alias_export_undecryptable_ghost_one:
      "{{count}} ghost alias could not be decrypted and is not included.",
    alias_export_load_failed: "Couldn't load directories or ghost aliases.",
    alias_export_failed:
      "Couldn't export your aliases. Nothing was downloaded.",
    alias_import_csv: "Import aliases",
    alias_import_progress: "Importing {{current}} of {{total}}...",
    alias_import_done: "Imported {{count}} aliases.",
    alias_import_done_one: "Imported {{count}} alias.",
    alias_import_skipped: "{{skipped}} skipped (unsupported domain).",
    alias_import_title: "Import aliases",
    alias_import_drop_hint:
      "Drop a CSV, plain text list, or JSON export here, or choose a file",
    alias_import_choose_file: "Choose file",
    alias_import_preview_title: "Preview",
    alias_import_will_import: "Will import",
    alias_import_already_exists: "Already exists",
    alias_import_unsupported_domain: "Unsupported domain",
    alias_import_skip_existing: "Skip existing",
    alias_import_update_existing: "Re-enable if disabled",
    alias_import_confirm: "Import {{count}} aliases",
    alias_import_confirm_one: "Import {{count}} alias",
    alias_import_summary_created: "{{count}} imported",
    alias_import_summary_re_enabled: "{{count}} re-enabled",
    alias_import_summary_skipped: "{{count}} already existed",
    alias_import_summary_invalid: "{{count}} invalid",
    alias_import_summary_unselected: "{{count}} not selected",
    alias_import_summary_failed: "{{count}} failed",
    alias_import_failed_hint:
      "An address can't be imported when it's already in use, including on another Aster Mail account, when it was used before, or when you've reached your plan's alias limit.",
    alias_import_error_no_aliases: "No importable aliases found in this file.",
    alias_import_protonpass_encrypted_error:
      "This Proton Pass export is encrypted. Use 'Export without encryption' in Proton Pass, then re-import.",
    alias_import_target_domain: "Import to",
    alias_import_invalid: "Invalid",
    alias_import_col_address: "Address",
    alias_import_col_status: "Status",
    alias_pref_section: "Preferences",
    alias_pref_default_domain: "Default domain",
    alias_pref_default_domain_desc: "Domain used when creating new aliases.",
    alias_pref_sender_format: "Sender display format",
    alias_pref_sender_format_desc:
      "How sender names appear when mail is forwarded to your alias.",
    alias_pref_sender_via: "Name via email",
    alias_pref_sender_at: "Name - email at domain",
    alias_pref_readable_reverse: "Include sender in reverse aliases",
    alias_pref_readable_reverse_desc:
      "New reverse aliases will use the sender's address so you can tell who's emailing at a glance.",
    alias_pref_always_expand: "Always show alias details",
    alias_pref_always_expand_desc:
      "Show the full alias settings panel by default instead of hiding them behind the gear icon.",
    alias_pref_unsubscribe_action: "Unsubscribe button action",
    alias_pref_unsubscribe_action_desc:
      "What happens when you click the unsubscribe button on a forwarded email.",
    alias_pref_unsubscribe_preserve: "Use original policy",
    alias_pref_unsubscribe_disable_alias: "Disable alias",
    alias_pref_unsubscribe_block_contact: "Block sender",
    alias_pref_disabled_response: "Response to blocked mail",
    alias_pref_disabled_response_desc:
      "What happens when a blocked sender emails you, or someone emails a disabled alias or address.",
    alias_pref_disabled_ignore: "Silently ignore",
    alias_pref_disabled_reject: "Reject (bounce)",
    alias_pref_delete_action: "When deleting an alias",
    alias_pref_delete_action_desc:
      "Choose whether deleted aliases go to trash (recoverable for 30 days) or are removed immediately.",
    alias_pref_sender_format_info:
      "How the sender's name appears in forwarded emails.",
    alias_pref_readable_reverse_info:
      "When on, reverse alias addresses include the sender's email so you can tell who's writing at a glance.",
    alias_pref_always_expand_info:
      "Show every alias's full settings panel automatically instead of hiding them behind the gear icon.",
    alias_pref_unsubscribe_action_info:
      "What happens when you click the unsubscribe button in a forwarded email.",
    alias_pref_disabled_response_info:
      "If you choose to ignore it, the sender isn't told anything. Mail from a blocked sender follows your block setting, such as moving to Spam, and mail to a disabled alias or address is dropped. If you choose to reject it, the mail is refused and the sender gets a notice that it wasn't delivered.",
    alias_pref_delete_action_info:
      "Move to trash keeps deleted aliases recoverable for 30 days. Delete immediately removes them permanently.",
    alias_pref_delete_trash: "Move to trash",
    alias_pref_delete_immediate: "Delete immediately",
    alias_activity_title: "Activity (last 14 days)",
    alias_activity_received: "{{count}} received",
    alias_activity_forwarded: "{{count}} forwarded",
    alias_activity_blocked: "{{count}} blocked",
    alias_activity_empty: "No activity yet",
    alias_transfer: "Transfer alias",
    alias_transfer_title: "Transfer alias",
    alias_transfer_warning:
      "Once transferred, you will no longer have access to this alias.",
    alias_transfer_recipient_label: "Recipient email",
    alias_transfer_recipient_placeholder: "user@astermail.org",
    alias_transfer_confirm: "Transfer",
    alias_transfer_success: "Alias transferred.",
    low_network_mode_section_title: "Performance",
    low_network_mode_label: "Low network mode",
    low_network_mode_description:
      "Skips profile pictures, favicons, external images, and email preloading, and shows all emails as plain text. Useful on slow or metered connections.",
    low_network_mode_active_banner: "Low network mode active",
    info_saved_images_title: "What are saved images?",
    info_saved_images_description:
      "When you open a message, Aster keeps a copy of its images, encrypted on this device, so opening the message again doesn't contact the sender. Clearing them frees up space on this device and doesn't delete any mail. The images download again the next time you open a message that contains them.",
    info_low_network_mode_title: "What does low network mode do?",
    info_low_network_mode_description:
      "Blocks all nonessential network requests to keep Aster usable on slow or metered connections. Turns off profile pictures, sender logos, domain favicons, external images in emails, email preloading, custom fonts, attachment previews, and notification sounds. All emails are shown as plain text, and email threads are capped at 4 messages. Low network mode turns on automatically on 2G or Save-Data connections. You can also turn it on by adding ?low_bandwidth=1 to the URL.",
    sign_out_everywhere_success_one: "Signed out of {{count}} other session",
    sign_out_everywhere_success_other: "Signed out of {{count}} other sessions",
    deleted_emails_count_one: "Deleted {{count}} email",
    deleted_emails_count_other: "Deleted {{count}} emails",
    external_account_count_one: "{{count}} external account",
    external_account_count_other: "{{count}} external accounts",
    email_count_one: "{{count}} email",
    email_count_other: "{{count}} emails",
    allowed_senders_count_one: "{{count}} allowed sender",
    allowed_senders_count_other: "{{count}} allowed senders",
    blocked_senders_count_one: "{{count}} blocked sender",
    blocked_senders_count_other: "{{count}} blocked senders",
    plan_domains_count_one: "{{count}} domain",
    plan_domains_count_other: "{{count}} domains",
    forwarding_rules_count_one: "{{count}} forwarding rule",
    forwarding_rules_count_other: "{{count}} forwarding rules",
    export_complete_errors_one: "{{count}} message could not be exported.",
    export_complete_errors_other: "{{count}} messages could not be exported.",
    export_complete_skipped_undecryptable_one:
      "{{count}} message couldn't be decrypted and was left out of this archive.",
    export_complete_skipped_undecryptable_other:
      "{{count}} messages couldn't be decrypted and were left out of this archive.",
    export_complete_skipped_attachments_one:
      "{{count}} attachment couldn't be decrypted and was left out of this archive.",
    export_complete_changed_attachments_one:
      "{{count}} attachment doesn't match the files sent with its message. It's still included in this archive.",
    export_complete_skipped_attachments_other:
      "{{count}} attachments couldn't be decrypted and were left out of this archive.",
    export_complete_changed_attachments_other:
      "{{count}} attachments don't match the files sent with their messages. They're still included in this archive.",
    fam_consent_body_one:
      "This change is for your whole family plan. Aster sends a consent request to {{count}} member. The change takes effect only after all members accept.",
    fam_consent_body_other:
      "This change is for your whole family plan. Aster sends a consent request to {{count}} members. The change takes effect only after all members accept.",
    purge_confirm_message_one:
      "This permanently deletes the {{count}} imported email from {{email}}. This can't be undone.",
    purge_confirm_message_other:
      "This permanently deletes all {{count}} imported emails from {{email}}. This can't be undone.",
    alias_export_summary_one: "{{count}} entry across {{files}}.",
    alias_export_summary_other: "{{count}} entries across {{files}}.",
    app_lock_attempts_remaining_one: "{{count}} attempt remaining",
    app_lock_attempts_remaining_other: "{{count}} attempts remaining",
    vacation_reply_count: "{{count}} replies sent",
    vacation_n_replies_sent_one: "{{count}} reply sent",
    vacation_n_replies_sent_other: "{{count}} replies sent",
    dev_databases_count: "{{count}} databases",
    fam_org_activity_events_one: "{{count}} event",
    fam_org_activity_events_other: "{{count}} events",
    family_activity_events_one: "{{count}} event",
    family_activity_events_other: "{{count}} events",
    fam_org_2fa_banner_one:
      "{{count}} member hasn't enabled two-factor authentication",
    fam_org_2fa_banner_other:
      "{{count}} members haven't enabled two-factor authentication",
    family_security_warning_2fa_one:
      "{{count}} member hasn't enabled two-factor authentication",
    family_security_warning_2fa_other:
      "{{count}} members haven't enabled two-factor authentication",
    fam_org_sec_session_count_one: "{{count}} active session",
    fam_org_sec_session_count_other: "{{count}} active sessions",
    fam_org_stat_seats_available_one: "{{count}} seat available",
    fam_org_stat_seats_available_other: "{{count}} seats available",
    fam_org_members_count_one:
      "{{used}} of {{max}} seats used · {{count}} seat available",
    fam_org_members_count_other:
      "{{used}} of {{max}} seats used · {{count}} seats available",
    account_enabled_tooltip: "This account is syncing.",
    account_pause_tooltip: "Pause syncing",
    account_paused_tooltip: "Syncing is paused for this account.",
    account_resume_tooltip: "Resume syncing",
    alias_domain_requires_plan:
      "Extra alias domains are available on {{plan}} and above.",
    app_password_create_link: "Create an app password",
    app_password_required: "App password required",
    category_info_newsletters: "Digests and mailing lists you subscribed to.",
    category_info_transactions:
      "Orders, payments, and receipts from stores and services.",
    category_newsletters: "Newsletters",
    category_transactions: "Purchases",
    checkout_abandon_confirm: "Cancel payment",
    checkout_abandon_keep: "Keep paying",
    checkout_abandon_message:
      "Your invoice is canceled and nothing is charged. You can start again at any time.",
    checkout_abandon_title: "Cancel this payment?",
    checkout_add_promo: "Add a promo code",
    checkout_amount_due: "Amount due",
    checkout_offer_switch_term: "Switch to {{term}} to get {{percent}}% off",
    checkout_offer_switch_crypto: "Pay with crypto to get {{percent}}% off",
    checkout_offer_switch_card: "Pay by card to get {{percent}}% off",
    checkout_offer_renewal:
      "{{offer_price}} per month for {{months}} months, then {{price}} per month",
    checkout_card_details: "Card details",
    checkout_full_features_title: "{{plan}} features",
    checkout_leave_warning:
      "You have a payment in progress. If you leave now, your payment won’t be completed.",
    checkout_pay_amount: "Pay {{amount}}",
    checkout_review_title: "Review and pay",
    checkout_what_you_get: "What you get",
    credits_method_card_note:
      "Credits are added as soon as the payment clears.",
    credits_method_crypto_note:
      "Pay once in crypto. Credits are added after the payment confirms on chain.",
    edit_account_tooltip: "Edit account",
    gmail_app_password_notice:
      "This provider requires an app password. Your normal account password won’t work.",
    gmail_sync_continue: "Continue",
    gmail_sync_intro:
      "Aster imports all your mail, including archived mail, sent mail, and labels. To connect, create an app password and paste it into Aster.",
    gmail_sync_note_unavailable:
      "If you don’t see App passwords, turn on two-step verification and check again. App passwords aren’t available for accounts that use only security keys, accounts in the Advanced Protection Program, or some work and school accounts.",
    gmail_sync_open_google: "Open account settings",
    gmail_sync_setup_button: "Show me how",
    gmail_sync_step_1:
      "Turn on two-step verification for your account, if it isn’t on already.",
    gmail_sync_step_2: "Create an app password and copy it.",
    gmail_sync_step_3:
      "In your mailbox settings, select Show in IMAP for All Mail, Sent Mail, and your labels, and set Folder size limits to Do not limit.",
    gmail_sync_step_4:
      "Enter your email address and paste the app password into Aster.",
    gmail_sync_title: "Create an app password",
    gmail_wizard_app_password_error_body:
      "Your regular account password doesn’t work here. Turn on two-step verification, create an app password, and paste that password above.",
    gmail_wizard_app_password_error_title: "That password wasn't accepted",
    gmail_wizard_connect: "Connect mailbox",
    gmail_wizard_password_label: "App password",
    gmail_wizard_progress: "Step {{current}} of {{total}}",
    gmail_wizard_reveal_password: "Show app password",
    gmail_wizard_step_1_action: "Open two-step verification",
    gmail_wizard_step_1_body:
      "Your account needs two-step verification before it can create app passwords. If it’s already on, go to the next step.",
    gmail_wizard_step_1_title: "Turn on two-step verification",
    gmail_wizard_step_2_body:
      "On the App passwords page, enter a name such as Aster and click Create. Copy the 16-character password that appears, because it’s shown only once.",
    gmail_wizard_step_2_title: "Create an app password",
    gmail_wizard_step_3_body:
      "Your mailbox settings control which mail Aster can import. On the Labels tab, select Show in IMAP for All Mail, Sent Mail, and each of your labels. On the Forwarding and POP/IMAP tab, set Folder size limits to Do not limit, then click Save Changes.",
    gmail_wizard_step_3_title: "Make all your mail available",
    gmail_wizard_step_4_body:
      "Use the address of the account you created the app password for.",
    gmail_wizard_step_3_labels_action: "Open label settings",
    gmail_wizard_step_3_imap_action: "Open IMAP settings",
    gmail_wizard_step_5_title: "Paste the app password",
    gmail_wizard_step_5_body:
      "Paste the app password below, with or without spaces. Aster stores it encrypted and uses it only to sync this mailbox.",
    gmail_wizard_import_note:
      "Aster imports all your mail, including archived mail, sent mail, and labels. Large mailboxes can take a few days, and you can keep using Aster while the import runs.",
    gmail_wizard_step_4_title: "Enter your email address",
    gmail_wizard_title: "Connect your mailbox",
    last_sync_tooltip: "When this account last synced",
    not_synced_tooltip: "This account hasn’t synced yet.",
    offer_modal_action: "Claim this offer",
    offer_modal_badge: "{{percent}}% off",
    new_domain_title: "Welcome to aster.me",
    new_domain_keep_title: "Your address keeps working",
    new_domain_move_title: "Move to aster.me for free",
    new_domain_move_action: "Change your address",
    new_domain_cx_title: "aster.cx stays yours",
    new_domain_terms_title: "Updated Terms of Service",
    new_domain_terms_action: "Read the terms",
    new_domain_support_title: "Support the move",
    offer_modal_dismiss: "Not now",
    new_domain_intro:
      "aster.me is the new main domain for Aster Mail. You can sign in at mail.aster.me or app.astermail.org and see the same mailbox.",
    new_domain_keep_body:
      "Nothing changes for {{address}}. You can keep using it to send and receive mail, and you don’t need to tell your contacts or update your accounts.",
    new_domain_move_body:
      "Your name is held for you. You can change your primary address to {{address}} once, on any plan, and keep your old address.",
    new_domain_move_body_any:
      "You can change your primary address to an available name on aster.me once, on any plan, and keep your old address.",
    new_domain_cx_body:
      "Your account keeps full use of aster.cx. For new accounts, aster.cx aliases need a paid plan.",
    new_domain_terms_body:
      "We’re updating our Terms of Service along with our new website. The updated terms cover every Aster product and domain, including aster.me.",
    new_domain_support_body:
      "Aster invested {{amount}} in this domain. If you want to support Aster, choose a paid plan.",
    new_domain_support_paid:
      "Aster invested {{amount}} in this domain. Your paid plan supports that work. Thank you.",
    offer_modal_fine_print:
      "Code {{code}} applies at checkout. One use per account.",
    offer_modal_first_year_note:
      "Billed yearly. You pay {{first}} for your first year. When the discount ends, your plan renews at {{price}} a year until you cancel.",
    offer_modal_price_note: "The discount applies at checkout.",
    offer_modal_subtitle: "Move to {{plan}} at a lower price.",
    offer_modal_title: "Save {{percent}}% on your plan",
    offer_upgrade_description: "Choose a plan to use your discount.",
    offer_upgrade_title: "Your offer is waiting",
    plan_cat_advanced_aliases: "Advanced aliases",
    plan_cat_contacts: "Contacts",
    plan_cat_general: "General",
    plan_cat_mail: "Mail",
    plan_cat_security: "Security",
    plan_cat_subscriptions: "Subscriptions",
    plan_cat_support: "Support",
    plan_cat_vanguard: "Vanguard",
    plan_f_alias_bulk: "Bulk alias actions",
    plan_f_alias_csv: "Alias CSV export",
    plan_f_alias_import: "Alias import",
    plan_f_alias_no_cooldown: "No alias cooldown",
    plan_f_alias_pin: "Pinned aliases",
    plan_f_alias_transfer: "Alias transfer",
    plan_f_allowlist: "Sender allowlist",
    plan_f_biometric: "Biometric unlock",
    plan_f_blocked_senders: "Blocked senders",
    plan_f_contact_import: "Contact import",
    plan_f_contact_sync: "Contact sync (CardDAV)",
    plan_f_contacts: "Encrypted contacts",
    plan_f_cross_platform: "Web, desktop, Android, and iOS apps",
    plan_f_custom_categories: "Custom inbox categories",
    plan_f_email_export: "Email export",
    plan_f_email_import: "Email import",
    plan_f_expiration: "Expiring emails",
    plan_f_folder_auto_clean: "Automatic folder cleanup",
    plan_f_folders: "Folders and labels",
    plan_f_sort_folders: "Sort folders A to Z",
    plan_f_key_management: "Key management",
    plan_f_link_warnings: "Suspicious link warnings",
    plan_f_one_click_unsub: "One-click unsubscribe",
    plan_f_password_emails: "Password-protected emails",
    plan_f_pgp: "PGP encryption",
    plan_f_phishing: "Phishing protection",
    plan_f_quick_alias_reply: "Quick alias reply",
    plan_f_scheduled_send: "Scheduled send",
    plan_f_snooze: "Snooze emails",
    plan_f_sub_categories: "Subscription categories",
    plan_f_sub_scanner: "Subscription scanner",
    plan_f_vanguard_app_lock: "App lock",
    plan_f_vanguard_lockdown_mode: "Lockdown mode",
    plan_f_wkd: "Web key directory",
    plan_tip_alias_bulk: "Enable, disable, or delete many aliases at once.",
    plan_tip_alias_csv:
      "Export every alias, with its rules and status, as a CSV file.",
    plan_tip_alias_import: "Move aliases in from another provider in one step.",
    plan_tip_alias_no_cooldown:
      "Create aliases back to back without waiting between them.",
    plan_tip_alias_pin: "Keep the aliases you use most at the top of the list.",
    plan_tip_alias_transfer: "Move an alias to another Aster account you own.",
    plan_tip_allowlist:
      "Let named senders through even when a filter would otherwise stop them.",
    plan_tip_contact_sync:
      "Sync contacts to Contacts on macOS and iOS, DAVx5 on Android, or any CardDAV client. Requires the Aster Bridge companion app on your device.",
    plan_tip_custom_categories:
      "Create your own inbox tabs and decide what lands in each one.",
    plan_tip_email_export:
      "Download your mail as a standard archive you can open anywhere.",
    plan_tip_email_import:
      "Bring mail from another provider over IMAP, with folders intact.",
    plan_tip_expiration:
      "Set a date after which an email deletes itself from the recipient’s view.",
    plan_tip_extra_alias_domains:
      "Create aliases on extra Aster domains, not only astermail.org.",
    plan_tip_extra_alias_domains_new_domain:
      "Create aliases on extra Aster domains, not only aster.me and astermail.org.",
    plan_tip_folder_auto_clean:
      "Delete anything older than the age you set, folder by folder.",
    plan_tip_sub_scanner:
      "Find every newsletter and service you subscribed to, then unsubscribe in one place.",
    plan_tip_vanguard_app_lock:
      "Require your device passcode or biometrics every time you open Aster.",
    plan_tip_vanguard_lockdown_mode:
      "Block remote content, external links, and new senders until you turn it off.",
    plan_tip_wkd:
      "Publish your public key at your own domain so anyone can find it and write to you encrypted.",
    protocol_desc_imap:
      "Brings in new mail and folders. Changes aren’t mirrored.",
    protocol_desc_pop3: "Brings in new mail from your inbox only.",
    protocol_tooltip_imap:
      "Aster brings in new mail and folders from this account. Changes such as deletions aren’t mirrored either way.",
    protocol_tooltip_jmap:
      "JMAP is a modern sync protocol that only a few providers support.",
    protocol_tooltip_pop3:
      "Aster brings in new mail from this account’s inbox only. Changes such as deletions aren’t mirrored either way.",
    remove_account_tooltip: "Remove account",
    show_reply_buttons: "Show reply buttons",
    show_reply_buttons_description:
      "Show Reply and Forward buttons below each message. You can still reply from the message menu or with keyboard shortcuts.",
    show_inbox_footer: "Show mail list footer",
    show_inbox_footer_description:
      "Show storage use, legal links, and recent device activity below your mail list.",
    show_side_panel: "Show side panel",
    show_side_panel_description:
      "Keep contacts and other tools in a panel beside your mail.",
    stripe_secure_short: "Secured by Stripe",
    sync_now_tooltip: "Sync now",
    upgrade_external_accounts_note:
      "Upgrade to connect more external accounts.",
    usage_external_accounts: "External accounts",
    sidebar_layout: "Sidebar layout",
    sidebar_layout_description:
      "Choose the order of the sidebar sections and which ones appear.",
    reset_sidebar_layout: "Reset layout",
    sidebar_mail_section_description: "Inbox always appears in the sidebar.",
    sidebar_mail_items: "Mail items",
    sidebar_mail_items_description:
      "Choose which mailboxes appear in the Mail section.",
    sidebar_show_all_folders: "Show all folders",
    sidebar_show_all_folders_description:
      "Show every folder in the sidebar, not only the first five.",
    sidebar_spam_unread_count: "Show unread count on Spam",
    sidebar_spam_unread_count_description: "Show how many messages in Spam are unread, so real mail that lands there doesn't go unnoticed.",
    sidebar_label_unread_count: "Show unread count on labels",
    sidebar_label_unread_count_description:
      "Show how many conversations with each label are unread.",
    sidebar_move_section_up: "Move {{name}} up",
    sidebar_move_section_down: "Move {{name}} down",
    screener_tab: "Screener",
    screener_title: "Screener",
    screener_description:
      "Hold mail from people you haven't heard from before until you decide.",
    screener_hold: "Hold mail from new senders",
    screener_hold_description:
      "Everyone already in your mailbox keeps reaching you.",
    screener_scope: "Screen mail sent to",
    screener_scope_description:
      "Aliases with sender pinning are skipped, because pinning already decides who reaches them.",
    screener_scope_all: "All addresses",
    screener_scope_some: "Only some addresses",
    screener_scope_pinned:
      "Sender pinning already decides who reaches this alias",
    screener_scope_none: "Pick at least one address, or screen all of them.",
    screener_undecided: "If you don't decide",
    screener_undecided_description:
      "What happens to mail from senders you never answer.",
    screener_undecided_keep: "Keep waiting",
    screener_undecided_30: "Delete after 30 days",
    screener_undecided_90: "Delete after 90 days",
    screener_notify: "Notify me about new senders",
    screener_notify_description:
      "Get a notification when someone new is waiting.",
    screener_bypass_title: "Let these through without asking",
    screener_bypass_description: "Mail from these people skips the screener.",
    screener_bypass_contacts: "People in your contacts",
    screener_bypass_contacts_description:
      "Checked on your device. Your contacts never leave it.",
    screener_bypass_sent_to: "People you've written to",
    screener_bypass_replies: "Replies to emails you sent",
    screener_bypass_allowlist: "Senders on your allowlist",
    screener_decisions_title: "Your decisions",
    screener_decisions_description:
      "Change your mind about anyone you let in or blocked.",
    screener_decisions_search: "Search senders...",
    screener_decisions_empty: "You haven't decided about anyone yet.",
    screener_decisions_no_match: "No senders match your search.",
    screener_decision_let_in: "Let in",
    screener_decision_block: "Blocked completely",
    screener_decision_spam: "Sent to Spam",
    screener_decision_label: "Decision for {{email}}",
    screener_decisions_more: "Show more",
    screener_decisions_failed: "Couldn't load your decisions.",
    screener_decision_changed: "Decision updated",
    screener_footer:
      "Senders you let in still go through the spam filter. Senders you block also appear under Blocked.",
    screener_settings_failed: "Couldn't load screener settings.",
  },
  mail: {
    move_to_to_field: "Move to To",
    move_to_cc_field: "Move to Cc",
    move_to_bcc_field: "Move to Bcc",
    recipient_options: "Options for {email}",
    edit_recipient_address: "Edit recipient address",
    remove_recipient: "Remove {email}",
    resize_reading_pane: "Resize reading pane",
    image_size_prompt_title: "Reduce the size of images in this message?",
    image_size_prompt_description:
      "Smaller images send faster and stay within the size limits of other email providers. The original size keeps every detail.",
    image_size_reduce: "Reduce image size",
    image_size_original: "Keep original size",
    link_menu_open: "Open link",
    link_menu_copy: "Copy link",
    image_viewer_title: "Image",
    image_menu_view: "View image",
    image_menu_copy_link: "Copy link address",
    image_menu_copy: "Copy image",
    image_menu_save: "Save image",
    image_copied: "Image copied to clipboard",
    image_copy_failed: "Couldn't copy the image. Try again.",
    image_save_failed: "Couldn't save the image. Try again.",
    alias_view_sent: "View sent mail",
    alias_direction_label: "Mail direction",
    alias_direction_all: "All",
    alias_direction_received: "Received",
    alias_direction_sent: "Sent",
    alias_sent_indexing: "Older sent mail is still being indexed.",
    sender_identity_rotated:
      "This sender's encryption identity changed since you last exchanged messages. If you did not expect that, confirm it with them another way.",
    sender_identity_downgraded:
      "This sender's messages no longer carry post-quantum protection. If you did not expect that, confirm it with them another way.",
    accept_handshake_change: "Accept change",
    accept_handshake_change_failed:
      "The change couldn't be saved. To try again, choose Accept change.",
    recipient_handshake_lowered:
      "{{email}} switched to an earlier encryption version, which happens when they add an app like Aster Bridge. Your messages stay end-to-end encrypted and keep post-quantum protection. If you didn't expect this, check with them another way.",
    recipient_handshake_unsigned:
      "Aster couldn't verify the account signature on the keys for {{email}}. Before you send anything sensitive, confirm their identity another way.",
    recipient_handshake_older_opening:
      "A message from {{email}} used an earlier encryption version, which happens when they send from an app like Aster Bridge. Messages between you stay end-to-end encrypted and keep post-quantum protection. If you didn't expect this, check with them another way.",
    recipient_lane_key_missing:
      "Aster can't find the current recovery key for {{email}}, so your messages to them don't include a recovery copy. They stay end-to-end encrypted. If you didn't expect this, check with them another way.",
    recipient_identity_downgraded:
      "Messages to {{email}} no longer have post-quantum protection. If you did not expect that, confirm it with them another way.",
    sender_identity_unreadable:
      "The saved encryption key for this sender can't be read on this device, so this message can't be verified. To verify their messages again, confirm their key with them another way, then choose Trust new key.",
    repeated_delivery:
      "This message arrived more than once. If you did not expect a second copy, confirm it with the sender another way.",
    sender_identity_unverified:
      "This message can't be verified as coming from this sender. If you did not expect it, confirm it with them another way.",
    sender_identity_mismatch:
      "This message was encrypted with a key that doesn't match the key this sender published. Don't trust it until you confirm their key with them another way.",
    recipient_identity_changed:
      "The encryption key for {{email}} changed. If you did not expect that, confirm the change with them another way before you send anything sensitive.",
    message_password_requirements:
      "Use at least 12 characters, and include a number, a symbol, or both uppercase and lowercase letters.",
    recipient_identity_unconfirmed:
      "This device hasn't confirmed the encryption key for {{email}} yet. You can confirm it at any time.",
    recipient_identity_untrusted:
      "The encryption key for {{email}} changed, and the new key can't be confirmed. To send to this address, confirm the change with them another way, then choose Trust new key.",
    recipient_identity_unverifiable:
      "The keys published for {{email}} failed a signature check, so they can't be used. Try again later. If this continues, contact them another way.",
    recipient_identity_retired:
      "The encryption key offered for {{email}} is an older key that was replaced, so it can't be trusted. To send to this address, confirm their current key with them another way.",
    sender_identity_retired:
      "This sender's encryption key is an older key that was replaced, so it can't be trusted. Confirm their current key with them another way.",
    trust_new_key: "Trust new key",
    trust_new_key_failed:
      "The encryption key changed or couldn't be checked, so it wasn't trusted. To review the current key, try again.",
    encrypted_message_unavailable:
      "Couldn't decrypt this message. The sender may have used an outdated key.",
    pgp_password_protected_title: "Password-protected message",
    pgp_password_protected_description:
      "The sender encrypted this message with a password. Enter the password they shared with you to read it.",
    pgp_password_placeholder: "Password",
    pgp_password_decrypt: "Decrypt",
    pgp_password_decrypting: "Decrypting...",
    pgp_password_incorrect:
      "That password did not work. Check it with the sender and try again.",
    all_on_page_selected:
      "All {{ count }} conversations on this page are selected.",
    all_on_page_selected_one:
      "{{ count }} conversation on this page is selected.",
    select_all_in_folder:
      "Select all {{ count }} conversations in {{ folder }}",
    select_all_in_folder_one: "Select {{ count }} conversation in {{ folder }}",
    select_all_in_folder_unknown: "Select all conversations in {{ folder }}",
    all_in_folder_selected_unknown:
      "All conversations in {{ folder }} are selected.",
    all_in_folder_selected: "All {{ count }} conversations are selected.",
    all_in_folder_selected_one: "{{ count }} conversation is selected.",
    inbox: "Inbox",
    sent: "Sent",
    drafts: "Drafts",
    starred: "Starred",
    archive: "Archive",
    archive_action: "Archive",
    archive_conversation_count: "Archive conversation ({{count}} messages)",
    move_conversation_to_trash_count:
      "Move conversation to trash ({{count}} messages)",
    spam: "Spam",
    trash: "Trash",
    scheduled: "Scheduled",
    snoozed: "Snoozed",
    all_mail: "All mail",
    compose: "Compose",
    primary: "Primary",
    social: "Social",
    promotions: "Promotions",
    updates: "Updates",
    forums: "Forums",
    purchases: "Purchases",
    all: "All",
    reply: "Reply",
    reply_all: "Reply all",
    forward: "Forward",
    react: "React",
    you_reacted_with: "You reacted with {{emoji}}",
    reaction_sent: "Reaction sent",
    reacted_with: "{{name}} reacted with {{emoji}}",
    reply_subject_prefix: "Re:",
    reply_from_mismatch_title: "Reply from a different address?",
    reply_from_mismatch_message:
      "This email was received on {{ received }}, but your reply is set to send from {{ selected }}. Replying from a different address can expose it to the sender, and the reply may be rejected.",
    reply_from_mismatch_use_received: "Use received address",
    sending_disabled_badge: "Sending disabled",
    shake_feedback_prompt: "Something not working? Tell us about it.",
    shake_feedback_send: "Send feedback",
    shake_feedback_dismiss: "No thanks",
    reply_from_mismatch_banner:
      "This email was received on {{ received }}, but your reply is set to send from {{ selected }}.",
    reply_from_mismatch_banner_switch: "Send from {{ received }}",
    reply_from_mismatch_send_anyway: "Send anyway",
    reply_from_unknown_title: "Check the From address",
    reply_from_unknown_message:
      "Aster can't tell which of your addresses received this email. Your reply is set to send from {{ selected }}. To send from a different address, cancel and choose it first.",
    forward_subject_prefix: "Fwd:",
    forward_as_attachment: "Forward as attachment",
    forward_as_attachment_failed: "Couldn't attach this email. Try again.",
    priority: "Priority",
    priority_high: "High",
    priority_normal: "Normal",
    priority_low: "Low",
    high_priority: "High priority",
    low_priority: "Low priority",
    edit_subject: "Edit subject",
    reset_subject: "Reset subject",
    field_not_editable: "You can't edit this field",
    reply_quote_header: "On {{ date }}, {{ name }} wrote:",
    to: "To",
    cc: "Cc",
    bcc: "Bcc",
    subject: "Subject",
    from: "From",
    date: "Date",
    attachments: "Attachments",
    attachment_chips_more: "+{{count}} more",
    page_of_total: "Page {{current}} of {{total}}",
    page_jump_newest: "Newest",
    page_jump_oldest: "Oldest",
    page_jump_go_to: "Go to page",
    page_jump_input: "Page number",
    page_jump_invalid: "Enter a page from 1 to {{total}}",
    total_pages_label: "{{count}} pages",
    total_pages_label_one: "{{count}} page",
    loading_preview: "Loading preview\u2026",
    preview_failed: "Couldn't load the preview. To see it, open the email.",
    pdf_preview_failed:
      "This PDF can't be shown here. To open it, download it.",
    pdf_password_title: "This PDF is password-protected",
    pdf_password_description:
      "To view this PDF, enter its password. The password stays on this device.",
    pdf_password_label: "PDF password",
    pdf_password_incorrect: "That password is incorrect. Try again.",
    pdf_password_submit: "Open",
    pdf_password_protected: "Password-protected",
    translation_offer: "This message is in {{language}}.",
    translation_translate: "Translate",
    translation_translate_to: "Translate to {{language}}",
    translation_message_language: "Message language",
    translation_offer_download:
      "This message is in {{language}}. Translating it downloads a language pack.",
    translation_translate_download: "Translate ({{size}} download)",
    translation_in_progress: "Translating on your device…",
    translation_translated_from: "Translated from {{language}} on your device.",
    translation_limited_quality:
      "Translation quality may be lower for this language.",
    translation_show_original: "Show original",
    translation_show_translation: "Show translation",
    translation_showing_original: "Showing the original message.",
    translation_unavailable: "Couldn't translate this message.",
    translation_unsupported: "{{language}} is not supported yet.",
    translation_unsupported_info_title: "Why this was not translated",
    translation_unsupported_info_body:
      "Translation runs entirely on your device, so it only works for the language packs Aster ships. There is no pack for {{language}} yet, and nothing was sent to a server.",
    translation_unsupported_info_body_list:
      "Translation runs entirely on your device, so it only works for the language packs Aster ships. There is no pack for {{language}} yet. Available right now: {{languages}}. Nothing was sent to a server.",
    translation_unavailable_info_title: "Why this was not translated",
    translation_unavailable_info_body:
      "The on-device translator couldn't finish this message. This can happen when the language pack is still downloading, the message mixes several languages, or it's mostly names, numbers, and links. Nothing was sent to a server.",

    no_subject: "(No subject)",
    no_messages: "No messages",
    unread: "Unread",
    mark_as_read: "Mark as read",
    mark_as_unread: "Mark as unread",
    find_emails_from: "Find emails from {{sender}}",
    move_to: "Move to",
    move_n_conversations: "Move {{ count }} conversations",
    move_n_conversations_one: "Move {{count}} conversation",
    move_n_conversations_other: "Move {{count}} conversations",
    label: "Label",
    send: "Send",
    discard: "Discard",
    save_draft: "Save draft",
    back: "Back",
    archiving: "Archiving...",
    mark_as_spam: "Mark as spam",
    marking_as_spam: "Marking as spam...",
    move_to_trash: "Move to trash",
    moving_to_trash: "Moving to trash...",
    delete_permanently: "Delete permanently",
    deleting_permanently: "Deleting permanently...",
    sending_in: "Sending in",
    press_to_undo: "to undo",
    tap_undo_to_cancel: "Tap the undo button to cancel",
    view_message: "View message",
    open_full_view: "Open in full view",
    cancel_sending: "Cancel sending email",
    send_immediately: "Send email immediately",
    new_message: "New message",
    expand_compose: "Expand compose window",
    minimize_compose: "Minimize compose window",
    resize_compose: "Resize compose window",
    resize_image: "Resize image",
    image_options: "Image options",
    image_size_small: "Small",
    image_size_best_fit: "Best fit",
    image_size_actual: "Original size",
    image_edit_alt_text: "Edit alt text",
    image_alt_text_label: "Alt text",
    close_compose: "Close compose window",
    enter_fullscreen: "Enter fullscreen",
    exit_fullscreen: "Exit fullscreen",
    draft: "Draft",
    to_label: "To",
    cc_label: "Cc",
    bcc_label: "Bcc",
    encrypted: "Encrypted",
    snooze: "Snooze",
    unsnooze: "Unsnooze",
    pin: "Pin",
    pin_to_top: "Pin to top",
    unpin: "Unpin",
    mute: "Mute",
    print: "Print",
    view_source: "View source",
    show_plain_text: "Show as plain text",
    show_original: "Show original",
    share: "Share",
    download_file_named: "Download {{ filename }}",
    to_recipients_prefix: "to {{ recipients }}",
    received_on_prefix: "received on {{ address }}",
    received_via_alias: "delivered to your alias {{ address }}",
    alias_sender_leaked_title: "This address may have been leaked or sold",
    alias_sender_unexpected:
      "{{ domain }} isn't one of the websites you saved for {{ address }}.",
    alias_sender_ghost:
      "{{ domain }} wrote to your ghost alias {{ address }}, but you haven't written in this conversation.",
    alias_sender_disable: "Turn off this address",
    alias_sender_approve: "This sender is fine",
    exact_sent: "Sent: {{ date }}",
    exact_received: "Received: {{ date }}",
    forwarded_via: "via {{ address }}",
    forwarded_by_label: "Forwarded by",
    new_reaction: "New reaction",
    removing_returns_to_sent: "Removing it from the folder returns it to Sent.",
    move_to_folder: "Move to folder",
    apply_label: "Apply label",
    select: "Select",
    selected: "selected",
    mark_all_read: "Mark all as read",
    empty_trash: "Empty trash",
    empty_spam: "Empty spam",
    report_phishing: "Report phishing",
    not_spam: "Not spam",
    not_spam_reports_domains:
      "This reports the message's sender and link domains, and a hash of the sender's address, to Aster.",
    pending_send_failed: "Couldn’t send this message.",
    pending_send_offline:
      "Waiting for a connection. This message sends when you’re back online.",
    offline_saved_copy:
      "You’re offline. This is the copy saved on this device.",
    send_failed_title: "This message wasn’t delivered.",
    send_failed_help: "Check the address, then send the message again.",
    spam_reasons_title: "This message was moved to spam",
    spam_reason_content_analysis: "The content of this message looks like spam",
    spam_reason_spf_fail: "The sender failed SPF verification",
    spam_reason_dkim_fail: "The message failed DKIM signature verification",
    spam_reason_dmarc_fail: "The sender's domain failed DMARC authentication",
    spam_reason_missing_headers:
      "The message is missing standard email headers",
    spam_reason_reply_to_mismatch:
      "The reply address does not match the sender",
    spam_reason_future_dated: "The message is dated in the future",
    spam_reason_phishing_url:
      "It contains a link found on a phishing blocklist",
    spam_reason_phishing_domain:
      "It links to a domain associated with phishing",
    spam_reason_user_spam_learning:
      "You previously reported spam from this sender's domain",
    spam_reason_global_domain_reputation:
      "The sender's domain has a poor reputation",
    spam_reason_auth_hard_fail: "The sender could not be authenticated",
    spam_reason_sender_marked_spam: "You marked this sender as spam",
    block_sender: "Block sender",
    block_sender_spam_warning:
      "New emails from this sender go to Spam. You can unblock them later from your blocklist.",
    block_sender_confirm_message:
      "Block {{email}}? You won't receive emails from them anymore.",
    blocking: "Blocking...",
    block: "Block",
    unblock_sender: "Unblock sender",
    unsubscribe: "Unsubscribe",
    copy_code: "Copy code",
    copy_code_value: "Copy code {{code}}",
    code_card_title: "Your code",
    code_card_caption: "Aster found this code on your device.",
    copy_subject: "Copy subject",
    code_copied: "Code copied",
    subject_copied: "Subject copied",
    load_all_thread_messages: "Load all messages",
    load_external_content: "Load external content",
    external_content_hidden: "External content is hidden",
    show_external_content: "Show content",
    trackers_blocked_count: "Trackers blocked: {{count}}",
    trackers_stay_blocked: "Trackers stay blocked when you show content.",
    always_load_images_from: "Always load images from {{domain}}",
    image_loading_settings: "Image settings",
    image: "image",
    images: "images",
    tracker: "tracker",
    trackers: "trackers",
    font: "font",
    fonts: "fonts",
    stylesheet: "stylesheet",
    unsubscribe_title: "Unsubscribe",
    unsubscribe_from_sender_title: "Unsubscribe from {{name}}?",
    unsubscribe_from_list_title: "Unsubscribe from this list?",
    unsubscribe_one_click_body:
      "Aster Mail sends the unsubscribe request for you.",
    unsubscribe_mailto_body: "Aster Mail sends an unsubscribe email for you.",
    unsubscribe_link_body:
      "This sender handles unsubscribe requests on its website.",
    unsubscribe_senders_title: "Unsubscribe from {{count}} senders?",
    unsubscribe_senders_title_one: "Unsubscribe from {{count}} sender?",
    unsubscribe_bulk_body:
      "Aster Mail sends an unsubscribe request to each sender that accepts one.",
    unsubscribe_confirm_message: "Unsubscribe from this mailing list?",
    manual_unsubscribe_link: "Manual unsubscribe link:",
    max_composers_warning:
      "You can have up to three compose windows open at once. To start a new one, close one. Your drafts are saved.",
    edit_draft: "Edit draft",
    schedule: "Schedule",
    scheduling: "Scheduling",
    saved: "Saved",
    write_message: "Write your message...",
    show_quoted_text: "Show quoted text",
    hide_quoted_text: "Hide quoted text",
    remove_quoted_text: "Remove quoted text",
    edit_quoted_text: "Edit quoted text",
    quoted_text_removed: "Quoted text removed",
    restore_quoted_text: "Restore",
    quote_withheld:
      "The original text isn't included because it came from an encrypted message.",
    reply_without_quote: "The original text isn't included in this reply.",
    include_quoted_text: "Include text",
    quote_withheld_with_attachments:
      "The original text and attachments aren't included because they came from an encrypted message. Attachments: {{names}}",
    include_text_and_attachments: "Include text and attachments",
    quote_check_recipients:
      "The original text came from an encrypted message. Check the recipients before you send it.",
    confirm_quote_recipients: "Confirm recipients",
    quote_choice_title: "Include the original text?",
    quote_choice_body:
      "This text came from an encrypted message. If you include it, everyone you send this to can read it.",
    quote_choice_body_with_attachments:
      "This text and these attachments came from an encrypted message. If you include them, everyone you send this to can read them. Attachments: {{names}}",
    leave_out_quoted_text: "Leave out",
    attach_encrypted_title: "Attach this message?",
    attach_encrypted_body:
      "This message was encrypted when you received it. The attached copy is decrypted, so everyone you send it to can read it.",
    attach_message_action: "Attach",
    show_forwarded: "Show forwarded",
    hide_forwarded: "Hide forwarded",
    delete_this_draft: "Delete this draft?",
    all_emails: "All emails",
    unread_only: "Unread only",
    read_only: "Read only",
    with_attachments: "With attachments",
    filter: "Filter",
    sort_by: "Sort by",
    sort_date: "Date",
    sort_field_sender: "Sender",
    sort_field_subject: "Subject",
    sort_field_size: "Size",
    sort_a_to_z: "A to Z",
    sort_z_to_a: "Z to A",
    sort_largest_first: "Largest first",
    sort_smallest_first: "Smallest first",
    sort_waiting_for_index:
      "Available when search finishes indexing ({{percent}}%)",
    sort_not_with_categories: "Not available with inbox categories",
    sort_only_by_date_here: "Only sorted by date here",
    list_load_more_failed: "Couldn't load more emails.",
    newest_first: "Newest first",
    oldest_first: "Oldest first",
    views: "Views",
    quick_actions: "Quick actions",
    archive_all_read_emails: "Archive all read emails",
    delete_emails_older_than_30_days: "Delete emails older than 30 days",
    sender_actions: "Sender actions",
    archive_all_from_sender: "Archive all from sender...",
    delete_all_from_sender: "Delete all from sender...",
    move_all_from_sender: "Move all from sender to...",
    smart_actions: "Smart actions",
    snooze_similar_emails: "Snooze similar emails",
    bulk_unsubscribe: "Bulk unsubscribe",
    archive_all_newsletters: "Archive all newsletters",
    scanning_for_newsletters: "Scanning for newsletters...",
    archiving_newsletters: "Archiving newsletters...",
    mark_all_read_confirm_title: "Mark all as read?",
    mark_all_read_confirm_message:
      "This marks every unread email in your inbox as read.",
    archive_all_read_confirm_title: "Archive all read emails?",
    archive_all_read_confirm_message:
      "This archives every read email in your inbox. You can undo this right after.",
    delete_old_confirm_title: "Delete emails older than 30 days?",
    delete_old_confirm_message:
      "This moves every email older than 30 days to Trash. You can undo this right after.",
    delete_all: "Delete all",
    archive_subtitle: "Messages you archive appear here",
    trash_subtitle: "Deleted messages appear here",
    trash_auto_delete_notice:
      "Messages are deleted {{ days }} days after they move to Trash.",
    spam_auto_delete_notice:
      "Messages in Spam are deleted after {{ days }} days.",
    trash_auto_delete_notice_family:
      "Messages are deleted {{ days }} days after they move to Trash, as set by your family admin.",
    spam_auto_delete_notice_family:
      "Messages in Spam are deleted after {{ days }} days, as set by your family admin.",
    compose_email: "Compose email",
    one_hour_option: "1 hour",
    twenty_four_hours_option: "24 hours",
    seven_days_option: "7 days",
    thirty_days_option: "30 days",
    search_messages: "Search your messages...",
    search_by_sender: "Search by sender",
    filter_by_attachments: "Filter by attachments",
    filter_by_status: "Filter by status",
    search_by_recipient: "Search by recipient",
    search_in_subject: "Search in subject",
    searching: "Searching...",
    empty_trash_button: "Empty trash",
    empty_spam_button: "Empty spam",
    archived_label: "Archived",
    write_reply: "Write your reply...",
    trash_messages_confirmation:
      "The selected messages move to Trash, and you can restore them from there.",
    delete_messages_title: "Delete messages",
    delete_messages_confirmation:
      "This permanently deletes the selected messages. This can't be undone.",
    confirm_bulk_action_title: "Confirm bulk action",
    bulk_action_index_not_ready:
      "This tab is still being indexed. Try again in a moment.",
    bulk_action_index_building:
      "This tab is still being indexed. Your action starts as soon as the index is ready.",
    bulk_action_index_capped:
      "This tab has too many conversations to update at once. Select conversations and try again.",
    archive_messages_confirmation: "Archive the selected messages?",
    spam_email_sender_message:
      "This message moves to Spam, along with other messages from this sender in this view. New messages from this sender go to Spam too.",
    mark_spam_title: "Mark as spam?",
    mark_spam_confirmation: "Mark the selected messages as spam?",
    archive_email_title: "Archive email?",
    delete_email_confirmation:
      "This permanently deletes the email. This can't be undone.",
    empty_trash_confirmation:
      "This permanently deletes everything in Trash. This can't be undone.",
    empty_tag_subtitle: "Messages with this label appear here",
    self_destructs_in: "Self-destructs in {{time}}",
    expires_in_time: "Expires in {{time}}",
    cancel_scheduled_confirmation:
      "This cancels the scheduled email. You can't undo this, but your draft is saved.",
    shipping_label_created: "Label created",
    shipping_shipped: "Shipped",
    shipping_in_transit: "In transit",
    shipping_out_for_delivery: "Out for delivery",
    shipping_delivered: "Delivered",
    shipping_delivery_exception: "Delivery exception",
    shipping_status_unknown: "Status unknown",
    bold: "Bold",
    italic: "Italic",
    underline: "Underline",
    strikethrough: "Strikethrough",
    blockquote: "Blockquote",
    horizontal_rule: "Horizontal rule",
    bullet_list: "Bullet list",
    numbered_list: "Numbered list",
    insert_link: "Insert link",
    insert_image: "Insert image",
    attach_file: "Attach file",
    text_alignment: "Text alignment",
    text_formatting: "Text formatting",
    align_left: "Align left",
    align_center: "Align center",
    align_right: "Align right",
    add_file: "Add file",
    drop_to_attach: "Drop here to attach",
    attaching_original_files: "Attaching original files",
    compose_total_size: "Total size",
    display_text_placeholder: "Display text",
    url_placeholder: "https://example.com",
    insert_link_title: "Insert link",
    add_link_to_selection: 'Add a link to "{{text}}"',
    url_label: "URL",
    link_text_optional: "Link text (optional)",
    schedule_send: "Schedule send",
    insert_template: "Insert template",
    insert_signature: "Insert signature",
    no_signature: "No signature",
    self_destruct: "Self-destruct",
    self_destruct_after: "Self-destruct after",
    self_destruct_tooltip:
      "This email will be permanently deleted after the timer expires",
    search_history: "Search history",
    search_error: "Couldn't finish the search. Try again.",
    delete_draft_confirmation:
      "This permanently deletes the draft and any unsaved changes.",
    plain_text_warning:
      "Switching to plain text removes all formatting from this draft, and you can't restore it. Your other drafts aren't affected.",
    remove_formatting: "Remove formatting",
    font_color: "Font color",
    highlight_color: "Highlight color",
    remove_highlight: "Remove highlight",
    write_message_placeholder: "Write message",
    enter_password_placeholder: "Enter password...",
    folder: "Folder",
    empty_inbox_title: "Your inbox is empty",
    empty_inbox_subtitle: "New messages appear here",
    empty_all_title: "No messages",
    empty_all_subtitle:
      "Everything in your account except spam and trash appears here",
    empty_sent_title: "No sent messages",
    empty_sent_subtitle: "Messages you send appear here",
    empty_drafts_title: "No drafts",
    empty_drafts_subtitle: "Messages you start but don't send are saved here",
    empty_starred_title: "No starred messages",
    empty_starred_subtitle: "Star a message to find it here later",
    empty_archive_title: "No archived messages",
    empty_spam_title: "No spam",
    empty_spam_subtitle: "Messages marked as spam appear here",
    empty_trash_title: "Trash is empty",
    empty_snoozed_title: "No snoozed messages",
    empty_snoozed_subtitle:
      "Snoozed messages appear here until they return to your inbox",
    empty_scheduled_title: "No scheduled messages",
    empty_scheduled_subtitle: "Messages you schedule to send later appear here",
    empty_alias_title: "No messages for this alias",
    empty_alias_subtitle: "Messages sent to or from this alias appear here",
    list_loading: "Loading",
    list_offline_waiting: "You're offline. Your mail loads when you reconnect.",
    list_load_failed_title: "Your mail didn't load",
    empty_folder_title: "This folder is empty",
    empty_folder_subtitle: "Messages you move to this folder appear here",
    empty_tag_title: "No messages with this label",
    empty_folder_named_title: "{{name}} is empty",
    empty_tag_named_title: "No messages labeled {{name}}",
    empty_alias_named_title: "No messages for {{name}}",
    empty_default_subtitle: "No messages to show",
    add_label: "Add label",
    later_today_snooze: "Later today (4 hours)",
    tomorrow_snooze: "Tomorrow (9 AM)",
    this_weekend_snooze: "This weekend",
    next_week_snooze: "Next week",
    next_month_snooze: "Next month",
    pick_date_time: "Pick date and time",
    restore: "Restore",
    move_to_inbox: "Move to inbox",
    move_to_category: "Move to category",
    menu_applies_to_selection: "Applies to {count} selected",
    menu_applies_to_all: "Applies to all {count} messages",
    menu_applies_to_all_one: "Applies to {count} message",
    moved_to_category: "Moved to category",
    drop_to_move_here: "Drop to move here",
    tab_new_count: "new",
    tab_unread_count: "{{count}} unread",
    category_empty_primary_title: "Nothing in Inbox",
    category_empty_primary_desc:
      "Your personal messages and conversations appear here.",
    category_empty_promotions_title: "No promotions",
    category_empty_promotions_desc:
      "Deals, sales, and marketing emails appear here, away from the rest of your mail.",
    category_empty_social_title: "No social updates",
    category_empty_social_desc:
      "Messages from social networks and communities appear here.",
    category_empty_updates_title: "No notifications",
    category_empty_updates_desc:
      "Receipts, confirmations, and bills appear here.",
    category_empty_forums_title: "No discussions",
    category_empty_forums_desc:
      "Messages from mailing lists and discussion groups appear here.",
    category_empty_finance_title: "No finance emails",
    category_empty_finance_desc:
      "Statements, invoices, and alerts from banks and financial services appear here.",
    category_empty_travel_title: "No travel emails",
    category_empty_travel_desc:
      "Bookings, itineraries, and confirmations appear here.",
    category_empty_shopping_title: "No shopping emails",
    category_empty_shopping_desc:
      "Order confirmations and shipping updates appear here.",
    category_empty_newsletters_title: "No newsletters",
    category_empty_newsletters_desc:
      "Digests and mailing lists you subscribe to appear here.",
    category_empty_transactions_title: "No purchases",
    category_empty_transactions_desc:
      "Orders, payments, and receipts from stores and services appear here.",
    filter_empty_title: "No messages match this filter",
    filter_empty_clear: "Clear filter",
    category_empty_custom_desc:
      "Emails matching this category's rules appear here.",
    report_spam: "Report spam",
    clear_selection: "Clear selection",
    archive_email_question: "Archive email?",
    move_to_trash_question: "Move to trash?",
    archive_email_message: "This email will be moved to your Archive folder.",
    trash_email_message: "This email will be moved to your Trash folder.",
    toggle_filters: "Toggle filters",
    advanced_search: "Advanced",
    save_search: "Save this search",
    clear_search_data: "Clear search data",
    cancel_scheduled_email: "Cancel scheduled email",
    email_content: "Email content",
    remove_attachment: "Remove attachment",
    keep_scheduled: "Keep scheduled",
    cancelling: "Canceling...",
    cancel_email: "Cancel email",
    go_to_inbox: "Go to Inbox",
    go_to_sent: "Go to Sent",
    go_to_drafts: "Go to Drafts",
    go_to_starred: "Go to Starred",
    go_to_archive: "Go to Archive",
    go_to_trash: "Go to Trash",
    go_to_spam: "Go to Spam",
    go_to_scheduled: "Go to Scheduled",
    go_to_all_mail: "Go to All Mail",
    view_inbox: "View your inbox",
    view_sent: "View sent emails",
    view_drafts: "View draft emails",
    view_starred: "View starred emails",
    view_archived: "View archived emails",
    view_deleted: "View deleted emails",
    view_spam: "View spam emails",
    view_scheduled: "View scheduled emails",
    view_all_mail: "View all emails",
    start_new_message: "Start writing a new message",
    mark_all_unread_as_read: "Mark all unread emails as read",
    move_read_to_archive: "Move all read emails to archive",
    move_old_to_trash: "Move old emails to trash",
    star_all_unread: "Star all unread emails",
    add_star_unread: "Add star to all unread messages",
    remove_all_stars: "Remove all stars",
    unstar_all: "Unstar all starred emails",
    permanently_delete_trash: "Permanently delete all items in trash",
    move_spam_to_trash: "Move all spam emails to trash",
    check_new_emails: "Check for new emails",
    switch_to_light: "Switch to light mode",
    switch_to_dark: "Switch to dark mode",
    toggle_theme: "Toggle between light and dark theme",
    open_settings: "Open settings",
    configure_preferences: "Configure your preferences",
    view_keyboard_shortcuts: "View all keyboard shortcuts",
    log_out_label: "Sign out",
    log_out_account: "Sign out of your account",
    category_navigation: "Navigation",
    category_mail: "Mail",
    category_view: "View",
    sort_relevance: "Relevance",
    sort_newest: "Newest first",
    sort_oldest: "Oldest first",
    sort_sender: "Sender name",
    filter_today: "Today",
    filter_yesterday: "Yesterday",
    filter_this_week: "This week",
    filter_last_week: "Last week",
    filter_this_month: "This month",
    filter_last_month: "Last month",
    date_group_today: "Today",
    date_group_yesterday: "Yesterday",
    date_group_this_week: "This week",
    date_group_last_week: "Last week",
    date_group_this_month: "This month",
    date_group_last_month: "Last month",
    date_group_older: "Older",
    sender_group_unknown: "Unknown sender",
    filter_has_attachment: "Has attachment",
    filter_unread: "Unread",
    filter_starred: "Starred",
    filter_attachments: "Attachments",
    mark_read_title: "Mark read",
    mark_unread_title: "Mark unread",
    star_title: "Star",
    unstar_title: "Unstar",
    has_attachments_search: "Has attachments",
    has_pdf_search: "Has PDF files",
    unread_emails_search: "Unread emails",
    starred_emails_search: "Starred emails",
    in_sent_folder: "In sent folder",
    after_date_search: "After date",
    search_exact_match: "Exact match",
    from_today_search: "From today",
    exclude_sender: "Exclude sender",
    please_enter_name: "Please enter a name",
    contact: "Contact",
    emails: "Emails",
    recent_searches: "Recent searches",
    saved_searches: "Saved searches",
    result_cache: "Result cache",
    query: "Query",
    enter_search_name: "Enter a name for this search...",
    no_results_for: "No results for \u201c{{query}}\u201d",
    try_search_operators: "Try refining your search with operators",
    search_operators: "Search operators",
    search_by_sender_subject_content: "Search by sender, subject, or content",
    has_attachments: "Has attachments",
    search_in: "Search in",
    from_date: "From date",
    to_date: "To date",
    search_scope_label: "Search",
    search_scope_all: "All mail",
    search_from_placeholder: "name@example.com",
    search_to_placeholder: "name@example.com",
    search_subject_placeholder: "Words in the subject",
    search_has_words_placeholder: "Words anywhere in the message",
    search_does_not_have_placeholder: "Words to leave out",
    search_has_words: "Has the words",
    search_section_message: "Message",
    search_section_filters: "Filters",
    search_does_not_have: "Doesn\u2019t have",
    search_size_label: "Size",
    search_size_op: "Size comparator",
    search_size_unit: "Size unit",
    search_size_greater: "greater than",
    search_size_less: "less than",
    search_date_within: "Date within",
    search_within_any: "Any time",
    search_within_1_day: "1 day",
    search_within_3_days: "3 days",
    search_within_1_week: "1 week",
    search_within_2_weeks: "2 weeks",
    search_within_1_month: "1 month",
    search_within_3_months: "3 months",
    search_within_6_months: "6 months",
    search_within_1_year: "1 year",
    search_message_content: "Search message content",
    create_filter: "Create filter",
    search_placeholder_hint: "Search mail, contacts, and folders",
    no_results_found: "No results found",
    search_filters_active:
      "Filters are active. Clear them to see more results.",
    clear_filters: "Clear filters",
    chip_date_range: "{{ from }} to {{ to }}",
    try_adjusting_filters:
      "Try adjusting your filters or search for something else",
    no_emails_match_query: "No emails match \u201c{{query}}\u201d",
    showing_results_for: "Showing results for \u201c{{corrected}}\u201d",
    search_instead_for: "Search instead for \u201c{{original}}\u201d",
    more_folders_count: "+{{count}} more folders",
    folder_item_count: "{{count}} items",
    folder_item_count_singular: "{{count}} item",
    view_all_results: "View all results for \u201c{{query}}\u201d",
    folders: "Folders",
    showing_results: "Showing {{shown}} of {{total}} results",
    indexing: "Indexing",
    indexing_messages: "Indexing messages...",
    message_download_status:
      "Message download status: {{done}} out of {{total}}",
    message_download_count: "Messages downloaded: {{done}}",
    estimated_time_remaining: "Estimated time remaining: {{duration}}",
    download_paused: "Downloading paused",
    pause_download_action: "Pause",
    resume_download_action: "Resume",
    search_index_title: "Indexing mail",
    search_index_paused_title: "Indexing paused",
    search_index_progress: "{{done}} of {{total}} indexed",
    search_index_progress_unknown: "{{done}} indexed",
    search_index_why:
      "Your mail is end-to-end encrypted, so only your device can search it. Aster downloads your message list and decrypts the sender, subject, and date into a private index kept in this browser. The index is built once for each browser or device you sign in on, then updated quietly as mail arrives, changes, or is deleted. Matches appear while it runs, and you can pause it at any time.",
    search_index_why_content:
      "Content search is on, so message text is indexed too. This takes longer and uses more storage on this device.",
    search_index_resume: "Resume",
    search_searching_title: "Searching your mail",
    search_index_preparing: "Getting your private index ready",
    search_index_eta_under_minute: "Less than a minute left",
    search_index_eta_minutes: "About {{value}} minutes left",
    search_index_eta_minutes_one: "About {{value}} minute left",
    search_index_eta_hours: "About {{value}} hours left",
    search_index_eta_hours_one: "About {{value}} hour left",
    search_index_live_hint: "Matches appear as soon as they are found.",
    search_searching_more: "Searching more mail",
    search_index_why_label: "Why search needs an index",
    searching_message_content: "Search message content",
    search_taking_too_long: "Search is taking too long",
    search_refine_terms: "Try refining your search with more specific terms.",
    refine_your_search_action: "Refine your query",
    turn_off_indexing_action: "Turn off indexing",
    search_message_content_help: "About message content search",
    search_message_content_help_body:
      "Your messages are end-to-end encrypted, so they have to be downloaded and indexed on this device before their text can be searched. This may use significant storage. The index never leaves this device and is removed when you sign out.",
    active_filters: "Active filters:",
    quick_filters: "Quick filters:",
    larger_than_search: "Larger than 5 MB",
    op_search_by_sender: "Search by sender",
    op_search_by_recipient: "Search by recipient",
    op_search_in_subject: "Search in subject",
    op_has_attachments: "Has attachments",
    op_has_pdf: "Has PDF attachments",
    op_has_image: "Has image attachments",
    op_has_document: "Has document attachments",
    op_has_spreadsheet: "Has spreadsheet attachments",
    op_has_video: "Has video attachments",
    op_has_audio: "Has audio attachments",
    op_has_archive: "Has archive attachments",
    op_unread_emails: "Unread emails",
    op_starred_emails: "Starred emails",
    op_read_emails: "Read emails",
    op_in_inbox: "In inbox",
    op_in_sent: "In sent folder",
    op_in_trash: "In trash",
    op_in_drafts: "In drafts",
    chip_any_time: "Any time",
    chip_last_7_days: "Last 7 days",
    chip_last_30_days: "Last 30 days",
    chip_last_6_months: "Last 6 months",
    chip_last_year: "Last year",
    chip_older_than_year: "Older than a year",
    chip_custom_range: "Custom range",
    chip_has_attachment: "Has attachment",
    chip_attachment_image: "Image",
    chip_attachment_document: "Document",
    chip_attachment_pdf: "PDF",
    chip_attachment_video: "Video",
    chip_is_unread: "Unread",
    chip_name_or_email: "Name or email",
    chip_no_people: "No matching people",
    chip_advanced_search: "Advanced search",
    chip_everywhere: "Everywhere",
    chip_everywhere_hint: "Includes spam and trash",
    spam_trash_hidden_notice:
      "Some messages in Spam and Trash match your search.",
    search_index_partial:
      "Your mail isn't fully indexed on this device yet, so some messages might be missing from these results.",
    search_index_incomplete:
      "Part of your search index couldn't be read on this device, so some messages might be missing from these results.",
    view_spam_trash_messages: "View messages",
    search_scope_anywhere: "Mail, Spam, and Trash",
    op_in_anywhere: "Everywhere, including spam and trash",
    op_before_date: "Before date (YYYY-MM-DD)",
    op_after_date: "After date (YYYY-MM-DD)",
    op_from_today: "From today",
    op_from_yesterday: "From yesterday",
    op_from_this_week: "From this week",
    op_from_last_week: "From last week",
    op_from_this_month: "From this month",
    op_from_last_month: "From last month",
    op_larger_than: "Larger than size (e.g., 5mb)",
    op_smaller_than: "Smaller than size (e.g., 1mb)",
    op_size_range: "Size range (e.g., 1mb-10mb)",
    op_search_filename: "Search attachment filename",
    op_search_by_label: "Search by label",
    op_search_by_folder: "Search by folder",
    op_search_by_message_id: "Search by message ID",
    op_exclude_sender: "Exclude sender",
    op_without_attachments: "Without attachments",
    navigate: "Navigate",
    load_more_results: "Load more results ({{remaining}} remaining)",
    contacts: "Contacts",
    scheduled_for: "Scheduled for",
    scheduled_send_failed_sending_disabled:
      "This scheduled message wasn't sent because sending is off for its From address. To send it, turn on sending for that address in Settings and schedule it again.",
    scheduled_send_failed:
      "This message couldn't be sent. Choose a new send time to try again.",
    spam_email_message: "This email will be moved to your Spam folder.",
    delete_permanently_question: "Delete permanently?",
    empty_spam_folder_question: "Empty spam folder?",
    empty_spam_description:
      "This permanently deletes all {{count}} messages in Spam. This can't be undone.",
    empty_spam_description_one:
      "This permanently deletes {{count}} message in Spam. This can't be undone.",
    empty_trash_question: "Empty trash?",
    empty_trash_description:
      "This permanently deletes all {{count}} messages in Trash. This can't be undone.",
    empty_trash_description_one:
      "This permanently deletes {{count}} message in Trash. This can't be undone.",
    folder_not_found_title: "Couldn't find this folder",
    folder_not_found_subtitle:
      "This folder may have been deleted or never existed. Choose another folder from the sidebar.",
    tag_not_found_title: "Couldn't find this label",
    tag_not_found_subtitle:
      "This label may have been deleted or never existed. Choose another label from the sidebar.",
    folder_locked_title: "This folder is locked.",
    enter_password_to_access: 'To open "{{folder}}", enter your password.',
    shortcut_next_email: "Next email",
    shortcut_previous_email: "Previous email",
    shortcut_open_email: "Open email",
    shortcut_close_back: "Close / back to list",
    shortcut_delete_trash: "Delete / trash",
    shortcut_star_unstar: "Star / unstar",
    shortcut_compose_new: "Compose new email",
    shortcut_search: "Search",
    shortcut_command_palette: "Command palette",
    shortcut_show_shortcuts: "Show shortcuts",
    shortcut_section_writing: "While writing",
    shortcut_focus_to: "Go to the To field",
    shortcut_focus_from: "Go to the From field",
    shortcut_focus_subject: "Go to the subject",
    shortcut_add_cc: "Add Cc recipients",
    shortcut_add_bcc: "Add Bcc recipients",
    shortcut_next_field: "Next field",
    shortcut_previous_field: "Previous field",
    shortcut_indent: "Increase indent",
    shortcut_outdent: "Decrease indent",
    shortcut_paste_plain: "Paste as plain text",
    shortcut_redo: "Redo",
    important: "Important",
    sent_by_me: "Sent by me",
    most_recent: "Most recent",
    use_arrows_to_navigate: "Use the arrows above to navigate between pages",
    end_of_results: "End of results",
    open_in_new_window: "Open in new window",
    add_password: "Add password",
    require_password_to_view: "Require password to view",
    pick_expiration: "Pick expiration",
    set_expiration: "Set expiration",
    password_description:
      "Recipients will need this password to view the email",
    no_password: "No password",
    replying_to: "Replying to {{name}}",
    reply_sent_successfully: "Reply sent",
    successfully_unsubscribed: "Unsubscribed",
    unsubscribe_failed: "Couldn't unsubscribe. Try again later.",
    unsubscribe_on_website: "Unsubscribe from this sender on their website.",
    unsubscribe_not_confirmed:
      "The sender didn't confirm. Unsubscribe on their website.",
    unsubscribe_use_email_link: "Use the unsubscribe link in the email.",
    unsubscribe_some_need_website:
      "Some senders need you to unsubscribe on their website.",
    open_page: "Open page",
    keep_subscription: "Keep subscription",
    open_unsubscribe_page: "Open unsubscribe page",
    stop_receiving_from: "Stop receiving emails from",
    send_email: "Send email",
    order_number: "Order #{{id}}",
    items: "Items",
    more_items_count: "+{{count}} more items",
    more_items_count_one: "+{{count}} more item",
    card_ending_in: "Card ending in {{last_four}}",
    purchase_extraction_privacy:
      "Extracted locally from your email, so nothing is sent to our servers.",
    receipt_from: "Receipt from {{merchant}}",
    receipt_number: "Receipt #{{id}}",
    receipt_review_looks_right: "Looks right",
    receipt_review_not_right: "Not right?",
    receipt_review_title: "Correct the details",
    receipt_review_hide: "Hide this card",
    receipt_review_saved:
      "Receipt details updated. Future receipts from this sender use the corrected name.",
    receipt_review_thanks: "Thanks for your feedback",
    view_receipt: "View receipt",
    view_order: "View order",
    receipt_payment: "Payment",
    order_from: "Order from {{merchant}}",
    package_from: "Package from {{carrier}}",
    order_details: "Order details",
    ordered_on: "Ordered {{date}}",
    merchant: "Merchant",
    merchant_placeholder: "Store or company name",
    add_subject_placeholder: "Add a subject",
    order_number_label: "Order number",
    show_details: "Show details",
    hide_details: "Hide details",
    tracking_number: "Tracking number",
    delivered_on: "Delivered {{date}}",
    expected_by: "Expected by {{date}}",
    shipped_on: "Shipped {{date}}",
    shipment_update: "Shipment update",
    track_package: "Track package",
    external_content_blocked: "External content blocked ({{message}})",
    tracking_protection: "Tracking protection",
    spy_pixels_blocked: "Spy pixels blocked",
    links_cleaned: "Links cleaned",
    email_is_clean: "No tracking elements were detected in this email.",
    param_removed_from_n_links: "{{param}} removed from {{count}} link(s)",
    n_blocked: "{{count}} blocked",
    message_deleted: "This message was deleted",
    unknown_recipient: "(unknown recipient)",
    lines_count: "{{count}} lines",
    lines_count_one: "{{count}} line",
    message_label: "message",
    messages_label: "messages",
    star: "Star",
    unstar: "Unstar",
    mark_unread: "Mark unread",
    mark_read: "Mark read",
    official_sender: "Official Aster address",
    official_sender_desc:
      "This message is from an official Aster address. Aster will never ask for your password or recovery phrase by email.",
    system_sender_no_replies:
      "This address sends automated messages and can't receive replies.",
    verified_sender: "Verified domain",
    verified_sender_desc:
      "Aster's servers checked that the sender owns {{domain}}.",
    sender_warning_title: "Check the sender's address",
    sender_warning_address_in_name:
      "The sender's name shows {{claimed}}, but this message comes from {{address}}.",
    sender_warning_lookalike_name:
      "The sender's name is written to look like {{claimed}}, but this message comes from {{address}}.",
    sender_warning_brand_name:
      "The sender's name mentions {{claimed}}, but this message comes from {{address}}, which isn't an address that {{claimed}} is known to use.",
    sender_warning_home_brand_name:
      "This message isn't from Aster. It comes from {{address}}. Aster never asks for your password or recovery phrase by email.",
    sender_warning_lookalike_domain:
      "The domain {{domain}} looks like {{claimed}}, but it's a different domain.",
    sender_contact_notice:
      "This sender has the same name as your contact {{name}}, but uses a different address.",
    sender_reply_to_notice:
      "Replies to this message go to {{address}}, which is on a different domain than the sender.",
    email_auth_unverified: "Unverified",
    email_auth_unverified_desc:
      "Aster couldn't confirm that {{domain}} sent this message. Before you open links or attachments, check that you know the sender.",
    email_auth_label: "Sender authentication: {{verdict}}",
    email_auth_partial: "Inconclusive checks",
    email_auth_partial_desc:
      "Some checks gave unusual results for {{domain}}. Be careful with links and attachments.",
    email_auth_failed: "Authentication failed",
    email_auth_failed_desc:
      "This message failed the checks that confirm it was sent by {{domain}}. It may be spoofed.",
    email_auth_source: "Checked by Aster when the message arrived.",
    email_auth_details_label: "Authentication:",
    email_auth_status_pass: "Passed",
    email_auth_status_fail: "Failed",
    email_auth_status_none: "Not used",
    email_auth_status_missing: "Not checked",
    mailed_by_label: "Mailed by:",
    signed_by_label: "Signed by:",
    reply_to_label: "Reply-To:",
    authentication_section: "Authentication",
    reply_to_other_domain:
      "Replies go to a different domain than the sender's.",
    mailing_list_label: "Mailing list:",
    list_unsubscribe_available: "Unsubscribe link included",
    email_auth_summary_authenticated:
      "The checks confirm that {{domain}} sent this message.",
    email_auth_summary_unverified:
      "The checks couldn't confirm that {{domain}} sent this message.",
    email_auth_summary_unavailable:
      "Authentication results aren't available for this message.",
    email_auth_spf_pass:
      "The sending server is allowed to send mail for this domain.",
    email_auth_spf_fail:
      "The sending server isn't allowed to send mail for this domain.",
    email_auth_dkim_pass:
      "The signature is valid, so the message wasn't changed after it was signed.",
    email_auth_dkim_fail:
      "The signature is invalid, or the message was changed after it was signed.",
    email_auth_dmarc_pass: "The message meets the sender domain's policy.",
    email_auth_dmarc_fail:
      "The message doesn't meet the sender domain's policy. The sender may not be who they claim to be.",
    email_auth_check_none: "The sender's domain doesn't use this check.",
    email_auth_check_missing: "No result was recorded for this check.",
    email_auth_check_other: "The check gave an unusual result: {{value}}.",
    header_help_received:
      "A server that handled this message on its way to you. The top one is the most recent.",
    header_help_return_path:
      "Where bounces are sent. SPF checks this address's domain.",
    header_help_authentication_results:
      "The SPF, DKIM and DMARC results, written by the server that checked them.",
    header_help_received_spf:
      "The SPF result: whether the sending server may send mail for the domain.",
    header_help_dkim_signature:
      "A signature added by the sending domain, so changes to the message can be detected.",
    header_help_arc:
      "Keeps the original check results when a forwarder or mailing list passes the message on.",
    header_help_message_id: "A unique identifier the sender gave this message.",
    header_help_list_unsubscribe: "How to unsubscribe from this mailing list.",
    header_help_spam: "The spam filter's verdict and score.",
    header_added_before_aster: "Added before reaching Aster - not verified",
    headers_formatted: "Formatted",
    headers_raw: "Raw",
    headers_view_label: "Headers view",
    copy_message_id: "Copy message ID",
    message_details: "Message details",
    message_headers: "Message headers",
    message_id_label: "Message ID:",
    size_label: "Size:",
    encryption_label: "Encryption:",
    format_label: "Format:",
    format_html: "HTML",
    format_plain_text: "Plain text",
    format_html_and_plain_text: "HTML and plain text",
    location_label: "Location:",
    zero_access_encrypted: "End-to-end encrypted",
    download_headers: "Download",
    copy_headers: "Copy",
    headers_copied: "Headers copied",
    no_raw_headers: "Raw headers are not available for this message.",
    show_headers: "Show full headers",
    hide_headers: "Hide headers",
    hide_source: "Hide source",
    view_dark_mode: "View in dark mode",
    exit_dark_mode: "View in light mode",
    view_all_dark_mode: "View all in dark mode",
    exit_all_dark_mode: "Exit all dark mode",
    sent_label: "Sent",
    scheduled_label: "Scheduled",
    trashed_label: "Trashed",
    spam_label: "Spam",
    spam_tip_general: "This message is in your Spam folder.",
    spam_tip_moved: "This message was moved to Spam after it arrived.",
    spam_tip_sender: "You chose to send messages from this sender to Spam.",
    spam_tip_rule:
      "One of your rules or address settings sent this message to Spam.",
    spam_tip_filter: "The spam filter flagged this message as likely spam.",
    spam_tip_filter_unconfirmed:
      "The spam filter flagged this message, and it failed the checks that confirm who sent it.",
    spam_tip_caution:
      "Don't open links or attachments, or share personal details, unless you trust the sender.",
    show_trimmed_content: "Show trimmed content",
    bounced: "Bounced",
    delivered: "Delivered",
    n_messages: "{{ count }} messages",
    attachment_singular: "Attachment",
    load_attachments: "Load attachments",
    forwarded_count: "{{ count }} forwarded",
    forwarded_count_k: "{{ count }}k forwarded",
    last_forwarded: "Last: {{ date }}",
    notification_new_email: "New email from {{ sender }}",
    notification_reply: "{{ sender }} replied",
    notification_mention: "{{ sender }} mentioned you",
    filter_not_prefix: "Not ",
    filter_from: "From: {{ value }}",
    filter_to: "To: {{ value }}",
    filter_contact: "Contact: {{ value }}",
    filter_subject: "Subject: {{ value }}",
    filter_no_attachments: "No attachments",
    filter_has_type: "Has {{ type }}",
    filter_no_type: "No {{ type }}",
    filter_type_pdf: "PDF",
    filter_type_image: "Image",
    filter_type_document: "Document",
    filter_type_spreadsheet: "Spreadsheet",
    filter_type_video: "Video",
    filter_type_audio: "Audio",
    filter_type_archive: "Archive",
    filter_read: "Read",
    filter_not_starred: "Not starred",
    filter_in: "In: {{ value }}",
    filter_before: "Before: {{ value }}",
    filter_after: "After: {{ value }}",
    filter_date: "Date: {{ value }}",
    filter_label: "Label: {{ value }}",
    filter_folder: "Folder: {{ value }}",
    filter_filename: "Filename: {{ value }}",
    filter_id: "ID: {{ value }}",
    filter_larger: "Larger: {{ value }}",
    filter_smaller: "Smaller: {{ value }}",
    filter_size: "Size: {{ value }}",
    block_sender_on_alias: "Block sender on alias",
    block_sender_on_alias_success: "{{sender}} blocked on {{alias}}",
    block_sender_on_alias_failed: "Couldn't block this sender. Try again.",
    block_sender_on_alias_tooltip: "Block this sender from reaching {{alias}}",
    more_folders_count_one: "+{{count}} more folder",
    more_folders_count_other: "+{{count}} more folders",
    more_messages_count: "{{count}} more messages",
    more_messages_count_one: "{{count}} more message",
    more_messages_count_other: "{{count}} more messages",
    reply_to_name: "Reply to {{name}}",
    reply_all_to_name: "Reply all to {{name}}",
    forward_message_heading: "Forward message",
    param_removed_from_n_links_one: "{{param}} removed from {{count}} link",
    param_removed_from_n_links_other: "{{param}} removed from {{count}} links",
    bulk_archive_title: "Archive {{count}} emails?",
    bulk_archive_title_one: "Archive {{count}} email?",
    bulk_archive_title_other: "Archive {{count}} emails?",
    bulk_delete_title: "Delete {{count}} emails permanently?",
    bulk_delete_title_one: "Delete {{count}} email permanently?",
    bulk_delete_title_other: "Delete {{count}} emails permanently?",
    bulk_spam_title: "Report {{count}} emails as spam?",
    bulk_spam_title_one: "Report {{count}} email as spam?",
    bulk_spam_title_other: "Report {{count}} emails as spam?",
    bulk_trash_title: "Move {{count}} emails to Trash?",
    bulk_trash_title_one: "Move {{count}} email to Trash?",
    bulk_trash_title_other: "Move {{count}} emails to Trash?",
    confirm_bulk_action_count_description: "This affects all {{count}} emails.",
    confirm_bulk_action_count_description_one: "This affects {{count}} email.",
    confirm_bulk_action_count_description_other:
      "This affects all {{count}} emails.",
    confirm_bulk_action_scope_description:
      "This affects all {{count}} emails in {{scope}}.",
    confirm_bulk_action_scope_description_one:
      "This affects the {{count}} email in {{scope}}.",
    confirm_bulk_action_scope_description_other:
      "This affects all {{count}} emails in {{scope}}.",
    remove_from_folder: "Remove from folder",
    remove_label: "Remove label",
    sender_rule_confirm: "Create rule",
    sender_rule_created: "New mail from this sender now goes to {{category}}.",
    sender_rule_name: "{{sender}} to {{category}}",
    sender_rule_offer:
      "You keep moving mail from {{sender}} to {{category}}. Do it automatically?",
    category_future_prompt_one:
      "Moved to {{category}}. Do this for future messages from {{sender}}?",
    category_future_prompt_many:
      "Moved to {{category}}. Do this for future messages from these {{count}} senders?",
    category_future_done_one:
      "Future messages from {{sender}} go to {{category}}.",
    category_future_done_many:
      "Future messages from these {{count}} senders go to {{category}}.",
    screener_everyone_at: "everyone at @{{domain}}",
    screener_result_let_in:
      "Let in {{who}}. {{count}} emails moved to {{place}}.",
    screener_result_let_in_one:
      "Let in {{who}}. {{count}} email moved to {{place}}.",
    screener_result_blocked:
      "Blocked {{who}}. {{count}} emails moved to Trash.",
    screener_result_blocked_one:
      "Blocked {{who}}. {{count}} email moved to Trash.",
    screener_result_spam:
      "Sent {{who}} to Spam. {{count}} emails moved to Spam.",
    screener_result_spam_one:
      "Sent {{who}} to Spam. {{count}} email moved to Spam.",
    screener_sender_gone: "This sender was already handled on another device.",
    screener_undo_failed: "Couldn't undo. Try again.",
    screener_banner_title: "{{count}} new senders are waiting",
    screener_banner_title_one: "{{count}} new sender is waiting",
    screener_banner_body:
      "Their mail is held until you decide. The oldest has waited {{count}} days.",
    screener_banner_body_one:
      "Their mail is held until you decide. The oldest has waited {{count}} day.",
    screener_banner_body_today:
      "Their mail is held until you decide. The oldest arrived today.",
    screener_review: "Review senders",
    screener_title: "New senders",
    screener_subtitle:
      "{{count}} waiting, oldest first. Senders won't see your choice.",
    screener_subtitle_one: "{{count}} waiting. Senders won't see your choice.",
    screener_back_to_inbox: "Back to Inbox",
    screener_let_in: "Let in",
    screener_block: "Block",
    screener_let_in_options: "Let in options for {{name}}",
    screener_block_options: "Block options for {{name}}",
    screener_menu_who: "Who",
    screener_menu_deliver_to: "Deliver to",
    screener_menu_their_mail: "Their mail",
    screener_only_address: "Only {{address}}",
    screener_everyone_at_domain: "Everyone at @{{domain}}",
    screener_block_completely: "Block completely",
    screener_block_completely_hint:
      "Waiting mail moves to Trash. Future mail isn't delivered.",
    screener_block_spam: "Send to Spam",
    screener_block_spam_hint: "Waiting and future mail goes to Spam.",
    screener_waiting_days: "Waiting {{count}} days",
    screener_waiting_days_one: "Waiting {{count}} day",
    screener_waiting_today: "Arrived today",
    screener_show_all: "Show all {{count}} emails",
    screener_show_fewer: "Show fewer",
    screener_more_hidden: "{{count}} more emails can't be shown here.",
    screener_more_hidden_one: "{{count}} more email can't be shown here.",
    screener_no_preview: "This email can't be shown here.",
    screener_read_only:
      "Shown as plain text. Links and images stay off until you let them in.",
    screener_empty_title: "Nobody's waiting",
    screener_empty_body: "New senders will show up here and in your Inbox.",
    screener_off_title: "The screener is off",
    screener_off_body:
      "Turn it on to hold mail from people you haven't heard from before.",
    screener_open_settings: "Screener settings",
    screener_load_failed: "Couldn't load new senders.",
    screener_shortcut_let_in: "Let in",
    screener_shortcut_block: "Block",
    screener_shortcut_move: "Next or previous",
    screener_shortcut_undo: "Undo",
    screener_deciding: "Saving your choice",
    screener_more_choices: "More choices for {{name}}",
  },
  auth: {
    mail_mobile_platforms: "iPhone, iPad, and Android",
    mail_desktop_platforms: "Windows, Mac, and Linux",
    download_apps_sync_note:
      "Your mail, contacts, and settings stay in sync on every device you sign in to.",
    custom_domain_later_note: "You can add a domain later in Settings.",
    notifications_private_note:
      "You can choose which notifications you get at any time in Settings.",
    turn_on_notifications: "Turn on notifications",
    recovery_codes_only_way:
      "Aster can't see your password or read your mail. If you forget your password, you need these codes to recover your account.",
    password_requirements: "Password requirements",
    account_chooser_title: "Choose an account",
    account_chooser_body: "This address doesn't match an account that's signed in on this device. Choose an account to continue.",
    account_chooser_signed_out_body:
      "Choose an account that's saved on this device to continue.",
    account_chooser_empty: "No accounts are signed in on this device.",
    captcha_load_failed:
      "Couldn't load the security check. Check your connection or any content blocker, then try again.",
    sign_in: "Sign in",
    sign_out: "Sign out",
    sign_up: "Sign up",
    your_accounts: "Your accounts",
    greeting: "Hi, {{name}}",
    greeting_morning: "Good morning",
    greeting_afternoon: "Good afternoon",
    greeting_evening: "Good evening",
    greeting_comma: ",",
    greeting_night: "Late night",
    manage_account: "Manage Aster account",
    sign_out_all: "Sign out of all accounts",
    session_expired_tag: "Session expired",
    default_account: "Default",
    change_photo: "Change photo",
    remove_photo: "Remove photo",
    add_another_account: "Add another account",
    resubscribe_to_aster: "Resubscribe to Aster",
    switch_to_account: "Switch to this account",
    email_copied: "Email copied",
    remove_account: "Remove from this device",
    account_limit_for_plan:
      "Your plan allows up to {{max}} signed-in accounts. Upgrade to add more.",
    email: "Email",
    password: "Password",
    confirm_password: "Confirm password",
    forgot_password: "Forgot password?",
    reset_password: "Reset password",
    remember_me: "Remember me",
    create_account: "Create account",
    already_have_account: "Already have an account?",
    dont_have_account: "Don't have an account?",
    terms_of_service: "Terms of Service",
    privacy_policy: "Privacy Policy",
    username: "Username",
    sign_in_to_aster: "Sign in to Aster",
    enter_credentials: "Enter your credentials to access your account",
    academic_verified_signin_note:
      "Student status verified. Sign in, and your 30% discount applies at checkout.",
    academic_failed_signin_note:
      "That verification link expired or was already used. Sign in and request a new one from Billing settings.",
    pair_device_cancel: "Cancel",
    pair_device_failed:
      "Couldn't finish pairing. Start over from your desktop app. Your account is unchanged.",
    signing_in: "Signing in...",
    device_code_title: "Link this device",
    device_code_for_account:
      "To sign in to {{email}}, approve this code from that account. If you approve it from a different account, you're signed in to that account instead.",
    device_code_any_account:
      "This code signs you in to the account you approve it from.",
    device_code_instruction:
      "Enter this code at app.astermail.org/link-device to link your account.",
    device_code_copy: "Copy code",
    device_code_open_browser: "Open browser",
    device_code_expired: "This code has expired.",
    device_code_expired_description:
      "This code has expired. Get a new one from your desktop app.",
    device_code_get_new: "Get new code",
    device_code_waiting: "Waiting for confirmation",
    device_code_expires_in: "Expires in",
    link_device_title: "Link device",
    link_device_enter_code:
      "Enter the linking code shown in the app that you're linking.",
    link_device_code_placeholder: "XXXX-XXXX",
    link_device_verify_button: "Continue",
    link_device_confirm_prompt:
      "Do you want to link this device to your account?",
    link_device_confirm_button: "Link device",
    link_device_confirming: "Linking device...",
    link_device_cancel: "Cancel",
    link_device_desktop: "New device",
    link_device_extension: "Browser extension",
    link_device_extension_grant_notice:
      "Linking gives Aster Companion on {{device}} access to the addresses and aliases on {{email}}, so it can fill them in on websites and create new aliases.",
    device_fingerprint: "Device fingerprint",
    device_fingerprint_copy: "Copy device fingerprint",
    link_device_grant_notice:
      "Linking gives the app on {{device}} full access to {{email}}, including your mail and your encryption keys.",
    link_device_own_device_warning:
      "Continue only if you started this in an Aster app on your own device. If someone else gave you this code, don't link the device.",
    link_device_fingerprint_enter:
      "Enter the device fingerprint shown in the app that you're linking. Some apps call it a verification code.",
    link_device_fingerprint_placeholder: "XXXX XXXX XXXX XXXX XXXX",
    link_device_fingerprint_mismatch:
      "This doesn't match the device for this linking code. Compare each character with the app that you're linking, then try again. If it still doesn't match, don't link the device.",
    link_device_fingerprint_link_mismatch:
      "The link that opened this page belongs to a different device than this linking code, so you can't link the device here. Get a new code in the app that you're linking, then try again.",
    link_device_update_required:
      "Update Aster on the device you're linking, then try again.",
    link_device_update_desktop:
      "If the app doesn't show it, choose Verify this device in the app. If the app doesn't have that option, update the app, then try again.",
    device_code_fingerprint_required_hint:
      "Your browser asks for this device fingerprint before it links the device.",
    device_code_verify_toggle: "Verify this device",
    link_device_fingerprint_hint:
      "Enter the verification code that your new device shows. In the desktop app, select Verify this device to see it.",
    link_device_fingerprint_incomplete:
      "To link the device, enter the full verification code from your new device.",
    device_code_fingerprint_hint:
      "To link this device, enter this code on the device that you're already signed in on.",
    link_device_change_account: "Change account",
    link_device_choose_account: "Choose an account",
    link_device_choose_account_description: "To link a new device",
    link_device_choose_account_note:
      "Your encryption keys stay encrypted as they move between your devices.",
    link_device_use_another_account: "Use another account",
    link_device_use_this_account: "Use this account",
    link_device_other_accounts: "Switch to another account",
    hub_accounts_or_password: "Or sign in with your password",
    hub_account_password_required: "Password required",
    hub_account_link_failed:
      "To continue with this account, enter its password.",
    link_device_success: "Device linked",
    link_proof_title: "Enter the code from your other device",
    link_proof_description:
      "After you approve this device, your other device shows a 16-character code. Enter it here to confirm that your account keys came from that device.",
    link_proof_label: "Confirmation code",
    link_proof_mismatch:
      "That code doesn't match. Check it against your other device and try again. If it still doesn't match, select Get new code to start over.",
    link_proof_none: "My other device didn't show a code",
    link_proof_skip_title: "Continue without a code?",
    link_proof_skip_description:
      "Older versions of Aster Mail don't show a code. Without one, this app can't confirm that your account keys came from your other device. Don't continue if your other device showed an error or a code, said that your new device finishes signing in by itself, or runs the latest version of Aster Mail. Go back and select Get new code instead.",
    link_proof_opened_hint:
      "If your other device didn't show a code, select Get new code. Then type the new code on your other device yourself, without opening the browser from this app.",
    link_proof_skip_confirm: "Continue without a code",
    link_proof_approver_hint:
      "If your new device asks for a code, enter this one. If it doesn't ask, you don't need the code. Keep this page open until the new device finishes signing in.",
    link_proof_approver_failed:
      "If your new device asks for a code, don't continue on it. Select Get new code on the new device, and then link it again.",
    link_proof_automatic:
      "Your new device finishes signing in by itself. If it asks for a code, select Get new code there and start over.",
    link_device_success_description:
      "Your device is now linked. You can close this tab.",
    link_device_invalid_code:
      "A linking code is 8 characters long. Check the code and try again.",
    link_device_expired_code:
      "This code expired or didn't match. Use the current code from the app that you're linking.",
    link_device_failed:
      "Couldn't link the device. Start over and try again. Your account is unchanged.",
    link_keys_locked_title: "Your keyring is locked",
    link_keys_locked_description:
      "Aster Mail keeps this device's keys in your system keyring and can't open it. Unlock your keyring, then try again.",
    link_device_again: "Link this device again",
    link_keys_no_keyring_title: "No keyring available",
    link_keys_no_keyring_description:
      "Aster Mail needs a system keyring to protect this device's keys and can't save to it. Make sure a keyring is set up and unlocked, then try again. On Linux, use GNOME Keyring, KWallet, or KeePassXC with Secret Service turned on.",
    link_keys_failed_title: "This device's keys aren't ready",
    link_keys_failed_description:
      "Aster Mail can't prepare the keys it needs to link this device. Try again, and if it keeps happening, contact support with the reference below.",
    link_code_offline_title: "Can't reach Aster Mail",
    link_code_offline_description:
      "This device can't connect to get a linking code. Check your internet connection, then try again.",
    link_code_rate_limited_title: "Too many attempts",
    link_code_rate_limited_description: "Wait a minute, then try again.",
    link_code_failed_title: "Can't get a linking code",
    link_code_failed_description:
      "Aster Mail can't create a code for this device right now. Try again, and if it keeps happening, contact support with the reference below.",
    link_device_try_again: "That didn't work. Start over and try again.",
    link_device_upgrade_required_toast:
      "Linking a Bridge device needs a Star plan or higher. Upgrade to continue.",
    link_device_upgrade_title: "Upgrade to link this device",
    link_device_upgrade_description:
      "Connecting a desktop Bridge to your account needs a Star plan or higher. Choose a plan below, and your device links after checkout.",
    link_device_already_linked:
      "This device is already linked to another account. Unlink it there first, then try again.",
    link_device_rate_limited:
      "Too many attempts. Wait about a minute, then try again.",
    link_device_account_suspended:
      "This account is suspended, so new devices can't be linked right now. To resolve this, contact support.",
    link_device_step_up_canceled:
      "You closed the identity check, so the device isn't linked yet. To link it, select Link device again.",
    keep_signed_in: "Keep me signed in",
    back_to_inbox: "Back to inbox",
    back_to_link_device: "Back to link device",
    enter_password_placeholder: "Enter your password",
    authenticating: "Authenticating...",
    fetching_auth_data: "Fetching authentication data...",
    verifying_credentials: "Verifying credentials...",
    sign_in_enhanced_unavailable:
      "Aster Mail couldn't use enhanced sign-in protection for this account, so you aren't signed in yet. If you changed your password on another device, sign in again to continue with standard protection.",
    sign_in_older_method_requested:
      "The server asked this device to use the older sign-in method for your account, so you aren't signed in yet. This shouldn't happen unless you changed your password on another device. If you changed it, sign in again to continue. If you didn't, don't sign in on this device, and contact support.",
    sign_in_standard_protection:
      "Enhanced sign-in protection is unavailable right now, so you signed in with standard protection.",
    sign_in_enhanced_required:
      "Aster Mail couldn't use enhanced sign-in protection, so you aren't signed in. This device signs in to this account only with enhanced protection. Try again in a few minutes.",
    checkout_link_expired:
      "This sign-in link has expired. Sign in with your username and password.",
    decrypting_vault: "Decrypting your key vault...",
    getting_user_info: "Getting user info...",
    checkout_confirm_title: "Finish signing in",
    checkout_confirm_description:
      "Your purchase is complete. To open your mailbox, continue as {{email}}.",
    checkout_confirm_description_crypto:
      "Your account is ready. To finish paying, continue as {{email}}.",
    enter_backup_code: "Enter backup code",
    backup_code_length_error:
      "A backup code is 12 characters long (8 for older codes). Check the code and try again.",
    two_fa_temporarily_locked:
      "Too many failed attempts. Two-factor verification is locked for about 15 minutes.",
    two_fa_code_already_used:
      "That code was just used. Wait for your authenticator app to show a new code, then try again.",
    too_many_2fa_attempts:
      "Too many 2FA attempts. Wait a few minutes, then try again.",
    sign_in_session_expired:
      "Your sign-in session expired. Go back and sign in again.",
    backup_codes_remaining_after_login: "{{count}} backup codes remaining",
    backup_codes_remaining_after_login_one: "{{count}} backup code remaining",
    backup_code_description: "Enter one of your backup codes to sign in",
    backup_code_single_use: "Each backup code can only be used once",
    backup_code_placeholder: "XXXX-XXXX-XXXX",
    use_authenticator_instead: "Use authenticator app instead",
    recovery_code_in_backup_field:
      "This is a recovery code, not a backup code. To use it, reset your password with your recovery code.",
    reset_with_recovery_code: "Reset with recovery code",
    no_backup_codes_title: "Sign in without your passkey",
    no_backup_codes_description:
      "Backup codes come with an authenticator app, and this account doesn't use one. To sign in without your passkey, reset your password with one of your recovery codes. Your mail, contacts, and settings stay as they are, and you can add a new passkey afterward.",
    try_passkey_again: "Try your passkey again",
    two_factor_auth_title: "Two-factor authentication",
    enter_2fa_code: "Enter the 6-digit code from your authenticator app",
    use_backup_code_instead: "Use a backup code instead",
    trust_this_device_30_days: "Trust this device for 30 days",
    passkey_verification: "Verify with passkey",
    use_passkey_or_key:
      "Use the passkey on this device, in your password manager, or on your security key",
    use_passkey_instead: "Use passkey instead",
    passkey_sign_in: "Sign in with passkey",
    use_another_method: "Use another verification method",
    webauthn_not_supported:
      "This browser doesn't support security keys. Try a different browser, or sign in with your password.",
    recovery_codes_warning:
      "Without recovery codes, no one can get you back into this account if you forget your password, and your encrypted data would be lost for good. Continue without saving them?",
    create_aster_account: "Create your Aster account",
    create_your_free_account: "Create your free account",
    one_account_all_services:
      "One account for all Aster services. Free, secure, and private.",
    create_free_account: "Create free account",
    sign_in_existing: "Sign in to existing account",
    your_new_aster_address: "Your new Aster Mail address",
    profile_color: "Profile color",
    secure_your_account: "Secure your account",
    create_strong_password: "Create a strong password to protect your account",
    setting_up_account: "Setting up your account",
    save_recovery_codes: "Save your recovery codes",
    store_codes_safely:
      "Store these somewhere safe, such as a password manager or a printed copy. Each code works once.",
    download_key: "Download key",
    download_as_text: "Download as text",
    recovery_download_failed: "Couldn't download the file. Try again.",
    add_backup_email: "Add a backup email",
    skip_for_now: "Skip for now",
    create_your_account: "Create your account",
    welcome_workspace_subtitle:
      "Welcome to Aster. Choose a username to get started.",
    username_placeholder: "Username",
    switch_domain: "Switch domain",
    sign_in_domain_hint:
      "Choose the domain in your address. If you are not sure, either option works.",
    terms_footer_continue:
      "By continuing, you acknowledge that you have read and agree to Aster's",
    terms_footer_next:
      "By clicking Next above, you acknowledge that you have read and agree to Aster's",
    create_a_password: "Create a password",
    recommend_strong_password:
      "Use at least 12 characters, with uppercase and lowercase letters and a number",
    downloading: "Downloading...",
    copy_key: "Copy key",
    copy_codes: "Copy codes",
    copy_codes_to_clipboard: "Copy to clipboard",
    password_recovery_email: "Password recovery email",
    recovery_email_step_desc:
      "Add an email address so you can get back into your account if you lose your recovery codes.",
    download_apps_title: "Download mobile and desktop apps",
    download_apps_desc: "Take your inbox with you on every device.",
    mail_mobile: "Mail Mobile",
    mail_mobile_desc: "Read and send encrypted email on your phone.",
    mail_desktop: "Mail Desktop",
    mail_desktop_desc: "The desktop app for Windows, macOS, and Linux.",
    notifications_step_title: "Turn on browser notifications",
    notifications_step_desc:
      "Get notified when new mail arrives, even when this tab is in the background.",
    notifications_turned_on: "Notifications are on",
    notifications_blocked_hint:
      "Notifications are blocked. To turn them on, allow notifications for this site in your browser settings.",
    notifications_sample_body:
      "You'll get a notification like this one when new mail arrives.",
    notification_preview_title: "New message",
    notification_preview_body: "You have a new message in your inbox.",
    turn_on: "Turn on",
    addresses_step_title: "Create addresses for different purposes",
    addresses_step_desc:
      "Add extra addresses for work, newsletters, or shopping. They all arrive in the same inbox.",
    address_n: "Address {{n}}",
    address_must_begin_end_alphanumeric:
      "Email address must begin and end with a letter or number.",
    addresses_step_check_failed:
      "The security check didn't finish. Try again, or skip this step.",
    custom_domain_step_title: "Personalize your address with a custom domain",
    custom_domain_step_desc:
      "Send and receive mail from an address on a domain that is yours.",
    custom_domain_own: "Set up a domain you already own",
    custom_domain_own_desc:
      "Connect a domain from any registrar in a few minutes.",
    custom_domain_new: "Get a new domain",
    custom_domain_new_desc:
      "Search for and buy a domain without leaving Aster.",
    recovery_email_required_gate_title: "Recovery email required",
    recovery_email_required_gate_desc:
      "A recovery email is required to create an additional account. This helps protect all your accounts.",
    recovery_email_required_notice:
      "Recovery email is required to prevent spam.",
    username_min_length: "Use at least 3 characters",
    username_max_length: "Use fewer than 40 characters.",
    username_alphanumeric:
      "Use letters, numbers and dots. Dots cannot be first, last, or doubled.",
    username_not_available: "This username isn't available. Try another one.",
    password_req_length: "At least 8 characters",
    password_req_uppercase: "One uppercase letter",
    password_req_lowercase: "One lowercase letter",
    password_req_number: "One number",
    password_max_length_register: "Use fewer than 128 characters.",
    password_invalid_chars: "Use only standard keyboard characters.",
    password_error_length: "Use 8 characters or more for your password.",
    password_error_length_register:
      "Use 12 characters or more for your password.",
    complete_captcha_first: "Complete the security check to continue.",
    password_error_uppercase: "Include at least one uppercase letter.",
    password_error_lowercase: "Include at least one lowercase letter.",
    password_error_number: "Include at least one number.",
    password_hint_length: "Use 12 or more characters",
    password_hint_case: "Add both uppercase and lowercase letters",
    password_hint_number: "Add at least one number",
    password_hint_confirm: "Now enter it again to confirm",
    password_hint_good: "Your password looks good",
    password_rule_length: "At least 12 characters",
    password_rule_case: "Uppercase and lowercase letters",
    password_rule_number: "At least one number",
    passwords_match: "Passwords match",
    download_codes_pdf: "Download as PDF",
    passwords_do_not_match_register:
      "The passwords don't match. Enter them again.",
    registration_failed:
      "Sign-up didn't finish, and no account was created. Start over and try again.",
    abuse_flagged_message:
      "Our security system has stopped new sign-ups from this network for now. If you think this is a mistake, contact hello@aster.me.",
    abuse_blocked_device:
      "This device has already created the maximum number of Aster accounts. If this looks like a mistake, contact hello@aster.me and include your reference code.",
    abuse_blocked_network:
      "Our security system has paused new sign-ups from this network for now. Try again later, or switch to another network or turn off your VPN. If you think this is a mistake, contact hello@aster.me.",
    abuse_blocked_proof:
      "Your browser didn't finish the security check. Update the app or reload the page, then try again. If this keeps happening, contact hello@aster.me.",
    abuse_blocked_risk:
      "Our security system could not verify this sign-up. To have it reviewed, contact hello@aster.me and include your reference code.",
    abuse_block_reference: "Reference: {{reference}}",
    install_limit_title: "You've reached the account limit on this device",
    install_limit_body:
      "This device has reached its limit for new free accounts. You can keep going with one of these options.",
    install_limit_sign_in: "Sign in to an account",
    install_limit_upgrade: "Upgrade an account",
    setup_address_available: "This address is available",
    setup_address_taken: "This address is taken",
    setup_alias_available: "This alias is available",
    setup_alias_taken: "This alias is taken",
    setup_name_label: "Display name",
    setup_source_title: "Do you want to import your old mail?",
    setup_source_question: "You can bring your old mail with you into Aster.",
    setup_source_other: "Other",
    setup_source_new: "I'd like to start fresh",
    setup_source_old_placeholder: "name@example.com",
    setup_source_old_address: "Your old email address",
    setup_source_private: "This is checked on your device.",
    setup_guide_skip: "I know what I'm doing",
    setup_guide_show: "Show me how",
    setup_guide_open: "Open {{provider}}",
    setup_guide_next: "Next",
    setup_guide_step: "Step {{current}} of {{total}}",
    setup_guide_two_title: "Turn on 2-Step Verification",
    setup_guide_two_body: "Google needs this on before it lets Aster copy your mail. If it's already on, select Next.",
    setup_guide_sign_in: "Sign in to {{provider}}",
    setup_guide_two_select: "Select Turn on 2-Step Verification",
    setup_guide_two_return: "Follow the steps, then come back here",
    setup_guide_code_title: "Get a code from {{provider}}",
    setup_guide_code_body: "The code is called an app password. It lets Aster copy your mail without your real password.",
    setup_guide_gmail_create: "Type Aster as the app name, then select Create",
    setup_guide_yahoo_create: "Under External connections, select Create app password",
    setup_guide_yahoo_generate: "Type Aster, then select Generate password",
    setup_guide_icloud_open: "Select App-Specific Passwords",
    setup_guide_icloud_generate: "Select Generate an app-specific password, then type Aster",
    setup_guide_copy: "Copy the code",
    setup_guide_example: "It should look like “{{example}}”",
    setup_guide_missing: "Can't find this? Your account might not allow app passwords. You can use a mail file instead.",
    setup_guide_export_title: "Download your mail from {{provider}}",
    setup_guide_export_body: "You need a computer for this part.",
    setup_guide_proton_get: "Download the Proton Mail export tool and open it",
    setup_guide_proton_run: "Sign in, type B and press Enter, then type yes and press Enter",
    setup_guide_proton_files: "When it finishes, import the EML files in Aster on that computer",
    setup_guide_proton_button: "Get the export tool",
    setup_guide_other_find: "In your old email's settings, look for Export or Download",
    setup_guide_other_format: "If you can choose a format, select MBOX or EML",
    setup_guide_other_choose: "When the download finishes, choose the file here",
    setup_guide_outlook_body: "Sign in to Microsoft, then select Accept. Aster copies your old emails for you.",
    setup_bring_title: "Transfer your old mail",
    setup_bring_old_provider: "your old provider",
    setup_bring_sign_in: "Sign in with {{provider}}",
    setup_bring_sign_in_body: "Copy your old emails from {{provider}} to Aster.",
    setup_bring_file: "Choose a mail file",
    setup_bring_file_body: "Upload the mail file (MBOX or EML) you downloaded from {{provider}}.",
    setup_bring_started: "Your import has started. It'll run in the background.",
    setup_bring_storage: "You have {{total}} GB of mail. Your newest 10 GB come over first. Upgrade to bring over the other {{rest}} GB.",
    setup_bring_see_plans: "See plans",
    setup_bring_not_now: "Not now",
    setup_bring_change: "Choose a different provider",
    setup_import_progress: "Importing {{done}} of {{total}} emails",
    setup_bring_email: "Your {{provider}} address",
    setup_bring_password_hint: "Your usual password won't work here.",
    setup_bring_connect: "Connect {{provider}}",
    setup_bring_limit:
      "Your plan doesn't include another connected account. You can choose a mail file instead.",
    setup_bring_sign_in_failed: "We couldn't connect your account. Try again.",
    setup_bring_password_refused:
      "That password wasn't accepted. Create an app password and paste it here.",
    setup_bring_failed: "We couldn't connect. Check your address and app password, then try again.",
    setup_bring_popup: "Your browser blocked the sign-in window. Allow pop-ups, then try again.",
    setup_import_starting: "Starting your import",
    setup_import_done: "Your import has completed",
    setup_mode_title: "Which mail do you want from {{provider}}?",
    setup_mode_all: "All my mail",
    setup_mode_all_tip: "Your old mail and anything new.",
    setup_mode_new: "Only new mail",
    setup_mode_new_tip: "Mail that arrives from now on.",
    setup_mode_done: "{{provider}} is connected",
    setup_import_failed: "The import stopped. Connect again to restart it.",
    setup_mail_title: "Set up your mail",
    setup_stage_keys: "Creating your encryption keys",
    setup_stage_lock: "Protecting your keys with your password",
    setup_stage_inbox: "Setting up your inbox",
    setup_mail_subtitle: "These are our recommended settings. Change any you like.",
    setup_mail_images: "Block remote images",
    setup_mail_images_tip: "Senders can't tell when you open their email.",
    setup_mail_notify: "Notifications",
    setup_mail_notify_tip: "Know when new mail arrives.",
    setup_mail_conversation: "Conversation view",
    setup_mail_conversation_tip: "Replies stay grouped with the first email.",
    setup_mail_undo: "Undo send",
    setup_mail_undo_tip: "Catch a mistake after you send.",
    setup_mail_seconds: "{{count}} sec",
    setup_mail_signature: "Signature",
    setup_mail_signature_tip: "Goes at the end of every email.",
    setup_mail_two_factor: "Two-step sign-in",
    setup_mail_two_factor_tip: "Adds a code when you sign in.",
    setup_mail_two_factor_now: "Set up now",
    setup_alias_title: "Your aliases",
    setup_alias_count: "{{used}} of {{limit}} used",
    setup_alias_help: "An alias is a separate address for stores and sites.",
    setup_alias_own: "Create your own",
    setup_mail_later: "You can change these anytime in Settings.",
    setup_mail_continue: "Use these settings",
    onboarding_address_label: "Your Aster address",
    onboarding_address_subtitle:
      "Choose your address. One Aster account works across all Aster services.",
    install_limit_sign_in_desc: "Use an account you already have.",
    install_limit_upgrade_desc:
      "Paid plans let you create more accounts on this device. Sign in, then choose a plan.",
    sign_up_temporarily_unavailable:
      "Sign-up is temporarily unavailable. Try again in a few minutes.",
    account_created_sign_in_pending:
      "Your account is ready, but you are not signed in yet. Save your recovery codes, then continue to sign in.",
    contact_support: "contact support",
    recovery_codes_copied: "Recovery codes copied",
    recovery_code_copied: "Recovery code copied",
    click_eye_reveal: "Click the eye icon to reveal codes first",
    continue_without_download: "Continue without downloading",
    please_enter_recovery_email:
      "Enter a recovery email. You can use it to get back into your account if you forget your password.",
    please_enter_valid_email:
      "Enter a valid email address, such as name@example.com.",
    recovery_email_conflict:
      "That address already protects the maximum of 20 Aster accounts. Use a different address.",
    failed_save_recovery_email:
      "Couldn't save your recovery email. Try again. Your current recovery setup is unchanged.",
    recovery_phrase_title: "Save your recovery phrase",
    recovery_phrase_desc:
      "These 12 words are the only way to fully restore your account and all encrypted mail if you ever forget your password. Write them down in order and store them somewhere safe and offline.",
    recovery_phrase_copied: "Recovery phrase copied",
    recovery_phrase_reveal: "Click the eye icon to reveal your phrase first",
    recovery_phrase_saved_checkbox:
      "I have saved my recovery phrase somewhere safe",
    recovery_phrase_skip_warning:
      "Without your recovery phrase, forgetting your password means your encrypted mail and aliases are lost for good. Continue without saving it?",
    recovery_phrase_confirm_title: "Confirm your recovery phrase",
    recovery_phrase_confirm_desc:
      "Select the correct words to confirm you saved your phrase.",
    recovery_phrase_confirm_word_prompt: "Word #{n}",
    recovery_phrase_confirm_error:
      "One or more words do not match. Check your saved phrase and try again.",
    recovery_phrase_skip_check: "I saved it, skip this check",
    forgot_method_full_restore: "Full restore",
    forgot_method_access_only: "Access only",
    forgot_method_phrase_title: "Use my recovery phrase",
    forgot_method_phrase_desc:
      "Enter your 12-word phrase. All mail, aliases, and settings are restored.",
    forgot_method_code_title: "Use a recovery code",
    forgot_method_code_desc:
      "Enter one of your ASTER recovery codes. All mail, aliases, and settings are restored.",
    forgot_method_email_title: "Email me a reset link",
    forgot_method_email_desc:
      "Regain access to your account. Encrypted mail from before the reset cannot be read again unless you later find your phrase or a code.",
    phrase_recovery_failed:
      "This phrase does not match this account. Check the words and the email address.",
    reset_second_factor_title: "Confirm it's you",
    reset_second_factor_description:
      "This account uses two-factor authentication. Verify a second factor before you reset the password.",
    reset_second_factor_backup_description:
      "Enter one of your backup codes to continue.",
    reset_second_factor_key_description:
      "Use the security key or passkey registered on this account to continue.",
    reset_second_factor_use_key: "Use a security key instead",
    reset_second_factor_use_key_button: "Continue with security key",
    no_ads_no_tracking: "No ads, no tracking",
    use_8_characters: "Use at least 8 characters",
    try_12_characters: "Try 12+ characters for better security",
    mix_case: "Mix uppercase and lowercase letters",
    add_numbers: "Add some numbers",
    password_weak: "Weak",
    password_fair: "Fair",
    password_good: "Good",
    password_strong: "Strong",
    please_enter_email_address: "Enter your email address.",
    please_enter_recovery_code: "Enter one of your recovery codes.",
    invalid_recovery_code:
      "That code doesn't match this account. Check it against your saved list and enter it again. Spaces and capitalization don't matter.",
    recovery_locked_out:
      "This account has had too many recovery attempts. You can try again in {{time}}. None of your codes were used, so you still have all of them.",
    invalid_backup_code:
      "That backup code did not match. Each code works only once, so try the next unused one from your list.",
    new_password_placeholder: "New password",
    confirm_password_placeholder: "Confirm password",
    email_address_placeholder: "Email address",
    recovery_failed:
      "Couldn't finish recovering your account. Start over and try again. Your account is unchanged.",
    add_special_characters: "Add special characters (!@#$%)",
    recovery_code_retired:
      "This recovery code is from an older set that no longer works. Enter a code from your newest set.",
    recovery_backup_older:
      "This recovery code opens a backup that is older than your account keys. Enter a code from your newest set.",
    recovery_codes_start_with_aster:
      "A recovery code looks like ASTER-XXXX-XXXX-XXXX-XXXX. Older codes look like ASTER-XXXX-XXXX-XXXX. Check the code and enter it again.",
    verifying_recovery_code: "Verifying recovery code...",
    recovery_session_expired:
      "This recovery session has ended. Start the recovery again. Your account is unchanged.",
    recovery_code_incomplete:
      "This code is missing characters. Enter the whole code exactly as it appears in your saved list.",
    recovery_already_finished:
      "This recovery is already finished, possibly in another window. Sign in with your new password, or enter a different recovery code.",
    recovery_enter_address: "Enter your Aster address.",
    recovery_password_changed: "Your new password is set.",
    recovery_codes_lost_body:
      "This page was reloaded, so your new recovery codes can't be shown again. After you sign in, create a new set of recovery codes in your security settings.",
    recovering_account_data: "Recovering account data...",
    generating_new_encryption_keys: "Generating new encryption keys...",
    creating_new_recovery_codes: "Creating new recovery codes...",
    encrypting_vault_new_password: "Encrypting vault with new password...",
    creating_new_recovery_backup: "Creating new recovery backup...",
    saving_new_credentials: "Saving new credentials...",
    recover_your_account: "Recover your account",
    enter_email_associated:
      "Enter the address of the account you want to recover.",
    back_to_sign_in: "Back to sign in",
    email_me_reset_link: "Email me a reset link",
    reset_link_sent_title: "Check your email",
    resend_reset_link: "Resend link",
    reset_link_sent_desc:
      "If this account has a verified recovery email, Aster sent a reset link to it. The link expires in 30 minutes. If you don't see the email, check your spam folder.",
    sending_reset_link: "Sending reset link...",
    reset_your_password: "Reset your password",
    reset_choose_new_password: "Choose a new password for your account.",
    reset_current_password: "Current password",
    reset_current_password_keeps_keys:
      "Enter your current password so your encryption keys stay the same and your mail stays readable. If you don't know it, use a recovery code instead.",
    reset_current_password_required:
      "Enter your current password, or use a recovery code instead.",
    reset_legacy_login_salt:
      "To keep your earlier mail with your current password, open this reset link on a device you've used with Aster before. If you can't, use a recovery code instead.",
    reset_lost_everything: "I lost my password and recovery codes",
    reset_remember_password: "I remember my password",
    reset_lost_everything_warning:
      "Without your password or a recovery code, Aster can't unlock your encryption keys. Resetting creates new keys, and the mail you already have becomes unreadable unless you later find your previous password or a recovery code.",
    reset_lost_everything_confirm:
      "I understand that my existing mail becomes unreadable",
    reset_lost_everything_confirm_required:
      "To reset without your password, confirm that you understand your existing mail becomes unreadable.",
    reset_current_password_optional: "Current password (optional)",
    reset_current_password_hint:
      "If you remember your current password, enter it here and your earlier mail stays available as soon as you sign in. If you leave it blank, you can unlock your earlier mail later with a recovery code.",
    reset_unlocking_earlier_mail: "Unlocking your earlier mail...",
    reset_use_recovery_code: "Use a recovery code instead",
    reset_new_codes_desc:
      "Save these codes somewhere safe. Keep your old codes too, because one of them can unlock your earlier mail after you sign in.",
    reset_invalid_or_expired:
      "This reset link is invalid or has expired. Request a new one.",
    request_new_reset_link: "Request a new reset link",
    set_new_password: "Set new password",
    resetting_password: "Resetting password...",
    enter_recovery_code: "Enter recovery code",
    enter_recovery_code_desc:
      "Enter one of the recovery codes you saved when you created your account.",
    create_new_password: "Create new password",
    choose_strong_password: "Choose a strong password for your account.",
    recovering_your_account: "Recovering your account",
    please_dont_close:
      "Keep this window open while Aster recovers your account.",
    save_new_recovery_codes: "Save your new recovery codes",
    old_codes_invalidated:
      "Your old recovery codes no longer work. Save this new set somewhere safe before you close this window.",
    n_recovery_codes: "{{count}} recovery codes",
    recovery_code_already_used:
      "That code was already used. Each code works once, so enter a different one from your saved list.",
    recovery_code_replaced:
      "That code is from an older set that you replaced. Enter a code from your newest saved list.",
    try_another_way: "Try another way",
    recovery_email_label: "Aster address",
    recovery_domain_hint: "Pick the domain that matches your account.",
    recovery_code_label: "Recovery code",
    recovery_code_hint:
      "Each code works once. Codes look like ASTER-XXXX-XXXX-XXXX-XXXX. Older codes look like ASTER-XXXX-XXXX-XXXX.",
    change_account: "Use a different address",
    change_account_desc: "Recover a different Aster account.",
    support_step_title: "Contact support",
    support_step_desc:
      "Aster cannot read your encrypted data, so no one can unlock it without a recovery code or your recovery email. Support can check your account and help you with what comes next.",
    support_email_action: "Email support",
    support_help_center: "Visit the help center",
    other_ways_title: "Choose a recovery method",
    other_ways_desc: "Choose how you want to get back into your account.",
    other_way_code_title: "Use a recovery code",
    other_way_code_desc: "Enter one of the codes you saved.",
    other_way_email_title: "Reset with your recovery email",
    other_way_email_desc:
      "Aster sends a link to your recovery email so you can choose a new password.",
    other_way_none_title: "I don't have any of these",
    other_way_none_desc: "Contact support for help with what comes next.",
    reset_account_title: "Reset with your recovery email",
    reset_account_desc:
      "Aster sends a link to your recovery email. Open it to choose a new password. Your earlier mail stays encrypted until you unlock it with a recovery code or your previous password.",
    send_reset_link: "Send reset link",
    print_codes: "Print",
    codes_copied: "Codes copied.",
    i_saved_these_codes: "I saved these codes",
    recovered_account_address:
      "Your account address is {{address}}. Use this address to sign in.",
    review_security_title: "Review your security",
    review_security_desc:
      "Your password was changed and your account was recovered.",
    review_devices_signed_out: "Other devices were signed out.",
    review_two_step_off: "2-step verification is off.",
    review_turn_on: "Turn on",
    review_recovery_email_kept: "Your recovery email is still set.",
    review_no_recovery_email: "No recovery email.",
    review_add: "Add",
    recovery_previous_password_placeholder: "Enter your previous password",
    recovery_previous_password_body:
      "Your encryption keys are still protected by the password you used before this reset. To keep your mail readable, enter that previous password. Your keys stay the same and your new password protects them from now on.",
    recovery_previous_password_required:
      "Enter your previous password, or select I don't remember it.",
    recovery_previous_password_incorrect:
      "That password doesn't unlock your encryption keys. Check it and try again.",
    recovery_previous_password_forgot: "I don't remember it",
    recovery_previous_password_use: "Enter my previous password",
    recovery_previous_password_skipped_warning:
      "You get a new encryption key, so you can read the mail you receive from now on. Your earlier mail stays locked until you select Recover data and enter your previous password.",
    older_recovery_backup_title: "Use this recovery backup?",
    older_recovery_backup_message:
      "The recovery backup on the server might be older than the last one saved on this device. This can happen if you created recovery codes or reset your password in an older version of the app. If you continue, all your devices use the keys in this backup, and some newer messages might not open. If you didn't do this or aren't sure, select Cancel and contact support.",
    older_recovery_backup_confirm: "Use This Backup",
    older_recovery_backup_refused:
      "The recovery backup on the server is older than the last one saved on this device. Contact support for help.",
    review_keys_left_locked:
      "Your account has a new encryption key. To read your earlier mail, select Recover data in the banner and enter your previous password.",
    review_codes_left: "{{count}} recovery codes left.",
    review_codes_left_one: "{{count}} recovery code left.",
    review_codes_left_other: "{{count}} recovery codes left.",
    import_mail_step_title: "Bring your mail with you",
    import_mail_step_desc:
      "Move messages from another account into Aster. Files you upload are encrypted on your device, and mail from a connected account is encrypted by Aster's servers before it's stored.",
    import_mail_skip: "Start with an empty inbox",
    import_mail_privacy_note: "You can also import later from Settings.",
    password_reset_successful: "Your password is reset",
    account_recovered_sign_in:
      "Sign in with your new password. After you sign in, you can unlock your earlier mail with a recovery code or your previous password.",
    recovery_email_verified: "Recovery email verified",
    recovery_email_verified_desc:
      "Your recovery email is verified and linked to your account.",
    verification_failed: "Couldn't verify your email.",
    verification_failed_desc:
      "This link expired or is no longer valid. Send a new verification email from your account settings.",
    go_to_inbox: "Go to inbox",
    check_your_inbox: "Check your inbox",
    generating_encryption_keys: "Generating encryption keys...",
    creating_identity_keypair: "Creating identity keypair...",
    creating_signed_prekey: "Creating signed prekey...",
    generating_recovery_codes: "Generating recovery codes...",
    encrypting_key_vault: "Encrypting key vault...",
    creating_recovery_backup: "Creating recovery backup...",
    preparing_pgp_key: "Preparing PGP key...",
    creating_your_account: "Creating your account...",
    setup_taking_longer:
      "This is taking longer than usual. Keep this page open while your account finishes setting up.",
    username_taken_during_signup:
      "This address was taken while you were signing up. Choose a different username to continue.",
    username_check_rate_limited:
      "You checked too many addresses. Try again later.",
    username_in_use: "This username is already taken. Try another one.",
    by_continuing: "By continuing, you agree to our",
    copyright: "Copyright {{year}} Aster Communications Inc.",
    display_name_optional: "Display name (optional)",
    compare_all_features: "Compare all features",
    encryption_keys_local:
      "Your private keys are encrypted with your password on this device before they're stored, so Aster can't read them.",
    optional_backup_email_desc:
      "Add a recovery email from another provider. This is optional but recommended for account recovery.",
    verification_email_sent_to_desc:
      "We sent a verification link to {{email}}. Click the link to verify.",
    waiting_for_verification: "Waiting for verification...",
    resend_verification_email: "Resend verification email",
    resend_in_seconds: "Resend in {{seconds}}s",
    skip_verification: "Skip verification",
    plan_selection_title: "Choose your plan",
    plan_selection_subtitle:
      "Pick the plan that fits you. You can change or cancel anytime.",
    plan_academic_discount_note:
      "Your 30% discount is applied automatically at checkout once your email is verified.",
    plan_referral_discount_note:
      "Your referral discount is applied automatically when you check out.",
    plan_referral_discount_percent_note:
      "Your {{percent}}% referral discount is already applied below.",
    plan_continue_as_free: "Continue with Free",
    academic_offer_sent:
      "Verification link sent to {{ email }}. Click it and your discount code will appear in Settings under Billing.",
    academic_offer_headline: "Student or journalist?",
    academic_offer_subline:
      "Get 30% off Star, Nova, and Supernova for a year. Students: enter your university email and we send you one verification link.",
    academic_offer_cta: "Email me a verification link",
    academic_offer_not_now: "Not now",
    academic_offer_journalist_link: "I'm a journalist",
    academic_offer_student_link: "I'm a student",
    academic_offer_sent_title: "Check your inbox",
    academic_verified_title: "You're verified",
    academic_verified_body:
      "Your 30% student discount is confirmed. Opening your plans...",
    academic_verified_continue: "Choose your plan",
    academic_offer_continue: "Continue",
    academic_offer_j_step1: "Finish creating your account",
    academic_offer_j_step2:
      "Email hello@astermail.org with a press card, staff page, or byline links",
    academic_offer_j_step3: "Your 30% code appears in Settings under Billing",
    academic_offer_sending_title: "Sending your verification link",
    academic_offer_sending_body:
      "Emailing a 30% verification link to {{ email }}.",
    offer_welcome_badge_student: "30% student discount",
    offer_welcome_badge_journalist: "30% journalist discount",
    offer_welcome_headline: "Claim your 30% off",
    offer_welcome_subline_student:
      "Create your free account, then verify your student email to get 30% off any paid plan for 12 months.",
    offer_welcome_subline_journalist:
      "Create your free account, then verify your press credentials to get 30% off any paid plan for 12 months.",
    plan_star_description:
      "More storage, more aliases, and up to 5 custom domains.",
    plan_nova_description:
      "More storage, custom domains, and unlimited aliases.",
    plan_supernova_description:
      "Maximum storage, unlimited everything, and dedicated support.",
    plan_duo_description:
      "Shared encrypted storage and one bill for two people.",
    plan_family_description:
      "Shared encrypted storage and one bill for up to 6 people.",
    plan_starter_description:
      "More storage and aliases for everyday personal use.",
    plan_pro_description: "Generous storage and aliases for power users.",
    plan_view_full_features: "View full feature list",
    plan_footer_reassurance:
      "All plans include zero-access encryption, no ads, and a 30-day money-back guarantee. Change or cancel anytime.",
    plan_recommended: "Recommended",
    plan_select: "Select",
    plan_loading: "Loading plans...",
    verification_success_title: "Email verified",
    verification_success_desc:
      "Your recovery email has been verified. You can close this tab and return to your other window.",
    close_this_tab: "Close this tab",
    end_to_end_encrypted: "End-to-end encrypted",
    browser_login_title: "Sign in with browser",
    browser_login_desc:
      "Open Aster Mail in your browser, go to Settings, and enter this code to link your phone.",
    browser_login_expires_in: "Expires in ",
    browser_login_generate_new: "Generate new code",
    browser_login_sign_in_password: "Sign in with password instead",
    log_in: "Sign in",
    welcome_subtitle:
      "Modern email, encrypted for you and unreadable to everyone else.",
    last_updated: "Last updated: {{date}}",
    backup_email_placeholder: "backup@email.com",
  },
  passkeys: {
    window_prompt_title: "Continue in a new window",
    window_prompt_message:
      "This browser can't use your passkey on this page. To finish, continue in an Aster Mail window at app.astermail.org.",
    relay_title: "Confirm with your passkey",
    relay_body:
      "{{app}} is asking you to confirm with your passkey or security key. Continue only if you started this in {{app}}.",
    relay_unavailable:
      "To use your passkey, open this window from an Aster app. You can close this window.",
    relay_done: "You can close this window.",
    section_title: "Passkeys and security keys",
    section_description:
      "Use passkeys for fast, secure sign-in with your device biometrics or PIN. Security keys use your device authenticator as a second factor.",
    add_passkey: "Add passkey",
    add_security_key: "Add security key",
    no_passkeys: "No passkeys or security keys registered",
    passkey_badge: "Passkey",
    security_key_badge: "Security key",
    registered: "Added",
    last_used: "Last used",
    never_used: "Never used",
    remove: "Remove",
    delete_passkey_title: "Delete passkey?",
    delete_passkey_description:
      '"{{name}}" will be removed from your account. You will no longer be able to sign in with it.',
    delete_security_key_title: "Delete security key?",
    other_devices_signed_out:
      "Aster signed you out on your other devices. To use them again, sign in and confirm with your security key.",
    remove_last_key_step_up_title: "Remove this security key?",
    remove_last_key_step_up_description:
      "To remove this security key, enter your password.",
    delete_security_key_description:
      '"{{name}}" will be removed from your account. It will no longer work as a second factor.',
    removed: "Passkey removed",
    rename: "Rename",
    rename_saved: "Name updated",
    rename_unavailable:
      "The name wasn't changed because renaming isn't available right now. Try again later.",
    name_not_saved:
      "The key was added, but its name wasn't saved. You can name it later, when renaming is available.",
    register_success: "Passkey registered",
    registering: "Registering...",
    not_supported:
      "Your browser does not support passkeys. Try a modern browser like Chrome, Safari, or Firefox.",
    sign_in_with_passkey: "Sign in with passkey",
    authenticating: "Authenticating...",
    vault_needs_password:
      "Enter your password to decrypt your vault for the first time.",
    unnamed_passkey: "Passkey",
    unnamed_security_key: "Security key",
    passkey_setup_cancelled: "Passkey setup canceled.",
    security_key_not_found:
      "Authentication was canceled, or no authenticator is available on this device.",
    no_platform_authenticator:
      "Windows Hello is not set up on this device. Go to Windows Settings > Accounts > Sign-in options to add a PIN, fingerprint, or face recognition.",
    saved_to_password_manager:
      "Passkey saved to your password manager. To use Windows Hello instead, dismiss the password manager dialog when it appears.",
    passkey_hint:
      "Uses Windows Hello, Face ID, or Touch ID. If your password manager opens, you can save it there or pause the extension to use Windows Hello directly.",
    security_key_hint:
      "Adds a second factor using Windows Hello, a YubiKey, or your password manager.",
  },
  errors: {
    sending_limited: "Sending is limited",
    sending_limited_body: "We've limited sending on this account while we review some unusual activity. You can still read, search and export all of your mail.",
    sending_limited_body_verify: "We've limited sending on this account while we review some unusual activity. You can still read, search and export all of your mail. Upgrading to a paid plan verifies your account and turns sending back on.",
    sending_limited_verify_action: "Upgrade to verify",
    alias_removed_for_safety: "Removed for safety",
    alias_removed_for_safety_body: "This alias was removed because it looked like it could be used to impersonate someone else.",
    alias_sending_disabled: "Sending from this alias is turned off. To send from it, turn sending on first.",
    auth_salt_collision:
      "Sign-in stopped because the server sent an unsafe value, so nothing was unlocked. Contact support before you try again.",
    legacy_login_salt_new_device:
      "To finish a security update to your account, sign in on a device you've used with Aster before. If you can't, reset your password with your recovery key.",
    upload_too_large:
      "The upload is too large. To continue, remove or shrink a file and try again.",
    generic: "Something went wrong. Try again.",
    failed_remove_reaction: "Couldn't remove the reaction. Try again.",
    cannot_react_own_message: "You cannot react to your own message.",
    cannot_react_draft: "You cannot react to a draft or scheduled message.",
    cannot_react_spam_or_trash:
      "You cannot react to messages in Spam or Trash.",
    cannot_react_reply_to:
      "You cannot react to a message with a reply-to address.",
    cannot_react_too_many_recipients:
      "You cannot react to a message with more than 20 recipients.",
    cannot_react_bcc: "You cannot react to a message you were BCC'd on.",
    cannot_react_too_many_emojis:
      "This message already has the maximum number of reactions.",
    cannot_react_limit:
      "You can add up to two reactions to a message. To add another, remove one of yours.",
    cannot_react_no_recipient:
      "This message has no sender to send the reaction to.",
    cannot_react_require_encryption:
      "While Require encryption is on, you cannot react to messages from people outside Aster.",
    failed_send_reaction: "Couldn't send the reaction. Try again.",
    reactions_disabled: "Reactions are turned off in your settings.",
    network: "Couldn't reach the server. Check your connection and try again.",
    unauthorized:
      "You don't have permission to do that. If you think this is a mistake, contact your admin.",
    not_found: "Couldn't find that. It may have been moved or removed.",
    validation: "Check the highlighted fields and try again.",
    server: "Something went wrong on our end. Try again in a moment.",
    timeout: "The request timed out. Check your connection and try again.",
    rate_limit: "You're doing that too often. Wait a moment and try again.",
    send_limit_reached:
      "You've reached your daily sending limit. Try again in {{time}}. Your draft is saved.",
    pending_email_verification:
      "Check your email and click the verification link to activate this account.",
    ip_blocked:
      "Too many failed sign-in attempts. Wait {{time}} and try again. Your account is not locked.",
    invalid_credentials:
      "Wrong email or password. Try again, or reset your password at astermail.org/reset.",
    invalid_credentials_new_domain:
      "Wrong email or password. If you haven't switched to @aster.me yet, sign in with your @astermail.org or @aster.cx address.",
    session_expired:
      "Your session has ended. Sign in again to continue. Your data and drafts are saved on the server.",
    try_again: "Try again.",
    sign_in_domain_unsupported:
      "Sign in with the astermail.org or aster.cx address you registered with. Addresses on your own domain reach the same account.",
    sign_in_domain_unsupported_new_domain:
      "Sign in with the aster.me, astermail.org, or aster.cx address you registered with. Addresses on your own domain reach the same account.",
    invalid_username: "Enter a username between 3 and 40 characters.",
    enter_password: "Enter your password to continue.",
    password_too_long: "This password is too long. Use a shorter one.",
    account_not_found:
      "Couldn't find an account with that name. Check the spelling, or reset your password at astermail.org/reset.",
    login_failed: "Couldn't sign you in. Try again. Your account isn't locked.",
    decrypt_failed:
      "That password didn't unlock your keys on this device. Try again. If it keeps failing, use a recovery code at astermail.org/reset. Your data on the server is unchanged.",
    an_error_occurred: "Something went wrong. Try again.",
    failed_to_block_sender: "Couldn't block this sender. Try again.",
    failed_to_snooze:
      "Couldn't snooze this email. Try again. It's still in your inbox.",
    ghost_alias_not_found: "Couldn't find the ghost alias for this thread.",
    failed_to_resolve_ghost_alias:
      "Couldn't load the ghost alias for this thread. Try again.",
    ghost_alias_rate_limit:
      "You've used all of your ghost aliases for this month. To get more, upgrade your plan or wait for the monthly reset.",
    ghost_alias_already_exists:
      "You already have this ghost alias on your account.",
    failed_to_create_ghost_alias:
      "Couldn't save this ghost alias. Try again. Your other aliases are unchanged.",
    ghost_expiry_extend_only:
      "You can only extend a ghost alias's expiration, not shorten it.",
    ghost_expiry_update_failed: "Couldn't update the expiration. Try again.",
    failed_to_activate_ghost_mode: "Couldn't turn on Ghost Mode. Try again.",
    failed_to_queue_email:
      "Couldn't queue this email for sending. Try again. Your draft is saved.",
    failed_to_send_queued:
      "Couldn't send this email. Try again. Your draft is saved.",
    failed_to_send_external_queued:
      "Couldn't send this email through your linked external account. Try again. Your draft is saved.",
    authentication_failed:
      "Couldn't sign you in. Try again. Your account isn't locked.",
    failed_to_snooze_email:
      "Couldn't snooze this email. Try again. It's still in your inbox.",
    failed_to_snooze_emails: "Couldn't snooze these emails. Try again.",
    failed_to_unsnooze_email:
      "Couldn't return this email to your inbox. Try again.",
    failed_to_list_snoozed:
      "Couldn't load your snoozed emails. Try again. They're safe on the server.",
    auth_required: "Sign in to continue.",
    no_permission:
      "You don't have permission to do that. If you think this is a mistake, contact your admin.",
    invalid_request:
      "Couldn't process that request. Refresh the page and try again.",
    conflict:
      "This was changed somewhere else first. Refresh to see the latest version.",
    rate_limited: "You're doing that too often. Wait a moment and try again.",
    internal_error: "Something went wrong on our end. Try again in a moment.",
    connection_failed:
      "Couldn't reach the server. Check your connection and try again.",
    request_timeout:
      "The request timed out. Check your connection and try again.",
    unexpected_error: "Something went wrong. Try again.",
    encryption_keys_not_loaded:
      "Your private keys are locked on this device. Enter your password to unlock them. Your keys on the server are unchanged.",
    session_expired_reenter:
      "Your session has ended. Enter your password to continue. Your work is saved.",
    encryption_keys_unavailable:
      "Your private keys are locked on this device. Enter your password to unlock them. Your keys on the server are unchanged.",
    crypto_module_unavailable:
      "Encryption couldn't load on this device. Reload the page. If it keeps happening, check your connection.",
    ratchet_key_generation_failed:
      "Encryption keys could not be created on this device, so your account was not created. Try again, and reload the page if it keeps happening.",
    session_expired_send:
      "Your session ended before this email could send. Sign in again to send it. Your draft is saved.",
    send_verification_required:
      "Complete the verification to send this email. Your draft is saved.",
    failed_encrypt_envelope:
      "Couldn't secure this email for sending. Try again. Your draft is saved.",
    pgp_attachments_too_large:
      "These attachments are too large to encrypt with the recipient's PGP key. To send this email, keep attachments under {{size}} in total. Your draft is saved.",
    failed_pgp_encrypt:
      "Couldn't encrypt this email with the recipient's PGP key. Try again. Your draft is saved.",
    no_authenticated_account:
      "No signed-in account was found on this device. Sign in to continue.",
    daily_limit_reached:
      "You've reached your daily sending limit. Try again in {{time}}. Your draft is saved.",
    that_provider: "that provider",
    too_many_recipients:
      "This message has too many recipients. Your account can send to {{max}} at a time, and that limit rises over your first week. Send it in smaller batches. Your draft is saved.",
    recipient_concentration:
      "You've reached the hourly limit for sending to addresses at {{domain}}. Sending this many messages at once to a single provider gets our mail servers blocked. Try again in {{time}}. Your draft is saved.",
    attachments_too_large:
      "These attachments add up to more than {{size}}, the limit for one message on your plan. To send it, remove or shrink a file. Your draft is saved.",
    too_many_attachments:
      "This message has more than {{max}} attachments, the limit for one message. To send it, remove some attachments. Your draft is saved.",
    failed_send_email:
      "Couldn't send this email. Try again. Your draft is saved.",
    cannot_send_no_keys:
      "Required encryption is on, and Aster doesn't have a key for {{recipients}}. To send, ask them to share a key, or turn off required encryption in Settings. Your draft is saved.",
    sender_address_refused:
      "Aster couldn't send this message from the address in the From field. To send it, choose a different address. Your draft is saved.",
    cannot_send_no_recipient_keys:
      "Required encryption is on, and none of your recipients have a key on file. To send, ask them to share one, or turn off required encryption in Settings. Your draft is saved.",
    recipient_keys_unavailable:
      "No encryption key is available for {{recipients}}. Check that the address is correct, then try again. Your draft is saved.",
    recipient_not_on_aster:
      "No Aster Mail account uses {{recipients}}. Check the spelling, then try again. Your draft is saved.",
    post_quantum_unavailable:
      "Aster keeps messages between Aster accounts under post-quantum encryption, and {{recipients}} has not published post-quantum keys yet. Ask them to open Aster or update their app, then try again. Your draft is saved.",
    post_quantum_unverified:
      "Aster keeps messages between Aster accounts under post-quantum encryption, and Aster could not confirm post-quantum keys for {{recipients}}. Try again in a moment, or ask them to open Aster. Your draft is saved.",
    post_quantum_downgraded:
      "{{recipients}} publishes post-quantum keys, but Aster found none it can confirm for this message. A server problem can cause this, and so can tampering with the key lookup. Try again later. Your draft is saved.",
    cannot_send_no_recovery_key:
      "Aster can't send this message yet because the recipient's account is missing the keys needed to read it. Ask them to open Aster on any device or update their app to refresh those keys, then try again. Your draft is saved.",
    message_password_too_weak:
      "The message password is too weak, so the message wasn't sent. Use at least 12 characters, and include a number, a symbol, or both uppercase and lowercase letters.",
    recipient_key_untrusted:
      "A recipient's encryption key changed, so the message wasn't sent. To send it, confirm the change with them another way, then choose Trust new key.",
    recipient_key_unconfirmed:
      "This device hasn't confirmed a recipient's encryption key, so the message wasn't sent. To send it, try again, compare the fingerprint with them another way, and then choose Trust key.",
    recipient_handshake_weaker:
      "A recipient's encryption keys now offer less protection than before, so the message wasn't sent. Ask them to open Aster or update their app, then try again.",
    sent_copy_files_pending:
      "Your message was sent, but its attachments aren't in Sent yet. Open Aster Mail again later to finish saving them.",
    sent_copy_files_failed:
      "Your message was sent, but its attachments couldn't be saved in Sent.",
    sent_copy_keys_missing:
      "Your account has no published encryption keys, so the copy of this message in Sent might not open on your other devices.",
    recipient_lane_key_refused:
      "A recipient's published encryption key didn't pass verification, so the message wasn't sent. Sending again won't work until they open Aster and publish new keys. Your draft is saved.",
    recipient_key_unchecked:
      "A recipient’s safety number needs to be compared again, so the message wasn’t sent. Open their contact, select Safety number, and then compare the numbers. Your draft is saved.",
    recipient_verification_unreadable:
      "The saved safety number verification for a recipient can't be read on this device, so the message wasn't sent. Open their contact, select Safety number, then select Remove verification. Your draft is saved.",
    recipient_key_unreadable:
      "A recipient's saved encryption key can't be read on this device, so the message wasn't sent. To send it, confirm their key with them another way, then choose Trust new key.",
    conversation_state_unconfirmed:
      "Couldn't confirm the latest encryption state for this conversation, so the message wasn't sent. Check your connection and try again. Your draft is saved.",
    conversation_state_storage_failed:
      "Couldn't read or save this conversation's encryption state on this device, so the message wasn't sent. Try sending it again. Your draft is saved.",
    conversation_state_busy:
      "Another window or device updated this conversation while you were sending, so the message wasn't sent. Try sending it again. Your draft is saved.",
    recipient_bundle_unreadable:
      "A recipient's published encryption keys couldn't be read, so the message wasn't sent. Try again later. Your draft is saved.",
    conversation_state_missing:
      "The encryption state for this conversation is missing from the server, so the message wasn't sent. Sign out and sign in again to restore it. Your draft is saved.",
    key_trust_check_failed:
      "Couldn't check the recipients' encryption keys, so the message wasn't sent. Check your connection and try again.",
    recipient_classification_unavailable:
      "Couldn't confirm how to deliver to {{recipients}}. Check your connection and try again.",
    failed_send_external:
      "Couldn't send this email through your linked external account. Try again. Your draft is saved.",
    failed_queue_email:
      "Couldn't queue this email for sending. Try again. Your draft is saved.",
    no_active_account:
      "No signed-in account was found on this device. Sign in to continue.",
    failed_queue_reply:
      "Couldn't queue this reply for sending. Try again. Your draft is saved.",
    no_recipients: "Add at least one recipient before sending.",
    failed_queue_forward:
      "Couldn't queue this forward for sending. Try again. Your draft is saved.",
    failed_send: "Couldn't send this email. Try again. Your draft is saved.",
    send_unconfirmed:
      "Aster could not confirm that this email was sent. Check Sent before you try again. Your draft is saved.",
    scheduled_unverifiable:
      "This scheduled email can't be verified, so you can only cancel it.",
    scheduled_may_have_sent:
      "This scheduled email was not canceled because it may have already been sent. Check Sent.",
    incorrect_password:
      "Incorrect password. Try again. Your account isn't locked.",
    no_keys_available:
      "Your private keys are locked on this device. Enter your password to unlock them. Your keys on the server are unchanged.",
    session_expired_login:
      "Your session has ended. Sign in again to continue. Your data and drafts are saved on the server.",
    saved_accounts_unavailable:
      "Aster can't read your saved accounts right now. They're still on this device.",
    session_identity_mismatch:
      "This device was signed in to a different account, so Aster signed you out to keep the accounts separate. Sign in again. Your data is unchanged.",
    vault_rolled_back:
      "The server sent an older copy of your encryption keys than the one last used on this device, so Aster Mail didn't use it. Contact support for help.",
    key_material_unavailable:
      "Your private keys are locked on this device. Enter your password to unlock them. Your keys on the server are unchanged.",
    storage_compromised:
      "The encrypted data on this device doesn't match what Aster expected, which can indicate tampering. Sign out and back in. If the warning returns, contact hello@astermail.org right away. Your data on the server is unchanged.",
    registration_failed:
      "Sign-up didn't finish, and no account was created. Start over and try again.",
    registration_cancelled: "Sign-up canceled",
    authentication_failed_webauthn:
      "Couldn't sign in with your passkey. Try again, or use another verification method.",
    passkey_sign_in_not_found:
      "Passkey sign-in was canceled, or no passkey for this account was found. Try again, or use another verification method.",
    passkey_sign_in_timed_out:
      "Passkey sign-in timed out. Try again, and confirm on your device when it asks.",
    passkey_sign_in_not_supported:
      "This browser can't use passkeys on this page. Try another browser, or use another verification method.",
    authentication_cancelled: "Authentication canceled",
    alias_empty: "Enter an alias name.",
    alias_too_short: "Use at least 3 characters.",
    alias_too_long: "Use 64 characters or fewer.",
    alias_consecutive_dots: "An alias can't contain two dots in a row.",
    alias_numeric_only: "An alias name can't be only numbers.",
    alias_not_available: "This alias is taken. Try a different one.",
    alias_invalid_chars:
      "Use only letters, numbers, dots, underscores, and hyphens.",
    domain_empty: "Enter a domain name.",
    domain_too_long: "This domain is too long. Use a shorter one.",
    domain_reserved:
      "You can't use astermail.org or aster.cx here. Use another domain you own.",
    domain_reserved_new_domain:
      "You can't use aster.me, astermail.org, or aster.cx here. Use another domain you own.",
    domain_invalid_format: "Enter a valid domain.",
    domain_www_prefix: "Enter your domain without www.",
    domain_invalid_label:
      "One part of this domain is too long or too short. Check the domain and try again.",
    domain_invalid_chars:
      "This domain contains characters that are not allowed. Check the spelling and try again.",
    address_empty: "Enter the part of the address before the @.",
    address_too_short: "Enter at least one character.",
    address_too_long: "Use 64 characters or fewer.",
    address_invalid_chars:
      "Use only letters, numbers, dots, underscores, and hyphens.",
    address_consecutive_dots: "An address can't contain two dots in a row.",
    address_numeric_only: "An address can't be only numbers.",
    max_accounts:
      "You can be signed in to up to {{max}} accounts at once. To add another, remove one.",
    account_already_added:
      "This account is already signed in on this device. Switch to it from the account menu instead.",
    client_upgrade_required:
      "To keep using your account, update Aster Mail to the latest version.",
    failed_encrypt_draft:
      "Couldn't save this draft securely on this device. Try again. Your text is still in the composer.",
    failed_decrypt_draft:
      "Couldn't open this draft on this device. Sign out and back in, then try again.",
    version_conflict:
      "This was changed somewhere else first. Refresh to see the latest version.",
    file_too_large:
      "This file is {{size}} MB, which is over the {{limit}} MB limit. Try a smaller file.",
    no_emails_in_mbox:
      "This MBOX file has no readable emails. Try a different export.",
    no_emails_in_pst:
      "This PST file has no readable emails. Try a different export.",
    no_data_in_csv: "This CSV file has no rows. Try a different file.",
    email_skipped_size:
      "Email {{number}} was skipped because it is over the {{limit}} MB limit. The rest of your import is continuing.",
    failed_parse_email:
      "Email {{number}} could not be read: {{error}}. The rest of your import is continuing.",
    failed_parse_pst:
      "Couldn't read a message in this PST file: {{error}}. Export from Outlook as MBOX instead.",
    pst_conversion_required:
      "Aster can't read PST files directly. To import, export your emails from Outlook as MBOX or as individual EML files.",
    failed_parse_pst_file:
      "Couldn't read this PST file: {{error}}. Export from your email client as MBOX and try again.",
    no_valid_emails_csv:
      "No usable emails were found in this CSV. The file needs columns like from, to, subject, body, and date. Check the headers and try again.",
    failed_parse_csv:
      "This CSV could not be read: {{error}}. Check the file and try again.",
    failed_parse_eml:
      "This EML could not be read: {{error}}. Check the file and try again.",
    row_skipped:
      "Row {{number}} was skipped because it was missing required fields. The rest of your import is continuing.",
    emails_skipped_invalid:
      "We skipped {{count}} emails that had no sender or no body. The rest were imported.",
    unrecognized_format:
      "Aster cannot read {{name}}. Supported formats are MBOX, EML, CSV, and PST. Save the file as one of these and try again.",
    unknown_error: "Something went wrong. Try again.",
    health_check_failed: "The diagnostic did not finish. Try again.",
    unexpected_health_check_error:
      "The diagnostic ran into an error. Try again.",
    all_emails_rejected:
      "All {{count}} emails in this file were skipped because each one was missing a sender or body, so nothing was imported. Check the source export and try again.",
    wrong_vault_password:
      "That password did not unlock your keys on this device. Try again. If it keeps failing, use a recovery code at astermail.org/reset. Your data on the server is unchanged.",
    vault_tampered:
      "The encrypted data on this device doesn't match what Aster expected, which can indicate tampering. To review it, go to Settings > Security. If the warning returns, contact hello@astermail.org. Your data on the server is unchanged.",
    vault_version_drift:
      "Aster is upgrading your encrypted storage from an older version. Your data is safe, and this happens only once.",
    vault_missing_key:
      "Couldn't find the device key needed to read this storage. To link this device again, sign out and back in. Your data on the server is unchanged.",
    wrong_folder_password:
      "Incorrect folder password. Try again. The folder stays locked.",
    folder_password_wait:
      "Too many folder password attempts. Wait {{time}} and try again.",
    wrong_external_account_password:
      "The password for your external account didn't match. Check it in Settings, then try again. Your saved connection is unchanged.",
    decrypt_wrong_key:
      "This device doesn't have the right key to read this email. Sign out and back in. Your email is safe on the server.",
    decrypt_corrupt_ciphertext:
      "This email is on the server, but it was corrupted while downloading. Refresh and try again. If it keeps failing, contact hello@astermail.org.",
    decrypt_sender_error:
      "The sender encrypted this email in a format Aster can't read. Ask them to send it again. Your other emails are unaffected.",
    metadata_undecryptable_change:
      "This device cannot open this message's details, so your change is not saved. To reload your keys, sign out and back in. Your message on the server is unchanged.",
    no_unsubscribe_method:
      "This sender didn't include an unsubscribe header. To unsubscribe, use the link in the email, or mark it as spam.",
    invalid_unsubscribe_address:
      "The unsubscribe address from this sender isn't valid. To unsubscribe, use the link in the email.",
    tor_unsupported_platform:
      "Tor isn't available in Aster Mail. To use Tor, open Aster Mail in Tor Browser.",
    tor_native_only:
      "Tor isn't available in Aster Mail. To use Tor, open Aster Mail in Tor Browser.",
    tor_plugin_missing:
      "Tor isn't available in Aster Mail. To use Tor, open Aster Mail in Tor Browser.",
    cdn_relay_misconfigured:
      "The CDN relay is not configured for this build. Switch to a direct connection in Settings. If you need help, contact hello@astermail.org.",
    device_repair_required:
      "This device's key is missing. Pair the device again from your desktop app. Your account and data are unchanged.",
    device_challenge_mismatch:
      "This device's identity check did not match, which can indicate tampering. Re-pair from your desktop app, and if the warning returns contact hello@astermail.org.",
    metadata_migration_stalled:
      "Couldn't finish upgrading your local storage after several tries. Check your connection and reopen Aster. Your mail on the server is safe.",
    load_failed: "Couldn't load this. Try again.",
    data_integrity_failed:
      "This data failed an integrity check, so it was not loaded.",
    note_too_large: "This note is too long. Shorten it and try again.",
    number_out_of_range: "Enter a whole number from {{min}} to {{max}}.",
    invalid_date: "Enter a valid date.",
  },
  folder_retention: {
    title: "Folder auto-clean",
    subtitle:
      "Automatically remove old emails from a folder. Starred and pinned emails are always kept.",
    add: "Add auto-clean",
    empty_title: "No auto-clean folders yet",
    empty_description:
      "Pick a folder and a retention period to keep it tidy automatically.",
    edit_title: "Auto-clean folder",
    folder: "Folder",
    select_folder: "Select a folder",
    no_folders: "Create a custom folder first to use auto-clean.",
    retention_period: "Delete emails older than",
    days_suffix: "days",
    mode: "When cleaning",
    mode_trash: "Move to trash",
    mode_trash_hint: "Recoverable for about 30 days",
    mode_permanent: "Delete permanently",
    mode_permanent_hint: "Cannot be undone",
    mode_archive: "Move to archive",
    mode_archive_hint: "Removed from inbox, kept and recoverable",
    enabled: "Enabled",
    preview_some: "About {{count}} emails will be cleaned on the next run.",
    preview_some_one: "About {{count}} email will be cleaned on the next run.",
    preview_none: "No emails currently match this rule.",
    keeps_note: "Starred and pinned emails are always kept.",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    remove: "Remove",
    permanent_confirm:
      "Permanently delete emails older than {{days}} days in this folder? This cannot be undone.",
    summary_older_than: "Older than {{days}} days",
    summary_trash: "to trash",
    summary_permanent: "permanently",
    summary_archive: "to archive",
    card_badge: "Auto-clean",
    disabled_badge: "Off",
    upgrade_title: "Folder auto-clean is a paid feature",
    upgrade_body: "Upgrade to Star or higher to automatically clean folders.",
    save_failed: "Couldn't save the auto-clean rule. Try again.",
    load_failed: "Couldn't load auto-clean rules. Try again.",
    deleted_toast: "Auto-clean rule removed.",
    saved_toast: "Auto-clean rule saved.",
  },
  mail_rules: {
    editor_description: "Name your rule and tell it what to do.",
    editor_server_notice:
      "Rules run on Aster servers, so Aster can read their conditions and actions.",
    drag_handle: "Drag handle",
    title: "Mail rules",
    subtitle: "Automatically organize incoming mail.",
    new_rule: "New rule",
    at_limit_upgrade:
      "You've reached your plan's mail rule limit. Upgrade to add more.",
    rule_limit_reached: "Mail rule limit reached",
    rule_limit_body:
      "You've reached your plan's mail rule limit. Upgrade to add more.",
    edit_rule: "Edit rule",
    create_rule: "Create rule",
    save_rule: "Save rule",
    cancel: "Cancel",
    delete: "Delete",
    rule_name_placeholder: "Rule name",
    rule_color: "Color",
    when_mail_matches: "When mail matches",
    match_all: "all conditions",
    match_any: "any condition",
    do_this: "Do this",
    add_condition: "Add condition",
    apply_to_existing: "Apply to existing mail now",
    apply_to_existing_started:
      "Applying this rule to your existing mail. This runs in the background.",
    apply_to_existing_failed: "Couldn't start applying this rule. Try again.",
    apply_to_existing_cancel: "Stop applying",
    apply_to_existing_cancel_failed: "Couldn't stop this run. Try again.",
    apply_to_existing_queued: "Queued...",
    apply_to_existing_progress:
      "Applying: {{scanned}} scanned, {{applied}} updated",
    apply_to_existing_progress_total:
      "Applying: {{scanned}} of {{total}} scanned, {{applied}} updated",
    apply_to_existing_done: "Done: {{scanned}} scanned, {{applied}} updated",
    apply_to_existing_done_encrypted:
      "Done: {{scanned}} scanned, {{applied}} updated. This rule skipped {{count}} encrypted messages because only your device can read them.",
    apply_to_existing_done_encrypted_one:
      "Done: {{scanned}} scanned, {{applied}} updated. This rule skipped {{count}} encrypted message because only your device can read it.",
    apply_to_existing_done_encrypted_other:
      "Done: {{scanned}} scanned, {{applied}} updated. This rule skipped {{count}} encrypted messages because only your device can read them.",
    apply_to_existing_canceled: "Stopped: {{applied}} updated",
    apply_to_existing_canceled_encrypted:
      "Stopped: {{applied}} updated. This rule skipped {{count}} encrypted messages because only your device can read them.",
    apply_to_existing_canceled_encrypted_one:
      "Stopped: {{applied}} updated. This rule skipped {{count}} encrypted message because only your device can read it.",
    apply_to_existing_canceled_encrypted_other:
      "Stopped: {{applied}} updated. This rule skipped {{count}} encrypted messages because only your device can read them.",
    apply_to_existing_error: "Applying to existing mail failed. Try again.",
    local_apply_running:
      "Checking encrypted messages on this device: {{checked}} of {{total}}, {{applied}} updated",
    local_apply_done:
      "Encrypted messages checked on this device: {{checked}}, {{applied}} updated.",
    local_apply_unreadable:
      "Messages that couldn't be decrypted: {{unreadable}}.",
    local_apply_stopped:
      "Stopped checking encrypted messages: {{checked}} checked, {{applied}} updated.",
    local_apply_failed:
      "Some encrypted messages couldn't be updated. Try again.",
    local_apply_unsupported:
      "This rule uses conditions that only the server can check, so it can't sort encrypted messages.",
    empty_title: "No rules yet",
    empty_description:
      "Create your first rule to automatically organize incoming mail.",
    empty_cta: "Create rule",
    applied_count: "Applied to {{count}} messages",
    applied_count_one: "Applied to {{count}} message",
    field_from: "From",
    field_to: "To/Cc/Bcc",
    field_subject: "Subject",
    field_body: "Body",
    field_has_attachment: "Has attachment",
    op_is: "is",
    op_contains: "contains",
    op_is_not: "is not",
    op_starts_with: "starts with",
    op_yes: "yes",
    op_no: "no",
    action_move_to: "Move to",
    action_apply_label: "Apply label",
    action_apply_labels: "Apply labels",
    alias_delivery_conflict:
      "Alias {{ alias }} delivers to {{ alias_target }}, but this rule sends it to {{ rule_target }}, and the rule takes priority.",
    alias_label_conflict:
      "Alias {{ alias }} labels its mail {{ alias_target }}, so this rule adding {{ rule_target }} applies as well.",
    action_mark_as: "Mark as",
    action_star: "Star",
    action_skip_inbox: "Skip inbox",
    action_delete: "Delete",
    action_forward: "Forward",
    action_auto_reply: "Auto-reply",
    action_pin: "Pin",
    action_snooze: "Snooze",
    action_categorize: "Categorize",
    action_notify: "Notify",
    field_reply_to: "Reply-To",
    field_cc: "Cc",
    field_bcc: "Bcc",
    field_any_recipient: "Any recipient",
    field_header: "Header",
    field_list_id: "List-ID",
    field_attachment_name: "Attachment name",
    field_is_reply: "Is reply",
    field_is_forward: "Is forward",
    field_is_auto_submitted: "Auto-submitted",
    field_has_calendar_invite: "Has calendar invite",
    field_has_list_id: "Has List-ID",
    field_attachment_size: "Attachment size",
    field_total_size: "Total size",
    field_recipient_count: "Recipient count",
    field_spam_score: "Spam score",
    field_date_received: "Date received",
    field_dkim_result: "DKIM result",
    field_spf_result: "SPF result",
    field_dmarc_result: "DMARC result",
    op_does_not_contain: "does not contain",
    op_ends_with: "ends with",
    op_is_empty: "is empty",
    op_matches_regex: "matches regex",
    op_matches_domain: "matches domain",
    op_does_not_match_domain: "does not match domain",
    op_greater_than: "greater than",
    op_less_than: "less than",
    op_equals: "equals",
    op_older_than_days: "older than (days)",
    op_newer_than_days: "newer than (days)",
    regex_backreference:
      "Backreferences like \\1 are not supported. Rewrite the pattern without them.",
    regex_lookaround:
      "Lookahead and lookbehind are not supported. Rewrite the pattern without them.",
    regex_invalid:
      "This regex pattern is not valid. Check the syntax and try again.",
    regex_empty: "A regex pattern is needed before saving.",
    regex_too_complex:
      "This regex pattern is too complex to save. Use fewer repeats or alternatives and try again.",
    regex_invalid_reason: "This regex pattern is not valid: {{reason}}",
    regex_too_long: "This regex is too long. Shorten it and try again.",
    last_condition_required:
      "Add at least one condition before saving this rule.",
    last_action_required: "Add at least one action before saving this rule.",
    read: "Read",
    unread: "Unread",
    none: "None",
    no_labels: "No labels",
    no_labels_create_hint: "No labels yet. Create one from the sidebar.",
    delete_rule_title: "Delete rule?",
    delete_rule_body: "Incoming mail will no longer be filtered by this rule.",
    menu_enable: "Enable",
    menu_disable: "Disable",
    menu_duplicate: "Duplicate",
    menu_delete: "Delete",
    menu_run_on_existing: "Run on existing mail",
    and_label: "AND",
    or_label: "OR",
    value_placeholder: "Value",
    pick_folder: "Pick a folder",
    pick_labels: "Pick labels",
    load_failed:
      "Couldn't load your rules. Try again. Your saved rules are safe.",
    save_failed:
      "Couldn't save this rule. Try again. The earlier version is still active.",
    reorder_failed:
      "Couldn't save the new order. Try again. Your rules still run in their previous order.",
    rule_delete_failed:
      "Couldn't delete this rule. Try again. The rule is still active.",
    snooze_needs_future: "Pick a date and time in the future.",
    match_case: "Match case",
    header_name_placeholder: "Header name",
    value_unit_bytes: "B",
    value_unit_kb: "KB",
    value_unit_mb: "MB",
    value_unit_gb: "GB",
    value_unit_days: "days",
    auth_pass: "pass",
    auth_fail: "fail",
    auth_none: "none",
    auth_missing: "missing",
    category_primary: "Primary",
    category_important: "Important",
    category_promotions: "Deals",
    category_social: "Social",
    category_updates: "Notifications",
    category_forums: "Discussions",
    template_placeholder: "Template",
    forward_to_placeholder: "alice@example.com",
    snooze_1_hour: "1 hour",
    snooze_1_day: "1 day",
    snooze_3_days: "3 days",
    snooze_1_week: "1 week",
    snooze_custom: "Custom date",
    notify_on: "on",
    notify_off: "off",
    pin_label: "Pin",
    add_action: "Add action",
    more_actions: "More actions",
    coming_soon: "Coming soon",
    untitled_rule_name: "Untitled rule",
    hint_name_required: "Enter a name for this rule.",
    hint_conditions_required:
      "Add at least one condition before saving this rule.",
    hint_actions_required: "Add at least one action before saving this rule.",
    hint_condition_incomplete:
      "Complete every condition before saving this rule.",
    hint_forward_required: "Enter the email address to forward to.",
    hint_snooze_required: "Choose a snooze date.",
    hint_categorize_required: "Choose a category.",
    hint_move_to_required: "Choose a folder to move to.",
    hint_labels_required: "Choose at least one label.",
    name_label: "Name",
    editor_mode_label: "Editor mode",
    apply_existing_on_create: "Also apply to mail you already have",
    create_from_message: "Create rule from this message",
    search_placeholder: "Search rules",
    no_search_results: "No rules match your search.",
    status_off: "Off",
    move_up: "Move up",
    move_down: "Move down",
    edit_rule_named: "Edit rule {{name}}",
    toggle_rule_named: "Turn rule {{name}} on or off",
    more_actions_named: "More actions for {{name}}",
    limit_notice: "Your plan includes up to {{limit}} rules.",
    copy_name: "{{name}} (copy)",
    rule_duplicated: "Rule duplicated",
    duplicate_failed: "Couldn't duplicate the rule. Try again.",
    rule_deleted: "Rule {{name}} deleted",
    delete_failed: "Couldn't delete the rule. Try again.",
    toggle_failed: "Couldn't update the rule. Try again.",
    toggle_from_script:
      "This rule comes from a script. To turn it on or off, edit the script.",
    summary_when: "When",
    summary_then: "Then",
    summary_and: "and",
    summary_or: "or",
    summary_not: "not {{condition}}",
    summary_quoted: '"{{value}}"',
    summary_condition: "{{field}} {{operator}} {{value}}",
    summary_condition_no_value: "{{field}} {{operator}}",
    summary_bool_no: "{{field}}: no",
    summary_header_field: "Header {{name}}",
    summary_missing_value: "(no value)",
    summary_older_than_days: "Older than {{formatted}} days",
    summary_older_than_days_one: "Older than {{formatted}} day",
    summary_newer_than_days: "Received in the last {{formatted}} days",
    summary_newer_than_days_one: "Received in the last {{formatted}} day",
    summary_no_conditions: "No conditions",
    summary_no_actions: "No actions",
    summary_move_to: "Move to {{folder}}",
    summary_apply_labels: "Add labels {{labels}}",
    summary_mark_read: "Mark as read",
    summary_mark_unread: "Mark as unread",
    summary_forward: "Forward to {{address}}",
    summary_categorize: "Categorize as {{category}}",
    summary_notify_on: "Notify me",
    summary_notify_off: "Don't notify me",
    remove_action: "Remove action",
    field_section_recipient: "Recipient / Sender",
    field_section_content: "Content",
    field_section_attachments: "Attachments",
    field_section_properties: "Properties",
    field_section_authentication: "Authentication",
    your_rules: "Your rules ({{count}})",
    pick_an_action: "Pick an action",
    pick_a_field: "Pick a field",
    tab_visual: "Visual",
    tab_expression: "Expression",
    expression_placeholder:
      'from.address is "alice@example.com" and subject contains "receipt"',
    expression_parse_error:
      "This expression is not valid. Check the syntax and try again.",
    expr_empty_expression: "Enter an expression before saving.",
    expr_unterminated_string: "A value is missing its closing quotation mark.",
    expr_unexpected_char: 'The character "{{value}}" is not allowed here.',
    expr_unexpected_token:
      '"{{value}}" is unexpected here. Check the spelling, the quotation marks, and the parentheses.',
    expr_expected_rparen: "A closing parenthesis is missing.",
    expr_expected_field:
      "Enter a field name here, such as from.address, subject, or has_attachment.",
    expr_unknown_field:
      '"{{value}}" is not a field you can use. Try from.address, subject, body, has_attachment, spam_score, or date_received.',
    expr_too_many_sources: "This rule can include up to {{value}} sources.",
    expr_expected_operator:
      "Enter an operator here, such as is, contains, ends_with, or greater_than.",
    expr_expected_string:
      'Enter a value in quotation marks, such as "example.com".',
    expr_expected_number: "Enter a number here.",
    expr_invalid_number: "That number is not valid.",
    expr_expected_is: 'Expected the word "is" here.',
    expr_expected_bool_value: "Enter true or false here.",
    expr_expected_bool_value_got: 'Enter true or false here, not "{{value}}".',
    expr_expected_auth_value: "Enter pass, fail, none, or missing here.",
    expr_expected_auth_value_got:
      'Enter pass, fail, none, or missing here, not "{{value}}".',
    expr_expected_numeric_op:
      "Enter a numeric comparison here, such as >, <, =, or equals.",
    expr_expected_date_op: "Enter older_than_days or newer_than_days here.",
    expr_expected_date_op_got:
      'Enter older_than_days or newer_than_days here, not "{{value}}".',
    expr_bad_address_op:
      'The operator "{{value}}" does not work on address fields. Try is, contains, starts_with, ends_with, matches_domain, or matches_regex.',
    expr_bad_text_op:
      'The operator "{{value}}" does not work on text fields. Try is, contains, starts_with, ends_with, is_empty, or matches_regex.',
    expr_bad_attachment_op:
      'The operator "{{value}}" does not work on attachment names. Try contains, ends_with, or matches_regex.',
    expr_unhandled_field: "This field cannot be used here.",
    expr_misplaced_case_flag:
      "case_sensitive can only follow a text value in quotation marks.",
    expr_internal_error:
      "This expression could not be read. Check the syntax and try again.",
    expr_server_rejected:
      "This part of the expression can't be saved. Check the syntax and try again.",
    expr_line_col: "(line {{line}}, column {{col}})",
    cannot_render_visual:
      "This rule has nested conditions that the visual editor can't show. To edit it, use the Expression view.",
    templates_button: "Templates",
    templates_title: "Rule templates",
    templates_subtitle:
      "Start from a ready-made rule and customize it before saving.",
    templates_search_placeholder: "Search templates",
    templates_empty: "No templates match your search.",
    templates_use: "Use template",
    templates_customize: "Needs a detail from you",
    templates_category_organize: "Organize",
    templates_category_cleanup: "Clean up",
    templates_category_priority: "Priority",
    templates_category_security: "Security",
    tpl_folder_auto_clean_name: "Folder auto-clean",
    tpl_folder_auto_clean_desc:
      "Automatically remove emails from a folder once they're older than a number of days you choose. Starred and pinned emails are always kept.",
    tpl_newsletters_name: "Sort newsletters",
    tpl_newsletters_desc:
      "When a message comes from a mailing list (it carries a List-Id header), file it under the Newsletters category.",
    tpl_social_name: "Group social notifications",
    tpl_social_desc:
      "When the sender is Facebook, LinkedIn, X/Twitter, or Instagram, move the message to the Social category.",
    tpl_promotions_name: "Catch deals",
    tpl_promotions_desc:
      "When the subject mentions sale, discount, coupon, or '% off', move the message to the Deals category.",
    tpl_calendar_name: "Collect calendar invites",
    tpl_calendar_desc:
      "When a message contains a calendar invitation (.ics), file it under the Notifications category.",
    tpl_large_attachments_name: "Flag large attachments",
    tpl_large_attachments_desc:
      "When a message has an attachment larger than 10 MB, move it to a folder you choose. Pick the folder before saving.",
    tpl_no_reply_name: "Tidy automated mail",
    tpl_no_reply_desc:
      "When a message is machine-generated (it carries an Auto-Submitted header, such as mail from no-reply senders), file it under Notifications.",
    tpl_receipts_name: "Archive receipts",
    tpl_receipts_desc:
      "When the subject mentions receipt, invoice, or order confirmation, skip the inbox and file it under Notifications.",
    tpl_vip_sender_name: "Star a key sender",
    tpl_vip_sender_desc:
      "When mail arrives from a sender you choose, star it and send a notification. Enter the sender's address before saving.",
    tpl_keyword_star_name: "Star by keyword",
    tpl_keyword_star_desc:
      "When the subject contains a word you choose, star the message. Enter the keyword before saving.",
    tpl_auth_failures_name: "Hold suspicious mail",
    tpl_auth_failures_desc:
      "When a message fails its SPF, DKIM, or DMARC checks (a common sign of spoofing), keep it out of the inbox and mark it read.",
    script_title: "Sieve script",
    script_subtitle: "Filter new mail with a Sieve script that you write or import.",
    script_card_description: "Filters new mail with your script. Select to view or edit it.",
    script_load_failed: "Couldn't load your script. Select to try again.",
    script_rule_name: "Sieve script {{number}}",
    script_turn_on: "Turn on script",
    script_import: "Import file",
    script_export: "Export",
    script_export_this: "This script",
    script_export_rules: "Other mail rules as Sieve",
    script_line: "Line {{line}}: {{message}}",
    script_effects_title: "What this script does",
    script_effect_folders: "Moves mail to: {{folders}}",
    script_effect_create: "Creates these folders when you save: {{folders}}",
    script_effect_trash: "Moves discarded mail to Trash",
    script_effect_read: "Marks mail as read",
    script_effect_star: "Stars mail",
    script_no_effect: "This script leaves all mail in your inbox, so there's nothing to save.",
    script_warning_late_flag: "This flag comes after the message is filed, so it has no effect.",
    script_warning_unreachable: "This part never runs.",
    script_warning_no_effect: "This part has no effect.",
    script_notes_title: "About script filtering",
    script_note_aster: "Scripts filter new mail from outside Aster. Messages from other Aster addresses aren't filtered.",
    script_note_spam: "Mail that's marked as spam stays in Spam, even if your script files it in another folder.",
    script_note_other_rules: "Your other mail rules still run.",
    script_over_limit: "This script needs {{needed}} mail rules, and your plan has {{available}} left. Shorten the script or upgrade your plan.",
    script_out_of_date: "The active filters don't match this script. To update them, save the script.",
    script_unreadable: "The text of your script can't be shown, but its filters still work. To replace it, enter a new script and save. To remove it, select Delete.",
    script_saved: "Script saved.",
    script_save_failed: "Couldn't save the script. Try again.",
    script_changed: "This script was changed somewhere else. To replace that version with yours, save again.",
    script_changed_elsewhere: "This script was changed somewhere else. Try again.",
    script_too_many_saves: "You've saved too many times. Wait a minute, and then try again.",
    script_folder_failed: "Couldn't create the folder \"{{name}}\". Try again.",
    script_deleted: "Script deleted.",
    script_delete_failed: "Couldn't delete the script. Try again.",
    script_delete_title: "Delete script?",
    script_delete_message: "New mail will no longer be filtered by this script. You can't undo this action.",
    script_import_failed: "Couldn't read this file. Choose a text file that contains a Sieve script.",
    script_replace_title: "Replace script?",
    script_replace_message: "The imported file replaces the text in the editor.",
    script_replace_confirm: "Replace",
    script_skipped_title: "Some rules can't be exported",
    script_skipped_message: "These rules won't be in the file. All other rules are included.",
    script_skipped_all: "None of your rules can be exported as Sieve.",
    script_skipped_off: "{{name}} (turned off)",
    script_skipped_unsupported: "{{name}} (has no Sieve equivalent)",
    script_folder_suggestion: "Did you mean \"{{name}}\"?",
    script_problem_too_large: "The script is too large. The limit is 32 KB.",
    script_problem_character: "This line contains a character that isn't allowed.",
    script_problem_unexpected: "The text on this line isn't valid here.",
    script_problem_unclosed_text: "A closing quotation mark or period is missing.",
    script_problem_unclosed_comment: "A comment isn't closed.",
    script_problem_semicolon: "A semicolon is missing.",
    script_problem_unclosed_block: "A closing brace is missing.",
    script_problem_nesting: "The conditions are nested too deeply.",
    script_problem_text_length: "The text is too long.",
    script_problem_list_length: "The list has too many entries.",
    script_problem_number: "The number isn't valid.",
    script_problem_require_first: "Move \"require\" to the top of the script.",
    script_problem_extension: "The extension \"{{name}}\" isn't supported.",
    script_problem_not_required: "To use this, add \"{{name}}\" to \"require\" at the top of the script.",
    script_problem_command: "The command \"{{name}}\" isn't supported.",
    script_problem_test: "The test \"{{name}}\" isn't supported.",
    script_problem_option: "The option \"{{name}}\" isn't supported.",
    script_problem_arguments: "\"{{name}}\" isn't written correctly.",
    script_problem_comparison: "The comparison \"{{name}}\" isn't supported.",
    script_problem_header_name: "The header name \"{{name}}\" isn't valid.",
    script_problem_address_header: "The header \"{{name}}\" can't be used with \"address\".",
    script_problem_flag: "The flag \"{{name}}\" isn't supported.",
    script_problem_wildcards: "The pattern has too many wildcards.",
    script_problem_folder_missing: "The folder \"{{name}}\" doesn't exist.",
    script_problem_folder_ambiguous: "More than one folder matches \"{{name}}\". Rename one of them.",
    script_problem_folder_label: "\"{{name}}\" is a label. Scripts can move mail only to folders.",
    script_problem_folder_closed: "Scripts can't move mail to \"{{name}}\".",
    script_problem_two_folders: "The same message can go to two places. Add \"stop;\" after the first one.",
    script_problem_discards_all: "This script discards all mail. Add a condition before \"discard\".",
    script_problem_complex: "The script is too complex. Shorten it or use fewer conditions.",
    script_problem_rule_count: "The script has too many actions. Shorten it.",
  },
  badges: {
    title: "Badges",
    description: "Personal touches you've collected.",
    not_earned: "Not earned yet",
    active_badge: "Active badge",
    none: "None",
    show_on_profile: "Show on profile",
    show_on_profile_description:
      "Display your active badge to other Aster users.",
    show_in_signature: "Show in signature",
    show_in_signature_description:
      "Include your active badge in outgoing email signatures.",
    granted_at: "Earned {date}",
    empty_state: "You haven't found any badges yet.",
    claim_failed: "Couldn't save this badge. Try again.",
  },
  secure_view: {
    preview: "Preview",
    preview_attachment: "Preview {{name}}",
    download_attachment: "Download {{name}}",
    text_preview_truncated:
      "This preview shows the first 1 MB. Download the file to see all of it.",
    media_unsupported:
      "Your browser can't play this file. Download it to open it.",
    expires_on: "Expires {{date}}",
    title: "Secure message",
    from: "From",
    expires: "Expires",
    expired: "This secure message has expired and is no longer available.",
    password_prompt:
      "This message is protected. Enter the password to view it.",
    password_label: "Password",
    view_button: "View message",
    unlocking: "Unlocking...",
    wrong_password: "Incorrect password. Try again.",
    locked: "Too many attempts. Try again later.",
    decrypt_failed: "Couldn't decrypt this message.",
    loading: "Loading...",
    not_found: "This secure message could not be found.",
    attachments: "Attachments",
    download: "Download",
    powered_by_prefix: "Sent securely via",
    deleted: "This secure message has been deleted and is no longer available.",
    reply_label: "Send a reply",
    reply_placeholder: "Write your reply...",
    reply_button: "Send reply",
    reply_sending: "Sending...",
    reply_sent: "Your reply has been sent.",
    reply_failed: "Couldn't send your reply. Try again.",
    reply_not_encrypted_notice:
      "This reply isn't end-to-end encrypted. Don't include passwords or other private information.",
    reply_limit_reached: "This message has reached its reply limit.",
    delete_button: "Delete message",
    delete_confirm_prompt: "Delete this message? This cannot be undone.",
    delete_confirm_yes: "Delete",
    delete_confirm_no: "Cancel",
    delete_failed: "Couldn't delete this message. Try again.",
  },
  compose: {},
  shared_mailboxes: {
    tab_label: "Shared mailboxes",
    create: "Create",
    created: "Shared mailbox created",
    create_failed: "Couldn't create the shared mailbox. Try again.",
    create_hint:
      "{{count}}/{{max}} shared mailboxes. Everyone with access reads and sends from the same address.",
    limit_reached: "Your plan allows up to {{max}} shared mailboxes.",
    address_placeholder: "family",
    empty_title: "No shared mailboxes yet",
    empty_desc:
      "Create an address like family@{{domain}} that everyone in your family can read and send from, with no extra password needed.",
    frozen: "Frozen",
    rotation_needed: "Update access",
    rotation_explainer:
      "Someone lost access to this mailbox. Renew its keys so removed members can no longer open new mail.",
    rotate: "Renew keys",
    rotated: "Mailbox keys renewed",
    rotate_conflict:
      "The member list changed while you were renewing keys. Aster refreshed the list. Try renewing keys again.",
    grant_revoked_open_mailbox:
      "Access removed. To finish renewing the mailbox keys, open the mailbox.",
    rotated_open_mailbox:
      "Mailbox password renewed. To finish renewing the keys, open the mailbox.",
    revoke_rotation_pending:
      "Access removed, but the keys couldn't be renewed. To finish, tap Renew keys. The member keeps access until you do.",
    created_grant_pending:
      "Mailbox created, but Aster couldn't set up your access. To use it, open the mailbox row and give yourself access.",
    load_failed_retry: "Couldn't load shared mailboxes. Tap to try again.",
    open: "Open",
    grant_added: "Access granted",
    grant_revoked: "Access removed",
    has_access: "Has access",
    give_access: "Give access",
    always_has_access: "Owner",
    members_heading: "Who can use this mailbox",
    storage_line: "{{used}} of {{total}} used",
    deleted: "Shared mailbox deleted",
    delete_confirm_button: "Delete mailbox",
    delete_confirm_message:
      "Delete {{address}}? The address stops receiving mail and cannot be registered again.",
    delete_confirm_title: "Delete shared mailbox",
    access_unavailable: "This shared mailbox is no longer available",
    member_key_untrusted:
      "A member's encryption key changed or couldn't be checked, so their access wasn't updated. To continue, confirm the new key with them another way, choose Trust new key in a conversation with them, and then try again.",
    member_key_unconfirmed:
      "This device hasn't confirmed a member's encryption key, so their access wasn't updated. To continue, try again, compare the fingerprint with them another way, and then choose Trust key.",
    granter_key_unconfirmed:
      "This shared mailbox didn't open because the encryption key of the member who shared it changed before it could be checked. Try again, and compare the new fingerprint with them another way before you accept.",
    granter_prompt_title: "Accept a shared mailbox?",
    granter_prompt_message:
      "{{granter}} shared {{mailbox}} with you. Accept only if you expect this mailbox from this person.",
    granter_prompt_fingerprint: "Encryption key fingerprint for {{granter}}",
    granter_prompt_scope:
      "Before you accept, compare this fingerprint with the person another way, such as in person or by phone. Accepting lets this key open mailboxes this person shares with you on this device. It doesn't change how your mail to them is encrypted.",
    granter_prompt_accept: "Accept",
    granter_prompt_decline: "Decline",
    granter_declined:
      "The shared mailbox stays closed. You can open it later from Settings.",
    shared_by: "Shared by {{email}}",
    awaiting_confirmation: "Needs review",
    granter_changed_title: "Encryption key changed",
    granter_changed_message:
      "The encryption key of {{granter}}, who shared {{mailbox}} with you, changed since you accepted it. This happens when they reset their account, but it can also mean that someone else is trying to open this mailbox. Accept the new key only after you confirm it with them another way.",
    granter_previous_fingerprint: "Previous fingerprint",
    granter_new_fingerprint: "New fingerprint",
    granter_changed_accept: "Accept new key",
    granter_address_warning:
      "This address contains hidden or unusual characters. They aren't shown here, so check the address carefully before you accept.",
    granter_access_unverified:
      "This shared mailbox couldn't be verified on this device, so it stays closed. Try again later, or ask the member who shared it to share it again.",
    access_unverified_tag: "Not verified",
    unknown_member_access:
      "Someone who isn't an active member of your family plan has access to this mailbox, so its keys weren't renewed. Contact Aster support.",
    renew_confirm_message:
      "You and the people listed here get the new keys for {{address}}. To leave someone out, cancel and remove their access first.",
  },
  found_us: {
    banner_message:
      "How did you first hear about Aster Mail? It's one optional question.",
    banner_answer: "Answer",
    banner_dismiss: "Dismiss",
    remind_later: "Remind me next week",
    dont_ask: "Don't ask again",
    modal_title: "How did you first hear about Aster Mail?",
    modal_subtitle:
      "Choose the one that fits best. Knowing what brought you here helps a small team reach more people who care about privacy.",
    source_reddit: "Reddit",
    source_youtube: "A YouTube video or creator",
    source_friend: "A friend, family member, or coworker",
    source_invite_link: "An invite link someone sent you",
    source_search_engine: "A web search",
    source_comparison_site: "A site that compares email services",
    source_privacy_directory: "A privacy guide or directory",
    source_article: "An article, blog, or newsletter",
    source_app_store: "Google Play, the App Store, or F-Droid",
    source_github: "GitHub",
    source_social_media: "Mastodon, Bluesky, X, or another social app",
    source_short_video: "A short video on TikTok or Instagram",
    source_forum: "A forum, Discord server, or group chat",
    source_ai_assistant: "An AI assistant or chatbot",
    source_other: "Somewhere else",
    other_label: "Where did you hear about Aster Mail?",
    other_placeholder: "For example, a podcast",
    char_count: "{{used}} of {{max}}",
    pick_one_error: "Choose an option to send your answer, or select Skip.",
    other_required_error:
      "Tell us where you heard about it, or choose another option.",
    privacy_note:
      "Your answer is saved on its own, with no link to your account or address, so it can't be traced back to you.",
    skip: "Skip",
    send: "Send",
    thanks: "Thanks for telling us.",
    send_failed: "Your answer didn't send. Try again in a moment.",
  },
  review_prompt: {
    banner_message:
      "You can review Aster Mail on Trustpilot. Reviews are public, and you only see this once.",
    banner_open: "Open Trustpilot",
    banner_dismiss: "No thanks",
    opens_in_new_tab: "Opens Trustpilot in a new tab",
  },
  survey: {
    banner_message:
      "Take a one-time survey to help improve Aster. It takes about a minute, and your answers stay private and are never shared.",
    banner_take: "Take survey",
    banner_dismiss: "Dismiss",
    remind_tomorrow: "Remind me tomorrow",
    dismiss_forever: "Don't ask again",
    modal_title: "Aster Mail survey",
    modal_subtitle:
      "One time only, about a minute. Open questions are optional.",
    q_source: "Where did you first hear about Aster Mail?",
    source_reddit: "Reddit",
    source_youtube: "YouTube or a content creator",
    source_tiktok_instagram: "TikTok or Instagram",
    source_friend: "Friend or word of mouth",
    source_twitter: "X / Twitter",
    source_privacy_directory:
      "A privacy directory (Privacy Guides, PRISM Break, awesome-privacy)",
    source_search_engine: "Search engine",
    q_signup_reason: "What were you mainly looking for when you signed up?",
    signup_e2ee: "End-to-end encryption",
    signup_leave_big_tech: "Getting off Big Tech",
    signup_open_source: "Open source",
    signup_specific_feature: "A specific feature",
    signup_price: "Price",
    signup_curiosity: "Curiosity",
    q_stood_out: "What stood out most about Aster vs. other options?",
    stood_openpgp: "Standard OpenPGP, keys work anywhere",
    stood_post_quantum: "Post-quantum encryption",
    stood_open_source: "Open source (AGPL)",
    stood_germany: "Hosted in Germany",
    stood_price: "Price",
    stood_ui: "The UI / customization",
    q_upgrade_blocker: "What's stopping you from upgrading to a paid plan?",
    q_upgrade_trigger: "What finally made you upgrade to a paid plan?",
    trigger_storage: "Ran out of storage",
    trigger_feature: "Wanted a specific feature",
    trigger_support_mission: "To support the mission / project",
    trigger_switched_fully: "Fully switched off another provider",
    q_plan_reason: "Why did you choose the {{plan}} plan?",
    q_cancel_reason: "What would make you cancel your plan?",
    q_hesitation: "What was the largest hesitation before purchasing a plan?",
    hesitation_price: "Price",
    hesitation_trust: "Wasn't sure I could trust it yet",
    hesitation_missing_feature: "A missing feature",
    hesitation_longevity: "Wondered if Aster would stick around",
    hesitation_none: "No real hesitation",
    option_other: "Other",
    other_placeholder: "Tell us more",
    open_placeholder: "Your answer",
    optional_label: "optional",
    required_error: "Answer this question.",
    submit: "Submit",
    submit_failed: "Couldn't submit the survey. Try again.",
    submitted_thanks:
      "Thank you. Your feedback helps improve Aster Mail, and we read every answer.",
  },
  calendar: {
    change_not_saved: "This change wasn't saved.",
    panel_open_calendar: "Open Calendar",
    panel_load_failed: "Couldn't load your calendar.",
    panel_try_again: "Try again",
    panel_signed_out: "To see your calendar, sign in.",
    panel_keys_loading:
      "Your calendar appears after your account finishes unlocking.",
    panel_locked: "To see your calendar, unlock Aster Mail.",
    panel_no_calendars:
      "You do not have any calendars yet. To create one, open Aster Calendar.",
    panel_no_calendars_title: "No calendars yet",
    panel_no_calendars_hint:
      "To see your schedule here, create a calendar in Aster Calendar.",
    panel_unavailable: "Aster Calendar is not available right now.",
    panel_refresh_failed:
      "Couldn't refresh your calendar. You're seeing saved events.",
    panel_up_next: "Up next",
    panel_up_next_now: "Now",
    panel_up_next_in_minutes: "In {count} min",
    panel_up_next_empty: "No events in the next 7 days",
    panel_no_events: "No events",
    panel_previous_month: "Previous month",
    panel_next_month: "Next month",
    panel_open_event: "Open in Calendar",
    panel_previous_day: "Previous day",
    panel_next_day: "Next day",
    panel_show_month: "Show month",
    panel_hide_month: "Hide month",
    panel_empty_day: "Nothing scheduled. To add an event, click a time.",
    panel_upcoming: "Upcoming",
    birthday_title: "{{name}}'s birthday",
    panel_save_failed: "Couldn't save the event. Try again.",
    panel_show_less: "Show less",
    panel_timeline_hint:
      "Day timeline. To add an event, click or drag across a time.",
    invite_yes: "Yes",
    invite_maybe: "Maybe",
    invite_no: "No",
    invite_status_going: "You're going",
    invite_status_maybe: "Maybe going",
    invite_status_declined: "Not going",
    invite_change_response: "Change",
    invite_added_toast: "Added to your calendar",
    invite_declined_toast: "You declined this invite",
    invite_save_failed: "Couldn't save to your calendar",
    invite_saved_locally: "Saved to your encrypted calendar",
    calendar: "Calendar",
    month: "Month",
    week: "Week",
    day: "Day",
    agenda: "Agenda",
    today: "Today",
    previous_period: "Previous",
    next_period: "Next",
    search_events: "Search events",
    only_you_can_read_calendar:
      "Only you can read your calendar. Events are encrypted on your device before they leave it.",
    all_day: "All day",
    more_events: "+{{count}} more",
    no_upcoming_events: "No events",
    no_upcoming_events_hint: "Events you create appear here.",
    new_event: "New event",
    edit_event: "Edit event",
    delete_event: "Delete event",
    delete_event_confirmation: 'Delete "{{title}}"? This cannot be undone.',
    event_title: "Title",
    event_title_placeholder: "Add a title",
    starts: "Starts",
    ends: "Ends",
    location: "Location",
    location_placeholder: "Add a location",
    description: "Description",
    description_placeholder: "Add notes",
    reminder: "Reminder",
    reminder_none: "No reminder",
    reminder_at_start: "At start time",
    reminder_minutes_before: "{{count}} minutes before",
    title_required: "Add a title for this event",
    invalid_dates: "Enter a valid start and end time",
    end_before_start: "The end time is before the start time",
    weekday_sun: "Sun",
    weekday_mon: "Mon",
    weekday_tue: "Tue",
    weekday_wed: "Wed",
    weekday_thu: "Thu",
    weekday_fri: "Fri",
    weekday_sat: "Sat",
    calendar_navigation: "Calendar navigation",
    aster_calendar: "Aster Calendar",
    back_to_mail: "Back to Mail",
    my_calendars: "My calendars",
    attendee_accepted: "Going",
    attendee_declined: "Declined",
    attendee_pending: "Awaiting reply",
    attendee_tentative: "Maybe",
    invite_body_canceled: "{{organizer}} canceled {{title}}.",
    invite_body_footer:
      "To respond from another calendar app, open the attached invite.ics file.",
    invite_body_intro: "{{organizer}} invites you to {{title}}.",
    invite_body_organizer: "Organizer: {{organizer}}",
    invite_body_reply: "{{name}} replied {{response}} to {{title}}.",
    invite_body_updated: "{{organizer}} updated {{title}}.",
    invite_body_when: "When: {{when}}",
    invite_body_where: "Where: {{where}}",
    invite_canceled_subject: "Canceled: {{title}} @ {{range}}",
    invite_card_add: "Add to calendar",
    invite_card_cancel: "Canceled event",
    invite_card_canceled_chip: "Canceled",
    invite_card_guests: "Guests",
    invite_card_in_calendar: "In your calendar",
    invite_card_loading: "Reading the invitation...",
    invite_card_organizer_label: "Organizer: {{name}}",
    invite_card_organizer_self: "You organize this event.",
    invite_card_remove_canceled: "Remove canceled event",
    invite_card_removed_toast: "Event removed from your calendar.",
    invite_card_reply: "Reply to your invitation",
    invite_card_reply_no_event: "This event is not in your calendar.",
    invite_card_reply_recorded: "This reply is now on your event.",
    invite_card_reply_unchanged: "This reply did not change your event.",
    invite_card_reply_unmatched:
      "This reply is not from a guest on this event, so your event did not change.",
    invite_card_request: "Invitation",
    invite_card_unverified_sender:
      "Aster can't confirm that this invitation came from {{email}}. Before you add it to your calendar or open its links, make sure you trust the sender.",
    invite_card_update: "Updated invitation",
    invite_card_update_unmatched:
      "This message is not from the organizer of this event, so your event did not change.",
    invite_card_you: "You",
    invite_card_reply_sent: "Your reply went to the organizer.",
    invite_reply_subject: "{{response}}: {{title}} @ {{range}}",
    invite_subject: "Invitation: {{title}} @ {{range}}",
    invite_updated_subject: "Updated invitation: {{title}} @ {{range}}",
    invite_your_response: "Your response",
    untitled_event: "(No title)",
    invite_card_join: "Join meeting",
    invite_card_calendar_failed:
      "Your reply was sent, but Aster couldn't add this event to your calendar.",
    invite_card_reply_send_failed: "Your reply didn't send. Try again.",
    invite_card_reply_address_unavailable:
      "Aster didn't send your reply because the address that received this invitation can't send mail. To reply, turn that address back on.",
    invite_card_organizer_mismatch:
      "{{sender}} sent this invitation, but it lists {{organizer}} as the organizer. If you don't expect that, check with the organizer before you respond.",
    invite_card_reply_confirm:
      "Your response goes to {{organizer}}, not to the sender, {{sender}}. Send it only if you trust this organizer.",
    invite_card_reply_from: "You reply from {{address}}.",
    invite_card_reply_from_confirm:
      "Aster can't tell which of your addresses received this invitation. {{organizer}} will see that your response comes from {{address}}.",
    invite_card_reply_confirm_send: "Send response",
  },
  settings_search: {
    two_factor: "2FA",
    account_recovery: "Account recovery",
    actions: "Actions",
    active_sessions: "Active sessions",
    add_ons: "Add-ons",
    advanced: "Advanced",
    allowlist: "Allowlist",
    animations: "Animations",
    app_lock: "App lock",
    auto_archive: "Auto archive",
    auto_forward: "Auto-forward",
    auto_label: "Auto label",
    auto_clean: "Auto-clean",
    auto_logout: "Auto sign-out",
    auto_update: "Auto-update",
    badge: "Badge",
    badge_count: "Badge count",
    block: "Block",
    bug_report: "Bug report",
    build_info: "Build info",
    changelog: "Changelog",
    checkup: "Checkup",
    children: "Children",
    code: "Code",
    composing_and_replies: "Composing and replies",
    configuration: "Configuration",
    confirmations: "Confirmations",
    connect_apple_mail: "Connect Apple Mail",
    contact_support: "Contact support",
    content_protection: "Content protection",
    control: "Control",
    create: "Create",
    create_ghost_alias: "Create ghost alias",
    credits: "Credits",
    crypto: "Crypto",
    custom: "Custom",
    custom_domain: "Custom domain",
    dns_records: "DNS records",
    danger_zone: "Danger zone",
    dark_mode: "Dark mode",
    desktop: "Desktop",
    device: "Device",
    directories: "Directories",
    display: "Display",
    domains: "Domains",
    download: "Download",
    duration: "Duration",
    duress_pin: "Duress PIN",
    edit: "Edit",
    email: "Email",
    email_forwarding: "Email forwarding",
    email_summary: "Email summary",
    events: "Events",
    export: "Export",
    external_accounts: "External accounts",
    features: "Features",
    format: "Format",
    forward: "Forward",
    generate: "Generate",
    ghost_aliases: "Ghost aliases",
    gmail: "Gmail",
    hardware_keys: "Hardware keys",
    imap: "IMAP",
    invite: "Invite",
    invoices: "Invoices",
    key_rotation: "Key rotation",
    keyboard: "Keyboard",
    keyboard_shortcuts: "Keyboard shortcuts",
    keys: "Keys",
    language: "Language",
    language_and_format: "Language & format",
    layout: "Layout",
    links: "Links",
    logs: "Logs",
    manage: "Manage",
    members: "Members",
    motion_and_layout: "Motion and layout",
    navigation_panel: "Navigation panel",
    notification_sound: "Notification sound",
    outlook: "Outlook",
    passkeys: "Passkeys",
    password: "Password",
    password_protected_folders: "Password-protected folders",
    payment: "Payment",
    payment_method: "Payment method",
    performance: "Performance",
    plan: "Plan",
    position: "Position",
    profile: "Profile",
    proton: "Proton",
    push: "Push",
    quiet_hours: "Quiet hours",
    reading: "Reading",
    reading_and_conversations: "Reading and conversations",
    reading_pane: "Reading pane",
    recovery: "Recovery",
    referral_code: "Referral code",
    rename_hardware_key: "Rename hardware key",
    revoke_smtp_token: "Revoke SMTP token",
    revoke_device: "Revoke device",
    smtp_settings: "SMTP settings",
    security: "Security",
    sending: "Sending",
    session: "Session",
    sessions: "Sessions",
    settings: "Settings",
    setup: "Setup",
    sound: "Sound",
    spam: "Spam",
    stats: "Stats",
    storage: "Storage",
    storage_add_on: "Storage add-on",
    subscriptions: "Subscriptions",
    support: "Support",
    swipe: "Swipe",
    test: "Test",
    text: "Text",
    theme: "Theme",
    threading: "Threading",
    tokens: "Tokens",
    tracking_protection: "Tracking protection",
    translation: "Translation",
    undo_send: "Undo send",
    vacation_reply: "Vacation reply",
    vanguard: "Vanguard",
    vision: "Vision",
  },
  guard: {
    step_up_title: "Confirm it's you",
    step_up_description: "To change Guard settings, enter your password.",
    step_up_confirm: "Continue",
    step_up_use_passkey: "Use a passkey instead",
    sign_in_waiting_title: "Approve this sign-in",
    sign_in_waiting_description:
      "Open Aster Mail on a device that's already signed in and approve this request.",
    sign_in_number_label: "Your number",
    sign_in_match_number:
      "Open Aster Mail on your phone or another approved device, then enter this number.",
    sign_in_starting: "Starting the request…",
    sign_in_completing:
      "Your sign-in is approved, and Aster is signing you in…",
    sign_in_paused:
      "There were too many attempts, so this request is paused. It continues in a moment.",
    sign_in_denied: "This sign-in was denied on your other device.",
    sign_in_expired: "Sign in again to send a new request to your devices.",
    sign_in_error:
      "Aster couldn't finish this request. To try again, sign in again.",
    sign_in_denied_title: "Sign-in denied",
    sign_in_expired_title: "Request expired",
    sign_in_error_title: "Sign-in didn't finish",
    sign_in_use_code: "Use a Guard code instead",
    sign_in_code_label: "Guard code",
    sign_in_code_hint:
      "On your other device, open Settings > Guard to see a 5-character code.",
    sign_in_code_submit: "Continue",
    sign_in_code_wrong:
      "That code didn't work. Check your other device and try again.",
    sign_in_use_rescue: "Use your rescue code",
    sign_in_rescue_label: "Rescue code",
    sign_in_rescue_hint:
      "Enter your whole rescue code, with all five groups together. Your account opens after a 72-hour wait, and your devices can stop it.",
    sign_in_rescue_submit: "Start rescue",
    sign_in_rescue_invalid:
      "That rescue code didn't work. Check it and try again.",
    sign_in_rescue_incomplete:
      "That's only part of your rescue code. It's one code of 25 characters, so enter all five groups together.",
    sign_in_rescue_not_allowed:
      "A rescue can't start from this sign-in. Go back, sign in with your password, and try again.",
    sign_in_rescue_paused:
      "Too many tries. Wait 15 minutes, then enter your rescue code again.",
    sign_in_rescue_in_progress:
      "A rescue is already in progress for this account. Check your email to see when it finishes.",
    sign_in_rescue_failed:
      "The rescue couldn't start. Check your connection and try again.",
    sign_in_rescue_only:
      "None of your devices can approve this sign-in, so enter your rescue code to get back in.",
    sign_in_code_or_rescue:
      "None of your devices can approve this sign-in. Enter a code from Aster Guard on one of your devices, or use your rescue code.",
    sign_in_no_approver_title: "Confirm it's you",
    setup_on_phone:
      "To turn on Aster Guard, open the Aster Mail app on your phone and go to Settings > Aster Guard. Your phone then approves new sign-ins.",
    setup_on_phone_done: "OK",
    error_setup_on_phone:
      "To turn on Aster Guard, open the Aster Mail app on your phone and go to Settings > Aster Guard. You can't turn it on here.",
    error_phone_device_required:
      "To turn on this setting, first add your phone to Aster Guard in the Aster Mail app.",
    error_no_approver:
      "None of your Aster Guard devices can approve this. Sign out, sign in again, and use your rescue code.",
    sign_in_no_method:
      "No device can approve this sign-in, and your account has no rescue code. To get back in, reset your password with your recovery key.",
    sign_in_on_hold:
      "Sign-in is paused on this account because several requests went unanswered. Try again in about an hour.",
    sign_in_rescue_started:
      "Rescue started. You can sign in after {{date}}. Until then, any of your signed-in devices can stop it.",
    sign_in_back: "Back to sign-in",
    link_device_needs_approver:
      "Guard is on for this account, so a device with Guard must approve new devices. Open Aster on a device you set up with Guard and try again.",
    link_device_keys_changed:
      "The device keys changed while you were linking. Start again with a new code.",
    link_device_replace_old:
      "This device is already linked to your account with older keys. To link it again, revoke the old link first.",
    link_device_replace_button: "Revoke old link and continue",
    link_device_replace_failed:
      "Couldn't revoke the old link. Revoke it in Settings > Security > Trusted devices, then try again.",
    link_device_replace_held:
      "Aster Guard holds the removal of the old link to protect your account. After the hold ends, link this device again.",
    link_device_not_allowed:
      "This device is already linked to your account with older keys. Revoke it in Settings > Security > Trusted devices, then link it again.",
    mail_app_activates_at:
      "Your account approved this device. It turns on at {{date}} and signs in when it does. Keep Aster open.",
    mail_app_activation_title: "Waiting for this device to turn on",
    approve_title: "Is this you signing in?",
    approve_description:
      "A new device is trying to sign in to your account. Approve it only if you started this sign-in.",
    approve_device_label: "Device",
    approve_location_label: "Location",
    approve_time_label: "Time",
    approve_device: "{{browser}} on {{os}}",
    approve_unknown_device: "Unknown device",
    approve_device_named: "Named “{{name}}”",
    approve_number_label: "Enter the number shown on the new device",
    approve_confirm: "Approve",
    approve_deny: "Deny",
    approve_wrong_number:
      "That number doesn't match. Check the new device and try again.",
    approve_request_ended:
      "This sign-in request ended. To sign in, start again on the new device.",
    approve_number_rejected:
      "That number doesn't match, so Guard denied this sign-in. To sign in, start again on the new device.",
    approve_unlock_first: "To approve, unlock Aster on this device first.",
    approve_keys_changed:
      "The new device's keys changed, so Aster can't approve it. Start a new sign-in on that device.",
    approve_error: "Aster couldn't send your answer. Try again.",
    approve_approved: "New device approved",
    approve_denied: "Sign-in denied",
    push_sign_in:
      "A new device wants to sign in to your account. Open Aster Mail to review it.",
    push_activity:
      "Your account has new Aster Guard activity. Open Aster Mail to review it.",
    push_ended: "A sign-in request on your account ended.",
    switch_account_title: "Sign-in request for another account",
    switch_account_message:
      "A sign-in request is waiting for {{email}}. Switch to that account to review it.",
    switch_account_confirm: "Switch account",
    link_device_step_up_failed:
      "Aster Guard couldn't confirm your identity for this approval. Try again.",
    code_title: "Guard code",
    code_description:
      "If a new device asks for a Guard code, type this code on that device. It changes every 30 seconds.",
    code_copy: "Copy",
    code_copied: "Guard code copied",
    code_unavailable:
      "This device doesn't have a Guard code. To show one here, approve this device from a device that already has Aster Guard.",
    code_seconds_left: "Changes in {{seconds}} s",
    setup_step_counter: "Step {{step}} of 3",
    setup_choose_title: "Choose your protections",
    setup_choose_description:
      "Aster Guard checks with a device you trust before important account changes take effect. You can change these settings later.",
    setup_new_device_approval: "Approve new devices",
    setup_new_device_approval_description:
      "A new device can sign in only after you approve it from a device you already use.",
    setup_approve_mail_apps: "Approve mail apps",
    setup_approve_mail_apps_description:
      "New Bridge connections and SMTP tokens work only after you approve them.",
    setup_hold_changes: "Hold sensitive changes",
    setup_hold_changes_description:
      "Sensitive changes wait before they apply, so you have time to cancel any change you didn't make.",
    setup_scope_forwarding: "Forwarding and mail rules",
    setup_scope_recovery_password: "Recovery options and password",
    setup_scope_security_export: "Security settings and data exports",
    setup_recovery_wait: "Add a wait to account recovery",
    setup_recovery_wait_description:
      "Account recovery waits 72 hours, and your approved devices can stop it.",
    setup_rescue_title: "Save your rescue code",
    setup_rescue_description:
      "If you lose every approved device, you can use this code to turn off Aster Guard after a 72-hour wait. Store it somewhere safe, because Aster can't show it again.",
    setup_rescue_copied: "Rescue code copied",
    setup_rescue_file_heading: "Aster Guard rescue code",
    setup_rescue_one_code:
      "This is one code, not five separate codes. When you use it, enter all 25 characters.",
    setup_rescue_saved: "I saved my rescue code in a safe place",
    setup_rescue_confirm_label:
      "To confirm that you saved it, enter the last 5 characters of your rescue code",
    setup_confirm_title: "Turn on Aster Guard",
    setup_confirm_description:
      "To finish, confirm your identity. This device becomes your first approved device.",
    setup_confirm_button: "Turn on",
    setup_already_on: "Aster Guard is already on for this account.",
    setup_error: "Aster Guard couldn't be turned on. Try again.",
    setup_wrong_credentials: "The password or code is incorrect. Try again.",
    setup_code_used:
      "That code was already used. Wait for a new code, then try again.",
    setup_locked: "Too many attempts. Wait a few minutes, then try again.",
    setup_done_title: "Aster Guard is on",
    setup_done_description:
      "When you sign in on a new device, approve it here or enter the Guard code below.",
    section_title: "Aster Guard",
    section_description:
      "Approve new devices and hold sensitive changes from a device you trust.",
    section_set_up: "Set up",
    section_off: "Off",
    section_on: "On",
    switches_error: "Aster couldn't change Guard settings. Try again.",
    switches_joined: "This browser can now approve sign-ins.",
    switches_paused_until:
      "Approval prompts are paused until {{time}} because of repeated denied requests.",
    switches_recovery_wait_pending:
      "The recovery wait starts protecting account recovery after the waiting period ends.",
    switches_no_rescue_code:
      "Your account has no rescue code. Without one, you can't get back in if you lose every approving device.",
    switches_single_approver:
      "Only one device can approve sign-ins. If you lose it, you need your rescue code to get back in. To keep access to your account, add a second approving device and store your rescue code somewhere safe.",
    rescue_row_title: "Rescue code",
    rescue_row_body:
      "Create a new code if you lost yours or think someone else has seen it.",
    rescue_rotate_button: "Create new code",
    rescue_rotate_title: "Create a new rescue code",
    rescue_rotate_description:
      "When your new code takes effect, your old code stops working. Store the new code somewhere safe, because Aster can't show it again.",
    rescue_rotate_confirm: "Use this code",
    rescue_rotate_applied: "Your new rescue code is active.",
    rescue_rotate_held: "Your new rescue code takes effect at {{time}}.",
    rescue_rotate_error: "Couldn't create a new rescue code. Try again.",
    switches_not_an_approver:
      "This browser can't approve sign-ins or change Guard. Add it as an approving device to make changes here.",
    switches_locked_reason: "Only an approving device can change this.",
    section_info_title: "About Aster Guard",
    section_info_description:
      "Aster Guard asks a device you already trust to approve every new sign-in, and it holds risky changes so you can stop them. Only a device that approves sign-ins can change these settings. If the switches are dimmed, this browser isn't an approving device yet, so add it from a device you trust.",
    switches_add_this_browser: "Add this browser",
    switches_join_waiting:
      "On a device that already approves sign-ins, enter this number:",
    switches_join_failed: "This browser wasn't added. Try again.",
    switches_turning_off_at: "Turning off at {{time}}",
    devices_title: "Approving devices",
    devices_this_device: "This device",
    devices_added_at: "Added {{time}}",
    devices_remove: "Remove",
    devices_remove_title: "Remove this device?",
    devices_remove_this_device:
      "This device will stop approving sign-ins and can no longer change Guard settings.",
    devices_remove_held: "This device will be removed at {{time}}.",
    devices_remove_error: "Aster couldn't remove the device. Try again.",
    devices_removed: "Device removed",
    held_title: "Waiting for confirmation",
    held_applies_at: "Takes effect {{time}} ({{left}})",
    held_skip: "Confirm now",
    held_cancelled: "The change was canceled.",
    held_skipped: "The change was applied.",
    held_error: "Aster couldn't update this change. Try again.",
    held_already_ended:
      "This change already ended, so there was nothing to cancel.",
    held_stale:
      "Aster couldn't apply this change because your account changed after it was requested.",
    held_toast: "On hold until {{time}}",
    held_toast_confirm:
      "Confirm this change from this device to apply it now. Otherwise, it applies at {{time}}.",
    held_view: "View",
    held_kind_forwarding_change: "Forwarding change",
    held_kind_mail_rule_change: "Mail rule change",
    held_kind_mail_app_activation: "New mail app",
    held_kind_guard_device_remove: "Approver device removal",
    held_kind_recovery_email_change: "Recovery email change",
    held_kind_recovery_phone_change: "Recovery phone change",
    held_kind_password_change: "Password change",
    held_kind_second_factor_off: "Two-factor authentication turned off",
    held_kind_data_export: "Data export",
    held_kind_pgp_export: "PGP key export",
    held_kind_guard_switches_off: "Guard protection turned off",
    held_kind_account_recovery: "Account recovery",
    held_kind_rescue: "Guard rescue",
    held_kind_rescue_code_rotation: "New rescue code",
    held_kind_unknown: "Account change",
    not_me: "This wasn't me",
    panic_title: "Secure your account",
    panic_description:
      "Guard signs out every session and device that wasn't approved before this one, removes newer approver devices, cancels changes on hold, and pauses sign-in prompts for an hour.",
    panic_confirm: "Secure account",
    panic_done_title: "Your account is secured",
    panic_done_info_title: "What happened",
    panic_done_info_description:
      "You told Aster Guard that someone else might be using your account. To lock them out, Guard signed out every session that wasn't approved before this device, removed approver devices added after it, and canceled every change on hold. Your mail, contacts, and settings stay as they were. Change your password next, because whoever got in may know it.",
    panic_done_description:
      "Guard secured your account, and here is what it changed.",
    panic_signed_out_sessions: "Sessions signed out: {{count}}",
    panic_removed_devices: "Devices removed: {{count}}",
    panic_cancelled_changes: "Changes canceled: {{count}}",
    panic_change_password: "Change password",
    panic_password_later:
      "To change your password, use a device that has been an approver for at least 7 days.",
    panic_error: "Aster couldn't secure your account. Try again.",
    panic_needs_approver:
      "To use this, open Aster Mail on one of your approver devices.",
    recovery_held_title: "Recovery is on hold",
    recovery_held_body:
      "Guard holds account recovery for 72 hours. Your new password takes effect {{time}} unless an approver device stops it.",
    rescue_waiting_title: "Rescue in progress",
    rescue_applied_title: "Rescue complete",
    rescue_applied_body:
      "Aster Guard is off. Sign in with your password, and then set up Guard again to protect your account.",
    rescue_sign_in: "Sign in",
    rescue_stopped_title: "Rescue stopped",
    rescue_stopped_body:
      "A device that's signed in to your account stopped this rescue, so Aster Guard stays on.",
    veto_title: "Stop a rescue",
    veto_working: "Stopping the rescue…",
    veto_done_title: "Rescue stopped",
    veto_done_body:
      "The rescue is stopped and Aster Guard stays on. To keep your account safe, change your password.",
    veto_invalid: "This link has expired or was already used.",
    veto_error:
      "The rescue couldn't be stopped. Try again, or sign in on an approved device to stop it.",
    veto_sign_in: "Go to sign-in",
    veto_prompt:
      "If you didn't ask to turn off Aster Guard or recover your account, stop the request now. Aster Guard stays on.",
    veto_confirm: "Stop the request",
    rescue_banner: "Someone started a rescue that turns off Aster Guard.",
    rescue_banner_stop: "Stop rescue",
    rescue_banner_stopped:
      "You stopped the rescue, and Aster Guard stays on. If you didn't start it, change your password immediately.",
    rescue_banner_error: "The rescue couldn't be stopped. Try again.",
    criterion_guard: "New device approval with Aster Guard",
    criterion_guard_turning_off: "Turning off",
    approve_request_label: "Sign-in request details",
    approve_expires_in: "Expires in {{time}}",
    approve_expired_chip: "Expired",
    approve_approved_body: "The new device can now finish signing in.",
    approve_denied_body:
      "The new device can't sign in. If you didn't try to sign in, change your password to keep your account safe.",
    approve_unknown_location: "Unknown location",
    held_empty_title: "Nothing is on hold",
    held_empty_body:
      "When Guard holds a sensitive change, it appears here so you can cancel it.",
    held_count: "On hold: {{count}}",
    held_status_chip: "On hold",
    held_urgent_chip: "Needs attention",
    held_urgent_body:
      "If you didn't start this, cancel it now and secure your account.",
    held_progress_label: "Waiting period",
    setup_hold_scopes_title: "Changes to hold",
    panic_will_sign_out: "Signs out every newer or unapproved session",
    panic_will_remove_devices: "Removes approvers added after this device",
    panic_will_cancel_changes: "Cancels every change on hold",
    section_protections_count: "{{on}} of {{total}} protections on",
    section_on_description:
      "Your approved devices protect sign-ins and sensitive changes.",
    intro_title: "Aster Guard",
    intro_lead:
      "With Aster Guard, your own devices approve every new sign-in, and risky changes wait so you can stop them.",
    intro_approve_title: "Approve new sign-ins",
    intro_approve_body:
      "Type the number from the new device on a phone you trust.",
    intro_hold_title: "Hold risky changes",
    intro_hold_body:
      "Password, recovery, and forwarding changes wait until you confirm them from a device you trust, so you can stop them.",
    intro_rescue_title: "Keep a rescue code",
    intro_rescue_body:
      "If you lose every device, your rescue code gets you back in, and nobody at Aster can turn Guard off for you.",
    intro_note:
      "Aster Guard is free on every plan, and setup takes about a minute.",
    intro_start: "Set up Aster Guard",
    intro_not_now: "Not now",
    section_header_on: "Aster Guard is on",
    section_header_off: "Aster Guard is off",
    section_header_on_description:
      "New sign-ins need approval from one of your devices.",
    section_more_devices: "+{{count}}",
    section_protections_title: "Protections",
    section_off_description:
      "Aster Guard is off. Set it up to approve new devices from a device you trust.",
    setup_scope_forwarding_description:
      "New forwarding addresses and mail rule changes wait before they apply.",
    setup_scope_recovery_password_description:
      "Password changes and new recovery emails or phone numbers wait before they apply.",
    setup_scope_security_export_description:
      "Turning off two-factor authentication and exporting your data or keys wait before they apply.",
    panic_sessions_label: "sessions signed out",
    panic_sessions_label_one: "session signed out",
    panic_sessions_label_other: "sessions signed out",
    panic_devices_label: "devices removed",
    panic_devices_label_one: "device removed",
    panic_devices_label_other: "devices removed",
    panic_changes_label: "changes canceled",
    panic_changes_label_one: "change canceled",
    panic_changes_label_other: "changes canceled",
    error_paused:
      "Aster Guard paused this request after too many attempts. You can try again at {{time}}.",
    error_paused_soon:
      "Aster Guard paused this request after too many attempts. Try again in a moment.",
    error_too_many:
      "This account has too many sign-in requests right now. You can try again at {{time}}.",
    error_too_many_soon:
      "This account has too many requests right now. Wait a moment, then try again.",
    error_request_gone:
      "This request expired or was already answered on another device.",
    error_device_required:
      "Only an approved device can do this. Use a device you approved for Aster Guard.",
    error_not_allowed:
      "This device can't do that. Use another approved device.",
    error_disabled:
      "Aster Guard is off for this account, so there's nothing to approve.",
    error_request_conflict:
      "Another device changed this request at the same time. Refresh the page and try again.",
    error_last_device:
      "This is the only device approved for Aster Guard, so you can't remove it or sign it out. Approve another device first, or turn off Aster Guard.",
    error_backup_device_required:
      "To turn on Aster Guard, first sign in to Aster on a second device, such as your phone or another computer.",
    step_phone_title: "Turn it on from your phone",
    step_phone_body: "Open Aster Mail and go to Settings > Aster Guard.",
    step_device_title: "Add a second device",
    step_device_body: "Sign in on another phone or computer so you have a backup.",
    error_device_pending:
      "This device can approve requests starting at {{time}}.",
    error_device_pending_soon:
      "This device isn't approved yet. It can approve requests in a few minutes.",
    error_held:
      "Aster Guard holds this change to protect your account. It takes effect at {{time}} unless you cancel it.",
    error_held_soon:
      "Aster Guard holds this change to protect your account. It takes effect soon unless you cancel it.",
    error_upgrade: "Please update.",
    error_action_invalid:
      "Aster Guard couldn't verify this device's signature. Reload the page and try again.",
    error_step_up: "To continue, confirm your identity again.",
    step_up_password_wrong: "The password is incorrect.",
    step_up_password_wrong_held:
      "The password is incorrect. While a password change is on hold, enter your current password, not the new one.",
    step_up_code_wrong:
      "The authenticator code is incorrect. Enter the current code from your authenticator app.",
    step_up_code_required:
      "Enter the 6-digit code from your authenticator app.",
    step_up_key_failed: "Your security key couldn't be verified. Try again.",
    step_up_attempts_left:
      "You have {{count}} attempts left before your account is locked for 15 minutes.",
    step_up_attempts_left_one:
      "You have 1 attempt left before your account is locked for 15 minutes.",
    step_up_attempts_left_other:
      "You have {{count}} attempts left before your account is locked for 15 minutes.",
    step_up_locked:
      "Too many incorrect attempts, so your account is locked. You can try again at {{time}}.",
    step_up_locked_soon:
      "Too many incorrect attempts. Wait a moment, then try again.",
    step_up_description_password_held:
      "A password change is on hold. To confirm it's you, enter your current password, not the new one. If you use an authenticator app, also enter its code.",
    error_device_keys:
      "This device's Aster Guard keys aren't valid. Remove this device from Aster Guard, then add it again.",
    error_device_unknown:
      "Aster Guard doesn't recognize this device. Add it again in Aster Guard settings.",
    error_veto_invalid:
      "You can't stop this rescue anymore because it already finished or was stopped.",
    error_offline: "You're offline. Check your connection and try again.",
    sign_in_paused_until:
      "There were too many attempts, so this request is paused until {{time}}.",
    sign_in_again: "Sign in again",
    sign_in_on_hold_title: "Sign-in paused",
    sign_in_on_hold_until:
      "Sign-in is paused on this account because several requests went unanswered. You can try again at {{time}}.",
    switches_join_denied:
      "Your other device denied the request to add this browser.",
    switches_join_expired:
      "The request to add this browser expired. Try again, and approve it on your other device.",
    setup_who_for:
      "Aster Guard is for high-risk accounts. After you set it up, every new sign-in needs approval from a device you approved, and turning Aster Guard off takes 24 hours.",
    setup_only_device_warning:
      "This browser becomes your only approved device. If you lose access to it, you need your rescue code to sign in.",
    setup_carry_device_tip:
      "After setup, approve a device you always carry, such as your phone.",
    intro_hold_timing_body:
      "Password and security changes wait 24 hours, forwarding and mail rules wait 1 hour, and recovery changes wait 72 hours, so you can stop them.",
    setup_progress_keys: "Step 1 of 3: Creating keys for this device",
    setup_progress_server:
      "Step 2 of 3: Turning on Aster Guard for your account",
    setup_progress_device: "Step 3 of 3: Saving this device as approved",
    setup_retry: "Try again",
  },
  settings_keywords: {
    date_headers:
      "date, headers, group, sections, today, yesterday, week, month, older, collapse, sender, from",
    theme_dark: "dark mode, night mode, theme",
    theme_light: "light mode, theme",
    theme_system: "system theme, auto theme, match device",
    theme_sync_across_devices:
      "theme sync, per device theme, device theme, separate theme",
    hide_scrollbars:
      "scroll bars, scrollbars, hide scroll bars, scrolling, scroll indicator",
    custom_theme_colors_title:
      "color theme, purple, green, rose, orange, teal, indigo, amber, cyan, slate, aster blue, blue, lime, fuchsia, magenta, emerald, pink, black, dark, oled, accent color",
    custom_theme_title:
      "custom color, palette, seed color, custom palette, starplan, premium theme",
    font_choice_title: "font switcher, typeface, font family, starplan",
    writing_font_title: "compose font, typing font, editor font",
    email_font_choice_title:
      "monospace, mono, message font, reading font, email typeface, courier",
    density: "layout density, compact, comfortable, cozy",
    settings_search_language: "locale, region",
    date_format: "date format, dd/mm/yyyy, mm/dd/yyyy, date style",
    time_format: "12 hour, 24 hour, clock",
    time_zone: "timezone, utc, region, local time",
    alias_display_name_label:
      "change name, username, handle, profile photo, avatar, picture, change photo",
    common_recovery_email_label:
      "recovery email, backup email, reset email, forgot password",
    session_timeout:
      "auto-logout, auto logout, inactivity timeout, sign out automatically",
    timeout_duration:
      "session length, sign out after, idle time, inactivity duration",
    key_rotation_interval:
      "rotate keys automatically, rotation schedule, key age, how often to rotate",
    key_history_limit:
      "old keys, keep previous keys, key archive, number of keys",
    common_delete_account: "close account, remove account",
    font_size: "font size, larger text, zoom",
    reduce_motion: "animations, transitions",
    high_contrast: "contrast, high contrast, visibility, accessibility",
    common_change_password_label: "reset password, update password",
    criterion_two_factor:
      "2fa, totp, authenticator app, otp, google authenticator, two factor",
    settings_search_passkeys:
      "fido, webauthn, biometric, face id, touch id, fingerprint, hardware security keys, yubikey, fido2, security key, usb key, rename passkey, rename hardware key",
    backup_codes: "recovery codes, one-time codes",
    settings_search_account_recovery:
      "restore account, forgot password, recovery methods",
    feature_recovery_codes:
      "regenerate codes, backup codes, recovery phrase, one-time codes",
    settings_search_active_sessions:
      "sign out all devices, logout everywhere, login history",
    link_device:
      "add device, pair device, sign in on another device, device code",
    account_security_review_cta:
      "security checkup, protection score, account protection",
    export_public_key_label:
      "download public key, share public key, key algorithm, ecc, curve25519, rsa, algorithm",
    export_private_key_label:
      "download private key, backup private key, import key, upload key, restore key",
    rotate_keys_now:
      "rotate encryption key, key rotation, new key, regenerate key",
    feature_recovery_codes_encryption: "regenerate codes, backup codes",
    storage_format_title: "ipfs, decentralized",
    attach_public_key_title: "attach public key, share my key, pgp key file, asc",
    obscure_subject_title:
      "obscure subject, protected headers, encrypted subject, hide subject",
    trusted_devices: "trusted devices, remembered devices, device list",
    trusted_devices_revoke: "revoke device, remove device, untrust",
    sign_out_all_other:
      "sign out device, log out other devices, sign out everywhere",
    create_alias: "new alias, add alias, create alias, masked email",
    settings_search_custom_domain: "add domain, domain setup",
    domain_purchase_banner_cta:
      "purchase domain, register domain, domain search, new domain",
    verify_all_records: "domain verification, verify domain, dns setup",
    settings_search_dns_records: "mx record, dkim, spf, dmarc",
    common_delete_alias: "remove alias, deactivate alias",
    current_plan: "plan, subscription, tier, current plan",
    manage_plan: "upgrade plan, upgrade, change plan, pro, star, supernova",
    cancel_subscription: "cancel, downgrade",
    settings_search_payment_method: "credit card, add card, update card",
    billing_history: "invoices, receipts, past payments",
    settings_search_storage_add_on: "buy storage, extra storage, more space",
    your_referral_link: "referral code, invite code, share code",
    copy_link: "invite a friend, refer, share",
    gmail_import: "import from gmail, google import, migrate gmail",
    outlook_import: "import from outlook, microsoft import, migrate outlook",
    manual_import:
      "import from imap, imap import, pop3 import, migrate imap, mbox, eml, proton, protonmail",
    bridge_app_name:
      "download bridge, installer, desktop bridge, thunderbird, apple mail, mac mail",
    bridge_cli_name:
      "cli, command line, terminal, headless, ssh, server, aster-bridge",
    smtp_tokens:
      "smtp settings, smtp server, smtp port, outgoing mail, imap settings, imap server, imap port, incoming mail, pop3, jmap",
    settings_search_connect_apple_mail: "apple mail setup, mac mail",
    common_push_notifications: "enable notifications, disable notifications",
    desktop_notifications:
      "desktop notifications, browser notifications, system alerts",
    ext_v2_notify_sources_title:
      "notification sources, external accounts, connected accounts, account notifications",
    notification_sound: "new mail sound, audio, chime, play sound, mute",
    iconic_sounds:
      "sound effects, audio, chime, send sound, undo send, aster sounds",
    badge_count_setting: "badge count, app icon badge, unread count",
    toast_position:
      "toast position, popup position, top right, bottom right, top left, bottom left",
    add_signature: "new signature, create signature, add signature",
    signature_mode:
      "edit signature, signature mode, html signature, rich text, plain text signature, automatic, manual",
    create_template: "new template, add template",
    email_templates_title: "manage templates, edit template, delete template",
    settings_search_reading_pane: "preview pane, split view",
    settings_view_mode:
      "settings popup, settings full screen, settings window, open settings",
    feature_undo_send: "unsend, recall email",
    family_filters_action_mark_read: "mark as read, read, unread",
    auto_advance: "auto advance, next email, open next, auto open",
    swipe_actions: "swipe gesture",
    alias_pref_unsubscribe_block_contact: "blocklist, ban sender",
    settings_search_allowlist: "whitelist, safe senders, trusted senders",
    mail_rules_create_rule:
      "add rule, new filter, create filter, filter, filters, email filter, organize mail",
    settings_search_auto_label: "automatic label, tag email",
    settings_search_auto_archive: "automatic archive",
    mail_move_to_folder: "move to folder, folder, organize",
    smtp_token_generate:
      "smtp token, smtp password, app password, create token, revoke smtp token, delete token, remove token",
    your_feedback:
      "your feedback, report a bug, bug report, submit bug, feature request, suggest feature, request feature",
    other_ways_to_reach: "get help, support ticket, reach us",
    developer_mode: "dev mode, debug mode",
    network: "request logs, api logs, connectivity",
    updates_check_now: "check for updates, update now, new version",
    settings_search_auto_update: "automatic updates, update automatically",
    updates_release_notes: "changelog, what's new",
    storage_member_allocation_title:
      "family storage, member storage, share storage, allocate storage",
    family_invite_member: "invite family member, add member",
    fam_org_tab_members: "manage family members, family members",
    fam_kids_tab: "children's accounts, kids account, child account",
    email_view_mode: "popup, split view, full page, open email, reading layout",
    close_popup_on_outside_click: "popup, click outside, close popup, dismiss",
    open_popup_maximized:
      "popup, full screen, maximize, open maximized, larger window",
    compose_window_mode:
      "floating popup, full screen compose, minimized compose, compose layout",
    reduce_transparency: "transparency, blur, opaque",
    underline_links: "links, underline",
    dyslexia_friendly_font: "dyslexia, opendyslexic, readable font",
    text_spacing: "letter spacing, line height, spacing",
    compact_mode: "density, spacing, more content",
    common_enable_shortcuts:
      "keyboard shortcuts, hotkeys, keybindings, keyboard navigation, screen reader, accessibility",
    common_keyboard_shortcuts: "shortcut list, hotkey list, view all shortcuts",
    low_network_mode_label:
      "network, performance, slow connection, metered, data saver, plain text, bandwidth, offline",
    primary_address_label: "email address, main address",
    change_address: "rename, new address, change email",
    common_inactivity_window: "auto logout, session timeout, inactivity",
    common_reset_all_settings: "defaults, restore defaults, factory reset",
    settings_search_quiet_hours:
      "do not disturb, dnd, silence, schedule, mute hours",
    toast_duration: "toast duration, popup duration, how long",
    notification_content:
      "privacy, hide sender, hide subject, notification preview, lock screen, content",
    new_emails: "notify new mail, incoming mail alert",
    replies: "reply notifications",
    send_test_notification: "test notification, try notification",
    muted_categories:
      "mute category, silence category, deals, newsletters, social, notifications tab, purchases, discussions, finance, travel, shopping, promotions, updates",
    translate_incoming: "translation, translate, language, bergamot",
    translate_my_languages: "known languages, no translate",
    translate_never_languages: "skip translation, exclude language",
    translation_packs:
      "language pack, download, storage, offline, remove models",
    conversation_grouping:
      "thread, thread view, group emails, group by thread, conversation view, threading",
    conversation_order: "oldest first, newest first, thread order",
    thread_count_position: "thread count, badge position",
    reading_pane_position: "preview pane, right side, bottom, hidden",
    force_dark_mode_emails: "dark emails, invert email, dark mode email",
    sidebar_width: "sidebar size, panel width",
    minimize_sidebar: "collapse sidebar, hide sidebar",
    show_reply_buttons:
      "reply button, forward button, hide reply, hide forward, less clutter",
    show_inbox_footer:
      "footer, storage bar, hide footer, bottom bar, less clutter",
    show_side_panel: "contacts rail, side panel, disable side panel",
    sidebar_layout:
      "reorder sidebar, hide folders, hide labels, hide aliases, hide sidebar items, sidebar order, left panel",
    default_reply: "reply all, reply to sender",
    auto_save_recipients_to_contacts:
      "auto save contacts, recent recipients, save contacts automatically, address book",
    reactions_enabled: "emoji reactions, thumbs up",
    emoji_skin_tone: "emoji, skin tone, reactions, hand, color",
    purge_locked_folder_on_delete:
      "purge folder, destroy mail, delete protected folder, permanent delete",
    protected_folders: "folder password, lock folder, folder lock mode, unlock",
    folder_lock_mode: "lock on leave, unlocked for session",
    cancellation_period:
      "undo send delay, undo window, seconds, send delay, delay send, scheduled send",
    confirm_delete: "delete confirmation, ask before delete",
    confirm_permanent_delete:
      "permanent delete confirmation, ask before deleting forever, delete permanently",
    confirm_archive: "archive confirmation, ask before archive",
    confirm_spam: "spam confirmation, ask before spam",
    spam_filter_enabled:
      "spam filter, junk filter, junk mail, spam settings, spam sensitivity, low medium high",
    tracking_protection_enabled: "tracker blocking, privacy protection",
    block_spy_pixels: "tracking pixel, spy pixel, 1x1 pixel, open tracking",
    block_tracking_links: "utm, link tracking, strip parameters",
    remote_image_loading:
      "block remote images, load images, external images, ask before loading",
    block_remote_fonts_label: "external fonts, web fonts",
    block_remote_css_label: "external stylesheets, remote styles",
    image_cache_label: "image cache, saved images, offline images, keep images",
    image_prefetch_label:
      "prefetch images, load images on arrival, read tracking, open tracking",
    image_cache_clear_label:
      "clear saved images, delete image cache, remove cached images",
    strip_exif_on_compose_label: "exif, metadata removal, image privacy",
    send_error_reports_label: "telemetry, diagnostics, crash reports",
    prefer_plain_text_label: "plain text version, text alternative, multipart",
    html_rendering_mode_label: "plain text only, disable html",
    settings_search_app_lock: "pin lock, lock app, pin code",
    settings_search_duress_pin: "panic pin, fake pin, coercion",
    plan_feat_vanguard:
      "vanguard, advanced protection, lockdown, lockdown mode",
    info_login_alerts_title: "new login notification, sign-in alerts",
    external_link_warnings: "link warning, suspicious links, confirm links",
    unsubscribe_confirm: "unsubscribe, confirm unsubscribe, mailing lists",
    settings_search_vacation_reply:
      "auto reply, out of office, ooo, away message, autoresponder",
    auto_forward_tab_label:
      "forwarding, automatic forward, email forwarding, forward email, forward all mail, redirect mail",
    settings_search_external_accounts:
      "connected accounts, gmail sync, fetch mail, other mailbox",
    export_title:
      "download mail, backup emails, mbox, eml, export contacts, takeout, subscription manager, unsubscribe, newsletters, mailing lists",
    folder_retention_add:
      "folder auto-clean, retention, auto delete, clean folder, delete old emails, expire emails, older than",
    inbox_categories:
      "tabs, category tabs, sort inbox, primary, deals, newsletters, social, notifications, purchases, discussions, finance, travel, shopping, promotions",
    learn_from_category_moves:
      "learn, learned senders, remember category, auto sort, sender category, move to category, forget, clear learned senders, reset learned categories",
    custom_categories_title: "add category, new category, custom tab",
    settings_search_ghost_aliases:
      "ghost mode, expiring alias, temporary email, burner, create ghost alias, burn address, anonymous address, masked email, hide email, anonymous email, disposable",
    ghost_aliases_compose_cta: "ghost compose, anonymous send",
    settings_search_directories:
      "directory key, auto-create aliases, wildcard alias, catch-all directory",
    catch_all_label:
      "catch-all email address, catch all, wildcard, any address",
    settings_search_credits:
      "credit balance, top up, referral credits, transactions, use credits for renewals",
    settings_search_build_info:
      "version, release, build number, environment, platform",
    crypto_status: "vault, fingerprint, key age, wkd, keyserver, kdf",
    email_statistics: "total emails, storage used, unread count",
    service_worker: "sw, cache, pwa, offline",
    vision: "visibility, contrast, eyesight, low vision",
    reading: "readability, text, reading comfort",
    motion_layout: "animation, motion, layout, density",
    low_network_mode_section_title: "speed, slow, fast, performance, data",
    display_name: "name, full name, your name, sender name, profile",
    badges_show_on_profile: "badge, profile, flair",
    badges_show_in_signature: "badge, signature, flair",
    badges_active_badge: "badge, flair, award, choose badge",
    common_recovery_email:
      "recovery email, backup email, reset email, forgot password",
    recovery_email_reminder:
      "recovery email reminder, recovery reminder, hide reminder, don't show again, stop reminding",
    auth_display_name_optional:
      "name, full name, your name, sender name, profile",
    auth_profile_color: "avatar color, profile colour, initials color",
    alias_delivery_folder: "deliver to, folder, destination, route alias mail",
    alias_delivery_label: "label, tag, alias label",
    alias_apply_existing: "existing mail, sort old mail, apply to old messages",
    alias_note_label: "note, memo, comment, description",
    alias_watch_label:
      "warning, alert, unexpected sender, leaked address, sold address, spam",
    common_websites: "websites, sites, signups, domains used",
    alias_sent_mail_label: "sent mail, sent from alias, outgoing",
    alias_rules_title: "alias rules, filters, alias filter",
    alias_sender_pin_mode_label:
      "pin sender, sender pinning, allowed senders, lock sender",
    alias_pref_section: "alias preferences, alias defaults, alias options",
    alias_pref_default_domain: "alias domain, default domain, new alias domain",
    alias_pref_sender_format:
      "sender format, from name, forwarded sender, display format",
    alias_pref_readable_reverse: "reverse alias, reply alias, sender address",
    alias_pref_unsubscribe_action:
      "unsubscribe, unsubscribe button, newsletter",
    alias_pref_disabled_response:
      "bounce, reject, blocked mail, disabled alias",
    alias_pref_delete_action: "delete alias, remove alias, alias trash",
    sending_blocks_title:
      "alias sending, send from alias, turn off sending, disable sending, block sending, receive only",
    email_aliases:
      "alias, aliases, alternate address, masked email, forwarding address",
    alias_directories_title:
      "directory, auto create, wildcard, catch-all alias",
    allowlist_title: "whitelist, safe senders, trusted senders, never spam",
    interface_zoom: "zoom, scale, ui size, interface scale, bigger, smaller",
    theme: "dark mode, light mode, night mode, color scheme, appearance",
    language_format_title: "language, locale, region, date format, time format",
    language: "locale, translation, interface language, region",
    week_starts_on: "week start, monday, sunday, saturday, first day, calendar",
    auto_forward_title:
      "forwarding, forward email, redirect mail, automatic forward",
    reading_and_conversations: "reading, conversations, threads, inbox display",
    calendar_invitations:
      "calendar, invite, invitation, meeting, event, add automatically, RSVP",
    mark_as_read: "read status, unread, mark read, read receipt, delay",
    emails_per_page: "page size, per page, pagination, results, list length",
    continuous_scrolling:
      "infinite scroll, continuous scrolling, endless list, pages, pagination, load more",
    relative_dates: "relative, today, yesterday, timestamp, date, time",
    show_alias_indicators: "alias, indicator, badge, delivered to",
    sender_pictures: "avatar, picture, photo, initials, sender image, profile",
    sender_logos:
      "company, logo, logos, favicon, brand, brand icon, business icon",
    translation: "translate, translation, language, foreign",
    navigation_panel: "sidebar, navigation, left panel, folders",
    composing_and_replies: "compose, write, reply, replies",
    compose_from_selected_alias: "alias, from, sender, compose, new message",
    undo_send: "unsend, recall email, delay send, cancel send",
    enable_undo_send: "unsend, recall email, delay send, cancel send",
    sent_mail:
      "sent folder, sent copies, keep sent mail, save sent, outbox copy",
    save_sent_copies:
      "sent folder, sent copies, keep sent mail, save sent, outbox copy",
    confirmations: "confirm, ask before, prompt, are you sure",
    spam_filtering_title: "spam, junk, filter, spam filter",
    spam_sensitivity:
      "spam level, junk sensitivity, aggressive, low, medium, high",
    auto_delete_spam_after:
      "delete spam, empty spam, purge junk, spam retention",
    mail_trash: "trash, bin, deleted items, garbage",
    auto_delete_trash_after:
      "empty trash, delete trash, purge bin, trash retention",
    advanced: "advanced, desktop app, startup",
    default_email_app: "mailto, default mail app, default client, handler",
    launch_at_login: "startup, autostart, launch on boot, open at login",
    start_minimized: "minimized, background, hidden on start, tray",
    close_to_tray: "tray, system tray, background, keep running, close",
    hide_dock_on_close: "dock, menu bar, app switcher, hide app",
    download_location:
      "download, downloads, folder, save location, save to, download path, attachments",
    sidebar_mail_items:
      "sidebar, mailboxes, folders, show folders, hide folders",
    sidebar_show_all_folders:
      "folders, show all folders, more folders, expand folders, sidebar",
    sidebar_spam_unread_count: "spam, junk, unread, count, badge, sidebar",
    sidebar_label_unread_count: "labels, tags, unread, count, badge, sidebar",
    quick_preview_text: "preview, snippet, message preview, preview lines",
    signature: "signature, sign off, footer",
    haptic_feedback_title: "haptics, vibration, vibrate, feedback",
    haptic_feedback_label: "haptics, vibration, vibrate",
    customize_toolbar: "toolbar, actions, buttons, quick actions",
    academic_discount_title:
      "student, journalist, education, academic, discount, school",
    change_plan: "upgrade, downgrade, change plan, switch plan, subscription",
    billing_payment_method: "credit card, card, payment, update card, paypal",
    switch_to_yearly: "annual, yearly, billing interval, save money",
    switch_to_monthly: "monthly, billing interval, monthly billing",
    cancel_plan: "cancel, cancel subscription, downgrade, stop paying",
    use_credits_for_renewals: "credits, renew, renewal, credit balance",
    recent_transactions: "transactions, history, credit history, payments",
    credits: "credit balance, top up, credits, balance",
    billing_renewals_heading: "renewal, renew, auto renew, next payment",
    billing_plan_heading: "plan, subscription, current plan, tier",
    fam_org_manage_billing: "family billing, family payment, family plan",
    family_leave: "leave family, exit family, remove me",
    fam_org_add_member: "add member, invite, family member, seat",
    family_members: "members, family members, people, seats",
    fam_org_filters_new: "family filter, organization filter, new filter",
    fam_org_sec_require_2fa: "require 2fa, enforce two factor, family security",
    fam_org_sec_grace: "grace period, new members, setup time",
    fam_org_sec_max_sessions: "session limit, max sessions, devices per member",
    fam_org_sec_auto_signout: "auto sign out, session timeout, inactivity",
    referral_program: "referral, refer, invite friends, share code",
    add_storage: "buy storage, extra storage, more space, storage add-on",
    storage: "storage, space, quota, disk, usage",
    available_plans: "plans, pricing, upgrade, tiers",
    compare_plans: "compare plans, pricing, plan features, upgrade",
    common_contact_support: "support, help, contact, billing question",
    blocked_senders_title:
      "block, blocklist, blacklist, ban sender, blocked addresses",
    bridge_installations:
      "bridge devices, installations, paired, revoke bridge",
    bridge_support_title: "bridge help, setup help, troubleshoot",
    categories_title: "categories, tabs, inbox tabs, sorting",
    default_sender_group: "sending, from address, sender",
    compose_defaults_title: "formatting, default format, compose style",
    plain_text_compose_label: "plain text, rich text, html, format, compose",
    compose_default_font_size: "font size, text size, compose, default font",
    compose_default_font_color:
      "font color, text color, compose, default color",
    compose_spellcheck:
      "spelling, spell check, spellcheck, red underline, typos",
    reply_defaults_title: "reply, replies, quoting",
    reply_include_quoted: "quote, quoted text, original message, reply",
    reply_prefix_subject: "re, subject prefix, reply subject",
    default_sender_title:
      "default sender, from address, send as, alias, identity",
    display_address_title:
      "display address, shown address, account address, custom domain, alias, header",
    build_info: "version, build, release, build number",
    session_account: "session, account id, debug session",
    performance: "performance, memory, speed, metrics",
    actions: "developer actions, clear cache, reset, debug",
    alias_tab_domains: "domains, custom domain, own domain",
    domain_purchase_purchased_label:
      "purchased domains, bought domains, registered domains",
    encryption_behavior: "encryption, pgp, openpgp, e2ee",
    auto_discover_keys_title:
      "wkd, dane, keyserver, key lookup, recipient keys",
    encrypt_by_default_title: "always encrypt, pgp, encrypt automatically",
    require_encryption_title:
      "require encryption, block unencrypted, force pgp",
    show_encryption_indicators_title: "lock icon, encrypted badge, indicator",
    publish_keys_wkd_title: "wkd, web key directory, publish key, public key",
    alias_pgp_title: "alias, pgp, signature, signing, public key, key sharing",
    publish_to_keyservers_title: "keyserver, keys.openpgp.org, publish key",
    keyserver_addresses_title:
      "keyserver, publish addresses, public key addresses",
    key_fingerprint: "fingerprint, verification code, key id",
    external_key_algorithm: "algorithm, rsa, ecc, curve25519",
    external_key_expiry: "expiry, expiration, expires, key validity",
    external_key_title:
      "pgp, openpgp, gpg, import key, own key, external key, private key",
    external_key_your_key: "imported key, pgp key, own key",
    external_key_publish_label:
      "publish key, external senders, wkd, public key",
    external_key_stop_publishing: "unpublish key, stop publishing, hide key",
    encryption_keys: "keys, encryption keys, pgp keys, key pair",
    your_encryption_key: "pgp key, openpgp, public key, fingerprint",
    current_key_status: "key status, key age, current key",
    export_step_scope_title: "export scope, what to export, select data",
    export_scope_settings_title:
      "export settings, export rules, backup settings",
    export_security_section_title:
      "verification, confirm identity, export security",
    export_security_password_row_title: "password, 2fa, verify export",
    support_email_label: "email support, contact, help, support address",
    support_help_label:
      "help center, faq, guides, documentation, knowledge base",
    support_status_label: "status, outage, downtime, service status, uptime",
    support_security_label:
      "security report, vulnerability, bug bounty, responsible disclosure",
    folder_retention_title:
      "folder auto-clean, retention, auto delete, clean folder, delete old emails",
    mail_rules_script: "sieve, filter script, import filters, export filters",
    mail_rules_templates_button: "rule templates, preset rules, examples",
    ghost_aliases_title: "ghost mode, burner, temporary email, disposable",
    import_emails_title: "import, migrate, move mail, transfer email",
    connected_accounts_title:
      "connected accounts, linked accounts, external mailbox",
    recent_imports: "import history, past imports, import status",
    import_how_it_works: "import help, how import works",
    regroup_conversations_title:
      "regroup, conversations, threads, group replies",
    regroup_conversations_label:
      "regroup, merge conversations, fix threads, imported mail",
    mail_rules_title: "filters, rules, mail rules, organize, automation",
    notifications: "notifications, alerts, notify",
    desktop: "desktop notifications, browser notifications, system alerts",
    push: "push notifications, mobile notifications, phone alerts",
    events: "events, notification events, what to notify",
    product_updates: "news, announcements, release notes, product news",
    special_offers: "offers, deals, discounts, promotions, marketing",
    quiet_hours: "do not disturb, dnd, silence, schedule, mute hours",
    enable_quiet_hours: "do not disturb, dnd, silence, mute",
    channels: "channels, notification channels, push, desktop",
    sound_new_notifications: "sound, chime, audio, notification sound",
    referral_your_discount: "discount, referral discount, savings",
    affiliate_program: "affiliate, partner, commission, earn",
    referral_claim_title: "invite code, claim referral, redeem code",
    send_referral_to_contacts:
      "email contacts, invite contacts, share referral",
    referral_how_it_works: "how referrals work, referral help",
    referral_rewards: "rewards, bonus, free storage, earn",
    referral_history: "referral history, invited friends, past referrals",
    account_recovery_title:
      "recovery, restore account, forgot password, recovery methods",
    recovery_codes_show: "show codes, recovery codes, backup codes",
    common_recover_data_title: "recover data, locked data, unlock old mail",
    app_lock_pin: "pin, app lock, lock app, pin code, passcode",
    basics_section_title: "basics, password, account security",
    duress_pin: "panic pin, fake pin, coercion, duress",
    security_keys:
      "yubikey, fido, webauthn, passkey, hardware key, security key",
    password: "password, change password, reset password, passphrase",
    change_password: "password, change password, reset password, passphrase",
    browsers_and_devices: "sessions, devices, browsers, signed in, sign out",
    trusted_2fa_title: "trusted devices, remember device, skip 2fa",
    authenticator_app: "2fa, two factor, otp, totp, authenticator, mfa",
    two_factor_auth: "2fa, two factor, otp, totp, authenticator, mfa",
    login_alerts_sessions_title: "login alerts, sessions, sign-in alerts",
    login_alerts: "login alerts, new sign-in, sign-in notification",
    session_security: "session security, session timeout, sessions",
    recent_sign_ins: "sign-in history, login history, recent logins",
    forward_secrecy: "forward secrecy, ratchet, key rotation, pfs",
    encryption: "encryption, pgp, openpgp, keys, e2ee",
    tracking_protection_title: "tracker, tracking, spy pixel, privacy",
    images_section_title: "images, remote images, pictures, load images",
    trusted_image_domains_label:
      "trusted domains, always load images, allowed domains, image exceptions",
    block_remote_images_label:
      "remote images, load images, external images, block images",
    html_content_section_title: "html, rich content, styles, fonts",
    error_reports_title: "crash reports, telemetry, diagnostics, error reports",
    vanguard_title: "vanguard, lockdown, advanced protection",
    email_signature_title: "signature, sign off, footer",
    show_badges_in_signature: "badge, signature badge, flair",
    signature_placement:
      "signature position, above quote, below quote, placement",
    show_signature_separator: "separator, dashes, signature line, delimiter",
    show_aster_branding: "watermark, branding, sent with aster, footer",
    sound: "sound, audio, chime, volume",
    storage_breakdown_title: "storage usage, what uses space, breakdown",
    storage_capacity_title: "capacity, quota, storage limit, space",
    desktop_bridge_upgrade_title:
      "bridge, mail client, imap, smtp, desktop client",
    desktop_bridge_title: "bridge, mail client, imap, smtp, desktop client",
    updates: "updates, new version, upgrade app",
    updates_auto_label: "auto update, automatic updates, update automatically",
    vacation_reply_title:
      "auto reply, out of office, ooo, away message, autoresponder, vacation",
    build: "version, build, build number, release",
    auth_privacy_policy: "privacy policy, data policy, legal",
    auth_terms_of_service: "terms, terms of service, tos, legal",
    mail_view_keyboard_shortcuts: "keyboard shortcuts, hotkeys, keybindings",
    trusted_devices_revoke_all: "revoke all, remove devices, untrust all",
    screener_title:
      "screener, new senders, screen senders, first-time senders, unknown senders, hey",
    screener_hold: "hold mail, quarantine, approve senders, gatekeeper",
    screener_scope: "aliases, addresses, which addresses",
    screener_undecided: "auto delete, expire, cleanup waiting senders",
    screener_notify: "new sender notification, alert",
    screener_bypass_title: "skip screener, trusted, exceptions",
    screener_bypass_contacts: "address book, known people",
    screener_bypass_sent_to: "sent mail, outgoing, people I emailed",
    screener_bypass_replies: "reply, thread, conversation",
    screener_bypass_allowlist: "whitelist, safe senders",
    screener_decisions_title:
      "let in, blocked senders, change decision, undo screener",
  },
  plan_pricing: {
    title: "One plan for all of Aster",
    subtitle:
      "Every plan includes end-to-end encrypted mail and calendar, and every paid plan comes with a 30-day money-back guarantee.",
    tabs_label: "Plan type",
    tab_personal: "Aster Personal",
    tab_family: "Aster Family",
    billing_label: "Billing period",
    monthly: "Monthly",
    annual: "Annual",
    save_note: "Save up to {{ percent }}% when you pay yearly",
    most_popular: "Most popular",
    free_no_card: "Free forever. No card needed.",
    per_month_annual: "per month, billed {{ amount }} yearly",
    per_month_monthly: "per month, billed monthly",
    save_per_year: "You save {{ amount }} a year",
    save_if_annual: "Save {{ amount }} with yearly billing",
    cta_free: "Start free",
    cta_plan: "Get {{ plan }}",
    card_guarantee: "30-day money-back guarantee",
    apps_label: "Included apps",
    list_first: "{{ plan }} includes:",
    list_next: "Everything in {{ plan }}, plus:",
    up_to: "Up to {{ number }}",
    unlimited: "Unlimited",
    storage: "encrypted storage",
    shared_storage: "shared storage",
    accounts: "separate accounts",
    alias_one: "email alias",
    aliases: "email aliases",
    domain_one: "custom domain",
    domains: "custom domains",
    external_account_one: "connected mail account",
    external_accounts: "connected mail accounts",
    folders: "folders, labels, and mail rules",
    attachments: "attachments",
    calendar_one_booking: "calendars and 1 booking page",
    calendar_bookings: "calendars and {{ booking }} booking pages",
    privacy: "End-to-end encryption and tracker blocking",
    bridge: "Use your Aster email in other mail apps",
    vanguard: "Aster Vanguard app lock and Lockdown Mode",
    display_address: "Domain or alias as primary address",
    family_aliases: "Shared family aliases",
    notes_line:
      "Prices are in US dollars. Your first paid plan comes with a 30-day money-back guarantee, and you can cancel anytime.",
    compare_all: "Compare all features",
    discounts_line:
      "Students and journalists get 30% off Star, Nova, and Supernova for 12 months after verifying.",
    discounts_link: "See if you qualify",
    shared_line:
      "To share a plan, choose Duo for two people or Family for up to six.",
    shared_link: "Compare Duo and Family",
  },
};
