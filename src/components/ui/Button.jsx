import Link from "next/link";

const VARIANT_CLASSES = {
  primary: "bg-accent text-[#050816] hover:bg-accent/90 font-semibold",
  secondary:
    "border border-border-color text-foreground hover:border-accent/60 hover:text-accent",
  ghost: "text-muted hover:text-foreground",
};

const SIZE_CLASSES = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

/**
 * Single source of truth for every button/link-styled-as-button on the site.
 * Renders a Next.js <Link> for internal/external hrefs, or a <button> when
 * no href is given (e.g. form submit).
 */
export default function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  external = false,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-md transition-colors duration-200 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}