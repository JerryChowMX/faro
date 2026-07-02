/* @ds-bundle: {"format":3,"namespace":"FaroDesignSystem_d3703a","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Switch","sourcePath":"components/core/Switch.jsx"},{"name":"AIInsight","sourcePath":"components/data/AIInsight.jsx"},{"name":"Metric","sourcePath":"components/data/Metric.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"}],"sourceHashes":{"components/core/Avatar.jsx":"cd80f0e2f088","components/core/Badge.jsx":"b8b76cf68b9a","components/core/Button.jsx":"1b27e7c8fbcf","components/core/Card.jsx":"69eb3728973e","components/core/IconButton.jsx":"8b0b295a6a60","components/core/Switch.jsx":"8cb25db7e3bb","components/data/AIInsight.jsx":"781b8652c494","components/data/Metric.jsx":"ff9e18cad6e4","components/forms/Input.jsx":"87f7914f2e0c","components/forms/Select.jsx":"a73c753632bd","ui_kits/faro-app/Cobrar.jsx":"82775ed9c362","ui_kits/faro-app/Dashboard.jsx":"848e275d0f41","ui_kits/faro-app/Inventario.jsx":"dd05097f5561","ui_kits/faro-app/Sidebar.jsx":"9de6485c4aca","ui_kits/faro-app/TopBar.jsx":"c46751833d02"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.FaroDesignSystem_d3703a = window.FaroDesignSystem_d3703a || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.faro-avatar {
  display: inline-flex; align-items: center; justify-content: center;
  border-radius: var(--radius-pill); overflow: hidden; flex: none;
  background: var(--pine); color: var(--alabaster-cream);
  font-family: var(--font-serif); font-weight: var(--weight-bold);
  letter-spacing: var(--tracking-snug); user-select: none;
}
.faro-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
.faro-avatar--sm { width: 28px; height: 28px; font-size: 11px; }
.faro-avatar--md { width: 38px; height: 38px; font-size: 14px; }
.faro-avatar--lg { width: 52px; height: 52px; font-size: 19px; }
.faro-avatar--cognac { background: var(--cognac); color: var(--text-on-brand); }
`;
function Avatar({
  name = '',
  src = null,
  size = 'md',
  tone = 'pine',
  className = '',
  ...rest
}) {
  if (typeof document !== 'undefined' && !document.getElementById('faro-avatar-css')) {
    const __s = document.createElement('style');
    __s.id = 'faro-avatar-css';
    __s.textContent = CSS;
    document.head.appendChild(__s);
  }
  const initials = name.trim().split(/\s+/).slice(0, 2).map(s => s[0] || '').join('').toUpperCase();
  const cls = ['faro-avatar', `faro-avatar--${size}`, tone === 'cognac' ? 'faro-avatar--cognac' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name
  }) : initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.faro-badge {
  display: inline-flex; align-items: center; gap: var(--space-1);
  font-family: var(--font-sans); font-weight: var(--weight-semibold);
  font-size: var(--text-xs); letter-spacing: var(--tracking-snug);
  padding: 3px var(--space-2); border-radius: var(--radius-sm);
  border: 1px solid transparent; line-height: 1.2; white-space: nowrap;
}
.faro-badge--pill { border-radius: var(--radius-pill); padding: 3px var(--space-3); }
.faro-badge--neutral { background: var(--surface); color: var(--text-secondary); border-color: var(--border); }
.faro-badge--cognac { background: var(--cognac-wash); color: var(--cognac-deep); }
.faro-badge--pine { background: var(--pine-wash); color: var(--pine); }
.faro-badge--positive { background: var(--positive-wash); color: var(--positive); }
.faro-badge--negative { background: var(--negative-wash); color: var(--negative); }
.faro-badge--warning { background: var(--warning-wash); color: var(--cognac-deep); }
.faro-badge--solid { background: var(--cognac); color: var(--text-on-brand); }
.faro-badge--dot::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
`;
function Badge({
  children,
  tone = 'neutral',
  pill = false,
  dot = false,
  className = '',
  ...rest
}) {
  if (typeof document !== 'undefined' && !document.getElementById('faro-badge-css')) {
    const __s = document.createElement('style');
    __s.id = 'faro-badge-css';
    __s.textContent = CSS;
    document.head.appendChild(__s);
  }
  const cls = ['faro-badge', `faro-badge--${tone}`, pill ? 'faro-badge--pill' : '', dot ? 'faro-badge--dot' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.faro-btn {
  display: inline-flex; align-items: center; justify-content: center;
  gap: var(--space-2);
  font-family: var(--font-sans);
  font-weight: var(--weight-semibold);
  letter-spacing: var(--tracking-snug);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: background var(--dur-fast) var(--ease-out),
              color var(--dur-fast) var(--ease-out),
              border-color var(--dur-fast) var(--ease-out),
              transform var(--dur-fast) var(--ease-out);
  white-space: nowrap; text-decoration: none;
}
.faro-btn:active { transform: translateY(0.5px) scale(0.99); }
.faro-btn:focus-visible { outline: none; box-shadow: var(--ring); }
.faro-btn[disabled] { opacity: 0.45; cursor: not-allowed; transform: none; }

/* sizes */
.faro-btn--sm { height: 34px; padding: 0 var(--space-3); font-size: var(--text-sm); }
.faro-btn--md { height: 42px; padding: 0 var(--space-5); font-size: var(--text-base); }
.faro-btn--lg { height: 52px; padding: 0 var(--space-6); font-size: var(--text-md); }

