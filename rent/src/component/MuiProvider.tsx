"use client";

import React from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "@/theme/theme";

interface MuiProviderProps {
  children: React.ReactNode;
}

export default function MuiProvider({
  children,
}: MuiProviderProps) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
         <MuiProvider>
          {children}
        </MuiProvider>
    </ThemeProvider>
  );
}