"use client";

import * as React from "react";
import { Box, Paper, Typography } from "@mui/material";
import GreenButton from "@/components/greenbutton";
import { PATHS } from "@/configs/constants/paths";
import { useRouter } from "next/navigation";

const PasswordChanged = () => {
  const router = useRouter();

  // 🔹 Navigate to login page when button is clicked
  const handleLoginRedirect = () => {
    router.push(PATHS.AUTH.login); // e.g. "/login"
  };

  return (
    <Box className="flex min-h-screen bg-[#F4F7F7] items-center justify-center p-4">
      <Paper
        elevation={0}
        className="flex flex-col items-center justify-center rounded-2xl p-6 bg-[#FFFFFF] text-center"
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
          Password changed successfully, you can <br /> login again with a new password.
        </Typography>

        {/* Login Button */}
        <Box className="mt-6 w-full flex justify-center">
          <GreenButton onClick={handleLoginRedirect}>Login</GreenButton>
        </Box>
      </Paper>
    </Box>
  );
};

export default PasswordChanged;
