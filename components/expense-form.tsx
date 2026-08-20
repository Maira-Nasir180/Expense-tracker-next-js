"use client";

import { FormEvent, useState } from "react";
import { CATEGORIES, Category, Expense, ExpenseDraft } from "@/lib/types";
import { todayISO } from "@/lib/format";

const emptyDraft: ExpenseDraft = {
  title: "",
  amount: 0,
  category: "food",
  date: todayISO(),
  note: "",
};

interface ExpenseFormProps {
  editingExpense: Expense | null;
  onSubmit: (draft: ExpenseDraft) => void;
  onCancelEdit: () => void;
}

export function ExpenseForm({ editingExpense, onSubmit, onCancelEdit }: ExpenseFormProps) {
  const [draft, setDraft] = useState<ExpenseDraft>(editingExpense ?? emptyDraft);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!draft.title.trim() || draft.amount <= 0) return;

    onSubmit({ ...draft, title: draft.title.trim() });
    if (!editingExpense) setDraft(emptyDraft);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-ink/10 bg-white/40 p-5 shadow-sm"
    >
      <h2 className="mb-4 font-serif text-lg font-semibold text-ink">
        {editingExpense ? "Edit entry" : "New entry"}
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2 flex flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wide text-ink/60">
            What was it for
          </span>
          <input
            type="text"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            placeholder="e.g. Grocery run"
            className="rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm text-ink focus:border-moss"
            required
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wide text-ink/60">Amount</span>
          <input
            type="number"
            min={1}
            step="0.01"
            value={draft.amount || ""}
            onChange={(e) => setDraft({ ...draft, amount: Number(e.target.value) })}
            placeholder="0"
            className="rounded-md border border-ink/15 bg-paper px-3 py-2 font-mono text-sm text-ink focus:border-moss"
            required
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wide text-ink/60">Date</span>
          <input
            type="date"
            value={draft.date}
            onChange={(e) => setDraft({ ...draft, date: e.target.value })}
            className="rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm text-ink focus:border-moss"
            required
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wide text-ink/60">
            Category
          </span>
          <select
            value={draft.category}
            onChange={(e) => setDraft({ ...draft, category: e.target.value as Category })}
            className="rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm text-ink focus:border-moss"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wide text-ink/60">
            Note (optional)
          </span>
          <input
            type="text"
            value={draft.note}
            onChange={(e) => setDraft({ ...draft, note: e.target.value })}
            placeholder="Anything worth remembering"
            className="rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm text-ink focus:border-moss"
          />
        </label>
      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="submit"
          className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper transition hover:bg-ink-light"
        >
          {editingExpense ? "Save changes" : "Add expense"}
        </button>
        {editingExpense && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-md border border-ink/15 px-4 py-2 text-sm font-medium text-ink/70 transition hover:bg-ink/5"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
