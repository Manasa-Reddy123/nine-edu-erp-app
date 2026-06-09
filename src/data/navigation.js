import React from 'react';

// Inline SVG icon factory
const Icon = (paths) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {paths}
  </svg>
);

const ic = {
  student: Icon(<><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></>),
  faculty: Icon(<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>),
  academic: Icon(<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></>),
  exam: Icon(<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="9" y1="15" x2="15" y2="15" /><line x1="9" y1="11" x2="13" y2="11" /></>),
  finance: Icon(<><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>),
  library: Icon(<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /><line x1="8" y1="6" x2="16" y2="6" /></>),
  transport: Icon(<><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>),
  hostel: Icon(<><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></>),
  lms: Icon(<><polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" /></>),
  comms: Icon(<><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></>),
  reports: Icon(<><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></>),
  admin: Icon(<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></>),
  advanced: Icon(<><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></>),
};

// Full navigation tree derived from Student Management Module.docx
const navigation = [
  {
    id: 'student',
    label: 'Student Management',
    icon: ic.student,
    items: [
      { label: 'Student Admission & Enrollment', path: '/student/admission' },
      { label: 'Student Profile Management', path: '/student/profile' },
      { label: 'Attendance Tracking', path: '/student/attendance' },
      { label: 'Student ID Generation', path: '/student/id-generation' },
      { label: 'Transfer & Migration Records', path: '/student/transfer-records' },
      { label: 'Alumni Management', path: '/student/alumni' },
    ],
  },
  {
    id: 'faculty',
    label: 'Faculty & Staff Management',
    icon: ic.faculty,
    items: [
      { label: 'Faculty Profile Management', path: '/faculty/profile' },
      { label: 'Attendance & Leave Management', path: '/faculty/attendance-leave' },
      { label: 'Payroll Management', path: '/faculty/payroll' },
      { label: 'Performance Evaluation', path: '/faculty/performance' },
      { label: 'Timetable Allocation', path: '/faculty/timetable' },
    ],
  },
  {
    id: 'academic',
    label: 'Academic Management',
    icon: ic.academic,
    items: [
      { label: 'Course & Subject Management', path: '/academic/courses' },
      { label: 'Curriculum Planning', path: '/academic/curriculum' },
      { label: 'Semester / Year Management', path: '/academic/semester' },
      { label: 'Class & Section Allocation', path: '/academic/class-section' },
      { label: 'Academic Calendar', path: '/academic/calendar' },
    ],
  },
  {
    id: 'exam',
    label: 'Examination & Evaluation',
    icon: ic.exam,
    items: [
      { label: 'Exam Scheduling', path: '/exam/scheduling' },
      { label: 'Hall Ticket Generation', path: '/exam/hall-ticket' },
      { label: 'Online / Offline Exams', path: '/exam/mode' },
      { label: 'Marks Entry & Grading System', path: '/exam/marks' },
      { label: 'Result Processing', path: '/exam/results' },
      { label: 'Report Card Generation', path: '/exam/report-cards' },
    ],
  },
  {
    id: 'finance',
    label: 'Fee & Finance Management',
    icon: ic.finance,
    items: [
      { label: 'Fee Structure Setup', path: '/finance/fee-structure' },
      { label: 'Online Fee Payment', path: '/finance/fee-payment' },
      { label: 'Scholarship Management', path: '/finance/scholarship' },
      { label: 'Fine & Dues Tracking', path: '/finance/fine-dues' },
      { label: 'Financial Reports', path: '/finance/reports' },
    ],
  },
  {
    id: 'library',
    label: 'Library Management',
    icon: ic.library,
    items: [
      { label: 'Book Catalog Management', path: '/library/catalog' },
      { label: 'Book Issue / Return', path: '/library/issue-return' },
      { label: 'Fine Calculation', path: '/library/fine' },
      { label: 'Digital Library Integration', path: '/library/digital' },
    ],
  },
  {
    id: 'transport',
    label: 'Transport Management',
    icon: ic.transport,
    items: [
      { label: 'Route Planning', path: '/transport/routes' },
      { label: 'Vehicle Tracking', path: '/transport/vehicles' },
      { label: 'Driver Management', path: '/transport/drivers' },
      { label: 'Transport Fee Collection', path: '/transport/fees' },
    ],
  },
  {
    id: 'hostel',
    label: 'Hostel Management',
    icon: ic.hostel,
    items: [
      { label: 'Room Allocation', path: '/hostel/rooms' },
      { label: 'Visitor Management', path: '/hostel/visitors' },
      { label: 'Mess Management', path: '/hostel/mess' },
      { label: 'Hostel Fee Collection', path: '/hostel/fees' },
    ],
  },
  {
    id: 'lms',
    label: 'Online Learning / LMS',
    icon: ic.lms,
    items: [
      { label: 'Course Material Upload', path: '/lms/materials' },
      { label: 'Video Lectures', path: '/lms/videos' },
      { label: 'Assignment Submission', path: '/lms/assignments' },
      { label: 'Online Tests', path: '/lms/tests' },
      { label: 'Discussion Forums', path: '/lms/forums' },
    ],
  },
  {
    id: 'comms',
    label: 'Communication Module',
    icon: ic.comms,
    items: [
      { label: 'SMS / Email Notifications', path: '/comms/notifications' },
      { label: 'Parent Portal', path: '/comms/parent-portal' },
      { label: 'Student Portal', path: '/comms/student-portal' },
      { label: 'Staff Portal', path: '/comms/staff-portal' },
      { label: 'Circulars & Announcements', path: '/comms/circulars' },
    ],
  },
  {
    id: 'reports',
    label: 'Reports & Analytics',
    icon: ic.reports,
    items: [
      { label: 'Academic Reports', path: '/reports/academic' },
      { label: 'Attendance Reports', path: '/reports/attendance' },
      { label: 'Financial Reports', path: '/reports/financial' },
      { label: 'Performance Analytics', path: '/reports/performance' },
      { label: 'NAAC / NBA Reporting', path: '/reports/naac' },
    ],
  },
  {
    id: 'admin',
    label: 'Administration & Security',
    icon: ic.admin,
    items: [
      { label: 'Role-Based Access Control', path: '/admin/rbac' },
      { label: 'User Management', path: '/admin/users' },
      { label: 'Data Backup & Recovery', path: '/admin/backup' },
      { label: 'Audit Logs', path: '/admin/audit' },
    ],
  },
  {
    id: 'advanced',
    label: 'Advanced Modules',
    icon: ic.advanced,
    items: [
      { label: 'AI-Based Performance Analytics', path: '/advanced/ai-analytics' },
      { label: 'ERP Integration', path: '/advanced/erp' },
      { label: 'Placement Management', path: '/advanced/placements' },
      { label: 'Research & Publication Tracking', path: '/advanced/research' },
      { label: 'Accreditation Management', path: '/advanced/accreditation' },
    ],
  },
];

export default navigation;
