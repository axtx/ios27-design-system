---
name: iOS 27
kind: design-system
exported: 2026-11-12
source: https://github.com/axtx/ios27-design-system
namespace: iOS27
themes: [light, dark, light-ic, dark-ic]
components: 27
example_screens: 7
tokens: 232 (+ 14 text styles)
---

# iOS 27 — Design System

Apple's iOS 27 design language, written down for agents and people who build with it: Liquid Glass as a functional layer over content, the system colors with their Increase Contrast variants, the SF type ramp, capsule controls and iOS 27 chrome metrics, 27 React components, seven example screens, and the motion rules that make an interface feel physical. The rules follow Apple's Human Interface Guidelines; values come from Apple's iOS 27 UI Kit.

Build with the semantic tokens and let the theme resolve them; never hard-code a hex value, a blur or a radius. This file is the whole system in one place. It works on its own: every token value, every component's props and rules, and the CSS foundations are below. The runtime (a React 18 bundle) is in this repository: `skills/ios27-design-system/assets/` (https://github.com/axtx/ios27-design-system).

## Read this first (for agents)

1. **Use tokens and text classes, never raw values.** Colors, spacing, radii, blur, durations and easings are CSS custom properties (`var(--color-blue)`, `var(--space-4)`); type is a class (`text-body`, `text-headline emphasized`). Appendix A is the paste-ready `tokens.css`.
2. **Set a theme** with `data-theme` on `<html>`: `light`, `dark`, `light-ic` or `dark-ic` (the last two for `prefers-contrast: more`). Check light and dark.
3. **Compose from the components** in §6 — never hand-build a control the system provides. With the runtime, mount `window.iOS27.<Component>`; without it, recreate the component from its rules, props and the CSS foundations (Appendix B), keeping its exact metrics.
4. **Whole screens:** put each screen in a `Device` (iPhone 402 × 874, iPad 1210 × 834) around a `Page`, and start from the closest example in §7. §3 has the patterns, the which-component table and the checklist.
5. **Hard rules:** Liquid Glass only on bars, controls and overlays — never on content. One prominent action per screen. `color-blue` is the only tint; red only for destruction. Toolbar titles under 15 characters, no "Back" labels. Toggles only in list rows. Popovers only in regular width. Title case for labels. No emoji, no gradients, no drop-shadowed cards.

## Contents

