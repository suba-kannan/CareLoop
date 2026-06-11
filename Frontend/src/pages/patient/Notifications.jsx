import React, { useState } from 'react';
import { 
  Bell, CheckCircle2, Clock, Info, 
  AlertCircle, MoreVertical, Trash2, 
  Eye, Check, BellOff
} from 'lucide-react';

const Notifications = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'urgent',
      title: 'Critical Alert: Recovery Log Missed',
      desc: "You haven't logged your recovery data for 2 days. Please update your status.",
      time: '2 hours ago',
      isRead: false,
    },
    {
      id: 2,
      type: 'reminder',
      title: 'Upcoming Appointment',
      desc: 'Your consultation with Dr. Sarah Smith is scheduled for tomorrow at 10:30 AM.',
      time: '5 hours ago',
      isRead: false,
    },
    {
      id: 3,
      type: 'info',
      title: 'Report Uploaded',
      desc: 'Your Blood Test Report from Oct 10 has been successfully added to your Vault.',
      time: '1 day ago',
      isRead: true,
    },
    {
      id: 4,
      type: 'info',
      title: 'Doctor Replied',
      desc: 'Dr. Sarah Smith replied to your query regarding the recovery plan.',
      time: '2 days ago',
      isRead: true,
    },
    {
      id: 5,
      type: 'reminder',
      title: 'Medicine Time',
      desc: 'Time to take your evening dose of Aspirin (75mg).',
      time: '1 hour ago',
      isRead: false,
    },
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getPriorityStyles = (type) => {
    switch (type) {
      case 'urgent': return 'bg-rose-50 border-rose-100 text-rose-600';
      case 'reminder': return 'bg-amber-50 border-amber-100 text-amber-600';
      case 'info': return 'bg-success/5 border-success/10 text-success';
      default: return 'bg-gray-50 border-gray-100 text-gray-600';
    }
  };

  const getPriorityIcon = (type) => {
    switch (type) {
      case 'urgent': return <AlertCircle className="w-6 h-6" />;
      case 'reminder': return <Clock className="w-6 h-6" />;
      case 'info': return <CheckCircle2 className="w-6 h-6" />;
      default: return <Bell className="w-6 h-6" />;
    }
  };

  return (
    <div className="p-6 lg:p-10 bg-background min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2 flex items-center gap-3">
              Notifications
              <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full">
                {notifications.filter(n => !n.isRead).length} New
              </span>
            </h1>
            <p className="text-text-muted">Stay updated on your appointments, recovery, and records.</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setNotifications(notifications.map(n => ({ ...n, isRead: true })))}
              className="px-5 py-2.5 bg-white border border-gray-100 rounded-xl text-sm font-bold text-text-primary hover:bg-gray-50 transition-all cursor-pointer"
            >
              Mark all as read
            </button>
            <button 
              onClick={() => { if (window.confirm('Delete all notifications?')) setNotifications([]); }}
              className="p-2.5 bg-white border border-gray-100 rounded-xl text-text-muted hover:text-rose-500 transition-all cursor-pointer"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {['All', 'Urgent', 'Reminders', 'Updates'].map((cat) => (
            <button 
              key={cat} 
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${selectedCategory === cat ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white text-text-muted border border-gray-100 hover:border-primary/20'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Feed */}
        <div className="space-y-4">
          {(() => {
            const filtered = notifications.filter(n => {
              if (selectedCategory === 'Urgent') return n.type === 'urgent';
              if (selectedCategory === 'Reminders') return n.type === 'reminder';
              if (selectedCategory === 'Updates') return n.type === 'info';
              return true;
            });

            return filtered.length > 0 ? (
              filtered.map((n) => (
                <div 
                  key={n.id} 
                  className={`group p-6 rounded-[2rem] border-2 transition-all flex flex-col md:flex-row gap-6 ${n.isRead ? 'bg-white border-transparent opacity-80' : 'bg-white border-gray-100 shadow-sm'}`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border shadow-sm ${getPriorityStyles(n.type)}`}>
                    {getPriorityIcon(n.type)}
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className={`font-bold transition-all ${n.isRead ? 'text-text-muted' : 'text-text-primary'}`}>{n.title}</h3>
                      <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{n.time}</span>
                    </div>
                    <p className="text-sm text-text-muted leading-relaxed mb-6">{n.desc}</p>
                    
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {!n.isRead && (
                        <button 
                          onClick={() => markAsRead(n.id)}
                          className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary text-xs font-bold rounded-lg hover:bg-primary/20 transition-all cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Mark Read
                        </button>
                      )}
                      <button 
                        onClick={() => alert('Snoozed this alert reminder for 1 hour.')}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-text-muted text-xs font-bold rounded-lg hover:bg-gray-100 transition-all cursor-pointer"
                      >
                        <BellOff className="w-3.5 h-3.5" />
                        Snooze
                      </button>
                      <button 
                        onClick={() => deleteNotification(n.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-rose-50 text-rose-500 text-xs font-bold rounded-lg hover:bg-rose-100 transition-all ml-auto cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Clear
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-white rounded-[3rem] border border-gray-100">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BellOff className="w-10 h-10 text-gray-200" />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2">No notifications found</h3>
                <p className="text-text-muted">There are no {selectedCategory.toLowerCase()} alerts matching this tab.</p>
              </div>
            );
          })()}
        </div>

        {/* Load More */}
        {notifications.length > 0 && (
          <button 
            onClick={() => alert('All current logs are fully loaded!')}
            className="w-full mt-10 py-4 bg-white border border-gray-100 rounded-[2rem] text-text-muted font-bold text-sm hover:border-primary transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            Load Older Notifications
            <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </button>
        )}
      </div>
    </div>
  );
};

// Helper for ChevronDown (since I didn't import it)
const ChevronDown = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

export default Notifications;
