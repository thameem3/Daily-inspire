"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Sidebar from "@/app/components/sidebar";
import { apiFetch } from "@/app/utils/api";
import CommonCard from "@/app/components/card";
import { useRouter } from "next/navigation";
import CircularProgress from "@mui/material/CircularProgress";


export default function CategoryPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [inspirations, setInspirations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [likedInspirations, setLikedInspirations] = useState<string[]>([]);
  const [savedInspirations, setSavedInspirations] = useState<string[]>([]);
  const [snackbar, setSnackbar] = useState<string | null>(null);

    useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await apiFetch("profile/me", { method: "GET" });
        setUser(res);
      } catch (err: any) {
        console.error("Profile fetch error:", err);
        router.push("/login"); 
      }
    };
    fetchProfile();
  }, [router]);

  // fetch categories
useEffect(() => {
  const fetchCategories = async () => {
    try {
      const res = await apiFetch("categories", { method: "GET" });
      setCategories(res.data || []);  
    } catch (error) {
      console.error("Categories fetch error:", error);
    } finally {
      setLoading(false);
    }
  };
  fetchCategories();
}, []);

  // fetch category + its inspirations
const fetchCategoryById = async (id: string) => {
  setLoading(true);
  try {
    const catRes = await apiFetch(`categories/${id}`, { method: "GET" });
    setSelectedCategory(catRes.data || {}); 

    const inspRes = await apiFetch(`inspiration/category/${id}`, { method: "GET" });
    setInspirations(inspRes.data || []); 
  } catch (error) {
    console.error("Category fetch error:", error);
    setSelectedCategory(null);
    setInspirations([]);
  } finally {
    setLoading(false);
  }
};

  // handle like
  const handleLike = (insp: any) => {
    setLikedInspirations((prev) =>
      prev.includes(insp.id) ? prev.filter((id) => id !== insp.id) : [...prev, insp.id]
    );
    setSnackbar(`You ${likedInspirations.includes(insp.id) ? "unliked" : "liked"} this quote!`);
    setTimeout(() => setSnackbar(null), 2000);
  };

  // handle save
  const handleSave = (insp: any) => {
    setSavedInspirations((prev) =>
      prev.includes(insp.id) ? prev.filter((id) => id !== insp.id) : [...prev, insp.id]
    );
    setSnackbar(`Quote ${savedInspirations.includes(insp.id) ? "removed from" : "saved to"} your list!`);
    setTimeout(() => setSnackbar(null), 2000);
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-orange-100 via-pink-100 to-purple-100">
      <Sidebar user={user} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
     <div className="flex-1 p-6 flex flex-col items-center">
  <motion.div
    initial={{ opacity: 0, y: -40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="relative w-full max-w-2xl mb-12 flex flex-col items-center"
  >
    <div className="w-full h-20 sm:h-24 md:h-28 rounded-3xl bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 shadow-lg flex items-center justify-center px-4 sm:px-6">
      <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white drop-shadow-md text-center break-words">
        📚 {selectedCategory ? selectedCategory.name : "Categories"}
      </h1>
    </div>
   <div className="absolute left-1/2 transform -translate-x-1/2 
                bottom-[-1.2rem] sm:bottom-[-1.8rem] 
                bg-white px-4 sm:px-6 py-2 rounded-full shadow-md border border-gray-100 
                w-full max-w-[80%] sm:max-w-md text-center">
  <p className="text-xs sm:text-sm font-medium text-gray-600 break-words">
    {selectedCategory
      ? selectedCategory.description
      : "Discover daily inspirations by category."}
  </p>
</div>
  </motion.div>
       {loading && (
  <div className="flex flex-col items-center justify-center">
    <CircularProgress color="secondary" />
    <p className="text-gray-500 mt-2">Loading...</p>
  </div>
)}
      {!selectedCategory ? (
        // All categories
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
  {categories.map((cat) => (
    <button
      key={cat.categoryId}
      onClick={() => fetchCategoryById(cat.categoryId)}
      className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition text-left"
    >
      <h2 className="text-lg font-semibold">{cat.name}</h2>
      <p className="text-gray-600 text-sm">{cat.description}</p>
    </button>
  ))}
</div>
      ) : (
        // Selected category + inspirations
<div className="w-full max-w-5xl">
  <div className="flex justify-end mb-4">
    <button
      onClick={() => {
        setSelectedCategory(null);
        setInspirations([]);
      }}
      className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-xl shadow hover:opacity-90 transition"
    >
      ← Back
    </button>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
    {inspirations.length > 0 ? (
      inspirations.map((insp) => (
        <div key={insp._id} className="flex justify-center">
          <CommonCard
            text={insp.content}
            author={insp.title}
            isLiked={likedInspirations.includes(insp.id)}
            isSaved={savedInspirations.includes(insp.id)}
            onLike={() => handleLike(insp)}
            onSave={() => handleSave(insp)}
            className="p-8 sm:p-6 rounded-2xl shadow-lg bg-white/90 max-w-sm w-full"
          />
        </div>
      ))
    ) : (
      <p className="text-gray-500 text-center">
        No inspirations in this category yet.
      </p>
    )}
  </div>
</div>
      )}
        {snackbar && (
          <div className="fixed bottom-5 right-5 bg-purple-600 text-white px-4 py-2 rounded shadow-lg animate-fadeIn">
            {snackbar}
          </div>
        )}
      </div>
    </div>
  );
}
