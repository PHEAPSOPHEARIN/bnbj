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
import { getFeatures, deleteFeature } from "../../services/featureService";

export default function FeaturesPage() {
  const [features, setFeatures] = useState<any[]>([]);

  const loadFeatures = async () => {
    const data = await getFeatures();
    setFeatures(data);
  };

  useEffect(() => {
    loadFeatures();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure?")) {
      await deleteFeature(id);
      loadFeatures();
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Product Features
        </Typography>
        <Button href="/features/create" variant="contained" sx={{ mb: 2 }}>
          Create Feature
        </Button>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Value</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {features.map((f) => (
              <TableRow key={f.id}>
                <TableCell>{f.product?.name}</TableCell>
                <TableCell>{f.name}</TableCell>
                <TableCell>{f.value}</TableCell>
                <TableCell>
                  <IconButton href={`/features/edit/${f.id}`}>
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(f.id)}>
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