1. [Using the system](#1-using-the-system)
2. [Brand book](#2-brand-book)
3. [Building screens](#3-building-screens)
4. [Tokens](#4-tokens)
5. [Typography](#5-typography)
6. [Components](#6-components)
7. [Example screens](#7-example-screens)
8. [Motion helpers](#8-motion-helpers)
- [Appendix A — tokens.css](#appendix-a--tokenscss)
- [Appendix B — Foundation CSS](#appendix-b--foundation-css)

---

## 1. Using the system

### With the runtime (web, React 18)

Load, in order: `tokens.css`, `components/bundle.css`, React 18.3.1 and ReactDOM 18.3.1 (`components/lib/`), then `components/bundle.js`, which defines `window.iOS27`. All of these are in `skills/ios27-design-system/assets/` in this repository.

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
    const { Device, Page, Toolbar, ListSection, ListRow, Toggle } = iOS27;
    ReactDOM.createRoot(document.getElementById('root')).render(
      h(Device, { 'aria-label': 'Settings on iPhone' },
        h(Page, { toolbar: h(Toolbar, { title: 'Settings', largeTitle: true }) },
          h('div', { style: { padding: '0 var(--content-inset)' } },
            h(ListSection, { header: 'General' },
              h(ListRow, { trailing: h(Toggle, { 'aria-label': 'Wi-Fi', defaultChecked: true }) }, 'Wi-Fi'),
              h(ListRow, { disclosure: true, separator: false, onClick: () => {} }, 'About'))))));
  </script>
</body>
</html>
```

- Every component is controllable (`value` / `checked` / `selected` / `open` with `onChange`) or uncontrolled (`default…`). Props are in §6 and in `components/index.d.ts`.
- JSX works the same with a build step. Inline `bundle.js` only after replacing any `</script` with `<\/script`.

`window.iOS27` holds:

- **Controls:** Button, Toggle, Slider, Stepper, SegmentedControl, Picker, TextField, SearchBar
- **Lists & layout:** ListRow (with swipe actions), ListSection, DisclosureGroup, Page, Device
- **Bars & navigation:** Toolbar (and ToolbarGroup), TabBar, Sidebar, PageControl
- **Overlays:** Alert, ActionSheet, Sheet, Popover, Menu, ContextMenu
- **Feedback & status:** ProgressBar, ActivityIndicator, Badge, EmptyState
- **Motion:** `iOS27.motion` — the spring and gesture helpers

### Without the runtime (any HTML/CSS, Figma, SwiftUI, slides)

- Paste Appendix A (`tokens.css`) and Appendix B (the foundation CSS: type variables, the `emphasized` / `text-loose` modifiers, label-color utilities, scroll edges and the `.glass` classes). Then build each component to its rules and metrics in §6.
- Native (SwiftUI, UIKit): the color tokens correspond to Apple's system colors and the text classes to its text styles; use the platform's own controls and treat this file as the spec for metrics, spacing, copy and composition.
- Slides and documents: use the color and type tables in §4–§5.

### Source

The repository, with the Claude skill, runnable previews and the PDF: https://github.com/axtx/ios27-design-system

---

## 2. Brand book

### Principles

Every decision below serves one of these. Reason with their names.

- **Purpose.** Decide what not to build. Every element spends a person's attention; spend it only where it pays.
- **Agency.** Keep people in control. Prefer undo to confirmation; reserve an Alert for destructive actions that can't be undone.
- **Responsibility.** Act in the person's interest: ask for data at the moment it is needed, and only what is needed; preview before committing anything consequential.
- **Familiarity.** Things that look the same behave the same and live in the same place. Break a platform convention only when you can show the new one is better.
- **Flexibility.** Design for every size, input and ability — touch on iPhone, pointer and keyboard on iPad and the web, large text, reduced motion, increased contrast.
- **Simplicity, not minimalism.** Show the common path first and advanced options one level deeper. Hierarchy (order, spacing, contrast) makes the most important thing the most obvious.
- **Craft.** Every spacing, timing and alignment value is a token you can defend. Jitter, misaligned icons and layouts that break are read as carelessness.
- **Delight** is the result of the other seven, never confetti added on top.

### Layers: content and Liquid Glass

iOS 27 has two layers. Content fills the screen edge to edge; controls and navigation float above it on Liquid Glass.

- Glass is for the functional layer only: toolbars, the tab bar, menus, alerts, sheets and floating controls. Never put glass in the content layer — cards, rows, heroes and backgrounds are solid or use a standard material. (Sliders and toggles borrow glass only while a finger is on them; the components do this.)
- Use glass sparingly. Standard components already carry it; on a custom control, limit it to the one or two most important functions.
- Never stack glass on glass or `backdrop-filter` on `backdrop-filter`; the blur compounds into fog.
- Classes, never a hand-rolled blur:
  - `glass` — Regular glass for surfaces that hold text: tab bar, alerts, menus, medium sheets. It blurs and brightens what's behind it.
  - `glass-control` — a capsule for one control or a group of items in a bar.
  - `glass-prominent` — stained glass for the single primary action: color on the background, `on-accent` label.
  - `glass-clear` — highly translucent, only over photos and video. If the media is bright, dim it with a 35% black layer beneath the control.
- Their fills (`glass-regular-bg`, `glass-control-bg`), rims and shadows (`shadow-glass`, `shadow-glass-control`) and blurs (`glass-blur`, `glass-control-blur`) are tokens, so every theme resolves itself; the increased-contrast themes make glass more opaque and give it a ring that holds 3:1.
- Larger glass reads more opaque than small glass so text on it stays legible; a sheet at full height stops being glass altogether and sits on `bg-grouped-primary-elevated`.
- In the content layer, use the standard materials for structure: `material-ultrathin`, `material-thin`, `material-regular` (default), `material-thick`. Choose by meaning, not by the color they impart. Put `vibrant-label-*` and `vibrant-fill-*` on them; skip `vibrant-label-quaternary` on thin and ultrathin.
- Don't draw a divider under a bar. Where content scrolls beneath floating chrome, use a scroll edge effect (Page does) — one per view, only where content actually passes under controls. Bars with text outside glass, like a large title, get the more opaque edge.
- The `ios27-*` layer (`ios27-liquid-glass-la`, `ios27-material-*`, `ios27-toolbar-uniform`, `ios27-sidebar`) follows iOS 27's system transparency slider through `--ios27-glass-transparency` (0 fully tinted … 1 ultra clear). Check contrast at both ends of the slider if you use it.

### Color

- Colors are semantic; use each for its meaning only. Text is `label-primary`, `label-secondary`, `label-tertiary`, `label-quaternary` in falling emphasis. Never use `separator` as a text color or a label color as a background.
- Screens sit on `bg-primary` (plain content) or `bg-grouped-primary` (grouped lists); grouped sections and rows are `bg-grouped-secondary`; content inside them `bg-grouped-tertiary`. Inside sheets and popovers use the `-elevated` variants so dark mode lifts them off the page.
- Fills are for shapes, not surfaces: `fill-primary` thin shapes (toggle track, grabber), `fill-secondary` medium (search field, alert buttons), `fill-tertiary` large (segmented track, menu item highlight), `fill-quaternary` the largest.
- `color-blue` is the one tint: links, the prominent action, the selected tab, slider fill. Whatever sits on a blue fill is `on-accent`; on a red fill (badges, Delete swipe actions) it's `on-red`. Both turn black in `dark-ic`, where the fills get light. Use `color-red` for destruction only and always with a word. The other accents are category colors for tiles, charts and status — fills and icons, not text.
- Liquid Glass has no color of its own; it takes color from what's behind it. Bar items, tab items and glass buttons are monochrome (`vibrant-label-primary`) by default. Apply color sparingly — to the background of the one primary action, never to several controls at once, and never in a hue close to the content behind it.
- Increase Contrast is a user setting Apple's colors honor. Two more themes carry Apple's variants: set `data-theme="light-ic"` or `"dark-ic"` on `<html>` when `prefers-contrast: more`. They lift `label-secondary` to 5.3–6.0:1 and blue, red and green to about 4.5:1 on white.
- Settings-style icon tiles: 30px at `radius-icon-tile`, filled with `color-blue`, `color-indigo` or `color-red`, glyph in `on-accent` (white; black in `dark-ic`, where those fills turn light). Green, orange, yellow, mint, teal and cyan fail 3:1 behind a white glyph.
- Don't rely on color alone: pair every status hue with a word or a glyph, and remember red and green, and blue and orange, are the pairs color-blind people confuse. Red isn't universally "bad" — check what it means where you ship.

### Typography

- One family: `sans` — SF Pro on Apple devices, the platform UI face elsewhere. Apple's license doesn't allow embedding SF Pro on the web, so the stack names it and falls back to `-apple-system` and `system-ui`; don't substitute a lookalike.
- Use the text styles, never raw sizes. Body is 17px and the default; 11px is the floor.

| Style | Size / leading | Weight | Emphasized |
| --- | --- | --- | --- |
| `text-large-title` | 34 / 41 | Regular | Bold |
| `text-title1` | 28 / 34 | Regular | Bold |
| `text-title2` | 22 / 28 | Regular | Bold |
| `text-title3` | 20 / 25 | Regular | Semibold |
| `text-headline` | 17 / 22 | Semibold | Semibold |
| `text-body` | 17 / 22 | Regular | Semibold |
| `text-callout` | 16 / 21 | Regular | Semibold |
| `text-subheadline` | 15 / 20 | Regular | Semibold |
| `text-footnote` | 13 / 18 | Regular | Semibold |
| `text-caption1` | 12 / 16 | Regular | Semibold |
| `text-caption2` | 11 / 13 | Regular | Semibold |

- Emphasize with weight, not size: add `emphasized` (`<p class="text-body emphasized">`). Avoid Ultralight, Thin and Light; stay within Regular, Medium, Semibold and Bold.
- Tracking belongs to the size — each style carries its own letter-spacing (+0.4px at 34, −0.43px at 17, 0 at 12). Never set one value for all sizes.
- `text-loose` adds 2px leading for wide columns and long passages; never use tight leading for three or more lines.
- Bars use the kit's own styles: `text-bar-item` (Medium 17/20) for toolbar items, alert buttons and search text; `text-segment-label` (Medium 15/20); `text-tab-label` (Semibold 10/12) for tab bar labels only — the one place Apple goes below 11px.
- Hierarchy holds as text grows: let people enlarge text to 200%, keep the most important content on top, and let less important text (tab labels) grow less.
- Color text with `text-primary`, `text-secondary`, `text-tertiary`, `text-quaternary`.

### Layout, space and shape

- Order content by importance from the top and leading edge. Align what belongs together, indent what's subordinate, group with space or a container before reaching for a line.
- Content runs edge to edge and scrolls under the bars; Page measures its toolbar and tab bar and pads the scroll area by exactly their height. Respect safe areas (`safe-area-top`, `safe-area-bottom`).
- Mock up whole screens inside `Device` at real size: iPhone `device-iphone-width` × `device-iphone-height` (402 × 874), iPad `device-ipad-width` × `device-ipad-height` (1210 × 834). It draws the status bar and home indicator, sets the safe areas, and keeps overlays on its screen. The "Building screens" section and the Examples cards show whole screens and flows.
- Lay out by available width, not by device or orientation; keep functionality identical as space changes and only show more or less of it.
- Spacing runs on a 4px grid: `space-1` 4 through `space-24` 96. The iPhone margin is `content-inset` (16px); iPad uses `inset-lg` (20px). Leave about 12px around controls with a visible background and 24px around those without.
- iOS 27 chrome: `toolbar-height` 54 (125 with `navbar-height-large`), `toolbar-item-size` 44, `tabbar-height` 54 in a 62px `tabbar-platter-height`, `list-row-height` 52 (`list-row-height-tall` 68), `alert-width` 300, `alert-button-height` 48, `sheet-grabber-width` 58. Anything tappable is at least `touch-target-minimum` (44px; 28px is the absolute floor).
- Controls are capsules: buttons (`radius-button`), toggles, segmented controls, search and text fields, tab bar and toolbar items all use `radius-full`. Glass chrome converges on `radius-glass` (34: alerts, menus, the medium sheet's top) and `radius-popover` (38: popovers, the large sheet). Grouped sections use `radius-xxxl` (26). The floating medium sheet's bottom corners are `radius-sheet-floating-bottom` (58), concentric with the screen.
- Keep corners concentric: an inner radius is the outer radius minus the padding between them.

### Controls

- A button needs a 44×44 hit region and a press state. Distinguish the preferred choice by style, not size: one or two prominent buttons per view at most (`filled`, or `liquid-glass-prominent` over content), everything else `gray`, `tinted` or `plain`.
- Never make a destructive action the primary one; `destructive` buttons are tinted red, not filled.
- Toggles (switches) live in list rows only, where the row names the setting. Off a list, use a button that changes its background when on. Keep the default green unless the accent reads better and still contrasts with the off state.
- Sliders put the minimum on the leading side, give live feedback while dragging, and are never the volume control (iOS has its own). Pair a wide range with a field for exact values.
- Segmented controls switch between closely related views of the same content: up to five segments on iPhone, equal widths, nouns in title case, text or symbols but never a mix. To move between sections of the app, use the tab bar.
- Steppers make small changes to a value shown beside them — a stepper shows no value itself. Pair a large range with a field.
- Pickers (pop-up buttons) choose one option from a short, flat list and always show the current choice; for two to five always-visible options, use a segmented control.
- Disclosure groups keep advanced options out of the way: the chevron points to the trailing side when closed and down when open. Keep the most used options outside.
- Progress: a `ProgressBar` when you can measure the work, an `ActivityIndicator` when you can't — and switch to the bar once you can. Say what's happening, never "Loading". Badges are for critical new information only.
- Text fields carry a label and a hint ("name@example.com"); use a secure field for passwords, the matching keyboard, and a Clear button. Validate an email when people leave the field and a password before they do, and show the fix next to the field.

### Bars and navigation

- **Toolbar.** The bar is clear; its items sit in glass capsules. Keep the title under 15 characters, and never the app's name. Group items by function into at most three groups (`ToolbarGroup`). Prefer symbols, except for actions like Edit that read better as words. Put the single primary action (Done, Submit) on the trailing edge as `liquid-glass-prominent`. Use the standard back chevron in a circle — never a "Back" label. Use a large title on top-level screens; it gives way to the inline title on scroll.
- **Tab bar.** For moving between top-level sections, never for actions. Keep it visible except under a modal. Single-word labels named for their content ("Library", not "Home"), filled symbols, and no disabled or hidden tabs — explain an empty section instead. Badges only for critical information. Search can take a dedicated trailing tab.
- **Tab bar extras.** A `role: 'search'` tab gets its own glass circle at the trailing end. While content scrolls down, the bar can minimize to the current tab's symbol and the search circle; a tap or scrolling to the top restores it.
- **Sidebar (iPad).** In regular widths, apps with many top-level areas use a sidebar on the leading edge: sections of items with accent-colored symbols, two levels at most, a capsule selection, and a way to hide it.
- **Page control.** Dots for a flat, ordered set of pages — about 10 at most — centred at the bottom of the view. Its glass capsule appears while people scrub; keep it always on only when it is the screen's main navigation.
- **Lists.** Rows navigate with a disclosure chevron; an info button only reveals more about the row. Keep row text short and move long text to a detail view.
- **Swipe actions.** One to three per side for actions people repeat on list items. The first action sits at the edge and runs on a full swipe; Delete goes first on the trailing side. Every swipe action also needs another way in (a context menu or the toolbar), since swiping is hidden.
- **Search.** Place it where it serves the content: a tab, the bottom toolbar if there's room (top if not), or inline above the list it filters. Start searching as people type and say what can be searched in the placeholder.

### Overlays

- **Alerts.** Use them sparingly: never for information that isn't actionable, for common undoable actions, or at launch. Up to three buttons. A title that's a complete sentence takes sentence case and a period; a fragment takes title case and no punctuation; never "Error". Add a message only if it adds value. Buttons are one or two words in title case that name the result ("Replace", "Delete") — "OK" only in purely informational alerts, never "Yes" or "No", and "Cancel" always for the way out. Cancel goes on the leading side or at the bottom of a stack. Mark a button `destructive` only when people didn't deliberately choose to destroy something; after they chose "Empty Trash", the confirmation isn't destructive-styled. To offer choices about something a person just started, use an action sheet, not an alert.
- **Sheets.** For a scoped task close to the current context; one at a time. Support the medium detent on iPhone and include a grabber when the sheet resizes. People swipe down to dismiss; if there are unsaved changes, confirm with an action sheet. Cancel (the close symbol) goes on the leading edge of the sheet's header, Done on the trailing edge; never Done alone, and never Cancel, Done and Back together. In a multi-step flow, Back replaces Cancel after the first step and Done stays inactive until the last.
- **Context menus.** Only the actions most relevant to the item, most frequent first, at most about three groups, one level of submenu. Lead each item with a symbol — for every item in a group or none. Destructive items go last, in red. Every action must also be reachable elsewhere in the interface, and unavailable items are hidden, not dimmed.
- **Action sheets.** Choices about something the person just started ("Delete Draft / Save Draft"). Short title-case labels; the destructive choice is red and at the top; Cancel is always there, at the bottom. For an unprompted question, use an alert.
- **Popovers.** A small task or a little information anchored to its control, in regular widths only — on iPhone use a sheet (the component switches below 600px). One at a time; nothing stacked on top but an alert; close it when the task is done.
- **Menus.** A pull-down button opens commands related to it — three or more, or use buttons. Labels are verbs or verb phrases in title case without articles ("View Settings"); add "…" when the action needs more input; use standard symbols for standard actions. Use the medium layout (three labelled tiles) or small layout (four symbol tiles) when the top items are a set people reach for most.

### Writing

- Decide the voice once and vary the tone with the moment: plain and direct when something's wrong, lighter when something's done.
- Fewest words that say it. Read it aloud. No jargon, no gendered terms.
- Lead buttons and links with a verb: "Send", not "Let's do it!"; "Learn more about pricing", not "Click here".
- Capitalization, by element: title case for buttons, menu items, navigation titles, tab and segment labels, and alert titles that are fragments; sentence case for alert titles that are full sentences, messages, footers, hints and errors. Apply it everywhere.
- Flows start with "Get Started", move with "Continue" (or "Next", consistently) and end with "Done".
- Avoid "we"; use possessives sparingly ("Favorites", not "Your Favorites"). Say "tap" on touch devices.
- Errors sit next to the problem, don't blame, and say what to do: "Choose a password with at least 8 characters", not "Invalid password". No "Oops".
- Empty states welcome and point to the next step, with a button where possible; never put essential information in them.
- Setting labels say what the switch does when on; people infer off. Point to a setting with a link, not directions.
- No emoji in interface copy.

### Motion

An interface feels alive when motion starts from what is on screen now, inherits the finger's velocity, carries momentum forward, and can be grabbed and reversed at any instant. Add motion only where it informs; never make it the only way information arrives.

- **Respond on press, not release.** Content controls scale to 0.97 and dim to 0.7; Liquid Glass swells instead (`liquid-glass` buttons scale to 1.06, toggle and slider thumbs turn to glass). Remove every delay on the input path.
- **Leave frequent interactions alone.** The components already animate the common ones; don't add motion to things people do many times a minute.
- **Track 1:1.** A dragged element stays under the finger at the offset where it was grabbed. Use Pointer Events with `setPointerCapture`, and keep a short position history for release velocity.
- **Everything is interruptible.** Never make people wait for an animation. Animate from the live, on-screen value, never the target. Anything a person can drag is not a CSS transition or keyframe.
- **Springs, described by damping and response.** Damping 1.0 (no overshoot) is the default; ~0.8 only when the gesture itself carried momentum. Response is how fast it gets there in seconds, not a duration.

| Interaction | Damping | Response |
| --- | --- | --- |
| Default UI | 1.0 | 0.3–0.4 |
| Move / reposition | 1.0 | 0.4 |
| Rotation | 0.8 | 0.4 |
| Drawer / sheet release | 0.8 | 0.3 |

  In Motion: `{ type: 'spring', bounce: 0, duration: 0.4 }` for the default, `bounce: 0.2` after a flick.
- **Wait for intent.** Let a drag travel about 10px before deciding its direction; then commit to one axis (a row swipe never fights the list's scroll).
- **Hand off velocity** at release, so dragging and animating have no seam. **Project momentum**: `projected = current + (v / 1000) · d / (1 − d)` with `d = 0.998`, then snap to the nearest target; decide commit or cancel by the velocity's sign. **Rubber-band** past an edge: `offset = (x · dim · 0.55) / (dim + 0.55 · |x|)`.
- **Realistic and consistent.** Things leave the way they came — a view that slides down is dismissed by sliding up, not sideways. Menus and popovers grow from their trigger.
- **Use the helpers.** `iOS27.motion` exposes what the components use: `animateSpring(from, to, { damping, response, velocity, onUpdate })` (returns a cancel function; jumps to the end under reduced motion), `project(v)`, `rubberband(x, dim)`, `createVelocityTracker()` and `prefersReducedMotion()`. ListRow's swipe actions are the worked example.
- **Non-gesture transitions** use the tokens: `easing-apple-default` with `duration-fast` for controls; `duration-sheet-present` + `easing-spring-gentle` for sheets; `duration-alert-present` + `easing-spring-snappy` for alerts; `duration-context-menu-open` for menus. The `easing-spring-*` curves are CSS stand-ins; use a real spring wherever a person can touch it.
- Animate only `transform` and `opacity`. Glass arrives by animating blur and scale together, not by fading.
- Fire sound, haptics and visuals on the same frame, and only for meaningful moments.

### Accessibility

- Contrast: at least 4.5:1 for text up to 17px, 3:1 for 18px+ or bold text and for borders, focus rings and meaningful icons — in every theme. Apple's default pairs miss this in places, and the light and dark themes keep them exact: `label-secondary` is 3.3–3.4:1 on light grounds, `color-blue` text 3.2–3.5:1, `white` on `color-blue` 3.5:1, the selected tab's blue on glass about 2.9:1, a destructive alert button's red about 2.9:1. The increased-contrast themes lift most of these past the floor; switch to them on `prefers-contrast: more`, and where small text must pass in the default themes use `label-primary`.
- Focus is a solid 2px `color-blue` outline offset 2px (inset inside clipped rows and tab items) — at least 3:1 on every ground.
- `prefers-reduced-motion`: tighten springs, replace slides and zooms with fades, don't animate blur or depth (every component already drops its animations). `prefers-reduced-transparency`: glass turns solid. `prefers-contrast: more`: the `-ic` themes.
- Controls are 44×44 by default and never under 28×28.
- Give every core action more than one way in: a sheet that swipes away also has Cancel; a context menu's actions also live in the interface.
- Label every icon-only control (`aria-label`) and mark decorative glyphs `aria-hidden`. Prefer dismissing with an explicit action over timers.
- Let text grow to 200%: scale spacing in `rem`, stack side-by-side content when it no longer fits, let rows grow instead of truncating.

### Iconography

- iOS uses SF Symbols (27). Their license limits them to Apple platforms and forbids them in logos and app icons, so they can't ship here. The previews substitute simple glyphs on a 24px grid with round caps and joins, drawn in `currentColor`: outlined at 1.8–2.4px stroke for toolbars, lists and menus, filled for the tab bar.
- Follow the symbol rules with whatever set you use: filled variants in tab bars, outlined in toolbars and lists; match the glyph's weight to the text beside it; monochrome by default, with color only to carry meaning; the familiar glyph for a familiar action (a box with an up arrow for Share, a trash can for Delete).
- Glyphs sit in a square box: 16px small, 20px default, 24px in tab bars, 36px slots in toolbar capsules. Decorative glyphs are `aria-hidden`; an icon-only control gets an accessible name.
- No emoji as icons.

---

## 3. Building screens

How to turn the components into whole iOS 27 screens and flows. Start from the closest card in the **Examples** group: each one is a complete screen of the same fictional app, Quire, a read-later app, built only from `window.iOS27`, the tokens and the text classes. Its README draws the tree. Copy the composition, then change the content.

### Start here

1. Load the system the way the README's "Using the components" section says, and set `data-theme` on `<html>`. Check every screen in `light` and `dark`.
2. Put each screen in a `Device`: `model="iphone"` (402 × 874) for phone designs, `model="ipad"` (1210 × 834) for regular width. Lay it out at real size and let the canvas scale it.
3. Pick the pattern from the table below and start from its example.
4. Compose with components. Write your own CSS only for spacing between them and for content the system doesn't cover (artwork, a grid), using tokens for every value.
5. Run the checklist at the end.

```js
const h = React.createElement;
const { Device, Page, Toolbar, ToolbarGroup, TabBar, ListSection, ListRow, Button } = iOS27;
// tabs, moreGlyph and openWelcome are your app's: tab items, an SVG element, a handler

function Inbox() {
  const [y, setY] = React.useState(0);
  return h(Device, { 'aria-label': 'Inbox on iPhone' },
    h(Page, {
      onContentScroll: setY,
      toolbar: h(Toolbar, { title: 'Inbox', largeTitle: true, scrollY: y,
        trailing: h(ToolbarGroup, null, h(Button, { variant: 'plain', shape: 'circle', 'aria-label': 'More' }, moreGlyph)) }),
      tabbar: h(TabBar, { 'aria-label': 'Sections', defaultActive: 'inbox', minimized: y > 140, items: tabs }),
    },
      h('div', { style: { padding: '0 var(--content-inset)' } },
        h(ListSection, { header: 'Today' },
          h(ListRow, { disclosure: true, onClick: openWelcome, separator: false }, 'Welcome')))));
}
ReactDOM.createRoot(document.getElementById('root')).render(h(Inbox));
```

JSX works the same with a build step. Without one, use `React.createElement`, as every preview here does.

### Screen patterns

| Pattern | Use it for | Skeleton | Example |
| --- | --- | --- | --- |
| Tab root | A top-level section of content | `Page` + `Toolbar` (`largeTitle`) + `TabBar`; `ListSection`s of rows | ExampleSavedList |
| Detail | One item, pushed from a list | `Page` (`background="plain"` for reading) + `Toolbar` (back button, short title, a `ToolbarGroup`) | ExampleArticle |
| Form / settings | Preferences and options | `ListSection`s of `ListRow`s holding `Toggle`, `Picker`, `Stepper`; a `DisclosureGroup` for advanced options | ExampleSettings |
| Modal task | A short task in context | `Sheet` (medium for a choice, large for a form) with Cancel leading and Done trailing | ExampleArticle |
| Confirmation | Consequences of something the person started | `ActionSheet`; an `Alert` for a single, critical question | ExampleSettings |
| Onboarding | First launch | Full-bleed pages + `PageControl` + one large filled `Button` | ExampleOnboarding |
| Empty and loading | Before content exists | `EmptyState`; `ProgressBar` with a specific label; a small `ActivityIndicator` in a row | ExampleStates |
| Regular width | iPad, or windows 600px and wider | `Sidebar` beside a `Page`; a grid; `Popover`s from toolbar buttons | ExampleLibraryIPad |
| Flow | Presenting several steps | One `Device` per step, side by side, each caption naming the person's action | ExampleFlow |

### Choosing a component

| You need to… | Use | Not |
| --- | --- | --- |
| Move between top-level sections | `TabBar` on iPhone, `Sidebar` on iPad | A segmented control, a hamburger menu, a top tab strip |
| Switch between views of the same content | `SegmentedControl` (2–5 segments) | A tab bar |
| Act on the screen | A toolbar button; a `Menu` once there are three or more related actions | A floating action button |
| Act on one item | Swipe actions and a `ContextMenu`, both also reachable in the item's detail | Actions that exist only behind a gesture |
| Choose one of a few values | `Picker` (a menu), or a `SegmentedControl` when all should stay visible | A styled `<select>`, radio buttons |
| Turn a setting on or off | A `Toggle` in a `ListRow` | A checkbox, or a toggle outside a list |
| Nudge a number | A `Stepper`, with its value beside it | A slider |
| Pick from a continuous range | A `Slider` | A stepper |
| Enter text | `TextField`; `SearchBar` to search | — |
| Do a short task in context | A medium `Sheet` | A new pushed screen |
| Offer choices about an action just started | `ActionSheet` | An alert with three or more buttons |
| Interrupt with something critical | `Alert` | A toast or banner (not part of iOS) |
| Do a small task from a toolbar button on iPad | `Popover` | A popover on iPhone |
| Hide advanced options | `DisclosureGroup` | A separate screen for two options |
| Page through an ordered set | `PageControl` | Tabs |
| Show measurable work | `ProgressBar` | A spinner |
| Show work of unknown length | `ActivityIndicator` | A fake progress bar |
| Show that there is nothing yet | `EmptyState` | A blank screen |
| Flag a critical count | `Badge`, or a tab's `badge` | Decorative or promotional badges |

### Layout

- Pad a Page's content with `content-inset` (16px) on iPhone and `inset-lg` (20px) on iPad. Page adds no side margins of its own, and ListSections fill whatever width they're given.
- Rhythm: ListSections already sit `space-6` apart. Use `space-4` inside a group, `space-2` for tight pairs such as a title and its byline, and `space-8` between unrelated blocks.
- Grouped rows are the container. Don't wrap content in cards with shadows or borders. On iPad grids, artwork, title and meta stand alone (ExampleLibraryIPad).
- Liquid Glass belongs to bars, controls and overlays only — never to content, rows or cards.
- Backgrounds: `bg-grouped-primary` (the default `Page`) for lists and forms; `background="plain"` (`bg-primary`) for reading and media.
- Type: the screen title comes from the Toolbar (`largeTitle` on tab roots). Section heads come from `ListSection`'s `header`. Content titles use `text-headline`, `text-title2` or `text-title1 emphasized`; body text `text-body` (`text-loose` for long reading); meta `text-footnote text-secondary`. Never set a raw font size.
- Color: `color-blue` is the only tint — selection, links, the one prominent action. Red only for destruction. Category colors are for icon tiles and artwork.
- Artwork with no images: solid shapes in the system colors, or `fill-tertiary`. No stock gradients and no emoji.
- Hit targets are at least `touch-target-minimum` (44px). The components already are; keep custom tappables the same.

### Wiring behavior

- **Large titles.** Pass Page's `onContentScroll` value to the Toolbar's `scrollY`; past 44px the inline title takes over.
- **Minimizing tab bar.** On tab roots, set `minimized` once the content has scrolled about 140px. `onExpand` and scrolling back to the top restore it.
- **Overlays.** Every overlay is controlled (`open` + `onChange`) or starts with `defaultOpen`. To show an open state in a static mockup, start it open. Inside a `Device` it stays on that device.
- **Navigation in a mockup.** Keep a `screen` state and render the matching screen component. The back button sets the state back. Don't hand-draw a second copy of a screen.
- **Flows.** Render the same screen component in several Devices with different starting props (ExampleFlow).

### Writing

- Titles are short nouns in title case, under 15 characters, never the app's name on an inner screen.
- Buttons and menu items are verbs in title case. Add "…" when the item opens more input ("Add to Collection…"). The last onboarding button names what happens ("Start Reading").
- Specific beats generic: "Downloading 5 of 12 articles", not "Loading…"; "No Highlights Yet" with one sentence on how to get some, not "Nothing here".
- Use real-looking content in the app's voice — names, numbers, dates. Keep the status bar at 9:41. No lorem ipsum.

### Common mistakes

- Inventing chrome that iOS doesn't have: floating action buttons, hamburger menus, toasts, top tab strips, breadcrumbs, cards with drop shadows.
- A "Back" text label, a long or app-name title, or several filled blue buttons on one screen.
- Coloring toolbar or tab bar symbols. They stay monochrome; only the selected tab and the one prominent action use `color-blue`.
- Toggles outside list rows, checkboxes, a styled `<select>`, a slider for a small count.
- A popover on iPhone, or an alert used for choices the person asked for.
- Raw hex colors, pixel font sizes or `box-shadow` values instead of tokens and text classes.
- Badging for promotion, or a spinner covering the whole screen.
- Hiding the tab bar on a top-level screen, or disabling a tab.

### Checklist before you hand off

- Renders in `light` and `dark`; text still reads in `light-ic` or `dark-ic`.
- One prominent action per screen; the toolbar has at most three groups.
- Each icon-only button has an `aria-label`; each `Device` has an `aria-label` that says what the screen shows.
- Text meets 4.5:1 on its ground (3:1 at 18px and up, or bold), except Apple's own pairs that the README names.
- Titles are under 15 characters; labels are title case; copy is specific and real.
- Content clears the status bar and home indicator: inside a Page this is automatic; elsewhere use `--ios27-safe-top` and `--ios27-safe-bottom`.
- Every gesture-only action (swipe) is reachable another way.

---

## 4. Tokens

Every token is a CSS custom property named `--<name>` (Appendix A). Colors and shadows change per theme; everything else is theme-independent. Hex values are sRGB approximations of Apple's Display P3 colors.

### 4.1 Color

Apple system colors from the iOS 27 UI Kit and the HIG, with Apple's Increase Contrast variants as two more themes. Hex are sRGB approximations of Display P3. Set data-theme=light-ic or dark-ic when prefers-contrast: more.

Themes: `light` (Light), `dark` (Dark), `light-ic` (Light · Increased Contrast), `dark-ic` (Dark · Increased Contrast). A token without a value for a theme inherits `light`.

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

### 4.2 Shadow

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

### 4.3 Spacing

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

### 4.4 Radius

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

### 4.5 Layout and chrome metrics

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

### 4.6 Blur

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

### 4.7 Duration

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

### 4.8 Easing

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

Springs are described by damping and response, not CSS easings: see Motion in §2 and the helpers in §8. The `easing-spring-*` curves are CSS stand-ins for non-gesture transitions.

---

## 5. Typography

Families: `sans` = `"SF Pro", -apple-system, BlinkMacSystemFont, system-ui, sans-serif`. SF Pro is named but never embedded (Apple's license); the stack falls back to the platform UI face.

Each style is a class (`<p class="text-body">`); add `emphasized` for the emphasized weight and `text-loose` for +2px leading on long passages (Large Title through Callout). Never set a raw font size.

### Text styles

| Class | Size / leading | Weight | Tracking | Sample | Usage |
| --- | --- | --- | --- | --- | --- |
| `text-large-title` | 34px / 41px | 400 | 0.4px | Library | Large navigation titles (Toolbar largeTitle). Emphasized 700. |
| `text-title1` | 28px / 34px | 400 | 0.38px | Good morning | Screen-level headings in content. Emphasized 700. |
| `text-title2` | 22px / 28px | 400 | -0.26px | Upcoming | Section headings in content. Emphasized 700. |
| `text-title3` | 20px / 25px | 400 | -0.45px | Today | Sub-section headings; the ListRow chevron size. Emphasized 600. |
| `text-headline` | 17px / 22px | 600 | -0.43px | Delete item? | Alert and sheet titles, toolbar titles, emphasized row text. Always semibold. |
| `text-body` | 17px / 22px | 400 | -0.43px | Notifications | Default text: list rows, buttons, menu items, inputs. Emphasized 600. |
| `text-callout` | 16px / 21px | 400 | -0.31px | Tap to add a widget. | Callouts and secondary content beside body. Emphasized 600. |
| `text-subheadline` | 15px / 20px | 400 | -0.23px | Email | TextField labels, small Button, supporting text. Emphasized 600. |
| `text-footnote` | 13px / 18px | 400 | -0.08px | These settings apply system-wide. | Section headers and footers, alert messages. Emphasized 600. |
| `text-caption1` | 12px / 16px | 400 | 0px | Updated just now | Timestamps and captions. Emphasized 500. |
| `text-caption2` | 11px / 13px | 400 | 0.06px | Updated 2 min ago | The smallest annotations; 11px is the HIG minimum. Emphasized 600. |

### Bars (kit)

| Class | Size / leading | Weight | Tracking | Sample | Usage |
| --- | --- | --- | --- | --- | --- |
| `text-bar-item` | 17px / 20px | 500 | 0px | Edit | Toolbar and alert button labels, search field text: SF Pro Medium 17 (kit). |
| `text-segment-label` | 15px / 20px | 500 | 0px | Week | Segmented control labels: Medium 15 (kit). |
| `text-tab-label` | 10px / 12px | 600 | 0px | Library | Tab bar labels: Semibold 10 (kit). The one place the kit goes below the 11px HIG minimum; use nowhere else. |

---

## 6. Components

27 components on `window.iOS27`. Each entry: what it is, what the consumer provides, the rules, then its props as TypeScript (from `index.d.ts`).

| Component | Group | Summary |
| --- | --- | --- |
| [Button](#button) | Actions | A native `<button>` for an instantaneous action, in iOS 27's capsule shapes: content-layer styles, Liquid Glass styles for floating controls, three heights. |
| [Toggle](#toggle) | Actions | An on/off switch (`role="switch"`) for a setting that takes effect immediately, shown in a list row. |
| [Slider](#slider) | Actions | A native range input for choosing a value between a minimum and a maximum, such as brightness or text size. |
| [Stepper](#stepper) | Forms | A capsule of − and + for small changes to a value shown beside it; each half disables at its bound. |
| [Picker](#picker) | Forms | A pop-up button for choosing one option from a short list: it shows the current choice with an up-down chevron and opens a menu with a checkmark on the selection. |
| [TextField](#textfield) | Forms | A labelled single-line field in a 44px capsule, with an optional Clear button. |
| [SearchBar](#searchbar) | Forms | An inline search field — a 44px capsule with a leading magnifier — and a Cancel button that appears while it has focus. |
| [SegmentedControl](#segmentedcontrol) | Navigation | A capsule of two to five equal segments for switching between closely related views of the same content. |
| [Toolbar](#toolbar) | Navigation | The iOS 27 top bar: a clear bar with a centred title, items in Liquid Glass capsules, and an optional large title. |
| [TabBar](#tabbar) | Navigation | A floating Liquid Glass capsule of tabs for moving between an app's top-level sections, with an optional search tab in its own capsule, badges, and a minimized state for scrolling. |
| [Sidebar](#sidebar) | Navigation | iPadOS top-level navigation on the leading edge: sections of items with symbols, at most two levels, and a capsule selection. |
| [PageControl](#pagecontrol) | Navigation | A row of 8px dots, 8px apart, for a flat, ordered set of pages — centred at the bottom of the view it controls. |
| [ListRow](#listrow) | Lists & Layout | One 52px row of a grouped list: optional leading tile, the row's text, an optional trailing value, a disclosure chevron — and optional swipe actions that follow the finger with spring physics. |
| [ListSection](#listsection) | Lists & Layout | An inset grouped section: a rounded container of ListRows with an optional header above and footer below. |
| [DisclosureGroup](#disclosuregroup) | Lists & Layout | A list row that reveals more rows beneath it: the chevron points to the trailing side while the content is hidden and turns down when it's shown. |
| [Page](#page) | Lists & Layout | The full-height iOS 27 screen: content scrolls the whole height, under a clear toolbar at the top and a floating Liquid Glass tab bar at the bottom. |
| [Device](#device) | Lists & Layout | A real-size iPhone or iPad screen for mockups and flows — status bar, Dynamic Island, home indicator and safe areas — that keeps the overlays opened inside it on its own screen. |
| [Alert](#alert) | Overlays | A modal dialog on Liquid Glass for critical information that needs a decision now. |
| [ActionSheet](#actionsheet) | Overlays | Choices about an action the person just started — a floating Liquid Glass card at the bottom of the screen, with destructive choices first and Cancel last. |
| [Sheet](#sheet) | Overlays | A bottom sheet for a scoped task close to the current context — filters, sharing, a short form. |
| [Popover](#popover) | Overlays | A transient Liquid Glass panel anchored to the control that revealed it, for a small task or a little related information; in compact widths it presents as a bottom card instead. |
| [Menu](#menu) | Overlays | A pull-down button: tapping the trigger opens a Liquid Glass menu of commands related to it, anchored to the trigger and growing from it. |
| [ContextMenu](#contextmenu) | Overlays | A Liquid Glass menu of the actions most relevant to one item, opened by right-click or long-press on the item itself. |
| [ProgressBar](#progressbar) | Feedback | A determinate progress bar: a 4px capsule track that fills from the leading side as measurable work completes. |
| [ActivityIndicator](#activityindicator) | Feedback | The eight-spoke spinner for work of unknown length; it keeps turning so people know the app hasn't stalled. |
| [Badge](#badge) | Feedback | A red capsule with a number or an exclamation point, for critical new or updated information. |
| [EmptyState](#emptystate) | Feedback | Apple's content-unavailable pattern: a large symbol, a title, one sentence and the next step, centred where the content would be. |

### Actions

#### Button

A native `<button>` for an instantaneous action, in iOS 27's capsule shapes: content-layer styles, Liquid Glass styles for floating controls, three heights.

**Provide:** `children` (a verb label, optionally a leading glyph), `variant`, `size` (`small` 28, `medium` 34 default, `large` 50), `shape="circle"` for an icon-only button (with an `aria-label`), and any button attribute (`onClick`, `disabled`, `type`, `aria-*`).

| Variant | Use |
| --- | --- |
| `filled` | The most likely action in the view — one or two per view at most |
| `gray`, `tinted` | Secondary actions next to a filled one |
| `plain` | Inline and in-bar actions; inside a `ToolbarGroup` it turns monochrome |
| `destructive` | Actions that destroy data — tinted red, never filled, never the primary action |
| `liquid-glass` | Floating controls over content (share, more, close) |
| `liquid-glass-prominent` | The one primary action over content or in a bar (Done) — stained glass |

- Use style, not size, to show the preferred choice; buttons in a set share a size.
- Labels start with a verb in title case: "Add to Cart", "Continue". Prefer a familiar symbol when it's clearer (Share, More); otherwise a few words.
- Glass buttons swell on press; content buttons dim and shrink. Both have a solid 2px focus ring.
- For actions that don't finish instantly, show progress in the button ("Checking Out…") rather than freezing it.
- `on-accent` on `color-blue` is 3.5:1 in light — keep filled labels at the built-in 15–17px semibold; the increased-contrast themes raise it.

<details><summary>Props</summary>

```ts
export type ButtonVariant = 'filled' | 'gray' | 'tinted' | 'plain' | 'destructive' | 'liquid-glass' | 'liquid-glass-prominent';
export type ButtonSize = 'small' | 'medium' | 'large';
export type ButtonShape = 'capsule' | 'circle';
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    /**
     * iOS 27 button appearance.
     * - `filled` — the prominent action: accent fill, white label
     * - `gray` — secondary: gray fill, accent label
     * - `tinted` — secondary: translucent accent fill, accent label
     * - `plain` — borderless: label only
     * - `destructive` — tinted red fill, red label, for actions that destroy data
     * - `liquid-glass` — a Liquid Glass control capsule (monochrome label) for floating controls
     * - `liquid-glass-prominent` — accent-tinted Liquid Glass, for the one primary action over content
     * @default 'filled'
     */
    variant?: ButtonVariant;
    /** Height: small 28 · medium 34 · large 50. @default 'medium' */
    size?: ButtonSize;
    /** `circle` makes an icon-only button a circle as wide as it is tall. Give it an `aria-label`. @default 'capsule' */
    shape?: ButtonShape;
    children: ReactNode;
}
export declare const Button: ForwardRefExoticComponent<ButtonProps & RefAttributes<HTMLButtonElement>>;
```

</details>

#### Toggle

An on/off switch (`role="switch"`) for a setting that takes effect immediately, shown in a list row.

**Provide:** `checked` + `onChange(checked)` (controlled) or `defaultChecked`; `label` for the visible, clickable setting name (wires `aria-labelledby`); `disabled`. Without `label`, pass `aria-label`.

- Use the switch only in a list row; the row names the setting. Outside a list, use a Button that changes its background when on.
- Label the setting, not the state: "Wi-Fi", not "Turn Wi-Fi On". If it needs explaining, say in the section footer what it does when on.
- On is `color-green`; the thumb's position also carries the state, so it never depends on color. Keep green unless your accent contrasts as well with the off track (`fill-primary`).
- While pressed, the thumb stretches into a Liquid Glass lozenge; it stays still under reduced motion.
- 51 × 31px; the thumb travels 20px over `duration-fast`.

<details><summary>Props</summary>

```ts
export interface ToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'value' | 'defaultValue' | 'children' | 'role' | 'aria-checked'> {
    /** Controlled on/off state. Provide together with `onChange`. */
    checked?: boolean;
    /** Initial state for uncontrolled usage. @default false */
    defaultChecked?: boolean;
    /** Disables the switch. */
    disabled?: boolean;
    /** Optional visible label rendered next to the switch and associated with it. */
    label?: ReactNode;
    /** Fired with the next checked state on every toggle. */
    onChange?: (checked: boolean) => void;
}
export declare const Toggle: ForwardRefExoticComponent<ToggleProps & RefAttributes<HTMLButtonElement>>;
```

</details>

#### Slider

A native range input for choosing a value between a minimum and a maximum, such as brightness or text size.

**Provide:** `value` + `onChange(value)` or `defaultValue`; `min` (0), `max` (100), `step` (1); optional `leading` and `trailing` glyphs that show what the ends mean; `disabled`; an `aria-label` when no visible label names it.

- Minimum on the leading side, maximum on the trailing side.
- Don't use it for audio volume on iOS — the system volume control does that.
- Apply the change live while dragging; `onChange` fires continuously.
- For a wide range where exact values matter, pair it with a text field. Introduce it with a label in sentence case ending in a colon if the glyphs don't say enough.
- The track is `fill-secondary`, filled with `color-blue` to the thumb's centre; the 28px thumb turns to glass while held. Arrow keys, Home and End work.

<details><summary>Props</summary>

```ts
export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'onInput' | 'value' | 'defaultValue' | 'type' | 'min' | 'max' | 'step'> {
    /** Controlled value. Provide together with `onChange`. */
    value?: number;
    /** Initial value for uncontrolled usage. @default min */
    defaultValue?: number;
    /** @default 0 */
    min?: number;
    /** @default 100 */
    max?: number;
    /** @default 1 */
    step?: number;
    /** Disables the slider. */
    disabled?: boolean;
    /** Content rendered before the track (e.g. an `Icon` or min label). */
    leading?: ReactNode;
    /** Content rendered after the track (e.g. an `Icon` or max label). */
    trailing?: ReactNode;
    /** Fired with the next value on every input (drag/keyboard). */
    onChange?: (value: number) => void;
}
export declare const Slider: ForwardRefExoticComponent<SliderProps & RefAttributes<HTMLInputElement>>;
```

</details>


### Forms

#### Stepper

A capsule of − and + for small changes to a value shown beside it; each half disables at its bound.

**Provide:** `label` (what the value is — "Copies"), `value` + `onChange(value)` or `defaultValue`, `min` (0), `max` (10), `step` (1), `formatValue` for units ("10 min"), `hideValue` when the value is shown elsewhere, `disabled`.

- A stepper shows no value itself, so always show the value next to it and say what it changes.
- Use for small, precise adjustments. For large ranges, pair it with a TextField so people can type a number.
- In a list row: label leading, value then stepper trailing — the layout this component draws.
- The capsule is `stepper-height` 32 with two `stepper-segment-width` 44 halves on `fill-tertiary`, a hairline between. The value is announced politely as it changes; buttons are named "Decrease" and "Increase".

<details><summary>Props</summary>

```ts
export interface StepperProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
    value?: number;
    defaultValue?: number;
    onChange?: (value: number) => void;
    /** @default 0 */
    min?: number;
    /** @default 10 */
    max?: number;
    /** @default 1 */
    step?: number;
    /** What the value is ("Copies"). A stepper shows no value itself, so always say what it changes. */
    label?: ReactNode;
    /** How to show the value next to the control. Defaults to the number. */
    formatValue?: (value: number) => ReactNode;
    /** Hide the value text (when it's shown elsewhere, e.g. in a field). */
    hideValue?: boolean;
    disabled?: boolean;
}
export declare const Stepper: ForwardRefExoticComponent<StepperProps & RefAttributes<HTMLDivElement>>;
```

</details>

#### Picker

A pop-up button for choosing one option from a short list: it shows the current choice with an up-down chevron and opens a menu with a checkmark on the selection.

**Provide:** `options` (`{ value, label }`), `value` + `onChange(value)` or `defaultValue`, `label` (a visible name beside the button — e.g. in a list row) or `aria-label`, `variant` (`plain` for list rows, `tinted` for a standalone blue capsule), `disabled`.

- Use for a flat list of mutually exclusive choices in a predictable order (Sort By, Appearance). Up to a dozen or so; for more, navigate to a list.
- Default to the choice most people want. The button always shows the current value.
- In a list row, put the label on the leading side and the Picker in `trailing` with `variant="plain"`; its value reads in `label-secondary`.
- Opening it is the Menu platter with `menuitemradio` items and `aria-checked`; choosing closes the menu and returns focus.
- For two to five always-visible choices, use SegmentedControl instead.

<details><summary>Props</summary>

```ts
export interface PickerOption {
    value: string;
    label: string;
}
export interface PickerProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'onChange' | 'defaultValue'> {
    /** A flat list of mutually exclusive choices, in a predictable order. */
    options: PickerOption[];
    value?: string;
    /** A useful default — the choice most people want. */
    defaultValue?: string;
    onChange?: (value: string) => void;
    /** Visible label beside the button (e.g. in a list row); otherwise pass `aria-label`. */
    label?: ReactNode;
    /** `plain` (secondary text, for list rows) or `tinted` (a blue capsule). @default 'plain' */
    variant?: 'plain' | 'tinted';
    disabled?: boolean;
}
export declare function Picker({ options, value, defaultValue, onChange, label, variant, disabled, className, ...rest }: PickerProps): ReactNode;
```

</details>

#### TextField

A labelled single-line field in a 44px capsule, with an optional Clear button.

**Provide:** `label`, `value` + `onChange(value)` or `defaultValue`, `type` (`text`, `email`, `password`, `number`, `search`), `placeholder` (a hint such as "name@example.com"), `clearable`, `disabled`, plus any input attribute (`name`, `autoComplete`, `required`, `inputMode`).

- Always give a label; the placeholder disappears as people type, so it's a hint, never the name.
- Use `type="password"` for anything sensitive, and the type or `inputMode` that brings up the right keyboard.
- Size the field to the expected text; stack related fields with consistent widths.
- Validate an email when people leave the field and a password before they do. Show the fix in a footnote next to the field: "Use only letters for your name", not "Invalid name".
- The field is `textfield-bg` with a 1px `textfield-outline`; focus adds a solid `color-blue` ring.

<details><summary>Props</summary>

```ts
export type TextFieldType = 'text' | 'email' | 'password' | 'number' | 'search';
export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'type'> {
    /** Controlled value. Pair with `onChange`. */
    value?: string;
    /** Initial value for uncontrolled usage. */
    defaultValue?: string;
    /** Notified with the next string value on every input change and on clear. */
    onChange?: (value: string) => void;
    /** Optional field label rendered above the input and tied to it via `htmlFor`. */
    label?: ReactNode;
    /** @default '' */
    placeholder?: string;
    /** @default 'text' */
    type?: TextFieldType;
    /** @default false */
    disabled?: boolean;
    /**
     * When true, renders a trailing Clear button while the value is non-empty.
     * Clearing empties the value and returns focus to the input.
     * @default false
     */
    clearable?: boolean;
}
export declare const TextField: ForwardRefExoticComponent<TextFieldProps & RefAttributes<HTMLInputElement>>;
```

</details>

#### SearchBar

An inline search field — a 44px capsule with a leading magnifier — and a Cancel button that appears while it has focus.

**Provide:** `value` + `onChange(value)` or `defaultValue`, `placeholder` saying what can be searched ("Search Library"), `onSubmit(value)` for Enter, `onCancel()`, and an `aria-label`.

- Inline search belongs directly above the list it filters, and can pin to the top bar on scroll. For app-wide search, iOS 27 puts it in the bottom toolbar or a dedicated tab instead.
- Start filtering as people type; show recent or suggested searches before they do; put the most relevant results first.
- Use a scope bar (a SegmentedControl) under it for clearly defined categories.
- Cancel clears the query, blurs the field and fires `onCancel`; restore the unfiltered view then.
- The field is `fill-secondary`; the glyph and placeholder are `label-tertiary`; text is SF Pro Medium 17.

<details><summary>Props</summary>

```ts
export interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'onInput' | 'onSubmit' | 'type'> {
    /** Controlled value. Pair with `onChange`. */
    value?: string;
    /** Initial value for uncontrolled usage. */
    defaultValue?: string;
    /** Notified with the next string value on every change. */
    onChange?: (value: string) => void;
    /** @default 'Search' */
    placeholder?: string;
    /** Notified with the current string value on every input event. */
    onInput?: (value: string) => void;
    /** Notified with the current value when Enter is pressed. */
    onSubmit?: (value: string) => void;
    /** Notified when the Cancel button is activated (after the value is cleared). */
    onCancel?: () => void;
}
export declare const SearchBar: ForwardRefExoticComponent<SearchBarProps & RefAttributes<HTMLInputElement>>;
```

</details>


### Navigation

#### SegmentedControl

A capsule of two to five equal segments for switching between closely related views of the same content.

**Provide:** `segments` (short labels), `selected` + `onChange(index)` or `defaultSelected`; `aria-label` naming the choice.

- Use it to re-scope the same content ("Day · Week · Month · Year", "Upcoming · Past"). To move between sections of the app, use TabBar.
- No more than five segments on iPhone; keep them equal in width with similar-length labels.
- Labels are nouns in title case. Use text or symbols, never a mix in one control.
- The track is `fill-tertiary`; the selection is a `segmented-selected-fill` capsule with `shadow-segment`. Labels are SF Pro Medium 15.
- Left/Right arrows move the selection; Home/End jump to the ends.

<details><summary>Props</summary>

```ts
export interface SegmentedControlProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
    /** Segment labels, rendered left-to-right. */
    segments: string[];
    /** Controlled selected segment index. */
    selected?: number;
    /** Initial selected segment index (uncontrolled). @default 0 */
    defaultSelected?: number;
    /** Fires with the newly selected segment index. */
    onChange?: (index: number) => void;
}
export declare const SegmentedControl: ForwardRefExoticComponent<SegmentedControlProps & RefAttributes<HTMLDivElement>>;
```

</details>

#### Toolbar

The iOS 27 top bar: a clear bar with a centred title, items in Liquid Glass capsules, and an optional large title.

**Provide:** `title` (under 15 characters, never the app's name), `leading` (the back button), `trailing` (item groups and the primary action), `largeTitle` for top-level screens, and `scrollY` (the content's scroll offset) — past 44px the large title collapses into the inline one.

- The bar has no background; glass is on the items. Group related items in a `ToolbarGroup` (a `glass-control` capsule) with `plain` Buttons inside — they turn monochrome. Aim for no more than three groups.
- Prefer symbols (`shape="circle"`, with `aria-label`); use a word only where a symbol isn't clear, like "Edit".
- The single primary action (Done, Submit) is a `liquid-glass-prominent` circle on the trailing edge.
- Back is the standard chevron in a `liquid-glass` circle — never a "Back" label.
- Items are 44px capsules with 36px symbol slots; the frame is `toolbar-height` (54), the large-title bar 125. Large titles are Bold 34/41.
- Let the content beneath set the mood; don't tint the bar or its items to match it.

<details><summary>Props</summary>

```ts
export interface ToolbarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    /** Bar title. Also used as the large title text when `largeTitle` is set. */
    title: string;
    /**
     * Render an iOS Large Title below the bar. The large title is hidden once the
     * bar collapses (see `scrollY`).
     * @default false
     */
    largeTitle?: boolean;
    /**
     * Scroll offset of the parent scroll container (parent-driven). The bar is
     * considered collapsed when `scrollY > 44`, which hides the large title.
     * @default 0
     */
    scrollY?: number;
    /** Leading action slot (e.g. a back button). */
    leading?: ReactNode;
    /** Trailing action slot (e.g. an edit / done button). */
    trailing?: ReactNode;
}
export interface ToolbarGroupProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}
export declare const ToolbarGroup: ForwardRefExoticComponent<ToolbarGroupProps & RefAttributes<HTMLDivElement>>;
export declare const Toolbar: ForwardRefExoticComponent<ToolbarProps & RefAttributes<HTMLElement>>;
```

</details>

#### TabBar

A floating Liquid Glass capsule of tabs for moving between an app's top-level sections, with an optional search tab in its own capsule, badges, and a minimized state for scrolling.

**Provide:** `items` (`{ id, label, icon, badge?, role? }`, where `icon` is a filled 24px glyph, `badge` a count or `'!'`, and `role: 'search'` marks the search tab), `active` + `onChange(id)` or `defaultActive`; `minimized` + `onExpand` if the bar shrinks on scroll; `aria-label` naming the navigation.

- Tabs navigate; they never perform actions (use a toolbar for those). Keep the bar visible except under a modal.
- Name each tab for its content in one word ("Library", "Today"). Use filled symbols.
- Never disable or hide a tab; if a section is empty, say why inside it (EmptyState). Fewer tabs are easier — five at most, search included.
- The search tab sits at the trailing end in its own 54px glass circle (`tabbar-search-size`); selecting it should bring up search with the field focused.
- Badges are for critical new information only (unread messages, an action someone must take) — not for promotion. Counts above 99 show "99+"; `'!'` marks something uncountable. They are announced with the tab ("Inbox, 3 new").
- Minimize while content scrolls down: the bar becomes the current tab's symbol plus the search circle (`tabbar-minimized-height` 40). Tapping it — or scrolling back to the top — restores it.
- Items are monochrome (`vibrant-label-primary`); the selected tab is `color-blue` on a `tab-selected-fill` pill. Labels are Semibold 10 (`text-tab-label`). The blue on glass is about 2.9:1 in light, Apple's own pair.
- The platter is `tabbar-platter-height` (62): a 54px row inset 4px; tabs are at least 72px wide. Left/Right arrows move between tabs; Home/End jump to the ends.

<details><summary>Props</summary>

```ts
export interface TabBarItem {
    /** Stable identifier — used as the controllable `active` value. */
    id: string;
    /** One word, named for the section's content. */
    label: string;
    /** A filled 24px glyph (SVG) rendered in `<Icon>`. */
    icon: ReactNode;
    /** A count, or `'!'`, for critical new information only. */
    badge?: number | '!';
    /** `search` puts this tab in its own capsule at the trailing end (iOS 27 "Search Role"). */
    role?: 'search';
}
export interface TabBarProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange' | 'defaultValue'> {
    /** Tab items, rendered left-to-right. Five or fewer. */
    items: TabBarItem[];
    /** Controlled active tab id. */
    active?: string;
    /** Initial active tab id (uncontrolled). Defaults to the first item. */
    defaultActive?: string;
    /** Fires with the newly selected tab id. */
    onChange?: (id: string) => void;
    /**
     * Minimized (while content scrolls down): the bar shrinks to the current tab's
     * symbol and the search capsule. Tapping it, or scrolling back to the top,
     * should restore it — `onExpand` fires on the tap.
     */
    minimized?: boolean;
    onExpand?: () => void;
}
export declare const TabBar: ForwardRefExoticComponent<TabBarProps & RefAttributes<HTMLElement>>;
```

</details>

#### Sidebar

iPadOS top-level navigation on the leading edge: sections of items with symbols, at most two levels, and a capsule selection.

**Provide:** `sections` (`{ title?, items: [{ id, label, icon?, accessory?, children? }] }`), `selected` + `onChange(id)` or `defaultSelected`, optional `title` (the app section or account).

- Use in regular-width layouts for apps with many top-level areas (Music, Files, Mail). On iPhone, use a TabBar; a tab bar can turn into a sidebar on iPad.
- Two levels at most: an item may have `children`, which open with a disclosure chevron. Don't nest further.
- Labels are succinct; drop unnecessary words. Section titles are short ("Library", "Playlists").
- Symbols are drawn in the accent color (`color-blue`) unless a fixed color carries meaning. Use `accessory` for an unread count.
- The column is `sidebar-width` (320) on `sidebar-bg`; the selected item is a `sidebar-selected-fill` capsule with `label-primary` text. People expect it to be hideable — give them a toolbar button for that.
- Items are buttons with `aria-current="page"` when selected; nested groups use `aria-expanded`.

<details><summary>Props</summary>

```ts
export interface SidebarItem {
    id: string;
    /** Succinct label — omit unnecessary words. */
    label: string;
    /** A familiar symbol; drawn in the accent color unless a fixed color carries meaning. */
    icon?: ReactNode;
    /** Trailing count or status (e.g. a number of unread items). */
    accessory?: ReactNode;
    /** One nested level at most; it opens with a disclosure chevron. */
    children?: SidebarItem[];
}
export interface SidebarSection {
    /** Short group title ("Library", "Playlists"). */
    title?: string;
    items: SidebarItem[];
}
export interface SidebarProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange' | 'title'> {
    /** Optional heading at the top (the app section or account). */
    title?: ReactNode;
    sections: SidebarSection[];
    selected?: string;
    defaultSelected?: string;
    onChange?: (id: string) => void;
}
export declare const Sidebar: ForwardRefExoticComponent<SidebarProps & RefAttributes<HTMLElement>>;
```

</details>

#### PageControl

A row of 8px dots, 8px apart, for a flat, ordered set of pages — centred at the bottom of the view it controls.

**Provide:** `count`, `page` + `onChange(page)` or `defaultPage`, `background` (`automatic` · `prominent` · `minimal`), `maxVisible` (default 10), `aria-label`.

- Only for pages of equal importance in a fixed order (onboarding, a photo set). It doesn't show where a page is in a hierarchy.
- Past about 10 pages the dots stop being useful — the outer dots shrink to suggest more, but consider a grid or list.
- `automatic` shows a glass capsule only while someone scrubs; `prominent` keeps it when the control is the screen's main navigation; `minimal` has no background and no scrubbing.
- Tap a dot to jump, or press and drag across the control to scrub. Left/Right arrows, Home and End move between pages; each dot is announced as "Page 2 of 5".
- Center it at the bottom, clear of the home indicator, and keep it over a consistent backdrop so the dots stay legible.

<details><summary>Props</summary>

```ts
export type PageControlBackground = 'automatic' | 'prominent' | 'minimal';
export interface PageControlProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** Number of pages in the flat, ordered list. Past about 10, use a grid instead. */
    count: number;
    page?: number;
    defaultPage?: number;
    onChange?: (page: number) => void;
    /** automatic: glass capsule only while interacting · prominent: always (when it's the screen's main navigation) · minimal: never (no scrubbing). @default 'automatic' */
    background?: PageControlBackground;
    /** Most dots shown; extra pages shrink the outer dots. @default 10 */
    maxVisible?: number;
}
export declare const PageControl: ForwardRefExoticComponent<PageControlProps & RefAttributes<HTMLDivElement>>;
```

</details>


### Lists & Layout

#### ListRow

One 52px row of a grouped list: optional leading tile, the row's text, an optional trailing value, a disclosure chevron — and optional swipe actions that follow the finger with spring physics.

**Provide:** `children` (the row's text), `leading` (a 30px icon tile at `radius-icon-tile`), `trailing` (a short value, rendered `label-secondary`), `disclosure` when the row navigates, `onClick` to make it a focusable button (Enter/Space), `separator={false}` on a section's last row, and `swipeActions` (`{ leading?, trailing?, allowFullSwipe? }`, each action `{ label, icon?, tone?, onClick }`).

- Show the chevron only when tapping goes somewhere. A row that toggles a setting holds a Toggle in `trailing` and has no `onClick`.
- Keep row text short; move long text to a detail view.
- With a leading tile, the hairline starts under the text, as in Settings. Set `--ios27-row-separator-inset` if your leading content isn't 30px.
- Pressed rows flash `fill-primary`; focus shows an inset ring. Use inside a ListSection; alone it has no rounded container.

##### Swipe actions

- Use them for the few actions people repeat on items in a list (Delete, Flag, Pin, Archive) — and make every one available elsewhere too (a context menu or toolbar), because swiping is hidden.
- One to three per side. The first action in each list sits at the edge and is the one a full swipe performs (past 60% of the row, it takes over the width). Put Delete first on the trailing side; set `allowFullSwipe: false` when a full swipe would be too easy to trigger.
- Tones: `destructive` (red), `orange`, `blue`, `indigo`, `gray` (default). Labels are one word with a filled symbol.
- The drag waits for ~10px of travel before it picks a direction, rubber-bands past the actions, and decides open/closed from where the flick would land (`project(v)`), not where it was released; the settle is a spring at the release velocity (damping 0.8 after a flick, otherwise 1; response 0.3). Grabbing a moving row starts from where it is.
- Keyboard: Left Arrow opens the trailing actions, Right Arrow the leading ones (or closes), Escape closes; Tab reaches the revealed buttons. A tap on an open row closes it.
- Labels on the standard themes use Apple's colors (white on red/blue is about 3.5:1); the increased-contrast themes raise every tone to 4.5:1.

<details><summary>Props</summary>

```ts
export type SwipeActionTone = 'destructive' | 'blue' | 'gray' | 'orange' | 'indigo';
export interface SwipeAction {
    /** One word ("Delete", "Flag", "Archive"). */
    label: string;
    /** Optional filled glyph above the label. */
    icon?: ReactNode;
    /** @default 'gray' — use 'destructive' for actions that destroy data. */
    tone?: SwipeActionTone;
    onClick: () => void;
}
export interface SwipeActions {
    /** Revealed by swiping right (e.g. Pin, Mark as Read). */
    leading?: SwipeAction[];
    /** Revealed by swiping left (e.g. Flag, Delete). The first one runs on a full swipe. */
    trailing?: SwipeAction[];
    /** Let a long swipe run the outermost action without a second tap. @default true */
    allowFullSwipe?: boolean;
}
export interface ListRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /**
     * Show the trailing chevron (`›`) disclosure indicator, signalling the row
     * navigates somewhere.
     * @default false
     */
    disclosure?: boolean;
    /**
     * Render the hairline bottom separator. Set `false` for the last row in a
     * section.
     * @default true
     */
    separator?: boolean;
    /** Leading content — typically an icon or avatar. */
    leading?: ReactNode;
    /** Trailing content — typically a secondary value (rendered `.text-secondary`). */
    trailing?: ReactNode;
    /** Primary row content. */
    children: ReactNode;
    /**
     * Tap handler. When provided the row becomes an interactive `role="button"`:
     * focusable, with Enter/Space activation.
     */
    onClick?: () => void;
    /**
     * Swipe actions, revealed by dragging the row. The drag tracks 1:1, resists
     * past the actions, and settles with a spring that inherits the release
     * velocity. Also reachable from the keyboard (Left/Right arrows on the row)
     * — and offer the same actions elsewhere too (a ContextMenu or Edit mode).
     */
    swipeActions?: SwipeActions;
}
export declare const ListRow: ForwardRefExoticComponent<ListRowProps & RefAttributes<HTMLDivElement>>;
```

</details>

#### ListSection

An inset grouped section: a rounded container of ListRows with an optional header above and footer below.

**Provide:** `children` (ListRows), `header` (one or two words in title case), `footer` (a full sentence in sentence case that explains the group).

- The container is `bg-grouped-secondary` at `radius-xxxl` (26), clipped; place sections on `bg-grouped-primary`, `space-6` apart.
- The header is the kit's section header — footnote semibold in `label-secondary` in a 42px row; it isn't uppercased.
- Group what people think of as one thing. Explain a setting in the footer by what it does when on.
- Set `separator={false}` on the last row.

<details><summary>Props</summary>

```ts
export interface ListSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    /** Optional section header label (rendered `.text-footnote.text-secondary`). */
    header?: ReactNode;
    /** Optional section footer label (rendered `.text-footnote.text-secondary`). */
    footer?: ReactNode;
    /** Rows — typically a sequence of `<ListRow>` elements. */
    children: ReactNode;
}
export declare const ListSection: ForwardRefExoticComponent<ListSectionProps & RefAttributes<HTMLElement>>;
```

</details>

#### DisclosureGroup

A list row that reveals more rows beneath it: the chevron points to the trailing side while the content is hidden and turns down when it's shown.

**Provide:** `label` (what's revealed — "Advanced Options"), optional `leading` tile, `children` (usually more ListRows), `expanded` + `onChange(expanded)` or `defaultExpanded`.

- Use it to keep advanced or rarely used options out of the way. Leave the most used options above it, always visible.
- The label says what's inside. Don't hide something people need every time.
- Nested rows are indented one step (`space-4`). The reveal animates height over `duration-normal` and is instant under reduced motion; hidden content is `inert`.
- The header is a button with `aria-expanded` and `aria-controls`; the content is a labelled region.

<details><summary>Props</summary>

```ts
export interface DisclosureGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** Says what is revealed ("Advanced Options"). */
    label: ReactNode;
    /** Optional leading glyph or tile. */
    leading?: ReactNode;
    expanded?: boolean;
    defaultExpanded?: boolean;
    onChange?: (expanded: boolean) => void;
    /** The content shown when expanded — often more ListRows. */
    children: ReactNode;
}
export declare const DisclosureGroup: ForwardRefExoticComponent<DisclosureGroupProps & RefAttributes<HTMLDivElement>>;
```

</details>

#### Page

The full-height iOS 27 screen: content scrolls the whole height, under a clear toolbar at the top and a floating Liquid Glass tab bar at the bottom.

**Provide:** `toolbar` (usually a Toolbar), `tabbar` (usually a TabBar), `children` (the scrolling content, padded `0 var(--content-inset)` — Page adds no side margins), `background` (`grouped` default, `plain` for reading and media), `onContentScroll(scrollTop)` to drive the bars.

- Page measures both bars and pads the scroll area by exactly their height (`--ios27-page-top`, `--ios27-page-bottom`), so the first and last content clears them at rest and slides under them as it scrolls.
- A scroll edge effect sits only where content meets a bar: an opaque fade under the toolbar (its title isn't on glass) and a light one behind the tab bar.
- Wire `onContentScroll` to the Toolbar's `scrollY` (the large title gives way to the inline title past 44px) and, on tab roots, to the TabBar's `minimized`.
- The page is `bg-grouped-primary` (`background="plain"`: `bg-primary`; the scroll edges follow it) and 100vh tall. Inside a `Device` it fills the screen, and the toolbar — or, without one, the content — clears the status bar (`--ios27-safe-top`; `env(safe-area-inset-top)` in a web view). In any other smaller container, set its height to 100%.
- Keep the tab bar visible on every top-level screen; hide it only under a modal.
- One Page per screen; toolbar and tab bar are `<header>` and `<footer>` landmarks.

<details><summary>Props</summary>

```ts
export interface PageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Fixed top region — typically a `<Toolbar>`. */
    toolbar?: ReactNode;
    /** Fixed bottom region — typically a `<TabBar>`. */
    tabbar?: ReactNode;
    /** Scrollable page content. */
    children: ReactNode;
    /**
     * Fires with the content's scroll offset. Wire it to `Toolbar`'s `scrollY`
     * (the large title gives way to the inline title) and to `TabBar`'s
     * `minimized` (minimize while scrolling down).
     */
    onContentScroll?: (scrollTop: number) => void;
    /** `grouped` (bg-grouped-primary) for lists and forms; `plain` (bg-primary) for reading and media. @default 'grouped' */
    background?: 'grouped' | 'plain';
}
export declare const Page: ForwardRefExoticComponent<PageProps & RefAttributes<HTMLDivElement>>;
```

</details>

#### Device

A real-size iPhone or iPad screen for mockups and flows — status bar, Dynamic Island, home indicator and safe areas — that keeps the overlays opened inside it on its own screen.

**Provide:** `children` (the screen: usually a `Page`, or your own full-bleed layout), `model` (`iphone` 402 × 874, `ipad` 1210 × 834), `orientation` (iPhone defaults to portrait, iPad to landscape), `statusBar` (`auto` · `light` · `dark` · `hidden`), `time` (default 9:41), `date` (iPad), `homeIndicator`, `bezel`, and an `aria-label` that says what the screen shows.

- Start every whole-screen mockup here. Lay it out at real size and let the canvas scale the picture — don't shrink a Device with a CSS transform; menus and popovers measure in real pixels.
- A `Page` inside it clears the status bar on its own. Your own layouts pad with `var(--ios27-safe-top)` and `var(--ios27-safe-bottom)`, which the Device sets (59/34 on iPhone, 24/20 on iPad).
- Sheets, alerts, action sheets, menus and popovers opened inside mount on the device's screen, so several devices — each with its own open overlay — can sit side by side on one canvas. Start an overlay open with `defaultOpen` to show that state.
- Content runs edge to edge under the status bar and home indicator; keep text and controls inside the safe areas. The status bar stays above sheets and alerts, as on iOS.
- Status bar ink: `auto` follows the theme; `light` over dark imagery, `dark` over light imagery, `hidden` for full-screen media. Keep the time at 9:41.
- Sizes are tokens: `device-iphone-width`/`-height`, `device-ipad-width`/`-height`, `safe-area-top`/`-bottom`, `safe-area-top-ipad`/`-bottom-ipad`, `radius-device`, `radius-device-ipad`, `dynamic-island-width`/`-height`, `home-indicator-width`/`-height`. The corner radii, island and iPad indicator sizes are approximate.
- It is presentation chrome for designs — never part of a shipped interface. iPhone landscape hides the status bar, as iOS does.

<details><summary>Props</summary>

```ts
export type DeviceModel = 'iphone' | 'ipad';
export type DeviceOrientation = 'portrait' | 'landscape';
export type DeviceStatusBar = 'auto' | 'light' | 'dark' | 'hidden';
export interface DeviceProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** `iphone`: 402 × 874 (iPhone 17 Pro class) · `ipad`: 1210 × 834 landscape (iPad Pro 11-inch class). @default 'iphone' */
    model?: DeviceModel;
    /** @default 'portrait' for iPhone, 'landscape' for iPad */
    orientation?: DeviceOrientation;
    /**
     * Status bar ink. `auto` follows the theme (`label-primary`); `light` for dark
     * imagery under it, `dark` for light imagery; `hidden` for full-screen media.
     * @default 'auto'
     */
    statusBar?: DeviceStatusBar;
    /** Status bar time. Apple's mockups always read 9:41. @default '9:41' */
    time?: string;
    /** iPad only: the date beside the time. @default 'Tue Sep 8' */
    date?: string;
    /** The home indicator at the bottom edge. @default true */
    homeIndicator?: boolean;
    /** Draw the screen's outline and drop shadow (off for a bare screen that fills a frame). @default true */
    bezel?: boolean;
    /** The screen: usually a `Page`. Overlays opened inside mount on this screen, not the document. */
    children: ReactNode;
}
export declare const Device: ForwardRefExoticComponent<DeviceProps & RefAttributes<HTMLDivElement>>;
```

</details>


### Overlays

#### Alert

A modal dialog on Liquid Glass for critical information that needs a decision now.

**Provide:** `title`, `message` (only if it adds something), `actions` (`{ label, style: 'default' | 'cancel' | 'destructive', onClick }`, up to three), and `open` + `onChange(open)` or `defaultOpen`.

- Use alerts sparingly: not for information people can't act on, not for common actions they can undo, never at launch. To offer choices about something a person just started, use an action sheet.
- Title: a complete sentence in sentence case with a period (“A file named “Notes” already exists.”), or a fragment in title case without punctuation. Never "Error". Keep it to two lines.
- Buttons name the result in one or two title-case words ("Replace", "Delete"). Always "Cancel" for the way out, on the leading side (or at the bottom of a stack). Avoid "OK" unless the alert is purely informational, and "Yes"/"No" always.
- Mark an action `destructive` only when people didn't deliberately choose to destroy something; a confirmation of "Empty Trash" isn't destructive-styled.
- iOS 27 layout: 300px wide, 14px padding, `radius-glass` (34), 48px capsule buttons 8px apart, side by side for two and stacked for three. Default actions are semibold on `fill-secondary`; Cancel is medium; destructive is red on `button-destructive-bg`.
- Traps focus, closes on Escape and a backdrop tap, returns focus where it was; appears with `duration-alert-present` and `easing-spring-snappy`.

<details><summary>Props</summary>

```ts
export type AlertActionStyle = 'default' | 'cancel' | 'destructive';
export interface AlertAction {
    /** Button label. */
    label: string;
    /**
     * iOS alert button appearance.
     * - `default` — regular blue label
     * - `cancel` — emphasized (semibold) blue label
     * - `destructive` — red label
     * @default 'default'
     */
    style?: AlertActionStyle;
    /** Invoked when the action is selected (before the alert closes). */
    onClick: () => void;
}
export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onChange'> {
    /** Controlled open state. */
    open?: boolean;
    /** Initial open state for uncontrolled usage. @default false */
    defaultOpen?: boolean;
    /** Notified whenever the open state changes (backdrop tap, action, Escape). */
    onChange?: (open: boolean) => void;
    /** Alert title — labels the dialog (`aria-labelledby`). */
    title: ReactNode;
    /** Optional secondary message — describes the dialog (`aria-describedby`). */
    message?: ReactNode;
    /** Action buttons rendered as a row (or stacked when 3+). */
    actions: AlertAction[];
}
export declare function Alert({ open: openProp, defaultOpen, onChange, title, message, actions, className, ...rest }: AlertProps): ReactNode | null;
```

</details>

#### ActionSheet

Choices about an action the person just started — a floating Liquid Glass card at the bottom of the screen, with destructive choices first and Cancel last.

**Provide:** `actions` (`{ label, style?: 'destructive', disabled?, onClick }`), `open` + `onChange(open)` or `defaultOpen`; optional `title` and `message`; `cancelLabel` (default "Cancel", `null` to omit) and `onCancel` for a dismissal without a choice.

- Use one to confirm or choose among outcomes of something the person did ("Delete Draft / Save Draft" on closing an unsent message). For a question that interrupts unprompted, use an Alert.
- Labels are one or two words in title case naming the result. Keep the list short enough not to scroll.
- A destructive choice is marked `destructive` (red) and moves to the top, where it's hardest to tap by accident. Always include Cancel; it sits at the bottom.
- Only add a `message` when the title and context aren't enough.
- Escape and a tap outside cancel. Focus starts on the sheet itself (never on a destructive choice) and is trapped while open, then returns to the trigger.
- Drawn to the kit's alert geometry: `radius-glass` 34, 48px capsules `space-2` apart, inset 6px from the screen edges.

<details><summary>Props</summary>

```ts
export type ActionSheetActionStyle = 'default' | 'destructive';
export interface ActionSheetAction {
    /** One or two words in title case naming the result ("Delete Draft"). */
    label: string;
    /** `destructive` renders red and is moved to the top of the sheet. @default 'default' */
    style?: ActionSheetActionStyle;
    disabled?: boolean;
    /** Invoked when chosen, before the sheet closes. */
    onClick: () => void;
}
export interface ActionSheetProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onChange'> {
    open?: boolean;
    defaultOpen?: boolean;
    onChange?: (open: boolean) => void;
    /** Optional title, short enough for one line. */
    title?: ReactNode;
    /** Optional message — only if the title and context aren't enough. */
    message?: ReactNode;
    /** The choices. Keep the list short enough not to scroll. */
    actions: ActionSheetAction[];
    /** Label of the Cancel action at the bottom; `null` omits it. @default 'Cancel' */
    cancelLabel?: string | null;
    /** Called when the sheet is dismissed without a choice (Cancel, backdrop, Escape). */
    onCancel?: () => void;
}
export declare function ActionSheet({ open: openProp, defaultOpen, onChange, title, message, actions, cancelLabel, onCancel, className, ...rest }: ActionSheetProps): ReactNode | null;
```

</details>

#### Sheet

A bottom sheet for a scoped task close to the current context — filters, sharing, a short form.

**Provide:** `children`, `title`, `leading` (Cancel — a `liquid-glass` circle with a close symbol), `trailing` (Done — a `liquid-glass-prominent` circle with a checkmark), `detent` (`medium`, `large` default, `full`), `grabber` (default on), `open` + `onChange(open)` or `defaultOpen`, `onClose()`.

- `medium` floats as a glass card inset 6px, 34px top corners and 58px bottom corners, about half the screen — prefer it on iPhone for progressive disclosure. `large` runs edge to edge with 38px top corners and turns opaque.
- Show one sheet at a time; close the first before opening another. For long or complex flows, use a full-screen view instead.
- People swipe down to dismiss (drag the header past ~150px); a backdrop tap and Escape also close it. With unsaved changes, confirm with an action sheet.
- Focus moves to the sheet (labelled by its title), not to Cancel, and returns to the trigger on close. Inside a `Device`, the sheet opens within the device.
- Cancel leading, Done trailing; never Done alone, never Cancel, Done and Back together. In a multi-step flow, Back replaces Cancel after the first step and Done stays inactive until the last.
- The grabber is 58 × 4. Slides in with `duration-sheet-present` and `easing-spring-gentle`; when you build your own drag, release with a spring at the finger's velocity (damping 0.8, response 0.3).

<details><summary>Props</summary>

```ts
export type SheetDetent = 'medium' | 'large' | 'full';
export interface SheetProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onChange'> {
    /** Controlled open state. */
    open?: boolean;
    /** Initial open state for uncontrolled usage. @default false */
    defaultOpen?: boolean;
    /** Notified whenever the open state changes (backdrop tap, drag, Escape). */
    onChange?: (open: boolean) => void;
    /** Show the grabber pill at the top. @default true */
    grabber?: boolean;
    /** Detent height: medium ~50vh · large ~85vh · full ~100vh. @default 'large' */
    detent?: SheetDetent;
    /** Optional header title — labels the dialog. */
    title?: ReactNode;
    /** Leading header action — the Cancel (or Close, or Back in a multi-step flow) button. */
    leading?: ReactNode;
    /** Trailing header action — the Done button, prominent when it completes the task. */
    trailing?: ReactNode;
    /** Sheet body content. */
    children: ReactNode;
    /** Called once when the sheet is dismissed (after `onChange(false)`). */
    onClose?: () => void;
}
export declare function Sheet({ open: openProp, defaultOpen, onChange, grabber, detent, title, leading, trailing, children, onClose, className, style, ...rest }: SheetProps): ReactNode | null;
```

</details>

#### Popover

A transient Liquid Glass panel anchored to the control that revealed it, for a small task or a little related information; in compact widths it presents as a bottom card instead.

**Provide:** `children` (the trigger — a button), `content`, optional `title` (labels the dialog), `open` + `onChange(open)` or `defaultOpen`, `width` (200–320, default 280), `compactBreakpoint` (default 600).

- Only for small amounts of content in regular-width layouts. On iPhone, the HIG says to use a sheet — below `compactBreakpoint` the popover becomes a floating bottom card with a grabber.
- Show one at a time, and never stack another view on top of a popover (an Alert is the exception).
- Close it automatically when the task is done; changes made inside should apply without a Done button, unless the popover is for a multi-step task.
- It grows from its trigger (`easing-spring-snappy`), opening below it — or above when there's no room — and aligning to its leading or trailing edge to stay 16px inside the window. No arrow.
- Focus moves to the panel on open (labelled by `title`) and returns to the trigger; Escape or a tap outside closes it. Inside a `Device`, it is placed within the device's screen.

<details><summary>Props</summary>

```ts
export interface PopoverProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'content' | 'title' | 'onChange'> {
    /** The trigger — a button or control that reveals the popover. */
    children: ReactNode;
    /** A small amount of related information or functionality. */
    content: ReactNode;
    /** Optional title; labels the dialog. */
    title?: ReactNode;
    open?: boolean;
    defaultOpen?: boolean;
    onChange?: (open: boolean) => void;
    /** Panel width in px, within the 200–320 popover range. @default 280 */
    width?: number;
    /** Below this width (the viewport's, or the Device's) the popover presents as a bottom sheet (HIG: no popovers in compact views). @default 600 */
    compactBreakpoint?: number;
}
export declare function Popover({ children, content, title, open: openProp, defaultOpen, onChange, width, compactBreakpoint, className, ...rest }: PopoverProps): ReactNode;
```

</details>

#### Menu

A pull-down button: tapping the trigger opens a Liquid Glass menu of commands related to it, anchored to the trigger and growing from it.

**Provide:** `children` (the trigger — usually a Button: a More button with an ellipsis, or a labelled one like "Sort"), `groups` (`{ items: [{ label, icon?, destructive?, disabled?, checked?, onClick }] }`, divided by separators), `layout` (`large` · `medium` · `small`), `label` (the menu's accessible name), and optionally `open` + `onChange`.

- Use a menu for commands that relate to the trigger; aim for three or more items (with one or two, use buttons).
- Labels are verbs in title case without articles ("Move to Folder"); add "…" when the command needs more input. Give every item in a group a symbol, or none; symbols lead the label.
- Group related items, most used first. Destructive items go last and red; confirm them with an ActionSheet.
- Layouts (from Apple's menus): `large` is a plain list; `medium` puts the first three items in a row of labelled tiles (e.g. Scan / Lock / Pin in Notes); `small` puts the first four in symbol-only tiles (e.g. text styles).
- Shares the ContextMenu platter: `glass` at `radius-glass`, `radius-menu-item` highlights. Arrow keys, Home/End and Escape work; focus returns to the trigger.
- To choose a value rather than run a command, use Picker.

<details><summary>Props</summary>

```ts
export interface MenuItem {
    /** A verb or verb phrase in title case, without articles ("Move to Folder"). Add "…" when it needs more input. */
    label: string;
    /** Leading symbol. Give every item in a group one, or none. */
    icon?: ReactNode;
    /** Red, and listed last. Confirm destructive commands with an ActionSheet. */
    destructive?: boolean;
    disabled?: boolean;
    /** Shows a checkmark (pop-up / picker menus). */
    checked?: boolean;
    onClick: () => void;
}
export interface MenuGroup {
    items: MenuItem[];
}
/** large: a plain list · medium: the first three items as a row of labelled tiles · small: the first four as symbol-only tiles. */
export type MenuLayout = 'large' | 'medium' | 'small';
export interface MenuProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'onChange'> {
    /** The trigger — usually a Button (a More button with an ellipsis, or "Sort", "Add"). */
    children: ReactNode;
    /** Commands that relate to the trigger, in groups divided by separators. Aim for three or more items. */
    groups: MenuGroup[];
    /** @default 'large' */
    layout?: MenuLayout;
    open?: boolean;
    defaultOpen?: boolean;
    onChange?: (open: boolean) => void;
    /** Accessible name for the menu. */
    label?: string;
}
export declare function Menu({ children, groups, layout, open: openProp, defaultOpen, onChange, label, className, ...rest }: MenuProps): ReactNode;
```

</details>

#### ContextMenu

A Liquid Glass menu of the actions most relevant to one item, opened by right-click or long-press on the item itself.

**Provide:** `children` (the trigger: the item), `groups` (arrays of `{ label, icon?, destructive?, onClick }`; groups are divided by a separator).

- Only relevant, frequent actions — not advanced or rare ones. Most frequent first; no more than about three groups.
- Labels are verbs in title case without articles ("Copy", "Share", "Move to Folder"). Give every item in a group a symbol, or none; symbols lead the label.
- Destructive items go last, marked `destructive` (red).
- Every action must also be reachable elsewhere in the interface; hide items that don't apply instead of dimming them.
- The platter is `glass` at `radius-glass`; items highlight as `radius-menu-item` tiles. Opens with `duration-context-menu-open` and `easing-spring-snappy` from its top-left corner; Arrow keys, Home/End and Escape work.

<details><summary>Props</summary>

```ts
export interface ContextMenuItem {
    /** Item label. */
    label: string;
    /** Optional leading glyph (character / emoji / inline SVG). */
    icon?: ReactNode;
    /** Render with destructive (red) styling. */
    destructive?: boolean;
    /** Invoked when the item is selected (before the menu closes). */
    onClick: () => void;
}
export interface ContextMenuGroup {
    /** Items within this group. Groups are separated by a divider. */
    items: ContextMenuItem[];
}
export interface ContextMenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Grouped menu actions; groups render with a separator between them. */
    groups: ContextMenuGroup[];
    /** The trigger. Right-click / long-press it to open the menu at the cursor. */
    children: ReactNode;
}
export declare function ContextMenu({ groups, children, className, onContextMenu, ...rest }: ContextMenuProps): ReactNode;
```

</details>


### Feedback

#### ProgressBar

A determinate progress bar: a 4px capsule track that fills from the leading side as measurable work completes.

**Provide:** `value` (0–1), `label` (what's happening, specifically), optional `description` (time remaining, or what people can do meanwhile).

- Use when you can measure progress; for work of unknown length use ActivityIndicator.
- Be specific: "Uploading 2 of 12 photos", not "Loading". Report progress evenly — don't race to 90% and stall.
- Let people keep working while it runs, and let them cancel long tasks when that's safe.
- Switch from an ActivityIndicator to a ProgressBar once you know the length; never the other way.
- The fill is `color-blue` on `fill-tertiary` (`progress-track-height` 4). `role="progressbar"` with `aria-valuenow` 0–100, labelled by `label`.

<details><summary>Props</summary>

```ts
export interface ProgressBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Completion from 0 to 1. Report it evenly — don't race to 90% and stall. */
    value: number;
    /** What is happening, specifically ("Converting 3 of 12 videos"), not "Loading". */
    label?: ReactNode;
    /** Secondary detail under the bar ("About 2 minutes remaining"). */
    description?: ReactNode;
}
export declare const ProgressBar: ForwardRefExoticComponent<ProgressBarProps & RefAttributes<HTMLDivElement>>;
```

</details>

#### ActivityIndicator

The eight-spoke spinner for work of unknown length; it keeps turning so people know the app hasn't stalled.

**Provide:** `size` (`small` 14 · `regular` 20 · `large` 35), optional `label` (a caption under it), or `aria-label` when there's no visible label.

- Use only while work is happening and you can't measure it. Once you know how long, switch to a ProgressBar.
- Say what's happening ("Syncing Photos"), not "Loading". Prefer showing content as it arrives over a full-screen spinner.
- Inside a button, it replaces the leading symbol while the action runs ("Checking Out…"), and the button is disabled.
- Spokes fade in steps around the circle. Under reduced motion it turns more slowly rather than stopping, so people can still tell work is happening. `role="status"`; the caption is Footnote in `label-secondary`.

<details><summary>Props</summary>

```ts
export type ActivityIndicatorSize = 'small' | 'regular' | 'large';
export interface ActivityIndicatorProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** small 14 · regular 20 · large 35 (kit). @default 'regular' */
    size?: ActivityIndicatorSize;
    /** Optional caption under the spinner — say what's happening, not "Loading". */
    label?: string;
    /** Accessible name when there's no visible label. @default 'In progress' */
    'aria-label'?: string;
}
export declare const ActivityIndicator: ForwardRefExoticComponent<ActivityIndicatorProps & RefAttributes<HTMLSpanElement>>;
```

</details>

#### Badge

A red capsule with a number or an exclamation point, for critical new or updated information.

**Provide:** `count` or `alert` ("!"), `max` (default 99, shown as "99+"), `label` (what it means to a screen reader, e.g. "3 unread messages").

- Badges are for things that need attention — unread messages, an action someone must take — never promotion or decoration.
- Keep the number meaningful and current; clear it when the content has been seen.
- On tabs, use the TabBar item's `badge` instead; on a list row, put a Badge in `trailing` before the chevron.
- `color-red` with `on-red` text, `badge-height` 18, Footnote semibold with tabular figures. `role="status"`, named by `label`.

<details><summary>Props</summary>

```ts
export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** A count. Above `max` it shows "max+". */
    count?: number;
    /** Show "!" instead of a count — for something that needs attention but isn't countable. */
    alert?: boolean;
    /** @default 99 */
    max?: number;
    /** Accessible description, e.g. "3 unread". Defaults to the number. */
    label?: string;
}
export declare const Badge: ForwardRefExoticComponent<BadgeProps & RefAttributes<HTMLSpanElement>>;
```

</details>

#### EmptyState

Apple's content-unavailable pattern: a large symbol, a title, one sentence and the next step, centred where the content would be.

**Provide:** `icon` (a large outline symbol for the missing content), `title` (short, title case — "No Playlists"), `description` (one sentence on what to do next), `actions` (usually one Button).

- Empty states are temporary; never put essential information or settings here.
- Say why it's empty and how to fill it, in your app's words. For search with no results, name the query ("No Results for 'jazz'").
- One action at most, the obvious next step. Leave out the action if the content arrives on its own.
- Keep the surrounding bars and tabs visible so people can still navigate.
- Title is `text-title2` emphasized, description `text-subheadline` in `label-secondary`, symbol in `label-secondary`.

<details><summary>Props</summary>

```ts
export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    /** A large symbol that represents the missing content. */
    icon?: ReactNode;
    /** What's here, or why it's empty — short, in title case ("No Playlists"). */
    title: ReactNode;
    /** One sentence on what to do next. */
    description?: ReactNode;
    /** The next step — usually one Button. */
    actions?: ReactNode;
}
export declare const EmptyState: ForwardRefExoticComponent<EmptyStateProps & RefAttributes<HTMLElement>>;
```

</details>


---

## 7. Example screens

Seven whole screens of one fictional read-later app, Quire, built only from the components, tokens and text classes. Each shows a pattern from §3; start a new screen from the closest one. The live design system (and `components/Example*/preview.html` in the kit) holds their runnable source.

### ExampleSavedList

A tab's root screen in a content app: large title, a segmented filter, grouped rows with swipe actions, and a tab bar that minimizes while the list scrolls.

**Built from:** `Device` › `Page` (`toolbar`, `tabbar`, `onContentScroll`) › `Toolbar` (`largeTitle`, `scrollY`) with a `ToolbarGroup` holding a `Menu`; `SegmentedControl`; two `ListSection`s of `ListRow`s with `swipeActions`; `TabBar` with a `role: 'search'` tab.

```
Device
└ Page  toolbar = Toolbar "Saved" (largeTitle, scrollY)   tabbar = TabBar (minimized past 140px)
  └ div  padding 0 var(--content-inset)
    ├ SegmentedControl  All | Unread
    ├ ListSection "Today"      → ListRow × n
    └ ListSection "This Week"  → ListRow × n
