import React, { useState } from 'react';
import './Timetable.css';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SLOTS = [
  '09:00 - 10:00',
  '10:00 - 11:00',
  '11:00 - 12:00',
  '12:00 - 01:00',
  '02:00 - 03:00',
  '03:00 - 04:00',
  '04:00 - 05:00',
];

// Sample timetable data (indexed [day][slot])
const initialGrid = {
  'Monday|09:00 - 10:00':    { subject: 'DBMS', faculty: 'Dr. S. Kapoor', room: 'R-204' },
  'Monday|10:00 - 11:00':    { subject: 'Operating Systems', faculty: 'Dr. M. Iyer', room: 'R-204' },
  'Monday|11:00 - 12:00':    { subject: 'Linear Algebra', faculty: 'Dr. R. Nair', room: 'R-208' },
  'Monday|02:00 - 03:00':    { subject: 'DBMS Lab', faculty: 'Dr. S. Kapoor', room: 'Lab 3' },
  'Tuesday|09:00 - 10:00':   { subject: 'Computer Networks', faculty: 'Prof. A. Khan', room: 'R-204' },
  'Tuesday|10:00 - 11:00':   { subject: 'DBMS', faculty: 'Dr. S. Kapoor', room: 'R-204' },
  'Tuesday|11:00 - 12:00':   { subject: 'Software Engg.', faculty: 'Dr. N. Rao', room: 'R-205' },
  'Wednesday|09:00 - 10:00': { subject: 'Operating Systems', faculty: 'Dr. M. Iyer', room: 'R-204' },
  'Wednesday|10:00 - 11:00': { subject: 'Computer Networks', faculty: 'Prof. A. Khan', room: 'R-204' },
  'Wednesday|02:00 - 03:00': { subject: 'Networks Lab', faculty: 'Prof. A. Khan', room: 'Lab 2' },
  'Wednesday|03:00 - 04:00': { subject: 'Networks Lab', faculty: 'Prof. A. Khan', room: 'Lab 2' },
  'Thursday|09:00 - 10:00':  { subject: 'Software Engg.', faculty: 'Dr. N. Rao', room: 'R-205' },
  'Thursday|10:00 - 11:00':  { subject: 'Linear Algebra', faculty: 'Dr. R. Nair', room: 'R-208' },
  'Thursday|11:00 - 12:00':  { subject: 'DBMS', faculty: 'Dr. S. Kapoor', room: 'R-204' },
  'Friday|09:00 - 10:00':    { subject: 'Computer Networks', faculty: 'Prof. A. Khan', room: 'R-204' },
  'Friday|10:00 - 11:00':    { subject: 'Operating Systems', faculty: 'Dr. M. Iyer', room: 'R-204' },
  'Friday|02:00 - 03:00':    { subject: 'OS Lab', faculty: 'Dr. M. Iyer', room: 'Lab 1' },
  'Friday|03:00 - 04:00':    { subject: 'OS Lab', faculty: 'Dr. M. Iyer', room: 'Lab 1' },
  'Saturday|09:00 - 10:00':  { subject: 'Seminar', faculty: 'HOD', room: 'Seminar Hall' },
  'Saturday|10:00 - 11:00':  { subject: 'Minor Project', faculty: 'Dr. N. Rao', room: 'R-205' },
};

// Color tags per subject
const subjectTint = {
  'DBMS': 'blue',
  'DBMS Lab': 'blue',
  'Operating Systems': 'purple',
  'OS Lab': 'purple',
  'Computer Networks': 'green',
  'Networks Lab': 'green',
  'Linear Algebra': 'orange',
  'Software Engg.': 'pink',
  'Seminar': 'gray',
  'Minor Project': 'pink',
};

function Timetable() {
  const [grid, setGrid] = useState(initialGrid);
  const [editCell, setEditCell] = useState(null);
  const [form, setForm] = useState({ subject: '', faculty: '', room: '' });

  const openEdit = (day, slot) => {
    const k = `${day}|${slot}`;
    const cell = grid[k] || { subject: '', faculty: '', room: '' };
    setEditCell({ key: k, day, slot });
    setForm(cell);
  };

  const saveCell = () => {
    if (!editCell) return;
    setGrid((g) => {
      const next = { ...g };
      if (!form.subject.trim()) {
        delete next[editCell.key];
      } else {
        next[editCell.key] = { ...form };
      }
      return next;
    });
    setEditCell(null);
  };

  const cancelEdit = () => setEditCell(null);
  const clearCell = () => {
    if (!editCell) return;
    setGrid((g) => {
      const next = { ...g };
      delete next[editCell.key];
      return next;
    });
    setEditCell(null);
  };

  return (
    <div className="page">
      <div className="page-head">
        <div className="breadcrumbs">
          <span>Faculty &amp; Staff Management</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <span className="current">Timetable Allocation</span>
        </div>
        <h2 className="page-title">Timetable Allocation</h2>
        <p className="page-subtitle">
          Weekly class schedule — click any cell to assign or edit a period.
        </p>
      </div>

      <section className="card">
        <div className="card-head">
          <h3>B.Tech III - CS — Weekly Timetable</h3>
          <span className="form-count">{Object.keys(grid).length} slots filled</span>
        </div>

        <div className="tt-wrap">
          <table className="tt-table">
            <thead>
              <tr>
                <th className="tt-time-col">Time</th>
                {DAYS.map((d) => <th key={d}>{d}</th>)}
              </tr>
            </thead>
            <tbody>
              {SLOTS.map((slot) => (
                <tr key={slot}>
                  <td className="tt-time">{slot}</td>
                  {DAYS.map((day) => {
                    const cell = grid[`${day}|${slot}`];
                    return (
                      <td
                        key={day}
                        className="tt-cell"
                        onClick={() => openEdit(day, slot)}
                      >
                        {cell ? (
                          <div className={`tt-slot tint-${subjectTint[cell.subject] || 'blue'}`}>
                            <div className="tt-subject">{cell.subject}</div>
                            <div className="tt-meta">{cell.faculty}</div>
                            {cell.room && <div className="tt-meta tt-room">{cell.room}</div>}
                          </div>
                        ) : (
                          <div className="tt-empty">+ Add</div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {editCell && (
        <div className="tt-modal-backdrop" onClick={cancelEdit}>
          <div className="tt-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tt-modal-head">
              <h4>{editCell.day} · {editCell.slot}</h4>
              <button className="icon-btn-sm" onClick={cancelEdit} aria-label="Close">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="tt-modal-body">
              <div className="field">
                <label>Subject</label>
                <input
                  type="text"
                  placeholder="e.g. DBMS"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                />
              </div>
              <div className="field">
                <label>Faculty</label>
                <input
                  type="text"
                  placeholder="e.g. Dr. S. Kapoor"
                  value={form.faculty}
                  onChange={(e) => setForm((f) => ({ ...f, faculty: e.target.value }))}
                />
              </div>
              <div className="field">
                <label>Room</label>
                <input
                  type="text"
                  placeholder="e.g. R-204"
                  value={form.room}
                  onChange={(e) => setForm((f) => ({ ...f, room: e.target.value }))}
                />
              </div>
            </div>
            <div className="tt-modal-actions">
              <button className="btn btn-ghost" onClick={clearCell}>Clear Slot</button>
              <button className="btn btn-primary" onClick={saveCell}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Timetable;
