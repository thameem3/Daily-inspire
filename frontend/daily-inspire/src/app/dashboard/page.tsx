"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus as AddIcon, User as PersonIcon, Edit2,Trash2,
} from "lucide-react";
import { Switch } from "@mui/material";
import CommonCard from "@/app/components/card";
import Sidebar from "@/app/components/sidebar";
import { apiFetch } from "@/app/utils/api";
import CommonButton from "../components/button";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { Sparkles } from "lucide-react";
import { ChevronLeft, ChevronRight } from "lucide-react";


interface Inspiration {
  id: string;
  title: string;
  content: string;
  categoryname: string;
}

interface Quote {
  id: string;
  title: string;
  quoteText: string;
  name?: string;
  showToAll: boolean;  
}

interface UserType {
  name: string;
  email: string;
}

const categories = ["All", "Motivation", "Love", "Success"];

export default function Homepage() {
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);
  const [inspirations, setInspirations] = useState<Inspiration[]>([]);
  const [likedInspirations, setLikedInspirations] = useState<string[]>([]);
  const [savedInspirations, setSavedInspirations] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [snackbar, setSnackbar] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("published"); 

  // Quotes related states
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [quoteText, setQuoteText] = useState("");
  const [quoteName, setQuoteName] = useState("");
  const [quoteTitle, setQuoteTitle] = useState("");
  const [editingQuoteId, setEditingQuoteId] = useState<string | null>(null);
  const [yourQuotes, setYourQuotes] = useState<Quote[]>([]);
  const [publishedQuotes, setPublishedQuotes] = useState<Quote[]>([]);

  const [currentPage, setCurrentPage] = useState(1);
  const quotesPerPage = 10; 

  const indexOfLastQuote = currentPage * quotesPerPage;
  const indexOfFirstQuote = indexOfLastQuote - quotesPerPage;
  const currentQuotes = publishedQuotes.slice(indexOfFirstQuote, indexOfLastQuote);
  const [totalPages, setTotalPages] = useState(1);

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

 useEffect(() => {
  const fetchInspirations = async () => {
    try {
      const res = await apiFetch("inspiration/daily", { method: "GET" });
      setInspirations(res.data || []); 
    } catch (err) {
      console.error("Inspirations fetch error:", err);
      setInspirations([]);
    }
  };
  fetchInspirations();
}, []);

useEffect(() => {
  const fetchQuotes = async () => {
    try {
      const res = await apiFetch("userquote/my", { method: "GET" });
      setQuotes(res.data || []);
    } catch (err: any) {
      console.error("Quotes fetch error:", err);
      setQuotes([]);
    }
  };
  fetchQuotes();
}, []);


const saveInspirationApi = async (inspirationId: string) => {
  try {
    return await apiFetch("myinspiration/save", {
      method: "POST",
      body: JSON.stringify({ id: inspirationId }), 
    });
  } catch (err: any) {
    console.error("Save API error:", err.message);
    throw err;
  }
};

const likeInspirationApi = async (inspirationId: string) => {
  try {
    return await apiFetch("myinspiration/like", {
      method: "PUT",
      body: JSON.stringify({ id: inspirationId }),  
    });
  } catch (err: any) {
    console.error("Like API error:", err.message);
    throw err;
  }
};

  const handleSave = async (insp: Inspiration) => {
    try {
      await saveInspirationApi(insp.id);
      setSavedInspirations((prev) =>
        prev.includes(insp.id) ? prev : [...prev, insp.id]
      );
      setSnackbar(`Saved: "${insp.content.slice(0, 30)}..."`);
      setTimeout(() => setSnackbar(null), 2000);
    } catch (err) {
      setSnackbar("Error saving inspiration");
      setTimeout(() => setSnackbar(null), 2000);
    }
  };

  const handleLike = async (insp: Inspiration) => {
    try {
      await likeInspirationApi(insp.id);
      setLikedInspirations((prev) =>
        prev.includes(insp.id)
          ? prev.filter((id) => id !== insp.id)
          : [...prev, insp.id]
      );
      setSnackbar(`Liked: "${insp.content.slice(0, 30)}..."`);
      setTimeout(() => setSnackbar(null), 2000);
    } catch (err) {
      setSnackbar("Error liking inspiration");
      setTimeout(() => setSnackbar(null), 2000);
    }
  };
  useEffect(() => {
    setCurrentPage(1);
  }, [publishedQuotes]);

const handlePrev = () => {
  if (currentPage > 1) setCurrentPage(currentPage - 1);
};

