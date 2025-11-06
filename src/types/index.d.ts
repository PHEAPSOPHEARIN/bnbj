export interface Product {
  id: number;
  name: string;
  code: string;
  type: "PHYSICAL" | "DIGITAL";
  salePrice: number;
  purchasePrice: number;
  quantity: number;
  categoryId: number;
  brandId?: number;
}

export interface ProductVariant {
  id: number;
  productId: number;
  name: string;
  code: string;
  salePrice: number;
  purchasePrice: number;
  quantity: number;
  type: "PHYSICAL" | "DIGITAL";
  color?: string;
  size?: string;
}

export interface ProductFeature {
  id: number;
  productId: number;
  name: string;
  value: string;
}

export interface ProductImage {
  id: number;
  productId: number;
  url: string;
  altText?: string;
  isMain: boolean;
}

export interface Category {
  id: number;
  name: string;
  type: string;
  parentId?: number | null;
  subcategories?: Category[];
}

export interface Role {
  id: number;
  name: string;
}
export interface Ability {
  id: number;
  name: string;
  description?: string;
}
export interface CartItem {
  id: number;
  quantity: number;
  productId: number;
  productName?: string;
}
export interface Cart {
  id: number;
  userId: number;
  user?: { email: string };
  cartItems?: CartItem[];
}

export interface Order {
  id: number;
  userId: number;
  user?: { email: string };
  status: string;
  totalAmount: number;
}

export interface Category {
  id: number;
  name: string;
  type: string;
  parentId?: number | null;
  subcategories?: Category[];
}

export interface Role {
  id: number;
  name: string;
}
export interface Ability {
  id: number;
  name: string;
  description?: string;
}
