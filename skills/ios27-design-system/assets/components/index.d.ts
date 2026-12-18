/* iOS 27 — component types (documentation). window.iOS27 exposes each component below, plus ToolbarGroup,
   and iOS27.motion — the spring and gesture helpers the components use (see the end of this file).
   Generated from @ios27_design_system/react's TypeScript sources, as adapted to iOS 27 here. */
import type { ButtonHTMLAttributes, HTMLAttributes, InputHTMLAttributes, ReactNode, ForwardRefExoticComponent, RefAttributes } from 'react';

// ---- Button ----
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
/**
 * iOS 27 Button. A native `<button>` with iOS appearance variants and sizes.
 * Accessibility: real button semantics, visible `:focus-visible` ring,
 * `disabled` handling, and reduced-motion–aware press feedback.
 *
 * @example
 * <Button variant="filled" size="large" onClick={save}>Save</Button>
 */
export declare const Button: ForwardRefExoticComponent<ButtonProps & RefAttributes<HTMLButtonElement>>;

// ---- Toggle ----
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
/**
 * iOS 27 Toggle. A switch implemented as a native `<button role="switch">` with
 * `aria-checked`. Controllable (`checked` + `onChange`) or uncontrolled
 * (`defaultChecked`). When `label` is provided it is rendered inside an associated
 * `<label>` so clicking the text also flips the switch.
 *
 * Accessibility: `role="switch"` + `aria-checked`, full keyboard operability
 * (native button = Space/Enter), visible `:focus-visible` ring, reduced-motion–aware
 * thumb animation, and `aria-labelledby` wiring when `label` is given.
 *
 * @example
 * const [on, setOn] = useState(false)
 * <Toggle checked={on} onChange={setOn} label="Wi-Fi" />
 */
export declare const Toggle: ForwardRefExoticComponent<ToggleProps & RefAttributes<HTMLButtonElement>>;

// ---- Slider ----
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
/**
 * iOS 27 Slider. A native `<input type="range">` styled with iOS tokens, so
 * keyboard operability and a11y come for free. Controllable (`value` + `onChange`)
 * or uncontrolled (`defaultValue`). Optional `leading`/`trailing` slots flank the
 * track for icons or min/max labels.
 *
 * Accessibility: native range semantics (`role="slider"` implicit, Arrow/Home/End
 * keys, screen-reader value announcement), visible `:focus-visible` ring, and a
 * reduced-motion–aware thumb transition.
 *
 * @example
 * const [vol, setVol] = useState(40)
 * <Slider value={vol} onChange={setVol} leading={<Icon>speaker</Icon>} />
 */
export declare const Slider: ForwardRefExoticComponent<SliderProps & RefAttributes<HTMLInputElement>>;

// ---- Stepper ----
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
/**
 * iOS 27 Stepper: a capsule of − and + for small changes to a value shown
 * beside it. Each half is disabled at its bound. For large ranges, pair it with
 * a TextField.
 *
 * Accessibility: a labelled `group`; the value is announced politely as it changes;
 * the buttons are named "Decrease" and "Increase".
 *
 * @example
 * <Stepper label="Copies" defaultValue={1} min={1} max={99} />
 */
export declare const Stepper: ForwardRefExoticComponent<StepperProps & RefAttributes<HTMLDivElement>>;

// ---- SegmentedControl ----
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
/**
 * iOS 27 Segmented Control — a horizontal single-select between mutually
 * exclusive options.
 *
 * Controllable via `selected` / `defaultSelected` / `onChange` (index-based).
 *
 * Accessibility: container `role="tablist"`; each segment is a real `<button>`
 * with `role="tab"` + `aria-selected`. Left/Right arrow keys move selection
 * (roving), Home/End jump to the first/last segment.
 *
 * @example
 * <SegmentedControl
 *   segments={['Day', 'Week', 'Month']}
 *   defaultSelected={0}
 *   onChange={setRange}
 * />
 */
export declare const SegmentedControl: ForwardRefExoticComponent<SegmentedControlProps & RefAttributes<HTMLDivElement>>;

// ---- Picker ----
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
/**
 * iOS 27 Picker in the menu style (a pop-up button): shows the current choice
 * with an up-down chevron and opens a Liquid Glass menu with a checkmark on the
 * selected option.
 *
 * Accessibility: a real `<button>` with `aria-haspopup="menu"`; the menu's items
 * are `menuitemradio` with `aria-checked`; Arrow keys, Home/End and Escape work.
 *
 * @example
 * <Picker label="Sort By" options={[{ value: 'date', label: 'Date' }, { value: 'name', label: 'Name' }]} defaultValue="date" />
 */
