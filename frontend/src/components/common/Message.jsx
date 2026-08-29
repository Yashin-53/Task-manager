const messageStyles = {
  success:
    "border-emerald-200 bg-emerald-50 text-emerald-800",
  error:
    "border-red-200 bg-red-50 text-red-800",
  warning:
    "border-amber-200 bg-amber-50 text-amber-800",
  info:
    "border-blue-200 bg-blue-50 text-blue-800"
};

export default function Message({
  type = "info",
  children
}) {
  const selectedStyle =
    messageStyles[type] || messageStyles.info;

  return (
    <div
      className={`rounded-xl border px-4 py-3 text-sm font-medium ${selectedStyle}`}
      role={type === "error" ? "alert" : "status"}
    >
      {children}
    </div>
  );
}