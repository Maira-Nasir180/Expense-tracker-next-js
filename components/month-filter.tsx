import { monthLabel } from "@/lib/format";

interface MonthFilterProps {
  months: string[];
  selected: string;
  onSelect: (month: string) => void;
}

export function MonthFilter({ months, selected, onSelect }: MonthFilterProps) {
  if (months.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {months.map((month) => (
        <button
          key={month}
          onClick={() => onSelect(month)}
          className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
            month === selected
              ? "border-ink bg-ink text-paper"
              : "border-ink/15 text-ink/60 hover:border-ink/30"
          }`}
        >
          {monthLabel(month)}
        </button>
      ))}
    </div>
  );
}
