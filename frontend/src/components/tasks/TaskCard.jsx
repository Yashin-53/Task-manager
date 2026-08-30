import { Link } from "react-router-dom";

import TaskStatusBadge from "./TaskStatusBadge.jsx";
import { formatDate } from "../../utils/date.js";

export default function TaskCard({
  task,
  completing,
  onComplete,
  onDelete
}) {
  const isCompleted =
    task.status === "COMPLETED";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2
            className={[
              "break-words text-lg font-bold",
              isCompleted
                ? "text-slate-500 line-through"
                : "text-slate-900"
            ].join(" ")}
          >
            {task.title}
          </h2>

          {task.description ? (
            <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-600">
              {task.description}
            </p>
          ) : (
            <p className="mt-2 text-sm italic text-slate-400">
              No description
            </p>
          )}
        </div>

        <TaskStatusBadge
          status={task.status}
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-100 pt-4 text-sm text-slate-500">
        <p>
          <span className="font-semibold text-slate-700">
            Due:
          </span>{" "}
          {formatDate(task.dueDate)}
        </p>

        <p>
          <span className="font-semibold text-slate-700">
            Task ID:
          </span>{" "}
          {task.id}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {!isCompleted && (
          <button
            type="button"
            onClick={() => onComplete(task)}
            disabled={completing}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-400"
          >
            {completing
              ? "Completing..."
              : "Mark Complete"}
          </button>
        )}

        {isCompleted && (
          <Link
            to={`/tasks/${task.id}/edit`}
            className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-800 transition hover:bg-amber-100"
          >
            Reopen or Edit
          </Link>
        )}

        {!isCompleted && (
          <Link
            to={`/tasks/${task.id}/edit`}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Edit
          </Link>
        )}

        <button
          type="button"
          onClick={() => onDelete(task)}
          className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </article>
  );
}