// Esihenkilön etusivun yksittäinen tilastokortti.

function StatCard({ title, value, warning = false }) {
  return (
    <div className={`stat-card ${warning ? "warning-card" : ""}`}>
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}

export default StatCard;