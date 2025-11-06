// components/RequireAuth.tsx
"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthProvider";

interface RequireAuthProps {
  children: React.ReactNode;
  requireRole?: string;
}

export default function RequireAuth({ children, requireRole }: RequireAuthProps) {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    
    if (!loading && !token) {
      router.push("/login");
      return;
    }

    // If role is required, check user's role
    if (!loading && requireRole && user?.role !== requireRole) {
      router.push("/dashboard"); // Redirect to dashboard if role doesn't match
      return;
    }
  }, [loading, user, router, requireRole]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Prevent flash of content before redirect
  }

  return <>{children}</>;
}
