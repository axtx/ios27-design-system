# Components

27 React 18 components on `window.iOS27` (`assets/components/bundle.js`). Each entry: what it is, what you provide, the rules, then its props as TypeScript (the same as `assets/components/index.d.ts`). Live previews: `assets/previews/<Name>.html` (add `?theme=dark`).

| Component | Group | What it is |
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

## Actions

### Button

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

### Toggle

An on/off switch (`role="switch"`) for a setting that takes effect immediately, shown in a list row.

**Provide:** `checked` + `onChange(checked)` (controlled) or `defaultChecked`; `label` for the visible, clickable setting name (wires `aria-labelledby`); `disabled`. Without `label`, pass `aria-label`.

- Use the switch only in a list row; the row names the setting. Outside a list, use a Button that changes its background when on.
- Label the setting, not the state: "Wi-Fi", not "Turn Wi-Fi On". If it needs explaining, say in the section footer what it does when on.
- On is `color-green`; the thumb's position also carries the state, so it never depends on color. Keep green unless your accent contrasts as well with the off track (`fill-primary`).
- While pressed, the thumb stretches into a Liquid Glass lozenge; it stays still under reduced motion.
- 51 × 31px; the thumb travels 20px over `duration-fast`.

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

### Slider

A native range input for choosing a value between a minimum and a maximum, such as brightness or text size.

**Provide:** `value` + `onChange(value)` or `defaultValue`; `min` (0), `max` (100), `step` (1); optional `leading` and `trailing` glyphs that show what the ends mean; `disabled`; an `aria-label` when no visible label names it.

- Minimum on the leading side, maximum on the trailing side.
- Don't use it for audio volume on iOS — the system volume control does that.
- Apply the change live while dragging; `onChange` fires continuously.
- For a wide range where exact values matter, pair it with a text field. Introduce it with a label in sentence case ending in a colon if the glyphs don't say enough.
- The track is `fill-secondary`, filled with `color-blue` to the thumb's centre; the 28px thumb turns to glass while held. Arrow keys, Home and End work.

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

## Forms

### Stepper

A capsule of − and + for small changes to a value shown beside it; each half disables at its bound.

**Provide:** `label` (what the value is — "Copies"), `value` + `onChange(value)` or `defaultValue`, `min` (0), `max` (10), `step` (1), `formatValue` for units ("10 min"), `hideValue` when the value is shown elsewhere, `disabled`.

- A stepper shows no value itself, so always show the value next to it and say what it changes.
- Use for small, precise adjustments. For large ranges, pair it with a TextField so people can type a number.
- In a list row: label leading, value then stepper trailing — the layout this component draws.
- The capsule is `stepper-height` 32 with two `stepper-segment-width` 44 halves on `fill-tertiary`, a hairline between. The value is announced politely as it changes; buttons are named "Decrease" and "Increase".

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

### Picker

A pop-up button for choosing one option from a short list: it shows the current choice with an up-down chevron and opens a menu with a checkmark on the selection.

**Provide:** `options` (`{ value, label }`), `value` + `onChange(value)` or `defaultValue`, `label` (a visible name beside the button — e.g. in a list row) or `aria-label`, `variant` (`plain` for list rows, `tinted` for a standalone blue capsule), `disabled`.

- Use for a flat list of mutually exclusive choices in a predictable order (Sort By, Appearance). Up to a dozen or so; for more, navigate to a list.
- Default to the choice most people want. The button always shows the current value.
- In a list row, put the label on the leading side and the Picker in `trailing` with `variant="plain"`; its value reads in `label-secondary`.
- Opening it is the Menu platter with `menuitemradio` items and `aria-checked`; choosing closes the menu and returns focus.
- For two to five always-visible choices, use SegmentedControl instead.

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

### TextField

A labelled single-line field in a 44px capsule, with an optional Clear button.

**Provide:** `label`, `value` + `onChange(value)` or `defaultValue`, `type` (`text`, `email`, `password`, `number`, `search`), `placeholder` (a hint such as "name@example.com"), `clearable`, `disabled`, plus any input attribute (`name`, `autoComplete`, `required`, `inputMode`).

- Always give a label; the placeholder disappears as people type, so it's a hint, never the name.
- Use `type="password"` for anything sensitive, and the type or `inputMode` that brings up the right keyboard.
- Size the field to the expected text; stack related fields with consistent widths.
- Validate an email when people leave the field and a password before they do. Show the fix in a footnote next to the field: "Use only letters for your name", not "Invalid name".
- The field is `textfield-bg` with a 1px `textfield-outline`; focus adds a solid `color-blue` ring.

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

