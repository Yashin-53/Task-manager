export default function UserStatusBadge({
  isActive
}) {
  return (
    <span
      className={[
        "inline-flex rounded-full px-3 py-1 text-xs font-bold",
        isActive
          ? "bg-emerald-100 text-emerald-700"
          : "bg-red-100 text-red-700"
      ].join(" ")}
    >
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}