import { useMemo, useState } from 'react';
import './App.css';

const FILTERS = {
  all: 'All',
  active: 'Active',
  completed: 'Completed',
};

function App() {
  const [taskText, setTaskText] = useState('');
  const [filter, setFilter] = useState('all');
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Plan your day', completed: false },
    { id: 2, text: 'Create a beautiful todo list', completed: false },
  ]);

  const filteredTasks = useMemo(() => {
    if (filter === 'active') {
      return tasks.filter((task) => !task.completed);
    }
    if (filter === 'completed') {
      return tasks.filter((task) => task.completed);
    }
    return tasks;
  }, [tasks, filter]);

  const activeCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.filter((task) => task.completed).length;

  const createTask = (text) => ({
    id: Date.now() + Math.random(),
    text,
    completed: false,
  });

  const handleAddTask = (event) => {
    event.preventDefault();
    const trimmedText = taskText.trim();
    if (!trimmedText) {
      return;
    }

    setTasks((current) => [createTask(trimmedText), ...current]);
    setTaskText('');
    setFilter('all');
  };

  const handleToggleTask = (id) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  const handleClearCompleted = () => {
    setTasks((current) => current.filter((task) => !task.completed));
  };

  return (
    <div className="app-shell">
      <div className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Daily Productivity</span>
          <h1>To-Do List</h1>
          <p>
            Add, manage, and complete tasks in a smart, modern workspace.
            Everything updates instantly so you can stay focused all day.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <span>Tasks</span>
            <strong>{tasks.length}</strong>
          </div>
          <div className="stat-card">
            <span>Active</span>
            <strong>{activeCount}</strong>
          </div>
          <div className="stat-card">
            <span>Completed</span>
            <strong>{completedCount}</strong>
          </div>
        </div>
      </div>

      <div className="todo-panel">
        <form className="task-form" onSubmit={handleAddTask}>
          <label htmlFor="task-input" className="task-label">
            Add a new task
          </label>
          <div className="task-input-row">
            <input
              id="task-input"
              className="task-input"
              value={taskText}
              onChange={(event) => setTaskText(event.target.value)}
              placeholder="e.g. Read a chapter, practice coding, buy groceries"
              aria-label="New task"
            />
            <button className="task-add-button" type="submit">
              Add
            </button>
          </div>
        </form>

        <div className="task-toolbar">
          <div className="filter-group">
            {Object.entries(FILTERS).map(([key, label]) => (
              <button
                type="button"
                key={key}
                className={`filter-button ${filter === key ? 'active' : ''}`}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="clear-button"
            onClick={handleClearCompleted}
            disabled={!completedCount}
          >
            Clear completed
          </button>
        </div>

        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              {tasks.length === 0
                ? 'No tasks yet. Add something productive!' 
                : 'No tasks match this filter.'}
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div key={task.id} className="task-item">
                <button
                  type="button"
                  className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                  onClick={() => handleToggleTask(task.id)}
                  aria-label={`Mark ${task.text} as ${task.completed ? 'incomplete' : 'complete'}`}
                >
                  <span className="checkbox-icon">✓</span>
                </button>
                <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                  {task.text}
                </span>
                <button
                  type="button"
                  className="task-delete"
                  onClick={() => handleDeleteTask(task.id)}
                  aria-label={`Delete ${task.text}`}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
