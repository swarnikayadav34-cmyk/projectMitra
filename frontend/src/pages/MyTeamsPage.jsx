import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Modal from '../components/common/Modal';
import { teamService } from '../api/teamService';
import { useNotifications } from '../context/NotificationContext';

import { 
  Briefcase, 
  Users, 
  CheckCircle2, 
  Clock, 
  Plus, 
  AlertCircle, 
  ArrowRight, 
  Check, 
  Sparkles,
  ChevronRight,
  Calendar,
  Layers,
  Activity
} from 'lucide-react';

export const MyTeamsPage = () => {
  const [teams, setTeams] = useState([]);
  const [selectedTeamId, setSelectedTeamId] = useState(null);
  const [loading, setLoading] = useState(true);

  // New task modal state
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskAssignee, setTaskAssignee] = useState('');
  const [taskPriority, setTaskPriority] = useState('Medium');

  const { showToast } = useNotifications();

  const fetchTeams = async () => {
    setLoading(true);
    try {
      const data = await teamService.getMyTeams();
      setTeams(data);
      if (data.length > 0 && !selectedTeamId) {
        setSelectedTeamId(data[0].id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const activeTeam = teams.find((t) => t.id === selectedTeamId) || teams[0];

  const handleStatusChange = async (taskId, newStatus) => {
    if (!activeTeam) return;
    try {
      await teamService.updateTaskStatus(activeTeam.id, taskId, newStatus);
      showToast(`Task status updated to ${newStatus}`, 'success');
      // Refresh teams to update tasks and progress %
      const refreshed = await teamService.getMyTeams();
      setTeams(refreshed);
    } catch (err) {
      console.error(err);
      showToast('Failed to update task status', 'error');
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) {
      showToast('Please provide a task title', 'error');
      return;
    }

    try {
      await teamService.addTask(activeTeam.id, {
        title: taskTitle.trim(),
        assignee: taskAssignee || activeTeam.members[0]?.name || 'Unassigned',
        priority: taskPriority,
        status: 'To-Do'
      });
      showToast('Task added to sprint board!', 'success');
      setIsTaskModalOpen(false);
      setTaskTitle('');
      const refreshed = await teamService.getMyTeams();
      setTeams(refreshed);
    } catch (err) {
      console.error(err);
      showToast('Failed to add task', 'error');
    }
  };

  const getPriorityBadge = (priority = 'Medium') => {
    switch (priority.toLowerCase()) {
      case 'urgent':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'high':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'medium':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const todoTasks = activeTeam?.tasks?.filter((t) => t.status === 'To-Do') || [];
  const inProgressTasks = activeTeam?.tasks?.filter((t) => t.status === 'In Progress') || [];
  const completedTasks = activeTeam?.tasks?.filter((t) => t.status === 'Completed') || [];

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
                <Briefcase className="w-5 h-5 text-indigo-600" />
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Team Workspaces & Sprints
                </h1>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Collaborate with peers, manage milestone deliverables, and track project roadmap completion.
              </p>
            </div>

            {activeTeam && (
              <button
                type="button"
                onClick={() => setIsTaskModalOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-600/20 transition-all shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add Team Task</span>
              </button>
            )}
          </div>

          {loading ? (
            <LoadingSpinner size="lg" text="Loading team workspaces..." />
          ) : teams.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-xs space-y-4">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                You are not in any active teams yet
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Start by creating your own project workspace or applying to join existing student projects in Explore Projects.
              </p>
            </div>
          ) : (
            <>
              {/* Team Selector Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-1">
                {teams.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTeamId(t.id)}
                    className={`px-4 py-2.5 rounded-2xl border text-xs font-bold transition-all shrink-0 flex items-center gap-2 ${
                      t.id === activeTeam?.id
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-600/20'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span>{t.projectName}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                      t.id === activeTeam?.id ? 'bg-indigo-700 text-indigo-100' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {t.progressPercentage}%
                    </span>
                  </button>
                ))}
              </div>

              {/* Active Team Overview Banner */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
                      {activeTeam.domain}
                    </span>
                    <h2 className="text-lg font-bold text-slate-900 mt-1">
                      {activeTeam.projectName}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                      {activeTeam.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-start md:items-end shrink-0">
                    <span className="text-xs font-semibold text-slate-500">
                      Project Completion
                    </span>
                    <span className="text-2xl font-extrabold text-indigo-600 tracking-tight">
                      {activeTeam.progressPercentage}%
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Target deadline: {activeTeam.deadline}
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${activeTeam.progressPercentage}%` }}
                  />
                </div>
              </div>

              {/* Team Members List */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-indigo-600" />
                    <h3 className="text-sm font-bold text-slate-900">
                      Team Roster ({activeTeam.members?.length || 0} Members)
                    </h3>
                  </div>
                  <span className="text-xs text-slate-500">
                    Lead: <strong className="text-slate-800">{activeTeam.lead}</strong>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {activeTeam.members?.map((m) => (
                    <div
                      key={m.id}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3"
                    >
                      <img
                        src={m.avatar}
                        alt={m.name}
                        className="w-10 h-10 rounded-xl object-cover border border-slate-200"
                      />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-slate-900 truncate">{m.name}</h4>
                        <p className="text-[11px] font-semibold text-indigo-600 truncate">{m.role}</p>
                        <p className="text-[10px] text-slate-400 truncate">{m.college}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SPRINT TASK BOARD (Kanban style columns) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-indigo-600" />
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                      Sprint Task Board
                    </h3>
                  </div>
                  <span className="text-xs text-slate-500">
                    Click status badges to move tasks between stages
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  
                  {/* TO-DO COLUMN */}
                  <div className="bg-slate-100/70 rounded-3xl p-4 border border-slate-200/70 space-y-3">
                    <div className="flex items-center justify-between px-2">
                      <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        To-Do
                      </span>
                      <span className="text-xs font-bold bg-white px-2 py-0.5 rounded-full text-slate-600 border border-slate-200">
                        {todoTasks.length}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {todoTasks.length === 0 ? (
                        <div className="p-4 text-center text-xs text-slate-400 bg-white/60 rounded-2xl border border-dashed border-slate-200">
                          No pending tasks
                        </div>
                      ) : (
                        todoTasks.map((t) => (
                          <div
                            key={t.id}
                            className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs space-y-2.5"
                          >
                            <div className="flex items-start justify-between gap-1">
                              <h5 className="text-xs font-bold text-slate-900 leading-snug">
                                {t.title}
                              </h5>
                              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border shrink-0 ${getPriorityBadge(t.priority)}`}>
                                {t.priority}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                              <span>Assignee: <strong className="text-slate-700">{t.assignee}</strong></span>
                              <button
                                onClick={() => handleStatusChange(t.id, 'In Progress')}
                                className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                              >
                                Start →
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* IN PROGRESS COLUMN */}
                  <div className="bg-slate-100/70 rounded-3xl p-4 border border-slate-200/70 space-y-3">
                    <div className="flex items-center justify-between px-2">
                      <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider">
                        In Progress
                      </span>
                      <span className="text-xs font-bold bg-indigo-50 px-2 py-0.5 rounded-full text-indigo-600 border border-indigo-200">
                        {inProgressTasks.length}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {inProgressTasks.length === 0 ? (
                        <div className="p-4 text-center text-xs text-slate-400 bg-white/60 rounded-2xl border border-dashed border-slate-200">
                          No active tasks
                        </div>
                      ) : (
                        inProgressTasks.map((t) => (
                          <div
                            key={t.id}
                            className="bg-white p-3.5 rounded-2xl border border-indigo-200 shadow-2xs space-y-2.5 ring-1 ring-indigo-500/10"
                          >
                            <div className="flex items-start justify-between gap-1">
                              <h5 className="text-xs font-bold text-slate-900 leading-snug">
                                {t.title}
                              </h5>
                              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border shrink-0 ${getPriorityBadge(t.priority)}`}>
                                {t.priority}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                              <span>Assignee: <strong className="text-slate-700">{t.assignee}</strong></span>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleStatusChange(t.id, 'To-Do')}
                                  className="text-[10px] text-slate-400 hover:text-slate-600"
                                >
                                  ← Back
                                </button>
                                <button
                                  onClick={() => handleStatusChange(t.id, 'Completed')}
                                  className="text-[11px] font-bold text-emerald-600 hover:text-emerald-800"
                                >
                                  Complete ✓
                                </button>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* COMPLETED COLUMN */}
                  <div className="bg-slate-100/70 rounded-3xl p-4 border border-slate-200/70 space-y-3">
                    <div className="flex items-center justify-between px-2">
                      <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                        Completed
                      </span>
                      <span className="text-xs font-bold bg-emerald-50 px-2 py-0.5 rounded-full text-emerald-600 border border-emerald-200">
                        {completedTasks.length}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {completedTasks.length === 0 ? (
                        <div className="p-4 text-center text-xs text-slate-400 bg-white/60 rounded-2xl border border-dashed border-slate-200">
                          No tasks completed yet
                        </div>
                      ) : (
                        completedTasks.map((t) => (
                          <div
                            key={t.id}
                            className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs space-y-2 opacity-90"
                          >
                            <div className="flex items-start justify-between gap-1">
                              <h5 className="text-xs font-bold text-slate-700 line-through">
                                {t.title}
                              </h5>
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            </div>
                            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-100">
                              <span>Resolved by {t.assignee}</span>
                              <button
                                onClick={() => handleStatusChange(t.id, 'In Progress')}
                                className="text-[10px] text-slate-400 hover:text-indigo-600"
                              >
                                Reopen
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                </div>
              </div>

              {/* Team Activity Feed */}
              {activeTeam.activities && activeTeam.activities.length > 0 && (
                <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-3">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                    <Activity className="w-4 h-4 text-indigo-600" />
                    <h3 className="text-sm font-bold text-slate-900">
                      Recent Workspace Activity
                    </h3>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {activeTeam.activities.map((act) => (
                      <div key={act.id} className="py-2.5 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-800">{act.user}</span>
                          <span className="text-slate-500">{act.action}</span>
                          <span className="font-medium text-indigo-600">{act.target}</span>
                        </div>
                        <span className="text-[11px] text-slate-400">{act.timestamp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

        </main>
      </div>

      {/* Add Task Modal */}
      <Modal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        title="Add Sprint Task"
        subtitle={`Create a new task for ${activeTeam?.projectName}`}
      >
        <form onSubmit={handleCreateTask} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Task Title *
            </label>
            <input
              type="text"
              required
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="e.g., Integrate WebSocket audio channel for live room"
              className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Assignee
              </label>
              <select
                value={taskAssignee}
                onChange={(e) => setTaskAssignee(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="">Unassigned</option>
                {activeTeam?.members?.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name} ({m.role})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Priority
              </label>
              <select
                value={taskPriority}
                onChange={(e) => setTaskPriority(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsTaskModalOpen(false)}
              className="text-xs font-semibold px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="text-xs font-bold px-5 py-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Create Task
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default MyTeamsPage;
