import React, { useEffect, useState } from 'react';

export function FilterModal({ initialFilters, onApply, onClose }) {
  const [filters, setFilters] = useState(initialFilters);

  useEffect(() => { setFilters(initialFilters); }, [initialFilters]);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modal-header">
          <h2 style={{ margin: 0 }}>Filters</h2>
          <button className="btn btn-ghost" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="form-grid">
          <div className="field">
            <label className="label">First Name</label>
            <input className="input" value={filters.firstName} onChange={(e)=>setFilters(f=>({ ...f, firstName: e.target.value }))} />
          </div>
          <div className="field">
            <label className="label">Last Name</label>
            <input className="input" value={filters.lastName} onChange={(e)=>setFilters(f=>({ ...f, lastName: e.target.value }))} />
          </div>
          <div className="field full">
            <label className="label">Email</label>
            <input className="input" value={filters.email} onChange={(e)=>setFilters(f=>({ ...f, email: e.target.value }))} />
          </div>
          <div className="field full">
            <label className="label">Department</label>
            <input className="input" value={filters.department} onChange={(e)=>setFilters(f=>({ ...f, department: e.target.value }))} />
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={() => setFilters({ firstName:'', lastName:'', email:'', department:'' })}>Clear</button>
          <div style={{ flex: 1 }} />
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => onApply(filters)}>Apply</button>
        </div>
      </div>
    </div>
  );
}


