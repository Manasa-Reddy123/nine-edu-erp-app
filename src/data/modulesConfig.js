// Config-driven definitions for every module route.
// Each config = { title, subtitle, parent, fields[], columns[], seed[] }
// A generic <ModulePage> component reads these and renders a full CRUD UI.
//
// Supported field types: 'text', 'number', 'date', 'email', 'tel', 'textarea', 'select'.
// `columns` is an array of { key, label } — `key` must match a `field.name`.

const DEPARTMENTS = [
  'Computer Science', 'Information Technology', 'Electronics & Communication',
  'Mechanical Engineering', 'Civil Engineering', 'Electrical Engineering',
  'Mathematics', 'Physics', 'Chemistry', 'Business Administration',
];
const CLASSES = ['Class 9', 'Class 10', 'Class 11', 'Class 12', 'B.Tech I', 'B.Tech II', 'B.Tech III', 'B.Tech IV', 'M.Tech I', 'M.Tech II'];
const SECTIONS = ['A', 'B', 'C', 'D'];
const BLOOD = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const GENDERS = ['Male', 'Female', 'Other'];
const CATEGORIES = ['General', 'OBC', 'SC', 'ST', 'EWS'];
const STATUS_ACTIVE = ['Active', 'Inactive', 'Pending'];
const STATUS_PAID = ['Paid', 'Pending', 'Overdue'];

