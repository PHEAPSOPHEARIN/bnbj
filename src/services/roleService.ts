import api from "../utils/api";
export const getRoles = async () => (await api.get("/roles")).data;
export const createRole = async (data: any) =>
  (await api.post("/roles", data)).data;
export const deleteRole = async (id: number) =>
  (await api.delete(`/roles/${id}`)).data;
