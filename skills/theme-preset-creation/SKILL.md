---
name: theme-preset-creation
description: Create a complete DSH Web UI theme preset from a user's idea by using the Big Fish Deep Sea Workshop theme as a reusable mother template, researching the theme, sourcing and processing images, writing icons, and producing a theme package that the plugin can load.
whenToUse: Use when the user wants to create a new theme preset, wants a theme based on a character/IP, or invokes /theme-preset-creation. Also use when the user asks to turn reference images or a visual direction into a new theme preset.
user-invocable: true
---

# Theme preset creation

Create a **new complete theme preset**, not a blank preset and not just a color swap. The
base is the installed **大肥鱼·深海工坊** theme: its CSS, layout, component colors, panel
settings, icons, fonts, and background configuration are all part of the mother template.
Only replace or adjust what the user's theme needs.

If invoked with an initial idea, use it. If important information is missing, ask a few
concise questions (name, character/IP, palette, motifs, whether the user has reference
images, and whether to use the current Big Fish look as the base). Do not ask questions
that web research or the template can answer.

## Source layout

- Plugin repository: https://github.com/Light-Plume-Dream/dsh-theme-credited-by-yourself
- Template package: `theme/ai-presets/_template/theme.json` and its `assets/` folder
- Final package: `theme/ai-presets/<id>/theme.json` plus that package's `assets/`
- Sync script: `node scripts/sync-theme.mjs`
- Credit file: `theme/CREDITS.md` (append source/license notes for external images)

The `_template` folder is intentionally skipped by the scan. Each final package must have
a lowercase kebab-case `id` and a unique display name. Copy the template, do not edit it.

## Package format

`theme.json` contains:

- `version`: package revision number; increment it whenever the package changes so browsers refresh it (the template currently starts at `6`)
- `name`: user-visible theme name
- `theme.appearance`: appearance settings (variables, backdrop, brand, hero)
- `theme.customCss`: the theme's Custom CSS layer
- `preset`: the complete workshop preset settings object
- `assets`: asset-key to relative-path mapping, for example
  `{"themeBackdrop":"assets/wallpaper.webp","brandLogo":"assets/logo.png"}`.
  Supported asset keys must come from the template's `assets` keys.

The package must be self-contained: put every custom image, font, icon, and video for that
theme under its own `assets/` folder. Do not mix files from two themes. Remove template
assets and mappings that the new theme does not need.

Use the template preset as the base, but set `backgroundMotion` to `false` unless the user
provides a dynamic wallpaper/video, and remove/unset the Big Fish dynamic video settings so
a new theme does not silently point at the previous theme's dynamic asset. The current Big
Fish default includes a dynamic wallpaper (`themeBackdropDynamic`, `dafeiyu-daily.mp4`),
Big Fish-specific labels such as `餐桌 / 再来一碗`, and the headline
`大肥鱼最最～最喜欢主人了～`. Do not copy the default Big Fish preset wholesale into a new
AI theme: use `_template`, remove/omit the inherited dynamic video unless the user
explicitly asks for it, and replace the theme name, labels, hero headline, brand text and
other Big Fish-specific copy.

## Workflow

1. Choose a unique `id` and display name. Check `theme/ai-presets/` for collisions.
2. Copy `theme/ai-presets/_template` to `theme/ai-presets/<id>`.
3. Research the subject first when it is a character/IP:
   - use web search and reliable wikis/pages for canonical colors, symbols, personality,
     preferences, motifs, official emblems, and official emoji/stickers;
   - record the URLs and any license/attribution notes.
   Do not invent a character's established traits when you can verify them.
4. Plan the element set: static wallpaper, logo/brand image, hero image, settings
   background, status icons, send/sending/stop icons, guide icons, switch thumb, fonts,
   avatar/nameplate decorations, and SVG icons. Reuse or replace template assets
   deliberately; every replaced file must be listed in `assets` under the correct author.
5. Source images:
   - use user-provided files first (crop, resize, convert to WebP/PNG, optimize);
   - otherwise search the web for suitable images/official emoji/stickers;
   - do not use AI image generation; if no suitable raster exists, build clean SVG icons
     in the theme's visual language.
   Keep source copies out of the package; keep only the processed runtime files.
6. Edit `theme.json`: set the name, appearance, preset colors/panel values/copy, and asset
   map. Keep the Big Fish structural CSS and settings as the base. Use the template's
   `theme.customCss` rather than editing the global built-in theme CSS.
