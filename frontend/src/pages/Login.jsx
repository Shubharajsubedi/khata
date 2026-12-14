
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Link, useNavigate } from "react-router-dom";
import api from "../api/api"
import { useForm } from "react-hook-form";
import Navbar from "@/components/Reusable/Navbar";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const handleLogin = async (data) => {
    try {
      const res = await api.post("/auth/login", {
        email: data.email,
        password: data.password,
      });

      console.log("Backend response:", res.data);

      const role = res.data.users?.role;

      console.log("Logged-in role:", role);

      if (role === "admin") {
        navigate("/admindashboard");
      } else if (role === "shopkeeper") {
        navigate("/shopkeeperdashboard");
      } else if (role === "customer") {
        navigate("/customerdashboard");
      } else {
        console.log("Unknown role:", role);
      }

    } catch (error) {
      console.log(
        "Login error:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <>
    
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
            
        <Card className="w-full max-w-md shadow-xl">
            <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">
                Khata App
            </CardTitle>

            <CardDescription>
                Login to your account
            </CardDescription>
            </CardHeader>

            <CardContent>
            <form
                onSubmit={handleSubmit(handleLogin)}
                className="space-y-5"
            >
                <div className="space-y-2">
                <Label>Email</Label>
                <Input
                    type="email"
                    placeholder="Enter your email"
                    {...register("email", {
                    required: "Email is required",
                    })}
                />
                {errors.email && (
                    <p className="text-sm text-red-500">
                    {errors.email.message}
                    </p>
                )}
                </div>

                <div className="space-y-2">
                <Label>Password</Label>
                <Input
                    type="password"
                    placeholder="Enter your password"
                    {...register("password", {
                    required: "Password is required",
                    minLength: {
                        value: 4,
                        message: "Password must be at least 4 characters",
                    },
                    })}
                />
                {errors.password && (
                    <p className="text-sm text-red-500">
                    {errors.password.message}
                    </p>
                )}
                </div>

                <Button type="submit" className="w-full">
                Login
                </Button>
            </form>

            <p className="text-center text-sm mt-5">
                Don't have an account?{" "}
                <Link to="/register" className="text-blue-600 font-medium">
                Register
                </Link>
            </p>
            </CardContent>
        </Card>
        </div>
    </>
  );
}
