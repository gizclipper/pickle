import type { ReactNode } from "react";

// React versions of the Octo Jet design-system components (Octo Jet/components/bundle.js), same
// class names and markup, so the bundle's CSS in globals.css styles them unchanged.

function cx(...c: (string | false | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function Button({
  variant = "primary",
  size,
  href,
  type = "button",
  icon,
  className,
  children,
  external,
}: {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "md" | "sm";
  href?: string;
  type?: "button" | "submit" | "reset";
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
  external?: boolean;
}) {
  const cls = cx("oj-btn", `oj-btn--${variant}`, size === "sm" && "oj-btn--sm", className);
  if (href) {
    return (
      <a className={cls} href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
        {icon}
        {children}
      </a>
    );
  }
  return (
    <button className={cls} type={type}>
      {icon}
      {children}
    </button>
  );
}

export function Badge({
  tone = "aqua",
  icon,
  children,
}: {
  tone?: "aqua" | "navy" | "success" | "neutral";
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <span className={cx("oj-badge", `oj-badge--${tone}`)}>
      {icon}
      {children}
    </span>
  );
}

export function ServiceCard({
  title,
  description,
  icon,
  bubbles = true,
  id,
  href,
  linkLabel = "Learn more",
}: {
  title: string;
  description?: string;
  icon?: ReactNode;
  bubbles?: boolean;
  id?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <article className={cx("oj-card", href && "oj-card--link")} id={id}>
      {bubbles && (
        <>
          <span className="oj-card__bubble" style={{ width: 96, height: 96, right: -32, top: -32 }} aria-hidden="true" />
          <span className="oj-card__bubble" style={{ width: 20, height: 20, right: 64, top: 20 }} aria-hidden="true" />
        </>
      )}
      {icon && <div className="oj-card__icon">{icon}</div>}
      <h3 className="oj-card__title">{title}</h3>
      {description && <p className="oj-card__text">{description}</p>}
      {/* The link stretches over the whole card (see .oj-card--link in globals.css). */}
      {href && <a className="oj-card__link" href={href} aria-label={`${linkLabel}: ${title}`}>{linkLabel} →</a>}
    </article>
  );
}

export function TextField({
  label,
  id,
  name,
  type = "text",
  placeholder,
  hint,
  multiline,
  rows = 3,
  required,
  autoComplete,
}: {
  label: string;
  id: string;
  name: string;
  type?: string;
  placeholder?: string;
  hint?: string;
  multiline?: boolean;
  rows?: number;
  required?: boolean;
  autoComplete?: string;
}) {
  const common = {
    id,
    name,
    className: "oj-field__input",
    placeholder,
    required,
    autoComplete,
    "aria-describedby": hint ? `${id}-hint` : undefined,
  };
  return (
    <div className="oj-field">
      <label className="oj-field__label" htmlFor={id}>{label}</label>
      {multiline ? <textarea {...common} rows={rows} /> : <input {...common} type={type} />}
      {hint && <div className="oj-field__hint" id={`${id}-hint`}>{hint}</div>}
    </div>
  );
}
