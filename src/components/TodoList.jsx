import TodoItem from "./TodoItem";

function TodoList({ todos, toggleTodo, deleteTodo, filter }) {
  return (
    <>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          filter={filter}
        />
      ))}
    </>
  );
}

export default TodoList;
