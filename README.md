# iOS 27 Design System

Apple's iOS 27 design language for the web — Liquid Glass, the system colors with their Increase Contrast variants, the SF type ramp, capsule controls and iOS 27 chrome metrics — packaged as a **Claude skill** and a **React 18 component library**: 27 components, CSS tokens in four themes, screen patterns, seven example screens and a 97-page reference.

![Three iPhone screens of an example app: a saved-articles list, an article with its actions menu open, and an Add to Collection sheet](docs/images/flow.png)

## What's inside

- **A Claude skill** — [`skills/ios27-design-system/`](skills/ios27-design-system/SKILL.md). Teaches Claude the rules, tokens, components and screen patterns, and ships the runtime, so it can mock up and build iOS 27 screens that follow Apple's Human Interface Guidelines.
- **27 React components** on `window.iOS27`. Every component comes with its rules and props, and has a runnable preview in light and dark.
  - **Controls:** Button, Toggle, Slider, Stepper, SegmentedControl, Picker, TextField, SearchBar.
  - **Lists and layout:** ListRow with spring-physics swipe actions, ListSection, DisclosureGroup, Page, and Device, a real-size iPhone/iPad frame.
  - **Bars:** Toolbar, TabBar, Sidebar, PageControl.
  - **Overlays:** Alert, ActionSheet, Sheet, Popover, Menu, ContextMenu.
  - **Feedback:** ProgressBar, ActivityIndicator, Badge, EmptyState.
- **Tokens** — 232 tokens (79 colors in light, dark and two Increased Contrast themes; spacing, radius, chrome metrics, blur, durations, easings, shadows) and 14 text styles, as `tokens.css` and `tokens.json`.
- **Seven example screens** of one fictional app: a tab root list, an article, settings, onboarding, empty and loading states, a three-step flow, and an iPad library.
- **Docs** — [the complete reference as a PDF](docs/ios27-design-system.pdf) (97 pages, with every component and screen in light and dark), and [the whole system as one Markdown file](docs/ios27-design-system.md) for any tool or person.

## Install

### Claude Code — as a plugin

```
/plugin marketplace add axtx/ios27-design-system
/plugin install ios27-design-system@axtx
```

### Claude Code — as a skill folder

For every project on your machine:

```bash
git clone https://github.com/axtx/ios27-design-system
mkdir -p ~/.claude/skills
cp -r ios27-design-system/skills/ios27-design-system ~/.claude/skills/
```

For one project, so the skill is committed with it and your teammates get it too, copy the same folder into `.claude/skills/` at the project's root instead.

### Claude.ai

Download [`ios27-design-system.zip`](https://github.com/axtx/ios27-design-system/releases/latest/download/ios27-design-system.zip) (also in [`dist/`](dist/ios27-design-system.zip)), then upload it in **Customize → Skills**.

### Anything else

Give [`docs/ios27-design-system.md`](docs/ios27-design-system.md) to any model or teammate. It holds every rule, token value and component spec in one file, including paste-ready CSS.

## Use it in Claude

Once the skill is installed, Claude loads it whenever you ask for an iPhone or iPad screen, a mockup, a flow, or anything in the iOS 27 or Liquid Glass style. You can also ask for it by name:

- "Use the iOS 27 design system to mock up a settings screen for a podcast app, in light and dark."
- "Build the sign-up flow as three iPhone screens side by side. Start from the closest example screen."
- "Check this screen against the iOS 27 guidelines and fix what breaks them."

In Claude Code you can also call it as a command: `/ios27-design-system:ios27-design-system` when it is installed as a plugin, `/ios27-design-system` when it is a skill folder.

### Make it a project's design system

Add this to the project's `CLAUDE.md`, and every session builds with the system without being asked:

```markdown
## Design system

All UI in this project follows the iOS 27 design system. Use the `ios27-design-system` skill for every screen, component and mockup. Build from its components and tokens, follow its rules, and check light and dark. Never use raw color, spacing or radius values, and never hand-build a control the system provides.
```

- **A web project that ships the components:** copy `tokens.css` and the `components/` folder from the skill's `assets/` into the project, and load them as shown in the next section.
- **A project that can't run the bundle** (SwiftUI, Figma, slides): Claude works from the token values and each component's rules and metrics instead.

## Use it in a page

Load the tokens, the stylesheet, React 18 and the bundle, in that order (paths relative to `skills/ios27-design-system/assets/`):

```html
<!doctype html>
<html lang="en" data-theme="light">
<meta charset="utf-8">
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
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
```

- Open [`assets/starter.html`](skills/ios27-design-system/assets/starter.html) for a working page with a theme switcher, or any file in [`assets/previews/`](skills/ios27-design-system/assets/previews) (add `?theme=dark`).
- Set the theme with `data-theme` on `<html>`: `light`, `dark`, `light-ic` or `dark-ic`.
- For one self-contained file, run `python3 skills/ios27-design-system/scripts/inline_page.py page.html out.html --assets skills/ios27-design-system/assets`.

## Screens

| | |
| --- | --- |
| ![A saved-articles list in light and dark](docs/images/saved-list.png) | ![Settings, an article and onboarding screens](docs/images/screens.png) |
| ![An iPad library with a sidebar, a grid and a filter popover](docs/images/ipad.png) | ![An empty Highlights tab and a download in progress, dark theme](docs/images/states-dark.png) |

![Buttons, the tab bar, the toolbar, a menu, a sheet and list rows with swipe actions](docs/images/components.png)

## The rules, in short

- Use tokens and text classes, never raw values. Check every screen in light and dark.
- Liquid Glass is only for bars, controls and overlays — never for content.
- One prominent action per screen. `color-blue` is the only tint, and red is only for destruction.
- Toolbar titles stay under 15 characters, with no "Back" labels and monochrome symbols.
- Toggles only go in list rows, and popovers only in regular width.
- Labels are in title case, and copy is specific and real.

The full guidelines are in [`references/guidelines.md`](skills/ios27-design-system/references/guidelines.md) and [`references/building-screens.md`](skills/ios27-design-system/references/building-screens.md).

## Repository layout

```
.claude-plugin/           plugin + marketplace manifests (Claude Code)
skills/ios27-design-system/
  SKILL.md                the skill: rules, workflow, page skeleton, component map
  references/             guidelines, building screens, components (+ props), examples, tokens
  assets/                 tokens.css/.json, components/ (bundle.js, bundle.css, index.d.ts, React),
                          starter.html, previews/ (every component and example, runnable)
  scripts/inline_page.py  inline the assets into one HTML file
docs/                     the PDF reference, the single-file Markdown, README images
dist/                     the skill as a zip, for claude.ai
```

## Credits and license

MIT — see [LICENSE](LICENSE). This project builds on [seunghan91/ios27-design-system](https://github.com/seunghan91/ios27-design-system) (MIT) and on the motion principles in Emil Kowalski's [apple-design skill](https://github.com/emilkowalski/skills) (MIT), and bundles React 18 (MIT). Details are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Not affiliated with or endorsed by Apple Inc. Apple, iOS, iPhone, iPad, SF Pro, SF Symbols and Liquid Glass are trademarks of Apple Inc. The rules follow Apple's public Human Interface Guidelines, and the values were measured from Apple's public design resources. No Apple fonts, symbols or images are included: the font stack names SF Pro and falls back to the platform font, and the glyphs are simple stand-ins.
