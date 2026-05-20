import { useState } from 'react';
import { projectAPI, userAPI } from '../services/api';
import toast from 'react-hot-toast';

interface ProjectMembersProps {
  projectId: string;
  ownerId: string;
  currentUserId: string;
  members: any[];
  onMemberAdded: () => void;
}

function ProjectMembers({ projectId, ownerId, currentUserId, members, onMemberAdded }: ProjectMembersProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const isOwner = ownerId === currentUserId;

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    try {
      const userRes = await userAPI.searchByEmail(email.trim());
      const user = userRes.data.data;
      await projectAPI.addMember(projectId, user.id, 'member');
      setEmail('');
      toast.success(`${user.username} added to project`);
      onMemberAdded();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Could not add member');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card mb-6">
      <h3 className="font-bold mb-3">Team members</h3>
      <ul className="space-y-2 mb-4">
        {members.map((m) => (
          <li key={m.id} className="flex justify-between text-sm">
            <span>{m.user?.username || 'Member'} ({m.user?.email})</span>
            <span className="text-gray-500 capitalize">{m.role}</span>
          </li>
        ))}
        {members.length === 0 && <li className="text-sm text-gray-500">No members yet</li>}
      </ul>
      {isOwner && (
        <form onSubmit={handleInvite} className="flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Teammate email to invite"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
            required
          />
          <button type="submit" disabled={loading} className="btn-primary text-sm whitespace-nowrap">
            {loading ? 'Adding...' : 'Add member'}
          </button>
        </form>
      )}
    </div>
  );
}

export default ProjectMembers;


