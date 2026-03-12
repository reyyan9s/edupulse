// ─── Admin Analytics ────────────────────────────────────────────
export const adminMetrics = {
  totalStudents: 500,
  atRisk: 38,
  medium: 220,
  top: 242,
};

// ─── Student Records ────────────────────────────────────────────
export const students = [
  { id: 1, name: 'Aarav Mehta', department: 'Computer Science', year: 3, attendance: 62, avgMarks: 41, assignmentScore: 55, riskScore: 87, riskLevel: 'High', email: 'aarav@univ.edu' },
  { id: 2, name: 'Priya Sharma', department: 'Data Science', year: 2, attendance: 58, avgMarks: 38, assignmentScore: 42, riskScore: 91, riskLevel: 'High', email: 'priya@univ.edu' },
  { id: 3, name: 'Rohan Gupta', department: 'Mechanical', year: 4, attendance: 70, avgMarks: 52, assignmentScore: 60, riskScore: 72, riskLevel: 'High', email: 'rohan@univ.edu' },
  { id: 4, name: 'Sneha Patil', department: 'Electronics', year: 2, attendance: 65, avgMarks: 45, assignmentScore: 50, riskScore: 78, riskLevel: 'High', email: 'sneha@univ.edu' },
  { id: 5, name: 'Vikram Singh', department: 'Computer Science', year: 3, attendance: 55, avgMarks: 35, assignmentScore: 38, riskScore: 93, riskLevel: 'Critical', email: 'vikram@univ.edu' },
  { id: 6, name: 'Ananya Reddy', department: 'Information Technology', year: 1, attendance: 68, avgMarks: 48, assignmentScore: 58, riskScore: 74, riskLevel: 'High', email: 'ananya@univ.edu' },
  { id: 7, name: 'Kabir Joshi', department: 'Civil', year: 3, attendance: 72, avgMarks: 55, assignmentScore: 62, riskScore: 65, riskLevel: 'Medium', email: 'kabir@univ.edu' },
  { id: 8, name: 'Diya Nair', department: 'Computer Science', year: 2, attendance: 60, avgMarks: 40, assignmentScore: 45, riskScore: 85, riskLevel: 'High', email: 'diya@univ.edu' },
];

// ─── Risk Distribution (Pie Chart) ─────────────────────────────
export const riskDistribution = [
  { name: 'Low Risk', value: 242, fill: '#22c55e' },
  { name: 'Medium Risk', value: 220, fill: '#f59e0b' },
  { name: 'High Risk', value: 30, fill: '#ef4444' },
  { name: 'Critical', value: 8, fill: '#dc2626' },
];

// ─── Marks vs Attendance (Scatter) ──────────────────────────────
export const marksVsAttendance = [
  { attendance: 95, marks: 88 }, { attendance: 88, marks: 82 }, { attendance: 76, marks: 70 },
  { attendance: 62, marks: 41 }, { attendance: 58, marks: 38 }, { attendance: 70, marks: 52 },
  { attendance: 91, marks: 85 }, { attendance: 82, marks: 75 }, { attendance: 55, marks: 35 },
  { attendance: 73, marks: 60 }, { attendance: 85, marks: 78 }, { attendance: 68, marks: 48 },
  { attendance: 90, marks: 83 }, { attendance: 65, marks: 45 }, { attendance: 78, marks: 68 },
  { attendance: 42, marks: 28 }, { attendance: 50, marks: 32 }, { attendance: 97, marks: 92 },
  { attendance: 60, marks: 40 }, { attendance: 72, marks: 55 },
];

// ─── Student Performance Trends ─────────────────────────────────
export const marksTrend = [
  { month: 'Aug', marks: 72 }, { month: 'Sep', marks: 68 }, { month: 'Oct', marks: 60 },
  { month: 'Nov', marks: 52 }, { month: 'Dec', marks: 45 }, { month: 'Jan', marks: 41 },
];

export const attendanceTrend = [
  { month: 'Aug', attendance: 88 }, { month: 'Sep', attendance: 82 }, { month: 'Oct', attendance: 75 },
  { month: 'Nov', attendance: 70 }, { month: 'Dec', attendance: 65 }, { month: 'Jan', attendance: 62 },
];

// ─── Career Plan Templates ─────────────────────────────────────
export const careerPlans = [
  {
    path: 'Full-Stack Developer',
    reason: 'Strong analytical skills and improving problem-solving ability indicate potential in software development.',
    skills: ['React.js', 'Node.js', 'PostgreSQL', 'System Design', 'APIs'],
    roadmap: 'Start with frontend frameworks → Build 3 projects → Learn backend → Deploy a full-stack app → Apply for internships',
  },
  {
    path: 'Data Analyst',
    reason: 'Aptitude for pattern recognition and statistics aligns well with data-driven career paths.',
    skills: ['Python', 'SQL', 'Tableau', 'Statistics', 'Excel'],
    roadmap: 'Complete Python basics → Learn SQL queries → Analyze real datasets → Build dashboards → Earn certification',
  },
  {
    path: 'UX Designer',
    reason: 'Creative thinking combined with empathy indicates strong potential in user experience design.',
    skills: ['Figma', 'Wireframing', 'User Research', 'Prototyping', 'Design Systems'],
    roadmap: 'Learn design principles → Master Figma → Conduct user research → Build portfolio → Freelance or intern',
  },
];

// ─── Admin Email Whitelist (admin_emails table) ─────────────────
export const adminEmails = [
  { id: 'ae-001', email: 'admin1@edu.com', institution: 'National Institute of Technology', created_at: '2026-01-01' },
  { id: 'ae-002', email: 'admin2@edu.com', institution: 'National Institute of Technology', created_at: '2026-01-01' },
  { id: 'ae-003', email: 'admin3@edu.com', institution: 'National Institute of Technology', created_at: '2026-01-01' },
  { id: 'ae-004', email: 'admin4@edu.com', institution: 'National Institute of Technology', created_at: '2026-01-01' },
  { id: 'ae-005', email: 'demo@edupulse.ai', institution: 'EduPulse Demo', created_at: '2026-01-01' },
  { id: 'ae-006', email: 'admin@edupulse.ai', institution: 'EduPulse Demo', created_at: '2026-01-01' },
  { id: 'ae-007', email: 'teacher@college.edu', institution: 'City College', created_at: '2026-01-01' },
  { id: 'ae-008', email: 'scm@college.edu', institution: 'City College', created_at: '2026-01-01' },
  { id: 'ae-009', email: 'principal@college.edu', institution: 'City College', created_at: '2026-01-01' },
];

// ─── Mock Users for Demo ────────────────────────────────────────
export const mockUsers = {
  admin: { id: 'mock-admin-001', email: 'admin1@edu.com', name: 'Dr. Rajeev Kumar', role: 'admin', institution: 'National Institute of Technology' },
  student: { id: 'mock-student-001', email: 'student@edupulse.ai', name: 'Aarav Mehta', role: 'student', institution: 'National Institute of Technology' },
  parent: { id: 'mock-parent-001', email: 'parent@edupulse.ai', name: 'Sunil Mehta', role: 'parent', institution: 'National Institute of Technology' },
};

