import { createContext, useContext, useReducer, useEffect } from "react";
import { kanbanReducer } from "./kanbanReducer";
import { defaultState } from "../data/DefaultState";

const KanbanContext = createContext(null);

export function KanbanProvider({ children }) {
  const [state, dispatch] = useReducer(
    kanbanReducer,
    defaultState,
    (initial) => {
      const storedState = localStorage.getItem("kanbanState");
      return storedState ? JSON.parse(storedState) : initial;
    },
  );

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("kanbanState", JSON.stringify(state));
  }, [state]);

  return (
    <KanbanContext.Provider value={{ state, dispatch }}>
      {children}
    </KanbanContext.Provider>
  );
}

export function useKanbanContext() {
  const context = useContext(KanbanContext);
  if (!context) {
    throw new Error("useKanbanContext must be used inside KanbanProvider");
  }
  return context;
}
