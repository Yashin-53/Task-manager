function SummaryCard({
  label,
  value,
  description
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-slate-500">
        {label}
      </p>

      <p className="mt-2 text-3xl font-bold text-slate-900">
        {value}
      </p>

      <p className="mt-2 text-sm text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default function TaskSummary({
  tasks
}) {
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "PENDING"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "COMPLETED"
  ).length;

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <SummaryCard
        label="Total Tasks"
        value={totalTasks}
        description="All your personal tasks"
      />

      <SummaryCard
        label="Pending"
        value={pendingTasks}
        description="Tasks waiting to be completed"
      />

      <SummaryCard
        label="Completed"
        value={completedTasks}
        description="Tasks you have finished"
      />
    </div>
  );
}