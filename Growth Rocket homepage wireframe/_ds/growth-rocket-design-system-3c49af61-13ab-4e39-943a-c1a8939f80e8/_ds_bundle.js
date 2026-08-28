/* @ds-bundle: {"format":4,"namespace":"GrowthRocketDesignSystem_3c49af","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"Badge","sourcePath":"components/badges/Badge.jsx"},{"name":"ComparisonCard","sourcePath":"components/cards/ComparisonCard.jsx"},{"name":"FeatureCard","sourcePath":"components/cards/FeatureCard.jsx"},{"name":"PillarCard","sourcePath":"components/cards/PillarCard.jsx"},{"name":"PricingCard","sourcePath":"components/cards/PricingCard.jsx"},{"name":"FAQItem","sourcePath":"components/content/FAQItem.jsx"},{"name":"IndustryChip","sourcePath":"components/content/IndustryChip.jsx"},{"name":"StatBlock","sourcePath":"components/content/StatBlock.jsx"},{"name":"Testimonial","sourcePath":"components/content/Testimonial.jsx"},{"name":"Icon","sourcePath":"components/icon/Icon.jsx"},{"name":"Footer","sourcePath":"components/navigation/Footer.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"EyebrowLabel","sourcePath":"components/typography/EyebrowLabel.jsx"},{"name":"SectionHeading","sourcePath":"components/typography/SectionHeading.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"73aa52e8ffad","components/badges/Badge.jsx":"1a3e48ae3d44","components/cards/ComparisonCard.jsx":"87760b785189","components/cards/FeatureCard.jsx":"d120c579687c","components/cards/PillarCard.jsx":"1358937a68c2","components/cards/PricingCard.jsx":"e6e1fba46331","components/content/FAQItem.jsx":"73b78d3e33c1","components/content/IndustryChip.jsx":"c92859b1f544","components/content/StatBlock.jsx":"cd1ef9af88cb","components/content/Testimonial.jsx":"eea46fbe1771","components/icon/Icon.jsx":"829bb9748828","components/navigation/Footer.jsx":"b465e365a53e","components/navigation/NavBar.jsx":"f94d21f45006","components/typography/EyebrowLabel.jsx":"ff69e60dd1e4","components/typography/SectionHeading.jsx":"f383eb5846ac"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.GrowthRocketDesignSystem_3c49af = window.GrowthRocketDesignSystem_3c49af || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/badges/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket Badge / Pill.
   variants:
   - new      : gradient chip ("NEW") — tiny, white text
   - recommend: floating "Recommended" tab on the featured pricing card
   - before   : peach bg / red text tracked label
   - after    : dark chip on the "with Growth Rocket" card
   - status   : soft status pills (green "Confirmed", etc.)
   - soft     : violet-tint neutral pill */

