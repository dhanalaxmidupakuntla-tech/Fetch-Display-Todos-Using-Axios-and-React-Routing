import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTodos } from "../api/todoService";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getTodos()
      .then((res) => setTodos(res.data))
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <h3>Error: {error}</h3>;

  return (
    <div>
      <h2>Todo List</h2>

      {todos.slice(0, 20).map((todo) => (
        <div key={todo.id}>
          <Link to={`/todo/${todo.id}`}>
            <strong>{todo.title}</strong>
          </Link>
          <p>Status: {todo.completed ? "✅ Completed" : "❌ Pending"}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default TodoList;
