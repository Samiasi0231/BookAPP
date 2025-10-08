'use client';

import * as React from 'react';
import GreenButton from '@/components/greenbutton';
import { Box, Typography, TextField, Link, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

const CustomTextField = styled(TextField)(({ theme }) => ({
  '& .MuiInputBase-root': {
    backgroundColor: '#FAFAFA',
    borderRadius: theme.spacing(2),
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
    height: '44px',
    border: '1px solid transparent',
    transition: 'all 0.2s ease-in-out',
    boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',

    '&:hover': {
      borderColor: '#121212',
    },

    '&.Mui-focused': {
      borderColor: '#121212',
      boxShadow: '0 0 0 2px rgba(18, 18, 18, 0.2)',
      backgroundColor: '#FAFAFA',
    },

    color: theme.palette.text.primary,
  },

  '& .MuiInputBase-input': {
    padding: '0 !important',
    height: '100% !important',
    '&::placeholder': {
      color: theme.palette.text.secondary,
      opacity: 1,
    },
  },

  '& .MuiInputAdornment-root': {
    height: '100%',
    maxHeight: 'none',
  },
}));

const ResetPassword = () => {
  return (
    <Box className="flex min-h-screen bg-[#F4F7F7] items-center justify-center p-4">
      {/* Same layout as Newpassword */}
      <Box className="flex flex-col lg:flex-row w-full max-w-5xl rounded-2xl gap-6">
        {/* Left: Form */}
        <Box className="flex-1 flex flex-col justify-between rounded-2xl bg-[#FFFFFF] p-6 sm:p-10">
          {/* Top Section */}
          <Box>
            <Typography variant="h5" component="h1" className="font-bold text-[#121212] mb-2">
              Reset Password
            </Typography>
            <Typography variant="body2" className="text-[#A6A6A6] text-xs mb-8">
              Please enter your email, we will send <br /> a verification code to your inbox.
            </Typography>

            <Typography variant="body2" component="label" htmlFor="email" className="font-bold text-[#121212] mb-1 mt-4">
              Email
            </Typography>
            <CustomTextField
              id="email"
              placeholder="example@gmail.com"
              variant="standard"
              fullWidth
              size="small"
              InputProps={{ disableUnderline: true }}
            />

            <Box className="mt-6">
              <GreenButton>Continue</GreenButton>
            </Box>
          </Box>

          {/* Bottom Section (Optional Info or Link) */}
          <Box className="mt-8 text-center text-[#121212] text-xs">
            <Typography variant="body2">
              Remember your password?{' '}
              <Link href="#" underline="none" className="text-green-500 hover:text-green-700 font-semibold">
                Login
              </Link>
            </Typography>
          </Box>
        </Box>

        {/* Right: Image */}
        <Box className="flex-1 flex items-center justify-center">
          <img
            src="/Rectangle.svg"
            alt="Forgot Password Illustration"
            className="w-full h-auto object-contain"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default ResetPassword;
