import React from "react";
import { useForm } from "react-hook-form";

export default function TodoForm({ onSubmit, initial }: any) {
  const { register, handleSubmit, reset } = useForm({ defaultValues: initial || { title: "", description: "" } });
  return (
    <form onSubmit={handleSubmit(async (data) => { await onSubmit(data); reset(); })}>
      <input {...register("title", { required: true })} placeholder="Title" /><br/>
      <textarea {...register("description")} placeholder="Description" /><br/>
      <button type="submit">Save</button>
    </form>
  );
}
