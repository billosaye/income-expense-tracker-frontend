export function formatMoney(value) {
    const num = Number(value ?? 0);
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: "KES", // change if you want
      maximumFractionDigits: 2
    }).format(num);
  }
  
  export function formatDate(yyyyMmDd) {
    if (!yyyyMmDd) return "-";
    const d = new Date(yyyyMmDd);
    if (Number.isNaN(d.getTime())) return yyyyMmDd;
    return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });
  }
  