import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Bell, 
  CheckCircle2, 
  XCircle, 
  Users, 
  Sparkles, 
  ExternalLink,
  Check
} from 'lucide-react';

export const NotificationCard = ({ notification, onMarkRead }) => {
  const getIcon = () => {
    switch (notification.type) {
      case 'APPLICATION_ACCEPTED':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case 'APPLICATION_REJECTED':
        return <XCircle className="w-4 h-4 text-rose-600" />;
      case 'APPLICATION_RECEIVED':
        return <Users className="w-4 h-4 text-indigo-600" />;
      case 'RECOMMENDATION':
        return <Sparkles className="w-4 h-4 text-purple-600" />;
      default:
        return <Bell className="w-4 h-4 text-slate-600" />;
    }
  };

  const getBg = () => {
    switch (notification.type) {
      case 'APPLICATION_ACCEPTED':
        return 'bg-emerald-50 border-emerald-100';
      case 'APPLICATION_REJECTED':
        return 'bg-rose-50 border-rose-100';
      case 'APPLICATION_RECEIVED':
        return 'bg-indigo-50 border-indigo-100';
      case 'RECOMMENDATION':
        return 'bg-purple-50 border-purple-100';
      default:
        return 'bg-slate-50 border-slate-200';
    }
  };

  return (
    <div
      className={`p-4 rounded-xl border transition-all duration-150 flex items-start gap-3.5 ${
        notification.read
          ? 'bg-white border-slate-200/80 hover:bg-slate-50/70'
          : 'bg-indigo-50/40 border-indigo-100/90 shadow-xs'
      }`}
    >
      <div className={`p-2 rounded-lg border shrink-0 mt-0.5 ${getBg()}`}>
        {getIcon()}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-slate-900 truncate">
            {notification.title}
          </h4>
          <span className="text-[11px] text-slate-400 shrink-0">
            {notification.timestamp}
          </span>
        </div>

        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
          {notification.message}
        </p>

        <div className="mt-2.5 flex items-center justify-between">
          {notification.link ? (
            <Link
              to={notification.link}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              <span>View details</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          ) : (
            <div />
          )}

          {!notification.read && onMarkRead && (
            <button
              onClick={() => onMarkRead(notification.id)}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-700 transition-colors"
              title="Mark as read"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Mark read</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationCard;
