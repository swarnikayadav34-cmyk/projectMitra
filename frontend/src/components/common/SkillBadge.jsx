import React from 'react';

const getBadgeStyle = (skillName = '') => {
  const s = skillName.toLowerCase();
  if (s.includes('react') || s.includes('vue') || s.includes('angular') || s.includes('next')) {
    return 'bg-blue-50 text-blue-700 border-blue-200/80 hover:bg-blue-100';
  }
  if (s.includes('python') || s.includes('pytorch') || s.includes('tensorflow') || s.includes('ai') || s.includes('ml')) {
    return 'bg-purple-50 text-purple-700 border-purple-200/80 hover:bg-purple-100';
  }
  if (s.includes('node') || s.includes('java') || s.includes('spring') || s.includes('backend') || s.includes('api')) {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200/80 hover:bg-emerald-100';
  }
  if (s.includes('solidity') || s.includes('web3') || s.includes('crypto') || s.includes('blockchain')) {
    return 'bg-amber-50 text-amber-700 border-amber-200/80 hover:bg-amber-100';
  }
  if (s.includes('ui') || s.includes('ux') || s.includes('figma') || s.includes('design')) {
    return 'bg-pink-50 text-pink-700 border-pink-200/80 hover:bg-pink-100';
  }
  if (s.includes('iot') || s.includes('c++') || s.includes('embedded') || s.includes('hardware')) {
    return 'bg-cyan-50 text-cyan-700 border-cyan-200/80 hover:bg-cyan-100';
  }
  return 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200/70';
};

export const SkillBadge = ({ name, size = 'sm', onRemove, onClick }) => {
  const sizeClasses = {
    xs: 'text-[11px] px-2 py-0.5',
    sm: 'text-xs px-2.5 py-1',
    md: 'text-sm px-3 py-1.5',
  };

  const styleClass = getBadgeStyle(name);

  return (
    <span
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 font-medium rounded-lg border transition-all duration-150 ${sizeClasses[size] || sizeClasses.sm} ${styleClass} ${onClick ? 'cursor-pointer' : ''}`}
    >
      <span>{name}</span>
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove(name);
          }}
          className="hover:text-rose-600 focus:outline-none transition-colors ml-0.5"
          aria-label={`Remove ${name}`}
        >
          &times;
        </button>
      )}
    </span>
  );
};

export default SkillBadge;
