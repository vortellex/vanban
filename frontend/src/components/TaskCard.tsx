import { useState } from 'react';

function TaskCard({ task, onClick, onStatusChange }: any) {
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const STATUSES = ['todo', 'in-progress', 'in-review', 'done'];

  return (
    <div className="card cursor-pointer" onClick={onClick}>
      <h4 className="font-bold mb-2">{task.title}</h4>
      <p className="text-sm text-gray-600 mb-3 truncate">{task.description}</p>
      <div className="flex justify-between items-center text-xs">
        <span className={`px-2 py-1 rounded ${
          task.priority === 'high' ? 'bg-red-100 text-red-800' :
          task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
          'bg-green-100 text-green-800'
        }`}>
          {task.priority}
        </span>
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowStatusMenu(!showStatusMenu);
            }}
            className="text-gray-500 hover:text-gray-700"
          >
            ⋯
          </button>
          {showStatusMenu && (
            <div className="absolute right-0 mt-1 bg-white border border-gray-200 rounded shadow-lg z-10">
              {STATUSES.map(status => (
                <button
                  key={status}
                  onClick={(e) => {
                    e.stopPropagation();
                    onStatusChange(status);
                    setShowStatusMenu(false);
                  }}
                  className="block w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                >
                  {status.replace('-', ' ')}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TaskCard;