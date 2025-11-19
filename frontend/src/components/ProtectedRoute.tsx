import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({
  children,
  adminOnly = false,
}: {
  children: JSX.Element;
  adminOnly?: boolean;
}) {
  const { user } = useAuth();

  // Si no está logueado → login
  if (!user) return <Navigate to="/login" replace />;

  // Si es ruta admin pero no es admin
  if (adminOnly && user.role !== "admin") {
    return <p style={{ padding: "2rem" }}>❌ No autorizado</p>;
  }

  return children;
}
