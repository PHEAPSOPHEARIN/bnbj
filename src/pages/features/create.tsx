import { useEffect, useState } from "react";
import { Box, Button, TextField, Typography, MenuItem } from "@mui/material";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { getProducts } from "../../services/productService";
import { createFeature } from "../../services/featureService";
import { useRouter } from "next/router";

export default function CreateFeature() {
  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]);
  const [feature, setFeature] = useState({
    productId: "",
    name: "",
    value: "",
  });

  useEffect(() => {
    const loadProducts = async () => {
      const data = await getProducts();
      setProducts(data);
    };
    loadProducts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createFeature({
      ...feature,
      productId: Number(feature.productId),
    });
    router.push("/features");
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Create Feature
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            select
            label="Product"
            value={feature.productId}
            onChange={(e) =>
              setFeature({ ...feature, productId: e.target.value })
            }
            fullWidth
            margin="normal"
            required
          >
            {products.map((p) => (
              <MenuItem key={p.id} value={p.id}>
                {p.name}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Name"
            value={feature.name}
            onChange={(e) => setFeature({ ...feature, name: e.target.value })}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Value"
            value={feature.value}
            onChange={(e) => setFeature({ ...feature, value: e.target.value })}
            fullWidth
            margin="normal"
            required
          />
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Create
          </Button>
        </form>
      </Box>
    </Box>
  );
}
