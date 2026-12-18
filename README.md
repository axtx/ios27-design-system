<p align="center">
  <img src="docs/images/cover.png" width="100%" alt="iOS 27 Design System. Liquid Glass for the web: a Claude skill and 27 React components in four themes. Two iPhone screens from the example app, a saved-articles list in light and an article with its menu open in dark, tilt over diagonal bands of blue, teal, orange, pink and indigo. A Liquid Glass tab bar floats under the title.">
</p>

# iOS 27 Design System

Apple's iOS 27 design language for the web — Liquid Glass, the system colors with their Increase Contrast variants, the SF type ramp, capsule controls and iOS 27 chrome metrics — packaged as an **agent skill** for Claude, ChatGPT, Gemini and other AI agents, and a **React 18 component library**: 27 components, CSS tokens in four themes, screen patterns, seven example screens and a 97-page reference.

Install it once, then ask your agent for an iPhone or iPad screen. It builds from these components and tokens, in light and dark, with the motion included.

<p align="center">
  <b><a href="#install">Install</a></b> &nbsp;·&nbsp;
  <b><a href="#use-it">Use it</a></b> &nbsp;·&nbsp;
  <b><a href="#use-it-in-a-page">Use it in a page</a></b> &nbsp;·&nbsp;
  <b><a href="docs/ios27-design-system.pdf">Reference (PDF)</a></b>
</p>

<p align="center">
  <img src="docs/images/demo-glass.gif" width="100%" alt="A Liquid Glass tab bar and three glass buttons over bands of color. The selection moves from Saved to Collections to Highlights and back, the bar shrinks to one tab and a search button, expands again, and the buttons are pressed.">
</p>

## See it move

Each clip is the shipped component bundle running in a browser. Where a gray dot appears, it is a real pointer doing the tapping and dragging.

<table>
  <tr>
    <td width="33%" align="center" valign="top">
      <img src="docs/images/demo-lists.gif" width="240" alt="A saved-articles list on iPhone. A row is swiped left to reveal Archive and Delete, another is swiped right to reveal Read, then the list scrolls and the large title collapses into the toolbar."><br>
      <b>Lists that follow the finger</b><br>
      Swipe actions settle with a spring, and the large title collapses into the toolbar as you scroll.
    </td>
    <td width="33%" align="center" valign="top">
      <img src="docs/images/demo-overlays.gif" width="240" alt="An article on iPhone in dark. Its actions menu opens from the toolbar button, Add to Collection opens a sheet, a collection is chosen and Done closes the sheet."><br>
      <b>Menus and sheets</b><br>
      A menu grows from the button that opened it and hands off to a sheet, all on Liquid Glass.
    </td>
    <td width="33%" align="center" valign="top">
      <img src="docs/images/demo-controls.gif" width="240" alt="A settings screen on iPhone. The text size stepper goes up, a toggle switches on, a pop-up picker changes Appearance to Dark, and turning off Daily Digest hides the row under it."><br>
      <b>Controls</b><br>
      Stepper, toggle and pop-up picker in list rows, where iOS puts them.
    </td>
  </tr>
  <tr>
    <td align="center" valign="top">
      <img src="docs/images/demo-themes.gif" width="240" alt="The same article screen with its menu open, shown in light, dark, dark with Increased Contrast and light with Increased Contrast."><br>
      <b>Four themes</b><br>
      Light, dark, and an Increased Contrast variant of each. One <code>data-theme</code> attribute switches all of it.
    </td>
    <td align="center" valign="top">
      <img src="docs/images/demo-onboarding.gif" width="240" alt="Three onboarding pages on iPhone in dark. Continue moves to the next page, the button becomes Start Reading on the last one, and a drag across the page control scrubs back to the first."><br>
      <b>Paging</b><br>
      A page control you can scrub, and a button whose label follows the page.
    </td>
    <td align="center" valign="top">
      <img src="docs/images/demo-tabs.gif" width="240" alt="An iPhone app with a floating tab bar. Tapping Collections shows a download progress bar filling, Highlights shows an empty state, and Saved returns to the list."><br>
      <b>Tab bar and states</b><br>
      The floating tab bar moves between a list, a download in progress and an empty state.
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/images/demo-ipad.gif" width="100%" alt="A read-later library on iPad with a sidebar, a grid of articles and a filter popover. Turning on Unread Only and choosing Long filters the grid, then the sidebar selection moves between sections and the popover reopens.">
</p>
<p align="center"><b>iPad</b> — a sidebar, a grid, and a popover whose filters act on the grid as you change them.</p>

## What's inside

| 27 components | 232 tokens | 4 themes | 7 example screens | 97-page reference |
| :---: | :---: | :---: | :---: | :---: |
| Buttons to sheets, each with its rules, props and a runnable preview | Color, type, spacing, radius, blur and motion, as CSS and JSON | Light and dark, each with Increased Contrast | One fictional read-later app, on iPhone and iPad | Every component and screen, in light and dark |

