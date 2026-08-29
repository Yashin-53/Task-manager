import { useState } from "react";
import {
  Link,
  useNavigate
} from "react-router-dom";

import { createTask } from "../../api/taskApi.js";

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
  dueDate: ""
};

export default function CreateTaskPage() {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState(initialFormData);

  const [fieldErrors, setFieldErrors] =
    useState({});

  const [requestError, setRequestError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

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

    setLoading(true);

    try {
      await createTask({
        title: formData.title,
        description:
          formData.description || null,
        dueDate:
          formData.dueDate || null
      });

      navigate(
        "/tasks?created=true",
        {
          replace: true
        }
      );
    } catch (error) {
      setRequestError(
        getApiErrorMessage(
          error,
          "Unable to create task"
        )
      );

      setFieldErrors(
        getApiFieldErrors(error)
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        title="Create Task"
        description="Add a new task to your personal task list."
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
        loading={loading}
        onChange={handleChange}
        onSubmit={handleSubmit}
        submitText="Create Task"
        loadingText="Creating task..."
      />
    </div>
  );
}