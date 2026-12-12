import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import ProjectCard from '../components/cards/ProjectCard';
import SearchBar from '../components/common/SearchBar';
import FilterPanel from '../components/common/FilterPanel';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ProjectDetailModal from '../components/modals/ProjectDetailModal';
import ApplyProjectModal from '../components/modals/ApplyProjectModal';

import { projectService } from '../api/projectService';
import { Compass, Filter, PlusCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ExploreProjectsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialSearch);

  const [selectedDomain, setSelectedDomain] = useState('All');
  const [selectedTech, setSelectedTech] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');

  const [selectedProject, setSelectedProject] = useState(null);
  const [applyingProject, setApplyingProject] = useState(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const data = await projectService.getProjects({
        search: search.trim() || undefined,
        domain: selectedDomain !== 'All' ? selectedDomain : undefined,
        technology: selectedTech !== 'All' ? selectedTech : undefined,
        difficulty: selectedDifficulty !== 'All' ? selectedDifficulty : undefined
      });
      setProjects(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [search, selectedDomain, selectedTech, selectedDifficulty]);

  // Extract distinct domains and technologies from list
  const domains = [
    'Healthcare AI',
    'CleanTech & IoT',
    'EdTech',
    'Web3 & Blockchain',
    'FinTech',
    'AgriTech & Robotics'
  ];

  const technologies = [
    'React',
    'Python',
    'FastAPI',
    'PyTorch',
    'Node.js',
    'Solidity',
    'ESP32',
    'Tailwind CSS',
    'WebRTC',
    'TypeScript'
  ];

  const handleResetFilters = () => {
    setSelectedDomain('All');
    setSelectedTech('All');
    setSelectedDifficulty('All');
    setSearch('');
    setSearchParams({});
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
                <Compass className="w-5 h-5 text-indigo-600" />
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Explore Active Projects
                </h1>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Discover student-led initiatives across campuses and apply to join open engineering or design positions.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="lg:hidden inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-700"
              >
                <Filter className="w-3.5 h-3.5 text-indigo-600" />
                <span>Filters</span>
              </button>

              <Link
                to="/create-project"
                className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-600/20 transition-all shrink-0"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Post Project</span>
              </Link>
            </div>
          </div>

          {/* Search bar */}
          <div className="max-w-2xl">
            <SearchBar
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects by keywords, tech (e.g. PyTorch, React), or domain..."
              onClear={() => setSearch('')}
            />
          </div>

          {/* Main Grid: Filters + Project Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
            
            {/* Filter sidebar (Desktop + toggleable on mobile) */}
            <div className={`lg:block ${showMobileFilters ? 'block' : 'hidden'} lg:col-span-1`}>
              <FilterPanel
                domains={domains}
                technologies={technologies}
                selectedDomain={selectedDomain}
                selectedTech={selectedTech}
                selectedDifficulty={selectedDifficulty}
                onDomainChange={setSelectedDomain}
                onTechChange={setSelectedTech}
                onDifficultyChange={setSelectedDifficulty}
                onReset={handleResetFilters}
              />
            </div>

            {/* Projects Grid */}
            <div className="lg:col-span-3 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500 px-1">
                <span>
                  Showing <strong className="text-slate-900">{projects.length}</strong> matching projects
                </span>
                {(selectedDomain !== 'All' || selectedDifficulty !== 'All' || selectedTech !== 'All' || search) && (
                  <button
                    onClick={handleResetFilters}
                    className="text-indigo-600 hover:text-indigo-800 font-semibold"
                  >
                    Clear all filters
                  </button>
                )}
              </div>

              {loading ? (
                <LoadingSpinner size="lg" text="Searching for projects..." />
              ) : projects.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-xs space-y-3">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    No matching projects found
                  </h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Try adjusting your search criteria, reset the filters, or be the first to post a new project in this domain!
                  </p>
                  <div className="pt-2 flex justify-center gap-3">
                    <button
                      onClick={handleResetFilters}
                      className="text-xs font-semibold px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700"
                    >
                      Reset Filters
                    </button>
                    <Link
                      to="/create-project"
                      className="text-xs font-bold px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
                    >
                      Create Project
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {projects.map((proj) => (
                    <ProjectCard
                      key={proj.id}
                      project={proj}
                      onViewDetails={(p) => setSelectedProject(p)}
                      onApply={(p) => setApplyingProject(p)}
                    />
                  ))}
                </div>
              )}
            </div>

          </div>

        </main>
      </div>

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
          fetchProjects();
        }}
      />
    </div>
  );
};

export default ExploreProjectsPage;
