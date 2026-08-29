import {
  useState
} from "react";

import {
  Link,
  useNavigate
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

const initialFormData = {
  name: "",
  email: "",
  password: "",
  confirmPassword: ""
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] =
    useState(initialFormData);

  const [fieldErrors, setFieldErrors] =
    useState({});

  const [requestError, setRequestError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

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

  function validateConfirmPassword() {
    if (
      formData.password !==
      formData.confirmPassword
    ) {
      setFieldErrors((currentErrors) => ({
        ...currentErrors,
        confirmPassword:
          "Passwords do not match"
      }));

      return false;
    }

    return true;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setRequestError("");
    setFieldErrors({});

    if (!validateConfirmPassword()) {
      return;
    }

    setLoading(true);

    try {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      navigate(
        "/login?registered=true",
        {
          replace: true
        }
      );
    } catch (error) {
      setRequestError(
        getApiErrorMessage(
          error,
          "Unable to create account"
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
        title="Create Account"
        description="Register to start managing your personal tasks."
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        {requestError && (
          <Message type="error">
            {requestError}
          </Message>
        )}

        <FormInput
          id="name"
          label="Full Name"
          value={formData.name}
          onChange={handleChange}
          error={fieldErrors.name}
          placeholder="John Khan"
          autoComplete="name"
          required
          disabled={loading}
        />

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
          placeholder="Minimum 6 characters"
          autoComplete="new-password"
          required
          disabled={loading}
        />

        <FormInput
          id="confirmPassword"
          label="Confirm Password"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={fieldErrors.confirmPassword}
          placeholder="Enter password again"
          autoComplete="new-password"
          required
          disabled={loading}
        />

        <SubmitButton
          loading={loading}
          loadingText="Creating account..."
        >
          Create Account
        </SubmitButton>

        <p className="text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}