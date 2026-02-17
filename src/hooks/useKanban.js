import { ActionTypes } from "../store/action";
import { useKanbanContext } from "../store/KanbanContext";

export default function useKanban() {
  const { state, dispatch } = useKanbanContext();

  function createProject(project) {
    dispatch({
      type: ActionTypes.CREATE_PROJECT,
      payload: project,
    });
  }
  function deleteProject(projectId) {
    dispatch({
      type: "DELETE_PROJECT",
      payload: projectId,
    });
  }

  function switchProject(projectId) {
    dispatch({
      type: ActionTypes.SWITCH_PROJECT,
      payload: projectId,
    });
  }

  function addTask({ task, columnId, projectId }) {
    dispatch({
      type: ActionTypes.ADD_TASK,
      payload: { task, columnId, projectId },
    });
  }
  function moveTask(payload) {
    dispatch({
      type: ActionTypes.MOVE_TASK,
      payload,
    });
  }

  function deleteTask({ taskId, projectId }) {
    dispatch({
      type: ActionTypes.DELETE_TASK,
      payload: { taskId, projectId },
    });
  }

  return {
    state,
    createProject,
    deleteProject,
    switchProject,
    addTask,
    deleteTask,
    moveTask,
  };
}
