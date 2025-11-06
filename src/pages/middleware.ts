import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Define protected routes (only accessible if logged in)
const protectedRoutes = [
  "/dashboard",
  "/products",
  "/orders",
  "/profile",
  "/settings",
];

// Define public routes
const publicRoutes = ["/", "/login", "/signup", "/about", "/contact"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 1️⃣ Skip middleware for static files, Next internals, and API routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // 2️⃣ Get authentication token from cookies
  const token = req.cookies.get("token")?.value;

  // 3️⃣ Handle protected routes
  if (protectedRoutes.some(route => pathname.startsWith(route)) && !token) {
    // Prevent redirect loop
    if (pathname !== "/login") {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  // 4️⃣ Handle login/signup when already logged in
  if ((pathname === "/login" || pathname === "/signup") && token) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // 5️⃣ Optional: redirect root "/" based on login status
  if (pathname === "/") {
    if (token) {
      // Logged-in users go to dashboard
      return NextResponse.redirect(new URL("/dashboard", req.url));
    } else {
      // Guests stay on home page
      return NextResponse.next();
    }
  }

  // 6️⃣ General safety: continue request if no redirect needed
  return NextResponse.next();
}

// 7️⃣ Apply middleware to specific routes
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/products/:path*",
    "/orders/:path*",
    "/profile/:path*",
    "/settings/:path*",
    "/login",
    "/signup",
    "/",
  ],
};
