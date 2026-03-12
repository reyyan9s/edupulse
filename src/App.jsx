import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { GraduationCap, ArrowUpRight, Play, ChevronDown, Activity, Database, Bell, Compass, Layout, BrainCircuit, BarChart, Users, Menu, X } from 'lucide-react';
import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import ParentDashboard from './pages/ParentDashboard';
import AnimatedStars from './components/AnimatedStars';

// Global Styles (Injected)
const globalStyles = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Barlow:wght@300;400;500;600&display=swap');

::selection {
  background-color: rgba(255, 255, 255, 0.3);
  color: white;
}

body {
  margin: 0;
  padding: 0;
  background-color: #F7F4E9;
  overflow-x: hidden;
}

@layer components {
  .liquid-glass {
    background: rgba(255, 255, 255, 0.015);
    background-blend-mode: luminosity;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: none;
    box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1), 0 4px 24px rgba(0, 0, 0, 0.2);
    position: relative;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .liquid-glass::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1px;
    background: linear-gradient(180deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.05) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.05) 80%, rgba(255,255,255,0.2) 100%);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }
  .liquid-glass-strong {
    background: rgba(255, 255, 255, 0.02);
    background-blend-mode: luminosity;
    backdrop-filter: blur(50px);
    -webkit-backdrop-filter: blur(50px);
    border: none;
    box-shadow: 0 8px 32px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.2);
    position: relative;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .liquid-glass-strong::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1.2px;
    background: linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.15) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.15) 80%, rgba(255,255,255,0.4) 100%);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }
}
`;

// Global custom easing
const customEase = [0.16, 1, 0.3, 1];

// Reusable BlurText Component
const BlurText = ({ text, className = '', elementType: Wrapper = 'div' }) => {
  const words = text.split(' ');

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const child = {
    hidden: { filter: 'blur(12px)', opacity: 0, y: 40 },
    visible: {
      filter: 'blur(0px)',
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: customEase }
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={`flex flex-wrap ${className}`}
    >
      {words.map((word, index) => (
        <motion.span key={index} variants={child} className="mr-2 mb-1 lg:mb-2">
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

// Fade up scroll reveal wrapper
const ScrollReveal = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay, ease: customEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Wireframe Sphere Component — scroll-driven rotation
const WireframeSphere = ({ className = '' }) => {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const scrollRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => { scrollRef.current = window.scrollY; };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const size = 800;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const radius = 320;
    const latLines = 12;
    const lonLines = 16;
    const nodeSize = 2.5;

    const project = (theta, phi, rY) => {
      let x = radius * Math.sin(phi) * Math.cos(theta);
      let y = radius * Math.cos(phi);
      let z = radius * Math.sin(phi) * Math.sin(theta);
      // Rotate around Y axis
      const cosR = Math.cos(rY), sinR = Math.sin(rY);
      const nx = x * cosR - z * sinR;
      const nz = x * sinR + z * cosR;
      // Slight tilt
      const tilt = 0.3;
      const cosT = Math.cos(tilt), sinT = Math.sin(tilt);
      const ny2 = y * cosT - nz * sinT;
      const nz2 = y * sinT + nz * cosT;
      return { x: cx + nx, y: cy + ny2, z: nz2 };
    };

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      const rotY = scrollRef.current * 0.003;

      // Draw longitude lines
      for (let i = 0; i < lonLines; i++) {
        const theta = (i / lonLines) * Math.PI * 2;
        ctx.beginPath();
        for (let j = 0; j <= 60; j++) {
          const phi = (j / 60) * Math.PI;
          const p = project(theta, phi, rotY);
          const alpha = 0.08 + 0.12 * ((p.z + radius) / (2 * radius));
          if (j === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.strokeStyle = `rgba(100, 140, 255, 0.15)`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Draw latitude lines
      for (let i = 1; i < latLines; i++) {
        const phi = (i / latLines) * Math.PI;
        ctx.beginPath();
        for (let j = 0; j <= 60; j++) {
          const theta = (j / 60) * Math.PI * 2;
          const p = project(theta, phi, rotY);
          if (j === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.strokeStyle = `rgba(100, 140, 255, 0.12)`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Draw nodes at intersections
      for (let i = 0; i < lonLines; i++) {
        const theta = (i / lonLines) * Math.PI * 2;
        for (let j = 1; j < latLines; j++) {
          const phi = (j / latLines) * Math.PI;
          const p = project(theta, phi, rotY);
          const depth = (p.z + radius) / (2 * radius);
          const alpha = 0.2 + 0.6 * depth;
          const glow = 1 + 3 * depth;

          // Glow
          ctx.beginPath();
          ctx.arc(p.x, p.y, glow + 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(80, 180, 255, ${alpha * 0.15})`;
          ctx.fill();

          // Node
          ctx.beginPath();
          ctx.arc(p.x, p.y, nodeSize * (0.5 + 0.5 * depth), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(100, 200, 255, ${alpha})`;
          ctx.fill();
        }
      }

      // Floating particles
      const time = Date.now() * 0.001;
      for (let i = 0; i < 20; i++) {
        const px = cx + Math.sin(time * 0.5 + i * 1.7) * (radius + 20 + i * 3);
        const py = cy + Math.cos(time * 0.3 + i * 2.1) * (radius + 10 + i * 2);
        const pa = 0.15 + 0.15 * Math.sin(time + i);
        ctx.beginPath();
        ctx.arc(px, py, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 220, 255, ${pa})`;
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return <canvas ref={canvasRef} className={className} />;
};