export declare function Picker({ options, value, defaultValue, onChange, label, variant, disabled, className, ...rest }: PickerProps): ReactNode;

// ---- TextField ----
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
/**
 * iOS 27 TextField. A labelled native `<input>` with an optional clear button.
 *
 * Controllable value (`value`/`defaultValue` + `onChange`). The `<label>` is
 * associated with the input via a generated `id` (`React.useId`). When
 * `clearable` and the value is non-empty, a Clear button (`aria-label="Clear"`)
 * appears; activating it empties the field and refocuses the input.
 *
 * Accessibility: real `<label>`/`<input>` semantics, visible `:focus-visible`
 * ring, `disabled` handling, and a reduced-motion guard on the clear button.
 *
 * @example
 * <TextField label="Email" type="email" clearable value={email} onChange={setEmail} />
 */
export declare const TextField: ForwardRefExoticComponent<TextFieldProps & RefAttributes<HTMLInputElement>>;

// ---- SearchBar ----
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
/**
 * iOS 27 SearchBar. A native `<input type="search">` with a leading search
 * glyph and a Cancel button that slides in while the field is focused.
 *
 * Controllable value (`value`/`defaultValue` + `onChange`). Focusing reveals
 * Cancel; activating Cancel clears the value, blurs the input, and fires
 * `onCancel`. Pressing Enter fires `onSubmit` with the current value.
 *
 * Accessibility: `role="search"` container, real `<input type="search">`,
 * decorative search `<Icon>`, visible `:focus-visible` ring, and a
 * reduced-motion guard on the Cancel slide-in.
 *
 * @example
 * <SearchBar value={q} onChange={setQ} onSubmit={runSearch} />
 */
export declare const SearchBar: ForwardRefExoticComponent<SearchBarProps & RefAttributes<HTMLInputElement>>;

// ---- ListRow ----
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
/**
 * iOS 27 ListRow. A single grouped-list row with optional leading / trailing
 * slots, a disclosure chevron, a hairline separator and swipe actions.
 */
export declare const ListRow: ForwardRefExoticComponent<ListRowProps & RefAttributes<HTMLDivElement>>;

// ---- ListSection ----
export interface ListSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    /** Optional section header label (rendered `.text-footnote.text-secondary`). */
    header?: ReactNode;
    /** Optional section footer label (rendered `.text-footnote.text-secondary`). */
    footer?: ReactNode;
    /** Rows — typically a sequence of `<ListRow>` elements. */
    children: ReactNode;
}
/**
 * iOS 27 ListSection. Groups `<ListRow>` children inside a rounded, clipped
 * grouped container with an optional header and footer.
 *
 * Accessibility: renders a native `<section>`; when a `header` string is given
 * it is wired as the section's `aria-label`-equivalent via the header element.
 *
 * @example
 * <ListSection header="General" footer="These settings apply system-wide.">
 *   <ListRow>Wi-Fi</ListRow>
 *   <ListRow separator={false}>Bluetooth</ListRow>
 * </ListSection>
 */
export declare const ListSection: ForwardRefExoticComponent<ListSectionProps & RefAttributes<HTMLElement>>;

// ---- DisclosureGroup ----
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
/**
 * iOS 27 DisclosureGroup: a row whose chevron points to the trailing side
 * while its content is hidden and turns down when it's shown. Keep the most
 * used options above it and the advanced ones inside.
 *
 * Accessibility: the header is a button with `aria-expanded` and `aria-controls`;
 * the content is a labelled region. The reveal is instant under reduced motion.
 *
 * @example
 * <DisclosureGroup label="Advanced Options"><ListRow>Proxy</ListRow></DisclosureGroup>
 */
export declare const DisclosureGroup: ForwardRefExoticComponent<DisclosureGroupProps & RefAttributes<HTMLDivElement>>;

// ---- Page ----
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
/**
 * iOS 27 Page. The standard full-height screen layout: content scrolls the full
 * height of the screen, under a floating toolbar and a floating tab bar, with
 * a scroll edge effect where it meets each bar. The content area is a native
 * `<main>` landmark; toolbar/tabbar are `<header>`/`<footer>` landmarks when
 * present. Inside a `Device`, the toolbar (or, without one, the content) clears
 * the status bar; on the web it clears `env(safe-area-inset-top)`.
 *
 * @example
 * <Page toolbar={<Toolbar title="Settings" />} tabbar={<TabBar ... />}>
 *   <ListSection header="General">…</ListSection>
 * </Page>
 */