const VARIANTS = {
  new: {
    background: "var(--gr-gradient-brand)",
    color: "var(--gr-white)",
    boxShadow: "inset 0 0 0 1px var(--gr-violet-500), 0px 1px 2px 0px var(--gr-shadow-05)",
    fontSize: 10,
    letterSpacing: "0.5px",
    padding: "3px 12px",
    fontWeight: "var(--fw-semibold)",
    borderRadius: "var(--radius-sm)",
    fontFamily: "var(--font-display)"
  },
  recommend: {
    background: "var(--gr-ink)",
    color: "var(--gr-white)",
    fontSize: 11,
    letterSpacing: "0.5px",
    padding: "6px 16px",
    fontWeight: "var(--fw-semibold)",
    borderRadius: "var(--radius-pill)",
    fontFamily: "var(--font-display)"
  },
  before: {
    background: "var(--gr-red-bg)",
    color: "var(--gr-red-600)",
    fontSize: 11,
    letterSpacing: "1.5px",
    padding: "5px 12px",
    fontWeight: "var(--fw-bold)",
    borderRadius: "var(--radius-pill)",
    fontFamily: "var(--font-display)",
    textTransform: "uppercase"
  },
  after: {
    background: "var(--gr-amber-glow-20)",
    color: "var(--gr-yellow-300)",
    fontSize: 11,
    letterSpacing: "1.5px",
    padding: "5px 12px",
    fontWeight: "var(--fw-bold)",
    borderRadius: "var(--radius-pill)",
    fontFamily: "var(--font-display)",
    textTransform: "uppercase"
  },
  status: {
    background: "var(--gr-green-bg)",
    color: "var(--gr-green-700)",
    fontSize: 11,
    letterSpacing: "0.2px",
    padding: "4px 10px",
    fontWeight: "var(--fw-semibold)",
    borderRadius: "var(--radius-pill)",
    fontFamily: "var(--font-ui)"
  },
  soft: {
    background: "var(--gr-violet-50)",
    color: "var(--gr-violet-600)",
    fontSize: 11,
    letterSpacing: "0.2px",
    padding: "4px 10px",
    fontWeight: "var(--fw-semibold)",
    borderRadius: "var(--radius-pill)",
    fontFamily: "var(--font-ui)"
  }
};
function Badge({
  children,
  variant = "soft",
  style = {},
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.soft;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: 1.5,
      whiteSpace: "nowrap",
      ...v,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/badges/Badge.jsx", error: String((e && e.message) || e) }); }

// components/content/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket StatBlock — the big violet number + caption used in the
   testimonial strip ("600+ Businesses online", "7 Days to go live"). */

function StatBlock({
  value,
  label,
  align = "center",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: align === "center" ? "center" : "flex-start",
      gap: 4,
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: 34,
      lineHeight: 1,
      letterSpacing: "-1px",
      color: "var(--gr-violet-600)"
    }
  }, value), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: "var(--fw-regular)",
      fontSize: 13,
      color: "var(--gr-slate-600)"
    }
  }, label));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/StatBlock.jsx", error: String((e && e.message) || e) }); }

// components/icon/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket iconography — Lucide (stroked, 2px, round caps).
   The design guide's icons are Lucide / Untitled-UI outline glyphs. To keep the
   bundle self-contained (no CDN at render time), the exact Lucide path data for
   the glyphs the brand uses is inlined below. Add more entries as needed. */

