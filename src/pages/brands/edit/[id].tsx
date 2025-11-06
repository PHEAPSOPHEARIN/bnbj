import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Box, Button, TextField, Typography } from "@mui/material";
import Sidebar from "../../../components/Sidebar";
import Navbar from "../../../components/Navbar";
import { getBrands, updateBrand } from "../../../services/brandService";

export default function EditBrand() {
  const router = useRouter();
  const { id } = router.query;
  const [brand, setBrand] = useState({ name: "", description: "" });

  useEffect(() => {
    if (id) loadBrand();
  }, [id]);

  const loadBrand = async () => {
    const data = await getBrands();
    const current = data.find((b: any) => b.id === Number(id));
    if (current) setBrand(current);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateBrand(Number(id), brand);
    router.push("/brands");
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Edit Brand
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={brand.name}
            onChange={(e) => setBrand({ ...brand, name: e.target.value })}
            required
          />
          <TextField
            label="Description"
            fullWidth
            margin="normal"
            value={brand.description}
            onChange={(e) =>
              setBrand({ ...brand, description: e.target.value })
            }
          />
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Update
          </Button>
        </form>
      </Box>
    </Box>
  );
}