const handleNext = () => {
  if (currentPage < totalPages) setCurrentPage(currentPage + 1);
};

  // Create or Update Quote
 const handleCreateOrUpdateQuote = async () => {
    if (!quoteTitle.trim() || !quoteText.trim()) {
      setSnackbar("Title and quote text are required");
      setTimeout(() => setSnackbar(null), 2000);
      return;
    }

    try {
      if (editingQuoteId) {
        const res = await apiFetch(`userquote/${editingQuoteId}`, {
          method: "PUT",
          body: JSON.stringify({
            title: quoteTitle,
            quoteText,
            name: quoteName
          }),
        });

        const updatedQuote = res.data || res; 

        setQuotes((prev) =>
          prev.map((q) => (q.id === editingQuoteId ? updatedQuote : q))
        );
        setSnackbar("Quote updated successfully!");
        setEditingQuoteId(null);
      } else {
        const res = await apiFetch("userquote/create", {
          method: "POST",
          body: JSON.stringify({
            title: quoteTitle,
            quoteText,
            name: quoteName
          }),
        });

        const newQuote = res.data || res; 
        setQuotes((prev) => [newQuote, ...prev]); 
        setSnackbar("Quote created successfully!");
      }
      setQuoteText("");
      setQuoteName("");
      setQuoteTitle("");
      setTimeout(() => setSnackbar(null), 2000);
    } catch (err: any) {
      setSnackbar("Error saving quote");
      setTimeout(() => setSnackbar(null), 2000);
    }
  };
  const handleEditQuote = (quote: Quote) => {
    setQuoteTitle(quote.title);
    setQuoteText(quote.quoteText);
    setQuoteName(quote.name || "");
    setEditingQuoteId(quote.id);
  };

  const handleDeleteQuote = async (id: string) => {
    console.log("Deleting quote with id:", id);
    try {
      await apiFetch(`userquote/${id}`, { method: "DELETE" });
      setQuotes((prev) => prev.filter((q) => q.id !== id));
      setSnackbar("Quote deleted!");
      setTimeout(() => setSnackbar(null), 2000);
    } catch (err) {
      setSnackbar("Error deleting quote");
      setTimeout(() => setSnackbar(null), 2000);
    }
  };

  const handleToggleShow = async (id: string, currentState: boolean) => {
    try {
      const res = await apiFetch(`userquote/show/${id}`, {
        method: "PUT",
        body: JSON.stringify({ showToAll: !currentState }),
      });

      setQuotes((prev) =>
        prev.map((q) =>
          q.id === id ? { ...q, showToAll: !currentState } : q
        )
      );
      setSnackbar(`Quote is now ${!currentState ? "public" : "private"}!`);
      setTimeout(() => setSnackbar(null), 2000);
    } catch (err) {
      setSnackbar("Error updating visibility");
      setTimeout(() => setSnackbar(null), 2000);
    }
  };

useEffect(() => {
  const fetchPublishedQuotes = async () => {
    try {
      const res = await apiFetch(
        `userquote/published?page=${currentPage}&limit=10`,
        { method: "GET" }
      );
      console.log("Fetched published quotes:", res);
      setQuotes(res.data || []);
      setTotalPages(res.pagination?.totalPages || 1);
    } catch (error) {
      console.error("Error fetching published quotes:", error);
      setQuotes([]);
    }
  };
  fetchPublishedQuotes();
}, [currentPage]); 

  const filteredInspirations =
    activeCategory === "All"
      ? inspirations
      : inspirations.filter((insp) => insp.categoryname === activeCategory);

