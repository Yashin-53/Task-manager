import {
  Navigate,
  Outlet
} from "react-router-dom";

import Loader from "../components/common/Loader.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminRoute() {
  const {
    isAuthenticated,
    isAdmin,
    authLoading
  } = useAuth();

  if (authLoading) {
    return (
      <Loader message="Checking administrator access..." />
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  if (!isAdmin) {
    return (
      <Navigate
        to="/tasks"
        replace
      />
    );
  }

  return <Outlet />;
}