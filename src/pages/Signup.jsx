import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Mail, Lock, User, Building2, ArrowRight, Loader2, Shield, BookOpen, Heart, ArrowLeft } from 'lucide-react';
import AnimatedStars from '../components/AnimatedStars';

const roles = [
  {
    value: 'admin',
    label: 'Admin / Teacher',
    description: 'Monitor student performance and intervene early.',
    icon: Shield,
    color: 'blue',
  },
  {
    value: 'student',
    label: 'Student',
    description: 'Track your academic progress and receive AI career guidance.',
    icon: BookOpen,
    color: 'emerald',
  },
  {
    value: 'parent',
    label: 'Parent / Guardian',
    description: 'Stay informed about your child\'s academic progress.',
    icon: Heart,
    color: 'amber',
  },
];

export default function Signup() {
  const { signUp, checkAdminEmail } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [institution, setInstitution] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedRole) { setError('Please select a role'); return; }
    setError('');
    setLoading(true);

    // Admin email whitelist check
    if (selectedRole === 'admin') {
      const isAuthorized = await checkAdminEmail(email);
      if (!isAuthorized) {
        setError('This email is not authorized for admin access. Please use an approved email or select a different role.');
        setLoading(false);
        return;
      }
    }

    const { error: authError } = await signUp(email, password, name, selectedRole, institution);

    if (authError) {
      setError(authError.message || 'Signup failed');
      setLoading(false);
      return;
    }

    navigate(`/dashboard/${selectedRole}`);
  };

  return (
    <div className="min-h-screen bg-[#02040A] text-white font-body flex items-center justify-center p-6 relative overflow-hidden">
      {/* Subtle Animated Stars in the background */}
      <AnimatedStars count={120} className="opacity-40" />

      {/* Back button */}
      <Link to="/" className="absolute top-6 left-6 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors z-20">
        <ArrowLeft className="w-4 h-4 text-white/70" />
      </Link>
      
      {/* Ambient blobs */}
      <div className="absolute top-[20%] -right-40 w-[600px] h-[600px] bg-blue-700/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] -left-40 w-[500px] h-[500px] bg-indigo-700/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="w-full max-w-xl relative z-10 py-10">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-3 mb-10">
          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="text-2xl font-heading italic">EduPulse AI</span>
        </Link>

        {/* Card */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          <h2 className="text-3xl font-heading italic text-center mb-2">Create Account</h2>
          <p className="text-white/50 text-center text-sm mb-8">Join the academic intelligence platform</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mb-6 text-sm text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name & Email row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-[0.15em] text-white/50 mb-2 block">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.07] transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.15em] text-white/50 mb-2 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@university.edu"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.07] transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Password & Institution row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-[0.15em] text-white/50 mb-2 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.07] transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.15em] text-white/50 mb-2 block">Institution</label>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="text"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    required
                    placeholder="University name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm placeholder:text-white/25 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.07] transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Role Selector */}
            <div>
              <label className="text-xs uppercase tracking-[0.15em] text-white/50 mb-3 block">Select Your Role</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {roles.map((role) => {
                  const isSelected = selectedRole === role.value;
                  return (
                    <button
                      type="button"
                      key={role.value}
                      onClick={() => setSelectedRole(role.value)}
                      className={`relative p-4 rounded-2xl border text-left transition-all duration-300 group ${
                        isSelected
                          ? 'bg-blue-500/15 border-blue-500/40 shadow-[0_0_30px_rgba(59,130,246,0.15)]'
                          : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06] hover:border-white/20'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-colors ${
                        isSelected ? 'bg-blue-500/20 text-blue-400' : 'bg-white/5 text-white/40 group-hover:text-white/60'
                      }`}>
                        <role.icon className="w-5 h-5" />
                      </div>
                      <h4 className={`text-sm font-semibold mb-1 transition-colors ${isSelected ? 'text-white' : 'text-white/80'}`}>
                        {role.label}
                      </h4>
                      <p className="text-xs text-white/40 leading-relaxed">{role.description}</p>
                      {isSelected && (
                        <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !selectedRole}
              className="w-full bg-white text-black py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-white/90 transition-colors disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Create Account <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <p className="text-center text-sm text-white/40 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-400 hover:text-blue-300 transition-colors">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
