// Buttons, switches and forms, the same as HiOSMobile's.
// Their styles are in controls.css
import { useEffect, useRef, useState } from "react";
import "./controls.css";
import Icon from "./Icon";

// A full-width button with an icon. Add `main` to the most important one
export function ActionButton({ icon, main = false, children, ...rest }) {
  return (
    <button type="button" className={`hm-action ${main ? "is-main" : ""}`} {...rest}>
      <Icon name={icon} />
      {children}
    </button>
  );
}

// A coloured box with an icon and heading
export function Info({ icon, title, children }) {
  return (
    <div className="hm-info">
      <h3>
        <Icon name={icon} />
        {title}
      </h3>
      <p>{children}</p>
    </div>
  );
}

// Big words along the top that swap what's shown below.
// Each tab needs an id, label and description
export function Tabs({ tabs, value, onChange, children }) {
  const buttons = useRef([]);
  const current = tabs.find((tab) => tab.id === value);

  useEffect(() => {
    document.title = `${current.label} - HiEnterprises™`;
  }, [current.label]);

  const handleKeyDown = (e, index) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + tabs.length) % tabs.length;
    onChange(tabs[next].id);
    buttons.current[next].focus();
  };

  return (
    <main className="hm-column">
      <header className="hm-panel">
        <div className="hm-tabs" role="tablist">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              ref={(el) => {
                buttons.current[index] = el;
              }}
              type="button"
              role="tab"
              aria-selected={tab.id === value}
              tabIndex={tab.id === value ? 0 : -1}
              onClick={() => onChange(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <p>{current.description}</p>
      </header>
      <div key={value} className="hm-page" role="tabpanel" aria-label={current.label}>
        {children}
      </div>
    </main>
  );
}

export function Switch({ label, checked, onChange, disabled }) {
  return (
    <label className="hm-switch">
      {label}
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
      />
    </label>
  );
}

// A list to choose from. Each option needs a value and label
export function Dropdown({ label, value, onChange, options, disabled }) {
  return (
    <div className="hm-dropdown">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <Icon name="keyboard_arrow_down" />
    </div>
  );
}

export function Slider({ label, unit, value, onChange, ...rest }) {
  return (
    <label className="hm-slider">
      {label}: {value}
      {unit}
      <input
        type="range"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        {...rest}
      />
    </label>
  );
}

// A box to type in, with its label inside
export function Field({ label, onChange, children, ...rest }) {
  return (
    <label className="hm-field">
      <span>{label}</span>
      <input type="text" required onChange={(e) => onChange(e.target.value)} {...rest} />
      {children}
    </label>
  );
}

// Lets people check what they've typed
export function PasswordField({ label = "password", ...rest }) {
  const [shown, setShown] = useState(false);

  return (
    <Field
      label={label}
      autoCapitalize="none"
      spellCheck={false}
      {...rest}
      type={shown ? "text" : "password"}
    >
      <button
        type="button"
        aria-label={shown ? "Hide password" : "Show password"}
        onClick={() => setShown(!shown)}
      >
        <Icon name={shown ? "visibility_off" : "visibility"} />
      </button>
    </Field>
  );
}

export const FormError = ({ children }) =>
  children ? (
    <p className="hm-error" role="alert">
      {children}
    </p>
  ) : null;
