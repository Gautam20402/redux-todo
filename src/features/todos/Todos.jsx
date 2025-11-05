import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, toggleTodo, deleteTodo } from "./todosSlice";

export function Todos() {
  const [text, setText] = useState("");
  const todos = useSelector((state) => state.todos.list);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText("");
    }
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        textAlign: "center",
        background: "#fff",
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
        borderRadius: "16px",
        padding: "32px 24px",
      }}
    >
      <h1 style={{ fontSize: "2.2rem", marginBottom: "24px", color: "#333" }}>
        Redux Todo
      </h1>
      <div
        style={{
          display: "flex",
          gap: "12px",
          justifyContent: "center",
          marginBottom: "24px",
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter a new todo..."
          style={{
            padding: "12px",
            fontSize: "1.1rem",
            borderRadius: "8px",
            border: "1px solid #ccc",
            width: "65%",
            outline: "none",
            background: "#f5f5f5",
          }}
        />
        <button
          onClick={handleAdd}
          style={{
            padding: "12px 20px",
            fontSize: "1.1rem",
            borderRadius: "8px",
            border: "none",
            background: "#007bff",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
            boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
            transition: "background 0.2s",
          }}
        >
          Add Todo
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
              background: "#f9f9f9",
              padding: "14px 18px",
              borderRadius: "8px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
            }}
          >
            <span
              onClick={() => dispatch(toggleTodo(todo.id))}
              style={{
                cursor: "pointer",
                fontSize: "1.15rem",
                color: todo.completed ? "#040404ff" : "#222",
                textDecoration: todo.completed ? "line-through" : "none",
                fontWeight: todo.completed ? "normal" : "bold",
                transition: "color 0.2s",
              }}
              title="Toggle complete"
            >
              {todo.text}
            </span>
            <button
              onClick={() => dispatch(deleteTodo(todo.id))}
              style={{
                background: "#ff4d4f",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                padding: "7px 14px",
                fontSize: "1rem",
                cursor: "pointer",
                fontWeight: "bold",
                transition: "background 0.2s",
              }}
              title="Delete todo"
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
