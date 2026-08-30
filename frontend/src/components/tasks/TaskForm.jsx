import FormInput from "../common/FormInput.jsx";
import SubmitButton from "../common/SubmitButton.jsx";
import TaskStatusSelect from "./TaskStatusSelect.jsx";

export default function TaskForm({
  formData,
  fieldErrors,
  loading,
  onChange,
  onSubmit,
  submitText = "Save Task",
  loadingText = "Saving task...",
  showStatus = false
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <FormInput
        id="title"
        label="Task Title"
        value={formData.title}
        onChange={onChange}
        error={fieldErrors.title}
        placeholder="Complete React assignment"
        required
        disabled={loading}
      />

      <div>
        <label
          htmlFor="description"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Description
        </label>

        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={onChange}
          disabled={loading}
          rows={5}
          placeholder="Add more details about the task..."
          aria-invalid={Boolean(
            fieldErrors.description
          )}
          className={[
            "w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition",
            "placeholder:text-slate-400",
            "disabled:cursor-not-allowed disabled:bg-slate-100",
            fieldErrors.description
              ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
              : "border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          ].join(" ")}
        />

        {fieldErrors.description && (
          <p className="mt-2 text-sm font-medium text-red-600">
            {fieldErrors.description}
          </p>
        )}

        <p className="mt-2 text-xs text-slate-500">
          Optional. Maximum 2,000 characters.
        </p>
      </div>

      <FormInput
        id="dueDate"
        label="Due Date"
        type="date"
        value={formData.dueDate}
        onChange={onChange}
        error={fieldErrors.dueDate}
        disabled={loading}
      />

      {showStatus && (
        <TaskStatusSelect
          value={formData.status}
          onChange={onChange}
          disabled={loading}
          error={fieldErrors.status}
        />
      )}

      <SubmitButton
        loading={loading}
        loadingText={loadingText}
      >
        {submitText}
      </SubmitButton>
    </form>
  );
}