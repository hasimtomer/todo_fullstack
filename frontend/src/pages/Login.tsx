import React from "react";
import { useForm } from "react-hook-form";
import API, { setAuthToken } from "../api/client";
import { useAuthStore } from "../features/auth/authStore";
import { useNavigate, Link } from "react-router-dom";

type Form = { email: string; password: string };

export default function Login() {
  const { register, handleSubmit } = useForm<Form>();
  const setAuth = useAuthStore(s => s.setAuth);
  const navigate = useNavigate();

  async function onSubmit(data: Form) {
    try {
      const res = await API.post("/auth/login", data);
      const { token, user } = res.data;
      setAuth(token, user);
      setAuthToken(token);
      navigate("/todos");
    } catch (err: any) {
      alert(err.response?.data?.message || "Login failed");
    }
  }

  return (
    <div style={{padding:20}}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("email")} placeholder="Email" /><br/>
        <input {...register("password")} placeholder="Password" type="password" /><br/>
        <button type="submit">Login</button>
      </form>
      <Link to="/signup">Signup</Link>
    </div>
  );
}
