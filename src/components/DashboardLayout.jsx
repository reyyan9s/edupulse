import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, LayoutDashboard, Users, BarChart3, User, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

const adminLinks = [
  { label: 'Dashboard', icon: LayoutDashboard, section: 'dashboard-overview' },
  { label: 'Students', icon: Users, section: 'students-section' },
  { label: 'Analytics', icon: BarChart3, section: 'analytics-section' },
];

const studentLinks = [
  { label: 'Dashboard', icon: LayoutDashboard, section: 'dashboard-overview' },
  { label: 'Performance', icon: BarChart3, section: 'performance-section' },
];

const parentLinks = [
  { label: 'Dashboard', icon: LayoutDashboard, section: 'dashboard-overview' },
  { label: 'Overview', icon: Users, section: 'overview-section' },
];

export default function DashboardLayout({ children }) {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard-overview');

  const role = profile?.role || 'student';
  const links = role === 'admin' ? adminLinks : role === 'parent' ? parentLinks : studentLinks;

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setSidebarOpen(false);

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#02040A] text-white font-body flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0a0e1a] border-r border-white/10 flex flex-col transform transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {/* Logo */}
        <div className="p-6 flex items-center gap-3 border-b border-white/10">
          <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center">
            <GraduationCap className="w-5 h-5" />
          </div>
          <Link to="/" className="text-lg font-heading italic">EduPulse AI</Link>
        </div>

        {/* Nav links */}
        <nav className="flex-1 p-4 space-y-1">
          {links.map((link) => {
            const isActive = activeSection === link.section;
            return (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.section)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.1)]'
                    : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <link.icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`} />
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* User info + Logout */}
        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold">
              {profile?.name?.charAt(0) || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{profile?.name || 'User'}</p>
              <p className="text-xs text-white/40 capitalize">{role}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-white/60 hover:text-red-400 hover:bg-red-500/10 transition-all w-full"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-[#02040A]/80 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-heading italic capitalize">{role} Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-white/50 hidden sm:block">{profile?.institution || ''}</span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold">
              {profile?.name?.charAt(0) || 'U'}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 lg:p-8 overflow-auto scroll-smooth">
          {children}
        </main>
      </div>
    </div>
  );
}
