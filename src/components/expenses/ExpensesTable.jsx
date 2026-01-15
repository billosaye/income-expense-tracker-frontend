import { Card, Table } from "react-bootstrap";
import { formatDate, formatMoney } from "../../utils/format";

export default function ExpensesTable({ items }) {
  return (
    <Card className="border-0 shadow-sm">
      <Card.Body>
        <div className="fw-semibold mb-2">All Expenses</div>

        {items?.length ? (
          <Table responsive hover className="mb-0 align-middle">
            <thead>
              <tr className="text-muted small">
                <th>ID</th>
                <th>Category</th>
                <th>Date</th>
                <th className="text-end">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((x) => (
                <tr key={x.id}>
                  <td className="text-muted">{x.id}</td>
                  <td>{x.category}</td>
                  <td className="text-muted">{formatDate(x.date)}</td>
                  <td className="text-end fw-semibold">{formatMoney(x.amount)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <div className="text-muted">No expense records yet.</div>
        )}
      </Card.Body>
    </Card>
  );
}