```

- One `onContentScroll` drives both bars: the offset goes to the Toolbar's `scrollY` (the large title gives way past 44px) and minimizes the TabBar past ~140px; its `onExpand` (a tap) or scrolling back to the top restores it.
- Rows: 56px artwork at `radius-md` in `leading`; the title in `text-body emphasized`, clamped to two lines; meta in `text-footnote text-secondary`, with an 8px `color-blue` dot plus visually hidden "Unread" for unread items. Rich content rows leave out the chevron; settings-style rows keep it.
- Swipe actions: Delete at the trailing edge (a full swipe deletes), Archive beside it, Read/Unread on the leading side. Each one is also in the article's More menu.
- The toolbar has one trailing group with a More menu — sorting is a menu with checkmarks, not a control on the screen. Search is the tab bar's search tab, so the list has no search field.
- Don't badge the Saved tab for new articles (badges are for critical information), tint the toolbar symbols, or add a floating "+" button.

### ExampleArticle

A pushed detail screen for reading: a circular back button, the source as a short title, grouped actions behind a menu with tiles, and a medium sheet for the follow-up task.

**Built from:** `Device` › `Page` (`background="plain"`) › `Toolbar` (back button `leading`; `ToolbarGroup` with a Share button and a `Menu` in the `medium` layout); the article in text styles; a `Sheet` (`detent="medium"`) with Cancel and Done around a `ListSection` of choices.

```
Device
├ Page  background=plain  toolbar = Toolbar "Field & Rail" (leading Back · trailing [Share, More ▸ Menu])
│ └ article.reader  padding 0 var(--content-inset)
│   ├ artwork  210px, radius-xxl
│   ├ h1  text-title1 emphasized
│   ├ byline  text-subheadline text-secondary
│   └ p × n  text-body text-loose
└ Sheet  medium · "Add to Collection" · leading Cancel (xmark) · trailing Done (prominent check)
  └ ListSection → ListRow × n (blue checkmark on the chosen one) + "New Collection" in blue
