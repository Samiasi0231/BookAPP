'use client';

import * as React from 'react';
import GreenButton from '@/components/greenbutton';
import { PATHS } from '@/configs/constants/paths';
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

// 👇 Custom styled text field that supports removing background color
interface CustomTextFieldProps {
  noBg?: boolean;
}

const CustomTextField = styled(TextField, {
  shouldForwardProp: (prop) => prop !== 'noBg',
})<CustomTextFieldProps>(({ theme, noBg }) => ({
  '& .MuiInputBase-root': {
    backgroundColor: noBg ? 'transparent' : '#FAFAFA',
    borderRadius: theme.spacing(2),
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
    height: '44px',
    border: '1px solid transparent',
    transition: 'all 0.2s ease-in-out',

    '&:hover': {
      borderColor: '#121212',
    },
    '&.Mui-focused': {
      borderColor: '#121212',
      boxShadow: '0 0 0 2px rgba(18,18,18,0.2)',
      backgroundColor: noBg ? 'transparent' : '#FAFAFA',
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
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [touched, setTouched] = React.useState(false);
  const [noBg, setNoBg] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  // ✅ Password validations
  const validations = {
    length: password.length >= 8,
    number: /\d/.test(password),
    letter: /[a-zA-Z]/.test(password),
    match: password === confirmPassword && password.length > 0,
  };

  // ✅ Handle paste event (removes background color)
  const handlePaste = () => setNoBg(true);

  // ✅ Handle normal typing (restores background)
  const handleTyping = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: 'password' | 'confirm'
  ) => {
    setNoBg(false);
    if (field === 'password') setPassword(e.target.value);
    else setConfirmPassword(e.target.value);
  };

  // ✅ Handle reset submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validations.length && validations.number && validations.letter && validations.match) {
      alert('Password reset successful!');
      router.push(PATHS.AUTH.passwordChanged || '/Password-changed');
    } else {
      alert('Please meet all password requirements and ensure passwords match.');
    }
  };

  return (
    <Box className="flex min-h-screen bg-[#F4F7F7] items-center justify-center p-4">
      <Box className="flex flex-col lg:flex-row w-full max-w-5xl rounded-2xl gap-6">
        {/* Left Section */}
        <Box className="flex-1 flex flex-col justify-between rounded-2xl bg-[#FFFFFF] p-6 sm:p-10">
          <Box>
            <Typography variant="h5" component="h1" className="font-bold text-[#121212] mb-2">
              New Password
            </Typography>
            <Typography variant="body2" className="text-[#A6A6A6] text-xs mb-8">
              Create your new password so you can log in <br /> to your account
            </Typography>

            {/* New Password */}
            <Typography
              variant="body2"
              component="label"
              htmlFor="new-password"
              className="font-bold text-[#121212] mb-1 mt-2"
            >
              New Password
            </Typography>
            <CustomTextField
              id="new-password"
              noBg={noBg}
              type={showPassword ? 'text' : 'password'}
              variant="standard"
              fullWidth
              size="small"
              placeholder="Enter new password"
              value={password}
              onChange={(e) => handleTyping(e, 'password')}
              onFocus={() => setTouched(true)}
              onPaste={handlePaste}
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
              className="mb-4"
            />

            {/* Confirm Password */}
            <Typography
              variant="body2"
              component="label"
              htmlFor="confirm-password"
              className="font-bold text-[#121212] mb-1"
            >
              Confirm Password
            </Typography>
            <CustomTextField
              id="confirm-password"
              noBg={noBg}
              type={showPassword ? 'text' : 'password'}
              variant="standard"
              fullWidth
              size="small"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => handleTyping(e, 'confirm')}
              onFocus={() => setTouched(true)}
              onPaste={handlePaste}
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

            {/* Password Rules */}
            {touched && (
              <Box className="mt-4 text-xs">
                <Typography className={validations.length ? 'text-green-600' : 'text-red-500'}>
                  {validations.length ? '✓' : '✗'} Minimum 8 characters
                </Typography>
                <Typography className={validations.number ? 'text-green-600' : 'text-red-500'}>
                  {validations.number ? '✓' : '✗'} At least 1 number (1–9)
                </Typography>
                <Typography className={validations.letter ? 'text-green-600' : 'text-red-500'}>
                  {validations.letter ? '✓' : '✗'} At least 1 letter (a–z or A–Z)
                </Typography>
                <Typography className={validations.match ? 'text-green-600' : 'text-red-500'}>
                  {validations.match ? '✓' : '✗'} Passwords must match
                </Typography>
              </Box>
            )}

            {/* Submit Button */}
            <Box className="mt-8">
              <GreenButton
                onClick={handleSubmit}
                disabled={
                  !(
                    validations.length &&
                    validations.number &&
                    validations.letter &&
                    validations.match
                  )
                }
              >
                Send
              </GreenButton>
            </Box>
          </Box>

          {/* Bottom Info */}
          <Box className="mt-8 text-center text-[#121212] text-xs">
            <Typography variant="body2">
              Need help?{' '}
              <Link
                href="#"
                underline="none"
                className="text-green-500 hover:text-green-700 font-semibold"
              >
                Contact Support
              </Link>
            </Typography>
          </Box>
        </Box>

        {/* Right Section (Image) */}
        <Box className="flex-1 flex items-center justify-center">
          <img
            src="/Rectangle.svg"
            alt="Reset Password Illustration"
            className="w-full h-auto object-contain"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default Newpassword;
