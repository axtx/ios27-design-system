# Tokens

Every token is a CSS custom property `--<name>` (`assets/tokens.css`); `assets/tokens.json` is the source. Colors and shadows change per theme (`data-theme` on `<html>`: `light`, `dark`, `light-ic`, `dark-ic`); everything else is theme-independent. Hex values are sRGB approximations of Apple's Display P3 colors.

## Color

Apple system colors from the iOS 27 UI Kit and the HIG, with Apple's Increase Contrast variants as two more themes. Hex are sRGB approximations of Display P3. Set data-theme=light-ic or dark-ic when prefers-contrast: more.

| Token | light | dark | light-ic | dark-ic | Usage |
| --- | --- | --- | --- | --- | --- |
| `color-blue` | `#0088ff` | `#0091ff` | `#1e6ef4` | `#5cb8ff` | System blue: the default tint. Filled buttons, links, selected tab, toggles' focus, slider fill. As text it is 3.2–3.5:1 on the light grounds (bg-primary, bg-grouped-primary/secondary) and 4.3–6.5:1 in dark, so set blue text at 17px semibold or larger; Apple's value, kept exact. Light · Increased Contrast darkens it to 4.6:1 on white. |
| `color-red` | `#ff383c` | `#ff4245` | `#e9152d` | `#ff6165` | Destructive actions only: destructive alert and menu actions, delete. As text 3.2–3.6:1 on light grounds, 4.1–6.1:1 in dark; always pair with a word ("Delete"), never colour alone. |
| `color-orange` | `#ff8d28` | `#ff9230` | `#c55300` | `#ffa056` | Accent for warnings and category tints. Not a text colour on light grounds (2.1–2.3:1); fill or icon only there. |
| `color-yellow` | `#ffcc00` | `#ffd600` | `#a16a00` | `#fedf43` | Accent for highlights and category tints. Fill or icon only; never text on light grounds. |
| `color-green` | `#34c759` | `#30d158` | `#008932` | `#4ad968` | Success and the on state of Toggle. Not a text colour on light grounds (2.0–2.2:1); fills and icons, with the state carried by position or a word. |
| `color-mint` | `#00c8b3` | `#00dac3` | `#008575` | `#54dfcb` | Category accent (charts, icon tiles). Fill or icon only. |
| `color-teal` | `#00c3d0` | `#00d2e0` | `#008198` | `#3bddec` | Category accent (charts, icon tiles). Fill or icon only. |
| `color-cyan` | `#00c0e8` | `#3cd3fe` | `#007eae` | `#6dd9ff` | Category accent (charts, icon tiles). Fill or icon only. |
| `color-indigo` | `#6155f5` | `#6d7cff` | `#564ade` | `#a7aaff` | Category accent; the one accent that holds 4.5:1 as text on white (5.1:1) and in dark on bg-primary (6.0:1). |
| `color-purple` | `#cb30e0` | `#db34f2` | `#b02fc2` | `#ea8dff` | Category accent (charts, icon tiles). Fill or icon only. |
| `color-pink` | `#ff2d55` | `#ff375f` | `#e7124d` | `#ff8ac4` | Category accent (charts, icon tiles). Fill or icon only. |
| `color-brown` | `#ac7f5e` | `#b78a66` | `#956d51` | `#dba679` | Category accent (charts, icon tiles). Fill or icon only. |
| `label-primary` | `#000000` | `#ffffff` | `#000000` | `#ffffff` | Primary text and glyphs on every background and grouped background in both themes (13.9–21:1). |
| `label-secondary` | `rgba(60, 60, 67, 0.6)` | `rgba(235, 235, 245, 0.7)` | `rgba(60, 60, 67, 0.8)` | `rgba(235, 235, 245, 0.7)` | Secondary text: list trailing values, section headers and footers, field labels, alert messages. 3.3–3.4:1 on the light grounds (passes only for 24px+ or bold 19px+), 6.6–8.5:1 in dark. Apple's value, kept exact; Light · Increased Contrast lifts it to 5.3–6.0:1. For small body copy that must pass AA in the default themes, use label-primary. |
| `label-tertiary` | `rgba(60, 60, 67, 0.3)` | `rgba(235, 235, 245, 0.3)` | `rgba(60, 60, 67, 0.7)` | `rgba(235, 235, 245, 0.55)` | Placeholder text, disclosure chevrons, the search glyph. 1.7–2.5:1: never for information a person must read. |
| `label-quaternary` | `rgba(60, 60, 67, 0.18)` | `rgba(235, 235, 245, 0.16)` | `rgba(60, 60, 67, 0.55)` | `rgba(235, 235, 245, 0.4)` | Disabled and watermark text only. Decorative contrast. |
| `bg-primary` | `#ffffff` | `#000000` | `#ffffff` | `#000000` | Base screen background for plain (non-grouped) content; the selected segment's pill in SegmentedControl. |
| `bg-secondary` | `#f2f2f7` | `#1c1c1e` | `#ebebef` | `#242426` | Content layered on bg-primary (inset panels, secondary screens). |
| `bg-tertiary` | `#ffffff` | `#2c2c2e` | `#ffffff` | `#363638` | Third level: TextField input fill, content on bg-secondary. |
| `bg-primary-elevated` | `#ffffff` | `#1c1c1e` | `#ffffff` | `#242426` | bg-primary for elevated contexts (sheets, popovers) — dark lifts to #1c1c1e. |
| `bg-secondary-elevated` | `#f2f2f7` | `#2c2c2e` | `#ebebef` | `#363638` | bg-secondary inside elevated contexts. |
| `bg-tertiary-elevated` | `#ffffff` | `#3a3a3c` | `#ffffff` | `#3a3a3c` | bg-tertiary inside elevated contexts. |
| `bg-grouped-primary` | `#f2f2f7` | `#000000` | `#ebebef` | `#000000` | Screen background behind grouped lists (Page, Settings-style screens). |
| `bg-grouped-secondary` | `#ffffff` | `#1c1c1e` | `#ffffff` | `#242426` | Grouped list section and row fill (ListSection, ListRow). |
| `bg-grouped-tertiary` | `#f2f2f7` | `#2c2c2e` | `#ebebef` | `#363638` | Content inside a grouped row. |
| `bg-grouped-primary-elevated` | `#f2f2f7` | `#1c1c1e` | `#ebebef` | `#242426` | bg-grouped-primary inside sheets and popovers. |
| `bg-grouped-secondary-elevated` | `#ffffff` | `#2c2c2e` | `#ffffff` | `#363638` | bg-grouped-secondary inside sheets and popovers. |
| `bg-grouped-tertiary-elevated` | `#f2f2f7` | `#3a3a3c` | `#ebebef` | `#3a3a3c` | bg-grouped-tertiary inside sheets and popovers. |
| `fill-primary` | `rgba(120, 120, 128, 0.2)` | `rgba(120, 120, 128, 0.36)` | `rgba(120, 120, 120, 0.28)` | `rgba(120, 120, 128, 0.44)` | Thin, small shapes: Toggle off track, sheet grabber, gray Button, pressed ListRow and alert button. |
| `fill-secondary` | `rgba(120, 120, 128, 0.16)` | `rgba(120, 120, 128, 0.32)` | `rgba(120, 120, 128, 0.24)` | `rgba(120, 120, 128, 0.4)` | Medium shapes: SearchBar field, alert buttons, Slider track, clear-button hover. |
| `fill-tertiary` | `rgba(118, 118, 128, 0.12)` | `rgba(118, 118, 128, 0.24)` | `rgba(118, 118, 128, 0.2)` | `rgba(118, 118, 128, 0.32)` | Large shapes: SegmentedControl track, menu item highlight, TextField clear button. |
| `fill-quaternary` | `rgba(116, 116, 128, 0.08)` | `rgba(118, 118, 128, 0.18)` | `rgba(116, 116, 128, 0.16)` | `rgba(118, 118, 128, 0.26)` | Largest shapes and hover: alert action and menu item hover. |
| `black` | `#000000` | `#000000` | `#000000` | `#000000` | Pure black in both themes: shadow tints and the slider thumb hairline. Not a text colour (use label-primary). |
| `gray` | `#8e8e93` | `#8e8e93` | `#6c6c70` | `#aeaeb2` | Neutral glyphs and inactive icons. 3.3:1 on white, 6.4:1 on black: icons and 24px+ text only. |
| `gray-2` | `#aeaeb2` | `#636366` | `#aeaeb2` | `#545456` | Gray ramp step 2: dividers inside illustrations, inactive marks. |
| `gray-3` | `#c7c7cc` | `#48484a` | `#c7c7cb` | `#444446` | Gray ramp step 3. |
| `gray-4` | `#d1d1d6` | `#3a3a3c` | `#d1d1d5` | `#363638` | Gray ramp step 4. |
| `gray-5` | `#e5e5ea` | `#2c2c2e` | `#e5e5e9` | `#242426` | Gray ramp step 5. |
| `gray-6` | `#f2f2f7` | `#1c1c1e` | `#f2f2f6` | `#000000` | Gray ramp step 6: the lightest (light) / darkest-but-one (dark) neutral. |
| `white` | `#ffffff` | `#ffffff` | `#ffffff` | `#ffffff` | Pure white in every theme: Toggle and Slider thumbs, glyphs on icon tiles. Labels on a blue fill use on-accent. |
| `separator` | `rgba(0, 0, 0, 0.12)` | `rgba(255, 255, 255, 0.17)` | `rgba(0, 0, 0, 0.12)` | `rgba(255, 255, 255, 0.17)` | Non-opaque hairline over translucent surfaces: menu separators. |
| `separator-opaque` | `#c6c6c8` | `#38383a` | `#c6c6c8` | `#38383a` | Opaque hairline: ListRow separators. |
| `separator-vibrant` | `#e6e6e6` | `#1a1a1a` | `#e6e6e6` | `#1a1a1a` | Hairline on vibrant (materials) surfaces. |
| `vibrant-label-primary` | `#1a1a1a` | `#f5f5f5` | `#1a1a1a` | `#f5f5f5` | Primary text drawn on a material (thick/regular/thin). |
| `vibrant-label-secondary` | `#727272` | `#8a8a8a` | `#727272` | `#8a8a8a` | Secondary text on a material. 4.8:1 on white, 6.1:1 on black. |
| `vibrant-label-tertiary` | `#bfbfbf` | `#404040` | `#bfbfbf` | `#404040` | Tertiary/placeholder text on a material. Decorative contrast. |
| `vibrant-label-quaternary` | `#d9d9d9` | `#262626` | `#d9d9d9` | `#262626` | Disabled text on a material. Decorative contrast. |
| `vibrant-fill-primary` | `#cccccc` | `#333333` | `#cccccc` | `#333333` | Thin shapes on a material. |
| `vibrant-fill-secondary` | `#e0e0e0` | `#1f1f1f` | `#e0e0e0` | `#1f1f1f` | Medium shapes on a material. |
| `vibrant-fill-tertiary` | `#ededed` | `#121212` | `#ededed` | `#121212` | Large shapes on a material. |
| `overlay-default` | `rgba(0, 0, 0, 0.2)` | `rgba(0, 0, 0, 0.48)` | `rgba(0, 0, 0, 0.2)` | `rgba(0, 0, 0, 0.48)` | Dimming scrim behind modal Alert and Sheet (HIG: dim to focus a modal task). |
| `overlay-activity` | `rgba(0, 0, 0, 0.2)` | `rgba(0, 0, 0, 0.29)` | `rgba(0, 0, 0, 0.2)` | `rgba(0, 0, 0, 0.29)` | Scrim behind the share/activity sheet. |
| `overlay-alert` | `rgba(41, 41, 58, 0.23)` | `rgba(18, 18, 18, 0.56)` | `rgba(41, 41, 58, 0.23)` | `rgba(18, 18, 18, 0.56)` | The kit's alert scrim (bluish in light); an alternative to overlay-default for alerts. |
| `material-chrome-bg` | `rgba(255, 255, 255, 0.75)` | `rgba(0, 0, 0, 0.75)` | `rgba(255, 255, 255, 0.75)` | `rgba(0, 0, 0, 0.75)` | .material-chrome fill (blur-chrome). Bars that must stay legible over anything. |
| `material-thick-bg` | `rgba(255, 255, 255, 0.84)` | `rgba(0, 0, 0, 0.84)` | `rgba(255, 255, 255, 0.84)` | `rgba(0, 0, 0, 0.84)` | .material-thick fill (blur-thick): content-layer panels that need the most contrast. label-primary on it. |
| `material-regular-bg` | `rgba(255, 255, 255, 0.6)` | `rgba(0, 0, 0, 0.6)` | `rgba(255, 255, 255, 0.6)` | `rgba(0, 0, 0, 0.6)` | .material-regular fill (blur-regular). |
| `material-thin-bg` | `rgba(255, 255, 255, 0.4)` | `rgba(0, 0, 0, 0.4)` | `rgba(255, 255, 255, 0.4)` | `rgba(0, 0, 0, 0.4)` | .material-thin fill (blur-thin). |
| `material-ultrathin-bg` | `rgba(255, 255, 255, 0.03)` | `rgba(0, 0, 0, 0.03)` | `rgba(255, 255, 255, 0.03)` | `rgba(0, 0, 0, 0.03)` | .material-ultrathin fill (blur-ultrathin). |
| `glass-large-bg` | `rgba(250, 250, 250, 0.7)` | `rgba(0, 0, 0, 0.8)` | `rgba(250, 250, 250, 0.7)` | `rgba(0, 0, 0, 0.8)` | Legacy iOS 26 .liquid-glass-large fill. The components now use glass-regular-bg. |
| `glass-medium-bg` | `rgba(245, 245, 245, 0.6)` | `rgba(0, 0, 0, 0.6)` | `rgba(245, 245, 245, 0.6)` | `rgba(0, 0, 0, 0.6)` | Legacy iOS 26 .liquid-glass-medium fill. |
| `glass-small-bg` | `#f7f7f7` | `rgba(0, 0, 0, 0.6)` | `#f7f7f7` | `rgba(0, 0, 0, 0.6)` | Legacy iOS 26 .liquid-glass-small fill. Glass buttons now use glass-control-bg. |
| `glass-small-border` | `#dddddd` | `rgba(255, 255, 255, 0.06)` | `#dddddd` | `rgba(255, 255, 255, 0.06)` | 0.5px rim of the legacy .liquid-glass-small; also the ring on a held Toggle thumb. |
| `glass-primary-bg` | `#ffffff` | `#ffffff` | `#ffffff` | `#ffffff` | Legacy iOS 26 .liquid-glass-primary fill. |
| `glass-primary-icon-color` | `#0091ff` | `#0091ff` | `#0091ff` | `#0091ff` | Glyph colour on the legacy .liquid-glass-primary (white fill): 3.2:1, icons only. |
| `glass-clear-bg` | `rgba(255, 255, 255, 0.07)` | `rgba(255, 255, 255, 0.07)` | `rgba(255, 255, 255, 0.07)` | `rgba(255, 255, 255, 0.07)` | .glass-clear and legacy .liquid-glass-clear fill: minimal glass over photos and video. |
| `on-accent` | `#ffffff` | `#ffffff` | `#ffffff` | `#000000` | Label and glyph on a color-blue fill: the filled button, prominent glass, the selected toolbar item. White everywhere except Dark · Increased Contrast, where Apple's lighter blue needs black (white would be 2.2:1). White on color-blue is 3.5:1 light / 3.2:1 dark — Apple's own pair, kept; it holds only at 17px semibold+. |
| `on-red` | `#ffffff` | `#ffffff` | `#ffffff` | `#000000` | Text on a color-red fill: badges and the destructive swipe action. White except Dark · Increased Contrast, where the lighter red needs black. White on red is 3.6:1 light — Apple's pair. |
| `sidebar-bg` | `rgba(247, 247, 247, 0.8)` | `rgba(0, 0, 0, 0.8)` | `rgba(247, 247, 247, 0.95)` | `rgba(0, 0, 0, 0.95)` | iPad Sidebar material (kit sidebar layer), blurred by sidebar-blur. label-primary on it. |
| `sidebar-selected-fill` | `#ffffff` | `rgba(142, 142, 147, 0.25)` | `#ffffff` | `rgba(142, 142, 147, 0.4)` | The selected Sidebar row's capsule (kit). |
| `glass-regular-bg` | `rgba(255, 255, 255, 0.7)` | `rgba(26, 26, 26, 0.7)` | `rgba(255, 255, 255, 0.92)` | `rgba(26, 26, 26, 0.92)` | .glass fill — Liquid Glass Regular (kit 27.0.2): tab bar, alerts, menus, medium sheets. label-primary and vibrant-label-* on it. Increased-contrast themes raise it to 0.92 (an approximation: Apple publishes no IC glass values). |
| `glass-regular-overlay` | `rgba(191, 191, 191, 0.1)` | `rgba(26, 26, 26, 0)` | `rgba(191, 191, 191, 0.1)` | `rgba(26, 26, 26, 0)` | The faint grey veil the kit lays over Regular glass in light mode; none in dark. |
| `glass-control-bg` | `rgba(116, 116, 128, 0.08)` | `rgba(118, 118, 128, 0.12)` | `rgba(116, 116, 128, 0.16)` | `rgba(118, 118, 128, 0.24)` | .glass-control fill — Liquid Glass Regular Small (kit): toolbar item capsules, glass buttons, search field in a bar. Monochrome labels (vibrant-label-primary) on it. |
| `tab-selected-fill` | `rgba(0, 0, 0, 0.07)` | `rgba(255, 255, 255, 0.07)` | `rgba(0, 0, 0, 0.12)` | `rgba(255, 255, 255, 0.14)` | The pill behind the selected tab and selected bar segment (kit: #EDEDED burn / #121212 dodge on glass). |
| `segmented-selected-fill` | `#ffffff` | `rgba(255, 255, 255, 0.27)` | `#ffffff` | `rgba(255, 255, 255, 0.27)` | SegmentedControl's selected capsule (kit): white in light, a lifted grey in dark. |
| `textfield-bg` | `#ffffff` | `#000000` | `#ffffff` | `#000000` | TextField fill (kit). |
| `textfield-outline` | `rgba(60, 60, 67, 0.29)` | `rgba(235, 235, 245, 0.3)` | `rgba(60, 60, 67, 0.29)` | `rgba(235, 235, 245, 0.3)` | TextField 1px outline (kit); a light boundary (about 1.9:1), as Apple draws it. |
| `button-destructive-bg` | `rgba(255, 56, 60, 0.14)` | `rgba(255, 66, 69, 0.14)` | `rgba(255, 56, 60, 0.14)` | `rgba(255, 66, 69, 0.14)` | Destructive button and destructive alert button fill, behind color-red text (about 2.9:1 on glass in light — Apple's pair). |
| `button-destructive-prominent-bg` | `rgba(255, 56, 60, 0.2)` | `rgba(255, 66, 69, 0.2)` | `rgba(255, 56, 60, 0.2)` | `rgba(255, 66, 69, 0.2)` | Pressed destructive alert button. |
| `toggle-label-off` | `#b3b3b3` | `#a6a6a6` | `#ffffff` | `#ffffff` | The off-state ring glyph shown inside a Toggle when On/Off Labels (accessibility) is set. |

## Shadow

**`shadow-glass`** — .glass: the kit's drop shadow, 0.5px light rim and the two inner edge shadows that read as the lit rim. Increased contrast swaps the rim for a 1px ring that holds 3:1.

- light: `0 8px 48px rgba(0, 0, 0, 0.25), 0 0 0 0.5px #dbdbdb, inset 0 40px 10px -40px rgba(40, 40, 40, 1), inset 0 -40px 10px -40px rgba(40, 40, 40, 1)`
- dark: `0 8px 48px rgba(0, 0, 0, 0.45), 0 0 0 0.5px #a6a6a6, inset 0 40px 10px -40px rgba(26, 26, 26, 1), inset 0 -40px 10px -40px rgba(26, 26, 26, 1)`
- light-ic: `0 8px 48px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.45)`
- dark-ic: `0 8px 48px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.55)`

**`shadow-glass-control`** — .glass-control: small capsules — the kit's Regular Small shadow and 0.5px rim.

- light: `0 8px 15px rgba(0, 0, 0, 0.02), 0 0 0 0.5px #ebebeb`
- dark: `0 8px 15px rgba(0, 0, 0, 0.04), 0 0 0 0.5px #e6e6e6`
- light-ic: `0 8px 15px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.45)`
- dark-ic: `0 8px 15px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.55)`

**`shadow-glass-large`** — Legacy iOS 26 .liquid-glass-large.

- light: `0 0 40px rgba(0, 0, 0, 0.08)`
- dark: `0 0 40px rgba(0, 0, 0, 0.3), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06)`
- light-ic: `0 0 40px rgba(0, 0, 0, 0.08)`
- dark-ic: `0 0 40px rgba(0, 0, 0, 0.3), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06)`

**`shadow-glass-medium`** — Legacy iOS 26 .liquid-glass-medium.

- light: `0 0 40px rgba(0, 0, 0, 0.06)`
- dark: `0 0 40px rgba(0, 0, 0, 0.25), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06)`
- light-ic: `0 0 40px rgba(0, 0, 0, 0.06)`
- dark-ic: `0 0 40px rgba(0, 0, 0, 0.25), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06)`

**`shadow-glass-small`** — Legacy iOS 26 .liquid-glass-small.

- light: `0 0 40px rgba(0, 0, 0, 0.04)`
- dark: `0 0 40px rgba(0, 0, 0, 0.2), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06)`
- light-ic: `0 0 40px rgba(0, 0, 0, 0.04)`
- dark-ic: `0 0 40px rgba(0, 0, 0, 0.2), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06)`

**`shadow-glass-primary`** — Legacy iOS 26 .liquid-glass-primary.

- light: `0 0 40px rgba(0, 0, 0, 0.06)`
- dark: `0 0 40px rgba(0, 0, 0, 0.3), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06)`
- light-ic: `0 0 40px rgba(0, 0, 0, 0.06)`
- dark-ic: `0 0 40px rgba(0, 0, 0, 0.3), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06)`

**`shadow-glass-clear`** — .glass-clear and legacy .liquid-glass-clear.

- all themes: `0 0 40px rgba(0, 0, 0, 0.02)`

**`shadow-thumb`** — Toggle and Slider thumbs.

- all themes: `0 3px 8px rgba(0, 0, 0, 0.15), 0 1px 1px rgba(0, 0, 0, 0.16)`

**`shadow-segment`** — The selected segment pill in SegmentedControl.

- all themes: `0 1px 4px rgba(0, 0, 0, 0.12)`

## Spacing

4px base grid.

| Token | Value | Usage |
| --- | --- | --- |
| `space-0` | `0px` | No gap. |
| `space-1` | `4px` | Tight gaps: icon to label, segment gap, tab item gap. |
| `space-2` | `8px` | Default small gap: alert button gap, row vertical padding, menu padding. |
| `space-3` | `12px` | Row content gap, gap between toolbar groups, slider and toggle gaps. |
| `space-4` | `16px` | Standard padding: toolbar sides, sheet header, field text inset. |
| `space-5` | `20px` | Space under a floating tab bar; iPad margin. |
| `space-6` | `24px` | Space between ListSections; the gap under an alert's message. |
| `space-7` | `28px` | Odd step kept from the source scale; rarely used. |
| `space-8` | `32px` | Large gaps between groups. |
| `space-10` | `40px` | Section breaks. |
| `space-12` | `48px` | Large section breaks. |
| `space-16` | `64px` | Page-level spacing. |
| `space-20` | `80px` | Hero spacing. |
| `space-24` | `96px` | Largest step. |
| `content-inset` | `16px` | iPhone content margin: list rows, section headers and footers, the ListRow separator inset. |
| `inset-xs` | `8px` | Container padding, extra small. |
| `inset-sm` | `12px` | Container padding, small. |
| `inset-md` | `16px` | Container padding, default (iPhone margin). |
| `inset-lg` | `20px` | Container padding, large (iPad margin). |
| `inset-xl` | `24px` | Container padding, extra large. |
| `inset-xxl` | `32px` | Container padding, largest. |

## Radius

iOS 27 chrome converges on 34 (glass) and 38 (popovers); glass-*-radius are the legacy component corners.

| Token | Value | Usage |
| --- | --- | --- |
| `radius-none` | `0px` | Square: full-height sheets, edge-to-edge sidebars. |
| `radius-xs` | `4px` | Small badges, keycaps. |
| `radius-sm` | `8px` | Segment items, small glass, chips. |
| `radius-md` | `10px` | iOS 26-era control corner; iOS 27 controls are capsules (radius-full). Material swatches, list header images. |
| `radius-lg` | `12px` | Cards; the borderless large button with a title (the one non-capsule button in the kit). |
| `radius-xl` | `16px` | Web convenience; not attested in the kit. |
| `radius-xxl` | `20px` | Large cards. |
| `radius-xxxl` | `26px` | Grouped list sections and the alert text-field group (kit 26). |
| `radius-glass` | `34px` | iOS 27 Liquid Glass chrome: alerts, menus, context-menu platter, regular glass, the medium sheet's top corners. |
| `radius-sheet-floating-bottom` | `58px` | Bottom corners of the floating medium sheet — concentric with the iPhone screen (kit). |
| `radius-menu-item` | `20px` | Pressed/hovered item tile inside a menu (kit). |
| `radius-icon-tile` | `7px` | 30px icon tile at the leading edge of a list row (kit). |
| `radius-full` | `9999px` | Capsules and circles: toggles, tab bar, thumbs. |
| `radius-card` | `12px` | Content cards. |
| `radius-button` | `9999px` | iOS 27 buttons are capsules (kit 27.0.2). |
| `radius-alert` | `34px` | iOS 27 alert corner (kit). |
| `radius-menu` | `34px` | iOS 27 menu corner (kit). |
| `radius-popover` | `38px` | Popovers and the large sheet's top corners (kit). |
| `radius-notification` | `24px` | Notification banners (kit). |
| `radius-device` | `62px` | Device: the iPhone screen's corner (approximate, iPhone 17 Pro class). |
| `radius-device-ipad` | `18px` | Device: the iPad screen's corner (approximate). |
| `glass-large-radius` | `14px` | Legacy iOS 26 .liquid-glass-large corner. |
| `glass-medium-radius` | `12px` | Legacy .liquid-glass-medium corner. |
| `glass-clear-radius` | `5px` | Legacy .liquid-glass-clear corner. |

## Layout and chrome metrics

iOS 27 chrome metrics (kit 27.0.2).

| Token | Value | Usage |
| --- | --- | --- |
| `safe-area-top` | `59px` | Top safe area, iPhone 16 class (62px on iPhone 17 class). |
| `safe-area-bottom` | `34px` | Home-indicator safe area. |
| `list-row-height` | `52px` | ListRow minimum height (iOS 27; was 44). |
| `list-row-height-tall` | `68px` | Two-line ListRow (iOS 27; was 58). |
| `toolbar-height` | `54px` | Top toolbar / navigation bar frame (iOS 27; was 44) and the sheet header: a 44px item row plus 10px below. |
| `toolbar-height-bottom` | `84px` | Bottom toolbar including safe area. |
| `navbar-height` | `54px` | Navigation bar (iOS 27; was 44). |
| `navbar-height-large` | `125px` | Navigation bar with large title (iOS 27; was 96). |
| `tabbar-height` | `54px` | Tab bar control row; TabBar item min height (was 49). |
| `tabbar-height-total` | `95px` | Tab bar including glass platter and safe-area gap. |
| `tabbar-height-minimized` | `88px` | Minimized tab bar, total. |
| `separator-height` | `0.5px` | Hairline thickness for every separator. |
| `touch-target-minimum` | `44px` | Minimum hit area for anything tappable (HIG; 28px absolute minimum). |
| `button-height-small` | `28px` | Small button (kit). |
| `button-height-medium` | `34px` | Medium button (kit). |
| `button-height-large` | `50px` | Large button (kit). |
| `toolbar-item-size` | `44px` | Top-bar item capsule and the circular back button (kit). |
| `toolbar-bottom-item-size` | `48px` | Bottom-toolbar item capsule (kit). |
| `tabbar-item-min-width` | `72px` | Tab item minimum width (kit). |
| `tabbar-platter-height` | `62px` | Tab bar glass platter: the 54px row plus 4px all round (kit). |
| `alert-width` | `300px` | Alert width (iOS 27; was 270). |
| `alert-button-height` | `48px` | Alert button capsule height (iOS 27; was 44). |
| `sheet-grabber-width` | `58px` | Sheet grabber width (iOS 27; was 36). |
| `sheet-grabber-height` | `4px` | Sheet grabber thickness (iOS 27; was 5). |
| `sheet-medium-inset` | `6px` | The floating medium sheet's inset from the screen sides and bottom (kit). |
| `search-field-height` | `44px` | Search field capsule in a top bar (48 in a bottom toolbar) (kit). |
| `list-header-height` | `42px` | Section header row (kit 'Nested' header). |
| `tabbar-search-size` | `54px` | The separate search tab: a 54px circle in its own 62px platter (kit). |
| `tabbar-minimized-height` | `40px` | Minimized tab bar controls, in 48px platters (kit). |
| `sidebar-width` | `320px` | iPad sidebar column width. |
| `popover-min-width` | `200px` | Narrowest popover. |
| `popover-max-width` | `320px` | Widest popover; beyond this, use a sheet. |
| `badge-height` | `18px` | Badge capsule height (and minimum width). |
| `stepper-height` | `32px` | Stepper capsule height. |
| `stepper-segment-width` | `44px` | Each half of a Stepper — a full touch target. |
| `page-dot-size` | `8px` | PageControl dot (kit page control). |
| `page-dot-gap` | `8px` | Gap between PageControl dots (kit). |
| `device-iphone-width` | `402px` | Device: iPhone screen width in points (iPhone 17 Pro class). Lay out phone mockups at this size. |
| `device-iphone-height` | `874px` | Device: iPhone screen height in points. |
| `device-ipad-width` | `1210px` | Device: iPad screen long side (iPad Pro 11-inch class); landscape width. |
| `device-ipad-height` | `834px` | Device: iPad screen short side; landscape height. |
| `safe-area-top-ipad` | `24px` | Device: iPad status bar / top safe area. |
| `safe-area-bottom-ipad` | `20px` | Device: iPad home-indicator safe area. |
| `dynamic-island-width` | `125px` | Device: the Dynamic Island's width (approximate). |
| `dynamic-island-height` | `37px` | Device: the Dynamic Island's height (approximate). |
| `home-indicator-width` | `134px` | Device: iPhone home indicator width, 8px above the bottom edge. |
| `home-indicator-width-ipad` | `320px` | Device: iPad home indicator width (approximate). |
| `home-indicator-height` | `5px` | Device: home indicator thickness. |
| `progress-track-height` | `4px` | Determinate progress track (iOS 27; was 6). |
| `spinner-small` | `14px` | Small activity indicator (kit). |
| `spinner-regular` | `20px` | Regular activity indicator (kit). |
| `spinner-large` | `35px` | Large activity indicator (kit). |

## Blur

Backdrop-blur radii are web approximations: Figma's glass effect does not expose its blur.

| Token | Value | Usage |
| --- | --- | --- |
| `glass-blur` | `6px` | Backdrop blur of .glass (Regular): fitted to the native material, used with saturate(1.8). |
| `glass-control-blur` | `3.6px` | Backdrop blur of .glass-control (Regular Small). |
| `glass-clear-blur` | `1.6px` | Backdrop blur of .glass-clear. |
| `sidebar-blur` | `40px` | Backdrop blur of the Sidebar material (kit sidebar layer). |
| `blur-chrome` | `50px` | Backdrop blur of .material-chrome. |
| `blur-thick` | `100px` | Backdrop blur of .material-thick. |
| `blur-regular` | `100px` | Backdrop blur of .material-regular. |
| `blur-thin` | `100px` | Backdrop blur of .material-thin. |
| `blur-ultrathin` | `100px` | Backdrop blur of .material-ultrathin. |
| `glass-large-shadow-blur` | `40px` | Backdrop blur of the legacy .liquid-glass-large. |
| `glass-medium-shadow-blur` | `40px` | Backdrop blur of .liquid-glass-medium. |
| `glass-small-shadow-blur` | `40px` | Backdrop blur of the legacy .liquid-glass-small. |
| `glass-primary-shadow-blur` | `40px` | Backdrop blur of .liquid-glass-primary. |
| `glass-clear-shadow-blur` | `40px` | Backdrop blur of .liquid-glass-clear. |
| `scroll-edge-soft-blur` | `10px` | Fade length of the soft scroll-edge masks. |
| `scroll-edge-hard-blur` | `60px` | Backdrop blur of the hard scroll-edge. |
| `scroll-edge-gradient-blur` | `60px` | Gradient scroll-edge blur. |

## Duration

| Token | Value | Usage |
| --- | --- | --- |
| `duration-instant` | `0s` | No animation. |
| `duration-micro` | `0.1s` | Press feedback (scale 0.97). |
| `duration-fast` | `0.2s` | Default control transition: buttons, toggles, segments, rows. |
| `duration-normal` | `0.3s` | Standard transitions. |
| `duration-slow` | `0.4s` | Larger moves. |
| `duration-xslow` | `0.5s` | Largest moves. |
| `duration-tab-transition` | `0.3s` | Switching tabs. |
| `duration-sheet-present` | `0.5s` | Sheet slide-in and scrim fade. |
| `duration-sheet-dismiss` | `0.3s` | Sheet dismiss. |
| `duration-alert-present` | `0.2s` | Alert pop and scrim fade. |
| `duration-alert-dismiss` | `0.15s` | Alert dismiss. |
| `duration-context-menu-open` | `0.25s` | Menu open. |
| `duration-context-menu-close` | `0.15s` | Menu close. |
| `duration-notification-slide` | `0.4s` | Notification banner slide. |
| `duration-liquid-glass-morph` | `0.35s` | Glass shape morph. |
| `duration-liquid-glass-tab-indicator` | `0.45s` | Selected-tab glass indicator travel. |
| `duration-page-transition` | `0.35s` | Push/pop page. |
| `duration-list-row-swipe` | `0.2s` | Swipe actions settle. |
| `duration-keyboard-slide` | `0.25s` | Keyboard in/out. |

## Easing

CSS curves for non-gesture transitions. Anything a person drags uses a spring (see README, Motion).

| Token | Value | Usage |
| --- | --- | --- |
| `easing-linear` | `linear` | Progress only; never for UI motion. |
| `easing-ease-in` | `cubic-bezier(0.42, 0, 1, 1)` | Exits. |
| `easing-ease-out` | `cubic-bezier(0, 0, 0.58, 1)` | Entrances. |
| `easing-ease-in-out` | `cubic-bezier(0.42, 0, 0.58, 1)` | Symmetric moves. |
| `easing-apple-default` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Default for every non-gesture transition in the components. |
| `easing-apple-ease-in` | `cubic-bezier(0.42, 0, 1, 1)` | Apple ease-in. |
| `easing-apple-ease-out` | `cubic-bezier(0, 0, 0.6, 1)` | Apple ease-out. |
| `easing-spring-snappy` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | CSS stand-in for spring response 0.3 / damping 0.8: Alert pop, ContextMenu open. |
| `easing-spring-bouncy` | `cubic-bezier(0.34, 1.4, 0.64, 1)` | CSS stand-in for a bouncier spring: launch, notifications. |
| `easing-spring-gentle` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | CSS stand-in for spring 0.55 / 0.825: Sheet slide-in, pages. |
| `easing-spring-stiff` | `cubic-bezier(0.5, 0, 0.75, 0)` | Stiff, no-bounce curve. |

## Typography

Family: `sans` = `"SF Pro", -apple-system, BlinkMacSystemFont, system-ui, sans-serif`. SF Pro is named, never embedded (Apple's license); the stack falls back to the platform UI face. Each style is a class (`<p class="text-body">`); add `emphasized` for the emphasized weight and `text-loose` for +2px leading.

### Text styles

| Class | Size / leading | Weight | Tracking | Usage |
| --- | --- | --- | --- | --- |
| `text-large-title` | 34px / 41px | 400 | 0.4px | Large navigation titles (Toolbar largeTitle). Emphasized 700. |
| `text-title1` | 28px / 34px | 400 | 0.38px | Screen-level headings in content. Emphasized 700. |
| `text-title2` | 22px / 28px | 400 | -0.26px | Section headings in content. Emphasized 700. |
| `text-title3` | 20px / 25px | 400 | -0.45px | Sub-section headings; the ListRow chevron size. Emphasized 600. |
| `text-headline` | 17px / 22px | 600 | -0.43px | Alert and sheet titles, toolbar titles, emphasized row text. Always semibold. |
| `text-body` | 17px / 22px | 400 | -0.43px | Default text: list rows, buttons, menu items, inputs. Emphasized 600. |
| `text-callout` | 16px / 21px | 400 | -0.31px | Callouts and secondary content beside body. Emphasized 600. |
| `text-subheadline` | 15px / 20px | 400 | -0.23px | TextField labels, small Button, supporting text. Emphasized 600. |
| `text-footnote` | 13px / 18px | 400 | -0.08px | Section headers and footers, alert messages. Emphasized 600. |
| `text-caption1` | 12px / 16px | 400 | 0px | Timestamps and captions. Emphasized 500. |
| `text-caption2` | 11px / 13px | 400 | 0.06px | The smallest annotations; 11px is the HIG minimum. Emphasized 600. |

### Bars (kit)

| Class | Size / leading | Weight | Tracking | Usage |
| --- | --- | --- | --- | --- |
| `text-bar-item` | 17px / 20px | 500 | 0px | Toolbar and alert button labels, search field text: SF Pro Medium 17 (kit). |
| `text-segment-label` | 15px / 20px | 500 | 0px | Segmented control labels: Medium 15 (kit). |
| `text-tab-label` | 10px / 12px | 600 | 0px | Tab bar labels: Semibold 10 (kit). The one place the kit goes below the 11px HIG minimum; use nowhere else. |
