export default function Tag({ children }) {
  return (
    <li className="rounded-full bg-mint/12 px-3 py-1 text-xs font-medium leading-5 text-accent">
      {children}
    </li>
  );
}

export function TagList({ items, className = "" }) {
  if (!items?.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Technologies">
      {items.map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </ul>
  );
}
