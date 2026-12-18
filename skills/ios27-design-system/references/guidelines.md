# Guidelines

The brand book: principles, Liquid Glass, color, typography, layout, controls, bars, overlays, writing, motion, accessibility and iconography. Token names refer to `references/tokens.md`.

Apple's iOS 27 design language: Liquid Glass as a functional layer floating over content, the system colors with their Increase Contrast variants, the SF type ramp, iOS 27's capsule-shaped controls and chrome metrics, twenty-seven React components built to them, and the motion rules that make an interface feel physical. The rules below follow Apple's Human Interface Guidelines; values come from Apple's iOS 27 UI Kit. Build with the semantic tokens and let the theme resolve them; never hard-code a hex value, a blur or a radius.

## Principles

Every decision below serves one of these. Reason with their names.

- **Purpose.** Decide what not to build. Every element spends a person's attention; spend it only where it pays.
- **Agency.** Keep people in control. Prefer undo to confirmation; reserve an Alert for destructive actions that can't be undone.
- **Responsibility.** Act in the person's interest: ask for data at the moment it is needed, and only what is needed; preview before committing anything consequential.
- **Familiarity.** Things that look the same behave the same and live in the same place. Break a platform convention only when you can show the new one is better.
- **Flexibility.** Design for every size, input and ability — touch on iPhone, pointer and keyboard on iPad and the web, large text, reduced motion, increased contrast.
- **Simplicity, not minimalism.** Show the common path first and advanced options one level deeper. Hierarchy (order, spacing, contrast) makes the most important thing the most obvious.
- **Craft.** Every spacing, timing and alignment value is a token you can defend. Jitter, misaligned icons and layouts that break are read as carelessness.
- **Delight** is the result of the other seven, never confetti added on top.

## Layers: content and Liquid Glass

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

## Color

- Colors are semantic; use each for its meaning only. Text is `label-primary`, `label-secondary`, `label-tertiary`, `label-quaternary` in falling emphasis. Never use `separator` as a text color or a label color as a background.
- Screens sit on `bg-primary` (plain content) or `bg-grouped-primary` (grouped lists); grouped sections and rows are `bg-grouped-secondary`; content inside them `bg-grouped-tertiary`. Inside sheets and popovers use the `-elevated` variants so dark mode lifts them off the page.
- Fills are for shapes, not surfaces: `fill-primary` thin shapes (toggle track, grabber), `fill-secondary` medium (search field, alert buttons), `fill-tertiary` large (segmented track, menu item highlight), `fill-quaternary` the largest.
- `color-blue` is the one tint: links, the prominent action, the selected tab, slider fill. Whatever sits on a blue fill is `on-accent`; on a red fill (badges, Delete swipe actions) it's `on-red`. Both turn black in `dark-ic`, where the fills get light. Use `color-red` for destruction only and always with a word. The other accents are category colors for tiles, charts and status — fills and icons, not text.
- Liquid Glass has no color of its own; it takes color from what's behind it. Bar items, tab items and glass buttons are monochrome (`vibrant-label-primary`) by default. Apply color sparingly — to the background of the one primary action, never to several controls at once, and never in a hue close to the content behind it.
- Increase Contrast is a user setting Apple's colors honor. Two more themes carry Apple's variants: set `data-theme="light-ic"` or `"dark-ic"` on `<html>` when `prefers-contrast: more`. They lift `label-secondary` to 5.3–6.0:1 and blue, red and green to about 4.5:1 on white.
- Settings-style icon tiles: 30px at `radius-icon-tile`, filled with `color-blue`, `color-indigo` or `color-red`, glyph in `on-accent` (white; black in `dark-ic`, where those fills turn light). Green, orange, yellow, mint, teal and cyan fail 3:1 behind a white glyph.
- Don't rely on color alone: pair every status hue with a word or a glyph, and remember red and green, and blue and orange, are the pairs color-blind people confuse. Red isn't universally "bad" — check what it means where you ship.

## Typography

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

## Layout, space and shape

