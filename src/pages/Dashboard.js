import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import navigation from '../data/navigation';
import './Dashboard.css';

const stats = [
  { label: 'Total Students', value: '2,847', delta: '+12 this week', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  ), tint: 'blue' },
  { label: 'Faculty & Staff', value: '182', delta: '+3 this month', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
    </svg>
  ), tint: 'green' },
  { label: 'Active Courses', value: '64', delta: 'Running this sem', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ), tint: 'purple' },
  { label: "Today's Attendance", value: '91.4%', delta: '+1.2% vs yesterday', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ), tint: 'orange' },
];

const activity = [
  { text: 'Priya Mehta (CS21043) submitted DBMS assignment', time: '2 min ago', icon: '📝' },
  { text: 'Fee payment of ₹1,20,000 received via UPI', time: '18 min ago', icon: '💰' },
  { text: 'Hall tickets generated for Mid-term exams', time: '1 hr ago', icon: '🎫' },
  { text: 'New admission: Rohan Gupta admitted to Class 11', time: '3 hrs ago', icon: '🎓' },
  { text: 'Dr. Sunil Kapoor applied for casual leave', time: '5 hrs ago', icon: '🏖️' },
];

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="welcome">
        <h2 className="page-title">Welcome back, Admin</h2>
        <p className="page-subtitle">
          Here's what's happening across the institution today.
        </p>
      </div>

      <div className="stats-grid">
        {stats.map((s) => (
          <div key={s.label} className={`stat-card tint-${s.tint}`}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-delta">{s.delta}</div>
          </div>
        ))}
      </div>

      <div className="dash-grid">
        <section className="card modules-card">
          <div className="card-head">
            <h3>All Modules</h3>
            <span className="form-count">{navigation.length} areas</span>
          </div>
          <div className="modules-grid">
            {navigation.map((section) => (
              <ModuleBlock key={section.id} section={section} />
            ))}
          </div>
        </section>

        <section className="card activity-card">
          <div className="card-head">
            <h3>Recent Activity</h3>
          </div>
          <ul className="activity-list">
            {activity.map((a, i) => (
              <li key={i}>
                <span className="activity-icon">{a.icon}</span>
                <div className="activity-body">
                  <p>{a.text}</p>
                  <span>{a.time}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;

function ModuleBlock({ section }) {
  const [expanded, setExpanded] = useState(false);
  const items = expanded ? section.items : section.items.slice(0, 4);
  const hidden = section.items.length - 4;

  return (
    <div className="module-block">
      <div className="module-head">
        <span className="module-icon">{section.icon}</span>
        <h4>{section.label}</h4>
      </div>
      <ul>
        {items.map((it) => (
          <li key={it.path}>
            <Link to={it.path}>{it.label}</Link>
          </li>
        ))}
        {section.items.length > 4 && (
          <li className="more">
            <button
              type="button"
              className="more-toggle"
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? 'Show less' : `+ ${hidden} more`}
            </button>
          </li>
        )}
      </ul>
    </div>
  );
}
