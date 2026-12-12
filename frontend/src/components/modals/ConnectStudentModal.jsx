import React, { useState } from 'react';
import Modal from '../common/Modal';
import { useNotifications } from '../../context/NotificationContext';
import { Send, UserPlus, Sparkles } from 'lucide-react';

export const ConnectStudentModal = ({ isOpen, onClose, student }) => {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useNotifications();

  if (!student) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) {
      showToast('Please include a brief message for your collaboration invitation', 'error');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showToast(`Collaboration invitation sent to ${student.fullName}!`, 'success');
      setMessage('');
      onClose();
    }, 500);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Connect with ${student.fullName}`}
      subtitle={`Send a collaboration invitation to discuss project ideas`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Recipient summary */}
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200/80">
          <img
            src={student.avatar}
            alt={student.fullName}
            className="w-10 h-10 rounded-full object-cover border border-slate-200"
          />
          <div>
            <h4 className="text-sm font-bold text-slate-800">{student.fullName}</h4>
            <p className="text-xs text-slate-500">{student.collegeName} • {student.academicYear}</p>
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Personal Note / Project Proposal *
          </label>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`Hi ${student.fullName.split(' ')[0]}, I saw your profile and skills in ${student.technicalSkills.slice(0, 2).join(', ')}. I'm building an exciting project and would love to collaborate...`}
            className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 placeholder-slate-400"
          />
        </div>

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
              <span>Sending...</span>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Send Collaboration Request</span>
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ConnectStudentModal;
