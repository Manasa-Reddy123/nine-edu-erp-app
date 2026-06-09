import React, { useState, useMemo } from 'react';
import './AttendanceTracking.css';

const CLASSES = ['Class 9-A', 'Class 10-A', 'Class 10-B', 'Class 11-A', 'Class 12-A', 'B.Tech III - CS', 'B.Tech IV - ME'];

// Sample students per class
const rosterByClass = {
  'Class 9-A': [
    { id: 1, rollNumber: '9A01', name: 'Aarav Mehta' },
    { id: 2, rollNumber: '9A02', name: 'Diya Sharma' },
    { id: 3, rollNumber: '9A03', name: 'Kabir Patel' },
    { id: 4, rollNumber: '9A04', name: 'Myra Singh' },
    { id: 5, rollNumber: '9A05', name: 'Vivaan Gupta' },
  ],
  'Class 10-A': [
    { id: 1, rollNumber: '10A01', name: 'Advika Rao' },
    { id: 2, rollNumber: '10A02', name: 'Arnav Kapoor' },
    { id: 3, rollNumber: '10A03', name: 'Ishaan Joshi' },
    { id: 4, rollNumber: '10A04', name: 'Saanvi Nair' },
  ],
  'Class 10-B': [
    { id: 1, rollNumber: '10B01', name: 'Rudra Verma' },
    { id: 2, rollNumber: '10B02', name: 'Anaya Iyer' },
  ],
  'Class 11-A': [
    { id: 1, rollNumber: '11A01', name: 'Rohan Gupta' },
    { id: 2, rollNumber: '11A02', name: 'Neha Agarwal' },
    { id: 3, rollNumber: '11A03', name: 'Siddharth Malhotra' },
  ],
  'Class 12-A': [
    { id: 1, rollNumber: '12A01', name: 'Isha Patel' },
    { id: 2, rollNumber: '12A02', name: 'Aditya Reddy' },
    { id: 3, rollNumber: '12A03', name: 'Tara Bhatia' },
  ],
  'B.Tech III - CS': [
    { id: 1, rollNumber: 'CS21043', name: 'Priya Mehta' },
    { id: 2, rollNumber: 'CS21044', name: 'Rahul Kumar' },
    { id: 3, rollNumber: 'CS21045', name: 'Sneha Desai' },
    { id: 4, rollNumber: 'CS21046', name: 'Karan Shah' },
    { id: 5, rollNumber: 'CS21047', name: 'Tanvi Menon' },
  ],
  'B.Tech IV - ME': [
    { id: 1, rollNumber: 'ME20112', name: 'Arjun Singh' },
    { id: 2, rollNumber: 'ME20113', name: 'Varun Kohli' },
    { id: 3, rollNumber: 'ME20114', name: 'Pooja Hegde' },
  ],
};

const STATUSES = ['present', 'absent', 'late'];

function AttendanceTracking() {
  const today = new Date().toISOString().slice(0, 10);
  const [selectedClass, setSelectedClass] = useState('B.Tech III - CS');
  const [date, setDate] = useState(today);
  const [attendance, setAttendance] = useState({});
  const [toast, setToast] = useState(null);

  const roster = rosterByClass[selectedClass] || [];
  const key = (id) => `${selectedClass}|${date}|${id}`;

  const summary = useMemo(() => {
    const counts = { present: 0, absent: 0, late: 0, unmarked: 0 };
    for (const s of roster) {
      const v = attendance[key(s.id)] || 'unmarked';
      counts[v] = (counts[v] || 0) + 1;
    }
    return counts;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roster, attendance, selectedClass, date]);

  const setStatus = (id, status) => {
    setAttendance((a) => ({ ...a, [key(id)]: status }));
  };

  const markAll = (status) => {
    setAttendance((a) => {
      const next = { ...a };
      for (const s of roster) next[key(s.id)] = status;
      return next;
    });
  };

  const save = () => {
    setToast({ message: `Attendance for ${selectedClass} on ${date} saved.` });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="page">
      <div className="page-head">
        <div className="breadcrumbs">
          <span>Student Management</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <span className="current">Attendance Tracking</span>
        </div>
        <h2 className="page-title">Attendance Tracking</h2>
        <p className="page-subtitle">
          Mark daily attendance for any class with one-click status toggles.
        </p>
      </div>

      {toast && (
        <div className="toast toast-success">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span>{toast.message}</span>
        </div>
      )}

      <section className="card">
        <div className="att-controls">
          <div className="field">
            <label>Class</label>
            <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
              {CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="att-bulk">
            <button className="btn btn-ghost" onClick={() => markAll('present')}>Mark All Present</button>
            <button className="btn btn-primary" onClick={save}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
              </svg>
              Save Attendance
            </button>
          </div>
        </div>

        <div className="att-summary">
          <div className="sum-item sum-present">
            <span className="sum-dot" />
            <span className="sum-label">Present</span>
            <span className="sum-value">{summary.present}</span>
          </div>
          <div className="sum-item sum-absent">
            <span className="sum-dot" />
            <span className="sum-label">Absent</span>
            <span className="sum-value">{summary.absent}</span>
          </div>
          <div className="sum-item sum-late">
            <span className="sum-dot" />
            <span className="sum-label">Late</span>
            <span className="sum-value">{summary.late}</span>
          </div>
          <div className="sum-item sum-unmarked">
            <span className="sum-dot" />
            <span className="sum-label">Unmarked</span>
            <span className="sum-value">{summary.unmarked}</span>
          </div>
          <div className="sum-total">Total: {roster.length}</div>
        </div>

        <div className="att-grid">
          {roster.map((s) => {
            const status = attendance[key(s.id)];
            return (
              <div key={s.id} className={`att-card ${status ? `status-${status}` : ''}`}>
                <div className="att-student">
                  <div className="att-avatar">{s.name.split(' ').map(w => w[0]).slice(0, 2).join('')}</div>
                  <div>
                    <div className="att-name">{s.name}</div>
                    <div className="att-roll">{s.rollNumber}</div>
                  </div>
                </div>
                <div className="att-actions">
                  {STATUSES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`att-btn att-${st} ${status === st ? 'active' : ''}`}
                      onClick={() => setStatus(s.id, st)}
                    >
                      {st === 'present' ? 'P' : st === 'absent' ? 'A' : 'L'}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default AttendanceTracking;
