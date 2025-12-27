import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getTodoById } from "../api/todoService";

function TodoDetails() {
  const { id } = useParams();
  const [todo, setTodo] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getTodoById(id)
      .then((res) => setTodo(res.data))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <h3>Error: {error}</h3>;
  if (!todo) return <h3>Loading...</h3>;

  return (
    <div>
      <h2>Todo Details</h2>

      <p><strong>ID:</strong> {todo.id}</p>
      <p><strong>Title:</strong> {todo.title}</p>
      <p>
        <strong>Status:</strong>{" "}
        {todo.completed ? "✅ Completed" : "❌ Pending"}
      </p>

      <Link to="/">⬅ Back to Todos</Link>
    </div>
  );
}

export default TodoDetails;
