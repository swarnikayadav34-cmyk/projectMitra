import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Layers, 
  Compass, 
  Users, 
  PlusCircle, 
  Briefcase, 
  FileCheck, 
  Sparkles, 
  User,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Sidebar = () => {
  const { user } = useAuth();

  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: Layers },
    { to: '/projects', label: 'Explore Projects', icon: Compass },
    { to: '/teammates', label: 'Find Teammates', icon: Users },
    { to: '/create-project', label: 'Create Project', icon: PlusCircle, highlight: true },
    { to: '/my-teams', label: 'My Teams', icon: Briefcase },
    { to: '/applications', label: 'Applications', icon: FileCheck },
    { to: '/ai-generator', label: 'AI Idea Generator', icon: Sparkles },
    { to: '/profile', label: 'Student Profile', icon: User },
  ];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
      isActive
        ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
    }`;

  return (
    <aside className="w-64 bg-white border-r border-slate-200/80 p-4 hidden lg:flex flex-col justify-between shrink-0 min-h-[calc(100vh-4rem)]">
      <div className="space-y-6">
        {/* Navigation Section */}
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2 block">
            Core Workspace
          </span>
          {links.slice(0, 4).map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        <div className="space-y-1 pt-2 border-t border-slate-100">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2 block">
            Collaboration & AI
          </span>
          {links.slice(4).map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* Mini Profile Card in Sidebar Footer */}
      <div className="pt-4 border-t border-slate-100">
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
            alt={user?.fullName || 'User'}
            className="w-8 h-8 rounded-lg object-cover border border-slate-200"
          />
          <div className="min-w-0 flex-1">
            <h5 className="text-xs font-bold text-slate-900 truncate">
              {user?.fullName || 'Student'}
            </h5>
            <p className="text-[10px] text-slate-500 truncate">
              {user?.collegeName?.split(' ')[0] || 'College'} • {user?.academicYear || '3rd Year'}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
