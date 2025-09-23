"use client";

import { Card, CardContent } from "@mui/material";
import React, { ReactNode } from "react";

type FormProps = {
  children: ReactNode;
};

export default function Form({ children }: FormProps) {
  return (
    <Card
      sx={{
        borderRadius: "20px",
        padding: "1rem", // reduce from 1.5rem to 1rem for less gap
        background: "linear-gradient(135deg, #ffffff 0%, #f9fafb 100%)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}>
      <CardContent sx={{ padding: "0.5rem" }}> {/* reduced padding for tighter layout */}
        <div className="flex flex-col gap-2"> {/* gap reduced from 6 to 4 */}
          {children}
        </div>
      </CardContent>
    </Card>
  );
}
