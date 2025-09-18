import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/lib/useAuth";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, initializing } = useAuth();
  const location = useLocation();
  if (initializing) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (!user.emailVerified) {
    if (!location.pathname.startsWith("/verify-email")) {
      return <Navigate to="/verify-email" replace />;
    }
  }
  return <>{children}</>;
}
