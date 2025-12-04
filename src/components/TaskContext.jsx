import { createContext, useReducer, useContext, useCallback } from "react";

export const TaskContext = createContext();

const ACTIONS = {
  ADD: "ADD",
  UPDATE: "UPDATE",
  DELETE: "DELETE",
  COMPLETE: "COMPLETE",
};

const taskReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD:
      return [...state, action.payload];
    case ACTIONS.UPDATE:
      return state.map((task) =>
        task.id === action.payload.id ? { ...task, ...action.payload.data } : task
      );
    case ACTIONS.DELETE:
      return state.filter((task) => task.id !== action.payload);
    case ACTIONS.COMPLETE:
      return state.map((task) =>
        task.id === action.payload ? { ...task, status: "Completed" } : task
      );
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const initialTasks = [
    { id: "1", title: "Study React", description: "Components lesson", status: "Pending" },
    { id: "2", title: "Do homework", description: "Math exercises", status: "Pending" },
  ];

  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);

  // Async task actions using promises
  const addTask = useCallback((task) => {
    return new Promise((resolve) => {
      dispatch({ type: ACTIONS.ADD, payload: task });
      resolve(task);
    });
  }, []);

 const updateTask = useCallback((id, data) => {
  return new Promise((resolve) => {
    dispatch({ type: ACTIONS.UPDATE, payload: { id, data } });
    resolve({ id, data });
  });
}, []);


  const deleteTask = useCallback((id) => {
    return new Promise((resolve) => {
      dispatch({ type: ACTIONS.DELETE, payload: id });
      resolve(id);
    });
  }, []);

  const completeTask = useCallback((id) => {
    return new Promise((resolve) => {
      dispatch({ type: ACTIONS.COMPLETE, payload: id });
      resolve(id);
    });
  }, []);

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask, completeTask }}>
      {children}
    </TaskContext.Provider>
  );
};

// Custom hook
export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks must be used within TaskProvider");
  return context;
};
