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
export const pt = {
  common: {
    get_help: "Obter ajuda",
    error_page_body: "Tente novamente. Se continuar a acontecer, consulte a nossa página de estado.",
    error_page_missing: "Página não encontrada",
    safety_number_compare: "Comparar números de segurança",
    safety_number_section_title: "Encriptação",
    safety_number: "Número de segurança",
    safety_number_not_verified: "Não verificado",
    safety_number_verified: "Verificado",
    safety_number_status_changed: "Alterado",
    safety_number_changed: "O número de segurança mudou",
    safety_number_description:
      "Para garantir que só {{name}} consegue ler o seu correio encriptado, compare estes números com os que aparecem no dispositivo de {{name}}, pessoalmente ou numa chamada.",
    safety_number_changed_description:
      "As chaves de encriptação de {{name}} mudaram. O seu correio continua encriptado. Para garantir que mais ninguém tem as chaves de {{name}}, compare novamente os números de segurança.",
    safety_number_unavailable:
      "O número de segurança não está disponível de momento. Tente novamente mais tarde.",
    safety_number_copy: "Copiar número",
    safety_number_mark_verified: "Marcar como verificado",
    safety_number_clear: "Remover verificação",
    safety_number_record_unreadable:
      "Não é possível ler neste dispositivo a verificação guardada deste contacto. Remova-a e compare novamente o número de segurança.",
    safety_number_save_failed:
      "A verificação não foi guardada. Tente novamente.",
    safety_number_check_again: "Verificar novamente",
    safety_number_unchecked_description:
      "O Aster não consegue confirmar a chave de encriptação de {{name}} a partir da sua verificação anterior. Para manter {{name}} como verificado, compare novamente os números de segurança.",
    safety_number_unchecked_send_title:
      "Comparar primeiro os números de segurança?",
    safety_number_unchecked_send_description:
      "O Aster não consegue confirmar a chave de encriptação de {{name}} a partir da sua verificação anterior. Se enviar esta mensagem sem comparar, {{name}} continua por verificar e o Aster volta a perguntar da próxima vez.",
    safety_number_send_once: "Enviar esta mensagem",
    safety_number_unbound_remove:
      "O Aster não consegue associar a chave de encriptação atual de {{name}} à conta, por isso não a pode verificar. Para deixar de lhe ser pedido que compare, remova a verificação.",
    safety_number_unbound:
      "Ainda não pode verificar este número de segurança porque as chaves de encriptação deste contacto não correspondem à conta. Envie-lhe uma mensagem e tente novamente.",
    couldnt_load: "Não foi possível carregar.",
    try_again_action: "Tentar novamente",
    merge_primary_label: "Principal",
    merge_make_primary: "Tornar principal",
    merge_primary_description:
      "O contacto principal mantém os seus dados e recebe todos os endereços de email. Os outros contactos vão para o Lixo.",
    add_group: "Adicionar grupo",
    add_new_group: "Novo grupo",
    add_to_group: "Adicionar ao grupo",
    added_to_group: "Adicionado ao grupo",
    bulk_create_hint:
      "Adicione um contacto por linha. Para guardar um endereço de e-mail com um nome, escreva o endereço entre os sinais de menor e maior.",
    bulk_create_placeholder: "Ada Lovelace <ada@example.com>",
    bulk_create_ready: "{{count}} prontos a criar",
    change_history: "Histórico de alterações",
    change_photo: "Alterar foto",
    clear_selection: "Limpar seleção",
    contact_change_undone: "Alteração desfeita",
    contact_moved_to_trash: "Contacto movido para o Lixo",
    contact_restored: "Contacto restaurado",
    contacts_created: "{{count}} contactos criados",
    contacts_created_one: "{{count}} contacto criado",
    contacts_exported: "Contactos exportados",
    contacts_moved_to_trash: "Contactos movidos para o Lixo",
    contacts_updated_stat: "Atualizados",
    create_contact: "Criar contacto",
    create_multiple_contacts: "Criar vários contactos",
    delete_contacts: "Eliminar contactos",
    delete_group: "Eliminar grupo",
    deselect_contact: "Desmarcar contacto",
    discard: "Descartar",
    email_group: "Escrever para o grupo",
    export_selection_vcf: "Exportar como vCard",
    failed_to_add_to_group: "Não foi possível adicionar o contacto ao grupo.",
    failed_to_delete_group: "Não foi possível eliminar o grupo.",
    failed_to_load_groups: "Não foi possível carregar os seus grupos.",
    failed_to_move_to_trash: "Não foi possível mover o contacto para o Lixo.",
    failed_to_remove_from_group:
      "Não foi possível remover o contacto do grupo.",
    frequent_contacts: "Frequentes",
    frequent_contacts_hint:
      "Os contactos a quem escreve com mais frequência aparecem aqui.",
    group_contact_count: "{{count}} contactos",
    group_contact_count_one: "{{count}} contacto",
    group_member_count: "{{count}} membros",
    group_member_count_one: "{{count}} membro",
    group_created: "Grupo criado",
    group_deleted: "Grupo eliminado",
    open_group_label: "Abrir o grupo {{name}}, {{count}}",
    add_members: "Adicionar membros",
    add_members_count: "Adicionar {{count}}",
    add_members_title: "Adicionar membros a {{name}}",
    add_members_none_left: "Todos os contactos já estão neste grupo.",
    edit_group: "Editar grupo",
    group_empty_add_hint:
      "Para adicionar contactos a este grupo, escolha Adicionar membros.",
    group_members_label: "Membros de {{name}}",
    group_empty_title: "Nenhum contacto neste grupo",
    group_name: "Nome do grupo",
    groups: "Grupos",
    import_add_to_group: "Adicionar os contactos importados a um grupo",
    import_clear_all: "Limpar tudo",
    import_select_all: "Selecionar tudo",
    import_selected_count: "{{selected}} de {{total}} selecionados",
    manage_contacts: "Gerir contactos",
    merge_and_fix: "Combinar e corrigir",
    merge_keeps_this: "Mantido",
    no_contacts_in_trash: "O Lixo está vazio",
    no_duplicates_found: "Nenhum duplicado para corrigir",
    no_frequent_contacts: "Ainda não há contactos frequentes",
    no_other_contacts: "Nenhum outro contacto",
    no_published_key: "Nenhuma chave publicada",
    security_center: "Centro de segurança",
    open_contacts: "Abrir Contactos",
    other_contacts: "Outros",
    other_contacts_hint:
      "Os endereços guardados a partir do seu correio que ainda não têm nome aparecem aqui.",
    print_contacts: "Imprimir contactos",
    remove_from_group: "Remover do grupo",
    removed_from_group: "Removido do grupo",
    select_contact: "Selecionar contacto",
    share_contact: "Partilhar contacto",
    some_contacts_not_created: "Não foi possível criar alguns contactos.",
    trash_days_left: "{{count}} dias restantes",
    trash_days_left_one: "{{count}} dia restante",
    undo_change: "Desfazer alteração",
    delete_folder_account_password: "Palavra-passe da conta",
    delete_folder_step_up_hint:
      "Esta pasta está protegida por palavra-passe. Introduza a palavra-passe da sua conta para a eliminar.",
    delete_folder_totp_code: "Código de autenticação de dois fatores",
    delete_folder_purge_option:
      "Destruir permanentemente os e-mails que contém",
    delete_folder_purge_warning:
      "Os e-mails destruídos são eliminados em todos os dispositivos e não podem ser recuperados.",
    delete_folder_purge_acknowledge:
      "Compreendo que estes e-mails não podem ser recuperados.",
    delete_folder_purged_items:
      "Pasta eliminada e {count} mensagens destruídas permanentemente.",
    delete_folder_purged_items_one:
      "Pasta eliminada e {count} mensagem destruída permanentemente.",
    delete_folder_deleted_no_purge:
      "Pasta eliminada. Os e-mails que continha permanecem na sua conta.",
    delete_folder_password_required: "Introduza a palavra-passe da sua conta.",
    delete_folder_totp_required:
      "Introduza o código de autenticação de dois fatores.",
    mail_key_upgrade_title: "A atualizar o seu correio guardado",
    mail_key_upgrade_running:
      "O Aster Mail está a encriptar novamente as suas mensagens guardadas com as suas chaves atuais. Mantenha esta janela aberta até terminar.",
    mail_key_upgrade_progress: "{count} mensagens verificadas",
    mail_key_upgrade_progress_one: "{count} mensagem verificada",
    mail_key_upgrade_failed:
      "O Aster Mail não conseguiu concluir a atualização das suas mensagens guardadas. O seu correio não foi alterado. Verifique a ligação e tente novamente.",
    mail_key_upgrade_retry: "Tentar novamente",
    mail_key_upgrade_done_title:
      "Não é possível abrir algumas mensagens antigas",
    mail_key_upgrade_skipped:
      "Ainda não foi possível atualizar {count} mensagens.",
    mail_key_upgrade_skipped_one:
      "Ainda não foi possível atualizar {count} mensagem.",
    mail_key_upgrade_unreadable:
      "As suas chaves atuais não conseguem abrir {count} mensagens antigas. O resto do seu correio funciona normalmente e nada foi eliminado. Para abrir estas mensagens, recupere os seus dados com um código de recuperação, uma palavra-passe anterior ou um ficheiro de chave.",
    mail_key_upgrade_unreadable_one:
      "As suas chaves atuais não conseguem abrir {count} mensagem antiga. O resto do seu correio funciona normalmente e nada foi eliminado. Para abrir esta mensagem, recupere os seus dados com um código de recuperação, uma palavra-passe anterior ou um ficheiro de chave.",
    mail_key_upgrade_unreadable_info_title:
      "Porque é que algumas mensagens estão bloqueadas",
    mail_key_upgrade_unreadable_info:
      "O Aster Mail encripta o seu correio com chaves que pertencem à sua conta. Após uma alteração da palavra-passe ou uma recuperação da conta, as mensagens antigas podem ainda precisar de uma chave anterior. Quando recupera os seus dados, essa chave é adicionada novamente. Se consegue abrir todas as suas mensagens, pode fechar esta janela.",
    delete_folder_verification_failed:
      "Verifique a sua palavra-passe e o código e tente novamente.",
    qr_code: "Código QR",
    profile_picture_removed: "Foto de perfil removida",
    failed_remove_profile_picture:
      "Não foi possível remover a sua foto de perfil. Tente novamente.",
    remove_photo: "Remover foto",
    profile_picture_title: "Alterar fotografia de perfil",
    profile_picture_gallery: "Escolher da galeria",
    profile_picture_gallery_hint: "Escolha um dos fundos da Aster",
    profile_picture_upload: "Carregar a partir do dispositivo",
    profile_picture_upload_hint: "JPEG, PNG ou WebP, até 5 MB",
    profile_picture_gallery_failed:
      "A galeria não foi carregada. Verifique a ligação e tente novamente.",
    profile_picture_categories: "Categorias da galeria",
    profile_picture_cat_all: "Tudo",
    profile_picture_cat_space: "Espaço",
    profile_picture_cat_night_sky: "Céu noturno",
    profile_picture_cat_water: "Água",
    profile_picture_cat_planets: "Planetas",
    profile_picture_cat_landscapes: "Paisagens",
    profile_picture_cat_forest: "Floresta",
    profile_picture_cat_cities: "Cidades",
    profile_picture_cat_aurora: "Aurora",
    profile_picture_cat_mountains: "Montanhas",
    profile_picture_cat_ocean: "Oceano",
    profile_picture_cat_desert: "Deserto",
    profile_picture_credit: "Foto: {{credit}}. Recortada e redimensionada.",
    toggle_alias: "Ativar ou desativar este alias",
    enter_passphrase: "Introduza a sua frase-passe",
    app_name: "Aster Mail",
    loading_stuck: "Isto está a demorar mais do que o normal",
    boot_failed_title: "Não foi possível carregar o Aster Mail",
    boot_failed_text: "Verifique a ligação e tente novamente.",
    boot_clear_cache: "Limpar a cache e recarregar",
    reload_page: "Recarregar",
    loading: "A carregar...",
    save: "Guardar",
    cancel: "Cancelar",
    delete: "Eliminar",
    edit: "Editar",
    create: "Criar",
    search: "Pesquisar",
    close: "Fechar",
    confirm: "Confirmar",
    contact_support: "Contactar o suporte",
    back: "Voltar",
    next: "Seguinte",
    previous: "Anterior",
    done: "Concluído",
    yes: "Sim",
    no: "Não",
    ok: "OK",
    retry: "Tentar novamente",
    refresh: "Atualizar",
    copy: "Copiar",
    copied: "Copiado",
    inactive: "Inativo",
    download: "Transferir",
    upload: "Carregar",
    unsupported_image_type:
      "Este tipo de ficheiro não é suportado. Guarde a imagem como PNG, JPEG, WebP ou GIF e tente novamente.",
    csv_too_large:
      "Este CSV tem mais de 10.000 linhas. Divida-o em ficheiros mais pequenos e importe cada um para os incluir a todos.",
    export: "Exportar",
    import: "Importar",
    select_all: "Selecionar tudo",
    deselect_all: "Desmarcar tudo",
    no_results: "Nenhum resultado encontrado",
    show_more: "Mostrar mais",
    show_less: "Mostrar menos",
    contacts: "Contactos",
    send_feedback_to_aster: "Enviar comentários para a Aster",
    folders: "Pastas",
    add_to_folders: "Adicionar a pastas",
    more: "Mais",
    less: "Menos",
    mail: "E-mail",
    labels: "Etiquetas",
    no_folders_yet: "Nenhuma pasta ainda",
    no_labels_yet: "Nenhuma etiqueta ainda",
    label_unable_to_decrypt: "Não foi possível desencriptar",
    aliases: "Aliases",
    no_aliases_yet: "Ainda sem aliases",
    storage_used: "Armazenamento usado",
    storage_under_one_percent: "<1%",
    upgrade: "Atualizar plano",
    of: "de",
    page: "Página",
    aster_mail: "Aster Mail",
    aster_domains: "Aster Domains",
    aster_apps: "Aplicações Aster",
    app_name_mail: "Email",
    app_name_calendar: "Calendário",
    app_current_tip: "{{app}} (Atual)",
    app_description_mail: "Email com encriptação ponto a ponto",
    app_you_are_here: "Está aqui",
    app_description_calendar: "Calendário com encriptação ponto a ponto",
    app_description_domains: "Compre e faça a gestão dos seus domínios",
    aster_account: "Minha conta Aster",
    signs_in_as: "Endereço Aster: {{email}}",
    workspace_title: "Espaço de trabalho de {{name}} | Aster Mail",
    create_folder: "Criar pasta",
    create_label: "Criar etiqueta",
    more_folders: "Mais {{count}} pastas",
    more_labels: "Mais {{count}} etiquetas",
    saved: "Guardado",
    settings_not_saved: "Não guardado",
    saving: "A guardar...",
    searching: "A pesquisar...",
    update: "Atualizar",
    add: "Adicionar",
    resend: "Reenviar",
    verified: "Verificado",
    not_verified: "Não verificado",
    reset_all_settings: "Repor todas as definições",
    restore_defaults_description:
      "Repor todas as preferências para os valores predefinidos",
    reset_confirm_message:
      "Repor todas as definições? Todas as suas preferências voltam aos valores predefinidos.",
    all_settings_reset:
      "Todas as definições foram repostas para os valores predefinidos",
    delete_account: "Eliminar conta",
    erase_all_data: "Apagar permanentemente todo o seu conteúdo e dados",
    display_name_visible:
      "O nome que os outros membros do seu espaço de trabalho verão",
    inactivity_window: "Período de inatividade",
    inactivity_window_description:
      "As contas gratuitas inativas durante este número de meses serão eliminadas permanentemente. Os avisos são enviados para a sua caixa de entrada Aster e para o e-mail de recuperação.",
    inactivity_window_info_title: "Como funciona a política de inatividade",
    inactivity_window_info_description:
      "Se a sua conta não tiver atividade durante o período definido, é eliminada permanentemente juntamente com todos os seus dados. A atividade inclui iniciar sessão em qualquer cliente: web, computador, telemóvel ou Bridge. Recebe e-mails de aviso após {{first}}, {{second}} e {{final}} de inatividade, enviados para a sua caixa de entrada Aster e para o seu e-mail de recuperação. Os subscritores pagos estão isentos desta política.",
    inactivity_window_step_up_description:
      "Por segurança, confirme a sua palavra-passe para alterar o período de inatividade.",
    inactivity_window_months: "{{n}} meses",
    inactivity_window_saved: "Período de inatividade atualizado",
    recovery_email: "Endereço de e-mail de recuperação",
    recovery_email_description:
      "Este é o e-mail utilizado para recuperar a sua conta",
    recovery_email_modal_description:
      "Este e-mail será utilizado para recuperar a sua conta caso perca o acesso.",
    recovery_email_readable_notice:
      "Para enviar mensagens de verificação e de reposição da palavra-passe para este endereço, o Aster Mail guarda uma cópia legível dele no servidor.",
    enter_recovery_email: "Introduza o e-mail de recuperação",
    enter_valid_email: "Introduza um e-mail válido",
    failed_to_save:
      "As suas alterações não foram guardadas. Verifique a ligação e tente novamente. A versão anterior continua disponível.",
    verification_sent:
      "E-mail de verificação enviado para {{email}}. Verifique a sua caixa de entrada e clique na ligação para confirmar.",
    verification_email_sent: "E-mail de verificação enviado",
    failed_verification_email:
      "Não foi possível enviar o e-mail de verificação. Tente novamente daqui a pouco. A sua conta não foi alterada.",
    profile_picture_updated: "Foto de perfil atualizada",
    failed_save_profile_picture:
      "A sua nova foto de perfil não foi guardada. Tente novamente. A foto anterior continua a ser apresentada.",
    failed_upload_image: "O carregamento não foi concluído. Tente novamente.",
    valid_image_error:
      "Este ficheiro não é uma imagem suportada. Utilize um JPEG, PNG ou WebP.",
    image_size_error:
      "Esta imagem excede o limite de 5 MB. Utilize uma imagem mais pequena ou uma versão comprimida.",
    recovery_conflict:
      "Este endereço já protege o máximo de 20 contas Aster. Use outro endereço.",
    copied_to_clipboard: "Copiado para a área de transferência",
    address_copied_to_clipboard:
      "Endereço copiado para a área de transferência",
    offline: "Offline",
    offline_features_limited:
      "Está offline neste momento. Algumas funcionalidades não funcionarão até voltar a ligar-se.",
    back_online: "Online novamente",
    dont_ask_again: "Não perguntar novamente",
    enable: "Ativar",
    test: "Testar",
    preview: "Pré-visualizar",
    general: "Geral",
    name: "Nome",
    description: "Descrição",
    color: "Cor",
    rename: "Renomear",
    remove: "Remover",
    apply: "Aplicar",
    manage: "Gerir",
    undo: "Desfazer",
    undo_all: "Desfazer todas ({count})",
    send_now: "Enviar agora",
    new_message: "Nova mensagem",
    expand: "Expandir",
    collapse: "Recolher",
    minimize: "Minimizar",
    fullscreen: "Ecrã inteiro",
    exit_fullscreen: "Sair do ecrã inteiro",
    delete_draft: "Eliminar rascunho",
    remove_formatting: "Remover formatação",
    remove_formatting_warning:
      "Mudar para texto simples remove toda a formatação deste rascunho e não é possível restaurá-la. Os seus outros rascunhos não são afetados.",
    seconds: "segundos",
    password_protected: "Protegido por palavra-passe",
    open_menu: "Abrir menu",
    collapse_sidebar: "Recolher barra lateral",
    expand_sidebar: "Expandir barra lateral",
    close_menu: "Fechar menu",
    keyboard_shortcuts: "Atalhos de teclado",
    skip_to_content: "Ir para o conteúdo principal",
    main_navigation: "Navegação principal",
    enable_shortcuts: "Ativar atalhos",
    shortcuts_disabled_message:
      "Os atalhos de teclado estão desativados. Para os utilizar, ative-os em Definições > Aparência > Acessibilidade.",
    navigation: "Navegação",
    actions: "Ações",
    global: "Global",
    search_emojis: "Pesquisar emojis...",
    skin_tone: "Tom de pele",
    skin_tone_default: "Predefinido",
    skin_tone_light: "Claro",
    skin_tone_medium_light: "Claro médio",
    skin_tone_medium: "Médio",
    skin_tone_medium_dark: "Escuro médio",
    skin_tone_dark: "Escuro",
    wrap: "Quebrar linha",
    unwrap: "Desfazer quebra",
    source_copied_to_clipboard:
      "Código-fonte copiado para a área de transferência",
    phone: "Telefone",
    company: "Empresa",
    street: "Rua",
    city: "Cidade",
    state: "Estado",
    country: "País",
    birthday: "Aniversário",
    birthday_month: "Mês",
    birthday_day: "Dia",
    birthday_year_optional: "Ano (opcional)",
    notes: "Notas",
    favorite: "Favorito",
    favorited: "Nos favoritos",
    added_to_favorites: "Adicionado aos favoritos",
    removed_from_favorites: "Removido dos favoritos",
    favorites: "Favoritos",
    has_email: "Tem e-mail",
    has_phone: "Tem telefone",
    has_company: "Tem empresa",
    recently_added: "Adicionado recentemente",
    sort: "Ordenar",
    delete_contact: "Eliminar contacto",
    delete_selected_contacts: "Eliminar contactos selecionados",
    search_contacts: "Pesquisar contactos...",
    later_today: "Mais tarde hoje",
    tomorrow: "Amanhã",
    this_weekend: "Este fim de semana",
    next_week: "Próxima semana",
    next_month: "Próximo mês",
    tomorrow_morning: "Amanhã de manhã",
    in_one_hour: "Daqui a uma hora",
    tonight: "Esta noite",
    tomorrow_afternoon: "Amanhã à tarde",
    monday_morning: "Segunda-feira de manhã",
    search_senders: "Pesquisar remetentes...",
    no_senders_found: "Nenhum remetente encontrado",
    no_emails_to_process: "Nenhum e-mail para processar",
    archive_emails_from_sender: "Arquivar e-mails do remetente",
    delete_emails_from_sender: "Eliminar e-mails do remetente",
    move_emails_from_sender: "Mover e-mails do remetente",
    compose_new_email: "Compor novo e-mail",
    refresh_inbox: "Atualizar caixa de entrada",
    inbox_refreshed: "Caixa de entrada atualizada",
    upgrade_plan: "Atualizar plano",
    alias_limit_reached: "Limite de aliases atingido",
    delete_alias: "Eliminar alias",
    delete_domain: "Eliminar domínio",
    delete_address: "Eliminar endereço",
    copy_address: "Copiar endereço",
    copy_value: "Copiar valor",
    enter_password_prompt: "Introduza a palavra-passe",
    two_fa_code_placeholder: "Código 2FA de 6 dígitos",
    export_private_key: "Exportar chave privada",
    regenerate_recovery_codes: "Regenerar códigos de recuperação",
    search_index: "Índice de pesquisa",
    deleting: "A eliminar...",
    search_forwarding_rules: "Pesquisar regras de encaminhamento...",
    search_allowlist: "Pesquisar lista de permitidos...",
    search_blocked_senders: "Pesquisar remetentes bloqueados...",
    enter_email_to_block: "Introduza o endereço de e-mail a bloquear...",
    am: "AM",
    pm: "PM",
    twitter: "Twitter",
    verifying: "A verificar...",
    continue: "Continuar",
    processing: "A processar...",
    action_cannot_be_undone: "Esta ação não pode ser desfeita.",
    discard_changes_title: "Descartar as alterações?",
    discard_changes_message:
      "As suas alterações não foram guardadas. Se fechar agora, perde-as.",
    select_placeholder: "Selecionar...",
    processing_count: "A processar {{completed}} de {{total}}...",
    add_to_contacts: "Adicionar aos contactos",
    work: "Trabalho",
    personal: "Pessoal",
    family: "Família",
    other: "Outro",
    basic: "Básico",
    details: "Detalhes",
    address: "Endereço",
    social: "Redes sociais",
    photo: "Foto",
    files: "Ficheiros",
    fields: "Campos",
    first_name: "Nome",
    last_name: "Apelido",
    email: "E-mail",
    job_title: "Cargo",
    postal_code: "Código postal",
    website: "Site",
    first_name_placeholder: "João",
    last_name_placeholder: "Silva",
    middle_name: "Nome do meio",
    title: "Título",
    name_suffix: "Sufixo do nome",
    phonetic_first_name: "Pronúncia do nome",
    phonetic_middle_name: "Pronúncia do nome do meio",
    phonetic_last_name: "Pronúncia do apelido",
    nickname: "Alcunha",
    role: "Função",
    department: "Departamento",
    comment: "Comentário",
    pronouns: "Pronomes",
    dates: "Datas",
    related_people: "Pessoas relacionadas",
    related_person: "Pessoa relacionada",
    event: "Evento",
    instant_messenger: "Mensageiro instantâneo",
    social_networks: "Redes sociais",
    websites: "Sites",
    instant_messengers: "Mensageiros instantâneos",
    add_more: "Adicionar outro",
    hide: "Ocultar",
    username: "Nome de utilizador",
    identity: "Identidade",
    communication: "Comunicação",
    web_security: "Web e segurança",
    type_home: "Casa",
    type_work: "Trabalho",
    type_other: "Outro",
    type_personal: "Pessoal",
    type_custom: "Personalizado",
    custom_label: "Etiqueta",
    share_as_text: "Partilhar como texto",
    share_as_vcard: "Partilhar como vCard",
    importing_progress: "A importar {{current}} de {{total}}",
    entry_type: "Tipo",
    add_address: "Adicionar morada",
    type_mobile: "Telemóvel",
    type_fax: "Fax",
    type_pager: "Pager",
    type_anniversary: "Aniversário de casamento",
    type_graduation: "Formatura",
    type_wedding: "Casamento",
    type_assistant: "Assistente",
    type_manager: "Gestor",
    type_spouse: "Cônjuge",
    type_partner: "Parceiro(a)",
    type_child: "Filho(a)",
    type_parent: "Pai/Mãe",
    type_sibling: "Irmão/Irmã",
    type_friend: "Amigo(a)",
    type_relative: "Familiar",
    type_mother: "Mãe",
    type_father: "Pai",
    type_brother: "Irmão",
    type_sister: "Irmã",
    relations: "Relações",
    add_relation: "Adicionar relação",
    remove_relation: "Remover relação",
    relation_type: "Tipo de relação",
    social_link_placeholder: "Ligação ou nome de utilizador",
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
    email_placeholder: "email@exemplo.com",
    phone_placeholder: "+351 912 345 678",
    company_placeholder: "Empresa, Lda.",
    job_title_placeholder: "Engenheiro de software",
    notes_placeholder: "Adicionar notas sobre este contacto...",
    address_placeholder: "Rua Principal, 123",
    city_placeholder: "Lisboa",
    state_placeholder: "Lisboa",
    postal_code_placeholder: "1000-001",
    country_placeholder: "Portugal",
    website_placeholder: "https://exemplo.com",
    delete_contact_confirmation:
      "Eliminar {{name}}? Esta ação não pode ser desfeita.",
    delete_contacts_confirmation:
      "Tem a certeza de que pretende eliminar {{count}} contacto(s)? Esta ação não pode ser desfeita.",
    add_new_field_type: "Adicionar novo tipo de campo",
    field_name_placeholder: "Nome do campo...",
    skip: "Ignorar",
    password_strength_weak: "Fraca",
    password_strength_fair: "Razoável",
    password_strength_strong: "Forte",
    password_strength_very_secure: "Muito segura",
    password_strength_very_secure_tip:
      "A sua palavra-passe é longa e única o suficiente para resistir a tentativas de adivinhação.",
    selected: "selecionado(s)",
    are_you_sure: "Tem a certeza?",
    go_back: "Voltar",
    continue_anyway: "Continuar mesmo assim",
    set_as_default: "Definir como predefinido",
    billing_alert_body:
      "O seu pagamento não foi concluído. O seu acesso será limitado em breve.",
    billing_alert_body_days:
      "O seu pagamento não foi concluído. O seu acesso será limitado dentro de {{days}} dias.",
    billing_alert_action: "Pagar",
    billing_confirm_body:
      "O seu banco precisa que aprove o próximo pagamento. Aprove-o para manter o seu plano ativo.",
    billing_confirm_action: "Aprovar pagamento",
    dismiss: "Dispensar",
    web_sandbox_off_title:
      "O conteúdo web é executado sem a sandbox do sistema",
    web_sandbox_off_body:
      "Neste computador, Aster Mail não consegue iniciar a sandbox bubblewrap, por isso o conteúdo web é executado sem ela. Para a voltar a ativar, instale o pacote bubblewrap, permita espaços de nomes de utilizador sem privilégios e reinicie Aster Mail.",
    load_content: "Carregar",
    open_link: "Abrir ligação",
    zoom_in: "Ampliar",
    zoom_out: "Reduzir",
    zoom_to_fit: "Ajustar à janela",
    no_icon: "Sem ícone",
    icon_group_essentials: "Essenciais",
    icon_group_mail: "Correio",
    icon_group_money: "Dinheiro",
    icon_group_work: "Trabalho",
    icon_group_school: "Escola",
    color_red: "Vermelho",
    color_orange: "Laranja",
    color_amber: "Âmbar",
    color_yellow: "Amarelo",
    color_lime: "Lima",
    color_green: "Verde",
    color_emerald: "Esmeralda",
    color_teal: "Verde-azulado",
    color_cyan: "Ciano",
    color_sky: "Azul-celeste",
    color_blue: "Azul",
    color_indigo: "Índigo",
    color_violet: "Violeta",
    color_purple: "Roxo",
    color_fuchsia: "Fúcsia",
    color_pink: "Rosa",
    color_rose: "Rosa-velho",
    color_custom: "Cor personalizada",
    color_brightness: "Brilho",
    color_hex: "Cor hexadecimal",
    color_hex_invalid: "Introduza uma cor hexadecimal como #3b82f6",
    tag_icon_tag: "Etiqueta",
    tag_icon_folder: "Pasta",
    tag_icon_star: "Estrela",
    tag_icon_bookmark: "Marcador",
    tag_icon_flag: "Bandeira",
    tag_icon_check: "Marca de seleção",
    tag_icon_bell: "Sino",
    tag_icon_heart: "Coração",
    tag_icon_sparkles: "Brilhos",
    tag_icon_fire: "Fogo",
    tag_icon_bolt: "Raio",
    tag_icon_clock: "Relógio",
    tag_icon_info: "Informações",
    tag_icon_warning: "Aviso",
    tag_icon_envelope: "Envelope",
    tag_icon_at: "Arroba",
    tag_icon_chat: "Chat",
    tag_icon_send: "Enviar",
    tag_icon_draft: "Rascunho",
    tag_icon_document: "Documento",
    tag_icon_archive: "Arquivo",
    tag_icon_trash: "Lixo",
    tag_icon_shield: "Escudo",
    tag_icon_lock: "Cadeado",
    tag_icon_eye_slash: "Oculto",
    tag_icon_currency: "Moeda",
    tag_icon_money: "Dinheiro",
    tag_icon_bank: "Banco",
    tag_icon_card: "Cartão",
    tag_icon_wallet: "Carteira",
    tag_icon_receipt: "Recibo",
    tag_icon_chart: "Gráfico",
    tag_icon_cart: "Carrinho",
    tag_icon_gift: "Presente",
    tag_icon_ticket: "Bilhete",
    tag_icon_crypto: "Cripto",
    tag_icon_briefcase: "Mala",
    tag_icon_building: "Edifício",
    tag_icon_user: "Pessoa",
    tag_icon_users: "Pessoas",
    tag_icon_calendar: "Calendário",
    tag_icon_clipboard: "Área de transferência",
    tag_icon_presentation: "Apresentação",
    tag_icon_trophy: "Troféu",
    tag_icon_code: "Código",
    tag_icon_key: "Chave",
    tag_icon_link: "Ligação",
    tag_icon_graduation: "Capelo",
    tag_icon_book: "Livro",
    tag_icon_pencil: "Lápis",
    tag_icon_calculator: "Calculadora",
    tag_icon_beaker: "Copo de laboratório",
    tag_icon_language: "Idioma",
    pronouns_placeholder: "ela, ele",
    tag_icon_package: "Pacote",
    tag_icon_home: "Início",
    tag_icon_truck: "Camião",
    tag_icon_map_pin: "Marcador de mapa",
    tag_icon_camera: "Câmara",
    tag_icon_music: "Música",
    tag_icon_cloud: "Nuvem",
    tag_icon_sun: "Sol",
    tag_icon_moon: "Lua",
    tag_icon_globe: "Globo",
    tag_icon_phone: "Telefone",
    tag_icon_news: "Notícias",
    tag_icon_bulb: "Lâmpada",
    tag_icon_tools: "Ferramentas",
    tag_icon_ban: "Bloqueado",
    icon_group_everyday: "Dia a dia",
    random: "Aleatório",
    custom: "Personalizado",
    standard: "Padrão",
    host: "Host",
    value: "Valor",
    priority: "Prioridade",
    instructions: "Instruções",
    tip: "Dica",
    step_x_of_y: "Passo {{current}} de {{total}}",
    not_detected: "Não detetado",
    navigate: "Navegar",
    commands_count: "{{count}} comandos",
    commands_count_one: "{{count}} comando",
    no_commands_found: "Nenhum comando encontrado",
    type_command_or_search: "Escreva um comando ou pesquise...",
    failed_to_load_emails:
      "A sua caixa de entrada não carregou. Puxe para atualizar ou tente novamente. O seu correio no servidor está seguro.",
    no_emails_match_criteria: "Nenhum e-mail corresponde a estes critérios",
    failed_to_update_emails:
      "Estas alterações não foram guardadas. Tente novamente. Os e-mails propriamente ditos não foram alterados.",
    failed_to_archive_emails:
      "O arquivamento não foi concluído. Tente novamente. Os e-mails continuam na sua caixa de entrada.",
    failed_to_unarchive_emails:
      "Não foi possível concluir a mudança para a caixa de entrada. Tente novamente. Os e-mails continuam arquivados.",
    keyboard_shortcut_label: "Atalho de teclado: {shortcut}",
    something_went_wrong_try_again:
      "Algo correu mal. Tente novamente daqui a pouco.",
    something_went_wrong: "Ocorreu um erro.",
    and: "e",
    emails_marked_as_read: "{{count}} e-mail(s) marcado(s) como lido(s)",
    emails_archived: "{{count}} e-mail(s) arquivado(s)",
    emails_moved_to_trash: "{{count}} e-mail(s) movido(s) para o Lixo",
    emails_starred: "{{count}} e-mail(s) marcado(s) com estrela",
    emails_unstarred: "{{count}} e-mail(s) desmarcado(s)",
    emails_permanently_deleted:
      "{{count}} e-mail(s) eliminado(s) permanentemente",
    drafts_deleted: "{{count}} rascunho(s) eliminado(s) permanentemente",
    spam_emails_moved_to_trash:
      "{{count}} e-mail(s) de spam movido(s) para o Lixo",
    trash_already_empty: "O Lixo já está vazio",
    remaining: "restante(s)",
    creating: "A criar...",
    adding: "A adicionar...",
    checking: "A verificar...",
    host_name: "Nome do host",
    dns_required: "Obrigatório",
    dns_recommended: "Recomendado",
    dns_required_tip:
      "O seu domínio precisa deste registo para o correio funcionar. Adicione-o no seu fornecedor de DNS e, em seguida, verifique-o.",
    dns_recommended_tip:
      "Opcional. Este registo melhora a entrega e a segurança, mas o correio funciona sem ele.",
    dns_check_txt_tip:
      "Comprova que o domínio é seu. O Aster procura este registo para o confirmar.",
    dns_check_mx_tip:
      "Encaminha para o Aster o correio recebido no seu domínio. Sem ele, não pode receber correio.",
    dns_check_spf_tip:
      "Indica os servidores autorizados a enviar correio pelo seu domínio, para ser menos provável que vá parar ao spam.",
    dns_check_dkim_tip:
      "Adiciona uma assinatura ao correio enviado para que os destinatários possam confirmar que não foi alterado.",
    dns_check_dmarc_tip:
      "Indica aos destinatários o que fazer com o correio que falha as verificações SPF ou DKIM.",
    dns_status_verified: "Verificado",
    dns_status_warning: "Ainda não configurado",
    dns_status_failed: "Registo em falta",
    dns_status_verified_note: "O Aster encontrou este registo e está correto.",
    dns_status_warning_note:
      "O Aster ainda não encontrou este registo. Adicione-o no seu fornecedor de DNS e, em seguida, verifique-o.",
    dns_status_failed_note:
      "Este registo funcionava antes, mas o Aster não o encontra agora. Adicione-o novamente no seu fornecedor de DNS.",
    dns_caveat_mx_replaces_existing:
      "Isto substitui os registos MX existentes. Remova os registos MX do seu fornecedor de correio anterior ou o correio novo não chegará ao Aster.",
    dns_caveat_spf_single_record_other_senders:
      "O seu domínio só pode ter um registo TXT que comece por v=spf1. Se já tiver um, adicione {{include}} a esse registo em vez de criar um segundo.",
    dns_caveat_dmarc_add_after_spf_dkim:
      "Adicione este registo por último, depois de o SPF e o DKIM estarem verificados. Publicá-lo antes do tempo pode enviar o seu próprio correio para o spam.",
    dns_caveat_dkim_long_value:
      "Este valor tem mais de 255 caracteres. Alguns fornecedores de DNS, como a Shopify, não aceitam valores tão longos. Se o seu o recusar, utilize uma chave mais curta.",
    dkim_short_key_button: "Utilizar uma chave mais curta",
    dkim_short_key_confirm:
      "O Aster substitui a chave DKIM deste domínio por uma chave de 1024 bits que cabe em 255 caracteres. O nome e o valor do registo mudam, por isso adicione o novo registo no seu fornecedor de DNS e elimine o antigo.",
    dkim_short_key_confirm_button: "Substituir chave",
    dkim_short_key_working: "A substituir a chave",
    dkim_short_key_done:
      "Nova chave DKIM criada. Adicione o novo registo no seu fornecedor de DNS.",
    dkim_short_key_done_auto: "Nova chave DKIM criada e publicada no seu DNS.",
    dkim_short_key_wait: "Aguarde alguns segundos e tente novamente.",
    dns_propagation_note:
      "As alterações de DNS podem demorar até 48 horas a propagar-se",
    post: "Publicar",
    link_copied: "Ligação copiada para a área de transferência",
    invite_sent: "Convite enviado",
    sent_copy_missing:
      "E-mail enviado, mas não foi possível guardar uma cópia na pasta Enviados.",
    email_sent: "E-mail enviado.",
    undo_send_already_sent: "Não foi possível desfazer. Já enviado.",
    undo_send_failed: "Não foi possível desfazer. Tente novamente.",
    draft_saved_as_copy:
      "Este rascunho foi alterado noutro local, pelo que o seu texto foi guardado como um novo rascunho.",
    draft_held_for_account:
      "Este rascunho pertence a outra conta. Volte a essa conta para o guardar.",
    undo_send_other_account:
      "Para anular esta mensagem, volte à conta que a enviou.",
    scheduled_edit_other_account:
      "Para editar esta mensagem agendada, volte para a conta que a agendou.",
    undo_send_held_for_account:
      "A mensagem não foi enviada. Volta a abrir quando regressar à conta que a escreveu.",
    send_now_other_account:
      "Para enviar esta mensagem agora, volte à conta que a escreveu.",
    draft_account_unknown:
      "O Aster não consegue saber a que conta pertence este rascunho, por isso não foi guardado. Copie a sua mensagem antes de a fechar.",
    send_reopened_on_switch:
      "A sua mensagem não foi enviada porque mudou de conta. Foi aberta novamente para que a possa rever e enviar.",
    send_lost_on_switch:
      "Uma mensagem que estava a enviar foi cancelada quando mudou de conta, e o Aster não conseguiu reabri-la.",
    undo_send_opens_in_mailbox:
      "A sua mensagem não foi enviada. O Aster volta a abri-la assim que possível.",
    send_kept_as_draft:
      "A sua mensagem não foi enviada porque a sua conta ainda está a mudar. Continua aberta como rascunho, para que a possa enviar dentro de momentos.",
    held_send_attachments_missing:
      "A sua mensagem foi reaberta, mas não foi possível manter os anexos. Adicione-os novamente antes de enviar.",
    undo_send_account_unknown:
      "A sua mensagem não foi enviada. O Aster não consegue identificar a que conta pertence, por isso não foi possível reabri-la.",
    undo_send_failed_offline:
      "Não foi possível desfazer. Verifique a sua ligação.",
    undo_send_too_late:
      "Esta mensagem já foi enviada e não pode ser recuperada.",
    email_sent_successfully: "E-mail enviado com sucesso",
    scheduled_email_cancelled: "E-mail agendado cancelado",
    scheduled_cancel_draft_failed:
      "Não foi possível guardar um rascunho, pelo que este e-mail continua agendado. Tente novamente.",
    scheduled_discard_warning:
      "Não é possível guardar um rascunho deste e-mail. Se o cancelar sem guardar, não poderá recuperar o texto.",
    scheduled_cancel_without_saving: "Cancelar sem guardar",
    scheduled_cancel_failed:
      "Este email agendado não foi cancelado. Tente novamente.",
    scheduled_cancel_partial:
      "Alguns emails agendados não foram cancelados. Tente novamente.",
    email_snoozed: "E-mail adiado",
    email_unsnoozed: "E-mail reativado",
    failed_to_snooze:
      "Não foi possível adiar este e-mail. Tente novamente. Continua na sua caixa de entrada.",
    failed_to_unsnooze:
      "Este e-mail não regressou à sua caixa de entrada. Tente novamente.",
    conversation_moved_to_trash: "Conversa movida para o Lixo",
    conversation_archived: "Conversa arquivada",
    conversation_marked_as_spam: "Conversa marcada como spam",
    failed_to_mark_as_spam:
      "Este e-mail não foi movido para o spam. Tente novamente.",
    failed_to_snooze_conversations:
      "Não foi possível adiar estas conversas. Tente novamente.",
    marked_as_read_toast: "Marcado como lido",
    marked_as_unread_toast: "Marcado como não lido",
    email_permanently_deleted: "E-mail eliminado permanentemente",
    pinned_toast: "Fixado",
    unpinned_toast: "Desfixado",
    starred_toast: "Marcado com estrela",
    unstarred_toast: "Estrela removida",
    restored_from_trash: "Restaurado do Lixo",
    marked_as_not_spam: "Marcado como não spam",
    moved_to_inbox_toast: "Movido para a caixa de entrada",
    copied_successfully: "Copiado com sucesso",
    unlock: "Desbloquear",
    regenerate: "Regenerar",
    recipient: "Destinatário",
    sending_soon: "A enviar em breve...",
    in_x_minutes: "Em {{count}} minuto(s)",
    never: "Nunca",
    just_now: "Agora mesmo",
    active: "Ativo",
    paused: "Pausado",
    unnamed_contact: "Contacto sem nome",
    unnamed: "Sem nome",
    same_email: "Mesmo e-mail",
    same_phone: "Mesmo telefone",
    unknown: "Desconhecido",
    text_type: "Texto",
    date_type: "Data",
    number_type: "Número",
    phone_type: "Telefone",
    email_type: "E-mail",
    failed_to_fetch_contacts:
      "Os seus contactos não foram carregados. Tente novamente. Os seus contactos guardados estão seguros.",
    failed_to_delete_contact:
      "Este contacto não foi removido. Tente novamente.",
    contact_deleted: "Contacto eliminado",
    contact_saved: "Contacto guardado",
    contact_created: "Contacto criado",
    failed_to_create_contact:
      "Este contacto não foi guardado. Tente novamente.",
    failed_to_save_contact:
      "As suas alterações a este contacto não foram guardadas. Tente novamente. A versão anterior continua disponível.",
    failed_to_delete_contacts:
      "Estes contactos não foram removidos. Tente novamente.",
    failed_to_update_favorites:
      "Os seus favoritos não foram atualizados. Tente novamente.",
    failed_to_read_file:
      "Não foi possível ler este ficheiro. Experimente outro.",
    import_failed:
      "A importação não foi concluída. Tente novamente. Os seus dados existentes não foram alterados.",
    scan_failed: "A verificação não foi concluída. Tente novamente.",
    failed_to_load_custom_fields:
      "Estes campos personalizados não foram carregados. Tente novamente.",
    failed_to_create_field:
      "Este campo personalizado não foi guardado. Tente novamente.",
    delete_custom_field_title: "Eliminar campo personalizado?",
    delete_custom_field_message:
      "Eliminar este campo também remove os respetivos valores de todos os contactos. Não é possível anular esta ação.",
    failed_to_delete_field:
      "Este campo personalizado não foi removido. Tente novamente.",
    failed_to_save_value:
      "A sua alteração não foi guardada. Tente novamente. O valor anterior mantém-se.",
    never_synced: "Nunca sincronizado",
    last_sync_successful: "Última sincronização bem-sucedida",
    last_sync_failed:
      "A última sincronização não foi concluída. O Aster tenta novamente de forma automática.",
    failed_to_forward:
      "O encaminhamento não foi enviado. Tente novamente. O seu rascunho está guardado.",
    failed_to_schedule:
      "O agendamento não foi guardado. Tente novamente. O seu rascunho está seguro.",
    sync_failed:
      "A sincronização não foi concluída. O Aster tenta novamente de forma automática. O seu correio em ambos os lados está seguro.",
    clearing: "A limpar...",
    clear: "Limpar",
    clear_all: "Limpar tudo",
    loading_more: "A carregar mais...",
    verify: "Verificar",
    add_domain: "Adicionar domínio",
    removed_from_folder: "Removido de {{folder}}",
    moved_to_folder: "Movido para {{folder}}",
    removed_label: "Etiqueta {{label}} removida",
    added_label: "Etiqueta {{label}} adicionada",
    spam_emails_permanently_deleted:
      "{{count}} e-mail(s) de spam eliminado(s) permanentemente",
    trash_emptied: "Lixo esvaziado",
    spam_empty_failed:
      "Não foi possível esvaziar o Spam. Tente novamente daqui a pouco. Nada foi removido.",
    conversations_marked_as_spam_bulk:
      "{{count}} conversa(s) marcada(s) como spam",
    conversations_restored_bulk: "{{count}} conversa(s) restaurada(s)",
    failed_to_restore_conversations:
      "Estas conversas não foram restauradas. Tente novamente.",
    conversations_snoozed_bulk: "{{count}} conversa(s) adiada(s)",
    conversations_marked_as_read_bulk:
      "{{count}} conversa(s) marcada(s) como lida(s)",
    conversations_marked_as_unread_bulk:
      "{{count}} conversa(s) marcada(s) como não lida(s)",
    conversations_removed_from_folder:
      "{{count}} conversa(s) removida(s) de {{folder}}",
    conversations_moved_to_folder:
      "{{count}} conversa(s) movida(s) para {{folder}}",
    conversations_removed_label:
      "{{count}} conversa(s): etiqueta {{label}} removida",
    conversations_added_label:
      "{{count}} conversa(s): etiqueta {{label}} adicionada",
    already_in_folder: "Já está em {{folder}}",
    cannot_move_from_view:
      "Não é possível mover mensagens a partir desta vista.",
    already_has_label: "Já tem a etiqueta {{label}}",
    contact_details: "Detalhes do contacto",
    history: "Histórico",
    all_mail: "Todo o correio",
    import_contacts: "Importar contactos",
    import_contacts_short: "Importar",
    import_choose_file_desc:
      "Escolha um ficheiro a partir do qual importar contactos. Formatos suportados: vCard (.vcf) e CSV.",
    click_to_select_file: "Clique para selecionar um ficheiro",
    or_drag_and_drop: "ou arraste e largue",
    map_csv_columns: "Mapear colunas do CSV para campos de contacto:",
    import_complete: "Importação concluída",
    contacts_imported_desc: "Os seus contactos foram importados",
    importing: "A importar...",
    imported: "Importado",
    skipped: "Ignorado",
    failed: "Falhou",
    disable: "Desativar",
    sync: "Sincronizar",
    unknown_time: "hora desconhecida",
    relationship: "Relação",
    no_contact_selected: "Nenhum contacto selecionado",
    select_contact_hint:
      "Selecione um contacto da lista para ver os respetivos detalhes",
    export_all: "Exportar tudo",
    no_contacts: "Nenhum contacto",
    failed_to_load_contacts: "Os contactos não foram carregados.",
    mass_email_limited:
      "Apenas os primeiros {{count}} endereços foram adicionados.",
    add_contacts_hint: "Adicione contactos para começar",
    add_contact: "Adicionar contacto",
    file_too_large: "O ficheiro tem de ter menos de {{size}}",
    delete_failed: "Este item não foi removido. Tente novamente.",
    download_failed: "Esta transferência não foi concluída. Tente novamente.",
    download_complete: "Transferência concluída",
    downloaded_file: "{{file_name}} transferido",
    open_file: "Abrir",
    show_in_folder: "Mostrar na pasta",
    show_in_finder: "Mostrar no Finder",
    download_open_failed:
      "Não foi possível abrir este ficheiro. Pode ter sido movido ou eliminado.",
    download_reveal_failed:
      "Não foi possível mostrar este ficheiro. Pode ter sido movido ou eliminado.",
    attachment_locked:
      "Não é possível abrir este anexo porque a respetiva chave de encriptação não está disponível neste dispositivo.",
    attachment_content_mismatch:
      "Este anexo não corresponde à mensagem com que chegou, pelo que não foi aberto.",
    attach_public_key: "Anexar chave pública",
    no_public_key_for_address:
      "Não existe uma chave pública para este endereço",
    public_key_not_attached:
      "A sua chave pública não está disponível para este endereço, pelo que não foi anexada",
    scheduled_no_public_key:
      "Os e-mails agendados não incluem a sua chave pública",
    scheduled_no_priority: "Os e-mails agendados não incluem prioridade",
    scheduled_no_attachments:
      "Os e-mails agendados ainda não podem incluir anexos. Envie agora ou remova os ficheiros para agendar.",
    scheduled_connected_account:
      "O envio agendado não está disponível para contas ligadas. Envie esta mensagem agora ou escolha um endereço Aster.",
    connected_account_no_protection:
      "As contas ligadas não podem enviar e-mails encriptados, protegidos por palavra-passe ou com expiração. Para enviar esta mensagem, escolha um endereço Aster ou desative estas opções.",
    message_expiry_passed:
      "A hora de expiração desta mensagem já passou. Escolha uma nova hora ou remova-a e envie novamente.",
    draft_options_need_upgrade:
      "O seu plano não inclui a expiração ou a palavra-passe definidas neste rascunho. Antes de enviar, atualize o plano ou remova essas opções.",
    reply_password_unsupported:
      "As respostas rápidas não suportam palavra-passe na mensagem. Para manter a palavra-passe, abra esta resposta em Rascunhos. Para a enviar aqui, remova a palavra-passe.",
    message_changed_before_send:
      "A sua mensagem mudou antes do envio e não foi enviada. Reveja-a e tente novamente.",
    quick_reply_options_unsupported:
      "As respostas rápidas não suportam palavra-passe nem expiração na mensagem. Para as manter, abra esta resposta em Rascunhos e envie-a a partir daí.",
    quick_reply_schedule_unsupported:
      "As respostas rápidas não podem ser agendadas. Para manter a hora agendada, abra esta resposta em Rascunhos e envie-a a partir daí.",
    draft_options_missing:
      "A palavra-passe ou a expiração deste rascunho já não está definida. O rascunho foi alterado noutro dispositivo ou numa versão mais antiga da aplicação. Verifique estas opções antes de enviar.",
    draft_options_send_title: "Enviar sem estas opções?",
    draft_options_send_both:
      "Este rascunho foi guardado com uma palavra-passe e uma data de expiração, mas não estão nesta cópia. Para as manter, cancele e defina-as novamente.",
    draft_options_send_password:
      "Este rascunho foi guardado com uma palavra-passe, mas não está nesta cópia. Para a manter, cancele e defina-a novamente.",
    draft_options_send_expiry:
      "Este rascunho foi guardado com uma data de expiração, mas não está nesta cópia. Para a manter, cancele e defina-a novamente.",
    draft_options_send_confirm: "Enviar sem opções",
    draft_files_missing:
      "Não foi possível carregar ou guardar alguns ficheiros deste rascunho. Antes de enviar, verifique se os ficheiros de que precisa estão anexados.",
    draft_files_missing_named:
      "Não foi possível carregar ou guardar estes ficheiros: {{names}}. Antes de enviar, verifique se os ficheiros de que precisa estão anexados.",
    draft_files_missing_count:
      "Número de ficheiros que não foi possível carregar ou guardar: {{count}}. Antes de enviar, verifique se os ficheiros de que precisa estão anexados.",
    draft_files_send_title: "Enviar sem os ficheiros em falta?",
    draft_files_options_send_title: "Enviar sem estas opções e ficheiros?",
    draft_files_send_confirm: "Enviar sem eles",
    draft_origin_notice: "O Aster Mail não consegue confirmar que escreveu este rascunho. Antes de o enviar, verifique os destinatários, a mensagem e os ficheiros.",
    draft_origin_send_title: "Enviar este rascunho?",
    draft_origin_send_message: "O Aster Mail não consegue confirmar que escreveu este rascunho. Envie-o apenas se reconhecer a mensagem e todos os endereços indicados aqui.",
    draft_origin_send_confirm: "Enviar rascunho",
    draft_origin_label: "Não confirmado",
    scheduled_no_expiry:
      "Os e-mails agendados ainda não suportam expiração. Envie agora ou remova a expiração para agendar.",
    scheduled_too_far_ahead:
      "Os emails agendados podem ser enviados com, no máximo, 28 dias de antecedência. Escolha uma hora anterior.",
    scheduled_requires_encryption:
      "Tem a encriptação obrigatória ativada, e os emails agendados para endereços externos não são encriptados ponto a ponto. Envie esta mensagem agora ou desative a encriptação obrigatória nas Definições.",
    scheduled_no_pgp:
      "Os emails agendados para endereços externos ainda não podem usar encriptação PGP. Envie esta mensagem agora para a encriptar.",
    expiry_no_pgp:
      "Os emails com expiração para endereços externos não podem usar encriptação PGP. Para encriptar esta mensagem com PGP, remova a expiração.",
    offline_password_protected_unavailable:
      "Não pode colocar em fila emails protegidos por palavra-passe enquanto está offline. Quando voltar a estar ligado, envie a mensagem.",
    offline_settings_unavailable:
      "Não foi possível carregar as suas definições, por isso a mensagem não foi enviada. Quando voltar a estar ligado, tente novamente.",
    cannot_send_key_changed_offline:
      "A chave de encriptação de um destinatário mudou enquanto esta mensagem aguardava envio, por isso não foi enviada.",
    failed_to_merge_contacts:
      "A combinação não foi concluída. Tente novamente. Os seus contactos originais não foram alterados.",
    enter_valid_emails: "Introduza endereços de e-mail válidos",
    enter_contact_details: "Introduza os detalhes do contacto",
    select_valid_image: "Selecione uma imagem JPEG, PNG, WebP ou GIF",
    image_too_large:
      "Esta imagem excede o limite de 10 MB. Utilize uma imagem mais pequena ou uma versão comprimida.",
    failed_to_upload_photo: "Esta foto não foi carregada. Tente novamente.",
    contact_photo: "Foto do contacto",
    failed_to_delete_account:
      "Não foi possível eliminar a sua conta. Tente novamente.",
    no_emails_older_than_30_days: "Nenhum e-mail com mais de 30 dias",
    no_newsletters_found: "Nenhuma newsletter encontrada para arquivar",
    newsletters_archived: "{{count}} newsletter(s) arquivada(s)",
    reported_as_phishing: "Denunciado como phishing",
    pinned_to_top: "Fixado no topo",
    emails_snoozed_until: "{{count}} e-mail(s) adiado(s) até {{time}}",
    emails_from_senders_archived: "{{count}} e-mails de {{senders}} arquivados",
    emails_from_senders_deleted: "{{count}} e-mails de {{senders}} eliminados",
    emails_added_to_folder: "{{count}} e-mail(s) adicionado(s) a {{folder}}",
    failed_to_snooze_emails:
      "Não foi possível adiar estes e-mails. Tente novamente. Continuam na sua caixa de entrada.",
    failed_to_copy: "Nada foi copiado. Tente novamente.",
    error_copied_to_clipboard: "Erro copiado para a área de transferência",
    failed_to_update_contact:
      "As alterações ao contacto não foram guardadas. Tente novamente. A versão anterior continua disponível.",
    failed_to_block_sender:
      "Não foi possível bloquear este remetente. Tente novamente.",
    failed_to_rename_folder:
      "Esta pasta não foi renomeada. Tente novamente. A pasta e os respetivos e-mails não foram alterados.",
    failed_to_change_folder_color:
      "A cor da pasta não foi atualizada. Tente novamente.",
    failed_to_delete_folder:
      "Esta pasta não foi removida. Tente novamente. Os e-mails que contém estão seguros.",
    failed_to_move_folder: "Esta pasta não foi movida. Tente novamente.",
    failed_to_update_folder_encryption:
      "A definição de bloqueio da pasta não foi alterada. Tente novamente. A pasta mantém-se como estava.",
    failed_to_rename_label: "Esta etiqueta não foi renomeada. Tente novamente.",
    failed_to_change_label_color:
      "A cor da etiqueta não foi atualizada. Tente novamente.",
    failed_to_change_label_icon:
      "O ícone da etiqueta não foi atualizado. Tente novamente.",
    failed_to_delete_label:
      "Esta etiqueta não foi removida. Tente novamente. Os seus e-mails não foram afetados.",
    failed_to_create_label: "Esta etiqueta não foi guardada. Tente novamente.",
    failed_to_create_folder_error:
      "Esta pasta não foi guardada. Tente novamente.",
    folder_plan_limit_reached:
      "Atingiu o limite de pastas do seu plano atual. Atualize o plano para criar mais pastas.",
    authenticate_to_send: "Autentique-se para enviar e-mail",
    send_authentication_failed:
      "A autenticação não foi concluída, pelo que este e-mail não foi enviado.",
    failed_to_send_reply:
      "Esta resposta não foi enviada. Tente novamente. O seu rascunho está guardado.",
    failed_to_delete_draft: "Este rascunho não foi removido. Tente novamente.",
    failed_to_update_rule:
      "Esta regra não foi guardada. Tente novamente. A versão anterior continua ativa.",
    failed_to_send_verification:
      "Não foi possível enviar o e-mail de verificação. Tente novamente daqui a pouco.",
    failed_to_load_email: "Este e-mail não carregou.",
    failed_to_decrypt_email:
      "Não foi possível abrir este e-mail neste dispositivo. Atualize a página. Se continuar a falhar, termine sessão e inicie sessão novamente.",
    failed_to_disable_2fa:
      "Não foi possível desativar a autenticação de dois fatores. Tente novamente. A sua conta continua protegida.",
    removed_from_contacts: "Removido dos contactos",
    added_to_contacts: "Adicionado aos contactos",
    senders_emails_count: "{{senders}} ({{emails}})",
    no_read_emails_to_archive: "Nenhum e-mail lido para arquivar",
    no_unread_emails: "Nenhum e-mail não lido",
    email_copied: "E-mail copiado",
    message_id_copied: "ID da mensagem copiado",
    draft_deleted: "Rascunho eliminado permanentemente",
    no_recipients: "Sem destinatários",
    sync_complete: "Sincronização concluída",
    sync_timeout:
      "A sincronização está a demorar mais do que o esperado e pode ainda estar a correr.",
    session_expired_login: "Esta sessão terminou. Inicie sessão novamente para sua segurança.",
    session_expired_refresh:
      "A sua sessão terminou. Atualize a página para iniciar sessão novamente. Os seus dados estão seguros.",
    no_vault_available:
      "As suas chaves privadas não estão carregadas neste dispositivo. Para as desbloquear, inicie sessão novamente. As suas chaves no servidor permanecem intactas.",
    offline_action_queued:
      "Está offline. Esta ação está em fila e é concluída quando voltar a ligar-se.",
    failed_to_update: "Esta alteração não foi guardada. Tente novamente.",
    failed_to_fetch_tags:
      "As suas etiquetas não foram carregadas. Tente novamente.",
    failed_to_fetch_folders:
      "As suas pastas não foram carregadas. Tente novamente.",
    failed_to_unlock_folder:
      "Não foi possível desbloquear esta pasta. Verifique a sua palavra-passe e tente novamente. O conteúdo da pasta está seguro.",
    incorrect_password:
      "Palavra-passe incorreta. Tente novamente. A sua conta não está bloqueada.",
    folder_no_password_protection:
      "Esta pasta não tem palavra-passe neste momento, pelo que não há nada a alterar.",
    password_already_set:
      "Esta pasta já tem uma palavra-passe. Utilize Alterar palavra-passe para a atualizar.",
    folder_must_be_unlocked:
      "Desbloqueie primeiro a pasta para alterar esta definição.",
    cannot_remove_vault_password:
      "A sua pasta Cofre precisa sempre da sua própria palavra-passe e esta proteção não pode ser removida.",
    failed_to_load_snoozed_emails:
      "Os seus e-mails adiados não foram carregados. Tente novamente. Estão seguros no servidor.",
    unexpected_error: "Algo correu mal. Tente novamente.",
    failed_to_load_drafts:
      "Os seus rascunhos não foram carregados. Tente novamente. Os seus rascunhos guardados estão seguros.",
    failed_to_load_scheduled_emails:
      "Os seus e-mails agendados não foram carregados. Tente novamente. Continuam agendados para envio.",
    value_too_long:
      "Este valor excede o limite de comprimento. Utilize um valor mais curto.",
    please_enter_valid_domain:
      "Este domínio não é válido. Introduza um domínio como example.com.",
    please_enter_valid_email:
      "Este endereço de e-mail não é válido. Introduza um endereço como nome@example.com.",
    email_local_part_too_long:
      "A parte antes do @ é demasiado longa. Utilize um endereço mais curto.",
    forwarding_rule_updated: "Regra de encaminhamento atualizada",
    forwarding_rule_created: "Regra de encaminhamento criada",
    email_sent_via_external: "E-mail enviado através de uma conta externa.",
    encryption_keys_rotated: "Chaves de encriptação renovadas",
    failed_to_retrieve_key:
      "Não foi possível obter a sua chave atual do servidor. Tente novamente.",
    sending: "A enviar...",
    in_one_minute: "Em 1 min",
    marketing: "Publicidade",
    operation: "Operação",
    folder_label: "Pasta",
    please_enter_valid_url:
      "Este endereço web não é válido. Introduza uma ligação completa como https://example.com.",
    contact_import_hint:
      "Basta um nome de empresa ou um número de telefone. Pode rever cada contacto antes de importar.",
    contact_import_auto: "Automático",
    contact_import_skips:
      "Não foram reconhecidos dados de contacto nos registos {{records}}. Verifique os campos ou adicione uma empresa ou um número de telefone.",
    csv_file_empty: "Este CSV não tem linhas. Experimente outro ficheiro.",
    label_name_cannot_be_empty: "Introduza um nome para esta etiqueta.",
    folder_name_cannot_be_empty: "Introduza um nome para esta pasta.",
    please_enter_password: "Introduza a sua palavra-passe para continuar.",
    rotation_failed:
      "A atualização das chaves não foi concluída. Verifique a sua palavra-passe e tente novamente. As suas chaves antigas continuam a funcionar e os seus dados estão seguros.",
    delete_account_error:
      "Não foi possível eliminar a sua conta. Tente novamente daqui a pouco. Se o problema persistir, contacte hello@aster.me.",
    encryption_vault_not_available:
      "As suas chaves privadas estão bloqueadas neste dispositivo. Para as desbloquear, inicie sessão novamente. As suas chaves no servidor não foram alteradas.",
    email_data_missing:
      "Não foi possível carregar o conteúdo deste e-mail. Abra-o novamente a partir da caixa de entrada. A sua caixa de entrada não foi alterada.",
    message_temporarily_unavailable:
      "Esta mensagem está temporariamente indisponível. Tente novamente dentro de momentos.",
    show_older_messages: "Mostrar mensagens mais antigas",
    attachment_temporarily_unavailable:
      "Este anexo está temporariamente indisponível. Tente novamente dentro de momentos.",
    unavailable_try_again: "Tentar novamente",
    later: "Mais tarde",
    welcome_to_aster: "Bem-vindo ao Aster Mail",
    purchase_thank_you:
      "Obrigado pela sua compra. A sua subscrição está ativa.",
    view_billing_settings: "Ver definições de faturação",
    welcome_description:
      "Esta visita guiada demora cerca de um minuto e mostra quatro funcionalidades que o ajudam a começar.",
    organize_with_folders: "Organize com pastas",
    organize_folders_description:
      "Arraste uma mensagem para uma pasta para a guardar lá, ou selecione várias e mova-as em conjunto. Para adicionar uma pasta, clique no + junto a Pastas.",
    customize_settings_description:
      "Em Definições, pode adicionar um alias, ligar um domínio personalizado e ativar a autenticação de dois fatores.",
    youre_ready: "Tudo pronto",
    youre_ready_description:
      "O seu correio é guardado encriptado e as chaves são só suas. Prima ? a qualquer momento para ver todos os atalhos de teclado.",
    skip_tour: "Ignorar visita guiada",
    get_started: "Começar",
    step: "Passo",
    protected_in_transit: "Protegido em trânsito",
    encryption_available: "Encriptação disponível",
    encryption_available_desc:
      "Este destinatário tem uma chave num servidor de chaves público que o Aster não consegue verificar. Para encriptar esta mensagem ponto a ponto, clique no cadeado.",
    click_to_encrypt: "Clique para encriptar esta mensagem de ponta a ponta",
    click_to_disable_encryption:
      "Encriptado - clique para desativar nesta mensagem",
    encryption_on_click_to_turn_off:
      "A encriptação está ativada para esta mensagem. Clique para a desativar.",
    encryption_status_unknown: "Estado da encriptação indisponível",
    encryption_status_unknown_desc:
      "Não foi possível verificar as chaves deste destinatário. Tente novamente para saber se esta mensagem pode ser encriptada de ponta a ponta.",
    end_to_end_encrypted_label: "Encriptado de ponta a ponta",
    encrypted_in_transit_stored:
      "Encriptado em trânsito e armazenado encriptado.",
    encrypted_in_transit_from_aster:
      "Esta mensagem é da Aster, pelo que a Aster conhecia o seu conteúdo ao enviá-la. Está protegida em trânsito, mas não encriptada de ponta a ponta.",
    only_you_and_sender: "Apenas o próprio e o remetente podem ler isto.",
    only_you_and_sender_details_from_server:
      "Apenas o próprio e o remetente podem ler isto. O nome do remetente, os destinatários e a data provêm do servidor e não estão abrangidos pela encriptação ponto a ponto.",
    encrypted_to_you_unconfirmed_sender:
      "Esta mensagem foi encriptada com a sua chave pública. A identidade do remetente não foi confirmada.",
    only_you_can_read_contacts:
      "Só você pode ler os seus contactos. A Aster não consegue ver estes dados.",
    failed_to_send_email:
      "Este e-mail não foi enviado. Tente novamente. O seu rascunho está guardado.",
    failed_to_send_external_email:
      "Este e-mail não foi enviado através da sua conta externa associada. Tente novamente. O seu rascunho está guardado.",
    external_account_token_missing:
      "A sua conta externa associada tem de ser ligada novamente antes de poder enviar através dela. Para a ligar novamente, aceda a Definições > Importar e exportar > Contas externas.",
    failed_to_send_via_external:
      "Não foi possível enviar através da sua conta externa associada. Tente novamente. O seu rascunho está guardado.",
    offline_change_failed:
      "Não foi possível guardar uma alteração feita offline.",
    storage_key_saved_chats_pending:
      "Não foi possível mover alguns dados de chat guardados para a sua nova chave, por isso o Aster Mail ainda aceita a sua chave anterior. O Aster Mail continua a tentar.",
    storage_key_saved_items_pending:
      "Ainda não foi possível atualizar alguns itens guardados, pelo que uma chave antiga continua em utilização. É feita uma nova tentativa todos os dias.",
    storage_key_update_pending:
      "O Aster Mail não conseguiu concluir a atualização da chave que protege os seus dados guardados. As suas alterações continuam a ser guardadas e o Aster Mail continua a tentar em segundo plano.",
    offline_send_failed: "Não foi possível enviar um e-mail escrito offline.",
    offline_send_in_drafts:
      "Os e-mails para endereços externos não podem ter expiração e usar encriptação PGP ao mesmo tempo. Este e-mail voltou aos Rascunhos. Antes de o enviar, verifique a hora de expiração e a opção de encriptação.",
    offline_send_expired_in_drafts:
      "A hora de expiração deste e-mail já passou. O e-mail voltou aos Rascunhos. Antes de o enviar, escolha uma nova hora de expiração ou remova-a.",
    offline_email_queued:
      "Está offline. Este e-mail é enviado quando voltar a ligar-se.",
    failed_to_queue_offline:
      "Não foi possível colocar este e-mail em fila para envio posterior. Tente novamente. O seu rascunho está guardado.",
    password_needs_outside_recipients_only:
      "A proteção por palavra-passe só funciona quando todos os destinatários usam outro fornecedor de email. Para incluir utilizadores Aster, desative a proteção por palavra-passe ou envie-lhes uma mensagem separada.",
    failed_to_schedule_email:
      "O agendamento não foi guardado. Tente novamente. O seu rascunho está guardado.",
    failed_to_restore_draft:
      "Não foi possível restaurar este rascunho. Experimente abri-lo novamente. Os seus outros rascunhos não são afetados.",
    failed_to_undo_spam:
      "Não foi possível desfazer isso. Mova-o de volta manualmente.",
    conversation_moved_to_trash_toast: "Conversa movida para o Lixo",
    failed_to_undo_trash:
      "Não foi possível desfazer isso. Mova-o de volta manualmente.",
    message_archived: "Mensagem arquivada",
    message_moved_to_trash: "Mensagem movida para o Lixo",
    message_marked_as_spam: "Mensagem marcada como spam",
    undo_failed: "Não foi possível desfazer. Tente novamente.",
    expired: "Expirado",
    expires_in: "Expira em ",
    report_phishing: "Reportar phishing",
    suspicious: "Suspeito",
    dangerous: "Perigoso",
    click_to_edit: "Clique para editar",
    write_your_message: "Escreva a sua mensagem...",
    write_your_reply: "Escreva a sua resposta...",
    switch_to_rich_text: "Mudar para texto formatado",
    switch_to_plain_text: "Mudar para texto simples",
    plain_text_label: "Texto simples",
    font_size_label: "Tamanho do tipo de letra",
    font_family_label: "Tipo de letra",
    font_family_default: "Tipo de letra predefinido",
    font_family_monospace: "Monoespaçado",
    table_insert: "Inserir tabela",
    table_options: "Opções da tabela",
    table_rows: "Linhas",
    table_columns: "Colunas",
    table_show_borders: "Mostrar limites",
    table_insert_row_above: "Inserir linha acima",
    table_insert_row_below: "Inserir linha abaixo",
    table_insert_column_before: "Inserir coluna antes",
    table_insert_column_after: "Inserir coluna depois",
    table_delete_row: "Eliminar linha",
    table_delete_column: "Eliminar coluna",
    table_delete: "Eliminar tabela",
    table_add_row: "Adicionar uma linha",
    table_remove_row: "Remover uma linha",
    table_add_column: "Adicionar uma coluna",
    table_remove_column: "Remover uma coluna",
    table_insert_confirm: "Inserir",
    enter_url_display_text:
      "Introduza um URL e, opcionalmente, o texto a apresentar",
    emoji: "Emoji",
    recipients: "Destinatários",
    encrypted_attachment: "Anexo encriptado",
    forward_attachments_changed:
      "Alguns anexos não correspondem aos ficheiros enviados com a mensagem original e, por isso, não são incluídos nesta mensagem.",
    forward_attachments_locked:
      "Alguns anexos não têm as respetivas chaves de encriptação, pelo que não foram incluídos nesta mensagem.",
    forward_attachments_unavailable:
      "Não foi possível adicionar alguns anexos a esta mensagem.",
    image: "Imagem",
    system_email_tip: "Este é um email de sistema da Aster",
    chip_folder_tip: "Pasta: {{folder}}",
    chip_label_tip: "Etiqueta: {{label}}",
    chip_domain_tip: "Enviado para um endereço de {{domain}}",
    system: "Sistema",
    failed_to_permanently_delete:
      "Estes itens não foram removidos. Tente novamente.",
    failed_to_delete_emails:
      "Estes e-mails não foram removidos. Tente novamente.",
    failed_to_mark_as_read:
      "Estes e-mails continuam marcados como não lidos. Tente novamente.",
    failed_to_mark_as_unread:
      "Estes e-mails continuam marcados como lidos. Tente novamente.",
    n_conversations_archived: "{{ count }} conversas arquivadas",
    n_conversations_archived_one: "{{count}} conversa arquivada",
    n_conversations_archived_other: "{{count}} conversas arquivadas",
    n_conversations_moved_to_trash: "{{ count }} conversas movidas para o Lixo",
    n_conversations_moved_to_trash_one: "{{count}} conversa movida para o Lixo",
    n_conversations_moved_to_trash_other:
      "{{count}} conversas movidas para o Lixo",
    n_conversations_marked_as_spam: "{{ count }} conversas marcadas como spam",
    n_conversations_marked_as_spam_one:
      "{{ count }} conversa marcada como spam",
    external_only: "Somente externo",
    all_accounts: "Todas as contas",
    failed_to_rotate_keys:
      "A atualização das chaves não foi concluída. Tente novamente. As suas chaves antigas continuam a funcionar e os seus dados estão seguros.",
    rotation_plan_required:
      "O seu plano não inclui a rotação personalizada de chaves. Mude de plano para rodar as suas chaves.",
    rotation_keys_rejected:
      "O Aster não conseguiu aceitar as novas chaves. Recarregue a app e tente novamente.",
    rotation_server_unavailable:
      "Não foi possível contactar o Aster. Verifique a ligação e tente novamente.",
    rotation_key_generation_failed:
      "O seu dispositivo não conseguiu criar as novas chaves. Feche outros separadores e tente novamente.",
    rotation_identity_out_of_date:
      "A chave de identidade da sua conta está desatualizada, por isso a atualização de chaves não terminou. Atualize a app Aster nos seus dispositivos e tente novamente. Se continuar a não funcionar, contacte o suporte.",
    read: "Lido",
    or_conjunction: "ou",
    press_label: "Prima",
    anywhere_to_open_shortcuts: "em qualquer lado para abrir esta janela",
    showing_shortcuts_for: "A mostrar atalhos para",
    emoji_smileys: "Sorrisos",
    emoji_gestures: "Gestos",
    emoji_symbols: "Símbolos",
    emoji_animals: "Animais",
    emoji_food: "Comida",
    emoji_travel: "Viagem",
    emoji_objects: "Objetos",
    emoji_activities: "Atividades",
    emoji_flags: "Bandeiras",
    no_emojis_found: "Nenhum emoji encontrado",
    emoji_recent: "Usados recentemente",
    item_copied: "{{ label }} copiado",
    copied_item: "{{ label }} copiado",
    blocked_email: "{{ email }} bloqueado",
    unblocked_email: "{{ email }} desbloqueado",
    removed_from_allowlist: "{{ email }} removido da lista de permitidos",
    added_to_allowlist: "{{ email }} adicionado à lista de permitidos",
    no_content: "Sem conteúdo",
    unblocked_count_senders: "{{ count }} remetentes desbloqueados",
    unblocked_count_senders_one: "{{ count }} remetente desbloqueado",
    removed_count_from_allowlist:
      "{{ count }} removido(s) da lista de permitidos",
    failed_to_add_label: "Esta etiqueta não foi adicionada. Tente novamente.",
    failed_to_remove_label: "Esta etiqueta não foi removida. Tente novamente.",
    failed_to_move_email:
      "Este e-mail não foi movido. Tente novamente. O e-mail continua seguro onde estava.",
    failed_to_add_labels:
      "Estas etiquetas não foram adicionadas. Tente novamente.",
    failed_to_remove_labels:
      "Estas etiquetas não foram removidas. Tente novamente.",
    failed_to_copy_to_clipboard:
      "Nada foi copiado para a área de transferência. Tente novamente.",
    add_note_placeholder: "Adicionar uma nota...",
    add_private_note_placeholder: "Adicionar uma nota privada...",
    search_anything: "Pesquisar qualquer coisa...",
    add_recipient: "Adicionar destinatário",
    enter_folder_name: "Introduza o nome da pasta",
    search_labels: "Pesquisar etiquetas",
    enter_label_name: "Introduza o nome da etiqueta",
    leaving_aster_mail: "A sair do Aster Mail",
    link_dialog_title: "Abrir esta ligação?",
    unsubscribe_dialog_title: "Abrir a página de cancelamento da subscrição?",
    unsubscribe_dialog_body:
      "O remetente gere esta página. Ao abri-la, o remetente fica a saber que o seu endereço está ativo, e a página pode pedir uma confirmação antes de cancelar a subscrição.",
    unsubscribe_dialog_open: "Abrir página",
    link_dialog_body: "Esta ligação abre uma página web fora do Aster Mail.",
    link_dialog_lockdown_title: "As ligações não abrem no modo de bloqueio",
    link_dialog_lockdown_body:
      "O modo de bloqueio mantém as ligações fechadas para que o site não veja o seu endereço IP. Pode copiar o endereço em alternativa.",
    link_dialog_mail_title: "Abrir a app de email?",
    link_dialog_mail_body:
      "Esta ligação cria uma nova mensagem para este endereço na app de email do dispositivo.",
    link_dialog_blocked_title: "Não é possível abrir esta ligação",
    link_dialog_blocked_body:
      "O Aster Mail não abre este tipo de ligação porque pode executar código ou ocultar o destino.",
    link_dialog_show_full: "Mostrar endereço completo",
    link_dialog_copy: "Copiar ligação",
    link_dialog_warnings_label: "Verifique antes de abrir",
    link_dialog_warning_http:
      "Esta página web não usa uma ligação segura, por isso outras pessoas na rede podem ver ou alterar o que envia.",
    link_dialog_warning_lookalike:
      "Este endereço também pode aparecer como {{host}}. Mistura letras de alfabetos diferentes, o que o pode fazer parecer outro site.",
    link_dialog_warning_mismatch:
      "O texto da ligação mostra {{shown}}, mas a ligação abre {{site}}.",
    link_dialog_warning_ip:
      "Esta ligação usa um endereço numérico em vez do nome de um site, por isso é mais difícil saber quem gere a página.",
    link_dialog_full_address: "Endereço completo",
    unlock_aster_mail: "Desbloquear Aster Mail",
    aster_mail_locked: "O Aster Mail está bloqueado",
    merge_contacts: "Combinar contactos",
    contact_sync: "Sincronização de contactos",
    sync_confirm_title: "Sincronizar contactos",
    sync_confirm_message:
      "Tem a certeza de que pretende sincronizar os contactos do seu telemóvel com o Aster? Os novos contactos do seu dispositivo serão importados.",
    sync_button: "Sincronizar",
    server_url: "URL do servidor",
    from_label: "De:",
    to_label: "Para:",
    cc_label: "Cc:",
    bcc_label: "Bcc:",
    received_on_label: "Recebido em:",
    date_label: "Data:",
    subject_label: "Assunto:",
    send_at_label: "Enviar às:",
    received: "Recebido",
    remove_from_contacts: "Remover dos contactos",
    messages_from_sender: "Mensagens deste remetente",
    app_lock: "Bloqueio da aplicação",
    app_locked: "O Aster Mail está bloqueado",
    wrong_pin: "PIN incorreto",
    app_lock_locked_out: "Demasiadas tentativas incorretas",
    app_lock_server_unreachable:
      "O Aster Mail não consegue verificar o seu PIN neste momento. Verifique a ligação ou desbloqueie com a palavra-passe.",
    app_lock_unlock_with_password: "Desbloquear com palavra-passe",
    app_lock_use_pin: "Usar PIN",
    app_lock_enter_password: "Introduza a palavra-passe",
    app_lock_wrong_password: "Palavra-passe incorreta. Tente novamente.",
    app_lock_try_again_later:
      "Demasiadas tentativas. Aguarde um momento e tente novamente.",
    app_lock_pin_reset:
      "O bloqueio da app foi desativado neste dispositivo. Se lhe for pedido para iniciar sessão, use a palavra-passe e depois defina um novo PIN nas Definições.",
    app_lock_attempts_remaining: "Restam {{count}} tentativas",
    app_lock_try_again_in: "Tente novamente em {{s}}s",
    duress_confirm_title: "Tem a certeza?",
    duress_confirm_subtitle: "Apagar dados locais",
    duress_confirm_desc:
      "Isto apaga deste dispositivo todos os e-mails, chaves e dados de sessão armazenados localmente e termina a sua sessão.",
    duress_confirm_detail:
      "A sua conta e os seus dados encriptados continuam seguros nos servidores da Aster. Pode iniciar sessão novamente a qualquer momento para restaurar o acesso.",
    duress_confirm_proceed: "Apagar dados locais",
    push_notifications: "Notificações push",
    enabled: "Ativado",
    haptic_feedback: "Resposta tátil",
    offline_queue: "Fila offline",
    pending_actions: "Ações pendentes",
    create_new_label: "Criar nova etiqueta",
    subtotal: "Subtotal",
    shipping: "Portes",
    tax: "Imposto",
    discount: "Desconto",
    copy_source: "Copiar código-fonte",
    forwarded_message: "Mensagem encaminhada",
    forwarded_message_header: "---------- Mensagem encaminhada ---------",
    display_name_example: "João Silva",
    blocked_content_count: "Conteúdo bloqueado ({{count}})",
    pick_snooze_time: "Escolher hora de adiamento",
    time_label: "Hora:",
    select_date: "Selecionar data",
    choose_specific_expiration: "Escolher uma expiração específica",
    choose_specific_time: "Escolher uma hora específica",
    to_me: "para mim",
    decrypting: "A desencriptar...",
    tracking_pixels: "píxeis de rastreio",
    fonts: "tipos de letra",
    stylesheets: "folhas de estilo",
    font: "Tipo de letra",
    stylesheet: "Folha de estilo",
    tracking_pixel: "Píxel de rastreio",
    image_blocked: "Imagem bloqueada",
    tracking_pixel_blocked: "Píxel de rastreio bloqueado",
    tracking_pixels_count: "{{count}} píxeis de rastreio",
    tracking_pixels_count_one: "{{count}} píxel de rastreio",
    me: "Eu",
    notification_banner_message:
      "Ative as notificações no computador para receber alertas de novos e-mails",
    notification_banner_allow: "Permitir",
    subscriptions: "Subscrições",
    unsubscribed_count: "Cancelados ({{count}})",
    one_click_unsubscribe:
      "Cancelamento da subscrição com um clique disponível",
    no_unsubscribed_senders: "Ainda não há remetentes com subscrição cancelada",
    total: "Total",
    learn_more: "Saiba mais",
    buy_more_storage: "Comprar mais armazenamento",
    save_failed:
      "As suas alterações não foram guardadas. Verifique a ligação e tente novamente. A versão anterior continua disponível.",
    block: "Bloquear",
    state_province: "Estado / Província",
    message_end_to_end_encrypted:
      "Esta mensagem está encriptada de ponta a ponta.",
    files_end_to_end_encrypted:
      "Estes ficheiros estão encriptados de ponta a ponta.",
    duplicate_send_blocked:
      "Esta mensagem acabou de ser enviada. Verifique a pasta Enviados antes de a enviar novamente.",
    empty_body_error:
      "Adicione um assunto ou texto à mensagem antes de enviar.",
    subject_too_long:
      "O seu assunto excede o limite de 998 caracteres. Utilize um assunto mais curto.",
    notification_banner_no_thanks: "Não, obrigado",
    locked_data_banner_message:
      "Alguns dos seus dados encriptados mais antigos estão bloqueados.",
    locked_data_banner_action: "Recuperar dados",
    locked_data_banner_dismiss: "Dispensar",
    saved_contact_keys_title:
      "O Aster Mail não consegue abrir as suas chaves de contacto guardadas",
    saved_contact_keys_body:
      "As chaves guardadas dos seus contactos ainda estão neste dispositivo, mas este início de sessão não as consegue abrir. Até serem abertas, nenhum contacto aparece como verificado e não pode enviar mensagens a contactos Aster.",
    saved_contact_keys_start_over_note:
      "Se recomeçar, as chaves guardadas são eliminadas deste dispositivo e tem de verificar novamente os seus contactos.",
    saved_contact_keys_keep: "Manter as chaves",
    saved_contact_keys_start_over: "Recomeçar",
    saved_contact_keys_account: "Estas chaves guardadas pertencem a {{email}}.",
    saved_contact_keys_retry_note:
      "Se mantiver as chaves, o Aster Mail tenta novamente na próxima vez que o abrir.",
    saved_contact_keys_not_you_note:
      "Se não redefiniu a sua palavra-passe, mantenha as chaves guardadas. Terminar a sessão nesta conta elimina-as deste dispositivo.",
    saved_contact_keys_remove_note:
      "Para deixar de usar estas chaves, remova esta conta deste dispositivo. Ao remover a conta, as chaves guardadas são eliminadas.",
    external_account_health_banner_reauth:
      "{{email}} deixou de sincronizar. Inicie sessão novamente para retomar.",
    external_account_health_banner_failing:
      "{{email}} não sincroniza há mais de um dia.",
    external_account_health_banner_multiple:
      "Algumas contas externas deixaram de sincronizar.",
    external_account_health_banner_action: "Rever",
    external_account_health_banner_dismiss: "Dispensar",
    locked_mail_after_reset:
      "Este e-mail foi encriptado com as chaves que tinha antes de repor a palavra-passe. Para o ler, recupere os seus dados antigos com a palavra-passe antiga ou um código de recuperação antigo.",
    recover_data_title: "Recuperar dados",
    recover_data_description:
      "Para desbloquear dados anteriores a uma alteração ou reposição da palavra-passe, introduza a palavra-passe que utilizava nessa altura.",
    recover_data_button: "Recuperar",
    recover_data_success: "Os seus dados mais antigos foram desbloqueados.",
    recover_data_no_match:
      "Essa palavra-passe não desbloqueou nenhum dado. Experimente outra palavra-passe anterior.",
    recover_data_current_password:
      "Essa é a sua palavra-passe atual. Introduza uma palavra-passe que usava antes da última alteração da palavra-passe.",
    recover_data_unrecoverable_note:
      "A recuperação só funciona para dados bloqueados por uma alteração ou reposição da palavra-passe. Se nunca alterou nem repôs a sua palavra-passe, os itens bloqueados não podem ser recuperados e pode pedir ao remetente que os envie novamente.",
    recover_data_code_description:
      "Para desbloquear correio anterior a uma reposição da palavra-passe, introduza um dos códigos de recuperação que guardou antes da reposição.",
    recover_data_code_no_match:
      "Esse código não desbloqueou nenhum dado. Introduza um código que guardou antes da reposição.",
    recover_data_partial:
      "Parte do seu correio anterior está desbloqueada. Para desbloquear o resto, introduza a sua palavra-passe anterior.",
    recover_data_password_partial:
      "Parte dos seus dados antigos está desbloqueada. Para desbloquear o resto, experimente outra palavra-passe anterior, um código de recuperação ou um ficheiro de chave.",
    recover_data_rate_limited:
      "Demasiadas tentativas. Aguarde 30 minutos e tente novamente.",
    recover_data_failed:
      "Não foi possível desbloquear alguns dados. Verifique a sua ligação e tente novamente.",
    recover_data_key_file_label: "Ficheiro de chave",
    recover_data_key_file_description:
      "Para desbloquear emails antigos com uma chave privada que exportou do Aster, escolha o ficheiro .asc. Para desbloquear também emails encriptados com PGP, introduza a palavra-passe que a sua conta tinha quando exportou a chave.",
    recover_data_choose_file: "Escolher ficheiro",
    recover_data_key_file_password: "Palavra-passe na exportação (opcional)",
    recover_data_key_file_invalid:
      "Este ficheiro não é uma chave privada exportada. Escolha o ficheiro .asc que transferiu do Aster.",
    recover_data_key_file_wrong_password:
      "Essa palavra-passe não desbloqueia este ficheiro de chave. Introduza a palavra-passe que a sua conta tinha quando exportou a chave.",
    recover_data_key_file_already: "Esta chave já está na sua conta.",
    recover_data_key_file_success: "O seu ficheiro de chave foi importado.",
    recover_data_key_file_success_locked:
      "O seu ficheiro de chave foi importado. Para desbloquear também emails encriptados com PGP, importe-o novamente com a palavra-passe que a sua conta tinha quando exportou a chave.",
    payment_past_due_message:
      "O seu último pagamento não foi processado. Atualize o seu método de pagamento para manter o seu plano.",
    payment_past_due_message_days:
      "O seu último pagamento não foi processado. Atualize o seu método de pagamento no prazo de {{days}} dias para manter o seu plano.",
    payment_past_due_action: "Atualizar pagamento",
    pay_now: "Pagar agora",
    payment_past_due_pay_message:
      "O seu último pagamento não foi concluído. Pague agora para manter o {{plan}}.",
    payment_past_due_pay_message_days:
      "O seu último pagamento não foi concluído. Pague dentro de {{days}} dias para manter o {{plan}}.",
    ghost_label: "Fantasma",
    ghost_mode_tooltip:
      "Enviado através do Modo Fantasma. O seu endereço real foi ocultado.",
    bounced_label: "Devolvido",
    failed_label: "Falhou",
    scheduled_label: "Agendado",
    error_label: "Erro",
    message_source: "Código-fonte da mensagem",
    message_not_found: "Mensagem não encontrada",
    reply_label: "Responder",
    forward_label: "Encaminhar",
    carbon_copy: "Cópia",
    blind_carbon_copy: "Cópia oculta",
    terms_of_service: "Termos de serviço",
    privacy_policy: "Política de privacidade",
    invite_encrypted_email:
      "Convide amigos para experimentar o e-mail encriptado",
    password_set: "Palavra-passe definida",
    sending_as: "A enviar como",
    auto_expire_after: "Expirar automaticamente após",
    n_days: "{{count}} dias",
    change_password_label: "Alterar palavra-passe",
    set_password_label: "Definir palavra-passe",
    require_password_expiry:
      "Exigir palavra-passe para ver este e-mail depois de expirar.",
    enter_password_optional: "Introduza a palavra-passe (opcional)",
    developer_label: "Programador",
    developer_mode_enabled: "Modo de programador ativado",
    developer_mode_disabled: "Modo de programador desativado",
    taps_to_developer_mode: "{{count}} toque(s) para o modo de programador",
    service_workers_unregistered: "Service workers removidos",
    disable_developer_mode: "Desativar modo de programador",
    storage_keys: "Chaves de armazenamento",
    no_contacts_found_device: "Nenhum contacto encontrado no dispositivo",
    no_new_contacts_imported: "Nenhum contacto novo importado",
    sender_blocked: "Remetente bloqueado",
    snooze_label: "Adiar",
    linkedin: "LinkedIn",
    twitter_x: "Twitter/X",
    github: "GitHub",
    social_links: "Redes sociais",
    attachments_label: "Anexos",
    custom_fields_label: "Campos personalizados",
    contact_1: "Contacto 1",
    contact_2: "Contacto 2",
    phone_colon: "Telefone:",
    address_colon: "Morada:",
    icon_label: "Ícone",
    color_label: "Cor",
    icon_optional: "Ícone (opcional)",
    label_preview: "Pré-visualização da etiqueta",
    verify_setup: "Verificar configuração",
    share_aster_mail_label: "Partilhar o Aster Mail",
    more_actions: "Mais ações",
    compose_email_label: "Compor e-mail",
    open_menu_label: "Abrir menu",
    edit_contact: "Editar contacto",
    new_contact: "Novo contacto",
    contact_needs_identity: "Adicione um nome, e-mail ou número de telefone",
    empty: "Vazio",
    files_protected_in_transit:
      "Estes ficheiros foram protegidos e encriptados em trânsito.",
    file_unverified_desc:
      "O Aster não consegue confirmar que este ficheiro não mudou desde a importação.",
    files_outside_encrypted_label: "Fora da mensagem encriptada",
    files_outside_encrypted:
      "Estes ficheiros não fazem parte da mensagem encriptada. Abra-os apenas se confiar no remetente.",
    create_subfolder: "Criar subpasta",
    mute_notifications: "Silenciar notificações",
    unmute_notifications: "Reativar notificações",
    notifications_muted: "Notificações silenciadas",
    remove_lock: "Remover bloqueio",
    lock: "Bloquear",
    folder_password_settings: "Definições da palavra-passe",
    lock_all_folders: "Bloquear todas as pastas protegidas",
    lock_all_folders_description:
      "Bloqueia todas as pastas protegidas que estão desbloqueadas",
    folder_locked_notice: "Pasta bloqueada",
    folders_locked_notice: "Pastas protegidas bloqueadas",
    change_color: "Alterar cor",
    delete_folder: "Eliminar pasta",
    edit_reschedule: "Editar e reagendar",
    reschedule: "Reagendar",
    send_time_updated: "Hora de envio atualizada",
    cancel_scheduled: "Cancelar agendamento",
    unlock_folder: "Desbloquear pasta",
    lock_folder: "Bloquear pasta",
    extra_protection_layer: "Palavra-passe da pasta",
    rename_folder: "Renomear pasta",
    rename_folder_description: "Introduza um novo nome para esta pasta",
    folder_name: "Nome da pasta",
    move_folder: "Mover pasta",
    move_folder_description: "Escolha uma nova pasta superior para esta pasta",
    select_parent_folder: "Selecionar pasta superior",
    top_level_no_parent: "Nível superior (sem pasta superior)",
    parent_folder: "Pasta superior",
    create_sublabel: "Criar subetiqueta",
    move_label: "Mover etiqueta",
    move_label_description:
      "Escolha uma nova etiqueta superior para esta etiqueta",
    select_parent_label: "Selecionar etiqueta superior",
    parent_label: "Etiqueta superior",
    no_parent_label: "Nível superior (sem etiqueta superior)",
    failed_to_move_label: "Esta etiqueta não foi movida. Tente novamente.",
    label_delete_keeps_sublabels:
      "As subetiquetas não são eliminadas. Sobem um nível.",
    move_up: "Mover para cima",
    hide_from_sidebar: "Ocultar da barra lateral",
    show_in_sidebar: "Mostrar na barra lateral",
    hidden_from_sidebar: "Oculto da barra lateral",
    alias_hidden_from_sidebar_toast: "Alias ocultado da barra lateral",
    alias_shown_in_sidebar_toast: "Alias mostrado na barra lateral",
    aliases_all_hidden_from_sidebar:
      "Todos os seus alias estão ocultos da barra lateral.",
    labels_sorted_a_to_z: "Etiquetas ordenadas de A a Z",
    move_down: "Mover para baixo",
    sort_a_to_z: "Ordenar de A a Z",
    folders_sorted_a_to_z: "Pastas ordenadas de A a Z",
    move_to: "Mover para",
    change_folder_color: "Alterar cor da pasta",
    select_a_color: "Selecione uma cor",
    delete_folder_subfolders:
      " As subpastas serão movidas para o nível superior.",
    delete_folder_confirm: "Tem a certeza de que pretende eliminar a pasta",
    collapse_all: "Recolher tudo",
    expand_all: "Expandir tudo",
    unsubscribed_successfully: "Subscrição cancelada com sucesso",
    one_click_unsubscribe_available:
      "Cancelamento da subscrição com um clique disponível",
    email_unsubscribe_available:
      "Cancelamento da subscrição por e-mail disponível",
    unsubscribe_link_available:
      "Ligação de cancelamento da subscrição disponível",
    folder_name_too_long:
      "Os nomes de pastas estão limitados a {{max}} caracteres. Utilize um nome mais curto.",
    folder_already_exists:
      "Já tem uma pasta com este nome. Escolha outro nome.",
    label_name_too_long:
      "Os nomes de etiquetas estão limitados a {{max}} caracteres. Utilize um nome mais curto.",
    label_already_exists:
      "Já tem uma etiqueta com este nome. Escolha outro nome.",
    saved_at_time: "Guardado às {{ time }}",
    saved_on_date: "Guardado em {{ date }}",
    now: "Agora",
    hide_notes: "Ocultar notas",
    sender_note_load_failed: "A nota não foi carregada.",
    sender_note_save_failed: "A nota não foi guardada.",
    try_again: "Tentar novamente",
    view_status: "Ver estado",
    error_details: "Detalhes do erro",
    unable_to_display_email:
      "Não é possível mostrar este e-mail neste momento.",
    unable_to_load_composer: "O editor não carregou.",
    enter_field_value: "Introduza {{field}}...",
    no_matching_labels: "Nenhuma etiqueta correspondente",
    confirm_delete_label: "Tem a certeza de que pretende eliminar a etiqueta",
    add_another_email_count: "Adicionar outro e-mail ({{current}}/{{max}})",
    n_messages_count: "{{count}} mensagens",
    n_messages_count_one: "{{count}} mensagem",
    n_messages_count_other: "{{count}} mensagens",
    unable_to_decrypt: "Não foi possível abrir esta mensagem",
    decrypt_session_expired_message:
      "Não foi possível abrir esta mensagem neste dispositivo. Isto acontece frequentemente quando a sessão terminou. A sua mensagem e as suas chaves no servidor permanecem inalteradas.",
    decrypt_try_sign_out:
      "Para recarregar as suas chaves, termine sessão e inicie sessão novamente. Se a mensagem continuar sem abrir, contacte hello@aster.me.",
    lock_folder_description:
      "Vai precisar desta palavra-passe para abrir a pasta. O correio nela mantém a mesma encriptação do restante correio.",
    unlock_folder_description:
      "Esta ação remove a palavra-passe da pasta. O correio nela mantém a mesma encriptação.",
    lock_extra_security: "Pode remover a palavra-passe a qualquer momento.",
    delete_folder_warning:
      "Esta ação elimina a pasta e não pode ser desfeita. Os e-mails que contém permanecem na sua conta, mas deixam de estar arquivados nesta pasta.",
    unsubscribe_error_manual:
      "Não foi possível cancelar a subscrição por si. Para cancelar a subscrição no site do remetente, selecione Abrir ligação.",
    unexpected_error_refresh:
      "Algo correu mal. Atualize a página para continuar.",
    unsupported_browser: "Navegador não suportado.",
    unsupported_browser_detail: "Experimente outro navegador.",
    email_render_error:
      "Não foi possível apresentar este e-mail neste dispositivo. Experimente abri-lo novamente ou ver a origem. A sua caixa de entrada não é afetada.",
    composer_load_error:
      "O editor não carregou. Feche esta janela e abra-a novamente. O seu rascunho está guardado.",
    email_in_locked_folder:
      "Este e-mail está numa pasta que bloqueou. Desbloqueie a pasta para o abrir.",
    ghost_mode_description:
      "Responda com um alias descartável. O seu endereço real permanece oculto.",
    external_link_warning:
      "Está prestes a sair do Aster para um site externo. Abra esta ligação apenas se confiar no destino.",
    delete_contact_confirm:
      "Eliminar este contacto definitivamente? Esta ação não pode ser desfeita.",
    delete_contacts_confirm:
      "Eliminar este contacto definitivamente? Esta ação não pode ser desfeita.",
    check_out_aster_mail:
      "Conheça o Aster Mail, uma forma melhor de gerir os seus e-mails.",
    settings_disabled_suspended:
      "As definições estão desativadas enquanto a sua conta estiver suspensa. Contacte hello@aster.me para recorrer ou obter mais detalhes.",
    check_spam_folder_note:
      "Não recebeu o e-mail? Verifique a sua pasta de spam. A ligação expira em 24 horas.",
    add_contacts_quick_email_hint:
      "Adicione contactos para enviar e-mails às pessoas com quem fala frequentemente",
    allow_sender: "Adicionar à lista de permitidos",
    remove_from_allowlist_action: "Remover da lista de permitidos",
    failed_to_allow_sender:
      "Este remetente não foi adicionado à sua lista de permitidos. Tente novamente.",
    account_limit_reached:
      "Atingiu o limite de contas para esta rede. Se isto parecer errado, contacte hello@aster.me.",
    account_suspended: "A sua conta está suspensa.",
    suspended_alert: "Esta conta foi usada de uma forma que viola os {terms}.",
    suspended_alert_terms: "Termos de serviço da Aster",
    suspended_since_with_deletion:
      "Esta conta ficou indisponível em {date}. A partir de {deletion_date}, pode ser considerada para eliminação.",
    suspended_since: "Esta conta ficou indisponível em {date}.",
    suspended_reason_bulk_email:
      "Esta conta enviou e-mails em massa não solicitados.",
    suspended_reason_impersonation:
      "Esta conta foi utilizada para se fazer passar por uma pessoa ou empresa, ou para enganar outras pessoas.",
    suspended_reason_too_many_accounts:
      "Esta conta ultrapassa o número de contas que uma pessoa pode ter.",
    suspended_title: "Esta conta está suspensa",
    suspended_appeal_hint:
      "Se considera que isto é um engano, pode enviar um recurso. A Aster analisa todos os recursos e responde por e-mail.",
    suspended_download_hint:
      "Ainda pode transferir uma cópia dos seus dados. O seu correio é desencriptado apenas neste dispositivo, por isso mais ninguém pode ler a exportação.",
    suspended_download: "Transferir os seus dados",
    suspended_start_appeal: "Enviar recurso",
    suspended_limited_access:
      "Enquanto esta conta estiver suspensa, pode enviar um recurso, transferir os seus dados ou terminar sessão.",
    action_undone: "Ação desfeita",
    add_display_name_placeholder: "Adicionar nome apresentado",
    adding_file_would_exceed_limit:
      'Adicionar "{{name}}" ultrapassaria o limite de {{size}} para anexos. Remova primeiro um ficheiro ou envie-o num e-mail separado.',
    address_section: "Morada",
    advanced_toolbar: "Avançado",
    alias_avatar_removed: "Avatar do alias removido",
    alias_avatar_updated: "Avatar do alias atualizado",
    alias_avatars_locked:
      "Os avatares personalizados estão disponíveis nos planos pagos. Atualize o plano para os ativar.",
    alias_display_name_updated: "Nome apresentado atualizado",
    all_done: "Tudo pronto",
    all_short: "Tudo",
    and_n_more: "E mais {{count}}...",
    and_word: "e",
    auth_fail_banner_body:
      "O Aster não conseguiu confirmar que este e-mail veio do endereço apresentado, e pode ser falsificado. Antes de abrir ligações ou anexos, verifique o remetente por outro canal. A sua conta não é afetada.",
    auth_fail_banner_title: "Não foi possível confirmar o remetente.",
    auth_fail_tooltip_dkim:
      "A assinatura do remetente está ausente ou não corresponde, por isso o Aster não consegue confirmar que a mensagem não foi alterada em trânsito.",
    auth_fail_tooltip_dmarc:
      "A própria política deste domínio diz que mensagens como esta devem ser rejeitadas.",
    auth_fail_tooltip_intro:
      "Esta mensagem falhou nestas verificações de remetente:",
    auth_fail_tooltip_spf:
      "O servidor que enviou isto não é um remetente aprovado para o domínio na linha De.",
    back_to_inbox: "Voltar à caixa de entrada",
    birthday_section: "Aniversário",
    blocked_items_count: "{{count}} itens",
    call: "Ligar",
    cc_bcc_label: "Cc/Bcc",
    change_alias_avatar: "Alterar fotografia de perfil",
    change_icon: "Alterar ícone",
    change_label_color: "Alterar cor da etiqueta",
    change_label_icon: "Alterar ícone da etiqueta",
    click_to_add_value: "Clique para adicionar valor...",
    communication_history: "Histórico de comunicação",
    contact_count_one: "{{count}} contacto",
    contact_count_other: "{{count}} contactos",
    contacts_deleted: "{{ count }} contacto(s) eliminado(s)",
    contacts_starred: "{{ count }} contacto(s) marcado(s) como favorito(s)",
    contacts_unstarred:
      "{{ count }} contacto(s) desmarcado(s) como favorito(s)",
    continue_label: "Continuar",
    conversations_starred_bulk:
      "{{count}} conversa(s) marcada(s) como favorita(s)",
    conversations_unstarred_bulk:
      "{{count}} conversa(s) desmarcada(s) como favorita(s)",
    conversations_moved_to_inbox_bulk:
      "{{count}} conversa(s) movida(s) para a caixa de entrada",
    conversations_marked_as_not_spam_bulk:
      "{{count}} conversa(s) marcada(s) como não spam",
    bulk_action_partially_applied:
      "{{count}} de {{total}} conversas atualizadas. As restantes não foram alteradas.",
    bulk_action_truncated:
      "Esta execução abrangeu as primeiras {{count}} mensagens. Execute novamente para abranger as restantes.",
    bulk_action_continues_in_background:
      "As mensagens restantes continuam a ser atualizadas em segundo plano.",
    copy_invite_link: "Copiar ligação de convite",
    count_emails: "{{count}} e-mails",
    create_ghost_alias: "Criar alias fantasma",
    ctrl_click_to_open: "Ctrl+Clique para abrir",
    custom_fields: "Campos personalizados",
    date_at_time: "{{date}} às {{time}}",
    in_parentheses: "({{text}})",
    days_ago_long: "há {{count}} dia(s)",
    days_ago_short: "há {{count}}d",
    days_remaining: "{{count}} dia(s) restante(s)",
    delete_confirm_phrase: "eliminar a minha conta",
    delete_label: "Eliminar etiqueta",
    device_revoked:
      "Este dispositivo foi removido da sua conta e a sua sessão foi terminada. Se não reconhece esta ação, altere imediatamente a sua palavra-passe em astermail.org/security.",
    disabled: "Desativado",
    display_name_too_long:
      "Este nome apresentado excede o limite de tamanho. Utilize um nome mais curto.",
    dont_show_warning_again: "Não mostrar este aviso novamente",
    draft_category: "Rascunho",
    edit_display_name: "Editar nome apresentado",
    alias_note_updated: "Nota atualizada",
    alias_websites_updated: "Sites atualizados",
    failed_update_alias_websites:
      "Não foi possível guardar os sites. Tente novamente.",
    alias_website_invalid:
      "Isto não parece um endereço de site válido. Experimente algo como example.com.",
    alias_websites_limit_reached: "Pode guardar até 10 sites por alias.",
    add_alias_website: "Adicionar site",
    add_alias_website_placeholder: "Adicione um site onde se registou",
    alias_add_details: "Adicionar detalhes",
    alias_websites_count: "{{count}} sites",
    remove_alias_website: "Remover site",
    failed_update_alias_note: "A sua nota não foi guardada. Tente novamente.",
    alias_note_too_long:
      "Esta nota excede o limite de tamanho. Utilize uma nota mais curta.",
    add_alias_note_placeholder: "Adicionar nota",
    edit_alias_note: "Editar nota",
    edit_folder: "Editar pasta",
    edit_label: "Editar etiqueta",
    email_section: "E-mail",
    emails_snoozed: "E-mails adiados",
    emails_will_reappear: "{{count}} e-mail(s) vai(vão) reaparecer {{time}}",
    estimated_delivery: "Entrega estimada",
    export_all_contacts: "Exportar todos os contactos",
    export_filtered_count: "Exportar filtrados ({{ count }})",
    failed_save_profile_color:
      "A sua escolha de cor não foi guardada. Tente novamente.",
    failed_to_change_folder_password:
      "A palavra-passe da pasta não foi alterada. Tente novamente. A palavra-passe antiga continua a funcionar.",
    failed_to_read_named_file:
      'Não foi possível ler "{{name}}". Utilize outro ficheiro.',
    failed_to_remove_folder_password:
      "Não foi possível remover a palavra-passe da pasta. Tente novamente. A pasta continua bloqueada.",
    failed_to_set_folder_password:
      "A palavra-passe da pasta não foi guardada. Tente novamente. O conteúdo da pasta não foi alterado.",
    failed_update_alias_avatar:
      "O avatar do alias não foi atualizado. Tente novamente.",
    failed_update_alias_display_name:
      "O seu nome apresentado não foi atualizado. Tente novamente.",
    file_already_attached: '"{{name}}" já está anexado a este e-mail.',
    metadata_not_removed:
      "Não foi possível remover os metadados ocultos de {{names}}. O ficheiro foi anexado sem alterações.",
    file_exceeds_max_size:
      '"{{name}}" excede o limite de {{size}} por ficheiro. Utilize um ficheiro mais pequeno ou partilhe uma ligação.',
    file_exceeds_max_size_upgradable:
      '"{{name}}" excede o limite de {{size}} por ficheiro do seu plano. Atualizar o plano aumenta-o para {{max_size}}.',
    folder_fallback: "pasta",
    folder_preview: "Pré-visualização da pasta",
    ghost_mode_title: "Modo Fantasma",
    health_check_failed: "O diagnóstico não foi concluído. Tente novamente.",
    hide_details: "Ocultar detalhes",
    hide_real_address_expiry:
      "Ocultar o seu endereço real ({{days}}d de validade)",
    hours_ago_long: "há {{count}} hora(s)",
    hours_ago_short: "há {{count}}h",
    hours_remaining: "{{count}} hora(s) restante(s)",
    image_load_failed:
      "Esta imagem não carregou. Experimente atualizar a página.",
    image_processing_failed:
      "Não foi possível preparar esta imagem. Utilize outro ficheiro.",
    images_count: "{{count}} imagens",
    import_n_contacts: "Importar {{count}} contactos",
    import_one_contact: "Importar 1 contacto",
    job_title_at_company: "{{ job_title }} em {{ company }}",
    label_fallback: "etiqueta",
    label_permanently_deleted_warning:
      "Esta ação remove a etiqueta de todos os e-mails que a têm e não pode ser desfeita. Os e-mails propriamente ditos permanecem na sua conta.",
    label_system_archive: "Arquivo",
    label_system_drafts: "Rascunhos",
    label_system_inbox: "Caixa de entrada",
    label_system_sent: "Enviados",
    label_system_spam: "Spam",
    label_system_trash: "Lixo",
    legal_agree_prefix: "Ao criar uma conta, concorda com os nossos",
    load_more: "Carregar mais",
    marking_as_read_count: "A marcar {{completed}} de {{total}} como lidos...",
    message_will_be_sent_shortly: "A sua mensagem será enviada em breve",
    minutes_ago_long: "há {{count}} minuto(s)",
    minutes_ago_short: "há {{count}}m",
    minutes_remaining: "{{count}} minuto(s) restante(s)",
    months_ago_long: "há {{count}} mês(es)",
    months_ago_short: "há {{count}}me",
    more_aliases: "{{count}} outros aliases",
    more_information: "Mais informações",
    n_contacts_imported: "{{ count }} contactos importados",
    n_contacts_imported_one: "{{ count }} contacto importado",
    n_hours: "{{ count }} horas",
    n_images: "{{ count }} imagens",
    n_items: "{{ count }} itens",
    n_items_one: "{{ count }} item",
    n_lines: "{{ count }} linhas",
    n_lines_one: "{{ count }} linha",
    n_more: "+{{count}} mais",
    n_more_recipients: "+{{count}} mais",
    n_of_n_contacts: "{{ filtered }} de {{ total }}",
    contact_groups: "Grupos",
    new_group: "Novo grupo",
    create_contact_group: "Criar grupo",
    rename_contact_group: "Renomear grupo",
    delete_contact_group: "Eliminar grupo",
    contact_group_name: "Nome do grupo",
    enter_contact_group_name: "Introduza um nome de grupo",
    manage_contact_groups: "Gerir grupos",
    no_contact_groups_yet: "Ainda não há grupos",
    contact_group_name_too_long:
      "Os nomes de grupo podem ter até {{ max }} caracteres.",
    contact_group_already_exists: "Já existe um grupo com esse nome.",
    contact_group_limit_reached: "Pode criar até {{ max }} grupos.",
    failed_to_fetch_contact_groups:
      "Os grupos não foram carregados. Tente novamente.",
    failed_to_save_contact_group: "O grupo não foi guardado. Tente novamente.",
    failed_to_create_contact_group: "O grupo não foi criado. Tente novamente.",
    failed_to_update_contact_groups:
      "A participação no grupo não foi atualizada.",
    contacts_added_to_group: "{{count}} contactos adicionados ao grupo",
    contacts_added_to_group_one: "{{count}} contacto adicionado ao grupo",
    contacts_added_to_group_other: "{{count}} contactos adicionados ao grupo",
    contacts_removed_from_group: "{{count}} contactos removidos do grupo",
    contacts_removed_from_group_one: "{{count}} contacto removido do grupo",
    contacts_removed_from_group_other: "{{count}} contactos removidos do grupo",
    name_section: "Nome",
    new_email_body: "Tem um novo e-mail",
    new_emails_body_one: "Tem {{count}} novo e-mail",
    new_emails_body: "Tem {{count}} novos e-mails",
    new_emails_body_other: "Tem {{count}} novos e-mails",
    no_contacts_match: 'Nenhum contacto corresponde a "{{ query }}"',
    no_contacts_yet: "Ainda não há contactos",
    no_custom_fields_yet: "Nenhum campo personalizado definido ainda",
    no_email_history: "Ainda não há histórico de e-mail com este contacto",
    no_folders_available: "Nenhuma pasta disponível",
    no_senders_with_multiple_emails: "Nenhum remetente com vários e-mails",
    not_now: "Agora não",
    not_phishing: "Não é phishing",
    notes_section: "Notas",
    on_separator: "em",
    onboarding_checklist_domain_heading: "Utilize um domínio personalizado",
    onboarding_checklist_domain_badge: "Opcional",
    onboarding_checklist_domain_get: "Obtenha um domínio personalizado",
    onboarding_checklist_domain_existing: "Utilize um domínio que já tem",
    onboarding_checklist_hide_forever:
      "Ocultar a lista de tutoriais permanentemente",
    onboarding_checklist_shortcuts: "Atalhos de teclado",
    onboarding_checklist_open: "Mostrar a lista de tutoriais",
    onboarding_checklist_close: "Fechar a lista de tutoriais",
    onboarding_checklist_task_done: "Concluído",
    onboarding_checklist_first_email: "Envie o seu primeiro e-mail",
    recovery_reminder_title: "Adicione uma forma de voltar à sua conta",
    recovery_reminder_body:
      "A Aster encripta o seu correio com a sua palavra-passe, por isso ninguém a pode repor por si. Adicione um e-mail de recuperação para manter o acesso.",
    recovery_reminder_action: "Adicionar e-mail de recuperação",
    recovery_reminder_later: "Mais tarde",
    recovery_reminder_dont_show_again: "Não mostrar novamente",
    recovery_email_reminder: "Lembrete de e-mail de recuperação",
    recovery_email_reminder_description:
      "Mostra um lembrete nos seus dispositivos até adicionar um e-mail de recuperação.",
    two_factor_prompt_banner:
      "Proteja a sua conta com a autenticação de dois fatores.",
    two_factor_prompt_action: "Ativar",
    two_factor_prompt_later: "Agora não",
    plan_prompt_title: "Está no plano gratuito",
    recovery_codes_reminder_title: "Guarda os teus códigos de recuperação",
    recovery_codes_reminder_body:
      "A Aster encripta o teu correio com a tua palavra-passe, por isso ninguém a pode repor por ti. Os códigos de recuperação são a única forma de voltares ao teu correio encriptado.",
    recovery_codes_reminder_action: "Obter códigos de recuperação",
    recovery_codes_low_reminder_title:
      "Restam-te poucos códigos de recuperação",
    recovery_codes_low_reminder_body:
      "Cada código funciona uma vez e restam-te {{count}}. Obtém novos códigos para não perderes o acesso.",
    recovery_codes_low_reminder_body_one:
      "Cada código funciona uma vez e resta-te {{count}}. Obtém novos códigos para não perderes o acesso.",
    recovery_codes_low_reminder_action: "Obter novos códigos",
    recovery_codes_refresh_title: "Obtém novos códigos de recuperação",
    recovery_codes_refresh_body:
      "Os teus códigos de recuperação estão desatualizados. Obtém novos códigos e guarda-os num local seguro. Depois de teres os novos códigos, os antigos deixam de funcionar.",
    recovery_phrase_migrate_title: "Muda para códigos de recuperação",
    recovery_phrase_migrate_body:
      "As frases de recuperação vão desaparecer. Obtém códigos de recuperação agora para ainda poderes recuperar a tua conta.",
    recovery_phrase_migrate_action: "Obter códigos",
    plan_prompt_body:
      "Os planos pagos acrescentam mais armazenamento, domínios personalizados e aliases ilimitados.",
    plan_prompt_action: "Ver planos",
    plan_prompt_dismiss: "Dispensar",
    onboarding_checklist_import_mail: "Importe o seu correio antigo",
    onboarding_checklist_install_app: "Instale a aplicação",
    onboarding_checklist_recovery_method: "Adicione um método de recuperação",
    onboarding_checklist_title: "Começar",
    one_day: "1 dia",
    one_email: "1 e-mail",
    pending_deletion_cancelling: "A cancelar...",
    family_2fa_title: "Autenticação de dois fatores necessária",
    family_2fa_body:
      "O seu plano familiar exige a autenticação de dois fatores. Ative-a para continuar a utilizar esta conta.",
    family_2fa_action: "Ativar a autenticação de dois fatores",
    family_2fa_sign_out: "Terminar sessão",
    pending_deletion_days:
      "A sua conta está agendada para ser eliminada dentro de {{days}} dias. Cancele a eliminação para manter a sua conta e recuperar o acesso ao seu correio.",
    pending_deletion_body:
      "A sua conta está agendada para eliminação. Cancele a eliminação para manter a sua conta e recuperar o acesso ao seu correio.",
    pending_deletion_sign_out: "Terminar sessão",
    pending_deletion_error:
      "Não foi possível restaurar a sua conta. Tente novamente.",
    pending_deletion_keep: "Manter a minha conta",
    pending_deletion_title: "Conta agendada para eliminação",
    permission_denied:
      "Não tem permissão para fazer isso. Se isto parecer errado, contacte o seu administrador.",
    phone_section: "Telefone",
    pin_preferred_sender: "Fixar como remetente preferido",
    platform_label: "Plataforma",
    press_enter: "Enter",
    press_enter_to_view_all: "Prima Enter para ver todos os resultados",
    press_shortcut_to_send: "Prima ⌘+Enter para enviar",
    print_bcc: "Bcc:",
    print_cc: "Cc:",
    print_date: "Data:",
    print_email_title: "E-mail",
    print_from: "De:",
    print_no_subject: "(Sem assunto)",
    print_to: "Para:",
    profile: "Perfil",
    recovery_email_label: "E-mail de recuperação",
    recovery_email_removed: "E-mail de recuperação removido",
    recovery_email_hidden: "Guardado nesta conta",
    recovery_email_delivery_description:
      "Para receber mensagens de reposição da palavra-passe e da conta neste endereço, o Aster Mail precisa de guardar uma cópia legível no servidor.",
    recovery_email_delivery_allow: "Permitir e-mail de recuperação",
    recovery_email_delivery_allowed:
      "O e-mail de recuperação está ativado para este endereço.",
    recovery_email_delivery_failed:
      "Não foi possível ativar o e-mail de recuperação. Tente novamente.",
    recovery_pdf_account: "Conta:",
    recovery_pdf_code_used_once:
      "Cada código só funciona uma vez.",
    recovery_pdf_footer: "Aster Mail - E-mail encriptado de ponta a ponta",
    recovery_pdf_generated: "Gerado em:",
    recovery_pdf_important_warning: "Importante",
    recovery_pdf_keep_safe: "MANTENHA ESTE DOCUMENTO SEGURO",
    recovery_pdf_no_digital: "NÃO guarde digitalmente nem partilhe com ninguém",
    recovery_pdf_store_secure:
      "Guarde este documento num local seguro (cofre, cofre bancário)",
    recovery_pdf_title: "Códigos de recuperação do Aster",
    recovery_pdf_unrecoverable:
      "Sem estes códigos, ninguém consegue devolver-lhe o acesso à sua conta se se esquecer da palavra-passe, e o seu correio encriptado perder-se-ia definitivamente.",
    recovery_pdf_used: "Usado",
    recovery_pdf_your_codes: "Os seus códigos de recuperação",
    recovery_text_code_used_on: "Código {{ number }} usado em: ____________",
    recovery_text_keep_safe: "MANTENHA ESTE FICHEIRO SEGURO",
    recovery_text_mark_used: "Marque os códigos como usados:",
    recovery_text_no_share: "NÃO partilhe com ninguém",
    recovery_text_store_secure: "Guarde este ficheiro num local seguro",
    recovery_text_title: "CÓDIGOS DE RECUPERAÇÃO DO Aster",
    recovery_text_unrecoverable:
      "Sem estes códigos, ninguém consegue devolver-lhe o acesso à sua conta se se esquecer da palavra-passe.",
    recovery_text_your_codes: "OS SEUS CÓDIGOS DE RECUPERAÇÃO:",
    remove_alias_avatar: "Remover fotografia de perfil",
    remove_recovery_email: "Remover e-mail de recuperação",
    step_up_description:
      "Para sua segurança, confirme a sua palavra-passe para continuar.",
    step_up_error:
      "Palavra-passe ou código de verificação incorretos. Tente novamente.",
    step_up_key_needs_browser:
      "A aplicação para computador não pode usar chaves de segurança nem chaves de acesso. Para fazer esta alteração, abra o Aster no navegador.",
    step_up_security_key_hint:
      "Depois de introduzir a sua palavra-passe, terá de confirmar com a sua chave de segurança.",
    security_key_add_step_up_hint:
      "Depois de introduzir a sua palavra-passe, confirme com uma chave de segurança que já esteja na sua conta. A nova chave é adicionada no passo seguinte.",
    security_key_add_ready:
      "Ligue a chave de segurança que pretende adicionar e, em seguida, selecione Continuar.",
    security_key_confirmation_expired:
      "A sua confirmação expirou. Confirme novamente a sua palavra-passe para continuar.",
    security_key_error_canceled:
      "O pedido da chave de segurança foi cancelado. Tente novamente quando quiser.",
    security_key_error_timed_out:
      "O pedido da chave de segurança expirou. Tente novamente e toque na chave quando o navegador pedir.",
    security_key_error_already_registered:
      "Esta chave de segurança já está na sua conta. Utilize outra chave.",
    security_key_error_not_supported:
      "As chaves de segurança não estão disponíveis neste navegador ou nesta página. Experimente outro navegador.",
    security_key_error_needs_pin:
      "Esta chave de segurança não consegue concluir o pedido. Se a chave não tiver PIN, defina um e tente novamente.",
    security_key_error_not_recognized:
      "O Aster não conseguiu confirmar uma chave de segurança que já esteja na sua conta. Ligue uma chave que já tenha adicionado, não a nova, e tente novamente.",
    security_key_error_failed:
      "Ocorreu um problema com a chave de segurança. Tente novamente.",
    rename_label: "Renomear etiqueta",
    rename_label_description: "Introduza um novo nome para esta etiqueta",
    save_recovery_codes_dialog: "Guardar códigos de recuperação",
    save_recovery_codes_title: "Códigos de recuperação do Aster Mail",
    scanning_mailbox: "A analisar a caixa de correio...",
    scheduled_category: "Agendado",
    screen_label: "Ecrã",
    search_failed_try_again:
      "A pesquisa não foi concluída. Tente novamente daqui a pouco.",
    search_load_failed_try_again:
      "Não foi possível carregar os seus e-mails para a pesquisa. Tente novamente. O seu correio está seguro.",
    secured_by_aster_mail: "Protegido por",
    select_an_icon: "Selecionar um ícone",
    select_destination_folder: "Selecionar pasta de destino",
    select_label: "Selecionar",
    select_none: "Nenhum",
    select_read: "Lidos",
    select_starred: "Favoritos",
    select_unread: "Não lidos",
    select_unstarred: "Não favoritos",
    selected_count: "{{ count }} selecionado(s)",
    send_email: "Enviar e-mail",
    send_invite_via_email: "Enviar convite por e-mail",
    sender_group_aliases: "Aliases",
    sender_group_custom_domains: "Domínios personalizados",
    sender_group_external: "Contas externas",
    sender_group_ghost: "Fantasma",
    sender_search_or_type: "Pesquise ou escreva um novo endereço",
    sender_group_new_address: "Novo endereço",
    sender_invalid_typed_address: "Introduza um endereço válido em {{domain}}",
    sender_group_primary: "Principal",
    sender_invalid: "Assinatura do remetente não correspondeu",
    sender_invalid_desc:
      "Esta mensagem está assinada, mas a assinatura não corresponde à identidade que o remetente publica. Pode ter sido alterada ou enviada por outra pessoa. Confirme qualquer assunto importante por outro canal antes de agir.",
    sender_invalid_short: "Assinatura não corresponde",
    sender_no_keys: "Não foi possível verificar a identidade deste remetente",
    sender_no_keys_desc:
      "Não foi possível consultar a identidade deste remetente, por isso o Aster não consegue confirmar que a mensagem veio dele. Tenha cuidado com qualquer conteúdo sensível.",
    sender_type_alias: "Alias",
    sender_type_domain: "Domínio",
    sender_type_external: "Externo",
    sender_type_ghost: "Fantasma",
    sender_unsigned: "O remetente não assinou este e-mail",
    sender_unsigned_desc:
      "Esta mensagem não está assinada, por isso o Aster não consegue confirmar que veio deste remetente. Tenha cuidado com qualquer conteúdo sensível.",
    sender_signed: "Assinada",
    sender_signed_desc:
      "Esta mensagem está assinada com a chave publicada do remetente. O Aster não consegue confirmar que a assinatura abrange o assunto, o nome do remetente, os destinatários ou a data.",
    sender_verified: "Remetente verificado",
    sender_verified_desc:
      "A assinatura desta mensagem corresponde à chave pública publicada pelo remetente.",
    sending_in_seconds: "A enviar dentro de {{seconds}} segundos...",
    sending_in_one_second: "A enviar dentro de 1 segundo...",
    session_expired_sign_in: "Esta sessão terminou. Inicie sessão novamente para sua segurança.",
    share_on_social: "Partilhar nas redes sociais",
    shipment_update: "Atualização de envio",
    show_details: "Mostrar detalhes",
    signed_out_inactivity:
      "Para proteger a sua conta, a sua sessão foi terminada após um período de inatividade. Inicie sessão novamente para continuar.",
    simple_toolbar: "Simples",
    snooze_expired: "O adiamento deste e-mail terminou.",
    snooze_until: "Adiar até",
    snoozing_emails: "A adiar e-mails...",
    social_section: "Redes sociais",
    star_selected: "Marcar como favorito",
    stop: "Parar",
    submitting: "A enviar...",
    switch_to_advanced: "Mudar para avançado",
    switch_to_simple: "Mudar para simples",
    this_contact: "este contacto",
    time_days_short: "d",
    time_hours_short: "h",
    time_minutes_short: "min",
    time_seconds_short: "s",
    to_recipient: "para",
    today: "Hoje",
    today_at_time: "Hoje às {{time}}",
    tomorrow_at_time: "Amanhã às {{time}}",
    track_package: "Seguir encomenda",
    tracking_number: "Número de seguimento",
    trash_empty_failed:
      "Não foi possível esvaziar o Lixo. Tente novamente daqui a pouco. Nada foi removido.",
    uncategorized: "Sem categoria",
    unknown_error: "Algo correu mal. Tente novamente.",
    unknown_label: "Desconhecido",
    unknown_merchant: "Comerciante desconhecido",
    unsaved_changes_title: "Descartar as alterações?",
    unsaved_changes_body:
      "Os dados que introduziu não estão guardados. Se fechar este formulário agora, perde-os.",
    unknown_sender: "Desconhecido",
    unlock_vault_to_view: "Desbloqueie o seu vault para ver os contactos",
    unlock_with_biometry: "Desbloquear com {{name}}",
    unpin_preferred_sender: "Desafixar remetente preferido",
    use_biometry_to_unlock: "Utilizar {{name}} para desbloquear",
    user_agent_label: "Agente do utilizador",
    user_id_label: "ID do utilizador",
    vault_locked: "Vault bloqueado",
    view_blocked_content_details: "Ver detalhes do conteúdo bloqueado",
    viewport_label: "Área visível",
    weeks_ago_long: "há {{count}} semana(s)",
    weeks_ago_short: "há {{count}}s",
    weeks_remaining: "{{count}} semana(s) restante(s)",
    wkd_encrypted_description:
      "Encriptado com a chave pública publicada pelo destinatário.",
    work_section: "Trabalho",
    x_days_ago: "há {{count}} dias",
    x_of_y: "{{ current }} de {{ total }}",
    years_ago_short: "há {{count}}a",
    yesterday: "Ontem",
    yesterday_at_time: "Ontem às {{time}}",
    yourname_placeholder: "seunome",
    or: "ou",
    help: "Ajuda",
    go_to_inbox: "Ir para a caixa de entrada",
    removing: "A remover...",
    upgrade_tooltip:
      "Obtenha mais armazenamento, aliases e domínios personalizados",
    dns_host_leave_blank: "Deixe em branco",
    dns_host_provider_hint:
      "A {{provider}} usa este formato no campo do host. Copie exatamente como está.",
    dns_host_zone_hint:
      "Este nome de anfitrião é relativo a {{zone}}, o domínio onde gere os registos DNS.",
    dns_full_record_name: "Nome completo do registo",
    purchase_congrats_title: "Parabéns",
    recipient_key_outdated: "A chave do destinatário está desatualizada",
    recipient_key_outdated_desc:
      "A chave publicada deste destinatário está expirada ou é inválida, por isso a mensagem não pode ser encriptada de ponta a ponta. Será enviada protegida apenas em trânsito.",
    post_quantum_unavailable_title: "Enviar sem encriptação pós-quântica?",
    post_quantum_send_anyway: "Enviar mesmo assim",
    key_trust_change_title: "A chave de encriptação mudou",
    key_trust_change_message:
      "A chave de encriptação de {{recipients}} mudou desde a última consulta. Confirme a nova impressão digital com o destinatário por outro canal antes de enviar.",
    key_trust_change_detail: "{{email}}: antes {{prior}}, agora {{current}}.",
    key_trust_unreadable_message:
      "A chave de encriptação guardada de {{recipients}} não pode ser lida neste dispositivo. Confirme a impressão digital atual com o destinatário por outro canal antes de enviar.",
    key_trust_unreadable_detail: "{{email}}: agora {{current}}.",
    key_trust_own_message:
      "A chave de encriptação do seu endereço {{recipients}} mudou. Se não repôs as suas chaves nem configurou um novo dispositivo, não confie na nova chave.",
    key_trust_change_confirm: "Confiar na nova chave",
    key_trust_missing_title: "Chave de encriptação não encontrada",
    key_trust_missing_message:
      "{{recipients}} tinha uma chave de encriptação guardada neste dispositivo, mas não há nenhuma chave disponível agora. Se continuar, esta mensagem é enviada sem encriptação ponto a ponto. Confirme com o destinatário por outro canal antes de enviar.",
    key_trust_missing_detail: "{{email}}: era {{prior}}.",
    key_trust_missing_unreadable_detail:
      "{{email}}: a chave guardada não pode ser lida.",
    key_trust_missing_confirm: "Enviar sem encriptação",
    key_trust_external_title: "Enviar sem encriptação ponto a ponto?",
    key_trust_external_message:
      "Este dispositivo tem um registo de encriptação ponto a ponto para {{recipients}}, mas o servidor indica agora um endereço fora do Aster. Se continuar, esta mensagem é enviada sem encriptação ponto a ponto e o servidor pode lê-la. Confirme com o destinatário por outro canal antes de enviar.",
    key_trust_account_key_detail:
      "{{email}} chave da conta: era {{prior}}, agora {{current}}.",
    key_trust_identity_key_detail:
      "{{email}} chave de identidade: era {{prior}}, agora {{current}}.",
    key_trust_account_key_new_detail:
      "{{email}} chave da conta: agora {{current}}, não confirmada antes.",
    key_trust_identity_key_new_detail:
      "{{email}} chave de identidade: agora {{current}}, não confirmada antes.",
    key_trust_unconfirmed_title: "Chave de encriptação não confirmada",
    key_trust_unconfirmed_message:
      "Este dispositivo não confirmou a chave de encriptação de {{recipients}}. Antes de continuar, compare a impressão digital com essa pessoa por outro meio.",
    key_trust_unconfirmed_detail:
      "Impressão digital atual de {{email}}: {{current}}.",
    key_trust_undated_detail:
      "Não é possível confirmar a data de assinatura da nova chave de {{email}}, mas uma chave que guardou antes tinha uma.",
    key_trust_unconfirmed_confirm: "Confiar na chave",
    post_quantum_downgrade_title:
      "Enviar sem as chaves pós-quânticas esperadas?",
    post_quantum_downgrade_message:
      "{{recipients}} publica chaves pós-quânticas, mas o Aster não encontrou nenhuma que possa confirmar para esta mensagem. Isto pode dever-se a um problema do servidor ou a uma adulteração da pesquisa de chaves. Para manter a proteção pós-quântica, cancele e tente novamente mais tarde.",
    post_quantum_unverified_message:
      "O Aster não conseguiu confirmar as chaves pós-quânticas de {{recipients}}, por isso esta mensagem só pode usar a encriptação de ponta a ponta padrão. Tente novamente daqui a pouco ou peça a essa pessoa que abra o Aster para voltar a publicar as chaves.",
    post_quantum_unavailable_message:
      "{{recipients}} ainda não publicou chaves pós-quânticas, por isso esta mensagem só pode usar a encriptação de ponta a ponta padrão. Peça a essa pessoa que abra o Aster ou atualize a aplicação para reativar a proteção pós-quântica.",
    too_many_attachments:
      "Um e-mail pode ter {{count}} anexos. Envie os restantes noutro e-mail.",
    more_folders_one: "mais {{count}} pasta",
    more_folders_other: "mais {{count}} pastas",
    more_labels_one: "mais {{count}} etiqueta",
    more_labels_other: "mais {{count}} etiquetas",
    more_aliases_one: "mais {{count}} alias",
    more_aliases_other: "mais {{count}} aliases",
    in_x_minutes_one: "Em {{count}} minuto",
    in_x_minutes_other: "Em {{count}} minutos",
    minutes_remaining_one: "Falta {{count}} minuto",
    minutes_remaining_other: "Faltam {{count}} minutos",
    hours_remaining_one: "Falta {{count}} hora",
    hours_remaining_other: "Faltam {{count}} horas",
    days_remaining_one: "Falta {{count}} dia",
    days_remaining_other: "Faltam {{count}} dias",
    weeks_remaining_one: "Falta {{count}} semana",
    weeks_remaining_other: "Faltam {{count}} semanas",
    minutes_ago_long_one: "há {{count}} minuto",
    minutes_ago_long_other: "há {{count}} minutos",
    hours_ago_long_one: "há {{count}} hora",
    hours_ago_long_other: "há {{count}} horas",
    days_ago_long_one: "há {{count}} dia",
    days_ago_long_other: "há {{count}} dias",
    weeks_ago_long_one: "há {{count}} semana",
    weeks_ago_long_other: "há {{count}} semanas",
    months_ago_long_one: "há {{count}} mês",
    months_ago_long_other: "há {{count}} meses",
    emails_marked_as_read_one: "{{count}} e-mail marcado como lido",
    emails_marked_as_read_other: "{{count}} e-mails marcados como lidos",
    emails_archived_one: "{{count}} e-mail arquivado",
    emails_archived_other: "{{count}} e-mails arquivados",
    emails_moved_to_trash_one: "{{count}} e-mail movido para o Lixo",
    emails_moved_to_trash_other: "{{count}} e-mails movidos para o Lixo",
    emails_starred_one: "{{count}} e-mail marcado como favorito",
    emails_starred_other: "{{count}} e-mails marcados como favoritos",
    emails_unstarred_one: "{{count}} e-mail desmarcado como favorito",
    emails_unstarred_other: "{{count}} e-mails desmarcados como favoritos",
    emails_permanently_deleted_one:
      "{{count}} e-mail eliminado permanentemente",
    emails_permanently_deleted_other:
      "{{count}} e-mails eliminados permanentemente",
    emails_snoozed_until_one: "{{count}} e-mail adiado até {{time}}",
    emails_snoozed_until_other: "{{count}} e-mails adiados até {{time}}",
    emails_added_to_folder_one: "{{count}} e-mail adicionado a {{folder}}",
    emails_added_to_folder_other: "{{count}} e-mails adicionados a {{folder}}",
    emails_will_reappear_one: "{{count}} e-mail reaparecerá {{time}}",
    emails_will_reappear_other: "{{count}} e-mails reaparecerão {{time}}",
    drafts_deleted_one: "{{count}} rascunho eliminado permanentemente",
    drafts_deleted_other: "{{count}} rascunhos eliminados permanentemente",
    spam_emails_moved_to_trash_one:
      "{{count}} e-mail de spam movido para o Lixo",
    spam_emails_moved_to_trash_other:
      "{{count}} e-mails de spam movidos para o Lixo",
    spam_emails_permanently_deleted_one:
      "{{count}} e-mail de spam eliminado permanentemente",
    spam_emails_permanently_deleted_other:
      "{{count}} e-mails de spam eliminados permanentemente",
    newsletters_archived_one: "{{count}} newsletter arquivada",
    newsletters_archived_other: "{{count}} newsletters arquivadas",
    conversations_marked_as_spam_bulk_one:
      "{{count}} conversa marcada como spam",
    conversations_restored_bulk_one: "{{count}} conversa restaurada",
    conversations_snoozed_bulk_one: "{{count}} conversa adiada",
    conversations_marked_as_read_bulk_one:
      "{{count}} conversa marcada como lida",
    conversations_marked_as_unread_bulk_one:
      "{{count}} conversa marcada como não lida",
    conversations_starred_bulk_one: "{{count}} conversa marcada como favorita",
    conversations_unstarred_bulk_one:
      "{{count}} conversa desmarcada como favorita",
    conversations_moved_to_inbox_bulk_one:
      "{{count}} conversa movida para a caixa de entrada",
    conversations_marked_as_not_spam_bulk_one:
      "{{count}} conversa marcada como não spam",
    conversations_removed_from_folder_one:
      "{{count}} conversa removida de {{folder}}",
    conversations_moved_to_folder_one:
      "{{count}} conversa movida para {{folder}}",
    conversations_removed_label_one:
      "{{count}} conversa: etiqueta {{label}} removida",
    conversations_added_label_one:
      "{{count}} conversa: etiqueta {{label}} adicionada",
    conversations_marked_as_spam_bulk_other:
      "{{count}} conversas marcadas como spam",
    conversations_restored_bulk_other: "{{count}} conversas restauradas",
    conversations_snoozed_bulk_other: "{{count}} conversas adiadas",
    conversations_marked_as_read_bulk_other:
      "{{count}} conversas marcadas como lidas",
    conversations_marked_as_unread_bulk_other:
      "{{count}} conversas marcadas como não lidas",
    conversations_starred_bulk_other:
      "{{count}} conversas marcadas como favoritas",
    conversations_unstarred_bulk_other:
      "{{count}} conversas desmarcadas como favoritas",
    conversations_moved_to_inbox_bulk_other:
      "{{count}} conversas movidas para a caixa de entrada",
    conversations_marked_as_not_spam_bulk_other:
      "{{count}} conversas marcadas como não spam",
    conversations_removed_from_folder_other:
      "{{count}} conversas removidas de {{folder}}",
    conversations_moved_to_folder_other:
      "{{count}} conversas movidas para {{folder}}",
    conversations_removed_label_other:
      "{{count}} conversas: etiqueta {{label}} removida",
    conversations_added_label_other:
      "{{count}} conversas: etiqueta {{label}} adicionada",
    contacts_deleted_one: "{{count}} contacto eliminado",
    contacts_deleted_other: "{{count}} contactos eliminados",
    contacts_starred_one: "{{count}} contacto marcado como favorito",
    contacts_starred_other: "{{count}} contactos marcados como favoritos",
    contacts_unstarred_one: "{{count}} contacto desmarcado como favorito",
    contacts_unstarred_other: "{{count}} contactos desmarcados como favoritos",
    taps_to_developer_mode_one: "{{count}} toque para o modo de programador",
    taps_to_developer_mode_other: "{{count}} toques para o modo de programador",
    delete_contacts_confirmation_one:
      "Eliminar {{count}} contacto? Esta ação não pode ser desfeita.",
    delete_contacts_confirmation_other:
      "Eliminar {{count}} contactos? Esta ação não pode ser desfeita.",
    sender_count_one: "{{count}} remetente",
    sender_count_other: "{{count}} remetentes",
    email_count_one: "{{count}} e-mail",
    email_count_other: "{{count}} e-mails",
    file_count_one: "{{count}} ficheiro",
    file_count_other: "{{count}} ficheiros",
    emails_from_senders_archived_one:
      "{{count}} e-mail de {{senders}} arquivado",
    emails_from_senders_archived_other:
      "{{count}} e-mails de {{senders}} arquivados",
    emails_from_senders_deleted_one:
      "{{count}} e-mail de {{senders}} eliminado",
    emails_from_senders_deleted_other:
      "{{count}} e-mails de {{senders}} eliminados",
    app_lock_attempts_remaining_one: "Resta {{count}} tentativa",
    app_lock_attempts_remaining_other: "Restam {{count}} tentativas",
    sender_count: "{{count}} remetentes",
    email_count: "{{count}} e-mails",
    file_count: "{{count}} ficheiros",
    images_count_one: "{{count}} imagem",
    images_count_other: "{{count}} imagens",
    contact_count: "{{count}} contactos",
    tray_show: "Mostrar o Aster Mail",
    tray_quit: "Sair",
    tray_troubleshooting:
      "Problemas de apresentação (janela em branco ou preta)",
    tray_compat_on: "Usar o modo de compatibilidade e reiniciar (fica ativo)",
    tray_compat_off: "Usar aceleração de hardware e reiniciar (predefinição)",
    tray_display_reset: "Limpar a cache de apresentação e reiniciar",
    push_new_message: "Tem uma nova mensagem",
    new_reaction_body: "Tem uma nova reação",
    too_many_recipients_in_field:
      "Cada um dos campos Para, Cc e Bcc pode ter até {{max}} endereços. Para enviar esta mensagem, mova alguns endereços para uma segunda mensagem.",
    too_many_recipients_in_message:
      "Uma mensagem pode ter até {{max}} endereços entre Para, Cc e Bcc. Divida a lista em mensagens mais pequenas.",
    credit_balance_changed:
      "O seu saldo de créditos mudou enquanto o pagamento estava aberto. Feche o pagamento e comece de novo para aplicar os créditos que tem agora.",
    checking_for_keys: "A procurar chaves...",
    compose_to_selection: "Escrever para a seleção",
    contact_encryption_info:
      "Quando um contacto publica uma chave pública verificada, o Aster encripta automaticamente as mensagens que lhe envia.",
    contacts_in_trash_notice:
      "Os contactos no Lixo são eliminados definitivamente após 30 dias.",
    contacts_merged: "Contactos combinados",
    delete_group_confirmation:
      "Eliminar “{{name}}” remove o grupo. Os contactos que contém continuam no seu livro de endereços.",
    discard_new_contact_message:
      "O contacto que começou ainda não foi guardado. Se abrir outro contacto agora, perde-o.",
    duplicates_found: "Duplicados encontrados",
    export_selection_csv: "Exportar como CSV",
    export_selection: "Exportar a seleção",
    group_empty_hint:
      "Para preencher este grupo, selecione contactos no separador Contactos e escolha Adicionar ao grupo.",
    group_modal_description:
      "Crie grupos para escrever a vários contactos de uma só vez.",
    import_no_group: "Nenhum grupo",
    import_search_placeholder: "Pesquisar contactos para importar",
    merge: "Combinar",
    merge_contacts_hint:
      "Escolha os dados a manter. Os outros contactos vão para o Lixo.",
    merged_contact_preview: "Contacto combinado",
    no_contact_changes: "Ainda não há alterações",
    no_contact_details:
      "Este contacto ainda não tem dados. Escolha Editar para os adicionar.",
    no_email: "Nenhum endereço de e-mail",
    no_groups_match: "Nenhum grupo corresponde à sua pesquisa",
    no_groups_yet: "Ainda não há grupos",
    preview_contact: "Pré-visualizar contacto",
    review_duplicates: "Rever duplicados",
    review: "Rever",
    add_to_favorites: "Adicionar aos favoritos",
    remove_from_favorites: "Remover dos favoritos",
    duplicates_found_hint:
      "Junte-os para que cada pessoa tenha apenas um contacto.",
    search_groups: "Pesquisar grupos",
    share_contact_via_email: "Anexar a um novo e-mail",
    share_contact_device: "Partilhar com outra aplicação",
    biometry_fingerprint: "a impressão digital",
    biometry_face_recognition: "o reconhecimento facial",
    biometry_iris: "a íris",
    biometry_generic: "a biometria",
    share_via: "Partilhar via",
    zip_archive: "Arquivo ZIP",
  },
  settings: {
    referral_load_failed:
      "Não foi possível carregar os detalhes do seu convite.",
    sandbox_off_by_setting_notice:
      "Esta janela está a ser executada sem a sandbox porque uma variável de ambiente a desativou.",
    sandbox_off_notice:
      "Esta janela está a ser executada sem a sandbox. Para ativar a sandbox, instale o bubblewrap e reinicie o Aster Mail.",
    bill_thanks_title: "Obrigado por apoiar o Aster",
    bill_thanks_body:
      "O seu apoio ajuda uma equipa pequena a continuar a desenvolver o Aster.",
    bill_thanks_free_title: "Obrigado por utilizar o Aster",
    bill_thanks_free_body:
      "Uma equipa pequena desenvolve o Aster com cuidado. Atualize o plano sempre que precisar de mais armazenamento, aliases ou domínios personalizados.",
    bill_attachments: "Anexos",
    bill_dedicated_support: "Suporte dedicado",
    bill_early_access: "Acesso antecipado a novas funcionalidades",
    bill_encrypted_export: "Exportação encriptada",
    bill_external_accounts: "Contas externas",
    bill_key_rotation: "Rotação de chaves",
    bill_members: "Membros",
    bill_priority_support: "Suporte prioritário",
    bill_protected_folders: "Pastas protegidas",
    bill_receipt_tracking: "Seguimento de recibos",
    bill_shared_aliases: "Aliases partilhados",
    bill_shared_storage: "Armazenamento partilhado",
    bill_tracker_protection: "Proteção contra rastreadores",
    bill_action_required: "Ação necessária",
    bill_add_funds: "Adicionar fundos",
    bill_add_funds_body:
      "Os créditos pagam renovações e extras antes de ser cobrado qualquer valor no seu cartão.",
    bill_add_more_storage: "Adicionar mais armazenamento",
    bill_aliases: "Aliases",
    bill_all_good: "Tudo em ordem",
    bill_almost_at_limit: "Quase no limite",
    bill_almost_full: "Quase cheio",
    bill_billed_monthly: "Faturado todos os meses. Cancele quando quiser.",
    bill_billed_yearly: "{{total}} faturados uma vez por ano",
    bill_bonus: "+{{amount}} de bónus",
    bill_buy: "Comprar",
    bill_cancels_on: "Termina em {{date}}",
    bill_compare_plans: "Comparar planos",
    bill_credits: "Créditos",
    bill_current_plan: "Plano atual",
    bill_custom_domains: "Domínios personalizados",
    bill_family: "Família",
    bill_history: "Histórico de faturação",
    bill_individual: "Individual",
    bill_limit_reached: "Limite atingido",
    bill_manage_plan: "Gerir plano",
    bill_of: "{{used}} de {{limit}}",
    bill_paid_until_crypto: "Pago até {{date}}",
    bill_pay_monthly: "Pagar mensalmente",
    bill_pay_with_card: "Pagar com cartão",
    bill_pay_with_crypto: "Pagar com cripto",
    bill_pay_yearly: "Pagar anualmente",
    bill_payment: "Método de pagamento",
    bill_payment_subtitle: "Cartões e dados de faturação",
    bill_plans: "Planos",
    bill_recent_transactions: "Transações recentes",
    bill_recommended: "Recomendado",
    bill_renew_with_crypto: "Renovar com cripto",
    bill_renews_on: "Renova em {{date}}",
    bill_save_percent: "Poupe {{percent}}%",
    bill_status_active: "Ativo",
    bill_status_canceled: "Cancelado",
    bill_status_ends: "Termina {{date}}",
    bill_status_payment_needed: "Pagamento pendente",
    bill_top_up: "Carregar saldo",
    bill_top_ups_unavailable:
      "Os carregamentos não estão disponíveis neste momento.",
    bill_up_to: "Até {{count}}",
    bill_update_payment: "Atualizar",
    bill_upgrade: "Atualizar plano",
    bill_use_credits_renewals: "Usar créditos nas renovações",
    bill_use_credits_renewals_body:
      "O seu saldo é utilizado antes de ser cobrado qualquer valor no seu cartão.",
    alias_sent_mail_label: "Mensagens enviadas",
    alias_sent_mail_desc:
      "Veja as mensagens que enviou a partir deste endereço.",
    account_enabled_tooltip: "Esta conta está a sincronizar.",
    account_pause_tooltip: "Pausar a sincronização",
    account_paused_tooltip: "A sincronização desta conta está em pausa.",
    account_resume_tooltip: "Retomar a sincronização",
    app_password_create_link: "Criar uma palavra-passe de aplicação",
    edit_account_tooltip: "Editar conta",
    gmail_sync_continue: "Continuar",
    gmail_sync_open_google: "Abrir as definições da conta",
    gmail_sync_step_1:
      "Ative a verificação em dois passos na sua conta, se ainda não estiver ativa.",
    gmail_sync_step_3:
      "Nas definições da sua caixa de correio, selecione “Mostrar no IMAP” para “Todo o correio”, “Correio enviado” e as suas etiquetas, e defina os limites de tamanho das pastas como “Não limitar”.",
    gmail_sync_title: "Criar uma palavra-passe de aplicação",
    gmail_wizard_password_label: "Palavra-passe de aplicação",
    gmail_wizard_progress: "Passo {{current}} de {{total}}",
    gmail_wizard_reveal_password: "Mostrar a palavra-passe de aplicação",
    gmail_wizard_step_1_action: "Abrir a verificação em dois passos",
    gmail_wizard_step_2_title: "Crie uma palavra-passe de aplicação",
    gmail_wizard_step_3_title: "Disponibilize todo o seu correio",
    gmail_wizard_step_4_title: "Introduza o seu endereço de e-mail",
    last_sync_tooltip: "Quando esta conta foi sincronizada pela última vez",
    not_synced_tooltip: "Esta conta ainda não foi sincronizada.",
    remove_account_tooltip: "Remover conta",
    show_reply_buttons: "Mostrar botões de resposta",
    show_reply_buttons_description:
      "Mostra os botões Responder e Reencaminhar abaixo de cada mensagem. Continua a poder responder a partir do menu da mensagem ou com atalhos de teclado.",
    show_inbox_footer: "Mostrar rodapé da lista de e-mails",
    show_inbox_footer_description:
      "Mostra a utilização do armazenamento, as ligações legais e a atividade recente dos dispositivos abaixo da lista de e-mails.",
    show_side_panel: "Mostrar o painel lateral",
    sync_now_tooltip: "Sincronizar agora",
    purge_locked_folder_on_delete: "Destruir conteúdo de pastas protegidas",
    purge_locked_folder_on_delete_description:
      "Pré-seleciona a destruição permanente do correio quando elimina uma pasta protegida por palavra-passe",
    settings_view_mode: "Vista das definições",
    settings_view_mode_description:
      "Abrir as definições numa página completa ou numa janela pop-up",
    quick_settings: "Definições",
    see_all_settings: "Ver todas as definições",
    quick_inbox_list: "Lista da caixa de entrada",
    quick_layout: "Esquema",
    quick_pane_hidden: "Oculto",
    quick_more_appearance: "Mais temas",
    quick_preview_text: "Texto de pré-visualização",
    quick_sender_pictures: "Fotos do remetente",
    quick_inbox_categories: "Categorias da caixa de entrada",
    quick_manage_categories: "Gerir categorias",
    quick_categories_turned_on: "Categorias da caixa de entrada ativadas",
    quick_categories_turned_off: "Categorias da caixa de entrada desativadas",
    sender_pictures: "Fotos do remetente",
    date_headers: "Cabeçalhos de grupo",
    date_headers_description:
      "Agrupa os e-mails sob cabeçalhos como Hoje e Semana passada ou, ao ordenar por remetente, sob cada remetente. Cada cabeçalho pode recolher o seu grupo.",
    sender_pictures_description:
      "Mostra a foto ou as iniciais do remetente junto a cada mensagem na sua caixa de entrada.",
    sender_logos: "Logótipos de empresas",
    sender_logos_description:
      "Mostra os logótipos das empresas que lhe enviam e-mails. O Aster Mail obtém cada logótipo através do servidor usando o domínio do remetente.",
    fam_welcome_step1_title: "Bem-vindo ao seu plano familiar",
    fam_welcome_step1_desc:
      "Cada pessoa da sua família tem a sua própria caixa de entrada privada e encriptada, separada da sua.",
    fam_welcome_step1_point1:
      "Cada membro recebe o seu próprio endereço @{{domain}}",
    fam_welcome_step1_point2:
      "Os membros não podem ver os e-mails uns dos outros",
    fam_welcome_step1_point3: "Encriptação pós-quântica entre contas Aster",
    fam_welcome_step2_title:
      "Um único armazenamento partilhado, sob o seu controlo",
    fam_welcome_step2_desc:
      "O seu plano inclui um armazenamento partilhado. Decida quanto cada membro recebe e ajuste a qualquer momento.",
    fam_welcome_step2_point1:
      "Atribua armazenamento a cada membro ao convidá-lo",
    fam_welcome_step2_point2:
      "Mova armazenamento entre membros com um controlo deslizante",
    fam_welcome_step2_point3:
      "Os membros só veem a sua própria utilização - nada mais",
    fam_welcome_step3_title: "Segurança para toda a família",
    fam_welcome_step3_desc:
      "Defina políticas que se aplicam a todos os membros: exija 2FA, limite sessões e controle o acesso.",
    fam_welcome_step3_point1:
      "Exija autenticação de dois fatores para todos os membros",
    fam_welcome_step3_point2:
      "Defina tempos limite de sessão e limites de dispositivos para toda a organização",
    fam_welcome_step3_point3:
      "Veja registos de atividade e a conformidade dos membros num relance",
    fam_welcome_summary: "{{count}} membros, {{storage}}",
    fam_welcome_setup: "Configurar família",
    fam_welcome_step_aria: "Passo {{number}}: {{title}}",
    account_recovery_title: "Recuperação da conta",
    account_recovery_desc:
      "Métodos que lhe permitem voltar à sua conta e desbloquear os seus dados encriptados se se esquecer da palavra-passe.",
    recovery_status_protected: "Restauração completa protegida",
    recovery_status_protected_desc:
      "Tem um método de recuperação de dados. Se se esquecer da palavra-passe, não perde o seu correio encriptado.",
    recovery_status_at_risk: "Em risco: nenhum método de recuperação offline",
    recovery_status_at_risk_desc:
      "Sem códigos de recuperação, esquecer a palavra-passe bloqueia permanentemente o seu correio encriptado.",
    recovery_codes_row: "Códigos de recuperação",
    recovery_codes_row_desc:
      "Seis códigos de utilização única que restauram a sua conta e todos os dados encriptados.",
    recovery_codes_generate: "Gerar códigos",
    recovery_codes_regenerate: "Gerar códigos novamente",
    recovery_codes_regenerate_warning:
      "Os seus códigos atuais deixam de funcionar assim que obtiver novos.",
    recovery_codes_show: "Mostrar códigos",
    recovery_codes_get_new_title: "Obter novos códigos de recuperação?",
    recovery_codes_confirm_title: "Confirme que é você",
    recovery_codes_confirm_desc:
      "Introduza a sua palavra-passe para ver os seus códigos de recuperação.",
    recovery_codes_title: "Os seus códigos de recuperação",
    recovery_codes_status:
      "Criados em {{date}}. Restam {{remaining}} de {{total}}.",
    recovery_codes_short_notice:
      "Os seus códigos de recuperação usam um formato antigo e mais curto. Continuam a funcionar. Para uma proteção mais forte, obtenha novos códigos quando lhe for conveniente.",
    recovery_codes_mismatch_notice:
      "Os códigos de recuperação guardados não correspondem a esta conta, pelo que a cópia de segurança de recuperação não pode ser atualizada. Para resolver, obtenha novos códigos. Nada muda até o fazer.",
    recovery_codes_unconfirmed_notice:
      "Os seus novos códigos de recuperação não foram confirmados, por isso não conte com nenhuma cópia guardada. Obtenha novos códigos e introduza a palavra-passe para concluir.",
    recovery_codes_low:
      "Os seus códigos de recuperação estão a acabar. Obtenha novos códigos para não perder o acesso.",
    recovery_codes_used: "Usado",
    recovery_codes_unavailable:
      "Os seus códigos não estão guardados neste dispositivo. Obtenha novos códigos para os ver.",
    recovery_method_active: "Ativo",
    recovery_method_not_set: "Não definido",
    recovery_codes_saved_confirm:
      "Guarde os novos códigos antes de fechar. São apresentados apenas uma vez.",
    recovery_codes_saved_checkbox:
      "Guardei os meus códigos de recuperação num local seguro.",
    recovery_codes_backup_ahead:
      "Não foi possível guardar os seus códigos de recuperação porque este dispositivo tem uma cópia de recuperação mais recente do que a do servidor. Contacte o suporte.",
    recovery_codes_archived_pending:
      "Não foi possível guardar os seus códigos de recuperação porque chaves antigas da sua conta mudaram durante a gravação. Tente novamente.",
    recovery_codes_archived_rate_limited:
      "A sua conta atingiu o limite de tentativas com códigos de recuperação. Aguarde 30 minutos e tente novamente.",
    recovery_codes_archived_kept:
      "Os seus códigos de recuperação atuais não conseguem abrir algumas chaves antigas da sua conta. Para manter o acesso aos emails antigos, restaure essas chaves com os códigos que guardou anteriormente e depois crie novos códigos.",
    recovery_codes_save_failed:
      "Não foi possível guardar os seus códigos de recuperação no servidor. Tente novamente.",
    recovery_codes_required_save_desc:
      "Guarde estes novos códigos num local seguro. Só funcionam depois de confirmar a palavra-passe no passo seguinte. Até lá, os seus códigos atuais continuam a funcionar.",
    recovery_codes_required_verify_desc:
      "Para começar a usar os novos códigos, introduza a sua palavra-passe. Depois disso, os códigos anteriores deixam de funcionar.",
    recovery_codes_required_action: "Substituir códigos",
    recovery_codes_required_done:
      "Os seus novos códigos de recuperação estão ativos.",
    recovery_codes_already_replaced:
      "Os seus códigos de recuperação já foram substituídos noutro dispositivo.",
    legacy_phrase_row: "Frase de recuperação (legado)",
    legacy_phrase_row_desc:
      "A sua frase de recuperação atual continua válida. De agora em diante, são utilizados códigos de recuperação.",
    recovery_email_row_moved_hint:
      "As definições do e-mail de recuperação foram movidas para Segurança > Recuperação da conta",
    phrase_wrap_save_failed:
      "Não foi possível guardar a sua frase de recuperação no servidor. Tente novamente.",
    smtp_tokens: "SMTP, IMAP, POP3 e JMAP",
    smtp_tokens_description:
      "Ligue qualquer cliente de e-mail ou aplicação. Utilize a aplicação Aster Bridge acima para ter acesso completo por IMAP, POP3, SMTP e JMAP (o seu correio é desencriptado no seu dispositivo) ou gere abaixo uma credencial SMTP apenas para envio, para aplicações e scripts que só precisam de enviar a partir dos seus endereços de domínio personalizado verificados.",
    smtp_tokens_popover_description:
      "Um token SMTP é uma palavra-passe apenas para envio associada a um dos seus endereços de domínio personalizado verificados. Utilize-o para enviar correio a partir de sistemas automatizados, scripts ou serviços de terceiros através de SMTP padrão.",
    smtp_tokens_empty: "Ainda não há tokens SMTP.",
    smtp_tokens_upgrade_title: "Envie a partir das suas próprias aplicações",
    smtp_tokens_upgrade_description:
      "Gere credenciais SMTP apenas para envio para os seus domínios personalizados verificados. Disponível no Star e em planos superiores.",
    smtp_tokens_upgrade_cta: "Atualizar para Star",
    smtp_tokens_no_domain_title:
      "Adicione primeiro um domínio personalizado verificado",
    smtp_tokens_no_domain_description:
      "Os tokens SMTP só podem ser associados a um endereço de domínio personalizado verificado. Adicione e verifique um domínio personalizado para começar.",
    smtp_tokens_add_domain_cta: "Adicionar um domínio personalizado",
    smtp_token_generate: "Gerar token",
    smtp_token_create_title: "Gerar token SMTP",
    smtp_token_create_description:
      "Atribua um nome a este token e escolha o endereço verificado a partir do qual pode enviar correio.",
    smtp_token_name_label: "Nome",
    smtp_token_name_placeholder: "p. ex.: Remetente de newsletter",
    smtp_token_address_label: "Enviar de",
    smtp_token_address_hint:
      "O correio enviado com este token vai parecer vir deste endereço.",
    smtp_token_create_failed:
      "Não foi possível criar o token. Tente novamente.",
    smtp_token_error_forbidden:
      "Não foi possível criar um token para este endereço. Verifique se o seu plano inclui tokens SMTP, se ainda não atingiu o limite de tokens, se o endereço está ativado e se o respetivo domínio está verificado.",
    smtp_token_error_plan_required:
      "Os tokens SMTP exigem um plano pago. Para criar um token, atualize o seu plano.",
    smtp_token_error_limit_reached:
      "Atingiu o limite de tokens. Para criar outro, revogue um token que já não utilize.",
    smtp_token_error_unavailable:
      "Os tokens SMTP não estão disponíveis para esta conta. Se precisar de ajuda, contacte o suporte.",
    smtp_token_error_address_disabled:
      "Este endereço está desativado. Para criar um token para este endereço, ative-o primeiro.",
    smtp_token_error_address_unverified:
      "Este endereço não pode ser utilizado com tokens SMTP. Verifique se pertence a um domínio personalizado ativo e verificado.",
    smtp_token_error_conflict:
      "Já existe um token ativo para este endereço. Revogue-o primeiro para gerar um novo.",
    smtp_token_ready_title: "Token criado",
    smtp_token_ready_description:
      "Copie agora estas definições para o seu cliente de e-mail ou aplicação. A palavra-passe é apresentada apenas uma vez e não pode ser recuperada.",
    smtp_token_host: "Servidor",
    smtp_token_port: "Porta",
    smtp_token_security: "Segurança",
    smtp_token_username: "Nome de utilizador",
    smtp_token_password: "Palavra-passe",
    smtp_token_copy_all: "Copiar tudo",
    smtp_token_last_used: "Última utilização",
    smtp_token_never_used: "Nunca",
    smtp_token_details_title: "Detalhes de configuração",
    smtp_token_details_description:
      "Utilize estas definições para ligar o seu cliente de e-mail ou a sua app.",
    smtp_token_password_hidden: "Oculta",
    smtp_token_password_hidden_note:
      "A palavra-passe aparece apenas uma vez, quando gera o token, e não pode ser mostrada novamente. Se já não a tiver, revogue este token e gere um novo.",
    smtp_token_rename_title: "Mudar o nome do token",
    smtp_token_rename_description:
      "Mudar o nome não altera a palavra-passe nem as definições nas suas apps.",
    smtp_token_renamed_toast: "Nome do token alterado",
    smtp_token_rename_failed:
      "Não foi possível mudar o nome do token. Tente novamente.",
    smtp_token_rename_unavailable:
      "Ainda não é possível mudar o nome. Tente novamente mais tarde.",
    smtp_token_rename_invalid: "Introduza um nome com até 64 caracteres.",
    smtp_token_revoke_title: "Revogar token?",
    smtp_token_revoke_message:
      "Isto revoga permanentemente {{ name }}. Qualquer aplicação que o utilize deixa de poder enviar correio.",
    smtp_token_revoked_toast: "Token SMTP revogado",
    smtp_token_revoke_failed_toast:
      "Não foi possível revogar o token SMTP. Tente novamente.",
    smtp_token_not_e2e_title:
      "As mensagens enviadas com tokens SMTP não têm encriptação de ponta a ponta",
    smtp_token_not_e2e_body:
      "O correio enviado através de um token SMTP é protegido por TLS em trânsito e armazenado com encriptação de acesso zero nos nossos servidores, mas não tem encriptação de ponta a ponta. O Aster não pode aplicar encriptação de ponta a ponta a correio originado fora das aplicações Aster. Utilize tokens SMTP apenas para correio automatizado ou transacional em que a encriptação de ponta a ponta não seja necessária.",
    fam_org_sec_member_notice:
      "Estas regras de segurança são definidas pelo proprietário do plano e aplicam-se à sua conta.",
    fam_org_sec_saved: "Definições de segurança atualizadas",
    fam_org_sec_unsaved: "Tem alterações não guardadas",
    fam_org_sec_discard: "Descartar",
    fam_org_sec_apply: "Aplicar alterações",
    fam_org_sec_confirm_title: "Aplicar definições de segurança?",
    fam_org_sec_confirm_desc:
      "Estas alterações serão aplicadas imediatamente a todos os membros.",
    fam_org_sec_confirm_on: "Ativado",
    fam_org_sec_confirm_off: "Desativado",
    fam_org_sec_confirm_cancel: "Cancelar",
    fam_org_sec_confirm_apply: "Aplicar",
    fam_org_event_group_member_added: "Membro adicionado ao grupo",
    fam_org_event_group_member_removed: "Membro removido do grupo",
    fam_org_captcha_required: "Conclua o captcha para enviar um convite.",
    fam_org_left_title: "Saiu do plano familiar",
    fam_org_left_desc:
      "A sua conta continua ativa. Pode voltar a aderir a qualquer momento com um novo convite.",
    fam_org_invite_summary:
      "Este membro recebe {{member}}. Vão restar {{free}} do seu conjunto familiar de {{pool}} para os restantes.",
    fam_org_invite_summary_over:
      "{{member}} excede a capacidade do seu conjunto familiar. Só há {{avail}} disponíveis, por isso escolha um valor mais pequeno.",
    fam_org_action_failed: "Algo correu mal. Tente novamente.",
    fam_org_invite_exists:
      "Já existe um convite pendente para este endereço de e-mail.",
    plan_desc_ghost_aliases:
      "Envie de um endereço aleatório que esconde a sua identidade",
    plan_desc_advanced_aliases:
      "Avatares, fixação de remetentes e regras por alias",
    plan_desc_catch_all:
      "Receba mensagens enviadas a qualquer endereço do seu domínio",
    plan_desc_apps:
      "Ligue qualquer aplicação de e-mail através do Aster Bridge",
    plan_desc_vanguard: "Defesa extra contra phishing e rastreadores",
    plan_desc_smart_folders:
      "Pastas que se preenchem sozinhas com as suas regras",
    plan_desc_folder_lock:
      "Bloqueie pastas privadas com uma segunda palavra-passe",
    plan_desc_external_accounts:
      "Leia as suas outras caixas de correio dentro do Aster",
    plan_desc_alias_directory:
      "Os novos aliases são criados à medida que o correio chega",
    plan_desc_multi_accounts:
      "Mantenha várias contas com sessão iniciada ao mesmo tempo",
    plan_desc_instant_alias_delete: "Remova aliases sem esperar 30 dias",
    plan_desc_encrypted_exports:
      "Transfira o seu correio num arquivo encriptado",
    plan_desc_support_dedicated:
      "Chat ao vivo com um contacto que conhece a sua conta",
    plan_desc_early_access: "Experimente novidades antes de todos",
    plan_feat_storage_50: "50 GB de armazenamento encriptado",
    plan_feat_storage_500: "500 GB de armazenamento encriptado",
    plan_feat_storage_5tb: "5 TB de armazenamento encriptado",
    plan_feat_aliases_15: "15 aliases de e-mail",
    plan_feat_aliases_unlimited: "Aliases de e-mail ilimitados",
    plan_feat_domains_5: "5 domínios personalizados",
    plan_feat_domains_30: "30 domínios personalizados",
    plan_feat_domains_unlimited: "Domínios personalizados ilimitados",
    plan_feat_attachments_50: "50 MB de anexos",
    plan_feat_attachments_100: "100 MB de anexos",
    plan_feat_attachments_250: "250 MB de anexos",
    plan_feat_mail_rules_unlimited: "Regras de e-mail ilimitadas",
    plan_feat_e2ee: "Encriptação de ponta a ponta",
    plan_feat_zero_knowledge: "Arquitetura de acesso zero",
    plan_feat_tracker: "Bloqueio de rastreadores e imagens remotas",
    plan_feat_advanced_aliases: "Aliases avançados",
    plan_feat_catch_all: "Endereço de e-mail catch-all",
    plan_feat_auto_forward: "Encaminhamento automático e resposta de férias",
    plan_feat_priority_support: "Suporte prioritário",
    plan_feat_imap_smtp:
      "Utilize a sua aplicação de e-mail favorita (através do Aster Bridge)",
    plan_feat_folder_lock: "Bloqueio de pastas",
    plan_feat_smart_folders: "Pastas inteligentes",
    plan_feat_vanguard: "Aster Vanguard",
    plan_feat_read_receipts: "Confirmação de leitura",
    fam_org_invite_pool_title: "Armazenamento partilhado da família",
    fam_org_invite_alloc: "Atribuído",
    fam_org_invite_this_member: "Este membro",
    fam_org_invite_available: "Disponível",
    fam_org_invite_over: "Acima do limite do conjunto",
    app_lock_attempts_remaining: "Restam {{count}} tentativas",
    app_lock_choose_mode: "Escolha o tipo de bloqueio",
    app_lock_mode_numeric: "PIN numérico",
    app_lock_mode_numeric_desc: "Utilize um código numérico",
    app_lock_mode_text: "Frase-passe de texto",
    app_lock_mode_text_desc: "Utilize uma frase-passe personalizada",
    app_lock_set_passphrase: "Definir frase-passe",
    app_lock_confirm_passphrase: "Confirmar frase-passe",
    app_lock_text_placeholder: "Introduza a frase-passe",
    app_lock_passphrase_mismatch:
      "As frases-passe não coincidem. Tente novamente.",
    app_lock_passphrase_too_short:
      "A frase-passe tem de ter pelo menos 4 caracteres",
    duress_pin: "PIN de coação",
    duress_pin_description:
      "Um PIN oculto que apaga os dados locais em vez de desbloquear",
    duress_pin_setup: "Configurar",
    duress_pin_change: "Alterar PIN de coação",
    duress_pin_remove: "Remover",
    duress_pin_verify_identity: "Verifique a sua identidade",
    duress_pin_verify_identity_desc:
      "Introduza a palavra-passe da sua conta para configurar um PIN de coação.",
    duress_pin_verify_identity_totp_desc:
      "Introduza a palavra-passe da sua conta e o código de autenticação de dois fatores.",
    duress_pin_password_label: "Palavra-passe da conta",
    duress_pin_totp_label: "Código de autenticação de dois fatores",
    duress_pin_set: "Definir PIN de coação",
    duress_pin_confirm: "Confirme o PIN de coação",
    duress_pin_enabled_toast: "PIN de coação definido",
    duress_pin_disabled_toast: "PIN de coação removido",
    duress_pin_cleared_length_change:
      "O seu PIN de coação foi removido porque o formato de bloqueio mudou. Configure-o novamente.",
    duress_pin_changed_toast: "PIN de coação atualizado",
    duress_pin_matches_regular:
      "O PIN de coação não pode ser igual ao seu PIN normal",
    duress_pin_enter_to_remove: "Introduza o seu PIN de coação para o remover",
    duress_pin_invalid_credentials:
      "Palavra-passe ou código de autenticação incorretos",
    duress_pin_how_it_works: "Como funciona o seu PIN de coação",
    duress_pin_how_it_works_body:
      "Se introduzir este PIN no ecrã de bloqueio, o Aster Mail apaga imediatamente todos os dados guardados localmente neste dispositivo e termina a sua sessão. A sua conta não é eliminada. O seu correio e os seus dados encriptados permanecem nos servidores da Aster e pode restaurá-los iniciando sessão novamente.",
    duress_pin_confirm_setup: "Configurar PIN de coação",
    inbox_categories: "Categorias da caixa de entrada",
    inbox_categories_short: "Organize a sua caixa de entrada em separadores",
    inbox_categories_description:
      "Organiza a sua caixa de entrada em separadores como Promoções, Redes sociais e Notificações. A organização acontece de forma privada no seu dispositivo - as categorias nunca são enviadas para o servidor.",
    categories_title: "Categorias",
    categories_description:
      "Escolha que separadores de categoria aparecem na sua caixa de entrada e crie os seus próprios. Toda a organização acontece localmente no seu dispositivo.",
    category_forums: "Discussões",
    category_finance: "Finanças",
    category_travel: "Viagens",
    category_shopping: "Compras",
    category_info_primary:
      "Tudo o que não corresponde a outra categoria. Sempre ativa.",
    category_info_promotions: "E-mails de marketing, ofertas e promoções.",
    category_info_social: "Notificações de redes sociais e comunidades.",
    category_info_updates: "Recibos, confirmações e notificações de serviço.",
    category_info_forums:
      "Mensagens de listas de correio, fóruns e grupos de discussão.",
    category_info_finance:
      "Extratos, faturas e alertas de bancos e serviços financeiros.",
    category_info_travel:
      "Reservas, itinerários e confirmações de companhias aéreas, hotéis e serviços de transporte.",
    category_info_shopping:
      "Confirmações de encomendas, atualizações de envio e avisos de entrega.",
    category_info_custom:
      "E-mails que correspondem às suas regras personalizadas para esta categoria.",
    muted_categories: "Categorias silenciadas",
    muted_categories_description:
      "Ative uma categoria para silenciar as respetivas notificações. As categorias silenciadas continuam a receber correio e aparecem na sua caixa de entrada.",
    muted_categories_empty:
      "Ative as categorias da caixa de entrada para escolher quais pretende silenciar.",
    learn_from_moves: "Aprender com as suas mudanças",
    learn_from_moves_description:
      "Quando move um e-mail para uma categoria, pode escolher enviar para lá também os e-mails futuros desse remetente. As suas escolhas ficam encriptadas e nunca são partilhadas connosco.",
    forget_learned_senders: "Esquecer remetentes aprendidos ({{count}})",
    forget_learned_senders_one: "Esquecer remetentes aprendidos ({{count}})",
    forget_learned_senders_title: "Esquecer os remetentes aprendidos?",
    forget_learned_senders_description:
      "Os e-mails destes remetentes voltam a ser organizados automaticamente. Os e-mails que moveu ficam onde os colocou.",
    forget_learned_senders_confirm: "Esquecer",
    custom_categories_title: "Categorias personalizadas",
    custom_categories_tutorial:
      "Crie a sua própria categoria. Classifique o correio pelo domínio do remetente ou por uma palavra-chave do assunto.",
    custom_category_locked_badge: "Bloqueado",
    add_category: "Adicionar categoria",
    no_custom_categories: "Ainda não há categorias personalizadas.",
    category_name_required: "Introduza um nome para esta categoria.",
    category_rule_required:
      "Adicione pelo menos um domínio ou palavra-chave para correspondência.",
    template_name_required: "Introduza um nome para este modelo.",
    template_content_required: "Adicione conteúdo a este modelo.",
    category_domains_invalid:
      "Domínios inválidos: {{list}}. Utilize um domínio real como example.com.",
    category_keywords_invalid:
      "Palavras-chave inválidas: {{list}}. Utilize apenas palavras simples.",
    category_expand: "Expandir",
    category_collapse: "Recolher",
    delete_category_title: "Eliminar categoria?",
    delete_category_description:
      "Esta ação elimina permanentemente “{{name}}” e não pode ser desfeita.",
    custom_categories_locked: "Organize o e-mail em categorias criadas por si.",
    custom_categories_limit_reached:
      "Atingiu o limite de categorias personalizadas do seu plano. Atualize o plano para obter mais.",
    edit_custom_category: "Editar categoria",
    new_custom_category: "Nova categoria",
    category_name: "Nome",
    category_name_placeholder: "p. ex.: Newsletters",
    category_icon: "Ícone",
    category_color: "Cor",
    category_color_accent: "Destaque",
    category_color_blue: "Azul",
    category_color_green: "Verde",
    category_color_amber: "Âmbar",
    category_color_violet: "Violeta",
    category_color_teal: "Verde-azulado",
    category_color_cyan: "Ciano",
    category_color_rose: "Rosa",
    category_color_pink: "Fúcsia",
    category_color_slate: "Ardósia",
    category_match_domains: "Corresponder domínios do remetente",
    category_match_domains_placeholder: "example.com, news.example.org",
    category_match_domains_help:
      "Lista de domínios de remetentes separados por vírgulas. O correio destes domínios vai para esta categoria.",
    category_match_keywords: "Corresponder palavras-chave do assunto",
    category_match_keywords_placeholder: "newsletter, resumo",
    category_match_keywords_help:
      "Palavras separadas por vírgulas. Se alguma aparecer no assunto, o e-mail vai para esta categoria.",
    category_tutorial_text:
      "Sugestão: uma categoria personalizada corresponde quando o domínio do remetente ou o assunto contém alguma das suas palavras-chave. As categorias personalizadas são verificadas antes das predefinidas, por isso têm sempre prioridade.",
    html_content_section_title: "Conteúdo HTML",
    html_rendering_mode_label: "Bloquear a apresentação de HTML",
    html_rendering_mode_description:
      "Mostra os e-mails recebidos como texto simples para evitar o rastreio, a falsificação de esquema e o phishing visual",
    prefer_plain_text_label: "Preferir texto simples",
    prefer_plain_text_description:
      "Quando o remetente inclui uma versão em texto simples, abre-a em vez da versão HTML. Os e-mails sem essa versão são apresentados normalmente.",
    plain_text_compose_label: "Compor em texto simples",
    plain_text_compose_description:
      "As novas mensagens, respostas e reencaminhamentos começam em texto simples. Pode mudar cada mensagem na barra de ferramentas.",
    family_plan_title: "Plano familiar",
    family_plan_subtitle:
      "Gira os membros e o armazenamento do seu grupo familiar",
    family_members: "Membros",
    family_storage_pool: "Armazenamento partilhado",
    family_storage_allocated: "{{used}} de {{total}} atribuídos",
    family_invite_member: "Convidar membro",
    family_invite_link: "Copiar ligação de convite",
    family_invite_by_email: "Convidar por e-mail",
    family_invite_email_placeholder: "membro@exemplo.com",
    family_invite_storage: "Armazenamento para este membro",
    family_invite_send: "Enviar convite",
    family_invite_copy_link: "Copiar ligação",
    family_invite_sent: "Convite enviado",
    family_invite_link_copied: "Ligação de convite copiada",
    family_invite_expires: "Expira em {{date}}",
    family_invite_pending: "Pendente",
    family_invite_revoke: "Revogar",
    family_invitations_heading: "Convites para o plano familiar",
    family_invitation_message: "{{ name }} convidou-o para o plano {{ plan }}",
    family_invitation_accept: "Aceitar",
    family_invitation_decline: "Recusar",
    family_invitation_join: "Aderir ao plano",
    family_invitation_joined: "Aderiu ao plano {{ plan }}",
    family_invitation_declined: "Convite recusado",
    family_invitation_changed:
      "Este convite foi alterado. Reveja-o e tente novamente.",
    family_invitation_retry:
      "Não foi possível contactar o Aster. Verifique a sua ligação e tente novamente.",
    family_invitation_gone:
      "Este convite expirou, foi cancelado ou já foi utilizado. Peça ao proprietário do plano que envie um novo.",
    family_invitation_full:
      "Este plano já não tem lugar. Peça a {{ name }} que liberte espaço e tente novamente.",
    family_invitation_unavailable:
      "De momento, não pode aderir a este plano. Peça mais informações a {{ name }}.",
    family_invitation_other_family:
      "Já pertence a um plano familiar de {{ name }}. Para aceitar este convite, saia primeiro desse plano.",
    family_invitation_own_family:
      "Já tem um plano familiar próprio. Para aceitar este convite, transfira ou cancele primeiro o seu plano.",
    family_invitation_not_eligible:
      "Uma caixa de correio partilhada não pode aderir a um plano familiar. Para aceitar este convite, utilize a sua conta pessoal.",
    family_invitation_other_account_title: "Este convite é para outra conta",
    family_invitation_other_account:
      "Tem sessão iniciada como {{ email }}. Para aderir, mude para a conta convidada.",
    family_invitation_switch: "Mudar para {{ email }}",
    family_invitation_use_another: "Utilizar outra conta",
    family_invitation_already_member: "Já pertence a este plano familiar",
    family_invitation_signed_out:
      "Para aderir, inicie sessão ou crie uma conta. É adicionado ao plano assim que iniciar sessão.",
    family_invitation_confirm_title: "Aderir ao plano {{ plan }}?",
    family_invitation_ends_card:
      "O seu plano {{ plan }} termina assim que aderir e não volta a ser cobrado. O tempo restante não é reembolsado.",
    family_invitation_ends_app_store:
      "O seu plano {{ plan }} termina assim que aderir. A sua subscrição da App Store não é cancelada, por isso cancele-a na App Store para evitar mais cobranças.",
    family_invitation_ends_google_play:
      "O seu plano {{ plan }} termina assim que aderir. A sua subscrição do Google Play não é cancelada, por isso cancele-a no Google Play para evitar mais cobranças.",
    family_invitation_ends_prepaid:
      "O seu plano {{ plan }} termina assim que aderir. Perde o tempo pré-pago restante, que não é reembolsado.",
    family_invitation_ends_lifetime:
      "O seu plano {{ plan }} vitalício termina assim que aderir e não é reembolsado.",
    family_invitation_shares_address:
      "{{ name }} verá o seu endereço principal, {{ email }}.",
    family_invitation_open_link:
      "Esta ligação funciona uma vez. Se aderir, é utilizada para {{ email }}.",
    family_invitation_two_factor:
      "Esta família exige a autenticação de dois fatores. Se a sua estiver desativada, ative-a depois de aderir.",
    family_invitation_info_title: "O que significa aderir",
    family_invitation_info_features:
      "Recebe as funcionalidades do plano na sua própria conta, e o proprietário do plano paga por elas.",
    family_invitation_info_visible:
      "O proprietário do plano vê o seu endereço principal, quando aderiu, quanto armazenamento utiliza e se a autenticação de dois fatores está ativada. Os outros membros veem o mesmo, exceto a autenticação de dois fatores.",
    family_invitation_info_private:
      "O proprietário do plano não pode ler o seu correio nem ver a sua palavra-passe.",
    family_invitation_info_rules:
      "O proprietário do plano pode definir regras de segurança e escolher durante quanto tempo o spam e o lixo são guardados.",
    family_invitation_info_paid_plan:
      "Se já paga por um plano, este termina assim que aderir, e o tempo restante não é reembolsado. Se subscreveu através da App Store ou do Google Play, cancele também a subscrição aí, porque aderir não a cancela.",
    family_invitation_storage: "Inclui {{ size }} de armazenamento para si",
    family_invitation_storage_shared: "Inclui armazenamento partilhado",
    family_invite_self:
      "Não pode convidar-se a si próprio. Introduza o endereço de outra pessoa.",
    family_invite_member_exists:
      "Esta pessoa já pertence ao seu plano familiar.",
    family_join_benefits_heading: "O que obtém",
    family_join_benefit_private_inbox:
      "A sua própria caixa de entrada privada e encriptada",
    family_join_benefit_separate: "Separada de outros membros da família",
    family_join_benefit_e2e: "E-mail com encriptação ponto a ponto",
    family_join_benefit_no_tracking: "Sem anúncios, sem rastreamento",
    family_join_signed_in_as: "Sessão iniciada como {{ email }}",
    family_member_owner: "Proprietário",
    family_member_member: "Membro",
    family_member_grace: "Período de carência",
    family_member_storage: "{{used}} de {{limit}} utilizados",
    family_remove_member: "Remover membro",
    family_remove_confirm_title: "Remover {{name}}?",
    family_remove_confirm_body:
      "{{name}} terá 30 dias de acesso antes de o plano voltar ao Gratuito. O correio e os dados continuam com essa pessoa.",
    family_remove_confirm_action: "Remover membro",
    family_transfer_admin: "Transferir administração",
    family_transfer_confirm_title: "Transferir administração para {{name}}?",
    family_transfer_confirm_body:
      "{{name}} passa a ser o proprietário do grupo e a gerir a faturação. Passa a ser um membro normal.",
    family_transfer_confirm_action: "Transferir administração",
    family_leave: "Sair do plano familiar",
    family_leave_confirm_title: "Sair do plano familiar?",
    family_leave_confirm_body:
      "Terá 30 dias de acesso antes de o seu plano voltar ao Gratuito. O seu correio e os seus dados continuam consigo.",
    family_leave_confirm_action: "Sair",
    family_join_title: "Aderir a um plano familiar no Aster Mail",
    family_join_create_account: "Criar conta e aderir",
    family_join_login: "Iniciar sessão e aderir",
    invite_title_named: "{{ name }} enviou-lhe um convite para o Aster Mail",
    invite_title_generic: "Recebeu um convite para o Aster Mail",
    invite_subtitle:
      "O Aster Mail é um e-mail de acesso zero, encriptado ponto a ponto. Guardamos o seu correio encriptado com chaves que só estão na sua posse.",
    invite_discount_line:
      "Registe-se agora e obtenha {{ percent }}% de desconto no seu primeiro plano.",
    invite_benefits_heading: "O que obtém",
    invite_benefit_zero_access:
      "E-mail de acesso zero, encriptado ponto a ponto",
    invite_benefit_no_ads: "Sem anúncios, sem rastreamento",
    invite_benefit_open_source:
      "Código aberto que qualquer pessoa pode revisar",
    invite_cta_create_account: "Obter o meu desconto de {{ percent }}%",
    invite_cta_sign_in: "Já tem uma conta? Iniciar sessão",
    invite_not_found_title: "Este link de convite não está disponível",
    invite_not_found_body:
      "Pode ter expirado ou o link pode estar incorreto. Ainda pode criar uma conta gratuita no Aster Mail.",
    invite_not_found_cta_register: "Criar a sua conta",
    invite_not_found_cta_sign_in: "Iniciar sessão",
    family_join_invalid_title: "Este convite não está disponível",
    family_join_terms_prefix: "Ao aderir, concorda com os nossos",
    family_join_terms_link: "Termos de Serviço",
    family_join_terms_and: "e",
    family_join_privacy_link: "Política de Privacidade",
    family_plan_grace:
      "Este plano está em período de carência e terminará em {{date}}.",
    family_storage_edit: "Editar armazenamento",
    family_storage_save: "Guardar",
    family_seats_used: "{{used}} de {{max}} lugares utilizados",
    plan_type_individual: "Individual",
    plan_type_family: "Família",
    family_duo_tagline: "2 membros - casais e parceiros",
    family_plan_tagline: "Até 6 membros",
    family_shared_aliases: "Aliases partilhados da família",
    family_feat_members_2: "2 membros, contas separadas",
    family_feat_members_6: "Até 6 membros, contas separadas",
    family_feat_everything_nova: "Tudo do Nova, para cada membro",
    family_feat_everything_supernova: "Tudo do Supernova, para cada membro",
    family_feat_pool_1tb:
      "1 TB partilhado, atribuído de forma privada a cada membro",
    family_feat_pool_3tb:
      "3 TB partilhados, atribuídos de forma privada a cada membro",
    family_feat_invite: "Convite por link ou e-mail",
    family_feat_domain_sharing: "Partilha de domínios entre membros",
    family_feat_security_policies: "Políticas de segurança (2FA obrigatória)",
    family_feat_admin_transfer: "Transferência da função de administrador",
    family_feat_org_groups: "Grupos da organização e listas de distribuição",
    family_feat_activity_log: "Registo de atividade e trilho de auditoria",
    family_feat_org_filters: "Filtros de e-mail para toda a organização",
    family_feat_retention: "Políticas de retenção de dados",
    family_feat_storage_controls: "Controlos de armazenamento por membro",
    family_admin_controls:
      "Controlos de armazenamento por membro para o administrador",
    family_tab_overview: "Visão geral",
    family_tab_members: "Membros",
    family_tab_groups: "Grupos",
    family_tab_activity: "Atividade",
    family_tab_filters: "Filtros",
    family_tab_domains: "Domínios",
    family_tab_security: "Segurança",
    family_tab_retention: "Retenção",
    family_groups_empty: "Ainda não há grupos.",
    family_groups_create: "Criar",
    family_groups_name_placeholder: "Nome do grupo",
    family_groups_email_prefix_placeholder: "Prefixo de e-mail (opcional)",
    family_groups_no_members: "Ainda não há membros.",
    family_groups_add_member: "Adicionar membro",
    family_groups_created: "Grupo criado",
    family_groups_deleted: "Grupo eliminado",
    family_groups_member_added: "Membro adicionado",
    family_groups_member_removed: "Membro removido",
    family_groups_load_failed:
      "Não foi possível carregar os grupos. Tente novamente.",
    family_groups_create_failed:
      "Não foi possível criar o grupo. Tente novamente.",
    family_groups_delete_failed:
      "Não foi possível eliminar o grupo. Tente novamente.",
    family_activity_events: "{{count}} eventos",
    family_activity_events_plural: "{{count}} eventos",
    family_activity_all_events: "Todos os eventos",
    family_activity_empty: "Ainda não há atividade.",
    family_activity_load_more: "Carregar mais",
    family_activity_load_failed:
      "Não foi possível carregar a atividade. Tente novamente.",
    family_filters_subtitle:
      "Os filtros aplicam-se às caixas de entrada de todos os membros da família.",
    family_filters_new: "Novo filtro",
    family_filters_name_placeholder: "Nome do filtro",
    family_filters_value_placeholder: "Valor (domínio, e-mail, palavra-chave)",
    family_filters_field_from: "Remetente (de)",
    family_filters_field_to: "Destinatário (para)",
    family_filters_field_domain: "Domínio",
    family_filters_field_subject: "Assunto",
    family_filters_action_trash: "Mover para o Lixo",
    family_filters_action_block: "Bloquear",
    family_filters_action_archive: "Arquivar",
    family_filters_action_mark_read: "Marcar como lida",
    family_filters_create: "Criar filtro",
    family_filters_empty: "Ainda não há filtros da organização.",
    family_filters_created: "Filtro criado",
    family_filters_deleted: "Filtro eliminado",
    family_filters_load_failed:
      "Não foi possível carregar os filtros. Tente novamente.",
    family_filters_create_failed:
      "Não foi possível criar o filtro. Tente novamente.",
    family_domains_subtitle:
      "Partilhe domínios personalizados para que os membros da família possam criar aliases nesses domínios.",
    family_domains_empty:
      "Nenhum domínio personalizado encontrado. Os membros podem adicionar domínios nas definições de Aliases e domínios.",
    family_domains_share: "Partilhar",
    family_domains_shared: "Domínio partilhado",
    family_domains_share_failed:
      "Não foi possível partilhar o domínio. Tente novamente.",
    family_domains_load_failed:
      "Não foi possível carregar os domínios. Tente novamente.",
    family_domains_select_member: "Selecionar membro...",
    family_security_require_2fa: "Exigir autenticação de dois fatores",
    family_security_require_2fa_hint:
      "Todos os membros têm de ativar a 2FA para aceder às suas contas",
    family_security_allow_imap: "Permitir acesso IMAP/SMTP",
    family_security_allow_imap_hint:
      "Os membros podem ligar clientes de e-mail de terceiros através do Aster Bridge",
    family_security_block_forwarding: "Bloquear reencaminhamento externo",
    family_security_block_forwarding_hint:
      "Impede que os membros reencaminhem automaticamente e-mails para fora da família",
    family_security_grace_label: "Período de carência para novos membros",
    family_security_grace_hint:
      "Dias antes de a 2FA ser obrigatória após a adesão",
    family_security_max_sessions: "Máximo de sessões ativas por membro",
    family_security_max_sessions_hint:
      "Limite os inícios de sessão simultâneos em dispositivos. Deixe em branco para não impor limite.",
    family_security_session_timeout: "Terminar sessão automaticamente após",
    family_security_session_timeout_hint:
      "Termina a sessão dos membros após N horas de inatividade.",
    family_security_save: "Guardar política de segurança",
    family_security_saved: "Política de segurança guardada",
    family_security_save_failed:
      "Não foi possível guardar a política de segurança. Tente novamente.",
    family_security_load_failed:
      "Não foi possível carregar as definições de segurança. Tente novamente.",
    family_security_compliance: "Conformidade dos membros",
    family_security_warning_2fa:
      "{{count}} membros não ativaram a autenticação de dois fatores",
    family_security_warning_2fa_plural: "{{count}} membros não ativaram a 2FA",
    family_retention_subtitle:
      "Elimina automaticamente mensagens antigas após um número definido de dias. Deixe em branco para manter para sempre.",
    family_retention_trash: "Lixo",
    family_retention_trash_hint: "Eliminar automaticamente os e-mails do Lixo",
    family_retention_spam: "Spam",
    family_retention_spam_hint:
      "Eliminar spam automaticamente (predefinição: 30 dias)",
    family_retention_sent: "Enviados",
    family_retention_sent_hint: "Eliminar automaticamente os e-mails enviados",
    family_retention_all_mail: "Todos os e-mails",
    family_retention_all_mail_hint: "Limite rígido para todas as mensagens",
    family_retention_enforce: "Aplicar a todos os membros",
    family_retention_enforce_hint:
      "Aplica estas políticas a todas as contas desta família",
    family_retention_save: "Guardar política de retenção",
    family_retention_saved: "Política de retenção guardada",
    family_retention_save_failed:
      "Não foi possível guardar a política de retenção. Tente novamente.",
    family_retention_load_failed:
      "Não foi possível carregar as definições de retenção. Tente novamente.",
    family_per_member: "Por membro",
    family_seat_upgrade_msg:
      "Todos os {{count}} lugares estão em uso. Atualize para o plano Família para ter até 6 membros.",
    family_billing_section: "Faturação",
    family_billing_empty: "Ainda não há histórico de faturação.",
    family_billing_view_all: "Ver toda a faturação",
    family_setting_up: "A configurar o seu plano familiar...",
    family_storage_updated: "Armazenamento atualizado",
    family_plan_billing_notice:
      "Está no plano {{plan_name}}. Faça a gestão de membros, armazenamento e definições no separador Família.",
    go_to_family_settings: "Ir para as definições da família",
    category_advanced_aliases: "Aliases avançados",
    feature_extra_alias_domains: "Domínios de alias adicionais",
    feature_alias_sender_pinning: "Fixação de remetente",
    feature_per_alias_rules: "Regras por alias (bloquear e filtrar)",
    feature_alias_stats_restore: "Estatísticas e restauro de aliases",
    feature_soft_delete_restore: "Eliminação reversível e restauro",
    feature_alias_directory: "Criação automática por diretório",
    feature_instant_alias_delete: "Eliminação instantânea de aliases",
    feature_reverse_alias: "Responder a partir do alias",
    first_addon_discount_applied:
      "Os seus primeiros {{months}} meses têm {{percent}}% de desconto",
    first_addon_discount_applied_singular:
      "O seu primeiro mês tem {{percent}}% de desconto",
    credits_will_be_applied:
      "Serão aplicados {{amount}} em créditos na finalização da compra",
    minimize_sidebar: "Minimizar barra lateral",
    minimize_sidebar_description:
      "Reduz a barra lateral a ícones para poupar espaço",
    create_alias_display_name_label: "Nome a apresentar (opcional)",
    create_alias_display_name_placeholder:
      "Apresentado como o nome do remetente",
    create_alias_note_label: "Nota (opcional)",
    create_alias_note_placeholder: "Visível apenas para si",
    alias_availability_on_save:
      "A disponibilidade é verificada quando guardar.",
    alias_decrypt_failed_title: "Não foi possível desencriptar este alias",
    alias_decrypt_failed_hint:
      "Os detalhes não estão disponíveis neste dispositivo. Para resolver isto, inicie sessão novamente ou restaure as suas chaves.",
    alias_orphaned_title: "Este alias continua a receber e-mails",
    alias_orphaned_hint:
      "A etiqueta foi encriptada com a sua palavra-passe anterior, pelo que este dispositivo não a consegue ler. Se se lembrar do endereço, pode restaurar a etiqueta. As mensagens enviadas para este endereço continuam a chegar, e pode ver o endereço completo no cabeçalho de qualquer mensagem entregue.",
    alias_restore_action: "Restaurar este alias",
    alias_restore_prompt:
      "Introduza o endereço. O Aster compara-o com este alias antes de restaurar a etiqueta.",
    alias_restore_placeholder: "Endereço",
    alias_restore_confirm: "Restaurar",
    alias_restore_mismatch:
      "Esse endereço não corresponde a este alias. Verifique o cabeçalho de uma mensagem entregue.",
    alias_restore_failed:
      "Não foi possível restaurar o alias. Tente novamente.",
    recently_deleted_load_failed:
      "Não foi possível carregar os seus aliases eliminados recentemente. Tente novamente.",
    ghost_aliases_info:
      "Os aliases fantasma são temporários e expiram automaticamente, pelo que não precisa de os limpar. Utilize-os para registos pontuais ou em qualquer lugar onde não queira um endereço permanente.",
    recently_deleted_aliases_title: "Eliminados recentemente",
    recently_deleted_aliases_description:
      "Restaure um alias que eliminou. Os aliases eliminados são mantidos durante um tempo limitado.",
    recently_deleted_aliases_empty: "Nenhum alias eliminado recentemente",
    alias_deleted_at: "Eliminado a {{ date }}",
    restore_alias_action: "Restaurar",
    alias_restored: "Alias restaurado",
    failed_restore_alias:
      "Não foi possível restaurar este alias. Tente novamente.",
    recently_deleted_empty_trash: "Esvaziar Lixo",
    delete_alias_permanently_action: "Eliminar permanentemente",
    purge_alias_confirm_title: "Eliminar o alias permanentemente?",
    purge_alias_confirm_message:
      "Eliminar {{ address }} permanentemente? Esta ação não pode ser anulada. O endereço permanece reservado para a sua conta, pelo que mais ninguém o poderá reclamar.",
    alias_purged: "Alias eliminado permanentemente",
    failed_purge_alias:
      "Não foi possível eliminar este alias. Tente novamente.",
    empty_trash_confirm_title: "Esvaziar Eliminados recentemente?",
    empty_trash_confirm_message:
      "Eliminar permanentemente todos os {{ count }} aliases em Eliminados recentemente? Esta ação não pode ser anulada. Os endereços permanecem reservados para a sua conta, pelo que mais ninguém os poderá reclamar.",
    empty_trash_confirm_message_one:
      "Eliminar permanentemente {{ count }} alias em Eliminados recentemente? Esta ação não pode ser anulada. O endereço permanece reservado para a sua conta, pelo que mais ninguém o poderá reclamar.",
    trash_emptied: "Eliminados recentemente esvaziado",
    failed_empty_trash:
      "Não foi possível esvaziar Eliminados recentemente. Tente novamente.",
    recently_deleted_directories_title: "Eliminados recentemente",
    recently_deleted_directories_description:
      "Restaure um diretório que eliminou. Os diretórios eliminados deixam de receber novos e-mails até serem restaurados.",
    directory_restored: "Diretório restaurado",
    failed_restore_directory:
      "Não foi possível restaurar este diretório. Tente novamente.",
    purge_directory_confirm_title: "Eliminar o diretório permanentemente?",
    purge_directory_confirm_message:
      "Eliminar permanentemente {{ key }}@{{ domain }}? Esta ação não pode ser anulada. O diretório continua reservado para a sua conta, pelo que mais ninguém o poderá reclamar.",
    directory_purged: "Diretório eliminado permanentemente",
    failed_purge_directory:
      "Não foi possível eliminar este diretório. Tente novamente.",
    empty_directory_trash_confirm_message:
      "Eliminar permanentemente todos os {{ count }} diretórios em Eliminados recentemente? Esta ação não pode ser anulada. Os diretórios continuam reservados para a sua conta, pelo que mais ninguém os poderá reclamar.",
    empty_directory_trash_confirm_message_one:
      "Eliminar permanentemente {{ count }} diretório em Eliminados recentemente? Esta ação não pode ser anulada. O diretório continua reservado para a sua conta, pelo que mais ninguém o poderá reclamar.",
    alias_stats_title: "Estatísticas",
    alias_stats_received: "{{ count }} recebidos",
    alias_stats_forwarded: "{{ count }} reencaminhados",
    alias_stats_blocked: "{{ count }} bloqueados",
    alias_stats_replied: "{{ count }} respondidos",
    alias_stats_created: "Criado a {{ date }}",
    alias_generate_random: "Gerar alias aleatório",
    alias_pin: "Fixar alias",
    alias_unpin: "Desafixar alias",
    alias_pinned_toast: "Alias fixado",
    alias_unpinned_toast: "Alias desafixado",
    alias_advanced: "Avançado",
    alias_advanced_hide: "Ocultar avançado",
    alias_advanced_show: "Definições avançadas",
    alias_details_title: "Detalhes",
    alias_display_name_label: "Nome a apresentar",
    alias_note_label: "Nota",
    alias_details_description: "Dê um nome a este alias e anote onde o usa.",
    alias_display_name_desc:
      "Mostrado como nome do remetente quando escreve a partir deste alias.",
    alias_note_desc: "Um lembrete privado sobre a utilidade deste alias.",
    alias_websites_desc: "Sites onde se registou com este alias.",
    alias_watch_label: "Avisar sobre remetentes inesperados",
    alias_watch_desc:
      "Mostra uma nota quando um remetente não corresponde aos sites acima. Ideal para um alias que só usa em poucos sites.",
    alias_stats_description: "Quanto correio este alias já processou.",
    alias_usage_used_of: "{{ used }} de {{ max }} aliases utilizados",
    domain_usage_used_of: "{{ used }} de {{ max }} domínios utilizados",
    directory_usage_used_of: "{{ used }} de {{ max }} diretórios utilizados",
    alias_directory_name_label: "Nome do diretório",
    alias_format_characters: "Letras e números",
    alias_usage_unlock: "Obter ilimitado",
    alias_usage_nudge:
      "Os planos pagos incluem aliases ilimitados, domínios personalizados, regras de alias e fixação de remetente.",
    alias_sender_pin_mode_label: "Modo",
    alias_feature_locked_stats:
      "Atualize o seu plano para ver a atividade deste alias.",
    alias_feature_locked_delivery_log:
      "Atualize o seu plano para ver o que foi bloqueado.",
    alias_paid_badge: "Pago",
    alias_field_display_name_label: "Nome a apresentar",
    alias_field_note_label: "Nota",
    alias_field_websites_label: "Sites",
    alias_sender_pinning_title: "Fixação de remetente",
    alias_sender_pinning_info:
      "Escolha quem pode enviar e-mails para este alias. Com Desligado, qualquer pessoa o pode contactar. Fixar no primeiro remetente aceita e-mails apenas de quem enviar primeiro para este alias, o que é adequado para registos pontuais. Lista de permissões aceita e-mails apenas das pessoas que adicionar.",
    alias_sender_pinning_description:
      "Controle que remetentes podem contactar este alias.",
    alias_sender_pin_mode_off: "Desligado",
    alias_sender_pin_mode_off_hint: "Aceitar e-mails de qualquer pessoa.",
    alias_sender_pin_mode_lock_first: "Fixar no primeiro remetente",
    alias_sender_pin_mode_lock_first_hint:
      "Depois de o primeiro remetente enviar um e-mail para este alias, apenas esse remetente é aceite.",
    alias_sender_pin_mode_allowlist: "Lista de permissões",
    alias_sender_pin_mode_allowlist_hint:
      "Apenas os remetentes que adicionar abaixo serão aceites.",
    alias_sender_add: "Adicionar remetente",
    alias_sender_add_from_contacts: "Adicionar a partir dos contactos",
    alias_sender_pick_title: "Adicionar remetentes a partir dos contactos",
    alias_sender_pick_description:
      "Escolha quem pode enviar para este endereço. Cada contacto escolhido é adicionado à lista de permissões e pode removê-lo a qualquer momento.",
    alias_sender_pick_select_all: "Selecionar tudo",
    alias_sender_pick_selected: "{{count}} selecionados",
    alias_sender_pick_selected_one: "{{count}} selecionado",
    alias_sender_pick_already_added: "Já adicionado",
    alias_sender_pick_blocked: "Bloqueado",
    alias_sender_pick_no_contacts_title:
      "Nenhum contacto com endereço de e-mail",
    alias_sender_pick_no_contacts_description:
      "Os contactos que guardar com um endereço de e-mail aparecem aqui.",
    alias_sender_pick_all_added:
      "Todos os seus contactos já estão nesta lista.",
    alias_sender_pick_limit:
      "Pode adicionar até {{count}} remetentes de cada vez.",
    alias_sender_pick_submit: "Adicionar remetentes",
    alias_sender_pick_submit_count: "Adicionar {{count}} remetentes",
    alias_sender_pick_submit_count_one: "Adicionar {{count}} remetente",
    alias_sender_pick_added: "{{count}} remetentes adicionados",
    alias_sender_pick_added_one: "{{count}} remetente adicionado",
    alias_sender_pick_partial:
      "Foram adicionados {{added}} de {{total}} remetentes. Os restantes continuam selecionados para poder tentar novamente.",
    alias_sender_pick_address_count: "{{count}} endereços",
    alias_sender_pick_address_count_one: "{{count}} endereço",
    alias_sender_email_placeholder: "remetente@exemplo.com",
    alias_sender_list_empty: "Ainda não há remetentes fixados.",
    alias_sender_unknown: "Remetente fixado",
    alias_sender_added: "Remetente adicionado",
    alias_sender_removed: "Remetente removido",
    alias_sender_add_failed:
      "Não foi possível adicionar este remetente. Tente novamente.",
    alias_sender_invalid: "Introduza um endereço de e-mail válido.",
    alias_pin_mode_updated: "Fixação de remetente atualizada",
    alias_toggle_failed: "Não foi possível atualizar o alias. Tente novamente.",
    alias_enabled_toast: "Alias ativado",
    alias_disabled_toast: "Alias desativado",
    alias_delete_failed: "Não foi possível eliminar o alias. Tente novamente.",
    domain_address_delete_failed:
      "Não foi possível eliminar o endereço. Tente novamente.",
    domain_delete_failed:
      "Não foi possível eliminar o domínio. Tente novamente.",
    aliases_load_failed:
      "Não foi possível carregar os seus aliases. Tente novamente.",
    alias_rules_title: "Regras",
    alias_rules_info:
      "As regras processam os e-mails antes de chegarem à sua caixa de entrada. Com base no remetente ou no assunto, uma regra pode bloquear uma mensagem, movê-la para o Lixo ou aplicar uma etiqueta.",
    alias_rules_description:
      "Execute ações nos e-mails recebidos que correspondam às suas condições.",
    alias_rules_empty: "Ainda não há regras.",
    alias_rule_add: "Adicionar regra",
    alias_rule_save: "Guardar regra",
    alias_rule_added: "Regra adicionada",
    alias_rule_removed: "Regra removida",
    alias_rule_updated: "Regra atualizada",
    alias_rule_save_failed:
      "Não foi possível guardar esta regra. Tente novamente.",
    alias_rule_when: "Quando",
    alias_rule_then: "Então",
    alias_rule_add_condition: "Adicionar condição",
    alias_rule_field_all: "Qualquer campo",
    alias_rule_field_from: "De",
    alias_rule_field_to: "Para",
    alias_rule_field_subject: "Assunto",
    alias_rule_op_contains: "contém",
    alias_rule_op_equals: "é igual a",
    alias_rule_op_starts_with: "começa com",
    alias_rule_op_ends_with: "termina com",
    alias_rule_op_matches_regex: "corresponde à regex",
    alias_rule_value_placeholder: "valor",
    alias_rule_action_block: "Bloquear",
    alias_rule_action_to_trash: "Mover para o Lixo",
    alias_rule_action_label: "Aplicar etiqueta",
    alias_rule_action_banner: "Mostrar faixa",
    alias_rule_action_subject_mask: "Mascarar assunto",
    alias_rule_action_auto_reply: "Resposta automática",
    alias_rule_action_label_placeholder: "etiqueta",
    alias_rule_action_banner_placeholder: "texto da faixa",
    alias_rule_action_subject_mask_placeholder: "assunto de substituição",
    alias_rule_action_auto_reply_placeholder: "mensagem de resposta automática",
    alias_rule_needs_action: "Escolha pelo menos uma ação.",
    alias_contacts_title: "Contactos inversos",
    alias_contacts_info:
      "Para enviar e-mails a alguém a partir deste alias, adicione essa pessoa aqui. Ela vê o seu alias como remetente, pelo que o seu endereço real permanece privado. Pode bloquear contactos individuais sem afetar os restantes.",
    alias_contacts_description:
      "Acompanhe os remetentes através de um alias inverso por contacto e bloqueie-os individualmente.",
    alias_contacts_empty: "Ainda não há contactos.",
    alias_contact_add: "Adicionar contacto",
    alias_contact_email_placeholder: "contacto@exemplo.com",
    alias_contact_unknown: "Contacto",
    alias_contact_added: "Contacto adicionado",
    alias_contact_removed: "Contacto removido",
    alias_contact_add_failed:
      "Não foi possível adicionar este contacto. Tente novamente.",
    alias_contact_block: "Bloquear",
    alias_contact_unblock: "Desbloquear",
    alias_contact_blocked: "Bloqueado",
    alias_delivery_log_title: "Registo de e-mails bloqueados",
    alias_delivery_log_info:
      "E-mails bloqueados antes de chegarem à sua caixa de entrada. As entradas são mantidas durante 30 dias.",
    alias_delivery_log_empty: "Nenhum e-mail bloqueado nos últimos 30 dias.",
    alias_delivery_log_reason_sender_pin: "Bloqueado pelo filtro de remetente",
    alias_delivery_log_reason_alias_rule: "Descartado por regra",
    alias_delivery_log_reason_alias_disabled: "O alias estava desativado",
    alias_delivery_log_reason_unknown: "Bloqueado",
    alias_delivery_log_from: "De {{sender}}",
    alias_delivery_title: "Entrega",
    alias_delivery_folder: "Entregar em",
    alias_delivery_folder_desc:
      "O correio enviado para este alias vai para a pasta que escolher. A caixa de entrada é a predefinição.",
    alias_delivery_folder_info:
      "O correio enviado para este alias vai para a pasta que escolher, sem precisar de regras. Se uma regra de correio corresponder à mensagem, a pasta dessa regra tem prioridade.",
    alias_delivery_folder_error:
      "Não foi possível guardar essa definição. Tente novamente.",
    alias_delivery_folder_missing: "Pasta eliminada",
    alias_delivery_label: "Etiqueta",
    alias_delivery_label_desc:
      "Aplique uma etiqueta a cada mensagem que chegue a este alias.",
    alias_delivery_label_info:
      "O correio enviado para este alias é etiquetado automaticamente, sem precisar de regra. A etiqueta é aplicada independentemente da pasta onde a mensagem chegar.",
    alias_delivery_label_none: "Sem etiqueta",
    alias_delivery_label_missing: "Etiqueta eliminada",
    alias_apply_existing: "Executar no e-mail existente",
    alias_apply_existing_desc:
      "Organize o correio que este alias já recebeu na pasta e na etiqueta escolhidas.",
    alias_apply_existing_cancel: "Parar",
    alias_apply_existing_started:
      "A aplicar as suas definições de entrega ao correio existente. É executado em segundo plano.",
    alias_apply_existing_failed:
      "Não foi possível começar a aplicar estas definições. Tente novamente.",
    alias_apply_existing_cancel_failed:
      "Não foi possível parar esta execução. Tente novamente.",
    alias_apply_existing_queued: "Em fila...",
    alias_apply_existing_progress:
      "A aplicar. Analisados: {{scanned}}, atualizados: {{applied}}",
    alias_apply_existing_progress_total:
      "A aplicar. Analisados: {{scanned}} de {{total}}, atualizados: {{applied}}",
    alias_apply_existing_done:
      "Concluído. Analisados: {{scanned}}, atualizados: {{applied}}",
    alias_apply_existing_canceled: "Parado: {{applied}} atualizados",
    alias_apply_existing_canceled_one: "Parado: {{applied}} atualizado",
    alias_apply_existing_error:
      "Não foi possível aplicar estas definições ao correio existente. Tente novamente.",
    alias_apply_existing_unavailable:
      "O correio que já está na sua conta não pode ser movido para Spam.",
    alias_apply_existing_confirm_folder_label:
      "Os e-mails que este alias já recebeu são movidos para {{folder}} e recebem a etiqueta {{label}}. Os e-mails na lixeira e no spam ficam onde estão.",
    alias_apply_existing_confirm_folder:
      "Os e-mails que este alias já recebeu são movidos para {{folder}}. Os e-mails na lixeira e no spam ficam onde estão.",
    alias_apply_existing_confirm_label:
      "Os e-mails que este alias já recebeu recebem a etiqueta {{label}}. Os e-mails na lixeira e no spam ficam onde estão.",
    alias_delivery_label_error:
      "Não foi possível guardar essa definição. Tente novamente.",
    alias_delivery_rule_note:
      'A regra de correio "{{ rule }}" já move o correio deste alias para {{ target }}.',
    alias_delivery_rule_conflict:
      'A regra de correio "{{ rule }}" move o correio deste alias para {{ rule_target }}, pelo que não chega a {{ target }}.',
    alias_delivery_label_rule_note:
      'A regra de correio "{{ rule }}" já etiqueta o correio deste alias com {{ target }}.',
    alias_delivery_label_rule_conflict:
      'A regra de correio "{{ rule }}" etiqueta o correio deste alias com {{ rule_target }}, não com {{ target }}.',
    alias_relay_title: "Entrega",
    alias_relay_description:
      "Escolha como os e-mails para este alias são entregues.",
    alias_relay_mode_native: "Nativo",
    alias_relay_mode_native_hint:
      "Os e-mails permanecem na sua caixa de correio Aster encriptada.",
    alias_relay_mode_relay: "Reencaminhamento",
    alias_relay_mode_relay_hint:
      "Reencaminhe os e-mails para um endereço externo que controla.",
    alias_relay_not_private_warning:
      "O reencaminhamento para um endereço externo não é privado ponto a ponto. O fornecedor de destino pode ler os e-mails reencaminhados.",
    alias_relay_destinations_title: "Reencaminhar para",
    alias_relay_destination_empty: "Ainda não há destinos.",
    alias_relay_destination_unknown: "Destino",
    alias_relay_destination_placeholder: "utilizador@externo.com",
    alias_relay_destination_add: "Adicionar destino",
    alias_relay_destination_added: "Destino adicionado",
    alias_relay_destination_removed: "Destino removido",
    alias_relay_destination_add_failed:
      "Não foi possível adicionar este destino. Tente novamente.",
    alias_relay_pgp_key: "Chave pública PGP (opcional)",
    alias_relay_pgp_key_placeholder: "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    alias_relay_strip_trackers: "Remover rastreadores",
    alias_relay_keep_copy: "Manter uma cópia nesta caixa de correio",
    alias_relay_mode_updated: "Modo de entrega atualizado",
    alias_directories_title: "Diretórios",
    alias_directories_info:
      "Escolha uma palavra-chave, e os e-mails enviados para qualquercoisa.palavrachave@{{domain}} criam automaticamente um novo alias, sem abrir a aplicação. Utilize-a para se registar em serviços sem ter de inventar um novo endereço de cada vez.",
    alias_directories_description:
      "Os e-mails para qualquercoisa.<chave>@{{domain}} criam um alias automaticamente.",
    alias_directories_empty: "Ainda não há diretórios.",
    alias_directory_key_label: "Chave do diretório",
    alias_directory_key_placeholder: "compras",
    alias_directory_create: "Criar diretório",
    alias_directory_created: "Diretório criado",
    alias_directory_available: "Este diretório está disponível.",
    alias_directory_not_available: "Este diretório já está em uso.",
    alias_directory_removed: "Diretório removido",
    alias_directory_separator_hint:
      "Um ponto, uma barra, um sinal de mais ou um cardinal funcionam antes do nome do diretório.",
    alias_bulk_enabled: "Os aliases selecionados estão ativados.",
    alias_bulk_disabled: "Os aliases selecionados estão desativados.",
    alias_bulk_update_partial_failed:
      "{{count}} de {{total}} aliases não foram atualizados.",
    alias_bulk_update_partial_failed_one:
      "{{count}} de {{total}} aliases não foi atualizado.",
    alias_bulk_delete_partial_failed:
      "{{count}} de {{total}} aliases não foram eliminados. Só pode eliminar um alias 30 dias depois de o criar.",
    alias_bulk_delete_partial_failed_one:
      "{{count}} de {{total}} aliases não foi eliminado. Só pode eliminar um alias 30 dias depois de o criar.",
    alias_directory_create_failed:
      "Não foi possível criar este diretório. Tente novamente.",
    alias_directory_auto_create: "Criar aliases automaticamente",
    alias_directory_pattern_hint:
      "Envie para qualquercoisa.{{ key }}@{{ domain }} para criar um novo alias.",
    alias_directory_color: "Cor",
    alias_directory_updated: "Diretório atualizado",
    alias_feature_locked_directories:
      "Cada endereço de um diretório torna-se um alias na primeira vez que recebe e-mail.",
    alias_feature_locked_rules:
      "Atualize o seu plano para utilizar regras de alias.",
    alias_feature_locked_relay:
      "Atualize o seu plano para utilizar o reencaminhamento externo.",
    alias_feature_locked_contacts:
      "Atualize o seu plano para utilizar contactos de alias inverso.",
    alias_feature_locked_sender_pinning:
      "Atualize o seu plano para utilizar a fixação de remetente.",
    requires_plan: "Requer {{plan}}",
    alias_domain_group_extra: "Domínios adicionais",
    alias_domain_requires_plan:
      "Os domínios de alias adicionais estão disponíveis no plano {{plan}} e superiores.",
    alias_feature_locked_view_plans: "Ver planos",
    alias_feature_locked_upgrade_plan: "Atualizar plano",
    alias_feature_locked_upgrade_cta: "Atualizar",
    feature_requires_upgrade: "Esta funcionalidade requer um plano superior.",
    alias_rule_cancel: "Cancelar",
    alias_rule_close: "Fechar construtor de regras",
    alias_rule_field_label: "Campo",
    alias_rule_operator_label: "Condição",
    alias_rule_value_label: "Valor",
    alias_rule_new_title: "Nova regra",
    alias_rule_edit_title: "Editar regra",
    alias_rule_save_changes: "Guardar alterações",
    alias_rule_needs_condition: "Adicione pelo menos uma condição.",
    alias_rule_match_all_emails: "Corresponder a todos os e-mails",
    alias_tab_aliases: "Aliases",
    alias_tab_domains: "Domínios",
    alias_tab_directories: "Diretórios",
    alias_tab_ghost: "Aliases fantasma",
    alias_tab_sending: "Envio",
    sending_blocks_title: "Envio",
    sending_blocks_description:
      "Escolha que endereços podem enviar correio. Quando desativa o envio de um endereço, este continua a receber correio.",
    sending_blocks_search_placeholder: "Pesquisar endereços",
    sending_blocks_empty: "Ainda não tem alias nem endereços de domínio.",
    sending_blocks_sending_allowed: "Envio permitido",
    sending_blocks_toggle_label: "Permitir envio a partir de {{ email }}",
    sending_blocks_update_failed:
      "Não foi possível atualizar o envio deste endereço. Tente novamente.",
    encryption_pq_heading: "Proteção pós-quântica",
    encryption_pq_detail:
      "Quando ambas as contas Aster têm chaves compatíveis, a app combina o acordo de chaves clássico com ML-KEM-768 e deriva um segredo partilhado com HKDF-SHA-256. Isto ajuda a proteger as mensagens contra futuros ataques quânticos.",
    encryption_pq_compatibility:
      "O OpenPGP padrão continua disponível para destinatários compatíveis fora do Aster. A proteção pós-quântica requer chaves de destinatário compatíveis.",
    export_private_key_confirm:
      "Compreendo os riscos e vou manter a minha chave privada segura.",
    ghost_aliases_send_explanation:
      "Crie um endereço de envio temporário em Compor para manter o seu endereço principal privado.",
    ghost_aliases_receive_explanation:
      "Respostas e conversas contínuas são permitidas. Para correio apenas de entrada, utilize antes aliases normais.",
    ghost_aliases_policy_explanation:
      "É responsável pelos aliases que cria. O Aster pode investigar abusos e restringir contas de acordo com os seus termos.",
    sending_blocks_primary_always_enabled:
      "O envio está sempre ativado para o seu endereço principal.",
    sending_blocks_primary_label: "Endereço principal",
    sending_blocks_all_disabled:
      "O envio está desativado em todos os endereços, por isso não pode enviar correio. Para enviar correio, ative o envio em pelo menos um endereço.",
    alias_tab_preferences: "Preferências",
    alias_search_placeholder: "Pesquisar aliases...",
    alias_filter_all: "Todos",
    alias_filter_enabled: "Ativados",
    alias_filter_disabled: "Desativados",
    alias_filter_hidden: "Ocultos",
    alias_sort_label: "Ordenar",
    alias_sort_newest: "Mais recentes primeiro",
    alias_sort_oldest: "Mais antigos primeiro",
    alias_sort_az: "Endereço A–Z",
    alias_sort_za: "Endereço Z–A",
    alias_sort_recent: "Última receção",
    alias_last_received: "Última receção {{time}}",
    alias_never_received: "Ainda não foi recebido nenhum e-mail",
    alias_bulk_edit: "Edição em massa",
    alias_bulk_selected: "{{count}} selecionados",
    alias_bulk_enable: "Ativar",
    alias_bulk_disable: "Desativar",
    alias_bulk_delete: "Eliminar",
    alias_bulk_select_all: "Selecionar tudo",
    alias_format_words: "Palavras",
    alias_format_uuid: "UUID",
    alias_directory_separator: "Separador",
    alias_export_csv: "Exportar CSV",
    alias_export_title: "Exportar aliases",
    alias_export_description:
      "Escolha o que incluir. O ficheiro é criado no seu navegador e nunca é enviado para os nossos servidores.",
    alias_export_format_csv: "CSV (folha de cálculo)",
    alias_export_format_json: "JSON",
    alias_export_confirm_description: "Verifique o que vai transferir.",
    alias_export_source_aliases: "Aliases",
    alias_export_source_domain_addresses: "Endereços de domínio personalizado",
    alias_export_source_directories: "Diretórios",
    alias_export_source_ghost: "Aliases fantasma",
    alias_export_source_count: "{{count}} entradas",
    alias_export_source_count_one: "{{count}} entrada",
    alias_export_choose_columns: "Escolher colunas ({{count}} selecionadas)",
    alias_export_hide_columns: "Ocultar colunas",
    alias_export_include_label: "Incluir",
    alias_export_columns_button: "Colunas",
    alias_export_format_label: "Formato do ficheiro",
    alias_export_column_address: "Endereço",
    alias_export_column_display_name: "Nome a apresentar",
    alias_export_column_note: "Nota",
    alias_export_column_websites: "Sites",
    alias_export_column_enabled: "Ativo",
    alias_export_column_created_at: "Criado",
    alias_export_column_directory: "Diretório",
    alias_export_column_domain: "Domínio",
    alias_export_column_auto_create: "Criação automática",
    alias_export_column_color: "Cor",
    alias_export_column_expires_at: "Expira",
    alias_export_warning_title: "Este ficheiro não está encriptado",
    alias_export_warning_body:
      "Qualquer pessoa que o abra pode ler todos os aliases, notas e sites que contém. Guarde-o no seu gestor de palavras-passe ou numa unidade encriptada.",
    alias_export_summary: "{{count}} entradas em {{files}}.",
    alias_export_download: "Transferir",
    alias_export_incomplete:
      "Apenas {{loaded}} de {{total}} aliases foram carregados. Recarregue os seus aliases e tente novamente para que a cópia fique completa.",
    alias_export_undecryptable:
      "{{count}} aliases não puderam ser desencriptados e não foram incluídos.",
    alias_export_undecryptable_one:
      "{{count}} alias não pôde ser desencriptado e não foi incluído.",
    alias_export_undecryptable_ghost:
      "{{count}} aliases fantasma não puderam ser desencriptados e não foram incluídos.",
    alias_export_undecryptable_ghost_one:
      "{{count}} alias fantasma não pôde ser desencriptado e não foi incluído.",
    alias_export_load_failed:
      "Não foi possível carregar os diretórios ou os aliases fantasma.",
    alias_export_failed:
      "Não foi possível exportar os seus aliases. Nada foi transferido.",
    alias_import_csv: "Importar aliases",
    alias_import_progress: "A importar {{current}} de {{total}}...",
    alias_import_done: "{{count}} aliases importados.",
    alias_import_done_one: "{{count}} alias importado.",
    alias_import_skipped: "{{skipped}} ignorados (domínio não suportado).",
    alias_import_title: "Importar aliases",
    alias_import_drop_hint:
      "Largue aqui um CSV, uma lista de texto simples ou uma exportação JSON, ou escolha um ficheiro",
    alias_import_choose_file: "Escolher ficheiro",
    alias_import_preview_title: "Pré-visualização",
    alias_import_will_import: "Será importado",
    alias_import_already_exists: "Já existe",
    alias_import_unsupported_domain: "Domínio não suportado",
    alias_import_skip_existing: "Ignorar existentes",
    alias_import_update_existing: "Reativar se desativado",
    alias_import_confirm: "Importar {{count}} aliases",
    alias_import_confirm_one: "Importar {{count}} alias",
    alias_import_summary_created: "{{count}} importados",
    alias_import_summary_created_one: "{{count}} importado",
    alias_import_summary_re_enabled: "{{count}} reativados",
    alias_import_summary_re_enabled_one: "{{count}} reativado",
    alias_import_summary_skipped: "{{count}} já existiam",
    alias_import_summary_skipped_one: "{{count}} já existia",
    alias_import_summary_invalid: "{{count}} inválidos",
    alias_import_summary_invalid_one: "{{count}} inválido",
    alias_import_summary_unselected: "{{count}} não selecionados",
    alias_import_summary_unselected_one: "{{count}} não selecionado",
    alias_import_summary_failed: "{{count}} falharam",
    alias_import_summary_failed_one: "{{count}} falhou",
    alias_import_failed_hint:
      "Não é possível importar um endereço se já estiver em uso, incluindo noutra conta do Aster Mail, se já tiver sido utilizado antes ou se tiver atingido o limite de aliases do seu plano.",
    alias_import_error_no_aliases:
      "Nenhum alias importável encontrado neste ficheiro.",
    alias_import_protonpass_encrypted_error:
      "Esta exportação do Proton Pass está encriptada. Utilize 'Exportar sem encriptação' no Proton Pass e importe novamente.",
    alias_import_target_domain: "Importar para",
    alias_import_invalid: "Inválido",
    alias_import_col_address: "Endereço",
    alias_import_col_status: "Estado",
    alias_pref_section: "Preferências",
    alias_pref_default_domain: "Domínio predefinido",
    alias_pref_default_domain_desc: "Domínio utilizado ao criar novos aliases.",
    alias_pref_sender_format: "Formato de apresentação do remetente",
    alias_pref_sender_format_desc:
      "Como os nomes dos remetentes aparecem quando os e-mails são reencaminhados para o seu alias.",
    alias_pref_sender_via: "Nome via e-mail",
    alias_pref_sender_at: "Nome - e-mail no domínio",
    alias_pref_readable_reverse: "Incluir remetente nos aliases inversos",
    alias_pref_readable_reverse_desc:
      "Os novos aliases inversos utilizarão o endereço do remetente para que saiba rapidamente quem está a enviar o e-mail.",
    alias_pref_always_expand: "Mostrar sempre os detalhes do alias",
    alias_pref_always_expand_desc:
      "Mostra o painel completo de definições do alias por predefinição, em vez de o ocultar atrás do ícone de engrenagem.",
    alias_pref_unsubscribe_action: "Ação do botão de cancelar subscrição",
    alias_pref_unsubscribe_action_desc:
      "O que acontece quando clica no botão de cancelar subscrição num e-mail reencaminhado.",
    alias_pref_unsubscribe_preserve: "Utilizar política original",
    alias_pref_unsubscribe_disable_alias: "Desativar alias",
    alias_pref_unsubscribe_block_contact: "Bloquear remetente",
    alias_pref_disabled_response: "Resposta a e-mails bloqueados",
    alias_pref_disabled_response_desc:
      "O que acontece quando um remetente bloqueado lhe envia um e-mail ou quando alguém escreve para um alias ou endereço desativado.",
    alias_pref_disabled_ignore: "Ignorar silenciosamente",
    alias_pref_disabled_reject: "Rejeitar (devolver)",
    alias_pref_delete_action: "Ao eliminar um alias",
    alias_pref_delete_action_desc:
      "Escolha se os aliases eliminados vão para o Lixo (recuperáveis durante 30 dias) ou são removidos imediatamente.",
    alias_pref_sender_format_info:
      "Como o nome do remetente aparece nos e-mails reencaminhados.",
    alias_pref_readable_reverse_info:
      "Quando ativado, os endereços de alias inverso incluem o e-mail do remetente para que saiba rapidamente quem está a escrever.",
    alias_pref_always_expand_info:
      "Mostra automaticamente o painel completo de definições de cada alias, em vez de o ocultar atrás do ícone de engrenagem.",
    alias_pref_unsubscribe_action_info:
      "O que acontece quando clica no botão de cancelar subscrição num e-mail reencaminhado.",
    alias_pref_disabled_response_info:
      "Se escolher ignorar, o remetente não é avisado. O e-mail de um remetente bloqueado segue a sua definição de bloqueio, como ser movido para Spam, e o e-mail enviado para um alias ou endereço desativado é descartado. Se escolher rejeitar, o e-mail é recusado e o remetente recebe um aviso de que não foi entregue.",
    alias_pref_delete_action_info:
      "Mover para o Lixo mantém os aliases eliminados recuperáveis durante 30 dias. Eliminar imediatamente remove-os permanentemente.",
    alias_pref_delete_trash: "Mover para o Lixo",
    alias_pref_delete_immediate: "Eliminar imediatamente",
    alias_activity_title: "Atividade (últimos 14 dias)",
    alias_activity_received: "{{count}} recebidos",
    alias_activity_forwarded: "{{count}} reencaminhados",
    alias_activity_blocked: "{{count}} bloqueados",
    alias_activity_empty: "Ainda sem atividade",
    alias_transfer: "Transferir alias",
    alias_transfer_title: "Transferir alias",
    alias_transfer_warning:
      "Após a transferência, deixará de ter acesso a este alias.",
    alias_transfer_recipient_label: "E-mail do destinatário",
    alias_transfer_recipient_placeholder: "utilizador@astermail.org",
    alias_transfer_confirm: "Transferir",
    alias_transfer_success: "Alias transferido.",
    low_network_mode_section_title: "Desempenho",
    low_network_mode_label: "Modo de rede reduzida",
    low_network_mode_description:
      "Ignora fotos de perfil, favicons, imagens externas e o pré-carregamento de e-mails, e apresenta todos os e-mails como texto simples. Útil em ligações lentas ou limitadas.",
    low_network_mode_active_banner: "Modo de rede reduzida ativo",
    info_saved_images_title: "O que são imagens guardadas?",
    info_saved_images_description:
      "Quando abre uma mensagem, o Aster guarda uma cópia encriptada das suas imagens neste dispositivo, para que voltar a abri-la não contacte o remetente. Limpá-las liberta espaço neste dispositivo e não elimina nenhum email. As imagens são transferidas novamente da próxima vez que abrir uma mensagem que as contenha.",
    info_low_network_mode_title: "O que faz o modo de rede reduzida?",
    info_low_network_mode_description:
      "Bloqueia todos os pedidos de rede não essenciais para manter o Aster utilizável em ligações lentas ou limitadas. Desativa fotos de perfil, logótipos de remetentes, favicons de domínios, imagens externas em e-mails, pré-carregamento de e-mails, tipos de letra personalizados, pré-visualizações de anexos e sons de notificação. Todos os e-mails são apresentados como texto simples e as conversas de e-mail estão limitadas a 4 mensagens. O Modo de rede reduzida é ativado automaticamente em ligações 2G ou com Poupança de dados. Também o pode ativar ao adicionar ?low_bandwidth=1 ao URL.",
    fam_org_tab_overview: "Visão geral",
    fam_org_tab_members: "Membros",
    fam_org_tab_groups: "Grupos",
    fam_org_tab_activity: "Atividade",
    fam_org_tab_filters: "Filtros",
    fam_org_tab_domains: "Domínios",
    fam_org_tab_security: "Segurança",
    fam_org_tab_retention: "Retenção de dados",
    fam_org_groups_name_placeholder: "Nome do grupo",
    fam_org_groups_prefix_placeholder: "Prefixo",
    fam_org_groups_domain_placeholder: "Selecionar domínio",
    fam_org_groups_create: "Criar",
    fam_org_groups_info_title: "Grupos da organização",
    fam_org_groups_info_desc:
      "Um grupo reúne vários membros sob um endereço partilhado. O correio enviado para o endereço do grupo é entregue a todos os membros que o integram, o que é útil para caixas de entrada partilhadas como family@ ou parents@. O prefixo de e-mail é opcional.",
    fam_org_groups_prefix_hint:
      "Introduza um prefixo para atribuir um endereço de e-mail ao grupo",
    fam_org_groups_address_preview: "Endereço do grupo: ",
    fam_org_groups_address_in_use:
      "Esse endereço já está em uso por um alias ou outro grupo",
    fam_org_groups_empty_title: "Ainda sem grupos",
    fam_org_groups_empty_desc:
      "Crie um grupo para encaminhar e-mails para vários membros da família ao mesmo tempo.",
    fam_org_groups_has_email_title: "Tem endereço de e-mail",
    fam_org_member_groups_empty_title: "Ainda sem grupos",
    fam_org_member_groups_empty_desc:
      "Ainda não foi adicionado a nenhum grupo.",
    fam_org_groups_default_domain: "@o-seu-dominio.com",
    fam_org_groups_delete: "Eliminar grupo",
    fam_org_groups_no_members: "Sem membros.",
    fam_org_groups_add_someone: "Adicionar alguém",
    fam_org_groups_remove: "Remover",
    fam_org_groups_remove_from_group: "Remover do grupo",
    fam_org_groups_select_member: "Selecionar membro...",
    fam_org_groups_add: "Adicionar",
    fam_org_groups_cancel: "Cancelar",
    fam_org_groups_add_member: "Adicionar membro",
    fam_org_groups_delete_title: "Eliminar grupo?",
    fam_org_groups_delete_body:
      "Esta ação elimina permanentemente o grupo e remove todos os seus membros. Não pode ser desfeita.",
    fam_org_groups_delete_confirm: "Eliminar grupo",
    fam_org_groups_created: "Grupo criado",
    fam_org_groups_deleted: "Grupo eliminado",
    fam_org_groups_member_added: "Membro adicionado",
    fam_org_groups_member_removed: "Membro removido",
    fam_org_groups_load_failed: "Não foi possível carregar os grupos",
    fam_org_groups_members_load_failed: "Não foi possível carregar os membros",
    fam_org_groups_create_failed: "Não foi possível criar o grupo",
    fam_org_groups_delete_failed: "Não foi possível eliminar o grupo",
    fam_org_groups_remove_failed: "Não foi possível remover o membro",
    fam_org_groups_add_failed: "Não foi possível adicionar o membro",
    fam_org_groups_search_placeholder: "Pesquisar membros...",
    fam_org_groups_no_available: "Sem membros disponíveis para adicionar",
    fam_org_event_member_joined: "Membro entrou",
    fam_org_event_member_removed: "Membro removido",
    fam_org_event_member_left: "Membro saiu",
    fam_org_event_admin_transferred: "Administração transferida",
    fam_org_event_group_created: "Grupo criado",
    fam_org_event_group_deleted: "Grupo eliminado",
    fam_org_event_filter_created: "Filtro criado",
    fam_org_event_domain_shared: "Domínio partilhado",
    fam_org_event_retention_updated: "Retenção atualizada",
    fam_org_event_security_policy_updated: "Segurança atualizada",
    fam_org_event_invite_sent: "Convite enviado",
    fam_org_event_invite_revoked: "Convite revogado",
    fam_org_event_storage_updated: "Armazenamento atualizado",
    fam_org_event_security_notify_sent: "Lembrete de 2FA enviado",
    fam_org_activity_someone: "Alguém",
    fam_org_activity_member_joined: "{{target}} entrou na família",
    fam_org_activity_member_joined_generic: "Um membro entrou",
    fam_org_activity_member_removed: "{{actor}} removeu {{target}}",
    fam_org_activity_member_removed_generic: "{{actor}} removeu um membro",
    fam_org_activity_member_left: "{{target}} saiu da família",
    fam_org_activity_member_left_generic: "Um membro saiu",
    fam_org_activity_admin_transferred:
      "{{actor}} transferiu a administração para {{target}}",
    fam_org_activity_admin_transferred_generic:
      "{{actor}} transferiu a administração",
    fam_org_activity_group_created: "{{actor}} criou um grupo",
    fam_org_activity_group_deleted: "{{actor}} eliminou um grupo",
    fam_org_activity_filter_created: "{{actor}} criou um filtro",
    fam_org_activity_domain_shared:
      "{{actor}} partilhou um domínio com {{target}}",
    fam_org_activity_domain_shared_generic: "{{actor}} partilhou um domínio",
    fam_org_activity_retention_updated:
      "{{actor}} atualizou a política de retenção",
    fam_org_activity_security_policy_updated:
      "{{actor}} atualizou a política de segurança",
    fam_org_activity_security_notify_sent:
      "{{actor}} enviou um lembrete de 2FA aos membros",
    fam_org_activity_invite_sent: "{{actor}} convidou {{target}}",
    fam_org_activity_invite_sent_generic: "{{actor}} enviou um convite",
    fam_org_activity_invite_revoked:
      "{{actor}} revogou o convite de {{target}}",
    fam_org_activity_invite_revoked_generic: "{{actor}} revogou um convite",
    fam_org_activity_storage_updated:
      "{{actor}} atualizou o armazenamento de {{target}}",
    fam_org_activity_storage_updated_generic:
      "{{actor}} atualizou o armazenamento",
    fam_org_activity_events: "{{count}} eventos",
    fam_org_activity_events_plural: "{{count}} eventos",
    fam_org_activity_search_placeholder: "Pesquisar atividade...",
    fam_org_activity_all_events: "Todos os eventos",
    fam_org_activity_empty_title: "Ainda sem atividade",
    fam_org_activity_empty_desc:
      "Entradas de membros, alterações de segurança e ações administrativas aparecerão aqui.",
    fam_org_activity_cat_member_joins: "Entradas de membros",
    fam_org_activity_cat_security_changes: "Alterações de segurança",
    fam_org_activity_cat_filter_updates: "Atualizações de filtros",
    fam_org_activity_cat_domain_sharing: "Partilha de domínios",
    fam_org_activity_cat_storage_changes: "Alterações de armazenamento",
    fam_org_activity_cat_invite_activity: "Atividade de convites",
    fam_org_activity_load_more: "Carregar mais",
    fam_org_activity_load_failed: "Não foi possível carregar a atividade",
    fam_org_filter_field_from: "Remetente",
    fam_org_filter_field_to: "Destinatário",
    fam_org_filter_field_domain: "Domínio",
    fam_org_filter_field_subject: "Assunto",
    fam_org_filter_field_ip: "IP do remetente",
    fam_org_filter_action_trash: "Mover para o Lixo",
    fam_org_filter_action_block: "Bloquear",
    fam_org_filter_action_archive: "Arquivar",
    fam_org_filter_action_tag: "Etiquetar",
    fam_org_filter_action_redirect: "Redirecionar",
    fam_org_filter_disable: "Desativar filtro",
    fam_org_filter_enable: "Ativar filtro",
    fam_org_filter_delete: "Eliminar filtro",
    fam_org_filters_heading: "Filtros de toda a organização",
    fam_org_filters_info_title: "Filtros de toda a organização",
    fam_org_filters_info_desc:
      "Regras para o correio recebido da sua família. O Aster Mail guarda estas regras, mas não as aplica às mensagens.",
    fam_org_filters_new: "Novo filtro",
    fam_org_filters_subtitle:
      "O Aster Mail guarda estes filtros, mas não os aplica às mensagens.",
    fam_org_filters_modal_title: "Novo filtro de toda a organização",
    fam_org_filters_modal_desc:
      "O Aster Mail guarda este filtro, mas não o aplica às mensagens.",
    fam_org_filters_name_label: "Nome do filtro",
    fam_org_filters_name_placeholder: "ex.: Bloquear domínio de spam",
    fam_org_filters_condition_label: "Condição",
    fam_org_filters_condition_info_title: "Condição",
    fam_org_filters_condition_info_desc:
      "Escolha que parte de um e-mail recebido deve corresponder (remetente, destinatário, assunto, domínio ou IP do remetente) e o valor a procurar. O Aster Mail guarda este filtro, mas não o aplica às mensagens.",
    fam_org_filters_field_from_option: "Remetente (de)",
    fam_org_filters_field_to_option: "Destinatário (para)",
    fam_org_filters_field_domain_option: "Domínio",
    fam_org_filters_field_subject_option: "Assunto",
    fam_org_filters_field_ip_option: "IP do remetente",
    fam_org_filters_value_placeholder: "valor, domínio, palavra-chave...",
    fam_org_filters_action_label: "Ação",
    fam_org_filters_action_info_title: "Ação",
    fam_org_filters_action_info_desc:
      "O que fazer com o correio que corresponde à condição: movê-lo para o Lixo, bloquear o remetente, arquivá-lo, etiquetá-lo ou redirecioná-lo para outro endereço. O Aster Mail guarda este filtro, mas não o aplica às mensagens.",
    fam_org_filters_action_trash_option: "Mover para o Lixo",
    fam_org_filters_action_block_option: "Bloquear remetente",
    fam_org_filters_action_archive_option: "Arquivar",
    fam_org_filters_action_tag_option: "Etiquetar",
    fam_org_filters_action_redirect_option: "Redirecionar",
    fam_org_filters_cancel: "Cancelar",
    fam_org_filters_create: "Criar filtro",
    fam_org_filters_empty_title: "Sem filtros de toda a organização",
    fam_org_filters_empty_desc:
      "Os filtros que guarda para o seu plano familiar aparecem aqui.",
    fam_org_filters_created: "Filtro criado",
    fam_org_filters_deleted: "Filtro eliminado",
    fam_org_filters_load_failed: "Não foi possível carregar os filtros",
    fam_org_filters_create_failed: "Não foi possível criar o filtro",
    fam_org_filters_update_failed: "Não foi possível atualizar o filtro",
    fam_org_filters_delete_failed: "Não foi possível eliminar o filtro",
    fam_org_domains_subtitle:
      "Partilhe domínios personalizados para que os membros da família possam criar aliases nesses domínios.",
    fam_org_domains_loading: "A carregar...",
    fam_org_domains_empty_title: "Sem domínios personalizados nesta família",
    fam_org_domains_empty_desc:
      "Os domínios personalizados permitem que os membros da família enviem a partir dos seus próprios endereços @oseudominio.com.",
    fam_org_domains_add_domain: "Adicionar um domínio",
    fam_org_domains_verified: "Verificado",
    fam_org_domains_unverified: "Não verificado",
    fam_org_domains_owned_by: "Pertence a {{name}}",
    fam_org_domains_share: "Partilhar",
    fam_org_domains_share_enabled_title: "Partilhar com membros",
    fam_org_domains_share_disabled_title:
      "Verifique primeiro o DKIM para ativar a partilha",
    fam_org_domains_add_member_placeholder: "Adicionar um membro...",
    fam_org_domains_add_btn: "Adicionar",
    fam_org_domains_done: "Concluído",
    fam_org_domains_shared_with: "Atualmente partilhado com",
    fam_org_domains_revoke: "Revogar",
    fam_org_domains_shared: "Domínio partilhado",
    fam_org_domains_revoked: "Partilha de domínio revogada",
    fam_org_domains_share_failed: "Não foi possível partilhar o domínio",
    fam_org_domains_revoke_failed:
      "Não foi possível revogar a partilha do domínio",
    fam_org_domains_load_failed: "Não foi possível carregar os domínios",
    fam_org_2fa_banner:
      "{{count}} membros não ativaram a autenticação de dois fatores",
    fam_org_2fa_banner_plural: "{{count}} membros não ativaram a 2FA",
    fam_org_2fa_send_reminder: "Enviar lembrete",
    fam_org_2fa_sending: "A enviar...",
    fam_org_2fa_reminder_sent: "Lembrete enviado",
    fam_org_2fa_reminder_sent_toast: "Lembrete enviado a {{count}} membros",
    fam_org_2fa_reminder_sent_toast_one: "Lembrete enviado a {{count}} membro",
    fam_org_2fa_reminder_rate_limited:
      "Já foi enviado um lembrete recentemente. Pode enviar outro dentro de 24 horas.",
    fam_org_2fa_reminder_failed: "Não foi possível enviar o lembrete",
    fam_org_2fa_dismiss: "Dispensar",
    fam_org_2fa_summary: "{{withCount}} de {{total}} membros têm a 2FA ativada",
    fam_org_sec_require_2fa: "Exigir autenticação de dois fatores",
    fam_org_sec_require_2fa_desc:
      "Todos os membros têm de ativar a 2FA para aceder às suas contas",
    fam_org_sec_require_2fa_info_title: "Exigir autenticação de dois fatores",
    fam_org_sec_require_2fa_info_desc:
      "Os membros serão solicitados a configurar a autenticação de dois fatores e não poderão aceder à sua caixa de correio até o fazerem. Fortemente recomendado para todos os planos de família.",
    fam_org_sec_active: "Ativo",
    fam_org_sec_grace: "Período de tolerância para novos membros",
    fam_org_sec_grace_desc: "Dias antes de a 2FA ser imposta após a adesão",
    fam_org_sec_grace_info_title: "Período de tolerância para novos membros",
    fam_org_sec_grace_info_desc:
      "Quantos dias um membro que acabou de aderir pode utilizar a sua conta antes de a 2FA se tornar obrigatória. Defina como 0 para a exigir imediatamente na adesão.",
    fam_org_sec_days: "dias",
    fam_org_sec_max_sessions: "Máximo de sessões ativas por membro",
    fam_org_sec_max_sessions_desc:
      "Limite os inícios de sessão simultâneos em dispositivos. Deixe em branco para não haver limite.",
    fam_org_sec_max_sessions_info_title: "Máximo de sessões ativas por membro",
    fam_org_sec_max_sessions_info_desc:
      "O número máximo de dispositivos ou navegadores nos quais um membro pode ter sessão iniciada em simultâneo. Quando o limite é excedido, a sessão mais antiga é terminada.",
    fam_org_sec_no_limit: "Sem limite",
    fam_org_sec_sessions: "sessões",
    fam_org_sec_auto_signout: "Terminar sessão automaticamente após",
    fam_org_sec_auto_signout_desc:
      "Terminar a sessão dos membros após N horas de inatividade.",
    fam_org_sec_auto_signout_info_title: "Terminar sessão automaticamente após",
    fam_org_sec_auto_signout_info_desc:
      "Termina automaticamente a sessão dos membros após este número de horas sem atividade, pelo que têm de iniciar sessão novamente. Deixe em branco para nunca expirar.",
    fam_org_sec_never: "Nunca",
    fam_org_sec_hours: "horas",
    fam_org_sec_saving: "A guardar...",
    fam_org_sec_loading: "A carregar...",
    fam_org_sec_compliance: "Conformidade dos membros",
    fam_org_sec_2fa_badge: "2FA",
    fam_org_sec_no_2fa_badge: "Sem 2FA",
    fam_org_sec_imap_badge: "IMAP",
    fam_org_sec_session_count: "{{count}} sessões ativas",
    fam_org_sec_session_count_plural: "{{count}} sessões ativas",
    fam_org_sec_no_sessions: "Sem sessões ativas",
    fam_org_sec_last_seen: "visto pela última vez {{time}}",
    fam_org_sec_never_signed_in: "Nunca iniciou sessão",
    fam_org_sec_load_failed:
      "Não foi possível carregar as definições de segurança",
    fam_org_sec_save_failed: "Não foi possível guardar as alterações",
    fam_org_ret_intro:
      'Defina quantos dias o correio fica no Lixo e no Spam antes de ser eliminado permanentemente. Se deixar um campo em branco, o plano familiar não define um limite. Os limites só se aplicam quando "Impor a todos os membros" está ativado.',
    fam_org_ret_loading: "A carregar...",
    fam_org_ret_trash: "Lixo",
    fam_org_ret_trash_hint: "Eliminar automaticamente o correio no Lixo",
    fam_org_ret_trash_info:
      "As mensagens são removidas permanentemente após este número de dias, contados a partir da mudança para o Lixo.",
    fam_org_ret_spam: "Spam",
    fam_org_ret_spam_hint:
      "Eliminar automaticamente o spam (predefinição de 30 dias)",
    fam_org_ret_spam_info:
      "As mensagens em Spam são eliminadas após este número de dias. A maioria dos fornecedores utiliza 30 por predefinição.",
    fam_org_ret_sent: "Enviados",
    fam_org_ret_sent_hint: "Guardado, mas não imposto",
    fam_org_ret_sent_info:
      "O Aster Mail guarda este limite, mas não elimina correio enviado por causa dele.",
    fam_org_ret_all_mail: "Todo o correio",
    fam_org_ret_all_mail_hint: "Guardado, mas não imposto",
    fam_org_ret_all_mail_info:
      "O Aster Mail guarda este limite, mas não elimina nenhum correio por causa dele.",
    fam_org_ret_off: "Desligado",
    fam_org_ret_days: "dias",
    fam_org_ret_enforce: "Impor a todos os membros",
    fam_org_ret_enforce_info_title: "Impor a todos os membros",
    fam_org_ret_enforce_info_desc:
      "Quando esta definição está ativada, os limites do Lixo e do Spam aplicam-se à sua conta, e o Aster Mail pede aos membros que os aceitem. Os limites começam 7 dias depois de um membro os aceitar. Quando está desativada, o Aster Mail guarda os limites, mas não os aplica a nenhuma conta.",
    fam_org_ret_enforce_on_desc:
      "Ativado. Os limites do Lixo e do Spam aplicam-se à sua conta e aos membros que os aceitarem.",
    fam_org_ret_enforce_off_desc:
      "Desativado. O Aster Mail guarda estes limites, mas não os aplica a nenhuma conta.",
    fam_org_ret_saving: "A guardar...",
    fam_org_ret_confirm_title: "Impor a retenção a todos os membros?",
    fam_org_ret_confirm_body:
      "O correio no Lixo e no Spam que ultrapasse estes limites é eliminado permanentemente da sua conta. Quando alguém adere ao seu plano familiar, o Aster Mail pede a essa pessoa que aceite os limites, que começam na conta dela 7 dias depois. Não pode recuperar correio eliminado.",
    fam_org_ret_confirm_cancel: "Cancelar",
    fam_org_ret_confirm_action: "Impor a todos os membros",
    fam_org_ret_load_failed:
      "Não foi possível carregar as definições de retenção",
    fam_org_ret_save_failed: "Não foi possível guardar as alterações",
    controlled_by_family_admin: "Controlado por um administrador da família",
    fam_consent_title: "É necessário o consentimento dos membros",
    fam_consent_body:
      "Esta alteração aplica-se a todo o seu plano familiar. Será enviado um pedido de consentimento a {{count}} membro(s). A alteração só entrará em vigor depois de todos os membros aceitarem.",
    fam_consent_cancel: "Cancelar",
    fam_consent_send: "Enviar pedido de consentimento",
    fam_consent_sent_toast:
      "Pedido de consentimento enviado a todos os membros",
    fam_consent_send_failed:
      "Não foi possível enviar o pedido de consentimento",
    fam_consent_banner:
      "As alterações do administrador da família aguardam a sua aprovação: {{count}}",
    fam_consent_member_title: "Pedidos de consentimento do administrador",
    fam_consent_member_from: "Solicitado por {{name}}",
    fam_consent_member_accept: "Aceitar",
    fam_consent_member_decline: "Recusar",
    fam_consent_member_accepted_toast: "Alteração aceite",
    fam_consent_member_declined_toast: "Alteração recusada",
    family_rule_join:
      "Este plano familiar elimina permanentemente o correio antigo do Lixo e do Spam. Se aderir, aceita estes limites para a sua conta.",
    family_rule_line: "{{name}}: {{value}}",
    family_rule_not_set: "Nenhum limite definido pelo plano familiar",
    family_rule_changed:
      "A regra de eliminação da família foi alterada. Reveja os novos limites antes de continuar.",
    family_rule_claim_title: "Reveja a regra de eliminação da família",
    family_rule_claim_body:
      "Este plano familiar elimina permanentemente o correio antigo do Lixo e do Spam. Se continuar, aceita estes limites para a sua nova conta.",
    family_rule_claim_accept: "Aceitar e continuar",
    fam_rule_question_title: "Regra de eliminação do seu plano familiar",
    fam_rule_question_body:
      "O administrador da sua família definiu limites para o correio no Lixo e no Spam. Se aceitar, o correio que ultrapasse estes limites é eliminado permanentemente da sua conta a partir de 7 dias depois de aceitar. Isto inclui o correio que já tem.",
    fam_rule_question_earlier:
      "Os limites que aceitou antes aplicam-se até 7 dias depois de aceitar os novos.",
    fam_rule_question_decline:
      "Se recusar, aplicam-se apenas os seus próprios limites. Podem ser mais curtos do que os da família e, nesse caso, o correio é eliminado mais cedo.",
    fam_rule_accepted_toast: "Regra de eliminação aceite",
    fam_rule_declined_toast:
      "Regra de eliminação recusada. Aplicam-se os seus próprios limites.",
    fam_rule_wait_title: "A regra de eliminação começa a {{date}}",
    fam_rule_wait_body:
      "Aceitou estes limites. A partir de {{date}}, o correio antigo no Lixo e no Spam é eliminado permanentemente da sua conta de acordo com esta regra.",
    fam_rule_wait_note:
      "Se cancelar, esta regra não começa e mantêm-se os limites que se aplicam hoje à sua conta. Podem ser mais curtos do que os limites da família e, nesse caso, o correio é eliminado mais cedo.",
    fam_rule_decline_waiting:
      "Se recusar, a regra que aceitou antes não começa e mantêm-se os limites que se aplicam hoje à sua conta. Podem ser mais curtos do que os limites da família e, nesse caso, o correio é eliminado mais cedo.",
    fam_rule_wait_cancel: "Cancelar regra",
    fam_rule_canceled_toast: "Regra de eliminação cancelada",
    fam_rule_decline_keeps:
      "Se recusar, os limites que aceitou antes mantêm-se.",
    fam_rule_decline_legacy:
      "A sua conta já segue os limites do plano familiar. Se recusar, aplicam-se os seus próprios limites. Podem ser mais curtos do que os da família e, nesse caso, o correio é eliminado mais cedo.",
    fam_rule_declined_earlier_toast:
      "Regra de eliminação recusada. Os limites que aceitou antes mantêm-se.",
    fam_consent_retention_warning:
      "Se esta alteração for aplicada, o correio no Lixo e no Spam que ultrapasse os novos limites é eliminado permanentemente da sua conta, incluindo o correio que já tem. A eliminação começa 7 dias depois de a alteração ser aplicada.",
    fam_consent_retention_binds:
      "Se esta alteração for aplicada, os limites da família para o Lixo e o Spam aplicam-se a si, mesmo que os tenha recusado antes. O correio que ultrapasse esses limites é então eliminado permanentemente da sua conta.",
    fam_consent_not_enforced:
      "{{name}}: esta definição é guardada, mas o Aster Mail não a impõe.",
    fam_consent_filter_not_enforced:
      "Este filtro é guardado, mas o Aster Mail não o aplica ao correio recebido.",
    fam_consent_unknown_title: "Alteração pedida ao seu plano familiar",
    fam_consent_unreadable:
      "O Aster Mail não consegue mostrar os detalhes desta alteração, por isso não a pode aceitar. Pode recusá-la.",
    fam_consent_filter_type: "Tipo",
    fam_consent_filter_allow: "Permitir",
    fam_consent_filter_scope: "Aplica-se a",
    fam_consent_filter_scope_all: "Toda a família",
    fam_consent_filter_scope_members: "Apenas membros",
    fam_consent_answer_failed:
      "Não foi possível guardar a sua resposta. Tente novamente.",
    fam_consent_change: "{{name}}: de {{old}} para {{new}}",
    fam_consent_note: "Nota do administrador: {{note}}",
    fam_consent_withdrawn:
      "Este pedido foi retirado. Não precisa de responder.",
    fam_consent_changed:
      "Este pedido foi alterado. Reveja-o e responda novamente.",
    fam_consent_gone: "Este pedido já foi resolvido ou expirou.",
    fam_consent_imap: "Acesso IMAP e SMTP",
    fam_consent_forwarding:
      "Bloquear o reencaminhamento para endereços externos",
    fam_ret_member_answers:
      "Respostas dos membros: {{accepted}} aceites, {{waiting}} pendentes, {{declined}} recusadas",
    fam_ret_save_withdraws:
      "Guardar uma alteração aqui retira qualquer pedido de consentimento em aberto sobre estes limites.",
    fam_org_event_consent_request_cancelled: "Pedido de consentimento retirado",
    fam_org_activity_consent_request_cancelled:
      "Um pedido de consentimento foi retirado após uma ação de {{actor}}",
    fam_ret_unsaved_consent:
      "As alterações requerem o consentimento dos membros antes de guardar",
    fam_ret_request_consent: "Pedir consentimento",
    fam_consent_retention_desc:
      "Atualizar a política de retenção de dados que afeta todas as contas dos membros",
    fam_consent_filter_create_desc:
      "Adicionar uma regra de filtro para todos os membros da organização",
    fam_consent_filter_enable_desc:
      "Ativar uma regra de filtro para todos os membros da organização",
    fam_consent_security_desc:
      "Atualizar a política de segurança que afeta todas as contas dos membros",
    fam_org_member_storage_updated: "Armazenamento atualizado",
    fam_org_member_save: "Guardar",
    fam_org_member_cancel: "Cancelar",
    fam_org_member_no_2fa: "Sem 2FA",
    fam_org_member_last_seen: "Visto pela última vez {{time}}",
    fam_org_member_pool_remaining:
      "{{count}} GB restantes no conjunto partilhado",
    fam_org_time_never_seen: "Nunca visto",
    fam_org_time_just_now: "agora mesmo",
    fam_org_time_minutes: "há {{count}} minutos",
    fam_org_time_hour: "há {{count}} hora",
    fam_org_time_hours: "há {{count}} horas",
    fam_org_time_yesterday: "Ontem",
    fam_org_time_days: "há {{count}} dias",
    fam_org_time_month: "há {{count}} mês",
    fam_org_time_months: "há {{count}} meses",
    fam_org_time_year: "há {{count}} ano",
    fam_org_time_years: "há {{count}} anos",
    fam_org_time_today: "hoje",
    fam_org_time_one_day_ago: "há 1 dia",
    fam_org_grace_banner:
      "O seu plano familiar expira a {{date}}. Renove-o para manter o acesso.",
    fam_org_grace_banner_expired:
      "O seu plano familiar expirou a {{date}}. Renove-o para restaurar o acesso.",
    fam_org_grace_banner_soon:
      "O seu plano familiar expira em breve. Renove-o para manter o acesso.",
    fam_org_cancelled_banner:
      "O seu plano familiar foi cancelado. Os membros vão perder o acesso.",
    fam_org_manage_billing: "Gerir faturação",
    fam_org_heading: "Família",
    fam_org_status_active: "Ativo",
    fam_org_status_expiring: "A expirar",
    fam_org_status_expired: "Expirado",
    fam_org_status_cancelled: "Cancelado",
    fam_org_members_count:
      "{{used}} de {{max}} lugares ocupados, {{count}} lugares disponíveis",
    fam_org_members_count_plural:
      "{{used}} de {{max}} lugares ocupados, {{seats}} lugares disponíveis",
    fam_seats_breakdown:
      "{{members}} membros, {{invites}} convites, {{reserved}} endereços reservados",
    fam_org_setting_up: "A configurar o seu plano familiar...",
    fam_org_refresh: "Atualizar",
    fam_org_checklist_title: "Comece a utilizar o seu plano familiar",
    fam_org_checklist_subscribe: "Subscrever um plano familiar",
    fam_org_checklist_invite: "Convide o seu primeiro membro",
    fam_org_checklist_security: "Reveja as definições de segurança",
    fam_org_back_to_family: "Família",
    fam_org_section_people: "Pessoas",
    fam_org_section_controls: "Controlos",
    fam_org_meter_seats: "Lugares",
    fam_org_meter_assigned: "Armazenamento atribuído",
    fam_org_unassigned_value: "{{size}} por atribuir",
    fam_org_you_manage: "Gere este plano",
    fam_org_you_are_member: "É membro deste plano",
    fam_org_leave_desc: "Remova a sua conta deste plano familiar",
    fam_org_invite_title: "Convidar alguém",
    fam_org_row_members_desc: "Convide pessoas e gira o armazenamento delas",
    fam_org_row_kids_desc: "Crie endereços para crianças",
    fam_org_row_shared_desc: "Caixas de correio que vários membros podem usar",
    fam_org_row_groups_desc: "Endereços que entregam a vários membros",
    fam_org_row_filters_desc: "Regras aplicadas ao correio de todos os membros",
    fam_org_row_domains_desc:
      "Domínios personalizados partilhados com os membros",
    fam_org_row_security_desc:
      "Requisitos de dois fatores e de início de sessão",
    fam_org_row_retention_desc:
      "Durante quanto tempo o correio da família é guardado",
    fam_org_row_activity_desc: "Alterações recentes no plano familiar",
    fam_org_n_members: "{{count}} membros",
    fam_org_n_members_one: "{{count}} membro",
    fam_org_n_members_other: "{{count}} membros",
    fam_org_n_invites: "{{count}} convites",
    fam_org_n_invites_one: "{{count}} convite",
    fam_org_n_invites_other: "{{count}} convites",
    fam_org_n_reserved: "{{count}} endereços reservados",
    fam_org_n_reserved_one: "{{count}} endereço reservado",
    fam_org_n_reserved_other: "{{count}} endereços reservados",
    fam_org_assigned_of_total: "{{used}} de {{total}} atribuídos",
    fam_org_stat_members: "Membros",
    fam_org_stat_storage_used: "Armazenamento utilizado",
    fam_org_stat_unassigned: "Não atribuído",
    fam_org_stat_seats_available: "{{count}} lugares disponíveis",
    fam_org_stat_seats_available_plural: "{{count}} lugares disponíveis",
    fam_org_stat_pending: "{{count}} pendentes",
    fam_org_stat_of_total: "de {{total}} no total",
    fam_org_preview_more: "+{{count}} mais",
    fam_org_preview_owner: "Proprietário",
    fam_org_preview_manage: "Gerir",
    fam_org_summary_security: "Segurança",
    fam_org_summary_checking: "A verificar conformidade...",
    fam_org_summary_all_2fa: "Todos os membros têm 2FA",
    fam_org_summary_partial_2fa: "{{compliant}}/{{total}} têm 2FA",
    fam_org_seats_full_notice:
      "Todos os 2 lugares estão ocupados. Atualize para o plano Família para ter até 6 membros.",
    fam_org_upgrade: "Atualizar",
    fam_org_manage_billing_plan: "Gerir faturação e alterações de plano",
    fam_org_no_members_title: "Ainda sem membros",
    fam_org_no_members_desc:
      "Convide alguém para partilhar este plano familiar",
    fam_org_members_info_title: "Membros",
    fam_org_members_info_desc:
      "Todas as pessoas no seu plano familiar. Cada membro tem a sua própria conta separada e encriptada. Como proprietário, pode convidar pessoas, definir a alocação de armazenamento de cada membro, transferir a propriedade ou remover membros.",
    fam_org_add_member: "Adicionar membro",
    fam_org_gb: "GB",
    fam_org_revoke_link_first: "Revogue primeiro o link existente",
    fam_org_storage_used_label: "{{size}} utilizados",
    fam_org_storage_remaining_label: "{{size}} restantes",
    fam_org_invite_cancel: "Cancelar",
    fam_org_invite_allocated: "{{count}} GB atribuídos",
    fam_org_invite_sent_ago: "Enviado {{time}}",
    fam_org_wizard_welcome: "Bem-vindo ao seu plano familiar",
    fam_org_wizard_setup_desc: "Assistente de configuração do plano familiar",
    fam_org_wizard_storage_summary:
      "{{storage}} de armazenamento partilhado - até {{count}} membros",
    fam_org_wizard_feat_members: "Membros",
    fam_org_wizard_feat_members_desc:
      "Convide até {{count}} pessoas, defina o armazenamento por membro",
    fam_org_wizard_feat_security: "Segurança",
    fam_org_wizard_feat_security_desc:
      "Exigir 2FA, limitar sessões, bloquear reencaminhamento",
    fam_org_wizard_feat_groups: "Grupos",
    fam_org_wizard_feat_groups_desc:
      "Encaminhe e-mails para vários membros de uma só vez",
    fam_org_wizard_feat_filters: "Filtros",
    fam_org_wizard_feat_filters_desc:
      "Regras de bloqueio, arquivo e etiquetagem em toda a organização",
    fam_org_wizard_feat_domains: "Domínios",
    fam_org_wizard_feat_domains_desc:
      "Partilhe domínios personalizados entre membros",
    fam_org_wizard_feat_retention: "Retenção",
    fam_org_wizard_feat_retention_desc:
      "Eliminar automaticamente o Lixo, o spam e o correio antigo",
    fam_org_wizard_not_now: "Agora não",
    fam_org_wizard_get_started: "Começar",
    fam_org_wizard_invite_title: "Convide o seu primeiro membro",
    fam_org_wizard_invite_desc: "Receberá um e-mail com um link para aderir.",
    fam_org_wizard_member_placeholder: "membro@exemplo.com",
    fam_org_wizard_storage_label: "Armazenamento para este membro",
    fam_org_wizard_pool_remaining:
      "{{count}} GB restantes no conjunto partilhado",
    fam_org_wizard_back: "Voltar",
    fam_org_wizard_skip: "Ignorar por agora",
    fam_org_wizard_send_invite: "Enviar convite",
    fam_org_wizard_done_title_sent: "Convite enviado. Explore o seu plano.",
    fam_org_wizard_done_title: "Explore o seu plano familiar",
    fam_org_wizard_done_desc_sent:
      "Convite enviado para {{email}}. A pessoa tem 7 dias para aceitar.",
    fam_org_wizard_done_desc:
      "Aqui está tudo o que pode configurar a partir dos separadores acima.",
    fam_org_wizard_invite_sent_to: "Convite enviado para {{email}}",
    fam_org_wizard_grid_security: "Segurança",
    fam_org_wizard_grid_security_desc:
      "Exigir 2FA e definir limites de sessão para todos os membros",
    fam_org_wizard_grid_groups: "Grupos",
    fam_org_wizard_grid_groups_desc:
      "Crie caixas de entrada partilhadas que encaminham para vários membros",
    fam_org_wizard_grid_filters: "Filtros",
    fam_org_wizard_grid_filters_desc:
      "Bloqueie remetentes e aplique regras a todas as caixas de entrada dos membros",
    fam_org_wizard_grid_domains: "Domínios",
    fam_org_wizard_grid_domains_desc:
      "Partilhe um domínio personalizado para que os membros possam enviar a partir dele",
    fam_org_wizard_grid_retention: "Retenção",
    fam_org_wizard_grid_retention_desc:
      "Defina agendamentos de eliminação automática para o Lixo, o spam e o correio enviado",
    fam_org_wizard_grid_activity: "Registo de atividade",
    fam_org_wizard_grid_activity_desc:
      "Veja cada ação administrativa: convites, remoções, alterações de política",
    fam_org_wizard_done: "Concluído",
    fam_org_plan_upgraded: "Plano atualizado",
    fam_org_invalid_email: "Introduza um endereço de e-mail válido",
    fam_org_invalid_storage:
      "Introduza uma quantidade de armazenamento de pelo menos 1 GB",
    fam_org_invite_revoked_toast: "Convite revogado",
    fam_org_member_removed_toast: "Membro removido",
    fam_org_admin_transferred_toast: "Administração transferida",
    title: "Definições",
    general: "Geral",
    account: "Conta",
    appearance: "Aparência",
    security: "Segurança",
    security_description: "Preferências de privacidade e segurança",
    notifications: "Notificações",
    notifications_denied_help:
      "As notificações estão bloqueadas pelo navegador. Ative-as nas definições do site do navegador para as ligar.",
    preferences: "Preferências",
    compose: "Compor",
    templates: "Modelos",
    feedback: "Comentários",
    feedback_description: "Diga-nos como podemos melhorar",
    language: "Idioma",
    language_description: "Escolha o seu idioma preferido",
    theme: "Tema",
    theme_description: "Selecione o seu esquema de cores preferido",
    theme_light: "Claro",
    theme_dark: "Escuro",
    theme_system: "Sistema",
    color_theme: "Tema de cor",
    color_theme_description:
      "Escolha uma paleta de cores predefinida para a aplicação",
    color_theme_default: "Predefinido",
    color_theme_purple: "Roxo",
    color_theme_green: "Verde",
    color_theme_rose: "Rosa",
    color_theme_orange: "Laranja",
    color_theme_teal: "Verde-azulado",
    color_theme_indigo: "Índigo",
    color_theme_amber: "Âmbar",
    color_theme_cyan: "Ciano",
    color_theme_slate: "Ardósia",
    color_theme_aster_blue: "Aster Blue",
    color_theme_lime: "Lima",
    color_theme_fuchsia: "Fúcsia",
    custom_theme_title: "Tema personalizado",
    fonts_title: "Tipos de letra",
    fonts_description:
      "Escolha os tipos de letra que vê na aplicação, no seu correio e enquanto escreve",
    fill_all_icons: "Preencher todos os ícones",
    fill_all_icons_description:
      "Utilize ícones preenchidos em toda a aplicação.",
    senders_title: "Remetentes",
    addons_and_payments_title: "Complementos e pagamentos",
    your_referrals_title: "As suas indicações",
    name_and_photo_title: "Nome e fotografia",
    reading_messages_title: "Leitura de mensagens",
    export_contents_title: "O que está incluído",
    custom_theme_description: "Crie a sua própria paleta de cores",
    custom_theme_colors_title: "Cores do tema",
    custom_theme_color_label: "Cor base",
    language_format_title: "Idioma e formato",
    custom_theme_active: "Aplicado atualmente",
    custom_theme_inactive:
      "Escolha uma cor para aplicar o seu tema personalizado",
    custom_theme_role_accent: "Destaque",
    custom_theme_role_accent_hover: "Destaque (ao passar o rato)",
    custom_theme_role_background: "Fundo",
    custom_theme_role_background_secondary: "Fundo (secundário)",
    custom_theme_role_sidebar: "Barra lateral",
    custom_theme_role_text: "Texto",
    custom_theme_role_text_secondary: "Texto (secundário)",
    custom_theme_role_border: "Limite",
    custom_theme_reset_role: "Repor para automático",
    custom_theme_reset_all: "Repor tudo para automático",
    font_choice_title: "Tipo de letra",
    font_choice_description:
      "Escolha o tipo de letra utilizado em toda a aplicação",
    font_option_default: "Predefinido do Aster",
    font_option_system: "Tipo de letra do sistema",
    writing_font_title: "Tipo de letra de escrita",
    writing_font_description:
      "Tipo de letra que vê ao escrever um e-mail. Não altera o que os destinatários veem.",
    email_font_choice_title: "Tipo de letra dos e-mails",
    email_font_choice_description: "Tipo de letra utilizado ao ler e-mails",
    email_font_option_match_app: "Igual ao da aplicação",
    email_address: "Endereço de e-mail",
    email_address_description: "O seu endereço de e-mail principal",
    display_name: "Nome a apresentar",
    display_name_description: "Nome apresentado aos destinatários",
    signature: "Assinatura",
    signature_description: "Definições da assinatura de e-mail",
    signature_disabled: "Desativada",
    signature_enabled: "Ativada",
    signature_custom: "Personalizada",
    custom_signature: "Assinatura personalizada",
    time_zone: "Fuso horário",
    time_zone_description:
      "Fuso horário utilizado para apresentar as horas dos e-mails em todos os seus dispositivos",
    time_zone_auto: "Automático (fuso do dispositivo)",
    time_zone_search_placeholder: "Pesquisar uma cidade ou região",
    time_zone_no_results: "Nenhum fuso horário correspondente",
    time_zone_show_all: "Mostrar todos os fusos horários",
    date_format: "Formato de data",
    date_format_description: "Como as datas são apresentadas",
    calendar_invitations: "Convites de calendário",
    calendar_invitations_description:
      "Escolha quando um convite é adicionado ao seu calendário",
    calendar_invitations_when_responding: "Quando responder",
    calendar_invitations_on_open: "Quando abrir o convite",
    week_starts_on: "Primeiro dia da semana",
    week_starts_on_description:
      "Escolha o dia em que a semana começa nos seletores de data e no Aster Calendar",
    density: "Densidade",
    density_description: "Ajustar o espaçamento dos itens",
    density_comfortable: "Confortável",
    density_compact: "Compacto",
    auto_save_drafts: "Guardar rascunhos automaticamente",
    auto_save_drafts_description:
      "Guardar rascunhos automaticamente ao escrever",
    desktop_notifications: "Notificações no computador",
    desktop_notifications_description: "Receber notificações de novos e-mails",
    email_notifications: "Notificações por e-mail",
    email_notifications_description: "Receber resumos por e-mail",
    sound: "Som",
    sound_description: "Reproduzir som para novos e-mails",
    two_factor_auth: "Autenticação de dois fatores",
    two_factor_auth_description: "Adicionar uma camada extra de segurança",
    encryption_keys: "Chaves de encriptação",
    encryption_keys_description:
      "As suas chaves de encriptação são guardadas em segurança na memória",
    end_to_end_encryption: "Encriptação de ponta a ponta",
    always_on: "Sempre ativa",
    your_encryption_key: "Chave OpenPGP",
    key_fingerprint: "Código de verificação",
    external_key_title: "A sua própria chave OpenPGP",
    external_key_description:
      "Importe uma chave que já utiliza noutras apps. O Aster Mail utiliza-a para ler o correio encriptado com essa chave e, quando a publica, as pessoas fora do Aster podem encontrá-la.",
    external_key_none: "Não importou nenhuma chave.",
    external_key_import: "Importar chave",
    external_key_import_title: "Importar a sua chave OpenPGP",
    external_key_import_description:
      "Escolha o ficheiro que contém a sua chave privada. O Aster Mail encripta a chave com as chaves da sua conta antes de sair deste dispositivo.",
    external_key_file_label: "Ficheiro da chave",
    external_key_choose_file: "Escolher ficheiro",
    external_key_passphrase_label: "Frase de acesso da chave",
    external_key_passphrase_hint:
      "Se a sua chave tiver uma frase de acesso, introduza-a aqui. O Aster Mail não a guarda.",
    external_key_check: "Continuar",
    external_key_review_title: "Rever a sua chave",
    external_key_review_description:
      "Verifique estes detalhes antes de importar a chave.",
    external_key_algorithm: "Algoritmo",
    external_key_expiry: "Expira",
    external_key_never_expires: "Nunca expira",
    external_key_expires_on: "Expira a {{date}}",
    external_key_expires_soon:
      "Esta chave expira a {{date}}. Para continuar a receber correio encriptado, prolongue a validade na app onde criou a chave e depois substitua-a aqui.",
    external_key_expires_soon_short: "Expira em breve",
    external_key_warning_rsa_2048:
      "Esta chave usa RSA de 2048 bits, abaixo das recomendações atuais. Considere criar uma chave mais forte.",
    external_key_changes_title: "O Aster Mail faz estas alterações à chave:",
    external_key_change_preferences:
      "Atualiza as preferências de algoritmo para que os remetentes usem encriptação forte.",
    external_key_change_user_id: "Adiciona {{address}} à chave.",
    external_key_change_attributes: "Remove as fotografias anexadas à chave.",
    external_key_change_certifications:
      "Remove as assinaturas de outras pessoas.",
    external_key_change_user_ids_removed:
      "Remove identidades expiradas ou revogadas.",
    external_key_change_subkeys_removed:
      "Remove subchaves que não são válidas.",
    external_key_replace_warning:
      "Substituir a chave elimina a atual. O correio encriptado com a chave antiga deixa de poder ser lido em todos os dispositivos.",
    external_key_imported: "Chave importada",
    external_key_your_key: "Chave importada",
    external_key_published: "Publicada",
    external_key_not_published: "Não publicada",
    external_key_publish_label: "Publicar para remetentes externos",
    external_key_publish_description:
      "As pessoas fora do Aster que procuram {{address}} encontram esta chave e usam-na para encriptar o correio que lhe enviam.",
    external_key_stop_publishing: "Deixar de publicar",
    external_key_published_toast: "Chave publicada",
    external_key_unpublished_toast: "A chave deixou de estar publicada",
    external_key_replace: "Substituir chave",
    external_key_delete: "Eliminar chave",
    external_key_delete_title: "Eliminar a chave importada?",
    external_key_delete_message:
      "O correio que remetentes externos encriptaram com esta chave deixa de poder ser lido em todos os dispositivos. Não é possível anular esta ação.",
    external_key_deleted_toast: "Chave eliminada",
    external_key_devices_not_ready:
      "Alguns dos seus dispositivos ainda não podem usar esta chave. Atualize o Aster Mail nesses dispositivos e tente novamente.",
    external_key_device_row: "{{platform}}, última atividade a {{date}}",
    external_key_needs_reimport:
      "O Aster Mail não consegue abrir a chave importada neste dispositivo. Para continuar a ler o correio encriptado com ela, importe a chave novamente.",
    external_key_needs_upgrade:
      "Para importar a sua própria chave, altere primeiro a palavra-passe. A alteração atualiza a sua conta para o formato de chave de que esta funcionalidade precisa.",
    external_key_open_password_settings: "Abrir definições da palavra-passe",
    external_key_export_public: "Exportar chave pública",
    external_key_device_android: "Android",
    external_key_device_ios: "iOS",
    external_key_device_desktop: "Aplicação para computador",
    external_key_device_web: "Web",
    external_key_device_bridge: "Aster Bridge",
    external_key_device_other: "Outro dispositivo",
    external_key_uid_mismatch:
      "Esta chave não inclui {{address}}, por isso não está publicada. Para a publicar, adicione um ID de utilizador com este endereço na aplicação onde criou a chave e importe a chave novamente.",
    external_key_error_unreadable:
      "O Aster Mail não consegue ler este ficheiro. Escolha um ficheiro que contenha uma chave privada OpenPGP.",
    external_key_error_read_file:
      "O Aster Mail não consegue abrir este ficheiro. Tente novamente.",
    external_key_error_not_private:
      "Este ficheiro contém uma chave pública. Escolha o ficheiro que contém a sua chave privada.",
    external_key_error_unsupported_version:
      "O Aster Mail não suporta esta versão de chave. Use uma chave da versão 4.",
    external_key_error_unsupported_algorithm:
      "O Aster Mail suporta chaves RSA e Curve25519. Esta chave usa outro algoritmo.",
    external_key_error_weak_rsa:
      "Esta chave RSA tem menos de 2048 bits. Use uma chave mais forte.",
    external_key_error_stub_key:
      "Esta chave não contém todas as partes privadas. Se a guarda num cartão inteligente, exporte antes uma cópia completa.",
    external_key_error_passphrase_required:
      "Esta chave tem uma frase de acesso. Introduza-a para continuar.",
    external_key_error_wrong_passphrase: "A frase de acesso está incorreta.",
    external_key_error_expired:
      "Esta chave expirou. Prolongue a validade na app onde a criou e importe-a novamente.",
    external_key_error_revoked:
      "Esta chave está revogada, por isso não a pode importar.",
    external_key_revocation_saved:
      "Revogação guardada. A sua chave já não está publicada.",
    external_key_error_invalid_signature:
      "Esta chave tem uma autoassinatura inválida.",
    external_key_error_weak_signature:
      "Esta chave está assinada com um algoritmo de hash fraco. Assine-a novamente com SHA-256 ou superior.",
    external_key_error_no_encryption_subkey:
      "Esta chave não tem nenhuma subchave capaz de encriptar correio.",
    external_key_error_fingerprint_changed:
      "O Aster Mail não consegue preparar esta chave sem alterar a impressão digital. Experimente outra chave.",
    external_key_error_exists:
      "Já tem uma chave importada. Para usar outra, substitua-a.",
    external_key_error_generic: "Ocorreu um erro. Tente novamente.",
    key_publish_step_up_title: "Confirme a sua palavra-passe",
    key_publish_step_up_renewal_description:
      "A sua chave de encriptação foi renovada. Para publicar a nova chave e receber e-mails encriptados, introduza a sua palavra-passe.",
    key_publish_step_up_external_description:
      "Para publicar a sua chave e permitir que outras pessoas a encontrem, introduza a sua palavra-passe.",
    key_publish_step_up_repair_description:
      "Para atualizar a chave de identidade da sua conta e concluir a atualização de chaves, introduza a sua palavra-passe.",
    protection_change_step_up_description:
      "Para fazer esta alteração, confirme a sua palavra-passe.",
    key_publish_step_up_confirm: "Publicar chave",
    external_key_error_step_up:
      "Para publicar a sua chave, confirme a sua palavra-passe e tente novamente.",
    external_key_error_file_too_large:
      "Este ficheiro tem mais de 1 MB. Escolha o ficheiro que contém apenas a sua chave.",
    external_key_error_rsa_too_large:
      "Esta chave RSA tem mais de 4096 bits. O Aster Mail suporta chaves RSA até 4096 bits.",
    external_key_error_invalid_key_material:
      "A parte privada desta chave não corresponde à parte pública, por isso o ficheiro pode estar danificado. Exporte uma nova cópia da chave e tente novamente.",
    external_key_error_no_user_id:
      "Esta chave não tem um ID de utilizador válido. Adicione um na app em que criou a chave e importe-a novamente.",
    external_key_error_aster_key:
      "Esta chave foi criada pelo Aster Mail para a sua conta. Importe uma chave que tenha criado noutra app.",
    external_key_error_bad_challenge:
      "O pedido de verificação expirou. Tente novamente.",
    external_key_error_bad_signature:
      "O Aster Mail não conseguiu verificar que esta chave lhe pertence. Confirme que escolheu o ficheiro de chave correto e tente novamente.",
    external_key_error_not_available:
      "A importação da sua própria chave não está disponível para a sua conta.",
    external_key_error_account_changed:
      "Mudou de conta enquanto a chave estava a ser guardada. Volte à conta que pretende utilizar e tente novamente.",
    external_key_error_key_changed:
      "A sua chave importada foi alterada noutro dispositivo. Feche esta janela e tente novamente.",
    external_key_error_stop_publishing:
      "O Aster Mail não conseguiu deixar de publicar a sua chave. Tente novamente.",
    external_key_revocation_confirm_title: "Guardar a chave revogada?",
    external_key_revocation_confirm_message:
      "Este ficheiro revoga a sua chave importada. Quando o guarda, o Aster Mail deixa de publicar a chave e ninguém a pode utilizar para encriptar novos emails para si. Pode continuar a ler os emails que já recebeu.",
    external_key_revocation_confirm: "Guardar revogação",
    external_key_loading: "A carregar as definições da sua chave",
    external_key_expired_short: "Expirada",
    info_fingerprint_title: "O que é este código?",
    info_fingerprint_description:
      "Um código curto gerado a partir da sua chave de encriptação. Se a pessoa com quem troca e-mails comparar este código com o dela e coincidirem, ambos podem ter a certeza de que as mensagens são privadas e não foram alteradas.",
    info_active_key_title: "Chave ativa",
    info_active_key_description:
      "O Aster usa esta chave para encriptar e assinar o seu email. As chaves anteriores continuam guardadas, para que possa ler mensagens mais antigas.",
    copy_fingerprint: "Copiar código de verificação",
    copy_public_key: "Copiar chave pública",
    view_public_key: "Ver chave pública",
    failed_download_codes:
      "Não foi possível transferir os códigos de recuperação. Tente novamente.",
    export_keys: "Exportar chaves e códigos de recuperação",
    recovery_codes: "Códigos de recuperação",
    changes_saved_automatically: "As alterações são guardadas automaticamente",
    reset: "Repor",
    behavior: "Comportamento",
    behavior_description: "Personalizar o comportamento da aplicação",
    developer: "Programador",
    developer_description:
      "Ferramentas de desenvolvimento e informações de depuração",
    updates: "Atualizações",
    updates_description:
      "Procure atualizações da aplicação e configure a atualização automática",
    updates_check_now: "Procurar atualizações",
    updates_checking: "A procurar atualizações...",
    updates_up_to_date: "Tem a versão mais recente",
    updates_check_failed:
      "Não foi possível procurar atualizações. Tente novamente dentro de momentos.",
    updates_install_failed:
      "Não foi possível instalar a atualização. Tente novamente ou transfira a versão mais recente em astermail.org/download.",
    updates_available: "Atualização disponível: {{version}}",
    updates_current_version: "Versão atual: {{version}}",
    updates_install_and_restart: "Instalar e reiniciar",
    updates_installing: "A transferir a atualização... {{percent}}%",
    updates_downloading: "A transferir a atualização...",
    updates_last_checked: "Última verificação: {{when}}",
    updates_never_checked: "Nunca verificado",
    updates_auto_label: "Procurar atualizações automaticamente",
    updates_auto_description:
      "O Aster Mail procura novas versões e avisa quando uma estiver pronta para instalar.",
    updates_release_notes: "Notas da versão",
    updates_banner_title: "O Aster Mail {{version}} está disponível",
    updates_banner_action: "Instalar agora",
    updates_unsupported:
      "As atualizações são geridas pelo seu sistema operativo ou navegador",
    updates_dismiss: "Depois",
    updates_card_preparing: "A preparar a atualização",
    updates_card_preparing_detail: "A iniciar a transferência",
    updates_card_downloading: "A transferir o Aster Mail {{version}}",
    updates_card_size: "{{downloaded}} de {{total}}",
    updates_card_installing: "A instalar a atualização",
    updates_card_installing_detail:
      "O Aster Mail vai reiniciar dentro de instantes.",
    updates_card_failed: "Não foi possível instalar a atualização",
    updates_card_failed_detail: "Verifique a sua ligação e tente novamente.",
    updates_card_available_detail:
      "O Aster Mail reinicia para concluir a instalação.",
    updates_time_left_moment: "Quase concluído",
    updates_time_left_seconds: "Cerca de {{seconds}} s restantes",
    updates_time_left_minutes: "Cerca de {{minutes}} min restantes",
    updates_try_again: "Tentar novamente",
    updates_whats_new: "Novidades",
    billing: "Faturação",
    billing_description: "Gerir a sua subscrição e métodos de pagamento",
    undo_send: "Anular envio",
    undo_send_description:
      "Defina um atraso antes do envio dos e-mails para poder anulá-lo",
    blocked: "Bloqueados",
    blocked_description: "Gerir remetentes bloqueados",
    accessibility: "Acessibilidade",
    encryption: "Encriptação",
    privacy_and_security: "Privacidade e segurança",
    addresses: "Aliases e domínios",
    reading_page: "Leitura",
    writing_page: "Escrita",
    nav_mail: "Correio",
    nav_app: "Aplicação",
    conversations: "Conversas",
    message_list: "Lista de mensagens",
    reactions: "Reações",
    spam_and_blocking: "Spam e bloqueio",
    spam_and_trash: "Spam e lixo",
    keep_reading_pane_open: "Manter o painel de leitura aberto",
    keep_reading_pane_open_description:
      "Mantenha o painel de leitura visível quando nenhuma mensagem estiver selecionada.",
    organize_mail: "Organizar o correio",
    plan_and_storage: "Plano e armazenamento",
    import_and_export: "Importar e exportar",
    hint_security: "Palavra-passe, início de sessão e dispositivos",
    hint_addresses: "Mais endereços de e-mail para a sua conta",
    hint_plan: "Atualização, faturação e armazenamento",
    hint_reading: "Caixa de entrada, conversas e gestos de deslize",
    hint_writing: "Assinatura, modelos e anular envio",
    hint_organize: "Regras, reencaminhamento e resposta automática",
    hint_spam: "Correio não solicitado e remetentes bloqueados",
    hint_import_and_export: "Traga o seu correio ou guarde uma cópia",
    hint_notifications: "Alertas e sons",
    hint_appearance: "Tema, idioma e tamanho do texto",
    hint_help: "Contactar o suporte e informações da app",
    more_options: "Mais opções",
    more_options_hint: "Definições que raramente precisa de alterar",
    your_devices: "Os seus dispositivos",
    plan_tab: "Plano",
    aliases_and_domains: "Aliases e domínios",
    snooze: "Adiar",
    mail_management: "Gestão de e-mail",
    change_appearance: "Alterar a aparência do Aster",
    security_settings: "Definições de segurança",
    login_alerts_sessions_title: "Alertas de início de sessão e sessões",
    manage_security_description:
      "Gerir a segurança da sua conta e as preferências de autenticação",
    session_timeout: "Tempo limite da sessão",
    session_timeout_disabled: "O tempo limite da sessão está desativado",
    timeout_duration: "Duração do tempo limite",
    timeout_logout_description:
      "Após este período de inatividade, a sessão é terminada e terá de iniciar sessão novamente.",
    login_alerts: "Alertas de início de sessão",
    login_alerts_description:
      "Receber notificações de novos inícios de sessão na sua conta",
    recent_sign_ins: "Inícios de sessão recentes",
    no_sign_in_history: "Ainda sem histórico de início de sessão",
    external_link_warnings: "Avisos de links externos",
    unsubscribe_confirm: "Confirmação de cancelamento da subscrição",
    unsubscribe_confirm_enabled:
      "Confirmar antes de abrir a página de cancelamento da subscrição de um remetente",
    unsubscribe_confirm_disabled:
      "As páginas de cancelamento da subscrição abrem sem confirmação",
    external_link_warning_enabled:
      "Mostrar aviso antes de abrir links externos em e-mails",
    external_link_warning_disabled:
      "Os links abrem diretamente, sem confirmação",
    ipfs_attachment_storage: "Armazenamento de anexos IPFS",
    ipfs_enabled_description:
      "Os anexos são guardados no armazenamento IPFS privado do Aster",
    ipfs_disabled_description:
      "Guardar anexos no armazenamento IPFS privado do Aster",
    forward_secrecy: "Sigilo futuro",
    forward_secrecy_disable_title: "Desativar o sigilo futuro?",
    forward_secrecy_disable_message:
      "As novas mensagens deixam de utilizar chaves rotativas, pelo que uma chave divulgada mais tarde pode desbloquear mais do seu correio. Pode voltar a ativá-lo em qualquer altura.",
    login_alerts_disable_title: "Desativar os alertas de início de sessão?",
    login_alerts_disable_message:
      "Deixa de receber um e-mail quando um novo dispositivo inicia sessão na sua conta.",
    turn_off_action: "Desativar",
    forward_secrecy_enabled_description:
      "As chaves são renovadas {{frequency}}",
    forward_secrecy_disabled_description:
      "Renovar automaticamente as chaves de encriptação para maior segurança",
    forward_secrecy_setup_failed:
      "Não foi possível ativar o sigilo futuro. Verifique a ligação e tente novamente.",
    current_key_status: "Estado atual da chave",
    age: "Idade",
    fingerprint: "Impressão digital",
    pgp_key_checking: "A procurar uma chave PGP...",
    pgp_key_found: "Chave PGP encontrada",
    pgp_key_not_found: "Nenhuma chave PGP registada",
    pgp_key_discovered_via: "Encontrada através de {source}",
    key_rotation_interval: "Intervalo de rotação de chaves",
    key_history_limit: "Limite do histórico de chaves",
    key_history_description:
      "As chaves antigas são mantidas para desencriptar e-mails antigos. Defina como ilimitado para manter o histórico completo.",
    rotate_keys_now: "Renovar chaves agora",
    rotate_keys_description:
      "Renove manualmente as suas chaves de encriptação. Os e-mails antigos continuarão legíveis.",
    rotate_keys_button: "Rodar",
    password: "Palavra-passe",
    change_password: "Alterar palavra-passe",
    change_password_description: "Alterar a palavra-passe da sua conta",
    password_last_updated: "Última atualização em {{date}}.",
    current_password: "Palavra-passe atual",
    new_password: "Nova palavra-passe",
    confirm_new_password: "Confirmar nova palavra-passe",
    enter_current_password: "Introduza a palavra-passe atual",
    enter_new_password: "Introduza a nova palavra-passe",
    confirm_new_password_placeholder: "Confirme a nova palavra-passe",
    passwords_do_not_match: "As palavras-passe não coincidem",
    password_min_length: "A palavra-passe tem de ter pelo menos 8 caracteres",
    password_max_length: "A palavra-passe tem de ter menos de 128 caracteres",
    user_not_found: "Utilizador não encontrado",
    session_expired_sign_in: "A sua sessão expirou. Inicie sessão novamente.",
    current_password_incorrect: "A palavra-passe atual está incorreta",
    failed_change_password:
      "Não foi possível alterar a sua palavra-passe. Tente novamente.",
    plan_badge_star: "Star",
    plan_badge_nova: "Nova",
    plan_badge_supernova: "Supernova",
    plan_badge_aria: "Subscritor {{plan}}",
    plan_badge_thanks: "Obrigado por ser subscritor {{plan}}.",
    alias_reencrypt_failed:
      "Não foi possível reencriptar com segurança um dos seus aliases, por isso a sua palavra-passe não foi alterada. Remova o alias afetado e tente novamente, ou contacte o suporte.",
    contact_reencrypt_failed:
      "Não foi possível reencriptar com segurança um dos seus contactos, por isso a sua palavra-passe não foi alterada. Remova o contacto afetado e tente novamente, ou contacte o suporte.",
    password_change_client_upgrade_required:
      "Esta versão do Aster Mail não consegue alterar a sua palavra-passe. Atualize para a versão mais recente e tente novamente.",
    password_change_reencryption_incomplete:
      "Alguns dos seus aliases não terminaram de ser reencriptados, pelo que a sua palavra-passe não foi alterada. Tente novamente e contacte o suporte se isto continuar a acontecer.",
    password_change_fingerprint_mismatch:
      "Esta sessão começou noutra rede ou noutro navegador, pelo que o Aster Mail não alterou a sua palavra-passe. Para a alterar, termine sessão, inicie sessão novamente e tente outra vez.",
    password_change_identity_continuity_required:
      "O Aster Mail não alterou a sua palavra-passe porque a alteração removeria chaves de encriptação de que as suas mensagens mais antigas precisam. Para tentar novamente, termine sessão, inicie sessão novamente e altere a sua palavra-passe.",
    password_change_data_not_carried:
      "O Aster Mail não alterou a sua palavra-passe porque alguns dos seus dados encriptados não puderam ser transferidos. Nada foi perdido. Para tentar de novo, termine sessão, inicie sessão novamente e altere a palavra-passe.",
    password_change_vault_changed:
      "As suas chaves de encriptação mudaram noutro dispositivo enquanto alterava a palavra-passe, por isso o Aster Mail não a alterou. Tente novamente.",
    password_change_code_hint:
      "Opcional. Num dispositivo Guard aprovado, um código da sua app de autenticação aplica a alteração de imediato em vez de a reter.",
    password_change_vault_out_of_date:
      "A sua palavra-passe foi alterada noutro dispositivo, pelo que esta sessão está desatualizada. Para alterar a sua palavra-passe, termine sessão e inicie sessão novamente com a sua palavra-passe atual.",
    update_password: "Atualizar palavra-passe",
    updating: "A atualizar...",
    password_change_encrypted_data_warning:
      "As suas etiquetas, assinaturas e modelos são reencriptados quando altera a palavra-passe. Se a ligação cair durante este processo, esses dados não poderão ser recuperados.",
    password_change_background_reencrypt_failed:
      "A sua palavra-passe foi alterada, mas parte do correio enviado e das definições não terminou de ser reencriptada. Contacte o suporte se algum correio ou definição aparecer ilegível.",
    previous_password: "Palavra-passe anterior",
    password_change_sent_mail_locked:
      "A sua palavra-passe foi alterada. {{count}} e-mails enviados estavam encriptados com uma palavra-passe anterior e não foram atualizados. Para os desbloquear, selecione Recuperar dados na faixa no topo da sua caixa de entrada.",
    password_changed_signing_out:
      "Palavra-passe alterada. A terminar sessão...",
    password_changed_success: "Palavra-passe alterada",
    session_security: "Segurança da sessão",
    browsers_and_devices: "Navegadores e dispositivos",
    session_privacy_description:
      "Para proteger a sua privacidade, não registamos detalhes da sessão nem informações do dispositivo",
    sign_out_everywhere: "Terminar sessão em todos os outros locais",
    signing_out: "A terminar sessão...",
    sign_out_description:
      "Isto terminará a sessão em todos os outros dispositivos e navegadores",
    sign_out_everywhere_confirm:
      "Terminar sessão em todos os outros locais? Isto termina todas as outras sessões ativas.",
    sign_out_everywhere_success:
      "Sessão terminada em {{count}} outra(s) sessão(ões)",
    failed_sign_out:
      "Não foi possível terminar as outras sessões. Tente novamente.",
    active_now: "Ativo agora",
    minutes_ago: "há {{count}} minutos",
    minutes_ago_one: "há {{count}} minuto",
    hours_ago: "há {{count}} horas",
    hours_ago_one: "há {{count}} hora",
    days_ago: "há {{count}} dias",
    days_ago_one: "há {{count}} dia",
    this_device: "Este dispositivo",
    signed_in_date: "Sessão iniciada a {{date}}",
    sign_out: "Terminar sessão",
    sign_out_all_other: "Terminar todas as outras sessões",
    sign_out_device_confirm:
      "Terminar a sessão de {{device}}? Será necessária a sua palavra-passe para voltar a entrar.",
    sign_out_session_confirm: "Terminar esta sessão?",
    no_active_sessions: "Nenhuma sessão ativa encontrada",
    failed_load_sessions:
      "Não foi possível carregar as sessões. Tente novamente.",
    failed_load_security_status:
      "Não foi possível carregar as suas definições de segurança. Tente novamente.",
    load_more_sessions: "Carregar mais {{count}} sessões",
    load_more_sessions_one: "Carregar mais {{count}} sessão",
    two_fa_enabled:
      "Ativada ({{count}} códigos de cópia de segurança restantes)",
    two_fa_enabled_one:
      "Ativada ({{count}} código de cópia de segurança restante)",
    two_fa_add_security: "Adicionar uma camada extra de segurança com 2FA",
    basics_section_title: "Palavra-passe e verificação em duas etapas",
    two_step_verification: "Verificação em duas etapas",
    two_step_verification_description:
      "Recomendamos que exija um código de verificação além da sua palavra-passe.",
    authenticator_app: "Autenticador 2FA",
    enable_2fa: "Ativar 2FA",
    setup_2fa: "Configurar",
    notifications_configure: "Configure como e quando recebe notificações",
    notifications_enabled: "Notificações ativadas",
    notifications_blocked: "Notificações bloqueadas",
    notifications_not_supported: "Não suportado",
    permission_required: "Permissão necessária",
    notifications_enabled_description:
      "Receberá notificações no computador para novos e-mails",
    notifications_blocked_description:
      "Ative as notificações nas definições do seu navegador",
    notifications_unsupported_description:
      "O seu navegador não suporta notificações",
    permission_required_description:
      "Conceda permissão para receber notificações",
    channels: "Canais",
    desktop: "Computador",
    show_desktop_notifications: "Mostrar notificações no computador",
    blocked_by_browser: "Bloqueado pelo navegador",
    blocked_by_os: "Ative nas definições de notificações do sistema",
    open_system_notification_settings: "Abrir Definições",
    sound_new_notifications: "Reproduzir som para novas notificações",
    badge_count_setting: "Indicador de não lidos",
    badge_count_setting_description:
      "Mostrar o número de não lidos no ícone da aplicação",
    push: "Notificações push",
    push_subscribe_failed:
      "As notificações estão ativadas, mas não foi possível configurar a entrega em segundo plano. Só recebe notificações enquanto o Aster Mail estiver aberto.",
    push_notifications_description: "Receber notificações push no telemóvel",
    events: "Eventos",
    new_emails: "Novos e-mails",
    new_email_description: "Quando recebe um novo e-mail",
    replies: "Respostas",
    replies_description: "Quando alguém responde ao seu e-mail",
    toast_position: "Posição das notificações",
    toast_position_description:
      "Onde os pop-ups de notificação aparecem no ecrã",
    toast_position_top: "Topo",
    toast_position_top_right: "Superior direito",
    toast_position_middle: "Centro",
    toast_position_bottom_right: "Inferior direito",
    toast_position_top_left: "Superior esquerdo",
    toast_position_bottom_left: "Inferior esquerdo",
    toast_duration: "Duração da notificação",
    toast_duration_description: "Quanto tempo as notificações ficam no ecrã",
    toast_duration_default: "Predefinição (2 s)",
    toast_duration_long: "Longa (5 s)",
    toast_duration_longer: "Mais longa (10 s)",
    toast_duration_longest: "Máxima (20 s)",
    notification_content: "Conteúdo da notificação",
    notification_content_description:
      "Escolha o que as notificações de novos e-mails revelam",
    notification_content_full: "Remetente e assunto",
    notification_content_sender: "Apenas o remetente",
    notification_content_hidden: "Sem remetente nem assunto",
    send_test_notification: "Enviar notificação de teste",
    test_notification_blocked:
      "Ative as notificações no computador para as testar.",
    quiet_hours: "Horário silencioso",
    enable_quiet_hours: "Ativar horário silencioso",
    mute_notifications_description:
      "Silenciar notificações durante horários definidos",
    from: "De",
    to: "Até",
    behavior_shortcuts: "Comportamento e atalhos",
    mark_as_read: "Marcar como lido",
    mark_as_read_description: "Quando marcar e-mails como lidos",
    emails_per_page: "E-mails por página",
    emails_per_page_description:
      "Número de e-mails mostrados por página na Caixa de entrada, Arquivo e outras pastas",
    continuous_scrolling: "Deslocamento contínuo",
    continuous_scrolling_description:
      "Carrega mais emails à medida que se desloca, em vez de os mostrar por páginas",
    immediately: "Imediatamente",
    after_1_second: "Após 1 segundo",
    after_3_seconds: "Após 3 segundos",
    never_manual: "Nunca (apenas manual)",
    auto_advance: "Depois de arquivar ou eliminar",
    reactions_enabled: "Reações",
    reactions_enabled_description:
      "Permite reagir a mensagens com emojis e ver as reações de outras pessoas",
    auto_advance_description:
      "Que e-mail abrir depois de arquivar ou eliminar o que está a ler",
    auto_advance_next: "Ir para o próximo e-mail",
    auto_advance_previous: "Ir para o e-mail anterior",
    auto_advance_back: "Voltar à lista de e-mails",
    reading_pane_position: "Posição do painel de leitura",
    reading_pane_description: "Onde mostrar a pré-visualização do e-mail",
    right_side: "Lado direito",
    bottom: "Inferior",
    hidden_click_to_open: "Oculto (clique para abrir)",
    default_reply: "Resposta predefinida",
    default_reply_description: "Ação predefinida ao responder a e-mails",
    reply_to_sender: "Responder ao remetente",
    reply_to_all: "Responder a todos",
    force_dark_mode_emails: "Forçar modo escuro para e-mails",
    force_dark_mode_emails_description:
      "Apresentar o conteúdo dos e-mails em modo escuro enquanto a Aster estiver a usar o tema escuro, substituindo o estilo original",
    translation: "Tradução",
    translate_incoming: "Traduzir correio recebido",
    translate_incoming_description:
      "Traduza mensagens escritas noutros idiomas no seu dispositivo.",
    translate_incoming_info:
      "A tradução é feita inteiramente no seu dispositivo com modelos auto-hospedados. Nada do que lê é alguma vez enviado para um serviço de tradução.",
    translate_off: "Desligado",
    translate_ask: "Perguntar sempre",
    translate_always: "Traduzir sempre",
    translate_my_languages: "Idiomas que lê",
    translate_my_languages_description:
      "Idiomas que já lê. No modo «Perguntar sempre», o Aster não se oferece para os traduzir. Para manter um idioma intacto também no modo «Traduzir sempre», adicione-o a «Nunca traduzir».",
    translate_never_languages: "Nunca traduzir",
    translate_never_languages_description:
      "Nunca traduzir o correio nestes idiomas, em nenhum modo.",
    translate_add_language: "Adicionar idioma",
    translate_auto_detected: "Detetado automaticamente no seu dispositivo",
    translate_confirm_title: "Ativar a tradução?",
    translate_confirm_description:
      "O Aster traduz o correio no seu dispositivo, por isso nada do que lê é enviado para um serviço de tradução. Da primeira vez que traduz a partir de um idioma, o Aster transfere um pacote de idioma de 20 a 55 MB e guarda-o neste dispositivo. Pode remover os pacotes quando quiser.",
    translate_confirm_enable: "Ativar",
    translation_packs: "Pacotes de idioma transferidos",
    translation_packs_description:
      "Os pacotes de idioma são guardados neste dispositivo. Remova um pacote para libertar espaço. O Aster transfere-o novamente da próxima vez que traduzir esse idioma.",
    translation_packs_empty: "Ainda não transferiu nenhum pacote de idioma.",
    translation_packs_total: "{{size}} usados neste dispositivo",
    translation_packs_remove: "Remover",
    translation_packs_remove_all: "Remover tudo",
    translation_packs_unavailable:
      "Este navegador não consegue guardar pacotes de idioma, por isso o Aster transfere-os sempre que traduz.",

    block_external_content: "Bloquear conteúdo externo",
    block_external_content_description:
      "Bloquear o conteúdo externo até decidir carregá-lo",
    blocking_mode: "Modo de bloqueio",
    blocking_mode_description: "Escolher que conteúdo externo bloquear",
    trackers_only: "Apenas rastreadores",
    images_only: "Apenas imagens",
    images_and_trackers: "Imagens e rastreadores",
    enable_undo_send: "Ativar Anular envio",
    sent_mail: "Correio enviado",
    save_sent_copies: "Guardar correio enviado",
    save_sent_copies_description:
      "Guarde uma cópia de cada mensagem que envia na pasta Enviados. Quando esta opção está desativada, o Aster Mail não guarda nenhuma cópia das mensagens depois de entregues.",
    save_sent_copies_failed:
      "Não foi possível atualizar a definição de correio enviado. Tente novamente.",
    undo_send_delay_description:
      "Atrasar o envio de e-mails para que possa anular, se necessário",
    cancellation_period: "Período de cancelamento",
    cancellation_period_description:
      "Janela de tempo para cancelar um e-mail enviado ({{min}}-{{max}} segundos)",
    protected_folders: "Pastas protegidas",
    protected_folders_description:
      "Configurar o comportamento das pastas protegidas por palavra-passe",
    folder_lock_mode: "Modo de bloqueio de pasta",
    folder_lock_mode_description:
      "Escolher quando as pastas protegidas devem bloquear",
    lock_mode_session: "Desbloqueado durante a sessão",
    lock_mode_on_leave: "Bloquear ao sair",
    auto_save_recipients_to_contacts:
      "Guardar automaticamente os destinatários recentes nos contactos",
    auto_save_recipients_to_contacts_description:
      "Adicionar automaticamente como contactos os endereços de e-mail para os quais envia",
    confirmations: "Confirmações",
    confirm_actions_description: "Pedir confirmação antes destas ações",
    confirm_delete: "Confirmar eliminação",
    confirm_delete_description: "Confirmar antes de mover e-mails para o Lixo",
    confirm_permanent_delete: "Confirmar eliminação permanente",
    confirm_permanent_delete_description:
      "Confirmar antes de eliminar e-mails permanentemente",
    confirm_archive: "Confirmar arquivamento",
    confirm_archive_description: "Confirmar antes de arquivar e-mails",
    confirm_spam: "Confirmar Spam",
    confirm_spam_description: "Confirmar antes de marcar e-mails como spam",
    advanced: "Avançado",
    advanced_description: "Definições para utilizadores avançados",
    developer_mode: "Modo de programador",
    developer_mode_description:
      "Mostrar o separador Programador com informações da compilação, estado da encriptação e ferramentas de depuração",
    launch_at_login: "Abrir o Aster Mail ao iniciar sessão",
    launch_at_login_description:
      "O Aster Mail inicia quando inicia sessão no computador, para que o novo correio chegue sem abrir a app primeiro.",
    start_minimized: "Iniciar minimizado",
    start_minimized_description:
      "Quando o Aster Mail abre ao iniciar sessão, fica em segundo plano sem janela. Para o abrir, clique no respetivo ícone na área de notificação ou na barra de menus.",
    launch_at_login_move_to_applications:
      "Para abrir o Aster Mail ao iniciar sessão, mova-o primeiro para a pasta Aplicações.",
    launch_at_login_reason:
      "Abrir o Aster Mail ao iniciar sessão para receber novo correio em segundo plano.",
    close_to_tray: "Continuar em execução ao fechar a janela",
    close_to_tray_description:
      "O Aster Mail fica na área de notificação para continuar a receber mensagens novas. Desative esta opção para sair ao fechar a janela.",
    hide_dock_on_close: "Ocultar da Dock ao fechar a janela",
    hide_dock_on_close_description:
      "Quando fecha a janela, o Aster Mail sai da Dock e do seletor de apps e continua a funcionar na barra de menus. Para o abrir de novo, clique no respetivo ícone na barra de menus.",
    download_location: "Localização das transferências",
    download_location_description:
      "Escolha a pasta onde são guardados os ficheiros que transfere.",
    download_location_change: "Alterar",
    download_location_reset: "Repor",
    download_location_changed:
      "As transferências são agora guardadas na pasta que escolheu.",
    download_location_reset_done:
      "As transferências são agora guardadas na sua pasta Transferências.",
    download_location_unwritable:
      "Não pode guardar transferências nesta pasta. Escolha outra pasta.",
    download_location_unavailable:
      "Esta pasta não está disponível, por isso as transferências são guardadas na pasta Transferências até voltar a estar.",
    time_format: "Formato de hora",
    time_format_description: "Escolher como a hora é apresentada",
    twelve_hours: "12 horas",
    twenty_four_hours: "24 horas",
    email_view_mode: "Modo de visualização de e-mails",
    email_view_description: "Escolher como os e-mails abrem quando clica neles",
    popup: "Janela flutuante",
    popup_description:
      "Abre numa janela flutuante que pode ser arrastada e redimensionada",
    close_popup_on_outside_click: "Fechar a janela flutuante ao clicar fora",
    close_popup_on_outside_click_description:
      "Quando os e-mails abrem numa janela flutuante, clicar em qualquer lugar fora dela fecha-a",
    open_popup_maximized: "Abrir a janela flutuante em ecrã inteiro",
    open_popup_maximized_description:
      "Quando os e-mails abrem numa janela flutuante, esta ocupa o ecrã inteiro",
    split_view: "Visualização dividida",
    split_view_description:
      "Mostra a lista de e-mails e a pré-visualização lado a lado",
    full_page: "Página inteira",
    full_page_description:
      "Abre o e-mail em largura total, sem a lista da caixa de entrada",
    thread_count_position: "Posição do indicador de contagem de conversas",
    thread_count_position_description:
      "Escolha onde o indicador de contagem de conversas aparece em relação ao nome do remetente",
    thread_count_left: "À esquerda do remetente",
    thread_count_right: "À direita do remetente",
    compose_window_mode: "Modo da janela de composição",
    compose_window_mode_description:
      "Escolha como a janela de composição abre por defeito",
    compose_mode_default: "Predefinição - janela flutuante",
    compose_mode_fullscreen: "Sempre a ecrã inteiro",
    compose_mode_minimized: "Iniciar minimizado",
    default_sender_group: "Envio",
    default_sender_group_description:
      "Escolha de qual dos seus endereços saem as novas mensagens.",
    default_sender_title: "Remetente predefinido",
    default_sender_description:
      "As novas mensagens partem deste endereço. As respostas usam o endereço para o qual a mensagem foi enviada.",
    default_sender_no_addresses: "Sem outros endereços",
    default_sender_summary: "Utilizado quando começa uma nova mensagem.",
    default_sender_info_title: "Como é escolhido o seu endereço de remetente",
    default_sender_info_description:
      "As novas mensagens partem do endereço que escolher aqui. Pode alterá-lo no campo De enquanto escreve. Quando responde, o Aster usa o endereço para o qual a mensagem foi enviada, para que a sua resposta parta do endereço para o qual o remetente escreveu.",
    display_address_title: "Endereço de apresentação",
    display_address_description:
      "Mostre um alias ou um endereço de domínio na sua conta.",
    display_address_info:
      "Escolha o alias ou o endereço de domínio que a sua conta mostra. Continua a iniciar sessão com o seu endereço Aster. Disponível nos planos Supernova e Family.",
    display_address_no_addresses:
      "Adicione um alias ou um endereço de domínio personalizado para escolher um endereço de apresentação.",
    display_address_locked_description:
      "Disponível nos planos Supernova e Family.",
    display_address_owner_only:
      "Apenas o titular do plano Family pode escolher um endereço de apresentação.",
    compose_defaults_title: "Formatação predefinida",
    compose_defaults_description:
      "Escolha o aspeto das novas mensagens, respostas e reencaminhamentos quando começa a escrever.",
    compose_default_font_size: "Tamanho de letra predefinido",
    compose_default_font_size_description:
      "As novas mensagens começam com este tamanho. Pode alterar o tamanho enquanto escreve.",
    compose_default_font_color: "Cor do texto predefinida",
    compose_default_font_color_description:
      "As novas mensagens começam com esta cor. Escolha a predefinição do tema para seguir o tema da aplicação.",
    compose_default_font_color_picker_label:
      "Escolha uma cor de texto predefinida",
    compose_default_font_color_theme: "Predefinição do tema",
    compose_default_font_color_reset: "Usar a predefinição do tema",
    compose_spellcheck: "Verificar ortografia",
    compose_spellcheck_description:
      "Sublinha palavras mal escritas no assunto e na mensagem enquanto escreve.",
    reply_defaults_title: "Respostas",
    reply_defaults_description: "Escolha como começa uma nova resposta.",
    reply_include_quoted: "Incluir o texto citado",
    reply_include_quoted_description:
      "Cada resposta começa com a mensagem original citada abaixo do seu texto.",
    reply_prefix_subject: "Adicionar Re: ao assunto",
    reply_prefix_subject_description:
      "Coloca Re: antes do assunto original quando responde.",
    build_info: "Informações da compilação",
    release: "Versão",
    build: "Compilação",
    environment: "Ambiente",
    platform: "Plataforma",
    crypto_status: "Estado criptográfico",
    vault: "Cofre",
    loaded: "Carregado",
    not_loaded: "Não carregado",
    passphrase: "Palavra-passe",
    cached: "Em cache",
    not_cached: "Não em cache",
    key_age: "Idade da chave",
    wkd: "WKD",
    published: "Publicado",
    not_published: "Não publicado",
    keyserver: "Servidor de chaves",
    session_account: "Sessão e conta",
    user_id: "ID do utilizador",
    session_duration: "Duração da sessão",
    user_agent: "Agente do utilizador",
    email_statistics: "Estatísticas de e-mail",
    total_emails: "Total de e-mails",
    archived: "Arquivado",
    custom_folders: "Pastas personalizadas",
    storage: "Armazenamento",
    performance: "Desempenho",
    page_load: "Carregamento da página",
    dom_ready: "DOM pronto",
    js_heap: "Memória JS",
    screen: "Ecrã",
    viewport: "Janela de visualização",
    network: "Rede",
    status: "Estado",
    online: "Online",
    connection: "Ligação",
    speed: "Velocidade",
    latency: "Latência",
    service_worker: "Serviço em segundo plano",
    local_storage: "LocalStorage",
    session_storage: "SessionStorage",
    indexed_db: "IndexedDB",
    actions: "Ações",
    export_debug_report: "Exportar relatório de depuração",
    refresh_crypto_status: "Atualizar estado criptográfico",
    force_reload: "Forçar recarregamento",
    unregister_service_workers: "Anular o registo dos service workers",
    clear_cache_reload: "Limpar toda a cache e recarregar",
    clear_cache_confirm_message:
      "Isto limpa os dados em cache neste dispositivo e recarrega o Aster Mail. Pode ser preciso iniciar sessão novamente.",
    iconic_sounds: "Iconic Sounds",
    iconic_sounds_description:
      "Reproduz sons do Aster quando envia correio ou anula um envio, começa uma mensagem, anexa ficheiros, arquiva ou move correio e vê um erro.",
    notification_sound: "Som das notificações",
    current_plan: "Plano atual",
    free: "Gratuito",
    available_plans: "Planos disponíveis",
    current: "Atual",
    manage_payment: "Gerir pagamento",
    reactivate: "Reativar",
    manage_plan: "Gerir plano",
    manage_plan_description: "Fazer alterações à sua subscrição",
    cancel_plan_warning:
      "Mantém as funcionalidades premium até ao fim deste período de faturação e, depois, o seu plano passa para Gratuito. O seu correio, contactos e definições permanecem consigo.",
    cancel_plan: "Cancelar plano",
    billing_history: "Histórico de faturação",
    billing_plan_heading: "Plano",
    billing_hide_plans: "Ocultar planos",
    billing_cancel_notice_title: "O seu plano vai ser cancelado",
    billing_cancel_notice_body:
      "O seu plano termina a {{date}}. Depois disso, a sua conta passa para o plano gratuito.",
    billing_status_active: "Ativo",
    billing_status_renews: "Renova em {{date}}",
    billing_status_pauses: "Pausa em {{date}}",
    billing_status_lifetime: "Vitalício",
    billing_lifetime_note:
      "Este plano nunca é renovado e não volta a pagar por ele. Para o alterar, contacte o suporte da Aster.",
    billing_status_ending: "Termina em {{date}}",
    billing_status_attention: "O pagamento precisa de atenção",
    billing_member_since: "Membro desde {{date}}",
    billing_keep_title: "Manter o seu plano",
    billing_payment_method: "Método de pagamento",
    billing_switch_yearly_subtitle:
      "{{monthly}}/mês, cobrado {{yearly}} por ano",
    billing_save_amount: "Economize {{amount}}",
    billing_term_heading: "Período de cobrança",
    billing_pay_yearly: "Pagar anualmente",
    billing_pay_monthly: "Pagar mensalmente",
    billing_billed_yearly_total: "Cobrado {{amount}} por ano",
    billing_billed_monthly: "Cobrado todo mês",
    billing_save_percent: "Economize {{percent}}%",
    billing_select_plan_hint: "Selecione um plano para continuar",
    billing_addon_active: "Ativo",
    billing_addon_ending: "Terminando",
    billing_addon_ends: "Termina em {{date}}",
    billing_add_storage_summary: "Adicionar {{size}} de armazenamento",
    billing_storage_status_ok: "Espaço suficiente",
    billing_storage_status_near: "Quase cheio",
    billing_storage_status_full: "Ação necessária",
    billing_storage_status_full_tip:
      "Atingiu o limite do seu plano. Atualize o plano para adicionar mais.",
    billing_storage_status_near_tip:
      "Está perto do limite do seu plano.",
    billing_upgrade_note:
      "Cancele quando quiser. O seu e-mail continua a ser seu.",
    billing_thanks_title: "Obrigado por apoiar o Aster",
    billing_thanks_body:
      "O seu apoio ajuda uma equipa pequena a continuar a construir o Aster.",
    billing_thanks_free_title: "Obrigado por usar o Aster",
    billing_thanks_free_body:
      "Uma equipa pequena constrói o Aster com cuidado. Faça upgrade sempre que precisar de mais armazenamento, aliases ou domínios personalizados.",
    billing_addons_subtitle: "Mais espaço, mesmo plano",
    billing_support_subtitle: "Envie uma mensagem à equipa",
    billing_upsell_title: "Tenha mais com o {{name}}",
    billing_upsell_price: "A partir de {{price}} por mês, cobrado anualmente",
    billing_advantages_title_paid: "O que o seu plano inclui",
    billing_advantages_title_free: "O que você recebe com {{name}}",
    billing_see_all_features: "Ver todos os recursos do {{name}}",
    billing_compare_all_plans_subtitle:
      "Planos individuais e familiares, mensais ou anuais",
    billing_usage_upgrade_hint: "Faça upgrade para ter mais espaço",
    usage_in_use: "{{current}} em uso",
    billing_credits_subtitle: "Saldo e recargas",
    billing_academic_subtitle: "Economize com um e-mail acadêmico",
    billing_history_empty:
      "Ainda não há faturas. Seus pagamentos aparecerão aqui após a primeira cobrança.",
    billing_invoice_count: "{{count}} faturas",
    billing_invoice_count_one: "{{count}} fatura",
    billing_invoice_count_other: "{{count}} faturas",
    billing_addons_active_count: "{{count}} ativos",
    billing_addons_active_count_one: "{{count}} ativo",
    billing_addons_active_count_other: "{{count}} ativos",
    academic_status_none: "Não solicitado",
    academic_status_pending: "Aguardando verificação",
    academic_status_verified: "Verificado",
    billing_renewals_heading: "Renovações",
    billing_amount: "Valor",
    billing_desc_payment_failed: "Pagamento recusado",
    billing_desc_refund_processed: "Reembolso processado",
    billing_desc_payment_disputed: "Pagamento contestado: {{reason}}",
    billing_desc_crypto_payment:
      "{{plan}}, período de {{months}} meses, pago com {{currency}} na {{chain}}",
    billing_desc_crypto_credit:
      "{{plan}}, período de {{months}} meses, creditado em {{currency}} na {{chain}}",
    billing_desc_crypto_prepaid:
      "{{plan}}, período de {{months}} meses, pré-pago com cripto",
    credit_desc_applied_invoice: "Aplicado a uma fatura",
    credit_desc_applied_storage: "Aplicado a um complemento de armazenamento",
    credit_desc_applied_subscription_checkout:
      "Aplicado à compra de uma subscrição",
    credit_desc_applied_subscription_payment:
      "Aplicado ao pagamento de uma subscrição",
    credit_desc_returned_checkout_not_started:
      "Devolvido porque o pagamento não pôde ser iniciado",
    credit_desc_returned_checkout_incomplete:
      "Devolvido porque o pagamento não foi concluído",
    credit_desc_returned_payment_failed:
      "Devolvido porque o pagamento adiado falhou",
    credit_desc_reversed_invoice_voided:
      "Revertido porque a fatura foi anulada",
    credit_desc_reversed_refunded:
      "Revertido porque a compra foi reembolsada ou contestada",
    credit_desc_referral_commission:
      "Comissão de referência pela subscrição de um amigo",
    credit_desc_reversal_crypto_overpayment:
      "Reversão de um crédito por pagamento excedente em cripto",
    credit_desc_reversal_prepaid_residual:
      "Reversão de um crédito por mudança de plano pré-pago",
    credit_desc_unused_prepaid:
      "Tempo pré-pago não utilizado do seu plano anterior",
    credit_desc_purchased: "Compra de {{amount}} em créditos",
    credit_desc_referral_reversed:
      "Comissão de referência revertida: {{reason}}",
    credit_desc_install_bonus:
      "Bónus de instalação da aplicação para computador",
    credit_desc_crypto_overpayment:
      "Crédito por pagamento excedente em {{currency}} na {{chain}}",
    storage_limit_exceeded: "O seu armazenamento está cheio.",
    storage_limit_description:
      "O correio novo fica em pausa até libertar espaço. Para voltar a receber correio, elimine alguns e-mails ou atualize o seu plano. O seu correio existente está seguro.",
    cancel_subscription: "Cancelar subscrição",
    cancel_subscription_description:
      "A sua subscrição permanece ativa até ao fim do período de faturação atual. Depois disso, a sua conta passa para o plano gratuito.",
    keep_plan: "Manter plano",
    cancelling: "A cancelar...",
    continue_to_checkout: "Continuar para o pagamento",
    redirect_payment_description:
      "Será redirecionado para o nosso fornecedor de pagamentos seguro para concluir a compra.",
    billing_unavailable:
      "Os pagamentos estão temporariamente indisponíveis. Tente novamente dentro de alguns minutos.",
    checkout_rate_limited:
      "Demasiadas tentativas. Aguarde um minuto e tente novamente.",
    checkout_already_active:
      "Já tem uma subscrição ativa. Atualize a página para a ver.",
    checkout_session_mismatch:
      "A sua sessão começou noutra rede ou noutro navegador. Termine sessão, volte a iniciar sessão e tente novamente.",
    checkout_family_group_member:
      "Já pertence a um grupo familiar. Saia desse grupo antes de criar um novo.",
    checkout_family_plan_active:
      "O seu plano familiar já está ativo. Atualize a página para o ver.",
    checkout_crypto_open_invoice_limit:
      "Tem demasiadas faturas de criptomoedas em aberto. Conclua ou cancele uma e tente novamente.",
    checkout_crypto_active_card:
      "Cancele a subscrição paga com cartão antes de pagar com criptomoedas.",
    checkout_unpaid_subscription:
      "A sua última fatura não foi paga. Liquide-a em Definições, Faturação, e tente novamente.",
    checkout_pending_cancellation:
      "A sua subscrição está marcada para cancelamento. Reative a renovação antes de mudar de plano.",
    checkout_duplicate_subscription:
      "Já tem esta subscrição. Atualize a página para a ver.",
    checkout_provider_unreachable:
      "O nosso fornecedor de pagamentos não está a responder. Aguarde um minuto e tente novamente. Não foi cobrado nada.",
    checkout_sca_required:
      "O seu banco tem de confirmar este pagamento. Siga as indicações do banco e tente novamente.",
    checkout_card_declined:
      "O seu banco recusou o cartão. Utilize outro cartão ou contacte o banco.",
    checkout_collection_failed:
      "Não foi possível cobrar o pagamento. Atualize o método de pagamento em Definições, Faturação, e tente novamente.",
    plan_not_available:
      "Este plano não está disponível para compra de momento. Escolha outro plano ou volte mais tarde.",
    failed_checkout:
      "Não foi possível abrir o pagamento. Tente novamente. A sua faturação não foi alterada.",
    failed_billing_portal:
      "Não foi possível abrir o portal de faturação. Tente novamente. O seu plano não foi alterado.",
    subscription_cancelled:
      "Subscrição cancelada. Permanece ativa até ao fim do período de faturação.",
    failed_cancel_subscription:
      "Não foi possível cancelar a sua subscrição. Tente novamente. O seu plano continua ativo.",
    subscription_reactivated: "Subscrição reativada",
    failed_reactivate:
      "Não foi possível reativar o seu plano. Tente novamente.",
    daily: "Diário",
    weekly: "Semanal",
    biweekly: "Quinzenal",
    monthly: "Mensal",
    unlimited: "Ilimitado",
    test_notification: "Notificação de teste",
    test_notification_body: "Esta é uma notificação de teste do Aster Mail",
    five_minutes: "5 minutos",
    fifteen_minutes: "15 minutos",
    thirty_minutes: "30 minutos",
    one_hour: "1 hora",
    two_hours: "2 horas",
    four_hours: "4 horas",
    eight_hours: "8 horas",
    five_keys: "5 chaves",
    ten_keys: "10 chaves",
    twenty_five_keys: "25 chaves",
    auto_lock_after:
      "Bloquear automaticamente após {{duration}} de inatividade",
    hours: "{{count}} horas",
    hours_one: "{{count}} hora",
    days: "{{count}} dias",
    days_one: "{{count}} dia",
    failed_get_auth_data:
      "Não foi possível carregar as suas informações de início de sessão. Tente novamente.",
    downgrade: "Mudar para um plano inferior",
    upgrade_to: "Atualizar para {{name}}",
    get_plan: "Subscrever {{name}}",
    save_percent: "Poupe {{percent}}%",
    downgrade_to: "Mudar para {{name}}",
    payment: "Pagamento",
    cancels: "Cancela",
    renews: "Renova",
    your_feedback: "Enviar feedback",
    feedback_placeholder: "Descreva a sua ideia ou o problema que encontrou",
    feedback_not_encrypted:
      "O feedback não é encriptado ponto a ponto, por isso não inclua palavras-passe, códigos de recuperação nem outras informações privadas.",
    feedback_support_notice:
      "Este formulário destina-se a feedback, ideias e relatórios de erros. Para questões ou ajuda com a sua conta, envie um e-mail à equipa de suporte para {{ email }}.",
    feedback_intro:
      "Partilhe uma ideia, comunique um erro ou diga à equipa da Aster o que pensa. O feedback não abre um pedido de suporte, por isso, para obter ajuda ou uma resposta, contacte o suporte.",
    support_intro:
      "Para obter ajuda com a sua conta, a faturação ou um problema que não consegue resolver, envie um e-mail à equipa de suporte.",
    support_email_label: "Enviar e-mail ao suporte",
    support_help_label: "Centro de ajuda",
    support_help_desc: "Encontre guias e respostas a perguntas frequentes.",
    support_status_label: "Estado do serviço",
    support_status_desc: "Verifique se o Aster tem uma falha.",
    support_security_label: "Comunicar um problema de segurança",
    sending: "A enviar...",
    send_feedback_button: "Enviar comentários",
    thank_you_feedback: "Obrigado pelos seus comentários.",
    feedback_category_general: "Comentários",
    feedback_category_idea: "Ideia",
    feedback_category_bug: "Erro",
    too_many_requests:
      "Está a fazer isso demasiado depressa. Aguarde um momento e tente novamente.",
    please_log_in_feedback: "Inicie sessão para enviar comentários.",
    failed_send_feedback:
      "Não foi possível enviar os seus comentários. Tente novamente.",
    other_ways_to_reach: "Contactar o suporte",
    reset_to_defaults: "Repor predefinições",
    section_reset: "Secção reposta para as predefinições",
    reset_all_confirm: "Repor todas as definições para as predefinições?",
    reset_section_confirm: "Repor esta secção?",
    reset_all_type_confirm:
      "Isto repõe todas as suas preferências. Escreva RESET para confirmar.",
    type_to_confirm: "Escreva {{text}} para confirmar.",
    confirm_reset: "Confirmar reposição",
    delete_account_title: "Eliminar conta",
    delete_account_permanent: "Esta ação é permanente e não pode ser desfeita",
    delete_account_description:
      "Todos os seus e-mails, pastas, contactos e chaves de encriptação serão eliminados permanentemente. Não poderá recuperar nenhum dado associado a esta conta.",
    type_delete_confirm: "Para confirmar a eliminação, escreva",
    type_to_confirm_placeholder: "Escreva para confirmar",
    enter_password_confirm: "Introduza a sua palavra-passe para confirmar:",
    verifying_credentials: "A verificar as credenciais...",
    failed_verify_credentials:
      "Palavra-passe incorreta. Tente novamente. A sua conta não foi alterada.",
    deleting_account: "A eliminar a conta...",
    failed_delete_account:
      "Não foi possível eliminar a sua conta. Verifique a palavra-passe e tente novamente. A sua conta não foi alterada.",
    error_deleting_account:
      "Não foi possível eliminar a sua conta. Tente novamente dentro de momentos. Se o problema persistir, contacte hello@aster.me.",
    "connection.title": "Ligação",
    "connection.description": "Escolha como ligar aos serviços do Aster",
    "connection.title_info":
      "O Aster suporta mais do que uma rota para os seus servidores. A rota que escolher altera quem pode ver o seu endereço IP e como os pedidos chegam até nós. As suas mensagens permanecem encriptadas ponto a ponto em qualquer caso.",
    "connection.direct": "Direto",
    "connection.direct_description":
      "O seu dispositivo liga-se diretamente aos servidores do Aster. É a opção mais rápida, mas o Aster consegue ver o seu endereço IP.",
    "connection.tor": "Tor",
    "connection.tor_description": "Encaminhar o tráfego pela rede Tor",
    "connection.tor_snowflake": "Tor com Snowflake",
    "connection.tor_snowflake_description":
      "Utilizar pontes Snowflake para resistir à censura",
    "connection.cdn_relay": "CDN Relay",
    "connection.cdn_relay_description":
      "Os pedidos passam por um relay que o Aster opera na Cloudflare antes de chegarem aos servidores do Aster. Para a sua rede, o tráfego parece tráfego normal de CDN, o que pode ajudar onde o Aster está bloqueado. O Aster continua a ver o seu endereço IP. Para o ocultar do Aster, utilize o Tor.",
    "connection.status_connected": "Ligado",
    "connection.status_connecting": "A ligar...",
    "connection.status_error":
      "Ligação perdida. A tentar novamente automaticamente.",
    "connection.status_disconnected": "Desligado",
    "connection.tor_unavailable_fallback":
      "O Tor não está disponível no Aster Mail, por isso a sua ligação é agora direta. Para utilizar o Tor, abra o Aster Mail no Tor Browser.",
    "connection.relay_unavailable_fallback":
      "O CDN Relay não está disponível neste endereço, por isso a sua ligação é agora direta.",
    "connection.tor_blocked":
      "O Tor está desativado, por isso o Aster bloqueou este pedido para evitar fugas do seu tráfego. Para o permitir, ative o Tor.",
    "connection.tor_blocked_connecting":
      "O Tor ainda está a ligar, por isso o Aster bloqueou este pedido para evitar fugas do seu tráfego. Aguarde que o Tor se ligue e tente novamente.",
    "connection.requires_native_app":
      "Disponível nas aplicações para computador e telemóvel",
    "connection.requires_desktop_app":
      "Disponível na aplicação para computador",
    "connection.coming_soon": "Em breve",
    domain_ownership_verification: "Verificação da propriedade do domínio",
    txt_record: "Registo TXT",
    mail_routing: "Encaminhamento de correio",
    mx_record: "Registo MX",
    sender_policy_framework: "Estrutura de Política do Remetente",
    spf_record: "Registo SPF (TXT)",
    email_signing: "Assinatura de e-mail",
    dkim_record: "Registo DKIM (TXT)",
    email_authentication_policy: "Política de autenticação de e-mail",
    dmarc_record: "Registo DMARC (TXT)",
    tls_reporting: "Relatórios TLS",
    tlsrpt_record: "Registo TLS-RPT",
    tlsrpt_description:
      "Os servidores de receção enviam-lhe um resumo diário quando a entrega encriptada para o seu domínio falha, para detetar problemas antes dos seus utilizadores.",
    dns_instruction_set_tlsrpt_host:
      "Copie o nome do anfitrião apresentado abaixo para o campo do anfitrião",
    dns_instruction_set_tlsrpt_value:
      "Cole o valor TLS-RPT exatamente como é apresentado",
    optional_step: "Opcional",
    gmail_import: "Gmail",
    gmail_import_description: "MBOX do Google Takeout",
    outlook_import: "Outlook",
    outlook_import_description: "Ficheiros PST, MBOX ou EML",
    protonmail_import: "ProtonMail",
    protonmail_import_description: "Exportação MBOX ou EML",
    any_email_import: "Qualquer e-mail",
    any_email_import_description: "Ficheiros MBOX, EML, CSV, PST",
    search_history: "Histórico de pesquisa",
    folders_limit: "Pastas",
    onboarding_compose_title: "Escreva a sua primeira mensagem",
    onboarding_compose_description:
      "Selecione Compor para escrever um e-mail ou prima C. O Aster encripta a mensagem no seu dispositivo antes do envio.",
    onboarding_search_title: "Encontre tudo, em privado",
    onboarding_search_description:
      "Selecione a caixa de pesquisa ou prima /. Pode refinar os resultados por remetente, data ou anexos.",
    delete_imported_emails_confirm: "Eliminar os e-mails importados?",
    import_delete_warning:
      "Isto elimina definitivamente as mensagens trazidas por esta importação. Não pode anular esta ação.",
    all_emails_filter: "Todos os e-mails",
    choose_label_color: "Escolher cor da etiqueta",
    hex_color_value: "Valor de cor hexadecimal",
    fetch_imap_folders: "Obter pastas IMAP",
    imap_folder_selection: "Seleção de pasta IMAP",
    fetch_folders_instruction:
      'Clique em "Obter pastas" para carregar as pastas IMAP disponíveis.',
    test_incoming_connection: "Testar a ligação de correio recebido",
    test_smtp_connection: "Testar a ligação SMTP",
    show_sync_error_details: "Mostrar detalhes do erro de sincronização",
    disable_two_factor_auth: "Desativar a autenticação de dois fatores",
    disable_2fa_description:
      "Introduza o código do autenticador e a sua palavra-passe para desativar a 2FA. Isto torna a sua conta menos segura.",
    authenticator_code: "Código do autenticador",
    disabling: "A desativar...",
    disable_2fa: "Desativar 2FA",
    setup_two_factor_auth: "Configurar a autenticação de dois fatores",
    view_guide: "Ver guia",
    two_factor_guide_title: "Como funciona a autenticação de dois fatores",
    two_factor_guide_step_app:
      "Abra a aplicação de autenticação da sua preferência no telemóvel.",
    two_factor_guide_step_scan:
      "Leia o código QR com a aplicação ou introduza a chave secreta manualmente se não o conseguir ler.",
    two_factor_guide_step_code:
      "Introduza abaixo o código de 6 dígitos gerado pela aplicação para concluir a configuração.",
    verify_2fa_setup:
      "Introduza o código de 6 dígitos da sua aplicação de autenticação para verificar a configuração",
    two_factor_auth_enabled: "Autenticação de dois fatores ativada",
    backup_code_security_note:
      "Cada código de cópia de segurança só pode ser utilizado uma vez. Guarde-os em segurança.",
    delete_alias_confirmation:
      "Eliminar este alias? Esta ação não pode ser anulada.",
    alias_too_new_title: "Ainda não é possível eliminar este alias",
    alias_too_new_message:
      "Os aliases novos ficam ativos durante 30 dias. Pode eliminar este a partir de {{date}} ou mudar para o Supernova para eliminar aliases de imediato.",
    ghost_alias_too_new_title: "Este alias fantasma ainda não pode expirar",
    ghost_alias_too_new_message:
      "Os aliases fantasma novos ficam ativos durante 30 dias. Pode fazer expirar este a partir de {{date}} ou mudar para o Supernova para fazer expirar aliases fantasma de imediato.",
    delete_signature_confirmation:
      "Eliminar esta assinatura? Esta ação não pode ser anulada.",
    delete_domain_confirmation:
      "Eliminar este domínio? Esta ação não pode ser anulada.",
    delete_address_confirmation:
      "Eliminar este endereço? Esta ação não pode ser anulada.",
    colorblind_protanopia: "Protanopia",
    enable_undo_send_label: "Ativar Anular envio",
    cancellation_period_label: "Período de cancelamento em segundos",
    delete_your_account: "Eliminar a sua conta",
    delete_account_grace_note:
      "Depois de confirmar, a sua conta será eliminada daqui a 30 dias. Para cancelar, inicie sessão novamente antes dessa data.",
    import_choose_file_step:
      'Clique em "{{button}}" junto ao seu fornecedor acima para enviar os seus ficheiros',
    auto_discover_keys_title:
      "Descobrir chaves de destinatários automaticamente",
    encrypt_by_default_title: "Encriptar por predefinição",
    encrypt_by_default_description:
      "Encriptar automaticamente quando um destinatário publica uma chave verificada",
    require_encryption_title: "Exigir encriptação",
    require_encryption_description:
      "Impedir o envio sem encriptação para destinatários com chaves conhecidas",
    show_encryption_indicators_title: "Mostrar indicadores de encriptação",
    show_encryption_indicators_description:
      "Apresentar ícones de cadeado em mensagens encriptadas",
    publish_keys_wkd_title: "Publicar chaves no WKD",
    alias_pgp_title: "Utilizar PGP com aliases",
    alias_pgp_description:
      "Quando esta opção está desativada, os e-mails que envia a partir de um alias não incluem assinatura PGP nem detalhes da chave que os associem à sua conta.",
    publish_keys_wkd_description:
      "Tornar a chave do seu endereço principal detetável através do Web Key Directory.",
    publish_keys_wkd_not_covered:
      "O WKD não publica chaves de aliases nem de endereços de domínio personalizado. Não incluídos: {{addresses}}",
    publish_to_keyservers_title: "Publicar em servidores de chaves",
    publish_to_keyservers_description:
      "Tornar as suas chaves localizáveis em servidores de chaves públicos",
    info_forward_secrecy_title: "O que é o sigilo futuro?",
    info_forward_secrecy_description:
      "As suas chaves de encriptação são renovadas automaticamente de acordo com um calendário, o que limita a quantidade de e-mails novos que uma única chave comprometida consegue desbloquear. Para manter os seus e-mails legíveis em todos os seus dispositivos, a sua conta guarda as suas chaves anteriores e cópias das suas mensagens, protegidas pela sua palavra-passe, pelo que quem obtiver a sua palavra-passe continua a conseguir ler os seus e-mails anteriores.",
    info_key_rotation_interval_title: "Intervalo de rotação de chaves",
    info_key_rotation_interval_description:
      "Com que frequência a sua chave de encriptação é rodada. Rodar com mais frequência é mais seguro, mas acrescenta um pouco mais de processamento. Uma semana funciona bem para a maioria das pessoas.",
    info_key_history_limit_title: "Limite do histórico de chaves",
    info_key_history_limit_description:
      "Quantas chaves antigas o Aster guarda para que ainda possa desencriptar e-mails mais antigos. Se o valor for demasiado baixo, as mensagens anteriores à última rotação podem ficar ilegíveis.",
    info_wkd_title: "O que é WKD?",
    info_wkd_description:
      "Uma norma que permite que aplicações de e-mail como Thunderbird ou Proton encontrem automaticamente a sua chave pública. As pessoas podem enviar-lhe correio encriptado sem que tenha de partilhar a sua chave manualmente.",
    info_keyservers_title: "O que são servidores de chaves?",
    info_keyservers_description:
      "Diretórios públicos onde as chaves PGP podem ser pesquisadas por e-mail. Publicar aqui permite que qualquer pessoa encontre a sua chave. A maioria dos servidores de chaves não permite remover totalmente uma chave depois de publicada.",
    keyserver_urls_title: "URLs do servidor de chaves",
    keyserver_urls_description:
      "Servidores de chaves adicionais para pesquisar e publicar, além das predefinições (keys.openpgp.org)",
    keyserver_url_placeholder: "https://keys.example.com",
    keyserver_add: "Adicionar",
    keyserver_remove: "Remover",
    keyserver_defaults_label: "Servidores de chaves predefinidos",
    keyserver_custom_label: "Servidores de chaves personalizados",
    keyserver_invalid_url: "Introduza um URL HTTPS válido",
    keyserver_saved: "Lista de servidores de chaves guardada",
    keyserver_publication_status: "Estado da publicação",
    keyserver_status_published: "Publicado",
    keyserver_status_not_published: "Não publicado",
    keyserver_status_awaiting: "A aguardar confirmação",
    keyserver_status_failed: "Falhou",
    keyserver_tip_published:
      "A sua chave pública está listada em servidores de chaves. Quem procurar o seu endereço pode encontrá-la e encriptar o correio que lhe envia.",
    keyserver_tip_not_published:
      "A sua chave pública ainda não está listada em nenhum servidor de chaves. Ninguém a consegue encontrar numa pesquisa, por isso publique-a apenas se quiser que outras pessoas a possam procurar para encriptar o correio que lhe enviam.",
    keyserver_tip_awaiting:
      "Um servidor de chaves enviou um e-mail de confirmação. Abra-o e confirme para concluir a publicação da sua chave.",
    keyserver_tip_failed:
      "Não foi possível publicar a sua chave. Tente novamente dentro de alguns minutos.",
    keyserver_awaiting_hint:
      "A sua chave foi enviada. Procure na sua caixa de entrada um e-mail de confirmação de keys.openpgp.org e clique no link para concluir a publicação.",
    keyserver_failed_hint:
      "O servidor de chaves rejeitou a sua chave. Tente publicar novamente.",
    keyserver_publish_btn: "Publicar chave",
    keyserver_republish_btn: "Publicar chave novamente",
    keyserver_permanent_warning:
      "Depois de publicadas, as chaves não podem ser totalmente removidas da maioria dos servidores de chaves.",
    keyserver_addresses_title: "Endereços a publicar",
    keyserver_addresses_hint:
      "Selecione os endereços que pretende listar com a sua chave pública. Qualquer pessoa pode ver que os endereços selecionados partilham uma chave. O servidor de chaves envia um e-mail de confirmação para cada endereço.",
    keyserver_key_update_failed:
      "Não foi possível adicionar os endereços selecionados à sua chave. Tente novamente.",
    keyserver_add_custom_label: "Adicionar servidor de chaves personalizado",
    info_require_encryption_title: "Exigir encriptação",
    info_require_encryption_description:
      "Envie apenas e-mails que possam ser encriptados ponto a ponto. Se um destinatário não tiver uma chave PGP, a mensagem não será enviada. Ative esta opção apenas se nunca enviar e-mails a pessoas fora do PGP.",
    info_storage_format_title: "Sobre o formato de armazenamento",
    info_storage_format_description:
      "O Aster Server guarda os seus e-mails encriptados no armazenamento padrão do Aster. O IPFS privado guarda-os num armazenamento endereçado por conteúdo que também é executado nos servidores do Aster. Em ambos os casos, só as suas chaves os podem desencriptar.",
    info_block_fonts_title: "Porquê bloquear tipos de letra remotos?",
    info_block_fonts_description:
      "Os e-mails podem carregar tipos de letra de servidores externos. Quando são carregados, o servidor do remetente vê o seu IP e fica a saber que abriu a mensagem. É o mesmo truque de um píxel de rastreamento, mas através de tipos de letra.",
    info_block_css_title: "Porquê bloquear folhas de estilo remotas?",
    info_block_css_description:
      "As folhas de estilo nos e-mails funcionam como rastreadores ocultos. Carregar uma indica ao servidor do remetente o seu IP, quando abriu a mensagem e que dispositivo utiliza.",
    info_strip_exif_title: "O que são metadados de imagem?",
    info_strip_exif_description:
      "As fotografias tiradas com telemóveis e câmaras incorporam dados ocultos, como coordenadas GPS, modelo do dispositivo, data e hora e informações da lente. Quando envia uma imagem, estes dados seguem com ela. O Aster remove-os antes do carregamento para que os destinatários vejam apenas os píxeis.",
    info_spy_pixels_title: "O que são píxeis espiões?",
    info_spy_pixels_description:
      "Imagens invisíveis de 1x1 escondidas nos e-mails. Quando são carregadas, o remetente vê o seu IP, quando abriu a mensagem e o tipo do seu dispositivo. O Aster remove-as antes de poderem ser carregadas.",
    info_folder_lock_mode_title: "Modo de bloqueio de pasta",
    info_folder_lock_mode_description:
      "Sessão bloqueia a pasta quando fecha a aplicação ou a sua sessão termina. Ao sair bloqueia-a assim que navega para outro local, pelo que precisa da sua palavra-passe sempre que voltar.",
    info_block_remote_images_title: "Porquê bloquear imagens remotas?",
    info_block_remote_images_description:
      "Quando um e-mail carrega imagens de servidores externos, o remetente pode ver o seu endereço IP e quando o abriu. Bloqueá-las mantém essa informação privada.",
    info_remote_image_loading_title: "Opções de carregamento de imagens",
    info_remote_image_loading_description:
      "Nunca: bloquear sempre as imagens. Perguntar: mostrar um aviso de cada vez. Sempre: carregar sem perguntar. Isto controla quando são feitas exceções à sua definição de bloqueio de imagens.",
    info_tracking_protection_title: "Proteção contra rastreamento",
    info_tracking_protection_description:
      "Impede que os e-mails informem o remetente quando os abre. Os remetentes utilizam píxeis de rastreamento, tipos de letra e CSS para registar quem abriu os seus e-mails e quando.",
    info_block_tracking_links_title: "O que são links de rastreamento?",
    info_block_tracking_links_description:
      "Os e-mails de marketing acrescentam parâmetros ocultos aos links, como utm_source, fbclid e gclid. Esses parâmetros indicam ao remetente de que campanha veio e confirmam que clicou. O Aster remove-os de todos os links da mensagem, pelo que o link continua a abrir a mesma página sem comunicar nada.",
    info_two_factor_auth_title: "Autenticação de dois fatores",
    info_two_factor_auth_description:
      "Adiciona uma segunda camada de segurança ao início de sessão. Depois da palavra-passe, introduz um código de 6 dígitos da sua aplicação de autenticação.",
    info_session_timeout_title: "Tempo limite da sessão",
    info_session_timeout_description:
      "Termina a sua sessão automaticamente após um período de inatividade. Útil em computadores partilhados ou se pretende proteção quando se afasta.",
    info_login_alerts_title: "Alertas de início de sessão",
    info_login_alerts_description:
      "Envia-lhe um e-mail sempre que é iniciada sessão na sua conta a partir de um novo dispositivo ou local. Ajuda a detetar acessos não autorizados atempadamente.",
    info_external_link_warnings_title: "Avisos de links externos",
    info_external_link_warnings_description:
      "Mostra um aviso antes de abrir qualquer link que saia do Aster. Ajuda a identificar tentativas de phishing antes de clicar.",
    info_auto_discover_keys_title: "Descoberta automática de chaves",
    info_auto_discover_keys_description:
      "Procura as chaves públicas dos seus destinatários através de WKD, DANE, Autocrypt e servidores de chaves públicos enquanto escreve uma mensagem. Quando abre um e-mail assinado de fora do Aster, a chave do remetente também é procurada para verificar a assinatura, exceto no Modo de Isolamento.",
    info_encrypt_by_default_title: "Encriptar por predefinição",
    info_encrypt_by_default_description:
      "Encripta automaticamente os e-mails enviados quando a chave de um destinatário vem do próprio domínio através de WKD ou DANE, ou do Autocrypt. O Aster não consegue verificar uma chave que está apenas num servidor de chaves público. Para a usar, clique no cadeado na mensagem.",
    info_show_encryption_indicators_title: "Indicadores de encriptação",
    info_show_encryption_indicators_description:
      "Mostra um ícone de cadeado nos e-mails para indicar se uma mensagem está encriptada, assinada ou nenhuma das duas, para que possa ver rapidamente o que está protegido.",
    info_force_dark_mode_title: "Forçar modo escuro nos e-mails",
    info_force_dark_mode_description:
      "Enquanto a Aster estiver a usar o tema escuro, reescreve os estilos dos e-mails para utilizar fundo escuro e texto claro. Útil se os e-mails muito brancos lhe cansam a vista.",
    info_undo_send_title: "Anular envio",
    info_undo_send_description:
      "Dá-lhe um curto intervalo para cancelar um e-mail depois de o enviar. Nada é enviado até o temporizador terminar.",
    info_spam_sensitivity_title: "Sensibilidade ao spam",
    info_spam_sensitivity_description:
      "Alta deteta mais spam, mas pode ocasionalmente assinalar e-mails legítimos. Baixa deixa passar mais, com menos falsos positivos. Média funciona bem para a maioria das pessoas.",
    info_conversation_grouping_title: "Agrupamento de conversas",
    info_conversation_grouping_description:
      "Agrupa os e-mails com o mesmo assunto numa única conversa. Facilita acompanhar uma conversa sem percorrer mensagens individuais.",
    one_click_unsubscribe_supported:
      "Suporta cancelamento de subscrição com um clique",
    open_unsubscribe_page: "Abrir a página de cancelamento de subscrição",
    font_size: "Tamanho do texto",
    vision: "Visão",
    color_vision: "Visão das cores",
    reading: "Leitura",
    motion_layout: "Movimento e esquema",
    high_contrast: "Alto contraste",
    high_contrast_description: "Aumentar o contraste entre texto e fundos",
    reduce_transparency: "Reduzir transparência",
    reduce_transparency_description:
      "Remover efeitos de desfoque e aumentar a opacidade de sobreposições",
    underline_links: "Sublinhar links",
    underline_links_description:
      "Sublinhar sempre os links para facilitar a identificação",
    dyslexia_friendly_font: "Tipo de letra para dislexia",
    dyslexia_friendly_font_description:
      "Utilizar OpenDyslexic, um tipo de letra concebido para a legibilidade",
    text_spacing: "Espaçamento do texto",
    text_spacing_description:
      "Aumentar altura de linha, espaçamento entre letras e espaçamento entre palavras",
    reduce_motion: "Reduzir movimento",
    reduce_motion_description: "Minimizar animações e transições",
    compact_mode: "Modo compacto",
    compact_mode_description: "Mostrar mais conteúdo com menos espaçamento",
    enable_shortcuts_description:
      "Utilizar atalhos de teclado em toda a aplicação",
    font_size_small: "Pequeno",
    font_size_default: "Predefinição",
    font_size_large: "Grande",
    font_size_extra_large: "Extra grande",
    colorblind_none: "Nenhum",
    colorblind_deuteranopia: "Deuteranopia",
    colorblind_tritanopia: "Tritanopia",
    colorblind_achromatopsia: "Escala de cinza",
    create_email_alias: "Criar alias de e-mail",
    email_aliases: "Aliases de e-mail",
    custom_domains_label: "Domínios personalizados",
    standard_aliases: "Padrão",
    create_alias: "Criar alias",
    alias_address: "Endereço do alias",
    generate_random: "Gerar aleatório",
    alias_copied: "Alias copiado para a área de transferência",
    address_copied: "Endereço copiado para a área de transferência",
    set_as_primary: "Definir como endereço principal",
    primary_badge: "Principal",
    primary_address_label: "Endereço principal",
    change_address: "Alterar endereço",
    address_change_title: "Altere o seu endereço",
    address_change_intro_lead: "Leia o que muda antes de continuar.",
    address_change_keep_old_title: "Mantém {{email}}",
    address_change_keep_old_body:
      "O correio enviado para esse endereço continua a chegar à sua caixa de entrada e continua a poder utilizá-lo para iniciar sessão em todos os dispositivos.",
    address_change_no_limit_title: "O seu endereço antigo continua a ser seu",
    address_change_no_limit_body:
      "Não conta para o seu limite de aliases, mais ninguém o pode reclamar e não pode ser eliminado.",
    address_change_once_title: "Uma alteração a cada 30 dias",
    address_change_once_body:
      "Após esta alteração, pode voltar a alterá-lo a {{date}}.",
    address_change_effect_alias_title: "{{email}} deixa de ser um alias",
    address_change_effect_alias_body:
      "As regras, os reencaminhamentos, as assinaturas e os aliases inversos que configurou para este alias são removidos. O correio enviado para esse endereço continua a chegar, agora como o seu endereço principal.",
    address_change_permanent_title: "Não é possível anular esta alteração",
    address_change_permanent_body:
      "{{email}} não pode voltar a ser o seu endereço principal.",
    address_change_pick_title: "Escolha o seu novo endereço",
    address_change_use_alias: "Utilizar um dos seus aliases",
    address_change_alias_placeholder: "Escolha um alias",
    address_change_alias_search: "Pesquisar aliases",
    address_change_alias_no_results: "Nenhum alias corresponde à sua pesquisa.",
    address_change_use_new: "Escolher um novo endereço",
    address_change_name_rule:
      "Use de 3 a 40 letras, números ou pontos. Um ponto não pode iniciar nem terminar o endereço, e os pontos não podem repetir-se.",
    address_change_name_placeholder: "seunome",
    primary_address_info:
      "Os planos Supernova e Family permitem alterar o seu endereço uma vez a cada 30 dias. O seu endereço antigo continua a ser seu: continua a receber correio e continua a permitir iniciar sessão.",
    primary_address_info_new_domain:
      "Se se registou antes do lançamento do aster.me, pode mudar o seu endereço para aster.me uma vez gratuitamente, em qualquer plano. Os planos Supernova e Family permitem alterar o seu endereço uma vez a cada 30 dias. O seu endereço antigo continua a ser seu: continua a receber correio e continua a permitir iniciar sessão.",
    address_change_checking: "A verificar a disponibilidade",
    address_change_available: "{{email}} está disponível",
    address_change_unavailable: "{{email}} não está disponível",
    address_change_same_as_current: "Esse já é o seu endereço",
    address_change_check_failed:
      "Não foi possível verificar esse endereço. Tente novamente dentro de momentos.",
    address_change_review_title: "Revise a alteração",
    address_change_from: "Agora",
    address_change_to: "Depois",
    address_change_effect_sending: "As mensagens que envia saem de {{email}}.",
    address_change_effect_key:
      "A sua chave de encriptação continua a mesma e ganha {{email}} como segunda identidade.",
    address_change_effect_signed_in: "Mantém a sessão iniciada em todo o lado.",
    address_change_effect_final:
      "A alteração é definitiva. Para continuar, escreva o seu novo endereço.",
    address_change_type_to_confirm: "Escreva {{email}} para confirmar",
    address_change_password_title: "Confirme a sua identidade",
    address_change_password_body:
      "Para continuar, introduza a sua palavra-passe.",
    address_change_code_resent: "Novo código enviado.",
    address_change_code_title: "Introduza o seu código de confirmação",
    address_change_code_inbox_tab:
      "Ir para a caixa de entrada abre um novo separador e mantém esta janela aberta.",
    address_change_resume: "Concluir a alteração do endereço",
    address_change_code_body:
      "Procure um código de 6 dígitos em {{email}}. O código expira dentro de 15 minutos.",
    address_change_code_label: "Código de confirmação",
    address_change_done_title: "O seu endereço agora é {{email}}",
    address_change_done_body:
      "{{email}} continua a receber correio e continua a permitir iniciar sessão.",
    address_change_done_partial:
      "O seu endereço foi alterado, mas a sua chave de encriptação não terminou de ser atualizada. Até lá, o seu novo endereço não está na sua chave.",
    address_change_updating_key: "A atualizar a sua chave de encriptação",
    address_change_failed:
      "Não foi possível alterar o seu endereço. Tente novamente.",
    address_change_code_too_many:
      "Demasiados códigos incorretos. Para receber um novo código, reinicie a alteração.",
    address_change_code_expired:
      "Esse código expirou. Para receber um novo, reinicie a alteração.",
    address_change_taken_now:
      "Alguém ficou com esse endereço primeiro. Escolha outro.",
    address_change_code_invalid: "Esse código não está correto.",
    address_change_locked_plan:
      "Alterar o seu endereço é uma funcionalidade do Supernova e do Family.",
    address_change_locked_cooldown:
      "Pode voltar a alterar o seu endereço a {{date}}.",
    address_change_locked_cooldown_unknown:
      "Alterou o seu endereço nos últimos 30 dias, pelo que ainda não o pode voltar a alterar.",
    address_change_once_unknown:
      "Após esta alteração, pode voltar a alterá-lo dentro de 30 dias.",
    address_change_free_title: "A sua mudança para aster.me é gratuita",
    address_change_free_body:
      "Pode fazê-lo uma vez, em qualquer plano. As alterações seguintes respeitam o limite do seu plano.",
    address_change_free_info:
      "Pode mudar o seu endereço para aster.me uma vez gratuitamente, em qualquer plano. O seu endereço antigo continua a ser seu: continua a receber correio e continua a permitir iniciar sessão.",
    address_change_password_wrong: "Essa palavra-passe não está correta.",
    address_change_not_eligible:
      "Não é possível alterar o seu endereço neste momento.",
    address_change_too_many_requests:
      "Iniciou demasiadas alterações de endereço. Tente novamente dentro de uma hora.",
    address_change_resend_too_soon:
      "Aguarde um momento antes de pedir outro código.",
    address_change_send_failed:
      "Não foi possível enviar o código. Tente novamente dentro de alguns minutos.",
    address_change_invalid_address:
      "Esse endereço não é válido. Escolha outro.",
    address_change_locked_account_kind:
      "Apenas contas pessoais podem alterar o endereço.",
    address_change_locked_custom_domain:
      "Os endereços no seu próprio domínio não podem ser alterados aqui.",
    address_change_locked_unavailable:
      "A alteração de endereço não está disponível neste momento.",
    address_change_eligibility_failed:
      "Não foi possível verificar se pode alterar o seu endereço.",
    address_change_domain_label: "Domínio",
    primary_address_set: "Endereço principal atualizado",
    primary_address_reset: "Repor o endereço predefinido",
    also_receives_at: "Também recebe em {{email}}",
    alias_grace_days: "{{days}}d restantes",
    domain_grace_days: "{{days}}d restantes",
    domain_grace_upgrade_hint:
      "Atualize o seu plano para manter este domínio ativo",
    domain_shared_by: "Partilhado por {{owner}}",
    domain_shared_hint:
      "Este domínio pertence a outro membro do seu plano familiar. Apenas o proprietário pode alterar as respetivas definições.",
    domain_shared_label: "Partilhado",
    alias_reserved: "Reservado",
    alias_original_label: "Endereço original",
    alias_original_hint:
      "Não conta para o limite de aliases e permanece ativo para continuar a receber correio.",
    alias_grace_upgrade_hint:
      "Atualize o seu plano para manter este alias ativo",
    alias_reserved_upgrade_hint:
      "Atualize o seu plano para reativar este alias",
    invalid_address: "Introduza um endereço de e-mail válido.",
    alias_already_taken: "Este alias já está a ser utilizado. Escolha outro.",
    alias_create_failed:
      "Não foi possível criar este alias. Tente novamente. Os seus outros aliases não foram alterados.",
    alias_generate_failed: "Não foi possível gerar um alias. Tente novamente.",
    alias_invalid:
      "Este alias não é válido. Utilize apenas letras, números, pontos, sublinhados e hífenes.",
    domain_not_available:
      "Este domínio não está disponível de momento. Escolha outro.",
    failed_create_address:
      "Não foi possível guardar este endereço. Tente novamente.",
    domain_limit_reached: "Limite de domínios atingido",
    add_custom_domain: "Adicionar domínio personalizado",
    domain_name_label: "Nome do domínio",
    invalid_domain: "Introduza um domínio válido.",
    failed_add_domain:
      "Não foi possível adicionar este domínio. Tente novamente. Os seus outros domínios não foram alterados.",
    configure_dns_for: "Configurar DNS para {{domain}}",
    dns_instruction_login:
      "Inicie sessão no seu registador de domínios ou fornecedor de DNS",
    dns_instruction_navigate: "Aceda à gestão de DNS do seu domínio",
    dns_instruction_add_txt:
      "Adicione um novo registo TXT com o anfitrião e o valor apresentados abaixo",
    dns_instruction_save_wait: "Guarde as alterações e aguarde a propagação",
    dns_instruction_add_mx: "Adicione um novo registo MX nas definições de DNS",
    dns_instruction_set_priority:
      "Defina a prioridade e o servidor de correio conforme apresentado abaixo",
    dns_instruction_save: "Guarde as alterações",
    dns_instruction_add_txt_settings:
      "Adicione um novo registo TXT nas definições de DNS",
    dns_instruction_set_spf:
      "Defina o valor como o registo SPF apresentado abaixo",
    dns_instruction_merge_spf:
      "Se já tiver um registo SPF, adicione a diretiva include: ao registo existente",
    dns_instruction_set_dkim:
      "Defina o valor como a chave DKIM apresentada abaixo",
    dns_instruction_set_dmarc_host:
      "Copie o nome do anfitrião apresentado abaixo para o campo do anfitrião",
    dns_instruction_set_dmarc_value:
      "Defina o valor como a política DMARC apresentada abaixo",
    edit_external_account: "Editar conta externa",
    add_external_account: "Adicionar conta externa",
    edit_account: "Editar conta",
    save_account: "Guardar conta",
    update_account_button: "Atualizar conta",
    security_manual: "Manual",
    security_auto: "Automático",
    security_implicit: "Implícito",
    security_none_warning:
      "Sem encriptação, a sua palavra-passe e o seu correio podem circular sem proteção entre o Aster e o outro fornecedor.",
    security_none: "Nenhum",
    email_required: "Introduza um endereço de e-mail.",
    valid_email_required:
      "Introduza um endereço de e-mail válido, como nome@example.com.",
    incoming_server_required: "Introduza o servidor de receção de correio.",
    private_address_error:
      "Introduza um servidor de correio público, não um endereço local ou privado. Utilize o nome de anfitrião público fornecido pelo seu fornecedor.",
    username_required: "Introduza um nome de utilizador para esta conta.",
    password_required: "Introduza uma palavra-passe para esta conta.",
    connection_timeout_error:
      "Introduza um tempo limite entre 5 e 120 segundos.",
    fill_server_first:
      "Para testar a ligação, introduza primeiro o servidor, o nome de utilizador e a palavra-passe.",
    fill_smtp_first:
      "Para testar o servidor de envio, introduza primeiro os respetivos detalhes.",
    fill_connection_first:
      "Para testar a ligação, introduza primeiro os detalhes da ligação.",
    connection_test_failed:
      "O teste de ligação falhou. Verifique o servidor, a porta e a palavra-passe abaixo. A ligação guardada não foi alterada.",
    account_updated: "Conta atualizada",
    account_added: "Conta adicionada",
    account_settings_not_saved:
      "Conta guardada, mas as definições de sincronização e avançadas não foram guardadas",
    failed_update_account:
      "Não foi possível atualizar esta conta. Tente novamente. As suas definições anteriores continuam ativas.",
    failed_add_account:
      "Não foi possível adicionar esta conta. Tente novamente.",
    switch_failed: "Não foi possível mudar de conta. Tente novamente.",
    unexpected_error: "Ocorreu um erro. Tente novamente.",
    failed_sync:
      "A sincronização não terminou. O Aster Mail tenta novamente de forma automática e o seu correio está seguro em ambos os lados.",
    failed_delete_emails_external:
      "Não foi possível remover estes e-mails da sua conta associada. Tente novamente.",
    failed_fetch_folders_external:
      "Não foi possível carregar as pastas da sua conta associada. Tente novamente.",
    external_sign_in_rejected:
      "O servidor de correio não aceitou este nome de utilizador e palavra-passe. Verifique-os novamente. Se o seu fornecedor exigir uma palavra-passe de aplicação, introduza-a em alternativa.",
    external_mailbox_access_off:
      "O seu fornecedor de email aceitou o início de sessão, mas não abriu a caixa de correio. Para usar esta conta, ative o acesso IMAP nas definições da sua conta de email e tente novamente.",
    external_server_unreachable:
      "O Aster Mail não conseguiu ligar-se a este servidor de correio. Verifique o nome do servidor, a porta e a definição de segurança e tente novamente.",
    external_reconnect_required:
      "O seu fornecedor já não aceita o início de sessão guardado para esta conta. Para continuar a utilizá-la, volte a ligar a conta.",
    external_message_rejected:
      "O servidor de correio desta conta recusou-se a enviar esta mensagem.",
    external_send_reconnect_required:
      "Para enviar a partir desta conta, volte a ligá-la e permita que o Aster Mail envie e-mails.",
    external_provider_not_ready:
      "O seu fornecedor aceitou o início de sessão, mas ainda não abriu a caixa de correio para o Aster Mail. Aguarde alguns minutos e tente novamente.",
    oauth_folder_picker_title: "Escolha as pastas a sincronizar",
    oauth_folder_picker_description:
      "O Aster Mail copia apenas os e-mails das pastas que selecionar. A caixa de entrada já está selecionada.",
    oauth_folder_picker_load_failed:
      "Não foi possível carregar as pastas desta conta.",
    oauth_folder_picker_none_selected: "Selecione pelo menos uma pasta.",
    oauth_folder_picker_start: "Iniciar sincronização",
    show_password_toggle: "Mostrar palavra-passe",
    hide_password_toggle: "Ocultar palavra-passe",
    hide_smtp_password: "Ocultar palavra-passe SMTP",
    show_smtp_password: "Mostrar palavra-passe SMTP",
    please_enter_password: "Introduza a sua palavra-passe para continuar.",
    please_enter_2fa_code:
      "Introduza o código atual da sua aplicação de autenticação.",
    invalid_2fa_code:
      "Esse código não coincide. Introduza o código atual da sua aplicação de autenticação.",
    incorrect_password_error:
      "Palavra-passe incorreta. Tente novamente. A sua conta não está bloqueada.",
    failed_retrieve_auth:
      "Não foi possível carregar as suas informações de início de sessão. Tente novamente.",
    failed_verify_password: "Palavra-passe incorreta. Tente novamente.",
    failed_export_private_key:
      "Não foi possível exportar a sua chave. Tente novamente. A sua chave não foi alterada.",
    type_regenerate: "Escreva regenerate",
    client_side_encryption: "Encriptação do lado do cliente",
    client_side_encryption_description:
      "Toda a encriptação acontece no seu navegador antes de os dados saírem do seu dispositivo",
    zero_knowledge_storage: "Armazenamento de acesso zero",
    zero_knowledge_storage_description:
      "O seu correio armazenado é encriptado com chaves que só você tem.",
    email_content_attachments: "Conteúdo de e-mail e anexos",
    folder_names_structure: "Nomes e estrutura de pastas",
    drafts_signatures: "Rascunhos e assinaturas",
    contact_information_label: "Informações de contacto",
    auto_discover_keys_description:
      "Procurar chaves de destinatários através de WKD, DANE e servidores de chaves durante a escrita",
    key_published_wkd: "Chave publicada no WKD",
    key_removed_wkd: "Chave removida do WKD",
    failed_publish_wkd:
      "Não foi possível publicar a sua chave pública no diretório público. Tente novamente. As suas chaves não foram alteradas.",
    failed_remove_wkd:
      "Não foi possível remover a sua chave do diretório público. Tente novamente.",
    key_published_keyserver: "Chave publicada no servidor de chaves",
    keyserver_publish_unconfirmed:
      "Pedido de publicação enviado, mas não foi possível confirmar o estado.",
    failed_publish_keyserver:
      "Não foi possível publicar a sua chave pública no servidor de chaves. Tente novamente.",
    mailto_unregister_manual:
      "Para o Aster Mail deixar de abrir links mailto, remova o manipulador nas definições do navegador.",
    failed_save_setting:
      "Não foi possível guardar esta definição. Tente novamente.",
    keys_cannot_remove_keyservers:
      "Depois de uma chave estar num servidor de chaves público, não pode ser removida. Pondere bem antes de publicar.",
    copied_to_clipboard: "Copiado para a área de transferência",
    category_storage_limits: "Armazenamento e limites",
    category_email_features: "Funcionalidades de e-mail",
    category_organization: "Organização",
    category_security_plans: "Segurança",
    category_privacy: "Privacidade",
    category_import_export: "Importação e exportação",
    category_support: "Suporte",
    category_apps_integrations: "Aplicações e integrações",
    feature_secure_storage: "Armazenamento seguro",
    feature_max_attachment: "Tamanho máximo de anexo",
    feature_daily_send_limit: "Limite diário de envio",
    feature_email_retention: "Retenção de correio",
    feature_e2e_encryption: "Encriptação ponto a ponto",
    feature_zero_knowledge: "Arquitetura de acesso zero",
    feature_email_aliases: "Aliases de e-mail",
    feature_custom_domains: "Domínios personalizados",
    feature_scheduled_sending: "Envio agendado",
    feature_undo_send: "Desfazer envio",
    feature_read_receipts: "Confirmações de leitura",
    feature_email_templates: "Modelos de e-mail",
    feature_auto_responder: "Resposta automática",
    feature_smart_folders: "Pastas inteligentes",
    feature_advanced_search: "Pesquisa avançada",
    feature_contacts: "Contactos",
    feature_contact_groups: "Grupos de contactos",
    feature_two_factor: "Autenticação de dois fatores",
    feature_recovery_codes: "Códigos de recuperação",
    feature_password_folders: "Pastas protegidas por palavra-passe",
    feature_session_management: "Gestão de sessões",
    feature_login_notifications: "Notificações de início de sessão",
    feature_encrypted_exports: "Exportações encriptadas",
    feature_hardware_key: "Suporte a chave de hardware",
    feature_no_ads: "Sem anúncios",
    feature_no_tracking: "Sem rastreamento",
    feature_anonymous_signup: "Registo anónimo",
    feature_tor_support: "Suporte a Tor",
    feature_link_tracking: "Proteção contra rastreamento de links",
    feature_remote_image_blocking: "Bloqueio de imagens remotas",
    feature_import_gmail: "Importar do Gmail",
    feature_import_outlook: "Importar do Outlook",
    feature_export_emails: "Exportar e-mails",
    feature_export_contacts: "Exportar contactos",
    feature_help_center: "Acesso ao centro de ajuda",
    feature_community_forum: "Fórum da comunidade",
    feature_email_support: "Suporte por e-mail",
    feature_priority_support: "Suporte prioritário",
    feature_response_time: "Tempo de resposta",
    feature_web_app: "Aplicação web",
    feature_android_app: "Aplicação Android",
    feature_desktop_app: "Aplicação para computador",
    feature_browser_extension: "Extensão do navegador",
    feature_caldav: "Aster Calendar",
    feature_labels: "Etiquetas",
    feature_mbox_import: "Importação MBOX",
    feature_two_factor_auth: "Autenticação de dois fatores",
    feature_password_protected_folders: "Pastas protegidas por palavra-passe",
    feature_link_tracking_protection: "Proteção contra rastreamento de links",
    feature_ios_app: "Aplicação iOS",
    feature_imap_smtp: "Acesso IMAP/SMTP",
    feature_caldav_calendar: "Aster Calendar",
    feature_api_access: "Acesso à API",
    feature_100_emails: "100 e-mails",
    feature_200_emails: "200 e-mails",
    feature_500_emails: "500 e-mails",
    feature_10_seconds: "10 segundos",
    feature_30_seconds: "30 segundos",
    feature_60_seconds: "60 segundos",
    feature_30_days: "30 dias",
    feature_1_year: "1 ano",
    feature_48_hours: "48 horas",
    feature_24_hours: "24 horas",
    plan_personal: "Pessoal",
    plan_starter: "Principiante",
    plan_pro: "Pro",
    plan_free: "Gratuito",
    per_month: "/mês",
    for_life: "vitalício",
    back_to_plans: "Voltar aos planos",
    compare_all_features: "Comparar todas as funcionalidades",
    continue_with_plan: "Continuar com {{plan}}",
    select_your_plan: "Selecione o seu plano",
    plan_features: "Funcionalidades do {{plan}}",
    all_plans_include_privacy:
      "Todos os planos incluem as nossas principais funcionalidades de privacidade e segurança.",
    upgrade_downgrade_anytime:
      "Mude de plano a qualquer momento nas suas definições.",
    features: "Funcionalidades",
    protect_folder: "Proteger pasta",
    unlock_folder: "Desbloquear pasta",
    change_folder_password: "Alterar palavra-passe",
    remove_folder_password: "Remover palavra-passe",
    folder_password: "Palavra-passe da pasta",
    set_password: "Definir palavra-passe",
    unlock_button: "Desbloquear",
    update_password_button: "Atualizar palavra-passe",
    remove_protection: "Remover proteção",
    submit: "Enviar",
    enter_strong_password: "Introduza uma palavra-passe forte",
    re_enter_password: "Introduza novamente a sua palavra-passe",
    keep_saved_password: "Deixe em branco para manter a palavra-passe guardada",
    enter_your_password: "Introduza a sua palavra-passe",
    enter_current_password_folder: "Introduza a palavra-passe atual",
    enter_new_password_folder: "Introduza a nova palavra-passe",
    re_enter_new_password: "Introduza novamente a nova palavra-passe",
    enter_password_to_confirm: "Introduza a sua palavra-passe para confirmar",
    password_min_8: "Utilize pelo menos 8 caracteres.",
    passwords_do_not_match_folder:
      "As duas palavras-passe não coincidem. Introduza-as novamente.",
    choose_stronger_password:
      "Esta palavra-passe é fraca. Utilize uma palavra-passe mais longa ou mais variada.",
    enter_password_required: "Introduza a sua palavra-passe para continuar.",
    enter_current_password_required: "Introduza a sua palavra-passe atual.",
    new_password_min_8: "Utilize pelo menos 8 caracteres.",
    new_passwords_do_not_match:
      "As duas palavras-passe não coincidem. Introduza-as novamente.",
    choose_stronger_new_password:
      "Esta palavra-passe é fraca. Utilize uma palavra-passe mais longa ou mais variada.",
    enter_password_confirm_required:
      "Introduza a sua palavra-passe para continuar.",
    no_password_recovery_title: "Esta palavra-passe não pode ser recuperada.",
    no_password_recovery_desc:
      "Se se esquecer desta palavra-passe, ninguém poderá recuperar esta pasta por si. Guarde-a num local seguro.",
    folder_protected_desc:
      "Esta pasta está protegida. Introduza a sua palavra-passe para aceder ao conteúdo.",
    remove_protection_warning_title: "Remover a palavra-passe desta pasta",
    remove_protection_warning_desc:
      "Depois disto, qualquer pessoa com sessão iniciada na sua conta poderá ler esta pasta sem uma palavra-passe separada. Certifique-se de que a sua conta está bem protegida.",
    password_strength_label: "Força da palavra-passe",
    all_emails_conversations: "Todos os e-mails e conversas",
    drafts_templates: "Rascunhos e modelos",
    custom_folders_labels: "Pastas e etiquetas personalizadas",
    contacts_address_book: "Contactos e livro de endereços",
    account_preferences_settings: "Preferências e definições da conta",
    encryption_keys_security: "Chaves de encriptação e dados de segurança",
    delete_confirmation_word: "DELETE",
    type_delete_placeholder: "Escreva {word} aqui",
    enter_your_password_placeholder: "Introduza a sua palavra-passe",
    macos: "macOS",
    windows_linux: "Windows e Linux",
    font_size_description:
      "Altera o tamanho do texto dos e-mails e de parte do texto da aplicação. Para aumentar tudo, utilize o zoom do navegador.",
    font_size_reset: "Repor",
    font_size_decrease: "Texto mais pequeno",
    font_size_increase: "Texto maior",
    font_size_description_desktop:
      "Altera o tamanho do texto dos e-mails e de parte do texto da aplicação. Para aumentar tudo, altere Tamanho da interface em Aparência.",
    interface_zoom: "Tamanho da interface",
    interface_zoom_description:
      "Aumenta ou diminui o texto, os ícones e o espaçamento em toda a aplicação.",
    interface_zoom_shortcut:
      "Para alterar o tamanho com o teclado, prima Ctrl+Mais ou Ctrl+Menos. Para repor, prima Ctrl+0.",
    interface_zoom_shortcut_mac:
      "Para alterar o tamanho com o teclado, prima Comando+Mais ou Comando+Menos. Para repor, prima Comando+0.",
    vision_description: "Definições para melhorar a visibilidade e o contraste",
    color_vision_description:
      "Aplicar filtros de cor para adaptar a interface a deficiências na visão das cores",
    reading_description:
      "Ajustar o tipo de letra e o espaçamento para melhorar a legibilidade",
    motion_layout_description:
      "Controlar as animações e a densidade da interface",
    keyboard_shortcuts_description:
      "Utilizar atalhos de teclado para ações comuns",
    manage_encryption_description:
      "Gira as suas chaves de encriptação e a recuperação da conta",
    password_required_title: "Palavra-passe necessária",
    enter_password_view_settings:
      "Introduza a sua palavra-passe para ver as definições de encriptação",
    created_date: "Criado em {{date}}",
    export_public_key_label: "Exportar chave pública",
    export_private_key_label: "Exportar chave privada",
    export_private_key_warning:
      "Guarde o ficheiro num local seguro e nunca o partilhe. Qualquer pessoa que o tenha pode ler o seu e-mail.",
    export_two_factor_hint:
      "A sua conta usa autenticação de dois fatores. Introduza o código atual da sua aplicação de autenticação para continuar.",
    verify_identity_export:
      "Confirme a sua identidade para exportar a sua chave privada",
    two_fa_code_label: "Código 2FA",
    codes_remaining_count: "{{remaining}} de {{total}} restantes",
    codes_used_count: "{{used}} utilizados",
    running_low_warning:
      "Tem poucos códigos de recuperação. Gere um novo conjunto e guarde-o num local seguro.",
    download_pdf: "Transferir PDF",
    regenerate_codes_label: "Regenerar códigos",
    regenerate_codes_warning:
      "Os seus códigos de recuperação atuais deixam de funcionar assim que gerar novos. Guarde o novo conjunto num local seguro antes de fechar esta janela. Escreva",
    end_to_end_encrypted: "Encriptado ponto a ponto",
    all_data_protected:
      "O seu correio armazenado é encriptado com chaves que só você tem. O Aster pode ver dados de entrega, como endereços e horas.",
    pgp_compatible: "Compatível com PGP",
    pgp_compatible_description:
      "Envie e-mails encriptados a qualquer pessoa que utilize PGP.",
    emails_decrypted: "E-mails desencriptados",
    last_decryption: "Última desencriptação",
    encryption_behavior: "Comportamento da encriptação",
    control_encryption_description:
      "Controle como a encriptação é aplicada aos seus e-mails",
    encryption_title: "Encriptação",
    alias_limit_all_used:
      "Utilizou {{used}} de {{count}} aliases no seu plano atual.",
    alias_forwards_description:
      "Crie um novo endereço que reencaminha para a sua caixa de entrada.",
    address_label: "Endereço",
    display_name_sender_note:
      "Apresentado como nome do remetente quando responde a partir deste alias.",
    aliases_description:
      "Crie endereços de e-mail alternativos que reencaminham para a sua caixa de entrada principal. Utilize-os para proteger a sua privacidade ou organizar o correio recebido.",
    twin_address_reserved: "Reservado para si",
    twin_address_available: "Disponível para si",
    twin_address_reserved_multiple: "Reservado para si em {{ count }} domínios",
    twin_address_create: "Criar alias",
    twin_address_dismiss: "Dispensar",
    custom_domain_addresses_note:
      "Também pode criar endereços nos seus domínios personalizados verificados.",
    alias_taken_try_different:
      "Este alias já está a ser utilizado. Experimente um nome diferente.",
    upgrade_plan_more_aliases:
      "Atualize o seu plano para criar mais aliases e obter mais funcionalidades.",
    upgrade_plan_more_domains:
      "Atualize o seu plano para adicionar mais domínios e obter mais funcionalidades.",
    custom_domains_not_available: "Domínios personalizados não disponíveis",
    no_aliases_yet:
      "Ainda não há aliases adicionais. Crie um para proteger a sua privacidade.",
    no_domains_yet: "Ainda não há domínios personalizados",
    add_first_domain:
      "Adicione o seu primeiro domínio personalizado para começar",
    continue_setup: "Continuar configuração",
    verified_count: "{{count}}/5 verificados",
    domain_receives_mail_send_pending:
      "Recebe e-mails. Para enviar a partir dele, conclua a configuração.",
    used_count: "{{current}} / {{max}} utilizados",
    domains_usage_tip:
      "Utilizou {{current}} de {{max}} domínios do seu plano.",
    domains_app_what_you_can_do: "O que pode fazer",
    domains_app_know_heading: "Informações úteis",
    domains_app_know_middleman_title: "O Aster trata da entidade de registo por si",
    domains_app_know_middleman_desc:
      "O Aster regista e gere o seu domínio através da NameSilo, uma entidade de registo acreditada pela ICANN. Só lida com o Aster e nunca precisa de uma conta separada numa entidade de registo.",
    domains_app_know_privacy_title: "Os seus dados permanecem privados",
    domains_app_know_privacy_desc:
      "O Aster mantém os seus dados de contacto fora do WHOIS público sempre que o registo da extensão o permite. Algumas extensões exigem dados públicos e, nesses casos, o Aster não os pode ocultar.",
    domains_app_know_accurate_title: "Os dados de registo têm de estar corretos",
    domains_app_know_accurate_desc:
      "As regras da ICANN exigem dados de contacto corretos para todos os domínios. Um domínio com dados falsos pode ser suspenso.",
    domains_app_know_transfer_title: "Os domínios novos ficam bloqueados durante 60 dias",
    domains_app_know_transfer_desc:
      "As regras da ICANN bloqueiam cada novo registo e transferência durante 60 dias. Depois disso, pode mudar o domínio para outra entidade de registo.",
    domains_app_know_renew_title: "As renovações mantêm os seus endereços a funcionar",
    domains_app_know_renew_desc:
      "Vê o preço de renovação antes de pagar. Se um domínio expirar, o respetivo site e os endereços de email deixam de funcionar, por isso ative a renovação automática ou renove-o manualmente.",
    domains_app_know_refund_title: "Os registos de domínios são definitivos",
    domains_app_know_refund_desc:
      "Verifique o nome antes de pagar. Se o domínio ficar indisponível antes de o Aster o registar, é reembolsado automaticamente.",
    domains_app_info_dns:
      "Os registos DNS são definições públicas que indicam à internet onde entregar o seu correio e como confirmar que foi enviado por si. Os registos MX recebem o correio. O SPF, o DKIM e o DMARC ajudam outros servidores a confiar no correio do seu domínio.",
    domains_app_info_whois:
      "O WHOIS é um diretório público que indica quem registou um domínio. O Aster mantém os seus dados fora dele sempre que o registo da extensão o permite.",
    domains_app_info_icann:
      "A ICANN é a organização sem fins lucrativos que define as regras dos nomes de domínio. Todas as entidades de registo têm de as cumprir.",
    domains_app_info_lock:
      "O bloqueio da entidade de registo impede que um domínio mude para outra entidade de registo. A ICANN exige-o durante os primeiros 60 dias após um novo registo ou uma transferência.",
    domains_app_terms: "Termos de serviço",
    domains_app_moved_note:
      "Os seus domínios atuais passaram automaticamente para o Aster Domains. Nada mudou: esta é uma nova interface para os mesmos domínios.",
    domain_action_hide_records: "Ocultar registos DNS",
    domain_action_manage_dns: "Editar registos DNS",
    domain_action_registration: "Renovação e registo",
    domains_app_process_heading: "Como funciona",
    domains_app_step_choose_title: "Choose a domain",
    domains_app_step_choose_desc:
      "Pesquise um nome, transfira um domínio ou ligue o seu.",
    domains_app_step_register_title: "Pague e registe",
    domains_app_step_register_desc:
      "Aster registers it for you, with no separate registrar account.",
    domains_app_step_dns_title: "Configure o DNS",
    domains_app_step_dns_desc: "O Aster adiciona e verifica os seus registos de correio.",
    domains_app_step_address_title: "Adicione endereços",
    domains_app_step_address_desc:
      "Crie endereços no domínio e utilize-os no Aster Mail.",
    domains_app_step_renew_title: "Renew",
    domains_app_step_renew_desc:
      "Veja primeiro o preço e depois ative a renovação automática.",
    domains_app_title: "Aster Domains",
    domains_app_intro:
      "Registe domínios, faça a gestão do seu DNS e controle tudo com o Aster como fornecedor de DNS.",
    domains_app_register_title: "Registe novos domínios",
    domains_app_register_desc:
      "Pesquise um domínio e compre-o. O Aster configura os registos DNS de correio por si.",
    domains_app_transfer_title: "Transfira domínios",
    domains_app_transfer_desc:
      "Mude um domínio que já tem para o Aster e faça a gestão num só lugar.",
    domains_app_dns_title: "Faça a gestão do seu DNS",
    domains_app_dns_desc:
      "Edite registos, verifique a configuração do correio e controle as renovações sem sair do Aster.",
    domains_app_connect_title: "Ligue um domínio que já tem",
    domains_app_connect_desc:
      "Mantenha a sua entidade de registo e utilize o domínio com endereços do Aster Mail.",
    domains_app_more_note:
      "Poderemos adicionar mais serviços ao Aster Domains, e alguns poderão ser gratuitos com a sua conta Aster.",
    domains_app_open: "Abrir o Aster Domains",
    domains_app_path_heading: "Qual é o seu caso?",
    domains_app_path_own_title: "Já tenho um domínio",
    domains_app_path_own_desc:
      "Mantenha-o na sua entidade de registo atual. O Aster mostra-lhe os registos DNS a adicionar lá e depois verifica-os por si.",
    domains_app_manage_cta: "Gerir os meus domínios",
    domains_app_path_own_cta: "Adicionar o meu domínio",
    domains_app_path_buy_title: "I need a domain",
    domains_app_path_buy_desc:
      "Pesquise um nome e compre-o no Aster. Configuramos todos os registos DNS por si, por isso não precisa de copiar nada.",
    domains_app_path_buy_cta: "Buy a domain",
    domains_app_learn_more: "Saber mais",
    app_version_tip:
      "Este é o número da sua versão atual. Indica que versão do {{product}} está a utilizar. Inclua-o quando contactar o suporte para podermos associar o seu relato à versão certa e consulte as Definições para ver se há uma atualização disponível.",
    alias_usage_remaining: "Restam {{count}} aliases no seu plano",
    alias_usage_remaining_one: "Resta {{count}} alias no seu plano",
    alias_usage_remaining_other: "Restam {{count}} aliases no seu plano",
    alias_cap_upsell_benefit:
      "O {{plan}} oferece {{aliases}} aliases por {{price}} por mês.",
    alias_cap_upsell_benefit_unlimited:
      "O {{plan}} oferece aliases ilimitados por {{price}} por mês.",
    alias_cap_upsell_alternative:
      "O {{plan}} remove o limite de aliases se precisar de mais.",
    alias_cap_upsell_title: "Obtenha mais aliases",
    alias_cap_upsell_cta: "Atualizar para {{plan}}",
    special_offer_button: "Oferta especial",
    special_offer_title: "Correio privado a metade do preço",
    special_offer_subtitle: "50% de desconto nos primeiros 12 meses",
    special_offer_terms:
      "{{percent}}% de desconto nos primeiros {{months}} meses",
    special_offer_price_period: "por mês",
    special_offer_save_badge: "Poupe {{percent}}%",
    special_offer_unavailable:
      "Esta oferta já não está disponível. Ainda pode fazer o upgrade pelo preço normal.",
    special_offer_checkout_error:
      "Não foi possível iniciar o pagamento. Tente novamente.",
    special_offer_was_price: "Antes {{price}} por mês",
    special_offer_original_price: "Preço original: {{price}}",
    special_offer_cta: "Obter {{percent}}% de desconto",
    special_offer_feature_aliases: "Aliases ilimitados",
    special_offer_feature_vanguard: "Segurança avançada com o Vanguard",
    special_offer_feature_storage: "500 GB de armazenamento encriptado",
    special_offer_why_body:
      "O Aster é uma empresa independente com uma equipa pequena, e o seu apoio significa muito para nós. As subscrições mantêm o serviço a funcionar e permitem-nos continuar a desenvolver o Aster com cuidado todos os dias. Esta oferta torna mais fácil começar.",
    special_offer_why_label: "Porquê esta oferta?",
    special_offer_feature_vanguard_body:
      "Bloqueio da aplicação e proteção avançada da privacidade.",
    special_offer_feature_domains_body:
      "Envie a partir de endereços nos seus próprios domínios.",
    special_offer_feature_domains: "Até 30 domínios personalizados",
    special_offer_feature_storage_body:
      "Espaço para anos de e-mails e ficheiros.",
    special_offer_feature_aliases_body: "Dê a cada site um endereço próprio.",
    special_offer_fine_print:
      "Paga {{offer_price}} por mês durante os primeiros {{months}} meses. Depois, o seu plano é renovado a {{price}} por mês até o cancelar em Definições.",
    special_offer_dismiss: "Não mostrar esta oferta novamente",
    special_offer_dismissed_toast: "Não voltaremos a mostrar isto.",
    special_offer_success_title: "Obrigado. Já tem o Nova.",
    special_offer_success_body:
      "Obrigado pela sua subscrição. O seu apoio significa muito para nós.",
    special_offer_hero_duration: "por {{months}} meses",
    special_offer_price_period_year: "por ano",
    special_offer_hero_duration_year: "no primeiro ano",
    special_offer_fine_print_year:
      "Paga {{offer_price}} pelo primeiro ano. Depois, o seu plano é renovado a {{price}} por ano até o cancelar em Definições.",
    special_offer_billing_period: "Período de faturação",
    special_offer_black_friday_title:
      "Black Friday: {{percent}}% de desconto durante {{months}} meses",
    special_offer_black_friday_body:
      "Escolha qualquer plano anual, ou qualquer plano mensal exceto o Star, com {{percent}}% de desconto nos seus primeiros {{months}} meses.",
    holiday_offer_hero_off: "DESCONTO",
    holiday_offer_hero_first_months: "nos seus primeiros {{months}} meses",
    holiday_offer_title:
      "Oferta de festas: {{percent}}% de desconto durante {{months}} meses",
    holiday_offer_body:
      "Obtenha {{percent}}% de desconto nos primeiros {{months}} meses de qualquer plano anual, ou de qualquer plano mensal exceto o Star.",
    holiday_offer_mode_label: "Para quem é a oferta",
    holiday_offer_for_me: "Para mim",
    holiday_offer_as_gift: "Como presente",
    holiday_gift_choose_plan: "Escolha um plano para oferecer",
    holiday_gift_for_term: "durante {{term}}",
    gift_term_1_month: "1 mês",
    gift_term_3_months: "3 meses",
    gift_term_6_months: "6 meses",
    gift_term_1_year: "1 ano",
    gift_length_label: "Duração do presente",
    gift_star_min_term: "Disponível a partir de 3 meses",
    gift_button_hide: "Ocultar o botão de presente",
    gift_button_dont_show: "Não mostrar mais o botão de presente",
    gift_button_hidden_toast: "O botão de presente está oculto.",
    gift_error_limit_reached:
      "Já comprou o número máximo de presentes desta oferta.",
    gift_error_checkouts_open:
      "Tem várias compras de presentes por concluir. Tente novamente mais tarde.",
    gift_error_unavailable: "Os presentes não estão disponíveis neste momento.",
    gift_error_already_redeemed: "Este presente já foi resgatado.",
    gift_error_void: "Este presente já não é válido.",
    gift_error_not_found:
      "Esta ligação de presente não é válida. Verifique se copiou a ligação completa.",
    gift_error_own_purchase:
      "Não pode resgatar um presente que comprou. Envie a ligação à pessoa a quem se destina.",
    gift_error_recipient_has_plan:
      "Esta conta já tem um plano pago. Para usar este presente, inicie sessão com uma conta no plano gratuito.",
    gift_error_generic: "Ocorreu um erro. Tente novamente.",
    gift_status_ready: "Pronto a enviar",
    gift_status_redeemed: "Resgatado",
    gift_status_void: "Já não é válido",
    gift_link_copied: "Ligação de presente copiada",
    gift_row_title: "{{plan}} durante {{term}}",
    gift_copy_link: "Copiar ligação",
    gift_buy_unavailable: "Os presentes não estão à venda neste momento.",
    gift_purchase_received:
      "Obrigado pela sua compra. A sua ligação de presente aparece aqui dentro de momentos.",
    gift_purchase_cancelled: "Pagamento cancelado. Não foi cobrado nada.",
    gift_back_to_mail: "Voltar ao Mail",
    gift_page_title: "Presentes",
    gift_page_body:
      "Envie cada ligação à pessoa a quem se destina. Para resgatar, ela inicia sessão ou cria uma conta.",
    gift_pending:
      "O seu pagamento está a ser confirmado. A sua ligação de presente aparece aqui em breve.",
    gift_buy_title: "Oferecer um presente",
    gift_redeem_unavailable_title: "Este presente não está disponível",
    gift_redeemed_title: "Agora tem o {{plan}}",
    gift_redeemed_body: "O seu presente cobre {{term}}.",
    gift_open_mail: "Abrir o Aster Mail",
    gift_redeem_title: "Recebeu o Aster {{plan}} como presente",
    gift_redeem_body:
      "Alguém lhe ofereceu {{term}} do Aster {{plan}}. Para resgatar, inicie sessão com uma conta no plano gratuito.",
    gift_redeem_cta: "Resgatar presente",
    gift_redeem_fine_print:
      "O presente aplica-se à conta com que tem sessão iniciada.",
    gift_create_account: "Criar uma conta",
    gift_sign_in: "Iniciar sessão",
    gift_billing_entry_title: "Ofereça o Aster",
    gift_billing_entry_body:
      "Compre o Aster para alguém e envie uma ligação para resgatar.",
    gift_billing_entry_cta: "Oferecer um presente",
    gift_hero_line: "Ofereça o Aster por menos {{percent}}%",
    gift_modal_title: "Ofereça o Aster a alguém",
    gift_page_headline: "Ofereça o Aster por menos {{percent}}%",
    gift_recipient_benefit:
      "Recebe uma caixa de correio e um calendário privados e encriptados, sem anúncios.",
    gift_offer_ends_on: "A oferta termina a {{date}}",
    gift_features_title: "O que inclui o {{plan}}",
    gift_cta_full: "Oferecer {{term}} de {{plan}} por {{price}}",
    gift_how_it_works: "Paga uma vez. O presente nunca é renovado.",
    gift_page_lead:
      "Ofereça a um amigo ou familiar email privado e um calendário privado, protegidos com encriptação ponto a ponto. Escolha um plano e uma duração, pague uma vez e envie a ligação do presente. O Aster não tem anúncios nem investidores, por isso cada presente ajuda a financiar o que vem a seguir.",
    gift_history_title: "As suas ofertas",
    special_offer_ends_in: "Termina em {{time}}",
    special_offer_not_on_star_monthly: "Não disponível no Star mensal",
    special_offer_renews_at: "Renova por {{price}} após {{months}} meses",
    special_offer_prices_in_usd:
      "Os preços estão em dólares americanos (USD), a moeda em que paga.",
    special_offer_success_title_plan: "Obrigado. Já tem o {{plan}}.",
    special_offer_choose_plan: "Escolha um plano",
    plan_billing_terms:
      "As subscrições são renovadas automaticamente ao preço normal até as cancelar. Cancele a qualquer momento em Definições.",
    upgrade_offer_note:
      "O seu desconto de {{percent}}% é aplicado no pagamento.",
    dns_records_for_domain: "Registos DNS para este domínio:",
    add_dns_records_description:
      "Adicione estes registos DNS no seu registador de domínios para verificar a propriedade e ativar o e-mail:",
    domains_description:
      "Adicione o seu próprio domínio para criar endereços e enviar e-mails a partir do seu domínio. Os domínios verificados aparecem no seletor de domínios de alias.",
    domains_page_description:
      "Utilize o seu próprio domínio com o Aster Mail. Adicione um domínio que já possui ou compre um novo e o Aster Mail configura o DNS por si. Os domínios verificados aparecem no seletor de domínios de alias.",
    domains_yours_title: "Os seus domínios",
    domains_empty_desc:
      "Com um domínio próprio, o seu endereço de e-mail pode ser semelhante a nome@example.com.",
    domains_choice_own_desc:
      "Mantenha-o onde o comprou. O Aster mostra-lhe, passo a passo, o que alterar.",
    domains_choice_buy_desc:
      "Pesquise um nome e compre-o aqui. O Aster configura-o por si.",
    domains_add_title: "Adicionar outro domínio",
    domains_status_ready: "Pronto a usar",
    domains_status_setup: "Configuração por concluir",
    domains_status_checking: "A verificar a configuração",
    domains_status_attention: "Requer atenção. Faltam alguns registos DNS.",
    domains_status_suspended: "Suspenso. Contacte o suporte para o restaurar.",
    domains_load_failed:
      "Os seus domínios não foram carregados. Continuam na sua conta.",
    add_or_buy_domain: "Adicionar ou comprar domínio",
    add_domain_you_own: "Adicionar um domínio que possui",
    buy_new_domain: "Comprar um novo domínio",
    search_domains_placeholder: "Pesquisar os seus domínios",
    no_matching_domains: "Nenhum domínio corresponde à sua pesquisa.",
    domains_send_receive_description:
      "Adicione o seu próprio domínio para enviar e receber e-mails. Precisa de acesso às definições de DNS do seu domínio para concluir a verificação.",
    verification_failed_retry: "A verificação falhou. Tente novamente.",
    dns_propagation_close_note:
      "As alterações de DNS podem demorar até 48 horas a propagar-se. Pode fechar este assistente e verificar mais tarde.",
    configure_dns_description:
      "Siga cada passo para configurar o seu domínio. O Aster verifica os registos diretamente através do DNS.",
    domain_input_description:
      "Introduza o nome do seu domínio. Depois de o adicionar, o Aster guia-o pela configuração de DNS.",
    domain_limit_all_used:
      "Utilizou todos os {{count}} domínios do seu plano atual.",
    domain_limit_all_used_one:
      "O seu plano atual inclui 1 domínio e já o está a utilizar.",
    domain_without_www_note: "Introduza o seu domínio sem www nem https://",
    catch_all_label: "Catch-all",
    bimi_adj_added_title: "Título adicionado.",
    bimi_adj_converted_inline_styles:
      "Estilos inline convertidos em atributos.",
    bimi_adj_derived_view_box: "viewBox adicionado.",
    bimi_adj_removed_doctype: "Declaração de tipo de documento removida.",
    bimi_adj_removed_editor_data: "Dados do editor removidos.",
    bimi_adj_removed_metadata: "Metadados removidos.",
    bimi_adj_removed_position: "Deslocamento de posição removido.",
    bimi_adj_removed_size: "Largura e altura fixas removidas.",
    bimi_adj_removed_unsupported_attributes:
      "Atributos não suportados removidos.",
    bimi_adj_set_tiny_ps_profile: "Perfil SVG definido como Tiny PS.",
    bimi_adjustments_title:
      "O Aster ajustou o seu ficheiro para cumprir os requisitos:",
    bimi_auto_checking:
      "O Aster verifica o registo automaticamente enquanto esta página estiver aberta.",
    bimi_check_again: "Verificar novamente",
    bimi_checking: "A verificar",
    bimi_choose_file: "Escolher ficheiro",
    bimi_dmarc_invalid:
      "Não é possível ler o seu registo DMARC. Substitua-o por um registo válido.",
    bimi_dmarc_missing:
      "Adicione um registo DMARC com p=quarantine ou p=reject.",
    bimi_dmarc_not_enforced:
      "Altere a sua política DMARC para p=quarantine ou p=reject.",
    bimi_dmarc_organization_not_enforced:
      "A política DMARC do seu domínio principal também tem de ser quarantine ou reject.",
    bimi_dmarc_partial:
      "Remova a etiqueta pct do seu registo DMARC ou defina-a como 100.",
    bimi_dmarc_ready: "A sua política DMARC é quarantine ou reject.",
    bimi_dmarc_subdomain_policy_none:
      "Altere a etiqueta sp do seu registo DMARC para quarantine ou reject.",
    bimi_drop_here: "Arraste o seu logótipo SVG para aqui.",
    bimi_err_doctype_entities:
      "O ficheiro declara entidades personalizadas, o que não é permitido.",
    bimi_err_empty: "A imagem está vazia.",
    bimi_err_external_reference:
      "O ficheiro aponta para um recurso externo, o que não é permitido.",
    bimi_err_invalid_reference:
      "O ficheiro contém uma referência interna danificada.",
    bimi_err_invalid_value:
      "O ficheiro contém um valor de atributo que não é permitido.",
    bimi_err_malformed: "O ficheiro não é um SVG válido.",
    bimi_err_missing_view_box:
      "A imagem não tem viewBox. Exporte-a com um viewBox.",
    bimi_err_not_square:
      "O logótipo não é quadrado. Torne a largura e a altura iguais.",
    bimi_err_not_svg: "O ficheiro não é uma imagem SVG.",
    bimi_err_not_utf8: "O ficheiro não é um ficheiro SVG de texto.",
    bimi_err_raster_image:
      "O ficheiro contém uma imagem bitmap incorporada. Utilize apenas formas vetoriais.",
    bimi_err_script_content:
      "O ficheiro contém um script, o que não é permitido.",
    bimi_err_text_not_outlined:
      "O logótipo contém texto. Converta o texto em contornos antes de o exportar.",
    bimi_err_too_complex:
      "A imagem é demasiado complexa. Simplifique-a e exporte-a novamente.",
    bimi_err_too_large: "O ficheiro é demasiado grande.",
    bimi_err_unsupported_element:
      "O ficheiro contém elementos que não são permitidos.",
    bimi_err_unsupported_style:
      "O ficheiro utiliza estilos ou efeitos não permitidos, como filtros, máscaras ou folhas de estilo.",
    bimi_error_domain_not_active:
      "Conclua a configuração deste domínio antes de publicar um logótipo.",
    bimi_error_file_too_large: "O ficheiro é maior do que 64 KB.",
    bimi_error_logo_required: "Carregue um logótipo antes de publicar.",
    bimi_error_not_svg_file: "Escolha um ficheiro SVG.",
    bimi_error_throttled: "Aguarde um momento e tente novamente.",
    bimi_errors_title:
      "Este ficheiro não pode ser utilizado como logótipo da marca:",
    bimi_last_checked: "Última verificação: {time}",
    bimi_logo_public_note:
      "O seu logótipo é público. Qualquer pessoa que receba o seu correio pode vê-lo.",
    bimi_logo_ready: "O seu logótipo cumpre os requisitos.",
    bimi_managed_note:
      "O seu domínio foi comprado através do Aster, pelo que o registo DNS é adicionado automaticamente.",
    bimi_preview_alt: "Pré-visualização do logótipo da sua marca",
    bimi_preview_dark: "Escuro",
    bimi_preview_inbox_subject: "As suas novidades mais recentes",
    bimi_preview_inbox_title: "Como aparece na caixa de entrada",
    bimi_preview_light: "Claro",
    bimi_publish: "Publicar logótipo",
    bimi_publishing: "A publicar",
    bimi_record_conflict:
      "Já existe outro registo BIMI para este domínio. Remova-o para que fique apenas este registo.",
    bimi_record_external:
      "O registo BIMI existente aponta para outro anfitrião. Substitua-o por este registo para utilizar o alojamento do Aster.",
    bimi_record_host: "Anfitrião",
    bimi_record_missing:
      "O registo ainda não está visível. As alterações de DNS podem demorar até 48 horas.",
    bimi_record_removed:
      "O Aster já não encontra este registo. Adicione-o novamente no seu fornecedor de DNS.",
    bimi_record_published: "O registo está publicado.",
    bimi_record_title: "Adicione este registo no seu fornecedor de DNS",
    bimi_record_type: "Tipo",
    bimi_copy_field: "Copiar {field}",
    bimi_record_value: "Valor",
    bimi_replace_logo: "Substituir logótipo",
    bimi_req_auth_fail:
      "Primeiro, verifique os registos SPF e DKIM deste domínio.",
    bimi_req_auth_ok: "SPF e DKIM estão verificados.",
    bimi_req_auth_title: "Autenticação de e-mail",
    bimi_req_dmarc_title: "Aplicação de DMARC",
    bimi_req_not_checked: "Ainda não verificado.",
    bimi_requirements_title: "Requisitos",
    bimi_row_attention:
      "O seu logótipo está publicado, mas um requisito deixou de ser cumprido.",
    bimi_row_draft:
      "O seu logótipo está pronto. Publique-o para começar a utilizá-lo.",
    bimi_row_external:
      "Este domínio tem um registo BIMI que aponta para outro anfitrião.",
    bimi_row_inactive:
      "Conclua a configuração deste domínio para adicionar um logótipo da marca.",
    bimi_row_live: "O seu logótipo está publicado.",
    bimi_row_off:
      "Mostre o seu logótipo ao lado dos seus e-mails nas caixas de entrada que aceitam logótipos de marca.",
    bimi_row_pending: "Adicione o registo DNS e verifique novamente.",
    bimi_row_pending_managed:
      "O seu registo DNS está a ser publicado. Isso pode demorar alguns minutos.",
    bimi_rule_safe: "Sem scripts nem links externos",
    bimi_rule_size: "32 KB ou menos depois de o Aster o otimizar",
    bimi_rule_square: "Quadrado, com largura e altura iguais",
    bimi_rule_svg: "Ficheiro SVG",
    bimi_rule_vector:
      "Apenas formas vetoriais, com o texto convertido em contornos",
    bimi_rules_title: "Requisitos do ficheiro",
    bimi_set_up: "Configurar",
    bimi_state_attention: "Requer atenção",
    bimi_state_draft: "Não publicado",
    bimi_state_external: "Gerido noutro lugar",
    bimi_state_live: "Ativo",
    bimi_state_pending: "A aguardar DNS",
    bimi_step_logo: "Logótipo",
    bimi_step_of: "Etapa {current} de {total}",
    bimi_step_publish: "Publicar",
    bimi_title: "Logótipo da marca",
    mta_sts_title: "MTA-STS",
    mta_sts_set_up: "Configurar",
    mta_sts_state_locked: "Planos pagos",
    mta_sts_state_retiring: "A desativar",
    mta_sts_state_pending_dns: "A aguardar o DNS",
    mta_sts_state_pending_certificate: "A emitir certificado",
    mta_sts_state_live: "Ativo",
    mta_sts_state_attention: "Requer atenção",
    mta_sts_row_off:
      "Exija ligações encriptadas para o correio enviado para este domínio.",
    mta_sts_row_locked:
      "O MTA-STS alojado está disponível nos planos Nova, Supernova, Duo e Family.",
    mta_sts_row_retiring:
      "A sua política está a ser desativada. Os remetentes deixam de exigir encriptação quando a cópia em cache expira.",
    mta_sts_row_pending_dns:
      "Adicione os registos DNS indicados nas definições de MTA-STS.",
    mta_sts_row_pending_dns_managed:
      "O Aster está a adicionar os registos DNS por si. Isto pode demorar alguns minutos.",
    mta_sts_row_pending_certificate:
      "Os seus registos DNS estão configurados. O Aster está a emitir um certificado.",
    mta_sts_row_live: "Os remetentes podem encontrar e usar a sua política.",
    mta_sts_row_attention:
      "Algo mudou. Abra as definições de MTA-STS para rever.",
    mta_sts_row_inactive:
      "Para configurar o MTA-STS, verifique primeiro este domínio.",
    mta_sts_attention_plan:
      "O seu plano não inclui MTA-STS alojado. Para manter a sua política, atualize o plano.",
    mta_sts_attention_domain:
      "Este domínio não está verificado, por isso o Aster não disponibiliza a sua política. Para a disponibilizar novamente, verifique o domínio.",
    mta_sts_attention_certificate:
      "O Aster não conseguiu emitir um certificado para o anfitrião da política. Confirme que o registo CNAME corresponde ao valor indicado e volte a verificar.",
    mta_sts_attention_records:
      "Falta um ou mais registos DNS ou não correspondem. Atualize-os com os valores indicados.",
    mta_sts_record_policy_host: "Anfitrião da política",
    mta_sts_record_policy_id: "ID da política",
    mta_sts_record_tls_reporting: "Relatórios TLS",
    mta_sts_record_optional: "Opcional",
    mta_sts_status_ok: "Encontrado",
    mta_sts_status_missing: "Ainda não encontrado",
    mta_sts_status_wrong: "Não corresponde",
    mta_sts_status_stale: "ID antigo",
    mta_sts_status_multiple: "Mais de um registo",
    mta_sts_error_throttled:
      "Está a fazer alterações demasiado depressa. Aguarde alguns minutos e tente novamente.",
    mta_sts_error_registrar:
      "O Aster não conseguiu atualizar os registos DNS no seu registrador. Tente novamente mais tarde.",
    mta_sts_error_record_conflict:
      "Este domínio já tem outro registo MTA-STS. Remova-o e tente novamente.",
    mta_sts_error_domain_in_use:
      "O MTA-STS já está configurado para este domínio noutra conta.",
    mta_sts_error_capacity:
      "De momento, o Aster não consegue configurar novas políticas MTA-STS. Tente novamente mais tarde.",
    mta_sts_error_not_verified:
      "Verifique este domínio antes de ativar o MTA-STS.",
    mta_sts_error_unsupported: "Este domínio não pode usar MTA-STS alojado.",
    mta_sts_error_not_enabled: "O MTA-STS não está ativado para este domínio.",
    mta_sts_locked_description:
      "O MTA-STS alojado indica a outros servidores de correio que entreguem o correio no seu domínio apenas através de ligações encriptadas. Está disponível nos planos Nova, Supernova, Duo e Family.",
    mta_sts_intro:
      "O MTA-STS indica a outros servidores de correio que entreguem o correio no seu domínio apenas através de ligações encriptadas e verificadas. O Aster aloja o ficheiro da política e o respetivo certificado por si.",
    mta_sts_mode_label: "Modo",
    mta_sts_mode_testing: "Teste",
    mta_sts_mode_testing_description:
      "Os remetentes comunicam problemas de ligação, mas continuam a entregar o correio se uma ligação segura falhar. Comece com este modo.",
    mta_sts_mode_enforce: "Obrigatório",
    mta_sts_mode_enforce_description:
      "Os remetentes não entregam o correio se não conseguirem ligar-se de forma segura.",
    mta_sts_turn_on: "Ativar",
    mta_sts_turning_on: "A ativar",
    mta_sts_save_mode: "Guardar modo",
    mta_sts_records_title: "Registos DNS",
    mta_sts_records_description:
      "Adicione estes registos no seu fornecedor de DNS. O Aster verifica-os automaticamente.",
    mta_sts_records_managed:
      "O Aster gere o DNS deste domínio e adiciona estes registos por si.",
    mta_sts_tls_reporting_description:
      "O registo de relatórios TLS é opcional. Pede aos remetentes que comuniquem problemas de ligação ao Aster.",
    mta_sts_certificate_pending:
      "O Aster está a emitir um certificado para o anfitrião da política. Normalmente demora alguns minutos.",
    mta_sts_live_message: "A sua política está ativa em {url}.",
    mta_sts_policy_preview: "Ficheiro da política",
    mta_sts_retiring_message:
      "O MTA-STS está a ser desativado. Os remetentes recebem uma política com o modo none até {date} e, depois, o Aster deixa de a disponibilizar. Para manter o MTA-STS, volte a ativá-lo.",
    mta_sts_turn_off: "Desativar MTA-STS",
    mta_sts_turn_off_description:
      "Os remetentes deixam de exigir ligações encriptadas quando a política em cache expira.",
    mta_sts_turn_off_title: "Desativar o MTA-STS?",
    mta_sts_turn_off_body:
      "O Aster disponibiliza uma política com o modo none durante 8 dias para que os remetentes atualizem a cópia em cache e, depois, deixa de a disponibilizar. Depois disso, pode remover os registos DNS.",
    mta_sts_turn_off_confirm: "Desativar",
    mta_sts_check_again: "Verificar novamente",
    mta_sts_checking: "A verificar",
    mta_sts_last_checked: "Última verificação: {date}",
    mta_sts_plan_feature: "MTA-STS alojado",
    mta_sts_plan_feature_description:
      "O Aster aloja uma política MTA-STS para os seus domínios personalizados, para que os remetentes lhe entreguem o correio apenas através de ligações encriptadas.",
    bimi_turn_off: "Desativar",
    bimi_turn_off_body:
      "O seu logótipo deixa de ser alojado imediatamente e as caixas de entrada passam a mostrar um ícone predefinido.",
    bimi_turn_off_confirm: "Desativar",
    bimi_turn_off_description:
      "O seu logótipo deixa de aparecer nas caixas de entrada.",
    bimi_turn_off_remove_record:
      "Remova o registo TXT default._bimi do seu fornecedor de DNS.",
    bimi_turn_off_title: "Desativar o logótipo da marca?",
    bimi_uploading: "A enviar",
    bimi_verified_mark_note:
      "Algumas caixas de entrada só mostram logótipos de marca para domínios com um certificado de marca verificada.",
    catch_all_description:
      "Receber e-mails enviados para qualquer endereço neste domínio",
    set_host_root:
      "Defina o host como @. Não introduza o nome do seu domínio, porque o seu fornecedor adiciona-o automaticamente.",
    use_exact_host:
      "Use o host/nome exato mostrado abaixo (inclui o prefixo do seletor)",
    verification_description:
      "Prove que é o proprietário deste domínio ao adicionar um registo TXT. Isto é necessário antes de qualquer outro registo ser verificado.",
    mx_description:
      "Direcione e-mails recebidos para os servidores de e-mail do Aster. Sem este registo, não pode receber e-mails no seu domínio personalizado.",
    spf_description:
      "Autorize o Aster a enviar e-mails em nome do seu domínio. Isso evita que os seus e-mails sejam marcados como spam.",
    dkim_description:
      "Adicione uma assinatura criptográfica para verificar que os e-mails enviados do seu domínio são autênticos e não foram adulterados.",
    dmarc_description:
      "Defina como os servidores recetores devem lidar com e-mails que falham nas verificações SPF ou DKIM. Isso protege o seu domínio contra falsificação.",
    verification_help:
      'A maioria dos registadores tem uma secção de DNS ou Editor de Zona. Procure opções como "Adicionar Registo" ou "Gerir DNS". Selecione TXT como o tipo de registo.',
    mx_help:
      "Os registos MX indicam aos outros servidores de e-mail onde entregar o e-mail do seu domínio. O número de prioridade define a ordem pela qual os servidores são tentados, a começar pelos números mais baixos.",
    spf_help:
      "Registos SPF são registos TXT que especificam quais servidores de e-mail estão autorizados a enviar e-mail para o seu domínio. Apenas um registo SPF deve existir por domínio.",
    dkim_help:
      "O DKIM utiliza assinaturas criptográficas Ed25519. Cada e-mail enviado pelo Aster é assinado com uma chave privada, e os servidores recetores verificam a assinatura com esta chave pública no seu DNS.",
    dmarc_help:
      'O DMARC baseia-se no SPF e no DKIM para lhe dar controlo sobre a forma como os e-mails não autenticados são tratados. A política "quarantine" indica aos recetores que devem marcar e-mails suspeitos como spam.',
    host_required: "Introduza o host de {{label}}.",
    host_invalid_characters:
      "O nome do servidor {{label}} contém caracteres inválidos. Introduza apenas o nome de host, como mail.example.com.",
    host_private_address:
      "Introduza um servidor de e-mail público, não um endereço local ou privado. Utilize o nome de host público fornecido pelo seu fornecedor.",
    incoming_server_invalid:
      "Este não é um endereço de servidor válido. Introduza apenas o nome de host, como imap.example.com.",
    incoming_port_error: "Insira um número de porta entre 1 e 65535.",
    incoming_mail_server: "Servidor de e-mail de entrada",
    smtp_server: "Servidor SMTP",
    smtp_server_required: "Introduza o host do servidor SMTP.",
    smtp_server_invalid:
      "Este não é um servidor de envio válido. Introduza apenas o nome de host, como smtp.example.com.",
    smtp_private_address_error:
      "Introduza um servidor de e-mail público, não um endereço local ou privado. Utilize o nome de host público fornecido pelo seu fornecedor.",
    smtp_port_error: "Insira um número de porta entre 1 e 65535.",
    smtp_username_required: "Introduza o nome de utilizador SMTP.",
    smtp_password_required: "Introduza a palavra-passe SMTP.",
    label_color_invalid: "Esta cor não está disponível. Escolha uma da paleta.",
    smtp_test_failed:
      "O teste do servidor de envio falhou. Verifique o servidor, a porta e a palavra-passe abaixo.",
    deleted_emails_count: "{{count}} e-mail(s) eliminado(s)",
    edit_external_account_description:
      "Atualize as definições da sua conta externa. Para alterar as suas credenciais, introduza-as novamente.",
    add_external_account_description:
      "Ligue uma conta externa POP3 ou IMAP para importar e-mails.",
    account_info: "Informações da conta",
    incoming_mail: "E-mail de entrada",
    protocol: "Protocolo",
    server_host: "Host do servidor",
    port: "Porta",
    username: "Nome de utilizador",
    use_tls: "Usar TLS",
    outgoing_mail_smtp: "E-mail de saída (SMTP)",
    same_as_incoming: "Mesmo que o de entrada",
    smtp_server_host: "Host do servidor SMTP",
    smtp_username: "Nome de utilizador SMTP",
    smtp_password: "Palavra-passe SMTP",
    label: "Etiqueta",
    label_name: "Nome da etiqueta",
    label_color: "Cor da etiqueta",
    label_name_placeholder: "ex.: E-mail do trabalho",
    sync_settings: "Definições de sincronização",
    sync_frequency: "Frequência de sincronização",
    imap_folders: "Pastas IMAP",
    fetch_folders: "Obter pastas",
    msgs: "e-mails",
    new: "novo(s)",
    showing_folders: "A mostrar {{shown}} de {{total}} pastas",
    no_folders_found: "Nenhuma pasta encontrada.",
    advanced_settings: "Definições avançadas",
    tls_method: "Método TLS",
    connection_timeout: "Tempo limite de ligação (segundos)",
    import_existing_mail: "Importar e-mails existentes",
    import_existing_mail_off:
      "Só são trazidos os e-mails que chegarem depois de adicionar a conta.",
    import_existing_mail_on:
      "Os e-mails que já estão na conta também são importados.",
    test_connection: "Testar ligação",
    test_smtp: "Testar SMTP",
    syncing: "A sincronizar...",
    syncing_progress: "A sincronizar ({{processed}}/{{total}})",
    fetching_emails: "A obter e-mails...",
    sync_failed:
      "A sincronização não terminou. O Aster Mail tenta novamente de forma automática e o seu correio de ambos os lados está seguro.",
    not_synced: "Não sincronizado",
    sync_failed_detail:
      "A última sincronização em {{time}} não terminou. Tente novamente ou verifique a palavra-passe da conta.",
    external_accounts: "Contas externas",
    external_accounts_description:
      "Ligue contas de e-mail externas para importar e enviar e-mails de outros fornecedores.",
    add_account: "Adicionar conta",
    remove_account: "Remover conta",
    no_external_accounts: "Nenhuma conta externa",
    no_external_accounts_description:
      "Ligue uma conta de e-mail externa para importar e enviar e-mails de outros fornecedores",
    external_account_count: "{{count}} conta(s) externa(s)",
    external_account_health_summary: "Estado da sincronização",
    external_account_health_ok: "Em ordem",
    external_account_health_failing: "Com erros",
    external_account_health_reauth: "Requer início de sessão",
    email_count: "{{count}} e-mail(s)",
    purge_confirm_message:
      "Isso eliminará permanentemente todos os {{count}} e-mail(s) importados de {{email}}. Esta ação não pode ser desfeita.",
    this_account: "esta conta",
    storage_limit_reached: "Limite de armazenamento atingido",
    auto_forward_title: "Encaminhamento automático",
    forwarding_conditions_newer:
      "Esta regra utiliza filtros que esta versão da aplicação não suporta. Para alterar os filtros, recarregue ou atualize a aplicação.",
    forwarding_conditions_unreadable:
      "Não é possível ler estas condições, por isso esta regra não encaminha e-mails. Edite ou remova a regra.",
    forwarding_unreadable_badge: "Não encaminha",
    forwarding_addresses_changed:
      "Esta regra também encaminha para endereços que não são apresentados aqui. Recarregue a aplicação e edite novamente a regra.",
    forwarding_failed_badge: "Não entregue",
    forwarding_failed_encryption:
      "Exigir encriptação está ativado, mas {{ address }} não tem chave PGP, então as mensagens não são encaminhadas. Desative Exigir encriptação nas definições de encriptação ou adicione a chave pública do destinatário.",
    forwarding_failed_generic:
      "O último encaminhamento para {{ address }} falhou: {{ error }}",
    forwarding_failed_count: "Mensagens não encaminhadas: {{ count }}",
    forwarding_pending_verification: "Verificação pendente",
    resend_verification_email: "Reenviar e-mail de verificação",
    forwarding_awaiting_verification:
      "Introduza o código enviado para {{ addresses }} para iniciar o reencaminhamento.",
    forwarding_verification_sent:
      "E-mail de verificação enviado para {{ address }}. O encaminhamento começa após a confirmação.",
    forwarding_verification_resent:
      "E-mail de verificação reenviado para {{ address }}",
    forwarding_confirmed_success:
      "Destino verificado. O encaminhamento já está ativo.",
    forwarding_confirmed_failed:
      "Esse link de verificação é inválido ou expirou. Envie um novo a partir da regra.",
    forwarding_enter_code: "Código de confirmação para {{ address }}",
    forwarding_code_placeholder: "Código de 8 dígitos",
    forwarding_confirm_code: "Confirmar",
    forwarding_resend_code: "Reenviar código",
    forwarding_code_confirmed:
      "{{ address }} está confirmado. O reencaminhamento para este endereço está ativo.",
    forwarding_code_invalid:
      "Esse código está incorreto. Verifique o e-mail de confirmação e tente novamente.",
    forwarding_code_expired:
      "Este código expirou. Reenvie o e-mail de confirmação para obter um novo código.",
    forwarding_code_attempts_exhausted:
      "Demasiados códigos incorretos. Reenvie o e-mail de confirmação para obter um novo código.",
    forwarding_send_failed:
      "Não foi possível enviar o e-mail de confirmação para {{ address }}. Reenvie-o para tentar novamente.",
    forwarding_send_rejected:
      "O servidor de e-mail de {{ address }} recusou o e-mail de confirmação. Verifique o endereço e reenvie-o.",
    auto_forward_description:
      "Encaminhe automaticamente e-mails recebidos para outros endereços com base em condições. Os servidores do Aster verificam os e-mails recebidos quando chegam, e as condições podem incluir o texto da mensagem e os detalhes dos anexos. Esta verificação não armazena nem regista o conteúdo dos seus e-mails e não consegue ler o conteúdo de e-mails encriptados de ponta a ponta.",
    add_rule: "Adicionar regra",
    edit_forwarding_rule: "Editar regra de encaminhamento",
    create_forwarding_rule: "Criar regra de encaminhamento",
    no_forwarding_rules: "Nenhuma regra de encaminhamento",
    create_rule_description:
      "Crie uma regra para encaminhar automaticamente os seus e-mails para outros endereços",
    try_different_search: "Tente um termo de pesquisa diferente",
    allowlist_title: "Lista de permitidos",
    allowlist_description:
      "E-mails de remetentes permitidos nunca serão marcados como spam.",
    add_to_allowlist: "Adicionar à lista de permitidos",
    entire_domain: "Domínio inteiro",
    unreadable_entry_title: "Entrada ilegível",
    unreadable_entry_hint:
      "Este dispositivo não consegue ler esta entrada. Continua a aplicar-se até a eliminar.",
    unreadable_entries_notice:
      "Algumas entradas não podem ser lidas neste dispositivo, por isso não são mostradas aqui.",
    external_accounts_limit_reached:
      "Pode ligar até {{count}} contas. Para adicionar outra, remova primeiro uma delas.",
    ext_v2_smtp_verify_failed:
      "O servidor SMTP recusou o início de sessão. Verifique o servidor, a porta, o nome de utilizador e a palavra-passe e tente novamente.",
    ext_v2_send_only_credentials_invalid:
      "Alguns dados de envio não são válidos. Verifique cada campo e tente novamente.",
    ext_v2_mode_invalid: "Este tipo de conta não é suportado.",
    ext_v2_mode_unavailable:
      "Este tipo de conta não está disponível para a sua conta.",
    ext_v2_from_not_verified:
      "Só pode enviar a partir desta conta com o respetivo endereço verificado.",
    ext_v2_account_paused_send:
      "Esta conta está em pausa, por isso não pode enviar a partir dela. Para a retomar, mude para um plano superior ou remova outra conta.",
    ext_v2_account_changed:
      "Esta conta foi alterada enquanto a editava. Recarregue a página e tente novamente.",
    ext_v2_test_throttled:
      "Demasiados testes de ligação. Aguarde alguns minutos e tente novamente.",
    ext_v2_send_only_limit_reached:
      "Atingiu o limite de contas só de envio do seu plano.",
    ext_v2_sync_limit_reached:
      "Atingiu o limite de contas sincronizadas do seu plano.",
    ext_v2_protocol_tooltip_smtp: "Envia através do servidor SMTP da conta",
    ext_v2_send_only_badge: "Só envio",
    ext_v2_send_only_tooltip:
      "O Aster Mail envia a partir deste endereço, mas não obtém o respetivo correio.",
    ext_v2_plan_paused_badge: "Em pausa",
    ext_v2_plan_paused_tooltip:
      "Esta conta excede o limite do seu plano, por isso está em pausa. Para a retomar, mude para um plano superior.",
    ext_v2_sync_limit_footer:
      "Atingiu o limite de contas sincronizadas. Ainda pode adicionar contas só de envio.",
    ext_v2_send_only_limit_footer:
      "Atingiu o limite de contas só de envio. Ainda pode adicionar contas sincronizadas.",
    ext_v2_mode_chooser_title: "Adicionar uma conta",
    ext_v2_mode_chooser_description:
      "Escolha como o Aster Mail funciona com esta conta.",
    ext_v2_mode_sync_title: "Sincronizar correio",
    ext_v2_mode_sync_description:
      "O Aster Mail obtém o correio da conta e pode enviar a partir dela.",
    ext_v2_mode_send_only_title: "Só envio",
    ext_v2_mode_send_only_description:
      "Envie a partir do endereço através do respetivo servidor SMTP. O Aster Mail nunca obtém o correio dessa conta.",
    ext_v2_upgrade_badge: "Mudar de plano",
    ext_v2_send_only_add_title: "Adicionar uma conta só de envio",
    ext_v2_send_only_edit_title: "Editar conta só de envio",
    ext_v2_send_only_description:
      "Introduza os dados SMTP do seu fornecedor de email. O Aster Mail encripta a sua palavra-passe e nunca obtém correio desta conta.",
    ext_v2_from_address: "Endereço do remetente",
    ext_v2_from_name: "Nome a apresentar",
    ext_v2_send_only_verify_note:
      "Ao guardar, o Aster Mail inicia sessão no servidor SMTP para verificar estes dados.",
    ext_v2_send_only_verifying: "A verificar...",
    ext_v2_field_host_invalid: "Introduza um nome de servidor SMTP válido.",
    ext_v2_field_port_invalid: "Utilize a porta 465, 587 ou 2525.",
    ext_v2_field_username_invalid: "Introduza um nome de utilizador válido.",
    ext_v2_field_password_invalid: "Introduza uma palavra-passe válida.",
    ext_v2_field_from_address_invalid: "Introduza um endereço de email válido.",
    ext_v2_field_from_name_invalid:
      "O nome a apresentar tem de caber numa linha e ter, no máximo, 128 caracteres.",
    ext_v2_usage_send_only_accounts: "Contas só de envio",
    ext_v2_oauth_limit_reason:
      "Atingiu o limite de contas externas do seu plano.",
    ext_v2_upgrade_send_only_note:
      "Mude para um plano superior para adicionar mais contas só de envio.",
    ext_v2_plan_free_import: "1, só importação",
    ext_v2_plan_tip_external_accounts:
      "Traga para o Aster Mail o correio das suas outras contas através de IMAP ou POP3. No plano Free, o Aster Mail importa o correio de uma conta num só sentido.",
    ext_v2_plan_f_send_only_accounts: "Contas só de envio",
    ext_v2_plan_tip_send_only_accounts:
      "Envie a partir de outro endereço através do respetivo servidor SMTP. O Aster Mail nunca obtém correio destas contas.",
    ext_v2_plan_f_two_way_sync: "Sincronização bidirecional",
    ext_v2_plan_tip_two_way_sync:
      "Quando lê, marca com estrela, move ou elimina correio no Aster Mail, a mesma alteração acontece na outra conta.",
    ext_v2_plan_f_instant_sync: "Sincronização instantânea",
    ext_v2_plan_tip_instant_sync:
      "O correio novo das suas outras contas chega assim que é entregue, e não segundo um horário.",
    ext_v2_plan_f_source_cleanup: "Eliminar na origem",
    ext_v2_plan_tip_source_cleanup:
      "Quando o correio já está seguro no Aster Mail, as cópias mais antigas são removidas da outra conta.",
    ext_v2_plan_f_catch_all_send:
      "Enviar a partir de qualquer endereço catch-all",
    ext_v2_plan_tip_catch_all_send:
      "Envie e responda a partir de qualquer endereço de um domínio personalizado com catch-all ativado.",
    ext_v2_plan_f_custom_domain_primary:
      "Domínio personalizado como endereço principal",
    ext_v2_plan_tip_custom_domain_primary:
      "Torne um endereço do seu domínio o endereço principal da sua conta.",
    ext_v2_plan_feat_external_accounts:
      "{{value}} contas externas com sincronização bidirecional",
    ext_v2_plan_desc_external_accounts:
      "Sincronização bidirecional, entrega instantânea e limpeza do correio antigo na origem",
    ext_v2_plan_synced_accounts_suffix:
      "contas externas com sincronização bidirecional",
    ext_v2_rule_field_source: "Recebido através de",
    ext_v2_rule_source_aster: "Endereço Aster",
    ext_v2_notify_sources_title: "Origens",
    ext_v2_notify_sources_description:
      "Escolha as origens que o notificam sobre novo correio.",
    ext_v2_notify_source_all: "Todo o novo correio",
    ext_v2_notify_source_none: "Nenhum",
    ext_v2_notify_source_save_failed:
      "A definição de notificações não foi guardada. Tente novamente.",
    ext_v2_source_removed: "Origem removida",
    ext_v2_source_device: "Importação do dispositivo",
    ext_v2_source_forwarding: "Correio reencaminhado",
    ext_v2_protocol_tooltip_oauth:
      "Ligada ao iniciar sessão no seu fornecedor. O Aster Mail nunca vê a sua palavra-passe.",
    ext_v2_all_limits_footer:
      "Atingiu o limite de contas sincronizadas e só de envio. Para adicionar outra, remova uma ou mude para um plano superior.",
    ext_v2_usage_synced_accounts: "Contas sincronizadas",
    ext_v2_usage_over_limit_note:
      "As contas acima do limite do seu plano estão em pausa. Para as retomar, mude para um plano superior ou remova uma conta.",
    ext_v2_label_description:
      "O Aster Mail adiciona esta etiqueta ao correio desta conta.",
    ext_v2_folders_inbox_note:
      "A caixa de entrada é sempre sincronizada. Escolha outras pastas que pretende sincronizar.",
    ext_v2_tls_description: "Encripte a ligação ao servidor.",
    ext_v2_smtp_same_description:
      "Inicie sessão no servidor de saída com o nome de utilizador e a palavra-passe do correio de entrada.",
    ext_v2_folders_selected: "{{selected}} de {{total}} selecionadas",
    ext_v2_sync_frequency_description:
      "Com que frequência o Aster Mail verifica correio novo nesta conta.",
    ext_v2_advanced_description:
      "Método de encriptação e tempo limite da ligação.",
    ext_v2_tls_method_description: "Como a ligação ao servidor é encriptada.",
    ext_v2_timeout_description:
      "Segundos de espera pelo servidor antes de a ligação falhar.",
    ext_v2_two_way_needs_imap:
      "A sincronização bidirecional só funciona com contas IMAP e contas ligadas através de início de sessão.",
    ext_v2_two_way_unverified:
      "Para ativar a sincronização bidirecional, teste primeiro a ligação a esta conta.",
    ext_v2_two_way_needs_folders:
      "Para ativar a sincronização bidirecional, escolha primeiro as pastas a sincronizar.",
    ext_v2_cleanup_needs_two_way:
      "Para limpar o correio no servidor, ative primeiro a sincronização bidirecional.",
    ext_v2_two_way_title: "Sincronização bidirecional",
    ext_v2_two_way_label: "Enviar as alterações de volta para esta conta",
    ext_v2_two_way_description:
      "Quando lê, sinaliza, move ou elimina correio no Aster, a mesma alteração acontece em {{email}}.",
    ext_v2_two_way_on: "A sincronização bidirecional está ativada.",
    ext_v2_two_way_off: "A sincronização bidirecional está desativada.",
    ext_v2_two_way_confirm_title: "Ativar a sincronização bidirecional?",
    ext_v2_two_way_confirm_message:
      "Quando lê, assinala, move ou elimina e-mails no Aster, a mesma alteração acontece em {{email}}. As mensagens que elimina no Aster também vão para o lixo em {{email}}.",
    ext_v2_two_way_confirm_action: "Ativar",
    ext_v2_two_way_matching:
      "O Aster está a associar o correio existente a {{email}}. {{count}} mensagens associadas até agora.",
    ext_v2_two_way_pending:
      "{{count}} alterações estão a aguardar sincronização.",
    ext_v2_two_way_failing:
      "{{count}} alterações não chegaram a {{email}}. O Aster tenta novamente de forma automática.",
    ext_v2_two_way_up_to_date: "Todas as alterações estão sincronizadas.",
    ext_v2_two_way_paused_no_trash:
      "A sincronização bidirecional está em pausa porque o Aster não encontra uma pasta Lixo em {{email}}.",
    ext_v2_cleanup_title: "Limpeza do servidor",
    ext_v2_cleanup_description:
      "Move o correio mais antigo para o Lixo em {{email}} depois de o Aster o guardar. O correio sinalizado fica onde está.",
    ext_v2_cleanup_label: "Mover correio para o Lixo após",
    ext_v2_cleanup_never: "Nunca",
    ext_v2_cleanup_days: "{{count}} dias",
    ext_v2_cleanup_review_title: "Rever a primeira limpeza",
    ext_v2_cleanup_review_description:
      "Antes de o Aster mover alguma coisa, verifique o que a primeira limpeza inclui.",
    ext_v2_cleanup_preview: "Rever",
    ext_v2_cleanup_summary_count:
      "{{count}} mensagens serão movidas para o Lixo em {{email}}.",
    ext_v2_cleanup_summary_none:
      "Ainda não há mensagens antigas o suficiente para mover. A limpeza é executada quando houver.",
    ext_v2_cleanup_summary_oldest: "Mensagem mais antiga: {{date}}",
    ext_v2_cleanup_summary_folders: "Pastas: {{folders}}",
    ext_v2_cleanup_skipped_flagged:
      "{{count}} mensagens sinalizadas ficam onde estão.",
    ext_v2_cleanup_skipped_no_id:
      "{{count}} mensagens ficam onde estão porque o Aster não as consegue associar com fiabilidade.",
    ext_v2_cleanup_confirm: "Ativar limpeza",
    ext_v2_cleanup_active:
      "O correio com mais de {{count}} dias é movido para o Lixo em {{email}} depois de o Aster o guardar.",
    ext_v2_cleanup_confirmed: "A limpeza do servidor está ativada.",
    ext_v2_cleanup_saved: "Definição de limpeza guardada.",
    ext_v2_cleanup_paused_plan:
      "A limpeza está em pausa porque o seu plano não a inclui.",
    ext_v2_cleanup_paused_no_trash:
      "A limpeza está em pausa porque o Aster não encontra uma pasta Lixo em {{email}}.",
    ext_v2_cleanup_history: "Histórico de limpezas",
    ext_v2_cleanup_history_empty: "Ainda não foi executada nenhuma limpeza.",
    ext_v2_cleanup_run_moved: "{{moved}} de {{eligible}} mensagens movidas",
    ext_v2_cleanup_run_skipped: "{{count}} ignoradas",
    ext_v2_cleanup_run_in_progress: "Em curso",
    ext_v2_forwarding_title: "Endereço de reencaminhamento",
    ext_v2_forwarding_description:
      "Receba correio de {{email}} sem partilhar a palavra-passe da conta. O correio enviado para este endereço recebe a etiqueta {{label}}.",
    ext_v2_forwarding_step_copy: "Copie o endereço acima.",
    ext_v2_forwarding_step_add:
      "Nas definições de {{email}}, reencaminhe o correio para este endereço.",
    ext_v2_forwarding_step_confirm:
      "Se {{email}} enviar uma mensagem de confirmação, esta chega ao Aster com a etiqueta {{label}}.",
    ext_v2_forwarding_create: "Criar endereço",
    ext_v2_forwarding_created: "Endereço de reencaminhamento criado.",
    ext_v2_forwarding_last_received: "Última mensagem recebida: {{date}}",
    ext_v2_forwarding_never_received: "Ainda não foi recebido correio",
    ext_v2_forwarding_hidden:
      "Este endereço não pode ser mostrado neste dispositivo. Substitua-o para obter um novo.",
    ext_v2_forwarding_replace: "Substituir",
    ext_v2_forwarding_replace_title:
      "Substituir o endereço de reencaminhamento?",
    ext_v2_forwarding_replace_message:
      "O Aster cria um novo endereço e deixa de aceitar correio no antigo. Depois, atualize a definição de reencaminhamento em {{email}}.",
    ext_v2_forwarding_replaced: "Endereço de reencaminhamento substituído.",
    ext_v2_forwarding_remove: "Remover",
    ext_v2_forwarding_remove_title: "Remover o endereço de reencaminhamento?",
    ext_v2_forwarding_remove_message:
      "O Aster deixa de aceitar correio neste endereço. O correio que já recebeu fica no Aster.",
    ext_v2_forwarding_removed: "Endereço de reencaminhamento removido.",
    ext_v2_forwarding_limit:
      "Atingiu o limite de endereços de reencaminhamento do seu plano.",
    no_allowed_senders: "Nenhum remetente permitido",
    add_senders_allowlist_hint:
      "Adicione remetentes ou domínios para garantir que os e-mails deles chegam sempre à sua caixa de entrada",
    allowed_senders_count: "{{count}} remetente(s) permitido(s)",
    added_on_date: "Adicionado em {{date}}",
    enter_domain_placeholder: "Introduza o domínio (ex.: empresa.pt)",
    enter_email_placeholder: "Introduza o endereço de e-mail...",
    remove_count: "Remover ({{count}})",
    select_import_source: "Selecione de onde vêm os seus e-mails",
    back_to_providers: "← Voltar aos fornecedores",
    drop_files_here: "Largue os ficheiros aqui",
    drag_drop_files: "Arraste e largue os seus ficheiros aqui",
    supported_import_formats: "Suporta ficheiros MBOX, EML, CSV e PST",
    import_file_attachments_note:
      "Nos planos pagos, as importações de ficheiros trazem as suas mensagens com os anexos. No plano gratuito, trazem as suas mensagens sem anexos.",
    browse_files: "Procurar ficheiros",
    importing_emails_progress: "A importar e-mails...",
    emails_of_total: "{{current}} de {{total}} e-mails",
    cancel_import: "Cancelar importação",
    emails_imported_count: "{{count}} e-mails importados",
    emails_imported_count_one: "{{count}} e-mail importado",
    duplicates_skipped: "{{count}} duplicados ignorados",
    duplicates_skipped_one: "{{count}} duplicado ignorado",
    import_attachments_filled:
      "Anexos adicionados a {{count}} mensagens importadas anteriormente",
    import_attachments_filled_one:
      "Anexos adicionados a {{count}} mensagem importada anteriormente",
    import_attachment_daily_limit:
      "Atingiu o limite diário de anexos importados, por isso algumas mensagens chegaram sem eles. Para os adicionar, importe o mesmo ficheiro novamente amanhã.",
    import_review_attachments_free:
      "{{count}} mensagens têm anexos. No plano gratuito, estas mensagens chegam sem os anexos. Para os manter, atualize o plano antes de importar.",
    import_review_attachments_free_one:
      "{{count}} mensagem tem anexos. No plano gratuito, chega sem os anexos. Para os manter, atualize o plano antes de importar.",
    import_attachments_skipped_free:
      "{{count}} mensagens chegaram sem os anexos porque as importações de ficheiros no plano gratuito não incluem anexos. Para os adicionar, atualize o plano e importe novamente os mesmos ficheiros. As suas mensagens não são duplicadas.",
    import_attachments_skipped_free_one:
      "{{count}} mensagem chegou sem os anexos porque as importações de ficheiros no plano gratuito não incluem anexos. Para os adicionar, atualize o plano e importe novamente os mesmos ficheiros. As suas mensagens não são duplicadas.",
    import_attachments_skipped_retry:
      "{{count}} mensagens chegaram sem os anexos. Para os adicionar, importe novamente os mesmos ficheiros mais tarde. As suas mensagens não são duplicadas.",
    import_attachments_skipped_retry_one:
      "{{count}} mensagem chegou sem os anexos. Para os adicionar, importe novamente os mesmos ficheiros mais tarde. As suas mensagens não são duplicadas.",
    import_review_ready: "{{count}} emails estão prontos para importar.",
    import_review_ready_one: "{{count}} email está pronto para importar.",
    import_review_trash_found:
      "{{count}} deles estavam no lixo da sua conta antiga. Escolha onde colocá-los.",
    import_review_trash_found_one:
      "{{count}} deles estava no lixo da sua conta antiga. Escolha onde colocá-lo.",
    import_review_trash_label: "Mensagens do lixo",
    import_trash_mode_archive: "Mover para o arquivo",
    import_trash_mode_archive_hint:
      "Mantém-nos fora da caixa de entrada sem os eliminar.",
    import_trash_mode_trash: "Manter no lixo",
    import_trash_mode_trash_hint:
      "O Aster elimina permanentemente as mensagens no lixo após 30 dias.",
    import_trash_mode_skip: "Não importar",
    import_trash_mode_skip_hint: "Deixa-os fora desta importação.",
    import_review_spam_note:
      "{{count}} emails de spam vão para a sua pasta de spam.",
    import_review_spam_note_one:
      "{{count}} email de spam vai para a sua pasta de spam.",
    import_review_start: "Iniciar importação",
    import_trash_archived:
      "{{count}} emails do seu lixo antigo estão no arquivo",
    import_trash_archived_one:
      "{{count}} email do seu lixo antigo está no arquivo",
    import_trash_kept:
      "{{count}} emails estão no lixo e são eliminados permanentemente após 30 dias",
    import_trash_kept_one:
      "{{count}} email está no lixo e é eliminado permanentemente após 30 dias",
    import_trash_skipped: "{{count}} emails do seu lixo antigo ignorados",
    import_trash_skipped_one: "{{count}} email do seu lixo antigo ignorado",
    import_drafts_chats_skipped: "{{count}} rascunhos e chats ignorados",
    import_drafts_chats_skipped_one: "{{count}} rascunho ou chat ignorado",
    import_invalid_skipped:
      "{{count}} mensagens sem remetente ou conteúdo ignoradas",
    import_invalid_skipped_one:
      "{{count}} mensagem sem remetente ou conteúdo ignorada",
    import_too_large_skipped:
      "{{count}} e-mails excedem o limite de {{limit}} MB e não foram importados",
    import_too_large_skipped_one:
      "{{count}} e-mail excede o limite de {{limit}} MB e não foi importado",
    import_folder_hint:
      "Não encontra alguns e-mails? Verifique as pastas Spam e Enviados - os e-mails importados podem ser organizados nelas com base no conteúdo.",
    n_failed_count: "{{count}} com falha",
    import_failure_read_failed: "{{count}} não puderam ser lidos do ficheiro",
    import_failure_prepare_failed:
      "{{count}} não puderam ser preparados para importação",
    import_failure_server_rejected: "{{count}} não foram aceites pelo servidor",
    import_failure_upload_failed:
      "{{count}} não puderam ser enviados. Verifique a sua ligação.",
    import_reason_too_large: "Demasiado grande para importar",
    import_reason_unreadable_encoding:
      "Não foi possível ler a codificação do texto",
    import_reason_missing_sender: "Sem endereço do remetente",
    import_reason_empty_message: "Sem assunto, corpo ou anexos",
    import_reason_unsupported_file: "Não é um ficheiro de email",
    import_reason_unrecognized_format: "Formato de ficheiro não reconhecido",
    import_reason_no_messages: "Nenhuma mensagem encontrada no ficheiro",
    import_reason_parse_failed: "Não foi possível ler como email",
    import_reason_read_failed: "Não foi possível abrir o ficheiro",
    import_reason_duplicate: "Já está na tua caixa de correio",
    import_reason_draft_skipped: "Rascunho ou chat, não importado",
    import_reason_trash_skipped: "No lixo, não importado",
    import_reason_encryption_failed: "Não foi possível encriptar",
    import_reason_upload_failed: "Falha no carregamento",
    import_reason_server_rejected: "Rejeitado pelo servidor",
    import_reason_unconfirmed:
      "Carregamento não confirmado. Importa o ficheiro novamente.",
    import_reason_storage_full: "O teu armazenamento está cheio",
    import_reason_cancelled: "Importação cancelada",
    import_skipped_list_title: "Não importados ({{count}})",
    import_download_report: "Transferir lista",
    import_report_file: "Ficheiro",
    import_report_message: "Mensagem",
    import_report_reason: "Motivo",
    import_report_message_number: "Mensagem {{number}}",
    import_retry_failed: "Tentar novamente os que falharam",
    import_folders_skipped:
      "Não foi possível criar {{count}} pasta, então as mensagens dela estão na sua caixa de entrada.",
    import_folders_skipped_one:
      "Não foi possível criar {{count}} pasta, então as mensagens dela estão na sua caixa de entrada.",
    import_folders_skipped_other:
      "Não foi possível criar {{count}} pastas, então as mensagens delas estão na sua caixa de entrada.",
    import_folders_skipped_plural:
      "Não foi possível criar {{count}} pastas, então as mensagens delas estão na sua caixa de entrada.",
    import_labels_created: "{{count}} etiquetas criadas",
    import_labels_created_one: "{{count}} etiqueta criada",
    import_labels_skipped:
      "Não foi possível criar {{count}} etiquetas, então as mensagens delas são importadas sem elas.",
    import_labels_skipped_one:
      "Não foi possível criar {{count}} etiqueta, então as mensagens dela são importadas sem ela.",
    storage_quota_reached:
      "O seu armazenamento está cheio. Para ter espaço para mais importações, atualize o plano ou elimine alguns e-mails.",
    no_emails_in_file:
      "Nenhum e-mail encontrado nos ficheiros selecionados. Verifique se cada ficheiro está num formato compatível (MBOX, EML, CSV ou PST).",
    import_failed:
      "A importação não terminou. Tente novamente. Os seus dados existentes não foram alterados.",
    failed_to_parse_file:
      "Não foi possível ler este ficheiro. Experimente outro ficheiro.",
    plan_storage_value: "{{value}} de armazenamento",
    plan_aliases_count: "{{count}} aliases",
    plan_domains_count: "{{count}} domínio(s)",
    forwarding_rules_count: "{{count}} regra(s) de encaminhamento",
    keeps_copy: "Mantém cópia",
    vacation_reply_title: "Resposta automática",
    vacation_reply_description:
      "Configure uma resposta automática para os e-mails recebidos quando estiver ausente. Utiliza apenas metadados do remetente e do destinatário e não acede ao conteúdo do e-mail.",
    vacation_reply_subject: "Assunto",
    vacation_reply_body: "Mensagem",
    vacation_reply_start_date: "Data de início",
    vacation_reply_end_date: "Data de término",
    vacation_reply_external_only: "Responder apenas a remetentes externos",
    vacation_reply_enabled: "Resposta automática ativa",
    vacation_reply_starts_on: "A resposta automática começa a {{date}}",
    vacation_reply_ended_on: "A resposta automática terminou a {{date}}",
    vacation_reply_disabled: "Resposta automática pausada",
    vacation_reply_save: "Guardar",
    vacation_reply_delete: "Eliminar",
    vacation_reply_delete_title: "Eliminar a resposta de férias?",
    vacation_reply_delete_message:
      "A resposta de férias e a programação dela são removidas.",
    delete_forwarding_rule_title: "Remover a regra de encaminhamento?",
    delete_forwarding_rule_message:
      "As mensagens que correspondem a esta regra deixam de ser encaminhadas.",
    vacation_reply_empty: "Nenhuma resposta automática configurada",
    vacation_reply_saved: "Resposta automática guardada",
    vacation_reply_deleted: "Resposta automática eliminada",
    vacation_reply_toggled_on: "Resposta automática ativada",
    vacation_reply_toggled_off: "Resposta automática desativada",
    blocked_senders_title: "Remetentes bloqueados",
    blocked_senders_description:
      "E-mails de remetentes bloqueados são filtrados automaticamente da sua caixa de entrada.",
    no_blocked_senders: "Nenhum remetente bloqueado",
    block_senders_hint:
      "Bloqueie remetentes no menu de perfil para filtrar os e-mails deles da sua caixa de entrada",
    blocked_senders_count: "{{count}} remetente(s) bloqueado(s)",
    blocked_date: "Bloqueado em {{date}}",
    block_dialog_title_sender: "Bloquear {{sender}}?",
    block_dialog_title_domain: "Bloquear {{domain}}?",
    block_mode_block: "Bloquear completamente",
    block_mode_block_description:
      "As mensagens deste remetente não são entregues. Não aparecem em nenhuma pasta, nem mesmo em Spam.",
    block_mode_spam: "Enviar para Spam",
    block_mode_spam_description:
      "As mensagens deste remetente vão para a sua pasta Spam.",
    block_move_existing:
      "Mover também para o Lixo as mensagens existentes deste remetente",
    block_move_existing_count:
      "Mover também para o Lixo {{count}} mensagens existentes deste remetente",
    block_move_existing_count_one:
      "Mover também para o Lixo {{count}} mensagem existente deste remetente",
    block_restore_hint_days:
      "Pode restaurá-las a partir do Lixo durante {{count}} dias.",
    block_restore_hint_days_one:
      "Pode restaurá-las a partir do Lixo durante {{count}} dia.",
    block_restore_hint: "Pode restaurá-las a partir do Lixo.",
    block_also_report: "Denunciar também como spam",
    blocked_senders_mode_description:
      "O correio de remetentes e domínios bloqueados não lhe é entregue, ou vai para Spam, consoante a opção que escolher para cada um. Bloquear um domínio também bloqueia os seus subdomínios.",
    block_default_mode: "Predefinição para novos bloqueios",
    blocked_mode_block_label: "Bloqueado completamente",
    blocked_mode_spam_label: "Enviado para Spam",
    block_mode_label: "Opção de bloqueio",
    unblock_new_mail_only: "Desbloquear afeta apenas o correio novo.",
    block_moved_to_trash: "{{count}} mensagens movidas para o Lixo",
    block_moved_to_trash_one: "{{count}} mensagem movida para o Lixo",
    block_move_partial:
      "Não foi possível mover algumas mensagens existentes para o Lixo. Tente novamente mais tarde.",
    block_system_sender_refused:
      "Não pode bloquear as mensagens de sistema da Aster.",
    block_mode_updated: "Opção de bloqueio atualizada",
    snooze_description:
      "Adie subscrições indesejadas. O Aster filtra automaticamente os remetentes adiados da sua caixa de entrada.",
    active_count: "Ativos ({{count}})",
    snoozed_count: "Adiados ({{count}})",
    snooze_count: "Adiar ({{count}})",
    scan_inbox: "Verificar caixa de entrada",
    scanning_progress: "A verificar ({{processed}}/{{total}})",
    no_snoozed_senders: "Nenhum remetente adiado",
    no_subscriptions_detected: "Nenhuma subscrição detetada",
    delete_selected_subscriptions: "Eliminar ({{count}})",
    delete_subscriptions_title: "Eliminar {{count}} subscrições?",
    delete_subscriptions_title_one: "Eliminar {{count}} subscrição?",
    delete_subscriptions_body:
      "Não pode restaurar as entradas eliminadas. Se um remetente lhe enviar um email novamente, volta a aparecer nesta lista.",
    bulk_unsubscribe_pages_note:
      "Os remetentes que usam um site são listados a seguir, para que possa concluí-los um de cada vez.",
    bulk_unsubscribe_position: "{{current}} de {{total}}",
    bulk_unsubscribe_pages_title: "Concluir em cada site",
    bulk_unsubscribe_pages_body:
      "Estes remetentes não aceitam pedidos automáticos. Abra a página, cancele a subscrição lá e depois marque como concluído.",
    bulk_unsubscribe_mark_done: "Marcar como concluído",
    bulk_unsubscribe_summary_title: "Resultado do cancelamento",
    bulk_unsubscribe_summary_automatic: "Cancelados automaticamente",
    bulk_unsubscribe_summary_website: "Cancelados no site",
    bulk_unsubscribe_summary_skipped: "Ignorados",
    bulk_unsubscribe_summary_failed: "Não foi possível cancelar",
    bulk_unsubscribe_summary_note:
      "Os remetentes ignorados ou que não foi possível cancelar continuam na sua lista Ativas.",
    subscriptions_deleted: "{{count}} subscrições eliminadas",
    subscriptions_deleted_one: "{{count}} subscrição eliminada",
    delete_subscriptions_failed:
      "Não foi possível eliminar as subscrições selecionadas. Tente novamente.",
    snoozed_appear_here: "Os remetentes que adiar aparecem aqui",
    scan_inbox_description:
      "Para detetar newsletters e e-mails de marketing, clique em Verificar caixa de entrada",
    emails_count: "{{count}} e-mails",
    newsletter: "Boletim informativo",
    social: "Redes sociais",
    transactional: "Transacional",
    other: "Outro",
    email_signature_title: "Assinatura de e-mail",
    email_signature_description:
      "Crie e gira as suas assinaturas de e-mail. Todas as assinaturas são encriptadas ponto a ponto.",
    signature_mode: "Modo de assinatura",
    signature_off: "Desligado",
    signature_auto: "Automático",
    signature_manual: "Manual",
    signature_off_description:
      "As assinaturas não são adicionadas aos seus e-mails.",
    signature_auto_description:
      "A sua assinatura predefinida é adicionada automaticamente aos novos e-mails.",
    signature_manual_description:
      "Pode inserir uma assinatura manualmente ao escrever um e-mail.",
    your_signatures: "As suas assinaturas ({{count}})",
    add_signature: "Adicionar assinatura",
    signature_name: "Nome da assinatura",
    signature_name_placeholder: "ex.: Trabalho, Pessoal, Formal",
    signature_content: "Conteúdo da assinatura",
    signature_content_placeholder:
      "Com os melhores cumprimentos,\nO seu nome\nseu@email.com",
    signature_name_required: "Introduza um nome para esta assinatura.",
    signature_content_required: "Adicione conteúdo a esta assinatura.",
    signature_image_too_large:
      "Esta imagem é demasiado grande para a sua assinatura. Escolha uma imagem mais pequena.",
    signature_too_large:
      "A sua assinatura é demasiado grande para ser guardada. Remova uma imagem ou encurte o texto.",
    signature_image_invalid:
      "Só é possível adicionar imagens PNG, JPEG, GIF e WebP.",
    signature_image_failed:
      "Não foi possível adicionar essa imagem. Tente outro ficheiro.",
    signature_divider_limit:
      "Uma assinatura pode incluir até {{count}} divisores.",
    plain_text_hint:
      "Apenas texto simples. Use quebras de linha para formatação.",
    update_signature: "Atualizar assinatura",
    create_signature: "Criar assinatura",
    no_signatures_yet: "Nenhuma assinatura ainda",
    no_signatures_description:
      "Crie a sua primeira assinatura para personalizar os seus e-mails.",
    default_badge: "Predefinição",
    signature_placement: "Posição da assinatura",
    signature_placement_description:
      "Escolha onde a sua assinatura aparece nas respostas",
    below_quoted_text: "Abaixo do texto citado",
    below_quoted_description: "A assinatura aparece após a mensagem citada",
    above_quoted_text: "Acima do texto citado",
    above_quoted_description: "A assinatura aparece antes da mensagem citada",
    signature_other_addresses: "Todos os outros endereços",
    signature_used_for_other: "Utilizada em todos os outros endereços",
    signature_used_by: "Utilizada por {{addresses}}",
    signature_used_by_name: "Utilizada por {{name}}",
    signature_not_used: "Não é utilizada automaticamente",
    signature_default_help:
      "Para alterar isto, ative esta opção noutra assinatura",
    signature_primary_address: "Endereço principal",
    signature_address_off: "Desativado",
    signature_moves_from: "Passa de {{name}} para aqui quando guardar",
    signature_duplicate: "Duplicar",
    signature_copy_name: "{{name}} (cópia)",
    signature_stays_in_list:
      "A assinatura deste endereço continua na sua lista.",
    signatures_stay_with_addresses:
      "As assinaturas continuam nos mesmos endereços de email.",
    address_change_effect_alias_body_keeps_signatures:
      "As regras, os reencaminhamentos e os aliases inversos que configurou para este alias são removidos. O correio enviado para esse endereço continua a chegar, agora como o seu endereço principal.",
    signature_alias: "Aplicar a",
    signature_placement_inherit: "Usar definição global",
    signature_alias_conflict_error:
      "Outra assinatura já utiliza este alias. Escolha outro alias.",
    email_templates_title: "Modelos de e-mail",
    email_templates_description:
      "Crie e gira modelos de e-mail reutilizáveis. Todos os modelos são encriptados ponto a ponto.",
    your_templates: "Os seus modelos ({{count}})",
    add_template: "Adicionar modelo",
    template_name: "Nome do modelo",
    template_name_placeholder: "ex.: Pedido de reunião",
    category: "Categoria",
    category_placeholder: "ex.: Trabalho, Pessoal",
    template_content: "Conteúdo do modelo",
    template_content_placeholder:
      "Olá [Nome],\n\nGostaria de agendar uma reunião...\n\nCom os melhores cumprimentos",
    placeholders_hint:
      "Utilize marcadores como [Nome] e [Data] para personalizar cada e-mail.",
    update_template: "Atualizar modelo",
    create_template: "Criar modelo",
    no_templates_yet: "Nenhum modelo ainda",
    no_templates_description:
      "Crie o seu primeiro modelo para agilizar a redação de e-mails.",
    spam_filtering_title: "Filtro de spam",
    spam_filtering_description: "Configure como o spam é detetado e gerido.",
    spam_sensitivity: "Sensibilidade ao spam",
    auto_delete_spam_after: "Eliminar spam automaticamente após",
    auto_delete_trash_after: "Eliminar automaticamente do Lixo após",
    auto_delete_trash_description:
      "As mensagens são eliminadas permanentemente depois deste período, contado a partir do momento em que as move para o Lixo.",
    spam_delete_hint:
      "E-mails de spam mais antigos que isso serão eliminados permanentemente",
    save_changes: "Guardar alterações",
    spam_low: "Baixa",
    spam_low_description: "Apenas spam óbvio é filtrado",
    spam_medium: "Média",
    spam_medium_description: "Filtragem equilibrada",
    spam_high: "Alta",
    spam_high_description:
      "Filtragem agressiva, pode capturar alguns e-mails legítimos",
    retention_7_days: "7 dias",
    retention_14_days: "14 dias",
    retention_30_days: "30 dias",
    retention_60_days: "60 dias",
    retention_90_days: "90 dias",
    retention_days_count: "{{ days }} dias",
    retention_180_days: "180 dias",
    retention_365_days: "365 dias",
    retention_never: "Nunca (manter para sempre)",
    import_emails_title: "Importar e-mails",
    import_add_another: "Adicionar outra conta",
    import_choose_source: "Escolha uma origem",
    import_emails_description:
      "Traga os seus emails do Gmail, Outlook ou outros serviços de email. Os ficheiros que carrega são encriptados no seu dispositivo, e o correio de uma conta ligada é encriptado pelos servidores do Aster antes de ser guardado.",
    import_emails_button: "Importar e-mails",
    recent_imports: "Importações recentes",
    status_pending: "Pendente",
    status_in_progress: "Em curso",
    status_completed: "Concluído",
    status_failed: "Falhou",
    status_active_attention_tip:
      "O Aster não encontra alguns dos registos DNS deste domínio. Confirme que ainda existem e verifique-os novamente.",
    status_active_tip:
      "O seu domínio está configurado e pronto para enviar e receber correio.",
    status_pending_tip:
      "Pendente porque o Aster ainda não encontrou os seus registos DNS. Adicione-os no seu fornecedor de DNS e, em seguida, verifique-os.",
    status_verifying_tip:
      "O Aster está a verificar os seus registos DNS. Pode demorar alguns minutos depois de os adicionar.",
    status_dns_pending_tip:
      "Pendente porque alguns registos DNS estão em falta ou ainda não se propagaram. As alterações de DNS podem demorar até 48 horas.",
    status_suspended_tip:
      "Este domínio está suspenso. Contacte o suporte para o restaurar.",
    status_failed_tip:
      "O Aster não conseguiu verificar este domínio. Confirme que os seus registos DNS correspondem e verifique novamente.",
    status_cancelled: "Cancelado",
    status_interrupted: "Interrompida",
    import_interrupted_hint:
      "Para adicionar o resto, importe novamente o mesmo ficheiro. O Aster Mail ignora as mensagens que já estão na sua caixa de correio.",
    import_interrupted_error:
      "Esta importação parou antes de terminar. Para adicionar o resto, importe novamente o mesmo ficheiro. O Aster Mail ignora as mensagens que já estão na sua caixa de correio.",
    just_now: "Agora mesmo",
    source_import: "Importação {{source}}",
    imported_skipped: "{{imported}} importados{{skipped}}",
    export_import_settings_title: "Exportar e importar definições",
    export_import_settings_description:
      "Faça uma cópia de segurança das suas definições ou transfira-as para outra conta",
    export_settings: "Exportar definições",
    import_settings_button: "Importar definições",
    invalid_settings_format:
      "Este ficheiro não corresponde ao formato de definições esperado. Experimente outra exportação. As suas definições atuais não foram alteradas.",
    settings_imported: "Definições importadas",
    rule_name_optional: "Nome da regra (opcional)",
    rule_name_placeholder: "ex.: E-mails de trabalho, Backup de newsletter...",
    conditions: "Condições",
    value_placeholder: "Valor...",
    add_condition: "Adicionar condição",
    and_logic_hint:
      "Várias condições usam a lógica E, por isso todas têm de corresponder",
    forward_to: "Encaminhar para",
    email_address_input_placeholder: "Introduza o endereço de e-mail...",
    add_another_address: "Adicionar outro endereço",
    keep_copy_inbox: "Manter uma cópia na minha caixa de entrada",
    save_rule: "Guardar regra",
    all_emails_option: "Todos os e-mails",
    from_option: "De",
    to_option: "Para",
    subject_option: "Assunto",
    contains_option: "contém",
    equals_option: "é igual a",
    starts_with_option: "começa com",
    ends_with_option: "termina com",
    matches_regex_option: "corresponde ao regex",
    account_diagnostics: "Diagnóstico da conta",
    connection_status: "Estado da ligação",
    imap_label: "IMAP",
    smtp_label: "SMTP",
    last_checked: "Última verificação: {{time}}",
    error_details: "Detalhes do erro",
    consecutive_failures: "{{count}} falhas seguidas",
    server_capabilities: "Capacidades do servidor",
    tls_information: "Informações TLS",
    run_health_check: "Executar verificação de saúde",
    connection_failed:
      "Não foi possível ligar. Verifique as definições e tente novamente.",
    removed_forwarding_rule: 'Regra de encaminhamento "{{ name }}" removida',
    removed_forwarding_rules_count:
      "{{ count }} regras de encaminhamento removidas",
    removed_forwarding_rules_count_one:
      "{{ count }} regra de encaminhamento removida",
    customize_toolbar: "Personalizar barra de ferramentas",
    customize_toolbar_description:
      "Escolha quais ações aparecem na barra de ferramentas inferior.",
    toolbar_dots_hint:
      "O menu de três pontos sempre aparece com todas as opções.",
    toolbar_section_quick_actions: "Ações rápidas",
    toolbar_section_organize: "Organizar",
    haptic_feedback_title: "Feedback háptico",
    haptic_feedback_label: "Vibrar em ações importantes",
    swipe_actions: "Ações de deslizar",
    swipe_left: "Deslizar para a esquerda",
    swipe_right: "Deslizar para a direita",
    swipe_none: "Nenhuma",
    swipe_toggle_read: "Marcar como lido ou não lido",
    swipe_actions_description:
      "Escolha o que acontece ao deslizar para a esquerda ou direita nos e-mails.",
    badges_title: "Medalhas",
    badges_description: "Mostre as medalhas que conquistou.",
    badges_description_full:
      "As medalhas conquistadas na sua conta são mostradas no seu perfil e opcionalmente nos e-mails.",
    no_encryption_key: "Sem chave de encriptação",
    encryption_key_load_failed:
      "Não foi possível carregar a sua chave de encriptação. Verifique a sua ligação e tente novamente.",
    encryption_banner_title:
      "Apenas você pode desbloquear as suas chaves privadas",
    encryption_banner_you: "Você",
    encryption_banner_recipient: "Destinatário",
    storage_format_title: "Formato de armazenamento",
    storage_format_aster_server: "Servidor Aster",
    storage_format_decentralized_ipfs: "IPFS privado",
    storage_format_ipfs_confirm_title: "Mudar para armazenamento IPFS",
    choose_notification_events: "Escolha quais eventos acionam notificações",
    quiet_hours_schedule: "Horário",
    conversation_grouping: "Agrupamento de conversas",
    conversation_grouping_confirm_title:
      "Desativar o agrupamento de conversas?",
    show_message_size: "Mostrar tamanho da mensagem",
    relative_dates: "Datas relativas",
    relative_dates_description:
      "Mostrar Hoje e Ontem nas mensagens recentes em vez da data",
    info_relative_dates_title: "Datas relativas",
    info_relative_dates_description:
      "Quando está ativado, as mensagens de hoje e de ontem aparecem como Hoje e Ontem. Desative para mostrar sempre a data e a hora em que uma mensagem foi enviada ou recebida, na lista de mensagens, na mensagem e ao imprimir.",
    emoji_skin_tone: "Tom de pele dos emojis",
    emoji_skin_tone_description:
      "Tom de pele para emojis de pessoas e mãos nas reações e no seletor de emojis",
    info_emoji_skin_tone_title: "Tom de pele dos emojis",
    info_emoji_skin_tone_description:
      "Escolha o tom de pele para emojis de pessoas e mãos. A sua escolha aplica-se ao seletor de emojis e às reações que envia, e é sincronizada com todos os seus dispositivos. Os emojis sem tons de pele ficam iguais.",
    compose_from_selected_alias: "Compor a partir do alias selecionado",
    compose_from_selected_alias_description:
      "As novas mensagens usam como remetente o alias que tem aberto na barra lateral",
    info_compose_from_selected_alias_title:
      "Compor a partir do alias selecionado",
    info_compose_from_selected_alias_description:
      "Quando esta opção está ativada, uma nova mensagem que começa com um alias aberto na barra lateral é enviada a partir desse alias. As respostas, os reencaminhamentos e os rascunhos mantêm o respetivo remetente, e pode alterar o endereço De antes de enviar.",
    show_alias_indicators: "Mostrar indicadores de alias",
    show_alias_indicators_description:
      "Marcar mensagens que chegaram através de um dos seus aliases",
    auto_save_recipients: "Guardar destinatários recentes automaticamente",
    disable_recent_recipients_title: "Desativar destinatários recentes?",
    disable_and_clear: "Desativar e limpar dados",
    default_email_app: "Aplicação de e-mail predefinida",
    change_plan: "Alterar plano",
    change_plan_description:
      "Faça upgrade ou downgrade do plano, ou altere o intervalo de faturação",
    checkout_welcome: "Bem-vindo ao Aster. A sua subscrição está ativa.",
    grace_period_remaining:
      "Tem {{days}} dias para atualizar o seu método de pagamento antes do seu plano passar para o Gratuito.",
    update_payment_method: "Atualizar método de pagamento",
    payment_past_due_pay_body:
      "Pague a fatura em aberto para manter o {{plan}}. Pode pagar com qualquer cartão e o seu email não é afetado.",
    payment_past_due_pay_body_days:
      "Pague a fatura em aberto dentro de {{days}} dias para manter o {{plan}}. Depois disso, o seu plano passa para Free. Pode pagar com qualquer cartão e o seu email não é afetado.",
    currency: "Moeda",
    select_currency: "Selecionar moeda",
    switch_to_yearly: "Mudar para anual",
    switch_to_monthly: "Mudar para mensal",
    switch_billing_confirm: "Alterar ciclo de faturação",
    billing_switched: "Ciclo de faturação alterado",
    failed_switch_billing:
      "Não foi possível alterar o seu ciclo de faturação. Tente novamente. O seu ciclo atual continua ativo.",
    current_billing_interval: "Faturado {{interval}}",
    switching_billing: "A alterar...",
    billing_banner_title: "Obtenha mais com o Aster",
    billing_banner_cta: "Explorar opções",
    storage_addons: "Armazenamento adicional",
    per_month_short: "/mês",
    add_storage: "Adicionar armazenamento",
    popular: "Mais popular",
    best_value: "Melhor relação qualidade-preço",
    purchase_addon: "Comprar complemento",
    addon_purchased: "Complemento de armazenamento comprado.",
    cancel_addon: "Cancelar",
    addon_cancelled: "Complemento de armazenamento cancelado.",
    active_addons: "Os seus complementos ativos",
    no_active_addons: "Nenhum complemento de armazenamento ativo.",
    confirm_cancel_addon: "Cancelar complemento de armazenamento",
    addon_purchase_failed:
      "Não foi possível iniciar a compra do complemento. Tente novamente. A sua faturação não foi alterada.",
    addon_cancel_failed:
      "Não foi possível cancelar o seu complemento de armazenamento. Tente novamente. O seu complemento continua ativo.",
    addon_purchase_success: "A redirecionar para o checkout...",
    addon_checkout_opened: "Conclua a sua compra no novo separador.",
    plan_recommended: "Recomendado",
    plan_top_tier_title: "Está no plano mais alto",
    plan_top_tier_note:
      "{{plan}} inclui o maior armazenamento de todos os planos. Se precisar de mais espaço, pode adicionar armazenamento extra.",
    plan_add_storage_link: "Adicionar mais armazenamento",
    plan_current_title: "Está no {{plan}}",
    plan_current_note:
      "Usou {{percent}}% do seu armazenamento, por isso ainda tem espaço de sobra.",
    plan_storage_tight_note:
      "Usou {{percent}}% do seu armazenamento. {{plan}} oferece mais espaço.",
    per_year_short: "/ano",
    save_yearly: "Poupe {{amount}}",
    plan_most_popular: "Mais popular",
    plan_billed_monthly: "Faturação mensal",
    billing_monthly: "Mensal",
    billing_yearly: "Anual",
    subscribe: "Subscrever",
    free_plan_includes: "3 aliases, 1 domínio personalizado",
    upgrade_for_more:
      "Mude para um plano superior para ter mais armazenamento, aliases e funcionalidades",
    free_upgrade_title: "Faça mais com o {{plan}}",
    free_upgrade_price_note: "Os planos começam em {{price}} por mês.",
    upgrade_for_more_short: "Mude de plano para ter mais",
    plans_coming_soon: "As subscrições de planos estarão disponíveis em breve.",
    plan_f_storage: "{{value}} de armazenamento encriptado",
    plan_f_attachments: "Anexos de até {{value}}",
    plan_f_aliases: "{{value}} aliases de e-mail",
    plan_f_domains: "{{value}} domínios personalizados",
    plan_f_send_limit: "{{value}} e-mails diários",
    plan_f_templates: "{{value}} modelos de e-mail",
    plan_f_read_receipts: "Confirmações de leitura",
    plan_tip_attachments:
      "O tamanho total dos anexos de uma mensagem. Cada ficheiro pode ter até 50 MB.",
    plan_tip_signed_in_accounts:
      "Quantas contas Aster pode manter com sessão iniciada no mesmo dispositivo ao mesmo tempo. Cada conta mantém a sua própria subscrição; alternar entre elas pede a palavra-passe dessa conta.",
    plan_tip_send_limit:
      "Conta os endereços fora da Aster e é reposto todos os dias às 00:00 UTC. As contas novas começam com um limite inferior e atingem o limite completo na primeira semana.",
    plan_tip_ghost_aliases:
      "Envie e-mails a partir de um endereço aleatório para que os destinatários nunca o possam associar à sua identidade real.",
    plan_tip_smart_folders:
      "Organize automaticamente os e-mails em pastas com base em regras que define.",
    plan_tip_folder_lock:
      "Bloqueie pastas sensíveis atrás de uma palavra-passe separada para uma camada extra de segurança.",
    plan_tip_sender_pinning:
      "Associe um alias a remetentes específicos, para que apenas eles o possam contactar através dele.",
    plan_tip_alias_rules:
      "Bloqueie ou envie para o Lixo e-mails de cada alias com base no remetente ou no assunto.",
    plan_tip_reverse_alias:
      "Responda a qualquer e-mail sem revelar o seu endereço real.",
    plan_tip_alias_directory:
      "O correio enviado para qualquer.chave@{{domain}} cria automaticamente um novo alias.",
    plan_tip_instant_alias_delete:
      "Elimine aliases e faça expirar aliases fantasma de imediato. O Supernova dispensa a espera de 30 dias.",
    plan_tip_zero_knowledge:
      "Não podemos ler os seus e-mails armazenados, mesmo que sejamos obrigados. As suas chaves são encriptadas com a sua palavra-passe antes de serem armazenadas, por isso nunca as vemos sem encriptação.",
    plan_tip_tracker_protection:
      "Os píxeis de rastreio invisíveis são removidos antes de os e-mails chegarem à sua caixa de entrada.",
    plan_tip_key_rotation:
      "Renove automaticamente as suas chaves de encriptação em intervalos regulares para maior segurança.",
    plan_tip_imap_smtp:
      "Ligue o Apple Mail, o Thunderbird, o Outlook ou qualquer cliente IMAP. Funciona com a aplicação complementar Aster Bridge executada no seu dispositivo.",
    plan_tip_external_accounts:
      "Associe e sincronize e-mails de fornecedores externos, como o Gmail ou o Outlook, diretamente no Aster através de IMAP ou POP3.",
    plan_tip_carddav:
      "Sincronize os seus contactos com a aplicação Contactos no macOS e iOS, o DAVx5 no Android ou qualquer cliente CardDAV. Funciona com a aplicação complementar Aster Bridge executada no seu dispositivo.",
    plan_tip_alias_avatars:
      "Defina fotografias de perfil únicas para cada alias e endereço de domínio personalizado.",
    plan_f_custom_themes: "Temas personalizados",
    plan_f_smart_folders: "Pastas inteligentes",
    plan_f_imap_smtp: "Acesso IMAP e SMTP",
    plan_f_imap_smtp_bridge:
      "Acesso pela sua aplicação de e-mail (IMAP e SMTP) através do Aster Bridge",
    plan_f_bridge_hint:
      "Funciona através da aplicação complementar Aster Bridge no seu dispositivo.",
    plan_f_external_accounts: "Contas externas (IMAP e POP3)",
    plan_f_caldav: "Sincronização do calendário entre os seus dispositivos",
    plan_f_encrypted_exports: "Exportações encriptadas",
    plan_f_hardware_keys: "Chaves de segurança físicas",
    plan_f_api_access: "Acesso à API",
    plan_f_support_email: "Suporte por e-mail",
    plan_f_support_priority: "Suporte prioritário",
    plan_f_support_dedicated: "Suporte dedicado em direto",
    plan_f_ghost_aliases: "{{value}} aliases fantasma/mês",
    plan_f_signatures: "{{value}} assinaturas HTML",
    plan_f_unlimited_folders: "Pastas e etiquetas ilimitadas",
    plan_f_unlimited_filters: "Filtros personalizados ilimitados",
    plan_f_vacation_reply: "Resposta automática de férias",
    plan_f_catch_all: "Endereço de e-mail coringa",
    plan_f_auto_forwarding: "Encaminhamento automático",
    plan_f_subscription_manager: "Gestor de subscrições",
    plan_f_carddav_import: "Importação de contactos CardDAV",
    plan_f_contact_merge: "Assistente de fusão de contactos",
    plan_f_encrypted_export: "Exportação encriptada",
    plan_f_password_folders: "Pastas protegidas por palavra-passe",
    plan_f_custom_key_rotation:
      "Intervalos personalizados de rotação de chaves",
    plan_f_multi_accounts: "{{value}} multi-contas",
    feature_linked_accounts: "Contas vinculadas",
    plan_f_receipt_tracking: "Acompanhamento de recibos e entregas",
    plan_f_early_access: "Acesso antecipado a novas funcionalidades",
    plan_f_unlimited_contacts: "Contactos ilimitados",
    plan_f_unlimited_snoozed: "E-mails adiados ilimitados",
    plan_f_unlimited_scheduled: "Envios agendados ilimitados",
    plan_f_auto_delete_spam: "Eliminação automática de Spam e Lixo",
    plan_f_quiet_hours: "Horário silencioso",
    storage_approaching_title: "O armazenamento está a encher.",
    storage_approaching_description:
      "Usou mais de 75% do seu armazenamento. Para não ficar sem espaço, elimine alguns e-mails antigos ou mude para um plano superior.",
    storage_warning_title: "Está com pouco armazenamento.",
    storage_warning_description:
      "Usou mais de 90% do seu armazenamento. Para continuar a receber correio, elimine alguns e-mails ou mude para um plano superior.",
    storage_overview_description:
      "Veja o que está a ocupar o seu espaço e remova o que não precisa.",
    storage_promo_title: "Poupe no armazenamento extra",
    storage_promo_body:
      "Receba {{percent}}% de desconto nos primeiros {{months}} meses de armazenamento adicional.",
    storage_promo_body_singular:
      "Receba {{percent}}% de desconto no primeiro mês de armazenamento adicional.",
    storage_promo_note:
      "O desconto vale apenas para o seu primeiro complemento de armazenamento.",
    storage_select_option_first:
      "Para comprar mais armazenamento, selecione primeiro uma opção.",
    storage_promo_cta: "Ver complementos",
    storage_used_of_total: "{{used}} de {{total}} em uso",
    storage_hero_title: "Armazenamento do Aster",
    inbox_footer_legal: "Jurídico",
    inbox_footer_terms: "Termos",
    inbox_footer_privacy: "Privacidade",
    inbox_footer_other_device_activity:
      "Última atividade noutro dispositivo: {{time}}",
    inbox_footer_only_this_device: "Só este dispositivo tem sessão iniciada",
    storage_nudge_almost_title: "O armazenamento está quase cheio",
    storage_nudge_critical_title: "Está quase sem armazenamento",
    storage_nudge_full_title: "O seu armazenamento está cheio",
    storage_nudge_offer: "Obtenha mais {{size}} por {{price}} por mês",
    storage_nudge_offer_generic:
      "Atualize o seu plano para obter mais armazenamento",
    storage_nudge_body:
      "Quando o armazenamento ficar cheio, não consegue enviar nem importar correio.",
    storage_nudge_full_body:
      "Não pode enviar nem importar correio até libertar espaço. O seu correio existente está seguro.",
    storage_nudge_free_up: "Libertar espaço",
    storage_nudge_get_storage: "Obter armazenamento",
    storage_free_space:
      "{{size}} livres, {{percent}} do seu armazenamento em uso",
    storage_breakdown_title: "O que está a ocupar o seu armazenamento",
    storage_breakdown_empty: "Ainda não há nada no seu armazenamento.",
    storage_col_category: "Categoria",
    storage_col_items: "Itens",
    storage_items_count: "{{count}} itens",
    storage_items_count_one: "{{count}} item",
    storage_col_size: "Tamanho",
    storage_col_share: "Proporção",
    storage_capacity_title: "Capacidade",
    storage_included_with_plan: "Incluído no seu plano",
    storage_from_addons: "De complementos",
    storage_family_allocation: "A sua quota familiar",
    storage_member_allocation_title: "Distribuição do armazenamento familiar",
    storage_manage_family: "Gerir família",
    storage_unassigned: "{{size}} não atribuídos",
    storage_family_plan_shared: "O seu plano inclui {{size}}, partilhados com toda a família.",
    storage_total_capacity: "Capacidade total",
    storage_available: "Disponível",
    storage_folders_title: "Pastas maiores",
    storage_folders_desc:
      "O tamanho de cada bloco corresponde ao espaço que a pasta ocupa. Selecione um bloco para ver os detalhes.",
    storage_folders_empty: "Ainda nenhuma pasta ocupa armazenamento.",
    storage_folder_share: "{{percent}} do armazenamento utilizado",
    storage_folder_emails: "{{count}} emails",
    storage_folder_emails_one: "{{count}} email",
    storage_folder_attachments: "{{count}} attachments",
    storage_folder_attachments_one: "{{count}} attachment",
    storage_folder_average: "{{size}} em média por email",
    storage_other_folders: "Outras pastas",
    storage_insights_title: "At a glance",
    storage_insight_reclaimable: "Pode ser limpo",
    storage_insight_reclaimable_hint: "Lixo e spam",
    storage_insight_largest: "Maior categoria",
    storage_insight_average: "Tamanho médio por item",
    storage_insight_items: "Total de itens",
    storage_status_healthy: "Muito espaço livre",
    storage_status_filling: "A ficar cheio",
    storage_status_critical: "Quase cheio",
    storage_status_full: "Armazenamento cheio",
    storage_meter_free: "Free",
    storage_capacity_cell_note: "Cada quadrado é 1% do seu armazenamento.",
    storage_cleanup_done: "Espaço libertado",
    storage_cleanup_failed:
      "Não foi possível libertar espaço. Tente novamente.",
    storage_cleanup_confirm:
      "Esta ação elimina permanentemente {{count}} itens e liberta {{size}}. Não é possível anular.",
    storage_locked_title: "O seu armazenamento está cheio.",
    storage_locked_description:
      "A receção de novos e-mails está em pausa até libertar espaço. Para voltar a receber correio, elimine alguns e-mails ou mude para um plano superior. Os seus e-mails existentes estão seguros.",
    storage_locked_bounce_warning:
      "Os e-mails recebidos serão recusados dentro de {{days}} dias se não libertar espaço. Para continuar a receber correio, elimine alguns e-mails ou mude para um plano superior.",
    storage_full:
      "O seu armazenamento está cheio. Para libertar espaço, mude para um plano superior ou remova alguns e-mails.",
    plan_limit_reached:
      "Atingiu o limite do seu plano atual. Mude para um plano superior ou remova alguns itens para libertar espaço.",
    upgrade_to_unlock: "Mude de plano para ter mais",
    usage_overview: "Visão geral da utilização",
    usage_aliases: "Aliases de e-mail",
    usage_domains: "Domínios personalizados",
    usage_templates: "Modelos de e-mail",
    usage_signatures: "Assinaturas",
    usage_ghost_aliases: "Aliases fantasma este mês",
    usage_storage: "Armazenamento",
    usage_linked_accounts: "Contas com sessão iniciada",
    upgrade_linked_accounts_note:
      "As suas contas não são afetadas. Este limite corresponde ao número de contas que este dispositivo mantém com sessão iniciada ao mesmo tempo.",
    upgrade_linked_accounts_link: "Saiba como funcionam várias contas",
    usage_of: "{{current}} de {{limit}}",
    usage_unlimited: "Ilimitado",
    usage_at_limit: "No limite",
    usage_loading: "A carregar dados de utilização...",
    promo_code: "Código promocional",
    promo_code_placeholder: "Introduza o código promocional",
    apply_promo: "Aplicar",
    promo_applied: "Código promocional aplicado",
    promo_invalid:
      "Este código promocional não é válido. Verifique o código e tente novamente.",
    promo_expired: "Este código promocional já não está ativo.",
    promo_already_used: "Já usou este código promocional na sua conta.",
    promo_discount_percent: "{{value}}% de desconto",
    promo_discount_fixed: "${{value}} de desconto",
    promo_validating: "A validar...",
    promo_applying: "A aplicar...",
    promo_apply: "Aplicar",
    checkout_title: "Conclua a sua compra",
    checkout_term_title: "Duração da subscrição",
    checkout_term_save: "Poupe {{amount}}",
    checkout_term_per_month: "{{amount}}/mês",
    checkout_term_crypto_only: "Apenas cripto",
    billing_onion_card_notice:
      "Para pagar com cartão, inicie sessão em app.astermail.org. Neste endereço, o pagamento é feito em cripto.",
    checkout_card_term_unavailable:
      "O plano de 2 anos está disponível ao pagar com cripto.",
    checkout_term_total: "{{amount}} no total",
    checkout_method_description: "Escolha como quer pagar.",
    checkout_method_card_note: "Renova-se automaticamente até cancelar.",
    checkout_method_crypto_note:
      "Pague uma vez pelo período escolhido. Nada renova automaticamente.",
    checkout_method_title: "Forma de pagamento",
    checkout_description:
      "Introduza os seus dados de pagamento para subscrever.",
    autorenew_notice:
      "A sua subscrição é renovada automaticamente por {amount} até a cancelar. Para evitar a próxima cobrança, cancele em Definições antes da data de renovação.",
    autorenew_notice_short:
      "O seu plano é renovado automaticamente quando paga com cartão. Para evitar a próxima cobrança, cancele em Definições antes da data de renovação.",
    payment_complete: "Pagamento concluído",
    payment_success: "Pagamento efetuado",
    payment_failed:
      "Não foi possível cobrar o seu método de pagamento. Tente novamente ou atualize o seu método de pagamento em Definições > Faturação.",
    payment_activation_pending:
      "O seu pagamento foi concluído, mas o seu plano ainda não está ativo. Atualize a página dentro de momentos. Se continuar inativo, contacte o suporte.",
    payment_details: "Dados de pagamento",
    processing_payment: "A processar pagamento...",
    subscribe_now: "Subscrever agora",
    stripe_secure_notice:
      "Protegido pelo Stripe. Os seus dados de pagamento são encriptados.",
    preparing_checkout: "A preparar checkout...",
    stripe_not_configured: "O sistema de pagamento não está configurado.",
    try_again: "Tentar novamente",
    view_all_features: "Ver todas as funcionalidades",
    plan_everything_in: "Tudo do {{plan}}, mais",
    compare_features_show: "Comparar funcionalidades por plano",
    compare_features_hide: "Ocultar comparação",
    plan_compare_included: "Incluído",
    plan_compare_not_included: "Não incluído",
    compare_plans: "Comparar todos os planos",
    feature: "Funcionalidade",
    manage_payment_methods: "Gerir métodos de pagamento",
    payment_methods_title: "Métodos de pagamento",
    payment_methods_description: "Gira os seus métodos de pagamento guardados",
    add_payment_method: "Adicionar método de pagamento",
    default_card: "Predefinido",
    card_expires: "Expira",
    adding_card: "A adicionar...",
    card_added: "Método de pagamento adicionado",
    payment_retry_succeeded:
      "O seu pagamento foi concluído. O seu plano continua ativo.",
    payment_retry_failed:
      "O seu banco recusou o cartão. Experimente outro método de pagamento.",
    card_removed: "Método de pagamento removido",
    default_updated: "Método de pagamento predefinido atualizado",
    payment_settled:
      "Método de pagamento predefinido atualizado. O seu saldo pendente está pago.",
    payment_still_due:
      "O seu cartão foi guardado, mas o seu saldo pendente não foi pago. Tente outro cartão para manter o seu plano.",
    no_payment_methods: "Nenhum método de pagamento guardado",
    save_card: "Guardar cartão",
    cancel_reason_title: "Antes de ir",
    cancel_reason_description:
      "O que o levou a cancelar? É opcional e ajuda-nos a melhorar.",
    cancel_reason_too_expensive: "Demasiado caro",
    cancel_reason_not_using: "Não uso o suficiente",
    cancel_reason_missing_feature: "Falta uma funcionalidade de que preciso",
    cancel_reason_switched_provider: "Mudei para outro fornecedor",
    cancel_reason_bugs: "Demasiados erros ou problemas",
    cancel_reason_privacy_trust: "Dúvidas de privacidade ou confiança",
    cancel_reason_just_testing: "Estava apenas a experimentar",
    cancel_reason_other: "Outro motivo",
    cancel_reason_delivery_problems: "Problemas na entrega de e-mails",
    cancel_reason_payment_issue: "Problemas com o pagamento ou a faturação",
    cancel_reason_no_auto_renew: "Não quero renovação automática",
    cancel_reason_duplicate_account: "Tenho outra conta Aster",
    cancel_reason_placeholder_delivery_problems:
      "Que mensagens não foram enviadas ou não chegaram?",
    cancel_reason_placeholder_payment_issue:
      "O que correu mal com o pagamento?",
    cancel_reason_placeholder_no_auto_renew: "Como prefere pagar?",
    cancel_reason_placeholder_duplicate_account:
      "Porque vai manter a outra conta?",
    cancel_reason_text_placeholder: "Quer acrescentar alguma coisa? (opcional)",
    cancel_reason_placeholder_too_expensive: "Que preço teria sido justo?",
    cancel_reason_placeholder_not_using:
      "O que teria tornado isto parte da sua rotina?",
    cancel_reason_placeholder_missing_feature: "De que funcionalidade precisa?",
    cancel_reason_placeholder_switched_provider:
      "Para que serviço mudou e o que pesou na decisão?",
    cancel_reason_placeholder_bugs: "Que problema o afetou mais?",
    cancel_reason_placeholder_privacy_trust: "O que originou essa preocupação?",
    cancel_reason_placeholder_just_testing: "O que queria descobrir?",
    cancel_reason_placeholder_other: "O que o levou a decidir cancelar?",
    cancel_not_cancellable:
      "Esta subscrição não pode ser cancelada na aplicação. Contacte o suporte para a cancelar.",
    cancel_failed:
      "O seu plano não foi cancelado. A faturação não mudou, por isso pode tentar novamente.",
    cancel_reason_continue: "Continuar",
    cancel_impact_title: "O que muda se cancelar",
    cancel_impact_description:
      "O seu plano mantém-se ativo até {{date}}. Depois disso:",
    cancel_impact_description_nodate:
      "Quando o período de faturação atual terminar:",
    cancel_impact_loading: "A verificar o que muda na sua conta...",
    cancel_impact_unavailable:
      "Não foi possível carregar os detalhes. Ainda pode cancelar.",
    cancel_impact_storage:
      "O armazenamento desce de {{current}} para {{after}}.",
    cancel_impact_storage_over:
      "Está a usar {{used}}, o que ultrapassa esse limite. Enquanto estiver acima dele, os e-mails recebidos são rejeitados e, após 7 dias, a rejeição passa a ser permanente.",
    cancel_impact_aliases:
      "{{count}} aliases deixam de receber e-mails {{days}} dias depois.",
    cancel_impact_aliases_one:
      "{{count}} alias deixa de receber e-mails {{days}} dias depois.",
    cancel_impact_domains: "{{count}} domínios personalizados são suspensos.",
    cancel_impact_domains_one: "{{count}} domínio personalizado é suspenso.",
    cancel_impact_catch_all: "O endereçamento catch-all é desativado.",
    cancel_impact_templates: "{{count}} modelos de e-mail são desativados.",
    cancel_impact_templates_one: "{{count}} modelo de e-mail é desativado.",
    cancel_impact_signatures: "{{count}} assinaturas são desativadas.",
    cancel_impact_signatures_one: "{{count}} assinatura é desativada.",
    cancel_impact_family:
      "{{count}} membros da família passam para um período de carência de {{days}} dias.",
    cancel_impact_family_one:
      "{{count}} membro da família passa para um período de carência de {{days}} dias.",
    cancel_impact_family_addresses:
      "{{count}} endereços de família reservados são libertados.",
    cancel_impact_family_addresses_one:
      "{{count}} endereço de família reservado é libertado.",
    cancel_impact_features: "{{count}} funcionalidades pagas são desativadas.",
    cancel_impact_features_one: "{{count}} funcionalidade paga é desativada.",
    cancel_impact_reactivate_hint:
      "Nada é eliminado. Ao subscrever novamente, o que foi desativado é restaurado, dentro dos limites do novo plano.",
    cancel_impact_continue: "Continuar para cancelar",
    cancel_offer_yearly_title: "Pague anualmente",
    cancel_offer_yearly_description:
      "Pode manter o seu plano e pagar menos com a faturação anual.",
    cancel_offer_both_title: "Formas de pagar menos",
    cancel_offer_both_description:
      "Pode pagar o seu plano atual anualmente ou mudar para um plano mais barato e manter a sua conta.",
    cancel_offer_yearly_body:
      "Mantenha o {{plan}} por {{price}} por mês, com faturação anual. Poupa {{amount}} por ano em relação à faturação mensal.",
    cancel_offer_yearly_heading: "{{plan}}, faturação anual",
    cancel_offer_per_month: "por mês",
    cancel_offer_yearly_billed:
      "Cobrança de {{total}} uma vez por ano. Poupa {{amount}} em relação à faturação mensal.",
    cancel_offer_downgrade_detail:
      "O seu e-mail, aliases e definições mantêm-se.",
    cancel_offer_save_badge: "Poupe {{amount}}",
    cancel_offer_title: "Um plano menor",
    cancel_offer_description:
      "Pode mudar para um plano mais barato e manter a sua conta.",
    cancel_offer_body:
      "{{plan}} custa {{price}} por mês. Os seus e-mails, aliases e definições continuam onde estão.",
    cancel_offer_switch: "Mudar para {{plan}}",
    cancel_offer_hint:
      "Tudo o que ultrapassar os limites do plano menor é desativado da mesma forma que no cancelamento.",
    cancel_offer_continue: "Continuar o cancelamento",
    cancel_now: "Cancelar subscrição",
    cancel_see_options: "Ver opções para manter o meu plano",
    public_cancel_title: "Cancelar o seu plano",
    public_cancel_description:
      "Para cancelar um plano sem iniciar sessão, introduza o endereço da conta. Recebe um e-mail com uma ligação de confirmação.",
    public_cancel_address_label: "Endereço Aster Mail",
    public_cancel_submit: "Enviar ligação de cancelamento",
    public_cancel_done_title: "Verifique a sua caixa de entrada",
    public_cancel_done_body:
      "Se este endereço tiver um plano que pode ser cancelado aqui, é enviada uma ligação de confirmação para a caixa de entrada e para o e-mail de recuperação. Abra a ligação em 24 horas para concluir o cancelamento.",
    public_cancel_store_note:
      "Se subscreveu através do Google Play ou da App Store, cancele nas definições de subscrição dessa loja.",
    public_cancel_invalid: "Introduza um endereço válido.",
    public_cancel_error: "O pedido não foi enviado. Tente novamente.",
    public_cancel_rate_limited: "Demasiados pedidos. Tente mais tarde.",
    public_cancel_sign_in: "Iniciar sessão",
    public_cancel_reason_label: "Motivo do cancelamento (opcional)",
    public_cancel_confirm_title: "Confirme o cancelamento",
    public_cancel_ends_on: "O seu plano {{plan}} termina a {{date}}.",
    public_cancel_ends_period:
      "O seu plano {{plan}} termina no fim do período de faturação atual.",
    public_cancel_confirm_note:
      "Mantém todas as funcionalidades até lá e não volta a ser cobrado.",
    public_cancel_confirm_button: "Cancelar o meu plano",
    public_cancel_keep: "Manter o meu plano",
    public_cancel_alternatives:
      "Para pausar o plano ou mudar para um preço mais baixo, inicie sessão e abra Faturação.",
    public_cancel_confirmed_title: "O seu plano foi cancelado",
    public_cancel_confirmed_note:
      "Uma confirmação está a caminho da sua caixa de entrada. Para manter o plano, inicie sessão, abra Faturação e clique em Reativar.",
    public_cancel_already_title: "Este plano já está cancelado",
    public_cancel_link_invalid_title: "Esta ligação já não funciona",
    public_cancel_link_invalid_body:
      "As ligações de cancelamento funcionam uma vez e expiram após 24 horas. Para obter uma nova, introduza o endereço novamente.",
    public_cancel_request_again: "Obter uma nova ligação",
    pause_offer_title: "Em vez disso, coloque o seu plano em pausa",
    pause_offer_description: "Faça uma pausa de até 3 meses sem perder nada.",
    pause_offer_body:
      "Mantém o {{plan}} até {{date}}. Durante a pausa, não é cobrado, a sua conta usa os limites do plano gratuito e os seus endereços continuam a receber correio. Nada é eliminado.",
    pause_offer_length_label: "Duração da pausa",
    pause_length_1: "1 mês",
    pause_length_2: "2 meses",
    pause_length_3: "3 meses",
    pause_offer_resume_on: "A faturação é retomada automaticamente a {{date}}.",
    pause_offer_action: "Colocar em pausa",
    pause_offer_scheduled_toast:
      "A sua pausa está agendada. A faturação é retomada a {{date}}.",
    pause_offer_failed:
      "Não foi possível colocar o seu plano em pausa. Tente novamente.",
    save_offer_title: "Um preço mais baixo",
    save_offer_description:
      "Pode manter o seu plano e pagar menos durante algum tempo.",
    save_offer_body:
      "Mantenha o {{plan}} com {{percent}}% de desconto nos próximos {{count}} pagamentos mensais. O seu email, endereços e definições ficam como estão.",
    save_offer_body_one:
      "Mantenha o {{plan}} com {{percent}}% de desconto no próximo pagamento mensal. O seu email, endereços e definições ficam como estão.",
    save_offer_action: "Manter o plano com {{percent}}% de desconto",
    save_offer_hint:
      "Quando o desconto terminar, o plano é renovado ao preço normal. Esta oferta está disponível uma vez por conta.",
    save_offer_applied_toast:
      "O seu desconto está ativo. Paga menos {{percent}}% nos próximos {{count}} pagamentos mensais.",
    save_offer_applied_toast_one:
      "O seu desconto está ativo. Paga menos {{percent}}% no próximo pagamento mensal.",
    save_offer_failed: "Não foi possível aplicar o desconto. Tente novamente.",
    pause_cancel_note:
      "O seu plano está em pausa, por isso o cancelamento tem efeito imediato e a faturação não é retomada.",
    pause_scheduled_title: "Pausa agendada",
    pause_scheduled_body:
      "O seu plano entra em pausa a {{start}} e a faturação é retomada a {{end}}. Até lá, nada muda.",
    pause_active_title: "Em pausa até {{date}}",
    pause_active_body:
      "Não é cobrado durante a pausa, e a sua conta usa os limites do plano gratuito. O seu correio, endereços e definições mantêm-se.",
    pause_resume_action: "Retomar",
    pause_cancel_scheduled_action: "Cancelar pausa",
    pause_resumed_toast: "O seu plano está novamente ativo.",
    pause_schedule_cleared_toast:
      "A sua pausa foi cancelada e o seu plano é renovado normalmente.",
    pause_resume_failed:
      "Não foi possível retomar o seu plano. Tente novamente.",
    cancel_final_title: "Confirmar cancelamento",
    cancel_final_description:
      "O seu plano {{plan}} será cancelado e termina a {{date}}. Mantém o acesso total até lá.",
    cancel_final_description_nodate:
      "O seu plano {{plan}} será cancelado no fim do período de faturação atual. Mantém o acesso total até lá.",
    cancel_final_confirm: "Cancelar o meu plano",
    cancel_confirm_title: "Cancelar subscrição",
    cancel_enter_password:
      "Introduza a sua palavra-passe para confirmar o cancelamento:",
    cancel_password_placeholder: "Introduza a sua palavra-passe",
    cancel_confirm_button: "Cancelar subscrição",
    cancel_password_required: "A sua palavra-passe confirma que quer cancelar.",
    credits: "Créditos",
    credit_balance: "Saldo de créditos",
    use_credits_for_renewals: "Usar créditos para renovações",
    credits_toggle_updated: "Definições de créditos atualizadas",
    credits_toggle_failed:
      "Não foi possível guardar esta definição. Tente novamente. O valor anterior continua ativo.",
    credits_earn_first: "Ganhe créditos para ativar esta opção",
    recent_transactions: "Transações recentes",
    view_all_transactions: "Ver todas",
    no_credits_yet:
      "Ainda não tem créditos. Ganhe créditos através de indicações ou cartões-oferta.",
    credit_type_referral_reward: "Indicação",
    credit_type_referral_commission: "Comissão",
    credit_type_admin_grant: "Bónus",
    credit_type_promo: "Promoção",
    credit_type_renewal_deduction: "Renovação",
    credit_type_reversal: "Reembolso",
    credit_type_purchase: "Compra",
    top_up_credits: "Recarregar",
    checkout_abandon_confirm: "Cancelar o pagamento",
    checkout_abandon_keep: "Continuar a pagar",
    checkout_abandon_message:
      "A sua fatura é cancelada e nada é cobrado. Pode começar de novo quando quiser.",
    checkout_abandon_title: "Cancelar este pagamento?",
    checkout_add_promo: "Adicionar um código promocional",
    checkout_amount_due: "Valor a pagar",
    checkout_offer_switch_term:
      "Mude para {{term}} e obtenha {{percent}}% de desconto",
    checkout_offer_switch_crypto:
      "Pague com cripto e obtenha {{percent}}% de desconto",
    checkout_offer_switch_card:
      "Pague com cartão e obtenha {{percent}}% de desconto",
    checkout_offer_renewal:
      "{{offer_price}} por mês durante {{months}} meses, depois {{price}} por mês",
    checkout_card_details: "Dados do cartão",
    checkout_full_features_title: "Funcionalidades do {{plan}}",
    checkout_leave_warning:
      "Tem um pagamento em curso. Se sair agora, o pagamento não será concluído.",
    checkout_pay_amount: "Pagar {{amount}}",
    checkout_review_title: "Rever e pagar",
    checkout_what_you_get: "O que está incluído",
    credits_method_card_note:
      "Os créditos são adicionados assim que o pagamento é aprovado.",
    credits_method_crypto_note:
      "Pague uma vez em criptomoeda. Os créditos são adicionados depois de o pagamento ser confirmado na blockchain.",
    offer_modal_action: "Aproveitar esta oferta",
    offer_modal_badge: "{{percent}}% de desconto",
    new_domain_title: "Boas-vindas ao aster.me",
    new_domain_keep_title: "O seu endereço continua a funcionar",
    new_domain_move_title: "Mude para aster.me gratuitamente",
    new_domain_move_action: "Mudar o seu endereço",
    new_domain_cx_title: "aster.cx continua a ser seu",
    new_domain_terms_title: "Termos de serviço atualizados",
    new_domain_terms_action: "Ler os termos",
    new_domain_support_title: "Apoie a mudança",
    offer_modal_dismiss: "Agora não",
    new_domain_intro:
      "aster.me é o novo domínio principal do Aster Mail. Pode iniciar sessão em mail.aster.me ou app.astermail.org e ver a mesma caixa de correio.",
    new_domain_keep_body:
      "Nada muda para {{address}}. Pode continuar a usar este endereço para enviar e receber e-mails, sem avisar os seus contactos nem atualizar as suas contas.",
    new_domain_move_body:
      "O seu nome está reservado para si. Pode mudar o seu endereço principal para {{address}} uma vez, em qualquer plano, e manter o antigo.",
    new_domain_move_body_any:
      "Pode mudar o seu endereço principal para um nome disponível em aster.me uma vez, em qualquer plano, e manter o antigo.",
    new_domain_cx_body:
      "A sua conta mantém a utilização completa de aster.cx. Nas contas novas, os aliases aster.cx requerem um plano pago.",
    new_domain_terms_body:
      "Estamos a atualizar os nossos Termos de serviço juntamente com o nosso novo site. Os termos atualizados abrangem todos os produtos e domínios da Aster, incluindo aster.me.",
    new_domain_support_body:
      "A Aster investiu {{amount}} neste domínio. Se quiser apoiar a Aster, escolha um plano pago.",
    new_domain_support_paid:
      "A Aster investiu {{amount}} neste domínio. O seu plano pago apoia este trabalho. Agradecemos.",
    offer_modal_fine_print:
      "O código {{code}} é aplicado no pagamento. Um uso por conta.",
    offer_modal_first_year_note:
      "Faturação anual. Paga {{first}} pelo primeiro ano. Quando o desconto terminar, o seu plano é renovado por {{price}} por ano até cancelar.",
    offer_modal_price_note: "O desconto é aplicado no pagamento.",
    offer_modal_subtitle: "Mude para o {{plan}} por um preço menor.",
    offer_modal_title: "Poupe {{percent}}% no seu plano",
    offer_upgrade_description: "Escolha um plano para usar o seu desconto.",
    offer_upgrade_title: "A sua oferta está a esperar",
    plan_cat_advanced_aliases: "Aliases avançados",
    plan_cat_contacts: "Contactos",
    plan_cat_general: "Geral",
    plan_cat_mail: "E-mail",
    plan_cat_security: "Segurança",
    plan_cat_subscriptions: "Subscrições",
    plan_cat_support: "Suporte",
    plan_cat_vanguard: "Vanguard",
    plan_f_alias_bulk: "Ações em massa nos aliases",
    plan_f_alias_csv: "Exportação de aliases em CSV",
    plan_f_alias_import: "Importação de aliases",
    plan_f_alias_no_cooldown: "Sem espera entre aliases",
    plan_f_alias_pin: "Aliases fixados",
    plan_f_alias_transfer: "Transferência de aliases",
    plan_f_allowlist: "Lista de remetentes permitidos",
    plan_f_biometric: "Desbloqueio por biometria",
    plan_f_blocked_senders: "Remetentes bloqueados",
    plan_f_contact_import: "Importação de contactos",
    plan_f_contact_sync: "Sincronização de contactos (CardDAV)",
    plan_f_contacts: "Contactos encriptados",
    plan_f_cross_platform: "Aplicações para web, computador, Android e iOS",
    plan_f_custom_categories: "Categorias personalizadas da caixa de entrada",
    plan_f_email_export: "Exportação de e-mails",
    plan_f_email_import: "Importação de e-mails",
    plan_f_expiration: "E-mails com validade",
    plan_f_folder_auto_clean: "Limpeza automática de pastas",
    plan_f_folders: "Pastas e etiquetas",
    plan_f_sort_folders: "Ordenar pastas de A a Z",
    plan_f_key_management: "Gestão de chaves",
    plan_f_link_warnings: "Avisos de links suspeitos",
    plan_f_one_click_unsub: "Cancelamento de subscrição com um clique",
    plan_f_password_emails: "E-mails protegidos por palavra-passe",
    plan_f_pgp: "Encriptação PGP",
    plan_f_phishing: "Proteção contra phishing",
    plan_f_quick_alias_reply: "Resposta rápida a partir de um alias",
    plan_f_scheduled_send: "Envio programado",
    plan_f_snooze: "Adiar e-mails",
    plan_f_sub_categories: "Categorias de subscrições",
    plan_f_sub_scanner: "Detetor de subscrições",
    plan_f_vanguard_app_lock: "Bloqueio da aplicação",
    plan_f_vanguard_lockdown_mode: "Modo de isolamento",
    plan_f_wkd: "Diretório de chaves web",
    plan_tip_alias_bulk:
      "Ative, desative ou elimine vários aliases de uma vez.",
    plan_tip_alias_csv:
      "Exporte todos os aliases, com as respetivas regras e estado, num ficheiro CSV.",
    plan_tip_alias_import:
      "Importe os seus aliases de outro fornecedor num único passo.",
    plan_tip_alias_no_cooldown:
      "Crie aliases um atrás do outro, sem esperar entre eles.",
    plan_tip_alias_pin: "Mantenha no topo da lista os aliases que mais usa.",
    plan_tip_alias_transfer:
      "Mova um alias para outra conta Aster que seja sua.",
    plan_tip_allowlist:
      "Deixe passar remetentes específicos, mesmo quando um filtro os bloquearia.",
    plan_tip_contact_sync:
      "Sincronize os seus contactos com a aplicação Contactos no macOS e no iOS, o DAVx5 no Android ou qualquer cliente CardDAV. Requer a aplicação complementar Aster Bridge no seu dispositivo.",
    plan_tip_custom_categories:
      "Crie os seus próprios separadores na caixa de entrada e decida o que chega a cada um.",
    plan_tip_email_export:
      "Transfira os seus e-mails num formato de arquivo padrão que pode abrir em qualquer lugar.",
    plan_tip_email_import:
      "Traga os seus e-mails de outro fornecedor por IMAP, com as pastas intactas.",
    plan_tip_expiration:
      "Defina uma data a partir da qual o e-mail desaparece da vista do destinatário.",
    plan_tip_extra_alias_domains:
      "Crie aliases em mais domínios da Aster, não só em astermail.org.",
    plan_tip_extra_alias_domains_new_domain:
      "Crie aliases em mais domínios da Aster, não só em aster.me e astermail.org.",
    plan_tip_folder_auto_clean:
      "Elimine tudo o que for mais antigo que o tempo definido, pasta por pasta.",
    plan_tip_sub_scanner:
      "Encontre todas as newsletters e serviços que subscreveu e cancele tudo num só lugar.",
    plan_tip_vanguard_app_lock:
      "Exija a palavra-passe do dispositivo ou a biometria sempre que abrir o Aster.",
    plan_tip_vanguard_lockdown_mode:
      "Bloqueie conteúdo remoto, links externos e remetentes novos até desativar esta opção.",
    plan_tip_wkd:
      "Publique a sua chave pública no seu próprio domínio para que qualquer pessoa a encontre e lhe escreva de forma encriptada.",
    stripe_secure_short: "Protegido pela Stripe",
    upgrade_external_accounts_note:
      "Mude para um plano superior para ligar mais contas externas.",
    usage_external_accounts: "Contas externas",
    top_up_credits_description:
      "Adicione créditos à sua conta. Os créditos são usados automaticamente nas renovações do plano.",
    credit_packages_loading: "A carregar pacotes...",
    credit_packages_failed: "Não foi possível carregar os pacotes de créditos.",
    credit_package_bonus: "+{{ bonus }} de bónus",
    credit_package_total: "{{ total }} no total",
    buy_credits: "Comprar créditos",
    buy_credits_crypto: "Pagar com criptomoeda",
    buying_credits: "A redirecionar...",
    credit_purchase_error:
      "Não foi possível iniciar o pagamento. Tente novamente.",
    credit_pay_card: "Cartão",
    credit_pay_crypto: "Criptomoeda",
    credits_added_to_account: "Os créditos foram adicionados à sua conta.",
    in_credits: "em créditos",
    credit_transactions: "Transações de créditos",
    referral_program: "Programa de recomendação",
    your_referral_link: "O seu link de indicação",
    copy_link: "Copiar link",
    link_copied: "Link copiado para a área de transferência",
    total_referrals: "Total de indicações",
    pending_referrals: "Pendentes",
    completed_referrals: "Concluídas",
    credits_earned: "Créditos ganhos",
    referral_not_eligible: "As indicações não estão disponíveis de momento.",
    referral_loading: "A carregar informações de indicação...",
    referral_history: "Histórico de indicações",
    no_referrals_yet:
      "Ainda não tem convites. Partilhe o seu link para começar.",
    referral_status_pending: "Pendente",
    referral_status_completed: "Concluída",
    referral_reward_info:
      "O utilizador e o seu amigo recebem {{ amount }} de armazenamento extra cada um. O armazenamento é atribuído depois de o seu amigo usar a conta durante alguns dias e mantém-se na sua conta enquanto ele continuar a usar o Aster Mail.",
    referral_commission_info:
      "Ganha {{ percent }}% de cada pagamento dos seus indicados, enquanto mantiverem a subscrição.",
    referral_max_credits: "Ganhos máximos: {{ value }} por ano",
    referral_gauge_earned_label: "Ganho",
    total_earned: "Total ganho",
    affiliate_program: "Programa de afiliados",
    partner_headline: "Ganhe entre 20% e 30% de cada venda",
    partner_description:
      "Se tem um site de análises, um blogue, um canal ou uma agência, candidate-se a uma comissão em dinheiro em vez de crédito na conta. Recebe-a por cada pagamento na Web de um subscritor que tenha indicado, enquanto este mantiver a subscrição.",
    partner_apply: "Candidatar-se para ganhar mais",
    partner_contact_higher: "Perguntar por taxas mais altas",
    partner_contact: "Contactar-nos",
    partner_contact_subject: "Programa de afiliados",
    partner_pending_title: "A sua candidatura está em análise",
    partner_pending_description:
      "Candidatou-se em {{ date }}. Respondemos por e-mail para o endereço indicado na candidatura.",
    partner_apply_title: "Candidatar-se ao programa de afiliados",
    partner_apply_description:
      "Fale-nos da sua empresa e de como pretende apresentar o Aster.",
    partner_field_company: "Empresa",
    partner_field_website: "Site",
    partner_field_contact_name: "O seu nome",
    partner_field_contact_email: "Endereço de e-mail",
    partner_field_site_type: "O que gere",
    partner_field_audience: "Visitantes ou seguidores por mês",
    partner_field_commission: "Taxa de comissão",
    partner_field_plan: "Como pretende promover o Aster",
    partner_company_placeholder: "Exemplo Análises",
    partner_contact_name_placeholder: "Alex Silva",
    partner_plan_placeholder:
      "Vou incluir o Aster no meu guia de email privado e analisá-lo num vídeo.",
    partner_site_type_review_site: "Site de análises ou comparações",
    partner_site_type_blog: "Blogue ou publicação",
    partner_site_type_video: "Canal de vídeo ou rede social",
    partner_site_type_agency: "Agência ou consultora",
    partner_site_type_other: "Outra coisa",
    partner_audience_under_10k: "Menos de 10 000",
    partner_audience_10k_100k: "De 10 000 a 100 000",
    partner_audience_100k_1m: "De 100 000 a 1 milhão",
    partner_audience_over_1m: "Mais de 1 milhão",
    partner_commission_20: "20%",
    partner_commission_30: "30%",
    partner_commission_higher: "Mais de 30%",
    partner_choose: "Escolha uma opção",
    partner_higher_rate_hint:
      "No seu plano, indique a taxa que pretende e o público que consegue alcançar.",
    device_type_desktop: "Computador",
    device_type_mobile: "Telemóvel",
    device_type_web: "Navegador Web",
    partner_plan_hint:
      "Inclua as páginas, listas ou vídeos em que o Aster apareceria.",
    partner_apply_note:
      "Utilizamos estes dados apenas para analisar a sua candidatura. A comissão está limitada a 5000 $ por mês civil, e os parceiros têm de indicar que a recebem onde quer que promovam o Aster.",
    partner_send: "Enviar candidatura",
    partner_sent: "Candidatura enviada",
    partner_error_company: "Introduza o nome da sua empresa.",
    partner_error_website:
      "Introduza um endereço de site completo, como example.com.",
    partner_error_contact_name: "Introduza o seu nome.",
    partner_error_choice: "Escolha uma opção.",
    partner_error_plan: "Descreva o seu plano com, pelo menos, 20 caracteres.",
    partner_error_rate_limited:
      "Atingiu o limite de candidaturas de hoje. Tente novamente amanhã.",
    partner_error_send:
      "A sua candidatura não foi enviada. Tente novamente ou escreva para hello@aster.me.",
    affiliate_status_title: "Estado de parceiro afiliado",
    affiliate_status_description:
      "Está inscrito no programa de afiliados da Aster Mail e ganha {{ percent }}% de comissão em cada pagamento feito pelos subscritores que indicou, enquanto mantiverem a subscrição.",
    affiliate_commission_rate: "Taxa de comissão",
    affiliate_total_earned: "Total ganho",
    affiliate_amount_owed: "Valor devido",
    affiliate_paid_out: "Pago",
    affiliate_brand_badge: "Afiliado de marca",
    affiliate_your_link_label: "O seu link de afiliado",
    affiliate_lifetime_cap: "Limite de ganhos mensal: {{ value }}",
    affiliate_cap_resets_in: "Repõe-se dentro de {{ days }} dias",
    affiliate_info_hint_cap_title: "Limite de ganhos mensal",
    affiliate_info_hint_cap:
      "As comissões de afiliado estão limitadas a {{ value }} por mês civil. Ao atingir o limite, não é acumulada mais nenhuma comissão até o limite ser reposto automaticamente no início do próximo mês, dentro de {{ days }} dias.",
    affiliate_info_hint_paid_out_title: "Pago",
    affiliate_info_hint_paid_out:
      "O valor total de comissão que já lhe foi pago em todos os pedidos de pagamento concluídos. Este valor não é reposto todos os meses.",
    affiliate_info_hint_owed_title: "Valor devido",
    affiliate_info_hint_owed:
      "O seu saldo atual de comissão por pagar. Este é o valor disponível para pedir no seu próximo pagamento, e vai acumulando até fazer um pedido.",
    affiliate_info_title: "Termos do programa",
    affiliate_info_step_commission:
      "A comissão é gerada à taxa de {{ percent }}% sobre o valor pago pelo subscritor, antes de impostos e taxas aplicáveis. É recorrente: ganha comissão em cada pagamento de renovação feito por um subscritor indicado enquanto este mantiver a subscrição, não apenas no primeiro pagamento.",
    affiliate_info_step_cap:
      "Os ganhos totais são limitados a {{ value }} por mês civil por afiliado de marca. O limite é reposto automaticamente no início de cada mês, e nenhuma comissão adicional é gerada após atingir o limite mensal.",
    affiliate_info_step_payout:
      "É necessário um saldo pendente mínimo de $5 para pedir um pagamento. Os pedidos de pagamento são revistos manualmente pela nossa equipa e, depois de aprovados, são normalmente processados em 3 a 5 dias úteis.",
    affiliate_info_step_disclosure:
      "Os afiliados de marca têm de divulgar claramente a sua relação de afiliação com a Aster Mail sempre que o programa for promovido, em conformidade com os regulamentos de divulgação publicitária aplicáveis.",
    affiliate_info_step_tax:
      "É o único responsável por declarar e recolher quaisquer impostos devidos sobre os ganhos de afiliado na sua jurisdição.",
    affiliate_info_step_tax_reporting:
      "Se os seus ganhos totais de comissão atingirem $2.000 ou mais num ano civil, somos obrigados a comunicar os seus ganhos à autoridade fiscal aplicável. Para isso, precisaremos de um formulário W-9 preenchido (para pessoas dos EUA) ou W-8BEN (para pessoas não residentes nos EUA) nos nossos registos, e os pagamentos seguintes ficarão suspensos até o recebermos. Se não for fornecido um formulário válido, a legislação fiscal pode exigir que retenhamos parte dos pagamentos futuros. Entraremos em contacto consigo diretamente se isto se aplicar ao seu caso.",
    affiliate_info_step_account_binding:
      "O estado de afiliado e parceiro de marca está associado exclusivamente a uma única conta Aster Mail. Não pode ser concedido, transferido nem duplicado entre várias contas pertencentes à mesma pessoa ou entidade.",
    affiliate_info_footer_note:
      "Estes termos entram em vigor na data da sua inscrição e podem ser atualizados periodicamente. Se fizermos uma alteração relevante que afete a sua taxa de comissão, o limite mensal ou as condições de pagamento, iremos notificá-lo diretamente (na aplicação ou por e-mail) antes de a alteração entrar em vigor. A participação continuada após esse aviso constitui aceitação da alteração.",
    affiliate_payout_processing_note:
      "Os pagamentos são revistos manualmente e normalmente processados em 3 a 5 dias úteis.",
    affiliate_payout_email_subject: "Pedido de pagamento de afiliado",
    affiliate_payout_instructions:
      "Peça o seu pagamento abaixo. Vamos abrir um e-mail pré-preenchido para hello@aster.me.",
    affiliate_copy_template: "Pedir pagamento",
    affiliate_template_copied: "Pedido de pagamento criado",
    affiliate_payout_email_body:
      "Olá,\n\nGostaria de pedir o meu pagamento de afiliado.\n\nID do pedido: {{ request_id }}\nTaxa de comissão: {{ commission_percent }}%\nTotal ganho: {{ total_earned }}\nJá pago: {{ total_paid_out }}\nValor devido: {{ outstanding }}\n\nAgradeço que me indiquem os próximos passos.\n\nObrigado",
    affiliate_nothing_owed:
      "Ainda não tem nenhum pagamento pendente para pedir.",
    affiliate_payout_request_failed:
      "Não foi possível criar o pedido de pagamento. Tente novamente.",
    affiliate_email_link_button: "Link por e-mail",
    affiliate_payout_amount_label: "Valor a pedir",
    affiliate_payout_amount_max: "Máx.",
    affiliate_payout_amount_invalid: "Introduza um valor válido para pedir.",
    affiliate_payout_amount_exceeds:
      "Esse valor é superior ao seu saldo pendente.",
    affiliate_payout_amount_below_minimum:
      "O valor mínimo de pagamento é de $5.",
    affiliate_learn_more_irs_confirm_title: "Sair do Aster Mail?",
    affiliate_learn_more_irs_confirm:
      "Está prestes a aceder ao site do IRS (irs.gov) num novo separador.",
    affiliate_payout_history_title: "Histórico de pagamentos",
    affiliate_payout_history_empty: "Ainda não há pedidos de pagamento.",
    affiliate_payout_status_pending: "Pendente",
    affiliate_payout_status_accepted: "Pago",
    affiliate_payout_status_rejected: "Rejeitado",
    affiliate_payout_requested_on: "Pedido a {{ date }}",
    billing_address: "Morada de faturação",
    company_name: "Nome da empresa",
    vat_number: "Número de contribuinte (NIF)",
    address_line1: "Morada, linha 1",
    address_line2: "Morada, linha 2",
    city: "Cidade",
    state_province: "Estado / província",
    postal_code: "Código postal",
    country: "País",
    save_address: "Guardar morada",
    address_saved: "Morada de faturação guardada",
    address_save_failed:
      "Não foi possível guardar a sua morada de faturação. Tente novamente. A sua morada anterior continua guardada.",
    saving: "A guardar...",
    redeem: "Resgatar",
    redeeming: "A resgatar...",
    data_export: "Exportar os seus dados",
    request_export: "Pedir exportação",
    requesting_export: "A pedir...",
    export_requested:
      "Exportação pedida. Receberá um e-mail quando estiver pronta.",
    export_ready: "A sua exportação está pronta para transferir.",
    export_processing: "A exportação está a ser preparada...",
    download_export: "Transferir",
    export_failed:
      "Não foi possível iniciar a sua exportação. Tente novamente. Os seus e-mails não foram alterados.",
    biennial: "2 anos",
    all_star_features: "Tudo do Star, mais:",
    all_nova_features: "Tudo do Nova, mais:",
    yahoo_import: "Yahoo Mail",
    yahoo_import_description: "Exportação MBOX ou EML",
    icloud_import: "iCloud Mail",
    icloud_import_description: "Exportação MBOX ou EML",
    manual_import: "Importação manual",
    manual_import_description: "Enviar ficheiros MBOX, EML ou PST",
    mbox_import: "MBOX",
    eml_import: "EML",
    delete_signature_title: "Eliminar assinatura",
    delete_template_title: "Eliminar modelo",
    password_label: "Palavra-passe",
    two_factor_code_label: "Código de autenticação de dois fatores",
    type_delete_to_confirm: "Introduza {word} para confirmar",
    deleting_label: "A eliminar...",
    delete_account_button: "Eliminar conta",
    alias_is_available: "Este alias está disponível.",
    alias_not_available: "Este alias não está disponível.",
    checking_availability: "A verificar disponibilidade...",
    domain_promo_title: "Use o seu próprio domínio personalizado",
    domain_promo_cta: "Associar o seu domínio",
    allow_sender: "Permitir remetente",
    sender_added_to_allowlist: "Remetente adicionado à lista de permitidos",
    vacation_reply_edit: "Editar resposta de férias",
    vacation_reply_setup: "Configurar resposta de férias",
    show_badges_in_signature: "Mostrar medalhas nos e-mails",
    import_how_it_works: "Como funciona",
    regroup_conversations_title: "Conversas",
    regroup_conversations_label: "Reagrupar conversas importadas",
    regroup_conversations_description:
      "Se as respostas do correio importado aparecerem como mensagens separadas, o Aster verifica novamente o seu correio e junta cada resposta à respetiva conversa.",
    regroup_conversations_button: "Reagrupar",
    regroup_conversations_done: "As suas conversas estão atualizadas.",
    regroup_conversations_failed:
      "Não foi possível reagrupar as suas conversas. Tente novamente daqui a pouco.",
    import_oauth_title: "Ligar uma conta",
    import_labels_title: "Mensagens com várias etiquetas",
    import_labels_description:
      "Se a sua outra conta usa etiquetas, uma mensagem pode ter várias. O Aster coloca cada mensagem numa pasta e adiciona uma etiqueta do Aster por cada uma das suas etiquetas, para que a encontre em todas elas.",
    import_manual_title: "Importação manual",
    import_oauth_button: "OAuth",
    import_manual_button: "Manual",
    import_oauth_coming_soon: "Em breve",
    connected_accounts_title: "Contas ligadas",
    connected_accounts_fallback_name: "Conta ligada",
    connected_accounts_none: "Nenhuma conta ligada",
    connected_accounts_last_sync: "Última sincronização: {{ time }}",
    connected_accounts_never_synced: "Nunca sincronizado",
    connected_accounts_emails: "{{ count }} e-mails",
    connected_accounts_emails_one: "{{ count }} e-mail",
    connected_accounts_syncing: "A sincronizar...",
    connected_accounts_sync_now: "Sincronizar agora",
    connected_accounts_disconnect: "Desligar",
    connected_accounts_error:
      "Esta conta associada está com problemas de sincronização. O Aster Mail tenta novamente de forma automática.",
    connected_accounts_app_password_needed:
      "Não foi possível iniciar sessão. Esta conta precisa de uma palavra-passe de aplicação, e não da sua palavra-passe normal.",
    connected_accounts_password_reauth_needed:
      "Não foi possível iniciar sessão. Edite a conta para atualizar a palavra-passe.",
    connected_accounts_reauth_needed:
      "Para continuar a sincronizar, clique em Voltar a ligar e inicie sessão novamente.",
    connected_accounts_reconnect: "Voltar a ligar",
    connected_accounts_enabled: "Ativado",
    connected_accounts_disabled: "Desativado",
    oauth_import_success: "Conta {{ provider }} ligada",
    oauth_import_error:
      "Não foi possível ligar a sua conta: {{reason}}. Tente novamente ou escolha um fornecedor diferente.",
    oauth_import_loading: "A ligar ao {{ provider }}...",
    feature_locked:
      "Isto faz parte do plano {{plan}}. Atualize o plano para o ativar.",
    available_on_plan: "Disponível no plano {{plan}} e acima",
    carddav_locked: "Importar contactos de serviços compatíveis com CardDAV",
    contact_merge_locked: "Juntar contactos duplicados",
    encrypted_export_locked:
      "Exporte os seus dados com encriptação ponto a ponto",
    mail_section: "E-mail",
    about: "Sobre",
    scan_qr_code_description:
      "Leia o código QR com a aplicação de autenticação da sua preferência",
    cant_scan_enter_manually:
      "Não consegue ler? Introduza este código manualmente:",
    save_backup_codes_description:
      "Guarde estes códigos de cópia de segurança num local seguro. Pode usá-los para aceder à sua conta caso perca o seu dispositivo de autenticação.",
    two_factor_other_devices_signed_out:
      "O Aster terminou a sessão nos seus outros dispositivos. Para voltar a usá-los, inicie sessão e introduza um código da sua app de autenticação.",
    copy_all_codes: "Copiar todos os códigos",
    backup_codes: "Códigos de cópia de segurança",
    regenerate_backup_codes: "Regenerar códigos de cópia de segurança",
    regenerate_backup_codes_description:
      "Substitua os códigos restantes por 10 novos códigos de cópia de segurança de utilização única.",
    backup_codes_regenerated: "Novos códigos de cópia de segurança gerados",
    authenticator_or_backup_code:
      "Código de autenticação ou de cópia de segurança",
    disable_2fa_code_hint:
      "Introduza um código de 6 dígitos da sua aplicação de autenticação, ou um dos seus códigos de cópia de segurança se já não tiver o autenticador.",
    no_encryption_key_description:
      "A sua chave de encriptação será gerada automaticamente",
    encryption_banner_subtitle:
      "O Aster armazena os seus e-mails encriptados, por isso não os conseguimos ler. Os e-mails entre utilizadores do Aster também são encriptados no seu dispositivo antes do envio.",
    storage_format_description:
      "Escolha onde os seus ficheiros encriptados e conteúdo estático são armazenados.",
    storage_format_ipfs_confirm_description:
      "Tem a certeza de que pretende mudar para IPFS com encriptação ponto a ponto?",
    quiet_hours_schedule_description:
      "Defina os horários de início e fim do horário silencioso",
    conversation_grouping_description: "Agrupar e-mails da mesma conversa",
    conversation_grouping_confirm_description:
      "Cada e-mail aparece como um item separado na sua caixa de entrada, em vez de ser agrupado com as respetivas respostas. Isto pode dificultar o acompanhamento das conversas.",
    show_message_size_description:
      "Mostrar o tamanho de cada e-mail na lista da caixa de entrada",
    auto_save_recipients_description:
      "Memorizar automaticamente os endereços de e-mail para os quais envia mensagens, para escrever mais depressa",
    disable_recent_recipients_description:
      "Esta ação elimina permanentemente todos os destinatários recentes guardados e não pode ser desfeita.",
    default_email_app_description:
      "Abrir links mailto: no Aster Mail em vez da sua aplicação de e-mail predefinida",
    default_email_app_desktop_description:
      "Abra no Aster Mail as ligações de e-mail do navegador e de outras aplicações",
    default_email_app_confirm_in_settings:
      "Para concluir, escolha o Aster Mail como aplicação de e-mail na janela de definições do sistema que foi aberta.",
    default_email_app_change_in_settings:
      "Para deixar de abrir as ligações de e-mail no Aster Mail, escolha outra aplicação de e-mail na janela de definições do sistema que foi aberta.",
    payment_failed_warning:
      "A última cobrança no seu método de pagamento não foi aprovada. Para manter o seu plano, atualize-o em Definições, Faturação. Os seus e-mails não são afetados.",
    prices_in_usd_note:
      "Preços mostrados em USD. O valor final é determinado no checkout.",
    prices_converted_note:
      "Os preços são convertidos de dólares americanos e são aproximados. Verá o valor exato, incluindo a taxa de conversão, na finalização da compra.",
    switch_billing_description:
      "O seu ciclo de faturação é alterado imediatamente. É aplicado um crédito ou uma cobrança proporcional na sua próxima fatura.",
    switch_billing_savings:
      "Mudar para a faturação anual poupa {{amount}} por ano.",
    plan_change_confirm_title: "Confirmar mudança de plano",
    plan_change_confirm_description:
      "Mude para o {{plan}}. O tempo não utilizado do seu plano atual será creditado no novo plano.",
    plan_change_confirm_switch_description:
      "Mude para o {{plan}}. O tempo não utilizado do seu plano é creditado no novo plano.",
    plan_change_credit: "Crédito do plano atual",
    yearly_switch_description:
      "O seu plano passa agora para a faturação anual. Hoje paga o preço anual, menos um crédito pela parte não utilizada deste mês.",
    yearly_switch_credit: "Crédito pelo resto deste mês",
    yearly_switch_discount_ends:
      "O seu desconto atual não se aplica à faturação anual, por isso o valor acima não o inclui.",
    yearly_switch_preview_failed:
      "Não foi possível carregar o valor de hoje. Feche esta janela e tente novamente.",
    plan_change_due_today: "A pagar hoje",
    plan_change_preview_failed:
      "Não foi possível carregar o detalhamento do preço. Tente novamente.",
    plan_change_confirm_button: "Confirmar e pagar",
    plan_change_confirming: "A processar...",
    promo_error_invalid:
      "Esse código promocional não é válido. Verifique o código e tente novamente.",
    promo_error_expired:
      "Esse código promocional expirou ou já não está disponível.",
    promo_error_not_for_plan:
      "Esse código promocional não se aplica a este plano.",
    promo_error_not_for_plan_change:
      "Esse código promocional não pode ser usado ao mudar de plano.",
    promo_error_discount_active:
      "A sua subscrição já tem um desconto, por isso não pode adicionar outro código promocional.",
    promo_error_same_plan:
      "Já está neste plano. Os códigos promocionais aplicam-se quando muda para outro plano.",
    promo_error_not_upgrade:
      "Os códigos promocionais aplicam-se quando muda para um plano superior.",
    promo_error_card_only:
      "Esse código promocional só funciona com pagamentos com cartão.",
    promo_error_with_credits:
      "Você não pode usar um código promocional e crédito da conta no mesmo pagamento.",
    promo_error_not_for_addon:
      "Códigos promocionais não podem ser usados em complementos.",
    promo_error_generic:
      "Não foi possível verificar o seu código promocional. Tente novamente em instantes.",
    plan_change_discount_amount: "{{amount}} de desconto",
    plan_change_discount_once: "{{discount}} neste pagamento",
    plan_change_discount_forever: "{{discount}} em todos os pagamentos",
    plan_change_discount_months: "{{discount}} por {{count}} meses",
    plan_change_discount_months_one: "{{discount}} por {{count}} mês",
    plan_change_discount_months_other: "{{discount}} por {{count}} meses",
    plan_change_discount_label: "Código promocional {{code}}",
    plan_change_price_before_discount: "Preço sem desconto",
    plan_change_promo_applied: "{{code}} está aplicado. Poupa {{amount}} hoje.",
    plan_change_promo_remove: "Remover",
    billing_banner_subtitle:
      "Mude para um plano superior ou compre armazenamento adicional para manter a sua privacidade protegida.",
    storage_addons_monthly_note:
      "Os complementos são renovados todos os meses e cobrados separadamente do seu plano. Se pagar com cripto, escolhe por quanto tempo pagar antecipadamente.",
    storage_addons_yearly_note:
      "Os extras são renovados todos os anos e faturados separadamente do seu plano. Se pagar com cripto, escolhe por quanto tempo pré-pagar.",
    storage_addon_supernova_nudge:
      "Se precisa de mais de 1 TB, considere o Supernova, que inclui 5 TB de armazenamento.",
    storage_addon_add_size: "Adicionar {{size}}",
    storage_addon_usage_near:
      "O seu armazenamento está quase cheio. Adicione mais espaço para continuar a receber e-mails.",
    storage_addon_usage_full:
      "O seu armazenamento está cheio. Adicione mais espaço para continuar a receber e-mails.",
    bill_addon_summary: "{size} de armazenamento extra",
    bill_addon_pick_size: "Escolha quanto quer adicionar",
    storage_addons_description:
      "Para ter mais espaço, adicione armazenamento encriptado à sua conta.",
    storage_purchase_coming_soon:
      "Os complementos de armazenamento estarão disponíveis em breve.",
    confirm_cancel_addon_description:
      "Cancelar este complemento de armazenamento? O seu armazenamento extra continua disponível até ao fim do período de faturação atual.",
    free_plan_description:
      "Os planos pagos adicionam mais armazenamento, mais aliases e domínios personalizados.",
    free_plan_banner_title: "Está no plano gratuito",
    usage_overview_description:
      "Acompanhe a sua utilização atual das funcionalidades do plano.",
    cancel_confirm_description:
      "Cancelar a sua subscrição? O seu plano continua ativo até ao fim do período de faturação atual.",
    cancel_password_error:
      "Não foi possível cancelar o seu plano. Verifique a sua palavra-passe e tente novamente. O seu plano e a faturação não foram alterados.",
    credits_description:
      "Ganhe créditos através de indicações, códigos promocionais e cartões-oferta. Os créditos podem ser aplicados nas renovações do seu plano.",
    use_credits_for_renewals_description:
      "Aplique automaticamente o seu saldo de créditos nas renovações de planos e complementos. Se o saldo não cobrir o valor total, o restante será cobrado no seu método de pagamento.",
    referral_program_description:
      "Convide um amigo para o Aster Mail. Ambos recebem {{ amount }} de armazenamento extra assim que ele começar a usar a conta.",
    referral_not_eligible_description: "Tente novamente mais tarde.",
    billing_address_description:
      "Adicione os seus dados de faturação para que apareçam nas faturas.",
    data_export_description:
      "Transfira uma cópia de todos os seus dados, incluindo e-mails, contactos e definições.",
    delete_signature_message:
      "Eliminar esta assinatura? Esta ação não pode ser anulada.",
    delete_template_message:
      "Eliminar este modelo? Esta ação não pode ser anulada.",
    all_info_permanently_deleted:
      "Todas as suas informações serão eliminadas permanentemente.",
    domain_promo_subtitle:
      "Associe o seu domínio para enviar e receber e-mails com o seu próprio endereço personalizado",
    domain_purchase_banner_title: "Tenha o seu próprio domínio de e-mail",
    domain_purchase_banner_subtitle:
      "Pesquise, compre e comece a receber e-mails em segundos. O DNS é configurado automaticamente.",
    domain_purchase_banner_cta: "Comprar um domínio",
    domain_purchase_title: "Comprar um domínio",
    domain_purchase_search_placeholder: "Pesquise um nome de domínio",
    domain_purchase_per_year: "{{price}}/ano",
    domain_purchase_term_total: "{{price}} no total",
    domain_purchase_how_heading: "Como funciona",
    domain_purchase_spec_heading: "Detalhes do domínio",
    domain_purchase_spec_registrar_value: "NameSilo, acreditado pela ICANN",
    domain_purchase_spec_transfer: "Bloqueio de transferência",
    domain_purchase_spec_transfer_value:
      "60 dias após o registo, segundo as regras da ICANN",
    domain_purchase_spec_records: "Registos DNS que pode adicionar",
    domain_purchase_spec_setup: "Tempo de configuração",
    domain_purchase_spec_setup_value: "Cerca de um minuto após o pagamento",
    domain_purchase_after_heading: "Depois de pagar",
    domain_purchase_how_search_title: "Pesquise um nome",
    domain_purchase_how_search_desc:
      "O Aster verifica cada extensão que vende e mostra o preço do primeiro ano e o de renovação de cada uma.",
    domain_purchase_how_pay_title: "Pague em segurança",
    domain_purchase_how_pay_desc:
      "Escolha de 1 a 3 anos e pague numa página de pagamento Stripe. Vê o preço de renovação antes de pagar.",
    domain_purchase_how_live_title: "Comece a usar",
    domain_purchase_how_live_desc:
      "O Aster regista o domínio, adiciona os registos DNS de email e deixa-o pronto para novos endereços em cerca de um minuto.",
    domain_purchase_faq_heading: "Perguntas frequentes",
    domain_purchase_faq_registrar_q: "Onde é registado o domínio?",
    domain_purchase_faq_registrar_a:
      "O Aster regista-o por si através da NameSilo, um registador acreditado pela ICANN. Para o transferir mais tarde para outro registador, contacte o suporte. A ICANN bloqueia novos registos durante os primeiros 60 dias.",
    domain_purchase_faq_renew_q: "Como funciona a renovação?",
    domain_purchase_faq_renew_a:
      "Com a renovação automática ativada, o Aster envia-lhe o preço por email e depois cobra o cartão guardado 30 dias antes de o domínio expirar. Pode desativá-la e renovar o domínio por si.",
    domain_purchase_faq_web_q: "Posso usar o domínio para um site?",
    domain_purchase_faq_web_a:
      "Sim. Na gestão de DNS, pode apontar o domínio para um site ou adicionar quaisquer outros registos.",
    domain_purchase_faq_refund_q: "Posso obter um reembolso?",
    domain_purchase_faq_refund_a:
      "Os registos são definitivos assim que o domínio é criado. Se o domínio ficar indisponível antes de o Aster o registar, o pagamento é reembolsado automaticamente.",
    domain_purchase_faq_own_q: "Já tem um domínio?",
    domain_purchase_faq_own_a:
      "Adicione-o em Definições, em Domínios. O Aster mostra-lhe os registos DNS a adicionar no seu registador atual.",
    domain_purchase_taken: "Indisponível",
    domain_purchase_unchecked: "Não verificado",
    domain_purchase_unchecked_hint:
      "Não foi possível verificar este domínio agora. Tente novamente mais tarde.",
    domain_purchase_no_results: "Nenhum domínio disponível encontrado",
    domain_purchase_renews_at: "Renova por {{price}}/ano",
    domain_purchase_years: "Período de registo",
    domain_purchase_search_hint:
      "Introduza um nome ou um domínio completo, como oseunome.pt.",
    domain_purchase_status_available: "Disponível",
    domain_purchase_taken_note:
      "Este domínio já está registado. Experimente uma das extensões abaixo.",
    domain_purchase_not_offered: "Não disponibilizado",
    domain_purchase_tld_not_offered:
      "A Aster não vende domínios .{{tld}}. Experimente uma das extensões abaixo.",
    domain_purchase_first_year: "Primeiro ano",
    domain_purchase_first_year_then: "Primeiro ano, depois {{price}} por ano",
    domain_purchase_per_year_note: "Por ano",
    domain_purchase_col_domain: "Domínio",
    domain_purchase_col_renewal: "Renovação",
    domain_purchase_select: "Selecionar",
    domain_purchase_select_domain: "Selecionar {{domain}}",
    domain_purchase_other_endings: "Mais extensões",
    domain_purchase_no_results_hint:
      "Experimente outra palavra ou um nome mais curto.",
    domain_purchase_included_privacy_desc:
      "O seu nome e os seus contactos ficam fora do registo WHOIS público sempre que o registo o permitir.",
    domain_purchase_included_dns_desc:
      "A Aster adiciona todos os registos DNS de email por si.",
    domain_purchase_included_addresses_title: "Endereços no seu domínio",
    domain_purchase_included_addresses_desc:
      "Crie endereços no domínio. Contam para o limite de endereços do seu plano.",
    domain_purchase_renewal_heading: "Renovação",
    domain_purchase_included_renewal_desc:
      "Renove automaticamente ou renove o domínio por si antes de expirar.",
    domain_purchase_renews_on:
      "Expira a {{date}}. Renova automaticamente por {{price}} por ano.",
    domain_purchase_expires_on_many:
      "Estes domínios expiram a {{date}}. Para os manter, renove-os antes dessa data por um total de {{price}} por ano.",
    domain_purchase_expires_on:
      "Expira a {{date}}. Para manter o domínio, renove-o antes dessa data por {{price}} por ano.",
    domain_purchase_card_note:
      "Paga numa página de pagamento segura da Stripe.",
    domain_purchase_one_year: "1 ano",
    domain_purchase_n_years: "{{count}} anos",
    domain_purchase_pay_with: "Pagar com",
    domain_purchase_pay_card: "Cartão",
    domain_purchase_buy: "Comprar por {{price}}",
    domain_purchase_error:
      "Não foi possível concluir a compra. Tente novamente.",
    domain_purchase_error_taken:
      "Esse domínio acabou de ser registado. Escolha outro.",
    domain_purchase_error_item_taken:
      "{{domain}} acabou de ser registado. Remova-o da encomenda e tente novamente.",
    domain_purchase_error_order_not_allowed:
      "Esta encomenda não está disponível na sua conta neste momento. Experimente menos domínios ou um período mais curto, ou contacte o suporte.",
    domain_purchase_error_limit:
      "Atingiu o limite de domínios do seu plano. Mude para um plano superior para adicionar mais.",
    domain_purchase_error_slow_down:
      "Há demasiados pedidos de domínio neste momento. Conclua ou aguarde os que estão em curso.",
    domain_purchase_setting_up_label: "Aguarde, estamos a configurar tudo",
    domain_purchase_agree_label:
      "Aceito os {{aster}}, os {{registrar}} e os {{icann}}.",
    domain_purchase_agree_details:
      "A Aster regista {{domain}} por si através da NameSilo, um registador acreditado pela ICANN. Os registos são definitivos assim que o domínio é criado.",
    domain_purchase_agree_required: "Aceite os termos para continuar.",
    domain_purchase_detail_renewal: "Renovação",
    domain_purchase_detail_term: "Registo",
    domain_purchase_detail_term_value: "1 a 3 anos",
    domain_purchase_detail_email: "Email",
    domain_purchase_detail_email_value: "Pronto para o Aster Mail",
    domain_purchase_taken_short: "Registado por outra pessoa",
    domain_purchase_unchecked_short: "Tente novamente daqui a pouco",
    domain_purchase_progress_title: "A configurar {{domain}}",
    domain_purchase_step_payment: "Pagamento recebido",
    domain_purchase_step_registering: "A reservar o seu domínio",
    domain_purchase_step_dns: "A configurar os registos DNS",
    domain_purchase_step_activating: "A preparar as suas caixas de correio",
    domain_purchase_step_done: "Domínio ativo",
    domain_purchase_done_note: "Já pode criar endereços neste domínio.",
    domain_purchase_slow_note:
      "Está a demorar mais do que o normal. Vamos concluir em segundo plano e avisá-lo por e-mail.",
    domain_purchase_refunded:
      "Este domínio ficou indisponível antes de o conseguirmos registar. O seu pagamento foi reembolsado.",
    domain_purchase_try_instead: "Experimente uma destas alternativas",
    domain_purchase_empty_subtitle:
      "Introduza uma palavra, um nome ou um domínio completo. Verificamos todas as extensões que vendemos e mostramos as que estão disponíveis.",
    domain_purchase_empty_included:
      "Todos os domínios incluem DNS configurado automaticamente, endereços ilimitados e privacidade WHOIS quando o registo o permite.",
    domain_purchase_terms_inline:
      "Os domínios são registados através da NameSilo. Ao comprar, aceita os {{aster}}, {{registrar}} e {{icann}}. Os registos são definitivos assim que o domínio é criado.",
    domain_purchase_empty_title: "Introduza um nome para começar a pesquisar",
    domain_purchase_search_failed:
      "Não foi possível concluir a pesquisa. Tente novamente.",
    domain_purchase_search_rate_limited:
      "Demasiadas pesquisas. Tente novamente dentro de um minuto.",
    domain_purchase_retry: "Tentar novamente",
    domain_purchase_step_choose: "Escolha um nome",
    domain_purchase_step_checkout: "Pagamento",
    domain_purchase_step_activate: "Ativação",
    domain_purchase_steps_label: "Passos da compra",
    domain_dns_checked: "Registos verificados",
    domain_dns_records_load_failed:
      "Não foi possível carregar os registos deste domínio.",
    domain_dns_record_found: "Encontrado",
    domain_dns_record_missing: "Ainda não encontrado",
    domain_dns_check_records: "Verificar registos",
    domain_dns_filter_placeholder: "Filtrar domínios",
    domain_dns_preview_title: "Registos que o Aster adiciona por si",
    domain_dns_preview_desc:
      "Quando compra um domínio, o Aster cria estes registos para que o seu email funcione de imediato. Pode adicionar registos para um site ou outros serviços ao lado deles.",
    domain_dns_preview_mx:
      "Entrega o email enviado para o seu domínio na sua caixa do Aster.",
    domain_dns_preview_spf:
      "Indica os servidores que podem enviar email a partir do seu domínio.",
    domain_dns_preview_dkim:
      "Assina o seu email enviado para que outros fornecedores o possam verificar.",
    domain_dns_preview_dmarc:
      "Diz aos outros fornecedores o que fazer com email que falsifica o seu domínio.",
    domain_settings_defaults_title: "Incluído em todos os domínios",
    domain_settings_registrar: "Registador",
    domain_settings_registrar_desc:
      "NameSilo, um registador acreditado pela ICANN. Para transferir um domínio, contacte o suporte.",
    domain_settings_payments: "Pagamentos",
    domain_dns_connect_domain: "Ligar um domínio seu",
    domain_dns_empty_desc:
      "Compre um domínio ou ligue um seu para gerir aqui os registos DNS.",
    domain_dns_empty_title: "Ainda sem domínios",
    domain_dns_filter_empty: "Nenhum domínio corresponde ao filtro.",
    domain_dns_connected_desc:
      "Estes domínios usam outro fornecedor de DNS. Adicione lá estes registos e depois verifique-os aqui.",
    domain_dns_connected_title: "Domínios ligados",
    domain_dns_status_ready: "Todos os registos encontrados",
    domain_dns_status_partial: "{{found}} de {{total}} registos encontrados",
    domain_dns_show_records: "Mostrar registos",
    domain_dns_hide_records: "Ocultar registos",
    domain_dns_expires_soon:
      "Expira a {{date}} e não será renovado automaticamente. Renove-o para manter o domínio.",
    domain_purchase_intro_title: "Encontre o seu domínio de e-mail",
    domain_purchase_intro_sub:
      "Responda a duas perguntas para ver que domínios estão disponíveis.",
    domain_purchase_intro_name_q:
      "Que nome pretende? A sua empresa, o seu projeto ou o seu próprio nome.",
    domain_purchase_intro_name_ph:
      "Introduza um nome, como cafedoporto ou alexcarter",
    domain_purchase_intro_tld_q: "Alguma terminação favorita?",
    domain_purchase_intro_cta: "Mostrar domínios disponíveis",
    domain_purchase_intro_skip: "Ignorar e pesquisar",
    domain_purchase_intro_replay: "Mostrar o início guiado novamente",
    domain_purchase_intro_examples: "Ou comece com um exemplo",
    domain_purchase_intro_tld_title: "Agora escolha uma terminação",
    domain_purchase_intro_tld_sub:
      "A terminação muda o preço e a personalidade do seu endereço. Se não tiver a certeza, deixe Todas selecionado para ver tudo o que se adequa.",
    domain_purchase_results_for: "Resultados para {{name}}",
    domain_purchase_results_for_sub:
      "Escolha um domínio. O pagamento demora cerca de um minuto e o seu novo endereço pode receber e-mails assim que terminar.",
    domain_purchase_change_name: "Alterar nome",
    domain_purchase_purchased_desc:
      "Os domínios comprados através da Aster aparecem aqui e funcionam automaticamente como domínios personalizados. Escolha um nome, pague e comece a usá-lo de imediato.",
    domain_purchase_filter_price: "Preço máximo",
    domain_purchase_filter_price_any: "Qualquer preço",
    domain_purchase_more_suggestions: "Gerar mais ideias",
    domain_purchase_sort_by: "Ordenar por",
    domain_purchase_results_heading: "Resultados",
    domain_purchase_total_results: "{{count}} resultados no total",
    domain_purchase_total_results_one: "{{count}} resultado no total",
    domain_purchase_save_percent: "Poupe {{percent}}%",
    domain_purchase_cart: "Carrinho",
    domain_purchase_add_to_cart_short: "Adicionar ao carrinho",
    domain_purchase_cart_empty: "O seu carrinho está vazio",
    domain_purchase_cart_empty_hint:
      "Pesquise um nome e selecione Adicionar ao carrinho.",
    domain_purchase_cart_first_year: "Total do primeiro ano",
    domain_purchase_nav_pricing: "Preços",
    domain_purchase_nav_connect: "Ligar um domínio",
    domain_purchase_nav_search: "Pesquisar um domínio",
    domain_purchase_pricing_filter: "Filtrar extensões",
    domain_purchase_pricing_empty:
      "Nenhuma extensão corresponde à sua pesquisa.",
    domain_purchase_sample_prices:
      "Preços de exemplo para {{name}}. Pesquise o seu domínio para ver o preço.",
    domain_transfer_in_support:
      "Contactar o suporte sobre a transferência de um domínio",
    domain_transfer_in_subject: "Transferir um domínio para a Aster",
    domain_purchase_prices_failed:
      "Não foi possível carregar os preços. Tente mais tarde.",
    domain_purchase_withdrawal_notice:
      "A Aster inicia o registo assim que paga. Depois de o domínio ser registado, não pode desistir da encomenda nem obter reembolso.",
    domain_purchase_auto_renew_consent:
      "Autoriza a Aster a cobrar {{price}} no seu cartão todos os anos quando o domínio for renovado. Pode desativar a renovação automática em Os meus domínios a qualquer momento.",
    domain_purchase_cart_aria: "Carrinho, {{count}} domínios",
    domain_purchase_cart_aria_one: "Carrinho, {{count}} domínio",
    domain_purchase_add_to_cart: "Adicionar {{domain}} ao carrinho",
    domain_purchase_remove_from_cart: "Remover {{domain}} do carrinho",
    domain_purchase_checkout: "Finalizar compra",
    domain_purchase_one_domain: "1 domínio",
    domain_purchase_n_domains: "{{count}} domínios",
    domain_purchase_cart_full:
      "O seu carrinho comporta até {{count}} domínios.",
    domain_purchase_search_button: "Pesquisar",
    domain_purchase_popular_endings: "Extensões populares",
    domain_purchase_pricing_heading: "Preços de domínios",
    domain_purchase_col_ending: "Extensão",
    domain_purchase_col_register: "Registo",
    domain_purchase_placeholder_tld: "Pesquise um domínio {{tld}}",
    domain_purchase_order_summary: "Resumo do pedido",
    domain_purchase_summary_whois: "Privacidade WHOIS",
    domain_purchase_summary_dns: "Configuração automática de DNS",
    domain_purchase_summary_included: "Incluído",
    domain_purchase_summary_not_available: "Não disponível",
    domain_purchase_total_today: "Total hoje",
    domain_purchase_secure_checkout: "Pagamento seguro com Stripe",
    domain_purchase_my_domains: "Os meus domínios",
    domain_purchase_nav_group: "Domínios",
    domain_purchase_nav_dns: "Gestão de DNS",
    domain_purchase_dns_desc:
      "Edite os registos DNS dos domínios que comprou através da Aster.",
    domain_purchase_dns_empty_desc:
      "Quando comprar um domínio, pode gerir os registos DNS aqui.",
    domain_purchase_settings_renewal_title: "Renovação",
    domain_purchase_settings_renewal_desc:
      "Escolha os domínios que são renovados automaticamente antes de expirarem.",
    domain_purchase_settings_addresses_title: "Endereços e envio",
    domain_purchase_settings_addresses_desc:
      "Crie endereços, configure um endereço catch-all e verifique o estado do DNS nas Definições.",
    domain_purchase_orders_error:
      "Não foi possível carregar os seus domínios. Tente novamente.",
    domain_purchase_hero_title: "Encontre um domínio para o seu e-mail",
    domain_purchase_hero_title_accent: "domínio",
    domain_purchase_tld_kind_generic:
      "Terminação genérica. Qualquer pessoa a pode registar.",
    domain_purchase_tld_kind_https:
      "Terminação genérica. Os sites têm de usar HTTPS, e o e-mail funciona normalmente.",
    domain_purchase_tld_kind_country_open:
      "Código de país de {{country}}, aberto a qualquer pessoa no mundo.",
    domain_purchase_tld_kind_country_local:
      "Código de país de {{country}}. O registo pode exigir morada ou presença local.",
    domain_purchase_tld_info_label: "Sobre .{{tld}}",
    domain_purchase_hero_sub:
      "Pesquise um nome e o Aster configura o domínio para o seu e-mail.",
    domain_purchase_buy_action: "Comprar",
    domain_purchase_buy_domain: "Comprar {{domain}}",
    domain_purchase_included_heading: "Tudo incluído com o seu domínio",
    domain_purchase_renew: "Renovar",
    domain_purchase_manage: "Gerir",
    domain_purchase_manage_description:
      "Reveja este registo e renove-o antes de expirar.",
    domain_purchase_manage_status: "Estado",
    domain_purchase_manage_status_active: "Ativo",
    domain_purchase_manage_status_expiring: "Expira em breve",
    domain_purchase_manage_registered: "Registado",
    domain_purchase_manage_expires: "Expira",
    domain_purchase_manage_term: "Duração",
    domain_purchase_manage_paid: "Pago",
    domain_purchase_manage_auto_renew_note:
      "Este domínio não é renovado automaticamente. Para o manter, renove-o antes da data de expiração.",
    domain_purchase_auto_renew_label: "Renovar automaticamente",
    domain_purchase_auto_renew_hint:
      "A Aster cobra o seu cartão uma vez por ano e envia-lhe o preço por e-mail 15 dias antes de cada cobrança. Pode desativar a renovação automática em Os meus domínios a qualquer momento.",
    domain_purchase_manage_auto_renew_on_note:
      "A Aster cobra o cartão guardado 30 dias antes da data de expiração e envia-lhe o preço por e-mail 15 dias antes.",
    domain_purchase_manage_auto_renew_error:
      "Não foi possível atualizar a renovação automática. Tente novamente.",
    domain_purchase_manage_dns: "Gerir DNS",
    domain_purchase_manage_support_note:
      "Para questões sobre faturação ou um reembolso, contacte o suporte.",
    domain_purchase_manage_support_subject: "Ajuda com {{domain}}",
    domain_manage_tab_registration: "Registo",
    domain_manage_summary_renews: "Ativo até {{date}}. Renova automaticamente.",
    domain_manage_summary_expires:
      "Ativo até {{date}}. Renove-o antes disso para o manter.",
    domain_manage_summary_lapsed: "Expirou a {{date}}.",
    domain_manage_dns_note:
      "Adicione registos para o seu site, verificações e outros serviços. As alterações costumam aplicar-se em menos de uma hora.",
    domain_manage_dns_unavailable:
      "O Aster não aloja o DNS deste domínio, por isso gira os registos onde o registou.",
    domain_manage_open_mail_setup: "Abrir configuração de correio",
    domain_manage_renew_title: "Renovar agora",
    domain_manage_renew_hint:
      "Pague o próximo período agora em vez de esperar pela data de renovação.",
    domain_manage_details_title: "Detalhes",
    domain_manage_renewal_title: "Renovação",
    domain_manage_help_title: "Transferência e suporte",
    domain_manage_support_hint:
      "Envie um email à nossa equipa sobre faturação, transferências ou DNS deste domínio.",
    domain_manage_back_to_list: "Voltar a Os meus domínios",
    domain_manage_missing_title: "Domínio não encontrado",
    domain_manage_missing_desc:
      "Este domínio não está na sua conta ou não foi possível carregá-lo. Volte à lista e tente novamente.",
    domain_manage_dns_unavailable_title: "O DNS não é gerido aqui",
    domain_transfer_button: "Transferir",
    domain_transfer_title: "Transferir domínio",
    domain_transfer_hint:
      "Mova este domínio para outro registador. O suporte envia o código de transferência para a sua caixa de entrada do Aster.",
    domain_transfer_message:
      "Para mover {{domain}} para outro registador, precisa de um código de transferência. Ao continuar, a Aster abre um e-mail para o suporte. O suporte confirma que o pedido veio desta conta e envia o código para a sua caixa de entrada da Aster. As transferências demoram normalmente 5 a 7 dias depois de as iniciar no novo registador.",
    domain_transfer_locked_message:
      "Os registadores não permitem transferências nos {{count}} dias seguintes ao registo. Pode pedir a transferência de {{domain}} a partir de {{date}}.",
    domain_transfer_confirm: "Escrever ao suporte",
    domain_transfer_email_subject: "Pedido de transferência de {{domain}}",
    domain_transfer_email_body:
      "Pretendo transferir {{domain}} para outro registador. Envie o código de transferência para este endereço.\n\nID da encomenda: {{order_id}}\nNovo registador:",
    purchased_dns_title: "Registos DNS",
    purchased_dns_lock_frozen:
      "A edição está em pausa para este domínio. Contacte o suporte para saber mais.",
    purchased_dns_lock_payment:
      "A edição está desativada porque o pagamento deste domínio foi revertido.",
    purchased_dns_lock_lapsed:
      "A edição está desativada porque este domínio expirou. Renove-o para fazer alterações.",
    purchased_dns_lock_suspended:
      "A edição está desativada porque este domínio está suspenso.",
    purchased_dns_lock_editing_off:
      "Pode ver estes registos, mas a edição não está disponível de momento.",
    purchased_dns_no_zone:
      "O Aster não gere os registos DNS deste domínio. Para os alterar, contacte o suporte.",
    purchased_dns_unlock_title: "Confirme que é você",
    purchased_dns_add: "Adicionar registo",
    purchased_dns_add_title: "Adicionar registo",
    purchased_dns_edit_title: "Editar registo",
    purchased_dns_added: "Registo adicionado",
    purchased_dns_updated: "Registo atualizado",
    purchased_dns_deleted: "Registo eliminado",
    purchased_dns_delete_title: "Eliminar registo?",
    purchased_dns_delete_message:
      "O registo {{type}} de {{name}} deixa de ser resolvido pouco depois de o eliminar.",
    purchased_dns_edit_record: "Editar registo {{type}} de {{name}}",
    purchased_dns_copy_record: "Copiar o valor do registo {{type}} de {{name}}",
    purchased_dns_mail_group_tip:
      "A Aster gere estes registos para que o seu e-mail continue a funcionar. Não os pode editar nem eliminar.",
    purchased_dns_empty: "Ainda não adicionou nenhum registo.",
    purchased_dns_limit_reached:
      "Este domínio tem o máximo de {{count}} registos. Elimine um para adicionar outro.",
    purchased_dns_col_type: "Tipo",
    purchased_dns_col_name: "Nome",
    purchased_dns_col_content: "Conteúdo",
    purchased_dns_col_ttl: "TTL",
    purchased_dns_col_actions: "Ações",
    purchased_dns_host_hint:
      "Utilize @ para o próprio domínio ou introduza um subdomínio, como www.",
    purchased_dns_field_ipv4: "Endereço IPv4",
    purchased_dns_field_ipv6: "Endereço IPv6",
    purchased_dns_field_target: "Destino",
    purchased_dns_field_content: "Conteúdo",
    purchased_dns_field_mail_server: "Servidor de correio",
    purchased_dns_field_caa_value: "Valor",
    purchased_dns_field_priority: "Prioridade",
    purchased_dns_field_weight: "Peso",
    purchased_dns_field_port: "Porta",
    purchased_dns_field_flags: "Sinalizadores",
    purchased_dns_field_tag: "Etiqueta",
    purchased_dns_ttl_one_hour: "1 hora",
    purchased_dns_ttl_hours: "{{count}} horas",
    purchased_dns_ttl_one_day: "1 dia",
    purchased_dns_ttl_days: "{{count}} dias",
    purchased_dns_error_required: "Preencha este campo.",
    purchased_dns_error_host:
      "Introduza um nome válido. Utilize letras, números, hífenes e carateres de sublinhado, com até 63 carateres por etiqueta.",
    purchased_dns_error_protected_host:
      "Este nome está reservado para registos da Aster Mail.",
    purchased_dns_error_apex_mx:
      "Os registos de correio do próprio domínio são geridos pela Aster. Em alternativa, adicione registos MX num subdomínio.",
    purchased_dns_error_apex_cname:
      "Um registo CNAME não pode usar o próprio domínio. Em alternativa, utilize um registo A ou AAAA.",
    purchased_dns_error_apex_spf:
      "A Aster já publica um registo SPF para este domínio, e um domínio só pode ter um.",
    purchased_dns_error_value: "Verifique o valor e tente novamente.",
    purchased_dns_error_ip: "Introduza um endereço IP válido.",
    purchased_dns_error_ipv4:
      "Introduza um endereço IPv4 válido, como 203.0.113.10.",
    purchased_dns_error_ipv6:
      "Introduza um endereço IPv6 válido, como 2001:db8::1.",
    purchased_dns_error_private_ip:
      "Introduza um endereço IP público. Os endereços privados, locais e reservados não são acessíveis a partir da Internet.",
    purchased_dns_error_target:
      "Introduza um nome de anfitrião válido, como example.com.",
    purchased_dns_error_cname_self:
      "Um registo CNAME não pode apontar para o próprio nome.",
    purchased_dns_error_cname_conflict:
      "Um nome com um registo CNAME não pode ter outros registos. Remova primeiro os outros registos ou escolha outro nome.",
    purchased_dns_error_txt_length:
      "O conteúdo TXT pode ter até 2048 carateres.",
    purchased_dns_error_txt_chars:
      "O conteúdo TXT só pode usar carateres imprimíveis padrão, sem aspas nem barras invertidas.",
    purchased_dns_error_ttl: "Escolha um TTL da lista.",
    purchased_dns_error_priority: "Introduza uma prioridade de 0 a 65535.",
    purchased_dns_error_weight: "Introduza um peso de 0 a 65535.",
    purchased_dns_error_port: "Introduza uma porta de 1 a 65535.",
    purchased_dns_error_srv_host:
      "Um nome SRV começa pelo serviço e pelo protocolo, como _sip._tcp.",
    purchased_dns_error_caa_flags: "Escolha 0 ou 128 para os sinalizadores.",
    purchased_dns_error_caa_tag:
      "Escolha issue, issuewild ou iodef para a etiqueta.",
    purchased_dns_error_caa_value:
      "Introduza um valor com até 255 carateres, sem aspas nem barras invertidas.",
    purchased_dns_error_duplicate: "Este registo já existe.",
    purchased_dns_error_too_many:
      "Este domínio tem o número máximo de registos. Elimine um para adicionar outro.",
    purchased_dns_error_protected_record:
      "A Aster gere este registo, por isso não o pode alterar.",
    purchased_dns_error_type_change:
      "Não pode alterar o tipo de um registo. Em alternativa, elimine-o e adicione um novo registo.",
    purchased_dns_error_locked: "A edição está desativada para este domínio.",
    purchased_dns_error_busy: "O registador está ocupado.",
    purchased_dns_error_not_found: "Este registo já não existe.",
    purchased_dns_error_rate_limited:
      "Está a fazer alterações demasiado depressa.",
    purchased_dns_error_retry_in:
      "{{message}} Tente novamente dentro de {{count}} segundos.",
    purchased_dns_error_retry_in_one:
      "{{message}} Tente novamente dentro de {{count}} segundo.",
    purchased_dns_ttl_seconds: "{{count}} segundos",
    purchased_dns_filter_placeholder: "Filtrar registos",
    purchased_dns_filter_no_results: "Nenhum registo corresponde ao filtro.",
    purchased_dns_keep_editing: "Continuar a editar",
    purchased_dns_error_unlock_failed:
      "Não foi possível ativar a edição. Tente novamente.",
    purchased_dns_error_generic:
      "Não foi possível guardar a alteração. Tente novamente.",
    purchased_dns_load_failed:
      "Não foi possível carregar os registos DNS. Tente novamente.",
    purchased_dns_records_count: "{{count}} registos",
    purchased_dns_records_filtered: "{{shown}} de {{count}}",
    purchased_dns_records_count_one: "{{count}} registo",
    purchased_dns_managed: "Gerido pelo Aster Mail",
    domain_purchase_exact_match: "Correspondência exata",
    domain_purchase_included_with: "Inclui:",
    domain_purchase_done_next: "Mais opções",
    domain_purchase_done_eyebrow: "Compra concluída",
    domain_purchase_done_renews: "Registado até {{date}}",
    domain_purchase_done_address_hint:
      "Envie e receba emails em voce@{{domain}}.",
    domain_purchase_done_dns_hint:
      "Aponte o seu domínio para um site ou adicione outros registos.",
    domain_purchase_done_registration: "Ver registo do domínio",
    domain_purchase_done_registration_hint:
      "Consulte a renovação, a renovação automática e as opções de transferência.",
    purchased_dns_unlock_description:
      "Para guardar alterações nos seus registos DNS, confirme que é você. Não voltará a ser pedido durante 15 minutos.",
    domain_purchase_filter_all: "Todos",
    domain_purchase_filter_available: "Disponíveis",
    domain_purchase_filter_taken: "Ocupados",
    domain_purchase_sort_label: "Ordenar",
    domain_purchase_sort_relevance: "Relevância",
    domain_purchase_sort_price_low: "Preço: do menor para o maior",
    domain_purchase_sort_price_high: "Preço: do maior para o menor",
    domain_purchase_sort_az: "Nome: de A a Z",
    domain_purchase_sort_discount: "Maior desconto",
    domain_purchase_show_more: "Mostrar mais resultados",
    domain_purchase_results_count: "{{count}} resultados",
    domain_purchase_discount_tooltip:
      "Preço promocional do primeiro ano do nosso registador. Depois renova por {{price}} ao ano.",
    domain_purchase_purchased_info:
      "Estes são os domínios que comprou através da Aster. Registamo-los por si com privacidade WHOIS quando o registo o permite, configuramos automaticamente todo o DNS de e-mail e pode criar endereços neles de imediato. Cada um só é renovado com a sua aprovação. Se mais tarde quiser mover um domínio para outro registador, a nossa equipa de suporte trata da transferência. A ICANN bloqueia os registos novos durante os primeiros 60 dias.",
    domain_purchase_dont_have: "Não tem um domínio? Compre um aqui.",
    domain_purchase_sort_price: "Menor preço",
    domain_purchase_leave_title: "Sair do Aster Mail?",
    domain_purchase_leave_message:
      "Este link abre {{host}} num novo separador.",
    domain_purchase_purchased_label: "Domínios comprados",
    domain_purchase_purchased_empty: "Nenhum domínio comprado ainda",
    domain_purchase_renewal_empty_desc:
      "Depois de comprar um domínio, pode ativar aqui a renovação automática para que nunca expire.",
    domain_purchase_purchased_expires: "Expira em {{date}}",
    domain_purchase_purchased_in_progress: "A configurar...",
    domain_purchase_purchased_awaiting: "A aguardar pagamento",
    domain_purchase_awaiting_note:
      "Ainda não recebemos o seu pagamento. Conclua o pagamento para finalizar o seu pedido, ou feche esta janela e pague mais tarde em Domínios comprados.",
    domain_purchase_done_warmup:
      "O DNS do seu domínio pode demorar até uma hora a propagar-se pela internet, e os grandes fornecedores de e-mail tratam domínios novos com cautela no início. A entregabilidade melhora à medida que o seu domínio ganha histórico.",
    domain_purchase_create_first_address: "Crie o seu primeiro endereço",
    domain_purchase_progress_note:
      "Estamos a preparar {{domain}}. Normalmente demora cerca de um minuto.",
    domain_purchase_complete_cta: "Concluir compra",
    domain_purchase_open_checkout: "Abrir o pagamento novamente",
    domain_purchase_cancel_payment_title: "Cancelar este pagamento?",
    domain_purchase_cancel_payment_message:
      "Tem a certeza de que quer cancelar este pagamento do domínio personalizado?",
    domain_purchase_cancel_payment_confirm: "Cancelar pagamento",
    domain_purchase_cancel_payment_keep: "Manter pagamento",
    domain_purchase_purchased_lapsed: "Expirado - comprar novamente",
    domain_purchase_error_paused:
      "As compras de domínios estão em pausa durante alguns minutos. Tente novamente dentro de momentos.",
    domain_purchase_error_not_allowed:
      "Este domínio não está disponível na sua conta neste momento. Tente outro nome ou contacte o suporte.",
    domain_purchase_order_expired:
      "Este pedido expirou antes do pagamento. Inicie uma nova compra para obter o domínio.",
    domain_purchase_order_lapsed:
      "Este domínio atingiu a data de expiração e já não está ativo. Compre-o novamente para o recuperar.",
    domain_purchase_terms_notice:
      "A Aster regista o domínio em seu nome através do nosso registador parceiro, e o preço de renovação é sempre apresentado antes de pagar. Se alguma vez deixar um domínio expirar, o registador pode cobrar uma taxa de recuperação para o reaver.",
    domain_purchase_terms_aster: "Termos de serviço da Aster",
    domain_purchase_terms_registrar: "Termos e condições da NameSilo",
    domain_purchase_terms_icann:
      "Direitos e responsabilidades dos titulares de registo da ICANN",
    domain_purchase_detail_privacy_title: "Privado por predefinição",
    domain_purchase_detail_public_whois_title: "Dados WHOIS públicos",
    domain_purchase_whois_public_notice:
      "O registo de .{{tld}} não permite privacidade WHOIS. A Aster regista o domínio com os dados de contacto da empresa, por isso as suas informações pessoais não são publicadas.",
    domain_purchase_detail_setup_title: "Sem configuração",
    domain_purchase_detail_instant_title: "Pronto em segundos",
    domain_purchase_detail_ownership_title: "Seu para sempre",
    allowlist_popup_description:
      "Os e-mails deste remetente ou domínio nunca serão marcados como spam e chegarão sempre à sua caixa de entrada.",
    block_sender_popup_description:
      "E-mails deste remetente serão automaticamente filtrados da sua caixa de entrada.",
    show_badges_in_signature_description:
      "Mostrar as suas medalhas na área de assinatura dos e-mails enviados.",
    import_oauth_description:
      "Ligue uma conta para importar todos os e-mails dela, incluindo os arquivados, os enviados e as etiquetas. O Gmail liga-se com uma palavra-passe de aplicação e o Outlook liga-se quando inicia sessão na sua conta. As caixas de correio grandes podem demorar alguns dias a ser importadas.",
    import_manual_step_1:
      "Exporte os seus e-mails do seu fornecedor atual como ficheiros MBOX, EML ou PST",
    import_manual_step_2:
      "Para Gmail, use o Google Takeout. Para Outlook, exporte como PST ou MBOX",
    import_manual_step_3:
      'Selecione o seu fornecedor acima e clique em "Manual" para enviar os seus ficheiros',
    import_manual_step_4:
      "Os seus e-mails são encriptados no seu dispositivo antes de serem armazenados",
    vacation_reply_locked:
      "As respostas de férias permitem enviar respostas automáticas quando estiver ausente",
    catch_all_locked:
      "O catch-all recebe e-mails enviados para qualquer endereço no seu domínio",
    auto_forward_locked:
      "Encaminhe automaticamente e-mails recebidos para outro endereço",
    subscription_manager_locked:
      "Faça a gestão das subscrições de newsletters e cancele subscrições em massa",
    quiet_hours_locked:
      "Silencie as notificações durante as horas que escolher.",
    folder_lock_locked:
      "Proteja pastas sensíveis com uma palavra-passe adicional",
    key_rotation_locked:
      "Defina intervalos personalizados para rotação automática de chaves de encriptação",
    receipt_tracking_locked:
      "Extraia automaticamente detalhes de compra dos e-mails de recibos",
    ghost_aliases: "Aliases fantasma",
    rotate_encryption_keys: "Renovar chaves de encriptação",
    key_rotation_required: "Rotação de chaves necessária",
    forward_secrecy_protection: "Proteção de sigilo futuro",
    keys_rotated_successfully: "Chaves renovadas",
    encryption_keys_updated: "As suas chaves de encriptação foram atualizadas",
    current_key_age: "Idade da chave atual",
    rotating: "A renovar...",
    rotate_keys: "Renovar chaves",
    key_rotation_prune_warning:
      "Esta renovação remove as suas {{count}} chaves mais antigas. Depois disso, não conseguirá abrir e-mails encriptados apenas com essas chaves, e esta ação é irreversível.",
    key_rotation_prune_warning_one:
      "Esta renovação remove a sua chave mais antiga. Depois disso, não conseguirá abrir e-mails encriptados apenas com essa chave, e esta ação é irreversível.",
    key_rotation_history_kept:
      "A sua conta mantém as suas chaves anteriores, pelo que os e-mails que já tem continuam legíveis.",
    bulk_unsubscribe: "Cancelamento em massa",
    senders_unsubscribed: "{{ count }} remetentes com subscrição cancelada",
    senders_unsubscribed_one: "{{ count }} remetente com subscrição cancelada",
    opened_in_browser:
      "{{ count }} arquivados - confirmação manual pode ser necessária",
    could_not_unsubscribe:
      "Não foi possível cancelar a subscrição de {{ count }}",
    some_messages_not_archived: "Algumas mensagens não foram arquivadas",
    unsubscribing: "A cancelar subscrição...",
    scanning: "A analisar...",
    all_clear: "Tudo limpo",
    no_subscriptions_found: "Nenhuma subscrição encontrada",
    rotate_keys_description_manual:
      "Introduza a sua palavra-passe para renovar as suas chaves de encriptação.",
    rotate_keys_description_required:
      "As suas chaves de encriptação têm de ser renovadas. Introduza a sua palavra-passe para gerar novas chaves.",
    trusted_devices: "Dispositivos confiáveis",
    trusted_devices_description:
      "Aplicações para computador e dispositivos móveis que emparelhou com a sua conta. Revogar um dispositivo termina a sessão nele e elimina a respetiva chave de cofre local.",
    trusted_devices_empty: "Ainda não há dispositivos emparelhados.",
    trusted_devices_revoke: "Revogar",
    trusted_devices_never: "Nunca",
    trusted_devices_created: "Emparelhado",
    trusted_devices_last_seen: "Visto por último",
    trusted_devices_revoke_confirm: "Revogar {{ name }}?",
    trusted_devices_revoke_all: "Revogar todos",
    trusted_devices_revoke_all_confirm: "Revogar todos os dispositivos?",
    trusted_devices_revoked_all_toast: "Todos os dispositivos revogados",
    bridge: "Bridge",
    bridge_description:
      "Ligue o Aster a qualquer cliente de e-mail IMAP ou SMTP",
    bridge_download_windows: "Transferir para Windows",
    bridge_download_msi: "MSI",
    bridge_app_name: "Aster Bridge",
    bridge_windows_name: "Windows",
    bridge_windows_desc:
      "Transfira o instalador e execute o Aster Bridge no seu computador com Windows.",
    bridge_linux_name: "Linux",
    bridge_linux_desc:
      "Pacotes AppImage, .deb e .rpm disponíveis para as principais distribuições.",
    bridge_linux_cta: "Transferir AppImage",
    bridge_linux_deb_link: ".deb",
    bridge_linux_rpm_link: ".rpm",
    bridge_linux_pacman_link: "Arch Linux",
    bridge_linux_appimage_arm64_link: "AppImage",
    bridge_linux_deb_arm64_link: ".deb",
    bridge_linux_rpm_arm64_link: ".rpm",
    bridge_other_formats: "Outros formatos",
    bridge_arch_x64: "x86-64",
    bridge_arch_arm64: "ARM64",
    bridge_format_msi_desc: "Para instalações geridas com política de grupo",
    bridge_format_appimage_desc: "Funciona na maioria das distribuições",
    bridge_format_deb_desc: "Debian, Ubuntu e derivadas",
    bridge_format_rpm_desc: "Fedora, RHEL e openSUSE",
    bridge_format_pacman_desc: "Arch Linux e derivadas",
    bridge_download_started: "Transferência iniciada",
    bridge_download_failed:
      "A transferência não foi iniciada. Tente novamente.",
    bridge_support_help_desc:
      "Guias de configuração e respostas a perguntas frequentes",
    bridge_support_discord_desc:
      "Fale com a equipa e com outras pessoas que usam o Aster",
    bridge_support_reddit_desc:
      "Acompanhe os anúncios e participe das discussões",
    bridge_support_github_desc: "Leia o código-fonte e comunique um problema",
    bridge_all_platforms: "Todas as plataformas",
    bridge_upgrade_headline:
      "Use seu cliente de e-mail favorito com {{ plan }}",
    bridge_upgrade_benefit_clients:
      "E quase qualquer outra aplicação de e-mail. Se for compatível com IMAP e SMTP, funciona com o Aster Bridge.",
    bridge_upgrade_benefit_local:
      "É executado localmente, por isso o seu e-mail continua encriptado",
    bridge_upgrade_benefit_platforms:
      "Disponível no Windows, no macOS e no Linux",
    bridge_upgrade_benefit_cli:
      "Inclui uma versão de linha de comandos para servidores",
    bridge_cli_download_windows: "Transferir arquivo para Windows",
    bridge_cli_download_macos: "Transferir arquivo para macOS",
    bridge_cli_download_linux: "Transferir arquivo para Linux",
    bridge_cli_install_hint:
      "Transfira o ficheiro comprimido para a sua plataforma, extraia-o e mova o binário para o seu PATH.",
    bridge_cli_install_hint_windows:
      "Transfira o ficheiro comprimido, extraia-o e adicione a pasta ao seu PATH.",
    bridge_cli_copy_command: "Copiar os comandos de instalação",
    bridge_cli_shell_powershell: "PowerShell",
    bridge_cli_shell_terminal: "Terminal",
    bridge_upgrade_summary:
      "O Aster Bridge está incluído no Star e em todos os planos superiores.",
    bridge_cli_docs_link: "Ler o guia da linha de comandos",
    bridge_cli_name: "Linha de comandos",
    bridge_cli_desc:
      "Execute o aster-bridge sem janela, num servidor ou por SSH.",
    bridge_cli_windows_link: "Windows",
    bridge_cli_macos_link: "macOS",
    bridge_cli_linux_link: "Linux (x86-64)",
    bridge_cli_linux_arm64_link: "Linux (ARM64)",
    bridge_macos_name: "macOS",
    bridge_macos_desc:
      "Transfira o DMG universal para Macs com Apple Silicon e Intel.",
    bridge_macos_cta: "Transferir para macOS",
    bridge_coming_soon: "Em breve",
    bridge_info_link: "Saiba mais",
    bridge_popover_description:
      "Uma app leve que é executada no seu computador. Desencripta o seu correio localmente e disponibiliza-o através de IMAP e SMTP padrão, para que qualquer cliente de email se possa ligar.",
    bridge_installations: "Instalações ligadas",
    bridge_installations_description:
      "Cada entrada é uma aplicação Bridge associada à sua conta. Revogá-la desliga todos os clientes de e-mail que utilizam essa instalação.",
    bridge_installations_empty: "Nenhuma instalação do Bridge ligada.",
    bridge_revoke_title: "Revogar instalação?",
    bridge_revoke_message:
      "Isto desliga {{ name }} e todos os clientes de e-mail que o utilizam. Para voltar a ligar, emparelhe o Bridge novamente.",
    bridge_revoke_all_message:
      "Isto desliga todas as instalações do Bridge e os clientes de e-mail que as utilizam.",
    bridge_active_now: "Ativo agora",
    bridge_support_title: "Precisa de ajuda?",
    bridge_support_description:
      "Obtenha ajuda para configurar o Aster Bridge com o seu cliente de e-mail.",
    bridge_support_help: "Centro de ajuda",
    bridge_support_discord: "Comunidade Discord",
    bridge_support_x: "Seguir no X",
    bridge_support_github: "GitHub",
    bridge_support_reddit: "Reddit",
    desktop_bridge_title: "Cliente de e-mail para computador",
    desktop_bridge_description_short:
      "Transfira o Aster Bridge para o seu computador.",
    desktop_bridge_description:
      "Use o Aster com o Thunderbird, o Apple Mail, o Outlook ou qualquer cliente IMAP/JMAP. O Aster Bridge é executado no seu computador, desencripta aí o seu correio e entrega-o ao seu cliente de email.",
    desktop_bridge_set_up: "Configurar {{ client }}",
    desktop_bridge_install_hint:
      "O Aster Bridge tem de estar instalado e em execução. Transfira-o em Definições > Importar e exportar > Bridge.",
    desktop_bridge_not_opened:
      "O Aster Bridge não abriu. Confirme que está instalado e em execução, ou transfira-o em Definições > Importar e exportar > Bridge.",
    desktop_bridge_opening: "A abrir o Aster Bridge...",
    desktop_bridge_upgrade_title: "Use o seu cliente de e-mail preferido",
    desktop_bridge_upgrade_description:
      "Ligue o Apple Mail, o Thunderbird ou o Outlook ao Aster com o Aster Bridge. Disponível no plano Star e superiores.",
    desktop_bridge_upgrade_cta: "Mudar para o Star",
    security_keys: "Chaves de segurança",
    security_keys_description:
      "Use chaves de segurança físicas ou chaves de acesso para iniciar sessão",
    add_security_key: "Adicionar chave de segurança",
    no_security_keys: "Nenhuma chave de segurança registada",
    security_keys_desktop_note:
      "As chaves de segurança podem ser adicionadas na aplicação web da Aster em app.astermail.org. Ainda pode visualizar e remover as chaves existentes aqui.",
    passkeys_desktop_note:
      "As chaves de acesso podem ser adicionadas na aplicação web da Aster em app.astermail.org. Ainda pode visualizar e remover as chaves de acesso existentes aqui.",
    passkeys_open_in_browser: "Abrir no navegador",
    app_lock_pin: "Bloqueio por PIN",
    app_lock_pin_description:
      "Pede um PIN antes de mostrar o Aster Mail neste navegador. Oculta o seu correio de outras pessoas que utilizam este dispositivo, mas não encripta os dados aqui armazenados.",
    app_lock_choose_digits: "Escolher comprimento do PIN",
    app_lock_digits_4: "4 dígitos",
    app_lock_digits_6: "6 dígitos",
    app_lock_digits_8: "8 dígitos",
    app_lock_set_pin: "Definir PIN",
    app_lock_confirm_pin: "Confirmar PIN",
    app_lock_pin_mismatch: "Os PINs não coincidem. Tente novamente.",
    app_lock_enabled_toast: "Bloqueio da aplicação ativado",
    app_lock_disabled_toast: "Bloqueio da aplicação desativado",
    app_lock_change_pin: "Alterar PIN",
    app_lock_enter_to_disable:
      "Introduza o seu PIN para desativar o bloqueio da aplicação",
    app_lock_enter_to_change: "Introduza o seu PIN atual para continuar",
    app_lock_wrong_pin: "PIN incorreto",
    app_lock_locked_out_for:
      "Demasiadas tentativas. Tente novamente em {{s}}s.",
    vanguard_title: "Aster Vanguard",
    vanguard_description:
      "Proteção avançada para jornalistas, ativistas e contas de alto risco.",
    vanguard_info:
      "O Aster Vanguard acrescenta proteção adicional para jornalistas, ativistas, advogados e qualquer pessoa com risco mais elevado. Inclui bloqueio da aplicação com PIN e modo de bloqueio.",
    vanguard_active: "Vanguard ativo",
    vanguard_learn_more: "Saiba mais",
    vanguard_enable: "Ativar Vanguard",
    vanguard_disable: "Desativar Vanguard",
    vanguard_requires_nova: "Requer plano Nova ou superior",
    vanguard_upgrade_cta: "Mudar para o Nova+",
    vanguard_what_you_get: "O que obtém:",
    vanguard_feature_app_lock: "Bloqueio da aplicação com PIN",
    vanguard_feature_app_lock_desc:
      "Bloqueie a aplicação com um PIN quando se afastar",
    vanguard_feature_enhanced_monitoring:
      "Monitorização de segurança melhorada",
    vanguard_feature_enhanced_monitoring_desc:
      "Proteções adicionais para a sua conta",
    vanguard_confirm_disable_title: "Desativar Aster Vanguard?",
    vanguard_confirm_disable_desc:
      "O bloqueio da aplicação com PIN é removido e as outras proteções do Vanguard são desativadas. Pode voltar a ativar o Vanguard a qualquer momento.",
    vanguard_enabled_toast: "Aster Vanguard ativado",
    vanguard_disabled_toast: "Aster Vanguard desativado",
    lockdown_title: "Modo de bloqueio",
    lockdown_description:
      "Bloqueia conteúdo externo, oculta pré-visualizações de notificações, pausa a sincronização em tempo real e impede que as ligações abram. Continua a poder copiar ligações.",
    lockdown_active: "Modo de bloqueio ativo",
    lockdown_enable: "Ativar modo de bloqueio",
    lockdown_disable: "Desativar modo de bloqueio",
    lockdown_enabled_toast: "Modo de bloqueio ativado",
    lockdown_disabled_toast: "Modo de bloqueio desativado",
    lockdown_confirm_disable_title: "Desativar o modo de bloqueio?",
    lockdown_confirm_disable_desc:
      "O conteúdo externo, as ligações e as pré-visualizações de notificações voltam a funcionar. Pode voltar a ativar o modo de bloqueio a qualquer momento.",
    lockdown_notification_generic: "Nova mensagem",
    lockdown_content_blocked_note: "Modo de bloqueio ativo",
    lockdown_link_warning_title: "A abrir link externo",
    lockdown_link_warning_body: "Isso revelará o seu endereço IP para:",
    lockdown_info:
      "O modo de bloqueio impede que os e-mails que lê contactem outros servidores. Imagens, tipos de letra e estilos externos não carregam, as notificações não mostram o conteúdo e a sincronização em tempo real fica em pausa. As ligações não abrem, mas pode copiá-las.",
    lockdown_badge: "Bloqueio",
    lockdown_must_disable_first:
      "Para desativar o Vanguard, desative primeiro o modo de bloqueio.",
    security_key_registered: "Chave de segurança registada",
    security_key_removed: "Chave de segurança removida",
    name_your_key: "Dê um nome à sua chave de segurança",
    key_name_placeholder: "Ex.: YubiKey 5, Touch ID do MacBook",
    registered: "Registada",
    last_used: "Último uso",
    never_used: "Nunca usada",
    remove_key: "Remover chave",
    confirm_remove_key: "Remover esta chave de segurança?",
    storage_format_ipfs_hint:
      "O IPFS privado armazena os seus ficheiros encriptados pelo hash do conteúdo nos próprios servidores da Aster. Não está ligado à rede IPFS pública, e só as suas chaves podem desencriptar os seus ficheiros.",
    trusted_2fa_title: "Dispositivos 2FA confiáveis",
    trusted_2fa_description:
      "Os dispositivos que marcou como confiáveis não pedem 2FA durante 30 dias. Alterar a palavra-passe invalida de imediato todos os dispositivos confiáveis.",
    trusted_2fa_empty: "Nenhum dispositivo confiável.",
    trusted_2fa_revoke: "Revogar",
    trusted_2fa_revoke_all: "Revogar todos os dispositivos confiáveis",
    trusted_2fa_revoke_confirm:
      "Este dispositivo vai precisar de um código de verificação da próxima vez que iniciar sessão.",
    trusted_2fa_revoke_all_confirm:
      "Todos os dispositivos confiáveis vão precisar de um código de verificação da próxima vez que iniciarem sessão.",
    trusted_2fa_revoked_toast: "Dispositivo confiável revogado",
    trusted_2fa_revoked_all_toast:
      "Todos os dispositivos confiáveis foram revogados",
    trusted_2fa_last_used: "Último uso: {{when}}",
    trusted_2fa_expires: "Expira {{when}}",
    reading_and_conversations: "Leitura e conversas",
    composing_and_replies: "Composição e respostas",
    conversation_order: "Ordem das conversas",
    conversation_order_description:
      "Escolha como as mensagens dentro de uma conversa são ordenadas.",
    oldest_first: "Mais antigas primeiro",
    newest_first: "Mais recentes primeiro",
    images_section_title: "Imagens",
    block_remote_images_label: "Bloquear imagens remotas",
    block_remote_images_description:
      "Impede o carregamento automático de imagens de servidores externos.",
    remote_image_loading: "Carregamento de imagens remotas",
    remote_image_loading_description:
      "Controla quando imagens externas são carregadas.",
    remote_images_always: "Sempre",
    remote_images_ask: "Perguntar",
    remote_images_never: "Nunca",
    image_cache_label: "Guardar as imagens carregadas neste dispositivo",
    image_cache_description:
      "Guarda as imagens que carrega, encriptadas neste dispositivo, para que voltar a abrir uma mensagem não envie nada ao remetente.",
    image_prefetch_label: "Carregar imagens quando o correio chega",
    image_prefetch_description:
      "Obtém as imagens através do Aster assim que o novo correio chega a este dispositivo, para que os remetentes não saibam quando o abre.",
    image_prefetch_unavailable:
      "Disponível quando as imagens remotas carregam automaticamente e as imagens guardadas estão ativadas.",
    image_cache_clear_label: "Imagens guardadas",
    image_cache_clear_description:
      "Remove todas as imagens guardadas neste dispositivo.",
    image_cache_clear_button: "Limpar",
    image_cache_cleared: "Imagens guardadas removidas",
    tracking_protection_title: "Proteção contra rastreamento",
    tracking_protection_enabled: "Ativar proteção contra rastreamento",
    tracking_protection_enabled_description:
      "Bloqueia pixels de rastreamento, links de rastreamento e conteúdo remoto que pode expor a sua atividade.",
    block_spy_pixels: "Bloquear pixels espiões",
    block_spy_pixels_description:
      "Impede que remetentes saibam quando abre os e-mails deles.",
    block_tracking_links: "Limpar links de rastreamento",
    block_tracking_links_description:
      "Remove parâmetros de rastreamento dos links em e-mails recebidos.",
    block_remote_fonts_label: "Bloquear tipos de letra remotos",
    block_remote_fonts_description:
      "Impede o carregamento de tipos de letra de servidores externos que o podem rastrear.",
    block_remote_css_label: "Bloquear CSS remoto",
    trusted_image_domains_label: "Domínios de imagens fidedignos",
    trusted_image_domains_description:
      "As imagens são carregadas automaticamente em emails verificados destes domínios.",
    trusted_image_domains_empty:
      "Ainda não confia em nenhum domínio. Para adicionar um, abra um email com imagens ocultas.",
    trusted_image_domains_full:
      "Pode confiar em até {{max}} domínios. Para adicionar outro, remova um nas Definições.",
    trusted_image_domains_remove: "Remover {{domain}}",
    block_remote_css_description:
      "Impede o carregamento de folhas de estilo externas que o podem rastrear.",
    strip_exif_on_compose_label: "Remover metadados de imagens",
    strip_exif_on_compose_description:
      "Remove metadados EXIF e outros das imagens antes de enviar para proteger a sua localização e informações do dispositivo",
    error_reports_title: "Relatórios de erros",
    send_error_reports_label: "Enviar relatórios de erros",
    send_error_reports_description:
      "Quando algo falha, o Aster Mail envia um relatório curto com um código de erro, o nome da funcionalidade, a área da aplicação em que estava, a versão da aplicação e a sua plataforma. Os relatórios nunca incluem as suas mensagens, contactos, endereços de email ou palavras-passe.",
    account_protection_title: "Proteção da conta",
    account_protection_weak: "Fraca",
    account_protection_fair: "Razoável",
    account_protection_partial: "Parcial",
    account_protection_strong: "Forte",
    account_protection_hint_weak:
      "A sua conta está em risco. Ative mais opções de proteção agora.",
    account_protection_hint_fair: "A sua conta precisa de mais proteção.",
    account_protection_hint_partial:
      "Ative mais opções para uma proteção mais sólida.",
    account_protection_hint_strong: "A sua conta está bem protegida.",
    account_security_percent_title:
      "A segurança da sua conta é de {{percent}}%",
    account_security_review_subtitle:
      "Reveja regularmente as definições de segurança da sua conta e atualize a sua palavra-passe.",
    account_security_dismiss: "Dispensar",
    account_security_review_cta: "Rever segurança",
    account_security_dont_show_again: "Não mostrar novamente",
    account_security_hide_title: "Ocultar a pontuação de segurança?",
    account_security_hide_message:
      "A pontuação de segurança deixa de aparecer nas definições de segurança.",
    protection_breakdown_title: "Detalhes da proteção",
    protection_turned_on: "{{name}}: ativado.",
    security_center_recommended: "Ações recomendadas",
    security_center_protected: "Protegido",
    security_center_all_clear: "Todas as proteções estão ativadas.",
    security_center_met_of_total: "{{met}} de {{total}} proteções ativadas",
    security_center_account: "A sua conta",
    security_center_protection_score: "Pontuação de proteção",
    security_center_encryption_title: "Encriptação ponto a ponto",
    security_center_encryption_detail:
      "O seu correio, contactos e ficheiros são encriptados no seu dispositivo antes de chegarem à Aster.",
    security_center_identity_key: "Chave de identidade",
    criterion_two_factor: "Autenticação de dois fatores",
    criterion_recovery_email: "E-mail de recuperação verificado",
    criterion_auto_lock: "Bloqueio automático",
    criterion_login_alerts: "Alertas de início de sessão",
    criterion_forward_secrecy: "Sigilo futuro",
    action_recommended: "Ação recomendada",
    two_step_verification_enabled_description:
      "A sua conta requer um código de verificação além da sua palavra-passe.",
    two_step_verification_security_key_description:
      "Ativada com uma chave de segurança ou chave de acesso. Confirma cada início de sessão com a sua chave além da sua palavra-passe.",
    two_step_verification_both_description:
      "Ativada com uma app de autenticação e uma chave de segurança. Confirma cada início de sessão com um código ou a sua chave além da sua palavra-passe.",
    two_step_verification_recommendation:
      "Ative a verificação em duas etapas para manter a sua conta segura mesmo se a sua palavra-passe for roubada.",
    no_passkeys_recommendation:
      "Adicione uma chave de acesso para iniciar sessão de forma mais rápida e segura com a biometria ou o PIN do seu dispositivo.",
    password_weak_recommendation:
      "A sua palavra-passe poderia ser mais forte. Considere alterá-la para uma palavra-passe mais longa e única.",
    login_alerts_off_recommendation:
      "Ative os alertas de início de sessão para ser notificado sempre que um novo dispositivo iniciar sessão na sua conta.",
    or_pay_with_card: "Ou pagar com cartão",
    cardholder_name_placeholder: "Nome completo",
    billing_postal_placeholder: "Código postal",
    card_declined_title: "O seu último pagamento com cartão não foi concluído",
    card_declined_insufficient_funds:
      "O seu banco recusou o pagamento porque a conta não tinha saldo suficiente. Experimente outro cartão ou pague com cripto abaixo.",
    card_declined_expired_card:
      "O seu cartão expirou. Use um cartão com uma data de validade atual ou pague com cripto abaixo.",
    card_declined_card_details:
      "Um dos dados do cartão não corresponde. Verifique o número, a data de validade e o código de segurança, ou pague com cripto abaixo.",
    card_declined_card_not_supported:
      "O seu banco não suporta este pagamento. Muitos cartões pré-pagos não podem ser usados numa subscrição. Experimente um cartão de débito ou crédito, ou pague com cripto abaixo.",
    card_declined_contact_bank:
      "O seu banco recusou o pagamento sem nos dizer porquê. Contacte o seu banco ou pague com cripto abaixo.",
    card_declined_authentication_required:
      "O seu banco pediu-lhe que aprovasse o pagamento e este não foi aprovado. Tente novamente e aprove-o quando o banco pedir, ou pague com criptomoedas abaixo.",
    card_declined_try_again:
      "O seu banco não conseguiu processar o pagamento nesse momento. Aguarde alguns minutos e tente novamente, ou pague com criptomoedas abaixo.",
    card_declined_limit_exceeded:
      "O pagamento ultrapassou o limite de gastos do seu cartão. Peça ao seu banco para aumentar o limite, use outro cartão ou pague com criptomoedas abaixo.",
    checkout_decline_insufficient_funds:
      "O seu banco recusou o pagamento porque a conta não tem saldo suficiente. Nada foi cobrado. Experimente outro cartão ou método de pagamento.",
    checkout_decline_expired_card:
      "Este cartão expirou. Nada foi cobrado. Introduza um cartão válido ou escolha outro método de pagamento.",
    checkout_decline_card_details:
      "Alguns dados do cartão não correspondem aos registados no seu banco. Verifique o número, a data de validade, o código de segurança e o código postal e tente novamente.",
    checkout_decline_card_not_supported:
      "O seu banco não permite este cartão em subscrições, e muitos cartões pré-pagos não são suportados. Nada foi cobrado. Experimente um cartão de débito ou crédito, ou outro método de pagamento.",
    checkout_decline_contact_bank:
      "O seu banco recusou o pagamento. Nada foi cobrado. Experimente outro cartão ou método de pagamento, ou peça ao seu banco para autorizar o pagamento e tente novamente.",
    checkout_decline_try_again:
      "O seu banco não conseguiu processar o pagamento neste momento. Nada foi cobrado. Aguarde um momento e tente novamente.",
    checkout_decline_limit_exceeded:
      "Este pagamento ultrapassa o limite de gastos do seu cartão. Nada foi cobrado. Peça ao seu banco para aumentar o limite ou experimente outro cartão ou método de pagamento.",
    checkout_decline_switch_card: "Pagar com cartão",
    checkout_decline_switch_wallet: "Pagar com Apple Pay ou Google Pay",
    checkout_decline_switch_cashapp: "Pagar com Cash App",
    checkout_decline_switch_crypto: "Pagar com cripto",
    checkout_too_many_attempts:
      "O seu banco recusou várias tentativas, por isso os pagamentos estão em pausa neste checkout. Nada foi cobrado. Feche o checkout e tente mais tarde, ou pague com cripto.",
    crypto_pay_button: "Pagar com cripto",
    crypto_summary_plan: "Plano",
    crypto_summary_addon: "Complemento",
    crypto_summary_length: "Duração",
    crypto_modal_title: "Pagar com criptomoeda",
    crypto_term_1mo: "1 mês",
    crypto_term_3mo: "3 meses",
    crypto_term_6mo: "6 meses",
    crypto_term_12mo: "1 ano",
    crypto_term_24mo: "2 anos",
    crypto_modal_price: "Preço: {{amount}}",
    crypto_modal_confirm: "Continuar para o pagamento",
    crypto_price_unavailable:
      "O preço em cripto não está disponível para este plano. Contacte o suporte.",
    crypto_charged_in_usd: "Cobrado em USD.",
    crypto_native_continue: "Continuar",
    crypto_native_choose_method: "Escolha como pagar",
    crypto_native_loading_coins: "A carregar opções de pagamento...",
    crypto_native_on_chain: "na {{chain}}",
    crypto_native_recommended: "Recomendado",
    crypto_native_resume_selected: "Selecionado",
    crypto_native_status_underpaid: "Pago parcialmente",
    crypto_native_what_happens: "Progresso do pagamento",
    crypto_native_stripe_option: "Pagar com stablecoin",
    crypto_native_stripe_desc:
      "USDC e outras stablecoins através do nosso processador de pagamentos",
    crypto_native_too_many_open:
      "Tem demasiadas faturas de cripto em aberto. Conclua ou cancele uma primeiro.",
    crypto_native_daily_limit:
      "Criou demasiadas faturas de cripto hoje. Tente novamente mais tarde.",
    crypto_native_invoice_title: "Pagar com {{coin}}",
    crypto_native_awaiting_body:
      "Envie o valor exato para o endereço abaixo. Esta página será atualizada automaticamente.",
    crypto_native_received_title: "Pagamento recebido",
    crypto_native_received_body:
      "O valor total foi recebido e está a ser processado. Não é necessário fazer outro pagamento.",
    crypto_native_send_exactly: "Envie exatamente",
    crypto_native_send_remaining: "Envie o valor restante",
    crypto_native_to_address: "Para este endereço",
    crypto_native_open_wallet: "Abrir na carteira",
    crypto_native_status_processing: "A processar",
    crypto_native_hint_processing:
      "Este pagamento está a ser processado. Esta página se atualiza sozinha, não precisa de fazer nada.",
    crypto_native_copy_invoice_ref: "Copiar referência da fatura",
    crypto_native_no_wallet_handler:
      "Nenhuma aplicação de carteira foi aberta. Copie o endereço e cole-o na sua carteira.",
    crypto_native_copied: "Copiado para a área de transferência",
    crypto_native_network_warning:
      "Envie apenas {{coin}} na rede {{chain}}. Enviar qualquer outro ativo ou usar outra rede resultará na perda dos fundos.",
    crypto_native_usd_value_label: "Valor devido",
    crypto_native_usd_total_label: "Total da fatura",
    crypto_native_rate_locked:
      "A sua cotação fica bloqueada até esta fatura expirar.",
    crypto_native_expires_in: "Expira em {{time}}",
    crypto_native_status_awaiting: "A aguardar pagamento",
    crypto_native_status_detected: "Pagamento detetado",
    crypto_native_status_confirming: "A confirmar ({{current}}/{{required}})",
    crypto_native_status_confirming_short: "A confirmar",
    crypto_native_status_credited: "Pagamento recebido",
    crypto_native_underpaid_body:
      "Recebemos {{received}} de {{expected}} {{coin}}. Envie os {{remaining}} {{coin}} restantes para o mesmo endereço para concluir esta fatura.",
    crypto_native_manual_review: "Em análise",
    crypto_native_manual_review_body:
      "O seu pagamento precisa de uma verificação manual. Vamos creditar a sua conta em breve.",
    crypto_native_transaction: "Transação",
    crypto_native_refund_notice:
      "Se enviar mais do que o valor devido, a diferença vai para o saldo da sua conta Aster em dólares americanos.",
    crypto_native_cancel_invoice: "Cancelar esta fatura",
    crypto_native_cancel_failed:
      "Não foi possível cancelar esta fatura. Tente novamente.",
    crypto_native_cancel_has_payment:
      "Esta fatura já recebeu um pagamento, por isso já não pode ser cancelada.",
    crypto_native_paid_title: "Pagamento concluído",
    crypto_native_paid_body: "O seu plano já está ativo. Obrigado.",
    crypto_native_paid_body_addon:
      "O seu complemento de armazenamento já está ativo. Obrigado.",
    crypto_native_go_to_inbox: "Ir para a caixa de entrada",
    crypto_native_view_billing: "Voltar à faturação",
    crypto_native_invoice_cancelled: "Fatura cancelada",
    crypto_native_expired_title: "Esta fatura expirou",
    crypto_native_expired_body:
      "As cotações mudam, por isso esta janela de pagamento foi encerrada. Inicie um novo pagamento para continuar.",
    crypto_native_cancelled_body:
      "Este pagamento foi cancelado. Não foi cobrado nada. Pode iniciar um novo pagamento quando quiser.",
    crypto_native_start_new_payment: "Iniciar um novo pagamento",
    crypto_native_check_now: "Verificar agora",
    crypto_native_checking: "A verificar",
    crypto_native_check_no_change:
      "Ainda não vimos o seu pagamento, mas continuamos atentos.",
    crypto_native_check_updated: "Estado do pagamento atualizado: {{status}}",
    crypto_native_check_failed:
      "Não foi possível aceder à rede. O seu pagamento não é afetado. Tente novamente daqui a pouco.",
    crypto_native_last_checked: "Última verificação às {{time}}",
    crypto_native_copy_amount: "Copiar montante",
    crypto_native_copy_address: "Copiar endereço",
    crypto_native_verify_address:
      "Antes de enviar, compare o endereço no ecrã da sua carteira com o que aparece aqui. Só este endereço é monitorizado para a sua encomenda.",
    crypto_native_fee_headroom:
      "Se a sua carteira descontar a taxa de rede do valor introduzido, adicione um pouco mais para que chegue o valor completo.",
    crypto_native_network_only: "Envie apenas {{coin}} na rede {{chain}}",
    crypto_native_tip_unrecoverable:
      "Os fundos enviados por outra rede não podem ser recuperados.",
    crypto_native_tip_check_address:
      "Verifique o endereço na sua carteira antes de enviar.",
    crypto_native_tip_fee:
      "Se a sua carteira descontar a taxa do valor, envie um pouco a mais.",
    crypto_native_expired_do_not_send:
      "Não envie nada para o endereço desta fatura. Os fundos enviados agora precisam de uma verificação manual antes de serem creditados.",
    crypto_native_not_found: "Não encontramos esta fatura",
    crypto_native_unavailable: "Não foi possível carregar o pagamento",
    crypto_native_unavailable_body:
      "Não foi possível contactar o servidor. Verifique a sua ligação e tente novamente. O seu pagamento não é afetado.",
    crypto_native_pending_banner: "Tem um pagamento em cripto em curso",
    crypto_native_pending_banner_action: "Retomar pagamento",
    crypto_native_pending_banner_multi:
      "Tem {{count}} pagamentos em cripto em curso",
    crypto_native_back_hint:
      "Esta fatura ainda está aberta. Pode retomá-la em Faturação a qualquer momento.",
    crypto_native_scan_hint: "Digitalize com a aplicação da sua carteira",
    crypto_native_scan_hint_address_only:
      "Digitalize com a sua aplicação de carteira e depois introduza {{amount}} manualmente",
    crypto_native_network_label: "Rede",
    crypto_native_confirmations_label: "Confirmações",
    crypto_native_confirmations_value: "{{current}} de {{required}}",
    crypto_native_received_label: "Recebido até agora",
    crypto_native_invoice_ref_label: "Fatura",
    crypto_native_paying_with_label: "A pagar com",
    crypto_native_cancel_confirm_title: "Cancelar esta fatura?",
    crypto_native_cancel_confirm_body:
      "O endereço de pagamento deixa de ser monitorizado. Não envie fundos para ele depois de cancelar. Pode iniciar um novo pagamento a qualquer momento.",
    crypto_native_hint_awaiting:
      "Verificamos a rede automaticamente à procura da sua transação.",
    crypto_native_hint_detected:
      "A sua transação chegou à rede e aguarda inclusão num bloco.",
    crypto_native_hint_confirming:
      "A aguardar confirmações da rede. O seu plano é ativado quando terminarem.",
    crypto_native_hint_confirming_addon:
      "A aguardar as confirmações da rede. O seu complemento de armazenamento é ativado quando elas terminam.",
    crypto_native_hint_credited: "Confirmado. O seu plano está ativo.",
    crypto_native_hint_credited_addon:
      "Confirmado. O seu complemento de armazenamento está ativo.",
    crypto_native_time_remaining: "Tempo restante",
    crypto_native_expiring_soon:
      "Restam menos de 5 minutos. Se esta janela fechar antes de o pagamento chegar, pode iniciar um novo com a cotação atual.",
    crypto_native_hint_underpaid:
      "Envie o valor restante mostrado acima para o mesmo endereço para concluir este pagamento.",
    crypto_native_hint_manual_review:
      "A nossa equipa está a analisar este pagamento. Não é necessária mais nenhuma ação da sua parte.",
    crypto_native_connection_lost:
      "Ligação perdida. A tentar novamente automaticamente.",
    crypto_native_coins_unavailable:
      "Não foi possível carregar as opções de pagamento em cripto.",
    crypto_native_copy_tx_hash: "Copiar hash da transação",
    crypto_native_expiry_progress:
      "Tempo restante antes que esta fatura expire",
    crypto_native_confirmations_progress: "Confirmações da rede",
    crypto_paid_until: "Pago até {{date}} (cripto)",
    crypto_no_renew_notice: "Pagamentos cripto não renovam automaticamente.",
    crypto_renew_link: "Renovar com cripto",
    special_offer_crypto_one_payment:
      "O desconto de {{percent}}% aplica-se apenas a este pagamento. Os pagamentos seguintes em cripto são cobrados ao preço normal. Para ter o desconto durante um ano inteiro, escolha 12 meses.",
    crypto_success_toast:
      "Pagamento em cripto recebido. O seu plano está ativo.",
    crypto_cancelled_toast: "Pagamento cripto cancelado.",
    switch_billing_loss:
      "Mudar para faturação mensal custa mais {{amount}} por ano.",
    upgrade: "Mudar para um plano superior",
    downgrade_scheduled:
      "Mudança para um plano inferior agendada para o fim do período atual.",
    subscription_activated: "Subscrição ativada com êxito.",
    addon_limit_one_active:
      "Já tem um complemento de armazenamento ativo. Cancele-o antes de comprar um novo.",
    plan_f_signed_in_accounts: "Contas com sessão iniciada",
    plan_f_tracker_protection: "Proteção contra rastreadores",
    plan_f_mail_rules: "{{value}} filtros e regras de e-mail",
    plan_f_alias_avatars: "Avatares personalizados de alias e domínio",
    encrypted_storage_suffix: "de armazenamento encriptado",
    email_aliases_suffix: "aliases de e-mail",
    custom_domains_suffix: "domínios personalizados",
    attachments_suffix: "anexos",
    mail_rules_suffix: "regras de e-mail",
    f_e2ee: "Encriptação ponto a ponto",
    f_zero_knowledge: "Arquitetura de acesso zero",
    f_tracker_protection_long: "Bloqueio de rastreadores e imagens remotas",
    f_auto_forward: "Encaminhamento automático e resposta de férias",
    f_folder_lock: "Pastas com bloqueio por palavra-passe",
    usage_filters: "Filtros personalizados",
    usage_custom_categories: "Categorias personalizadas",
    upgrade_headroom_title: "Obtenha mais {{resource}}",
    upgrade_headroom_subtitle:
      "Está a utilizar {{current}} de {{max}} {{resource}} no {{plan}}. Atualize o plano para aumentar o limite.",
    upgrade_modal_title: "Atingiu o limite do seu plano",
    plan_picker_limit_subtitle: "Atingiu o limite de {{resource}} no {{plan}}.",
    plan_picker_generic_subtitle: "Atingiu um limite do seu plano.",
    plan_picker_storage_subtitle:
      "O correio novo está em pausa até libertar espaço ou mudar de plano.",
    plan_picker_family_link: "Ver planos familiares",
    plan_picker_individual_link: "Ver planos individuais",
    plan_required_for_aliases:
      "Plano {{plan}} necessário para mais aliases de email",
    plan_required_for_domains:
      "Plano {{plan}} necessário para mais domínios personalizados",
    plan_required_for_templates:
      "Plano {{plan}} necessário para mais modelos de email",
    plan_required_for_signatures:
      "Plano {{plan}} necessário para mais assinaturas",
    plan_required_for_filters:
      "Plano {{plan}} necessário para mais filtros personalizados",
    plan_required_for_categories:
      "Plano {{plan}} necessário para categorias personalizadas",
    plan_required_for_linked_accounts:
      "Plano {{plan}} necessário para mais contas com sessão iniciada",
    plan_required_for_synced_accounts:
      "Plano {{plan}} necessário para mais contas sincronizadas",
    plan_required_for_send_only_accounts:
      "Plano {{plan}} necessário para mais contas só de envio",
    plan_required_for_folders: "Plano {{plan}} necessário para mais pastas",
    plan_required_for_storage:
      "Plano {{plan}} necessário para mais armazenamento",
    plan_required_for_advanced_aliases:
      "Plano {{plan}} necessário para definições avançadas de aliases",
    plan_required_for_alias_photos:
      "Plano {{plan}} necessário para fotos de aliases",
    plan_required_for_alias_rules:
      "Plano {{plan}} necessário para regras de aliases",
    plan_required_for_external_relay:
      "Plano {{plan}} necessário para reencaminhamento externo",
    plan_required_for_auto_delete:
      "Plano {{plan}} necessário para limpeza automática de spam e lixo",
    plan_required_for_auto_forwarding:
      "Plano {{plan}} necessário para reencaminhamento automático",
    plan_required_for_catch_all:
      "Plano {{plan}} necessário para endereços catch-all",
    plan_required_for_priority_support:
      "Plano {{plan}} necessário para suporte prioritário",
    plan_required_for_quiet_hours:
      "Plano {{plan}} necessário para horas de silêncio",
    plan_required_for_remove_branding:
      "Plano {{plan}} necessário para remover a marca Aster",
    plan_required_for_vacation_reply:
      "Plano {{plan}} necessário para respostas de ausência",
    plan_required_for_directories:
      "Plano {{plan}} necessário para diretórios de aliases",
    plan_required_for_contact_merge:
      "Plano {{plan}} necessário para juntar contactos duplicados",
    plan_required_for_key_rotation:
      "Plano {{plan}} necessário para rotação personalizada de chaves",
    plan_required_for_encrypted_export:
      "Plano {{plan}} necessário para exportação encriptada",
    plan_required_for_mta_sts:
      "Plano {{plan}} necessário para alojamento MTA-STS",
    plan_required_for_locked_folders:
      "Plano {{plan}} necessário para pastas protegidas por palavra-passe",
    plan_required_for_dedicated_support:
      "Plano {{plan}} necessário para suporte dedicado",
    plan_required_for_early_access:
      "Plano {{plan}} necessário para acesso antecipado",
    plan_required_for_receipt_tracking:
      "Plano {{plan}} necessário para acompanhamento de recibos e envios",
    plan_required_for_primary_renames:
      "Plano {{plan}} necessário para alterar o seu endereço principal",
    plan_required_for_display_address:
      "Plano {{plan}} necessário para escolher um endereço de apresentação",
    plan_required_for_sender_pinning:
      "Plano {{plan}} necessário para fixar remetentes",
    plan_required_for_reverse_contacts:
      "Plano {{plan}} necessário para mais contactos inversos",
    upgrade_modal_description_specific:
      "Atingiu o limite de {{resource}} no plano {{plan}}. Mude para um plano superior para ter mais.",
    upgrade_modal_description_generic:
      "Atingiu um limite do seu plano atual. Mude para um plano superior para ter mais.",
    upgrade_generic_resource: "Limite do plano",
    upgrade_perk_storage: "Mais armazenamento para anos de e-mails",
    upgrade_perk_aliases: "Mais aliases e domínios personalizados",
    upgrade_perk_domains: "Filtros, assinaturas e modelos avançados",
    upgrade_perk_features: "Respostas de férias, envio agendado e muito mais",
    upgrade_view_plans: "Ver planos",
    upgrade_buy_storage: "Comprar armazenamento",
    upgrade_inline_card_title: "Atingiu o limite do seu plano",
    upgrade_inline_card_description:
      "Para libertar espaço, mude para um plano superior ou remova alguns itens.",
    promo_then_reverts:
      "Depois reverte para {{price}}{{interval}} após {{months}} meses",
    promo_once_reverts:
      "Aplica-se apenas ao seu {{period}}, depois reverte para {{price}}{{interval}}",
    promo_forever: "Aplicado durante toda a vigência da subscrição",
    discount_first_year: "Primeiro ano",
    discount_first_month: "Primeiro mês",
    finish_plan_setup_title: "Conclua a configuração do seu plano {{plan}}",
    finish_plan_setup_message:
      "Fechou o checkout antes de pagar. A sua conta permanece no plano gratuito até concluir.",
    finish_plan_setup_action: "Concluir configuração",
    yearly_switch_title: "Mude para o plano anual e poupe {{amount}} por ano",
    yearly_switch_body:
      "Paga {{monthly}} por mês. No plano anual, isso equivale a {{yearly_monthly}} por mês, e a próxima fatura é ajustada pelo período que já pagou.",
    yearly_switch_action: "Mudar para o plano anual",
    win_back_offer_title: "O seu {{discount}} está à espera",
    win_back_offer_expires_today: "Hoje é o último dia para o usar.",
    win_back_offer_expires_tomorrow: "Termina amanhã.",
    win_back_offer_expires_in: "Termina em {{days}} dias.",
    win_back_offer_auto_applied:
      "O desconto já está na sua conta, por isso o checkout aplica-o por si. Código {{code}}.",
    win_back_offer_action: "Escolher um plano",
    payment_processing_delayed:
      "O seu pagamento está a ser processado. Isso pode demorar alguns minutos.",
    card_number: "Número do cartão",
    card_expiry: "Validade",
    card_cvc: "CVC",
    cardholder_name: "Nome do titular",
    billing_postal: "Código postal",
    checkout_method_card: "Cartão",
    checkout_method_wallet: "Apple Pay / Google Pay",
    checkout_method_sepa: "Débito SEPA",
    checkout_method_cashapp: "Cash app",
    checkout_method_crypto: "Criptomoeda",
    crypto_pay_now: "Pagar agora com cripto",
    crypto_select_term:
      "Selecione um período. Será cobrado uma única vez em USDC e o seu plano fica ativo até ao fim do período. Não é renovado automaticamente.",
    cashapp_redirect_notice:
      "Será redirecionado para o Cash App para aprovar este pagamento. Depois de aprovar, volte aqui para concluir.",
    checkout_card_number: "Número do cartão",
    checkout_card_expiry: "Validade (MM/AA)",
    checkout_card_cvc: "CVC",
    checkout_cardholder_name: "Nome do titular",
    checkout_iban: "IBAN",
    checkout_billing_email: "E-mail de faturação",
    checkout_billing_postal: "Código postal",
    checkout_pay_now: "Pagar agora",
    credit_type_install_android: "Instalação no Android",
    credit_type_install_desktop: "Instalação no computador",
    credit_type_install_ios: "Instalação no iOS",
    credit_type_refunded: "Reembolsado",
    credit_type_spent: "Gasto",
    credit_type_clawback: "Recuperação",
    credit_type_admin_removal: "Remoção",
    credit_type_crypto_overpayment: "Pagamento em excesso",
    credit_type_crypto_overpayment_reversal: "Reversão de pagamento em excesso",
    credit_type_prepaid_switch_residual: "Mudança de plano",
    credit_type_prepaid_switch_residual_reversal: "Reversão da mudança",
    academic_discount_title: "Desconto para estudantes e jornalistas",
    academic_discount_description:
      "30% de desconto em planos individuais para estudantes e jornalistas verificados.",
    academic_intro:
      "Verifique o seu e-mail académico para receber um código pessoal de 30% de desconto nos planos Star, Nova e Supernova.",
    academic_email_placeholder: "voce@universidade.edu",
    academic_send_verification: "Enviar verificação",
    academic_sending: "A enviar...",
    academic_verification_sent:
      "E-mail de verificação enviado. Verifique a sua caixa académica.",
    academic_pending_title: "Verificação pendente",
    academic_pending_description:
      "Enviámos um link de verificação para o seu e-mail académico. O link expira em 24 horas.",
    academic_resend: "Reenviar e-mail",
    academic_resend_cooldown: "Reenviar em {{ seconds }} s",
    academic_code_ready_title: "O seu código de desconto",
    academic_use_at_checkout:
      "O código é aplicado automaticamente no pagamento. Também o pode introduzir manualmente.",
    academic_terms:
      "30% de desconto durante 12 meses em planos individuais. Utilize no prazo de 90 dias.",
    academic_verified_toast:
      "E-mail académico verificado. O seu código de desconto está pronto.",
    academic_failed_toast:
      "Não foi possível verificar o seu e-mail. O link pode ter expirado. Peça um novo.",
    academic_invalid_email:
      "Use um endereço de e-mail académico, como um terminado em .edu ou .ac.uk. Se a sua universidade usar outro domínio, contacte o suporte.",
    academic_email_in_use:
      "Este e-mail académico já foi usado para um desconto.",
    academic_request_failed:
      "Não foi possível enviar o e-mail de verificação. Tente novamente.",
    academic_copy_failed: "Não foi possível copiar o código.",
    academic_captcha_required: "Complete o desafio captcha.",
    academic_captcha_unavailable:
      "O Aster Mail não consegue verificar o seu pedido neste momento. Tente novamente mais tarde ou peça o desconto na web.",
    academic_too_many_attempts:
      "Enviou demasiados pedidos de verificação. Tente novamente mais tarde.",
    academic_no_pending_request:
      "O seu pedido de verificação já não está pendente. Introduza novamente o seu e-mail académico.",
    academic_journalist_hint:
      "Jornalista? Contacte o suporte com as suas credenciais de imprensa para receber o seu código.",
    refer_a_friend: "Indicar um amigo",
    referral_how_it_works: "Como funciona",
    referral_step_share:
      "Partilhe o seu link de convite com amigos, familiares ou colegas.",
    referral_step_signup:
      "Eles criam uma conta com o seu link e começam a usá-la.",
    referral_step_earn:
      "Cada um recebe {{ amount }} de armazenamento extra, até {{ max }}.",
    referral_rewards: "Recompensas",
    credits_title: "Créditos",
    credits_subtitle: "Ganhe créditos da Aster ao concluir diferentes tarefas.",
    credits_balance_label: "Saldo atual",
    credits_balance_note:
      "O crédito é aplicado automaticamente às compras e renovações dos planos pagos.",
    credits_shop_plans: "Ver planos",
    credit_task_refer_title: "Recomende a Aster a um amigo",
    credit_task_refer_hint:
      "Ganhe uma percentagem de cada pagamento do seu amigo depois de ele subscrever.",
    credit_task_refer_cta: "Convidar",
    credit_task_ios_title: "Transfira a aplicação Aster para iOS",
    credit_task_ios_hint_coming: "Em breve",
    credit_task_earned: "Crédito ganho",
    send_referral_to_contacts: "Enviar e-mail para todos os contactos",
    referral_email_subject: "Devia experimentar o Aster Mail",
    referral_email_body:
      "Olá,\n\nUso o Aster Mail há algum tempo e gosto mesmo muito. O seu correio é guardado encriptado com chaves que só estão na sua posse, por isso quem gere o serviço não consegue ler a sua caixa de correio.\n\nSe quiser experimentar, este é o meu link de convite:\n\n{{ referral_link }}\n\nAmbos recebemos {{ amount }} de armazenamento extra assim que começar a usá-lo, por isso também ganha alguma coisa.\n\nUm abraço",
    referral_no_contacts:
      "Nenhum contacto encontrado. Adicione contactos primeiro.",
    referral_loading_contacts: "A carregar contactos...",
    "connection.tor_warning":
      "Todo o tráfego será encaminhado através da rede Tor. O desempenho pode ser mais lento.",
    two_factor_auth_disabled: "Autenticação de dois fatores desativada.",
    feature_tracker_protection: "Proteção contra rastreadores",
    domain_pending_hint:
      "Para configurar os seus registos DNS e verificar o seu domínio, clique em Continuar configuração.",
    failed_to_load_allowlist:
      "Não foi possível carregar a sua lista de permitidos. Tente novamente.",
    failed_to_load_blocklist:
      "Não foi possível carregar a sua lista de bloqueados. Tente novamente.",
    show_signature_separator: "Separador de assinatura",
    show_signature_separator_description:
      "Adicionar uma linha separadora '--' acima da assinatura nos e-mails enviados.",
    show_aster_branding: "Marca de água do Aster Mail",
    show_aster_branding_description:
      "Mostrar 'Protegido pelo Aster Mail' no rodapé dos e-mails enviados.",
    show_aster_branding_free_note:
      "Mude para um plano pago para remover a marca de água.",
    spam_filter_enabled: "Ativar filtro de spam",
    spam_filter_enabled_description:
      "Deteta e filtra automaticamente o spam para a pasta de spam. Desative se preferir gerir o spam manualmente.",
    spam_settings_load_failed:
      "As suas definições de spam não foram carregadas, por isso estes valores podem não corresponder à sua conta.",
    dev_mode_needs_unlock:
      "Desbloqueie o seu cofre para alterar o modo de programador.",
    translate_languages_keep_one:
      "Mantenha pelo menos um idioma para a tradução.",
    spam_sensitivity_description:
      "Controla com que agressividade o filtro de spam trata e-mails suspeitos.",
    auto_delete_spam_description:
      "Os e-mails de spam mais antigos do que isto serão eliminados permanentemente.",
    connected_accounts_no_new_emails: "Nenhum e-mail novo para sincronizar",
    sync_progress_count: "{{processed}} de {{total}} e-mails importados",
    sync_progress_preparing: "A preparar a importação…",
    sync_checking_new: "A verificar novos e-mails…",
    sync_result_imported: "{{ count }} novos e-mails importados",
    sync_result_imported_one: "{{ count }} novo e-mail importado",
    sync_result_up_to_date: "Atualizado. Nenhum e-mail novo.",
    sync_stopped: "Sincronização interrompida",
    purging_progress:
      "A eliminar e-mails importados… {{ current }} de {{ total }}",
    purging_simple: "A eliminar e-mails importados…",
    disconnect_title: "Desligar conta",
    disconnect_confirm:
      "Desligar esta conta? Os e-mails sincronizados desta conta permanecem na sua caixa de entrada, a menos que opte por eliminá-los.",
    disconnect_button: "Desligar",
    disconnect_delete_messages_label: "Eliminar também as mensagens importadas",
    disconnect_delete_messages_label_count:
      "Eliminar também os {{ count }} e-mails importados",
    disconnect_delete_messages_label_count_one:
      "Eliminar também o {{ count }} e-mail importado",
    disconnect_success: "Conta desligada",
    disconnect_deleted_success:
      "Conta desligada, {{ count }} e-mails eliminados",
    disconnect_deleted_success_one:
      "Conta desligada, {{ count }} e-mail eliminado",
    stop_sync_title: "Parar sincronização?",
    stop_sync_description:
      "Parar a sincronização? Os e-mails já importados permanecem na sua caixa de correio.",
    connect_modal_title: "Ligar {{provider}} ao Aster",
    connect_modal_description:
      "Inicie sessão em {{ provider }} para importar o seu correio para o Aster. Os servidores do Aster transferem as suas mensagens de {{ provider }} e encriptam-nas antes de as guardar.",
    connect_modal_privacy_note:
      "O Aster pede apenas o acesso ao correio necessário para importar a sua caixa de entrada, e nunca analisa nem vende as suas mensagens.",
    connect_provider_name_google: "Gmail",
    connect_provider_name_microsoft: "Outlook",
    connect_provider_name_yahoo: "Yahoo",
    connect_sign_in_google: "Entrar com Google",
    connect_sign_in_microsoft: "Entrar com Microsoft",
    connect_sign_in_yahoo: "Entrar com Yahoo",
    oauth_reason_account_creation_failed:
      "Não foi possível concluir a configuração da sua conta associada. Tente novamente.",
    oauth_reason_email_not_found:
      "Não foi possível obter o seu endereço de e-mail do fornecedor. Tente novamente. Se continuar a falhar, utilize a opção IMAP manual.",
    oauth_reason_session_expired:
      "O início de sessão expirou. Tente novamente.",
    oauth_reason_wrong_account:
      "A ligação foi iniciada a partir de outra conta do Aster Mail. Inicie sessão com essa conta e tente novamente.",
    oauth_reason_encryption_error:
      "Não foi possível proteger a ligação. Tente novamente. Se o problema continuar, entre em contacto com hello@aster.me.",
    oauth_reason_expired_state:
      "O link de ligação expirou. Recomece para voltar a ligar.",
    oauth_reason_internal_error:
      "Ocorreu um erro no servidor. Tente novamente dentro de momentos.",
    oauth_reason_invalid_provider:
      "Este fornecedor não é reconhecido. Escolha um fornecedor suportado da lista.",
    oauth_reason_invalid_state:
      "A sessão de ligação já não é válida. Recomece para voltar a ligar.",
    oauth_reason_missing_code:
      "O início de sessão não foi concluído do lado do fornecedor. Tente novamente.",
    oauth_reason_missing_state:
      "Não foi possível verificar o pedido de ligação. Recomece e tente novamente.",
    oauth_reason_provider_denied:
      "O outro fornecedor não aceitou a ligação. Tente ligar novamente ou verifique a conta nesse fornecedor.",
    oauth_reason_provider_not_configured:
      "Este fornecedor ainda não está configurado no Aster. Para obter ajuda, contacte hello@aster.me.",
    oauth_reason_token_exchange_failed:
      "A ligação não foi concluída. Tente novamente. As suas outras contas não foram alteradas.",
    oauth_reason_unknown: "Ocorreu um erro. Tente novamente.",
    oauth_setting_up_folders: "A configurar pastas...",
    oauth_folders_ready: "Pastas sincronizadas",
    oauth_folders_error:
      "Não foi possível concluir a configuração das suas pastas. Tente novamente.",
    oauth_folders_partial:
      "{{count}} pastas não terminaram de ser configuradas e as restantes estão prontas a usar.",
    oauth_folders_partial_one:
      "{{count}} pasta não terminou de ser configurada e as restantes estão prontas a usar.",
    import_stage_setting_up_folders: "A configurar pastas...",
    import_stage_importing_emails: "A importar e-mails...",
    import_stage_cancel: "Cancelar",
    instructions_for_provider: "Instruções para {{provider}}",
    record_not_detected:
      "Ainda não foi possível encontrar este registo DNS. As alterações podem demorar alguns minutos a propagar-se, por isso volte a verificar daqui a pouco.",
    error_tip_dkim:
      "O registo de assinatura é longo. Certifique-se de que cola o valor completo sem o cortar.",
    error_tip_dmarc:
      "Alguns fornecedores de DNS adicionam o seu domínio automaticamente. Introduza apenas _dmarc como host, e não _dmarc.seudominio.com.",
    error_tip_mx:
      "O registo MX tem de ter prioridade 10 e apontar para o servidor de e-mail mostrado acima.",
    error_tip_spf:
      "Se já existir um registo SPF, junte-o ao de cima. Dois registos SPF anulam-se mutuamente.",
    error_tip_txt:
      "O registo TXT precisa do valor exato mostrado acima. As alterações de DNS podem demorar alguns minutos a propagar-se.",
    verify_all_records: "Verificar todos os registos",
    need_help_link: "Precisa de ajuda?",
    catch_all_enabled_toast: "Catch-all ativado",
    catch_all_disabled: "Catch-all desativado",
    rotate_dkim_key: "Renovar chave DKIM",
    rotate_dkim_description:
      "Gere uma nova chave de assinatura DKIM. Isto cria um novo registo DNS num novo nome de host, que tem de publicar no seu registador.",
    rotate_label: "Renovar",
    rotate_dkim_description_managed:
      "Gere uma nova chave de assinatura DKIM. O Aster Mail atualiza o registo DNS por si.",
    rotate_dkim_confirm_title: "Renovar a chave DKIM?",
    rotate_dkim_confirm_managed:
      "O Aster Mail cria uma nova chave DKIM para {{domain}} e atualiza o respetivo registo DNS por si. Não precisa de alterar nada.",
    rotate_dkim_confirm_manual:
      "O Aster Mail cria uma nova chave DKIM para {{domain}} e assina o seu correio com ela de imediato. Adicione o novo registo TXT no seu fornecedor de DNS. Até o publicar, as verificações DKIM do correio que envia podem falhar.",
    dkim_rotated_auto_published:
      "Chave DKIM renovada. O Aster Mail atualizou o registo DNS por si.",
    dkim_rotated:
      "Chave DKIM renovada. Adicione o novo registo DNS abaixo no seu registador.",
    dkim_rotated_warning_title: "Adicione isto como um novo registo DNS",
    dkim_rotated_warning_body:
      "A rotação altera o seletor, por isso o nome de host abaixo é diferente do seu registo DKIM antigo. Crie um novo registo TXT neste host. Não edite o registo antigo. Mantenha-o até a verificação ser concluída; depois, pode removê-lo.",
    view_dns_records: "Ver registos DNS",
    delete_domain_title: "Eliminar {{domain}}?",
    delete_domain_warning:
      "Todos os endereços deste domínio deixam de receber e-mails assim que o remover. Não é possível anular esta ação.",
    delete_domain_cooldown:
      "Depois de eliminar este domínio, não o pode adicionar novamente durante 30 dias.",
    provider_cf_login: "Inicie sessão no painel da Cloudflare",
    provider_cf_select_domain:
      "Selecione o seu domínio e aceda a DNS > Records",
    provider_cf_add_record:
      "Clique em Add Record, selecione TXT e cole os valores abaixo",
    provider_cf_add_mx:
      "Clique em Add Record, selecione MX, defina a prioridade e cole os valores abaixo",
    provider_cf_add_txt_record:
      "Clique em Add Record, selecione TXT e cole os valores abaixo",
    provider_cf_save: "Clique em Save",
    provider_gd_login: "Inicie sessão na sua conta GoDaddy",
    provider_gd_manage_dns:
      "Aceda a My Products > o seu domínio > DNS > Manage",
    provider_gd_add_record:
      "Clique em Add, selecione TXT e introduza os valores abaixo",
    provider_gd_add_mx:
      "Clique em Add, selecione MX, defina a prioridade e introduza os valores abaixo",
    provider_gd_add_txt:
      "Clique em Add, selecione TXT e introduza os valores abaixo",
    provider_gd_save: "Clique em Save",
    provider_nc_login: "Inicie sessão na sua conta Namecheap",
    provider_nc_advanced_dns:
      "Aceda a Domain List > o seu domínio > Advanced DNS",
    provider_nc_add_record:
      "Clique em Add New Record, selecione TXT e introduza os valores abaixo",
    provider_nc_add_mx:
      "Clique em Add New Record, selecione MX, defina a prioridade e introduza os valores abaixo",
    provider_nc_add_txt:
      "Clique em Add New Record, selecione TXT e introduza os valores abaixo",
    provider_nc_save: "Clique em Save All Changes",
    vacation_reply_count_one: "{{count}} resposta enviada",
    vacation_reply_count_other: "{{count}} respostas enviadas",
    vacation_reply_last: "Última: {{date}}",
    dev_unknown: "Desconhecido",
    dev_unavailable: "Indisponível",
    dev_unsupported: "Não suportado",
    dev_none: "Nenhum",
    dev_none_registered: "Nenhum registado",
    dev_unregistered: "Não registado",
    dev_active_count: "{{count}} ativo(s)",
    dev_keys_count: "{{count}} chave(s)",
    dev_keys_count_one: "{{count}} chave",
    dev_databases_count_one: "{{count}} base de dados",
    dev_databases_count_other: "{{count}} bases de dados",
    dev_checking: "A verificar...",
    dev_loaded_ago: "Carregado {{time}}",
    dev_seconds_ago: "há {{count}}s",
    dev_minutes_ago: "há {{count}}min",
    dev_hours_ago: "há {{count}}h",
    dev_days_ago: "há {{count}}d",
    dev_less_than_one_hour: "< 1 hora",
    dev_encryption_label: "Encriptação",
    dev_key_exchange_label: "Troca de chaves",
    dev_signatures_label: "Assinaturas",
    dev_password_kdf_label: "KDF de palavra-passe",
    select_color: "Selecionar cor {{name}}",
    failed_create_import_job:
      "Não foi possível iniciar a sua importação. Tente novamente. Os seus e-mails existentes estão seguros.",
    alias_local_part_placeholder: "Ex.: seualias",
    username_placeholder: "Ex.: seunome",
    smtp_host_placeholder: "smtp.exemplo.com",
    domain_placeholder: "exemplo.com",
    ghost_alias_active: "Ativo",
    ghost_alias_expire_now: "Expirar",
    ghost_alias_expire_confirm_title: "Expirar este alias fantasma?",
    ghost_alias_expire_confirm_message_named:
      "Não pode recuperar {{address}} depois de expirar. O período de carência vai até {{date}}.",
    delete_aliases_confirmation_count:
      "Eliminar {{count}} aliases? Não é possível anular esta ação.",
    delete_alias_confirmation_named:
      "Eliminar {{address}}? Não é possível anular esta ação.",
    delete_address_confirmation_named:
      "Eliminar {{address}}? Não é possível anular esta ação.",
    alias_directory_delete_title: "Eliminar diretório",
    alias_directory_delete_message:
      "Eliminar o diretório {{address}}? As mensagens para novos endereços com este padrão deixam de chegar. Os aliases que este diretório já criou continuam a funcionar.",
    ghost_alias_expire_confirm_message:
      "Não pode recuperar este alias depois de expirar. O período de carência vai até {{date}}.",
    ghost_alias_max_extension_toast:
      "Este alias ghost já atingiu a sua vida útil máxima de 90 dias e não pode ser estendido.",
    ghost_alias_expired_grace: "Expirado (período de carência)",
    ghost_alias_expires_in: "Expira em {{days}} dia(s)",
    ghost_alias_extend: "Estender",
    ghost_alias_grace_until: "Carência até {{date}}",
    ghost_aliases_description:
      "Aliases descartáveis criados através do Modo Ghost. O seu endereço real permanece oculto.",
    ghost_aliases_empty:
      "Ainda não há aliases ghost. Use o Modo Ghost ao compor uma mensagem para criar um.",
    ghost_aliases_compose_cta: "Compor com o modo ghost",
    ghost_aliases_this_month: "{{count}} este mês",
    ghost_aliases_usage_tip:
      "{{current}} de {{max}} aliases fantasma utilizados",
    ghost_aliases_title: "Aliases ghost",
    external_accounts_tab: "Contas externas",
    blocked_tab: "Bloqueados",
    allowlist_tab: "Permitidos",
    auto_forward_tab_label: "Encaminhamento automático",
    vacation_reply_tab_label: "Resposta de férias",
    per_two_years: "/2 anos",
    browser_on_os: "{{browser}} em {{os}}",
    n_skipped: "{{count}} ignorado(s)",
    sync_5_min: "A cada 5 minutos",
    sync_15_min: "A cada 15 minutos",
    sync_30_min: "A cada 30 minutos",
    sync_1_hour: "A cada hora",
    sync_2_hours: "A cada 2 horas",
    sync_6_hours: "A cada 6 horas",
    n_minutes: "{{count}} minuto(s)",
    email_label: "E-mail",
    time_format_12h: "12 horas (1:30 PM)",
    time_format_24h: "24 horas (13:30)",
    vacation_n_replies_sent: "{{count}} respostas enviadas",
    vacation_one_reply_sent: "1 resposta enviada",
    status_active: "Ativo",
    status_dns_pending: "DNS pendente",
    status_suspended: "Suspenso",
    status_verifying: "A verificar",
    key_source_autocrypt: "Autocrypt",
    key_source_cached: "Em cache",
    key_source_dane: "DANE",
    key_source_keyserver: "Servidor de chaves público",
    key_source_unknown: "Desconhecido",
    key_source_aster: "Aster Mail",
    key_source_wkd: "Web Key Directory",
    invoice_status_disputed: "Contestado",
    invoice_status_draft: "Rascunho",
    invoice_status_failed: "Falhou",
    invoice_status_open: "Aberta",
    invoice_status_paid: "Paga",
    invoice_status_pending: "Pendente",
    invoice_status_refunded: "Reembolsado",
    invoice_status_reversed: "Revertido",
    invoice_status_uncollectible: "Incobrável",
    invoice_status_void: "Anulada",
    invoice_status_voided: "Anulado",
    pdf: "PDF",
    import_status_cancelled: "Cancelada",
    import_status_completed: "Concluída",
    import_status_failed: "Falhou",
    import_status_pending: "Pendente",
    import_status_processing: "A processar",
    import_source_csv: "CSV",
    import_source_eml: "EML",
    import_source_gmail: "Gmail",
    import_source_mbox: "MBOX",
    import_source_outlook: "Outlook",
    import_source_pst: "PST",
    import_delete_confirm_title: "Eliminar esta importação?",
    import_delete_confirm_description:
      "Isto elimina todos os e-mails importados por esta tarefa. Pode voltar a importá-los mais tarde e nenhum será ignorado. Não é possível anular esta ação.",
    navigation_panel: "Painel de navegação",
    sidebar_width: "Largura da barra lateral",
    sidebar_width_description:
      "Ajuste a largura da barra lateral de navegação.",
    import_folder_prep_status: "A preparar pastas... ({{done}}/{{total}})",
    export: "Exportar",
    export_title: "Exportar e-mails",
    export_description:
      "Transfira a sua caixa de correio como um ficheiro MBOX padrão ou uma pasta de mensagens .EML individuais.",
    export_start_button: "Iniciar exportação",
    export_step_reauth_title: "Confirme a sua palavra-passe",
    export_reauth_prompt:
      "Para exportar os seus dados, introduza a palavra-passe da sua conta.",
    export_reauth_submit: "Autorizar",
    export_reauth_failed: "Palavra-passe incorreta. Tente novamente.",
    export_step_verify_title: "Confirme a sua identidade",
    export_verify_description:
      "Para preparar a exportação, confirme a palavra-passe da sua conta.",
    export_verify_submit: "Verificar",
    export_security_section_title: "Verificação necessária",
    export_security_password_row_title: "Palavra-passe da conta e 2FA",
    export_security_password_row_body:
      "Confirmará a sua palavra-passe, e o código do autenticador se o 2FA estiver ativado, antes de cada exportação.",
    export_security_vault_row_title:
      "Verificação da palavra-passe neste dispositivo",
    export_security_vault_row_body:
      "O Aster Mail verifica a sua palavra-passe neste dispositivo antes de desencriptar o seu correio para exportação.",
    export_security_vault_row_help:
      "Esta verificação acontece apenas neste dispositivo. Utiliza a mesma palavra-passe com que inicia sessão, que também desbloqueia as suas chaves de encriptação aqui.",
    export_security_required_badge: "Obrigatório",
    export_security_password_required_tip:
      "Não é possível ignorar este passo. Cada exportação pede a sua palavra-passe e, se a 2FA estiver ativa, o código do autenticador.",
    export_security_vault_required_tip:
      "Não é possível ignorar esta verificação. A exportação fica bloqueada até que a palavra-passe coincida neste dispositivo.",
    domain_empty_address_prefix: "voce",
    plan_features_see_other_plans: "Ver funcionalidades de outros planos",
    export_warning_title: "Antes de continuar",
    export_warning_body:
      "O ficheiro exportado contém as suas mensagens sem encriptação. Qualquer programa que leia ficheiros neste computador, incluindo a sincronização na nuvem (OneDrive, iCloud, Dropbox), pode lê-lo. Guarde-o num local que não seja sincronizado.",
    export_warning_confirm: "Entendi, continuar",
    export_step_scope_title: "O que exportar",
    export_scope_mail_title: "E-mail",
    export_scope_mail_body:
      "Todas as suas mensagens e anexos no formato padrão MBOX ou .eml.",
    export_scope_mail_help:
      "O MBOX agrupa todas as mensagens num único ficheiro; o .EML guarda cada mensagem num ficheiro próprio. Ambos os formatos funcionam com a maioria dos clientes de e-mail para computador.",
    export_scope_contacts_title: "Contactos",
    export_scope_contacts_body:
      "Catálogo de endereços exportado como vCard 4.0 (importável no Apple, Google, Thunderbird, etc.) mais JSON completo.",
    export_scope_contacts_help:
      "vCard 4.0 é o formato de contacto universal que a maioria das aplicações importa diretamente. O ficheiro JSON extra preserva campos que o vCard não consegue armazenar.",
    export_scope_settings_title: "Definições e regras",
    export_scope_settings_body:
      "Aliases, assinaturas, modelos, regras de e-mail, remetentes bloqueados e permitidos, pastas e outros dados da conta.",
    export_scope_preset_all: "Conta completa",
    export_scope_preset_custom: "Seleção personalizada",
    export_scope_folders_label: "Pastas",
    export_scope_labels_label: "Etiquetas",
    export_scope_date_range: "Intervalo de datas",
    export_scope_date_from: "De",
    export_scope_date_to: "Até",
    export_scope_empty_warning: "Nenhuma mensagem corresponde à seleção atual.",
    export_step_format_title: "Escolha um formato",
    export_format_mbox_name: "MBOX (ficheiro único)",
    export_format_mbox_hint:
      "Um ficheiro de caixa de correio que se abre no Thunderbird, mutt, Apple Mail e na maioria dos clientes para computador.",
    export_format_eml_name: "Ficheiros .EML individuais",
    export_format_eml_hint:
      "Um ficheiro .eml por mensagem numa pasta à sua escolha. Cada ficheiro é uma mensagem RFC 5322 em conformidade com as normas, com os anexos incorporados.",
    export_step_destination_title: "Escolha um destino",
    export_destination_pick_file: "Escolher local do ficheiro",
    export_destination_pick_folder: "Escolher pasta",
    export_destination_fallback_notice:
      "O seu navegador não consegue guardar diretamente no disco, pelo que a exportação é transferida como um único ficheiro quando estiver concluída.",
    export_destination_chosen: "A guardar em: {{ location }}",
    export_step_progress_title: "A exportar",
    export_progress_messages: "{{ processed }} de {{ total }} mensagens",
    export_progress_current_folder: "Pasta atual: {{ folder }}",
    export_progress_bytes_written: "{{ bytes }} escritos",
    export_progress_working: "A trabalhar na sua exportação.",
    export_progress_eta: "Cerca de {{ duration }} restantes",
    export_cancel: "Cancelar exportação",
    export_cancelled_partial_saved:
      "Exportação cancelada. Ficheiro parcial mantido em {{ location }}.",
    export_step_complete_title: "Exportação concluída",
    export_step_incomplete_title: "A exportação não foi concluída",
    export_incomplete_summary:
      "{{ count }} de {{ total }} mensagens foram exportadas antes de a exportação parar.",
    export_progress_messages_unknown_total:
      "{{ processed }} mensagens exportadas",
    export_complete_summary_unknown_total:
      "{{ count }} mensagens foram exportadas.",
    export_incomplete_summary_unknown_total:
      "{{ count }} mensagens foram exportadas antes de a exportação parar.",
    export_incomplete_partial_saved:
      "O seu ficheiro contém as mensagens exportadas até agora.",
    export_complete_data_only: "A sua exportação está pronta.",
    export_complete_summary: "{{ count }} de {{ total }} mensagens exportadas.",
    export_complete_errors: "{{ count }} mensagem(ns) não foram exportadas.",
    export_complete_bytes: "Tamanho total: {{ bytes }}",
    export_complete_location: "Guardado em: {{ location }}",
    export_complete_skipped_undecryptable:
      "Não foi possível desencriptar {{ count }} mensagem(ns), que ficaram de fora deste ficheiro.",
    export_complete_skipped_attachments:
      "Não foi possível desencriptar {{ count }} anexo(s), que ficaram de fora deste ficheiro.",
    export_complete_changed_attachments:
      "{{ count }} anexos não correspondem aos ficheiros enviados com as mensagens, mas estão incluídos neste ficheiro.",
    export_complete_errors_in_mbox_hint:
      "Um log de erros foi anexado ao final do ficheiro mailbox.",
    export_error_write_partial:
      "A exportação parou antes do fim. O seu ficheiro contém as mensagens exportadas até agora.",
    export_error_write_fatal:
      "Não foi possível escrever no destino escolhido, pelo que a exportação foi interrompida.",
    export_error_no_vault:
      "O seu cofre de encriptação está bloqueado. Para exportar, inicie sessão novamente.",
    export_error_no_messages_match:
      "Nenhuma mensagem corresponde à sua seleção.",
    export_rate_limited_paused:
      "Pausado brevemente para respeitar os limites do servidor.",
    search_placeholder: "Pesquisar nas definições...",
    theme_sync_across_devices: "Sincronizar o tema entre dispositivos",
    theme_sync_across_devices_description:
      "Desative para manter um tema diferente neste dispositivo.",
    hide_scrollbars: "Ocultar barras de deslocamento",
    hide_scrollbars_description:
      "Oculta as barras de deslocamento em todos os seus dispositivos. Pode continuar a percorrer listas e mensagens.",
    product_updates: "Novidades do produto",
    product_updates_description:
      "Receba uma mensagem quando a Aster lançar uma atualização importante",
    product_updates_info:
      "Os avisos de segurança e de políticas chegam sempre, mesmo com esta opção desativada. A Aster não regista se abre ou clica nestas mensagens.",
    product_updates_turned_off:
      "As novidades do produto estão desativadas. Pode reativá-las aqui.",
    product_updates_save_failed:
      "A sua preferência de novidades do produto não foi guardada. Tente de novo.",
    special_offers: "Ofertas especiais",
    special_offers_description:
      "Mostre ofertas ocasionais de planos com desconto na aplicação. Com esta opção desativada, não vê ofertas e não entra nos resultados das ofertas.",
    special_offers_save_failed:
      "A sua preferência de ofertas especiais não foi guardada. Tente de novo.",
    criterion_passkey: "Chave de acesso registada",
    criterion_recovery_codes: "Códigos de recuperação guardados",
    criterion_read_receipts_off: "Confirmações de leitura desativadas",
    send_read_receipts_label: "Enviar confirmações de leitura",
    send_read_receipts_description:
      "Permite que os remetentes saibam quando abre as mensagens deles.",
    alias_captcha_required: "Para criar um alias, conclua o captcha.",
    attach_public_key_title: "Anexar a chave pública a todos os e-mails",
    attach_public_key_description:
      "Adiciona a sua chave pública PGP como ficheiro .asc quando tem uma chave para o endereço de envio. Os e-mails agendados não a incluem.",
    obscure_subject_title: "Ocultar o assunto em e-mails encriptados",
    obscure_subject_description:
      "Substitui o assunto visível por três pontos quando a mensagem é encriptada e leva o assunto real dentro da parte encriptada",
    info_obscure_subject_title: "Ocultar o assunto em e-mails encriptados",
    info_obscure_subject_description:
      "Os assuntos dos e-mails normalmente circulam sem encriptação, por isso qualquer pessoa que manuseie a mensagem os pode ler. Com esta opção ativada, uma mensagem encriptada sai com três pontos no lugar do assunto, e o assunto real fica protegido dentro da parte encriptada. Os destinatários cuja aplicação de e-mail suporta cabeçalhos protegidos veem o assunto real. Os restantes veem três pontos na lista da caixa de entrada e encontram o assunto no topo da mensagem, por isso ative esta opção apenas se aceitar essa contrapartida.",
    browse_folder: "Selecionar pasta",
    money_back_guarantee: "Garantia de reembolso de 30 dias",
    plan_every_plan_includes:
      "Todos os planos incluem encriptação ponto a ponto, armazenamento de acesso zero e apps de código aberto.",
    cancel_anytime: "Cancele quando quiser",
    billed_annually: "cobrado anualmente",
    save_annually_hint: "Poupe 20% no plano anual",
    billing_checkout_cancelled:
      "Pagamento cancelado. Não foi cobrado nenhum valor. Pode tentar novamente a qualquer momento em Definições.",
    upgrade_resume_title: "Conclua a mudança de plano",
    upgrade_resume_description:
      "Saiu do checkout antes de pagar. Continue de onde parou.",
    referral_your_discount: "O seu desconto",
    referral_discount_active: "Ativo",
    referral_discount_redeemed: "Resgatado",
    referral_discount_expired: "Expirado",
    referral_discount_auto_apply:
      "Aplicado automaticamente no pagamento. Não precisa de o introduzir.",
    referral_discount_expires: "Expira em {{ date }}",
    invite_storage_line: "Ambos recebem {{ amount }} de armazenamento extra",
    invite_storage_note:
      "Crie a sua conta gratuita com este link. O armazenamento chega às duas contas assim que começar a usar a sua.",
    invite_discount_note:
      "Além disso, {{ percent }}% de desconto se um dia subscrever um plano pago.",
    invite_cta_create_account_storage: "Criar a minha conta gratuita",
    invite_friends: "Convidar amigos",
    invite_sidebar_earned: "{{ amount }} ganhos",
    referral_storage_headline:
      "Ganhe {{ amount }} de armazenamento por cada amigo que aderir",
    referral_storage_subhead:
      "O seu amigo também recebe {{ amount }}. O armazenamento chega quando ele começa a usar a conta, até {{ max }}.",
    referral_storage_earned_badge: "{{ amount }} ganhos",
    referral_active_referrals: "Ativos",
    referral_share_button: "Partilhar convite",
    referral_show_qr: "Mostrar código QR",
    referral_hide_qr: "Ocultar código QR",
    referral_qr_hint:
      "Aponte a câmara de um telemóvel para este código para abrir o convite.",
    referral_qr_alt: "Código QR do seu link de convite do Aster Mail",
    referral_share_title: "Junte-se a mim no Aster Mail",
    referral_share_message:
      "Uso o Aster Mail para ter e-mail encriptado de ponta a ponta. Adira através do meu link e ambos ganhamos {{ amount }} de armazenamento extra.",
    referral_shared: "Convite partilhado",
    referral_message_copied: "Mensagem de convite copiada",
    referral_bonus_gauge_label: "Armazenamento ganho",
    referral_bonus_max: "Máximo: {{ value }}",
    referral_status_active: "Ativo",
    referral_email_all_contacts_hint:
      "Envia uma mensagem para cada contacto do seu catálogo de endereços.",
    referral_claim_title: "Foi convidado?",
    referral_claim_description:
      "Introduza o código do seu convite e ambos recebem {{ amount }} de armazenamento extra. Tem até {{ date }} para o adicionar.",
    referral_claim_placeholder: "Código de convite",
    referral_claim_button: "Adicionar código",
    referral_claim_success:
      "Convite adicionado. O seu armazenamento chega depois de usar o Aster Mail durante alguns dias.",
    referral_claim_invalid: "Esse código de convite não é válido.",
    referral_commission_headline:
      "Ganhe {{ percent }}% de cada pagamento dos seus amigos",
    referral_commission_subhead:
      "Partilhe o seu link. Quando um amigo subscrever, ganha uma parte de cada pagamento que ele fizer, enquanto se mantiver subscrito.",
    referral_step_earn_commission:
      "Quando subscreverem, ganha {{ percent }}% de cada pagamento que fizerem.",
    referral_share_message_plain:
      "Uso o Aster Mail para ter e-mail encriptado de ponta a ponta. Adira através do meu link.",
    referral_email_body_plain:
      "Olá,\n\nUso o Aster Mail há algum tempo e gosto mesmo muito. O seu correio é guardado encriptado com chaves que só estão na sua posse, por isso quem gere o serviço não consegue ler a sua caixa de correio.\n\nSe quiser experimentar, este é o meu link de convite:\n\n{{ referral_link }}\n\nUm abraço",
    referral_claim_window_closed:
      "O prazo para adicionar um código de convite a esta conta terminou.",
    referral_claim_already: "Esta conta já tem um convite associado.",
    referral_claim_self: "Não pode usar o seu próprio código de convite.",
    domain_purchase_not_released:
      "A compra de domínios ainda não está disponível. Chegará numa atualização futura.",
    domain_step_ownership_title: "Comprove que o domínio é seu",
    domain_step_mx_title: "Receba e-mails no seu domínio",
    domain_step_spf_title: "Autorize a Aster a enviar e-mails em seu nome",
    domain_step_dkim_title: "Assine os e-mails que envia",
    domain_step_dmarc_title: "Impeça que outros se façam passar por si",
    domain_step_tlsrpt_title: "Receba relatórios de falhas de encriptação",
    domain_health_ok_title: "{{domain}} está a funcionar",
    domain_connect_field_type: "Tipo",
    domain_connect_host_blank: "Deixe em branco ou introduza @",
    domain_connect_at_hint:
      "@ representa o próprio {{domain}}. Se o seu fornecedor de DNS não aceitar @, deixe este campo em branco.",
    domain_connect_status_found: "Encontrado",
    domain_connect_record_found: "Registo encontrado",
    domain_connect_moving_next: "A avançar para o passo seguinte",
    domain_connect_not_found_title: "Ainda não encontrado",
    domain_connect_not_found_body:
      "As alterações de DNS podem demorar alguns minutos a aparecer. Verifique novamente daqui a pouco.",
    domain_connect_progress: "{{verified}} de {{total}} registos verificados.",
    domain_connect_using_domain: "O Aster vai usar {{domain}}",
    domain_connect_howto_signin:
      "Inicie sessão onde gere o DNS do seu domínio. Normalmente é a empresa onde comprou o domínio.",
    domain_connect_howto_open:
      "Abra as definições de DNS e adicione um novo registo.",
    domain_connect_howto_fill:
      "Escolha {{type}} como tipo de registo e copie o nome do anfitrião e o valor acima para os campos correspondentes.",
    domain_connect_howto_fill_mx:
      "Escolha MX como tipo de registo e copie o nome do anfitrião, a prioridade e o servidor de correio acima para os campos correspondentes.",
    domain_connect_howto_save: "Guarde o registo e clique em Verificar agora.",
    domain_connect_ownership_description:
      "Adicione este registo TXT para que o Aster confirme que o domínio é seu. Os outros registos são verificados depois de este ser encontrado.",
    domain_connect_status_missing: "Ainda não encontrado",
    domain_connect_status_checking: "A verificar",
    domain_connect_status_waiting: "Ainda não verificado",
    domain_connect_how_to: "Como adicionar",
    domain_connect_intro:
      "Utilize um domínio que já possui para os seus endereços de email. Depois, adiciona alguns registos DNS e o Aster verifica-os por si.",
    domain_connect_no_domain: "Não tem um domínio?",
    domain_connect_buy_link: "Compre um no Aster",
    domain_connect_title: "Ligar {{domain}}",
    domain_connect_done_title: "{{domain}} está ligado",
    domain_connect_done_body:
      "O seu domínio está pronto. Já pode criar endereços que o utilizam.",
    domain_connect_saved_note:
      "Todos os registos obrigatórios estão configurados.",
    domain_connect_finish_later: "Terminar mais tarde",
    domain_connect_check_now: "Verificar agora",
    domain_health_ok_body:
      "Pode enviar e receber e-mails neste domínio, e as suas mensagens são assinadas para chegarem à caixa de entrada.",
    domain_health_warning_title: "O e-mail funciona, mas pode cair no spam",
    domain_health_warning_body:
      "Está a receber e-mails neste domínio. Conclua os itens abaixo para que as mensagens que envia também sejam consideradas fiáveis.",
    domain_health_critical_title: "Não está a receber e-mails",
    domain_health_critical_body:
      "Os e-mails enviados para este domínio não chegam à Aster. Corrija o item abaixo e a entrega volta em poucos minutos.",
    domain_health_unknown_title: "Não foi possível ler o seu DNS",
    domain_health_unknown_body:
      "Normalmente, isto significa que os registos foram alterados recentemente e ainda não se propagaram. O Aster continua a verificar.",
    domain_health_recheck: "Verificar agora",
    domain_health_checking: "A verificar",
    domain_health_last_checked: "Última verificação às {{when}}",
    domain_health_auto_checking:
      "A verificar de novo automaticamente a cada poucos segundos",
    domain_check_mx_label: "Recebimento de e-mails",
    domain_check_spf_label: "Permissão para enviar",
    domain_check_dkim_label: "Assinatura de mensagens",
    domain_check_dmarc_label: "Proteção contra falsificação",
    domain_check_mx_pass:
      "Os e-mails enviados para este domínio chegam à sua caixa de entrada da Aster.",
    domain_check_spf_pass:
      "Outros fornecedores aceitam os e-mails que a Aster envia em seu nome.",
    domain_check_dkim_pass:
      "Os e-mails que envia são assinados, por isso não são tratados como falsificados.",
    domain_check_dmarc_pass:
      "Ninguém mais pode enviar e-mails a fazer-se passar pelo seu domínio.",
    domain_check_unknown:
      "Ainda não foi possível ler este registo. A verificação continua.",
    domain_check_generic_failure:
      "Este registo ainda não está configurado corretamente. Adicione o registo abaixo para resolver.",
    domain_reason_mx_missing:
      "Ainda ninguém lhe consegue enviar e-mails. O seu domínio não tem rota de e-mail, por isso as mensagens são devolvidas ao remetente.",
    domain_reason_mx_points_elsewhere:
      "Os e-mails estão a ir para o seu fornecedor antigo, não para a Aster. Remova os registos MX antigos para que as mensagens cheguem a esta caixa.",
    domain_reason_mx_shared:
      "Parte do seu correio pode ir para {{detail}} em vez da Aster, porque esse registo MX tem prioridade igual ou superior. Remova-o para que todo o seu correio chegue a esta caixa de entrada.",
    domain_reason_spf_missing:
      "Os e-mails que envia podem ser rejeitados ou marcados como spam, porque nada indica aos outros fornecedores que a Aster pode enviar em seu nome.",
    domain_reason_spf_missing_include:
      "O seu domínio já tem um registo SPF, mas ele não lista a Aster. Adicione a Aster ou os seus e-mails podem ser rejeitados.",
    domain_reason_spf_duplicate_records:
      "Tem mais de um registo SPF. Os fornecedores ignoram todos, por isso junte-os num único registo.",
    domain_reason_dkim_missing_or_stale:
      "Os seus e-mails enviados não são assinados, o que os faz parecer falsos. Adicione o registo de assinatura para que sejam confiáveis.",
    domain_hint_dkim_truncated:
      "O seu registo DKIM está cortado, o que acontece quando um fornecedor de DNS limita os valores a 255 caracteres. Cole o valor completo ou utilize uma chave mais curta.",
    domain_hint_dkim_quoted:
      "O seu registo DKIM contém aspas. Remova-as e cole o valor numa só linha.",
    domain_hint_dkim_other_key:
      "O seu registo DKIM contém outra chave. Substitua o valor pelo que é apresentado aqui.",
    domain_reason_dmarc_missing:
      "Qualquer pessoa pode enviar e-mails a fazer-se passar pelo seu domínio. Adicione este registo quando os dois acima estiverem a funcionar.",
    domain_fix_show_record: "Mostrar o registo a adicionar",
    domain_fix_hide_record: "Ocultar registo",
    domain_provider_detected: "O seu DNS é gerido por {{provider}}",
    domain_provider_open: "Abrir {{provider}}",
    crypto_rate_notice:
      "Quando escolhe uma moeda, fixamos uma taxa de câmbio e mostramos o valor exato a enviar. A taxa mantém-se durante 60 minutos em todas as redes. Nada é cobrado até ser o próprio a enviar o pagamento.",
    crypto_exchange_warning:
      "Pague a partir de uma carteira que controla. Se enviar fundos de uma corretora ou de um serviço de troca, o pagamento chega de um endereço que não é o seu e o processador não consegue associá-lo ao seu pedido. Conclua o pagamento dentro do tempo indicado na página de pagamento.",
    crypto_energy_toggle: "Consumo de energia dessas redes",
    crypto_energy_btc:
      "Bitcoin: entre 700 e 1400 kWh estimados por transação. Fonte: Cambridge Bitcoin Electricity Consumption Index, 2026.",
    crypto_energy_eth:
      "Ethereum: entre 0,01 e 0,05 kWh estimados por transação, e as redes que liquidam nela, como a Base, consomem ainda menos. Fonte: Ethereum Foundation, com base na CCRI, 2026.",
    crypto_energy_l2:
      "As redes que agrupam transações e as liquidam juntas no Ethereum, como a Base, consomem bem menos que uma transação na rede principal do Ethereum. Não temos uma fonte primária que sustentaríamos para um número único, então não publicamos nenhum.",
    crypto_energy_xmr:
      "Monero: prova de trabalho, minerada em processadores de uso geral. Não encontramos um número atual que sustentaríamos, então não publicamos nenhum.",
    crypto_energy_caveat:
      "São estimativas de terceiros e não medições nossas, e os valores por transação são contestados. Não fazemos qualquer alegação ambiental sobre nenhum método de pagamento.",
    crypto_native_rate_label: "Taxa de câmbio",
    crypto_native_last_checked_label: "Última verificação",
    crypto_native_rate_value: "Taxa usada: 1 {{coin}} = {{rate}}",
    crypto_native_commit_notice:
      "Escolha uma moeda para fixar a sua taxa de câmbio. Depois envia o pagamento a partir da sua própria carteira.",
    feature_1000_emails: "1.000 e-mails",
    fam_kids_tab: "Crianças",
    fam_kids_title: "Endereços reservados para crianças",
    fam_kids_subtitle:
      "Reserve agora um endereço para o seu filho e deixe que ele conclua a configuração depois com a própria palavra-passe.",
    fam_kids_seats_used: "{{used}} de {{max}} vagas da família em uso",
    fam_kids_reserve_btn: "Reservar um endereço",
    fam_kids_seats_full:
      "O seu grupo familiar está cheio. Liberte uma vaga para reservar outro endereço.",
    fam_kids_empty: "Ainda não há endereços reservados.",
    fam_kids_username_label: "Endereço",
    fam_kids_username_ph: "o nome de utilizador dele",
    fam_kids_info_title: "Endereços reservados para crianças",
    fam_kids_info_desc:
      "O endereço fica reservado para o seu filho e bloqueado para todos os outros. Mais tarde, o seu filho ou o próprio utilizador conclui a configuração com uma palavra-passe privada. Isto cria uma conta real de acesso zero que é associada automaticamente à sua família.",
    fam_kids_nickname_label: "Apelido (opcional)",
    fam_kids_nickname_ph: "por exemplo, Joãozinho",
    fam_kids_storage_label: "Armazenamento para este endereço",
    fam_kids_checking: "A verificar disponibilidade...",
    fam_kids_available: "Disponível",
    fam_kids_taken: "Já está em uso",
    fam_kids_reserved_taken: "Já está reservado",
    fam_kids_invalid: "Não é um nome de utilizador válido",
    fam_kids_consent_label:
      "Confirmo que sou o pai, a mãe ou o responsável legal desta criança e autorizo a criação de uma conta para ela.",
    fam_kids_consent_required:
      "Confirme o consentimento parental para continuar.",
    fam_kids_link_hint:
      "Qualquer pessoa com o link pode configurar este endereço. Partilhe-o apenas com o seu filho e gere um novo se for divulgado.",
    fam_kids_create: "Reservar",
    fam_kids_creating: "A reservar...",
    fam_kids_cancel: "Cancelar",
    fam_kids_created: "Endereço reservado, link copiado",
    fam_kids_address_reserved: "Endereço reservado",
    fam_kids_create_failed:
      "Não foi possível reservar esse endereço. Tente novamente.",
    fam_kids_copy_link: "Copiar link de configuração",
    fam_kids_link_copied: "Link de configuração copiado",
    fam_kids_regenerate: "Gerar novo link",
    fam_kids_regenerated: "Novo link gerado",
    fam_kids_setup_now: "Configurar agora",
    fam_kids_release: "Libertar",
    fam_kids_released: "Reserva libertada",
    fam_kids_release_confirm:
      "Libertar este endereço reservado? Volta a ficar disponível para todos.",
    fam_kids_status_reserved: "Reservado",
    fam_kids_status_claimed: "Ativo",
    fam_kids_claimed_active: "Conta configurada e adicionada à sua família",
    fam_kids_load_failed:
      "Não foi possível carregar as reservas. Tente novamente.",
    fam_kids_claim_setup_for: "A configurar {{address}}",
    fam_kids_claim_intro:
      "Escolha uma palavra-passe para concluir a configuração deste endereço da família.",
    fam_kids_claim_invalid_title: "Este link não é mais válido",
    fam_kids_claim_invalid_body:
      "Este link expirou, já foi usado ou foi retirado. Peça um novo link a quem administra a família.",
    fam_kids_claim_signed_in_title: "Tem sessão iniciada noutra conta",
    fam_kids_claim_signed_in_body:
      "Este link configura uma nova conta infantil. Abra-o numa janela privada ou anónima, ou copie-o para usar no dispositivo do seu filho.",
    fam_kids_release_modal_title: "Libertar este endereço?",
    fam_kids_release_modal_body:
      "{{address}} volta a ficar disponível para qualquer pessoa registar. Esta ação não pode ser desfeita.",
    fam_kids_release_btn: "Libertar",
    fam_org_event_address_reserved: "Endereço reservado",
    fam_org_event_reservation_released: "Reserva libertada",
    fam_org_event_shared_mailbox_created: "Caixa partilhada criada",
    fam_org_event_shared_mailbox_deleted: "Caixa partilhada eliminada",
    fam_org_event_shared_mailbox_grant_added:
      "Acesso à caixa partilhada concedido",
    fam_org_event_shared_mailbox_grant_revoked:
      "Acesso à caixa partilhada removido",
    fam_org_event_shared_mailbox_rotated:
      "Chaves da caixa partilhada renovadas",
    fam_org_event_consent_request_created: "Consentimento solicitado",
    fam_org_event_consent_declined: "Consentimento recusado",
    fam_org_event_consent_all_accepted: "Consentimento concluído",
    fam_org_activity_address_reserved:
      "{{actor}} reservou um endereço para uma criança",
    fam_org_activity_reservation_released:
      "{{actor}} liberou um endereço reservado",
    fam_org_activity_shared_mailbox_created:
      "{{actor}} criou uma caixa partilhada",
    fam_org_activity_shared_mailbox_deleted:
      "{{actor}} eliminou uma caixa partilhada",
    fam_org_activity_shared_mailbox_grant_added:
      "{{actor}} concedeu acesso a uma caixa partilhada",
    fam_org_activity_shared_mailbox_grant_revoked:
      "{{actor}} removeu o acesso a uma caixa partilhada",
    fam_org_activity_shared_mailbox_rotated:
      "{{actor}} renovou as chaves de uma caixa partilhada",
    fam_org_activity_group_member_added:
      "{{actor}} adicionou {{target}} a um grupo",
    fam_org_activity_group_member_added_generic:
      "{{actor}} adicionou alguém a um grupo",
    fam_org_activity_group_member_removed:
      "{{actor}} removeu {{target}} de um grupo",
    fam_org_activity_group_member_removed_generic:
      "{{actor}} removeu alguém de um grupo",
    fam_org_activity_consent_request_created:
      "{{actor}} solicitou consentimento",
    fam_org_activity_consent_declined:
      "{{actor}} recusou um pedido de consentimento",
    fam_org_activity_consent_all_accepted:
      "Todos aceitaram o pedido de consentimento",
    color_theme_pink: "Rosa-choque",
    color_theme_emerald: "Esmeralda",
    color_theme_black: "Preto",
    sign_out_everywhere_success_one:
      "Sessão encerrada em {{count}} outra sessão",
    sign_out_everywhere_success_other:
      "Sessão encerrada em {{count}} outras sessões",
    deleted_emails_count_one: "{{count}} e-mail eliminado",
    deleted_emails_count_other: "{{count}} e-mails eliminados",
    external_account_count_one: "{{count}} conta externa",
    external_account_count_other: "{{count}} contas externas",
    email_count_one: "{{count}} e-mail",
    email_count_other: "{{count}} e-mails",
    allowed_senders_count_one: "{{count}} remetente permitido",
    allowed_senders_count_other: "{{count}} remetentes permitidos",
    blocked_senders_count_one: "{{count}} remetente bloqueado",
    blocked_senders_count_other: "{{count}} remetentes bloqueados",
    plan_domains_count_one: "{{count}} domínio",
    plan_domains_count_other: "{{count}} domínios",
    forwarding_rules_count_one: "{{count}} regra de encaminhamento",
    forwarding_rules_count_other: "{{count}} regras de encaminhamento",
    export_complete_errors_one: "{{count}} mensagem não pôde ser exportada.",
    export_complete_errors_other:
      "{{count}} mensagens não puderam ser exportadas.",
    export_complete_skipped_undecryptable_one:
      "{{count}} mensagem não pôde ser desencriptada e ficou de fora deste ficheiro.",
    export_complete_skipped_undecryptable_other:
      "{{count}} mensagens não puderam ser desencriptadas e ficaram de fora deste ficheiro.",
    export_complete_skipped_attachments_one:
      "{{count}} anexo não pôde ser desencriptado e ficou de fora deste ficheiro.",
    export_complete_changed_attachments_one:
      "{{count}} anexo não corresponde aos ficheiros enviados com a mensagem, mas está incluído neste ficheiro.",
    export_complete_skipped_attachments_other:
      "{{count}} anexos não puderam ser desencriptados e ficaram de fora deste ficheiro.",
    export_complete_changed_attachments_other:
      "{{count}} anexos não correspondem aos ficheiros enviados com as mensagens, mas estão incluídos neste ficheiro.",
    fam_consent_body_one:
      "Esta alteração aplica-se a todo o seu plano familiar. O Aster envia um pedido de consentimento a {{count}} membro. A alteração só entra em vigor depois de todos os membros aceitarem.",
    fam_consent_body_other:
      "Esta alteração aplica-se a todo o seu plano familiar. O Aster envia um pedido de consentimento a {{count}} membros. A alteração só entra em vigor depois de todos os membros aceitarem.",
    purge_confirm_message_one:
      "Isto elimina permanentemente {{count}} e-mail importado de {{email}}. Não é possível anular esta ação.",
    purge_confirm_message_other:
      "Isto elimina permanentemente todos os {{count}} e-mails importados de {{email}}. Não é possível anular esta ação.",
    alias_export_summary_one: "{{count}} entrada em {{files}}.",
    alias_export_summary_other: "{{count}} entradas em {{files}}.",
    app_lock_attempts_remaining_one: "Resta {{count}} tentativa",
    app_lock_attempts_remaining_other: "Restam {{count}} tentativas",
    vacation_reply_count: "{{count}} respostas enviadas",
    vacation_n_replies_sent_one: "{{count}} resposta enviada",
    vacation_n_replies_sent_other: "{{count}} respostas enviadas",
    dev_databases_count: "{{count}} bancos de dados",
    fam_org_activity_events_one: "{{count}} evento",
    fam_org_activity_events_other: "{{count}} eventos",
    family_activity_events_one: "{{count}} evento",
    family_activity_events_other: "{{count}} eventos",
    fam_org_2fa_banner_one:
      "{{count}} membro não ativou a autenticação de dois fatores",
    fam_org_2fa_banner_other:
      "{{count}} membros não ativaram a autenticação de dois fatores",
    family_security_warning_2fa_one:
      "{{count}} membro não ativou a autenticação de dois fatores",
    family_security_warning_2fa_other:
      "{{count}} membros não ativaram a autenticação de dois fatores",
    fam_org_sec_session_count_one: "{{count}} sessão ativa",
    fam_org_sec_session_count_other: "{{count}} sessões ativas",
    fam_org_stat_seats_available_one: "{{count}} vaga disponível",
    fam_org_stat_seats_available_other: "{{count}} vagas disponíveis",
    fam_org_members_count_one:
      "{{used}} de {{max}} vagas usadas, {{count}} vaga disponível",
    fam_org_members_count_other:
      "{{used}} de {{max}} vagas usadas, {{count}} vagas disponíveis",
    app_password_required: "Palavra-passe de app necessária",
    category_info_newsletters: "Novidades e listas de e-mail que assina.",
    category_info_transactions:
      "Pedidos, pagamentos e recibos de lojas e serviços.",
    category_newsletters: "Newsletters",
    category_transactions: "Compras",
    gmail_app_password_notice:
      "Este fornecedor exige uma palavra-passe de app. A palavra-passe normal da sua conta não funciona.",
    gmail_sync_intro:
      "O Aster importa todos os seus e-mails, incluindo os arquivados, os enviados e os marcadores. Para ligar, crie uma palavra-passe de app e cole-a no Aster.",
    gmail_sync_note_unavailable:
      "Se as palavras-passe de app não aparecerem, ative a verificação em duas etapas e confira de novo. Elas não estão disponíveis para contas que usam apenas chaves de segurança, contas do Programa Proteção Avançada e algumas contas de trabalho ou escola.",
    gmail_sync_setup_button: "Mostrar as etapas",
    gmail_sync_step_2: "Crie uma palavra-passe de app e copie-a.",
    gmail_sync_step_4:
      "Introduza o seu endereço de e-mail e cole a palavra-passe de app no Aster.",
    gmail_wizard_app_password_error_body:
      "A palavra-passe normal da sua conta não funciona aqui. Ative a verificação em duas etapas, crie uma palavra-passe de app e cole essa palavra-passe acima.",
    gmail_wizard_app_password_error_title: "Essa palavra-passe não foi aceite",
    gmail_wizard_connect: "Ligar a caixa de correio",
    gmail_wizard_step_1_body:
      "A sua conta precisa da verificação em duas etapas para criar palavras-passe de app. Se ela já estiver ativa, vá para a próxima etapa.",
    gmail_wizard_step_1_title: "Ative a verificação em duas etapas",
    gmail_wizard_step_2_body:
      "Na página “Palavras-passe de app”, introduza um nome como Aster e clique em “Criar”. Copie a palavra-passe de 16 caracteres que aparece, porque ela é mostrada só uma vez.",
    gmail_wizard_step_3_body:
      "As definições da sua caixa de correio controlam que mensagens o Aster pode importar. No separador “Marcadores”, marque “Mostrar no IMAP” para “Todos os e-mails”, “E-mails enviados” e cada um dos seus marcadores. No separador “Encaminhamento e POP/IMAP”, defina os limites de tamanho da pasta como “Não limitar” e clique em “Guardar alterações”.",
    gmail_wizard_step_4_body:
      "Use o endereço da conta para a qual criou a palavra-passe de app.",
    gmail_wizard_step_3_labels_action: "Abrir definições de marcadores",
    gmail_wizard_step_3_imap_action: "Abrir definições de IMAP",
    gmail_wizard_step_5_title: "Cole a palavra-passe de app",
    gmail_wizard_step_5_body:
      "Cole a palavra-passe de aplicação abaixo, com ou sem espaços. O Aster guarda-a encriptada e utiliza-a apenas para sincronizar esta caixa de correio.",
    gmail_wizard_import_note:
      "O Aster importa todo o seu correio, incluindo as mensagens arquivadas, as enviadas e as etiquetas. Caixas de correio grandes podem demorar alguns dias, e pode continuar a utilizar o Aster durante a importação.",
    gmail_wizard_title: "Ligue a sua caixa de correio",
    protocol_desc_imap:
      "Importa o novo correio e as pastas. As alterações não são replicadas.",
    protocol_desc_pop3:
      "Importa o novo correio apenas da sua caixa de entrada.",
    protocol_tooltip_imap:
      "O Aster importa o novo correio e as pastas desta conta. As alterações, como eliminações, não são replicadas em nenhum sentido.",
    protocol_tooltip_jmap:
      "O JMAP é um protocolo de sincronização moderno que poucos fornecedores suportam.",
    protocol_tooltip_pop3:
      "O Aster importa o novo correio apenas da caixa de entrada desta conta. As alterações, como eliminações, não são replicadas em nenhum sentido.",
    show_side_panel_description:
      "Mantenha os contactos e outras ferramentas num painel ao lado das mensagens.",
    sidebar_layout: "Esquema da barra lateral",
    other_mail_apps: "Aster Bridge",
    hint_invite_friends: "Partilhe a sua ligação e ganhe recompensas",
    hint_other_mail_apps:
      "Use o Aster Mail em apps como o Thunderbird e o Apple Mail",
    sidebar_layout_description:
      "Arraste os itens para qualquer ordem. Desative os que não utiliza.",
    sidebar_more_description: "Os itens em Mais ficam ocultos até o abrir.",
    sidebar_moved: "{{name}} movido para a posição {{position}} de {{total}}",
    sidebar_drag_handle: "Arrastar para mover {{name}}",
    category_muted_toast:
      "{{name}}: notificações silenciadas. Não irá recebê-las.",
    category_unmuted_toast:
      "{{name}}: notificações reativadas. Voltará a recebê-las.",
    reset_sidebar_layout: "Repor esquema",
    sidebar_mail_section_description:
      "A caixa de entrada aparece sempre na barra lateral.",
    sidebar_show_all_folders: "Mostrar todas as pastas",
    sidebar_show_all_folders_description:
      "Mostra todas as pastas na barra lateral, não apenas as cinco primeiras.",
    sidebar_spam_unread_count: "Mostrar contagem de não lidas no Spam",
    sidebar_spam_unread_count_description:
      "Mostra quantas mensagens no Spam estão por ler, para que o correio legítimo que lá vá parar não passe despercebido.",
    sidebar_label_unread_count: "Mostrar contagem de não lidas nas etiquetas",
    sidebar_label_unread_count_description:
      "Mostra quantas conversas de cada etiqueta estão por ler.",
    sidebar_move_section_up: "Mover {{name}} para cima",
    sidebar_move_section_down: "Mover {{name}} para baixo",
    screener_tab: "Filtro de remetentes",
    screener_title: "Filtro de remetentes",
    screener_description:
      "Retenha os emails de pessoas que ainda não lhe escreveram até decidir.",
    screener_hold: "Reter emails de novos remetentes",
    screener_hold_description:
      "Quem já está na sua caixa de correio continua a chegar até si.",
    screener_scope: "Filtrar emails enviados para",
    screener_scope_description:
      "Os aliases com remetentes fixados são ignorados, porque a fixação já decide quem lhes chega.",
    screener_scope_all: "Todos os endereços",
    screener_scope_some: "Só alguns endereços",
    screener_scope_pinned:
      "Os remetentes fixados já decidem quem chega a este alias",
    screener_scope_none: "Escolha pelo menos um endereço, ou filtre todos.",
    screener_undecided: "Se não decidir",
    screener_undecided_description:
      "O que acontece aos emails de remetentes a quem nunca responde.",
    screener_undecided_keep: "Continuar à espera",
    screener_undecided_30: "Eliminar ao fim de 30 dias",
    screener_undecided_90: "Eliminar ao fim de 90 dias",
    screener_notify: "Avisar-me de novos remetentes",
    screener_notify_description:
      "Receba uma notificação quando alguém novo estiver à espera.",
    screener_bypass_title: "Deixar passar sem perguntar",
    screener_bypass_description:
      "Os emails destas pessoas não passam pelo filtro.",
    screener_bypass_contacts: "Pessoas nos seus contactos",
    screener_bypass_contacts_description:
      "Verificado no seu dispositivo. Os seus contactos nunca saem dele.",
    screener_bypass_sent_to: "Pessoas a quem escreveu",
    screener_bypass_replies: "Respostas a emails que enviou",
    screener_bypass_allowlist: "Remetentes na sua lista de permitidos",
    screener_decisions_title: "As suas decisões",
    screener_decisions_description:
      "Mude de ideias sobre quem deixou entrar ou bloqueou.",
    screener_decisions_search: "Pesquisar remetentes...",
    screener_decisions_empty: "Ainda não decidiu sobre ninguém.",
    screener_decisions_no_match: "Nenhum remetente corresponde à pesquisa.",
    screener_decision_let_in: "Deixado entrar",
    screener_decision_block: "Bloqueado completamente",
    screener_decision_spam: "Enviado para Spam",
    screener_decision_label: "Decisão sobre {{email}}",
    screener_decisions_more: "Mostrar mais",
    screener_decisions_failed: "Não foi possível carregar as suas decisões.",
    screener_decision_changed: "Decisão atualizada",
    screener_footer:
      "Os remetentes que deixa entrar continuam a passar pelo filtro de spam. Os que bloqueia também aparecem em Bloqueados.",
    screener_settings_failed:
      "Não foi possível carregar as definições do filtro.",
  },
  mail: {
    move_to_to_field: "Mover para Para",
    move_to_cc_field: "Mover para Cc",
    move_to_bcc_field: "Mover para Bcc",
    recipient_options: "Opções para {email}",
    edit_recipient_address: "Editar endereço do destinatário",
    remove_recipient: "Remover {email}",
    resize_reading_pane: "Redimensionar o painel de leitura",
    image_size_prompt_title: "Reduzir o tamanho das imagens nesta mensagem?",
    image_size_prompt_description:
      "As imagens mais pequenas são enviadas mais depressa e respeitam os limites de tamanho de outros fornecedores de e-mail. O tamanho original mantém todos os detalhes.",
    image_size_reduce: "Reduzir tamanho da imagem",
    image_size_original: "Manter tamanho original",
    link_menu_open: "Abrir ligação",
    link_menu_copy: "Copiar ligação",
    image_viewer_title: "Imagem",
    image_menu_view: "Ver imagem",
    image_menu_copy_link: "Copiar endereço da ligação",
    image_menu_copy: "Copiar imagem",
    image_menu_save: "Guardar imagem",
    image_copied: "Imagem copiada para a área de transferência",
    image_copy_failed: "Não foi possível copiar a imagem. Tente novamente.",
    image_save_failed: "Não foi possível guardar a imagem. Tente novamente.",
    alias_view_sent: "Ver mensagens enviadas",
    alias_direction_label: "Direção do correio",
    alias_direction_all: "Todos",
    alias_direction_received: "Recebidos",
    alias_direction_sent: "Enviados",
    alias_sent_indexing:
      "As mensagens enviadas mais antigas ainda estão a ser indexadas.",
    bulk_archive_title: "Arquivar {{count}} e-mails?",
    bulk_archive_title_one: "Arquivar 1 e-mail?",
    bulk_archive_title_other: "Arquivar {{count}} e-mails?",
    bulk_spam_title: "Denunciar {{count}} e-mails como spam?",
    bulk_spam_title_one: "Denunciar 1 e-mail como spam?",
    bulk_spam_title_other: "Denunciar {{count}} e-mails como spam?",
    bulk_trash_title: "Mover {{count}} e-mails para o Lixo?",
    bulk_trash_title_one: "Mover 1 e-mail para o Lixo?",
    bulk_trash_title_other: "Mover {{count}} e-mails para o Lixo?",
    sender_rule_name: "{{sender}} para {{category}}",
    sender_identity_rotated:
      "A identidade de encriptação deste remetente mudou desde a última troca de mensagens. Se não esperava isto, confirme com essa pessoa por outro meio.",
    sender_identity_downgraded:
      "As mensagens deste remetente já não contam com proteção pós-quântica. Se não esperava isto, confirme com essa pessoa por outro meio.",
    accept_handshake_change: "Aceitar alteração",
    accept_handshake_change_failed:
      "Não foi possível guardar a alteração. Para tentar novamente, escolha Aceitar alteração.",
    recipient_handshake_lowered:
      "{{email}} passou a usar uma versão de encriptação anterior, o que acontece quando adiciona uma app como o Aster Bridge. As suas mensagens continuam encriptadas ponto a ponto e mantêm a proteção pós-quântica. Se não estava à espera disto, confirme com essa pessoa por outro meio.",
    recipient_handshake_unsigned:
      "O Aster não conseguiu verificar a assinatura da conta nas chaves de {{email}}. Antes de enviar algo confidencial, confirme a identidade dessa pessoa por outro meio.",
    recipient_handshake_older_opening:
      "Uma mensagem de {{email}} usou uma versão de encriptação anterior, o que acontece quando envia a partir de uma app como o Aster Bridge. As mensagens entre vós continuam encriptadas ponto a ponto e mantêm a proteção pós-quântica. Se não estava à espera disto, confirme com essa pessoa por outro meio.",
    recipient_lane_key_missing:
      "O Aster não encontra a chave de recuperação atual de {{email}}, por isso as suas mensagens para esta pessoa não incluem uma cópia de recuperação. Continuam encriptadas ponto a ponto. Se não esperava isto, confirme com esta pessoa de outra forma.",
    recipient_identity_downgraded:
      "As mensagens para {{email}} já não contam com proteção pós-quântica. Se não esperava isto, confirme com essa pessoa por outro meio.",
    sender_identity_unreadable:
      "A chave de encriptação guardada deste remetente não pode ser lida neste dispositivo, por isso esta mensagem não pode ser verificada. Para voltar a verificar as mensagens dessa pessoa, confirme a chave com ela por outro meio e escolha Confiar na nova chave.",
    repeated_delivery:
      "Esta mensagem chegou mais de uma vez. Se não esperava uma segunda cópia, confirme com o remetente de outra forma.",
    sender_identity_unverified:
      "Não é possível verificar que esta mensagem veio deste remetente. Se não estava à espera dela, confirme-a com essa pessoa por outro meio.",
    sender_identity_mismatch:
      "Esta mensagem foi encriptada com uma chave que não corresponde à chave publicada por este remetente. Não confie nela até confirmar a chave com essa pessoa por outro meio.",
    recipient_identity_changed:
      "A chave de encriptação de {{email}} mudou. Se não esperava isto, confirme a alteração com essa pessoa por outro meio antes de enviar informações confidenciais.",
    message_password_requirements:
      "Utilize pelo menos 12 caracteres e inclua um número, um símbolo ou letras maiúsculas e minúsculas.",
    recipient_identity_unconfirmed:
      "Este dispositivo ainda não confirmou a chave de encriptação de {{email}}. Pode confirmá-la em qualquer altura.",
    recipient_identity_untrusted:
      "A chave de encriptação de {{email}} mudou e não é possível confirmar a nova chave. Para enviar para este endereço, confirme a alteração com essa pessoa por outro meio e escolha Confiar na nova chave.",
    recipient_identity_retired:
      "A chave de encriptação oferecida para {{email}} é uma chave antiga que foi substituída, por isso não pode ser considerada fidedigna. Para enviar para este endereço, confirme a chave atual por outro meio.",
    sender_identity_retired:
      "A chave de encriptação deste remetente é uma chave antiga que foi substituída, por isso não pode ser considerada fidedigna. Confirme a chave atual por outro meio.",
    trust_new_key: "Confiar na nova chave",
    trust_new_key_failed:
      "A chave de encriptação mudou ou não foi possível verificá-la, por isso não foi considerada fidedigna. Para rever a chave atual, tente novamente.",
    load_all_thread_messages: "Carregar todas as mensagens",
    move_to_category: "Mover para a categoria",
    menu_applies_to_selection: "Aplica-se a {count} selecionados",
    menu_applies_to_all: "Aplica-se a todas as {count} mensagens",
    menu_applies_to_all_one: "Aplica-se a {count} mensagem",
    moved_to_category: "Movido para a categoria",
    drop_to_move_here: "Solte aqui para mover",
    tab_new_count: "novo(s)",
    tab_unread_count: "{{count}} não lidas",
    tab_unread_count_one: "{{count}} não lida",
    category_empty_primary_title: "Nada na Caixa de entrada",
    category_empty_primary_desc:
      "As suas mensagens pessoais e conversas aparecerão aqui.",
    category_empty_promotions_title: "Nenhuma oferta",
    category_empty_promotions_desc:
      "Promoções, descontos e e-mails de marketing aparecerão aqui, separados do resto do seu correio.",
    category_empty_social_title: "Nenhuma atualização social",
    category_empty_social_desc:
      "Mensagens de redes sociais e comunidades aparecerão aqui.",
    category_empty_updates_title: "Nenhuma notificação",
    category_empty_updates_desc:
      "Recibos, confirmações e faturas aparecerão aqui.",
    category_empty_forums_title: "Nenhuma discussão",
    category_empty_forums_desc:
      "Mensagens de listas de e-mail e grupos de discussão aparecerão aqui.",
    category_empty_finance_title: "Nenhum e-mail financeiro",
    category_empty_finance_desc:
      "Extratos, faturas e alertas de bancos e serviços financeiros aparecerão aqui.",
    category_empty_travel_title: "Nenhum e-mail de viagem",
    category_empty_travel_desc:
      "Reservas, itinerários e confirmações aparecerão aqui.",
    category_empty_shopping_title: "Nenhum e-mail de compras",
    category_empty_shopping_desc:
      "Confirmações de pedidos e atualizações de envio aparecerão aqui.",
    category_empty_newsletters_title: "Nenhum boletim",
    category_empty_newsletters_desc:
      "Os boletins e as listas de correio que subscreve aparecem aqui.",
    category_empty_transactions_title: "Nenhuma compra",
    category_empty_transactions_desc:
      "Pedidos, pagamentos e recibos de lojas e serviços aparecem aqui.",
    filter_empty_title: "Nenhuma mensagem corresponde a este filtro",
    filter_empty_clear: "Limpar filtro",
    category_empty_custom_desc:
      "E-mails que correspondem às regras desta categoria aparecerão aqui.",
    block_sender_on_alias: "Bloquear remetente no alias",
    block_sender_on_alias_success: "{{sender}} bloqueado em {{alias}}",
    block_sender_on_alias_failed:
      "Não foi possível bloquear este remetente. Tente novamente.",
    block_sender_on_alias_tooltip:
      "Impedir que este remetente alcance {{alias}}",
    encrypted_message_unavailable:
      "Não foi possível desencriptar esta mensagem. O remetente pode ter utilizado uma chave desatualizada.",
    pgp_password_protected_title: "Mensagem protegida por palavra-passe",
    pgp_password_protected_description:
      "O remetente encriptou esta mensagem com uma palavra-passe. Introduza a palavra-passe que o remetente partilhou consigo para a ler.",
    pgp_password_placeholder: "Palavra-passe",
    pgp_password_decrypt: "Desencriptar",
    pgp_password_decrypting: "A desencriptar...",
    pgp_password_incorrect:
      "Essa palavra-passe não funcionou. Confirme-a com o remetente e tente novamente.",
    inbox: "Caixa de entrada",
    sent: "Enviados",
    drafts: "Rascunhos",
    starred: "Com estrela",
    archive: "Arquivo",
    archive_action: "Arquivar",
    spam: "Spam",
    trash: "Lixo",
    scheduled: "Agendados",
    snoozed: "Adiados",
    all_mail: "Todos os e-mails",
    compose: "Compor",
    primary: "Principal",
    social: "Redes sociais",
    promotions: "Promoções",
    updates: "Atualizações",
    forums: "Fóruns",
    purchases: "Compras",
    all: "Todos",
    reply: "Responder",
    reply_all: "Responder a todos",
    react: "Reagir",
    you_reacted_with: "Reagiu com {{emoji}}",
    reaction_sent: "Reação enviada",
    reacted_with: "{{name}} reagiu com {{emoji}}",
    forward: "Encaminhar",
    to: "Para",
    cc: "Cc",
    bcc: "Bcc",
    subject: "Assunto",
    from: "De",
    date: "Data",
    attachments: "Anexos",
    translation_offer: "Esta mensagem está em {{language}}.",
    translation_translate: "Traduzir",
    translation_translate_to: "Traduzir para {{language}}",
    translation_message_language: "Idioma da mensagem",
    translation_offer_download:
      "Esta mensagem está em {{language}}. Traduzi-la transfere um pacote de idioma.",
    translation_translate_download: "Traduzir (transferência de {{size}})",
    translation_in_progress: "A traduzir no seu dispositivo…",
    translation_translated_from:
      "Traduzido do {{language}} no seu dispositivo.",
    translation_limited_quality:
      "A qualidade da tradução pode ser inferior para este idioma.",
    translation_show_original: "Mostrar original",
    translation_show_translation: "Mostrar tradução",
    translation_showing_original: "A mostrar a mensagem original.",
    translation_unavailable: "Não foi possível traduzir esta mensagem.",

    no_subject: "(Sem assunto)",
    no_messages: "Nenhuma mensagem",
    select_message_to_read: "Selecione uma mensagem para ler",
    unread: "Não lido",
    mark_as_read: "Marcar como lido",
    mark_as_unread: "Marcar como não lido",
    find_emails_from: "Encontrar e-mails de {{sender}}",
    move_to: "Mover para",
    label: "Etiqueta",
    send: "Enviar",
    discard: "Descartar",
    save_draft: "Guardar rascunho",
    back: "Voltar",
    archiving: "A arquivar...",
    mark_as_spam: "Marcar como spam",
    marking_as_spam: "A marcar como spam...",
    move_to_trash: "Mover para o Lixo",
    moving_to_trash: "A mover para o Lixo...",
    delete_permanently: "Eliminar permanentemente",
    deleting_permanently: "A eliminar permanentemente...",
    sending_in: "A enviar em",
    press_to_undo: "para desfazer",
    tap_undo_to_cancel: "Toque em desfazer para cancelar",
    cancel_sending: "Cancelar envio de e-mail",
    send_immediately: "Enviar e-mail imediatamente",
    new_message: "Nova mensagem",
    expand_compose: "Expandir janela de composição",
    minimize_compose: "Minimizar janela de composição",
    resize_compose: "Redimensionar janela de composição",
    resize_image: "Redimensionar imagem",
    image_options: "Opções da imagem",
    image_size_small: "Pequena",
    image_size_best_fit: "Ajustada",
    image_size_actual: "Tamanho original",
    image_edit_alt_text: "Editar texto alternativo",
    image_alt_text_label: "Texto alternativo",
    close_compose: "Fechar janela de composição",
    enter_fullscreen: "Entrar em ecrã inteiro",
    exit_fullscreen: "Sair do ecrã inteiro",
    draft: "Rascunho",
    to_label: "Para",
    cc_label: "Cc",
    bcc_label: "Bcc",
    encrypted: "Encriptado",
    snooze: "Adiar",
    unsnooze: "Reativar",
    pin: "Afixar",
    pin_to_top: "Afixar no topo",
    unpin: "Desfixar",
    mute: "Silenciar",
    print: "Imprimir",
    view_source: "Ver código-fonte",
    show_plain_text: "Mostrar como texto simples",
    show_original: "Mostrar original",
    share: "Partilhar",
    removing_returns_to_sent:
      "Se a remover da pasta, a mensagem volta para Enviados.",
    move_to_folder: "Mover para pasta",
    apply_label: "Aplicar etiqueta",
    select: "Selecionar",
    selected: "selecionado(s)",
    mark_all_read: "Marcar todos como lidos",
    empty_trash: "Esvaziar Lixo",
    empty_spam: "Esvaziar spam",
    report_phishing: "Reportar phishing",
    not_spam: "Não é spam",
    not_spam_reports_domains:
      "Esta ação comunica à Aster o domínio do remetente, os domínios dos links da mensagem e um hash do endereço do remetente.",
    pending_send_failed: "Não foi possível enviar esta mensagem.",
    pending_send_offline:
      "A aguardar ligação. Esta mensagem será enviada assim que voltar a estar online.",
    offline_saved_copy:
      "Está offline. Esta é a cópia guardada neste dispositivo.",
    send_failed_title: "Esta mensagem não foi entregue.",
    send_failed_help: "Verifique o endereço e envie a mensagem novamente.",
    spam_reasons_title: "Esta mensagem foi movida para o spam",
    spam_reason_content_analysis: "O conteúdo desta mensagem parece spam",
    spam_reason_spf_fail: "O remetente falhou na verificação SPF",
    spam_reason_dkim_fail:
      "A mensagem falhou na verificação da assinatura DKIM",
    spam_reason_dmarc_fail:
      "O domínio do remetente falhou na autenticação DMARC",
    spam_reason_missing_headers:
      "A mensagem não possui cabeçalhos de e-mail padrão",
    spam_reason_reply_to_mismatch:
      "O endereço de resposta não corresponde ao remetente",
    spam_reason_future_dated: "A mensagem está datada no futuro",
    spam_reason_phishing_url:
      "Contém um link presente numa lista de bloqueio de phishing",
    spam_reason_phishing_domain: "Aponta para um domínio associado a phishing",
    spam_reason_user_spam_learning:
      "Já denunciou spam do domínio deste remetente",
    spam_reason_global_domain_reputation:
      "O domínio do remetente tem má reputação",
    spam_reason_auth_hard_fail: "Não foi possível autenticar o remetente",
    spam_reason_sender_marked_spam: "Marcou este remetente como spam",
    block_sender: "Bloquear remetente",
    unblock_sender: "Desbloquear remetente",
    unsubscribe: "Cancelar subscrição",
    copy_code: "Copiar código",
    copy_code_value: "Copiar código {{code}}",
    code_card_title: "O seu código",
    code_card_caption: "O Aster encontrou este código no seu dispositivo.",
    copy_subject: "Copiar assunto",
    code_copied: "Código copiado",
    subject_copied: "Assunto copiado",
    edit_draft: "Editar rascunho",
    schedule: "Agendar",
    scheduling: "A agendar",
    saved: "Guardado",
    write_message: "Escreva a sua mensagem...",
    show_quoted_text: "Mostrar texto citado",
    hide_quoted_text: "Ocultar texto citado",
    remove_quoted_text: "Remover texto citado",
    edit_quoted_text: "Editar texto citado",
    quoted_text_removed: "Texto citado removido",
    restore_quoted_text: "Restaurar",
    quote_withheld:
      "O texto original não está incluído porque veio de uma mensagem encriptada.",
    reply_without_quote: "O texto original não está incluído nesta resposta.",
    include_quoted_text: "Incluir texto",
    quote_withheld_with_attachments:
      "O texto original e os anexos não estão incluídos porque vieram de uma mensagem encriptada. Anexos: {{names}}",
    include_text_and_attachments: "Incluir texto e anexos",
    quote_check_recipients:
      "O texto original veio de uma mensagem encriptada. Verifique os destinatários antes de o enviar.",
    confirm_quote_recipients: "Confirmar destinatários",
    quote_choice_title: "Incluir o texto original?",
    quote_choice_body:
      "Este texto veio de uma mensagem encriptada. Se o incluir, todas as pessoas a quem o enviar poderão lê-lo.",
    quote_choice_body_with_attachments:
      "Este texto e estes anexos vieram de uma mensagem encriptada. Se os incluir, todas as pessoas a quem os enviar poderão lê-los. Anexos: {{names}}",
    leave_out_quoted_text: "Não incluir",
    attach_encrypted_title: "Anexar esta mensagem?",
    attach_encrypted_body:
      "Esta mensagem estava encriptada quando a recebeu. A cópia anexada está desencriptada, pelo que todas as pessoas a quem a enviar poderão lê-la.",
    attach_message_action: "Anexar",
    show_forwarded: "Mostrar encaminhado",
    hide_forwarded: "Ocultar encaminhado",
    delete_this_draft: "Eliminar este rascunho?",
    all_emails: "Todos os e-mails",
    unread_only: "Apenas não lidos",
    read_only: "Apenas lidos",
    with_attachments: "Com anexos",
    filter: "Filtro",
    views: "Visualizações",
    quick_actions: "Ações rápidas",
    archive_all_read_emails: "Arquivar todos os e-mails lidos",
    delete_emails_older_than_30_days: "Eliminar e-mails com mais de 30 dias",
    sender_actions: "Ações do remetente",
    archive_all_from_sender: "Arquivar todos do remetente...",
    delete_all_from_sender: "Eliminar todos do remetente...",
    move_all_from_sender: "Mover todos do remetente para...",
    smart_actions: "Ações inteligentes",
    snooze_similar_emails: "Adiar e-mails semelhantes",
    bulk_unsubscribe: "Cancelar subscrições em massa",
    archive_all_newsletters: "Arquivar todas as newsletters",
    scanning_for_newsletters: "A procurar newsletters...",
    archiving_newsletters: "A arquivar newsletters...",
    mark_all_read_confirm_title: "Marcar tudo como lido?",
    mark_all_read_confirm_message:
      "Isto marca como lido cada e-mail não lido na sua caixa de entrada.",
    archive_all_read_confirm_title: "Arquivar todos os e-mails lidos?",
    archive_all_read_confirm_message:
      "Isto arquiva cada e-mail lido na sua caixa de entrada. Pode anular isto logo a seguir.",
    delete_old_confirm_title: "Eliminar e-mails com mais de 30 dias?",
    delete_old_confirm_message:
      "Isto move para o Lixo cada e-mail com mais de 30 dias. Pode anular isto logo a seguir.",
    delete_all: "Eliminar todos",
    archive_subtitle:
      "Arquive e-mails para manter a sua caixa de entrada limpa",
    trash_subtitle: "Os e-mails eliminados aparecerão aqui",
    compose_email: "Compor e-mail",
    one_hour_option: "1 hora",
    twenty_four_hours_option: "24 horas",
    seven_days_option: "7 dias",
    thirty_days_option: "30 dias",
    search_messages: "Pesquisar as suas mensagens...",
    search_by_sender: "Pesquisar por remetente",
    filter_by_attachments: "Filtrar por anexos",
    filter_by_status: "Filtrar por estado",
    search_by_recipient: "Pesquisar por destinatário",
    search_in_subject: "Pesquisar no assunto",
    searching: "A pesquisar...",
    empty_trash_button: "Esvaziar Lixo",
    empty_spam_button: "Esvaziar spam",
    archived_label: "Arquivado",
    write_reply: "Escreva a sua resposta...",
    trash_messages_confirmation:
      "As mensagens selecionadas são movidas para o Lixo e pode restaurá-las a partir daí.",
    delete_messages_title: "Eliminar mensagens",
    delete_messages_confirmation:
      "Isto elimina permanentemente as mensagens selecionadas. Não é possível anular esta ação.",
    confirm_bulk_action_scope_description_one:
      "Isto afeta o e-mail em {{scope}}.",
    confirm_bulk_action_count_description_one: "Isto afeta 1 e-mail.",
    remove_from_folder: "Remover da pasta",
    confirm_bulk_action_title: "Confirmar ação em massa",
    bulk_action_index_not_ready:
      "Este separador ainda está a ser indexado. Tente novamente dentro de instantes.",
    bulk_action_index_building:
      "Este separador ainda está a ser indexado. A ação começa assim que o índice estiver pronto.",
    bulk_action_index_capped:
      "Este separador tem demasiadas conversas para atualizar de uma vez. Selecione conversas e tente novamente.",
    archive_messages_confirmation: "Arquivar as mensagens selecionadas?",
    spam_email_sender_message:
      "Esta mensagem vai para o Spam, juntamente com outras mensagens deste remetente nesta vista. As novas mensagens deste remetente também vão para o Spam.",
    mark_spam_title: "Marcar como spam?",
    mark_spam_confirmation: "Marcar as mensagens selecionadas como spam?",
    archive_email_title: "Arquivar e-mail?",
    delete_email_confirmation:
      "Isto elimina permanentemente o e-mail. Não é possível anular esta ação.",
    empty_trash_confirmation:
      "Isto elimina permanentemente tudo o que está no Lixo. Não é possível anular esta ação.",
    empty_tag_subtitle: "E-mails com esta etiqueta aparecerão aqui",
    self_destructs_in: "Autodestrói em {{time}}",
    expires_in_time: "Expira em {{time}}",
    cancel_scheduled_confirmation:
      "Isto cancela o e-mail agendado e elimina o que escreveu. Para o manter como rascunho, abra o e-mail e selecione Editar.",
    shipping_label_created: "Etiqueta criada",
    shipping_shipped: "Enviado",
    shipping_in_transit: "Em trânsito",
    shipping_out_for_delivery: "Saiu para entrega",
    shipping_delivered: "Entregue",
    shipping_delivery_exception: "Exceção na entrega",
    shipping_status_unknown: "Estado desconhecido",
    bold: "Negrito",
    italic: "Itálico",
    underline: "Sublinhado",
    strikethrough: "Tachado",
    blockquote: "Citação",
    horizontal_rule: "Linha horizontal",
    bullet_list: "Lista com marcadores",
    numbered_list: "Lista numerada",
    insert_link: "Inserir link",
    insert_image: "Inserir imagem",
    attach_file: "Anexar ficheiro",
    text_alignment: "Alinhamento de texto",
    text_formatting: "Formatação de texto",
    align_left: "Alinhar à esquerda",
    align_center: "Centralizar",
    align_right: "Alinhar à direita",
    add_file: "Adicionar ficheiro",
    drop_to_attach: "Largue aqui para anexar",
    attaching_original_files: "A anexar os ficheiros originais",
    compose_total_size: "Tamanho total",
    display_text_placeholder: "Texto de exibição",
    url_placeholder: "https://exemplo.com",
    schedule_send: "Agendar envio",
    insert_template: "Inserir modelo",
    insert_signature: "Inserir assinatura",
    no_signature: "Sem assinatura",
    self_destruct: "Autodestruição",
    self_destruct_after: "Autodestruir após",
    search_history: "Histórico de pesquisa",
    search_error: "Não foi possível concluir a pesquisa. Tente novamente.",
    delete_draft_confirmation:
      "Isto elimina permanentemente o rascunho e quaisquer alterações não guardadas.",
    plain_text_warning:
      "Mudar para texto simples remove toda a formatação deste rascunho, e não é possível restaurá-la. Os seus outros rascunhos não são afetados.",
    remove_formatting: "Remover formatação",
    font_color: "Cor da fonte",
    highlight_color: "Cor de destaque",
    remove_highlight: "Remover destaque",
    write_message_placeholder: "Escrever mensagem",
    enter_password_placeholder: "Introduza a palavra-passe...",
    folder: "Pasta",
    empty_inbox_title: "A sua caixa de entrada está vazia",
    empty_inbox_subtitle: "Novas mensagens aparecerão aqui",
    empty_all_title: "Ainda não há mensagens aqui",
    empty_all_subtitle:
      "Aqui aparece tudo o que está na sua conta, exceto o spam e o Lixo",
    empty_sent_title: "Nenhuma mensagem enviada",
    empty_sent_subtitle: "As mensagens que enviar aparecerão aqui",
    empty_drafts_title: "Nenhum rascunho",
    empty_drafts_subtitle:
      "Os rascunhos em que está a trabalhar aparecerão aqui",
    empty_starred_title: "Nenhuma mensagem com estrela",
    empty_starred_subtitle:
      "Marque e-mails importantes com estrela para encontrá-los rapidamente",
    empty_archive_title: "Nada arquivado",
    empty_spam_title: "Nenhum spam",
    empty_spam_subtitle: "As mensagens marcadas como spam aparecem aqui",
    empty_trash_title: "O Lixo está vazio",
    empty_folder_title: "Esta pasta está vazia",
    empty_folder_subtitle: "Mova e-mails para aqui para os organizar",
    empty_tag_title: "Nenhum e-mail com esta etiqueta",
    empty_folder_named_title: "{{name}} está vazia",
    empty_tag_named_title: "Nenhum e-mail com a etiqueta {{name}}",
    empty_alias_named_title: "Nenhum e-mail para {{name}}",
    empty_default_subtitle: "Nada para mostrar aqui ainda",
    add_label: "Adicionar etiqueta",
    later_today_snooze: "Mais tarde hoje (4 horas)",
    tomorrow_snooze: "Amanhã (9h)",
    this_weekend_snooze: "Este fim de semana",
    next_week_snooze: "Próxima semana",
    pick_date_time: "Escolher data e hora",
    restore: "Restaurar",
    move_to_inbox: "Mover para a caixa de entrada",
    report_spam: "Reportar spam",
    clear_selection: "Limpar seleção",
    archive_email_question: "Arquivar e-mail?",
    move_to_trash_question: "Mover para o Lixo?",
    archive_email_message: "Este e-mail será movido para a sua pasta Arquivo.",
    trash_email_message: "Este e-mail será movido para o Lixo.",
    toggle_filters: "Alternar filtros",
    save_search: "Guardar esta pesquisa",
    clear_search_data: "Limpar dados de pesquisa",
    cancel_scheduled_email: "Cancelar e-mail agendado",
    cancel_scheduled_emails: "Cancelar e-mails agendados",
    cancel_scheduled_emails_body:
      "Isto cancela os e-mails agendados e elimina o que escreveu.",
    older_emails: "E-mails mais antigos",
    email_content: "Conteúdo do e-mail",
    remove_attachment: "Remover anexo",
    keep_scheduled: "Manter agendado",
    cancelling: "A cancelar...",
    cancel_email: "Cancelar e-mail",
    go_to_inbox: "Ir para a Caixa de entrada",
    go_to_sent: "Ir para Enviados",
    go_to_drafts: "Ir para Rascunhos",
    go_to_starred: "Ir para Com estrela",
    go_to_archive: "Ir para Arquivo",
    go_to_trash: "Ir para o Lixo",
    go_to_spam: "Ir para Spam",
    go_to_scheduled: "Ir para Agendados",
    go_to_all_mail: "Ir para Todos os e-mails",
    view_inbox: "Ver a sua caixa de entrada",
    view_sent: "Ver e-mails enviados",
    view_drafts: "Ver rascunhos",
    view_starred: "Ver e-mails com estrela",
    view_archived: "Ver e-mails arquivados",
    view_deleted: "Ver e-mails eliminados",
    view_spam: "Ver e-mails de spam",
    view_scheduled: "Ver e-mails agendados",
    view_all_mail: "Ver todos os e-mails",
    start_new_message: "Começar a escrever uma nova mensagem",
    mark_all_unread_as_read: "Marcar todos os e-mails não lidos como lidos",
    move_read_to_archive: "Mover todos os e-mails lidos para o arquivo",
    move_old_to_trash: "Mover e-mails antigos para o Lixo",
    star_all_unread: "Marcar todos os e-mails não lidos com estrela",
    add_star_unread: "Adicionar estrela a todas as mensagens não lidas",
    remove_all_stars: "Remover todas as estrelas",
    unstar_all: "Remover estrela de todos os e-mails",
    permanently_delete_trash: "Eliminar permanentemente todos os itens do Lixo",
    move_spam_to_trash: "Mover todos os e-mails de spam para o Lixo",
    check_new_emails: "Verificar novos e-mails",
    switch_to_light: "Mudar para modo claro",
    switch_to_dark: "Mudar para modo escuro",
    toggle_theme: "Alternar entre tema claro e escuro",
    open_settings: "Abrir definições",
    configure_preferences: "Configurar as suas preferências",
    view_keyboard_shortcuts: "Ver todos os atalhos de teclado",
    log_out_label: "Terminar sessão",
    log_out_account: "Terminar sessão na sua conta",
    category_navigation: "Navegação",
    category_mail: "E-mail",
    category_view: "Visualização",
    sort_relevance: "Relevância",
    sort_newest: "Mais recentes primeiro",
    sort_oldest: "Mais antigos primeiro",
    sort_sender: "Nome do remetente",
    filter_today: "Hoje",
    filter_this_week: "Esta semana",
    filter_this_month: "Este mês",
    filter_unread: "Não lidos",
    filter_starred: "Com estrela",
    filter_attachments: "Anexos",
    mark_read_title: "Marcar como lido",
    mark_unread_title: "Marcar como não lido",
    star_title: "Estrela",
    unstar_title: "Remover estrela",
    has_attachments_search: "Tem anexos",
    has_pdf_search: "Tem ficheiros PDF",
    unread_emails_search: "E-mails não lidos",
    starred_emails_search: "E-mails com estrela",
    in_sent_folder: "Na pasta de enviados",
    after_date_search: "Após data",
    from_today_search: "De hoje",
    exclude_sender: "Excluir remetente",
    please_enter_name: "Introduza um nome",
    contact: "Contacto",
    emails: "E-mails",
    recent_searches: "Pesquisas recentes",
    saved_searches: "Pesquisas guardadas",
    result_cache: "Cache de resultados",
    query: "Consulta",
    enter_search_name: "Introduza um nome para esta pesquisa...",
    no_results_for: "Nenhum resultado para “{{query}}”",
    try_search_operators: "Tente refinar a sua pesquisa com operadores",
    search_operators: "Operadores de pesquisa",
    search_by_sender_subject_content:
      "Pesquisar por remetente, assunto ou conteúdo",
    has_attachments: "Tem anexos",
    search_in: "Pesquisar em",
    from_date: "Da data",
    to_date: "Até à data",
    no_results_found: "Nenhum resultado encontrado",
    search_filters_active:
      "Existem filtros ativos. Limpe-os para ver mais resultados.",
    clear_filters: "Limpar filtros",
    chip_date_range: "{{ from }} a {{ to }}",
    view_all_results: "Ver todos os resultados para “{{query}}”",
    folders: "Pastas",
    showing_results: "A mostrar {{shown}} de {{total}} resultados",
    indexing: "A indexar",
    active_filters: "Filtros ativos:",
    quick_filters: "Filtros rápidos:",
    larger_than_search: "Maior que 5 MB",
    navigate: "Navegar",
    load_more_results: "Carregar mais resultados ({{remaining}} restantes)",
    contacts: "Contactos",
    scheduled_for: "Agendado para",
    scheduled_send_failed_sending_disabled:
      "Esta mensagem agendada não foi enviada porque o envio está desativado no endereço de remetente. Para a enviar, ative o envio desse endereço nas Definições e volte a agendá-la.",
    scheduled_send_failed:
      "Não foi possível enviar esta mensagem. Escolha uma nova hora de envio para tentar novamente.",
    spam_email_message: "Este e-mail será movido para a sua pasta Spam.",
    delete_permanently_question: "Eliminar permanentemente?",
    empty_spam_folder_question: "Esvaziar pasta de spam?",
    empty_spam_description:
      "Isto elimina permanentemente todas as {{count}} mensagens no Spam. Não é possível anular esta ação.",
    empty_spam_description_one:
      "Isto elimina permanentemente {{count}} mensagem no Spam. Não é possível anular esta ação.",
    empty_trash_question: "Esvaziar Lixo?",
    empty_trash_description:
      "Isto elimina permanentemente todas as {{count}} mensagens no Lixo. Não é possível anular esta ação.",
    empty_trash_description_one:
      "Isto elimina permanentemente {{count}} mensagem no Lixo. Não é possível anular esta ação.",
    folder_not_found_title: "Não foi possível encontrar esta pasta",
    folder_not_found_subtitle:
      "Esta pasta pode ter sido eliminada ou nunca ter existido. Escolha outra pasta na barra lateral.",
    tag_not_found_title: "Não foi possível encontrar esta etiqueta",
    tag_not_found_subtitle:
      "Esta etiqueta pode ter sido eliminada ou nunca ter existido. Escolha outra etiqueta na barra lateral.",
    folder_locked_title: "Esta pasta está bloqueada.",
    enter_password_to_access:
      'Para abrir "{{folder}}", introduza a sua palavra-passe.',
    no_password: "Sem palavra-passe",
    replying_to: "A responder a {{name}}",
    reply_sent_successfully: "Resposta enviada",
    successfully_unsubscribed: "Subscrição cancelada",
    unsubscribe_failed:
      "Não foi possível cancelar a subscrição. Tente novamente mais tarde.",
    unsubscribe_on_website:
      "Cancele a subscrição deste remetente no site dele.",
    unsubscribe_not_confirmed:
      "O remetente não confirmou. Cancele a subscrição no site dele.",
    unsubscribe_use_email_link:
      "Utilize a ligação de cancelamento da subscrição no email.",
    unsubscribe_some_need_website:
      "Alguns remetentes exigem que cancele a subscrição no site deles.",
    open_page: "Abrir página",
    stop_receiving_from: "Parar de receber e-mails de",
    send_email: "Enviar e-mail",
    order_number: "Pedido #{{id}}",
    items: "Itens",
    more_items_count: "+{{count}} itens a mais",
    more_items_count_one: "+{{count}} item a mais",
    card_ending_in: "Cartão terminado em {{last_four}}",
    purchase_extraction_privacy:
      "Extraído localmente do seu e-mail, e nada é enviado aos nossos servidores.",
    receipt_from: "Recibo de {{merchant}}",
    receipt_number: "Recibo n.º {{id}}",
    receipt_review_looks_right: "Está correto",
    receipt_review_not_right: "Não está correto?",
    receipt_review_title: "Corrigir os detalhes",
    receipt_review_hide: "Ocultar este cartão",
    receipt_review_saved:
      "Detalhes do recibo atualizados. Os próximos recibos deste remetente usam o nome corrigido.",
    receipt_review_thanks: "Obrigado pelo seu feedback",
    view_receipt: "Ver recibo",
    view_order: "Ver encomenda",
    receipt_payment: "Pagamento",
    order_from: "Encomenda de {{merchant}}",
    package_from: "Encomenda de {{carrier}}",
    order_details: "Detalhes da encomenda",
    ordered_on: "Encomendado em {{date}}",
    merchant: "Loja",
    merchant_placeholder: "Nome da loja ou empresa",
    add_subject_placeholder: "Adicionar um assunto",
    order_number_label: "Número da encomenda",
    show_details: "Mostrar detalhes",
    hide_details: "Ocultar detalhes",
    tracking_number: "Número de seguimento",
    delivered_on: "Entregue em {{date}}",
    expected_by: "Previsto até {{date}}",
    shipped_on: "Enviado em {{date}}",
    shipment_update: "Atualização do envio",
    track_package: "Seguir encomenda",
    external_content_blocked: "Conteúdo externo bloqueado ({{message}})",
    message_deleted: "Esta mensagem foi eliminada",
    unknown_recipient: "(destinatário desconhecido)",
    lines_count: "{{count}} linhas",
    lines_count_one: "{{count}} linha",
    messages_label: "mensagens",
    star: "Estrela",
    unstar: "Remover estrela",
    mark_unread: "Marcar como não lido",
    mark_read: "Marcar como lido",
    verified_sender: "Domínio verificado",
    verified_sender_desc:
      "Os servidores da Aster verificaram que o remetente é proprietário de {{domain}}.",
    sender_warning_title: "Verifique o endereço do remetente",
    sender_warning_address_in_name:
      "O nome do remetente mostra {{claimed}}, mas esta mensagem vem de {{address}}.",
    sender_warning_lookalike_name:
      "O nome do remetente está escrito para se parecer com {{claimed}}, mas esta mensagem vem de {{address}}.",
    sender_warning_brand_name:
      "O nome do remetente menciona {{claimed}}, mas esta mensagem vem de {{address}}, que não é um endereço conhecido de {{claimed}}.",
    sender_warning_home_brand_name:
      "Esta mensagem não é da Aster. Vem de {{address}}. A Aster nunca lhe pede a palavra-passe nem a frase de recuperação por e-mail.",
    sender_warning_lookalike_domain:
      "O domínio {{domain}} parece-se com {{claimed}}, mas é um domínio diferente.",
    sender_contact_notice:
      "Este remetente tem o mesmo nome que o seu contacto {{name}}, mas utiliza um endereço diferente.",
    sender_reply_to_notice:
      "As respostas a esta mensagem são enviadas para {{address}}, que pertence a um domínio diferente do remetente.",
    email_auth_unverified: "Não verificado",
    email_auth_unverified_desc:
      "A Aster não conseguiu confirmar que {{domain}} enviou esta mensagem. Antes de abrir ligações ou anexos, verifique se conhece o remetente.",
    email_auth_label: "Autenticação do remetente: {{verdict}}",
    email_auth_partial: "Verificações inconclusivas",
    email_auth_partial_desc:
      "Algumas verificações deram resultados invulgares para {{domain}}. Tenha cuidado com ligações e anexos.",
    email_auth_failed: "Falha na autenticação",
    email_auth_failed_desc:
      "Esta mensagem falhou nas verificações que confirmam que foi enviada por {{domain}}. Pode ser falsificada.",
    email_auth_source: "Verificado pelo Aster quando a mensagem chegou.",
    email_auth_details_label: "Autenticação:",
    email_auth_status_pass: "Passou",
    email_auth_status_fail: "Falhou",
    email_auth_status_none: "Não usado",
    email_auth_status_missing: "Não verificado",
    mailed_by_label: "Enviado por:",
    signed_by_label: "Assinado por:",
    reply_to_label: "Responder para:",
    authentication_section: "Autenticação",
    reply_to_other_domain:
      "As respostas vão para um domínio diferente do remetente.",
    mailing_list_label: "Lista de correio:",
    list_unsubscribe_available: "Inclui ligação para cancelar a subscrição",
    email_auth_summary_authenticated:
      "As verificações confirmam que {{domain}} enviou esta mensagem.",
    email_auth_summary_unverified:
      "As verificações não confirmaram que {{domain}} enviou esta mensagem.",
    email_auth_summary_unavailable:
      "Os resultados de autenticação não estão disponíveis para esta mensagem.",
    email_auth_spf_pass:
      "O servidor de envio tem autorização para enviar correio por este domínio.",
    email_auth_spf_fail:
      "O servidor de envio não tem autorização para enviar correio por este domínio.",
    email_auth_dkim_pass:
      "A assinatura é válida, por isso a mensagem não foi alterada depois de assinada.",
    email_auth_dkim_fail:
      "A assinatura é inválida, ou a mensagem foi alterada depois de assinada.",
    email_auth_dmarc_pass:
      "A mensagem cumpre a política do domínio do remetente.",
    email_auth_dmarc_fail:
      "A mensagem não cumpre a política do domínio do remetente. O remetente pode não ser quem diz ser.",
    email_auth_check_none: "O domínio do remetente não usa esta verificação.",
    email_auth_check_missing:
      "Não foi registado nenhum resultado para esta verificação.",
    email_auth_check_other:
      "A verificação deu um resultado invulgar: {{value}}.",
    header_help_received:
      "Um servidor por onde esta mensagem passou até chegar a si. O primeiro é o mais recente.",
    header_help_return_path:
      "Para onde vão as devoluções. O SPF verifica o domínio deste endereço.",
    header_help_authentication_results:
      "Os resultados de SPF, DKIM e DMARC, escritos pelo servidor que os verificou.",
    header_help_received_spf:
      "O resultado do SPF: se o servidor de envio pode enviar correio pelo domínio.",
    header_help_dkim_signature:
      "Uma assinatura adicionada pelo domínio de envio, para detetar alterações à mensagem.",
    header_help_arc:
      "Guarda os resultados originais quando um reencaminhador ou uma lista de correio passa a mensagem.",
    header_help_message_id:
      "Um identificador único que o remetente deu a esta mensagem.",
    header_help_list_unsubscribe:
      "Como cancelar a subscrição desta lista de correio.",
    header_help_spam: "O veredicto e a pontuação do filtro de spam.",
    header_added_before_aster:
      "Adicionado antes de chegar ao Aster - não verificado",
    headers_formatted: "Formatado",
    headers_raw: "Original",
    headers_view_label: "Vista dos cabeçalhos",
    copy_message_id: "Copiar ID da mensagem",
    hide_source: "Ocultar código-fonte",
    view_dark_mode: "Ver em modo escuro",
    exit_dark_mode: "Sair do modo escuro",
    view_all_dark_mode: "Ver tudo em modo escuro",
    exit_all_dark_mode: "Sair do modo escuro para todos",
    sent_label: "Enviado",
    scheduled_label: "Agendado",
    trashed_label: "No Lixo",
    spam_label: "Spam",
    spam_tip_general: "Esta mensagem está na sua pasta de spam.",
    spam_tip_moved: "Esta mensagem foi movida para o spam depois de chegar.",
    spam_tip_sender:
      "Escolheu enviar para o spam as mensagens deste remetente.",
    spam_tip_rule:
      "Uma das suas regras ou definições de endereço enviou esta mensagem para o spam.",
    spam_tip_filter:
      "O filtro de spam assinalou esta mensagem como provável spam.",
    spam_tip_filter_unconfirmed:
      "O filtro de spam assinalou esta mensagem, que também não passou nas verificações que confirmam quem a enviou.",
    spam_tip_caution:
      "Não abra ligações ou anexos nem partilhe dados pessoais, a menos que confie no remetente.",
    attachment_chips_more: "+{{count}} mais",
    page_of_total: "Página {{current}} de {{total}}",
    page_jump_newest: "Mais recentes",
    page_jump_oldest: "Mais antigos",
    page_jump_go_to: "Ir para a página",
    page_jump_input: "Número da página",
    page_jump_invalid: "Introduza uma página de 1 a {{total}}",
    total_pages_label: "{{count}} páginas",
    total_pages_label_one: "{{count}} página",
    loading_preview: "A carregar pré-visualização…",
    preview_failed:
      "Não foi possível carregar a pré-visualização. Para a ver, abra o e-mail.",
    pdf_preview_failed:
      "Não é possível apresentar este PDF aqui. Para o abrir, transfira-o.",
    pdf_password_title: "Este PDF está protegido por palavra-passe",
    pdf_password_description:
      "Para ver este PDF, introduza a respetiva palavra-passe. A palavra-passe fica neste dispositivo.",
    pdf_password_label: "Palavra-passe do PDF",
    pdf_password_incorrect: "A palavra-passe está incorreta. Tente novamente.",
    pdf_password_submit: "Abrir",
    pdf_password_protected: "Protegido por palavra-passe",
    move_n_conversations: "Mover {{ count }} conversas",
    move_n_conversations_one: "Mover {{count}} conversa",
    move_n_conversations_other: "Mover {{count}} conversas",
    view_message: "Ver mensagem",
    open_full_view: "Abrir em vista completa",
    blocking: "A bloquear...",
    block: "Bloquear",
    unsubscribe_title: "Cancelar subscrição",
    unsubscribe_from_sender_title: "Cancelar a subscrição de {{name}}?",
    unsubscribe_from_list_title: "Cancelar a subscrição desta lista?",
    unsubscribe_one_click_body:
      "O Aster Mail envia o pedido de cancelamento por si.",
    unsubscribe_mailto_body:
      "O Aster Mail envia um e-mail de cancelamento por si.",
    unsubscribe_link_body:
      "Este remetente trata os cancelamentos no próprio site.",
    unsubscribe_senders_title: "Cancelar a subscrição de {{count}} remetentes?",
    unsubscribe_senders_title_one:
      "Cancelar a subscrição de {{count}} remetente?",
    unsubscribe_bulk_body:
      "O Aster Mail envia um pedido de cancelamento a cada remetente que o aceita.",
    manual_unsubscribe_link: "Link para cancelar a subscrição manualmente:",
    empty_snoozed_title: "Nenhum e-mail adiado",
    empty_snoozed_subtitle: "Os e-mails que adiar aparecem aqui",
    empty_scheduled_title: "Nada agendado",
    empty_scheduled_subtitle:
      "Os e-mails que agendar para mais tarde aparecem aqui",
    empty_alias_title: "Ainda não há e-mails para este alias",
    empty_alias_subtitle:
      "Os e-mails enviados para ou a partir deste alias aparecem aqui",
    list_loading: "A carregar",
    list_offline_waiting:
      "Está offline. O seu correio é carregado quando voltar a ligar-se.",
    list_load_failed_title: "O seu e-mail não carregou",
    block_sender_spam_warning:
      "Os novos e-mails deste remetente vão para o Spam. Pode desbloqueá-lo mais tarde na sua lista de bloqueios.",
    block_sender_confirm_message:
      "Bloquear {{email}}? Deixará de receber e-mails desta pessoa.",
    unsubscribe_confirm_message:
      "Cancelar a subscrição desta lista de correio?",
    max_composers_warning:
      "Pode ter até três janelas de composição abertas ao mesmo tempo. Para abrir uma nova, feche uma. Os seus rascunhos estão guardados.",
    self_destruct_tooltip:
      "Este e-mail será eliminado permanentemente quando o temporizador expirar",
    next_month_snooze: "Próximo mês",
    filter_yesterday: "Ontem",
    filter_last_week: "Semana passada",
    filter_last_month: "Mês passado",
    date_group_today: "Hoje",
    date_group_yesterday: "Ontem",
    date_group_this_week: "Esta semana",
    date_group_last_week: "Semana passada",
    date_group_this_month: "Este mês",
    date_group_last_month: "Mês passado",
    date_group_older: "Mais antigos",
    sender_group_unknown: "Remetente desconhecido",
    filter_has_attachment: "Tem anexo",
    search_exact_match: "Correspondência exata",
    message_label: "mensagem",
    all_on_page_selected:
      "Todas as {{ count }} conversas nesta página estão selecionadas.",
    all_on_page_selected_one:
      "{{ count }} conversa nesta página está selecionada.",
    select_all_in_folder:
      "Selecionar todas as {{ count }} conversas em {{ folder }}",
    select_all_in_folder_one: "Selecionar {{ count }} conversa em {{ folder }}",
    select_all_in_folder_unknown:
      "Selecionar todas as conversas em {{ folder }}",
    all_in_folder_selected_unknown:
      "Todas as conversas em {{ folder }} estão selecionadas.",
    all_in_folder_selected:
      "Todas as {{ count }} conversas estão selecionadas.",
    all_in_folder_selected_one: "{{ count }} conversa está selecionada.",
    reply_subject_prefix: "Re:",
    reply_from_mismatch_title: "Responder de outro endereço?",
    reply_from_mismatch_message:
      "Este e-mail foi recebido em {{ received }}, mas a sua resposta será enviada de {{ selected }}. Responder de outro endereço pode revelá-lo ao remetente e a resposta pode ser rejeitada.",
    reply_from_mismatch_use_received: "Utilizar o endereço de receção",
    sending_disabled_badge: "Envio desativado",
    shake_feedback_prompt: "Algo não está a funcionar? Diga-nos.",
    shake_feedback_send: "Enviar comentários",
    shake_feedback_dismiss: "Não, obrigado",
    reply_from_mismatch_banner:
      "Este email foi recebido em {{ received }}, mas a sua resposta será enviada a partir de {{ selected }}.",
    reply_from_mismatch_banner_switch: "Enviar a partir de {{ received }}",
    reply_from_mismatch_send_anyway: "Enviar mesmo assim",
    reply_from_unknown_title: "Verifique o endereço do remetente",
    reply_from_unknown_message:
      "O Aster não consegue determinar qual dos seus endereços recebeu este email. A sua resposta será enviada de {{ selected }}. Para enviar de outro endereço, cancele e escolha-o primeiro.",
    forward_subject_prefix: "Enc:",
    forward_as_attachment: "Reencaminhar como anexo",
    forward_as_attachment_failed:
      "Não foi possível anexar este email. Tente novamente.",
    priority: "Prioridade",
    priority_high: "Alta",
    priority_normal: "Normal",
    priority_low: "Baixa",
    high_priority: "Prioridade alta",
    low_priority: "Prioridade baixa",
    edit_subject: "Editar assunto",
    reset_subject: "Repor assunto",
    field_not_editable: "Não pode editar este campo",
    reply_quote_header: "Em {{ date }}, {{ name }} escreveu:",
    download_file_named: "Transferir {{ filename }}",
    to_recipients_prefix: "para {{ recipients }}",
    received_on_prefix: "recebido em {{ address }}",
    received_via_alias: "entregue no seu alias {{ address }}",
    alias_sender_leaked_title:
      "Este endereço pode ter sido divulgado ou vendido",
    alias_sender_unexpected:
      "{{ domain }} não é um dos sites que guardou para {{ address }}.",
    alias_sender_ghost:
      "Recebeu uma mensagem de {{ domain }} no seu alias ghost {{ address }}, mas não escreveu nada nesta conversa.",
    alias_sender_disable: "Desativar este endereço",
    alias_sender_approve: "Este remetente é de confiança",
    exact_sent: "Enviado: {{ date }}",
    exact_received: "Recebido: {{ date }}",
    forwarded_via: "via {{ address }}",
    forwarded_by_label: "Reencaminhado por",
    new_reaction: "Nova reação",
    load_external_content: "Carregar conteúdo externo",
    external_content_hidden: "O conteúdo externo está oculto",
    show_external_content: "Mostrar conteúdo",
    trackers_blocked_count: "Rastreadores bloqueados: {{count}}",
    trackers_stay_blocked:
      "Os rastreadores continuam bloqueados mesmo ao mostrar o conteúdo.",
    always_load_images_from: "Carregar sempre as imagens de {{domain}}",
    image_loading_settings: "Definições de imagens",
    image: "imagem",
    images: "imagens",
    tracker: "rastreador",
    trackers: "rastreadores",
    font: "fonte",
    fonts: "fontes",
    stylesheet: "folha de estilo",
    trash_auto_delete_notice:
      "As mensagens são eliminadas {{ days }} dias depois de irem para o Lixo.",
    spam_auto_delete_notice:
      "As mensagens no Spam são eliminadas após {{ days }} dias.",
    trash_auto_delete_notice_family:
      "As mensagens são eliminadas {{ days }} dias depois de irem para o Lixo, conforme definido pelo administrador da família.",
    spam_auto_delete_notice_family:
      "As mensagens no Spam são eliminadas após {{ days }} dias, conforme definido pelo administrador da família.",
    insert_link_title: "Inserir link",
    add_link_to_selection: 'Adicionar um link a "{{text}}"',
    url_label: "URL",
    link_text_optional: "Texto do link (opcional)",
    advanced_search: "Avançado",
    search_scope_label: "Pesquisar",
    search_scope_all: "Todo o e-mail",
    search_from_placeholder: "nome@exemplo.com",
    search_to_placeholder: "nome@exemplo.com",
    search_subject_placeholder: "Palavras no assunto",
    search_has_words_placeholder: "Palavras em qualquer parte da mensagem",
    search_does_not_have_placeholder: "Palavras a excluir",
    search_has_words: "Contém as palavras",
    search_section_message: "Mensagem",
    search_section_filters: "Filtros",
    search_does_not_have: "Não contém",
    search_size_label: "Tamanho",
    search_size_op: "Comparador de tamanho",
    search_size_unit: "Unidade de tamanho",
    search_size_greater: "maior que",
    search_size_less: "menor que",
    search_date_within: "Data dentro de",
    search_within_any: "Qualquer momento",
    search_within_1_day: "1 dia",
    search_within_3_days: "3 dias",
    search_within_1_week: "1 semana",
    search_within_2_weeks: "2 semanas",
    search_within_1_month: "1 mês",
    search_within_3_months: "3 meses",
    search_within_6_months: "6 meses",
    search_within_1_year: "1 ano",
    search_message_content: "Pesquisar conteúdo da mensagem",
    create_filter: "Criar filtro",
    search_placeholder_hint: "Pesquisar e-mail, contactos e pastas",
    try_adjusting_filters:
      "Tente ajustar os seus filtros ou pesquise outra coisa",
    no_emails_match_query: "Nenhum e-mail corresponde a “{{query}}”",
    showing_results_for: "Resultados para “{{corrected}}”",
    search_instead_for: "Pesquisar “{{original}}” em vez disso",
    more_folders_count: "+{{count}} mais pastas",
    folder_item_count: "{{count}} itens",
    folder_item_count_singular: "{{count}} item",
    indexing_messages: "A indexar mensagens...",
    message_download_status:
      "Estado da transferência de mensagens: {{done}} de {{total}}",
    message_download_count: "Mensagens transferidas: {{done}}",
    estimated_time_remaining: "Tempo restante estimado: {{duration}}",
    download_paused: "Transferência em pausa",
    pause_download_action: "Pausar",
    resume_download_action: "Retomar",
    search_index_title: "A indexar o correio",
    search_index_paused_title: "Indexação em pausa",
    search_index_progress: "{{done}} de {{total}} indexados",
    search_index_progress_unknown: "{{done}} indexados",
    search_index_why:
      "O seu correio está encriptado de ponta a ponta, por isso só o seu dispositivo pode pesquisá-lo. O Aster transfere a lista de mensagens e desencripta o remetente, o assunto e a data para um índice privado guardado neste navegador. O índice é criado uma vez por cada navegador ou dispositivo em que inicia sessão e depois atualizado discretamente quando chega, muda ou é eliminado correio. Os resultados aparecem durante o processo e pode pausá-lo a qualquer momento.",
    search_index_why_content:
      "A pesquisa no conteúdo está ativada, por isso o texto das mensagens também é indexado. Demora mais e ocupa mais espaço neste dispositivo.",
    search_index_resume: "Retomar",
    search_searching_title: "A pesquisar o seu correio",
    search_index_preparing: "A preparar o seu índice privado",
    search_index_eta_under_minute: "Falta menos de um minuto",
    search_index_eta_minutes: "Faltam cerca de {{value}} minutos",
    search_index_eta_minutes_one: "Falta cerca de {{value}} minuto",
    search_index_eta_hours: "Faltam cerca de {{value}} horas",
    search_index_eta_hours_one: "Falta cerca de {{value}} hora",
    search_index_live_hint:
      "As correspondências aparecem assim que são encontradas.",
    search_searching_more: "A pesquisar mais correio",
    search_index_why_label: "Porque é que a pesquisa precisa de um índice",
    searching_message_content: "Pesquisar conteúdo das mensagens",
    search_taking_too_long: "A pesquisa está a demorar muito",
    search_refine_terms:
      "Tente refinar a sua pesquisa com termos mais específicos.",
    refine_your_search_action: "Refinar a sua pesquisa",
    turn_off_indexing_action: "Desativar indexação",
    search_message_content_help: "Sobre pesquisa de conteúdo de mensagens",
    search_message_content_help_body:
      "As suas mensagens são encriptadas de ponta a ponta, por isso têm de ser transferidas e indexadas neste dispositivo antes de o respetivo texto poder ser pesquisado. Isto pode ocupar bastante armazenamento. O índice nunca sai deste dispositivo e é removido quando terminar sessão.",
    op_search_by_sender: "Pesquisar por remetente",
    op_search_by_recipient: "Pesquisar por destinatário",
    op_search_in_subject: "Pesquisar no assunto",
    op_has_attachments: "Tem anexos",
    op_has_pdf: "Tem anexos PDF",
    op_has_image: "Tem anexos de imagem",
    op_has_document: "Tem anexos de documento",
    op_has_spreadsheet: "Tem anexos de folha de cálculo",
    op_has_video: "Tem anexos de vídeo",
    op_has_audio: "Tem anexos de áudio",
    op_has_archive: "Tem anexos de ficheiro comprimido",
    op_unread_emails: "E-mails não lidos",
    op_starred_emails: "E-mails com estrela",
    op_read_emails: "E-mails lidos",
    op_in_inbox: "Na caixa de entrada",
    op_in_sent: "Na pasta enviados",
    op_in_trash: "No Lixo",
    op_in_drafts: "Nos rascunhos",
    chip_any_time: "Qualquer data",
    chip_last_7_days: "Últimos 7 dias",
    chip_last_30_days: "Últimos 30 dias",
    chip_last_6_months: "Últimos 6 meses",
    chip_last_year: "Último ano",
    chip_older_than_year: "Mais de um ano",
    chip_custom_range: "Intervalo personalizado",
    chip_has_attachment: "Com anexo",
    chip_attachment_image: "Imagem",
    chip_attachment_document: "Documento",
    chip_attachment_pdf: "PDF",
    chip_attachment_video: "Vídeo",
    chip_is_unread: "Não lidos",
    chip_name_or_email: "Nome ou e-mail",
    chip_no_people: "Nenhuma pessoa correspondente",
    chip_advanced_search: "Pesquisa avançada",
    chip_everywhere: "Em todo o lado",
    chip_everywhere_hint: "Inclui Spam e Lixo",
    spam_trash_hidden_notice:
      "Algumas mensagens no Spam e no Lixo correspondem à sua pesquisa.",
    search_index_partial:
      "O seu correio ainda não está totalmente indexado neste dispositivo, por isso algumas mensagens podem não aparecer nestes resultados.",
    search_index_incomplete:
      "Não foi possível ler parte do seu índice de pesquisa neste dispositivo, por isso podem faltar algumas mensagens nestes resultados.",
    view_spam_trash_messages: "Ver mensagens",
    search_scope_anywhere: "E-mail, spam e Lixo",
    op_in_anywhere: "Em todo o lado, incluindo spam e Lixo",
    op_before_date: "Antes da data (AAAA-MM-DD)",
    op_after_date: "Depois da data (AAAA-MM-DD)",
    op_from_today: "De hoje",
    op_from_yesterday: "De ontem",
    op_from_this_week: "Desta semana",
    op_from_last_week: "Da semana passada",
    op_from_this_month: "Deste mês",
    op_from_last_month: "Do mês passado",
    op_larger_than: "Maior que (ex.: 5mb)",
    op_smaller_than: "Menor que (ex.: 1mb)",
    op_size_range: "Intervalo de tamanho (ex.: 1mb-10mb)",
    op_search_filename: "Pesquisar nome do ficheiro anexo",
    op_search_by_label: "Pesquisar por etiqueta",
    op_search_by_folder: "Pesquisar por pasta",
    op_search_by_message_id: "Pesquisar por ID da mensagem",
    op_exclude_sender: "Excluir remetente",
    op_without_attachments: "Sem anexos",
    shortcut_next_email: "Próximo e-mail",
    keep_subscription: "Manter subscrição",
    open_unsubscribe_page: "Abrir página de cancelamento da subscrição",
    tracking_protection: "Proteção contra rastreamento",
    spy_pixels_blocked: "Pixels espiões bloqueados",
    links_cleaned: "Links limpos",
    email_is_clean:
      "Não foram detetados elementos de rastreamento neste e-mail.",
    param_removed_from_n_links: "{{param}} removido de {{count}} link(s)",
    n_blocked: "{{count}} bloqueado(s)",
    show_trimmed_content: "Mostrar conteúdo reduzido",
    bounced: "Devolvido",
    delivered: "Entregue",
    n_messages: "{{ count }} mensagens",
    attachment_singular: "Anexo",
    load_attachments: "Carregar anexos",
    forwarded_count: "{{ count }} encaminhado(s)",
    forwarded_count_k: "{{ count }}k encaminhado(s)",
    last_forwarded: "Último: {{ date }}",
    notification_new_email: "Novo e-mail de {{ sender }}",
    notification_reply: "{{ sender }} respondeu",
    notification_mention: "{{ sender }} mencionou-o",
    message_details: "Detalhes da mensagem",
    message_headers: "Cabeçalhos da mensagem",
    message_id_label: "ID da mensagem:",
    size_label: "Tamanho:",
    encryption_label: "Encriptação:",
    format_label: "Formato:",
    format_html: "HTML",
    format_plain_text: "Texto simples",
    format_html_and_plain_text: "HTML e texto simples",
    location_label: "Localização:",
    zero_access_encrypted: "Encriptado de ponta a ponta",
    download_headers: "Transferir",
    copy_headers: "Copiar",
    headers_copied: "Cabeçalhos copiados",
    no_raw_headers:
      "Os cabeçalhos brutos não estão disponíveis para esta mensagem.",
    show_headers: "Mostrar cabeçalhos completos",
    hide_headers: "Ocultar cabeçalhos",
    official_sender: "Endereço oficial da Aster",
    official_sender_desc:
      "Esta mensagem é de um endereço oficial da Aster. A Aster nunca pedirá a sua palavra-passe ou frase de recuperação por e-mail.",
    system_sender_no_replies:
      "Este endereço envia mensagens automáticas e não pode receber respostas.",
    important: "Importante",
    most_recent: "Mais recentes",
    sent_by_me: "Enviado por mim",
    end_of_results: "Fim dos resultados",
    open_in_new_window: "Abrir em nova janela",
    add_password: "Adicionar palavra-passe",
    require_password_to_view: "Exigir palavra-passe para ver",
    pick_expiration: "Escolher expiração",
    set_expiration: "Definir expiração",
    password_description:
      "Os destinatários precisarão desta palavra-passe para ver o e-mail",
    use_arrows_to_navigate:
      "Utilize as setas acima para navegar entre as páginas",
    filter_not_prefix: "Não ",
    filter_from: "De: {{ value }}",
    filter_to: "Para: {{ value }}",
    filter_contact: "Contacto: {{ value }}",
    filter_subject: "Assunto: {{ value }}",
    filter_no_attachments: "Sem anexos",
    filter_has_type: "Tem {{ type }}",
    filter_no_type: "Sem {{ type }}",
    filter_type_pdf: "PDF",
    filter_type_image: "Imagem",
    filter_type_document: "Documento",
    filter_type_spreadsheet: "Folha de cálculo",
    filter_type_video: "Vídeo",
    filter_type_audio: "Áudio",
    filter_type_archive: "Ficheiro comprimido",
    filter_read: "Lido",
    filter_not_starred: "Sem estrela",
    filter_in: "Em: {{ value }}",
    filter_before: "Antes: {{ value }}",
    filter_after: "Depois: {{ value }}",
    filter_date: "Data: {{ value }}",
    filter_label: "Etiqueta: {{ value }}",
    filter_folder: "Pasta: {{ value }}",
    filter_filename: "Nome do ficheiro: {{ value }}",
    filter_id: "ID: {{ value }}",
    filter_larger: "Maior: {{ value }}",
    filter_smaller: "Menor: {{ value }}",
    filter_size: "Tamanho: {{ value }}",
    shortcut_previous_email: "E-mail anterior",
    shortcut_open_email: "Abrir e-mail",
    shortcut_close_back: "Fechar / voltar à lista",
    shortcut_delete_trash: "Eliminar / Lixo",
    shortcut_star_unstar: "Marcar / desmarcar com estrela",
    shortcut_compose_new: "Compor novo e-mail",
    shortcut_search: "Pesquisar",
    shortcut_command_palette: "Paleta de comandos",
    shortcut_show_shortcuts: "Mostrar atalhos",
    shortcut_section_writing: "Ao escrever",
    shortcut_focus_to: "Ir para o campo Para",
    shortcut_focus_from: "Ir para o campo De",
    shortcut_focus_subject: "Ir para o assunto",
    shortcut_add_cc: "Adicionar destinatários em Cc",
    shortcut_add_bcc: "Adicionar destinatários em Bcc",
    shortcut_next_field: "Campo seguinte",
    shortcut_previous_field: "Campo anterior",
    shortcut_indent: "Aumentar avanço",
    shortcut_outdent: "Diminuir avanço",
    shortcut_paste_plain: "Colar como texto simples",
    shortcut_redo: "Refazer",
    sort_by: "Ordenar por",
    sort_date: "Data",
    sort_field_sender: "Remetente",
    sort_field_subject: "Assunto",
    sort_field_size: "Tamanho",
    sort_a_to_z: "A a Z",
    sort_z_to_a: "Z a A",
    sort_largest_first: "Maiores primeiro",
    sort_smallest_first: "Mais pequenas primeiro",
    sort_waiting_for_index:
      "Disponível quando a pesquisa terminar a indexação ({{percent}}%)",
    sort_not_with_categories:
      "Indisponível com as categorias da caixa de entrada",
    sort_only_by_date_here: "Aqui só se ordena por data",
    list_load_more_failed: "Não foi possível carregar mais emails.",
    newest_first: "Mais recentes primeiro",
    oldest_first: "Mais antigos primeiro",
    archive_conversation_count: "Arquivar conversa ({{count}} mensagens)",
    move_conversation_to_trash_count:
      "Mover conversa para o Lixo ({{count}} mensagens)",
    translation_unsupported: "{{language}} ainda não é suportado.",
    translation_unsupported_info_title: "Porque é que isto não foi traduzido",
    translation_unavailable_info_title: "Porque é que isto não foi traduzido",
    translation_unsupported_info_body:
      "A tradução é feita inteiramente no seu dispositivo, por isso só funciona com os pacotes de idioma que a Aster inclui. Ainda não existe pacote para {{language}}, e nada foi enviado para um servidor.",
    translation_unsupported_info_body_list:
      "A tradução é feita inteiramente no seu dispositivo, por isso só funciona com os pacotes de idioma que a Aster inclui. Ainda não existe pacote para {{language}}. Disponíveis agora: {{languages}}. Nada foi enviado para um servidor.",
    translation_unavailable_info_body:
      "O tradutor no dispositivo não conseguiu concluir esta mensagem. Isto pode acontecer quando o pacote de idioma ainda está a ser transferido, quando a mensagem mistura vários idiomas ou quando é composta sobretudo por nomes, números e links. Nada foi enviado para um servidor.",
    more_folders_count_one: "+{{count}} outra pasta",
    more_folders_count_other: "+{{count}} outras pastas",
    more_messages_count: "Mais {{count}} mensagens",
    more_messages_count_one: "Mais {{count}} mensagem",
    more_messages_count_other: "Mais {{count}} mensagens",
    reply_to_name: "Responder a {{name}}",
    reply_all_to_name: "Responder a {{name}} e a todos",
    forward_message_heading: "Encaminhar mensagem",
    param_removed_from_n_links_one: "{{param}} removido de {{count}} link",
    param_removed_from_n_links_other: "{{param}} removido de {{count}} links",
    bulk_delete_title: "Eliminar definitivamente {{count}} e-mails?",
    bulk_delete_title_one: "Eliminar definitivamente 1 e-mail?",
    bulk_delete_title_other: "Eliminar definitivamente {{count}} e-mails?",
    confirm_bulk_action_count_description:
      "Isto afeta todos os {{count}} e-mails.",
    confirm_bulk_action_count_description_other:
      "Isto afeta todos os {{count}} e-mails.",
    confirm_bulk_action_scope_description:
      "Isto afeta todos os {{count}} e-mails em {{scope}}.",
    confirm_bulk_action_scope_description_other:
      "Isto afeta todos os {{count}} e-mails em {{scope}}.",
    remove_label: "Remover etiqueta",
    sender_rule_confirm: "Criar a regra",
    sender_rule_created:
      "As novas mensagens deste remetente passam a ir para {{category}}.",
    sender_rule_offer:
      "Move frequentemente mensagens de {{sender}} para {{category}}. Pretende fazê-lo automaticamente?",
    category_future_prompt_one:
      "Movido para {{category}}. Fazer o mesmo com as mensagens futuras de {{sender}}?",
    category_future_prompt_many:
      "Movido para {{category}}. Fazer o mesmo com as mensagens futuras destes {{count}} remetentes?",
    category_future_done_one:
      "As mensagens futuras de {{sender}} vão para {{category}}.",
    category_future_done_many:
      "As mensagens futuras destes {{count}} remetentes vão para {{category}}.",
    screener_everyone_at: "todos em @{{domain}}",
    screener_result_let_in:
      "Deixou entrar {{who}}. {{count}} emails movidos para {{place}}.",
    screener_result_let_in_one:
      "Deixou entrar {{who}}. {{count}} email movido para {{place}}.",
    screener_result_blocked:
      "Bloqueou {{who}}. {{count}} emails movidos para o Lixo.",
    screener_result_blocked_one:
      "Bloqueou {{who}}. {{count}} email movido para o Lixo.",
    screener_result_spam:
      "Enviou {{who}} para Spam. {{count}} emails movidos para Spam.",
    screener_result_spam_one:
      "Enviou {{who}} para Spam. {{count}} email movido para Spam.",
    screener_sender_gone: "Este remetente já foi tratado noutro dispositivo.",
    screener_undo_failed: "Não foi possível anular. Tente novamente.",
    screener_banner_title: "{{count}} novos remetentes à espera",
    screener_banner_title_one: "{{count}} novo remetente à espera",
    screener_banner_body:
      "Os emails ficam retidos até decidir. O mais antigo espera há {{count}} dias.",
    screener_banner_body_one:
      "Os emails ficam retidos até decidir. O mais antigo espera há {{count}} dia.",
    screener_banner_body_today:
      "Os emails ficam retidos até decidir. O mais antigo chegou hoje.",
    screener_review: "Rever remetentes",
    screener_title: "Novos remetentes",
    screener_subtitle:
      "{{count}} à espera, os mais antigos primeiro. Os remetentes nunca sabem o que decide.",
    screener_subtitle_one:
      "{{count}} à espera. Os remetentes nunca sabem o que decide.",
    screener_back_to_inbox: "Voltar à caixa de entrada",
    screener_let_in: "Deixar entrar",
    screener_block: "Bloquear",
    screener_let_in_options: "Opções para deixar entrar {{name}}",
    screener_block_options: "Opções para bloquear {{name}}",
    screener_menu_who: "Quem",
    screener_menu_deliver_to: "Entregar em",
    screener_menu_their_mail: "Os emails",
    screener_only_address: "Só {{address}}",
    screener_everyone_at_domain: "Todos em @{{domain}}",
    screener_block_completely: "Bloquear completamente",
    screener_block_completely_hint:
      "Os emails à espera vão para o Lixo. Os seguintes não são entregues.",
    screener_block_spam: "Enviar para Spam",
    screener_block_spam_hint:
      "Os emails à espera e os seguintes vão para Spam.",
    screener_waiting_days: "À espera há {{count}} dias",
    screener_waiting_days_one: "À espera há {{count}} dia",
    screener_waiting_today: "Chegou hoje",
    screener_show_all: "Mostrar os {{count}} emails",
    screener_show_fewer: "Mostrar menos",
    screener_more_hidden: "Mais {{count}} emails não podem ser mostrados aqui.",
    screener_more_hidden_one:
      "Mais {{count}} email não pode ser mostrado aqui.",
    screener_no_preview: "Este email não pode ser mostrado aqui.",
    screener_read_only:
      "Mostrado como texto simples. Os links e as imagens ficam desligados até deixar entrar o remetente.",
    screener_empty_title: "Ninguém à espera",
    screener_empty_body:
      "Os novos remetentes aparecem aqui e na caixa de entrada.",
    screener_off_title: "O filtro de remetentes está desligado",
    screener_off_body:
      "Ligue-o para reter emails de pessoas que ainda não lhe escreveram.",
    screener_open_settings: "Definições do filtro",
    screener_load_failed: "Não foi possível carregar os novos remetentes.",
    screener_shortcut_let_in: "Deixar entrar",
    screener_shortcut_block: "Bloquear",
    screener_shortcut_move: "Seguinte ou anterior",
    screener_shortcut_undo: "Anular",
    screener_deciding: "A guardar a sua escolha",
    screener_more_choices: "Mais opções para {{name}}",
  },
  auth: {
    mail_mobile_platforms: "iPhone, iPad e Android",
    mail_desktop_platforms: "Windows, Mac e Linux",
    download_apps_sync_note:
      "O seu correio, contactos e definições ficam sincronizados em todos os dispositivos onde iniciar sessão.",
    custom_domain_later_note:
      "Pode adicionar um domínio mais tarde nas Definições.",
    notifications_private_note:
      "Pode escolher que notificações recebe a qualquer momento nas Definições.",
    turn_on_notifications: "Ativar notificações",
    recovery_codes_only_way:
      "O Aster não vê a sua palavra-passe nem lê o seu correio. Se se esquecer da palavra-passe, precisa destes códigos para recuperar a conta.",
    password_requirements: "Requisitos da palavra-passe",
    account_chooser_title: "Escolha uma conta",
    account_chooser_body:
      "Este endereço não corresponde a nenhuma conta com sessão iniciada neste dispositivo. Escolha uma conta para continuar.",
    account_chooser_signed_out_body:
      "Escolha uma conta guardada neste dispositivo para continuar.",
    account_chooser_empty:
      "Não existe nenhuma conta com sessão iniciada neste dispositivo.",
    passkey_verification: "Verificar com passkey",
    use_passkey_or_key:
      "Utilize a chave de acesso deste dispositivo, do seu gestor de palavras-passe ou da sua chave de segurança",
    use_passkey_instead: "Usar passkey em vez disso",
    sign_in: "Iniciar sessão",
    sign_out: "Terminar sessão",
    sign_up: "Registar",
    your_accounts: "As suas contas",
    greeting: "Olá, {{name}}",
    greeting_morning: "Bom dia",
    greeting_afternoon: "Boa tarde",
    greeting_evening: "Boa noite",
    greeting_comma: ",",
    greeting_night: "Pela madrugada",
    manage_account: "Gerir conta Aster",
    sign_out_all: "Terminar sessão em todas as contas",
    session_expired_tag: "Sessão expirada",
    default_account: "Predefinida",
    change_photo: "Alterar foto",
    add_another_account: "Adicionar outra conta",
    resubscribe_to_aster: "Voltar a subscrever o Aster",
    switch_to_account: "Mudar para esta conta",
    remove_account: "Remover deste dispositivo",
    account_limit_for_plan:
      "O seu plano permite até {{max}} contas com sessão iniciada. Atualize o plano para adicionar mais.",
    email: "E-mail",
    password: "Palavra-passe",
    confirm_password: "Confirmar palavra-passe",
    forgot_password: "Esqueceu-se da palavra-passe?",
    reset_password: "Repor palavra-passe",
    remember_me: "Lembrar-me",
    create_account: "Criar conta",
    already_have_account: "Já tem uma conta?",
    dont_have_account: "Não tem uma conta?",
    terms_of_service: "Termos de serviço",
    privacy_policy: "Política de privacidade",
    username: "Nome de utilizador",
    sign_in_to_aster: "Iniciar sessão no Aster",
    enter_credentials: "Introduza as suas credenciais para aceder à sua conta",
    signing_in: "A iniciar sessão...",
    keep_signed_in: "Manter sessão iniciada",
    back_to_inbox: "Voltar à caixa de entrada",
    back_to_link_device: "Voltar a Associar dispositivo",
    enter_password_placeholder: "Introduza a sua palavra-passe",
    authenticating: "A autenticar...",
    fetching_auth_data: "A obter dados de autenticação...",
    verifying_credentials: "A verificar credenciais...",
    sign_in_enhanced_unavailable:
      "O Aster Mail não conseguiu utilizar a proteção de início de sessão melhorada nesta conta, pelo que ainda não iniciou sessão. Se alterou a palavra-passe noutro dispositivo, inicie sessão novamente para continuar com a proteção padrão.",
    sign_in_older_method_requested:
      "O servidor pediu a este dispositivo que utilize o método de início de sessão anterior para a sua conta, por isso ainda não iniciou sessão. Isto só deveria acontecer se tivesse alterado a palavra-passe noutro dispositivo. Se a alterou, inicie sessão novamente para continuar. Se não a alterou, não inicie sessão neste dispositivo e contacte o suporte.",
    sign_in_standard_protection:
      "A proteção de início de sessão avançada não está disponível de momento, por isso iniciou sessão com a proteção padrão.",
    sign_in_enhanced_required:
      "O Aster Mail não conseguiu usar a proteção de início de sessão reforçada, por isso não iniciou sessão. Este dispositivo só inicia sessão nesta conta com proteção reforçada. Tente novamente dentro de alguns minutos.",
    checkout_link_expired:
      "Esta ligação de início de sessão expirou. Inicie sessão com o seu nome de utilizador e palavra-passe.",
    decrypting_vault: "A desencriptar o seu cofre de chaves...",
    getting_user_info: "A obter informações do utilizador...",
    checkout_confirm_title: "Concluir o início de sessão",
    checkout_confirm_description:
      "A sua compra está concluída. Para abrir a sua caixa de correio, continue como {{email}}.",
    checkout_confirm_description_crypto:
      "A sua conta está pronta. Para concluir o pagamento, continue como {{email}}.",
    enter_backup_code: "Introduza o código de cópia de segurança",
    backup_code_length_error:
      "Um código de cópia de segurança tem 12 caracteres (8 nos códigos antigos). Verifique o código e tente novamente.",
    two_fa_temporarily_locked:
      "Demasiadas tentativas falhadas. A verificação em dois passos está bloqueada durante cerca de 15 minutos.",
    two_fa_code_already_used:
      "Esse código acabou de ser utilizado. Aguarde até a sua aplicação de autenticação mostrar um novo código e tente novamente.",
    too_many_2fa_attempts:
      "Demasiadas tentativas de 2FA. Aguarde alguns minutos e tente novamente.",
    sign_in_session_expired:
      "O seu início de sessão expirou. Volte atrás e inicie sessão novamente.",
    backup_codes_remaining_after_login:
      "{{count}} códigos de cópia de segurança restantes",
    backup_codes_remaining_after_login_one:
      "{{count}} código de cópia de segurança restante",
    backup_code_description:
      "Introduza um dos seus códigos de cópia de segurança para iniciar sessão",
    backup_code_single_use:
      "Cada código de cópia de segurança só pode ser utilizado uma vez",
    backup_code_placeholder: "XXXX-XXXX-XXXX",
    use_authenticator_instead: "Utilizar a aplicação de autenticação",
    recovery_code_in_backup_field:
      "Este é um código de recuperação, não um código de cópia de segurança. Para o utilizar, reponha a palavra-passe com o seu código de recuperação.",
    reset_with_recovery_code: "Repor com código de recuperação",
    no_backup_codes_title: "Iniciar sessão sem a chave de acesso",
    no_backup_codes_description:
      "Os códigos de cópia de segurança vêm com uma aplicação de autenticação, e esta conta não utiliza nenhuma. Para iniciar sessão sem a chave de acesso, reponha a palavra-passe com um dos seus códigos de recuperação. Os seus e-mails, contactos e definições mantêm-se, e depois pode adicionar uma nova chave de acesso.",
    try_passkey_again: "Tentar novamente com a chave de acesso",
    two_factor_auth_title: "Autenticação de dois fatores",
    enter_2fa_code:
      "Introduza o código de 6 dígitos da sua aplicação de autenticação",
    use_backup_code_instead: "Utilizar um código de cópia de segurança",
    recovery_codes_warning:
      "Sem códigos de recuperação, ninguém poderá devolver-lhe o acesso a esta conta se se esquecer da palavra-passe, e os seus dados encriptados perder-se-ão para sempre. Continuar sem os guardar?",
    create_aster_account: "Crie a sua conta Aster",
    create_your_free_account: "Crie a sua conta gratuita",
    one_account_all_services:
      "Uma conta para todos os serviços Aster. Gratuita, segura e privada.",
    create_free_account: "Criar conta gratuita",
    sign_in_existing: "Iniciar sessão numa conta existente",
    your_new_aster_address: "O seu novo endereço do Aster Mail",
    profile_color: "Cor do perfil",
    secure_your_account: "Proteja a sua conta",
    create_strong_password:
      "Crie uma palavra-passe forte para proteger a sua conta",
    setting_up_account: "A configurar a sua conta",
    save_recovery_codes: "Guarde os seus códigos de recuperação",
    store_codes_safely:
      "Guarde-os num local seguro, como um gestor de palavras-passe ou uma cópia impressa. Cada código funciona uma vez.",
    download_key: "Transferir chave",
    download_as_text: "Transferir como texto",
    recovery_download_failed:
      "Não foi possível transferir o ficheiro. Tente novamente.",
    add_backup_email: "Adicionar um e-mail alternativo",
    skip_for_now: "Ignorar por agora",
    create_your_account: "Crie a sua conta",
    welcome_workspace_subtitle:
      "Bem-vindo ao Aster. Escolha um nome de utilizador para começar.",
    username_placeholder: "Nome de utilizador",
    switch_domain: "Trocar domínio",
    sign_in_domain_hint:
      "Escolha o domínio do seu endereço. Se não tiver a certeza, qualquer uma das opções funciona.",
    terms_footer_continue:
      "Ao continuar, confirma que leu e concorda com os seguintes documentos do Aster:",
    terms_footer_next:
      "Ao clicar em Seguinte acima, confirma que leu e concorda com os seguintes documentos do Aster:",
    create_a_password: "Crie uma palavra-passe",
    recommend_strong_password:
      "Use pelo menos 12 carateres, com letras maiúsculas e minúsculas e um número",
    downloading: "A transferir...",
    copy_key: "Copiar chave",
    copy_codes: "Copiar códigos",
    copy_codes_to_clipboard: "Copiar para a área de transferência",
    password_recovery_email: "E-mail de recuperação da palavra-passe",
    recovery_email_step_desc:
      "Adicione um endereço de e-mail para poder voltar a aceder à sua conta caso perca os códigos de recuperação.",
    download_apps_title: "Transfira as aplicações para telemóvel e computador",
    download_apps_desc:
      "Leve a sua caixa de entrada consigo em todos os dispositivos.",
    mail_mobile: "Mail Mobile",
    mail_mobile_desc: "Leia e envie e-mails encriptados no seu telemóvel.",
    mail_desktop: "Mail Desktop",
    mail_desktop_desc: "A aplicação de computador para Windows, macOS e Linux.",
    notifications_step_title: "Ative as notificações do navegador",
    notifications_step_desc:
      "Receba uma notificação quando chegar um novo e-mail, mesmo com este separador em segundo plano.",
    notifications_turned_on: "As notificações estão ativadas",
    notifications_blocked_hint:
      "As notificações estão bloqueadas. Para as ativar, permita notificações deste site nas definições do navegador.",
    notifications_sample_body:
      "Receberá uma notificação como esta quando chegar um novo e-mail.",
    notification_preview_title: "Nova mensagem",
    notification_preview_body: "Tem uma nova mensagem na caixa de entrada.",
    turn_on: "Ativar",
    addresses_step_title: "Crie endereços para finalidades diferentes",
    addresses_step_desc:
      "Adicione endereços extra para trabalho, newsletters ou compras. Todos chegam à mesma caixa de entrada.",
    address_n: "Endereço {{n}}",
    address_must_begin_end_alphanumeric:
      "O endereço de e-mail deve começar e terminar com uma letra ou um número.",
    addresses_step_check_failed:
      "A verificação de segurança não foi concluída. Tente novamente ou ignore este passo.",
    custom_domain_step_title:
      "Personalize o seu endereço com um domínio próprio",
    custom_domain_step_desc:
      "Envie e receba e-mails de um endereço num domínio que é seu.",
    custom_domain_own: "Configurar um domínio que já tem",
    custom_domain_own_desc:
      "Ligue um domínio de qualquer entidade de registo em poucos minutos.",
    custom_domain_new: "Obter um novo domínio",
    custom_domain_new_desc: "Pesquise e compre um domínio sem sair do Aster.",
    recovery_email_required_gate_title: "E-mail de recuperação obrigatório",
    recovery_email_required_gate_desc:
      "É necessário um e-mail de recuperação para criar uma conta adicional. Isto ajuda a proteger todas as suas contas.",
    username_min_length: "Utilize pelo menos 3 caracteres",
    username_max_length: "Utilize menos de 40 caracteres.",
    username_alphanumeric:
      "Utilize letras, números e pontos. Os pontos não podem ficar no início, no fim nem duplicados.",
    username_not_available:
      "Este nome de utilizador não está disponível. Experimente outro.",
    password_req_length: "Pelo menos 8 caracteres",
    password_req_uppercase: "Uma letra maiúscula",
    password_req_lowercase: "Uma letra minúscula",
    password_req_number: "Um número",
    password_max_length_register: "Utilize menos de 128 caracteres.",
    password_invalid_chars: "Utilize apenas caracteres padrão do teclado.",
    password_error_length: "Utilize 8 ou mais caracteres na sua palavra-passe.",
    password_error_length_register:
      "Utilize 12 ou mais caracteres na sua palavra-passe.",
    complete_captcha_first:
      "Conclua a verificação de segurança para continuar.",
    password_error_uppercase: "Inclua pelo menos uma letra maiúscula.",
    password_error_lowercase: "Inclua pelo menos uma letra minúscula.",
    password_error_number: "Inclua pelo menos um número.",
    password_hint_length: "Utilize 12 ou mais caracteres",
    password_hint_case: "Adicione letras maiúsculas e minúsculas",
    password_hint_number: "Adicione pelo menos um número",
    password_hint_confirm: "Introduza-a novamente para confirmar",
    password_hint_good: "A sua palavra-passe está boa",
    password_rule_length: "Pelo menos 12 caracteres",
    password_rule_case: "Letras maiúsculas e minúsculas",
    password_rule_number: "Pelo menos um número",
    passwords_match: "As palavras-passe coincidem",
    download_codes_pdf: "Transferir como PDF",
    passwords_do_not_match_register:
      "As duas palavras-passe não coincidem. Introduza-as novamente.",
    registration_failed:
      "O registo não foi concluído e nenhuma conta foi criada. Recomece e tente novamente.",
    recovery_codes_copied: "Códigos de recuperação copiados",
    recovery_code_copied: "Código de recuperação copiado",
    click_eye_reveal:
      "Clique no ícone do olho para revelar os códigos primeiro",
    continue_without_download: "Continuar sem transferir",
    please_enter_recovery_email:
      "Introduza um e-mail de recuperação. Pode utilizá-lo para voltar a aceder à sua conta se se esquecer da palavra-passe.",
    please_enter_valid_email:
      "Introduza um endereço de e-mail válido, como nome@example.com.",
    recovery_email_conflict:
      "Este endereço já protege o máximo de 20 contas Aster. Utilize outro endereço.",
    failed_save_recovery_email:
      "Não foi possível guardar o seu e-mail de recuperação. Tente novamente. A sua configuração de recuperação atual não foi alterada.",
    recovery_phrase_title: "Guarde a sua frase de recuperação",
    recovery_phrase_desc:
      "Estas 12 palavras são a única forma de restaurar completamente a sua conta e todos os e-mails encriptados se alguma vez se esquecer da palavra-passe. Anote-as pela ordem e guarde-as num local seguro e offline.",
    recovery_phrase_copied: "Frase de recuperação copiada",
    recovery_phrase_reveal:
      "Clique no ícone do olho para revelar primeiro a sua frase",
    recovery_phrase_saved_checkbox:
      "Guardei a minha frase de recuperação num local seguro",
    recovery_phrase_skip_warning:
      "Sem a sua frase de recuperação, se se esquecer da palavra-passe perderá para sempre os seus e-mails encriptados e aliases. Continuar sem a guardar?",
    recovery_phrase_confirm_title: "Confirme a sua frase de recuperação",
    recovery_phrase_confirm_desc:
      "Selecione as palavras corretas para confirmar que guardou a sua frase.",
    recovery_phrase_confirm_word_prompt: "Palavra nº {n}",
    recovery_phrase_confirm_error:
      "Uma ou mais palavras não correspondem. Verifique a frase guardada e tente novamente.",
    recovery_phrase_skip_check: "Já guardei, ignorar esta verificação",
    forgot_method_title: "Como pretende recuperar a sua conta?",
    forgot_method_desc:
      "O método que escolher determina se os seus dados encriptados podem ser restaurados.",
    forgot_method_full_restore: "Restauração completa",
    forgot_method_access_only: "Somente acesso",
    forgot_method_phrase_title: "Utilizar a minha frase de recuperação",
    forgot_method_phrase_desc:
      "Introduza a sua frase de 12 palavras. Todo o correio, aliases e definições são restaurados.",
    forgot_method_code_title: "Utilizar um código de recuperação",
    forgot_method_code_desc:
      "Introduza um dos seus códigos de recuperação ASTER. Todo o correio, aliases e definições são restaurados.",
    forgot_method_email_title: "Enviar-me um link de reposição por e-mail",
    forgot_method_email_desc:
      "Recupere o acesso à sua conta. Os e-mails encriptados de antes da reposição não poderão voltar a ser lidos, a menos que encontre mais tarde a sua frase ou um código.",
    phrase_entry_title: "Introduza a sua frase de recuperação",
    phrase_entry_desc: "Escreva ou cole as 12 palavras pela ordem.",
    phrase_entry_invalid:
      "Esta não é uma frase de recuperação válida. Verifique as palavras e a ordem delas.",
    phrase_recovery_failed:
      "Esta frase não corresponde a esta conta. Verifique as palavras e o endereço de e-mail.",
    reset_second_factor_title: "Confirme que é você",
    reset_second_factor_description:
      "Esta conta usa a autenticação de dois fatores. Verifique um segundo fator antes de repor a palavra-passe.",
    reset_second_factor_backup_description:
      "Introduza um dos seus códigos de cópia de segurança para continuar.",
    reset_second_factor_key_description:
      "Use a chave de segurança ou a chave de acesso registada nesta conta para continuar.",
    reset_second_factor_use_key: "Usar uma chave de segurança em vez disso",
    reset_second_factor_use_key_button: "Continuar com a chave de segurança",
    no_ads_no_tracking: "Sem anúncios, sem rastreamento",
    use_8_characters: "Utilize pelo menos 8 caracteres",
    try_12_characters: "Experimente 12 ou mais caracteres para maior segurança",
    mix_case: "Misture letras maiúsculas e minúsculas",
    add_numbers: "Adicione alguns números",
    password_weak: "Fraca",
    password_fair: "Razoável",
    password_good: "Boa",
    password_strong: "Forte",
    please_enter_email_address: "Introduza o seu endereço de e-mail.",
    please_enter_recovery_code: "Introduza um dos seus códigos de recuperação.",
    invalid_recovery_code:
      "Esse código não corresponde a esta conta. Verifique-o na sua lista guardada e introduza-o novamente. Os espaços e as maiúsculas não importam.",
    recovery_locked_out:
      "Esta conta teve demasiadas tentativas de recuperação. Pode tentar novamente dentro de {{time}}. Nenhum dos seus códigos foi utilizado, por isso continua a tê-los todos.",
    invalid_backup_code:
      "Esse código de cópia de segurança não corresponde. Cada código funciona apenas uma vez, por isso experimente o próximo não utilizado da sua lista.",
    new_password_placeholder: "Nova palavra-passe",
    confirm_password_placeholder: "Confirmar palavra-passe",
    email_address_placeholder: "Endereço de e-mail",
    recovery_failed:
      "Não foi possível concluir a recuperação da sua conta. Recomece e tente novamente. A sua conta não foi alterada.",
    add_special_characters: "Adicione caracteres especiais (!@#$%)",
    recovery_code_retired:
      "Este código de recuperação pertence a um conjunto antigo que já não funciona. Introduza um código do seu conjunto mais recente.",
    recovery_backup_older:
      "Este código de recuperação abre uma cópia de segurança mais antiga do que as chaves da sua conta. Introduza um código do seu conjunto mais recente.",
    recovery_codes_start_with_aster:
      "Um código de recuperação tem o formato ASTER-XXXX-XXXX-XXXX-XXXX. Verifique o código e introduza-o novamente.",
    verifying_recovery_code: "A verificar o código de recuperação...",
    recovery_session_expired:
      "Esta sessão de recuperação terminou. Inicie novamente a recuperação. A sua conta não foi alterada.",
    recovery_code_incomplete:
      "Faltam caracteres neste código. Introduza o código completo tal como aparece na sua lista guardada.",
    recovery_already_finished:
      "Esta recuperação já terminou, possivelmente noutra janela. Inicie sessão com a sua nova palavra-passe ou introduza outro código de recuperação.",
    recovery_enter_address: "Introduza o seu endereço do Aster.",
    recovery_password_changed: "A sua nova palavra-passe está definida.",
    recovery_codes_lost_body:
      "Esta página foi recarregada, por isso os seus novos códigos de recuperação já não podem ser mostrados. Depois de iniciar sessão, crie um novo conjunto de códigos de recuperação nas definições de segurança.",
    recovering_account_data: "A recuperar dados da conta...",
    generating_new_encryption_keys: "A gerar novas chaves de encriptação...",
    creating_new_recovery_codes: "A criar novos códigos de recuperação...",
    encrypting_vault_new_password:
      "A encriptar o cofre com a nova palavra-passe...",
    creating_new_recovery_backup:
      "A criar nova cópia de segurança de recuperação...",
    saving_new_credentials: "A guardar novas credenciais...",
    recover_your_account: "Recupere a sua conta",
    enter_email_associated: "Introduza o endereço da conta que quer recuperar.",
    back_to_sign_in: "Voltar ao início de sessão",
    email_me_reset_link: "Enviar-me um link de redefinição por e-mail",
    reset_link_sent_title: "Verifique o seu e-mail",
    resend_reset_link: "Reenviar ligação",
    reset_link_sent_desc:
      "Se esta conta tiver um e-mail de recuperação verificado, o Aster enviou-lhe uma ligação de reposição. A ligação expira dentro de 30 minutos. Se não vir o e-mail, verifique a pasta de spam.",
    sending_reset_link: "A enviar link de reposição...",
    reset_your_password: "Reponha a sua palavra-passe",
    reset_choose_new_password:
      "Escolha uma nova palavra-passe para a sua conta.",
    reset_current_password: "Palavra-passe atual",
    reset_current_password_keeps_keys:
      "Introduza a sua palavra-passe atual para que as chaves de encriptação se mantenham e o seu correio continue legível. Se não a souber, use um código de recuperação.",
    reset_current_password_required:
      "Introduza a sua palavra-passe atual ou use um código de recuperação.",
    reset_legacy_login_salt:
      "Para manter o seu correio anterior com a palavra-passe atual, abra esta ligação de reposição num dispositivo que já tenha usado com o Aster. Se não for possível, use um código de recuperação.",
    reset_lost_everything:
      "Perdi a minha palavra-passe e os códigos de recuperação",
    reset_remember_password: "Lembro-me da minha palavra-passe",
    reset_lost_everything_warning:
      "Sem a sua palavra-passe ou um código de recuperação, o Aster não consegue desbloquear as suas chaves de encriptação. A reposição cria chaves novas e o correio que já tem fica ilegível, a menos que mais tarde encontre a palavra-passe anterior ou um código de recuperação.",
    reset_lost_everything_confirm:
      "Compreendo que o meu correio existente fica ilegível",
    reset_lost_everything_confirm_required:
      "Para repor sem a palavra-passe, confirme que compreende que o correio existente fica ilegível.",
    reset_current_password_optional: "Palavra-passe atual (opcional)",
    reset_current_password_hint:
      "Se se lembrar da sua palavra-passe atual, introduza-a aqui e o seu correio anterior fica disponível assim que iniciar sessão. Se deixar em branco, pode desbloquear o seu correio anterior mais tarde com um código de recuperação.",
    reset_unlocking_earlier_mail: "A desbloquear o seu correio anterior...",
    reset_use_recovery_code: "Utilizar um código de recuperação",
    reset_new_codes_desc:
      "Guarde estes códigos num local seguro. Mantenha também os códigos antigos, porque um deles pode desbloquear o seu correio anterior depois de iniciar sessão.",
    reset_invalid_or_expired:
      "Este link de reposição é inválido ou expirou. Peça um novo.",
    request_new_reset_link: "Pedir um novo link de reposição",
    set_new_password: "Definir nova palavra-passe",
    resetting_password: "A repor a palavra-passe...",
    enter_recovery_code: "Introduza o código de recuperação",
    enter_recovery_code_desc:
      "Introduza um dos códigos de recuperação que guardou ao criar a sua conta",
    verify_code: "Verificar código",
    create_new_password: "Criar nova palavra-passe",
    choose_strong_password: "Escolha uma palavra-passe forte para a sua conta",
    recovering_your_account: "A recuperar a sua conta",
    please_dont_close:
      "Mantenha esta janela aberta enquanto o Aster recupera a sua conta.",
    save_new_recovery_codes: "Guarde os seus novos códigos de recuperação",
    old_codes_invalidated:
      "Os seus códigos de recuperação antigos já não funcionam. Guarde este novo conjunto num local seguro antes de fechar esta janela.",
    n_recovery_codes: "{{count}} códigos de recuperação",
    import_mail_step_title: "Traga o seu correio consigo",
    import_mail_step_desc:
      "Mova mensagens de outra conta para o Aster. Os ficheiros que carrega são encriptados no seu dispositivo, e o correio de uma conta ligada é encriptado pelos servidores do Aster antes de ser guardado.",
    recovery_code_already_used:
      "Este código já foi usado. Cada código funciona uma vez, por isso introduza outro da sua lista guardada.",
    recovery_code_replaced:
      "Este código pertence a um conjunto antigo que substituiu. Introduza um código da sua lista guardada mais recente.",
    try_another_way: "Tentar de outra forma",
    recovery_email_label: "Endereço do Aster",
    recovery_domain_hint: "Escolha o domínio da sua conta.",
    recovery_code_label: "Código de recuperação",
    recovery_code_hint:
      "Cada código funciona uma vez. Os códigos têm este formato: ASTER-XXXX-XXXX-XXXX-XXXX.",
    change_account: "Usar outro endereço",
    change_account_desc: "Recupere outra conta do Aster.",
    support_step_title: "Falar com o suporte",
    support_step_desc:
      "O Aster não consegue ler os seus dados encriptados, por isso ninguém os desbloqueia sem um código de recuperação ou o seu email de recuperação. O suporte pode verificar a sua conta e ajudar com os próximos passos.",
    support_email_action: "Enviar email ao suporte",
    support_help_center: "Abrir o centro de ajuda",
    other_ways_title: "Escolha um método de recuperação",
    other_ways_desc: "Escolha como quer voltar a aceder à sua conta.",
    other_way_code_title: "Usar um código de recuperação",
    other_way_code_desc: "Introduza um dos códigos que guardou.",
    other_way_email_title: "Repor com o seu e-mail de recuperação",
    other_way_email_desc:
      "O Aster envia uma ligação para o seu e-mail de recuperação para que possa escolher uma nova palavra-passe.",
    other_way_none_title: "Não tenho nenhuma destas opções",
    other_way_none_desc:
      "Fale com o suporte e ajudamos com os próximos passos.",
    reset_account_title: "Repor com o seu e-mail de recuperação",
    reset_account_desc:
      "O Aster envia uma ligação para o seu e-mail de recuperação. Abra-a para escolher uma nova palavra-passe. O seu correio anterior continua encriptado até o desbloquear com um código de recuperação ou a sua palavra-passe anterior.",
    send_reset_link: "Enviar ligação de reposição",
    print_codes: "Imprimir",
    codes_copied: "Códigos copiados.",
    i_saved_these_codes: "Guardei estes códigos",
    recovered_account_address:
      "O endereço da sua conta é {{address}}. Utilize este endereço para iniciar sessão.",
    review_security_title: "Reveja a sua segurança",
    review_security_desc:
      "A sua palavra-passe foi alterada e a sua conta foi recuperada.",
    review_devices_signed_out: "Os outros dispositivos terminaram sessão.",
    review_two_step_off: "A verificação em dois passos está desativada.",
    review_turn_on: "Ativar",
    review_recovery_email_kept:
      "O seu e-mail de recuperação continua definido.",
    review_no_recovery_email: "Sem e-mail de recuperação.",
    review_add: "Adicionar",
    recovery_previous_password_placeholder:
      "Introduza a sua palavra-passe anterior",
    recovery_previous_password_body:
      "As suas chaves de encriptação continuam protegidas pela palavra-passe que usava antes desta reposição. Para manter o seu correio legível, introduza essa palavra-passe anterior. As suas chaves mantêm-se e passam a ser protegidas pela nova palavra-passe.",
    recovery_previous_password_required:
      "Introduza a sua palavra-passe anterior ou selecione Não me lembro.",
    recovery_previous_password_incorrect:
      "Essa palavra-passe não desbloqueia as suas chaves de encriptação. Verifique-a e tente novamente.",
    recovery_previous_password_forgot: "Não me lembro",
    recovery_previous_password_use: "Introduzir a minha palavra-passe anterior",
    recovery_previous_password_skipped_warning:
      "A sua palavra-passe é reposta e as suas chaves de encriptação são mantidas, mas continuam bloqueadas com a palavra-passe anterior. Não poderá ler o seu correio até introduzir essa palavra-passe a partir do aviso Recuperar dados.",
    review_keys_left_locked:
      "As suas chaves de encriptação são mantidas, mas continuam bloqueadas com a palavra-passe anterior. Para ler o seu correio, selecione Recuperar dados no aviso e introduza essa palavra-passe.",
    review_codes_left: "Restam {{count}} códigos de recuperação.",
    review_codes_left_one: "Resta {{count}} código de recuperação.",
    review_codes_left_other: "Restam {{count}} códigos de recuperação.",
    import_mail_skip: "Começar com a caixa vazia",
    import_mail_privacy_note: "Também pode importar mais tarde em Definições.",
    password_reset_successful: "A sua palavra-passe foi reposta",
    account_recovered_sign_in:
      "Inicie sessão com a nova palavra-passe. Depois, pode desbloquear o seu correio anterior com um código de recuperação ou a sua palavra-passe anterior.",
    check_your_inbox: "Verifique a sua caixa de entrada",
    generating_encryption_keys: "A gerar chaves de encriptação...",
    creating_identity_keypair: "A criar par de chaves de identidade...",
    creating_signed_prekey: "A criar chave pré-assinada...",
    generating_recovery_codes: "A gerar códigos de recuperação...",
    encrypting_key_vault: "A encriptar o cofre de chaves...",
    creating_recovery_backup: "A criar cópia de segurança de recuperação...",
    preparing_pgp_key: "A preparar a chave PGP...",
    creating_your_account: "A criar a sua conta...",
    setup_taking_longer:
      "Isto está a demorar mais do que o habitual. Mantenha esta página aberta enquanto a configuração da sua conta termina.",
    by_continuing: "Ao continuar, concorda com os nossos",
    copyright: "© {{year}} Aster Communications Inc.",
    display_name_optional: "Nome a apresentar (opcional)",
    compare_all_features: "Comparar todas as funcionalidades",
    encryption_keys_local:
      "As suas chaves privadas são encriptadas com a sua palavra-passe neste dispositivo antes de serem guardadas, por isso o Aster não as consegue ler.",
    optional_backup_email_desc:
      "Adicione um e-mail de recuperação de outro fornecedor. É opcional, mas recomendado para a recuperação da conta.",
    verification_email_sent_to_desc:
      "Enviámos um link de verificação para {{email}}. Clique no link para verificar.",
    waiting_for_verification: "A aguardar verificação...",
    resend_verification_email: "Reenviar e-mail de verificação",
    resend_in_seconds: "Reenviar em {{seconds}}s",
    skip_verification: "Ignorar verificação",
    recovery_email_required_notice:
      "É necessário um e-mail de recuperação para evitar spam.",
    abuse_flagged_message:
      "O nosso sistema de segurança suspendeu por agora os novos registos a partir desta rede. Se considerar que se trata de um erro, contacte hello@aster.me.",
    abuse_blocked_device:
      "Este dispositivo já criou o número máximo de contas Aster. Se isto parecer um erro, escreva para hello@aster.me e indique o seu código de referência.",
    abuse_blocked_network:
      "O nosso sistema de segurança suspendeu por agora os novos registos a partir desta rede. Tente novamente mais tarde, mude para outra rede ou desative a sua VPN. Se considerar que se trata de um erro, contacte hello@aster.me.",
    abuse_blocked_proof:
      "O seu navegador não concluiu a verificação de segurança. Atualize a aplicação ou recarregue a página e tente novamente. Se continuar a acontecer, contacte hello@aster.me.",
    abuse_blocked_risk:
      "O nosso sistema de segurança não conseguiu verificar este registo. Para que seja analisado, escreva para hello@aster.me e indique o seu código de referência.",
    abuse_block_reference: "Referência: {{reference}}",
    install_limit_title: "Atingiu o limite de contas neste dispositivo",
    install_limit_body:
      "Cada dispositivo pode criar um número definido de contas gratuitas, e este já o atingiu. Para continuar, inicie sessão numa conta que já tem ou atualize o plano de uma das suas contas para adicionar mais.",
    install_limit_sign_in: "Iniciar sessão",
    install_limit_upgrade: "Atualizar plano",
    setup_address_title: "Escolha o seu endereço",
    setup_address_available: "Este endereço está disponível",
    setup_address_taken: "Este endereço já está a ser utilizado",
    setup_alias_available: "Este alias está disponível",
    setup_alias_taken: "Este alias já está a ser utilizado",
    setup_name_label: "Nome a apresentar",
    setup_source_title: "Quer importar o seu correio antigo?",
    setup_source_question: "Pode trazer o seu correio antigo para o Aster.",
    setup_source_other: "Outro",
    setup_source_new: "Quero começar do zero",
    setup_source_old_placeholder: "nome@example.com",
    setup_source_old_address: "O seu endereço de e-mail antigo",
    setup_source_private: "Isto é verificado no seu dispositivo.",
    setup_guide_skip: "Já sei como fazer",
    setup_guide_show: "Mostrar como fazer",
    setup_guide_open: "Abrir {{provider}}",
    setup_guide_next: "Seguinte",
    setup_guide_step: "Passo {{current}} de {{total}}",
    setup_guide_two_title: "Ative a validação em dois passos",
    setup_guide_two_body: "A Google exige isto antes de permitir que o Aster copie o seu correio. Se já estiver ativada, selecione Seguinte.",
    setup_guide_sign_in: "Inicie sessão em {{provider}}",
    setup_guide_two_select: "Selecione Ativar a validação em dois passos",
    setup_guide_two_return: "Siga os passos e volte aqui",
    setup_guide_code_title: "Obtenha um código de {{provider}}",
    setup_guide_code_body: "O código chama-se palavra-passe de aplicação. Permite que o Aster copie o seu correio sem a sua palavra-passe real.",
    setup_guide_gmail_create: "Escreva Aster como nome da aplicação e selecione Criar",
    setup_guide_yahoo_create: "Em Ligações externas, selecione Criar palavra-passe da aplicação",
    setup_guide_yahoo_generate: "Escreva Aster e selecione Gerar palavra-passe",
    setup_guide_icloud_open: "Selecione Palavras-passe específicas de apps",
    setup_guide_icloud_generate: "Selecione Gerar uma palavra-passe específica de app e escreva Aster",
    setup_guide_copy: "Copie o código",
    setup_guide_example: "É semelhante a “{{example}}”",
    setup_guide_missing: "Não encontra? A sua conta pode não permitir palavras-passe de aplicação. Pode usar um ficheiro de correio.",
    setup_guide_export_title: "Transfira o seu correio de {{provider}}",
    setup_guide_export_body: "Precisa de um computador para esta parte.",
    setup_guide_proton_get: "Transfira a ferramenta de exportação do Proton Mail e abra-a",
    setup_guide_proton_run: "Inicie sessão, escreva B e prima Enter, depois escreva yes e prima Enter",
    setup_guide_proton_files: "Quando terminar, importe os ficheiros EML no Aster nesse computador",
    setup_guide_proton_button: "Obter a ferramenta",
    setup_guide_other_find: "Nas definições do seu correio antigo, procure Exportar ou Transferir",
    setup_guide_other_format: "Se puder escolher um formato, selecione MBOX ou EML",
    setup_guide_other_choose: "Quando a transferência terminar, escolha o ficheiro aqui",
    setup_guide_outlook_body: "Inicie sessão na Microsoft e selecione Aceitar. O Aster copia os seus e-mails antigos.",
    setup_bring_title: "Transfira o seu e-mail antigo",
    setup_bring_old_provider: "o seu fornecedor antigo",
    setup_bring_sign_in: "Iniciar sessão com {{provider}}",
    setup_bring_sign_in_body: "Copie os seus e-mails antigos de {{provider}} para o Aster.",
    setup_bring_file: "Escolher um ficheiro de e-mail",
    setup_bring_file_body: "Carregue uma exportação de e-mail (ficheiro MBOX ou EML) do {{provider}}.",
    setup_bring_started: "A importação começou. Vai continuar em segundo plano.",
    setup_bring_storage: "Tem {{total}} GB de e-mail. Os 10 GB mais recentes chegam primeiro. Atualize o plano para trazer os outros {{rest}} GB.",
    setup_bring_see_plans: "Ver planos",
    setup_bring_not_now: "Agora não",
    setup_bring_change: "Escolher outro fornecedor",
    setup_import_progress: "A importar {{done}} de {{total}} e-mails",
    setup_bring_email: "O seu endereço {{provider}}",
    setup_bring_password_hint: "A sua palavra-passe habitual não funciona aqui.",
    setup_bring_connect: "Ligar {{provider}}",
    setup_bring_limit:
      "O seu plano não inclui outra conta ligada. Em alternativa, pode escolher um ficheiro de correio.",
    setup_bring_sign_in_failed: "Não foi possível ligar a sua conta. Tente novamente.",
    setup_bring_password_refused:
      "Essa palavra-passe não foi aceite. Crie uma palavra-passe de aplicação e cole-a aqui.",
    setup_bring_failed: "Não foi possível ligar. Verifique o endereço e a palavra-passe de aplicação e tente novamente.",
    setup_bring_popup: "O navegador bloqueou a janela de início de sessão. Permita pop-ups e tente novamente.",
    setup_import_starting: "A iniciar a importação",
    setup_import_done: "A sua importação foi concluída",
    setup_mode_title: "Que correio quer trazer de {{provider}}?",
    setup_mode_all: "Todo o meu correio",
    setup_mode_all_tip: "O correio antigo e o novo.",
    setup_mode_new: "Só correio novo",
    setup_mode_new_tip: "O correio que chegar a partir de agora.",
    setup_mode_done: "{{provider}} está ligado",
    setup_import_failed: "A importação parou. Ligue-se novamente para a reiniciar.",
    setup_mail_title: "Configure o seu e-mail",
    setup_stage_keys: "A criar as suas chaves de encriptação",
    setup_stage_lock: "A proteger as suas chaves com a sua palavra-passe",
    setup_stage_inbox: "A configurar a sua caixa de entrada",
    setup_mail_subtitle: "Estas são as definições recomendadas. Altere as que quiser.",
    setup_mail_images: "Bloquear imagens remotas",
    setup_mail_images_tip: "Os remetentes não sabem quando abre o e-mail deles.",
    setup_mail_notify: "Notificações",
    setup_mail_notify_tip: "Saiba quando chega um novo e-mail.",
    setup_mail_conversation: "Vista de conversa",
    setup_mail_conversation_tip: "As respostas ficam agrupadas com o primeiro e-mail.",
    setup_mail_undo: "Anular envio",
    setup_mail_undo_tip: "Corrija um erro depois de enviar.",
    setup_mail_seconds: "{{count}} s",
    setup_mail_signature: "Assinatura",
    setup_mail_signature_tip: "Adicione uma assinatura no fim de cada e-mail que enviar.",
    setup_mail_two_factor: "Início de sessão em dois passos",
    setup_mail_two_factor_tip: "Pede um código ao iniciar sessão.",
    setup_mail_two_factor_now: "Configurar agora",
    setup_alias_title: "Os seus aliases",
    setup_alias_count: "{{used}} de {{limit}} utilizados",
    setup_alias_help: "Um alias é um endereço separado para lojas e sites.",
    setup_alias_own: "Criar o seu",
    setup_alias_remove_failed: "Não foi possível remover esse alias. Remova-o mais tarde nas Definições.",
    setup_mail_later: "Pode alterar isto quando quiser nas Definições.",
    setup_mail_continue: "Utilizar estas definições",
    onboarding_address_label: "O seu endereço Aster",
    onboarding_address_subtitle:
      "Escolha seu endereço. Uma conta Aster para todos os serviços Aster.",
    install_limit_sign_in_desc: "Utilize uma conta que já tenha.",
    install_limit_upgrade_desc:
      "Os planos pagos permitem criar mais contas neste dispositivo. Inicie sessão e escolha um plano.",
    sign_up_temporarily_unavailable:
      "O registo está temporariamente indisponível. Tente novamente dentro de alguns minutos.",
    account_created_sign_in_pending:
      "A sua conta está pronta, mas ainda não iniciou sessão. Guarde os seus códigos de recuperação e continue para iniciar sessão.",
    contact_support: "contactar o suporte",
    recovery_email_verified: "E-mail de recuperação verificado",
    verification_failed: "Não foi possível verificar o seu e-mail.",
    go_to_inbox: "Ir para a caixa de entrada",
    end_to_end_encrypted: "Encriptação de ponta a ponta",
    recovery_email_verified_desc:
      "O seu e-mail de recuperação está verificado e associado à sua conta.",
    verification_failed_desc:
      "Este link expirou ou já não é válido. Envie um novo e-mail de verificação a partir das definições da sua conta.",
    browser_login_title: "Iniciar sessão com o navegador",
    browser_login_expires_in: "Expira em ",
    browser_login_generate_new: "Gerar novo código",
    browser_login_sign_in_password:
      "Iniciar sessão com palavra-passe em vez disso",
    log_in: "Iniciar sessão",
    welcome_subtitle:
      "E-mail moderno, encriptado para si e ilegível para todos os outros.",
    browser_login_desc:
      "Abra o Aster Mail no seu navegador, aceda a Definições e introduza este código para associar o seu telemóvel.",
    email_copied: "E-mail copiado",
    device_code_copy: "Copiar código",
    device_code_expired: "Este código expirou.",
    device_code_expired_description:
      "Este código expirou. Obtenha um novo na aplicação para computador.",
    device_code_expires_in: "Expira em",
    device_code_get_new: "Obter novo código",
    device_code_for_account:
      "Para iniciar sessão em {{email}}, aprove este código a partir dessa conta. Se o aprovar a partir de outra conta, inicia sessão nessa outra conta.",
    device_code_any_account:
      "Com este código, inicia sessão na conta a partir da qual o aprovar.",
    device_code_instruction:
      "Introduza este código em app.astermail.org/link-device para associar a sua conta.",
    device_code_open_browser: "Abrir navegador",
    device_code_title: "Associar este dispositivo",
    device_code_waiting: "A aguardar confirmação",
    last_updated: "Última atualização: {{date}}",
    link_device_cancel: "Cancelar",
    link_device_code_placeholder: "XXXX-XXXX",
    link_device_confirm_button: "Associar dispositivo",
    link_device_confirm_prompt:
      "Pretende associar este dispositivo à sua conta?",
    link_device_confirming: "A associar dispositivo...",
    link_device_desktop: "Novo dispositivo",
    link_device_extension: "Extensão do navegador",
    link_device_extension_grant_notice:
      "Ao associar, o Aster Companion em {{device}} fica com acesso aos endereços e aliases de {{email}}, para os preencher em sites e criar novos aliases.",
    device_fingerprint: "Impressão digital do dispositivo",
    device_fingerprint_copy: "Copiar impressão digital do dispositivo",
    link_device_grant_notice:
      "Ao associar, a aplicação em {{device}} fica com acesso total a {{email}}, incluindo o seu correio e as suas chaves de encriptação.",
    link_device_own_device_warning:
      "Continue apenas se iniciou este processo numa aplicação Aster no seu próprio dispositivo. Se outra pessoa lhe deu este código, não associe o dispositivo.",
    link_device_fingerprint_enter:
      "Introduza a impressão digital do dispositivo mostrada na aplicação que está a associar. Algumas aplicações chamam-lhe código de verificação.",
    link_device_fingerprint_placeholder: "XXXX XXXX XXXX XXXX XXXX",
    link_device_fingerprint_mismatch:
      "Isto não corresponde ao dispositivo deste código de associação. Compare cada carácter com a aplicação que está a associar e tente novamente. Se continuar a não corresponder, não associe o dispositivo.",
    link_device_fingerprint_link_mismatch:
      "A ligação que abriu esta página pertence a um dispositivo diferente do deste código de associação, pelo que não pode associar o dispositivo aqui. Obtenha um novo código na aplicação que está a associar e tente novamente.",
    link_device_update_required:
      "Atualize o Aster no dispositivo que quer associar e tente novamente.",
    link_device_update_desktop:
      "Se a aplicação não a mostrar, escolha Verificar este dispositivo na aplicação. Se a aplicação não tiver essa opção, atualize-a e tente novamente.",
    device_code_fingerprint_required_hint:
      "O navegador pede esta impressão digital do dispositivo antes de associar o dispositivo.",
    device_code_verify_toggle: "Verificar este dispositivo",
    link_device_fingerprint_hint:
      "Introduza o código de verificação apresentado no seu novo dispositivo. Na app para computador, selecione Verificar este dispositivo para o ver.",
    link_device_fingerprint_incomplete:
      "Para associar o dispositivo, introduza o código de verificação completo do seu novo dispositivo.",
    device_code_fingerprint_hint:
      "Para associar este dispositivo, introduza este código no dispositivo em que já tem sessão iniciada.",
    link_device_change_account: "Mudar de conta",
    link_device_choose_account: "Escolha uma conta",
    link_device_choose_account_description: "Para associar um novo dispositivo",
    link_device_choose_account_note:
      "As suas chaves de encriptação continuam encriptadas enquanto passam entre os seus dispositivos.",
    link_device_use_another_account: "Usar outra conta",
    link_device_use_this_account: "Usar esta conta",
    link_device_other_accounts: "Mudar para outra conta",
    link_device_enter_code:
      "Introduza o código de associação mostrado na aplicação que está a associar.",
    link_device_expired_code:
      "Este código expirou ou não corresponde. Utilize o código atual da aplicação que está a associar.",
    link_device_failed:
      "Não foi possível associar o dispositivo. Recomece e tente novamente. A sua conta não foi alterada.",
    link_device_invalid_code:
      "Um código de associação tem 8 caracteres. Verifique o código e tente novamente.",
    hub_accounts_or_password: "Ou inicie sessão com a sua palavra-passe",
    hub_account_password_required: "Palavra-passe obrigatória",
    hub_account_link_failed:
      "Para continuar com esta conta, introduza a respetiva palavra-passe.",
    link_device_success: "Dispositivo associado",
    link_device_success_description:
      "O seu dispositivo já está associado. Pode fechar este separador.",
    link_device_title: "Associar dispositivo",
    link_keys_locked_title: "O seu porta-chaves está bloqueado",
    link_keys_locked_description:
      "O Aster Mail guarda as chaves deste dispositivo no porta-chaves do sistema e não consegue abri-lo. Desbloqueie o porta-chaves e tente novamente.",
    link_device_again: "Associar este dispositivo novamente",
    link_keys_no_keyring_title: "Nenhum porta-chaves disponível",
    link_keys_no_keyring_description:
      "O Aster Mail precisa de um porta-chaves do sistema para proteger as chaves deste dispositivo e não consegue guardar nele. Confirme que existe um porta-chaves configurado e desbloqueado e tente novamente. No Linux, utilize GNOME Keyring, KWallet ou KeePassXC com o Secret Service ativado.",
    link_keys_failed_title: "As chaves deste dispositivo não estão prontas",
    link_keys_failed_description:
      "O Aster Mail não consegue preparar as chaves necessárias para associar este dispositivo. Tente novamente e, se continuar a acontecer, contacte o suporte com a referência abaixo.",
    link_code_offline_title: "Não é possível contactar o Aster Mail",
    link_code_offline_description:
      "Este dispositivo não consegue ligar-se para obter um código de associação. Verifique a sua ligação à Internet e tente novamente.",
    link_code_rate_limited_title: "Demasiadas tentativas",
    link_code_rate_limited_description: "Aguarde um minuto e tente novamente.",
    link_code_failed_title: "Não é possível obter um código de associação",
    link_code_failed_description:
      "O Aster Mail não consegue criar um código para este dispositivo neste momento. Tente novamente e, se continuar a acontecer, contacte o suporte com a referência abaixo.",
    link_device_try_again: "Isso não funcionou. Recomece e tente novamente.",
    link_device_verify_button: "Continuar",
    pair_device_cancel: "Cancelar",
    pair_device_failed:
      "Não foi possível concluir o emparelhamento. Recomece a partir da aplicação para computador. A sua conta não foi alterada.",
    plan_continue_as_free: "Continuar como gratuito",
    academic_offer_sent:
      "Link de verificação enviado para {{ email }}. Clique nele e o seu código de desconto aparecerá nas Definições, em Faturação.",
    academic_offer_headline: "Estudante ou jornalista?",
    academic_offer_subline:
      "Obtenha 30% de desconto no Star, Nova e Supernova durante um ano. Estudantes: introduza o seu e-mail universitário e enviamos-lhe um link de verificação.",
    academic_offer_cta: "Enviar-me um link de verificação por e-mail",
    academic_offer_not_now: "Agora não",
    academic_offer_journalist_link: "Sou jornalista",
    academic_offer_student_link: "Sou estudante",
    academic_offer_sent_title: "Verifique a sua caixa de entrada",
    academic_offer_continue: "Continuar",
    academic_offer_j_step1: "Conclua a criação da sua conta",
    academic_offer_j_step2:
      "Envie um e-mail para hello@aster.me com um cartão de imprensa, página da equipa ou links de artigos assinados",
    academic_offer_j_step3:
      "O seu código de 30% aparece nas Definições, em Faturação",
    plan_footer_reassurance:
      "Todos os planos incluem encriptação de acesso zero, sem anúncios e garantia de reembolso de 30 dias. Altere ou cancele a qualquer momento.",
    plan_duo_description:
      "Armazenamento encriptado partilhado e uma única fatura para duas pessoas.",
    plan_family_description:
      "Armazenamento encriptado partilhado e uma única fatura para até 6 pessoas.",
    plan_starter_description:
      "Mais armazenamento e aliases para o uso pessoal do dia a dia.",
    plan_pro_description:
      "Armazenamento generoso e aliases para utilizadores avançados.",
    plan_loading: "A carregar planos...",
    plan_nova_description:
      "Mais armazenamento, domínios personalizados e aliases ilimitados.",
    plan_recommended: "Recomendado",
    plan_select: "Selecionar",
    plan_selection_subtitle:
      "Escolha o plano que melhor se adapta a si. Pode alterar ou cancelar a qualquer momento.",
    plan_selection_title: "Escolha o seu plano",
    plan_star_description:
      "Mais armazenamento, mais aliases e até 5 domínios personalizados.",
    plan_supernova_description:
      "Armazenamento máximo, tudo ilimitado e suporte dedicado.",
    plan_view_full_features: "Ver lista completa de funcionalidades",
    passkey_sign_in: "Iniciar sessão com chave de acesso",
    trust_this_device_30_days: "Confiar neste dispositivo durante 30 dias",
    use_another_method: "Utilizar outro método de verificação",
    username_taken_during_signup:
      "Este endereço foi ocupado enquanto se registava. Escolha outro nome de utilizador para continuar.",
    username_check_rate_limited:
      "Verificou demasiados endereços. Tente novamente mais tarde.",
    username_in_use:
      "Este nome de utilizador já está a ser utilizado. Experimente outro.",
    verification_success_desc:
      "O seu e-mail de recuperação foi verificado. Pode fechar este separador e voltar à outra janela.",
    verification_success_title: "E-mail verificado",
    webauthn_not_supported:
      "Este navegador não suporta chaves de segurança. Utilize outro navegador ou inicie sessão com a palavra-passe.",
    close_this_tab: "Fechar este separador",
    backup_email_placeholder: "backup@email.com",
    remove_photo: "Remover foto",
    captcha_load_failed:
      "Não foi possível carregar a verificação de segurança. Verifique a sua ligação ou qualquer bloqueador de conteúdo e tente novamente.",
    academic_verified_signin_note:
      "Estado de estudante verificado. Inicie sessão e o seu desconto de 30% é aplicado no pagamento.",
    academic_failed_signin_note:
      "Esse link de verificação expirou ou já foi utilizado. Inicie sessão e peça um novo nas definições de Faturação.",
    link_device_upgrade_required_toast:
      "Associar um dispositivo com o Bridge requer o plano Star ou superior. Atualize o plano para continuar.",
    link_device_upgrade_title:
      "Atualize o plano para associar este dispositivo",
    link_device_upgrade_description:
      "Ligar um Bridge para computador à sua conta requer o plano Star ou superior. Escolha um plano abaixo e o seu dispositivo será associado após o pagamento.",
    link_device_already_linked:
      "Este dispositivo já está associado a outra conta. Desassocie-o primeiro nessa conta e tente novamente.",
    link_device_rate_limited:
      "Demasiadas tentativas. Aguarde cerca de um minuto e tente novamente.",
    link_device_account_suspended:
      "Esta conta está suspensa, por isso não é possível associar novos dispositivos de momento. Para resolver esta situação, contacte o suporte.",
    link_device_step_up_canceled:
      "Fechou a verificação de identidade, por isso o dispositivo ainda não está associado. Para o associar, selecione novamente Associar dispositivo.",
    plan_academic_discount_note:
      "O seu desconto de 30% é aplicado automaticamente no pagamento assim que o seu e-mail for verificado.",
    plan_referral_discount_note:
      "O seu desconto por recomendação é aplicado automaticamente no pagamento.",
    plan_referral_discount_percent_note:
      "O seu desconto por recomendação de {{percent}}% já está aplicado abaixo.",
    academic_verified_title: "Está verificado",
    academic_verified_body:
      "O seu desconto de estudante de 30% está confirmado. A abrir os seus planos...",
    academic_verified_continue: "Escolha o seu plano",
    academic_offer_sending_title: "A enviar o seu link de verificação",
    academic_offer_sending_body:
      "A enviar um link de verificação de 30% para {{ email }}.",
    offer_welcome_badge_student: "30% de desconto para estudantes",
    offer_welcome_badge_journalist: "30% de desconto para jornalistas",
    offer_welcome_headline: "Garanta os seus 30% de desconto",
    offer_welcome_subline_student:
      "Crie a sua conta gratuita e verifique o seu e-mail de estudante para obter 30% de desconto em qualquer plano pago durante 12 meses.",
    offer_welcome_subline_journalist:
      "Crie a sua conta gratuita e verifique as suas credenciais de imprensa para obter 30% de desconto em qualquer plano pago durante 12 meses.",
  },
  passkeys: {
    window_prompt_title: "Continuar numa nova janela",
    window_prompt_message:
      "Este navegador não consegue utilizar a sua chave de acesso nesta página. Para concluir, continue numa janela do Aster Mail em app.astermail.org.",
    relay_title: "Confirme com a sua chave de acesso",
    relay_body:
      "A {{app}} está a pedir que confirme com a sua chave de acesso ou chave de segurança. Continue apenas se iniciou isto na {{app}}.",
    relay_unavailable:
      "Para usar a sua chave de acesso, abra esta janela a partir de uma app Aster. Pode fechar esta janela.",
    relay_done: "Pode fechar esta janela.",
    passkey_setup_cancelled: "Configuração da chave de acesso cancelada.",
    security_key_not_found:
      "A autenticação foi cancelada ou não existe nenhum autenticador disponível neste dispositivo.",
    no_platform_authenticator:
      "O Windows Hello não está configurado neste dispositivo. Aceda a Definições do Windows > Contas > Opções de início de sessão para adicionar um PIN, impressão digital ou reconhecimento facial.",
    saved_to_password_manager:
      "Chave de acesso guardada no seu gestor de palavras-passe. Para utilizar o Windows Hello, feche a caixa de diálogo do gestor de palavras-passe quando aparecer.",
    passkey_hint:
      "Utiliza o Windows Hello, o Face ID ou o Touch ID. Se o seu gestor de palavras-passe abrir, pode guardá-la lá ou pausar a extensão para utilizar diretamente o Windows Hello.",
    security_key_hint:
      "Adiciona um segundo fator com o Windows Hello, uma YubiKey ou o seu gestor de palavras-passe.",
    section_title: "Chaves de acesso e chaves de segurança",
    section_description:
      "Utilize chaves de acesso para iniciar sessão com rapidez e segurança através da biometria ou do código do seu dispositivo. As chaves de segurança utilizam o autenticador do dispositivo como segundo fator.",
    add_passkey: "Adicionar chave de acesso",
    add_security_key: "Adicionar chave de segurança",
    no_passkeys: "Nenhuma chave de acesso ou de segurança registada",
    passkey_badge: "Chave de acesso",
    security_key_badge: "Chave de segurança",
    registered: "Adicionada",
    last_used: "Última utilização",
    never_used: "Nunca utilizada",
    remove: "Remover",
    delete_passkey_title: "Eliminar chave de acesso?",
    delete_passkey_description:
      '"{{name}}" será removida da sua conta. Deixará de poder utilizá-la para iniciar sessão.',
    delete_security_key_title: "Eliminar chave de segurança?",
    other_devices_signed_out:
      "O Aster terminou a sessão nos seus outros dispositivos. Para voltar a utilizá-los, inicie sessão e confirme com a sua chave de segurança.",
    remove_last_key_step_up_title: "Remover a sua última chave de segurança?",
    remove_last_key_step_up_description:
      "Este é o último segundo fator da sua conta. Para o remover, introduza a sua palavra-passe.",
    delete_security_key_description:
      '"{{name}}" será removida da sua conta. Deixará de funcionar como segundo fator.',
    removed: "Chave de acesso removida",
    register_success: "Chave de acesso registada",
    registering: "A registar…",
    not_supported:
      "O seu navegador não é compatível com chaves de acesso. Utilize um navegador atual, como o Chrome, o Safari ou o Firefox.",
    sign_in_with_passkey: "Iniciar sessão com uma chave de acesso",
    authenticating: "A autenticar…",
    vault_needs_password:
      "Introduza a sua palavra-passe para desencriptar o seu cofre pela primeira vez.",
    unnamed_passkey: "Chave de acesso",
    unnamed_security_key: "Chave de segurança",
    rename: "Renomear",
    rename_saved: "Nome atualizado",
    rename_unavailable:
      "O nome não foi alterado porque não é possível mudá-lo de momento. Tente novamente mais tarde.",
    name_not_saved:
      "A chave foi adicionada, mas o seu nome não foi guardado. Pode dar-lhe um nome mais tarde, quando for possível mudá-lo.",
  },
  errors: {
    sending_limited: "O envio está limitado",
    sending_limited_body:
      "Limitámos o envio nesta conta enquanto analisamos alguma atividade invulgar. Pode continuar a ler, pesquisar e exportar todo o seu correio.",
    sending_limited_body_verify:
      "Limitámos o envio nesta conta enquanto analisamos alguma atividade invulgar. Pode continuar a ler, pesquisar e exportar todo o seu correio. Mudar para um plano pago verifica a sua conta e volta a ativar o envio.",
    sending_limited_verify_action: "Atualizar plano para verificar",
    alias_removed_for_safety: "Removido por segurança",
    alias_removed_for_safety_body:
      "Este alias foi removido porque parecia poder ser usado para alguém se fazer passar por outra pessoa.",
    alias_sending_disabled:
      "O envio a partir deste alias está desativado. Para enviar a partir dele, ative primeiro o envio.",
    auth_salt_collision:
      "O início de sessão foi interrompido porque o servidor enviou um valor inseguro, por isso nada foi desbloqueado. Contacte o suporte antes de tentar novamente.",
    legacy_login_salt_new_device:
      "Para concluir uma atualização de segurança da sua conta, inicie sessão num dispositivo que já usou com o Aster. Se não for possível, redefina a palavra-passe com a sua chave de recuperação.",
    upload_too_large:
      "O carregamento é demasiado grande. Para continuar, remova ou reduza um ficheiro e tente novamente.",
    failed_remove_reaction:
      "Não foi possível remover a reação. Tente novamente.",
    cannot_react_own_message: "Não é possível reagir à sua própria mensagem.",
    cannot_react_draft:
      "Não é possível reagir a um rascunho ou a uma mensagem agendada.",
    cannot_react_spam_or_trash:
      "Não é possível reagir a mensagens no Spam ou no Lixo.",
    cannot_react_reply_to:
      "Não é possível reagir a uma mensagem com um endereço de resposta.",
    cannot_react_too_many_recipients:
      "Não é possível reagir a uma mensagem com mais de 20 destinatários.",
    cannot_react_bcc:
      "Não é possível reagir a uma mensagem em que foi incluído em Bcc.",
    cannot_react_too_many_emojis:
      "Esta mensagem já tem o número máximo de reações.",
    cannot_react_limit:
      "Pode adicionar até duas reações a uma mensagem. Para adicionar outra, remova uma das suas.",
    cannot_react_no_recipient:
      "Esta mensagem não tem remetente para enviar a reação.",
    cannot_react_require_encryption:
      "Enquanto Exigir encriptação estiver ativado, não pode reagir a mensagens de pessoas fora do Aster.",
    failed_send_reaction: "Não foi possível enviar a reação. Tente novamente.",
    reactions_disabled: "As reações estão desativadas nas suas definições.",
    pending_email_verification:
      "Verifique o seu e-mail e clique no link de verificação para ativar esta conta.",
    generic: "Ocorreu um erro. Tente novamente.",
    network:
      "Não foi possível contactar o servidor. Verifique a sua ligação e tente novamente.",
    unauthorized:
      "Não tem permissão para fazer isso. Se considerar que se trata de um erro, contacte o seu administrador.",
    not_found:
      "Não foi possível encontrar isso. Pode ter sido movido ou removido.",
    validation: "Verifique os campos destacados e tente novamente.",
    server: "Ocorreu um erro do nosso lado. Tente novamente daqui a pouco.",
    timeout:
      "O pedido excedeu o tempo limite. Verifique a sua ligação e tente novamente.",
    rate_limit:
      "Está a fazer isso com demasiada frequência. Aguarde um momento e tente novamente.",
    invalid_credentials:
      "E-mail ou palavra-passe incorretos. Tente novamente ou reponha a sua palavra-passe em astermail.org/reset.",
    invalid_credentials_new_domain:
      "E-mail ou palavra-passe incorretos. Se ainda não mudou para @aster.me, inicie sessão com o seu endereço @astermail.org ou @aster.cx.",
    session_expired: "Esta sessão terminou. Inicie sessão novamente para sua segurança.",
    try_again: "Tente novamente.",
    sign_in_domain_unsupported:
      "Inicie sessão com o endereço astermail.org ou aster.cx com que se registou. Os endereços no seu próprio domínio chegam à mesma conta.",
    sign_in_domain_unsupported_new_domain:
      "Inicie sessão com o endereço aster.me, astermail.org ou aster.cx com que se registou. Os endereços no seu próprio domínio chegam à mesma conta.",
    invalid_username: "Introduza um nome de utilizador com 3 a 40 caracteres.",
    enter_password: "Introduza a sua palavra-passe para continuar.",
    password_too_long:
      "Esta palavra-passe é demasiado longa. Utilize uma mais curta.",
    account_not_found:
      "Não foi possível encontrar uma conta com esse nome. Verifique a ortografia ou reponha a sua palavra-passe em astermail.org/reset.",
    login_failed:
      "Não foi possível iniciar sessão. Tente novamente. A sua conta não está bloqueada.",
    decrypt_failed:
      "Essa palavra-passe não desbloqueou as suas chaves neste dispositivo. Tente novamente. Se continuar a falhar, utilize um código de recuperação em astermail.org/reset. Os seus dados no servidor permanecem inalterados.",
    send_limit_reached:
      "Atingiu o seu limite diário de envio. Tente novamente dentro de {{time}}. O seu rascunho está guardado.",
    ip_blocked:
      "Demasiadas tentativas de início de sessão falhadas. Aguarde {{time}} e tente novamente. A sua conta não está bloqueada.",
    an_error_occurred: "Ocorreu um erro. Tente novamente.",
    failed_to_block_sender:
      "Não foi possível bloquear este remetente. Tente novamente.",
    failed_to_snooze:
      "Não foi possível adiar este e-mail. Tente novamente. Continua na sua caixa de entrada.",
    ghost_alias_not_found:
      "Não foi possível encontrar o alias fantasma desta conversa.",
    failed_to_resolve_ghost_alias:
      "Não foi possível carregar o alias fantasma desta conversa. Tente novamente.",
    ghost_alias_rate_limit:
      "Utilizou todos os seus aliases fantasma deste mês. Para obter mais, atualize o seu plano ou aguarde a reposição mensal.",
    ghost_alias_already_exists: "Já tem este alias fantasma na sua conta.",
    failed_to_create_ghost_alias:
      "Não foi possível guardar este alias fantasma. Tente novamente. Os seus outros aliases permanecem inalterados.",
    ghost_expiry_extend_only:
      "Só pode prolongar a expiração de um alias fantasma, não encurtá-la.",
    ghost_expiry_update_failed:
      "Não foi possível atualizar a expiração. Tente novamente.",
    failed_to_activate_ghost_mode:
      "Não foi possível ativar o modo fantasma. Tente novamente.",
    wrong_vault_password:
      "Essa palavra-passe não desbloqueou as suas chaves neste dispositivo. Tente novamente. Se continuar a falhar, utilize um código de recuperação em astermail.org/reset. Os seus dados no servidor permanecem inalterados.",
    vault_tampered:
      "Os dados encriptados neste dispositivo não correspondem ao que o Aster esperava, o que pode indicar adulteração. Para os rever, aceda a Definições > Privacidade e segurança. Se o aviso voltar, contacte hello@aster.me. Os seus dados no servidor permanecem inalterados.",
    vault_version_drift:
      "O Aster está a atualizar o seu armazenamento encriptado de uma versão anterior. Os seus dados estão seguros, e isto só acontece uma vez.",
    vault_missing_key:
      "Não foi possível encontrar a chave do dispositivo necessária para ler este armazenamento. Para associar novamente este dispositivo, termine sessão e volte a iniciá-la. Os seus dados no servidor permanecem inalterados.",
    wrong_folder_password:
      "Palavra-passe da pasta incorreta. Tente novamente. A pasta continua bloqueada.",
    folder_password_wait:
      "Demasiadas tentativas de palavra-passe da pasta. Aguarde {{time}} e tente novamente.",
    wrong_external_account_password:
      "A palavra-passe da sua conta externa não correspondeu. Verifique-a nas Definições e tente novamente. A sua ligação guardada permanece inalterada.",
    decrypt_wrong_key:
      "Este dispositivo não tem a chave certa para ler este e-mail. Termine sessão e volte a iniciá-la. O seu e-mail está seguro no servidor.",
    decrypt_corrupt_ciphertext:
      "Este e-mail está no servidor, mas foi corrompido durante a transferência. Atualize e tente novamente. Se continuar a falhar, contacte hello@aster.me.",
    decrypt_sender_error:
      "O remetente encriptou este e-mail num formato que o Aster não consegue ler. Peça-lhe que o envie novamente. Os seus outros e-mails não são afetados.",
    metadata_undecryptable_change:
      "Este dispositivo não consegue abrir os detalhes desta mensagem, por isso a sua alteração não foi guardada. Para recarregar as suas chaves, termine sessão e volte a iniciá-la. A sua mensagem no servidor permanece inalterada.",
    no_unsubscribe_method:
      "Este remetente não incluiu um cabeçalho de cancelamento de subscrição. Para cancelar a subscrição, utilize o link no e-mail ou marque-o como spam.",
    invalid_unsubscribe_address:
      "O endereço de cancelamento de subscrição deste remetente não é válido. Para cancelar a subscrição, utilize o link no e-mail.",
    tor_unsupported_platform:
      "O Tor não está disponível no Aster Mail. Para utilizar o Tor, abra o Aster Mail no Tor Browser.",
    tor_native_only:
      "O Tor não está disponível no Aster Mail. Para utilizar o Tor, abra o Aster Mail no Tor Browser.",
    tor_plugin_missing:
      "O Tor não está disponível no Aster Mail. Para utilizar o Tor, abra o Aster Mail no Tor Browser.",
    cdn_relay_misconfigured:
      "O relay de CDN não está configurado para esta versão. Mude para uma ligação direta nas Definições. Se precisar de ajuda, contacte hello@aster.me.",
    device_repair_required:
      "A chave deste dispositivo está em falta. Emparelhe novamente o dispositivo a partir da aplicação para computador. A sua conta e os seus dados permanecem inalterados.",
    device_challenge_mismatch:
      "A verificação de identidade deste dispositivo não correspondeu, o que pode indicar adulteração. Emparelhe novamente a partir da aplicação para computador e, se o aviso voltar, contacte hello@aster.me.",
    metadata_migration_stalled:
      "Não foi possível concluir a atualização do seu armazenamento local após várias tentativas. Verifique a sua ligação e reabra o Aster. O seu correio no servidor está seguro.",
    account_already_added:
      "Esta conta já tem sessão iniciada neste dispositivo. Mude para ela a partir do menu de contas.",
    client_upgrade_required:
      "Para continuar a utilizar a sua conta, atualize o Aster Mail para a versão mais recente.",
    address_consecutive_dots:
      "Um endereço não pode conter dois pontos seguidos.",
    address_numeric_only:
      "Um endereço não pode ser composto apenas de números.",
    address_empty: "Introduza a parte do endereço antes do @.",
    address_invalid_chars:
      "Utilize apenas letras, números, pontos, sublinhados e hifens.",
    address_too_long: "Utilize no máximo 64 caracteres.",
    address_too_short: "Introduza pelo menos um caractere.",
    alias_consecutive_dots: "Um alias não pode conter dois pontos seguidos.",
    alias_numeric_only: "Um alias não pode ser composto apenas de números.",
    alias_empty: "Introduza um nome de alias.",
    alias_invalid_chars:
      "Utilize apenas letras, números, pontos, sublinhados e hifens.",
    alias_not_available: "Este alias está em uso. Experimente outro.",
    alias_too_long: "Utilize no máximo 64 caracteres.",
    alias_too_short: "Utilize pelo menos 3 caracteres.",
    all_emails_rejected:
      "Todos os {{count}} e-mails deste ficheiro foram ignorados porque faltava o remetente ou o corpo em cada um, por isso nada foi importado. Verifique a exportação de origem e tente novamente.",
    auth_required: "Inicie sessão para continuar.",
    authentication_cancelled: "Autenticação cancelada",
    authentication_failed:
      "Não foi possível iniciar sessão. Tente novamente. A sua conta não está bloqueada.",
    authentication_failed_webauthn:
      "Não foi possível iniciar sessão com a sua chave de acesso. Tente novamente ou utilize outro método de verificação.",
    passkey_sign_in_not_found:
      "O início de sessão com chave de acesso foi cancelado ou não foi encontrada nenhuma chave de acesso para esta conta. Tente novamente ou utilize outro método de verificação.",
    passkey_sign_in_timed_out:
      "O início de sessão com chave de acesso expirou. Tente novamente e confirme no seu dispositivo quando este o pedir.",
    passkey_sign_in_not_supported:
      "Este navegador não consegue utilizar chaves de acesso nesta página. Experimente outro navegador ou utilize outro método de verificação.",
    cannot_send_no_keys:
      "A encriptação obrigatória está ativada e o Aster não tem uma chave para {{recipients}}. Para enviar, peça-lhes que partilhem uma chave ou desative a encriptação obrigatória nas Definições. O seu rascunho está guardado.",
    sender_address_refused:
      "Não foi possível enviar esta mensagem a partir do endereço no campo De. Para a enviar, escolha outro endereço. O seu rascunho está guardado.",
    cannot_send_no_recipient_keys:
      "A encriptação obrigatória está ativada e nenhum dos seus destinatários tem uma chave registada. Para enviar, peça-lhes que partilhem uma ou desative a encriptação obrigatória nas Definições. O seu rascunho está guardado.",
    recipient_keys_unavailable:
      "Não há nenhuma chave de encriptação disponível para {{recipients}}. Verifique se o endereço está correto e tente novamente. O seu rascunho está guardado.",
    recipient_not_on_aster:
      "Nenhuma conta do Aster Mail utiliza {{recipients}}. Verifique a ortografia e tente novamente. O seu rascunho está guardado.",
    cannot_send_no_recovery_key:
      "O Aster ainda não pode enviar esta mensagem porque faltam na conta do destinatário as chaves necessárias para a ler. Peça-lhe que abra o Aster em qualquer dispositivo ou atualize a aplicação para renovar essas chaves e tente novamente. O seu rascunho está guardado.",
    message_password_too_weak:
      "A palavra-passe da mensagem é demasiado fraca, por isso a mensagem não foi enviada. Utilize pelo menos 12 caracteres e inclua um número, um símbolo ou letras maiúsculas e minúsculas.",
    recipient_key_untrusted:
      "A chave de encriptação de um destinatário mudou, por isso a mensagem não foi enviada. Para a enviar, confirme a alteração com essa pessoa por outro meio e escolha Confiar na nova chave.",
    recipient_key_unconfirmed:
      "Este dispositivo não confirmou a chave de encriptação de um destinatário, pelo que a mensagem não foi enviada. Para a enviar, tente novamente, compare a impressão digital com essa pessoa por outro meio e depois escolha Confiar na chave.",
    recipient_handshake_weaker:
      "As chaves de encriptação de um destinatário oferecem agora menos proteção do que antes, por isso a mensagem não foi enviada. Peça a essa pessoa para abrir o Aster ou atualizar a app e tente novamente.",
    sent_copy_files_pending:
      "A sua mensagem foi enviada, mas os anexos ainda não estão em Enviados. Volte a abrir o Aster Mail mais tarde para terminar de os guardar.",
    sent_copy_files_failed:
      "A sua mensagem foi enviada, mas não foi possível guardar os anexos em Enviados.",
    sent_copy_keys_missing:
      "A sua conta não tem chaves de encriptação publicadas, por isso a cópia desta mensagem em Enviados pode não abrir nos seus outros dispositivos.",
    recipient_lane_key_refused:
      "A chave de encriptação publicada de um destinatário não passou na verificação, por isso a mensagem não foi enviada. Enviar novamente não funcionará até que abra o Aster e publique novas chaves. O seu rascunho está guardado.",
    recipient_key_unchecked:
      "O número de segurança de um destinatário tem de ser comparado novamente, por isso a mensagem não foi enviada. Abra o contacto, selecione o número de segurança e compare os números. O seu rascunho está guardado.",
    recipient_verification_unreadable:
      "Não é possível ler neste dispositivo a verificação guardada do número de segurança de um destinatário, por isso a mensagem não foi enviada. Abra o contacto, selecione o número de segurança e remova a verificação. O rascunho está guardado.",
    recipient_key_unreadable:
      "A chave de encriptação guardada de um destinatário não pode ser lida neste dispositivo, por isso a mensagem não foi enviada. Para a enviar, confirme a chave com essa pessoa por outro meio e escolha Confiar na nova chave.",
    conversation_state_unconfirmed:
      "Não foi possível confirmar o estado de encriptação mais recente desta conversa, por isso a mensagem não foi enviada. Verifique a ligação e tente novamente. O seu rascunho foi guardado.",
    conversation_state_storage_failed:
      "Não foi possível ler ou guardar o estado de encriptação desta conversa neste dispositivo, por isso a mensagem não foi enviada. Tente enviar novamente. O seu rascunho foi guardado.",
    conversation_state_busy:
      "Outra janela ou dispositivo atualizou esta conversa durante o envio, por isso a mensagem não foi enviada. Tente enviar novamente. O seu rascunho foi guardado.",
    recipient_bundle_unreadable:
      "Não foi possível ler as chaves de encriptação publicadas de um destinatário, por isso a mensagem não foi enviada. Tente novamente mais tarde. O seu rascunho foi guardado.",
    conversation_state_missing:
      "O estado de encriptação desta conversa não está no servidor, por isso a mensagem não foi enviada. Termine sessão e inicie sessão novamente para o restaurar. O seu rascunho foi guardado.",
    key_trust_check_failed:
      "Não foi possível verificar as chaves de encriptação dos destinatários, por isso a mensagem não foi enviada. Verifique a ligação e tente novamente.",
    recipient_classification_unavailable:
      "Não foi possível confirmar como entregar a mensagem a {{recipients}}. Verifique a ligação e tente novamente.",
    conflict:
      "Isto foi alterado noutro local primeiro. Atualize para ver a versão mais recente.",
    connection_failed:
      "Não foi possível contactar o servidor. Verifique a sua ligação e tente novamente.",
    daily_limit_reached:
      "Atingiu o seu limite diário de envio. Tente novamente dentro de {{time}}. O seu rascunho está guardado.",
    that_provider: "esse fornecedor",
    too_many_recipients:
      "Esta mensagem tem demasiados destinatários. A sua conta pode enviar para {{max}} de cada vez, e esse limite aumenta ao longo da primeira semana. Envie-a em grupos mais pequenos. O seu rascunho está guardado.",
    recipient_concentration:
      "Atingiu o limite por hora de envios para endereços em {{domain}}. Enviar tantas mensagens de uma vez para um único fornecedor faz com que os nossos servidores de correio sejam bloqueados. Tente novamente dentro de {{time}}. O seu rascunho está guardado.",
    domain_empty: "Introduza um nome de domínio.",
    domain_invalid_chars:
      "Este domínio contém caracteres não permitidos. Verifique a ortografia e tente novamente.",
    domain_invalid_format: "Introduza um domínio válido.",
    domain_www_prefix: "Introduza o seu domínio sem www.",
    domain_invalid_label:
      "Uma parte deste domínio é demasiado longa ou demasiado curta. Verifique o domínio e tente novamente.",
    domain_reserved:
      "Não pode utilizar astermail.org nem aster.cx aqui. Utilize outro domínio que lhe pertença.",
    domain_reserved_new_domain:
      "Não pode utilizar aster.me, astermail.org nem aster.cx aqui. Utilize outro domínio que lhe pertença.",
    domain_too_long: "Este domínio é demasiado longo. Utilize um mais curto.",
    email_skipped_size:
      "O e-mail {{number}} foi ignorado porque excede o limite de {{limit}} MB. O resto da importação continua.",
    emails_skipped_invalid:
      "Ignorámos {{count}} e-mails que não tinham remetente ou corpo. Os restantes foram importados.",
    encryption_keys_not_loaded:
      "As suas chaves privadas estão bloqueadas neste dispositivo. Introduza a sua palavra-passe para as desbloquear. As suas chaves no servidor permanecem inalteradas.",
    encryption_keys_unavailable:
      "As suas chaves privadas estão bloqueadas neste dispositivo. Introduza a sua palavra-passe para as desbloquear. As suas chaves no servidor permanecem inalteradas.",
    crypto_module_unavailable:
      "Não foi possível carregar a encriptação neste dispositivo. Recarregue a página. Se continuar a acontecer, verifique a sua ligação.",
    ratchet_key_generation_failed:
      "Não foi possível criar as chaves de encriptação neste dispositivo, por isso a sua conta não foi criada. Tente novamente e recarregue a página se continuar a acontecer.",
    failed_decrypt_draft:
      "Não foi possível abrir este rascunho neste dispositivo. Termine sessão, volte a iniciá-la e tente novamente.",
    failed_encrypt_draft:
      "Não foi possível guardar este rascunho de forma segura neste dispositivo. Tente novamente. O seu texto continua no editor.",
    failed_encrypt_envelope:
      "Não foi possível proteger este e-mail para envio. Tente novamente. O seu rascunho está guardado.",
    pgp_attachments_too_large:
      "Os anexos são demasiado grandes para encriptar com a chave PGP do destinatário. Para enviar este e-mail, mantenha os anexos abaixo de {{size}} no total. O seu rascunho está guardado.",
    failed_pgp_encrypt:
      "Não foi possível encriptar este e-mail com a chave PGP do destinatário. Tente novamente. O seu rascunho está guardado.",
    failed_parse_csv:
      "Não foi possível ler este CSV: {{error}}. Verifique o ficheiro e tente novamente.",
    failed_parse_email:
      "O e-mail {{number}} não pôde ser lido: {{error}}. O resto da importação continua.",
    failed_parse_eml:
      "Não foi possível ler este EML: {{error}}. Verifique o ficheiro e tente novamente.",
    failed_parse_pst:
      "Não foi possível ler uma mensagem neste ficheiro PST: {{error}}. Em alternativa, exporte do Outlook como MBOX.",
    failed_parse_pst_file:
      "Não foi possível ler este ficheiro PST: {{error}}. Exporte a partir do seu cliente de e-mail como MBOX e tente novamente.",
    failed_queue_email:
      "Não foi possível colocar este e-mail na fila de envio. Tente novamente. O seu rascunho está guardado.",
    failed_queue_forward:
      "Não foi possível colocar este reencaminhamento na fila de envio. Tente novamente. O seu rascunho está guardado.",
    failed_queue_reply:
      "Não foi possível colocar esta resposta na fila de envio. Tente novamente. O seu rascunho está guardado.",
    failed_send:
      "Não foi possível enviar este e-mail. Tente novamente. O seu rascunho está guardado.",
    send_unconfirmed:
      "O Aster não conseguiu confirmar o envio deste e-mail. Verifique Enviados antes de tentar novamente. O seu rascunho está guardado.",
    scheduled_unverifiable:
      "Não é possível verificar este e-mail agendado, pelo que só o pode cancelar.",
    scheduled_may_have_sent:
      "Este e-mail agendado não foi cancelado porque pode já ter sido enviado. Verifique Enviados.",
    attachments_too_large:
      "Estes anexos somam mais de {{size}}, o limite para uma mensagem no seu plano. Para a enviar, remova ou reduza um ficheiro. O seu rascunho está guardado.",
    too_many_attachments:
      "Esta mensagem tem mais de {{max}} anexos, o limite para uma mensagem. Para a enviar, remova alguns anexos. O seu rascunho está guardado.",
    failed_send_email:
      "Não foi possível enviar este e-mail. Tente novamente. O seu rascunho está guardado.",
    failed_send_external:
      "Não foi possível enviar este e-mail através da sua conta externa associada. Tente novamente. O seu rascunho está guardado.",
    failed_to_list_snoozed:
      "Não foi possível carregar os seus e-mails adiados. Tente novamente. Estão seguros no servidor.",
    failed_to_queue_email:
      "Não foi possível colocar este e-mail na fila de envio. Tente novamente. O seu rascunho está guardado.",
    failed_to_send_external_queued:
      "Não foi possível enviar este e-mail através da sua conta externa associada. Tente novamente. O seu rascunho está guardado.",
    failed_to_send_queued:
      "Não foi possível enviar este e-mail. Tente novamente. O seu rascunho está guardado.",
    failed_to_snooze_email:
      "Não foi possível adiar este e-mail. Tente novamente. Continua na sua caixa de entrada.",
    failed_to_snooze_emails:
      "Não foi possível adiar estes e-mails. Tente novamente.",
    failed_to_unsnooze_email:
      "Não foi possível devolver este e-mail à sua caixa de entrada. Tente novamente.",
    file_too_large:
      "Este ficheiro tem {{size}} MB, o que excede o limite de {{limit}} MB. Experimente um ficheiro mais pequeno.",
    health_check_failed: "O diagnóstico não foi concluído. Tente novamente.",
    incorrect_password:
      "Palavra-passe incorreta. Tente novamente. A sua conta não está bloqueada.",
    internal_error:
      "Ocorreu um erro do nosso lado. Tente novamente daqui a pouco.",
    invalid_request:
      "Não foi possível processar esse pedido. Atualize a página e tente novamente.",
    saved_accounts_unavailable:
      "O Aster não consegue ler as suas contas guardadas neste momento. Continuam neste dispositivo.",
    session_identity_mismatch:
      "Este dispositivo estava com sessão iniciada noutra conta, por isso o Aster terminou a sua sessão para manter as contas separadas. Inicie sessão novamente. Os seus dados permanecem inalterados.",
    vault_rolled_back:
      "Este dispositivo tem uma cópia mais recente das suas chaves de encriptação do que a enviada pelo servidor, por isso o Aster Mail não utilizou a cópia mais antiga. Inicie sessão novamente. Se isto continuar a acontecer, contacte o suporte.",
    key_material_unavailable:
      "As suas chaves privadas estão bloqueadas neste dispositivo. Introduza a sua palavra-passe para as desbloquear. As suas chaves no servidor permanecem inalteradas.",
    max_accounts:
      "Pode ter sessão iniciada em até {{max}} contas ao mesmo tempo. Para adicionar outra, remova uma.",
    no_active_account:
      "Não foi encontrada nenhuma conta com sessão iniciada neste dispositivo. Inicie sessão para continuar.",
    no_authenticated_account:
      "Não foi encontrada nenhuma conta com sessão iniciada neste dispositivo. Inicie sessão para continuar.",
    no_data_in_csv:
      "Este ficheiro CSV não tem linhas. Experimente um ficheiro diferente.",
    no_emails_in_mbox:
      "Este ficheiro MBOX não tem e-mails legíveis. Experimente uma exportação diferente.",
    no_emails_in_pst:
      "Este ficheiro PST não tem e-mails legíveis. Experimente uma exportação diferente.",
    no_keys_available:
      "As suas chaves privadas estão bloqueadas neste dispositivo. Introduza a sua palavra-passe para as desbloquear. As suas chaves no servidor permanecem inalteradas.",
    no_permission:
      "Não tem permissão para fazer isso. Se considerar que se trata de um erro, contacte o seu administrador.",
    no_recipients: "Adicione pelo menos um destinatário antes de enviar.",
    no_valid_emails_csv:
      "Não foram encontrados e-mails utilizáveis neste CSV. O ficheiro precisa de colunas como from, to, subject, body e date. Verifique os cabeçalhos e tente novamente.",
    pst_conversion_required:
      "O Aster não consegue ler ficheiros PST diretamente. Para importar, exporte os seus e-mails do Outlook como MBOX ou como ficheiros EML individuais.",
    rate_limited:
      "Está a fazer isso com demasiada frequência. Aguarde um momento e tente novamente.",
    registration_cancelled: "Registo cancelado",
    registration_failed:
      "O registo não foi concluído e nenhuma conta foi criada. Recomece e tente novamente.",
    request_timeout:
      "O pedido excedeu o tempo limite. Verifique a sua ligação e tente novamente.",
    row_skipped:
      "A linha {{number}} foi ignorada porque faltavam campos obrigatórios. O resto da importação continua.",
    session_expired_login: "Esta sessão terminou. Inicie sessão novamente para sua segurança.",
    session_expired_reenter:
      "A sua sessão terminou. Introduza a sua palavra-passe para continuar. O seu trabalho está guardado.",
    session_expired_send:
      "A sessão terminou antes de este e-mail poder ser enviado. Para o enviar, inicie sessão novamente. O seu rascunho está guardado.",
    send_verification_required:
      "Conclua a verificação para enviar este e-mail. O seu rascunho está guardado.",
    storage_compromised:
      "Os dados encriptados neste dispositivo não correspondem ao que o Aster esperava, o que pode indicar adulteração. Termine sessão e volte a iniciá-la. Se o aviso voltar, contacte imediatamente hello@aster.me. Os seus dados no servidor permanecem inalterados.",
    unexpected_error: "Ocorreu um erro. Tente novamente.",
    unexpected_health_check_error:
      "O diagnóstico encontrou um erro. Tente novamente.",
    unknown_error: "Ocorreu um erro. Tente novamente.",
    unrecognized_format:
      "O Aster não consegue ler {{name}}. Os formatos suportados são MBOX, EML, CSV e PST. Guarde o ficheiro num destes formatos e tente novamente.",
    version_conflict:
      "Isto foi alterado noutro local primeiro. Atualize para ver a versão mais recente.",
    post_quantum_unavailable:
      "O Aster protege as mensagens entre contas Aster com encriptação pós-quântica, e {{recipients}} ainda não publicou chaves pós-quânticas. Peça-lhe que abra o Aster ou atualize a aplicação e tente novamente. O seu rascunho está guardado.",
    post_quantum_unverified:
      "O Aster protege as mensagens entre contas Aster com encriptação pós-quântica e não conseguiu confirmar as chaves pós-quânticas de {{recipients}}. Tente novamente daqui a pouco ou peça a essa pessoa que abra o Aster. O seu rascunho está guardado.",
    post_quantum_downgraded:
      "{{recipients}} publica chaves pós-quânticas, mas o Aster não encontrou nenhuma que possa confirmar para esta mensagem. Isto pode dever-se a um problema do servidor ou a uma adulteração da pesquisa de chaves. Tente novamente mais tarde. O seu rascunho está guardado.",
    load_failed: "Não foi possível carregar isto. Tente novamente.",
    data_integrity_failed:
      "Estes dados não passaram na verificação de integridade e não foram carregados.",
    note_too_large: "Esta nota é demasiado longa. Encurte-a e tente novamente.",
    number_out_of_range: "Introduza um número inteiro de {{min}} a {{max}}.",
    invalid_date: "Introduza uma data válida.",
  },
  folder_retention: {
    title: "Limpeza automática de pastas",
    subtitle:
      "Remova automaticamente os e-mails antigos de uma pasta. Os e-mails com estrela e afixados são sempre mantidos.",
    add: "Adicionar limpeza automática",
    empty_title: "Ainda não há pastas com limpeza automática",
    empty_description:
      "Escolha uma pasta e um período de retenção para mantê-la organizada automaticamente.",
    edit_title: "Limpeza automática da pasta",
    folder: "Pasta",
    select_folder: "Selecione uma pasta",
    no_folders:
      "Crie uma pasta personalizada primeiro para usar a limpeza automática.",
    retention_period: "Eliminar e-mails com mais de",
    days_suffix: "dias",
    mode: "Ao limpar",
    mode_trash: "Mover para o Lixo",
    mode_trash_hint: "Recuperável por cerca de 30 dias",
    mode_permanent: "Eliminar permanentemente",
    mode_permanent_hint: "Não é possível anular",
    mode_archive: "Mover para o Arquivo",
    mode_archive_hint: "Sai da caixa de entrada, fica guardado e recuperável",
    enabled: "Ativado",
    preview_some:
      "Cerca de {{count}} e-mails serão limpos na próxima execução.",
    preview_some_one:
      "Cerca de {{count}} e-mail será limpo na próxima execução.",
    preview_none: "Nenhum e-mail corresponde a esta regra no momento.",
    keeps_note: "Os e-mails com estrela e afixados são sempre mantidos.",
    save: "Guardar",
    cancel: "Cancelar",
    delete: "Eliminar",
    remove: "Remover",
    permanent_confirm:
      "Eliminar permanentemente os e-mails com mais de {{days}} dias nesta pasta? Não é possível anular esta ação.",
    summary_older_than: "Com mais de {{days}} dias",
    summary_trash: "para o Lixo",
    summary_permanent: "permanentemente",
    summary_archive: "para o Arquivo",
    card_badge: "Limpeza automática",
    disabled_badge: "Desativada",
    upgrade_title: "A limpeza automática de pastas é uma funcionalidade paga",
    upgrade_body:
      "Atualize para o Star ou superior para limpar pastas automaticamente.",
    save_failed:
      "Não foi possível guardar a regra de limpeza automática. Tente novamente.",
    load_failed:
      "Não foi possível carregar as regras de limpeza automática. Tente novamente.",
    deleted_toast: "Regra de limpeza automática removida.",
    saved_toast: "Regra de limpeza automática guardada.",
  },
  mail_rules: {
    expr_empty_expression: "Introduza uma expressão antes de guardar.",
    expr_unterminated_string: "Falta a aspa de fecho num valor.",
    expr_unexpected_char: 'O caractere "{{value}}" não é permitido aqui.',
    expr_unexpected_token:
      '"{{value}}" não é esperado aqui. Verifique a grafia, as aspas e os parênteses.',
    expr_expected_rparen: "Falta um parêntese de fecho.",
    expr_expected_field:
      "Introduza aqui um nome de campo, como from.address, subject ou has_attachment.",
    expr_unknown_field:
      '"{{value}}" não é um campo que possa utilizar. Experimente from.address, subject, body, has_attachment, spam_score ou date_received.',
    expr_too_many_sources: "Esta regra pode incluir até {{value}} origens.",
    expr_expected_operator:
      "Introduza aqui um operador, como is, contains, ends_with ou greater_than.",
    expr_expected_string: 'Introduza um valor entre aspas, como "example.com".',
    expr_expected_number: "Introduza aqui um número.",
    expr_invalid_number: "Esse número não é válido.",
    expr_expected_is: 'Era esperada aqui a palavra "is".',
    expr_expected_bool_value: "Introduza aqui true ou false.",
    expr_expected_bool_value_got:
      'Introduza aqui true ou false, não "{{value}}".',
    expr_expected_auth_value: "Introduza aqui pass, fail, none ou missing.",
    expr_expected_auth_value_got:
      'Introduza aqui pass, fail, none ou missing, não "{{value}}".',
    expr_expected_numeric_op:
      "Introduza aqui uma comparação numérica, como >, <, = ou equals.",
    expr_expected_date_op: "Introduza aqui older_than_days ou newer_than_days.",
    expr_expected_date_op_got:
      'Introduza aqui older_than_days ou newer_than_days, não "{{value}}".',
    expr_bad_address_op:
      'O operador "{{value}}" não funciona em campos de endereço. Experimente is, contains, starts_with, ends_with, matches_domain ou matches_regex.',
    expr_bad_text_op:
      'O operador "{{value}}" não funciona em campos de texto. Experimente is, contains, starts_with, ends_with, is_empty ou matches_regex.',
    expr_bad_attachment_op:
      'O operador "{{value}}" não funciona em nomes de anexos. Experimente contains, ends_with ou matches_regex.',
    expr_unhandled_field: "Este campo não pode ser utilizado aqui.",
    expr_misplaced_case_flag:
      "case_sensitive só pode surgir a seguir a um valor de texto entre aspas.",
    expr_internal_error:
      "Não foi possível ler esta expressão. Verifique a sintaxe e tente novamente.",
    expr_server_rejected:
      "Não é possível guardar esta parte da expressão. Verifique a sintaxe e tente novamente.",
    expr_line_col: "(linha {{line}}, coluna {{col}})",
    editor_description: "Dê um nome à sua regra e indique-lhe o que fazer.",
    editor_server_notice:
      "As regras são executadas nos servidores da Aster, pelo que a Aster pode ler as respetivas condições e ações.",
    drag_handle: "Pega para arrastar",
    no_labels: "Sem etiquetas",
    no_labels_create_hint: "Nenhuma etiqueta ainda. Crie uma na barra lateral.",
    title: "Regras de e-mail",
    subtitle: "Organize automaticamente os e-mails recebidos.",
    new_rule: "Nova regra",
    at_limit_upgrade:
      "Atingiu o limite de regras de e-mail do seu plano. Atualize o plano para adicionar mais.",
    rule_limit_reached: "Limite de regras de e-mail atingido",
    rule_limit_body:
      "Atingiu o limite de regras de e-mail do seu plano. Atualize o plano para adicionar mais.",
    edit_rule: "Editar regra",
    create_rule: "Criar regra",
    save_rule: "Guardar regra",
    cancel: "Cancelar",
    delete: "Eliminar",
    rule_name_placeholder: "Nome da regra",
    rule_color: "Cor",
    when_mail_matches: "Quando o e-mail corresponder",
    match_all: "todas as condições",
    match_any: "qualquer condição",
    do_this: "Fazer isto",
    add_condition: "Adicionar condição",
    apply_to_existing: "Aplicar ao e-mail existente agora",
    apply_to_existing_started:
      "A aplicar esta regra ao seu e-mail existente. O processo é executado em segundo plano.",
    apply_to_existing_failed:
      "Não foi possível iniciar a aplicação desta regra. Tente novamente.",
    apply_to_existing_cancel: "Parar aplicação",
    apply_to_existing_cancel_failed:
      "Não foi possível parar esta execução. Tente novamente.",
    apply_to_existing_queued: "Na fila...",
    apply_to_existing_progress:
      "A aplicar. Verificados: {{scanned}}, atualizados: {{applied}}",
    apply_to_existing_progress_total:
      "A aplicar. Verificados: {{scanned}} de {{total}}, atualizados: {{applied}}",
    apply_to_existing_done:
      "Concluído. Verificados: {{scanned}}, atualizados: {{applied}}",
    apply_to_existing_done_encrypted:
      "Concluído. Verificados: {{scanned}}, atualizados: {{applied}}. Esta regra ignorou {{count}} mensagens encriptadas porque só o seu dispositivo consegue lê-las.",
    apply_to_existing_done_encrypted_one:
      "Concluído. Verificados: {{scanned}}, atualizados: {{applied}}. Esta regra ignorou {{count}} mensagem encriptada porque só o seu dispositivo consegue lê-la.",
    apply_to_existing_done_encrypted_other:
      "Concluído. Verificados: {{scanned}}, atualizados: {{applied}}. Esta regra ignorou {{count}} mensagens encriptadas porque só o seu dispositivo consegue lê-las.",
    apply_to_existing_canceled: "Parado: {{applied}} atualizados",
    apply_to_existing_canceled_one: "Parado: {{applied}} atualizado",
    apply_to_existing_canceled_encrypted:
      "Parado. Atualizados: {{applied}}. Esta regra ignorou {{count}} mensagens encriptadas porque só o seu dispositivo consegue lê-las.",
    apply_to_existing_canceled_encrypted_one:
      "Parado. Atualizados: {{applied}}. Esta regra ignorou {{count}} mensagem encriptada porque só o seu dispositivo consegue lê-la.",
    apply_to_existing_canceled_encrypted_other:
      "Parado. Atualizados: {{applied}}. Esta regra ignorou {{count}} mensagens encriptadas porque só o seu dispositivo consegue lê-las.",
    apply_to_existing_error:
      "Não foi possível aplicar ao e-mail existente. Tente novamente.",
    local_apply_running:
      "A verificar mensagens encriptadas neste dispositivo: {{checked}} de {{total}}, atualizadas: {{applied}}",
    local_apply_done:
      "Mensagens encriptadas verificadas neste dispositivo: {{checked}}, atualizadas: {{applied}}.",
    local_apply_unreadable:
      "Mensagens que não foi possível desencriptar: {{unreadable}}.",
    local_apply_stopped:
      "A verificação de mensagens encriptadas foi interrompida: {{checked}} verificadas, atualizadas: {{applied}}.",
    local_apply_failed:
      "Não foi possível atualizar algumas mensagens encriptadas. Tente novamente.",
    local_apply_unsupported:
      "Esta regra usa condições que só o servidor pode verificar, por isso não consegue organizar mensagens encriptadas.",
    empty_title: "Nenhuma regra ainda",
    empty_description:
      "Crie a sua primeira regra para organizar automaticamente os e-mails recebidos.",
    empty_cta: "Criar regra",
    applied_count: "Aplicada a {{count}} mensagens",
    applied_count_one: "Aplicada a {{count}} mensagem",
    field_from: "De",
    field_to: "Para/Cc/Bcc",
    field_subject: "Assunto",
    field_body: "Corpo",
    field_has_attachment: "Tem anexo",
    op_is: "é",
    op_contains: "contém",
    op_is_not: "não é",
    op_starts_with: "começa com",
    op_yes: "sim",
    op_no: "não",
    action_move_to: "Mover para",
    action_apply_label: "Aplicar etiqueta",
    action_apply_labels: "Aplicar etiquetas",
    alias_delivery_conflict:
      "O alias {{ alias }} entrega em {{ alias_target }}, mas esta regra envia-o para {{ rule_target }}, e a regra tem prioridade.",
    alias_label_conflict:
      "O alias {{ alias }} etiqueta o seu correio com {{ alias_target }}, por isso esta regra, que adiciona {{ rule_target }}, também se aplica.",
    action_mark_as: "Marcar como",
    action_star: "Marcar com estrela",
    action_skip_inbox: "Ignorar a caixa de entrada",
    action_delete: "Eliminar",
    action_forward: "Reencaminhar",
    action_auto_reply: "Resposta automática",
    action_pin: "Afixar",
    action_snooze: "Adiar",
    action_categorize: "Categorizar",
    action_notify: "Notificar",
    field_reply_to: "Responder para",
    field_cc: "Cc",
    field_bcc: "Bcc",
    field_any_recipient: "Qualquer destinatário",
    field_header: "Cabeçalho",
    field_list_id: "List-ID",
    field_attachment_name: "Nome do anexo",
    field_is_reply: "É uma resposta",
    field_is_forward: "É um reencaminhamento",
    field_is_auto_submitted: "Enviado automaticamente",
    field_has_calendar_invite: "Tem convite de calendário",
    field_has_list_id: "Tem List-ID",
    field_attachment_size: "Tamanho do anexo",
    field_total_size: "Tamanho total",
    field_recipient_count: "Número de destinatários",
    field_spam_score: "Pontuação de spam",
    field_date_received: "Data de receção",
    field_dkim_result: "Resultado DKIM",
    field_spf_result: "Resultado SPF",
    field_dmarc_result: "Resultado DMARC",
    op_does_not_contain: "não contém",
    op_ends_with: "termina com",
    op_is_empty: "está vazio",
    op_matches_regex: "corresponde a regex",
    op_matches_domain: "corresponde ao domínio",
    op_does_not_match_domain: "não corresponde ao domínio",
    op_greater_than: "maior que",
    op_less_than: "menor que",
    op_equals: "igual a",
    op_older_than_days: "mais antigo que (dias)",
    op_newer_than_days: "mais novo que (dias)",
    regex_backreference:
      "Retrorreferências como \\1 não são suportadas. Reescreva o padrão sem elas.",
    regex_lookaround:
      "Lookahead e lookbehind não são suportados. Reescreva o padrão sem eles.",
    regex_invalid:
      "Este padrão regex não é válido. Verifique a sintaxe e tente novamente.",
    regex_empty: "É necessário um padrão regex antes de guardar.",
    regex_too_complex:
      "Este padrão regex é demasiado complexo para ser guardado. Use menos repetições ou alternativas e tente novamente.",
    regex_invalid_reason: "Este padrão regex não é válido: {{reason}}",
    regex_too_long:
      "Esta regex é demasiado longa. Encurte-a e tente novamente.",
    last_condition_required:
      "Adicione pelo menos uma condição antes de guardar esta regra.",
    last_action_required:
      "Adicione pelo menos uma ação antes de guardar esta regra.",
    read: "Lido",
    unread: "Não lido",
    none: "Nenhuma",
    delete_rule_title: "Eliminar regra?",
    delete_rule_body:
      "Os e-mails recebidos deixarão de ser filtrados por esta regra.",
    menu_enable: "Ativar",
    menu_disable: "Desativar",
    menu_duplicate: "Duplicar",
    menu_delete: "Eliminar",
    menu_run_on_existing: "Executar no e-mail existente",
    and_label: "E",
    or_label: "OU",
    value_placeholder: "Valor",
    pick_folder: "Escolher uma pasta",
    pick_labels: "Escolher etiquetas",
    load_failed:
      "Não foi possível carregar as suas regras. Tente novamente. As suas regras guardadas estão seguras.",
    save_failed:
      "Não foi possível guardar esta regra. Tente novamente. A versão anterior continua ativa.",
    reorder_failed:
      "Não foi possível guardar a nova ordem. Tente novamente. As suas regras continuam a ser executadas pela ordem anterior.",
    rule_delete_failed:
      "Não foi possível eliminar esta regra. Tente novamente. A regra continua ativa.",
    snooze_needs_future: "Escolha uma data e uma hora no futuro.",
    match_case: "Distinguir maiúsculas de minúsculas",
    header_name_placeholder: "Nome do cabeçalho",
    value_unit_bytes: "B",
    value_unit_kb: "KB",
    value_unit_mb: "MB",
    value_unit_gb: "GB",
    value_unit_days: "dias",
    auth_pass: "aprovado",
    auth_fail: "reprovado",
    auth_none: "nenhum",
    auth_missing: "ausente",
    category_primary: "Principal",
    category_important: "Importante",
    category_promotions: "Promoções",
    category_social: "Redes sociais",
    category_updates: "Notificações",
    category_forums: "Discussões",
    template_placeholder: "Modelo",
    forward_to_placeholder: "alice@exemplo.com",
    snooze_1_hour: "1 hora",
    snooze_1_day: "1 dia",
    snooze_3_days: "3 dias",
    snooze_1_week: "1 semana",
    snooze_custom: "Data personalizada",
    notify_on: "ativado",
    notify_off: "desativado",
    pin_label: "Afixar",
    add_action: "Adicionar ação",
    more_actions: "Mais ações",
    coming_soon: "Em breve",
    untitled_rule_name: "Regra sem título",
    hint_name_required: "Introduza um nome para esta regra.",
    hint_conditions_required:
      "Adicione pelo menos uma condição antes de guardar esta regra.",
    hint_actions_required:
      "Adicione pelo menos uma ação antes de guardar esta regra.",
    hint_condition_incomplete:
      "Preencha todas as condições antes de guardar esta regra.",
    hint_forward_required:
      "Introduza o endereço de e-mail para onde reencaminhar.",
    hint_snooze_required: "Escolha uma data de adiamento.",
    hint_categorize_required: "Escolha uma categoria.",
    hint_move_to_required: "Escolha uma pasta de destino.",
    hint_labels_required: "Escolha pelo menos uma etiqueta.",
    name_label: "Nome",
    editor_mode_label: "Modo do editor",
    apply_existing_on_create: "Aplicar também ao correio que já tem",
    create_from_message: "Criar regra a partir desta mensagem",
    search_placeholder: "Pesquisar regras",
    no_search_results: "Nenhuma regra corresponde à sua pesquisa.",
    status_off: "Desativada",
    move_up: "Mover para cima",
    move_down: "Mover para baixo",
    edit_rule_named: "Editar a regra {{name}}",
    toggle_rule_named: "Ativar ou desativar a regra {{name}}",
    more_actions_named: "Mais ações para {{name}}",
    limit_notice: "O seu plano inclui até {{limit}} regras.",
    copy_name: "{{name}} (cópia)",
    rule_duplicated: "Regra duplicada",
    duplicate_failed: "Não foi possível duplicar a regra. Tente novamente.",
    rule_created: "Regra criada",
    rule_deleted: "Regra {{name}} eliminada",
    delete_failed: "Não foi possível eliminar a regra. Tente novamente.",
    toggle_failed: "Não foi possível atualizar a regra. Tente novamente.",
    toggle_from_script:
      "Esta regra provém de um script. Para a ativar ou desativar, edite o script.",
    summary_when: "Quando",
    summary_then: "Então",
    summary_and: "e",
    summary_or: "ou",
    summary_not: "não {{condition}}",
    summary_quoted: '"{{value}}"',
    summary_condition: "{{field}} {{operator}} {{value}}",
    summary_condition_no_value: "{{field}} {{operator}}",
    summary_bool_no: "{{field}}: não",
    summary_header_field: "Cabeçalho {{name}}",
    summary_missing_value: "(sem valor)",
    summary_older_than_days: "Mais antigo que {{formatted}} dias",
    summary_older_than_days_one: "Mais antigo que {{formatted}} dia",
    summary_newer_than_days: "Recebido nos últimos {{formatted}} dias",
    summary_newer_than_days_one: "Recebido no último {{formatted}} dia",
    summary_no_conditions: "Sem condições",
    summary_no_actions: "Sem ações",
    summary_move_to: "Mover para {{folder}}",
    summary_apply_labels: "Adicionar etiquetas {{labels}}",
    summary_mark_read: "Marcar como lida",
    summary_mark_unread: "Marcar como não lida",
    summary_forward: "Reencaminhar para {{address}}",
    summary_categorize: "Categorizar como {{category}}",
    summary_notify_on: "Notificar-me",
    summary_notify_off: "Não me notificar",
    remove_action: "Remover ação",
    field_section_recipient: "Destinatário / Remetente",
    field_section_content: "Conteúdo",
    field_section_attachments: "Anexos",
    field_section_properties: "Propriedades",
    field_section_authentication: "Autenticação",
    your_rules: "As suas regras ({{count}})",
    pick_an_action: "Escolher uma ação",
    pick_a_field: "Escolher um campo",
    tab_visual: "Visual",
    tab_expression: "Expressão",
    expression_placeholder:
      'from.address is "alice@exemplo.com" and subject contains "recibo"',
    expression_parse_error:
      "Esta expressão não é válida. Verifique a sintaxe e tente novamente.",
    cannot_render_visual:
      "Esta regra tem condições aninhadas que o editor visual não consegue mostrar. Para a editar, utilize a vista Expressão.",
    templates_button: "Modelos",
    templates_title: "Modelos de regras",
    templates_subtitle:
      "Comece a partir de uma regra pronta e personalize-a antes de a guardar.",
    templates_search_placeholder: "Pesquisar modelos",
    templates_empty: "Nenhum modelo corresponde à sua pesquisa.",
    templates_use: "Usar modelo",
    templates_customize: "Precisa de um detalhe da sua parte",
    templates_category_organize: "Organizar",
    templates_category_cleanup: "Limpar",
    templates_category_priority: "Prioridade",
    templates_category_security: "Segurança",
    tpl_folder_auto_clean_name: "Limpeza automática de pastas",
    tpl_folder_auto_clean_desc:
      "Remove automaticamente os e-mails de uma pasta quando ultrapassam o número de dias que escolher. Os e-mails com estrela e afixados são sempre mantidos.",
    tpl_newsletters_name: "Organizar boletins",
    tpl_newsletters_desc:
      "Quando uma mensagem vier de uma lista de correio (tem um cabeçalho List-Id), coloque-a na categoria Boletins.",
    tpl_social_name: "Agrupar notificações de redes sociais",
    tpl_social_desc:
      "Quando o remetente for Facebook, LinkedIn, X/Twitter ou Instagram, mova a mensagem para a categoria Redes sociais.",
    tpl_promotions_name: "Detetar promoções",
    tpl_promotions_desc:
      "Quando o assunto mencionar promoção, desconto, cupão ou “% off”, mova a mensagem para a categoria Promoções.",
    tpl_calendar_name: "Reunir convites de calendário",
    tpl_calendar_desc:
      "Quando uma mensagem contiver um convite de calendário (.ics), coloque-a na categoria Notificações.",
    tpl_large_attachments_name: "Sinalizar anexos grandes",
    tpl_large_attachments_desc:
      "Quando uma mensagem tiver um anexo com mais de 10 MB, mova-a para uma pasta à sua escolha. Escolha a pasta antes de guardar.",
    tpl_no_reply_name: "Organizar e-mails automáticos",
    tpl_no_reply_desc:
      "Quando uma mensagem for gerada automaticamente (tem um cabeçalho Auto-Submitted, como o correio de remetentes no-reply), coloque-a em Notificações.",
    tpl_receipts_name: "Arquivar recibos",
    tpl_receipts_desc:
      "Quando o assunto mencionar recibo, fatura ou confirmação de encomenda, ignore a caixa de entrada e coloque a mensagem em Notificações.",
    tpl_vip_sender_name: "Destacar um remetente importante",
    tpl_vip_sender_desc:
      "Quando chegar correio de um remetente à sua escolha, marque-o com estrela e envie uma notificação. Introduza o endereço do remetente antes de guardar.",
    tpl_keyword_star_name: "Destacar por palavra-chave",
    tpl_keyword_star_desc:
      "Quando o assunto contiver uma palavra à sua escolha, marque a mensagem com estrela. Introduza a palavra-chave antes de guardar.",
    tpl_auth_failures_name: "Reter e-mails suspeitos",
    tpl_auth_failures_desc:
      "Quando uma mensagem falhar nas verificações SPF, DKIM ou DMARC (um sinal comum de falsificação), mantenha-a fora da caixa de entrada e marque-a como lida.",
    script_title: "Script Sieve",
    script_subtitle:
      "Filtre os novos e-mails com um script Sieve que escreve ou importa.",
    script_card_description:
      "Filtra os novos e-mails com o seu script. Selecione para ver ou editar.",
    script_load_failed:
      "Não foi possível carregar o seu script. Selecione para tentar novamente.",
    script_rule_name: "Script Sieve {{number}}",
    script_turn_on: "Ativar script",
    script_import: "Importar ficheiro",
    script_export: "Exportar",
    script_export_this: "Este script",
    script_export_rules: "Outras regras de e-mail como Sieve",
    script_line: "Linha {{line}}: {{message}}",
    script_effects_title: "O que este script faz",
    script_effect_folders: "Move e-mails para: {{folders}}",
    script_effect_create: "Cria estas pastas ao guardar: {{folders}}",
    script_effect_trash: "Move e-mails rejeitados para o lixo",
    script_effect_read: "Marca e-mails como lidos",
    script_effect_star: "Marca e-mails com estrela",
    script_no_effect:
      "Este script deixa todos os e-mails na caixa de entrada, pelo que não há nada para guardar.",
    script_warning_late_flag:
      "Esta marca surge depois de a mensagem ser arquivada, pelo que não tem efeito.",
    script_warning_unreachable: "Esta parte nunca é executada.",
    script_warning_no_effect: "Esta parte não tem efeito.",
    script_notes_title: "Acerca da filtragem por script",
    script_note_aster:
      "Os scripts filtram os novos e-mails de fora da Aster. As mensagens de outros endereços Aster não são filtradas.",
    script_note_spam:
      "Os e-mails marcados como spam permanecem em Spam, mesmo que o seu script os mova para outra pasta.",
    script_note_other_rules:
      "As suas outras regras de e-mail continuam a ser executadas.",
    script_over_limit:
      "Este script precisa de {{needed}} regras de e-mail e o seu plano tem {{available}} disponíveis. Encurte o script ou atualize o plano.",
    script_out_of_date:
      "Os filtros ativos não correspondem a este script. Para os atualizar, guarde o script.",
    script_unreadable:
      "Não é possível mostrar o texto do seu script, mas os respetivos filtros continuam a funcionar. Para o substituir, introduza um novo script e guarde. Para o remover, selecione Eliminar.",
    script_saved: "Script guardado.",
    script_save_failed: "Não foi possível guardar o script. Tente novamente.",
    script_changed:
      "Este script foi alterado noutro local. Para substituir essa versão pela sua, guarde novamente.",
    script_changed_elsewhere:
      "Este script foi alterado noutro local. Tente novamente.",
    script_too_many_saves:
      "Guardou demasiadas vezes. Aguarde um minuto e tente novamente.",
    script_folder_failed:
      'Não foi possível criar a pasta "{{name}}". Tente novamente.',
    script_deleted: "Script eliminado.",
    script_delete_failed:
      "Não foi possível eliminar o script. Tente novamente.",
    script_delete_title: "Eliminar o script?",
    script_delete_message:
      "Este script deixará de filtrar os novos e-mails. Não é possível anular esta ação.",
    script_import_failed:
      "Não foi possível ler este ficheiro. Escolha um ficheiro de texto que contenha um script Sieve.",
    script_replace_title: "Substituir o script?",
    script_replace_message: "O ficheiro importado substitui o texto no editor.",
    script_replace_confirm: "Substituir",
    script_skipped_title: "Algumas regras não podem ser exportadas",
    script_skipped_message:
      "Estas regras não estarão no ficheiro. Todas as outras estão incluídas.",
    script_skipped_all:
      "Nenhuma das suas regras pode ser exportada como Sieve.",
    script_skipped_off: "{{name}} (desativada)",
    script_skipped_unsupported: "{{name}} (sem equivalente em Sieve)",
    script_folder_suggestion: 'Queria dizer "{{name}}"?',
    script_problem_too_large:
      "O script é demasiado grande. O limite é de 32 KB.",
    script_problem_character: "Esta linha contém um carácter não permitido.",
    script_problem_unexpected: "O texto desta linha não é válido aqui.",
    script_problem_unclosed_text: "Falta uma aspa de fecho ou um ponto.",
    script_problem_unclosed_comment: "Um comentário não foi fechado.",
    script_problem_semicolon: "Falta um ponto e vírgula.",
    script_problem_unclosed_block: "Falta uma chaveta de fecho.",
    script_problem_nesting: "As condições têm demasiados níveis.",
    script_problem_text_length: "O texto é demasiado longo.",
    script_problem_list_length: "A lista tem demasiadas entradas.",
    script_problem_number: "O número não é válido.",
    script_problem_require_first: 'Mova "require" para o início do script.',
    script_problem_extension: 'A extensão "{{name}}" não é suportada.',
    script_problem_not_required:
      'Para usar isto, adicione "{{name}}" a "require" no início do script.',
    script_problem_command: 'O comando "{{name}}" não é suportado.',
    script_problem_test: 'O teste "{{name}}" não é suportado.',
    script_problem_option: 'A opção "{{name}}" não é suportada.',
    script_problem_arguments: '"{{name}}" não está escrito corretamente.',
    script_problem_comparison: 'A comparação "{{name}}" não é suportada.',
    script_problem_header_name: 'O nome de cabeçalho "{{name}}" não é válido.',
    script_problem_address_header:
      'O cabeçalho "{{name}}" não pode ser usado com "address".',
    script_problem_flag: 'A marca "{{name}}" não é suportada.',
    script_problem_wildcards: "O padrão tem demasiados carateres universais.",
    script_problem_folder_missing: 'A pasta "{{name}}" não existe.',
    script_problem_folder_ambiguous:
      'Mais do que uma pasta corresponde a "{{name}}". Mude o nome de uma delas.',
    script_problem_folder_label:
      '"{{name}}" é uma etiqueta. Os scripts só podem mover e-mails para pastas.',
    script_problem_folder_closed:
      'Os scripts não podem mover e-mails para "{{name}}".',
    script_problem_two_folders:
      'A mesma mensagem pode ir para dois locais. Adicione "stop;" depois do primeiro.',
    script_problem_discards_all:
      'Este script rejeita todos os e-mails. Adicione uma condição antes de "discard".',
    script_problem_complex:
      "O script é demasiado complexo. Encurte-o ou use menos condições.",
    script_problem_rule_count: "O script tem demasiadas ações. Encurte-o.",
  },
  badges: {
    title: "Medalhas",
    description: "Toques pessoais que colecionou.",
    active_badge: "Medalha ativa",
    none: "Nenhum",
    show_on_profile: "Mostrar no perfil",
    show_on_profile_description:
      "Mostrar a sua medalha ativa a outros utilizadores do Aster.",
    show_in_signature: "Mostrar na assinatura",
    show_in_signature_description:
      "Incluir a sua medalha ativa nas assinaturas dos e-mails enviados.",
    not_earned: "Ainda não conquistado",
    empty_state: "Ainda não encontrou nenhuma medalha.",
    claim_failed: "Não foi possível guardar esta medalha. Tente novamente.",
    granted_at: "Conquistado em {date}",
  },
  secure_view: {
    preview: "Pré-visualizar",
    preview_attachment: "Pré-visualizar {{name}}",
    download_attachment: "Transferir {{name}}",
    text_preview_truncated:
      "Esta pré-visualização mostra o primeiro 1 MB. Transfira o ficheiro para ver tudo.",
    media_unsupported:
      "O seu navegador não consegue reproduzir este ficheiro. Transfira-o para o abrir.",
    expires_on: "Expira a {{date}}",
    powered_by_prefix: "Enviado com segurança através de",
    title: "Mensagem segura",
    from: "De",
    expires: "Expira",
    expired: "Esta mensagem segura expirou e já não está disponível.",
    password_prompt:
      "Esta mensagem está protegida. Introduza a palavra-passe para a ver.",
    password_label: "Palavra-passe",
    view_button: "Ver mensagem",
    unlocking: "A desbloquear...",
    wrong_password: "Palavra-passe incorreta. Tente novamente.",
    locked: "Demasiadas tentativas. Tente novamente mais tarde.",
    decrypt_failed: "Não foi possível desencriptar esta mensagem.",
    loading: "A carregar...",
    not_found: "Não foi possível encontrar esta mensagem segura.",
    attachments: "Anexos",
    download: "Transferir",
    deleted: "Esta mensagem segura foi eliminada e já não está disponível.",
    reply_label: "Enviar uma resposta",
    reply_placeholder: "Escreva a sua resposta...",
    reply_button: "Enviar resposta",
    reply_sending: "A enviar...",
    reply_sent: "A sua resposta foi enviada.",
    reply_failed: "Não foi possível enviar a sua resposta. Tente novamente.",
    reply_not_encrypted_notice:
      "Esta resposta não está encriptada de ponta a ponta. Não inclua palavras-passe nem outras informações privadas.",
    reply_limit_reached: "Esta mensagem atingiu o limite de respostas.",
    delete_button: "Eliminar mensagem",
    delete_confirm_prompt:
      "Eliminar esta mensagem? Não é possível anular esta ação.",
    delete_confirm_yes: "Eliminar",
    delete_confirm_no: "Cancelar",
    delete_failed: "Não foi possível eliminar esta mensagem. Tente novamente.",
  },
  compose: {},
  shared_mailboxes: {
    tab_label: "Caixas de correio partilhadas",
    create: "Criar",
    created: "Caixa partilhada criada",
    create_failed:
      "Não foi possível criar a caixa partilhada. Tente novamente.",
    create_hint:
      "{{count}}/{{max}} caixas partilhadas. Todas as pessoas com acesso leem e enviam a partir do mesmo endereço.",
    limit_reached: "O seu plano permite até {{max}} caixas partilhadas.",
    address_placeholder: "familia",
    empty_title: "Ainda não há caixas partilhadas",
    empty_desc:
      "Crie um endereço como familia@{{domain}} que toda a sua família pode ler e utilizar para enviar, sem palavra-passe adicional.",
    frozen: "Congelada",
    rotation_needed: "Atualizar acesso",
    rotation_explainer:
      "Alguém perdeu o acesso a esta caixa. Renove as chaves para que os membros removidos deixem de poder abrir novos e-mails.",
    rotate: "Renovar chaves",
    rotated: "Chaves da caixa renovadas",
    rotate_conflict:
      "A lista de membros mudou enquanto renovava as chaves. O Aster atualizou a lista. Tente renovar as chaves novamente.",
    grant_revoked_open_mailbox:
      "Acesso removido. Para concluir a renovação das chaves, abra a caixa de correio.",
    rotated_open_mailbox:
      "Palavra-passe da caixa de correio renovada. Para concluir a renovação das chaves, abra a caixa de correio.",
    revoke_rotation_pending:
      "Acesso removido, mas não foi possível renovar as chaves. Para concluir, toque em Renovar chaves. O membro mantém o acesso até o fazer.",
    created_grant_pending:
      "Caixa criada, mas o Aster não conseguiu configurar o seu acesso. Para a utilizar, abra a linha da caixa e conceda acesso a si próprio.",
    load_failed_retry:
      "Não foi possível carregar as caixas partilhadas. Toque para tentar novamente.",
    open: "Abrir",
    grant_added: "Acesso concedido",
    grant_revoked: "Acesso removido",
    has_access: "Tem acesso",
    give_access: "Dar acesso",
    always_has_access: "Proprietário",
    members_heading: "Quem pode utilizar esta caixa",
    storage_line: "{{used}} de {{total}} utilizados",
    deleted: "Caixa partilhada eliminada",
    delete_confirm_button: "Eliminar caixa",
    delete_confirm_message:
      "Eliminar {{address}}? O endereço deixará de receber e-mails e não poderá ser registado novamente.",
    delete_confirm_title: "Eliminar caixa partilhada",
    access_unavailable: "Esta caixa partilhada já não está disponível",
    member_key_untrusted:
      "A chave de encriptação de um membro mudou ou não foi possível verificá-la, por isso o acesso não foi atualizado. Para continuar, confirme a nova chave com essa pessoa por outro meio, escolha Confiar na nova chave numa conversa com ela e tente novamente.",
    member_key_unconfirmed:
      "Este dispositivo não confirmou a chave de encriptação de um membro, pelo que o acesso dele não foi atualizado. Para continuar, tente novamente, compare a impressão digital com essa pessoa por outro meio e depois escolha Confiar na chave.",
    granter_key_unconfirmed:
      "Esta caixa de correio partilhada não foi aberta porque a chave de encriptação do membro que a partilhou mudou antes de poder ser verificada. Tente novamente e compare a nova impressão digital com essa pessoa por outro meio antes de aceitar.",
    granter_prompt_title: "Aceitar uma caixa de correio partilhada?",
    granter_prompt_message:
      "{{granter}} partilhou {{mailbox}} consigo. Aceite apenas se espera esta caixa de correio desta pessoa.",
    granter_prompt_fingerprint:
      "Impressão digital da chave de encriptação de {{granter}}",
    granter_prompt_scope:
      "Antes de aceitar, compare esta impressão digital com a pessoa por outro meio, por exemplo pessoalmente ou por telefone. Ao aceitar, esta chave pode abrir neste dispositivo as caixas de correio que esta pessoa partilha consigo. Isto não altera a forma como o seu correio para esta pessoa é encriptado.",
    granter_prompt_accept: "Aceitar",
    granter_prompt_decline: "Recusar",
    granter_declined:
      "A caixa de correio partilhada continua fechada. Pode abri-la mais tarde nas Definições.",
    shared_by: "Partilhada por {{email}}",
    awaiting_confirmation: "Revisão pendente",
    granter_changed_title: "A chave de encriptação mudou",
    granter_changed_message:
      "A chave de encriptação de {{granter}}, que partilhou {{mailbox}} consigo, mudou desde que a aceitou. Isto acontece quando a conta é reposta, mas também pode significar que outra pessoa está a tentar abrir esta caixa de correio. Aceite a nova chave apenas depois de a confirmar com essa pessoa por outro meio.",
    granter_previous_fingerprint: "Impressão digital anterior",
    granter_new_fingerprint: "Nova impressão digital",
    granter_changed_accept: "Aceitar nova chave",
    granter_address_warning:
      "Este endereço contém caracteres ocultos ou invulgares. Não são mostrados aqui, por isso verifique o endereço com cuidado antes de aceitar.",
    granter_access_unverified:
      "Não foi possível verificar esta caixa de correio partilhada neste dispositivo, por isso continua fechada. Tente novamente mais tarde ou peça ao membro que a partilhou para a partilhar de novo.",
    access_unverified_tag: "Não verificada",
    unknown_member_access:
      "Alguém que não é membro ativo do seu plano familiar tem acesso a esta caixa de correio, por isso as chaves não foram renovadas. Contacte o suporte da Aster.",
    renew_confirm_message:
      "Você e as pessoas indicadas aqui recebem as novas chaves de {{address}}. Para excluir alguém, cancele e remova primeiro o acesso dessa pessoa.",
  },
  found_us: {
    banner_message:
      "Como conheceu o Aster Mail? É só uma pergunta e é opcional.",
    banner_answer: "Responder",
    banner_dismiss: "Ignorar",
    remind_later: "Lembrar-me na próxima semana",
    dont_ask: "Não perguntar novamente",
    modal_title: "Como conheceu o Aster Mail?",
    modal_subtitle:
      "Escolha a opção que melhor se aplica. Saber o que o trouxe até aqui ajuda uma equipa pequena a chegar a mais pessoas que se preocupam com a privacidade.",
    source_reddit: "Reddit",
    source_youtube: "Um vídeo ou criador do YouTube",
    source_friend: "Um amigo, familiar ou colega de trabalho",
    source_invite_link: "Um link de convite que alguém lhe enviou",
    source_search_engine: "Uma pesquisa na web",
    source_comparison_site: "Um site que compara serviços de email",
    source_privacy_directory: "Um guia ou diretório de privacidade",
    source_article: "Um artigo, blogue ou newsletter",
    source_app_store: "Google Play, App Store ou F-Droid",
    source_github: "GitHub",
    source_social_media: "Mastodon, Bluesky, X ou outra rede social",
    source_short_video: "Um vídeo curto no TikTok ou Instagram",
    source_forum: "Um fórum, servidor de Discord ou conversa de grupo",
    source_ai_assistant: "Um assistente de IA ou chatbot",
    source_other: "Noutro sítio",
    other_label: "Onde conheceu o Aster Mail?",
    other_placeholder: "Por exemplo, um podcast",
    char_count: "{{used}} de {{max}}",
    pick_one_error:
      "Escolha uma opção para enviar a resposta, ou selecione Ignorar.",
    other_required_error: "Diga-nos onde o conheceu, ou escolha outra opção.",
    privacy_note:
      "A sua resposta é guardada à parte, sem ligação à sua conta ou ao seu endereço, por isso não pode ser associada a si.",
    skip: "Ignorar",
    send: "Enviar",
    thanks: "Obrigado por nos dizer.",
    send_failed:
      "Não foi possível enviar a resposta. Tente novamente daqui a pouco.",
  },
  review_prompt: {
    banner_message:
      "Pode avaliar o Aster Mail no Trustpilot. As avaliações são públicas e esta mensagem aparece apenas uma vez.",
    banner_open: "Abrir o Trustpilot",
    banner_dismiss: "Não, obrigado",
    opens_in_new_tab: "Abre o Trustpilot num novo separador",
  },
  survey: {
    banner_message:
      "Responda a um inquérito único para ajudar a melhorar o Aster. Demora cerca de um minuto, e as suas respostas permanecem privadas e nunca são partilhadas.",
    banner_take: "Responder ao inquérito",
    banner_dismiss: "Ignorar",
    remind_tomorrow: "Lembrar-me amanhã",
    dismiss_forever: "Não voltar a perguntar",
    modal_title: "Inquérito do Aster Mail",
    modal_subtitle:
      "Apenas uma vez, cerca de um minuto. As perguntas abertas são opcionais.",
    q_source: "Onde ouviu falar do Aster Mail pela primeira vez?",
    source_reddit: "Reddit",
    source_youtube: "YouTube ou um criador de conteúdo",
    source_tiktok_instagram: "TikTok ou Instagram",
    source_friend: "Um amigo ou boca a boca",
    source_twitter: "X / Twitter",
    source_privacy_directory:
      "Um diretório de privacidade (Privacy Guides, PRISM Break, awesome-privacy)",
    source_search_engine: "Motor de pesquisa",
    q_signup_reason: "O que procurava principalmente quando se registou?",
    signup_e2ee: "Encriptação de ponta a ponta",
    signup_leave_big_tech: "Sair das Big Techs",
    signup_open_source: "Código aberto",
    signup_specific_feature: "Uma funcionalidade específica",
    signup_price: "Preço",
    signup_curiosity: "Curiosidade",
    q_stood_out: "O que mais se destacou no Aster em relação às outras opções?",
    stood_openpgp: "OpenPGP padrão, as chaves funcionam em qualquer lugar",
    stood_post_quantum: "Encriptação pós-quântica",
    stood_open_source: "Código aberto (AGPL)",
    stood_germany: "Alojado na Alemanha",
    stood_price: "Preço",
    stood_ui: "A interface / personalização",
    q_upgrade_blocker: "O que o impede de subscrever um plano pago?",
    q_upgrade_trigger: "O que o levou finalmente a subscrever um plano pago?",
    trigger_storage: "Fiquei sem armazenamento",
    trigger_feature: "Queria uma funcionalidade específica",
    trigger_support_mission: "Apoiar a missão / o projeto",
    trigger_switched_fully: "Deixei totalmente outro fornecedor",
    q_plan_reason: "Porque escolheu o plano {{plan}}?",
    q_cancel_reason: "O que o faria cancelar o seu plano?",
    q_hesitation: "Qual foi a sua maior hesitação antes de comprar um plano?",
    hesitation_price: "O preço",
    hesitation_trust: "Ainda não tinha a certeza se podia confiar",
    hesitation_missing_feature: "Uma funcionalidade em falta",
    hesitation_longevity: "Não sabia se o Aster iria durar",
    hesitation_none: "Nenhuma hesitação real",
    option_other: "Outro",
    other_placeholder: "Conte-nos mais",
    open_placeholder: "A sua resposta",
    optional_label: "opcional",
    required_error: "Responda a esta pergunta.",
    submit: "Enviar",
    submit_failed: "Não foi possível enviar o inquérito. Tente novamente.",
    submitted_thanks:
      "Obrigado. O seu feedback ajuda a melhorar o Aster Mail, e lemos todas as respostas.",
  },
  calendar: {
    change_not_saved: "Esta alteração não foi guardada.",
    panel_open_calendar: "Abrir Calendário",
    panel_load_failed: "Não foi possível carregar o seu calendário.",
    panel_try_again: "Tentar novamente",
    panel_signed_out: "Para ver o seu calendário, inicie sessão.",
    panel_keys_loading:
      "O seu calendário aparece quando a sua conta terminar de desbloquear.",
    panel_locked: "Para ver o seu calendário, desbloqueie o Aster Mail.",
    panel_no_calendars:
      "Ainda não tem calendários. Para criar um, abra o Aster Calendar.",
    panel_no_calendars_title: "Ainda sem calendários",
    panel_no_calendars_hint:
      "Para ver a sua agenda aqui, crie um calendário no Aster Calendar.",
    panel_unavailable: "O Aster Calendar não está disponível neste momento.",
    panel_refresh_failed:
      "Não foi possível atualizar o seu calendário. Está a ver eventos guardados.",
    panel_up_next: "A seguir",
    panel_up_next_now: "Agora",
    panel_up_next_in_minutes: "Daqui a {count} min",
    panel_up_next_empty: "Nenhum evento nos próximos 7 dias",
    panel_no_events: "Nenhum evento",
    panel_previous_month: "Mês anterior",
    panel_next_month: "Mês seguinte",
    panel_open_event: "Abrir no Calendário",
    panel_previous_day: "Dia anterior",
    panel_next_day: "Dia seguinte",
    panel_show_month: "Mostrar mês",
    panel_hide_month: "Ocultar mês",
    panel_empty_day:
      "Nada agendado. Para adicionar um evento, clique numa hora.",
    panel_upcoming: "Próximos",
    birthday_title: "Aniversário de {{name}}",
    panel_save_failed: "Não foi possível guardar o evento. Tente novamente.",
    panel_show_less: "Mostrar menos",
    panel_timeline_hint:
      "Cronologia do dia. Para adicionar um evento, clique numa hora ou arraste.",
    invite_yes: "Sim",
    invite_maybe: "Talvez",
    invite_no: "Não",
    invite_status_going: "Vai",
    invite_status_maybe: "Talvez vá",
    invite_status_declined: "Não vai",
    invite_change_response: "Alterar",
    invite_added_toast: "Adicionado ao seu calendário",
    invite_declined_toast: "Recusou este convite",
    invite_save_failed: "Não foi possível guardar no seu calendário",
    invite_saved_locally: "Guardado no seu calendário encriptado",
    calendar: "Calendário",
    month: "Mês",
    week: "Semana",
    day: "Dia",
    agenda: "Agenda",
    today: "Hoje",
    previous_period: "Anterior",
    next_period: "Seguinte",
    search_events: "Pesquisar eventos",
    only_you_can_read_calendar:
      "O seu calendário só pode ser lido por si. Os eventos são encriptados no seu dispositivo antes de saírem dele.",
    all_day: "Todo o dia",
    more_events: "+{{count}} mais",
    no_upcoming_events: "Sem eventos",
    no_upcoming_events_hint: "Os eventos que criar aparecem aqui.",
    new_event: "Novo evento",
    edit_event: "Editar evento",
    delete_event: "Eliminar evento",
    delete_event_confirmation:
      "Eliminar «{{title}}»? Não é possível anular esta ação.",
    event_title: "Título",
    event_title_placeholder: "Adicione um título",
    starts: "Começa",
    ends: "Termina",
    location: "Localização",
    location_placeholder: "Adicione uma localização",
    description: "Descrição",
    description_placeholder: "Adicione notas",
    reminder: "Lembrete",
    reminder_none: "Sem lembrete",
    reminder_at_start: "À hora de início",
    reminder_minutes_before: "{{count}} minutos antes",
    title_required: "Adicione um título para este evento",
    invalid_dates: "Introduza uma hora de início e de fim válidas",
    end_before_start: "A hora de fim é anterior à de início",
    weekday_sun: "Dom",
    weekday_mon: "Seg",
    weekday_tue: "Ter",
    weekday_wed: "Qua",
    weekday_thu: "Qui",
    weekday_fri: "Sex",
    weekday_sat: "Sáb",
    calendar_navigation: "Navegação do calendário",
    aster_calendar: "Aster Calendar",
    back_to_mail: "Voltar ao Mail",
    my_calendars: "Os meus calendários",
    attendee_accepted: "Vai participar",
    attendee_declined: "Recusou",
    attendee_pending: "Aguardando resposta",
    attendee_tentative: "Talvez",
    invite_body_canceled: "{{organizer}} cancelou {{title}}.",
    invite_body_footer:
      "Para responder a partir de outra app de calendário, abra o ficheiro invite.ics anexado.",
    invite_body_intro: "{{organizer}} convida-o para {{title}}.",
    invite_body_organizer: "Organizador: {{organizer}}",
    invite_body_reply: "{{name}} respondeu {{response}} a {{title}}.",
    invite_body_updated: "{{organizer}} atualizou {{title}}.",
    invite_body_when: "Quando: {{when}}",
    invite_body_where: "Onde: {{where}}",
    invite_canceled_subject: "Cancelado: {{title}} @ {{range}}",
    invite_card_add: "Adicionar ao calendário",
    invite_card_cancel: "Evento cancelado",
    invite_card_canceled_chip: "Cancelado",
    invite_card_mark_canceled: "Marcar como cancelado",
    invite_card_guests: "Convidados",
    invite_card_in_calendar: "No seu calendário",
    invite_card_loading: "A ler o convite...",
    invite_card_organizer_label: "Organizador: {{name}}",
    invite_card_organizer_self: "Você organiza este evento.",
    invite_card_remove_canceled: "Remover evento cancelado",
    invite_card_removed_toast: "Evento removido do seu calendário.",
    invite_card_reply: "Resposta ao seu convite",
    invite_card_reply_no_event: "Este evento não está no seu calendário.",
    invite_card_reply_recorded: "Esta resposta já está no seu evento.",
    invite_card_reply_unchanged: "Esta resposta não alterou o seu evento.",
    invite_card_reply_unmatched:
      "Esta resposta não é de um convidado deste evento, por isso o seu evento não foi alterado.",
    invite_card_request: "Convite",
    invite_card_unverified_sender:
      "O Aster não consegue confirmar que este convite veio de {{email}}. Antes de o adicionar ao seu calendário ou abrir as ligações, confirme que confia no remetente.",
    invite_card_update: "Convite atualizado",
    invite_card_update_unmatched:
      "Esta mensagem não é do organizador deste evento, por isso o seu evento não foi alterado.",
    invite_card_you: "Você",
    invite_card_reply_sent: "A sua resposta foi enviada ao organizador.",
    invite_reply_subject: "{{response}}: {{title}} @ {{range}}",
    invite_subject: "Convite: {{title}} @ {{range}}",
    invite_updated_subject: "Convite atualizado: {{title}} @ {{range}}",
    invite_your_response: "A sua resposta",
    untitled_event: "(Sem título)",
    invite_card_join: "Entrar na reunião",
    invite_card_calendar_failed:
      "A sua resposta foi enviada, mas o Aster não conseguiu adicionar este evento ao seu calendário.",
    invite_card_reply_send_failed:
      "Não foi possível enviar a sua resposta. Tente novamente.",
    invite_card_reply_address_unavailable:
      "O Aster não enviou a sua resposta porque o endereço que recebeu este convite não pode enviar emails. Para responder, volte a ativar esse endereço.",
    invite_card_organizer_mismatch:
      "{{sender}} enviou este convite, mas indica {{organizer}} como organizador. Se não estava à espera disso, confirme com o organizador antes de responder.",
    invite_card_reply_confirm:
      "A sua resposta será enviada para {{organizer}} e não para o remetente, {{sender}}. Envie-a apenas se confiar neste organizador.",
    invite_card_reply_from: "Responde a partir de {{address}}.",
    invite_card_reply_from_confirm:
      "O Aster não consegue identificar qual dos seus endereços recebeu este convite. {{organizer}} verá que a sua resposta vem de {{address}}.",
    invite_card_reply_confirm_send: "Enviar resposta",
  },
  settings_search: {
    two_factor: "2FA",
    account_recovery: "Recuperação da conta",
    actions: "Ações",
    active_sessions: "Sessões ativas",
    add_ons: "Complementos",
    advanced: "Avançado",
    allowlist: "Lista de permissões",
    animations: "Animações",
    app_lock: "Bloqueio da aplicação",
    auto_archive: "Arquivamento automático",
    auto_forward: "Reencaminhamento automático",
    auto_label: "Etiqueta automática",
    auto_clean: "Limpeza automática",
    auto_logout: "Terminar sessão automaticamente",
    auto_update: "Atualização automática",
    badge: "Medalha",
    badge_count: "Indicador de não lidos",
    block: "Bloquear",
    bug_report: "Relatório de erro",
    build_info: "Informações da versão",
    changelog: "Novidades",
    checkup: "Verificação",
    children: "Crianças",
    code: "Código",
    composing_and_replies: "Composição e respostas",
    configuration: "Configuração",
    confirmations: "Confirmações",
    connect_apple_mail: "Ligar o Apple Mail",
    contact_support: "Contactar o suporte",
    content_protection: "Proteção do conteúdo",
    control: "Controlo",
    create: "Criar",
    create_ghost_alias: "Criar um alias fantasma",
    credits: "Créditos",
    crypto: "Cripto",
    custom: "Personalizado",
    custom_domain: "Domínio próprio",
    dns_records: "Registos DNS",
    danger_zone: "Zona de risco",
    dark_mode: "Modo escuro",
    desktop: "Computador",
    device: "Dispositivo",
    directories: "Diretórios",
    display: "Exibição",
    domains: "Domínios",
    download: "Transferir",
    duration: "Duração",
    duress_pin: "PIN de coação",
    edit: "Editar",
    email: "E-mail",
    email_forwarding: "Reencaminhamento de e-mail",
    email_summary: "Resumo por e-mail",
    events: "Eventos",
    export: "Exportar",
    external_accounts: "Contas externas",
    features: "Funcionalidades",
    format: "Formato",
    forward: "Reencaminhar",
    generate: "Gerar",
    ghost_aliases: "Aliases fantasma",
    gmail: "Gmail",
    hardware_keys: "Chaves de segurança",
    imap: "IMAP",
    invite: "Convidar",
    invoices: "Faturas",
    key_rotation: "Rotação de chaves",
    keyboard: "Teclado",
    keyboard_shortcuts: "Atalhos de teclado",
    keys: "Chaves",
    language: "Idioma",
    language_and_format: "Idioma e formato",
    layout: "Esquema",
    links: "Links",
    logs: "Registos",
    manage: "Gerir",
    members: "Membros",
    motion_and_layout: "Movimento e esquema",
    navigation_panel: "Painel de navegação",
    notification_sound: "Som das notificações",
    outlook: "Outlook",
    passkeys: "Chaves de acesso",
    password: "Palavra-passe",
    password_protected_folders: "Pastas protegidas por palavra-passe",
    payment: "Pagamento",
    payment_method: "Método de pagamento",
    performance: "Desempenho",
    plan: "Plano",
    position: "Posição",
    profile: "Perfil",
    proton: "Proton",
    push: "Push",
    quiet_hours: "Horas de silêncio",
    reading: "Leitura",
    reading_and_conversations: "Leitura e conversas",
    reading_pane: "Painel de leitura",
    recovery: "Recuperação",
    referral_code: "Código de recomendação",
    rename_hardware_key: "Renomear a chave de segurança",
    revoke_smtp_token: "Revogar o token SMTP",
    revoke_device: "Revogar o dispositivo",
    smtp_settings: "Definições de SMTP",
    security: "Segurança",
    sending: "Envio",
    session: "Sessão",
    sessions: "Sessões",
    settings: "Definições",
    setup: "Configuração inicial",
    sound: "Som",
    spam: "Spam",
    stats: "Estatísticas",
    storage: "Armazenamento",
    storage_add_on: "Complemento de armazenamento",
    subscriptions: "Subscrições",
    support: "Suporte",
    swipe: "Deslizar",
    test: "Teste",
    text: "Texto",
    theme: "Tema",
    threading: "Conversas",
    tokens: "Tokens",
    tracking_protection: "Proteção contra rastreamento",
    translation: "Tradução",
    undo_send: "Desfazer o envio",
    vacation_reply: "Resposta de férias",
    vanguard: "Vanguard",
    vision: "Visão",
  },
  guard: {
    step_up_title: "Confirme a sua identidade",
    step_up_description:
      "Para alterar as definições do Guard, introduza a sua palavra-passe.",
    step_up_confirm: "Continuar",
    step_up_use_passkey: "Usar uma chave de acesso",
    sign_in_waiting_title: "Aprove este início de sessão",
    sign_in_waiting_description:
      "Abra o Aster Mail num dispositivo com sessão já iniciada e aprove este pedido.",
    sign_in_number_label: "O seu número",
    sign_in_match_number:
      "Quando o outro dispositivo pedir, introduza este número para aprovar.",
    sign_in_starting: "A iniciar o pedido…",
    sign_in_completing:
      "O seu início de sessão foi aprovado e o Aster está a iniciar a sua sessão…",
    sign_in_paused:
      "Houve demasiadas tentativas, por isso o pedido está em pausa. Continua dentro de momentos.",
    sign_in_denied:
      "Este início de sessão foi recusado no seu outro dispositivo.",
    sign_in_expired:
      "Inicie sessão novamente para enviar um novo pedido aos seus dispositivos.",
    sign_in_error:
      "O Aster não conseguiu concluir este pedido. Para tentar novamente, inicie sessão outra vez.",
    sign_in_denied_title: "Início de sessão recusado",
    sign_in_expired_title: "O pedido expirou",
    sign_in_error_title: "O início de sessão não foi concluído",
    sign_in_use_code: "Usar um código do Guard",
    sign_in_code_label: "Código do Guard",
    sign_in_code_hint:
      "No outro dispositivo, abra Definições > Guard para ver um código de 5 caracteres.",
    sign_in_code_submit: "Continuar",
    sign_in_code_wrong:
      "Esse código não funcionou. Verifique o outro dispositivo e tente novamente.",
    sign_in_use_rescue: "Usar o código de resgate",
    sign_in_rescue_label: "Código de resgate",
    sign_in_rescue_hint:
      "Introduza o código de resgate completo, com os cinco grupos juntos. A sua conta abre após uma espera de 72 horas, e os seus dispositivos podem impedi-lo.",
    sign_in_rescue_submit: "Iniciar resgate",
    sign_in_rescue_invalid:
      "Esse código de resgate não funcionou. Verifique-o e tente novamente.",
    sign_in_rescue_incomplete:
      "Isso é apenas uma parte do seu código de resgate. É um único código de 25 caracteres, por isso introduza os cinco grupos juntos.",
    sign_in_rescue_not_allowed:
      "Não é possível iniciar um resgate a partir deste início de sessão. Volte, inicie sessão com a sua palavra-passe e tente novamente.",
    sign_in_rescue_paused:
      "Demasiadas tentativas. Aguarde 15 minutos e introduza novamente o seu código de resgate.",
    sign_in_rescue_in_progress:
      "Já existe um resgate em curso para esta conta. Consulte o seu e-mail para saber quando termina.",
    sign_in_rescue_failed:
      "Não foi possível iniciar o resgate. Verifique a sua ligação e tente novamente.",
    sign_in_rescue_only:
      "Nenhum dos seus dispositivos pode aprovar este início de sessão, por isso introduza o seu código de resgate para voltar a entrar.",
    sign_in_code_or_rescue:
      "Nenhum dos seus dispositivos pode aprovar este início de sessão. Introduza um código do Aster Guard de um dos seus dispositivos ou use o seu código de resgate.",
    sign_in_no_approver_title: "Confirme a sua identidade",
    setup_on_phone:
      "Para ativar o Aster Guard, abra a aplicação Aster Mail no seu telemóvel e aceda a Definições > Aster Guard. Depois disso, o telemóvel aprova novos inícios de sessão.",
    setup_on_phone_done: "OK",
    error_setup_on_phone:
      "Para ativar o Aster Guard, abra a aplicação Aster Mail no seu telemóvel e aceda a Definições > Aster Guard. Não é possível ativá-lo aqui.",
    error_phone_device_required:
      "Para ativar esta definição, adicione primeiro o seu telemóvel ao Aster Guard na aplicação Aster Mail.",
    error_no_approver:
      "Nenhum dos seus dispositivos do Aster Guard pode aprovar isto. Termine sessão, inicie sessão novamente e use o seu código de resgate.",
    sign_in_no_method:
      "Nenhum dispositivo pode aprovar este início de sessão e a sua conta não tem código de resgate. Para voltar a entrar, redefina a palavra-passe com a sua chave de recuperação.",
    sign_in_on_hold:
      "O início de sessão está em pausa nesta conta porque vários pedidos ficaram sem resposta. Tente novamente dentro de cerca de uma hora.",
    sign_in_rescue_started:
      "Resgate iniciado. Pode iniciar sessão depois de {{date}}. Até lá, qualquer dispositivo com sessão iniciada pode pará-lo.",
    sign_in_back: "Voltar ao início de sessão",
    link_device_needs_approver:
      "O Guard está ativo nesta conta, por isso um dispositivo com Guard tem de aprovar os novos dispositivos. Abra o Aster num dispositivo configurado com o Guard e tente novamente.",
    link_device_keys_changed:
      "As chaves do dispositivo mudaram durante a ligação. Recomece com um código novo.",
    link_device_replace_old:
      "Este dispositivo já está associado à sua conta com chaves antigas. Para o associar novamente, revogue primeiro a associação antiga.",
    link_device_replace_button: "Revogar a associação antiga e continuar",
    link_device_replace_failed:
      "Não foi possível revogar a associação antiga. Revogue-a em Definições > Privacidade e segurança > Dispositivos confiáveis e tente novamente.",
    link_device_replace_held:
      "O Aster Guard está a reter a remoção da associação antiga para proteger a sua conta. Quando a retenção terminar, associe este dispositivo novamente.",
    link_device_not_allowed:
      "Este dispositivo já está associado à sua conta com chaves antigas. Revogue-o em Definições > Privacidade e segurança > Dispositivos confiáveis e associe-o novamente.",
    mail_app_activates_at:
      "A sua conta aprovou este dispositivo. Fica ativo a {{date}} e inicia sessão nessa altura. Mantenha o Aster aberto.",
    mail_app_activation_title: "A aguardar a ativação deste dispositivo",
    approve_title: "É você a iniciar sessão?",
    approve_description:
      "Um novo dispositivo está a tentar iniciar sessão na sua conta. Aprove-o apenas se foi você que iniciou esta sessão.",
    approve_device_label: "Dispositivo",
    approve_location_label: "Localização",
    approve_time_label: "Hora",
    approve_device: "{{browser}} em {{os}}",
    approve_unknown_device: "Dispositivo desconhecido",
    approve_device_named: "Nome: «{{name}}»",
    approve_number_label: "Introduza o número apresentado no novo dispositivo",
    approve_confirm: "Aprovar",
    approve_deny: "Recusar",
    approve_wrong_number:
      "Esse número não corresponde. Verifique o novo dispositivo e tente novamente.",
    approve_request_ended:
      "Este pedido de início de sessão terminou. Para iniciar sessão, recomece no novo dispositivo.",
    approve_number_rejected:
      "Esse número não corresponde, por isso o Guard recusou este início de sessão. Para iniciar sessão, recomece no novo dispositivo.",
    approve_unlock_first:
      "Para aprovar, desbloqueie primeiro o Aster neste dispositivo.",
    approve_keys_changed:
      "As chaves do novo dispositivo mudaram, por isso o Aster não o pode aprovar. Inicie uma nova sessão nesse dispositivo.",
    approve_error:
      "O Aster não conseguiu enviar a sua resposta. Tente novamente.",
    approve_approved: "Novo dispositivo aprovado",
    approve_denied: "Início de sessão recusado",
    push_sign_in:
      "Um novo dispositivo quer iniciar sessão na sua conta. Abra o Aster Mail para o rever.",
    push_activity:
      "A sua conta tem nova atividade do Aster Guard. Abra o Aster Mail para a rever.",
    push_ended: "Um pedido de início de sessão na sua conta terminou.",
    switch_account_title: "Pedido de início de sessão para outra conta",
    switch_account_message:
      "Há um pedido de início de sessão pendente para {{email}}. Mude para essa conta para o rever.",
    switch_account_confirm: "Mudar de conta",
    link_device_step_up_failed:
      "O Aster Guard não conseguiu confirmar a sua identidade para esta aprovação. Tente novamente.",
    code_title: "Código do Guard",
    code_description:
      "Se um novo dispositivo pedir um código do Guard, escreva este código nesse dispositivo. Muda a cada 30 segundos.",
    code_copy: "Copiar",
    code_copied: "Código do Guard copiado",
    code_unavailable:
      "Este dispositivo não tem um código do Guard. Para mostrar um aqui, aprove este dispositivo a partir de outro que já tenha o Aster Guard.",
    code_seconds_left: "Muda em {{seconds}} s",
    setup_step_counter: "Passo {{step}} de 3",
    setup_choose_title: "Escolha as suas proteções",
    setup_choose_description:
      "O Aster Guard confirma com um dispositivo de confiança antes de as alterações importantes à conta entrarem em vigor. Pode alterar estas definições mais tarde.",
    setup_new_device_approval: "Aprovar novos dispositivos",
    setup_new_device_approval_description:
      "Um novo dispositivo só pode iniciar sessão depois de o aprovar num dispositivo que já usa.",
    setup_approve_mail_apps: "Aprovar apps de correio",
    setup_approve_mail_apps_description:
      "As novas ligações Bridge e os tokens SMTP só funcionam depois de os aprovar.",
    setup_hold_changes: "Reter alterações sensíveis",
    setup_hold_changes_description:
      "As alterações sensíveis aguardam antes de serem aplicadas, para que tenha tempo de cancelar qualquer alteração que não tenha feito.",
    setup_scope_forwarding: "Reencaminhamento e regras de correio",
    setup_scope_recovery_password: "Opções de recuperação e palavra-passe",
    setup_scope_security_export:
      "Definições de segurança e exportações de dados",
    setup_recovery_wait: "Adicionar uma espera à recuperação da conta",
    setup_recovery_wait_description:
      "A recuperação da conta aguarda 72 horas, e os seus dispositivos aprovados podem pará-la.",
    setup_rescue_title: "Guarde o seu código de resgate",
    setup_rescue_description:
      "Se perder todos os dispositivos aprovados, pode usar este código para desativar o Aster Guard após uma espera de 72 horas. Guarde-o num local seguro, porque o Aster não o pode mostrar novamente.",
    setup_rescue_copied: "Código de resgate copiado",
    setup_rescue_file_heading: "Código de resgate do Aster Guard",
    setup_rescue_one_code:
      "Este é um único código, não cinco códigos separados. Quando o utilizar, introduza todos os 25 caracteres.",
    setup_rescue_saved: "Guardei o meu código de resgate num local seguro",
    setup_rescue_confirm_label:
      "Para confirmar que o guardou, introduza os últimos 5 caracteres do seu código de resgate",
    setup_confirm_title: "Ativar o Aster Guard",
    setup_confirm_description:
      "Para terminar, confirme a sua identidade. Este dispositivo torna-se o seu primeiro dispositivo aprovado.",
    setup_confirm_button: "Ativar",
    setup_already_on: "O Aster Guard já está ativo nesta conta.",
    setup_error: "Não foi possível ativar o Aster Guard. Tente novamente.",
    setup_wrong_credentials:
      "A palavra-passe ou o código está incorreto. Tente novamente.",
    setup_code_used:
      "Esse código já foi utilizado. Aguarde por um novo código e tente novamente.",
    setup_locked:
      "Demasiadas tentativas. Aguarde alguns minutos e tente novamente.",
    setup_done_title: "O Aster Guard está ativo",
    setup_done_description:
      "Quando iniciar sessão num novo dispositivo, aprove-o aqui ou introduza o código do Guard abaixo.",
    section_title: "Aster Guard",
    section_description:
      "Aprove novos dispositivos e retenha alterações sensíveis a partir de um dispositivo de confiança.",
    section_set_up: "Configurar",
    section_off: "Desativado",
    section_on: "Ativado",
    switches_error:
      "O Aster não conseguiu alterar as definições do Guard. Tente novamente.",
    switches_joined: "Este navegador já pode aprovar inícios de sessão.",
    switches_paused_until:
      "Os pedidos de aprovação estão em pausa até {{time}} devido a pedidos recusados repetidamente.",
    switches_recovery_wait_pending:
      "A espera de recuperação começa a proteger a recuperação da conta quando o período de espera terminar.",
    switches_no_rescue_code:
      "A sua conta não tem código de resgate. Sem ele, não conseguirá voltar a entrar se perder todos os dispositivos que aprovam.",
    switches_single_approver:
      "Apenas um dispositivo pode aprovar inícios de sessão. Se o perder, precisará do código de resgate para voltar a entrar. Para manter o acesso à sua conta, adicione um segundo dispositivo que aprove e guarde o código de resgate num local seguro.",
    rescue_row_title: "Código de resgate",
    rescue_row_body:
      "Crie um novo código se perdeu o seu ou acha que outra pessoa o viu.",
    rescue_rotate_button: "Criar novo código",
    rescue_rotate_title: "Criar um novo código de resgate",
    rescue_rotate_description:
      "Quando o novo código entrar em vigor, o código antigo deixa de funcionar. Guarde o novo código num local seguro, porque o Aster não o pode mostrar novamente.",
    rescue_rotate_confirm: "Usar este código",
    rescue_rotate_applied: "O seu novo código de resgate está ativo.",
    rescue_rotate_held:
      "O seu novo código de resgate entra em vigor às {{time}}.",
    rescue_rotate_error:
      "Não foi possível criar um novo código de resgate. Tente novamente.",
    switches_not_an_approver:
      "Este navegador não pode aprovar inícios de sessão nem alterar o Guard. Adicione-o como dispositivo de aprovação para fazer alterações aqui.",
    switches_locked_reason:
      "Apenas um dispositivo de aprovação pode alterar isto.",
    section_info_title: "Acerca do Aster Guard",
    section_info_description:
      "O Aster Guard pede a um dispositivo de confiança que aprove cada novo início de sessão e retém as alterações de risco para que as possa travar. Só um dispositivo que aprova inícios de sessão pode alterar estas definições. Se os interruptores estiverem esbatidos, este navegador ainda não é um dispositivo de aprovação, por isso adicione-o a partir de um dispositivo de confiança.",
    switches_add_this_browser: "Adicionar este navegador",
    switches_join_waiting:
      "Num dispositivo que já aprova inícios de sessão, introduza este número:",
    switches_join_failed: "Este navegador não foi adicionado. Tente novamente.",
    switches_turning_off_at: "Desativa às {{time}}",
    devices_title: "Dispositivos de aprovação",
    devices_this_device: "Este dispositivo",
    devices_added_at: "Adicionado {{time}}",
    devices_remove: "Remover",
    devices_remove_title: "Remover este dispositivo?",
    devices_remove_this_device:
      "Este dispositivo deixa de aprovar inícios de sessão e já não pode alterar as definições do Guard.",
    devices_remove_held: "Este dispositivo será removido às {{time}}.",
    devices_remove_error:
      "O Aster não conseguiu remover o dispositivo. Tente novamente.",
    devices_removed: "Dispositivo removido",
    held_title: "A aguardar confirmação",
    held_applies_at: "Entra em vigor {{time}} ({{left}})",
    held_skip: "Confirmar agora",
    held_cancelled: "A alteração foi cancelada.",
    held_skipped: "A alteração foi aplicada.",
    held_error:
      "O Aster não conseguiu atualizar esta alteração. Tente novamente.",
    held_already_ended:
      "Esta alteração já terminou, por isso não havia nada para cancelar.",
    held_stale:
      "O Aster não conseguiu aplicar esta alteração porque a sua conta mudou depois do pedido.",
    held_toast: "Em espera até {{time}}",
    held_toast_confirm:
      "Confirme esta alteração neste dispositivo para a aplicar agora. Caso contrário, é aplicada em {{time}}.",
    held_view: "Ver",
    held_kind_forwarding_change: "Alteração de reencaminhamento",
    held_kind_mail_rule_change: "Alteração de regra de correio",
    held_kind_mail_app_activation: "Nova app de correio",
    held_kind_guard_device_remove: "Remoção de dispositivo de aprovação",
    held_kind_recovery_email_change: "Alteração do email de recuperação",
    held_kind_recovery_phone_change: "Alteração do telefone de recuperação",
    held_kind_password_change: "Alteração da palavra-passe",
    held_kind_second_factor_off: "Autenticação de dois fatores desativada",
    held_kind_data_export: "Exportação de dados",
    held_kind_pgp_export: "Exportação de chave PGP",
    held_kind_guard_switches_off: "Proteção do Guard desativada",
    held_kind_account_recovery: "Recuperação da conta",
    held_kind_rescue: "Resgate do Guard",
    held_kind_rescue_code_rotation: "Novo código de resgate",
    held_kind_unknown: "Alteração da conta",
    not_me: "Não fui eu",
    panic_title: "Proteja a sua conta",
    panic_description:
      "O Guard termina todas as sessões e dispositivos que não foram aprovados antes deste, remove dispositivos de aprovação mais recentes, cancela alterações retidas e pausa os pedidos de início de sessão durante uma hora.",
    panic_confirm: "Proteger conta",
    panic_done_title: "A sua conta está protegida",
    panic_done_info_title: "O que aconteceu",
    panic_done_info_description:
      "Indicou ao Aster Guard que outra pessoa pode estar a usar a sua conta. Para a bloquear, o Guard terminou cada sessão não aprovada antes deste dispositivo, removeu os aprovadores adicionados depois dele e cancelou cada alteração em espera. Os seus e-mails, contactos e definições mantêm-se. Agora altere a palavra-passe, porque quem entrou pode conhecê-la.",
    panic_done_description: "O Guard protegeu a sua conta, e eis o que mudou.",
    panic_signed_out_sessions: "Sessões terminadas: {{count}}",
    panic_removed_devices: "Dispositivos removidos: {{count}}",
    panic_cancelled_changes: "Alterações canceladas: {{count}}",
    panic_change_password: "Alterar palavra-passe",
    panic_password_later:
      "Para alterar a palavra-passe, use um dispositivo que aprova há pelo menos 7 dias.",
    panic_error: "O Aster não conseguiu proteger a sua conta. Tente novamente.",
    panic_needs_approver:
      "Para usar isto, abra o Aster Mail num dos seus dispositivos de aprovação.",
    recovery_held_title: "A recuperação está retida",
    recovery_held_body:
      "O Guard retém a recuperação da conta durante 72 horas. A nova palavra-passe entra em vigor {{time}}, a menos que um dispositivo de aprovação a pare.",
    rescue_waiting_title: "Resgate em curso",
    rescue_applied_title: "Resgate concluído",
    rescue_applied_body:
      "O Aster Guard está desativado. Inicie sessão com a sua palavra-passe e configure novamente o Guard para proteger a sua conta.",
    rescue_sign_in: "Iniciar sessão",
    rescue_stopped_title: "Resgate parado",
    rescue_stopped_body:
      "Um dispositivo com sessão iniciada na sua conta parou este resgate, por isso o Aster Guard continua ativado.",
    veto_title: "Parar um resgate",
    veto_working: "A parar o resgate…",
    veto_done_title: "Resgate parado",
    veto_done_body:
      "O resgate foi parado e o Aster Guard continua ativo. Para manter a conta segura, altere a sua palavra-passe.",
    veto_invalid: "Esta ligação expirou ou já foi usada.",
    veto_error:
      "Não foi possível parar o resgate. Tente novamente ou inicie sessão num dispositivo aprovado para o parar.",
    veto_sign_in: "Ir para o início de sessão",
    veto_prompt:
      "Se não pediu para desativar o Aster Guard nem para recuperar a sua conta, pare o pedido agora. O Aster Guard continua ativado.",
    veto_confirm: "Parar o pedido",
    rescue_banner: "Alguém iniciou um resgate que desativa o Aster Guard.",
    rescue_banner_stop: "Parar resgate",
    rescue_banner_stopped:
      "Parou o resgate, e o Aster Guard continua ativado. Se não foi você que o iniciou, altere imediatamente a sua palavra-passe.",
    rescue_banner_error: "Não foi possível parar o resgate. Tente novamente.",
    criterion_guard: "Aprovação de novos dispositivos com o Aster Guard",
    criterion_guard_turning_off: "A desativar",
    approve_request_label: "Detalhes do pedido de início de sessão",
    approve_expires_in: "Expira em {{time}}",
    approve_expired_chip: "Expirado",
    approve_approved_body:
      "O novo dispositivo já pode concluir o início de sessão.",
    approve_denied_body:
      "O novo dispositivo não pode iniciar sessão. Se não foi você que tentou iniciar sessão, altere a sua palavra-passe para manter a sua conta segura.",
    approve_unknown_location: "Localização desconhecida",
    held_empty_title: "Nada em espera",
    held_empty_body:
      "Quando o Guard retém uma alteração sensível, ela aparece aqui para que a possa cancelar.",
    held_count: "Em espera: {{count}}",
    held_status_chip: "Em espera",
    held_urgent_chip: "Requer atenção",
    held_urgent_body:
      "Se não foi você que iniciou isto, cancele agora e proteja a sua conta.",
    held_progress_label: "Período de espera",
    setup_hold_scopes_title: "Alterações a reter",
    sign_in_waiting_chip: "A aguardar aprovação",
    panic_will_sign_out: "Termina cada sessão mais recente ou não aprovada",
    panic_will_remove_devices: "Remove aprovadores adicionados depois deste",
    panic_will_cancel_changes: "Cancela cada alteração em espera",
    section_protections_count: "{{on}} de {{total}} proteções ativas",
    section_on_description:
      "Os seus dispositivos aprovados protegem os inícios de sessão e as alterações sensíveis.",
    intro_title: "Aster Guard",
    intro_lead:
      "Com o Aster Guard, os seus próprios dispositivos aprovam cada novo início de sessão, e as alterações de risco aguardam para que as possa travar.",
    intro_approve_title: "Aprove novos inícios de sessão",
    intro_approve_body:
      "Escreva o número do novo dispositivo num telemóvel de confiança.",
    intro_hold_title: "Retenha alterações arriscadas",
    intro_hold_body:
      "As alterações à palavra-passe, recuperação e reencaminhamento esperam até as confirmar num dispositivo de confiança, para as poder parar.",
    intro_rescue_title: "Guarde um código de resgate",
    intro_rescue_body:
      "Se perder todos os dispositivos, o seu código de resgate permite-lhe voltar à conta, e ninguém na Aster pode desativar o Guard por si.",
    intro_note:
      "O Aster Guard é gratuito em todos os planos, e a configuração demora cerca de um minuto.",
    intro_start: "Configurar o Aster Guard",
    intro_not_now: "Agora não",
    section_header_on: "O Aster Guard está ativado",
    section_header_off: "O Aster Guard está desativado",
    section_header_on_description:
      "Os novos inícios de sessão precisam da aprovação de um dos seus dispositivos.",
    section_more_devices: "+{{count}}",
    section_protections_title: "Proteções",
    section_off_description:
      "O Aster Guard está desativado. Configure-o para aprovar novos dispositivos a partir de um dispositivo de confiança.",
    setup_scope_forwarding_description:
      "Os novos endereços de reencaminhamento e as alterações às regras de correio aguardam antes de serem aplicados.",
    setup_scope_recovery_password_description:
      "As alterações de palavra-passe e os novos e-mails ou números de recuperação aguardam antes de serem aplicados.",
    setup_scope_security_export_description:
      "Desativar a autenticação de dois fatores e exportar os seus dados ou chaves aguardam antes de serem aplicados.",
    panic_sessions_label: "sessões terminadas",
    panic_sessions_label_one: "sessão terminada",
    panic_sessions_label_other: "sessões terminadas",
    panic_devices_label: "dispositivos removidos",
    panic_devices_label_one: "dispositivo removido",
    panic_devices_label_other: "dispositivos removidos",
    panic_changes_label: "alterações canceladas",
    panic_changes_label_one: "alteração cancelada",
    panic_changes_label_other: "alterações canceladas",
    error_paused:
      "O Aster Guard colocou este pedido em pausa após demasiadas tentativas. Pode tentar novamente às {{time}}.",
    error_paused_soon:
      "O Aster Guard colocou este pedido em pausa após demasiadas tentativas. Tente novamente daqui a pouco.",
    error_too_many:
      "Esta conta tem demasiados pedidos de início de sessão neste momento. Pode tentar novamente às {{time}}.",
    error_too_many_soon:
      "Esta conta tem demasiados pedidos neste momento. Aguarde um pouco e tente novamente.",
    error_request_gone:
      "Este pedido expirou ou já foi respondido noutro dispositivo.",
    error_device_required:
      "Só um dispositivo aprovado pode fazer isto. Utilize um dispositivo que aprovou para o Aster Guard.",
    error_not_allowed:
      "Este dispositivo não pode fazer isso. Utilize outro dispositivo aprovado.",
    error_disabled:
      "O Aster Guard está desativado nesta conta, por isso não há nada para aprovar.",
    error_request_conflict:
      "Outro dispositivo alterou este pedido ao mesmo tempo. Atualize a página e tente novamente.",
    error_last_device:
      "Este é o único dispositivo aprovado para o Aster Guard, por isso não o pode remover nem terminar a sessão nele. Aprove primeiro outro dispositivo ou desative o Aster Guard.",
    error_backup_device_required:
      "Para ativar o Aster Guard, inicie primeiro sessão no Aster num segundo dispositivo, como o seu telemóvel ou outro computador.",
    step_phone_title: "Ative no telemóvel",
    step_phone_body: "Abra o Aster Mail e aceda a Definições > Aster Guard.",
    step_device_title: "Adicione um segundo dispositivo",
    step_device_body:
      "Inicie sessão noutro telemóvel ou computador para ter uma reserva.",
    error_device_pending:
      "Este dispositivo pode aprovar pedidos a partir das {{time}}.",
    error_device_pending_soon:
      "Este dispositivo ainda não está aprovado. Poderá aprovar pedidos dentro de alguns minutos.",
    error_held:
      "O Aster Guard retém esta alteração para proteger a sua conta. Entra em vigor às {{time}}, a menos que a cancele.",
    error_held_soon:
      "O Aster Guard retém esta alteração para proteger a sua conta. Entra em vigor em breve, a menos que a cancele.",
    error_upgrade:
      "Esta versão do Aster Mail está desatualizada. Atualize a aplicação e tente novamente.",
    error_action_invalid:
      "O Aster Guard não conseguiu verificar a assinatura deste dispositivo. Recarregue a página e tente novamente.",
    error_step_up: "Para continuar, confirme novamente a sua identidade.",
    step_up_password_wrong: "A palavra-passe está incorreta.",
    step_up_password_wrong_held:
      "A palavra-passe está incorreta. Enquanto uma alteração de palavra-passe estiver em espera, introduza a sua palavra-passe atual, não a nova.",
    step_up_code_wrong:
      "O código de autenticação está incorreto. Introduza o código atual da sua app de autenticação.",
    step_up_code_required:
      "Introduza o código de 6 dígitos da sua app de autenticação.",
    step_up_key_failed:
      "Não foi possível verificar a sua chave de segurança. Tente novamente.",
    step_up_attempts_left:
      "Tem mais {{count}} tentativas antes de a sua conta ser bloqueada durante 15 minutos.",
    step_up_attempts_left_one:
      "Tem mais 1 tentativa antes de a sua conta ser bloqueada durante 15 minutos.",
    step_up_attempts_left_other:
      "Tem mais {{count}} tentativas antes de a sua conta ser bloqueada durante 15 minutos.",
    step_up_locked:
      "Demasiadas tentativas incorretas, por isso a sua conta está bloqueada. Pode tentar novamente às {{time}}.",
    step_up_locked_soon:
      "Demasiadas tentativas incorretas. Aguarde um momento e tente novamente.",
    step_up_description_password_held:
      "Há uma alteração de palavra-passe em espera. Para confirmar a sua identidade, introduza a sua palavra-passe atual, não a nova. Se utilizar uma app de autenticação, introduza também o respetivo código.",
    error_device_keys:
      "As chaves do Aster Guard deste dispositivo não são válidas. Remova este dispositivo do Aster Guard e adicione-o novamente.",
    error_device_unknown:
      "O Aster Guard não reconhece este dispositivo. Adicione-o novamente nas definições do Aster Guard.",
    error_veto_invalid:
      "Já não pode parar este resgate, porque já terminou ou já foi parado.",
    error_offline: "Está offline. Verifique a ligação e tente novamente.",
    sign_in_where_to_approve:
      "O pedido aparece no Aster Mail nos seus dispositivos aprovados, como o seu telemóvel. Abra lá o Aster Mail para o aprovar.",
    sign_in_paused_until:
      "Houve demasiadas tentativas, por isso este pedido está em pausa até às {{time}}.",
    sign_in_again: "Iniciar sessão novamente",
    sign_in_on_hold_title: "Início de sessão em pausa",
    sign_in_on_hold_until:
      "O início de sessão está em pausa nesta conta porque vários pedidos ficaram sem resposta. Pode tentar novamente às {{time}}.",
    switches_join_denied:
      "O seu outro dispositivo recusou o pedido para adicionar este navegador.",
    switches_join_expired:
      "O pedido para adicionar este navegador expirou. Tente novamente e aprove-o no seu outro dispositivo.",
    setup_who_for:
      "O Aster Guard destina-se a contas de alto risco. Depois de o configurar, cada novo início de sessão precisa da aprovação de um dispositivo que aprovou, e desativar o Aster Guard demora 24 horas.",
    setup_only_device_warning:
      "Este navegador passa a ser o seu único dispositivo aprovado. Se perder o acesso a ele, precisa do seu código de resgate para iniciar sessão.",
    setup_carry_device_tip:
      "Depois da configuração, aprove um dispositivo que tenha sempre consigo, como o seu telemóvel.",
    intro_hold_timing_body:
      "As alterações de palavra-passe e segurança esperam 24 horas, o reencaminhamento e as regras de correio esperam 1 hora, e as alterações de recuperação esperam 72 horas, para que as possa parar.",
    setup_progress_keys: "Passo 1 de 3: a criar as chaves deste dispositivo",
    setup_progress_server: "Passo 2 de 3: a ativar o Aster Guard na sua conta",
    setup_progress_device:
      "Passo 3 de 3: a guardar este dispositivo como aprovado",
    setup_retry: "Tentar novamente",
  },
  settings_keywords: {
    date_headers:
      "data, cabeçalhos, agrupar, secções, hoje, ontem, semana, mês, mais antigos, recolher, remetente, de",
    theme_dark: "modo escuro, tema escuro, modo noturno, tema",
    theme_light: "modo claro, tema claro, tema",
    theme_system:
      "tema do sistema, tema automático, igual ao dispositivo, seguir sistema",
    theme_sync_across_devices:
      "sincronizar tema, tema por dispositivo, tema do dispositivo, tema separado",
    hide_scrollbars:
      "barras de deslocamento, ocultar barras de deslocamento, deslocamento, scroll",
    custom_theme_colors_title:
      "cores do tema, roxo, verde, rosa, laranja, verde-azulado, índigo, âmbar, ciano, ardósia, azul aster, azul, lima, fúcsia, magenta, esmeralda, preto, escuro, oled, cor de destaque",
    custom_theme_title:
      "cor personalizada, paleta, cor base, paleta personalizada, tema premium, starplan",
    fonts_title: "tipos de letra, fontes, tipografia",
    fill_all_icons: "ícones preenchidos, estilo dos ícones",
    font_choice_title:
      "tipo de letra, fonte, família tipográfica, mudar tipo de letra, starplan",
    writing_font_title: "letra do editor, escrever",
    email_font_choice_title:
      "monoespaçado, tipo de letra das mensagens, tipo de letra de leitura, fonte do email, courier",
    density: "densidade, compacto, confortável, espaçamento do esquema",
    settings_search_language: "idioma, língua, região, definições regionais",
    date_format: "formato da data, dd/mm/aaaa, mm/dd/aaaa, estilo da data",
    time_format: "formato da hora, 12 horas, 24 horas, relógio",
    time_zone: "fuso horário, utc, região, hora local",
    alias_display_name_label:
      "alterar nome, nome de utilizador, alcunha, foto de perfil, avatar, imagem, alterar foto",
    common_recovery_email_label:
      "email de recuperação, email alternativo, email de reposição, palavra-passe esquecida",
    session_timeout:
      "terminar sessão automaticamente, logout automático, tempo de inatividade, expiração da sessão",
    timeout_duration:
      "duração da sessão, terminar sessão após, tempo de inatividade, duração da inatividade",
    key_rotation_interval:
      "rodar chaves automaticamente, calendário de rotação, idade da chave, frequência de rotação",
    key_history_limit:
      "chaves antigas, manter chaves anteriores, arquivo de chaves, número de chaves",
    common_delete_account:
      "eliminar conta, fechar conta, remover conta, apagar conta",
    font_size: "tamanho do texto, tamanho da letra, texto maior, zoom",
    reduce_motion: "reduzir movimento, animações, transições",
    high_contrast: "contraste, alto contraste, visibilidade, acessibilidade",
    common_change_password_label:
      "alterar palavra-passe, repor palavra-passe, atualizar palavra-passe, mudar senha",
    criterion_two_factor:
      "2FA, autenticação de dois fatores, TOTP, aplicação de autenticação, OTP, google authenticator, dois fatores",
    settings_search_passkeys:
      "chaves de acesso, passkey, FIDO, webauthn, biometria, face id, touch id, impressão digital, chave de segurança, YubiKey, FIDO2, chave USB",
    backup_codes:
      "códigos de cópia de segurança, códigos de recuperação, códigos de utilização única",
    settings_search_account_recovery:
      "recuperação da conta, restaurar conta, palavra-passe esquecida, métodos de recuperação",
    feature_recovery_codes:
      "códigos de recuperação, gerar novos códigos, códigos de cópia de segurança, frase de recuperação, códigos de utilização única",
    settings_search_active_sessions:
      "sessões ativas, terminar sessão em todos os dispositivos, sair de todo o lado, histórico de inícios de sessão",
    link_device:
      "adicionar dispositivo, emparelhar dispositivo, iniciar sessão noutro dispositivo, código do dispositivo",
    account_security_review_cta:
      "verificação de segurança, rever segurança, pontuação de proteção, proteção da conta",
    export_public_key_label:
      "exportar chave pública, transferir chave pública, partilhar chave pública, algoritmo da chave, ECC, curve25519, RSA",
    export_private_key_label:
      "exportar chave privada, transferir chave privada, cópia de segurança da chave, importar chave, carregar chave, restaurar chave",
    rotate_keys_now:
      "rodar chaves, rotação de chaves, nova chave, gerar nova chave, chave de encriptação",
    feature_recovery_codes_encryption:
      "códigos de recuperação, gerar novos códigos, códigos de cópia de segurança",
    storage_format_title: "formato de armazenamento, IPFS, descentralizado",
    attach_public_key_title:
      "anexar chave pública, partilhar a minha chave, ficheiro de chave pgp, asc",
    obscure_subject_title:
      "ocultar assunto, assunto encriptado, cabeçalhos protegidos, esconder assunto",
    trusted_devices:
      "dispositivos fidedignos, dispositivos memorizados, lista de dispositivos, dispositivos de confiança",
    trusted_devices_revoke:
      "revogar dispositivo, remover dispositivo, deixar de confiar, revogar",
    sign_out_all_other:
      "terminar outras sessões, sair de outros dispositivos, terminar sessão em todo o lado",
    create_alias: "novo alias, adicionar alias, criar alias, email mascarado",
    settings_search_custom_domain:
      "domínio personalizado, adicionar domínio, configurar domínio, domínio próprio",
    domain_purchase_banner_cta:
      "comprar domínio, adquirir domínio, registar domínio, pesquisar domínio, novo domínio",
    verify_all_records:
      "verificar domínio, verificar registos, configuração DNS, verificação de domínio",
    settings_search_dns_records: "registos DNS, registo MX, DKIM, SPF, DMARC",
    common_delete_alias: "eliminar alias, remover alias, desativar alias",
    current_plan: "plano atual, plano, subscrição, nível",
    manage_plan:
      "gerir plano, melhorar plano, upgrade, mudar de plano, pro, star, supernova",
    cancel_subscription: "cancelar subscrição, cancelar, anular, downgrade",
    settings_search_payment_method:
      "método de pagamento, cartão de crédito, adicionar cartão, atualizar cartão",
    billing_history:
      "histórico de faturação, faturas, recibos, pagamentos anteriores",
    settings_search_storage_add_on:
      "armazenamento adicional, comprar armazenamento, mais espaço, espaço extra",
    your_referral_link:
      "link de referência, código de referência, código de convite, partilhar código",
    copy_link: "copiar link, convidar um amigo, recomendar, partilhar",
    gmail_import:
      "importar do Gmail, importação Google, migrar do Gmail, Gmail",
    outlook_import:
      "importar do Outlook, importação Microsoft, migrar do Outlook, Outlook",
    manual_import:
      "importação manual, importar por IMAP, importação IMAP, importação POP3, mbox, eml, Proton, ProtonMail",
    bridge_app_name:
      "Aster Bridge, transferir Bridge, instalador, Bridge para computador, Thunderbird, Apple Mail, Mail do Mac",
    bridge_cli_name:
      "linha de comandos, CLI, terminal, headless, SSH, servidor, aster-bridge",
    smtp_tokens:
      "definições SMTP, servidor SMTP, porta SMTP, correio de saída, definições IMAP, servidor IMAP, correio de entrada, POP3, JMAP",
    settings_search_connect_apple_mail:
      "ligar Apple Mail, configurar Apple Mail, Mail do Mac",
    common_push_notifications:
      "notificações push, ativar notificações, desativar notificações",
    ext_v2_notify_sources_title:
      "origens das notificações, contas externas, contas ligadas, notificações da conta",
    notification_sound:
      "som de notificação, som de novo email, áudio, toque, reproduzir som, silenciar",
    iconic_sounds:
      "efeitos sonoros, áudio, toque, som de envio, anular envio, sons Aster",
    badge_count_setting:
      "indicador de não lidos, contador, emblema do ícone, número de não lidos",
    toast_position:
      "posição das notificações, posição do pop-up, canto superior direito, canto inferior direito, canto superior esquerdo, canto inferior esquerdo",
    add_signature: "adicionar assinatura, nova assinatura, criar assinatura",
    signature_mode:
      "editar assinatura, modo da assinatura, assinatura HTML, texto formatado, assinatura em texto simples, automático, manual",
    create_template: "criar modelo, novo modelo, adicionar modelo",
    email_templates_title:
      "modelos de email, gerir modelos, editar modelo, eliminar modelo",
    settings_search_reading_pane:
      "painel de leitura, painel de pré-visualização, vista dividida",
    settings_view_mode:
      "vista das definições, definições em pop-up, definições em ecrã inteiro, janela de definições, abrir definições",
    feature_undo_send: "anular envio, cancelar envio, recuperar email",
    family_filters_action_mark_read: "marcar como lido, lido, não lido",
    auto_advance:
      "avanço automático, email seguinte, abrir seguinte, abrir automaticamente",
    swipe_actions: "ações de deslizar, gestos de deslizar, deslizar",
    alias_pref_unsubscribe_block_contact:
      "bloquear remetente, lista de bloqueio, banir remetente",
    settings_search_allowlist:
      "lista de permitidos, lista branca, remetentes seguros, remetentes fidedignos",
    mail_rules_create_rule:
      "criar regra, adicionar regra, novo filtro, criar filtro, filtros, filtro de email, organizar correio",
    settings_search_auto_label:
      "etiqueta automática, etiquetar automaticamente, marcar email",
    settings_search_auto_archive:
      "arquivo automático, arquivar automaticamente",
    mail_move_to_folder: "mover para pasta, pasta, organizar",
    smtp_token_generate:
      "gerar token, token SMTP, palavra-passe SMTP, palavra-passe de aplicação, criar token, revogar token, eliminar token",
    your_feedback:
      "enviar comentários, a sua opinião, reportar erro, relatório de erros, pedido de funcionalidade, sugerir funcionalidade",
    other_ways_to_reach:
      "contactar o suporte, obter ajuda, pedido de suporte, contacte-nos, apoio",
    developer_mode: "modo de programador, modo de depuração, programador",
    network: "rede, registos de pedidos, registos da API, conectividade",
    updates_check_now:
      "procurar atualizações, atualizar agora, nova versão, verificar atualizações",
    settings_search_auto_update:
      "atualização automática, atualizações automáticas, atualizar automaticamente",
    updates_release_notes:
      "notas de versão, registo de alterações, novidades, changelog",
    storage_member_allocation_title:
      "armazenamento da família, atribuir armazenamento, armazenamento por membro",
    family_invite_member:
      "convidar membro, convidar familiar, adicionar membro",
    fam_org_tab_members:
      "membros, gerir membros da família, membros da família",
    fam_kids_tab: "crianças, filhos, contas de crianças, conta infantil",
    email_view_mode:
      "modo de visualização do email, pop-up, vista dividida, página inteira, abrir email, esquema de leitura",
    close_popup_on_outside_click:
      "fechar pop-up, clicar fora, fechar janela, dispensar",
    open_popup_maximized: "janela flutuante, ecrã inteiro, maximizar",
    compose_window_mode:
      "janela de composição, pop-up flutuante, composição em ecrã inteiro, composição minimizada, esquema de composição",
    reduce_transparency:
      "reduzir transparência, transparência, desfoque, opaco",
    underline_links: "sublinhar links, links, sublinhado, ligações",
    dyslexia_friendly_font:
      "dislexia, tipo de letra para dislexia, OpenDyslexic, tipo de letra legível",
    text_spacing:
      "espaçamento do texto, espaçamento entre letras, altura da linha, espaçamento",
    compact_mode: "modo compacto, densidade, espaçamento, mais conteúdo",
    common_enable_shortcuts:
      "atalhos de teclado, teclas de atalho, combinações de teclas, navegação por teclado, leitor de ecrã, acessibilidade",
    common_keyboard_shortcuts:
      "atalhos de teclado, lista de atalhos, teclas de atalho, ver todos os atalhos",
    low_network_mode_label:
      "modo de rede fraca, rede, desempenho, ligação lenta, ligação limitada, poupança de dados, texto simples, largura de banda, offline",
    primary_address_label:
      "endereço principal, endereço de email, email principal",
    change_address:
      "alterar endereço, mudar nome, novo endereço, alterar email",
    common_inactivity_window:
      "período de inatividade, terminar sessão automaticamente, expiração da sessão, inatividade",
    common_reset_all_settings:
      "repor definições, predefinições, restaurar predefinições, reposição de fábrica",
    settings_search_quiet_hours:
      "não incomodar, horas de silêncio, silêncio, agendamento, silenciar horário",
    toast_duration:
      "duração das notificações, duração do pop-up, quanto tempo, tempo de apresentação",
    notification_content:
      "privacidade, ocultar remetente, ocultar assunto, pré-visualização da notificação, ecrã de bloqueio, conteúdo",
    new_emails:
      "novos emails, notificar novo correio, alerta de correio recebido",
    replies: "respostas, notificações de respostas, aviso de resposta",
    send_test_notification:
      "notificação de teste, enviar notificação de teste, testar notificação",
    muted_categories:
      "categorias silenciadas, silenciar categoria, promoções, newsletters, social, notificações, compras, discussões, finanças, viagens, atualizações",
    translate_incoming:
      "traduzir correio recebido, tradução, traduzir, idioma, bergamot",
    translate_my_languages: "idiomas que lê, idiomas conhecidos, não traduzir",
    translate_never_languages:
      "nunca traduzir, ignorar tradução, excluir idioma",
    translation_packs:
      "pacotes de idioma, pacotes transferidos, transferir, armazenamento, offline, remover modelos",
    conversation_grouping:
      "agrupar conversas, conversa, vista de conversa, agrupar emails, agrupar por conversa, threads",
    conversation_order:
      "ordem da conversa, mais antigos primeiro, mais recentes primeiro, ordem das mensagens",
    thread_count_position:
      "posição do contador de conversa, contador de mensagens, posição do indicador",
    reading_pane_position:
      "posição do painel de leitura, painel de pré-visualização, à direita, em baixo, oculto",
    force_dark_mode_emails:
      "emails em modo escuro, forçar modo escuro, inverter email, modo escuro nos emails",
    sidebar_width:
      "largura da barra lateral, tamanho da barra lateral, largura do painel",
    minimize_sidebar:
      "minimizar barra lateral, recolher barra lateral, ocultar barra lateral",
    show_reply_buttons:
      "botão responder, botão reencaminhar, ocultar responder, menos confusão",
    show_inbox_footer:
      "rodapé, barra de armazenamento, ocultar rodapé, barra inferior",
    show_side_panel:
      "painel lateral, barra de contactos, mostrar painel lateral, desativar painel lateral",
    reset_sidebar_layout:
      "repor barra lateral, barra lateral predefinida, restaurar barra lateral",
    sidebar_layout:
      "esquema da barra lateral, reordenar barra lateral, ocultar pastas, ocultar etiquetas, ocultar aliases, ordem da barra lateral, painel esquerdo",
    default_reply:
      "resposta predefinida, responder a todos, responder ao remetente",
    auto_save_recipients_to_contacts:
      "guardar contactos automaticamente, destinatários recentes, livro de endereços, guardar destinatários",
    reactions_enabled: "reações, reações com emoji, polegar para cima, gosto",
    emoji_skin_tone: "emoji, tom de pele, cor da pele, reações, mão",
    purge_locked_folder_on_delete:
      "esvaziar pasta protegida, eliminar permanentemente, destruir correio, eliminar pasta protegida",
    protected_folders:
      "pastas protegidas, palavra-passe da pasta, bloquear pasta, desbloquear pasta",
    folder_lock_mode:
      "modo de bloqueio da pasta, bloquear ao sair, desbloqueada durante a sessão",
    cancellation_period:
      "período de cancelamento, atraso no envio, janela para anular, segundos, envio atrasado, envio agendado",
    confirm_delete:
      "confirmar eliminação, perguntar antes de eliminar, confirmação de eliminação",
    confirm_permanent_delete:
      "confirmar eliminação permanente, perguntar antes de eliminar permanentemente",
    confirm_archive:
      "confirmar arquivo, perguntar antes de arquivar, confirmação de arquivo",
    confirm_spam: "confirmar spam, perguntar antes de marcar como spam",
    spam_filter_enabled:
      "filtro de spam, filtro de lixo, correio indesejado, definições de spam, sensibilidade do spam, baixo médio alto",
    tracking_protection_enabled:
      "proteção contra rastreio, bloqueio de rastreadores, proteção da privacidade, antirrastreio",
    block_spy_pixels:
      "bloquear píxeis espiões, píxel de rastreio, píxel 1x1, rastreio de aberturas",
    block_tracking_links:
      "limpar links de rastreio, UTM, rastreio de links, remover parâmetros",
    remote_image_loading:
      "imagens remotas, bloquear imagens remotas, carregar imagens, imagens externas, perguntar antes de carregar",
    block_remote_fonts_label:
      "bloquear tipos de letra remotos, fontes externas, fontes web",
    block_remote_css_label:
      "bloquear CSS remoto, folhas de estilo externas, estilos remotos",
    image_cache_label: "cache de imagens, imagens guardadas, manter imagens",
    image_prefetch_label:
      "pré-carregar imagens, carregar imagens ao receber, rastreio de abertura",
    image_cache_clear_label:
      "apagar imagens guardadas, limpar cache de imagens",
    strip_exif_on_compose_label:
      "remover metadados das imagens, EXIF, remoção de metadados, privacidade das imagens",
    send_error_reports_label:
      "enviar relatórios de erros, telemetria, diagnóstico, relatórios de falhas",
    prefer_plain_text_label:
      "preferir texto simples, versão em texto simples, alternativa de texto, multipart",
    html_rendering_mode_label:
      "bloquear HTML, apenas texto simples, desativar HTML, apresentação HTML",
    settings_search_app_lock:
      "bloqueio da aplicação, bloqueio por PIN, bloquear aplicação, código PIN",
    settings_search_duress_pin:
      "PIN de coação, PIN de pânico, PIN falso, coação",
    plan_feat_vanguard:
      "Aster Vanguard, Vanguard, proteção avançada, bloqueio total, modo de bloqueio",
    info_login_alerts_title:
      "alertas de início de sessão, notificação de novo início de sessão, alertas de acesso",
    external_link_warnings:
      "avisos de links externos, aviso de link, links suspeitos, confirmar links",
    unsubscribe_confirm:
      "cancelar subscrição, confirmar cancelamento de subscrição, listas de correio",
    settings_search_vacation_reply:
      "resposta automática, ausência do escritório, fora do escritório, mensagem de ausência, férias",
    auto_forward_tab_label:
      "reencaminhamento automático, reencaminhar, reencaminhar email, reencaminhar todo o correio, redirecionar correio",
    settings_search_external_accounts:
      "contas externas, contas ligadas, sincronização do Gmail, obter correio, outra caixa de correio",
    export_title:
      "exportar emails, transferir correio, cópia de segurança de emails, mbox, eml, exportar contactos, gestor de subscrições, cancelar subscrição, newsletters, listas de correio",
    folder_retention_add:
      "adicionar limpeza automática, limpeza de pasta, retenção, eliminação automática, eliminar emails antigos, expirar emails, mais antigos que",
    inbox_categories:
      "categorias da caixa de entrada, separadores, separadores de categoria, organizar caixa de entrada, principal, promoções, newsletters, social, notificações, compras, finanças, viagens",
    learn_from_category_moves:
      "aprender, remetentes aprendidos, lembrar categoria, organizar automaticamente, categoria do remetente, esquecer, limpar remetentes aprendidos, repor categorias aprendidas",
    custom_categories_title:
      "categorias personalizadas, adicionar categoria, nova categoria, separador personalizado",
    settings_search_ghost_aliases:
      "aliases fantasma, modo fantasma, alias temporário, email temporário, endereço descartável, endereço anónimo, email mascarado, ocultar email",
    ghost_aliases_compose_cta:
      "escrever em modo fantasma, composição fantasma, envio anónimo",
    settings_search_directories:
      "diretórios, chave de diretório, criar aliases automaticamente, alias universal, diretório catch-all",
    catch_all_label:
      "catch-all, endereço catch-all, receber tudo, universal, qualquer endereço",
    settings_search_credits:
      "créditos, saldo de créditos, carregar saldo, créditos de referência, transações, usar créditos nas renovações",
    settings_search_build_info:
      "informações da compilação, versão, lançamento, número da compilação, ambiente, plataforma",
    crypto_status:
      "estado criptográfico, cofre, impressão digital, idade da chave, WKD, servidor de chaves, KDF",
    email_statistics:
      "estatísticas de email, total de emails, armazenamento usado, número de não lidos",
    service_worker: "service worker, SW, cache, PWA, offline",
    vision: "visão, visibilidade, contraste, baixa visão",
    reading: "leitura, legibilidade, texto, conforto de leitura",
    motion_layout:
      "movimento e esquema, animação, movimento, esquema, densidade",
    low_network_mode_section_title:
      "desempenho, velocidade, lento, rápido, dados",
    display_name:
      "nome a apresentar, nome, nome completo, o seu nome, nome do remetente, perfil",
    badges_show_on_profile: "mostrar no perfil, insígnia, distintivo, perfil",
    badges_show_in_signature:
      "mostrar na assinatura, insígnia, distintivo, assinatura",
    badges_active_badge:
      "insígnia ativa, distintivo, prémio, escolher insígnia",
    common_recovery_email:
      "endereço de email de recuperação, email alternativo, email de reposição, palavra-passe esquecida",
    recovery_email_reminder:
      "lembrete de email de recuperação, lembrete de recuperação, ocultar lembrete, não mostrar novamente",
    auth_profile_color: "cor do perfil, cor do avatar, cor das iniciais",
    alias_delivery_folder:
      "entregar em, pasta, destino, encaminhar correio do alias",
    alias_delivery_label: "etiqueta, marcador, etiqueta do alias",
    alias_apply_existing:
      "aplicar ao correio existente, correio existente, organizar correio antigo, aplicar a mensagens antigas",
    alias_note_label: "nota, lembrete, comentário, descrição",
    alias_watch_label:
      "aviso, alerta, remetente inesperado, endereço divulgado, endereço vendido, spam",
    common_websites: "sites, websites, registos, domínios usados",
    alias_sent_mail_label: "correio enviado, enviado pelo alias, saída",
    alias_rules_title: "regras, regras do alias, filtros, filtro do alias",
    alias_sender_pin_mode_label:
      "modo, fixar remetente, remetentes permitidos, bloquear remetente",
    alias_pref_section:
      "preferências, preferências de alias, predefinições de alias, opções de alias",
    alias_pref_default_domain:
      "domínio predefinido, domínio do alias, domínio para novos aliases",
    alias_pref_sender_format:
      "formato do remetente, nome do remetente, remetente reencaminhado, formato de apresentação",
    alias_pref_readable_reverse:
      "alias inverso, alias de resposta, endereço do remetente",
    alias_pref_unsubscribe_action:
      "cancelar subscrição, botão de cancelar subscrição, newsletter, anular subscrição",
    alias_pref_disabled_response:
      "resposta a correio bloqueado, devolver, rejeitar, correio bloqueado, alias desativado",
    alias_pref_delete_action: "eliminar alias, remover alias, lixo do alias",
    sending_blocks_title:
      "envio de alias, enviar a partir do alias, desativar envio, bloquear envio, apenas receção",
    email_aliases:
      "aliases de email, alias, endereço alternativo, email mascarado, endereço de reencaminhamento",
    alias_directories_title:
      "diretórios, criação automática, universal, alias catch-all",
    allowlist_title:
      "lista de permitidos, lista branca, remetentes seguros, remetentes fidedignos, nunca spam",
    interface_zoom:
      "tamanho da interface, zoom, escala, escala da interface, maior, menor",
    theme:
      "tema, modo escuro, modo claro, modo noturno, esquema de cores, aspeto",
    language_format_title:
      "idioma e formato, idioma, região, formato da data, formato da hora",
    language: "idioma, língua, tradução, idioma da interface, região",
    week_starts_on:
      "primeiro dia da semana, início da semana, segunda-feira, domingo, sábado, calendário",
    auto_forward_title:
      "reencaminhamento automático, reencaminhar, reencaminhar email, redirecionar correio",
    message_list: "lista de mensagens, caixa de entrada, lista",
    keep_reading_pane_open:
      "manter painel de leitura aberto, pré-visualização sempre visível",
    reactions: "reações, emoji, reagir",
    reading_and_conversations:
      "leitura e conversas, leitura, conversas, threads, apresentação da caixa de entrada",
    calendar_invitations:
      "calendário, convite, reunião, evento, adicionar automaticamente",
    mark_as_read:
      "marcar como lido, estado de leitura, não lido, recibo de leitura, atraso",
    emails_per_page:
      "emails por página, tamanho da página, por página, paginação, resultados, comprimento da lista",
    continuous_scrolling:
      "deslocamento infinito, deslocamento contínuo, lista contínua, páginas, paginação, carregar mais",
    relative_dates:
      "datas relativas, relativo, hoje, ontem, data e hora, data, hora",
    show_alias_indicators:
      "indicadores de alias, alias, indicador, emblema, entregue a",
    sender_pictures:
      "imagens do remetente, avatar, imagem, fotografia, iniciais, perfil",
    sender_logos:
      "logótipos de empresas, empresa, logótipo, favicon, marca, ícone da marca, ícone da empresa",
    translation: "tradução, traduzir, idioma, estrangeiro",
    navigation_panel:
      "painel de navegação, barra lateral, navegação, painel esquerdo, pastas",
    composing_and_replies:
      "composição e respostas, escrever, compor, responder, respostas",
    compose_from_selected_alias:
      "escrever a partir do alias selecionado, alias, remetente, de, nova mensagem",
    undo_send: "anular envio, cancelar envio, recuperar email, atrasar envio",
    enable_undo_send:
      "ativar anular envio, cancelar envio, recuperar email, atrasar envio",
    sent_mail: "enviados, cópias enviadas, guardar correio enviado",
    save_sent_copies: "enviados, cópias enviadas, guardar correio enviado",
    confirmations: "confirmações, confirmar, perguntar antes, tem a certeza",
    spam_filtering_title:
      "filtragem de spam, spam, lixo, filtro, filtro de spam",
    spam_sensitivity:
      "sensibilidade do spam, nível de spam, agressivo, baixo, médio, alto",
    auto_delete_spam_after:
      "eliminar spam automaticamente, esvaziar spam, apagar lixo, retenção do spam",
    mail_trash: "lixo, reciclagem, itens eliminados, correio eliminado",
    auto_delete_trash_after:
      "esvaziar lixo automaticamente, esvaziar lixo, eliminar lixo, retenção do lixo",
    advanced:
      "avançado, definições avançadas, aplicação para computador, arranque",
    default_email_app:
      "aplicação de email predefinida, mailto, cliente predefinido, gestor de email",
    launch_at_login:
      "iniciar automaticamente, abrir ao iniciar sessão, iniciar com o sistema, arranque",
    start_minimized:
      "iniciar minimizado, minimizado, em segundo plano, oculto ao iniciar, área de notificação",
    close_to_tray:
      "área de notificação, tabuleiro do sistema, segundo plano, continuar em execução, fechar janela",
    hide_dock_on_close:
      "Dock, barra de menus, alternador de aplicações, ocultar aplicação",
    download_location:
      "transferência, transferências, download, pasta, localização, guardar em, caminho, anexos",
    sidebar_show_all_folders:
      "pastas, mostrar todas as pastas, mais pastas, expandir pastas, barra lateral",
    sidebar_spam_unread_count:
      "spam, lixo eletrónico, não lidas, contagem, contador, barra lateral",
    sidebar_label_unread_count:
      "etiquetas, tags, não lidas, contagem, contador, barra lateral",
    haptic_feedback_label:
      "vibrar em ações importantes, vibração, resposta tátil",
    customize_toolbar:
      "personalizar barra de ferramentas, barra de ferramentas, ações, botões, ações rápidas",
    academic_discount_title:
      "desconto para estudantes, desconto para jornalistas, estudante, jornalista, educação, académico, escola",
    change_plan: "mudar de plano, upgrade, downgrade, trocar plano, subscrição",
    billing_payment_method:
      "método de pagamento, cartão de crédito, cartão, pagamento, atualizar cartão, PayPal",
    switch_to_yearly:
      "mudar para anual, anual, faturação anual, intervalo de faturação, poupar dinheiro",
    switch_to_monthly:
      "mudar para mensal, mensal, faturação mensal, intervalo de faturação",
    cancel_plan:
      "cancelar plano, cancelar, cancelar subscrição, downgrade, deixar de pagar",
    use_credits_for_renewals:
      "usar créditos nas renovações, créditos, renovar, renovação, saldo de créditos",
    recent_transactions:
      "transações recentes, transações, histórico, histórico de créditos, pagamentos",
    credits: "créditos, saldo de créditos, carregar saldo, saldo",
    billing_renewals_heading:
      "renovações, renovação, renovar, renovação automática, próximo pagamento",
    billing_plan_heading: "plano, subscrição, plano atual, nível",
    fam_org_manage_billing:
      "gerir faturação, faturação familiar, pagamento familiar, plano familiar",
    family_leave:
      "sair do plano familiar, sair da família, abandonar família, remover-me",
    fam_org_add_member: "adicionar membro, convidar, membro da família, lugar",
    fam_org_filters_new: "novo filtro, filtro familiar, filtro da organização",
    fam_org_sec_require_2fa:
      "exigir 2FA, impor dois fatores, autenticação de dois fatores obrigatória, segurança da família",
    fam_org_sec_grace:
      "período de tolerância, novos membros, tempo de configuração",
    fam_org_sec_max_sessions:
      "limite de sessões, máximo de sessões, dispositivos por membro",
    fam_org_sec_auto_signout:
      "terminar sessão automaticamente, expiração da sessão, inatividade",
    referral_program:
      "programa de referências, referência, recomendar, convidar amigos, partilhar código",
    add_storage:
      "adicionar armazenamento, comprar armazenamento, espaço extra, mais espaço, armazenamento adicional",
    storage: "armazenamento, espaço, quota, disco, utilização",
    available_plans: "planos disponíveis, planos, preços, upgrade, níveis",
    compare_plans:
      "comparar planos, preços, funcionalidades dos planos, upgrade",
    common_contact_support:
      "contactar o suporte, suporte, ajuda, contacto, questão de faturação",
    blocked_senders_title:
      "remetentes bloqueados, bloquear, lista de bloqueio, lista negra, endereços bloqueados",
    bridge_installations:
      "instalações ligadas, dispositivos Bridge, instalações, emparelhados, revogar Bridge",
    bridge_support_title:
      "precisa de ajuda, ajuda do Bridge, ajuda na configuração, resolução de problemas",
    categories_title:
      "categorias, separadores, separadores da caixa de entrada, organização",
    default_sender_group: "envio, endereço do remetente, remetente",
    compose_defaults_title:
      "formatação predefinida, formatação, formato predefinido, estilo de composição",
    plain_text_compose_label:
      "escrever em texto simples, texto simples, texto formatado, HTML, formato",
    compose_default_font_size:
      "tamanho de letra predefinido, tamanho do texto, composição, tipo de letra predefinido",
    compose_default_font_color:
      "cor do texto predefinida, cor da letra, cor do texto, composição",
    compose_spellcheck:
      "ortografia, corretor ortográfico, sublinhado vermelho, erros, spelling",
    reply_include_quoted:
      "incluir texto citado, citação, texto citado, mensagem original, resposta",
    reply_prefix_subject:
      "Re, prefixo do assunto, assunto da resposta, adicionar Re",
    default_sender_title:
      "remetente predefinido, endereço do remetente, enviar como, alias, identidade",
    display_address_title:
      "endereço de apresentação, endereço apresentado, endereço da conta, domínio personalizado, alias",
    build_info:
      "informações da compilação, versão, compilação, lançamento, número da compilação",
    session_account: "sessão e conta, sessão, ID da conta, sessão de depuração",
    performance: "desempenho, memória, velocidade, métricas",
    actions: "ações, ações de programador, limpar cache, repor, depuração",
    alias_tab_domains: "domínios, domínio personalizado, domínio próprio",
    domain_purchase_purchased_label:
      "domínios comprados, domínios adquiridos, domínios registados",
    encryption_behavior:
      "comportamento da encriptação, encriptação, PGP, OpenPGP, E2EE, cifra ponto a ponto",
    auto_discover_keys_title:
      "descobrir chaves automaticamente, WKD, DANE, servidor de chaves, pesquisa de chaves, chaves dos destinatários",
    encrypt_by_default_title:
      "encriptar por predefinição, encriptar sempre, PGP, encriptar automaticamente",
    require_encryption_title:
      "exigir encriptação, bloquear não encriptados, forçar PGP, encriptação obrigatória",
    show_encryption_indicators_title:
      "indicadores de encriptação, ícone de cadeado, emblema encriptado, indicador",
    publish_keys_wkd_title:
      "publicar chaves no WKD, WKD, web key directory, publicar chave, chave pública",
    alias_pgp_title:
      "alias, PGP, assinatura, assinar, chave pública, partilha de chave",
    keyserver_addresses_title:
      "endereços a publicar, servidor de chaves, publicar endereços, endereços da chave pública",
    key_fingerprint:
      "código de verificação, impressão digital, fingerprint, ID da chave",
    external_key_algorithm: "algoritmo, RSA, ECC, curve25519",
    external_key_expiry:
      "validade, expiração, expira, data de expiração, validade da chave",
    external_key_title:
      "chave OpenPGP própria, PGP, OpenPGP, GPG, importar chave, chave própria, chave externa, chave privada",
    external_key_your_key: "chave importada, chave PGP, chave própria",
    external_key_publish_label:
      "publicar para remetentes externos, publicar chave, remetentes externos, WKD, chave pública",
    encryption_keys: "chaves de encriptação, chaves, chaves PGP, par de chaves",
    your_encryption_key:
      "chave OpenPGP, chave PGP, OpenPGP, chave pública, impressão digital",
    export_step_scope_title:
      "o que exportar, âmbito da exportação, selecionar dados",
    export_scope_settings_title:
      "definições e regras, exportar definições, exportar regras, cópia de segurança das definições",
    export_security_section_title:
      "verificação necessária, verificação, confirmar identidade, segurança da exportação",
    export_security_password_row_title:
      "palavra-passe da conta e 2FA, palavra-passe, 2FA, verificar exportação",
    support_email_label:
      "suporte por email, contacto, ajuda, endereço de suporte",
    support_help_label:
      "centro de ajuda, perguntas frequentes, FAQ, guias, documentação, base de conhecimento",
    support_status_label:
      "estado do serviço, estado, falha, interrupção, indisponibilidade, tempo de atividade",
    support_security_label:
      "reportar problema de segurança, relatório de segurança, vulnerabilidade, bug bounty, divulgação responsável",
    folder_retention_title:
      "limpeza automática de pastas, retenção, eliminação automática, limpar pasta, eliminar emails antigos",
    mail_rules_templates_button:
      "modelos, modelos de regras, regras predefinidas, exemplos",
    ghost_aliases_title:
      "aliases fantasma, modo fantasma, endereço descartável, email temporário, descartável",
    import_emails_title:
      "importar emails, importar, migrar, mover correio, transferir email",
    connected_accounts_title:
      "contas ligadas, contas associadas, caixa de correio externa",
    recent_imports:
      "importações recentes, histórico de importações, importações anteriores, estado da importação",
    import_how_it_works:
      "como funciona, ajuda com a importação, como funciona a importação",
    regroup_conversations_title:
      "reagrupar, conversas, tópicos, agrupar respostas",
    regroup_conversations_label:
      "reagrupar, juntar conversas, corrigir tópicos, e-mails importados",
    mail_rules_title:
      "regras de correio, filtros, regras, organizar, automatização",
    mail_rules_script:
      "sieve, script de filtros, importar filtros, exportar filtros",
    notifications: "notificações, alertas, notificar",
    desktop:
      "computador, notificações no computador, notificações do navegador, alertas do sistema",
    push: "push, notificações push, notificações no telemóvel, alertas no telemóvel",
    events: "eventos, eventos de notificação, o que notificar",
    product_updates:
      "novidades do produto, notícias, anúncios, notas de versão, atualizações do produto",
    special_offers:
      "ofertas especiais, ofertas, descontos, promoções, marketing",
    quiet_hours:
      "horas de silêncio, não incomodar, silêncio, agendamento, silenciar horário",
    enable_quiet_hours:
      "ativar horas de silêncio, não incomodar, silêncio, silenciar",
    referral_your_discount:
      "o seu desconto, desconto, desconto de referência, poupança",
    affiliate_program:
      "programa de afiliados, afiliado, parceiro, comissão, ganhar",
    referral_claim_title:
      "foi convidado, código de convite, reclamar referência, resgatar código",
    send_referral_to_contacts:
      "enviar email a todos os contactos, convidar contactos, partilhar referência",
    referral_how_it_works:
      "como funciona, como funcionam as referências, ajuda com referências",
    referral_rewards:
      "recompensas, prémios, bónus, armazenamento grátis, ganhar",
    referral_history:
      "histórico de referências, amigos convidados, referências anteriores",
    account_recovery_title:
      "recuperação da conta, recuperação, restaurar conta, palavra-passe esquecida, métodos de recuperação",
    common_recover_data_title:
      "recuperar dados, dados bloqueados, desbloquear correio antigo",
    app_lock_pin:
      "bloqueio da aplicação por PIN, PIN, bloqueio da aplicação, bloquear aplicação, código PIN, código de acesso",
    basics_section_title: "noções básicas, palavra-passe, segurança da conta",
    duress_pin: "PIN de coação, PIN de pânico, PIN falso, coação",
    security_keys:
      "chaves de segurança, YubiKey, FIDO, webauthn, passkey, chave física",
    password:
      "palavra-passe, senha, alterar palavra-passe, repor palavra-passe, frase-passe",
    browsers_and_devices:
      "navegadores e dispositivos, sessões, dispositivos, navegadores, sessão iniciada, terminar sessão",
    trusted_2fa_title:
      "dispositivos 2FA fidedignos, dispositivos fidedignos, memorizar dispositivo, ignorar 2FA",
    authenticator_app:
      "aplicação de autenticação, 2FA, dois fatores, OTP, TOTP, autenticador, MFA",
    login_alerts_sessions_title:
      "alertas de início de sessão e sessões, alertas de acesso, sessões, alertas de início de sessão",
    recent_sign_ins:
      "inícios de sessão recentes, histórico de inícios de sessão, histórico de acessos, acessos recentes",
    forward_secrecy:
      "sigilo futuro, forward secrecy, ratchet, rotação de chaves, PFS",
    tracking_protection_title:
      "proteção contra rastreio, rastreador, rastreio, píxel espião, privacidade",
    images_section_title:
      "imagens, imagens remotas, fotografias, carregar imagens",
    trusted_image_domains_label:
      "domínios fidedignos, carregar sempre imagens, domínios permitidos, exceções de imagens",
    block_remote_images_label:
      "bloquear imagens remotas, imagens remotas, carregar imagens, imagens externas, bloquear imagens",
    html_content_section_title:
      "conteúdo HTML, HTML, conteúdo formatado, estilos, tipos de letra",
    error_reports_title:
      "relatórios de erros, relatórios de falhas, telemetria, diagnóstico",
    vanguard_title:
      "Aster Vanguard, Vanguard, bloqueio total, proteção avançada",
    email_signature_title: "assinatura de email, assinatura, despedida, rodapé",
    show_badges_in_signature:
      "mostrar insígnias nos emails, insígnia, insígnia na assinatura, distintivo",
    signature_placement:
      "posição da assinatura, acima da citação, abaixo da citação, colocação",
    show_signature_separator:
      "separador da assinatura, separador, traços, linha da assinatura, delimitador",
    show_aster_branding:
      "marca de água Aster Mail, marca de água, marca, enviado com Aster, rodapé",
    sound: "som, áudio, toque, volume",
    storage_breakdown_title:
      "o que ocupa espaço, utilização do armazenamento, detalhe do armazenamento, repartição",
    storage_capacity_title:
      "capacidade, quota, limite de armazenamento, espaço",
    desktop_bridge_upgrade_title:
      "cliente de email preferido, Bridge, cliente de email, IMAP, SMTP, cliente para computador",
    desktop_bridge_title:
      "cliente de email para computador, Bridge, cliente de email, IMAP, SMTP, cliente para computador",
    updates: "atualizações, nova versão, atualizar aplicação",
    updates_auto_label:
      "procurar atualizações automaticamente, atualização automática, atualizações automáticas, atualizar automaticamente",
    vacation_reply_title:
      "resposta automática, ausência do escritório, fora do escritório, mensagem de ausência, férias",
    build: "compilação, versão, número da compilação, lançamento",
    auth_privacy_policy:
      "política de privacidade, privacidade, política de dados, informação legal",
    auth_terms_of_service:
      "termos de serviço, termos, condições de utilização, informação legal",
    screener_title:
      "filtro de remetentes, novos remetentes, remetentes desconhecidos, primeiro email",
    screener_hold: "reter emails, quarentena, aprovar remetentes",
    screener_scope: "aliases, endereços, que endereços",
    screener_undecided: "eliminar automaticamente, expirar, limpar",
    screener_notify: "notificação de novo remetente, alerta",
    screener_bypass_title: "saltar o filtro, de confiança, exceções",
    screener_bypass_contacts: "livro de endereços, pessoas conhecidas",
    screener_bypass_sent_to: "emails enviados, saída",
    screener_bypass_replies: "resposta, conversa, fio",
    screener_bypass_allowlist: "lista branca, remetentes seguros",
    screener_decisions_title:
      "deixar entrar, remetentes bloqueados, mudar decisão",
  },
  plan_pricing: {
    title: "Um plano para todo o Aster",
    subtitle:
      "Todos os planos incluem email e calendário com encriptação ponto a ponto, e todos os planos pagos têm uma garantia de reembolso de 30 dias.",
    tabs_label: "Tipo de plano",
    tab_personal: "Aster Personal",
    tab_family: "Aster Family",
    billing_label: "Período de faturação",
    monthly: "Mensal",
    annual: "Anual",
    save_note: "Poupe até {{ percent }}% ao pagar anualmente",
    most_popular: "Mais popular",
    free_no_card: "Grátis para sempre. Não precisa de cartão.",
    per_month_annual: "por mês, {{ amount }} faturados anualmente",
    per_month_monthly: "por mês, faturado mensalmente",
    save_per_year: "Poupa {{ amount }} por ano",
    save_if_annual: "Poupe {{ amount }} com a faturação anual",
    cta_free: "Começar grátis",
    cta_plan: "Obter {{ plan }}",
    card_guarantee: "Garantia de reembolso de 30 dias",
    apps_label: "Aplicações incluídas",
    list_first: "{{ plan }} inclui:",
    list_next: "Tudo o que o {{ plan }} inclui, e ainda:",
    up_to: "Até {{ number }}",
    unlimited: "Ilimitado",
    storage: "de armazenamento encriptado",
    shared_storage: "de armazenamento partilhado",
    accounts: "contas separadas",
    alias_one: "alias de email",
    aliases: "aliases de email",
    domain_one: "domínio personalizado",
    domains: "domínios personalizados",
    external_account_one: "conta de email ligada",
    external_accounts: "contas de email ligadas",
    folders: "pastas, etiquetas e regras de correio",
    attachments: "em anexos",
    calendar_one_booking: "calendários e 1 página de reservas",
    calendar_bookings: "calendários e {{ booking }} páginas de reservas",
    privacy: "Encriptação ponto a ponto e bloqueio de rastreadores",
    bridge: "Utilize o seu email Aster noutras aplicações de correio",
    vanguard: "Bloqueio de aplicações Aster Vanguard e Modo de Isolamento",
    display_address: "Domínio ou alias como endereço principal",
    family_aliases: "Aliases de família partilhados",
    notes_line:
      "Os preços são em dólares americanos. O primeiro plano pago tem uma garantia de reembolso de 30 dias e pode cancelar quando quiser.",
    compare_all: "Comparar todas as funcionalidades",
    discounts_line:
      "Os estudantes e jornalistas recebem 30% de desconto no Star, no Nova e no Supernova durante 12 meses após a verificação.",
    discounts_link: "Ver se é elegível",
    shared_line:
      "Para partilhar um plano, escolha o Duo para duas pessoas ou o Family para até seis.",
    shared_link: "Comparar o Duo e o Family",
  },
};
