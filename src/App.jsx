import { useEffect, useState, useRef } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Routes, Route } from 'react-router-dom'
import About from './pages/About'
import Contact from './pages/Contact'

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [editingDesc, setEditingDesc] = useState("");
  const [editingStatus, setEditingStatus] = useState('pending');
  const editTitleRef = useRef(null);
  const editDescRef = useRef(null);
  const editStatusRef = useRef(null);

  async function fetchTodos() {
    try {
      const res = await fetch(API_BASE);
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  async function addTodo() {
    if (!title.trim()) return;
    try {
      const res = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), description: description.trim(), status: 'pending' })
      });
      const created = await res.json();
      setTodos(prev => [created, ...prev]);
      setTitle("");
      setDescription("");
    } catch (err) {
      console.error(err);
    }
  }

  async function toggleComplete(todo) {
    try {
      // toggle between 'done' and 'pending'
      const newStatus = todo.status === 'done' ? 'pending' : 'done';
      const res = await fetch(`${API_BASE}/${todo._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
      const updated = await res.json();
      setTodos(prev => prev.map(t => (t._id === updated._id ? updated : t)));
    } catch (err) {
      console.error(err);
    }
  }

  async function removeTodo(id) {
    try {
      await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
      setTodos(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  }

  function startEdit(todo) {
    setEditingId(todo._id);
    setEditingText(todo.title);
    setEditingDesc(todo.description || '');
    setEditingStatus(todo.status || 'pending');
  }

  async function saveEdit(id) {
    const titleVal = (editTitleRef.current && editTitleRef.current.value) || editingText;
    const descVal = (editDescRef.current && editDescRef.current.value) || editingDesc;
    const statusVal = (editStatusRef.current && editStatusRef.current.value) || editingStatus;
    if (!titleVal.trim()) return;
    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: titleVal.trim(), description: descVal.trim(), status: statusVal })
      });
      const updated = await res.json();
      setTodos(prev => prev.map(t => (t._id === updated._id ? updated : t)));
      setEditingId(null);
      setEditingText("");
      setEditingDesc("");
      setEditingStatus('pending');
    } catch (err) {
      console.error(err);
    }
  }

  function Home(){
    return (
      <div className="container mx-auto my-8 p-4">
        <div className="mx-auto max-w-3xl bg-gradient-to-b from-white/90 to-white rounded-2xl shadow-2xl p-6 ring-1 ring-violet-50">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">My Todos</h1>
              <p className="text-sm text-gray-500">Organize your day — {todos.length} item{todos.length !== 1 ? 's' : ''}</p>
            </div>
            <div className="text-sm text-gray-400">Stay focused</div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-6 items-center">
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Add a new todo"
              className="flex-1 p-3 border border-violet-100 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-200 transition"
              onKeyDown={e => e.key === 'Enter' && addTodo()}
            />
            <button onClick={addTodo} className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg shadow-lg transition transform hover:-translate-y-0.5">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add
            </button>
          </div>

          <div className="mb-6">
            <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Add a short description (optional)" className="w-full p-3 border border-violet-100 rounded-md shadow-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-200" rows={2} />
          </div>

          {editingId && (
            <div className="mb-6 p-4 bg-white border rounded-md shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="text-sm text-gray-600 mb-2">Editing</div>
                  <input ref={editTitleRef} defaultValue={editingText} className="w-full p-2 border rounded-md mb-2" />
                  <textarea ref={editDescRef} defaultValue={editingDesc} className="w-full p-2 border rounded-md mb-2" rows={3} />
                  <select ref={editStatusRef} defaultValue={editingStatus} className="p-2 border rounded-md">
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Done</option>
                  </select>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <button onClick={() => saveEdit(editingId)} className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">Save</button>
                  <button onClick={() => setEditingId(null)} className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded">Cancel</button>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {todos.length === 0 && (
              <div className="text-sm text-gray-500 flex flex-col items-center gap-3 py-16">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-violet-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                </svg>
                <div>No todos yet — add your first task above.</div>
              </div>
            )}
            {todos.map(todo => (
              <div key={todo._id} className="todo-item flex items-center justify-between p-3 bg-violet-50 rounded-md shadow-sm transition-transform">
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 gap-2">
                  <div className="min-w-0">
                    <>
                      <div className={todo.completed ? 'text-gray-400 line-through' : 'text-gray-800 font-medium truncate'}>{todo.title}</div>
                      {todo.description && <div className="text-sm text-gray-500 truncate">{todo.description}</div>}
                    </>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {editingId === todo._id ? (
                    <>
                      <button onClick={() => saveEdit(todo._id)} className="text-sm bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg shadow">Save</button>
                      <button onClick={() => setEditingId(null)} className="text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-lg">Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(todo)} className="flex items-center gap-2 text-sm bg-violet-500 hover:bg-violet-600 text-white px-3 py-1 rounded-lg shadow">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5h6m2 0a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2h2" />
                        </svg>
                        Edit
                      </button>
                      <button onClick={() => removeTodo(todo._id)} className="flex items-center gap-2 text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg shadow">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        Delete
                      </button>
                    </>
                  )}
                </div>
                <div className="ml-3">
                  <button onClick={() => toggleComplete(todo)} className={`text-xs px-2 py-1 rounded-full cursor-pointer ${todo.status === 'done' ? 'bg-green-100 text-green-800' : todo.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
                    {todo.status}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App;