```

- The title is the publication's name (under 15 characters) — not the article's headline, never the app's name. Back is a chevron in a glass circle with no label.
- Frequent actions get buttons (Share); the rest go in More. The menu's medium layout makes the three most used actions tiles; Delete sits last, alone in its group, in red. "Add to Collection…" ends in an ellipsis because it opens a sheet.
- Reading screens use `background="plain"` (`bg-primary`) and `text-loose` body text; the hero artwork spans the content width.
- The sheet is medium because the task is a short choice: Cancel leading, Done (`liquid-glass-prominent`) trailing, the choice marked with a `color-blue` checkmark, the "create" row last in blue. Choosing doesn't close the sheet; Done does.

### ExampleSettings

A grouped settings form: an account row, toggles, pickers, a stepper with its value, a disclosure group for advanced options, and an alert that confirms clearing data.

**Built from:** `Device` › `Page` › `Toolbar` (`largeTitle`, trailing Done) and `ListSection`s of `ListRow`s whose `trailing` holds a `Toggle`, `Picker` or `Stepper`; a `DisclosureGroup`; an `Alert`.

```
Device
├ Page  toolbar = Toolbar "Settings" (largeTitle · trailing Done, liquid-glass-prominent)
│ └ div  padding 0 var(--content-inset)
│   ├ ListSection → account row (44px initials avatar, name, plan, chevron)
│   ├ ListSection "Reading" → Text Size [Stepper] · Appearance [Picker] · Justify Text [Toggle] · Show Reading Time [Toggle]
│   ├ ListSection "Notifications" (footer) → Daily Digest [Toggle] · Delivery Time [Picker, only when on]
│   └ ListSection "Storage" → DisclosureGroup "Offline Reading" [Toggle, Picker] · "Clear Cache" (blue, value trailing)
└ Alert  "Clear Cache?" · Cancel | Clear
```

- Each row names its setting on the leading side; the control sits trailing. A Toggle takes effect immediately; a Picker chooses one of a few; a Stepper shows its value beside it.
- Group rows by topic under short headers. Add a footer only when a setting's effect isn't obvious.
- A setting that depends on another appears only when it applies (Delivery Time follows Daily Digest) instead of dimming.
- Advanced options live in a DisclosureGroup, so the common ones stay on top.
- An action row is `color-blue` text with its current value trailing. It confirms with an Alert whose button names the result ("Clear"); it is not destructive-styled, because the person chose it deliberately. Cancel is on the leading side.
- The screen is presented modally, so its one prominent action is Done, in the trailing corner.

### ExampleOnboarding

A paged welcome flow: one idea per page, a page control, and one filled button that moves forward.

**Built from:** `Device` around a full-bleed layout (no Page): a scroll-snapping row of pages, a `PageControl`, and a large filled `Button`.

```
Device
└ div  padding var(--ios27-safe-top) 0 calc(var(--ios27-safe-bottom) + var(--space-2)), bg-primary
  ├ pages (scroll-snap x) → section × 3: artwork 220px circle · text-large-title emphasized · text-body text-secondary
  └ footer  padding 0 var(--space-6)
    ├ PageControl  count 3 (follows and drives the pages)
    └ Button  filled · large · full width  "Continue" → "Start Reading"
