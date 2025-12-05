import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { TaskProvider } from "./components/TaskContext";
import "./index.css";

const TaskList = lazy(() => import("./components/TaskList"));
const AddTaskForm = lazy(() => import("./components/AddTaskForm"));
const TaskDetail = lazy(() => import("./components/TaskDetail"));
const NotFound = () => <h2>404 - Page Not Found</h2>;

function App() {
  return (
    <TaskProvider>
      <div className="app-container">
        <div className="header">
          <h1>Student Task Manager</h1>
        <p>welcome to student task manager website</p>
        </div>
        
        <BrowserRouter>
          <nav>
            <Link to="/">Task List</Link>
            <Link to="/add">Add Task</Link>
          </nav>

          <Suspense fallback={<div className="loading-message">Loading...</div>}>
            <Routes>
              <Route path="/" element={<TaskList />} />
              <Route path="/add" element={<AddTaskForm />} />
              <Route path="/task/:id" element={<TaskDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </div>
    </TaskProvider>
  );
}

export default App;
