import { useEffect, useState } from "react";
import { api, type Todo } from "./api.js";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    try {
      setTodos(await api.list());
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;
    try {
      await api.add(value);
      setTitle("");
      await refresh();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function handleToggle(id: string) {
    await api.toggle(id);
    await refresh();
  }

  async function handleRemove(id: string) {
    await api.remove(id);
    await refresh();
  }

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <main className="app">
      <section className="card">
        <header className="header">
          <h1>Devin Tasks</h1>
          <p className="subtitle">
            {loading
              ? "Loading…"
              : `${remaining} of ${todos.length} task${todos.length === 1 ? "" : "s"} remaining`}
          </p>
        </header>

        <form className="new-task" onSubmit={handleAdd}>
          <input
            aria-label="New task title"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        {error && <p className="error">{error}</p>}

        <ul className="task-list">
          {todos.map((todo) => (
            <li key={todo.id} className={todo.completed ? "done" : ""}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo.id)}
                />
                <span>{todo.title}</span>
              </label>
              <button
                className="delete"
                aria-label={`Delete ${todo.title}`}
                onClick={() => handleRemove(todo.id)}
              >
                ×
              </button>
            </li>
          ))}
          {!loading && todos.length === 0 && (
            <li className="empty">No tasks yet — add your first one above.</li>
          )}
        </ul>
      </section>
    </main>
  );
}
