import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
} from "@mui/material";
import axiosClient from "../api/axiosClient";
import { Cart } from "../types";

export default function CartsPage() {
  const [carts, setCarts] = useState<Cart[]>([]);

  const fetchCarts = async () => {
    const res = await axiosClient.get("/carts");
    setCarts(res.data);
  };

  useEffect(() => {
    fetchCarts();
  }, []);

  const handleDelete = async (id: number) => {
    await axiosClient.delete(`/carts/${id}`);
    fetchCarts();
  };

  return (
    <Box>
      <Typography variant="h4">Carts</Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>User</TableCell>
            <TableCell>Total Items</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {carts.map((cart) => (
            <TableRow key={cart.id}>
              <TableCell>{cart.id}</TableCell>
              <TableCell>{cart.user?.email || cart.userId}</TableCell>
              <TableCell>{cart.cartItems?.length || 0}</TableCell>
              <TableCell>
                <Button onClick={() => handleDelete(cart.id)} color="error">
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}
