import { useEffect, useState } from 'react';
import { commentAPI, taskAPI } from '../services/api';
import toast from 'react-hot-toast';
import { X, Edit2, Calendar, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

type Member = { userId: string; user?: { id: string; username: string; email: string }; role: string };

interface TaskDetailPanelProps {
  task: any;
  members: Member[];
  ownerId: string;
  onClose: () => void;
  onTaskUpdated: (task: any) => void;
}

function TaskDetailPanel({ task, members, ownerId, onClose, onTaskUpdated }: TaskDetailPanelProps) {
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loadingComments, setLoadingComments] = useState(true);
  const [assigneeId, setAssigneeId] = useState(task.assigneeId || '');
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDescription, setEditedDescription] = useState(task.description || '');
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [priority, setPriority] = useState(task.priority || 'Medium');
  const [showReactions, setShowReactions] = useState<string | null>(null);

  const team = members.map((m) => m.user).filter(Boolean) as { id: string; username: string; email: string }[];
  if (!team.some((u) => u.id === ownerId)) {
    team.unshift({ id: ownerId, username: 'Project owner', email: '' });
  }

  useEffect(() => {
    setAssigneeId(task.assigneeId || '');
    setEditedTitle(task.title);
    setEditedDescription(task.description || '');
    setPriority(task.priority || 'Medium');
  }, [task]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await commentAPI.getTaskComments(task.id);
        setComments(res.data.data || []);
      } catch {
        toast.error('Failed to load comments');
      } finally {
        setLoadingComments(false);
      }
    };
    load();
  }, [task.id]);

  const handleUpdateTitle = async () => {
    if (!editedTitle.trim()) {
      setEditedTitle(task.title);
      setIsEditingTitle(false);
      return;
    }
    try {
      const res = await taskAPI.updateTask(task.id, { title: editedTitle });
      onTaskUpdated(res.data.data);
      setIsEditingTitle(false);
      toast.success('Title updated');
    } catch {
      toast.error('Failed to update title');
      setEditedTitle(task.title);
      setIsEditingTitle(false);
    }
  };

  const handleUpdateDescription = async () => {
    try {
      const res = await taskAPI.updateTask(task.id, { description: editedDescription });
      onTaskUpdated(res.data.data);
      setIsEditingDescription(false);
      toast.success('Description updated');
    } catch {
      toast.error('Failed to update description');
      setEditedDescription(task.description || '');
      setIsEditingDescription(false);
    }
  };

  const handleAssign = async (userId: string) => {
    try {
      const res = await taskAPI.assignTask(task.id, userId || null);
      onTaskUpdated(res.data.data);
      setAssigneeId(userId);
      toast.success(userId ? 'Task assigned' : 'Assignment cleared');
    } catch {
      toast.error('Failed to assign task');
    }
  };

  const handlePriorityChange = async (newPriority: string) => {
    try {
      const res = await taskAPI.updateTask(task.id, { priority: newPriority });
      onTaskUpdated(res.data.data);
      setPriority(newPriority);
      toast.success('Priority updated');
    } catch {
      toast.error('Failed to update priority');
    }
  };

  const handleStatusChange = async (newStatus: string) => {
    try {
      const res = await taskAPI.updateTask(task.id, { status: newStatus });
      onTaskUpdated(res.data.data);
      toast.success('Status updated');
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      const res = await commentAPI.createComment(task.id, newComment.trim());
      setComments([...comments, res.data.data]);
      setNewComment('');
      toast.success('Comment added');
    } catch {
      toast.error('Failed to add comment');
    }
  };

  const priorityEmojis = { High: '🔴', Medium: '🟡', Low: '🟢' };
  const statusColors: Record<string, string> = {
    'todo': 'from-blue-500 to-blue-600',
    'in-progress': 'from-orange-500 to-orange-600',
    'in-review': 'from-purple-500 to-purple-600',
    'done': 'from-green-500 to-green-600',
  };

  const reactionEmojis = ['👍', '❤️', '😂', '😮', '😢'];

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-dark-card border border-dark-border rounded-xl w-full max-h-[90vh] overflow-hidden flex shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {/* Left Panel - Details */}
        <div className="flex-1 p-6 overflow-y-auto border-r border-dark-border">
          {/* Header with Close */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex-1">
              {isEditingTitle ? (
                <input
                  autoFocus
                  value={editedTitle}
                  onChange={(e) => setEditedTitle(e.target.value)}
                  onBlur={handleUpdateTitle}
                  onKeyPress={(e) => e.key === 'Enter' && handleUpdateTitle()}
                  className="text-2xl font-bold bg-dark-border/50 border border-accent rounded px-3 py-2 text-white w-full"
                />
              ) : (
                <div className="flex items-center gap-2 group">
                  <h2 className="text-2xl font-bold text-white">{task.title}</h2>
                  <button
                    onClick={() => setIsEditingTitle(true)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Edit2 size={18} className="text-gray-400 hover:text-accent" />
                  </button>
                </div>
              )}
            </div>
            <button onClick={onClose} className="p-2 hover:bg-dark-border rounded-lg transition-colors">
              <X size={20} className="text-gray-400" />
            </button>
          </div>

          {/* Status Badge */}
          <div className="mb-6">
            <label className="text-sm text-gray-400 block mb-2">Status</label>
            <div className="flex gap-2">
              {['todo', 'in-progress', 'in-review', 'done'].map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  className={`px-3 py-2 rounded-lg font-medium text-sm transition-all ${
                    task.status === status
                      ? `bg-gradient-to-r ${statusColors[status]} text-white`
                      : 'bg-dark-border text-gray-400 hover:text-white'
                  }`}
                >
                  {status.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Priority Selector */}
          <div className="mb-6">
            <label className="text-sm text-gray-400 block mb-2">Priority</label>
            <div className="flex gap-2">
              {['High', 'Medium', 'Low'].map((p) => (
                <button
                  key={p}
                  onClick={() => handlePriorityChange(p)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg font-medium text-sm transition-all ${
                    priority === p
                      ? 'bg-accent text-white'
                      : 'bg-dark-border text-gray-400 hover:text-white'
                  }`}
                >
                  <span>{priorityEmojis[p as keyof typeof priorityEmojis]}</span>
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Assignee */}
          <div className="mb-6">
            <label className="text-sm text-gray-400 block mb-2">Assign to</label>
            <select
              value={assigneeId}
              onChange={(e) => handleAssign(e.target.value)}
              className="w-full px-4 py-2 bg-dark-border border border-dark-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="">Unassigned</option>
              {team.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.username}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-gray-400">Description</label>
              <button
                onClick={() => setIsEditingDescription(!isEditingDescription)}
                className="text-gray-400 hover:text-accent transition-colors"
              >
                <Edit2 size={16} />
              </button>
            </div>
            {isEditingDescription ? (
              <div>
                <textarea
                  value={editedDescription}
                  onChange={(e) => setEditedDescription(e.target.value)}
                  className="w-full px-4 py-2 bg-dark-border/50 border border-dark-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  rows={4}
                />
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={handleUpdateDescription}
                    className="btn-primary text-sm"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setEditedDescription(task.description || '');
                      setIsEditingDescription(false);
                    }}
                    className="btn-secondary text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-gray-400 p-3 bg-dark-border/30 rounded-lg">
                {editedDescription || 'No description added'}
              </p>
            )}
          </div>

          {/* Due Date */}
          {task.dueDate && (
            <div className="mb-6 p-3 bg-dark-border/30 rounded-lg flex items-center gap-2">
              <Calendar size={16} className="text-gray-400" />
              <div>
                <p className="text-sm text-gray-400">Due Date</p>
                <p className="text-white font-medium">{new Date(task.dueDate).toLocaleDateString()}</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel - Activity & Comments */}
        <div className="w-96 bg-dark-border/20 flex flex-col border-l border-dark-border">
          {/* Comments Header */}
          <div className="p-4 border-b border-dark-border flex items-center gap-2">
            <MessageCircle size={18} className="text-accent" />
            <h3 className="font-semibold text-white">Comments ({comments.length})</h3>
          </div>

          {/* Comments List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {loadingComments ? (
              <p className="text-sm text-gray-500">Loading comments...</p>
            ) : comments.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-8">No comments yet</p>
            ) : (
              comments.map((comment) => (
                <motion.div
                  key={comment.id}
                  className="bg-dark-card border border-dark-border rounded-lg p-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-white">
                      {comment.author?.username || 'User'}
                    </p>
                    <p className="text-xs text-gray-500">Just now</p>
                  </div>
                  <p className="text-sm text-gray-300 mb-2">{comment.content}</p>
                  <div className="relative">
                    <button
                      onClick={() => setShowReactions(showReactions === comment.id ? null : comment.id)}
                      className="text-xs text-gray-500 hover:text-accent transition-colors"
                    >
                      React
                    </button>
                    {showReactions === comment.id && (
                      <motion.div
                        className="absolute bottom-full left-0 mb-2 flex gap-1 bg-dark-card border border-dark-border rounded-lg p-2"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                      >
                        {reactionEmojis.map((emoji) => (
                          <button
                            key={emoji}
                            onClick={() => {
                              toast.success(`Reacted with ${emoji}`);
                              setShowReactions(null);
                            }}
                            className="text-lg hover:scale-125 transition-transform"
                          >
                            {emoji}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Comment Input */}
          <div className="border-t border-dark-border p-4">
            <form onSubmit={handleAddComment} className="flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 px-3 py-2 bg-dark-border/50 border border-dark-border rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button type="submit" className="btn-primary text-sm">
                Send
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default TaskDetailPanel;

