import {
  useState
} from "react";

import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams
} from "react-router-dom";

import FormInput from "../../components/common/FormInput.jsx";
import Message from "../../components/common/Message.jsx";
import PageHeader from "../../components/common/PageHeader.jsx";
import SubmitButton from "../../components/common/SubmitButton.jsx";

import { useAuth } from "../../context/AuthContext.jsx";

import {
  getApiErrorMessage,
  getApiFieldErrors
} from "../../utils/api-error.js";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [fieldErrors, setFieldErrors] =
    useState({});

  const [requestError, setRequestError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const registrationSucceeded =
    searchParams.get("registered") === "true";

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));

    setFieldErrors((currentErrors) => ({
      ...currentErrors,
      [name]: undefined
    }));

    setRequestError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setRequestError("");
    setFieldErrors({});
    setLoading(true);

    try {
      const loggedInUser = await login(
        formData
      );

      const requestedPage =
        location.state?.from;

      if (requestedPage) {
        navigate(requestedPage, {
          replace: true
        });
        return;
      }

      navigate(
        loggedInUser.role === "ADMIN"
          ? "/admin"
          : "/tasks",
        {
          replace: true
        }
      );
    } catch (error) {
      setRequestError(
        getApiErrorMessage(
          error,
          "Unable to login"
        )
      );

      setFieldErrors(
        getApiFieldErrors(error)
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <PageHeader
        title="Login"
        description="Sign in to access your account and tasks."
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        {registrationSucceeded && (
          <Message type="success">
            Account created successfully. You can now log in.
          </Message>
        )}

        {requestError && (
          <Message type="error">
            {requestError}
          </Message>
        )}

        <FormInput
          id="email"
          label="Email Address"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={fieldErrors.email}
          placeholder="john@example.com"
          autoComplete="email"
          required
          disabled={loading}
        />

        <FormInput
          id="password"
          label="Password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          error={fieldErrors.password}
          placeholder="Enter your password"
          autoComplete="current-password"
          required
          disabled={loading}
        />

        <SubmitButton
          loading={loading}
          loadingText="Logging in..."
        >
          Login
        </SubmitButton>

        <p className="text-center text-sm text-slate-600">
          Do not have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Create Account
          </Link>
        </p>
      </form>
    </div>
  );
}