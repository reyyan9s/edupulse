import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Mail, Lock, ArrowRight, Loader2, ArrowLeft } from 'lucide-react';
import AnimatedStars from '../components/AnimatedStars';

export default function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: authError } = await signIn(email, password);

    if (authError) {
      setError(authError.message || 'Login failed');
      setLoading(false);
      return;
    }

    // Fetch profile to determine redirect
    const stored = localStorage.getItem('edupulse_mock_user');
    if (stored) {
      const user = JSON.parse(stored);
      navigate(`/dashboard/${user.role}`);
    } else {
      navigate('/dashboard/student');
    }
  };

  // Quick demo login
  const demoLogin = async (role) => {
    const emails = { admin: 'admin1@edu.com', student: 'student@edupulse.ai', parent: 'parent@edupulse.ai' };
    setEmail(emails[role]);
    setPassword('demo123');
    setLoading(true);
    const { error: authError } = await signIn(emails[role], 'demo123');
    if (!authError) navigate(`/dashboard/${role}`);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#02040A] text-white font-body flex items-center justify-center p-6 relative overflow-hidden">
      {/* Subtle Animated Stars in the background */}
      <AnimatedStars count={100} className="opacity-40" />

      {/* Back button */}
      <Link to="/" className="absolute top-6 left-6 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors z-20">
        <ArrowLeft className="w-4 h-4 text-white/70" />
      </Link>
      
      {/* Ambient blobs */}
      <div className="absolute top-[10%] -left-40 w-[600px] h-[600px] bg-blue-700/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] -right-40 w-[500px] h-[500px] bg-indigo-700/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-3 mb-10">
          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="text-2xl font-heading italic">EduPulse AI</span>
        </Link>

        {/* Card */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          <h2 className="text-3xl font-heading italic text-center mb-2">Welcome Back</h2>
          <p className="text-white/50 text-center text-sm mb-8">Sign in to your account</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mb-6 text-sm text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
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

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-black py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-white/90 transition-colors disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Sign In <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <p className="text-center text-sm text-white/40 mt-6">
            Don't have an account?{' '}
            <Link to="/signup" className="text-blue-400 hover:text-blue-300 transition-colors">Sign Up</Link>
          </p>
        </div>

        {/* Demo Quick Login */}
        <div className="mt-8 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <p className="text-xs uppercase tracking-[0.15em] text-white/40 mb-4 text-center">Quick Demo Login</p>
          <div className="grid grid-cols-3 gap-3">
            {['admin', 'student', 'parent'].map((role) => (
              <button
                key={role}
                onClick={() => demoLogin(role)}
                className="bg-white/5 border border-white/10 rounded-xl py-2.5 text-xs font-medium capitalize hover:bg-blue-500/15 hover:border-blue-500/20 hover:text-blue-400 transition-all"
              >
                {role}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
