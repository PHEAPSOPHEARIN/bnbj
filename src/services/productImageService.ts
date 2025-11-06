const API = "/api/productimages";

export const getProductImages = async () => {
  const res = await fetch(API);
  return res.json();
};

export const createProductImage = async (data: any) => {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateProductImage = async (id: number, data: any) => {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteProductImage = async (id: number) => {
  const res = await fetch(`${API}/${id}`, { method: "DELETE" });
  return res.json();
};
