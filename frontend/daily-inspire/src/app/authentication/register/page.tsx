"use client";
import { useState } from "react";
import { Snackbar, Alert } from "@mui/material";
import { useRouter } from "next/navigation";
import EmojiObjectsIcon from "@mui/icons-material/EmojiObjects";
import { apiFetch } from "@/app/utils/api";
import CommonButton from "@/app/components/button";
import CommonInput from "@/app/components/input";
import { validation } from "@/app/utils/validation";

export default function RegisterPage() {
    const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError("All fields are required!");
      return;
    }
    if (!validation.name(form.name)) {
      setError("Enter a valid name!");
      return;
    }
    if (!validation.email(form.email)) {
      setError("Enter a valid email address!");
      return;
    }
    if (!validation.password(form.password)) {
      setError("Password must be 6-20 characters!");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
    setError("");

    try {
      const res = await apiFetch("auth/register", {
        method: "POST",
        body: JSON.stringify(form),
      }, false);

      setError("");
      setOpen(true);
      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      router.push("/authentication/register/login");
    } catch (err) {
      console.error(err);
      setError("Server error! Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-100 via-pink-100 to-purple-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <div className="flex items-center mb-6">
         <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full p-3 shadow-md mr-3">
           <EmojiObjectsIcon fontSize="medium" />
         </div>
        <div>
       <h1 className="text-2xl font-bold text-gray-800">Daily Inspire</h1>
       <p className="text-gray-500">Start your journey to daily inspiration</p>
     </div>
    </div>
        <div className="bg-purple-50 border-l-4 border-purple-400 text-gray-700 p-3 rounded-md text-sm mb-4">
          <span className="text-purple-500 font-bold">❝ </span>
          Small daily improvements lead to stunning results.
        </div>
       <form onSubmit={handleSubmit} className="space-y-4">
  <CommonInput
    label="Full Name"
    name="name"
    value={form.name}
    onChange={handleChange}
  />
  <CommonInput
    label="Email Address"
    name="email"
    type="email"
    value={form.email}
    onChange={handleChange}
  />
  <CommonInput
    label="Password"
    name="password"
    type="password"
    value={form.password}
    onChange={handleChange}
  />
  <CommonInput
    label="Confirm Password"
    name="confirmPassword"
    type="password"
    value={form.confirmPassword}
    onChange={handleChange}
  />
    <CommonButton
      type="submit"
   sx={{
    background: "linear-gradient(to right, #7C3AED, #2563EB)",
    borderRadius: "12px",
    padding: "10px 0",
    fontWeight: "bold",
    fontSize: "1rem",
    boxShadow: "0px 4px 14px rgba(0,0,0,0.1)",
  }}>
     Create Account
    </CommonButton>
        </form>
        <p className="text-center text-gray-600 text-sm mt-4">
          Already have an account?{" "}
          <a href="register/login" className="text-purple-600 font-semibold">
            Sign In
          </a>
        </p>

        <Snackbar
          open={open}
          autoHideDuration={3000}
          onClose={() => setOpen(false)}>
          <Alert
            severity="success"
            variant="filled"
            sx={{ width: "100%" }}
            onClose={() => setOpen(false)}>
            Account created successfully!
          </Alert>
        </Snackbar>

        <Snackbar
          open={!!error}
          autoHideDuration={3000}
          onClose={() => setError("")}>
          <Alert
            severity="error"
            variant="filled"
            sx={{ width: "100%" }}
            onClose={() => setError("")}>
            {error}
          </Alert>
        </Snackbar>
      </div>
    </div>
  );
}
