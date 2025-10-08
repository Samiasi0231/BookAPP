"use client";

import * as React from "react";
import { Box, Paper, Typography } from "@mui/material";
import GreenButton from "@/components/greenbutton";
import Image from "next/image";

const EmailSuccessPage = () => {
  return (
    <Box className="flex min-h-screen bg-gray-50 items-center justify-center p-4">
      <Paper
        elevation={10}
        className="flex flex-col items-center justify-center w-full max-w-md rounded-2xl p-10 shadow-2xl bg-white text-center"
      >
        {/* Logo */}
        <Image
          src="/Rectangle.svg"
          alt="The Last Message From God Logo"
          className="w-28 h-28 object-contain mb-6"
        />

        {/* Title */}
        <Typography variant="h6" component="h1" className="font-bold mb-2">
          Congratulations!
        </Typography>

        {/* Message */}
        <Typography variant="body2" className="text-gray-600 mb-8">
          Your account is complete, please enjoy the best menu from us.
        </Typography>

        {/* Get Started Button */}
        <GreenButton>Get Started</GreenButton>
      </Paper>
    </Box>
  );
};

export default EmailSuccessPage;
