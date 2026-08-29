const filters = [
  {
    value: "ALL",
    label: "All"
  },
  {
    value: "PENDING",
    label: "Pending"
  },
  {
    value: "COMPLETED",
    label: "Completed"
  }
];

export default function TaskFilter({
  value,
  onChange
}) {
  return (
    <div
      className="inline-flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-2"
      aria-label="Task status filter"
    >
      {filters.map((filter) => {
        const isActive =
          value === filter.value;

        return (
          <button
            key={filter.value}
            type="button"
            onClick={() =>
              onChange(filter.value)
            }
            className={[
              "rounded-lg px-4 py-2 text-sm font-semibold transition",
              isActive
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            ].join(" ")}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}