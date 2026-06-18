import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ChevronDown, ArrowRight, Play, Lightbulb, TrendingUp, FileText, ScanSearch, Wand2, Menu, X } from 'lucide-react';
import Title from './Title';
import resu from '../../assets/resu.png'
import { useSelector } from 'react-redux';

export default function Hero() {
  const {user} = useSelector(state => state.auth)
  const [mobileOpen, setMobileOpen] = useState(false);

  const features = [
    {
      icon: <FileText size={22} />,
      title: 'Beautiful Resume Templates',
      description: 'Professionally designed layouts that instantly elevate your first impression.'
    },
    {
      icon: <Wand2 size={22} />,
      title: 'AI Writing Assistance',
      description: 'Generate compelling bullet points, summaries and role-based content in seconds.'
    },
    {
      icon: <ScanSearch size={22} />,
      title: 'ATS Optimization',
      description: 'Improve keyword match and recruiter visibility with intelligent ATS suggestions.'
    }
  ];

  return (
    <>
      <header className="relative w-full min-h-screen bg-[#FAFAFA] overflow-hidden flex flex-col justify-between">
        
        {/* NAVIGATION BAR */}
        <nav className="relative flex flex-col items-center w-full z-30">
          <div className="flex items-center justify-between p-4 md:px-24 lg:px-20 md:py-4 w-full relative">
            
            <Link to="/" className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-[#E60067] rounded-md flex flex-col gap-1 justify-center items-start px-2">
                <div className="w-4 h-0.5 bg-white rounded-full"></div>
                <div className="w-3 h-0.5 bg-white rounded-full"></div>
                <div className="w-2 h-0.5 bg-white rounded-full"></div>
              </div>
              <span className="md:text-xl font-bold text-[#111111] tracking-tight">Resumind</span>
            </Link>

            {/* Desktop & Mobile Navigation Links Container */}
            <div id="menu" className={`${mobileOpen ? 'max-md:w-full' : 'max-md:w-0'} max-md:fixed max-md:top-0 max-md:z-50 max-md:left-0 max-md:transition-all max-md:duration-300 max-md:overflow-hidden max-md:h-screen max-md:bg-white/95 max-md:flex-col max-md:justify-center flex items-center gap-10 text-sm font-medium`}>
              <a href="/" onClick={() => setMobileOpen(false)} className="text-zinc-800 hover:text-[#E60067] transition-colors">Home</a>
              <a href="#features" onClick={() => setMobileOpen(false)} className="text-zinc-800 hover:text-[#E60067] transition-colors">Features</a>
              <a href="#testimonials" onClick={() => setMobileOpen(false)} className="text-zinc-800 hover:text-[#E60067] transition-colors">Testimonials</a>
              <a href="#contact" onClick={() => setMobileOpen(false)} className="text-zinc-800 hover:text-[#E60067] transition-colors">Contact</a>

              <button id="close-menu" onClick={() => setMobileOpen(false)} className="md:hidden bg-zinc-900 hover:bg-zinc-800 text-white p-2 rounded-md aspect-square font-medium transition">
                <X size={20} />
              </button>
            </div>

            {/* Authorization Action Switches */}
            <div className="flex items-center gap-4 md:gap-6">
              <Link to="/app?state=login" hidden={user} className="text-sm font-semibold text-[#111111] hover:text-[#E60067] transition-colors">Log in</Link>
              <Link to="/app?state=register" hidden={user} className="hidden sm:inline-flex bg-[#E60067] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-pink-500/10 hover:bg-[#c20056] transition-all transform hover:-translate-y-0.5">
                Get Started
              </Link>
              <Link to="/app" hidden={!user} className="hidden sm:inline-flex bg-[#E60067] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-pink-500/10 hover:bg-[#c20056] transition-all transform hover:-translate-y-0.5">
                Dashboard
              </Link>
              
              <button id="open-menu" onClick={() => setMobileOpen(true)} className="md:hidden bg-zinc-900 hover:bg-zinc-800 text-white p-2 rounded-md aspect-square font-medium transition">
                <Menu size={20} />
              </button>
            </div>
          </div>
        </nav>

        {/* SPLIT CONTAINER HERO LAYOUT */}
        <div className="max-w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 lg:pt-20 pb-16 w-full px-6 lg:px-16 relative z-10">
          
          {/* LEFT CONTENT BLOCK */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-3 md:space-y-5">

            <div className="flex items-center justify-center gap-2 pl-2.5 pr-4 py-1.5 rounded-full border border-pink-200 bg-[#FFEAF2]">
              <div className="relative flex size-3.5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75 animate-ping duration-1000"></span>
                <span className="relative inline-flex size-2 rounded-full bg-[#E60067]"></span>
              </div>
              <p className="text-xs md:font-semibold text-[#E60067] tracking-wide">Trusted AI Assistant for Job Seekers</p>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#111111] leading-[1.1] tracking-tight">
              Build a Resume That gets you <br />
              <span className="text-[#E60067]">More Interviews</span>
            </h1>

            <p className="text-[#555555] text-sm md:text-lg max-w-[100%] leading-relaxed">
              Create professional resumes in minutes with smart AI suggestions
                            and beautiful templates designed for modern hiring.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link to="/app?state=register" className="inline-flex items-center gap-2 bg-[#E60067] text-white font-medium px-3 md:px-6 py-3.5 rounded-full shadow-lg shadow-pink-500/20 hover:bg-[#c20056] transition-all text-xs md:text-sm transform hover:-translate-y-0.5">
                Create My Resume
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </Link>
            </div>

            {/* Trust Metrics / Social Endorsements */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                <img className="w-9 h-9 rounded-full object-cover border-2 border-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="User" />
                <img className="w-9 h-9 rounded-full object-cover border-2 border-white" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="User" />
                <img className="w-9 h-9 rounded-full object-cover border-2 border-white" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="User" />
                <img className="w-9 h-9 rounded-full object-cover border-2 border-white" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80" alt="User" />
              </div>
              <div className="flex flex-col">
                <div className="flex text-amber-400 gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-medium text-[#555555] mt-0.5">Trusted by 10,000+ job seekers</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN VISUAL MATRIX LAYOUT */}
          <div className="lg:col-span-7 relative w-full flex justify-center items-center pt-8 lg:pt-0">
            <div className="absolute md:w-[60%] aspect-[3/4] bg-[#FFEAF2] rounded-[2.5rem] rotate-6 transform translate-x-4 "></div>

            {/* Core Resume Grid Preview Dashboard Canvas */}
            <div className="relative md:w-[60%] -rotate-1 bg-white rounded-3xl shadow-lg border border-gray-100 p-5 z-10">
                    <img src={resu}/>
            </div>

            {/* Widget Interface Context 2: Smart AI Engine Card Tooltip (Bottom-Left Side) */}
            <div className="absolute left-[-15%] md:left-[4%] bottom-[8%] md:bottom-[12%] bg-white rounded-2xl p-3 md:p-4 shadow-md border border-gray-100 flex flex-col items-center text-center z-20 max-w-[110px] md:max-w-[130px]">
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#FFEAF2] flex items-center justify-center text-[#E60067] mb-2">
                <Lightbulb className="w-3.5 h-3.5 md:w-4 md:h-4 stroke-[2.5]" />
              </div>
              <span className="text-[9px] md:text-[10px] font-bold text-[#111111]">AI Suggestion</span>
              <span className="text-[8px] md:text-[9px] text-[#555555] mt-1 leading-snug">Improve your summary and skills to match the job description.</span>
            </div>

            {/* Widget Interface Context 3: Triple-Step Realtime Dynamic Tracker (Right Side) */}
            <div className="absolute right-[-8%] md:right-[10%] top-[15%] bg-white rounded-2xl p-3 md:p-4 shadow-md border border-gray-100 flex flex-col items-start z-20 min-w-[100px] md:min-w-[110px]">
              <div className="text-[#E60067] mb-1">
                <TrendingUp className="w-3.5 h-3.5 md:w-4 md:h-4 stroke-[2.5]" />
              </div>
              <span className="text-[9px] md:text-[10px] font-bold text-[#111111]">Profile Strength</span>
              <span className="text-[8px] md:text-[9px] text-[#E60067] font-semibold mt-0.5">Strong</span>
              <div className="flex gap-0.5 mt-2 w-full">
                <div className="h-1 flex-1 bg-[#E60067] rounded-full"></div>
                <div className="h-1 flex-1 bg-[#E60067] rounded-full"></div>
                <div className="h-1 flex-1 bg-[#E60067] rounded-full"></div>
                <div className="h-1 flex-1 bg-gray-100 rounded-full"></div>
              </div>
            </div>

            {/* Geometric Accent Scatter Dot Pattern */}
            <div className="absolute right-[-20px] top-[15%] opacity-20 pointer-events-none -z-10">
              <div className="grid grid-cols-4 gap-2">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#E60067]"></div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </header>
    </>
  );
}


