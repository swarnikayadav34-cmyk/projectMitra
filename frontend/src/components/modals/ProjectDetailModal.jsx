import React from 'react';
import Modal from '../common/Modal';
import SkillBadge from '../common/SkillBadge';
import { 
  Users, 
  Calendar, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  GraduationCap
} from 'lucide-react';

export const ProjectDetailModal = ({ isOpen, onClose, project, onApply }) => {
  if (!project) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={project.title}
      subtitle={`Project in ${project.domain}`}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        {/* Badges bar */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
            {project.domain}
          </span>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-purple-50 text-purple-700 border border-purple-200">
            {project.difficultyLevel} Level
          </span>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
            {project.status || 'Recruiting'}
          </span>
          <span className="text-xs font-medium text-slate-500 ml-auto flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            Deadline: {project.deadline}
          </span>
        </div>

        {/* Problem Statement Box */}
        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wider mb-1">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <span>Problem Statement</span>
          </div>
          <p className="text-xs text-amber-900/90 leading-relaxed">
            {project.problemStatement || project.description}
          </p>
        </div>

        {/* Project Description */}
        <div>
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Detailed Solution & Scope
          </h4>
          <p className="text-sm text-slate-600 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Technologies */}
        <div>
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Technology Stack
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((t, i) => (
              <SkillBadge key={i} name={t} size="sm" />
            ))}
          </div>
        </div>

        {/* Open Roles & Requirements */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Roles Available
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.rolesAvailable && project.rolesAvailable.length > 0 ? (
                project.rolesAvailable.map((r, i) => (
                  <span
                    key={i}
                    className="text-xs font-medium bg-white text-indigo-700 border border-indigo-200 px-2.5 py-1 rounded-md shadow-2xs"
                  >
                    {r}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-500">General Collaborator</span>
              )}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Team Occupancy
            </h4>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-semibold text-slate-800">
                {project.currentTeamSize || 1} of {project.requiredTeamSize || 3} positions filled
              </span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-indigo-600 h-full rounded-full"
                style={{
                  width: `${Math.min(100, ((project.currentTeamSize || 1) / (project.requiredTeamSize || 3)) * 100)}%`
                }}
              />
            </div>
          </div>
        </div>

        {/* Creator Info */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80">
          <div className="flex items-center gap-3">
            <img
              src={project.creator?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
              alt={project.creator?.name}
              className="w-10 h-10 rounded-full object-cover border border-slate-200"
            />
            <div>
              <h5 className="text-xs font-bold text-slate-900">
                Created by {project.creator?.name}
              </h5>
              <p className="text-[11px] text-slate-500">
                {project.creator?.college}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              if (onApply) onApply(project);
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold py-2 px-4 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-600/20 transition-all"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ProjectDetailModal;
