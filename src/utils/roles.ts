export const rolePermissions = {
  SUPER_ADMIN: [
    "users",
    "products",
    "orders",
    "customers",
    "reports",
    "settings",
    "audit-logs",
  ],
  ADMIN: ["products", "orders", "customers", "reports"],
  MANAGER: ["orders", "customers"],
  STAFF: ["products", "orders"],
};
