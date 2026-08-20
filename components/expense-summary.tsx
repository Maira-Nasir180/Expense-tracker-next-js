import { CATEGORIES, Expense } from "@/lib/types";
import { formatAmount } from "@/lib/format";

export function ExpenseSummary({ expenses }: { expenses: Expense[] }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const byCategory = CATEGORIES.map((c) => ({
    ...c,
    total: expenses.filter((e) => e.category === c.value).reduce((sum, e) => sum + e.amount, 0),
  })).filter((c) => c.total > 0);

  return (
    <div className="rounded-lg border border-ink/10 bg-white/40 p-5 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-ink/60">Total spent</p>
      <p className="mt-1 font-mono text-3xl font-semibold text-ink">{formatAmount(total)}</p>

      {byCategory.length > 0 && (
        <div className="mt-5 space-y-2.5">
          {byCategory
            .sort((a, b) => b.total - a.total)
            .map((c) => {
              const share = total > 0 ? (c.total / total) * 100 : 0;
              return (
                <div key={c.value}>
                  <div className="mb-1 flex items-center justify-between text-xs text-ink/70">
                    <span>{c.label}</span>
                    <span className="font-mono">{formatAmount(c.total)}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-ink/10">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${share}%`, backgroundColor: c.color }}
                    />
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}
