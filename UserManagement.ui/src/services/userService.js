
const API_URL = 'http://localhost:5092/api/Users';

// GET ALL USERS
export const getUsers = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }

  return await response.json();
};

// GET USER BY ID
export const getUserById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error('User not found');
  }

  return await response.json();
};

// CREATE USER
export const addUser = async (userData) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(userData)
  });

  if (response.status === 409) {
    throw new Error(
      'Email already exists. Please use another email.'
    );
  }

  if (!response.ok) {
    const errorMessage = await response.text();
    throw new Error(errorMessage || 'Failed to add user');
  }

  return await response.json();
};

// UPDATE USER
export const updateUser = async (id, userData) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(userData)
  });

  if (response.status === 409) {
    throw new Error(
      'Email already exists. Please use another email.'
    );
  }

  if (!response.ok) {
    const errorMessage = await response.text();
    throw new Error(errorMessage || 'Failed to update user');
  }

  return true;
};

// DELETE USER
export const deleteUser = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    const errorMessage = await response.text();
    throw new Error(errorMessage || 'Failed to delete user');
  }

  return true;
};
