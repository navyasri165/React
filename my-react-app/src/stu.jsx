
import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [priority, setPriority] = useState("Medium");

  const addTask = () => {
    if (!subject || !date) return;

    const newTask = {
      id: Date.now(),
      subject,
      date,
      priority,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setSubject("");
    setDate("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round((completedTasks / tasks.length) * 100);

  return (
    <div className="container">
      <header>
        <h1>📚 Smart Study Planner</h1>
        <p>Plan. Study. Achieve.</p>
      </header>

      <div className="dashboard">
        <div className="card">
          <h3>Total Tasks</h3>
          <h2>{tasks.length}</h2>
        </div>

        <div className="card">
          <h3>Completed</h3>
          <h2>{completedTasks}</h2>
        </div>

        <div className="card">
          <h3>Progress</h3>
          <h2>{progress}%</h2>
        </div>
      </div>

      <div className="task-form">
        <h2>Add Study Task</h2>

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button onClick={addTask}>
          Add Task
        </button>
      </div>

      <div className="task-list">
        <h2>Today's Tasks</h2>

        {tasks.map((task) => (
          <div
            key={task.id}
            className={`task ${task.priority.toLowerCase()}`}
          >
            <div>
              <h3>{task.subject}</h3>
              <p>{task.date}</p>
              <span>{task.priority}</span>
            </div>

            <div className="actions">
              <button
                onClick={() => toggleTask(task.id)}
              >
                {task.completed ? "Undo" : "Done"}
              </button>

              <button
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="quote-card">
        <h2>Motivational Quote</h2>
        <p>
          "Success is the sum of small efforts repeated
          day in and day out."
        </p>
      </div>
    </div>
  );
}

export default App;