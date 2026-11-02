
import { useState, useEffect } from 'react';

import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';

import WelcomeSection from '../components/dashboard/WelcomeSection';
import StatsCards from '../components/dashboard/StatsCards';

import UsersSection from '../components/users/UsersSection';

import { getUsers, addUser, updateUser, deleteUser  } from '../services/userService';

import '../styles/dashboard.css';

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Automatically hide success message after 3 seconds
  useEffect(() => {
    if (!successMessage) return;

    const timer = setTimeout(() => {
      setSuccessMessage('');
    }, 3000);

    return () => clearTimeout(timer);
  }, [successMessage]);

  // Format Backend User Data
  const formatUser = (user) => ({
    id: user.userId,
    name: user.fullName,
    email: user.email,
    phone: user.phoneNumber,
    role: user.role || 'User',
    status: user.status || 'Active',
    createdAt: user.createdAt
  });

  // Fetch Users from Backend API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);

        const data = await getUsers();

        const formattedUsers = data.map(formatUser);

        setUsers(formattedUsers);
        setError('');

      } catch (error) {
        console.error('Error fetching users:', error);
        setError('Unable to load users. Please try again.');

      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Add User - POST API
  const handleAddUser = async (userData) => {
    try {
      const newUserData = {
        fullName: userData.name,
        email: userData.email,
        phoneNumber: userData.phone,
        role: userData.role,
        status: userData.status
      };

      const response = await addUser(newUserData);

      const newUser = formatUser(response);

      setUsers((prevUsers) => [...prevUsers, newUser]);

      setSuccessMessage('User added successfully!');
    } catch (error) {
      console.error('Error adding user:', error);
      throw error;
    }
  };

  // Update User
  // Update User - PUT API
  const handleUpdateUser = async (id, updatedData) => {
    try {
      const userData = {
        fullName: updatedData.name,
        email: updatedData.email,
        phoneNumber: updatedData.phone,
         role: updatedData.role,
        status: updatedData.status
      };

      await updateUser(id, userData);

      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.id === id
            ? { ...user, ...updatedData }
            : user
        )
      );
      setSuccessMessage('User updated successfully!');

    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  };

  // Delete User
  
// Delete User - DELETE API
const handleDeleteUser = async (id) => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this user?'
  );

  if (!confirmDelete) return;

  try {
    await deleteUser(id);

    setUsers((prevUsers) =>
      prevUsers.filter((user) => user.id !== id)
    );
    setSuccessMessage('User deleted successfully!');

  } catch (error) {
    console.error('Error deleting user:', error);
    alert('Unable to delete user. Please try again.');
  }
};

  // Dashboard Statistics
  const totalUsers = users.length;

  const activeUsers = users.filter(
    (user) => user.status === 'Active'
  ).length;

  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;

  const newUsers = users.filter(
    (user) =>
      user.createdAt &&
      new Date(user.createdAt).getTime() >= sevenDaysAgo
  ).length;

  return (
    <div className="dashboard">
      <Sidebar />

      <main className="main-content">
        <Topbar />

        <WelcomeSection />

        <StatsCards
          totalUsers={totalUsers}
          activeUsers={activeUsers}
          newUsers={newUsers}
        />

        {loading ? (
          <p>Loading users...</p>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : (
          <UsersSection
            users={users}
            onAddUser={handleAddUser}
            onUpdateUser={handleUpdateUser}
            onDeleteUser={handleDeleteUser}
            showForm={showForm}
            setShowForm={setShowForm}
            editingUser={editingUser}
            setEditingUser={setEditingUser}
            successMessage={successMessage}
          />
        )}
      </main>
    </div>
  );
}

export default Dashboard;
