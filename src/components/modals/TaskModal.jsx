export default function TaskModal({ task, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      {/* Modal Box */}
      <div className="bg-white w-[500px] rounded-2xl shadow-xl p-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-black text-xl"
        >
          ✕
        </button>

        {/* Title Section */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">{task.title}</h2>

          {task.priority && (
            <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
              {task.priority}
            </span>
          )}
        </div>

        {/* Description */}
        <div>
          <h4 className="text-sm font-semibold mb-2 text-gray-500">
            Description
          </h4>

          <p className="text-gray-700 whitespace-pre-wrap">
            {task.description || "No description provided."}
          </p>
        </div>

        {/* Due Date */}
        {task.dueDate && (
          <div className="mt-6 text-sm text-gray-500">
            📅 Due: {task.dueDate}
          </div>
        )}
      </div>
    </div>
  );
}
