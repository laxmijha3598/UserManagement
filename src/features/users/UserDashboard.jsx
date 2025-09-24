import React, { useMemo, useState } from 'react';
import { useUsers } from './useUsers';
import { UserFormModal } from './components/UserFormModal';
import { FilterModal } from './components/FilterModal';

export function UserDashboard() {
  const {
    users,
    isLoading,
    error,
    createUser,
    updateUser,
    deleteUser,
    refetch
  } = useUsers();

  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({ firstName: '', lastName: '', email: '', department: '' });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const f = filters;
    const byText = (u) =>
      !q ||
      String(u.id).includes(q) ||
      u.firstName.toLowerCase().includes(q) ||
      u.lastName.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.department.toLowerCase().includes(q);
    const byFilter = (u) =>
      (!f.firstName || u.firstName.toLowerCase().includes(f.firstName.toLowerCase())) &&
      (!f.lastName || u.lastName.toLowerCase().includes(f.lastName.toLowerCase())) &&
      (!f.email || u.email.toLowerCase().includes(f.email.toLowerCase())) &&
      (!f.department || u.department.toLowerCase().includes(f.department.toLowerCase()));
    return users.filter((u) => byText(u) && byFilter(u));
  }, [users, query, filters]);

  const sorted = useMemo(() => {
    const s = [...filtered].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'string') {
        return av.localeCompare(bv);
      }
      return av - bv;
    });
    return sortDir === 'asc' ? s : s.reverse();
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paged = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, currentPage, pageSize]);

  function toggleSort(key) {
    if (key === sortKey) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  }

  function openCreate() {
    setSelectedUser(null);
    setIsFormOpen(true);
  }
  function openEdit(u) {
    setSelectedUser(u);
    setIsFormOpen(true);
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this user?')) return;
    await deleteUser(id);
  }

  function onFormClose() {
    setIsFormOpen(false);
  }

  async function onFormSubmit(values) {
    if (selectedUser) {
      await updateUser(selectedUser.id, values);
    } else {
      await createUser(values);
    }
    setIsFormOpen(false);
  }

  return (
    <section className="panel" aria-label="User management section">
      <div className="toolbar">
        <div className="toolbar-left">
          <input
            className="input"
            placeholder="Search users..."
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            aria-label="Search users"
          />
          <button className="btn" onClick={() => setIsFilterOpen(true)} aria-haspopup="dialog">Filters</button>
          <button className="btn btn-primary" onClick={openCreate}>Add User</button>
        </div>
        <div className="toolbar-right">
          <label>
            <span style={{ marginRight: 6, color: '#aab3c5' }}>Rows</span>
            <select className="select" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </label>
          <button className="btn btn-ghost" onClick={refetch}>Refresh</button>
        </div>
      </div>

      {error && <div className="error" role="alert">{error}</div>}
      <div style={{ overflowX: 'auto' }}>
        <table className="table" role="table" aria-label="Users table">
          <thead>
            <tr>
              <th onClick={() => toggleSort('id')}>ID {sortKey==='id' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
              <th onClick={() => toggleSort('firstName')}>First Name {sortKey==='firstName' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
              <th onClick={() => toggleSort('lastName')}>Last Name {sortKey==='lastName' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
              <th onClick={() => toggleSort('email')}>Email {sortKey==='email' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
              <th onClick={() => toggleSort('department')}>Department {sortKey==='department' ? (sortDir==='asc'?'▲':'▼') : ''}</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td className="empty" colSpan="6">Loading users…</td></tr>
            ) : paged.length === 0 ? (
              <tr><td className="empty" colSpan="6">No users found</td></tr>
            ) : (
              paged.map((u) => (
                <tr className="table-row" key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.firstName}</td>
                  <td>{u.lastName}</td>
                  <td>{u.email}</td>
                  <td>{u.department}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn" onClick={() => openEdit(u)}>Edit</button>
                      <button className="btn btn-danger" onClick={() => handleDelete(u.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination" role="navigation" aria-label="Pagination">
        <button className="btn" disabled={currentPage===1} onClick={() => setPage(1)}>First</button>
        <button className="btn" disabled={currentPage===1} onClick={() => setPage((p)=>Math.max(1,p-1))}>Prev</button>
        <span style={{ color: '#aab3c5' }}>Page {currentPage} of {totalPages}</span>
        <button className="btn" disabled={currentPage===totalPages} onClick={() => setPage((p)=>Math.min(totalPages,p+1))}>Next</button>
        <button className="btn" disabled={currentPage===totalPages} onClick={() => setPage(totalPages)}>Last</button>
      </div>

      {isFormOpen && (
        <UserFormModal
          initialValues={selectedUser}
          onClose={onFormClose}
          onSubmit={onFormSubmit}
        />
      )}

      {isFilterOpen && (
        <FilterModal
          initialFilters={filters}
          onApply={(f)=>{ setFilters(f); setPage(1); setIsFilterOpen(false); }}
          onClose={() => setIsFilterOpen(false)}
        />
      )}
    </section>
  );
}


