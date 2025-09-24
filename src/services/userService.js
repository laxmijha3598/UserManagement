import { apiClient } from './apiClient';

async function fetchUsers() {
  const { data } = await apiClient.get('/users');
  return data;
}

async function createUser(payload) {
  const { data } = await apiClient.post('/users', payload);
  return data; // JSONPlaceholder returns id: 101
}

async function updateUser(id, payload) {
  const { data } = await apiClient.put(`/users/${id}`, payload);
  return data;
}

async function deleteUser(id) {
  await apiClient.delete(`/users/${id}`);
}

export const userService = { fetchUsers, createUser, updateUser, deleteUser };