const PATHS = {
  "send": '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  "play-circle": '<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
  "check": '<path d="M20 6 9 17l-5-5"/>',
  "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  "check-circle": '<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>',
  "x-circle": '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  "message-square": '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  "message-circle": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  "calendar": '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  "calendar-check": '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  "layout-dashboard": '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  "globe": '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  "refresh-cw": '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  "wrench": '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  "ticket": '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
  "mail": '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  "phone": '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
  "star": '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  "plus": '<path d="M5 12h14"/><path d="M12 5v14"/>',
  "zap": '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  "sparkles": '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  "hammer": '<path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/>',
  "paintbrush": '<path d="m14.622 17.897-10.68-2.913"/><path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 9.354a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z"/><path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15"/>',
  "home": '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  "stethoscope": '<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
  "briefcase": '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  "building-2": '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
  "graduation-cap": '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  "wifi": '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>'
};
function Icon({
  name,
  size = 22,
  strokeWidth = 2,
  color = "currentColor",
  style = {},
  ...rest
}) {
  const inner = PATHS[name];
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    style: {
      display: "block",
      flexShrink: 0,
      ...style
    },
    dangerouslySetInnerHTML: inner ? {
      __html: inner
    } : undefined
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icon/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket Button.
   - primary   : signature violet→magenta gradient, white text
   - secondary : white surface, slate border, violet text
   - ghost     : transparent, ink text (nav "Sign in")
   sizes: sm (nav, 32px) · md (36px) · lg (hero CTA, 50-55px) */

const SIZES = {
  sm: {
    padding: "8px 12px",
    fontSize: 13,
    height: 32,
    radius: "var(--radius-sm)",
    gap: 6,
    iconSize: 16
  },
  md: {
    padding: "10px 18px",
    fontSize: 13,
    height: 36,
    radius: "var(--radius-sm)",
    gap: 8,
    iconSize: 18
  },
  lg: {
    padding: "16px 22px",
    fontSize: 15,
    height: 50,
    radius: "var(--radius-sm)",
    gap: 8,
    iconSize: 20
  }
};
function Button({
  children,
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  disabled = false,
  as = "button",
  style = {},
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  const base = {
    display: "inline-flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s.gap,
    padding: s.padding,
    minHeight: s.height,
    borderRadius: s.radius,
    fontFamily: variant === "ghost" && size === "sm" ? "var(--font-ui)" : "var(--font-display)",
    fontWeight: "var(--fw-semibold)",
    fontSize: s.fontSize,
    lineHeight: 1,
    letterSpacing: 0,
    cursor: disabled ? "not-allowed" : "pointer",
    border: "1px solid transparent",
    boxSizing: "border-box",
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "transform var(--dur-fast) var(--ease-out), box-shadow var(--dur) var(--ease-out), background var(--dur) var(--ease-out)",
    opacity: disabled ? 0.55 : 1
  };
  const variants = {
    primary: {
      background: "var(--gr-gradient-brand)",
      color: "var(--gr-white)",
      boxShadow: "var(--shadow-btn)"
    },
    secondary: {
      background: "var(--gr-white)",
      color: "var(--gr-violet-600)",
      border: "1px solid var(--gr-border-slate)"
    },
    ghost: {
      background: "transparent",
      color: "var(--gr-ink)"
    }
  };
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      ...base,
      ...variants[variant],
      ...style
    },
    disabled: Tag === "button" ? disabled : undefined
  }, rest), iconLeft && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconLeft,
    size: s.iconSize
  }), children, iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: s.iconSize
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/cards/ComparisonCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket ComparisonCard — the Before / After pair from the "Stop running
   your business from your inbox" section.
   - before : light violet-tint surface, red outline, red x-circle markers
   - after  : dark ink surface, amber label, amber/green check markers */

