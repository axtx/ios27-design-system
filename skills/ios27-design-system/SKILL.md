---
name: ios27-design-system
description: Design and build interfaces in Apple's iOS 27 style — Liquid Glass, the system colors with Increase Contrast variants, the SF type ramp, capsule controls and iOS 27 chrome metrics — with a ready React 18 component library (27 components), CSS tokens, screen patterns and seven example screens. Use when making iPhone or iPad mockups, app screens, flows, prototypes or web UI that should look and behave like iOS 27, or when the user mentions the iOS 27 design system, Liquid Glass or Apple's Human Interface Guidelines for a screen.
license: MIT. See LICENSE.txt
metadata:
  version: "1.1.0"
  author: axtx
  homepage: https://github.com/axtx/ios27-design-system
---

# iOS 27 design system

Apple's iOS 27 design language for the web, as tokens, a React 18 bundle (`window.iOS27`) and rules from Apple's Human Interface Guidelines. Values come from Apple's iOS 27 UI Kit. Build with the semantic tokens and let the theme resolve them; never hard-code a hex value, a blur or a radius.

## What is here

| Path | What |
| --- | --- |
| `assets/tokens.css` | Every token as a CSS custom property, per theme, plus the `.text-*` type classes. `assets/tokens.json` is the source. |
| `assets/components/bundle.js`, `bundle.css` | The 27 components on `window.iOS27`, and their styles (incl. `.glass`, `emphasized`, `text-loose`). |
| `assets/components/lib/` | React 18.3.1 and ReactDOM 18.3.1 (UMD), loaded before the bundle. |
| `assets/components/index.d.ts` | Props of every component, as TypeScript. |
| `assets/starter.html` | A working page: an iPhone settings screen with a theme switcher. Copy it to start. |
| `assets/previews/<Name>.html` | A runnable preview of every component and example screen (`?theme=dark`). |
| `references/guidelines.md` | The brand book: principles, Liquid Glass, color, type, layout, controls, bars, overlays, writing, motion, accessibility, iconography. |
| `references/building-screens.md` | Screen patterns, which component for which need, layout, wiring, writing, common mistakes, the hand-off checklist. |
| `references/components.md` | Every component: what to provide, the rules, its props. |
| `references/examples.md` | The seven example screens and their component trees. |
| `references/tokens.md` | Every token's value in each theme, with its usage. |
| `scripts/inline_page.py` | Turns a page that links these assets into one self-contained HTML file (for chat artifacts, canvases and anywhere files can't be served). |

Read only what the task needs: `building-screens.md` for any whole screen, the component's entry in `components.md` before using it, `tokens.md` when you need a value, `guidelines.md` for a rule you're unsure of.

## Hard rules

1. **Tokens and text classes, never raw values.** Colors, spacing, radii, blur, durations and easings are `var(--name)`; type is a class (`text-body`, `text-headline`, `text-title1 emphasized`).
2. **Set a theme** with `data-theme` on `<html>`: `light`, `dark`, `light-ic` or `dark-ic` (the last two for `prefers-contrast: more`). Check light and dark.
3. **Compose from the components** — never hand-build a control the system provides.
4. **Whole screens go in a `Device`** (iPhone 402 × 874, iPad 1210 × 834) around a `Page`. Start from the closest example screen.
5. **Liquid Glass only on bars, controls and overlays** — never on content, rows or cards.
6. **One prominent action per screen.** `color-blue` is the only tint; `color-red` only for destruction, always with a word.
7. **Bars:** toolbar titles under 15 characters, never the app's name on an inner screen; a back chevron in a glass circle, never a "Back" label; monochrome symbols; at most three toolbar groups.
8. **Controls:** toggles only in list rows; a segmented control for 2–5 views of the same content, never for navigation; a stepper shows its value beside it; popovers only in regular width (iPad) — sheets on iPhone.
9. **Writing:** title case for buttons, menu items, titles and tabs; verbs on buttons ("Add to Library"); specific progress ("Downloading 5 of 12 articles"), never "Loading…"; real content, 9:41 in the status bar, no lorem ipsum.
10. **No** emoji, gradients, drop-shadowed cards, floating action buttons, hamburger menus, toasts or top tab strips.

## Build a page

Load, in order: `tokens.css`, `components/bundle.css`, React, ReactDOM, then `components/bundle.js`. Paths are relative to `assets/`.

```html
<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <link rel="stylesheet" href="tokens.css">
  <link rel="stylesheet" href="components/bundle.css">
</head>
<body>
  <div id="root"></div>
  <script src="components/lib/react.production.min.js"></script>
  <script src="components/lib/react-dom.production.min.js"></script>
  <script src="components/bundle.js"></script>
  <script>
    const h = React.createElement;
    const { Device, Page, Toolbar, TabBar, ListSection, ListRow, Toggle } = iOS27;
    function Settings() {
      const [y, setY] = React.useState(0);
      return h(Device, { 'aria-label': 'Settings on iPhone' },
        h(Page, {
          onContentScroll: setY,
          toolbar: h(Toolbar, { title: 'Settings', largeTitle: true, scrollY: y }),
        },
          h('div', { style: { padding: '0 var(--content-inset)' } },
            h(ListSection, { header: 'General', footer: 'Applies on every device signed in to your account.' },
              h(ListRow, { trailing: h(Toggle, { 'aria-label': 'Wi-Fi', defaultChecked: true }) }, 'Wi-Fi'),
              h(ListRow, { disclosure: true, separator: false, onClick: () => {} }, 'About')))));
    }
    ReactDOM.createRoot(document.getElementById('root')).render(h(Settings));
  </script>
</body>
</html>
```

- Every component is controllable (`value` / `checked` / `selected` / `open` + `onChange`) or uncontrolled (`default…`).
- JSX works the same with a build step. Without one, use `React.createElement`, as every preview does.
- **Single-file output** (an artifact or canvas in a chat app, an email, a page that can't load sibling files): write the page with the links above, then run `python3 scripts/inline_page.py page.html out.html --assets <this skill>/assets` to inline every stylesheet and script. Or inline them yourself: `tokens.css` and `bundle.css` in `<style>`, the two React files and `bundle.js` in classic `<script>`s, writing any `</script` inside as `<\/script`.
- **No access to these files** (the skill was pasted into a chat, or the tool can't read or serve its folder): link the same five files from the CDN, in the same order. The base is `https://cdn.jsdelivr.net/gh/axtx/ios27-design-system@1/skills/ios27-design-system/assets/`, followed by `tokens.css`, `components/bundle.css`, `components/lib/react.production.min.js`, `components/lib/react-dom.production.min.js` and `components/bundle.js`. The references are at the same address with `references/` in place of `assets/`.
- **No runtime** (Figma, SwiftUI, slides, plain HTML/CSS): use the values in `references/tokens.md` and rebuild each component from its rules and metrics in `references/components.md`.

## Components

- **Controls:** Button, Toggle, Slider, Stepper, SegmentedControl, Picker, TextField, SearchBar
- **Lists & layout:** ListRow (with swipe actions), ListSection, DisclosureGroup, Page, Device
- **Bars & navigation:** Toolbar (and ToolbarGroup), TabBar, Sidebar, PageControl
- **Overlays:** Alert, ActionSheet, Sheet, Popover, Menu, ContextMenu
- **Feedback:** ProgressBar, ActivityIndicator, Badge, EmptyState
- **Motion:** `iOS27.motion` — `animateSpring`, `project`, `rubberband`, `createVelocityTracker`, `prefersReducedMotion`

| You need to… | Use | Not |
| --- | --- | --- |
| Move between top-level sections | `TabBar` (iPhone), `Sidebar` (iPad) | Segmented control, hamburger menu |
| Switch views of the same content | `SegmentedControl` (2–5) | Tab bar |
| Act on the screen | Toolbar button; `Menu` for 3+ related actions | Floating action button |
| Act on one item | Swipe actions + `ContextMenu`, both also reachable elsewhere | Gesture-only actions |
| Choose one of a few values | `Picker` | Styled `<select>`, radio buttons |
| Turn a setting on or off | `Toggle` in a `ListRow` | Checkbox |
| Nudge a number | `Stepper` with its value | Slider |
| Do a short task in context | Medium `Sheet` | A new pushed screen |
| Choices about an action just started | `ActionSheet` | Alert with 3+ buttons |
| Interrupt with something critical | `Alert` | Toast |
| Show measurable / unknown work | `ProgressBar` / `ActivityIndicator` | Full-screen spinner |
| Show there's nothing yet | `EmptyState` | A blank screen |

## Layout essentials

- Pad Page content with `var(--content-inset)` (16px) on iPhone, `var(--inset-lg)` (20px) on iPad; `Page` adds no side margins. ListSections sit `space-6` apart on their own.
- Backgrounds: `bg-grouped-primary` (the default `Page`) for lists and forms; `<Page background="plain">` (`bg-primary`) for reading and media.
- Large titles: pass `Page`'s `onContentScroll` value to `Toolbar`'s `scrollY`. On tab roots, minimize the `TabBar` (`minimized`) after ~140px of scroll.
- Overlays: start them open with `defaultOpen` to show a state in a mockup. Inside a `Device` they stay on that device, so flows can sit side by side, one `Device` per step.
- Without a `Page`, pad with the Device's `var(--ios27-safe-top)` and `var(--ios27-safe-bottom)`.
- Hit targets ≥ `touch-target-minimum` (44px). Text ≥ 4.5:1 on its ground (3:1 at 18px+ or bold); `guidelines.md` names Apple's own pairs that miss it in the default themes.

## Before you hand off

- Renders in `light` and `dark`; text still reads in `light-ic` / `dark-ic`.
- One prominent action; titles under 15 characters; labels in title case; copy is specific and real.
- Every icon-only button has an `aria-label`; every `Device` has an `aria-label` saying what the screen shows.
- Content clears the status bar and home indicator; every gesture-only action is reachable another way.
- SF Pro and SF Symbols are Apple's and are not shipped here: the font stack names SF Pro and falls back to the platform UI face; glyphs are simple stand-ins (see `guidelines.md`, Iconography).
