import React from 'react';
import { FolderGit2, Users, FileText, Sparkles, TrendingUp } from 'lucide-react';

export const DashboardStats = ({
  totalProjects = 0,
  activeTeams = 0,
  pendingApplications = 0,
  skillMatchRate = '94%'
}) => {
  const stats = [
    {
      label: 'Total Projects',
      value: totalProjects,
      description: 'Active campus collaborations',
      change: '+2 this week',
      icon: FolderGit2,
      color: 'indigo',
      gradient: 'from-indigo-500 to-indigo-600',
      lightBg: 'bg-indigo-50 text-indigo-600 border-indigo-100'
    },
    {
      label: 'Active Teams',
      value: activeTeams,
      description: 'Active workspaces you lead or joined',
      change: '100% on track',
      icon: Users,
      color: 'emerald',
      gradient: 'from-emerald-500 to-emerald-600',
      lightBg: 'bg-emerald-50 text-emerald-600 border-emerald-100'
    },
    {
      label: 'Pending Applications',
      value: pendingApplications,
      description: 'Review or pending decisions',
      change: 'Action required',
      icon: FileText,
      color: 'amber',
      gradient: 'from-amber-500 to-amber-600',
      lightBg: 'bg-amber-50 text-amber-600 border-amber-100'
    },
    {
      label: 'Skill Match Affinity',
      value: skillMatchRate,
      description: 'Calculated from profile attributes',
      change: 'High alignment',
      icon: Sparkles,
      color: 'purple',
      gradient: 'from-purple-500 to-purple-600',
      lightBg: 'bg-purple-50 text-purple-600 border-purple-100'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => {
        const IconComponent = stat.icon;
        return (
          <div
            key={idx}
            className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {stat.label}
              </span>
              <div className={`p-2.5 rounded-xl border ${stat.lightBg} group-hover:scale-105 transition-transform duration-200`}>
                <IconComponent className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-900 tracking-tight">
                {stat.value}
              </span>
            </div>

            <div className="mt-2 flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-50">
              <span className="truncate">{stat.description}</span>
              <span className="inline-flex items-center gap-0.5 font-medium text-emerald-600 shrink-0">
                <TrendingUp className="w-3 h-3" />
                {stat.change}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DashboardStats;
