import React, { useState } from 'react';
import Modal from '../common/Modal';
import { applicationService } from '../../api/applicationService';
import { useNotifications } from '../../context/NotificationContext';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export const ApplyProjectModal = ({ isOpen, onClose, project, onApplied }) => {
  const [selectedRole, setSelectedRole] = useState('');
  const [customRole, setCustomRole] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useNotifications();

  if (!project) return null;

  const roles = project.rolesAvailable && project.rolesAvailable.length > 0
    ? project.rolesAvailable
    : ['Frontend Developer', 'Backend Developer', 'AI/ML Specialist', 'UI/UX Designer', 'Other'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalRole = selectedRole === 'Other' ? customRole : (selectedRole || roles[0]);

    if (!finalRole) {
      showToast('Please specify a role to apply for', 'error');
      return;
    }
    if (!message.trim()) {
      showToast('Please include a short message about why you want to collaborate', 'error');
      return;
    }

    setLoading(true);
    try {
      await applicationService.applyToProject({
        projectId: project.id,
        role: finalRole,
        message: message.trim()
      });
      showToast(`Application submitted successfully for ${finalRole}!`, 'success');
      if (onApplied) onApplied();
      onClose();
    } catch (err) {
      console.error(err);
      showToast('Failed to submit application. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Apply to Join Project"
      subtitle={`Submit your application for "${project.title}"`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Role Selection */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
            Select Role to Apply For *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {roles.map((r) => {
              const active = selectedRole === r || (!selectedRole && r === roles[0]);
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setSelectedRole(r)}
                  className={`text-left text-xs font-medium p-2.5 rounded-xl border transition-all ${
                    active
                      ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 font-semibold shadow-xs'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>

        {selectedRole === 'Other' && (
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Custom Role Title
            </label>
            <input
              type="text"
              required
              value={customRole}
              onChange={(e) => setCustomRole(e.target.value)}
              placeholder="e.g., Cloud Architect, Product Manager"
              className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
            />
          </div>
        )}

        {/* Pitch Message */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Why are you interested in this project? *
          </label>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your relevant skills, previous projects, and how you plan to contribute to this team..."
            className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 placeholder-slate-400"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 text-xs font-semibold px-5 py-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-all shadow-sm shadow-indigo-600/20 disabled:opacity-50"
          >
            {loading ? (
              <span>Submitting...</span>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Submit Application</span>
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ApplyProjectModal;
