
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NormalNavbar = () => {
  return (
    <nav className="w-full border-b bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600"
        >
          Khata App
        </Link>

      
        <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
          <Link to="/home" className="transition hover:text-blue-600">
            Home
          </Link>

          <Link to="/aboutus" className="transition hover:text-blue-600">
            About Us
          </Link>

          <Link to="/feedback" className="transition hover:text-blue-600">
            Feedback
          </Link>
        </div>

        
        <div className="flex items-center gap-3">
          <Button variant="outline" asChild>
            <Link to="/login">Login</Link>
          </Button>

          <Button >
            <Link to="/register">Register</Link>
          </Button>
        </div>

      </div>
    </nav>
  );
};

export default NormalNavbar;
