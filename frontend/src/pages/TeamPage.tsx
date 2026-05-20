import { useState } from 'react';
import { Mail, Plus, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export default function TeamPage() {
  const [teamMembers] = useState([
    { id: '1', name: 'You', email: 'user@example.com', role: 'Owner', avatar: 'Y' },
    { id: '2', name: 'John Doe', email: 'john@example.com', role: 'Admin', avatar: 'JD' },
  ]);
  const [inviteEmail, setInviteEmail] = useState('');
  const [showInvite, setShowInvite] = useState(false);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Invitation sent to ${inviteEmail}`);
    setInviteEmail('');
    setShowInvite(false);
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Team</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your team members and permissions</p>
        </div>
        <button
          onClick={() => setShowInvite(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          Invite Member
        </button>
      </div>

      {/* Invite Form */}
      {showInvite && (
        <motion.div
          className="card-glass mb-8 max-w-md"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <form onSubmit={handleInvite}>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <div className="flex gap-2">
              <input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                required
                placeholder="user@example.com"
                className="flex-1 px-4 py-2 bg-dark-border/50 border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-gray-900 dark:text-white"
              />
              <button type="submit" className="btn-primary">
                Send
              </button>
            </div>
            <button
              type="button"
              onClick={() => setShowInvite(false)}
              className="mt-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            >
              Cancel
            </button>
          </form>
        </motion.div>
      )}

      {/* Team Members */}
      <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Team Members</h2>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {teamMembers.map((member, idx) => (
          <motion.div
            key={member.id}
            className="card-glass p-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-accent to-accent-light rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">{member.avatar}</span>
            </div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-1">{member.name}</h3>
            <div className="flex items-center justify-center gap-1 text-sm text-gray-500 dark:text-gray-400 mb-4">
              <Mail size={14} />
              {member.email}
            </div>
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield size={16} className="text-accent" />
              <span className="px-2 py-1 bg-accent/20 text-accent text-xs font-semibold rounded">
                {member.role}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
