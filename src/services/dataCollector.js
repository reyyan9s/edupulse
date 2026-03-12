// ─── Data Collector Service ─────────────────────────────────────
// Placeholder data service layer for future Firebase / LMS integration.
// Currently returns mock data. Replace internals with real API calls later.

import { students, adminMetrics, riskDistribution, marksVsAttendance, marksTrend, attendanceTrend, careerPlans } from '../data/mockData';

// ─── Student Data ───────────────────────────────────────────────

export async function getStudentAcademicData(studentId) {
  // TODO: Replace with Firebase Firestore query
  const student = students.find(s => s.id === studentId) || students[0];
  return { ...student };
}

export async function getAllStudents() {
  // TODO: Replace with Firebase Firestore query
  return [...students];
}

export async function updateStudentRecord(studentId, updates) {
  // TODO: Replace with Firebase Firestore update
  const idx = students.findIndex(s => s.id === studentId);
  if (idx !== -1) {
    Object.assign(students[idx], updates);
    return { success: true, student: students[idx] };
  }
  return { success: false, error: 'Student not found' };
}

// ─── Attendance Data ────────────────────────────────────────────

export async function getAttendanceData(studentId) {
  // TODO: Replace with LMS integration
  return [...attendanceTrend];
}

// ─── Marks Data ─────────────────────────────────────────────────

export async function getMarksData(studentId) {
  // TODO: Replace with LMS integration
  return [...marksTrend];
}

// ─── Analytics ──────────────────────────────────────────────────

export async function getAdminAnalytics() {
  // TODO: Replace with aggregated Firebase Firestore query
  return { ...adminMetrics };
}

export async function getRiskDistribution() {
  return [...riskDistribution];
}

export async function getMarksVsAttendance() {
  return [...marksVsAttendance];
}

// ─── Career Plans ───────────────────────────────────────────────

export async function generateCareerRecommendation(studentData) {
  // TODO: Replace with AI/ML API call
  const plan = careerPlans[Math.floor(Math.random() * careerPlans.length)];
  return { ...plan };
}

// ─── Student Lookup (for Parent linking) ────────────────────────

export async function findStudentByNameOrEmail(name, email) {
  // TODO: Replace with Firebase Firestore query
  const found = students.find(
    s => s.name.toLowerCase() === name.toLowerCase() || s.email.toLowerCase() === email.toLowerCase()
  );
  return found || null;
}

// ─── Performance Trend (Monthly aggregated) ─────────────────────

export const performanceTrend = [
  { month: 'Aug', avgMarks: 68, attendance: 88 },
  { month: 'Sep', avgMarks: 65, attendance: 82 },
  { month: 'Oct', avgMarks: 61, attendance: 75 },
  { month: 'Nov', avgMarks: 56, attendance: 70 },
  { month: 'Dec', avgMarks: 50, attendance: 65 },
  { month: 'Jan', avgMarks: 47, attendance: 62 },
];
