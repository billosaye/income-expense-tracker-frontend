import { Card, Table } from "react-bootstrap";
import { formatDate, formatMoney } from "../../utils/format";

export default function LatestIncomeList({ items }) {
  return (
    <Card className="border-0 shadow-sm h-100">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <div className="fw-semibold">Latest Income</div>
        </div>

        {items?.length ? (
          <Table responsive hover className="mb-0 align-middle">
            <thead>
              <tr className="text-muted small">
                <th>Source</th>
                <th>Date</th>
                <th className="text-end">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((x) => (
                <tr key={x.id}>
                  <td>{x.source}</td>
                  <td className="text-muted">{formatDate(x.date)}</td>
                  <td className="text-end fw-semibold">{formatMoney(x.amount)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <div className="text-muted">No income yet.</div>
        )}
      </Card.Body>
    </Card>
  );
}
