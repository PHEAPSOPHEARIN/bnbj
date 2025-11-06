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
import {
  getProductImages,
  deleteProductImage,
} from "../../services/productImageService";

export default function ProductImagesPage() {
  const [images, setImages] = useState<any[]>([]);

  const loadImages = async () => {
    const data = await getProductImages();
    setImages(data);
  };

  useEffect(() => {
    loadImages();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure?")) {
      await deleteProductImage(id);
      loadImages();
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Product Images
        </Typography>
        <Button
          href="/product-images/create"
          variant="contained"
          sx={{ mb: 2 }}
        >
          Add Image
        </Button>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell>Image</TableCell>
              <TableCell>Alt Text</TableCell>
              <TableCell>Main</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {images.map((img) => (
              <TableRow key={img.id}>
                <TableCell>{img.product?.name}</TableCell>
                <TableCell>
                  <img
                    src={img.url}
                    alt={img.altText || ""}
                    style={{ width: 60, height: 60, objectFit: "cover" }}
                  />
                </TableCell>
                <TableCell>{img.altText}</TableCell>
                <TableCell>{img.isMain ? "Yes" : "No"}</TableCell>
                <TableCell>
                  <IconButton href={`/product-images/edit/${img.id}`}>
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(img.id)}>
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
