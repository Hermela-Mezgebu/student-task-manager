import { useState } from "react";
import { useTasks } from "./TaskContext";
import { useNavigate } from "react-router-dom";

function AddTaskForm() {
  const { addTask } = useTasks();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    setError(null);
    setSubmitting(true);

    const newTask = {
      id: Date.now().toString(),
      title,
      description,
      status: "Pending",
    };

    try {
      await addTask(newTask); // ✅ wait for task to be added
      navigate("/");           // ✅ navigate after successful add
    } catch (err) {
      setError(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      {error && <span style={{ color: "red" }}>{error}</span>}
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit" disabled={submitting}>
        {submitting ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
}

export default AddTaskForm;
