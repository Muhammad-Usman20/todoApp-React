import { useState } from "react";
import "./App.css"; // import CSS file

function App() {
  const [todos, setTodos] = useState([]); // store todos
  const [input, setInput] = useState(""); // store input text
  const [editIndex, setEditIndex] = useState(null); // track edit mode

  // Add or Update Todo
  const handleAdd = () => {
    if (input.trim() === "") return;

    if (editIndex !== null) {
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = input;
      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      setTodos([...todos, input]);
    }
    setInput("");
  };

  // Edit Todo
  const handleEdit = (index) => {
    setInput(todos[index]);
    setEditIndex(index);
  };

  // Delete single Todo
  const handleDelete = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  // Delete all Todos
  const handleDeleteAll = () => {
    setTodos([]);
  };

  return (
    <div className="app">
      <h1>📝 ToDo App</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter todo..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleAdd}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
        <button className="delete-all" onClick={handleDeleteAll}>
          Delete All
        </button>
      </div>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            <span>{todo}</span>
            <div>
              <button className="edit" onClick={() => handleEdit(index)}>
                Edit
              </button>
              <button className="delete" onClick={() => handleDelete(index)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
