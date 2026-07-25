const TONE_CLASSES = {
  default: "border-border-color text-muted",
  accent: "border-accent/40 text-accent",
  success: "border-success/40 text-success",
};

export default function Badge({ children, tone = "default", className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}