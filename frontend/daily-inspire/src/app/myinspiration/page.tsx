"use client";

import { useState, useEffect } from "react";
import { apiFetch } from "@/app/utils/api";
import CommonCard from "@/app/components/card";
import Sidebar from "@/app/components/sidebar"; 
import { CircularProgress } from "@mui/material";
import { motion } from "framer-motion";

interface Inspiration {
  id: string;
  title: string;
  content: string;
  liked: boolean;
  saved: boolean;
}

interface UserType {
  name: string;
  email: string;
}

const MyInspirationPage = () => {
   const [user, setUser] = useState<UserType | null>(null);
  const [inspirations, setInspirations] = useState<Inspiration[]>([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false); 

    useEffect(() => {
      const fetchProfile = async () => {
        try {
          const res = await apiFetch("profile/me", { method: "GET" });
          setUser(res);
        } catch (err) {
          console.error("Profile fetch error:", err);
        } finally {
          setLoading(false);
        }
      };
      fetchProfile();
    }, []);

  const fetchMyInspirations = async () => {
    try {
      const data = await apiFetch("myinspiration", { method: "get" });
      setInspirations(data);
    } catch (error: any) {
      console.error("Error fetching my inspirations:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyInspirations();
  }, []);

  const handleLike = async (id: string) => {
    try {
      const data = await apiFetch("myinspiration/like", {
        method: "post",
        body: JSON.stringify({ inspirationId: id }),
      });
      setInspirations((prev) =>
        prev.map((insp) =>
          insp.id === id ? { ...insp, liked: data.liked } : insp
        )
      );
    } catch (error: any) {
      console.error("Error liking inspiration:", error.message);
    }
  };

  const handleUnsave = async (id: string) => {
    try {
      await apiFetch("myinspiration/delete", {
        method: "delete",
        body: JSON.stringify({ id }),
      });
      setInspirations((prev) => prev.filter((insp) => insp.id !== id));
    } catch (error: any) {
      console.error("Error unsaving inspiration:", error.message);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-orange-100 via-pink-100 to-purple-100">
        <CircularProgress style={{ color: "#F97316" }} /> 
      </div>
    );
  }

 return (
 <div className="flex min-h-screen bg-gradient-to-br from-orange-100 via-pink-100 to-purple-100">
  <div
    className={`transition-all duration-300 ${sidebarOpen ? "lg:ml-14" : "lg:ml-1"} overflow-hidden`}>
    <Sidebar user={user} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
  </div>

 
  <div className="flex-1 p-6 flex flex-col items-center transition-all duration-300">
    <div className="w-full max-w-5xl">
   <motion.div
  initial={{ opacity: 0, y: -40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  className="relative mb-12 text-center"
>
 
  <div className="w-full max-w-md sm:max-w-lg md:max-w-xl h-24 sm:h-28 md:h-32 mx-auto rounded-3xl bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 shadow-lg flex items-center justify-center">
    <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white drop-shadow-md flex items-center gap-2">
      ✨ My inspiration
    </h1>
  </div>
  <div
    className="absolute 
               -bottom-8 sm:-bottom-10 md:-bottom-10
               left-1/2 transform -translate-x-1/2
               bg-white 
               px-6 sm:px-8 md:px-10
               py-2 sm:py-3 md:py-3.5
               rounded-full shadow-md border border-gray-100
               w-[85%] sm:w-[70%] md:w-[35%] 
               text-xs sm:text-sm md:text-base font-medium text-gray-700"
  >
    Manage your inspiration journey 🌟
  </div>
</motion.div>

     <div className="flex flex-col items-center justify-center w-full min-h-[60vh] px-4 py-6">
  {inspirations.length === 0 ? (
    <div className="text-gray-700 text-lg text-center">
      No liked inspirations yet.
    </div>
  ) : (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
      {inspirations.map((insp) => (
        <CommonCard
          key={insp.id}
          text={insp.content}
          author={insp.title}
          isLiked={insp.liked}
          isSaved={insp.saved}
          onLike={() => handleLike(insp.id)}
          onSave={() => handleUnsave(insp.id)}
          className="p-6 rounded-2xl shadow-lg bg-white/90"
        />
      ))}
    </div>
  )}
</div>

    </div>
  </div>
</div>

);

};

export default MyInspirationPage;
