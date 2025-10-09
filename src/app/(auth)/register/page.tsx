'use client';

import * as React from 'react';
import GreenButton from '@/components/greenbutton';
import {PATHS} from "@/configs/constants/paths"
import {
  Box,
  Typography,
  TextField,
  Link,
  IconButton,
  InputAdornment,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { styled } from '@mui/material/styles';
import { useRouter } from 'next/navigation';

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
    backgroundColor: 'transparent !important',
    '&::placeholder': {
      color: theme.palette.text.secondary,
      opacity: 1,
    },

    // ✅ Remove Chrome autofill or paste yellow background
    '&:-webkit-autofill': {
      WebkitBoxShadow: '0 0 0 1000px #FAFAFA inset !important',
      WebkitTextFillColor: '#121212 !important',
      transition: 'background-color 5000s ease-in-out 0s',
    },

    // ✅ Remove highlight when pasting
    '&:focus, &:active': {
      backgroundColor: 'transparent !important',
    },
  },

  '& .MuiInputAdornment-root': {
    height: '100%',
    maxHeight: 'none',
  },
}));

const Register = () => {
  const router = useRouter();

  const [showPassword, setShowPassword] = React.useState(false);
  const [password, setPassword] = React.useState('');
  const [touched, setTouched] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const validations = {
    length: password.length >= 8,
    number: /\d/.test(password),
    letter: /[a-zA-Z]/.test(password),
  };

  // ✅ Registration handler
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    if (validations.length && validations.number && validations.letter) {
      console.log('Registration successful!');
      router.push(PATHS.AUTH.verificationEmail);
    } else {
      alert('Please meet all password requirements.');
    }
  };

  return (
    <Box className="flex min-h-screen bg-[#F4F7F7] items-center justify-center p-4">
      <Box className="flex flex-col lg:flex-row w-full max-w-5xl rounded-2xl gap-6">
        {/* Left: Form */}
        <Box className="flex-1 flex flex-col justify-between rounded-2xl bg-[#FFFFFF] p-6 sm:p-10">
          {/* Top Section */}
          <Box className="mb-20">
            <Typography
              variant="h5"
              component="h1"
              className="font-bold text-[#121212] mb-1"
            >
              Sign Up
            </Typography>
            <Typography
              variant="body1"
              component="p"
              className="text-gray-500 text-xs mb-6"
            >
              Create account and read book
            </Typography>

            {/* Name */}
            <Typography
              variant="body2"
              component="label"
              htmlFor="name"
              className="font-bold text-[#121212] mb-1 mt-4"
            >
              Name
            </Typography>
            <CustomTextField
              id="name"
              placeholder="Your name"
              variant="standard"
              fullWidth
              size="small"
              InputProps={{ disableUnderline: true }}
              className="mb-6"
            />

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
              onFocus={() => setTouched(true)}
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

            {/* Password validation */}
            {touched && (
              <Box className="mb-4 text-xs">
                <Typography
                  className={validations.length ? 'text-green-600' : 'text-red-500'}
                >
                  {validations.length ? '✓' : '✗'} Minimum 8 characters
                </Typography>
                <Typography
                  className={validations.number ? 'text-green-600' : 'text-red-500'}
                >
                  {validations.number ? '✓' : '✗'} At least 1 number (1–9)
                </Typography>
                <Typography
                  className={validations.letter ? 'text-green-600' : 'text-red-500'}
                >
                  {validations.letter ? '✓' : '✗'} At least lowercase or uppercase
                  letters
                </Typography>
              </Box>
            )}

            {/* ✅ Button with handler */}
           <Box className="mt-6" > <GreenButton
              onClick={handleRegister}
              disabled={!(validations.length && validations.number && validations.letter)}
            >
              Register
            </GreenButton>
               </Box>
            <Typography
              variant="body2"
              component="p"
              className="text-center mb-12 text-[#121212] mt-6"
            >
              Have an account?{' '}
              <Link
              href={PATHS.AUTH.login || '/login'}
                underline="none"
                className="text-green-500 hover:text-green-700 font-semibold"
              >
                Sign In
              </Link>
            </Typography>
          </Box>

          {/* Bottom Section */}
          <Typography
            variant="body2"
            component="p"
            className="text-center text-[#121212]"
          >
            By clicking Register, you agree to our <br />
            <span className="text-green-500">Terms and Data Policy.</span>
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

export default Register;
