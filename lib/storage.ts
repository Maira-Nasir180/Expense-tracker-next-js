import { Expense } from "./types";

const STORAGE_KEY = "expense-tracker:expenses";

export function loadExpenses(): Expense[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // corrupted or blocked storage shouldn't crash the app
    return [];
  }
}

export function saveExpenses(expenses: Expense[]) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch {
    // storage full or disabled - fail silently, nothing the user can do here
  }
}