```

- Three pages at most, each a picture, a title and one sentence, centered. Say what the app does for people, not what it is.
- People can swipe the pages or tap the page control; the button advances. The last label names what happens next.
- One filled button; no Skip link and no second button. Don't ask for permissions or an account here — ask when the feature needs it.
- Outside a Page, pad with the Device's `--ios27-safe-top` and `--ios27-safe-bottom` so content clears the status bar and home indicator.

### ExampleStates

Two tab screens in the states people meet before content: an empty tab that says why it's empty, and a download that runs while the list stays usable.

**Built from:** `Device` › `Page` with `Toolbar` and `TabBar`; an `EmptyState`; a `ProgressBar` above a `ListSection` whose busy row holds a small `ActivityIndicator`.

- Empty: keep the toolbar and the tab bar, and center the EmptyState in the space the content would fill. No button when content arrives through other actions (highlights are made while reading); otherwise one button for the obvious next step.
- In progress: the ProgressBar sits at the top of the content with a specific label ("Downloading 5 of 12 articles") and what people can do meanwhile. A row that is still syncing shows a small ActivityIndicator in its trailing slot instead of its count.
- Never cover the screen with a spinner, and never say "Loading".

### ExampleFlow

Three steps of one task side by side on a canvas — list, article with its menu open, then the sheet — which is how to present a flow.

**Built from:** three `Device`s rendering the same screen components (the Saved list, the article) with different starting state: `Menu` `defaultOpen` in step 2, the `Sheet` open in step 3.

- Each step is its own Device; overlays open inside their own device, so every step can show its menu or sheet at once.
- Caption each step above its device: the step number emphasized, then the person's action in `label-secondary` ("More → Add to Collection…").
- Devices at real size, 48px apart, on `bg-grouped-primary`; the whole canvas scales together.
- Reuse one screen component per screen and change its props per step — never redraw a screen by hand for a step.

### ExampleLibraryIPad

The same app in regular width: a sidebar replaces the tab bar, content becomes a grid, and the filter opens in a popover anchored to its button.

**Built from:** `Device` (`model="ipad"`) › a row of `Sidebar` and `Page` › `Toolbar` (inline title; a `ToolbarGroup` with a `Popover` and a `Menu`; a prominent Add button); a three-column grid; `Toggle`s and a `SegmentedControl` inside the popover.

```
Device ipad (1210 × 834)
└ div.split (flex)
  ├ Sidebar  title "Quire" · Saved / Highlights / Archive · "Collections" with counts
  └ Page  toolbar = Toolbar "Saved" · trailing [Filter ▸ Popover, Sort ▸ Menu] + Add (prominent)
    └ grid  3 columns · padding 0 var(--inset-lg) · gap space-8 / space-5
      └ card (a button, no container): artwork 16:10 radius-lg · text-headline · text-footnote text-secondary
