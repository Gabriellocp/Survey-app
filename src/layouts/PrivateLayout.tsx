import { useAuth } from "@/hooks/useAuth";
import { href, Navigate, Outlet } from "react-router";

export default function PrivateLayout() {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div>Loading</div>
  if (!user) return <Navigate to={href('/')} />
  return <Outlet />
} 