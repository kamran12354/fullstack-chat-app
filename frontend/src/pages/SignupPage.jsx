import React, { useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import useAuthStore from "../store/useAuthStore";
import { useNavigate, Link } from "react-router-dom";

const SignupPage = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const setUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosInstance.post("/auth/signup", { fullName, email, password });
      setUser(res.data);
      navigate("/chat");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4 text-center">Sign Up</h2>
        <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full name"
          className="w-full border px-3 py-2 rounded mb-3" required />
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email"
          className="w-full border px-3 py-2 rounded mb-3" required />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password"
          className="w-full border px-3 py-2 rounded mb-4" required />
        <button className="w-full bg-green-600 text-white py-2 rounded">Create account</button>
        <p className="mt-4 text-center text-sm">
          Already have an account? <Link to="/" className="text-blue-600">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default SignupPage;
