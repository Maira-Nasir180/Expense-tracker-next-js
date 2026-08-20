"use client";

import { useEffect, useMemo, useState } from "react";
import { Expense, ExpenseDraft } from "@/lib/types";
import { loadExpenses, saveExpenses } from "@/lib/storage";
import { monthKey } from "@/lib/format";

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // load once on mount - can't read localStorage during SSR
  useEffect(() => {
    setExpenses(loadExpenses());
    setHydrated(true);
  }, []);

  // persist on every change, but not before we've hydrated
  // (otherwise the initial empty array would wipe out saved data)
  useEffect(() => {
    if (hydrated) saveExpenses(expenses);
  }, [expenses, hydrated]);

  function addExpense(draft: ExpenseDraft) {
    const expense: Expense = { ...draft, id: crypto.randomUUID() };
    setExpenses((prev) => [expense, ...prev]);
  }

  function updateExpense(id: string, draft: ExpenseDraft) {
    setExpenses((prev) => prev.map((e) => (e.id === id ? { ...draft, id } : e)));
  }

  function deleteExpense(id: string) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  const availableMonths = useMemo(() => {
    const keys = new Set(expenses.map((e) => monthKey(e.date)));
    return Array.from(keys).sort().reverse();
  }, [expenses]);

  return {
    expenses,
    hydrated,
    addExpense,
    updateExpense,
    deleteExpense,
    availableMonths,
  };
}
