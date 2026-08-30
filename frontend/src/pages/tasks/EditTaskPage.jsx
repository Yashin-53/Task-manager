import {
  useEffect,
  useState
} from "react";

import {
  Link,
  useNavigate,
  useParams
} from "react-router-dom";

import {
  fetchTaskById,
  updateTask
} from "../../api/taskApi.js";

import Loader from "../../components/common/Loader.jsx";
import Message from "../../components/common/Message.jsx";
import PageHeader from "../../components/common/PageHeader.jsx";
import TaskForm from "../../components/tasks/TaskForm.jsx";

import {
  getApiErrorMessage,
  getApiFieldErrors
} from "../../utils/api-error.js";

const initialFormData = {
  title: "",
  description: "",
  dueDate: "",
  status: "PENDING"
};

export default function EditTaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState(initialFormData);

  const [fieldErrors, setFieldErrors] =
    useState({});

  const [requestError, setRequestError] =
    useState("");

  const [loadingTask, setLoadingTask] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  useEffect(() => {
    async function loadTask() {
      setLoadingTask(true);
      setRequestError("");

      try {
        const task = await fetchTaskById(id);

        setFormData({
          title: task.title || "",
          description:
            task.description || "",
          dueDate:
            task.dueDate || "",
          status:
            task.status || "PENDING"
        });
      } catch (error) {
        setRequestError(
          getApiErrorMessage(
            error,
            "Unable to load task"
          )
        );
      } finally {
        setLoadingTask(false);
      }
    }

    loadTask();
  }, [id]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));

    setFieldErrors((currentErrors) => ({
      ...currentErrors,
      [name]: undefined
    }));

    setRequestError("");
  }

  function validateForm() {
    const errors = {};
    const cleanTitle =
      formData.title.trim();

    if (!cleanTitle) {
      errors.title =
        "Task title is required";
    } else if (cleanTitle.length < 2) {
      errors.title =
        "Task title must contain at least 2 characters";
    } else if (cleanTitle.length > 200) {
      errors.title =
        "Task title must not contain more than 200 characters";
    }

    if (
      formData.description.length > 2000
    ) {
      errors.description =
        "Task description must not contain more than 2000 characters";
    }

    if (
      !["PENDING", "COMPLETED"].includes(
        formData.status
      )
    ) {
      errors.status =
        "Select a valid task status";
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setRequestError("");
    setFieldErrors({});

    if (!validateForm()) {
      return;
    }

    setSaving(true);

    try {
      await updateTask(id, {
        title: formData.title,
        description:
          formData.description || null,
        dueDate:
          formData.dueDate || null,
        status: formData.status
      });

      navigate(
        "/tasks?updated=true",
        {
          replace: true
        }
      );
    } catch (error) {
      setRequestError(
        getApiErrorMessage(
          error,
          "Unable to update task"
        )
      );

      setFieldErrors(
        getApiFieldErrors(error)
      );
    } finally {
      setSaving(false);
    }
  }

  if (loadingTask) {
    return (
      <Loader message="Loading task details..." />
    );
  }

  if (requestError && !formData.title) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <PageHeader
          title="Edit Task"
          description="Update task details."
        />

        <Message type="error">
          {requestError}
        </Message>

        <Link
          to="/tasks"
          className="inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          Back to Tasks
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        title="Edit Task"
        description="Update task information, due date or status."
        action={
          <Link
            to="/tasks"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Back to Tasks
          </Link>
        }
      />

      {requestError && (
        <Message type="error">
          {requestError}
        </Message>
      )}

      <TaskForm
        formData={formData}
        fieldErrors={fieldErrors}
        loading={saving}
        onChange={handleChange}
        onSubmit={handleSubmit}
        submitText="Update Task"
        loadingText="Updating task..."
        showStatus
      />
    </div>
  );
}