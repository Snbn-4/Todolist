import React, { useMemo, useState } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import Board from "./components/Board";
import debounce from "./utils/debounce";
import "./app.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [query, setQuery] = useState("");       // what we actually use to filter
  const [typed, setTyped] = useState("");       // what user is typing (immediate UI)
  const [newTask, setNewTask] = useState("");
  const [file, setFile] = useState(null);

  // 👇 stable debounced setter (created once)
  const debouncedSetQuery = useMemo(() => debounce(setQuery, 300), []);

  // derived list for display only (don’t store another state)
  const visibleTasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tasks;
    return tasks.filter((t) => t.text.toLowerCase().includes(q));
  }, [tasks, query]);

  // add
  const addTask = () => {
    if (!newTask.trim() && !file) return;
    const newItem = {
      id: Date.now().toString(),
      text: newTask.trim() || "Untitled",
      status: "To Do",
      file: file ? URL.createObjectURL(file) : null,
    };
    setTasks((prev) => [...prev, newItem]);
    setNewTask("");
    setFile(null);
  };

  // edit
  const editTask = (id, text) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)));
  };

  // delete
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // drag result
  const onDragEnd = (result) => {
    const { destination, draggableId } = result;
    if (!destination) return;

    // safest: while searching, ignore drag (indexes don’t match filtered lists)
    if (query.trim()) return;

    // just update status using id; don’t reorder by indexes
    const destCol = destination.droppableId;
    setTasks((prev) =>
      prev.map((t) => (String(t.id) === String(draggableId) ? { ...t, status: destCol } : t))
    );
  };

  return (
    <div className="app-container">
      <div className="app-box">
        <h1>📌 Kanban Board</h1>

        {/* Search (debounced) */}
        <input
          className="search"
          type="text"
          placeholder="🔍 Search tasks..."
          value={typed}
          onChange={(e) => {
            const v = e.target.value;
            setTyped(v);          // update field immediately
            debouncedSetQuery(v); // update actual filter after 300ms
          }}
        />

        {/* Add Task */}
        <div className="task-inputs">
          <input
            type="text"
            placeholder="Enter new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
          <button onClick={addTask}>Add</button>
        </div>

        {/* DnD context */}
        <DragDropContext onDragEnd={onDragEnd}>
          <Board tasks={visibleTasks} onEdit={editTask} onDelete={deleteTask} />
        </DragDropContext>
      </div>
    </div>
  );
}
