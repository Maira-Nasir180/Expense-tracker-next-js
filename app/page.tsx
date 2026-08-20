"use client";

import { useEffect, useMemo, useState } from "react";
import { useExpenses } from "@/hooks/use-expenses";
import { ExpenseForm } from "@/components/expense-form";
import { ExpenseList } from "@/components/expense-list";
import { ExpenseSummary } from "@/components/expense-summary";
import { MonthFilter } from "@/components/month-filter";
import { Expense, ExpenseDraft } from "@/lib/types";
import { monthKey, todayISO } from "@/lib/format";

export default function Home() {
  const { expenses, hydrated, addExpense, updateExpense, deleteExpense, availableMonths } =
    useExpenses();

  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [selectedMonth, setSelectedMonth] = useState(monthKey(todayISO()));

  // once real data loads, default to the most recent month that actually has entries
  useEffect(() => {
    if (hydrated && availableMonths.length > 0 && !availableMonths.includes(selectedMonth)) {
      setSelectedMonth(availableMonths[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  const monthsToShow = useMemo(() => {
    const current = monthKey(todayISO());
    return availableMonths.includes(current) ? availableMonths : [current, ...availableMonths];
  }, [availableMonths]);

  const visibleExpenses = useMemo(
    () => expenses.filter((e) => monthKey(e.date) === selectedMonth),
    [expenses, selectedMonth]
  );

  function handleSubmit(draft: ExpenseDraft) {
    if (editingExpense) {
      updateExpense(editingExpense.id, draft);
      setEditingExpense(null);
    } else {
      addExpense(draft);
      setSelectedMonth(monthKey(draft.date));
    }
  }

  function handleDelete(id: string) {
    if (editingExpense?.id === id) setEditingExpense(null);
    deleteExpense(id);
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      <header className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-moss-dark">Ledger</p>
        <h1 className="mt-1 font-serif text-3xl font-bold text-ink">Expense Tracker</h1>
        <p className="mt-1 text-sm text-ink/60">
          Entries stay on this device - nothing is sent anywhere.
        </p>
      </header>

      <section className="mb-8 grid gap-6 sm:grid-cols-[1fr_260px]">
        <ExpenseForm
          key={editingExpense?.id ?? "new"}
          editingExpense={editingExpense}
          onSubmit={handleSubmit}
          onCancelEdit={() => setEditingExpense(null)}
        />
        <ExpenseSummary expenses={visibleExpenses} />
      </section>

      <section className="mb-4">
        <MonthFilter months={monthsToShow} selected={selectedMonth} onSelect={setSelectedMonth} />
      </section>

      <ExpenseList expenses={visibleExpenses} onEdit={setEditingExpense} onDelete={handleDelete} />
    </main>
  );
}
