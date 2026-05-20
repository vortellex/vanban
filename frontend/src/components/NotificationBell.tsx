import { Bell, CheckCircle2, MessageCircle, UserPlus } from 'lucide-react';
import { useUIStore } from '../store/uiStore';
import { motion } from 'framer-motion';

export const NotificationBell = () => {
  const {
    notifications,
    isNotificationsOpen,
    toggleNotifications,
    closeNotifications,
    markAllRead,
  } = useUIStore();

  const unreadCount = notifications.filter((item) => !item.read).length;

  return (
    <div className="relative">
      <button
        onClick={toggleNotifications}
        className="relative p-2 rounded-lg hover:bg-dark-border transition-colors"
        aria-label="Notifications"
      >
        <Bell size={20} className="text-gray-400 hover:text-white" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center h-5 w-5 rounded-full bg-accent text-white text-[10px] font-semibold animate-pulse-slow">
            {unreadCount}
          </span>
        )}
      </button>

      {isNotificationsOpen && (
        <motion.div
          className="absolute right-0 mt-2 w-80 bg-dark-card border border-dark-border rounded-2xl shadow-2xl overflow-hidden z-50"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-dark-border">
            <div>
              <p className="text-sm font-semibold text-white">Notifications</p>
              <p className="text-xs text-gray-500">Recent activity</p>
            </div>
            <button onClick={markAllRead} className="text-xs text-accent hover:text-accent-light">
              Mark all read
            </button>
          </div>
          <div className="max-h-72 overflow-y-auto">
            {notifications.map((notification) => (
              <button
                key={notification.id}
                onClick={closeNotifications}
                className={`w-full text-left px-4 py-4 hover:bg-dark-border transition-colors border-b border-dark-border ${
                  !notification.read ? 'bg-dark-border/50' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    {notification.category === 'task' && <CheckCircle2 size={18} className="text-accent" />}
                    {notification.category === 'comment' && <MessageCircle size={18} className="text-accent" />}
                    {notification.category === 'member' && <UserPlus size={18} className="text-accent" />}
                    {notification.category === 'system' && <Bell size={18} className="text-accent" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">{notification.title}</p>
                    <p className="text-xs text-gray-400">{notification.description}</p>
                    <p className="text-[11px] text-gray-500 mt-1">{notification.time}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};
