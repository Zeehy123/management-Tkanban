import { DndContext } from "@dnd-kit/core";
import useKanban from "../../hooks/useKanban";
import Column from "./Column";

export default function Board() {
  const { state, moveTask } = useKanban();

  const activeProject = state.projects.find(
    (p) => p.id === state.activeProjectId,
  );

  function handleDragEnd(event) {
    const { active, over } = event;

    if (!over) return;

    const taskId = active.id;
    const sourceColumnId = active.data.current.columnId;
    const targetColumnId = over.id;

    if (sourceColumnId !== targetColumnId) {
      moveTask({
        taskId,
        sourceColumnId,
        targetColumnId,
        projectId: activeProject.id,
      });
    }
  }

  if (!activeProject) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        Create a board to get started!
      </div>
    );
  }
  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="flex gap-6 p-6 overflow-x-auto">
        {activeProject.columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            projectId={activeProject.id}
          />
        ))}
      </div>
    </DndContext>
  );
}
