function TodoItem({ todo, toggleTodo, deleteTodo, filter }) {
  let statusText = "";

  if (filter === "ALL") {
    statusText = todo.done ? " - completed" : " - incomplete";
  }

  return (
    <div className="todo-item">
      <span className={todo.done ? "done" : ""}>
        {todo.text}
        {statusText}
      </span>

      <div>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => toggleTodo(todo.id)}
        />
        <button className="delete" onClick={() => deleteTodo(todo.id)}>
          🗑
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
