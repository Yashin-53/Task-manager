import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center">
      <div className="max-w-lg text-center">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-indigo-600">
          Error 404
        </p>

        <h1 className="mt-4 text-4xl font-bold text-slate-900">
          Page not found
        </h1>

        <p className="mt-4 leading-7 text-slate-600">
          The page you are looking for does not exist or may have been moved.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}