```

- Sidebar: the app's name as its title, the top-level places first, then Collections with accent-colored symbols and counts as accessories. The selection is a capsule. Use it instead of a tab bar in regular width.
- Toolbar: an inline title; the filter and sort tools grouped; one prominent action (Add).
- Grid: three columns at `inset-lg` margins; artwork, title and meta with no card container, background or shadow.
- Popover: regular width only. Its toggles and segments apply immediately, so it has no Done. On iPhone the same content belongs in a sheet — Popover switches to one by itself below 600px.

---

## 8. Motion helpers

`iOS27.motion` exposes the physics the components use, after Apple's "Designing Fluid Interfaces": springs by damping and response, velocity hand-off, momentum projection and rubber-banding. ListRow's swipe actions are the worked example.

```ts
/**
 * Gesture physics, after Apple's "Designing Fluid Interfaces": springs described
 * by damping ratio and response, velocity hand-off, momentum projection and
 * rubber-banding. Animations start from the live value and can be interrupted.
 */
export interface SpringOptions {
    /** 1 = no overshoot (default); ~0.8 only after a momentum gesture. */
    damping?: number;
    /** Seconds to reach the target — not a duration. */
    response?: number;
    /** Starting velocity in units per second (hand off the finger's release velocity). */
    velocity?: number;
    onUpdate: (value: number) => void;
    onComplete?: () => void;
}
export declare function prefersReducedMotion(): boolean;
export declare function animateSpring(from: number, to: number, options: SpringOptions): () => void;
export declare function project(velocity: number, decelerationRate?: number): number;
export declare function rubberband(overshoot: number, dimension: number, constant?: number): number;
export declare function createVelocityTracker(): {
    add(x: number): void;
    velocity(): number;
    reset(): void;
};
export declare const motion: {
    animateSpring: typeof animateSpring;
    project: typeof project;
    rubberband: typeof rubberband;
    createVelocityTracker: typeof createVelocityTracker;
    prefersReducedMotion: typeof prefersReducedMotion;
};
```

- Projection: `projected = current + (v / 1000) · d / (1 − d)` with `d = 0.998`; decide the target from where the flick would land, not where it was released.
- Rubber band past an edge: `offset = (x · dim · 0.55) / (dim + 0.55 · |x|)`.
- Wait ~10px of travel before committing a drag to an axis. Start every animation from the live, on-screen value so it can be interrupted.
- Default spring: damping 1.0, response 0.3–0.4; after a flick, damping 0.8, response 0.3. Under reduced motion, `animateSpring` jumps to the end.

---

## Appendix A — tokens.css

Every token as a CSS custom property, per theme, plus the `.text-*` type classes. Generated from `tokens.json`; usage notes are in §4–§5.

```css
/* iOS 27 — tokens.css */
:root, [data-theme="light"] {
  --color-blue: #0088ff;
  --color-red: #ff383c;
  --color-orange: #ff8d28;
  --color-yellow: #ffcc00;
  --color-green: #34c759;
  --color-mint: #00c8b3;
  --color-teal: #00c3d0;
  --color-cyan: #00c0e8;
  --color-indigo: #6155f5;
  --color-purple: #cb30e0;
  --color-pink: #ff2d55;
  --color-brown: #ac7f5e;
  --label-primary: #000000;
  --label-secondary: rgba(60, 60, 67, 0.6);
  --label-tertiary: rgba(60, 60, 67, 0.3);
  --label-quaternary: rgba(60, 60, 67, 0.18);
  --bg-primary: #ffffff;
  --bg-secondary: #f2f2f7;
  --bg-tertiary: #ffffff;
  --bg-primary-elevated: #ffffff;
  --bg-secondary-elevated: #f2f2f7;
  --bg-tertiary-elevated: #ffffff;
  --bg-grouped-primary: #f2f2f7;
  --bg-grouped-secondary: #ffffff;
  --bg-grouped-tertiary: #f2f2f7;
  --bg-grouped-primary-elevated: #f2f2f7;
  --bg-grouped-secondary-elevated: #ffffff;
  --bg-grouped-tertiary-elevated: #f2f2f7;
  --fill-primary: rgba(120, 120, 128, 0.2);
  --fill-secondary: rgba(120, 120, 128, 0.16);
  --fill-tertiary: rgba(118, 118, 128, 0.12);
  --fill-quaternary: rgba(116, 116, 128, 0.08);
  --black: #000000;
  --gray: #8e8e93;
  --gray-2: #aeaeb2;
  --gray-3: #c7c7cc;
  --gray-4: #d1d1d6;
  --gray-5: #e5e5ea;
  --gray-6: #f2f2f7;
  --white: #ffffff;
  --separator: rgba(0, 0, 0, 0.12);
  --separator-opaque: #c6c6c8;
  --separator-vibrant: #e6e6e6;
  --vibrant-label-primary: #1a1a1a;
  --vibrant-label-secondary: #727272;
  --vibrant-label-tertiary: #bfbfbf;
  --vibrant-label-quaternary: #d9d9d9;
  --vibrant-fill-primary: #cccccc;
  --vibrant-fill-secondary: #e0e0e0;
  --vibrant-fill-tertiary: #ededed;
  --overlay-default: rgba(0, 0, 0, 0.2);
  --overlay-activity: rgba(0, 0, 0, 0.2);
  --overlay-alert: rgba(41, 41, 58, 0.23);
  --material-chrome-bg: rgba(255, 255, 255, 0.75);
  --material-thick-bg: rgba(255, 255, 255, 0.84);
  --material-regular-bg: rgba(255, 255, 255, 0.6);
  --material-thin-bg: rgba(255, 255, 255, 0.4);
  --material-ultrathin-bg: rgba(255, 255, 255, 0.03);
  --glass-large-bg: rgba(250, 250, 250, 0.7);
  --glass-medium-bg: rgba(245, 245, 245, 0.6);
  --glass-small-bg: #f7f7f7;
  --glass-small-border: #dddddd;
  --glass-primary-bg: #ffffff;
  --glass-primary-icon-color: #0091ff;
  --glass-clear-bg: rgba(255, 255, 255, 0.07);
  --on-accent: #ffffff;
  --on-red: #ffffff;
  --sidebar-bg: rgba(247, 247, 247, 0.8);
  --sidebar-selected-fill: #ffffff;
  --glass-regular-bg: rgba(255, 255, 255, 0.7);
  --glass-regular-overlay: rgba(191, 191, 191, 0.1);
  --glass-control-bg: rgba(116, 116, 128, 0.08);
  --tab-selected-fill: rgba(0, 0, 0, 0.07);
  --segmented-selected-fill: #ffffff;
  --textfield-bg: #ffffff;
  --textfield-outline: rgba(60, 60, 67, 0.29);
  --button-destructive-bg: rgba(255, 56, 60, 0.14);
  --button-destructive-prominent-bg: rgba(255, 56, 60, 0.2);
  --toggle-label-off: #b3b3b3;
  --shadow-glass: 0 8px 48px rgba(0, 0, 0, 0.25), 0 0 0 0.5px #dbdbdb, inset 0 40px 10px -40px rgba(40, 40, 40, 1), inset 0 -40px 10px -40px rgba(40, 40, 40, 1);
  --shadow-glass-control: 0 8px 15px rgba(0, 0, 0, 0.02), 0 0 0 0.5px #ebebeb;
  --shadow-glass-large: 0 0 40px rgba(0, 0, 0, 0.08);
  --shadow-glass-medium: 0 0 40px rgba(0, 0, 0, 0.06);
  --shadow-glass-small: 0 0 40px rgba(0, 0, 0, 0.04);
  --shadow-glass-primary: 0 0 40px rgba(0, 0, 0, 0.06);
  --shadow-glass-clear: 0 0 40px rgba(0, 0, 0, 0.02);
  --shadow-thumb: 0 3px 8px rgba(0, 0, 0, 0.15), 0 1px 1px rgba(0, 0, 0, 0.16);
  --shadow-segment: 0 1px 4px rgba(0, 0, 0, 0.12);
}
[data-theme="dark"] {
  --color-blue: #0091ff;
  --color-red: #ff4245;
  --color-orange: #ff9230;
  --color-yellow: #ffd600;
  --color-green: #30d158;
  --color-mint: #00dac3;
  --color-teal: #00d2e0;
  --color-cyan: #3cd3fe;
  --color-indigo: #6d7cff;
  --color-purple: #db34f2;
  --color-pink: #ff375f;
  --color-brown: #b78a66;
  --label-primary: #ffffff;
  --label-secondary: rgba(235, 235, 245, 0.7);
  --label-tertiary: rgba(235, 235, 245, 0.3);
  --label-quaternary: rgba(235, 235, 245, 0.16);
  --bg-primary: #000000;
  --bg-secondary: #1c1c1e;
  --bg-tertiary: #2c2c2e;
  --bg-primary-elevated: #1c1c1e;
  --bg-secondary-elevated: #2c2c2e;
  --bg-tertiary-elevated: #3a3a3c;
  --bg-grouped-primary: #000000;
  --bg-grouped-secondary: #1c1c1e;
  --bg-grouped-tertiary: #2c2c2e;
  --bg-grouped-primary-elevated: #1c1c1e;
  --bg-grouped-secondary-elevated: #2c2c2e;
  --bg-grouped-tertiary-elevated: #3a3a3c;
  --fill-primary: rgba(120, 120, 128, 0.36);
  --fill-secondary: rgba(120, 120, 128, 0.32);
  --fill-tertiary: rgba(118, 118, 128, 0.24);
  --fill-quaternary: rgba(118, 118, 128, 0.18);
  --gray: #8e8e93;
  --gray-2: #636366;
  --gray-3: #48484a;
  --gray-4: #3a3a3c;
  --gray-5: #2c2c2e;
  --gray-6: #1c1c1e;
  --separator: rgba(255, 255, 255, 0.17);
  --separator-opaque: #38383a;
  --separator-vibrant: #1a1a1a;
  --vibrant-label-primary: #f5f5f5;
  --vibrant-label-secondary: #8a8a8a;
  --vibrant-label-tertiary: #404040;
  --vibrant-label-quaternary: #262626;
  --vibrant-fill-primary: #333333;
  --vibrant-fill-secondary: #1f1f1f;
  --vibrant-fill-tertiary: #121212;
  --overlay-default: rgba(0, 0, 0, 0.48);
  --overlay-activity: rgba(0, 0, 0, 0.29);
  --overlay-alert: rgba(18, 18, 18, 0.56);
  --material-chrome-bg: rgba(0, 0, 0, 0.75);
  --material-thick-bg: rgba(0, 0, 0, 0.84);
  --material-regular-bg: rgba(0, 0, 0, 0.6);
  --material-thin-bg: rgba(0, 0, 0, 0.4);
  --material-ultrathin-bg: rgba(0, 0, 0, 0.03);
  --glass-large-bg: rgba(0, 0, 0, 0.8);
  --glass-medium-bg: rgba(0, 0, 0, 0.6);
  --glass-small-bg: rgba(0, 0, 0, 0.6);
  --glass-small-border: rgba(255, 255, 255, 0.06);
  --on-accent: #ffffff;
  --on-red: #ffffff;
  --sidebar-bg: rgba(0, 0, 0, 0.8);
  --sidebar-selected-fill: rgba(142, 142, 147, 0.25);
  --glass-regular-bg: rgba(26, 26, 26, 0.7);
  --glass-regular-overlay: rgba(26, 26, 26, 0);
  --glass-control-bg: rgba(118, 118, 128, 0.12);
  --tab-selected-fill: rgba(255, 255, 255, 0.07);
  --segmented-selected-fill: rgba(255, 255, 255, 0.27);
  --textfield-bg: #000000;
  --textfield-outline: rgba(235, 235, 245, 0.3);
  --button-destructive-bg: rgba(255, 66, 69, 0.14);
  --button-destructive-prominent-bg: rgba(255, 66, 69, 0.2);
  --toggle-label-off: #a6a6a6;
  --shadow-glass: 0 8px 48px rgba(0, 0, 0, 0.45), 0 0 0 0.5px #a6a6a6, inset 0 40px 10px -40px rgba(26, 26, 26, 1), inset 0 -40px 10px -40px rgba(26, 26, 26, 1);
  --shadow-glass-control: 0 8px 15px rgba(0, 0, 0, 0.04), 0 0 0 0.5px #e6e6e6;
  --shadow-glass-large: 0 0 40px rgba(0, 0, 0, 0.3), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06);
  --shadow-glass-medium: 0 0 40px rgba(0, 0, 0, 0.25), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06);
  --shadow-glass-small: 0 0 40px rgba(0, 0, 0, 0.2), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06);
  --shadow-glass-primary: 0 0 40px rgba(0, 0, 0, 0.3), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06);
}
[data-theme="light-ic"] {
  --color-blue: #1e6ef4;
  --color-red: #e9152d;
  --color-orange: #c55300;
  --color-yellow: #a16a00;
  --color-green: #008932;
  --color-mint: #008575;
  --color-teal: #008198;
  --color-cyan: #007eae;
  --color-indigo: #564ade;
  --color-purple: #b02fc2;
  --color-pink: #e7124d;
  --color-brown: #956d51;
  --label-primary: #000000;
  --label-secondary: rgba(60, 60, 67, 0.8);
  --label-tertiary: rgba(60, 60, 67, 0.7);
  --label-quaternary: rgba(60, 60, 67, 0.55);
  --bg-primary: #ffffff;
  --bg-secondary: #ebebef;
  --bg-tertiary: #ffffff;
  --bg-primary-elevated: #ffffff;
  --bg-secondary-elevated: #ebebef;
  --bg-tertiary-elevated: #ffffff;
  --bg-grouped-primary: #ebebef;
  --bg-grouped-secondary: #ffffff;
  --bg-grouped-tertiary: #ebebef;
  --bg-grouped-primary-elevated: #ebebef;
  --bg-grouped-secondary-elevated: #ffffff;
  --bg-grouped-tertiary-elevated: #ebebef;
  --fill-primary: rgba(120, 120, 120, 0.28);
  --fill-secondary: rgba(120, 120, 128, 0.24);
  --fill-tertiary: rgba(118, 118, 128, 0.2);
  --fill-quaternary: rgba(116, 116, 128, 0.16);
  --gray: #6c6c70;
  --gray-2: #aeaeb2;
  --gray-3: #c7c7cb;
  --gray-4: #d1d1d5;
  --gray-5: #e5e5e9;
  --gray-6: #f2f2f6;
  --separator: rgba(0, 0, 0, 0.12);
  --separator-opaque: #c6c6c8;
  --separator-vibrant: #e6e6e6;
  --vibrant-label-primary: #1a1a1a;
  --vibrant-label-secondary: #727272;
  --vibrant-label-tertiary: #bfbfbf;
  --vibrant-label-quaternary: #d9d9d9;
  --vibrant-fill-primary: #cccccc;
  --vibrant-fill-secondary: #e0e0e0;
  --vibrant-fill-tertiary: #ededed;
  --overlay-default: rgba(0, 0, 0, 0.2);
  --overlay-activity: rgba(0, 0, 0, 0.2);
  --overlay-alert: rgba(41, 41, 58, 0.23);
  --material-chrome-bg: rgba(255, 255, 255, 0.75);
  --material-thick-bg: rgba(255, 255, 255, 0.84);
  --material-regular-bg: rgba(255, 255, 255, 0.6);
  --material-thin-bg: rgba(255, 255, 255, 0.4);
  --material-ultrathin-bg: rgba(255, 255, 255, 0.03);
  --glass-large-bg: rgba(250, 250, 250, 0.7);
  --glass-medium-bg: rgba(245, 245, 245, 0.6);
  --glass-small-bg: #f7f7f7;
  --glass-small-border: #dddddd;
  --on-accent: #ffffff;
  --on-red: #ffffff;
  --sidebar-bg: rgba(247, 247, 247, 0.95);
  --sidebar-selected-fill: #ffffff;
  --glass-regular-bg: rgba(255, 255, 255, 0.92);
  --glass-regular-overlay: rgba(191, 191, 191, 0.1);
  --glass-control-bg: rgba(116, 116, 128, 0.16);
  --tab-selected-fill: rgba(0, 0, 0, 0.12);
  --segmented-selected-fill: #ffffff;
  --textfield-bg: #ffffff;
  --textfield-outline: rgba(60, 60, 67, 0.29);
  --button-destructive-bg: rgba(255, 56, 60, 0.14);
  --button-destructive-prominent-bg: rgba(255, 56, 60, 0.2);
  --toggle-label-off: #ffffff;
  --shadow-glass: 0 8px 48px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.45);
  --shadow-glass-control: 0 8px 15px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.45);
  --shadow-glass-large: 0 0 40px rgba(0, 0, 0, 0.08);
  --shadow-glass-medium: 0 0 40px rgba(0, 0, 0, 0.06);
  --shadow-glass-small: 0 0 40px rgba(0, 0, 0, 0.04);
  --shadow-glass-primary: 0 0 40px rgba(0, 0, 0, 0.06);
}
[data-theme="dark-ic"] {
  --color-blue: #5cb8ff;
  --color-red: #ff6165;
  --color-orange: #ffa056;
  --color-yellow: #fedf43;
  --color-green: #4ad968;
  --color-mint: #54dfcb;
  --color-teal: #3bddec;
  --color-cyan: #6dd9ff;
  --color-indigo: #a7aaff;
  --color-purple: #ea8dff;
  --color-pink: #ff8ac4;
  --color-brown: #dba679;
  --label-primary: #ffffff;
  --label-secondary: rgba(235, 235, 245, 0.7);
  --label-tertiary: rgba(235, 235, 245, 0.55);
  --label-quaternary: rgba(235, 235, 245, 0.4);
  --bg-primary: #000000;
  --bg-secondary: #242426;
  --bg-tertiary: #363638;
  --bg-primary-elevated: #242426;
  --bg-secondary-elevated: #363638;
  --bg-tertiary-elevated: #3a3a3c;
  --bg-grouped-primary: #000000;
  --bg-grouped-secondary: #242426;
  --bg-grouped-tertiary: #363638;
  --bg-grouped-primary-elevated: #242426;
  --bg-grouped-secondary-elevated: #363638;
  --bg-grouped-tertiary-elevated: #3a3a3c;
  --fill-primary: rgba(120, 120, 128, 0.44);
  --fill-secondary: rgba(120, 120, 128, 0.4);
  --fill-tertiary: rgba(118, 118, 128, 0.32);
  --fill-quaternary: rgba(118, 118, 128, 0.26);
  --gray: #aeaeb2;
  --gray-2: #545456;
  --gray-3: #444446;
  --gray-4: #363638;
  --gray-5: #242426;
  --gray-6: #000000;
  --separator: rgba(255, 255, 255, 0.17);
  --separator-opaque: #38383a;
  --separator-vibrant: #1a1a1a;
  --vibrant-label-primary: #f5f5f5;
  --vibrant-label-secondary: #8a8a8a;
  --vibrant-label-tertiary: #404040;
  --vibrant-label-quaternary: #262626;
  --vibrant-fill-primary: #333333;
  --vibrant-fill-secondary: #1f1f1f;
  --vibrant-fill-tertiary: #121212;
  --overlay-default: rgba(0, 0, 0, 0.48);
  --overlay-activity: rgba(0, 0, 0, 0.29);
  --overlay-alert: rgba(18, 18, 18, 0.56);
  --material-chrome-bg: rgba(0, 0, 0, 0.75);
  --material-thick-bg: rgba(0, 0, 0, 0.84);
  --material-regular-bg: rgba(0, 0, 0, 0.6);
  --material-thin-bg: rgba(0, 0, 0, 0.4);
  --material-ultrathin-bg: rgba(0, 0, 0, 0.03);
  --glass-large-bg: rgba(0, 0, 0, 0.8);
  --glass-medium-bg: rgba(0, 0, 0, 0.6);
  --glass-small-bg: rgba(0, 0, 0, 0.6);
  --glass-small-border: rgba(255, 255, 255, 0.06);
  --on-accent: #000000;
  --on-red: #000000;
  --sidebar-bg: rgba(0, 0, 0, 0.95);
  --sidebar-selected-fill: rgba(142, 142, 147, 0.4);
  --glass-regular-bg: rgba(26, 26, 26, 0.92);
  --glass-regular-overlay: rgba(26, 26, 26, 0);
  --glass-control-bg: rgba(118, 118, 128, 0.24);
  --tab-selected-fill: rgba(255, 255, 255, 0.14);
  --segmented-selected-fill: rgba(255, 255, 255, 0.27);
  --textfield-bg: #000000;
  --textfield-outline: rgba(235, 235, 245, 0.3);
  --button-destructive-bg: rgba(255, 66, 69, 0.14);
  --button-destructive-prominent-bg: rgba(255, 66, 69, 0.2);
  --toggle-label-off: #ffffff;
  --shadow-glass: 0 8px 48px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.55);
  --shadow-glass-control: 0 8px 15px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.55);
  --shadow-glass-large: 0 0 40px rgba(0, 0, 0, 0.3), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06);
  --shadow-glass-medium: 0 0 40px rgba(0, 0, 0, 0.25), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06);
  --shadow-glass-small: 0 0 40px rgba(0, 0, 0, 0.2), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06);
  --shadow-glass-primary: 0 0 40px rgba(0, 0, 0, 0.3), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06);
}
:root {
  --space-0: 0px;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-7: 28px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;
  --content-inset: 16px;
  --inset-xs: 8px;
  --inset-sm: 12px;
  --inset-md: 16px;
  --inset-lg: 20px;
  --inset-xl: 24px;
  --inset-xxl: 32px;
  --radius-none: 0px;
  --radius-xs: 4px;
  --radius-sm: 8px;
  --radius-md: 10px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-xxl: 20px;
  --radius-xxxl: 26px;
  --radius-glass: 34px;
  --radius-sheet-floating-bottom: 58px;
  --radius-menu-item: 20px;
  --radius-icon-tile: 7px;
  --radius-full: 9999px;
  --radius-card: 12px;
  --radius-button: 9999px;
  --radius-alert: 34px;
  --radius-menu: 34px;
  --radius-popover: 38px;
  --radius-notification: 24px;
  --radius-device: 62px;
  --radius-device-ipad: 18px;
  --glass-large-radius: 14px;
  --glass-medium-radius: 12px;
  --glass-clear-radius: 5px;
  --safe-area-top: 59px;
  --safe-area-bottom: 34px;
  --list-row-height: 52px;
  --list-row-height-tall: 68px;
  --toolbar-height: 54px;
  --toolbar-height-bottom: 84px;
  --navbar-height: 54px;
  --navbar-height-large: 125px;
  --tabbar-height: 54px;
  --tabbar-height-total: 95px;
  --tabbar-height-minimized: 88px;
  --separator-height: 0.5px;
  --touch-target-minimum: 44px;
  --button-height-small: 28px;
  --button-height-medium: 34px;
  --button-height-large: 50px;
  --toolbar-item-size: 44px;
  --toolbar-bottom-item-size: 48px;
  --tabbar-item-min-width: 72px;
  --tabbar-platter-height: 62px;
  --alert-width: 300px;
  --alert-button-height: 48px;
  --sheet-grabber-width: 58px;
  --sheet-grabber-height: 4px;
  --sheet-medium-inset: 6px;
  --search-field-height: 44px;
  --list-header-height: 42px;
  --tabbar-search-size: 54px;
  --tabbar-minimized-height: 40px;
  --sidebar-width: 320px;
  --popover-min-width: 200px;
  --popover-max-width: 320px;
  --badge-height: 18px;
  --stepper-height: 32px;
  --stepper-segment-width: 44px;
  --page-dot-size: 8px;
  --page-dot-gap: 8px;
  --device-iphone-width: 402px;
  --device-iphone-height: 874px;
  --device-ipad-width: 1210px;
  --device-ipad-height: 834px;
  --safe-area-top-ipad: 24px;
  --safe-area-bottom-ipad: 20px;
  --dynamic-island-width: 125px;
  --dynamic-island-height: 37px;
  --home-indicator-width: 134px;
  --home-indicator-width-ipad: 320px;
  --home-indicator-height: 5px;
  --progress-track-height: 4px;
  --spinner-small: 14px;
  --spinner-regular: 20px;
  --spinner-large: 35px;
  --glass-blur: 6px;
  --glass-control-blur: 3.6px;
  --glass-clear-blur: 1.6px;
  --sidebar-blur: 40px;
  --blur-chrome: 50px;
  --blur-thick: 100px;
  --blur-regular: 100px;
  --blur-thin: 100px;
  --blur-ultrathin: 100px;
  --glass-large-shadow-blur: 40px;
  --glass-medium-shadow-blur: 40px;
  --glass-small-shadow-blur: 40px;
  --glass-primary-shadow-blur: 40px;
  --glass-clear-shadow-blur: 40px;
  --scroll-edge-soft-blur: 10px;
  --scroll-edge-hard-blur: 60px;
  --scroll-edge-gradient-blur: 60px;
  --duration-instant: 0s;
  --duration-micro: 0.1s;
  --duration-fast: 0.2s;
  --duration-normal: 0.3s;
  --duration-slow: 0.4s;
  --duration-xslow: 0.5s;
  --duration-tab-transition: 0.3s;
  --duration-sheet-present: 0.5s;
  --duration-sheet-dismiss: 0.3s;
  --duration-alert-present: 0.2s;
  --duration-alert-dismiss: 0.15s;
  --duration-context-menu-open: 0.25s;
  --duration-context-menu-close: 0.15s;
  --duration-notification-slide: 0.4s;
  --duration-liquid-glass-morph: 0.35s;
  --duration-liquid-glass-tab-indicator: 0.45s;
  --duration-page-transition: 0.35s;
  --duration-list-row-swipe: 0.2s;
  --duration-keyboard-slide: 0.25s;
  --easing-linear: linear;
  --easing-ease-in: cubic-bezier(0.42, 0, 1, 1);
  --easing-ease-out: cubic-bezier(0, 0, 0.58, 1);
  --easing-ease-in-out: cubic-bezier(0.42, 0, 0.58, 1);
  --easing-apple-default: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --easing-apple-ease-in: cubic-bezier(0.42, 0, 1, 1);
  --easing-apple-ease-out: cubic-bezier(0, 0, 0.6, 1);
  --easing-spring-snappy: cubic-bezier(0.34, 1.56, 0.64, 1);
  --easing-spring-bouncy: cubic-bezier(0.34, 1.4, 0.64, 1);
  --easing-spring-gentle: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --easing-spring-stiff: cubic-bezier(0.5, 0, 0.75, 0);
  --font-sans: "SF Pro", -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --text-text-large-title: 400 34px/41px var(--font-sans);
  --text-text-title1: 400 28px/34px var(--font-sans);
  --text-text-title2: 400 22px/28px var(--font-sans);
  --text-text-title3: 400 20px/25px var(--font-sans);
  --text-text-headline: 600 17px/22px var(--font-sans);
  --text-text-body: 400 17px/22px var(--font-sans);
  --text-text-callout: 400 16px/21px var(--font-sans);
  --text-text-subheadline: 400 15px/20px var(--font-sans);
  --text-text-footnote: 400 13px/18px var(--font-sans);
  --text-text-caption1: 400 12px/16px var(--font-sans);
  --text-text-caption2: 400 11px/13px var(--font-sans);
  --text-text-bar-item: 500 17px/20px var(--font-sans);
  --text-text-segment-label: 500 15px/20px var(--font-sans);
  --text-text-tab-label: 600 10px/12px var(--font-sans);
}
.text-large-title {
  font-family: var(--font-sans);
  font-size: 34px;
  line-height: 41px;
  font-weight: 400;
  letter-spacing: 0.4px;
}
.text-title1 {
  font-family: var(--font-sans);
  font-size: 28px;
  line-height: 34px;
  font-weight: 400;
  letter-spacing: 0.38px;
}
.text-title2 {
  font-family: var(--font-sans);
  font-size: 22px;
  line-height: 28px;
  font-weight: 400;
  letter-spacing: -0.26px;
}
.text-title3 {
  font-family: var(--font-sans);
  font-size: 20px;
  line-height: 25px;
  font-weight: 400;
  letter-spacing: -0.45px;
}
.text-headline {
  font-family: var(--font-sans);
  font-size: 17px;
  line-height: 22px;
  font-weight: 600;
  letter-spacing: -0.43px;
}
.text-body {
  font-family: var(--font-sans);
  font-size: 17px;
  line-height: 22px;
  font-weight: 400;
  letter-spacing: -0.43px;
}
.text-callout {
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 21px;
  font-weight: 400;
  letter-spacing: -0.31px;
}
.text-subheadline {
  font-family: var(--font-sans);
  font-size: 15px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.23px;
}
.text-footnote {
  font-family: var(--font-sans);
  font-size: 13px;
  line-height: 18px;
  font-weight: 400;
  letter-spacing: -0.08px;
}
.text-caption1 {
  font-family: var(--font-sans);
  font-size: 12px;
  line-height: 16px;
  font-weight: 400;
  letter-spacing: 0px;
}
.text-caption2 {
  font-family: var(--font-sans);
  font-size: 11px;
  line-height: 13px;
  font-weight: 400;
  letter-spacing: 0.06px;
}
.text-bar-item {
  font-family: var(--font-sans);
  font-size: 17px;
  line-height: 20px;
  font-weight: 500;
  letter-spacing: 0px;
}
.text-segment-label {
  font-family: var(--font-sans);
  font-size: 15px;
  line-height: 20px;
  font-weight: 500;
  letter-spacing: 0px;
}
.text-tab-label {
  font-family: var(--font-sans);
  font-size: 10px;
  line-height: 12px;
  font-weight: 600;
  letter-spacing: 0px;
}
```

## Appendix B — Foundation CSS

The first part of `components/bundle.css`: what tokens cannot hold — the type-scale variables the components read, the `emphasized` / `italic` / `text-loose` modifiers, label-color utilities, scroll-edge masks, the Liquid Glass classes (`.glass`, `.glass-control`, `.glass-prominent`, `.glass-clear`, with reduced-transparency fallbacks) and the legacy materials. Load it after `tokens.css`. The component rules that follow it are in the full `bundle.css` in the kit.

```css
/* iOS 27 — components/bundle.css
   Loaded after tokens.css (generated from tokens.json). Every colour, shadow,
   spacing, radius, layout, blur, duration and easing value comes from tokens.css;
   this file keeps only what tokens.json cannot hold: the type-scale variables the
   components read, the type modifiers, the material/glass classes, the iOS 27
   glass layer (rgb channels x the transparency slider) and the component rules.
   Source: @ios27_design_system/react (MIT), seunghan91/ios27-design-system. */


