'use client';

import * as React from 'react';
import GreenButton from '@/components/greenbutton';
import { Box, Typography, TextField, Link, IconButton, InputAdornment, Paper } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { styled } from '@mui/material/styles';
import Image from 'next/image';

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


const Newpassword = () => {
  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  return (
    <Box className="flex min-h-screen bg-[#F4F7F7] items-center justify-center p-4">
      {/* Responsive container: column on mobile, row on desktop */}
      <Box className="flex flex-col lg:flex-row w-full max-w-5xl rounded-2xl gap-6">
        {/* Left: Form */}
        <Box className="flex-1 flex flex-col justify-between rounded-2xl bg-[#FFFFFF] p-6 sm:p-10 ">
          {/* Top Section */}
          <Box>
            <Typography variant="h5" component="h1" className="font-bold text-[#121212]  mb-2">
              New Password
            </Typography>
            <Typography variant="body2" className="text-[#A6A6A6] text-xs mb-8">
              Create your new password so you can log in <br /> to your account
            </Typography>
            {/* New Password */}
            <Typography variant="body2" component="label" htmlFor="new-password" className="font-bold text-[#121212]  mb-1 mt-2">
              New Password
            </Typography>
            <CustomTextField
              id="new-password"
              type={showPassword ? 'text' : 'password'}
              variant="standard"
              fullWidth
              size="small"
              placeholder="Password"
              InputProps={{
                disableUnderline: true,
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                      className="text-gray-500"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              className="mb-2"
            />

            {/* Confirm Password */}
            <Typography variant="body2" component="label" htmlFor="confirm-password" className="font-bold text-[#121212]  mb-1">
              Confirm Password
            </Typography>
            <CustomTextField
              id="confirm-password"
              type={showPassword ? 'text' : 'password'}
              variant="standard"
              fullWidth
              size="small"
              placeholder="Your password"
              InputProps={{
                disableUnderline: true,
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                      className="text-gray-500"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              
            />
           <Box  className="mt-6">
            <GreenButton>Send</GreenButton> </Box>
          </Box>

          {/* Bottom Section (optional info or link if you add later) */}
          <Box className="mt-8 text-center text-[#121212] text-xs">
            <Typography variant="body2">
              Need help?{' '}
              <Link href="#" underline="none" className="text-green-500 hover:text-green-700 font-semibold">
                Contact Support
              </Link>
            </Typography>
          </Box>
        </Box>

        {/* Right: Image */}
        <Box className="flex-1 flex items-center justify-center">
          <img
            src="/Rectangle.svg"
            alt="The Last Message From God Logo"
            className="w-full h-auto object-contain"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default Newpassword;
