import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { students, marksTrend, attendanceTrend, careerPlans } from '../data/mockData';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BookOpen, Calendar, ClipboardCheck, AlertTriangle, Compass, Sparkles, Target, Lightbulb, Map } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const StatCard = ({ title, value, icon: Icon, color, suffix = '' }) => (
  <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/[0.05] transition-all">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}>
      <Icon className="w-6 h-6" />
    </div>
    <p className="text-3xl font-heading italic mb-1">{value}{suffix}</p>
    <p className="text-sm text-white/50">{title}</p>
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0a0e1a] border border-white/10 rounded-xl px-4 py-3 shadow-xl">
        <p className="text-xs text-white/50 mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-sm text-white/80">{`${p.name}: ${p.value}`}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function StudentDashboard() {
  const { profile } = useAuth();
  const [showCareerPlan, setShowCareerPlan] = useState(false);
  const [generatedPlans, setGeneratedPlans] = useState(null);

  // Get student data (mock: use first student or match by name)
  const studentData = students.find(s => s.name === profile?.name) || students[0];

  const generateCareerPlan = () => {
    setShowCareerPlan(true);
    setGeneratedPlans(careerPlans);
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'Critical': return 'text-red-400 bg-red-500/15 border-red-500/20';
      case 'High': return 'text-amber-400 bg-amber-500/15 border-amber-500/20';
      case 'Medium': return 'text-yellow-400 bg-yellow-500/15 border-yellow-500/20';
      default: return 'text-emerald-400 bg-emerald-500/15 border-emerald-500/20';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome */}
        <div>
          <h2 className="text-2xl font-heading italic mb-1">Welcome back, <span className="text-blue-400">{profile?.name || 'Student'}</span></h2>
          <p className="text-sm text-white/40">Here's your academic performance overview</p>
        </div>

        {/* Performance Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Attendance" value={studentData.attendance} suffix="%" icon={Calendar} color="bg-blue-500/15 text-blue-400" />
          <StatCard title="Average Marks" value={studentData.avgMarks} icon={BookOpen} color="bg-indigo-500/15 text-indigo-400" />
          <StatCard title="Assignment Score" value={studentData.assignmentScore} suffix="%" icon={ClipboardCheck} color="bg-emerald-500/15 text-emerald-400" />
          <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/[0.05] transition-all">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-amber-500/15 text-amber-400">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2 mb-1">
              <p className="text-3xl font-heading italic">{studentData.riskScore}</p>
              <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase border ${getRiskColor(studentData.riskLevel)}`}>
                {studentData.riskLevel}
              </span>
            </div>
            <p className="text-sm text-white/50">Risk Score</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Marks Trend */}
          <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-heading italic mb-6">Marks Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={marksTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 12 }} />
                <YAxis stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="marks" name="Marks" stroke="#818cf8" strokeWidth={2.5} dot={{ fill: '#818cf8', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Attendance Trend */}
          <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-heading italic mb-6">Attendance Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={attendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 12 }} />
                <YAxis stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="attendance" name="Attendance" stroke="#3b82f6" fill="rgba(59,130,246,0.1)" strokeWidth={2.5} dot={{ fill: '#3b82f6', r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Career Roadmap */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-heading italic mb-1">AI Career Roadmap</h3>
              <p className="text-sm text-white/40">Get personalized career recommendations powered by AI</p>
            </div>
            {!showCareerPlan && (
              <button
                onClick={generateCareerPlan}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl text-sm font-semibold hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg shadow-blue-500/20"
              >
                <Sparkles className="w-4 h-4" /> Generate Career Plan
              </button>
            )}
          </div>

          {showCareerPlan && generatedPlans && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {generatedPlans.map((plan, i) => (
                <div key={i} className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:bg-white/[0.05] transition-all">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                    i === 0 ? 'bg-blue-500/15 text-blue-400' : i === 1 ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'
                  }`}>
                    {i === 0 ? <Target className="w-5 h-5" /> : i === 1 ? <Compass className="w-5 h-5" /> : <Lightbulb className="w-5 h-5" />}
                  </div>

                  <h4 className="text-lg font-heading italic mb-2">{plan.path}</h4>
                  <p className="text-xs text-white/50 leading-relaxed mb-4">{plan.reason}</p>

                  <div className="mb-4">
                    <p className="text-[10px] uppercase tracking-wider text-white/30 mb-2">Skills to Develop</p>
                    <div className="flex flex-wrap gap-1.5">
                      {plan.skills.slice(0, 3).map((s, j) => (
                        <span key={j} className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] text-white/60">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/30 mb-2">Roadmap</p>
                    <p className="text-xs text-white/40 leading-relaxed">{plan.roadmap}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
