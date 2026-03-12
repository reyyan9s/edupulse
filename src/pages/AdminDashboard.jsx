import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { adminMetrics, students as initialStudents, riskDistribution, marksVsAttendance, careerPlans } from '../data/mockData';
import { performanceTrend } from '../services/dataCollector';
import { PieChart, Pie, Cell, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, AlertTriangle, TrendingUp, Award, Send, Compass, X, Eye, Pencil, Save, ChevronRight, Search, Plus, UserPlus } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color, subtitle }) => (
  <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/[0.05] transition-all">
    <div className="flex items-start justify-between mb-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
    <p className="text-3xl font-heading italic mb-1">{value}</p>
    <p className="text-sm text-white/50">{title}</p>
    {subtitle && <p className="text-xs text-white/30 mt-1">{subtitle}</p>}
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0a0e1a] border border-white/10 rounded-xl px-4 py-3 shadow-xl">
        {label && <p className="text-xs text-white/50 mb-1">{label}</p>}
        {payload.map((p, i) => (
          <p key={i} className="text-sm text-white/80">{`${p.name}: ${p.value}`}</p>
        ))}
      </div>
    );
  }
  return null;
};

const getRiskBadge = (score) => {
  if (score >= 90) return 'bg-red-500/15 text-red-400 border-red-500/20';
  if (score >= 75) return 'bg-amber-500/15 text-amber-400 border-amber-500/20';
  if (score >= 60) return 'bg-yellow-500/15 text-yellow-400 border-yellow-500/20';
  return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20';
};

