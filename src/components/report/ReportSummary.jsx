import { Row, Col } from "react-bootstrap";
import { FiTrendingUp, FiTrendingDown, FiDollarSign } from "react-icons/fi";
import StatCard from "../common/StatCard";
import { formatMoney } from "../../utils/format";

export default function ReportSummary({ report }) {
  return (
    <Row className="g-3">
      <Col md={4}>
        <StatCard
          title="Total Income"
          value={formatMoney(report?.totalIncome)}
          icon={<FiTrendingUp />}
        />
      </Col>
      <Col md={4}>
        <StatCard
          title="Total Expense"
          value={formatMoney(report?.totalExpense)}
          icon={<FiTrendingDown />}
        />
      </Col>
      <Col md={4}>
        <StatCard
          title="Balance"
          value={formatMoney(report?.balance)}
          icon={<FiDollarSign />}
        />
      </Col>
    </Row>
  );
}
