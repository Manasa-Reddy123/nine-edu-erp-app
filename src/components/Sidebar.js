import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import navigation from '../data/navigation';
import './Sidebar.css';

function Sidebar({ isOpen }) {
  const location = useLocation();

  // Auto-open the section that contains the current route
  const findActiveSection = (pathname) => {
    for (const section of navigation) {
      if (section.items.some((it) => it.path === pathname)) {
        return section.id;
      }
    }
    return 'student';
  };

  const [openSection, setOpenSection] = useState(() => findActiveSection(location.pathname));

  useEffect(() => {
    const active = findActiveSection(location.pathname);
    if (active) setOpenSection(active);
  }, [location.pathname]);

  if (!isOpen) return null;

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        </div>
        <span className="brand-name">EduERP</span>
      </div>

      <NavLink to="/dashboard" className={({ isActive }) => `dashboard-link ${isActive ? 'active' : ''}`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
        </svg>
        <span>Dashboard</span>
      </NavLink>

      <nav className="sidebar-nav">
        {navigation.map((section) => {
          const isOpenSec = openSection === section.id;
          return (
            <div key={section.id} className="nav-section">
              <button
                type="button"
                className={`nav-section-header ${isOpenSec ? 'open' : ''}`}
                onClick={() => setOpenSection(isOpenSec ? null : section.id)}
              >
                <span className="nav-section-icon">{section.icon}</span>
                <span className="nav-section-label">{section.label}</span>
                <svg
                  className={`nav-chevron ${isOpenSec ? 'rotated' : ''}`}
                  width="14" height="14" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="1.75"
                  strokeLinecap="round" strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {isOpenSec && section.items.length > 0 && (
                <ul className="nav-items">
                  {section.items.map((item) => (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                          `nav-item ${isActive ? 'active' : ''}`
                        }
                      >
                        <span className="nav-dot" />
                        <span>{item.label}</span>
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <div className="user-avatar">AS</div>
          <div className="user-info">
            <div className="user-name">Admin Sharma</div>
            <div className="user-role">Administrator</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
