import React from "react";
import { Droppable } from "@hello-pangea/dnd";
import Task from "./Task";

export default function Board({ tasks, onEdit, onDelete }) {
  const columns = ["To Do", "In Progress", "Done"];

  return (
    <div className="board">
      {columns.map((col) => {
        const items = tasks.filter((t) => t.status === col);
        return (
          <Droppable droppableId={col} key={col}>
            {(provided, snapshot) => (
              <div
                className={`column ${snapshot.isDraggingOver ? "droppable-hover" : ""}`}
                ref={provided.innerRef}
                {...provided.droppableProps}
              >
                <h2>{col}</h2>
                {items.length === 0 && <p className="empty">No tasks</p>}
                {items.map((task, index) => (
                  <Task
                    key={task.id}
                    task={task}
                    index={index}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        );
      })}
    </div>
  );
}
