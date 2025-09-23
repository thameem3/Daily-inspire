"use client";

import { useState } from "react";
import TextField from "@mui/material/TextField";
import { SxProps, Theme, InputAdornment, IconButton } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

type Props = {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  fullWidth?: boolean;
  required?: boolean;
  sx?: SxProps<Theme>; // for custom styling
};

export default function CommonInput({
  label,
  name,
  value,
  onChange,
  type = "text",
  fullWidth = true,
  required = true,
  sx = {},
}: Props) {
  const [showPassword, setShowPassword] = useState(false);

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const isPasswordField = type === "password";

  return (
    <TextField
  size="small"
  label={label}
  name={name}
  value={value}
  onChange={onChange}
  type={isPasswordField && showPassword ? "text" : type}
  fullWidth={fullWidth}
  required={required}
  sx={{
    marginY: 0.5,
    "& .MuiOutlinedInput-root": {
      borderRadius: "10px",
    },
    "& .MuiInputLabel-root": {
      fontWeight: 500,
      fontSize: "0.85rem",
    },
    ...sx,
  }}
  variant="outlined"
  InputProps={{
    endAdornment: isPasswordField ? (
      <InputAdornment position="end">
        <IconButton onClick={handleTogglePassword} edge="end">
          {showPassword ? <VisibilityOff /> : <Visibility />}
        </IconButton>
      </InputAdornment>
    ) : null,
  }}
/>

  );
}
