import { Link } from "react-router-dom";

function TodoItem({ todo, deleteTodo }) {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "10px",
        margin: "10px 0"
      }}
    >
      <h3>{todo.title}</h3>

      <p>{todo.description}</p>

      <p>Status: {todo.completed ? "Completed" : "Pending"}</p>

      <button onClick={() => deleteTodo(todo.id)}>
        Delete
      </button>

      {" "}

      <Link to={`/todo?id=${todo.id}`}>
        <button>View</button>
      </Link>
    </div>
  );
}

export default TodoItem;