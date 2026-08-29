import {
  Navigate,
  Outlet,
  useLocation
} from "react-router-dom";

import Loader from "../components/common/Loader.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute() {
  const {
    isAuthenticated,
    authLoading
  } = useAuth();

  const location = useLocation();

  if (authLoading) {
    return (
      <Loader message="Checking your session..." />
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname
        }}
      />
    );
  }

  return <Outlet />;
}