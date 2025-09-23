"use client";

import { motion } from "framer-motion";
import {
  Pencil,Mail,Phone, MapPin, Heart, Camera, Save, X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { apiFetch } from "@/app/utils/api";
import CommonCard from "@/app/components/card";
import Sidebar from "@/app/components/sidebar"; 
import { Snackbar, Alert } from "@mui/material";
import CommonTextarea from "@/app/components/textarea";
import CommonInput from "@/app/components/input";
import Form  from "@/app/components/form";
import CircularProgress from "@mui/material/CircularProgress";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Snackbar state
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<
    "success" | "error"
  >("success");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await apiFetch("profile/me", {
          method: "GET",
        });
        setUser(res);
        setForm(res);
      } catch (error) {
        console.error("Profile fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const res = await apiFetch("profile/me", {
        method: "PUT",
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          location: form.location,
          favoriteCategory: form.favoriteCategory,
          about: form.about,
        }),
      });
      setUser(res);
      setEditMode(false);

      setSnackbarMessage("Profile updated successfully!");
      setSnackbarSeverity("success");
      setOpenSnackbar(true);
    } catch (err) {
      console.error("Update Error:", err);
      setSnackbarMessage("Failed to update profile. Try again!");
      setSnackbarSeverity("error");
      setOpenSnackbar(true);
    }
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  if (loading) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <CircularProgress color="secondary" />
      <p className="text-gray-500 mt-4">Loading profile...</p>
    </div>
  );
}

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">No profile found. Please login again.</p>
      </div>
    );
  }

 return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-100 via-pink-100 to-purple-100 p-4">
      <Sidebar
      user={user}
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
    />
    <div className="w-full max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative mb-8 text-center">
        <div className="w-11/12 sm:w-5/6 md:w-4/5 h-40 mx-auto rounded-3xl bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 shadow-lg flex flex-col items-center justify-center gap-2 px-6">

          <h1 className="text-3xl font-extrabold text-white drop-shadow-md flex items-center gap-2">
            ✨ My Profile
          </h1>
        </div>
        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white px-6 py-2 rounded-full shadow-md border border-gray-100">
          <p className="text-sm font-medium text-gray-600">
            Manage your inspiration journey 🌟
          </p>
        </div>
      </motion.div>
     <div className="bg-white rounded-2xl shadow-lg p-8">
  <Form>
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
      <div className="flex items-center gap-5">
        <div className="relative">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <button className="absolute bottom-0 right-0 bg-white p-1 rounded-full shadow">
            <Camera className="w-4 h-4 text-gray-700" />
          </button>
        </div>
        <div>
          {editMode ? (
            <CommonInput
              label="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          ) : (
            <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
          )}
          <p className="text-gray-500 text-sm">{user.email}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="px-3 py-1 text-xs rounded-full bg-purple-100 text-purple-600 font-medium">
              Member since {user.memberSince}
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-600 font-medium">
              {user.streak} day streak
            </span>
          </div>
        </div>
      </div>

      {editMode ? (
        <div className="flex gap-3 justify-center sm:justify-end">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500 text-white shadow hover:bg-green-600 transition"
          >
            <Save className="w-4 h-4" /> Save
          </button>
          <button
            onClick={() => setEditMode(false)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-300 text-gray-800 shadow hover:bg-gray-400 transition"
          >
            <X className="w-4 h-4" /> Cancel
          </button>
        </div>
      ) : (
        <button
          onClick={() => setEditMode(true)}
          className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow hover:opacity-90 transition mx-auto sm:mx-0"
        >
          <Pencil className="w-4 h-4" /> Edit Profile
        </button>
      )}
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 mt-10 text-gray-700">
      <div className="flex items-start gap-3">
        <Mail className="w-5 h-5 text-purple-500 mt-1" />
        <div>
          <p className="text-sm text-gray-500">Email Address</p>
          <p className="font-medium">{user.email}</p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Phone className="w-5 h-5 text-indigo-500 mt-1" />
        <div className="w-full">
          <p className="text-sm text-gray-500">Phone Number</p>
          {editMode ? (
            <CommonInput
              label=""
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
          ) : (
            <p className="font-medium">{user.phone || "Not added"}</p>
          )}
        </div>
      </div>

      <div className="flex items-start gap-3">
        <MapPin className="w-5 h-5 text-green-500 mt-1" />
        <div className="w-full">
          <p className="text-sm text-gray-500">Location</p>
          {editMode ? (
            <CommonInput
              label=""
              name="location"
              value={form.location}
              onChange={handleChange}
            />
          ) : (
            <p className="font-medium">{user.location || "Not specified"}</p>
          )}
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Heart className="w-5 h-5 text-red-500 mt-1" />
        <div className="w-full">
          <p className="text-sm text-gray-500">Favorite Category</p>
          {editMode ? (
            <CommonInput
              label=""
              name="favoriteCategory"
              value={form.favoriteCategory}
              onChange={handleChange}
            />
          ) : (
            <p className="font-medium">{user.favoriteCategory || "None selected"}</p>
          )}
        </div>
      </div>
    </div>

    <div className="mt-10 bg-gradient-to-r from-orange-50 via-pink-50 to-purple-50 p-6 rounded-2xl border border-gray-200 shadow-sm">
      <h3 className="font-semibold text-gray-800 mb-3 text-center sm:text-left">
        About Me
      </h3>
      {editMode ? (
        <CommonTextarea
          name="about"
          value={form.about}
          onChange={handleChange}
          placeholder="Write something about yourself..."
        />
      ) : (
        <p className="text-gray-700 text-sm leading-relaxed text-center sm:text-left">
          {user.about || "No bio added yet."}
        </p>
      )}
    </div>
  </Form>
  </div>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  </div>
);
}
