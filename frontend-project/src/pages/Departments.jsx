import { useEffect, useState } from "react";
import Alert from "../components/Alert";
import Button from "../components/Button";
import Card from "../components/Card";
import DataTable from "../components/DataTable";
import FormField from "../components/FormField";
import PageLayout from "../components/PageLayout";
import api from "../lib/api";
import { runValidators, validateRequired } from "../lib/validation";

const Stockin = () => {
  const [departname, setDepartname] = useState("");
  const [departments, setDepartments] = useState([]);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  const loadDepartments = async () => {
    setFetching(true);
    try {
      const response = await api.get("/api/departments/all");
      setDepartments(response.data.departments || []);
    } catch (error) {
      setAlert({
        type: "error",
        message: error?.response?.data?.message || "Failed to load departments",
      });
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    void loadDepartments();
  }, []);

  const handleAddDepartment = async (e) => {
    e.preventDefault();
    setAlert({ type: "", message: "" });

    const { isValid, errors: validationErrors } = runValidators({
      departname: validateRequired(departname, "Department name"),
    });

    setErrors(validationErrors);
    if (!isValid) return;

    setLoading(true);
    try {
      const response = await api.post("/api/departments/add", {
        departname: departname.trim(),
      });
      setAlert({ type: "success", message: response.data.message });
      setDepartname("");
      await loadDepartments();
    } catch (error) {
      setAlert({
        type: "error",
        message: error?.response?.data?.message || "Failed to add department",
      });
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: "departname", header: "Department name" },
  ];

  return (
    <PageLayout
      title="Departments"
      description="Create and manage company departments"
    >
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-2">
          <Card title="Add department">
            <form onSubmit={handleAddDepartment} className="flex flex-col gap-4">
              {alert.message && (
                <Alert
                  type={alert.type}
                  message={alert.message}
                  onDismiss={() => setAlert({ type: "", message: "" })}
                />
              )}
              <FormField
                label="Department name"
                name="departname"
                value={departname}
                onChange={(e) => setDepartname(e.target.value)}
                placeholder="Human Resources"
                error={errors.departname}
              />
              <Button buttonType="submit" disabled={loading}>
                {loading ? "Saving..." : "Add department"}
              </Button>
            </form>
          </Card>
        </div>

        <div className="min-w-0 lg:col-span-3">
          <Card title="Departments">
            <DataTable
              columns={columns}
              data={departments}
              rowKey={(row) => row.depart_id}
              loading={fetching}
              emptyMessage="No departments added yet"
            />
          </Card>
        </div>
      </div>
    </PageLayout>
  );
};

export default Stockin;
