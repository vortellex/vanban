import { useThemeStore } from '../store/themeStore';
import { useAuthStore } from '../store/authStore';
import { Moon, Sun, Bell, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SettingsPage() {
  const { isDark, toggleTheme } = useThemeStore();
  const { user } = useAuthStore();

  type SettingsItem = {
    label: string;
    description?: string;
    toggle?: boolean;
    onChange?: () => void;
    value?: string | undefined;
    readonly?: boolean;
  };

  type SettingsSection = {
    title: string;
    icon: any;
    items: SettingsItem[];
  };

  const settingsSections: SettingsSection[] = [
    {
      title: 'Appearance',
      icon: isDark ? Moon : Sun,
      items: [
        {
          label: 'Dark Mode',
          description: 'Use dark theme across the app',
          toggle: isDark,
          onChange: toggleTheme,
        },
      ],
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        {
          label: 'Task Assigned',
          description: 'Notify when a task is assigned to me',
          toggle: true,
        },
        {
          label: 'Comments',
          description: 'Notify when someone comments on my task',
          toggle: true,
        },
      ],
    },
    {
      title: 'Account',
      icon: User,
      items: [
        {
          label: 'Username',
          value: user?.username,
          readonly: true,
        },
        {
          label: 'Email',
          value: user?.email,
          readonly: true,
        },
      ],
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage your account and preferences</p>
      </div>

      <motion.div
        className="space-y-6 max-w-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {settingsSections.map((section, sectionIdx) => {
          const Icon = section.icon;
          return (
            <motion.div
              key={section.title}
              className="card-glass"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sectionIdx * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-dark-border">
                <Icon size={24} className="text-accent" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{section.title}</h2>
              </div>

              <div className="space-y-4">
                {section.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{item.label}</p>
                      {item.description && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                      )}
                      {item.value && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">{item.value}</p>
                      )}
                    </div>
                    {item.toggle !== undefined && (
                      <button
                        onClick={item.onChange}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          item.toggle ? 'bg-accent' : 'bg-gray-300 dark:bg-dark-border'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            item.toggle ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        ></span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
