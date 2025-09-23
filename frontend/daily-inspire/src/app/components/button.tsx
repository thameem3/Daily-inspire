"use client";

import Button from "@mui/material/Button";
import { SxProps, Theme } from "@mui/material";

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "contained" | "outlined" | "text";
  fullWidth?: boolean;
  sx?: SxProps<Theme>;
  isActive?: boolean;
  disabled?: boolean;
  size?: "small" | "medium" | "large"; 
};

export default function CommonButton({
  children,
  onClick,
  type = "button",
  variant = "contained",
  fullWidth = true,
  sx = {},
  isActive = false,
  disabled = false,
   // default value
}: Props) {
  return (
    <Button
      type={type}
      variant={variant}
      onClick={onClick}
      fullWidth={fullWidth}
      color="inherit"
            
      disabled={disabled}
      sx={{
        borderRadius: "10px",
        textTransform: "none",
        fontWeight: "600",
        background: isActive ? "#a855f7" : "white", 
        color: isActive ? "white" : "#a855f7", 
        "&:hover": {
          background: isActive ? "#a855f7" : "#d8b4fe", 
        },
        ...sx,
      }}
    >
      {children}
    </Button>
  );
}