- Order content by importance from the top and leading edge. Align what belongs together, indent what's subordinate, group with space or a container before reaching for a line.
- Content runs edge to edge and scrolls under the bars; Page measures its toolbar and tab bar and pads the scroll area by exactly their height. Respect safe areas (`safe-area-top`, `safe-area-bottom`).
- Mock up whole screens inside `Device` at real size: iPhone `device-iphone-width` × `device-iphone-height` (402 × 874), iPad `device-ipad-width` × `device-ipad-height` (1210 × 834). It draws the status bar and home indicator, sets the safe areas, and keeps overlays on its screen. The "Building screens" section and the Examples cards show whole screens and flows.
- Lay out by available width, not by device or orientation; keep functionality identical as space changes and only show more or less of it.
- Spacing runs on a 4px grid: `space-1` 4 through `space-24` 96. The iPhone margin is `content-inset` (16px); iPad uses `inset-lg` (20px). Leave about 12px around controls with a visible background and 24px around those without.
- iOS 27 chrome: `toolbar-height` 54 (125 with `navbar-height-large`), `toolbar-item-size` 44, `tabbar-height` 54 in a 62px `tabbar-platter-height`, `list-row-height` 52 (`list-row-height-tall` 68), `alert-width` 300, `alert-button-height` 48, `sheet-grabber-width` 58. Anything tappable is at least `touch-target-minimum` (44px; 28px is the absolute floor).
- Controls are capsules: buttons (`radius-button`), toggles, segmented controls, search and text fields, tab bar and toolbar items all use `radius-full`. Glass chrome converges on `radius-glass` (34: alerts, menus, the medium sheet's top) and `radius-popover` (38: popovers, the large sheet). Grouped sections use `radius-xxxl` (26). The floating medium sheet's bottom corners are `radius-sheet-floating-bottom` (58), concentric with the screen.
- Keep corners concentric: an inner radius is the outer radius minus the padding between them.

## Controls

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

## Bars and navigation

- **Toolbar.** The bar is clear; its items sit in glass capsules. Keep the title under 15 characters, and never the app's name. Group items by function into at most three groups (`ToolbarGroup`). Prefer symbols, except for actions like Edit that read better as words. Put the single primary action (Done, Submit) on the trailing edge as `liquid-glass-prominent`. Use the standard back chevron in a circle — never a "Back" label. Use a large title on top-level screens; it gives way to the inline title on scroll.
- **Tab bar.** For moving between top-level sections, never for actions. Keep it visible except under a modal. Single-word labels named for their content ("Library", not "Home"), filled symbols, and no disabled or hidden tabs — explain an empty section instead. Badges only for critical information. Search can take a dedicated trailing tab.
- **Tab bar extras.** A `role: 'search'` tab gets its own glass circle at the trailing end. While content scrolls down, the bar can minimize to the current tab's symbol and the search circle; a tap or scrolling to the top restores it.
- **Sidebar (iPad).** In regular widths, apps with many top-level areas use a sidebar on the leading edge: sections of items with accent-colored symbols, two levels at most, a capsule selection, and a way to hide it.
- **Page control.** Dots for a flat, ordered set of pages — about 10 at most — centred at the bottom of the view. Its glass capsule appears while people scrub; keep it always on only when it is the screen's main navigation.
- **Lists.** Rows navigate with a disclosure chevron; an info button only reveals more about the row. Keep row text short and move long text to a detail view.
- **Swipe actions.** One to three per side for actions people repeat on list items. The first action sits at the edge and runs on a full swipe; Delete goes first on the trailing side. Every swipe action also needs another way in (a context menu or the toolbar), since swiping is hidden.
- **Search.** Place it where it serves the content: a tab, the bottom toolbar if there's room (top if not), or inline above the list it filters. Start searching as people type and say what can be searched in the placeholder.

## Overlays

- **Alerts.** Use them sparingly: never for information that isn't actionable, for common undoable actions, or at launch. Up to three buttons. A title that's a complete sentence takes sentence case and a period; a fragment takes title case and no punctuation; never "Error". Add a message only if it adds value. Buttons are one or two words in title case that name the result ("Replace", "Delete") — "OK" only in purely informational alerts, never "Yes" or "No", and "Cancel" always for the way out. Cancel goes on the leading side or at the bottom of a stack. Mark a button `destructive` only when people didn't deliberately choose to destroy something; after they chose "Empty Trash", the confirmation isn't destructive-styled. To offer choices about something a person just started, use an action sheet, not an alert.
- **Sheets.** For a scoped task close to the current context; one at a time. Support the medium detent on iPhone and include a grabber when the sheet resizes. People swipe down to dismiss; if there are unsaved changes, confirm with an action sheet. Cancel (the close symbol) goes on the leading edge of the sheet's header, Done on the trailing edge; never Done alone, and never Cancel, Done and Back together. In a multi-step flow, Back replaces Cancel after the first step and Done stays inactive until the last.
- **Context menus.** Only the actions most relevant to the item, most frequent first, at most about three groups, one level of submenu. Lead each item with a symbol — for every item in a group or none. Destructive items go last, in red. Every action must also be reachable elsewhere in the interface, and unavailable items are hidden, not dimmed.
- **Action sheets.** Choices about something the person just started ("Delete Draft / Save Draft"). Short title-case labels; the destructive choice is red and at the top; Cancel is always there, at the bottom. For an unprompted question, use an alert.
- **Popovers.** A small task or a little information anchored to its control, in regular widths only — on iPhone use a sheet (the component switches below 600px). One at a time; nothing stacked on top but an alert; close it when the task is done.
- **Menus.** A pull-down button opens commands related to it — three or more, or use buttons. Labels are verbs or verb phrases in title case without articles ("View Settings"); add "…" when the action needs more input; use standard symbols for standard actions. Use the medium layout (three labelled tiles) or small layout (four symbol tiles) when the top items are a set people reach for most.

## Writing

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

## Motion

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

## Accessibility

- Contrast: at least 4.5:1 for text up to 17px, 3:1 for 18px+ or bold text and for borders, focus rings and meaningful icons — in every theme. Apple's default pairs miss this in places, and the light and dark themes keep them exact: `label-secondary` is 3.3–3.4:1 on light grounds, `color-blue` text 3.2–3.5:1, `white` on `color-blue` 3.5:1, the selected tab's blue on glass about 2.9:1, a destructive alert button's red about 2.9:1. The increased-contrast themes lift most of these past the floor; switch to them on `prefers-contrast: more`, and where small text must pass in the default themes use `label-primary`.
- Focus is a solid 2px `color-blue` outline offset 2px (inset inside clipped rows and tab items) — at least 3:1 on every ground.
- `prefers-reduced-motion`: tighten springs, replace slides and zooms with fades, don't animate blur or depth (every component already drops its animations). `prefers-reduced-transparency`: glass turns solid. `prefers-contrast: more`: the `-ic` themes.
- Controls are 44×44 by default and never under 28×28.
- Give every core action more than one way in: a sheet that swipes away also has Cancel; a context menu's actions also live in the interface.
- Label every icon-only control (`aria-label`) and mark decorative glyphs `aria-hidden`. Prefer dismissing with an explicit action over timers.
- Let text grow to 200%: scale spacing in `rem`, stack side-by-side content when it no longer fits, let rows grow instead of truncating.

## Iconography

- iOS uses SF Symbols (27). Their license limits them to Apple platforms and forbids them in logos and app icons, so they can't ship here. The previews substitute simple glyphs on a 24px grid with round caps and joins, drawn in `currentColor`: outlined at 1.8–2.4px stroke for toolbars, lists and menus, filled for the tab bar.
- Follow the symbol rules with whatever set you use: filled variants in tab bars, outlined in toolbars and lists; match the glyph's weight to the text beside it; monochrome by default, with color only to carry meaning; the familiar glyph for a familiar action (a box with an up arrow for Share, a trash can for Delete).
- Glyphs sit in a square box: 16px small, 20px default, 24px in tab bars, 36px slots in toolbar capsules. Decorative glyphs are `aria-hidden`; an icon-only control gets an accessible name.
- No emoji as icons.
