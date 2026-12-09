import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function ProtectedRoute({ children, allowedRoles }) {
  const { token, role } = useAuth();
  const location = useLocation();

  console.log("PROTECTED ROUTE CHECK:", {
    path: location.pathname,
    tokenExists: !!token,
    role,
    allowedRoles,
    isRoleAllowed: allowedRoles ? allowedRoles.includes(role) : true,
  });

  if (!token) {
    console.log("REDIRECTING TO LOGIN");
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    console.log("REDIRECTING TO HOME: ROLE MISMATCH");
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
