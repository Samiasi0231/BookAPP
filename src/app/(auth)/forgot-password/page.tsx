'use client';

import * as React from 'react';
import GreenButton from '@/components/greenbutton';
import { Box, Paper, Typography } from '@mui/material';
import { useRouter } from 'next/navigation'; 
import { PATHS } from "@/configs/constants/paths";

const ForgotPasswordPage = () => {
  const router = useRouter(); 
  const handleContinue = () => {
    router.push(PATHS.AUTH.resetPassword || '/reset-password')
  };

  return (
    <Box className="flex min-h-screen bg-gray-50 items-center justify-center p-4">
      <Paper
        elevation={10}
        className="flex flex-col lg:flex-row w-full max-w-5xl rounded-2xl p-8 sm:p-12 md:p-16  bg-[#F4F7F7] gap-6"
      >
        {/* Left: Content */}
        <Box className="flex-1 flex flex-col justify-center rounded-2xl bg-[#FFFFFF] shadow-lg p-8 sm:p-10">
          <Typography variant="h5" component="h1" className="font-bold mb-2">
            Forgot Password
          </Typography>
          <Typography variant="body2" className="text-gray-500 text-xs mb-8">
            Select which contact details should we use to reset your <br /> password
          </Typography>

          <Box className="border border-green-500 rounded-lg p-4 flex flex-col gap-3 w-full max-w-xs mb-8">
            <img src="/Group.svg" alt="Email Icon" className="w-6 h-6" />
            <Box className="text-left">
              <Typography variant="body1" className="font-semibold text-gray-800">
                Email
              </Typography>
              <Typography variant="body2" className="text-gray-500">
                Send to your email
              </Typography>
            </Box>
          </Box>

          {/* ✅ Navigate on click */}
          <GreenButton onClick={handleContinue}>
            Continue
          </GreenButton>
        </Box>

        {/* Right: Image */}
        <Box className="flex-1 lg:flex items-center justify-center">
          <img
            src="/Rectangle.svg"
            alt="Forgot Password Illustration"
            className="w-full h-auto object-contain"
          />
        </Box>
      </Paper>
    </Box>
  );
};

export default ForgotPasswordPage;
