import { useQuery, useMutation, useQueryClient } from "react-query";
import API from "../../api/client";

export function useTodos() {
  const qc = useQueryClient();
  const fetch = useQuery("todos", async () => {
    const res = await API.get("/todos");
    return res.data;
  });

  const create = useMutation((payload: any) => API.post("/todos", payload), {
    onSuccess: () => qc.invalidateQueries("todos")
  });
  const update = useMutation(({ id, data }: any) => API.put(`/todos/${id}`, data), { onSuccess: () => qc.invalidateQueries("todos") });
  const remove = useMutation((id: string) => API.delete(`/todos/${id}`), { onSuccess: () => qc.invalidateQueries("todos") });

  return { ...fetch, create, update, remove };
}
