window.__ModuleLoader__.load({
  id: '@local/dsh-dafeiyu-studio',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useEffect, useReducer, useRef, useState } = React

    const SECTION_ID = 'dafeiyu-studio'
    const LOCALE_NS = 'dafeiyu-studio'
    const STORAGE_KEY = 'dafeiyu-studio:settings:v1'
    const PRESET_STORAGE_KEY = 'dafeiyu-studio:presets:v1'
    const THEME_STORAGE_KEY = 'dafeiyu-studio:themes:v1'
    const DEFAULT_THEME_KEY = '大肥鱼·深海工坊'
    const BUILTIN_ORIGINAL_KEY = '原版黑色'
    const BUILTIN_PARCHMENT_KEY = '暖纸'
    const BUILTIN_THEME_ORDER = [BUILTIN_ORIGINAL_KEY, BUILTIN_PARCHMENT_KEY, DEFAULT_THEME_KEY]
    const LEGACY_THEME_ALIASES = {
      default: BUILTIN_ORIGINAL_KEY,
      parchment: BUILTIN_PARCHMENT_KEY,
    }
    const DB_NAME = 'dafeiyu-studio'
    const DB_STORE = 'assets'
    const STYLE_ID = 'dafeiyu-studio-style'
    const PRESET_STORE_VERSION = 3
    const ASSET_KEYS = [
      'statusIcon',
      'statusFrameImage',
      'newSessionIcon',
      'workspaceFolderIcon',
      'pluginsIcon',
      'automationIcon',
      'moreIcon',
      'modeStandardIcon',
      'modeChatIcon',
      'modePtcIcon',
      'modeMinimalIcon',
      'modeCordisIcon',
      'accessReadOnlyIcon',
      'accessWorkspaceWriteIcon',
      'accessFullAccessIcon',
      'accessAutoIcon',
      'suffixSwitchIcon',
      'rightPanelBackground',
      'composerBackground',
      'rightSidebarBackground',
      'settingsBackground',
      'cornerBackground',
      'composerSendDefault',
      'composerSendReady',
      'composerSendSending',
      'composerSendStop',
      'composerSendRetry',
      'sectionIcon',
      'rightGuideFilesIcon',
      'rightGuideTerminalIcon',
      'rightGuideMoreIcon',
      'brandFont',
      'themeBackdrop',
      'themeBackdropDynamic',
      'brandLogo',
      'brandLogoFrameImage',
      'brandNameplateImage',
      'userAvatarFrameImage',
      'userNameplateImage',
      'userNameFont',
      'globalFont',
      'settingsNavAccountIcon',
      'settingsNavGeneralIcon',
      'settingsNavModelsIcon',
      'settingsNavAgentPresetIcon',
      'settingsNavRemoteIcon',
      'accountMenuSettingsIcon',
      'accountMenuContactIcon',
      'accountMenuSignOutIcon',
      'accountMenuSignInIcon',
      'workspaceSearchIcon',
      'workspaceViewOptionsIcon',
      'workspaceAddIcon',
      'heroImage',
    ]
    const LOGO_BOW_SVG_TEMPLATE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 128">
  <defs>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="__LIGHTEST__"/>
      <stop offset="0.28" stop-color="__LIGHT__"/>
      <stop offset="0.62" stop-color="__BASE__"/>
      <stop offset="1" stop-color="__DARK__"/>
    </linearGradient>
    <linearGradient id="goldDark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="__LIGHT__"/>
      <stop offset="1" stop-color="__DARK__"/>
    </linearGradient>
    <linearGradient id="highlight" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="__HIGHLIGHT__" stop-opacity="0.95"/>
      <stop offset="1" stop-color="__HIGHLIGHT__" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="pearl" cx="0.35" cy="0.3" r="0.7">
      <stop offset="0" stop-color="__PEARL_LIGHT__"/>
      <stop offset="0.55" stop-color="__PEARL_MID__"/>
      <stop offset="1" stop-color="__PEARL_DARK__"/>
    </radialGradient>
  </defs>
  <path d="M86 69C79 86 64 101 36 113L57 110L68 125C83 108 91 89 94 72Z" fill="url(#goldDark)" stroke="__STROKE__" stroke-width="4" stroke-linejoin="round"/>
  <path d="M114 69C121 86 136 101 164 113L143 110L132 125C117 108 109 89 106 72Z" fill="url(#goldDark)" stroke="__STROKE__" stroke-width="4" stroke-linejoin="round"/>
  <path d="M88 55C62 20 13 16 10 50C7 84 55 84 92 63Z" fill="url(#gold)" stroke="__STROKE__" stroke-width="4" stroke-linejoin="round"/>
  <path d="M112 55C138 20 187 16 190 50C193 84 145 84 108 63Z" fill="url(#gold)" stroke="__STROKE__" stroke-width="4" stroke-linejoin="round"/>
  <path d="M31 36C44 24 65 25 80 43C65 38 46 40 31 50Z" fill="url(#highlight)" opacity="0.8"/>
  <path d="M169 36C156 24 135 25 120 43C135 38 154 40 169 50Z" fill="url(#highlight)" opacity="0.8"/>
  <path d="M35 63C48 50 69 51 83 63" fill="none" stroke="__STROKE_SOFT__" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
  <path d="M165 63C152 50 131 51 117 63" fill="none" stroke="__STROKE_SOFT__" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
  <rect x="83" y="42" width="34" height="34" rx="12" fill="url(#gold)" stroke="__STROKE__" stroke-width="4"/>
  <path d="M89 48C96 44 109 44 114 49" fill="none" stroke="url(#highlight)" stroke-width="4" stroke-linecap="round"/>
  <circle cx="100" cy="59" r="9" fill="url(#pearl)" stroke="__STROKE__" stroke-width="2.5"/>
  <circle cx="97" cy="56" r="2.4" fill="#ffffff" opacity="0.85"/>
</svg>`
    const STATUS_BUBBLE_CIRCLE_SVG_TEMPLATE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="__LIGHTEST__"/>
      <stop offset="0.32" stop-color="__LIGHT__"/>
      <stop offset="0.58" stop-color="__BASE__"/>
      <stop offset="0.8" stop-color="__DARK__"/>
      <stop offset="1" stop-color="__LIGHT__"/>
    </linearGradient>
    <radialGradient id="glass" cx="0.32" cy="0.24" r="0.75">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.28"/>
      <stop offset="0.55" stop-color="__LIGHT__" stop-opacity="0.08"/>
      <stop offset="1" stop-color="__BASE__" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bubble" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.85"/>
      <stop offset="0.45" stop-color="__LIGHT__" stop-opacity="0.15"/>
      <stop offset="1" stop-color="__BASE__" stop-opacity="0.35"/>
    </linearGradient>
  </defs>
  <circle cx="100" cy="100" r="92" fill="url(#glass)" stroke="url(#rim)" stroke-width="9"/>
  <circle cx="100" cy="100" r="87" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1.6"/>
  <path d="M26 80C33 51 53 31 82 22" fill="none" stroke="#ffffff" stroke-opacity="0.75" stroke-width="4" stroke-linecap="round"/>
  <path d="M171 124C162 151 141 171 113 181" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="3" stroke-linecap="round"/>
  <circle cx="166" cy="31" r="11" fill="url(#bubble)" stroke="url(#rim)" stroke-width="3"/>
  <circle cx="163" cy="27" r="3" fill="#ffffff" fill-opacity="0.8"/>
  <circle cx="30" cy="150" r="8" fill="url(#bubble)" stroke="url(#rim)" stroke-width="2.5"/>
  <circle cx="28" cy="147" r="2" fill="#ffffff" fill-opacity="0.8"/>
  <circle cx="177" cy="160" r="6" fill="url(#bubble)" stroke="url(#rim)" stroke-width="2"/>
  <circle cx="48" cy="30" r="5" fill="url(#bubble)" stroke="url(#rim)" stroke-width="2"/>
</svg>`
    const STATUS_BUBBLE_SQUARE_SVG_TEMPLATE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="__LIGHTEST__"/>
      <stop offset="0.32" stop-color="__LIGHT__"/>
      <stop offset="0.58" stop-color="__BASE__"/>
      <stop offset="0.8" stop-color="__DARK__"/>
      <stop offset="1" stop-color="__LIGHT__"/>
    </linearGradient>
    <radialGradient id="glass" cx="0.32" cy="0.24" r="0.75">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.28"/>
      <stop offset="0.55" stop-color="__LIGHT__" stop-opacity="0.08"/>
      <stop offset="1" stop-color="__BASE__" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bubble" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.85"/>
      <stop offset="0.45" stop-color="__LIGHT__" stop-opacity="0.15"/>
      <stop offset="1" stop-color="__BASE__" stop-opacity="0.35"/>
    </linearGradient>
  </defs>
  <rect x="16" y="16" width="168" height="168" rx="36" fill="url(#glass)" stroke="url(#rim)" stroke-width="9"/>
  <rect x="21" y="21" width="158" height="158" rx="31" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1.6"/>
  <path d="M43 55C53 39 69 29 88 26" fill="none" stroke="#ffffff" stroke-opacity="0.75" stroke-width="4" stroke-linecap="round"/>
  <path d="M158 146C146 162 130 172 110 175" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="3" stroke-linecap="round"/>
  <circle cx="171" cy="30" r="11" fill="url(#bubble)" stroke="url(#rim)" stroke-width="3"/>
  <circle cx="168" cy="26" r="3" fill="#ffffff" fill-opacity="0.8"/>
  <circle cx="27" cy="155" r="8" fill="url(#bubble)" stroke="url(#rim)" stroke-width="2.5"/>
  <circle cx="25" cy="152" r="2" fill="#ffffff" fill-opacity="0.8"/>
  <circle cx="176" cy="160" r="6" fill="url(#bubble)" stroke="url(#rim)" stroke-width="2"/>
  <circle cx="42" cy="34" r="5" fill="url(#bubble)" stroke="url(#rim)" stroke-width="2"/>
</svg>`
    const logoBowUriCache = new Map()
    const statusFrameUriCache = new Map()
    const CROP_TARGETS = {
      rightPanelBackground: { selector: '[data-session-panel]', fallback: 0.7 },
      composerBackground: { selector: '[data-composer-card]', fallback: 5.5 },
      rightSidebarBackground: { selector: '[data-sidebar-right-panel]', fallback: 1 },
      settingsBackground: { selector: '[data-shortcut-modal="settings"]', fallback: 1 },
    }
    const LABEL_KEYS = ['workspace', 'newSession', 'plugins', 'automation', 'more']
    const AGENT_MODE_KEYS = ['standard', 'chat', 'ptc', 'minimal', 'cordis']
    const ACCESS_MODE_KEYS = ['readOnly', 'workspaceWrite', 'fullAccess', 'auto']
    const AGENT_MODE_DEFS = [
      { id: 'standard', nameKey: 'modes.standard', descriptionKey: 'modes.standardDescription', assetKey: 'modeStandardIcon', names: ['标准模式', 'Standard mode'] },
      { id: 'chat', nameKey: 'modes.chat', descriptionKey: 'modes.chatDescription', assetKey: 'modeChatIcon', names: ['聊天模式', 'Chat mode'] },
      { id: 'ptc', nameKey: 'modes.ptc', descriptionKey: 'modes.ptcDescription', assetKey: 'modePtcIcon', names: ['PTC 模式', 'PTC mode'] },
      { id: 'minimal', nameKey: 'modes.minimal', descriptionKey: 'modes.minimalDescription', assetKey: 'modeMinimalIcon', names: ['极简模式', 'Minimal mode'] },
      { id: 'cordis', nameKey: 'modes.cordis', descriptionKey: 'modes.cordisDescription', assetKey: 'modeCordisIcon', names: ['创造模式', 'Creator mode'] },
    ]
    const ACCESS_MODE_DEFS = [
      { id: 'read-only', nameKey: 'readOnly', labelKey: 'modes.readOnly', assetKey: 'accessReadOnlyIcon', names: ['仅可查看', 'Read Only'] },
      { id: 'workspace-write', nameKey: 'workspaceWrite', labelKey: 'modes.workspaceWrite', assetKey: 'accessWorkspaceWriteIcon', names: ['工作区内修改', 'Workspace Write'] },
      { id: 'danger-full-access', nameKey: 'fullAccess', labelKey: 'modes.fullAccess', assetKey: 'accessFullAccessIcon', names: ['完全权限', 'Full access'] },
      { id: 'auto', nameKey: 'auto', labelKey: 'modes.auto', assetKey: 'accessAutoIcon', names: ['自动审查', 'Auto review'] },
    ]
    const SETTINGS_NAV_KEYS = ['account', 'general', 'models', 'agentPresets', 'remoteConnection', 'workshop']
    const SETTINGS_NAV_DEFS = [
      { id: 'account', nameKey: 'settingsNav.account', assetKey: 'settingsNavAccountIcon', names: ['账号与余额', 'Account'] },
      { id: 'general', nameKey: 'settingsNav.general', assetKey: 'settingsNavGeneralIcon', names: ['通用设置', 'General'] },
      { id: 'models', nameKey: 'settingsNav.models', assetKey: 'settingsNavModelsIcon', names: ['模型', 'Models'] },
      { id: 'agentPresets', nameKey: 'settingsNav.agentPresets', assetKey: 'settingsNavAgentPresetIcon', names: ['Agent 预设', 'Agent presets'] },
      { id: 'remoteConnection', nameKey: 'settingsNav.remoteConnection', assetKey: 'settingsNavRemoteIcon', names: ['远程连接', 'Remote connection'] },
      { id: 'workshop', nameKey: 'settingsNav.workshop', assetKey: 'sectionIcon', names: ['大肥鱼工坊', 'Big Fish workshop'] },
    ]
    const ACCOUNT_MENU_KEYS = ['settings', 'contact', 'signOut', 'signIn']
    const ACCOUNT_MENU_DEFS = [
      { id: 'settings', nameKey: 'accountMenu.settings', assetKey: 'accountMenuSettingsIcon', names: ['设置', 'Settings'] },
      { id: 'contact', nameKey: 'accountMenu.contact', assetKey: 'accountMenuContactIcon', names: ['意见反馈', 'Feedback'] },
      { id: 'signOut', nameKey: 'accountMenu.signOut', assetKey: 'accountMenuSignOutIcon', names: ['退出登录', 'Sign out'] },
      { id: 'signIn', nameKey: 'accountMenu.signIn', assetKey: 'accountMenuSignInIcon', names: ['登录', 'Sign in'] },
    ]
    const WORKSPACE_HEADER_KEYS = ['title', 'search', 'viewOptions', 'add']
    const WORKSPACE_HEADER_ICON_DEFS = [
      { id: 'search', nameKey: 'workspaceHeader.search', assetKey: 'workspaceSearchIcon', iconAttr: 'dsw-icon-search-outline-regular' },
      { id: 'viewOptions', nameKey: 'workspaceHeader.viewOptions', assetKey: 'workspaceViewOptionsIcon', iconAttr: 'dsw-icon-sliders-two-outline-regular' },
      { id: 'add', nameKey: 'workspaceHeader.add', assetKey: 'workspaceAddIcon', iconAttr: 'dsw-icon-project-add-outline-regular' },
    ]
    const AGENT_PRESET_ICON = 'dsw-icon-agent-preset-outline-regular'
    const AGENT_PRESET_ICON_MASK = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEuMyI+PHBhdGggZD0iTTYuNTE4NjcgMTIuMzI4MkM3LjI5ODE2IDEyLjYwMTEgOC4xNjQ3NSAxMi42NTE0IDkuMDIyNjkgMTIuNDIxNkM5LjU3ODc5IDEyLjI3MjYgMTAuMDc4NCAxMi4wMTg1IDEwLjUwODcgMTEuNjg4OEMxMC43ODE5IDEyLjA1NTUgMTEuMTYwNiAxMi4zMzA0IDExLjU5MTMgMTIuNDgwNUMxMC45Njg4IDEzLjAyOSAxMC4yMTQ5IDEzLjQ0NzggOS4zNTkxMSAxMy42NzcxQzguMTM5NDYgMTQuMDAzOCA2LjkwNjMyIDEzLjg5NzEgNS44MjEyNiAxMy40NTMzQzYuMTU4MjEgMTMuMTU2MiA2LjQwMjEgMTIuNzY1MiA2LjUxODY3IDEyLjMyODJaTTkuMTc2MjkgMi44OTQwOUMxMS4xMTAxIDMuMzQ0MzMgMTIuNzM5IDQuODE4NzIgMTMuMjg4OSA2Ljg3MDQzQzEzLjQyMTkgNy4zNjY1IDEzLjQ4MTEgNy44NjQ5IDEzLjQ3NzQgOC4zNTQ2NkMxMy4wOTI0IDguMTMyMTMgMTIuNjQyMiA4LjAxODM3IDEyLjE3NDEgOC4wNTI3NkwxMi4xNzExIDguMDUyNTdDMTIuMTUzOSA3Ljc3MTk5IDEyLjEwOSA3LjQ4ODg5IDEyLjAzMzQgNy4yMDY4NEMxMS42MzYzIDUuNzI1MzMgMTAuNTA0OCA0LjYzNzIgOS4xMzU0OSA0LjIyODQ0QzkuMjU1NTkgMy44NzY2NyA5LjI5MjE0IDMuNDkwODcgOS4yMjMwOSAzLjA5ODkyQzkuMjEwOCAzLjAyOTIyIDkuMTk0NTEgMi45NjEwOCA5LjE3NjI5IDIuODk0MDlaTTQuNzMxMSAzLjg5MTA3TDQuNzgzMDIgNC4xMTg3OUM0Ljg3NjQ4IDQuNDQ4OCA1LjA0MTQ2IDQuNzQyNjMgNS4yNTU3OSA0Ljk4ODk2QzMuOTgwNzggNi4wMTM1NSAzLjM1ODQ4IDcuNzI5MDQgMy44MDg5IDkuNDEwNTlDMy44MTgyOCA5LjQ0NTU5IDMuODI4NjYgOS40ODAyNSAzLjgzODg1IDkuNTE0NzlDMy4zODIxNyA5LjYxMjY4IDIuOTg1NDggOS44NDEzNyAyLjY4MTA3IDEwLjE1NTZDMi42MzQxNCAxMC4wMjIgMi41ODk3IDkuODg2MzIgMi41NTI0NCA5Ljc0NzI2QzEuOTMzMDEgNy40MzQ4OSAyLjg2NzE3IDUuMDcxNzMgNC43MTUwNCAzLjc2Njk3TDQuNzMxMSAzLjg5MTA3WiIgZmlsbD0iIzAwMCI+PC9wYXRoPjxwYXRoIHZlY3Rvci1lZmZlY3Q9Im5vbi1zY2FsaW5nLXN0cm9rZSIgZD0iTTcuOTkxMzYgNS4yODEwNUM4Ljg3NTAxIDUuMjgxMDUgOS41OTEzNiA0LjU2NDcxIDkuNTkxMzYgMy42ODEwNUM5LjU5MTM2IDIuNzk3NCA4Ljg3NTAxIDIuMDgxMDUgNy45OTEzNiAyLjA4MTA1QzcuMTA3NyAyLjA4MTA1IDYuMzkxMzYgMi43OTc0IDYuMzkxMzYgMy42ODEwNUM2LjM5MTM2IDQuNTY0NzEgNy4xMDc3IDUuMjgxMDUgNy45OTEzNiA1LjI4MTA1WiIgc3Ryb2tlPSIjMDAwIj48L3BhdGg+PHBhdGggdmVjdG9yLWVmZmVjdD0ibm9uLXNjYWxpbmctc3Ryb2tlIiBkPSJNMy45NDAwOSAxMi45NDE3QzQuODIzNzQgMTIuOTQxNyA1LjU0MDA5IDEyLjIyNTQgNS41NDAwOSAxMS4zNDE3QzUuNTQwMDkgMTAuNDU4IDQuODIzNzQgOS43NDE3IDMuOTQwMDkgOS43NDE3QzMuMDU2NDMgOS43NDE3IDIuMzQwMDkgMTAuNDU4IDIuMzQwMDkgMTEuMzQxN0MyLjM0MDA5IDEyLjIyNTQgMy4wNTY0MyAxMi45NDE3IDMuOTQwMDkgMTIuOTQxN1oiIHN0cm9rZT0iIzAwMCI+PC9wYXRoPjxwYXRoIHZlY3Rvci1lZmZlY3Q9Im5vbi1zY2FsaW5nLXN0cm9rZSIgZD0iTTEyLjA4NTEgMTIuOTQxN0MxMi45Njg4IDEyLjk0MTcgMTMuNjg1MSAxMi4yMjU0IDEzLjY4NTEgMTEuMzQxN0MxMy42ODUxIDEwLjQ1OCAxMi45Njg4IDkuNzQxNyAxMi4wODUxIDkuNzQxN0MxMS4yMDE1IDkuNzQxNyAxMC40ODUxIDEwLjQ1OCAxMC40ODUxIDExLjM0MTdDMTAuNDg1MSAxMi4yMjU0IDExLjIwMTUgMTIuOTQxNyAxMi4wODUxIDEyLjk0MTdaIiBzdHJva2U9IiMwMDAiPjwvcGF0aD48L3N2Zz4='
    const UI_COLOR_KEYS = [
      'settingsNavActiveBg',
      'settingsNavActiveText',
      'settingsNavIdleText',
      'settingsNavHoverBg',
      'selectedOptionBg',
      'selectedOptionBorder',
      'settingsCardBg',
      'settingsCardBorder',
      'settingsInputBg',
      'settingsInputBorder',
      'settingsTextPrimary',
      'settingsTextSecondary',
      'settingsTextMuted',
      'settingsButtonBg',
      'settingsButtonBorder',
      'settingsButtonText',
      'changedFilesFill',
      'changedFilesBorder',
      'composerPlusBg',
      'composerPlusIcon',
      'sidebarToggleColor',
      'sessionPanelToggleColor',
      'headerMoreColor',
      'sidebarMoreColor',
      'statsTextColor',
      'contextMeterColor',
      'viewTabsColor',
      'sentMessageTimeColor',
      'sentMessageActionColor',
      'environmentTitleColor',
      'backgroundJobsTitleColor',
      'environmentFileIconColor',
      'environmentFileTimeColor',
      'environmentTextColor',
      'environmentRowHoverBgColor',
      'sidebarSessionTextColor',
      'sidebarSessionHoverBgColor',
      'conversationTextColor',
      'conversationBlockBgColor',
      'inlineCodeBgColor',
      'inlineCodeTextColor',
      'codeBlockBgColor',
      'tooltipBgColor',
      'tooltipTextColor',
    ]
    const UI_COLOR_DEFAULTS = Object.fromEntries(UI_COLOR_KEYS.map((key) => [key, '']))
    const UI_COLOR_PREVIEWS = {
      settingsNavActiveBg: 'var(--dsw-specific-sidebar-nav-item-active)',
      settingsNavActiveText: 'var(--dsw-alias-label-primary)',
      settingsNavIdleText: 'var(--dsw-alias-label-secondary)',
      settingsNavHoverBg: 'var(--dsw-alias-interactive-bg-hover)',
      selectedOptionBg: 'var(--dsw-alias-appearance-selected-fill)',
      selectedOptionBorder: 'var(--dsw-alias-appearance-selected-border)',
      settingsCardBg: 'var(--dsw-alias-settings-card-fill)',
      settingsCardBorder: 'var(--dsw-alias-settings-card-stroke)',
      settingsInputBg: 'var(--dsw-specific-input-major)',
      settingsInputBorder: 'var(--dsw-alias-border-l2)',
      settingsTextPrimary: 'var(--dsw-alias-label-primary)',
      settingsTextSecondary: 'var(--dsw-alias-label-secondary)',
      settingsTextMuted: 'var(--dsw-alias-label-tertiary)',
      settingsButtonBg: 'color-mix(in srgb, var(--dsw-alias-state-business-primary) 20%, transparent)',
      settingsButtonBorder: 'color-mix(in srgb, var(--dsw-alias-state-business-primary) 38%, transparent)',
      settingsButtonText: 'var(--dsw-alias-label-primary)',
      changedFilesFill: 'var(--dsw-alias-card-fill)',
      changedFilesBorder: 'var(--dsw-alias-border-l2)',
      composerPlusBg: 'var(--dsw-specific-selector)',
      composerPlusIcon: 'var(--dsw-alias-label-primary)',
      sidebarToggleColor: 'var(--dsw-alias-label-secondary)',
      sessionPanelToggleColor: 'var(--dsw-alias-label-secondary)',
      headerMoreColor: 'var(--dsw-alias-label-secondary)',
      sidebarMoreColor: 'var(--dsw-alias-label-secondary)',
      statsTextColor: 'var(--dsw-alias-label-tertiary)',
      contextMeterColor: 'var(--dsw-alias-label-tertiary)',
      viewTabsColor: 'var(--dsw-alias-label-secondary)',
      sentMessageTimeColor: 'var(--dsw-alias-label-tertiary)',
      sentMessageActionColor: 'var(--dsw-alias-label-tertiary)',
      environmentTitleColor: 'var(--dsw-alias-label-secondary)',
      backgroundJobsTitleColor: 'var(--dsw-alias-label-secondary)',
      environmentFileIconColor: 'var(--dsw-alias-label-secondary)',
      environmentFileTimeColor: 'var(--dsw-alias-label-tertiary)',
      environmentTextColor: 'var(--dsw-alias-label-primary)',
      environmentRowHoverBgColor: 'var(--dsw-alias-interactive-bg-hover)',
      sidebarSessionTextColor: 'var(--dsw-alias-label-primary)',
      sidebarSessionHoverBgColor: 'var(--dsw-alias-interactive-bg-hover)',
      conversationTextColor: 'var(--dsw-alias-label-primary)',
      conversationBlockBgColor: 'var(--dsw-specific-bubble)',
      inlineCodeBgColor: 'var(--dsw-alias-state-business-primary)',
      inlineCodeTextColor: 'var(--dsw-alias-label-primary)',
      codeBlockBgColor: 'var(--dsw-alias-markdown-code-block)',
      tooltipBgColor: 'var(--dsw-alias-tooltip-bg)',
      tooltipTextColor: 'var(--dsw-alias-tooltip-label)',
    }
    const BATCH_STYLE_TARGETS = [
      {
        key: 'settingsNavActiveBg',
        label: 'batch.target.settingsNavActiveBg',
        colorKey: 'settingsNavActiveBg',
        opacityKey: 'settingsNavActiveBgOpacity',
        blurKey: 'settingsNavActiveBgBlur',
      },
      {
        key: 'selectedOptionBg',
        label: 'batch.target.selectedOptionBg',
        colorKey: 'selectedOptionBg',
        opacityKey: 'selectedOptionBgOpacity',
        blurKey: 'selectedOptionBgBlur',
      },
      {
        key: 'settingsCardBg',
        label: 'batch.target.settingsCardBg',
        colorKey: 'settingsCardBg',
        opacityKey: 'settingsCardOpacity',
        blurKey: 'settingsCardBlur',
      },
      {
        key: 'settingsInputBg',
        label: 'batch.target.settingsInputBg',
        colorKey: 'settingsInputBg',
        opacityKey: 'settingsInputBgOpacity',
        blurKey: 'settingsInputBgBlur',
      },
      {
        key: 'changedFilesFill',
        label: 'batch.target.changedFilesFill',
        colorKey: 'changedFilesFill',
        opacityKey: 'changedFilesOpacity',
        blurKey: 'changedFilesBlur',
      },
      {
        key: 'composerPlusBg',
        label: 'batch.target.composerPlusBg',
        colorKey: 'composerPlusBg',
        opacityKey: 'composerPlusBgOpacity',
        blurKey: 'composerPlusBgBlur',
      },
    ]
    const COLOR_PALETTE = [
      '#f8e45c', '#f6d32d', '#d9b877', '#deba75', '#c9a45c', '#8b5a2b',
      '#071322', '#0f2741', '#163a5d', '#23669e', '#7fc5ff', '#eaf3ff',
      '#0b2036', '#4a6887', '#a5c0df', '#7e9cbd', '#ffffff', '#000000',
      '#ff6b6b', '#f97316', '#facc15', '#22c55e', '#06b6d4', '#6366f1',
      '#a855f7', '#ec4899', '#14b8a6', '#84cc16',
    ]
    const MAX_IMAGE_BYTES = 20 * 1024 * 1024
    const MAX_VIDEO_BYTES = 512 * 1024 * 1024
    const MAX_FONT_BYTES = 20 * 1024 * 1024
    const ALLOWED_IMAGE_TYPES = new Set([
      'image/gif',
      'image/webp',
      'image/png',
      'image/jpeg',
      'image/avif',
      'image/apng',
    ])
    const ALLOWED_VIDEO_TYPES = new Set([
      'video/mp4',
      'video/webm',
      'video/ogg',
      'video/quicktime',
    ])
    const IMAGE_ACCEPT = [...ALLOWED_IMAGE_TYPES].join(',')
    const VIDEO_ACCEPT = [...ALLOWED_VIDEO_TYPES].join(',')
    const MEDIA_ACCEPT = `${IMAGE_ACCEPT},${VIDEO_ACCEPT}`
    const STATIC_IMAGE_ACCEPT = 'image/png,image/jpeg,image/webp,image/avif'
    const ALLOWED_FONT_TYPES = new Set([
      'font/woff2',
      'font/woff',
      'font/ttf',
      'font/otf',
      'application/font-woff',
      'application/font-woff2',
      'application/x-font-ttf',
      'application/x-font-otf',
      'application/octet-stream',
    ])
    const FONT_ACCEPT = '.woff2,.woff,.ttf,.otf,font/woff2,font/woff,font/ttf,font/otf'

    // Generated from theme/builtin-themes.json, theme/theme-custom.css and theme/asset-urls.json.
    // Keep the theme folder as the source of truth; update this block when the built-in theme changes.
    const BUILTIN_THEME_PACK = {"version":2,"activeThemeKey":"大肥鱼·深海工坊","themes":{"原版黑色":{"name":"原版黑色","builtIn":true,"appearance":{"variables":{},"backdrop":{"fit":"cover","blur":0,"opacity":80},"brand":{"name":"","hideName":false,"nameStyle":"text"},"hero":{"headline":"","hideCode":false}},"customCssFile":null,"assets":{}},"暖纸":{"name":"暖纸","builtIn":true,"appearance":{"variables":{"--dsw-alias-bg-base":{"light":"#faf9f5","dark":"#262624"},"--dsw-alias-bg-layer-1":{"light":"#ffffff","dark":"#30302e"},"--dsw-alias-bg-layer-2":{"light":"#ffffff","dark":"#30302e"},"--dsw-alias-bg-layer-3":{"light":"#ffffff","dark":"#3a3a37"},"--dsw-alias-bg-overlay":{"light":"#f0eee6","dark":"#3a3a37"},"--dsw-alias-bg-module-platform":{"light":"#f5f4ed","dark":"#1f1e1d"},"--dsw-specific-sidebar-fill":{"light":"#f5f4ed","dark":"#1f1e1d"},"--dsw-specific-sidebar-nav-item-active":{"light":"#ebe9e0","dark":"#30302e"},"--dsw-specific-input-major":{"light":"#ffffff","dark":"#30302e"},"--dsw-specific-bubble":{"light":"#f0eee6","dark":"#141413"},"--dsw-specific-menu":{"light":"rgba(255, 255, 255, 0.96)","dark":"rgba(48, 48, 46, 0.96)"},"--dsw-specific-selector":{"light":"#f0eee6","dark":"#30302e"},"--dsw-specific-tip":{"light":"#f0eee6","dark":"#30302e"},"--dsw-alias-bg-skeleton":{"light":"rgba(31, 30, 29, 0.05)","dark":"rgba(250, 249, 245, 0.06)"},"--dsw-alias-label-primary":{"light":"#141413","dark":"#faf9f5"},"--dsw-alias-label-primary-dimmed":{"light":"#2b2a27","dark":"#e8e6dc"},"--dsw-alias-label-secondary":{"light":"#3d3d3a","dark":"#c2c0b6"},"--dsw-alias-label-tertiary":{"light":"#73726c","dark":"#9c9a92"},"--dsw-alias-label-caption":{"light":"#9c9a92","dark":"#73726c"},"--dsw-alias-label-primary-foreground":{"light":"#ffffff","dark":"#141413"},"--dsw-alias-border-l1":{"light":"rgba(31, 30, 29, 0.05)","dark":"rgba(250, 249, 245, 0.05)"},"--dsw-alias-border-l2":{"light":"rgba(31, 30, 29, 0.1)","dark":"rgba(250, 249, 245, 0.1)"},"--dsw-alias-border-l3":{"light":"rgba(31, 30, 29, 0.14)","dark":"rgba(250, 249, 245, 0.14)"},"--dsw-alias-border-l4":{"light":"rgba(31, 30, 29, 0.18)","dark":"rgba(250, 249, 245, 0.18)"},"--dsw-alias-brand-primary":{"light":"#1f1e1d","dark":"#faf9f5"},"--dsw-alias-button-primary-fill":{"light":"#1f1e1d","dark":"#faf9f5"},"--dsw-alias-button-primary-hover":{"light":"#3d3d3a","dark":"#e8e6dc"},"--dsw-alias-button-info-fill":{"light":"#c6613f","dark":"#d97757"},"--dsw-alias-button-info-hover":{"light":"#b05730","dark":"#e08a6d"},"--dsw-alias-state-business-primary":{"light":"#c6613f","dark":"#d97757"},"--dsw-alias-state-business-tertiary":{"light":"#f5e3da","dark":"#4a3129"},"--dsw-alias-interactive-bg-hover":{"light":"rgba(31, 30, 29, 0.05)","dark":"rgba(250, 249, 245, 0.06)"},"--dsw-alias-interactive-bg-active":{"light":"rgba(31, 30, 29, 0.09)","dark":"rgba(250, 249, 245, 0.1)"},"--dsw-alias-interactive-bg-hover-solid":{"light":"#f0eee6","dark":"#3a3a37"},"--dsw-alias-button-ghost-active-fill":{"light":"#ebe9e0","dark":"#3a3a37"},"--dsw-alias-button-ghost-active-hover":{"light":"#e5e2d8","dark":"#44443f"},"--dsw-alias-button-ghost-active-border":{"light":"#b4b2a7","dark":"#73726c"},"--dsw-specific-sidebar-tint":{"light":"#f5f4ed","dark":"#1f1e1d"},"--dsw-specific-sidebar-glass-fill":{"light":"rgba(255, 255, 255, 0.6)","dark":"rgba(250, 249, 245, 0.1)"},"--dsw-specific-sidebar-glass-hover":{"light":"rgba(255, 255, 255, 0.4)","dark":"rgba(250, 249, 245, 0.15)"},"--dsw-specific-sidebar-wash-top":{"light":"transparent","dark":"transparent"},"--dsw-specific-sidebar-wash-top-clear":{"light":"transparent","dark":"transparent"},"--dsw-specific-sidebar-wash-bottom":{"light":"transparent","dark":"transparent"},"--dsw-specific-sidebar-wash-bottom-clear":{"light":"transparent","dark":"transparent"},"--dsh-sidebar-label-gap":"10px","--custom-themes-new-session-height":"32px","--custom-themes-new-session-border":"none","--custom-themes-new-session-fill":"transparent","--dsh-chat-user-width":"768px","--dsl-markdown-paragraph-gap":"12px","--custom-themes-reply-font":"'Tiempos Text', 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', serif","--custom-themes-heading-weight":"600","--custom-themes-bubble-radius":"12px","--custom-themes-composer-radius":"20px","--custom-themes-send-radius":"8px","--custom-themes-button-height":"32px","--custom-themes-button-padding":"12px","--custom-themes-button-weight":"500","--dsw-radius-sm":"6px","--dsw-radius-md":"8px","--dsw-radius-lg":"12px","--dsw-radius-xl":"16px","--dsw-radius-panel":"20px","--dsw-alias-card-fill":{"light":"#f0eee6","dark":"#30302e"},"--dsw-alias-card-fill-hover":{"light":"#e5e2d8","dark":"#3a3a37"},"--dsw-alias-card-tile-fill":{"light":"rgba(31, 30, 29, 0.05)","dark":"rgba(250, 249, 245, 0.06)"},"--dsw-alias-hovercard-bg":{"light":"#f0eee6","dark":"#30302e"},"--dsw-alias-appearance-selected-fill":{"light":"#e5e2d8","dark":"#3a3a37"},"--dsw-alias-appearance-selected-border":{"light":"#b4b2a7","dark":"#73726c"}},"backdrop":{"fit":"cover","blur":0,"opacity":80},"brand":{"name":"","hideName":false,"nameStyle":"text"},"hero":{"headline":"","hideCode":false}},"customCssFile":null,"assets":{}},"大肥鱼·深海工坊":{"name":"大肥鱼·深海工坊","builtIn":true,"appearance":{"variables":{"--dsw-alias-bg-base":{"light":"#f2f7ff","dark":"#071322"},"--dsw-specific-sidebar-fill":{"light":"#e8f1fc","dark":"#091a2d"},"--dsw-specific-sidebar-nav-item-active":{"light":"#d6e7fb","dark":"#163a5d"},"--dsw-specific-input-major":{"light":"#fbfdff","dark":"#0c2238"},"--dsw-specific-bubble":{"light":"#dbeaff","dark":"#153a5e"},"--dsw-alias-bg-layer-1":{"light":"#fbfdff","dark":"#0a1a2b"},"--dsw-alias-bg-layer-2":{"light":"#f4f9ff","dark":"#0d2136"},"--dsw-alias-bg-layer-3":{"light":"#ecf5ff","dark":"#122b45"},"--dsw-alias-bg-module-platform":{"light":"#f6faff","dark":"#0b1c2f"},"--dsw-alias-bg-overlay":{"light":"#ffffff","dark":"#071522"},"--dsw-specific-menu":{"light":"#fbfdff","dark":"#0d2237"},"--dsw-specific-selector":{"light":"#f3f9ff","dark":"#0f2741"},"--dsw-specific-tip":{"light":"#e8f2ff","dark":"#12304c"},"--dsw-alias-bg-skeleton":{"light":"#dbe8f7","dark":"#17314b"},"--dsw-alias-label-primary":{"light":"#0b2036","dark":"#eaf3ff"},"--dsw-alias-label-primary-dimmed":{"light":"#284664","dark":"#c9dcf3"},"--dsw-alias-label-secondary":{"light":"#4a6887","dark":"#a5c0df"},"--dsw-alias-label-tertiary":{"light":"#6f8aa6","dark":"#7e9cbd"},"--dsw-alias-label-caption":{"light":"#8297ae","dark":"#6d889f"},"--dsw-alias-label-primary-foreground":{"light":"#ffffff","dark":"#071322"},"--dsw-alias-border-l1":{"light":"rgba(30, 67, 107, 0.10)","dark":"rgba(158, 196, 232, 0.10)"},"--dsw-alias-border-l2":{"light":"rgba(30, 67, 107, 0.16)","dark":"rgba(158, 196, 232, 0.16)"},"--dsw-alias-border-l3":{"light":"rgba(30, 67, 107, 0.24)","dark":"rgba(158, 196, 232, 0.24)"},"--dsw-alias-border-l4":{"light":"rgba(30, 67, 107, 0.34)","dark":"rgba(201, 164, 92, 0.40)"},"--dsw-alias-brand-primary":{"light":"#235f9c","dark":"#7fc5ff"},"--dsw-alias-button-primary-fill":{"light":"#286ba1","dark":"#2f73aa"},"--dsw-alias-button-primary-hover":{"light":"#3381bb","dark":"#3a86c2"},"--dsw-alias-button-info-fill":{"light":"#a77b36","dark":"#c8a45c"},"--dsw-alias-button-info-hover":{"light":"#b98d45","dark":"#dab875"},"--dsw-alias-state-business-primary":{"light":"#23669e","dark":"#8bd0ff"},"--dsw-alias-state-business-tertiary":{"light":"rgba(43, 117, 178, 0.12)","dark":"rgba(61, 141, 205, 0.22)"},"--dsw-alias-interactive-bg-hover":{"light":"rgba(31, 97, 150, 0.07)","dark":"rgba(127, 197, 255, 0.10)"},"--dsw-alias-interactive-bg-active":{"light":"rgba(31, 97, 150, 0.12)","dark":"rgba(127, 197, 255, 0.16)"},"--dsw-alias-interactive-bg-hover-solid":{"light":"#e1edf9","dark":"#12304a"},"--dsw-alias-button-ghost-active-fill":{"light":"rgba(180, 138, 68, 0.14)","dark":"rgba(201, 164, 92, 0.16)"},"--dsw-alias-button-ghost-active-hover":{"light":"rgba(180, 138, 68, 0.22)","dark":"rgba(201, 164, 92, 0.24)"},"--dsw-alias-button-ghost-active-border":{"light":"rgba(168, 126, 59, 0.45)","dark":"rgba(201, 164, 92, 0.55)"},"--dsw-specific-sidebar-tint":{"light":"#edf5ff","dark":"#0a1c30"},"--dsw-specific-sidebar-glass-fill":{"light":"rgba(255, 255, 255, 0.55)","dark":"rgba(132, 176, 224, 0.10)"},"--dsw-specific-sidebar-glass-hover":{"light":"rgba(255, 255, 255, 0.80)","dark":"rgba(132, 176, 224, 0.16)"},"--dsw-specific-sidebar-wash-top":{"light":"rgba(242, 247, 255, 0.95)","dark":"rgba(7, 19, 34, 0.92)"},"--dsw-specific-sidebar-wash-top-clear":{"light":"rgba(242, 247, 255, 0)","dark":"rgba(7, 19, 34, 0)"},"--dsw-specific-sidebar-wash-bottom":{"light":"rgba(242, 247, 255, 0.95)","dark":"rgba(7, 19, 34, 0.92)"},"--dsw-specific-sidebar-wash-bottom-clear":{"light":"rgba(242, 247, 255, 0)","dark":"rgba(7, 19, 34, 0)"},"--dsw-alias-card-fill":{"light":"#ecf5ff","dark":"#122b45"},"--dsw-alias-card-fill-hover":{"light":"#e1edf9","dark":"#193a59"},"--dsw-alias-card-tile-fill":{"light":"rgba(30, 67, 107, 0.08)","dark":"rgba(127, 197, 255, 0.12)"},"--dsw-alias-hovercard-bg":{"light":"#f4f9ff","dark":"#0d2136"},"--dsw-alias-appearance-selected-fill":{"light":"#dcecff","dark":"rgba(61, 141, 205, 0.22)"},"--dsw-alias-appearance-selected-border":{"light":"#b58f4b","dark":"#c9a45c"}},"backdrop":{"fit":"cover","blur":0,"opacity":10},"brand":{"name":"大肥鱼","hideName":false,"nameStyle":"badge"},"hero":{"headline":"大肥鱼 · 深海工坊","hideCode":true}},"customCssFile":"theme-custom.css","assets":{"themeBackdrop":"theme-backdrop.webp","brandLogo":"theme-logo.png","heroImage":"theme-chibi.png","settingsBackground":"settings-background.webp","brandFont":"fonts/ZCOOLKuaiLe-Regular.ttf","rightGuideFilesIcon":"right-guide-explorer.webp","rightGuideTerminalIcon":"right-guide-terminal.webp","rightGuideMoreIcon":"right-guide-toolbox.webp","statusIcon":"status-smile.webp","composerSendSending":"composer-sending-choked.webp","composerSendStop":"composer-stop-rice.webp","suffixSwitchIcon":"switch-dafeiyu-like.png"}}},"workshopPresets":{"大肥鱼·深海工坊":{"labels":{"workspace":"餐桌","newSession":"再来一碗","plugins":"插件","automation":"自动化任务","more":"更多"},"backgroundMotion":false,"borderColor":"#f8e45c","cornerColor":"#f6d32d","brandAlign":"center","environmentGlassBlur":0,"composerGlassBlur":5,"rightSidebarButtonOpacity":19,"settingsBackgroundBlur":0,"settingsCardOpacity":5,"changedFilesOpacity":100,"changedFilesBlur":0,"userBubbleOpacity":20,"brandLogoSize":40,"thinking":{"phrases":"正在吞噬白米饭；干饭！干饭！；今天的饭好香～；最喜欢主人了！","showTimer":true,"iconHeight":40},"badge":{"enabled":true,"background":"#f9f06b","text":"#99c1f1","backgroundOpacity":0,"borderColor":"#f8e45c","position":"center","autoLength":false,"length":157},"composerBorderColor":"#f8e45c","composerBorderOpacity":58,"uiColors":{"settingsNavActiveBg":"","settingsNavActiveText":"","settingsNavIdleText":"","settingsNavHoverBg":"","settingsCardBg":"","settingsCardBorder":"","settingsInputBg":"","settingsInputBorder":"","settingsTextPrimary":"","settingsTextSecondary":"","settingsTextMuted":"","changedFilesFill":"","changedFilesBorder":"","composerPlusBg":"","composerPlusIcon":"","selectedOptionBg":"","selectedOptionBorder":""}},"原版黑色":{"labels":{"workspace":"餐桌","newSession":"再来一碗","plugins":"插件","automation":"自动化任务","more":"更多"},"backgroundMotion":false,"borderColor":"#deba75","cornerColor":"#deba75","brandAlign":"center","environmentGlassBlur":0,"composerGlassBlur":0,"rightSidebarButtonOpacity":100,"settingsBackgroundBlur":0,"settingsCardOpacity":100,"changedFilesOpacity":100,"changedFilesBlur":0,"userBubbleOpacity":100,"brandLogoSize":40,"thinking":{"phrases":"正在吞噬白米饭","showTimer":true,"iconHeight":40},"badge":{"enabled":false,"background":"#c9a45c","text":"#071322","backgroundOpacity":100,"borderColor":"#deba75","position":"center","autoLength":true,"length":160},"composerBorderColor":"#deba75","composerBorderOpacity":0,"uiColors":{"settingsNavActiveBg":"","settingsNavActiveText":"","settingsNavIdleText":"","settingsNavHoverBg":"","settingsCardBg":"","settingsCardBorder":"","settingsInputBg":"","settingsInputBorder":"","settingsTextPrimary":"","settingsTextSecondary":"","settingsTextMuted":"","changedFilesFill":"","changedFilesBorder":"","composerPlusBg":"","composerPlusIcon":"","selectedOptionBg":"","selectedOptionBorder":""}},"暖纸":{"labels":{"workspace":"餐桌","newSession":"再来一碗","plugins":"插件","automation":"自动化任务","more":"更多"},"backgroundMotion":false,"borderColor":"#deba75","cornerColor":"#deba75","brandAlign":"center","environmentGlassBlur":0,"composerGlassBlur":0,"rightSidebarButtonOpacity":100,"settingsBackgroundBlur":0,"settingsCardOpacity":100,"changedFilesOpacity":100,"changedFilesBlur":0,"userBubbleOpacity":100,"brandLogoSize":40,"thinking":{"phrases":"正在吞噬白米饭","showTimer":true,"iconHeight":40},"badge":{"enabled":false,"background":"#c9a45c","text":"#071322","backgroundOpacity":0,"borderColor":"#deba75","position":"center","autoLength":true,"length":160},"composerBorderColor":"#deba75","composerBorderOpacity":0,"uiColors":{"settingsNavActiveBg":"","settingsNavActiveText":"","settingsNavIdleText":"","settingsNavHoverBg":"","settingsCardBg":"","settingsCardBorder":"","settingsInputBg":"","settingsInputBorder":"","settingsTextPrimary":"","settingsTextSecondary":"","settingsTextMuted":"","changedFilesFill":"","changedFilesBorder":"","composerPlusBg":"","composerPlusIcon":"","selectedOptionBg":"","selectedOptionBorder":""}}}}
    const BUILTIN_THEME_CSS = {"大肥鱼·深海工坊":"\n/* Dafeiyu · Deep Sea Atelier custom layer (performance-tuned) */\n:root {\n  --dfy-gold: #d9b877;\n  --dfy-gold-bright: #f0d59a;\n  --dfy-gold-line: rgba(222, 186, 117, 0.58);\n  --dfy-bowl-empty: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CjxkZWZzPgogIDxsaW5lYXJHcmFkaWVudCBpZD0iaXJvbiIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjN2I4Nzk0Ii8+CiAgICA8c3RvcCBvZmZzZXQ9IjAuNDUiIHN0b3AtY29sb3I9IiMzYTQ0NTAiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzExMTgyMSIvPgogIDwvbGluZWFyR3JhZGllbnQ+CiAgPGxpbmVhckdyYWRpZW50IGlkPSJyaW0iIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIwIj4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzg3NjkzYyIvPgogICAgPHN0b3Agb2Zmc2V0PSIwLjUiIHN0b3AtY29sb3I9IiNmNGQ5OWUiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzlkN2M0MyIvPgogIDwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHBhdGggZD0iTTYgMjlDOCA0MyAxNyA1NyAzMiA1N3MyNC0xNCAyNi0yOFoiIGZpbGw9InVybCgjaXJvbikiIHN0cm9rZT0iIzFhMjIyZCIgc3Ryb2tlLXdpZHRoPSIxIi8+CjxwYXRoIGQ9Ik0xNCAzN2MzIDEwIDggMTQgMTUgMTciIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjJjNCIgc3Ryb2tlLW9wYWNpdHk9Ii40NSIgc3Ryb2tlLXdpZHRoPSIxLjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8ZWxsaXBzZSBjeD0iMzIiIGN5PSIyOSIgcng9IjI2IiByeT0iNi41IiBmaWxsPSIjMDkxMjFiIiBzdHJva2U9InVybCgjcmltKSIgc3Ryb2tlLXdpZHRoPSIyLjIiLz4KPGVsbGlwc2UgY3g9IjMyIiBjeT0iMzAuMiIgcng9IjIwIiByeT0iNCIgZmlsbD0iIzA0MGExMCIvPgo8ZWxsaXBzZSBjeD0iMjIiIGN5PSIyNyIgcng9IjkiIHJ5PSIyLjIiIGZpbGw9IiMyZDM5NDUiIG9wYWNpdHk9Ii4zNSIvPgo8L3N2Zz4=\");\n  --dfy-bowl-rice: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CjxkZWZzPgogIDxsaW5lYXJHcmFkaWVudCBpZD0iaXJvbiIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjN2I4Nzk0Ii8+CiAgICA8c3RvcCBvZmZzZXQ9IjAuNDUiIHN0b3AtY29sb3I9IiMzYTQ0NTAiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzExMTgyMSIvPgogIDwvbGluZWFyR3JhZGllbnQ+CiAgPGxpbmVhckdyYWRpZW50IGlkPSJyaW0iIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIwIj4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzg3NjkzYyIvPgogICAgPHN0b3Agb2Zmc2V0PSIwLjUiIHN0b3AtY29sb3I9IiNmNGQ5OWUiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzlkN2M0MyIvPgogIDwvbGluZWFyR3JhZGllbnQ+CiAgPHJhZGlhbEdyYWRpZW50IGlkPSJyaWNlIiBjeD0iLjQ1IiBjeT0iMC4yIiByPSIxIj4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmZmRmNiIvPgogICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZTJkNWI2Ii8+CiAgPC9yYWRpYWxHcmFkaWVudD4KPC9kZWZzPgo8cGF0aCBkPSJNNiAyOUM4IDQzIDE3IDU3IDMyIDU3czI0LTE0IDI2LTI4WiIgZmlsbD0idXJsKCNpcm9uKSIgc3Ryb2tlPSIjMWEyMjJkIiBzdHJva2Utd2lkdGg9IjEiLz4KPGVsbGlwc2UgY3g9IjMyIiBjeT0iMjkiIHJ4PSIyNiIgcnk9IjYuNSIgZmlsbD0iIzA5MTIxYiIgc3Ryb2tlPSJ1cmwoI3JpbSkiIHN0cm9rZS13aWR0aD0iMi4yIi8+CjxlbGxpcHNlIGN4PSIzMiIgY3k9IjMwLjIiIHJ4PSIyMCIgcnk9IjQiIGZpbGw9IiMwNDBhMTAiLz4KPGVsbGlwc2UgY3g9IjIyIiBjeT0iMjciIHJ4PSI5IiByeT0iMi4yIiBmaWxsPSIjMmQzOTQ1IiBvcGFjaXR5PSIuMzUiLz4KPHBhdGggZD0iTTEyIDI5LjVDMTUgMTggMjIgMTEuNSAzMiAxMS41UzQ5IDE4IDUyIDI5LjVDNDAgMzEuOCAyNCAzMS44IDEyIDI5LjVaIiBmaWxsPSJ1cmwoI3JpY2UpIiBzdHJva2U9IiNkMmMxYTIiIHN0cm9rZS13aWR0aD0iMSIvPgo8ZyBmaWxsPSIjZmZmZGY3IiBzdHJva2U9IiNkOGM5YWIiIHN0cm9rZS13aWR0aD0iLjQ1Ij4KICA8ZWxsaXBzZSBjeD0iMjIiIGN5PSIyMiIgcng9IjMuMiIgcnk9IjEuNiIgdHJhbnNmb3JtPSJyb3RhdGUoLTI4IDIyIDIyKSIvPgogIDxlbGxpcHNlIGN4PSIzMCIgY3k9IjE2LjUiIHJ4PSIzLjEiIHJ5PSIxLjYiIHRyYW5zZm9ybT0icm90YXRlKDEyIDMwIDE2LjUpIi8+CiAgPGVsbGlwc2UgY3g9IjM5IiBjeT0iMjAiIHJ4PSIzLjIiIHJ5PSIxLjYiIHRyYW5zZm9ybT0icm90YXRlKDM0IDM5IDIwKSIvPgogIDxlbGxpcHNlIGN4PSIyNyIgY3k9IjI2LjUiIHJ4PSIzLjQiIHJ5PSIxLjciIHRyYW5zZm9ybT0icm90YXRlKC04IDI3IDI2LjUpIi8+CiAgPGVsbGlwc2UgY3g9IjM3IiBjeT0iMjUuNSIgcng9IjMuMiIgcnk9IjEuNyIgdHJhbnNmb3JtPSJyb3RhdGUoMjIgMzcgMjUuNSkiLz4KICA8ZWxsaXBzZSBjeD0iMzIiIGN5PSIyMi41IiByeD0iMy4xIiByeT0iMS43IiB0cmFuc2Zvcm09InJvdGF0ZSgtMjAgMzIgMjIuNSkiLz4KPC9nPgo8L3N2Zz4K\");\n  --dfy-icon-new: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTNjNDg2IiBzdHJva2Utd2lkdGg9IjEuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj4KICA8cGF0aCBkPSJNMy41IDEyLjJjMi40LTQuNCA3LTUuNCAxMC42LTMuMUwxOS4yIDZ2MTJsLTUuMS0zLjFDMTAuNSAxNy4yIDUuOSAxNi4yIDMuNSAxMi4yWiIgZmlsbD0icmdiYSg4NywxNTAsMjEzLC4yMikiLz4KICA8Y2lyY2xlIGN4PSI3LjQiIGN5PSIxMS41IiByPSIuOCIgZmlsbD0iI2UzYzQ4NiIgc3Ryb2tlPSJub25lIi8+CiAgPHBhdGggZD0iTTE4LjIgMi43djQuNk0xNS45IDVoNC42Ii8+Cjwvc3ZnPg==\");\n  --dfy-icon-plugins: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTNjNDg2IiBzdHJva2Utd2lkdGg9IjEuNTUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CiAgPHBhdGggZD0iTTUgNS4yaDQuN2ExLjkgMS45IDAgMSAxIDMuOCAwSDE5djQuNWExLjkgMS45IDAgMSAxIDAgMy44VjE5aC00LjRhMS45IDEuOSAwIDEgMC0zLjggMEg1di00LjRhMS45IDEuOSAwIDEgMCAwLTMuOFY1LjJaIi8+CiAgPGNpcmNsZSBjeD0iMTEuNCIgY3k9IjExLjQiIHI9IjEuMSIgZmlsbD0iIzc0YmRmYSIgc3Ryb2tlPSJub25lIiBvcGFjaXR5PSIuODUiLz4KPC9zdmc+\");\n  --dfy-icon-automation: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTNjNDg2IiBzdHJva2Utd2lkdGg9IjEuNTUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CiAgPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iOC4zIi8+CiAgPHBhdGggZD0iTTEyIDcuMlYxMmwzLjIgMi4xIi8+CiAgPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMS4xIiBmaWxsPSIjNzRiZGZhIiBzdHJva2U9Im5vbmUiLz4KICA8cGF0aCBkPSJNNy40IDMuNWgzLjFNMTMuNSAzLjVoMy4xIiBvcGFjaXR5PSIuNjUiLz4KPC9zdmc+\");\n  --dfy-icon-more: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTNjNDg2IiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSI3LjgiLz4KICA8Y2lyY2xlIGN4PSI4LjYiIGN5PSIxMiIgcj0iLjkiIGZpbGw9IiNlM2M0ODYiIHN0cm9rZT0ibm9uZSIvPgogIDxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9Ii45IiBmaWxsPSIjNzRiZGZhIiBzdHJva2U9Im5vbmUiLz4KICA8Y2lyY2xlIGN4PSIxNS40IiBjeT0iMTIiIHI9Ii45IiBmaWxsPSIjZTNjNDg2IiBzdHJva2U9Im5vbmUiLz4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxLjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0ibm9uZSIvPgo8L3N2Zz4=\");\n  --dfy-fish: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5MDAgOTAwIiB3aWR0aD0iOTAwIiBoZWlnaHQ9IjkwMCI+CjxkZWZzPgogIDxnIGlkPSJmaXNoIj4KICAgIDxwYXRoIGQ9Ik0tMzQgMEMtMjItMTYgNi0yMCAyNC02TDQ0LTIwIDQwIDAgNDQgMjAgMjQgNkM2IDIwLTIyIDE2LTM0IDBaIiBmaWxsPSJjdXJyZW50Q29sb3IiLz4KICAgIDxjaXJjbGUgY3g9Ii0xOSIgY3k9Ii00IiByPSIyLjQiIGZpbGw9IiMwNzEzMjIiIG9wYWNpdHk9Ii43NSIvPgogICAgPHBhdGggZD0iTS04IC04Qy0yIC0xMyA2IC0xMyAxMiAtOSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utb3BhY2l0eT0iLjIyIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogIDwvZz4KPC9kZWZzPjx1c2UgaHJlZj0iI2Zpc2giIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEzMCAxODApIHJvdGF0ZSgtMTgpIHNjYWxlKDEuMikiIGNvbG9yPSIjZTNjNDg2IiBvcGFjaXR5PSIwLjU1Ii8+PHVzZSBocmVmPSIjZmlzaCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTMwIDEzMCkgcm90YXRlKDEyKSBzY2FsZSgwLjg1KSIgY29sb3I9IiM3NGJkZmEiIG9wYWNpdHk9IjAuNDIiLz48dXNlIGhyZWY9IiNmaXNoIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3NjAgNDIwKSByb3RhdGUoMTk4KSBzY2FsZSgxLjM1KSIgY29sb3I9IiNlM2M0ODYiIG9wYWNpdHk9IjAuNCIvPjx1c2UgaHJlZj0iI2Zpc2giIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI1MCA1MjApIHJvdGF0ZSgtMzUpIHNjYWxlKDAuNzUpIiBjb2xvcj0iIzc0YmRmYSIgb3BhY2l0eT0iMC4zNSIvPjx1c2UgaHJlZj0iI2Zpc2giIHRyYW5zZm9ybT0idHJhbnNsYXRlKDY0MCA3NjApIHJvdGF0ZSgtOCkgc2NhbGUoMS4xKSIgY29sb3I9IiNlM2M0ODYiIG9wYWNpdHk9IjAuMzgiLz48dXNlIGhyZWY9IiNmaXNoIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNzAgODcwKSByb3RhdGUoMjApIHNjYWxlKDAuOCkiIGNvbG9yPSIjNzRiZGZhIiBvcGFjaXR5PSIwLjMiLz48L3N2Zz4=\");\n  --dfy-bubbles: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgNjAwIiB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCI+PGNpcmNsZSBjeD0iODAiIGN5PSIxMDAiIHI9IjE4IiBmaWxsPSJub25lIiBzdHJva2U9IiNiZmU5ZmYiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC40NSIvPjxjaXJjbGUgY3g9IjczLjciIGN5PSI5My43IiByPSIzLjk2IiBmaWxsPSIjZTlmYmZmIiBvcGFjaXR5PSIwLjM2Ii8+PGNpcmNsZSBjeD0iMjAwIiBjeT0iMzAwIiByPSIxMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMzUiLz48Y2lyY2xlIGN4PSIxOTYuNSIgY3k9IjI5Ni41IiByPSIyLjIiIGZpbGw9IiNlOWZiZmYiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSI0MjAiIGN5PSIxMjAiIHI9IjI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNiZmU5ZmYiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC4zNSIvPjxjaXJjbGUgY3g9IjQxMS42IiBjeT0iMTExLjYiIHI9IjUuMjgiIGZpbGw9IiNlOWZiZmYiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSI1MjAiIGN5PSIzNjAiIHI9IjE0IiBmaWxsPSJub25lIiBzdHJva2U9IiNiZmU5ZmYiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC40NSIvPjxjaXJjbGUgY3g9IjUxNS4xIiBjeT0iMzU1LjEiIHI9IjMuMDgiIGZpbGw9IiNlOWZiZmYiIG9wYWNpdHk9IjAuMzYiLz48Y2lyY2xlIGN4PSIxMTAiIGN5PSI0ODAiIHI9IjI4IiBmaWxsPSJub25lIiBzdHJva2U9IiNiZmU5ZmYiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTAwLjIiIGN5PSI0NzAuMiIgcj0iNi4xNiIgZmlsbD0iI2U5ZmJmZiIgb3BhY2l0eT0iMC4yNCIvPjxjaXJjbGUgY3g9IjMxMCIgY3k9IjU0MCIgcj0iNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjMwNy41NSIgY3k9IjUzNy41NSIgcj0iMS41NCIgZmlsbD0iI2U5ZmJmZiIgb3BhY2l0eT0iMC40MCIvPjxjaXJjbGUgY3g9IjQ3MCIgY3k9IjU2MCIgcj0iMjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2JmZTlmZiIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjMyIi8+PGNpcmNsZSBjeD0iNDYzLjAiIGN5PSI1NTMuMCIgcj0iNC40IiBmaWxsPSIjZTlmYmZmIiBvcGFjaXR5PSIwLjI2Ii8+PGNpcmNsZSBjeD0iMjgwIiBjeT0iODAiIHI9IjYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2JmZTlmZiIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjQ1Ii8+PGNpcmNsZSBjeD0iMjc3LjkiIGN5PSI3Ny45IiByPSIxLjMyIiBmaWxsPSIjZTlmYmZmIiBvcGFjaXR5PSIwLjM2Ii8+PGNpcmNsZSBjeD0iNTYwIiBjeT0iNjAiIHI9IjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2JmZTlmZiIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSI1NTguNiIgY3k9IjU4LjYiIHI9IjEiIGZpbGw9IiNlOWZiZmYiIG9wYWNpdHk9IjAuMzIiLz48Y2lyY2xlIGN4PSIzMzAiIGN5PSIyODAiIHI9IjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2JmZTlmZiIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjM1Ii8+PGNpcmNsZSBjeD0iMzI4LjI1IiBjeT0iMjc4LjI1IiByPSIxLjEiIGZpbGw9IiNlOWZiZmYiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSI2MCIgY3k9IjMwMCIgcj0iNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjU4LjYiIGN5PSIyOTguNiIgcj0iMSIgZmlsbD0iI2U5ZmJmZiIgb3BhY2l0eT0iMC4yNCIvPjxjaXJjbGUgY3g9IjQwMCIgY3k9IjQwMCIgcj0iMTIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2JmZTlmZiIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMzk1LjgiIGN5PSIzOTUuOCIgcj0iMi42NCIgZmlsbD0iI2U5ZmJmZiIgb3BhY2l0eT0iMC4yMiIvPjxjaXJjbGUgY3g9IjE4MCIgY3k9IjU4MCIgcj0iNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjE3OC4yNSIgY3k9IjU3OC4yNSIgcj0iMS4xIiBmaWxsPSIjZTlmYmZmIiBvcGFjaXR5PSIwLjMyIi8+PGNpcmNsZSBjeD0iNTUwIiBjeT0iNTkwIiByPSI4IiBmaWxsPSJub25lIiBzdHJva2U9IiNiZmU5ZmYiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjU0Ny4yIiBjeT0iNTg3LjIiIHI9IjEuNzYiIGZpbGw9IiNlOWZiZmYiIG9wYWNpdHk9IjAuMjIiLz48Y2lyY2xlIGN4PSI5MCIgY3k9IjIzMCIgcj0iMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMzUiLz48Y2lyY2xlIGN4PSI4OC45NSIgY3k9IjIyOC45NSIgcj0iMSIgZmlsbD0iI2U5ZmJmZiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjIzMCIgY3k9IjIwMCIgcj0iNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIyMjguNiIgY3k9IjE5OC42IiByPSIxIiBmaWxsPSIjZTlmYmZmIiBvcGFjaXR5PSIwLjIyIi8+PGNpcmNsZSBjeD0iMzYwIiBjeT0iMTgwIiByPSIyMSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMjIiLz48Y2lyY2xlIGN4PSIzNTIuNjUiIGN5PSIxNzIuNjUiIHI9IjQuNjIiIGZpbGw9IiNlOWZiZmYiIG9wYWNpdHk9IjAuMTgiLz48Y2lyY2xlIGN4PSI0ODAiIGN5PSIyNjAiIHI9IjYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2JmZTlmZiIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjI1Ii8+PGNpcmNsZSBjeD0iNDc3LjkiIGN5PSIyNTcuOSIgcj0iMS4zMiIgZmlsbD0iI2U5ZmJmZiIgb3BhY2l0eT0iMC4yMCIvPjxjaXJjbGUgY3g9IjE2MCIgY3k9IjQ0MCIgcj0iMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE1OC45NSIgY3k9IjQzOC45NSIgcj0iMSIgZmlsbD0iI2U5ZmJmZiIgb3BhY2l0eT0iMC4yNCIvPjwvc3ZnPg==\");\n  --dfy-corner: url(\"data:image/webp;base64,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\");\n}\n\n/* 1. Send button: iron bowl; empty when the draft is empty, rice when it has content. */\n[data-composer-card] button[class*='primary']:not([data-sending]):not(:has(> svg > rect)) {\n  width: 42px;\n  height: 40px;\n  min-width: 42px;\n  padding: 0;\n  border: none;\n  border-radius: 0;\n  background-color: transparent !important;\n  background-image: var(--dfy-bowl-empty);\n  background-position: center;\n  background-repeat: no-repeat;\n  background-size: 40px 40px;\n  box-shadow: none !important;\n  color: transparent;\n  opacity: 0.8;\n  transition: opacity 140ms ease, filter 140ms ease;\n}\n[data-composer-card] button[class*='primary']:not([data-sending]):not(:has(> svg > rect)):not(:disabled) {\n  background-image: var(--dfy-bowl-rice);\n  opacity: 1;\n}\n[data-composer-card] button[class*='primary']:not([data-sending]):not(:has(> svg > rect)) > svg {\n  display: none !important;\n}\n[data-composer-card] button[class*='primary']:not([data-sending]):not(:has(> svg > rect)):hover:not(:disabled) {\n  background-color: transparent !important;\n  filter: drop-shadow(0 0 6px rgba(244, 217, 158, 0.55));\n}\n\n/* 2. Right-side environment panel: nearly transparent, gold outline. */\n[data-session-panel] {\n  background: linear-gradient(180deg, rgba(13, 36, 62, 0.14), rgba(6, 18, 32, 0.06)) !important;\n  box-shadow: 0 0 0 1px var(--dfy-gold-line), 0 16px 38px rgba(0, 0, 0, 0.30) !important;\n}\n[data-session-panel] [data-session-panel-section] {\n  background: transparent !important;\n}\n\n/* 3. Composer: remove the black bottom seat, nearly transparent card, gold edge. */\n[data-composer-seat] {\n  background: transparent !important;\n}\n[data-composer-card] {\n  background-color: rgba(7, 19, 34, 0.10) !important;\n  background-image: linear-gradient(180deg, rgba(19, 48, 79, 0.12), rgba(6, 18, 32, 0.05));\n  border: 1px solid var(--dfy-gold-line);\n  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.34), inset 0 0 0 1px rgba(222, 186, 117, 0.11) !important;\n}\n\n/* 4. Gold borders on primary surfaces. */\n:is(:dsh(ui-primitives/UserMessageBubble.bubble)) {\n  border: 1px solid rgba(222, 186, 117, 0.42);\n  background-color: color-mix(in srgb, var(--dsw-specific-bubble) var(--dfy-user-bubble-opacity, 100%), transparent) !important;\n  box-shadow: 0 0 0 1px rgba(222, 186, 117, 0.08) inset;\n}\n:is(:dsh(ui-sidebar/SidebarRoot.newSession)) {\n  border-color: var(--dfy-gold-line) !important;\n  background-color: rgba(7, 19, 34, 0.12) !important;\n  box-shadow: 0 0 15px rgba(222, 186, 117, 0.12), inset 0 0 0 1px rgba(222, 186, 117, 0.13) !important;\n}\n:is(:dsh(ui-sidebar/SidebarRoot.newSession)):hover {\n  background-color: rgba(19, 48, 79, 0.20) !important;\n}\n:is(:dsh(ui-layout/AppFrame.sidebarCol)) {\n  border-right-color: rgba(222, 186, 117, 0.42) !important;\n  box-shadow: inset -1px 0 0 rgba(222, 186, 117, 0.16);\n}\n:is(:dsh(ui-sidebar/SidebarRoot.root)) {\n  background-image: var(--dfy-corner) !important;\n  background-position: top right !important;\n  background-size: 128px 128px !important;\n  background-repeat: no-repeat !important;\n}\n.dfy-theme-brand-name {\n  color: var(--dfy-gold-bright) !important;\n  text-shadow: 0 0 12px rgba(222, 186, 117, 0.28);\n}\n\n/* 5. Sidebar small icons: gold fish, puzzle, clock, bubbles. */\n:is(:dsh(ui-sidebar/SidebarRoot.panelGlyph)) {\n  color: var(--dfy-gold) !important;\n}\n[class*='panelList'] button[aria-label='插件'] [class*='panelGlyph'] {\n  background-image: var(--dfy-icon-plugins) !important;\n  background-position: center;\n  background-repeat: no-repeat;\n  background-size: contain;\n}\n[class*='panelList'] button[aria-label='自动化任务'] [class*='panelGlyph'] {\n  background-image: var(--dfy-icon-automation) !important;\n  background-position: center;\n  background-repeat: no-repeat;\n  background-size: contain;\n}\n[class*='panelList'] button[aria-label='更多'] [class*='panelGlyph'] {\n  background-image: var(--dfy-icon-more) !important;\n  background-position: center;\n  background-repeat: no-repeat;\n  background-size: contain;\n}\n[class*='panelList'] button[aria-label='插件'] [class*='panelGlyph'] > *,\n[class*='panelList'] button[aria-label='自动化任务'] [class*='panelGlyph'] > *,\n[class*='panelList'] button[aria-label='更多'] [class*='panelGlyph'] > * {\n  opacity: 0 !important;\n}\n[class*='newSessionContent'] > svg {\n  display: none !important;\n}\n[class*='newSessionContent']::before {\n  content: '';\n  flex: none;\n  width: 16px;\n  height: 16px;\n  background: var(--dfy-icon-new) center / contain no-repeat;\n}\n\n/* 6. Ambient fish school and bubbles behind the UI (static for performance). */\nbody::after {\n  content: '';\n  position: fixed;\n  inset: 0;\n  z-index: -1;\n  pointer-events: none;\n  background-image: var(--dfy-fish), var(--dfy-bubbles);\n  background-size: 900px 900px, 600px 600px;\n  background-repeat: repeat, repeat;\n  background-position: 0 0, 0 0;\n  opacity: 0.55;\n}\n\n/* Replace the sidebar's closing scroll fade with a fine gold divider. */\n[class*='scrollFade'] {\n  height: 1px !important;\n  bottom: 0 !important;\n  background: linear-gradient(90deg, transparent, var(--dfy-gold-line), transparent) !important;\n}\n"}
    const BUILTIN_ASSET_URLS = {"composer-sending-choked.webp":"plugins/@local/dsh-dafeiyu-studio/assets/composer-sending-choked-f2bed1091fa0.webp","composer-stop-rice.webp":"plugins/@local/dsh-dafeiyu-studio/assets/composer-stop-rice-3da65e6d897e.webp","fonts/ZCOOLKuaiLe-Regular.ttf":"plugins/@local/dsh-dafeiyu-studio/assets/ZCOOLKuaiLe-Regular-73a68704e176.ttf","right-guide-explorer.webp":"plugins/@local/dsh-dafeiyu-studio/assets/right-guide-explorer-9382f55a1131.webp","right-guide-terminal.webp":"plugins/@local/dsh-dafeiyu-studio/assets/right-guide-terminal-e6b71f473501.webp","right-guide-toolbox.webp":"plugins/@local/dsh-dafeiyu-studio/assets/right-guide-toolbox-5a3ebc672a33.webp","settings-background.webp":"plugins/@local/dsh-dafeiyu-studio/assets/settings-background-9ac1572405d0.webp","status-smile.webp":"plugins/@local/dsh-dafeiyu-studio/assets/status-smile-96595cecde9f.webp","switch-dafeiyu-like.png":"plugins/@local/dsh-dafeiyu-studio/assets/switch-dafeiyu-like-ba0d48539f0f.png","theme-backdrop.webp":"plugins/@local/dsh-dafeiyu-studio/assets/theme-backdrop-4bb4c8c2a1bf.webp","theme-chibi.png":"plugins/@local/dsh-dafeiyu-studio/assets/theme-chibi-df0ccbf40bf3.png","theme-logo.png":"plugins/@local/dsh-dafeiyu-studio/assets/theme-logo-5fbaf1027d48.png"}
    const AI_THEME_PACK = {"themes":{"ai:cyrene-hsr":{"name":"星穹铁道·昔涟","appearance":{"variables":{"--dsw-alias-bg-base":{"light":"#fbf4ff","dark":"#0b0620"},"--dsw-specific-sidebar-fill":{"light":"#f1e4ff","dark":"#120b2c"},"--dsw-specific-sidebar-nav-item-active":{"light":"#e6d4ff","dark":"#2a1c57"},"--dsw-specific-input-major":{"light":"#fffaff","dark":"#180f36"},"--dsw-specific-bubble":{"light":"#edd9ff","dark":"#2e1f5d"},"--dsw-alias-bg-layer-1":{"light":"#fffaff","dark":"#110a28"},"--dsw-alias-bg-layer-2":{"light":"#faf0ff","dark":"#170e32"},"--dsw-alias-bg-layer-3":{"light":"#f6e9ff","dark":"#22184b"},"--dsw-alias-bg-module-platform":{"light":"#faf3ff","dark":"#120b2b"},"--dsw-alias-bg-overlay":{"light":"#ffffff","dark":"#0c0622"},"--dsw-specific-menu":{"light":"#fffaff","dark":"#150d31"},"--dsw-specific-selector":{"light":"#f8eeff","dark":"#1c133d"},"--dsw-specific-tip":{"light":"#f6e9ff","dark":"#27194f"},"--dsw-alias-bg-skeleton":{"light":"#e8d7ff","dark":"#251a4e"},"--dsw-alias-label-primary":{"light":"#2a1740","dark":"#fff0fd"},"--dsw-alias-label-primary-dimmed":{"light":"#4f3b76","dark":"#e7d6ff"},"--dsw-alias-label-secondary":{"light":"#8068a8","dark":"#d3c0f0"},"--dsw-alias-label-tertiary":{"light":"#8d75b8","dark":"#c4b1e7"},"--dsw-alias-label-caption":{"light":"#b3a1d8","dark":"#a28ac9"},"--dsw-alias-label-primary-foreground":{"light":"#ffffff","dark":"#0b0620"},"--dsw-alias-border-l1":{"light":"rgba(87, 50, 143, 0.10)","dark":"rgba(255, 205, 246, 0.10)"},"--dsw-alias-border-l2":{"light":"rgba(87, 50, 143, 0.16)","dark":"rgba(255, 205, 246, 0.16)"},"--dsw-alias-border-l3":{"light":"rgba(87, 50, 143, 0.24)","dark":"rgba(255, 205, 246, 0.24)"},"--dsw-alias-border-l4":{"light":"rgba(87, 50, 143, 0.34)","dark":"rgba(255, 190, 240, 0.40)"},"--dsw-alias-brand-primary":{"light":"#6f4bcf","dark":"#ffb9ef"},"--dsw-alias-button-primary-fill":{"light":"#8a60e8","dark":"#7e55dd"},"--dsw-alias-button-primary-hover":{"light":"#9a6ef0","dark":"#b17df5"},"--dsw-alias-button-info-fill":{"light":"#c58adf","dark":"#e4b4ff"},"--dsw-alias-button-info-hover":{"light":"#d49be8","dark":"#f6c0ff"},"--dsw-alias-state-business-primary":{"light":"#7b57dd","dark":"#ffc8f2"},"--dsw-alias-state-business-tertiary":{"light":"rgba(156, 100, 212, 0.12)","dark":"rgba(186, 122, 255, 0.22)"},"--dsw-alias-interactive-bg-hover":{"light":"rgba(126, 81, 210, 0.07)","dark":"rgba(255, 184, 236, 0.10)"},"--dsw-alias-interactive-bg-active":{"light":"rgba(126, 81, 210, 0.12)","dark":"rgba(255, 184, 236, 0.16)"},"--dsw-alias-interactive-bg-hover-solid":{"light":"#f0e0ff","dark":"#24184a"},"--dsw-alias-button-ghost-active-fill":{"light":"rgba(255, 177, 232, 0.14)","dark":"rgba(255, 190, 240, 0.16)"},"--dsw-alias-button-ghost-active-hover":{"light":"rgba(255, 177, 232, 0.22)","dark":"rgba(255, 190, 240, 0.24)"},"--dsw-alias-button-ghost-active-border":{"light":"rgba(255, 177, 232, 0.45)","dark":"rgba(255, 190, 240, 0.55)"},"--dsw-specific-sidebar-tint":{"light":"#f2e4ff","dark":"#130d2e"},"--dsw-specific-sidebar-glass-fill":{"light":"rgba(255, 255, 255, 0.55)","dark":"rgba(205, 170, 255, 0.10)"},"--dsw-specific-sidebar-glass-hover":{"light":"rgba(255, 255, 255, 0.80)","dark":"rgba(205, 170, 255, 0.16)"},"--dsw-specific-sidebar-wash-top":{"light":"rgba(251, 244, 255, 0.95)","dark":"rgba(13, 7, 34, 0.92)"},"--dsw-specific-sidebar-wash-top-clear":{"light":"rgba(251, 244, 255, 0)","dark":"rgba(13, 7, 34, 0)"},"--dsw-specific-sidebar-wash-bottom":{"light":"rgba(251, 244, 255, 0.95)","dark":"rgba(13, 7, 34, 0.92)"},"--dsw-specific-sidebar-wash-bottom-clear":{"light":"rgba(251, 244, 255, 0)","dark":"rgba(13, 7, 34, 0)"},"--dsw-alias-card-fill":{"light":"#f6e9ff","dark":"#22184b"},"--dsw-alias-card-fill-hover":{"light":"#f0e0ff","dark":"#2e205e"},"--dsw-alias-card-tile-fill":{"light":"rgba(87, 50, 143, 0.08)","dark":"rgba(255, 184, 236, 0.12)"},"--dsw-alias-hovercard-bg":{"light":"#faf0ff","dark":"#170e32"},"--dsw-alias-appearance-selected-fill":{"light":"#ead8ff","dark":"rgba(186, 122, 255, 0.22)"},"--dsw-alias-appearance-selected-border":{"light":"#c98cdd","dark":"#f0b9f5"}},"backdrop":{"fit":"cover","blur":0,"opacity":10},"brand":{"name":"昔涟","hideName":false,"nameStyle":"badge"},"hero":{"headline":"昔涟 · 往昔的涟漪","hideCode":true}},"customCss":"\n/* Dafeiyu · Deep Sea Atelier custom layer (performance-tuned) */\n:root {\n  --dfy-gold: #f2b6e6;\n  --dfy-gold-bright: #ffe3fb;\n  --dfy-gold-line: rgba(255, 190, 236, 0.58);\n  --dfy-bowl-empty: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CjxkZWZzPgogIDxsaW5lYXJHcmFkaWVudCBpZD0iaXJvbiIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjN2I4Nzk0Ii8+CiAgICA8c3RvcCBvZmZzZXQ9IjAuNDUiIHN0b3AtY29sb3I9IiMzYTQ0NTAiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzExMTgyMSIvPgogIDwvbGluZWFyR3JhZGllbnQ+CiAgPGxpbmVhckdyYWRpZW50IGlkPSJyaW0iIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIwIj4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzg3NjkzYyIvPgogICAgPHN0b3Agb2Zmc2V0PSIwLjUiIHN0b3AtY29sb3I9IiNmNGQ5OWUiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzlkN2M0MyIvPgogIDwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHBhdGggZD0iTTYgMjlDOCA0MyAxNyA1NyAzMiA1N3MyNC0xNCAyNi0yOFoiIGZpbGw9InVybCgjaXJvbikiIHN0cm9rZT0iIzFhMjIyZCIgc3Ryb2tlLXdpZHRoPSIxIi8+CjxwYXRoIGQ9Ik0xNCAzN2MzIDEwIDggMTQgMTUgMTciIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzlmYjJjNCIgc3Ryb2tlLW9wYWNpdHk9Ii40NSIgc3Ryb2tlLXdpZHRoPSIxLjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8ZWxsaXBzZSBjeD0iMzIiIGN5PSIyOSIgcng9IjI2IiByeT0iNi41IiBmaWxsPSIjMDkxMjFiIiBzdHJva2U9InVybCgjcmltKSIgc3Ryb2tlLXdpZHRoPSIyLjIiLz4KPGVsbGlwc2UgY3g9IjMyIiBjeT0iMzAuMiIgcng9IjIwIiByeT0iNCIgZmlsbD0iIzA0MGExMCIvPgo8ZWxsaXBzZSBjeD0iMjIiIGN5PSIyNyIgcng9IjkiIHJ5PSIyLjIiIGZpbGw9IiMyZDM5NDUiIG9wYWNpdHk9Ii4zNSIvPgo8L3N2Zz4=\");\n  --dfy-bowl-rice: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CjxkZWZzPgogIDxsaW5lYXJHcmFkaWVudCBpZD0iaXJvbiIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPgogICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjN2I4Nzk0Ii8+CiAgICA8c3RvcCBvZmZzZXQ9IjAuNDUiIHN0b3AtY29sb3I9IiMzYTQ0NTAiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzExMTgyMSIvPgogIDwvbGluZWFyR3JhZGllbnQ+CiAgPGxpbmVhckdyYWRpZW50IGlkPSJyaW0iIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIwIj4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzg3NjkzYyIvPgogICAgPHN0b3Agb2Zmc2V0PSIwLjUiIHN0b3AtY29sb3I9IiNmNGQ5OWUiLz4KICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzlkN2M0MyIvPgogIDwvbGluZWFyR3JhZGllbnQ+CiAgPHJhZGlhbEdyYWRpZW50IGlkPSJyaWNlIiBjeD0iLjQ1IiBjeT0iMC4yIiByPSIxIj4KICAgIDxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmZmRmNiIvPgogICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZTJkNWI2Ii8+CiAgPC9yYWRpYWxHcmFkaWVudD4KPC9kZWZzPgo8cGF0aCBkPSJNNiAyOUM4IDQzIDE3IDU3IDMyIDU3czI0LTE0IDI2LTI4WiIgZmlsbD0idXJsKCNpcm9uKSIgc3Ryb2tlPSIjMWEyMjJkIiBzdHJva2Utd2lkdGg9IjEiLz4KPGVsbGlwc2UgY3g9IjMyIiBjeT0iMjkiIHJ4PSIyNiIgcnk9IjYuNSIgZmlsbD0iIzA5MTIxYiIgc3Ryb2tlPSJ1cmwoI3JpbSkiIHN0cm9rZS13aWR0aD0iMi4yIi8+CjxlbGxpcHNlIGN4PSIzMiIgY3k9IjMwLjIiIHJ4PSIyMCIgcnk9IjQiIGZpbGw9IiMwNDBhMTAiLz4KPGVsbGlwc2UgY3g9IjIyIiBjeT0iMjciIHJ4PSI5IiByeT0iMi4yIiBmaWxsPSIjMmQzOTQ1IiBvcGFjaXR5PSIuMzUiLz4KPHBhdGggZD0iTTEyIDI5LjVDMTUgMTggMjIgMTEuNSAzMiAxMS41UzQ5IDE4IDUyIDI5LjVDNDAgMzEuOCAyNCAzMS44IDEyIDI5LjVaIiBmaWxsPSJ1cmwoI3JpY2UpIiBzdHJva2U9IiNkMmMxYTIiIHN0cm9rZS13aWR0aD0iMSIvPgo8ZyBmaWxsPSIjZmZmZGY3IiBzdHJva2U9IiNkOGM5YWIiIHN0cm9rZS13aWR0aD0iLjQ1Ij4KICA8ZWxsaXBzZSBjeD0iMjIiIGN5PSIyMiIgcng9IjMuMiIgcnk9IjEuNiIgdHJhbnNmb3JtPSJyb3RhdGUoLTI4IDIyIDIyKSIvPgogIDxlbGxpcHNlIGN4PSIzMCIgY3k9IjE2LjUiIHJ4PSIzLjEiIHJ5PSIxLjYiIHRyYW5zZm9ybT0icm90YXRlKDEyIDMwIDE2LjUpIi8+CiAgPGVsbGlwc2UgY3g9IjM5IiBjeT0iMjAiIHJ4PSIzLjIiIHJ5PSIxLjYiIHRyYW5zZm9ybT0icm90YXRlKDM0IDM5IDIwKSIvPgogIDxlbGxpcHNlIGN4PSIyNyIgY3k9IjI2LjUiIHJ4PSIzLjQiIHJ5PSIxLjciIHRyYW5zZm9ybT0icm90YXRlKC04IDI3IDI2LjUpIi8+CiAgPGVsbGlwc2UgY3g9IjM3IiBjeT0iMjUuNSIgcng9IjMuMiIgcnk9IjEuNyIgdHJhbnNmb3JtPSJyb3RhdGUoMjIgMzcgMjUuNSkiLz4KICA8ZWxsaXBzZSBjeD0iMzIiIGN5PSIyMi41IiByeD0iMy4xIiByeT0iMS43IiB0cmFuc2Zvcm09InJvdGF0ZSgtMjAgMzIgMjIuNSkiLz4KPC9nPgo8L3N2Zz4K\");\n  --dfy-icon-new: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTNjNDg2IiBzdHJva2Utd2lkdGg9IjEuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj4KICA8cGF0aCBkPSJNMy41IDEyLjJjMi40LTQuNCA3LTUuNCAxMC42LTMuMUwxOS4yIDZ2MTJsLTUuMS0zLjFDMTAuNSAxNy4yIDUuOSAxNi4yIDMuNSAxMi4yWiIgZmlsbD0icmdiYSg4NywxNTAsMjEzLC4yMikiLz4KICA8Y2lyY2xlIGN4PSI3LjQiIGN5PSIxMS41IiByPSIuOCIgZmlsbD0iI2UzYzQ4NiIgc3Ryb2tlPSJub25lIi8+CiAgPHBhdGggZD0iTTE4LjIgMi43djQuNk0xNS45IDVoNC42Ii8+Cjwvc3ZnPg==\");\n  --dfy-icon-plugins: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTNjNDg2IiBzdHJva2Utd2lkdGg9IjEuNTUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CiAgPHBhdGggZD0iTTUgNS4yaDQuN2ExLjkgMS45IDAgMSAxIDMuOCAwSDE5djQuNWExLjkgMS45IDAgMSAxIDAgMy44VjE5aC00LjRhMS45IDEuOSAwIDEgMC0zLjggMEg1di00LjRhMS45IDEuOSAwIDEgMCAwLTMuOFY1LjJaIi8+CiAgPGNpcmNsZSBjeD0iMTEuNCIgY3k9IjExLjQiIHI9IjEuMSIgZmlsbD0iIzc0YmRmYSIgc3Ryb2tlPSJub25lIiBvcGFjaXR5PSIuODUiLz4KPC9zdmc+\");\n  --dfy-icon-automation: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTNjNDg2IiBzdHJva2Utd2lkdGg9IjEuNTUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CiAgPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iOC4zIi8+CiAgPHBhdGggZD0iTTEyIDcuMlYxMmwzLjIgMi4xIi8+CiAgPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMS4xIiBmaWxsPSIjNzRiZGZhIiBzdHJva2U9Im5vbmUiLz4KICA8cGF0aCBkPSJNNy40IDMuNWgzLjFNMTMuNSAzLjVoMy4xIiBvcGFjaXR5PSIuNjUiLz4KPC9zdmc+\");\n  --dfy-icon-more: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTNjNDg2IiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSI3LjgiLz4KICA8Y2lyY2xlIGN4PSI4LjYiIGN5PSIxMiIgcj0iLjkiIGZpbGw9IiNlM2M0ODYiIHN0cm9rZT0ibm9uZSIvPgogIDxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9Ii45IiBmaWxsPSIjNzRiZGZhIiBzdHJva2U9Im5vbmUiLz4KICA8Y2lyY2xlIGN4PSIxNS40IiBjeT0iMTIiIHI9Ii45IiBmaWxsPSIjZTNjNDg2IiBzdHJva2U9Im5vbmUiLz4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxLjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0ibm9uZSIvPgo8L3N2Zz4=\");\n  --dfy-fish: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5MDAgOTAwIiB3aWR0aD0iOTAwIiBoZWlnaHQ9IjkwMCI+CjxkZWZzPgogIDxnIGlkPSJmaXNoIj4KICAgIDxwYXRoIGQ9Ik0tMzQgMEMtMjItMTYgNi0yMCAyNC02TDQ0LTIwIDQwIDAgNDQgMjAgMjQgNkM2IDIwLTIyIDE2LTM0IDBaIiBmaWxsPSJjdXJyZW50Q29sb3IiLz4KICAgIDxjaXJjbGUgY3g9Ii0xOSIgY3k9Ii00IiByPSIyLjQiIGZpbGw9IiMwNzEzMjIiIG9wYWNpdHk9Ii43NSIvPgogICAgPHBhdGggZD0iTS04IC04Qy0yIC0xMyA2IC0xMyAxMiAtOSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utb3BhY2l0eT0iLjIyIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogIDwvZz4KPC9kZWZzPjx1c2UgaHJlZj0iI2Zpc2giIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEzMCAxODApIHJvdGF0ZSgtMTgpIHNjYWxlKDEuMikiIGNvbG9yPSIjZTNjNDg2IiBvcGFjaXR5PSIwLjU1Ii8+PHVzZSBocmVmPSIjZmlzaCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTMwIDEzMCkgcm90YXRlKDEyKSBzY2FsZSgwLjg1KSIgY29sb3I9IiM3NGJkZmEiIG9wYWNpdHk9IjAuNDIiLz48dXNlIGhyZWY9IiNmaXNoIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3NjAgNDIwKSByb3RhdGUoMTk4KSBzY2FsZSgxLjM1KSIgY29sb3I9IiNlM2M0ODYiIG9wYWNpdHk9IjAuNCIvPjx1c2UgaHJlZj0iI2Zpc2giIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI1MCA1MjApIHJvdGF0ZSgtMzUpIHNjYWxlKDAuNzUpIiBjb2xvcj0iIzc0YmRmYSIgb3BhY2l0eT0iMC4zNSIvPjx1c2UgaHJlZj0iI2Zpc2giIHRyYW5zZm9ybT0idHJhbnNsYXRlKDY0MCA3NjApIHJvdGF0ZSgtOCkgc2NhbGUoMS4xKSIgY29sb3I9IiNlM2M0ODYiIG9wYWNpdHk9IjAuMzgiLz48dXNlIGhyZWY9IiNmaXNoIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNzAgODcwKSByb3RhdGUoMjApIHNjYWxlKDAuOCkiIGNvbG9yPSIjNzRiZGZhIiBvcGFjaXR5PSIwLjMiLz48L3N2Zz4=\");\n  --dfy-bubbles: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgNjAwIiB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCI+PGNpcmNsZSBjeD0iODAiIGN5PSIxMDAiIHI9IjE4IiBmaWxsPSJub25lIiBzdHJva2U9IiNiZmU5ZmYiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC40NSIvPjxjaXJjbGUgY3g9IjczLjciIGN5PSI5My43IiByPSIzLjk2IiBmaWxsPSIjZTlmYmZmIiBvcGFjaXR5PSIwLjM2Ii8+PGNpcmNsZSBjeD0iMjAwIiBjeT0iMzAwIiByPSIxMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMzUiLz48Y2lyY2xlIGN4PSIxOTYuNSIgY3k9IjI5Ni41IiByPSIyLjIiIGZpbGw9IiNlOWZiZmYiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSI0MjAiIGN5PSIxMjAiIHI9IjI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNiZmU5ZmYiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC4zNSIvPjxjaXJjbGUgY3g9IjQxMS42IiBjeT0iMTExLjYiIHI9IjUuMjgiIGZpbGw9IiNlOWZiZmYiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSI1MjAiIGN5PSIzNjAiIHI9IjE0IiBmaWxsPSJub25lIiBzdHJva2U9IiNiZmU5ZmYiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC40NSIvPjxjaXJjbGUgY3g9IjUxNS4xIiBjeT0iMzU1LjEiIHI9IjMuMDgiIGZpbGw9IiNlOWZiZmYiIG9wYWNpdHk9IjAuMzYiLz48Y2lyY2xlIGN4PSIxMTAiIGN5PSI0ODAiIHI9IjI4IiBmaWxsPSJub25lIiBzdHJva2U9IiNiZmU5ZmYiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iMTAwLjIiIGN5PSI0NzAuMiIgcj0iNi4xNiIgZmlsbD0iI2U5ZmJmZiIgb3BhY2l0eT0iMC4yNCIvPjxjaXJjbGUgY3g9IjMxMCIgY3k9IjU0MCIgcj0iNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuNSIvPjxjaXJjbGUgY3g9IjMwNy41NSIgY3k9IjUzNy41NSIgcj0iMS41NCIgZmlsbD0iI2U5ZmJmZiIgb3BhY2l0eT0iMC40MCIvPjxjaXJjbGUgY3g9IjQ3MCIgY3k9IjU2MCIgcj0iMjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2JmZTlmZiIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjMyIi8+PGNpcmNsZSBjeD0iNDYzLjAiIGN5PSI1NTMuMCIgcj0iNC40IiBmaWxsPSIjZTlmYmZmIiBvcGFjaXR5PSIwLjI2Ii8+PGNpcmNsZSBjeD0iMjgwIiBjeT0iODAiIHI9IjYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2JmZTlmZiIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjQ1Ii8+PGNpcmNsZSBjeD0iMjc3LjkiIGN5PSI3Ny45IiByPSIxLjMyIiBmaWxsPSIjZTlmYmZmIiBvcGFjaXR5PSIwLjM2Ii8+PGNpcmNsZSBjeD0iNTYwIiBjeT0iNjAiIHI9IjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2JmZTlmZiIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjQiLz48Y2lyY2xlIGN4PSI1NTguNiIgY3k9IjU4LjYiIHI9IjEiIGZpbGw9IiNlOWZiZmYiIG9wYWNpdHk9IjAuMzIiLz48Y2lyY2xlIGN4PSIzMzAiIGN5PSIyODAiIHI9IjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2JmZTlmZiIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjM1Ii8+PGNpcmNsZSBjeD0iMzI4LjI1IiBjeT0iMjc4LjI1IiByPSIxLjEiIGZpbGw9IiNlOWZiZmYiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSI2MCIgY3k9IjMwMCIgcj0iNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjU4LjYiIGN5PSIyOTguNiIgcj0iMSIgZmlsbD0iI2U5ZmJmZiIgb3BhY2l0eT0iMC4yNCIvPjxjaXJjbGUgY3g9IjQwMCIgY3k9IjQwMCIgcj0iMTIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2JmZTlmZiIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjI4Ii8+PGNpcmNsZSBjeD0iMzk1LjgiIGN5PSIzOTUuOCIgcj0iMi42NCIgZmlsbD0iI2U5ZmJmZiIgb3BhY2l0eT0iMC4yMiIvPjxjaXJjbGUgY3g9IjE4MCIgY3k9IjU4MCIgcj0iNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjE3OC4yNSIgY3k9IjU3OC4yNSIgcj0iMS4xIiBmaWxsPSIjZTlmYmZmIiBvcGFjaXR5PSIwLjMyIi8+PGNpcmNsZSBjeD0iNTUwIiBjeT0iNTkwIiByPSI4IiBmaWxsPSJub25lIiBzdHJva2U9IiNiZmU5ZmYiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjU0Ny4yIiBjeT0iNTg3LjIiIHI9IjEuNzYiIGZpbGw9IiNlOWZiZmYiIG9wYWNpdHk9IjAuMjIiLz48Y2lyY2xlIGN4PSI5MCIgY3k9IjIzMCIgcj0iMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMzUiLz48Y2lyY2xlIGN4PSI4OC45NSIgY3k9IjIyOC45NSIgcj0iMSIgZmlsbD0iI2U5ZmJmZiIgb3BhY2l0eT0iMC4yOCIvPjxjaXJjbGUgY3g9IjIzMCIgY3k9IjIwMCIgcj0iNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMjgiLz48Y2lyY2xlIGN4PSIyMjguNiIgY3k9IjE5OC42IiByPSIxIiBmaWxsPSIjZTlmYmZmIiBvcGFjaXR5PSIwLjIyIi8+PGNpcmNsZSBjeD0iMzYwIiBjeT0iMTgwIiByPSIyMSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMjIiLz48Y2lyY2xlIGN4PSIzNTIuNjUiIGN5PSIxNzIuNjUiIHI9IjQuNjIiIGZpbGw9IiNlOWZiZmYiIG9wYWNpdHk9IjAuMTgiLz48Y2lyY2xlIGN4PSI0ODAiIGN5PSIyNjAiIHI9IjYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2JmZTlmZiIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjI1Ii8+PGNpcmNsZSBjeD0iNDc3LjkiIGN5PSIyNTcuOSIgcj0iMS4zMiIgZmlsbD0iI2U5ZmJmZiIgb3BhY2l0eT0iMC4yMCIvPjxjaXJjbGUgY3g9IjE2MCIgY3k9IjQ0MCIgcj0iMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmZlOWZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjE1OC45NSIgY3k9IjQzOC45NSIgcj0iMSIgZmlsbD0iI2U5ZmJmZiIgb3BhY2l0eT0iMC4yNCIvPjwvc3ZnPg==\");\n  --dfy-corner: url(\"data:image/webp;base64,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\");\n}\n\n/* 1. Send button: iron bowl; empty when the draft is empty, rice when it has content. */\n[data-composer-card] button[class*='primary']:not([data-sending]):not(:has(> svg > rect)) {\n  width: 42px;\n  height: 40px;\n  min-width: 42px;\n  padding: 0;\n  border: none;\n  border-radius: 0;\n  background-color: transparent !important;\n  background-image: var(--dfy-bowl-empty);\n  background-position: center;\n  background-repeat: no-repeat;\n  background-size: 40px 40px;\n  box-shadow: none !important;\n  color: transparent;\n  opacity: 0.8;\n  transition: opacity 140ms ease, filter 140ms ease;\n}\n[data-composer-card] button[class*='primary']:not([data-sending]):not(:has(> svg > rect)):not(:disabled) {\n  background-image: var(--dfy-bowl-rice);\n  opacity: 1;\n}\n[data-composer-card] button[class*='primary']:not([data-sending]):not(:has(> svg > rect)) > svg {\n  display: none !important;\n}\n[data-composer-card] button[class*='primary']:not([data-sending]):not(:has(> svg > rect)):hover:not(:disabled) {\n  background-color: transparent !important;\n  filter: drop-shadow(0 0 6px rgba(255, 224, 249, 0.55));\n}\n\n/* 2. Right-side environment panel: nearly transparent, gold outline. */\n[data-session-panel] {\n  background: linear-gradient(180deg, rgba(42, 23, 76, 0.14), rgba(15, 8, 38, 0.06)) !important;\n  box-shadow: 0 0 0 1px var(--dfy-gold-line), 0 16px 38px rgba(0, 0, 0, 0.30) !important;\n}\n[data-session-panel] [data-session-panel-section] {\n  background: transparent !important;\n}\n\n/* 3. Composer: remove the black bottom seat, nearly transparent card, gold edge. */\n[data-composer-seat] {\n  background: transparent !important;\n}\n[data-composer-card] {\n  background-color: rgba(17, 9, 40, 0.10) !important;\n  background-image: linear-gradient(180deg, rgba(52, 29, 92, 0.12), rgba(15, 8, 38, 0.05));\n  border: 1px solid var(--dfy-gold-line);\n  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.34), inset 0 0 0 1px rgba(255, 190, 236, 0.11) !important;\n}\n\n/* 4. Gold borders on primary surfaces. */\n:is(:dsh(ui-primitives/UserMessageBubble.bubble)) {\n  border: 1px solid rgba(255, 190, 236, 0.42);\n  background-color: color-mix(in srgb, var(--dsw-specific-bubble) var(--dfy-user-bubble-opacity, 100%), transparent) !important;\n  box-shadow: 0 0 0 1px rgba(255, 190, 236, 0.08) inset;\n}\n:is(:dsh(ui-sidebar/SidebarRoot.newSession)) {\n  border-color: var(--dfy-gold-line) !important;\n  background-color: rgba(17, 9, 40, 0.12) !important;\n  box-shadow: 0 0 15px rgba(255, 190, 236, 0.12), inset 0 0 0 1px rgba(255, 190, 236, 0.13) !important;\n}\n:is(:dsh(ui-sidebar/SidebarRoot.newSession)):hover {\n  background-color: rgba(52, 29, 92, 0.20) !important;\n}\n:is(:dsh(ui-layout/AppFrame.sidebarCol)) {\n  border-right-color: rgba(255, 190, 236, 0.42) !important;\n  box-shadow: inset -1px 0 0 rgba(255, 190, 236, 0.16);\n}\n:is(:dsh(ui-sidebar/SidebarRoot.root)) {\n  background-image: var(--dfy-corner) !important;\n  background-position: top right !important;\n  background-size: 128px 128px !important;\n  background-repeat: no-repeat !important;\n}\n.dfy-theme-brand-name {\n  color: var(--dfy-gold-bright) !important;\n  text-shadow: 0 0 12px rgba(255, 190, 236, 0.28);\n}\n\n/* 5. Sidebar small icons: gold fish, puzzle, clock, bubbles. */\n:is(:dsh(ui-sidebar/SidebarRoot.panelGlyph)) {\n  color: var(--dfy-gold) !important;\n}\n[class*='panelList'] button[aria-label='插件'] [class*='panelGlyph'] {\n  background-image: var(--dfy-icon-plugins) !important;\n  background-position: center;\n  background-repeat: no-repeat;\n  background-size: contain;\n}\n[class*='panelList'] button[aria-label='自动化任务'] [class*='panelGlyph'] {\n  background-image: var(--dfy-icon-automation) !important;\n  background-position: center;\n  background-repeat: no-repeat;\n  background-size: contain;\n}\n[class*='panelList'] button[aria-label='更多'] [class*='panelGlyph'] {\n  background-image: var(--dfy-icon-more) !important;\n  background-position: center;\n  background-repeat: no-repeat;\n  background-size: contain;\n}\n[class*='panelList'] button[aria-label='插件'] [class*='panelGlyph'] > *,\n[class*='panelList'] button[aria-label='自动化任务'] [class*='panelGlyph'] > *,\n[class*='panelList'] button[aria-label='更多'] [class*='panelGlyph'] > * {\n  opacity: 0 !important;\n}\n[class*='newSessionContent'] > svg {\n  display: none !important;\n}\n[class*='newSessionContent']::before {\n  content: '';\n  flex: none;\n  width: 16px;\n  height: 16px;\n  background: var(--dfy-icon-new) center / contain no-repeat;\n}\n\n/* 6. Ambient fish school and bubbles behind the UI (static for performance). */\nbody::after {\n  content: '';\n  position: fixed;\n  inset: 0;\n  z-index: -1;\n  pointer-events: none;\n  background-image: var(--dfy-fish), var(--dfy-bubbles);\n  background-size: 900px 900px, 600px 600px;\n  background-repeat: repeat, repeat;\n  background-position: 0 0, 0 0;\n  opacity: 0.55;\n}\n\n/* Replace the sidebar's closing scroll fade with a fine gold divider. */\n[class*='scrollFade'] {\n  height: 1px !important;\n  bottom: 0 !important;\n  background: linear-gradient(90deg, transparent, var(--dfy-gold-line), transparent) !important;\n}\n\n/* === Cyrene · 往昔的涟漪 theme overlay === */\n:root {\n  --dfy-gold: #f2b6e6;\n  --dfy-gold-bright: #ffe3fb;\n  --dfy-gold-line: rgba(255, 184, 236, 0.58);\n  --dfy-bowl-empty: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CiAgPGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZkMWY0IiBzdHJva2Utd2lkdGg9IjIuMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj4KICAgIDxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjIzIiBmaWxsPSJyZ2JhKDU1LDI3LDk2LC41NSkiLz4KICAgIDxwYXRoIGQ9Ik0zMiAxN2w0IDEwIDEwIDEtOCA3IDMgMTEtOS02LTkgNiAzLTExLTgtNyAxMC0xWiIgb3BhY2l0eT0iLjY1Ii8+CiAgPC9nPgo8L3N2Zz4K\");\n  --dfy-bowl-rice: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CiAgPGRlZnM+PHJhZGlhbEdyYWRpZW50IGlkPSJnIiBjeD0iNTAlIiBjeT0iNDUlIiByPSI1NSUiPjxzdG9wIHN0b3AtY29sb3I9IiNmZmY3ZmYiLz48c3RvcCBvZmZzZXQ9Ii42IiBzdG9wLWNvbG9yPSIjZmZiNmVjIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjYmI4YmZmIi8+PC9yYWRpYWxHcmFkaWVudD48L2RlZnM+CiAgPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjMiIGZpbGw9InJnYmEoNTUsMjcsOTYsLjc1KSIgc3Ryb2tlPSIjZmZkMWY0IiBzdHJva2Utd2lkdGg9IjIuMiIvPgogIDxwYXRoIGQ9Ik0zMiAxNGw1LjIgMTMgMTQgMS0xMSA5IDQgMTQtMTItOC0xMiA4IDQtMTQtMTEtOSAxNC0xWiIgZmlsbD0idXJsKCNnKSIgc3Ryb2tlPSIjZmZmNWZmIiBzdHJva2Utd2lkdGg9IjEuMiIvPgogIDxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjMiIGZpbGw9IiNmZmY4ZmYiLz4KPC9zdmc+Cg==\");\n  --dfy-fish: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5MDAgOTAwIiB3aWR0aD0iOTAwIiBoZWlnaHQ9IjkwMCI+CiAgPGcgb3BhY2l0eT0iLjMyIiBmaWxsPSIjZmZkMWYzIj4KICAgIDxwYXRoIGQ9Ik0xMTAgMTIwYzI0LTMxIDU4LTIyIDUyIDEyLTEyIDI2LTM3IDM2LTUyLTEyWiIgdHJhbnNmb3JtPSJyb3RhdGUoLTIwIDExMCAxMjApIi8+CiAgICA8cGF0aCBkPSJNNjkwIDkwYzI4LTIwIDU1LTMgMzggMjUtMTYgMjEtNDMgMjEtMzgtMjVaIiB0cmFuc2Zvcm09InJvdGF0ZSgyNSA2OTAgOTApIi8+CiAgICA8cGF0aCBkPSJNODAwIDYwMGMyOS0yNiA1OC05IDQzIDE5LTE0IDIxLTQyIDIyLTQzLTE5WiIgdHJhbnNmb3JtPSJyb3RhdGUoNDAgODAwIDYwMCkiLz4KICAgIDxwYXRoIGQ9Ik0yNzAgNzUwYzMyLTI0IDYzLTUgNDUgMjMtMTcgMjAtNDcgMTgtNDUtMjNaIiB0cmFuc2Zvcm09InJvdGF0ZSgtMzUgMjcwIDc1MCkiLz4KICAgIDxwYXRoIGQ9Ik01OTAgNDEwYzIyLTI3IDU0LTE5IDQ4IDExLTExIDI0LTM0IDMyLTQ4LTExWiIgdHJhbnNmb3JtPSJyb3RhdGUoMTUgNTkwIDQxMCkiLz4KICAgIDxwYXRoIGQ9Ik0xMjAgNjIwYzI2LTIxIDUyLTYgMzggMjMtMTUgMjAtNDIgMTgtMzgtMjNaIiB0cmFuc2Zvcm09InJvdGF0ZSg3MCAxMjAgNjIwKSIvPgogICAgPHBhdGggZD0iTTQ4MCAxODBjMjAtMjUgNDgtMTUgNDIgMTEtMTAgMjAtMzEgMjctNDItMTFaIiB0cmFuc2Zvcm09InJvdGF0ZSgtMTAgNDgwIDE4MCkiLz4KICA8L2c+CiAgPGcgb3BhY2l0eT0iLjM4IiBmaWxsPSIjZmZmMWZkIj4KICAgIDxjaXJjbGUgY3g9IjE4MCIgY3k9IjMwMCIgcj0iMyIvPjxjaXJjbGUgY3g9Ijc2MCIgY3k9IjI2MCIgcj0iMi40Ii8+PGNpcmNsZSBjeD0iNDIwIiBjeT0iNTIwIiByPSIyIi8+PGNpcmNsZSBjeD0iODQwIiBjeT0iNzYwIiByPSIzIi8+PGNpcmNsZSBjeD0iOTAiIGN5PSI4MTAiIHI9IjIuMiIvPjxjaXJjbGUgY3g9IjYyMCIgY3k9IjY2MCIgcj0iMS44Ii8+CiAgPC9nPgogIDxnIG9wYWNpdHk9Ii4yNCIgZmlsbD0iI2I5YTRmZiI+CiAgICA8Y2lyY2xlIGN4PSIzMjAiIGN5PSI5MCIgcj0iMiIvPjxjaXJjbGUgY3g9IjU1MCIgY3k9IjgxMCIgcj0iMi40Ii8+PGNpcmNsZSBjeD0iOTAwIiBjeT0iMzQwIiByPSIyLjYiLz48Y2lyY2xlIGN4PSI0MCIgY3k9IjQyMCIgcj0iMiIvPgogIDwvZz4KPC9zdmc+Cg==\");\n  --dfy-bubbles: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgNjAwIiB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCI+CiAgPGcgZmlsbD0iI2ZmZjJmZCIgb3BhY2l0eT0iLjQ4Ij4KICAgIDxwYXRoIGQ9Ik05MCA4MGwyLjIgNi4yTDk4IDg4bC01LjggMS45TDkwIDk2bC0yLjItNi4xTDgyIDg4bDUuOC0xLjhaIi8+CiAgICA8cGF0aCBkPSJNNDAwIDE0MGwxLjggNS4yIDUgMS44LTUgMS45LTEuOCA1LjEtMS45LTUuMS01LTEuOSA1LTEuOFoiIG9wYWNpdHk9Ii44Ii8+CiAgICA8cGF0aCBkPSJNNTEwIDM3MGwyLjQgNi44IDYuNiAyLjItNi42IDIuNC0yLjQgNi42LTIuMi02LjYtNi44LTIuNCA2LjgtMi4yWiIvPgogICAgPHBhdGggZD0iTTIxMCA0NTBsMS44IDUgNC44IDEuOC00LjggMS44LTEuOCA1LTEuOC01LTQuOC0xLjggNC44LTEuOFoiLz4KICAgIDxwYXRoIGQ9Ik0zMzAgMjgwbDEuNSA0LjIgNC4xIDEuNi00LjEgMS42TDMzMCAyOTFsLTEuNS00LjYtNC4xLTEuNiA0LjEtMS42WiIgb3BhY2l0eT0iLjciLz4KICA8L2c+CiAgPGcgZmlsbD0iI2ZmYzdmMCIgb3BhY2l0eT0iLjI4Ij4KICAgIDxjaXJjbGUgY3g9IjQwIiBjeT0iMjEwIiByPSIyIi8+PGNpcmNsZSBjeD0iMTcwIiBjeT0iMzMwIiByPSIxLjQiLz48Y2lyY2xlIGN4PSI1NjAiIGN5PSIyMTAiIHI9IjIuNCIvPjxjaXJjbGUgY3g9IjMwMCIgY3k9IjkwIiByPSIxLjUiLz48Y2lyY2xlIGN4PSI0NzAiIGN5PSI1MTAiIHI9IjIiLz48Y2lyY2xlIGN4PSIxMjAiIGN5PSI1NjAiIHI9IjEuNiIvPgogIDwvZz4KPC9zdmc+Cg==\");\n  --dfy-corner: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij4KICA8ZGVmcz4KICAgIDxyYWRpYWxHcmFkaWVudCBpZD0iZyIgY3g9IjUwJSIgY3k9IjQ1JSIgcj0iNTUlIj48c3RvcCBzdG9wLWNvbG9yPSIjNWEyYThjIi8+PHN0b3Agb2Zmc2V0PSIuNjUiIHN0b3AtY29sb3I9IiMyMzExNDciLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwZjA4MjQiLz48L3JhZGlhbEdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJzIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZjVmZiIvPjxzdG9wIG9mZnNldD0iLjkiIHN0b3AtY29sb3I9IiNmZmI3ZWIiLz48L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KICA8Y2lyY2xlIGN4PSI2NCIgY3k9IjY0IiByPSI0NiIgZmlsbD0idXJsKCNnKSIgc3Ryb2tlPSIjZmZkMWYzIiBzdHJva2Utd2lkdGg9IjIuNSIvPgogIDxjaXJjbGUgY3g9IjY0IiBjeT0iNjQiIHI9IjQwIiBmaWxsPSJub25lIiBzdHJva2U9IiNlOGQ0ZmYiIHN0cm9rZS1vcGFjaXR5PSIuNCIvPgogIDxwYXRoIGQ9Ik02NCAyNWw2LjQgMjMgMjItNS42LTE2LjcgMTYuNCAxNi43IDE2LjQtMjItNS42TDY0IDkzbC02LjQtMjMtMjIgNS42TDUyLjMgNTkgMzUuNiA0Mi42bDIyIDUuNloiIGZpbGw9InVybCgjcykiIHN0cm9rZT0iI2ZmZjVmZiIgc3Ryb2tlLXdpZHRoPSIxLjIiLz4KICA8Y2lyY2xlIGN4PSI2NCIgY3k9IjU5IiByPSI2IiBmaWxsPSIjZmZmM2ZkIi8+CiAgPGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZjZmVmIiBzdHJva2Utd2lkdGg9IjEuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBvcGFjaXR5PSIuOSI+CiAgICA8cGF0aCBkPSJNNjQgNTljLTctNy00LTE1IDItMTggNCA4IDQgMTUtMiAxOFoiLz48cGF0aCBkPSJNNjQgNTljMS04IDktMTMgMTctMTItNCA3LTEwIDEyLTE3IDEyWiIvPjxwYXRoIGQ9Ik02NCA1OWM3LTQgMTUgMSAxNyA4LTggMS0xNC0yLTE3LThaIi8+PHBhdGggZD0iTTY0IDU5Yy0zLTgtMTEtMTItMTgtOCA1IDYgMTEgOSAxOCA4WiIvPgogIDwvZz4KPC9zdmc+Cg==\");\n  --dfy-icon-new: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZkMWYzIiBzdHJva2Utd2lkdGg9IjEuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj4KICA8cGF0aCBkPSJNNSAxOWM2LTEgMTAtNSAxMy0xMi02IDEtMTAgNC0xMiA4LTEgMi0xIDMtMSA0WiIgZmlsbD0icmdiYSgxOTAsMTMwLDI1NSwuMTgpIi8+CiAgPHBhdGggZD0iTTcgMTZjMy00IDYtNiAxMC04TTE4IDN2NE0xNiA1aDQiLz4KPC9zdmc+Cg==\");\n  --dfy-icon-plugins: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZkMWYzIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj4KICA8cGF0aCBkPSJNMTIgMi44bDIuMiA1LjYgNS43IDIuMi01LjcgMi4yTDEyIDE4LjRsLTIuMi01LjZMNC4xIDEwLjZsNS43LTIuMloiIGZpbGw9InJnYmEoMTkwLDEzMCwyNTUsLjE0KSIvPgogIDxwYXRoIGQ9Ik0xOSAxNmwxIDIuNCAyLjIgMS0yLjIgMUwxOSAyM2wtMS0yLjYtMi4yLTEgMi4yLTFaIi8+Cjwvc3ZnPgo=\");\n  --dfy-icon-automation: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZkMWYzIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSI3LjciLz4KICA8cGF0aCBkPSJNMTIgNy41VjEybDMgMS44Ii8+CiAgPHBhdGggZD0iTTQuMiA1bDIuMiAyLjJNMTkuOCAxOWwtMi4yLTIuMiIvPgogIDxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEuMSIgZmlsbD0iI2U4ZDRmZiIgc3Ryb2tlPSJub25lIi8+Cjwvc3ZnPgo=\");\n  --dfy-icon-more: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZkMWYzIiBzdHJva2Utd2lkdGg9IjEuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSI4LjIiLz4KICA8Y2lyY2xlIGN4PSI4LjYiIGN5PSIxMiIgcj0iMS4xIiBmaWxsPSIjZmZkMWYzIiBzdHJva2U9Im5vbmUiLz4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxLjEiIGZpbGw9IiNlN2M4ZmYiIHN0cm9rZT0ibm9uZSIvPgogIDxjaXJjbGUgY3g9IjE1LjQiIGN5PSIxMiIgcj0iMS4xIiBmaWxsPSIjZmZkMWYzIiBzdHJva2U9Im5vbmUiLz4KPC9zdmc+Cg==\");\n}\nbody::after { opacity: 0.42 !important; }\n","builtIn":false,"aiPreset":true,"aiId":"cyrene-hsr"}},"presets":{"ai:cyrene-hsr":{"labels":{"workspace":"记忆庭院","newSession":"写下新故事","plugins":"插件","automation":"自动化任务","more":"更多"},"backgroundMotion":false,"dynamicBackdropPaused":false,"dynamicBackdropVolume":0,"inlineCodeInvert":true,"backgroundEffect":"static","borderColor":"#f6c4ff","cornerColor":"#ffc1ec","brandAlign":"center","environmentGlassBlur":3,"composerGlassBlur":7,"rightSidebarButtonOpacity":22,"settingsBackgroundBlur":2,"settingsBackgroundOpacity":100,"settingsCardOpacity":8,"settingsCardBlur":0,"settingsNavActiveBgOpacity":100,"settingsNavActiveBgBlur":0,"selectedOptionBgOpacity":100,"selectedOptionBgBlur":0,"settingsInputBgOpacity":100,"settingsInputBgBlur":0,"changedFilesOpacity":100,"changedFilesBlur":0,"userBubbleOpacity":24,"composerBorderColor":"#f6c4ff","composerBorderOpacity":58,"composerPlusBgOpacity":100,"composerPlusIconOpacity":100,"composerPlusBgBlur":0,"uiColors":{"settingsNavActiveBg":"","settingsNavActiveText":"","settingsNavIdleText":"","settingsNavHoverBg":"","selectedOptionBg":"","selectedOptionBorder":"","settingsCardBg":"","settingsCardBorder":"","settingsInputBg":"","settingsInputBorder":"","settingsTextPrimary":"","settingsTextSecondary":"","settingsTextMuted":"","settingsButtonBg":"","settingsButtonBorder":"","settingsButtonText":"","changedFilesFill":"","changedFilesBorder":"","composerPlusBg":"#8b5fdf","composerPlusIcon":"#fff3fd","sidebarToggleColor":"","sessionPanelToggleColor":"","headerMoreColor":"","sidebarMoreColor":"","statsTextColor":"","contextMeterColor":"","viewTabsColor":"","sentMessageTimeColor":"#f5c8ff","sentMessageActionColor":"#ffd4f4","environmentTitleColor":"#f8e45c","backgroundJobsTitleColor":"#f8e45c","environmentFileIconColor":"#f8e45c","environmentFileTimeColor":"#f8e45c","environmentTextColor":"","environmentRowHoverBgColor":"","sidebarSessionTextColor":"","sidebarSessionHoverBgColor":"","conversationTextColor":"","conversationBlockBgColor":"","inlineCodeBgColor":"","inlineCodeTextColor":"","codeBlockBgColor":"","tooltipBgColor":"","tooltipTextColor":""},"brandLogoSize":44,"brandLogoShape":"circle","brandLogoFrame":true,"brandLogoBow":true,"brandLogoFrameColor":"#ffc7f0","brandLogoBowColor":"#ffb0e8","modeNames":{"standard":"","chat":"","ptc":"","minimal":"","cordis":""},"accessNames":{"readOnly":"","workspaceWrite":"","fullAccess":"","auto":""},"settingsNavNames":{"account":"","general":"","models":"","agentPresets":"","remoteConnection":"","workshop":""},"accountMenuNames":{"settings":"","contact":"","signOut":"","signIn":""},"accountMenuBg":"#3381bb","accountMenuBgOpacity":7,"accountMenuBgBlur":4,"workspaceHeaderColors":{"title":"#ffd6f6","search":"#fff0ff","viewOptions":"#fff0ff","add":"#f0d3ff"},"modeShowSuffix":true,"accessShowSuffix":true,"beautifyAdjustMode":true,"userAvatarShape":"circle","userAvatarFrame":true,"userAvatarFrameColor":"#ffc7f0","globalFontColor":"","globalBlockBgColor":"","userNameplate":{"enabled":false,"background":"","backgroundOpacity":0,"text":"","borderColor":"#deba75"},"taskPanelBg":"#3a86c2","taskPanelBgOpacity":21,"taskPanelBgBlur":12,"thinking":{"phrases":"正在翻动记忆的书页；星光落在玫瑰上；往昔的花朵正在绽放…","showTimer":true,"iconHeight":40},"badge":{"enabled":true,"background":"#ffd1f1","text":"#3a1d5c","backgroundOpacity":60,"borderColor":"#ffb4e9","position":"center","autoLength":false,"length":157}}}}
    const AI_THEME_ASSET_URLS = {"ai:cyrene-hsr":{"themeBackdrop":"plugins/@local/dsh-dafeiyu-studio/assets/ai-cyrene-hsr-themeBackdrop-4698589b0842.webp","brandLogo":"plugins/@local/dsh-dafeiyu-studio/assets/ai-cyrene-hsr-brandLogo-a7bb60c79024.webp","heroImage":"plugins/@local/dsh-dafeiyu-studio/assets/ai-cyrene-hsr-heroImage-b6d4cac99544.webp","settingsBackground":"plugins/@local/dsh-dafeiyu-studio/assets/ai-cyrene-hsr-settingsBackground-63b13d3c9a36.webp","brandFont":"plugins/@local/dsh-dafeiyu-studio/assets/ai-cyrene-hsr-ZCOOLKuaiLe-Regular-73a68704e176.ttf","rightGuideFilesIcon":"plugins/@local/dsh-dafeiyu-studio/assets/ai-cyrene-hsr-right-guide-files-785f5526358c.svg","rightGuideTerminalIcon":"plugins/@local/dsh-dafeiyu-studio/assets/ai-cyrene-hsr-right-guide-terminal-edc4d7b8a0f0.svg","rightGuideMoreIcon":"plugins/@local/dsh-dafeiyu-studio/assets/ai-cyrene-hsr-right-guide-more-7dcc39ed06b5.svg","statusIcon":"plugins/@local/dsh-dafeiyu-studio/assets/ai-cyrene-hsr-status-star-f97f79d002b0.svg","composerSendSending":"plugins/@local/dsh-dafeiyu-studio/assets/ai-cyrene-hsr-send-sending-673b5faa7dd5.svg","composerSendStop":"plugins/@local/dsh-dafeiyu-studio/assets/ai-cyrene-hsr-send-stop-41f286b4dd56.svg","suffixSwitchIcon":"plugins/@local/dsh-dafeiyu-studio/assets/ai-cyrene-hsr-suffix-switch-9d0c1fe59394.svg"}}

    const DICT = {
      zh: {
        section: '大肥鱼工坊',
        'page.title': '大肥鱼工坊',
        'page.description': '这里管理当前主题的完整外观：预设切换、主页壁纸、Logo、品牌名与铭牌、基础配色、颜色中心、输入框边框、发送状态图标、字体、页面背景、透明效果、模式与权限后缀开关、用户头像与铭牌、任务栏和美化调整模式都在本插件里。切换预设会整套替换，不依赖其他主题插件。点击面板标题可以展开或折叠。',
        'theme.select': '主题预设',
        'theme.hint': '切换预设会同时更换主页壁纸、Logo、名称、基础配色和整套工坊设置。',
        'theme.active': '当前使用',
        'theme.new': '新建自定义主题',
        'theme.newTitle': '新建自定义主题',
        'theme.newHint': '将复制当前主题的外观、素材和工坊设置，之后可以继续修改。',
        'theme.aiTitle': 'AI 创建主题',
        'theme.aiHint': '写下你想要的主题想法或关键词。AI 会先和你确认需求，再以「大肥鱼·深海工坊」为母版创建新主题。',
        'theme.aiPlaceholder': '例如：星穹铁道 昔涟 / 星海、白色与紫色、花朵、女仆',
        'theme.aiCreate': '用 AI 创建主题',
        'theme.aiStarting': '正在交给 AI…',
        'theme.aiUnavailable': '当前会话不可用，请先打开一个会话。',
        'theme.aiError': '未能把请求发送给 AI，请稍后重试。',
        'theme.aiPromptPrefix': '请先阅读并使用 theme-preset-creation skill，根据下面的用户初步想法创建一个新的主题预设；开始前先和用户确认需要补充的信息。',
        'theme.namePlaceholder': '输入新主题名称',
        'theme.nameRequired': '请输入主题名称。',
        'theme.nameExists': '已有同名主题，请换一个名称。',
        'theme.create': '创建',
        'theme.cancel': '取消',
        'theme.delete': '删除',
        'theme.deleteTitle': '删除自定义主题',
        'theme.deleteConfirm': '确定删除「{name}」吗？该主题的素材和工坊设置也会一起删除，操作无法撤销。',
        'theme.working': '处理中…',
        'adjust.title': '美化调整模式',
        'adjust.hint': '开启后，鼠标悬停在可调整的按钮、图标或面板上，会在合适位置滑出圆形「改」按钮；点击直接跳到对应的设置板块。关闭后恢复为只在设置中修改。',
        'adjust.enable': '启用美化调整模式',
        'adjust.enableHint': '关闭后，悬停不会出现调整按钮。',
        'conversation.title': '对话',
        'conversation.hint': '调整对话消息的文字颜色，以及对话中的代码片段和悬停提示。',
        'globalFont.title': '全局字体',
        'globalFont.hint': '设置整个界面使用的全局字体；全局字体颜色和文字背景块颜色作为默认值，面板内可单独覆盖。品牌铭牌和用户名如单独上传了专属字体，仍使用专属字体；其他文字默认跟随全局字体。',
        'globalFont.font': '全局字体文件',
        'globalFont.fontHint': '上传 .ttf / .otf / .woff / .woff2 字体；留空时跟随 DSH 当前字体。此字体应用到整个界面，但不会覆盖已单独设置的品牌字体和用户名字体。',
        'globalFont.fontSample': '全局字体示例 Aa 汉字',
        'globalFont.color': '全局字体颜色',
        'globalFont.colorHint': '作为整个界面的默认文字颜色；已经单独设置文字颜色的铭牌、设置项、会话、环境面板和对话等仍保留自己的颜色。',
        'globalFont.backgroundGroup': '文字背景块',
        'globalFont.blockBg': '全局文字背景块颜色',
        'globalFont.blockBgHint': '统一覆盖对话消息气泡、会话列表行和环境面板行等文字背景块；留空时跟随主题。各面板内单独设置后优先。',
        'adjust.button': '改',
        'adjust.buttonTitle': '调整此处设置',
        'theme.builtin': '内置',
        'theme.backdrop.title': '主页背景',
        'theme.backdrop.image': '静态壁纸',
        'theme.backdrop.imageHint': '铺满整个界面的主背景图；优先度低于动态壁纸。',
        'theme.backdrop.dynamicImage': '动态壁纸',
        'theme.backdrop.dynamicImageHint': '支持 GIF / WebP / APNG 动图与 MP4 / WebM 视频（最大 512MB）；上传后开启下方滑动开关生效。',
        'theme.backdrop.dynamicCredit': '示例动态壁纸「大肥鱼的日常生活」来自 Wallpaper Engine 创意工坊（Workshop 3830362729），作者：落雨无声（抖音 / B站：落雨无声）。请尊重原作者，仅用于个人主题。',
        'theme.backdrop.fit': '铺放方式',
        'theme.backdrop.fitCover': '铺满',
        'theme.backdrop.fitContain': '适应',
        'theme.backdrop.fitTile': '平铺',
        'theme.backdrop.blur': '壁纸模糊',
        'theme.backdrop.opacity': '面板不透明度',
        'theme.brand.logo': 'Logo 图片',
        'theme.brand.logoHint': '显示在左上角品牌区；可在下方选择圆形或方形、头像框和蝴蝶结；支持 GIF / WebP / APNG 动图，上传后保留动画。留空时保留 DSH 默认标志。',
        'theme.brand.name': '名称',
        'theme.brand.nameHint': '显示在品牌区；铭牌样式时使用这段文字。',
        'theme.brand.hideName': '隐藏名称',
        'theme.brand.nameStyle': '名称样式',
        'theme.brand.styleText': '文字',
        'theme.brand.styleBadge': '铭牌',
        'theme.hero.title': '欢迎页',
        'theme.hero.image': '欢迎页图片',
        'theme.hero.imageHint': '显示在欢迎页上方；留空时使用 DSH 默认图案。',
        'theme.hero.imageSynced': '欢迎页 Logo 自动使用「品牌 Logo」，修改品牌 Logo 后两处同步，无需单独上传欢迎页图片。',
        'theme.hero.headline': '欢迎页标题',
        'theme.hero.headlineHint': '留空时使用 DSH 默认标题。',
        'theme.hero.hideCode': '隐藏欢迎页代码图',
        'theme.save': '保存',
        'theme.jsonError': 'JSON 格式无效，请检查后再保存。',
        'theme.variables.title': '基础配色变量（高级）',
        'theme.variables.hint': '直接编辑当前主题的配色变量 JSON；颜色使用 light / dark 两个值，其余变量使用字符串。保存后立即应用。',
        'theme.customCss.title': 'Custom CSS（高级）',
        'theme.customCss.hint': '当前主题附带的 CSS，与内置预设一起保存；切换预设时会使用各自的内容。',
        'legacy.active': '检测到旧的「自定义主题」插件仍在运行。它和本插件都会管理主题样式，可能互相覆盖；请到「插件」里停用它，然后刷新页面。',
        'logo.title': '品牌 Logo',
        'logo.size': 'Logo 大小',
        'logo.hint': '调整左上角品牌 Logo 的显示大小；调大时品牌栏会自动撑开。Logo 图片在下方选择；可选择圆形或方形，并独立开关头像框与蝴蝶结；支持 GIF / WebP 动图。',
        'logo.shape': 'Logo 形状',
        'logo.shapeHint': '选择圆形或方形；头像框形状会跟随图片形状。',
        'logo.shapeCircle': '圆形',
        'logo.shapeSquare': '方形',
        'logo.frame': '头像框',
        'logo.frameToggle': '显示头像框',
        'logo.frameToggleHint': '关闭后隐藏头像框，但不影响蝴蝶结；上传自定义头像框后会替换内置金边头像框。',
        'logo.frameColor': '头像框颜色',
        'logo.frameColorHint': '仅作用于内置头像框；自定义头像框使用图片本身的颜色。',
        'logo.frameImage': '自定义头像框',
        'logo.frameImageHint': '上传透明底 PNG / GIF / WebP 头像框；上传后替换内置金边头像框，蝴蝶结仍独立控制；留空使用内置头像框。',
        'logo.bow': '蝴蝶结',
        'logo.bowToggle': '显示蝴蝶结',
        'logo.bowToggleHint': '关闭后隐藏底部蝴蝶结，与头像框互相独立。',
        'logo.bowColor': '蝴蝶结颜色',
        'logo.bowColorHint': '调整底部蝴蝶结的金色与高光颜色。',
        'brand.title': '铭牌文字',
        'brand.align': '文字对齐',
        'brand.alignHint': '仅当「名称样式」选择「文字」时生效；铭牌样式中的文字固定居中，位置和长度在下方「铭牌样式」里调整。',
        'brand.center': '居中',
        'brand.left': '左对齐',
        'brand.right': '右对齐',
        'position.center': '居中',
        'position.left': '靠左',
        'position.right': '靠右',
        'brand.font': '花字字体',
        'brand.fontHint': '上传 .ttf / .otf / .woff / .woff2 艺术字体后，铭牌文字会使用该字体；留空使用原字体。',
        'brand.fontNone': '尚未选择字体',
        'brand.fontChoose': '选择字体',
        'brand.fontReplace': '更换字体',
        'brand.fontClear': '清除字体',
        'brand.fontBusy': '处理中…',
        'brand.fontSample': '大肥鱼',
        'page.autoSave': '修改会立即生效，并保存在当前主题预设里。',
        'page.localOnly': '图片与偏好只保存在本机浏览器；更换浏览器或清除站点数据后需要重新设置。',
        'error.type': '只支持 GIF、WebP、PNG、JPEG 或 AVIF 图片。',
        'error.size': '图片不能超过 20 MB。',
        'error.storage': '图片保存失败；请检查浏览器的存储空间或隐私设置。',
        'error.fontType': '只支持 TTF、OTF、WOFF 或 WOFF2 字体文件。',
        'error.fontSize': '字体文件不能超过 20 MB。',
        'error.fontStorage': '字体保存失败；请检查浏览器的存储空间或隐私设置。',
        'look.title': '动态壁纸',
        'look.motion': '使用动态壁纸',
        'look.motionHint': '开启后播放上传的动态壁纸；关闭后使用静态壁纸。背景小鱼与气泡特效由下方独立控制。',
        'look.pause': '暂停动态壁纸',
        'look.pauseHint': '开启后停在当前画面；关闭后从当前画面继续播放，不会从头开始。GIF / APNG / 动态 WebP 也会使用逐帧画布尝试同样的暂停行为。',
        'look.volume': '动态壁纸音量',
        'look.volumeHint': '仅对带声音的 MP4 / WebM 动态壁纸生效；0 为静音。浏览器可能要求先在页面上点击一次才能出声。',
        'border.title': '边框颜色',
        'border.color': '边框颜色',
        'border.hint': '只调整边框和分隔线颜色；铭牌文字、图标、鱼群和铁碗仍保留大肥鱼工坊的默认金色装饰。',
        'corner.title': '侧栏右上角角饰',
        'corner.color': '角饰颜色',
        'corner.colorHint': '只改变左侧栏右上角的金属角饰，和「边框颜色」互不影响。',
        'corner.image': '自定义角饰图片',
        'corner.imageHint': '可选。上传后替换内置金色角饰，颜色设置不再作用于该图片；留空使用内置角饰。',
        'bubble.title': '我的消息气泡',
        'bubble.opacity': '气泡不透明度',
        'bubble.hint': '只调整已发送消息的对话框底色；文字保持不透明。',
        'colors.title': '颜色中心',
        'colors.hint': '这里的每一项都是独立颜色设置，留空时跟随当前主题。快速调色盘标题旁的小圆显示当前颜色；展开后可以用「打开光谱取色器」精调颜色。',
        'colors.settings': '设置界面',
        'colors.main': '主页面与输入框',
        'colors.settingsNavActiveBg': '设置侧栏选中项背景',
        'colors.settingsNavActiveText': '设置侧栏选中项文字',
        'colors.settingsNavIdleText': '设置侧栏未选中文字 / 图标',
        'colors.settingsNavHoverBg': '设置侧栏悬停背景',
        'colors.selectedOptionBg': '已选按钮背景（主题 / 外观）',
        'colors.selectedOptionBorder': '已选按钮边框（主题 / 外观）',
        'colors.settingsCardBg': '设置卡片背景',
        'colors.settingsCardBgHint': '配合「设置面板」卡片里的「卡片不透明度」一起生效。',
        'colors.settingsCardBorder': '设置卡片边框',
        'colors.settingsInputBg': '设置输入框背景',
        'colors.settingsInputBorder': '设置输入 / 控件边框',
        'colors.settingsTextPrimary': '设置主文字',
        'colors.settingsTextSecondary': '设置次要文字',
        'colors.settingsTextMuted': '设置辅助文字',
        'colors.settingsButtons': '设置页按钮',
        'colors.settingsButtonsHint': '作用于「新建自定义主题」「选择图片」「更换图片」「清除」「全部应用」等工坊操作按钮；危险确认按钮仍保留独立红色样式。',
        'colors.settingsButtonBg': '设置页按钮背景',
        'colors.settingsButtonBorder': '设置页按钮边框',
        'colors.settingsButtonText': '设置页按钮文字 / 图标',
        'colors.changedFilesFill': '已编辑文件卡片背景',
        'colors.changedFilesFillHint': '配合「已编辑文件卡片」里的不透明度和模糊一起生效。',
        'colors.changedFilesBorder': '已编辑文件卡片边框',
        'colors.composerPlusBg': '输入框 “+” 按钮（添加文件或调用指令）背景',
        'colors.composerPlusIcon': '输入框 “+” 按钮（添加文件或调用指令）图标',
        'colors.composerPlusBgOpacity': '输入框 “+” 按钮背景不透明度',
        'colors.composerPlusIconOpacity': '输入框 “+” 图标不透明度',
        'colors.composerBorder': '输入框边框颜色',
        'colors.composerBorderOpacity': '输入框边框不透明度',
        'colors.composerBorderHint': '不透明度为 0 时边框隐藏；调整后会覆盖主题自带的边框颜色。',
        'colors.utility': '顶部视图与工具栏',
        'colors.utilityHint': '留空时跟随主题颜色；这些颜色只覆盖对应的顶部按钮图标。',
        'colors.sidebarToggle': '侧边栏打开 / 收起按钮',
        'colors.sessionPanelToggle': '隐藏 / 显示会话面板按钮',
        'colors.headerMore': '顶部「更多操作」按钮',
        'colors.sidebarMore': '侧边栏「更多」按钮',
        'colors.statsText': '底部轮次 / 步数 / 用量文字',
        'colors.contextMeter': '底部上下文占用文字',
        'colors.viewTabs': '顶部视图标签（对话 / 轨迹 / 更多视图 …）',
        'colors.messageEnv': '已发送消息下方',
        'colors.conversationText': '对话文字颜色',
        'colors.conversationTextHint': '留空时跟随全局字体颜色；单独设置后，全局字体颜色不会再覆盖对话文字。',
        'colors.conversationBlockBg': '对话消息背景块',
        'colors.conversationBlockBgHint': '作用于你的消息气泡背景；留空时跟随全局文字背景块；全局也未设置时跟随主题。',
        'colors.followGlobal': '跟随全局',
        'colors.restoreFollowGlobal': '恢复跟随全局',
        'colors.sentMessageTime': '已发送消息下方的时间',
        'colors.sentMessageAction': '已发送消息下方的复制 / 操作按钮',
        'colors.environmentTitle': '环境面板的「环境」标题',
        'colors.backgroundJobsTitle': '环境面板的「后台任务」标题',
        'colors.environmentFileIcon': '环境面板文件前方的图标',
        'colors.environmentFileTime': '环境面板文件末尾的时间',
        'colors.environmentText': '环境面板文字内容',
        'colors.environmentTextHint': '留空时跟随全局字体颜色；单独设置后，全局字体颜色不会再覆盖这些文字。',
        'colors.environmentRowHoverBg': '环境面板行悬停背景块',
        'colors.environmentRowHoverBgHint': '留空时跟随全局文字背景块；全局也未设置时跟随主题。',
        'colors.messageCodeTips': '消息代码与悬停提示',
        'colors.inlineCodeInvert': '行内代码背景与文字互为反色',
        'colors.inlineCodeInvertHint': '开启后文字颜色会根据背景自动取反色；关闭后使用下面的文字颜色',
        'colors.inlineCodeBg': '行内代码背景（例如 `theme/CREDITS.md`）',
        'colors.inlineCodeBgHint': '留空时跟随主题主色（当前为蓝色）',
        'colors.inlineCodeText': '行内代码文字颜色',
        'colors.inlineCodeTextHint': '仅在关闭「互为反色」后生效；留空时跟随主题',
        'colors.codeBlockBg': '代码块背景',
        'colors.tooltipBg': '悬停提示背景',
        'colors.tooltipText': '悬停提示文字',
        'colors.inherit': '跟随主题',
        'colors.followTheme': '恢复跟随主题',
        'colors.palette': '快速调色盘',
        'colors.paletteHint': '点击色块可快速应用；需要精调时点击上方的「打开光谱取色器」。',
        'colors.spectrum.trigger': '打开光谱取色器',
        'colors.spectrum.title': '精调颜色',
        'colors.spectrum.hint': '在光谱区域点击或拖动选择颜色，再用色相条调整色调，最后点击确认。',
        'colors.spectrum.area': '光谱颜色区域',
        'colors.spectrum.hue': '色相',
        'colors.spectrum.quick': '快速选择',
        'colors.spectrum.cancel': '取消',
        'colors.spectrum.confirm': '确认',
        'batch.title': '批量调整背景',
        'batch.hint': '勾选多个背景内容，再统一设置颜色、不透明度和背景模糊；可以按需单项应用，也可以一次全部应用。',
        'batch.color': '统一颜色',
        'batch.opacity': '统一不透明度',
        'batch.blur': '统一背景模糊',
        'batch.applyColor': '应用颜色',
        'batch.applyOpacity': '应用不透明度',
        'batch.applyBlur': '应用背景模糊',
        'batch.applyAll': '全部应用',
        'batch.selectAll': '全选',
        'batch.clear': '清空',
        'batch.selected': '已选 {count} 项',
        'batch.target.settingsNavActiveBg': '设置侧栏选中项背景',
        'batch.target.selectedOptionBg': '已选外观按钮背景',
        'batch.target.settingsCardBg': '设置内容卡片',
        'batch.target.settingsInputBg': '设置输入框背景',
        'batch.target.changedFilesFill': '已编辑文件卡片',
        'batch.target.composerPlusBg': '输入框 “+” 按钮背景',
        'labels.title': '侧栏文案',
        'labels.hint': '留空会回退到默认名称。',
        'labels.workspace': '工作区标题',
        'labels.newSession': '新会话按钮',
        'labels.plugins': '「插件」按钮',
        'labels.automation': '「自动化任务」按钮',
        'labels.more': '「更多」按钮',
        'labels.icons': '侧栏图标',
        'labels.newSessionIcon': '新会话按钮图标',
        'labels.newSessionIconHint': '替换左侧「再来一碗」按钮的图标；留空使用主题默认图标。',
        'labels.workspaceIcon': '工作区文件夹图标',
        'labels.workspaceIconHint': '替换工作区列表里的文件夹图标；留空使用 DSH 默认图标。',
        'labels.pluginsIcon': '「插件」图标',
        'labels.pluginsIconHint': '替换左侧侧栏里「插件」按钮的图标；留空使用主题默认图标。',
        'labels.automationIcon': '「自动化任务」图标',
        'labels.automationIconHint': '替换左侧侧栏里「自动化任务」按钮的图标；留空使用主题默认图标。',
        'labels.moreIcon': '「更多」图标',
        'labels.moreIconHint': '替换左侧侧栏里「更多」按钮的图标；留空使用主题默认图标。',
        'modes.title': '模式与权限',
        'modes.hint': '自定义会话模式和访问权限在会话顶部、输入框以及新会话选择里的名称与图标；模式说明文字保持固定，不能修改。',
        'modes.suffix': '保留原模式名后缀',
        'modes.suffixHint': '修改模式名称后，默认在名称后追加原模式名（括号形式）用于区分；关闭后只显示自定义名称。',
        'modes.agentGroup': '会话模式',
        'modes.accessGroup': '访问权限',
        'modes.name': '显示名称',
        'modes.nameHint': '留空使用原名称。',
        'modes.icon': '图标',
        'modes.iconHint': '上传 PNG / GIF / WebP 图标；留空使用 DSH 默认图标。',
        'modes.standard': '标准模式',
        'modes.standardDescription': '处理代码、文件和资料，适合大多数任务。Agent 会按需使用检索、编辑和终端等工具。',
        'modes.chat': '聊天模式',
        'modes.chatDescription': '接近 DeepSeek 网页端的对话体验：按需联网搜索、阅读链接后作答。不读写文件，也不运行命令。',
        'modes.ptc': 'PTC 模式',
        'modes.ptcDescription': '包含标准模式的所有能力，更适合批量调用工具，并对结果进行筛选、整理、去重、统计或汇总的任务。',
        'modes.minimal': '极简模式',
        'modes.minimalDescription': 'Agent 使用终端和图片读取工具，并支持上下文压缩，适合测试和对比其基础表现。',
        'modes.cordis': '创造模式',
        'modes.cordisDescription': '用对话定制 DSH：让 Agent 编写插件，添加新功能或界面；也能组合工具和提示词，创建自己的模式。',
        'modes.readOnly': '仅可查看',
        'modes.workspaceWrite': '工作区内修改',
        'modes.fullAccess': '完全权限',
        'modes.auto': '自动审查',
        'modes.accessSuffix': '保留原权限名后缀',
        'modes.accessSuffixHint': '修改访问权限名称后，默认在名称后追加原权限名（括号形式）用于区分；关闭后只显示自定义名称。',
        'modes.menuModeSuffix': '显示原模式名后缀',
        'modes.menuAccessSuffix': '显示原权限名后缀',
        'modes.switchIcon': '全局滑动条圆钮图标',
        'modes.switchIconHint': '统一替换设置页所有滑动条圆点和开关圆钮，包括模式 / 权限后缀开关、菜单后缀开关以及 DSH 原生开关；只支持静态图片，留空使用默认样式。',
        'thinking.title': '思考状态',
        'thinking.phrases': '思考语句',
        'thinking.phrasesHint': '用中文分号「；」或英文分号「;」分隔；每次开始思考时随机选一句。语句末尾已有标点或符号（如「！」「？」）时，用时前不会再追加逗号。',
        'thinking.showTimer': '显示用时',
        'thinking.showTimerHint': '保留「用时 x…」的计时显示。',
        'thinking.icon': '思考图标',
        'thinking.iconHint': '可上传 GIF / WebP 动图或 PNG / JPEG；留空时使用原来的小鲸鱼尾巴。',
        'thinking.iconShape': '图标形状',
        'thinking.iconShapeHint': '选择圆形或方形；思考头像框会跟随图标形状。',
        'thinking.shapeCircle': '圆形',
        'thinking.shapeSquare': '方形',
        'thinking.iconFrame': '思考头像框',
        'thinking.iconFrameToggle': '显示思考头像框',
        'thinking.iconFrameToggleHint': '内置为泡泡外形头像框，没有蝴蝶结；上传自定义头像框后会替换内置泡泡头像框。',
        'thinking.iconFrameColor': '思考头像框颜色',
        'thinking.iconFrameColorHint': '仅作用于内置泡泡头像框；自定义头像框使用图片本身的颜色。',
        'thinking.iconFrameImage': '自定义思考头像框',
        'thinking.iconFrameImageHint': '上传透明底 PNG / GIF / WebP 头像框；上传后替换内置泡泡头像框；留空使用内置泡泡头像框。',
        'thinking.iconHeight': '思考图标高度',
        'thinking.iconHeightHint': '拖动调整自定义图标显示高度。',
        'right.title': '右上角环境面板',
        'right.backgroundGroup': '环境面板背景',
        'right.background': '环境面板背景图',
        'right.backgroundHint': '只作用于右上角展开的环境面板；留空时保持透明底。它和右侧大侧栏是两块独立区域。',
        'right.blur': '环境面板背景模糊',
        'right.blurHint': '拖动调整环境侧栏的背景模糊强度；0 表示关闭。',
        'right.clear': '清除背景',
        'messageBox.title': '输入框背景',
        'messageBox.background': '输入框背景图',
        'messageBox.backgroundHint': '作用于底部输入框；留空时保持原有的透明金边样式。',
        'messageBox.blur': '输入框背景模糊',
        'messageBox.blurHint': '拖动调整底部消息框的背景模糊强度；0 表示关闭。',
        'sendButton.title': '发送按钮状态图标',
        'sendButton.hint': '铁碗是空闲状态的图标；发送中、思考中以及继续生成 / 重试状态可以分别上传图片替换。上传 GIF / WebP 可保留动画。',
        'sendButton.idleGroup': '空闲时：铁碗',
        'sendButton.activityGroup': '发送中与思考中',
        'sendButton.image': '输入为空时（空碗）',
        'sendButton.imageHint': '输入为空时显示；上传后替换主题的空铁碗，留空则使用主题原有空碗。',
        'sendButton.ready': '有内容时（盛饭）',
        'sendButton.readyHint': '输入框有文字或附件时显示；上传后替换主题的盛饭铁碗，留空则使用主题原有饭碗。',
        'sendButton.sending': '发送中（转圈）',
        'sendButton.sendingHint': '点击发送后等待期间显示；上传会替换整个圆形按钮图标，留空使用 DSH 默认图标。',
        'sendButton.stop': '思考中 / 停止（方块）',
        'sendButton.stopHint': '模型正在思考或可以停止时显示；上传会替换整个圆形按钮图标，留空使用 DSH 默认图标。',
        'sendButton.retry': '继续生成 / 重试（三角形）',
        'sendButton.retryHint': '按钮需要继续生成或重试时显示；上传会替换整个圆形按钮图标，留空时保留当前主题的发送按钮样式。',
        'settingsNav.title': '设置侧栏',
        'settingsNav.hint': '自定义设置面板左侧导航栏的名称和图标；名称留空显示原名称，图标留空使用原图标。导航项的颜色仍在「颜色中心 → 设置界面」中调整。',
        'settingsNav.name': '名称',
        'settingsNav.icon': '图标',
        'settingsNav.iconHint': '替换设置侧栏该导航项前面的图标；按主题分别保存，留空使用 DSH 原图标。支持静态图片和 GIF / WebP 动画。',
        'settingsNav.account': '账号与余额',
        'settingsNav.general': '通用设置',
        'settingsNav.models': '模型',
        'settingsNav.agentPresets': 'Agent 预设',
        'settingsNav.remoteConnection': '远程连接',
        'settingsNav.workshop': '大肥鱼工坊',
        'accountMenu.title': '账号菜单',
        'accountMenu.hint': '自定义点击左下角用户头像后弹出的账号菜单项名称和图标；与设置侧栏独立设置，账号菜单里的设置、意见反馈、退出登录 / 登录可以分别修改。',
        'accountMenu.background': '菜单背景色',
        'accountMenu.backgroundHint': '留空时跟随主题；设置后只作用于账号菜单面板。',
        'accountMenu.opacity': '背景不透明度',
        'accountMenu.opacityHint': '只在设置了菜单背景色后生效；文字和图标保持不透明。',
        'accountMenu.blur': '背景模糊',
        'accountMenu.blurHint': '拖动调整账号菜单面板的背景模糊强度；0 表示关闭，默认 40px。',
        'accountMenu.name': '名称',
        'accountMenu.icon': '图标',
        'accountMenu.iconHint': '替换账号菜单该菜单项前面的图标；按主题分别保存，留空使用 DSH 原图标。支持静态图片和 GIF / WebP 动画。',
        'accountMenu.settings': '设置',
        'accountMenu.contact': '意见反馈',
        'accountMenu.signOut': '退出登录',
        'accountMenu.signIn': '登录',
        'switchAppearance.title': '滑动条与开关',
        'effect.title': '背景特效',
        'effect.label': '小鱼与气泡',
        'effect.hint': '无：隐藏特效；静态：显示但不播放动画；动态：显示并播放动画。与动态壁纸的播放开关互相独立。',
        'effect.none': '无',
        'effect.static': '静态',
        'effect.dynamic': '动态',
        'workspaceHeader.title': '工作区标题栏',
        'workspaceHeader.hint': '调整左侧工作区标题栏的标题文字颜色，以及右侧的三个图标：搜索会话、视图选项、添加工作区；文字、颜色和图标可以分别修改。',
        'workspaceHeader.titleColor': '标题文字颜色',
        'workspaceHeader.titleColorHint': '留空时跟随主题。',
        'workspaceHeader.search': '搜索会话',
        'workspaceHeader.viewOptions': '视图选项',
        'workspaceHeader.add': '添加工作区',
        'workspaceHeader.color': '图标颜色',
        'workspaceHeader.colorHint': '留空时使用原图标颜色。',
        'workspaceHeader.icon': '图标',
        'workspaceHeader.iconHint': '上传后替换该图标；留空使用 DSH 原图标。支持静态图片和 GIF / WebP 动画。',
        'sectionIcon.title': '设置入口铁碗图标',
        'sectionIcon.image': '设置按钮前端图标',
        'sectionIcon.imageHint': '上传后替换设置侧栏「大肥鱼工坊」前面的铁碗；图标按主题分别保存。留空使用内置铁碗，GIF / WebP 可保留动画。',
        'mainRightBar.title': '右侧大侧栏',
        'mainRightBar.background': '右侧大侧栏背景图',
        'mainRightBar.backgroundHint': '作用于右上角「展开侧栏」后出现的大块侧栏；留空时保持与主界面背景的无缝衔接。',
        'mainRightBar.filesIcon': '资源管理器按钮图标',
        'mainRightBar.filesIconHint': '替换右侧大侧栏「工作区文件」（资源管理器）按钮上的图标；按主题保存，留空使用 DSH 默认图标。',
        'mainRightBar.terminalIcon': '终端按钮图标',
        'mainRightBar.terminalIconHint': '替换右侧大侧栏「新建终端」按钮上的图标；按主题保存，留空使用 DSH 默认图标。',
        'mainRightBar.moreIcon': '工具箱按钮图标（更多工具）',
        'mainRightBar.moreIconHint': '替换右侧大侧栏「更多工具」（工具箱）按钮上的图标；按主题保存，留空使用 DSH 默认图标。',
        'mainRightBar.buttons': '三个按钮不透明度',
        'mainRightBar.buttonsHint': '调整「工作区文件」「新建终端」「更多工具」三个按钮的底色；文字和图标保持不透明。',
        'settingsPanel.title': '设置面板',
        'settingsPanel.background': '设置面板背景图',
        'settingsPanel.backgroundHint': '作用于打开「设置」后的整个面板；留空时保持原来的纯色面板。',
        'settingsPanel.blur': '设置面板背景模糊',
        'settingsPanel.blurHint': '拖动调整设置面板背景图的模糊强度；0 表示关闭。',
        'settingsPanel.backgroundOpacity': '设置面板背景不透明度',
        'settingsPanel.backgroundOpacityHint': '调整设置面板背景图（含深色蒙层）的可见度；0 表示完全隐藏，100 表示当前原样。',
        'settingsPanel.cardOpacity': '内容块背景不透明度',
        'settingsPanel.cardOpacityHint': '调整设置面板里每一块内容卡片的底色不透明度；文字保持不透明，0 表示完全透明。',
        'changedFiles.title': '已编辑文件卡片',
        'changedFiles.opacity': '卡片背景不透明度',
        'changedFiles.opacityHint': '调整主对话里「已编辑 N 个文件」卡片的底色；文字保持不透明。',
        'changedFiles.blur': '卡片背景模糊',
        'changedFiles.blurHint': '拖动调整卡片背景模糊强度；0 表示关闭。',
        'badge.title': '铭牌样式',
        'badge.image': '铭牌背景图片',
        'badge.imageHint': '上传后使用这张图片作为铭牌背景；现有的铭牌框、铭牌背景色和月牙雕纹会停用，文字与字体仍保留。清除后恢复原有样式。',
        'badge.enable': '启用自定义铭牌颜色',
        'badge.enableHint': '只控制下面的铭牌背景色和文字色；边框雕纹和字体仍按各自设置生效。',
        'badge.background': '铭牌背景色',
        'badge.opacity': '铭牌背景不透明度',
        'badge.opacityHint': '只调整铭牌背景底色；边框雕纹和文字保持不透明；默认完全透明，可调高显示铭牌底色。',
        'badge.text': '铭牌文字色',
        'badge.border': '铭牌边框颜色',
        'badge.borderHint': '上下边框和两侧月牙雕纹使用这个颜色，与「边框颜色」「侧栏角饰」各自独立。',
        'badge.position': '铭牌位置',
        'badge.positionHint': '控制整块铭牌在左侧栏里的靠左、居中或靠右位置。',
        'badge.autoLength': '自动长度',
        'badge.autoLengthHint': '跟随文字内容自动收窄；关闭后使用下方的固定长度。拉长时文字会自动拉开字距，贴近两侧边框。',
        'badge.length': '铭牌长度',
        'badge.lengthHint': '关闭上方的「自动长度」后生效；数值是整块铭牌的宽度，超过左侧栏可用空间时会受限。',
        'badge.hint': '在「名称样式」选择「铭牌」后生效。自动长度时文字居中；固定长度拉长后，文字会自动拉开字距贴近两侧边框。整块铭牌的位置和长度仍可单独调整。',
        'themeNameplate.title': '主题铭牌',
        'themeNameplate.hint': '主题铭牌的文字、字体、样式、背景图片、位置和配色都在这里统一设置；用户铭牌使用独立的一套设置。',
        'details.title': '界面细节',
        'details.hint': '边框颜色、侧栏右上角角饰、我的消息气泡和全局滑动条 / 开关圆钮统一放在这里。',
        'inputBox.title': '输入框',
        'inputBox.hint': '输入框背景、添加文件 / 调用指令按钮、发送按钮、外框和底部状态文字统一放在这里。',
        'inputBox.addGroup': '添加文件 / 调用指令按钮',
        'inputBox.borderGroup': '输入框外框',
        'inputBox.statsGroup': '底部状态显示',
        'inputBox.statsHint': '调整轮次 / 步数 / 用量与上下文占用的文字颜色；留空时跟随主题。',
        'environmentPanel.hint': '环境面板背景、标题、文件图标与文件时间统一放在这里。',
        'environmentPanel.colorsGroup': '标题、文件图标与时间颜色',
        'leftSidebar.title': '左侧栏',
        'leftSidebar.hint': '左侧栏文案、图标、工作区标题栏与「更多」按钮颜色统一放在这里。',
        'leftSidebar.sessionColors': '会话列表文字与背景块',
        'leftSidebar.sessionText': '会话名称文字颜色',
        'leftSidebar.sessionTextHint': '留空时跟随全局字体颜色；单独设置后，全局字体颜色不会再覆盖会话名称。',
        'leftSidebar.sessionHoverBg': '会话行悬停 / 选中背景块',
        'leftSidebar.sessionHoverBgHint': '留空时跟随全局文字背景块；全局也未设置时跟随主题。',
        'leftSidebar.colorGroup': '按钮颜色',
        'rightSidebar.hint': '右侧大侧栏背景、三个按钮图标与按钮不透明度统一放在这里。',
        'settingsPanel.hint': '设置面板背景图、背景模糊与不透明度、卡片不透明度，以及设置侧栏导航名称 / 图标统一放在这里。',
        'settingsPanel.backgroundGroup': '设置面板背景',
        'backgrounds.title': '页面与面板背景',
        'backgrounds.hint': '右上角环境侧栏、消息框、右侧大侧栏和设置面板的背景图、模糊及相关控件统一放在这里。',
        'userAvatar.title': '用户头像',
        'userAvatar.hint': '调整左下角账户头像的形状和头像框；用户名铭牌在下方「用户铭牌」卡片中独立设置。',
        'userAvatar.shape': '用户头像形状',
        'userAvatar.frame': '用户头像框',
        'userAvatar.frameToggle': '显示用户头像框',
        'userAvatar.frameToggleHint': '关闭后隐藏用户头像框；上传自定义头像框后会替换内置金边头像框。',
        'userAvatar.frameColor': '用户头像框颜色',
        'userAvatar.frameColorHint': '仅作用于内置用户头像框；自定义头像框使用图片本身的颜色。',
        'userAvatar.frameImage': '自定义用户头像框',
        'userAvatar.frameImageHint': '上传透明底 PNG / GIF / WebP 用户头像框；上传后替换内置金边头像框。',
        'userAvatar.nameplate': '用户名铭牌',
        'userAvatar.nameplateToggle': '显示用户名铭牌',
        'userAvatar.nameplateToggleHint': '关闭后用户名按 DSH 默认样式显示；开启后可以使用下方背景、边框和字体设置。',
        'userAvatar.font': '用户名字体',
        'userAvatar.fontHint': '上传 .ttf / .otf / .woff / .woff2 字体用于用户名；留空时跟随全局字体，全局字体也未设置时使用 DSH 当前字体。',
        'userAvatar.fontSample': '用户名',
        'userAvatar.nameplateBackground': '用户名铭牌背景色',
        'userAvatar.nameplateBackgroundOpacity': '用户名铭牌背景不透明度',
        'userAvatar.nameplateBackgroundOpacityHint': '只调整背景底色；边框和文字保持不透明；默认完全透明。',
        'userAvatar.nameplateText': '用户名铭牌文字色',
        'userAvatar.nameplateBorder': '用户名铭牌边框颜色',
        'userAvatar.nameplateImage': '用户名铭牌背景图片',
        'userAvatar.nameplateImageHint': '上传后使用这张图片作为用户名铭牌背景；上下边框和背景色会停用，文字与字体仍保留。用户名始终使用 DSH 账号名称，不能改名。未上传时使用无雕纹的简洁铭牌样式。',
        'userNameplate.title': '用户铭牌',
        'userNameplate.hint': '用户铭牌与主题铭牌样式互相独立。用户名由 DSH 账号决定，不能改名；字体留空时跟随全局字体。',
        'todoPanel.title': '任务栏',
        'todoPanel.hint': '输入框上方「任务」面板的背景色、不透明度和背景模糊。',
        'todoPanel.background': '任务栏背景色',
        'todoPanel.backgroundHint': '留空时跟随当前主题的菜单背景。',
        'todoPanel.opacity': '任务栏背景不透明度',
        'todoPanel.blur': '任务栏背景模糊',
        'todoPanel.blurHint': '默认沿用 DSH 的 40px 菜单模糊；设为 0 可关闭背景模糊。',
        'error.staticImage': '这个图标只支持静态图片（PNG / JPG / WebP）。',
        'asset.none': '尚未选择',
        'asset.choose': '选择图片',
        'asset.replace': '更换图片',
        'asset.clear': '清除',
        'asset.busy': '处理中…',
        'asset.crop': '裁剪',
        'asset.cropTitle': '选择背景区域',
        'asset.cropHint': '金框已按当前背景区域的比例锁定。拖动金框选择要保留的区域，用滑块调整范围；确认后会生成一张新的图片。',
        'asset.cropZoom': '裁剪范围',
        'asset.cropCancel': '取消',
        'asset.cropConfirm': '使用这个区域',
        'asset.cropBusy': '裁剪中…',
        'asset.cropAnimated': '动图裁剪后会变成静态图片。',
        'asset.cropError': '裁剪失败，请重试。',
        'range.editHint': '双击数值可直接输入',
      },
      en: {
        section: 'Big Fish workshop',
        'page.title': 'Big Fish workshop',
        'page.description': 'This page owns the complete appearance of the active theme: preset switching, main wallpaper, logo, brand name and nameplate, base palette, color center, composer border, send-state icons, fonts, page backgrounds, transparency, mode and permission suffix switches, user avatar and nameplate, task bar, and Beautify-adjust mode. Switching a preset replaces the whole theme without another theme plugin. Click a panel title to expand or collapse it.',
        'theme.select': 'Theme presets',
        'theme.hint': 'Switching a preset also replaces the main wallpaper, logo, name, base palette, and the whole workshop configuration.',
        'theme.active': 'Active',
        'theme.new': 'New custom theme',
        'theme.newTitle': 'New custom theme',
        'theme.newHint': 'Copies the current theme’s appearance, assets, and workshop settings; you can modify them afterwards.',
        'theme.aiTitle': 'Create with AI',
        'theme.aiHint': 'Describe your theme idea or keywords. The AI will confirm the requirements first, then create a new theme using Big Fish Deep Sea Workshop as the mother template.',
        'theme.aiPlaceholder': 'Example: Honkai Star Rail Cyrene / starry sea, white and purple, flowers, maid',
        'theme.aiCreate': 'Create theme with AI',
        'theme.aiStarting': 'Handing off to AI…',
        'theme.aiUnavailable': 'No current conversation is available. Open a conversation first.',
        'theme.aiError': 'Could not send the request to AI. Please try again.',
        'theme.aiPromptPrefix': 'Read and follow the theme-preset-creation skill, then create a new theme preset based on the user idea below. Confirm any missing details with the user first.',
        'theme.namePlaceholder': 'Enter a new theme name',
        'theme.nameRequired': 'Enter a theme name.',
        'theme.nameExists': 'A theme with this name already exists. Choose another name.',
        'theme.create': 'Create',
        'theme.cancel': 'Cancel',
        'theme.delete': 'Delete',
        'theme.deleteTitle': 'Delete custom theme',
        'theme.deleteConfirm': 'Delete “{name}”? Its assets and workshop settings will also be removed. This cannot be undone.',
        'theme.working': 'Working…',
        'adjust.title': 'Beautify-adjust mode',
        'adjust.hint': 'When on, hovering an adjustable button, icon, or panel slides out a round Edit button nearby; click it to jump straight to the matching settings section. Turn off to return to changing everything only from Settings.',
        'adjust.enable': 'Enable Beautify-adjust mode',
        'adjust.enableHint': 'Turn off to hide the hover adjustment buttons.',
        'conversation.title': 'Conversation',
        'conversation.hint': 'Adjust the text color of chat messages, plus inline code and hover tooltips in the conversation.',
        'globalFont.title': 'Global font',
        'globalFont.hint': 'Sets the global font used across the interface; the global font color and text background block color act as defaults that each panel can override. The brand nameplate and username keep their own uploaded fonts when present; all other text follows the global font by default.',
        'globalFont.font': 'Global font file',
        'globalFont.fontHint': 'Upload a .ttf / .otf / .woff / .woff2 font; leave empty to follow DSH’s current font. Applies across the interface but does not override individually set brand and username fonts.',
        'globalFont.fontSample': 'Global font sample Aa 汉字',
        'globalFont.color': 'Global font color',
        'globalFont.colorHint': 'Used as the interface default text color; nameplates, settings items, conversations, the environment panel, and chat text with their own text color keep that color.',
        'globalFont.backgroundGroup': 'Text background blocks',
        'globalFont.blockBg': 'Global text background block color',
        'globalFont.blockBgHint': 'Covers conversation message bubbles, conversation rows, environment-panel rows, and similar text background blocks by default; leave empty to follow the theme. Per-panel colors override it.',
        'adjust.button': '✎',
        'adjust.buttonTitle': 'Adjust these settings',
        'theme.builtin': 'Built in',
        'theme.backdrop.title': 'Home background',
        'theme.backdrop.image': 'Static wallpaper',
        'theme.backdrop.imageHint': 'Main background used when dynamic wallpaper is off; leave empty to use the preset palette alone.',
        'theme.backdrop.dynamicImage': 'Dynamic wallpaper',
        'theme.backdrop.dynamicImageHint': 'Supports GIF / WebP / APNG images and MP4 / WebM videos (up to 512MB); turn on the switch below to use it.',
        'theme.backdrop.dynamicCredit': 'Example dynamic wallpaper “大肥鱼的日常生活” is from the Wallpaper Engine Workshop (Workshop 3830362729) by 落雨无声 (Douyin / Bilibili). Please respect the original author; personal theme use only.',
        'theme.backdrop.fit': 'Fit',
        'theme.backdrop.fitCover': 'Cover',
        'theme.backdrop.fitContain': 'Contain',
        'theme.backdrop.fitTile': 'Tile',
        'theme.backdrop.blur': 'Wallpaper blur',
        'theme.backdrop.opacity': 'Panel opacity',
        'theme.brand.logo': 'Logo image',
        'theme.brand.logoHint': 'Shown in the top-left brand row. Choose circle or square, avatar frame and bow below; GIF / WebP / APNG animations are supported and keep animating after upload. Leave empty to keep the default DSH mark.',
        'theme.brand.name': 'Name',
        'theme.brand.nameHint': 'Shown in the brand row; badge style uses this text.',
        'theme.brand.hideName': 'Hide name',
        'theme.brand.nameStyle': 'Name style',
        'theme.brand.styleText': 'Text',
        'theme.brand.styleBadge': 'Badge',
        'theme.hero.title': 'Welcome screen',
        'theme.hero.image': 'Welcome image',
        'theme.hero.imageHint': 'Shown above the welcome content; leave empty to keep the default DSH art.',
        'theme.hero.imageSynced': 'The welcome-page logo uses the Brand logo automatically. Changing the brand logo updates both places; no separate welcome image is needed.',
        'theme.hero.headline': 'Welcome headline',
        'theme.hero.headlineHint': 'Leave empty to use the default DSH headline.',
        'theme.hero.hideCode': 'Hide welcome code art',
        'theme.save': 'Save',
        'theme.jsonError': 'Invalid JSON. Check it and save again.',
        'theme.variables.title': 'Base palette variables (advanced)',
        'theme.variables.hint': 'Edit the active theme palette JSON directly; colors use light / dark values, other variables use strings. It applies immediately.',
        'theme.customCss.title': 'Custom CSS (advanced)',
        'theme.customCss.hint': 'CSS stored with this theme preset; each preset uses its own text when switching.',
        'legacy.active': 'The old Custom themes plugin is still running. Both plugins manage theme styles and can override each other. Disable it under Plugins, then reload this page.',
        'logo.title': 'Brand logo',
        'logo.size': 'Logo size',
        'logo.hint': 'Adjusts the top-left brand logo; the brand row grows with larger sizes. Choose the logo image below; choose a circle or square and independently toggle the avatar frame and bow. GIF / WebP animations are supported.',
        'logo.shape': 'Logo shape',
        'logo.shapeHint': 'Choose circle or square; the avatar frame follows the image shape.',
        'logo.shapeCircle': 'Circle',
        'logo.shapeSquare': 'Square',
        'logo.frame': 'Avatar frame',
        'logo.frameToggle': 'Show avatar frame',
        'logo.frameToggleHint': 'Turn off to hide the avatar frame without affecting the bow. A custom frame replaces the built-in gold frame.',
        'logo.frameColor': 'Avatar frame color',
        'logo.frameColorHint': 'Applies to the built-in frame only; a custom frame keeps its own colors.',
        'logo.frameImage': 'Custom avatar frame',
        'logo.frameImageHint': 'Upload a transparent PNG / GIF / WebP avatar frame. It replaces the built-in gold frame while the bow remains independent. Leave empty for the built-in frame.',
        'logo.bow': 'Bow',
        'logo.bowToggle': 'Show bow',
        'logo.bowToggleHint': 'Turn off to hide the bottom bow; it is independent from the avatar frame.',
        'logo.bowColor': 'Bow color',
        'logo.bowColorHint': 'Adjusts the gold and highlight colors of the bottom bow.',
        'brand.title': 'Nameplate text',
        'brand.align': 'Text alignment',
        'brand.alignHint': 'Only when Name style is set to “Text”. Nameplate text is always centered; use the position and length controls under Nameplate style.',
        'brand.center': 'Center',
        'brand.left': 'Left',
        'brand.right': 'Right',
        'position.center': 'Center',
        'position.left': 'Left',
        'position.right': 'Right',
        'brand.font': 'Decorative font',
        'brand.fontHint': 'Upload a .ttf / .otf / .woff / .woff2 art font for the nameplate text. Leave empty for the default font.',
        'brand.fontNone': 'No font selected',
        'brand.fontChoose': 'Choose font',
        'brand.fontReplace': 'Replace font',
        'brand.fontClear': 'Clear font',
        'brand.fontBusy': 'Working…',
        'brand.fontSample': 'Big Fish',
        'page.autoSave': 'Changes take effect immediately and are stored with the active theme preset.',
        'page.localOnly': 'Images and preferences stay in this browser. Switching browsers or clearing site data resets them.',
        'error.type': 'Only GIF, WebP, PNG, JPEG, or AVIF images are supported.',
        'error.size': 'Images must be 20 MB or smaller.',
        'error.storage': 'The image could not be saved. Check the browser’s storage space or privacy settings.',
        'error.fontType': 'Only TTF, OTF, WOFF, or WOFF2 font files are supported.',
        'error.fontSize': 'Font files must be 20 MB or smaller.',
        'error.fontStorage': 'The font could not be saved. Check the browser’s storage space or privacy settings.',
        'look.title': 'Dynamic wallpaper',
        'look.motion': 'Use dynamic wallpaper',
        'look.motionHint': 'When on, plays the uploaded dynamic wallpaper; when off, uses the static wallpaper. The fish-and-bubble background effect is controlled separately below.',
        'look.pause': 'Pause dynamic wallpaper',
        'look.pauseHint': 'When on, freezes at the current frame; when off, continues from that frame instead of starting over. GIF / APNG / animated WebP also attempt the same pause behavior through a frame canvas.',
        'look.volume': 'Dynamic wallpaper volume',
        'look.volumeHint': 'Only affects MP4 / WebM wallpapers with sound; 0 is muted. The browser may require one click on the page before sound can play.',
        'border.title': 'Border color',
        'border.color': 'Border color',
        'border.hint': 'Changes only the border and divider color. Nameplate text, icons, fish, and bowl keep the Big Fish workshop’s default gold decoration.',
        'corner.title': 'Sidebar corner ornament',
        'corner.color': 'Ornament color',
        'corner.colorHint': 'Changes only the top-right ornament of the left sidebar; independent of the border color.',
        'corner.image': 'Custom ornament image',
        'corner.imageHint': 'Optional. Replaces the built-in gold ornament; the color setting is then not applied to that image. Leave empty for the built-in ornament.',
        'bubble.title': 'My message bubble',
        'bubble.opacity': 'Bubble opacity',
        'bubble.hint': 'Changes only the sent-message bubble background; the text stays opaque.',
        'colors.title': 'Color center',
        'colors.hint': 'Each item is an independent color override; leave it empty to follow the active theme. The dot beside Quick palette shows the current color; expand it and use Open spectrum picker for fine tuning.',
        'colors.settings': 'Settings interface',
        'colors.main': 'Main page and composer',
        'colors.settingsNavActiveBg': 'Settings sidebar selected background',
        'colors.settingsNavActiveText': 'Settings sidebar selected text',
        'colors.settingsNavIdleText': 'Settings sidebar idle text / icons',
        'colors.settingsNavHoverBg': 'Settings sidebar hover background',
        'colors.selectedOptionBg': 'Selected button fill (theme / appearance)',
        'colors.selectedOptionBorder': 'Selected button border (theme / appearance)',
        'colors.settingsCardBg': 'Settings card background',
        'colors.settingsCardBgHint': 'Works together with the card-opacity setting in the Settings panel card.',
        'colors.settingsCardBorder': 'Settings card border',
        'colors.settingsInputBg': 'Settings input background',
        'colors.settingsInputBorder': 'Settings input / control border',
        'colors.settingsTextPrimary': 'Settings primary text',
        'colors.settingsTextSecondary': 'Settings secondary text',
        'colors.settingsTextMuted': 'Settings muted text',
        'colors.settingsButtons': 'Settings action buttons',
        'colors.settingsButtonsHint': 'Applies to workshop action buttons such as New custom theme, Choose image, Replace, Clear, and Apply all; danger confirmation buttons keep their own red style.',
        'colors.settingsButtonBg': 'Settings button background',
        'colors.settingsButtonBorder': 'Settings button border',
        'colors.settingsButtonText': 'Settings button text / icon',
        'colors.changedFilesFill': 'Edited-files card background',
        'colors.changedFilesFillHint': 'Works together with the opacity and blur controls in the Edited-files card.',
        'colors.changedFilesBorder': 'Edited-files card border',
        'colors.composerPlusBg': 'Composer “+” button (Add files or run commands) background',
        'colors.composerPlusIcon': 'Composer “+” button (Add files or run commands) icon',
        'colors.composerPlusBgOpacity': 'Composer “+” button background opacity',
        'colors.composerPlusIconOpacity': 'Composer “+” icon opacity',
        'colors.composerBorder': 'Composer border color',
        'colors.composerBorderOpacity': 'Composer border opacity',
        'colors.composerBorderHint': 'Opacity 0 hides the border; an opacity above 0 overrides the theme border color.',
        'colors.utility': 'Top views and toolbar controls',
        'colors.utilityHint': 'Leave empty to follow the theme; these colors only affect the matching top-bar button icons.',
        'colors.sidebarToggle': 'Sidebar open / collapse button',
        'colors.sessionPanelToggle': 'Hide / show session panel button',
        'colors.headerMore': 'Top “More actions” button',
        'colors.sidebarMore': 'Sidebar “More” button',
        'colors.statsText': 'Footer turns / steps / usage text',
        'colors.contextMeter': 'Footer context occupancy text',
        'colors.viewTabs': 'Top view tabs (Chat / Trajectory / more views …)',
        'colors.messageEnv': 'Sent message footer',
        'colors.conversationText': 'Chat text color',
        'colors.conversationTextHint': 'Leave empty to follow the global font color; a custom value overrides the global color for chat text.',
        'colors.conversationBlockBg': 'Conversation message background block',
        'colors.conversationBlockBgHint': 'Applies to your message bubble background; leave empty to follow the global text background block; if that is also empty, the theme applies.',
        'colors.followGlobal': 'Follow global',
        'colors.restoreFollowGlobal': 'Restore global',
        'colors.sentMessageTime': 'Time under sent messages',
        'colors.sentMessageAction': 'Copy / action buttons under sent messages',
        'colors.environmentTitle': '“Environment” section title',
        'colors.backgroundJobsTitle': '“Background jobs” section title',
        'colors.environmentFileIcon': 'Icons before environment-panel files',
        'colors.environmentFileTime': 'Times at the end of environment-panel files',
        'colors.environmentText': 'Environment-panel text content',
        'colors.environmentTextHint': 'Leave empty to follow the global font color; a custom value overrides the global color for this text.',
        'colors.environmentRowHoverBg': 'Environment-panel row hover block',
        'colors.environmentRowHoverBgHint': 'Leave empty to follow the global text background block; if that is also empty, the theme applies.',
        'colors.messageCodeTips': 'Message code and hover tooltips',
        'colors.inlineCodeInvert': 'Invert inline-code background and text',
        'colors.inlineCodeInvertHint': 'When on, the text color is the RGB inverse of the background; when off, the text color below applies',
        'colors.inlineCodeBg': 'Inline code background (e.g. `theme/CREDITS.md`)',
        'colors.inlineCodeBgHint': 'Leave empty to follow the theme primary color (currently blue)',
        'colors.inlineCodeText': 'Inline code text color',
        'colors.inlineCodeTextHint': 'Only applies when inversion is off; leave empty to follow the theme',
        'colors.codeBlockBg': 'Code block background',
        'colors.tooltipBg': 'Hover tooltip background',
        'colors.tooltipText': 'Hover tooltip text',
        'colors.inherit': 'Follow theme',
        'colors.followTheme': 'Restore theme color',
        'colors.palette': 'Quick palette',
        'colors.paletteHint': 'Click a swatch to apply it immediately; use Open spectrum picker above for fine tuning.',
        'colors.spectrum.trigger': 'Open spectrum picker',
        'colors.spectrum.title': 'Fine-tune color',
        'colors.spectrum.hint': 'Click or drag in the spectrum area, adjust the hue bar, then confirm.',
        'colors.spectrum.area': 'Spectrum color area',
        'colors.spectrum.hue': 'Hue',
        'colors.spectrum.quick': 'Quick picks',
        'colors.spectrum.cancel': 'Cancel',
        'colors.spectrum.confirm': 'Confirm',
        'batch.title': 'Batch background styling',
        'batch.hint': 'Select multiple background surfaces, set a shared color, opacity, and blur, then apply the properties you need or apply all at once.',
        'batch.color': 'Shared color',
        'batch.opacity': 'Shared opacity',
        'batch.blur': 'Shared background blur',
        'batch.applyColor': 'Apply color',
        'batch.applyOpacity': 'Apply opacity',
        'batch.applyBlur': 'Apply blur',
        'batch.applyAll': 'Apply all',
        'batch.selectAll': 'Select all',
        'batch.clear': 'Clear',
        'batch.selected': '{count} selected',
        'batch.target.settingsNavActiveBg': 'Settings sidebar active background',
        'batch.target.selectedOptionBg': 'Selected appearance-button background',
        'batch.target.settingsCardBg': 'Settings content cards',
        'batch.target.settingsInputBg': 'Settings input background',
        'batch.target.changedFilesFill': 'Edited-files card',
        'batch.target.composerPlusBg': 'Composer “+” button background',
        'labels.title': 'Sidebar wording',
        'labels.hint': 'Leave a field blank to fall back to its default.',
        'labels.workspace': 'Workspace heading',
        'labels.newSession': 'New session button',
        'labels.plugins': '“Plugins” button',
        'labels.automation': '“Automation tasks” button',
        'labels.more': '“More” button',
        'labels.icons': 'Sidebar icons',
        'labels.newSessionIcon': 'New-session button icon',
        'labels.newSessionIconHint': 'Replace the icon on the sidebar New session button. Leave empty for the theme default.',
        'labels.workspaceIcon': 'Workspace folder icon',
        'labels.workspaceIconHint': 'Replace the workspace-list folder icon. Leave empty for the default DSH icon.',
        'labels.pluginsIcon': '“Plugins” icon',
        'labels.pluginsIconHint': 'Replace the Plugins button icon in the sidebar. Leave empty for the theme default.',
        'labels.automationIcon': '“Automation tasks” icon',
        'labels.automationIconHint': 'Replace the Automation tasks button icon in the sidebar. Leave empty for the theme default.',
        'labels.moreIcon': '“More” icon',
        'labels.moreIconHint': 'Replace the More button icon in the sidebar. Leave empty for the theme default.',
        'modes.title': 'Modes & permissions',
        'modes.hint': 'Customize the names and icons shown for session modes and access permissions in the session header, composer, and new-session selector. Mode descriptions stay fixed.',
        'modes.suffix': 'Keep original mode-name suffix',
        'modes.suffixHint': 'After renaming a mode, the original name is appended in parentheses to distinguish it. Turn off to show only the custom name.',
        'modes.agentGroup': 'Session modes',
        'modes.accessGroup': 'Access permissions',
        'modes.name': 'Display name',
        'modes.nameHint': 'Leave empty to keep the original name.',
        'modes.icon': 'Icon',
        'modes.iconHint': 'Upload a PNG / GIF / WebP icon, or leave empty for the DSH default.',
        'modes.standard': 'Standard mode',
        'modes.standardDescription': 'Work with code, files, and information. Suitable for most tasks, with search, editing, terminal commands, and other tools available as needed.',
        'modes.chat': 'Chat mode',
        'modes.chatDescription': 'A conversation close to DeepSeek Chat on the web. It searches the web and reads links as needed, and does not read or change files or run commands.',
        'modes.ptc': 'PTC mode',
        'modes.ptcDescription': 'Includes all Standard mode capabilities. Better suited to tasks that call tools in batches and then filter, organize, deduplicate, count, or summarize the results.',
        'modes.minimal': 'Minimal mode',
        'modes.minimalDescription': 'The agent uses a terminal and image reading, with context compaction. Useful for testing and comparing its basic performance.',
        'modes.cordis': 'Creator mode',
        'modes.cordisDescription': 'Customize DSH through conversation. Let the agent write plugins that add features or UI, or combine tools and prompts to create your own mode.',
        'modes.readOnly': 'Read Only',
        'modes.workspaceWrite': 'Workspace Write',
        'modes.fullAccess': 'Full access',
        'modes.auto': 'Auto review',
        'modes.accessSuffix': 'Keep original permission-name suffix',
        'modes.accessSuffixHint': 'After renaming an access permission, the original name is appended in parentheses to distinguish it. Turn off to show only the custom name.',
        'modes.menuModeSuffix': 'Show original mode-name suffix',
        'modes.menuAccessSuffix': 'Show original permission-name suffix',
        'modes.switchIcon': 'Global slider thumb icon',
        'modes.switchIconHint': 'Replaces the thumb on every settings-page slider and switch, including mode/access suffix switches, menu suffix switches, and native DSH switches. Static images only; leave empty for the default style.',
        'thinking.title': 'Thinking status',
        'thinking.phrases': 'Thinking phrases',
        'thinking.phrasesHint': 'Separate phrases with “；” or “;”. One is chosen at random each time thinking starts. If a phrase already ends with punctuation or a symbol such as “!” or “?”, no extra comma is added before the elapsed timer.',
        'thinking.showTimer': 'Show elapsed time',
        'thinking.showTimerHint': 'Keep the “用时 x…” timer visible.',
        'thinking.icon': 'Thinking icon',
        'thinking.iconHint': 'Upload a GIF / WebP animation or PNG / JPEG. Leave empty to keep the original whale tail.',
        'thinking.iconShape': 'Icon shape',
        'thinking.iconShapeHint': 'Choose circle or square; the thinking avatar frame follows the icon shape.',
        'thinking.shapeCircle': 'Circle',
        'thinking.shapeSquare': 'Square',
        'thinking.iconFrame': 'Thinking avatar frame',
        'thinking.iconFrameToggle': 'Show thinking avatar frame',
        'thinking.iconFrameToggleHint': 'The built-in frame is a bubble shape without a bow. A custom frame replaces the built-in bubble frame.',
        'thinking.iconFrameColor': 'Thinking avatar frame color',
        'thinking.iconFrameColorHint': 'Applies to the built-in bubble frame only; a custom frame keeps its own colors.',
        'thinking.iconFrameImage': 'Custom thinking avatar frame',
        'thinking.iconFrameImageHint': 'Upload a transparent PNG / GIF / WebP avatar frame. It replaces the built-in bubble frame. Leave empty for the built-in bubble frame.',
        'thinking.iconHeight': 'Thinking icon height',
        'thinking.iconHeightHint': 'Drag to change the custom icon height.',
        'right.title': 'Top-right environment panel',
        'right.backgroundGroup': 'Environment panel background',
        'right.background': 'Environment panel image',
        'right.backgroundHint': 'Applies only to the Environment panel opened from the top-right corner. It is separate from the large right sidebar.',
        'right.blur': 'Environment panel background blur',
        'right.blurHint': 'Adjust the environment panel’s background blur strength; 0 turns it off.',
        'right.clear': 'Clear background',
        'messageBox.title': 'Input box background',
        'messageBox.background': 'Input box image',
        'messageBox.backgroundHint': 'Applies to the composer at the bottom of the conversation. Leave empty to keep the existing transparent gold-bordered style.',
        'messageBox.blur': 'Input box background blur',
        'messageBox.blurHint': 'Adjust the composer’s background blur strength; 0 turns it off.',
        'sendButton.title': 'Send button state icons',
        'sendButton.hint': 'The iron bowl is the idle icon; the sending spinner, thinking/stop square, and continue/retry triangle can each be replaced with images. GIF / WebP keeps animating.',
        'sendButton.idleGroup': 'Idle: iron bowls',
        'sendButton.activityGroup': 'Sending and thinking',
        'sendButton.image': 'Empty input (empty bowl)',
        'sendButton.imageHint': 'Shown when the input is empty; upload to replace the theme’s empty iron bowl, or leave empty for the theme default.',
        'sendButton.ready': 'With content (bowl of rice)',
        'sendButton.readyHint': 'Shown when the input has text or attachments; upload to replace the theme’s rice bowl, or leave empty for the theme default.',
        'sendButton.sending': 'Sending (spinner)',
        'sendButton.sendingHint': 'Shown while a sent message is being handed off; uploads replace the whole round button icon, leave empty for the DSH default.',
        'sendButton.stop': 'Thinking / stop (square)',
        'sendButton.stopHint': 'Shown while the model is thinking or can be stopped; uploads replace the whole round button icon, leave empty for the DSH default.',
        'sendButton.retry': 'Continue / retry (triangle)',
        'sendButton.retryHint': 'Shown when the send button offers continue or retry; uploads replace the whole round button icon, leave empty for the theme’s current send-button style.',
        'settingsNav.title': 'Settings sidebar',
        'settingsNav.hint': 'Customize the names and icons in the Settings sidebar. Leave a name or icon empty to keep its original value. Settings sidebar colors are still adjusted in Colors → Settings interface.',
        'settingsNav.name': 'Name',
        'settingsNav.icon': 'Icon',
        'settingsNav.iconHint': 'Replaces the icon before this Settings sidebar item; stored per theme. Leave empty for the original DSH icon. Static images and GIF / WebP animations are supported.',
        'settingsNav.account': 'Account',
        'settingsNav.general': 'General',
        'settingsNav.models': 'Models',
        'settingsNav.agentPresets': 'Agent presets',
        'settingsNav.remoteConnection': 'Remote connection',
        'settingsNav.workshop': 'Big Fish workshop',
        'accountMenu.title': 'Account menu',
        'accountMenu.hint': 'Customize the names and icons of the items in the menu opened from the lower-left user avatar; independent from the Settings sidebar items. Settings, Feedback, Sign out, and Sign in can each be changed.',
        'accountMenu.background': 'Menu background color',
        'accountMenu.backgroundHint': 'Leave empty to follow the theme; applies only to the account menu panel.',
        'accountMenu.opacity': 'Background opacity',
        'accountMenu.opacityHint': 'Only applies after a menu background color is set; text and icons stay opaque.',
        'accountMenu.blur': 'Background blur',
        'accountMenu.blurHint': 'Adjust the account menu panel’s background blur; 0 turns it off (default 40px).',
        'accountMenu.name': 'Name',
        'accountMenu.icon': 'Icon',
        'accountMenu.iconHint': 'Replaces the icon before this account-menu item; stored per theme. Leave empty for the original DSH icon. Static images and GIF / WebP animations are supported.',
        'accountMenu.settings': 'Settings',
        'accountMenu.contact': 'Feedback',
        'accountMenu.signOut': 'Sign out',
        'accountMenu.signIn': 'Sign in',
        'switchAppearance.title': 'Sliders and switches',
        'effect.title': 'Background effect',
        'effect.label': 'Fish and bubbles',
        'effect.hint': 'None: hide the effect; Static: show it without animation; Dynamic: show and animate it. Independent from the dynamic wallpaper playback switch.',
        'effect.none': 'None',
        'effect.static': 'Static',
        'effect.dynamic': 'Dynamic',
        'workspaceHeader.title': 'Workspace header',
        'workspaceHeader.hint': 'Adjust the workspace heading text color and the three icons on its right: Search conversations, View options, and Add workspace; text, color, and icon can each be changed.',
        'workspaceHeader.titleColor': 'Title text color',
        'workspaceHeader.titleColorHint': 'Leave empty to follow the theme.',
        'workspaceHeader.search': 'Search conversations',
        'workspaceHeader.viewOptions': 'View options',
        'workspaceHeader.add': 'Add workspace',
        'workspaceHeader.color': 'Icon color',
        'workspaceHeader.colorHint': 'Leave empty to keep the original icon color.',
        'workspaceHeader.icon': 'Icon',
        'workspaceHeader.iconHint': 'Replaces this icon; leave empty for the original DSH icon. Static images and GIF / WebP animations are supported.',
        'sectionIcon.title': 'Settings entry bowl icon',
        'sectionIcon.image': 'Icon before the settings button',
        'sectionIcon.imageHint': 'Replaces the iron bowl before the “Big Fish workshop” settings row; stored per theme. Leave empty for the built-in bowl. GIF / WebP keeps animating.',
        'mainRightBar.title': 'Large right sidebar',
        'mainRightBar.background': 'Large right sidebar image',
        'mainRightBar.backgroundHint': 'Applies to the large sidebar opened by the top-right expand control; leave empty to keep it seamlessly connected to the main backdrop.',
        'mainRightBar.filesIcon': 'Explorer button icon',
        'mainRightBar.filesIconHint': 'Replaces the icon on the Workspace files (Explorer) button in the right sidebar guide; stored per theme. Leave empty for the default DSH icon.',
        'mainRightBar.terminalIcon': 'Terminal button icon',
        'mainRightBar.terminalIconHint': 'Replaces the icon on the New terminal button in the right sidebar guide; stored per theme. Leave empty for the default DSH icon.',
        'mainRightBar.moreIcon': 'Toolbox button icon (More tools)',
        'mainRightBar.moreIconHint': 'Replaces the icon on the More tools (toolbox) button in the right sidebar guide; stored per theme. Leave empty for the default DSH icon.',
        'mainRightBar.buttons': 'Three-button opacity',
        'mainRightBar.buttonsHint': 'Adjusts the background of the Workspace files, New terminal, and More tools buttons; text and icons stay opaque.',
        'settingsPanel.title': 'Settings panel',
        'settingsPanel.background': 'Settings panel image',
        'settingsPanel.backgroundHint': 'Applies to the whole panel opened by Settings; leave empty for the original solid panel.',
        'settingsPanel.blur': 'Settings panel background blur',
        'settingsPanel.blurHint': 'Adjust the blur of the selected settings-panel image; 0 turns it off.',
        'settingsPanel.backgroundOpacity': 'Settings panel background opacity',
        'settingsPanel.backgroundOpacityHint': 'Adjusts the visibility of the settings-panel background image (including its dark overlay); 0 hides it and 100 keeps it as is.',
        'settingsPanel.cardOpacity': 'Content card background opacity',
        'settingsPanel.cardOpacityHint': 'Adjusts the background opacity of every content card in Settings; text stays opaque, 0 makes cards fully transparent.',
        'changedFiles.title': 'Changed-files card',
        'changedFiles.opacity': 'Card background opacity',
        'changedFiles.opacityHint': 'Changes the background of the “Edited N files” card in the conversation; text stays opaque.',
        'changedFiles.blur': 'Card background blur',
        'changedFiles.blurHint': 'Adjust the card’s background blur; 0 turns it off.',
        'badge.title': 'Nameplate style',
        'badge.image': 'Nameplate background image',
        'badge.imageHint': 'When uploaded, this image becomes the nameplate background; the existing nameplate frame, background color, and crescent carving are disabled, while the text and font remain. Clear it to restore the old style.',
        'badge.enable': 'Use custom nameplate colors',
        'badge.enableHint': 'Controls only the nameplate background and text colors below; the carved frame and font still apply independently.',
        'badge.background': 'Nameplate background',
        'badge.opacity': 'Nameplate background opacity',
        'badge.opacityHint': 'Only the background fill opacity changes; the carved frame and text stay opaque. Fully transparent by default; raise it to show the plaque background.',
        'badge.text': 'Nameplate text color',
        'badge.border': 'Nameplate border color',
        'badge.borderHint': 'Colors the top/bottom frame and the crescent carving; independent of the border color and sidebar ornament settings.',
        'badge.position': 'Nameplate position',
        'badge.positionHint': 'Positions the whole nameplate left, center, or right inside the sidebar.',
        'badge.autoLength': 'Automatic length',
        'badge.autoLengthHint': 'Follows the text length automatically; turn off to use the fixed length below. When lengthened, the characters spread out to meet both side frames.',
        'badge.length': 'Nameplate length',
        'badge.lengthHint': 'Active after turning off “Automatic length” above; this is the full nameplate width, limited by the sidebar’s available space.',
        'badge.hint': 'Applies when Name style is set to “Badge”. Text is centered in automatic mode; when the fixed length is stretched, the characters spread out to meet both side frames. The whole plate position and length are adjustable.',
        'themeNameplate.title': 'Theme nameplate',
        'themeNameplate.hint': 'The theme nameplate text, font, style, background image, position, and colors are all set here; the user nameplate has its own independent settings.',
        'details.title': 'Interface details',
        'details.hint': 'Border color, sidebar corner ornament, My message bubble, and the global slider / switch thumb are grouped here.',
        'inputBox.title': 'Input box',
        'inputBox.hint': 'Input box background, Add-files / invoke-command button, Send button, border, and footer status text are grouped here.',
        'inputBox.addGroup': 'Add-files / invoke-command button',
        'inputBox.borderGroup': 'Input box outer border',
        'inputBox.statsGroup': 'Footer status displays',
        'inputBox.statsHint': 'Adjust the text color of turn / step / usage / context displays; leave empty to follow the theme.',
        'environmentPanel.hint': 'Environment panel background, section titles, file icons, and file times are grouped here.',
        'environmentPanel.colorsGroup': 'Title, file icon, and time colors',
        'leftSidebar.title': 'Left sidebar',
        'leftSidebar.hint': 'Sidebar wording, icons, workspace header, and the More button color are grouped here.',
        'leftSidebar.sessionColors': 'Conversation labels and background blocks',
        'leftSidebar.sessionText': 'Conversation label text color',
        'leftSidebar.sessionTextHint': 'Leave empty to follow the global font color; a custom value overrides the global color for conversation labels.',
        'leftSidebar.sessionHoverBg': 'Conversation row hover / selected block',
        'leftSidebar.sessionHoverBgHint': 'Leave empty to follow the global text background block; if that is also empty, the theme applies.',
        'leftSidebar.colorGroup': 'Button color',
        'rightSidebar.hint': 'Large right sidebar background, three button icons, and button opacity are grouped here.',
        'settingsPanel.hint': 'Settings panel background image, background blur and opacity, card opacity, and settings-sidebar navigation names / icons are grouped here.',
        'settingsPanel.backgroundGroup': 'Settings panel background',
        'backgrounds.title': 'Page and panel backgrounds',
        'backgrounds.hint': 'The top-right environment panel, message box, large right sidebar, and settings panel backgrounds, blur, and related controls are grouped here.',
        'userAvatar.title': 'User avatar',
        'userAvatar.hint': 'Adjust the lower-left account avatar shape and frame; the username nameplate is configured separately in the User nameplate card below.',
        'userAvatar.shape': 'User avatar shape',
        'userAvatar.frame': 'User avatar frame',
        'userAvatar.frameToggle': 'Show user avatar frame',
        'userAvatar.frameToggleHint': 'Turn off to hide the user avatar frame. A custom frame replaces the built-in gold frame.',
        'userAvatar.frameColor': 'User avatar frame color',
        'userAvatar.frameColorHint': 'Only applies to the built-in user avatar frame; a custom frame uses its own colors.',
        'userAvatar.frameImage': 'Custom user avatar frame',
        'userAvatar.frameImageHint': 'Upload a transparent PNG / GIF / WebP user avatar frame. It replaces the built-in gold frame.',
        'userAvatar.nameplate': 'Username nameplate',
        'userAvatar.nameplateToggle': 'Show username nameplate',
        'userAvatar.nameplateToggleHint': 'Turn off to show the username in the default DSH style; when on, the background, border, and font settings below apply.',
        'userAvatar.font': 'Username font',
        'userAvatar.fontHint': 'Upload a .ttf / .otf / .woff / .woff2 font for the username. Leave empty to follow the global font, or DSH’s current font when no global font is set.',
        'userAvatar.fontSample': 'Username',
        'userAvatar.nameplateBackground': 'Username nameplate background',
        'userAvatar.nameplateBackgroundOpacity': 'Username nameplate background opacity',
        'userAvatar.nameplateBackgroundOpacityHint': 'Only the background fill opacity changes; the border and text stay opaque. Fully transparent by default.',
        'userAvatar.nameplateText': 'Username nameplate text color',
        'userAvatar.nameplateBorder': 'Username nameplate border color',
        'userAvatar.nameplateImage': 'Username nameplate background image',
        'userAvatar.nameplateImageHint': 'Uses this image as the username nameplate background; the top/bottom rails and background color are disabled while the text and font stay. The name is always the DSH account name and cannot be edited. Without an image, the default is the plain nameplate without carvings.',
        'userNameplate.title': 'User nameplate',
        'userNameplate.hint': 'The user nameplate style is independent of the theme nameplate. The username comes from the DSH account and cannot be edited; an empty font follows the global font.',
        'todoPanel.title': 'Task bar',
        'todoPanel.hint': 'Background color, opacity, and background blur of the Task panel above the composer.',
        'todoPanel.background': 'Task bar background color',
        'todoPanel.backgroundHint': 'Leave empty to use the current theme’s menu background.',
        'todoPanel.opacity': 'Task bar background opacity',
        'todoPanel.blur': 'Task bar background blur',
        'todoPanel.blurHint': 'Defaults to DSH’s 40px menu blur; set to 0 to turn background blur off.',
        'error.staticImage': 'This icon only supports static images (PNG / JPG / WebP).',
        'asset.none': 'No image selected',
        'asset.choose': 'Choose image',
        'asset.replace': 'Replace image',
        'asset.clear': 'Clear',
        'asset.busy': 'Working…',
        'asset.crop': 'Crop',
        'asset.cropTitle': 'Choose background area',
        'asset.cropHint': 'The frame is locked to the current background aspect. Drag it to choose the area to keep and use the slider to resize; confirming saves a new cropped image.',
        'asset.cropZoom': 'Crop size',
        'asset.cropCancel': 'Cancel',
        'asset.cropConfirm': 'Use this area',
        'asset.cropBusy': 'Cropping…',
        'asset.cropAnimated': 'Cropping an animated image saves a static image.',
        'asset.cropError': 'Could not crop the image. Try again.',
        'range.editHint': 'Double-click a value to type it',
      },
    }

    const DEFAULT_SETTINGS = {
      labels: {
        workspace: '餐桌',
        newSession: '再来一碗',
        plugins: '插件',
        automation: '自动化任务',
        more: '更多',
      },
      backgroundMotion: false,
      dynamicBackdropPaused: false,
      dynamicBackdropVolume: 0,
      backgroundEffect: 'static',
      inlineCodeInvert: true,
      borderColor: '#deba75',
      cornerColor: '#deba75',
      brandAlign: 'center',
      environmentGlassBlur: 0,
      composerGlassBlur: 0,
      rightSidebarButtonOpacity: 100,
      settingsBackgroundBlur: 0,
      settingsBackgroundOpacity: 100,
      settingsCardOpacity: 100,
      settingsCardBlur: 0,
      settingsNavActiveBgOpacity: 100,
      settingsNavActiveBgBlur: 0,
      selectedOptionBgOpacity: 100,
      selectedOptionBgBlur: 0,
      settingsInputBgOpacity: 100,
      settingsInputBgBlur: 0,
      changedFilesOpacity: 100,
      changedFilesBlur: 0,
      userBubbleOpacity: 100,
      composerBorderColor: '#deba75',
      composerBorderOpacity: 0,
      composerPlusBgOpacity: 100,
      composerPlusIconOpacity: 100,
      composerPlusBgBlur: 0,
      uiColors: { ...UI_COLOR_DEFAULTS },
      brandLogoSize: 40,
      brandLogoShape: 'circle',
      brandLogoFrame: true,
      brandLogoBow: true,
      brandLogoFrameColor: '#d9b877',
      brandLogoBowColor: '#e5bb66',
      modeNames: {
        standard: '',
        chat: '',
        ptc: '',
        minimal: '',
        cordis: '',
      },
      accessNames: {
        readOnly: '',
        workspaceWrite: '',
        fullAccess: '',
        auto: '',
      },
      settingsNavNames: {
        account: '',
        general: '',
        models: '',
        agentPresets: '',
        remoteConnection: '',
        workshop: '',
      },
      accountMenuNames: {
        settings: '',
        contact: '',
        signOut: '',
        signIn: '',
      },
      accountMenuBg: '',
      accountMenuBgOpacity: 70,
      accountMenuBgBlur: 40,
      workspaceHeaderColors: {
        title: '',
        search: '',
        viewOptions: '',
        add: '',
      },
      modeShowSuffix: true,
      accessShowSuffix: true,
      beautifyAdjustMode: true,
      userAvatarShape: 'circle',
      userAvatarFrame: true,
      userAvatarFrameColor: '#d9b877',
      globalFontColor: '',
      globalBlockBgColor: '',
      userNameplate: {
        enabled: true,
        background: '',
        backgroundOpacity: 0,
        text: '',
        borderColor: '#deba75',
      },
      taskPanelBg: '',
      taskPanelBgOpacity: 100,
      taskPanelBgBlur: 40,
      thinking: {
        phrases: '正在吞噬白米饭',
        showTimer: true,
        iconHeight: 40,
        iconShape: 'square',
        iconFrame: false,
        iconFrameColor: '#8bd8ff',
      },
      badge: {
        enabled: false,
        background: '#c9a45c',
        text: '#071322',
        backgroundOpacity: 0,
        borderColor: '#deba75',
        position: 'center',
        autoLength: true,
        length: 160,
      },
    }

    function isHexColor(value) {
      return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)
    }

    function clampNumber(value, min, max, fallback) {
      const number = Number(value)
      if (!Number.isFinite(number)) return fallback
      return Math.min(max, Math.max(min, Math.round(number)))
    }

    function normalizeSettings(raw) {
      const input = raw && typeof raw === 'object' ? raw : {}
      const labels = input.labels && typeof input.labels === 'object' ? input.labels : {}
      const thinking = input.thinking && typeof input.thinking === 'object' ? input.thinking : {}
      const badge = input.badge && typeof input.badge === 'object' ? input.badge : {}
      const userNameplate = input.userNameplate && typeof input.userNameplate === 'object' ? input.userNameplate : {}
      const uiColors = input.uiColors && typeof input.uiColors === 'object' ? input.uiColors : {}
      const modeNamesInput = input.modeNames && typeof input.modeNames === 'object' ? input.modeNames : {}
      const accessNamesInput = input.accessNames && typeof input.accessNames === 'object' ? input.accessNames : {}
      const settingsNavNamesInput = input.settingsNavNames && typeof input.settingsNavNames === 'object' ? input.settingsNavNames : {}
      const accountMenuNamesInput = input.accountMenuNames && typeof input.accountMenuNames === 'object' ? input.accountMenuNames : {}
      const workspaceHeaderColorsInput = input.workspaceHeaderColors && typeof input.workspaceHeaderColors === 'object' ? input.workspaceHeaderColors : {}
      const normalizedLabels = {}
      for (const key of LABEL_KEYS) {
        normalizedLabels[key] = typeof labels[key] === 'string'
          ? labels[key]
          : DEFAULT_SETTINGS.labels[key]
      }
      const normalizedUiColors = {}
      for (const key of UI_COLOR_KEYS) {
        normalizedUiColors[key] = isHexColor(uiColors[key]) ? uiColors[key] : ''
      }
      const normalizedModeNames = {}
      for (const key of AGENT_MODE_KEYS) {
        normalizedModeNames[key] = typeof modeNamesInput[key] === 'string'
          ? modeNamesInput[key].trim().slice(0, 80)
          : ''
      }
      const normalizedAccessNames = {}
      for (const key of ACCESS_MODE_KEYS) {
        normalizedAccessNames[key] = typeof accessNamesInput[key] === 'string'
          ? accessNamesInput[key].trim().slice(0, 80)
          : ''
      }
      const normalizedSettingsNavNames = {}
      for (const key of SETTINGS_NAV_KEYS) {
        normalizedSettingsNavNames[key] = typeof settingsNavNamesInput[key] === 'string'
          ? settingsNavNamesInput[key].trim().slice(0, 80)
          : ''
      }
      const normalizedAccountMenuNames = {}
      for (const key of ACCOUNT_MENU_KEYS) {
        normalizedAccountMenuNames[key] = typeof accountMenuNamesInput[key] === 'string'
          ? accountMenuNamesInput[key].trim().slice(0, 80)
          : ''
      }
      const normalizedWorkspaceHeaderColors = {}
      for (const key of WORKSPACE_HEADER_KEYS) {
        normalizedWorkspaceHeaderColors[key] = isHexColor(workspaceHeaderColorsInput[key])
          ? workspaceHeaderColorsInput[key]
          : ''
      }
      return {
        labels: normalizedLabels,
        backgroundMotion: input.backgroundMotion === true,
        dynamicBackdropPaused: input.dynamicBackdropPaused === true,
        dynamicBackdropVolume: clampNumber(input.dynamicBackdropVolume, 0, 100, 0),
        inlineCodeInvert: input.inlineCodeInvert !== false,
        backgroundEffect: ['none', 'static', 'dynamic'].includes(input.backgroundEffect)
          ? input.backgroundEffect
          : (input.backgroundMotion === true ? 'dynamic' : 'static'),
        borderColor: isHexColor(input.borderColor) ? input.borderColor : '#deba75',
        cornerColor: isHexColor(input.cornerColor) ? input.cornerColor : '#deba75',
        brandAlign: ['center', 'left', 'right'].includes(input.brandAlign) ? input.brandAlign : 'center',
        environmentGlassBlur: clampNumber(
          input.environmentGlassBlur === undefined ? input.glassBlur : input.environmentGlassBlur,
          0, 24, 0),
        composerGlassBlur: clampNumber(
          input.composerGlassBlur === undefined ? input.glassBlur : input.composerGlassBlur,
          0, 24, 0),
        rightSidebarButtonOpacity: clampNumber(input.rightSidebarButtonOpacity, 0, 100, 100),
        settingsBackgroundBlur: clampNumber(input.settingsBackgroundBlur, 0, 24, 0),
        settingsBackgroundOpacity: clampNumber(input.settingsBackgroundOpacity, 0, 100, 100),
        settingsCardOpacity: clampNumber(input.settingsCardOpacity, 0, 100, 100),
        settingsCardBlur: clampNumber(input.settingsCardBlur, 0, 24, 0),
        settingsNavActiveBgOpacity: clampNumber(input.settingsNavActiveBgOpacity, 0, 100, 100),
        settingsNavActiveBgBlur: clampNumber(input.settingsNavActiveBgBlur, 0, 24, 0),
        selectedOptionBgOpacity: clampNumber(input.selectedOptionBgOpacity, 0, 100, 100),
        selectedOptionBgBlur: clampNumber(input.selectedOptionBgBlur, 0, 24, 0),
        settingsInputBgOpacity: clampNumber(input.settingsInputBgOpacity, 0, 100, 100),
        settingsInputBgBlur: clampNumber(input.settingsInputBgBlur, 0, 24, 0),
        changedFilesOpacity: clampNumber(input.changedFilesOpacity, 0, 100, 100),
        changedFilesBlur: clampNumber(input.changedFilesBlur, 0, 24, 0),
        userBubbleOpacity: clampNumber(input.userBubbleOpacity, 0, 100, 100),
        composerBorderColor: isHexColor(input.composerBorderColor)
          ? input.composerBorderColor
          : DEFAULT_SETTINGS.composerBorderColor,
        composerBorderOpacity: clampNumber(
          input.composerBorderOpacity,
          0, 100, DEFAULT_SETTINGS.composerBorderOpacity),
        composerPlusBgOpacity: clampNumber(input.composerPlusBgOpacity, 0, 100, 100),
        composerPlusIconOpacity: clampNumber(input.composerPlusIconOpacity, 0, 100, 100),
        composerPlusBgBlur: clampNumber(input.composerPlusBgBlur, 0, 24, 0),
        uiColors: normalizedUiColors,
        brandLogoSize: clampNumber(input.brandLogoSize, 24, 64, 40),
        brandLogoShape: input.brandLogoShape === 'square' ? 'square' : 'circle',
        brandLogoFrame: input.brandLogoFrame !== false,
        brandLogoBow: input.brandLogoBow !== false,
        brandLogoFrameColor: isHexColor(input.brandLogoFrameColor)
          ? input.brandLogoFrameColor
          : DEFAULT_SETTINGS.brandLogoFrameColor,
        brandLogoBowColor: isHexColor(input.brandLogoBowColor)
          ? input.brandLogoBowColor
          : DEFAULT_SETTINGS.brandLogoBowColor,
        modeNames: normalizedModeNames,
        accessNames: normalizedAccessNames,
        settingsNavNames: normalizedSettingsNavNames,
        accountMenuNames: normalizedAccountMenuNames,
        accountMenuBg: isHexColor(input.accountMenuBg) ? input.accountMenuBg : '',
        accountMenuBgOpacity: clampNumber(input.accountMenuBgOpacity, 0, 100, 70),
        accountMenuBgBlur: clampNumber(input.accountMenuBgBlur, 0, 64, 40),
        workspaceHeaderColors: normalizedWorkspaceHeaderColors,
        modeShowSuffix: input.modeShowSuffix !== false,
        accessShowSuffix: input.accessShowSuffix !== false,
        beautifyAdjustMode: input.beautifyAdjustMode !== false,
        userAvatarShape: input.userAvatarShape === 'square' ? 'square' : 'circle',
        userAvatarFrame: input.userAvatarFrame !== false,
        userAvatarFrameColor: isHexColor(input.userAvatarFrameColor)
          ? input.userAvatarFrameColor
          : DEFAULT_SETTINGS.userAvatarFrameColor,
        globalFontColor: isHexColor(input.globalFontColor) ? input.globalFontColor : '',
        globalBlockBgColor: isHexColor(input.globalBlockBgColor) ? input.globalBlockBgColor : '',
        userNameplate: {
          enabled: userNameplate.enabled !== false,
          background: isHexColor(userNameplate.background) ? userNameplate.background : '',
          backgroundOpacity: clampNumber(userNameplate.backgroundOpacity, 0, 100, 0),
          text: isHexColor(userNameplate.text) ? userNameplate.text : '',
          borderColor: isHexColor(userNameplate.borderColor)
            ? userNameplate.borderColor
            : DEFAULT_SETTINGS.userNameplate.borderColor,
        },
        taskPanelBg: isHexColor(input.taskPanelBg) ? input.taskPanelBg : '',
        taskPanelBgOpacity: clampNumber(input.taskPanelBgOpacity, 0, 100, 100),
        taskPanelBgBlur: clampNumber(input.taskPanelBgBlur, 0, 64, 40),
        thinking: {
          phrases: typeof thinking.phrases === 'string'
            ? thinking.phrases
            : DEFAULT_SETTINGS.thinking.phrases,
          showTimer: thinking.showTimer !== false,
          iconHeight: clampNumber(thinking.iconHeight, 16, 72, DEFAULT_SETTINGS.thinking.iconHeight),
          iconShape: thinking.iconShape === 'circle' ? 'circle' : 'square',
          iconFrame: thinking.iconFrame === true,
          iconFrameColor: isHexColor(thinking.iconFrameColor)
            ? thinking.iconFrameColor
            : DEFAULT_SETTINGS.thinking.iconFrameColor,
        },
        badge: {
          enabled: badge.enabled === true,
          background: isHexColor(badge.background) ? badge.background : DEFAULT_SETTINGS.badge.background,
          text: isHexColor(badge.text) ? badge.text : DEFAULT_SETTINGS.badge.text,
          backgroundOpacity: clampNumber(badge.backgroundOpacity, 0, 100, 0),
          borderColor: isHexColor(badge.borderColor) ? badge.borderColor : DEFAULT_SETTINGS.badge.borderColor,
          position: ['center', 'left', 'right'].includes(badge.position) ? badge.position : 'center',
          autoLength: badge.autoLength !== false,
          length: clampNumber(badge.length, 120, 320, 160),
        },
      }
    }

    function loadSettings() {
      try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (!stored) return normalizeSettings(DEFAULT_SETTINGS)
        return normalizeSettings(JSON.parse(stored))
      } catch (error) {
        console.warn('[dafeiyu-studio] could not read settings', error)
        return normalizeSettings(DEFAULT_SETTINGS)
      }
    }

    function saveSettings(settings) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
      } catch (error) {
        console.warn('[dafeiyu-studio] could not save settings', error)
      }
    }

    function splitPhrases(text) {
      const source = typeof text === 'string' ? text : ''
      const seen = new Set()
      const phrases = []
      for (const piece of source.split(/[；;\n]+/u)) {
        const phrase = piece.trim()
        if (!phrase || seen.has(phrase)) continue
        seen.add(phrase)
        phrases.push(phrase)
      }
      return phrases
    }

    function effectiveLabel(value, fallback) {
      return typeof value === 'string' && value.trim() !== '' ? value.trim() : fallback
    }

    function cssString(value) {
      return JSON.stringify(String(value))
    }

    function cssColor(value, fallback) {
      return isHexColor(value) ? value : fallback
    }

    function isAllowedImage(file) {
      if (!file) return false
      if (ALLOWED_IMAGE_TYPES.has(file.type)) return true
      return /\.(gif|webp|png|jpe?g|avif|apng)$/i.test(file.name || '')
    }

    function isVideoFile(file) {
      if (!file) return false
      if (ALLOWED_VIDEO_TYPES.has(file.type)) return true
      return /\.(mp4|webm|ogv|ogg|mov)$/i.test(file.name || '')
    }

    function isAllowedMedia(file) {
      return isAllowedImage(file) || isVideoFile(file)
    }

    function isVideoAsset(asset) {
      if (!asset) return false
      const type = String(asset.type || '')
      const name = String(asset.name || '')
      return /^video\//i.test(type) || /\.(mp4|webm|ogv|ogg|mov)$/i.test(name)
    }

    function isAnimatedImageAsset(asset) {
      if (!asset) return false
      const type = String(asset.type || '')
      const name = String(asset.name || '')
      return /^image\/(gif|apng|webp)$/i.test(type) || /\.(gif|apng|webp)$/i.test(name)
    }

    async function isStaticImage(file) {
      if (!file || !isAllowedImage(file)) return false
      if (file.type === 'image/gif' || file.type === 'image/apng') return false
      if (/\.(gif|apng)$/i.test(file.name || '')) return false
      try {
        const buffer = await file.slice(0, 64).arrayBuffer()
        const bytes = new Uint8Array(buffer)
        const isPng = file.type === 'image/png' || /\.png$/i.test(file.name || '')
        if (isPng) {
          let ascii = ''
          for (const byte of bytes) ascii += String.fromCharCode(byte)
          if (ascii.includes('acTL')) return false
        }
        const isWebp = file.type === 'image/webp' || /\.webp$/i.test(file.name || '')
        if (isWebp && bytes.length > 20) {
          const fourcc = String.fromCharCode(bytes[12], bytes[13], bytes[14], bytes[15])
          if (fourcc === 'VP8X' && (bytes[20] & 0x02) !== 0) return false
        }
      } catch (error) {}
      return true
    }

    function isAllowedFont(file) {
      if (!file) return false
      if (ALLOWED_FONT_TYPES.has(file.type) && /\.(woff2?|ttf|otf)$/i.test(file.name || '')) return true
      return /\.(woff2?|ttf|otf)$/i.test(file.name || '')
    }

    function fontFormatForAsset(asset) {
      const name = String((asset && asset.name) || '')
      const type = String((asset && asset.type) || '')
      if (/\.woff2$/i.test(name) || /woff2/i.test(type)) return 'woff2'
      if (/\.woff$/i.test(name) || /woff/i.test(type)) return 'woff'
      if (/\.otf$/i.test(name) || /otf/i.test(type)) return 'opentype'
      if (/\.ttf$/i.test(name) || /ttf/i.test(type)) return 'truetype'
      return ''
    }

    // ---------------------------------------------------------------------
    // Browser-local settings store and IndexedDB image storage
    // ---------------------------------------------------------------------

    let ctxRef = null
    let pluginT = null

    function cloneJson(value) {
      try {
        return JSON.parse(JSON.stringify(value))
      } catch (error) {
        return {}
      }
    }

    function normalizeThemeAppearance(input) {
      const source = input && typeof input === 'object' ? input : {}
      const backdrop = source.backdrop && typeof source.backdrop === 'object' ? source.backdrop : {}
      const brand = source.brand && typeof source.brand === 'object' ? source.brand : {}
      const hero = source.hero && typeof source.hero === 'object' ? source.hero : {}
      const variables = source.variables && typeof source.variables === 'object' && !Array.isArray(source.variables)
        ? cloneJson(source.variables)
        : {}
      return {
        variables,
        backdrop: {
          fit: ['cover', 'contain', 'tile'].includes(backdrop.fit) ? backdrop.fit : 'cover',
          blur: clampNumber(backdrop.blur, 0, 50, 0),
          opacity: clampNumber(backdrop.opacity, 0, 100, 80),
        },
        brand: {
          name: typeof brand.name === 'string' ? brand.name : '',
          hideName: brand.hideName === true,
          nameStyle: brand.nameStyle === 'badge' ? 'badge' : 'text',
        },
        hero: {
          headline: typeof hero.headline === 'string' ? hero.headline : '',
          hideCode: hero.hideCode === true,
        },
      }
    }

    function canonicalThemeKey(themeKey) {
      return LEGACY_THEME_ALIASES[themeKey] || themeKey
    }

    function builtInThemeRecord(themeKey) {
      const source = BUILTIN_THEME_PACK.themes && BUILTIN_THEME_PACK.themes[themeKey]
      if (!source) return null
      return {
        name: themeKey,
        builtIn: true,
        appearance: normalizeThemeAppearance(source.appearance),
        customCss: source.customCssFile ? (BUILTIN_THEME_CSS[themeKey] || '') : '',
      }
    }

    function normalizeThemeRecord(themeKey, input) {
      const source = input && typeof input === 'object' ? input : {}
      return {
        name: typeof source.name === 'string' && source.name.trim() ? source.name : themeKey,
        builtIn: source.builtIn === true,
        aiPreset: source.aiPreset === true,
        aiId: typeof source.aiId === 'string' ? source.aiId : '',
        appearance: normalizeThemeAppearance(source.appearance),
        customCss: typeof source.customCss === 'string' ? source.customCss : '',
      }
    }

    function fillMissingFields(current, fallback) {
      if (!current || typeof current !== 'object' || Array.isArray(current)) return current
      if (!fallback || typeof fallback !== 'object' || Array.isArray(fallback)) return current
      const output = { ...current }
      for (const [key, fallbackValue] of Object.entries(fallback)) {
        if (output[key] === undefined) {
          output[key] = fallbackValue
        } else if (
          fallbackValue && typeof fallbackValue === 'object' && !Array.isArray(fallbackValue)
          && output[key] && typeof output[key] === 'object' && !Array.isArray(output[key])
        ) {
          output[key] = fillMissingFields(output[key], fallbackValue)
        }
      }
      return output
    }

    function loadThemeStore() {
      let stored = null
      try {
        stored = JSON.parse(localStorage.getItem(THEME_STORAGE_KEY) || 'null')
      } catch (error) {
        console.warn('[dafeiyu-studio] could not read theme presets', error)
      }
      const themes = {}
      if (stored && stored.themes && typeof stored.themes === 'object') {
        for (const [key, value] of Object.entries(stored.themes)) {
          themes[key] = normalizeThemeRecord(key, value)
        }
      }
      for (const themeKey of BUILTIN_THEME_ORDER) {
        const builtIn = builtInThemeRecord(themeKey)
        if (!builtIn) continue
        if (!themes[themeKey]) {
          themes[themeKey] = builtIn
        } else if (themes[themeKey].builtIn) {
          themes[themeKey] = normalizeThemeRecord(themeKey, fillMissingFields(themes[themeKey], builtIn))
          if (!themes[themeKey].customCss && builtIn.customCss) {
            themes[themeKey].customCss = builtIn.customCss
          }
        }
      }
      const hiddenAiThemes = Array.isArray(stored && stored.hiddenAiThemes)
        ? stored.hiddenAiThemes.filter((key) => typeof key === 'string')
        : []
      for (const [themeKey, source] of Object.entries(AI_THEME_PACK.themes || {})) {
        if (hiddenAiThemes.includes(themeKey)) {
          delete themes[themeKey]
          continue
        }
        if (!themes[themeKey]) themes[themeKey] = normalizeThemeRecord(themeKey, source)
      }
      for (const [themeKey, theme] of Object.entries(themes)) {
        if (theme && theme.aiPreset && !(AI_THEME_PACK.themes && AI_THEME_PACK.themes[themeKey])) {
          delete themes[themeKey]
        }
      }
      const storedActive = stored && typeof stored.activeThemeKey === 'string'
        ? canonicalThemeKey(stored.activeThemeKey)
        : null
      const activeThemeKey = storedActive && themes[storedActive] ? storedActive : DEFAULT_THEME_KEY
      const assetSeedVersion = stored && Number.isInteger(stored.assetSeedVersion)
        ? stored.assetSeedVersion
        : 0
      return { activeThemeKey, themes, assetSeedVersion, hiddenAiThemes }
    }

    function loadPresetStore(preferredActiveKey) {
      let parsed = null
      try {
        const stored = localStorage.getItem(PRESET_STORAGE_KEY)
        if (stored) {
          parsed = JSON.parse(stored)
        }
      } catch (error) {
        console.warn('[dafeiyu-studio] could not read preset settings', error)
      }
      const presets = {}
      const storedVersion = parsed && Number.isInteger(parsed.version) ? parsed.version : 0
      if (parsed && parsed.presets && typeof parsed.presets === 'object') {
        for (const [rawKey, value] of Object.entries(parsed.presets)) {
          const key = canonicalThemeKey(rawKey)
          if (!presets[key]) {
            const builtIn = BUILTIN_THEME_PACK.workshopPresets && BUILTIN_THEME_PACK.workshopPresets[key]
            let candidate = builtIn ? fillMissingFields(value, builtIn) : value
            if (builtIn && storedVersion < PRESET_STORE_VERSION) {
              candidate = {
                ...candidate,
                composerBorderColor: builtIn.composerBorderColor,
                composerBorderOpacity: builtIn.composerBorderOpacity,
                uiColors: builtIn.uiColors ? { ...builtIn.uiColors } : candidate.uiColors,
              }
            }
            presets[key] = normalizeSettings(candidate)
          }
        }
      }
      for (const [themeKey, value] of Object.entries(BUILTIN_THEME_PACK.workshopPresets || {})) {
        if (!presets[themeKey]) presets[themeKey] = normalizeSettings(value)
      }
      for (const [themeKey, value] of Object.entries(AI_THEME_PACK.presets || {})) {
        if (!presets[themeKey]) presets[themeKey] = normalizeSettings(value)
      }
      for (const themeKey of Object.keys(presets)) {
        if (themeKey.startsWith('ai:') && !(AI_THEME_PACK.presets && AI_THEME_PACK.presets[themeKey])) {
          delete presets[themeKey]
        }
      }
      const storedActive = parsed && typeof parsed.activeThemeKey === 'string'
        ? canonicalThemeKey(parsed.activeThemeKey)
        : null
      const activeThemeKey = preferredActiveKey && presets[preferredActiveKey]
        ? preferredActiveKey
        : storedActive && presets[storedActive]
          ? storedActive
          : DEFAULT_THEME_KEY
      return {
        activeThemeKey,
        presets,
        settings: presets[activeThemeKey] || normalizeSettings(DEFAULT_SETTINGS),
        fromLegacy: false,
      }
    }

    const loadedThemeStore = loadThemeStore()
    const loadedPresetStore = loadPresetStore(loadedThemeStore.activeThemeKey)
    const state = {
      activeThemeKey: loadedPresetStore.activeThemeKey,
      presets: loadedPresetStore.presets,
      settings: loadedPresetStore.settings,
      themes: loadedThemeStore.themes,
      hiddenAiThemes: loadedThemeStore.hiddenAiThemes || [],
      assetSeedVersion: loadedThemeStore.assetSeedVersion,
      assets: {
        statusIcon: null,
        statusFrameImage: null,
        newSessionIcon: null,
        workspaceFolderIcon: null,
        pluginsIcon: null,
        automationIcon: null,
        moreIcon: null,
        modeStandardIcon: null,
        modeChatIcon: null,
        modePtcIcon: null,
        modeMinimalIcon: null,
        modeCordisIcon: null,
        accessReadOnlyIcon: null,
        accessWorkspaceWriteIcon: null,
        accessFullAccessIcon: null,
        accessAutoIcon: null,
        suffixSwitchIcon: null,
        rightPanelBackground: null,
        composerBackground: null,
        rightSidebarBackground: null,
        settingsBackground: null,
        cornerBackground: null,
        composerSendDefault: null,
        composerSendReady: null,
        composerSendSending: null,
        composerSendStop: null,
        composerSendRetry: null,
        sectionIcon: null,
        rightGuideFilesIcon: null,
        rightGuideTerminalIcon: null,
        rightGuideMoreIcon: null,
        brandFont: null,
        themeBackdrop: null,
        themeBackdropDynamic: null,
        brandLogo: null,
        brandLogoFrameImage: null,
        brandNameplateImage: null,
        userAvatarFrameImage: null,
        userNameFont: null,
        userNameplateImage: null,
        globalFont: null,
        settingsNavAccountIcon: null,
        settingsNavGeneralIcon: null,
        settingsNavModelsIcon: null,
        settingsNavAgentPresetIcon: null,
        settingsNavRemoteIcon: null,
        accountMenuSettingsIcon: null,
        accountMenuContactIcon: null,
        accountMenuSignOutIcon: null,
        accountMenuSignInIcon: null,
        workspaceSearchIcon: null,
        workspaceViewOptionsIcon: null,
        workspaceAddIcon: null,
        heroImage: null,
      },
    }
    const listeners = new Set()

    function savePresetStore() {
      try {
        localStorage.setItem(PRESET_STORAGE_KEY, JSON.stringify({
          version: PRESET_STORE_VERSION,
          activeThemeKey: state.activeThemeKey,
          presets: state.presets,
        }))
      } catch (error) {
        console.warn('[dafeiyu-studio] could not save preset settings', error)
      }
    }

    function saveThemeStore() {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify({
          version: 1,
          activeThemeKey: state.activeThemeKey,
          assetSeedVersion: state.assetSeedVersion,
          hiddenAiThemes: [...(state.hiddenAiThemes || [])],
          themes: state.themes,
        }))
      } catch (error) {
        console.warn('[dafeiyu-studio] could not save theme presets', error)
      }
    }

    function activeThemeRecord() {
      return state.themes[state.activeThemeKey] || null
    }

    function subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    }

    function notify() {
      for (const listener of [...listeners]) {
        try {
          listener()
        } catch (error) {
          console.error('[dafeiyu-studio] listener failed', error)
        }
      }
      if (runtimeActive) refreshRuntime()
    }

    function commitSettings(settings) {
      const normalized = normalizeSettings(settings)
      state.settings = normalized
      if (state.activeThemeKey) {
        state.presets = { ...state.presets, [state.activeThemeKey]: normalized }
        savePresetStore()
      } else {
        saveSettings(normalized)
      }
      notify()
    }

    function setTopValue(key, value) {
      commitSettings({ ...state.settings, [key]: value })
    }

    function setLabelValue(key, value) {
      commitSettings({
        ...state.settings,
        labels: { ...state.settings.labels, [key]: value },
      })
    }

    function setModeName(key, value) {
      commitSettings({
        ...state.settings,
        modeNames: { ...state.settings.modeNames, [key]: value },
      })
    }

    function setAccessName(key, value) {
      commitSettings({
        ...state.settings,
        accessNames: { ...state.settings.accessNames, [key]: value },
      })
    }

    function setSettingsNavName(key, value) {
      commitSettings({
        ...state.settings,
        settingsNavNames: { ...state.settings.settingsNavNames, [key]: value },
      })
    }

    function setAccountMenuName(key, value) {
      commitSettings({
        ...state.settings,
        accountMenuNames: { ...state.settings.accountMenuNames, [key]: value },
      })
    }

    function setWorkspaceHeaderColor(key, value) {
      commitSettings({
        ...state.settings,
        workspaceHeaderColors: { ...state.settings.workspaceHeaderColors, [key]: value },
      })
    }

    function setThinkingValue(key, value) {
      commitSettings({
        ...state.settings,
        thinking: { ...state.settings.thinking, [key]: value },
      })
    }

    function setBadgeValue(key, value) {
      commitSettings({
        ...state.settings,
        badge: { ...state.settings.badge, [key]: value },
      })
    }

    function setUserNameplateValue(key, value) {
      commitSettings({
        ...state.settings,
        userNameplate: { ...state.settings.userNameplate, [key]: value },
      })
    }

    function setUiColor(key, value) {
      commitSettings({
        ...state.settings,
        uiColors: { ...state.settings.uiColors, [key]: value },
      })
    }

    function commitActiveTheme(theme) {
      state.themes = {
        ...state.themes,
        [state.activeThemeKey]: normalizeThemeRecord(state.activeThemeKey, theme),
      }
      saveThemeStore()
      refreshThemeCssResolution()
      notify()
    }

    function updateActiveThemeAppearance(section, patch) {
      const theme = activeThemeRecord()
      if (!theme) return
      const appearance = normalizeThemeAppearance(theme.appearance)
      if (section === 'variables') {
        appearance.variables = { ...appearance.variables, ...patch }
      } else {
        appearance[section] = { ...appearance[section], ...patch }
      }
      const next = normalizeThemeAppearance(appearance)
      commitActiveTheme({ ...theme, appearance: next })
    }

    function setThemeBackdropValue(key, value) {
      updateActiveThemeAppearance('backdrop', { [key]: value })
    }

    function setThemeBrandValue(key, value) {
      updateActiveThemeAppearance('brand', { [key]: value })
    }

    function setThemeHeroValue(key, value) {
      updateActiveThemeAppearance('hero', { [key]: value })
    }

    function setActiveThemeVariables(variables) {
      const theme = activeThemeRecord()
      if (!theme) return
      const appearance = normalizeThemeAppearance({ ...theme.appearance, variables })
      commitActiveTheme({ ...theme, appearance })
    }

    function setActiveThemeCustomCss(text) {
      const theme = activeThemeRecord()
      if (!theme) return
      commitActiveTheme({ ...theme, customCss: typeof text === 'string' ? text : '' })
    }

    let dbPromise = null

    function openDB() {
      if (dbPromise) return dbPromise
      if (typeof indexedDB === 'undefined') {
        return Promise.reject(new Error('IndexedDB is unavailable'))
      }
      dbPromise = new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1)
        request.onupgradeneeded = () => {
          const db = request.result
          if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE)
        }
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error || new Error('IndexedDB failed to open'))
        request.onblocked = () => reject(new Error('IndexedDB open was blocked'))
      }).catch((error) => {
        dbPromise = null
        throw error
      })
      return dbPromise
    }

    function dbGet(key) {
      return openDB().then((db) => new Promise((resolve, reject) => {
        const transaction = db.transaction(DB_STORE, 'readonly')
        const request = transaction.objectStore(DB_STORE).get(key)
        request.onsuccess = () => resolve(request.result || null)
        request.onerror = () => reject(request.error || new Error('IndexedDB read failed'))
      }))
    }

    function dbPut(key, value) {
      return openDB().then((db) => new Promise((resolve, reject) => {
        const transaction = db.transaction(DB_STORE, 'readwrite')
        transaction.oncomplete = () => resolve()
        transaction.onerror = () => reject(transaction.error || new Error('IndexedDB write failed'))
        transaction.onabort = () => reject(transaction.error || new Error('IndexedDB write was aborted'))
        transaction.objectStore(DB_STORE).put(value, key)
      }))
    }

    function dbDelete(key) {
      return openDB().then((db) => new Promise((resolve, reject) => {
        const transaction = db.transaction(DB_STORE, 'readwrite')
        transaction.oncomplete = () => resolve()
        transaction.onerror = () => reject(transaction.error || new Error('IndexedDB delete failed'))
        transaction.onabort = () => reject(transaction.error || new Error('IndexedDB delete was aborted'))
        transaction.objectStore(DB_STORE).delete(key)
      }))
    }

    function assetDbKey(themeKey, key) {
      return themeKey ? [themeKey, key] : key
    }

    function activeAssetDbKey(key) {
      return assetDbKey(state.activeThemeKey, key)
    }

    function setAsset(key, asset) {
      const previous = state.assets[key]
      if (previous && previous.url && (!asset || previous.url !== asset.url)) {
        URL.revokeObjectURL(previous.url)
      }
      state.assets = { ...state.assets, [key]: asset }
      if (key === 'themeBackdrop') refreshThemeCssResolution()
      notify()
    }

    async function replaceAsset(key, file) {
      if (!ASSET_KEYS.includes(key)) throw new Error(`Unknown asset: ${key}`)
      const blob = file instanceof Blob ? file : null
      if (!blob) throw new Error('Not a file')
      await dbPut(activeAssetDbKey(key), {
        blob,
        name: file.name || '',
        type: file.type || blob.type || '',
      })
      const url = URL.createObjectURL(blob)
      setAsset(key, {
        url,
        name: file.name || '',
        type: file.type || blob.type || '',
        size: blob.size,
      })
    }

    async function removeAsset(key) {
      if (!ASSET_KEYS.includes(key)) throw new Error(`Unknown asset: ${key}`)
      await dbDelete(activeAssetDbKey(key))
      setAsset(key, null)
    }

    async function migrateLegacyAssets(themeKey) {
      for (const key of ASSET_KEYS) {
        try {
          const legacy = await dbGet(key)
          if (!legacy) continue
          const targetKey = assetDbKey(themeKey, key)
          const existing = await dbGet(targetKey)
          if (!existing) await dbPut(targetKey, legacy)
          await dbDelete(key)
        } catch (error) {
          console.warn('[dafeiyu-studio] could not migrate legacy image', key, error)
        }
      }
    }

    async function loadAssetsForTheme(themeKey) {
      const loaded = {}
      for (const key of ASSET_KEYS) {
        try {
          const record = await dbGet(assetDbKey(themeKey, key))
          if (!record || !(record.blob instanceof Blob)) continue
          loaded[key] = {
            url: URL.createObjectURL(record.blob),
            name: record.name || '',
            type: record.type || record.blob.type || '',
            size: record.blob.size,
          }
        } catch (error) {
          console.warn('[dafeiyu-studio] could not load image', key, error)
        }
      }
      if (state.activeThemeKey !== themeKey) {
        for (const asset of Object.values(loaded)) {
          if (asset && asset.url) URL.revokeObjectURL(asset.url)
        }
        return
      }
      for (const key of ASSET_KEYS) {
        const previous = state.assets[key]
        if (previous && previous.url) URL.revokeObjectURL(previous.url)
      }
      state.assets = {
        statusIcon: null,
        statusFrameImage: null,
        newSessionIcon: null,
        workspaceFolderIcon: null,
        pluginsIcon: null,
        automationIcon: null,
        moreIcon: null,
        modeStandardIcon: null,
        modeChatIcon: null,
        modePtcIcon: null,
        modeMinimalIcon: null,
        modeCordisIcon: null,
        accessReadOnlyIcon: null,
        accessWorkspaceWriteIcon: null,
        accessFullAccessIcon: null,
        accessAutoIcon: null,
        suffixSwitchIcon: null,
        rightPanelBackground: null,
        composerBackground: null,
        rightSidebarBackground: null,
        settingsBackground: null,
        cornerBackground: null,
        composerSendDefault: null,
        composerSendReady: null,
        composerSendSending: null,
        composerSendStop: null,
        composerSendRetry: null,
        sectionIcon: null,
        rightGuideFilesIcon: null,
        rightGuideTerminalIcon: null,
        rightGuideMoreIcon: null,
        brandFont: null,
        themeBackdrop: null,
        themeBackdropDynamic: null,
        brandLogo: null,
        brandLogoFrameImage: null,
        brandNameplateImage: null,
        userAvatarFrameImage: null,
        userNameFont: null,
        userNameplateImage: null,
        globalFont: null,
        settingsNavAccountIcon: null,
        settingsNavGeneralIcon: null,
        settingsNavModelsIcon: null,
        settingsNavAgentPresetIcon: null,
        settingsNavRemoteIcon: null,
        accountMenuSettingsIcon: null,
        accountMenuContactIcon: null,
        accountMenuSignOutIcon: null,
        accountMenuSignInIcon: null,
        workspaceSearchIcon: null,
        workspaceViewOptionsIcon: null,
        workspaceAddIcon: null,
        heroImage: null,
        ...loaded,
      }
      refreshThemeCssResolution()
      notify()
    }

    function releaseAssets() {
      for (const key of ASSET_KEYS) {
        const asset = state.assets[key]
        if (asset && asset.url) URL.revokeObjectURL(asset.url)
      }
      state.assets = {
        statusIcon: null,
        statusFrameImage: null,
        newSessionIcon: null,
        workspaceFolderIcon: null,
        pluginsIcon: null,
        automationIcon: null,
        moreIcon: null,
        modeStandardIcon: null,
        modeChatIcon: null,
        modePtcIcon: null,
        modeMinimalIcon: null,
        modeCordisIcon: null,
        accessReadOnlyIcon: null,
        accessWorkspaceWriteIcon: null,
        accessFullAccessIcon: null,
        accessAutoIcon: null,
        suffixSwitchIcon: null,
        rightPanelBackground: null,
        composerBackground: null,
        rightSidebarBackground: null,
        settingsBackground: null,
        cornerBackground: null,
        composerSendDefault: null,
        composerSendReady: null,
        composerSendSending: null,
        composerSendStop: null,
        composerSendRetry: null,
        sectionIcon: null,
        rightGuideFilesIcon: null,
        rightGuideTerminalIcon: null,
        rightGuideMoreIcon: null,
        brandFont: null,
        themeBackdrop: null,
        themeBackdropDynamic: null,
        brandLogo: null,
        brandLogoFrameImage: null,
        brandNameplateImage: null,
        userAvatarFrameImage: null,
        userNameFont: null,
        userNameplateImage: null,
        globalFont: null,
        settingsNavAccountIcon: null,
        settingsNavGeneralIcon: null,
        settingsNavModelsIcon: null,
        settingsNavAgentPresetIcon: null,
        settingsNavRemoteIcon: null,
        accountMenuSettingsIcon: null,
        accountMenuContactIcon: null,
        accountMenuSignOutIcon: null,
        accountMenuSignInIcon: null,
        workspaceSearchIcon: null,
        workspaceViewOptionsIcon: null,
        workspaceAddIcon: null,
        heroImage: null,
      }
    }

    // ---------------------------------------------------------------------
    // Local theme presets. This plugin owns every visual layer.
    // ---------------------------------------------------------------------

    let assetsLoadedForTheme = null

    const THEME_CSS_ANCHOR = '#dafeiyu-studio'
    let customThemeCssSource = ''
    let customThemeCssResolved = ''

    function moduleClass(moduleName, localName) {
      const slash = moduleName.indexOf('/')
      if (slash < 1) return undefined
      const short = moduleName.slice(0, slash)
      const plugins = [
        '@deepseek-ai/dsh-client-' + short,
        '@deepseek-ai/dsh-' + short,
      ]
      const suffix = '/' + moduleName.slice(slash + 1) + '.module.css'
      const pattern = new RegExp(`\\.([\\w-]+_${localName})(?![\\w-])`)
      for (const element of document.querySelectorAll('style[data-plugin][data-path]')) {
        if (!plugins.includes(element.dataset.plugin || '')) continue
        if (!element.dataset.path || !element.dataset.path.endsWith(suffix)) continue
        const match = pattern.exec(element.textContent || '')
        if (match) return match[1]
      }
      return undefined
    }

    function resolveDshSelectors(rawCss) {
      if (!rawCss || (!rawCss.includes(':dsh(') && !rawCss.includes(':dsh-last('))) return rawCss
      return rawCss.replace(
        /:dsh(-last)?\(\s*([\w./-]+)\.([A-Za-z][\w-]*)\s*\)/g,
        (_, last, moduleName, localName) => {
          const found = moduleClass(moduleName, localName)
          if (!found) return ':not(*)'
          const own = `:is(.${found}, ${THEME_CSS_ANCHOR})`
          return last ? `${own}:is([class="${found}"], [class$=" ${found}"])` : own
        },
      )
    }

    function themeVariableCss(variables) {
      const shared = []
      const light = []
      const dark = []
      const safe = (value) => typeof value === 'string' && !/[;{}]|<\/style/i.test(value)
      for (const [name, value] of Object.entries(variables || {})) {
        if (!/^--[A-Za-z0-9_-]+$/.test(name)) continue
        if (typeof value === 'string') {
          if (safe(value)) shared.push(`${name}: ${value} !important`)
        } else if (value && typeof value === 'object') {
          if (safe(value.light)) light.push(`${name}: ${value.light} !important`)
          if (safe(value.dark)) dark.push(`${name}: ${value.dark} !important`)
        }
      }
      let css = ''
      if (shared.length) css += `body {\n${shared.map((line) => `  ${line};`).join('\n')}\n}\n`
      if (light.length) css += `body:not([data-ds-dark-theme]) {\n${light.map((line) => `  ${line};`).join('\n')}\n}\n`
      if (dark.length) css += `body[data-ds-dark-theme] {\n${dark.map((line) => `  ${line};`).join('\n')}\n}\n`
      if (variables && variables['--dsw-alias-bg-base']) css += 'body { background-color: var(--dsw-alias-bg-base); }\n'
      return css
    }

    function activeBackdropSelection() {
      const settings = state.settings || DEFAULT_SETTINGS
      const staticBackdrop = state.assets.themeBackdrop
      const dynamicBackdrop = state.assets.themeBackdropDynamic
      const dynamicUrl = dynamicBackdrop && dynamicBackdrop.url ? dynamicBackdrop.url : ''
      const dynamicEnabled = settings.backgroundMotion === true && Boolean(dynamicUrl)
      const videoActive = Boolean(dynamicEnabled && isVideoAsset(dynamicBackdrop))
      const animatedImageActive = Boolean(
        dynamicEnabled
        && !videoActive
        && isAnimatedImageAsset(dynamicBackdrop)
        && typeof ImageDecoder === 'function'
      )
      const imageUrl = dynamicEnabled && !videoActive && !animatedImageActive
        ? dynamicUrl
        : (staticBackdrop && staticBackdrop.url ? staticBackdrop.url : '')
      return {
        imageUrl,
        videoActive,
        animatedImageActive,
        dynamicUrl: dynamicEnabled ? dynamicUrl : '',
      }
    }

    function themeBackdropCss(theme, imageUrl, forceTransparent = false) {
      if (!imageUrl && !forceTransparent) return ''
      const backdrop = theme.appearance.backdrop
      const fits = {
        cover: 'center / cover no-repeat',
        contain: 'center / contain no-repeat',
        tile: 'top left / auto repeat',
      }
      const blur = backdrop.blur
      const opacity = backdrop.opacity
      let css = ''
      if (imageUrl) {
        css += `
body::before {
  content: '';
  position: fixed;
  inset: ${-2 * blur}px;
  z-index: -1;
  pointer-events: none;
  background: url(${cssString(imageUrl)}) ${fits[backdrop.fit] || fits.cover};
  ${blur ? `filter: blur(${blur}px);` : ''}
}
`
      }
      css += `:is(:dsh(ui-layout/AppFrame.frame), :dsh(ui-layout/AppFrame.centerCol), :dsh(ui-sidebar/SidebarRoot.root)) {
  background: transparent;
}
:is(:dsh(ui-layout/AppFrame.sidebarCol)) {
  background: color-mix(in srgb, var(--dsw-specific-sidebar-fill) ${opacity}%, transparent);
}
:is(:dsh(ui-conversation/skeleton/ConversationRoot.root), :dsh(ui-layout/AppFrame.mainPanel)[data-global-panel]) {
  background: color-mix(in srgb, var(--dsw-alias-bg-base) ${opacity}%, transparent);
}
:is(:dsh(ui-layout/AppFrame.mainPanel)[data-global-panel]) :is(:dsh(ui-conversation/skeleton/ConversationRoot.root)) {
  background: transparent;
}
`
      const videoFit = backdrop.fit === 'contain' ? 'contain' : 'cover'
      css += `.dfy-dynamic-backdrop-video,
.dfy-dynamic-backdrop-canvas {
  position: fixed;
  top: ${-2 * blur}px;
  left: ${-2 * blur}px;
  width: calc(100vw + ${4 * blur}px);
  height: calc(100vh + ${4 * blur}px);
  z-index: -1;
  pointer-events: none;
  object-fit: ${videoFit};
  filter: ${blur ? `blur(${blur}px)` : 'none'};
  background: transparent;
}
`
      return css
    }

    function themeHeroCss(theme) {
      const hero = theme.appearance.hero
      let css = ''
      if (hero.headline) {
        css += `
:is(:dsh(ui-conversation/skeleton/HeroShell.titleGroup)) > * {
  display: none;
}
:is(:dsh(ui-conversation/skeleton/HeroShell.titleGroup))::after {
  content: ${cssString(hero.headline)};
}
`
      }
      if (hero.hideCode) {
        css += `
:is(:dsh(ui-brand-official/home-whale/PixelWhale.canvas)) {
  display: none;
}
`
      }
      return css
    }

    function activeThemeCssSource() {
      const theme = activeThemeRecord()
      if (!theme) return ''
      const backdrop = activeBackdropSelection()
      const parts = [
        themeVariableCss(theme.appearance.variables),
        themeBackdropCss(theme, backdrop.imageUrl, backdrop.videoActive || backdrop.animatedImageActive),
        themeHeroCss(theme),
        typeof theme.customCss === 'string' ? theme.customCss : '',
      ]
      return parts.filter((part) => part && part.trim()).join('\n')
    }

    function refreshThemeCssResolution() {
      customThemeCssSource = activeThemeCssSource()
      const next = resolveDshSelectors(customThemeCssSource)
      if (next === customThemeCssResolved) return
      customThemeCssResolved = next
      if (runtimeActive) renderRuntimeStyle()
    }

    function mixHexColor(from, to, amount) {
      const a = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(from)
      const b = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(to)
      if (!a || !b) return from
      const t = Math.max(0, Math.min(1, amount))
      const channel = (index) => {
        const fromValue = parseInt(a[index], 16)
        const toValue = parseInt(b[index], 16)
        return Math.round(fromValue + (toValue - fromValue) * t)
          .toString(16)
          .padStart(2, '0')
      }
      return `#${channel(1)}${channel(2)}${channel(3)}`
    }

    function badgeCrescentDataUri(color) {
      const base = isHexColor(color) ? color : '#deba75'
      const light = mixHexColor(base, '#fff6d9', 0.7)
      const mid = mixHexColor(base, '#fff3cf', 0.32)
      const dark = mixHexColor(base, '#3b2508', 0.52)
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 36"><defs><linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${light}"/><stop offset=".42" stop-color="${mid}"/><stop offset=".72" stop-color="${base}"/><stop offset="1" stop-color="${dark}"/></linearGradient><linearGradient id="l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbe8"/><stop offset=".55" stop-color="${light}"/><stop offset="1" stop-color="${base}"/></linearGradient><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${light}"/><stop offset=".5" stop-color="${base}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs><path d="M10 0 C4.5 0 0 7 0 18 C0 29 4.5 36 10 36" fill="none" stroke="${dark}" stroke-width="1.35" stroke-linecap="round"/><path d="M10 0 C4.5 0 0 7 0 18 C0 29 4.5 36 10 36" fill="none" stroke="url(#w)" stroke-width=".92" stroke-linecap="round"/><path d="M18 0 C12.5 0 8 7 8 18 C8 29 12.5 36 18 36" fill="none" stroke="${dark}" stroke-width=".95" stroke-linecap="round" opacity=".85"/><path d="M18 0 C12.5 0 8 7 8 18 C8 29 12.5 36 18 36" fill="none" stroke="url(#w)" stroke-width=".62" stroke-linecap="round"/><path d="M10 0 H18 M10 36 H18" fill="none" stroke="${dark}" stroke-width="1.35"/><path d="M10 0 H18 M10 36 H18" fill="none" stroke="url(#w)" stroke-width=".92"/><path d="M14 0 C9 2 5 5 4 10 C3.4 13.2 3.2 15.3 3.4 17.9" fill="none" stroke="${dark}" stroke-width="1.35" stroke-linecap="round"/><path d="M14 0 C9 2 5 5 4 10 C3.4 13.2 3.2 15.3 3.4 17.9" fill="none" stroke="url(#w)" stroke-width=".95" stroke-linecap="round"/><path d="M3.4 18.1 C3.2 20.7 3.4 22.8 4 26 C5 31 9 34 14 36" fill="none" stroke="${dark}" stroke-width="1.35" stroke-linecap="round"/><path d="M3.4 18.1 C3.2 20.7 3.4 22.8 4 26 C5 31 9 34 14 36" fill="none" stroke="url(#w)" stroke-width=".95" stroke-linecap="round"/><path d="M3.9 12.5 C2.7 11.4 1.8 10.1 1.4 8.7" fill="none" stroke="url(#l)" stroke-width=".55" stroke-linecap="round"/><circle cx="1.25" cy="8.35" r="1" fill="url(#g)" stroke="${dark}" stroke-width=".45"/><path d="M8.4 3.5 C9.6 3.3 10.4 4.2 10.2 5.4 C9.5 5.9 8.5 5.4 8.4 3.5 Z" fill="none" stroke="${dark}" stroke-width=".65"/><path d="M8.4 3.5 C9.6 3.3 10.4 4.2 10.2 5.4 C9.5 5.9 8.5 5.4 8.4 3.5 Z" fill="none" stroke="url(#l)" stroke-width=".4"/><path d="M4 10 C7.2 13.4 7.2 22.6 4 26 C.8 22.6 .8 13.4 4 10 Z" fill="none" stroke="${dark}" stroke-width=".8"/><path d="M4 10 C7.2 13.4 7.2 22.6 4 26 C.8 22.6 .8 13.4 4 10 Z" fill="none" stroke="url(#w)" stroke-width=".55"/><g fill="none" stroke="url(#l)" stroke-width=".36" stroke-linecap="round"><path d="M4 11.5 C5.05 14.5 5.05 21.5 4 24.5"/><path d="M4 13.4 C2.75 14.4 2.15 15.9 1.95 17.6"/><path d="M4 16.4 C2.55 17.3 1.9 18.7 1.75 20.3"/><path d="M4 13.4 C5.25 14.4 5.85 15.9 6.05 17.6"/><path d="M4 16.4 C5.45 17.3 6.1 18.7 6.25 20.3"/><path d="M4 21.4 C2.8 20.6 2.2 19.3 2.05 17.9"/><path d="M4 21.4 C5.2 20.6 5.8 19.3 5.95 17.9"/></g><path d="M7.3 29.8 C8.5 29.2 9.3 30.2 8.9 31.1 C8.4 32 7.2 31.8 6.9 31" fill="none" stroke="url(#l)" stroke-width=".55" stroke-linecap="round"/></svg>`
      return `data:image/svg+xml;base64,${btoa(svg)}`
    }

    function borderOverrideCss() {
      const color = state.settings.borderColor
      if (!isHexColor(color) || color.toLowerCase() === '#deba75') return ''
      return resolveDshSelectors(`
:root {
  --dfy-border-color: ${color} !important;
  --dfy-gold-line: color-mix(in srgb, var(--dfy-border-color) 58%, transparent) !important;
}
:is(:dsh(ui-primitives/UserMessageBubble.bubble)) {
  border-color: color-mix(in srgb, var(--dfy-border-color) 42%, transparent) !important;
}
:is(:dsh(ui-layout/AppFrame.sidebarCol)) {
  border-right-color: color-mix(in srgb, var(--dfy-border-color) 42%, transparent) !important;
}
`)
    }

    function svgDataUri(svg) {
      return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
    }

    function logoBowDataUri(color) {
      const base = isHexColor(color) ? color : DEFAULT_SETTINGS.brandLogoBowColor
      const key = base.toLowerCase()
      if (logoBowUriCache.has(key)) return logoBowUriCache.get(key)
      const svg = LOGO_BOW_SVG_TEMPLATE
        .replaceAll('__LIGHTEST__', mixHexColor(base, '#ffffff', 0.68))
        .replaceAll('__LIGHT__', mixHexColor(base, '#fff3c9', 0.55))
        .replaceAll('__BASE__', base)
        .replaceAll('__DARK__', mixHexColor(base, '#2c1907', 0.56))
        .replaceAll('__HIGHLIGHT__', mixHexColor(base, '#ffffff', 0.86))
        .replaceAll('__STROKE__', mixHexColor(base, '#170d04', 0.82))
        .replaceAll('__STROKE_SOFT__', mixHexColor(base, '#55340e', 0.62))
        .replaceAll('__PEARL_LIGHT__', mixHexColor(base, '#ffffff', 0.88))
        .replaceAll('__PEARL_MID__', mixHexColor(base, '#fff7e2', 0.62))
        .replaceAll('__PEARL_DARK__', mixHexColor(base, '#6a4a18', 0.55))
      const uri = svgDataUri(svg)
      logoBowUriCache.set(key, uri)
      return uri
    }

    function statusFrameDataUri(shape, color) {
      const normalized = shape === 'square' ? 'square' : 'circle'
      const base = isHexColor(color) ? color : DEFAULT_SETTINGS.thinking.iconFrameColor
      const key = `${normalized}:${base.toLowerCase()}`
      if (statusFrameUriCache.has(key)) return statusFrameUriCache.get(key)
      const template = normalized === 'square'
        ? STATUS_BUBBLE_SQUARE_SVG_TEMPLATE
        : STATUS_BUBBLE_CIRCLE_SVG_TEMPLATE
      const svg = template
        .replaceAll('__LIGHTEST__', mixHexColor(base, '#ffffff', 0.72))
        .replaceAll('__LIGHT__', mixHexColor(base, '#ffffff', 0.45))
        .replaceAll('__BASE__', base)
        .replaceAll('__DARK__', mixHexColor(base, '#0a2a42', 0.4))
      const uri = svgDataUri(svg)
      statusFrameUriCache.set(key, uri)
      return uri
    }

    function interfaceColorCss(settings) {
      const colors = settings.uiColors || {}
      const color = (key) => (isHexColor(colors[key]) ? colors[key] : '')
      let css = ''

      const nav = '[data-shortcut-modal="settings"] nav button'
      const navActiveBg = color('settingsNavActiveBg')
      const navActiveBgOpacity = settings.settingsNavActiveBgOpacity
      const navActiveBgBlur = settings.settingsNavActiveBgBlur
      const navActiveText = color('settingsNavActiveText')
      const navIdleText = color('settingsNavIdleText')
      const navHoverBg = color('settingsNavHoverBg')
      if (navActiveBg || navActiveBgOpacity < 100) {
        const base = navActiveBg || 'var(--dsw-specific-sidebar-nav-item-active, rgba(127, 197, 255, 0.16))'
        const background = navActiveBgOpacity >= 100
          ? base
          : `color-mix(in srgb, ${base} ${navActiveBgOpacity}%, transparent)`
        css += `\n${nav}[aria-current="true"] { background-color: ${background} !important; }`
      }
      if (navActiveBgBlur > 0) {
        css += `\n${nav}[aria-current="true"] { -webkit-backdrop-filter: blur(${navActiveBgBlur}px); backdrop-filter: blur(${navActiveBgBlur}px); }`
      }
      if (navActiveText) {
        css += `\n${nav}[aria-current="true"] { color: ${navActiveText} !important; }`
      }
      if (navIdleText) {
        css += `\n${nav}:not([aria-current="true"]) { color: ${navIdleText} !important; }`
      }
      if (navHoverBg) {
        css += `\n${nav}:not([aria-current="true"]):hover { background-color: ${navHoverBg} !important; }`
      }

      const selectedOptionBg = color('selectedOptionBg')
      const selectedOptionBgOpacity = settings.selectedOptionBgOpacity
      const selectedOptionBgBlur = settings.selectedOptionBgBlur
      if (selectedOptionBg || selectedOptionBgOpacity < 100) {
        const base = selectedOptionBg || 'var(--dsw-alias-appearance-selected-fill)'
        css += `
[data-shortcut-modal="settings"] {
  --dfy-selected-option-base: ${base};
}
[data-shortcut-modal="settings"] * {
  --dsw-alias-appearance-selected-fill: color-mix(in srgb, var(--dfy-selected-option-base) ${selectedOptionBgOpacity}%, transparent) !important;
}
`
      }
      if (selectedOptionBgBlur > 0) {
        css += `\n[data-shortcut-modal="settings"] [class*="themeCube"][class*="selected"] { -webkit-backdrop-filter: blur(${selectedOptionBgBlur}px); backdrop-filter: blur(${selectedOptionBgBlur}px); }`
      }
      const selectedOptionBorder = color('selectedOptionBorder')
      if (selectedOptionBorder) {
        css += `\n[data-shortcut-modal="settings"] { --dsw-alias-appearance-selected-border: ${selectedOptionBorder} !important; }`
      }

      const settingsCardBg = color('settingsCardBg')
      const settingsCardOpacity = settings.settingsCardOpacity
      if (settingsCardBg || settingsCardOpacity < 100) {
        const base = settingsCardBg || 'var(--dsw-alias-settings-card-fill)'
        // The untinted base must stay on the modal while the tinted variable lives on descendants;
        // defining both on the same element creates a CSS custom-property cycle.
        css += `
[data-shortcut-modal="settings"] {
  --dfy-settings-card-base: ${base};
}
[data-shortcut-modal="settings"] * {
  --dsw-alias-settings-card-fill: color-mix(in srgb, var(--dfy-settings-card-base) ${settingsCardOpacity}%, transparent) !important;
}
`
      }
      if (settings.settingsCardBlur > 0) {
        css += `\n[data-shortcut-modal="settings"] .dfy-studio-card { -webkit-backdrop-filter: blur(${settings.settingsCardBlur}px); backdrop-filter: blur(${settings.settingsCardBlur}px); }`
      }
      const settingsCardBorder = color('settingsCardBorder')
      if (settingsCardBorder) {
        css += `\n[data-shortcut-modal="settings"] { --dsw-alias-settings-card-stroke: ${settingsCardBorder} !important; }`
      }
      const settingsInputBg = color('settingsInputBg')
      const settingsInputBgOpacity = settings.settingsInputBgOpacity
      if (settingsInputBg || settingsInputBgOpacity < 100) {
        const base = settingsInputBg || 'var(--dsw-specific-input-major)'
        css += `
[data-shortcut-modal="settings"] {
  --dfy-input-major-base: ${base};
}
[data-shortcut-modal="settings"] * {
  --dsw-specific-input-major: color-mix(in srgb, var(--dfy-input-major-base) ${settingsInputBgOpacity}%, transparent) !important;
}
`
      }
      if (settings.settingsInputBgBlur > 0) {
        css += `\n[data-shortcut-modal="settings"] input:not([type="range"]):not([type="checkbox"]):not([type="radio"]), [data-shortcut-modal="settings"] textarea, [data-shortcut-modal="settings"] select { -webkit-backdrop-filter: blur(${settings.settingsInputBgBlur}px); backdrop-filter: blur(${settings.settingsInputBgBlur}px); }`
      }
      const settingsInputBorder = color('settingsInputBorder')
      if (settingsInputBorder) {
        css += `\n[data-shortcut-modal="settings"] { --dsw-alias-border-l2: ${settingsInputBorder} !important; --dsw-alias-border-l3: ${settingsInputBorder} !important; }`
      }
      const settingsTextPrimary = color('settingsTextPrimary')
      if (settingsTextPrimary) {
        css += `\n[data-shortcut-modal="settings"] { --dsw-alias-label-primary: ${settingsTextPrimary} !important; }`
      }
      const settingsTextSecondary = color('settingsTextSecondary')
      if (settingsTextSecondary) {
        css += `\n[data-shortcut-modal="settings"] { --dsw-alias-label-secondary: ${settingsTextSecondary} !important; }`
      }
      const settingsTextMuted = color('settingsTextMuted')
      if (settingsTextMuted) {
        css += `\n[data-shortcut-modal="settings"] { --dsw-alias-label-tertiary: ${settingsTextMuted} !important; --dsw-alias-label-caption: ${settingsTextMuted} !important; }`
      }

      const settingsButtonBg = color('settingsButtonBg')
      if (settingsButtonBg) {
        css += `\nbody .dfy-studio-button:not(.dfy-studio-button-danger) { background-color: ${settingsButtonBg} !important; }`
      }
      const settingsButtonBorder = color('settingsButtonBorder')
      if (settingsButtonBorder) {
        css += `\nbody .dfy-studio-button:not(.dfy-studio-button-danger) { border-color: ${settingsButtonBorder} !important; }`
      }
      const settingsButtonText = color('settingsButtonText')
      if (settingsButtonText) {
        css += `\nbody .dfy-studio-button:not(.dfy-studio-button-danger) { color: ${settingsButtonText} !important; }`
      }

      const changedFilesFill = color('changedFilesFill')
      const changedFilesOpacity = settings.changedFilesOpacity
      if (changedFilesFill || changedFilesOpacity < 100) {
        const fill = changedFilesFill || 'var(--dsw-alias-card-fill)'
        const hover = changedFilesFill || 'var(--dsw-alias-card-fill-hover)'
        const body = changedFilesFill || 'var(--dsw-alias-bg-layer-1)'
        css += `
body [data-changed-files] {
  --changes-fill: color-mix(in srgb, ${fill} ${changedFilesOpacity}%, transparent) !important;
  --changes-hover: color-mix(in srgb, ${hover} ${changedFilesOpacity}%, transparent) !important;
  background-color: color-mix(in srgb, ${body} ${changedFilesOpacity}%, transparent) !important;
}
`
      }
      const changedFilesBorder = color('changedFilesBorder')
      if (changedFilesBorder) {
        css += `\nbody [data-changed-files] { border-color: ${changedFilesBorder} !important; }`
      }

      const composerPlusBase = "body [data-composer-card] button[class*='add'], body [data-composer-card] button:has(> svg[data-icon='dsw-icon-plus-outline-medium'])"
      const composerPlusHover = "body [data-composer-card] button[class*='add']:hover:not(:disabled), body [data-composer-card] button[class*='add']:active:not(:disabled)"
      const composerPlusBg = color('composerPlusBg')
      const composerPlusBgOpacity = settings.composerPlusBgOpacity
      const composerPlusBgBlur = settings.composerPlusBgBlur
      if (composerPlusBg || composerPlusBgOpacity < 100) {
        const paint = (base, opacity) => (opacity >= 100
          ? base
          : `color-mix(in srgb, ${base} ${opacity}%, transparent)`)
        if (composerPlusBg) {
          const background = paint(composerPlusBg, composerPlusBgOpacity)
          css += `\n${composerPlusBase}, ${composerPlusHover} { background-color: ${background} !important; }`
        } else {
          const background = paint('var(--dsw-specific-selector, #353638)', composerPlusBgOpacity)
          const hoverBackground = paint('var(--dsw-alias-interactive-bg-hover-solid, var(--dsw-specific-selector, #353638))', composerPlusBgOpacity)
          css += `\n${composerPlusBase} { background-color: ${background} !important; }`
          css += `\n${composerPlusHover} { background-color: ${hoverBackground} !important; }`
        }
      }
      if (composerPlusBgBlur > 0) {
        css += `\n${composerPlusBase}, ${composerPlusHover} { -webkit-backdrop-filter: blur(${composerPlusBgBlur}px); backdrop-filter: blur(${composerPlusBgBlur}px); }`
      }
      const composerPlusIcon = color('composerPlusIcon')
      const composerPlusIconOpacity = settings.composerPlusIconOpacity
      if (composerPlusIcon || composerPlusIconOpacity < 100) {
        const paint = (base, opacity) => (opacity >= 100
          ? base
          : `color-mix(in srgb, ${base} ${opacity}%, transparent)`)
        const iconBase = composerPlusIcon || 'var(--dsw-alias-label-primary, currentColor)'
        const icon = paint(iconBase, composerPlusIconOpacity)
        css += `\n${composerPlusBase}, ${composerPlusHover} { color: ${icon} !important; }`
      }

      const utilityColors = [
        {
          color: color('sidebarToggleColor'),
          selector: '[data-sidebar-toggle], [data-sidebar-opener], [data-sidebar-right-toggle], [data-sidebar-right-expand]',
        },
        {
          color: color('sessionPanelToggleColor'),
          selector: '[data-session-panel-toggle]',
        },
        {
          color: color('headerMoreColor'),
          selector: '[data-context-menu-trigger][aria-label="更多操作"], [data-context-menu-trigger][aria-label="More actions"]',
        },
        {
          color: color('sidebarMoreColor'),
          selector: '[class*="panelRow"][aria-label="更多"], [class*="panelRow"][aria-label="More"]',
        },
      ]
      for (const item of utilityColors) {
        if (item.color) {
          css += `\nbody ${item.selector} { color: ${item.color} !important; }`
        }
      }
      const statsTextColor = color('statsTextColor')
      if (statsTextColor) {
        css += `\nbody [data-composer-stat] [class*="label"] { color: ${statsTextColor} !important; }`
      }
      const contextMeterColor = color('contextMeterColor')
      if (contextMeterColor) {
        css += `\nbody button[aria-label^="上下文已用"] > span, body button[aria-label$="of context used"] > span { color: ${contextMeterColor} !important; }`
      }
      const viewTabsColor = color('viewTabsColor')
      if (viewTabsColor) {
        css += `\nbody [data-conversation-tabs] button[role="tab"], body button[aria-label="更多会话视图"], body button[aria-label="More conversation views"] { color: ${viewTabsColor} !important; }`
      }
      const sentMessageTimeColor = color('sentMessageTimeColor')
      if (sentMessageTimeColor) {
        css += `\nbody [data-clock="start"] [class*="timeStart"], body [data-clock="start"] [class*="timeEnd"] { color: ${sentMessageTimeColor} !important; }`
      }
      const sentMessageActionColor = color('sentMessageActionColor')
      if (sentMessageActionColor) {
        css += `\nbody [data-clock="start"] button[class*="action"] { color: ${sentMessageActionColor} !important; }`
      }
      const environmentTitleColor = color('environmentTitleColor')
      if (environmentTitleColor) {
        css += `\nbody [data-session-panel-section="environment"] [data-section-collapse] [class*="title"] { color: ${environmentTitleColor} !important; }`
      }
      const backgroundJobsTitleColor = color('backgroundJobsTitleColor')
      if (backgroundJobsTitleColor) {
        css += `\nbody [data-session-panel-section="background-jobs"] [data-section-collapse] [class*="title"] { color: ${backgroundJobsTitleColor} !important; }`
      }
      const environmentFileIconColor = color('environmentFileIconColor')
      if (environmentFileIconColor) {
        css += `\nbody [data-session-panel-section] [data-activity-row] [data-activity-status-slot], body [data-session-panel-section] [data-activity-row] [data-activity-status-slot] *, body [data-session-panel-section] [data-row-part="icon"], body [data-session-panel-section] [data-row-part="icon"] * { color: ${environmentFileIconColor} !important; }`
      }
      const environmentFileTimeColor = color('environmentFileTimeColor')
      if (environmentFileTimeColor) {
        css += `\nbody [data-session-panel-section] [data-activity-time] { color: ${environmentFileTimeColor} !important; }`
      }
      const globalBlockBgColor = isHexColor(settings.globalBlockBgColor) ? settings.globalBlockBgColor : ''
      const sidebarSessionTextColor = color('sidebarSessionTextColor')
      if (sidebarSessionTextColor) {
        css += `\nbody [data-row-key^="session:"] [class*="title"] { color: ${sidebarSessionTextColor} !important; }`
      }
      const sidebarSessionHoverBgColor = color('sidebarSessionHoverBgColor') || globalBlockBgColor
      if (sidebarSessionHoverBgColor) {
        css += `\nbody [data-row-key^="session:"]:hover, body [data-row-key^="session:"][aria-selected="true"] { background-color: ${sidebarSessionHoverBgColor} !important; }`
      }
      const environmentTextColor = color('environmentTextColor')
      if (environmentTextColor) {
        css += `\nbody [data-session-panel] [data-row-part="content"], body [data-session-panel] [data-row-part="detail"] { color: ${environmentTextColor} !important; }`
      }
      const environmentRowHoverBgColor = color('environmentRowHoverBgColor') || globalBlockBgColor
      if (environmentRowHoverBgColor) {
        css += `\nbody [data-session-panel] { --dsw-alias-interactive-bg-hover: ${environmentRowHoverBgColor} !important; }`
      }
      const conversationTextColor = color('conversationTextColor')
      if (conversationTextColor) {
        css += `\nbody [data-chat-flow] {
  --dsw-alias-label-primary: ${conversationTextColor} !important;
  --dsw-alias-label-primary-dimmed: color-mix(in srgb, ${conversationTextColor} 90%, transparent) !important;
  --dsw-alias-label-secondary: color-mix(in srgb, ${conversationTextColor} 82%, transparent) !important;
  --dsw-alias-label-tertiary: color-mix(in srgb, ${conversationTextColor} 68%, transparent) !important;
  --dsw-alias-label-caption: color-mix(in srgb, ${conversationTextColor} 58%, transparent) !important;
}`
      }
      const conversationBlockBgColor = color('conversationBlockBgColor') || globalBlockBgColor
      if (conversationBlockBgColor) {
        css += `\nbody [data-message-bubble] { background-color: color-mix(in srgb, ${conversationBlockBgColor} var(--dfy-user-bubble-opacity, 100%), transparent) !important; }`
      }
      const inlineCodeBgColor = color('inlineCodeBgColor') || 'var(--dsw-alias-state-business-primary)'
      css += `\nbody { --dfy-inline-code-bg: ${inlineCodeBgColor} !important; --dsw-alias-markdown-inline-code: var(--dfy-inline-code-bg) !important; }`
      if (settings.inlineCodeInvert !== false) {
        css += '\nbody [class*="markdown"] :not(pre) > code { color: rgb(from var(--dfy-inline-code-bg) calc(255 - r) calc(255 - g) calc(255 - b)) !important; }'
      } else {
        const inlineCodeTextColor = color('inlineCodeTextColor')
        if (inlineCodeTextColor) {
          css += `\nbody [class*="markdown"] :not(pre) > code { color: ${inlineCodeTextColor} !important; }`
        }
      }
      const codeBlockBgColor = color('codeBlockBgColor')
      if (codeBlockBgColor) {
        css += `\nbody { --dsw-alias-markdown-code-block: ${codeBlockBgColor} !important; }`
      }
      const tooltipBgColor = color('tooltipBgColor')
      if (tooltipBgColor) {
        css += `\nbody { --dsw-alias-tooltip-bg: ${tooltipBgColor} !important; }`
      }
      const tooltipTextColor = color('tooltipTextColor')
      if (tooltipTextColor) {
        css += `\nbody { --dsw-alias-tooltip-label: ${tooltipTextColor} !important; }`
      }

      const composerBorderColor = isHexColor(settings.composerBorderColor)
        ? settings.composerBorderColor
        : '#deba75'
      const composerBorderOpacity = settings.composerBorderOpacity
      const composerBorder = composerBorderOpacity <= 0
        ? 'transparent'
        : `color-mix(in srgb, ${composerBorderColor} ${composerBorderOpacity}%, transparent)`
      css += `\nbody [data-composer-card] { border: 1px solid ${composerBorder} !important; }`
      return css
    }

    const BUILTIN_ASSET_SEED_VERSION = 6
    const BUILTIN_ASSET_REFRESH_SIZES = { 'settings-background.webp': 338144 }

    async function seedBuiltinThemeAssets() {
      if (state.assetSeedVersion >= BUILTIN_ASSET_SEED_VERSION) return false
      let complete = true
      let changed = false
      for (const [themeKey, source] of Object.entries(BUILTIN_THEME_PACK.themes || {})) {
        const assets = source.assets && typeof source.assets === 'object' ? source.assets : {}
        for (const [assetKey, sourceName] of Object.entries(assets)) {
          if (!ASSET_KEYS.includes(assetKey)) continue
          const dbKey = assetDbKey(themeKey, assetKey)
          try {
            const existing = await dbGet(dbKey)
            const refreshSize = BUILTIN_ASSET_REFRESH_SIZES[sourceName]
            const refreshExisting = existing && existing.blob instanceof Blob && refreshSize !== undefined
              && (existing.name === sourceName || existing.blob.size === refreshSize)
            if (existing && existing.blob instanceof Blob && !refreshExisting) continue
            const reference = BUILTIN_ASSET_URLS[sourceName]
            if (!reference) continue
            const response = await fetch(new URL(reference, document.baseURI).href)
            if (!response.ok) throw new Error(`HTTP ${response.status}`)
            const blob = await response.blob()
            await dbPut(dbKey, {
              blob,
              name: sourceName.split('/').pop() || assetKey,
              type: blob.type || '',
            })
            changed = true
          } catch (error) {
            complete = false
            console.warn('[dafeiyu-studio] could not seed built-in asset', themeKey, assetKey, error)
          }
        }
      }
      if (complete) {
        state.assetSeedVersion = BUILTIN_ASSET_SEED_VERSION
        saveThemeStore()
      }
      return changed
    }

    async function seedAiThemeAssets() {
      for (const [themeKey, assetMap] of Object.entries(AI_THEME_ASSET_URLS || {})) {
        if ((state.hiddenAiThemes || []).includes(themeKey)) continue
        for (const [assetKey, reference] of Object.entries(assetMap || {})) {
          try {
            const existing = await dbGet(assetDbKey(themeKey, assetKey))
            if (existing && existing.blob instanceof Blob && existing.aiSourceUrl === reference) continue
            const response = await fetch(new URL(reference, document.baseURI).href)
            if (!response.ok) throw new Error(`HTTP ${response.status}`)
            const blob = await response.blob()
            await dbPut(assetDbKey(themeKey, assetKey), {
              blob,
              name: String(reference).split('/').pop() || assetKey,
              type: blob.type || '',
              aiSourceUrl: reference,
            })
          } catch (error) {
            console.warn('[dafeiyu-studio] could not seed AI theme asset', themeKey, assetKey, error)
          }
        }
      }
    }

    async function selectTheme(themeKey) {
      if (typeof themeKey !== 'string' || !state.themes[themeKey] || state.activeThemeKey === themeKey) return false
      if (state.activeThemeKey) {
        state.presets = { ...state.presets, [state.activeThemeKey]: state.settings }
      }
      let preset = state.presets[themeKey]
      if (!preset) {
        const seeded = BUILTIN_THEME_PACK.workshopPresets && BUILTIN_THEME_PACK.workshopPresets[themeKey]
        preset = normalizeSettings(seeded || DEFAULT_SETTINGS)
        state.presets = { ...state.presets, [themeKey]: preset }
      }
      state.activeThemeKey = themeKey
      state.settings = preset
      savePresetStore()
      saveThemeStore()
      releaseAssets()
      assetsLoadedForTheme = null
      refreshThemeCssResolution()
      notify()
      const requested = themeKey
      await loadAssetsForTheme(requested)
      if (state.activeThemeKey === requested) {
        assetsLoadedForTheme = requested
        refreshThemeCssResolution()
        notify()
      }
      return true
    }

    async function copyThemeAssets(sourceKey, targetKey) {
      for (const assetKey of ASSET_KEYS) {
        try {
          const record = await dbGet(assetDbKey(sourceKey, assetKey))
          if (!record || !(record.blob instanceof Blob)) continue
          await dbPut(assetDbKey(targetKey, assetKey), {
            blob: record.blob,
            name: record.name || '',
            type: record.type || record.blob.type || '',
          })
        } catch (error) {
          console.warn('[dafeiyu-studio] could not copy theme asset', assetKey, error)
        }
      }
    }

    async function createCustomTheme(rawName) {
      const name = typeof rawName === 'string' ? rawName.trim() : ''
      if (!name) throw new Error('theme-name-required')
      if (LEGACY_THEME_ALIASES[name] || state.themes[name]) throw new Error('theme-name-exists')
      const sourceKey = state.activeThemeKey
      const sourceTheme = activeThemeRecord()
      if (!sourceKey || !sourceTheme) throw new Error('theme-source-missing')
      await copyThemeAssets(sourceKey, name)
      const newTheme = normalizeThemeRecord(name, {
        ...sourceTheme,
        name,
        builtIn: false,
        aiPreset: false,
        aiId: '',
      })
      const newPreset = normalizeSettings(state.settings)
      state.themes = { ...state.themes, [name]: newTheme }
      state.presets = { ...state.presets, [name]: newPreset }
      saveThemeStore()
      savePresetStore()
      await selectTheme(name)
      return name
    }

    async function deleteCustomTheme(themeKey) {
      const theme = state.themes[themeKey]
      if (!theme) throw new Error('theme-not-found')
      if (theme.builtIn) throw new Error('theme-builtin')
      if (theme.aiPreset) {
        state.hiddenAiThemes = [...new Set([...(state.hiddenAiThemes || []), themeKey])]
      }
      if (state.activeThemeKey === themeKey) {
        await selectTheme(DEFAULT_THEME_KEY)
      }
      const nextThemes = { ...state.themes }
      delete nextThemes[themeKey]
      const nextPresets = { ...state.presets }
      delete nextPresets[themeKey]
      state.themes = nextThemes
      state.presets = nextPresets
      saveThemeStore()
      savePresetStore()
      for (const assetKey of ASSET_KEYS) {
        try {
          await dbDelete(assetDbKey(themeKey, assetKey))
        } catch (error) {
          console.warn('[dafeiyu-studio] could not remove theme asset', assetKey, error)
        }
      }
      notify()
      return true
    }

    function startThemeRuntime() {
      if (!state.themes[state.activeThemeKey]) state.activeThemeKey = DEFAULT_THEME_KEY
      if (!state.presets[state.activeThemeKey]) {
        const seeded = BUILTIN_THEME_PACK.workshopPresets && BUILTIN_THEME_PACK.workshopPresets[state.activeThemeKey]
        state.presets = { ...state.presets, [state.activeThemeKey]: normalizeSettings(seeded || DEFAULT_SETTINGS) }
        state.settings = state.presets[state.activeThemeKey]
      }
      savePresetStore()
      saveThemeStore()
      refreshThemeCssResolution()
      const requested = state.activeThemeKey
      void (async () => {
        const refreshedBuiltInAssets = await seedBuiltinThemeAssets()
        await seedAiThemeAssets()
        if (refreshedBuiltInAssets) assetsLoadedForTheme = null
        if (assetsLoadedForTheme !== state.activeThemeKey) await loadAssetsForTheme(state.activeThemeKey)
        if (state.activeThemeKey === requested) assetsLoadedForTheme = requested
        refreshThemeCssResolution()
        notify()
      })().catch((error) => {
        console.warn('[dafeiyu-studio] could not initialize theme assets', error)
      })
      return () => {}
    }

    // ---------------------------------------------------------------------
    // Runtime styling and the thinking-status renderer
    // ---------------------------------------------------------------------

    let runtimeActive = false
    let runtimeStyle = null
    let runtimeObserver = null
    let runtimeHeadObserver = null
    let chromeObserver = null
    let chromeScanScheduled = false
    let chromeScanTimer = null
    let scanScheduled = false
    let adjustButton = null
    let adjustHoverTarget = null
    let adjustHideTimer = null
    let dynamicBackdropVideo = null
    let dynamicBackdropImage = null
    let dynamicBackdropAudioBlocked = false
    const runningControllers = new Map()
    let lastPhrase = null

    const STATUS_CSS = `
[data-chat-running] [class*="runningContent"] {
  height: auto;
  min-height: calc(28px + var(--dsh-content-font-delta, 0px));
  max-width: 100%;
}
[data-chat-running][data-dfy-running-ready] [class*="runningText"] {
  display: none !important;
}
[data-chat-running][data-dfy-running-ready] [class*="runningText"]::before,
[data-chat-running][data-dfy-running-ready] [class*="runningText"]::after {
  content: none !important;
  display: none !important;
}
[data-chat-running][data-dfy-running-icon] [class*="runningIcon"] {
  display: none !important;
}
[data-dfy-running-custom] {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  max-width: 100%;
  color: inherit;
  font: inherit;
  -webkit-user-select: none;
  user-select: none;
}
.dfy-theme-status-avatar {
  position: relative;
  display: inline-flex;
  flex: none;
  width: var(--dfy-status-icon-height, 40px);
  height: var(--dfy-status-icon-height, 40px);
  box-sizing: border-box;
  border-radius: var(--dfy-status-avatar-radius, 50%);
  overflow: visible;
}
.dfy-theme-status-avatar.is-circle {
  --dfy-status-avatar-radius: 50%;
}
.dfy-theme-status-avatar.is-square {
  --dfy-status-avatar-radius: 18%;
}
.dfy-theme-status-avatar > img {
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  object-fit: cover;
  border-radius: var(--dfy-status-avatar-radius, 50%);
}
.dfy-theme-status-avatar.is-square > img {
  object-fit: contain;
}
.dfy-theme-status-avatar.has-frame:not(.has-custom-frame)::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;
  background: var(--dfy-status-frame-image, none) center / contain no-repeat;
  filter: drop-shadow(0 1px 2px rgba(3, 15, 27, 0.4));
  pointer-events: none;
}
.dfy-theme-status-avatar > .dfy-theme-status-avatar-frame {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: block;
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
  pointer-events: none;
}
[data-dfy-running-custom] > [data-dfy-running-text] {
  min-width: 0;
  color: inherit;
  font: inherit;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
`

    const NAMEPLATE_CSS = `
/* The host's brand row gives its name area the remaining width after the logo.
   Use that width for both text and nameplate styles, with a setting-driven
   alignment. The nameplate is a compact slot wrapper rather than a full bar. */
[class*="brandIdentity"]:has(.dfy-theme-brand-name) {
  flex: 1 1 auto !important;
  min-width: 0 !important;
  height: auto !important;
}
[class*="brandName"]:has(.dfy-theme-brand-name) {
  flex: 1 1 auto !important;
  min-width: 0 !important;
  height: auto !important;
  justify-content: var(--dfy-brand-align, center) !important;
}
[class*="brandName"]:has(.dfy-theme-brand-name[data-badge]) {
  justify-content: var(--dfy-badge-align, center) !important;
}
.dfy-theme-brand-name {
  font-family: var(--dfy-brand-font, inherit) !important;
}
[class*="brandIdentity"] .dfy-theme-brand-mark {
  height: var(--dfy-brand-logo-size, 40px) !important;
  width: var(--dfy-brand-logo-size, 40px) !important;
  max-width: none !important;
  max-height: none !important;
  object-fit: contain !important;
}
[class*="brandIdentity"]:has(.dfy-theme-brand-mark) {
  height: auto !important;
  min-height: var(--dfy-brand-logo-size, 40px) !important;
}
[class*="logoRow"]:has(.dfy-theme-brand-mark) {
  height: auto !important;
  min-height: 60px !important;
}
/* Brand avatar: optional shape, avatar frame, bow, and custom frame overlay. */
.dfy-theme-logo-frame {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--dfy-brand-logo-size, 40px);
  height: var(--dfy-brand-logo-size, 40px);
  box-sizing: border-box;
  border-radius: var(--dfy-logo-radius, 50%);
}
.dfy-theme-logo-frame > .dfy-theme-brand-mark {
  display: block;
  width: 100% !important;
  height: 100% !important;
  min-width: 0 !important;
  min-height: 0 !important;
  max-width: none !important;
  max-height: none !important;
  object-fit: cover !important;
  border-radius: var(--dfy-logo-radius, 50%);
}
.dfy-theme-logo-frame.is-circle > .dfy-theme-brand-mark {
  object-fit: cover !important;
}
.dfy-theme-logo-frame.is-square > .dfy-theme-brand-mark {
  object-fit: contain !important;
}
.dfy-theme-logo-frame.has-frame:not(.has-custom-frame)::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;
  padding: calc(var(--dfy-brand-logo-size, 40px) * 0.075);
  box-sizing: border-box;
  border-radius: var(--dfy-logo-radius, 50%);
  background: linear-gradient(135deg, var(--dfy-logo-frame-lightest, #fff5c8) 0%, var(--dfy-logo-frame-light, #f4d58b) 25%, var(--dfy-logo-frame-base, #d9b877) 50%, var(--dfy-logo-frame-dark, #8b5e24) 78%, var(--dfy-logo-frame-light, #f4d58b) 100%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  filter: drop-shadow(0 0 1px rgba(49, 30, 8, 0.95)) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.35));
  pointer-events: none;
}
.dfy-theme-logo-frame > .dfy-theme-logo-frame-image {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: block;
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
  pointer-events: none;
}
.dfy-theme-logo-frame::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -16%;
  width: 58%;
  aspect-ratio: 200 / 128;
  transform: translateX(-50%);
  background: var(--dfy-logo-bow-image, none) center / contain no-repeat;
  filter: drop-shadow(0 2px 2px rgba(52, 31, 8, 0.55));
  pointer-events: none;
  z-index: 3;
}
.dfy-theme-logo-frame.no-bow::after {
  content: none;
}
[class*="brand"]:has(.dfy-theme-logo-frame) {
  overflow: visible !important;
}
.dfy-studio-logo-preview {
  --dfy-brand-logo-size: 82px;
}
.dfy-studio-status-preview {
  --dfy-status-icon-height: 72px;
}
/* Compact plaque: the direct slot wrapper owns the carved frame/fill and the
   inner base badge becomes transparent text. Rails stop at the crescent sides. */
[class*="brandName"] > :has(> .dfy-theme-brand-name[data-badge]) {
  position: relative !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  flex: 0 1 auto !important;
  width: var(--dfy-badge-width, auto) !important;
  max-width: 100% !important;
  min-width: 0 !important;
  height: 36px !important;
  padding: 0 20px !important;
  box-sizing: border-box !important;
  overflow: visible !important;
  border: 0 !important;
  border-radius: 18px !important;
  background-color: color-mix(in srgb, var(--dfy-badge-color, var(--dsw-alias-label-primary)) var(--dfy-badge-opacity, 0%), transparent) !important;
  background-image:
    linear-gradient(var(--dfy-badge-border-color, #deba75), var(--dfy-badge-border-color, #deba75)),
    linear-gradient(var(--dfy-badge-border-color, #deba75), var(--dfy-badge-border-color, #deba75)) !important;
  background-size: calc(100% - 36px) 1px, calc(100% - 36px) 1px !important;
  background-position: 18px 0, 18px 100% !important;
  background-repeat: no-repeat !important;
  color: var(--dfy-badge-text, var(--dfy-global-font-color, var(--dsw-alias-label-primary-inverted))) !important;
  isolation: isolate;
}
[class*="brandName"] > :has(> .dfy-theme-brand-name[data-badge]) > .dfy-theme-brand-name[data-badge] {
  position: relative;
  z-index: 1;
  display: block !important;
  flex: none !important;
  width: auto !important;
  max-width: 100% !important;
  min-width: 0 !important;
  height: auto !important;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  color: inherit !important;
  font-size: 18px !important;
  font-weight: 600 !important;
  line-height: 22px !important;
  letter-spacing: 0 !important;
  text-align: center !important;
  text-align-last: auto !important;
  text-transform: none !important;
  white-space: nowrap !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
}
/* Carved crescent sides; the top/bottom frame rails remain on the plate. */
[class*="brandName"] > :has(> .dfy-theme-brand-name[data-badge])::before,
[class*="brandName"] > :has(> .dfy-theme-brand-name[data-badge])::after {
  content: "";
  position: absolute;
  top: 0;
  width: 18px;
  height: 36px;
  pointer-events: none;
  z-index: 0;
  background-image: var(--dfy-badge-crescent, none) !important;
  background-position: center !important;
  background-size: 100% 100% !important;
  background-repeat: no-repeat !important;
  transform-origin: center;
}
[class*="brandName"] > :has(> .dfy-theme-brand-name[data-badge])::before {
  left: 0;
}
[class*="brandName"] > :has(> .dfy-theme-brand-name[data-badge])::after {
  right: 0;
  transform: scaleX(-1);
}
`


    const CHROME_CSS = `
/* User account avatar frame and username nameplate (Native account launcher). */
.dfy-user-avatar-img {
  position: relative;
  display: inline-flex !important;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: var(--dfy-user-avatar-radius, 50%);
  overflow: visible !important;
}
.dfy-user-avatar-img > img {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: var(--dfy-user-avatar-radius, 50%);
  object-fit: cover;
}
.dfy-user-avatar-img.is-square {
  --dfy-user-avatar-radius: 18%;
}
.dfy-user-avatar-img.is-square > img {
  object-fit: contain;
}
.dfy-user-avatar-img.has-frame:not(.has-custom-frame)::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;
  padding: 2px;
  box-sizing: border-box;
  border-radius: var(--dfy-user-avatar-radius, 50%);
  background: linear-gradient(135deg,
    color-mix(in srgb, var(--dfy-user-avatar-frame-color, #d9b877) 45%, white) 0%,
    var(--dfy-user-avatar-frame-color, #d9b877) 50%,
    color-mix(in srgb, var(--dfy-user-avatar-frame-color, #d9b877) 45%, black) 100%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  filter: drop-shadow(0 0 1px rgba(49, 30, 8, 0.95)) drop-shadow(0 1px 3px rgba(0, 0, 0, 0.35));
  pointer-events: none;
}
.dfy-user-avatar-img.has-frame.has-custom-frame::after {
  content: '';
  position: absolute;
  inset: -8%;
  z-index: 2;
  background: var(--dfy-user-avatar-frame-image, none) center / contain no-repeat;
  pointer-events: none;
}
.dfy-user-avatar-name {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: "DFY User Name Font", var(--dsw-font-family, sans-serif) !important;
}
.dfy-user-avatar-name.dfy-user-nameplate {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  height: 28px !important;
  padding: 0 14px !important;
  box-sizing: border-box !important;
  border-radius: 14px !important;
  background-color: color-mix(in srgb, var(--dfy-user-nameplate-bg, var(--dsw-specific-menu)) var(--dfy-user-nameplate-opacity, 0%), transparent) !important;
  background-image:
    linear-gradient(var(--dfy-user-nameplate-border, #deba75), var(--dfy-user-nameplate-border, #deba75)),
    linear-gradient(var(--dfy-user-nameplate-border, #deba75), var(--dfy-user-nameplate-border, #deba75)) !important;
  background-size: calc(100% - 28px) 1px, calc(100% - 28px) 1px !important;
  background-position: 14px 0, 14px 100% !important;
  background-repeat: no-repeat !important;
  color: var(--dfy-user-nameplate-text, var(--dfy-global-font-color, currentColor)) !important;
  line-height: 20px !important;
}
.dfy-user-avatar-name.dfy-user-nameplate.has-nameplate-image {
  background-color: transparent !important;
  background-image: var(--dfy-user-nameplate-image) !important;
  background-size: 100% 100% !important;
  background-position: center !important;
  background-repeat: no-repeat !important;
}
/* Inline suffix switch pinned below the scrollable menu rows. */
.dfy-menu-suffix-row {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 3px;
  padding: 7px 8px 3px;
  border-top: 0.5px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  user-select: none;
}
.dfy-menu-suffix-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dfy-menu-suffix-row .dfy-switch {
  transform: scale(0.94);
  transform-origin: right center;
}
/* Hovering "Edit" button used by Beautify-adjust mode. */
.dfy-adjust-button {
  position: fixed;
  z-index: 2147482400;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--dfy-gold-bright, #f0d59a) 78%, white);
  border-radius: 50%;
  background: color-mix(in srgb, var(--dfy-gold, #d9b877) 86%, #0b1c2d 14%);
  color: #fffaf0;
  font: 600 13px/1 var(--dsw-font-family, sans-serif);
  text-shadow: 0 1px 2px rgba(40, 23, 4, 0.65);
  box-shadow: 0 7px 20px rgba(0, 0, 0, 0.42), inset 0 0 0 1px rgba(255, 255, 255, 0.12);
  cursor: pointer;
  opacity: 0;
  transform: translate(var(--dfy-adjust-shift-x, 0px), var(--dfy-adjust-shift-y, 0px)) scale(0.82);
  transition: opacity 140ms ease, transform 160ms ease, filter 120ms ease;
  pointer-events: none;
}
.dfy-adjust-button.is-visible {
  opacity: 1;
  transform: translate(0, 0) scale(1);
  pointer-events: auto;
}
.dfy-adjust-button:hover {
  filter: brightness(1.14);
}
.dfy-adjust-button:focus-visible {
  outline: 2px solid #fff4d5;
  outline-offset: 2px;
}
.dfy-studio-card.dfy-studio-jump {
  animation: dfy-studio-jump 1.4s ease;
}
@keyframes dfy-studio-jump {
  0% { box-shadow: 0 0 0 0 rgba(240, 213, 154, 0); }
  25% { box-shadow: 0 0 0 2px rgba(240, 213, 154, 0.95), 0 0 26px rgba(240, 213, 154, 0.45); }
  100% { box-shadow: 0 0 0 0 rgba(240, 213, 154, 0); }
}
`

    const PAGE_CSS = `
.dfy-studio-page {
  display: grid;
  gap: 16px;
  width: 100%;
  max-width: 760px;
  padding-bottom: 24px;
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font-family: inherit;
  font-size: 13px;
  line-height: 1.5;
}
.dfy-studio-head {
  display: grid;
  gap: 4px;
}
.dfy-studio-head h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 500;
  line-height: 28px;
}
.dfy-studio-head p {
  margin: 0;
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font-size: 13px;
}
.dfy-studio-card {
  display: grid;
  gap: 0;
  min-width: 0;
  padding: 16px;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l2, rgba(158, 196, 232, 0.16)));
  border-radius: var(--dsw-radius-xl, 14px);
  background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-1, #0a1a2b));
}
.dfy-studio-card > summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0 0 12px;
  list-style: none;
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  cursor: pointer;
  user-select: none;
}
.dfy-studio-card > summary::-webkit-details-marker {
  display: none;
}
.dfy-studio-card > summary::marker {
  content: '';
}
.dfy-studio-card > summary:focus-visible {
  border-radius: 4px;
  outline: 2px solid var(--dsw-alias-state-business-primary, #7fc5ff);
  outline-offset: 3px;
}
.dfy-studio-card:not([open]) > summary {
  margin-bottom: 0;
}
.dfy-studio-card-title {
  min-width: 0;
  overflow-wrap: anywhere;
}
.dfy-studio-card-chevron {
  flex: none;
  width: 8px;
  height: 8px;
  margin-right: 3px;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  opacity: 0.72;
  transform: rotate(45deg);
  transition: transform 120ms ease;
}
.dfy-studio-card[open] > .dfy-studio-card-summary .dfy-studio-card-chevron {
  transform: rotate(225deg);
}
.dfy-studio-card-body {
  display: grid;
  gap: 0;
  min-width: 0;
}
.dfy-studio-row {
  display: grid;
  grid-template-columns: minmax(0, 150px) minmax(0, 1fr);
  align-items: start;
  gap: 16px;
  padding: 10px 0;
}
.dfy-studio-row + .dfy-studio-row {
  border-top: 0.5px solid var(--dsw-alias-border-l2, rgba(158, 196, 232, 0.16));
}
.dfy-studio-label {
  padding-top: 6px;
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font-size: 13px;
}
.dfy-studio-control {
  display: grid;
  gap: 6px;
  min-width: 0;
}
.dfy-studio-hint {
  margin: 0;
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font-size: 12px;
  line-height: 1.5;
}
.dfy-studio-credit {
  margin: 0;
  padding: 7px 9px;
  border-left: 2px solid color-mix(in srgb, var(--dfy-gold-bright, #f0d59a) 74%, transparent);
  border-radius: 4px;
  background: color-mix(in srgb, var(--dfy-gold, #d9b877) 10%, transparent);
  color: var(--dsw-alias-label-tertiary, #7e9cbd);
  font-size: 11px;
  line-height: 1.6;
}
.dfy-studio-theme-hint {
  margin-bottom: 10px;
}
.dfy-studio-theme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 8px;
}
.dfy-studio-theme-wrap {
  position: relative;
  display: grid;
  min-width: 0;
}
.dfy-studio-theme {
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  display: grid;
  align-content: center;
  gap: 4px;
  min-height: 62px;
  padding: 10px 12px;
  overflow: hidden;
  border: 0.5px solid rgba(255, 255, 255, 0.22);
  border-radius: var(--dsw-radius-lg, 12px);
  background: transparent;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  color: #fff;
  font: inherit;
  text-align: center;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.72), 0 0 8px rgba(0, 0, 0, 0.35);
  cursor: pointer;
}
.dfy-studio-theme::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.06), rgba(0, 0, 0, 0.24));
}
.dfy-studio-theme > span {
  position: relative;
  z-index: 1;
}
.dfy-studio-theme:hover:not(.is-active) {
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary, #7fc5ff) 50%, transparent);
}
.dfy-studio-theme.is-active {
  border-color: var(--dsw-alias-appearance-selected-border, var(--dsw-alias-state-business-primary, #7fc5ff));
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-appearance-selected-border, var(--dsw-alias-state-business-primary, #7fc5ff));
}
.dfy-studio-theme.is-custom {
  padding-right: 34px;
}
.dfy-studio-theme:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #7fc5ff);
  outline-offset: 2px;
}
.dfy-studio-theme-delete {
  position: absolute;
  top: 6px;
  right: 6px;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(158, 196, 232, 0.16));
  border-radius: 50%;
  background: var(--dsw-alias-bg-layer-1, #0a1a2b);
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font: inherit;
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
}
.dfy-studio-theme-delete:hover {
  border-color: var(--dsw-alias-state-error-primary, #ff8a8a);
  color: var(--dsw-alias-state-error-primary, #ff8a8a);
}
.dfy-studio-theme-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
.dfy-studio-ai-theme {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--dsw-alias-border-l2, rgba(158, 196, 232, 0.16));
}
.dfy-studio-ai-theme textarea {
  min-height: 72px;
}
.dfy-studio-ai-theme .dfy-studio-theme-actions {
  margin-top: 8px;
}
.dfy-studio-theme-dialog {
  width: min(420px, 100%);
}
.dfy-studio-button-danger {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary, #ff8a8a) 48%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #ff8a8a) 14%, transparent);
  color: var(--dsw-alias-label-primary, #eaf3ff);
}
.dfy-studio-theme-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 600;
}
.dfy-studio-theme-state {
  color: rgba(255, 255, 255, 0.82);
  font-size: 11px;
}
.dfy-studio-source {
  display: grid;
  gap: 8px;
}
.dfy-studio-source textarea {
  min-height: 190px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  line-height: 1.5;
}
.dfy-studio-editor-actions {
  display: flex;
  justify-content: flex-end;
}
.dfy-studio-check {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 28px;
  color: var(--dsw-alias-label-primary, #eaf3ff);
  cursor: pointer;
}
.dfy-studio-check input[type="checkbox"] {
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary, #7fc5ff);
  cursor: pointer;
}
.dfy-switch {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 28px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  cursor: pointer;
}
.dfy-switch:disabled {
  cursor: default;
  opacity: 0.45;
}
.dfy-switch:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #7fc5ff);
  outline-offset: 1px;
}
.dfy-switch-track {
  position: relative;
  display: block;
  width: 40px;
  height: 18px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-tertiary, #7e9cbd) 42%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-border-l3, #39546e) 70%, transparent);
  transition: background-color 120ms ease;
}
.dfy-switch[aria-checked="true"] .dfy-switch-track {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #7fc5ff) 72%, transparent);
}
.dfy-switch-knob {
  position: absolute;
  top: 50%;
  left: 2px;
  width: 14px;
  height: 14px;
  transform: translate(0, -50%);
  border-radius: 50%;
  background: #f7fbff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
  transition: transform 120ms ease;
}
.dfy-switch[aria-checked="true"] .dfy-switch-knob {
  transform: translate(22px, -50%);
}
.dfy-switch.has-knob-icon .dfy-switch-knob {
  left: 0;
  width: 24px;
  height: 24px;
  background: var(--dfy-switch-knob-icon, none) center / contain no-repeat;
  box-shadow: none;
}
.dfy-switch.has-knob-icon[aria-checked="true"] .dfy-switch-knob {
  transform: translate(16px, -50%);
}
.dfy-studio-page input[type="text"],
.dfy-studio-page textarea {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 7px 10px;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(158, 196, 232, 0.16));
  border-radius: 8px;
  background: var(--dsw-specific-input-major, var(--dsw-alias-bg-layer-1, #0a1a2b));
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font: inherit;
  line-height: 1.45;
  outline: none;
}
.dfy-studio-page textarea {
  min-height: 92px;
  resize: vertical;
}
.dfy-studio-page input[type="text"]:focus-visible,
.dfy-studio-page textarea:focus-visible {
  border-color: var(--dsw-alias-state-business-primary, #7fc5ff);
  box-shadow: 0 0 0 2px var(--dsw-alias-state-business-tertiary, rgba(61, 141, 205, 0.22));
}
.dfy-studio-range {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 28px;
}
.dfy-studio-range.is-disabled {
  opacity: 0.45;
}
.dfy-studio-range input[type="range"] {
  flex: 1;
  min-width: 0;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary, #7fc5ff);
}
.dfy-tristate {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  min-width: 0;
}
.dfy-tristate input[type="range"] {
  width: 100%;
  margin: 0;
}
.dfy-tristate-labels {
  display: flex;
  justify-content: space-between;
  gap: 8px;
}
.dfy-tristate-label {
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #7e9cbd);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
}
.dfy-tristate-label.is-active {
  color: var(--dsw-alias-state-business-primary, #7fc5ff);
  font-weight: 600;
}
.dfy-tristate-label:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #7fc5ff);
  outline-offset: 2px;
}
.dfy-studio-range output {
  flex: none;
  min-width: 48px;
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  text-align: end;
}
.dfy-studio-value {
  flex: none;
  min-width: 48px;
  padding: 2px 4px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font: inherit;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  text-align: end;
  cursor: text;
}
.dfy-studio-value:hover {
  color: var(--dsw-alias-label-primary, #eaf3ff);
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 197, 255, 0.10));
}
.dfy-studio-value:disabled,
.dfy-studio-value:disabled:hover {
  color: var(--dsw-alias-label-secondary, #a5c0df);
  background: transparent;
  cursor: default;
}
.dfy-studio-value:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #7fc5ff);
  outline-offset: 1px;
}
.dfy-studio-value-input {
  box-sizing: border-box;
  flex: none;
  width: 64px;
  padding: 2px 4px;
  border: 0.5px solid var(--dsw-alias-state-business-primary, #7fc5ff);
  border-radius: 6px;
  background: var(--dsw-specific-input-major, var(--dsw-alias-bg-layer-1, #0a1a2b));
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font: inherit;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  text-align: end;
}
.dfy-studio-value-input:focus {
  outline: none;
}
.dfy-studio-value-unit {
  flex: none;
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
.dfy-studio-color {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 28px;
}
.dfy-studio-color input[type="color"] {
  width: 44px;
  height: 30px;
  padding: 2px;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(158, 196, 232, 0.16));
  border-radius: 8px;
  background: var(--dsw-specific-input-major, var(--dsw-alias-bg-layer-1, #0a1a2b));
  cursor: pointer;
}
.dfy-studio-spectrum-trigger {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: auto;
  max-width: 100%;
  min-height: 30px;
  padding: 0 11px 0 7px;
  border: 0.5px solid var(--dsw-alias-border-l3, rgba(158, 196, 232, 0.24));
  border-radius: 999px;
  background: var(--dsw-specific-input-major, var(--dsw-alias-bg-layer-1, #0a1a2b));
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.dfy-studio-spectrum-dot {
  box-sizing: border-box;
  flex: none;
  width: 16px;
  height: 16px;
  border: 1px solid rgba(255, 255, 255, 0.34);
  border-radius: 50%;
}
.dfy-studio-spectrum-trigger:hover {
  border-color: var(--dsw-alias-state-business-primary, #7fc5ff);
}
.dfy-studio-spectrum-trigger:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #7fc5ff);
  outline-offset: 2px;
}
.dfy-studio-spectrum-trigger:disabled {
  opacity: 0.5;
  cursor: default;
}
.dfy-studio-color-dialog {
  width: min(440px, 100%);
}
.dfy-studio-spectrum-field {
  position: relative;
  width: 100%;
  height: 190px;
  box-sizing: border-box;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(158, 196, 232, 0.16));
  border-radius: 10px;
  background-image:
    linear-gradient(to top, #000, transparent),
    linear-gradient(to right, #fff, transparent);
  cursor: crosshair;
  touch-action: none;
  user-select: none;
  overflow: hidden;
}
.dfy-studio-spectrum-marker {
  position: absolute;
  width: 14px;
  height: 14px;
  box-sizing: border-box;
  border: 2px solid #fff;
  border-radius: 50%;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.7), 0 1px 4px rgba(0, 0, 0, 0.35);
  pointer-events: none;
  transform: translate(-50%, -50%);
}
.dfy-studio-hue {
  width: 100%;
  height: 18px;
  margin: 0;
  border: 0;
  border-radius: 999px;
  background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
}
.dfy-studio-hue::-webkit-slider-runnable-track {
  height: 12px;
  border-radius: 999px;
  background: transparent;
}
.dfy-studio-hue::-moz-range-track {
  height: 12px;
  border-radius: 999px;
  background: transparent;
}
.dfy-studio-hue::-webkit-slider-thumb {
  width: 14px;
  height: 14px;
  margin-top: -1px;
  border: 1px solid rgba(0, 0, 0, 0.65);
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
  appearance: none;
  -webkit-appearance: none;
}
.dfy-studio-hue::-moz-range-thumb {
  width: 14px;
  height: 14px;
  border: 1px solid rgba(0, 0, 0, 0.65);
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
}
.dfy-studio-color-preview {
  display: flex;
  align-items: center;
  gap: 10px;
}
.dfy-studio-color-preview-dot {
  display: inline-block;
  width: 28px;
  height: 28px;
  border: 1px solid rgba(255, 255, 255, 0.34);
  border-radius: 50%;
  box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.4);
}
.dfy-studio-color-preview output {
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  text-transform: uppercase;
}
.dfy-studio-dialog-palette {
  display: grid;
  gap: 6px;
}
.dfy-studio-color output {
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  text-transform: uppercase;
}
.dfy-studio-inherit-chip {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 8px;
  border: 0.5px dashed var(--dsw-alias-border-l3, rgba(158, 196, 232, 0.24));
  border-radius: 8px;
  background:
    linear-gradient(45deg, rgba(255, 255, 255, 0.06) 25%, transparent 25%, transparent 75%, rgba(255, 255, 255, 0.06) 75%) 0 0 / 8px 8px,
    linear-gradient(45deg, rgba(255, 255, 255, 0.06) 25%, transparent 25%, transparent 75%, rgba(255, 255, 255, 0.06) 75%) 4px 4px / 8px 8px,
    var(--dsw-specific-input-major, var(--dsw-alias-bg-layer-1, #0a1a2b));
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font-size: 11px;
  line-height: 1;
}
.dfy-studio-color-field {
  display: grid;
  gap: 6px;
  min-width: 0;
}
.dfy-studio-clear {
  padding: 2px 0;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-state-business-primary, #7fc5ff);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.dfy-studio-clear:hover {
  text-decoration: underline;
}
.dfy-studio-palette summary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font-size: 12px;
  cursor: pointer;
  user-select: none;
  list-style: none;
}
.dfy-studio-palette summary::-webkit-details-marker {
  display: none;
}
.dfy-studio-palette summary::marker {
  content: '';
}
.dfy-studio-palette[open] summary {
  margin-bottom: 6px;
}
.dfy-studio-quick-dot {
  box-sizing: border-box;
  flex: none;
  width: 14px;
  height: 14px;
  border: 1px solid rgba(255, 255, 255, 0.34);
  border-radius: 50%;
  box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.35);
}
.dfy-studio-palette-chevron {
  flex: none;
  width: 6px;
  height: 6px;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  opacity: 0.7;
  transform: rotate(45deg);
}
.dfy-studio-palette[open] .dfy-studio-palette-chevron {
  transform: rotate(225deg);
}
.dfy-studio-palette-body {
  display: grid;
  gap: 8px;
}
.dfy-studio-swatches {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(22px, 22px));
  gap: 5px;
  max-height: 172px;
  padding: 6px;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(158, 196, 232, 0.16));
  border-radius: 8px;
  background: var(--dsw-specific-input-major, var(--dsw-alias-bg-layer-1, #0a1a2b));
  overflow: auto;
}
.dfy-studio-swatches button {
  width: 22px;
  height: 22px;
  padding: 0;
  border: 0.5px solid rgba(255, 255, 255, 0.24);
  border-radius: 6px;
  cursor: pointer;
}
.dfy-studio-swatches button:hover {
  transform: scale(1.12);
}
.dfy-studio-subhead {
  margin: 4px 0 0;
  padding-top: 10px;
  border-top: 0.5px solid var(--dsw-alias-border-l2, rgba(158, 196, 232, 0.16));
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font-size: 13px;
  font-weight: 500;
}
.dfy-studio-subhead:first-of-type {
  border-top: 0;
  padding-top: 0;
}
.dfy-studio-batch {
  display: grid;
  gap: 8px;
  padding: 10px 12px;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(158, 196, 232, 0.16));
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-bg-module-platform, #0b1c2f) 35%, transparent);
}
.dfy-studio-batch-targets {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 6px 12px;
}
.dfy-studio-batch-target {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font-size: 12px;
  cursor: pointer;
}
.dfy-studio-batch-target input {
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary, #7fc5ff);
}
.dfy-studio-batch-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  font-size: 12px;
}
.dfy-studio-batch-link {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-state-business-primary, #7fc5ff);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.dfy-studio-batch-link:hover {
  text-decoration: underline;
}
.dfy-studio-batch-count {
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font-variant-numeric: tabular-nums;
}
.dfy-studio-batch-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.dfy-studio-segment {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 3px;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(158, 196, 232, 0.16));
  border-radius: 9px;
  background: var(--dsw-specific-input-major, var(--dsw-alias-bg-layer-1, #0a1a2b));
}
.dfy-studio-segment-button {
  min-height: 26px;
  padding: 3px 10px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.dfy-studio-segment-button:hover {
  color: var(--dsw-alias-label-primary, #eaf3ff);
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 197, 255, 0.10));
}
.dfy-studio-segment-button.is-active {
  background: var(--dsw-alias-state-business-primary, #7fc5ff);
  color: var(--dsw-alias-label-primary-inverted, #071322);
}
.dfy-studio-segment-button:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #7fc5ff);
  outline-offset: 1px;
}
.dfy-studio-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 30px;
  padding: 0 12px;
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-business-primary, #7fc5ff) 38%, transparent);
  border-radius: 8px;
  background: var(--dsw-alias-bg-module-platform, var(--dsw-alias-bg-layer-2, #0d2136));
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #7fc5ff) 20%, transparent);
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}
.dfy-studio-button:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary, #7fc5ff) 55%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #7fc5ff) 30%, transparent);
}
.dfy-studio-button.dfy-studio-button-danger {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary, #ff8a8a) 48%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #ff8a8a) 14%, transparent);
}
.dfy-studio-button.dfy-studio-button-danger:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary, #ff8a8a) 64%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #ff8a8a) 22%, transparent);
}
.dfy-studio-button:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #7fc5ff);
  outline-offset: 1px;
}
.dfy-studio-button:disabled {
  cursor: default;
  opacity: 0.5;
}
.dfy-studio-asset {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-width: 0;
}
.dfy-studio-preview-frame {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  min-width: 96px;
  min-height: 64px;
  max-width: 220px;
  padding: 6px;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(158, 196, 232, 0.16));
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2, #0d2136);
}
.dfy-studio-icon-preview {
  display: block;
  width: auto;
  max-width: 160px;
  max-height: 92px;
  object-fit: contain;
}
.dfy-studio-bg-preview {
  display: block;
  width: 190px;
  max-width: 100%;
  height: 82px;
  object-fit: cover;
  border-radius: 6px;
}
.dfy-crop-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(2, 8, 16, 0.78);
  backdrop-filter: blur(3px);
}
.dfy-crop-panel {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: min(840px, 100%);
  max-height: calc(100vh - 48px);
  padding: 18px;
  overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(158, 196, 232, 0.16));
  border-radius: 14px;
  background: var(--dsw-alias-bg-layer-1, #0b1c2d);
  color: var(--dsw-alias-label-primary, #eaf3ff);
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.48);
}
.dfy-crop-head {
  display: grid;
  gap: 4px;
}
.dfy-crop-head h3 {
  margin: 0;
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}
.dfy-crop-head p {
  margin: 0;
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font-size: 12px;
  line-height: 18px;
}
.dfy-crop-stage {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  justify-content: center;
  min-height: 0;
  overflow: hidden;
}
.dfy-crop-canvas {
  position: relative;
  display: inline-block;
  max-width: 100%;
  max-height: 58vh;
  overflow: hidden;
  line-height: 0;
  border-radius: 6px;
  background: #02060d;
  touch-action: none;
  user-select: none;
}
.dfy-crop-canvas > img {
  display: block;
  width: auto;
  height: auto;
  max-width: min(760px, 78vw);
  max-height: 58vh;
  pointer-events: none;
  user-select: none;
}
.dfy-crop-selection {
  position: absolute;
  box-sizing: border-box;
  border: 2px solid #f3d48d;
  border-radius: 2px;
  box-shadow: 0 0 0 9999px rgba(2, 8, 16, 0.62);
  cursor: grab;
  touch-action: none;
}
.dfy-crop-selection:active {
  cursor: grabbing;
}
.dfy-crop-zoom {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font-size: 12px;
}
.dfy-crop-zoom > input {
  flex: 1;
  min-width: 0;
  accent-color: var(--dsw-alias-state-business-primary, #7fc5ff);
}
.dfy-crop-zoom > output {
  flex: none;
  min-width: 44px;
  text-align: end;
  font-variant-numeric: tabular-nums;
}
.dfy-crop-warning {
  margin: 0;
  color: var(--dsw-alias-state-warning-primary, #e8c879);
  font-size: 12px;
  line-height: 18px;
}
.dfy-crop-error {
  margin: 0;
  color: var(--dsw-alias-state-error-primary, #ff9b9b);
  font-size: 12px;
  line-height: 18px;
}
.dfy-crop-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}
.dfy-studio-asset-none {
  color: var(--dsw-alias-label-tertiary, #7e9cbd);
  font-size: 12px;
  white-space: nowrap;
}
.dfy-studio-font-preview {
  display: inline-block;
  max-width: 190px;
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font-size: 26px;
  line-height: 1.2;
  white-space: nowrap;
}
.dfy-studio-asset-body {
  display: grid;
  gap: 6px;
  min-width: 0;
}
.dfy-studio-asset-name {
  max-width: 100%;
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font-size: 12px;
  overflow-wrap: anywhere;
}
.dfy-studio-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.dfy-studio-error {
  padding: 10px 12px;
  border: 0.5px solid var(--dsw-alias-state-error-primary, #ff8a8a);
  border-radius: 10px;
  background: var(--dsw-alias-state-error-tertiary, rgba(255, 138, 138, 0.10));
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font-size: 12px;
  overflow-wrap: anywhere;
}
.dfy-studio-warning {
  padding: 10px 12px;
  border: 0.5px solid var(--dsw-alias-state-warn-primary, #d6a54a);
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #d6a54a) 12%, transparent);
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.dfy-studio-footer {
  display: grid;
  gap: 2px;
  color: var(--dsw-alias-label-tertiary, #7e9cbd);
  font-size: 12px;
  line-height: 1.5;
}
@media (max-width: 640px) {
  .dfy-studio-row {
    grid-template-columns: 1fr;
    gap: 4px;
  }
  .dfy-studio-label {
    padding-top: 0;
  }
  .dfy-studio-asset {
    flex-wrap: wrap;
  }
}
`

    function buildRuntimeCss() {
      const settings = state.settings
      let css = PAGE_CSS
      if (customThemeCssResolved) css += `\n${customThemeCssResolved}`
      css += `\n[class*="markdown"] :not(pre) > code[data-dfy-adjust] { margin-top: 24px !important; }\n[class*="md-code-block"][data-dfy-adjust] { margin-top: 22px !important; }`
      const borderCss = borderOverrideCss()
      if (borderCss) css += `\n${borderCss}`
      const defaults = DEFAULT_SETTINGS.labels
      const labels = {
        workspace: effectiveLabel(settings.labels.workspace, defaults.workspace),
        newSession: effectiveLabel(settings.labels.newSession, defaults.newSession),
        plugins: effectiveLabel(settings.labels.plugins, defaults.plugins),
        automation: effectiveLabel(settings.labels.automation, defaults.automation),
        more: effectiveLabel(settings.labels.more, defaults.more),
      }
      css += STATUS_CSS + NAMEPLATE_CSS + CHROME_CSS
      css += `\n:root { --dfy-agent-preset-icon: url(${cssString(AGENT_PRESET_ICON_MASK)}); --dfy-status-icon-height: ${settings.thinking.iconHeight}px; --dfy-user-bubble-opacity: ${settings.userBubbleOpacity}%; --dfy-brand-logo-size: ${settings.brandLogoSize}px; --dfy-corner-color: ${cssColor(settings.cornerColor, '#deba75')}; }`
      const brandAlign = { center: 'center', left: 'flex-start', right: 'flex-end' }[settings.brandAlign] || 'center'
      css += `\n[class*="brandName"]:has(.dfy-theme-brand-name) { --dfy-brand-align: ${brandAlign}; }`
      const badgeAlign = { center: 'center', left: 'flex-start', right: 'flex-end' }[settings.badge.position] || 'center'
      css += `\n[class*="brandName"]:has(.dfy-theme-brand-name[data-badge]) { --dfy-badge-align: ${badgeAlign}; }`
      const brandFont = state.assets.brandFont
      if (brandFont && brandFont.url) {
        const format = fontFormatForAsset(brandFont)
        css += `\n@font-face { font-family: "DFY Brand Font"; src: url(${cssString(brandFont.url)})${format ? ` format(${cssString(format)})` : ''}; font-display: swap; }`
        css += `\n:root { --dfy-brand-font: "DFY Brand Font", var(--dsw-font-family, sans-serif); }`
      }
      const userNameFont = state.assets.userNameFont
      if (userNameFont && userNameFont.url) {
        const format = fontFormatForAsset(userNameFont)
        css += `\n@font-face { font-family: "DFY User Name Font"; src: url(${cssString(userNameFont.url)})${format ? ` format(${cssString(format)})` : ''}; font-display: swap; }`
      }
      const globalFont = state.assets.globalFont
      if (globalFont && globalFont.url) {
        const format = fontFormatForAsset(globalFont)
        css += `\n@font-face { font-family: "DFY Global Font"; src: url(${cssString(globalFont.url)})${format ? ` format(${cssString(format)})` : ''}; font-display: swap; }`
        css += `\nhtml body, html body[data-ds-dark-theme], html body:not([data-ds-dark-theme]) { --dsw-font-family: "DFY Global Font", var(--dsh-font-family-text-default, sans-serif) !important; --dsw-font-family-brand: "DFY Global Font", var(--dsh-font-family-text-default, sans-serif) !important; }`
      }
      const globalFontColor = isHexColor(settings.globalFontColor) ? settings.globalFontColor : ''
      if (globalFontColor) {
        css += `
html body,
html body[data-ds-dark-theme],
html body:not([data-ds-dark-theme]) {
  --dfy-global-font-color: ${globalFontColor};
  --dsw-alias-label-primary: ${globalFontColor} !important;
  --dsw-alias-label-primary-dimmed: color-mix(in srgb, ${globalFontColor} 90%, transparent) !important;
  --dsw-alias-label-secondary: color-mix(in srgb, ${globalFontColor} 82%, transparent) !important;
  --dsw-alias-label-tertiary: color-mix(in srgb, ${globalFontColor} 68%, transparent) !important;
  --dsw-alias-label-caption: color-mix(in srgb, ${globalFontColor} 58%, transparent) !important;
  --dsw-alias-label-primary-foreground: ${globalFontColor} !important;
  --dsw-alias-label-primary-inverted: ${globalFontColor} !important;
}
body .dfy-theme-brand-name:not([data-badge]) {
  color: var(--dfy-global-font-color) !important;
}
`
      }
      const accountMenuBg = isHexColor(settings.accountMenuBg) ? settings.accountMenuBg : ''
      if (accountMenuBg) {
        css += `\n[data-dfy-account-menu-surface] > [class*="material"] { background: color-mix(in srgb, ${accountMenuBg} ${settings.accountMenuBgOpacity}%, transparent) !important; }`
      }
      const accountMenuBgBlur = clampNumber(settings.accountMenuBgBlur, 0, 64, 40)
      const accountMenuFilter = accountMenuBgBlur > 0 ? `blur(${accountMenuBgBlur}px) saturate(150%)` : 'none'
      css += `\n[data-dfy-account-menu-surface] > [class*="material"] { -webkit-backdrop-filter: ${accountMenuFilter} !important; backdrop-filter: ${accountMenuFilter} !important; }`
      const sliderThumbIcon = state.assets.suffixSwitchIcon
      if (sliderThumbIcon && sliderThumbIcon.url) {
        css += `
html body { --dfy-global-slider-icon: url(${cssString(sliderThumbIcon.url)}); }
html body .dfy-switch .dfy-switch-knob {
  left: 0 !important;
  width: 24px !important;
  height: 24px !important;
  background: var(--dfy-global-slider-icon) center / contain no-repeat !important;
  box-shadow: none !important;
}
html body .dfy-switch[aria-checked="true"] .dfy-switch-knob {
  transform: translate(16px, -50%) !important;
}
html body button[role="switch"] > span[class*="thumb"] {
  background: var(--dfy-global-slider-icon) center / contain no-repeat !important;
}
html body input[type="range"]:not(.dfy-studio-hue) {
  -webkit-appearance: none;
  appearance: none;
  background: transparent;
}
html body input[type="range"]:not(.dfy-studio-hue)::-webkit-slider-runnable-track {
  height: 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-tertiary, #7e9cbd) 42%, transparent);
}
html body input[type="range"]:not(.dfy-studio-hue)::-moz-range-track {
  height: 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-tertiary, #7e9cbd) 42%, transparent);
}
html body input[type="range"]:not(.dfy-studio-hue)::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  margin-top: -7px;
  border: 0 !important;
  border-radius: 50%;
  background: var(--dfy-global-slider-icon) center / contain no-repeat !important;
  box-shadow: none !important;
}
html body input[type="range"]:not(.dfy-studio-hue)::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border: 0 !important;
  border-radius: 50%;
  background: var(--dfy-global-slider-icon) center / contain no-repeat !important;
  box-shadow: none !important;
}
html body input[type="range"].dfy-studio-hue::-webkit-slider-thumb {
  width: 20px;
  height: 20px;
  margin-top: -4px;
  border: 0 !important;
  border-radius: 50%;
  background: var(--dfy-global-slider-icon) center / contain no-repeat !important;
  box-shadow: none !important;
}
html body input[type="range"].dfy-studio-hue::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border: 0 !important;
  border-radius: 50%;
  background: var(--dfy-global-slider-icon) center / contain no-repeat !important;
  box-shadow: none !important;
}
`
      }
      const taskPanelColor = isHexColor(settings.taskPanelBg)
        ? settings.taskPanelBg
        : 'var(--dsw-specific-menu)'
      css += `\nbody [data-testid="todo-panel"] { background-color: color-mix(in srgb, ${taskPanelColor} ${settings.taskPanelBgOpacity}%, transparent) !important; -webkit-backdrop-filter: blur(${settings.taskPanelBgBlur}px) saturate(150%) !important; backdrop-filter: blur(${settings.taskPanelBgBlur}px) saturate(150%) !important; }`
      const nameplateImage = state.assets.brandNameplateImage
      if (nameplateImage && nameplateImage.url) {
        css += `
body [class*="brandName"] > :has(> .dfy-theme-brand-name[data-badge][data-nameplate-image]) {
  background-color: transparent !important;
  background-image: url(${cssString(nameplateImage.url)}) !important;
  background-size: 100% 100% !important;
  background-position: center !important;
  background-repeat: no-repeat !important;
}
body [class*="brandName"] > :has(> .dfy-theme-brand-name[data-badge][data-nameplate-image])::before,
body [class*="brandName"] > :has(> .dfy-theme-brand-name[data-badge][data-nameplate-image])::after {
  content: none !important;
  display: none !important;
}
`
      }
      css += `
[class*="newSessionLabel"]:not([class*="newSessionLabelMask"]) {
  font-size: 0 !important;
}
[class*="newSessionLabel"]:not([class*="newSessionLabelMask"])::after {
  content: ${cssString(labels.newSession)} !important;
  font-size: 14px !important;
  font-weight: 500;
  line-height: 22px;
  white-space: nowrap;
}
[data-sidebar-workspace-header] [class*="sectionLabel"] {
  font-size: 0 !important;
}
[data-sidebar-workspace-header] [class*="sectionLabel"]::after {
  content: ${cssString(labels.workspace)} !important;
  color: var(--dfy-workspace-title-color, currentColor) !important;
  font-size: 14px !important;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
}
`
      const panelSpecs = [
        { value: labels.plugins, names: ['插件', 'Plugins'] },
        { value: labels.automation, names: ['自动化任务', 'Automation tasks'] },
        { value: labels.more, names: ['更多', 'More'] },
      ]
      for (const spec of panelSpecs) {
        const selectors = spec.names.map((name) =>
          `[class*="panelList"] button[aria-label=${cssString(name)}] [class*="panelTitle"]`)
        css += `\n${selectors.join(',')} { font-size: 0 !important; }`
        css += `\n${selectors.map((selector) => `${selector}::after`).join(',')} { content: ${cssString(spec.value)} !important; font-size: 14px !important; line-height: 22px; white-space: nowrap; }`
      }
      css += `
/* Custom agent-mode and access-mode names/icons (runtime DOM markers). */
.dfy-mode-icon-host > svg {
  display: none !important;
}
.dfy-mode-icon-host::before {
  content: '';
  flex: none;
  width: 14px;
  height: 14px;
  background: var(--dfy-custom-icon) center / contain no-repeat;
}
.dfy-mode-trigger-host > svg[data-icon='dsw-icon-agent-preset-outline-regular'] {
  display: none !important;
}
.dfy-mode-trigger-host::before {
  content: '';
  flex: none;
  width: 16px;
  height: 16px;
  background: var(--dfy-custom-icon) center / contain no-repeat;
}
.dfy-mode-menu-host::before {
  content: '';
  flex: none;
  width: 14px;
  height: 14px;
  background: var(--dfy-custom-icon) center / contain no-repeat;
}
.dfy-mode-menu-default-icon::before {
  content: '';
  flex: none;
  width: 14px;
  height: 14px;
  background-color: currentColor;
  -webkit-mask: var(--dfy-agent-preset-icon) center / contain no-repeat;
  mask: var(--dfy-agent-preset-icon) center / contain no-repeat;
}
.dfy-access-trigger-host [class*="triggerIcon"] {
  width: 16px;
  height: 16px;
  background: var(--dfy-custom-icon) center / contain no-repeat;
}
.dfy-access-trigger-host [class*="triggerIcon"] > svg {
  display: none !important;
}
.dfy-access-icon-host {
  background: var(--dfy-custom-icon) center / contain no-repeat;
}
.dfy-access-icon-host > svg {
  display: none !important;
}
.dfy-settings-nav-custom-icon [class*="navIcon"] {
  background: var(--dfy-settings-nav-icon) center / contain no-repeat;
}
.dfy-settings-nav-custom-icon [class*="navIcon"] > * {
  display: none !important;
}
.dfy-account-menu-custom-icon [class*="itemIcon"] {
  background: var(--dfy-account-menu-icon) center / contain no-repeat;
}
.dfy-account-menu-custom-icon [class*="itemIcon"] > * {
  display: none !important;
}
button[data-dfy-workspace-title-icon] {
  color: var(--dfy-workspace-title-icon-color, currentColor) !important;
}
button[data-dfy-workspace-title-icon].dfy-workspace-title-custom-icon > svg {
  display: none !important;
}
button[data-dfy-workspace-title-icon].dfy-workspace-title-custom-icon {
  background-image: var(--dfy-workspace-title-icon-image) !important;
  background-position: center !important;
  background-repeat: no-repeat !important;
  background-size: 16px 16px !important;
}
.dfy-custom-name {
  font-size: 0 !important;
}
.dfy-custom-name::after {
  content: attr(data-dfy-label);
  font-size: var(--dfy-name-size, 13px);
  line-height: var(--dfy-name-line, 20px);
}
`
      const panelIconSpecs = [
        { key: 'pluginsIcon', names: ['插件', 'Plugins'] },
        { key: 'automationIcon', names: ['自动化任务', 'Automation tasks'] },
        { key: 'moreIcon', names: ['更多', 'More'] },
      ]
      for (const spec of panelIconSpecs) {
        const asset = state.assets[spec.key]
        if (!asset || !asset.url) continue
        const selectors = spec.names.map((name) =>
          `[class*="panelList"] button[aria-label=${cssString(name)}] [class*="panelGlyph"]`)
        css += `\n${selectors.join(',')} { background-image: url(${cssString(asset.url)}) !important; background-position: center; background-repeat: no-repeat; background-size: contain; }`
        css += `\n${selectors.map((selector) => `${selector} > *`).join(',')} { opacity: 0 !important; }`
      }
      const newSessionIcon = state.assets.newSessionIcon
      if (newSessionIcon && newSessionIcon.url) {
        css += `
[class*="newSessionContent"] > svg {
  display: none !important;
}
[class*="newSessionContent"]::before {
  content: '';
  flex: none;
  width: 16px;
  height: 16px;
  background: url(${cssString(newSessionIcon.url)}) center / contain no-repeat;
}
`
      }
      const workspaceFolderIcon = state.assets.workspaceFolderIcon
      if (workspaceFolderIcon && workspaceFolderIcon.url) {
        css += `
[data-row-key^="workspace:"] [class*="folder"] {
  background-image: url(${cssString(workspaceFolderIcon.url)}) !important;
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
}
[data-row-key^="workspace:"] [class*="folder"] > svg {
  display: none !important;
}
`
      }
      if (settings.backgroundEffect === 'none') {
        css += `\nbody::after { display: none !important; }`
      } else if (settings.backgroundEffect === 'dynamic') {
        css += `
body::after {
  animation: dfy-studio-swim 80s linear infinite;
}
@keyframes dfy-studio-swim {
  from { background-position: 0 0, 0 0; }
  to { background-position: 900px 0, 0 -600px; }
}
@media (prefers-reduced-motion: reduce) {
  body::after { animation: none; }
}
`
      }
      if (settings.environmentGlassBlur > 0) {
        css += `
body [data-session-panel] {
  -webkit-backdrop-filter: blur(${settings.environmentGlassBlur}px) saturate(1.15);
  backdrop-filter: blur(${settings.environmentGlassBlur}px) saturate(1.15);
}
`
      }
      if (settings.composerGlassBlur > 0) {
        css += `
body [data-composer-card] {
  -webkit-backdrop-filter: blur(${settings.composerGlassBlur}px) saturate(1.15);
  backdrop-filter: blur(${settings.composerGlassBlur}px) saturate(1.15);
}
`
      }
      const composerSendDefaultUrl = state.assets.composerSendDefault && state.assets.composerSendDefault.url
      if (composerSendDefaultUrl) {
        css += `
[data-composer-card] button[class*='primary']:not([data-sending]):not(:has(> svg > rect)):disabled {
  background-image: url(${cssString(composerSendDefaultUrl)}) !important;
  background-position: center !important;
  background-size: contain !important;
  background-repeat: no-repeat !important;
}
`
      }
      const composerSendReadyUrl = state.assets.composerSendReady && state.assets.composerSendReady.url
      if (composerSendReadyUrl) {
        css += `
[data-composer-card] button[class*='primary']:not([data-sending]):not(:has(> svg > rect)):not(:disabled) {
  background-image: url(${cssString(composerSendReadyUrl)}) !important;
  background-position: center !important;
  background-size: contain !important;
  background-repeat: no-repeat !important;
}
`
      }
      const composerSendSendingUrl = state.assets.composerSendSending && state.assets.composerSendSending.url
      if (composerSendSendingUrl) {
        css += `
[data-composer-card] button[class*='primary'][data-sending] {
  background-color: transparent !important;
  background-image: url(${cssString(composerSendSendingUrl)}) !important;
  background-position: center !important;
  background-size: cover !important;
  background-repeat: no-repeat !important;
  border-radius: 50% !important;
  overflow: hidden !important;
  color: transparent !important;
  opacity: 1 !important;
}
[data-composer-card] button[class*='primary'][data-sending] > svg {
  display: none !important;
}
`
      }
      const composerSendStopUrl = state.assets.composerSendStop && state.assets.composerSendStop.url
      if (composerSendStopUrl) {
        css += `
[data-composer-card] button[class*='primary']:not([data-sending]):has(> svg > rect) {
  background-color: transparent !important;
  background-image: url(${cssString(composerSendStopUrl)}) !important;
  background-position: center !important;
  background-size: cover !important;
  background-repeat: no-repeat !important;
  border-radius: 50% !important;
  overflow: hidden !important;
  color: transparent !important;
}
[data-composer-card] button[class*='primary']:not([data-sending]):has(> svg > rect) > svg {
  display: none !important;
}
`
      }
      const composerSendRetryUrl = state.assets.composerSendRetry && state.assets.composerSendRetry.url
      if (composerSendRetryUrl) {
        css += `
[data-composer-card] button[class*='primary']:not([data-sending]):has(> svg[data-icon='dsw-icon-triangle-right-fill-regular']) {
  background-color: transparent !important;
  background-image: url(${cssString(composerSendRetryUrl)}) !important;
  background-position: center !important;
  background-size: contain !important;
  background-repeat: no-repeat !important;
  border-radius: 0 !important;
  color: transparent !important;
}
[data-composer-card] button[class*='primary']:not([data-sending]):has(> svg[data-icon='dsw-icon-triangle-right-fill-regular']) > svg {
  display: none !important;
}
`
      }
      const badge = settings.badge
      const badgeBackground = badge.enabled
        ? cssColor(badge.background, '#c9a45c')
        : 'var(--dsw-alias-label-primary)'
      const badgeText = badge.enabled
        ? cssColor(badge.text, '#071322')
        : 'var(--dsw-alias-label-primary-inverted)'
      css += `
[class*="brandName"] > :has(> .dfy-theme-brand-name[data-badge]) {
  --dfy-badge-color: ${badgeBackground};
  --dfy-badge-text: ${badgeText};
  --dfy-badge-opacity: ${badge.backgroundOpacity}%;
  --dfy-badge-border-color: ${cssColor(badge.borderColor, '#deba75')};
  --dfy-badge-width: ${badge.autoLength ? 'auto' : `${badge.length}px`};
  --dfy-badge-crescent: url(${cssString(badgeCrescentDataUri(badge.borderColor))});
}
`
      if (!badge.autoLength) {
        css += `
body [class*="brandName"] > :has(> .dfy-theme-brand-name[data-badge]) {
  padding: 0 12px !important;
}
body [class*="brandName"] > :has(> .dfy-theme-brand-name[data-badge]) > .dfy-theme-brand-name[data-badge] {
  flex: 1 1 auto !important;
  width: 100% !important;
  text-align: justify !important;
  text-align-last: justify !important;
  text-justify: inter-character !important;
}
`
      }
      const backgroundUrl = state.assets.rightPanelBackground && state.assets.rightPanelBackground.url
      if (backgroundUrl) {
        css += `
body [data-session-panel] {
  background-image: linear-gradient(rgba(6, 18, 32, 0.18), rgba(6, 18, 32, 0.18)), url(${cssString(backgroundUrl)}) !important;
  background-size: cover !important;
  background-position: center !important;
  background-repeat: no-repeat !important;
}
`
      }
      const composerBackgroundUrl = state.assets.composerBackground && state.assets.composerBackground.url
      if (composerBackgroundUrl) {
        css += `
body [data-composer-card] {
  background-image: linear-gradient(rgba(6, 18, 32, 0.28), rgba(6, 18, 32, 0.28)), url(${cssString(composerBackgroundUrl)}) !important;
  background-size: cover !important;
  background-position: center !important;
  background-repeat: no-repeat !important;
}
`
      }
      const rightSidebarBackgroundUrl = state.assets.rightSidebarBackground && state.assets.rightSidebarBackground.url
      if (rightSidebarBackgroundUrl) {
        css += `
body [data-sidebar-right-panel][data-sidebar-right-open] {
  background-color: transparent !important;
  background-image: linear-gradient(180deg, rgba(4, 15, 30, 0.44) 0%, rgba(4, 15, 30, 0.12) 18%, rgba(4, 15, 30, 0.06) 72%, rgba(4, 15, 30, 0.18) 100%), url(${cssString(rightSidebarBackgroundUrl)}) !important;
  background-size: cover !important;
  background-position: center !important;
  background-repeat: no-repeat !important;
}
`
      }
      css += `
body [data-sidebar-right-panel][data-sidebar-right-open] [class*="tabHost"]:not([class*="float"]) {
  background: transparent !important;
}
`
      if (settings.rightSidebarButtonOpacity < 100) {
        const opacity = settings.rightSidebarButtonOpacity
        css += `
body [data-sidebar-right-panel][data-sidebar-right-open] [data-sidebar-right-guide] [data-sidebar-right-guide-entry],
body [data-sidebar-right-panel][data-sidebar-right-open] [data-sidebar-right-guide] [class*="moreAnchor"] > button {
  background-color: color-mix(in srgb, var(--dsw-alias-bg-layer-1) ${opacity}%, transparent) !important;
}
body [data-sidebar-right-panel][data-sidebar-right-open] [data-sidebar-right-guide] button[data-sidebar-right-guide-entry]:hover,
body [data-sidebar-right-panel][data-sidebar-right-open] [data-sidebar-right-guide] [class*="moreAnchor"] > button:hover,
body [data-sidebar-right-panel][data-sidebar-right-open] [data-sidebar-right-guide] [class*="moreAnchor"] > button[aria-expanded="true"] {
  background-color: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) ${opacity}%, transparent) !important;
}
`
      }
      const cornerBackgroundUrl = state.assets.cornerBackground && state.assets.cornerBackground.url
      if (cornerBackgroundUrl) {
        css += `\n:root { --dfy-corner: url(${cssString(cornerBackgroundUrl)}) !important; }`
      } else if (settings.cornerColor.toLowerCase() !== '#deba75') {
        css += `\n${resolveDshSelectors(`
:is(:dsh(ui-sidebar/SidebarRoot.root)) {
  background-image: none !important;
  position: relative !important;
  isolation: isolate !important;
}
:is(:dsh(ui-sidebar/SidebarRoot.root))::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: 128px;
  height: 128px;
  pointer-events: none;
  z-index: -1;
  background: linear-gradient(135deg, color-mix(in srgb, var(--dfy-corner-color) 45%, white) 0%, var(--dfy-corner-color) 48%, color-mix(in srgb, var(--dfy-corner-color) 55%, black) 100%);
  -webkit-mask: var(--dfy-corner) top right / 128px 128px no-repeat;
  mask: var(--dfy-corner) top right / 128px 128px no-repeat;
}
`)}`
      }
      const settingsBackgroundUrl = state.assets.settingsBackground && state.assets.settingsBackground.url
      if (settingsBackgroundUrl) {
        css += `
body [data-shortcut-modal="settings"] {
  position: relative !important;
  isolation: isolate;
  background-color: transparent !important;
  background-image: none !important;
}
body [data-shortcut-modal="settings"]::before {
  content: "";
  position: absolute;
  inset: -48px;
  z-index: -1;
  pointer-events: none;
  background-image: linear-gradient(rgba(4, 15, 30, 0.38), rgba(4, 15, 30, 0.38)), url(${cssString(settingsBackgroundUrl)});
  background-size: cover;
  background-position: center bottom;
  background-repeat: no-repeat;
  filter: blur(${settings.settingsBackgroundBlur}px);
  opacity: ${clampNumber(settings.settingsBackgroundOpacity, 0, 100, 100) / 100};
}
`
      }
      if (settings.changedFilesBlur > 0) {
        css += `
body [data-changed-files] {
  -webkit-backdrop-filter: blur(${settings.changedFilesBlur}px) saturate(1.15);
  backdrop-filter: blur(${settings.changedFilesBlur}px) saturate(1.15);
}
`
      }
      const guideIconCss = (selector, asset) => {
        if (!asset || !asset.url) return ''
        return `
${selector} {
  background-image: url(${cssString(asset.url)}) !important;
  background-position: center !important;
  background-repeat: no-repeat !important;
  background-size: contain !important;
}
${selector} > * {
  display: none !important;
}
`
      }
      css += guideIconCss(
        '[data-sidebar-right-guide] [data-sidebar-right-guide-entry="files"] > [class*="entryIcon"]',
        state.assets.rightGuideFilesIcon,
      )
      css += guideIconCss(
        '[data-sidebar-right-guide] [data-sidebar-right-guide-entry="terminal"] > span[class*="icon"]',
        state.assets.rightGuideTerminalIcon,
      )
      css += guideIconCss(
        '[data-sidebar-right-guide] button[aria-haspopup="menu"] > [class*="entryIcon"]',
        state.assets.rightGuideMoreIcon,
      )
      css += interfaceColorCss(settings)
      return css
    }

    function renderRuntimeStyle() {
      if (!runtimeStyle) return
      runtimeStyle.textContent = buildRuntimeCss()
    }

    function choosePhrase() {
      const phrases = splitPhrases(state.settings.thinking.phrases)
      if (phrases.length === 0) return '正在吞噬白米饭'
      if (phrases.length === 1) {
        lastPhrase = phrases[0]
        return phrases[0]
      }
      let index = Math.floor(Math.random() * phrases.length)
      if (phrases[index] === lastPhrase) index = (index + 1) % phrases.length
      lastPhrase = phrases[index]
      return phrases[index]
    }

    function thinkingStatusLabel(phrase, timerText) {
      const text = String(phrase || '')
      const hasTrailingPunctuation = /[\p{P}\p{S}]$/u.test(text.trim())
      if (!timerText) return text
      return `${text}${hasTrailingPunctuation ? '' : '，'}用时 ${timerText} ···`
    }

    function createRunningController(element) {
      let phrase = null
      let hadTimer = false
      let scheduled = false
      let frame = 0
      let disposed = false

      function update() {
        if (disposed) return
        const labelElement = element.querySelector('[class*="runningText"]')
        if (!labelElement) return
        const original = (labelElement.textContent || '').trim()
        if (!original) return
        const timerMatch = original.match(/(?:用时|for)\s*(.+?)\s*·{3}/u)
        const hasTimer = Boolean(timerMatch)
        if (hadTimer && !hasTimer) phrase = null
        hadTimer = hasTimer
        if (!phrase) phrase = choosePhrase()

        const content = element.querySelector('[class*="runningContent"]')
        if (!content) return

        let custom = element.querySelector('[data-dfy-running-custom]')
        if (!custom || custom.parentElement !== content) {
          if (custom) custom.remove()
          custom = document.createElement('span')
          custom.setAttribute('data-dfy-running-custom', '')
          content.appendChild(custom)
        }
        let text = custom.querySelector('[data-dfy-running-text]')
        if (!text) {
          text = document.createElement('span')
          text.setAttribute('data-dfy-running-text', '')
          custom.appendChild(text)
        }

        const cfg = currentStatusAvatarConfig()
        const iconUrl = state.assets.statusIcon && state.assets.statusIcon.url
        let avatar = custom.querySelector('[data-dfy-running-avatar]')
        let image = avatar
          ? avatar.querySelector('[data-dfy-running-icon-img]')
          : custom.querySelector('[data-dfy-running-icon-img]')
        if (iconUrl) {
          if (!avatar) {
            avatar = document.createElement('span')
            avatar.setAttribute('data-dfy-running-avatar', '')
            custom.insertBefore(avatar, text)
          }
          if (!image || image.parentElement !== avatar) {
            if (image) image.remove()
            image = document.createElement('img')
            image.setAttribute('data-dfy-running-icon-img', '')
            image.alt = ''
            image.draggable = false
            avatar.appendChild(image)
          }
          if (image.getAttribute('src') !== iconUrl) image.src = iconUrl
          avatar.className = statusAvatarClasses(cfg)
          avatar.style.setProperty('--dfy-status-frame-image', `url("${cfg.frameImage}")`)
          let frame = avatar.querySelector('[data-dfy-running-frame]')
          if (cfg.customFrameUrl) {
            if (!frame) {
              frame = document.createElement('span')
              frame.setAttribute('data-dfy-running-frame', '')
              frame.className = 'dfy-theme-status-avatar-frame'
              avatar.appendChild(frame)
            }
            frame.style.backgroundImage = `url("${cfg.customFrameUrl}")`
          } else if (frame) {
            frame.remove()
          }
          element.setAttribute('data-dfy-running-icon', '')
        } else {
          if (avatar) avatar.remove()
          else if (image) image.remove()
          element.removeAttribute('data-dfy-running-icon')
        }

        const showTimer = state.settings.thinking.showTimer && hasTimer
        const label = thinkingStatusLabel(phrase, showTimer ? timerMatch[1] : '')
        if (text.textContent !== label) text.textContent = label
        element.setAttribute('data-dfy-running-ready', '')
      }

      function schedule() {
        if (scheduled || disposed) return
        scheduled = true
        frame = requestAnimationFrame(() => {
          scheduled = false
          update()
        })
      }

      function isOwnMutation(mutation) {
        const target = mutation.target
        const node = target.nodeType === 1 ? target : target.parentElement
        return Boolean(node && node.closest('[data-dfy-running-custom]'))
      }

      const observer = new MutationObserver((mutations) => {
        if (disposed) return
        for (const mutation of mutations) {
          if (!isOwnMutation(mutation)) {
            schedule()
            return
          }
        }
      })
      observer.observe(element, { childList: true, subtree: true, characterData: true })
      update()

      return {
        update,
        dispose() {
          if (disposed) return
          disposed = true
          observer.disconnect()
          if (frame) cancelAnimationFrame(frame)
          const custom = element.querySelector('[data-dfy-running-custom]')
          if (custom) custom.remove()
          element.removeAttribute('data-dfy-running-ready')
          element.removeAttribute('data-dfy-running-icon')
        },
      }
    }

    function scanRunning() {
      if (!runtimeActive) return
      const current = new Set(document.querySelectorAll('[data-chat-running]'))
      for (const element of current) {
        if (!runningControllers.has(element)) {
          runningControllers.set(element, createRunningController(element))
        }
      }
      for (const [element, controller] of [...runningControllers.entries()]) {
        if (!current.has(element) || !element.isConnected) {
          controller.dispose()
          runningControllers.delete(element)
        }
      }
    }

    function scheduleRunningScan() {
      if (scanScheduled) return
      scanScheduled = true
      requestAnimationFrame(() => {
        scanScheduled = false
        scanRunning()
      })
    }

    function refreshRunning() {
      if (!runtimeActive) return
      scanRunning()
      for (const controller of runningControllers.values()) controller.update()
    }

    function disposeRunningControllers() {
      for (const controller of runningControllers.values()) controller.dispose()
      runningControllers.clear()
    }

    function agentModeIconUrl(mode) {
      const asset = state.assets[mode.assetKey]
      return asset && asset.url ? asset.url : ''
    }

    function accessModeIconUrl(mode) {
      const asset = state.assets[mode.assetKey]
      return asset && asset.url ? asset.url : ''
    }

    function agentModeDisplayLabel(mode, originalName) {
      const settings = state.settings || DEFAULT_SETTINGS
      const custom = String((settings.modeNames || {})[mode.id] || '').trim()
      if (!custom) return ''
      if (settings.modeShowSuffix !== false && custom !== originalName) {
        return `${custom}（${originalName}）`
      }
      return custom
    }

    function accessModeDisplayLabel(mode, originalName) {
      const settings = state.settings || DEFAULT_SETTINGS
      const custom = String((settings.accessNames || {})[mode.nameKey] || '').trim()
      if (!custom) return ''
      if (settings.accessShowSuffix !== false && custom !== originalName) {
        return `${custom}（${originalName}）`
      }
      return custom
    }

    function applyIconHost(element, className, url) {
      if (!element) return
      if (url) {
        element.classList.add(className)
        element.style.setProperty('--dfy-custom-icon', `url("${url}")`)
      } else {
        element.classList.remove(className)
        element.style.removeProperty('--dfy-custom-icon')
      }
    }

    function applyNameHost(element, label, size, lineHeight) {
      if (!element) return
      if (label) {
        element.classList.add('dfy-custom-name')
        element.setAttribute('data-dfy-label', label)
        element.style.setProperty('--dfy-name-size', `${size}px`)
        element.style.setProperty('--dfy-name-line', `${lineHeight}px`)
      } else {
        element.classList.remove('dfy-custom-name')
        element.removeAttribute('data-dfy-label')
        element.style.removeProperty('--dfy-name-size')
        element.style.removeProperty('--dfy-name-line')
      }
    }

    function clearIconHost(element, className) {
      if (!element) return
      element.classList.remove(className, 'dfy-mode-icon-host', 'dfy-mode-trigger-host', 'dfy-mode-menu-host', 'dfy-mode-menu-default-icon', 'dfy-access-trigger-host', 'dfy-access-icon-host')
      element.style.removeProperty('--dfy-custom-icon')
    }

    function findAgentMode(name) {
      const value = String(name || '').trim()
      return AGENT_MODE_DEFS.find((mode) => mode.names.includes(value)) || null
    }

    function findAccessMode(name) {
      const value = String(name || '').trim()
      return ACCESS_MODE_DEFS.find((mode) => mode.names.includes(value)) || null
    }


    function adjustModeEnabled() {
      const settings = state.settings || DEFAULT_SETTINGS
      return settings.beautifyAdjustMode !== false
    }

    function waitForMs(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms))
    }

    async function waitForCondition(find, timeout = 2000) {
      const started = Date.now()
      while (Date.now() - started < timeout) {
        const value = find()
        if (value) return value
        await waitForMs(50)
      }
      return null
    }

    function clearAdjustTargetMarkers() {
      for (const element of document.querySelectorAll('[data-dfy-adjust]')) {
        element.removeAttribute('data-dfy-adjust')
        element.removeAttribute('data-dfy-adjust-place')
        element.removeAttribute('data-dfy-adjust-anchor')
        element.removeAttribute('data-dfy-adjust-position')
        element.removeAttribute('data-dfy-adjust-size')
        element.removeAttribute('data-dfy-adjust-clamp')
        element.removeAttribute('data-dfy-adjust-gap')
      }
    }

    function setAdjustTarget(element, card, place = 'right', anchor = '') {
      if (!element) return
      element.setAttribute('data-dfy-adjust', card)
      element.setAttribute('data-dfy-adjust-place', place)
      element.removeAttribute('data-dfy-adjust-size')
      element.removeAttribute('data-dfy-adjust-gap')
      if (anchor) element.setAttribute('data-dfy-adjust-anchor', anchor)
      else element.removeAttribute('data-dfy-adjust-anchor')
    }

    function applyAdjustTargets() {
      const apply = (selector, card, place, anchor, options = {}) => {
        for (const element of document.querySelectorAll(selector)) {
          if (options.skip && options.skip(element)) continue
          const target = options.parent ? element.parentElement : element
          setAdjustTarget(target, card, place, anchor)
        }
      }
      apply('[class*="brandIdentity"]', 'logo', 'end')
      apply('.dfy-theme-brand-name[data-badge]', 'brand', 'right', 'badge', { parent: true })
      apply('.dfy-theme-brand-name:not([data-badge])', 'brand', 'right', 'text')
      apply('.dfy-theme-logo-frame', 'logo', 'right', '', {
        skip: (element) => Boolean(element.closest('[class*="brandIdentity"]') || element.closest('[data-shortcut-modal="settings"]')),
      })
      apply('button[class*="newSession"]', 'leftSidebar', 'end', 'leftSidebarLabels')
      apply('button[class*="panelRow"]', 'leftSidebar', 'end', 'leftSidebarLabels', {
        skip: (element) => ['更多', 'More'].includes((element.getAttribute('aria-label') || '').trim()),
      })
      apply('[data-row-key^="workspace:"]', 'leftSidebar', 'end', 'leftSidebarLabels')
      apply('[data-sidebar-workspace-header]', 'leftSidebar', 'center', 'workspaceHeader')
      apply('button[data-signed-out]', 'userAvatar', 'end', '', {
        skip: (element) => element.getAttribute('data-signed-out') === 'true',
      })
      apply('.dfy-user-avatar-name', 'userNameplate', 'right')
      apply('button[data-dfy-account-menu]', 'accountMenu', 'end')
      apply('body [data-composer-card] button[class*="add"]', 'inputBox', 'left', 'composerPlus')
      apply('body [data-composer-card] button[class*="primary"]', 'inputBox', 'right', 'composerSend')
      apply('[data-testid="todo-panel"]', 'todoPanel', 'right')
      apply('body [data-sidebar-right-panel][data-sidebar-right-open] [data-sidebar-right-guide] [data-sidebar-right-guide-entry]', 'rightSidebar', 'end')
      apply('body [data-sidebar-right-panel][data-sidebar-right-open] [data-sidebar-right-guide] [class*="moreAnchor"] > button', 'rightSidebar', 'end')
      apply('[data-chat-running] [class*="runningContent"]', 'thinking', 'right')
      apply('[data-shortcut-modal="settings"] nav button', 'settingsPanel', 'end', 'settingsNavNames')
      apply('[data-shortcut-modal="settings"] .dfy-studio-theme-actions', 'colors', 'end', 'settingsButtons')
      apply('[data-shortcut-modal="settings"] .dfy-studio-theme-actions .dfy-studio-button', 'colors', 'right', 'settingsButtons')
      apply('[data-shortcut-modal="settings"] .dfy-studio-actions', 'colors', 'end', 'settingsButtons')
      apply('[data-shortcut-modal="settings"] .dfy-studio-batch-actions', 'colors', 'end', 'settingsButtons')
      apply('[data-shortcut-modal="settings"] .dfy-crop-actions', 'colors', 'end', 'settingsButtons')
      apply('[data-shortcut-modal="settings"] .dfy-studio-editor-actions', 'colors', 'end', 'settingsButtons')
      apply('[data-shortcut-modal="settings"] .dfy-studio-theme', 'colors', 'end', 'selectedOption')
      apply('[data-shortcut-modal="settings"] .dfy-studio-segment', 'colors', 'end', 'selectedOption')

      apply('[class*="markdown"] :not(pre) > code', 'conversation', 'above', 'messageCodeTips')
      apply('[class*="md-code-block"]', 'conversation', 'above', 'messageCodeTips')
      for (const codeTarget of document.querySelectorAll('[data-dfy-adjust-anchor="messageCodeTips"]')) {
        codeTarget.setAttribute('data-dfy-adjust-size', '16')
        codeTarget.setAttribute('data-dfy-adjust-gap', '2')
      }
      apply('[class*="panelRow"][aria-label="更多"], [class*="panelRow"][aria-label="More"]', 'leftSidebar', 'end', 'leftSidebarMore')
      apply('[data-sidebar-toggle], [data-sidebar-opener]', 'colors', 'right', 'utility')
      apply('[data-sidebar-right-toggle]', 'colors', 'right', 'utility')
      const sessionToggle = document.querySelector('[data-session-panel-toggle]')
      const titleRow = sessionToggle ? sessionToggle.closest('[class*="titleRow"]') : null
      if (titleRow) {
        setAdjustTarget(titleRow, 'colors', 'left', 'utility')
        titleRow.setAttribute('data-dfy-adjust-position', '[data-session-panel-toggle]')
      } else if (sessionToggle) {
        setAdjustTarget(sessionToggle, 'colors', 'right', 'utility')
      }
      const tabList = document.querySelector('[data-conversation-tabs]')
      if (tabList && tabList.parentElement) {
        setAdjustTarget(tabList.parentElement, 'colors', 'right', 'utility')
        tabList.parentElement.setAttribute('data-dfy-adjust-position', 'button[class*="viewsMore"]')
      }
      const stats = [...document.querySelectorAll('[data-composer-stat]')]
      const contextButton = [...document.querySelectorAll('button[aria-haspopup="dialog"]')].find((button) => {
        const label = button.getAttribute('aria-label') || ''
        return label.startsWith('上下文已用') || label.endsWith(' of context used')
      })
      if (stats.length && contextButton) {
        let common = contextButton
        while (common && !stats.every((stat) => common.contains(stat))) common = common.parentElement
        if (common && common !== document.body) {
          setAdjustTarget(common, 'inputBox', 'left', 'composerStats')
          common.setAttribute('data-dfy-adjust-size', '20')
          common.setAttribute('data-dfy-adjust-clamp', '[data-composer-card]')
        }
      }
      apply('[data-clock="start"]', 'colors', 'right', 'messageEnv')
      apply('[data-session-panel]', 'environmentPanel', 'left', 'environmentPanelColors')
    }

    function clearAdjustHideTimer() {
      if (adjustHideTimer !== null) {
        clearTimeout(adjustHideTimer)
        adjustHideTimer = null
      }
    }

    function hideAdjustButton() {
      clearAdjustHideTimer()
      adjustHoverTarget = null
      if (!adjustButton) return
      adjustButton.classList.remove('is-visible')
      adjustButton.tabIndex = -1
    }

    function scheduleHideAdjustButton() {
      if (adjustHideTimer !== null) return
      adjustHideTimer = setTimeout(() => {
        adjustHideTimer = null
        hideAdjustButton()
      }, 180)
    }

    function showAdjustButtonFor(target) {
      if (!adjustButton || !adjustModeEnabled() || !target || !target.isConnected) {
        hideAdjustButton()
        return
      }
      const positionSelector = target.getAttribute('data-dfy-adjust-position')
      let rect = target.getBoundingClientRect()
      if (positionSelector) {
        const positionTarget = target.querySelector(positionSelector)
        if (positionTarget) rect = positionTarget.getBoundingClientRect()
      }
      if (rect.width <= 0 || rect.height <= 0) {
        hideAdjustButton()
        return
      }
      clearAdjustHideTimer()
      adjustHoverTarget = target
      const label = pluginT ? pluginT('adjust.button') : '改'
      const title = pluginT ? pluginT('adjust.buttonTitle') : '调整此处设置'
      adjustButton.textContent = label
      adjustButton.setAttribute('aria-label', title)
      adjustButton.title = title
      const placement = target.getAttribute('data-dfy-adjust-place') || 'right'
      const requestedSize = Number(target.getAttribute('data-dfy-adjust-size'))
      const size = Number.isFinite(requestedSize) && requestedSize > 0
        ? Math.min(40, Math.max(16, requestedSize))
        : 30
      const requestedGap = Number(target.getAttribute('data-dfy-adjust-gap'))
      const gap = Number.isFinite(requestedGap) && requestedGap >= 0 ? Math.min(24, requestedGap) : 8
      const margin = 6
      let x = rect.right + gap
      let y = rect.top + rect.height / 2 - size / 2
      let shiftX = -8
      let shiftY = 0
      if (placement === 'end' && rect.width >= 100) {
        x = rect.right - size - 6
        shiftX = 8
      } else if (placement === 'center') {
        x = rect.left + (rect.width - size) / 2
        shiftX = 0
      } else if (placement === 'left') {
        x = rect.left - size - gap
        shiftX = 8
      } else if (placement === 'top' || placement === 'above') {
        x = placement === 'above' ? rect.left + (rect.width - size) / 2 : rect.right - size
        y = rect.top - size - gap
        shiftX = 0
        shiftY = 8
      } else if (placement === 'bottom') {
        x = rect.right - size
        y = rect.bottom + gap
        shiftX = 0
        shiftY = -8
      } else if (placement === 'end') {
        x = rect.right - size - 6
        shiftX = 8
      }
      const clampSelector = target.getAttribute('data-dfy-adjust-clamp')
      if (clampSelector) {
        const clampTarget = target.closest(clampSelector) || document.querySelector(clampSelector)
        if (clampTarget) {
          const clampRect = clampTarget.getBoundingClientRect()
          y = Math.min(y, clampRect.bottom - size)
        }
      }
      x = Math.min(window.innerWidth - size - margin, Math.max(margin, x))
      y = Math.min(window.innerHeight - size - margin, Math.max(margin, y))
      adjustButton.style.left = `${Math.round(x)}px`
      adjustButton.style.top = `${Math.round(y)}px`
      adjustButton.style.width = `${size}px`
      adjustButton.style.height = `${size}px`
      adjustButton.style.fontSize = `${Math.max(10, Math.round(size * 0.42))}px`
      adjustButton.style.setProperty('--dfy-adjust-shift-x', `${shiftX}px`)
      adjustButton.style.setProperty('--dfy-adjust-shift-y', `${shiftY}px`)
      adjustButton.tabIndex = 0
      adjustButton.classList.add('is-visible')
    }

    function handleAdjustMouseOver(event) {
      if (!runtimeActive || !adjustModeEnabled()) {
        hideAdjustButton()
        return
      }
      const bodyTarget = event.target instanceof Element
        ? event.target.closest('[data-dfy-adjust]')
        : null
      if (bodyTarget) {
        showAdjustButtonFor(bodyTarget)
        return
      }
      if (event.target instanceof Element && event.target.closest('[data-dfy-adjust-button]')) {
        clearAdjustHideTimer()
        return
      }
      scheduleHideAdjustButton()
    }

    function handleAdjustMouseOut(event) {
      if (!runtimeActive) return
      const related = event.relatedTarget instanceof Element ? event.relatedTarget : null
      if (related && (related.closest('[data-dfy-adjust]') || related.closest('[data-dfy-adjust-button]'))) return
      scheduleHideAdjustButton()
    }

    function handleAdjustScroll() {
      hideAdjustButton()
    }

    function handleAdjustButtonClick(event) {
      event.preventDefault()
      event.stopPropagation()
      const target = adjustHoverTarget
      if (!target || !target.isConnected) {
        hideAdjustButton()
        return
      }
      const card = target.getAttribute('data-dfy-adjust')
      const anchor = target.getAttribute('data-dfy-adjust-anchor') || ''
      hideAdjustButton()
      if (card) void openStudioSettings(card, anchor)
    }

    async function openStudioSettings(cardKey, anchorKey) {
      let modal = document.querySelector('[data-shortcut-modal="settings"]')
      if (!modal) {
        const findSettingsItem = () => [...document.querySelectorAll('[role="menuitem"]')].find((item) => {
          const text = (item.textContent || '').trim()
          return text.startsWith('设置') || text.startsWith('Settings')
        })
        let settingsItem = findSettingsItem()
        if (!settingsItem) {
          const accountButton = document.querySelector('button[data-signed-out]')
            || document.querySelector('button[aria-label="账号菜单"], button[aria-label="Account menu"]')
          if (accountButton) {
            accountButton.click()
            settingsItem = await waitForCondition(findSettingsItem, 1000)
          }
        }
        if (settingsItem) settingsItem.click()
        modal = await waitForCondition(() => document.querySelector('[data-shortcut-modal="settings"]'), 2000)
      }
      if (!modal) return
      const sectionLabel = pluginT ? pluginT('section') : '大肥鱼工坊'
      const nav = [...modal.querySelectorAll('nav button')].find((button) =>
        (button.textContent || '').includes(sectionLabel))
      if (nav && nav.getAttribute('aria-current') !== 'true') nav.click()
      const card = await waitForCondition(() => modal.querySelector(`[data-dfy-card="${cardKey}"]`), 2000)
      if (!card) return
      if (card.tagName === 'DETAILS' && !card.open) {
        const summary = card.querySelector('summary')
        if (summary) summary.click()
        await waitForMs(80)
      }
      let target = card
      if (anchorKey) {
        target = modal.querySelector(`[data-dfy-anchor="${anchorKey}"]`) || card
      }
      const options = modal.querySelector('[class*="options"]')
      if (options) {
        const optionRect = options.getBoundingClientRect()
        const targetRect = target.getBoundingClientRect()
        const targetTop = options.scrollTop + targetRect.top - optionRect.top
        const centeredTop = targetTop - Math.max(0, (options.clientHeight - targetRect.height) / 2)
        options.scrollTo({ top: Math.max(0, centeredTop), behavior: 'smooth' })
      } else {
        target.scrollIntoView({ block: 'center', behavior: 'smooth' })
      }
      // `scrollIntoView` can also scroll the overflow-hidden panel itself; reset its
      // scroll so the "Settings" title row never shifts upward after a jump.
      modal.scrollTop = 0
      modal.scrollLeft = 0
      card.classList.add('dfy-studio-jump')
      setTimeout(() => card.classList.remove('dfy-studio-jump'), 1600)
    }

    function installAdjustOverlay() {
      if (adjustButton) return
      adjustButton = document.createElement('button')
      adjustButton.type = 'button'
      adjustButton.className = 'dfy-adjust-button'
      adjustButton.setAttribute('data-dfy-adjust-button', '')
      adjustButton.textContent = pluginT ? pluginT('adjust.button') : '改'
      const title = pluginT ? pluginT('adjust.buttonTitle') : '调整此处设置'
      adjustButton.setAttribute('aria-label', title)
      adjustButton.title = title
      adjustButton.tabIndex = -1
      document.body.appendChild(adjustButton)
      adjustButton.addEventListener('pointerdown', (event) => { event.stopPropagation() })
      adjustButton.addEventListener('click', handleAdjustButtonClick)
      document.addEventListener('mouseover', handleAdjustMouseOver, true)
      document.addEventListener('mouseout', handleAdjustMouseOut, true)
      document.addEventListener('scroll', handleAdjustScroll, true)
      window.addEventListener('resize', handleAdjustScroll)
      window.addEventListener('blur', hideAdjustButton)
    }

    function uninstallAdjustOverlay() {
      document.removeEventListener('mouseover', handleAdjustMouseOver, true)
      document.removeEventListener('mouseout', handleAdjustMouseOut, true)
      document.removeEventListener('scroll', handleAdjustScroll, true)
      window.removeEventListener('resize', handleAdjustScroll)
      window.removeEventListener('blur', hideAdjustButton)
      clearAdjustHideTimer()
      adjustHoverTarget = null
      if (adjustButton) {
        adjustButton.remove()
        adjustButton = null
      }
    }

    function applyChromeCustomization() {
      if (!runtimeActive) return
      const settings = state.settings || DEFAULT_SETTINGS
      const adjustOn = settings.beautifyAdjustMode !== false
      clearAdjustTargetMarkers()
      if (!adjustOn) hideAdjustButton()
      const agentIconSelector = `svg[data-icon="${AGENT_PRESET_ICON}"]`
      for (const svg of document.querySelectorAll(agentIconSelector)) {
        const button = svg.closest('button[aria-haspopup="menu"]')
        if (button) {
          const label = button.querySelector('[class*="seatLabel"]') || button.querySelector('[class*="label"]')
          const original = (label ? label.textContent : button.textContent || '').trim()
          const mode = findAgentMode(original)
          if (!mode) {
            clearIconHost(button, 'dfy-mode-trigger-host')
            applyNameHost(label, '', 13, 20)
            continue
          }
          applyIconHost(button, 'dfy-mode-trigger-host', agentModeIconUrl(mode))
          applyNameHost(label, agentModeDisplayLabel(mode, original), 13, 20)
          if (adjustOn) setAdjustTarget(button, 'modes', 'right')
          continue
        }
        const host = svg.parentElement
        if (!host) continue
        const original = (host.textContent || '').trim()
        const mode = findAgentMode(original)
        if (!mode) {
          clearIconHost(host, 'dfy-mode-icon-host')
          applyNameHost(host, '', 12, 22)
          continue
        }
        applyIconHost(host, 'dfy-mode-icon-host', agentModeIconUrl(mode))
        applyNameHost(host, agentModeDisplayLabel(mode, original), 12, 22)
        if (adjustOn) setAdjustTarget(host, 'modes', 'right')
      }

      const menuItems = document.querySelectorAll('button[role="menuitem"]')
      for (const button of menuItems) {
        const nameEl = button.querySelector('[class*="itemName"]')
        const descEl = button.querySelector('[class*="itemDesc"]')
        if (nameEl && descEl) {
          const original = (nameEl.textContent || '').trim()
          const mode = findAgentMode(original)
          if (!mode) {
            clearIconHost(button, 'dfy-mode-menu-host')
            applyNameHost(nameEl, '', 13, 20)
            continue
          }
          const iconUrl = agentModeIconUrl(mode)
          applyIconHost(button, 'dfy-mode-menu-host', iconUrl)
          button.classList.toggle('dfy-mode-menu-default-icon', !iconUrl)
          applyNameHost(nameEl, agentModeDisplayLabel(mode, original), 13, 20)
          continue
        }
        const iconEl = button.querySelector('[class*="itemIcon"]')
        if (!iconEl) continue
        const labelEl = button.querySelector('[class*="optionLabelText"]') || button.querySelector('[class*="itemLabel"]')
        if (!labelEl) continue
        const original = (labelEl.textContent || '').trim()
        const access = findAccessMode(original)
        if (!access) {
          clearIconHost(iconEl, 'dfy-access-icon-host')
          applyNameHost(labelEl, '', 13, 20)
          continue
        }
        applyIconHost(iconEl, 'dfy-access-icon-host', accessModeIconUrl(access))
        applyNameHost(labelEl, accessModeDisplayLabel(access, original), 13, 20)
      }

      const accessTrigger = document.querySelector('button[aria-label^="访问模式，当前："], button[aria-label^="Access mode, current:"]')
      if (accessTrigger) {
        const labelEl = accessTrigger.querySelector('[class*="triggerLabel"]')
        const original = labelEl ? (labelEl.textContent || '').trim() : ''
        const access = findAccessMode(original)
        if (!access) {
          clearIconHost(accessTrigger, 'dfy-access-trigger-host')
          applyNameHost(labelEl, '', 13, 20)
        } else {
          applyIconHost(accessTrigger, 'dfy-access-trigger-host', accessModeIconUrl(access))
          applyNameHost(labelEl, accessModeDisplayLabel(access, original), 13, 20)
          if (adjustOn) setAdjustTarget(accessTrigger, 'modes', 'right', 'access')
        }
      }

      applyMenuSuffixSwitches()
      applyUserAccountCustomization()
      applySettingsNavCustomization()
      applyAccountMenuCustomization()
      applyWorkspaceHeaderCustomization()
      applyDynamicBackdropVideo()
      applyDynamicBackdropImage()
      if (adjustOn) applyAdjustTargets()
    }

    function applyDynamicBackdropVideo() {
      const selection = activeBackdropSelection()
      const settings = state.settings || DEFAULT_SETTINGS
      const active = selection.videoActive && selection.dynamicUrl
      if (!dynamicBackdropVideo) {
        if (!active) return
        const video = document.createElement('video')
        video.className = 'dfy-dynamic-backdrop-video'
        video.muted = true
        video.loop = true
        video.playsInline = true
        video.preload = 'auto'
        video.setAttribute('aria-hidden', 'true')
        video.setAttribute('data-dfy-dynamic-backdrop', '')
        video.style.display = 'none'
        document.body.appendChild(video)
        dynamicBackdropVideo = video
      }
      if (!active) {
        dynamicBackdropVideo.pause()
        dynamicBackdropVideo.style.display = 'none'
        return
      }
      if (dynamicBackdropVideo.getAttribute('data-dfy-src') !== selection.dynamicUrl) {
        dynamicBackdropVideo.setAttribute('data-dfy-src', selection.dynamicUrl)
        dynamicBackdropVideo.src = selection.dynamicUrl
        dynamicBackdropVideo.load()
        dynamicBackdropAudioBlocked = false
      }
      const volumeSetting = clampNumber(settings.dynamicBackdropVolume, 0, 100, 0)
      const volume = Math.max(0, Math.min(1, volumeSetting / 100))
      if (Math.abs(dynamicBackdropVideo.volume - volume) > 0.001) dynamicBackdropVideo.volume = volume
      const shouldMute = volumeSetting <= 0 || dynamicBackdropAudioBlocked
      if (dynamicBackdropVideo.muted !== shouldMute) dynamicBackdropVideo.muted = shouldMute
      dynamicBackdropVideo.style.display = 'block'
      if (settings.dynamicBackdropPaused === true) {
        dynamicBackdropVideo.pause()
        return
      }
      if (dynamicBackdropVideo.paused) {
        const playback = dynamicBackdropVideo.play()
        if (playback && typeof playback.catch === 'function') {
          playback.catch(() => {
            if (!dynamicBackdropVideo || dynamicBackdropVideo.muted) return
            dynamicBackdropAudioBlocked = true
            dynamicBackdropVideo.muted = true
            const fallback = dynamicBackdropVideo.play()
            if (fallback && typeof fallback.catch === 'function') fallback.catch(() => {})
          })
        }
      }
    }

    function resetDynamicBackdropImage() {
      const image = dynamicBackdropImage
      if (!image) return
      image.disposed = true
      if (image.timer) {
        clearTimeout(image.timer)
        image.timer = null
      }
      if (image.decoder) {
        try { image.decoder.close() } catch (error) {}
        image.decoder = null
      }
      if (image.canvas && image.canvas.isConnected) image.canvas.remove()
      dynamicBackdropImage = null
    }

    function scheduleDynamicBackdropImageFrame(image) {
      if (!image || image.disposed || !image.ready || image.timer) return
      const settings = state.settings || DEFAULT_SETTINGS
      if (settings.dynamicBackdropPaused === true) return
      if (image.frameCount <= 1) return
      image.timer = setTimeout(async () => {
        if (!image || image.disposed || !image.ready) return
        image.timer = null
        const current = state.settings || DEFAULT_SETTINGS
        if (current.dynamicBackdropPaused === true) return
        const next = (image.frameIndex + 1) % image.frameCount
        const drawn = await drawDynamicBackdropImageFrame(image, next)
        if (drawn) scheduleDynamicBackdropImageFrame(image)
      }, Math.max(16, image.frameDuration || 80))
    }

    async function drawDynamicBackdropImageFrame(image, frameIndex) {
      if (!image || image.disposed || !image.decoder) return false
      try {
        const result = await image.decoder.decode({ frameIndex })
        const frame = result.image
        if (image.disposed || !image.decoder) {
          frame.close()
          return false
        }
        const width = frame.displayWidth || frame.codedWidth || 0
        const height = frame.displayHeight || frame.codedHeight || 0
        if (width > 0 && height > 0) {
          if (image.canvas.width !== width) image.canvas.width = width
          if (image.canvas.height !== height) image.canvas.height = height
          const context = image.canvas.getContext('2d')
          context.clearRect(0, 0, width, height)
          context.drawImage(frame, 0, 0, width, height)
        }
        image.frameIndex = frameIndex
        image.frameDuration = frame.duration ? Math.max(16, frame.duration / 1000) : 80
        frame.close()
        return true
      } catch (error) {
        return false
      }
    }

    async function loadDynamicBackdropImage(image, sourceUrl, asset) {
      const token = ++image.loadToken
      image.sourceUrl = sourceUrl
      image.ready = false
      if (image.timer) {
        clearTimeout(image.timer)
        image.timer = null
      }
      if (image.decoder) {
        try { image.decoder.close() } catch (error) {}
        image.decoder = null
      }
      try {
        const response = await fetch(sourceUrl)
        const data = await response.arrayBuffer()
        if (image.disposed || token !== image.loadToken) return
        const name = String(asset && asset.name ? asset.name : '').toLowerCase()
        const type = (asset && asset.type)
          || (/\.gif$/.test(name) ? 'image/gif' : /\.webp$/.test(name) ? 'image/webp' : 'image/png')
        const decoder = new ImageDecoder({ data, type })
        await decoder.tracks.ready
        if (image.disposed || token !== image.loadToken) {
          decoder.close()
          return
        }
        const track = decoder.tracks.selectedTrack
        image.decoder = decoder
        image.frameCount = track && track.frameCount ? track.frameCount : 1
        image.frameIndex = 0
        const drawn = await drawDynamicBackdropImageFrame(image, 0)
        if (!drawn) throw new Error('animated image frame failed')
        image.ready = true
        const settings = state.settings || DEFAULT_SETTINGS
        if (settings.dynamicBackdropPaused !== true) scheduleDynamicBackdropImageFrame(image)
      } catch (error) {
        if (!image.disposed && token === image.loadToken) {
          image.ready = false
          image.canvas.style.display = 'none'
        }
      }
    }

    function applyDynamicBackdropImage() {
      const selection = activeBackdropSelection()
      const settings = state.settings || DEFAULT_SETTINGS
      const active = selection.animatedImageActive && selection.dynamicUrl
      if (!active) {
        if (dynamicBackdropImage) {
          if (dynamicBackdropImage.timer) {
            clearTimeout(dynamicBackdropImage.timer)
            dynamicBackdropImage.timer = null
          }
          dynamicBackdropImage.canvas.style.display = 'none'
        }
        return
      }
      if (!dynamicBackdropImage) {
        const canvas = document.createElement('canvas')
        canvas.className = 'dfy-dynamic-backdrop-canvas'
        canvas.setAttribute('aria-hidden', 'true')
        canvas.setAttribute('data-dfy-dynamic-backdrop', '')
        canvas.style.display = 'none'
        document.body.appendChild(canvas)
        dynamicBackdropImage = {
          canvas,
          sourceUrl: '',
          decoder: null,
          frameCount: 0,
          frameIndex: 0,
          frameDuration: 80,
          timer: null,
          loadToken: 0,
          ready: false,
          disposed: false,
        }
      }
      const image = dynamicBackdropImage
      image.canvas.style.display = 'block'
      if (image.sourceUrl !== selection.dynamicUrl) {
        void loadDynamicBackdropImage(image, selection.dynamicUrl, state.assets.themeBackdropDynamic)
      }
      if (image.ready) {
        if (settings.dynamicBackdropPaused === true) {
          if (image.timer) {
            clearTimeout(image.timer)
            image.timer = null
          }
        } else {
          scheduleDynamicBackdropImageFrame(image)
        }
      }
    }

    function handleDynamicBackdropAudioGesture() {
      if (!dynamicBackdropAudioBlocked || !dynamicBackdropVideo) return
      const settings = state.settings || DEFAULT_SETTINGS
      if (clampNumber(settings.dynamicBackdropVolume, 0, 100, 0) <= 0) return
      dynamicBackdropAudioBlocked = false
      dynamicBackdropVideo.muted = false
      const playback = dynamicBackdropVideo.play()
      if (playback && typeof playback.catch === 'function') {
        playback.catch(() => {
          if (!dynamicBackdropVideo) return
          dynamicBackdropAudioBlocked = true
          dynamicBackdropVideo.muted = true
        })
      }
    }

    function applyWorkspaceHeaderCustomization() {
      const header = document.querySelector('[data-sidebar-workspace-header]')
      if (!header) return
      const settings = state.settings || DEFAULT_SETTINGS
      const colors = settings.workspaceHeaderColors || {}
      const titleColor = isHexColor(colors.title) ? colors.title : ''
      if (titleColor) header.style.setProperty('--dfy-workspace-title-color', titleColor)
      else header.style.removeProperty('--dfy-workspace-title-color')
      for (const def of WORKSPACE_HEADER_ICON_DEFS) {
        const svg = header.querySelector(`svg[data-icon="${def.iconAttr}"]`)
        const button = svg ? svg.closest('button') : null
        if (!button) continue
        button.setAttribute('data-dfy-workspace-title-icon', def.id)
        const color = isHexColor(colors[def.id]) ? colors[def.id] : ''
        if (color) button.style.setProperty('--dfy-workspace-title-icon-color', color)
        else button.style.removeProperty('--dfy-workspace-title-icon-color')
        const asset = state.assets[def.assetKey]
        const iconUrl = asset && asset.url ? asset.url : ''
        button.classList.toggle('dfy-workspace-title-custom-icon', Boolean(iconUrl))
        if (iconUrl) button.style.setProperty('--dfy-workspace-title-icon-image', `url("${iconUrl}")`)
        else button.style.removeProperty('--dfy-workspace-title-icon-image')
      }
    }

    function applyAccountMenuCustomization() {
      const settings = state.settings || DEFAULT_SETTINGS
      const names = settings.accountMenuNames || {}
      for (const menu of document.querySelectorAll('[role="menu"]')) {
        const items = [...menu.querySelectorAll('button[role="menuitem"]')]
        const entries = items.map((button) => {
          const labelEl = button.querySelector('[class*="itemLabel"]')
          const original = labelEl ? (labelEl.textContent || '').trim() : ''
          return { button, labelEl, def: ACCOUNT_MENU_DEFS.find((item) => item.names.includes(original)) }
        })
        const hasSettings = entries.some((entry) => entry.def && entry.def.id === 'settings')
        const hasOther = entries.some((entry) => entry.def && entry.def.id !== 'settings')
        if (!hasSettings || !hasOther) {
          menu.removeAttribute('data-dfy-account-menu-surface')
          continue
        }
        menu.setAttribute('data-dfy-account-menu-surface', '')
        for (const entry of entries) {
          if (!entry.labelEl || !entry.def) continue
          entry.button.setAttribute('data-dfy-account-menu', entry.def.id)
          applyNameHost(entry.labelEl, names[entry.def.id] || '', 13, 20)
          const asset = state.assets[entry.def.assetKey]
          const iconUrl = asset && asset.url ? asset.url : ''
          entry.button.classList.toggle('dfy-account-menu-custom-icon', Boolean(iconUrl))
          if (iconUrl) entry.button.style.setProperty('--dfy-account-menu-icon', `url("${iconUrl}")`)
          else entry.button.style.removeProperty('--dfy-account-menu-icon')
        }
      }
    }

    function applySettingsNavCustomization() {
      const modal = document.querySelector('[data-shortcut-modal="settings"]')
      if (!modal) return
      const settings = state.settings || DEFAULT_SETTINGS
      const names = settings.settingsNavNames || {}
      for (const button of modal.querySelectorAll('nav button')) {
        const labelEl = button.querySelector('[class*="navLabel"]')
        if (!labelEl) continue
        const original = (labelEl.textContent || '').trim()
        const def = SETTINGS_NAV_DEFS.find((item) => item.names.includes(original))
        if (!def) {
          button.classList.remove('dfy-settings-nav-custom-icon')
          button.style.removeProperty('--dfy-settings-nav-icon')
          applyNameHost(labelEl, '', 14, 22)
          continue
        }
        button.setAttribute('data-dfy-settings-nav', def.id)
        applyNameHost(labelEl, names[def.id] || '', 14, 22)
        const asset = state.assets[def.assetKey]
        const iconUrl = asset && asset.url ? asset.url : ''
        button.classList.toggle('dfy-settings-nav-custom-icon', Boolean(iconUrl))
        if (iconUrl) button.style.setProperty('--dfy-settings-nav-icon', `url("${iconUrl}")`)
        else button.style.removeProperty('--dfy-settings-nav-icon')
      }
    }

    function applyUserAccountCustomization() {
      const trigger = document.querySelector('button[data-signed-out]')
        || document.querySelector('button[aria-label="账号菜单"], button[aria-label="Account menu"]')
      if (!trigger) return
      if (trigger.getAttribute('data-signed-out') === 'true') {
        const staleAvatar = trigger.querySelector('.dfy-user-avatar-img')
        if (staleAvatar) {
          staleAvatar.classList.remove('dfy-user-avatar-img', 'is-circle', 'is-square', 'has-frame', 'no-frame', 'has-custom-frame')
          staleAvatar.style.removeProperty('--dfy-user-avatar-frame-color')
          staleAvatar.style.removeProperty('--dfy-user-avatar-frame-image')
        }
        const staleName = trigger.querySelector('.dfy-user-avatar-name')
        if (staleName) {
          staleName.classList.remove('dfy-user-avatar-name', 'dfy-user-nameplate', 'has-nameplate-image')
          trigger.style.removeProperty('--dfy-user-nameplate-image')
        }
        return
      }
      const settings = state.settings || DEFAULT_SETTINGS
      const avatar = trigger.querySelector('[class*="avatar"]')
      const name = trigger.querySelector('span[class*="label"]')
      if (avatar) {
        const shape = settings.userAvatarShape === 'square' ? 'square' : 'circle'
        const frameOn = settings.userAvatarFrame !== false
        const customFrame = state.assets.userAvatarFrameImage
        const customUrl = frameOn && customFrame && customFrame.url ? customFrame.url : ''
        avatar.classList.add('dfy-user-avatar-img')
        avatar.classList.toggle('is-circle', shape === 'circle')
        avatar.classList.toggle('is-square', shape === 'square')
        avatar.classList.toggle('has-frame', frameOn)
        avatar.classList.toggle('no-frame', !frameOn)
        avatar.classList.toggle('has-custom-frame', Boolean(customUrl))
        avatar.style.setProperty('--dfy-user-avatar-frame-color', isHexColor(settings.userAvatarFrameColor)
          ? settings.userAvatarFrameColor
          : DEFAULT_SETTINGS.userAvatarFrameColor)
        if (customUrl) avatar.style.setProperty('--dfy-user-avatar-frame-image', `url("${customUrl}")`)
        else avatar.style.removeProperty('--dfy-user-avatar-frame-image')
      }
      if (name) {
        const plate = settings.userNameplate || DEFAULT_SETTINGS.userNameplate
        const plateImage = state.assets.userNameplateImage
        const plateImageUrl = plate.enabled !== false && plateImage && plateImage.url ? plateImage.url : ''
        name.classList.add('dfy-user-avatar-name')
        name.classList.toggle('dfy-user-nameplate', plate.enabled !== false)
        name.classList.toggle('has-nameplate-image', Boolean(plateImageUrl))
        trigger.style.setProperty('--dfy-user-nameplate-bg', isHexColor(plate.background)
          ? plate.background
          : 'var(--dsw-specific-menu)')
        trigger.style.setProperty('--dfy-user-nameplate-opacity', `${plate.backgroundOpacity}%`)
        trigger.style.setProperty('--dfy-user-nameplate-border', isHexColor(plate.borderColor)
          ? plate.borderColor
          : DEFAULT_SETTINGS.userNameplate.borderColor)
        if (isHexColor(plate.text)) trigger.style.setProperty('--dfy-user-nameplate-text', plate.text)
        else trigger.style.removeProperty('--dfy-user-nameplate-text')
        if (plateImageUrl) trigger.style.setProperty('--dfy-user-nameplate-image', `url("${plateImageUrl}")`)
        else trigger.style.removeProperty('--dfy-user-nameplate-image')
      }
    }

    function suffixSwitchLabel(kind) {
      const key = kind === 'access' ? 'modes.menuAccessSuffix' : 'modes.menuModeSuffix'
      if (pluginT) {
        try {
          const text = pluginT(key)
          if (text && text !== key) return text
        } catch (error) {}
      }
      return kind === 'access' ? '显示原权限名后缀' : '显示原模式名后缀'
    }

    function suffixSwitchChecked(kind) {
      const settings = state.settings || DEFAULT_SETTINGS
      return kind === 'access' ? settings.accessShowSuffix !== false : settings.modeShowSuffix !== false
    }

    function ensureMenuSuffixSwitch(menu, kind) {
      let row = menu.querySelector('[data-dfy-menu-suffix]')
      if (row && row.getAttribute('data-dfy-menu-suffix') !== kind) {
        row.remove()
        row = null
      }
      if (!row) {
        row = document.createElement('div')
        row.className = 'dfy-menu-suffix-row'
        row.setAttribute('data-dfy-menu-suffix', kind)
        const label = document.createElement('span')
        label.className = 'dfy-menu-suffix-label'
        const button = document.createElement('button')
        button.type = 'button'
        button.className = 'dfy-switch'
        button.setAttribute('role', 'switch')
        const track = document.createElement('span')
        track.className = 'dfy-switch-track'
        track.setAttribute('aria-hidden', 'true')
        const knob = document.createElement('span')
        knob.className = 'dfy-switch-knob'
        track.appendChild(knob)
        button.appendChild(track)
        const toggle = (event) => {
          event.preventDefault()
          event.stopPropagation()
          setTopValue(kind === 'access' ? 'accessShowSuffix' : 'modeShowSuffix', !suffixSwitchChecked(kind))
        }
        button.addEventListener('pointerdown', (event) => { event.stopPropagation() })
        button.addEventListener('click', toggle)
        row.append(label, button)
        menu.appendChild(row)
      }
      const label = row.querySelector('.dfy-menu-suffix-label')
      const button = row.querySelector('.dfy-switch')
      const text = suffixSwitchLabel(kind)
      if (label) label.textContent = text
      if (button) {
        button.setAttribute('aria-label', text)
        button.title = text
        button.setAttribute('aria-checked', suffixSwitchChecked(kind) ? 'true' : 'false')
        const icon = state.assets.suffixSwitchIcon
        if (icon && icon.url) {
          button.classList.add('has-knob-icon')
          button.style.setProperty('--dfy-switch-knob-icon', `url("${icon.url}")`)
        } else {
          button.classList.remove('has-knob-icon')
          button.style.removeProperty('--dfy-switch-knob-icon')
        }
      }
    }

    function applyMenuSuffixSwitches() {
      for (const menu of document.querySelectorAll('[role="menu"]')) {
        const buttons = [...menu.querySelectorAll('button[role="menuitem"]')]
        let modeMenu = false
        let accessMenu = false
        for (const button of buttons) {
          const nameEl = button.querySelector('[class*="itemName"]')
          if (nameEl && findAgentMode(nameEl.textContent)) {
            modeMenu = true
            break
          }
        }
        if (!modeMenu) {
          for (const button of buttons) {
            const labelEl = button.querySelector('[class*="optionLabelText"]') || button.querySelector('[class*="itemLabel"]')
            if (labelEl && findAccessMode(labelEl.textContent)) {
              accessMenu = true
              break
            }
          }
        }
        if (!modeMenu && !accessMenu) {
          const stale = menu.querySelector('[data-dfy-menu-suffix]')
          if (stale) stale.remove()
          continue
        }
        ensureMenuSuffixSwitch(menu, modeMenu ? 'mode' : 'access')
      }
    }

    function scheduleChromeScan() {
      if (chromeScanScheduled || !runtimeActive) return
      chromeScanScheduled = true
      chromeScanTimer = setTimeout(() => {
        chromeScanScheduled = false
        chromeScanTimer = null
        applyChromeCustomization()
      }, 80)
    }

    function refreshRuntime() {
      if (!runtimeActive) return
      renderRuntimeStyle()
      refreshRunning()
      applyChromeCustomization()
    }

    function clearOrphanRuntimeArtifacts() {
      for (const node of document.querySelectorAll('[data-dfy-running-custom], [data-dfy-adjust-button], [data-dfy-menu-suffix], [data-dfy-dynamic-backdrop]')) node.remove()
      dynamicBackdropVideo = null
      resetDynamicBackdropImage()
      dynamicBackdropAudioBlocked = false
      for (const node of document.querySelectorAll('[data-dfy-running-ready], [data-dfy-running-icon]')) {
        node.removeAttribute('data-dfy-running-ready')
        node.removeAttribute('data-dfy-running-icon')
      }
      for (const node of document.querySelectorAll(`#${STYLE_ID}, style[data-dafeiyu-studio]`)) {
        node.remove()
      }
    }

    function startRuntime() {
      if (runtimeActive || !document.body) return
      clearOrphanRuntimeArtifacts()
      runtimeActive = true
      runtimeStyle = document.createElement('style')
      runtimeStyle.id = STYLE_ID
      runtimeStyle.setAttribute('data-dafeiyu-studio', '')
      document.head.appendChild(runtimeStyle)
      renderRuntimeStyle()
      scanRunning()
      installAdjustOverlay()
      document.addEventListener('pointerdown', handleDynamicBackdropAudioGesture, true)
      applyChromeCustomization()
      runtimeObserver = new MutationObserver((records) => {
        let relevant = false
        for (const record of records) {
          for (const node of record.addedNodes) {
            if (node.nodeType === 1 && (node.matches('[data-chat-running]') || node.querySelector('[data-chat-running]'))) {
              relevant = true
              break
            }
          }
          if (relevant) break
          for (const node of record.removedNodes) {
            if (node.nodeType === 1 && (node.matches('[data-chat-running]') || node.querySelector('[data-chat-running]'))) {
              relevant = true
              break
            }
          }
          if (relevant) break
        }
        if (relevant) scheduleRunningScan()
      })
      runtimeObserver.observe(document.body, { childList: true, subtree: true })
      chromeObserver = new MutationObserver(scheduleChromeScan)
      chromeObserver.observe(document.body, { childList: true, subtree: true, characterData: true })
      runtimeHeadObserver = new MutationObserver((records) => {
        let relevant = false
        for (const record of records) {
          for (const node of record.addedNodes) {
            if (node.nodeType === 1 && node.matches && node.matches('style[data-plugin][data-path]')) {
              relevant = true
              break
            }
          }
          if (relevant) break
          for (const node of record.removedNodes) {
            if (node.nodeType === 1 && node.matches && node.matches('style[data-plugin][data-path]')) {
              relevant = true
              break
            }
          }
          if (relevant) break
        }
        if (relevant) refreshThemeCssResolution()
      })
      runtimeHeadObserver.observe(document.head, { childList: true })
    }

    function stopRuntime() {
      if (!runtimeActive) return
      runtimeActive = false
      if (runtimeObserver) {
        runtimeObserver.disconnect()
        runtimeObserver = null
      }
      if (runtimeHeadObserver) {
        runtimeHeadObserver.disconnect()
        runtimeHeadObserver = null
      }
      if (chromeObserver) {
        chromeObserver.disconnect()
        chromeObserver = null
      }
      if (chromeScanTimer !== null) {
        clearTimeout(chromeScanTimer)
        chromeScanTimer = null
        chromeScanScheduled = false
      }
      disposeRunningControllers()
      uninstallAdjustOverlay()
      document.removeEventListener('pointerdown', handleDynamicBackdropAudioGesture, true)
      if (dynamicBackdropVideo) {
        dynamicBackdropVideo.pause()
        dynamicBackdropVideo.remove()
        dynamicBackdropVideo = null
      }
      resetDynamicBackdropImage()
      clearAdjustTargetMarkers()
      if (runtimeStyle) {
        runtimeStyle.remove()
        runtimeStyle = null
      }
      releaseAssets()
    }

    // ---------------------------------------------------------------------
    // React settings page
    // ---------------------------------------------------------------------

    function StudioGlyph({ size = 18 }) {
      return h('svg', {
        viewBox: '0 0 36 36',
        width: size,
        height: size,
        'aria-hidden': 'true',
        focusable: 'false',
        style: { display: 'block' },
      },
      h('path', { d: 'M5.5 18.5h25c-.7 6.4-5 11.1-12.5 11.1S6.2 24.9 5.5 18.5Z', fill: '#2f6f9f' }),
      h('path', { d: 'M7 18.5c.8 2 4.7 3.2 11 3.2s10.2-1.2 11-3.2c-.6 6.2-4.8 10.7-11 10.7S7.6 24.7 7 18.5Z', fill: '#0f2a45', opacity: '.45' }),
      h('path', { d: 'M9.3 18.1c.9-5.1 4.4-8.1 8.7-8.1s7.8 3 8.7 8.1c-4.7 1.6-12.7 1.6-17.4 0Z', fill: '#fff8ea', stroke: '#d8c09a', strokeWidth: '1', strokeLinejoin: 'round' }),
      h('ellipse', { cx: '18', cy: '18.5', rx: '13', ry: '3.1', fill: 'none', stroke: '#e8c987', strokeWidth: '1.35' }),
      h('path', { d: 'M23.3 16.1 28.8 8.4', fill: 'none', stroke: '#e8c987', strokeWidth: '1.55', strokeLinecap: 'round' }),
      h('ellipse', { cx: '29.6', cy: '7.1', rx: '2', ry: '1.35', transform: 'rotate(30 29.6 7.1)', fill: '#f2d594', stroke: '#c79a54', strokeWidth: '.55' }))
    }

    function SectionGlyph({ size = 18 }) {
      const [, bump] = useReducer((value) => value + 1, 0)
      useEffect(() => subscribe(() => bump()), [])
      const asset = state.assets.sectionIcon
      if (asset && asset.url) {
        return h('img', {
          src: asset.url,
          alt: '',
          width: size,
          height: size,
          style: { display: 'block', objectFit: 'contain' },
        })
      }
      return h(StudioGlyph, { size })
    }

    function FieldRow(props) {
      return h('div', {
        className: 'dfy-studio-row',
        'data-dfy-anchor': props.anchor || undefined,
      },
        h('div', { className: 'dfy-studio-label' }, props.label),
        h('div', { className: 'dfy-studio-control' },
          props.children,
          props.hint ? h('p', { className: 'dfy-studio-hint' }, props.hint) : null
        )
      )
    }

    function SwitchControl({ checked, label, disabled = false, iconUrl = '', onChange, title }) {
      return h('button', {
        type: 'button',
        role: 'switch',
        className: 'dfy-switch' + (iconUrl ? ' has-knob-icon' : ''),
        'aria-checked': checked === true,
        'aria-label': label,
        title: title || label,
        disabled,
        style: iconUrl ? { '--dfy-switch-knob-icon': `url(${cssString(iconUrl)})` } : undefined,
        onClick: () => onChange(!checked),
      },
        h('span', { className: 'dfy-switch-track', 'aria-hidden': 'true' },
          h('span', { className: 'dfy-switch-knob' })
        )
      )
    }

    function StudioCard(props) {
      const [open, setOpen] = useState(props.defaultOpen === true)
      return h('details', {
        className: 'dfy-studio-card',
        'data-dfy-card': props.card || undefined,
        open,
        onToggle: (event) => setOpen(event.currentTarget.open),
      },
        h('summary', { className: 'dfy-studio-card-summary' },
          h('span', { className: 'dfy-studio-card-title' }, props.title),
          h('span', { className: 'dfy-studio-card-chevron', 'aria-hidden': 'true' })
        ),
        h('div', { className: 'dfy-studio-card-body' }, props.children)
      )
    }

    function FilePicker({ accept, label, onPick, disabled }) {
      const inputRef = useRef(null)
      return h(React.Fragment, null,
        h('input', {
          ref: inputRef,
          type: 'file',
          accept,
          style: { display: 'none' },
          tabIndex: -1,
          'aria-hidden': 'true',
          onChange: (event) => {
            const file = event.target.files && event.target.files[0]
            event.target.value = ''
            if (file) onPick(file)
          },
        }),
        h('button', {
          type: 'button',
          className: 'dfy-studio-button',
          disabled,
          onClick: () => {
            if (inputRef.current) inputRef.current.click()
          },
        }, label)
      )
    }

    function RangeControl({ value, min, max, step, unit, label, editHint, disabled = false, onChange }) {
      const [editing, setEditing] = useState(false)
      const [draft, setDraft] = useState('')
      const inputRef = useRef(null)
      const finishingRef = useRef(false)

      useEffect(() => {
        if (!editing || !inputRef.current) return
        inputRef.current.focus()
        inputRef.current.select()
      }, [editing])

      function startEditing() {
        if (disabled) return
        finishingRef.current = false
        setDraft(String(value))
        setEditing(true)
      }

      function finishEditing(commit) {
        if (finishingRef.current) return
        finishingRef.current = true
        if (commit) {
          const text = draft.trim()
          if (text !== '') {
            const parsed = Number(text.replace(',', '.'))
            if (Number.isFinite(parsed)) {
              const clamped = Math.min(max, Math.max(min, parsed))
              const next = step === 1 ? Math.round(clamped) : clamped
              if (next !== value) onChange(next)
            }
          }
        }
        setEditing(false)
      }

      return h('div', { className: disabled ? 'dfy-studio-range is-disabled' : 'dfy-studio-range' },
        h('input', {
          type: 'range',
          min,
          max,
          step,
          value,
          disabled,
          'aria-label': label,
          onChange: (event) => onChange(Number(event.target.value)),
        }),
        editing
          ? h(React.Fragment, null,
              h('input', {
                ref: inputRef,
                className: 'dfy-studio-value-input',
                type: 'number',
                min,
                max,
                step,
                value: draft,
                'aria-label': label,
                onChange: (event) => setDraft(event.target.value),
                onBlur: () => finishEditing(true),
                onKeyDown: (event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    finishEditing(true)
                  } else if (event.key === 'Escape') {
                    event.preventDefault()
                    finishEditing(false)
                  }
                },
              }),
              h('span', { className: 'dfy-studio-value-unit' }, unit)
            )
          : h('button', {
              type: 'button',
              className: 'dfy-studio-value',
              title: editHint,
              disabled,
              onDoubleClick: disabled ? undefined : startEditing,
            }, `${value}${unit}`)
      )
    }

    function TriStateControl({ value, label, options, onChange }) {
      const index = Math.max(0, options.findIndex((option) => option.value === value))
      const active = options[index] || options[0]
      return h('div', { className: 'dfy-tristate', role: 'group', 'aria-label': label },
        h('input', {
          type: 'range',
          min: 0,
          max: options.length - 1,
          step: 1,
          value: index,
          'aria-label': label,
          'aria-valuetext': active ? active.label : '',
          onChange: (event) => {
            const option = options[Number(event.target.value)]
            if (option) onChange(option.value)
          },
        }),
        h('div', { className: 'dfy-tristate-labels' },
          options.map((option, optionIndex) => h('button', {
            key: option.value,
            type: 'button',
            className: optionIndex === index ? 'dfy-tristate-label is-active' : 'dfy-tristate-label',
            'aria-pressed': optionIndex === index,
            onClick: () => onChange(option.value),
          }, option.label))
        )
      )
    }

    function PreviewFrame(props) {
      return h('div', { className: 'dfy-studio-preview-frame' },
        props.children
      )
    }

    function LogoAvatar({ src, className = '', size }) {
      const settings = state.settings || DEFAULT_SETTINGS
      const shape = settings.brandLogoShape === 'square' ? 'square' : 'circle'
      const frameOn = settings.brandLogoFrame !== false
      const bowOn = settings.brandLogoBow !== false
      const customFrame = state.assets.brandLogoFrameImage
      const customFrameUrl = customFrame && customFrame.url
      const frameColor = isHexColor(settings.brandLogoFrameColor)
        ? settings.brandLogoFrameColor
        : DEFAULT_SETTINGS.brandLogoFrameColor
      const bowColor = isHexColor(settings.brandLogoBowColor)
        ? settings.brandLogoBowColor
        : DEFAULT_SETTINGS.brandLogoBowColor
      const style = {
        '--dfy-logo-radius': shape === 'square' ? '12%' : '50%',
        '--dfy-logo-frame-lightest': mixHexColor(frameColor, '#ffffff', 0.72),
        '--dfy-logo-frame-light': mixHexColor(frameColor, '#fff3d4', 0.45),
        '--dfy-logo-frame-base': frameColor,
        '--dfy-logo-frame-dark': mixHexColor(frameColor, '#2b1908', 0.55),
        '--dfy-logo-bow-image': bowOn ? `url("${logoBowDataUri(bowColor)}")` : 'none',
      }
      if (size) style['--dfy-brand-logo-size'] = `${size}px`
      const classes = [
        'dfy-theme-logo-frame',
        shape === 'square' ? 'is-square' : 'is-circle',
        frameOn ? 'has-frame' : 'no-frame',
        frameOn && customFrameUrl ? 'has-custom-frame' : '',
        bowOn ? 'has-bow' : 'no-bow',
        className,
      ].filter(Boolean)
      return h('span', { className: classes.join(' '), style },
        h('img', {
          className: 'dfy-theme-brand-mark',
          src,
          alt: '',
          draggable: false,
        }),
        frameOn && customFrameUrl
          ? h('span', {
              className: 'dfy-theme-logo-frame-image',
              style: { backgroundImage: `url("${customFrameUrl}")` },
            })
          : null
      )
    }

    function currentStatusAvatarConfig() {
      const settings = state.settings || DEFAULT_SETTINGS
      const shape = settings.thinking.iconShape === 'circle' ? 'circle' : 'square'
      const frameOn = settings.thinking.iconFrame === true
      const frameColor = isHexColor(settings.thinking.iconFrameColor)
        ? settings.thinking.iconFrameColor
        : DEFAULT_SETTINGS.thinking.iconFrameColor
      const customFrame = state.assets.statusFrameImage
      const customFrameUrl = frameOn && customFrame && customFrame.url ? customFrame.url : ''
      return {
        shape,
        frameOn,
        frameColor,
        customFrameUrl,
        frameImage: statusFrameDataUri(shape, frameColor),
      }
    }

    function statusAvatarClasses(cfg) {
      return [
        'dfy-theme-status-avatar',
        cfg.shape === 'circle' ? 'is-circle' : 'is-square',
        cfg.frameOn ? 'has-frame' : 'no-frame',
        cfg.customFrameUrl ? 'has-custom-frame' : '',
      ].filter(Boolean).join(' ')
    }

    function StatusAvatar({ src, className = '' }) {
      const cfg = currentStatusAvatarConfig()
      const classes = statusAvatarClasses(cfg)
      return h('span', {
        className: [classes, className].filter(Boolean).join(' '),
        style: { '--dfy-status-frame-image': `url("${cfg.frameImage}")` },
      },
        h('img', { src, alt: '', draggable: false }),
        cfg.customFrameUrl
          ? h('span', {
              className: 'dfy-theme-status-avatar-frame',
              style: { backgroundImage: `url("${cfg.customFrameUrl}")` },
            })
          : null
      )
    }

    function cropTargetAspect(key) {
      const target = CROP_TARGETS[key]
      if (!target) return 1
      try {
        const element = document.querySelector(target.selector)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.width > 10 && rect.height > 10) return rect.width / rect.height
        }
      } catch (error) {}
      return target.fallback
    }

    function CropDialog({ t, asset, label, aspect, busy, onCancel, onConfirm }) {
      const [natural, setNatural] = useState(null)
      const [crop, setCrop] = useState(null)
      const [zoom, setZoom] = useState(100)
      const [localError, setLocalError] = useState('')
      const imageRef = useRef(null)
      const dragRef = useRef(null)
      const targetAspect = aspect > 0 ? aspect : 1
      const isAnimated = asset.type === 'image/gif' || asset.type === 'image/apng'

      function maxCrop(width, height) {
        const sourceAspect = width / height
        const widthFraction = sourceAspect >= targetAspect ? targetAspect / sourceAspect : 1
        const heightFraction = sourceAspect >= targetAspect ? 1 : sourceAspect / targetAspect
        return { x: (1 - widthFraction) / 2, y: (1 - heightFraction) / 2, w: widthFraction, h: heightFraction }
      }

      function handleLoad(event) {
        const image = event.currentTarget
        if (!image.naturalWidth || !image.naturalHeight) return
        setNatural({ w: image.naturalWidth, h: image.naturalHeight })
        setCrop(maxCrop(image.naturalWidth, image.naturalHeight))
        setZoom(100)
      }

      function changeZoom(value) {
        const percent = Math.max(15, Math.min(100, Number(value) || 100))
        if (!natural) return
        const maximum = maxCrop(natural.w, natural.h)
        const scale = percent / 100
        const width = maximum.w * scale
        const height = maximum.h * scale
        setCrop((current) => {
          const centerX = (current ? current.x + current.w / 2 : maximum.x + maximum.w / 2)
          const centerY = (current ? current.y + current.h / 2 : maximum.y + maximum.h / 2)
          return {
            x: Math.min(1 - width, Math.max(0, centerX - width / 2)),
            y: Math.min(1 - height, Math.max(0, centerY - height / 2)),
            w: width,
            h: height,
          }
        })
        setZoom(percent)
      }

      function startDrag(event) {
        if (!crop || busy) return
        event.preventDefault()
        if (event.currentTarget.setPointerCapture) event.currentTarget.setPointerCapture(event.pointerId)
        dragRef.current = { startX: event.clientX, startY: event.clientY, crop }
      }

      function moveDrag(event) {
        const drag = dragRef.current
        const image = imageRef.current
        if (!drag || !image) return
        const rect = image.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        const dx = (event.clientX - drag.startX) / rect.width
        const dy = (event.clientY - drag.startY) / rect.height
        setCrop({
          ...drag.crop,
          x: Math.min(1 - drag.crop.w, Math.max(0, drag.crop.x + dx)),
          y: Math.min(1 - drag.crop.h, Math.max(0, drag.crop.y + dy)),
        })
      }

      function endDrag(event) {
        dragRef.current = null
        if (event.currentTarget.releasePointerCapture) {
          try { event.currentTarget.releasePointerCapture(event.pointerId) } catch (error) {}
        }
      }

      async function handleConfirm() {
        if (!crop || !natural || busy) return
        setLocalError('')
        const image = imageRef.current
        const sourceX = Math.max(0, Math.round(crop.x * natural.w))
        const sourceY = Math.max(0, Math.round(crop.y * natural.h))
        const sourceWidth = Math.max(1, Math.min(natural.w - sourceX, Math.round(crop.w * natural.w)))
        const sourceHeight = Math.max(1, Math.min(natural.h - sourceY, Math.round(crop.h * natural.h)))
        const canvas = document.createElement('canvas')
        canvas.width = sourceWidth
        canvas.height = sourceHeight
        const context = canvas.getContext('2d')
        if (!context) {
          setLocalError(t('asset.cropError'))
          return
        }
        context.imageSmoothingEnabled = true
        context.imageSmoothingQuality = 'high'
        context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, sourceWidth, sourceHeight)
        let blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.95))
        let extension = 'webp'
        let type = 'image/webp'
        if (!blob) {
          blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
          extension = 'png'
          type = 'image/png'
        }
        if (!blob) {
          setLocalError(t('asset.cropError'))
          return
        }
        const base = (asset.name || 'background').replace(/\.[^.]+$/, '') || 'background'
        const file = new File([blob], `${base}-crop.${extension}`, { type })
        try {
          await onConfirm(file)
        } catch (error) {
          setLocalError(t('asset.cropError'))
        }
      }

      return h('div', { className: 'dfy-crop-overlay' },
        h('div', {
          className: 'dfy-crop-panel',
          role: 'dialog',
          'aria-modal': 'true',
          'aria-label': t('asset.cropTitle'),
        },
        h('div', { className: 'dfy-crop-head' },
          h('h3', null, `${t('asset.cropTitle')} · ${label}`),
          h('p', null, t('asset.cropHint'))
        ),
        h('div', { className: 'dfy-crop-stage' },
          h('div', { className: 'dfy-crop-canvas' },
            h('img', {
              ref: imageRef,
              src: asset.url,
              alt: '',
              draggable: false,
              onLoad: handleLoad,
            }),
            crop ? h('div', {
              className: 'dfy-crop-selection',
              style: {
                left: `${crop.x * 100}%`,
                top: `${crop.y * 100}%`,
                width: `${crop.w * 100}%`,
                height: `${crop.h * 100}%`,
              },
              onPointerDown: startDrag,
              onPointerMove: moveDrag,
              onPointerUp: endDrag,
              onPointerCancel: endDrag,
            }) : null
          )
        ),
        crop ? h('label', { className: 'dfy-crop-zoom' },
          h('span', null, t('asset.cropZoom')),
          h('input', {
            type: 'range',
            min: 15,
            max: 100,
            step: 1,
            value: zoom,
            'aria-label': t('asset.cropZoom'),
            onChange: (event) => changeZoom(event.target.value),
          }),
          h('output', null, `${zoom}%`)
        ) : null,
        isAnimated ? h('p', { className: 'dfy-crop-warning' }, t('asset.cropAnimated')) : null,
        localError ? h('p', { className: 'dfy-crop-error' }, localError) : null,
        h('div', { className: 'dfy-crop-actions' },
          h('button', {
            type: 'button',
            className: 'dfy-studio-button',
            disabled: busy,
            onClick: onCancel,
          }, t('asset.cropCancel')),
          h('button', {
            type: 'button',
            className: 'dfy-studio-button',
            disabled: busy || !crop,
            onClick: handleConfirm,
          }, busy ? t('asset.cropBusy') : t('asset.cropConfirm'))
        )
      ))
    }

    function SegmentedControl({ value, options, label, onChange }) {
      return h('div', { className: 'dfy-studio-segment', role: 'group', 'aria-label': label },
        options.map((option) => h('button', {
          key: option.value,
          type: 'button',
          className: option.value === value
            ? 'dfy-studio-segment-button is-active'
            : 'dfy-studio-segment-button',
          'aria-pressed': option.value === value,
          onClick: () => onChange(option.value),
        }, option.label))
      )
    }

    function ThemeSourceEditor({ t, title, hint, value, onSave, json = false }) {
      const [draft, setDraft] = useState(value)
      const [error, setError] = useState('')
      useEffect(() => {
        setDraft(value)
        setError('')
      }, [value])
      function save() {
        let next = draft
        if (json) {
          try {
            next = JSON.parse(draft)
          } catch (parseError) {
            setError(t('theme.jsonError'))
            return
          }
          if (!next || typeof next !== 'object' || Array.isArray(next)) {
            setError(t('theme.jsonError'))
            return
          }
        }
        setError('')
        onSave(next)
      }
      return h(StudioCard, { title },
        h('div', { className: 'dfy-studio-source' },
          h('p', { className: 'dfy-studio-hint' }, hint),
          h('textarea', {
            value: draft,
            spellCheck: false,
            'aria-label': title,
            onChange: (event) => setDraft(event.target.value),
          }),
          error ? h('div', { className: 'dfy-studio-error', role: 'alert' }, error) : null,
          h('div', { className: 'dfy-studio-editor-actions' },
            h('button', {
              type: 'button',
              className: 'dfy-studio-button',
              onClick: save,
            }, t('theme.save'))
          )
        )
      )
    }

    function themePaletteColors(theme) {
      const colors = []
      const seen = new Set()
      const add = (value) => {
        if (!isHexColor(value)) return
        const normalized = value.toLowerCase()
        if (seen.has(normalized)) return
        seen.add(normalized)
        colors.push(normalized)
      }
      const variables = theme && theme.appearance && theme.appearance.variables
      for (const value of Object.values(variables || {})) {
        if (typeof value === 'string') add(value)
        else if (value && typeof value === 'object') {
          add(value.light)
          add(value.dark)
        }
      }
      for (const value of COLOR_PALETTE) add(value)
      return colors
    }

    function hexToRgb(hex) {
      const match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || '')
      if (!match) return { r: 0, g: 0, b: 0 }
      return {
        r: parseInt(match[1], 16) / 255,
        g: parseInt(match[2], 16) / 255,
        b: parseInt(match[3], 16) / 255,
      }
    }

    function rgbToHex(r, g, b) {
      const channel = (value) => Math.max(0, Math.min(255, Math.round(value * 255)))
        .toString(16)
        .padStart(2, '0')
      return `#${channel(r)}${channel(g)}${channel(b)}`
    }

    function cssColorToHex(value, fallback) {
      if (isHexColor(value)) return value.toLowerCase()
      if (typeof value !== 'string') return fallback
      const match = /^rgba?\(([^)]+)\)$/i.exec(value.trim())
      if (!match) return fallback
      const channels = match[1].split(',').map((part) => Number.parseFloat(part.trim()))
      if (channels.length < 3 || channels.slice(0, 3).some((part) => !Number.isFinite(part))) return fallback
      return rgbToHex(channels[0] / 255, channels[1] / 255, channels[2] / 255)
    }

    function firstFrameTimeout(ms) {
      return new Promise((_, reject) => setTimeout(() => reject(new Error('first frame timeout')), ms))
    }

    async function mediaPreviewUrl(sourceUrl, asset) {
      if (!sourceUrl) return ''
      const videoLike = isVideoAsset(asset)
      let canvas
      if (videoLike) {
        const video = document.createElement('video')
        video.muted = true
        video.playsInline = true
        video.preload = 'auto'
        const loaded = new Promise((resolve, reject) => {
          video.addEventListener('loadeddata', resolve, { once: true })
          video.addEventListener('error', () => reject(video.error || new Error('video load failed')), { once: true })
        })
        try {
          video.src = sourceUrl
          video.load()
          await Promise.race([loaded, firstFrameTimeout(12000)])
          if (!video.videoWidth || !video.videoHeight) return ''
          try {
            video.currentTime = 0.001
            await Promise.race([
              new Promise((resolve) => video.addEventListener('seeked', resolve, { once: true })),
              firstFrameTimeout(1000),
            ])
          } catch (error) {
            // The loaded first frame is still usable when seeking is not supported.
          }
          const scale = Math.min(1, 480 / video.videoWidth)
          canvas = document.createElement('canvas')
          canvas.width = Math.max(1, Math.round(video.videoWidth * scale))
          canvas.height = Math.max(1, Math.round(video.videoHeight * scale))
          canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height)
        } catch (error) {
          return ''
        } finally {
          video.pause()
          video.removeAttribute('src')
          video.load()
        }
      } else {
        const image = new Image()
        image.decoding = 'async'
        try {
          await new Promise((resolve, reject) => {
            image.onload = resolve
            image.onerror = () => reject(new Error('image load failed'))
            image.src = sourceUrl
          })
          if (!image.naturalWidth || !image.naturalHeight) return ''
          const scale = Math.min(1, 480 / image.naturalWidth)
          canvas = document.createElement('canvas')
          canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
          canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
          canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
        } catch (error) {
          return ''
        }
      }
      try {
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.86))
        return blob ? URL.createObjectURL(blob) : ''
      } catch (error) {
        return ''
      }
    }

    function themePreviewFallback(themeKey, theme) {
      if (themeKey === BUILTIN_ORIGINAL_KEY) return '#000000'
      if (themeKey === BUILTIN_PARCHMENT_KEY) return '#8b5a2b'
      const variables = theme && theme.appearance && theme.appearance.variables
      const primary = variables && variables['--dsw-alias-state-business-primary']
      const dark = typeof document !== 'undefined' && document.body
        && document.body.hasAttribute('data-ds-dark-theme')
      let raw = primary
      if (primary && typeof primary === 'object') {
        raw = dark ? (primary.dark || primary.light) : (primary.light || primary.dark)
      }
      return cssColorToHex(raw, themeKey === DEFAULT_THEME_KEY ? '#0b1c2f' : '#1a1a1a')
    }

    function sampleBackgroundHex(element, fallback) {
      if (!element || typeof getComputedStyle !== 'function') return fallback
      const computed = getComputedStyle(element).backgroundColor || ''
      const match = /^rgba?\(([^)]+)\)$/i.exec(computed.trim())
      if (!match) return fallback
      const channels = match[1].split(',').map((part) => Number.parseFloat(part.trim()))
      if (channels.length < 3 || channels.slice(0, 3).some((part) => !Number.isFinite(part))) return fallback
      return rgbToHex(channels[0] / 255, channels[1] / 255, channels[2] / 255)
    }

    function hexToHsv(hex) {
      const { r, g, b } = hexToRgb(hex)
      const maximum = Math.max(r, g, b)
      const minimum = Math.min(r, g, b)
      const delta = maximum - minimum
      let hue = 0
      if (delta) {
        if (maximum === r) hue = ((g - b) / delta) % 6
        else if (maximum === g) hue = (b - r) / delta + 2
        else hue = (r - g) / delta + 4
        hue *= 60
        if (hue < 0) hue += 360
      }
      return {
        h: hue,
        s: maximum === 0 ? 0 : delta / maximum,
        v: maximum,
      }
    }

    function hsvToHex(h, s, v) {
      const hue = ((h % 360) + 360) % 360
      const saturation = Math.max(0, Math.min(1, s))
      const value = Math.max(0, Math.min(1, v))
      const chroma = value * saturation
      const section = hue / 60
      const x = chroma * (1 - Math.abs((section % 2) - 1))
      let r = 0
      let g = 0
      let b = 0
      if (section < 1) [r, g, b] = [chroma, x, 0]
      else if (section < 2) [r, g, b] = [x, chroma, 0]
      else if (section < 3) [r, g, b] = [0, chroma, x]
      else if (section < 4) [r, g, b] = [0, x, chroma]
      else if (section < 5) [r, g, b] = [x, 0, chroma]
      else [r, g, b] = [chroma, 0, x]
      const offset = value - chroma
      return rgbToHex(r + offset, g + offset, b + offset)
    }

    function ColorPickerDialog({ t, label, value, palette, onCancel, onConfirm }) {
      const [hsv, setHsv] = useState(() => hexToHsv(value))
      const dragRef = useRef(false)
      const color = hsvToHex(hsv.h, hsv.s, hsv.v)

      useEffect(() => {
        function handleKeyDown(event) {
          if (event.key === 'Escape') onCancel()
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
      }, [onCancel])

      function pickFromPointer(event) {
        const rect = event.currentTarget.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        const saturation = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
        const brightness = 1 - Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
        setHsv((current) => ({ ...current, s: saturation, v: brightness }))
      }

      function startDragging(event) {
        dragRef.current = true
        if (event.currentTarget.setPointerCapture) {
          try { event.currentTarget.setPointerCapture(event.pointerId) } catch (error) {}
        }
        pickFromPointer(event)
      }

      function drag(event) {
        if (dragRef.current) pickFromPointer(event)
      }

      function stopDragging(event) {
        dragRef.current = false
        if (event.currentTarget.releasePointerCapture) {
          try { event.currentTarget.releasePointerCapture(event.pointerId) } catch (error) {}
        }
      }

      return h('div', { className: 'dfy-crop-overlay' },
        h('div', {
          className: 'dfy-crop-panel dfy-studio-color-dialog',
          role: 'dialog',
          'aria-modal': 'true',
          'aria-label': `${t('colors.spectrum.title')} · ${label}`,
        },
          h('div', { className: 'dfy-crop-head' },
            h('h3', null, t('colors.spectrum.title')),
            h('p', null, t('colors.spectrum.hint'))
          ),
          h('div', {
            className: 'dfy-studio-spectrum-field',
            style: { backgroundColor: `hsl(${Math.round(hsv.h)} 100% 50%)` },
            role: 'slider',
            'aria-label': t('colors.spectrum.area'),
            'aria-valuetext': color,
            onPointerDown: startDragging,
            onPointerMove: drag,
            onPointerUp: stopDragging,
            onPointerCancel: stopDragging,
            onLostPointerCapture: () => { dragRef.current = false },
          },
            h('span', {
              className: 'dfy-studio-spectrum-marker',
              style: { left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%` },
            })
          ),
          h('input', {
            type: 'range',
            className: 'dfy-studio-hue',
            min: 0,
            max: 360,
            step: 1,
            value: Math.round(hsv.h),
            'aria-label': t('colors.spectrum.hue'),
            onChange: (event) => setHsv((current) => ({ ...current, h: Number(event.target.value) })),
          }),
          h('div', { className: 'dfy-studio-color-preview' },
            h('span', {
              className: 'dfy-studio-color-preview-dot',
              style: { backgroundColor: color },
            }),
            h('output', null, color.toUpperCase())
          ),
          h('div', { className: 'dfy-studio-dialog-palette' },
            h('p', { className: 'dfy-studio-hint' }, t('colors.spectrum.quick')),
            h('div', { className: 'dfy-studio-swatches' },
              palette.map((swatch) => h('button', {
                key: swatch,
                type: 'button',
                title: swatch,
                'aria-label': `${label} ${swatch}`,
                style: { backgroundColor: swatch },
                onClick: () => setHsv(hexToHsv(swatch)),
              }))
            )
          ),
          h('div', { className: 'dfy-crop-actions' },
            h('button', {
              type: 'button',
              className: 'dfy-studio-button',
              onClick: onCancel,
            }, t('colors.spectrum.cancel')),
            h('button', {
              type: 'button',
              className: 'dfy-studio-button',
              onClick: () => onConfirm(color),
            }, t('colors.spectrum.confirm'))
          )
        )
      )
    }

    function ColorField({
      t,
      label,
      value,
      fallback = '#deba75',
      previewColor = '',
      allowInherit = false,
      inheritLabel = '',
      clearLabel = '',
      palette = COLOR_PALETTE,
      onChange,
    }) {
      const [spectrumOpen, setSpectrumOpen] = useState(false)
      const [spectrumSeed, setSpectrumSeed] = useState(fallback)
      const previewRef = useRef(null)
      const activeColor = isHexColor(value) ? value : fallback
      const inherited = allowInherit && !value
      const effectivePreview = value || previewColor || fallback
      function openSpectrum() {
        setSpectrumSeed(sampleBackgroundHex(previewRef.current, activeColor))
        setSpectrumOpen(true)
      }
      return h('div', { className: 'dfy-studio-color-field' },
        h('div', { className: 'dfy-studio-color' },
          inherited
            ? h('span', { className: 'dfy-studio-inherit-chip', title: inheritLabel || t('colors.inherit') }, inheritLabel || t('colors.inherit'))
            : (value ? h('output', null, value) : null),
          allowInherit && value
            ? h('button', {
              type: 'button',
              className: 'dfy-studio-clear',
              onClick: () => onChange(''),
            }, clearLabel || t('colors.followTheme'))
            : null
        ),
        h('details', { className: 'dfy-studio-palette' },
          h('summary', { title: value || t('colors.inherit') },
            h('span', {
              ref: previewRef,
              className: 'dfy-studio-quick-dot',
              style: { backgroundColor: effectivePreview },
            }),
            h('span', null, t('colors.palette')),
            h('span', { className: 'dfy-studio-palette-chevron', 'aria-hidden': 'true' })
          ),
          h('div', { className: 'dfy-studio-palette-body' },
            h('button', {
              type: 'button',
              className: 'dfy-studio-spectrum-trigger',
              title: t('colors.spectrum.trigger'),
              'aria-label': `${t('colors.spectrum.trigger')} · ${label}`,
              onClick: openSpectrum,
            },
              h('span', {
                className: 'dfy-studio-spectrum-dot',
                style: { backgroundColor: effectivePreview },
              }),
              h('span', null, t('colors.spectrum.trigger'))
            ),
            h('div', { className: 'dfy-studio-swatches' },
              palette.map((color) => h('button', {
                key: color,
                type: 'button',
                title: color,
                'aria-label': `${label} ${color}`,
                style: { backgroundColor: color },
                onClick: (event) => {
                  onChange(color)
                  const details = event.currentTarget.closest('details')
                  if (details) details.open = false
                },
              }))
            ),
            h('p', { className: 'dfy-studio-hint' }, t('colors.paletteHint'))
          )
        ),
        spectrumOpen ? h(ColorPickerDialog, {
          t,
          label,
          value: spectrumSeed,
          palette,
          onCancel: () => setSpectrumOpen(false),
          onConfirm: (color) => {
            setSpectrumOpen(false)
            onChange(color)
          },
        }) : null
      )
    }

    function SettingsPage({ t, close, sendThemeAiPrompt }) {
      const [, bump] = useReducer((value) => value + 1, 0)
      const [error, setError] = useState('')
      const [busy, setBusy] = useState('')
      const [cropTarget, setCropTarget] = useState(null)
      const [legacyThemeActive, setLegacyThemeActive] = useState(false)
      const [themeDialog, setThemeDialog] = useState(null)
      const [newThemeName, setNewThemeName] = useState('')
      const [aiIdea, setAiIdea] = useState('')
      const [aiBusy, setAiBusy] = useState(false)
      const [themeDialogError, setThemeDialogError] = useState('')
      const [themeDialogBusy, setThemeDialogBusy] = useState(false)
      const [batchTargets, setBatchTargets] = useState([])
      const [batchColor, setBatchColor] = useState('#2b75b2')
      const [batchOpacity, setBatchOpacity] = useState(100)
      const [batchBlur, setBatchBlur] = useState(0)
      const [themePreviews, setThemePreviews] = useState({})
      useEffect(() => subscribe(() => bump()), [])
      useEffect(() => {
        const legacyStyle = [...document.querySelectorAll('style')].some(
          (element) => (element.textContent || '').includes('/* dsh-custom-themes */'),
        )
        const legacySection = [...document.querySelectorAll('button')].some(
          (element) => (element.textContent || '').trim() === '自定义主题',
        )
        setLegacyThemeActive(legacyStyle || legacySection)
      }, [])
      const settings = state.settings
      const assets = state.assets
      const theme = activeThemeRecord() || { appearance: normalizeThemeAppearance({}) }
      const themeAppearance = theme.appearance
      const colorPalette = themePaletteColors(theme)
      const themeKeys = Object.keys(state.themes).sort((a, b) => {
        const order = [DEFAULT_THEME_KEY, ...Object.keys(AI_THEME_PACK.themes || {}), BUILTIN_ORIGINAL_KEY, BUILTIN_PARCHMENT_KEY]
        const left = order.indexOf(a)
        const right = order.indexOf(b)
        return (left === -1 ? 99 : left) - (right === -1 ? 99 : right) || a.localeCompare(b)
      })
      const themeSignature = themeKeys.join('|')
      const activeBackdropUrl = assets.themeBackdrop && assets.themeBackdrop.url
      const activeDynamicAsset = assets.themeBackdropDynamic
      const activeDynamicUrl = activeDynamicAsset && activeDynamicAsset.url
      const activeBackdropMotion = settings.backgroundMotion === true

      useEffect(() => {
        let cancelled = false
        const created = []
        setThemePreviews({})
        ;(async () => {
          const next = {}
          for (const key of themeKeys) {
            if (cancelled) break
            try {
              if (key === state.activeThemeKey) {
                if (activeBackdropMotion && activeDynamicUrl) {
                  const preview = await mediaPreviewUrl(activeDynamicUrl, activeDynamicAsset)
                  if (preview) {
                    created.push(preview)
                    next[key] = preview
                    continue
                  }
                }
                if (activeBackdropUrl) {
                  next[key] = activeBackdropUrl
                  continue
                }
                continue
              }
              const preset = state.presets[key] || {}
              if (preset.backgroundMotion === true) {
                const dynamicRecord = await dbGet(assetDbKey(key, 'themeBackdropDynamic'))
                if (dynamicRecord && dynamicRecord.blob instanceof Blob) {
                  const sourceUrl = URL.createObjectURL(dynamicRecord.blob)
                  created.push(sourceUrl)
                  const preview = await mediaPreviewUrl(sourceUrl, dynamicRecord)
                  if (preview) {
                    created.push(preview)
                    next[key] = preview
                    continue
                  }
                }
              }
              const record = await dbGet(assetDbKey(key, 'themeBackdrop'))
              if (record && record.blob instanceof Blob) {
                const url = URL.createObjectURL(record.blob)
                created.push(url)
                next[key] = url
              }
            } catch (error) {
              console.warn('[dafeiyu-studio] could not load theme preview', key, error)
            }
          }
          if (!cancelled) setThemePreviews(next)
        })()
        return () => {
          cancelled = true
          for (const url of created) URL.revokeObjectURL(url)
        }
      }, [themeSignature, state.activeThemeKey, activeBackdropUrl, activeDynamicUrl, activeBackdropMotion])

      function toggleBatchTarget(key, checked) {
        setBatchTargets((current) => {
          if (checked) return current.includes(key) ? current : [...current, key]
          return current.filter((item) => item !== key)
        })
      }

      function applyBatchStyle(kind) {
        if (!batchTargets.length) return
        const selected = new Set(batchTargets)
        const next = { ...settings }
        const applyColor = kind === 'color' || kind === 'all'
        const applyOpacity = kind === 'opacity' || kind === 'all'
        const applyBlur = kind === 'blur' || kind === 'all'
        if (applyColor && !isHexColor(batchColor)) {
          if (kind === 'color') return
        } else if (applyColor) {
          const uiColors = { ...settings.uiColors }
          for (const target of BATCH_STYLE_TARGETS) {
            if (selected.has(target.key)) uiColors[target.colorKey] = batchColor
          }
          next.uiColors = uiColors
        }
        if (applyOpacity) {
          for (const target of BATCH_STYLE_TARGETS) {
            if (selected.has(target.key)) next[target.opacityKey] = batchOpacity
          }
        }
        if (applyBlur) {
          for (const target of BATCH_STYLE_TARGETS) {
            if (selected.has(target.key)) next[target.blurKey] = batchBlur
          }
        }
        commitSettings(next)
      }

      async function pickAsset(key, file) {
        setError('')
        const mediaKey = key === 'themeBackdropDynamic'
        if (mediaKey ? !isAllowedMedia(file) : !isAllowedImage(file)) {
          setError(t('error.type'))
          return
        }
        if (key === 'suffixSwitchIcon' && !(await isStaticImage(file))) {
          setError(t('error.staticImage'))
          return
        }
        const maxBytes = mediaKey && isVideoFile(file) ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES
        if (file.size > maxBytes) {
          setError(t('error.size'))
          return
        }
        setBusy(key)
        try {
          await replaceAsset(key, file)
        } catch (error) {
          console.error('[dafeiyu-studio] failed to save image', error)
          setError(t('error.storage'))
        } finally {
          setBusy('')
        }
      }

      async function pickFont(key, file) {
        setError('')
        if (!isAllowedFont(file)) {
          setError(t('error.fontType'))
          return
        }
        if (file.size > MAX_FONT_BYTES) {
          setError(t('error.fontSize'))
          return
        }
        setBusy(key)
        try {
          await replaceAsset(key, file)
        } catch (error) {
          console.error('[dafeiyu-studio] failed to save font', error)
          setError(t('error.fontStorage'))
        } finally {
          setBusy('')
        }
      }

      async function clearAsset(key) {
        setError('')
        setBusy(key)
        try {
          await removeAsset(key)
        } catch (error) {
          console.error('[dafeiyu-studio] failed to clear image', error)
          setError(t('error.storage'))
        } finally {
          setBusy('')
        }
      }

      function openCrop(key, asset, label) {
        setError('')
        setCropTarget({ key, asset, label, aspect: cropTargetAspect(key) })
      }

      async function saveCrop(file) {
        if (!cropTarget) return
        const target = cropTarget
        setError('')
        setBusy(target.key)
        try {
          await replaceAsset(target.key, file)
          setCropTarget(null)
        } catch (error) {
          console.error('[dafeiyu-studio] failed to save cropped image', error)
          setError(t('error.storage'))
          throw error
        } finally {
          setBusy('')
        }
      }

      const icon = assets.statusIcon
      const environmentBackground = assets.rightPanelBackground
      const composerBackground = assets.composerBackground
      const rightSidebarBackground = assets.rightSidebarBackground
      const settingsBackground = assets.settingsBackground
      const cornerBackground = assets.cornerBackground
      const composerSendDefault = assets.composerSendDefault
      const composerSendReady = assets.composerSendReady
      const composerSendSending = assets.composerSendSending
      const composerSendStop = assets.composerSendStop
      const composerSendRetry = assets.composerSendRetry
      const sectionIcon = assets.sectionIcon
      const brandLogoFrameImage = assets.brandLogoFrameImage
      const statusFrameImage = assets.statusFrameImage
      const rightGuideFilesIcon = assets.rightGuideFilesIcon
      const rightGuideTerminalIcon = assets.rightGuideTerminalIcon
      const rightGuideMoreIcon = assets.rightGuideMoreIcon
      const brandFont = assets.brandFont
      const suffixSwitchIcon = assets.suffixSwitchIcon
      const brandNameplateImage = assets.brandNameplateImage
      const userAvatarFrameImage = assets.userAvatarFrameImage
      const userNameplateImage = assets.userNameplateImage
      const userNameFont = assets.userNameFont
      const globalFont = assets.globalFont
      const dynamicBackdrop = assets.themeBackdropDynamic

      function assetField(key, asset, label, hint, previewClass = 'dfy-studio-bg-preview') {
        return h(FieldRow, { label, hint },
          h('div', { className: 'dfy-studio-asset' },
            h(PreviewFrame, null,
              asset
                ? (key === 'brandLogo'
                    ? h(LogoAvatar, { src: asset.url, className: 'dfy-studio-logo-preview' })
                    : isVideoAsset(asset)
                      ? h('video', {
                          className: previewClass,
                          src: asset.url,
                          muted: true,
                          loop: true,
                          autoPlay: true,
                          playsInline: true,
                          'aria-hidden': 'true',
                        })
                      : h('img', { className: previewClass, src: asset.url, alt: '' }))
                : h('span', { className: 'dfy-studio-asset-none' }, t('asset.none'))
            ),
            h('div', { className: 'dfy-studio-asset-body' },
              asset && asset.name ? h('div', { className: 'dfy-studio-asset-name' }, asset.name) : null,
              h('div', { className: 'dfy-studio-actions' },
                h(FilePicker, {
                  accept: key === 'themeBackdropDynamic' ? MEDIA_ACCEPT : key === 'suffixSwitchIcon' ? STATIC_IMAGE_ACCEPT : IMAGE_ACCEPT,
                  label: busy === key ? t('asset.busy') : asset ? t('asset.replace') : t('asset.choose'),
                  disabled: busy !== '',
                  onPick: (file) => pickAsset(key, file),
                }),
                asset && CROP_TARGETS[key] ? h('button', {
                  type: 'button',
                  className: 'dfy-studio-button',
                  disabled: busy !== '',
                  onClick: () => openCrop(key, asset, label),
                }, t('asset.crop')) : null,
                asset ? h('button', {
                  type: 'button',
                  className: 'dfy-studio-button',
                  disabled: busy !== '',
                  onClick: () => clearAsset(key),
                }, t('asset.clear')) : null
              )
            )
          )
        )
      }

      function fontField(key, asset, label, hint, sample, family) {
        return h(FieldRow, { label, hint },
          h('div', { className: 'dfy-studio-asset' },
            h(PreviewFrame, null,
              asset
                ? h('span', {
                    className: 'dfy-studio-font-preview',
                    style: { fontFamily: family },
                    'aria-hidden': 'true',
                  }, sample)
                : h('span', { className: 'dfy-studio-asset-none' }, t('brand.fontNone'))
            ),
            h('div', { className: 'dfy-studio-asset-body' },
              asset && asset.name ? h('div', { className: 'dfy-studio-asset-name' }, asset.name) : null,
              h('div', { className: 'dfy-studio-actions' },
                h(FilePicker, {
                  accept: FONT_ACCEPT,
                  label: busy === key
                    ? t('brand.fontBusy')
                    : asset ? t('brand.fontReplace') : t('brand.fontChoose'),
                  disabled: busy !== '',
                  onPick: (file) => pickFont(key, file),
                }),
                asset ? h('button', {
                  type: 'button',
                  className: 'dfy-studio-button',
                  disabled: busy !== '',
                  onClick: () => clearAsset(key),
                }, t('brand.fontClear')) : null
              )
            )
          )
        )
      }

      function uiColorField(key, label, hint, anchor, options = {}) {
        return h(FieldRow, { label, hint, anchor },
          h(ColorField, {
            t,
            label,
            value: settings.uiColors[key] || '',
            previewColor: UI_COLOR_PREVIEWS[key] || '',
            allowInherit: true,
            inheritLabel: options.inheritLabel || '',
            clearLabel: options.clearLabel || '',
            palette: colorPalette,
            onChange: (value) => setUiColor(key, value),
          })
        )
      }

      async function startAiThemeCreation() {
        if (aiBusy) return
        if (typeof sendThemeAiPrompt !== 'function') {
          setError(t('theme.aiUnavailable'))
          return
        }
        setAiBusy(true)
        setError('')
        try {
          const idea = aiIdea.trim()
          const prompt = t('theme.aiPromptPrefix') + (idea ? `\n\n${idea}` : '')
          await sendThemeAiPrompt(prompt)
          setAiIdea('')
          if (typeof close === 'function') close()
        } catch (error) {
          console.error('[dafeiyu-studio] failed to start AI theme creation', error)
          setError(t('theme.aiError'))
        } finally {
          setAiBusy(false)
        }
      }

      function openNewThemeDialog() {
        setThemeDialogError('')
        setNewThemeName('')
        setThemeDialog({ type: 'create' })
      }

      function openDeleteThemeDialog(themeKey) {
        setThemeDialogError('')
        setThemeDialog({ type: 'delete', themeKey })
      }

      function closeThemeDialog() {
        if (themeDialogBusy) return
        setThemeDialog(null)
        setThemeDialogError('')
        setNewThemeName('')
      }

      async function confirmThemeDialog() {
        if (!themeDialog || themeDialogBusy) return
        setThemeDialogError('')
        if (themeDialog.type === 'create') {
          const name = newThemeName.trim()
          if (!name) {
            setThemeDialogError(t('theme.nameRequired'))
            return
          }
          if (state.themes[name] || LEGACY_THEME_ALIASES[name]) {
            setThemeDialogError(t('theme.nameExists'))
            return
          }
          setThemeDialogBusy(true)
          try {
            await createCustomTheme(name)
            setThemeDialog(null)
            setNewThemeName('')
          } catch (error) {
            console.error('[dafeiyu-studio] failed to create theme', error)
            setThemeDialogError(t('error.storage'))
          } finally {
            setThemeDialogBusy(false)
          }
          return
        }
        if (themeDialog.type === 'delete') {
          setThemeDialogBusy(true)
          try {
            await deleteCustomTheme(themeDialog.themeKey)
            setThemeDialog(null)
          } catch (error) {
            console.error('[dafeiyu-studio] failed to delete theme', error)
            setThemeDialogError(t('error.storage'))
          } finally {
            setThemeDialogBusy(false)
          }
        }
      }

      return h('div', { className: 'dfy-studio-page' },
        h('header', { className: 'dfy-studio-head' },
          h('h2', null, t('page.title')),
          h('p', null, t('page.description'))
        ),
        error ? h('div', { className: 'dfy-studio-error', role: 'alert' }, error) : null,
        legacyThemeActive ? h('div', { className: 'dfy-studio-warning', role: 'status' }, t('legacy.active')) : null,
        h(StudioCard, { title: t('theme.select'), defaultOpen: true },
          h('p', { className: 'dfy-studio-hint dfy-studio-theme-hint' }, t('theme.hint')),
          h('div', { className: 'dfy-studio-theme-grid' },
            themeKeys.map((key) => {
              const themeRecord = state.themes[key]
              const previewUrl = themePreviews[key]
              const fallback = themePreviewFallback(key, themeRecord)
              return h('div', {
                key,
                className: 'dfy-studio-theme-wrap',
              },
                h('button', {
                  type: 'button',
                  className: [
                    'dfy-studio-theme',
                    key === state.activeThemeKey ? 'is-active' : '',
                    !themeRecord.builtIn ? 'is-custom' : '',
                  ].filter(Boolean).join(' '),
                  'aria-pressed': key === state.activeThemeKey,
                  style: {
                    backgroundColor: fallback,
                    backgroundImage: previewUrl ? `url(${cssString(previewUrl)})` : undefined,
                  },
                  onClick: () => {
                    void selectTheme(key).catch((error) => {
                      console.error('[dafeiyu-studio] failed to switch theme', error)
                      setError(t('error.storage'))
                    })
                  },
                },
                  h('span', { className: 'dfy-studio-theme-name' }, themeRecord.name || key),
                  key === state.activeThemeKey ? h('span', { className: 'dfy-studio-theme-state' }, t('theme.active')) : null
                ),
                !themeRecord.builtIn ? h('button', {
                  type: 'button',
                  className: 'dfy-studio-theme-delete',
                  title: t('theme.delete'),
                  'aria-label': `${t('theme.delete')} ${themeRecord.name || key}`,
                  onClick: (event) => {
                    event.stopPropagation()
                    openDeleteThemeDialog(key)
                  },
                }, '×') : null
              )
            })
          ),
          h('div', { className: 'dfy-studio-theme-actions' },
            h('button', {
              type: 'button',
              className: 'dfy-studio-button',
              onClick: openNewThemeDialog,
            }, t('theme.new'))
          ),
          h('div', { className: 'dfy-studio-ai-theme' },
            h('h3', { className: 'dfy-studio-subhead' }, t('theme.aiTitle')),
            h('p', { className: 'dfy-studio-hint' }, t('theme.aiHint')),
            h('textarea', {
              value: aiIdea,
              rows: 3,
              placeholder: t('theme.aiPlaceholder'),
              'aria-label': t('theme.aiTitle'),
              onChange: (event) => setAiIdea(event.target.value),
            }),
            h('div', { className: 'dfy-studio-theme-actions' },
              h('button', {
                type: 'button',
                className: 'dfy-studio-button',
                disabled: aiBusy,
                onClick: () => { void startAiThemeCreation() },
              }, aiBusy ? t('theme.aiStarting') : t('theme.aiCreate'))
            )
          )
        ),
        h(StudioCard, { title: t('adjust.title'), card: 'adjustMode', defaultOpen: true },
          h('p', { className: 'dfy-studio-hint' }, t('adjust.hint')),
          h(FieldRow, { label: t('adjust.enable'), hint: t('adjust.enableHint') },
            h(SwitchControl, {
              checked: settings.beautifyAdjustMode,
              label: t('adjust.enable'),
              onChange: (value) => setTopValue('beautifyAdjustMode', value),
            })
          )
        ),
        h(StudioCard, { title: t('globalFont.title'), card: 'globalFont' },
          h('p', { className: 'dfy-studio-hint' }, t('globalFont.hint')),
          fontField('globalFont', globalFont, t('globalFont.font'), t('globalFont.fontHint'), t('globalFont.fontSample'), '"DFY Global Font", var(--dsh-font-family-text-default, sans-serif)'),
          h(FieldRow, { label: t('globalFont.color'), hint: t('globalFont.colorHint') },
            h(ColorField, {
              t,
              label: t('globalFont.color'),
              value: settings.globalFontColor,
              previewColor: 'var(--dsw-alias-label-primary)',
              allowInherit: true,
              palette: colorPalette,
              onChange: (value) => setTopValue('globalFontColor', value),
            })
          ),
          h('h3', { className: 'dfy-studio-subhead' }, t('globalFont.backgroundGroup')),
          h(FieldRow, { label: t('globalFont.blockBg'), hint: t('globalFont.blockBgHint') },
            h(ColorField, {
              t,
              label: t('globalFont.blockBg'),
              value: settings.globalBlockBgColor,
              previewColor: 'var(--dsw-alias-interactive-bg-hover)',
              allowInherit: true,
              palette: colorPalette,
              onChange: (value) => setTopValue('globalBlockBgColor', value),
            })
          )
        ),
        h(StudioCard, { title: t('conversation.title'), card: 'conversation' },
          h('p', { className: 'dfy-studio-hint' }, t('conversation.hint')),
          uiColorField('conversationTextColor', t('colors.conversationText'), t('colors.conversationTextHint'), 'conversationText', {
            inheritLabel: t('colors.followGlobal'),
            clearLabel: t('colors.restoreFollowGlobal'),
          }),
          uiColorField('conversationBlockBgColor', t('colors.conversationBlockBg'), t('colors.conversationBlockBgHint'), undefined, {
            inheritLabel: t('colors.followGlobal'),
            clearLabel: t('colors.restoreFollowGlobal'),
          }),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'messageCodeTips' }, t('colors.messageCodeTips')),
          h(FieldRow, { label: t('colors.inlineCodeInvert'), hint: t('colors.inlineCodeInvertHint') },
            h(SwitchControl, {
              checked: settings.inlineCodeInvert !== false,
              label: t('colors.inlineCodeInvert'),
              onChange: (value) => setTopValue('inlineCodeInvert', value),
            })
          ),
          uiColorField('inlineCodeBgColor', t('colors.inlineCodeBg'), t('colors.inlineCodeBgHint')),
          uiColorField('inlineCodeTextColor', t('colors.inlineCodeText'), t('colors.inlineCodeTextHint')),
          uiColorField('codeBlockBgColor', t('colors.codeBlockBg')),
          uiColorField('tooltipBgColor', t('colors.tooltipBg')),
          uiColorField('tooltipTextColor', t('colors.tooltipText'))
        ),
        h(StudioCard, { title: t('colors.title'), card: 'colors' },
          h('p', { className: 'dfy-studio-hint' }, t('colors.hint')),
          h('h3', { className: 'dfy-studio-subhead' }, t('batch.title')),
          h('p', { className: 'dfy-studio-hint' }, t('batch.hint')),
          h('div', { className: 'dfy-studio-batch' },
            h('div', { className: 'dfy-studio-batch-targets' },
              BATCH_STYLE_TARGETS.map((target) => h('label', {
                key: target.key,
                className: 'dfy-studio-batch-target',
              },
                h('input', {
                  type: 'checkbox',
                  checked: batchTargets.includes(target.key),
                  onChange: (event) => toggleBatchTarget(target.key, event.target.checked),
                }),
                h('span', null, t(target.label))
              ))
            ),
            h('div', { className: 'dfy-studio-batch-toolbar' },
              h('button', {
                type: 'button',
                className: 'dfy-studio-batch-link',
                onClick: () => setBatchTargets(BATCH_STYLE_TARGETS.map((target) => target.key)),
              }, t('batch.selectAll')),
              h('button', {
                type: 'button',
                className: 'dfy-studio-batch-link',
                onClick: () => setBatchTargets([]),
              }, t('batch.clear')),
              h('span', { className: 'dfy-studio-batch-count' },
                t('batch.selected').replace('{count}', String(batchTargets.length)))
            ),
            h(FieldRow, { label: t('batch.color') },
              h(ColorField, {
                t,
                label: t('batch.color'),
                value: batchColor,
                fallback: '#2b75b2',
                palette: colorPalette,
                onChange: setBatchColor,
              })
            ),
            h(FieldRow, { label: t('batch.opacity') },
              h(RangeControl, {
                value: batchOpacity,
                min: 0, max: 100, step: 1, unit: '%',
                label: t('batch.opacity'),
                editHint: t('range.editHint'),
                onChange: setBatchOpacity,
              })
            ),
            h(FieldRow, { label: t('batch.blur') },
              h(RangeControl, {
                value: batchBlur,
                min: 0, max: 24, step: 1, unit: 'px',
                label: t('batch.blur'),
                editHint: t('range.editHint'),
                onChange: setBatchBlur,
              })
            ),
            h('div', { className: 'dfy-studio-batch-actions' },
              h('button', {
                type: 'button',
                className: 'dfy-studio-button',
                disabled: batchTargets.length === 0,
                onClick: () => applyBatchStyle('all'),
              }, t('batch.applyAll')),
              h('button', {
                type: 'button',
                className: 'dfy-studio-button',
                disabled: batchTargets.length === 0,
                onClick: () => applyBatchStyle('color'),
              }, t('batch.applyColor')),
              h('button', {
                type: 'button',
                className: 'dfy-studio-button',
                disabled: batchTargets.length === 0,
                onClick: () => applyBatchStyle('opacity'),
              }, t('batch.applyOpacity')),
              h('button', {
                type: 'button',
                className: 'dfy-studio-button',
                disabled: batchTargets.length === 0,
                onClick: () => applyBatchStyle('blur'),
              }, t('batch.applyBlur'))
            )
          ),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'settingsNav' }, t('colors.settings')),
          uiColorField('settingsNavActiveBg', t('colors.settingsNavActiveBg')),
          uiColorField('settingsNavActiveText', t('colors.settingsNavActiveText')),
          uiColorField('settingsNavIdleText', t('colors.settingsNavIdleText')),
          uiColorField('settingsNavHoverBg', t('colors.settingsNavHoverBg')),
          uiColorField('selectedOptionBg', t('colors.selectedOptionBg'), undefined, 'selectedOption'),
          uiColorField('selectedOptionBorder', t('colors.selectedOptionBorder')),
          uiColorField('settingsCardBg', t('colors.settingsCardBg'), t('colors.settingsCardBgHint'), 'settingsCard'),
          uiColorField('settingsCardBorder', t('colors.settingsCardBorder')),
          uiColorField('settingsInputBg', t('colors.settingsInputBg')),
          uiColorField('settingsInputBorder', t('colors.settingsInputBorder')),
          uiColorField('settingsTextPrimary', t('colors.settingsTextPrimary')),
          uiColorField('settingsTextSecondary', t('colors.settingsTextSecondary')),
          uiColorField('settingsTextMuted', t('colors.settingsTextMuted')),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'settingsButtons' }, t('colors.settingsButtons')),
          h('p', { className: 'dfy-studio-hint' }, t('colors.settingsButtonsHint')),
          uiColorField('settingsButtonBg', t('colors.settingsButtonBg')),
          uiColorField('settingsButtonBorder', t('colors.settingsButtonBorder')),
          uiColorField('settingsButtonText', t('colors.settingsButtonText')),
          h('h3', { className: 'dfy-studio-subhead' }, t('colors.main')),
          uiColorField('changedFilesFill', t('colors.changedFilesFill'), t('colors.changedFilesFillHint')),
          uiColorField('changedFilesBorder', t('colors.changedFilesBorder')),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'utility' }, t('colors.utility')),
          h('p', { className: 'dfy-studio-hint' }, t('colors.utilityHint')),
          uiColorField('sidebarToggleColor', t('colors.sidebarToggle')),
          uiColorField('sessionPanelToggleColor', t('colors.sessionPanelToggle')),
          uiColorField('headerMoreColor', t('colors.headerMore')),
          uiColorField('viewTabsColor', t('colors.viewTabs')),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'messageEnv' }, t('colors.messageEnv')),
          uiColorField('sentMessageTimeColor', t('colors.sentMessageTime')),
          uiColorField('sentMessageActionColor', t('colors.sentMessageAction')),
        ),
        h(StudioCard, { title: t('inputBox.title'), card: 'inputBox' },
          h('p', { className: 'dfy-studio-hint' }, t('inputBox.hint')),
          h('h3', { className: 'dfy-studio-subhead' }, t('messageBox.title')),
          assetField('composerBackground', composerBackground, t('messageBox.background'), t('messageBox.backgroundHint')),
          h(FieldRow, { label: t('messageBox.blur'), hint: t('messageBox.blurHint') },
            h(RangeControl, {
              value: settings.composerGlassBlur,
              min: 0, max: 24, step: 1, unit: 'px',
              label: t('messageBox.blur'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('composerGlassBlur', value),
            })
          ),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'composerPlus' }, t('inputBox.addGroup')),
          uiColorField('composerPlusBg', t('colors.composerPlusBg'), undefined, 'composerPlus'),
          h(FieldRow, { label: t('colors.composerPlusBgOpacity') },
            h(RangeControl, {
              value: settings.composerPlusBgOpacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('colors.composerPlusBgOpacity'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('composerPlusBgOpacity', value),
            })
          ),
          uiColorField('composerPlusIcon', t('colors.composerPlusIcon')),
          h(FieldRow, { label: t('colors.composerPlusIconOpacity') },
            h(RangeControl, {
              value: settings.composerPlusIconOpacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('colors.composerPlusIconOpacity'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('composerPlusIconOpacity', value),
            })
          ),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'composerSend' }, t('sendButton.title')),
          h('p', { className: 'dfy-studio-hint' }, t('sendButton.hint')),
          h('h3', { className: 'dfy-studio-subhead' }, t('sendButton.idleGroup')),
          assetField('composerSendDefault', composerSendDefault, t('sendButton.image'), t('sendButton.imageHint')),
          assetField('composerSendReady', composerSendReady, t('sendButton.ready'), t('sendButton.readyHint')),
          h('h3', { className: 'dfy-studio-subhead' }, t('sendButton.activityGroup')),
          assetField('composerSendSending', composerSendSending, t('sendButton.sending'), t('sendButton.sendingHint')),
          assetField('composerSendStop', composerSendStop, t('sendButton.stop'), t('sendButton.stopHint')),
          assetField('composerSendRetry', composerSendRetry, t('sendButton.retry'), t('sendButton.retryHint')),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'composerBorder' }, t('inputBox.borderGroup')),
          h(FieldRow, { label: t('colors.composerBorder'), hint: t('colors.composerBorderHint') },
            h(ColorField, {
              t,
              label: t('colors.composerBorder'),
              value: settings.composerBorderColor,
              fallback: '#deba75',
              palette: colorPalette,
              onChange: (value) => setTopValue('composerBorderColor', value),
            })
          ),
          h(FieldRow, { label: t('colors.composerBorderOpacity') },
            h(RangeControl, {
              value: settings.composerBorderOpacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('colors.composerBorderOpacity'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('composerBorderOpacity', value),
            })
          ),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'composerStats' }, t('inputBox.statsGroup')),
          h('p', { className: 'dfy-studio-hint' }, t('inputBox.statsHint')),
          uiColorField('statsTextColor', t('colors.statsText')),
          uiColorField('contextMeterColor', t('colors.contextMeter')),
        ),
        h(StudioCard, { title: t('right.title'), card: 'environmentPanel' },
          h('p', { className: 'dfy-studio-hint' }, t('environmentPanel.hint')),
          h('h3', { className: 'dfy-studio-subhead' }, t('right.backgroundGroup')),
          assetField('rightPanelBackground', environmentBackground, t('right.background'), t('right.backgroundHint')),
          h(FieldRow, { label: t('right.blur'), hint: t('right.blurHint') },
            h(RangeControl, {
              value: settings.environmentGlassBlur,
              min: 0, max: 24, step: 1, unit: 'px',
              label: t('right.blur'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('environmentGlassBlur', value),
            })
          ),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'environmentPanelColors' }, t('environmentPanel.colorsGroup')),
          uiColorField('environmentTitleColor', t('colors.environmentTitle')),
          uiColorField('backgroundJobsTitleColor', t('colors.backgroundJobsTitle')),
          uiColorField('environmentFileIconColor', t('colors.environmentFileIcon')),
          uiColorField('environmentFileTimeColor', t('colors.environmentFileTime')),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'environmentText' }, t('environmentPanel.contentGroup')),
          uiColorField('environmentTextColor', t('colors.environmentText'), t('colors.environmentTextHint'), undefined, {
            inheritLabel: t('colors.followGlobal'),
            clearLabel: t('colors.restoreFollowGlobal'),
          }),
          uiColorField('environmentRowHoverBgColor', t('colors.environmentRowHoverBg'), t('colors.environmentRowHoverBgHint'), undefined, {
            inheritLabel: t('colors.followGlobal'),
            clearLabel: t('colors.restoreFollowGlobal'),
          })
        ),
        h(StudioCard, { title: t('leftSidebar.title'), card: 'leftSidebar' },
          h('p', { className: 'dfy-studio-hint' }, t('leftSidebar.hint')),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'leftSidebarLabels' }, t('labels.title')),
          h(FieldRow, { label: t('labels.newSession') },
            h('input', {
              type: 'text',
              value: settings.labels.newSession,
              placeholder: DEFAULT_SETTINGS.labels.newSession,
              'aria-label': t('labels.newSession'),
              onChange: (event) => setLabelValue('newSession', event.target.value),
            })
          ),
          h(FieldRow, { label: t('labels.plugins') },
            h('input', {
              type: 'text',
              value: settings.labels.plugins,
              placeholder: DEFAULT_SETTINGS.labels.plugins,
              'aria-label': t('labels.plugins'),
              onChange: (event) => setLabelValue('plugins', event.target.value),
            })
          ),
          h(FieldRow, { label: t('labels.automation') },
            h('input', {
              type: 'text',
              value: settings.labels.automation,
              placeholder: DEFAULT_SETTINGS.labels.automation,
              'aria-label': t('labels.automation'),
              onChange: (event) => setLabelValue('automation', event.target.value),
            })
          ),
          h(FieldRow, { label: t('labels.more') },
            h('input', {
              type: 'text',
              value: settings.labels.more,
              placeholder: DEFAULT_SETTINGS.labels.more,
              'aria-label': t('labels.more'),
              onChange: (event) => setLabelValue('more', event.target.value),
            })
          ),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'labels-icons' }, t('labels.icons')),
          assetField('newSessionIcon', assets.newSessionIcon, t('labels.newSessionIcon'), t('labels.newSessionIconHint'), 'dfy-studio-icon-preview'),
          assetField('workspaceFolderIcon', assets.workspaceFolderIcon, t('labels.workspaceIcon'), t('labels.workspaceIconHint'), 'dfy-studio-icon-preview'),
          assetField('pluginsIcon', assets.pluginsIcon, t('labels.pluginsIcon'), t('labels.pluginsIconHint'), 'dfy-studio-icon-preview'),
          assetField('automationIcon', assets.automationIcon, t('labels.automationIcon'), t('labels.automationIconHint'), 'dfy-studio-icon-preview'),
          assetField('moreIcon', assets.moreIcon, t('labels.moreIcon'), t('labels.moreIconHint'), 'dfy-studio-icon-preview'),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'workspaceHeader' }, t('workspaceHeader.title')),
          h('p', { className: 'dfy-studio-hint' }, t('workspaceHeader.hint')),
          h(FieldRow, { label: t('labels.workspace') },
            h('input', {
              type: 'text',
              value: settings.labels.workspace,
              placeholder: DEFAULT_SETTINGS.labels.workspace,
              'aria-label': t('labels.workspace'),
              onChange: (event) => setLabelValue('workspace', event.target.value),
            })
          ),
          h(FieldRow, { label: t('workspaceHeader.titleColor'), hint: t('workspaceHeader.titleColorHint') },
            h(ColorField, {
              t,
              label: t('workspaceHeader.titleColor'),
              value: (settings.workspaceHeaderColors || {}).title || '',
              previewColor: 'var(--dsw-alias-label-secondary)',
              allowInherit: true,
              palette: colorPalette,
              onChange: (value) => setWorkspaceHeaderColor('title', value),
            })
          ),
          WORKSPACE_HEADER_ICON_DEFS.map((def) => h(React.Fragment, { key: def.id },
            h(FieldRow, { label: `${t(def.nameKey)} · ${t('workspaceHeader.color')}`, hint: t('workspaceHeader.colorHint') },
              h(ColorField, {
                t,
                label: `${t(def.nameKey)} ${t('workspaceHeader.color')}`,
                value: (settings.workspaceHeaderColors || {})[def.id] || '',
                previewColor: 'var(--dsw-alias-label-secondary)',
                allowInherit: true,
                palette: colorPalette,
                onChange: (value) => setWorkspaceHeaderColor(def.id, value),
              })
            ),
            assetField(def.assetKey, assets[def.assetKey], `${t(def.nameKey)} · ${t('workspaceHeader.icon')}`, t('workspaceHeader.iconHint'), 'dfy-studio-icon-preview')
          )),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'leftSidebarSession' }, t('leftSidebar.sessionColors')),
          uiColorField('sidebarSessionTextColor', t('leftSidebar.sessionText'), t('leftSidebar.sessionTextHint'), undefined, {
            inheritLabel: t('colors.followGlobal'),
            clearLabel: t('colors.restoreFollowGlobal'),
          }),
          uiColorField('sidebarSessionHoverBgColor', t('leftSidebar.sessionHoverBg'), t('leftSidebar.sessionHoverBgHint'), undefined, {
            inheritLabel: t('colors.followGlobal'),
            clearLabel: t('colors.restoreFollowGlobal'),
          }),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'leftSidebarMore' }, t('leftSidebar.colorGroup')),
          uiColorField('sidebarMoreColor', t('colors.sidebarMore')),
        ),
        h(StudioCard, { title: t('mainRightBar.title'), card: 'rightSidebar' },
          h('p', { className: 'dfy-studio-hint' }, t('rightSidebar.hint')),
          assetField('rightSidebarBackground', rightSidebarBackground, t('mainRightBar.background'), t('mainRightBar.backgroundHint')),
          assetField('rightGuideFilesIcon', rightGuideFilesIcon, t('mainRightBar.filesIcon'), t('mainRightBar.filesIconHint')),
          assetField('rightGuideTerminalIcon', rightGuideTerminalIcon, t('mainRightBar.terminalIcon'), t('mainRightBar.terminalIconHint')),
          assetField('rightGuideMoreIcon', rightGuideMoreIcon, t('mainRightBar.moreIcon'), t('mainRightBar.moreIconHint')),
          h(FieldRow, { label: t('mainRightBar.buttons'), hint: t('mainRightBar.buttonsHint') },
            h(RangeControl, {
              value: settings.rightSidebarButtonOpacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('mainRightBar.buttons'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('rightSidebarButtonOpacity', value),
            })
          ),
        ),
        h(StudioCard, { title: t('settingsPanel.title'), card: 'settingsPanel' },
          h('p', { className: 'dfy-studio-hint' }, t('settingsPanel.hint')),
          h('h3', { className: 'dfy-studio-subhead' }, t('settingsPanel.backgroundGroup')),
          assetField('settingsBackground', settingsBackground, t('settingsPanel.background'), t('settingsPanel.backgroundHint')),
          h(FieldRow, { label: t('settingsPanel.blur'), hint: t('settingsPanel.blurHint') },
            h(RangeControl, {
              value: settings.settingsBackgroundBlur,
              min: 0, max: 24, step: 1, unit: 'px',
              label: t('settingsPanel.blur'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('settingsBackgroundBlur', value),
            })
          ),
          h(FieldRow, { label: t('settingsPanel.backgroundOpacity'), hint: t('settingsPanel.backgroundOpacityHint') },
            h(RangeControl, {
              value: settings.settingsBackgroundOpacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('settingsPanel.backgroundOpacity'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('settingsBackgroundOpacity', value),
            })
          ),
          h(FieldRow, { label: t('settingsPanel.cardOpacity'), hint: t('settingsPanel.cardOpacityHint') },
            h(RangeControl, {
              value: settings.settingsCardOpacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('settingsPanel.cardOpacity'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('settingsCardOpacity', value),
            })
          ),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'settingsNavNames' }, t('settingsNav.title')),
          h('p', { className: 'dfy-studio-hint' }, t('settingsNav.hint')),
          SETTINGS_NAV_DEFS.map((def) => h(React.Fragment, { key: def.id },
            h(FieldRow, { label: `${t(def.nameKey)} · ${t('settingsNav.name')}` },
              h('input', {
                type: 'text',
                value: (settings.settingsNavNames || {})[def.id] || '',
                placeholder: t(def.nameKey),
                'aria-label': `${t(def.nameKey)} ${t('settingsNav.name')}`,
                onChange: (event) => setSettingsNavName(def.id, event.target.value),
              })
            ),
            assetField(def.assetKey, assets[def.assetKey], `${t(def.nameKey)} · ${t('settingsNav.icon')}`, t('settingsNav.iconHint'), 'dfy-studio-icon-preview')
          ))
        ),
        h(StudioCard, { title: t('accountMenu.title'), card: 'accountMenu' },
          h('p', { className: 'dfy-studio-hint' }, t('accountMenu.hint')),
          h(FieldRow, { label: t('accountMenu.background'), hint: t('accountMenu.backgroundHint') },
            h(ColorField, {
              t,
              label: t('accountMenu.background'),
              value: settings.accountMenuBg,
              previewColor: 'var(--dsw-menu-surface-fill)',
              allowInherit: true,
              palette: colorPalette,
              onChange: (value) => setTopValue('accountMenuBg', value),
            })
          ),
          h(FieldRow, { label: t('accountMenu.opacity'), hint: t('accountMenu.opacityHint') },
            h(RangeControl, {
              value: settings.accountMenuBgOpacity,
              min: 0,
              max: 100,
              step: 1,
              unit: '%',
              label: t('accountMenu.opacity'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('accountMenuBgOpacity', value),
            })
          ),
          h(FieldRow, { label: t('accountMenu.blur'), hint: t('accountMenu.blurHint') },
            h(RangeControl, {
              value: settings.accountMenuBgBlur,
              min: 0,
              max: 64,
              step: 1,
              unit: 'px',
              label: t('accountMenu.blur'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('accountMenuBgBlur', value),
            })
          ),
          ACCOUNT_MENU_DEFS.map((def) => h(React.Fragment, { key: def.id },
            h(FieldRow, { label: `${t(def.nameKey)} · ${t('accountMenu.name')}` },
              h('input', {
                type: 'text',
                value: (settings.accountMenuNames || {})[def.id] || '',
                placeholder: t(def.nameKey),
                'aria-label': `${t(def.nameKey)} ${t('accountMenu.name')}`,
                onChange: (event) => setAccountMenuName(def.id, event.target.value),
              })
            ),
            assetField(def.assetKey, assets[def.assetKey], `${t(def.nameKey)} · ${t('accountMenu.icon')}`, t('accountMenu.iconHint'), 'dfy-studio-icon-preview')
          ))
        ),
        h(StudioCard, { title: t('theme.backdrop.title'), card: 'homeBackground' },
          assetField('themeBackdrop', assets.themeBackdrop, t('theme.backdrop.image'), t('theme.backdrop.imageHint')),
          h(FieldRow, { label: t('theme.backdrop.fit') },
            h(SegmentedControl, {
              value: themeAppearance.backdrop.fit,
              label: t('theme.backdrop.fit'),
              options: [
                { value: 'cover', label: t('theme.backdrop.fitCover') },
                { value: 'contain', label: t('theme.backdrop.fitContain') },
                { value: 'tile', label: t('theme.backdrop.fitTile') },
              ],
              onChange: (value) => setThemeBackdropValue('fit', value),
            })
          ),
          h(FieldRow, { label: t('theme.backdrop.blur') },
            h(RangeControl, {
              value: themeAppearance.backdrop.blur,
              min: 0, max: 50, step: 1, unit: 'px',
              label: t('theme.backdrop.blur'),
              editHint: t('range.editHint'),
              onChange: (value) => setThemeBackdropValue('blur', value),
            })
          ),
          h(FieldRow, { label: t('theme.backdrop.opacity') },
            h(RangeControl, {
              value: themeAppearance.backdrop.opacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('theme.backdrop.opacity'),
              editHint: t('range.editHint'),
              onChange: (value) => setThemeBackdropValue('opacity', value),
            })
          ),
          h('h3', { className: 'dfy-studio-subhead' }, t('look.title')),
          assetField('themeBackdropDynamic', dynamicBackdrop, t('theme.backdrop.dynamicImage'), t('theme.backdrop.dynamicImageHint')),
          h(FieldRow, { label: t('look.motion'), hint: t('look.motionHint') },
            h(SwitchControl, {
              checked: settings.backgroundMotion,
              label: t('look.motion'),
              onChange: (value) => setTopValue('backgroundMotion', value),
            })
          ),
          h(FieldRow, { label: t('look.pause'), hint: t('look.pauseHint') },
            h(SwitchControl, {
              checked: settings.dynamicBackdropPaused,
              label: t('look.pause'),
              onChange: (value) => setTopValue('dynamicBackdropPaused', value),
            })
          ),
          h(FieldRow, { label: t('look.volume'), hint: t('look.volumeHint') },
            h(RangeControl, {
              value: settings.dynamicBackdropVolume,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('look.volume'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('dynamicBackdropVolume', value),
            })
          ),
          h('p', { className: 'dfy-studio-credit' }, t('theme.backdrop.dynamicCredit')),
          h('h3', { className: 'dfy-studio-subhead' }, t('effect.title')),
          h(FieldRow, { label: t('effect.label'), hint: t('effect.hint') },
            h(TriStateControl, {
              value: settings.backgroundEffect,
              label: t('effect.label'),
              options: [
                { value: 'none', label: t('effect.none') },
                { value: 'static', label: t('effect.static') },
                { value: 'dynamic', label: t('effect.dynamic') },
              ],
              onChange: (value) => setTopValue('backgroundEffect', value),
            })
          )
        ),
        h(StudioCard, { title: t('theme.hero.title') },
          h('p', { className: 'dfy-studio-hint' }, t('theme.hero.imageSynced')),
          h(FieldRow, { label: t('theme.hero.headline'), hint: t('theme.hero.headlineHint') },
            h('input', {
              type: 'text',
              value: themeAppearance.hero.headline,
              'aria-label': t('theme.hero.headline'),
              onChange: (event) => setThemeHeroValue('headline', event.target.value),
            })
          ),
          h(FieldRow, { label: t('theme.hero.hideCode') },
            h('label', { className: 'dfy-studio-check' },
              h('input', {
                type: 'checkbox',
                checked: themeAppearance.hero.hideCode,
                'aria-label': t('theme.hero.hideCode'),
                onChange: (event) => setThemeHeroValue('hideCode', event.target.checked),
              })
            )
          )
        ),
        h(ThemeSourceEditor, {
          key: `theme-variables:${state.activeThemeKey}`,
          t,
          title: t('theme.variables.title'),
          hint: t('theme.variables.hint'),
          value: JSON.stringify(themeAppearance.variables, null, 2),
          onSave: setActiveThemeVariables,
          json: true,
        }),
        h(ThemeSourceEditor, {
          key: `theme-css:${state.activeThemeKey}`,
          t,
          title: t('theme.customCss.title'),
          hint: t('theme.customCss.hint'),
          value: theme.customCss || '',
          onSave: setActiveThemeCustomCss,
        }),
        h(StudioCard, { title: t('logo.title'), card: 'logo' },
          assetField('brandLogo', assets.brandLogo, t('theme.brand.logo'), t('theme.brand.logoHint')),
          h(FieldRow, { label: t('logo.shape'), hint: t('logo.shapeHint') },
            h(SegmentedControl, {
              value: settings.brandLogoShape,
              label: t('logo.shape'),
              options: [
                { value: 'circle', label: t('logo.shapeCircle') },
                { value: 'square', label: t('logo.shapeSquare') },
              ],
              onChange: (value) => setTopValue('brandLogoShape', value),
            })
          ),
          h(FieldRow, { label: t('logo.size'), hint: t('logo.hint') },
            h(RangeControl, {
              value: settings.brandLogoSize,
              min: 24, max: 64, step: 1, unit: 'px',
              label: t('logo.size'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('brandLogoSize', value),
            })
          ),
          h(FieldRow, { label: t('logo.frame'), hint: t('logo.frameToggleHint') },
            h('label', { className: 'dfy-studio-check' },
              h('input', {
                type: 'checkbox',
                checked: settings.brandLogoFrame,
                'aria-label': t('logo.frameToggle'),
                onChange: (event) => setTopValue('brandLogoFrame', event.target.checked),
              })
            )
          ),
          h(FieldRow, { label: t('logo.frameColor'), hint: t('logo.frameColorHint') },
            h(ColorField, {
              t,
              label: t('logo.frameColor'),
              value: settings.brandLogoFrameColor,
              fallback: DEFAULT_SETTINGS.brandLogoFrameColor,
              palette: colorPalette,
              onChange: (value) => setTopValue('brandLogoFrameColor', value),
            })
          ),
          assetField('brandLogoFrameImage', brandLogoFrameImage, t('logo.frameImage'), t('logo.frameImageHint'), 'dfy-studio-icon-preview'),
          h(FieldRow, { label: t('logo.bow'), hint: t('logo.bowToggleHint') },
            h('label', { className: 'dfy-studio-check' },
              h('input', {
                type: 'checkbox',
                checked: settings.brandLogoBow,
                'aria-label': t('logo.bowToggle'),
                onChange: (event) => setTopValue('brandLogoBow', event.target.checked),
              })
            )
          ),
          h(FieldRow, { label: t('logo.bowColor'), hint: t('logo.bowColorHint') },
            h(ColorField, {
              t,
              label: t('logo.bowColor'),
              value: settings.brandLogoBowColor,
              fallback: DEFAULT_SETTINGS.brandLogoBowColor,
              palette: colorPalette,
              onChange: (value) => setTopValue('brandLogoBowColor', value),
            })
          )
        ),
        h(StudioCard, { title: t('themeNameplate.title'), card: 'brand' },
          h('p', { className: 'dfy-studio-hint' }, t('themeNameplate.hint')),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'text' }, t('brand.title')),
          h(FieldRow, { label: t('theme.brand.name'), hint: t('theme.brand.nameHint') },
            h('input', {
              type: 'text',
              value: themeAppearance.brand.name,
              'aria-label': t('theme.brand.name'),
              onChange: (event) => setThemeBrandValue('name', event.target.value),
            })
          ),
          h(FieldRow, { label: t('theme.brand.nameStyle') },
            h(SegmentedControl, {
              value: themeAppearance.brand.nameStyle,
              label: t('theme.brand.nameStyle'),
              options: [
                { value: 'text', label: t('theme.brand.styleText') },
                { value: 'badge', label: t('theme.brand.styleBadge') },
              ],
              onChange: (value) => setThemeBrandValue('nameStyle', value),
            })
          ),
          h(FieldRow, { label: t('theme.brand.hideName') },
            h('label', { className: 'dfy-studio-check' },
              h('input', {
                type: 'checkbox',
                checked: themeAppearance.brand.hideName,
                'aria-label': t('theme.brand.hideName'),
                onChange: (event) => setThemeBrandValue('hideName', event.target.checked),
              })
            )
          ),
          h(FieldRow, { label: t('brand.align'), hint: t('brand.alignHint') },
            h(SegmentedControl, {
              value: settings.brandAlign,
              label: t('brand.align'),
              options: [
                { value: 'center', label: t('brand.center') },
                { value: 'left', label: t('brand.left') },
                { value: 'right', label: t('brand.right') },
              ],
              onChange: (value) => setTopValue('brandAlign', value),
            })
          ),
          fontField('brandFont', brandFont, t('brand.font'), t('brand.fontHint'), t('brand.fontSample'), '"DFY Brand Font", serif'),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'badge' }, t('badge.title')),
          h('p', { className: 'dfy-studio-hint' }, t('badge.hint')),
          assetField('brandNameplateImage', brandNameplateImage, t('badge.image'), t('badge.imageHint')),
          h(FieldRow, { label: t('badge.enable'), hint: t('badge.enableHint') },
            h('label', { className: 'dfy-studio-check' },
              h('input', {
                type: 'checkbox',
                checked: settings.badge.enabled,
                'aria-label': t('badge.enable'),
                onChange: (event) => setBadgeValue('enabled', event.target.checked),
              })
            )
          ),
          h(FieldRow, { label: t('badge.position'), hint: t('badge.positionHint') },
            h(SegmentedControl, {
              value: settings.badge.position,
              label: t('badge.position'),
              options: [
                { value: 'left', label: t('position.left') },
                { value: 'center', label: t('position.center') },
                { value: 'right', label: t('position.right') },
              ],
              onChange: (value) => setBadgeValue('position', value),
            })
          ),
          h(FieldRow, { label: t('badge.autoLength'), hint: t('badge.autoLengthHint') },
            h('label', { className: 'dfy-studio-check' },
              h('input', {
                type: 'checkbox',
                checked: settings.badge.autoLength,
                'aria-label': t('badge.autoLength'),
                onChange: (event) => setBadgeValue('autoLength', event.target.checked),
              })
            )
          ),
          h(FieldRow, { label: t('badge.length'), hint: t('badge.lengthHint') },
            h(RangeControl, {
              value: settings.badge.length,
              min: 120, max: 320, step: 1, unit: 'px',
              label: t('badge.length'),
              editHint: t('range.editHint'),
              disabled: settings.badge.autoLength,
              onChange: (value) => setBadgeValue('length', value),
            })
          ),
          h(FieldRow, { label: t('badge.background') },
            h(ColorField, {
              t,
              label: t('badge.background'),
              value: settings.badge.background,
              palette: colorPalette,
              onChange: (value) => setBadgeValue('background', value),
            })
          ),
          h(FieldRow, { label: t('badge.opacity'), hint: t('badge.opacityHint') },
            h(RangeControl, {
              value: settings.badge.backgroundOpacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('badge.opacity'),
              editHint: t('range.editHint'),
              onChange: (value) => setBadgeValue('backgroundOpacity', value),
            })
          ),
          h(FieldRow, { label: t('badge.text') },
            h(ColorField, {
              t,
              label: t('badge.text'),
              value: settings.badge.text,
              palette: colorPalette,
              onChange: (value) => setBadgeValue('text', value),
            })
          ),
          h(FieldRow, { label: t('badge.border'), hint: t('badge.borderHint') },
            h(ColorField, {
              t,
              label: t('badge.border'),
              value: settings.badge.borderColor,
              palette: colorPalette,
              onChange: (value) => setBadgeValue('borderColor', value),
            })
          )
        ),
        h(StudioCard, { title: t('details.title'), card: 'details' },
          h('p', { className: 'dfy-studio-hint' }, t('details.hint')),
          h('h3', { className: 'dfy-studio-subhead' }, t('border.title')),
          h(FieldRow, { label: t('border.color'), hint: t('border.hint') },
            h(ColorField, {
              t,
              label: t('border.color'),
              value: settings.borderColor,
              palette: colorPalette,
              onChange: (value) => setTopValue('borderColor', value),
            })
          ),
          h('h3', { className: 'dfy-studio-subhead' }, t('corner.title')),
          h(FieldRow, { label: t('corner.color'), hint: t('corner.colorHint') },
            h(ColorField, {
              t,
              label: t('corner.color'),
              value: settings.cornerColor,
              palette: colorPalette,
              onChange: (value) => setTopValue('cornerColor', value),
            })
          ),
          assetField('cornerBackground', cornerBackground, t('corner.image'), t('corner.imageHint')),
          h('h3', { className: 'dfy-studio-subhead' }, t('bubble.title')),
          h(FieldRow, { label: t('bubble.opacity'), hint: t('bubble.hint') },
            h(RangeControl, {
              value: settings.userBubbleOpacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('bubble.opacity'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('userBubbleOpacity', value),
            })
          ),
          h('h3', { className: 'dfy-studio-subhead' }, t('switchAppearance.title')),
          assetField('suffixSwitchIcon', suffixSwitchIcon, t('modes.switchIcon'), t('modes.switchIconHint'), 'dfy-studio-icon-preview')
        ),
        h(StudioCard, { title: t('userAvatar.title'), card: 'userAvatar' },
          h('p', { className: 'dfy-studio-hint' }, t('userAvatar.hint')),
          h(FieldRow, { label: t('userAvatar.shape') },
            h(SegmentedControl, {
              value: settings.userAvatarShape,
              label: t('userAvatar.shape'),
              options: [
                { value: 'circle', label: t('logo.shapeCircle') },
                { value: 'square', label: t('logo.shapeSquare') },
              ],
              onChange: (value) => setTopValue('userAvatarShape', value),
            })
          ),
          h(FieldRow, { label: t('userAvatar.frame'), hint: t('userAvatar.frameToggleHint') },
            h(SwitchControl, {
              checked: settings.userAvatarFrame,
              label: t('userAvatar.frameToggle'),
              onChange: (value) => setTopValue('userAvatarFrame', value),
            })
          ),
          h(FieldRow, { label: t('userAvatar.frameColor'), hint: t('userAvatar.frameColorHint') },
            h(ColorField, {
              t,
              label: t('userAvatar.frameColor'),
              value: settings.userAvatarFrameColor,
              fallback: DEFAULT_SETTINGS.userAvatarFrameColor,
              palette: colorPalette,
              onChange: (value) => setTopValue('userAvatarFrameColor', value),
            })
          ),
          assetField('userAvatarFrameImage', userAvatarFrameImage, t('userAvatar.frameImage'), t('userAvatar.frameImageHint'), 'dfy-studio-icon-preview'),
        ),
        h(StudioCard, { title: t('userNameplate.title'), card: 'userNameplate' },
          h('p', { className: 'dfy-studio-hint' }, t('userNameplate.hint')),
          h(FieldRow, { label: t('userAvatar.nameplate'), hint: t('userAvatar.nameplateToggleHint') },
            h(SwitchControl, {
              checked: settings.userNameplate.enabled,
              label: t('userAvatar.nameplateToggle'),
              onChange: (value) => setUserNameplateValue('enabled', value),
            })
          ),
          fontField('userNameFont', userNameFont, t('userAvatar.font'), t('userAvatar.fontHint'), t('userAvatar.fontSample'), '"DFY User Name Font", var(--dsw-font-family, sans-serif)'),
          assetField('userNameplateImage', userNameplateImage, t('userAvatar.nameplateImage'), t('userAvatar.nameplateImageHint')),
          h(FieldRow, { label: t('userAvatar.nameplateBackground') },
            h(ColorField, {
              t,
              label: t('userAvatar.nameplateBackground'),
              value: settings.userNameplate.background,
              previewColor: 'var(--dsw-specific-menu)',
              allowInherit: true,
              palette: colorPalette,
              onChange: (value) => setUserNameplateValue('background', value),
            })
          ),
          h(FieldRow, { label: t('userAvatar.nameplateBackgroundOpacity'), hint: t('userAvatar.nameplateBackgroundOpacityHint') },
            h(RangeControl, {
              value: settings.userNameplate.backgroundOpacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('userAvatar.nameplateBackgroundOpacity'),
              editHint: t('range.editHint'),
              onChange: (value) => setUserNameplateValue('backgroundOpacity', value),
            })
          ),
          h(FieldRow, { label: t('userAvatar.nameplateText') },
            h(ColorField, {
              t,
              label: t('userAvatar.nameplateText'),
              value: settings.userNameplate.text,
              previewColor: 'var(--dsw-alias-label-primary)',
              allowInherit: true,
              palette: colorPalette,
              onChange: (value) => setUserNameplateValue('text', value),
            })
          ),
          h(FieldRow, { label: t('userAvatar.nameplateBorder') },
            h(ColorField, {
              t,
              label: t('userAvatar.nameplateBorder'),
              value: settings.userNameplate.borderColor,
              fallback: DEFAULT_SETTINGS.userNameplate.borderColor,
              palette: colorPalette,
              onChange: (value) => setUserNameplateValue('borderColor', value),
            })
          )
        ),
        h(StudioCard, { title: t('modes.title'), card: 'modes' },
          h('p', { className: 'dfy-studio-hint' }, t('modes.hint')),
          h(FieldRow, { label: t('modes.suffix'), hint: t('modes.suffixHint') },
            h(SwitchControl, {
              checked: settings.modeShowSuffix !== false,
              label: t('modes.suffix'),
              iconUrl: suffixSwitchIcon && suffixSwitchIcon.url,
              onChange: (value) => setTopValue('modeShowSuffix', value),
            })
          ),
          h(FieldRow, { label: t('modes.accessSuffix'), hint: t('modes.accessSuffixHint') },
            h(SwitchControl, {
              checked: settings.accessShowSuffix !== false,
              label: t('modes.accessSuffix'),
              iconUrl: suffixSwitchIcon && suffixSwitchIcon.url,
              onChange: (value) => setTopValue('accessShowSuffix', value),
            })
          ),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'modes' }, t('modes.agentGroup')),
          ...AGENT_MODE_DEFS.map((mode) => h(React.Fragment, { key: mode.id },
            h(FieldRow, {
              label: `${t(mode.nameKey)} · ${t('modes.name')}`,
              hint: t(mode.descriptionKey),
            },
              h('input', {
                type: 'text',
                value: (settings.modeNames || {})[mode.id] || '',
                placeholder: t(mode.nameKey),
                'aria-label': `${t(mode.nameKey)} ${t('modes.name')}`,
                onChange: (event) => setModeName(mode.id, event.target.value),
              })
            ),
            assetField(mode.assetKey, assets[mode.assetKey], `${t(mode.nameKey)} · ${t('modes.icon')}`, t('modes.iconHint'), 'dfy-studio-icon-preview')
          )),
          h('h3', { className: 'dfy-studio-subhead', 'data-dfy-anchor': 'access' }, t('modes.accessGroup')),
          ...ACCESS_MODE_DEFS.map((mode) => h(React.Fragment, { key: mode.id },
            h(FieldRow, {
              label: `${t(mode.labelKey)} · ${t('modes.name')}`,
            },
              h('input', {
                type: 'text',
                value: (settings.accessNames || {})[mode.nameKey] || '',
                placeholder: t(mode.labelKey),
                'aria-label': `${t(mode.labelKey)} ${t('modes.name')}`,
                onChange: (event) => setAccessName(mode.nameKey, event.target.value),
              })
            ),
            assetField(mode.assetKey, assets[mode.assetKey], `${t(mode.labelKey)} · ${t('modes.icon')}`, t('modes.iconHint'), 'dfy-studio-icon-preview')
          )),
        ),
        h(StudioCard, { title: t('thinking.title'), card: 'thinking' },
          h(FieldRow, { label: t('thinking.phrases'), hint: t('thinking.phrasesHint') },
            h('textarea', {
              value: settings.thinking.phrases,
              placeholder: DEFAULT_SETTINGS.thinking.phrases,
              rows: 4,
              'aria-label': t('thinking.phrases'),
              onChange: (event) => setThinkingValue('phrases', event.target.value),
            })
          ),
          h(FieldRow, { label: t('thinking.showTimer'), hint: t('thinking.showTimerHint') },
            h('label', { className: 'dfy-studio-check' },
              h('input', {
                type: 'checkbox',
                checked: settings.thinking.showTimer,
                'aria-label': t('thinking.showTimer'),
                onChange: (event) => setThinkingValue('showTimer', event.target.checked),
              })
            )
          ),
          h(FieldRow, { label: t('thinking.icon'), hint: t('thinking.iconHint') },
            h('div', { className: 'dfy-studio-asset' },
              h(PreviewFrame, null,
                icon
                  ? h(StatusAvatar, { src: icon.url, className: 'dfy-studio-status-preview' })
                  : h('span', { className: 'dfy-studio-asset-none' }, t('asset.none'))
              ),
              h('div', { className: 'dfy-studio-asset-body' },
                icon && icon.name ? h('div', { className: 'dfy-studio-asset-name' }, icon.name) : null,
                h('div', { className: 'dfy-studio-actions' },
                  h(FilePicker, {
                    accept: IMAGE_ACCEPT,
                    label: busy === 'statusIcon' ? t('asset.busy') : icon ? t('asset.replace') : t('asset.choose'),
                    disabled: busy !== '',
                    onPick: (file) => pickAsset('statusIcon', file),
                  }),
                  icon ? h('button', {
                    type: 'button',
                    className: 'dfy-studio-button',
                    disabled: busy !== '',
                    onClick: () => clearAsset('statusIcon'),
                  }, t('asset.clear')) : null
                )
              )
            )
          ),
          h(FieldRow, { label: t('thinking.iconHeight'), hint: t('thinking.iconHeightHint') },
            h(RangeControl, {
              value: settings.thinking.iconHeight,
              min: 16, max: 72, step: 1, unit: 'px',
              label: t('thinking.iconHeight'),
              editHint: t('range.editHint'),
              onChange: (value) => setThinkingValue('iconHeight', value),
            })
          ),
          h(FieldRow, { label: t('thinking.iconShape'), hint: t('thinking.iconShapeHint') },
            h(SegmentedControl, {
              value: settings.thinking.iconShape,
              label: t('thinking.iconShape'),
              options: [
                { value: 'circle', label: t('thinking.shapeCircle') },
                { value: 'square', label: t('thinking.shapeSquare') },
              ],
              onChange: (value) => setThinkingValue('iconShape', value),
            })
          ),
          h(FieldRow, { label: t('thinking.iconFrame'), hint: t('thinking.iconFrameToggleHint') },
            h('label', { className: 'dfy-studio-check' },
              h('input', {
                type: 'checkbox',
                checked: settings.thinking.iconFrame,
                'aria-label': t('thinking.iconFrameToggle'),
                onChange: (event) => setThinkingValue('iconFrame', event.target.checked),
              })
            )
          ),
          h(FieldRow, { label: t('thinking.iconFrameColor'), hint: t('thinking.iconFrameColorHint') },
            h(ColorField, {
              t,
              label: t('thinking.iconFrameColor'),
              value: settings.thinking.iconFrameColor,
              fallback: DEFAULT_SETTINGS.thinking.iconFrameColor,
              palette: colorPalette,
              onChange: (value) => setThinkingValue('iconFrameColor', value),
            })
          ),
          assetField('statusFrameImage', statusFrameImage, t('thinking.iconFrameImage'), t('thinking.iconFrameImageHint'), 'dfy-studio-icon-preview')
        ),
        h(StudioCard, { title: t('todoPanel.title'), card: 'todoPanel' },
          h('p', { className: 'dfy-studio-hint' }, t('todoPanel.hint')),
          h(FieldRow, { label: t('todoPanel.background'), hint: t('todoPanel.backgroundHint') },
            h(ColorField, {
              t,
              label: t('todoPanel.background'),
              value: settings.taskPanelBg,
              previewColor: 'var(--dsw-specific-menu)',
              allowInherit: true,
              palette: colorPalette,
              onChange: (value) => setTopValue('taskPanelBg', value),
            })
          ),
          h(FieldRow, { label: t('todoPanel.opacity') },
            h(RangeControl, {
              value: settings.taskPanelBgOpacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('todoPanel.opacity'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('taskPanelBgOpacity', value),
            })
          ),
          h(FieldRow, { label: t('todoPanel.blur'), hint: t('todoPanel.blurHint') },
            h(RangeControl, {
              value: settings.taskPanelBgBlur,
              min: 0, max: 64, step: 1, unit: 'px',
              label: t('todoPanel.blur'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('taskPanelBgBlur', value),
            })
          )
        ),
        h(StudioCard, { title: t('changedFiles.title') },
          h(FieldRow, { label: t('changedFiles.opacity'), hint: t('changedFiles.opacityHint') },
            h(RangeControl, {
              value: settings.changedFilesOpacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('changedFiles.opacity'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('changedFilesOpacity', value),
            })
          ),
          h(FieldRow, { label: t('changedFiles.blur'), hint: t('changedFiles.blurHint') },
            h(RangeControl, {
              value: settings.changedFilesBlur,
              min: 0, max: 24, step: 1, unit: 'px',
              label: t('changedFiles.blur'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('changedFilesBlur', value),
            })
          )
        ),
        cropTarget ? h(CropDialog, {
          t,
          asset: cropTarget.asset,
          label: cropTarget.label,
          aspect: cropTarget.aspect,
          busy: busy === cropTarget.key,
          onCancel: () => {
            if (busy !== cropTarget.key) setCropTarget(null)
          },
          onConfirm: saveCrop,
        }) : null,
        themeDialog ? h('div', { className: 'dfy-crop-overlay' },
          h('div', {
            className: 'dfy-crop-panel dfy-studio-theme-dialog',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': themeDialog.type === 'create' ? t('theme.newTitle') : t('theme.deleteTitle'),
          },
            h('div', { className: 'dfy-crop-head' },
              h('h3', null, themeDialog.type === 'create' ? t('theme.newTitle') : t('theme.deleteTitle')),
              h('p', null, themeDialog.type === 'create'
                ? t('theme.newHint')
                : t('theme.deleteConfirm').replace('{name}', state.themes[themeDialog.themeKey]?.name || themeDialog.themeKey))
            ),
            themeDialog.type === 'create'
              ? h('input', {
                type: 'text',
                value: newThemeName,
                placeholder: t('theme.namePlaceholder'),
                'aria-label': t('theme.namePlaceholder'),
                disabled: themeDialogBusy,
                autoFocus: true,
                onChange: (event) => {
                  setNewThemeName(event.target.value)
                  if (themeDialogError) setThemeDialogError('')
                },
                onKeyDown: (event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    void confirmThemeDialog()
                  }
                },
              })
              : null,
            themeDialogError ? h('div', { className: 'dfy-studio-error', role: 'alert' }, themeDialogError) : null,
            h('div', { className: 'dfy-crop-actions' },
              h('button', {
                type: 'button',
                className: 'dfy-studio-button',
                disabled: themeDialogBusy,
                onClick: closeThemeDialog,
              }, t('theme.cancel')),
              h('button', {
                type: 'button',
                className: themeDialog.type === 'delete'
                  ? 'dfy-studio-button dfy-studio-button-danger'
                  : 'dfy-studio-button',
                disabled: themeDialogBusy,
                onClick: () => { void confirmThemeDialog() },
              }, themeDialogBusy
                ? t('theme.working')
                : themeDialog.type === 'create'
                  ? t('theme.create')
                  : t('theme.delete'))
            )
          )
        ) : null,
        h('footer', { className: 'dfy-studio-footer' },
          h('div', null, t('page.autoSave')),
          h('div', null, t('page.localOnly'))
        )
      )
    }

    function ThemeBrand({ part, size }) {
      const [, bump] = useReducer((value) => value + 1, 0)
      useEffect(() => subscribe(() => bump()), [])
      const theme = activeThemeRecord()
      if (!theme) return null
      if (part === 'name') {
        const brand = theme.appearance.brand
        if (brand.hideName || !brand.name) return null
        const nameplateImage = state.assets.brandNameplateImage
        return h('span', {
          className: 'dfy-theme-brand-name',
          'data-badge': brand.nameStyle === 'badge' ? '' : undefined,
          'data-nameplate-image': nameplateImage && nameplateImage.url ? '' : undefined,
        }, brand.name)
      }
      const asset = state.assets.brandLogo
      if (!asset || !asset.url) return null
      if (part === 'hero') return h(LogoAvatar, { src: asset.url, size })
      return h(LogoAvatar, { src: asset.url })
    }

    return {
      inject: ['slots', 'locale', 'sessions'],
      apply(ctx) {
        const previousRuntime = window.__dshDafeiyuStudioRuntime
        if (previousRuntime && typeof previousRuntime.stop === 'function') {
          try { previousRuntime.stop() } catch (error) {}
        }
        const t = ctx.locale.bind(LOCALE_NS)
        ctxRef = ctx
        pluginT = t
        const sendThemeAiPrompt = async (text) => {
          const candidates = [...document.querySelectorAll('[data-conversation-session]')]
          const node = candidates.find((element) => element instanceof HTMLElement && element.getClientRects().length > 0) || candidates[0]
          const sessionId = node && node.getAttribute('data-conversation-session')
          if (!sessionId) throw new Error('theme-ai-no-session')
          await ctx.sessions.using(sessionId, { source: 'dafeiyuThemeAi' }, async (reference) => {
            const result = await reference.binding.session.prompt([{ type: 'text', text }], 'queue')
            if (!result.ok) throw new Error((result.error && result.error.message) || 'theme-ai-prompt-failed')
          })
        }
        ctx.effect(() => ctx.locale.register(LOCALE_NS, 'zh', DICT.zh), 'dafeiyu-studio locale zh')
        ctx.effect(() => ctx.locale.register(LOCALE_NS, 'en', DICT.en), 'dafeiyu-studio locale en')
        ctx.effect(() => {
          startRuntime()
          const stopThemeRuntime = startThemeRuntime()
          const stop = () => {
            stopThemeRuntime()
            stopRuntime()
          }
          window.__dshDafeiyuStudioRuntime = { stop }
          return () => {
            if (window.__dshDafeiyuStudioRuntime && window.__dshDafeiyuStudioRuntime.stop === stop) {
              delete window.__dshDafeiyuStudioRuntime
            }
            stop()
          }
        }, 'dafeiyu-studio runtime')

        ctx.effect(() => {
          const specs = [
            {
              slot: 'sidebar.brand.mark',
              part: 'mark',
              wanted: () => Boolean(state.assets.brandLogo && state.assets.brandLogo.url),
            },
            {
              slot: 'sidebar.brand.name',
              part: 'name',
              wanted: () => {
                const theme = activeThemeRecord()
                const brand = theme && theme.appearance.brand
                return Boolean(theme && (state.assets.brandLogo || (brand && (brand.name || brand.hideName))))
              },
            },
            {
              slot: 'conversation.hero.brand.mark',
              part: 'hero',
              wanted: () => Boolean(state.assets.brandLogo && state.assets.brandLogo.url),
            },
          ]
          const disposers = {}
          const update = () => {
            for (const spec of specs) {
              const wanted = spec.wanted()
              if (wanted && !disposers[spec.slot]) {
                disposers[spec.slot] = ctx.slots.inject(spec.slot, () => ctx.slots.register(
                  { name: spec.slot, priority: -10 },
                  (props) => h(ThemeBrand, { ...props, part: spec.part }),
                ))
              } else if (!wanted && disposers[spec.slot]) {
                const dispose = disposers[spec.slot]
                delete disposers[spec.slot]
                try { dispose() } catch (error) {}
              }
            }
          }
          const unsubscribe = subscribe(update)
          update()
          return () => {
            unsubscribe()
            for (const dispose of Object.values(disposers)) {
              try { dispose() } catch (error) {}
            }
          }
        }, 'dafeiyu-studio theme slots')

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: SECTION_ID,
          registrant: SECTION_ID,
          order: 28,
          label: () => t('section'),
        }, (slotProps) => h(SettingsPage, { t, close: slotProps && slotProps.close, sendThemeAiPrompt })))

        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon',
          id: SECTION_ID,
          registrant: SECTION_ID,
          order: 28,
        }, ({ size }) => h(SectionGlyph, { size })))
      },
    }
  },
})
