import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface Props {
  children: React.ReactNode;
  requiredRole?: string;
}

function ProtectedRoute({ children, requiredRole }: Props) {
  const { user } = useAuth();

  // Not logged in
  if (!user) {
    return <Navigate to="/login" />;
  }

  // Role restriction
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/home" />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;