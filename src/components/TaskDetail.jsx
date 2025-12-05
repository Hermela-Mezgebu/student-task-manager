import { useParams } from "react-router-dom";
import { useTasks } from "./TaskContext";

function TaskDetail() {
  const { id } = useParams();
  const { tasks } = useTasks();

  const task = tasks.find((t) => t.id === id);

  if (!task) return <h2>Task not found</h2>;

  return (
    <div style={{ padding: 20, border: "1px solid #ccc" }}>
      <h2>{task.title}</h2>
      <p><strong>Description:</strong> {task.description}</p>
      <p><strong>Status:</strong> {task.status}</p>
      {task.file && (
        <p>
          <strong>Attachment:</strong> {task.file.name}
        </p>
      )}
    </div>
  );
}

export default TaskDetail;