const modulesConfig = {
  /* ============ STUDENT MANAGEMENT ============ */
  '/student/admission': {
    title: 'Student Admission & Enrollment',
    parent: 'Student Management',
    subtitle: 'Record new student admissions with guardian and enrollment details.',
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', placeholder: 'e.g. Ananya Sharma', required: true },
      { name: 'dob', label: 'Date of Birth', type: 'date', required: true },
      { name: 'gender', label: 'Gender', type: 'select', options: GENDERS, required: true },
      { name: 'class', label: 'Class / Course', type: 'select', options: CLASSES, required: true },
      { name: 'admissionDate', label: 'Admission Date', type: 'date', required: true },
      { name: 'category', label: 'Category', type: 'select', options: CATEGORIES },
      { name: 'guardian', label: 'Guardian Name', type: 'text', required: true },
      { name: 'guardianPhone', label: 'Guardian Phone', type: 'tel', placeholder: '+91 98765 43210' },
      { name: 'address', label: 'Address', type: 'textarea', full: true },
    ],
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'class', label: 'Class' },
      { key: 'gender', label: 'Gender' },
      { key: 'admissionDate', label: 'Admitted' },
      { key: 'guardian', label: 'Guardian' },
      { key: 'guardianPhone', label: 'Phone' },
    ],
    seed: [
      { name: 'Rohan Gupta', dob: '2008-06-15', gender: 'Male', class: 'Class 11', admissionDate: '2026-04-01', category: 'General', guardian: 'Vivek Gupta', guardianPhone: '+91 98100 12345', address: '22 Park St, Delhi' },
      { name: 'Isha Patel', dob: '2007-11-22', gender: 'Female', class: 'Class 12', admissionDate: '2026-03-28', category: 'OBC', guardian: 'Mahesh Patel', guardianPhone: '+91 98700 56789', address: '5 MG Rd, Ahmedabad' },
    ],
  },

  '/student/profile': {
    title: 'Student Profile Management',
    parent: 'Student Management',
    subtitle: 'Maintain detailed academic and contact profiles for all enrolled students.',
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', required: true },
      { name: 'rollNumber', label: 'Roll Number', type: 'text', required: true },
      { name: 'class', label: 'Class', type: 'select', options: CLASSES, required: true },
      { name: 'section', label: 'Section', type: 'select', options: SECTIONS },
      { name: 'blood', label: 'Blood Group', type: 'select', options: BLOOD },
      { name: 'phone', label: 'Contact Number', type: 'tel' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'address', label: 'Address', type: 'textarea', full: true },
    ],
    columns: [
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'name', label: 'Name' },
      { key: 'class', label: 'Class' },
      { key: 'section', label: 'Section' },
      { key: 'blood', label: 'Blood' },
      { key: 'phone', label: 'Phone' },
      { key: 'email', label: 'Email' },
    ],
    seed: [
      { name: 'Priya Mehta', rollNumber: 'CS21043', class: 'B.Tech III', section: 'A', blood: 'O+', phone: '+91 98888 11111', email: 'priya.m@edu.in', address: '14 Nehru Rd, Mumbai' },
      { name: 'Arjun Singh', rollNumber: 'ME20112', class: 'B.Tech IV', section: 'B', blood: 'B+', phone: '+91 98888 22222', email: 'arjun.s@edu.in', address: '8 Main St, Pune' },
    ],
  },

  '/student/id-generation': {
    title: 'Student ID Generation',
    parent: 'Student Management',
    subtitle: 'Generate and track student identity cards with validity periods.',
    fields: [
      { name: 'studentName', label: 'Student Name', type: 'text', required: true },
      { name: 'rollNumber', label: 'Roll Number', type: 'text', required: true },
      { name: 'class', label: 'Class', type: 'select', options: CLASSES, required: true },
      { name: 'cardNumber', label: 'ID Card Number', type: 'text', placeholder: 'EDU-2026-0001', required: true },
      { name: 'validFrom', label: 'Valid From', type: 'date', required: true },
      { name: 'validUntil', label: 'Valid Until', type: 'date', required: true },
    ],
    columns: [
      { key: 'cardNumber', label: 'Card No.' },
      { key: 'studentName', label: 'Name' },
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'class', label: 'Class' },
      { key: 'validFrom', label: 'From' },
      { key: 'validUntil', label: 'Until' },
    ],
    seed: [
      { studentName: 'Priya Mehta', rollNumber: 'CS21043', class: 'B.Tech III', cardNumber: 'EDU-2026-0001', validFrom: '2026-01-01', validUntil: '2026-12-31' },
    ],
  },

  '/student/alumni': {
    title: 'Alumni Management',
    parent: 'Student Management',
    subtitle: 'Keep track of graduated students and their career progression.',
    fields: [
      { name: 'name', label: 'Alumnus Name', type: 'text', required: true },
      { name: 'graduationYear', label: 'Graduation Year', type: 'number', required: true },
      { name: 'course', label: 'Course / Department', type: 'select', options: DEPARTMENTS, required: true },
      { name: 'company', label: 'Current Company', type: 'text' },
      { name: 'designation', label: 'Designation', type: 'text' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'phone', label: 'Phone', type: 'tel' },
    ],
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'graduationYear', label: 'Batch' },
      { key: 'course', label: 'Department' },
      { key: 'company', label: 'Company' },
      { key: 'designation', label: 'Role' },
      { key: 'email', label: 'Email' },
    ],
    seed: [
      { name: 'Kavya Rao', graduationYear: 2020, course: 'Computer Science', company: 'Infosys', designation: 'Senior Engineer', email: 'kavya.r@infy.com', phone: '+91 90000 11111' },
      { name: 'Nikhil Verma', graduationYear: 2018, course: 'Mechanical Engineering', company: 'Tata Motors', designation: 'Design Lead', email: 'nikhil.v@tata.com', phone: '+91 90000 22222' },
    ],
  },

  /* ============ FACULTY & STAFF ============ */
  '/faculty/profile': {
    title: 'Faculty Profile Management',
    parent: 'Faculty & Staff Management',
    subtitle: 'Manage faculty records with qualification and department details.',
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', required: true },
      { name: 'employeeId', label: 'Employee ID', type: 'text', required: true },
      { name: 'department', label: 'Department', type: 'select', options: DEPARTMENTS, required: true },
      { name: 'designation', label: 'Designation', type: 'select', options: ['Professor', 'Associate Professor', 'Assistant Professor', 'Lecturer', 'Lab Assistant'], required: true },
      { name: 'qualification', label: 'Qualification', type: 'text', placeholder: 'e.g. PhD, M.Tech' },
      { name: 'experience', label: 'Experience (years)', type: 'number' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'phone', label: 'Phone', type: 'tel' },
    ],
    columns: [
      { key: 'employeeId', label: 'Emp ID' },
      { key: 'name', label: 'Name' },
      { key: 'department', label: 'Department' },
      { key: 'designation', label: 'Designation' },
      { key: 'qualification', label: 'Qualification' },
      { key: 'experience', label: 'Exp (yrs)' },
    ],
    seed: [
      { name: 'Dr. Sunil Kapoor', employeeId: 'FAC-0012', department: 'Computer Science', designation: 'Professor', qualification: 'PhD', experience: 18, email: 'skapoor@edu.in', phone: '+91 91111 22222' },
      { name: 'Dr. Meera Iyer', employeeId: 'FAC-0034', department: 'Mathematics', designation: 'Associate Professor', qualification: 'PhD', experience: 11, email: 'miyer@edu.in', phone: '+91 91111 33333' },
    ],
  },

  '/faculty/attendance-leave': {
    title: 'Attendance & Leave Management',
    parent: 'Faculty & Staff Management',
    subtitle: 'Track staff leave applications and approval status.',
    fields: [
      { name: 'employeeId', label: 'Employee ID', type: 'text', required: true },
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'leaveType', label: 'Leave Type', type: 'select', options: ['Casual', 'Sick', 'Earned', 'Maternity', 'Study'], required: true },
      { name: 'from', label: 'From Date', type: 'date', required: true },
      { name: 'to', label: 'To Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Approved', 'Rejected'], required: true },
      { name: 'reason', label: 'Reason', type: 'textarea', full: true },
    ],
    columns: [
      { key: 'employeeId', label: 'Emp ID' },
      { key: 'name', label: 'Name' },
      { key: 'leaveType', label: 'Type' },
      { key: 'from', label: 'From' },
      { key: 'to', label: 'To' },
      { key: 'status', label: 'Status', badge: true },
    ],
    seed: [
      { employeeId: 'FAC-0012', name: 'Dr. Sunil Kapoor', leaveType: 'Casual', from: '2026-04-20', to: '2026-04-22', status: 'Approved', reason: 'Family function' },
    ],
  },

  '/faculty/payroll': {
    title: 'Payroll Management',
    parent: 'Faculty & Staff Management',
    subtitle: 'Process monthly salary records with allowances and deductions.',
    fields: [
      { name: 'employeeId', label: 'Employee ID', type: 'text', required: true },
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'month', label: 'Month', type: 'text', placeholder: 'April 2026', required: true },
      { name: 'basic', label: 'Basic Salary (₹)', type: 'number', required: true },
      { name: 'allowances', label: 'Allowances (₹)', type: 'number' },
      { name: 'deductions', label: 'Deductions (₹)', type: 'number' },
      { name: 'netPay', label: 'Net Pay (₹)', type: 'number', required: true },
    ],
    columns: [
      { key: 'employeeId', label: 'Emp ID' },
      { key: 'name', label: 'Name' },
      { key: 'month', label: 'Month' },
      { key: 'basic', label: 'Basic' },
      { key: 'allowances', label: 'Allowances' },
      { key: 'deductions', label: 'Deductions' },
      { key: 'netPay', label: 'Net Pay' },
    ],
    seed: [
      { employeeId: 'FAC-0012', name: 'Dr. Sunil Kapoor', month: 'April 2026', basic: 85000, allowances: 18000, deductions: 9500, netPay: 93500 },
    ],
  },

  '/faculty/performance': {
    title: 'Performance Evaluation',
    parent: 'Faculty & Staff Management',
    subtitle: 'Capture periodic performance reviews for faculty and staff.',
    fields: [
      { name: 'employeeId', label: 'Employee ID', type: 'text', required: true },
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'period', label: 'Evaluation Period', type: 'text', placeholder: 'Q1 2026', required: true },
      { name: 'rating', label: 'Rating (1-5)', type: 'number', required: true },
      { name: 'comments', label: 'Comments', type: 'textarea', full: true },
    ],
    columns: [
      { key: 'employeeId', label: 'Emp ID' },
      { key: 'name', label: 'Name' },
      { key: 'period', label: 'Period' },
      { key: 'rating', label: 'Rating' },
    ],
    seed: [
      { employeeId: 'FAC-0012', name: 'Dr. Sunil Kapoor', period: 'Q1 2026', rating: 5, comments: 'Exceptional research contribution and mentorship.' },
    ],
  },

  /* ============ ACADEMIC ============ */
  '/academic/courses': {
    title: 'Course & Subject Management',
    parent: 'Academic Management',
    subtitle: 'Define courses, subjects, and credit allocations.',
    fields: [
      { name: 'code', label: 'Course Code', type: 'text', required: true },
      { name: 'courseName', label: 'Course Name', type: 'text', required: true },
      { name: 'department', label: 'Department', type: 'select', options: DEPARTMENTS, required: true },
      { name: 'credits', label: 'Credits', type: 'number', required: true },
      { name: 'semester', label: 'Semester', type: 'select', options: ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'] },
    ],
    columns: [
      { key: 'code', label: 'Code' },
      { key: 'courseName', label: 'Course' },
      { key: 'department', label: 'Department' },
      { key: 'credits', label: 'Credits' },
      { key: 'semester', label: 'Sem' },
    ],
    seed: [
      { code: 'CS301', courseName: 'Database Management Systems', department: 'Computer Science', credits: 4, semester: 'V' },
      { code: 'MA201', courseName: 'Linear Algebra', department: 'Mathematics', credits: 3, semester: 'III' },
    ],
  },

  '/academic/curriculum': {
    title: 'Curriculum Planning',
    parent: 'Academic Management',
    subtitle: 'Plan and version curriculum across programs and semesters.',
    fields: [
      { name: 'program', label: 'Program', type: 'text', required: true },
      { name: 'semester', label: 'Semester', type: 'select', options: ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'], required: true },
      { name: 'subjects', label: 'Subjects', type: 'textarea', full: true, placeholder: 'Comma-separated list' },
      { name: 'updatedOn', label: 'Last Updated', type: 'date', required: true },
    ],
    columns: [
      { key: 'program', label: 'Program' },
      { key: 'semester', label: 'Sem' },
      { key: 'subjects', label: 'Subjects' },
      { key: 'updatedOn', label: 'Updated' },
    ],
    seed: [
      { program: 'B.Tech Computer Science', semester: 'V', subjects: 'DBMS, Operating Systems, Computer Networks, Software Engineering', updatedOn: '2026-03-15' },
    ],
  },

  '/academic/semester': {
    title: 'Semester / Year Management',
    parent: 'Academic Management',
    subtitle: 'Configure active academic terms and their date ranges.',
    fields: [
      { name: 'academicYear', label: 'Academic Year', type: 'text', placeholder: '2026-27', required: true },
      { name: 'semester', label: 'Semester', type: 'select', options: ['Odd', 'Even'], required: true },
      { name: 'startDate', label: 'Start Date', type: 'date', required: true },
      { name: 'endDate', label: 'End Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: STATUS_ACTIVE, required: true },
    ],
    columns: [
      { key: 'academicYear', label: 'Year' },
      { key: 'semester', label: 'Sem' },
      { key: 'startDate', label: 'Start' },
      { key: 'endDate', label: 'End' },
      { key: 'status', label: 'Status', badge: true },
    ],
    seed: [
      { academicYear: '2026-27', semester: 'Odd', startDate: '2026-07-15', endDate: '2026-12-20', status: 'Pending' },
    ],
  },

  '/academic/class-section': {
    title: 'Class & Section Allocation',
    parent: 'Academic Management',
    subtitle: 'Allocate classes, sections, and class teachers.',
    fields: [
      { name: 'class', label: 'Class', type: 'select', options: CLASSES, required: true },
      { name: 'section', label: 'Section', type: 'select', options: SECTIONS, required: true },
      { name: 'room', label: 'Room No.', type: 'text', required: true },
      { name: 'teacher', label: 'Class Teacher', type: 'text', required: true },
      { name: 'capacity', label: 'Capacity', type: 'number', required: true },
    ],
    columns: [
      { key: 'class', label: 'Class' },
      { key: 'section', label: 'Section' },
      { key: 'room', label: 'Room' },
      { key: 'teacher', label: 'Teacher' },
      { key: 'capacity', label: 'Capacity' },
    ],
    seed: [
      { class: 'Class 10', section: 'A', room: 'R-204', teacher: 'Mrs. Seema Joshi', capacity: 40 },
    ],
  },

  '/academic/calendar': {
    title: 'Academic Calendar',
    parent: 'Academic Management',
    subtitle: 'Schedule academic events, holidays, and milestones.',
    fields: [
      { name: 'eventName', label: 'Event Name', type: 'text', required: true },
      { name: 'eventType', label: 'Event Type', type: 'select', options: ['Exam', 'Holiday', 'Sports', 'Cultural', 'Workshop', 'PTM', 'Other'], required: true },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'description', label: 'Description', type: 'textarea', full: true },
    ],
    columns: [
      { key: 'eventName', label: 'Event' },
      { key: 'eventType', label: 'Type', badge: true },
      { key: 'date', label: 'Date' },
    ],
    seed: [
      { eventName: 'Annual Day', eventType: 'Cultural', date: '2026-08-12', description: 'Annual cultural celebration with student performances.' },
      { eventName: 'Mid-term Exams', eventType: 'Exam', date: '2026-09-20', description: 'Mid-term exams for all departments.' },
    ],
  },

  /* ============ EXAMINATION ============ */
  '/exam/scheduling': {
    title: 'Exam Scheduling',
    parent: 'Examination & Evaluation',
    subtitle: 'Plan exam dates, halls, and durations across subjects.',
    fields: [
      { name: 'examName', label: 'Exam Name', type: 'text', required: true },
      { name: 'subject', label: 'Subject', type: 'text', required: true },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'time', label: 'Time', type: 'text', placeholder: '09:00 AM' },
      { name: 'duration', label: 'Duration (mins)', type: 'number', required: true },
      { name: 'hall', label: 'Hall', type: 'text' },
      { name: 'maxMarks', label: 'Max Marks', type: 'number', required: true },
    ],
    columns: [
      { key: 'examName', label: 'Exam' },
      { key: 'subject', label: 'Subject' },
      { key: 'date', label: 'Date' },
      { key: 'time', label: 'Time' },
      { key: 'duration', label: 'Duration' },
      { key: 'hall', label: 'Hall' },
      { key: 'maxMarks', label: 'Max' },
    ],
    seed: [
      { examName: 'Mid-term', subject: 'Mathematics', date: '2026-05-10', time: '09:00 AM', duration: 180, hall: 'H-1', maxMarks: 100 },
    ],
  },

  '/exam/hall-ticket': {
    title: 'Hall Ticket Generation',
    parent: 'Examination & Evaluation',
    subtitle: 'Issue hall tickets with seat allocation for exams.',
    fields: [
      { name: 'rollNumber', label: 'Roll Number', type: 'text', required: true },
      { name: 'studentName', label: 'Student Name', type: 'text', required: true },
      { name: 'exam', label: 'Exam', type: 'text', required: true },
      { name: 'seatNumber', label: 'Seat Number', type: 'text', required: true },
      { name: 'hall', label: 'Hall', type: 'text', required: true },
    ],
    columns: [
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'studentName', label: 'Name' },
      { key: 'exam', label: 'Exam' },
      { key: 'seatNumber', label: 'Seat' },
      { key: 'hall', label: 'Hall' },
    ],
    seed: [
      { rollNumber: 'CS21043', studentName: 'Priya Mehta', exam: 'Mid-term', seatNumber: 'S-42', hall: 'H-1' },
    ],
  },

  '/exam/mode': {
    title: 'Online / Offline Exams',
    parent: 'Examination & Evaluation',
    subtitle: 'Configure exam modes and delivery instructions.',
    fields: [
      { name: 'examName', label: 'Exam Name', type: 'text', required: true },
      { name: 'mode', label: 'Mode', type: 'select', options: ['Online', 'Offline', 'Hybrid'], required: true },
      { name: 'subject', label: 'Subject', type: 'text', required: true },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'instructions', label: 'Instructions', type: 'textarea', full: true },
    ],
    columns: [
      { key: 'examName', label: 'Exam' },
      { key: 'mode', label: 'Mode', badge: true },
      { key: 'subject', label: 'Subject' },
      { key: 'date', label: 'Date' },
    ],
    seed: [
      { examName: 'Quiz 1', mode: 'Online', subject: 'Computer Networks', date: '2026-04-28', instructions: 'Use only browser, webcam must be on.' },
    ],
  },

  '/exam/marks': {
    title: 'Marks Entry & Grading System',
    parent: 'Examination & Evaluation',
    subtitle: 'Record marks and assign grades to students.',
    fields: [
      { name: 'rollNumber', label: 'Roll Number', type: 'text', required: true },
      { name: 'studentName', label: 'Student Name', type: 'text', required: true },
      { name: 'subject', label: 'Subject', type: 'text', required: true },
      { name: 'marks', label: 'Marks', type: 'number', required: true },
      { name: 'grade', label: 'Grade', type: 'select', options: ['A+', 'A', 'B+', 'B', 'C', 'D', 'F'], required: true },
    ],
    columns: [
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'studentName', label: 'Name' },
      { key: 'subject', label: 'Subject' },
      { key: 'marks', label: 'Marks' },
      { key: 'grade', label: 'Grade', badge: true },
    ],
    seed: [
      { rollNumber: 'CS21043', studentName: 'Priya Mehta', subject: 'DBMS', marks: 88, grade: 'A' },
    ],
  },

  '/exam/results': {
    title: 'Result Processing',
    parent: 'Examination & Evaluation',
    subtitle: 'Compile and publish exam results.',
    fields: [
      { name: 'rollNumber', label: 'Roll Number', type: 'text', required: true },
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'exam', label: 'Exam', type: 'text', required: true },
      { name: 'total', label: 'Total Marks', type: 'number', required: true },
      { name: 'percentage', label: 'Percentage (%)', type: 'number', required: true },
      { name: 'result', label: 'Result', type: 'select', options: ['Pass', 'Fail', 'Distinction'], required: true },
    ],
    columns: [
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'name', label: 'Name' },
      { key: 'exam', label: 'Exam' },
      { key: 'total', label: 'Total' },
      { key: 'percentage', label: '%' },
      { key: 'result', label: 'Result', badge: true },
    ],
    seed: [
      { rollNumber: 'CS21043', name: 'Priya Mehta', exam: 'Mid-term', total: 452, percentage: 90.4, result: 'Distinction' },
    ],
  },

  '/exam/report-cards': {
    title: 'Report Card Generation',
    parent: 'Examination & Evaluation',
    subtitle: 'Generate consolidated term-wise report cards.',
    fields: [
      { name: 'rollNumber', label: 'Roll Number', type: 'text', required: true },
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'class', label: 'Class', type: 'select', options: CLASSES, required: true },
      { name: 'term', label: 'Term', type: 'select', options: ['Term 1', 'Term 2', 'Final'], required: true },
      { name: 'overallGrade', label: 'Overall Grade', type: 'select', options: ['A+', 'A', 'B+', 'B', 'C', 'D', 'F'], required: true },
    ],
    columns: [
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'name', label: 'Name' },
      { key: 'class', label: 'Class' },
      { key: 'term', label: 'Term' },
      { key: 'overallGrade', label: 'Grade', badge: true },
    ],
    seed: [
      { rollNumber: 'CS21043', name: 'Priya Mehta', class: 'B.Tech III', term: 'Term 1', overallGrade: 'A' },
    ],
  },

  /* ============ FEE & FINANCE ============ */
  '/finance/fee-structure': {
    title: 'Fee Structure Setup',
    parent: 'Fee & Finance Management',
    subtitle: 'Define fee heads by class and frequency.',
    fields: [
      { name: 'class', label: 'Class / Course', type: 'select', options: CLASSES, required: true },
      { name: 'feeType', label: 'Fee Type', type: 'select', options: ['Tuition', 'Hostel', 'Transport', 'Lab', 'Library', 'Exam', 'Miscellaneous'], required: true },
      { name: 'amount', label: 'Amount (₹)', type: 'number', required: true },
      { name: 'frequency', label: 'Frequency', type: 'select', options: ['Monthly', 'Quarterly', 'Semester', 'Annual', 'One-time'], required: true },
      { name: 'dueDate', label: 'Due Date', type: 'date' },
    ],
    columns: [
      { key: 'class', label: 'Class' },
      { key: 'feeType', label: 'Fee Type' },
      { key: 'amount', label: 'Amount (₹)' },
      { key: 'frequency', label: 'Frequency', badge: true },
      { key: 'dueDate', label: 'Due' },
    ],
    seed: [
      { class: 'B.Tech III', feeType: 'Tuition', amount: 120000, frequency: 'Semester', dueDate: '2026-08-01' },
      { class: 'B.Tech III', feeType: 'Lab', amount: 15000, frequency: 'Semester', dueDate: '2026-08-01' },
    ],
  },

  '/finance/fee-payment': {
    title: 'Online Fee Payment',
    parent: 'Fee & Finance Management',
    subtitle: 'Record fee receipts from online and offline channels.',
    fields: [
      { name: 'rollNumber', label: 'Roll Number', type: 'text', required: true },
      { name: 'name', label: 'Student Name', type: 'text', required: true },
      { name: 'amount', label: 'Amount Paid (₹)', type: 'number', required: true },
      { name: 'paymentDate', label: 'Payment Date', type: 'date', required: true },
      { name: 'method', label: 'Method', type: 'select', options: ['UPI', 'Net Banking', 'Credit Card', 'Debit Card', 'Cash', 'Cheque'], required: true },
      { name: 'transactionId', label: 'Transaction ID', type: 'text' },
    ],
    columns: [
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'name', label: 'Name' },
      { key: 'amount', label: 'Amount' },
      { key: 'paymentDate', label: 'Date' },
      { key: 'method', label: 'Method', badge: true },
      { key: 'transactionId', label: 'Txn ID' },
    ],
    seed: [
      { rollNumber: 'CS21043', name: 'Priya Mehta', amount: 120000, paymentDate: '2026-04-05', method: 'UPI', transactionId: 'TXN8829132' },
    ],
  },

  '/finance/scholarship': {
    title: 'Scholarship Management',
    parent: 'Fee & Finance Management',
    subtitle: 'Award and track student scholarships.',
    fields: [
      { name: 'name', label: 'Student Name', type: 'text', required: true },
      { name: 'rollNumber', label: 'Roll Number', type: 'text', required: true },
      { name: 'scholarshipType', label: 'Scholarship Type', type: 'select', options: ['Merit', 'Need-based', 'Sports', 'Minority', 'Govt. Scheme'], required: true },
      { name: 'amount', label: 'Amount (₹)', type: 'number', required: true },
      { name: 'awardDate', label: 'Award Date', type: 'date', required: true },
    ],
    columns: [
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'name', label: 'Name' },
      { key: 'scholarshipType', label: 'Type', badge: true },
      { key: 'amount', label: 'Amount' },
      { key: 'awardDate', label: 'Date' },
    ],
    seed: [
      { name: 'Priya Mehta', rollNumber: 'CS21043', scholarshipType: 'Merit', amount: 25000, awardDate: '2026-01-20' },
    ],
  },

  '/finance/fine-dues': {
    title: 'Fine & Dues Tracking',
    parent: 'Fee & Finance Management',
    subtitle: 'Monitor outstanding dues and fines.',
    fields: [
      { name: 'rollNumber', label: 'Roll Number', type: 'text', required: true },
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'fineType', label: 'Fine Type', type: 'select', options: ['Late Fee', 'Library', 'Lab Damage', 'Discipline', 'Other'], required: true },
      { name: 'amount', label: 'Amount (₹)', type: 'number', required: true },
      { name: 'dueDate', label: 'Due Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: STATUS_PAID, required: true },
    ],
    columns: [
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'name', label: 'Name' },
      { key: 'fineType', label: 'Type' },
      { key: 'amount', label: 'Amount' },
      { key: 'dueDate', label: 'Due' },
      { key: 'status', label: 'Status', badge: true },
    ],
    seed: [
      { rollNumber: 'CS21043', name: 'Priya Mehta', fineType: 'Library', amount: 120, dueDate: '2026-04-30', status: 'Pending' },
    ],
  },

  '/finance/reports': {
    title: 'Financial Reports',
    parent: 'Fee & Finance Management',
    subtitle: 'Generate and archive financial summary reports.',
    fields: [
      { name: 'reportName', label: 'Report Name', type: 'text', required: true },
      { name: 'period', label: 'Period', type: 'text', placeholder: 'Q1 2026', required: true },
      { name: 'amount', label: 'Total Amount (₹)', type: 'number', required: true },
      { name: 'generatedOn', label: 'Generated On', type: 'date', required: true },
    ],
    columns: [
      { key: 'reportName', label: 'Report' },
      { key: 'period', label: 'Period' },
      { key: 'amount', label: 'Amount' },
      { key: 'generatedOn', label: 'Date' },
    ],
    seed: [
      { reportName: 'Fee Collection Summary', period: 'Q1 2026', amount: 12500000, generatedOn: '2026-04-02' },
    ],
  },

  /* ============ LIBRARY ============ */
  '/library/catalog': {
    title: 'Book Catalog Management',
    parent: 'Library Management',
    subtitle: 'Maintain the library book catalog.',
    fields: [
      { name: 'bookId', label: 'Book ID', type: 'text', required: true },
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'author', label: 'Author', type: 'text', required: true },
      { name: 'isbn', label: 'ISBN', type: 'text' },
      { name: 'category', label: 'Category', type: 'select', options: ['Fiction', 'Non-Fiction', 'Reference', 'Textbook', 'Journal', 'Magazine'] },
      { name: 'publisher', label: 'Publisher', type: 'text' },
      { name: 'copies', label: 'Copies', type: 'number', required: true },
    ],
    columns: [
      { key: 'bookId', label: 'Book ID' },
      { key: 'title', label: 'Title' },
      { key: 'author', label: 'Author' },
      { key: 'category', label: 'Category' },
      { key: 'publisher', label: 'Publisher' },
      { key: 'copies', label: 'Copies' },
    ],
    seed: [
      { bookId: 'B-0001', title: 'Introduction to Algorithms', author: 'Cormen et al.', isbn: '978-0262033848', category: 'Textbook', publisher: 'MIT Press', copies: 6 },
      { bookId: 'B-0002', title: 'Clean Code', author: 'Robert C. Martin', isbn: '978-0132350884', category: 'Textbook', publisher: 'Prentice Hall', copies: 4 },
    ],
  },

  '/library/issue-return': {
    title: 'Book Issue / Return',
    parent: 'Library Management',
    subtitle: 'Track book check-ins and check-outs.',
    fields: [
      { name: 'bookId', label: 'Book ID', type: 'text', required: true },
      { name: 'memberId', label: 'Member ID', type: 'text', required: true },
      { name: 'issueDate', label: 'Issue Date', type: 'date', required: true },
      { name: 'dueDate', label: 'Due Date', type: 'date', required: true },
      { name: 'returnDate', label: 'Return Date', type: 'date' },
    ],
    columns: [
      { key: 'bookId', label: 'Book' },
      { key: 'memberId', label: 'Member' },
      { key: 'issueDate', label: 'Issued' },
      { key: 'dueDate', label: 'Due' },
      { key: 'returnDate', label: 'Returned' },
    ],
    seed: [
      { bookId: 'B-0001', memberId: 'CS21043', issueDate: '2026-04-10', dueDate: '2026-04-24', returnDate: '' },
    ],
  },

  '/library/fine': {
    title: 'Library Fine Calculation',
    parent: 'Library Management',
    subtitle: 'Compute late return fines.',
    fields: [
      { name: 'memberId', label: 'Member ID', type: 'text', required: true },
      { name: 'bookId', label: 'Book ID', type: 'text', required: true },
      { name: 'daysOverdue', label: 'Days Overdue', type: 'number', required: true },
      { name: 'fineAmount', label: 'Fine (₹)', type: 'number', required: true },
    ],
    columns: [
      { key: 'memberId', label: 'Member' },
      { key: 'bookId', label: 'Book' },
      { key: 'daysOverdue', label: 'Days Late' },
      { key: 'fineAmount', label: 'Fine (₹)' },
    ],
    seed: [
      { memberId: 'CS21043', bookId: 'B-0015', daysOverdue: 3, fineAmount: 30 },
    ],
  },

  '/library/digital': {
    title: 'Digital Library Integration',
    parent: 'Library Management',
    subtitle: 'Manage digital resources and e-journals.',
    fields: [
      { name: 'title', label: 'Resource Title', type: 'text', required: true },
      { name: 'type', label: 'Type', type: 'select', options: ['E-Book', 'Journal', 'Video', 'Article', 'Database'], required: true },
      { name: 'url', label: 'URL', type: 'text', required: true },
      { name: 'subject', label: 'Subject', type: 'text' },
    ],
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'type', label: 'Type', badge: true },
      { key: 'subject', label: 'Subject' },
      { key: 'url', label: 'Link' },
    ],
    seed: [
      { title: 'IEEE Xplore', type: 'Database', url: 'https://ieeexplore.ieee.org', subject: 'Engineering' },
    ],
  },

  /* ============ TRANSPORT ============ */
  '/transport/routes': {
    title: 'Route Planning',
    parent: 'Transport Management',
    subtitle: 'Define bus routes, stops, and schedules.',
    fields: [
      { name: 'routeName', label: 'Route Name', type: 'text', required: true },
      { name: 'stops', label: 'Stops', type: 'textarea', full: true, placeholder: 'Comma-separated list of stops' },
      { name: 'distance', label: 'Distance (km)', type: 'number' },
      { name: 'departureTime', label: 'Departure Time', type: 'text', placeholder: '07:30 AM' },
      { name: 'returnTime', label: 'Return Time', type: 'text', placeholder: '04:30 PM' },
    ],
    columns: [
      { key: 'routeName', label: 'Route' },
      { key: 'distance', label: 'Distance' },
      { key: 'departureTime', label: 'Departs' },
      { key: 'returnTime', label: 'Returns' },
    ],
    seed: [
      { routeName: 'Route A - Sector 5', stops: 'Sector 5, Sector 7, Campus Gate', distance: 12, departureTime: '07:30 AM', returnTime: '04:30 PM' },
    ],
  },

  '/transport/vehicles': {
    title: 'Vehicle Tracking',
    parent: 'Transport Management',
    subtitle: 'Monitor vehicle status and locations.',
    fields: [
      { name: 'vehicleNo', label: 'Vehicle No.', type: 'text', required: true },
      { name: 'route', label: 'Route', type: 'text', required: true },
      { name: 'driver', label: 'Driver', type: 'text', required: true },
      { name: 'status', label: 'Current Status', type: 'select', options: ['On Route', 'At Campus', 'Idle', 'Under Maintenance'], required: true },
      { name: 'lastLocation', label: 'Last Known Location', type: 'text' },
    ],
    columns: [
      { key: 'vehicleNo', label: 'Vehicle' },
      { key: 'route', label: 'Route' },
      { key: 'driver', label: 'Driver' },
      { key: 'status', label: 'Status', badge: true },
      { key: 'lastLocation', label: 'Location' },
    ],
    seed: [
      { vehicleNo: 'DL-8C-1234', route: 'Route A - Sector 5', driver: 'Ramesh Kumar', status: 'On Route', lastLocation: 'Sector 7 crossing' },
    ],
  },

  '/transport/drivers': {
    title: 'Driver Management',
    parent: 'Transport Management',
    subtitle: 'Maintain driver records and vehicle assignments.',
    fields: [
      { name: 'name', label: 'Driver Name', type: 'text', required: true },
      { name: 'licenseNo', label: 'License No.', type: 'text', required: true },
      { name: 'contact', label: 'Contact', type: 'tel', required: true },
      { name: 'vehicleAssigned', label: 'Vehicle Assigned', type: 'text' },
      { name: 'joiningDate', label: 'Joining Date', type: 'date' },
    ],
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'licenseNo', label: 'License' },
      { key: 'contact', label: 'Contact' },
      { key: 'vehicleAssigned', label: 'Vehicle' },
      { key: 'joiningDate', label: 'Joined' },
    ],
    seed: [
      { name: 'Ramesh Kumar', licenseNo: 'DL-0420100012345', contact: '+91 98101 12345', vehicleAssigned: 'DL-8C-1234', joiningDate: '2020-06-15' },
    ],
  },

  '/transport/fees': {
    title: 'Transport Fee Collection',
    parent: 'Transport Management',
    subtitle: 'Track transport fee payments by student.',
    fields: [
      { name: 'rollNumber', label: 'Roll Number', type: 'text', required: true },
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'route', label: 'Route', type: 'text', required: true },
      { name: 'amount', label: 'Amount (₹)', type: 'number', required: true },
      { name: 'month', label: 'Month', type: 'text', placeholder: 'April 2026', required: true },
      { name: 'status', label: 'Status', type: 'select', options: STATUS_PAID, required: true },
    ],
    columns: [
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'name', label: 'Name' },
      { key: 'route', label: 'Route' },
      { key: 'amount', label: 'Amount' },
      { key: 'month', label: 'Month' },
      { key: 'status', label: 'Status', badge: true },
    ],
    seed: [
      { rollNumber: 'CS21043', name: 'Priya Mehta', route: 'Route A', amount: 2500, month: 'April 2026', status: 'Paid' },
    ],
  },

  /* ============ HOSTEL ============ */
  '/hostel/rooms': {
    title: 'Room Allocation',
    parent: 'Hostel Management',
    subtitle: 'Allocate hostel rooms to students.',
    fields: [
      { name: 'rollNumber', label: 'Student Roll', type: 'text', required: true },
      { name: 'name', label: 'Student Name', type: 'text', required: true },
      { name: 'block', label: 'Block', type: 'select', options: ['Block A', 'Block B', 'Block C', 'Block D'], required: true },
      { name: 'roomNo', label: 'Room No.', type: 'text', required: true },
      { name: 'bed', label: 'Bed', type: 'text', required: true },
      { name: 'allocationDate', label: 'Allocation Date', type: 'date', required: true },
    ],
    columns: [
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'name', label: 'Student' },
      { key: 'block', label: 'Block' },
      { key: 'roomNo', label: 'Room' },
      { key: 'bed', label: 'Bed' },
      { key: 'allocationDate', label: 'Allocated' },
    ],
    seed: [
      { rollNumber: 'CS21043', name: 'Priya Mehta', block: 'Block B', roomNo: 'B-214', bed: '1', allocationDate: '2025-08-01' },
    ],
  },

  '/hostel/visitors': {
    title: 'Visitor Management',
    parent: 'Hostel Management',
    subtitle: 'Log hostel visitor entries and exits.',
    fields: [
      { name: 'visitorName', label: 'Visitor Name', type: 'text', required: true },
      { name: 'relation', label: 'Relation', type: 'text', required: true },
      { name: 'student', label: 'Student Name', type: 'text', required: true },
      { name: 'entryTime', label: 'Entry Time', type: 'text', placeholder: 'DD-MM-YYYY HH:MM', required: true },
      { name: 'exitTime', label: 'Exit Time', type: 'text', placeholder: 'DD-MM-YYYY HH:MM' },
      { name: 'idProof', label: 'ID Proof', type: 'text' },
    ],
    columns: [
      { key: 'visitorName', label: 'Visitor' },
      { key: 'relation', label: 'Relation' },
      { key: 'student', label: 'Student' },
      { key: 'entryTime', label: 'Entry' },
      { key: 'exitTime', label: 'Exit' },
      { key: 'idProof', label: 'ID' },
    ],
    seed: [
      { visitorName: 'Rahul Mehta', relation: 'Father', student: 'Priya Mehta', entryTime: '20-04-2026 10:30', exitTime: '20-04-2026 12:00', idProof: 'Aadhaar' },
    ],
  },

  '/hostel/mess': {
    title: 'Mess Management',
    parent: 'Hostel Management',
    subtitle: 'Plan meals and track daily attendance.',
    fields: [
      { name: 'meal', label: 'Meal', type: 'select', options: ['Breakfast', 'Lunch', 'Snacks', 'Dinner'], required: true },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'menu', label: 'Menu', type: 'textarea', full: true, required: true },
      { name: 'studentsServed', label: 'Students Served', type: 'number' },
    ],
    columns: [
      { key: 'date', label: 'Date' },
      { key: 'meal', label: 'Meal' },
      { key: 'menu', label: 'Menu' },
      { key: 'studentsServed', label: 'Served' },
    ],
    seed: [
      { meal: 'Lunch', date: '2026-04-23', menu: 'Dal, Rice, Roti, Mixed Veg, Curd, Salad', studentsServed: 312 },
    ],
  },

  '/hostel/fees': {
    title: 'Hostel Fee Collection',
    parent: 'Hostel Management',
    subtitle: 'Track hostel fee payments.',
    fields: [
      { name: 'rollNumber', label: 'Roll Number', type: 'text', required: true },
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'block', label: 'Block', type: 'select', options: ['Block A', 'Block B', 'Block C', 'Block D'], required: true },
      { name: 'amount', label: 'Amount (₹)', type: 'number', required: true },
      { name: 'month', label: 'Month', type: 'text', required: true },
      { name: 'status', label: 'Status', type: 'select', options: STATUS_PAID, required: true },
    ],
    columns: [
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'name', label: 'Name' },
      { key: 'block', label: 'Block' },
      { key: 'amount', label: 'Amount' },
      { key: 'month', label: 'Month' },
      { key: 'status', label: 'Status', badge: true },
    ],
    seed: [
      { rollNumber: 'CS21043', name: 'Priya Mehta', block: 'Block B', amount: 15000, month: 'April 2026', status: 'Paid' },
    ],
  },

  /* ============ LMS ============ */
  '/lms/materials': {
    title: 'Course Material Upload',
    parent: 'Online Learning / LMS',
    subtitle: 'Share learning materials with students.',
    fields: [
      { name: 'course', label: 'Course', type: 'text', required: true },
      { name: 'topic', label: 'Topic', type: 'text', required: true },
      { name: 'fileName', label: 'File Name', type: 'text', required: true },
      { name: 'uploadedBy', label: 'Uploaded By', type: 'text', required: true },
      { name: 'date', label: 'Upload Date', type: 'date', required: true },
    ],
    columns: [
      { key: 'course', label: 'Course' },
      { key: 'topic', label: 'Topic' },
      { key: 'fileName', label: 'File' },
      { key: 'uploadedBy', label: 'By' },
      { key: 'date', label: 'Date' },
    ],
    seed: [
      { course: 'DBMS', topic: 'Normalization', fileName: 'normalization-notes.pdf', uploadedBy: 'Dr. Sunil Kapoor', date: '2026-04-15' },
    ],
  },

  '/lms/videos': {
    title: 'Video Lectures',
    parent: 'Online Learning / LMS',
    subtitle: 'Organize recorded video lectures.',
    fields: [
      { name: 'course', label: 'Course', type: 'text', required: true },
      { name: 'topic', label: 'Topic', type: 'text', required: true },
      { name: 'duration', label: 'Duration (mins)', type: 'number', required: true },
      { name: 'instructor', label: 'Instructor', type: 'text', required: true },
      { name: 'url', label: 'Video URL', type: 'text' },
    ],
    columns: [
      { key: 'course', label: 'Course' },
      { key: 'topic', label: 'Topic' },
      { key: 'duration', label: 'Duration' },
      { key: 'instructor', label: 'Instructor' },
    ],
    seed: [
      { course: 'Operating Systems', topic: 'Process Scheduling', duration: 42, instructor: 'Dr. Sunil Kapoor', url: 'https://example.com/v1' },
    ],
  },

  '/lms/assignments': {
    title: 'Assignment Submission',
    parent: 'Online Learning / LMS',
    subtitle: 'Track assignment submissions.',
    fields: [
      { name: 'rollNumber', label: 'Roll No.', type: 'text', required: true },
      { name: 'name', label: 'Student Name', type: 'text', required: true },
      { name: 'course', label: 'Course', type: 'text', required: true },
      { name: 'assignment', label: 'Assignment', type: 'text', required: true },
      { name: 'submittedOn', label: 'Submitted On', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Submitted', 'Late', 'Missing', 'Graded'], required: true },
    ],
    columns: [
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'name', label: 'Name' },
      { key: 'course', label: 'Course' },
      { key: 'assignment', label: 'Assignment' },
      { key: 'submittedOn', label: 'Submitted' },
      { key: 'status', label: 'Status', badge: true },
    ],
    seed: [
      { rollNumber: 'CS21043', name: 'Priya Mehta', course: 'DBMS', assignment: 'ER Diagram', submittedOn: '2026-04-18', status: 'Submitted' },
    ],
  },

  '/lms/tests': {
    title: 'Online Tests',
    parent: 'Online Learning / LMS',
    subtitle: 'Schedule and configure online assessments.',
    fields: [
      { name: 'testName', label: 'Test Name', type: 'text', required: true },
      { name: 'course', label: 'Course', type: 'text', required: true },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'duration', label: 'Duration (mins)', type: 'number', required: true },
      { name: 'maxMarks', label: 'Max Marks', type: 'number', required: true },
    ],
    columns: [
      { key: 'testName', label: 'Test' },
      { key: 'course', label: 'Course' },
      { key: 'date', label: 'Date' },
      { key: 'duration', label: 'Duration' },
      { key: 'maxMarks', label: 'Max' },
    ],
    seed: [
      { testName: 'Weekly Quiz 4', course: 'DBMS', date: '2026-04-25', duration: 30, maxMarks: 20 },
    ],
  },

  '/lms/forums': {
    title: 'Discussion Forums',
    parent: 'Online Learning / LMS',
    subtitle: 'Facilitate topic-based class discussions.',
    fields: [
      { name: 'topic', label: 'Topic', type: 'text', required: true },
      { name: 'postedBy', label: 'Posted By', type: 'text', required: true },
      { name: 'category', label: 'Category', type: 'select', options: ['General', 'Academic', 'Projects', 'Events'] },
      { name: 'replies', label: 'Replies', type: 'number' },
      { name: 'lastActive', label: 'Last Active', type: 'date' },
    ],
    columns: [
      { key: 'topic', label: 'Topic' },
      { key: 'postedBy', label: 'By' },
      { key: 'category', label: 'Category', badge: true },
      { key: 'replies', label: 'Replies' },
      { key: 'lastActive', label: 'Last Active' },
    ],
    seed: [
      { topic: 'Query on Normal Forms', postedBy: 'Priya Mehta', category: 'Academic', replies: 8, lastActive: '2026-04-22' },
    ],
  },

  /* ============ COMMUNICATION ============ */
  '/comms/notifications': {
    title: 'SMS / Email Notifications',
    parent: 'Communication Module',
    subtitle: 'Send and track outbound notifications.',
    fields: [
      { name: 'recipientType', label: 'Recipient Type', type: 'select', options: ['All Students', 'All Staff', 'Parents', 'Class', 'Individual'], required: true },
      { name: 'subject', label: 'Subject', type: 'text', required: true },
      { name: 'message', label: 'Message', type: 'textarea', full: true, required: true },
      { name: 'sentDate', label: 'Sent Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Sent', 'Scheduled', 'Failed'], required: true },
    ],
    columns: [
      { key: 'subject', label: 'Subject' },
      { key: 'recipientType', label: 'To' },
      { key: 'sentDate', label: 'Date' },
      { key: 'status', label: 'Status', badge: true },
    ],
    seed: [
      { recipientType: 'Parents', subject: 'PTM Reminder', message: 'Parent-Teacher meeting scheduled for Saturday.', sentDate: '2026-04-20', status: 'Sent' },
    ],
  },

  '/comms/parent-portal': {
    title: 'Parent Portal',
    parent: 'Communication Module',
    subtitle: 'Manage parent user accounts.',
    fields: [
      { name: 'parentName', label: 'Parent Name', type: 'text', required: true },
      { name: 'student', label: 'Student Name', type: 'text', required: true },
      { name: 'phone', label: 'Phone', type: 'tel', required: true },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'lastLogin', label: 'Last Login', type: 'date' },
    ],
    columns: [
      { key: 'parentName', label: 'Parent' },
      { key: 'student', label: 'Student' },
      { key: 'phone', label: 'Phone' },
      { key: 'email', label: 'Email' },
      { key: 'lastLogin', label: 'Last Login' },
    ],
    seed: [
      { parentName: 'Rahul Mehta', student: 'Priya Mehta', phone: '+91 98888 11111', email: 'rahul.m@gmail.com', lastLogin: '2026-04-22' },
    ],
  },

  '/comms/student-portal': {
    title: 'Student Portal',
    parent: 'Communication Module',
    subtitle: 'Monitor student portal activity.',
    fields: [
      { name: 'name', label: 'Student Name', type: 'text', required: true },
      { name: 'rollNumber', label: 'Roll Number', type: 'text', required: true },
      { name: 'lastLogin', label: 'Last Login', type: 'date' },
      { name: 'status', label: 'Status', type: 'select', options: STATUS_ACTIVE, required: true },
    ],
    columns: [
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'name', label: 'Name' },
      { key: 'lastLogin', label: 'Last Login' },
      { key: 'status', label: 'Status', badge: true },
    ],
    seed: [
      { name: 'Priya Mehta', rollNumber: 'CS21043', lastLogin: '2026-04-23', status: 'Active' },
    ],
  },

  '/comms/staff-portal': {
    title: 'Staff Portal',
    parent: 'Communication Module',
    subtitle: 'Monitor staff portal activity.',
    fields: [
      { name: 'name', label: 'Staff Name', type: 'text', required: true },
      { name: 'employeeId', label: 'Employee ID', type: 'text', required: true },
      { name: 'role', label: 'Role', type: 'text', required: true },
      { name: 'lastLogin', label: 'Last Login', type: 'date' },
    ],
    columns: [
      { key: 'employeeId', label: 'Emp ID' },
      { key: 'name', label: 'Name' },
      { key: 'role', label: 'Role' },
      { key: 'lastLogin', label: 'Last Login' },
    ],
    seed: [
      { name: 'Dr. Sunil Kapoor', employeeId: 'FAC-0012', role: 'Professor', lastLogin: '2026-04-23' },
    ],
  },

  '/comms/circulars': {
    title: 'Circulars & Announcements',
    parent: 'Communication Module',
    subtitle: 'Publish institutional circulars.',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'category', label: 'Category', type: 'select', options: ['Academic', 'Administrative', 'Event', 'Exam', 'General'], required: true },
      { name: 'issuedOn', label: 'Issued On', type: 'date', required: true },
      { name: 'issuedBy', label: 'Issued By', type: 'text', required: true },
      { name: 'audience', label: 'Audience', type: 'text', placeholder: 'e.g. All students' },
      { name: 'content', label: 'Content', type: 'textarea', full: true },
    ],
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'category', label: 'Category', badge: true },
      { key: 'issuedOn', label: 'Issued' },
      { key: 'issuedBy', label: 'By' },
      { key: 'audience', label: 'Audience' },
    ],
    seed: [
      { title: 'Revised Holiday List 2026-27', category: 'Administrative', issuedOn: '2026-04-10', issuedBy: 'Principal', audience: 'All staff & students', content: 'The revised holiday list for the academic year 2026-27 is attached.' },
    ],
  },

  /* ============ REPORTS ============ */
  '/reports/academic': {
    title: 'Academic Reports',
    parent: 'Reports & Analytics',
    subtitle: 'Compile class and subject academic reports.',
    fields: [
      { name: 'reportName', label: 'Report Name', type: 'text', required: true },
      { name: 'class', label: 'Class', type: 'select', options: CLASSES, required: true },
      { name: 'period', label: 'Period', type: 'text', required: true },
      { name: 'generatedOn', label: 'Generated On', type: 'date', required: true },
    ],
    columns: [
      { key: 'reportName', label: 'Report' },
      { key: 'class', label: 'Class' },
      { key: 'period', label: 'Period' },
      { key: 'generatedOn', label: 'Date' },
    ],
    seed: [
      { reportName: 'Class-wise Pass %', class: 'Class 12', period: 'Term 1', generatedOn: '2026-04-12' },
    ],
  },

  '/reports/attendance': {
    title: 'Attendance Reports',
    parent: 'Reports & Analytics',
    subtitle: 'Summarize attendance by class or period.',
    fields: [
      { name: 'reportType', label: 'Report Type', type: 'select', options: ['Daily', 'Weekly', 'Monthly', 'Term'], required: true },
      { name: 'class', label: 'Class', type: 'select', options: CLASSES, required: true },
      { name: 'period', label: 'Period', type: 'text', required: true },
      { name: 'percentage', label: 'Avg. Attendance %', type: 'number', required: true },
    ],
    columns: [
      { key: 'reportType', label: 'Type' },
      { key: 'class', label: 'Class' },
      { key: 'period', label: 'Period' },
      { key: 'percentage', label: 'Avg %' },
    ],
    seed: [
      { reportType: 'Monthly', class: 'B.Tech III', period: 'March 2026', percentage: 87.4 },
    ],
  },

  '/reports/financial': {
    title: 'Financial Analytics',
    parent: 'Reports & Analytics',
    subtitle: 'Analyze revenue, collections, and dues.',
    fields: [
      { name: 'reportName', label: 'Report Name', type: 'text', required: true },
      { name: 'period', label: 'Period', type: 'text', required: true },
      { name: 'totalAmount', label: 'Total (₹)', type: 'number', required: true },
      { name: 'generatedOn', label: 'Generated On', type: 'date', required: true },
    ],
    columns: [
      { key: 'reportName', label: 'Report' },
      { key: 'period', label: 'Period' },
      { key: 'totalAmount', label: 'Total' },
      { key: 'generatedOn', label: 'Date' },
    ],
    seed: [
      { reportName: 'Quarterly Collection', period: 'Q1 2026', totalAmount: 12500000, generatedOn: '2026-04-02' },
    ],
  },

  '/reports/performance': {
    title: 'Performance Analytics',
    parent: 'Reports & Analytics',
    subtitle: 'Evaluate student and class performance trends.',
    fields: [
      { name: 'subject', label: 'Student / Class', type: 'text', required: true },
      { name: 'metric', label: 'Metric', type: 'text', required: true },
      { name: 'value', label: 'Value', type: 'number', required: true },
      { name: 'trend', label: 'Trend', type: 'select', options: ['Improving', 'Stable', 'Declining'] },
    ],
    columns: [
      { key: 'subject', label: 'Subject' },
      { key: 'metric', label: 'Metric' },
      { key: 'value', label: 'Value' },
      { key: 'trend', label: 'Trend', badge: true },
    ],
    seed: [
      { subject: 'Class 10-A', metric: 'Avg. Marks', value: 78, trend: 'Improving' },
    ],
  },

  '/reports/naac': {
    title: 'NAAC / NBA Reporting',
    parent: 'Reports & Analytics',
    subtitle: 'Track accreditation data and submissions.',
    fields: [
      { name: 'reportType', label: 'Report Type', type: 'select', options: ['NAAC SSR', 'NBA SAR', 'AISHE', 'UGC'], required: true },
      { name: 'year', label: 'Year', type: 'number', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Draft', 'Submitted', 'Accepted', 'Revision Required'], required: true },
      { name: 'submittedOn', label: 'Submitted On', type: 'date' },
    ],
    columns: [
      { key: 'reportType', label: 'Type', badge: true },
      { key: 'year', label: 'Year' },
      { key: 'status', label: 'Status', badge: true },
      { key: 'submittedOn', label: 'Submitted' },
    ],
    seed: [
      { reportType: 'NAAC SSR', year: 2026, status: 'Draft', submittedOn: '' },
    ],
  },

  /* ============ ADMINISTRATION ============ */
  '/admin/rbac': {
    title: 'Role-Based Access Control',
    parent: 'Administration & Security',
    subtitle: 'Define roles and permission matrices.',
    fields: [
      { name: 'roleName', label: 'Role Name', type: 'text', required: true },
      { name: 'permissions', label: 'Permissions', type: 'textarea', full: true, placeholder: 'Comma-separated list' },
      { name: 'userCount', label: 'Users', type: 'number' },
      { name: 'updatedOn', label: 'Last Updated', type: 'date', required: true },
    ],
    columns: [
      { key: 'roleName', label: 'Role' },
      { key: 'permissions', label: 'Permissions' },
      { key: 'userCount', label: 'Users' },
      { key: 'updatedOn', label: 'Updated' },
    ],
    seed: [
      { roleName: 'Administrator', permissions: 'All modules: read, write, delete', userCount: 3, updatedOn: '2026-04-01' },
      { roleName: 'Teacher', permissions: 'Students: read; Marks: write; Attendance: write', userCount: 42, updatedOn: '2026-04-01' },
    ],
  },

  '/admin/users': {
    title: 'User Management',
    parent: 'Administration & Security',
    subtitle: 'Manage system user accounts.',
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'username', label: 'Username', type: 'text', required: true },
      { name: 'role', label: 'Role', type: 'select', options: ['Administrator', 'Principal', 'Teacher', 'Clerk', 'Librarian', 'Student', 'Parent'], required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'status', label: 'Status', type: 'select', options: STATUS_ACTIVE, required: true },
      { name: 'lastLogin', label: 'Last Login', type: 'date' },
    ],
    columns: [
      { key: 'username', label: 'Username' },
      { key: 'name', label: 'Name' },
      { key: 'role', label: 'Role' },
      { key: 'email', label: 'Email' },
      { key: 'status', label: 'Status', badge: true },
      { key: 'lastLogin', label: 'Last Login' },
    ],
    seed: [
      { name: 'Admin Sharma', username: 'admin', role: 'Administrator', email: 'admin@edu.in', status: 'Active', lastLogin: '2026-04-23' },
    ],
  },

  '/admin/backup': {
    title: 'Data Backup & Recovery',
    parent: 'Administration & Security',
    subtitle: 'Maintain backups and recovery points.',
    fields: [
      { name: 'backupName', label: 'Backup Name', type: 'text', required: true },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'size', label: 'Size (MB)', type: 'number' },
      { name: 'type', label: 'Type', type: 'select', options: ['Full', 'Incremental', 'Differential'], required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Completed', 'In Progress', 'Failed'], required: true },
    ],
    columns: [
      { key: 'backupName', label: 'Backup' },
      { key: 'date', label: 'Date' },
      { key: 'size', label: 'Size (MB)' },
      { key: 'type', label: 'Type' },
      { key: 'status', label: 'Status', badge: true },
    ],
    seed: [
      { backupName: 'nightly-2026-04-22', date: '2026-04-22', size: 2480, type: 'Full', status: 'Completed' },
    ],
  },

  '/admin/audit': {
    title: 'Audit Logs',
    parent: 'Administration & Security',
    subtitle: 'Review system activity logs.',
    fields: [
      { name: 'user', label: 'User', type: 'text', required: true },
      { name: 'action', label: 'Action', type: 'text', required: true },
      { name: 'module', label: 'Module', type: 'text', required: true },
      { name: 'timestamp', label: 'Timestamp', type: 'text', required: true },
      { name: 'ip', label: 'IP Address', type: 'text' },
    ],
    columns: [
      { key: 'timestamp', label: 'Timestamp' },
      { key: 'user', label: 'User' },
      { key: 'action', label: 'Action' },
      { key: 'module', label: 'Module' },
      { key: 'ip', label: 'IP' },
    ],
    seed: [
      { user: 'admin', action: 'Login', module: 'Auth', timestamp: '2026-04-23 09:12:44', ip: '10.0.0.14' },
      { user: 'admin', action: 'Updated fee structure', module: 'Finance', timestamp: '2026-04-23 09:18:02', ip: '10.0.0.14' },
    ],
  },

  /* ============ ADVANCED ============ */
  '/advanced/ai-analytics': {
    title: 'AI-Based Performance Analytics',
    parent: 'Advanced Modules',
    subtitle: 'AI-driven insights and predictions.',
    fields: [
      { name: 'student', label: 'Student / Class', type: 'text', required: true },
      { name: 'metric', label: 'Metric', type: 'text', required: true },
      { name: 'prediction', label: 'Prediction', type: 'text', required: true },
      { name: 'confidence', label: 'Confidence (%)', type: 'number', required: true },
    ],
    columns: [
      { key: 'student', label: 'Subject' },
      { key: 'metric', label: 'Metric' },
      { key: 'prediction', label: 'Prediction' },
      { key: 'confidence', label: 'Confidence' },
    ],
    seed: [
      { student: 'Priya Mehta (CS21043)', metric: 'Final Semester Grade', prediction: 'A', confidence: 82 },
    ],
  },

  '/advanced/erp': {
    title: 'ERP Integration',
    parent: 'Advanced Modules',
    subtitle: 'Manage integrations with external systems.',
    fields: [
      { name: 'system', label: 'System', type: 'text', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Connected', 'Disconnected', 'Error'], required: true },
      { name: 'lastSync', label: 'Last Sync', type: 'date' },
      { name: 'notes', label: 'Notes', type: 'textarea', full: true },
    ],
    columns: [
      { key: 'system', label: 'System' },
      { key: 'status', label: 'Status', badge: true },
      { key: 'lastSync', label: 'Last Sync' },
    ],
    seed: [
      { system: 'Tally ERP', status: 'Connected', lastSync: '2026-04-23', notes: 'Accounting data synced nightly.' },
    ],
  },

  '/advanced/placements': {
    title: 'Placement Management',
    parent: 'Advanced Modules',
    subtitle: 'Track student placements and offers.',
    fields: [
      { name: 'student', label: 'Student Name', type: 'text', required: true },
      { name: 'rollNumber', label: 'Roll Number', type: 'text', required: true },
      { name: 'company', label: 'Company', type: 'text', required: true },
      { name: 'package', label: 'Package (LPA)', type: 'number', required: true },
      { name: 'role', label: 'Role', type: 'text', required: true },
      { name: 'placedOn', label: 'Placed On', type: 'date', required: true },
    ],
    columns: [
      { key: 'student', label: 'Student' },
      { key: 'rollNumber', label: 'Roll No.' },
      { key: 'company', label: 'Company' },
      { key: 'package', label: 'LPA' },
      { key: 'role', label: 'Role' },
      { key: 'placedOn', label: 'Placed' },
    ],
    seed: [
      { student: 'Arjun Singh', rollNumber: 'ME20112', company: 'Tata Motors', package: 12, role: 'Design Engineer', placedOn: '2026-02-14' },
    ],
  },

  '/advanced/research': {
    title: 'Research & Publication Tracking',
    parent: 'Advanced Modules',
    subtitle: 'Track faculty publications and citations.',
    fields: [
      { name: 'author', label: 'Author', type: 'text', required: true },
      { name: 'title', label: 'Publication Title', type: 'text', required: true },
      { name: 'journal', label: 'Journal / Conference', type: 'text', required: true },
      { name: 'year', label: 'Year', type: 'number', required: true },
      { name: 'citations', label: 'Citations', type: 'number' },
    ],
    columns: [
      { key: 'author', label: 'Author' },
      { key: 'title', label: 'Title' },
      { key: 'journal', label: 'Venue' },
      { key: 'year', label: 'Year' },
      { key: 'citations', label: 'Citations' },
    ],
    seed: [
      { author: 'Dr. Sunil Kapoor', title: 'Efficient Indexing for Distributed Databases', journal: 'ACM SIGMOD', year: 2024, citations: 47 },
    ],
  },

  '/advanced/accreditation': {
    title: 'Accreditation Management',
    parent: 'Advanced Modules',
    subtitle: 'Monitor accreditation statuses and renewals.',
    fields: [
      { name: 'accreditation', label: 'Accreditation', type: 'text', required: true },
      { name: 'body', label: 'Accrediting Body', type: 'text', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Expired', 'Pending Review'], required: true },
      { name: 'validUntil', label: 'Valid Until', type: 'date', required: true },
    ],
    columns: [
      { key: 'accreditation', label: 'Accreditation' },
      { key: 'body', label: 'Body' },
      { key: 'status', label: 'Status', badge: true },
      { key: 'validUntil', label: 'Valid Until' },
    ],
    seed: [
      { accreditation: 'NAAC A++', body: 'NAAC', status: 'Active', validUntil: '2028-06-30' },
    ],
  },
};

export default modulesConfig;
