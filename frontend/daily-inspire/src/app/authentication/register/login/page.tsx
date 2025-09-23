"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { TextField,Button,Typography,Snackbar,Alert,Checkbox,FormControlLabel,} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import AppleIcon from "@mui/icons-material/Apple";
import { apiFetch } from "@/app/utils/api";


export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("All fields are required!");
      return;
    }

    try {
      const data = await apiFetch("auth/login", {
        method: "POST",
        body: JSON.stringify(form),
      });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setSuccess("Login successful!");
      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);
    } catch (err: any) {
      setError(err.message || "Server error! Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-100 via-pink-100 to-purple-100">
      <div className="bg-white/90 p-8 rounded-2xl shadow-lg w-[420px]">
        <div className="flex flex-col items-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold">
            DI
          </div>
          <Typography variant="h6" className="mt-2 font-semibold text-gray-800">
            Daily Inspire
          </Typography>
          <Typography variant="subtitle1" className="text-gray-500">
            Welcome Back
          </Typography>
        </div>

        <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg text-sm text-purple-600 mb-6">
          “Great to see you again! Let’s make today amazing.”
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <TextField
            fullWidth
            label="Email Address"
            name="email"
            type="email"
            sx={{ mb: 2 }}
            value={form.email}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
          />

          <div className="flex items-center justify-between text-sm text-blue-800">
            <FormControlLabel control={<Checkbox />} label="Remember me" />
            <button
              type="button"
              className="text-purple-600 hover:underline font-medium"
            >
              Forgot password?
            </button>
          </div>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            className="bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90 py-3 rounded-xl">
            Sign In →
          </Button>
        </form>

        <div className="my-6 flex items-center gap-2">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="text-gray-500 text-sm">or continue with</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>
        <div className="flex justify-center gap-4">
          <Button variant="outlined" fullWidth startIcon={<GoogleIcon />}>
            Google
          </Button>
          <Button variant="outlined" fullWidth startIcon={<AppleIcon />}>
            Apple
          </Button>
        </div>

        <p className="text-center text-sm mt-6 text-gray-500">
          Don’t have an account?{" "}
          <a
            href="/authentication/register"
            className="text-purple-600 hover:underline">
            Sign Up
          </a>
        </p>
      </div>

   <Snackbar
      open={!!error || !!success}
      autoHideDuration={2000}
      onClose={() => {
        setError("");
        setSuccess("");
      }}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
    >
      <Alert
        severity={error ? "error" : "success"}
        variant="filled"
        onClose={() => {
          setError("");
          setSuccess("");
        }}
      >
        {error || success}
      </Alert>
    </Snackbar>
    </div>
  );
}
