'use client';

import * as React from 'react';
import GreenButton from '@/components/greenbutton';
import { Box, Paper, Typography, TextField, Button, Link, IconButton, InputAdornment } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { styled } from '@mui/material/styles';
import Image from "next/image"; 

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

const LoginPage = () => {
  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  return (
    <Box className="flex min-h-screen bg-gray-50 items-center justify-center p-4">
      <Paper
        elevation={10} 
        className="flex flex-col lg:flex-row w-full max-w-5xl rounded-2xl p-8 sm:p-12 md:p-16 shadow-2xl bg-[#F4F7F7] gap-6"
      >
        {/* Left: Form */}
       <Box className="flex-1 flex flex-col justify-center rounded-2xl bg-[#FFFFFF] shadow-lg p-6 sm:p-10">
  <Typography variant="h5" component="h1" className="font-bold mb-2">
            Reset Password
          </Typography>
          <Typography variant="body2" className="text-gray-500 text-xs mb-8">
        Creaate your new password,so you can login <br /> to your account 
          </Typography>
        
          <Typography variant="body2" component="label" htmlFor="password" className="font-bold mb-1 mt-2">
           New Password
          </Typography>
          <CustomTextField 
            id="password"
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

          <Typography variant="body2" component="label" htmlFor="password" className="font-bold mb-1">
           Confirm Password
          </Typography>
          <CustomTextField 
            id="password"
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
            className="mb-8"
          />
        <GreenButton className='mt-2'>
            Send
          </GreenButton>
        </Box>

        {/* Right: Image */}
        <Box className="flex-1 lg:flex items-center justify-center">
          <img 
            src="/Rectangle.svg" 
            alt="The Last Message From God Logo" 
            className="w-full h-auto object-contain"
          />
        </Box>
      </Paper>
    </Box>
  );
};

export default LoginPage;
