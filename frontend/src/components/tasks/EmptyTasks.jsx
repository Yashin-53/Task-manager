import { Link } from "react-router-dom";

export default function EmptyTasks({
  filtered = false
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-2xl">
        ✓
      </div>

      <h2 className="mt-5 text-xl font-bold text-slate-900">
        {filtered
          ? "No tasks match this filter"
          : "No tasks created yet"}
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
        {filtered
          ? "Choose another status filter to view your remaining tasks."
          : "Create your first task and start organizing your work."}
      </p>

      {!filtered && (
        <Link
          to="/tasks/new"
          className="mt-6 inline-flex rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Create First Task
        </Link>
      )}
    </div>
  );
}