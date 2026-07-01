import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";

function TodoDetails() {
  const [searchParams] = useSearchParams();
  const [todo, setTodo] = useState(null);

  const id = searchParams.get("id");

  useEffect(() => {
    axios.get("https://ziptrrip-todo-4hwo.onrender.com/todos")
      .then((res) => {
        const selectedTodo = res.data.find(
          (item) => item.id === Number(id)
        );
        setTodo(selectedTodo);
      });
  }, [id]);

  if (!todo) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo Details</h1>

      <h2>{todo.title}</h2>

      <p>{todo.description}</p>

      <p>
        Status: {todo.completed ? "Completed" : "Pending"}
      </p>

      <Link to="/">
        <button>Back</button>
      </Link>
    </div>
  );
}

export default TodoDetails;
