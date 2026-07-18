import { useState, useEffect } from "react";
import AppName from "./Components/AppName";
import { AddTodo } from "./Components/AddTodo";
import { TodoItem } from "./Components/TodoItem";
import "./App.css";

function App() {
  
  const [todoList, setTodoList] = useState(() => {
    const savedData = localStorage.getItem("todoList");
    return savedData ? JSON.parse(savedData) : [];
  });

  
  useEffect(() => {
    localStorage.setItem("todoList", JSON.stringify(todoList));
  }, [todoList]);

  function handleAddTodo(newTodo) {
    setTodoList((prevList) => [...prevList, newTodo]);
  }

  function handleDeleteTodo(indexToDelete) {
    setTodoList((prevList) =>
      prevList.filter((_, index) => index !== indexToDelete)
    );
  }

  return (
    <div className="app-card">
      <AppName />

      <AddTodo onAdd={handleAddTodo} />

      <div className="container-element">
        {todoList.length === 0 ? (
          <div className="empty-state">No tasks yet. Add one above!</div>
        ) : (
          todoList.map((todo, index) => (
            <TodoItem
              key={index}
              todoName={todo.item}
              todoDate={todo.dueDate}
              onDelete={() => handleDeleteTodo(index)}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;