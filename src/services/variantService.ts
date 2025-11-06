import api from "../utils/api";

export const getVariants = async () =>
  (await api.get("/product-variants")).data;
export const createVariant = async (data: any) =>
  (await api.post("/product-variants", data)).data;
export const updateVariant = async (id: number, data: any) =>
  (await api.put(`/product-variants/${id}`, data)).data;
export const deleteVariant = async (id: number) =>
  (await api.delete(`/product-variants/${id}`)).data;
