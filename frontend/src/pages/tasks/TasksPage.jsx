import {
  useEffect,
  useMemo,
  useState
} from "react";

import {
  Link,
  useSearchParams
} from "react-router-dom";

import {
  fetchTasks,
  updateTask
} from "../../api/taskApi.js";

import EmptyTasks from "../../components/tasks/EmptyTasks.jsx";
import TaskCard from "../../components/tasks/TaskCard.jsx";
import TaskFilter from "../../components/tasks/TaskFilter.jsx";
import TaskSummary from "../../components/tasks/TaskSummary.jsx";

import Loader from "../../components/common/Loader.jsx";
import Message from "../../components/common/Message.jsx";
import PageHeader from "../../components/common/PageHeader.jsx";

import {
  getApiErrorMessage
} from "../../utils/api-error.js";

export default function TasksPage() {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const [tasks, setTasks] = useState([]);

  const [selectedFilter, setSelectedFilter] =
    useState("ALL");

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [successMessage, setSuccessMessage] =
    useState("");

  const [
    completingTaskId,
    setCompletingTaskId
  ] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    if (
      searchParams.get("created") === "true"
    ) {
      setSuccessMessage(
        "Task created successfully."
      );

      setSearchParams(
        {},
        {
          replace: true
        }
      );
    }
  }, [searchParams, setSearchParams]);

  async function loadTasks() {
    setLoading(true);
    setError("");

    try {
      const result = await fetchTasks();

      setTasks(result.tasks);
    } catch (requestError) {
      setError(
        getApiErrorMessage(
          requestError,
          "Unable to load tasks"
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

  async function handleComplete(task) {
    setCompletingTaskId(task.id);
    setError("");
    setSuccessMessage("");

    try {
      const updatedTask = await updateTask(
        task.id,
        {
          status: "COMPLETED"
        }
      );

      setTasks((currentTasks) =>
        currentTasks.map((currentTask) =>
          currentTask.id === updatedTask.id
            ? updatedTask
            : currentTask
        )
      );

      setSuccessMessage(
        `"${updatedTask.title}" marked as completed.`
      );
    } catch (requestError) {
      setError(
        getApiErrorMessage(
          requestError,
          "Unable to complete task"
        )
      );
    } finally {
      setCompletingTaskId(null);
    }
  }

  function handleDeletePlaceholder() {
    setSuccessMessage("");
    setError(
      "Task deletion will be connected in Part 14."
    );
  }

  if (loading) {
    return (
      <Loader message="Loading your tasks..." />
    );
  }

  return (
    <div className="space-y-7">
      <PageHeader
        title="My Tasks"
        description="Create, organize and complete your personal tasks."
        action={
          <Link
            to="/tasks/new"
            className="inline-flex rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Create Task
          </Link>
        }
      />

      {error && (
        <Message type="error">
          {error}
        </Message>
      )}

      {successMessage && (
        <Message type="success">
          {successMessage}
        </Message>
      )}

      <TaskSummary tasks={tasks} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <TaskFilter
          value={selectedFilter}
          onChange={setSelectedFilter}
        />

        <button
          type="button"
          onClick={loadTasks}
          className="self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:self-auto"
        >
          Refresh Tasks
        </button>
      </div>

      {tasks.length === 0 ? (
        <EmptyTasks />
      ) : filteredTasks.length === 0 ? (
        <EmptyTasks filtered />
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              completing={
                completingTaskId === task.id
              }
              onComplete={handleComplete}
              onDelete={
                handleDeletePlaceholder
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}