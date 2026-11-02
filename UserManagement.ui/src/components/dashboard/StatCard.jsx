function StatCard({ title, count }) {
  return (
    <div className="stat-card">
      <h3>{title}</h3>
      <h1>{count}</h1>
    </div>
  );
}

export default StatCard;