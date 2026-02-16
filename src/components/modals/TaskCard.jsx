import { useDraggable } from "@dnd-kit/core";
import useKanban from "../../hooks/useKanban";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";
import TaskModal from "./TaskModal";
export default function TaskCard({ task, projectId, columnId }) {
  const { deleteTask } = useKanban();
  const [isOpen, setIsopen] = useState(false);
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
    data: { columnId },
  });
  const style = {
    transform: CSS.Translate.toString(transform),
  };
  function handleDelete() {
    deleteTask({
      taskId: task.id,
      projectId,
    });
  }
  function priorityColor() {
    switch (task.priority) {
      case "LOW":
        return "bg-green-100 text-green-600";
      case "MED":
        return "bg-yellow-100 text-yellow-600";
      case "HIGH":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  }
  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        className="bg-white p-4 rounded-xl shadow-sm space-y-2"
        onClick={() => setIsopen(true)}
      >
        {/* Header */}
        <div className="flex justify-between items-start">
          <h4 className="font-semibold text-sm">{task.title}</h4>

          {/* Drag Handle */}
          <div
            {...listeners}
            {...attributes}
            className="cursor-grab text-gray-400"
          >
            ☰
          </div>
        </div>

        {task.description && (
          <p className="text-md text-gray-500">{task.description}</p>
        )}

        <div className="flex items-center justify-between pt-1">
          <span className={`text-xs px-2 py-1 rounded-full ${priorityColor()}`}>
            {task.priority}
          </span>

          {task.dueDate && (
            <span className="text-xs text-gray-400">📅 {task.dueDate}</span>
          )}

          <button
            className="text-xs text-red-400 hover:text-red-600"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>
      {isOpen && <TaskModal task={task} onClose={() => setIsopen(false)} />}
    </>
  );
}
