import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { getBrands, deleteBrand } from "../../services/brandService";

export default function BrandsPage() {
  const [brands, setBrands] = useState<any[]>([]);

  const loadBrands = async () => {
    const data = await getBrands();
    setBrands(data);
  };

  useEffect(() => {
    loadBrands();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure?")) {
      await deleteBrand(id);
      loadBrands();
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Brands
        </Typography>
        <Button href="/brands/create" variant="contained" sx={{ mb: 2 }}>
          Create Brand
        </Button>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {brands.map((brand) => (
              <TableRow key={brand.id}>
                <TableCell>{brand.name}</TableCell>
                <TableCell>{brand.description}</TableCell>
                <TableCell>
                  <IconButton href={`/brands/edit/${brand.id}`}>
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(brand.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
}
