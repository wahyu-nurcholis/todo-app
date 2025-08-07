import { SquarePen, Trash2, Save } from "lucide-react";
import { useState } from "react";

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (editText.trim() === "") return;
    onEdit(todo.id, editText);
    setIsEditing(false);
  };

  return (
    <li className=" flex justify-between items-center p-2 border mb-2 bg-white rounded">
      {isEditing ? (
        <input value={editText} onChange={(e) => setEditText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleEdit()} className="flex-1 mr-2 border px-2 py-1 rounded" />
      ) : (
        <span className={`flex-1 cursor-pointer ${todo.completed ? "line-through text-gray-500" : ""}`} onClick={() => onToggle(todo.id)}>
          {todo.text}
        </span>
      )}

      <div className="flex gap-2">
        {isEditing ? (
          <button onClick={handleEdit} className="text-green-500 hover:text-green-700" title="Simpan">
            <Save size={18} />
          </button>
        ) : (
          <button
            onClick={() => {
              setIsEditing(true);
              setEditText(todo.text);
            }}
            className="text-slate-700 hover:text-yellow-700"
            title="Edit"
          >
            <SquarePen size={18} />
          </button>
        )}

        <button onClick={() => onDelete(todo.id)} className="text-red-500 hover:text-red-700" title="Hapus">
          <Trash2 size={18} />
        </button>
      </div>
    </li>
  );
}