:root {
  /* the components read these; the type styles in tokens.json are the source of the .text-* classes */
  --font-family: var(--font-sans, "SF Pro", -apple-system, BlinkMacSystemFont, system-ui, sans-serif);

  /* Type Scale — Size */
  --text-large-title: 34px;
  --text-title1: 28px;
  --text-title2: 22px;
  --text-title3: 20px;
  --text-headline: 17px;
  --text-body: 17px;
  --text-callout: 16px;
  --text-subheadline: 15px;
  --text-footnote: 13px;
  --text-caption1: 12px;
  --text-caption2: 11px;

  /* Type Scale — Line Height */
  --lh-large-title: 41px;
  --lh-title1: 34px;
  --lh-title2: 28px;
  --lh-title3: 25px;
  --lh-headline: 22px;
  --lh-body: 22px;
  --lh-callout: 21px;
  --lh-subheadline: 20px;
  --lh-footnote: 18px;
  --lh-caption1: 16px;
  --lh-caption2: 13px;

  /* Type Scale — Loose Line Height (+2px for multiline) */
  --lh-large-title-loose: 43px;
  --lh-title1-loose: 36px;
  --lh-title2-loose: 30px;
  --lh-title3-loose: 27px;
  --lh-headline-loose: 24px;
  --lh-body-loose: 24px;
  --lh-callout-loose: 23px;

  /* Type Scale — Letter Spacing */
  --ls-large-title: 0.4px;
  --ls-title1: 0.38px;
  --ls-title2: -0.26px;
  --ls-title3: -0.45px;
  --ls-headline: -0.43px;
  --ls-body: -0.43px;
  --ls-callout: -0.31px;
  --ls-subheadline: -0.23px;
  --ls-footnote: -0.08px;
  --ls-caption1: 0px;
  --ls-caption2: 0.06px;

  /* Type Scale — Font Weight */
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;
}


/* --------------------------------------------------------------------------
   Emphasized Modifier
   Applies the emphasized (bold/semibold) weight for each style.
   Usage: <p class="text-body emphasized">
   -------------------------------------------------------------------------- */

.text-large-title.emphasized {
  font-weight: var(--weight-bold);
}

.text-title1.emphasized {
  font-weight: var(--weight-bold);
}

.text-title2.emphasized {
  font-weight: var(--weight-bold);
}

.text-title3.emphasized {
  font-weight: var(--weight-semibold);
}

/* Headline is already semibold; emphasized has no additional effect */
.text-headline.emphasized {
  font-weight: var(--weight-semibold);
}

.text-body.emphasized {
  font-weight: var(--weight-semibold);
}

.text-callout.emphasized {
  font-weight: var(--weight-semibold);
}

.text-subheadline.emphasized {
  font-weight: var(--weight-semibold);
}

.text-footnote.emphasized {
  font-weight: var(--weight-semibold);
}

.text-caption1.emphasized {
  font-weight: var(--weight-semibold);
}

.text-caption2.emphasized {
  font-weight: var(--weight-semibold);
}


/* --------------------------------------------------------------------------
   Italic Modifier
   Usage: <p class="text-body italic">
   -------------------------------------------------------------------------- */

.text-large-title.italic,
.text-title1.italic,
.text-title2.italic,
.text-title3.italic,
.text-headline.italic,
.text-body.italic,
.text-callout.italic,
.text-subheadline.italic,
.text-footnote.italic,
.text-caption1.italic,
.text-caption2.italic {
  font-style: italic;
}


/* --------------------------------------------------------------------------
   Emphasized + Italic (compound modifier)
   Usage: <p class="text-body emphasized italic">
   -------------------------------------------------------------------------- */

.text-large-title.emphasized.italic {
  font-weight: var(--weight-bold);
  font-style: italic;
}

.text-title1.emphasized.italic {
  font-weight: var(--weight-bold);
  font-style: italic;
}

.text-title2.emphasized.italic {
  font-weight: var(--weight-bold);
  font-style: italic;
}

.text-title3.emphasized.italic {
  font-weight: var(--weight-semibold);
  font-style: italic;
}

.text-headline.emphasized.italic {
  font-weight: var(--weight-semibold);
  font-style: italic;
}

.text-body.emphasized.italic {
  font-weight: var(--weight-semibold);
  font-style: italic;
}

.text-callout.emphasized.italic {
  font-weight: var(--weight-semibold);
  font-style: italic;
}

.text-subheadline.emphasized.italic {
  font-weight: var(--weight-semibold);
  font-style: italic;
}

.text-footnote.emphasized.italic {
  font-weight: var(--weight-semibold);
  font-style: italic;
}

.text-caption1.emphasized.italic {
  font-weight: var(--weight-semibold);
  font-style: italic;
}

.text-caption2.emphasized.italic {
  font-weight: var(--weight-semibold);
  font-style: italic;
}


/* --------------------------------------------------------------------------
   Loose Leading Modifier
   Adds +2px line-height for multiline text blocks.
   Only applicable to Large Title through Callout (7 styles).
   Usage: <p class="text-body text-loose">
   -------------------------------------------------------------------------- */

.text-large-title.text-loose {
  line-height: var(--lh-large-title-loose);
}

.text-title1.text-loose {
  line-height: var(--lh-title1-loose);
}

.text-title2.text-loose {
  line-height: var(--lh-title2-loose);
}

.text-title3.text-loose {
  line-height: var(--lh-title3-loose);
}

.text-headline.text-loose {
  line-height: var(--lh-headline-loose);
}

.text-body.text-loose {
  line-height: var(--lh-body-loose);
}

.text-callout.text-loose {
  line-height: var(--lh-callout-loose);
}


/* --------------------------------------------------------------------------
   Semantic Color Utilities
   Apply label colors to text.
   -------------------------------------------------------------------------- */

.text-primary {
  color: var(--label-primary);
}

.text-secondary {
  color: var(--label-secondary);
}

.text-tertiary {
  color: var(--label-tertiary);
}

.text-quaternary {
  color: var(--label-quaternary);
}


/* Background materials (frosted blur) */
.material-chrome {
  background-color: var(--material-chrome-bg);
  backdrop-filter: blur(var(--blur-chrome));
  -webkit-backdrop-filter: blur(var(--blur-chrome));
}
.material-thick {
  background-color: var(--material-thick-bg);
  backdrop-filter: blur(var(--blur-thick));
  -webkit-backdrop-filter: blur(var(--blur-thick));
}
.material-regular {
  background-color: var(--material-regular-bg);
  backdrop-filter: blur(var(--blur-regular));
  -webkit-backdrop-filter: blur(var(--blur-regular));
}
.material-thin {
  background-color: var(--material-thin-bg);
  backdrop-filter: blur(var(--blur-thin));
  -webkit-backdrop-filter: blur(var(--blur-thin));
}
.material-ultrathin {
  background-color: var(--material-ultrathin-bg);
  backdrop-filter: blur(var(--blur-ultrathin));
  -webkit-backdrop-filter: blur(var(--blur-ultrathin));
}

/* Liquid Glass — legacy component layer (Toolbar and TabBar use -large) */
.liquid-glass-large {
  background-color: var(--glass-large-bg);
  border-radius: var(--glass-large-radius);
  box-shadow: var(--shadow-glass-large);
  backdrop-filter: blur(var(--glass-large-shadow-blur));
  -webkit-backdrop-filter: blur(var(--glass-large-shadow-blur));
}
.liquid-glass-medium {
  background-color: var(--glass-medium-bg);
  border-radius: var(--glass-medium-radius);
  box-shadow: var(--shadow-glass-medium);
  backdrop-filter: blur(var(--glass-medium-shadow-blur));
  -webkit-backdrop-filter: blur(var(--glass-medium-shadow-blur));
}
.liquid-glass-small {
  background-color: var(--glass-small-bg);
  border: 0.5px solid var(--glass-small-border);
  border-radius: 8px;
  box-shadow: var(--shadow-glass-small);
  backdrop-filter: blur(var(--glass-small-shadow-blur));
  -webkit-backdrop-filter: blur(var(--glass-small-shadow-blur));
}
.liquid-glass-primary {
  background-color: var(--glass-primary-bg);
  border-radius: 8px;
  box-shadow: var(--shadow-glass-primary);
  color: var(--glass-primary-icon-color);
  backdrop-filter: blur(var(--glass-primary-shadow-blur));
  -webkit-backdrop-filter: blur(var(--glass-primary-shadow-blur));
}
.liquid-glass-clear {
  background-color: var(--glass-clear-bg);
  border-radius: var(--glass-clear-radius);
  box-shadow: var(--shadow-glass-clear);
  backdrop-filter: blur(var(--glass-clear-shadow-blur));
  -webkit-backdrop-filter: blur(var(--glass-clear-shadow-blur));
}


/* --------------------------------------------------------------------------
   Scroll Edge Effects
   Apply to scroll containers. The gradient masks content at scroll edges.
   -------------------------------------------------------------------------- */

/* Soft: gradient + blur fade */

.scroll-edge-soft-top {
  mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    black var(--scroll-edge-soft-blur),
    black 100%
  );
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    black var(--scroll-edge-soft-blur),
    black 100%
  );
}

.scroll-edge-soft-bottom {
  mask-image: linear-gradient(
    to top,
    transparent 0%,
    black var(--scroll-edge-soft-blur),
    black 100%
  );
  -webkit-mask-image: linear-gradient(
    to top,
    transparent 0%,
    black var(--scroll-edge-soft-blur),
    black 100%
  );
}

.scroll-edge-soft-leading {
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black var(--scroll-edge-soft-blur),
    black 100%
  );
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    black var(--scroll-edge-soft-blur),
    black 100%
  );
}

