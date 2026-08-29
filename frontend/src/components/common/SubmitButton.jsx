export default function SubmitButton({
  loading,
  loadingText = "Please wait...",
  children
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-400"
    >
      {loading ? loadingText : children}
    </button>
  );
}