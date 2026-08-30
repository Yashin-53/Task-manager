import {
  useEffect,
  useState
} from "react";

import {
  fetchAdminUsers,
  updateAdminUserStatus
} from "../../api/adminApi.js";

import AdminNavigation from "../../components/admin/AdminNavigation.jsx";
import UserStatusBadge from "../../components/admin/UserStatusBadge.jsx";

import ConfirmationModal from "../../components/common/ConfirmationModal.jsx";
import Loader from "../../components/common/Loader.jsx";
import Message from "../../components/common/Message.jsx";
import PageHeader from "../../components/common/PageHeader.jsx";

import { useAuth } from "../../context/AuthContext.jsx";

import {
  getApiErrorMessage
} from "../../utils/api-error.js";

import {
  formatDateTime
} from "../../utils/date.js";

export default function AdminUsersPage() {
  const {
    user: currentAdmin
  } = useAuth();

  const [users, setUsers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [successMessage, setSuccessMessage] =
    useState("");

  const [
    selectedUser,
    setSelectedUser
  ] = useState(null);

  const [updating, setUpdating] =
    useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    setLoading(true);
    setError("");

    try {
      const result =
        await fetchAdminUsers();

      setUsers(result.users);
    } catch (requestError) {
      setError(
        getApiErrorMessage(
          requestError,
          "Unable to load users"
        )
      );
    } finally {
      setLoading(false);
    }
  }

  function openStatusModal(user) {
    setSelectedUser(user);
    setError("");
    setSuccessMessage("");
  }

  function closeStatusModal() {
    if (updating) {
      return;
    }

    setSelectedUser(null);
  }

  async function handleStatusUpdate() {
    if (!selectedUser) {
      return;
    }

    const newStatus =
      !selectedUser.isActive;

    setUpdating(true);
    setError("");
    setSuccessMessage("");

    try {
      const updatedUser =
        await updateAdminUserStatus(
          selectedUser.id,
          newStatus
        );

      setUsers((currentUsers) =>
        currentUsers.map((user) =>
          user.id === updatedUser.id
            ? updatedUser
            : user
        )
      );

      setSuccessMessage(
        updatedUser.isActive
          ? `${updatedUser.name} activated successfully.`
          : `${updatedUser.name} deactivated successfully.`
      );

      setSelectedUser(null);
    } catch (requestError) {
      setError(
        getApiErrorMessage(
          requestError,
          "Unable to update user status"
        )
      );
    } finally {
      setUpdating(false);
    }
  }

  if (loading) {
    return (
      <Loader message="Loading users..." />
    );
  }

  return (
    <div className="space-y-7">
      <PageHeader
        title="User Management"
        description="View, activate and deactivate application users."
        action={
          <button
            type="button"
            onClick={loadUsers}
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

      {successMessage && (
        <Message type="success">
          {successMessage}
        </Message>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        {users.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No users found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-[850px] divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    User
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    Role
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    Status
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    Joined
                  </th>

                  <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wide text-slate-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {users.map((user) => {
                  const isCurrentAdmin =
                    currentAdmin?.id === user.id;

                  return (
                    <tr key={user.id}>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">
                          {user.name}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          {user.email}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                        {user.role}
                      </td>

                      <td className="px-5 py-4">
                        <UserStatusBadge
                          isActive={user.isActive}
                        />
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {formatDateTime(
                          user.createdAt
                        )}
                      </td>

                      <td className="px-5 py-4 text-right">
                        {isCurrentAdmin ? (
                          <span className="text-sm font-semibold text-slate-400">
                            Current Account
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              openStatusModal(user)
                            }
                            className={[
                              "rounded-lg px-4 py-2 text-sm font-semibold transition",
                              user.isActive
                                ? "border border-red-200 text-red-700 hover:bg-red-50"
                                : "bg-emerald-600 text-white hover:bg-emerald-700"
                            ].join(" ")}
                          >
                            {user.isActive
                              ? "Deactivate"
                              : "Activate"}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmationModal
        open={Boolean(selectedUser)}
        title={
          selectedUser?.isActive
            ? "Deactivate User"
            : "Activate User"
        }
        message={
          selectedUser
            ? selectedUser.isActive
              ? `Are you sure you want to deactivate ${selectedUser.name}? They will no longer be able to log in or use their existing token.`
              : `Are you sure you want to activate ${selectedUser.name}? They will be able to log in again.`
            : ""
        }
        confirmText={
          selectedUser?.isActive
            ? "Deactivate User"
            : "Activate User"
        }
        loading={updating}
        onConfirm={handleStatusUpdate}
        onCancel={closeStatusModal}
      />
    </div>
  );
}