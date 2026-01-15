import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { formatMoney } from "../../utils/format";

export default function QuickReportCard({ report }) {
  const navigate = useNavigate();

  return (
    <Card className="border-0 shadow-sm h-100">
      <Card.Body className="d-flex flex-column">
        <div className="fw-semibold mb-2">Quick Report</div>

        <div className="d-flex justify-content-between">
          <span className="text-muted">Total Income</span>
          <span className="fw-semibold">{formatMoney(report?.totalIncome)}</span>
        </div>

        <div className="d-flex justify-content-between">
          <span className="text-muted">Total Expense</span>
          <span className="fw-semibold">{formatMoney(report?.totalExpense)}</span>
        </div>

        <hr />

        <div className="d-flex justify-content-between mb-3">
          <span className="text-muted">Balance</span>
          <span className="fw-semibold">{formatMoney(report?.balance)}</span>
        </div>

        <Button className="mt-auto" onClick={() => navigate("/report")}>
          View Full Report
        </Button>
      </Card.Body>
    </Card>
  );
}
