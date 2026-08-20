"use client";

import { Expense } from "@/lib/types";
import { formatAmount, formatDate } from "@/lib/format";
import { CategoryPill } from "./category-pill";

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export function ExpenseList({ expenses, onEdit, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-ink/20 p-8 text-center text-sm text-ink/50">
        No entries for this month yet. Add one above to start the ledger.
      </div>
    );
  }

  return (
    <ul className="divide-y divide-ink/10 rounded-lg border border-ink/10 bg-white/40 shadow-sm">
      {expenses.map((expense) => (
        <li
          key={expense.id}
          className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
        >
          <div className="min-w-0">
            <p className="truncate font-medium text-ink">{expense.title}</p>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink/60">
              <span>{formatDate(expense.date)}</span>
              <CategoryPill category={expense.category} />
              {expense.note && <span className="italic">{expense.note}</span>}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-sm font-semibold text-ink">
              {formatAmount(expense.amount)}
            </span>
            <div className="flex gap-2 text-xs">
              <button
                onClick={() => onEdit(expense)}
                className="text-ink/60 underline-offset-2 hover:text-moss hover:underline"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(expense.id)}
                className="text-ink/60 underline-offset-2 hover:text-rust hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
