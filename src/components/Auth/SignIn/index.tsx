"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Loader from "@/components/Common/Loader";
import Logo from "@/components/Layout/Header/Logo";

const Signin = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({
    email: "",
    password: "",
    general: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const validateForm = () => {
    const { email, password } = loginData;
    const newErrors: { email?: string; password?: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) newErrors.email = "Email is required.";
    else if (!emailRegex.test(email)) newErrors.email = "Invalid email address.";

    if (!password) newErrors.password = "Password is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

  // First validate client side
    if (!validateForm()) {
       return;
    }

  setLoading(true);
  setErrors({ email: "", password: "", general: "" });

  const formData = new FormData(e.currentTarget);
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  console.log("befor call");
  const res = await signIn("credentials", {
    email:email,
    password:password,
    redirect: false
  });
  setLoading(false);

  if (res?.error) {
    setErrors((prev) => ({
      ...prev,
      general: res?.error || "Invalid credentials",
    }));
    setLoading(false);
  } else {
    router.push("/adminDashboard"); 
  }
};

  

  return (
    <div className="max-w-md mx-auto mt-10 p-8 bg-white shadow-md rounded-xl">
      <div className="text-center mb-6">
        <Logo />
      </div>

      {errors.general && (
        <p className="text-sm text-red-600 text-center mb-4">{errors.general}</p>
      )}

  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
  <div>
    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
      ایمیل
    </label>
    <input
      type="email"
      name="email"
      value={loginData.email}
      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
    />
    {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
  </div>

  <div>
    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
      رمز عبور
    </label>
    <input
      type="password"
      name="password"
      value={loginData.password}
      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
    />
    {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password}</p>}
  </div>


  <button
    type="submit"
    disabled={loading}
    className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
  >
    {loading ? <Loader /> : "ورود"}
  </button>
</form>

      <div className="mt-6 flex justify-between items-center text-sm text-gray-600">
        <Link href="/forgot-password" className="hover:text-blue-600">
          رمز عبور را فراموش کردی؟
        </Link>
      </div>
    </div>
  );
};

export default Signin;
