
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import api from "@/api/api";

export default function Navbar({ role = "customer" }) {
  const navigate = useNavigate();

  // Navigation links based on user role
  const navLinks = {
    admin: [
      { name: "Dashboard", path: "/admindashboard" },
      { name: "Users", path: "/admin/users" },
      { name: "Shopkeepers", path: "/admin/shopkeepers" },
    ],

    shopkeeper: [
      { name: "Dashboard", path: "/shopkeeperdashboard" },
      { name: "Customers", path: "/shopkeeper/customers" },
      { name: "Khata Records", path: "/shopkeeper/khata" },
    ],

    customer: [
      { name: "Dashboard", path: "/customerdashboard" },
      { name: "My Khata", path: "/customer/khata" },
      { name: "Transactions", path: "/customer/transactions" },
    ],
  };

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      navigate("/login");
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  return (
    <nav className="w-full border-b bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          Khata App
        </Link>

        {/* Navigation links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks[role]?.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm font-medium text-gray-600 hover:text-blue-600 transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Logout */}
        <Button onClick={handleLogout} variant="destructive">
          Logout
        </Button>

      </div>
    </nav>
  );
}
