import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ModulePage from './components/ModulePage';
import Dashboard from './pages/Dashboard';
import TransferRecords from './pages/TransferRecords';
import AttendanceTracking from './pages/AttendanceTracking';
import Timetable from './pages/Timetable';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className={`app ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      <Sidebar isOpen={sidebarOpen} />
      <div className="app-main">
        <Header onToggleSidebar={() => setSidebarOpen((s) => !s)} />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Custom hand-built pages */}
            <Route path="/student/transfer-records" element={<TransferRecords />} />
            <Route path="/student/attendance" element={<AttendanceTracking />} />
            <Route path="/faculty/timetable" element={<Timetable />} />

            {/* All other module routes are handled by the generic ModulePage */}
            {/* Student Management */}
            <Route path="/student/admission" element={<ModulePage />} />
            <Route path="/student/profile" element={<ModulePage />} />
            <Route path="/student/id-generation" element={<ModulePage />} />
            <Route path="/student/alumni" element={<ModulePage />} />

            {/* Faculty & Staff */}
            <Route path="/faculty/profile" element={<ModulePage />} />
            <Route path="/faculty/attendance-leave" element={<ModulePage />} />
            <Route path="/faculty/payroll" element={<ModulePage />} />
            <Route path="/faculty/performance" element={<ModulePage />} />

            {/* Academic */}
            <Route path="/academic/courses" element={<ModulePage />} />
            <Route path="/academic/curriculum" element={<ModulePage />} />
            <Route path="/academic/semester" element={<ModulePage />} />
            <Route path="/academic/class-section" element={<ModulePage />} />
            <Route path="/academic/calendar" element={<ModulePage />} />

            {/* Examination */}
            <Route path="/exam/scheduling" element={<ModulePage />} />
            <Route path="/exam/hall-ticket" element={<ModulePage />} />
            <Route path="/exam/mode" element={<ModulePage />} />
            <Route path="/exam/marks" element={<ModulePage />} />
            <Route path="/exam/results" element={<ModulePage />} />
            <Route path="/exam/report-cards" element={<ModulePage />} />

            {/* Finance */}
            <Route path="/finance/fee-structure" element={<ModulePage />} />
            <Route path="/finance/fee-payment" element={<ModulePage />} />
            <Route path="/finance/scholarship" element={<ModulePage />} />
            <Route path="/finance/fine-dues" element={<ModulePage />} />
            <Route path="/finance/reports" element={<ModulePage />} />

            {/* Library */}
            <Route path="/library/catalog" element={<ModulePage />} />
            <Route path="/library/issue-return" element={<ModulePage />} />
            <Route path="/library/fine" element={<ModulePage />} />
            <Route path="/library/digital" element={<ModulePage />} />

            {/* Transport */}
            <Route path="/transport/routes" element={<ModulePage />} />
            <Route path="/transport/vehicles" element={<ModulePage />} />
            <Route path="/transport/drivers" element={<ModulePage />} />
            <Route path="/transport/fees" element={<ModulePage />} />

            {/* Hostel */}
            <Route path="/hostel/rooms" element={<ModulePage />} />
            <Route path="/hostel/visitors" element={<ModulePage />} />
            <Route path="/hostel/mess" element={<ModulePage />} />
            <Route path="/hostel/fees" element={<ModulePage />} />

            {/* LMS */}
            <Route path="/lms/materials" element={<ModulePage />} />
            <Route path="/lms/videos" element={<ModulePage />} />
            <Route path="/lms/assignments" element={<ModulePage />} />
            <Route path="/lms/tests" element={<ModulePage />} />
            <Route path="/lms/forums" element={<ModulePage />} />

            {/* Communication */}
            <Route path="/comms/notifications" element={<ModulePage />} />
            <Route path="/comms/parent-portal" element={<ModulePage />} />
            <Route path="/comms/student-portal" element={<ModulePage />} />
            <Route path="/comms/staff-portal" element={<ModulePage />} />
            <Route path="/comms/circulars" element={<ModulePage />} />

            {/* Reports */}
            <Route path="/reports/academic" element={<ModulePage />} />
            <Route path="/reports/attendance" element={<ModulePage />} />
            <Route path="/reports/financial" element={<ModulePage />} />
            <Route path="/reports/performance" element={<ModulePage />} />
            <Route path="/reports/naac" element={<ModulePage />} />

            {/* Administration */}
            <Route path="/admin/rbac" element={<ModulePage />} />
            <Route path="/admin/users" element={<ModulePage />} />
            <Route path="/admin/backup" element={<ModulePage />} />
            <Route path="/admin/audit" element={<ModulePage />} />

            {/* Advanced */}
            <Route path="/advanced/ai-analytics" element={<ModulePage />} />
            <Route path="/advanced/erp" element={<ModulePage />} />
            <Route path="/advanced/placements" element={<ModulePage />} />
            <Route path="/advanced/research" element={<ModulePage />} />
            <Route path="/advanced/accreditation" element={<ModulePage />} />

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
        <footer className="app-footer">
          © {new Date().getFullYear()} - Naguruas IT Consulting Pvt Ltd. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default App;
