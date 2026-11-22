import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all"); // 'all' | 'active' | 'completed'

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    const newTask = {
      id: Date.now(),
      title: trimmed,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setText("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.length - activeCount;

  return (
    <div className="container">
      <div className="card">
        {/* Sarlavha */}
        <div className="header">
          <h1 className="title">Vazifalar</h1>
          <p className="subtitle">
            Jami: {tasks.length} • Faol: {activeCount}
          </p>
        </div>

        {/* Vazifa qo'shish formasi */}
        <form onSubmit={addTask} className="form">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Yangi vazifa yozing..."
            className="input"
          />
          <button type="submit" className="add-btn">
            Qo‘shish
          </button>
        </form>

        {/* Filtr tugmalari */}
        <div className="filters">
          {[
            { key: "all", label: "Barchasi" },
            { key: "active", label: "Faol" },
            { key: "completed", label: "Bajarilgan" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setFilter(item.key)}
              className={`filter-btn ${filter === item.key ? "active" : ""}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Vazifalar ro'yxati */}
        {filteredTasks.length === 0 ? (
          <p className="empty">Vazifalar yo‘q</p>
        ) : (
          <ul className="task-list">
            {filteredTasks.map((task) => (
              <li key={task.id} className="task-item">
                <label className="task-label">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="checkbox"
                  />
                  <span
                    className={`task-text ${task.completed ? "completed" : ""}`}
                  >
                    {task.title}
                  </span>
                </label>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="delete-btn"
                  title="O'chirish"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* Bajarilganlarni tozalash */}
        {completedCount > 0 && (
          <div className="footer">
            <button onClick={clearCompleted} className="clear-btn">
              Bajarilganlarni tozalash ({completedCount})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}