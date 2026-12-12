import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import ProjectCard from '../components/cards/ProjectCard';
import ProjectDetailModal from '../components/modals/ProjectDetailModal';
import ApplyProjectModal from '../components/modals/ApplyProjectModal';
import { initialProjects } from '../mock/mockData';
import { 
  Sparkles, 
  ArrowRight, 
  Search, 
  Users, 
  Rocket, 
  CheckCircle2, 
  Layers, 
  Cpu, 
  Award, 
  Zap, 
  ShieldCheck, 
  Compass,
  Star,
  Quote
} from 'lucide-react';

export const LandingPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [applyingProject, setApplyingProject] = useState(null);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/projects?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/projects');
    }
  };

  const stats = [
    { value: '5,000+', label: 'Active Students', sub: 'From 120+ Universities' },
    { value: '850+', label: 'Projects Initiated', sub: 'Across 14 technical domains' },
    { value: '94%', label: 'Match Satisfaction', sub: 'Verified peer ratings' },
    { value: '₹4.2M', label: 'Grant & Hackathon Wins', sub: 'Built by ProjectMitra teams' },
  ];

  const steps = [
    {
      num: '01',
      title: 'Post or Discover a Project',
      desc: 'Define your vision, required tech stack, and specific role openings—or browse curated capstone ideas, hackathon prompts, and research proposals.',
      icon: Compass,
      color: 'indigo'
    },
    {
      num: '02',
      title: 'Smart Skill Matching',
      desc: 'Our intelligent matching algorithm pairs you with complementary teammates based on demonstrated technical skills, academic focus, and interests.',
      icon: Users,
      color: 'purple'
    },
    {
      num: '03',
      title: 'Collaborate & Ship Together',
      desc: 'Leverage built-in team workspaces, sprint task boards, real-time activity tracking, and project showcase portfolios to launch your product.',
      icon: Rocket,
      color: 'emerald'
    }
  ];

  const features = [
    {
      title: 'Cross-Campus Matchmaking',
      desc: 'Break out of your campus bubble. Connect with ML engineers from IITs, designers from NID, and cloud architects from NITs.',
      icon: Users,
      tag: 'Networking'
    },
    {
      title: 'AI Project Idea Generator',
      desc: 'Stuck on what to build? Prompt our AI with your preferred domain, technologies, and difficulty to generate complete project architecture blueprints.',
      icon: Sparkles,
      tag: 'GenAI Tool'
    },
    {
      title: 'Integrated Team Workspaces',
      desc: 'Manage tasks, track progress sprints, assign team roles, and keep everyone aligned from ideation to production deployment.',
      icon: Layers,
      tag: 'Productivity'
    },
    {
      title: 'Verified Project Credentials',
      desc: 'Showcase completed projects with role contribution verifications to stand out for internships and full-time engineering roles.',
      icon: ShieldCheck,
      tag: 'Career Growth'
    }
  ];

  const testimonials = [
    {
      quote: "Finding a dedicated frontend lead who actually understands Tailwind and Framer Motion was impossible in my college. On ProjectMitra, I found Priya within 48 hours, and we ended up winning 1st place in Smart India Hackathon!",
      author: "Aarav Sharma",
      role: "3rd Year, Computer Science",
      college: "Delhi Technological University",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
    },
    {
      quote: "Our final-year capstone project required a deep learning specialist and an IoT hardware engineer. ProjectMitra matched our exact technical requisites without endless WhatsApp group spam.",
      author: "Ananya Verma",
      role: "4th Year, AI & Data Science",
      college: "IIT Bombay",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250"
    },
    {
      quote: "The AI Project Idea Generator alone is worth gold. It suggested a microgrid optimization project with full architecture that became our university's funded research paper.",
      author: "Rohan Deshmukh",
      role: "3rd Year, ECE",
      college: "BITS Pilani",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden hero-gradient pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-slate-200/60 bg-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 shadow-xs text-xs font-semibold text-indigo-700 mb-6 animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-ping" />
            <span>The Premier Smart Student Collaboration Platform</span>
          </div>

          {/* Main Title & Tagline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-[1.12]">
            Find Your Team. <br />
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-600 bg-clip-text text-transparent">
              Build Your Ideas.
            </span> <br />
            Create Your Future.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Stop letting brilliant concepts die as solo shower thoughts. ProjectMitra connects ambitious student developers, designers, and researchers to ship real-world capstones and hackathon triumphs.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold bg-indigo-600 text-white px-7 py-3.5 rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/35 transition-all duration-200 group"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold bg-white text-slate-800 border border-slate-200 px-7 py-3.5 rounded-2xl hover:bg-slate-50 hover:border-slate-300 shadow-xs transition-all duration-200"
            >
              <Compass className="w-4 h-4 text-indigo-600" />
              <span>Explore Projects</span>
            </Link>

            <Link
              to="/teammates"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold bg-white text-slate-800 border border-slate-200 px-7 py-3.5 rounded-2xl hover:bg-slate-50 hover:border-slate-300 shadow-xs transition-all duration-200"
            >
              <Users className="w-4 h-4 text-purple-600" />
              <span>Find Teammates</span>
            </Link>
          </div>

          {/* Quick Search bar right inside hero */}
          <div className="mt-12 max-w-2xl mx-auto">
            <form
              onSubmit={handleSearchSubmit}
              className="bg-white p-2 sm:p-2.5 rounded-2xl shadow-xl border border-slate-200/90 flex items-center gap-2 transition-all focus-within:ring-2 focus-within:ring-indigo-500/20"
            >
              <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Try searching 'Healthcare AI', 'React', 'Solidity', or 'IoT'..."
                className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 focus:outline-none px-2"
              />
              <button
                type="submit"
                className="bg-indigo-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors shrink-0 shadow-xs"
              >
                Search Projects
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-400">Popular:</span>
              {['Healthcare AI', 'CleanTech', 'EdTech', 'Solidity', 'WebRTC', 'Robotics'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => navigate(`/projects?search=${encodeURIComponent(tag)}`)}
                  className="bg-white/80 hover:bg-white text-slate-600 hover:text-indigo-600 px-2.5 py-1 rounded-lg border border-slate-200/80 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS SECTION */}
      <section className="bg-white py-12 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
            {stats.map((stat, i) => (
              <div key={i} className="pt-4 sm:pt-0">
                <p className="text-3xl sm:text-4xl font-extrabold text-indigo-600 tracking-tight">
                  {stat.value}
                </p>
                <p className="text-sm font-bold text-slate-800 mt-1">{stat.label}</p>
                <p className="text-xs text-slate-400 mt-0.5">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
              Seamless Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
              How ProjectMitra Works
            </h2>
            <p className="text-sm text-slate-600 mt-3">
              Go from idea scratchpad to functional MVP with the right team beside you in three streamlined stages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-200 relative group"
                >
                  <span className="text-4xl font-black text-slate-100 absolute top-6 right-6 select-none group-hover:text-indigo-100 transition-colors">
                    {step.num}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS SHOWCASE */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
                Trending Opportunities
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
                Featured Projects Recruiting Now
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Explore real projects posted by verified student leads actively seeking teammates.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors shrink-0"
            >
              <span>View all projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {initialProjects.slice(0, 3).map((proj) => (
              <ProjectCard
                key={proj.id}
                project={proj}
                onViewDetails={(p) => setSelectedProject(p)}
                onApply={(p) => setApplyingProject(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM FEATURES GRID */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
              Built For Serious Builders
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Why Students Choose ProjectMitra
            </h2>
            <p className="text-sm text-slate-600 mt-3">
              Engineered with the speed of Linear, the clarity of Notion, and the networking power of modern professional platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
                      {feat.tag}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-800 my-4">
                      <Icon className="w-5 h-5 text-indigo-600" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
              Student Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Trusted by Top Student Innovators
            </h2>
            <p className="text-sm text-slate-600 mt-3">
              Hear from peers who found their hackathon crews, capstone partners, and co-founders here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-3xl p-7 border border-slate-200/80 flex flex-col justify-between relative"
              >
                <div>
                  <Quote className="w-8 h-8 text-indigo-200 mb-3" />
                  <p className="text-xs text-slate-700 italic leading-relaxed mb-6">
                    "{t.quote}"
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-200/60">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{t.author}</h4>
                    <p className="text-[11px] text-slate-500">{t.role}</p>
                    <p className="text-[10px] text-indigo-600 font-semibold">{t.college}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA BANNER */}
      <section className="py-20 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-800/60 border border-indigo-700/60 text-xs font-semibold text-indigo-300 mb-6">
            <Zap className="w-3.5 h-3.5 text-indigo-400" />
            <span>Join 5,000+ Students Building the Future</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Ready to Build Something Extraordinary?
          </h2>

          <p className="mt-4 text-sm sm:text-base text-indigo-200 max-w-xl mx-auto leading-relaxed">
            Register your student profile in less than two minutes. Discover high-caliber projects or launch your own dream team today.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold bg-white text-indigo-900 px-8 py-3.5 rounded-2xl hover:bg-indigo-50 shadow-lg shadow-black/30 transition-all duration-200"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold bg-indigo-800/80 text-white border border-indigo-700 px-8 py-3.5 rounded-2xl hover:bg-indigo-700/80 transition-all duration-200"
            >
              <span>Explore Active Projects</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Modals */}
      <ProjectDetailModal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
        onApply={(p) => setApplyingProject(p)}
      />

      <ApplyProjectModal
        isOpen={!!applyingProject}
        onClose={() => setApplyingProject(null)}
        project={applyingProject}
        onApplied={() => {
          setSelectedProject(null);
        }}
      />

      <Footer />
    </div>
  );
};

export default LandingPage;
