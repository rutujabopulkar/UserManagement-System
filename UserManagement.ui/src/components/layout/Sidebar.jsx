function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>User Management</h2>

      <nav>
        <a className="active" href="#dashboard">
          Dashboard
        </a>

        <a href="#users">
          Users
        </a>

        <a href="#settings">
          Settings
        </a>
      </nav>
    </aside>
  );
}

export default Sidebar;