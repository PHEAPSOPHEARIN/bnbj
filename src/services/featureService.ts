import api from "../utils/api";
export const getFeatures = async () => (await api.get("/features")).data;
export const createFeature = async (data: any) =>
  (await api.post("/features", data)).data;
export const deleteFeature = async (id: number) =>
  (await api.delete(`/features/${id}`)).data;
export const updateFeature = async (id: number, data: any) =>
  (await api.put(`/features/${id}`, data)).data;
