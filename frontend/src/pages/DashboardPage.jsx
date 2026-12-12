import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import DashboardStats from '../components/common/DashboardStats';
import ProjectCard from '../components/cards/ProjectCard';
import StudentCard from '../components/cards/StudentCard';
import NotificationCard from '../components/common/NotificationCard';
import ProjectDetailModal from '../components/modals/ProjectDetailModal';
import ApplyProjectModal from '../components/modals/ApplyProjectModal';
import ConnectStudentModal from '../components/modals/ConnectStudentModal';
import LoadingSpinner from '../components/common/LoadingSpinner';

import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { projectService } from '../api/projectService';
import { studentService } from '../api/studentService';
import { teamService } from '../api/teamService';
import { applicationService } from '../api/applicationService';

import { 
  Sparkles, 
  ArrowRight, 
  PlusCircle, 
  Compass, 
  Users, 
  Briefcase,
  Bell,
  Clock,
  Layers
} from 'lucide-react';

export const DashboardPage = () => {
  const { user } = useAuth();
  const { notifications, markRead } = useNotifications();

  const [loading, setLoading] = useState(true);
  const [recommendedProjects, setRecommendedProjects] = useState([]);
  const [recommendedTeammates, setRecommendedTeammates] = useState([]);
  const [teams, setTeams] = useState([]);
  const [applications, setApplications] = useState({ received: [], sent: [] });

  const [selectedProject, setSelectedProject] = useState(null);
  const [applyingProject, setApplyingProject] = useState(null);
  const [connectingStudent, setConnectingStudent] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [recProjects, recStudents, myTeams, myApps] = await Promise.all([
        projectService.getRecommendedProjects(),
        studentService.getRecommendedTeammates(),
        teamService.getMyTeams(),
        applicationService.getApplications()
      ]);
      setRecommendedProjects(recProjects);
      setRecommendedTeammates(recStudents);
      setTeams(myTeams);
      setApplications(myApps);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const totalProjectsCount = (recommendedProjects.length || 0) + (teams.length || 0);
  const pendingAppsCount =
    (applications.received?.filter((a) => a.status === 'PENDING').length || 0) +
    (applications.sent?.filter((a) => a.status === 'PENDING').length || 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 overflow-x-hidden">
          
          {/* Welcome Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white p-6 sm:p-8 shadow-md">
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-700/60 border border-indigo-600/70 text-xs font-semibold text-indigo-200 mb-3">
                <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
                <span>Student Innovation Dashboard</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Welcome back, {user?.fullName?.split(' ')[0] || 'Innovator'}! 👋
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-indigo-200/90 leading-relaxed">
                You are currently representing <span className="font-semibold text-white">{user?.collegeName || 'your University'}</span>. Explore active collaborative projects or invite peers with complementary skills to build your next breakthrough idea.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  to="/create-project"
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl bg-white text-indigo-900 hover:bg-indigo-50 shadow-sm transition-all"
                >
                  <PlusCircle className="w-4 h-4 text-indigo-600" />
                  <span>Post New Project</span>
                </Link>
                <Link
                  to="/ai-generator"
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl bg-indigo-700/60 text-white border border-indigo-600 hover:bg-indigo-600/60 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-indigo-300" />
                  <span>AI Idea Generator</span>
                </Link>
              </div>
            </div>

            {/* Subtle decorative background circles */}
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-600/20 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute right-20 top-0 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
          </div>

          {/* Metrics Statistics Grid */}
          <DashboardStats
            totalProjects={totalProjectsCount}
            activeTeams={teams.length}
            pendingApplications={pendingAppsCount}
            skillMatchRate={`${user?.matchScore || 94}%`}
          />

          {loading ? (
            <LoadingSpinner size="lg" text="Loading your personalized dashboard..." />
          ) : (
            <>
              {/* RECOMMENDED PROJECTS */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                      Recommended Projects For You
                    </h2>
                    <p className="text-xs text-slate-500">
                      Curated matching your technical proficiencies in {user?.technicalSkills?.slice(0, 3).join(', ')}
                    </p>
                  </div>
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                  >
                    <span>View all</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {recommendedProjects.map((p) => (
                    <ProjectCard
                      key={p.id}
                      project={p}
                      onViewDetails={(proj) => setSelectedProject(proj)}
                      onApply={(proj) => setApplyingProject(proj)}
                    />
                  ))}
                </div>
              </section>

              {/* RECOMMENDED TEAMMATES */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                      Recommended Teammates
                    </h2>
                    <p className="text-xs text-slate-500">
                      High-affinity students looking to collaborate on hackathons & engineering projects
                    </p>
                  </div>
                  <Link
                    to="/teammates"
                    className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                  >
                    <span>Browse student directory</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {recommendedTeammates.map((s) => (
                    <StudentCard
                      key={s.id}
                      student={s}
                      onConnect={(std) => setConnectingStudent(std)}
                    />
                  ))}
                </div>
              </section>

              {/* ACTIVE TEAMS & RECENT NOTIFICATIONS SPLIT */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Active Teams Quick Overview */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-indigo-600" />
                      <h3 className="text-sm font-bold text-slate-900">Your Active Team Workspaces</h3>
                    </div>
                    <Link
                      to="/my-teams"
                      className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                      Manage
                    </Link>
                  </div>

                  {teams.length === 0 ? (
                    <div className="text-center py-8 text-xs text-slate-400">
                      No active teams yet. Create a project or apply to join an existing team!
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {teams.map((tm) => (
                        <div
                          key={tm.id}
                          className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 hover:bg-indigo-50/30 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                              {tm.projectName}
                            </h4>
                            <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100 shrink-0">
                              {tm.progressPercentage}% Complete
                            </span>
                          </div>

                          <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2.5 overflow-hidden">
                            <div
                              className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                              style={{ width: `${tm.progressPercentage}%` }}
                            />
                          </div>

                          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
                            <div className="flex items-center -space-x-1.5">
                              {tm.members?.map((m, i) => (
                                <img
                                  key={i}
                                  src={m.avatar}
                                  alt={m.name}
                                  title={`${m.name} (${m.role})`}
                                  className="w-5 h-5 rounded-full object-cover border-2 border-white ring-1 ring-slate-200"
                                />
                              ))}
                              <span className="pl-2 font-medium text-slate-600">
                                {tm.members?.length} members
                              </span>
                            </div>
                            <span className="text-slate-400">Due {tm.deadline}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Recent Notifications Feed */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-indigo-600" />
                      <h3 className="text-sm font-bold text-slate-900">Recent Notifications</h3>
                    </div>
                    <Link
                      to="/applications"
                      className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                      Applications
                    </Link>
                  </div>

                  <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                    {notifications.length === 0 ? (
                      <div className="text-center py-8 text-xs text-slate-400">
                        No notifications to display.
                      </div>
                    ) : (
                      notifications.slice(0, 4).map((notif) => (
                        <NotificationCard
                          key={notif.id}
                          notification={notif}
                          onMarkRead={markRead}
                        />
                      ))
                    )}
                  </div>
                </div>

              </div>
            </>
          )}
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
          fetchDashboardData();
        }}
      />

      <ConnectStudentModal
        isOpen={!!connectingStudent}
        onClose={() => setConnectingStudent(null)}
        student={connectingStudent}
      />
    </div>
  );
};

export default DashboardPage;