7. Add attribution/source notes for external images to `theme/CREDITS.md` (or a package
   `CREDITS.md` when the source is specific to that theme).
8. Validate JSON, then run:
   `node scripts/sync-theme.mjs`
   This copies package assets into `lib/assets`, embeds the AI theme pack into the plugin,
   and preserves the built-in themes. Run it from the plugin repository root.
9. Reload the DSH web page so the new theme card can appear. Do not activate the theme
   without the user's confirmation; tell them the card name and ask whether to enable it.
   After activation, the user can continue fine-tuning from the workshop settings.

## Rules

- Never overwrite the user's existing themes or other packages.
- Never copy another theme's assets into a new package.
- Do not treat the Big Fish theme as blank: preserve its structure, CSS, and working
  component settings unless the user's theme specifically calls for a change.
- Prefer images the user supplied; when using internet images, prefer official/clearly
  attributed sources and note the license/author. Do not claim ownership of third-party art.
- Keep dynamic/video assets only when the user asked for motion; otherwise use static
  wallpapers.
- When deleting a theme later, remove its package folder and run the sync script; do not
  delete other themes' assets.

## Package revisions and dynamic assets

- When updating an existing AI theme, increase the `version` number in its `theme.json`.
  The browser refreshes the theme's appearance and preset from the package when the
  version increases, while local edits remain until then.
- A `.mp4`/`.webm`/`.mov` listed in the package assets map can be used for a dynamic
  wallpaper; `node scripts/sync-theme.mjs` embeds it into the generated client data because
  the static package-asset route serves images and fonts only. Keep dynamic files reasonably
  small (prefer a 1080p, short loop).
- The built-in Big Fish default also ships a dynamic brand logo and animated WebP icons
  for the thinking state and composer send/stop buttons. A new theme must replace those
  with its own character assets, or leave a deliberate static alternative; do not rely on
  the Big Fish GIF/WebP files. Package-asset route filenames for images should use PNG,
  WebP, JPG, or SVG; user uploads may still be GIF, but cannot be shipped as `.gif` defaults.

## Right sidebar consistency

Do not add a `rightSidebarBackground` image by default. The large right sidebar
should normally show the shared main backdrop and match the main conversation
surface. The preset can now opt into independent `rightSidebarBackgroundBlur` and
`rightSidebarBackgroundOpacity` values: blur defaults to 0, and opacity -1 means
"follow the main backdrop" (with a dedicated image, -1 resolves to 100). Leave -1
unless there is a deliberate reason to diverge.

When checking a theme, expand the right large sidebar and compare left and right:
- brightness / dimming should usually match the main conversation panel;
- background blur should usually match the main wallpaper blur;
- do not set `rightSidebarBackground` unless the user explicitly asks for a dedicated
  right-sidebar image;
- if you intentionally set a separate blur/opacity, inspect the expanded panel and
  confirm the text, tabs, and floating panels stay readable and layered correctly.

Do not add custom CSS that moves or restyles the DSH split, fullscreen, or
collapse controls. The plugin owns their adjust-button placement: split/fullscreen
share an adjust button to the left of split, and the collapse control has its own
adjust button below it.

## Left sidebar corner ornament

Default to the Big Fish corner filigree: reuse its shape and tint it to the
theme border colours. Keep it about 128px, attached to the top and right border;
the sidebar collapse button is part of the composition and its 16px glyph must
remain legible. Avoid red seals and large bright blocks. The `_template` package
includes the Big Fish filigree as `assets/corner-ornament.webp`; the same artwork
is the normal default for new themes.

## Environment panel colours

Set the environment panel's text and icon colours to the theme palette rather than
leaving Big Fish's defaults:
`environmentTitleColor`, `backgroundJobsTitleColor`,
`environmentFileIconColor`, `environmentFileTimeColor`, and
`environmentTextColor`. Check the environment/background-jobs sections after
applying the theme.

## Scroll-to-bottom button

The round button that appears above the right side of the composer after scrolling
up must be themed. Set `scrollBottomBgColor` and `scrollBottomIconColor` in
`uiColors`; scroll the conversation up to verify both the background and the
chevron icon read clearly against the theme.

## Conversation text contrast

