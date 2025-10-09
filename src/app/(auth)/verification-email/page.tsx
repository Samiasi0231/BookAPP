'use client';

import * as React from "react";
import { Box, Paper, Typography, TextField, Link } from "@mui/material";
import { styled } from "@mui/material/styles";
import GreenButton from '@/components/greenbutton';
import { useRouter } from 'next/navigation';
import { PATHS } from "@/configs/constants/paths";

const OtpInput = styled(TextField)(({ theme }) => ({
  "& .MuiInputBase-root": {
    width: 50,
    height: 50,
    textAlign: "center",
    fontWeight: 600,
    fontSize: "1.2rem",
    borderRadius: theme.spacing(1),
    backgroundColor: "#fff",
    border: "1px solid #E0E0E0",
    transition: "0.2s",
    "&:hover, &.Mui-focused": {
      borderColor: "#43933B",
      boxShadow: "0 0 0 2px rgba(67,147,59,0.2)",
    },
  },
  "& input": {
    textAlign: "center",
    padding: 0,
  },
}));

const VerificationEmail = () => {
  const router = useRouter(); // ✅ enables navigation
  const [otp, setOtp] = React.useState(["", "", "", ""]);

  const handleChange = (value: string, index: number) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < otp.length - 1) {
        const next = document.getElementById(`otp-${index + 1}`);
        next?.focus();
      }
    }
  };

  // ✅ Handle Continue button click
  const handleContinue = () => {
    const isOtpComplete = otp.every((digit) => digit !== "");
    if (isOtpComplete) {
      // Here you could verify the OTP before redirecting
      alert("Verification successful!");
      router.push(PATHS.AUTH.login || '/login'); 
    } else {
      alert("Please enter the complete verification code.");
    }
  };

  return (
    <Box className="flex min-h-screen bg-gray-50 items-center justify-center p-4">
      <Paper
        elevation={10}
        className="flex flex-col lg:flex-row w-full max-w-5xl rounded-2xl p-8 sm:p-12 md:p-16 shadow-2xl bg-[#F4F7F7] gap-6"
      >
        {/* Left: Verification Card */}
        <Box className="flex-1 flex flex-col justify-center items-center rounded-2xl bg-white shadow-lg p-6 sm:p-10">
          <Typography variant="h5" component="h1" className="font-bold mb-1">
            Verification Email
          </Typography>

          <Typography variant="body2" className="text-gray-500 mb-1">
            Please enter the code we just sent to email
          </Typography>

          <Typography variant="body1" className="font-semibold text-gray-800 mb-6">
            Johndoe@gmail.com
          </Typography>

          {/* OTP Inputs */}
          <Box className="flex justify-center gap-3 mb-4">
            {otp.map((digit, i) => (
              <OtpInput
                key={i}
                id={`otp-${i}`}
                variant="standard"
                value={digit}
                onChange={(e) => handleChange(e.target.value, i)}
                inputProps={{ maxLength: 1 }}
                InputProps={{ disableUnderline: true }}
              />
            ))}
          </Box>

          <Typography variant="body2" className="text-gray-500 mb-6 text-sm">
            If you didn’t receive a code?{" "}
            <Link 
             href={PATHS.AUTH.register || '/register'}
            underline="none" className="text-[#43933B] font-medium hover:underline">
              Resend
            </Link>
          </Typography>

          {/* ✅ Continue Button */}
          <GreenButton onClick={handleContinue}>
            Continue
          </GreenButton>
        </Box>

        {/* Right: Image */}
        <Box className="flex-1 lg:flex items-center justify-center">
          <img
            src="/Rectangle.svg"
            alt="Verification Illustration"
            className="w-full h-auto object-contain"
          />
        </Box>
      </Paper>
    </Box>
  );
};

export default VerificationEmail;