/* variants */
.faro-btn--primary { background: var(--cognac); color: var(--text-on-brand); }
.faro-btn--primary:hover:not([disabled]) { background: var(--cognac-deep); }

.faro-btn--secondary { background: var(--pine); color: var(--alabaster-cream); }
.faro-btn--secondary:hover:not([disabled]) { background: var(--pine-deep); }

.faro-btn--outline { background: transparent; color: var(--text-primary); border-color: var(--border-strong); }
.faro-btn--outline:hover:not([disabled]) { background: var(--surface); border-color: var(--text-secondary); }

.faro-btn--ghost { background: transparent; color: var(--text-primary); }
.faro-btn--ghost:hover:not([disabled]) { background: var(--surface); }

.faro-btn--block { width: 100%; }
`;
function Button({
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  icon = null,
  iconRight = null,
  as = 'button',
  className = '',
  ...rest
}) {
  if (typeof document !== 'undefined' && !document.getElementById('faro-btn-css')) {
    const __s = document.createElement('style');
    __s.id = 'faro-btn-css';
    __s.textContent = CSS;
    document.head.appendChild(__s);
  }
  const Tag = as;
  const cls = ['faro-btn', `faro-btn--${variant}`, `faro-btn--${size}`, block ? 'faro-btn--block' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), icon, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.faro-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}
.faro-card--raised { background: var(--surface-raised); box-shadow: var(--shadow-md); }
.faro-card--flat { box-shadow: none; }
.faro-card--pad-sm { padding: var(--space-4); }
.faro-card--pad-md { padding: var(--space-6); }
.faro-card--pad-lg { padding: var(--space-8); }
.faro-card--interactive { cursor: pointer; transition: box-shadow var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out); }
.faro-card--interactive:hover { box-shadow: var(--shadow-lg); transform: translateY(-1px); }
.faro-card__header { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); margin-bottom: var(--space-4); }
.faro-card__title { font-family: var(--font-serif); font-weight: var(--weight-bold); font-size: var(--text-lg); color: var(--text-primary); margin: 0; }
`;
function Card({
  children,
  title,
  action,
  raised = false,
  flat = false,
  interactive = false,
  pad = 'md',
  className = '',
  ...rest
}) {
  if (typeof document !== 'undefined' && !document.getElementById('faro-card-css')) {
    const __s = document.createElement('style');
    __s.id = 'faro-card-css';
    __s.textContent = CSS;
    document.head.appendChild(__s);
  }
  const cls = ['faro-card', raised ? 'faro-card--raised' : '', flat ? 'faro-card--flat' : '', interactive ? 'faro-card--interactive' : '', `faro-card--pad-${pad}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), (title || action) && /*#__PURE__*/React.createElement("div", {
    className: "faro-card__header"
  }, title ? /*#__PURE__*/React.createElement("h3", {
    className: "faro-card__title"
  }, title) : /*#__PURE__*/React.createElement("span", null), action), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.faro-iconbtn {
  display: inline-flex; align-items: center; justify-content: center;
  border: 1px solid transparent; border-radius: var(--radius-md);
  cursor: pointer; color: var(--text-primary); background: transparent;
  transition: background var(--dur-fast) var(--ease-out),
              color var(--dur-fast) var(--ease-out),
              transform var(--dur-fast) var(--ease-out);
}
.faro-iconbtn:active { transform: scale(0.94); }
.faro-iconbtn:focus-visible { outline: none; box-shadow: var(--ring); }
.faro-iconbtn[disabled] { opacity: 0.4; cursor: not-allowed; }
.faro-iconbtn--sm { width: 34px; height: 34px; }
.faro-iconbtn--md { width: 42px; height: 42px; }
.faro-iconbtn--lg { width: 52px; height: 52px; }
.faro-iconbtn--ghost:hover:not([disabled]) { background: var(--surface); }
.faro-iconbtn--outline { border-color: var(--border-strong); }
.faro-iconbtn--outline:hover:not([disabled]) { background: var(--surface); }
.faro-iconbtn--solid { background: var(--cognac); color: var(--text-on-brand); }
.faro-iconbtn--solid:hover:not([disabled]) { background: var(--cognac-deep); }
.faro-iconbtn--pine { background: var(--pine); color: var(--alabaster-cream); }
.faro-iconbtn--pine:hover:not([disabled]) { background: var(--pine-deep); }
`;
function IconButton({
  children,
  variant = 'ghost',
  size = 'md',
  label,
  className = '',
  ...rest
}) {
  if (typeof document !== 'undefined' && !document.getElementById('faro-iconbtn-css')) {
    const __s = document.createElement('style');
    __s.id = 'faro-iconbtn-css';
    __s.textContent = CSS;
    document.head.appendChild(__s);
  }
  const cls = ['faro-iconbtn', `faro-iconbtn--${variant}`, `faro-iconbtn--${size}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    "aria-label": label,
    title: label
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.faro-switch { display: inline-flex; align-items: center; gap: var(--space-3); cursor: pointer; user-select: none; }
.faro-switch input { position: absolute; opacity: 0; pointer-events: none; }
.faro-switch__track {
  width: 44px; height: 26px; border-radius: var(--radius-pill);
  background: var(--border-strong); position: relative; flex: none;
  transition: background var(--dur-base) var(--ease-out);
}
.faro-switch__thumb {
  position: absolute; top: 3px; left: 3px; width: 20px; height: 20px;
  border-radius: 50%; background: var(--surface-raised); box-shadow: var(--shadow-sm);
  transition: transform var(--dur-base) var(--ease-out);
}
.faro-switch input:checked + .faro-switch__track { background: var(--pine); }
.faro-switch input:checked + .faro-switch__track .faro-switch__thumb { transform: translateX(18px); }
.faro-switch input:focus-visible + .faro-switch__track { box-shadow: var(--ring); }
.faro-switch__label { font-size: var(--text-sm); color: var(--text-primary); font-weight: var(--weight-medium); }
.faro-switch[data-disabled="true"] { opacity: 0.45; cursor: not-allowed; }
`;
function Switch({
  checked,
  defaultChecked,
  onChange,
  label,
  disabled = false,
  className = '',
  ...rest
}) {
  if (typeof document !== 'undefined' && !document.getElementById('faro-switch-css')) {
    const __s = document.createElement('style');
    __s.id = 'faro-switch-css';
    __s.textContent = CSS;
    document.head.appendChild(__s);
  }
  return /*#__PURE__*/React.createElement("label", {
    className: ['faro-switch', className].filter(Boolean).join(' '),
    "data-disabled": disabled
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: checked,
    defaultChecked: defaultChecked,
    onChange: onChange,
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "faro-switch__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "faro-switch__thumb"
  })), label ? /*#__PURE__*/React.createElement("span", {
    className: "faro-switch__label"
  }, label) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Switch.jsx", error: String((e && e.message) || e) }); }

// components/data/AIInsight.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.faro-insight {
  position: relative; display: flex; gap: var(--space-3);
  background: var(--pine-wash); border: 1px solid var(--pine-soft);
  border-radius: var(--radius-lg); padding: var(--space-4) var(--space-5);
  font-family: var(--font-sans);
}
.faro-insight__mark {
  flex: none; width: 32px; height: 32px; border-radius: var(--radius-md);
  background: var(--pine); color: var(--alabaster-cream);
  display: inline-flex; align-items: center; justify-content: center;
}
.faro-insight__body { display: flex; flex-direction: column; gap: var(--space-1); min-width: 0; }
.faro-insight__eyebrow {
  font-size: var(--text-xs); font-weight: var(--weight-semibold);
  letter-spacing: var(--tracking-caps); text-transform: uppercase; color: var(--pine);
}
.faro-insight__title { font-family: var(--font-serif); font-weight: var(--weight-bold); font-size: var(--text-md); color: var(--text-primary); margin: 0; }
.faro-insight__text { font-size: var(--text-sm); color: var(--text-secondary); line-height: var(--leading-snug); }
.faro-insight__actions { display: flex; gap: var(--space-2); margin-top: var(--space-2); }
`;
function AIInsight({
  eyebrow = 'Faro IA',
  title,
  children,
  icon,
  actions,
  className = '',
  ...rest
}) {
  if (typeof document !== 'undefined' && !document.getElementById('faro-insight-css')) {
    const __s = document.createElement('style');
    __s.id = 'faro-insight-css';
    __s.textContent = CSS;
    document.head.appendChild(__s);
  }
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['faro-insight', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "faro-insight__mark",
    "aria-hidden": "true"
  }, icon || /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 3 4 9v6l8 6 8-6V9z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 11v6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 9 3 2 3-2"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "faro-insight__body"
  }, eyebrow ? /*#__PURE__*/React.createElement("span", {
    className: "faro-insight__eyebrow"
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("h4", {
    className: "faro-insight__title"
  }, title) : null, /*#__PURE__*/React.createElement("div", {
    className: "faro-insight__text"
  }, children), actions ? /*#__PURE__*/React.createElement("div", {
    className: "faro-insight__actions"
  }, actions) : null));
}
Object.assign(__ds_scope, { AIInsight });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/AIInsight.jsx", error: String((e && e.message) || e) }); }

// components/data/Metric.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.faro-metric { display: flex; flex-direction: column; gap: var(--space-2); font-family: var(--font-sans); }
.faro-metric__label {
  font-size: var(--text-xs); font-weight: var(--weight-semibold);
  letter-spacing: var(--tracking-caps); text-transform: uppercase; color: var(--text-secondary);
}
.faro-metric__value {
  font-family: var(--font-serif); font-weight: var(--weight-extrabold);
  font-size: var(--text-3xl); line-height: 1; color: var(--text-primary);
  letter-spacing: var(--tracking-tight); font-feature-settings: 'tnum' 1;
}
.faro-metric__value small { font-size: 0.5em; font-weight: var(--weight-bold); color: var(--text-secondary); margin-right: 2px; }
.faro-metric__row { display: flex; align-items: center; gap: var(--space-2); }
.faro-metric__delta { display: inline-flex; align-items: center; gap: 3px; font-size: var(--text-sm); font-weight: var(--weight-semibold); }
.faro-metric__delta--up { color: var(--positive); }
.faro-metric__delta--down { color: var(--negative); }
.faro-metric__delta--flat { color: var(--text-secondary); }
.faro-metric__sub { font-size: var(--text-xs); color: var(--text-secondary); }
`;
function Metric({
  label,
  value,
  prefix,
  delta,
  direction = 'flat',
  sub,
  className = '',
  ...rest
}) {
  if (typeof document !== 'undefined' && !document.getElementById('faro-metric-css')) {
    const __s = document.createElement('style');
    __s.id = 'faro-metric-css';
    __s.textContent = CSS;
    document.head.appendChild(__s);
  }
  const arrow = direction === 'up' ? '▲' : direction === 'down' ? '▼' : '–';
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['faro-metric', className].filter(Boolean).join(' ')
  }, rest), label ? /*#__PURE__*/React.createElement("div", {
    className: "faro-metric__label"
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    className: "faro-metric__value"
  }, prefix ? /*#__PURE__*/React.createElement("small", null, prefix) : null, value), /*#__PURE__*/React.createElement("div", {
    className: "faro-metric__row"
  }, delta != null ? /*#__PURE__*/React.createElement("span", {
    className: `faro-metric__delta faro-metric__delta--${direction}`
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.75em'
    }
  }, arrow), delta) : null, sub ? /*#__PURE__*/React.createElement("span", {
    className: "faro-metric__sub"
  }, sub) : null));
}
Object.assign(__ds_scope, { Metric });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Metric.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.faro-field { display: flex; flex-direction: column; gap: var(--space-2); font-family: var(--font-sans); }
.faro-field__label { font-size: var(--text-sm); font-weight: var(--weight-semibold); color: var(--text-primary); letter-spacing: var(--tracking-snug); }
.faro-field__hint { font-size: var(--text-xs); color: var(--text-secondary); }
.faro-field__hint--error { color: var(--negative); }
.faro-input {
  display: flex; align-items: center; gap: var(--space-2);
  background: var(--surface-raised); border: 1px solid var(--border-strong);
  border-radius: var(--radius-md); padding: 0 var(--space-3); height: 44px;
  transition: border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out);
}
.faro-input:focus-within { border-color: var(--cognac); box-shadow: var(--ring); }
.faro-input[data-error="true"] { border-color: var(--negative); }
.faro-input input {
  flex: 1; border: none; outline: none; background: transparent;
  font-family: var(--font-sans); font-size: var(--text-base); color: var(--text-primary);
  min-width: 0; height: 100%;
}
.faro-input input::placeholder { color: var(--text-secondary); opacity: 0.8; }
.faro-input__affix { color: var(--text-secondary); display: inline-flex; align-items: center; }
.faro-input[data-disabled="true"] { opacity: 0.5; }
`;
function Input({
  label,
  hint,
  error,
  icon,
  suffix,
  id,
  className = '',
  disabled = false,
  ...rest
}) {
  if (typeof document !== 'undefined' && !document.getElementById('faro-input-css')) {
    const __s = document.createElement('style');
    __s.id = 'faro-input-css';
    __s.textContent = CSS;
    document.head.appendChild(__s);
  }
  const inputId = id || (label ? `f-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  return /*#__PURE__*/React.createElement("div", {
    className: ['faro-field', className].filter(Boolean).join(' ')
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: "faro-field__label",
    htmlFor: inputId
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    className: "faro-input",
    "data-error": !!error,
    "data-disabled": disabled
  }, icon ? /*#__PURE__*/React.createElement("span", {
    className: "faro-input__affix"
  }, icon) : null, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    disabled: disabled
  }, rest)), suffix ? /*#__PURE__*/React.createElement("span", {
    className: "faro-input__affix"
  }, suffix) : null), error ? /*#__PURE__*/React.createElement("span", {
    className: "faro-field__hint faro-field__hint--error"
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    className: "faro-field__hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.faro-select { position: relative; display: flex; align-items: center; }
.faro-select select {
  appearance: none; width: 100%; height: 44px;
  background: var(--surface-raised); border: 1px solid var(--border-strong);
  border-radius: var(--radius-md); padding: 0 var(--space-8) 0 var(--space-3);
  font-family: var(--font-sans); font-size: var(--text-base); color: var(--text-primary);
  cursor: pointer; transition: border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out);
}
.faro-select select:focus-visible { outline: none; border-color: var(--cognac); box-shadow: var(--ring); }
.faro-select__chev {
  position: absolute; right: var(--space-3); pointer-events: none;
  color: var(--text-secondary); display: inline-flex;
}
`;
function Select({
  children,
  value,
  defaultValue,
  onChange,
  className = '',
  ...rest
}) {
  if (typeof document !== 'undefined' && !document.getElementById('faro-select-css')) {
    const __s = document.createElement('style');
    __s.id = 'faro-select-css';
    __s.textContent = CSS;
    document.head.appendChild(__s);
  }
  return /*#__PURE__*/React.createElement("div", {
    className: ['faro-select', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("select", _extends({
    value: value,
    defaultValue: defaultValue,
    onChange: onChange
  }, rest), children), /*#__PURE__*/React.createElement("span", {
    className: "faro-select__chev",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m6 9 6 6 6-6"
  }))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// ui_kits/faro-app/Cobrar.jsx
try { (() => {
/* global React */
const {
  useState: cb_useState
} = React;
const {
  Card: CB_Card,
  Button: CB_Button,
  IconButton: CB_IconButton,
  Badge: CB_Badge
} = window.FaroDesignSystem_d3703a;
const CATALOG = [{
  id: 'a',
  name: 'Café americano',
  price: 42,
  cat: 'Bebidas'
}, {
  id: 'b',
  name: 'Capuccino',
  price: 54,
  cat: 'Bebidas'
}, {
  id: 'c',
  name: 'Latte',
  price: 58,
  cat: 'Bebidas'
}, {
  id: 'd',
  name: 'Espresso doble',
  price: 46,
  cat: 'Bebidas'
}, {
  id: 'e',
  name: 'Concha',
  price: 26,
  cat: 'Panadería'
}, {
  id: 'f',
  name: 'Croissant',
  price: 38,
  cat: 'Panadería'
}, {
  id: 'g',
  name: 'Pan dulce',
  price: 24,
  cat: 'Panadería'
}, {
  id: 'h',
  name: 'Galleta avena',
  price: 22,
  cat: 'Panadería'
}];
function money(n) {
  return n.toLocaleString('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}
function Cobrar() {
  const [cart, setCart] = cb_useState([{
    ...CATALOG[2],
    qty: 1
  }, {
    ...CATALOG[4],
    qty: 2
  }]);
  const add = p => setCart(c => {
    const f = c.find(x => x.id === p.id);
    return f ? c.map(x => x.id === p.id ? {
      ...x,
      qty: x.qty + 1
    } : x) : [...c, {
      ...p,
      qty: 1
    }];
  });
  const dec = id => setCart(c => c.flatMap(x => x.id === id ? x.qty > 1 ? [{
    ...x,
    qty: x.qty - 1
  }] : [] : [x]));
  const subtotal = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const iva = subtotal * 0.16;
  const total = subtotal + iva;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.5fr 1fr',
      gap: 'var(--space-6)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)',
      marginBottom: 'var(--space-4)'
    }
  }, ['Todo', 'Bebidas', 'Panadería'].map((t, i) => /*#__PURE__*/React.createElement(CB_Badge, {
    key: t,
    tone: i === 0 ? 'solid' : 'neutral',
    pill: true
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 'var(--space-3)'
    }
  }, CATALOG.map(p => /*#__PURE__*/React.createElement("button", {
    key: p.id,
    onClick: () => add(p),
    style: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 'var(--space-4)',
      minHeight: 104,
      padding: 'var(--space-4)',
      textAlign: 'left',
      cursor: 'pointer',
      background: 'var(--surface-raised)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      font: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-primary)',
      lineHeight: 1.25
    }
  }, p.name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontWeight: 700,
      fontSize: 18,
      color: 'var(--text-primary)'
    }
  }, "$", p.price))))), /*#__PURE__*/React.createElement(CB_Card, {
    raised: true,
    pad: "md"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontWeight: 700,
      fontSize: 'var(--text-lg)',
      color: 'var(--text-primary)'
    }
  }, "Ticket"), /*#__PURE__*/React.createElement(CB_IconButton, {
    variant: "solid",
    label: "Dictar pedido"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "mic"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-1)',
      minHeight: 120
    }
  }, cart.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--text-secondary)',
      fontSize: 14,
      padding: 'var(--space-4) 0'
    }
  }, "Toca un producto para agregarlo.") : cart.map(x => /*#__PURE__*/React.createElement("div", {
    key: x.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      padding: '8px 0',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => dec(x.id),
    "aria-label": "Quitar",
    style: {
      width: 26,
      height: 26,
      borderRadius: 8,
      border: '1px solid var(--border-strong)',
      background: 'var(--surface)',
      cursor: 'pointer',
      color: 'var(--text-primary)',
      fontWeight: 700
    }
  }, "\u2212"), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 18,
      textAlign: 'center',
      fontWeight: 700,
      fontVariantNumeric: 'tabular-nums',
      color: 'var(--text-primary)'
    }
  }, x.qty), /*#__PURE__*/React.createElement("button", {
    onClick: () => add(x),
    "aria-label": "Agregar",
    style: {
      width: 26,
      height: 26,
      borderRadius: 8,
      border: '1px solid var(--border-strong)',
      background: 'var(--surface)',
      cursor: 'pointer',
      color: 'var(--text-primary)',
      fontWeight: 700
    }
  }, "+")), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 14,
      color: 'var(--text-primary)',
      fontWeight: 500
    }
  }, x.name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      fontVariantNumeric: 'tabular-nums',
      color: 'var(--text-primary)'
    }
  }, "$", money(x.price * x.qty))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-4)',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement(Row, {
    label: "Subtotal",
    value: money(subtotal),
    muted: true
  }), /*#__PURE__*/React.createElement(Row, {
    label: "IVA (16%)",
    value: money(iva),
    muted: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border)',
      margin: '6px 0'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, "Total"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontWeight: 800,
      fontSize: 'var(--text-2xl)',
      color: 'var(--text-primary)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, "$", money(total)))), /*#__PURE__*/React.createElement(CB_Button, {
    variant: "primary",
    size: "lg",
    block: true,
    icon: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "credit-card"
    }),
    style: {
      marginTop: 'var(--space-5)'
    }
  }, "Cobrar $", money(total))));
}
function Row({
  label,
  value,
  muted
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: muted ? 'var(--text-secondary)' : 'var(--text-primary)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      color: muted ? 'var(--text-secondary)' : 'var(--text-primary)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, "$", value));
}
window.Cobrar = Cobrar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/faro-app/Cobrar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/faro-app/Dashboard.jsx
try { (() => {
/* global React */
const {
  Card: DB_Card,
  Metric,
  AIInsight,
  Badge: DB_Badge,
  Button: DB_Button
} = window.FaroDesignSystem_d3703a;
const WEEK = [{
  d: 'L',
  v: 62
}, {
  d: 'M',
  v: 48
}, {
  d: 'M',
  v: 71
}, {
  d: 'J',
  v: 80
}, {
  d: 'V',
  v: 96
}, {
  d: 'S',
  v: 100
}, {
  d: 'D',
  v: 54
}];
const TX = [{
  t: '10:24',
  item: 'Latte + Concha',
  amt: '84.00',
  method: 'Tarjeta'
}, {
  t: '10:19',
  item: 'Café americano',
  amt: '42.00',
  method: 'Efectivo'
}, {
  t: '10:11',
  item: 'Capuccino x2',
  amt: '108.00',
  method: 'Tarjeta'
}, {
  t: '09:58',
  item: 'Pan dulce (4)',
  amt: '96.00',
  method: 'Efectivo'
}];
function MiniChart() {
  const max = Math.max(...WEEK.map(w => w.v));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 'var(--space-3)',
      height: 140,
      marginTop: 'var(--space-2)'
    }
  }, WEEK.map((w, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: `${w.v / max * 120}px`,
      background: i === 5 ? 'var(--cognac)' : 'var(--pine-soft)',
      borderRadius: '6px 6px 0 0'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      fontWeight: 600
    }
  }, w.d))));
}
function Dashboard() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(DB_Card, {
    pad: "md"
  }, /*#__PURE__*/React.createElement(Metric, {
    label: "Ventas de hoy",
    prefix: "$",
    value: "8,420",
    delta: "12.4%",
    direction: "up",
    sub: "vs. ayer"
  })), /*#__PURE__*/React.createElement(DB_Card, {
    pad: "md"
  }, /*#__PURE__*/React.createElement(Metric, {
    label: "Ticket promedio",
    prefix: "$",
    value: "186",
    delta: "3.1%",
    direction: "down",
    sub: "vs. ayer"
  })), /*#__PURE__*/React.createElement(DB_Card, {
    pad: "md"
  }, /*#__PURE__*/React.createElement(Metric, {
    label: "Transacciones",
    value: "142",
    delta: "6.0%",
    direction: "up",
    sub: "al cierre"
  })), /*#__PURE__*/React.createElement(DB_Card, {
    pad: "md"
  }, /*#__PURE__*/React.createElement(Metric, {
    label: "Margen bruto",
    value: "61%",
    delta: "0%",
    direction: "flat",
    sub: "meta 60%"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.6fr 1fr',
      gap: 'var(--space-6)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(DB_Card, {
    title: "Ventas de la semana",
    action: /*#__PURE__*/React.createElement(DB_Badge, {
      tone: "positive",
      dot: true
    }, "+18% vs. semana previa")
  }, /*#__PURE__*/React.createElement(MiniChart, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(AIInsight, {
    title: "Se agota el caf\xE9 en grano",
    actions: /*#__PURE__*/React.createElement(DB_Button, {
      variant: "secondary",
      size: "sm"
    }, "Reordenar 12 kg")
  }, "Al ritmo actual quedan ~3 d\xEDas. Sugiero pedir el martes para no quebrar stock el fin de semana."), /*#__PURE__*/React.createElement(AIInsight, {
    eyebrow: "Faro IA",
    title: "Hora pico a las 10:00"
  }, "El 38% de tus ventas ocurre entre 9 y 11. Considera 1 persona extra en barra."))), /*#__PURE__*/React.createElement(DB_Card, {
    title: "Movimientos recientes",
    action: /*#__PURE__*/React.createElement(DB_Button, {
      variant: "ghost",
      size: "sm"
    }, "Ver todo")
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontVariantNumeric: 'tabular-nums'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      textAlign: 'left'
    }
  }, ['Hora', 'Concepto', 'Método', 'Monto'].map((h, i) => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: {
      fontSize: 11,
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)',
      fontWeight: 600,
      padding: '0 0 12px',
      textAlign: i === 3 ? 'right' : 'left'
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, TX.map((r, i) => /*#__PURE__*/React.createElement("tr", {
    key: i,
    style: {
      borderTop: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '12px 0',
      color: 'var(--text-secondary)',
      fontSize: 14
    }
  }, r.t), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '12px 0',
      color: 'var(--text-primary)',
      fontSize: 14,
      fontWeight: 500
    }
  }, r.item), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '12px 0'
    }
  }, /*#__PURE__*/React.createElement(DB_Badge, {
    tone: r.method === 'Tarjeta' ? 'cognac' : 'neutral'
  }, r.method)), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '12px 0',
      textAlign: 'right',
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, "$", r.amt)))))));
}
window.Dashboard = Dashboard;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/faro-app/Dashboard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/faro-app/Inventario.jsx
try { (() => {
/* global React */
const {
  useState: inv_useState
} = React;
const {
  Card: IN_Card,
  Badge: IN_Badge,
  Input: IN_Input,
  Select: IN_Select,
  IconButton: IN_IconButton,
  Button: IN_Button,
  AIInsight: IN_AIInsight
} = window.FaroDesignSystem_d3703a;
const ITEMS = [{
  sku: 'CAF-001',
  name: 'Café en grano (kg)',
  stock: 4,
  min: 10,
  price: 320,
  status: 'low'
}, {
  sku: 'LEC-002',
  name: 'Leche entera (L)',
  stock: 28,
  min: 12,
  price: 26,
  status: 'ok'
}, {
  sku: 'PAN-014',
  name: 'Harina panadera (kg)',
  stock: 9,
  min: 8,
  price: 24,
  status: 'ok'
}, {
  sku: 'AZU-007',
  name: 'Azúcar refinada (kg)',
  stock: 2,
  min: 6,
  price: 28,
  status: 'low'
}, {
  sku: 'VAS-021',
  name: 'Vasos 12oz (paq)',
  stock: 16,
  min: 10,
  price: 95,
  status: 'ok'
}, {
  sku: 'CHO-009',
  name: 'Chocolate cobertura',
  stock: 0,
  min: 4,
  price: 180,
  status: 'out'
}];
const STATUS = {
  ok: {
    tone: 'positive',
    label: 'En stock'
  },
  low: {
    tone: 'negative',
    label: 'Stock bajo'
  },
  out: {
    tone: 'neutral',
    label: 'Agotado'
  }
};
function Inventario() {
  const [q, setQ] = inv_useState('');
  const rows = ITEMS.filter(i => i.name.toLowerCase().includes(q.toLowerCase()));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(IN_AIInsight, {
    title: "2 productos bajo el m\xEDnimo, 1 agotado",
    actions: /*#__PURE__*/React.createElement(IN_Button, {
      variant: "secondary",
      size: "sm"
    }, "Generar pedido sugerido")
  }, "Faro detect\xF3 caf\xE9 en grano y az\xFAcar por debajo del punto de reorden, y chocolate cobertura agotado. Pedido estimado: $4,180."), /*#__PURE__*/React.createElement(IN_Card, {
    pad: "md"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      marginBottom: 'var(--space-4)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      maxWidth: 320
    }
  }, /*#__PURE__*/React.createElement(IN_Input, {
    icon: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "search"
    }),
    placeholder: "Buscar producto\u2026",
    value: q,
    onChange: e => setQ(e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 180
    }
  }, /*#__PURE__*/React.createElement(IN_Select, {
    defaultValue: "all"
  }, /*#__PURE__*/React.createElement("option", {
    value: "all"
  }, "Todas las categor\xEDas"), /*#__PURE__*/React.createElement("option", {
    value: "bebidas"
  }, "Bebidas"), /*#__PURE__*/React.createElement("option", {
    value: "insumos"
  }, "Insumos"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement(IN_Button, {
    variant: "primary",
    icon: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "plus"
    })
  }, "Nuevo"))), /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontVariantNumeric: 'tabular-nums'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, ['SKU', 'Producto', 'Existencia', 'Mínimo', 'Costo', 'Estado', ''].map((h, i) => /*#__PURE__*/React.createElement("th", {
    key: i,
    style: {
      fontSize: 11,
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)',
      fontWeight: 600,
      padding: '0 var(--space-3) 12px 0',
      textAlign: ['Existencia', 'Mínimo', 'Costo'].includes(h) ? 'right' : 'left'
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, rows.map(r => {
    const s = STATUS[r.status];
    return /*#__PURE__*/React.createElement("tr", {
      key: r.sku,
      style: {
        borderTop: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '14px var(--space-3) 14px 0',
        color: 'var(--text-secondary)',
        fontSize: 13
      }
    }, r.sku), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '14px var(--space-3) 14px 0',
        color: 'var(--text-primary)',
        fontSize: 14,
        fontWeight: 600
      }
    }, r.name), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '14px var(--space-3) 14px 0',
        textAlign: 'right',
        fontWeight: 700,
        color: r.status === 'ok' ? 'var(--text-primary)' : 'var(--negative)'
      }
    }, r.stock), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '14px var(--space-3) 14px 0',
        textAlign: 'right',
        color: 'var(--text-secondary)'
      }
    }, r.min), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '14px var(--space-3) 14px 0',
        textAlign: 'right',
        color: 'var(--text-primary)'
      }
    }, "$", r.price), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '14px var(--space-3) 14px 0'
      }
    }, /*#__PURE__*/React.createElement(IN_Badge, {
      tone: s.tone,
      dot: r.status !== 'out'
    }, s.label)), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '8px 0',
        textAlign: 'right'
      }
    }, /*#__PURE__*/React.createElement(IN_IconButton, {
      variant: "ghost",
      size: "sm",
      label: "M\xE1s"
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "more-horizontal"
    }))));
  })))));
}
window.Inventario = Inventario;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/faro-app/Inventario.jsx", error: String((e && e.message) || e) }); }

// ui_kits/faro-app/Sidebar.jsx
try { (() => {
/* global React */
const {
  Avatar: SB_Avatar
} = window.FaroDesignSystem_d3703a;
const NAV = [{
  id: 'dashboard',
  label: 'Resumen',
  icon: 'layout-dashboard'
}, {
  id: 'cobrar',
  label: 'Cobrar',
  icon: 'credit-card'
}, {
  id: 'inventario',
  label: 'Inventario',
  icon: 'package'
}, {
  id: 'insights',
  label: 'Insights IA',
  icon: 'sparkles'
}, {
  id: 'clientes',
  label: 'Clientes',
  icon: 'users'
}];
function Sidebar({
  active,
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 'var(--sidebar-w)',
      flex: 'none',
      background: 'var(--surface)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: 'var(--space-5)',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      padding: '0 var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/faro-mark.svg",
    alt: "Faro",
    style: {
      width: 36,
      height: 36
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontWeight: 800,
      fontSize: 24,
      letterSpacing: '-.02em',
      color: 'var(--text-primary)'
    }
  }, "Faro", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--cognac)'
    }
  }, "."))), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-1)'
    }
  }, NAV.map(n => {
    const on = active === n.id;
    return /*#__PURE__*/React.createElement("button", {
      key: n.id,
      onClick: () => onNavigate(n.id),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-3)',
        padding: '10px var(--space-3)',
        borderRadius: 'var(--radius-md)',
        border: 'none',
        cursor: 'pointer',
        textAlign: 'left',
        font: 'inherit',
        fontSize: 'var(--text-sm)',
        fontWeight: on ? 600 : 500,
        background: on ? 'var(--pine-wash)' : 'transparent',
        color: on ? 'var(--pine)' : 'var(--text-secondary)'
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": n.icon,
      style: {
        width: 18,
        height: 18
      }
    }), n.label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      padding: 'var(--space-3)',
      borderRadius: 'var(--radius-md)',
      background: 'var(--bg)',
      border: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement(SB_Avatar, {
    name: "Marisol Vega",
    tone: "pine",
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.2,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--text-primary)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, "Marisol Vega"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)'
    }
  }, "Cafeter\xEDa El Faro"))));
}
window.Sidebar = Sidebar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/faro-app/Sidebar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/faro-app/TopBar.jsx
try { (() => {
/* global React */
const {
  IconButton: TB_IconButton,
  Switch: TB_Switch
} = window.FaroDesignSystem_d3703a;
function TopBar({
  title,
  subtitle,
  dark,
  onToggleDark,
  children
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-4)',
      padding: 'var(--space-6) var(--space-8)',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontWeight: 800,
      fontSize: 'var(--text-2xl)',
      lineHeight: 1.1,
      letterSpacing: '-.02em',
      color: 'var(--text-primary)',
      margin: 0
    }
  }, title), subtitle ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-secondary)',
      marginTop: 4
    }
  }, subtitle) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-4)',
      flexShrink: 0
    }
  }, children, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-2)',
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": dark ? 'moon' : 'sun',
    style: {
      width: 18,
      height: 18
    }
  }), /*#__PURE__*/React.createElement(TB_Switch, {
    checked: dark,
    onChange: onToggleDark
  })), /*#__PURE__*/React.createElement(TB_IconButton, {
    variant: "outline",
    label: "Notificaciones"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "bell"
  }))));
}
window.TopBar = TopBar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/faro-app/TopBar.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.AIInsight = __ds_scope.AIInsight;

__ds_ns.Metric = __ds_scope.Metric;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

})();