The plugin exposes a global text-outline setting in each preset:
`textOutlineEnabled` (default false) and `textOutlineColor`. It applies to all
interface text, not just the main conversation. Enable it when the wallpaper makes
text hard to separate from the background, and choose an outline colour that
contrasts with both the text and the wallpaper. When it is disabled, do not add a
theme-specific text shadow for the main conversation; the switch must remain
authoritative. Use `conversationTextColor` for the main conversation colour and do
not use `globalFontColor` to fix it: the left sidebar and environment panel have
independent palettes and should stay unchanged.

For a bright or white main backdrop, keep a highlight theme colour (for example the
Cyrene theme's bright pink `#ff9fe8`) instead of switching the whole conversation
to dark text. Verify the edited-file status blocks, file cards, code blocks, top
conversation labels, user message bubble, and copy/action icons. Also verify the
small metadata rows: image-read filenames, “Completed, duration” turn status,
written-file names, and per-turn token usage. These use the secondary/tertiary
label tiers; keep them near full opacity (for example 94/90/88 percent) for bright
highlight colours, and verify that the global outline reaches them. Dark
conversation text is risky because it can disappear against dark cards; if the
backdrop is inherently dark, use a light conversation colour instead.


## Left feature pages and More menu

The preset exposes separate background controls for the surfaces opened from the
left sidebar: `pluginsPageBg`, `pluginsPageBgOpacity`, and `pluginsPageBgBlur`;
`automationPageBg`, `automationPageBgOpacity`, and `automationPageBgBlur`; and
`moreMenuBg`, `moreMenuBgOpacity`, and `moreMenuBgBlur`. Leave the page background
colors empty to follow the theme main background; `pluginsPageBgOpacity: -1`
follows the main-area panel opacity, while the automation page defaults to 100%.
The More menu defaults to `#303136` at 64% with a 40px blur. Only diverge from
these defaults when it improves readability; check the Plugins page, Automation
page, and the More menu after changing them.

The same card now exposes the inner surfaces:
- `pluginsHeaderBg` / `pluginsHeaderBgOpacity` (20 by default) / `pluginsHeaderBgBlur`
  control the Plugins page top bar behind the Refresh button;
- `pluginsRefreshLabel`, `pluginsAddLabel`, and `pluginsToolbarTextColor` customize
  the Refresh and Add plugin buttons (empty labels keep DSH copy; button fonts follow
  the global font);
- `automationControlsBg` / `automationControlsBgOpacity` (20 by default) /
  `automationControlsBgBlur`, `automationControlsTextColor`, and the
  `automationNewLabel` / `automationActiveLabel` / `automationPausedLabel` /
  `automationEndedLabel` / `automationAllLabel` / `automationEmptyActionLabel`
  fields customize the Automation page control buttons;
- `automationNewIcon`, `automationNewMoreIcon`, `automationSearchIcon`,
  `automationSearchClearIcon`, `automationMoreIcon`, and `automationRowIcon` replace
  the matching button icons;
- `sessionHoverBg` / `sessionHoverBgOpacity` / `sessionHoverBgBlur` and
  `sessionHoverTitleColor` / `sessionHoverTextColor` / `sessionHoverMetaColor`
  control the info card shown while hovering a conversation under a workspace;
- `titlebarBg` / `titlebarBgOpacity` / `titlebarBgBlur`,
  `titlebarMenuTextColor`, and `titlebarButtonColor` control the desktop title
  bar on Windows / Linux desktop builds (no effect in the browser Web UI);
- `deliverableCardBg` / `deliverableCardBgOpacity` / `deliverableCardBgBlur`
  and `deliverableCardTextColor` style the delivered-file cards; the optional
  `deliverableCardFont` asset sets their font. The Web UI remains the reference
  for the rest of the settings.

These defaults are neutral: leave colors empty and labels empty unless the theme
needs a specific treatment. The current Big Fish preset uses 9% for
`automationPageBgOpacity`; other themes keep 100%.

## Character logos

When the theme is centered on a character, make `brandLogo` a Q版/chibi of that
character rather than a straight crop of an official close-up portrait. Use a head
or head-and-shoulders crop so it remains readable at the usual 40–44 px brand size,
place it on a themed circular badge background, and let the plugin's own logo frame
and bow overlay finish the badge. The hero image / wallpaper can still use the
official illustration.

Use an official Q版 asset, the user's own chibi image, or a credited community chibi;
record the author and source/licence in the theme's `CREDITS.md`. If no usable chibi
of the character can be sourced, prefer a simple themed emblem over using the wrong
character. The Big Fish mother template already ships a Q版 logo as an example.
