import { useState } from "react";
import TodoItem from "./components/TodoItem";
import { PlusCircle } from "lucide-react";
import { Moon, Sun } from "lucide-react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  const addTodo = () => {
    if (!input.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
    setInput("");
  };

  const toggleComplete = (id) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "active") return !todo.completed;
    return true;
  });

  return (
    <div className=" min-h-screen bg-gray-100 p-4 sm:p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">To-Do List</h1>
      <div className="mb-4 flex gap-2">
        <input type="text" className="border p-2 flex-1 rounded" placeholder="Tambahkan tugas..." value={input} onChange={(e) => setInput(e.target.value)} />
        <button className="bg-blue-500 text-white px-4 rounded flex items-center gap-1" onClick={addTodo}>
          <PlusCircle size={18} />
          Tambah
        </button>
      </div>

      <div className="mb-4 flex flex-wrap justify-center gap-2">
        <button onClick={() => setFilter("all")} className={`px-2 py-1 rounded ${filter === "all" ? "bg-blue-200 font-bold" : "bg-white"}`}>
          Semua
        </button>
        <button onClick={() => setFilter("active")} className={`px-2 py-1 rounded ${filter === "active" ? "bg-blue-200 font-bold" : "bg-white"}`}>
          Belum Selesai
        </button>
        <button onClick={() => setFilter("completed")} className={`px-2 py-1 rounded ${filter === "completed" ? "bg-blue-200 font-bold" : "bg-white"}`}>
          Selesai
        </button>
      </div>

      <ul>{filteredTodos.length === 0 ? <p className="text-center text-gray-500">Belum ada tugas</p> : filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} onToggle={toggleComplete} onDelete={deleteTodo} />)}</ul>
    </div>
  );
}
