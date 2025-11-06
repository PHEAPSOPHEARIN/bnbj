import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Box, Button, TextField, Typography, MenuItem } from "@mui/material";
import Sidebar from "../../../components/Sidebar";
import Navbar from "../../../components/Navbar";
import { getProducts } from "../../../services/productService";
import {
  getProductImages,
  updateProductImage,
} from "../../../services/productImageService";

export default function EditProductImage() {
  const router = useRouter();
  const { id } = router.query;
  const [products, setProducts] = useState<any[]>([]);
  const [image, setImage] = useState({
    productId: "",
    url: "",
    altText: "",
    isMain: false,
  });

  useEffect(() => {
    const loadProducts = async () => setProducts(await getProducts());
    const loadImage = async () => {
      if (id) {
        const data = await getProductImages();
        const img = data.find((i: any) => i.id === Number(id));
        if (img) setImage(img);
      }
    };
    loadProducts();
    loadImage();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProductImage(Number(id), {
      ...image,
      productId: Number(image.productId),
    });
    router.push("/product-images");
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Edit Product Image
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            select
            label="Product"
            value={image.productId}
            onChange={(e) => setImage({ ...image, productId: e.target.value })}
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
            label="Image URL"
            value={image.url}
            onChange={(e) => setImage({ ...image, url: e.target.value })}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Alt Text"
            value={image.altText}
            onChange={(e) => setImage({ ...image, altText: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            select
            label="Is Main?"
            value={image.isMain ? "yes" : "no"}
            onChange={(e) =>
              setImage({ ...image, isMain: e.target.value === "yes" })
            }
            fullWidth
            margin="normal"
          >
            <MenuItem value="yes">Yes</MenuItem>
            <MenuItem value="no">No</MenuItem>
          </TextField>
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Update
          </Button>
        </form>
      </Box>
    </Box>
  );
}
