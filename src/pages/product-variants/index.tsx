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
import { getVariants, deleteVariant } from "../../services/variantService";

export default function VariantsPage() {
  const [variants, setVariants] = useState<any[]>([]);

  const loadVariants = async () => {
    const data = await getVariants();
    setVariants(data);
  };

  useEffect(() => {
    loadVariants();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure?")) {
      await deleteVariant(id);
      loadVariants();
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Product Variants
        </Typography>
        <Button
          href="/product-variants/create"
          variant="contained"
          sx={{ mb: 2 }}
        >
          Create Variant
        </Button>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Code</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {variants.map((v) => (
              <TableRow key={v.id}>
                <TableCell>{v.name}</TableCell>
                <TableCell>{v.code}</TableCell>
                <TableCell>{v.salePrice}</TableCell>
                <TableCell>{v.quantity}</TableCell>
                <TableCell>
                  <IconButton href={`/product-variants/edit/${v.id}`}>
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(v.id)}>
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
