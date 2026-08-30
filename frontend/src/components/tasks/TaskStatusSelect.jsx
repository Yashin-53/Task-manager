export default function TaskStatusSelect({
  value,
  onChange,
  disabled = false,
  error
}) {
  return (
    <div>
      <label
        htmlFor="status"
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        Task Status
      </label>

      <select
        id="status"
        name="status"
        value={value}
        onChange={onChange}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        className={[
          "w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition",
          "disabled:cursor-not-allowed disabled:bg-slate-100",
          error
            ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
            : "border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        ].join(" ")}
      >
        <option value="PENDING">
          Pending
        </option>

        <option value="COMPLETED">
          Completed
        </option>
      </select>

      {error && (
        <p className="mt-2 text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}