import { Link } from "react-router-dom";
import apiClient from "../api/apiClient.js";
import { useEffect, useState } from "react";
import Loader from "../components/common/Loader.jsx";
import Message from "../components/common/Message.jsx";

export default function HomePage() {
  const [backendStatus, setBackendStatus] =
    useState("loading");

  useEffect(() => {
    async function checkBackend() {
      try {
        await apiClient.get("/health");
        setBackendStatus("connected");
      } catch {
        setBackendStatus("error");
      }
    }

    checkBackend();
  }, []);

  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white px-6 py-12 shadow-sm sm:px-10 lg:px-16">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-700">
            Simple Task Management
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Organize your tasks and complete your work.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Create personal tasks, track their status and manage your daily work from one simple application.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/register"
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Create Account
            </Link>

            <Link
              to="/login"
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-slate-900">
          Backend Connection
        </h2>

        <div className="mt-4">
          {backendStatus === "loading" && (
            <Loader message="Checking backend connection..." />
          )}

          {backendStatus === "connected" && (
            <Message type="success">
              Frontend is connected to the backend successfully.
            </Message>
          )}

          {backendStatus === "error" && (
            <Message type="error">
              Unable to connect to the backend. Make sure the backend is running on port 5000.
            </Message>
          )}
        </div>
      </section>
    </div>
  );
}