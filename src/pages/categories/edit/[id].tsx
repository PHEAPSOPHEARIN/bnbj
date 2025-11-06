import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Box, Button, TextField, Typography, MenuItem } from "@mui/material";
import Sidebar from "../../../components/Sidebar";
import Navbar from "../../../components/Navbar";
import {
  getCategories,
  updateCategory,
} from "../../../services/categoryService";

export default function EditCategory() {
  const router = useRouter();
  const { id } = router.query;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [category, setCategory] = useState<any>({
    name: "",
    type: "MainCategory",
    parentId: null,
  });

  useEffect(() => {
    if (id) loadCategory();
  }, [id]);

  const loadCategory = async () => {
    const data = await getCategories();
    const current = data.find((c: any) => c.id === Number(id));
    if (current) setCategory(current);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateCategory(Number(id), category);
    router.push("/categories");
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Edit Category
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={category.name}
            onChange={(e) => setCategory({ ...category, name: e.target.value })}
            required
          />
          <TextField
            select
            label="Type"
            fullWidth
            margin="normal"
            value={category.type}
            onChange={(e) => setCategory({ ...category, type: e.target.value })}
            required
          >
            <MenuItem value="MainCategory">MainCategory</MenuItem>
            <MenuItem value="SubCategories">SubCategories</MenuItem>
            <MenuItem value="Category">Category</MenuItem>
          </TextField>
          {category.type !== "MainCategory" && (
            <TextField
              label="Parent ID"
              type="number"
              fullWidth
              margin="normal"
              value={category.parentId || ""}
              onChange={(e) =>
                setCategory({ ...category, parentId: Number(e.target.value) })
              }
              required
            />
          )}
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Update
          </Button>
        </form>
      </Box>
    </Box>
  );
}
