import React, { useState } from 'react';
import './TransferRecords.css';

const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Civil Engineering',
  'Electrical Engineering',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Business Administration',
];

const initialSeed = [
  {
    id: 1,
    studentName: 'Priya Mehta',
    rollNumber: 'CS21043',
    fromDept: 'Computer Science',
    toDept: 'Information Technology',
    reason: 'Better alignment with career goals in data engineering.',
    date: '2026-03-12',
  },
  {
    id: 2,
    studentName: 'Arjun Singh',
    rollNumber: 'ME20112',
    fromDept: 'Mechanical Engineering',
    toDept: 'Civil Engineering',
    reason: 'Family relocation; preferred specialization available in Civil.',
    date: '2026-02-28',
  },
];

function TransferRecords() {
  const [form, setForm] = useState({
    studentName: '',
    rollNumber: '',
    fromDept: '',
    toDept: '',
    reason: '',
    date: '',
  });
  const [records, setRecords] = useState(initialSeed);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.studentName.trim()) e.studentName = 'Student name is required';
    if (!form.rollNumber.trim()) e.rollNumber = 'Roll number is required';
    if (!form.fromDept) e.fromDept = 'Select a department';
    if (!form.toDept) e.toDept = 'Select a department';
    if (form.fromDept && form.toDept && form.fromDept === form.toDept) {
      e.toDept = 'Destination must differ from origin';
    }
    if (!form.reason.trim()) e.reason = 'Reason is required';
    else if (form.reason.trim().length < 10) e.reason = 'Give a bit more detail (10+ chars)';
    if (!form.date) e.date = 'Pick a date';
    return e;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setRecords((r) => [{ id: Date.now(), ...form }, ...r]);
    setForm({ studentName: '', rollNumber: '', fromDept: '', toDept: '', reason: '', date: '' });
    setErrors({});
    setToast({ type: 'success', message: 'Transfer record saved successfully.' });
    setTimeout(() => setToast(null), 3000);
  };

  const onReset = () => {
    setForm({ studentName: '', rollNumber: '', fromDept: '', toDept: '', reason: '', date: '' });
    setErrors({});
  };

  const deleteRecord = (id) => setRecords((r) => r.filter((x) => x.id !== id));

  return (
    <div className="page">
      <div className="page-head">
        <div className="breadcrumbs">
          <span>Student Management</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <span className="current">Transfer &amp; Migration Records</span>
        </div>
        <h2 className="page-title">Transfer &amp; Migration Records</h2>
        <p className="page-subtitle">
          Log inter-departmental student transfers and migration requests.
        </p>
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

      <section className="card form-card">
        <div className="card-head">
          <h3>New Transfer Record</h3>
          <span className="form-count">
            {records.length} {records.length === 1 ? 'record' : 'records'}
          </span>
        </div>

        <form className="tr-form" onSubmit={onSubmit} noValidate>
          <div className="field">
            <label htmlFor="studentName">Student Name<span className="req">*</span></label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              placeholder="e.g. Priya Mehta"
              value={form.studentName}
              onChange={onChange}
              className={errors.studentName ? 'has-error' : ''}
            />
            {errors.studentName && <span className="err">{errors.studentName}</span>}
          </div>

          <div className="field">
            <label htmlFor="rollNumber">Roll Number<span className="req">*</span></label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              placeholder="e.g. CS21043"
              value={form.rollNumber}
              onChange={onChange}
              className={errors.rollNumber ? 'has-error' : ''}
            />
            {errors.rollNumber && <span className="err">{errors.rollNumber}</span>}
          </div>

          <div className="field">
            <label htmlFor="fromDept">From Department<span className="req">*</span></label>
            <select
              id="fromDept"
              name="fromDept"
              value={form.fromDept}
              onChange={onChange}
              className={errors.fromDept ? 'has-error' : ''}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            {errors.fromDept && <span className="err">{errors.fromDept}</span>}
          </div>

          <div className="field">
            <label htmlFor="toDept">To Department<span className="req">*</span></label>
            <select
              id="toDept"
              name="toDept"
              value={form.toDept}
              onChange={onChange}
              className={errors.toDept ? 'has-error' : ''}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            {errors.toDept && <span className="err">{errors.toDept}</span>}
          </div>

          <div className="field field-full">
            <label htmlFor="reason">Reason for Transfer<span className="req">*</span></label>
            <textarea
              id="reason"
              name="reason"
              rows="3"
              placeholder="Explain the reason for this transfer..."
              value={form.reason}
              onChange={onChange}
              className={errors.reason ? 'has-error' : ''}
            />
            {errors.reason && <span className="err">{errors.reason}</span>}
          </div>

          <div className="field">
            <label htmlFor="date">Transfer Date<span className="req">*</span></label>
            <input
              id="date"
              name="date"
              type="date"
              value={form.date}
              onChange={onChange}
              className={errors.date ? 'has-error' : ''}
            />
            {errors.date && <span className="err">{errors.date}</span>}
          </div>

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

      <section className="card table-card">
        <div className="card-head">
          <h3>Transfer History</h3>
        </div>

        {records.length === 0 ? (
          <div className="empty-state">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <p>No transfer records yet. Use the form above to add one.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Roll No.</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Reason</th>
                  <th>Date</th>
                  <th aria-label="actions"></th>
                </tr>
              </thead>
              <tbody>
                {records.map((r) => (
                  <tr key={r.id}>
                    <td>{r.studentName}</td>
                    <td><code className="roll">{r.rollNumber}</code></td>
                    <td>{r.fromDept}</td>
                    <td>
                      <span className="arrow-cell">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                        {r.toDept}
                      </span>
                    </td>
                    <td className="reason-cell">{r.reason}</td>
                    <td>{r.date}</td>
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

export default TransferRecords;
