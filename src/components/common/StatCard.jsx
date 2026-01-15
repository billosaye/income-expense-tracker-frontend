import { Card } from "react-bootstrap";

export default function StatCard({ title, value, icon }) {
  return (
    <Card className="border-0 shadow-sm h-100">
      <Card.Body className="d-flex justify-content-between align-items-center">
        <div>
          <div className="text-muted small">{title}</div>
          <div className="fs-4 fw-semibold">{value}</div>
        </div>
        <div className="fs-3 text-muted">{icon}</div>
      </Card.Body>
    </Card>
  );
}
