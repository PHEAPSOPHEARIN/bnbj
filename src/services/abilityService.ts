import api from "../utils/api";
export const getAbilities = async () => (await api.get("/abilitiess")).data;
export const createAbility = async (data: any) =>
  (await api.post("/abilitiess", data)).data;
export const deleteAbility = async (id: number) =>
  (await api.delete(`/abilitiess/${id}`)).data;
