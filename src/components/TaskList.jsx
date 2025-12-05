import { useTasks } from "./TaskContext";
import Task from "./Task";

function TaskList() {
  const { tasks, updateTask, completeTask, deleteTask } = useTasks();

  return (
    <div>
      {tasks.map((task) => (
        <Task
          key={task.id}
          title={task.title}
          description={task.description}
          status={task.status}
          onUpdate={(data) => updateTask(task.id, data)} // pass both title & description
          onComplete={() => completeTask(task.id)}
          onDelete={() => deleteTask(task.id)}
        />
      ))}
    </div>
  );
}

export default TaskList;
