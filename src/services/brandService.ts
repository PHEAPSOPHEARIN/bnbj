import api from "../utils/api";

export const getBrands = async () => (await api.get("/brands")).data;
export const createBrand = async (data: any) =>
  (await api.post("/brands", data)).data;
export const updateBrand = async (id: number, data: any) =>
  (await api.put(`/brands/${id}`, data)).data;
export const deleteBrand = async (id: number) =>
  (await api.delete(`/brands/${id}`)).data;
