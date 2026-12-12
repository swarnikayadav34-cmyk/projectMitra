import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';

export const FilterPanel = ({
  domains = [],
  technologies = [],
  difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'],
  selectedDomain,
  selectedTech,
  selectedDifficulty,
  onDomainChange,
  onTechChange,
  onDifficultyChange,
  onReset
}) => {
  const hasActiveFilters =
    (selectedDomain && selectedDomain !== 'All') ||
    (selectedTech && selectedTech !== 'All') ||
    (selectedDifficulty && selectedDifficulty !== 'All');

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
          <Filter className="w-4 h-4 text-indigo-600" />
          <span>Filters</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Domain Filter */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Domain
        </label>
        <div className="flex flex-wrap gap-1.5">
          {['All', ...domains].map((d) => {
            const isSelected = selectedDomain === d || (!selectedDomain && d === 'All');
            return (
              <button
                key={d}
                type="button"
                onClick={() => onDomainChange(d)}
                className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all duration-150 ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-600/20'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {d}
              </button>
            );
          })}
        </div>
      </div>

      {/* Difficulty Filter */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Difficulty Level
        </label>
        <div className="flex flex-wrap gap-1.5">
          {difficulties.map((diff) => {
            const isSelected = selectedDifficulty === diff || (!selectedDifficulty && diff === 'All');
            return (
              <button
                key={diff}
                type="button"
                onClick={() => onDifficultyChange(diff)}
                className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all duration-150 ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-600/20'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {diff}
              </button>
            );
          })}
        </div>
      </div>

      {/* Technology Filter */}
      {technologies.length > 0 && (
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Technology
          </label>
          <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
            {['All', ...technologies].map((t) => {
              const isSelected = selectedTech === t || (!selectedTech && t === 'All');
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => onTechChange(t)}
                  className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all duration-150 ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;
