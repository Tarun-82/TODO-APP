import { useState, useRef } from "react";

export function AddTodo({ onAdd }) {
  const [todoText, setTodoText] = useState("");
  const [todoDate, setTodoDate] = useState("");
  const inputRef = useRef(null);

  function handleAddClick() {
    const trimmedText = todoText.trim();

    // Old vanilla-JS behaviour: agar text khali hai to input par focus karo, aage mat badho
    if (trimmedText === "") {
      inputRef.current.focus();
      return;
    }

    onAdd({ item: trimmedText, dueDate: todoDate });

    // reset fields (jaise index.js me value = '' karte the)
    setTodoText("");
    setTodoDate("");
  }

  return (
    <div className="grid-element">
      <input
        ref={inputRef}
        className="todo-input"
        type="text"
        placeholder="Enter todo here..."
        value={todoText}
        onChange={(e) => setTodoText(e.target.value)}
      />

      <div className="date-field-wrapper">
        <input
          className="todo-date"
          type="date"
          value={todoDate}
          onChange={(e) => setTodoDate(e.target.value)}
        />
        <span className="date-field-icon" />
      </div>

      <button className="btn-add" onClick={handleAddClick}>
        + ADD
      </button>
    </div>
  );
}