export declare const Page: ForwardRefExoticComponent<PageProps & RefAttributes<HTMLDivElement>>;

// ---- Toolbar ----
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
/**
 * A Liquid Glass capsule that groups related toolbar items (iOS 27 bars put glass on
 * item groups, not on the bar). Put `plain` Buttons inside.
 */
export declare const ToolbarGroup: ForwardRefExoticComponent<ToolbarGroupProps & RefAttributes<HTMLDivElement>>;
/**
 * iOS 27 Toolbar (top navigation bar). The bar itself is clear; its items sit in
 * Liquid Glass capsules (ToolbarGroup, or glass Buttons). Optional
 * Large Title mode and leading/trailing action slots.
 *
 * The large title is rendered below the bar while `largeTitle` is set and the bar
 * is not collapsed. Collapse is parent-driven: pass the scroll container's
 * `scrollY`; the bar collapses (and the large title hides) once it exceeds 44px.
 *
 * Accessibility: semantic `<header>` with a labelled banner-style title; native
 * focusable content is provided via the `leading`/`trailing` slots.
 *
 * @example
 * <Toolbar
 *   title="Library"
 *   largeTitle
 *   scrollY={scrollY}
 *   leading={<Button variant="plain">Back</Button>}
 *   trailing={<Button variant="plain">Edit</Button>}
 * />
 */
export declare const Toolbar: ForwardRefExoticComponent<ToolbarProps & RefAttributes<HTMLElement>>;

// ---- TabBar ----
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
/**
 * iOS 27 TabBar — a floating Liquid Glass capsule of tabs, with an optional
 * separate search capsule at the trailing end, badges, and a minimized state.
 *
 * Accessibility: `<nav>` with `role="tablist"`; each tab is a `<button>` with
 * `role="tab"` + `aria-selected`; badges are announced with the tab. Left/Right
 * arrows move between tabs (roving), Home/End jump to the ends.
 *
 * @example
 * <TabBar items={[{ id: 'home', label: 'Home', icon: <HomeIcon /> }, { id: 'search', label: 'Search', icon: <SearchIcon />, role: 'search' }]} />
 */
export declare const TabBar: ForwardRefExoticComponent<TabBarProps & RefAttributes<HTMLElement>>;

// ---- Sidebar ----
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
/**
 * iOS 27 (iPadOS) Sidebar: top-level navigation on the leading edge, floating
 * in the Liquid Glass layer and running edge to edge. Two levels at most, with
 * disclosure chevrons for the second; the selection is a capsule.
 *
 * Accessibility: a `<nav>` of lists; items are buttons with `aria-current="page"`
 * when selected; nested groups use `aria-expanded`.
 *
 * @example
 * <Sidebar title="Music" sections={[{ title: 'Library', items: [{ id: 'songs', label: 'Songs', icon: <NoteIcon /> }] }]} />
 */
export declare const Sidebar: ForwardRefExoticComponent<SidebarProps & RefAttributes<HTMLElement>>;

// ---- PageControl ----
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
/**
 * iOS 27 PageControl: 8pt dots 8pt apart (kit) for an ordered set of pages,
 * centred at the bottom of the view. Tap a dot to jump, tap either side of the
 * current dot to step, or scrub across the control.
 *
 * Accessibility: a labelled group of buttons ("Page 2 of 5") with `aria-current`;
 * Left/Right arrows, Home and End move between pages.
 *
 * @example
 * <PageControl count={5} defaultPage={0} onChange={setPage} />
 */
export declare const PageControl: ForwardRefExoticComponent<PageControlProps & RefAttributes<HTMLDivElement>>;

// ---- Alert ----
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
/**
 * iOS 27 Alert. A modal `alertdialog` rendered through a {@link Portal} with a
 * focus trap, backdrop scrim, and title/message/actions.
 *
 * Accessibility: `role="alertdialog"` + `aria-modal`, `aria-labelledby` (title)
 * and `aria-describedby` (message), focus trapped while open (Tab cycles, Escape
 * closes, focus restored on close), and a reduced-motion–aware present/dismiss.
 *
 * Controllable: `open` / `defaultOpen` / `onChange`.
 *
 * @example
 * <Alert
 *   open={open}
 *   onChange={setOpen}
 *   title="Delete item?"
 *   message="This cannot be undone."
 *   actions={[
 *     { label: 'Cancel', style: 'cancel', onClick: () => {} },
 *     { label: 'Delete', style: 'destructive', onClick: remove },
 *   ]}
 * />
 */
