"use client";

import { TextField, SxProps, Theme } from "@mui/material";

type Props = {
  placeholder?: string;
  name?:string
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  rows?: number;
  fullWidth?: boolean;
  sx?: SxProps<Theme>;
};

export default function CommonTextarea({
  placeholder = "",
  name = "",
  value,
  onChange,
  rows = 4,
  fullWidth = true,
  sx = {},
}: Props) {
  return (
    <TextField
      placeholder={placeholder}
      name={name}
      value={value}
      onChange={onChange}
      multiline
      rows={rows}
      fullWidth={fullWidth}
      sx={{
        marginY: 1,
        "& .MuiOutlinedInput-root": {
          borderRadius: "10px",
        },
        "& .MuiInputLabel-root": {
          fontWeight: 500,
        },
        ...sx,
      }}
      variant="outlined"
    />
  );
}
