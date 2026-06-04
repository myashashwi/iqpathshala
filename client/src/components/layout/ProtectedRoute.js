import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ProtectedRoute({ children, roles }) {
  const { user, loading, isAuth } = useAuth();
  const loc = useLocation();

  if (loading) return (
    <div className="spinner-wrap">
      <div className="spinner" />
    </div>
  );

  if (!isAuth) return <Navigate to="/login" state={{ from: loc }} replace />;

  if (roles && !roles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
