/* @ds-bundle: {"format":4,"namespace":"iOS27","components":[{"name":"Button"},{"name":"Toggle"},{"name":"Slider"},{"name":"Stepper"},{"name":"SegmentedControl"},{"name":"Picker"},{"name":"TextField"},{"name":"SearchBar"},{"name":"ListRow"},{"name":"ListSection"},{"name":"DisclosureGroup"},{"name":"Page"},{"name":"Toolbar"},{"name":"TabBar"},{"name":"Sidebar"},{"name":"PageControl"},{"name":"Alert"},{"name":"ActionSheet"},{"name":"Sheet"},{"name":"Popover"},{"name":"Menu"},{"name":"ContextMenu"},{"name":"ProgressBar"},{"name":"ActivityIndicator"},{"name":"Badge"},{"name":"EmptyState"},{"name":"Device"}]} */
/* iOS 27 — React components from @ios27_design_system/react (MIT), built as one classic script. Needs window.React and window.ReactDOM (18). */
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf, __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: !0 });
  }, __copyProps = (to, from, except, desc) => {
    if (from && typeof from == "object" || typeof from == "function")
      for (let key of __getOwnPropNames(from))
        !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: !0 }) : target,
    mod
  ));

  // ../scripts/shims/react.js
  var require_react = __commonJS({
    "../scripts/shims/react.js"(exports, module) {
      module.exports = window.React;
    }
  });

  // ../scripts/shims/react-dom.js
  var require_react_dom = __commonJS({
    "../scripts/shims/react-dom.js"(exports, module) {
      module.exports = window.ReactDOM;
    }
  });

  // ../scripts/shims/jsx-runtime.js
  var require_jsx_runtime = __commonJS({
    "../scripts/shims/jsx-runtime.js"(exports) {
      var R = window.React;
      exports.Fragment = R.Fragment;
      exports.jsx = exports.jsxs = function(type, props, key) {
        return R.createElement(type, key === void 0 ? props : Object.assign({}, props, { key }));
      };
    }
  });

  // src/index.ts
  var src_exports = {};
  __export(src_exports, {
    ActionSheet: () => ActionSheet,
    ActivityIndicator: () => ActivityIndicator,
    Alert: () => Alert,
    Badge: () => Badge,
    Button: () => Button,
    ContextMenu: () => ContextMenu,
    Device: () => Device,
    DisclosureGroup: () => DisclosureGroup,
    EmptyState: () => EmptyState,
    ListRow: () => ListRow,
    ListSection: () => ListSection,
    Menu: () => Menu,
    Page: () => Page,
    PageControl: () => PageControl,
    Picker: () => Picker,
    Popover: () => Popover,
    ProgressBar: () => ProgressBar,
    SearchBar: () => SearchBar,
    SegmentedControl: () => SegmentedControl,
    Sheet: () => Sheet,
    Sidebar: () => Sidebar,
    Slider: () => Slider,
    Stepper: () => Stepper,
    TabBar: () => TabBar,
    TextField: () => TextField,
    Toggle: () => Toggle,
    Toolbar: () => Toolbar,
    ToolbarGroup: () => ToolbarGroup
  });

  // src/components/Alert/Alert.tsx
  var import_react4 = __toESM(require_react());

  // node_modules/clsx/dist/clsx.mjs
  function r(e) {
    var t, f, n = "";
    if (typeof e == "string" || typeof e == "number") n += e;
    else if (typeof e == "object") if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
    } else for (f in e) e[f] && (n && (n += " "), n += f);
    return n;
  }
  function clsx() {
    for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
    return n;
  }

  // src/lib/cn.ts
  function cn(...inputs) {
    return clsx(inputs);
  }

  // src/lib/useControllableState.ts
  var import_react = __toESM(require_react());
  function useControllableState({
    value,
    defaultValue,
    onChange
  }) {
    let isControlled = value !== void 0, [uncontrolled, setUncontrolled] = (0, import_react.useState)(defaultValue), onChangeRef = (0, import_react.useRef)(onChange);
    onChangeRef.current = onChange;
    let current = isControlled ? value : uncontrolled, setValue = (0, import_react.useCallback)(
      (next) => {
        var _a;
        isControlled || setUncontrolled(next), (_a = onChangeRef.current) == null || _a.call(onChangeRef, next);
      },
      [isControlled]
    );
    return [current, setValue];
  }

  // src/lib/Portal.tsx
  var import_react_dom = __toESM(require_react_dom());

  // src/lib/overlayRoot.ts
  var import_react2 = __toESM(require_react()), OverlayRootContext = (0, import_react2.createContext)(null);
  function useOverlayRoot() {
    return (0, import_react2.useContext)(OverlayRootContext);
  }
  function overlayBounds(root) {
    if (root) {
      let r2 = root.getBoundingClientRect();
      return { left: r2.left, top: r2.top, width: root.clientWidth, height: root.clientHeight };
    }
    return { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
  }

  // src/lib/Portal.tsx
  function Portal({ children, container }) {
    var _a;
    let root = useOverlayRoot();
    return typeof document == "undefined" ? null : (0, import_react_dom.createPortal)(children, (_a = container != null ? container : root) != null ? _a : document.body);
  }

  // src/lib/useFocusTrap.ts
  var import_react3 = __toESM(require_react()), FOCUSABLE_SELECTOR = [
    "a[href]",
    "button:not([disabled])",
    "textarea:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    '[tabindex]:not([tabindex="-1"])'
  ].join(","), stack = [];
  function useFocusTrap(active, options = {}) {
    let ref = (0, import_react3.useRef)(null), { onEscape, restoreFocus = !0, initialFocus = "first" } = options, onEscapeRef = (0, import_react3.useRef)(onEscape);
    return onEscapeRef.current = onEscape, (0, import_react3.useEffect)(() => {
      var _a;
      if (!active) return;
      let node = ref.current;
      if (!node) return;
      let previouslyFocused = document.activeElement, getFocusable = () => Array.from(node.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement
      );
      initialFocus === "container" && !node.hasAttribute("tabindex") && node.setAttribute("tabindex", "-1"), (initialFocus === "container" ? node : (_a = getFocusable()[0]) != null ? _a : node).focus({ preventScroll: !0 }), stack.push(node);
      let handleKeyDown = (event) => {
        var _a2;
        if (stack[stack.length - 1] !== node) return;
        if (event.key === "Escape") {
          (_a2 = onEscapeRef.current) == null || _a2.call(onEscapeRef);
          return;
        }
        if (event.key !== "Tab") return;
        let items = getFocusable();
        if (items.length === 0) {
          event.preventDefault(), node.focus({ preventScroll: !0 });
          return;
        }
        let firstEl = items[0], lastEl = items[items.length - 1], activeEl = document.activeElement;
        event.shiftKey ? (activeEl === firstEl || !node.contains(activeEl)) && (event.preventDefault(), lastEl.focus({ preventScroll: !0 })) : (activeEl === lastEl || !node.contains(activeEl)) && (event.preventDefault(), firstEl.focus({ preventScroll: !0 }));
      };
      return document.addEventListener("keydown", handleKeyDown, !0), () => {
        document.removeEventListener("keydown", handleKeyDown, !0);
        let i = stack.lastIndexOf(node);
        i >= 0 && stack.splice(i, 1), restoreFocus && previouslyFocused && typeof previouslyFocused.focus == "function" && previouslyFocused.focus({ preventScroll: !0 });
      };
    }, [active, restoreFocus, initialFocus]), ref;
  }

  // src/lib/Icon.tsx
  var import_jsx_runtime = __toESM(require_jsx_runtime()), SIZE_MAP = {
    sm: "16px",
    md: "20px",
    lg: "24px"
  };
  function Icon({ children, label, size = "md", className, style }) {
    let dimension = typeof size == "number" ? `${size}px` : SIZE_MAP[size];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "span",
      {
        className: cn("ios27-icon", className),
        role: label ? "img" : void 0,
        "aria-label": label,
        "aria-hidden": label ? void 0 : !0,
        style: {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          lineHeight: 1,
          width: dimension,
          height: dimension,
          ...style
        },
        children
      }
    );
  }

  // src/lib/spring.ts
  var spring_exports = {};
  __export(spring_exports, {
    animateSpring: () => animateSpring,
    createVelocityTracker: () => createVelocityTracker,
    prefersReducedMotion: () => prefersReducedMotion,
    project: () => project,
    rubberband: () => rubberband
  });
  function prefersReducedMotion() {
    var _a;
    return typeof window != "undefined" && !!((_a = window.matchMedia) != null && _a.call(window, "(prefers-reduced-motion: reduce)").matches);
  }
  function animateSpring(from, to, options) {
    let { damping = 1, response = 0.35, velocity = 0, onUpdate, onComplete } = options;
    if (prefersReducedMotion() || typeof requestAnimationFrame == "undefined")
      return onUpdate(to), onComplete == null || onComplete(), () => {
      };
    let stiffness = Math.pow(2 * Math.PI / response, 2), friction = 4 * Math.PI * damping / response, x = from, v = velocity, last = performance.now(), frame = 0, cancelled = !1, step = (now) => {
      if (cancelled) return;
      let dt = Math.min(0.032, (now - last) / 1e3);
      last = now;
      let sub = 4;
      for (let i = 0; i < sub; i++) {
        let h = dt / sub, a = -stiffness * (x - to) - friction * v;
        v += a * h, x += v * h;
      }
      if (Math.abs(x - to) < 0.1 && Math.abs(v) < 1) {
        onUpdate(to), onComplete == null || onComplete();
        return;
      }
      onUpdate(x), frame = requestAnimationFrame(step);
    };
    return frame = requestAnimationFrame(step), () => {
      cancelled = !0, cancelAnimationFrame(frame);
    };
  }
  function project(velocity, decelerationRate = 0.998) {
    return velocity / 1e3 * decelerationRate / (1 - decelerationRate);
  }
  function rubberband(overshoot, dimension, constant = 0.55) {
    return overshoot * dimension * constant / (dimension + constant * Math.abs(overshoot));
  }
  function createVelocityTracker() {
    let samples = [];
    return {
      add(x) {
        let t = performance.now();
        for (samples.push({ t, x }); samples.length > 0 && t - samples[0].t > 100; ) samples.shift();
      },
      velocity() {
        if (samples.length < 2) return 0;
        let a = samples[0], b = samples[samples.length - 1], dt = (b.t - a.t) / 1e3;
        return dt > 0 ? (b.x - a.x) / dt : 0;
      },
      reset() {
        samples.length = 0;
      }
    };
  }

  // src/lib/anchor.ts
  function placeBeside(trigger, panel, gap = 8, margin = 16, root = null) {
    let b = overlayBounds(root), vw = b.width, vh = b.height, t = { top: trigger.top - b.top, bottom: trigger.bottom - b.top, left: trigger.left - b.left, right: trigger.right - b.left }, below = t.bottom + gap + panel.height <= vh - margin || t.top < panel.height + gap + margin, top = below ? t.bottom + gap : t.top - gap - panel.height, alignRight = t.left + panel.width > vw - margin, left = alignRight ? Math.max(margin, t.right - panel.width) : Math.max(margin, t.left);
    return {
      top: Math.max(margin, Math.min(top, vh - margin - panel.height)),
      left,
      originX: alignRight ? "right" : "left",
      originY: below ? "top" : "bottom"
    };
  }

  // src/components/Alert/Alert.tsx
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  function Alert({
    open: openProp,
    defaultOpen = !1,
    onChange,
    title,
    message,
    actions,
    className,
    ...rest
  }) {
    let [open, setOpen] = useControllableState({
      value: openProp,
      defaultValue: defaultOpen,
      onChange
    }), titleId = (0, import_react4.useId)(), messageId = (0, import_react4.useId)(), close = () => setOpen(!1), dialogRef = useFocusTrap(open, {
      onEscape: close,
      restoreFocus: !0
    });
    if (!open) return null;
    let handleAction = (action) => {
      action.onClick(), close();
    }, stacked = actions.length > 2;
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ios27-alert-backdrop", onClick: close, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "div",
      {
        ref: dialogRef,
        role: "alertdialog",
        "aria-modal": "true",
        "aria-labelledby": titleId,
        "aria-describedby": message != null ? messageId : void 0,
        className: cn("ios27-alert", "glass", className),
        onClick: (e) => e.stopPropagation(),
        ...rest,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ios27-alert-content", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: titleId, className: "ios27-alert-title text-headline", children: title }),
            message != null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "p",
              {
                id: messageId,
                className: "ios27-alert-message text-footnote text-secondary",
                children: message
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "div",
            {
              className: cn(
                "ios27-alert-actions",
                stacked && "ios27-alert-actions--stacked"
              ),
              children: actions.map((action, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "button",
                {
                  type: "button",
                  className: cn(
                    "ios27-alert-action",
                    "text-body",
                    action.style === "cancel" && "ios27-alert-action--cancel",
                    action.style === "destructive" && "ios27-alert-action--destructive"
                  ),
                  onClick: () => handleAction(action),
                  children: action.label
                },
                `${action.label}-${i}`
              ))
            }
          )
        ]
      }
    ) }) });
  }

  // src/components/Button/Button.tsx
  var import_react5 = __toESM(require_react());
  var import_jsx_runtime3 = __toESM(require_jsx_runtime()), Button = (0, import_react5.forwardRef)(function({ variant = "filled", size = "medium", shape = "capsule", type = "button", className, children, ...rest }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "button",
      {
        ref,
        type,
        className: cn("ios27-btn", `ios27-btn--${variant}`, `ios27-btn--${size}`, shape === "circle" && "ios27-btn--circle", className),
        ...rest,
        children
      }
    );
  });

  // src/components/ContextMenu/ContextMenu.tsx
  var import_react6 = __toESM(require_react());
  var import_jsx_runtime4 = __toESM(require_jsx_runtime()), VIEWPORT_MARGIN = 8;
  function ContextMenu({
    groups,
    children,
    className,
    onContextMenu,
    ...rest
  }) {
    let [open, setOpen] = (0, import_react6.useState)(!1), [anchor, setAnchor] = (0, import_react6.useState)({ x: 0, y: 0 }), [pos, setPos] = (0, import_react6.useState)({ x: 0, y: 0 }), root = useOverlayRoot(), close = (0, import_react6.useCallback)(() => setOpen(!1), []), menuRef = useFocusTrap(open, {
      onEscape: close,
      restoreFocus: !0
    }), itemRefs = (0, import_react6.useRef)([]);
    itemRefs.current = [];
    let handleContextMenu = (e) => {
      if (onContextMenu == null || onContextMenu(e), e.defaultPrevented) return;
      e.preventDefault();
      let b = overlayBounds(root), next = { x: e.clientX - b.left, y: e.clientY - b.top };
      setAnchor(next), setPos(next), setOpen(!0);
    };
    (0, import_react6.useLayoutEffect)(() => {
      if (!open) return;
      let node = menuRef.current;
      if (!node) return;
      let rect = { width: node.offsetWidth, height: node.offsetHeight }, b = overlayBounds(root), maxX = b.width - rect.width - VIEWPORT_MARGIN, maxY = b.height - rect.height - VIEWPORT_MARGIN;
      setPos({
        x: Math.max(VIEWPORT_MARGIN, Math.min(anchor.x, maxX)),
        y: Math.max(VIEWPORT_MARGIN, Math.min(anchor.y, maxY))
      });
    }, [open, anchor, menuRef, root]), (0, import_react6.useEffect)(() => {
      if (!open) return;
      let onDismiss = () => close();
      return window.addEventListener("resize", onDismiss), window.addEventListener("scroll", onDismiss, !0), () => {
        window.removeEventListener("resize", onDismiss), window.removeEventListener("scroll", onDismiss, !0);
      };
    }, [open, close]);
    let focusItem = (index) => {
      var _a;
      let count = itemRefs.current.length;
      if (count === 0) return;
      let wrapped = (index % count + count) % count;
      (_a = itemRefs.current[wrapped]) == null || _a.focus();
    }, handleMenuKeyDown = (e) => {
      let items = itemRefs.current;
      if (items.length === 0) return;
      let currentIndex = items.findIndex((el) => el === document.activeElement);
      e.key === "ArrowDown" ? (e.preventDefault(), focusItem(currentIndex < 0 ? 0 : currentIndex + 1)) : e.key === "ArrowUp" ? (e.preventDefault(), focusItem(currentIndex < 0 ? items.length - 1 : currentIndex - 1)) : e.key === "Home" ? (e.preventDefault(), focusItem(0)) : e.key === "End" && (e.preventDefault(), focusItem(items.length - 1));
    }, handleSelect = (item) => {
      item.onClick(), close();
    }, itemIndex = -1;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "div",
        {
          className: cn("ios27-context-menu-trigger", className),
          onContextMenu: handleContextMenu,
          ...rest,
          children
        }
      ),
      open && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "ios27-context-menu-backdrop", onClick: close, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "div",
        {
          ref: menuRef,
          role: "menu",
          "aria-orientation": "vertical",
          className: cn("ios27-context-menu", "glass"),
          style: { left: `${pos.x}px`, top: `${pos.y}px` },
          onClick: (e) => e.stopPropagation(),
          onKeyDown: handleMenuKeyDown,
          children: groups.map((group, gi) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "ios27-context-menu-group", children: [
            gi > 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "div",
              {
                className: "ios27-context-menu-separator",
                role: "separator"
              }
            ),
            group.items.map((item) => {
              itemIndex += 1;
              let index = itemIndex;
              return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  ref: (el) => {
                    itemRefs.current[index] = el;
                  },
                  className: cn(
                    "ios27-context-menu-item",
                    "text-body",
                    item.destructive && "ios27-context-menu-item--destructive"
                  ),
                  onClick: () => handleSelect(item),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "ios27-context-menu-label", children: item.label }),
                    item.icon != null && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                      "span",
                      {
                        className: "ios27-context-menu-icon",
                        "aria-hidden": "true",
                        children: item.icon
                      }
                    )
                  ]
                },
                item.label
              );
            })
          ] }, gi))
        }
      ) }) })
    ] });
  }

  // src/components/ListRow/ListRow.tsx
  var import_react7 = __toESM(require_react());
  var import_jsx_runtime5 = __toESM(require_jsx_runtime()), RowBody = (0, import_react7.forwardRef)(function({ disclosure = !1, separator = !0, leading, trailing, children, onClick, className, onKeyDown, ...rest }, ref) {
    let interactive = !!onClick;
    function handleKeyDown(event) {
      onKeyDown == null || onKeyDown(event), !(!onClick || event.defaultPrevented) && (event.key === "Enter" || event.key === " " || event.key === "Spacebar") && (event.preventDefault(), onClick());
    }
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      "div",
      {
        ref,
        className: cn("ios27-list-row", separator && "has-separator", interactive && "ios27-list-row--interactive", className),
        role: interactive ? "button" : void 0,
        tabIndex: interactive ? 0 : void 0,
        onClick,
        onKeyDown: handleKeyDown,
        ...rest,
        children: [
          leading != null && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "ios27-list-row-leading", children: leading }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "ios27-list-row-content text-body", children }),
          trailing != null && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "ios27-list-row-trailing text-body text-secondary", children: trailing }),
          disclosure && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "ios27-list-row-disclosure text-tertiary", "aria-hidden": "true", children: "\u203A" })
        ]
      }
    );
  }), ACTION_WIDTH = 74, ListRow = (0, import_react7.forwardRef)(function({ swipeActions, onClick, onKeyDown, ...props }, ref) {
    var _a, _b, _c;
    let lead = (_a = swipeActions == null ? void 0 : swipeActions.leading) != null ? _a : [], trail = (_b = swipeActions == null ? void 0 : swipeActions.trailing) != null ? _b : [], fullSwipe = (_c = swipeActions == null ? void 0 : swipeActions.allowFullSwipe) != null ? _c : !0, hasSwipe = lead.length + trail.length > 0, rowRef = (0, import_react7.useRef)(null), wrapRef = (0, import_react7.useRef)(null), offset = (0, import_react7.useRef)(0), cancelAnim = (0, import_react7.useRef)(() => {
    }), drag = (0, import_react7.useRef)(null), tracker = (0, import_react7.useRef)(createVelocityTracker()), dragged = (0, import_react7.useRef)(!1), [openSide, setOpenSide] = (0, import_react7.useState)(null), leadW = lead.length * ACTION_WIDTH, trailW = trail.length * ACTION_WIDTH, setRef = (0, import_react7.useCallback)(
      (node) => {
        rowRef.current = node, typeof ref == "function" ? ref(node) : ref && (ref.current = node);
      },
      [ref]
    ), paint = (x) => {
      offset.current = x, rowRef.current && (rowRef.current.style.transform = x ? `translateX(${x}px)` : "");
      let w2 = wrapRef.current;
      if (w2) {
        w2.style.setProperty("--ios27-swipe-leading", `${Math.max(0, x)}px`), w2.style.setProperty("--ios27-swipe-trailing", `${Math.max(0, -x)}px`);
        let full = fullSwipe && Math.abs(x) > w2.offsetWidth * 0.6;
        w2.classList.toggle("is-full-trailing", full && x < 0), w2.classList.toggle("is-full-leading", full && x > 0);
      }
    }, settle = (target, velocity = 0, done) => {
      cancelAnim.current();
      let momentum = Math.abs(velocity) > 300;
      cancelAnim.current = animateSpring(offset.current, target, {
        velocity,
        damping: momentum ? 0.8 : 1,
        response: 0.3,
        onUpdate: paint,
        onComplete: done
      }), setOpenSide(target < 0 ? "trailing" : target > 0 ? "leading" : null);
    };
    if ((0, import_react7.useEffect)(() => () => cancelAnim.current(), []), !hasSwipe) return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RowBody, { ref, onClick, onKeyDown, ...props });
    let width = () => {
      var _a2, _b2;
      return (_b2 = (_a2 = wrapRef.current) == null ? void 0 : _a2.offsetWidth) != null ? _b2 : 320;
    }, onPointerDown = (e) => {
      e.button === 0 && (cancelAnim.current(), dragged.current = !1, drag.current = { x: e.clientX, y: e.clientY, start: offset.current, active: !1, decided: !1 }, tracker.current.reset(), tracker.current.add(e.clientX));
    }, onPointerMove = (e) => {
      var _a2;
      let d = drag.current;
      if (!d) return;
      let dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.decided) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        d.decided = !0, d.active = Math.abs(dx) > Math.abs(dy), d.active && (e.currentTarget.setPointerCapture(e.pointerId), (_a2 = wrapRef.current) == null || _a2.classList.add("is-dragging"));
      }
      if (!d.active) return;
      tracker.current.add(e.clientX);
      let x = d.start + dx, maxRight = lead.length ? leadW : 0, maxLeft = trail.length ? fullSwipe ? width() : trailW : 0;
      x > maxRight && (x = maxRight + rubberband(x - maxRight, width())), x < -maxLeft && (x = -maxLeft - rubberband(-maxLeft - x, width())), paint(x);
    }, onPointerUp = () => {
      var _a2;
      let d = drag.current;
      if (drag.current = null, !d || !d.active) return;
      dragged.current = !0, (_a2 = wrapRef.current) == null || _a2.classList.remove("is-dragging");
      let v = tracker.current.velocity(), x = offset.current, landing = x + project(v), w2 = width();
      if (fullSwipe && trail.length && x < -w2 * 0.6) {
        settle(-w2, v, () => {
          trail[0].onClick(), settle(0);
        });
        return;
      }
      if (fullSwipe && lead.length && x > w2 * 0.6) {
        settle(w2, v, () => {
          lead[0].onClick(), settle(0);
        });
        return;
      }
      trail.length && landing < -trailW / 2 ? settle(-trailW, v) : lead.length && landing > leadW / 2 ? settle(leadW, v) : settle(0, v);
    }, handleClick = () => {
      if (dragged.current) {
        dragged.current = !1;
        return;
      }
      if (offset.current !== 0) {
        settle(0);
        return;
      }
      onClick == null || onClick();
    }, handleKeyDown = (e) => {
      onKeyDown == null || onKeyDown(e), !e.defaultPrevented && (e.key === "ArrowLeft" && trail.length ? (e.preventDefault(), settle(openSide === "leading" ? 0 : -trailW)) : e.key === "ArrowRight" && (lead.length || openSide === "trailing") ? (e.preventDefault(), settle(openSide === "trailing" || !lead.length ? 0 : leadW)) : e.key === "Escape" && openSide ? (e.preventDefault(), settle(0)) : (e.key === "Enter" || e.key === " ") && !onClick && e.preventDefault());
    }, run = (a) => {
      a.onClick(), settle(0);
    }, actionButtons = (list, side) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: cn("ios27-swipe-actions", `ios27-swipe-actions--${side}`), "aria-hidden": openSide !== side, children: list.map((a) => {
      var _a2;
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "button",
        {
          type: "button",
          tabIndex: openSide === side ? 0 : -1,
          className: cn("ios27-swipe-action", `ios27-swipe-action--${(_a2 = a.tone) != null ? _a2 : "gray"}`),
          onClick: () => run(a),
          children: [
            a.icon != null && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "ios27-swipe-action-icon", "aria-hidden": "true", children: a.icon }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "ios27-swipe-action-label text-caption1 emphasized", children: a.label })
          ]
        },
        a.label
      );
    }) });
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { ref: wrapRef, className: cn("ios27-swipe", openSide && "is-open"), children: [
      lead.length > 0 && actionButtons(lead, "leading"),
      trail.length > 0 && actionButtons(trail, "trailing"),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        RowBody,
        {
          ref: setRef,
          ...props,
          onClick: onClick || hasSwipe ? handleClick : void 0,
          onKeyDown: handleKeyDown,
          onPointerDown,
          onPointerMove,
          onPointerUp,
          onPointerCancel: onPointerUp,
          "aria-description": `${trail.length ? "Swipe left or press Left Arrow for actions. " : ""}${lead.length ? "Swipe right or press Right Arrow for more actions." : ""}`
        }
      )
    ] });
  });

  // src/components/ListSection/ListSection.tsx
  var import_react8 = __toESM(require_react());
  var import_jsx_runtime6 = __toESM(require_jsx_runtime()), ListSection = (0, import_react8.forwardRef)(function({ header, footer, children, className, ...rest }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { ref, className: cn("ios27-list-section", className), ...rest, children: [
      header != null && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "ios27-list-section-header text-footnote text-secondary", children: header }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "ios27-list-section-content", children }),
      footer != null && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "ios27-list-section-footer text-footnote text-secondary", children: footer })
    ] });
  });

  // src/components/Page/Page.tsx
  var import_react9 = __toESM(require_react());
  var import_jsx_runtime7 = __toESM(require_jsx_runtime()), Page = (0, import_react9.forwardRef)(function({ toolbar, tabbar, children, onContentScroll, background = "grouped", className, style, ...rest }, ref) {
    let rootRef = (0, import_react9.useRef)(null), topRef = (0, import_react9.useRef)(null), bottomRef = (0, import_react9.useRef)(null), setRoot = (0, import_react9.useCallback)(
      (node) => {
        rootRef.current = node, typeof ref == "function" ? ref(node) : ref && (ref.current = node);
      },
      [ref]
    );
    return (0, import_react9.useEffect)(() => {
      let root = rootRef.current;
      if (!root || typeof ResizeObserver == "undefined") return;
      let sync = () => {
        var _a, _b, _c, _d;
        root.style.setProperty("--ios27-page-top", `${(_b = (_a = topRef.current) == null ? void 0 : _a.offsetHeight) != null ? _b : 0}px`), root.style.setProperty("--ios27-page-bottom", `${(_d = (_c = bottomRef.current) == null ? void 0 : _c.offsetHeight) != null ? _d : 0}px`);
      };
      sync();
      let ro = new ResizeObserver(sync);
      return topRef.current && ro.observe(topRef.current), bottomRef.current && ro.observe(bottomRef.current), () => ro.disconnect();
    }, [toolbar != null, tabbar != null]), /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { ref: setRoot, className: cn("ios27-page", background === "plain" && "ios27-page--plain", toolbar == null && "ios27-page--no-toolbar", className), style, ...rest, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("main", { className: "ios27-page-content", onScroll: onContentScroll ? (e) => onContentScroll(e.currentTarget.scrollTop) : void 0, children }),
      toolbar != null && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("header", { ref: topRef, className: "ios27-page-toolbar", children: toolbar }),
      tabbar != null && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("footer", { ref: bottomRef, className: "ios27-page-tabbar", children: tabbar })
    ] });
  });

  // src/components/SearchBar/SearchBar.tsx
  var import_react10 = __toESM(require_react());
  var import_jsx_runtime8 = __toESM(require_jsx_runtime()), SearchBar = (0, import_react10.forwardRef)(
    function({
      value,
      defaultValue,
      onChange,
      placeholder = "Search",
      onInput,
      onSubmit,
      onCancel,
      className,
      ...rest
    }, ref) {
      let [current, setCurrent] = useControllableState({
        value,
        defaultValue: defaultValue != null ? defaultValue : "",
        onChange
      }), [focused, setFocused] = (0, import_react10.useState)(!1), wrapperRef = (0, import_react10.useRef)(null), innerRef = (0, import_react10.useRef)(null), setRefs = (node) => {
        innerRef.current = node, typeof ref == "function" ? ref(node) : ref && (ref.current = node);
      }, handleCancel = () => {
        var _a;
        setCurrent(""), setFocused(!1), (_a = innerRef.current) == null || _a.blur(), onCancel == null || onCancel();
      };
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
        "div",
        {
          ref: wrapperRef,
          role: "search",
          className: cn("ios27-searchbar", focused && "is-focused", className),
          onBlur: (e) => {
            var _a;
            (_a = wrapperRef.current) != null && _a.contains(e.relatedTarget) || setFocused(!1);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "ios27-searchbar-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { size: "sm", className: "ios27-searchbar-icon text-tertiary", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("svg", { viewBox: "0 0 16 16", width: "16", height: "16", fill: "none", "aria-hidden": "true", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("circle", { cx: "7", cy: "7", r: "5", stroke: "currentColor", strokeWidth: "1.5" }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  "line",
                  {
                    x1: "10.8",
                    y1: "10.8",
                    x2: "14",
                    y2: "14",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    strokeLinecap: "round"
                  }
                )
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "input",
                {
                  ref: setRefs,
                  type: "search",
                  className: "ios27-searchbar-input text-body",
                  value: current,
                  placeholder,
                  onFocus: () => setFocused(!0),
                  onChange: (e) => {
                    let next = e.currentTarget.value;
                    setCurrent(next), onInput == null || onInput(next);
                  },
                  onKeyDown: (e) => {
                    e.key === "Enter" && (onSubmit == null || onSubmit(current));
                  },
                  ...rest
                }
              )
            ] }),
            focused && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                className: "ios27-searchbar-cancel text-body",
                onMouseDown: (e) => e.preventDefault(),
                onClick: handleCancel,
                children: "Cancel"
              }
            )
          ]
        }
      );
    }
  );

  // src/components/SegmentedControl/SegmentedControl.tsx
  var import_react11 = __toESM(require_react());
  var import_jsx_runtime9 = __toESM(require_jsx_runtime()), SegmentedControl = (0, import_react11.forwardRef)(
    function({ segments, selected, defaultSelected, onChange, className, ...rest }, ref) {
      let [value, setValue] = useControllableState({
        value: selected,
        defaultValue: defaultSelected != null ? defaultSelected : 0,
        onChange
      }), buttonsRef = (0, import_react11.useRef)([]), select = (index) => {
        index !== value && setValue(index);
      }, focusIndex = (index) => {
        var _a;
        let count = segments.length;
        if (count === 0) return;
        let next = (index % count + count) % count;
        (_a = buttonsRef.current[next]) == null || _a.focus(), select(next);
      }, handleKeyDown = (event, index) => {
        switch (event.key) {
          case "ArrowRight":
          case "ArrowDown":
            event.preventDefault(), focusIndex(index + 1);
            break;
          case "ArrowLeft":
          case "ArrowUp":
            event.preventDefault(), focusIndex(index - 1);
            break;
          case "Home":
            event.preventDefault(), focusIndex(0);
            break;
          case "End":
            event.preventDefault(), focusIndex(segments.length - 1);
            break;
          default:
            break;
        }
      };
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { ref, role: "tablist", className: cn("ios27-segmented", className), ...rest, children: segments.map((label, index) => {
        let isActive = index === value;
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": isActive,
            tabIndex: isActive ? 0 : -1,
            ref: (node) => {
              buttonsRef.current[index] = node;
            },
            className: cn(
              "ios27-segmented-item",
              "text-subheadline",
              isActive && "is-active"
            ),
            onClick: () => select(index),
            onKeyDown: (event) => handleKeyDown(event, index),
            children: label
          },
          label
        );
      }) });
    }
  );

  // src/components/Sheet/Sheet.tsx
  var import_react12 = __toESM(require_react());
  var import_jsx_runtime10 = __toESM(require_jsx_runtime()), DISMISS_THRESHOLD = 150;
  function Sheet({
    open: openProp,
    defaultOpen = !1,
    onChange,
    grabber = !0,
    detent = "large",
    title,
    leading,
    trailing,
    children,
    onClose,
    className,
    style,
    ...rest
  }) {
    let [open, setOpen] = useControllableState({
      value: openProp,
      defaultValue: defaultOpen,
      onChange
    }), [startY, setStartY] = (0, import_react12.useState)(0), [offsetY, setOffsetY] = (0, import_react12.useState)(0), [dragging, setDragging] = (0, import_react12.useState)(!1), titleId = (0, import_react12.useId)(), close = () => {
      setOpen(!1), onClose == null || onClose();
    }, dialogRef = useFocusTrap(open, {
      onEscape: close,
      restoreFocus: !0,
      initialFocus: "container"
    });
    if (!open) return null;
    let handleDragStart = (e) => {
      e.target.closest("button, a, input, select, textarea") || (e.currentTarget.setPointerCapture(e.pointerId), setDragging(!0), setStartY(e.clientY), setOffsetY(0));
    }, handleDragMove = (e) => {
      dragging && setOffsetY(Math.max(0, e.clientY - startY));
    }, handleDragEnd = (e) => {
      dragging && (e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), setDragging(!1), offsetY > DISMISS_THRESHOLD && close(), setOffsetY(0));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ios27-sheet-backdrop", onClick: close, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
      "div",
      {
        ref: dialogRef,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": title != null ? titleId : void 0,
        className: cn(
          "ios27-sheet",
          `ios27-sheet--${detent}`,
          dragging && "is-dragging",
          "glass",
          className
        ),
        onClick: (e) => e.stopPropagation(),
        ...rest,
        style: { ...style, transform: `translateY(${offsetY}px)` },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
            "div",
            {
              className: "ios27-sheet-handle",
              onPointerDown: handleDragStart,
              onPointerMove: handleDragMove,
              onPointerUp: handleDragEnd,
              onPointerCancel: handleDragEnd,
              children: [
                grabber && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ios27-sheet-grabber", "aria-hidden": "true" }),
                (title != null || leading != null || trailing != null) && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "ios27-sheet-header", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ios27-sheet-header-leading", children: leading }),
                  title != null ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { id: titleId, className: "ios27-sheet-title text-headline", children: title }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ios27-sheet-header-trailing", children: trailing })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ios27-sheet-content", children })
        ]
      }
    ) }) });
  }

  // src/components/Slider/Slider.tsx
  var import_react13 = __toESM(require_react());
  var import_jsx_runtime11 = __toESM(require_jsx_runtime()), Slider = (0, import_react13.forwardRef)(function({
    value,
    defaultValue,
    min = 0,
    max = 100,
    step = 1,
    disabled = !1,
    leading,
    trailing,
    onChange,
    className,
    ...rest
  }, ref) {
    let [current, setValue] = useControllableState({
      value,
      defaultValue: defaultValue != null ? defaultValue : min,
      onChange
    });
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
      "div",
      {
        className: cn("ios27-slider", disabled && "is-disabled", className),
        style: { "--ios27-slider-fill": String(max > min ? (current - min) / (max - min) : 0) },
        children: [
          leading != null && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "ios27-slider-leading", children: leading }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "input",
            {
              ref,
              type: "range",
              className: "ios27-slider-input",
              value: current,
              min,
              max,
              step,
              disabled,
              onChange: (event) => setValue(event.currentTarget.valueAsNumber),
              ...rest
            }
          ),
          trailing != null && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "ios27-slider-trailing", children: trailing })
        ]
      }
    );
  });

  // src/components/TabBar/TabBar.tsx
  var import_react14 = __toESM(require_react());
  var import_jsx_runtime12 = __toESM(require_jsx_runtime()), TabBar = (0, import_react14.forwardRef)(function({ items, active, defaultActive, onChange, minimized = !1, onExpand, className, ...rest }, ref) {
    var _a, _b;
    let fallback = (_b = (_a = items[0]) == null ? void 0 : _a.id) != null ? _b : "", [value, setValue] = useControllableState({
      value: active,
      defaultValue: defaultActive != null ? defaultActive : fallback,
      onChange
    }), buttonsRef = (0, import_react14.useRef)([]), main = items.filter((i) => i.role !== "search"), search = items.filter((i) => i.role === "search"), ordered = [...main, ...search], select = (id) => {
      id !== value && setValue(id);
    }, focusIndex = (index) => {
      var _a2;
      let count = ordered.length;
      if (count === 0) return;
      let next = (index % count + count) % count, target = ordered[next];
      target && ((_a2 = buttonsRef.current[next]) == null || _a2.focus(), select(target.id));
    }, handleKeyDown = (event, index) => {
      let map = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: ordered.length - 1 };
      event.key in map && (event.preventDefault(), focusIndex(map[event.key]));
    }, tab = (item, index, compact) => {
      let isActive = item.id === value, badgeText = item.badge == null ? null : item.badge === "!" ? "!" : item.badge > 99 ? "99+" : String(item.badge);
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": isActive,
          "aria-label": compact || badgeText ? `${item.label}${badgeText ? `, ${badgeText === "!" ? "needs attention" : `${badgeText} new`}` : ""}` : void 0,
          tabIndex: isActive ? 0 : -1,
          ref: (node) => {
            buttonsRef.current[index] = node;
          },
          className: cn("ios27-tabbar-item", isActive && "is-active", item.role === "search" && "ios27-tabbar-item--search"),
          onClick: () => {
            minimized && item.role !== "search" && (onExpand == null || onExpand()), select(item.id);
          },
          onKeyDown: (event) => handleKeyDown(event, index),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "ios27-tabbar-symbol", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { className: "ios27-tabbar-icon", size: "lg", children: item.icon }),
              badgeText && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "ios27-badge ios27-tabbar-badge", "aria-hidden": "true", children: badgeText })
            ] }),
            !compact && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "ios27-tabbar-label text-tab-label", children: item.label })
          ]
        },
        item.id
      );
    }, shownMain = minimized ? main.filter((i) => i.id === value).concat(main.some((i) => i.id === value) ? [] : main.slice(0, 1)) : main;
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("nav", { ref, role: "tablist", className: cn("ios27-tabbar", minimized && "is-minimized", className), ...rest, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { role: "none", className: "ios27-tabbar-group glass", children: shownMain.map((item) => tab(item, ordered.indexOf(item), minimized)) }),
      search.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { role: "none", className: "ios27-tabbar-group ios27-tabbar-group--search glass", children: search.map((item) => tab(item, ordered.indexOf(item), !0)) })
    ] });
  });

  // src/components/TextField/TextField.tsx
  var import_react15 = __toESM(require_react());
  var import_jsx_runtime13 = __toESM(require_jsx_runtime()), TextField = (0, import_react15.forwardRef)(
    function({
      value,
      defaultValue,
      onChange,
      label,
      placeholder = "",
      type = "text",
      disabled = !1,
      clearable = !1,
      id,
      className,
      ...rest
    }, ref) {
      let [current, setCurrent] = useControllableState({
        value,
        defaultValue: defaultValue != null ? defaultValue : "",
        onChange
      }), generatedId = (0, import_react15.useId)(), inputId = id != null ? id : generatedId, innerRef = (0, import_react15.useRef)(null), setRefs = (node) => {
        innerRef.current = node, typeof ref == "function" ? ref(node) : ref && (ref.current = node);
      }, showClear = clearable && current.length > 0 && !disabled, handleClear = () => {
        var _a;
        setCurrent(""), (_a = innerRef.current) == null || _a.focus();
      };
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: cn("ios27-textfield", disabled && "ios27-textfield--disabled", className), children: [
        label != null && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("label", { className: "ios27-textfield-label text-subheadline text-secondary", htmlFor: inputId, children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "ios27-textfield-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            "input",
            {
              ref: setRefs,
              id: inputId,
              className: "ios27-textfield-input text-body",
              type,
              value: current,
              placeholder,
              disabled,
              onChange: (e) => setCurrent(e.currentTarget.value),
              ...rest
            }
          ),
          showClear && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            "button",
            {
              type: "button",
              className: "ios27-textfield-clear",
              "aria-label": "Clear",
              onClick: handleClear,
              tabIndex: -1,
              children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { "aria-hidden": "true", children: "\xD7" })
            }
          )
        ] })
      ] });
    }
  );

  // src/components/Toggle/Toggle.tsx
  var import_react16 = __toESM(require_react());
  var import_jsx_runtime14 = __toESM(require_jsx_runtime()), Toggle = (0, import_react16.forwardRef)(function({
    checked,
    defaultChecked = !1,
    disabled = !1,
    label,
    onChange,
    onClick,
    className,
    ...rest
  }, ref) {
    let [isChecked, setChecked] = useControllableState({
      value: checked,
      defaultValue: defaultChecked,
      onChange
    }), labelId = (0, import_react16.useId)(), hasLabel = label != null && label !== !1, button = /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
      "button",
      {
        ref,
        type: "button",
        role: "switch",
        "aria-checked": isChecked,
        "aria-labelledby": hasLabel ? labelId : void 0,
        disabled,
        className: cn("ios27-toggle", isChecked && "is-checked", className),
        ...rest,
        onClick: (event) => {
          onClick == null || onClick(event), event.defaultPrevented || setChecked(!isChecked);
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "ios27-toggle-thumb", "aria-hidden": "true" })
      }
    );
    return hasLabel ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("label", { className: "ios27-toggle-wrapper", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { id: labelId, className: "ios27-toggle-label text-body", children: label }),
      button
    ] }) : button;
  });

  // src/components/Toolbar/Toolbar.tsx
  var import_react17 = __toESM(require_react());
  var import_jsx_runtime15 = __toESM(require_jsx_runtime()), ToolbarGroup = (0, import_react17.forwardRef)(function({ children, className, ...rest }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { ref, role: "group", className: cn("ios27-toolbar-group", "glass-control", className), ...rest, children });
  }), COLLAPSE_THRESHOLD = 44, Toolbar = (0, import_react17.forwardRef)(function({ title, largeTitle = !1, scrollY = 0, leading, trailing, className, ...rest }, ref) {
    let collapsed = scrollY > COLLAPSE_THRESHOLD, showLargeTitle = largeTitle && !collapsed;
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
      "header",
      {
        ref,
        className: cn(
          "ios27-toolbar",
          collapsed && "ios27-toolbar--collapsed",
          className
        ),
        ...rest,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "ios27-toolbar-bar", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "ios27-toolbar-leading", children: leading }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "ios27-toolbar-title text-headline", children: title }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "ios27-toolbar-trailing", children: trailing })
          ] }),
          showLargeTitle && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "ios27-toolbar-large-title text-large-title emphasized", children: title })
        ]
      }
    );
  });

  // src/components/ActionSheet/ActionSheet.tsx
  var import_react18 = __toESM(require_react());
  var import_jsx_runtime16 = __toESM(require_jsx_runtime());
  function ActionSheet({
    open: openProp,
    defaultOpen = !1,
    onChange,
    title,
    message,
    actions,
    cancelLabel = "Cancel",
    onCancel,
    className,
    ...rest
  }) {
    let [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange }), titleId = (0, import_react18.useId)(), messageId = (0, import_react18.useId)(), cancel = () => {
      setOpen(!1), onCancel == null || onCancel();
    }, dialogRef = useFocusTrap(open, { onEscape: cancel, restoreFocus: !0, initialFocus: "container" });
    if (!open) return null;
    let ordered = [
      ...actions.filter((a) => a.style === "destructive"),
      ...actions.filter((a) => a.style !== "destructive")
    ], choose = (action) => {
      action.onClick(), setOpen(!1);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "ios27-action-sheet-backdrop", onClick: cancel, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
      "div",
      {
        ref: dialogRef,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": title != null ? titleId : void 0,
        "aria-describedby": message != null ? messageId : void 0,
        className: cn("ios27-action-sheet", "glass", className),
        onClick: (e) => e.stopPropagation(),
        ...rest,
        children: [
          (title != null || message != null) && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "ios27-action-sheet-header", children: [
            title != null && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h2", { id: titleId, className: "ios27-action-sheet-title text-footnote emphasized", children: title }),
            message != null && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { id: messageId, className: "ios27-action-sheet-message text-footnote text-secondary", children: message })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "ios27-action-sheet-actions", children: [
            ordered.map((action, i) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              "button",
              {
                type: "button",
                disabled: action.disabled,
                className: cn(
                  "ios27-action-sheet-action",
                  "text-body",
                  action.style === "destructive" && "ios27-action-sheet-action--destructive"
                ),
                onClick: () => choose(action),
                children: action.label
              },
              `${action.label}-${i}`
            )),
            cancelLabel != null && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              "button",
              {
                type: "button",
                className: "ios27-action-sheet-action ios27-action-sheet-action--cancel text-body",
                onClick: cancel,
                children: cancelLabel
              }
            )
          ] })
        ]
      }
    ) }) });
  }

  // src/components/ActivityIndicator/ActivityIndicator.tsx
  var import_react19 = __toESM(require_react());
  var import_jsx_runtime17 = __toESM(require_jsx_runtime()), ActivityIndicator = (0, import_react19.forwardRef)(function({ size = "regular", label, className, "aria-label": ariaLabel = "In progress", ...rest }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { ref, role: "status", "aria-label": label != null ? label : ariaLabel, className: cn("ios27-activity", `ios27-activity--${size}`, className), ...rest, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "ios27-activity-spinner", "aria-hidden": "true", children: Array.from({ length: 8 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "ios27-activity-spoke", style: { transform: `rotate(${i * 45}deg)`, opacity: 0.25 + 0.75 * i / 7 } }, i)) }),
      label != null && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "ios27-activity-label text-footnote text-secondary", children: label })
    ] });
  });

  // src/components/Badge/Badge.tsx
  var import_react20 = __toESM(require_react());
  var import_jsx_runtime18 = __toESM(require_jsx_runtime()), Badge = (0, import_react20.forwardRef)(function({ count, alert = !1, max = 99, label, className, ...rest }, ref) {
    if (!alert && (count == null || count <= 0)) return null;
    let text = alert ? "!" : count > max ? `${max}+` : String(count);
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { ref, className: cn("ios27-badge", className), role: "status", "aria-label": label != null ? label : alert ? "Needs attention" : text, ...rest, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { "aria-hidden": "true", children: text }) });
  });

  // src/components/DisclosureGroup/DisclosureGroup.tsx
  var import_react21 = __toESM(require_react());
  var import_jsx_runtime19 = __toESM(require_jsx_runtime()), DisclosureGroup = (0, import_react21.forwardRef)(function({ label, leading, expanded, defaultExpanded = !1, onChange, children, className, ...rest }, ref) {
    let [open, setOpen] = useControllableState({ value: expanded, defaultValue: defaultExpanded, onChange }), id = (0, import_react21.useId)(), panelRef = (0, import_react21.useRef)(null);
    return (0, import_react21.useEffect)(() => {
      var _a;
      (_a = panelRef.current) == null || _a.toggleAttribute("inert", !open);
    }, [open]), /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { ref, className: cn("ios27-disclosure", open && "is-expanded", className), ...rest, children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", id: `${id}-h`, className: "ios27-disclosure-header ios27-list-row", "aria-expanded": open, "aria-controls": `${id}-c`, onClick: () => setOpen(!open), children: [
        leading != null && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "ios27-list-row-leading", children: leading }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "ios27-list-row-content text-body", children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("svg", { className: "ios27-disclosure-chevron", width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("path", { d: "m9 5 7 7-7 7" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { id: `${id}-c`, role: "region", "aria-labelledby": `${id}-h`, ref: panelRef, className: "ios27-disclosure-panel", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "ios27-disclosure-inner", children }) })
    ] });
  });

  // src/components/EmptyState/EmptyState.tsx
  var import_react22 = __toESM(require_react());
  var import_jsx_runtime20 = __toESM(require_jsx_runtime()), EmptyState = (0, import_react22.forwardRef)(function({ icon, title, description, actions, className, ...rest }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("section", { ref, className: cn("ios27-empty", className), ...rest, children: [
      icon != null && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "ios27-empty-icon", "aria-hidden": "true", children: icon }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("h2", { className: "ios27-empty-title text-title2 emphasized", children: title }),
      description != null && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "ios27-empty-description text-subheadline text-secondary", children: description }),
      actions != null && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "ios27-empty-actions", children: actions })
    ] });
  });

  // src/components/Menu/Menu.tsx
  var import_react24 = __toESM(require_react());

  // src/components/Menu/FloatingMenu.tsx
  var import_react23 = __toESM(require_react());
  var import_jsx_runtime21 = __toESM(require_jsx_runtime());
  function FloatingMenu({ open, anchor, groups, layout = "large", selectable = !1, label, onClose }) {
    var _a, _b, _c, _d;
    let menuRef = useFocusTrap(open, { onEscape: onClose, restoreFocus: !0 }), [pos, setPos] = (0, import_react23.useState)(null), itemRefs = (0, import_react23.useRef)([]), root = useOverlayRoot();
    if ((0, import_react23.useLayoutEffect)(() => {
      if (!open || !anchor || !menuRef.current) return;
      let m = menuRef.current, p = placeBeside(anchor.getBoundingClientRect(), { width: m.offsetWidth, height: m.offsetHeight }, 8, 16, root);
      setPos({ top: p.top, left: p.left, origin: `${p.originY} ${p.originX}` });
    }, [open, anchor, root]), !open) return null;
    let tileCount = layout === "medium" ? 3 : layout === "small" ? 4 : 0, first = (_b = (_a = groups[0]) == null ? void 0 : _a.items) != null ? _b : [], tiles = tileCount ? first.slice(0, tileCount) : [], listGroups = tileCount ? [{ items: first.slice(tileCount) }, ...groups.slice(1)].filter((g) => g.items.length > 0) : groups, index = -1, select = (item) => {
      item.disabled || (item.onClick(), onClose());
    }, focusItem = (i) => {
      var _a2;
      let list = itemRefs.current.filter(Boolean);
      list.length && ((_a2 = list[(i % list.length + list.length) % list.length]) == null || _a2.focus());
    }, onKeyDown = (e) => {
      let list = itemRefs.current.filter(Boolean), current = list.findIndex((el) => el === document.activeElement);
      e.key === "ArrowDown" || e.key === "ArrowRight" ? (e.preventDefault(), focusItem(current + 1)) : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (e.preventDefault(), focusItem(current < 0 ? list.length - 1 : current - 1)) : e.key === "Home" ? (e.preventDefault(), focusItem(0)) : e.key === "End" && (e.preventDefault(), focusItem(list.length - 1));
    };
    itemRefs.current = [];
    let role = selectable ? "menuitemradio" : "menuitem";
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "ios27-context-menu-backdrop", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
      "div",
      {
        ref: menuRef,
        role: "menu",
        "aria-label": label,
        "aria-orientation": "vertical",
        className: cn("ios27-context-menu", "ios27-menu", "glass"),
        style: { top: (_c = pos == null ? void 0 : pos.top) != null ? _c : -9999, left: (_d = pos == null ? void 0 : pos.left) != null ? _d : -9999, transformOrigin: pos == null ? void 0 : pos.origin },
        onClick: (e) => e.stopPropagation(),
        onKeyDown,
        children: [
          tiles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: cn("ios27-menu-tiles", `ios27-menu-tiles--${layout}`), children: tiles.map((item) => {
            index += 1;
            let i = index;
            return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
              "button",
              {
                type: "button",
                role,
                "aria-label": layout === "small" ? item.label : void 0,
                disabled: item.disabled,
                ref: (n) => {
                  itemRefs.current[i] = n;
                },
                className: cn("ios27-menu-tile", item.destructive && "ios27-context-menu-item--destructive"),
                onClick: () => select(item),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "ios27-menu-tile-icon", "aria-hidden": "true", children: item.icon }),
                  layout === "medium" && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "ios27-menu-tile-label text-caption1", children: item.label })
                ]
              },
              `t-${item.label}`
            );
          }) }),
          listGroups.map((group, gi) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "ios27-context-menu-group", children: [
            (gi > 0 || tiles.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "ios27-context-menu-separator", role: "separator" }),
            group.items.map((item) => {
              index += 1;
              let i = index;
              return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
                "button",
                {
                  type: "button",
                  role,
                  "aria-checked": selectable ? !!item.checked : void 0,
                  disabled: item.disabled,
                  ref: (n) => {
                    itemRefs.current[i] = n;
                  },
                  className: cn("ios27-context-menu-item", "text-body", item.destructive && "ios27-context-menu-item--destructive"),
                  onClick: () => select(item),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "ios27-context-menu-label", children: item.label }),
                    selectable ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "ios27-context-menu-icon ios27-menu-check", "aria-hidden": "true", children: item.checked ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.6", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("path", { d: "M5 12.5l4.5 4.5L19 7.5" }) }) : null }) : item.icon != null && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "ios27-context-menu-icon", "aria-hidden": "true", children: item.icon })
                  ]
                },
                item.label
              );
            })
          ] }, gi))
        ]
      }
    ) }) });
  }

  // src/components/Menu/Menu.tsx
  var import_jsx_runtime22 = __toESM(require_jsx_runtime());
  function Menu({ children, groups, layout = "large", open: openProp, defaultOpen = !1, onChange, label, className, ...rest }) {
    let [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange }), [anchor, setAnchor] = (0, import_react24.useState)(null);
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
        "span",
        {
          ref: setAnchor,
          className: cn("ios27-menu-trigger", className),
          "aria-haspopup": "menu",
          "aria-expanded": open,
          onClick: () => setOpen(!open),
          ...rest,
          children
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(FloatingMenu, { open, anchor, groups, layout, label, onClose: () => setOpen(!1) })
    ] });
  }

  // src/components/PageControl/PageControl.tsx
  var import_react25 = __toESM(require_react());
  var import_jsx_runtime23 = __toESM(require_jsx_runtime()), PageControl = (0, import_react25.forwardRef)(function({ count, page, defaultPage = 0, onChange, background = "automatic", maxVisible = 10, className, "aria-label": ariaLabel, ...rest }, ref) {
    let [current, setCurrent] = useControllableState({ value: page, defaultValue: defaultPage, onChange }), scrubbing = (0, import_react25.useRef)(!1), moved = (0, import_react25.useRef)(!1), trackRef = (0, import_react25.useRef)(null), dotsRef = (0, import_react25.useRef)([]), go = (n, focus = !1) => {
      var _a;
      let next = Math.max(0, Math.min(count - 1, n));
      next !== current && setCurrent(next), focus && ((_a = dotsRef.current[next]) == null || _a.focus());
    }, visible = Math.min(count, maxVisible), start = Math.max(0, Math.min(count - visible, current - Math.floor(visible / 2))), fromPointer = (e) => {
      let track = trackRef.current;
      if (!track) return;
      let r2 = track.getBoundingClientRect(), f = Math.max(0, Math.min(0.999, (e.clientX - r2.left) / r2.width));
      go(start + Math.floor(f * visible));
    }, onKeyDown = (e) => {
      e.key === "ArrowRight" ? (e.preventDefault(), go(current + 1, !0)) : e.key === "ArrowLeft" ? (e.preventDefault(), go(current - 1, !0)) : e.key === "Home" ? (e.preventDefault(), go(0, !0)) : e.key === "End" && (e.preventDefault(), go(count - 1, !0));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      "div",
      {
        ref,
        role: "group",
        "aria-label": ariaLabel != null ? ariaLabel : "Pages",
        className: cn("ios27-pagecontrol", `ios27-pagecontrol--${background}`, background === "prominent" && "glass-control", className),
        onKeyDown,
        ...rest,
        children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
          "div",
          {
            ref: trackRef,
            className: "ios27-pagecontrol-track",
            onPointerDown: (e) => {
              var _a;
              background !== "minimal" && (scrubbing.current = !0, moved.current = !1, e.currentTarget.setPointerCapture(e.pointerId), (_a = e.currentTarget.parentElement) == null || _a.classList.add("is-scrubbing"));
            },
            onPointerMove: (e) => {
              scrubbing.current && (moved.current = !0, fromPointer(e));
            },
            onPointerUp: (e) => {
              var _a;
              scrubbing.current && !moved.current && e.button === 0 && fromPointer(e), scrubbing.current = !1, (_a = e.currentTarget.parentElement) == null || _a.classList.remove("is-scrubbing");
            },
            onPointerCancel: (e) => {
              var _a;
              scrubbing.current = !1, (_a = e.currentTarget.parentElement) == null || _a.classList.remove("is-scrubbing");
            },
            children: Array.from({ length: visible }, (_, k) => {
              let i = start + k, edge = count > visible && (k === 0 && start > 0 || k === visible - 1 && start + visible < count);
              return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                "button",
                {
                  type: "button",
                  ref: (n) => {
                    dotsRef.current[i] = n;
                  },
                  "aria-label": `Page ${i + 1} of ${count}`,
                  "aria-current": i === current ? "page" : void 0,
                  tabIndex: i === current ? 0 : -1,
                  className: cn("ios27-pagecontrol-dot", i === current && "is-current", edge && "is-edge"),
                  onClick: () => go(i)
                },
                i
              );
            })
          }
        )
      }
    );
  });

  // src/components/Picker/Picker.tsx
  var import_react26 = __toESM(require_react());
  var import_jsx_runtime24 = __toESM(require_jsx_runtime());
  function Picker({ options, value, defaultValue, onChange, label, variant = "plain", disabled, className, ...rest }) {
    var _a, _b;
    let [current, setCurrent] = useControllableState({ value, defaultValue: defaultValue != null ? defaultValue : (_a = options[0]) == null ? void 0 : _a.value, onChange }), [open, setOpen] = useControllableState({ defaultValue: !1 }), ref = (0, import_react26.useRef)(null), labelId = (0, import_react26.useId)(), selected = options.find((o) => o.value === current), button = /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
      "button",
      {
        ref,
        type: "button",
        disabled,
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-labelledby": label != null ? `${labelId} ${labelId}-v` : void 0,
        className: cn("ios27-picker", `ios27-picker--${variant}`, "text-body", className),
        onClick: () => setOpen(!open),
        ...rest,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { id: `${labelId}-v`, children: (_b = selected == null ? void 0 : selected.label) != null ? _b : "" }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("svg", { className: "ios27-picker-chevrons", width: "12", height: "14", viewBox: "0 0 12 14", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("path", { d: "M3 5l3-3 3 3M3 9l3 3 3-3" }) })
        ]
      }
    );
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      label != null ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("span", { className: "ios27-picker-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { id: labelId, className: "ios27-picker-label", children: label }),
        button
      ] }) : button,
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        FloatingMenu,
        {
          open,
          anchor: ref.current,
          selectable: !0,
          groups: [{ items: options.map((o) => ({ label: o.label, checked: o.value === current, onClick: () => setCurrent(o.value) })) }],
          onClose: () => setOpen(!1)
        }
      )
    ] });
  }

  // src/components/Popover/Popover.tsx
  var import_react27 = __toESM(require_react());
  var import_jsx_runtime25 = __toESM(require_jsx_runtime());
  function Popover({ children, content, title, open: openProp, defaultOpen = !1, onChange, width = 280, compactBreakpoint = 600, className, ...rest }) {
    var _a, _b;
    let [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange }), anchorRef = (0, import_react27.useRef)(null), close = () => setOpen(!1), panelRef = useFocusTrap(open, { onEscape: close, restoreFocus: !0, initialFocus: "container" }), [pos, setPos] = (0, import_react27.useState)(null), [compact, setCompact] = (0, import_react27.useState)(!1), titleId = (0, import_react27.useId)(), root = useOverlayRoot();
    return (0, import_react27.useEffect)(() => {
      if (!open) return;
      let update = () => setCompact((root ? root.clientWidth : window.innerWidth) < compactBreakpoint);
      return update(), window.addEventListener("resize", update), () => window.removeEventListener("resize", update);
    }, [open, compactBreakpoint, root]), (0, import_react27.useLayoutEffect)(() => {
      if (!open || compact || !anchorRef.current || !panelRef.current) return;
      let el = panelRef.current, p = placeBeside(anchorRef.current.getBoundingClientRect(), { width: el.offsetWidth, height: el.offsetHeight }, 10, 20, root);
      setPos({ top: p.top, left: p.left, origin: `${p.originY} ${p.originX}` });
    }, [open, compact, root]), /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        "span",
        {
          ref: anchorRef,
          className: cn("ios27-popover-trigger", className),
          "aria-haspopup": "dialog",
          "aria-expanded": open,
          onClick: () => setOpen(!open),
          ...rest,
          children
        }
      ),
      open && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: cn("ios27-popover-backdrop", compact && "ios27-popover-backdrop--compact"), onClick: close, children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
        "div",
        {
          ref: panelRef,
          role: "dialog",
          "aria-labelledby": title != null ? titleId : void 0,
          className: cn("ios27-popover", compact && "ios27-popover--compact", "glass"),
          style: compact ? void 0 : { width, top: (_a = pos == null ? void 0 : pos.top) != null ? _a : -9999, left: (_b = pos == null ? void 0 : pos.left) != null ? _b : -9999, transformOrigin: pos == null ? void 0 : pos.origin },
          onClick: (e) => e.stopPropagation(),
          children: [
            compact && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "ios27-sheet-grabber", "aria-hidden": "true" }),
            title != null && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("h2", { id: titleId, className: "ios27-popover-title text-headline", children: title }),
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "ios27-popover-content", children: content })
          ]
        }
      ) }) })
    ] });
  }

  // src/components/ProgressBar/ProgressBar.tsx
  var import_react28 = __toESM(require_react());
  var import_jsx_runtime26 = __toESM(require_jsx_runtime()), ProgressBar = (0, import_react28.forwardRef)(function({ value, label, description, className, ...rest }, ref) {
    let id = (0, import_react28.useId)(), pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { ref, className: cn("ios27-progress", className), ...rest, children: [
      label != null && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { id, className: "ios27-progress-label text-footnote", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
        "div",
        {
          className: "ios27-progress-track",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": pct,
          "aria-labelledby": label != null ? id : void 0,
          children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "ios27-progress-fill", style: { width: `${pct}%` } })
        }
      ),
      description != null && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "ios27-progress-description text-footnote text-secondary", children: description })
    ] });
  });

  // src/components/Sidebar/Sidebar.tsx
  var import_react29 = __toESM(require_react());
  var import_jsx_runtime27 = __toESM(require_jsx_runtime()), Sidebar = (0, import_react29.forwardRef)(function({ title, sections, selected, defaultSelected, onChange, className, ...rest }, ref) {
    var _a, _b, _c;
    let first = (_c = (_b = (_a = sections[0]) == null ? void 0 : _a.items[0]) == null ? void 0 : _b.id) != null ? _c : "", [value, setValue] = useControllableState({ value: selected, defaultValue: defaultSelected != null ? defaultSelected : first, onChange }), [open, setOpen] = (0, import_react29.useState)({}), row = (item, depth) => {
      var _a2, _b2;
      let isSelected = item.id === value, hasChildren = !!((_a2 = item.children) != null && _a2.length), expanded = (_b2 = open[item.id]) != null ? _b2 : !0;
      return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: cn("ios27-sidebar-row", isSelected && "is-selected", depth > 0 && "is-nested"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
            "button",
            {
              type: "button",
              className: "ios27-sidebar-item text-body",
              "aria-current": isSelected ? "page" : void 0,
              onClick: () => setValue(item.id),
              children: [
                item.icon != null && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "ios27-sidebar-icon", "aria-hidden": "true", children: item.icon }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "ios27-sidebar-label", children: item.label }),
                item.accessory != null && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "ios27-sidebar-accessory text-subheadline", children: item.accessory })
              ]
            }
          ),
          hasChildren && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
            "button",
            {
              type: "button",
              className: cn("ios27-sidebar-toggle", expanded && "is-expanded"),
              "aria-expanded": expanded,
              "aria-label": `${expanded ? "Collapse" : "Expand"} ${item.label}`,
              onClick: () => setOpen({ ...open, [item.id]: !expanded }),
              children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("path", { d: "m9 5 7 7-7 7" }) })
            }
          )
        ] }),
        hasChildren && expanded && depth === 0 && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("ul", { className: "ios27-sidebar-list", children: item.children.map((c) => row(c, 1)) })
      ] }, item.id);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("nav", { ref, className: cn("ios27-sidebar-nav", className), ...rest, children: [
      title != null && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "ios27-sidebar-title text-title2 emphasized", children: title }),
      sections.map((section, si) => {
        var _a2;
        return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "ios27-sidebar-section", children: [
          section.title != null && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h3", { className: "ios27-sidebar-heading text-headline", children: section.title }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("ul", { className: "ios27-sidebar-list", children: section.items.map((item) => row(item, 0)) })
        ] }, (_a2 = section.title) != null ? _a2 : si);
      })
    ] });
  });

  // src/components/Stepper/Stepper.tsx
  var import_react30 = __toESM(require_react());
  var import_jsx_runtime28 = __toESM(require_jsx_runtime()), Stepper = (0, import_react30.forwardRef)(function({ value, defaultValue, onChange, min = 0, max = 10, step = 1, label, formatValue, hideValue = !1, disabled, className, ...rest }, ref) {
    let [current, setCurrent] = useControllableState({ value, defaultValue: defaultValue != null ? defaultValue : min, onChange }), id = (0, import_react30.useId)(), set = (n) => setCurrent(Math.max(min, Math.min(max, Math.round(n / step) * step)));
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { ref, role: "group", "aria-labelledby": label != null ? id : void 0, className: cn("ios27-stepper-field", disabled && "is-disabled", className), ...rest, children: [
      label != null && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { id, className: "ios27-stepper-label text-body", children: label }),
      !hideValue && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "ios27-stepper-value text-body", "aria-live": "polite", children: formatValue ? formatValue(current) : current }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("span", { className: "ios27-stepper", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { type: "button", "aria-label": "Decrease", className: "ios27-stepper-button", disabled: disabled || current <= min, onClick: () => set(current - step), children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M5 12h14" }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "ios27-stepper-divider", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { type: "button", "aria-label": "Increase", className: "ios27-stepper-button", disabled: disabled || current >= max, onClick: () => set(current + step), children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M12 5v14M5 12h14" }) }) })
      ] })
    ] });
  });

  // src/components/Device/Device.tsx
  var import_react31 = __toESM(require_react());
  var import_jsx_runtime29 = __toESM(require_jsx_runtime());
  function StatusGlyphs() {
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("span", { className: "ios27-device-status-glyphs", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("svg", { width: "19", height: "12", viewBox: "0 0 19 12", fill: "currentColor", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("rect", { x: "0", y: "7.5", width: "3.2", height: "4.5", rx: "0.9" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("rect", { x: "5.1", y: "5.2", width: "3.2", height: "6.8", rx: "0.9" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("rect", { x: "10.2", y: "2.7", width: "3.2", height: "9.3", rx: "0.9" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("rect", { x: "15.3", y: "0", width: "3.2", height: "12", rx: "0.9" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("svg", { width: "17", height: "12", viewBox: "0 0 17 12", fill: "currentColor", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("path", { d: "M8.5 2.4c2.4 0 4.6.9 6.3 2.5.2.2.5.2.7 0l1.2-1.2c.2-.2.2-.5 0-.7A11.2 11.2 0 0 0 8.5 0C5.3 0 2.4 1.2.3 3c-.2.2-.2.5 0 .7L1.5 5c.2.2.5.2.7 0a9 9 0 0 1 6.3-2.5Z" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("path", { d: "M8.5 6.3c1.3 0 2.5.5 3.5 1.3.2.2.5.2.7 0l1.2-1.2c.2-.2.2-.5 0-.7A7.6 7.6 0 0 0 8.5 3.9c-1.9 0-3.7.7-5 1.9-.2.2-.2.5 0 .7l1.2 1.2c.2.2.5.2.7 0a5.3 5.3 0 0 1 3.1-1.4Z" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("path", { d: "M10.8 9.2c.2-.2.2-.5 0-.7a3.5 3.5 0 0 0-4.6 0c-.2.2-.2.5 0 .7l2 2c.2.2.5.2.7 0Z" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("svg", { width: "27", height: "13", viewBox: "0 0 27 13", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("rect", { x: "0.5", y: "0.5", width: "23", height: "12", rx: "3.8", fill: "none", stroke: "currentColor", strokeOpacity: "0.4" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("rect", { x: "2", y: "2", width: "20", height: "9", rx: "2.5", fill: "currentColor" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("path", { d: "M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z", fill: "currentColor", fillOpacity: "0.45" })
      ] })
    ] });
  }
  var Device = (0, import_react31.forwardRef)(function({
    model = "iphone",
    orientation,
    statusBar = "auto",
    time = "9:41",
    date = "Tue Sep 8",
    homeIndicator = !0,
    bezel = !0,
    className,
    children,
    "aria-label": ariaLabel,
    ...rest
  }, ref) {
    let o = orientation != null ? orientation : model === "ipad" ? "landscape" : "portrait", [screen, setScreen] = (0, import_react31.useState)(null), screenRef = (0, import_react31.useCallback)((node) => setScreen(node), []);
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
      "div",
      {
        ref,
        role: "region",
        "aria-label": ariaLabel != null ? ariaLabel : model === "ipad" ? "iPad screen" : "iPhone screen",
        className: cn("ios27-device", `ios27-device--${model}`, `ios27-device--${o}`, bezel && "ios27-device--bezel", className),
        ...rest,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { ref: screenRef, className: "ios27-device-screen", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(OverlayRootContext.Provider, { value: screen, children: screen && children }) }),
          statusBar !== "hidden" && /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: cn("ios27-device-status", `ios27-device-status--${statusBar}`), "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("span", { className: "ios27-device-time", children: [
              time,
              model === "ipad" && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "ios27-device-date", children: date })
            ] }),
            model === "iphone" && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "ios27-device-island" }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(StatusGlyphs, {})
          ] }),
          homeIndicator && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: cn("ios27-device-home", `ios27-device-home--${statusBar}`), "aria-hidden": "true" })
        ]
      }
    );
  });

  // ../scripts/entry.ts
  var w = window;
  w.iOS27 = Object.assign(w.iOS27 || {}, src_exports, { motion: spring_exports });
})();
