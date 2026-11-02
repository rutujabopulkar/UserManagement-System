import StatCard from './StatCard';

function StatsCards({ totalUsers, activeUsers, newUsers }) {
  return (
    <section className="stats">
      <StatCard title="Total Users" count={totalUsers} />
      <StatCard title="Active Users" count={activeUsers} />
      <StatCard title="New Users" count={newUsers} />
    </section>
  );
}

export default StatsCards;