export declare function Alert({ open: openProp, defaultOpen, onChange, title, message, actions, className, ...rest }: AlertProps): ReactNode | null;

// ---- ActionSheet ----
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
/**
 * iOS 27 ActionSheet. Choices about an action the person just started, in a
 * floating Liquid Glass card at the bottom of the screen: destructive choices
 * first, Cancel last. Drawn to the kit's alert geometry (radius 34, 48pt
 * capsules 8pt apart).
 *
 * Accessibility: `role="dialog"` + `aria-modal`, labelled by the title, focus
 * trapped while open; Escape and a backdrop tap cancel.
 *
 * @example
 * <ActionSheet open={open} onChange={setOpen} actions={[
 *   { label: 'Delete Draft', style: 'destructive', onClick: discard },
 *   { label: 'Save Draft', onClick: save },
 * ]} />
 */
export declare function ActionSheet({ open: openProp, defaultOpen, onChange, title, message, actions, cancelLabel, onCancel, className, ...rest }: ActionSheetProps): ReactNode | null;

// ---- Sheet ----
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
/**
 * iOS 27 Sheet. A bottom sheet rendered through a {@link Portal} with a focus
 * trap, backdrop scrim, grabber pill, detent heights, and pointer-driven
 * drag-to-dismiss.
 *
 * Accessibility: `role="dialog"` + `aria-modal`, `aria-labelledby` when `title`
 * is given, focus trapped while open (Tab cycles, Escape closes, focus restored
 * on close), and a reduced-motion–aware present/dismiss.
 *
 * Controllable: `open` / `defaultOpen` / `onChange`. Drag the sheet down past
 * ~150px and release to dismiss.
 *
 * @example
 * <Sheet open={open} onChange={setOpen} detent="medium" title="Filters">
 *   …content…
 * </Sheet>
 */
export declare function Sheet({ open: openProp, defaultOpen, onChange, grabber, detent, title, leading, trailing, children, onClose, className, style, ...rest }: SheetProps): ReactNode | null;

// ---- Popover ----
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
/**
 * iOS 27 Popover. A transient Liquid Glass panel (radius 38) anchored to the
 * control that revealed it and growing from it; it closes on an outside tap or
 * Escape. In compact widths it presents as a floating bottom sheet instead.
 *
 * Accessibility: `role="dialog"`, labelled by `title`; focus moves in and is
 * restored on close.
 *
 * @example
 * <Popover title="Event" content={<EventDetails />}><Button variant="plain">Details</Button></Popover>
 */
export declare function Popover({ children, content, title, open: openProp, defaultOpen, onChange, width, compactBreakpoint, className, ...rest }: PopoverProps): ReactNode;

// ---- Menu ----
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
/**
 * iOS 27 Menu (pull-down button). Tapping the trigger opens a Liquid Glass
 * menu of commands related to it, anchored to the trigger and growing from it.
 * Supports Apple's large, medium (three labelled tiles) and small (four symbol
 * tiles) layouts.
 *
 * Accessibility: `role="menu"` of `menuitem`s; focus moves into the menu, Arrow
 * keys / Home / End move between items, Escape closes and returns focus.
 *
 * @example
 * <Menu label="Sort" groups={[{ items: [{ label: 'Date', onClick: byDate }, { label: 'Name', onClick: byName }] }]}>
 *   <Button variant="liquid-glass">Sort</Button>
 * </Menu>
 */
export declare function Menu({ children, groups, layout, open: openProp, defaultOpen, onChange, label, className, ...rest }: MenuProps): ReactNode;

// ---- ContextMenu ----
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
/**
 * iOS 27 ContextMenu. Wraps a trigger; a right-click (`contextmenu`) opens a
 * floating `role="menu"` at the cursor through a {@link Portal}, with a focus
 * trap, Arrow-key navigation, and viewport clamping.
 *
 * Accessibility: `role="menu"` + `role="menuitem"`, focus trapped while open
 * (Tab cycles, Escape closes, focus restored on close), ArrowUp/ArrowDown move
 * between items (Home/End jump), and a reduced-motion–aware open/close.
 *
 * @example
 * <ContextMenu
 *   groups={[
 *     { items: [{ label: 'Copy', onClick: copy }] },
 *     { items: [{ label: 'Delete', destructive: true, onClick: remove }] },
 *   ]}
 * >
 *   <div>Right-click me</div>
 * </ContextMenu>
 */
