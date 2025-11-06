import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import DataTable from "../../components/Table";
import { getProducts } from "../../services/productService";
import { Box, Typography } from "@mui/material";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await getProducts();
    setProducts(res);
  };

  const columns = ["id", "name", "code", "salePrice", "quantity"];

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Products
        </Typography>
        <DataTable columns={columns} data={products} />
      </Box>
    </Box>
  );
}
