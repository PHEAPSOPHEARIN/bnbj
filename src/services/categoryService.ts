import api from "../utils/api";

export const getCategories = async () => (await api.get("/categories")).data;
export const createCategory = async (data: any) =>
  (await api.post("/categories", data)).data;
export const updateCategory = async (id: number, data: any) =>
  (await api.put(`/categories/${id}`, data)).data;
export const deleteCategory = async (id: number) =>
  (await api.delete(`/categories/${id}`)).data;
