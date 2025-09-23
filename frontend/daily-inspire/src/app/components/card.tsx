import { Card, CardContent } from "@mui/material";
import { motion } from "framer-motion";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";

interface CommonCardProps {
  text: string;
  author: string;
  isLiked: boolean;
  isSaved: boolean;
  onLike: () => void;
  onSave: () => void;
  className?: string;
}

const MotionCard = motion(Card);

export default function CommonCard({
  text,
  author,
  isLiked,
  isSaved,
  onLike,
  onSave,
  className = "",
}: CommonCardProps) {
  return (
    <MotionCard
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02, boxShadow: "0 8px 20px rgba(0,0,0,0.15)" }}
      transition={{ duration: 0.4 }}
      className={`w-full max-w-sm ${className}`}
      sx={{
        borderRadius: "20px",
        padding: "1.5rem",
        background: "linear-gradient(135deg, #ffffff 0%, #f9fafb 100%)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <CardContent sx={{ padding: 0 }}>
        <div className="flex flex-col justify-between h-full">
          <p className="text-gray-700 mb-4">"{text}"</p>
          <div className="flex justify-between items-center">
            <span
              className="text-purple-600 font-semibold"
              style={{
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              — {author}
            </span>
            <div className="flex gap-3 text-gray-400">
              <button onClick={onLike}>
                {isLiked ? (
                  <FavoriteIcon className="cursor-pointer text-pink-600" />
                ) : (
                  <FavoriteBorderIcon className="cursor-pointer hover:text-pink-600" />
                )}
              </button>
              <button onClick={onSave}>
                {isSaved ? (
                  <BookmarkIcon className="cursor-pointer text-purple-600" />
                ) : (
                  <BookmarkBorderIcon className="cursor-pointer hover:text-purple-600" />
                )}
              </button>
            </div>
          </div>
        </div>
      </CardContent>
    </MotionCard>
  );
}
