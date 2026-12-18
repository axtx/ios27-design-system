# Example screens

Seven whole screens of one fictional read-later app, Quire, built only from the components, tokens and text classes. Each shows a pattern from `building-screens.md`. Their runnable source is `assets/previews/<Name>.html` — open it in a browser, read it, copy the composition.

## ExampleSavedList

Source: `assets/previews/ExampleSavedList.html`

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

## ExampleArticle

Source: `assets/previews/ExampleArticle.html`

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

## ExampleSettings

Source: `assets/previews/ExampleSettings.html`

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

## ExampleOnboarding

Source: `assets/previews/ExampleOnboarding.html`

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

## ExampleStates

Source: `assets/previews/ExampleStates.html`

Two tab screens in the states people meet before content: an empty tab that says why it's empty, and a download that runs while the list stays usable.

**Built from:** `Device` › `Page` with `Toolbar` and `TabBar`; an `EmptyState`; a `ProgressBar` above a `ListSection` whose busy row holds a small `ActivityIndicator`.

- Empty: keep the toolbar and the tab bar, and center the EmptyState in the space the content would fill. No button when content arrives through other actions (highlights are made while reading); otherwise one button for the obvious next step.
- In progress: the ProgressBar sits at the top of the content with a specific label ("Downloading 5 of 12 articles") and what people can do meanwhile. A row that is still syncing shows a small ActivityIndicator in its trailing slot instead of its count.
- Never cover the screen with a spinner, and never say "Loading".

## ExampleFlow

Source: `assets/previews/ExampleFlow.html`

Three steps of one task side by side on a canvas — list, article with its menu open, then the sheet — which is how to present a flow.

**Built from:** three `Device`s rendering the same screen components (the Saved list, the article) with different starting state: `Menu` `defaultOpen` in step 2, the `Sheet` open in step 3.

- Each step is its own Device; overlays open inside their own device, so every step can show its menu or sheet at once.
- Caption each step above its device: the step number emphasized, then the person's action in `label-secondary` ("More → Add to Collection…").
- Devices at real size, 48px apart, on `bg-grouped-primary`; the whole canvas scales together.
- Reuse one screen component per screen and change its props per step — never redraw a screen by hand for a step.

## ExampleLibraryIPad

Source: `assets/previews/ExampleLibraryIPad.html`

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
