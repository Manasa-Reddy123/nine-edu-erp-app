import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import modulesConfig from '../data/modulesConfig';
import './ModulePage.css';

function emptyForm(fields) {
  return Object.fromEntries(fields.map((f) => [f.name, '']));
}

function ModulePage() {
  const location = useLocation();
  const config = modulesConfig[location.pathname];

  // Hooks must be called unconditionally; call them before any early return.
  const initial = useMemo(
    () => (config ? emptyForm(config.fields) : {}),
    [config]
  );
  const [form, setForm] = useState(initial);
  const [records, setRecords] = useState(config ? config.seed.map((r, i) => ({ id: i + 1, ...r })) : []);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState('');

  // Reset local state whenever we navigate between module routes
  useEffect(() => {
    if (!config) return;
    setForm(emptyForm(config.fields));
    setRecords(config.seed.map((r, i) => ({ id: i + 1, ...r })));
    setErrors({});
    setToast(null);
    setSearch('');
  }, [location.pathname, config]);

  if (!config) {
    return (
      <div className="page">
        <h2 className="page-title">Module not found</h2>
        <p className="page-subtitle">This route has no configuration.</p>
      </div>
    );
  }

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const validate = () => {
    const e = {};
    for (const f of config.fields) {
      const v = form[f.name];
      if (f.required && (v === '' || v === null || v === undefined)) {
        e[f.name] = `${f.label} is required`;
      }
      if (f.type === 'email' && v && !/^\S+@\S+\.\S+$/.test(v)) {
        e[f.name] = 'Invalid email address';
      }
    }
    return e;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    const newRecord = { id: Date.now(), ...form };
    setRecords((r) => [newRecord, ...r]);
    setForm(emptyForm(config.fields));
    setErrors({});
    setToast({ type: 'success', message: 'Record saved successfully.' });
    setTimeout(() => setToast(null), 3000);
  };

  const onReset = () => {
    setForm(emptyForm(config.fields));
    setErrors({});
  };

  const deleteRecord = (id) => {
    setRecords((r) => r.filter((x) => x.id !== id));
  };

  // Search filter across all string values
  const filtered = records.filter((r) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return Object.values(r).some((v) => String(v ?? '').toLowerCase().includes(q));
  });

  const formatCell = (col, value) => {
    if (value === '' || value === null || value === undefined) return <span className="muted">—</span>;
    if (col.badge) return <span className={`cell-badge badge-${slug(value)}`}>{value}</span>;
    return String(value);
  };

  return (
    <div className="page">
      <div className="page-head">
        <div className="breadcrumbs">
          <span>{config.parent}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <span className="current">{config.title}</span>
        </div>
        <h2 className="page-title">{config.title}</h2>
        <p className="page-subtitle">{config.subtitle}</p>
      </div>

      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span>{toast.message}</span>
        </div>
      )}

      {/* Form card */}
      <section className="card form-card">
        <div className="card-head">
          <h3>Add New</h3>
          <span className="form-count">
            {records.length} {records.length === 1 ? 'record' : 'records'}
          </span>
        </div>

        <form className="module-form" onSubmit={onSubmit} noValidate>
          {config.fields.map((f) => (
            <div key={f.name} className={`field ${f.full ? 'field-full' : ''}`}>
              <label htmlFor={f.name}>
                {f.label}
                {f.required && <span className="req">*</span>}
              </label>

              {f.type === 'textarea' ? (
                <textarea
                  id={f.name}
                  name={f.name}
                  rows="3"
                  placeholder={f.placeholder || ''}
                  value={form[f.name] || ''}
                  onChange={onChange}
                  className={errors[f.name] ? 'has-error' : ''}
                />
              ) : f.type === 'select' ? (
                <select
                  id={f.name}
                  name={f.name}
                  value={form[f.name] || ''}
                  onChange={onChange}
                  className={errors[f.name] ? 'has-error' : ''}
                >
                  <option value="">Select {f.label.toLowerCase()}</option>
                  {f.options.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type}
                  placeholder={f.placeholder || ''}
                  value={form[f.name] || ''}
                  onChange={onChange}
                  className={errors[f.name] ? 'has-error' : ''}
                />
              )}

              {errors[f.name] && <span className="err">{errors[f.name]}</span>}
            </div>
          ))}

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onReset}>Reset</button>
            <button type="submit" className="btn btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              Save Record
            </button>
          </div>
        </form>
      </section>

      {/* Records table */}
      <section className="card table-card">
        <div className="card-head">
          <h3>Records</h3>
          <div className="table-search">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search records..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <p>{search ? 'No records match your search.' : 'No records yet. Use the form above to add one.'}</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {config.columns.map((c) => <th key={c.key}>{c.label}</th>)}
                  <th aria-label="actions"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id}>
                    {config.columns.map((c) => (
                      <td key={c.key}>{formatCell(c, r[c.key])}</td>
                    ))}
                    <td className="row-actions">
                      <button className="icon-btn-sm" onClick={() => deleteRecord(r.id)} aria-label="Delete">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                          <path d="M10 11v6M14 11v6" />
                          <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

// small slug helper for badge CSS class variants
function slug(v) {
  return String(v).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export default ModulePage;
