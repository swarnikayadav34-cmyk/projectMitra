import React from 'react';
import SkillBadge from '../common/SkillBadge';
import { 
  GraduationCap, 
  Sparkles, 
  UserPlus, 
  Award,
  CheckCircle2
} from 'lucide-react';
import { Github, Linkedin } from '../common/Icons';

export const StudentCard = ({ student, onConnect, onViewProfile }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all duration-200 flex flex-col justify-between group">
      <div>
        {/* Header with Avatar and Match Score */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={student.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                alt={student.fullName}
                className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-xs group-hover:scale-105 transition-transform duration-200"
              />
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" title="Online & Available" />
            </div>

            <div>
              <h3 
                onClick={() => onViewProfile && onViewProfile(student)}
                className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors cursor-pointer"
              >
                {student.fullName}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {student.academicYear} • {student.branch?.split(' ')[0] || 'Engineering'}
              </p>
            </div>
          </div>

          {/* Skill Match Percentage Pill */}
          <div className="flex items-center gap-1 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100/80 px-2.5 py-1 rounded-full shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span className="text-xs font-bold text-indigo-700">
              {student.matchScore || 90}% Match
            </span>
          </div>
        </div>

        {/* College & Education */}
        <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-600">
          <GraduationCap className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="truncate font-medium">{student.collegeName}</span>
        </div>

        {/* About snippet */}
        <p className="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
          {student.about}
        </p>

        {/* Skills list */}
        <div className="mt-3.5">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">
            Key Proficiencies
          </span>
          <div className="flex flex-wrap gap-1.5">
            {student.technicalSkills.slice(0, 5).map((skill, idx) => (
              <SkillBadge key={idx} name={skill} size="xs" />
            ))}
            {student.technicalSkills.length > 5 && (
              <span className="text-[11px] text-slate-400 font-medium self-center pl-1">
                +{student.technicalSkills.length - 5}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer with Social Links & Connect Button */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        {/* Social Icons */}
        <div className="flex items-center gap-2">
          {student.githubUrl && (
            <a
              href={student.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {student.linkedinUrl && (
            <a
              href={student.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-blue-600 hover:bg-slate-100 transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Connect Action */}
        <button
          type="button"
          onClick={() => onConnect && onConnect(student)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold py-2 px-3.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-500/20 transition-all duration-150"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Connect</span>
        </button>
      </div>
    </div>
  );
};

export default StudentCard;