if (loading) {
  return (
    <Box className="p-6 flex justify-center items-center">
      <CircularProgress color="secondary" />
    </Box>
  );
}

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-pink-100 to-purple-100 flex">
      {/* Sidebar */}
      <Sidebar
        user={user}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Content */}
      <div
        className={`flex-1 p-6 transition-all duration-300 ease-in-out
          ${sidebarOpen ? "lg:ml-64" : "lg:ml-25"} mx-auto max-w-7xl w-full`}
      >
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center sm:text-left mb-6"
        >
          <h1 className="text-3xl font-extrabold text-purple-800 mb-2 flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-orange-500" />
            Welcome back, {user?.name || "Guest"}!
          </h1>
          <p className="text-purple-600">
            Discover daily inspirations and save your favorites.
          </p>
        </motion.div>

        {/* Tabs and Categories */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-3">
          <div
            className={`flex gap-3 flex-wrap ${
              activeTab === "published" ? "invisible" : ""
            }`}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1 rounded-full font-medium transition ${
                  activeCategory === cat
                    ? "bg-purple-500 text-white"
                    : "bg-white/70 text-purple-700 hover:bg-purple-300/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex gap-2 justify-end">
            <CommonButton
              onClick={() => setActiveTab("published")}
              isActive={activeTab === "published"}
              variant="contained"
              fullWidth={false}
            >
              Published Quotes
            </CommonButton>

            <CommonButton
              onClick={() => setActiveTab("my")}
              isActive={activeTab === "my"}
              variant="contained"
              fullWidth={false}
            >
              My Quotes
            </CommonButton>
          </div>
        </div>

        {/* Content Based on Tab */}
        {activeTab !== "published" ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              {filteredInspirations.map((insp) => (
                <CommonCard
                  key={insp.id}
                  text={insp.content}
                  author={insp.title}
                  isLiked={likedInspirations.includes(insp.id)}
                  isSaved={savedInspirations.includes(insp.id)}
                  onLike={() => handleLike(insp)}
                  onSave={() => handleSave(insp)}
                  className="p-6 rounded-2xl shadow-lg bg-white/90"
                />
              ))}
            </div>

            {activeTab === "my" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mb-6 max-w-xl bg-white/90 rounded-xl p-6 shadow-lg"
              >
                <div className="flex items-center gap-2 mb-4 text-purple-800 font-semibold text-lg">
                  <AddIcon className="w-5 h-5" />
                  {editingQuoteId ? "Edit Quote" : "Create Your Own Quote"}
                </div>
                <input
                  type="text"
                  placeholder="Enter title"
                  value={quoteTitle}
                  onChange={(e) => setQuoteTitle(e.target.value)}
                  className="w-full p-3 mb-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="text"
                  placeholder="Enter your motivational quote..."
                  value={quoteText}
                  onChange={(e) => setQuoteText(e.target.value)}
                  className="w-full p-3 mb-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="text"
                  placeholder="Your name (optional)"
                  value={quoteName}
                  onChange={(e) => setQuoteName(e.target.value)}
                  className="w-full p-3 mb-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  onClick={handleCreateOrUpdateQuote}
                  className="w-full bg-gradient-to-r from-pink-500 to-pink-700 text-white px-5 py-2 rounded-lg hover:opacity-90 transition"
                >
                  {editingQuoteId ? "Update Quote" : "Create Quote"}
                </button>
              </motion.div>
            )}

            {/* Your Quotes Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="w-full sm:w-4/5 lg:w-3/4 mb-6"
            >
              <div className="flex items-center gap-2 mb-3 text-purple-800 font-medium">
                <PersonIcon className="w-5 h-5" />
                Your Quotes ({quotes.length})
              </div>

              {quotes.length === 0 ? (
                <div className="text-center p-6 bg-white/90 rounded-xl shadow-md">
                  <AddIcon className="w-10 h-10 mx-auto mb-2 text-purple-500" />
                  <p className="text-gray-600">No quotes yet</p>
                  <p className="text-gray-400 text-sm">
                    Create your first inspirational quote above.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-6">
                  {quotes.map((q) => (
                    <div
                      key={q.id}
                      className="bg-white/90 rounded-xl p-6 shadow-md relative"
                    >
                      <div className="absolute top-3 right-3 flex gap-2 items-center">
                        <Switch
                          checked={q.showToAll}
                          onChange={() => handleToggleShow(q.id, q.showToAll)}
                          color="secondary"
                          size="small"
                        />
                        <button
                          onClick={() => handleEditQuote(q)}
                          className="text-gray-500 hover:text-purple-600"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDeleteQuote(q.id)}
                          className="text-gray-500 hover:text-red-600"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <h3 className="text-purple-700 font-semibold mb-2">{q.title}</h3>
                      <p className="text-gray-800 italic mb-4">"{q.quoteText}"</p>
                      {q.name && (
                        <p className="text-gray-500 text-sm text-right">- {q.name}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </>
        ) : (
          <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  className="w-full mb-6"
>
 <h2 className="text-xl font-bold text-purple-800 mb-4">Published Quotes</h2>

{quotes.length === 0 ? (
  <p>No published quotes yet.</p>
) : (
  <>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {quotes.map((q) => (
        <div
          key={q.id} // 
          className="bg-white/90 rounded-xl p-4 shadow-md"
        >
          <h3 className="text-purple-700 font-semibold mb-1">{q.title}</h3>
          <p className="text-gray-800 italic mb-2">"{q.quoteText}"</p>
          {q.name && (
            <p className="text-gray-500 text-sm text-right">- {q.name}</p>
          )}
        </div>
      ))}
    </div>

    <div className="flex justify-center gap-4 mt-6">
      <CommonButton
        onClick={handlePrev}
        disabled={currentPage === 1}
        variant="outlined"
        fullWidth={false}
        sx={{ padding: "4px 8px", fontSize: "0.75rem", minWidth: "40px" }}
      >
        <ChevronLeft className="w-4 h-4" />
      </CommonButton>

      <span className="text-sm font-medium text-gray-700">
        {currentPage} / {totalPages}
      </span>

      <CommonButton
        onClick={handleNext}
        disabled={currentPage === totalPages}
        variant="outlined"
        fullWidth={false}
        sx={{ padding: "4px 8px", fontSize: "0.75rem", minWidth: "40px" }}
      >
        <ChevronRight className="w-4 h-4" />
      </CommonButton>
    </div>
  </>
)}

</motion.div>

        )}
      </div>
    </div>
  );
};

