import React from "react";
import { useTodos } from "../features/todos/useTodos";
import TodoForm from "../components/TodoForm";
import { useAuthStore } from "../features/auth/authStore";
import { setAuthToken } from "../api/client";
import { useNavigate } from "react-router-dom";

export default function Todos() {
  const { data: todos = [], isLoading } = useTodos();
  const { create, update, remove } = useTodos();
  const setAuth = useAuthStore(s => s.setAuth);
  const navigate = useNavigate();

  function logout() {
    setAuth(null);
    setAuthToken(undefined);
    navigate("/login");
  }

  if (isLoading) return <div>Loading...</div>;

  return (
    <div style={{padding:20}}>
      <h2>Todos</h2>
      <button onClick={logout}>Logout</button>
      <h3>Add</h3>
      <TodoForm onSubmit={async (d:any) => create.mutate(d)} />
      <ul>
        {todos.map((t: any) => (
          <li key={t._id}>
            <h4 style={{textDecoration: t.completed ? "line-through" : "none"}}>{t.title}</h4>
            <p>{t.description}</p>
            <button onClick={() => update.mutate({ id: t._id, data: { ...t, completed: !t.completed } })}>
              {t.completed ? "Mark Not Completed" : "Mark Completed"}
            </button>
            <button onClick={() => remove.mutate(t._id)}>Delete</button>
            <button onClick={() => {
              const newTitle = prompt("Edit title", t.title);
              if (newTitle) update.mutate({ id: t._id, data: { ...t, title: newTitle } });
            }}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