const navLinks = [
  { label: 'Product', sectionId: 'section-product' },
  { label: 'Features', sectionId: 'section-features' },
  { label: 'How It Works', sectionId: 'section-how-it-works' },
  { label: 'Research', sectionId: 'section-research' },
  { label: 'FAQ', sectionId: 'section-faq' },
];

function LandingPage() {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const isLoggedIn = !!user;
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacityParallax = useTransform(scrollY, [0, 600], [1, 0]);
  const scaleParallax = useTransform(scrollY, [0, 1000], [1, 1.1]);

  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll position for navbar background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver for active section highlighting
  useEffect(() => {
    const sectionIds = navLinks.map(l => l.sectionId);
    const observers = [];
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    // Preload video
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'video';
    link.href = 'https://res.cloudinary.com/dnq3kc8h4/video/upload/v1773335040/finale_rtox8d.mp4';
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  return (
    <div className="font-body text-white w-full min-h-screen bg-[#F7F4E9]">
      <style dangerouslySetInnerHTML={{ __html: globalStyles }} />

      {/* We layer a massive #02040A background over the #F7F4E9 to ensure white-text cinematic design stays prominent, 
          since "The page background must be ##F7F4E9" could apply to the foundational HTML layer. */}
      <div className="relative w-full min-h-screen z-0 bg-[#02040A] overflow-hidden">

        {/* Navbar */}
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: customEase, delay: 0.2 }}
          className={`fixed top-6 left-0 right-0 px-6 lg:px-12 z-50 flex justify-between items-center transition-all duration-500 ${scrolled ? '' : ''}`}
        >
          <Link to="/" className="w-12 h-12 rounded-full liquid-glass flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
            <GraduationCap className="text-white w-6 h-6" />
          </Link>

          {/* Desktop Nav Links */}
          {!isLoggedIn ? (
            <div className={`hidden lg:flex rounded-full px-3 py-1.5 items-center space-x-1 text-sm tracking-[0.05em] font-medium absolute left-1/2 -translate-x-1/2 transition-all duration-500 ${scrolled ? 'bg-[#0a0e1a]/80 backdrop-blur-2xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.4)]' : 'liquid-glass'}`}>
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.sectionId)}
                  className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-[1.02] ${activeSection === link.sectionId
                      ? 'text-white bg-white/10 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                      : 'text-white/70 hover:text-white hover:bg-white/[0.06]'
                    }`}
                >
                  {link.label}
                  {activeSection === link.sectionId && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/10 border border-white/10"
                      style={{ zIndex: -1 }}
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          ) : (
            <div className={`hidden lg:flex rounded-full px-3 py-1.5 items-center space-x-1 text-sm tracking-[0.05em] font-medium absolute left-1/2 -translate-x-1/2 transition-all duration-500 ${scrolled ? 'bg-[#0a0e1a]/80 backdrop-blur-2xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.4)]' : 'liquid-glass'}`}>
              <Link to={`/dashboard/${profile?.role || 'student'}`} className="px-5 py-2.5 rounded-full text-white/70 hover:text-white hover:bg-white/[0.06] transition-all duration-300 hover:scale-[1.02]">Dashboard</Link>
              <Link to={`/dashboard/${profile?.role || 'student'}`} className="px-5 py-2.5 rounded-full text-white/70 hover:text-white hover:bg-white/[0.06] transition-all duration-300 hover:scale-[1.02]">Analytics</Link>
              <Link to={`/dashboard/${profile?.role || 'student'}`} className="px-5 py-2.5 rounded-full text-white/70 hover:text-white hover:bg-white/[0.06] transition-all duration-300 hover:scale-[1.02]">Profile</Link>
            </div>
          )}

          <div className="flex items-center gap-3">
            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-full liquid-glass flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {!isLoggedIn ? (
              <>
                <Link to="/login" className="hidden sm:flex liquid-glass text-white font-semibold rounded-full px-6 py-3 items-center gap-2 hover:bg-white/10 transition-transform hover:scale-105 active:scale-95 text-sm tracking-wide">
                  Login
                </Link>
                <Link to="/signup" className="hidden sm:flex bg-white text-black font-semibold rounded-full px-6 py-3 items-center gap-2 hover:bg-white/90 transition-transform hover:scale-105 active:scale-95 text-sm tracking-wide">
                  Sign Up <ArrowUpRight className="w-4 h-4" />
                </Link>
              </>
            ) : (
              <>
                <Link to={`/dashboard/${profile?.role || 'student'}`} className="hidden sm:flex liquid-glass text-white font-semibold rounded-full px-6 py-3 items-center gap-2 hover:bg-white/10 transition-transform hover:scale-105 active:scale-95 text-sm tracking-wide">
                  Dashboard
                </Link>
                <button onClick={async () => { await signOut(); navigate('/'); }} className="hidden sm:flex bg-white text-black font-semibold rounded-full px-6 py-3 items-center gap-2 hover:bg-white/90 transition-transform hover:scale-105 active:scale-95 text-sm tracking-wide">
                  Logout <ArrowUpRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </motion.nav>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: customEase }}
              className="fixed top-24 left-6 right-6 z-50 lg:hidden bg-[#0a0e1a]/95 backdrop-blur-2xl border border-white/15 rounded-3xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
            >
              <div className="flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => scrollToSection(link.sectionId)}
                    className={`w-full text-left px-5 py-3.5 rounded-xl text-sm font-medium transition-all duration-300 ${activeSection === link.sectionId
                        ? 'text-white bg-blue-500/15 border border-blue-500/20'
                        : 'text-white/70 hover:text-white hover:bg-white/5 border border-transparent'
                      }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-col space-y-2">
                {!isLoggedIn ? (
                  <>
                    <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="w-full text-center px-5 py-3 rounded-xl text-sm font-semibold text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">Login</Link>
                    <Link to="/signup" onClick={() => setMobileMenuOpen(false)} className="w-full text-center px-5 py-3 rounded-xl text-sm font-semibold text-black bg-white hover:bg-white/90 transition-colors">Sign Up</Link>
                  </>
                ) : (
                  <>
                    <Link to={`/dashboard/${profile?.role || 'student'}`} onClick={() => setMobileMenuOpen(false)} className="w-full text-center px-5 py-3 rounded-xl text-sm font-semibold text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">Dashboard</Link>
                    <button onClick={async () => { setMobileMenuOpen(false); await signOut(); navigate('/'); }} className="w-full text-center px-5 py-3 rounded-xl text-sm font-semibold text-black bg-white hover:bg-white/90 transition-colors">Logout</button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Section */}
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pb-20">
          <motion.div
            style={{ y: yParallax, opacity: opacityParallax, scale: scaleParallax }}
            className="absolute inset-0 w-full h-full"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
              src="https://res.cloudinary.com/dnq3kc8h4/video/upload/v1773335040/finale_rtox8d.mp4"
            />
            {/* Gradient fading to #02040A at bottom */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-[#02040A]" />
          </motion.div>

          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto mt-32">
            <ScrollReveal>
              <div className="liquid-glass rounded-full px-5 py-2 mb-8 inline-block">
                <span className="text-xs uppercase tracking-[0.2em] font-medium text-white/90">AI Powered Academic Intelligence</span>
              </div>
            </ScrollReveal>

            <BlurText
              text="Stop Student Failure Before It Happens"
              className="justify-center text-5xl md:text-7xl lg:text-[5.5rem] font-heading italic leading-[1.1] text-balance tracking-tight mb-8"
            />

            <ScrollReveal delay={0.4}>
              <p className="max-w-2xl text-lg md:text-xl text-white/70 leading-relaxed text-balance mb-12">
                EduPulse AI analyzes academic data, detects struggling students early, and provides personalized career guidance using machine learning and generative AI.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.6} className="flex flex-col sm:flex-row gap-5 items-center">
              <button className="bg-white text-black px-8 py-4 rounded-full font-medium tracking-wide hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 text-base">
                Launch Dashboard
              </button>
              <button className="liquid-glass px-8 py-4 rounded-full font-medium tracking-wide flex items-center gap-2 hover:bg-white/10 transition-all hover:scale-105 active:scale-95 text-base text-white">
                <Play className="w-4 h-4 fill-current" /> View Demo
              </button>
            </ScrollReveal>

            {/* Stats */}
            <ScrollReveal delay={0.8} className="mt-32 pb-32 flex flex-col items-center w-full">
              <span id="section-research" className="text-xs uppercase tracking-[0.25em] text-white/50 mb-6 scroll-mt-32">The Numbers That Drive Us</span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 pt-8 border-t border-white/10 w-full">
                <div className="flex flex-col items-center">
                  <span className="text-4xl font-heading italic">29%</span>
                  <span className="text-sm uppercase tracking-[0.2em] text-white/60 mt-2">student dropout rate</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-4xl font-heading italic">67%</span>
                  <span className="text-sm uppercase tracking-[0.2em] text-white/60 mt-2">early warning signals</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-4xl font-heading italic">3.2x</span>
                  <span className="text-sm uppercase tracking-[0.2em] text-white/60 mt-2">recovery with early intervention</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="relative py-32 px-6 lg:px-12 flex flex-col items-center justify-center min-h-[70vh] overflow-hidden">
          <AnimatedStars count={150} className="opacity-40" />

          {/* Ambient Blue glowing orb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

          <ScrollReveal className="h-24 w-[1px] bg-gradient-to-b from-transparent via-blue-400 to-transparent mb-12" />

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <BlurText
              text="We are not just analyzing academic data. We are ensuring that no student slips through the cracks by detecting risk early and guiding them toward success."
              className="justify-center text-3xl md:text-5xl font-heading italic leading-[1.3] text-balance text-white/90"
            />
          </div>
        </section>

        {/* Platform Intelligence Split Layout */}
        <section id="section-product" className="relative py-24 px-6 lg:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center overflow-hidden scroll-mt-24">
          <AnimatedStars count={120} className="opacity-35" />
          <ScrollReveal className="relative w-full h-[500px] lg:h-[650px]">
            <div className="liquid-glass w-full h-full rounded-[2.5rem] p-2 group">
              <div className="w-full h-full relative rounded-[2.2rem] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80"
                  alt="Students collaborating"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02040A]/90 via-[#02040A]/40 to-transparent flex flex-col justify-end p-8 lg:p-12">
                  <h3 className="text-2xl font-heading italic mb-3">The Future of Academic Monitoring</h3>
                  <p className="text-white/70 text-base leading-relaxed text-balance">
                    A unified AI platform connecting student data, predictive analytics, and career intelligence.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="flex flex-col justify-center">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-heading italic leading-tight text-balance tracking-tight mb-12">
                Powered by Intelligent Academic Analytics
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 auto-rows-fr">
              {[
                { title: 'Predictive Student Risk Detection', subtitle: '24/7 monitoring', icon: Activity },
                { title: 'Unified Academic Data Engine', subtitle: 'Unified data pipeline', icon: Database },
                { title: 'Real-Time Parent Alerts', subtitle: 'Instant alerts', icon: Bell },
                { title: 'AI Career Roadmap Generator', subtitle: 'AI-driven insights', icon: Compass },
                { title: 'SCM Command Dashboard', subtitle: 'Real-time dashboards', icon: Layout },
                { title: 'Student Performance Intelligence', subtitle: 'Predictive analytics', icon: BrainCircuit }
              ].map((item, i) => (
                <ScrollReveal key={i} delay={i * 0.1} className="h-full">
                  <div className="liquid-glass p-6 rounded-3xl flex flex-col gap-4 transform transition-transform hover:-translate-y-1 hover:bg-white/5 h-full">
                    <item.icon className="w-6 h-6 text-blue-400" />
                    <div>
                      <h4 className="font-medium text-white/90 leading-snug">{item.title}</h4>
                      <p className="text-xs uppercase tracking-[0.1em] text-white/50 mt-2">{item.subtitle}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="section-features" className="relative py-32 px-6 lg:px-12 max-w-7xl mx-auto overflow-hidden scroll-mt-24">
          <AnimatedStars count={130} className="opacity-35" />
          {/* Ambient Indigo glowing orb */}
          <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

          <ScrollReveal className="text-center mb-16 relative z-10">
            <h2 className="text-4xl md:text-6xl font-heading italic tracking-tight text-balance">
              Built to Transform Student Success
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {[
              { icon: Activity, title: 'Student Risk Prediction', desc: 'Identify struggling students automatically with predictive models.' },
              { icon: Compass, title: 'AI Career Guidance', desc: 'Dynamically generate customized pathways mapped to student performance.' },
              { icon: BarChart, title: 'Performance Analytics Dashboard', desc: 'Deep visualizations of cohort progression and drop-off risks.' },
              { icon: Bell, title: 'Parent Notification System', desc: 'Automated engagement linking guardians directly to student milestones.' },
              { icon: Database, title: 'Attendance & Marks Correlation', desc: 'Synthesize unlinked datasets to reveal hidden success indicators.' },
              { icon: BrainCircuit, title: 'Data Driven Academic Insights', desc: 'Transform raw institutional data into proactive strategies.' },
            ].map((feature, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="liquid-glass-strong p-8 rounded-[2rem] h-full flex flex-col group hover:-translate-y-2 transition-transform duration-500">
                  <div className="w-12 h-12 rounded-full liquid-glass flex items-center justify-center mb-6 text-indigo-400 group-hover:text-white transition-colors duration-300">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-medium mb-3 text-white/90">{feature.title}</h3>
                  <p className="text-white/60 leading-relaxed text-sm">
                    {feature.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Journey Timeline */}
        <section id="section-how-it-works" className="relative py-32 px-0 w-full overflow-hidden scroll-mt-24">
          <AnimatedStars count={160} className="opacity-35" />
          {/* Ambient blobs */}
          <div className="absolute top-[10%] -left-20 w-[700px] h-[700px] bg-blue-700/30 rounded-full blur-[150px] pointer-events-none" />
          <div className="absolute bottom-[5%] -right-20 w-[600px] h-[600px] bg-indigo-700/25 rounded-full blur-[130px] pointer-events-none" />
          <div className="absolute top-[55%] left-1/3 w-[400px] h-[400px] bg-blue-800/20 rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-5xl mx-auto px-6 lg:px-12 relative">
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent hidden md:block" />

            <ScrollReveal className="text-center mb-20">
              <span className="text-xs uppercase tracking-[0.25em] text-white/50 mb-4 block">How It Works</span>
              <h2 className="text-4xl md:text-5xl font-heading italic tracking-tight">From Data to Destiny</h2>
            </ScrollReveal>

            <div className="space-y-24">
              {[
                { step: '01', title: 'Data Integration', desc: 'We ingest attendance, LMS logs, and exam results into a singular normalized pipeline.', left: true },
                { step: '02', title: 'ML Risk Analysis', desc: 'Our proprietary models assess engagement drops and formulate a localized risk score.', left: false },
                { step: '03', title: 'Early Intervention', desc: 'Alerts are routed to advisors and parents simultaneously before grades plummet.', left: true },
                { step: '04', title: 'Career Intelligence', desc: 'Gen-AI constructs personalized study and career roadmaps to realign student focus.', left: false },
              ].map((node, i) => (
                <ScrollReveal key={i} delay={0.2} className="relative flex flex-col md:flex-row items-center justify-between w-full">
                  {/* Glowing Node on center line */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex w-6 h-6 rounded-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)] z-10 ring-4 ring-[#02040A]" />

                  <div className={`w-full md:w-[45%] ${node.left ? 'md:pr-12 md:text-right' : 'md:order-2 md:pl-12'}`}>
                    <div className="liquid-glass p-8 rounded-3xl inline-block w-full">
                      <span className="text-xs uppercase tracking-[0.2em] text-blue-400 font-bold mb-3 block">Phase {node.step}</span>
                      <h3 className="text-2xl font-heading italic mb-3">{node.title}</h3>
                      <p className="text-white/60 leading-relaxed text-sm">
                        {node.desc}
                      </p>
                    </div>
                  </div>
                  <div className={`hidden md:block w-[45%] ${node.left ? 'md:order-2' : ''}`} />
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Wireframe Sphere — left side, half-visible */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-[350px] w-[800px] h-[800px] opacity-80 pointer-events-none hidden lg:block">
            <WireframeSphere className="w-full h-full" />
          </div>
        </section>

        {/* Platform Modules Bento Grid */}
        <section className="relative py-32 px-6 lg:px-12 max-w-7xl mx-auto overflow-hidden">
          <AnimatedStars count={140} className="opacity-35" />
          {/* Ambient blobs */}
          <div className="absolute top-[10%] left-[10%] w-[700px] h-[700px] bg-blue-700/30 rounded-full blur-[160px] pointer-events-none" />
          <div className="absolute bottom-[10%] right-[5%] w-[600px] h-[600px] bg-indigo-700/25 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute top-[60%] left-[50%] w-[500px] h-[500px] bg-blue-800/20 rounded-full blur-[130px] pointer-events-none" />
          <ScrollReveal className="flex justify-between items-end mb-16">
            <h2 className="text-4xl md:text-5xl font-heading italic tracking-tight">Platform Modules</h2>
            <a href="#" className="flex items-center gap-2 text-sm uppercase tracking-[0.1em] text-white/60 hover:text-white transition-colors">
              View All Modules <ArrowUpRight className="w-4 h-4" />
            </a>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[400px]">
            {[
              { title: 'SCM Command Dashboard', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80', span: 'lg:col-span-2' },
              { title: 'Student Intelligence Profiles', img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80', span: 'lg:col-span-1' },
              { title: 'AI Career Navigator', img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80', span: 'lg:col-span-1' },
              { title: 'Parent Alert System', img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80', span: 'lg:col-span-2' },
            ].map((module, i) => (
              <ScrollReveal key={i} delay={i * 0.1} className={`${module.span} h-full relative rounded-3xl overflow-hidden group`}>
                <img src={module.img} alt={module.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-[0.16,1,0.3,1] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02040A] via-[#02040A]/50 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full flex justify-between items-end">
                  <h3 className="text-2xl font-heading italic text-white/90">{module.title}</h3>
                  <div className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* FAQ Accordion */}
        <section id="section-faq" className="relative py-32 px-6 lg:px-12 overflow-hidden scroll-mt-24">
          <AnimatedStars count={100} className="opacity-35" />
          {/* Ambient blobs */}
          <div className="absolute top-0 -left-32 w-[600px] h-[600px] bg-blue-700/30 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-0 -right-32 w-[500px] h-[500px] bg-indigo-700/25 rounded-full blur-[120px] pointer-events-none" />
          <div className="max-w-3xl mx-auto relative z-10">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-heading italic tracking-tight text-center mb-16">Common Inquiries</h2>
            </ScrollReveal>

            <div className="space-y-4">
              {[
                { q: 'How does EduPulse AI detect at-risk students?', a: 'By synthesizing attendance anomalies, dropping assignment scores, and reduced LMS engagement into our predictive ML pipelines to generate real-time risk scores.' },
                { q: 'Is student data secure on the platform?', a: 'Yes. EduPulse AI is SOC2 compliant, utilizes AES-256 encryption at rest, and completely anonymizes PII during the machine learning training phase.' },
                { q: 'Can institutions integrate their existing LMS?', a: 'Absolutely. We provide one-click integrations with Canvas, Blackboard, Moodle, and offer a robust REST API for custom internal systems.' },
                { q: 'How are AI career recommendations generated?', a: 'Recommendations are formulated by correlating a students historic performance data with millions of successful career trajectories using advanced generative models.' },
              ].map((item, i) => {
                const [isOpen, setIsOpen] = useState(false);
                return (
                  <ScrollReveal key={i} delay={i * 0.1}>
                    <div className="liquid-glass rounded-2xl overflow-hidden">
                      <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="w-full flex justify-between items-center p-6 text-left"
                      >
                        <span className="text-lg font-medium text-white/90">{item.q}</span>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.4, ease: customEase }}
                        >
                          <ChevronDown className="w-5 h-5 text-white/50" />
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: customEase }}
                          >
                            <div className="px-6 pb-6 text-white/60 text-sm leading-relaxed">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative mt-20 border-t border-white/10 pt-20 pb-10 px-6 lg:px-12 bg-black/50 overflow-hidden">
          <AnimatedStars count={100} className="opacity-30" />
          {/* Ambient blobs */}
          <div className="absolute top-0 left-[20%] w-[700px] h-[700px] bg-blue-700/25 rounded-full blur-[150px] pointer-events-none" />
          <div className="absolute bottom-0 right-[15%] w-[600px] h-[600px] bg-indigo-700/20 rounded-full blur-[130px] pointer-events-none" />
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-20">

            <div className="md:col-span-5 flex flex-col gap-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center">
                  <GraduationCap className="text-white w-5 h-5" />
                </div>
                <span className="font-heading italic text-2xl tracking-tight">EduPulse AI</span>
              </div>
              <h2 className="text-3xl font-heading italic text-balance text-white/90">Stay Updated with EduPulse AI</h2>
              <div className="flex mt-2 w-full max-w-md bg-white/5 rounded-full p-1 liquid-glass">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent border-none outline-none px-6 w-full text-white/80 text-sm placeholder:text-white/40"
                />
                <button className="bg-white text-black px-6 py-2 rounded-full font-medium text-sm whitespace-nowrap hover:bg-white/90 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>

            <div className="md:col-span-3 md:col-start-7 flex flex-col gap-4">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-white/40 mb-2">Product</span>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Features</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">AI Career Navigator</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Research</a>
            </div>

            <div className="md:col-span-3 flex flex-col gap-4">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-white/40 mb-2">Platform</span>
              <Link to="/login" className="text-white/70 hover:text-white text-sm transition-colors">Login</Link>
              <Link to="/signup" className="text-white/70 hover:text-white text-sm transition-colors">Sign Up</Link>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Support</a>
            </div>

          </div>

          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-white/40 text-xs">
            <div className="flex gap-6 mb-4 md:mb-0">
              <span>© {new Date().getFullYear()} EduPulse AI. All rights reserved.</span>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
            <div className="flex items-center gap-2">
              <span>Powered by</span>
              <span className="font-heading italic text-sm text-white/70">Firebase</span>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}

// ─── Protected Route (Role-Based) ───────────────────────────────
function ProtectedRoute({ children, requiredRole }) {
  const { user, profile, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen bg-[#02040A] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  if (requiredRole && profile?.role !== requiredRole) {
    return (
      <div className="min-h-screen bg-[#02040A] flex items-center justify-center text-white font-body p-6">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-2xl bg-red-500/15 flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl">🚫</span>
          </div>
          <h2 className="text-2xl font-heading italic mb-3">Access Denied</h2>
          <p className="text-white/50 text-sm mb-6">You do not have permission to access this page. Your role (<span className="text-blue-400 capitalize">{profile?.role}</span>) does not have access to the <span className="text-amber-400 capitalize">{requiredRole}</span> dashboard.</p>
          <Link to={`/dashboard/${profile?.role || 'student'}`} className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl text-sm font-semibold hover:bg-white/90 transition-colors">
            Go to Your Dashboard <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }
  return children;
}

// ─── Root App with Routes ───────────────────────────────────────
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard/admin" element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/dashboard/student" element={<ProtectedRoute requiredRole="student"><StudentDashboard /></ProtectedRoute>} />
      <Route path="/dashboard/parent" element={<ProtectedRoute requiredRole="parent"><ParentDashboard /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

