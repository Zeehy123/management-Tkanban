import { useState } from "react";

import Task from "../modals/Task";
import TaskCard from "../modals/TaskCard";
import { useDroppable } from "@dnd-kit/core";

export default function Column({ column, projectId }) {
  const { setNodeRef } = useDroppable({
    id: column.id,
  });
  const [showTaskModal, setShowTaskModal] = useState(false);

  return (
    <>
      <div
        ref={setNodeRef}
        className="bg-[#EAEFEF]/40 rounded-xl p-4 w-72 flex-shrink-0"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">{column.title}</h3>
          <button
            onClick={() => setShowTaskModal(true)}
            className="text-xl cursor-pointer"
          >
            +
          </button>
        </div>

        <div className="space-y-3">
          {(column.tasks || []).map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              projectId={projectId}
              columnId={column.id}
            />
          ))}
        </div>
      </div>

      {showTaskModal && (
        <Task
          columnId={column.id}
          projectId={projectId}
          onClose={() => setShowTaskModal(false)}
        />
      )}
    </>
  );
}
