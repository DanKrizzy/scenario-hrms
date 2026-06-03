import { useEffect, useState } from "react";
import Alert from "../components/Alert";
import Button from "../components/Button";
import Card from "../components/Card";
import DataTable from "../components/DataTable";
import FormField from "../components/FormField";
import PageLayout from "../components/PageLayout";
import api from "../lib/api";
import { runValidators, validateRequired } from "../lib/validation";

const Stockout = () => {
  const [posname, setPosname] = useState("");
  const [requiredqualification, setRequiredQualification] = useState("");
  const [positions, setPositions] = useState([]);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  const loadPositions = async () => {
    setFetching(true);
    try {
      const response = await api.get("/api/positions/all");
      setPositions(response.data.positions || []);
    } catch (error) {
      setAlert({
        type: "error",
        message: error?.response?.data?.message || "Failed to load positions",
      });
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    void loadPositions();
  }, []);

  const handleAddPosition = async (e) => {
    e.preventDefault();
    setAlert({ type: "", message: "" });

    const { isValid, errors: validationErrors } = runValidators({
      posname: validateRequired(posname, "Position name"),
      requiredqualification: validateRequired(
        requiredqualification,
        "Required qualification",
      ),
    });

    setErrors(validationErrors);
    if (!isValid) return;

    setLoading(true);
    try {
      const response = await api.post("/api/positions/add", {
        posname: posname.trim(),
        requiredqualification: requiredqualification.trim(),
      });
      setAlert({ type: "success", message: response.data.message });
      setPosname("");
      setRequiredQualification("");
      await loadPositions();
    } catch (error) {
      setAlert({
        type: "error",
        message: error?.response?.data?.message || "Failed to add position",
      });
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: "posname", header: "Position" },
    { key: "requiredqualification", header: "Required qualification" },
  ];

  return (
    <PageLayout
      title="Positions"
      description="Create and manage job positions available in the organization"
    >
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-2">
          <Card title="Add position">
            <form onSubmit={handleAddPosition} className="flex flex-col gap-4">
              {alert.message && (
                <Alert
                  type={alert.type}
                  message={alert.message}
                  onDismiss={() => setAlert({ type: "", message: "" })}
                />
              )}
              <FormField
                label="Position name"
                name="posname"
                value={posname}
                onChange={(e) => setPosname(e.target.value)}
                placeholder="HR Specialist"
                error={errors.posname}
              />
              <FormField
                label="Required qualification"
                name="requiredqualification"
                value={requiredqualification}
                onChange={(e) => setRequiredQualification(e.target.value)}
                placeholder="Bachelor degree or equivalent"
                error={errors.requiredqualification}
              />
              <Button buttonType="submit" disabled={loading}>
                {loading ? "Saving..." : "Add position"}
              </Button>
            </form>
          </Card>
        </div>

        <div className="min-w-0 lg:col-span-3">
          <Card title="Positions">
            <DataTable
              columns={columns}
              data={positions}
              rowKey={(row) => row.pos_id}
              loading={fetching}
              emptyMessage="No positions defined yet"
            />
          </Card>
        </div>
      </div>
    </PageLayout>
  );
};

export default Stockout;
