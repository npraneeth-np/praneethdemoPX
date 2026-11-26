import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Navbar from "./Navbar.jsx";

export default function ProtectedRoute() {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return (
    <>
      <Navbar />
      <main className="page">
        <Outlet />
      </main>
      <footer className="footer">Tidewater Bank is a fictional demo site for Gainsight PX testing. No real money moves here.</footer>
    </>
  );
}
