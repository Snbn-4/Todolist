import React, { useState } from "react";
import { Draggable } from "@hello-pangea/dnd";

export default function Task({ task, index, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const saveEdit = () => {
    const val = editText.trim();
    if (val) onEdit(task.id, val);
    setIsEditing(false);
  };

  return (
    <Draggable draggableId={String(task.id)} index={index} isDragDisabled={isEditing}>
      {(provided, snapshot) => (
        <div
          className={`task ${snapshot.isDragging ? "dragging" : ""}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          {isEditing ? (
            <div className="edit-mode">
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                autoFocus
              />
              <div className="task-actions">
                <button className="save" onClick={saveEdit}>Save</button>
                <button className="cancel" onClick={() => setIsEditing(false)}>Cancel</button>
              </div>
            </div>
          ) : (
            <div className="view-mode">
              <p>{task.text}</p>
              {task.file && (
                <img src={task.file} alt="task" style={{ width: 120, borderRadius: 6 }} />
              )}
              <div className="task-actions">
                <button className="edit" onClick={() => setIsEditing(true)}>Edit</button>
                <button className="delete" onClick={() => onDelete(task.id)}>Delete</button>
              </div>
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
}
