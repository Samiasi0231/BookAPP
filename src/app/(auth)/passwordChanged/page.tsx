"use client";

import * as React from "react";
import { Box, Paper, Typography } from "@mui/material";
import GreenButton from "@/components/greenbutton";

const PasswordChanged = () => {
  return (
    <Box className="flex min-h-screen bg-gray-50 items-center justify-center p-4">
      <Paper
        elevation={10}
        className="flex flex-col items-center justify-center w-full max-w-md rounded-2xl p-10 shadow-2xl bg-white text-center"
      >
        {/* Logo */}
        <img
          src="/Rectangle.svg"
          alt="The Last Message From God Logo"
          className="w-28 h-28 object-contain mb-6"
        />

        {/* Title */}
        <Typography variant="h6" component="h1" className="font-bold mb-2">
          Password Changed!
        </Typography>

        {/* Message */}
        <Typography variant="body2" className="text-gray-600 text-xs mb-8">
          Password chnaged successfully,you can <br /> login again with a new password.
        </Typography>

        {/* Get Started Button */}
        <GreenButton>Login</GreenButton>
      </Paper>
    </Box>
  );
};

export default PasswordChanged;
