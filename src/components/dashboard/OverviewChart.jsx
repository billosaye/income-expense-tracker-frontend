import { Card } from "react-bootstrap";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Title
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Title);

function monthKey(dateStr) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return null;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`; // e.g. 2026-01
}

function monthLabel(key) {
  const [y, m] = key.split("-");
  const d = new Date(Number(y), Number(m) - 1, 1);
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short" });
}

export default function OverviewChart({ income, expenses }) {
  // Sum amounts by month
  const incomeMap = new Map();
  const expenseMap = new Map();
  const monthsSet = new Set();

  for (const x of income || []) {
    const k = monthKey(x.date);
    if (!k) continue;
    monthsSet.add(k);
    incomeMap.set(k, (incomeMap.get(k) || 0) + Number(x.amount || 0));
  }

  for (const x of expenses || []) {
    const k = monthKey(x.date);
    if (!k) continue;
    monthsSet.add(k);
    expenseMap.set(k, (expenseMap.get(k) || 0) + Number(x.amount || 0));
  }

  const months = Array.from(monthsSet).sort(); // chronological because YYYY-MM
  const labels = months.map(monthLabel);

  const data = {
    labels,
    datasets: [
      {
        label: "Income",
        data: months.map((m) => incomeMap.get(m) || 0),
        tension: 0.3
      },
      {
        label: "Expenses",
        data: months.map((m) => expenseMap.get(m) || 0),
        tension: 0.3
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Overview Report (Monthly)" }
    }
  };

  return (
    <Card className="border-0 shadow-sm h-100">
      <Card.Body>
        {months.length ? (
          <Line data={data} options={options} />
        ) : (
          <div className="text-muted">Add income/expenses to see the chart.</div>
        )}
      </Card.Body>
    </Card>
  );
}