function ComparisonCard({
  variant = "before",
  title,
  items = [],
  style = {},
  ...rest
}) {
  const isAfter = variant === "after";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 18,
      padding: "36px 32px",
      borderRadius: "var(--radius-3xl)",
      boxSizing: "border-box",
      background: isAfter ? "var(--gr-ink)" : "var(--surface-card-tint)",
      border: isAfter ? "1px solid var(--gr-ink)" : "1px solid var(--gr-border-red)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: isAfter ? "after" : "before"
  }, isAfter ? "With Growth Rocket" : "Before"), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-semibold)",
      fontSize: "var(--type-h4-size)",
      lineHeight: "var(--type-h4-line)",
      letterSpacing: "var(--type-h4-spacing)",
      color: isAfter ? "var(--gr-white)" : "var(--gr-ink)"
    }
  }, title), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "flex",
      flexDirection: "column",
      gap: 14,
      width: "100%"
    }
  }, items.map((item, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 11
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 1,
      flexShrink: 0,
      color: isAfter ? "var(--gr-green-600)" : "var(--gr-red-600)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: isAfter ? "check-circle" : "x-circle",
    size: 18
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      lineHeight: "21px",
      color: isAfter ? "var(--gr-white-80, rgba(255,255,255,0.85))" : "var(--gr-slate-700)"
    }
  }, item)))));
}
Object.assign(__ds_scope, { ComparisonCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ComparisonCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/FeatureCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket FeatureCard — the violet-50 tile from the "Everything your
   business needs" grid. 44×44 white icon-box (violet glyph) + title + copy. */

function FeatureCard({
  icon = "sparkles",
  title,
  children,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 7.4,
      padding: "28px 24px",
      borderRadius: "var(--radius-2xl)",
      background: "var(--surface-feature)",
      boxSizing: "border-box",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "var(--radius-lg)",
      background: "var(--gr-white)",
      border: "1px solid var(--gr-border-blue)",
      color: "var(--gr-violet-600)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 22
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "8.6px 0 0",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-semibold)",
      fontSize: "var(--type-h5-size)",
      lineHeight: "var(--type-h5-line)",
      letterSpacing: "var(--type-h5-spacing)",
      color: "var(--gr-ink)"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-body)",
      fontWeight: "var(--fw-regular)",
      fontSize: "var(--type-body-sm-size)",
      lineHeight: "var(--type-body-sm-line)",
      color: "var(--gr-slate-600)",
      textWrap: "pretty"
    }
  }, children));
}
Object.assign(__ds_scope, { FeatureCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/FeatureCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/PricingCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket PricingCard.
   Default = light (white surface, lilac border). featured = dark treatment
   used for the "Pro / Recommended" plan. Price is a large Poppins figure with
   an optional struck-through old price (Bricolage Grotesque). */

function PricingCard({
  plan,
  tagline,
  price,
  oldPrice,
  cadence = "per year",
  bespoke = false,
  features = [],
  ctaLabel = "Get started",
  ctaVariant,
  featured = false,
  style = {},
  ...rest
}) {
  const ink = featured ? "var(--gr-white)" : "var(--gr-ink)";
  const mute = featured ? "var(--gr-white-75, rgba(255,255,255,0.75))" : "var(--gr-mute)";
  const checkColor = featured ? "var(--gr-yellow-300)" : "var(--gr-violet-600)";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      padding: "30px 26px",
      borderRadius: "var(--radius-3xl)",
      boxSizing: "border-box",
      background: featured ? "var(--gr-ink)" : "var(--gr-white)",
      border: featured ? "1px solid var(--gr-ink)" : "1px solid var(--gr-border-lilac)",
      boxShadow: featured ? "var(--shadow-lift)" : "none",
      ...style
    }
  }, rest), featured && /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: "recommend",
    style: {
      position: "absolute",
      top: -13,
      left: "50%",
      transform: "translateX(-50%)"
    }
  }, "Recommended"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-semibold)",
      fontSize: 13,
      letterSpacing: "2px",
      textTransform: "uppercase",
      color: featured ? "var(--gr-yellow-300)" : "var(--gr-violet-600)"
    }
  }, plan), tagline && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "12px 0 0",
      fontFamily: "var(--font-body)",
      fontWeight: "var(--fw-regular)",
      fontSize: 13,
      lineHeight: "20.8px",
      color: mute
    }
  }, tagline), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      display: "flex",
      alignItems: "flex-end",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: bespoke ? "var(--font-display)" : "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: bespoke ? 40 : "var(--type-price-size)",
      lineHeight: 1,
      letterSpacing: "var(--type-price-spacing)",
      color: featured ? "var(--gr-white)" : "var(--gr-slate-800)"
    }
  }, price), oldPrice && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-accent)",
      fontWeight: "var(--fw-extrabold)",
      fontSize: 15,
      letterSpacing: "-2px",
      color: featured ? "var(--gr-white-55, rgba(255,255,255,0.55))" : "var(--gr-slate-500)",
      textDecoration: "line-through",
      marginBottom: 6
    }
  }, oldPrice)), !bespoke && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4,
      fontFamily: "var(--font-body)",
      fontSize: 13,
      color: mute
    }
  }, cadence), bespoke && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4,
      fontFamily: "var(--font-body)",
      fontSize: 13,
      color: mute
    }
  }, "based on scope"), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      margin: "24px 0 0",
      padding: 0,
      display: "flex",
      flexDirection: "column",
      gap: 12,
      width: "100%"
    }
  }, features.map((f, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 1,
      color: checkColor,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 16,
    strokeWidth: 2.5
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13,
      lineHeight: "20px",
      color: featured ? "var(--gr-white-80, rgba(255,255,255,0.85))" : "var(--gr-slate-700)"
    }
  }, f)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      paddingTop: 24,
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: ctaVariant || (featured ? "primary" : "secondary"),
    size: "md",
    style: {
      width: "100%"
    }
  }, ctaLabel)));
}
Object.assign(__ds_scope, { PricingCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/PricingCard.jsx", error: String((e && e.message) || e) }); }

// components/content/FAQItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket FAQItem — an accordion row. Collapsed shows the question and a
   yellow rounded "+" button; expanded reveals the answer and swaps to a "−".
   Uncontrolled by default; pass `open` + `onToggle` to control it. */

function FAQItem({
  question,
  children,
  defaultOpen = false,
  open,
  onToggle,
  style = {},
  ...rest
}) {
  const isControlled = open !== undefined;
  const [internal, setInternal] = React.useState(defaultOpen);
  const expanded = isControlled ? open : internal;
  const toggle = () => {
    if (isControlled) onToggle && onToggle(!open);else setInternal(v => !v);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderBottom: "1px solid var(--gr-border-slate)",
      padding: "20px 4px",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("button", {
    onClick: toggle,
    style: {
      all: "unset",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 16,
      width: "100%",
      cursor: "pointer",
      boxSizing: "border-box"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-semibold)",
      fontSize: 16,
      lineHeight: "24px",
      color: "var(--gr-ink)"
    }
  }, question), /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      width: 32,
      height: 32,
      borderRadius: 8,
      background: "var(--gr-yellow-300)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--gr-ink)",
      transition: "transform var(--dur) var(--ease-out)",
      transform: expanded ? "rotate(45deg)" : "none"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "plus",
    size: 18,
    strokeWidth: 2.5
  }))), expanded && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      maxWidth: 620,
      fontFamily: "var(--font-body)",
      fontWeight: "var(--fw-regular)",
      fontSize: 14,
      lineHeight: "22.4px",
      color: "var(--gr-slate-600)",
      textWrap: "pretty"
    }
  }, children));
}
Object.assign(__ds_scope, { FAQItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/FAQItem.jsx", error: String((e && e.message) || e) }); }

// components/content/IndustryChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket IndustryChip — one entry from the "Many kinds of Real Business"
   grid: a soft pastel disc with a glyph, and a label below. */

const TINTS = {
  peach: "var(--gr-blob-peach)",
  purple: "var(--gr-violet-400)",
  mint: "var(--gr-green-bg)",
  lilac: "var(--gr-lilac-100)",
  yellow: "var(--gr-yellow-200)",
  blue: "var(--gr-blue-bg)"
};
function IndustryChip({
  icon = "briefcase",
  label,
  tint = "lilac",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 10,
      width: 96,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: "var(--radius-pill)",
      background: TINTS[tint] || TINTS.lilac,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 10,
      background: "var(--gr-ink)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--gr-white)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18,
    strokeWidth: 2
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: "var(--fw-medium)",
      fontSize: 13,
      color: "var(--gr-slate-700)",
      textAlign: "center"
    }
  }, label));
}
Object.assign(__ds_scope, { IndustryChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/IndustryChip.jsx", error: String((e && e.message) || e) }); }

// components/content/Testimonial.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket Testimonial — amber star rating, quote, and author row with a
   gradient avatar disc (initials). Used in the pre-footer social-proof strip. */

function Testimonial({
  quote,
  author,
  role,
  rating = 5,
  initials,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 16,
      maxWidth: 420,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 2,
      color: "var(--gr-amber-500)"
    }
  }, Array.from({
    length: rating
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      color: "var(--gr-amber-500)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "star",
    size: 16,
    strokeWidth: 0,
    color: "none",
    style: {
      fill: "var(--gr-amber-500)"
    }
  })))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-medium)",
      fontSize: 18,
      lineHeight: "27px",
      letterSpacing: "-0.2px",
      color: "var(--gr-ink)",
      textWrap: "pretty"
    }
  }, quote), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, initials && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: "var(--radius-pill)",
      background: "var(--gr-gradient-brand)",
      color: "var(--gr-white)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-semibold)",
      fontSize: 14
    }
  }, initials), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-semibold)",
      fontSize: 14,
      color: "var(--gr-ink)"
    }
  }, author), role && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13,
      color: "var(--gr-slate-600)"
    }
  }, role))));
}
Object.assign(__ds_scope, { Testimonial });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Testimonial.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Footer.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket Footer — dark ink panel: logo + blurb on the left, three link
   columns on the right, and a fine-print bar. Pass `logoSrc` (white/light mark
   works best on the dark ground; the standard mark is used by default). */

