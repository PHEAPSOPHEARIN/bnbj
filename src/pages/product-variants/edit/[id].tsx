import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Box, Button, TextField, Typography, MenuItem } from "@mui/material";
import Sidebar from "../../../components/Sidebar";
import Navbar from "../../../components/Navbar";
import { getProducts } from "../../../services/productService";
import { getVariants, updateVariant } from "../../../services/variantService";

export default function EditVariant() {
  const router = useRouter();
  const { id } = router.query;

  const [products, setProducts] = useState<any[]>([]);
  const [variant, setVariant] = useState<any>({
    productId: "",
    name: "",
    code: "",
    purchasePrice: "",
    salePrice: "",
    quantity: "",
    type: "PHYSICAL",
    color: "",
    size: "",
  });

  useEffect(() => {
    const loadProducts = async () => setProducts(await getProducts());
    const loadVariant = async () => {
      if (id) {
        const data = await getVariants();
        const v = data.find((v: any) => v.id === Number(id));
        if (v) setVariant(v);
      }
    };
    loadProducts();
    loadVariant();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateVariant(Number(id), {
      ...variant,
      productId: Number(variant.productId),
      purchasePrice: Number(variant.purchasePrice),
      salePrice: Number(variant.salePrice),
      quantity: Number(variant.quantity),
    });
    router.push("/product-variants");
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Edit Product Variant
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            select
            label="Product"
            value={variant.productId}
            onChange={(e) =>
              setVariant({ ...variant, productId: e.target.value })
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
            value={variant.name}
            onChange={(e) => setVariant({ ...variant, name: e.target.value })}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Code"
            value={variant.code}
            onChange={(e) => setVariant({ ...variant, code: e.target.value })}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Purchase Price"
            type="number"
            value={variant.purchasePrice}
            onChange={(e) =>
              setVariant({ ...variant, purchasePrice: e.target.value })
            }
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Sale Price"
            type="number"
            value={variant.salePrice}
            onChange={(e) =>
              setVariant({ ...variant, salePrice: e.target.value })
            }
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Quantity"
            type="number"
            value={variant.quantity}
            onChange={(e) =>
              setVariant({ ...variant, quantity: e.target.value })
            }
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Type"
            select
            value={variant.type}
            onChange={(e) => setVariant({ ...variant, type: e.target.value })}
            fullWidth
            margin="normal"
          >
            <MenuItem value="PHYSICAL">PHYSICAL</MenuItem>
            <MenuItem value="DIGITAL">DIGITAL</MenuItem>
          </TextField>
          <TextField
            label="Color"
            value={variant.color}
            onChange={(e) => setVariant({ ...variant, color: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Size"
            value={variant.size}
            onChange={(e) => setVariant({ ...variant, size: e.target.value })}
            fullWidth
            margin="normal"
          />
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Update
          </Button>
        </form>
      </Box>
    </Box>
  );
}
