export function TodoItem({ todoName, todoDate, onDelete }) {
  return (
    <div className="todo-row">
      <span className="todo-text">{todoName}</span>
      <span className="todo-date-label">{todoDate || "—"}</span>
      <button className="btn-delete" onClick={onDelete}>
        Delete
      </button>
    </div>
  );
}
