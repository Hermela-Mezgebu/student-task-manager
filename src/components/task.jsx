import { useState } from "react";

function Task({ title, description, status, onUpdate, onComplete, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editDescription, setEditDescription] = useState(description);

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate({ title: editTitle.trim(), description: editDescription.trim() });
      setIsEditing(false);
    }
  };

  return (
    <div className="task-card">
      {isEditing ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Title"
          />
          <input
            type="text"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Description"
          />
          <div className="edit-buttons">
            <button className="save-btn" onClick={handleSave}>Save</button>
            <button className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          <h3>
            {title}
            <button className="edit-btn" onClick={() => setIsEditing(true)}>Edit</button>
          </h3>
          <p>{description}</p>
          <p>
            Status: {status}{" "}
            {status !== "Completed" && <button className="complete-btn" onClick={onComplete}>Complete</button>}
          </p>
          <button className="delete-btn" onClick={onDelete}>Delete</button>
        </>
      )}
    </div>
  );
}

export default Task;
