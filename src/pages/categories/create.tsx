import { useState } from "react";
import { Box, Button, TextField, Typography, MenuItem } from "@mui/material";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { createCategory } from "../../services/categoryService";
import { useRouter } from "next/router";

export default function CreateCategory() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [type, setType] = useState("MainCategory");
  const [parentId, setParentId] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createCategory({ name, type, parentId });
    router.push("/categories");
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Create Category
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <TextField
            select
            label="Type"
            fullWidth
            margin="normal"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
          >
            <MenuItem value="MainCategory">MainCategory</MenuItem>
            <MenuItem value="SubCategories">SubCategories</MenuItem>
            <MenuItem value="Category">Category</MenuItem>
          </TextField>
          {type !== "MainCategory" && (
            <TextField
              label="Parent ID"
              type="number"
              fullWidth
              margin="normal"
              value={parentId || ""}
              onChange={(e) => setParentId(Number(e.target.value))}
              required
            />
          )}
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Create
          </Button>
        </form>
      </Box>
    </Box>
  );
}
