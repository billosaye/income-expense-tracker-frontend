import { useEffect, useMemo, useState } from "react";
import { Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";
import { FiPlus } from "react-icons/fi";

import ExpensesTable from "../components/expenses/ExpensesTable";
import AddExpenseModal from "../components/dashboard/AddExpenseModal";

import { getAllExpenses, createExpense } from "../api/expenseApi";

function sortByDateDesc(items) {
  return [...(items || [])].sort((a, b) => new Date(b.date) - new Date(a.date));
}

export default function Expenses() {
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [items, setItems] = useState([]);
  const [showAdd, setShowAdd] = useState(false);

  async function loadExpenses() {
    setLoading(true);
    try {
      const data = await getAllExpenses();
      setItems(sortByDateDesc(data));
    } catch (err) {
      toast.error("Failed to load expenses.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadExpenses();
  }, []);

  async function handleAddExpense(values) {
    setActionLoading(true);
    try {
      await createExpense(values);
      toast.success("Expense added!");
      setShowAdd(false);
      await loadExpenses();
    } catch (err) {
      toast.error("Failed to add expense.");
    } finally {
      setActionLoading(false);
    }
  }

  // Optional: total shown on page
  const total = useMemo(
    () => items.reduce((sum, x) => sum + Number(x.amount || 0), 0),
    [items]
  );

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <div className="text-muted small">Transactions</div>
          <h1 className="h4 mb-0">Expenses</h1>
          <div className="text-muted small">
            Total records: {items.length} | Total expenses: {total.toLocaleString()}
          </div>
        </div>

        <Button
          variant="danger"
          className="d-flex align-items-center gap-2"
          onClick={() => setShowAdd(true)}
        >
          <FiPlus /> Add Expense
        </Button>
      </div>

      {/* Body */}
      {loading ? (
        <div className="d-flex align-items-center gap-2 text-muted">
          <ClipLoader size={18} />
          Loading expenses...
        </div>
      ) : (
        <ExpensesTable items={items} />
      )}

      {/* Add modal */}
      <AddExpenseModal
        show={showAdd}
        onClose={() => setShowAdd(false)}
        onSubmitExpense={handleAddExpense}
        loading={actionLoading}
      />
    </div>
  );
}
