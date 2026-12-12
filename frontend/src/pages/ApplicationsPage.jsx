import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import SkillBadge from '../components/common/SkillBadge';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { applicationService } from '../api/applicationService';
import { useNotifications } from '../context/NotificationContext';

import { 
  FileCheck, 
  Inbox, 
  Send, 
  Check, 
  X, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  GraduationCap, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const ApplicationsPage = () => {
  const [activeTab, setActiveTab] = useState('received'); // 'received' or 'sent'
  const [applications, setApplications] = useState({ received: [], sent: [] });
  const [loading, setLoading] = useState(true);

  const { showToast } = useNotifications();

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const data = await applicationService.getApplications();
      setApplications(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleUpdateStatus = async (appId, newStatus) => {
    try {
      await applicationService.updateApplicationStatus(appId, newStatus);
      showToast(
        newStatus === 'ACCEPTED'
          ? 'Application accepted! Applicant has been added to your team.'
          : 'Application rejected.',
        newStatus === 'ACCEPTED' ? 'success' : 'info'
      );
      fetchApplications();
    } catch (err) {
      console.error(err);
      showToast('Failed to update application status', 'error');
    }
  };

  const getStatusBadge = (status = 'PENDING') => {
    switch (status) {
      case 'ACCEPTED':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Accepted</span>
          </span>
        );
      case 'REJECTED':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
            <XCircle className="w-3.5 h-3.5" />
            <span>Rejected</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3.5 h-3.5" />
            <span>Pending Review</span>
          </span>
        );
    }
  };

  const receivedCount = applications.received?.length || 0;
  const sentCount = applications.sent?.length || 0;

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
                <FileCheck className="w-5 h-5 text-indigo-600" />
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Collaboration Applications
                </h1>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Manage invitations and review incoming candidate pitches for your project openings.
              </p>
            </div>
          </div>

          {/* Dual Tabs */}
          <div className="flex gap-2 border-b border-slate-200">
            <button
              type="button"
              onClick={() => setActiveTab('received')}
              className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
                activeTab === 'received'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Inbox className="w-4 h-4" />
              <span>Received Applications</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                {receivedCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('sent')}
              className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
                activeTab === 'sent'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>Sent Applications</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                {sentCount}
              </span>
            </button>
          </div>

          {loading ? (
            <LoadingSpinner size="lg" text="Loading applications..." />
          ) : activeTab === 'received' ? (
            /* RECEIVED APPLICATIONS TAB */
            <div className="space-y-4">
              {applications.received.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-xs space-y-3">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
                    <Inbox className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    No received applications yet
                  </h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    When other students apply to roles on projects you created, their applications will show up here for your review.
                  </p>
                </div>
              ) : (
                applications.received.map((app) => (
                  <div
                    key={app.id}
                    className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-indigo-200 transition-all space-y-4"
                  >
                    {/* Top Row: Applicant & Status */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <img
                          src={app.applicant.avatar}
                          alt={app.applicant.name}
                          className="w-12 h-12 rounded-2xl object-cover border border-slate-200 shrink-0"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-slate-900">
                              {app.applicant.name}
                            </h4>
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                              Applied for: {app.appliedRole}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {app.applicant.college} • {app.applicant.branch}
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Project: <strong className="text-slate-700">{app.projectTitle}</strong>
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {getStatusBadge(app.status)}
                      </div>
                    </div>

                    {/* Pitch Message */}
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Applicant Note & Statement of Purpose:
                      </span>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        "{app.message}"
                      </p>
                    </div>

                    {/* Applicant Skills */}
                    {app.applicant.skills && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mr-1">
                          Skills:
                        </span>
                        {app.applicant.skills.map((s, idx) => (
                          <SkillBadge key={idx} name={s} size="xs" />
                        ))}
                      </div>
                    )}

                    {/* Action buttons (only show Accept/Reject if PENDING) */}
                    {app.status === 'PENDING' && (
                      <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => handleUpdateStatus(app.id, 'REJECTED')}
                          className="inline-flex items-center gap-1 text-xs font-semibold px-4 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Reject Application</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleUpdateStatus(app.id, 'ACCEPTED')}
                          className="inline-flex items-center gap-1.5 text-xs font-bold px-5 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm transition-all"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Accept & Add to Team</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          ) : (
            /* SENT APPLICATIONS TAB */
            <div className="space-y-4">
              {applications.sent.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-xs space-y-3">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
                    <Send className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    No sent applications
                  </h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    You haven't submitted any applications yet. Browse Explore Projects to find open roles!
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/projects"
                      className="text-xs font-bold px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
                    >
                      Explore Projects
                    </Link>
                  </div>
                </div>
              ) : (
                applications.sent.map((app) => (
                  <div
                    key={app.id}
                    className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                          Role: {app.appliedRole}
                        </span>
                        <h4 className="text-base font-bold text-slate-900 mt-1">
                          {app.projectTitle}
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Project Lead: <strong className="text-slate-700">{app.creatorName}</strong> ({app.college})
                        </p>
                      </div>

                      <div className="shrink-0">
                        {getStatusBadge(app.status)}
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/70 text-xs text-slate-600 leading-relaxed">
                      <strong className="text-slate-800">Your submitted pitch:</strong> "{app.message}"
                    </div>

                    {app.status === 'ACCEPTED' && (
                      <div className="pt-2 flex items-center justify-between text-xs text-emerald-700 bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100">
                        <span className="font-semibold">
                          🎉 Congratulations! You have been accepted to this project team!
                        </span>
                        <Link
                          to="/my-teams"
                          className="font-bold underline hover:text-emerald-900"
                        >
                          Open Workspace →
                        </Link>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default ApplicationsPage;
