import {
  useEffect,
  useState
} from "react";

import { getCurrentProfile } from "../api/authApi.js";

import Loader from "../components/common/Loader.jsx";
import Message from "../components/common/Message.jsx";
import PageHeader from "../components/common/PageHeader.jsx";

import { useAuth } from "../context/AuthContext.jsx";

import {
  getApiErrorMessage
} from "../utils/api-error.js";

import {
  formatDateTime
} from "../utils/date.js";

function ProfileField({
  label,
  value
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <p className="mt-2 break-words text-sm font-semibold text-slate-900">
        {value}
      </p>
    </div>
  );
}

export default function ProfilePage() {
  const {
    user: contextUser
  } = useAuth();

  const [profile, setProfile] =
    useState(contextUser);

  const [loading, setLoading] =
    useState(!contextUser);

  const [error, setError] =
    useState("");

  useEffect(() => {
    async function loadProfile() {
      setLoading(true);
      setError("");

      try {
        const currentProfile =
          await getCurrentProfile();

        setProfile(currentProfile);
      } catch (requestError) {
        setError(
          getApiErrorMessage(
            requestError,
            "Unable to load profile"
          )
        );
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  if (loading) {
    return (
      <Loader message="Loading your profile..." />
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="My Profile"
        description="View your current account information."
      />

      {error && (
        <Message type="error">
          {error}
        </Message>
      )}

      {profile && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-2xl font-bold text-white">
              {profile.name
                ?.charAt(0)
                .toUpperCase()}
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {profile.name}
              </h2>

              <p className="mt-1 text-sm text-slate-600">
                {profile.email}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <ProfileField
              label="User ID"
              value={profile.id}
            />

            <ProfileField
              label="Role"
              value={profile.role}
            />

            <ProfileField
              label="Account Status"
              value={
                profile.isActive
                  ? "Active"
                  : "Inactive"
              }
            />

            <ProfileField
              label="Created At"
              value={formatDateTime(
                profile.createdAt
              )}
            />

            <ProfileField
              label="Last Updated"
              value={formatDateTime(
                profile.updatedAt
              )}
            />
          </div>
        </section>
      )}
    </div>
  );
}