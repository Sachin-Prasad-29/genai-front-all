import type { TaskFilters, TaskStatus, TaskScope } from "../types";

interface Props {
  filters: TaskFilters;
  onChange: (f: TaskFilters) => void;
}

const STATUS_OPTIONS: { label: string; value: TaskStatus | "" }[] = [
  { label: "All", value: "" },
  { label: "Pending", value: "pending" },
  { label: "Completed", value: "completed" },
];

const SCOPE_OPTIONS: { label: string; value: TaskScope | "" }[] = [
  { label: "All time", value: "" },
  { label: "This week", value: "this_week" },
  { label: "Upcoming", value: "upcoming" },
];

export default function TaskFilters({ filters, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      {/* Status pills */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
        {STATUS_OPTIONS.map((opt) => {
          const active = (filters.status ?? "") === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() =>
                onChange({ ...filters, status: opt.value as TaskStatus | undefined })
              }
              className={`px-3 py-1 text-sm rounded-lg font-medium transition-all ${
                active
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Scope pills */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
        {SCOPE_OPTIONS.map((opt) => {
          const active = (filters.scope ?? "") === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() =>
                onChange({ ...filters, scope: opt.value as TaskScope | undefined })
              }
              className={`px-3 py-1 text-sm rounded-lg font-medium transition-all ${
                active
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

