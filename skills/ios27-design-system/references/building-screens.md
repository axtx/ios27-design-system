# Building screens

How to turn the components into whole iOS 27 screens and flows. Start from the closest example in `examples.md` (runnable source in `assets/previews/`): each one is a complete screen of the same fictional app, Quire, a read-later app, built only from `window.iOS27`, the tokens and the text classes. Its entry draws the tree. Copy the composition, then change the content.

## Start here

1. Load the system as `SKILL.md` shows (or copy `assets/starter.html`), and set `data-theme` on `<html>`. Check every screen in `light` and `dark`.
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

## Screen patterns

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

## Choosing a component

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

## Layout

- Pad a Page's content with `content-inset` (16px) on iPhone and `inset-lg` (20px) on iPad. Page adds no side margins of its own, and ListSections fill whatever width they're given.
- Rhythm: ListSections already sit `space-6` apart. Use `space-4` inside a group, `space-2` for tight pairs such as a title and its byline, and `space-8` between unrelated blocks.
- Grouped rows are the container. Don't wrap content in cards with shadows or borders. On iPad grids, artwork, title and meta stand alone (ExampleLibraryIPad).
- Liquid Glass belongs to bars, controls and overlays only — never to content, rows or cards.
- Backgrounds: `bg-grouped-primary` (the default `Page`) for lists and forms; `background="plain"` (`bg-primary`) for reading and media.
- Type: the screen title comes from the Toolbar (`largeTitle` on tab roots). Section heads come from `ListSection`'s `header`. Content titles use `text-headline`, `text-title2` or `text-title1 emphasized`; body text `text-body` (`text-loose` for long reading); meta `text-footnote text-secondary`. Never set a raw font size.
- Color: `color-blue` is the only tint — selection, links, the one prominent action. Red only for destruction. Category colors are for icon tiles and artwork.
- Artwork with no images: solid shapes in the system colors, or `fill-tertiary`. No stock gradients and no emoji.
- Hit targets are at least `touch-target-minimum` (44px). The components already are; keep custom tappables the same.

## Wiring behavior

- **Large titles.** Pass Page's `onContentScroll` value to the Toolbar's `scrollY`; past 44px the inline title takes over.
- **Minimizing tab bar.** On tab roots, set `minimized` once the content has scrolled about 140px. `onExpand` and scrolling back to the top restore it.
- **Overlays.** Every overlay is controlled (`open` + `onChange`) or starts with `defaultOpen`. To show an open state in a static mockup, start it open. Inside a `Device` it stays on that device.
- **Navigation in a mockup.** Keep a `screen` state and render the matching screen component. The back button sets the state back. Don't hand-draw a second copy of a screen.
- **Flows.** Render the same screen component in several Devices with different starting props (ExampleFlow).

## Writing

- Titles are short nouns in title case, under 15 characters, never the app's name on an inner screen.
- Buttons and menu items are verbs in title case. Add "…" when the item opens more input ("Add to Collection…"). The last onboarding button names what happens ("Start Reading").
- Specific beats generic: "Downloading 5 of 12 articles", not "Loading…"; "No Highlights Yet" with one sentence on how to get some, not "Nothing here".
- Use real-looking content in the app's voice — names, numbers, dates. Keep the status bar at 9:41. No lorem ipsum.

## Common mistakes

- Inventing chrome that iOS doesn't have: floating action buttons, hamburger menus, toasts, top tab strips, breadcrumbs, cards with drop shadows.
- A "Back" text label, a long or app-name title, or several filled blue buttons on one screen.
- Coloring toolbar or tab bar symbols. They stay monochrome; only the selected tab and the one prominent action use `color-blue`.
- Toggles outside list rows, checkboxes, a styled `<select>`, a slider for a small count.
- A popover on iPhone, or an alert used for choices the person asked for.
- Raw hex colors, pixel font sizes or `box-shadow` values instead of tokens and text classes.
- Badging for promotion, or a spinner covering the whole screen.
- Hiding the tab bar on a top-level screen, or disabling a tab.

## Checklist before you hand off

- Renders in `light` and `dark`; text still reads in `light-ic` or `dark-ic`.
- One prominent action per screen; the toolbar has at most three groups.
- Each icon-only button has an `aria-label`; each `Device` has an `aria-label` that says what the screen shows.
- Text meets 4.5:1 on its ground (3:1 at 18px and up, or bold), except Apple's own pairs that `guidelines.md` names.
- Titles are under 15 characters; labels are title case; copy is specific and real.
- Content clears the status bar and home indicator: inside a Page this is automatic; elsewhere use `--ios27-safe-top` and `--ios27-safe-bottom`.
- Every gesture-only action (swipe) is reachable another way.
