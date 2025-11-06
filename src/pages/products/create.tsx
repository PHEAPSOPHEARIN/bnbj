import { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { createProduct } from "../../services/productService";

export default function CreateProduct() {
  const [form, setForm] = useState({
    name: "",
    code: "",
    salePrice: "",
    purchasePrice: "",
    quantity: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await createProduct({
        ...form,
        salePrice: parseFloat(form.salePrice),
        purchasePrice: parseFloat(form.purchasePrice),
        quantity: parseInt(form.quantity),
      });
      alert("Product created!");
    } catch (err) {
      console.error(err);
      alert("Failed to create product");
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Create Product
        </Typography>
        <Box
          sx={{ display: "flex", flexDirection: "column", gap: 2, width: 400 }}
        >
          <TextField
            name="name"
            label="Name"
            value={form.name}
            onChange={handleChange}
          />
          <TextField
            name="code"
            label="Code"
            value={form.code}
            onChange={handleChange}
          />
          <TextField
            name="purchasePrice"
            label="Purchase Price"
            value={form.purchasePrice}
            onChange={handleChange}
          />
          <TextField
            name="salePrice"
            label="Sale Price"
            value={form.salePrice}
            onChange={handleChange}
          />
          <TextField
            name="quantity"
            label="Quantity"
            value={form.quantity}
            onChange={handleChange}
          />
          <Button variant="contained" onClick={handleSubmit}>
            Create
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
