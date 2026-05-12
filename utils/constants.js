export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";

export const PRODUCT_CATEGORIES = [
  "Electronics",
  "Accessories",
  "Clothing",
  "Books",
];

export const LOGIN_CREDENTIALS = {
  email: "admin@test.com",
  password: "admin123",
};

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  PRODUCTS: "/products",
  CART: "/cart",
  CHECKOUT: "/checkout",
};

export const API_ROUTES = {
  LOGIN: "/api/login",
  PRODUCTS: "/api/products",
  USERS: "/api/users",
};
