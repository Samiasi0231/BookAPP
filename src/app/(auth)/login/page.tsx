'use client';

import * as React from 'react';
import GreenButton from '@/components/greenbutton';
import { Box, Typography, TextField, Link, IconButton, InputAdornment } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { styled } from '@mui/material/styles';
import { useRouter } from 'next/navigation';
import { PATHS } from '@/configs/constants/paths';

// ✅ Custom styled TextField with paste highlight disabled
const CustomTextField = styled(TextField)(({ theme }) => ({
  '& .MuiInputBase-root': {
    backgroundColor: '#FAFAFA',
    borderRadius: theme.spacing(1.5),
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
    height: '40px',
    border: '1px solid transparent',
    transition: 'all 0.2s ease-in-out',
    boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',

    '&:hover': {
      borderColor: '#1E1E1E',
    },

    '&.Mui-focused': {
      borderColor: '#1E1E1E',
      boxShadow: '0 0 0 2px rgba(30, 30, 30, 0.25)',
      backgroundColor: '#FAFAFA',
    },

    color: theme.palette.text.primary,
  },

  '& .MuiInputBase-input': {
    padding: '0 !important',
    height: '100% !important',

    // 👇 Fix: Remove background highlight on paste/focus/selection
    backgroundColor: 'transparent !important',
    transition: 'background-color 0s ease !important',
    '&:focus': {
      backgroundColor: 'transparent !important',
    },
    '&:active': {
      backgroundColor: 'transparent !important',
    },
    '&::selection': {
      backgroundColor: 'transparent !important',
    },
    '&:-webkit-autofill': {
      backgroundColor: 'transparent !important',
      transition: 'background-color 0s ease-in-out 9999s !important',
      WebkitBoxShadow: '0 0 0px 1000px transparent inset !important',
      WebkitTextFillColor: theme.palette.text.primary,
    },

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

const LoginPage = () => {
  const router = useRouter();

  const [showPassword, setShowPassword] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const validEmail = 'test@example.com';
    const validPassword = 'password123';

    if (email === validEmail && password === validPassword) {
      console.log('✅ Login successful');
      setError('');
      router.push("/dashboard");
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <Box className="flex min-h-screen bg-[#F4F7F7] items-center justify-center p-4">
      <Box className="flex flex-col lg:flex-row w-full max-w-5xl gap-6">
        {/* Left: Form */}
        <Box className="flex-1 flex flex-col justify-center rounded-2xl bg-[#FFFFFF] p-6 sm:p-10">
          <Typography variant="h5" component="h1" className="font-bold text-[#121212] mb-1">
            Welcome Back <span role="img" aria-label="waving hand">👋</span>
          </Typography>
          <Typography variant="body1" component="p" className="text-gray-500 mb-8 text-xs">
            Sign in to your account
          </Typography>

          <form onSubmit={handleLogin}>
            {/* Email */}
            <Typography
              variant="body2"
              component="label"
              htmlFor="email"
              className="font-bold text-[#121212] mb-1 mt-4"
            >
              Email
            </Typography>
            <CustomTextField
              id="email"
              placeholder="Your email"
              variant="standard"
              fullWidth
              size="small"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputProps={{ disableUnderline: true }}
              className="mb-6"
            />

            {/* Password */}
            <Typography
              variant="body2"
              component="label"
              htmlFor="password"
              className="font-bold text-[#121212] mb-1"
            >
              Password
            </Typography>
            <CustomTextField
              id="password"
              type={showPassword ? 'text' : 'password'}
              variant="standard"
              fullWidth
              size="small"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

            {/* Error Message */}
            {error && (
              <Typography color="error" className="text-sm mt-2 mb-4">
                {error}
              </Typography>
            )}

            <Box className="flex justify-start mb-8">
              <Link
                href={PATHS.AUTH.resetPassword}
                underline="none"
                className="text-green-600 hover:text-green-700 text-sm font-medium"
              >
                Forgot Password?
              </Link>
            </Box>

            {/* Login button */}
            <GreenButton type="submit">Login</GreenButton>
          </form>

          <Typography
            variant="body2"
            component="p"
            className="text-center text-[#121212] text-xs mb-6"
          >
            Don't have an account?{' '}
            <Link
              href={PATHS.AUTH.register}
              underline="none"
              className="text-green-500 hover:text-green-700 font-semibold"
            >
              Sign Up
            </Link>
          </Typography>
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

export default LoginPage;