const COLUMNS = [{
  title: "Product",
  links: ["Website", "Booking", "The Hub", "Pricing"]
}, {
  title: "Company",
  links: ["About", "Designs", "Blog", "Contact"]
}, {
  title: "Support",
  links: ["Help centre", "sales@getgrowthrocket.com", "support@getgrowthrocket.com"]
}];
function Footer({
  logoSrc = "assets/logo-growthrocket.svg",
  blurb = "A complete business system for small businesses — website, booking, and a simple Hub to manage it all.",
  columns = COLUMNS,
  legal = "© 2026 Growth Rocket by Paralift · Europe",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("footer", _extends({
    style: {
      background: "var(--gr-ink)",
      color: "var(--gr-white)",
      padding: "56px 40px 28px",
      boxSizing: "border-box",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: "0 auto",
      display: "flex",
      justifyContent: "space-between",
      gap: 48,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 320,
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "Growth Rocket",
    style: {
      height: 30,
      display: "block",
      filter: "brightness(0) invert(1)"
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-body)",
      fontSize: 13,
      lineHeight: "20px",
      color: "var(--gr-white-60, rgba(255,255,255,0.6))"
    }
  }, blurb)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 64,
      flexWrap: "wrap"
    }
  }, columns.map(col => /*#__PURE__*/React.createElement("div", {
    key: col.title,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-semibold)",
      fontSize: 13,
      color: "var(--gr-white)"
    }
  }, col.title), col.links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13,
      textDecoration: "none",
      color: "var(--gr-white-60, rgba(255,255,255,0.6))"
    }
  }, l)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: "40px auto 0",
      paddingTop: 20,
      borderTop: "1px solid var(--gr-white-10, rgba(255,255,255,0.1))",
      display: "flex",
      justifyContent: "space-between",
      gap: 16,
      flexWrap: "wrap",
      fontFamily: "var(--font-body)",
      fontSize: 12,
      color: "var(--gr-white-55, rgba(255,255,255,0.55))"
    }
  }, /*#__PURE__*/React.createElement("span", null, legal), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "inherit",
      textDecoration: "none"
    }
  }, "Privacy"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "inherit",
      textDecoration: "none"
    }
  }, "Terms"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "inherit",
      textDecoration: "none"
    }
  }, "Disclaimer"))));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Footer.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket NavBar — logo left, centered link group, Sign in + Start now
   on the right. 74px tall, white, 40px side padding. Pass `logoSrc` with the
   correct relative path to assets/logo-growthrocket.svg for your page. */