.scroll-edge-soft-trailing {
  mask-image: linear-gradient(
    to left,
    transparent 0%,
    black var(--scroll-edge-soft-blur),
    black 100%
  );
  -webkit-mask-image: linear-gradient(
    to left,
    transparent 0%,
    black var(--scroll-edge-soft-blur),
    black 100%
  );
}

/* Hard: solid + blur boundary */

.scroll-edge-hard-top {
  mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    black 1px,
    black 100%
  );
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    black 1px,
    black 100%
  );
  backdrop-filter: blur(var(--scroll-edge-hard-blur));
  -webkit-backdrop-filter: blur(var(--scroll-edge-hard-blur));
}

.scroll-edge-hard-bottom {
  mask-image: linear-gradient(
    to top,
    transparent 0%,
    black 1px,
    black 100%
  );
  -webkit-mask-image: linear-gradient(
    to top,
    transparent 0%,
    black 1px,
    black 100%
  );
  backdrop-filter: blur(var(--scroll-edge-hard-blur));
  -webkit-backdrop-filter: blur(var(--scroll-edge-hard-blur));
}

.scroll-edge-hard-leading {
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 1px,
    black 100%
  );
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 1px,
    black 100%
  );
  backdrop-filter: blur(var(--scroll-edge-hard-blur));
  -webkit-backdrop-filter: blur(var(--scroll-edge-hard-blur));
}

.scroll-edge-hard-trailing {
  mask-image: linear-gradient(
    to left,
    transparent 0%,
    black 1px,
    black 100%
  );
  -webkit-mask-image: linear-gradient(
    to left,
    transparent 0%,
    black 1px,
    black 100%
  );
  backdrop-filter: blur(var(--scroll-edge-hard-blur));
  -webkit-backdrop-filter: blur(var(--scroll-edge-hard-blur));
}


/* --------------------------------------------------------------------------
   Combined Scroll Edge (top + bottom)
   Common case: vertical scroll container with both edges fading.
   -------------------------------------------------------------------------- */

.scroll-edge-soft-vertical {
  mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    black var(--scroll-edge-soft-blur),
    black calc(100% - var(--scroll-edge-soft-blur)),
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    black var(--scroll-edge-soft-blur),
    black calc(100% - var(--scroll-edge-soft-blur)),
    transparent 100%
  );
}

.scroll-edge-soft-horizontal {
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black var(--scroll-edge-soft-blur),
    black calc(100% - var(--scroll-edge-soft-blur)),
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    black var(--scroll-edge-soft-blur),
    black calc(100% - var(--scroll-edge-soft-blur)),
    transparent 100%
  );
}


/* --------------------------------------------------------------------------
   iOS 27 Liquid Glass — the functional layer. Bars, the tab bar, menus,
   alerts, medium sheets and floating controls; never content (HIG: Materials).
   Fills, rims, shadows and blurs are tokens, so every theme resolves itself.
   -------------------------------------------------------------------------- */

.glass {
  background-color: var(--glass-regular-bg);
  background-image: linear-gradient(var(--glass-regular-overlay), var(--glass-regular-overlay));
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(1.8);
  backdrop-filter: blur(var(--glass-blur)) saturate(1.8);
  box-shadow: var(--shadow-glass);
}

.glass-control {
  background-color: var(--glass-control-bg);
  -webkit-backdrop-filter: blur(var(--glass-control-blur)) saturate(1.8);
  backdrop-filter: blur(var(--glass-control-blur)) saturate(1.8);
  box-shadow: var(--shadow-glass-control);
  border-radius: var(--radius-full);
}

/* Stained glass: colour on the background, never on the label (HIG: Color) */
.glass-prominent {
  background-color: var(--color-blue);
  color: var(--on-accent);
  box-shadow: var(--shadow-glass-control);
  border-radius: var(--radius-full);
}

/* Clear: only over photos and video; dim bright media 35% beneath it */
.glass-clear {
  background-color: var(--glass-clear-bg);
  -webkit-backdrop-filter: blur(var(--glass-clear-blur)) saturate(1.8);
  backdrop-filter: blur(var(--glass-clear-blur)) saturate(1.8);
  box-shadow: var(--shadow-glass-clear);
}

@media (prefers-reduced-transparency: reduce) {
  .glass,
  .glass-control,
  .glass-clear {
    background-color: var(--bg-secondary-elevated);
    background-image: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}


/* >>> ios27-glass-layer (generated — do not edit below) >>> */
/* Measured from Apple's official iOS 27 UI Kit (Figma community file
   1651309003795292092, kit 27.0.2). Generated by
   @ios27_design_system/tokens — edit tokens/src/materials.json, then run
   `node scripts/sync-glass-layer.mjs`. Canonical prefix: --ios27-*.
   Rules above this block keep the legacy iOS 26 names. */

/* iOS 27 Design Tokens — Materials (Liquid Glass) */
/* Generated from tokens/materials.json — measured from Apple's iOS 27 UI Kit 27.0.2 */

/* iOS 27 transparency slider — 0 = fully tinted, 1 = ultra clear */
:root {
  --ios27-glass-transparency: 0.5;
}

.ios27-glass-fully-tinted { --ios27-glass-transparency: 0; }
.ios27-glass-tinted { --ios27-glass-transparency: 0.25; }
.ios27-glass-default { --ios27-glass-transparency: 0.5; }
.ios27-glass-clear { --ios27-glass-transparency: 0.75; }
.ios27-glass-ultra-clear { --ios27-glass-transparency: 1; }

@media (prefers-reduced-transparency: reduce) {
  :root,
  .ios27-glass-fully-tinted,
  .ios27-glass-tinted,
  .ios27-glass-default,
  .ios27-glass-clear,
  .ios27-glass-ultra-clear {
    --ios27-glass-transparency: 0;
  }
}

:root {
  --ios27-glass-rim: rgba(219, 219, 219, 1);
  --ios27-glass-rim-sm: rgba(235, 235, 235, 1);
  --ios27-glass-rim-spread: 0.5px;
  --ios27-glass-inner: rgba(40, 40, 40, 1);
  --ios27-glass-la-rgb: 255, 255, 255;
  --ios27-glass-la-alpha: 0.7;
  --ios27-glass-la-overlay: rgba(191, 191, 191, 0.1);
  --ios27-glass-la-shadow: 0 8px 48px rgba(0, 0, 0, 0.25);
  --ios27-glass-me-rgb: 255, 255, 255;
  --ios27-glass-me-alpha: 0.7;
  --ios27-glass-me-overlay: rgba(191, 191, 191, 0.1);
  --ios27-glass-me-shadow: 0 8px 48px rgba(0, 0, 0, 0.25);
  --ios27-glass-sm-rgb: 116, 116, 128;
  --ios27-glass-sm-alpha: 0.08;
  --ios27-glass-sm-overlay: transparent;
  --ios27-glass-sm-shadow: 0 8px 15px rgba(0, 0, 0, 0.02);
  --ios27-glass-clear-base: rgba(16, 16, 16, 1);
  --ios27-glass-clear-overlay: rgba(255, 255, 255, 0.04);
  --ios27-toolbar-rgb: 255, 255, 255;
  --ios27-toolbar-alpha: 0.85;
  --ios27-toolbar-edge: rgba(0, 0, 0, 0.05);
  --ios27-sidebar-rgb: 247, 247, 247;
  --ios27-sidebar-alpha: 0.8;
  --ios27-material-chrome-rgb: 255, 255, 255;
  --ios27-material-chrome-alpha: 0.75;
  --ios27-material-thick-rgb: 255, 255, 255;
  --ios27-material-thick-alpha: 0.84;
  --ios27-material-thick-overlay: rgba(255, 255, 255, 0.34);
  --ios27-material-regular-rgb: 255, 255, 255;
  --ios27-material-regular-alpha: 0.6;
  --ios27-material-regular-overlay: rgba(255, 255, 255, 0.25);
  --ios27-material-thin-rgb: 255, 255, 255;
  --ios27-material-thin-alpha: 0.4;
  --ios27-material-thin-overlay: rgba(255, 255, 255, 0.05);
  --ios27-material-ultrathin-rgb: 255, 255, 255;
  --ios27-material-ultrathin-alpha: 0.07;
  --ios27-material-ultrathin-overlay: rgba(255, 255, 255, 0.03);
  --ios27-scroll-hard-rgb: 255, 255, 255;
  --ios27-scroll-hard-alpha: 0.85;
  --ios27-scroll-hard-border: rgba(0, 0, 0, 0.05);
}

:root[data-theme="dark"],
:root[data-theme="dark-ic"] {
  --ios27-glass-rim: rgba(166, 166, 166, 1);
  --ios27-glass-rim-sm: rgba(230, 230, 230, 1);
  --ios27-glass-inner: rgba(26, 26, 26, 1);
  --ios27-glass-la-rgb: 26, 26, 26;
  --ios27-glass-la-alpha: 0.7;
  --ios27-glass-la-overlay: transparent;
  --ios27-glass-la-shadow: 0 8px 48px rgba(0, 0, 0, 0.45);
  --ios27-glass-me-rgb: 26, 26, 26;
  --ios27-glass-me-alpha: 0.7;
  --ios27-glass-me-overlay: transparent;
  --ios27-glass-me-shadow: 0 8px 48px rgba(0, 0, 0, 0.45);
  --ios27-glass-sm-rgb: 118, 118, 128;
  --ios27-glass-sm-alpha: 0.12;
  --ios27-glass-sm-overlay: transparent;
  --ios27-glass-sm-shadow: 0 8px 15px rgba(0, 0, 0, 0.04);
  --ios27-toolbar-rgb: 0, 0, 0;
  --ios27-toolbar-alpha: 0.55;
  --ios27-toolbar-edge: rgba(0, 0, 0, 0.1);
  --ios27-sidebar-rgb: 0, 0, 0;
  --ios27-sidebar-alpha: 0.8;
  --ios27-material-chrome-rgb: 28, 28, 28;
  --ios27-material-chrome-alpha: 0.9;
  --ios27-material-thick-rgb: 0, 0, 0;
  --ios27-material-thick-alpha: 0.6;
  --ios27-material-thick-overlay: transparent;
  --ios27-material-regular-rgb: 0, 0, 0;
  --ios27-material-regular-alpha: 0.41;
  --ios27-material-regular-overlay: transparent;
  --ios27-material-thin-rgb: 0, 0, 0;
  --ios27-material-thin-alpha: 0.26;
  --ios27-material-thin-overlay: transparent;
  --ios27-material-ultrathin-rgb: 0, 0, 0;
  --ios27-material-ultrathin-alpha: 0.02;
  --ios27-material-ultrathin-overlay: transparent;
  --ios27-scroll-hard-rgb: 0, 0, 0;
  --ios27-scroll-hard-alpha: 0.55;
  --ios27-scroll-hard-border: rgba(0, 0, 0, 0.1);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]):not([data-theme="light-ic"]) {
    --ios27-glass-rim: rgba(166, 166, 166, 1);
    --ios27-glass-rim-sm: rgba(230, 230, 230, 1);
    --ios27-glass-inner: rgba(26, 26, 26, 1);
    --ios27-glass-la-rgb: 26, 26, 26;
    --ios27-glass-la-alpha: 0.7;
    --ios27-glass-la-overlay: transparent;
    --ios27-glass-la-shadow: 0 8px 48px rgba(0, 0, 0, 0.45);
    --ios27-glass-me-rgb: 26, 26, 26;
    --ios27-glass-me-alpha: 0.7;
    --ios27-glass-me-overlay: transparent;
    --ios27-glass-me-shadow: 0 8px 48px rgba(0, 0, 0, 0.45);
    --ios27-glass-sm-rgb: 118, 118, 128;
    --ios27-glass-sm-alpha: 0.12;
    --ios27-glass-sm-overlay: transparent;
    --ios27-glass-sm-shadow: 0 8px 15px rgba(0, 0, 0, 0.04);
    --ios27-toolbar-rgb: 0, 0, 0;
    --ios27-toolbar-alpha: 0.55;
    --ios27-toolbar-edge: rgba(0, 0, 0, 0.1);
    --ios27-sidebar-rgb: 0, 0, 0;
    --ios27-sidebar-alpha: 0.8;
    --ios27-material-chrome-rgb: 28, 28, 28;
    --ios27-material-chrome-alpha: 0.9;
    --ios27-material-thick-rgb: 0, 0, 0;
    --ios27-material-thick-alpha: 0.6;
    --ios27-material-thick-overlay: transparent;
    --ios27-material-regular-rgb: 0, 0, 0;
    --ios27-material-regular-alpha: 0.41;
    --ios27-material-regular-overlay: transparent;
    --ios27-material-thin-rgb: 0, 0, 0;
    --ios27-material-thin-alpha: 0.26;
    --ios27-material-thin-overlay: transparent;
    --ios27-material-ultrathin-rgb: 0, 0, 0;
    --ios27-material-ultrathin-alpha: 0.02;
    --ios27-material-ultrathin-overlay: transparent;
    --ios27-scroll-hard-rgb: 0, 0, 0;
    --ios27-scroll-hard-alpha: 0.55;
    --ios27-scroll-hard-border: rgba(0, 0, 0, 0.1);
  }
}

.ios27-liquid-glass-la {
  backdrop-filter: blur(calc(6px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5)))) saturate(1.8);
  -webkit-backdrop-filter: blur(calc(6px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5)))) saturate(1.8);
  background-color: rgba(var(--ios27-glass-la-rgb), calc(var(--ios27-glass-la-alpha) * calc(1.6 + -1.1 * var(--ios27-glass-transparency, 0.5))));
  background-image: linear-gradient(var(--ios27-glass-la-overlay), var(--ios27-glass-la-overlay));
  border-radius: 34px;
  box-shadow:
    var(--ios27-glass-la-shadow),
    0 0 0 var(--ios27-glass-rim-spread, 0.5px) var(--ios27-glass-rim),
    inset 0 40px 10px -40px var(--ios27-glass-inner),
    inset 0 -40px 10px -40px var(--ios27-glass-inner);
}

.ios27-liquid-glass-me {
  backdrop-filter: blur(calc(6px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5)))) saturate(1.8);
  -webkit-backdrop-filter: blur(calc(6px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5)))) saturate(1.8);
  background-color: rgba(var(--ios27-glass-me-rgb), calc(var(--ios27-glass-me-alpha) * calc(1.6 + -1.1 * var(--ios27-glass-transparency, 0.5))));
  background-image: linear-gradient(var(--ios27-glass-me-overlay), var(--ios27-glass-me-overlay));
  border-radius: 34px;
  box-shadow:
    var(--ios27-glass-me-shadow),
    0 0 0 var(--ios27-glass-rim-spread, 0.5px) var(--ios27-glass-rim),
    inset 0 40px 10px -40px var(--ios27-glass-inner),
    inset 0 -40px 10px -40px var(--ios27-glass-inner);
}

.ios27-liquid-glass-sm {
  backdrop-filter: blur(calc(3.6px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5)))) saturate(1.8);
  -webkit-backdrop-filter: blur(calc(3.6px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5)))) saturate(1.8);
  background-color: rgba(var(--ios27-glass-sm-rgb), calc(var(--ios27-glass-sm-alpha) * calc(1.6 + -1.1 * var(--ios27-glass-transparency, 0.5))));
  background-image: linear-gradient(var(--ios27-glass-sm-overlay), var(--ios27-glass-sm-overlay));
  border-radius: 100px;
  box-shadow:
    var(--ios27-glass-sm-shadow),
    0 0 0 var(--ios27-glass-rim-spread, 0.5px) var(--ios27-glass-rim-sm),
    inset 0 40px 10px -40px var(--ios27-glass-inner),
    inset 0 -40px 10px -40px var(--ios27-glass-inner);
}

/* Active + Prominent small glass — white backing plus a LINEAR_BURN tint */
.ios27-liquid-glass-sm.ios27-glass-prominent {
  border-radius: 1000px;
  background-color: rgba(255, 255, 255, 0.94);
  background-image: linear-gradient(rgba(0, 136, 255, 1), rgba(0, 136, 255, 1));
  background-blend-mode: color-burn;
  --_kitBlendMode: LINEAR_BURN;
}

.ios27-liquid-glass-clear {
  backdrop-filter: blur(calc(1.6px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5)))) saturate(1.8);
  -webkit-backdrop-filter: blur(calc(1.6px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5)))) saturate(1.8);
  background-color: var(--ios27-glass-clear-overlay);
  border-radius: 23px;
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.02);
}

.ios27-material-chrome {
  backdrop-filter: blur(calc(50px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  -webkit-backdrop-filter: blur(calc(50px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  background-color: rgba(var(--ios27-material-chrome-rgb), calc(var(--ios27-material-chrome-alpha) * calc(1.6 + -1.1 * var(--ios27-glass-transparency, 0.5))));
}

.ios27-material-thick {
  backdrop-filter: blur(calc(100px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  -webkit-backdrop-filter: blur(calc(100px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  background-color: rgba(var(--ios27-material-thick-rgb), calc(var(--ios27-material-thick-alpha) * calc(1.6 + -1.1 * var(--ios27-glass-transparency, 0.5))));
  background-image: linear-gradient(var(--ios27-material-thick-overlay), var(--ios27-material-thick-overlay));
}

.ios27-material-regular {
  backdrop-filter: blur(calc(100px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  -webkit-backdrop-filter: blur(calc(100px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  background-color: rgba(var(--ios27-material-regular-rgb), calc(var(--ios27-material-regular-alpha) * calc(1.6 + -1.1 * var(--ios27-glass-transparency, 0.5))));
  background-image: linear-gradient(var(--ios27-material-regular-overlay), var(--ios27-material-regular-overlay));
}

.ios27-material-thin {
  backdrop-filter: blur(calc(100px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  -webkit-backdrop-filter: blur(calc(100px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  background-color: rgba(var(--ios27-material-thin-rgb), calc(var(--ios27-material-thin-alpha) * calc(1.6 + -1.1 * var(--ios27-glass-transparency, 0.5))));
  background-image: linear-gradient(var(--ios27-material-thin-overlay), var(--ios27-material-thin-overlay));
}

.ios27-material-ultrathin {
  backdrop-filter: blur(calc(100px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  -webkit-backdrop-filter: blur(calc(100px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  background-color: rgba(var(--ios27-material-ultrathin-rgb), calc(var(--ios27-material-ultrathin-alpha) * calc(1.6 + -1.1 * var(--ios27-glass-transparency, 0.5))));
  background-image: linear-gradient(var(--ios27-material-ultrathin-overlay), var(--ios27-material-ultrathin-overlay));
}

/* Scroll edge effects — measured from the kit */
.ios27-scroll-edge-soft {
  backdrop-filter: blur(calc(10px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  -webkit-backdrop-filter: blur(calc(10px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
}

.ios27-scroll-edge-soft::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.9;
  backdrop-filter: blur(calc(100px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  -webkit-backdrop-filter: blur(calc(100px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent);
  mask-image: linear-gradient(to bottom, #000, transparent);
}

.ios27-scroll-edge-hard {
  backdrop-filter: blur(calc(6px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  -webkit-backdrop-filter: blur(calc(6px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  background: rgba(var(--ios27-scroll-hard-rgb), calc(var(--ios27-scroll-hard-alpha) * calc(1.6 + -1.1 * var(--ios27-glass-transparency, 0.5))));
  border-bottom: 1px solid var(--ios27-scroll-hard-border);
}

/* iOS 27 uniform toolbar — applied once content scrolls under the top bar */
.ios27-toolbar-uniform {
  backdrop-filter: blur(calc(6px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  -webkit-backdrop-filter: blur(calc(6px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  background: rgba(var(--ios27-toolbar-rgb), calc(var(--ios27-toolbar-alpha) * calc(1.6 + -1.1 * var(--ios27-glass-transparency, 0.5))));
  border-bottom: 1px solid var(--ios27-toolbar-edge);
  transition: background 0.25s cubic-bezier(0.4, 0.0, 0.2, 1.0),
              backdrop-filter 0.25s cubic-bezier(0.4, 0.0, 0.2, 1.0);
}

/* iOS 27 sidebar — edge to edge, tinted symbols */
.ios27-sidebar {
  backdrop-filter: blur(calc(40px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  -webkit-backdrop-filter: blur(calc(40px * calc(0.5 + 0.8 * var(--ios27-glass-transparency, 0.5))));
  background: rgba(var(--ios27-sidebar-rgb), calc(var(--ios27-sidebar-alpha) * calc(1.6 + -1.1 * var(--ios27-glass-transparency, 0.5))));
  padding-inline: 0;
  border-radius: 0;
}

/* <<< ios27-glass-layer <<< */


/* Component boxes are border-box: the kit's metrics are outer sizes
   (a 52px list row, 28/36/50px buttons, a 54px tab item, a 36px field). */
[class^="ios27-"],
[class*=" ios27-"] {
  box-sizing: border-box;
}
```
