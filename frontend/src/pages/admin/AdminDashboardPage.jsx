import {
  useEffect,
  useState
} from "react";

import {
  fetchAdminStatistics
} from "../../api/adminApi.js";

import AdminNavigation from "../../components/admin/AdminNavigation.jsx";
import AdminStatCard from "../../components/admin/AdminStatCard.jsx";

import Loader from "../../components/common/Loader.jsx";
import Message from "../../components/common/Message.jsx";
import PageHeader from "../../components/common/PageHeader.jsx";

import {
  getApiErrorMessage
} from "../../utils/api-error.js";

const initialStatistics = {
  totalUsers: 0,
  activeUsers: 0,
  inactiveUsers: 0,
  totalTasks: 0,
  pendingTasks: 0,
  completedTasks: 0
};

export default function AdminDashboardPage() {
  const [statistics, setStatistics] =
    useState(initialStatistics);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    loadStatistics();
  }, []);

  async function loadStatistics() {
    setLoading(true);
    setError("");

    try {
      const result =
        await fetchAdminStatistics();

      setStatistics(result);
    } catch (requestError) {
      setError(
        getApiErrorMessage(
          requestError,
          "Unable to load statistics"
        )
      );
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <Loader message="Loading administrator dashboard..." />
    );
  }

  return (
    <div className="space-y-7">
      <PageHeader
        title="Admin Dashboard"
        description="View users, tasks and application statistics."
        action={
          <button
            type="button"
            onClick={loadStatistics}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Refresh
          </button>
        }
      />

      <AdminNavigation />

      {error && (
        <Message type="error">
          {error}
        </Message>
      )}

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          User Statistics
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <AdminStatCard
            label="Total Users"
            value={statistics.totalUsers}
            description="All registered accounts"
          />

          <AdminStatCard
            label="Active Users"
            value={statistics.activeUsers}
            description="Users currently allowed to log in"
          />

          <AdminStatCard
            label="Inactive Users"
            value={statistics.inactiveUsers}
            description="Accounts currently deactivated"
          />
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          Task Statistics
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <AdminStatCard
            label="Total Tasks"
            value={statistics.totalTasks}
            description="Tasks created by all users"
          />

          <AdminStatCard
            label="Pending Tasks"
            value={statistics.pendingTasks}
            description="Tasks waiting to be completed"
          />

          <AdminStatCard
            label="Completed Tasks"
            value={statistics.completedTasks}
            description="Tasks completed by users"
          />
        </div>
      </section>
    </div>
  );
}