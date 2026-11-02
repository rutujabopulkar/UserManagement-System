
import { useState } from 'react';
import AddUser from './AddUser';
import EditUser from './EditUser';

function UsersSection({
  users,
  onAddUser,
  onUpdateUser,
  onDeleteUser,
  showForm,
  setShowForm,
  editingUser,
  setEditingUser,
  successMessage
}) {

  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Search and Filter
  const filteredUsers = users.filter((user) => {

    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole =
      roleFilter === 'All' || user.role === roleFilter;

    const matchesStatus =
      statusFilter === 'All' || user.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <section className="users-section" id="users">

      <div className="users-header">
        <div>
          <h2>Users Management</h2>
          <p>Manage all registered users here.</p>
        </div>

        <button
          className="add-user-btn"
          onClick={() => {
            setEditingUser(null);
            setShowForm(true);
          }}
        >
          + Add User
        </button>
      </div>

      {successMessage && (
        <p className="success-message">
        {successMessage}
      </p>
      )}

      {showForm && (
        <AddUser
          onAddUser={onAddUser}
          onClose={() => setShowForm(false)}
        />
      )}

      {editingUser && (
        <EditUser
          user={editingUser}
          onUpdateUser={onUpdateUser}
          onClose={() => setEditingUser(null)}
        />
      )}

      {/* Search and Filters */}

      <div className="filters-container">

        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="All">All Roles</option>
          <option value="Admin">Admin</option>
          <option value="Manager">Manager</option>
          <option value="User">User</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

      </div>

      {/* Users Table */}

      {filteredUsers.length === 0 ? (

        <div className="empty-state">
          <p>
            {users.length === 0
              ? 'No users found. Add your first user!'
              : 'No matching users found.'}
          </p>
        </div>

      ) : (

        <div className="table-container">

          <table className="users-table">

            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (

                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.role}</td>
                  <td>{user.status}</td>

                  <td>
                    <div className="action-buttons">

                      <button
                        className="edit-btn"
                        onClick={() => {
                          setShowForm(false);
                          setEditingUser(user);
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => onDeleteUser(user.id)}
                      >
                        Delete
                      </button>

                    </div>
                  </td>
                </tr>

              ))}
            </tbody>

          </table>

        </div>
      )}

      <p className="user-count">
        Showing {filteredUsers.length} of {users.length} users
      </p>

    </section>
  );
}

export default UsersSection;
