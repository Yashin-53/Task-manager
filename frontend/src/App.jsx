import {
  BrowserRouter,
  Route,
  Routes
} from "react-router-dom";

import AppLayout from "./layouts/AppLayout.jsx";

import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/auth/LoginPage.jsx";
import RegisterPage from "./pages/auth/RegisterPage.jsx";

import TasksPage from "./pages/tasks/TasksPage.jsx";
import CreateTaskPage from "./pages/tasks/CreateTaskPage.jsx";
import EditTaskPage from "./pages/tasks/EditTaskPage.jsx";

import ProfilePage from "./pages/ProfilePage.jsx";

import AdminDashboardPage from "./pages/admin/AdminDashboardPage.jsx";
import AdminUsersPage from "./pages/admin/AdminUsersPage.jsx";
import AdminTasksPage from "./pages/admin/AdminTasksPage.jsx";

import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route
            path="/"
            element={<HomePage />}
          />

          <Route
            path="/login"
            element={<LoginPage />}
          />

          <Route
            path="/register"
            element={<RegisterPage />}
          />

          <Route
            path="/tasks"
            element={<TasksPage />}
          />

          <Route
            path="/tasks/new"
            element={<CreateTaskPage />}
          />

          <Route
            path="/tasks/:id/edit"
            element={<EditTaskPage />}
          />

          <Route
            path="/profile"
            element={<ProfilePage />}
          />

          <Route
            path="/admin"
            element={<AdminDashboardPage />}
          />

          <Route
            path="/admin/users"
            element={<AdminUsersPage />}
          />

          <Route
            path="/admin/tasks"
            element={<AdminTasksPage />}
          />

          <Route
            path="*"
            element={<NotFoundPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}