- **An agent skill** — [`skills/ios27-design-system/`](skills/ios27-design-system/SKILL.md), in the open [Agent Skills](https://agentskills.io) format. Teaches Claude, ChatGPT, Gemini and other agents the rules, tokens, components and screen patterns, and ships the runtime, so it can mock up and build iOS 27 screens that follow Apple's Human Interface Guidelines.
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

The skill is one folder in the open [Agent Skills](https://agentskills.io) format, so the same files work in every agent that reads it. Pick where you work:

| Where you work | How to install |
| --- | --- |
| Claude Code | [Plugin](#claude-code), two commands |
| Claude.ai and the Claude desktop app | [Upload the zip](#claudeai) |
| ChatGPT | [Upload the zip](#chatgpt) |
| Codex and the ChatGPT desktop app | [Plugin, or the skill folder](#codex-and-the-chatgpt-desktop-app) |
| Gemini app | [Upload the Gemini zip](#gemini-app) |
| Antigravity and Gemini CLI | [Plugin, or the skill folder](#antigravity-and-gemini-cli) |
| Cursor, GitHub Copilot, OpenCode, Windsurf, Goose and others | [One command](#other-agents) |
| Muse, and chat apps with no skill support | [Paste the skill into a chat](#chat-apps-with-no-skill-support) |

### Claude Code

As a plugin:

```
/plugin marketplace add axtx/ios27-design-system
/plugin install ios27-design-system@axtx
```

Or as a skill folder, with the [install script](#the-install-script): `./install.sh claude` for every project on your machine, or `./install.sh claude --project` inside one project, so the skill is committed with it and your teammates get it too.

### Claude.ai

Download [`ios27-design-system.zip`](https://github.com/axtx/ios27-design-system/releases/latest/download/ios27-design-system.zip) (also in [`dist/`](dist/ios27-design-system.zip)), then upload it in **Customize → Skills**.

### ChatGPT

Download the same [`ios27-design-system.zip`](https://github.com/axtx/ios27-design-system/releases/latest/download/ios27-design-system.zip). In ChatGPT, open **Plugins**, go to the **Skills** tab, and choose **Add → Upload from your computer**. ChatGPT scans an uploaded skill before you can use it.

Uploading is offered in Business, Enterprise, Edu and Healthcare workspaces whose admins allow it; see [OpenAI's guide](https://help.openai.com/articles/20001066-skills-in-chatgpt). To use the skill through the API instead, send the same zip to `POST /v1/skills`.

### Codex and the ChatGPT desktop app

As a plugin, from a terminal:

```bash
codex plugin marketplace add axtx/ios27-design-system
codex plugin add ios27-design-system@axtx
```

Or as a skill folder in `~/.agents/skills`, where Codex and the ChatGPT desktop app look for skills: `./install.sh codex`. Add `--project` to put it in one repository's `.agents/skills` instead.

### Gemini app

Download [`ios27-design-system-gemini.zip`](https://github.com/axtx/ios27-design-system/releases/latest/download/ios27-design-system-gemini.zip) (also in [`dist/`](dist/ios27-design-system-gemini.zip)). On gemini.google.com or in the Gemini app for Mac, open **Customize → Skills**, choose **Create → Upload**, and pick the zip.

This zip holds the same skill, repacked the way Gemini requires: `SKILL.md` sits at the top level, and the TypeScript declarations are named `index.d.ts.txt`, because Gemini turns away an upload that contains a `.ts` file. See [Google's guide](https://support.google.com/gemini/answer/18977944).

### Antigravity and Gemini CLI

As a plugin for Antigravity:

```bash
agy plugin install https://github.com/axtx/ios27-design-system
```

Or as a skill folder in `~/.agents/skills`, which Antigravity and Gemini CLI both read: `./install.sh agents`. Gemini CLI can also take it straight from GitHub:

```bash
gemini skills install https://github.com/axtx/ios27-design-system.git --path skills/ios27-design-system
```

### Other agents

The [`skills`](https://github.com/vercel-labs/skills) CLI installs it for Cursor, GitHub Copilot, OpenCode, Windsurf, Goose and the other agents it supports:

```bash
npx skills add axtx/ios27-design-system
```

For an agent that isn't covered, copy [`skills/ios27-design-system/`](skills/ios27-design-system) into its skills folder: `./install.sh --dir <folder>`.

### The install script

[`install.sh`](install.sh) copies the skill into an agent's skills folder. It leaves an existing copy alone unless you pass `--force`.

```bash
git clone https://github.com/axtx/ios27-design-system
cd ios27-design-system
./install.sh agents
```

| Command | Installs to | For |
| --- | --- | --- |
| `./install.sh claude` | `~/.claude/skills` | Claude Code |
| `./install.sh agents` | `~/.agents/skills` | Codex, the ChatGPT desktop app, Antigravity, Gemini CLI |
| `./install.sh --dir <folder>` | the folder you name | Anything else |

Add `--project` to install into the current project (`.claude/skills` or `.agents/skills`) instead of your home folder. To install without cloning, the script downloads the latest release:

```bash
curl -fsSL https://raw.githubusercontent.com/axtx/ios27-design-system/main/install.sh | sh -s -- agents
```

### Chat apps with no skill support

Meta has not published a way to add a skill to the Muse app. Until it does, paste the text of [`SKILL.md`](https://raw.githubusercontent.com/axtx/ios27-design-system/main/skills/ios27-design-system/SKILL.md) into a chat and ask the assistant to follow it. The assistant can't open the skill's other files there, so the skill tells it to load the components from a CDN and where to read the references.

For any other model or teammate, [`docs/ios27-design-system.md`](docs/ios27-design-system.md) holds every rule, token value and component spec in one file, including paste-ready CSS.

## Use it

Once the skill is installed, your agent loads it whenever you ask for an iPhone or iPad screen, a mockup, a flow, or anything in the iOS 27 or Liquid Glass style. You can also ask for it by name:

- "Use the iOS 27 design system to mock up a settings screen for a podcast app, in light and dark."
- "Build the sign-up flow as three iPhone screens side by side. Start from the closest example screen."
- "Check this screen against the iOS 27 guidelines and fix what breaks them."

To call it directly:

| Agent | How |
| --- | --- |
| Claude Code | `/ios27-design-system:ios27-design-system` as a plugin, `/ios27-design-system` as a skill folder |
| Codex | `$ios27-design-system`, or pick it from `/skills` |
| Gemini app | Type `/`, then pick the skill |

### Make it a project's design system

Add this to the project's `CLAUDE.md`, or to `AGENTS.md` for Codex and other agents that read it, and every session builds with the system without being asked:

```markdown
## Design system

All UI in this project follows the iOS 27 design system. Use the `ios27-design-system` skill for every screen, component and mockup. Build from its components and tokens, follow its rules, and check light and dark. Never use raw color, spacing or radius values, and never hand-build a control the system provides.
```

- **A web project that ships the components:** copy `tokens.css` and the `components/` folder from the skill's `assets/` into the project, and load them as shown in the next section.
- **A project that can't run the bundle** (SwiftUI, Figma, slides): the agent works from the token values and each component's rules and metrics instead.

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
- To skip copying files, load the same five from a CDN: put `https://cdn.jsdelivr.net/gh/axtx/ios27-design-system@1/skills/ios27-design-system/assets/` in front of each path above.
- For one self-contained file, run `python3 skills/ios27-design-system/scripts/inline_page.py page.html out.html --assets skills/ios27-design-system/assets`.

## Screens and components

A flow reads best as screens side by side. This one adds an article to a collection:

![Three iPhone screens of an example app: a saved-articles list, an article with its actions menu open, and an Add to Collection sheet](docs/images/flow.png)

And some of the pieces those screens are built from:

![Buttons, the tab bar, the toolbar, a menu, a sheet and list rows with swipe actions](docs/images/components.png)

All seven example screens and every component preview are runnable files in [`assets/previews/`](skills/ios27-design-system/assets/previews).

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
.claude-plugin/           plugin and marketplace manifests (Claude Code; Codex reads the marketplace too)
plugin.json               plugin manifest in the Agent Plugins format (Codex, ChatGPT, Antigravity)
install.sh                copies the skill into an agent's skills folder
skills/ios27-design-system/
  SKILL.md                the skill: rules, workflow, page skeleton, component map
  references/             guidelines, building screens, components (+ props), examples, tokens
  assets/                 tokens.css/.json, components/ (bundle.js, bundle.css, index.d.ts, React),
                          starter.html, previews/ (every component and example, runnable)
  scripts/inline_page.py  inline the assets into one HTML file
  agents/openai.yaml      name, icon and starter prompt for Codex and the ChatGPT desktop app
docs/                     the PDF reference, the single-file Markdown, README images
dist/                     the skill as zips: one for Claude and ChatGPT, one for the Gemini app
tools/package.py          rebuilds the zips in dist/ after the skill changes
```

## Credits and license

MIT — see [LICENSE](LICENSE). This project builds on [seunghan91/ios27-design-system](https://github.com/seunghan91/ios27-design-system) (MIT) and on the motion principles in Emil Kowalski's [apple-design skill](https://github.com/emilkowalski/skills) (MIT), and bundles React 18 (MIT). Details are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Not affiliated with or endorsed by Apple Inc. Apple, iOS, iPhone, iPad, SF Pro, SF Symbols and Liquid Glass are trademarks of Apple Inc. The rules follow Apple's public Human Interface Guidelines, and the values were measured from Apple's public design resources. No Apple fonts, symbols or images are included: the font stack names SF Pro and falls back to the platform font, and the glyphs are simple stand-ins.
