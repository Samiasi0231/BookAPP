'use client';
import * as React from 'react';
import GreenButton from '@/components/greenbutton';
import { Box, Paper, Typography, TextField, Link, IconButton, InputAdornment } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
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

const Register = () => {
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

  return (
    <Box className="flex min-h-screen bg-gray-50 items-center justify-center p-4">
      <Paper
        elevation={10}
        className="flex flex-col lg:flex-row w-full max-w-5xl rounded-2xl p-8 sm:p-12 md:p-16 shadow-2xl bg-[#F4F7F7] gap-6"
      >
        {/* Left: Form */}
        <Box className="flex-1 flex flex-col justify-center rounded-2xl bg-[#FFFFFF] shadow-lg p-6 sm:p-10">

          <Typography variant="h5" component="h1" className="font-bold mb-1">
            Sign Up
          </Typography>
          <Typography variant="body1" component="p" className="text-gray-500 text-xs mb-6">
            Create account and read book
          </Typography>

          {/* Name */}
          <Typography variant="body2" component="label" htmlFor="name" className="font-bold mb-1 mt-4">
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
          <Typography variant="body2" component="label" htmlFor="email" className="font-bold mb-1 mt-4">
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
          <Typography variant="body2" component="label" htmlFor="password" className="font-bold mb-1">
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

          {/* Password validation rules (shown only when typing or focused) */}
          {touched && (
            <Box className="mb-4 text-xs">
              <Typography className={validations.length ? "text-green-600" : "text-red-500"}>
                {validations.length ? "✓" : "✗"} Minimum 8 characters
              </Typography>
              <Typography className={validations.number ? "text-green-600" : "text-red-500"}>
                {validations.number ? "✓" : "✗"} At least 1 number (1-9)
              </Typography>
              <Typography className={validations.letter ? "text-green-600" : "text-red-500"}>
                {validations.letter ? "✓" : "✗"} At least lowercase or uppercase letters
              </Typography>
            </Box>
          )}

          <GreenButton disabled={!(validations.length && validations.number && validations.letter)}>
            Register
          </GreenButton>

          <Typography variant="body2" component="p" className="text-center mt-6">
            Have an account?{' '}
            <Link
              href="#"
              underline="none"
              className="text-green-500 hover:text-green-700 font-semibold"
            >
              Sign Up
            </Link>
          </Typography>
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

export default Register;