export default function AdminDashboard() {
  const [studentsData, setStudentsData] = useState([...initialStudents]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [panelMode, setPanelMode] = useState('view'); // 'view' | 'edit' | 'career'
  const [careerPlan, setCareerPlan] = useState(null);
  const [alertSent, setAlertSent] = useState({});
  const [editForm, setEditForm] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRisk, setFilterRisk] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [addForm, setAddForm] = useState({
    name: '', email: '', department: '', year: 1,
    attendance: '', avgMarks: '', assignmentScore: '',
  });

  // Auto-calculate risk score from academic data
  const calculateRisk = (attendance, avgMarks, assignmentScore) => {
    const att = parseInt(attendance) || 0;
    const marks = parseInt(avgMarks) || 0;
    const assign = parseInt(assignmentScore) || 0;
    // Weighted: attendance 30%, marks 40%, assignment 30%
    const score = Math.round(100 - (att * 0.3 + marks * 0.4 + assign * 0.3));
    const clamped = Math.max(0, Math.min(100, score));
    let level = 'Low';
    if (clamped >= 90) level = 'Critical';
    else if (clamped >= 70) level = 'High';
    else if (clamped >= 40) level = 'Medium';
    return { riskScore: clamped, riskLevel: level };
  };

  const handleAddStudent = () => {
    if (!addForm.name || !addForm.email || !addForm.department) return;
    const { riskScore, riskLevel } = calculateRisk(addForm.attendance, addForm.avgMarks, addForm.assignmentScore);
    const newStudent = {
      id: Date.now(), // Temporary ID — Firebase will generate real one
      name: addForm.name,
      email: addForm.email,
      department: addForm.department,
      year: parseInt(addForm.year) || 1,
      attendance: parseInt(addForm.attendance) || 0,
      avgMarks: parseInt(addForm.avgMarks) || 0,
      assignmentScore: parseInt(addForm.assignmentScore) || 0,
      riskScore,
      riskLevel,
    };
    setStudentsData(prev => [newStudent, ...prev]);
    setAddForm({ name: '', email: '', department: '', year: 1, attendance: '', avgMarks: '', assignmentScore: '' });
    setShowAddModal(false);
  };

  // Filtered students
  const filteredStudents = studentsData.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterRisk === 'all' || (filterRisk === 'at-risk' && s.riskScore >= 70) || (filterRisk === 'medium' && s.riskScore >= 40 && s.riskScore < 70) || (filterRisk === 'safe' && s.riskScore < 40);
    return matchesSearch && matchesFilter;
  });

  const openProfile = (student) => {
    setSelectedStudent(student);
    setPanelMode('view');
    setCareerPlan(null);
  };

  const startEditing = (student) => {
    setSelectedStudent(student);
    setPanelMode('edit');
    setEditForm({ attendance: student.attendance, avgMarks: student.avgMarks, assignmentScore: student.assignmentScore });
  };

  const saveEdits = () => {
    if (!selectedStudent) return;
    setStudentsData(prev => prev.map(s => s.id === selectedStudent.id ? { ...s, ...editForm } : s));
    setSelectedStudent(prev => ({ ...prev, ...editForm }));
    setPanelMode('view');
  };

  const generateCareerPlan = (student) => {
    setSelectedStudent(student);
    setPanelMode('career');
    const plan = careerPlans[Math.floor(Math.random() * careerPlans.length)];
    setCareerPlan({ ...plan, student });
  };

  const sendParentAlert = (studentId) => {
    setAlertSent(prev => ({ ...prev, [studentId]: true }));
    setTimeout(() => setAlertSent(prev => ({ ...prev, [studentId]: false })), 3000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Analytics Cards */}
        <div id="dashboard-overview" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 scroll-mt-24">
          <StatCard title="Total Students" value={adminMetrics.totalStudents} icon={Users} color="bg-blue-500/15 text-blue-400" />
          <StatCard title="At Risk Students" value={adminMetrics.atRisk} icon={AlertTriangle} color="bg-red-500/15 text-red-400" subtitle="Needs attention" />
          <StatCard title="Medium Performers" value={adminMetrics.medium} icon={TrendingUp} color="bg-amber-500/15 text-amber-400" />
          <StatCard title="Top Performers" value={adminMetrics.top} icon={Award} color="bg-emerald-500/15 text-emerald-400" />
        </div>

        {/* Charts Row */}
        <div id="analytics-section" className="grid grid-cols-1 lg:grid-cols-3 gap-6 scroll-mt-24">
          {/* Pie Chart */}
          <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-heading italic mb-6">Risk Distribution</h3>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={riskDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={95} paddingAngle={3} dataKey="value">
                  {riskDistribution.map((entry, i) => <Cell key={i} fill={entry.fill} opacity={0.85} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-3 mt-4 justify-center">
              {riskDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.fill }} />
                  <span className="text-[10px] text-white/50">{item.name} ({item.value})</span>
                </div>
              ))}
            </div>
          </div>

          {/* Scatter Chart */}
          <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-heading italic mb-6">Marks vs Attendance</h3>
            <ResponsiveContainer width="100%" height={280}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="attendance" name="Attendance %" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11 }} />
                <YAxis dataKey="marks" name="Avg Marks" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Scatter data={marksVsAttendance} fill="#3b82f6" opacity={0.7} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          {/* Performance Trend Line Chart */}
          <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-heading italic mb-6">Performance Trend</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={performanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11 }} />
                <YAxis stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="avgMarks" name="Avg Marks" stroke="#818cf8" strokeWidth={2} dot={{ fill: '#818cf8', r: 3 }} />
                <Line type="monotone" dataKey="attendance" name="Attendance" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Student Management Table */}
        <div id="students-section" className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden scroll-mt-24">
          <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-heading italic">Student Management</h3>
              <p className="text-sm text-white/40 mt-1">All students with academic records and risk analysis</p>
            </div>
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search students..."
                  className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 w-48"
                />
              </div>
              {/* Filter */}
              <select
                value={filterRisk}
                onChange={(e) => setFilterRisk(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white/70 focus:outline-none focus:border-blue-500/50 appearance-none cursor-pointer"
              >
                <option value="all" className="bg-[#0a0e1a]">All Students</option>
                <option value="at-risk" className="bg-[#0a0e1a]">At Risk</option>
                <option value="medium" className="bg-[#0a0e1a]">Medium</option>
                <option value="safe" className="bg-[#0a0e1a]">Safe</option>
              </select>
              {/* Add Student Button */}
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-blue-500/15 text-blue-400 border border-blue-500/20 rounded-xl text-sm font-medium hover:bg-blue-500/25 transition-all"
              >
                <Plus className="w-4 h-4" /> Add Student
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white/40 text-left">Student</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white/40 text-left">Department</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white/40 text-left">Attendance</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white/40 text-left">Avg Marks</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white/40 text-left">Risk Level</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white/40 text-left">Score</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white/40 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold shrink-0">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{student.name}</p>
                          <p className="text-xs text-white/40">Year {student.year}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-white/60">{student.department}</td>
                    <td className="px-6 py-4">
                      <span className={`text-sm ${student.attendance < 65 ? 'text-red-400' : student.attendance < 75 ? 'text-amber-400' : 'text-emerald-400'}`}>{student.attendance}%</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-sm ${student.avgMarks < 45 ? 'text-red-400' : student.avgMarks < 60 ? 'text-amber-400' : 'text-emerald-400'}`}>{student.avgMarks}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase border ${getRiskBadge(student.riskScore)}`}>
                        {student.riskLevel}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border ${getRiskBadge(student.riskScore)}`}>{student.riskScore}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => openProfile(student)} className="p-2 rounded-lg text-white/40 hover:text-blue-400 hover:bg-blue-500/10 transition-all" title="View Profile">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => startEditing(student)} className="p-2 rounded-lg text-white/40 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all" title="Edit Data">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => sendParentAlert(student.id)} className={`p-2 rounded-lg transition-all ${alertSent[student.id] ? 'text-emerald-400 bg-emerald-500/10' : 'text-white/40 hover:text-amber-400 hover:bg-amber-500/10'}`} title="Alert Parent">
                          <Send className="w-4 h-4" />
                        </button>
                        <button onClick={() => generateCareerPlan(student)} className="p-2 rounded-lg text-white/40 hover:text-indigo-400 hover:bg-indigo-500/10 transition-all" title="Career Plan">
                          <Compass className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ─── Side Panel ──────────────────────────────────────────── */}
      {selectedStudent && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setSelectedStudent(null)} />
          <div className="fixed inset-y-0 right-0 w-full sm:w-[500px] z-50 bg-[#0a0e1a] border-l border-white/10 shadow-2xl overflow-y-auto">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-lg font-heading italic">
                {panelMode === 'career' ? 'AI Career Plan' : panelMode === 'edit' ? 'Edit Academic Data' : 'Student Profile'}
              </h3>
              <button onClick={() => setSelectedStudent(null)} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* Student Info (always shown) */}
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xl font-heading italic shrink-0">
                    {selectedStudent.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-lg font-heading italic">{selectedStudent.name}</p>
                    <p className="text-xs text-white/40">{selectedStudent.department} — Year {selectedStudent.year}</p>
                    <p className="text-xs text-white/30 mt-0.5">{selectedStudent.email}</p>
                  </div>
                </div>
              </div>

              {/* VIEW MODE */}
              {panelMode === 'view' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 text-center">
                      <p className="text-2xl font-heading italic">{selectedStudent.attendance}%</p>
                      <p className="text-[10px] uppercase tracking-wider text-white/40 mt-1">Attendance</p>
                    </div>
                    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 text-center">
                      <p className="text-2xl font-heading italic">{selectedStudent.avgMarks}</p>
                      <p className="text-[10px] uppercase tracking-wider text-white/40 mt-1">Avg Marks</p>
                    </div>
                    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 text-center">
                      <p className="text-2xl font-heading italic">{selectedStudent.assignmentScore}%</p>
                      <p className="text-[10px] uppercase tracking-wider text-white/40 mt-1">Assignments</p>
                    </div>
                    <div className={`border rounded-xl p-4 text-center ${getRiskBadge(selectedStudent.riskScore).replace('text-', 'border-').split(' ')[2]} bg-white/[0.03]`}>
                      <p className="text-2xl font-heading italic">{selectedStudent.riskScore}</p>
                      <p className="text-[10px] uppercase tracking-wider text-white/40 mt-1">Risk Score</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => startEditing(selectedStudent)} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-500/15 text-blue-400 border border-blue-500/20 rounded-xl text-sm font-medium hover:bg-blue-500/25 transition-all">
                      <Pencil className="w-4 h-4" /> Edit Data
                    </button>
                    <button onClick={() => generateCareerPlan(selectedStudent)} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 rounded-xl text-sm font-medium hover:bg-indigo-500/25 transition-all">
                      <Compass className="w-4 h-4" /> Career Plan
                    </button>
                  </div>
                </>
              )}

              {/* EDIT MODE */}
              {panelMode === 'edit' && (
                <>
                  <div className="space-y-4">
                    {[
                      { label: 'Attendance (%)', key: 'attendance' },
                      { label: 'Average Marks', key: 'avgMarks' },
                      { label: 'Assignment Score (%)', key: 'assignmentScore' },
                    ].map(field => (
                      <div key={field.key}>
                        <label className="text-xs uppercase tracking-[0.15em] text-white/50 mb-2 block">{field.label}</label>
                        <input
                          type="number"
                          value={editForm[field.key] || ''}
                          onChange={(e) => setEditForm(prev => ({ ...prev, [field.key]: parseInt(e.target.value) || 0 }))}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.07] transition-all"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setPanelMode('view')} className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-medium hover:bg-white/10 transition-all">Cancel</button>
                    <button onClick={saveEdits} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 rounded-xl text-sm font-medium hover:bg-emerald-500/25 transition-all">
                      <Save className="w-4 h-4" /> Save Changes
                    </button>
                  </div>
                </>
              )}

              {/* CAREER PLAN MODE */}
              {panelMode === 'career' && careerPlan && (
                <>
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5">
                    <p className="text-xs uppercase tracking-[0.15em] text-blue-400 mb-2">Recommended Career Path</p>
                    <p className="text-xl font-heading italic">{careerPlan.path}</p>
                  </div>
                  <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5">
                    <p className="text-xs uppercase tracking-[0.15em] text-white/40 mb-2">Why It Fits</p>
                    <p className="text-sm text-white/70 leading-relaxed">{careerPlan.reason}</p>
                  </div>
                  <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5">
                    <p className="text-xs uppercase tracking-[0.15em] text-white/40 mb-3">Skills to Develop</p>
                    <div className="flex flex-wrap gap-2">
                      {careerPlan.skills.map((skill, i) => (
                        <span key={i} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-white/70">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5">
                    <p className="text-xs uppercase tracking-[0.15em] text-white/40 mb-2">Suggested Roadmap</p>
                    <div className="space-y-3">
                      {careerPlan.roadmap.split(' → ').map((step, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-blue-500/15 border border-blue-500/20 flex items-center justify-center shrink-0 mt-0.5">
                            <span className="text-[10px] text-blue-400 font-bold">{i + 1}</span>
                          </div>
                          <p className="text-sm text-white/70">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </>
      )}

      {/* ─── Add Student Modal ─────────────────────────────────────── */}
      {showAddModal && (
        <>
          <div className="fixed inset-0 z-40 bg-black/50" onClick={() => setShowAddModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <div className="bg-[#0a0e1a] border border-white/10 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center">
                    <UserPlus className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading italic">Add New Student</h3>
                    <p className="text-xs text-white/40">Enter student academic data</p>
                  </div>
                </div>
                <button onClick={() => setShowAddModal(false)} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              {/* Form */}
              <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-[0.15em] text-white/50 mb-2 block">Full Name *</label>
                    <input
                      type="text" value={addForm.name}
                      onChange={(e) => setAddForm(p => ({...p, name: e.target.value}))}
                      placeholder="Student name"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.07] transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.15em] text-white/50 mb-2 block">Email *</label>
                    <input
                      type="email" value={addForm.email}
                      onChange={(e) => setAddForm(p => ({...p, email: e.target.value}))}
                      placeholder="student@univ.edu"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.07] transition-all"
                    />
                  </div>
                </div>
                {/* Department & Year */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-[0.15em] text-white/50 mb-2 block">Department *</label>
                    <select
                      value={addForm.department}
                      onChange={(e) => setAddForm(p => ({...p, department: e.target.value}))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/70 focus:outline-none focus:border-blue-500/50 appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#0a0e1a]">Select department</option>
                      <option value="Computer Science" className="bg-[#0a0e1a]">Computer Science</option>
                      <option value="Data Science" className="bg-[#0a0e1a]">Data Science</option>
                      <option value="Information Technology" className="bg-[#0a0e1a]">Information Technology</option>
                      <option value="Electronics" className="bg-[#0a0e1a]">Electronics</option>
                      <option value="Mechanical" className="bg-[#0a0e1a]">Mechanical</option>
                      <option value="Civil" className="bg-[#0a0e1a]">Civil</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.15em] text-white/50 mb-2 block">Year</label>
                    <select
                      value={addForm.year}
                      onChange={(e) => setAddForm(p => ({...p, year: e.target.value}))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/70 focus:outline-none focus:border-blue-500/50 appearance-none cursor-pointer"
                    >
                      {[1,2,3,4].map(y => <option key={y} value={y} className="bg-[#0a0e1a]">Year {y}</option>)}
                    </select>
                  </div>
                </div>
                {/* Academic Data */}
                <div>
                  <label className="text-xs uppercase tracking-[0.15em] text-white/40 mb-3 block">Academic Performance</label>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-white/30 mb-1.5 block">Attendance %</label>
                      <input
                        type="number" min="0" max="100" value={addForm.attendance}
                        onChange={(e) => setAddForm(p => ({...p, attendance: e.target.value}))}
                        placeholder="75"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-white/30 mb-1.5 block">Avg Marks</label>
                      <input
                        type="number" min="0" max="100" value={addForm.avgMarks}
                        onChange={(e) => setAddForm(p => ({...p, avgMarks: e.target.value}))}
                        placeholder="60"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-white/30 mb-1.5 block">Assignments %</label>
                      <input
                        type="number" min="0" max="100" value={addForm.assignmentScore}
                        onChange={(e) => setAddForm(p => ({...p, assignmentScore: e.target.value}))}
                        placeholder="65"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 transition-all"
                      />
                    </div>
                  </div>
                </div>
                {/* Risk Preview */}
                {(addForm.attendance || addForm.avgMarks || addForm.assignmentScore) && (
                  <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4">
                    <p className="text-[10px] uppercase tracking-wider text-white/40 mb-2">Auto-calculated Risk</p>
                    <div className="flex items-center gap-4">
                      {(() => {
                        const { riskScore, riskLevel } = calculateRisk(addForm.attendance, addForm.avgMarks, addForm.assignmentScore);
                        return (
                          <>
                            <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase border ${getRiskBadge(riskScore)}`}>{riskLevel}</span>
                            <span className={`text-lg font-heading italic ${riskScore >= 70 ? 'text-red-400' : riskScore >= 40 ? 'text-amber-400' : 'text-emerald-400'}`}>{riskScore}</span>
                          </>
                        );
                      })()}
                    </div>
                  </div>
                )}
              </div>
              {/* Footer */}
              <div className="p-6 border-t border-white/10 flex gap-3">
                <button onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-medium hover:bg-white/10 transition-all">
                  Cancel
                </button>
                <button
                  onClick={handleAddStudent}
                  disabled={!addForm.name || !addForm.email || !addForm.department}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-500/15 text-blue-400 border border-blue-500/20 rounded-xl text-sm font-medium hover:bg-blue-500/25 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <UserPlus className="w-4 h-4" /> Add Student
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