### SearchBar

An inline search field — a 44px capsule with a leading magnifier — and a Cancel button that appears while it has focus.

**Provide:** `value` + `onChange(value)` or `defaultValue`, `placeholder` saying what can be searched ("Search Library"), `onSubmit(value)` for Enter, `onCancel()`, and an `aria-label`.

- Inline search belongs directly above the list it filters, and can pin to the top bar on scroll. For app-wide search, iOS 27 puts it in the bottom toolbar or a dedicated tab instead.
- Start filtering as people type; show recent or suggested searches before they do; put the most relevant results first.
- Use a scope bar (a SegmentedControl) under it for clearly defined categories.
- Cancel clears the query, blurs the field and fires `onCancel`; restore the unfiltered view then.
- The field is `fill-secondary`; the glyph and placeholder are `label-tertiary`; text is SF Pro Medium 17.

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

## Navigation

### SegmentedControl

A capsule of two to five equal segments for switching between closely related views of the same content.

**Provide:** `segments` (short labels), `selected` + `onChange(index)` or `defaultSelected`; `aria-label` naming the choice.

- Use it to re-scope the same content ("Day · Week · Month · Year", "Upcoming · Past"). To move between sections of the app, use TabBar.
- No more than five segments on iPhone; keep them equal in width with similar-length labels.
- Labels are nouns in title case. Use text or symbols, never a mix in one control.
- The track is `fill-tertiary`; the selection is a `segmented-selected-fill` capsule with `shadow-segment`. Labels are SF Pro Medium 15.
- Left/Right arrows move the selection; Home/End jump to the ends.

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

### Toolbar

The iOS 27 top bar: a clear bar with a centred title, items in Liquid Glass capsules, and an optional large title.

**Provide:** `title` (under 15 characters, never the app's name), `leading` (the back button), `trailing` (item groups and the primary action), `largeTitle` for top-level screens, and `scrollY` (the content's scroll offset) — past 44px the large title collapses into the inline one.

- The bar has no background; glass is on the items. Group related items in a `ToolbarGroup` (a `glass-control` capsule) with `plain` Buttons inside — they turn monochrome. Aim for no more than three groups.
- Prefer symbols (`shape="circle"`, with `aria-label`); use a word only where a symbol isn't clear, like "Edit".
- The single primary action (Done, Submit) is a `liquid-glass-prominent` circle on the trailing edge.
- Back is the standard chevron in a `liquid-glass` circle — never a "Back" label.
- Items are 44px capsules with 36px symbol slots; the frame is `toolbar-height` (54), the large-title bar 125. Large titles are Bold 34/41.
- Let the content beneath set the mood; don't tint the bar or its items to match it.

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

### TabBar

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

### Sidebar

iPadOS top-level navigation on the leading edge: sections of items with symbols, at most two levels, and a capsule selection.

**Provide:** `sections` (`{ title?, items: [{ id, label, icon?, accessory?, children? }] }`), `selected` + `onChange(id)` or `defaultSelected`, optional `title` (the app section or account).

- Use in regular-width layouts for apps with many top-level areas (Music, Files, Mail). On iPhone, use a TabBar; a tab bar can turn into a sidebar on iPad.
- Two levels at most: an item may have `children`, which open with a disclosure chevron. Don't nest further.
- Labels are succinct; drop unnecessary words. Section titles are short ("Library", "Playlists").
- Symbols are drawn in the accent color (`color-blue`) unless a fixed color carries meaning. Use `accessory` for an unread count.
- The column is `sidebar-width` (320) on `sidebar-bg`; the selected item is a `sidebar-selected-fill` capsule with `label-primary` text. People expect it to be hideable — give them a toolbar button for that.
- Items are buttons with `aria-current="page"` when selected; nested groups use `aria-expanded`.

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

### PageControl

A row of 8px dots, 8px apart, for a flat, ordered set of pages — centred at the bottom of the view it controls.

**Provide:** `count`, `page` + `onChange(page)` or `defaultPage`, `background` (`automatic` · `prominent` · `minimal`), `maxVisible` (default 10), `aria-label`.

