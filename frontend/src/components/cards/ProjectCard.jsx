import React from 'react';
import SkillBadge from '../common/SkillBadge';
import { Users, Calendar, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';

export const ProjectCard = ({ project, onApply, onViewDetails }) => {
  const getDifficultyColor = (level = '') => {
    switch (level.toLowerCase()) {
      case 'beginner':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'intermediate':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'advanced':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const spotsLeft = Math.max(0, (project.requiredTeamSize || 3) - (project.currentTeamSize || 1));

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all duration-200 flex flex-col justify-between group">
      <div>
        {/* Top meta tags */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50/80 px-2.5 py-1 rounded-md border border-indigo-100">
            {project.domain}
          </span>
          <span
            className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${getDifficultyColor(
              project.difficultyLevel
            )}`}
          >
            {project.difficultyLevel}
          </span>
        </div>

        {/* Project Title */}
        <h3
          onClick={() => onViewDetails && onViewDetails(project)}
          className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2 cursor-pointer"
        >
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
          {project.description}
        </p>

        {/* Available Roles badges */}
        {project.rolesAvailable && project.rolesAvailable.length > 0 && (
          <div className="mt-3 pt-3 border-t border-slate-100">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">
              Roles Needed:
            </span>
            <div className="flex flex-wrap gap-1">
              {project.rolesAvailable.map((role, idx) => (
                <span
                  key={idx}
                  className="text-[11px] font-medium bg-amber-50 text-amber-800 border border-amber-200/80 px-2 py-0.5 rounded-md"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Technologies list */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech, idx) => (
            <SkillBadge key={idx} name={tech} size="xs" />
          ))}
          {project.technologies.length > 4 && (
            <span className="text-[11px] text-slate-400 font-medium self-center pl-1">
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <img
              src={project.creator?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
              alt={project.creator?.name || 'Creator'}
              className="w-5 h-5 rounded-full object-cover border border-slate-200"
            />
            <span className="font-medium text-slate-700 truncate max-w-[110px]">
              {project.creator?.name || 'Student Creator'}
            </span>
          </div>

          <div className="flex items-center gap-1 font-medium text-slate-600">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            <span>
              {project.currentTeamSize || 1}/{project.requiredTeamSize || 3} members
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => onViewDetails && onViewDetails(project)}
            className="flex-1 text-xs font-semibold py-2 px-3 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
          >
            View Details
          </button>

          <button
            type="button"
            onClick={() => onApply && onApply(project)}
            className="flex-1 inline-flex items-center justify-center gap-1 text-xs font-semibold py-2 px-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-500/20 transition-all duration-150"
          >
            <span>Apply to Join</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
