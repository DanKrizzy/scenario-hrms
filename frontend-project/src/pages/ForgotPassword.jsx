import { useState } from "react";
import { Link } from "react-router-dom";
import Alert from "../components/Alert";
import Button from "../components/Button";
import FormField from "../components/FormField";
import api from "../lib/api";
import {
  runValidators,
  validatePassword,
  validateUsername,
} from "../lib/validation";

const ForgotPassword = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert({ type: "", message: "" });

    const fieldErrors = {
      username: validateUsername(username),
      password: validatePassword(password),
      confirmPassword: password !== confirmPassword ? "Passwords do not match" : "",
    };

    const { isValid, errors: validationErrors } = runValidators(fieldErrors);
    setErrors(validationErrors);
    if (!isValid) return;

    setLoading(true);
    try {
      const response = await api.post("/api/auth/recover-password", {
        username: username.trim(),
        password,
        confirmPassword,
      });
      setAlert({ type: "success", message: response.data.message });
      setUsername("");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      setAlert({
        type: "error",
        message: error?.response?.data?.message || "Password recovery failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-teal-700">
            HRMS
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900">
            Reset password
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Enter your username and a new strong password
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {alert.message && (
            <Alert
              type={alert.type}
              message={alert.message}
              onDismiss={() => setAlert({ type: "", message: "" })}
            />
          )}

          <FormField
            label="Username"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Your account username"
            error={errors.username}
            hint="Letters only — no numbers or special characters"
          />

          <FormField
            label="New password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Strong password"
            error={errors.password}
            hint="8+ chars with upper, lower, number, and special character"
          />

          <FormField
            label="Confirm password"
            name="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repeat new password"
            error={errors.confirmPassword}
          />

          <Button buttonType="submit" disabled={loading} className="w-full">
            {loading ? "Updating..." : "Update password"}
          </Button>

          <p className="text-center text-sm text-slate-600">
            <Link to="/login" className="font-medium text-teal-700 hover:underline">
              Back to sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
