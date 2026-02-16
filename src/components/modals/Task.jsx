import { useState } from "react";
import useKanban from "../../hooks/useKanban";
import { motion } from "framer-motion";

export default function Task({ columnId, projectId, onClose, existingTask }) {
  const { addTask } = useKanban();

  const [title, setTitle] = useState(existingTask?.title || "");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("MED");
  const [dueDate, setDueDate] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) return;

    const taskData = {
      id: existingTask ? existingTask.id : Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate,
    };

    if (existingTask) {
      updateTask({
        task: taskData,
        projectId,
        columnId,
      });
    } else {
      addTask({
        task: taskData,
        columnId,
        projectId,
      });
    }

    onClose();
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8 }}
        className="bg-[#F0FFC3] p-6 rounded-xl w-[420px] shadow-lg"
      >
        <h2 className="text-lg font-semibold mb-4">Create Task</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* TITLE */}
          <div>
            <label className="block text-sm font-semibold mb-1">
              Task Title
            </label>
            <input
              type="text"
              placeholder="Enter task title"
              className="w-full p-2 rounded border border-[#F8A8BD] focus:outline-none focus:ring-2 focus:ring-[#F57799]/40"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="block text-sm font-semibold mb-1">
              Description
            </label>
            <textarea
              rows="3"
              placeholder="Enter description"
              className="w-full p-2 rounded border border-[#F8A8BD] focus:outline-none focus:ring-2 focus:ring-[#F57799]/40"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* PRIORITY */}
          <div>
            <label className="block text-sm font-semibold mb-1">Priority</label>
            <select
              className="w-full p-2 rounded border border-[#F8A8BD] focus:outline-none focus:ring-2 focus:ring-[#F57799]/40"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="LOW">Low</option>
              <option value="MED">Medium</option>
              <option value="HIGH">High</option>
            </select>
          </div>

          {/* DUE DATE */}
          <div>
            <label className="block text-sm font-semibold mb-1">Due Date</label>
            <input
              type="date"
              className="w-full p-2 rounded border border-[#F8A8BD] focus:outline-none focus:ring-2 focus:ring-[#F57799]/40"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          {/* BUTTONS */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border border-gray-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-[#F57799] text-white px-4 py-2 rounded hover:opacity-90"
            >
              Create
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
