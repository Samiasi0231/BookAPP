"use client";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#4caf50", // green
    },
    secondary: {
      main: "#9c27b0", // purple
    },
  },

  // 👇 Add this section to override Button defaults
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none", // stops automatic uppercase
          borderRadius: "9999px", // keeps your rounded style
          fontWeight: 600, // optional, match your design
        },
      },
    },
  },
});

export default theme;
