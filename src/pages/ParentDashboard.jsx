import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { students } from '../data/mockData';
import { findStudentByNameOrEmail } from '../services/dataCollector';
import { useAuth } from '../context/AuthContext';
import { User, GraduationCap, Calendar, BookOpen, AlertTriangle, Bell, Shield, ArrowRight, Search, Link2, XCircle } from 'lucide-react';

export default function ParentDashboard() {
  const { profile } = useAuth();
  const [linkedChild, setLinkedChild] = useState(null);
  const [linkForm, setLinkForm] = useState({ name: '', email: '' });
  const [linkError, setLinkError] = useState('');
  const [isLinking, setIsLinking] = useState(false);

  // Check localStorage for previously linked child
  useEffect(() => {
    const saved = localStorage.getItem(`linked_child_${profile?.id}`);
    if (saved) {
      try {
        setLinkedChild(JSON.parse(saved));
      } catch {
        localStorage.removeItem(`linked_child_${profile?.id}`);
      }
    }
  }, [profile?.id]);

  const handleLinkStudent = async (e) => {
    e.preventDefault();
    setLinkError('');
    setIsLinking(true);

    if (!linkForm.name.trim() && !linkForm.email.trim()) {
      setLinkError('Please enter either the student name or email.');
      setIsLinking(false);
      return;
    }

    const found = await findStudentByNameOrEmail(linkForm.name.trim(), linkForm.email.trim());

    if (found) {
      setLinkedChild(found);
      localStorage.setItem(`linked_child_${profile?.id}`, JSON.stringify(found));
    } else {
      setLinkError('Student record not found. Please verify the student information.');
    }
    setIsLinking(false);
  };

  const unlinkChild = () => {
    setLinkedChild(null);
    localStorage.removeItem(`linked_child_${profile?.id}`);
    setLinkForm({ name: '', email: '' });
  };

  // ─── Student Linking Screen ─────────────────────────────────
  if (!linkedChild) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="max-w-lg w-full">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/15 flex items-center justify-center mx-auto mb-4">
                <Link2 className="w-8 h-8 text-blue-400" />
              </div>
              <h2 className="text-2xl font-heading italic mb-2">Link Your Child's Account</h2>
              <p className="text-sm text-white/40">Enter your child's information to connect their academic data to your dashboard.</p>
            </div>

            <form onSubmit={handleLinkStudent} className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-8 space-y-5">
              <div>
                <label className="text-xs uppercase tracking-[0.15em] text-white/50 mb-2 block">Student Name</label>
                <input
                  type="text"
                  value={linkForm.name}
                  onChange={(e) => setLinkForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g. Aarav Mehta"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 transition-all"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.15em] text-white/50 mb-2 block">Student Email or ID</label>
                <input
                  type="text"
                  value={linkForm.email}
                  onChange={(e) => setLinkForm(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="e.g. aarav@univ.edu"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 transition-all"
                />
              </div>

              {linkError && (
                <div className="bg-red-500/[0.07] border border-red-500/20 rounded-xl p-4 flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-red-300">{linkError}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isLinking}
                className="w-full bg-white text-black font-semibold rounded-xl px-6 py-3.5 text-sm hover:bg-white/90 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLinking ? (
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <><Search className="w-4 h-4" /> Find & Link Student</>
                )}
              </button>
            </form>

            <p className="text-xs text-white/30 text-center mt-4">
              The student must already be registered in the system. Contact your institution if you need assistance.
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // ─── Linked Child Dashboard ─────────────────────────────────
  const child = linkedChild;
  const isAtRisk = child.riskScore >= 70;

  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-4xl">
        {/* Welcome */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-heading italic mb-1">Welcome, <span className="text-blue-400">{profile?.name || 'Parent'}</span></h2>
            <p className="text-sm text-white/40">Monitor your child's academic progress and well-being</p>
          </div>
          <button onClick={unlinkChild} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white/50 hover:bg-white/10 transition-all">
            Unlink Child
          </button>
        </div>

        {/* Child Overview Card */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-2xl font-heading italic shrink-0">
              {child.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-heading italic mb-1">{child.name}</h3>
              <div className="flex flex-wrap items-center gap-4 text-sm text-white/50">
                <span className="flex items-center gap-1.5"><GraduationCap className="w-4 h-4" /> {child.department}</span>
                <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> Year {child.year}</span>
              </div>
            </div>
            {isAtRisk && (
              <div className="px-3 py-1.5 bg-red-500/15 border border-red-500/20 rounded-xl flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-red-400" />
                <span className="text-xs font-semibold text-red-400">At Risk</span>
              </div>
            )}
          </div>
        </div>

        {/* Academic Performance */}
        <div>
          <h3 className="text-lg font-heading italic mb-4">Academic Performance</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Attendance */}
            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6" />
              </div>
              <p className="text-3xl font-heading italic mb-1">{child.attendance}<span className="text-lg text-white/40">%</span></p>
              <p className="text-sm text-white/50">Attendance</p>
              <div className="mt-3 h-2 bg-white/5 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${child.attendance >= 75 ? 'bg-blue-500' : 'bg-red-500'}`} style={{ width: `${child.attendance}%` }} />
              </div>
            </div>

            {/* Average Marks */}
            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <p className="text-3xl font-heading italic mb-1">{child.avgMarks}<span className="text-lg text-white/40">/100</span></p>
              <p className="text-sm text-white/50">Average Marks</p>
              <div className="mt-3 h-2 bg-white/5 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${child.avgMarks >= 60 ? 'bg-indigo-500' : 'bg-amber-500'}`} style={{ width: `${child.avgMarks}%` }} />
              </div>
            </div>

            {/* Risk Level */}
            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                child.riskScore >= 80 ? 'bg-red-500/15 text-red-400' : 'bg-amber-500/15 text-amber-400'
              }`}>
                <Shield className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-3xl font-heading italic">{child.riskScore}</p>
                <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase border ${
                  child.riskLevel === 'Critical' ? 'text-red-400 bg-red-500/15 border-red-500/20'
                  : child.riskLevel === 'High' ? 'text-amber-400 bg-amber-500/15 border-amber-500/20'
                  : 'text-yellow-400 bg-yellow-500/15 border-yellow-500/20'
                }`}>
                  {child.riskLevel}
                </span>
              </div>
              <p className="text-sm text-white/50">Risk Score</p>
            </div>
          </div>
        </div>

        {/* Alert Section */}
        {isAtRisk && (
          <div className="bg-red-500/[0.07] border border-red-500/20 rounded-2xl p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/15 flex items-center justify-center shrink-0">
                <Bell className="w-6 h-6 text-red-400" />
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-heading italic text-red-300 mb-2">Academic Risk Alert</h4>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                  Your child has been flagged for academic risk based on recent performance data. The predictive model has identified declining attendance and performance trends that require immediate attention.
                </p>
                <div className="bg-white/[0.03] border border-white/10 rounded-xl p-5 mb-4">
                  <p className="text-xs uppercase tracking-[0.15em] text-amber-400 font-semibold mb-2">Recommended Action</p>
                  <p className="text-sm text-white/60 leading-relaxed">
                    Contact the academic mentor to discuss intervention strategies. Schedule a meeting with the student's department advisor to develop a personalized improvement plan. Early engagement has been shown to improve recovery rates by 3.2x.
                  </p>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm font-medium hover:bg-white/15 transition-all">
                  Schedule Meeting <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Read-only notice */}
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 text-center">
          <p className="text-xs text-white/30">Parent accounts have read-only access. Contact the institution admin for any data changes.</p>
        </div>
      </div>
    </DashboardLayout>
  );
}
