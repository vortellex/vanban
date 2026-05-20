import { motion } from 'framer-motion';
import { useUIStore } from '../store/uiStore';
import { X } from 'lucide-react';

export const CheatsheetModal = () => {
  const { isCheatsheetOpen, closeCheatsheet } = useUIStore();

  if (!isCheatsheetOpen) return null;

  const shortcuts = [
    { key: 'Cmd+K', description: 'Open search palette' },
    { key: 'N', description: 'New task (project board)' },
    { key: 'P', description: 'Go to Projects' },
    { key: 'Esc', description: 'Close modals or palettes' },
    { key: '?', description: 'Open this cheatsheet' },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="w-full max-w-xl bg-white dark:bg-dark-card rounded-3xl shadow-2xl border border-dark-border overflow-hidden"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-dark-border">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Keyboard shortcuts</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Navigate faster with quick keys.</p>
          </div>
          <button onClick={closeCheatsheet} className="p-2 rounded-lg hover:bg-dark-border transition-colors">
            <X size={20} className="text-gray-400" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          {shortcuts.map((shortcut) => (
            <div key={shortcut.key} className="flex items-center justify-between bg-gray-100 dark:bg-dark-border rounded-2xl p-4">
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{shortcut.description}</p>
              </div>
              <div className="inline-flex items-center gap-1 rounded-lg border border-gray-300 dark:border-dark-border bg-white dark:bg-dark-card px-3 py-2 text-sm text-gray-700 dark:text-gray-200">
                {shortcut.key.split('+').map((part, idx) => (
                  <span key={idx} className="font-semibold">{part}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};
