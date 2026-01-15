import { useEffect, useMemo, useState } from "react";
import { Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";
import { FiPlus } from "react-icons/fi";

import IncomeTable from "../components/income/IncomeTable";
import AddIncomeModal from "../components/dashboard/AddIncomeModal";

import { getAllIncome, createIncome } from "../api/incomeApi";

function sortByDateDesc(items) {
  return [...(items || [])].sort((a, b) => new Date(b.date) - new Date(a.date));
}

export default function Income() {
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [items, setItems] = useState([]);
  const [showAdd, setShowAdd] = useState(false);

  async function loadIncome() {
    setLoading(true);
    try {
      const data = await getAllIncome();
      setItems(sortByDateDesc(data));
    } catch (err) {
      toast.error("Failed to load income.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadIncome();
  }, []);

  async function handleAddIncome(values) {
    setActionLoading(true);
    try {
      await createIncome(values);
      toast.success("Income added!");
      setShowAdd(false);
      await loadIncome();
    } catch (err) {
      toast.error("Failed to add income.");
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
          <h1 className="h4 mb-0">Income</h1>
          <div className="text-muted small">
            Total records: {items.length} | Total income: {total.toLocaleString()}
          </div>
        </div>

        <Button
          variant="success"
          className="d-flex align-items-center gap-2"
          onClick={() => setShowAdd(true)}
        >
          <FiPlus /> Add Income
        </Button>
      </div>

      {/* Body */}
      {loading ? (
        <div className="d-flex align-items-center gap-2 text-muted">
          <ClipLoader size={18} />
          Loading income...
        </div>
      ) : (
        <IncomeTable items={items} />
      )}

      {/* Add modal */}
      <AddIncomeModal
        show={showAdd}
        onClose={() => setShowAdd(false)}
        onSubmitIncome={handleAddIncome}
        loading={actionLoading}
      />
    </div>
  );
}
