import { Navigate, Outlet } from "react-router"

export const ProtectedRoute = () => {
  // 2. If not logged in, redirect to login and replace history so the "Back" button doesn't loop
  if (!localStorage.getItem("id")) {
    return <Navigate to="/" replace />
  }

  // 3. If logged in, render the child routes
  return <Outlet />
}
