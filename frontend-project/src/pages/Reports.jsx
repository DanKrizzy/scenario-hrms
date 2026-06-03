import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Alert from "../components/Alert";
import Button from "../components/Button";
import Card from "../components/Card";
import DataTable from "../components/DataTable";
import PageLayout from "../components/PageLayout";
import api from "../lib/api";

const Reports = () => {
  const [report, setReport] = useState([]);
  const [totalOnLeave, setTotalOnLeave] = useState(0);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  useEffect(() => {
    const fetchReport = async () => {
      setLoading(true);
      setAlert({ type: "", message: "" });
      try {
        const response = await api.get("/api/reports/summary");
        setReport(response.data.report || []);
        setTotalOnLeave(response.data.totalOnLeave || 0);
      } catch (error) {
        setAlert({
          type: "error",
          message: error?.response?.data?.message || "Failed to load report",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, []);

  const handleDownloadPdf = () => {
    const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
    const today = new Date().toLocaleDateString();

    doc.setFontSize(18);
    doc.text("Employees on Leave by Department", 14, 18);
    doc.setFontSize(10);
    doc.text(`Generated: ${today}`, 14, 26);
    doc.text(`Total on leave: ${totalOnLeave}`, 14, 32);

    const grouped = report.reduce((acc, employee) => {
      const dept = employee.departname || "Unknown department";
      if (!acc[dept]) acc[dept] = [];
      acc[dept].push(employee);
      return acc;
    }, {});

    let y = 40;
    Object.entries(grouped).forEach(([department, employees]) => {
      if (y > 250) {
        doc.addPage();
        y = 20;
      }

      doc.setFontSize(12);
      doc.setTextColor(30, 41, 59);
      doc.text(department, 14, y);
      y += 6;

      autoTable(doc, {
        startY: y,
        head: [["Name", "Email", "Phone", "Position", "Hire Date"]],
        body: employees.map((item) => [
          `${item.empfirstname} ${item.emplastname}`,
          item.empemail,
          item.emptelephone,
          item.posname,
          item.emphiredate ? new Date(item.emphiredate).toLocaleDateString() : "-",
        ]),
        styles: { fontSize: 9, cellPadding: 3 },
        headStyles: { fillColor: [15, 118, 110], textColor: 255 },
        theme: "striped",
        margin: { left: 14, right: 14 },
        didDrawPage: (data) => {
          y = data.cursor.y + 10;
        },
      });
    });

    doc.save(`employees-on-leave-${today}.pdf`);
    setAlert({ type: "success", message: "PDF downloaded successfully" });
  };

  const columns = [
    {
      key: "departname",
      header: "Department",
    },
    {
      key: "fullName",
      header: "Employee",
      render: (row) => `${row.empfirstname} ${row.emplastname}`,
    },
    { key: "empemail", header: "Email" },
    { key: "emptelephone", header: "Phone" },
    { key: "posname", header: "Position" },
    {
      key: "emphiredate",
      header: "Hire date",
      render: (row) => (row.emphiredate ? new Date(row.emphiredate).toLocaleDateString() : "-") ,
    },
  ];

  return (
    <PageLayout
      title="Employees on Leave"
      description="Comprehensive list of employees currently on leave, organized by department."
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

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Employees on Leave</h2>
          <p className="text-sm text-slate-600">Total on leave: {totalOnLeave}</p>
        </div>
        <Button onClick={handleDownloadPdf} disabled={loading || totalOnLeave === 0}>
          Save report
        </Button>
      </div>

      <Card>
        <DataTable
          columns={columns}
          data={report}
          rowKey={(row) => row.emp_id}
          loading={loading}
          emptyMessage="No employees are currently on leave"
        />
      </Card>
    </PageLayout>
  );
};

export default Reports;
