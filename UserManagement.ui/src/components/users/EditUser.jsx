import React from "react";
import { useState } from "react";

function EditUser({ user, onUpdateUser, onClose }) {

  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const updatedUser = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      role: formData.get('role'),
      status: formData.get('status')
    };

    try {
      setLoading(true);
      setError('');

      await onUpdateUser(user.id, updatedUser);

      onClose();

    } catch (err) {
      setError(err.message || 'Failed to update user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">

      <h2>Edit User</h2>

      {error && <p className="error-message">{error}</p>}

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            defaultValue={user.name}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            defaultValue={user.email}
            required
          />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            defaultValue={user.phone}
            pattern="[0-9]{10}"
            required
          />
        </div>

        <div className="form-group">
          <label>Role</label>
          <select name="role" defaultValue={user.role}>
            <option value="User">User</option>
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
          </select>
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" defaultValue={user.status}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" disabled={loading}>
            {loading ? 'Updating...' : 'Update User'}
          </button>

          <button type="button" onClick={onClose} disabled={loading}>
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
}

export default EditUser;
