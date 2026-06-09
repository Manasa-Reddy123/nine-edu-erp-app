# EduERP — Education Management System

A complete Education Management ERP built in React, covering all 12 modules from the *Student Management Module* document: Student Management, Faculty & Staff, Academic, Examination, Fee & Finance, Library, Transport, Hostel, Online Learning (LMS), Communication, Reports & Analytics, Administration & Security, plus Advanced Modules (AI analytics, ERP, Placements, Research, Accreditation).

## Run it

```bash
npm install
npm start
```

The app opens at <http://localhost:3000>.

## Project structure

```
eduerp-app/
├── public/
│   └── index.html          # Loads Inter + Plus Jakarta Sans fonts
├── src/
│   ├── index.js            # Entry — wraps App in BrowserRouter
│   ├── index.css           # Global tokens, reset, scrollbars
│   ├── App.js              # All routes for every module
│   ├── App.css             # Layout shell
│   ├── components/
│   │   ├── Sidebar.js      # Collapsible 13-section sidebar
│   │   ├── Sidebar.css
│   │   ├── Header.js       # Top bar w/ search, notifications, profile
│   │   ├── Header.css
│   │   ├── ModulePage.js   # Generic CRUD page driven by modulesConfig
│   │   └── ModulePage.css
│   ├── pages/
│   │   ├── Dashboard.js    # Welcome, stat cards, modules grid, activity
│   │   ├── Dashboard.css
│   │   ├── TransferRecords.js   # Hand-built form + table
│   │   ├── TransferRecords.css
│   │   ├── AttendanceTracking.js # P/A/L roster marker
│   │   ├── AttendanceTracking.css
│   │   ├── Timetable.js    # Editable weekly grid w/ modal
│   │   └── Timetable.css
│   └── data/
│       ├── navigation.js   # Sidebar tree (13 sections)
│       └── modulesConfig.js # CRUD config for all generic module pages
└── package.json
```

## How navigation works

- Four routes have hand-built UIs: `/dashboard`, `/student/transfer-records`, `/student/attendance`, `/faculty/timetable`.
- Every other route (`/student/admission`, `/finance/fee-payment`, `/library/catalog`, etc.) uses the generic `<ModulePage />`, which looks up the route in `src/data/modulesConfig.js` and renders a complete form + searchable records table from that config alone.

## Tech

- React 18, React Router v6
- Pure CSS (no UI framework) — design tokens live in `src/index.css`
- Inline SVG icons, no icon library
