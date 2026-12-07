import { useEffect, useState } from "react";

type Todo = { id: number; text: string; done: boolean };

const KEY = "todos";

function load(): Todo[] {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(load);
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(todos));
  }, [todos]);

  function add(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    const id = Math.max(0, ...todos.map((t) => t.id)) + 1;
    setTodos([...todos, { id, text: trimmed, done: false }]);
    setText("");
  }

  function toggle(id: number) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function remove(id: number) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  const needle = query.trim().toLowerCase();
  const shown = todos.filter((t) => t.text.toLowerCase().includes(needle));

  return (
    <main>
      <header className="sticky top-0 bg-brand px-4 pt-5 pb-5 text-center text-white sm:static sm:pb-12">
        <h1 className="text-3xl font-extrabold tracking-tight">Todos</h1>
      </header>
      <div className="mx-auto w-full max-w-xl bg-white shadow-lg sm:-mt-8 sm:rounded-2xl">
        <form onSubmit={add} className="flex gap-2 p-4">
          <input
            aria-label="New todo"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What needs doing?"
            className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-3 focus:outline-2 focus:outline-brand"
          />
          <button
            type="submit"
            className="rounded-lg bg-brand px-5 py-3 font-bold text-white focus:outline-2 focus:outline-offset-2 focus:outline-brand"
          >
            Add
          </button>
        </form>
        <div className="px-4 pb-4">
          <input
            type="search"
            aria-label="Search todos"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search todos"
            className="w-full rounded-lg border border-gray-300 px-3 py-3 focus:outline-2 focus:outline-brand"
          />
        </div>
        {todos.length > 0 && shown.length === 0 && (
          <p className="border-t border-gray-200 px-4 py-3 text-gray-500">No todos match</p>
        )}
        <ul>
          {shown.map((t) => (
            <li key={t.id} className="flex items-center gap-1 border-t border-gray-200 pr-1">
              <label className="flex size-11 shrink-0 cursor-pointer items-center justify-center">
                <input
                  type="checkbox"
                  aria-label={t.text}
                  checked={t.done}
                  onChange={() => toggle(t.id)}
                  className="size-6 accent-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                />
              </label>
              <span
                className="min-w-0 flex-1 break-words py-3"
                style={{ textDecoration: t.done ? "line-through" : "none" }}
              >
                {t.text}
              </span>
              <button
                aria-label={`Delete ${t.text}`}
                onClick={() => remove(t.id)}
                className="flex size-11 shrink-0 items-center justify-center rounded-lg text-2xl text-gray-500 hover:text-accent active:text-accent focus-visible:outline-2 focus-visible:outline-brand"
              >
                <span aria-hidden="true">×</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
