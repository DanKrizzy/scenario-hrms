import { useState } from "react";
import Alert from "../components/Alert";
import Button from "../components/Button";
import Card from "../components/Card";
import FormField from "../components/FormField";
import PageLayout from "../components/PageLayout";
import api from "../lib/api";
import {
  runValidators,
  validatePassword,
  validateUsername,
} from "../lib/validation";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setAlert({ type: "", message: "" });

    const { isValid, errors: fieldErrors } = runValidators({
      username: validateUsername(username),
      password: validatePassword(password),
    });

    setErrors(fieldErrors);
    if (!isValid) return;

    setLoading(true);
    try {
      const response = await api.post("/api/auth/register", {
        username: username.trim(),
        password,
      });
      setAlert({ type: "success", message: response.data.message });
      setUsername("");
      setPassword("");
    } catch (error) {
      setAlert({
        type: "error",
        message: error?.response?.data?.message || "Registration failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout
      title="Add new administrator"
      description="Create an admin account to manage employees, departments, and positions"
    >
      <div className="max-w-lg">
        <Card>
          <form onSubmit={handleRegister} className="flex flex-col gap-4">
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
              placeholder="Letters only"
              error={errors.username}
              hint="Letters only — no numbers or special characters"
            />

            <FormField
              label="Password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Strong password"
              error={errors.password}
              hint="8+ chars with upper, lower, number, and special character"
            />

            <Button buttonType="submit" disabled={loading}>
              {loading ? "Creating..." : "Create admin account"}
            </Button>
          </form>
        </Card>
      </div>
    </PageLayout>
  );
};

export default Register;
