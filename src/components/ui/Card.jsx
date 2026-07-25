export default function Card({ children, className = "", as: Tag = "div", ...props }) {
  return (
    <Tag className={`rounded-xl border border-border-color bg-surface p-6 ${className}`} {...props}>
      {children}
    </Tag>
  );
}