export declare function ContextMenu({ groups, children, className, onContextMenu, ...rest }: ContextMenuProps): ReactNode;

// ---- ProgressBar ----
export interface ProgressBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Completion from 0 to 1. Report it evenly — don't race to 90% and stall. */
    value: number;
    /** What is happening, specifically ("Converting 3 of 12 videos"), not "Loading". */
    label?: ReactNode;
    /** Secondary detail under the bar ("About 2 minutes remaining"). */
    description?: ReactNode;
}
/**
 * iOS 27 determinate progress bar: a 4pt capsule track (kit) that fills from
 * the leading side. For work you can't measure, use ActivityIndicator.
 *
 * Accessibility: `role="progressbar"` with `aria-valuenow` 0–100, labelled by `label`.
 *
 * @example
 * <ProgressBar value={0.4} label="Uploading 4 of 10 photos" />
 */
export declare const ProgressBar: ForwardRefExoticComponent<ProgressBarProps & RefAttributes<HTMLDivElement>>;

// ---- ActivityIndicator ----
export type ActivityIndicatorSize = 'small' | 'regular' | 'large';
export interface ActivityIndicatorProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** small 14 · regular 20 · large 35 (kit). @default 'regular' */
    size?: ActivityIndicatorSize;
    /** Optional caption under the spinner — say what's happening, not "Loading". */
    label?: string;
    /** Accessible name when there's no visible label. @default 'In progress' */
    'aria-label'?: string;
}
/**
 * iOS 27 activity indicator: the eight-spoke spinner for work of unknown
 * length. It keeps turning so people know nothing has stalled.
 *
 * Accessibility: `role="status"`, named by `label` or `aria-label`.
 *
 * @example
 * <ActivityIndicator size="large" label="Syncing photos" />
 */
export declare const ActivityIndicator: ForwardRefExoticComponent<ActivityIndicatorProps & RefAttributes<HTMLSpanElement>>;

// ---- Badge ----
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
/**
 * iOS 27 Badge. A red capsule with a number or an exclamation point, for
 * critical new or updated information only.
 *
 * @example
 * <Badge count={3} label="3 unread messages" />
 */
export declare const Badge: ForwardRefExoticComponent<BadgeProps & RefAttributes<HTMLSpanElement>>;

// ---- EmptyState ----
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
/**
 * iOS 27 empty state (Apple's "content unavailable" pattern): a large symbol,
 * a title, a sentence and the next step, centred in the space the content
 * would fill. Empty states are temporary — never put essential information here.
 *
 * @example
 * <EmptyState icon={<PlaylistIcon />} title="No Playlists" description="Playlists you make appear here." actions={<Button>New Playlist</Button>} />
 */
export declare const EmptyState: ForwardRefExoticComponent<EmptyStateProps & RefAttributes<HTMLElement>>;

// ---- Device ----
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
/**
 * iOS 27 Device. A real-size iPhone or iPad screen for mockups and flows: the
 * status bar (with the Dynamic Island on iPhone), the home indicator, and the
 * safe areas, which `Page` reads. Overlays opened inside it — sheets, alerts,
 * action sheets, menus, popovers — stay inside it, so several devices can sit
 * side by side on one canvas.
 *
 * Accessibility: a labelled `region`; status bar and home indicator are decorative.
 *
 * @example
 * <Device><Page toolbar={<Toolbar title="Saved" largeTitle />}>…</Page></Device>
 */
export declare const Device: ForwardRefExoticComponent<DeviceProps & RefAttributes<HTMLDivElement>>;

// ---- motion (iOS27.motion) ----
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
/** Animate a number toward `to` with a spring. Returns a cancel function. */
export declare function animateSpring(from: number, to: number, options: SpringOptions): () => void;
/** Where a flick would come to rest: current + project(velocity). */
export declare function project(velocity: number, decelerationRate?: number): number;
/** Progressive resistance past a boundary. */
export declare function rubberband(overshoot: number, dimension: number, constant?: number): number;
/** Track recent pointer samples to read a release velocity (px/s). */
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
