import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Todos from "./pages/Todos";
import { QueryClient, QueryClientProvider } from "react-query";
import { useAuthStore } from "./features/auth/authStore";
import { setAuthToken } from "./api/client";

const queryClient = new QueryClient();

export default function App() {
  const token = useAuthStore(s => s.token);

  // FIX: Convert null → undefined
  useEffect(() => {
    setAuthToken(token ?? undefined);
  }, [token]);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/todos"
            element={token ? <Todos /> : <Navigate to="/login" />}
          />
          <Route
            path="*"
            element={<Navigate to={token ? "/todos" : "/login"} />}
          />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
