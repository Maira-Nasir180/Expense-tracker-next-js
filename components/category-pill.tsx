import { Category, categoryMeta } from "@/lib/types";

export function CategoryPill({ category }: { category: Category }) {
  const meta = categoryMeta(category);

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-ink"
      style={{ backgroundColor: `${meta.color}33` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: meta.color }} />
      {meta.label}
    </span>
  );
}
