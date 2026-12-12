import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import SkillBadge from '../components/common/SkillBadge';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { projectService } from '../api/projectService';
import { useNotifications } from '../context/NotificationContext';

import { 
  Sparkles, 
  Wand2, 
  Layers, 
  Cpu, 
  CheckCircle2, 
  ArrowRight, 
  Rocket, 
  RotateCcw,
  Zap,
  Lightbulb,
  FileCode
} from 'lucide-react';

export const AiIdeaGeneratorPage = () => {
  const navigate = useNavigate();
  const { showToast } = useNotifications();

  const [domain, setDomain] = useState('Healthcare AI');
  const [selectedTechs, setSelectedTechs] = useState(['Python', 'FastAPI', 'React', 'PyTorch']);
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [loading, setLoading] = useState(false);
  const [generatedIdeas, setGeneratedIdeas] = useState([]);

  const domains = [
    'Healthcare AI',
    'CleanTech & Sustainability',
    'EdTech & Student Tools',
    'Web3 & Blockchain',
    'FinTech & Commerce',
    'AgriTech & Robotics',
    'Smart Campus Automation'
  ];

  const availableTechs = [
    'React',
    'Python',
    'FastAPI',
    'PyTorch',
    'TensorFlow',
    'Node.js',
    'Solidity',
    'ESP32',
    'Tailwind CSS',
    'WebRTC',
    'Docker',
    'PostgreSQL',
    'Redis',
    'OpenCV'
  ];

  const toggleTech = (tech) => {
    if (selectedTechs.includes(tech)) {
      setSelectedTechs(selectedTechs.filter((t) => t !== tech));
    } else {
      setSelectedTechs([...selectedTechs, tech]);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setGeneratedIdeas([]);

    try {
      // Simulate real AI synthesis with a realistic delay
      const ideas = await projectService.generateAiIdeas(domain, selectedTechs, difficulty);
      setTimeout(() => {
        setGeneratedIdeas(ideas);
        setLoading(false);
        showToast('Generated tailored project blueprints!', 'success');
      }, 700);
    } catch (err) {
      console.error(err);
      setLoading(false);
      showToast('Error generating ideas', 'error');
    }
  };

  const handleTurnIntoProject = (idea) => {
    navigate('/create-project', {
      state: {
        aiBlueprint: {
          title: idea.title,
          solution: idea.solution,
          problemStatement: idea.problemStatement,
          domain: idea.domain,
          difficulty: idea.difficulty,
          technologies: idea.technologies
        }
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-x-hidden">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  AI Project Idea Generator
                </h1>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Synthesize high-impact capstone, hackathon, and research ideas tailored to your technical skills and domain interests.
              </p>
            </div>
          </div>

          {/* Generator Inputs Form */}
          <form
            onSubmit={handleGenerate}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6"
          >
            {/* Domain Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                1. Select Target Domain
              </label>
              <div className="flex flex-wrap gap-2">
                {domains.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDomain(d)}
                    className={`text-xs px-3.5 py-2 rounded-xl font-semibold border transition-all ${
                      domain === d
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-600/25'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Tech Stack Multiselect */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                  2. Select Desired Tech Stack
                </label>
                <span className="text-[11px] text-slate-400">
                  {selectedTechs.length} selected
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {availableTechs.map((tech) => {
                  const isChecked = selectedTechs.includes(tech);
                  return (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => toggleTech(tech)}
                      className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
                        isChecked
                          ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {isChecked ? `✓ ${tech}` : tech}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Difficulty Level */}
            <div>
              <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                3. Project Complexity Level
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'Beginner', desc: 'Hackathon MVP / Mini-Project' },
                  { id: 'Intermediate', desc: 'Semester Capstone / Fullstack SaaS' },
                  { id: 'Advanced', desc: 'Research Paper / Production Architecture' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDifficulty(item.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      difficulty === item.id
                        ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <p className="text-xs font-bold">{item.id}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs font-bold px-8 py-3.5 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-600/25 transition-all disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Wand2 className="w-4 h-4 animate-spin" />
                    <span>Synthesizing Project Architectures...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" />
                    <span>Generate Project Blueprints</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Generated Ideas Section */}
          {loading && (
            <div className="py-12">
              <LoadingSpinner size="lg" text="Analyzing university curricula & current tech industry trends..." />
            </div>
          )}

          {!loading && generatedIdeas.length > 0 && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-amber-500" />
                  <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                    Synthesized Project Blueprints
                  </h2>
                </div>
                <span className="text-xs text-slate-500">
                  Ready to be converted into active team recruitments
                </span>
              </div>

              <div className="space-y-6">
                {generatedIdeas.map((idea, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md space-y-5 relative overflow-hidden"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-100 uppercase tracking-wider">
                            {idea.domain}
                          </span>
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                            {idea.difficulty} Level
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold text-slate-900 mt-2">
                          {idea.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleTurnIntoProject(idea)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shrink-0 transition-all"
                      >
                        <Rocket className="w-3.5 h-3.5" />
                        <span>Turn into Project</span>
                      </button>
                    </div>

                    {/* Problem Statement Box */}
                    <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80">
                      <span className="text-[11px] font-bold text-amber-900 uppercase tracking-wider block mb-1">
                        Problem Statement:
                      </span>
                      <p className="text-xs text-amber-950/90 leading-relaxed">
                        {idea.problemStatement}
                      </p>
                    </div>

                    {/* Proposed Solution */}
                    <div>
                      <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                        Proposed Solution Architecture:
                      </span>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {idea.solution}
                      </p>
                    </div>

                    {/* Suggested Features List */}
                    <div>
                      <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                        Suggested MVP Core Features:
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {idea.suggestedFeatures.map((feat, fIdx) => (
                          <li
                            key={fIdx}
                            className="flex items-start gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack & Architecture Flow */}
                    <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">
                          Stack:
                        </span>
                        {idea.technologies.map((t, i) => (
                          <SkillBadge key={i} name={t} size="xs" />
                        ))}
                      </div>

                      <div className="text-[11px] text-slate-500 font-mono bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 truncate max-w-md">
                        {idea.architecture}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default AiIdeaGeneratorPage;
