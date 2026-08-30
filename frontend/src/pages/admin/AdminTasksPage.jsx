import {
  useEffect,
  useMemo,
  useState
} from "react";

import {
  fetchAdminTasks
} from "../../api/adminApi.js";

import AdminNavigation from "../../components/admin/AdminNavigation.jsx";

import Loader from "../../components/common/Loader.jsx";
import Message from "../../components/common/Message.jsx";
import PageHeader from "../../components/common/PageHeader.jsx";

import TaskFilter from "../../components/tasks/TaskFilter.jsx";
import TaskStatusBadge from "../../components/tasks/TaskStatusBadge.jsx";

import {
  getApiErrorMessage
} from "../../utils/api-error.js";

import {
  formatDate,
  formatDateTime
} from "../../utils/date.js";

export default function AdminTasksPage() {
  const [tasks, setTasks] =
    useState([]);

  const [selectedFilter, setSelectedFilter] =
    useState("ALL");

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    setLoading(true);
    setError("");

    try {
      const result =
        await fetchAdminTasks();

      setTasks(result.tasks);
    } catch (requestError) {
      setError(
        getApiErrorMessage(
          requestError,
          "Unable to load administrator tasks"
        )
      );
    } finally {
      setLoading(false);
    }
  }

  const filteredTasks = useMemo(() => {
    if (selectedFilter === "ALL") {
      return tasks;
    }

    return tasks.filter(
      (task) =>
        task.status === selectedFilter
    );
  }, [tasks, selectedFilter]);

  if (loading) {
    return (
      <Loader message="Loading all tasks..." />
    );
  }

  return (
    <div className="space-y-7">
      <PageHeader
        title="All Tasks"
        description="View tasks created by every application user."
        action={
          <button
            type="button"
            onClick={loadTasks}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Refresh
          </button>
        }
      />

      <AdminNavigation />

      {error && (
        <Message type="error">
          {error}
        </Message>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <TaskFilter
          value={selectedFilter}
          onChange={setSelectedFilter}
        />

        <p className="text-sm font-semibold text-slate-600">
          Showing {filteredTasks.length} of{" "}
          {tasks.length} tasks
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        {tasks.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No tasks have been created.
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No tasks match this status filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-[1000px] divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    Task
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    Owner
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    Status
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    Due Date
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    Created
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredTasks.map((task) => (
                  <tr key={task.id}>
                    <td className="max-w-sm px-5 py-4 align-top">
                      <p className="break-words font-semibold text-slate-900">
                        {task.title}
                      </p>

                      {task.description && (
                        <p className="mt-2 line-clamp-2 break-words text-sm leading-6 text-slate-500">
                          {task.description}
                        </p>
                      )}

                      <p className="mt-2 text-xs font-semibold text-slate-400">
                        ID: {task.id}
                      </p>
                    </td>

                    <td className="px-5 py-4 align-top">
                      {task.user ? (
                        <>
                          <p className="font-semibold text-slate-900">
                            {task.user.name}
                          </p>

                          <p className="mt-1 text-sm text-slate-500">
                            {task.user.email}
                          </p>
                        </>
                      ) : (
                        <span className="text-sm text-slate-400">
                          User unavailable
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4 align-top">
                      <TaskStatusBadge
                        status={task.status}
                      />
                    </td>

                    <td className="px-5 py-4 align-top text-sm text-slate-600">
                      {formatDate(task.dueDate)}
                    </td>

                    <td className="px-5 py-4 align-top text-sm text-slate-600">
                      {formatDateTime(
                        task.createdAt
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}