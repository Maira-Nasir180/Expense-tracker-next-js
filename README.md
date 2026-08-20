# Expense Tracker

Simple local-first expense tracker built with Next.js (App Router) + TypeScript + Tailwind.

## Running it

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## How it's put together

```
app/
  layout.tsx        root layout, fonts + metadata
  page.tsx           the page - wires the hook to the UI
  globals.css
components/
  expense-form.tsx    add / edit form
  expense-list.tsx     entries for the selected month
  expense-summary.tsx  total + per-category breakdown
  category-pill.tsx    small colored category tag
  month-filter.tsx     month switcher
hooks/
  use-expenses.ts     owns the state, persists to localStorage
lib/
  types.ts             Expense / Category types + category metadata
  storage.ts           localStorage read/write, SSR-safe
  format.ts            currency + date formatting
```

Data is kept in `localStorage` under the key `expense-tracker:expenses` - there's no backend,
so clearing browser storage clears the ledger. Swapping in a real API later just means replacing
`lib/storage.ts` and the two `useEffect`s in `use-expenses.ts`; nothing else touches storage
directly.
