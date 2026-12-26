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
    const THEME_SETTINGS_URL = 'api/dsh-custom-themes/settings'
    const BUILTIN_THEMES = {
      default: { zh: '默认', en: 'Default' },
      parchment: { zh: '暖纸', en: 'Parchment' },
    }
    const DB_NAME = 'dafeiyu-studio'
    const DB_STORE = 'assets'
    const STYLE_ID = 'dafeiyu-studio-style'
    const ASSET_KEYS = [
      'statusIcon',
      'rightPanelBackground',
      'composerBackground',
      'rightSidebarBackground',
      'settingsBackground',
      'cornerBackground',
      'composerSendDefault',
      'brandFont',
    ]
    const CROP_TARGETS = {
      rightPanelBackground: { selector: '[data-session-panel]', fallback: 0.7 },
      composerBackground: { selector: '[data-composer-card]', fallback: 5.5 },
      rightSidebarBackground: { selector: '[data-sidebar-right-panel]', fallback: 1 },
      settingsBackground: { selector: '[data-shortcut-modal="settings"]', fallback: 1 },
    }
    const LABEL_KEYS = ['workspace', 'newSession', 'plugins', 'automation', 'more']
    const MAX_IMAGE_BYTES = 20 * 1024 * 1024
    const MAX_FONT_BYTES = 20 * 1024 * 1024
    const ALLOWED_IMAGE_TYPES = new Set([
      'image/gif',
      'image/webp',
      'image/png',
      'image/jpeg',
      'image/avif',
      'image/apng',
    ])
    const IMAGE_ACCEPT = [...ALLOWED_IMAGE_TYPES].join(',')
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

    const DICT = {
      zh: {
        section: '大肥鱼工坊',
        'page.title': '大肥鱼工坊',
        'page.description': '这里调整的是当前主题预设自己的工坊配置。切换「自定义主题」里的预设时，页面会跟着切到那一套设置。主题背景、Logo 图片、界面不透明度和主配色仍在「自定义主题」里调整。',
        'logo.title': '品牌 Logo',
        'logo.size': 'Logo 大小',
        'logo.hint': '调整左上角 Q 版大肥鱼 Logo 的显示大小；调大时品牌栏会自动撑开。Logo 图片仍在「自定义主题」里更换。',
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
        'preset.title': '工坊增强',
        'preset.enable': '启用这个预设的工坊增强',
        'preset.hint': '自定义主题默认开启；「默认」「暖纸」等内置预设默认关闭。关闭后会恢复 DSH 官方的文案和思考状态。',
        'error.type': '只支持 GIF、WebP、PNG、JPEG 或 AVIF 图片。',
        'error.size': '图片不能超过 20 MB。',
        'error.storage': '图片保存失败；请检查浏览器的存储空间或隐私设置。',
        'error.fontType': '只支持 TTF、OTF、WOFF 或 WOFF2 字体文件。',
        'error.fontSize': '字体文件不能超过 20 MB。',
        'error.fontStorage': '字体保存失败；请检查浏览器的存储空间或隐私设置。',
        'look.title': '背景动效',
        'look.motion': '背景鱼群与气泡动画',
        'look.motionHint': '关闭时只保留静态图案，性能负担更低。',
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
        'labels.title': '侧栏文案',
        'labels.hint': '留空会回退到默认名称。',
        'labels.workspace': '工作区标题',
        'labels.newSession': '新会话按钮',
        'labels.plugins': '「插件」按钮',
        'labels.automation': '「自动化任务」按钮',
        'labels.more': '「更多」按钮',
        'thinking.title': '思考状态',
        'thinking.phrases': '思考语句',
        'thinking.phrasesHint': '用中文分号「；」或英文分号「;」分隔；每次开始思考时随机选一句。',
        'thinking.showTimer': '显示用时',
        'thinking.showTimerHint': '保留「用时 x…」的计时显示。',
        'thinking.icon': '思考图标',
        'thinking.iconHint': '可上传 GIF / WebP 动图或 PNG / JPEG；留空时使用原来的小鲸鱼尾巴。',
        'thinking.iconHeight': '思考图标高度',
        'thinking.iconHeightHint': '拖动调整自定义图标显示高度。',
        'right.title': '右上角环境侧栏',
        'right.background': '环境侧栏背景图',
        'right.backgroundHint': '只作用于右上角展开的「环境」小面板；留空时保持透明底。它和右侧大侧栏是两块独立区域。',
        'right.blur': '环境侧栏背景模糊',
        'right.blurHint': '拖动调整环境侧栏的背景模糊强度；0 表示关闭。',
        'right.clear': '清除背景',
        'messageBox.title': '消息框',
        'messageBox.background': '消息框背景图',
        'messageBox.backgroundHint': '作用于底部输入消息的框；留空时保持原有的透明金边样式。',
        'messageBox.blur': '消息框背景模糊',
        'messageBox.blurHint': '拖动调整底部消息框的背景模糊强度；0 表示关闭。',
        'sendButton.title': '发送按钮默认图标',
        'sendButton.image': '默认状态图标',
        'sendButton.imageHint': '对话发送后，输入框右下角恢复为默认状态时显示；上传 GIF / WebP 可保留动画。留空时显示原来的空铁碗。',
        'mainRightBar.title': '右侧大侧栏',
        'mainRightBar.background': '右侧大侧栏背景图',
        'mainRightBar.backgroundHint': '作用于右上角「展开侧栏」后出现的大块侧栏；留空时保持与主界面背景的无缝衔接。',
        'mainRightBar.buttons': '三个按钮不透明度',
        'mainRightBar.buttonsHint': '调整「工作区文件」「新建终端」「更多工具」三个按钮的底色；文字和图标保持不透明。',
        'settingsPanel.title': '设置面板',
        'settingsPanel.background': '设置面板背景图',
        'settingsPanel.backgroundHint': '作用于打开「设置」后的整个面板；留空时保持原来的纯色面板。',
        'settingsPanel.blur': '设置面板背景模糊',
        'settingsPanel.blurHint': '拖动调整设置面板背景图的模糊强度；0 表示关闭。',
        'settingsPanel.cardOpacity': '内容块背景不透明度',
        'settingsPanel.cardOpacityHint': '调整设置面板里每一块内容卡片的底色不透明度；文字保持不透明，0 表示完全透明。',
        'changedFiles.title': '已编辑文件卡片',
        'changedFiles.opacity': '卡片背景不透明度',
        'changedFiles.opacityHint': '调整主对话里「已编辑 N 个文件」卡片的底色；文字保持不透明。',
        'changedFiles.blur': '卡片背景模糊',
        'changedFiles.blurHint': '拖动调整卡片背景模糊强度；0 表示关闭。',
        'badge.title': '铭牌样式',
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
        'badge.hint': '在「自定义主题 → 名称样式」选择「铭牌」后生效。自动长度时文字居中；固定长度拉长后，文字会自动拉开字距贴近两侧边框。整块铭牌的位置和长度仍可单独调整。',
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
        'page.description': 'These settings belong to the active theme preset. Switching presets under Custom themes switches the whole workshop configuration. The backdrop, logo image, UI opacity, and main palette remain under Custom themes.',
        'logo.title': 'Brand logo',
        'logo.size': 'Logo size',
        'logo.hint': 'Adjusts the top-left chibi Big Fish logo; the brand row grows with larger sizes. The logo image itself stays under Custom themes.',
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
        'preset.title': 'Workshop enhancement',
        'preset.enable': 'Enable workshop enhancement for this preset',
        'preset.hint': 'Custom themes start enabled; the built-in Default and Parchment presets start disabled. Disabling restores DSH’s own labels and thinking status.',
        'error.type': 'Only GIF, WebP, PNG, JPEG, or AVIF images are supported.',
        'error.size': 'Images must be 20 MB or smaller.',
        'error.storage': 'The image could not be saved. Check the browser’s storage space or privacy settings.',
        'error.fontType': 'Only TTF, OTF, WOFF, or WOFF2 font files are supported.',
        'error.fontSize': 'Font files must be 20 MB or smaller.',
        'error.fontStorage': 'The font could not be saved. Check the browser’s storage space or privacy settings.',
        'look.title': 'Background motion',
        'look.motion': 'Animate the fish and bubbles',
        'look.motionHint': 'When off, the patterns stay static for a lighter load.',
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
        'labels.title': 'Sidebar wording',
        'labels.hint': 'Leave a field blank to fall back to its default.',
        'labels.workspace': 'Workspace heading',
        'labels.newSession': 'New session button',
        'labels.plugins': '“Plugins” button',
        'labels.automation': '“Automation tasks” button',
        'labels.more': '“More” button',
        'thinking.title': 'Thinking status',
        'thinking.phrases': 'Thinking phrases',
        'thinking.phrasesHint': 'Separate phrases with “；” or “;”. One is chosen at random each time thinking starts.',
        'thinking.showTimer': 'Show elapsed time',
        'thinking.showTimerHint': 'Keep the “用时 x…” timer visible.',
        'thinking.icon': 'Thinking icon',
        'thinking.iconHint': 'Upload a GIF / WebP animation or PNG / JPEG. Leave empty to keep the original whale tail.',
        'thinking.iconHeight': 'Thinking icon height',
        'thinking.iconHeightHint': 'Drag to change the custom icon height.',
        'right.title': 'Top-right environment panel',
        'right.background': 'Environment panel image',
        'right.backgroundHint': 'Applies only to the small Environment panel opened from the top-right corner. It is separate from the large right sidebar.',
        'right.blur': 'Environment panel background blur',
        'right.blurHint': 'Adjust the environment panel’s background blur strength; 0 turns it off.',
        'right.clear': 'Clear background',
        'messageBox.title': 'Message box',
        'messageBox.background': 'Message box image',
        'messageBox.backgroundHint': 'Applies to the composer at the bottom of the conversation. Leave empty to keep the existing transparent gold-bordered style.',
        'messageBox.blur': 'Message box background blur',
        'messageBox.blurHint': 'Adjust the composer’s background blur strength; 0 turns it off.',
        'sendButton.title': 'Send button default icon',
        'sendButton.image': 'Default-state icon',
        'sendButton.imageHint': 'Shown when the composer returns to its default state after sending. GIF / WebP keeps animating. Leave empty for the original empty iron bowl.',
        'mainRightBar.title': 'Large right sidebar',
        'mainRightBar.background': 'Large right sidebar image',
        'mainRightBar.backgroundHint': 'Applies to the large sidebar opened by the top-right expand control; leave empty to keep it seamlessly connected to the main backdrop.',
        'mainRightBar.buttons': 'Three-button opacity',
        'mainRightBar.buttonsHint': 'Adjusts the background of the Workspace files, New terminal, and More tools buttons; text and icons stay opaque.',
        'settingsPanel.title': 'Settings panel',
        'settingsPanel.background': 'Settings panel image',
        'settingsPanel.backgroundHint': 'Applies to the whole panel opened by Settings; leave empty for the original solid panel.',
        'settingsPanel.blur': 'Settings panel background blur',
        'settingsPanel.blurHint': 'Adjust the blur of the selected settings-panel image; 0 turns it off.',
        'settingsPanel.cardOpacity': 'Content card background opacity',
        'settingsPanel.cardOpacityHint': 'Adjusts the background opacity of every content card in Settings; text stays opaque, 0 makes cards fully transparent.',
        'changedFiles.title': 'Changed-files card',
        'changedFiles.opacity': 'Card background opacity',
        'changedFiles.opacityHint': 'Changes the background of the “Edited N files” card in the conversation; text stays opaque.',
        'changedFiles.blur': 'Card background blur',
        'changedFiles.blurHint': 'Adjust the card’s background blur; 0 turns it off.',
        'badge.title': 'Nameplate style',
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
        'badge.hint': 'Applies when Name style is set to “Badge” under Custom themes. Text is centered in automatic mode; when the fixed length is stretched, the characters spread out to meet both side frames. The whole plate position and length are adjustable.',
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
      enabled: true,
      labels: {
        workspace: '餐桌',
        newSession: '再来一碗',
        plugins: '插件',
        automation: '自动化任务',
        more: '更多',
      },
      backgroundMotion: false,
      borderColor: '#deba75',
      cornerColor: '#deba75',
      brandAlign: 'center',
      environmentGlassBlur: 0,
      composerGlassBlur: 0,
      rightSidebarButtonOpacity: 100,
      settingsBackgroundBlur: 0,
      settingsCardOpacity: 100,
      changedFilesOpacity: 100,
      changedFilesBlur: 0,
      userBubbleOpacity: 100,
      brandLogoSize: 40,
      thinking: {
        phrases: '正在吞噬白米饭',
        showTimer: true,
        iconHeight: 40,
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
      const normalizedLabels = {}
      for (const key of LABEL_KEYS) {
        normalizedLabels[key] = typeof labels[key] === 'string'
          ? labels[key]
          : DEFAULT_SETTINGS.labels[key]
      }
      return {
        enabled: input.enabled !== false,
        labels: normalizedLabels,
        backgroundMotion: input.backgroundMotion === true,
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
        settingsCardOpacity: clampNumber(input.settingsCardOpacity, 0, 100, 100),
        changedFilesOpacity: clampNumber(input.changedFilesOpacity, 0, 100, 100),
        changedFilesBlur: clampNumber(input.changedFilesBlur, 0, 24, 0),
        userBubbleOpacity: clampNumber(input.userBubbleOpacity, 0, 100, 100),
        brandLogoSize: clampNumber(input.brandLogoSize, 24, 64, 40),
        thinking: {
          phrases: typeof thinking.phrases === 'string'
            ? thinking.phrases
            : DEFAULT_SETTINGS.thinking.phrases,
          showTimer: thinking.showTimer !== false,
          iconHeight: clampNumber(thinking.iconHeight, 16, 72, DEFAULT_SETTINGS.thinking.iconHeight),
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

    function isBuiltinThemeKey(themeKey) {
      return typeof themeKey === 'string'
        && Object.prototype.hasOwnProperty.call(BUILTIN_THEMES, themeKey.toLowerCase())
    }

    function themeLocaleCode() {
      try {
        const active = ctxRef && ctxRef.locale && typeof ctxRef.locale.getSnapshot === 'function'
          ? ctxRef.locale.getSnapshot().active
          : 'zh'
        return String(active || 'zh').toLowerCase().startsWith('zh') ? 'zh' : 'en'
      } catch (error) {
        return 'zh'
      }
    }

    function presetNameForTheme(themeKey) {
      if (!themeKey) return ''
      const builtin = BUILTIN_THEMES[String(themeKey).toLowerCase()]
      if (builtin) return builtin[themeLocaleCode()]
      return String(themeKey)
    }

    function workshopTitleForPresetName(name) {
      const trimmed = String(name || '').trim()
      if (!trimmed) return ''
      if (/工坊$/u.test(trimmed) || /workshop$/iu.test(trimmed)) return trimmed
      return trimmed + (themeLocaleCode() === 'zh' ? '工坊' : ' workshop')
    }

    function currentWorkshopTitle(t) {
      if (!state.activeThemeKey) return t('section')
      return workshopTitleForPresetName(presetNameForTheme(state.activeThemeKey))
    }

    function loadPresetStore() {
      try {
        const stored = localStorage.getItem(PRESET_STORAGE_KEY)
        if (stored) {
          const parsed = JSON.parse(stored)
          if (parsed && parsed.presets && typeof parsed.presets === 'object') {
            const presets = {}
            for (const [key, value] of Object.entries(parsed.presets)) {
              presets[key] = normalizeSettings(value)
            }
            const activeThemeKey = typeof parsed.activeThemeKey === 'string' ? parsed.activeThemeKey : null
            return {
              activeThemeKey,
              presets,
              settings: activeThemeKey && presets[activeThemeKey]
                ? presets[activeThemeKey]
                : normalizeSettings(DEFAULT_SETTINGS),
              fromLegacy: false,
            }
          }
        }
      } catch (error) {
        console.warn('[dafeiyu-studio] could not read preset settings', error)
      }
      return {
        activeThemeKey: null,
        presets: {},
        settings: loadSettings(),
        fromLegacy: true,
      }
    }

    function createPresetForTheme(themeKey, sourceSettings) {
      const preset = normalizeSettings(sourceSettings || DEFAULT_SETTINGS)
      if (isBuiltinThemeKey(themeKey)) preset.enabled = false
      else if (!sourceSettings) preset.enabled = true
      return preset
    }

    const loadedPresetStore = loadPresetStore()
    const state = {
      activeThemeKey: loadedPresetStore.activeThemeKey,
      presets: loadedPresetStore.presets,
      settings: loadedPresetStore.settings,
      legacyImport: loadedPresetStore.fromLegacy,
      assets: {
        statusIcon: null,
        rightPanelBackground: null,
        composerBackground: null,
        rightSidebarBackground: null,
        settingsBackground: null,
        cornerBackground: null,
        composerSendDefault: null,
        brandFont: null,
      },
    }
    const listeners = new Set()

    function savePresetStore() {
      try {
        localStorage.setItem(PRESET_STORAGE_KEY, JSON.stringify({
          version: 1,
          activeThemeKey: state.activeThemeKey,
          presets: state.presets,
        }))
      } catch (error) {
        console.warn('[dafeiyu-studio] could not save preset settings', error)
      }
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
        state.legacyImport = false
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
        rightPanelBackground: null,
        composerBackground: null,
        rightSidebarBackground: null,
        settingsBackground: null,
        cornerBackground: null,
        composerSendDefault: null,
        brandFont: null,
        ...loaded,
      }
      notify()
    }

    function releaseAssets() {
      for (const key of ASSET_KEYS) {
        const asset = state.assets[key]
        if (asset && asset.url) URL.revokeObjectURL(asset.url)
      }
      state.assets = {
        statusIcon: null,
        rightPanelBackground: null,
        composerBackground: null,
        rightSidebarBackground: null,
        settingsBackground: null,
        cornerBackground: null,
        composerSendDefault: null,
        brandFont: null,
      }
    }

    // ---------------------------------------------------------------------
    // Follow the preset selected in the installed Custom themes plugin
    // ---------------------------------------------------------------------

    let refreshNavLabel = () => {}
    let assetsLoadedForTheme = null

    function themeEndpoint(query = '') {
      return new URL(`/api/dsh-custom-themes/settings${query}`, window.location.origin).href
    }

    function themeRequestHeaders() {
      return { 'X-DSH-Custom-Themes': '1' }
    }

    const CUSTOM_THEME_CSS_ANCHOR = '#dsh-custom-themes'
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
          const own = `:is(.${found}, ${CUSTOM_THEME_CSS_ANCHOR})`
          return last ? `${own}:is([class="${found}"], [class$=" ${found}"])` : own
        },
      )
    }

    function refreshThemeCssResolution() {
      const next = resolveDshSelectors(customThemeCssSource)
      if (next === customThemeCssResolved) return
      customThemeCssResolved = next
      if (runtimeActive) renderRuntimeStyle()
    }

    function updateCustomThemeCss(text) {
      if (typeof text !== 'string' || text === customThemeCssSource) return
      customThemeCssSource = text
      refreshThemeCssResolution()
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

    async function adoptThemeKey(themeKey) {
      if (typeof themeKey !== 'string' || !themeKey) return
      let changed = false
      if (!state.activeThemeKey) {
        if (state.legacyImport) {
          const migrated = normalizeSettings(state.settings)
          if (isBuiltinThemeKey(themeKey)) migrated.enabled = false
          state.presets = { ...state.presets, [themeKey]: migrated }
          state.activeThemeKey = themeKey
          state.settings = migrated
          state.legacyImport = false
          savePresetStore()
        } else {
          const preset = state.presets[themeKey] || createPresetForTheme(themeKey)
          state.presets = { ...state.presets, [themeKey]: preset }
          state.activeThemeKey = themeKey
          state.settings = preset
          savePresetStore()
        }
        changed = true
      } else if (state.activeThemeKey !== themeKey) {
        state.presets = { ...state.presets, [state.activeThemeKey]: state.settings }
        const preset = state.presets[themeKey] || createPresetForTheme(themeKey)
        state.presets = { ...state.presets, [themeKey]: preset }
        state.activeThemeKey = themeKey
        state.settings = preset
        state.legacyImport = false
        savePresetStore()
        changed = true
      }

      if (state.activeThemeKey === themeKey && assetsLoadedForTheme !== themeKey) {
        if (state.legacyImport || changed) await migrateLegacyAssets(themeKey)
        const requested = themeKey
        await loadAssetsForTheme(requested)
        if (state.activeThemeKey === requested) assetsLoadedForTheme = requested
      }

      if (changed) {
        notify()
        refreshNavLabel()
      }
    }

    async function syncActiveThemeFromServer(signal) {
      const response = await fetch(themeEndpoint(), {
        headers: themeRequestHeaders(),
        credentials: 'same-origin',
        cache: 'no-store',
        signal,
      })
      if (!response.ok) return
      const payload = await response.json()
      const customCss = payload && payload.settings && payload.settings.css
      if (customCss && typeof customCss.text === 'string') {
        updateCustomThemeCss(customCss.text)
      }
      const activeTheme = payload && typeof payload.activeTheme === 'string'
        ? payload.activeTheme
        : null
      if (activeTheme) await adoptThemeKey(activeTheme)
    }

    function startThemeSync(ctx) {
      const controller = new AbortController()
      let stopped = false
      let queued = false
      let running = false
      let retryTimer = 0
      let retryDelay = 1500

      function sleep(ms) {
        return new Promise((resolve) => {
          retryTimer = window.setTimeout(resolve, ms)
        })
      }

      function requestSync() {
        queued = true
        if (running) return
        running = true
        void (async () => {
          while (!stopped && queued) {
            queued = false
            try {
              await syncActiveThemeFromServer(controller.signal)
            } catch (error) {
              if (!stopped && !controller.signal.aborted) {
                console.warn('[dafeiyu-studio] could not read active theme preset', error)
              }
            }
          }
          running = false
        })()
      }

      async function watchLoop() {
        while (!stopped) {
          try {
            const response = await fetch(themeEndpoint('?watch'), {
              headers: themeRequestHeaders(),
              credentials: 'same-origin',
              cache: 'no-store',
              signal: controller.signal,
            })
            if (!response.ok || !response.body) throw new Error('theme watch unavailable')
            retryDelay = 1500
            const reader = response.body.getReader()
            const decoder = new TextDecoder()
            let buffer = ''
            while (!stopped) {
              const { done, value } = await reader.read()
              if (done) break
              buffer += decoder.decode(value, { stream: true })
              if (buffer.includes('data:')) {
                buffer = ''
                requestSync()
              }
              if (buffer.length > 8192) buffer = buffer.slice(-1024)
            }
          } catch (error) {
            if (stopped || controller.signal.aborted) break
          }
          if (stopped) break
          await sleep(retryDelay)
          retryDelay = Math.min(retryDelay * 1.6, 15000)
        }
      }

      if (state.activeThemeKey && assetsLoadedForTheme !== state.activeThemeKey) {
        const requested = state.activeThemeKey
        loadAssetsForTheme(requested).then(() => {
          if (state.activeThemeKey === requested) assetsLoadedForTheme = requested
        }).catch((error) => {
          console.warn('[dafeiyu-studio] could not load initial images', error)
        })
      }
      refreshNavLabel()
      requestSync()
      void watchLoop()

      return () => {
        stopped = true
        controller.abort()
        if (retryTimer) window.clearTimeout(retryTimer)
      }
    }

    // ---------------------------------------------------------------------
    // Runtime styling and the thinking-status renderer
    // ---------------------------------------------------------------------

    let runtimeActive = false
    let runtimeStyle = null
    let runtimeObserver = null
    let runtimeHeadObserver = null
    let scanScheduled = false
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
[data-dfy-running-custom] > img {
  display: block;
  flex: none;
  height: var(--dfy-status-icon-height, 40px);
  width: auto;
  max-width: 128px;
  object-fit: contain;
  border-radius: 4px;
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
[class*="brandIdentity"]:has(.dsh-custom-themes-brand-name) {
  flex: 1 1 auto !important;
  min-width: 0 !important;
  height: auto !important;
}
[class*="brandName"]:has(.dsh-custom-themes-brand-name) {
  flex: 1 1 auto !important;
  min-width: 0 !important;
  height: auto !important;
  justify-content: var(--dfy-brand-align, center) !important;
}
[class*="brandName"]:has(.dsh-custom-themes-brand-name[data-badge]) {
  justify-content: var(--dfy-badge-align, center) !important;
}
.dsh-custom-themes-brand-name {
  font-family: var(--dfy-brand-font, inherit) !important;
}
[class*="brandIdentity"] .dsh-custom-themes-brand-mark {
  height: var(--dfy-brand-logo-size, 40px) !important;
  width: var(--dfy-brand-logo-size, 40px) !important;
  max-width: none !important;
  max-height: none !important;
  object-fit: contain !important;
}
[class*="brandIdentity"]:has(.dsh-custom-themes-brand-mark) {
  height: auto !important;
  min-height: var(--dfy-brand-logo-size, 40px) !important;
}
[class*="logoRow"]:has(.dsh-custom-themes-brand-mark) {
  height: auto !important;
  min-height: 60px !important;
}
/* Compact plaque: the direct slot wrapper owns the carved frame/fill and the
   inner base badge becomes transparent text. Rails stop at the crescent sides. */
[class*="brandName"] > :has(> .dsh-custom-themes-brand-name[data-badge]) {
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
  color: var(--dfy-badge-text, var(--dsw-alias-label-primary-inverted)) !important;
  isolation: isolate;
}
[class*="brandName"] > :has(> .dsh-custom-themes-brand-name[data-badge]) > .dsh-custom-themes-brand-name[data-badge] {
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
[class*="brandName"] > :has(> .dsh-custom-themes-brand-name[data-badge])::before,
[class*="brandName"] > :has(> .dsh-custom-themes-brand-name[data-badge])::after {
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
[class*="brandName"] > :has(> .dsh-custom-themes-brand-name[data-badge])::before {
  left: 0;
}
[class*="brandName"] > :has(> .dsh-custom-themes-brand-name[data-badge])::after {
  right: 0;
  transform: scaleX(-1);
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
.dfy-studio-card > h3 {
  margin: 0 0 12px;
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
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
.dfy-studio-color output {
  color: var(--dsw-alias-label-secondary, #a5c0df);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  text-transform: uppercase;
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
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(158, 196, 232, 0.16));
  border-radius: 8px;
  background: var(--dsw-alias-bg-module-platform, var(--dsw-alias-bg-layer-2, #0d2136));
  color: var(--dsw-alias-label-primary, #eaf3ff);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.dfy-studio-button:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 197, 255, 0.10));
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
      if (!settings.enabled) return css
      if (customThemeCssResolved) css += `\n${customThemeCssResolved}`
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
      css += STATUS_CSS + NAMEPLATE_CSS
      css += `\n:root { --dfy-status-icon-height: ${settings.thinking.iconHeight}px; --dfy-user-bubble-opacity: ${settings.userBubbleOpacity}%; --dfy-brand-logo-size: ${settings.brandLogoSize}px; --dfy-corner-color: ${cssColor(settings.cornerColor, '#deba75')}; }`
      const brandAlign = { center: 'center', left: 'flex-start', right: 'flex-end' }[settings.brandAlign] || 'center'
      css += `\n[class*="brandName"]:has(.dsh-custom-themes-brand-name) { --dfy-brand-align: ${brandAlign}; }`
      const badgeAlign = { center: 'center', left: 'flex-start', right: 'flex-end' }[settings.badge.position] || 'center'
      css += `\n[class*="brandName"]:has(.dsh-custom-themes-brand-name[data-badge]) { --dfy-badge-align: ${badgeAlign}; }`
      const brandFont = state.assets.brandFont
      if (brandFont && brandFont.url) {
        const format = fontFormatForAsset(brandFont)
        css += `\n@font-face { font-family: "DFY Brand Font"; src: url(${cssString(brandFont.url)})${format ? ` format(${cssString(format)})` : ''}; font-display: swap; }`
        css += `\n:root { --dfy-brand-font: "DFY Brand Font", var(--dsw-font-family, sans-serif); }`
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
      if (settings.backgroundMotion) {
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
      const badge = settings.badge
      const badgeBackground = badge.enabled
        ? cssColor(badge.background, '#c9a45c')
        : 'var(--dsw-alias-label-primary)'
      const badgeText = badge.enabled
        ? cssColor(badge.text, '#071322')
        : 'var(--dsw-alias-label-primary-inverted)'
      css += `
[class*="brandName"] > :has(> .dsh-custom-themes-brand-name[data-badge]) {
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
body [class*="brandName"] > :has(> .dsh-custom-themes-brand-name[data-badge]) {
  padding: 0 12px !important;
}
body [class*="brandName"] > :has(> .dsh-custom-themes-brand-name[data-badge]) > .dsh-custom-themes-brand-name[data-badge] {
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
}
`
      }
      if (settings.settingsCardOpacity < 100) {
        const opacity = settings.settingsCardOpacity
        css += `
[data-shortcut-modal="settings"] {
  --dfy-settings-card-base: var(--dsw-alias-settings-card-fill);
}
[data-shortcut-modal="settings"] * {
  --dsw-alias-settings-card-fill: color-mix(in srgb, var(--dfy-settings-card-base) ${opacity}%, transparent);
}
`
      }
      if (settings.changedFilesOpacity < 100) {
        const opacity = settings.changedFilesOpacity
        css += `
body [data-changed-files] {
  --changes-fill: color-mix(in srgb, var(--dsw-alias-card-fill) ${opacity}%, transparent) !important;
  --changes-hover: color-mix(in srgb, var(--dsw-alias-card-fill-hover) ${opacity}%, transparent) !important;
  background-color: color-mix(in srgb, var(--dsw-alias-bg-layer-1) ${opacity}%, transparent) !important;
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

        const iconUrl = state.assets.statusIcon && state.assets.statusIcon.url
        let image = custom.querySelector('[data-dfy-running-icon-img]')
        if (iconUrl) {
          if (!image) {
            image = document.createElement('img')
            image.setAttribute('data-dfy-running-icon-img', '')
            image.alt = ''
            image.draggable = false
            custom.insertBefore(image, text)
          }
          if (image.getAttribute('src') !== iconUrl) image.src = iconUrl
          element.setAttribute('data-dfy-running-icon', '')
        } else {
          if (image) image.remove()
          element.removeAttribute('data-dfy-running-icon')
        }

        const showTimer = state.settings.thinking.showTimer && hasTimer
        const label = phrase + (showTimer ? `，用时 ${timerMatch[1]} ···` : '')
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
      if (!runtimeActive || !state.settings.enabled) return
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
      if (!runtimeActive || !state.settings.enabled) return
      scanRunning()
      for (const controller of runningControllers.values()) controller.update()
    }

    function disposeRunningControllers() {
      for (const controller of runningControllers.values()) controller.dispose()
      runningControllers.clear()
    }

    function refreshRuntime() {
      if (!runtimeActive) return
      renderRuntimeStyle()
      if (!state.settings.enabled) {
        disposeRunningControllers()
        return
      }
      refreshRunning()
    }

    function clearOrphanRuntimeArtifacts() {
      for (const node of document.querySelectorAll('[data-dfy-running-custom]')) node.remove()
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
      disposeRunningControllers()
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

    function FieldRow(props) {
      return h('div', { className: 'dfy-studio-row' },
        h('div', { className: 'dfy-studio-label' }, props.label),
        h('div', { className: 'dfy-studio-control' },
          props.children,
          props.hint ? h('p', { className: 'dfy-studio-hint' }, props.hint) : null
        )
      )
    }

    function StudioCard(props) {
      return h('section', { className: 'dfy-studio-card' },
        h('h3', { className: 'dfy-studio-card-title' }, props.title),
        props.children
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

    function PreviewFrame(props) {
      return h('div', { className: 'dfy-studio-preview-frame' },
        props.children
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

    function SettingsPage({ t }) {
      const [, bump] = useReducer((value) => value + 1, 0)
      const [error, setError] = useState('')
      const [busy, setBusy] = useState('')
      const [cropTarget, setCropTarget] = useState(null)
      useEffect(() => subscribe(() => bump()), [])
      const settings = state.settings
      const assets = state.assets

      async function pickAsset(key, file) {
        setError('')
        if (!isAllowedImage(file)) {
          setError(t('error.type'))
          return
        }
        if (file.size > MAX_IMAGE_BYTES) {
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

      async function pickFont(file) {
        setError('')
        if (!isAllowedFont(file)) {
          setError(t('error.fontType'))
          return
        }
        if (file.size > MAX_FONT_BYTES) {
          setError(t('error.fontSize'))
          return
        }
        setBusy('brandFont')
        try {
          await replaceAsset('brandFont', file)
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
      const brandFont = assets.brandFont

      function assetField(key, asset, label, hint) {
        return h(FieldRow, { label, hint },
          h('div', { className: 'dfy-studio-asset' },
            h(PreviewFrame, null,
              asset
                ? h('img', { className: 'dfy-studio-bg-preview', src: asset.url, alt: '' })
                : h('span', { className: 'dfy-studio-asset-none' }, t('asset.none'))
            ),
            h('div', { className: 'dfy-studio-asset-body' },
              asset && asset.name ? h('div', { className: 'dfy-studio-asset-name' }, asset.name) : null,
              h('div', { className: 'dfy-studio-actions' },
                h(FilePicker, {
                  accept: IMAGE_ACCEPT,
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

      function fontField(asset) {
        return h(FieldRow, { label: t('brand.font'), hint: t('brand.fontHint') },
          h('div', { className: 'dfy-studio-asset' },
            h(PreviewFrame, null,
              asset
                ? h('span', {
                    className: 'dfy-studio-font-preview',
                    style: { fontFamily: '"DFY Brand Font", serif' },
                    'aria-hidden': 'true',
                  }, t('brand.fontSample'))
                : h('span', { className: 'dfy-studio-asset-none' }, t('brand.fontNone'))
            ),
            h('div', { className: 'dfy-studio-asset-body' },
              asset && asset.name ? h('div', { className: 'dfy-studio-asset-name' }, asset.name) : null,
              h('div', { className: 'dfy-studio-actions' },
                h(FilePicker, {
                  accept: FONT_ACCEPT,
                  label: busy === 'brandFont'
                    ? t('brand.fontBusy')
                    : asset ? t('brand.fontReplace') : t('brand.fontChoose'),
                  disabled: busy !== '',
                  onPick: pickFont,
                }),
                asset ? h('button', {
                  type: 'button',
                  className: 'dfy-studio-button',
                  disabled: busy !== '',
                  onClick: () => clearAsset('brandFont'),
                }, t('brand.fontClear')) : null
              )
            )
          )
        )
      }

      return h('div', { className: 'dfy-studio-page' },
        h('header', { className: 'dfy-studio-head' },
          h('h2', null, currentWorkshopTitle(t)),
          h('p', null, t('page.description'))
        ),
        error ? h('div', { className: 'dfy-studio-error', role: 'alert' }, error) : null,
        h(StudioCard, { title: t('preset.title') },
          h(FieldRow, { label: t('preset.enable'), hint: t('preset.hint') },
            h('label', { className: 'dfy-studio-check' },
              h('input', {
                type: 'checkbox',
                checked: settings.enabled,
                'aria-label': t('preset.enable'),
                onChange: (event) => setTopValue('enabled', event.target.checked),
              })
            )
          )
        ),
        h(StudioCard, { title: t('logo.title') },
          h(FieldRow, { label: t('logo.size'), hint: t('logo.hint') },
            h(RangeControl, {
              value: settings.brandLogoSize,
              min: 24, max: 64, step: 1, unit: 'px',
              label: t('logo.size'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('brandLogoSize', value),
            })
          )
        ),
        h(StudioCard, { title: t('brand.title') },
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
          fontField(brandFont)
        ),
        h(StudioCard, { title: t('look.title') },
          h(FieldRow, { label: t('look.motion'), hint: t('look.motionHint') },
            h('label', { className: 'dfy-studio-check' },
              h('input', {
                type: 'checkbox',
                checked: settings.backgroundMotion,
                'aria-label': t('look.motion'),
                onChange: (event) => setTopValue('backgroundMotion', event.target.checked),
              })
            )
          )
        ),
        h(StudioCard, { title: t('border.title') },
          h(FieldRow, { label: t('border.color'), hint: t('border.hint') },
            h('div', { className: 'dfy-studio-color' },
              h('input', {
                type: 'color',
                value: settings.borderColor,
                'aria-label': t('border.color'),
                onChange: (event) => setTopValue('borderColor', event.target.value),
              }),
              h('output', null, settings.borderColor)
            )
          )
        ),
        h(StudioCard, { title: t('corner.title') },
          h(FieldRow, { label: t('corner.color'), hint: t('corner.colorHint') },
            h('div', { className: 'dfy-studio-color' },
              h('input', {
                type: 'color',
                value: settings.cornerColor,
                'aria-label': t('corner.color'),
                onChange: (event) => setTopValue('cornerColor', event.target.value),
              }),
              h('output', null, settings.cornerColor)
            )
          ),
          assetField('cornerBackground', cornerBackground, t('corner.image'), t('corner.imageHint'))
        ),
        h(StudioCard, { title: t('bubble.title') },
          h(FieldRow, { label: t('bubble.opacity'), hint: t('bubble.hint') },
            h(RangeControl, {
              value: settings.userBubbleOpacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('bubble.opacity'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('userBubbleOpacity', value),
            })
          )
        ),
        h(StudioCard, { title: t('labels.title') },
          h('p', { className: 'dfy-studio-hint' }, t('labels.hint')),
          h(FieldRow, { label: t('labels.workspace') },
            h('input', {
              type: 'text',
              value: settings.labels.workspace,
              placeholder: DEFAULT_SETTINGS.labels.workspace,
              'aria-label': t('labels.workspace'),
              onChange: (event) => setLabelValue('workspace', event.target.value),
            })
          ),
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
          )
        ),
        h(StudioCard, { title: t('thinking.title') },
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
                  ? h('img', { className: 'dfy-studio-icon-preview', src: icon.url, alt: '' })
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
          )
        ),
        h(StudioCard, { title: t('right.title') },
          assetField('rightPanelBackground', environmentBackground, t('right.background'), t('right.backgroundHint')),
          h(FieldRow, { label: t('right.blur'), hint: t('right.blurHint') },
            h(RangeControl, {
              value: settings.environmentGlassBlur,
              min: 0, max: 24, step: 1, unit: 'px',
              label: t('right.blur'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('environmentGlassBlur', value),
            })
          )
        ),
        h(StudioCard, { title: t('messageBox.title') },
          assetField('composerBackground', composerBackground, t('messageBox.background'), t('messageBox.backgroundHint')),
          h(FieldRow, { label: t('messageBox.blur'), hint: t('messageBox.blurHint') },
            h(RangeControl, {
              value: settings.composerGlassBlur,
              min: 0, max: 24, step: 1, unit: 'px',
              label: t('messageBox.blur'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('composerGlassBlur', value),
            })
          )
        ),
        h(StudioCard, { title: t('sendButton.title') },
          assetField('composerSendDefault', composerSendDefault, t('sendButton.image'), t('sendButton.imageHint'))
        ),
        h(StudioCard, { title: t('mainRightBar.title') },
          assetField('rightSidebarBackground', rightSidebarBackground, t('mainRightBar.background'), t('mainRightBar.backgroundHint')),
          h(FieldRow, { label: t('mainRightBar.buttons'), hint: t('mainRightBar.buttonsHint') },
            h(RangeControl, {
              value: settings.rightSidebarButtonOpacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('mainRightBar.buttons'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('rightSidebarButtonOpacity', value),
            })
          )
        ),
        h(StudioCard, { title: t('settingsPanel.title') },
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
          h(FieldRow, { label: t('settingsPanel.cardOpacity'), hint: t('settingsPanel.cardOpacityHint') },
            h(RangeControl, {
              value: settings.settingsCardOpacity,
              min: 0, max: 100, step: 1, unit: '%',
              label: t('settingsPanel.cardOpacity'),
              editHint: t('range.editHint'),
              onChange: (value) => setTopValue('settingsCardOpacity', value),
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
        h(StudioCard, { title: t('badge.title') },
          h('p', { className: 'dfy-studio-hint' }, t('badge.hint')),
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
            h('div', { className: 'dfy-studio-color' },
              h('input', {
                type: 'color',
                value: settings.badge.background,
                'aria-label': t('badge.background'),
                onChange: (event) => setBadgeValue('background', event.target.value),
              }),
              h('output', null, settings.badge.background)
            )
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
            h('div', { className: 'dfy-studio-color' },
              h('input', {
                type: 'color',
                value: settings.badge.text,
                'aria-label': t('badge.text'),
                onChange: (event) => setBadgeValue('text', event.target.value),
              }),
              h('output', null, settings.badge.text)
            )
          ),
          h(FieldRow, { label: t('badge.border'), hint: t('badge.borderHint') },
            h('div', { className: 'dfy-studio-color' },
              h('input', {
                type: 'color',
                value: settings.badge.borderColor,
                'aria-label': t('badge.border'),
                onChange: (event) => setBadgeValue('borderColor', event.target.value),
              }),
              h('output', null, settings.badge.borderColor)
            )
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
        h('footer', { className: 'dfy-studio-footer' },
          h('div', null, t('page.autoSave')),
          h('div', null, t('page.localOnly'))
        )
      )
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const previousRuntime = window.__dshDafeiyuStudioRuntime
        if (previousRuntime && typeof previousRuntime.stop === 'function') {
          try { previousRuntime.stop() } catch (error) {}
        }
        const t = ctx.locale.bind(LOCALE_NS)
        ctxRef = ctx
        ctx.effect(() => ctx.locale.register(LOCALE_NS, 'zh', DICT.zh), 'dafeiyu-studio locale zh')
        ctx.effect(() => ctx.locale.register(LOCALE_NS, 'en', DICT.en), 'dafeiyu-studio locale en')
        let navLabelProbe = null
        refreshNavLabel = () => {
          try { if (navLabelProbe) navLabelProbe() } catch (error) {}
          navLabelProbe = null
          try {
            navLabelProbe = ctx.locale.register('dafeiyu-studio-nav-probe', 'zh', {
              n: String(Date.now()),
            })
          } catch (error) {
            console.warn('[dafeiyu-studio] could not refresh the settings label', error)
          }
        }
        ctx.effect(() => () => {
          try { if (navLabelProbe) navLabelProbe() } catch (error) {}
          navLabelProbe = null
        }, 'dafeiyu-studio nav label probe')
        ctx.effect(() => {
          startRuntime()
          const stopThemeSync = startThemeSync(ctx)
          const stop = () => {
            stopThemeSync()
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

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: SECTION_ID,
          registrant: SECTION_ID,
          order: 28,
          label: () => currentWorkshopTitle(t),
        }, () => h(SettingsPage, { t })))

        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon',
          id: SECTION_ID,
          registrant: SECTION_ID,
          order: 28,
        }, ({ size }) => h(StudioGlyph, { size })))
      },
    }
  },
})