function NavBar({
  logoSrc = "assets/logo-growthrocket.svg",
  links = ["Product", "Pricing", "Designs", "Industries", "Blog"],
  activeIndex = 0,
  onSignIn,
  onStart,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 74,
      padding: "14px 40px",
      background: "var(--gr-white)",
      boxSizing: "border-box",
      borderBottom: "1px solid var(--gr-border-blue)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "Growth Rocket",
    style: {
      height: 34,
      display: "block"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 28
    }
  }, links.map((l, i) => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontFamily: "var(--font-ui)",
      fontWeight: "var(--fw-medium)",
      fontSize: 13,
      textDecoration: "none",
      color: i === activeIndex ? "var(--gr-violet-600)" : "var(--gr-ink)"
    }
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghost",
    size: "sm",
    onClick: onSignIn
  }, "Sign in"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "md",
    onClick: onStart
  }, "Start now \u2192")));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/typography/EyebrowLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket eyebrow — the tracked violet label that opens every section
   ("THE GROWTH ROCKET SYSTEM", "WHY BUSINESSES SWITCH", "01 · Website").
   13px Poppins 600, 2px letter-spacing, uppercase. */

function EyebrowLabel({
  children,
  color = "var(--gr-violet-600)",
  align = "center",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-semibold)",
      fontSize: "var(--type-eyebrow-size)",
      lineHeight: "var(--type-eyebrow-line)",
      letterSpacing: "var(--type-eyebrow-spacing)",
      textTransform: "uppercase",
      color,
      textAlign: align,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { EyebrowLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/typography/EyebrowLabel.jsx", error: String((e && e.message) || e) }); }

// components/cards/PillarCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket PillarCard — the large gradient card from the "Three pillars"
   section. Number-eyebrow + heading + copy, then a preview slot pinned to the
   bottom (pass `preview` for the mock UI; a rounded white panel by default). */

function PillarCard({
  eyebrow,
  title,
  children,
  preview,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 4,
      padding: "32px 28px",
      borderRadius: "var(--radius-4xl)",
      overflow: "hidden",
      background: "linear-gradient(160deg, var(--gr-violet-50) 0%, var(--gr-violet-100) 100%)",
      boxSizing: "border-box",
      minHeight: 420,
      ...style
    }
  }, rest), eyebrow && /*#__PURE__*/React.createElement(__ds_scope.EyebrowLabel, {
    align: "left",
    style: {
      marginBottom: 9.5
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: "var(--type-h3-size)",
      lineHeight: "var(--type-h3-line)",
      letterSpacing: "var(--type-h3-spacing)",
      color: "var(--gr-ink)",
      whiteSpace: "pre-line"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "4px 0 0",
      fontFamily: "var(--font-body)",
      fontWeight: "var(--fw-regular)",
      fontSize: "var(--type-body-size)",
      lineHeight: "var(--type-body-line)",
      color: "var(--gr-slate-700)",
      textWrap: "pretty"
    }
  }, children), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      paddingTop: 40,
      width: "100%",
      display: "flex",
      justifyContent: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: 180,
      overflow: "hidden",
      borderRadius: "14px 14px 0 0",
      background: "var(--gr-white)",
      boxShadow: "var(--shadow-card)"
    }
  }, preview)));
}
Object.assign(__ds_scope, { PillarCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/PillarCard.jsx", error: String((e && e.message) || e) }); }

// components/typography/SectionHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Growth Rocket SectionHeading — the centered eyebrow + H2 + subtitle block
   that opens each marketing section. H2 is Poppins 34px/700, -1px tracking.
   Pass `title` with a "\n" to force the two-line break the design uses. */

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  maxWidth = 720,
  style = {},
  ...rest
}) {
  const isCenter = align === "center";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: isCenter ? "center" : "flex-start",
      gap: 18,
      textAlign: align,
      ...style
    }
  }, rest), eyebrow && /*#__PURE__*/React.createElement(__ds_scope.EyebrowLabel, {
    align: align
  }, eyebrow), title && /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: "var(--type-h2-size)",
      lineHeight: "var(--type-h2-line)",
      letterSpacing: "var(--type-h2-spacing)",
      color: "var(--gr-ink)",
      whiteSpace: "pre-line",
      textWrap: "balance"
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth,
      fontFamily: "var(--font-body)",
      fontWeight: "var(--fw-regular)",
      fontSize: "var(--type-body-lg-size)",
      lineHeight: "var(--type-body-lg-line)",
      color: "var(--gr-mute)",
      textWrap: "pretty"
    }
  }, subtitle));
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/typography/SectionHeading.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.ComparisonCard = __ds_scope.ComparisonCard;

__ds_ns.FeatureCard = __ds_scope.FeatureCard;

__ds_ns.PillarCard = __ds_scope.PillarCard;

__ds_ns.PricingCard = __ds_scope.PricingCard;

__ds_ns.FAQItem = __ds_scope.FAQItem;

__ds_ns.IndustryChip = __ds_scope.IndustryChip;

__ds_ns.StatBlock = __ds_scope.StatBlock;

__ds_ns.Testimonial = __ds_scope.Testimonial;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.EyebrowLabel = __ds_scope.EyebrowLabel;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

})();
