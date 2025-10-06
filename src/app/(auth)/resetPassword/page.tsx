'use client';

import * as React from 'react';
import GreenButton from '@/components/greenbutton';
import { Box, Paper, Typography,TextField } from '@mui/material';
import { styled } from '@mui/material/styles';

const CustomTextField = styled(TextField)(({ theme }) => ({
  '& .MuiInputBase-root': {
    backgroundColor: '#FAFAFA', 
    borderRadius: theme.spacing(1), 
    paddingLeft: theme.spacing(2), 
    paddingRight: theme.spacing(2),
    height: '40px',
    '&.Mui-focused, &:hover': { 
      backgroundColor: '#FAFAFA',
    },
    color: theme.palette.text.primary,
  },
  '& .MuiInputBase-input::before, & .MuiInputBase-input::after': {
    display: 'none',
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
  }
}));



const ForgotPasswordPage = () => {
  return (
    <Box className="flex min-h-screen bg-gray-50 items-center justify-center p-4">
      <Paper
        elevation={10}
        className="flex flex-col lg:flex-row w-full max-w-5xl rounded-2xl p-8 sm:p-12 md:p-16 shadow-2xl bg-[#F4F7F7] gap-6"
      >
        <Box className="flex-1 flex flex-col justify-center  rounded-2xl bg-[#FFFFFF] shadow-lg p-8 sm:p-10">
          <Typography variant="h5" component="h1" className="font-bold mb-2">
            Reset Password
          </Typography>
          <Typography variant="body2" className="text-gray-500 text-xs mb-8">
        Please enter your email will send <br /> you verification code to your email
          </Typography>


          <div className=" rounded-lg p-4 flex flex-col   gap-3 w-full max-w-xs mb-8">
          <Typography variant="body2" component="label" htmlFor="email" className="font-bold mb-1 mt-4">
                    Email
                  </Typography>
                  <CustomTextField 
                    id="email"
                    placeholder="example@gmail.com"
                     variant="standard" 
                InputProps={{ disableUnderline: true }} 
                    fullWidth
                    size="small"
                    className="mb-6"
                  />
          </div>

          <GreenButton>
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
