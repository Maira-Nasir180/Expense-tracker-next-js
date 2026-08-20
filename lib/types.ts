export type Category =
  | "food"
  | "transport"
  | "bills"
  | "shopping"
  | "health"
  | "entertainment"
  | "other";

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string; // ISO date, e.g. "2026-08-20"
  note?: string;
}

// what the form collects before we stamp an id on it
export type ExpenseDraft = Omit<Expense, "id">;

export const CATEGORIES: { value: Category; label: string; color: string }[] = [
  { value: "food", label: "Food", color: "#C9A24B" },
  { value: "transport", label: "Transport", color: "#5B8C7B" },
  { value: "bills", label: "Bills", color: "#C4523F" },
  { value: "shopping", label: "Shopping", color: "#8C6FB3" },
  { value: "health", label: "Health", color: "#4A90A4" },
  { value: "entertainment", label: "Entertainment", color: "#D97757" },
  { value: "other", label: "Other", color: "#7A7568" },
];

export function categoryMeta(category: Category) {
  return CATEGORIES.find((c) => c.value === category) ?? CATEGORIES[CATEGORIES.length - 1];
}
