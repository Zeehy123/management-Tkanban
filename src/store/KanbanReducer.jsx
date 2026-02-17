import { ActionTypes } from "./action";

export function kanbanReducer(state, action) {
  switch (action.type) {
    case ActionTypes.CREATE_PROJECT:
      return {
        ...state,
        projects: [
          {
            ...action.payload,
            columns: action.payload.columns.map((col) => ({
              ...col,
              tasks: col.tasks || [],
            })),
          },
          ...state.projects,
        ],
      };
    case "DELETE_PROJECT": {
      const filteredProjects = state.projects.filter(
        (project) => project.id !== action.payload,
      );

      return {
        ...state,
        projects: filteredProjects,
        activeProjectId:
          state.activeProjectId === action.payload
            ? filteredProjects[0]?.id || null
            : state.activeProjectId,
      };
    }

    case ActionTypes.SWITCH_PROJECT: {
      return {
        ...state,
        activeProjectId: action.payload,
      };
    }

    case ActionTypes.ADD_TASK:
      // const { task, columnId, projectId } = action.payload;
      return {
        ...state,
        projects: state.projects.map((project) => {
          if (project.id !== action.payload.projectId) return project;

          return {
            ...project,
            columns: project.columns.map((column) => {
              if (column.id !== action.payload.columnId) return column;

              return {
                ...column,
                tasks: [...column.tasks, action.payload.task],
              };
            }),
          };
        }),
      };
    case ActionTypes.UPDATE_TASK:
      return {
        ...state,
        projects: state.projects.map((project) => {
          if (project.id !== action.payload.projectId) return project;

          return {
            ...project,
            columns: project.columns.map((column) => ({
              ...column,
              tasks: column.tasks.map((task) =>
                task.id === action.payload.task.id ? action.payload.task : task,
              ),
            })),
          };
        }),
      };
    case ActionTypes.MOVE_TASK:
      const { taskId, sourceColumnId, targetColumnId, projectId } =
        action.payload;

      return {
        ...state,
        projects: state.projects.map((project) => {
          if (project.id !== projectId) return project;

          let movedTask;

          const updatedColumns = project.columns.map((col) => {
            if (col.id === sourceColumnId) {
              movedTask = col.tasks.find((t) => t.id === taskId);
              return {
                ...col,
                tasks: col.tasks.filter((t) => t.id !== taskId),
              };
            }
            return col;
          });

          return {
            ...project,
            columns: updatedColumns.map((col) => {
              if (col.id === targetColumnId && movedTask) {
                return {
                  ...col,
                  tasks: [...col.tasks, movedTask],
                };
              }
              return col;
            }),
          };
        }),
      };

    case ActionTypes.DELETE_TASK:
      return {
        ...state,
        projects: state.projects.map((project) => {
          if (project.id !== action.payload.projectId) return project;

          return {
            ...project,
            columns: project.columns.map((column) => ({
              ...column,
              tasks: column.tasks.filter(
                (task) => task.id !== action.payload.taskId,
              ),
            })),
          };
        }),
      };

    default:
      return state;
  }
}
