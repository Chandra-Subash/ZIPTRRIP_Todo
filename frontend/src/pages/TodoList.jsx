import { useEffect, useState } from "react";
import axios from "axios";
import TodoForm from "../components/TodoForm";
import TodoItem from "../components/TodoItem";

function TodoList() {
  const [todos, setTodos] = useState([]);

  const loadTodos = () => {
    axios.get("https://ziptrrip-todo-4hwo.onrender.com/todos")
      .then((res) => {
        setTodos(res.data);
      });
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const addTodo = (title, description) => {
    axios.post("https://ziptrrip-todo-4hwo.onrender.com/todos", {
      title,
      description
    }).then(() => {
      loadTodos();
    });
  };

  const deleteTodo = (id) => {
    axios.delete(`https://ziptrrip-todo-4hwo.onrender.com/todos/${id}`)
      .then(() => {
        loadTodos();
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo Application</h1>

      <TodoForm addTodo={addTodo} />

      <hr />

      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;