- Only for pages of equal importance in a fixed order (onboarding, a photo set). It doesn't show where a page is in a hierarchy.
- Past about 10 pages the dots stop being useful — the outer dots shrink to suggest more, but consider a grid or list.
- `automatic` shows a glass capsule only while someone scrubs; `prominent` keeps it when the control is the screen's main navigation; `minimal` has no background and no scrubbing.
- Tap a dot to jump, or press and drag across the control to scrub. Left/Right arrows, Home and End move between pages; each dot is announced as "Page 2 of 5".
- Center it at the bottom, clear of the home indicator, and keep it over a consistent backdrop so the dots stay legible.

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

## Lists & Layout

### ListRow

One 52px row of a grouped list: optional leading tile, the row's text, an optional trailing value, a disclosure chevron — and optional swipe actions that follow the finger with spring physics.

**Provide:** `children` (the row's text), `leading` (a 30px icon tile at `radius-icon-tile`), `trailing` (a short value, rendered `label-secondary`), `disclosure` when the row navigates, `onClick` to make it a focusable button (Enter/Space), `separator={false}` on a section's last row, and `swipeActions` (`{ leading?, trailing?, allowFullSwipe? }`, each action `{ label, icon?, tone?, onClick }`).

- Show the chevron only when tapping goes somewhere. A row that toggles a setting holds a Toggle in `trailing` and has no `onClick`.
- Keep row text short; move long text to a detail view.
- With a leading tile, the hairline starts under the text, as in Settings. Set `--ios27-row-separator-inset` if your leading content isn't 30px.
- Pressed rows flash `fill-primary`; focus shows an inset ring. Use inside a ListSection; alone it has no rounded container.

#### Swipe actions

- Use them for the few actions people repeat on items in a list (Delete, Flag, Pin, Archive) — and make every one available elsewhere too (a context menu or toolbar), because swiping is hidden.
- One to three per side. The first action in each list sits at the edge and is the one a full swipe performs (past 60% of the row, it takes over the width). Put Delete first on the trailing side; set `allowFullSwipe: false` when a full swipe would be too easy to trigger.
- Tones: `destructive` (red), `orange`, `blue`, `indigo`, `gray` (default). Labels are one word with a filled symbol.
- The drag waits for ~10px of travel before it picks a direction, rubber-bands past the actions, and decides open/closed from where the flick would land (`project(v)`), not where it was released; the settle is a spring at the release velocity (damping 0.8 after a flick, otherwise 1; response 0.3). Grabbing a moving row starts from where it is.
- Keyboard: Left Arrow opens the trailing actions, Right Arrow the leading ones (or closes), Escape closes; Tab reaches the revealed buttons. A tap on an open row closes it.
- Labels on the standard themes use Apple's colors (white on red/blue is about 3.5:1); the increased-contrast themes raise every tone to 4.5:1.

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

### ListSection

An inset grouped section: a rounded container of ListRows with an optional header above and footer below.

**Provide:** `children` (ListRows), `header` (one or two words in title case), `footer` (a full sentence in sentence case that explains the group).

- The container is `bg-grouped-secondary` at `radius-xxxl` (26), clipped; place sections on `bg-grouped-primary`, `space-6` apart.
- The header is the kit's section header — footnote semibold in `label-secondary` in a 42px row; it isn't uppercased.
- Group what people think of as one thing. Explain a setting in the footer by what it does when on.
- Set `separator={false}` on the last row.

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

### DisclosureGroup

A list row that reveals more rows beneath it: the chevron points to the trailing side while the content is hidden and turns down when it's shown.

**Provide:** `label` (what's revealed — "Advanced Options"), optional `leading` tile, `children` (usually more ListRows), `expanded` + `onChange(expanded)` or `defaultExpanded`.

- Use it to keep advanced or rarely used options out of the way. Leave the most used options above it, always visible.
- The label says what's inside. Don't hide something people need every time.
- Nested rows are indented one step (`space-4`). The reveal animates height over `duration-normal` and is instant under reduced motion; hidden content is `inert`.
- The header is a button with `aria-expanded` and `aria-controls`; the content is a labelled region.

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

### Page

The full-height iOS 27 screen: content scrolls the whole height, under a clear toolbar at the top and a floating Liquid Glass tab bar at the bottom.

**Provide:** `toolbar` (usually a Toolbar), `tabbar` (usually a TabBar), `children` (the scrolling content, padded `0 var(--content-inset)` — Page adds no side margins), `background` (`grouped` default, `plain` for reading and media), `onContentScroll(scrollTop)` to drive the bars.

- Page measures both bars and pads the scroll area by exactly their height (`--ios27-page-top`, `--ios27-page-bottom`), so the first and last content clears them at rest and slides under them as it scrolls.
- A scroll edge effect sits only where content meets a bar: an opaque fade under the toolbar (its title isn't on glass) and a light one behind the tab bar.
- Wire `onContentScroll` to the Toolbar's `scrollY` (the large title gives way to the inline title past 44px) and, on tab roots, to the TabBar's `minimized`.
- The page is `bg-grouped-primary` (`background="plain"`: `bg-primary`; the scroll edges follow it) and 100vh tall. Inside a `Device` it fills the screen, and the toolbar — or, without one, the content — clears the status bar (`--ios27-safe-top`; `env(safe-area-inset-top)` in a web view). In any other smaller container, set its height to 100%.
- Keep the tab bar visible on every top-level screen; hide it only under a modal.
- One Page per screen; toolbar and tab bar are `<header>` and `<footer>` landmarks.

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

### Device

A real-size iPhone or iPad screen for mockups and flows — status bar, Dynamic Island, home indicator and safe areas — that keeps the overlays opened inside it on its own screen.

**Provide:** `children` (the screen: usually a `Page`, or your own full-bleed layout), `model` (`iphone` 402 × 874, `ipad` 1210 × 834), `orientation` (iPhone defaults to portrait, iPad to landscape), `statusBar` (`auto` · `light` · `dark` · `hidden`), `time` (default 9:41), `date` (iPad), `homeIndicator`, `bezel`, and an `aria-label` that says what the screen shows.

- Start every whole-screen mockup here. Lay it out at real size and let the canvas scale the picture — don't shrink a Device with a CSS transform; menus and popovers measure in real pixels.
- A `Page` inside it clears the status bar on its own. Your own layouts pad with `var(--ios27-safe-top)` and `var(--ios27-safe-bottom)`, which the Device sets (59/34 on iPhone, 24/20 on iPad).
- Sheets, alerts, action sheets, menus and popovers opened inside mount on the device's screen, so several devices — each with its own open overlay — can sit side by side on one canvas. Start an overlay open with `defaultOpen` to show that state.
- Content runs edge to edge under the status bar and home indicator; keep text and controls inside the safe areas. The status bar stays above sheets and alerts, as on iOS.
- Status bar ink: `auto` follows the theme; `light` over dark imagery, `dark` over light imagery, `hidden` for full-screen media. Keep the time at 9:41.
- Sizes are tokens: `device-iphone-width`/`-height`, `device-ipad-width`/`-height`, `safe-area-top`/`-bottom`, `safe-area-top-ipad`/`-bottom-ipad`, `radius-device`, `radius-device-ipad`, `dynamic-island-width`/`-height`, `home-indicator-width`/`-height`. The corner radii, island and iPad indicator sizes are approximate.
- It is presentation chrome for designs — never part of a shipped interface. iPhone landscape hides the status bar, as iOS does.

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

## Overlays

### Alert

A modal dialog on Liquid Glass for critical information that needs a decision now.

**Provide:** `title`, `message` (only if it adds something), `actions` (`{ label, style: 'default' | 'cancel' | 'destructive', onClick }`, up to three), and `open` + `onChange(open)` or `defaultOpen`.

- Use alerts sparingly: not for information people can't act on, not for common actions they can undo, never at launch. To offer choices about something a person just started, use an action sheet.
- Title: a complete sentence in sentence case with a period (“A file named “Notes” already exists.”), or a fragment in title case without punctuation. Never "Error". Keep it to two lines.
- Buttons name the result in one or two title-case words ("Replace", "Delete"). Always "Cancel" for the way out, on the leading side (or at the bottom of a stack). Avoid "OK" unless the alert is purely informational, and "Yes"/"No" always.
- Mark an action `destructive` only when people didn't deliberately choose to destroy something; a confirmation of "Empty Trash" isn't destructive-styled.
- iOS 27 layout: 300px wide, 14px padding, `radius-glass` (34), 48px capsule buttons 8px apart, side by side for two and stacked for three. Default actions are semibold on `fill-secondary`; Cancel is medium; destructive is red on `button-destructive-bg`.
- Traps focus, closes on Escape and a backdrop tap, returns focus where it was; appears with `duration-alert-present` and `easing-spring-snappy`.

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

### ActionSheet

Choices about an action the person just started — a floating Liquid Glass card at the bottom of the screen, with destructive choices first and Cancel last.

**Provide:** `actions` (`{ label, style?: 'destructive', disabled?, onClick }`), `open` + `onChange(open)` or `defaultOpen`; optional `title` and `message`; `cancelLabel` (default "Cancel", `null` to omit) and `onCancel` for a dismissal without a choice.

- Use one to confirm or choose among outcomes of something the person did ("Delete Draft / Save Draft" on closing an unsent message). For a question that interrupts unprompted, use an Alert.
- Labels are one or two words in title case naming the result. Keep the list short enough not to scroll.
- A destructive choice is marked `destructive` (red) and moves to the top, where it's hardest to tap by accident. Always include Cancel; it sits at the bottom.
- Only add a `message` when the title and context aren't enough.
- Escape and a tap outside cancel. Focus starts on the sheet itself (never on a destructive choice) and is trapped while open, then returns to the trigger.
- Drawn to the kit's alert geometry: `radius-glass` 34, 48px capsules `space-2` apart, inset 6px from the screen edges.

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

### Sheet

A bottom sheet for a scoped task close to the current context — filters, sharing, a short form.

**Provide:** `children`, `title`, `leading` (Cancel — a `liquid-glass` circle with a close symbol), `trailing` (Done — a `liquid-glass-prominent` circle with a checkmark), `detent` (`medium`, `large` default, `full`), `grabber` (default on), `open` + `onChange(open)` or `defaultOpen`, `onClose()`.

- `medium` floats as a glass card inset 6px, 34px top corners and 58px bottom corners, about half the screen — prefer it on iPhone for progressive disclosure. `large` runs edge to edge with 38px top corners and turns opaque.
- Show one sheet at a time; close the first before opening another. For long or complex flows, use a full-screen view instead.
- People swipe down to dismiss (drag the header past ~150px); a backdrop tap and Escape also close it. With unsaved changes, confirm with an action sheet.
- Focus moves to the sheet (labelled by its title), not to Cancel, and returns to the trigger on close. Inside a `Device`, the sheet opens within the device.
- Cancel leading, Done trailing; never Done alone, never Cancel, Done and Back together. In a multi-step flow, Back replaces Cancel after the first step and Done stays inactive until the last.
- The grabber is 58 × 4. Slides in with `duration-sheet-present` and `easing-spring-gentle`; when you build your own drag, release with a spring at the finger's velocity (damping 0.8, response 0.3).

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

### Popover

A transient Liquid Glass panel anchored to the control that revealed it, for a small task or a little related information; in compact widths it presents as a bottom card instead.

**Provide:** `children` (the trigger — a button), `content`, optional `title` (labels the dialog), `open` + `onChange(open)` or `defaultOpen`, `width` (200–320, default 280), `compactBreakpoint` (default 600).

- Only for small amounts of content in regular-width layouts. On iPhone, the HIG says to use a sheet — below `compactBreakpoint` the popover becomes a floating bottom card with a grabber.
- Show one at a time, and never stack another view on top of a popover (an Alert is the exception).
- Close it automatically when the task is done; changes made inside should apply without a Done button, unless the popover is for a multi-step task.
- It grows from its trigger (`easing-spring-snappy`), opening below it — or above when there's no room — and aligning to its leading or trailing edge to stay 16px inside the window. No arrow.
- Focus moves to the panel on open (labelled by `title`) and returns to the trigger; Escape or a tap outside closes it. Inside a `Device`, it is placed within the device's screen.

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

### Menu

A pull-down button: tapping the trigger opens a Liquid Glass menu of commands related to it, anchored to the trigger and growing from it.

**Provide:** `children` (the trigger — usually a Button: a More button with an ellipsis, or a labelled one like "Sort"), `groups` (`{ items: [{ label, icon?, destructive?, disabled?, checked?, onClick }] }`, divided by separators), `layout` (`large` · `medium` · `small`), `label` (the menu's accessible name), and optionally `open` + `onChange`.

- Use a menu for commands that relate to the trigger; aim for three or more items (with one or two, use buttons).
- Labels are verbs in title case without articles ("Move to Folder"); add "…" when the command needs more input. Give every item in a group a symbol, or none; symbols lead the label.
- Group related items, most used first. Destructive items go last and red; confirm them with an ActionSheet.
- Layouts (from Apple's menus): `large` is a plain list; `medium` puts the first three items in a row of labelled tiles (e.g. Scan / Lock / Pin in Notes); `small` puts the first four in symbol-only tiles (e.g. text styles).
- Shares the ContextMenu platter: `glass` at `radius-glass`, `radius-menu-item` highlights. Arrow keys, Home/End and Escape work; focus returns to the trigger.
- To choose a value rather than run a command, use Picker.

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

### ContextMenu

A Liquid Glass menu of the actions most relevant to one item, opened by right-click or long-press on the item itself.

**Provide:** `children` (the trigger: the item), `groups` (arrays of `{ label, icon?, destructive?, onClick }`; groups are divided by a separator).

- Only relevant, frequent actions — not advanced or rare ones. Most frequent first; no more than about three groups.
- Labels are verbs in title case without articles ("Copy", "Share", "Move to Folder"). Give every item in a group a symbol, or none; symbols lead the label.
- Destructive items go last, marked `destructive` (red).
- Every action must also be reachable elsewhere in the interface; hide items that don't apply instead of dimming them.
- The platter is `glass` at `radius-glass`; items highlight as `radius-menu-item` tiles. Opens with `duration-context-menu-open` and `easing-spring-snappy` from its top-left corner; Arrow keys, Home/End and Escape work.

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

## Feedback

### ProgressBar

A determinate progress bar: a 4px capsule track that fills from the leading side as measurable work completes.

**Provide:** `value` (0–1), `label` (what's happening, specifically), optional `description` (time remaining, or what people can do meanwhile).

- Use when you can measure progress; for work of unknown length use ActivityIndicator.
- Be specific: "Uploading 2 of 12 photos", not "Loading". Report progress evenly — don't race to 90% and stall.
- Let people keep working while it runs, and let them cancel long tasks when that's safe.
- Switch from an ActivityIndicator to a ProgressBar once you know the length; never the other way.
- The fill is `color-blue` on `fill-tertiary` (`progress-track-height` 4). `role="progressbar"` with `aria-valuenow` 0–100, labelled by `label`.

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

### ActivityIndicator

The eight-spoke spinner for work of unknown length; it keeps turning so people know the app hasn't stalled.

**Provide:** `size` (`small` 14 · `regular` 20 · `large` 35), optional `label` (a caption under it), or `aria-label` when there's no visible label.

- Use only while work is happening and you can't measure it. Once you know how long, switch to a ProgressBar.
- Say what's happening ("Syncing Photos"), not "Loading". Prefer showing content as it arrives over a full-screen spinner.
- Inside a button, it replaces the leading symbol while the action runs ("Checking Out…"), and the button is disabled.
- Spokes fade in steps around the circle. Under reduced motion it turns more slowly rather than stopping, so people can still tell work is happening. `role="status"`; the caption is Footnote in `label-secondary`.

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

### Badge

A red capsule with a number or an exclamation point, for critical new or updated information.

**Provide:** `count` or `alert` ("!"), `max` (default 99, shown as "99+"), `label` (what it means to a screen reader, e.g. "3 unread messages").

- Badges are for things that need attention — unread messages, an action someone must take — never promotion or decoration.
- Keep the number meaningful and current; clear it when the content has been seen.
- On tabs, use the TabBar item's `badge` instead; on a list row, put a Badge in `trailing` before the chevron.
- `color-red` with `on-red` text, `badge-height` 18, Footnote semibold with tabular figures. `role="status"`, named by `label`.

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

### EmptyState

Apple's content-unavailable pattern: a large symbol, a title, one sentence and the next step, centred where the content would be.

**Provide:** `icon` (a large outline symbol for the missing content), `title` (short, title case — "No Playlists"), `description` (one sentence on what to do next), `actions` (usually one Button).

- Empty states are temporary; never put essential information or settings here.
- Say why it's empty and how to fill it, in your app's words. For search with no results, name the query ("No Results for 'jazz'").
- One action at most, the obvious next step. Leave out the action if the content arrives on its own.
- Keep the surrounding bars and tabs visible so people can still navigate.
- Title is `text-title2` emphasized, description `text-subheadline` in `label-secondary`, symbol in `label-secondary`.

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

## Motion helpers (`iOS27.motion`)

The physics the components use: springs described by damping and response, velocity hand-off, momentum projection and rubber-banding. ListRow's swipe actions are the worked example.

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
