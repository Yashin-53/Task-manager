export default function FormInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  autoComplete,
  required = false,
  disabled = false
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        {label}

        {required && (
          <span className="ml-1 text-red-600">
            *
          </span>
        )}
      </label>

      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${id}-error` : undefined
        }
        className={[
          "w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition",
          "placeholder:text-slate-400",
          "disabled:cursor-not-allowed disabled:bg-slate-100",
          error
            ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
            : "border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        ].join(" ")}
      />

      {error && (
        <p
          id={`${id}-error`}
          className="mt-2 text-sm font-medium text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}