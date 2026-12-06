import { Routes, Route, Link,useNavigate } from "react-router-dom"
import {  useState } from "react";
import Home from "./pages/home"
import Menu from "./pages/menu"
import Admin from "./pages/admin"
import Login from "./pages/login"
import Register from "./pages/Register"
import ProtectedRoute from "./components/ProtectedRoutes"
import { useAuth } from "../src/context/AuthContext";
import CustomerOrders from "./pages/CustomerOrders";  
import { motion } from "framer-motion";
import Footer from "./components/footer"



function App() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  
  console.log("USER IN APP:", user);

  
  return (
    <div className="p-6">
<nav className="sticky top-0 z-50 bg-white shadow-sm border-b">
  <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">

    {/* Logo */}
    <div className="text-xl font-bold text-orange-500">
      MomoExpress
    </div>

    {/* Desktop Links */}
    <div className="hidden md:flex gap-6 items-center">
      <Link to="/" className="hover:text-orange-500">Home</Link>
      <Link to="/menu" className="hover:text-orange-500">Menu</Link>

      {user && (
        <Link to="/my-orders" className="hover:text-orange-500">
          My Orders
        </Link>
      )}

      {user?.role === "ADMIN" && (
        <Link to="/admin" className="hover:text-orange-500">
          Admin
        </Link>
      )}
    </div>

    {/* Auth Button Desktop */}
    <div className="hidden md:block">
      {user ? (
        <button
          onClick={() => {
            logout();
            navigate("/login", { replace: true });
          }}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      ) : (
        <Link
          to="/login"
          className="bg-orange-500 text-white px-4 py-2 rounded-lg"
        >
          Login
        </Link>
      )}
    </div>

    {/* Mobile Hamburger */}
    <button
      className="md:hidden text-gray-700"
      onClick={() => setMobileOpen(!mobileOpen)}
    >
      ☰
    </button>
  </div>

  {/* Mobile Menu */}
  {mobileOpen && (
  <div className="md:hidden bg-white border-t px-6 py-4 space-y-4">

    <Link
      to="/"
      onClick={() => setMobileOpen(false)}
      className="block text-gray-800 hover:text-orange-500 text-lg"
    >
      Home
    </Link>

    <Link
      to="/menu"
      onClick={() => setMobileOpen(false)}
      className="block text-gray-800 hover:text-orange-500 text-lg"
    >
      Menu
    </Link>

    {user && (
      <Link
        to="/my-orders"
        onClick={() => setMobileOpen(false)}
        className="block text-gray-800 hover:text-orange-500 text-lg"
      >
        My Orders
      </Link>
    )}

    {user?.role === "ADMIN" && (
      <Link
        to="/admin"
        onClick={() => setMobileOpen(false)}
        className="block text-gray-800 hover:text-orange-500 text-lg"
      >
        Admin
      </Link>
    )}

    <div className="pt-3 border-t">
      {user ? (
        <button
          onClick={() => {
            logout();
            navigate("/login", { replace: true });
          }}
          className="w-full bg-red-500 text-white py-2 rounded-lg"
        >
          Logout
        </button>
      ) : (
        <Link
          to="/login"
          className="block bg-orange-500 text-white text-center py-2 rounded-lg"
        >
          Login
        </Link>
      )}
    </div>

  </div>
)}
</nav>
<motion.div
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/register" element={<Register />} />
        <Route
             path="/admin"
             element={
    <ProtectedRoute requiredRole="ADMIN">
      <Admin />
    </ProtectedRoute>
  }
/>
        <Route path="/login" element={<Login />} />
        <Route
  path="/my-orders"
  element={
    <ProtectedRoute>
      <CustomerOrders />
    </ProtectedRoute>
  }
/>
      </Routes>
      <Footer></Footer>
      </motion.div>
    </div>
  )
}

export default App