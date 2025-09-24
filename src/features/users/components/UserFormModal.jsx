import React, { useEffect, useMemo, useState } from 'react';

const initialForm = { firstName: '', lastName: '', email: '', department: '' };

function validate(values) {
  const errors = {};
  if (!values.firstName.trim()) errors.firstName = 'First name is required';
  if (!values.lastName.trim()) errors.lastName = 'Last name is required';
  if (!values.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address';
  }
  if (!values.department.trim()) errors.department = 'Department is required';
  return errors;
}

export function UserFormModal({ initialValues, onClose, onSubmit }) {
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialValues) {
      setValues({
        firstName: initialValues.firstName || '',
        lastName: initialValues.lastName || '',
        email: initialValues.email || '',
        department: initialValues.department || ''
      });
    } else {
      setValues(initialForm);
    }
  }, [initialValues]);

  const title = useMemo(() => (initialValues ? 'Edit User' : 'Add User'), [initialValues]);

  async function handleSubmit(e) {
    e.preventDefault();
    const v = validate(values);
    setErrors(v);
    if (Object.keys(v).length) return;
    setSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modal-header">
          <h2 style={{ margin: 0 }}>{title}</h2>
          <button className="btn btn-ghost" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label className="label">First Name</label>
              <input className="input" value={values.firstName} onChange={(e)=>setValues(v=>({ ...v, firstName: e.target.value }))} />
              {errors.firstName && <div className="error">{errors.firstName}</div>}
            </div>
            <div className="field">
              <label className="label">Last Name</label>
              <input className="input" value={values.lastName} onChange={(e)=>setValues(v=>({ ...v, lastName: e.target.value }))} />
              {errors.lastName && <div className="error">{errors.lastName}</div>}
            </div>
            <div className="field full">
              <label className="label">Email</label>
              <input className="input" type="email" value={values.email} onChange={(e)=>setValues(v=>({ ...v, email: e.target.value }))} />
              {errors.email && <div className="error">{errors.email}</div>}
            </div>
            <div className="field full">
              <label className="label">Department</label>
              <input className="input" value={values.department} onChange={(e)=>setValues(v=>({ ...v, department: e.target.value }))} />
              {errors.department && <div className="error">{errors.department}</div>}
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>{submitting ? 'Saving…' : 'Save'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}


