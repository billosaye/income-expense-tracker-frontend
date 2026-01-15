import { useEffect, useMemo, useState } from "react";
import { Row, Col, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { FiTrendingUp, FiTrendingDown, FiDollarSign, FiPlus } from "react-icons/fi";
import { ClipLoader } from "react-spinners";

import StatCard from "../components/common/StatCard";
import LatestIncomeList from "../components/dashboard/LatestIncomeList";
import LatestExpenseList from "../components/dashboard/LatestExpenseList";
import OverviewChart from "../components/dashboard/OverviewChart";
import QuickReportCard from "../components/dashboard/QuickReportCard";
import AddIncomeModal from "../components/dashboard/AddIncomeModal";
import AddExpenseModal from "../components/dashboard/AddExpenseModal";

import { getReport } from "../api/reportApi";
import { getAllIncome, createIncome } from "../api/incomeApi";
import { getAllExpenses, createExpense } from "../api/expenseApi";
import { formatMoney } from "../utils/format";

function sortByDateDesc(items) {
  return [...(items || [])].sort((a, b) => new Date(b.date) - new Date(a.date));
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [report, setReport] = useState(null);
  const [income, setIncome] = useState([]);
  const [expenses, setExpenses] = useState([]);

  const [showIncomeModal, setShowIncomeModal] = useState(false);
  const [showExpenseModal, setShowExpenseModal] = useState(false);

  async function loadDashboard() {
    setLoading(true);
    try {
      const [r, i, e] = await Promise.all([getReport(), getAllIncome(), getAllExpenses()]);
      setReport(r);
      setIncome(sortByDateDesc(i));
      setExpenses(sortByDateDesc(e));
    } catch (err) {
      toast.error("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  const latestIncome = useMemo(() => income.slice(0, 5), [income]);
  const latestExpenses = useMemo(() => expenses.slice(0, 5), [expenses]);

  async function handleAddIncome(values) {
    setActionLoading(true);
    try {
      await createIncome(values);
      toast.success("Income added!");
      setShowIncomeModal(false);
      await loadDashboard();
    } catch (err) {
      toast.error("Failed to add income.");
    } finally {
      setActionLoading(false);
    }
  }

  async function handleAddExpense(values) {
    setActionLoading(true);
    try {
      await createExpense(values);
      toast.success("Expense added!");
      setShowExpenseModal(false);
      await loadDashboard();
    } catch (err) {
      toast.error("Failed to add expense.");
    } finally {
      setActionLoading(false);
    }
  }

  return (
    <div>
      {/* Header + Action Buttons */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <div className="text-muted small">Overview</div>
          <h1 className="h4 mb-0">Dashboard</h1>
        </div>

        <div className="d-flex gap-2">
          <Button variant="success" className="d-flex align-items-center gap-2" onClick={() => setShowIncomeModal(true)}>
            <FiPlus /> Add Income
          </Button>
          <Button variant="danger" className="d-flex align-items-center gap-2" onClick={() => setShowExpenseModal(true)}>
            <FiPlus /> Add Expense
          </Button>
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="d-flex align-items-center gap-2 text-muted">
          <ClipLoader size={18} />
          Loading dashboard...
        </div>
      ) : (
        <>
          {/* Top Stat Cards */}
          <Row className="g-3 mb-3">
            <Col md={4}>
              <StatCard title="Total Income" value={formatMoney(report?.totalIncome)} icon={<FiTrendingUp />} />
            </Col>
            <Col md={4}>
              <StatCard title="Total Expense" value={formatMoney(report?.totalExpense)} icon={<FiTrendingDown />} />
            </Col>
            <Col md={4}>
              <StatCard title="Net Balance" value={formatMoney(report?.balance)} icon={<FiDollarSign />} />
            </Col>
          </Row>

          {/* Middle Row: Latest Lists */}
          <Row className="g-3 mb-3">
            <Col lg={6}>
              <LatestIncomeList items={latestIncome} />
            </Col>
            <Col lg={6}>
              <LatestExpenseList items={latestExpenses} />
            </Col>
          </Row>

          {/* Bottom Row: Chart + Quick Report */}
          <Row className="g-3">
            <Col lg={8}>
              <OverviewChart income={income} expenses={expenses} />
            </Col>
            <Col lg={4}>
              <QuickReportCard report={report} />
            </Col>
          </Row>
        </>
      )}

      {/* Modals */}
      <AddIncomeModal
        show={showIncomeModal}
        onClose={() => setShowIncomeModal(false)}
        onSubmitIncome={handleAddIncome}
        loading={actionLoading}
      />

      <AddExpenseModal
        show={showExpenseModal}
        onClose={() => setShowExpenseModal(false)}
        onSubmitExpense={handleAddExpense}
        loading={actionLoading}
      />
    </div>
  );
}
