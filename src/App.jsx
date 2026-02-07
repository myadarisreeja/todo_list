import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import Filters from "./components/Filters";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("ALL");

  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, done: false }]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const deleteDone = () => {
    setTodos(todos.filter(todo => !todo.done));
  };

  const deleteAll = () => {
    setTodos([]);
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === "DONE") return todo.done;
    if (filter === "TODO") return !todo.done;
    return true;
  });

  return (
    <div className="container">
      <h2>TodoInput</h2>
      <TodoInput addTodo={addTodo} />

      <h2>TodoList</h2>
      <Filters setFilter={setFilter} />

      <TodoList
  todos={filteredTodos}
  toggleTodo={toggleTodo}
  deleteTodo={deleteTodo}
  filter={filter}
/>

      <div className="bottom-buttons">
        <button className="danger" onClick={deleteDone}>
          Delete done tasks
        </button>
        <button className="danger" onClick={deleteAll}>
          Delete all tasks
        </button>
      </div>
    </div>
  );
}

export default App;
