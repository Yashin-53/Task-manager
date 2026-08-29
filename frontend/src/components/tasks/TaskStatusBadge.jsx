export default function TaskStatusBadge({
  status
}) {
  const isCompleted =
    status === "COMPLETED";

  return (
    <span
      className={[
        "inline-flex rounded-full px-3 py-1 text-xs font-bold",
        isCompleted
          ? "bg-emerald-100 text-emerald-700"
          : "bg-amber-100 text-amber-700"
      ].join(" ")}
    >
      {isCompleted ? "Completed" : "Pending"}
    </span>
  );
}