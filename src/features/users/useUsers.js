import { useCallback, useEffect, useMemo, useState } from 'react';
import { userService } from '../../services/userService';

function mapPlaceholderUser(u) {
  const nameParts = (u.name || '').split(' ');
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';
  const department = (u.company && u.company.name) || 'General';
  return {
    id: u.id,
    firstName,
    lastName,
    email: u.email || '',
    department
  };
}

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await userService.fetchUsers();
      setUsers(data.map(mapPlaceholderUser));
    } catch (e) {
      setError('Failed to load users. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const createUser = useCallback(async (values) => {
    const payload = {
      name: `${values.firstName} ${values.lastName}`.trim(),
      email: values.email,
      company: { name: values.department || 'General' }
    };
    try {
      const created = await userService.createUser(payload);
      const mapped = mapPlaceholderUser({ ...payload, id: created.id || Math.max(0, ...users.map(u=>u.id)) + 1 });
      setUsers((prev) => [mapped, ...prev]);
    } catch (e) {
      setError('Failed to create user.');
    }
  }, [users]);

  const updateUser = useCallback(async (id, values) => {
    const payload = {
      id,
      name: `${values.firstName} ${values.lastName}`.trim(),
      email: values.email,
      company: { name: values.department || 'General' }
    };
    const prev = users;
    const optimistic = prev.map(u => u.id === id ? { id, ...values } : u);
    setUsers(optimistic);
    try {
      await userService.updateUser(id, payload);
    } catch (e) {
      setUsers(prev);
      setError('Failed to update user.');
    }
  }, [users]);

  const deleteUser = useCallback(async (id) => {
    const prev = users;
    setUsers((list) => list.filter((u) => u.id !== id));
    try {
      await userService.deleteUser(id);
    } catch (e) {
      setUsers(prev);
      setError('Failed to delete user.');
    }
  }, [users]);

  return useMemo(() => ({
    users,
    isLoading,
    error,
    createUser,
    updateUser,
    deleteUser,
    refetch: fetchUsers
  }), [users, isLoading, error, createUser, updateUser, deleteUser, fetchUsers]);
}


