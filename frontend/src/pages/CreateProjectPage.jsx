import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import SkillBadge from '../components/common/SkillBadge';
import { projectService } from '../api/projectService';
import { useNotifications } from '../context/NotificationContext';

import { 
  PlusCircle, 
  Sparkles, 
  Layers, 
  Calendar, 
  Users, 
  AlertCircle, 
  CheckCircle2, 
  Plus,
  ArrowRight
} from 'lucide-react';

export const CreateProjectPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useNotifications();

  // If redirected from AI generator with prefilled data:
  const prefill = location.state?.aiBlueprint || {};

  const [title, setTitle] = useState(prefill.title || '');
  const [description, setDescription] = useState(prefill.solution || '');
  const [problemStatement, setProblemStatement] = useState(prefill.problemStatement || '');
  const [domain, setDomain] = useState(prefill.domain || 'Healthcare AI');
  const [difficultyLevel, setDifficultyLevel] = useState(prefill.difficulty || 'Intermediate');
  const [requiredTeamSize, setRequiredTeamSize] = useState(3);
  const [deadline, setDeadline] = useState('2026-12-31');

  const [technologies, setTechnologies] = useState(
    prefill.technologies || ['React', 'FastAPI', 'Python']
  );
  const [techInput, setTechInput] = useState('');

  const [requiredSkills, setRequiredSkills] = useState(['Frontend', 'API Design', 'Machine Learning']);
  const [skillInput, setSkillInput] = useState('');

  const [rolesAvailable, setRolesAvailable] = useState(['Frontend Lead', 'Backend Engineer']);
  const [roleInput, setRoleInput] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const domains = [
    'Healthcare AI',
    'CleanTech & IoT',
    'EdTech',
    'Web3 & Blockchain',
    'FinTech',
    'AgriTech & Robotics',
    'Cybersecurity',
    'Developer Tooling',
    'Smart Campus'
  ];

  const handleAddTech = (e) => {
    e.preventDefault();
    if (techInput.trim() && !technologies.includes(techInput.trim())) {
      setTechnologies([...technologies, techInput.trim()]);
      setTechInput('');
    }
  };

  const handleRemoveTech = (item) => {
    setTechnologies(technologies.filter((t) => t !== item));
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (skillInput.trim() && !requiredSkills.includes(skillInput.trim())) {
      setRequiredSkills([...requiredSkills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (item) => {
    setRequiredSkills(requiredSkills.filter((s) => s !== item));
  };

  const handleAddRole = (e) => {
    e.preventDefault();
    if (roleInput.trim() && !rolesAvailable.includes(roleInput.trim())) {
      setRolesAvailable([...rolesAvailable, roleInput.trim()]);
      setRoleInput('');
    }
  };

  const handleRemoveRole = (item) => {
    setRolesAvailable(rolesAvailable.filter((r) => r !== item));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Please provide a project title');
      return;
    }
    if (!problemStatement.trim()) {
      setError('Please define the problem statement');
      return;
    }
    if (!description.trim()) {
      setError('Please describe your proposed solution');
      return;
    }
    if (technologies.length === 0) {
      setError('Please specify at least one technology in your stack');
      return;
    }
    if (rolesAvailable.length === 0) {
      setError('Please specify at least one role you are recruiting for');
      return;
    }

    setLoading(true);
    try {
      const created = await projectService.createProject({
        title: title.trim(),
        description: description.trim(),
        problemStatement: problemStatement.trim(),
        domain,
        technologies,
        difficultyLevel,
        requiredTeamSize: Number(requiredTeamSize),
        requiredSkills,
        rolesAvailable,
        deadline
      });

      showToast(`Project "${created.title}" successfully published!`, 'success');
      navigate('/projects');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to create project. Please verify all fields.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-x-hidden">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-2 border-b border-slate-200/80">
            <div>
              <div className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-indigo-600" />
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Post a New Project
                </h1>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Define your vision, assemble a cross-campus dream team, and manage your project lifecycle.
              </p>
            </div>
            {prefill.title && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                Prefilled from AI Generator
              </span>
            )}
          </div>

          {error && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
            
            {/* Core Info Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                1. Project Identity & Scope
              </h3>

              {/* Title */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., EcoTrack: Campus IoT Carbon Footprint Monitor"
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                />
              </div>

              {/* Domain & Difficulty Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Domain / Field *
                  </label>
                  <select
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    {domains.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Difficulty Level *
                  </label>
                  <select
                    value={difficultyLevel}
                    onChange={(e) => setDifficultyLevel(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="Beginner">Beginner (1st/2nd Year Friendly)</option>
                    <option value="Intermediate">Intermediate (Fullstack / Standard Hackathon)</option>
                    <option value="Advanced">Advanced (Capstone / Research / Complex AI / Web3)</option>
                  </select>
                </div>
              </div>

              {/* Problem Statement */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Problem Statement *
                </label>
                <textarea
                  required
                  rows={3}
                  value={problemStatement}
                  onChange={(e) => setProblemStatement(e.target.value)}
                  placeholder="Clearly explain the real-world challenge or inefficiency this project solves..."
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Proposed Solution & Key Features *
                </label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detail your system architecture, user workflows, and core deliverables..."
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                />
              </div>
            </div>

            {/* Tech Stack & Skills Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                2. Tech Stack & Required Competencies
              </h3>

              {/* Technologies */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Technologies Planned *
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {technologies.map((t) => (
                    <SkillBadge key={t} name={t} size="sm" onRemove={handleRemoveTech} />
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    placeholder="Type technology (e.g. Next.js, Redis, PyTorch) and press Add..."
                    className="flex-1 text-xs p-2.5 rounded-xl border border-slate-200"
                  />
                  <button
                    type="button"
                    onClick={handleAddTech}
                    className="text-xs font-semibold px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
                  >
                    Add Tech
                  </button>
                </div>
              </div>

              {/* Required Skills */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Required Competencies
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {requiredSkills.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100"
                    >
                      <span>{s}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(s)}
                        className="hover:text-rose-600 ml-1"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    placeholder="Type skill (e.g. REST APIs, Computer Vision, Figma) and press Add..."
                    className="flex-1 text-xs p-2.5 rounded-xl border border-slate-200"
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="text-xs font-semibold px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
                  >
                    Add Skill
                  </button>
                </div>
              </div>
            </div>

            {/* Team Roles & Timeline Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                3. Team Roles & Timeline
              </h3>

              {/* Roles Available */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Open Role Positions *
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {rolesAvailable.map((r) => (
                    <span
                      key={r}
                      className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200"
                    >
                      <span>{r}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveRole(r)}
                        className="hover:text-rose-600 ml-1"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={roleInput}
                    onChange={(e) => setRoleInput(e.target.value)}
                    placeholder="Type role title (e.g. Lead Frontend Dev, ML Pipeline Engineer)..."
                    className="flex-1 text-xs p-2.5 rounded-xl border border-slate-200"
                  />
                  <button
                    type="button"
                    onClick={handleAddRole}
                    className="text-xs font-semibold px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
                  >
                    Add Role
                  </button>
                </div>
              </div>

              {/* Team Size & Deadline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Target Team Size (2 - 8 Members) *
                  </label>
                  <input
                    type="number"
                    min="2"
                    max="8"
                    required
                    value={requiredTeamSize}
                    onChange={(e) => setRequiredTeamSize(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Project Target Deadline *
                  </label>
                  <input
                    type="date"
                    required
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>
            </div>

            {/* Submit Action */}
            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="text-xs font-semibold px-5 py-3 rounded-2xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 text-xs font-bold px-7 py-3 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-600/20 transition-all disabled:opacity-50"
              >
                {loading ? (
                  <span>Publishing Project...</span>
                ) : (
                  <>
                    <span>Publish Project & Launch Workspace</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

          </form>

        </main>
      </div>
    </div>
  );
};

export default CreateProjectPage;
