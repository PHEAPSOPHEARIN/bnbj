import axios from "axios";

// Base API (can be set in .env as NEXT_PUBLIC_API_URL)
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:%000/api";

export interface Order {
  id: number;
  customerId: number;
  status: "pending" | "processing" | "shipped" | "completed" | "cancelled";
  total: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderDTO {
  customerId: number;
  products: { productId: number; quantity: number }[];
}

export interface UpdateOrderDTO {
  status?: Order["status"];
  products?: { productId: number; quantity: number }[];
}

// Get all orders
export const getOrders = async (): Promise<Order[]> => {
  const res = await axios.get(`${API_URL}/orders`);
  return res.data;
};

// Get order by ID
export const getOrderById = async (id: number): Promise<Order> => {
  const res = await axios.get(`${API_URL}/orders/${id}`);
  return res.data;
};

// Create order
export const createOrder = async (data: CreateOrderDTO): Promise<Order> => {
  const res = await axios.post(`${API_URL}/orders`, data);
  return res.data;
};

// Update order
export const updateOrder = async (
  id: number,
  data: UpdateOrderDTO
): Promise<Order> => {
  const res = await axios.put(`${API_URL}/orders/${id}`, data);
  return res.data;
};

// Delete order
export const deleteOrder = async (id: number): Promise<{ message: string }> => {
  const res = await axios.delete(`${API_URL}/orders/${id}`);
  return res.data;
};
