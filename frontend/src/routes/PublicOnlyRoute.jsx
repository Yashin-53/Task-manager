import {
  Navigate,
  Outlet
} from "react-router-dom";

import Loader from "../components/common/Loader.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function PublicOnlyRoute() {
  const {
    isAuthenticated,
    authLoading,
    isAdmin
  } = useAuth();

  if (authLoading) {
    return (
      <Loader message="Checking your session..." />
    );
  }

  if (isAuthenticated) {
    return (
      <Navigate
        to={isAdmin ? "/admin" : "/tasks"}
        replace
      />
    );
  }

  return <Outlet />;
}