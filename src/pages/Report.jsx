import { useEffect, useState } from "react";
import { Row, Col, Card } from "react-bootstrap";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";

import { getReport } from "../api/reportApi";
import { getAllIncome } from "../api/incomeApi";
import { getAllExpenses } from "../api/expenseApi";

import OverviewChart from "../components/dashboard/OverviewChart";
import ReportSummary from "../components/report/ReportSummary";

function sortByDateAsc(items) {
  return [...(items || [])].sort((a, b) => new Date(a.date) - new Date(b.date));
}

export default function Report() {
  const [loading, setLoading] = useState(true);
  const [report, setReport] = useState(null);
  const [income, setIncome] = useState([]);
  const [expenses, setExpenses] = useState([]);

  async function loadReport() {
    setLoading(true);
    try {
      const [r, i, e] = await Promise.all([getReport(), getAllIncome(), getAllExpenses()]);
      setReport(r);
      setIncome(sortByDateAsc(i));
      setExpenses(sortByDateAsc(e));
    } catch (err) {
      toast.error("Failed to load report.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadReport();
  }, []);

  return (
    <div>
      {/* Header */}
      <div className="mb-3">
        <div className="text-muted small">Analytics</div>
        <h1 className="h4 mb-0">Report</h1>
      </div>

      {loading ? (
        <div className="d-flex align-items-center gap-2 text-muted">
          <ClipLoader size={18} />
          Loading report...
        </div>
      ) : (
        <>
          {/* Totals */}
          <ReportSummary report={report} />

          {/* Chart + Notes */}
          <Row className="g-3 mt-1">
            <Col lg={8}>
              <OverviewChart income={income} expenses={expenses} />
            </Col>

            <Col lg={4}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>                
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </>
      )}
    </div>
  );
}
