import React from "react";
import Task from "./Task";

const Column = ({ title, tasks = [], onEdit, onDelete }) => {
  return (
    <div className="column">
      <h3>{title}</h3>
      {tasks.length > 0 ? (
        tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      ) : (
        <p style={{ textAlign: "center", color: "#888" }}>No tasks</p>
      )}
    </div>
  );
};

export default Column;
