import api from "../utils/api";

export const getUsers = async () => (await api.get("/users")).data;
export const createUser = async (data: any) =>
  (await api.post("/users", data)).data;
export const deleteUser = async (id: number) =>
  (await api.delete(`/users/${id}`)).data;
