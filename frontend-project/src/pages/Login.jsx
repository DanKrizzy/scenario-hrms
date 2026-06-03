import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import Button from "../components/Button";
import FormField from "../components/FormField";
import { AuthContext } from "../contexts/AuthContext";
import {
  runValidators,
  validateRequired,
  validateUsername,
} from "../lib/validation";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ type: "", message: "" });
  const { login, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setAlert({ type: "", message: "" });

    const { isValid, errors: fieldErrors } = runValidators({
      username: validateUsername(username),
      password: validateRequired(password, "Password"),
    });

    setErrors(fieldErrors);
    if (!isValid) return;

    const result = await login({ username: username.trim(), password });
    if (result.success) {
      setAlert({ type: "success", message: result.message });
      navigate("/dashboard", { replace: true });
    } else {
      setAlert({ type: "error", message: result.message });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-teal-700">
            HR Management System
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900">Sign in</h1>
          <p className="mt-1 text-sm text-slate-600">
            Access employee, department, and position management.
          </p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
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
            placeholder="Enter your username"
            error={errors.username}
          />

          <FormField
            label="Password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            error={errors.password}
          />

          <Button buttonType="submit" disabled={loading} className="w-full">
            {loading ? "Signing in..." : "Sign in"}
          </Button>

          {/* <p className="text-center text-sm text-slate-600">
            <Link to="/forgot-password" className="font-medium text-teal-700 hover:underline">
              Forgot password?
            </Link>
          </p> */}
        </form>
      </div>
    </div>
  );
};

export default Login;
