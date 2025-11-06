import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Box, Button, TextField, Typography, MenuItem } from "@mui/material";
import Sidebar from "../../../components/Sidebar";
import Navbar from "../../../components/Navbar";
import { getProducts } from "../../../services/productService";
import { getFeatures, updateFeature } from "../../../services/featureService";

export default function EditFeature() {
  const router = useRouter();
  const { id } = router.query;
  const [products, setProducts] = useState<any[]>([]);
  const [feature, setFeature] = useState({
    productId: "",
    name: "",
    value: "",
  });

  useEffect(() => {
    const loadProducts = async () => setProducts(await getProducts());
    const loadFeature = async () => {
      if (id) {
        const data = await getFeatures();
        const f = data.find((f: any) => f.id === Number(id));
        if (f) setFeature(f);
      }
    };
    loadProducts();
    loadFeature();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateFeature(Number(id), {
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
          Edit Feature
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
            Update
          </Button>
        </form>
      </Box>
    </Box>
  );
}
