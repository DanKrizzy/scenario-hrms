import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../lib/api";
import { AuthContext } from "../contexts/AuthContext";
import Alert from "../components/Alert";
import Button from "../components/Button";
import Card from "../components/Card";
import PageLayout from "../components/PageLayout";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  useEffect(() => {
    if (user?.role === "employee") {
      const fetchProfile = async () => {
        setLoading(true);
        try {
          const response = await api.get("/api/employees/me");
          setEmployee(response.data.employee);
        } catch (error) {
          setAlert({
            type: "error",
            message:
              error?.response?.data?.message ||
              "Unable to load your employee profile.",
          });
        } finally {
          setLoading(false);
        }
      };

      fetchProfile();
    }
  }, [user]);

  const renderEmployeeDetails = () => {
    if (loading) {
      return <p>Loading profile...</p>;
    }

    if (!employee) {
      return <p className="text-sm text-slate-600">No profile data available.</p>;
    }

    return (
      <div className="grid gap-4 sm:grid-cols-2">
        <Card title="Personal Information">
          <div className="space-y-3 text-sm text-slate-700">
            <div>
              <p className="font-semibold text-slate-900">Name</p>
              <p>{`${employee.empfirstname} ${employee.emplastname}`}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Username</p>
              <p>{employee.username}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Email</p>
              <p>{employee.empemail}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Phone</p>
              <p>{employee.emptelephone}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Gender</p>
              <p>{employee.empgender}</p>
            </div>
          </div>
        </Card>

        <Card title="Work Details">
          <div className="space-y-3 text-sm text-slate-700">
            <div>
              <p className="font-semibold text-slate-900">Department</p>
              <p>{employee.departname}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Position</p>
              <p>{employee.posname}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Hire Date</p>
              <p>{employee.emphiredate ? new Date(employee.emphiredate).toLocaleDateString() : "-"}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Status</p>
              <p>{employee.empstatus}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Date of Birth</p>
              <p>{employee.empdateofbirth ? new Date(employee.empdateofbirth).toLocaleDateString() : "-"}</p>
            </div>
          </div>
        </Card>
      </div>
    );
  };

  const renderAdminDashboard = () => (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      <Card title="Manage Employees">
        <p className="mb-4 text-sm text-slate-600">
          Add, update, and review employee records.
        </p>
        <Link
          to="/employees"
          className="inline-flex w-full items-center justify-center rounded-md border border-transparent bg-teal-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-800"
        >
          Go to employees
        </Link>
      </Card>
      <Card title="Departments">
        <p className="mb-4 text-sm text-slate-600">
          Manage company departments and assignments.
        </p>
        <Link
          to="/departments"
          className="inline-flex w-full items-center justify-center rounded-md border border-transparent bg-teal-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-800"
        >
          View departments
        </Link>
      </Card>
      <Card title="Positions">
        <p className="mb-4 text-sm text-slate-600">
          Maintain job positions and role details.
        </p>
        <Link
          to="/positions"
          className="inline-flex w-full items-center justify-center rounded-md border border-transparent bg-teal-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-800"
        >
          View positions
        </Link>
      </Card>
      <Card title="Reports">
        <p className="mb-4 text-sm text-slate-600">
          Review on-leave employee reports and download PDFs.
        </p>
        <Link
          to="/reports"
          className="inline-flex w-full items-center justify-center rounded-md border border-transparent bg-teal-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-800"
        >
          View reports
        </Link>
      </Card>
    </div>
  );

  return (
    <PageLayout
      title="Dashboard"
      description={
        user?.role === "employee"
          ? "Welcome to your employee dashboard. Review your profile details and current assignment information."
          : "Welcome to the admin dashboard. Manage employees, departments, positions, and reports."
      }
    >
      {alert.message && (
        <div className="mb-6">
          <Alert
            type={alert.type}
            message={alert.message}
            onDismiss={() => setAlert({ type: "", message: "" })}
          />
        </div>
      )}

      {user?.role === "employee" ? renderEmployeeDetails() : renderAdminDashboard()}
    </PageLayout>
  );
};

export default Dashboard;
