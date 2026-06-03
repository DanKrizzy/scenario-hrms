import { useEffect, useState } from "react";
import Alert from "../components/Alert";
import Button from "../components/Button";
import Card from "../components/Card";
import DataTable from "../components/DataTable";
import FormField from "../components/FormField";
import PageLayout from "../components/PageLayout";
import api from "../lib/api";
import {
  runValidators,
  validateDate,
  validateEmail,
  validatePassword,
  validatePhone,
  validatePositiveNumber,
  validateRequired,
  validateUsername,
} from "../lib/validation";

const STATUS_OPTIONS = [
  { value: "on leave", label: "On leave" },
  { value: "left", label: "Left" },
  { value: "blacklisted", label: "Blacklisted" },
  { value: "deceased", label: "Deceased" },
  { value: "on mission", label: "On mission" },
];

const GENDER_OPTIONS = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Other", label: "Other" },
  { value: "Non-binary", label: "Non-binary" },
];

const SparePart = () => {
  const [empfirstname, setEmpFirstname] = useState("");
  const [emplastname, setEmpLastname] = useState("");
  const [empgender, setEmpGender] = useState("");
  const [empdateofbirth, setEmpDateOfBirth] = useState("");
  const [emptelephone, setEmpTelephone] = useState("");
  const [empemail, setEmpEmail] = useState("");
  const [empstatus, setEmpStatus] = useState("");
  const [emphiredate, setEmpHireDate] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [positionId, setPositionId] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [employees, setEmployees] = useState([]);
  const [positions, setPositions] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  const loadData = async () => {
    setFetching(true);
    try {
      const [employeesResponse, positionsResponse, departmentsResponse] =
        await Promise.all([
          api.get("/api/employees/all"),
          api.get("/api/positions/all"),
          api.get("/api/departments/all"),
        ]);

      setEmployees(employeesResponse.data.employees || []);
      setPositions(positionsResponse.data.positions || []);
      setDepartments(departmentsResponse.data.departments || []);
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error?.response?.data?.message || "Failed to load employee data",
      });
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    setAlert({ type: "", message: "" });

    const { isValid, errors: validationErrors } = runValidators({
      empfirstname: validateRequired(empfirstname, "First name"),
      emplastname: validateRequired(emplastname, "Last name"),
      empgender: validateRequired(empgender, "Gender"),
      empdateofbirth: validateDate(empdateofbirth, "Date of birth"),
      emptelephone: validatePhone(emptelephone, "Telephone"),
      empemail: validateEmail(empemail, "Email"),
      empstatus: validateRequired(empstatus, "Status"),
      emphiredate: validateDate(emphiredate, "Hire date"),
      username: validateUsername(username),
      password: validatePassword(password),
      pos_id: validatePositiveNumber(positionId, "Position"),
      depart_id: validatePositiveNumber(departmentId, "Department"),
    });

    setErrors(validationErrors);
    if (!isValid) return;

    setLoading(true);
    try {
      await api.post("/api/employees/add", {
        empfirstname: empfirstname.trim(),
        emplastname: emplastname.trim(),
        empgender,
        empdateofbirth,
        emptelephone: emptelephone.trim(),
        empemail: empemail.trim(),
        empstatus,
        emphiredate,
        username: username.trim(),
        password,
        pos_id: positionId,
        depart_id: departmentId,
      });
      setAlert({ type: "success", message: "Employee added successfully" });
      setEmpFirstname("");
      setEmpLastname("");
      setEmpGender("");
      setEmpDateOfBirth("");
      setEmpTelephone("");
      setEmpEmail("");
      setEmpStatus("");
      setEmpHireDate("");
      setUsername("");
      setPassword("");
      setPositionId("");
      setDepartmentId("");
      await loadData();
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error?.response?.data?.message || "Failed to add employee",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEmployee = async (empId) => {
    setLoading(true);
    setAlert({ type: "", message: "" });

    try {
      await api.delete(`/api/employees/delete/${empId}`);
      setAlert({ type: "success", message: "Employee deleted successfully" });
      await loadData();
    } catch (error) {
      setAlert({
        type: "error",
        message: error?.response?.data?.message || "Failed to delete employee",
      });
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: "username", header: "Username" },
    {
      key: "fullName",
      header: "Name",
      render: (row) => `${row.empfirstname} ${row.emplastname}`,
    },
    { key: "empemail", header: "Email" },
    { key: "emptelephone", header: "Telephone" },
    { key: "departname", header: "Department" },
    { key: "posname", header: "Position" },
    { key: "empstatus", header: "Status" },
    {
      key: "emphiredate",
      header: "Hire date",
      render: (row) =>
        row.emphiredate ? new Date(row.emphiredate).toLocaleDateString() : "—",
    },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <button
          type="button"
          className="text-sm font-medium text-red-600 hover:underline"
          onClick={() => handleDeleteEmployee(row.emp_id)}
          disabled={loading}
        >
          Delete
        </button>
      ),
    },
  ];

  return (
    <PageLayout
      title="Employees"
      description="Add employees and manage the employee directory for the company"
    >
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-2">
          <Card title="Add employee">
            <form onSubmit={handleAddEmployee} className="flex flex-col gap-4">
              {alert.message && (
                <Alert
                  type={alert.type}
                  message={alert.message}
                  onDismiss={() => setAlert({ type: "", message: "" })}
                />
              )}

              <FormField
                label="First name"
                name="empfirstname"
                value={empfirstname}
                onChange={(e) => setEmpFirstname(e.target.value)}
                placeholder="Jane"
                error={errors.empfirstname}
              />
              <FormField
                label="Last name"
                name="emplastname"
                value={emplastname}
                onChange={(e) => setEmpLastname(e.target.value)}
                placeholder="Doe"
                error={errors.emplastname}
              />
              <FormField
                label="Gender"
                name="empgender"
                type="select"
                value={empgender}
                onChange={(e) => setEmpGender(e.target.value)}
                options={GENDER_OPTIONS}
                placeholder="Select gender"
                error={errors.empgender}
              />
              <FormField
                label="Date of birth"
                name="empdateofbirth"
                type="date"
                value={empdateofbirth}
                onChange={(e) => setEmpDateOfBirth(e.target.value)}
                error={errors.empdateofbirth}
              />
              <FormField
                label="Telephone"
                name="emptelephone"
                value={emptelephone}
                onChange={(e) => setEmpTelephone(e.target.value)}
                placeholder="+256771234567"
                error={errors.emptelephone}
              />
              <FormField
                label="Email"
                name="empemail"
                type="email"
                value={empemail}
                onChange={(e) => setEmpEmail(e.target.value)}
                placeholder="jane.doe@example.com"
                error={errors.empemail}
              />
              <FormField
                label="Status"
                name="empstatus"
                type="select"
                value={empstatus}
                onChange={(e) => setEmpStatus(e.target.value)}
                options={STATUS_OPTIONS}
                placeholder="Select status"
                error={errors.empstatus}
              />
              <FormField
                label="Hire date"
                name="emphiredate"
                type="date"
                value={emphiredate}
                onChange={(e) => setEmpHireDate(e.target.value)}
                error={errors.emphiredate}
              />
              <FormField
                label="Position"
                name="pos_id"
                type="select"
                value={positionId}
                onChange={(e) => setPositionId(e.target.value)}
                options={positions.map((item) => ({
                  value: item.pos_id,
                  label: item.posname,
                }))}
                placeholder="Select position"
                error={errors.pos_id}
              />
              <FormField
                label="Department"
                name="depart_id"
                type="select"
                value={departmentId}
                onChange={(e) => setDepartmentId(e.target.value)}
                options={departments.map((item) => ({
                  value: item.depart_id,
                  label: item.departname,
                }))}
                placeholder="Select department"
                error={errors.depart_id}
              />
              <FormField
                label="Username"
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Letters only"
                error={errors.username}
              />
              <FormField
                label="Password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Strong password"
                error={errors.password}
              />
              <Button buttonType="submit" disabled={loading}>
                {loading ? "Saving..." : "Add employee"}
              </Button>
            </form>
          </Card>
        </div>

        <div className="min-w-0 lg:col-span-3">
          <Card title="Employee directory">
            <DataTable
              columns={columns}
              data={employees}
              rowKey={(row) => row.emp_id}
              loading={fetching}
              emptyMessage="No employees available"
            />
          </Card>
        </div>
      </div>
    </PageLayout>
  );
};

export default SparePart;
