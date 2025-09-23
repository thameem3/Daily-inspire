"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/app/components/sidebar";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import { Edit3, Edit, Trash2, FileText } from "lucide-react";
import { apiFetch } from "@/app/utils/api";
import CommonButton from "@/app/components/button";
import CommonTextarea from "../components/textarea";
import CommonInput from "../components/input";
import { motion } from "framer-motion";

interface Journal {
  journalId: string;
  title: string;
  content: string;
}

export default function JournalPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [journals, setJournals] = useState<Journal[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [originalJournal, setOriginalJournal] = useState<Journal | null>(null);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState("");
  const [snackbarType, setSnackbarType] = useState<"success" | "error">("success");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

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

  useEffect(() => {
    fetchJournals();
  }, []);

const fetchJournals = async () => {
  try {
    const res = await apiFetch("journal", { method: "GET" });
    setJournals(res.data || []); 
  } catch (err: any) {
    console.error("Fetch journals error:", err);
    setSnackbarMsg("Failed to load journals");
    setSnackbarType("error");
    setOpenSnackbar(true);
  }
};

  const handleSave = async () => {
    if (!title || !content) {
      setSnackbarMsg("Please fill in all fields!");
      setSnackbarType("error");
      setOpenSnackbar(true);
      return;
    }

    if (editingId && originalJournal) {
      if (title === originalJournal.title && content === originalJournal.content) {
        setSnackbarMsg("No changes made to update.");
        setSnackbarType("error");
        setOpenSnackbar(true);
        return;
      }
    }

    try {
      const payload = { title, content };
      if (editingId) {
        await apiFetch(`journal/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        setSnackbarMsg("Journal updated!");
      } else {
        await apiFetch("journal", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setSnackbarMsg("Journal saved!");
      }
      setSnackbarType("success");
      fetchJournals();
      setTitle("");
      setContent("");
      setEditingId(null);
      setOriginalJournal(null);
    } catch (err: any) {
      console.error("Save error:", err);
      setSnackbarMsg("Save failed");
      setSnackbarType("error");
    } finally {
      setOpenSnackbar(true);
    }
  };

  
  const handleEdit = (journal: Journal) => {
    setTitle(journal.title);
    setContent(journal.content);
    setEditingId(journal.journalId);
    setOriginalJournal(journal);
  };

  const openDeleteDialog = (id: string) => {
    setDeleteId(id);
    setDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      await apiFetch(`journal/${deleteId}`, {
        method: "DELETE",
      });
      setSnackbarMsg("Journal deleted!");
      setSnackbarType("success");
      setJournals(journals.filter((j) => j.journalId !== deleteId));
    } catch (err: any) {
      console.error("Delete error:", err);
      setSnackbarMsg("Delete failed");
      setSnackbarType("error");
    } finally {
      setOpenSnackbar(true);
      setDeleteDialogOpen(false);
      setDeleteId(null);
    }
  };

   return (
    <div className="flex min-h-screen">
      <Sidebar user={user} sidebarOpen={sidebarOpen} setSidebarOpen={() => {}} />
      <div className="flex-1 bg-gradient-to-br from-orange-100 via-pink-100 to-purple-100 p-4 sm:p-6">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">

      <motion.div
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative mb-8 text-center">
  
      <div className="w-11/12 sm:w-5/6 md:w-4/5 h-40 mx-auto rounded-3xl bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 shadow-lg flex flex-col items-center justify-center gap-2 px-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
            <Edit3 className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-extrabold text-white drop-shadow-md">
            Journal
          </h1>
        </div>
      
        <p className="text-sm sm:text-base text-white/90">
          Capture your thoughts and reflections
        </p>
      </div>

      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 
                bg-white px-2 py-1.5 rounded-full shadow-md border border-gray-100 
                max-w-[200px] sm:max-w-none">
        <p className="text-xs sm:text-sm font-medium text-gray-600 text-center">
          Create your Journal journey 🌟
        </p>
      </div>
    </motion.div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">
              {editingId ? "Edit Journal" : "Write a Journal"}
            </h2>
            <div className="flex flex-col gap-4">
              <CommonInput
                label="Enter title"
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <CommonTextarea
                 placeholder="Write your thoughts..."
                 value={content}
                 onChange={(e) => setContent(e.target.value)}
                 rows={6} name={""}              />

              <div className="flex flex-col sm:flex-row gap-3">
                <CommonButton
                  onClick={handleSave}
                  sx={{
                    background: "#a855f7",
                    color: "white",
                    px: 6,
                    py: 1.5,
                    borderRadius: "12px",
                    fontWeight: 600,
                    "&:hover": { boxShadow: "0 4px 6px rgba(0,0,0,0.15)" },
                  }}
                >
                  {editingId ? "Update Journal" : "Save Journal"}
                </CommonButton>

                {editingId && (
                  <CommonButton
                    onClick={() => {
                      setTitle("");
                      setContent("");
                      setEditingId(null);
                    }}
                    sx={{
                      background: "#6b7280",
                      color: "white",
                      px: 6,
                      py: 1.5,
                      borderRadius: "12px",
                      fontWeight: 600,
                      "&:hover": { background: "#4b5563" },
                    }}
                  >
                    Cancel
                  </CommonButton>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6">
            {journals.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-purple-500" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  No journal entries yet
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  Start writing your first journal entry above.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {journals.map((j) => (
                  <div
                    key={j.journalId}
                    className="border border-purple-200 rounded-xl p-4 hover:shadow-md transition-shadow flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm sm:text-base mb-2">
                        {j.title}
                      </h3>
                      <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                        {j.content}
                      </p>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <CommonButton
                        onClick={() => handleEdit(j)}
                        sx={{
                          background: "#ede9fe",
                          color: "#7c3aed",
                          px: 3,
                          py: 1,
                          fontSize: 12,
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          gap: 2,
                          "&:hover": { background: "#ddd6fe" },
                        }}
                      >
                        <Edit className="w-4 h-4" /> Edit
                      </CommonButton>

                      <CommonButton
                        onClick={() => openDeleteDialog(j.journalId)}
                        sx={{
                          background: "#fee2e2",
                          color: "#dc2626",
                          px: 3,
                          py: 1,
                          fontSize: 12,
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          gap: 2,
                          "&:hover": { background: "#fecaca" },
                        }}
                      >
                        <Trash2 className="w-4 h-4" /> Delete
                      </CommonButton>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity={snackbarType}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbarMsg}
        </Alert>
      </Snackbar>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Are you sure you want to delete this journal?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)} color="primary">Cancel</Button>
          <Button onClick={handleDelete} color="error">Delete</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
