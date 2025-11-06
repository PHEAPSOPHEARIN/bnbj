import React, { ReactNode } from "react";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  AppBar,
  Typography,
  CssBaseline,
  ListItemIcon,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CategoryIcon from "@mui/icons-material/Category";
import InventoryIcon from "@mui/icons-material/Inventory";
import { useRouter } from "next/router";

const drawerWidth = 240;

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { name: "Dashboard", path: "/", icon: <DashboardIcon /> },
  { name: "Products", path: "/products", icon: <InventoryIcon /> },
  {
    name: "Product Variants",
    path: "/product-variants",
    icon: <InventoryIcon />,
  },
  { name: "Features", path: "/features", icon: <InventoryIcon /> },
  { name: "Product Images", path: "/product-images", icon: <InventoryIcon /> },
  { name: "Categories", path: "/categories", icon: <CategoryIcon /> },
  { name: "Roles", path: "/roles", icon: <CategoryIcon /> },
  { name: "Abilities", path: "/abilities", icon: <CategoryIcon /> },
  { name: "Role-Abilities", path: "/role-abilities", icon: <CategoryIcon /> },
  { name: "Carts", path: "/carts", icon: <CategoryIcon /> },
  { name: "Orders", path: "/orders", icon: <CategoryIcon /> },
];

export default function Layout({ children }: LayoutProps) {
  const router = useRouter();
  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Admin Dashboard
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: "auto" }}>
          <List>
            {navItems.map((item) => (
              <ListItemButton
                key={item.name}
                selected={router.pathname === item.path}
                onClick={() => router.push(item.path)}
              >
                {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
                <ListItemText primary={item.name} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: "background.default", p: 3 }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}
