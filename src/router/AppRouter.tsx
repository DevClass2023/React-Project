import { Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";
import type { ReactElement } from "react";
import { useAuth } from "../context/AuthContext";

const LoginPage = lazy(() => import("../pages/LoginPage"));
const AdminLayout = lazy(() => import("../layouts/AdminLayout"));
const AdminDashboardPage = lazy(() => import("../pages/AdminDashboardPage"));

const ProtectedRoute = ({ children }: { children: ReactElement }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const AppRouter = () => {
  return (
    <Suspense
      fallback={
        <div className="route-loading" role="status" aria-live="polite">
          Loading…
        </div>
      }
    >
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <AdminDashboardPage />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRouter;